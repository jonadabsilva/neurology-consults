/* Path, slides, quiz, glossary and questions of the case cord. Parts: work/cord/teach/{path,slides,backup,rest}.js, joined by work/cord/teach/build.sh */
CASEPACK({ id: "cord", footer: "Consult · Neuro step-down 3",

pathIntro: "One path through the whole hour, chart and slides in a single sequence. Press → to go on and ← to step back. Every step shows its planned time. Leave the path whenever someone wants to ask, examine or order something, then press → to come back.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. The chart is live: ask him anything, examine anything, order anything. Votes are with fingers held against the chest, so nobody is put on the spot. Fifteen questions wait at the end."
  },
  {
    id: "p-consult", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0 · 09:40", k: [["Last stood", "61 h ago"], ["Dialysis line planned", "14:00"], ["Fifth gram due", "18:00"]] } },
    say: "A 64-year-old electrician came by ambulance last night for plasma exchange, which his first hospital does not have. The MRI report says long transverse myelitis, an inflammation of the spinal cord. He has had four grams of methylprednisolone, a strong steroid, and can no longer stand. The line for the exchange is planned for 14:00. The list on the right is yours: write down what you think this is.",
    ask: "They want plasma exchange and rituximab. What do you need to know before you answer?",
    consider: [
      "When it began. The page counts the days of treatment and leaves out the start of the illness.",
      "Where the lesion is. “T6 to conus” comes from a report. Nobody in this hospital has seen the pictures.",
      "How inflamed the spinal fluid was: 3 white cells, protein 74 mg/dL, and no oligoclonal bands, the antibodies that an inflamed nervous system makes for itself. That is little for a cord this sick.",
      "The request is reasonable. A radiologist and a neurologist wrote myelitis, and in neuromyelitis optica delay costs function[@Bonnan2018]."
    ],
    faq: [
      ["Do three white cells rule out myelitis?", "No. In 457 people sent as transverse myelitis, 43% of those who did have inflammation had no raised cells, and 17 to 35% of those with a vascular cause had them[@Barreras2018]. The fluid moves the odds and does not settle it."],
      ["Should plasma exchange ever wait for a diagnosis?", "In a severe attack of proven or likely neuromyelitis optica it should start at once. The question today is whether this is such an attack."]
    ]
  },
  {
    id: "p-words", phase: 1, slide: "words", t: 1, title: "The page, word by word",
    say: "Five words carry this page. Say what each one means before you uncover it. Nobody has to know all five.",
    ask: "Which words only describe, and which one names a cause?",
    consider: [
      "“Longitudinally extensive” and “conus” describe: how long, and where.",
      "“Myelitis” names a cause, inflammation. A report wrote it, and everybody has repeated it since.",
      "AQP4 is the one test on this page that could prove a cause, and it is still out.",
      "Plasma exchange and rituximab both act on antibodies. They can only help if antibodies do this to him."
    ]
  },
  {
    id: "p-stakes", phase: 1, slide: "stakes", t: 1, title: "The team’s clock",
    say: "Take the request seriously. In an attack of neuromyelitis optica, exchange works best in the first days. By the team’s count today is day 14, and the tray for the line is already outside his door.",
    ask: "Which single fact would make this the wrong curve for him?",
    consider: [
      "The date of the first symptom. The curve counts days from the start of an attack.",
      "The disease. The curve comes from people with neuromyelitis optica, and nothing yet shows that he has it."
    ],
    faq: [["How strong is this evidence?", "One hospital, 60 people, 115 attacks, looked at afterward[@Bonnan2018]. A second series pointed the same way: complete recovery came only with early exchange[@Kleiter2018]. The trial behind exchange had a sham arm and few patients[@Weinshenker1999]."]]
  },
  {
    id: "p-clock", phase: 1, slide: "clock", t: 1.5, title: "Skill: time tells the cause",
    say: "Seven things can hurt a spinal cord: a blocked artery, a bleed, inflammation, pressure from outside, abnormal vessels, a tumor, and a lack of B12 or copper. Each has its own speed. A blown fuse, water in the wall and slow rust all end in a dark house, and the time they took tells you which one it was.",
    ask: "Which of the seven reach their worst point within a day, and which need months?",
    consider: [
      "Within hours: a blocked artery and a bleed. 89% of cord infarcts were at their worst within 6 hours[@Barreras2018].",
      "Within days to three weeks: inflammation. The criteria of 2002 ask for the worst point between 4 hours and 21 days[@TMCWG2002].",
      "Weeks to years: pressure from outside, abnormal vessels, tumor, lack of B12 or copper."
    ],
    faq: [["What does the time course add to MRI and spinal fluid?", "Contrast uptake and cells alone put 67% of 457 people in the right group. With the time course, the motor examination and the pattern of the lesion it was 87%, and the time course added the most[@Barreras2018]."]]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: two weeks",
    act: { hx: ["hx-open", "hx-now", "hx-collapse", "hx-normal"] },
    say: "He tells it the way he has told it to four doctors: two weeks ago, a breaker panel. Then you ask when his legs were last completely normal. Read that answer to its end.",
    ask: "You have time for one more question before the pharmacist calls. Write it down. Which one?",
    consider: ["Keep what you wrote. The next slide offers four questions, and yours may be better than all of them."]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: what do you ask next?",
    say: "This was his answer. Each of the four questions is a good one for a man with a sick cord, and you will get to all of them.",
    ask: "Which one do you ask first?",
    consider: [
      "C. “Old legs for a while” says that the date on the chart is wrong. Everything else hangs on the true start.",
      "A and D look for a myelitis. They test the label and leave the date alone.",
      "B is a good question about the last step. Nobody has asked about the first one."
    ]
  },
  {
    id: "p-history2", phase: 1, tab: "history", t: 1, title: "History: old legs",
    act: { hx: ["hx-old", "hx-course", "hx-worse", "hx-cart", "hx-goal"] },
    say: "Follow that half sentence and the story changes. Read how he got from the stairs to the panel, and what brought his legs back each time.",
    ask: "How far apart are his last normal day and his worst day? Was it a slope, or steps?",
    consider: [
      "Nine months, in steps: down, partly back, never all the way.",
      "Worse with ladders, carrying and holding his breath, better after five minutes of rest. Among people sent as myelitis, “worse with exercise” spoke for abnormal vessels: the odds were 14 times as high as with inflammation (95% CI 2.0 to 97.1, wide because few people had it)[@Barreras2018].",
      "What he wants: his own bed, upstairs. Fourteen steps."
    ],
    faq: [["Heavy legs that clear with rest: is that not his narrow lumbar canal?", "A narrow canal hurts and eases when he bends forward. Nothing hurts him, a shopping cart does not help, and uphill is worse. A narrow canal is also a common guest: 11% of people without symptoms have one (95% CI 5 to 18)[@Jensen2020]."]]
  },
  {
    id: "p-clock2", phase: 1, slide: "clock2", t: 1, title: "Move the start of his illness",
    say: "This is his own line, with four events on it. Start the illness at the panel and look which causes fit. Then start it somewhere else.",
    ask: "Which event starts the clock, and what happens to inflammation when you choose it?",
    consider: [
      "From the panel it is 11 days to the worst point, and myelitis fits. The team was right about the pace they had been given.",
      "From the stairs it is nine months, and myelitis is one of the few causes that do not fit.",
      "One illness was filed twice: nine months under “stenosis”, two weeks under “myelitis”."
    ],
    faq: [["Can abnormal vessels also strike fast?", "Yes. In 83% they took more than three weeks, so about one in six was faster[@Barreras2018]. A fast course does not rule them out. A slow one argues strongly against myelitis."]]
  },
  {
    id: "p-mix", phase: 1, slide: "mix", t: 0.5, title: "What hides under the word myelitis",
    say: "A center for cord diseases looked again at 457 people who had been sent with the words transverse myelitis. Each dot is one of them. Under each group stands how fast they got worse.",
    ask: "Which groups are left for a man who took nine months?",
    consider: [
      "Abnormal vessels, a worn spine that presses on the cord, and the mixed group with tumors and deficiencies.",
      "The report of his first MRI says that nothing presses on the cord, so the worn spine falls away.",
      "A referral center sees the difficult cases. In an ordinary hospital more of these people will have real inflammation."
    ],
    faq: [["Is this one center’s problem?", "A second one found the same. Of 226 people with suspected idiopathic transverse myelitis, 41 (18%) met the criteria, 41 had a vascular cause, and 55 (24%) needed a different treatment after the final diagnosis[@Zalewski2018b]."]]
  },
  {
    id: "p-reflex", phase: 1, slide: "reflex", t: 1.5, title: "Skill: what a reflex tells you",
    say: "Before you examine him, thirty seconds for your own hands. Let one lower leg hang and tap just below the kneecap with the edge of your hand. Then hook your fingers together, pull hard, and tap again. Most kicks get bigger, because the brain has let go of the brake a little. Then we cut the wires, one at a time.",
    ask: "Fibers cut in the chest: what happens to the knee jerk? Nerve cells lost at S1: what happens to the ankle jerk?",
    consider: [
      "Damage above the loop makes a jerk brisk, because the brake is gone. The name for this is an upper motor neuron sign.",
      "Damage in the loop makes it silent: a lower motor neuron sign."
    ],
    faq: [["Should a cord lesion not silence all reflexes?", "Only in the first days after a sudden, complete cut. This is called spinal shock, and it silences every jerk below the cut."]]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "Examine the legs",
    act: { ex: ["mo-power", "mo-bulk", "mo-tone-knee", "mo-tone-ankle", "rf-grid", "rf-plantar", "se-pin", "se-vib"] },
    say: "Eight maneuvers. Both legs are weak from the hips down and worst at the ankles. Look at the knees, then at the ankles, and sort every sign you find into one of two boxes: above the loop, or in the loop.",
    ask: "Which of his signs say “above the loop”, and which say “in the loop”?",
    consider: [
      "Above: brisk knee jerks, a catch when the knee is lifted quickly, a great toe that goes up.",
      "In the loop: absent ankle jerks, floppy ankles, thin calves.",
      "The left toe does not move at all, and that is not normal. The muscle that would lift it has a power of 0.",
      "Pin turns dull at the navel, the skin of T10. No nerve root in the low back can do that."
    ]
  },
  {
    id: "p-sacral", phase: 1, tab: "history", t: 1.5, title: "The questions behind a closed door",
    act: { hx: ["hx-bladder", "hx-bowel", "hx-sex", "hx-seat", "hx-strain"], ex: ["se-saddle", "sa-tone", "sa-wink", "sa-pvr", "pr-strain", "ge-sacrum"], ord: ["bladder-scan", "nur-foley", "nur-turn"], clock: { t: "Day 0 · 10:55", k: [["In the bladder", "690 mL"], ["Admission note", "“voiding”"], ["Dialysis line planned", "14:00"]] } },
    say: "Close the door and ask about the bladder, the bowels and erections. He had told nobody. Then examine what the admission note deferred: the saddle, the skin that would touch the seat of a horse, and the squeeze of the anus. Last, scan the bladder right after he has passed water.",
    ask: "What do a numb saddle, a weak anal squeeze and a full bladder add to the map?",
    consider: [
      "Segments S2 to S4: the very tip of the cord, the conus, or the roots below it.",
      "Ten seconds of straining make both legs tingle. Keep this sign: it will get an explanation.",
      "Urologists speak of chronic retention above 300 mL, found twice over six months[@Stoffel2017]."
    ],
    faq: [["He passed 450 mL during the night. How can he be in retention?", "That is overflow. Five portions of 70 to 110 mL left a full bladder behind each time. Only a scan or a catheter right after voiding shows it."]]
  },
  {
    id: "p-levels", phase: 1, slide: "levels", t: 1, title: "Skill: bones and segments",
    say: "The MRI report says T6 to conus, and your pin says T10. Both can be right, because they do not count the same thing. The report counts bones. Your hammer and your pin count slices of cord.",
    ask: "The ankle jerk needs segment S1. Behind which bone do you look for it?",
    consider: [
      "Behind T12 and L1. The cord is shorter than the spine and ends at the first lumbar bone.",
      "In the lower chest add two to the bone: behind the bone T8 lies segment T10.",
      "At L4 to L5 there are only roots. They can silence an ankle jerk. They can never make a knee jerk brisk."
    ],
    faq: [["How exact is this map?", "In 16 bodies whose cord ended between L1 and L2 the lumbar segments began behind T11 and the sacral ones behind L1[@Canbay2014]. People vary, so nobody operates by this map alone: the surgeon counts under X-ray."]]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: where is the lesion?",
    say: "All his signs on one body, and four answers that good residents have given.",
    ask: "Which one explains the knees, the ankles, the navel and the bladder with the fewest diseases?",
    consider: [
      "D. Long fibers damaged in the chest, and nerve cells lost at the tip. One lesion is enough.",
      "B fits every sign on paper, and it needs two diseases. The report already describes one lesion that reaches the tip.",
      "A: shock silences every jerk below the lesion for some days. His knees are brisk.",
      "C leaves the knees and the belly normal."
    ]
  },
  {
    id: "p-localize", phase: 1, slide: "localize", t: 1, title: "Hurt the cord and read the signs",
    say: "Now test your answer. Hurt one place, say which of his eight signs will appear, and then look.",
    ask: "Which choice gives all eight signs with one lesion?",
    consider: [
      "The roots at L4 to L5: four of eight. One spot in the thoracic cord: six. The tip alone: four.",
      "Cord and roots together give eight, with two diseases. One lesion from T6 to the tip gives eight as well.",
      "The MRI report was right about the place. What is still open is the cause."
    ]
  },
  {
    id: "p-shots", phase: 1, tab: "history", t: 1.5, title: "Three steps down",
    act: { hx: ["hx-shots", "co-wife", "co-couch", "hx-tap", "hx-dose", "co-video"], ex: ["ga-video"], ord: ["c-pharm", "c-pt"], clock: { t: "Day 0 · 11:50", k: [["Dialysis line planned", "14:00"], ["Fifth gram due", "18:00"]] } },
    say: "Seven months ago a scan of his low back showed a narrow canal, so he got two steroid injections there. Ask him about those evenings, and ask Diane for her calendar. Then get two lists: the doses from the pharmacist, the meters from the therapist. Nobody has put them side by side yet.",
    ask: "What came before each of his three steps down, and how many hours before?",
    consider: [
      "First injection: legs like rubber the same evening, seven days on the couch. Second: ten days, and a cane ever since.",
      "First gram at 18:10 on day −4. That afternoon he had walked ten meters. Twenty-seven hours later he could not get up.",
      "The pain clinic wrote “likely local anesthetic”. Numbing medicine wears off in hours. This lasted a week.",
      "One more, smaller: the morning after the spinal tap he needed the walker. Keep it, it gets an explanation later."
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: the fifth gram",
    act: { clock: { t: "Day 0 · 12:00", k: [["Since the first gram", "3 d 18 h"], ["Dialysis line planned", "14:00"], ["Fifth gram due", "18:00"]] } },
    say: "The pharmacist mixes his fifth dose at five o’clock and wants an answer. The line for plasma exchange is planned for 14:00. Here are your two lists, side by side, and four plans. Each has a good reason behind it.",
    ask: "What do you order?",
    consider: [
      "D. Someone who gets worse on a treatment needs a new look at the diagnosis before the next dose.",
      "A is the right next step for a myelitis that fails steroids[@Scott2011]. Nine months in steps with three white cells do not look like one, and the line would cost the afternoon.",
      "C stops the harm and gives away two days. The pictures of his cord exist, and nobody in this hospital has seen them.",
      "Rituximab, the team’s second question: not now. It prevents later attacks in people with AQP4 antibodies[@Tahara2020]. It does not treat this week."
    ],
    faq: [["Do four days of high-dose steroids need a taper?", "No. In studies of asthma, 1.4% of people had adrenal insufficiency after less than four weeks of steroids[@Broersen2015]. Expect his glucose to fall within a day or two."]]
  },
  {
    id: "p-steroids", phase: 1, slide: "steroids", t: 1.5, title: "The same experiment, three times",
    act: { ord: ["stop-ivmp", "stop-plex"], stop: ["st-ivmp", "st-plex"] },
    say: "Diane’s kitchen calendar as a graph: how many stairs he could climb without a stop. His bedroom is fourteen steps up. Predict what the second injection does before you see it.",
    ask: "What happens to the line after the second injection?",
    consider: [
      "Worse the same evening again, for ten days this time.",
      "Each time there was another explanation: numbing medicine, bad luck, severe myelitis. Side by side the three have one.",
      "This is one patient. It raises a suspicion and proves nothing yet."
    ]
  },
  {
    id: "p-records", phase: 2, tab: "imaging", t: 1, title: "The fax and the handbag",
    act: { note: "n-rec", hx: ["co-disc"], ord: ["disc", "c-nrad"], hold: { until: "p-op", ids: ["aqp4", "mog", "mma", "copper"] }, viewer: { order: "disc", series: "t2", findings: false }, report: [], clock: { t: "Day 0 · 13:30", k: [["Plasma exchange", "on hold"], ["Fifth gram", "stopped"], ["Since the first MRI", "12 days"]] } },
    say: "The old records come by fax (they are in Notes), and each office had one piece. The pictures of the first MRI were never sent. Then Diane opens her handbag. She has carried the disc for nine days, and nobody has asked. Scroll it once from the neck to the tailbone, before anyone tells you what to see.",
    ask: "You have the report on paper and now the pictures. Which do you read first, and why?",
    consider: [
      "The pictures. A report answers the question on the request, and that request said “two days”.",
      "If you did not know where to look, keep that feeling for one minute. The next slide is for you."
    ]
  },
  {
    id: "p-primer", phase: 2, slide: "primer", t: 0.5, title: "Skill: four looks at a spine MRI",
    say: "On a T2 picture water is white. The cord is a gray band in a white tube of fluid. Look at the bones, then the cord, then the fluid, then cut it across. This is his own spine high in the chest, where all is normal.",
    ask: "What should you see in the white fluid behind the cord?",
    consider: [
      "Almost nothing. The vessels on a normal cord are too thin to stand out.",
      "Blood that moves fast gives no signal, so a wide vessel looks black.",
      "Gray smudges without an edge can come from pulsing fluid. They fade on thin slices."
    ]
  },
  {
    id: "p-look", phase: 2, slide: "look", t: 2, title: "Thirty seconds with the film",
    say: "On the right is the report, word for word. On the left is the film it was written from. You have thirty seconds. Follow the back of the cord from top to bottom and mark everything that does not belong.",
    ask: "What is on the film and not in the report?",
    consider: [
      "Dark winding dots behind the cord from T7 to T12, 1 to 2 mm wide. They are vessels.",
      "After contrast the cord lights up in patches, and one segment at T9 stays dark. This gap has a name: the missing-piece sign.",
      "The report is not careless. It named the long bright cord correctly and answered the question it had been given."
    ],
    faq: [
      ["How much weight does the missing piece carry?", "If it is there, a lot. It was seen in 19 of 44 cords with such vessels that took up contrast, and in none of 144 people with other cord diseases[@Zalewski2018a]. If it is not there, you know nothing new."],
      ["How good is MRI at showing the vessels?", "In 53 patients every scan showed them[@Lindenholz2014]. In a series from the 1990s only 45% did[@Gilbertson1995]. Thin slices help, and so does a reader who looks there."]
    ]
  },
  {
    id: "p-four", phase: 2, slide: "four", t: 1, title: "Four long lesions, one label",
    say: "Four cords, each with bright signal over many vertebrae. All four reports could say longitudinally extensive myelitis. Look at the cut across, at the contrast, and at what lies around the cord.",
    ask: "Which of the four is Raymond, and what gives him away?",
    consider: [
      "a, neuromyelitis optica: water in the middle, often a ring of contrast.",
      "b, MOG antibody disease, its cousin with another antibody: the gray matter only, usually no contrast.",
      "c, Raymond: signal into the tip, dots in the fluid behind, contrast in patches with a missing piece.",
      "d, sarcoidosis, small clumps of inflammatory cells: a line of contrast along the back of the cord."
    ],
    faq: [["Does the length of the lesion help?", "Little. It was long in 44% of the inflamed cords and in 70% of those with abnormal vessels[@Barreras2018]."]]
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 1, title: "Question 4: sign one of four",
    say: "It is 14:00. There are vessels behind his cord, and four orders are ready for you to sign. The scanner has a free hour at 15:00. The price appears once you have chosen.",
    ask: "You may sign one. Which?",
    consider: [
      "C asks the open question where it costs least: where do these vessels get their blood? One hour, no needle, today.",
      "A is the proof, and he will get it tomorrow at 08:00. It means 26 arteries, a needle in the groin and two to three hours on the table, and it goes faster when somebody can name the side and the level. A hospital that can film him within the hour may go straight to it.",
      "B is thorough, and none of its 29 orders shows a vessel.",
      "D has a point: a swollen cord needs its blood pressure. But fluids also fill the veins of the spine. Straining and lifting fill them too, and both made his legs worse. No trial has tested it."
    ],
    faq: [
      ["Why not wait two days for the antibodies?", "Of 226 people with suspected idiopathic myelitis, 41 had a vascular cause and 12 had neuromyelitis optica[@Zalewski2018b]. He lost more in four days than in the nine months before. The blood is sent; the pictures do not wait for it."],
      ["Another lumbar puncture?", "The first one is eleven days old and showed no inflammation. In a study of 49 people the spinal fluid could not separate the groups[@Saridas2026]. He was also weaker the morning after it."]
    ]
  },
  {
    id: "p-canal", phase: 2, tab: "imaging", t: 0.5, title: "The thin slices",
    act: { ocat: "set:s-canal", note: "n-neuro", ord: ["mri-t-wo", "mra-spine", "b12", "hiv", "syph", "c-pmr", "tx-enox-ppx", "nur-scd"], viewer: { order: "mri-t-wo", series: "t2", findings: false }, report: ["mri-t-wo"], rp: "ddx", clock: { t: "Day 0 · 17:50", k: [["Last stood", "69 h ago"], ["Fifth gram", "stopped"]] } },
    say: "15:00, thin slices through the thoracic cord: the same chain of dots, sharper. This time you are looking for an address. Scroll the cross-sections from T10 up to T7 and watch the edge of the canal on both sides.",
    ask: "At which level does a vessel come in from the side, and on which side?",
    consider: [
      "At T8, on his left: a vessel 1.7 mm wide runs from the sleeve of the nerve root to the back of the cord.",
      "His left is on the right of the screen, as if you faced him."
    ]
  },
  {
    id: "p-mra", phase: 2, slide: "mra", t: 1, title: "The MR angiogram as a film",
    say: "Contrast runs from an arm vein through the heart into the aorta. Arteries light up first and veins last. On this film one vessel breaks the rule.",
    ask: "Which vessel lights up too early, and at which level?",
    consider: [
      "A thin vessel at the sleeve of the left T8 root: 12 seconds, together with the arteries.",
      "The vena cava, a normal vein, needs 19 seconds.",
      "Then the whole chain behind the cord fills, up to T6 and down to L1."
    ],
    faq: [["How far can you trust the level?", "Pooled over the studies, this scan finds 98.2% (95% CI 91.5 to 99.6), names the right side in 91% and the exact level in 76%[@Raymaekers2025]. The catheter starts at left T8 and still has to see every level."]]
  },
  {
    id: "p-tonight", phase: 3, tab: "dispo", t: 1.5, title: "Decide what happens tonight",
    act: { ord: ["type-screen"], clock: { t: "Day 0 · 18:30", k: [["Last stood", "70 h ago"], ["Free angiogram slot", "08:00"], ["Dialysis tray", "at his door"]] } },
    say: "Four services are on the phone, and each has a plan. Hospital Medicine would give the fifth gram after all. The apheresis nurse can start tonight. The surgical resident would open T8 now. Intensive care offers fluids and a drip that raises his blood pressure.",
    ask: "What happens tonight? Choose one, and say what he needs until the morning.",
    consider: [
      "He stays where he is, without steroids, and the catheter angiogram is the first case of the morning.",
      "Operate tonight? The MR angiogram is right about the level in 76%[@Raymaekers2025], and the surgeon must first know which artery feeds the lower cord.",
      "Fluids and a vasopressor? No boluses. Keep the mean pressure at 80 or above and do not push it. This is expert opinion.",
      "Until the morning: the bladder catheter, a new position every two hours, a soft stool, leg sleeves, a low dose of enoxaparin.",
      "Tell the night team: no steroid under any name. Dexamethasone hides in orders for nausea."
    ]
  },
  {
    id: "p-q5", phase: 3, slide: "q5", t: 1, title: "Question 5: he asks you straight",
    act: { dispo: "angio", note: "n-eve", clock: { t: "Day 0 · 19:40", k: [["Fifth gram", "not given"], ["Angiogram", "08:00"]] } },
    say: "19:40. The door is closed. Raymond has thought about it all day, and now he asks. Diane puts her calendar down.",
    ask: "What is the first thing you answer?",
    consider: [
      "C. What you think, how sure you are, the good reason behind the treatment, and that you are sorry.",
      "A sounds careful. But you stopped the drug at noon because of this suspicion, and tonight he signs a consent. He can only choose if he knows why.",
      "B is true of some patients. You no longer believe it of him.",
      "D is honest about the film and turns the talk to blame. The first hospital answered the question on the request."
    ],
    faq: [
      ["Is it wise to admit harm before the diagnosis is proven?", "Say what you believe and how sure you are: “we think”, “probably”. In group interviews with 52 patients and 46 physicians, patients wanted to hear about every harmful error: what happened, why, what it means for them, how it will be prevented, and an apology[@Gallagher2003]."],
      ["Was it an error at all?", "The steroid was a reasonable treatment for the diagnosis on the report. The harm is real all the same, and so is his right to hear about it."]
    ]
  },
  {
    id: "p-talk", phase: 3, slide: "talk", t: 1.5, title: "At the bedside, 19:40",
    act: { note: "n-fam", ord: ["c-nsgy", "c-nir", "tx-bowel"], clock: { t: "Day 0 · 20:10", k: [["Consent", "tomorrow, 07:20"], ["Angiogram", "08:00"]] } },
    say: "This is the conversation as it was held. Read each line aloud once and notice what it does. The third line carries the harm.",
    ask: "How would you say the third line in your own words?",
    consider: [
      "Name the harm, give the good reason behind it, say sorry. No names and no blame.",
      "Diane asked: “I called them after both shots. Was I right?” The answer is yes.",
      "Consent: he repeated the plan in his own words, he has capacity, and he named Diane as his health care agent.",
      "The first hospital and the pain clinic get a call, so that the next patient is found earlier."
    ]
  },
  {
    id: "p-film", phase: 4, slide: "film", t: 1.5, title: "The catheter film, before the report",
    act: { clock: { t: "Day 1 · 08:21", k: [["Arteries to see", "26"], ["First", "left T8"]] } },
    say: "A thin catheter goes from the right groin into the artery of the left T8 level. Contrast is black on this film. Front and side run together. Predict first, then run it, and watch the clock: the first three seconds decide.",
    ask: "What turns black that should not, and how early is too early for a vein?",
    consider: [
      "Here a vein is black after two seconds, together with the arteries. No normal vein can be that fast.",
      "The hole between artery and vein lies in the dura, the outer skin of the nerve root."
    ],
    faq: [["What are the risks of this test?", "In 302 spinal angiograms there was no neurological complication, and 3 people had a hematoma in the groin[@Chen2011]."]]
  },
  {
    id: "p-dsa", phase: 4, tab: "imaging", t: 0.5, title: "The report, and how sure we are",
    act: { release: ["angio-spine"], note: "n-dsa", report: ["angio-spine"], rp: "engine", clock: { t: "Day 1 · 11:20", k: [["Arteries seen", "26 of 26"], ["Legs", "unchanged"]] } },
    say: "Open the report. It gives a name to what you have just seen: an artery that opens straight into a vein. Then look at the reasoning panel. It has counted every finding of this session, from the first question on.",
    ask: "Which finding moved the panel most?",
    consider: [
      "The vessels behind the cord. They had been on the first film for twelve days.",
      "The nine months and the reflexes had already put this disease in front. The film made it hard to doubt.",
      "Why all 26 arteries? Thirty such studies in 18 people had been called normal: the lesion was on the film and missed in 56%, or that region was never filmed in 30%[@Barreras2017]."
    ]
  },
  {
    id: "p-dx", phase: 4, slide: "dx", t: 1, title: "Its name, and who gets it",
    say: "The disease is rare, and its patients look alike: often a man in his sixties, months of heavy legs, a bladder that does not empty, and a wrong diagnosis on the way.",
    ask: "Which of these signs did his chart leave out?",
    consider: [
      "The bladder and the sacral signs. The admission note says “voiding” and “rectal exam deferred”.",
      "One patient in four is a woman[@ElHajj2026].",
      "His nine months are exactly the median. Half of all patients wait longer."
    ],
    faq: [["Where does such a fistula come from? Did the injections cause it?", "It is acquired in adult life, and nobody knows why. The injections did not cause it: his legs were heavy three months before the first one."]]
  },
  {
    id: "p-plumbing", phase: 4, slide: "plumbing", t: 2, title: "How a vein weakens his legs",
    say: "Start with a normal cord: blood comes in through arteries and leaves by a vein on its back. Then open a hole between artery and vein in the sleeve of the root. After that, replay his nine months and predict the pressure in that vein each time.",
    ask: "He climbs two flights of stairs. What happens in the vein, and what does he feel?",
    consider: [
      "The vein is the drain. With arterial pressure in the drain the cord cannot empty, and water collects. This is called venous congestion.",
      "In nine operations the pressure in the vein was about 74% of the arterial pressure, and it rose with it[@Hassler1989]. Ladders, lifting and straining now make sense.",
      "The tip of the cord suffers most. The bright signal reached it in 85%[@Lindenholz2014]."
    ],
    faq: [
      ["Does the fistula steal blood from the cord?", "No. Flow through it is slow. The trouble is the way out, and the circulation of the cord improved once the fistula was removed[@Hassler1989]."],
      ["If this is not inflammation, why does the cord take up contrast?", "A congested cord leaks as well: 44 of 51 took up contrast[@Zalewski2018a]. That is how it earns the name myelitis."]
    ]
  },
  {
    id: "p-did", phase: 4, slide: "did", t: 0.5, title: "Did the steroids do it?",
    say: "One patient proves little. These are the published ones.",
    ask: "Why are the two percentages so far apart?",
    consider: [
      "People write a case report when something dramatic happens, so 81% is too high. The 55% comes from whole series[@Palermo2026].",
      "The odds of getting better later were about half as high after steroids: 0.56, where 1 would mean no difference. People who get steroids may also have been sicker or found later[@Yang2026].",
      "Why steroids hurt is unknown. Holding salt and water, which fills the veins, is one idea. For epidural injections there are single reports and no rate[@Sharma2016][@Annaswamy2017].",
      "And the walker on the morning after his spinal tap? Single reports describe legs that fail right after a lumbar puncture in this disease[@Koerts2013][@GarciaCabo2017]. They blame the fall in the pressure of the fluid around the cord."
    ]
  },
  {
    id: "p-adam", phase: 4, tab: "imaging", t: 0.5, title: "One more artery before you decide",
    act: { viewer: { order: "angio-spine", series: "l10ap", findings: false }, report: [], clock: { t: "Day 1 · 11:30", k: [["Hole", "left T8"], ["This film", "left T10"]] } },
    say: "Before anyone plans an operation or glue, look at the injection two levels lower, at left T10. Let it run. One thin artery climbs beside the nerve root, turns like a hairpin and runs down the front of the cord.",
    ask: "Which artery is this, and does it share a stem with the hole at T8?",
    consider: [
      "The artery of Adamkiewicz, the main artery of the lower cord. It arises between T8 and L1 in 89% of people, and on the left in 77%[@Taterra2019].",
      "It has a stem of its own, two levels below the hole. With a shared stem glue could run into the cord."
    ]
  },
  {
    id: "p-q6", phase: 4, slide: "q6", t: 1, title: "Question 6: how do you close it?",
    act: { clock: { t: "Day 1 · 14:00", k: [["Operating room", "held for day 2"], ["Last stood", "3.7 days ago"]] } },
    say: "The surgeon and the angiographer have watched the film together. Raymond says: “One go, please.” Four plans, and each of them has been carried out in patients like him.",
    ask: "What do you advise?",
    consider: [
      "B, for him. One vein, easy to reach, a man who is fit for anesthesia, and an artery of the cord on another stem.",
      "A closes 72 of 100 at the first attempt[@Bakker2015]. In a frail patient it can be the better answer.",
      "C sounds logical and does not last. Glue teaches the same lesson: in 12 people it reached the vein and no fistula came back, in 12 it did not and 8 came back[@Jellema2005].",
      "D: he did come back by himself, twice, and each time to a lower step. A longer illness went with less recovery[@Ronald2020]."
    ]
  },
  {
    id: "p-evidence", phase: 4, slide: "evidence", t: 1, title: "How good is the evidence?",
    act: { note: "n-nsgy" },
    say: "Thirty-five series with 1,112 people, and a registry with 1,916. First the first attempt, then one year later. Nobody was randomized.",
    ask: "What could make surgery look better than it is?",
    consider: [
      "Selection: surgeons get the fit patients and the fistulas that are easy to reach.",
      "Publication: small series with good results are printed more often. One review found signs of it[@Hafiz2025].",
      "The gap is large and appears in every analysis, so part of it is probably real."
    ],
    faq: [
      ["When is glue the better choice?", "In someone too frail for anesthesia, or when it can be done in the session of the angiogram and the glue reaches the vein. Never when the artery of the cord shares the stem; one group operated for exactly that reason[@Alhendawy2021]."],
      ["Do complications differ?", "Not clearly: odds ratio 1.78 (95% CI 0.97 to 3.26) in one meta-analysis[@Goyal2019] and 0.84 (0.48 to 1.49) in another[@Hafiz2025]."]
    ]
  },
  {
    id: "p-op", phase: 4, slide: "op", t: 1, title: "The operation",
    act: { note: "n-op", ord: ["lami-avf"], release: ["aqp4", "mog"], clock: { t: "Day 2 · 10:31", k: [["AQP4 and MOG, 10:05", "negative"], ["Clip on the vein", "10:31"]] } },
    say: "T8 is opened, then the dura. You look through the microscope at the back of his cord. Predict what the veins will do when the clip goes on. While he is asleep the laboratory calls: both antibodies are negative.",
    ask: "He wakes up exactly as weak as before. Has it failed?",
    consider: [
      "No. The clip takes the pressure away at once, and the cord needs months.",
      "Two things to fear in the first days: a hematoma, and a clot in the slow veins of the cord. Both make the legs weaker."
    ]
  },
  {
    id: "p-q7", phase: 4, slide: "q7", t: 1, title: "Question 7: weaker in the chair",
    act: { clock: { t: "Day 3 · 14:20", k: [["Since the clip", "28 h"], ["Hip flexion", "1, from 2"]] } },
    say: "Day 3, 14:20. He sits in a chair for the first time. After eight minutes both legs “went like lead”. Hip flexion is 1; this morning it was 2. No new pain, and the wound is flat.",
    ask: "What do you do first?",
    consider: [
      "B. Blood pressure 96/58 in the chair and 126/72 flat. Within twenty minutes the legs were back.",
      "A orders the right scan and leaves him at a mean pressure of 71 until the scanner is free.",
      "The MRI still has to happen, and before any anticoagulant: a hematoma and a clot need opposite treatments.",
      "Two drugs were stopped, amlodipine and tamsulosin. Both lower the pressure when he sits, and his bladder trouble was never the prostate."
    ],
    faq: [["Should everyone get full-dose heparin after the closure?", "There is no trial. In a series of 10 people, 3 got severely worse on days 1 to 3 from clots in the veins of the cord, and anticoagulation helped[@Saito2021]. Raymond gets the low dose for people in bed. The full dose is for a clot, or for worsening with congestion on the MRI."]]
  },
  {
    id: "p-day3", phase: 4, tab: "imaging", t: 0.5, title: "The scan before any drug",
    act: { ord: ["mri-t-post"], stop: ["st-tamsul", "st-amlo3"], note: "n-d3", viewer: { order: "mri-t-post", series: "t2", findings: false }, report: ["mri-t-post"], clock: { t: "Day 3 · 18:30", k: [["Legs, lying flat", "as this morning"], ["Blood thinner", "none yet"]] } },
    say: "The MRI of the afternoon has to answer two questions before anybody thins his blood. Does something press on the cord? Look at the T2. Are the veins behind the cord open? Look at the T1 after contrast.",
    ask: "How would a hematoma look on these pictures, and how a clot in the veins?",
    consider: [
      "A hematoma fills the wound and pushes the white ring around the cord flat. Here the back arch of T8 is gone, a thin layer of fluid lies on the dura, and the ring is round.",
      "A clotted vein takes up no contrast. His veins are thinner than on day 0, and bright from top to bottom.",
      "The cord is as bright as before. Water leaves over months, so this is no sign of failure and no reason for a steroid.",
      "What is left is the blood pressure. Enoxaparin 40 mg starts tonight, 32 hours after the closure."
    ]
  },
  {
    id: "p-closed", phase: 4, tab: "imaging", t: 0.5, title: "Day 7: is it closed?",
    act: { release: ["angio-ctl", "mma", "copper"], viewer: { order: "angio-ctl", series: "m8ap", findings: false }, report: ["angio-ctl"], clock: { t: "Day 7 · 10:30", k: [["MRI on day 3", "no hematoma, no clot"], ["Legs, day 5", "18 of 50, from 13"]] } },
    say: "One last look at the artery of left T8, with the same contrast as on day 1. Say what you expect to see. Then press the space bar and let it run for ten seconds.",
    ask: "What is there, and what is missing?",
    consider: [
      "The artery along the rib and its branches, the clip, and no vein.",
      "Practice varies. Some centers trust the dye in the operating room and an MRI after three months."
    ]
  },
  {
    id: "p-waiting", phase: 4, slide: "waiting", t: 1.5, title: "What waiting costs",
    act: { clock: { t: "Day 9 · 11:00", k: [["Legs", "22 of 50"], ["Leaves for", "rehabilitation"]] } },
    say: "Six ways to get through the day, from normal walking to a wheelchair. First come people whose first diagnosis was right, then people whose first diagnosis was wrong, then Raymond.",
    ask: "Where will he be in six months?",
    consider: [
      "Right diagnosis first: treated after 4 months. Wrong diagnosis first: after 11 months, worse before treatment and worse after it[@Takai2019].",
      "Of 106 people who could not stand, 73% walked better after treatment, fewer than 6% nearly normally[@Prieto2009].",
      "Nobody was told to wait at random. The slow diagnoses may also have been the harder ones."
    ]
  },
  {
    id: "p-month6", phase: 4, slide: "prognosis", t: 1, title: "Month 6, beside 1,916 others",
    act: { note: "n-clinic", ord: ["mri-m3", "urodynamics", "nur-alertcard"], clock: { t: "Month 6", k: [["Stairs at home", "14 of 14"], ["Legs", "39 of 50, from 13"], ["Catheter", "once a day"]] } },
    say: "He walks into the clinic with one cane. In month 5 he climbed the fourteen steps. “I’m upstairs. The beagle got the couch.” The vessels are gone from his MRI. Now set his result beside the registry.",
    ask: "Which of these numbers would you have given him before the operation?",
    consider: [
      "“About half of people walk better afterward, and somewhat fewer regain bladder control.” That is what the surgeon told him. The first aim is that it stops getting worse.",
      "Still wrong: numb soles, a catheter once a day, a left foot that catches when he is tired.",
      "Any new step down in the legs or the bladder: MRI within days, and an angiogram if vessels are back.",
      "No epidural injections. His allergy field says: corticosteroids, neurological worsening."
    ],
    faq: [["Can he lose ground again later?", "Yes. In a cohort of 76 people followed for ten years, 63% had improved, and 33% declined later on[@Pang2026]. He stays in follow-up."]]
  },
  {
    id: "p-cost", phase: 4, tab: "cost", t: 0.5, title: "What it cost",
    say: "The real course beside the shortest road to the same operation. The scan that showed the vessels had been paid for twelve days before anyone looked behind the cord.",
    ask: "Which item would you cut, and which would you never cut?",
    consider: [
      "Never cut the catheter angiogram, $7,453. It is the proof and the map.",
      "Not spent: the exchange with its line, $4,360, and rituximab, $4,653.",
      "The most useful tests were a question, a reflex hammer and a bladder scan for $13."
    ]
  },
  {
    id: "p-miss", phase: 4, slide: "miss", t: 1, title: "Five ways to miss it",
    say: "Raymond met the first four in nine months. Cover the right column and say what you would have done.",
    ask: "Which of the five could happen in your own clinic next week?",
    consider: [
      "None of these people was careless. Each of them saw one piece.",
      "The cheapest repair is a second question after the first answer: “old for a while, since when?”"
    ]
  },
  {
    id: "p-take", phase: 4, slide: "take", t: 0.5, title: "Three things to keep",
    say: "Say the three points yourself before you see them.",
    ask: "What will you do differently with the next patient who is sent as transverse myelitis?",
    consider: ["Ask for the last normal day, look behind the cord, and stop when the treatment makes it worse."]
  },
  {
    id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 8: a new patient",
    say: "The next page comes ten minutes later. Another man in his sixties, another pair of legs that do not move. Start his clock.",
    ask: "Which test comes first?",
    consider: [
      "C. Ten minutes is the pace of a blocked artery. Pain between the shoulder blades and unequal arm pressures point to the aorta.",
      "B may name the right disease of the cord. But before anybody raises his pressure, somebody has to see his aorta.",
      "Pin travels in the front of the cord and vibration in the back, which has arteries of its own. Pin lost with vibration kept means the front artery.",
      "In 102 people with a torn ascending aorta, 29% came with neurological signs, about half of them strokes and one an infarct of the cord. A third of those had no chest pain[@Gaul2007].",
      "A normal MRI does not rule out an infarct: it was normal at first in 24%[@Zalewski2019]. A second scan would show the damage and not its cause."
    ]
  },
  {
    id: "p-quiz", phase: 4, slide: "quiz", t: 9, opt: true, title: "Team quiz",
    say: "Fifteen questions, one point each. Two teams, or one learner against the clock."
  }
],
slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Inpatient neurology · Neuro step-down 3", title: "The fifth gram",
    html: `<div class="cover-l">
<p class="lede">An inpatient consult, worked through together.</p>
<blockquote class="pull">“64M, longitudinally extensive transverse myelitis T6 to conus, refractory. Four days of IV methylprednisolone, and now he cannot stand. Can you help us start plasma exchange, and should we give rituximab?”<cite>Hospital Medicine, 09:40</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button></div></div>
<div class="cover-r"><img src="img/portrait.svg" alt="Drawn portrait of Raymond Kowalczyk, 64, electrician"></div>`,
    notes: "Plan: 48 minutes of case and teaching, then a quiz of 9 minutes. The reasoning panel stays closed until the step after the catheter film; it lists the answer by name."
  },
  {
    id: "goals", kicker: "The next 48 minutes", title: "Four grams of steroids, and he can no longer stand",
    html: `<div class="cols2 wide-l big"><div>
<p class="leadin">At the end you will be able to</p>
<div class="nb"><span class="n">01</span><div><h4>Start the clock at the right moment</h4><p>and let the time course name the kind of cord disease.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Localize with a reflex hammer</h4><p>when the knees are brisk and the ankles are silent.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Read a spine MRI yourself</h4><p>and choose the next test.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4>
<ul class="plain"><li>The chart is live. Ask, examine and order anything.</li>
<li>Eight votes, with fingers held against your chest.</li>
<li>A word you do not know? Press G for the glossary.</li>
<li>Fifteen quiz questions at the end.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "words", kicker: "The page, word by word", title: "Five words you need before you answer",
    html: `<div class="cols2 wide-r"><div>
<blockquote class="pull">“64M, <b>longitudinally extensive</b> transverse myelitis T6 to <b>conus</b>, refractory. … <b>AQP4</b> pending. Can you help us start <b>plasma exchange</b>, and should we give <b>rituximab</b>?”<cite>Hospital Medicine, 09:40</cite></blockquote>
<div class="strip" style="margin-top:28px">Transverse myelitis: an inflamed spinal cord.</div></div>
<div class="sep"><table class="bt"><colgroup><col style="width:42%"><col></colgroup><tbody>
<tr class="frag"><td><b>Longitudinally extensive</b></td><td>As long as three vertebrae or more. It says how long, not why.</td></tr>
<tr class="frag"><td><b>Conus</b></td><td>The tip of the cord, at the first lumbar bone.</td></tr>
<tr class="frag"><td><b>AQP4</b></td><td>The antibody of neuromyelitis optica, an immune disease of the optic nerves and the cord.</td></tr>
<tr class="frag"><td><b>Plasma exchange</b></td><td>Blood plasma is taken out, with its antibodies, and replaced.</td></tr>
<tr class="frag"><td><b>Rituximab</b></td><td>Removes B cells, which make antibodies. It needs weeks.</td></tr></tbody></table></div></div>`,
    notes: "Ask the students first, one word each. MOG is the second antibody that was sent; it comes back later in the hour."
  },
  {
    id: "stakes", kicker: "The team’s clock", title: "If this is an attack of myelitis, every day without plasma exchange costs him",
    html: `<div class="cols2 wide-r"><div>
<p>In attacks of neuromyelitis optica early plasma exchange went with complete recovery far more often than late exchange[@Bonnan2018].</p>
<div class="strip">The request is fair. Steroids have failed, the protein is high, and the cord takes up contrast.</div>
<div class="strip c frag">This curve counts days from the first symptom. So on which day did this illness begin?</div></div>
<div class="sep"><div class="chart tall" data-chart="plex"></div>
<p class="cap">115 attacks in 60 people, one hospital, not randomized. Only the two ends are published; the line between them is drawn.</p></div></div>`,
    notes: "Let the room feel the pull of the request. Do not criticize the first hospital."
  },
  {
    id: "clock", kicker: "Skill · the time course", title: "Each cause of a cord lesion has its own speed",
    html: `<div data-anim="cord-tempo" data-opts='{"to":3}'></div>`,
    notes: "Hills: curves of equal area fitted to the published shares (Barreras 2018, El Hajj 2026, Zalewski 2019). Bleeding, tumor and deficiency are teaching estimates."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "He shrugs. What do you ask next?",
    html: `<div class="cols2 wide-r"><div>
<h4 class="lab">You</h4><p>“When were your legs last completely normal?”</p>
<h4 class="lab" style="margin-top:24px">Raymond</h4><blockquote class="pull">“Before that panel. Well. They’ve been old legs for a while. That’s the stenosis, the spine doctor explained it to me.”</blockquote>
<div class="frag" data-at="1"><h4 class="lab" style="margin-top:24px">After C</h4><blockquote class="pull">“Stairs. Nine months.”</blockquote></div></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Any infection or vaccine in the weeks before the panel?<small>It looks for the trigger of a myelitis and takes the date for granted.</small></span></li>
<li class="opt"><b>B</b><span>After the panel, did it take minutes, hours or days?<small>It times the last step. The first step is still unknown.</small></span></li>
<li class="opt ok"><b>C</b><span>Old since when? What could you do a year ago?</span></li>
<li class="opt"><b>D</b><span>Ever lost the sight of one eye, or hiccups for days?<small>The right question for neuromyelitis optica. It tests the label, not the date.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>C.</b> “For a while” means that the date on the chart is wrong.</div></div></div>`,
    notes: "Vote, thirty seconds with a neighbor, vote again. All four get asked in the end; the order is the point."
  },
  {
    id: "clock2", spoil: 1, kicker: "Drag the start", title: "Move the start, and the likely cause changes",
    html: `<div data-anim="cord-tempo" data-opts='{"from":4}'></div>`,
    notes: "Click an event or drag the open circle. In the same study “worse with exercise” spoke for abnormal vessels and against inflammation, odds ratio 14.0 (95% CI 2.0 to 97.1)."
  },
  {
    id: "mix", spoil: 1, kicker: "Behind the label", title: "Of 457 people sent as myelitis, 210 had something else",
    html: `<div class="chart tall" data-chart="mix"></div>
<p class="cap">Final diagnosis at a center for cord diseases, one dot per person, and the time that most of each group needed to reach the worst point[@Barreras2018].</p>`,
    notes: "247 inflammatory, 62 ischemic, 30 vascular malformations, 35 spondylotic, 83 other."
  },
  {
    id: "reflex", spoil: 1, kicker: "Skill · thirty seconds for your hands", title: "Tap your own knee: what is the brain holding back?",
    html: `<div data-anim="cord-reflex" data-opts='{"to":4}'></div>`,
    notes: "First everyone taps, then hooks the fingers and pulls. One loop per muscle is drawn. Stop here: his own reflexes come on the next step, in the chart."
  },
  {
    id: "levels", spoil: 1, kicker: "Skill · two ways to count", title: "The scan counts bones, the hammer counts cord",
    html: `<div data-anim="cord-levels"></div>`,
    notes: "Click a bone to answer. Borders of the lumbar and sacral segments: 16 cadavers (Canbay 2014), drawn half a bone higher because his cord ends at L1 and not at L1 to L2. The thoracic segments above are spaced evenly."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · one place", title: "Knees brisk, ankles silent, numb from the navel down: where is it?",
    html: `<div class="cols2 w-3d"><div data-anim="bodymap" data-opts='{"w":720,"h":560,"story":false,"caption":false,"pain":["T10-S4-5"],"vib":["L1-S4-5"],"level":["T10"],"weak":{"hip-R":2,"hip-L":2,"thigh-R":2.7,"thigh-L":2.7,"leg-R":1,"leg-L":1,"foot-R":1,"foot-L":0.5},"reflex":{"biceps":[2,2],"triceps":[2,2],"knee":[3,3],"ankle":[0,0],"plantar":["up",null]},"aria":"Front and back of a body with weak legs, loss of feeling below the navel, brisk knee jerks and absent ankle jerks"}'></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>One lesion at T10. The ankles are silent because the cord is in shock<small>Shock silences every jerk below it. His knees are brisk.</small></span></li>
<li class="opt"><b>B</b><span>Two lesions: the cord in the chest, and roots in his narrow canal at L4 to L5<small>It fits every sign and needs two diseases.</small></span></li>
<li class="opt"><b>C</b><span>One lesion in the tip of the cord, the conus<small>Ankles, saddle and bladder, yes. Knees and belly would be normal.</small></span></li>
<li class="opt ok"><b>D</b><span>One long lesion, from the chest down to the tip</span></li></ol>
<div class="strip frag"><b>D.</b> The report describes this lesion, T6 to conus. One is enough.</div></div></div>`,
    notes: "Darker means weaker. The left great toe is mute, so its arrow is missing."
  },
  {
    id: "localize", spoil: 1, kicker: "Localize lab", title: "Hurt the cord, and see which of his signs appear",
    html: `<div data-anim="cord-localize"></div>`,
    notes: "Predictions are the usual pattern of a complete lesion at that place."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · the fifth gram is due at 18:00", title: "Four grams in, and he cannot stand. What do you order?",
    html: `<div class="cols2"><div>
<table class="bt tight"><colgroup><col style="width:36%"><col></colgroup><thead><tr><th>When</th><th>The pharmacist’s list and the therapist’s list</th></tr></thead><tbody>
<tr><td>Day −4, 16:20</td><td>Walks 10 m with a walker</td></tr>
<tr><td>Day −4, 18:10</td><td>Methylprednisolone 1 g IV, first dose</td></tr>
<tr><td>Day −3, 10:00</td><td>Walks 5 m, with two rests</td></tr>
<tr><td>Day −3, 17:45</td><td>Second dose</td></tr>
<tr><td>Day −3, 21:00</td><td>Cannot get up from the toilet</td></tr>
<tr><td>Day −2, 18:05</td><td>Third dose</td></tr>
<tr><td>Day −1, 17:30</td><td>Fourth dose. Still cannot stand</td></tr></tbody></table></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Cancel the gram, and start plasma exchange at 14:00: every day counts<small>Right when a myelitis fails steroids[@Scott2011]. Nine months in steps, three cells?</small></span></li>
<li class="opt"><b>B</b><span>Give the gram: a five-day course is judged at its end<small>He walked ten meters before the first one. Since then he has only lost.</small></span></li>
<li class="opt"><b>C</b><span>Cancel both, and wait two days for the antibodies<small>Half right. In four days he lost more than in nine months.</small></span></li>
<li class="opt ok"><b>D</b><span>Cancel both, and get the pictures of his cord today</span></li></ol>
<div class="strip frag"><b>D.</b> He did not just fail to improve, he got worse. That questions the diagnosis.</div></div></div>`,
    notes: "The team at the first hospital read the same facts as severe myelitis that breaks through steroids. That reading is possible. It is tested by looking at the film."
  },
  {
    id: "steroids", spoil: 1, kicker: "Diane’s kitchen calendar", title: "He has been through this experiment before",
    html: `<div style="position:relative"><div data-anim="cord-steroids" data-opts='{"to":4}'></div>
<div class="side frag" data-at="4" style="position:absolute;right:0;top:0;width:410px"><h4 class="lab">What each step down was called</h4><ol class="chk">
<li><b>“Likely local anesthetic.”</b> It wears off in hours. This took a week.</li>
<li><b>“Same as last time.”</b> Diane had called on day two.</li>
<li><b>“Severe myelitis.”</b> The reason he was sent for plasma exchange.</li></ol></div></div>`,
    notes: "Stairs rebuilt from the calendar; lines between the entries are drawn. Two epidural injections of methylprednisolone acetate 80 mg at L4 to L5, then 1 g by vein."
  },
  {
    id: "primer", spoil: 1, kicker: "Skill · reading a spine MRI", title: "Four looks: bones, cord, fluid, and then across",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"spine","series":"t2","plane":"sag","world":[0,-42,-96],"zoom":5.4,"height":590,"levels":true,"steps":[{"arrow":{"w":[0,-28,-117.5],"r":6}},{"arrow":{"w":[0,-45.9,-109],"r":2}},{"arrow":{"w":[0,-52.3,-113],"r":1.5}},{"plane":"ax","world":[0,-48,-112],"zoom":1.5}]}'></div>
<div class="sep side"><h4 class="lab">T2: water is white</h4>
<ol class="chk"><li data-cur="1"><b>Bones.</b> Count the vertebrae. Has one collapsed?</li>
<li data-cur="2"><b>Cord.</b> An even gray band. White patches are water in the cord.</li>
<li data-cur="3"><b>Fluid.</b> White in front and behind. Behind the cord it should be clean.</li>
<li data-cur="4"><b>Across.</b> A gray oval in a white ring. Name everything dark in the white.</li></ol>
<p class="cap">His own first MRI, high in the chest, where it is normal. Simulated on the scan of a healthy volunteer.</p></div></div>`,
    notes: "The room can scroll with the mouse. Stay above T6; the search comes on the next slide."
  },
  {
    id: "look", spoil: 1, kicker: "Find it yourself · thirty seconds", title: "What is on his film and not in the report?",
    html: `<div data-anim="cord-look"></div>`,
    notes: "Hand someone the mouse. Silence for thirty seconds. Simulated on the scan of a healthy volunteer; vessels, signal and contrast uptake are added."
  },
  {
    id: "four", spoil: 1, kicker: "Four long cord lesions", title: "The same words fit all four. Which one is Raymond?",
    html: `<div data-anim="cord-four" data-opts='{"to":5}'></div>`,
    notes: "Typical patterns, drawn. The cord is about 2.5 times wider than life in the side view."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · commit to one", title: "It is 14:00. You may sign one of these. Which?",
    html: `<div class="cols2"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Catheter angiogram of all arteries of the cord: go straight to the proof<small>It comes tomorrow. 26 arteries and a needle, and nobody can say yet where to begin.</small></span></li>
<li class="opt"><b>B</b><span>Complete blood panel first: inflammation, infection, tumor<small>29 orders. Most come back in days, and none of them shows a vessel.</small></span></li>
<li class="opt ok"><b>C</b><span>MRI with thin slices and an MR angiogram, at 15:00</span></li>
<li class="opt"><b>D</b><span>Protect the cord first: fluids, and a mean pressure above 90<small>Fluids fill the veins of the spine. So do straining and lifting, and both made his legs worse.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Where do these vessels get their blood? One hour, no needle, and the catheter will know where to begin.</div></div>
<div class="sep frag"><h4 class="lab">What each of them costs</h4><div class="chart tall" data-chart="sets"></div>
<p class="cap">Medicare amounts for 2026, as in the order list of this case[@CMS2026].</p></div></div>`,
    notes: "The room must commit before the prices appear."
  },
  {
    id: "mra", spoil: 1, kicker: "MR angiogram · day 0, 15:50", title: "Arteries first, veins last: what breaks the rule?",
    html: `<div data-anim="cord-film" data-opts='{"run":"mra"}'></div>`,
    notes: "Computed from the vessels of the case on the scan of a volunteer. The film stops at 11, 12 and 23 seconds. Drag the time track to go back."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 5 · 19:40, the door is closed", title: "“So the steroids did this to me?”",
    html: `<div class="cols2 wide-l"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>“We do not know yet, and I would rather not guess. Let us sit down again when tomorrow’s test is back.”<small>He signs a consent tonight. He has to know why.</small></span></li>
<li class="opt"><b>B</b><span>“Sometimes a severe attack gets worse in spite of the best treatment. The steroids may have come too late.”<small>True of some patients. You no longer believe it of him.</small></span></li>
<li class="opt ok"><b>C</b><span>“We think so. They were given for a good reason, and in the problem we now suspect they can weaken the legs. We are sorry.”</span></li>
<li class="opt"><b>D</b><span>“Yes. It was on the first scan, and nobody there saw it. You should never have been given that drug.”<small>Honest about the film, and it opens with blame.</small></span></li></ol>
<div class="strip frag"><b>C.</b> What you think, how sure you are, and that you are sorry. On the same day.</div></div>
<div class="sep"><figure class="fig"><img src="img/portrait.svg" alt="Drawn portrait of Raymond Kowalczyk" style="max-height:470px;width:auto"></figure></div></div>`,
    notes: "Ask for the words, not for the principle. In group interviews patients wanted to hear what happened, why, what it means, how it will be prevented, and an apology (Gallagher 2003)."
  },
  {
    id: "talk", spoil: 1, kicker: "At the bedside · 19:40", title: "Telling Raymond and Diane",
    html: `<div class="cols2 wide-l"><div class="talk">
<p>“You came with the label inflammation of the spinal cord. We think that label is wrong.”</p>
<p class="frag">“There are blood vessels behind your cord that should be too small to see. We think the blood cannot get out, and the cord is swollen because of that.”</p>
<p class="frag">“The steroids were given for a good reason. In the problem we now suspect they can make the legs weaker, and we believe that happened to you. We have stopped them. We are sorry.”</p>
<p class="frag">“Tomorrow at eight we look at the vessels, with a thin tube from the groin. Some strength should come back, over months. Nobody can promise how much.”</p>
<p class="frag">“Diane, your calendar is why we looked again. What would you like to ask?”</p></div>
<div class="sep side"><h4 class="lab">What each line does</h4>
<ol class="chk"><li><b>The change comes first.</b> No long introduction.</li>
<li class="frag" data-at="1"><b>What we see,</b> in everyday words.</li>
<li class="frag" data-at="2"><b>The harm.</b> The good reason, what it did, and sorry. No names.</li>
<li class="frag" data-at="3"><b>What comes next,</b> and what nobody knows.</li>
<li class="frag" data-at="4"><b>Then silence.</b> They speak now.</li></ol></div></div>`,
    notes: "One person reads the doctor, another answers as Raymond. From the note of the family meeting."
  },
  {
    id: "film", spoil: 2, kicker: "Catheter angiogram · day 1", title: "What should turn black, and what should not?",
    html: `<div data-anim="cord-film" data-opts='{"run":"dsa","to":3}'></div>`,
    notes: "The first three seconds run slower than life, the rest faster; “Real speed” shows the true pace. Computed film on the spine of the case; the x-ray background comes from an open chest CT."
  },
  {
    id: "dx", spoil: 2, kicker: "Diagnosis", title: "Spinal dural arteriovenous fistula: a rare disease with a typical patient",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="who"></div>
<p class="cap">Signs at diagnosis in the largest registry, 1,916 people in 15 countries[@ElHajj2026]; sacral signs in 80 people[@Jellema2003].</p></div>
<div class="sep"><div class="stat c"><b>9 months</b><span>from the first symptom to the diagnosis (median; middle half 4 to 18). 35% had a wrong diagnosis first[@ElHajj2026].</span></div>
<div class="stat" style="margin-top:28px"><b>63 years</b><span>median age. Three of four are men.</span></div>
<p class="cap" style="margin-top:28px">Dural: in the outer skin of the nerve root. Arteriovenous: from artery to vein. Fistula: an opening that should not be there. All shunts of the spine together: 0.23 per 100,000 people a year in one region of Japan[@Hiramatsu2022].</p></div></div>`,
    notes: "Raymond is 64, nine months, with every sign in the list."
  },
  {
    id: "plumbing", spoil: 2, kicker: "Mechanism", title: "The cord cannot drain, so it swells",
    html: `<div data-anim="cord-plumbing" data-opts='{"to":6}'></div>`,
    notes: "The scene is seen from behind, so his left is on the left. On the angiogram it was on the right. 107 is measured (148/86); 79 is 74% of it, the mean of nine operations. Dashed parts of the bars show the direction only."
  },
  {
    id: "did", spoil: 2, kicker: "His question, answered", title: "Did the steroids do it? Probably, and not only to him",
    html: `<div data-anim="cord-steroids" data-opts='{"from":5}'></div>`,
    notes: "161 patients in case series, 86 case reports, and a cohort of 516 followed for at least three years. Association, not proof."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 6 · “One go, please.”", title: "How do you close this fistula?",
    html: `<div class="cols2"><div><table class="bt"><colgroup><col style="width:42%"><col></colgroup><thead><tr><th>What the angiogram says</th><th></th></tr></thead><tbody>
<tr><td>Feeding artery</td><td>One, left T8</td></tr><tr><td>Draining vein</td><td>One, about 2 mm wide</td></tr>
<tr><td>Artery of the lower cord</td><td>Left T10, a stem of its own</td></tr></tbody></table>
<table class="bt" style="margin-top:26px"><colgroup><col style="width:42%"><col></colgroup><thead><tr><th>What the patient brings</th><th></th></tr></thead><tbody>
<tr><td>Legs</td><td>13 of 50 points, cannot stand</td></tr><tr><td>Anesthesia</td><td>Fit; sleep apnea on CPAP</td></tr></tbody></table></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Glue through the catheter, no wound<small>The first attempt closes 72 of 100. His branch is thin and curved.</small></span></li>
<li class="opt ok"><b>B</b><span>Operate at T8: a clip on the draining vein</span></li>
<li class="opt"><b>C</b><span>Operate at T8: a clip on the feeding artery, which is easier to reach<small>The dura has other small arteries, and they find the same hole.</small></span></li>
<li class="opt"><b>D</b><span>Rest first: after both injections his legs came back by themselves<small>Each time to a lower step, and the hole stays open.</small></span></li></ol>
<div class="strip frag"><b>B</b> for him. In a frail patient A can be the better answer.</div></div></div>`,
    notes: "The operation and the glue were explained to him, with the numbers. On C: when glue reached the vein, none of 12 fistulas came back; when it stopped in the artery, 8 of 12 did (Jellema 2005)."
  },
  {
    id: "evidence", spoil: 2, kicker: "Evidence for treatment", title: "First attempt: surgery closes 97 of 100, glue 72",
    html: `<div class="cols2 w-fig"><div><div class="chart tall" data-chart="closure"></div>
<p class="cap">Bars with 95% intervals. Top: 588 of 609 and 363 of 503[@Bakker2015]. Bottom: free of recurrence at one year[@ElHajj2026].</p></div>
<div class="sep side"><h4 class="lab">How far it goes</h4>
<ol class="chk"><li><b>Nobody was randomized.</b> Surgeons may have had the easier fistulas.</li>
<li><b>Improvement</b> was more likely after surgery: odds ratio 2.73 (1.67 to 4.48)[@Goyal2019].</li>
<li><b>Complications</b> did not clearly differ: 1.78 (0.97 to 3.26)[@Goyal2019].</li></ol>
<div class="strip frag">With glue the first attempt fails in about 28 of 100, and Raymond has little left to lose.</div></div></div>`,
    notes: "35 series, 1,112 people (Bakker 2015); 57 series, 2,029 people (Goyal 2019). A newer analysis found initial failure in 2.3% after surgery and 32.2% after embolization (Musmar 2025)."
  },
  {
    id: "op", spoil: 2, kicker: "Operation · day 2", title: "The clip goes on. What will the veins do?",
    html: `<div data-anim="cord-clip"></div>`,
    notes: "Drawn from the operative note. The dye is indocyanine green. Nerve signals: evoked potentials, small shocks at the ankle recorded at the head, and the other way round. Permanent clip at 10:31, 28 h before the chair of the next question."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · day 3, 14:20", title: "The day after surgery his legs go like lead. What first?",
    html: `<div class="cols2"><div>
<p>First time in the chair. After eight minutes both hips fall from 2 to 1. The wound is flat, nothing hurts, his arms are fine.</p>
<div class="frag"><h4 class="lab" style="margin-top:22px">Mean arterial pressure, mm Hg</h4><div class="chart" data-chart="map"></div>
<p class="cap">96/58 in the chair, 126/72 after twenty minutes flat. The MRI comes next.</p></div></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>MRI of the cord at once, and everything else after it<small>The right scan and the second step. What is his blood pressure now?</small></span></li>
<li class="opt ok"><b>B</b><span>Lay him flat, take the pressure, then MRI before any drug</span></li>
<li class="opt"><b>C</b><span>Full-dose heparin now, MRI when the scanner is free<small>The cord’s veins can clot: 3 of 10 in one series[@Saito2021]. If it is a hematoma, heparin finishes the cord.</small></span></li>
<li class="opt"><b>D</b><span>Operating room: new weakness is a hematoma until proven otherwise<small>A fair fear. The wound is flat and nothing hurts, so look first.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>B.</b> An injured cord feels every drop in pressure. Lying flat brought his legs back in twenty minutes.</div></div></div>`,
    notes: "A hematoma needs the surgeon and a clot needs heparin: opposite treatments, so the scan comes first."
  },
  {
    id: "waiting", spoil: 2, kicker: "Prognosis", title: "What waiting costs, and what he can expect",
    html: `<div data-anim="cord-waiting"></div>`,
    notes: "Dots are means, bars 1 SD; the lines between them are drawn (Takai 2019, 40 patients). Not randomized: sicker patients may also have been recognized later."
  },
  {
    id: "prognosis", spoil: 2, kicker: "After treatment", title: "About half walk better; feeling improves least often",
    html: `<div class="cols2 w-fig"><div><div class="chart tall" data-chart="outcome"></div>
<p class="cap">Registry, median follow-up 20 months, with 95% intervals from the counts[@ElHajj2026]. Feeling: 516 people followed for three years or more[@Yang2026].</p></div>
<div class="sep side"><h4 class="lab">What goes with less recovery</h4>
<ol class="chk"><li><b>A longer illness.</b> Those whose legs improved had been ill for 0.8 years, the others for 3.1 (medians)[@Ronald2020].</li>
<li><b>Steroids before treatment.</b> About half the odds of getting better: 0.56 (95% CI 0.40 to 0.78)[@Yang2026].</li>
<li><b>Time.</b> A third lose ground again within ten years[@Pang2026].</li></ol>
<div class="strip frag">His legs: 13 points on day 0, 22 on day 9, 39 of 50 at month 6. Better than most.</div></div></div>`,
    notes: "Associations, not causes. Odds ratio: 1 means no difference. A longer course also went with less improvement in the cohort of 516 (odds ratio 0.69, 0.53 to 0.88); its abstract does not say per how many months."
  },
  {
    id: "miss", spoil: 2, kicker: "Don’t miss", title: "Five ways this diagnosis gets lost",
    html: `<table class="bt" style="font-size:25px;line-height:1.5"><colgroup><col style="width:29%"><col style="width:34%"><col></colgroup><thead><tr><th>The trap</th><th>How it caught Raymond</th><th>What to do</th></tr></thead><tbody>
<tr><td>Counting from the collapse</td><td>“Two weeks” on paper, nine months at home</td><td>Ask for the last normal day, and ask again</td></tr>
<tr class="frag"><td>Blaming the lumbar canal</td><td>A narrow canal and two injections</td><td>Brisk knees and a numb belly are not roots</td></tr>
<tr class="frag"><td>Trusting the word myelitis</td><td>Vessels on the first film, not in the report</td><td>Look behind the cord yourself</td></tr>
<tr class="frag"><td>More steroid when he gets worse</td><td>Four grams; legs gone after 27 hours</td><td>Worse on treatment: question the diagnosis</td></tr>
<tr class="frag"><td>One normal angiogram</td><td>Avoided: all 26 arteries were seen</td><td>Vessels on MRI? Look again, level by level[@Barreras2017]</td></tr></tbody></table>
<div class="strip c frag">Nobody was careless. Everyone had one piece, and nobody had asked for the disc.</div>`,
    notes: "One row at a time. Let the room fill in the right column."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "Summary", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Start the clock on the last normal day.</h4><p>An inflamed cord is at its worst within three weeks. Months of steps are something else.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Look behind the cord yourself.</h4><p>The vessels were on the first film. Twelve days passed before anyone looked.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Worse after steroids? Stop them and image the vessels.</h4><p>The sooner the fistula is closed, the more there is to save.</p></div></div></div>`,
    notes: "Ask first, then show."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 8 · a new patient", title: "Another man, and his legs are gone in ten minutes",
    html: `<div class="cols2"><div>
<p>A 66-year-old man with high blood pressure. At 14:10 a tearing pain between the shoulder blades. At 14:20 he cannot move his legs.</p>
<table class="bt tight" style="margin-top:20px"><colgroup><col style="width:46%"><col></colgroup><thead><tr><th>16:00, emergency department</th><th></th></tr></thead><tbody>
<tr><td>Blood pressure, right arm</td><td>182/96</td></tr><tr><td>Blood pressure, left arm</td><td>128/70</td></tr>
<tr><td>Pin</td><td>Lost from T6 down</td></tr><tr><td>Vibration (back of the cord)</td><td>Felt at both ankles</td></tr><tr><td>MRI of the cord, 15:30</td><td>Normal</td></tr></tbody></table></div>
<div class="sep"><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>MR angiogram of the spinal canal, as for Raymond<small>Right for months in steps. This took ten minutes.</small></span></li>
<li class="opt"><b>B</b><span>None: it is a cord infarct, raise his blood pressure first<small>Perhaps it is one. With a torn aorta a higher pressure can kill him.</small></span></li>
<li class="opt ok"><b>C</b><span>CT angiogram of the aorta</span></li>
<li class="opt"><b>D</b><span>MRI of the cord again, with diffusion images<small>It may show the infarct. It does not show why.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Minutes mean a blocked artery. Pain and unequal arms mean the aorta. The first MRI was normal in 24% of cord infarcts[@Zalewski2019].</div></div></div>`,
    notes: "The same first question, another answer."
  },
  {
    id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions",
    html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`,
    notes: "Optional, about nine minutes."
  },
  /* ------------------------------------------------ backup */
  {
    id: "avoid", backup: true, spoil: 2, kicker: "Safety · the night before", title: "Six orders that can take what is left of his legs",
    html: `<table class="bt" style="font-size:23px"><colgroup><col style="width:34%"><col style="width:43%"><col></colgroup><thead><tr><th>Order</th><th>Why not</th><th>How sure</th></tr></thead><tbody>
<tr><td>Any steroid, dexamethasone for nausea included</td><td>55% got worse in pooled series[@Palermo2026]</td><td>Case series</td></tr>
<tr><td>A liter of saline as a bolus</td><td>It fills veins that cannot empty</td><td>Expert opinion</td></tr>
<tr><td>Mean pressure pushed above 90, or left below 80</td><td>The vein follows the artery up[@Hassler1989]; a starved cord fails when pressure falls</td><td>Nine operations; expert opinion</td></tr>
<tr><td>Full-dose heparin</td><td>Nobody has seen a clot, and a bleed in the canal would end it</td><td>Expert opinion</td></tr>
<tr><td>Another lumbar puncture</td><td>Reported just before sudden worsening[@Alhendawy2021]</td><td>Case reports</td></tr>
<tr><td>Succinylcholine for the tube</td><td>Muscles without nerves release potassium[@Martyn2006]</td><td>Well established</td></tr></tbody></table>
<div class="strip">After the clip most of this list ends. Fluids are allowed again, and the pressure must not fall.</div>`,
    notes: "Rocuronium was used, and ondansetron without dexamethasone."
  },
  {
    id: "supply", backup: true, spoil: 2, kicker: "Anatomy", title: "The lower cord lives on one artery",
    html: `<div class="cols2 w-seq"><div data-anim="inlineviewer" data-opts='{"study":"dsa","series":"l10ap","frame":5,"height":590,"arrow":{"xy":[942,938],"r":26,"frame":5}}'></div>
<div class="sep"><h4 class="lab">The artery of Adamkiewicz</h4><ol class="chk"><li><b>Present in 85%</b> of people, and single in 87% of those[@Taterra2019].</li>
<li><b>On the left in 77%,</b> from a level between T8 and L1 in 89%[@Taterra2019].</li>
<li><b>Its sign is the hairpin.</b> It climbs with the nerve root, turns, and runs down the front of the cord.</li>
<li><b>Raymond’s</b> comes from left T10, two levels below the fistula.</li></ol>
<p class="cap">Left T10, 2.5 seconds after the injection. Numbers from 60 studies, 5,437 people.</p></div></div>`,
    notes: "If it shares its stem with the fistula, glue is dangerous and the surgeon is asked."
  },
  {
    id: "classes", backup: true, spoil: 2, kicker: "Other shunts of the spine", title: "Where artery meets vein decides how it shows",
    html: `<table class="bt num" style="font-size:25px"><colgroup><col style="width:32%"><col><col style="width:22%"></colgroup><thead><tr><th>Name</th><th>Where the artery meets the vein</th><th>Of 45 people</th></tr></thead><tbody>
<tr class="hl"><td>Dural fistula</td><td>In the dura, at the sleeve of a nerve root</td><td>31</td></tr>
<tr><td>Epidural fistula</td><td>In the veins outside the dura</td><td>7</td></tr>
<tr><td>Perimedullary fistula</td><td>On the surface of the cord</td><td>5</td></tr>
<tr><td>Arteriovenous malformation</td><td>In a tangle of vessels, in or on the cord</td><td>2</td></tr></tbody></table>
<div class="cols3" style="margin-top:34px"><div class="stat"><b>7 of 14</b><span>high in the neck: bled</span></div><div class="stat sep"><b>0 of 24</b><span>chest and lower back: bled</span></div><div class="stat sep c"><b>23 of 24</b><span>chest and lower back: a congested cord</span></div></div>
<p class="cap">All shunts found in one region of Japan in ten years[@Hiramatsu2022].</p>`,
    notes: "The level matters more than the name: bleeding in the neck, congestion below."
  },
  {
    id: "piece", backup: true, spoil: 2, kicker: "Contrast", title: "The missing piece: one segment that stays dark",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"spine","series":"t1post","plane":"sag","world":[1,-50,-207],"zoom":4.6,"height":590,"arrow":{"w":[1,-57,-207],"r":5},"steps":[{"series":"t2"}]}'></div>
<div class="sep side"><div class="stat c"><b>19 of 44</b><span>enhancing cords with a dural fistula had it</span></div><div class="stat" style="margin-top:26px"><b>0 of 144</b><span>other cord diseases had it</span></div>
<ol class="chk" style="margin-top:22px"><li>If it is there, look for vessels.</li><li>If it is not, you know nothing new.</li></ol>
<p class="cap">Zalewski and colleagues, 2018[@Zalewski2018a]. Here T9, 19 mm. Next press: the same place on T2, bright without a gap.</p></div></div>`,
    notes: "44 of 51 people with a dural fistula and a contrast MRI had a cord that took up contrast; 19 of these 44 showed the sign."
  },
  {
    id: "water", backup: true, spoil: 2, kicker: "Level", title: "The hole is at T8, the water runs to the tip",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"thin","series":"t2","plane":"ax","world":[4,-56,-187],"zoom":1.6,"height":590,"arrow":{"w":[-5,-59.8,-187],"r":2},"cap":"T8, cut across: the vein comes in from his left.","steps":[{"plane":"sag","world":[0,-57,-290],"zoom":1.7,"arrow":{"w":[0,-54,-300],"r":4,"from":"tl"},"cap":"From the side: the bright signal ends with the cord, at L1."}]}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>The vein</b> enters at left T8, 1.7 mm wide.</li>
<li data-cur="1"><b>The signal</b> reaches the tip of the cord in 85%[@Lindenholz2014], wherever the fistula sits.</li>
<li><b>So the bright part</b> does not tell you where to operate.</li>
<li><b>After closure</b> a signal shorter by half at three months went with improvement[@Luo2022]. His fell from 175 to 80 mm.</li></ol></div></div>`,
    notes: "Search the whole spine from the neck to the sacrum, however low the signal."
  },
  {
    id: "accuracy", backup: true, spoil: 2, kicker: "Tests", title: "The MR angiogram points, the catheter proves",
    html: `<div class="cols2"><div><h4 class="lab">Time-resolved MR angiogram</h4><div class="chart tall" data-chart="mra"></div><p class="cap">Pooled, with 95% intervals[@Raymaekers2025]. The exact level is wrong in one of four.</p></div>
<div class="sep"><h4 class="lab">Why 30 catheter angiograms were called normal</h4><div class="chart tall" data-chart="falseneg"></div><p class="cap">18 people in whom a fistula was found later[@Barreras2017]. All three causes can be corrected.</p></div></div>
<div class="strip">Vessels on the MRI and a “normal” angiogram do not fit together. Ask which levels were injected, and look at the film yourself.</div>`,
    notes: "In 302 spinal angiograms no neurological complication; 31% of those sent as transverse myelitis had a vascular malformation (Chen 2011)."
  },
  {
    id: "drawn", backup: true, spoil: 2, kicker: "Catheter angiogram, drawn", title: "The same film as a drawing, with names",
    html: `<div data-anim="cord-angio"></div>`,
    notes: "Drawn from the vessels of the simulated MRI, seen from the front. Times are illustrative and a little slower than in the film."
  },
  {
    id: "closed", backup: true, spoil: 2, kicker: "Control angiogram · day 7", title: "The same artery, five days after the clip",
    html: `<div data-anim="cord-film" data-opts='{"run":"after"}'></div>`,
    notes: "Predict, then run both films together."
  },
  {
    id: "csf", backup: true, spoil: 2, kicker: "Spinal fluid and contrast", title: "Cells, protein and contrast do not settle it",
    html: `<div class="cols2"><div><div class="chart tall" data-chart="separate"></div><p class="cap">247 people with inflammation, 30 with abnormal vessels[@Barreras2018].</p></div>
<div class="sep"><h4 class="lab">Raymond</h4><ol class="chk"><li><b>3 white cells,</b> protein 74 mg/dL, no bands. With abnormal vessels the protein was high in 74%[@Barreras2018].</li><li><b>Contrast</b> in patches from T7 to T11. With abnormal vessels 60% took it up[@Barreras2018].</li><li><b>Length:</b> eight vertebrae.</li></ol>
<div class="strip c">High protein without cells means a leaky barrier. It does not mean inflammation.</div>
<p class="cap">In 49 people the fluid could not separate this disease from three kinds of myelitis[@Saridas2026].</p></div></div>`,
    notes: "Oligoclonal bands were almost exclusive to the inflammatory group, though only 45% of them had bands."
  },
  {
    id: "criteria", backup: true, spoil: 2, kicker: "Criteria of 2002", title: "He never met the criteria for transverse myelitis",
    html: `<table class="bt" style="font-size:26px;line-height:1.55"><colgroup><col style="width:54%"><col></colgroup><thead><tr><th>What the criteria ask for</th><th>Raymond</th></tr></thead><tbody>
<tr><td>Signs on both sides, and a clear sensory level</td><td>Yes, T10</td></tr>
<tr><td>Nothing that presses on the cord</td><td>Yes</td></tr>
<tr><td>Inflammation: cells, a high IgG index, or contrast uptake</td><td>Contrast uptake only</td></tr>
<tr class="hl"><td>Worst point between 4 hours and 21 days</td><td>No: nine months</td></tr>
<tr class="hl"><td>No abnormal vessels on the surface of the cord</td><td>No: T7 to T12</td></tr></tbody></table>
<div class="strip">The last line has been an exclusion since 2002[@TMCWG2002]. Of 226 people with suspected idiopathic myelitis, 41 met the criteria[@Zalewski2018b].</div>`,
    notes: "The criteria also exclude radiation, an infarct pattern, connective tissue disease, infections, and brain lesions of MS."
  },
  {
    id: "antibody", backup: true, spoil: 2, kicker: "Antibodies", title: "AQP4 and MOG: a positive test decides, a negative one does not",
    html: `<div class="cols3"><div class="stat"><b>76%</b><span>of people with neuromyelitis optica have AQP4 antibodies in a cell-based test (95% CI 67 to 82)[@RuizGaviria2015]</span></div>
<div class="stat sep"><b>99%</b><span>of people without the disease test negative[@RuizGaviria2015]</span></div>
<div class="stat sep"><b>3 of 6</b><span>long “idiopathic” myelitis cases in one county turned out to have one of the two antibodies[@Sechi2019]</span></div></div>
<ol class="chk" style="margin-top:36px"><li><b>Ask for a cell-based test in serum.</b> The MOG criteria of 2023 are built on it[@Banwell2023].</li>
<li><b>Draw the blood before the exchange.</b> Exchange washes antibodies out.</li>
<li><b>Do not wait for it</b> when the time course and the film point elsewhere.</li></ol>`,
    notes: "Raymond: both negative on day 2, during the operation."
  },
  {
    id: "infarct", backup: true, spoil: 2, kicker: "The mimic next door", title: "A cord infarct: worst within hours, and the first MRI can be normal",
    html: `<div class="cols2"><div data-anim="cordsection" data-opts='{"level":"thoracic","preset":"asa","surround":"none","story":false,"caption":false,"labelSide":"none","w":700,"h":520,"aria":"Cord cut across, the front two thirds damaged"}'></div>
<div class="sep"><div class="chart tall" data-chart="infarct"></div><p class="cap">133 people with a spontaneous cord infarct[@Zalewski2019]. The front artery feeds the front two thirds: strength, pain and temperature go, vibration stays.</p></div></div>`,
    notes: "23% had a stuttering course. Look for the aorta when there is pain."
  },
  {
    id: "cranial", backup: true, spoil: 2, kicker: "Above the spine", title: "A fistula in the head can swell the cord in the neck",
    html: `<div class="cols3"><div class="stat"><b>6 men</b><span>aged 60 to 69 with swelling of the upper cord or brainstem from a fistula in the head</span></div>
<div class="stat sep c"><b>5 of 6</b><span>were given steroids for presumed myelitis</span></div>
<div class="stat sep c"><b>4 of 5</b><span>got acutely worse afterward</span></div></div>
<p class="cap">One neuroscience center, 2015 to 2020[@Whittam2021]. The vessels were missing on MRI in three and overlooked in three.</p>
<div class="strip" style="margin-top:34px">If the whole spine is normal on the catheter angiogram, film the arteries of the head and neck in the same week.</div>`,
    notes: "Signal in the neck cord, an older man, worse on steroids: think of it."
  },
  {
    id: "bladder", backup: true, spoil: 2, kicker: "Bladder", title: "The bladder needs its own plan",
    html: `<div class="cols2 wide-l"><div><h4 class="lab">Left behind after voiding, mL</h4><div class="chart tall" data-chart="residual"></div></div>
<div class="sep"><ol class="chk"><li><b>Day 0:</b> scan after voiding, then a catheter that stays. 690 mL.</li>
<li><b>Day 5:</b> out. He voids 120 mL and learns to pass a catheter every 6 hours.</li>
<li><b>Month 3:</b> pressure test of the bladder: a weak muscle, a sphincter that opens.</li>
<li><b>Month 6:</b> one catheter at bedtime, kidney ultrasound once a year.</li></ol>
<div class="strip">Tamsulosin was stopped. It lowers standing pressure and treats a prostate that was never the problem.</div></div></div>`,
    notes: "Erections and bowels belong to the same segments. Ask at every visit."
  },
  {
    id: "nerves", backup: true, spoil: 2, kicker: "Nerve tests", title: "The signal is on time at the knee and late at the brain",
    html: `<div class="cols2 w-fig"><div data-anim="trace" data-opts='{"type":"ssep","nerve":"tibial","right":{"N8":8.9,"N22":{"p":23.4,"amp":0.4},"P37":{"p":47.6,"amp":0.4}},"left":{"N8":8.8,"N22":{"p":23.9,"amp":0.4},"P37":{"p":49.2,"amp":0.3}},"h":560,"teach":["Small shocks at each ankle. The signal passes the knee on time. At the lower cord the answer is already small.","It reaches the top of the brain about ten milliseconds late, from both legs."]}'></div>
<div class="sep side"><h4 class="lab">What the needle and the shocks add</h4><ol class="chk"><li><b>Sensory nerves of the legs: normal.</b> The damage lies above the ganglion, in the cord or the roots.</li>
<li><b>Motor answers: small.</b> The cells in the tip of the cord are gone.</li><li><b>Normal speed.</b> No sign of a disease of the nerve sheath.</li></ol>
<div class="strip">They say where and how much. They never say why.</div>
<p class="cap">In 18 people with shunts of the spine the answers from the legs were abnormal in 16[@Linden1996].</p></div></div>`,
    notes: "Useful as a baseline for the operating room."
  }
],
quiz: [
  { q: "How long does an inflamed spinal cord take to reach its worst point, by the criteria of 2002?", a: ["Less than 4 hours", "4 hours to 21 days", "1 to 3 months", "More than 6 months"], c: 1, why: "Months of steps are outside the range[@TMCWG2002]. Abnormal vessels on the cord exclude the diagnosis as well." },
  { q: "Knee jerks 3+, ankle jerks absent, numb from the navel down. Which single lesion does this?", a: ["Roots at L4 to L5", "One spot in the neck", "Thoracic cord down to the conus", "Both femoral nerves"], c: 2, why: "Long fibers damaged in the chest make the knees brisk. Lost cells at S1 silence the ankles." },
  { q: "He cannot stand 27 hours after the first gram of methylprednisolone. What next?", a: ["Finish the five-day course", "Plasma exchange today", "Prednisone by mouth, stepping down", "Stop, and look at the pictures"], c: 3, why: "Worse on the treatment means a new look at the diagnosis. In pooled series 54.7% with a dural fistula got worse after steroids[@Palermo2026]." },
  { q: "The report says myelitis. Which finding on the T2 film changes the plan?", a: ["The long bright cord", "Dark winding dots behind the cord", "The narrow canal at L4 to L5", "Disc wear in the neck"], c: 1, why: "They are vessels that should be too thin to see. All 53 people in one series had them[@Lindenholz2014]." },
  { q: "What is the missing-piece sign?", a: ["One segment that stays dark inside a long lesion that takes up contrast", "A vertebra that has collapsed", "A vessel lost on the angiogram", "A cord that ends too high"], c: 0, why: "Seen in 19 of 44 cords with a dural fistula that took up contrast, and in none of 144 people with other cord diseases[@Zalewski2018a]." },
  { q: "How often does a time-resolved MR angiogram name the exact level?", a: ["25%", "50%", "76%", "99%"], c: 2, why: "The side is right in 91%, the exact level in 76%[@Raymaekers2025]. The catheter angiogram still has to see every level." },
  { q: "The fistula is at T8. Why is the tip of the cord bright?", a: ["The cord cannot drain, and water collects at its lower end", "A second fistula at L1", "A tumor of the conus", "The epidural injections"], c: 0, why: "The signal reached the conus in 85%[@Lindenholz2014]. It does not show where the fistula is." },
  { q: "In nine operations, how high was the pressure in the draining vein, compared with the arterial pressure?", a: ["About 10%", "About 25%", "About 50%", "About 74%"], c: 3, why: "It also rose with the arterial pressure[@Hassler1989]. That fits legs that fail on ladders and recover with rest." },
  { q: "In a registry of 1,916 people, how long did the diagnosis take (median)?", a: ["2 weeks", "2 months", "9 months", "3 years"], c: 2, why: "Nine months, middle half 4 to 18. A wrong diagnosis came first in 35%[@ElHajj2026]." },
  { q: "How many fistulas does the first attempt close?", a: ["Surgery 97 of 100, embolization 72", "Surgery 72, embolization 97", "Both about 85", "Both about 50"], c: 0, why: "96.6% and 72.2% in 1,112 people, none of them randomized[@Bakker2015]." },
  { q: "The ankle jerk needs the cord segment S1. Behind which bone does this segment lie?", a: ["S1", "L4 to L5", "T12 to L1", "T8"], c: 2, why: "The cord ends at L1, and all sacral segments sit in its tip[@Canbay2014]. At L4 to L5 there are only roots, so a narrow canal there can silence an ankle jerk and can never make a knee jerk brisk." },
  { q: "Legs weak within minutes, pin lost, vibration kept. The MRI of the cord two hours later is normal. What does that tell you?", a: ["The cord is healthy: look at the nerves", "Inflammation, which shows up later", "The wrong level: scan the lumbar canal", "Little: an infarct can be invisible at first"], c: 3, why: "The first MRI was normal in 24% of cord infarcts[@Zalewski2019]. The pace says artery, and pin lost with vibration kept says the artery in front of the cord." },
  { q: "The day after the clip he is weaker in the chair, BP 96/58. What first?", a: ["Lay him flat, then MRI before any anticoagulant", "Full-dose heparin", "Methylprednisolone 1 g", "Back to the operating room"], c: 0, why: "A hematoma and a clot in the veins need opposite treatments. In him it was the blood pressure." },
  { q: "A 44-year-old whose legs were completely normal last Sunday is numb to the waist by Thursday. Since then nothing has changed. Which group of causes has this pace?", a: ["A blocked artery", "Inflammation", "Abnormal vessels", "Pressure from a worn spine"], c: 1, why: "Four days to the worst point, and then a plateau: the pace of inflammation[@Barreras2018]. A short lesion with a second one in the brain would point to multiple sclerosis[@Montalban2025]." },
  { q: "Which function improves least often after the fistula is closed?", a: ["Walking", "Overall disability", "Feeling", "Bladder"], c: 2, why: "Walking 55%, disability 50%, bladder 46%[@ElHajj2026], feeling 26%[@Yang2026]." }
],

glossary: [
  ["Abdominal reflex", "A light scratch on the belly pulls the navel toward it. It disappears when the cord is damaged above that level."],
  ["Anterior spinal artery", "The artery on the front of the cord. It feeds the front two thirds: strength, pain and temperature. The back of the cord, with vibration, has arteries of its own."],
  ["Artery of Adamkiewicz", "The main artery of the lower spinal cord. It makes a hairpin turn and is usually found on the left between T8 and L1."],
  ["AQP4 antibody", "An antibody against a water channel of the nervous system. It causes most cases of neuromyelitis optica."],
  ["Axial", "A picture that cuts the body across, seen from the feet. The patient’s right is on the left of the picture."],
  ["Beevor sign", "The navel moves up when the head is lifted, because the lower abdominal muscles are weak."],
  ["Bulbocavernosus reflex", "Squeezing the glans or clitoris makes the anus contract. It tests the last segments of the cord, S2 to S4."],
  ["Catheter angiogram", "X-ray film of contrast injected through a thin tube directly into an artery. Bones are subtracted from the picture."],
  ["Cauda equina", "The bundle of nerve roots below the end of the cord. Damage there makes reflexes weak or absent, never brisk."],
  ["Conus medullaris", "The tip of the spinal cord, at the height of the first lumbar vertebra. It serves the feet, bladder, bowel and saddle."],
  ["Contrast uptake (enhancement)", "Contrast leaks into tissue whose vessels are damaged. It shows a leak, whatever the cause."],
  ["CSF", "Cerebrospinal fluid, the clear water around the brain and the cord."],
  ["Dermatome", "The strip of skin served by one nerve root. T10 lies at the navel, S2 to S5 form the saddle."],
  ["Dura", "The tough outer skin of the brain and cord. It follows each nerve root for a short way as a sleeve."],
  ["Embolization", "Closing a vessel from the inside through a catheter, for example with glue."],
  ["Epidural steroid injection", "Steroid injected into the space outside the dura, usually for back or leg pain."],
  ["Evoked potentials", "Small shocks at the ankle recorded at the head, or the other way round. They show during an operation whether the cord still conducts."],
  ["Fasciculation", "A small flicker under the skin: one nerve cell fires its muscle fibers by itself. A sign of damage to that cell or its nerve."],
  ["Gadolinium", "The contrast agent used in MRI."],
  ["IgG index", "Compares antibodies in the spinal fluid with those in the blood. Above 0.70 the nervous system makes its own."],
  ["Indocyanine green", "A dye that glows under the operating microscope and shows which vessel fills first."],
  ["Interquartile range (IQR)", "The middle half of all values."],
  ["Laminectomy", "Taking off the back arch of a vertebra to reach the canal."],
  ["Longitudinally extensive", "A cord lesion as long as three vertebrae or more. The words describe length and say nothing about the cause."],
  ["Mean arterial pressure", "The average pressure in the arteries over one heartbeat: diastolic pressure plus a third of the difference to systolic."],
  ["Missing-piece sign", "One segment that stays dark inside a long lesion that takes up contrast."],
  ["Modified Rankin scale", "Disability from 0 (no symptoms) to 6 (dead)."],
  ["MOG antibody disease", "An immune disease with attacks on the optic nerves, brain and cord, linked to an antibody against the surface of nerve sheaths."],
  ["Motor score of the legs", "Five key muscles in each leg, 0 to 5 points each. Normal is 50."],
  ["MRC grade", "Muscle power from 0 (nothing) to 5 (normal). At 3 the limb just lifts against gravity."],
  ["Mute toe", "The great toe does not move at all when the sole is stroked. With a paralyzed toe this is not a normal answer."],
  ["Myelitis", "Inflammation of the spinal cord."],
  ["Myelopathy", "Any disease of the spinal cord, whatever the cause."],
  ["Nadir", "The worst point of an illness."],
  ["Neuromyelitis optica (NMOSD)", "An immune disease with severe attacks on the optic nerves and long lesions of the cord."],
  ["Odds ratio", "How the odds of an event compare between two groups. 1 means no difference."],
  ["Oligoclonal bands", "Antibodies made inside the nervous system. Common in multiple sclerosis."],
  ["Plantar response", "Stroking the sole makes the great toe go down. If it rises, the fibers from the brain are damaged."],
  ["Plasma exchange", "Blood plasma with its antibodies is removed and replaced, usually five times in ten days."],
  ["Post-void residual", "The urine left in the bladder right after passing water."],
  ["Rituximab", "A drug that removes B cells, the cells that make antibodies. It works over weeks and prevents later attacks of some immune diseases."],
  ["Root sleeve", "The short tube of dura around a nerve root as it leaves the canal."],
  ["Saddle area", "The skin that would touch a saddle: buttocks, genitals and the inside of the upper thighs. Segments S2 to S5 serve it."],
  ["Sagittal", "A picture that cuts the body lengthwise, seen from the side."],
  ["Segment of the cord", "The slice of cord that sends out one pair of nerves. It lies higher than the bone with the same name, because the cord ends at L1."],
  ["Segmental artery", "One of the paired arteries that leave the aorta at every vertebra and run along the rib."],
  ["Spasticity", "Muscles that catch when stretched quickly. A sign of damage to the fibers from the brain."],
  ["Spinal shock", "The first days after a sudden, complete cut of the cord, when every reflex below it is silent."],
  ["T2", "An MRI picture in which water is white. Swelling in the cord shows as bright signal."],
  ["Vibration sense", "Tested with a tuning fork on bone. It travels in the back of the cord."]
],

faq: [
  ["Why not finish the steroids and wait for the antibodies?", "He got worse on them, and that is a warning. In pooled case series 54.7% of people with a dural fistula got worse after steroids[@Palermo2026]. Among 226 people sent with suspected idiopathic myelitis, 41 had a vascular cause and 12 neuromyelitis optica[@Zalewski2018b]."],
  ["Why not give plasma exchange anyway, just in case?", "It may be considered for myelitis that fails steroids[@Scott2011]. Here it has no target. It costs a large central line, shifts of fluid, and the days in which the fistula could be closed."],
  ["If vessels are on the MRI, is a catheter angiogram still needed?", "Yes, before treatment. Bright cord plus visible vessels make it mandatory[@Toossi2012]. The MR angiogram names the exact level in 76%[@Raymaekers2025], and the surgeon has to know where the artery of the cord arises."],
  ["The catheter angiogram is normal. What now?", "Look again. Thirty such studies in 18 people had been called normal, always for a reason that could be corrected[@Barreras2017]. If every level of the spine was seen, film the arteries of the head and neck: a fistula there can swell the upper cord[@Whittam2021]."],
  ["Does every such fistula show vessels on MRI?", "Nearly, on good thin slices: 53 of 53 in one series[@Lindenholz2014], but 45% in an older one[@Gilbertson1995]. One published patient had none, and lost his legs after steroids and a lumbar puncture[@Alhendawy2021]. If the story fits, get the MR angiogram even when the T2 looks clean."],
  ["Could embolization come first, with surgery in reserve?", "Many centers do that. The price is a second procedure for about one in four[@Bakker2015]. One year later 97.8% were free of recurrence after surgery, 87.8% after both, and 83.6% after embolization alone[@ElHajj2026]. Raymond could not afford a failed first attempt."],
  ["How much will come back?", "About half improve in walking (55%) and a little fewer in bladder control (46%)[@ElHajj2026]. Feeling improves in 26%[@Yang2026]. Of people who could not stand, 73% walked better, and almost none normally[@Prieto2009]."],
  ["Does it matter how fast he is treated?", "People who got better had symptoms for a median of 0.8 years before treatment, the others for 3.1 years[@Ronald2020]. That is an association. Raymond lost most of his strength within four days, so his team counted in hours."],
  ["Can he get worse again years later?", "Yes. In a cohort followed for ten years, a third declined later[@Pang2026]. New weakness or more residual urine means MRI within days, and an angiogram if vessels are back."],
  ["Did the steroids do lasting damage?", "Nobody can say for one patient. In 516 people, steroids before the closure went with lower odds of improvement, 0.56 (95% CI 0.40 to 0.78)[@Yang2026]. Sicker people may have been given steroids more often."],
  ["Why would steroids make it worse?", "Unknown. They hold salt and water, and that may raise the pressure in the veins of the cord. This is a hypothesis[@Palermo2026]."],
  ["Did the epidural injections cause the fistula?", "No. His legs were heavy three months before the first one. Single reports describe sudden weakness hours after such injections in people with an unrecognized fistula[@Sharma2016][@Annaswamy2017]. How often it happens is not known."],
  ["Why was he worse the morning after the spinal tap?", "Single reports describe it: people with an unrecognized dural fistula whose legs failed right after a lumbar puncture[@Koerts2013][@GarciaCabo2017][@Alhendawy2021]. The authors blame the fall in the pressure of the spinal fluid. It is rare, and nobody knows how rare. A puncture is still right when an infection is possible; here a second one had nothing to add."],
  ["Could this be a cord infarct?", "77% of cord infarcts were at their worst within 12 hours[@Zalewski2019]. Nine months of steps do not fit, and an infarct does not make vessels behind the cord."],
  ["Can the AQP4 antibody be falsely negative?", "Yes. A cell-based test finds 76% of people with neuromyelitis optica[@RuizGaviria2015]. In him the time course and the film decide, and the negative result only agrees."],
  ["Would you think of it in a woman of 45?", "Yes, with a lower prior. One in four is a woman, and a quarter are younger than 54[@ElHajj2026]. Multiple sclerosis, MOG antibody disease and sarcoidosis move up the list."],
  ["Should he get full-dose heparin after the operation?", "Not as a routine. No trial exists. In 10 people, 3 got severely worse on days 1 to 3 from clots in the veins of the cord, and anticoagulation helped them[@Saito2021]. Scan first, then decide."],
  ["What do you write in the letter to the first hospital?", "The facts and the film: symptoms for nine months, vessels from T7 to T12 on their scan, worse after each steroid. Offer to look at it together. The aim is the next patient."]
]
});
