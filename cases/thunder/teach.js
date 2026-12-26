/* The teaching path of the case "Two days of migraine": path, slides, quiz, glossary, questions.
   Built by work/thunder/build_teach.sh from teach_path.js, teach_slides.js and teach_end.js; edit those three.
   Her numbers: dossiers/thunder.facts.md. Published numbers: dossiers/thunder.md, with [@Key] beside them. Days are counted from the headache: Tuesday 18:50 is hour 0. */
CASEPACK({ id: "thunder",

pathIntro: "One sequence through her chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The strip at the top shows the time in the case. Days are counted from the evening the headache began.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. The page came from the emergency department at 11:35."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 2, 11:35", k: [["Headache", "40 h 45 min"], ["CT", "normal"]] } },
    say: "Priya Raman is 46, an accountant, and it is March. She has had migraines since she was 23. This headache began on Tuesday evening, and today is Thursday: day 2. Her CT was read as normal. A drip with metoclopramide, a drug for nausea that also eases migraine, took the pain from 8 to 4. A prescription for sumatriptan, a migraine tablet, is already written. The question is fair. The panel on the right is yours: write down what you think of, and rank it.",
    ask: "What would have to be true for this plan to be safe?",
    consider: [
      "It would have to be her migraine. The page says “migraines” and “bad headache”. It does not say that the two are alike.",
      "The CT would have to exclude what you fear. You need to know which questions a normal scan answers.",
      "The examination would have to be normal. Find out who did it, and how.",
      "Relief would have to mean something."
    ],
    faq: [
      ["Why count from Tuesday?", "Every test and every risk in this case keeps time from the first minute of the headache. Tuesday, 18:50, is hour 0. The hospital door opened at hour 39."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "Her story, as she tells it",
    act: { hx: ["hx-site", "hx-course", "hx-light", "hx-vomit", "hx-focal", "hx-neck", "hx-migraine", "hx-fam-mig", "hx-better"] },
    say: "She answers with her eyes closed. The pain has not left her for a minute since Tuesday. It began at the back of the head. Now it is everywhere, and since yesterday it also sits behind the right eye. She vomited twice, light hurts, and her sister has migraines too. She has had no fever and no chest pain, and no arm or leg is weak. The drip was the best thing that has happened to her since Tuesday. All of this fits a long, hard migraine, and she used that word herself at the front desk.",
    ask: "What is missing from this history?",
    consider: [
      "How it began. “Since Tuesday evening” tells you when.",
      "Whether it is like her other headaches. She was asked if she gets migraines, and she said yes.",
      "What others saw. Her husband sits beside her, and a colleague was there on Tuesday.",
      "Someone who lies in the dark with a bad headache says little."
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: one question first",
    say: "The emergency note is honest: “speed of onset not clear to me.” Her coat lies on the chair. You have time for one question before anything else.",
    ask: "Vote. Which question do you ask first?",
    consider: [
      "Worst of your life: 82% of 3,132 people with a sudden headache said yes, and 7.7% had a bleed[@Perry2011]. The answer separates little.",
      "Did the drip help: pain of any cause can ease with it. Among 56 people whose bleed was missed at first, 36% had been told migraine or tension headache[@Kowalski2004].",
      "Like your migraines: good, and second. Many people answer “worse”, which fits everything.",
      "How long until it was at its worst: the answer sorts headaches before any scan."
    ],
    faq: [
      ["Should I ask whether it came suddenly?", "Ask for a time: “From the first twinge to the worst, was it seconds, minutes or hours?” Many people call any bad headache sudden (teaching advice)."]
    ]
  },
  {
    id: "p-tempo", phase: 1, slide: "tempo", t: 1, title: "Pain against time",
    say: "Three headaches, drawn as pain against time. A migraine like hers climbs for an hour or two. A tension headache takes longer and stays lower. Put your finger on the line you expect for Tuesday evening, then let her answer.",
    ask: "Which line is Tuesday’s headache?",
    consider: [
      "“There was no build-up. It was like being hit with a bat.” It was at its worst before she had put the box down.",
      "Pain that reaches its worst within about a minute has a name: thunderclap headache[@Schwedt2006].",
      "Among 4,536 people with a headache in emergency departments, a bleed around the brain was found in 36 of 1,000 with a thunderclap and in 3 of 1,000 without[@Roberts2022]."
    ],
    faq: [
      ["What else can cause a thunderclap?", "More than 100 causes are published[@Devenney2014]. Think first of a bleed, a torn neck artery, a clot in the brain’s veins, arteries that clamp down for days, a bleed into the pituitary gland, and very high blood pressure. Most people have none of these: a serious cause was found in 10.9%[@Roberts2022]."],
      ["Is one minute a strict limit?", "No. The best-known rule was built in people whose pain peaked within an hour[@Perry2013]."]
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "What one good question opens",
    act: { hx: ["hx-speed", "hx-onset", "hx-unlike", "hx-denise", "hx-line", "hx-fam-death", "hx-otc", "hx-repeat"] },
    say: "One good question opens the next. Read what her colleague Denise saw, what the packet from the drugstore holds, and how her mother died. The rest is quiet: no cold medicine, no cocaine, no earlier headache with exercise or sex. Some of what you hear now had been said before you came.",
    ask: "Which of these answers had she or her husband already given to someone?",
    consider: [
      "The onset. Her husband told a nurse line on Wednesday, and the record is in the chart: “started suddenly at work, while she was lifting a box”. The nurse asked about migraines, and after that it was all about migraines.",
      "Her mother held her head in the kitchen and was dead by the evening, at 52. The clinic filed it as “stroke”. “Does migraine run in your family?” brings up only the sister.",
      "Two headache tablets from a drawer: 500 mg of aspirin, yesterday at lunchtime. The chart says no blood thinners.",
      "“If you want me to stay, give me a number.” You will need one."
    ],
    faq: [
      ["Why ask about cold medicine, sex and exercise?", "They point to arteries that clamp down for days. In 67 people with that illness, 94% had several thunderclaps, over about a week, and 63% had a trigger such as a decongestant, an antidepressant, cannabis or a recent birth[@Ducros2007]. She has had one, and no trigger."]
    ]
  },
  {
    id: "p-ctlook", phase: 1, tab: "imaging", t: 0.5, title: "Read her scan yourself",
    act: { viewer: { order: "ct-head", findings: false } },
    say: "This is her scan from 10:50 this morning. On a plain CT fresh blood is white and spinal fluid is dark. Scroll to the base of the brain, to the dark star-shaped space where the big arteries run, and then up along the folds.",
    ask: "Do you see white where it should be dark?",
    consider: [
      "No. The radiologist read it correctly, and a second look finds nothing either.",
      "The dark spaces are open and look the same on both sides."
    ]
  },
  {
    id: "p-ct", phase: 1, slide: "ct", t: 1.5, title: "What a normal CT is worth",
    say: "Blood that has just escaped is white. The fluid around the brain thins it and carries it off, hour by hour, until the picture looks normal again. The figure paints fresh blood into her own scan and then lets the hours pass. Make your guess before the numbers come.",
    ask: "Of 100 bleeds that are scanned after the first six hours, how many does the CT miss?",
    consider: [
      "Within 6 hours CT found all 121 of 121. After that it missed 17 of 119: about 14 in 100, or one in seven (95% interval 9 to 22)[@Perry2011].",
      "Hers was taken at hour 40."
    ],
    faq: [
      ["Do all studies agree?", "No. One found 90.0% after 6 hours (95% CI 76.3 to 97.2)[@Backes2012]. One found blood in 295 of 296 people, whatever the day[@Cortnum2010]. For scans within 6 hours a pooled analysis gives 98.7%[@Dubosh2016]. None of them makes hour 40 as safe as hour 4."],
      ["Why not repeat the CT?", "The blood keeps fading. The second scan sees less than the first."]
    ]
  },
  {
    id: "p-odds", phase: 1, slide: "odds", t: 1, title: "Her number, in dots", opt: true,
    say: "She asked for a number, and this figure makes one. A thousand people come with a thunderclap headache. First see how many of them have bled. Then all of them have a CT after hour 6, and you follow those whose scan is normal.",
    ask: "How many of a thousand still have a bleed after a normal late CT?",
    consider: [
      "Of the thousand, 36 have bled. The late CT finds 31 of them and misses 5. So 969 people leave with a normal scan, and 5 of those have bled: 1 in 190. “One in seven” counts the people who have bled, this number counts everybody.",
      "With a worse story, say 100 bleeds in a thousand, it would be 14 of 914, or 1 in 64. What you know before the scan decides what the scan is worth.",
      "The CT figures come from people with a normal examination[@Perry2011]."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: the gap",
    say: "The normal CT leaves a gap, and something has to fill it. The emergency physician offers to do a lumbar puncture right away: a needle between two vertebrae of the lower back, to look for blood in the spinal fluid. It is a good offer.",
    ask: "Vote. What comes next?",
    consider: [
      "Lumbar puncture: after a normal CT that came late, the guideline of 2023 asks for it[@Hoh2023]. CT angiogram: the emergency physicians’ policy accepts either one[@Godwin2019]. Both were written for people in whom nothing else is wrong.",
      "Everyone who was counted in the CT study had one[@Perry2011].",
      "Hers was done at 10:05 with the lamp off, because light hurt. That was kind, and it means that nobody has seen her in good light."
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "At the bedside, 11:45",
    act: { ex: ["ex-vitals", "ex-gcs", "ex-attn", "ex-neck", "ex-kernig", "ex-drift"], clock: { t: "Day 2, 11:45", k: [["Headache", "41 h"]] } },
    say: "She is awake and oriented, and a little slow: the months backward take her 26 seconds, and she skips one. Strength, reflexes, feeling and coordination are normal on both sides. Then the neck. It turns freely to the left and to the right. When you lift her head toward the chest it resists, and the chin stops three finger-breadths short.",
    ask: "The emergency note says “neck supple”. You find it stiff. Who is right?",
    consider: [
      "Both. They turned it, you bent it. The meninges, the membranes around the brain and the cord, are stretched by bending forward. If they are irritated, they resist, and turning stays free.",
      "A strained neck hurts in every direction.",
      "She had told you that her neck was fine. Stiffness is a sign you look for.",
      "Blood irritates the meninges, and so does infection. Her temperature is 37.3 °C, and her white count is normal."
    ],
    faq: [
      ["Does the Ottawa rule help?", "It says “investigate” when one of six items is present, and she has four: age, exertion, thunderclap and limited flexion[@Perry2013]. It was made for people with a normal examination, and it cannot send anyone home who has a sign."]
    ]
  },
  {
    id: "p-pairs", phase: 1, slide: "pairs", t: 0.5, title: "Try it yourself: a healthy pair",
    say: "Before you look at her eyes, look at a healthy pair: your neighbor’s, or your own in the camera of your phone. Room light first. Then cover the eyes with both palms for ten seconds, take the hands away, and watch.",
    ask: "What do the two pupils do, and do they do it together?",
    consider: [
      "Both widen in the dark. In the light both shrink within about a second, to the same size.",
      "Light in one eye closes both pupils.",
      "A small difference can be harmless: 19% of 128 healthy people had 0.4 mm or more in dim light[@Lam1987]. In bright light it was seen less often than in the dark, in 8% against 18%[@Lam1996]."
    ]
  },
  {
    id: "p-pupils", phase: 1, slide: "pupils", t: 2, title: "Now hers, in two lights",
    say: "Sunglasses off, ceiling light on, a ruler beside the eye. One pupil is larger than the other. That alone does not tell you which one is ill, because a small pupil can be the sick one. Decide now, by what you see. Then change the light.",
    ask: "Which pupil is the sick one: the large one on her right, or the small one on her left?",
    consider: [
      "Watch the difference: 1 mm in the dark, 2 mm in room light, 2.5 mm in bright light.",
      "It grows with the light, so the fault is in closing. The large pupil is the sick one.",
      "If it grew in the dark, the fault would be in opening, and the small pupil would be the sick one. That is Horner syndrome, and one of its causes is a torn neck artery.",
      "“PERRL” (pupils equal, round, reactive to light) was written at 10:05 with the lamp off. In the dark the difference is 1 mm, between dark brown irises."
    ],
    faq: [
      ["Can a drug do this?", "Yes: eye drops, a motion-sickness patch, inhaler mist, some plants. She has had none of them. A drug would not make the lid droop."],
      ["How do you do this when light hurts?", "Say why, ask for ten seconds, and leave the bright light for the end."]
    ]
  },
  {
    id: "p-eye", phase: 1, tab: "exam", t: 1, title: "Everything near that pupil",
    act: { ex: ["ex-lid", "ex-pup-room", "ex-pup-dark", "ex-pup-bright", "ex-photo", "ex-eom-versions", "ex-eom-ductions", "ex-eom-vi"] },
    say: "Once you have seen the pupil, you look at everything near it. The right lid sits 1.5 mm low. The right eye stops short when it turns in and when it looks up, and a trace when it looks down. Outward it is full. Now that you ask, she sees two clocks, up on her left. Her husband says the eye has looked half asleep since yesterday morning, and on her badge photo the lids are level. The rest of her eyes is normal: sharp discs, full fields, 20/20, no drops, no old injury.",
    ask: "Which single nerve explains the lid, the pupil and the three weak movements?",
    consider: [
      "The third cranial nerve, the oculomotor nerve. It lifts the lid, narrows the pupil, and turns the eye in, up and down.",
      "The sixth nerve turns the eye out, and the fourth rolls it inward. Both work.",
      "The NIH Stroke Scale, the score that every stroke team uses, gives all of this one point of 42."
    ],
    faq: [
      ["Why the nerve, and not the brainstem?", "Damage to the nucleus in the midbrain usually lowers both lids, and damage to the fibers inside it often weakens or shakes the opposite side. Her left lid and her left arm are normal (expert opinion)."],
      ["Could it be myasthenia?", "That illness tires the muscles and leaves the pupil alone. Her lid does not tire in 60 seconds of looking up."]
    ]
  },
  {
    id: "p-nerve", phase: 1, slide: "nerve", t: 1, title: "One nerve, three jobs",
    act: { hx: ["hx-double", "hx-anand"] },
    say: "Here is the right third nerve, cut across. Two things often stop it: something presses on it from outside, or a small vessel closes inside it, as in diabetes. Look at where the fibers for the pupil run.",
    ask: "If something presses from outside, what fails early?",
    consider: [
      "The pupil, because its fibers lie on the surface. Lid and movements follow as the pressure grows.",
      "A closed small vessel hits the core. In 26 people with diabetes and this palsy the pupil was normal in 16, and in most of the others the difference was 1 mm or less[@Jacobson1998]. Hers is 2 mm in room light."
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: what is doing this to the nerve?",
    say: "Put it together: a thunderclap headache, a neck that will not bend, and a new third nerve palsy with the pupil, on the side where it hurts behind the eye. Four things could do this to the nerve.",
    ask: "Vote. Which one is it?",
    consider: [
      "Diabetes: her HbA1c was 5.4% in November, and 2 mm of difference would be unusual[@Jacobson1998].",
      "A brain that swells and slides down onto the nerve puts people to sleep, and the CT shows it. She is awake, and her dark spaces are open.",
      "A torn carotid makes the pupil small, because it hurts the fibers that open it.",
      "An aneurysm, a thin-walled bulge on an artery. About one in five people with one at this artery has a palsy like hers[@Nikova2022]."
    ],
    faq: [
      ["Would a normal pupil rule this out?", "No. In 225 people with a third nerve palsy, 13 had an aneurysm, and in 3 of the 13 the pupil was normal at first[@Rueda2026]. Every new third nerve palsy deserves a picture of the arteries."],
      ["How big is such a bulge?", "Those that press on this nerve usually measure at least 4 mm[@Chaudhary2009]. A CT angiogram can show that."]
    ]
  },
  {
    id: "p-engine", phase: 1, tab: "exam", t: 0.5, title: "What the findings did to the list", act: { rp: "engine" },
    say: "The panel on the right has counted every answer and every sign since the page came in. For now it shows groups of causes. Primary headache, migraine above all, led at 11:35. Open “Evidence so far” and look at how the bars moved.",
    ask: "Which findings moved the list most, and which moved it less than you expected?",
    consider: [
      "The pain at full force from the start, the stiff neck and the pupil did most of the work.",
      "The normal CT moved it less than you might expect: at hour 40 it is weak evidence.",
      "The panel is a teaching model. It counts what you found, and it does not know what you forgot to look for."
    ]
  },
  {
    id: "p-q4", phase: 1, slide: "q4", t: 1, title: "Question 4: the first test",
    act: { clock: { t: "Day 2, 11:57", k: [["Pupils", "5 and 3 mm"], ["Scanner", "free at 12:10"]] } },
    say: "Ten minutes later her pupils are the same, and she is awake and a little impatient. The lumbar puncture tray stands ready beside the bed. One test goes first.",
    ask: "Vote. Which one?",
    consider: [
      "Lumbar puncture: the fluid would probably show blood. It cannot show what presses on the nerve, so an angiogram would have to follow, about 70 minutes later.",
      "MRI: its best pictures for blood, called FLAIR, turn normal spinal fluid dark so that blood in it shines. They found 79% of bleeds in one study[@Ashraf2019]. It is slower, and by itself it does not show the arteries.",
      "Catheter angiogram: the most exact picture, through an artery, with a team. The quick scan tells that team where to go.",
      "CT angiogram: dye in an arm vein, ten minutes. It finds 98% of the aneurysms that have bled (95% CI 97 to 99)[@Westerlaan2011]."
    ],
    faq: [
      ["What if her eyes had been normal?", "Then the guideline asks for a lumbar puncture[@Hoh2023], and the emergency physicians’ policy accepts a CT angiogram as well[@Godwin2019]. You will meet someone like that in a few minutes."],
      ["The guideline asks for a lumbar puncture in someone with a new deficit as well. Why not here?", "It does, and it adds that nobody has compared the two next steps in people with a high suspicion[@Hoh2023]. Her deficit is a third nerve with the pupil, and that sign names a place: an artery beside the nerve. So the picture comes first. Had it been normal, the puncture would have followed the same afternoon."],
      ["Will an angiogram not find harmless aneurysms?", "About 3 in 100 adults carry one (3.2%, 95% CI 1.9 to 5.2)[@Vlak2011]. That is a reason to think before scanning every headache. A harmless one does not bring a new droop and a large pupil on its own side."]
    ]
  },
  {
    id: "p-talk", phase: 1, slide: "talk", t: 1.5, title: "“I want to go home”",
    act: { ex: ["ex-capacity"], clock: { t: "Day 2, 11:58", k: [["Pain", "4 of 10"], ["Tax returns", "40"]] } },
    say: "“I feel better. I want to go home.” She may decide this herself. When you asked her to explain the risk back to you she did it well, and she asked how likely it was. She is an accountant.",
    ask: "Which number do you give her, and what do you ask her for?",
    consider: [
      "By hour 40 a CT misses about one bleed in seven[@Perry2011]. Say what the number counts: people who have bled. It is not her own chance.",
      "Then a sign she can check herself, in a mirror: the lid.",
      "Ask for thirty minutes. That is a request she can grant.",
      "She said, “That is a number,” and gave you thirty minutes."
    ],
    faq: [
      ["What if she still wants to leave?", "She has capacity, so she can. Then make it as safe as you can: her husband in the room, no triptan, a written reason to come back, a scan slot this evening, a phone call tonight (expert opinion)."]
    ]
  },

  /* ---------------------------------------------------------------- phase 2 */
  {
    id: "p-order", phase: 2, tab: "orders", t: 1, title: "Write the orders",
    act: { ocat: "set:set-eye", hold: { until: "p-cta", ids: ["cta-hn"] }, clock: { t: "Day 2, 11:58", k: [["You have", "30 min"], ["Scanner", "12:10"]] } },
    say: "Three ready-made lists are in the order menu. “Acute migraine” costs $181 and holds two drugs that narrow arteries. “Headache, complete work-up” has 19 items and costs $2,787. The third, “Sudden headache with a new third nerve palsy”, has 10 items for $654. Open them, change what you like, and sign one.",
    ask: "Which list do you sign, and what do you take off her chart?",
    consider: [
      "The short one: CT angiogram of head and neck ($377), ECG, troponin (a protein that leaks from injured heart muscle), blood group, both teams that work on brain arteries, checks every hour, nothing by mouth.",
      "The long list is thorough and slow. It would fill the afternoon.",
      "Take the sumatriptan off. It narrows arteries, and nobody knows yet why this headache came.",
      "No aspirin, no heparin, and no ketorolac, a pain drug that holds back platelets as aspirin does. No drops that widen the pupil: you need to follow it."
    ],
    faq: [
      ["Is one triptan really a danger here?", "Nobody has measured it in people with a bleed. Triptans can set off a narrowing of the brain’s arteries[@Kato2016]. In a thunderclap without a cause the tablet has little to give and much to take."],
      ["What should the request say?", "“Thunderclap headache 41 hours ago, new right third nerve palsy with the pupil.” It tells the radiologist where to look."]
    ]
  },
  {
    id: "p-find", phase: 2, slide: "find", t: 0.5, title: "12:14: one picture from her CT angiogram",
    act: { stop: ["st-suma", "st-ibu", "st-cap", "st-ket"], clock: { t: "Day 2, 12:14", k: [["Headache", "41 h 24 min"]] } },
    say: "This is one thick slice through the ring of arteries at the base of the brain. The dye makes the inside of the arteries white. You look up from her feet, so her right side is on the left of the picture.",
    ask: "Compare the two sides. What does not belong there?",
    consider: [
      "On her right, beside the carotid: a round white ball. The left side has none.",
      "It is 7 mm long, about the size of a pea."
    ]
  },
  {
    id: "p-cta", phase: 2, tab: "imaging", t: 1, title: "You found one thing. Keep looking",
    act: { ord: ["cta-hn", "ecg", "nur-neuro-q1h", "nur-npo", "nur-hob30"], release: ["cta-hn"], viewer: { order: "cta-hn", findings: false }, report: ["cta-hn"] },
    say: "Now the whole study. Scroll through it, and turn the model of the arteries. People who have found something tend to stop looking, and miss the second thing. Open the report when you are done.",
    ask: "What else do you look for before you stop?",
    consider: [
      "A second one. In a study of families, 10 of 58 people with an aneurysm had more than one[@Brown2008]. She has one.",
      "A tear in a neck artery, narrowed arteries in the brain, a clot in the veins: none.",
      "The direction. It points backward, outward and down, where the third nerve passes.",
      "The radiologist called at 12:30."
    ],
    faq: [
      ["Does this scan show that it has bled?", "No. It shows the inside of the arteries. The onset, the neck and the nerve make a bleed the working diagnosis, and you act on that. The proof has to come from the fluid."]
    ]
  },
  {
    id: "p-ring", phase: 2, slide: "ring", t: 1, title: "The artery and the nerve",
    say: "This is the ring of arteries at the base of the brain, seen from behind her right shoulder. The right third nerve is blue. It passes just under the posterior communicating artery, the link between front and back. Where that link leaves the carotid, the wall gives way. The name of the illness is subarachnoid hemorrhage: blood in the fluid space around the brain, here from an aneurysm.",
    ask: "Why could her eye point to the place before the angiogram did?",
    consider: [
      "Because of the direction. The sac points backward, outward and down, onto the nerve.",
      "A sac of the same size that points forward would have touched nothing."
    ],
    faq: [
      ["Could it press on the nerve without having bled?", "Yes, and nothing would change today. An aneurysm that has begun to press on a nerve is treated as unstable (expert opinion)."],
      ["Why did it form?", "The wall is weakest where arteries divide. Smoking (relative risk 2.2) and high blood pressure (2.5) raise the risk of a bleed[@Feigin2005]. She has both, and her mother’s history."]
    ]
  },
  {
    id: "p-marta", phase: 2, slide: "marta", t: 1, title: "Question 5: another patient",
    say: "Priya’s eye spared her a lumbar puncture. Most people who come with a thunderclap have normal eyes, and then you need the fluid. Marta is 44. Her headache was the same, and her CT at 40 hours was normal. Her spinal fluid ran into four tubes, and the laboratory spun one of them until the red cells lay at the bottom.",
    ask: "Vote. What do her tubes say?",
    consider: [
      "A needle through a vein: the count would fall from tube to tube, and the spun fluid would be clear.",
      "Meningitis: blood brings white cells along, about 1 for every 700 to 1,000 red ones[@Kannarkat2022]. Her 12 belong to the blood, and her glucose is normal.",
      "The count fell by 6%. Fewer than 2,000 red cells in the last tube and no yellow would have cleared her[@Perry2015]."
    ],
    faq: [
      ["How good is the rule of 2,000 cells?", "Among 1,739 people it missed nobody. Only 15 of them had an aneurysm that had bled, so its sensitivity of 100% has an interval from 74.7 to 100[@Perry2015]."],
      ["Blood in the fluid, normal angiogram. Then what?", "In 181 such people, followed for a median of 53 months, nobody bled (0%, 95% CI 0 to 2.0)[@Thomas2014]."]
    ]
  },
  {
    id: "p-window", phase: 2, slide: "window", t: 1, title: "Why the fluid turns yellow",
    say: "Red cells that spill into the fluid burst within hours, and their hemoglobin is turned into bilirubin, the yellow of an old bruise. Blood from the needle is minutes old and has had no time for that. So every test has its hours.",
    ask: "Which test, if it is normal at hour 40, lets someone like Marta go home?",
    consider: [
      "A normal CT at hour 40, by itself: no.",
      "A normal lumbar puncture: yes, once 12 hours have passed. The yellow was there in all 111 proven bleeds from 12 hours to 2 weeks[@Vermeulen1989].",
      "A normal CT angiogram after the normal CT: yes, for most experts. A model puts the chance that no aneurysm has bled at 99.4%[@McCormack2010].",
      "The eye is a poor judge of yellow: it saw the color in 7 of 15 people with a bleed[@Perry2015]. Read the cells as well."
    ],
    faq: [
      ["Which one first, if the eyes are normal?", "The guideline of 2023 asks for the lumbar puncture[@Hoh2023], the emergency physicians’ policy accepts either[@Godwin2019]. The fluid shows blood and says nothing about the artery. The angiogram shows the artery, and in about 3 of 100 people an aneurysm that never bled[@Vlak2011]."],
      ["Why wait 12 hours?", "The burst cells first release red hemoglobin, and bilirubin follows[@Cruickshank2001]. British guidance sets the lumbar puncture at 12 hours or later[@NICE2022]."]
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1, title: "12:34: what happens tonight?",
    act: { clock: { t: "Day 2, 12:34", k: [["Aneurysm", "7 mm"], ["Headache", "42 h"]] } },
    say: "Neurosurgery and neurointervention, the team that works inside the arteries, were paged at 12:32. Everybody has an opinion. The emergency physician would like proof of a bleed first, because the CT showed none. The radiologist offers an MRI at 14:05. The bed manager has a step-down bed.",
    ask: "Choose what happens tonight, and name your strongest reason.",
    consider: [
      "Lumbar puncture first: yellow fluid would add nothing, clear fluid would convince nobody, and either takes 70 minutes.",
      "MRI: old blood would confirm what you know. A clean MRI would not buy her a week, because an aneurysm that has begun to press on a nerve does not wait (expert opinion).",
      "Step-down bed, first case tomorrow: 9 to 17% bleed again within a day, most of them within six hours[@Starke2011]. She has come through the worst of it, and the risk is not over.",
      "Neuro ICU, and the aneurysm closed today. The guideline says as early as feasible, preferably within 24 hours of the bleed[@Hoh2023]. She is past that already."
    ],
    faq: [
      ["What about the blood pressure until then?", "Treat pain and noise first, and call if the systolic pressure stays above 160. No target is proven[@Hoh2023]. When she heard the news it was 166/98; with 25 µg of fentanyl and a dark room it came down to 150/88."]
    ]
  },

  /* ---------------------------------------------------------------- phase 3: first night */
  {
    id: "p-heart", phase: 3, slide: "heart", t: 1, title: "Question 6: her heart",
    act: { dispo: "icu", ord: ["trop", "type-screen", "tx-fentanyl"], clock: { t: "Day 2, 13:40", k: [["ICU bed", "14:30"], ["Procedure", "17:10"]] } },
    say: "While the bed is made ready, the emergency department calls about her ECG. The T waves in the chest leads point down, deep and even. The QT interval, the time the heart muscle needs to recover after a beat, is long. The troponin, a protein from injured heart muscle, is 62; in women it should be 10 or less. “Is this a heart attack? Shall we start heparin?”",
    ask: "Vote. What do you answer?",
    consider: [
      "Heparin and aspirin, with an open aneurysm in the head: that could kill her.",
      "Echo first. At 15:10 the heart pumped at 45% (normal is 50% or more), weak in a ring that belongs to no single coronary artery. The surge of adrenaline at the moment of the bleed had stunned it.",
      "A beta blocker slows a heart that nobody has looked at, a few hours before an anesthetic.",
      "“It is the brain” is the right cause. The anesthesiologist still has to know how strong this heart is, and no drug that lengthens the QT is given."
    ],
    faq: [
      ["How common is this?", "Of 173 people with a bleed like hers, 15% had an ejection fraction below 50%. In 66% the heart recovered, partly or fully, while they were being followed[@Banki2006]."]
    ]
  },
  {
    id: "p-trials", phase: 3, slide: "trials", t: 1, title: "Six treatments on trial",
    act: { ord: ["tte", "c-cards", "trop-2", "c-nicu", "nur-bp-goal"], clock: { t: "Day 2, 14:50", k: [["Bed", "neuro ICU 3"], ["Echo", "45%"]] } },
    say: "The ICU writes its orders. Six treatments have been tried in people with this illness to keep them alive and independent: a tablet (nimodipine), a drug that keeps clots from dissolving (tranexamic acid), magnesium, a statin, a raised blood pressure, and a drain in the lower back. The chart sets the number of people dead or dependent with each treatment against the number without it. At 1 there is no difference; 0.67 means a third fewer.",
    ask: "Which of the six would you order? Decide before the bars appear.",
    consider: [
      "Nimodipine by mouth, 60 mg every 4 hours for 21 days: 0.67 (95% CI 0.55 to 0.81)[@DorhoutMees2007]. She has had her first dose, 44 hours after the bleed.",
      "Tranexamic acid, magnesium and the statin did not change the outcome.",
      "Raised blood pressure was tested in only 41 people, once a deficit had appeared[@Gathier2018]. The interval is so wide that nobody knows.",
      "An early drain in the lower back helped in one trial of 287 people[@Wolf2023]. Many units are waiting for a second one (expert opinion)."
    ],
    faq: [
      ["Why never into a vein?", "The liquid from the capsules has been injected by mistake, and people died[@FDA2006]. By mouth or by stomach tube only."],
      ["What if it drops the pressure?", "Give 30 mg every 2 hours. In one hospital 49% of 175 patients needed that, and their outcome was no worse[@Mahmoud2022]."],
      ["Tranexamic acid prevents second bleeds. Why not give it?", "It does: relative risk 0.65. The number of people dead or dependent stays the same (1.03, 95% CI 0.94 to 1.13)[@Germans2022]."],
      ["Why did the pharmacist ask what she eats?", "The capsule shells are gelatin, and she is a strict vegetarian. She got the liquid."]
    ]
  },
  {
    id: "p-family", phase: 3, tab: "notes", t: 0.5, title: "16:00: Anika and Rohan",
    act: { ord: ["tx-nimodipine", "tx-mivf", "c-pharm"], hold: { until: "p-coil", ids: ["angio-brain"] }, note: "n-family", clock: { t: "Day 2, 16:00", k: [["Anika", "16"], ["Rohan", "13"]] } },
    say: "The children came with a neighbor. She asked that they hear it from you, with her in the room. Read how the team says it, and what the children ask.",
    ask: "Which question would you find hardest to answer?",
    consider: [
      "“Is she going to die?” The answer is honest. Some people do, and most of those are very ill when they arrive. Her mother is awake and doing sums.",
      "“Did it happen because she lifted the box?” The weak spot had been there for a long time. Nobody did anything wrong.",
      "“We do not know yet how the next two weeks will go.” Said on the first evening, it makes a bad morning later easier to bear."
    ],
    faq: [
      ["How dangerous is it, in numbers?", "In studies of whole populations 38% died (95% CI 15 to 60), and 45% were independent after a year (39 to 50)[@Ziebart2024]. Those figures include everyone who arrived in a coma."]
    ]
  },
  {
    id: "p-coil", phase: 3, slide: "coil", t: 1, title: "17:10: closing it from inside",
    act: { ord: ["c-nsgy", "c-nir", "c-anes", "angio-brain", "coil"], clock: { t: "Day 2, 17:10", k: [["Headache", "46 h 20 min"], ["Way in", "right wrist"]] } },
    say: "She is asleep, and a thin tube runs from her right wrist into the carotid artery. This is a real-time X-ray picture, looking along the neck of the sac. The dye makes the arteries black. In the second picture the dye has left the arteries. Look at what is still black.",
    ask: "How would you close this sac and keep the artery beside it open?",
    consider: [
      "Fill it. A second, finer tube goes into the sac, and soft platinum wire is pushed out and curls up there. Blood that stands still clots.",
      "A small balloon across the neck holds the first loops in place. It is up for less than 4 minutes at a time.",
      "Seven coils, 46 minutes from the first coil to the last picture. A sliver of the neck still fills, which is why she has another angiogram at six months."
    ],
    faq: [
      ["Coils or a clip?", "Dead or dependent after a year: 23.7% with coils, 30.6% with a clip[@Molyneux2002]. A clip closes more completely, 96% against 48% after six years in another trial[@Spetzler2015]. Here the neck could be protected by a balloon and the heart was weak, so the team chose coils."],
      ["Does the nerve recover better after a clip?", "Unsettled. One review says yes[@Nikova2022]. In 102 people the method made no difference[@Zhong2019]."]
    ]
  },
  {
    id: "p-weeks", phase: 3, slide: "weeks", t: 1, title: "The two weeks after",
    act: { ord: ["tcd", "na-serial", "nur-io", "nur-scd"], clock: { t: "Day 3, 08:00", k: [["Aneurysm", "closed"], ["Alertness", "15 of 15"]] } },
    say: "Friday morning. She is awake, and the aneurysm is closed. For most illnesses this would be the end. After a bleed like hers five troubles can follow, each with its own days. Put each one on the calendar before you see where it belongs. The widths come from published windows; the heights are drawn by hand and mean nothing.",
    ask: "Which trouble belongs to which days?",
    consider: [
      "A second bleed: the first day, above all the first six hours[@Starke2011]. Closing the aneurysm ends most of it.",
      "A stunned heart: the first days. Trapped fluid: the first three days or so[@vanGijn1985]. Low sodium: day 2 to day 10, in 44 of 134 people[@Wijdicks1985].",
      "Narrowed arteries: days 4 to 14, with ischemia in about 30%[@Hoh2023].",
      "Nimodipine covers that window, from day 2 to day 22 in her. The unit watches the rest every morning: blood speed in the arteries by ultrasound (Doppler), sodium, and the scale."
    ]
  },

  /* ---------------------------------------------------------------- phase 4: day 4 */
  {
    id: "p-day4", phase: 4, slide: "day4", t: 1, title: "Question 7: Saturday, 05:50",
    act: { clock: { t: "Day 4, 05:50", k: [["Glasgow Coma Scale", "15 → 13"]] } },
    say: "Ten to six on Saturday morning. Since four she has been slower. Now she opens her eyes only to your voice, calls the nurse by her daughter’s name, and vomits. Both pupils are what they were on Thursday, and no limb is weak. In the chart you can ask the nurse and examine her again, as she is at this hour.",
    ask: "Vote. What has happened?",
    consider: [
      "A second bleed has to be excluded, by CT, now. The coils make it unlikely.",
      "Oxycodone: 5 mg, nine hours ago. Too little, too long ago.",
      "Narrowed arteries: day 4 opens that window, but they take an arm or the words before they put someone to sleep. Friday’s Doppler, the ultrasound that measures how fast the blood runs in the brain’s arteries, was normal.",
      "Trapped fluid: slower by the hour, vomiting, pulse 62, twelve breaths a minute. And ask her to look up: the left eye, which did so on Friday, stays at the middle. The swollen third ventricle presses on the roof of the midbrain. Old blood clogs the places where the fluid is taken up."
    ],
    faq: [
      ["How common is it?", "34 of 174 people had large ventricles within 72 hours of the bleed[@vanGijn1985]."],
      ["Low sodium, low sugar?", "Two drops of blood answer that before the scanner is free: sodium 136, glucose 124."]
    ]
  },
  {
    id: "p-ct4", phase: 4, tab: "imaging", t: 1, title: "06:45: Saturday’s scan beside Thursday’s",
    act: { stop: ["st-oxy"], ord: ["bmp-4", "ct-head-4"], viewer: { order: "ct-head-4", findings: false }, report: ["ct-head-4"], clock: { t: "Day 4, 06:45", k: [["Pulse", "62"], ["Glasgow Coma Scale", "13"]] } },
    say: "Your suspicion needs a picture. Scroll from the base of the brain to the top, then press Compare: Thursday’s scan opens beside it at the same level. Look at the dark spaces inside the brain, the ventricles, and look for white.",
    ask: "What has changed in two days, and what has not?",
    consider: [
      "The frontal horns are 46 mm wide. Divided by the width of the skull inside, that is an Evans index of 0.34; on Thursday it was 0.26. Up to 0.30 is normal.",
      "The left temporal horn was a slit and is open now, 6 mm. The temporal horns widen early. The right one hides behind the streaks of the coils.",
      "There is no white blood. The bright star beside the right carotid is platinum.",
      "The fluid is made every minute and cannot leave. The aneurysm is closed, so a drain can be opened without fear of pulling on it."
    ],
    faq: [
      ["Why not a lumbar puncture to let the fluid out?", "In someone who is hard to wake, a drain in the ventricle is safer: it measures the pressure, it stays, and it can be closed and opened. Some units use a drain in the lower back in people who are awake; one trial supports it[@Wolf2023]."]
    ]
  },
  {
    id: "p-drain", phase: 4, tab: "results", t: 0.5, title: "The fluid from the drain",
    act: { rsel: "csf", ord: ["c-nsgy-4", "evd", "csf-cells", "csf-prot", "csf-glu", "csf-xantho", "tx-cefazolin"], clock: { t: "Day 4, 14:10", k: [["Drain", "07:50"], ["Alertness", "15 of 15"]] } },
    say: "At 07:50 a neurosurgeon put a drain through the skull into the right ventricle. The pressure was 27 cm of water, and the fluid ran out yellow. By two in the afternoon she was awake and asked for tea and her laptop, in that order. The laboratory has spun the fluid. The yellow stays.",
    ask: "What does yellow fluid on Saturday prove about Tuesday?",
    consider: [
      "Yellow needs hours to form, so this blood was there before the drain. The aneurysm had bled on Tuesday evening.",
      "It is the proof that the CT could not give on Thursday. The decision had been right without it.",
      "A needle or a drain can bring red cells. It cannot make them yellow within minutes."
    ]
  },

  /* ---------------------------------------------------------------- phase 5: day 7 and day 8 */
  {
    id: "p-sodium", phase: 5, slide: "sodium", t: 1, title: "Question 8: the sodium",
    act: { clock: { t: "Day 7, 06:00", k: [["Sodium", "128"], ["Pulse", "104"]] } },
    say: "Tuesday morning, one week after the bleed. The sodium has fallen for four days. She is thirsty, and light-headed when she sits up. The blood holds too little salt and the urine too much. The night resident has treated this pattern on the wards many times. The scale and the urine jug are in the flowsheets.",
    ask: "Vote. What do you order?",
    consider: [
      "Less water is right for SIADH, where the body holds on to water. The order was written at 06:40 and canceled at 07:05, before it reached her.",
      "Read the scale. 64.4 kg on day 4, 61.3 kg today. Someone who holds water does not lose 3 kg.",
      "3% saline raises the sodium. Together with less water it leaves her as dry as she is.",
      "Cortisol and thyroid: worth sending, and no reason to wait. She has symptoms, and the sodium has fallen on four mornings.",
      "She is entering the days of narrow arteries, and that brain cannot afford a low volume. In a series of 1985, 26 people with a low sodium were kept short of fluid, and 21 of them had an infarct[@Wijdicks1985]. That was no trial, and nobody has tried it again."
    ]
  },
  {
    id: "p-salt", phase: 5, slide: "salt", t: 1, title: "Two tanks, one sodium",
    act: { ord: ["osm-serum", "urine-lytes", "cbc-7", "cortisol", "tx-ns-7", "tx-hts3", "tx-saltabs", "tx-fludro"] },
    say: "Two people can have the same blood test and the same urine. In one the body holds back water, and the salt is diluted. In the other salt runs out through the kidney, and water follows it. The treatments are opposites.",
    ask: "Which tank is hers, and which numbers tell you?",
    consider: [
      "The leaking one. Weight down 3 kg, pulse 104, pressure 112/66, 4.3 liters of urine against 3.2 liters in. The name is cerebral salt wasting.",
      "She got a liter of 0.9% saline in two hours, 250 mL of 3% saline, salt tablets, and fludrocortisone, a hormone tablet that tells the kidney to keep salt. Sodium 133 the next day. The limit is 10 mmol/L in 24 hours (common practice).",
      "Among 208 people, ischemia of the brain came in 24% of those with a low sodium and in 12% of the others[@Hasan1990]."
    ],
    faq: [
      ["Is salt wasting an illness of its own?", "Some experts doubt it, because blood and urine look the same as in SIADH (expert opinion). At the bedside the question is simpler: is she short of volume? If she is, give it back."],
      ["Does fludrocortisone help?", "It lowers the loss of salt[@Mistry2016]. Nobody has shown a better outcome. In a cohort from 2025, ischemia was no rarer with it (39.8% against 26.6%, p = 0.058)[@Sadoul2025]."]
    ]
  },
  {
    id: "p-doppler", phase: 5, slide: "doppler", t: 0.5, title: "Wednesday: a number that climbs", opt: true,
    act: { stop: ["st-restr"], clock: { t: "Day 8, 08:00", k: [["Sodium", "133"], ["Right side", "172 cm/s"]] } },
    say: "Every morning since Friday somebody has held an ultrasound probe to her temple and measured how fast the blood runs in the main artery of each side. On her right it has sped up, in the last three days by about 27 cm/s a day. She feels well, and nothing is weak.",
    ask: "Do you treat this number?",
    consider: [
      "Not with a higher blood pressure. The number says: look at her more often.",
      "Keep her volume and her sodium normal, go on with nimodipine, and examine her every hour.",
      "Doppler gave a warning in 90% of the people who later had ischemia, and a false alarm in 29% of the others[@Kumar2016]."
    ]
  },

  /* ---------------------------------------------------------------- phase 6: day 9 */
  {
    id: "p-day9", phase: 6, slide: "day9", t: 1, title: "Question 9: Thursday, 05:40",
    act: { stop: ["st-restr"], clock: { t: "Day 9, 05:40", k: [["Last normal", "04:40"], ["Scanner", "06:20"]] } },
    say: "Twenty to six. The nurse stood on her left side and was not greeted. Her left arm drifts and turns inward. She feels a touch on the left alone, and misses it when both sides are touched. An hour ago all this was normal. The ultrasound of her brain’s arteries (Doppler) has shown faster flow on the right every day since day 5.",
    ask: "Vote. What do you do in the next ten minutes?",
    consider: [
      "Scan first: forty minutes with a brain that may be short of blood.",
      "Lower the drain: trapped fluid makes a person sleepy, as on day 4. It does not pick the left arm. The drain runs, and the pressure is 14 mm Hg.",
      "A seizure is possible, and an EEG is a good idea later today. Nobody saw a jerk or a stare, and the arm does not wait for a drug.",
      "Raise the blood pressure now, with norepinephrine, a drug that narrows the vessels of the body, and scan right after. The aneurysm is closed, so this is far safer than on day 2."
    ],
    faq: [
      ["Is raising the pressure proven?", "No. The only trial stopped after 41 people: relative risk of a poor outcome 1.0 (95% CI 0.6 to 1.8), and of serious harm 2.1 (0.9 to 5.0)[@Gathier2018]. It is done because a returning arm can be seen within the hour, and only once the aneurysm is closed."],
      ["What does Doppler measure?", "The speed of the blood. The same flow through a narrower pipe runs faster. On day 8 her right side ran at 172 cm/s and the left at 77; above 120 suggests narrowing (common practice)."]
    ]
  },
  {
    id: "p-scan9", phase: 6, tab: "imaging", t: 1, title: "06:20: three scans in one trip",
    act: { ord: ["tx-htn-induced", "tx-ns-9", "cta-ctp"], viewer: { order: "cta-ctp", findings: false }, report: ["cta-ctp"], clock: { t: "Day 9, 06:20", k: [["Norepinephrine", "06:05"], ["Stroke scale", "5"]] } },
    say: "The plain CT looks for new blood, the angiogram for the arteries, and the colored map for the time the blood takes to arrive. On the map, red means late. Start there, then look at the arteries on the same side.",
    ask: "Is there new blood, is an artery narrow, and is any brain already lost?",
    consider: [
      "No new blood, and the drain is where it should be.",
      "Two arteries on her right are narrow in their first segments: the middle cerebral by 60%, the anterior cerebral by 50%.",
      "Blood arrives late in about 90 mL of the right hemisphere, and none of it is lost yet. The name is delayed cerebral ischemia: arteries that tighten days after a bleed, and brain that runs short."
    ]
  },
  {
    id: "p-arm", phase: 6, slide: "arm", t: 1, title: "The arm and the pressure",
    act: { ord: ["c-nir-9", "tte-9"], clock: { t: "Day 9, 08:05", k: [["Mean pressure", "112 → 97"]] } },
    say: "At 07:10 the mean pressure is 112, and the arm is up. An echo shows that her heart is strong again and can carry this. At 08:05 a nurse changes the infusion line, and for four minutes the mean pressure falls to 97.",
    ask: "What will the arm do, and what will you do about it?",
    consider: [
      "It falls to the bed, and the leg drifts. The score goes from 3 to 8. Back at 110, the arm comes up again.",
      "Her brain lives on the pressure we give it, and a pressure this high has its own dangers.",
      "So the artery itself has to be opened, this morning."
    ]
  },
  {
    id: "p-open", phase: 6, slide: "open", t: 1, title: "Opening the arteries",
    act: { ord: ["ia-vaso"], clock: { t: "Day 9, 10:45", k: [["Way in", "right groin"], ["Stroke scale", "3"]] } },
    say: "From 08:50 to 10:15 the catheter team works through an artery in the groin. Verapamil, a drug that relaxes the wall of an artery, goes straight into the carotid. A small balloon then widens the first segment. On the left you see how the arteries had narrowed since day 2, on the right what the treatment did.",
    ask: "Which artery opened well, and which only in part?",
    consider: [
      "The middle cerebral: from 60% narrowed to 15%.",
      "The anterior cerebral is too small for a balloon and had only the drug: from 50% to 25%.",
      "At 11:00 she told her husband that his sweater was inside out. It was."
    ],
    faq: [
      ["How good is the evidence?", "Case series. With balloons 65% improved, and 5% had a new loss of blood flow, in 70 studies[@Musmar2025]. With high-dose verapamil 74% of 86 people improved, and 10 had a seizure after it[@Mao2021]. We found no trial that settles it."]
    ]
  },

  /* ---------------------------------------------------------------- phase 7: clinic */
  {
    id: "p-clinic", phase: 7, tab: "notes", t: 0.5, title: "Day 90",
    act: { ord: ["mri-dwi-14", "moca", "oph", "tx-amlodipine", "nur-driving", "nur-discharge"], note: "n-clinic", clock: { t: "Day 90, 09:30", k: [["Work", "half days"], ["Cigarettes", "none"]] } },
    say: "She is back in clinic. “By two in the afternoon I am finished,” she says. At the end she asks what would have happened if she had gone home that Thursday. Read the note, then answer her in your own words.",
    ask: "What do you tell her?",
    consider: [
      "The truth: perhaps nothing for a while, and perhaps a second bleed, which many people do not survive.",
      "In one hospital, 12 of 56 people who had first been given a wrong label bled again before anyone knew[@Kowalski2004].",
      "She asks you to thank whoever turned the lights on."
    ]
  },
  {
    id: "p-outcome", phase: 7, slide: "outcome", t: 1, title: "What came back",
    say: "Her lid is level, and she has seen one of everything since week 8. The right pupil is 4 mm, the left 3. That millimeter may stay, and it matters only if it changes. She checks her own figures twice now.",
    ask: "Of 100 people with a third nerve palsy like hers, in how many does the eye return to normal?",
    consider: [
      "In 57 of 102, and 43 more improved. A milder palsy and earlier treatment went with a better recovery[@Zhong2019].",
      "Tiredness stays for months: in 13 studies, 31 to 90% of the people reported it[@Kutlubaev2012]. Tell them before they go home, so that they do not take it for a new bleed."
    ]
  },
  {
    id: "p-tree", phase: 7, slide: "tree", t: 1, title: "The family",
    say: "Her brother found the hospital paper from Chennai. Their mother died of a subarachnoid hemorrhage. Now count, for each person in the family, how many parents, brothers, sisters or children have bled.",
    ask: "Who in this family should have a scan of the brain’s arteries?",
    consider: [
      "Divya and Vikram: a mother and a sister, two first-degree relatives. The odds of a bleed are far higher than with one (51.0 against 2.15)[@Bor2008].",
      "Anika and Rohan have one affected parent. No routine scan: no cigarettes, and blood pressure checks as adults.",
      "Divya’s scan was normal. She repeats it in 5 to 7 years[@Hoh2023]."
    ],
    faq: [
      ["How often does such a scan find something?", "In families with two or more affected people, 58 of 303 relatives over 30 who smoked or had high blood pressure had an aneurysm (19%)[@Brown2008]."]
    ]
  },
  {
    id: "p-miss", phase: 7, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five steps that a careful doctor could have taken in these three weeks. Every one of them had a reason.",
    ask: "Which one would have caught you?",
    consider: [
      "Most of us would have believed the relief after the drip."
    ]
  },
  {
    id: "p-cost", phase: 7, slide: "cost", t: 0.5, title: "The bill",
    say: "Your orders beside the team’s. Most of the money went to 17 days in intensive care and two procedures.",
    ask: "Which of your orders would you leave out next time?",
    consider: [
      "The long work-up list would have cost $2,787 and most of the afternoon.",
      "The CT angiogram, $377, found what a penlight had pointed to."
    ]
  },
  {
    id: "p-debrief", phase: 7, tab: "debrief", t: 0.5, title: "What you did today", opt: true,
    say: "The debrief sets your orders beside the team’s and the pathway’s. It also lists the questions nobody asked, by how much they would have told you.",
    ask: "Which question or which look would you add next time?",
    consider: ["Look for the ones that cost nothing: how fast it came, how a parent died, both pupils in bright light."]
  },
  {
    id: "p-take", phase: 7, slide: "take", t: 1, title: "Three things to keep",
    say: "Write down your own three before you press on.",
    ask: "What will you do differently with the next bad headache?"
  },
  {
    id: "p-new", phase: 7, slide: "new", t: 1, title: "The last patient",
    say: "Daniela is 39. She has had three thunderclap headaches in one week, two during sex and one while lifting weights. Each was gone after a few hours. Between them she is well. CT, lumbar puncture and CT angiogram are normal. She takes pseudoephedrine for a cold, and sertraline.",
    ask: "Vote. What do you do?",
    consider: [
      "Primary headache with sex or exertion is a diagnosis you make when everything else has been looked for, more than once.",
      "The spinal fluid was normal, and she is well between the attacks. Neither blood nor infection fits.",
      "Steroids have been given for “vasculitis” in this illness. Of the 23 people who got worse in one series of 162, 17 had received them[@Singhal2017].",
      "Several thunderclaps in a week, and two drugs that narrow arteries: reversible cerebral vasoconstriction syndrome, RCVS. The brain’s arteries clamp down for weeks and then let go. The first picture of the arteries can be normal[@Ducros2010]."
    ]
  },
  {
    id: "p-quiz", phase: 7, slide: "quiz", t: 7, title: "Team quiz",
    say: "Fifteen questions, thirty seconds each. One finger for A, two for B, three for C, four for D."
  }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Emergency department", title: "Two days of migraine",
    html: `<div class="cover-l"><p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“46F with migraines, bad headache for two days. CT is clean. Got metoclopramide and is down to 4 out of 10. Can she go home with sumatriptan and clinic follow-up?”<cite>Emergency Medicine, 11:35</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a woman with black hair"></figure></div>`,
    notes: "About 43 minutes of case and teaching, then a team quiz of 7 minutes. One sequence for everything: → moves through chart and slides. The bar at the bottom compares the plan with the timer. Do not say what you think it is before the radiologist calls at 12:30: let the room find it."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Hear a dangerous headache</h4><p>In a person who calls it by another name.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Say what a normal CT is worth</h4><p>In a number that a patient can use.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Find what a quick examination misses</h4><p>And steer a person through the weeks that follow.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask her anything, examine her, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>Once you will examine your neighbor.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "You have time for one question. Which one?",
    html: `<div class="cols2 even"><div><h4 class="lab">What the chart says so far</h4><div class="talk"><p>“I get migraines, but this one won’t quit. It’s been two days.”</p></div><p class="cap">Front desk, 09:46</p>
<div class="talk" style="margin-top:26px"><p>“Lies with her eyes closed and answers briefly; speed of onset not clear to me.”</p></div><p class="cap">Emergency medicine note, 11:34</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>“Is it the worst headache of your life?”<small>82% say yes, and 8 in 100 had a bleed[@Perry2011].</small></span></li>
<li class="opt"><b>B</b><span>“Did the drip help?”<small>Pain of any cause can ease. Relief does not name the cause.</small></span></li>
<li class="opt ok"><b>C</b><span>“From the first twinge to the worst, how long?”</span></li>
<li class="opt"><b>D</b><span>“Does it feel like your migraines?”<small>Good, and second. “Worse” fits everything.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The others ask how bad it is. This one asks how it began.</div></div></div>`,
    notes: "Vote, thirty seconds with a neighbor, vote again. Defend the emergency physician: she lay with her eyes closed and answered in two words."
  },
  {
    id: "tempo", kicker: "Pain against time", title: "How fast it came tells you more than how bad it is",
    html: `<div data-anim="thunder-tempo" data-opts='{"from":1}'></div>`,
    notes: "Three curves, then the room picks one with a finger, then her own words. The curves are schematic. The last step gives the size of the risk[@Schwedt2006 @Roberts2022]."
  },
  {
    id: "ct", kicker: "CT, hour by hour", title: "What a normal CT is worth depends on the hour",
    html: `<div data-anim="thunder-ct" data-opts='{"to":6}'></div>`,
    notes: "The white in the first pictures is painted into her own slice, to show what fresh blood would look like. Drag the point along the hours. The vote comes before the two studies of 121 and 119 people. Backes, Dubosh and Cortnum wait on a backup slide[@Backes2012 @Dubosh2016 @Cortnum2010]."
  },
  {
    id: "odds", kicker: "She asked for a number", title: "A thousand thunderclap headaches, and a late CT for each",
    html: `<div data-anim="thunder-odds" data-opts='{"to":4}'></div>`,
    notes: "Optional. 36 of 1,000 bled[@Roberts2022], and a CT after hour 6 finds 85.7%[@Perry2011]. The step to 100 of 1,000 shows how the same scan is worth less when the story is worse."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "The normal CT leaves a gap. What comes next?",
    html: `<div class="cols2 even"><div><div class="stat c"><b>1 in 7</b><span>bleeds missed by a CT after hour 6</span></div>
<div class="stat" style="margin-top:28px"><b>40 h</b><span>from the headache to her CT</span></div>
<div class="stat" style="margin-top:28px"><b>10:05</b><span>examined in the emergency department: “no focal deficit”</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Lumbar puncture, to look for blood<small>The guideline’s next step[@Hoh2023], if her examination is normal.</small></span></li>
<li class="opt"><b>B</b><span>CT angiogram, to look at the arteries<small>Accepted as well[@Godwin2019], with the same “if”.</small></span></li>
<li class="opt"><b>C</b><span>The same CT again this evening<small>The blood fades. The second scan sees less.</small></span></li>
<li class="opt ok"><b>D</b><span>None of these yet: examine her yourself</span></li></ol>
<div class="strip frag"><b>D.</b> Everyone who was counted in that study had a normal examination[@Perry2011]. Hers was done with the lamp off, because light hurt.</div></div></div>`,
    notes: "Many will choose A or B, and both are in print: the lumbar puncture in the guideline of 2023, either one in the emergency physicians’ policy of 2019. The point is the condition behind them. It costs three minutes."
  },
  {
    id: "pairs", kicker: "Try it yourself", title: "First look at a healthy pair of pupils",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"face","person":"cvst","pupils":{"R":{"dark":6,"room":3.5,"bright":2.2},"L":{"dark":6,"room":3.5,"bright":2.2}},"tests":["room","dark","bright"],"auto":true}'></div>
<div class="sep side"><h4 class="lab">In pairs, or with your phone</h4><ol class="chk"><li data-cur="0"><b>Sit face to face.</b> Eyes on something far away.</li><li data-cur="1"><b>Room light.</b> Two round pupils of one size.</li><li data-cur="2"><b>Dark.</b> Palms over both eyes for ten seconds. Both widen.</li><li data-cur="3"><b>Hands away.</b> Both shrink within a second, together.</li></ol>
<p class="cap">A healthy woman. Sizes in millimeters are typical values.</p></div></div>`,
    notes: "Half a minute. Dark brown eyes are harder to read: that is part of the lesson."
  },
  {
    id: "pupils", kicker: "Priya · ceiling light on, ruler in hand", title: "Which of her two pupils is the sick one?",
    html: `<div data-anim="thunder-pupils" data-opts='{"from":1}'></div>`,
    notes: "Hold the vote: a finger on the left hand for the small pupil, on the right hand for the large one. Then ask whether the difference will grow or shrink in bright light. The rule comes after both answers. Then the same test in another person with a Horner pupil, and why nobody saw it at 10:05."
  },
  {
    id: "nerve", kicker: "The right third nerve", title: "One nerve lifts the lid, turns the eye and narrows the pupil",
    html: `<div data-anim="thunder-nerve"></div>`,
    notes: "Step 2 asks what fails first when something presses. The last step shows the other common cause, a closed vessel inside the nerve[@Jacobson1998]."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "What is doing this to the nerve?",
    html: `<div class="cols2" style="grid-template-columns:820px 1fr"><figure class="fig"><div data-anim="exam" data-opts='{"lesion":"cn3-r-part","caption":false}'></div><figcaption>Right lid 1.5 mm low. Right pupil 5 mm, left 3. In and up weak, down a trace, out full.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Diabetes: a small vessel inside it has closed<small>HbA1c 5.4%, and the pupils would differ by 1 mm or less[@Jacobson1998].</small></span></li>
<li class="opt ok"><b>B</b><span>A bulge on the artery beside it</span></li>
<li class="opt"><b>C</b><span>A swollen brain, pushed down onto it<small>She would be hard to wake, and the CT would show it.</small></span></li>
<li class="opt"><b>D</b><span>A tear in the carotid artery of the neck<small>That makes the pupil small.</small></span></li></ol>
<div class="strip frag"><b>B.</b> An aneurysm: a thin-walled bulge on the artery that runs beside this nerve. About one in five people with one at that place has a palsy like hers[@Nikova2022].</div></div></div>`,
    notes: "Press the gaze buttons if the room wants to see the eye again. The headache fits B and D, the pupil decides between them."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · vote with your fingers", title: "11:57. Which test goes first?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you know</h4><ol class="tline"><li><b>Tue 18:50</b>Full force in under a minute</li><li><b>Wed morning</b>The right eye “looks half asleep”</li><li><b>Thu 10:50</b>CT normal, hour 40</li><li><b>11:45</b>Stiff neck. Pupils 5 and 3 mm, more unequal in the light</li><li class="now"><b>11:57</b>Your choice</li></ol></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>CT angiogram of head and neck</span></li>
<li class="opt"><b>B</b><span>Lumbar puncture<small>70 minutes, and it cannot show what presses on the nerve.</small></span></li>
<li class="opt"><b>C</b><span>MRI of the brain<small>Slower. Its best sequence found 79% of bleeds[@Ashraf2019].</small></span></li>
<li class="opt"><b>D</b><span>Catheter angiogram at once<small>The most exact, through an artery. A quick scan first tells them where to go.</small></span></li></ol>
<div class="strip frag"><b>A.</b> Dye in an arm vein, ten minutes. It finds 98% of the aneurysms that have bled (95% CI 97 to 99)[@Westerlaan2011].</div></div></div>`,
    notes: "The normal CT tempts everyone to argue about the lumbar puncture. The answer was in her right eye."
  },
  {
    id: "talk", kicker: "At the bedside · 11:58", title: "“I feel better. I want to go home.”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“You feel better, and I am glad. The drip treats pain. It does not tell us where the pain comes from.”</p>
<p class="frag">“This morning’s scan was done 40 hours after it began. By then a scan misses about one bleed in seven.”</p>
<p class="frag">“Look in the mirror. Your right lid hangs, and that pupil does not close in the light. Something may be pressing on the nerve behind the eye.”</p>
<p class="frag">“I want one more scan, now. Dye in your arm, ten minutes. Give me half an hour.”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>Takes her relief seriously.</b></li><li class="frag" data-at="1"><b>Gives the number she asked for</b>[@Perry2011].</li><li class="frag" data-at="2"><b>Shows a sign she can check.</b></li><li class="frag" data-at="3"><b>Asks for something she can grant.</b></li></ol>
<div class="strip frag" data-at="4">She said, “That is a number,” and gave you thirty minutes.</div></div></div>`,
    notes: "Let two people read it to each other. She has capacity: she explained the risk back and weighed it against forty tax returns. Her answer is in the neurology note."
  },
  {
    id: "find", spoil: 1, kicker: "12:14 · CT angiogram, one thick slice", title: "Compare the two sides and click on what does not belong",
    html: `<div class="cols2" style="grid-template-columns:660px 1fr"><div data-anim="find" data-opts='{"img":"s_cta_ax_cow","sides":true,"q":"Where do the two sides differ? Click on the picture.","answer":"A round sac on the right carotid. The left side has none.","targets":[{"x":718,"y":729,"r":80}]}'></div>
<div class="sep side"><h4 class="lab">How to read it</h4><ul class="plain"><li><b>White</b> is dye inside an artery, or bone at the edges.</li><li><b>Her right side</b> is on the left: you look up from her feet.</li><li><b>The ring</b> joins right with left and front with back. Walk around it once.</li></ul>
<div class="strip c frag" data-at="1">7 mm long, where a small artery leaves the right carotid, on the path of the third nerve.</div></div></div>`,
    notes: "Let someone come to the screen and click, or point with a laser. Then press on. The picture is a stack of slices 24 mm thick, seen at once."
  },
  {
    id: "ring", spoil: 2, kicker: "12:30 · radiology calls", title: "The aneurysm sits where the nerve passes",
    html: `<div data-anim="brain3d" data-opts='{"aspect":2.62,"alt":"The ring of arteries at the base of the brain from her right side and above, with the right third nerve below the posterior communicating artery; an aneurysm of 7 mm grows from the carotid onto the nerve","show":{"brain":{"glass":1},"arteries":{"only":["ica","siphon","a1","m1","p1","ba_prox","ba_dist","pcom","acom"],"color":"g3"},"brainstem":{"glass":0.35}},"nerves":[{"n":"cn3_r","color":"blue"}],"camera":{"az":62,"el":6,"zoom":1.12},"steps":[{"show":{"brain":{"a":0},"brainstem":{"glass":0.25,"color":"g1"}},"camera":{"az":122,"el":38,"at":[8,-5,16],"zoom":4.4},"labels":[{"text":"Posterior communicating artery","at":"pcom_r@0.6","side":"left","dy":-70,"width":11},{"text":"Right carotid artery","at":"ica_cav_r@0.6","side":"right"},{"text":"Right third nerve","at":"cn3_r@0.8","side":"right"}]},{"vessel":[{"aneurysm":"pcom_r","at":0.03,"size":3.5,"neck":2.5,"dir":"posterior lateral down"}],"labels":[{"text":"Right third nerve","at":"cn3_r@0.8","side":"right"}]},{"vessel":[{"aneurysm":"pcom_r","at":0.03,"size":7,"neck":4,"dir":"posterior lateral down"}],"focus":"aneurysm","labels":[{"text":"7 mm, on the nerve","at":"aneurysm","side":"right","dy":-70,"width":10},{"text":"Right third nerve","at":"cn3_r@0.8","side":"right"}]},{"camera":{"az":152,"el":16,"at":[8,-6,14],"zoom":4.4},"labels":[{"text":"7 mm, on the nerve","at":"aneurysm","side":"right","dy":-70,"width":10},{"text":"Right third nerve","at":"cn3_r@0.8","side":"right"}]}]}'></div>
<p class="cap">Arteries traced on a real angiogram; the aneurysm has her measures, 7 mm with a neck of 4 mm.</p>`,
    notes: "Say the name here for the first time: subarachnoid hemorrhage, blood in the fluid space around the brain. Turn the model with the mouse if the room asks. The last step looks from behind and above."
  },
  {
    id: "marta", spoil: 2, kicker: "Question 5 · another patient", title: "Marta, 44: same headache, same normal CT, normal eyes",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="trace" data-opts='{"type":"csf","kind":"xanthochromic","counts":[8400,8200,8050,7900],"teach":["Read the count from the first tube to the last.","The last tube after spinning. Look at the fluid above the red cells."]}'></div><figcaption>Her spinal fluid at hour 42. Red cells per µL in the order of filling. White cells 12, protein 78 mg/dL, glucose 62 with 98 in the blood.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The needle went through a vein<small>The count would fall, and the spun fluid would be clear.</small></span></li>
<li class="opt"><b>B</b><span>Meningitis: 12 white cells<small>8,000 red cells bring 8 to 12 white ones along[@Kannarkat2022]. Her glucose is normal.</small></span></li>
<li class="opt ok"><b>C</b><span>Blood was there before the needle</span></li>
<li class="opt"><b>D</b><span>Unclear: the count is falling<small>By 6%. Under 2,000 in the last tube, and no yellow, would clear her[@Perry2015].</small></span></li></ol>
<div class="strip frag"><b>C.</b> The spun fluid is yellow. A needle cannot do that in a minute. Marta needs the same angiogram, today.</div></div></div>`,
    notes: "White cells: about 1 for every 700 to 1,000 red cells[@Kannarkat2022]. Marta carries the lesson of the spinal fluid; Priya went straight to the arteries because of her eye."
  },
  {
    id: "window", spoil: 2, kicker: "Blood in the fluid, hour by hour", title: "Every test has its hours",
    html: `<div data-anim="thunder-window"></div>`,
    notes: "Hemoglobin from burst cells becomes bilirubin over hours[@Cruickshank2001]. Step 3 is a vote: click the test whose normal result lets Marta go home. The last step shows how poor the naked eye is[@Perry2015 @Perry2006]."
  },
  {
    id: "heart", spoil: 2, kicker: "Question 6 · 13:40, the emergency department calls", title: "Deep T waves and a troponin of 62. Heparin?",
    html: `<div class="cols2" style="grid-template-columns:860px 1fr"><figure class="fig"><div data-anim="trace" data-opts='{"type":"ecg","rhythm":"sinus","rate":92,"pr":148,"qrs":88,"qtc":486,"T":{"V2":-0.4,"V3":-0.6,"V4":-0.5},"teach":false}'></div><figcaption>12:42. T waves upside down in V2 to V4, QTc 486 ms (women: below 460), no ST elevation. No chest pain.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Heparin and aspirin<small>The aneurysm in her head is still open.</small></span></li>
<li class="opt ok"><b>B</b><span>Echocardiogram first</span></li>
<li class="opt"><b>C</b><span>A beta blocker now, cardiology tomorrow<small>Nobody knows yet how strongly this heart pumps.</small></span></li>
<li class="opt"><b>D</b><span>It is the brain: no heart tests before tonight<small>The cause is right. Anesthesia still has to know how strong it is.</small></span></li></ol>
<div class="strip frag"><b>B.</b> At 15:10 it pumped at 45%, weak in a ring that fits no coronary artery: stunned by the surge of adrenaline. Such hearts recover.</div></div></div>`,
    notes: "Of 173 people with a bleed, 15% had an ejection fraction below 50%[@Banki2006]. Cardiology answered by phone at 13:50: no heparin, no aspirin. The troponin was 58 three hours later: flat."
  },
  {
    id: "trials", spoil: 2, kicker: "The evidence", title: "Which of these six would you order for her?",
    html: `<div class="chart tall" data-chart="trials"></div>
<p class="cap">Dead or dependent after months, with the treatment against without it (relative risk; the statin: odds ratio). Nimodipine[@DorhoutMees2007], tranexamic acid[@Germans2022], magnesium[@DorhoutMees2012], simvastatin, a statin[@Kirkpatrick2014], raised pressure[@Gathier2018], lumbar drain[@Wolf2023].</p>
<div class="strip frag" data-at="1"><b>Nimodipine</b> 60 mg by mouth every 4 hours, day 2 to day 22. Never into a vein[@FDA2006].</div>`,
    notes: "Let everyone write down their picks first. Press 1: nimodipine. Press 2: three drugs without an effect on the outcome. Press 3: 41 people, a wide interval, no answer. Press 4: one positive trial, 32.6% against 44.8%."
  },
  {
    id: "coil", spoil: 2, kicker: "17:10 to 18:34 · catheter angiogram", title: "How do you close the sac and keep the artery open?",
    html: `<div class="cols2" style="grid-template-columns:820px 1fr"><div data-anim="seq" data-opts='{"ratio":1.36,"sides":false,"items":[{"img":"w1","tab":"Before","label":"Right carotid"},{"img":"w2","tab":"3.4 s later","label":"Right carotid","arrow":false},{"img":"w3","tab":"Step 1","label":"Right carotid","arrow":false},{"img":"w4","tab":"Step 2","label":"Right carotid","arrow":false},{"img":"w5","tab":"Step 3","label":"Right carotid","arrow":false},{"img":"w6","tab":"Step 4","label":"Right carotid","arrow":false},{"img":"w7","tab":"After","label":"Right carotid","arrow":false}]}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>Before.</b> Dye fills the carotid, its branches and the sac behind it.</li><li class="frag" data-at="1" data-cur="1"><b>3.4 seconds later.</b> The arteries are empty. Blood in the sac hardly moves.</li><li class="frag" data-at="2" data-cur="2"><b>A tube.</b> Its tip lies in the sac. A balloon waits across the neck.</li><li class="frag" data-at="3" data-cur="3"><b>A platinum coil,</b> 7 mm. It builds the frame.</li><li class="frag" data-at="4" data-cur="4,5"><b>Six more,</b> each smaller than the last.</li><li class="frag" data-at="6" data-cur="6"><b>After.</b> No dye enters the sac. The artery beside it is open.</li></ol>
<p class="cap">Computed pictures, made from real angiograms; see the credits.</p></div></div>`,
    notes: "The view looks along the neck. First coil at 17:48, 47 hours after the bleed; last picture at 18:34. A sliver of the neck still fills (Raymond-Roy class II)[@Mascitelli2015]."
  },
  {
    id: "weeks", spoil: 2, kicker: "Day 0 to day 22", title: "Five troubles, each with its own days",
    html: `<div data-anim="thunder-weeks" data-opts='{"to":6}'></div>`,
    notes: "The first screen is a vote: each trouble is placed on the calendar before the answer appears. The widths come from published windows and their edges are not sharp. The heights are drawn by hand: they show when, not how often. Low sodium: day 2 to day 10[@Wijdicks1985]."
  },
  {
    id: "day4", spoil: 2, kicker: "Question 7 · Saturday, day 4, 05:50", title: "Awake at midnight, hard to wake at six",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:46%"><col style="width:26%"><col></colgroup><thead><tr><th></th><th>Friday</th><th>Saturday 05:50</th></tr></thead><tbody>
<tr class="hl"><td>Glasgow Coma Scale</td><td>15</td><td>13</td></tr><tr><td>Pupils, right and left</td><td>5 and 3 mm</td><td>5 and 3 mm</td></tr><tr><td>Pulse</td><td>80</td><td>62</td></tr><tr><td>Blood pressure</td><td>134/74</td><td>158/84</td></tr><tr><td>Breaths a minute</td><td>15</td><td>12</td></tr><tr><td>Sodium</td><td>138</td><td>136</td></tr><tr><td>Oxycodone</td><td>5 mg at 21:00</td><td>none since</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>A second bleed<small>The CT must exclude it now. The sac is full of coils.</small></span></li>
<li class="opt"><b>B</b><span>Too much oxycodone<small>5 mg, nine hours ago.</small></span></li>
<li class="opt"><b>C</b><span>Narrowed arteries<small>They would take an arm or her words first.</small></span></li>
<li class="opt ok"><b>D</b><span>Fluid that cannot leave the brain</span></li></ol>
<div class="strip frag"><b>D.</b> Hydrocephalus is the best guess: slower by the hour, vomiting, a slow pulse. A CT has to prove it, now.</div></div></div>`,
    notes: "Slow pulse, high pressure and slow breathing together point to pressure in the head. The CT comes on the next step."
  },
  {
    id: "sodium", spoil: 2, kicker: "Question 8 · Tuesday, day 7, 06:00", title: "Sodium 128. What do you order?",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="week"></div><p class="cap">This morning: osmolality 268 in the blood and 598 in the urine, urine sodium 142 mmol/L.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Saline and salt, into the vein and by mouth</span></li>
<li class="opt"><b>B</b><span>Water down to 1 liter a day<small>Right when the body holds water. She would have gained weight.</small></span></li>
<li class="opt"><b>C</b><span>3% saline, and water down to 1 liter a day<small>The salt is right. Less water is not: she is dry already.</small></span></li>
<li class="opt"><b>D</b><span>Cortisol and thyroid first, treat when they are back<small>Worth sending. Four falling mornings and symptoms do not wait.</small></span></li></ol>
<div class="strip frag"><b>A.</b> She has lost 3 kg in three days. The night team ordered B at 06:40 and took it back at 07:05.</div></div></div>`,
    notes: "Tell it without blame: restriction is right for SIADH on most wards. The blood and urine values are the same in both illnesses, which is what the next figure shows."
  },
  {
    id: "salt", spoil: 2, kicker: "Water held back, or salt lost", title: "The same sodium, two opposite treatments",
    html: `<div data-anim="thunder-salt"></div>`,
    notes: "Step 3 asks the room to click the tank that fits her. In 208 people ischemia was twice as frequent with a low sodium, 24% against 12%[@Hasan1990]; that is an association."
  },
  {
    id: "doppler", spoil: 2, kicker: "Wednesday, day 8 · Doppler", title: "Faster every day, and she feels well",
    html: `<div class="cols2 w-fig"><div data-anim="trace" data-opts='{"type":"tcd-trend","vessel":"Right MCA","days":[[3,68,1.8],[4,76,2],[5,92,2.5],[6,118,3.3],[7,146,4.2],[8,172,5.1]],"teach":false}'></div>
<div class="sep side"><h4 class="lab">How to read it</h4><ul class="plain"><li><b>Speed.</b> The same blood through a narrower pipe runs faster. Above 120 cm/s, think of narrowing.</li><li><b>Ratio.</b> Speed in the brain divided by speed in the neck. Above 3, the narrow place is in the brain.</li><li><b>Her left side</b> rose only from 62 to 77.</li></ul>
<div class="strip frag">A reason to look at her every hour. No reason to raise the pressure while nothing is weak.</div></div></div>`,
    notes: "Optional. MCA is the middle cerebral artery. The limits are common practice. The whole course to day 16 and the accuracy are on a backup slide."
  },
  {
    id: "day9", spoil: 2, kicker: "Question 9 · Thursday, day 9, 05:40", title: "Her left arm drifts. What do you do in the next ten minutes?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="rig" data-opts='{"scene":"body","person":"thunder","action":"arms","arms":{"R":"hold","L":"drift"},"trace":false,"controls":false,"w":640,"h":440,"cap":"“Arms out, palms up, eyes closed.”"}'></div><figcaption>Normal at 04:40, NIH Stroke Scale 5 now. Doppler on her right, days 5 to 8: 92, 118, 146, 172 cm/s. Scanner free at 06:20.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Scan first, then decide<small>40 minutes with a brain that may be short of blood.</small></span></li>
<li class="opt"><b>B</b><span>Lower the drain: fluid is trapped again<small>It runs, at 14 mm Hg. Trapped fluid makes her sleepy, it does not pick one arm.</small></span></li>
<li class="opt ok"><b>C</b><span>Raise her blood pressure, and scan right after</span></li>
<li class="opt"><b>D</b><span>Levetiracetam and an EEG: a seizure<small>Possible, and worth an EEG later. No jerk, no stare, and the arm does not wait.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Norepinephrine at 06:05, goal a mean of 105 to 115. The aneurysm is closed, so the pressure is far safer than on day 2.</div></div></div>`,
    notes: "The score: gaze 1 (old), face 1, left arm 1, feeling 1, inattention 1. Raising the pressure is standard practice without proof: the trial stopped after 41 people[@Gathier2018]. Check the drain, the sodium (135) and for a seizure at the same time."
  },
  {
    id: "arm", spoil: 2, kicker: "Day 9 · 05:40 to 10:45", title: "For four minutes the blood pressure drops",
    html: `<div data-anim="thunder-arm"></div>`,
    notes: "At 08:05 the figure stops and asks. Let the room predict the arm before the pressure falls."
  },
  {
    id: "open", spoil: 2, kicker: "08:50 to 10:15 · catheter angiogram", title: "Two narrow arteries, opened the same morning",
    html: `<div class="cols2" style="grid-template-columns:1.435fr 1.3226fr"><div><h4 class="lab">CT angiogram, from the front</h4><div data-anim="compare" data-opts='{"a":"s_cta_cor_m1","b":"s_cta2_cor_m1","la":"Day 2","lb":"Day 9"}'></div></div>
<div><h4 class="lab">Catheter angiogram, day 9, from the front</h4><div data-anim="compare" data-opts='{"a":"apSpasm","b":"apOpen","la":"Before","lb":"After"}'></div></div></div>
<div class="strip frag">Middle cerebral artery, balloon and verapamil: narrowed by 60%, then by 15%. Anterior cerebral, verapamil alone: 50%, then 25%.</div>`,
    notes: "Her right side is on the left. The divider can be dragged. On the second picture count the branches: they fill at the same moment, 1.6 seconds after the dye went in."
  },
  {
    id: "outcome", spoil: 2, kicker: "Day 90", title: "Her lid is level, and one millimeter stays",
    html: `<div class="cols2 even"><div><h4 class="lab">Day 2</h4><div data-anim="eyes" data-opts='{"lesion":"cn3-r-part","gaze":"still","speed":1,"target":false}'></div>
<h4 class="lab" style="margin-top:22px">Day 90</h4><div data-anim="eyes" data-opts='{"lesion":"none","gaze":"still","speed":1,"target":false,"pupils":{"R":1.33}}'></div>
<p class="cap">Room light. Pupils 5 and 3 mm, then 4 and 3 mm.</p></div>
<div class="sep"><div class="frag"><h4 class="lab">The nerve: 102 people with this palsy[@Zhong2019]</h4><div class="chart" data-chart="third"></div></div>
<div class="frag" style="margin-top:26px"><h4 class="lab">The person</h4><ul class="plain"><li>Half days at work since week 10. Tired by two in the afternoon.</li><li>MoCA, a test of thinking with 30 points: 22 on day 21, 27 now.</li><li>No cigarettes since the day she came in.</li></ul></div></div></div>`,
    notes: "Modified Rankin 1: symptoms, and everything she used to do, more slowly. Intervals computed from the counts."
  },
  {
    id: "tree", spoil: 2, kicker: "A paper from Chennai", title: "Who in this family should have a scan?",
    html: `<div data-anim="thunder-family"></div>`,
    notes: "Click a person before you press on. The figure counts affected parents, siblings and children for each. The first screening of such families found an aneurysm in 58 of 303[@Brown2008]; repeating it every 7 years from 20 to 80 was the best value in one model[@Bor2010]."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt"><colgroup><col style="width:29%"><col style="width:36%"><col></colgroup>
<thead><tr><th>What it looked like</th><th>What goes wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>Better after the drip</td><td>Pain eases, whatever the cause</td><td>Ask how fast it came</td></tr>
<tr class="hl"><td>“PERRL”, lamp off</td><td>In the dark she had 1 mm of difference, in the light 2.5</td><td>Both pupils, dark and bright, in millimeters</td></tr>
<tr><td>A normal CT on day 2</td><td>One bleed in seven missed after hour 6[@Perry2011]</td><td>Arteries or spinal fluid</td></tr>
<tr><td>Heparin for the ECG</td><td>An open aneurysm in the head</td><td>Echocardiogram first</td></tr>
<tr><td>Less water at sodium 128</td><td>She was losing salt and water</td><td>Read the scale, give both back</td></tr></tbody></table>`,
    notes: "Ask which one would have caught them. Most say the first."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The sign that changed the plan cost nothing",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>A light switch</h4><p>And a penlight and a ruler, at 11:45.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>One scan</h4><p>CT angiogram of head and neck: $377.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>The bed</h4><p>One Medicare payment of about $57,000 for the admission. The bleed writes the bill.</p></div></div></div>`,
    notes: "The long work-up list would have cost $2,787 and most of the afternoon. Nimodipine for 21 days costs about $354."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Ask how fast it came.</h4><p>At its worst within a minute is a thunderclap, whatever headaches came before.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>A normal CT has an hour on it.</h4><p>121 of 121 bleeds found within six hours, 17 of 119 missed after that[@Perry2011]. Then go on to the arteries or the spinal fluid.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Look at both pupils, in the dark and in bright light.</h4><p>If the difference grows in the light, the large one is sick. Picture the arteries now.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "new", spoil: 2, kicker: "The last patient", title: "Three thunderclaps in one week, and every test is normal",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="three"></div>
<ul class="plain" style="margin-top:18px"><li>Daniela, 39. Well between the attacks.</li><li>CT, lumbar puncture and CT angiogram on Sunday night: normal.</li><li>Pseudoephedrine for a cold. Sertraline.</li></ul></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Headache of sex and exertion: reassure her<small>That name needs normal arteries, looked at more than once.</small></span></li>
<li class="opt"><b>B</b><span>Another lumbar puncture<small>The first was normal, and she is well in between.</small></span></li>
<li class="opt"><b>C</b><span>Inflamed arteries: start steroids<small>In her illness, 17 of the 23 who got worse had been given steroids[@Singhal2017].</small></span></li>
<li class="opt ok"><b>D</b><span>Stop both drugs, picture the arteries again in days</span></li></ol>
<div class="strip frag"><b>D.</b> Reversible cerebral vasoconstriction syndrome (RCVS): arteries that clamp down for weeks and then let go. 94% have several thunderclaps[@Ducros2007]. The first MR angiogram is normal in 21%[@Ducros2010].</div></div></div>`,
    notes: "RCVS: reversible cerebral vasoconstriction syndrome. Same question as with Priya, how fast did it come, and one more: how often. The curve is schematic."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-ottawa", backup: true, spoil: 2, kicker: "Backup · the Ottawa rule", title: "Six items, and the people they were made for",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:68%"><col></colgroup><thead><tr><th>Any one of these: investigate</th><th>Priya</th></tr></thead><tbody>
<tr class="hl"><td>Age 40 or over</td><td>yes</td></tr><tr><td>Neck pain or stiffness</td><td>no</td></tr><tr><td>Witnessed loss of consciousness</td><td>no</td></tr><tr class="hl"><td>Onset during exertion</td><td>yes</td></tr><tr class="hl"><td>Thunderclap</td><td>yes</td></tr><tr class="hl"><td>Limited flexion of the neck</td><td>yes</td></tr></tbody></table></div>
<div class="sep"><div class="stat"><b>100%</b><span>of 132 bleeds caught (95% CI 97.2 to 100)[@Perry2013]</span></div><div class="stat" style="margin-top:26px"><b>15%</b><span>of people without a bleed cleared (13.8 to 16.9)[@Perry2013]</span></div>
<div class="strip">Made for headaches that peak within an hour, in people with a normal examination. She is no longer one of them.</div></div></div>
<p class="cap">Studies pooled in 2025: sensitivity 99% (92 to 100), specificity 23% (16 to 32), and no fall in the number of CT scans[@Roostaei2025]. In a second cohort it caught 67 of 67 bleeds[@Perry2017].</p>`
  },
  {
    id: "b-studies", backup: true, spoil: 2, kicker: "Backup · CT", title: "The studies do not all agree",
    html: `<div data-anim="thunder-ct" data-opts='{"from":7,"to":7}'></div>`
  },
  {
    id: "b-lpcta", backup: true, spoil: 2, kicker: "Backup · after a late normal CT", title: "Lumbar puncture or CT angiogram, if the examination is normal",
    html: `<table class="bt"><colgroup><col style="width:24%"><col style="width:38%"><col></colgroup><thead><tr><th></th><th>Lumbar puncture</th><th>CT angiogram</th></tr></thead><tbody>
<tr><td>Shows</td><td>blood, and other causes: infection, pressure</td><td>the artery, and other causes: a tear, narrowing</td></tr>
<tr><td>When normal</td><td>no yellow and under 2,000 red cells: missed 0 of 15 bleeds[@Perry2015]</td><td>99.4% chance of no bleeding aneurysm, in a model (98.9 to 99.8)[@McCormack2010]</td></tr>
<tr><td>False trail</td><td>blood from the needle</td><td>an aneurysm that never bled, about 3 in 100[@Vlak2011]</td></tr>
<tr><td>Complications</td><td>9.9% (6.0 to 15.3), mostly headache[@Thomas2014]</td><td>dye, radiation</td></tr>
<tr><td>Timing</td><td>yellow needs up to 12 hours[@NICE2022]</td><td>any hour</td></tr>
<tr><td>Medicare, 2026</td><td>$165, laboratory extra</td><td>$377, head and neck</td></tr></tbody></table>
<p class="cap">A model of 2016 favored the lumbar puncture, $504 against $747 a person, with the same benefit[@Wu2016]. The guideline of 2023 asks for the lumbar puncture and notes that nobody has compared the two as a next step[@Hoh2023]; the emergency physicians’ policy accepts either[@Godwin2019].</p>`
  },
  {
    id: "b-again", backup: true, spoil: 2, kicker: "Backup · look again", title: "Even knowing the place, nobody can call it on the plain CT",
    html: `<div class="cols2 w-3d"><div data-anim="inlineviewer" data-opts='{"study":"ct","series":"ct","plane":"ax","world":[10,0,-24],"zoom":3,"height":540,"cap":"Plain CT, 10:50. Scroll if you like.","steps":[{"study":"ct","series":"ct","arrow":true,"cap":"Plain CT. The arrow marks the place."},{"study":"cta","series":"cta","arrow":true,"cap":"CT angiogram, 12:14. The same place."}]}'></div>
<div class="sep side"><h4 class="lab">The same place, 84 minutes apart</h4><ul class="plain"><li>The sac holds blood that flows. On the plain CT it is gray, a little denser than the brain beside it.</li><li>There is no white around it: at hour 40 the leaked blood has faded.</li><li>With dye the sac is as bright as the carotid.</li></ul>
<div class="strip">The CT was read correctly. It could not answer the question.</div></div></div>`,
    notes: "Both pictures come from one real person; the aneurysm was added to both scans for this case."
  },
  {
    id: "b-pupil", backup: true, spoil: 2, kicker: "Backup · the pupil", title: "A normal pupil does not exclude an aneurysm",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="pupil"></div><p class="cap">225 people with an acquired third nerve palsy[@Rueda2026], and 26 with diabetes[@Jacobson1998]. Intervals computed from the counts.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Large pupil</h4><p>Raises the odds of an aneurysm sevenfold (7.2, 95% CI 1.9 to 27)[@Rueda2026].</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Normal pupil</h4><p>Lowers them. Three of 13 aneurysms spared it at first.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Partly spared</h4><p>Of 24 such palsies, 10 came from a closed vessel and 10 from a tumor or an aneurysm[@Jacobson2001].</p></div></div></div></div>`
  },
  {
    id: "b-chance", backup: true, spoil: 2, kicker: "Backup · found by chance", title: "An aneurysm that never bled is a different illness",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="chance"></div><p class="cap">8,382 people in six cohorts; 230 bled[@Greving2014].</p></div>
<div class="sep"><div class="stat"><b>3.2%</b><span>of adults carry one (95% CI 1.9 to 5.2)[@Vlak2011]; a new review says 3.9% (3.0 to 5.1)[@Dremel2026]</span></div>
<p style="margin-top:26px">The PHASES score puts the five-year risk between 0.25% and more than 15%. It counts population, blood pressure, age, size, an earlier bleed and the place[@Greving2014].</p>
<div class="strip">The score is for aneurysms without symptoms. One that presses on a nerve has a symptom.</div></div></div>`
  },
  {
    id: "b-causes", backup: true, spoil: 2, kicker: "Backup · like thunder", title: "What else comes within a minute, and what gives it away",
    html: `<table class="bt tight"><colgroup><col style="width:34%"><col style="width:40%"><col></colgroup><thead><tr><th>Cause</th><th>What gives it away</th><th>Test</th></tr></thead><tbody>
<tr><td>Arteries that clamp down (RCVS)</td><td>several thunderclaps in days, a trigger drug, a birth</td><td>CT angiogram, repeated</td></tr>
<tr><td>Torn neck artery</td><td>neck pain, small pupil on that side</td><td>CT angiogram of the neck</td></tr>
<tr><td>Clot in the brain’s veins</td><td>swollen discs, pregnancy or pill, seizure</td><td>CT or MR venogram</td></tr>
<tr><td>Bleed into the pituitary</td><td>loss of side vision, low cortisol[@Briet2015 @Equiza2020]</td><td>MRI of the pituitary</td></tr>
<tr><td>Very high blood pressure (PRES)</td><td>confusion, seizure, blurred sight[@Fugate2010]</td><td>MRI</td></tr>
<tr><td>Bleed around the midbrain only</td><td>blood in front of the brainstem, normal arteries[@Mensing2018]</td><td>CT angiogram</td></tr>
<tr><td>Fluid leak</td><td>worse on standing up</td><td>MRI with contrast</td></tr></tbody></table>
<p class="cap">In 2,345 people described in 213 papers there were 119 causes besides a bleeding aneurysm[@Devenney2014].</p>`
  },
  {
    id: "b-rcvs", backup: true, spoil: 2, kicker: "Backup · RCVS", title: "Arteries that clamp down for weeks and then let go",
    html: `<div class="cols2 even"><div><h4 class="lab">67 people with RCVS[@Ducros2007]</h4><table class="bt"><tbody><tr><td>Several thunderclaps, over about a week</td><td class="num">94%</td></tr><tr><td>A trigger: drugs, cannabis, a birth</td><td class="num">63%</td></tr><tr><td>A little blood over the surface of the brain</td><td class="num">22%</td></tr><tr><td>A short loss of function (TIA)</td><td class="num">16%</td></tr><tr><td>A stroke from a closed artery</td><td class="num">4%</td></tr></tbody></table>
<p class="cap">Bleeding comes in the first week, strokes mostly in the second.</p></div>
<div class="sep"><h4 class="lab">The RCVS₂ score[@Rocha2019]</h4><p>Thunderclap, a trigger, female sex and blood on the scan add points. A narrowed carotid inside the skull takes points away.</p>
<div class="stat"><b>5 or more</b><span>RCVS, with a specificity of 99% and a sensitivity of 90%</span></div><div class="stat" style="margin-top:22px"><b>2 or less</b><span>excludes it, with a specificity of 100%</span></div>
<p class="cap">Priya: one thunderclap, no trigger, and an aneurysm that explains everything.</p></div></div>`
  },
  {
    id: "b-coilclip", backup: true, spoil: 2, kicker: "Backup · coils or clip", title: "Coils do better after a year, a clip closes more completely",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="isat"></div><p class="cap">Aneurysms that suited both methods[@Molyneux2002]. After ten years 83% and 79% were alive (odds ratio 1.35, 95% CI 1.06 to 1.73)[@Molyneux2015].</p></div>
<div class="sep"><div class="chart" data-chart="closed"></div><div class="chart" data-chart="again" style="margin-top:20px"></div><p class="cap">Six years after treatment[@Spetzler2015]. The outcome of the two groups did not differ (p = 0.24).</p></div></div>
<div class="strip">The nerve: one review found more full recoveries after a clip[@Nikova2022]. In a series of 102 people the method made no difference[@Zhong2019].</div>`
  },
  {
    id: "b-grades", backup: true, spoil: 2, kicker: "Backup · grades", title: "Two scales for the first day. Hers are 2 and 1",
    html: `<table class="bt"><colgroup><col style="width:12%"><col style="width:50%"><col></colgroup><thead><tr><th>Grade</th><th>Hunt and Hess: the patient</th><th>WFNS: Glasgow Coma Scale</th></tr></thead><tbody>
<tr><td>1</td><td>no pain, or a mild headache</td><td><b>15: Priya</b></td></tr>
<tr><td>2</td><td><b>severe headache, stiff neck, at most a cranial nerve: Priya</b></td><td>13 or 14, no weakness</td></tr>
<tr><td>3</td><td>drowsy or confused, or a mild deficit</td><td>13 or 14, with weakness</td></tr>
<tr><td>4</td><td>stupor, marked weakness of one side</td><td>7 to 12</td></tr>
<tr><td>5</td><td>coma</td><td>3 to 6</td></tr></tbody></table>
<p class="cap">In 1,532 people the Glasgow Coma Scale by itself was more closely associated with the outcome than either scale[@StJulien2008]. The Fisher scales grade blood on the CT, and hers had none.</p>`
  },
  {
    id: "b-heart", backup: true, spoil: 2, kicker: "Backup · the heart", title: "A stunned heart or a heart attack?",
    html: `<table class="bt"><colgroup><col style="width:22%"><col style="width:38%"><col></colgroup><thead><tr><th></th><th>Priya, stunned by the bleed</th><th>A blocked coronary artery</th></tr></thead><tbody>
<tr><td>Chest pain</td><td>none</td><td>usual</td></tr><tr><td>ECG</td><td>deep, even T waves, long QT</td><td>ST changes in the leads of one artery</td></tr><tr><td>Troponin</td><td>62, then 58, then 34</td><td>climbs over hours</td></tr><tr class="hl"><td>Echo</td><td>weak in a ring, across three coronary territories</td><td>weak where one artery feeds it</td></tr><tr><td>Treatment</td><td>time; no pressure peaks, no drugs that lengthen the QT</td><td>blood thinners, and open the artery</td></tr></tbody></table>
<p class="cap">Of 173 people after a bleed, 15% had an ejection fraction below 50%, and 66% of the weak hearts recovered[@Banki2006]. More than slight weakness was associated with a poor outcome (relative risk 1.8, 95% CI 1.1 to 3.0)[@vanderBilt2014].</p>`
  },
  {
    id: "b-evd", backup: true, spoil: 2, kicker: "Backup · the drain", title: "When the fluid cannot leave, and when the drain can go",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="csfspace" data-opts='{"preset":"hydrocephalus","vol":0.58,"w":720,"h":540,"story":false,"caption":false}'></div><figcaption>When her drain went in, the pressure was 27 cm of water, about 20 mm Hg. The curve shows the classic shape.</figcaption></figure>
<div class="sep"><div class="chart" data-chart="wean"></div><p class="cap">81 people, randomized. The slow way cost 2.8 more days in intensive care[@Klopfenstein2004].</p>
<div class="chart" data-chart="lumbar" style="margin-top:20px"></div><p class="cap">A drain in the lower back from the first days, 287 people[@Wolf2023].</p></div></div>`
  },
  {
    id: "b-doppler", backup: true, spoil: 2, kicker: "Backup · Doppler", title: "Doppler is a warning light",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="trace" data-opts='{"type":"tcd-trend","vessel":"Right MCA","days":[[3,68,1.8],[4,76,2],[5,92,2.5],[6,118,3.3],[7,146,4.2],[8,172,5.1],[9,188,5.6],[10,142,3.9],[11,150,4.1],[12,136,3.7],[13,124,3.4],[14,108,3],[16,90,2.4]],"teach":false}'></div><figcaption>Her right middle cerebral artery, cm/s. The ratio compares it with the carotid in the neck: a fast heart raises both, a narrow brain artery only the first.</figcaption></figure>
<div class="sep"><div class="chart" data-chart="doppler"></div><p class="cap">Later ischemia[@Kumar2016]; narrowing on an angiogram[@Fujimoto2026]. 95% intervals.</p>
<div class="strip">A fast number is a reason to look harder at her. It is no reason to raise the pressure.</div></div></div>`
  },
  {
    id: "b-volume", backup: true, spoil: 2, kicker: "Backup · then and now", title: "What became of triple H",
    html: `<table class="bt"><colgroup><col style="width:33%"><col style="width:33%"><col></colgroup><thead><tr><th>Once routine</th><th>What was found</th><th>Now</th></tr></thead><tbody>
<tr><td>Too much fluid, thin blood, high pressure, for everyone</td><td>four small studies, no proof of benefit[@Treggiari2003]</td><td>normal volume; act when a sign appears[@Hoh2023]</td></tr>
<tr><td>High pressure for a new deficit</td><td>41 people: 1.0 (95% CI 0.6 to 1.8)[@Gathier2018]</td><td>still done, once the aneurysm is closed</td></tr>
<tr><td>Phenytoin for everyone</td><td>higher exposure went with a worse outcome at 14 days (odds ratio 1.5 per quartile, 1.3 to 1.8)[@Naidech2005]</td><td>treat seizures; about 2% after treatment[@Lanzino2011]</td></tr>
<tr><td>Clazosentan (against narrowing)</td><td>worldwide 15.8% against 17.2% got worse[@Mayer2025]; in Japan, after coils, 13.6% against 28.8% had an infarct, got worse or died[@Endo2022]</td><td>approved in Japan and South Korea, not in the United States</td></tr>
<tr><td>Milrinone into a vein</td><td>less disability in a cohort (0.28, 0.10 to 0.77)[@Lakhal2021]</td><td>rescue, not proven</td></tr></tbody></table>`
  },
  {
    id: "b-look", backup: true, spoil: 2, kicker: "Backup · looking back", title: "Her own course on the same calendar",
    html: `<div data-anim="thunder-weeks" data-opts='{"from":7}'></div>`,
    notes: "Each of her troubles came within the days when it was expected."
  }
],

quiz: [
  { q: "Which question sorts a bad headache best, before any test?", a: ["Is it the worst headache of your life?", "Did the medicine help?", "From the first twinge to the worst, how long did it take?", "Does light hurt?"], c: 2, why: "82% of people with a sudden headache call it the worst of their life[@Perry2011]. The time to its worst separates a thunderclap from a migraine." },
  { q: "Grace, 31: a thunderclap at breakfast. CT at hour 3 on a modern scanner, read by a radiologist: normal. Examined with the lights on: normal. Has an aneurysm bled?", a: ["No: at this hour the CT is enough for that question", "Do a lumbar puncture all the same", "Do a CT angiogram, as after every thunderclap", "Repeat the CT at hour 24"], c: 0, why: "Within six hours CT found 121 of 121 bleeds in people like her (95% CI 97.0 to 100%)[@Perry2011]. Then think of the other causes: neck pain, trigger drugs, more attacks." },
  { q: "The same normal CT, taken at hour 40. What do you tell the patient?", a: ["You did not have a bleed", "By now a scan misses about one bleed in seven, so we need one more test", "We repeat the CT tomorrow", "Your chance of a bleed is one in seven"], c: 1, why: "One in seven counts people who have bled[@Perry2011]. Her own chance depends on her story and her examination as well." },
  { q: "Her neck turns freely, but the chin does not reach the chest. She says her neck is fine. What does this point to?", a: ["A strained muscle", "Worn joints", "A torn neck artery", "Irritated meninges"], c: 3, why: "Bending forward stretches the meninges; turning does not. A strain hurts in every direction. People often do not notice the stiffness." },
  { q: "Pupils 6 and 5 mm in the dark, 4.5 and 2 mm in bright light. Which one is sick?", a: ["The small one: it cannot open", "The large one: it cannot close", "Neither: a harmless difference", "Both"], c: 1, why: "The difference grows from 1 to 2.5 mm with the light, so the fault is in closing. A harmless difference is small, and it is seen less often in bright light than in the dark[@Lam1996]." },
  { q: "Tomasz, 52: neck pain on the left since a hard tennis serve. His left lid is 1 mm low, his left pupil is the smaller one, and the difference is largest in the dark. What do you picture?", a: ["The carotid artery in the neck", "The artery beside the third nerve", "The pituitary gland", "Nothing: a harmless difference"], c: 0, why: "A difference that grows in the dark is a pupil that cannot open: Horner syndrome. Those fibers run along the carotid, and with new neck pain a tear in its wall comes first." },
  { q: "Omar, 58, diabetes for 20 years. Since yesterday his right lid is closed and the eye turns out and down. Both pupils are 3 mm in every light. What about his arteries?", a: ["Leave them: a normal pupil means diabetes", "Lumbar puncture first", "Picture them all the same, soon", "Wait six weeks and see"], c: 2, why: "A closed small vessel is the likely cause: the pupil was normal in 16 of 26 people with diabetes[@Jacobson1998]. It was normal at first in 3 of 13 people with an aneurysm as well[@Rueda2026], and that one must not be missed." },
  { q: "A thunderclap two days ago, a normal CT, a new droop and a large slow pupil on one side. Which test goes first?", a: ["CT angiogram", "Lumbar puncture", "MRI of the brain", "The same CT again"], c: 0, why: "Something presses on the nerve, and only a picture of the arteries shows what. CT angiography finds 98% of the aneurysms that have bled[@Westerlaan2011]." },
  { q: "Another lumbar puncture, 20 hours after a thunderclap. Four tubes hold 6,100, 2,300, 700 and 90 red cells, and the spun fluid is clear. What happened?", a: ["An aneurysm has bled", "Nobody can say: there is blood", "Meningitis", "The needle went through a vein"], c: 3, why: "The count falls from tube to tube, and after 20 hours old blood would have turned the fluid yellow. Fewer than 2,000 red cells in the last tube and no yellow excluded a bleed from an aneurysm[@Perry2015]." },
  { q: "Day 2 after a bleed: deep T waves, a long QT, troponin 62, no chest pain. What comes first?", a: ["Heparin", "An echocardiogram", "A coronary angiogram", "Aspirin"], c: 1, why: "The surge of adrenaline can stun the heart: 15% of 173 people had an ejection fraction below 50%[@Banki2006]. Blood thinners with an open aneurysm can kill." },
  { q: "Which of these improves the outcome after an aneurysm has bled, and by which route?", a: ["Magnesium into a vein", "Phenytoin by mouth", "Nimodipine by mouth or stomach tube", "Nimodipine into a vein"], c: 2, why: "Relative risk of a poor outcome 0.67 (95% CI 0.55 to 0.81)[@DorhoutMees2007]. Injected by mistake, the capsule liquid has killed people[@FDA2006]." },
  { q: "Day 4: slower by the hour, vomiting, pulse 62, pupils unchanged, no new blood on CT. What is it, and what helps?", a: ["Trapped fluid; a drain into the ventricle", "Narrowed arteries; more blood pressure", "Too much oxycodone; naloxone", "A second bleed; more coils"], c: 0, why: "Old blood clogs the places where the fluid is taken up. Of 174 people, 34 had large ventricles within 72 hours[@vanGijn1985]." },
  { q: "Day 7: sodium 128, salty urine, weight down 3 kg, pulse 104. What do you give?", a: ["Less water, 1 liter a day", "Less water and 3% saline", "Nothing until it falls below 125", "Salt and fluid"], c: 3, why: "Someone who holds water gains weight. She loses salt, and water follows it. Restriction would take volume from a brain whose arteries are about to narrow." },
  { q: "Day 9: the left arm drifts. The aneurysm is closed, and the scanner is free in 40 minutes. What now?", a: ["Wait for the scan", "Lower the drain", "Raise the blood pressure, then scan", "Levetiracetam"], c: 2, why: "Narrowed arteries leave brain that is short of blood and still alive. The only trial of raised pressure stopped after 41 people and proved nothing either way[@Gathier2018]; most units still do it." },
  { q: "Her mother and she have both bled. Who is offered a scan of the brain’s arteries?", a: ["Her children, because they are young", "Her brother and her sister", "Everyone in the house", "Nobody without a headache"], c: 1, why: "Two affected first-degree relatives: odds ratio 51.0 (95% CI 8.56 to 1117), against 2.15 with one[@Bor2008]. Her children have one." }
],

glossary: [
  ["Aneurysm", "A thin-walled bulge on an artery. It can press on what lies beside it, and it can burst.", "p-q3"],
  ["Bleb", "A small blister on the wall of an aneurysm, often its weakest spot.", "p-cta"],
  ["Carotid artery", "The large artery on each side of the neck that feeds the front and the side of the brain."],
  ["Catheter angiogram", "X-ray pictures of the arteries, with dye given through a thin tube inside the artery."],
  ["Cerebral salt wasting", "The kidney loses salt after a brain injury, and water follows. Sodium and weight fall together.", "p-salt"],
  ["Cisterns", "The wider pools of spinal fluid at the base of the brain. Fresh blood collects there."],
  ["Coils", "Soft platinum threads that fill an aneurysm from inside, so that the blood in it clots.", "p-coil"],
  ["CSF", "Cerebrospinal fluid, the clear fluid around the brain and the cord."],
  ["CT angiogram", "A CT with dye in a vein of the arm that shows the inside of the arteries."],
  ["CT perfusion", "A CT that follows the dye through the brain and shows where blood arrives late or too little.", 6],
  ["Delayed cerebral ischemia", "Brain that runs short of blood, usually 4 to 14 days after a bleed, most often with narrowed arteries.", "p-weeks"],
  ["Ejection fraction", "The share of blood that the left ventricle pumps out with each beat. Normal is 50% or more."],
  ["Evans index", "The width of the frontal horns divided by the width of the skull. Up to 0.30 is normal."],
  ["External ventricular drain", "A thin tube through the skull into a ventricle. It lets fluid out and measures the pressure.", "p-ct4"],
  ["Glasgow Coma Scale", "Eyes, speech and movement scored from 3 (deep coma) to 15 (awake and oriented)."],
  ["Horner syndrome", "A small pupil and a slight droop on one side, from damage to the nerve fibers that open the pupil.", "p-pupils"],
  ["Hunt and Hess", "A scale from 1 to 5 for how ill a person is after an aneurysm has bled.", 3],
  ["Hydrocephalus", "Ventricles that grow because the fluid cannot flow or be taken up.", "p-weeks"],
  ["Infarct", "Tissue that has died because no blood reached it."],
  ["Ischemia", "Too little blood for a tissue to work, and after some time to live."],
  ["Mean pressure", "The average blood pressure over a heartbeat: one third of the way up from the lower to the upper number."],
  ["Meninges", "The membranes around the brain and the cord. Blood and infection irritate them."],
  ["Middle and anterior cerebral arteries", "The two branches of the carotid inside the skull. The middle one feeds the parts for face, arm and language, the anterior one the part for the leg.", 6],
  ["Modified Rankin Scale", "Daily life after a brain injury, from 0 (no symptoms) to 6 (died)."],
  ["Neglect", "Not noticing one side of the world or of one’s own body, though eyes and skin work.", 6],
  ["NIH Stroke Scale", "A score of 0 to 42 for the signs of a stroke. It gives a third nerve palsy one point."],
  ["Nimodipine", "A calcium channel blocker, given by mouth for 21 days after an aneurysm has bled.", "p-trials"],
  ["Oculomotor nerve", "The third cranial nerve. It lifts the lid, narrows the pupil and turns the eye in, up and down.", "p-eye"],
  ["Osmolality", "How many dissolved particles a fluid holds. In blood 275 to 295 mOsm/kg."],
  ["Ottawa rule", "Six items that tell which people with a sudden headache need tests. Only for people with a normal examination."],
  ["Palsy", "Weakness of whatever a nerve moves."],
  ["PERRL", "Pupils equal, round, reactive to light. Worth something only if someone wrote down the light and the millimeters."],
  ["Posterior communicating artery", "The artery on each side that links the carotid in front with the arteries at the back. The third nerve runs beside it.", "p-ring"],
  ["Pronator drift", "An outstretched arm that sinks and turns its palm inward when the eyes are closed: a sign of slight weakness.", 6],
  ["QTc", "The time the heart muscle needs to recover, corrected for the pulse. In women normal below 460 ms."],
  ["RCVS", "Reversible cerebral vasoconstriction syndrome: arteries of the brain that clamp down for weeks, with thunderclap headaches, and then open again."],
  ["SIADH", "The body holds on to too much water because of a hormone. Sodium falls, weight does not.", "p-sodium"],
  ["Subarachnoid hemorrhage", "Blood in the fluid space around the brain, most often from an aneurysm.", "p-ring"],
  ["Thunderclap headache", "A headache that is at its worst within about a minute.", "p-tempo"],
  ["Tmax", "On a perfusion map, how many seconds late the blood arrives. Above 6 seconds the brain is at risk.", 6],
  ["Transcranial Doppler", "Ultrasound through the temple that measures how fast blood runs in the brain’s arteries."],
  ["Troponin", "A protein that leaks from injured heart muscle. It does not say what injured it."],
  ["Vasospasm", "Narrowing of the brain’s arteries in the days after a bleed.", "p-weeks"],
  ["Ventricles", "The chambers inside the brain where the spinal fluid is made."],
  ["Xanthochromia", "Yellow spinal fluid after the cells have been spun down: blood has been there for hours.", "p-marta"]
],

faq: [
  ["Is a CT within six hours really enough?", "For someone with a normal examination, on a modern scanner, read by a radiologist: most experts say yes. It found 121 of 121 bleeds (95% CI 97.0 to 100%)[@Perry2011], and a pooled analysis gives 98.7% (97.1 to 99.4)[@Dubosh2016]. British guidance stops there[@NICE2022]. A new sign in the eyes, the face or a limb takes someone out of this group."],
  ["Late normal CT, normal examination: lumbar puncture or CT angiogram?", "The guideline of 2023 asks for the lumbar puncture and says that nobody has compared the two as a next step[@Hoh2023]. The emergency physicians’ policy accepts either[@Godwin2019]. The fluid shows whether there was a bleed: fewer than 2,000 red cells in the last tube and no yellow excluded one[@Perry2015]. The angiogram shows the artery, at any hour, and in about 3 of 100 adults an aneurysm that never bled[@Vlak2011]. Say which question you want answered, and do the other one if the first leaves you in doubt."],
  ["Would you do a lumbar puncture if the CT angiogram had been normal?", "In her, yes, the same afternoon. The angiogram would then have failed to explain a stiff neck and a third nerve palsy."],
  ["Why did nobody see the pupil at 10:05?", "The lamp was off because light hurt, her irises are dark brown, and in the dark the two pupils differ by 1 mm. The note said PERRL (pupils equal, round, reactive to light), and it was written in good faith."],
  ["How often is this illness missed at the first visit?", "In one hospital, in 56 of 482 people (12%), and in 42 of 221 (19%) of those who were fully awake. The most common wrong label was migraine or tension headache. Twelve of the 56 bled again before the diagnosis[@Kowalski2004]."],
  ["Is spinning the fluid and looking at it good enough?", "By eye, yellow is specific (97%, 95% CI 92 to 99)[@Perry2006] and easy to miss: 7 of 15 bleeds[@Perry2015]. A machine that measures the color sees more, and with some definitions it is wrong in most people without a bleed (specificity 29%)[@Perry2006]."],
  ["Why no tranexamic acid, when a second bleed is the danger?", "It lowers rebleeding, relative risk 0.65 (95% CI 0.47 to 0.91), and the number of people dead or dependent stays the same (1.03, 0.94 to 1.13)[@Germans2022]. In a trial of 955 people 60% did well with it and 64% without[@Post2021]."],
  ["Does nimodipine work by opening the arteries?", "How it protects is not settled. What is known: infarcts in 22% against 33%[@Pickard1989], and fewer people dead or dependent (relative risk 0.67)[@DorhoutMees2007]."],
  ["Coils or a clip for her?", "Both were defensible. Coils did better at one year (23.7% against 30.6% dead or dependent)[@Molyneux2002]. A clip closes the sac more completely (96% against 48% at six years)[@Spetzler2015]. Her heart was weak that night, and a balloon could protect the neck. She has an angiogram at six months."],
  ["Preventive seizure medicine?", "No. Seizures follow treatment in about 2%[@Lanzino2011], and more phenytoin went with worse thinking at three months[@Naidech2005]. Treat a seizure when it comes."],
  ["How fast may the sodium rise?", "Not more than 10 mmol/L in 24 hours (common practice). Hers went from 128 to 133."],
  ["Is a nicotine patch safe after a bleed?", "Among 258 smokers, 87 had a patch. Narrowing on angiograms was no more frequent, and fewer had symptoms from it (19.5% against 32.8%)[@Carandang2011]. This is an observation, not a trial. She had a patch from day 3."],
  ["May she ever take a triptan again?", "We advise against it. No study guides this (expert opinion). Her migraine comes once a year, and other drugs exist."],
  ["Should every relative be scanned?", "People with two or more affected parents, siblings or children: yes, repeated every 5 to 7 years[@Hoh2023]. In one model every 7 years from age 20 to 80 gave the best value[@Bor2010]. With one affected relative the risk rises little[@Bor2008]: no cigarettes, a normal blood pressure."],
  ["What will she notice most in the first year?", "Tiredness. In 13 studies 31 to 90% of the people reported it[@Kutlubaev2012]. A short attention span and low mood come with it. About 45 of 100 people who have bled live independently after a year (95% CI 39 to 50), and that counts everyone, the comatose included[@Ziebart2024]."]
],

images: {
  w1: { src: "img/fig_wk_1.webp", cap: "Working view along the neck of the sac, before the coils", px: { w: 1360, h: 1000, x: 676, y: 540 } },
  w2: { src: "img/fig_wk_2.webp", cap: "The same view 3.4 seconds after the dye: the arteries are empty, the sac is not", px: { w: 1360, h: 1000 } },
  w3: { src: "img/fig_wk_3.webp", cap: "Fine tube in the sac, balloon across the neck, no dye", px: { w: 1360, h: 1000 } },
  w4: { src: "img/fig_wk_4.webp", cap: "First coil", px: { w: 1360, h: 1000 } },
  w5: { src: "img/fig_wk_5.webp", cap: "Four coils", px: { w: 1360, h: 1000 } },
  w6: { src: "img/fig_wk_6.webp", cap: "Seven coils", px: { w: 1360, h: 1000 } },
  w7: { src: "img/fig_wk_7.webp", cap: "The same view after the coils: no dye enters the sac", px: { w: 1360, h: 1000 } },
  apSpasm: { src: "img/fig_ap_spasm.webp", cap: "Day 9, right carotid from the front, before treatment", px: { w: 1640, h: 1240 } },
  apOpen: { src: "img/fig_ap_open.webp", cap: "Day 9, the same moment after verapamil and balloon", px: { w: 1640, h: 1240 } }
},

credits: [
  "Slide pictures of this case: close crops of the CT, the CT angiogram and the computed catheter angiograms listed here (same license, CC BY-NC-SA 4.0). In the figure of the CT by the hour, the white blood was painted into one slice of her normal CT to show what fresh blood looks like; the fading is drawn between published points.",
  "Figures of this case (pain against time, CT by the hour, a thousand headaches, pupils in two lights, the third nerve, the four tubes, the two weeks, two tanks, arm and pressure, the family) were drawn for it. The portrait was drawn for it as well and shows nobody."
]
});
