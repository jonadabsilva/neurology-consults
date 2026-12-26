/* The teaching path of the case "Fever, and the wrong words": path, slides, quiz, glossary, questions.
   Edit it here (the parts it was once built from are in work/hsv/r1/orig/teach). Numbers of the patient: dossiers/hsv.facts.md. Published numbers: dossiers/hsv.md, with [@Key] beside them.
   The virus is named only from phase 5 on, the second illness only at week 5 (phase 7, after the vote). The hours in act.clock also drive "Time passes" in free play. */
CASEPACK({ id: "hsv",

pathIntro: "One sequence through her chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. The page arrived at 14:05, and it says: not urgent."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 14:05", k: [["In the hospital", "since Sunday"], ["Ceftriaxone", "3 doses"], ["This morning", "38.3 °C"]] } },
    say: "Linda Cheng is 59, a school librarian. On Sunday her husband brought her to the emergency department with a fever and confused speech. Her urine had white cells, and the CT was read as normal. So she is treated for a urinary infection with delirium, a sudden confusion that comes with being ill. This is her third day of ceftriaxone, an antibiotic, and she is no better. The panel on the right is yours: write down what you think of, and rank it.",
    ask: "What would have to be true for “not urgent” to be right?",
    consider: [
      "The urine would have to explain the fever. Has anyone read the culture?",
      "The antibiotic would have to be working. After three doses she still has 38.3 °C.",
      "The confusion would have to be delirium. Her family says something else: she is “not making sense”.",
      "Her mother has dementia. But dementia takes years, and this took days."
    ],
    faq: [
      ["Do white cells in the urine prove an infection?", "No. Many older people have white cells and bacteria in the urine without being ill, and treating that is not recommended for most of them[@Nicolle2019]."],
      ["Is this a bad consult?", "No. Fever, confusion and a dirty urine add up on every ward, and most of the time the sum is right. The word to hold on to is “still”."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: five days, in order",
    act: { hx: ["hx-onset", "hx-words", "hx-hand", "hx-repeat", "hx-fever", "hx-head", "hx-alert", "hx-base", "hx-now", "hx-urine"] },
    say: "Her husband David carried mail for 34 years, and he gives times to the minute. Thursday: a headache and 38.6 °C. Saturday: she calls the kettle “the school thing”, puts the milk in the oven, and asks ten times what day it is. A week and a half ago she ran the school book fair for four days. Their daughter Emily keeps a list of the wrong words on her phone. Linda writes with her right hand, and she speaks English and Cantonese.",
    ask: "Which sentence in this story does not fit a urinary infection?",
    consider: [
      "“She’s awake the whole day and it comes out wrong the whole day.” Delirium changes from hour to hour.",
      "“She does the crossword in pen.” Until last week nothing was wrong with her memory.",
      "No burning, no pain in the back, no trips to the bathroom. She never complained about her urine.",
      "The kettle, the phone, her own daughter: she knows what each one is. The name is gone."
    ],
    faq: [
      ["Why write down the wrong words?", "Emily’s list is the only record of her language from the first days. Ask families for examples, word for word."]
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "History: what nobody had asked",
    act: { hx: ["hx-smell", "hx-stare", "hx-sight", "hx-weak", "hx-drink", "hx-cam", "hx-edchart", "hx-ucx"] },
    say: "David mentioned that she kept getting up on Friday to look at the stove. Nobody asked why. She had smelled something burning, three times, half a minute each. On Saturday evening she stood at the sink with her lips moving and did not answer him. He waved to her from the right, and she did not see him. And the urine culture has been final since 09:20 this morning.",
    ask: "Three half-minutes on Friday with a smell that was not there. What were they?",
    consider: [
      "Seizures that start in one place, the front of the temporal lobe. They were short and alike, and one came with a feeling of having been there before.",
      "The half-minute at the sink was probably a fourth.",
      "The culture: three or more organisms, mixed flora, probable contamination. The reason for the antibiotic is gone.",
      "The nurses scored her as delirious from the date, the year and the place. What else can make a person get those wrong?",
      "The jug goes back full, and she drinks when the cup is in her hand. Nobody had written that down."
    ],
    faq: [
      ["Why did nobody hear about the smell?", "He told it the way he saw it: she kept checking the stove. People rarely think of a strange smell as an illness. In one series 5.5% of patients with temporal lobe epilepsy had such attacks[@Chen2003]. Ask for them by name."]
    ]
  },
  {
    id: "p-words", phase: 1, slide: "words", t: 1, title: "Six moments from two bedsides",
    say: "Another patient on this floor carries the same label as Linda: delirium. These are six moments from the two bedsides, mixed. In some the words failed, in the others the attention.",
    ask: "Sort the six. What failed in each?",
    consider: [
      "“Seven o’clock” for a pain of seven: the question arrived and was understood, and the word slipped.",
      "The months stop at November because of the rain: the thread is gone.",
      "Asleep at eleven, pulling at the drip at four: what changes within hours is attention."
    ]
  },
  {
    id: "p-months", phase: 1, slide: "months", t: 1, title: "Try it yourself: the months backward",
    say: "You can test attention in half a minute. Turn to a neighbor. One of you says the months backward, aloud, from December; the other counts the seconds. Then we watch two people do it.",
    ask: "How long did you need, and did you lose your place?",
    consider: [
      "Linda: all twelve, in order, in 52 seconds. Slow, and complete.",
      "The man of 78 knows the months as well as you do. He cannot hold on to the task.",
      "In Cantonese the months are numbers, so saying them backward is only counting down. Use another test there: tap the table for every “six”. She caught 8 of 8."
    ],
    faq: [
      ["How good is this test?", "In 265 older inpatients it was the most accurate single screen[@ORegan2014]. In emergency patients of 65 or older, reaching September told delirium from no delirium with a sensitivity of 0.90 and a specificity of 0.89[@Hasemann2019]. She is a little younger than the people it was tested in."]
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "Examination: attention, language, memory",
    act: { ex: ["ex-look", "ex-vitals", "ex-steady", "ex-loc", "ex-months", "ex-cam", "ex-free", "ex-comp", "ex-recall", "ex-cup"], clock: { t: "Day 0, 14:30", k: [["Since the page", "25 minutes"], ["Temperature", "38.8 °C"], ["Coma score", "14 of 15"]] } },
    say: "Now her. She looks at you, follows the talk from face to face, and smiles. In thirty minutes her alertness does not change once. She speaks at a normal pace, in whole sentences, and some of the words do not exist. The floor used the CAM, a short screen for delirium. It asks for a sudden change, poor attention, and one of two more signs.",
    ask: "That screen was positive on every shift. Which part of it was never tested?",
    consider: [
      "Attention. The floor had scored orientation, the date and the place, and orientation needs words.",
      "Scored point by point, the CAM is negative: a sudden change, yes; poor attention, no.",
      "Hide a coin under one of three cups. After three minutes she lifts the wrong one. That test needs no words at all."
    ],
    faq: [
      ["What does a coma score of 14 mean here?", "The missing point is for her words. She is wide awake. Write that beside the number."],
      ["And the 4AT, the other common screen?", "It gives her 6 points, “possible delirium”: four for the sudden start, two for questions she cannot answer in words, none for attention. Read the lines, not only the total."]
    ]
  },
  {
    id: "p-objects", phase: 1, slide: "objects", t: 0.5, title: "Eight objects",
    act: { ex: ["ex-name", "ex-rep", "ex-cant"] },
    say: "Eight things from a pocket and a bedside table. It takes one minute.",
    ask: "What does she call them, and what kind of mistakes are these?",
    consider: [
      "A description, “the time-ring”. A neighbor, “the doctor’s necklace”. Wrong sounds, “budden”. An invention, “seeing tabbles”.",
      "The same score in Cantonese puts the fault in the language system. Her English is not the problem."
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: the right word",
    say: "Put the two patients side by side. Same floor, same label in the chart. Three words help you choose. Delirium is a failure of attention that comes and goes. Aphasia is a loss of language. Amnesia is a loss of memory.",
    ask: "Vote. What is the right word for Linda?",
    consider: [
      "Delirium needs poor attention. Hers holds, from the first minute to the last.",
      "Someone who fills gaps in the memory tells wrong stories in ordinary words. She invents the words, and she cannot name a watch in front of her.",
      "Two things have failed on their own: finding words, and storing anything new."
    ],
    faq: [
      ["Can one person have both?", "Yes. So write down today how far she got with the months. If she changes, you will compare with it."]
    ]
  },
  {
    id: "p-signs", phase: 1, tab: "exam", t: 0.5, title: "Examination: the small signs",
    act: { ex: ["ex-smell", "ex-fields", "ex-fundi", "ex-drift", "ex-roll", "ex-power", "ex-plantar", "ex-neck", "ex-skin", "ex-heart"] },
    say: "If one place in the brain is damaged, its neighbors may complain too. So look for small signs: smell in each nostril, each corner of the visual field in each eye, the arms held out with the eyes closed. The admission note says: cranial nerves intact, moves all four.",
    ask: "Which of these signs would you have missed without looking for it?",
    consider: [
      "The upper right corner of the field, in both eyes: 0 of 4 fingers seen. She does not know it.",
      "The right palm turns inward by eight seconds, and the left forearm circles around the right one. Her strength is full, 5 of 5.",
      "Coffee, soap, orange: the right nostril gets three of three, the left one none.",
      "A soft neck, a clear skin, no murmur. Worth writing down, and none of them ends a suspicion."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: where?",
    say: "Her right palm turns in. The upper right corner is dark in both eyes. Her speech flows, and the words are wrong.",
    ask: "Vote. Where is the damage?",
    consider: [
      "Fluent speech with wrong words points to the left temporal lobe in a right-handed person.",
      "Only the upper corner of the field is gone. The fibers for that corner run through the temporal lobe; those for the lower corner run through the parietal lobe."
    ]
  },
  {
    id: "p-lobe", phase: 1, slide: "lobe", t: 1, title: "Every finding has an address",
    say: "You have not seen a new scan, and you do not need one for this. Each finding points to a place in the brain. Light them up one at a time.",
    ask: "For each finding, point to its place before I show it.",
    consider: [
      "Names and sentences: the outer side of the lobe. New memories and smell: its inner side.",
      "The upper right field: fibers that loop through the lobe, 24 to 28 mm behind its tip[@Barton2005].",
      "Together: the left temporal lobe, its front and inner part."
    ],
    faq: [
      ["Why does the left nostril belong to the left side of the brain?", "Sight and touch cross over. Smell stays on its own side on the way in. After an operation on one temporal lobe people noticed smells with both nostrils, and did worse at recognizing them only with the nostril of that side[@Zatorre1991 @Eskenazi1986]."]
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: what does this?",
    say: "Now the clock. On Wednesday she was well. Thursday brought the headache and the fever, Friday the first seizure, Saturday the wrong words. Today is Tuesday.",
    ask: "Vote. What does this to one lobe in five days?",
    consider: [
      "An immune attack on this lobe usually takes weeks and brings no fever[@vanSonderen2016]. Tumors take months, dementias years.",
      "An infected heart valve can send clots to the brain. Each one strikes within a minute. Hers crept in over two days, and her heart is quiet.",
      "An infection of the brain tissue fits both: the days and the 38.8 °C."
    ],
    faq: [
      ["What else stays on the list?", "Bacterial meningitis that has been half treated, Listeria, tuberculosis, an abscess, seizures that do not stop. The spinal fluid, the MRI and the EEG will sort them."]
    ]
  },

  /* ------------------------------------------------------------ phase 2 */
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1, title: "14:38: the first decision",
    act: { rp: "ddx", clock: { t: "Day 0, 14:38", k: [["Since the ED door", "45 hours"], ["Since the last CT", "43 hours"], ["Spinal fluid", "not yet"]] } },
    say: "You have an idea and no proof. Look at your own list on the right once more. Then turn around: the medicine attending is standing beside you. “The CT on Sunday was normal. Shall I finish the antibiotic and repeat the scan tomorrow?”",
    ask: "Choose what happens now. What are you afraid of, if you are wrong?",
    consider: [
      "Let the antibiotic work: the culture is contaminated, and three doses have changed nothing.",
      "Test first: the scan and the needle take the whole afternoon. If this is an infection of the brain, she pays for that afternoon.",
      "MRI first: a better picture, and early in the illness it can still be normal[@Granerod2016].",
      "Treat first: the drug costs a few dollars a dose, and you can stop it if you are wrong."
    ]
  },
  {
    id: "p-order", phase: 2, tab: "orders", t: 1, title: "Sign the first hour",
    act: { dispo: "now", rp: "engine", ocat: "set:s-first", stop: ["st-haldol", "st-enox", "st-cef1"], clock: { t: "Day 0, 14:40", k: [["Weight", "57 kg"], ["Creatinine", "0.7 mg/dL"], ["Tongue", "dry"]] } },
    say: "You have committed, so the panel on the right opens. It has counted every answer and every sign, the normal ones too. Now the set for fever with new neurological signs. Work out the dose of acyclovir, the antiviral drug, yourself: 10 milligrams for each kilogram, and she weighs 57. Then look at what is running already.",
    ask: "Sign what she needs in the next hour. And what has to stop?",
    consider: [
      "Acyclovir 570 mg over one hour, every 8 hours, on her actual weight. For people with obesity the right weight is an open question[@Aboelezz2024].",
      "Saline first: she is dry, and in dry kidneys this drug forms crystals[@AcycloLabel].",
      "Three antibiotics until the spinal fluid is known: ceftriaxone 2 g every 12 hours for the usual bacteria, vancomycin for those that resist it, ampicillin for Listeria, because she is over 50.",
      "Stop three: haloperidol, ordered for an agitation she never had; tonight’s enoxaparin against clots, because of the needle; the 1 g of ceftriaxone for the urine.",
      "Often forgotten: a blood sugar drawn with the tap, and one spare tube of fluid."
    ],
    faq: [
      ["Why no dexamethasone before the antibiotics?", "That belongs to bacterial meningitis[@deGans2002]. Hers is a different story, and she has had two days of ceftriaxone."],
      ["What does the set cost?", "About $1,080 at the 2026 Medicare rate, three weeks of acyclovir included. The dementia work-up that the page asked for: about $5,750."]
    ]
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 1, title: "Question 4: the scan or the needle?",
    say: "She needs a CT and a spinal tap this afternoon. The tray for the tap is on the table, and the scanner is free.",
    ask: "Vote. Which comes first?",
    consider: [
      "She has two of the five signs that call for a scan first[@Granerod2026a].",
      "Sunday’s CT is two days old, and nobody who read it knew of these signs.",
      "Waiting for the scan costs her nothing, because the treatment does not wait for either."
    ],
    faq: [
      ["And without any of these signs?", "Tap at once. In 235 adults with suspected meningitis, those without a warning sign had a normal CT 97% of the time[@Hasbun2001]."]
    ]
  },
  {
    id: "p-hour", phase: 2, slide: "hour", t: 1.5, title: "The afternoon, against the clock",
    act: { ord: ["bcx-2", "nur-iv", "tx-ns", "tx-acyclovir", "tx-mivf", "tx-ceftriax", "c-interp", "c-pharm"], clock: { t: "Day 0, 15:02", k: [["Since the page", "57 minutes"], ["Temperature", "38.8 °C"]] } },
    say: "Now the whole afternoon, from the moment you walked in. Six tasks, one patient, two hands.",
    ask: "Which comes first, which second, and which can wait until tonight?",
    consider: [
      "Blood cultures first: they take a minute, and antibiotics spoil them.",
      "Acyclovir second. A suspicion is enough to start it.",
      "The slowest step of this week was the two days before anyone tested her words."
    ],
    faq: [
      ["Where are the hours usually lost?", "Before the first picture. In 184 French patients, a first brain scan more than a day after admission went with late acyclovir (odds ratio 8.4, 95% CI 3.9 to 18.0)[@Poissy2009]."]
    ]
  },
  {
    id: "p-ct", phase: 3, tab: "imaging", t: 1, title: "15:20: read the CT yourself",
    act: { ord: ["ct-head-2"], viewer: { order: "ct-head-2", series: "ct", findings: false }, report: ["ct-head-2"], clock: { t: "Day 0, 15:20", k: [["Acyclovir", "running for 28 min"], ["Sunday’s CT", "“normal for age”"], ["The request", "left temporal lobe?"]] } },
    say: "Look at the scan before the report opens. Compare the left temporal lobe with the right one; her left is on the right of the screen. Try the narrow window, then “Find it yourself”.",
    ask: "Is one side darker than the other?",
    consider: [
      "The front and inner part of the left temporal lobe is a little darker, and the border between gray and white is gone.",
      "No blood, no shift, and open cisterns, the fluid spaces around the brainstem. The tap is safe."
    ]
  },
  {
    id: "p-window", phase: 3, slide: "window", t: 0.5, title: "Sunday’s scan, and today’s",
    act: { ord: ["c-nrad"] },
    say: "Two scans of the same head, two days apart, at the same height. A window is the range of grays that the screen spends on the tissue. In a narrow one, small differences become visible.",
    ask: "Would you have called Sunday’s scan normal?",
    consider: [
      "In the usual window, probably. That is what happened.",
      "Sunday’s request said “altered mental status, UTI”. Today’s names a side, a lobe and four signs. A radiologist looks where you point."
    ],
    faq: [
      ["Was the overnight reader careless?", "The change is a few units on a scan that is full of noise, and two abbreviations were all the reader got. With a better question the same change was found within minutes."]
    ]
  },
  {
    id: "p-csf", phase: 3, slide: "csf", t: 1.5, title: "17:30: the spinal fluid",
    act: { rsel: "csf", ord: ["cbc-2", "cmp", "coag", "crp", "lp", "csf-cells", "csf-prot", "csf-glu", "csf-lactate", "csf-gram", "tx-ampi", "tx-vanc", "tx-lev-load"], clock: { t: "Day 0, 17:30", k: [["Tap", "16:10"], ["Acyclovir", "first dose in"], ["Spare tube", "sent out 17:20"]] } },
    say: "The tap was at 16:10, after the first dose had run in. The pressure was 23, the upper end of normal. Before her results, look at a healthy fluid and three typical ones.",
    ask: "Into which family does her fluid fall? And what does that not tell you?",
    consider: [
      "Lymphocytes, the white cells that answer viruses, with the sugar kept: a virus, or the immune system.",
      "The sugar is 61 in the fluid and 108 in the blood. Divide one by the other: 0.56. Above one half is normal, so draw a blood sugar with every tap.",
      "Red cells: 240 in the first tube, 226 in the last. Blood from the needle thins out from tube to tube. Hers was there before the needle, as in dying tissue.",
      "The pattern does not name the virus, and after two days of ceftriaxone it does not exclude bacteria. So every treatment goes on until the cultures are back."
    ],
    faq: [
      ["Do the red cells change the white count?", "Hardly. About one white cell comes with every 1,000 red ones[@Kannarkat2022]."]
    ]
  },

  /* ------------------------------------------------------------ phase 4 */
  {
    id: "p-panel", phase: 4, tab: "results", t: 0.5, title: "19:30: the panel",
    act: { rp: "ddx", rsel: "csf", ord: ["csf-me", "csf-crag"], clock: { t: "Day 0, 19:30", k: [["Next acyclovir", "22:50"], ["MRI", "21:00"], ["Spare tube", "on its way"]] } },
    say: "She has moved to the step-down unit. The laboratory calls: the rapid PCR panel on her spinal fluid is back. A PCR looks for the genes of a germ. This one looks for fourteen germs at once, and it found none of them.",
    ask: "In the team room someone says: “Good, then we can stop the acyclovir.” What do you answer?",
    consider: [
      "Ask what a test can miss before you believe what it did not find.",
      "The cells, the protein and the temporal lobe are the same as an hour ago."
    ]
  },
  {
    id: "p-q5", phase: 4, slide: "q5", t: 1, title: "Question 5: the dose at 22:50",
    say: "It sounds careful. Acyclovir burdens the kidneys, and every drug needs a reason. The next dose is due at 22:50, and somebody has to decide.",
    ask: "Vote. What happens to that dose?",
    consider: [
      "It runs. Nothing that made you start has gone away.",
      "A second tap tonight shows the fluid of this afternoon. After about 48 hours it can show something new[@Granerod2026a].",
      "An MRI of the first days can be normal[@Granerod2016]. It cannot decide alone whether she is treated.",
      "The spare tube went to a slower test that looks for one virus only."
    ]
  },
  {
    id: "p-bayes", phase: 4, slide: "bayes", t: 1.5, title: "What one negative test is worth",
    say: "Here are one hundred people with her story. Say first how many of them you would have called infected before the panel. Then the panel sorts them. It finds 84 of 100 infected people, so it misses 16, and it hardly ever rings falsely.",
    ask: "Among those with a negative panel, how many are still ill?",
    consider: [
      "Start with 90 infected of 100. The panel finds 76 and misses 14. With the 10 healthy ones, 24 people have a negative panel, and 14 of these 24 are ill.",
      "Start with 50, and it is 8 of 58. The less sure you were, the more a negative test tells you."
    ],
    faq: [
      ["The engine in the chart gives another number. Why?", "The engine weighs every finding together, with a discount because they overlap. This figure does the plain arithmetic of one test on a suspicion that you choose."],
      ["Why send the panel at all?", "It is fast, and it looks for bacteria and yeast as well. The European guideline advises against using it in place of the test for the single germ[@Granerod2026b]."]
    ]
  },
  {
    id: "p-mri", phase: 4, tab: "imaging", t: 1, title: "21:00: read the MRI yourself",
    act: { rp: "engine", ord: ["mri-brain-wwo"], viewer: { order: "mri-brain-wwo", series: "flair", findings: false }, report: ["mri-brain-wwo"], clock: { t: "Day 0, 21:00", k: [["Acyclovir", "due at 22:50"], ["Sedation", "none"], ["Holding her foot", "Emily"]] } },
    say: "No sedation. Somebody showed her how to lie still, and Emily held her foot. Start with FLAIR, the picture on which sick tissue shines and fluid is black. Search it before the report opens.",
    ask: "Where is it bright, and where does the brightness stop?",
    consider: [
      "Bright: the inner and front part of the left temporal lobe, the insula (the cortex hidden behind it), the undersurface of the frontal lobe, and a ribbon near the midline.",
      "It stops in a straight line at the putamen, a gray nucleus beside the insula.",
      "Look at the other side too. The right hippocampus is a little too bright."
    ]
  },
  {
    id: "p-limbic", phase: 4, slide: "limbic", t: 1, title: "Her examination in one scan",
    say: "The same scan, one place after the other. You have met most of them at the bedside. They belong together: the limbic system, a ring of areas for memory, smell and feeling.",
    ask: "For each bright place: which of her signs does it explain?",
    consider: [
      "Hippocampus and amygdala: the lost memories and the burnt plastic.",
      "The temporal tip and the lower gyri, the folds of the cortex: the names.",
      "The insula has no bedside test. In ten survivors with lasting memory loss it was damaged in every one[@Kapur1994].",
      "The faint change on the right has no sign at the bedside yet. The illness is reaching the other side."
    ]
  },
  {
    id: "p-mimics", phase: 4, slide: "mimics", t: 1, title: "Five illnesses in the same corner",
    say: "Four other illnesses like this corner of the brain. The scans look alike at first sight. The stories do not.",
    ask: "Which one is the stroke? Look for the border, then name the story that would come with each.",
    consider: [
      "The stroke is the one with a straight edge around the area of one artery.",
      "The others differ in their clock: an immune illness takes weeks, a tumor months. Seizures that go on need an EEG."
    ]
  },
  {
    id: "p-talk", phase: 4, slide: "talk", t: 1, title: "The talk in the corridor",
    act: { clock: { t: "Day 0, 22:40", k: [["Panel", "negative"], ["MRI", "abnormal"], ["Name of the germ", "not known"]] } },
    say: "David is standing in the corridor, and he has not eaten. These are the words the team used that evening, for him and for Emily.",
    ask: "Say the first line aloud, as you would to him. What would you leave out?",
    consider: [
      "“Not dementia” matters in this family. Her mother has it.",
      "What you do not know, said out loud on the first day. He will remember that you did not promise.",
      "Speak with her as well: one short sentence, something she can point at, your hand."
    ],
    faq: [
      ["Can she consent to treatment?", "She can choose between two things that she sees or points to. She cannot weigh a treatment, because she loses the sentence on the way. David decides for her, with her in the room."]
    ]
  },
  {
    id: "p-eeg", phase: 4, tab: "results", t: 0.5, title: "The night: read the EEG yourself",
    act: { rsel: "neph", ord: ["ceeg", "ceeg-1", "tx-lev"], report: ["ceeg-1"], clock: { t: "Day 1, 04:25", k: [["At the bedside", "nothing to see"], ["EEG running since", "22:30"], ["Levetiracetam", "1,500 mg at 17:05"]] } },
    say: "The EEG technologist has called twice tonight. Each time the nurse went in, and there was nothing to see. The trace is on the screen, and the report stays folded until you have looked.",
    ask: "Which side is busy, and how often does the sharp wave come back?",
    consider: [
      "The left temporal lobe, about once a second. Sharp waves that come back at a steady beat are called periodic discharges. On one side, they mark a fresh injury there.",
      "Two seizures in the night, 52 and 74 seconds, without a twitch. Levetiracetam was raised at 04:12, and no third one came."
    ],
    faq: [
      ["Does everyone with an infected brain need an EEG?", "When hidden seizures are suspected, yes[@Granerod2026a]. She had three or four before she reached the hospital, on the history alone."]
    ]
  },
  {
    id: "p-drug", phase: 4, slide: "drug", t: 1.5, title: "How the drug knows a sick cell",
    act: { clock: { t: "Day 1, 10:20", k: [["Acyclovir", "3 doses in"], ["Cultures", "no growth"], ["Spare tube", "not back"]] } },
    say: "She is getting a drug for an infection that nobody has proved. One reason why you can dare to: acyclovir reaches every cell of her body and leaves the healthy ones alone.",
    ask: "In which of the two cells will the drug be switched on, and by whom?",
    consider: [
      "In the infected one, by an enzyme that the virus brings. Her own enzymes add the second and the third phosphate.",
      "The viral copying enzyme takes the drug for a letter of DNA. The letter has no hook for the next one, and the chain ends."
    ],
    faq: [
      ["Can the virus become resistant?", "Rarely, usually by losing that enzyme, and mostly in people with a weak immune system. If she gets worse after two weeks, think of an immune illness or a second infection first. Foscarnet, a second antiviral drug that is harder on the kidneys, is kept for proven or strongly suspected resistance[@Granerod2026a]."]
    ]
  },

  /* ------------------------------------------------------------ phase 5: the virus has a name */
  {
    id: "p-pcr", phase: 5, tab: "results", t: 0.5, title: "Thursday, 10:40: the spare tube",
    act: { rsel: "csf", ord: ["csf-hsv"], clock: { t: "Day 2, 10:40", k: [["Acyclovir", "6 doses in"], ["Bacterial cultures", "no growth"], ["Second tap", "planned for 16:00"]] } },
    say: "The spare tube from Tuesday has come back from the reference laboratory. It is the same fluid that the panel had called negative.",
    ask: "What does this result change in her treatment today?",
    consider: [
      "It ends things: the second tap is off, and the three antibiotics stop once the cultures have been negative for 48 hours.",
      "Nothing has to be started.",
      "The treatment gets an end date: at least 14 days, 21 if she is slow to improve[@Granerod2026a]."
    ]
  },
  {
    id: "p-dx", phase: 5, slide: "dx", t: 0.5, title: "The name",
    act: { ord: ["tx-abx-stop"], clock: { t: "Day 2, 16:45", k: [["Antibiotics", "stopped at 16:30"], ["Highest today", "37.8 °C"], ["Names", "2 of 8"]] } },
    say: "Now it has a name: herpes simplex encephalitis, an infection of the brain with the virus behind cold sores. The name came 44 hours after the first dose.",
    ask: "Which piece was enough to treat her on Tuesday?",
    consider: [
      "The first one: a fever, and a temporal lobe that had stopped working.",
      "The others confirmed it, hours and days later."
    ]
  },
  {
    id: "p-route", phase: 5, slide: "route", t: 1, opt: true, title: "The road into the brain",
    act: { clock: { t: "Day 3, 11:00", k: [["Names", "3 of 8"], ["IV fluids", "off since last evening"], ["Water jug", "full"]] } },
    say: "Half of us carry this virus and never have more than a cold sore. Look at how it may get into the brain, and then at where it goes.",
    ask: "Two roads have been proposed. Which one did it take?",
    consider: [
      "For one patient nobody can say. At autopsy the virus was in the olfactory tracts and was not found along the trigeminal path[@Esiri1982].",
      "The places it prefers are the ones you found at the bedside. The basal ganglia beside them stay free."
    ],
    faq: [
      ["Did she catch it from a child at school?", "No. She has carried it for years, like most of us. Nobody around her needs treatment."],
      ["Why her?", "In an adult we rarely find a reason. Some children with this illness have an inborn gap in their first defense against the virus, in a pathway called TLR3[@Zhang2007]."]
    ]
  },
  {
    id: "p-q6", phase: 6, slide: "q6", t: 1, title: "Question 6: the kidneys",
    act: { ord: ["bmp-daily"], clock: { t: "Day 4, 07:00", k: [["Creatinine", "1.9, was 0.7"], ["IV fluids", "off since Thursday"], ["Morning dose", "already running"]] } },
    say: "Saturday morning. Her creatinine, the blood test for the kidneys, is 1.9. Yesterday it was 1.2, and nobody had opened the result.",
    ask: "Vote. What happens to the acyclovir?",
    consider: [
      "Her clearance, the blood that the kidneys clean in a minute, has fallen from 78 to about 29 mL. While the creatinine is still climbing, the true value is lower.",
      "Day 4 is far too early to leave the brain without a drug."
    ]
  },
  {
    id: "p-kidney", phase: 6, slide: "kidney", t: 1, title: "One tubule, nine days",
    act: { ord: ["ua-micro", "us-renal", "c-nephro", "tx-acv-12", "nur-water", "nur-io"], clock: { t: "Day 4, 10:30", k: [["Urine", "full of needles"], ["Fluids", "back since 09:20"], ["Next dose", "18:50"]] } },
    say: "This is one tubule of her kidney over nine days. The drug is the same every day. The water is not.",
    ask: "What happens in the tubule when the water is taken away?",
    consider: [
      "Her daughter noticed it: the water jug had not moved since Thursday. Linda does not ask, because she has lost the words for it.",
      "So the order reads: a glass of water every hour, into her hand."
    ],
    faq: [
      ["Where do the numbers in the figure come from?", "Her measured urine, and arithmetic for teaching. 62 to 91% of a dose leaves unchanged, with a half-life of about 3 hours at her clearance[@AcycloLabel], so up to 100 mg pass in the hour after a dose. The strength inside a tubule cannot be measured at the bedside."],
      ["What if she becomes confused again on the drug?", "When the kidneys fail, a breakdown product of acyclovir collects and reaches the spinal fluid. It was found in people with confusion on the drug[@Hellden2006]. Look at the creatinine before you blame the virus."]
    ]
  },
  {
    id: "p-swell", phase: 6, tab: "imaging", t: 1, title: "Day 7: read the new CT yourself",
    act: { ord: ["ct-head-3"], viewer: { order: "ct-head-3", series: "ct", findings: false }, report: ["ct-head-3"], clock: { t: "Day 7, 15:25", k: [["Coma score", "13, was 14"], ["Drowsy since", "13:30"], ["Pupils", "3 mm, equal"]] } },
    say: "Tuesday of the second week. Since lunch she opens her eyes only when you speak to her. Yesterday she was awake all day. The new CT is on the screen, and “Compare” puts the scan of Day 0 beside it. Look at the dark area, the midline, and the fluid spaces around the brainstem.",
    ask: "What has changed since Day 0, and where does she sleep tonight?",
    consider: [
      "The left temporal lobe is larger and darker. The septum pellucidum, the thin wall between the two ventricles, has moved 2 mm to her right. The cisterns are open.",
      "The neuro ICU, with the head up and a check every hour. Two days later she was back, without any treatment for pressure.",
      "Everyone fears herniation: a swollen part of the brain pushed through an opening, onto the brainstem. It is rare in this illness, and the first scan does not predict it[@Jouan2015]. So somebody has to look."
    ],
    faq: [
      ["Why no mannitol?", "Mannitol and strong saline draw water out of a brain that herniates: a pupil widens, and the patient can no longer be woken. She wakes to a voice, and her pupils are equal. Mannitol also drives water out through kidneys that have just recovered."]
    ]
  },
  {
    id: "p-trials", phase: 6, slide: "trials", t: 1, title: "What has been tested",
    act: { ord: ["c-nicu-d7"], clock: { t: "Day 13, 11:00", k: [["To rehabilitation", "today"], ["Names", "5 of 8"], ["Creatinine", "0.9"]] } },
    say: "Before there was a drug, seven of ten people died. Three trials changed that in nine years. Since then two more treatments have been tested on top of acyclovir. Neither helped.",
    ask: "Which two bars would you show a family?",
    consider: [
      "Acyclovir against the older drug, vidarabine: 28% against 54% died[@Whitley1986], and 19% against 50% in Sweden[@Skldenberg1984].",
      "The state at the first dose counted most. With a coma score above 10, nobody treated with acyclovir died[@Whitley1986]. Hers was 14."
    ]
  },
  {
    id: "p-again", phase: 7, tab: "exam", t: 1, title: "Day 35: examine her again",
    act: { hx: ["w5-who", "w5-days", "w5-fever"], ex: ["w5-vitals", "w5-months", "w5-name", "w5-speech", "w5-moves", "w5-field"], clock: { t: "Day 35, 14:00", k: [["Home since", "Day 28"], ["Sleep", "none since Sunday"], ["Temperature", "37.2 °C"]] } },
    say: "On Day 28 she went home with six of eight names. On Sunday she stopped sleeping. On Monday she told Emily that the man in the kitchen “is wearing David”. In the emergency department the first idea is her seizure drug, and the second is a psychosis. Her examination of Day 0 is still in the chart.",
    ask: "Which two tests do you repeat first, and what do you compare them with?",
    consider: [
      "The months backward. All twelve on Day 0, and today she stops at October. Her attention fails now, and you know that it is new because somebody wrote down the first result.",
      "The eight objects. Two on Day 0, six a week ago, four today.",
      "No fever, no drift, and the field as before. Nothing points to one new place."
    ]
  },
  {
    id: "p-q7", phase: 7, slide: "q7", t: 1, title: "Question 7: tonight",
    say: "David has taken a card out of his shirt pocket. It says: if she stops sleeping, becomes suspicious or speaks less, come the same day. The emergency physician and the psychiatrist look at you. Where does she sleep tonight, and on which drugs?",
    ask: "Vote. What do you do tonight?",
    consider: [
      "“New psychosis five weeks after encephalitis is neurological until proven otherwise.” The psychiatrist wrote that.",
      "Two illnesses can look like this: the virus again, or the immune system after it. Tonight nobody can tell them apart, and both can be treated."
    ]
  },
  {
    id: "p-week5", phase: 7, slide: "week5", t: 1, title: "Six months on one line",
    act: { ord: ["labs-w5", "mri-w5", "eeg-w5", "c-psych-w5", "lp-w5", "csf-w5", "tx-acv-w5"], clock: { t: "Day 35, 19:00", k: [["White cells", "34, were 118"], ["PCR", "sent"], ["Antibodies", "sent"]] } },
    say: "Six months of Linda on one line: what she can name, what she can keep, and what was in her spinal fluid.",
    ask: "At week 5: is the virus back, or is this something new?",
    consider: [
      "The PCR is negative, and an antibody against the NMDA receptor has appeared. That receptor is a docking site for the messenger glutamate, and memory depends on it.",
      "The treatment for it began before the result was back. In a series of adults, 85 days had passed between relapse and the antibody test (range 17 to 296)[@Armangue2015].",
      "The first illness emptied the second row for good. The second one emptied part of the first row for a while."
    ],
    faq: [
      ["Can the virus itself come back?", "Three of 26 people had a relapse one to four months after acyclovir. In 13 samples of spinal fluid taken during relapses there was no viral DNA[@Skldenberg2006]. That points to the immune system there as well."]
    ]
  },
  {
    id: "p-second", phase: 8, slide: "second", t: 1.5, title: "How it is treated, step by step",
    act: { ord: ["pcr-w5", "ae-w5", "pre-immune-w5"], clock: { t: "Day 48, 11:00", k: [["PCR", "negative, Day 37"], ["Antibody", "positive, Day 39"], ["Home", "today"]] } },
    say: "The infection is over, and the immune system has turned against her own brain. This is what the team did, in order, with the reason for each step.",
    ask: "What do you draw first, what do you give tonight, and what starts tomorrow?",
    consider: [
      "First the samples: spinal fluid and blood, before the first bottle of immunoglobulin, the pooled antibodies of many donors.",
      "Tonight acyclovir, until the PCR is negative. That was on Day 37.",
      "Tomorrow a steroid, methylprednisolone, together with immunoglobulin, for five days. The antibody result came on Day 39, and nobody waited for it.",
      "Rituximab on Day 45 and Day 59, because she was better and not well."
    ],
    faq: [
      ["May I give a steroid before the virus is excluded?", "The guideline says that it is usually held until then, and that it is now thought unlikely to harm someone who turns out to have the virus[@Granerod2026a]. The team covered both sides: acyclovir ran until the PCR was back."],
      ["And if the PCR is still positive?", "It can be. In 225 collected cases the virus was still found in 32 of 193 samples from the immune illness, and the authors saw no reason to delay immune treatment[@Cleaver2025]. Give both."],
      ["Blood or spinal fluid for the antibody?", "Both, and trust the fluid. Of 19 people tested in both, the fluid was positive in all and the blood in 11[@Armangue2018]."],
      ["How long until she is better?", "Of 472 people treated for this antibody illness from any cause, 53% improved within four weeks of the first treatment, and recovery went on for up to 18 months[@Titulaer2013]."]
    ]
  },
  {
    id: "p-clinic", phase: 8, tab: "notes", t: 0.5, title: "Month 6",
    act: { note: "n-clinic", clock: { t: "Month 6", k: [["Names", "8 of 8"], ["New words kept", "0 of 3"], ["Work", "two mornings a week"]] } },
    say: "She talks almost as she used to. Two mornings a week she reads aloud to the kindergarten, because reading aloud never left her. She does not learn the names of the new children. At the door she opens her notebook at a page in David’s handwriting: “I don’t remember it. I have it written down.”",
    ask: "What would you ask David before they leave?",
    consider: [
      "How he is. He does the pills and the stove, and he is tired.",
      "Whether the card is still in his shirt pocket. Sleepless nights, suspicion, fewer words, a seizure or a fever: come the same day.",
      "No driving: the field and the memory."
    ]
  },
  {
    id: "p-outcome", phase: 8, slide: "outcome", t: 1, title: "What you could have told him",
    say: "On the first evening you told David that nobody knows how much will come back. These are the numbers behind that sentence.",
    ask: "Of 100 people with this illness, how many manage their own lives after a year?",
    consider: [
      "About 66, among 41 people followed at the Mayo Clinic. On leaving the hospital it had been 36[@Singh2016]. Give him both.",
      "What stays is memory. What can come later is epilepsy.",
      "Age and coma are given. The day the drug starts is ours."
    ]
  },
  {
    id: "p-miss", phase: 8, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five steps that looked reasonable at the time. Every one of them was taken in this case, or nearly taken.",
    ask: "Which of these would you have taken on Tuesday?",
    consider: [
      "For many of us, the fourth. A negative PCR sounds like an answer.",
      "The fifth is the quiet one. Someone who has lost her words cannot say that she is thirsty."
    ]
  },
  {
    id: "p-cost", phase: 8, slide: "cost", t: 0.5, title: "What it cost",
    say: "The bars compare your orders today, what the team ordered in the real course, and a careful pathway.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "Never the PCR for the single virus: $35. The panel that missed it cost $417.",
      "Two days of waiting do not appear on any bill."
    ]
  },
  {
    id: "p-debrief", phase: 8, tab: "debrief", t: 0.5, title: "What you did today",
    say: "The debrief sets your orders beside the team’s and the pathway’s. It also lists the questions nobody asked, by how much they would have told you.",
    ask: "Which question will you ask first next time?",
    consider: [
      "The ones about words, smells and staring. They cost nothing, and none of them was in the first note."
    ]
  },
  {
    id: "p-take", phase: 8, slide: "take", t: 0.5, title: "Three things to keep",
    say: "Three points to take home. Say yours before you look at mine.",
    ask: "What will you do differently on the next page like this one?"
  },
  {
    id: "p-q8", phase: 8, slide: "q8", t: 1, title: "Question 8: the last patient",
    say: "One last page. A student of 24 has had a fever and a headache for two days, and the light hurts his eyes. He tells you the whole story himself, with dates. The emergency physician has tapped him: 210 cells, 85% lymphocytes, normal sugar. “Same as your librarian. Three weeks of acyclovir?”",
    ask: "Vote. And which two tests did you want before you answered?",
    consider: [
      "Months backward and eight objects. He passes both, and he remembers all three words.",
      "The fluid belongs to the same family. The brain does not: this is meningitis, an infection of its coverings. In 1,066 adults with viral meningitis the cause was an enterovirus in 39%, herpes simplex type 2 in 16% and varicella zoster in 15%[@Petersen2023].",
      "Tell him and his friends what would change your mind: a wrong word, a lost memory, a strange smell, a seizure."
    ]
  },
  {
    id: "p-quiz", phase: 8, slide: "quiz", t: 7.5, title: "Team quiz",
    say: "Fifteen questions, by show of fingers. The count of right answers runs at the top."
  }
],
slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Floor 9 East", title: "“Not making sense”",
    html: `<div class="cover-l"><p class="lede">A consult from the medical floor, worked through together.</p>
<blockquote class="pull">“59F, UTI with delirium, hospital day 3 on ceftriaxone, still confused. CT head read as normal. Family says she is ‘not making sense’. Dementia work-up? Not urgent.”<cite>Hospital Medicine, 14:05</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a woman with a dark bob and a green cardigan"></figure></div>`,
    notes: "About 42 minutes of case and teaching, then a team quiz of 7 to 8 minutes. One sequence for everything: → moves through chart and slides. The bar at the bottom compares the plan with the timer. Do not name a virus before the slide “The name came 44 hours after the drug”. Until then say “an infection of the brain”."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Examine someone who does not make sense</h4><p>Five minutes, your voice, and what is in your pockets.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Say what one test result is worth</h4><p>Before it changes what you do.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Choose what cannot wait</h4><p>With the dose, and with what can go wrong afterwards.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask her anything, examine her, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>Once you will need a neighbor and the months of the year.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>
<svg viewBox="0 0 1456 92" style="margin-top:26px;display:block;width:100%" role="img" aria-label="The hour in five parts: the bedside 12 minutes, the first three hours 7, the first night 9, Day 2 to month 6 14, team quiz 8" font-family="Arial, Helvetica, sans-serif" font-size="20">${[["The bedside", 12], ["First three hours", 7], ["The first night", 9], ["Day 2 to month 6", 14], ["Team quiz", 8]].reduce((a, q) => { const w = q[1] / 50 * 1456; a.s += `<rect x="${a.x.toFixed(1)}" y="0" width="${(w - 5).toFixed(1)}" height="12" fill="${["#0F2B4C", "#0072B2", "#3B5B7C", "#0F2B4C", "#8A99A8"][a.i++]}"/><text x="${a.x.toFixed(1)}" y="42" font-weight="700" fill="#0F2B4C">${q[0]}</text><text x="${a.x.toFixed(1)}" y="70" fill="#525C68">${q[1]} minutes</text>`; a.x += w; return a; }, { x: 0, s: "", i: 0 }).s}</svg>`,
    notes: "Thirty seconds, then into the chart. The bar shows the planned minutes of the five parts."
  },
  {
    id: "words", kicker: "Skill · words or attention", title: "Both are charted as delirious. What failed?",
    html: `<div data-anim="hsv-words"></div>`,
    notes: "Take a show of hands for each clip before the first press. Press once: the six are sorted. Press again: the faces appear, and the whole first row is one woman. The man of 78 is invented for comparison."
  },
  {
    id: "months", kicker: "Try it yourself · in pairs", title: "Say the months of the year backward",
    html: `<div data-anim="hsv-months"></div>`,
    notes: "Start and Stop time the room. Then Linda, four times faster than life; “as it was” plays the full 52 seconds. Her total is recorded, the seconds between the months are drawn. The man’s run is invented."
  },
  {
    id: "objects", kicker: "Examination · language", title: "Eight objects, and what she calls them",
    html: `<div data-anim="hsv-objects"></div>`,
    notes: "Let the room name the eight in silence first. The mistakes have names: semantic paraphasia (a related word), phonemic paraphasia (wrong sounds), neologism (an invented word), perseveration (the answer to an earlier question)."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "Same floor, same label. What is the right word for Linda?",
    html: `<div class="cols2 even"><div><table class="bt" style="font-size:25px;line-height:1.5"><colgroup><col style="width:42%"><col style="width:29%"><col></colgroup><thead><tr><th></th><th>Linda</th><th>The man of 78</th></tr></thead><tbody>
<tr><td>Months backward</td><td><b>all twelve</b></td><td>stops at October</td></tr><tr><td>Eight objects named</td><td>2</td><td><b>7</b></td></tr><tr><td>Three words after two minutes</td><td>none</td><td>one</td></tr><tr><td>Through the day</td><td><b>the same</b></td><td>comes and goes</td></tr><tr><td>The floor's screen for delirium</td><td>positive</td><td>positive</td></tr></tbody></table>
<p class="cap">Linda on Day 0 at 14:30. The man is invented for comparison.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Delirium, as five screens in a row have said<small>All five were scored from questions that need words. Her attention holds.</small></span></li>
<li class="opt"><b>B</b><span>Delirium on top of a dementia that nobody had noticed<small>Eleven days ago she closed the accounts of the book fair.</small></span></li>
<li class="opt ok"><b>C</b><span>Aphasia, with a memory that stores nothing new</span></li>
<li class="opt"><b>D</b><span>A memory disorder: she fills the gaps with stories<small>The stories would come in ordinary words. She cannot name a watch.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Words and new memories have failed, and her attention is intact. An ill body slows the whole brain. This is one place.</div>
<div class="strip c frag">A loss of words with a fever: this consult is urgent.</div></div></div>`,
    notes: "This is the turn of the case. Leave ten seconds of silence after the vote."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "One palm, one corner of the field. Where is the damage?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="rig" data-opts='{"scene":"body","person":"hsv","action":"arms","arms":{"R":"pronate","L":"hold"},"trace":false,"cap":"Arms out, palms up, eyes closed. Her right is on your left.","controls":false}'></div>
<svg viewBox="0 0 700 128" role="img" aria-label="The visual field of each eye as she sees it, the upper right quarter dark in both" font-family="Arial, Helvetica, sans-serif" font-size="20">${[70, 200].map(x => `<circle cx="${x}" cy="62" r="54" fill="#fff" stroke="#3B5B7C" stroke-width="2.2"/><path d="M${x} 62V8A54 54 0 0 1 ${x + 54} 62Z" fill="#3B5B7C"/><path d="M${x} 8V116M${x - 54} 62H${x + 54}" stroke="#8A99A8" stroke-width="1.4"/>`).join("")}<text x="282" y="44" font-weight="700" fill="#0F2B4C" font-size="22">Left eye, right eye, as she sees it</text><text x="282" y="74" fill="#525C68">Upper right: 0 of 4 fingers. Elsewhere: 4 of 4.</text></svg></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Left frontal lobe<small>Her speech would be slow and hard work. It flows.</small></span></li>
<li class="opt ok"><b>B</b><span>Left temporal lobe</span></li>
<li class="opt"><b>C</b><span>Left occipital lobe<small>It takes the whole right half of the field and leaves the words.</small></span></li>
<li class="opt"><b>D</b><span>Left parietal lobe<small>It would take the lower corner of the field.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Fluent speech with wrong words, no new memories, and the upper corner of the field on the other side.</div></div></div>`,
    notes: "The patient faces you: her right hand is on the left of the screen. The movement takes about ten seconds; let it finish before the vote."
  },
  {
    id: "lobe", spoil: 1, kicker: "Where is the lesion?", title: "Every finding has an address in the brain",
    html: `<div data-anim="hsv-lobe"></div>`,
    notes: "Six presses, one address each. The head can be turned with the mouse. The regions are painted on one healthy brain; Meyer’s loop is drawn along its known course."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "One lobe, five days, 38.8 °C. What does that?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="hsv-tempo" data-opts='{"caption":false}'></div><figcaption>How fast an illness reaches its height. Typical ranges, a teaching estimate.</figcaption></figure>
<div><ol class="mcq" data-shown-at="0">
<li class="opt"><b>A</b><span>Clots from an infected heart valve<small>Each clot strikes within a minute. Her heart is quiet.</small></span></li>
<li class="opt"><b>B</b><span>A tumor of the temporal lobe<small>Months, and no fever.</small></span></li>
<li class="opt"><b>C</b><span>An immune attack on the temporal lobe<small>Weeks, and rarely with 38.8 °C.</small></span></li>
<li class="opt ok"><b>D</b><span>An infection of the brain tissue</span></li></ol>
<div class="strip frag" data-at="2"><b>D.</b> Encephalitis: an infection has inflamed the brain tissue. It fits the days, the fever and the lobe.</div></div></div>`,
    notes: "Let the room place the five illnesses on the line first. First press: how fast each one comes, and which brings a fever. Second press: the answer. Encephalitis means inflammation of the brain tissue; meningitis, of its coverings."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · vote with your fingers", title: "A scan and a spinal tap. Which comes first?",
    html: `<div class="cols2 even"><div><table class="bt" style="font-size:26px;line-height:1.5"><colgroup><col style="width:58%"><col></colgroup><thead><tr><th>What you know at 14:45</th><th><span class="frag" data-at="1">Scan before the needle?[@Granerod2026a]</span></th></tr></thead><tbody>
<tr><td>Right palm turns in, upper right corner of the field gone</td><td><span class="frag" data-at="1"><b>Yes:</b> focal signs</span></td></tr>
<tr><td>Three smells and a stare since Friday</td><td><span class="frag" data-at="1"><b>Yes:</b> new seizures</span></td></tr>
<tr><td>Wide awake</td><td><span class="frag" data-at="1">no</span></td></tr>
<tr><td>Sharp optic discs, pulsing veins</td><td><span class="frag" data-at="1">no</span></td></tr>
<tr><td>No illness or drug that weakens her defenses</td><td><span class="frag" data-at="1">no</span></td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The tap now: Sunday’s CT was normal<small>It is two days old, and nobody who read it knew of these signs.</small></span></li>
<li class="opt ok"><b>B</b><span>The CT now, and the tap right after it</span></li>
<li class="opt"><b>C</b><span>The CT, and no tap if anything is abnormal<small>A dark area is no danger. A shift would be.</small></span></li>
<li class="opt"><b>D</b><span>MRI tonight instead of the CT, then the tap<small>A better picture, six hours later. A CT answers today’s question.</small></span></li></ol>
<div class="strip frag"><b>B.</b> A mass that pushes makes the tap dangerous, and a CT shows it in minutes.</div>
<div class="strip c frag">The treatment waits for neither.</div></div></div>`,
    notes: "Each of the five reasons in the guideline is one row. In 235 adults with suspected meningitis, those without any warning sign had a normal CT 97% of the time (Hasbun 2001). For them the scan only costs time."
  },
  {
    id: "hour", spoil: 1, kicker: "Tuesday, 14:30", title: "Put the afternoon in order",
    html: `<div data-anim="hsv-firsthour"></div>`,
    notes: "Click the six in the order the room calls out. Press 1 runs the clock. Press 3 asks what each result would have cost, had the drug waited for it. Press 4 shows the wait that did happen: 45 hours and 12 minutes from the emergency department’s door."
  },
  {
    id: "window", spoil: 1, kicker: "Skill · reading a CT", title: "Sunday’s scan and Tuesday’s, side by side",
    html: `<div data-anim="hsv-window"></div>`,
    notes: "CT of a healthy woman; the low density was added for this case, fainter on Sunday than on Tuesday. The CT numbers are measured in these pictures. A window is centre and width: 40/80 first, then 35/35. The scans themselves can be scrolled in the chart: open Tuesday’s and press Compare."
  },
  {
    id: "csf", spoil: 1, kicker: "Skill · spinal fluid", title: "Read the fluid as a pattern",
    html: `<div data-anim="hsv-csf"></div>`,
    notes: "Three typical fluids, then hers. At press 4 the room chooses the family: click the name. The dials work at any time. One dot is one cell in one microliter."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 5 · Tuesday, 19:30", title: "The panel is negative. What about the acyclovir?",
    html: `<div class="cols2 even"><div data-anim="hsv-witness" data-opts='{"caption":false}'></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Stop it: fourteen germs looked for, none found<small>The panel can miss what is there. We count how often on the next slide.</small></span></li>
<li class="opt"><b>B</b><span>Hold it, and repeat the tap tonight<small>Same evening, same fluid. Until then she would have no drug.</small></span></li>
<li class="opt ok"><b>C</b><span>Go on, until a test for one virus only is back</span></li>
<li class="opt"><b>D</b><span>Go on until the MRI, and stop if it is normal<small>An early MRI can miss it as well. Two weak noes are not a strong one.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The panel is one witness among several, and the others have not changed their story.</div></div></div>`,
    notes: "The second turn of the case. Let somebody defend option A seriously before you show the answer; the next figure settles it."
  },
  {
    id: "bayes", spoil: 1, kicker: "Skill · a negative test", title: "What one negative test is worth",
    html: `<div data-anim="hsv-bayes"></div>`,
    notes: "Ask for a number before press 1. The dial changes the starting suspicion: 50, 70 or 90 of 100. People are whole, so 14 of 24 stands for 58.6%. Press 5 is the rule for stopping."
  },
  {
    id: "limbic", spoil: 1, kicker: "Tuesday, 21:00 · MRI", title: "Her whole examination in one scan",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"mri","series":"flair","plane":"ax","world":[0,2,-22],"zoom":1.35,"height":560,"arrow":[-22,0,-22],"cap":"FLAIR, level of the temporal lobes","steps":[{"world":[0,2,-30],"arrow":[-40,16,-30],"cap":"FLAIR, a little lower"},{"world":[0,2,-4],"arrow":[-36,-4,-4],"cap":"FLAIR, level of the insula"},{"world":[0,2,-8],"arrow":[-24,25,-8],"cap":"FLAIR, undersurface of the frontal lobe"},{"plane":"cor","world":[0,-9,0],"arrow":[20,-9,-21],"cap":"FLAIR, cut from ear to ear"}]}'></div>
<div class="sep side"><h4 class="lab">Bright places, and what they do</h4><ol class="chk"><li data-cur="0"><b>Hippocampus and amygdala.</b> New memories, the burnt plastic, the smells without a name.</li><li data-cur="1"><b>Tip of the temporal lobe.</b> Names.</li><li data-cur="2"><b>Insula.</b> The brightness stops at the putamen.</li><li data-cur="3"><b>Under the frontal lobe.</b> No sign of it at the bedside.</li><li data-cur="4"><b>The other side, faintly.</b> The illness is on its way there.</li></ol>
<p class="cap">Scan of a healthy woman of her age; the illness was added for this case.</p></div></div>`,
    notes: "Her left is on the right of the screen. The room can scroll. Two tiny bleeds are visible on the susceptibility images in the chart."
  },
  {
    id: "mimics", spoil: 1, kicker: "The same corner", title: "Five illnesses that sit in the same place",
    html: `<div data-anim="hsv-mimics"></div>`,
    notes: "Five pictures of the same healthy head; all abnormalities are drawn. Press 1 answers the question about the stroke; Linda comes last."
  },
  {
    id: "talk", spoil: 1, kicker: "At the bedside · the first evening", title: "“We are treating before we are certain”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“We think there is an infection in the part of Linda’s brain that handles words and new memories. That is why the words come out wrong. It is not dementia.”</p>
<p class="frag">“We are treating it before we are certain. Waiting is more dangerous than the drug. If we are wrong, we can stop it. It can hurt the kidneys, so she gets fluids and a blood test every morning.”</p>
<p class="frag">“One test came back negative tonight. It misses this kind of infection in one of six people. A better one is on its way.”</p>
<p class="frag">“We do not know yet how much will come back. What she knew before is still there. New things may stay hard for her.”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>Where it is, and what it is not.</b></li><li><b>Why now, and at what price.</b></li><li><b>The doubt, before he reads it</b> on the patient portal.</li><li><b>What nobody knows.</b></li></ol>
<div class="strip frag">David: “Did I wait too long?” “No. You called on Friday and you came on Sunday. The signs were easy to take for something else.”</div></div></div>`,
    notes: "Ask two people to read it to each other, one as David. Two minutes. Emily asked whether a negative test means that it is not an infection; the third line is the answer she got."
  },
  {
    id: "drug", spoil: 1, kicker: "Mechanism · the drug", title: "The virus opens the gate for the drug",
    html: `<div data-anim="hsv-acyclovir"></div>`,
    notes: "The word for the enzyme is thymidine kinase, for the active form acyclovir triphosphate, for the copying enzyme DNA polymerase. Press 3 changes to the DNA."
  },

  /* ------------------------------------------------------------ phase 4: the name may appear */
  {
    id: "dx", spoil: 2, kicker: "Herpes simplex encephalitis", title: "The name came 44 hours after the drug",
    html: `<div class="cols2 even big"><div>
<div class="nb"><span class="n">01</span><div><h4>A fever, and a temporal lobe that stopped working</h4><p>Words and new memories gone, attention kept.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Lymphocytes in the fluid, sugar kept</h4><p>118 cells, ratio 0.56, red cells that stay.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>The limbic system on the MRI</h4><p>In 40 people with this illness: temporal lobe 88%, insula 70%[@Singh2016].</p></div></div>
<div class="nb frag"><span class="n">04</span><div><h4>The virus, in the spare tube</h4><p>HSV-1, 9,800 copies per mL, in the fluid the panel had called negative.</p></div></div></div>
<div class="sep"><h4 class="lab">When each piece arrived</h4><div data-anim="hsv-pieces" data-opts='{"caption":false}'></div>
<p class="cap frag">Only the first piece was there when the treatment began.</p></div></div>`,
    notes: "The guideline’s two graded recommendations are both in this picture: start at once, and never replace the test for the single virus with a panel (Granerod 2026)."
  },
  {
    id: "route", spoil: 2, kicker: "Mechanism · the road", title: "From the face to the limbic system",
    html: `<div data-anim="hsv-route"></div>`,
    notes: "The glass head can be turned. Press 1 shows both roads, press 2 what 29 autopsies found, press 3 the spread, press 4 the border at the basal ganglia. The outline below the nose is drawn; the brain is a real one."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 6 · Day 4", title: "Creatinine 1.9. What about the acyclovir?",
    html: `<div class="cols2 even"><div><div data-anim="hsv-creat" data-opts='{"caption":false}'></div></div>
<div><ol class="mcq" data-shown-at="0">
<li class="opt ok"><b>A</b><span>Give fluids, and the same dose every 12 hours</span></li>
<li class="opt"><b>B</b><span>Hold it and give fluids until the creatinine falls<small>That takes days. On Day 4 the virus is still there.</small></span></li>
<li class="opt"><b>C</b><span>Change to foscarnet, another antiviral drug<small>Harder on the kidneys, and kept for resistant virus.</small></span></li>
<li class="opt"><b>D</b><span>Give fluids, and half of each dose every 8 hours<small>The label keeps the dose and stretches the interval.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>A.</b> 100% of the dose every 12 hours at a clearance of 25 to 50 mL a minute[@AcycloLabel]. Hers was about 29.</div>
<div class="strip c frag" data-at="2">Ask why it happened. Two chances were missed.</div></div></div>`,
    notes: "From 0.7 to 1.9 is a 2.7-fold rise, stage 2 of 3 on the KDIGO scale for sudden kidney injury. She had also had two days of vancomycin. Three things failed together: the fluids were stopped, a creatinine of 1.2 was not opened, and she could not ask for water."
  },
  {
    id: "kidney", spoil: 2, kicker: "Mechanism · the kidney", title: "The same drug, a quarter of the water",
    html: `<div data-anim="hsv-acyclovir" data-opts='{"part":"kidney"}'></div>`,
    notes: "The slider lets the room set the urine of a day and see when needles form. The strength in the tubule is arithmetic for teaching: up to 100 mg of drug an hour after a dose, divided by the urine of that hour. Creatinine and urine are hers."
  },
  {
    id: "trials", spoil: 2, kicker: "The evidence", title: "One drug changed this illness. Nothing added to it has helped",
    html: `<div class="cols2 wide-l"><div><div data-anim="hsv-trials" data-opts='{"caption":false}'></div><p class="cap">Three randomized trials[@Whitley1977 @Skldenberg1984 @Whitley1986], and deaths within six months in France today[@Sauvage2024]. Lines: 95% intervals, computed from the counts.</p></div>
<div class="sep"><h4 class="lab">Tested on top of acyclovir</h4><div class="nb"><span class="n">01</span><div><h4>Three months of tablets: no gain</h4><p>No or mild impairment after a year in 85.7% with valacyclovir and 90.2% with placebo, 87 people[@Gnann2015].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Dexamethasone: no gain for memory</h4><p>71 against 69 points, difference 1.8 (95% CI −9.6 to 13.1). 94 people randomized, 81 tested[@Solomon2026].</p></div></div>
<div class="strip c frag">In 1986 nobody who started acyclovir with a coma score above 10 died[@Whitley1986]. Start while she can still talk to you.</div></div></div>`,
    notes: "1986: 0% of those with a score above 10, 25% of those with 10 or less, against 42 to 67% with vidarabine. Group sizes are not in the abstract. Dexamethasone was started a median of 7 days after admission, so early use was not tested. Vidarabine is an older antiviral drug."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · Day 35", title: "She has not slept since Sunday. What do you do tonight?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="hsv-rings" data-opts='{"caption":false}'></div><figcaption>The months of the year, backward. The card in David’s pocket says: if she stops sleeping, becomes suspicious or speaks less, come the same day.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Psychiatry tonight, with quetiapine to let her sleep<small>The psychiatrist refused, and was right. Her attention has failed.</small></span></li>
<li class="opt"><b>B</b><span>Change levetiracetam, and see her in two days<small>It can irritate. It does not take names and months away.</small></span></li>
<li class="opt ok"><b>C</b><span>Tap and scan now, and cover virus and immune system</span></li>
<li class="opt"><b>D</b><span>Acyclovir for three more weeks: the virus is back<small>One of two possibilities, and the less likely one.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Two illnesses are possible, and both can be treated. Cover both until the tests decide.</div></div></div>`,
    notes: "The team gave acyclovir that evening and steroids with immunoglobulin from the next day, before the antibody result. Quetiapine 25 mg at night, no haloperidol."
  },
  {
    id: "week5", spoil: 2, kicker: "Day 0 to month 6", title: "What she can name, and what she can keep",
    html: `<div data-anim="hsv-week5"></div>`,
    notes: "Press 1 stops at Day 35 and asks for a vote: the virus, or something new. Press 2 shows both results."
  },
  {
    id: "second", spoil: 2, kicker: "Skill · the second illness", title: "Samples first, then treat for both",
    html: `<div data-anim="hsv-second"></div>`,
    notes: "Five presses, one row each; a click on a row goes there. Doses: methylprednisolone 1 g a day for 3 to 7 days, immunoglobulin 2 g/kg over 2 to 5 days, second line after 2 to 4 weeks without a clear gain (Abboud 2021). In a survey in that paper 80% of specialists chose rituximab and 10% cyclophosphamide. Evidence after herpes encephalitis comes from collected cases, not from trials."
  },
  {
    id: "outcome", spoil: 2, kicker: "The long run", title: "Of 100 people, how many manage their own lives?",
    html: `<div class="cols2 even"><div><div data-anim="hsv-lives" data-opts='{"caption":false}'></div><p class="cap">Modified Rankin score 0 to 2, one hospital, median age 66[@Singh2016].</p>
<div class="strip frag">Linda at six months: score 2. Names eight of eight, keeps none of three words, reads to the kindergarten.</div></div>
<div class="sep"><div class="stat frag"><b>21%</b><span>later had epilepsy, of 236 people in Sweden[@Hjalmarsson2007]</span></div>
<div class="stat frag" style="margin-top:32px"><b>2 of 10</b><span>survivors with lasting memory loss went back to paid work[@Kapur1994]</span></div>
<div class="stat c frag" style="margin-top:32px"><b>&gt; 2 days</b><span>from the door to the drug: the one predictor of a poor outcome that we can change[@Raschilas2002]</span></div></div></div>`,
    notes: "Older age, coma, restricted diffusion on MRI and acyclovir after the first day went with a poor outcome at discharge. Seizures and focal signs did not (Singh 2016). In 85 people in France, 15% had died and 20% were severely disabled at six months."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt" style="font-size:31px;line-height:2.05"><colgroup><col style="width:15%"><col style="width:35%"><col></colgroup>
<thead><tr><th>When</th><th>What it looked like</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>Sunday</td><td>White cells in the urine</td><td>Read the culture. Ask what else has a fever</td></tr>
<tr><td>Sunday</td><td>“CT normal for age”</td><td>Call the radiologist, with a side and a lobe</td></tr>
<tr><td>Every shift</td><td>Delirium screen positive</td><td>Months backward, then eight objects</td></tr>
<tr class="hl"><td>Tuesday</td><td>A negative panel</td><td>The test for the one virus, and the drug goes on</td></tr>
<tr><td>Thursday</td><td>She is eating: IV fluid off</td><td>Water until the last dose. Open the creatinine first</td></tr></tbody></table>`,
    notes: "Ask which one the room has seen in the last month. White cells in the urine are common without any infection (Nicolle 2019). The panel misses about one in six (Vaugon 2022). Acyclovir forms needles in a dry kidney (US label)."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The test that named the virus costs $35",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The right test</h4><p>PCR for one virus: $35. The panel that missed it: $417.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The drug</h4><p>All 58 doses of acyclovir, 21 days: about $317.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>Eight objects, twelve months, one phone call to the radiologist.</p></div></div></div>`,
    notes: "Prices at 2026 Medicare rates. In Japan, treatment on the day of admission went with a stay 8.3 days shorter (95% CI 5.9 to 10.7), in observational data (Kutsuna 2025)."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>A fever and the wrong words: think of herpes, and test attention.</h4><p>If the months hold and the names fail, it is one place in the brain.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Acyclovir on suspicion, before the scan and the tap are done.</h4><p>10 mg/kg over an hour, every 8 hours, with water until the last dose[@AcycloLabel @Granerod2026a].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>One negative panel does not stop it.</h4><p>If she changes a month later, treat for the virus and for the immune system[@Armangue2018].</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "q8", spoil: 2, kicker: "The last patient", title: "24 years old, and he tells you the whole story himself",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:46%"><col style="width:27%"><col></colgroup><thead><tr><th></th><th>The student</th><th>Linda, Day 0</th></tr></thead><tbody>
<tr><td>White cells, per µL</td><td>210</td><td>118</td></tr><tr><td>Lymphocytes</td><td>85%</td><td>90%</td></tr><tr><td>Sugar, fluid to blood</td><td>0.62</td><td>0.56</td></tr>
<tr class="frag" data-at="1"><td>Months backward</td><td><b>all twelve</b></td><td>all twelve</td></tr><tr class="frag" data-at="1"><td>Eight objects</td><td><b>8</b></td><td>2</td></tr><tr class="frag" data-at="1"><td>Three words, two minutes later</td><td><b>3</b></td><td>0</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Yes: the same fluid, the same treatment<small>His brain works, and the drug has a price.</small></span></li>
<li class="opt ok"><b>B</b><span>No: pain relief, PCRs, and a list of reasons to come back</span></li>
<li class="opt"><b>C</b><span>Two weeks of antibiotics: he has a fever and a headache<small>Lymphocytes, and the sugar is kept. Stop when the cultures are negative.</small></span></li>
<li class="opt"><b>D</b><span>MRI and EEG first, then decide about acyclovir<small>They look for a sick brain. His passes every test at the bedside.</small></span></li></ol>
<div class="strip frag"><b>B.</b> The same fluid, a different illness: meningitis. The coverings are inflamed; the brain works.</div>
<div class="strip c frag">Two minutes at the bedside told them apart.</div></div></div>`,
    notes: "The student is invented. If a PCR finds herpes simplex type 2 in a meningitis, many clinicians give about 7 days of an antiviral drug; no randomized trial says so (survey of 223 specialists, Bodilsen 2022)."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-guide", backup: true, spoil: 2, kicker: "Backup · guideline", title: "What the European guideline of 2026 asks for",
    html: `<table class="bt tight"><colgroup><col style="width:21%"><col style="width:46%"><col></colgroup><thead><tr><th>Question</th><th>Guideline[@Granerod2026a @Granerod2026b]</th><th>Linda</th></tr></thead><tbody>
<tr><td>First dose</td><td>As soon as you suspect it, ideally within 6 hours of arrival</td><td>47 minutes after the page, 45 hours after the door</td></tr>
<tr><td>CT before the tap</td><td>With focal signs, a new seizure, low consciousness, swollen discs or a weak immune system</td><td>Two of the five</td></tr>
<tr class="hl"><td>PCR</td><td>For the single germ. A panel must not replace it</td><td>Both were sent</td></tr>
<tr><td>Stopping</td><td>Low suspicion, and all three: PCR negative more than 72 hours after the start, normal cell count, no temporal change on MRI</td><td>None of the three</td></tr>
<tr><td>Length</td><td>At least 14 days; 21 or 28 if slow, or with a weak immune system</td><td>21 days</td></tr>
<tr><td>Steroids</td><td>No recommendation for or against</td><td>None for the infection</td></tr></tbody></table>
<p class="cap">The first and the third row are graded recommendations; the rest are good practice statements. The American guideline dates from 2008[@Tunkel2008]. A PubMed search on 24 December 2026 found no newer one.</p>`
  },
  {
    id: "b-tests", backup: true, spoil: 2, kicker: "Backup · tests", title: "Which test finds the virus, and how often",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="tests"></div><p class="cap">PCR for one virus against brain biopsy[@Lakeman1995], interval computed. Quick PCR and panel for herpes simplex type 1, pooled, 95% credible intervals[@Vaugon2022]. CT and MRI in a British cohort[@Granerod2016].</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>False alarms are rare</h4><p>The panel was right in 99.8% of the people without this virus[@Vaugon2022].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The panel is good at other things</h4><p>All fourteen germs together: found in 90% (95% CI 86 to 93)[@Tansarli2020].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>The number of copies says little</h4><p>It did not predict death or disability in 43 people[@Poissy2012].</p></div></div></div></div>`
  },
  {
    id: "b-red", backup: true, spoil: 2, kicker: "Backup · red cells", title: "Blood from the needle, or blood from the brain?",
    html: `<table class="bt"><colgroup><col style="width:34%"><col style="width:17%"><col style="width:17%"><col></colgroup><thead><tr><th>Red cells per µL</th><th>Tube 1</th><th>Tube 4</th><th>What it means</th></tr></thead><tbody>
<tr><td>A needle that touched a vein</td><td>2,000</td><td>80</td><td>It clears: the blood came with the needle</td></tr>
<tr class="hl"><td>Linda</td><td>240</td><td>226</td><td>It stays: the blood was there before</td></tr></tbody></table>
<p class="cap">First row: a typical example, invented.</p>
<div class="cols2 even" style="margin-top:22px"><div class="nb"><span class="n">01</span><div><h4>It fits the scan</h4><p>Two tiny bleeds in the left temporal lobe on the MRI. This infection kills tissue, and small vessels leak.</p></div></div>
<div class="nb sep"><span class="n">02</span><div><h4>It does not explain the white cells</h4><p>About one white cell comes with every 1,000 red ones[@Kannarkat2022]. 240 red cells account for a quarter of one white cell, not for 118.</p></div></div></div>`
  },
  {
    id: "b-eeg", backup: true, spoil: 2, kicker: "Backup · EEG", title: "About one sharp wave a second, from one lobe",
    html: `<div data-anim="trace" data-opts='{"type":"eeg","pattern":"lpds","side":"L","region":"temporal","freq":0.9}'></div>
<p class="cap">In encephalitis, an EEG change on one side raises the suspicion of this virus; the periodic waves belong to the first stage[@Lai1988].</p>`,
    notes: "The trace is drawn from her report: left temporal, 0.8 to 1 a second."
  },
  {
    id: "b-delay", backup: true, spoil: 2, kicker: "Backup · delay", title: "What is known about the price of delay",
    html: `<div class="chart" data-chart="delay"></div><p class="cap">When the first dose was given. First three rows: relative risk of death within six months, 154 adults in Denmark[@Duerlund2026]. Last row: odds ratio of death in hospital against a first dose from the second day on, 6,788 admissions in Japan[@Kutsuna2025]. Different designs and outcomes: read each row alone.</p>
<div class="cols2 even" style="margin-top:14px"><p class="small">In 85 people in France, more than two days from admission to the first dose predicted death or severe disability at six months[@Raschilas2002].</p><p class="small">All of this is observational: people treated late may differ in other ways. Nobody has compared one hour with six.</p></div>`
  },
  {
    id: "b-steroids", backup: true, spoil: 2, kicker: "Backup · steroids", title: "Dexamethasone: no more harm, and no help for memory",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="steroid"></div><p class="cap">Relative risk, 95% interval, two randomized trials pooled[@Zhang2026].</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>The largest trial</h4><p>94 people, 53 British hospitals. Verbal memory after 26 weeks: 71 (SD 26) against 69 (SD 25) points[@Solomon2026].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>What it did not test</h4><p>Early use: the first dose came a median of 7 days after admission. Nor swelling that threatens life.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Harm</h4><p>Serious events in 18 people (38%) without it and 18 (40%) with it.</p></div></div></div></div>`
  },
  {
    id: "b-weight", backup: true, spoil: 2, kicker: "Backup · dose", title: "Keep the dose, stretch the interval",
    html: `<table class="bt"><colgroup><col style="width:32%"><col style="width:18%"><col style="width:20%"><col></colgroup><thead><tr><th>Creatinine clearance, mL/min</th><th>Dose</th><th>Interval</th><th>Linda</th></tr></thead><tbody>
<tr><td>above 50</td><td>100%</td><td>every 8 hours</td><td>78 on Day 0, 55 on Day 9</td></tr><tr class="hl"><td>25 to 50</td><td>100%</td><td>every 12 hours</td><td>29 on Day 4</td></tr><tr><td>10 to 25</td><td>100%</td><td>every 24 hours</td><td></td></tr><tr><td>under 10</td><td>50%</td><td>every 24 hours</td><td></td></tr></tbody></table>
<p class="cap">US label[@AcycloLabel]. While the creatinine is rising, the estimate is too high.</p>
<div class="strip frag"><b>Which weight?</b> 10 mg × 57 kg = 570 mg, on her actual weight (BMI 22.8). For people with obesity an adjusted weight is often used; the evidence is weak[@Aboelezz2024].</div>
<div class="strip frag">At least one hour, 7 mg/mL or less, never as a push[@AcycloLabel].</div>`
  },
  {
    id: "b-epilepsy", backup: true, spoil: 2, kicker: "Backup · seizures", title: "Seizures now, epilepsy later",
    html: `<div class="cols2 even"><div><div class="stat"><b>nearly half</b><span>had seizures on admission or in the hospital, 45 people[@Singh2016]</span></div>
<div class="stat frag" style="margin-top:32px"><b>21%</b><span>later had epilepsy, of 236 people in Sweden, after a median of 9.3 months[@Hjalmarsson2007]</span></div></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Treat seizures, not the fear of them</h4><p>The guideline advises against a drug for people who have had none[@Granerod2026a].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Who is at risk?</h4><p>Mainly people with seizures during the infection[@Sellner2012]. Linda had at least five.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Her plan</h4><p>Levetiracetam until the one-year visit. No driving.</p></div></div></div></div>`
  },
  {
    id: "b-nmdar", backup: true, spoil: 2, kicker: "Backup · the second illness", title: "The receptors are pulled inside, and the cell survives",
    html: `<div class="cols2 w-fig"><div data-anim="synapse" data-opts='{"type":"nmdar","day":42,"treat":14,"caption":false}'></div>
<div class="sep side"><h4 class="lab">NMDA receptor antibodies</h4><ol class="chk"><li><b>Why it can be reversed.</b> The nerve cell lives. When the antibody goes, the receptors return.</li><li><b>First line.</b> 53% of 472 people treated for this illness of any cause improved within four weeks[@Titulaer2013].</li><li><b>Second line.</b> When the first was not enough, it went with better odds of a good outcome: ratio 2.69 (95% CI 1.24 to 5.80)[@Titulaer2013].</li></ol>
<p class="cap">Drawn from the laboratory; the curve is a teaching curve. After herpes encephalitis, rituximab went with better outcomes in 225 collected cases, most of them case reports[@Cleaver2025].</p></div></div>`
  },
  {
    id: "b-second", backup: true, spoil: 2, kicker: "Backup · the second illness", title: "How often the immune system follows the virus",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="second"></div><p class="cap">Autoimmune encephalitis after herpes simplex encephalitis, in Spain[@Armangue2018] and Denmark[@Duerlund2026]. Intervals computed from the counts.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>In adults it looks like a psychosis</h4><p>Agitation, sleeplessness, false beliefs. None of 31 older patients had the twisting movements of small children[@Armangue2018].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>When</h4><p>After a median of 43 days in people older than four (middle half: 25 to 54)[@Armangue2018].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Nobody had the antibody at the start</h4><p>Not one of 51[@Armangue2018]. Keep a frozen tube from the first day to compare.</p></div></div></div></div>`
  },
  {
    id: "b-type2", backup: true, spoil: 2, kicker: "Backup · the sister virus", title: "Herpes simplex type 2 prefers the coverings",
    html: `<table class="bt"><colgroup><col style="width:30%"><col></colgroup><thead><tr><th>Question</th><th>What is known</th></tr></thead><tbody>
<tr><td>In the brain</td><td>17 of 285 adults with this encephalitis in intensive care (6%). More of them had HIV; MRI was abnormal in 86%, against 98% with type 1[@Volpe2026]</td></tr>
<tr><td>In the meninges</td><td>16% of 1,066 adults with viral meningitis, second after the enteroviruses with 39%[@Petersen2023]</td></tr>
<tr><td>How long to treat the meningitis</td><td>223 specialists give a median of 7 days (middle half: 7 to 10). No randomized trial says so[@Bodilsen2022]</td></tr></tbody></table>
<div class="strip frag">The PCR for the single virus separates the two types. Linda had type 1.</div>`
  },
  {
    id: "b-genes", backup: true, spoil: 2, kicker: "Backup · why her?", title: "Half of us carry it. Why do so few fall ill?",
    html: `<div class="cols2 even"><div><div class="stat"><b>47.8%</b><span>of people aged 14 to 49 in the United States had antibodies in 2015 and 2016[@McQuillan2018]</span></div>
<div class="stat frag" style="margin-top:32px"><b>0.36</b><span>of 100,000 adults a year get this encephalitis, in Denmark[@Duerlund2026]</span></div></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>An alarm that does not ring</h4><p>Some children with it have a defect in TLR3 or UNC-93B, sensors that start the interferon response[@Zhang2007 @Casrouge2006].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The brain’s own cells are affected</h4><p>Nerve cells grown from such children were infected more easily[@Lafaille2012].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>In an adult</h4><p>We rarely find a reason. Genetic tests belong to research (expert opinion).</p></div></div></div></div>`
  },
  {
    id: "b-causes", backup: true, spoil: 2, kicker: "Backup · other causes", title: "In more than a third nobody finds the cause",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="causes"></div><p class="cap">203 people with encephalitis in England, percent with 95% intervals[@Granerod2010]. Rarer infections (13%) are not shown.</p></div>
<div class="sep"><h4 class="lab">Let season and place choose the tests</h4><ul class="plain"><li><b>Any month:</b> herpes simplex and varicella zoster, with or without a rash</li><li><b>Mosquitoes:</b> West Nile virus, in summer and fall</li><li><b>Ticks:</b> Lyme disease and tick-borne viruses, where they live</li><li><b>A weak immune system:</b> ask an infectious disease specialist at once</li></ul>
<div class="strip frag">It is January, she has not traveled, and nobody has seen a tick. Those tests were left out.</div></div></div>`
  },
  {
    id: "b-urine", backup: true, spoil: 2, kicker: "Backup · the urine", title: "What the urine showed, and what it did not",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:48%"><col></colgroup><thead><tr><th>Sunday’s sample</th><th>Result</th></tr></thead><tbody><tr><td>White cells</td><td>14 per field (up to 5)</td></tr><tr><td>Skin cells</td><td>9 per field: the sample is contaminated</td></tr><tr><td>Nitrite</td><td>negative</td></tr><tr class="hl"><td>Culture, Tuesday 09:20</td><td>three or more organisms, probable contamination</td></tr><tr><td>Burning, urgency, flank pain</td><td>none</td></tr></tbody></table></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Bacteria without symptoms</h4><p>The American guideline advises against antibiotics in healthy women, in older women and men, and in people with diabetes or a catheter[@Nicolle2019].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>And in a confused older person?</h4><p>A trial of antibiotics for delirium with white cells in the urine has begun. It has no result yet, and it leaves out people with a fever[@Fralick2026].</p></div></div></div></div>`
  }
],

quiz: [
  { q: "Which finding speaks most against delirium in a confused patient?", a: ["A fever", "White cells in the urine", "Months of the year backward, all twelve", "A sodium of 130"], c: 2, why: "Delirium is a failure of attention. Reaching September told older patients without delirium from those with it, sensitivity 0.90 and specificity 0.89[@Hasemann2019]." },
  { q: "“Seven o’clock”, for a pain of seven out of ten. What has failed?", a: ["The words: aphasia", "The tongue: dysarthria", "The attention: delirium", "The memory: amnesia"], c: 0, why: "She understood the question and answered it. The number came out as a clock time." },
  { q: "Fluent speech with wrong words, the upper right corner of both fields gone, nothing new remembered. Where?", a: ["Left frontal lobe", "Right temporal lobe", "Left occipital lobe", "Left temporal lobe"], c: 3, why: "Words, new memories and the fibers for the upper field meet in the temporal lobe. Those fibers pass 24 to 28 mm behind its tip[@Barton2005]." },
  { q: "You suspect an infection of the brain. What is the first treatment step?", a: ["MRI, then decide", "Acyclovir, then CT and tap", "Wait for the PCR", "Repeat the CT tomorrow"], c: 1, why: "Start as soon as you suspect it, ideally within six hours of arrival[@Granerod2026a]. The drug can be stopped; lost hours cannot be given back." },
  { q: "When does a CT have to come before the spinal tap?", a: ["Always", "Only above the age of 70", "With focal signs, a new seizure, low consciousness, swollen discs or a weak immune system", "Never, if the neck is stiff"], c: 2, why: "Without any warning sign, the CT was normal in 97% of adults with suspected meningitis[@Hasbun2001]." },
  { q: "118 white cells, 90% lymphocytes, sugar 61 with 108 in the blood. Which family?", a: ["Bacteria", "A virus, or the immune system", "Tuberculosis", "Normal"], c: 1, why: "Lymphocytes, and more than half the sugar of the blood. A low ratio would point to bacteria, a fungus or tumor cells in the meninges[@Deisenhammer2006]." },
  { q: "Red cells in the spinal fluid: 240 in the first tube, 226 in the last. What does that mean?", a: ["The needle hit a vein", "The tubes were mixed up", "The white cells must be halved", "The blood was there before the needle"], c: 3, why: "Blood from the needle clears from tube to tube. The correction is tiny: about one white cell for 1,000 red ones[@Kannarkat2022]." },
  { q: "The rapid panel is negative, and the temporal lobe is dark on the CT. What now?", a: ["Go on, and send a PCR for the one virus", "Stop acyclovir", "Change to valacyclovir tablets", "Start dexamethasone"], c: 0, why: "The panel finds herpes simplex type 1 in 84.3% (72.3 to 93.0)[@Vaugon2022]. The guideline advises against using it in place of the single test[@Granerod2026b]." },
  { q: "On the MRI the insula is bright, and the putamen beside it is not. What does that speak against?", a: ["Herpes simplex encephalitis", "An infarct of the middle cerebral artery", "An immune encephalitis", "Hidden seizures"], c: 1, why: "A blocked middle cerebral artery takes both. This virus follows the limbic system and usually stops at the basal ganglia." },
  { q: "What does the enzyme of the virus do to acyclovir?", a: ["It breaks the drug down", "It pumps the drug out of the cell", "It adds the first phosphate, so that the drug can become active", "It carries the drug to the kidney"], c: 2, why: "Healthy cells hardly do this step. Infected cells hold 40 to 100 times as much of the active drug[@Elion1982]." },
  { q: "57 kg, BMI 22.8, normal kidneys. Which dose of acyclovir?", a: ["400 mg every 8 hours", "570 mg every 8 hours, over an hour", "570 mg once a day", "800 mg by mouth, five times a day"], c: 1, why: "10 mg/kg on her actual weight, each dose over at least an hour, with fluids[@AcycloLabel]." },
  { q: "Day 4: creatinine up from 0.7 to 1.9, needles in the urine. What do you change?", a: ["Stop all antiviral drugs", "Change to foscarnet", "Half of each dose, every 8 hours", "The same dose every 12 hours, and fluids"], c: 3, why: "At a clearance of 25 to 50 mL a minute the label keeps the dose and stretches the interval[@AcycloLabel]. All 29 injured kidneys in a Danish series recovered[@Richelsen2018]." },
  { q: "Dexamethasone added to acyclovir, in a trial that randomized 94 people:", a: ["improved verbal memory", "doubled the number of deaths", "made no difference to verbal memory", "prevented epilepsy"], c: 2, why: "In the 81 people tested after 26 weeks: 71 against 69 points, adjusted difference 1.8 (95% CI −9.6 to 13.1). It was started late, a median of 7 days after admission[@Solomon2026]." },
  { q: "Five weeks later: no sleep, suspicion, fewer words, no fever, PCR negative. What is most likely?", a: ["An immune encephalitis after the infection", "A resistant virus", "The start of a dementia", "A primary psychosis"], c: 0, why: "It followed in 14 of 51 people in Spain[@Armangue2018] and 9 of 154 in Denmark[@Duerlund2026]. Immune treatment helped 7 of 7 adults and teenagers[@Armangue2015]." },
  { q: "Week 5: the fluid has been sent, and the antibody result will take four days. When does the immune treatment start?", a: ["When the antibody is positive", "The next day, with acyclovir until the PCR is back", "After three more weeks of acyclovir", "When she has a seizure"], c: 1, why: "Waiting for the antibody costs days, and early treatment goes with a better recovery[@Titulaer2013 @Abboud2021]. Acyclovir covers the virus until the PCR has ruled it out. Draw the blood before the first bottle of immunoglobulin." }
],

glossary: [
  ["4AT", "A short screen for delirium: alertness, four questions, months backward, sudden change. Four points or more mean possible delirium."],
  ["Acyclovir", "A drug that stops certain viruses from copying their DNA. Given into a vein for an infection of the brain."],
  ["Amnesia", "Loss of memory. In this case mostly for anything new."],
  ["Ampicillin", "An antibiotic that covers Listeria, a germ of older people, pregnant women and weak immune systems."],
  ["Amygdala", "A small gray nucleus at the front of the hippocampus. It takes part in smell and fear."],
  ["Antibody", "A protein of the immune system that grips one particular target."],
  ["Aphasia", "Loss of language through damage to the brain: finding words, understanding, repeating, reading or writing."],
  ["Aura", "The first seconds of a seizure that the person feels, for example a smell or the sense of having been there before."],
  ["Autoimmune encephalitis", "An inflammation of the brain caused by the person’s own immune system."],
  ["Basal ganglia", "Gray nuclei deep in the brain, among them putamen and caudate. They help to steer movement."],
  ["CAM", "Confusion Assessment Method, a delirium screen. It needs a sudden start and poor attention, plus one of two further signs."],
  ["Ceftriaxone", "An antibiotic. 1 g a day treats a urinary infection; a meningitis needs 2 g every 12 hours."],
  ["Cisterns", "The fluid spaces around the brainstem. Open cisterns mean that nothing is being squeezed."],
  ["Compression sleeves", "Sleeves that squeeze the legs in turn. They prevent clots without a drug."],
  ["Creatinine", "A waste product in the blood. It rises when the kidneys fail, a day or more after the injury."],
  ["Credible interval", "The range in which the true value lies with a stated probability, here 95%."],
  ["CSF", "Cerebrospinal fluid, the clear fluid around the brain and the spinal cord."],
  ["CT window", "The range of grays that the screen spends on the tissue. A narrow window makes small differences visible."],
  ["Delirium", "A sudden confusion in an ill person. Its core is a failure of attention, and it comes and goes."],
  ["Encephalitis", "Inflammation of the brain tissue itself."],
  ["Enoxaparin and heparin", "Drugs that prevent clots. They pause before a needle goes near the spinal cord."],
  ["FLAIR", "An MRI picture on which fluid is black and most sick tissue is bright."],
  ["Fluent speech", "Speech at a normal pace and melody. The words can still be wrong."],
  ["Focal sign", "A sign that points to one place in the nervous system, such as a drift of one arm."],
  ["Foscarnet", "A second antiviral drug for resistant viruses. Hard on the kidneys and on calcium."],
  ["Glasgow Coma Scale", "Eyes, words and movement, from 3 to 15. A person with aphasia loses points for words while wide awake."],
  ["Gyrus", "A fold of the cortex. Several are called gyri."],
  ["Haloperidol", "A calming drug against agitation and false beliefs. It can stiffen the body and make a seizure more likely."],
  ["Herniation", "A swollen part of the brain is pushed through an opening and presses on the brainstem. An emergency."],
  ["Hippocampus", "A rolled strip of cortex on the inner side of the temporal lobe. It turns events into memories."],
  ["Hounsfield unit", "The measure of density on a CT. Water is 0, healthy cortex about 40, fresh blood 60 to 80, bone several hundred and more."],
  ["Immunoglobulin (IVIG)", "Pooled antibodies from many blood donors, given into a vein."],
  ["Insula", "A part of the cortex hidden behind the temporal lobe."],
  ["KDIGO stage", "The international scale for sudden kidney injury, from 1 to 3, by the rise of the creatinine and the fall of the urine."],
  ["Levetiracetam", "A drug against seizures. The kidneys clear it, so the dose follows the creatinine."],
  ["LGI1", "A protein at the synapse. Antibodies against it cause an immune inflammation of the limbic system."],
  ["Limbic system", "A ring of connected areas for memory, smell and feeling: hippocampus, amygdala, insula, cingulate cortex."],
  ["Lymphocytes", "White blood cells with one round nucleus. They answer viruses and take part in immune diseases."],
  ["Mannitol", "A sugar given into a vein that draws water out of the brain and into the urine."],
  ["Meningitis", "Inflammation of the coverings of the brain. Thinking and language can stay normal."],
  ["Methylprednisolone", "A strong steroid, given into a vein against an attack of the immune system."],
  ["Meyer’s loop", "Visual fibers that bend forward through the temporal lobe. They carry the upper quarter of the opposite field."],
  ["Modified Rankin scale", "Disability from 0 (none) to 6 (dead). Up to 2, people look after their own affairs."],
  ["MRC scale", "Muscle strength from 0 (nothing) to 5 (full)."],
  ["Multiplex panel", "One cartridge that looks for the genes of many germs at once, here fourteen."],
  ["Neutrophils", "White blood cells with a nucleus in lobes. They answer bacteria."],
  ["Paraphasia", "A wrong word in aphasia: a related word, wrong sounds, or an invented word."],
  ["PCR", "A test that copies genes until they can be measured. It finds traces of a germ."],
  ["Periodic discharges", "Sharp waves on the EEG that come back at a steady rate. On one side they mark a fresh injury there."],
  ["Plasma exchange", "A machine takes the liquid part of the blood out, with its antibodies, and replaces it."],
  ["Pronator drift", "With both arms held out, one palm slowly turns inward. A sign of mild weakness from the brain."],
  ["Quetiapine", "A drug against agitation and false beliefs that also makes sleepy."],
  ["Rituximab", "An antibody drug that removes B cells, from which the antibody makers grow."],
  ["Sensitivity", "Of all people who have the illness, the share in whom the test is positive."],
  ["Septum pellucidum", "The thin wall between the two large ventricles. It marks the midline on a scan."],
  ["Single-target PCR", "A PCR that looks for one germ only. It takes longer and misses less."],
  ["Specificity", "Of all people without the illness, the share in whom the test is negative."],
  ["Temporal lobe", "The part of the brain behind the temple. On the left it holds words; on its inner side it makes memories."],
  ["Uncus", "The hook at the front and inner end of the temporal lobe. Smells arrive there."],
  ["Vancomycin", "An antibiotic for bacteria that resist others. It burdens the kidneys."]
],

faq: [
  ["Why treat before the scan and the spinal tap?", "Because the drug is cheap and can be stopped, and delay goes with worse outcomes. Among 154 adults in Denmark, a first dose more than six hours after the tap went with more deaths (relative risk 1.85, 95% CI 1.01 to 3.45); counted from the door, the difference was not clear (1.15, 0.39 to 3.41)[@Duerlund2026]. The guideline does not make the drug wait for either test[@Granerod2026a]."],
  ["Is one hour better than six?", "Nobody has shown it. The guideline says as soon as possible, ideally within six hours of arrival[@Granerod2026a]. This case aims at the first hour because waiting gains nothing."],
  ["Does acyclovir spoil the PCR?", "Not within hours. After two weeks of treatment the virus could still be found in 4 of 19 people[@Lakeman1995]."],
  ["The panel is negative. When may I stop?", "When the suspicion is low or another diagnosis is confirmed, and all three are true: a negative PCR on fluid taken more than 72 hours after the first symptom, a normal cell count, and no change in the temporal lobe on MRI. If the suspicion stays high, go on, and repeat the tap and the scan[@Granerod2026a]."],
  ["How early can the right test be wrong?", "In the first three days the virus can be missed. Repeat the tap after about 48 hours if the suspicion stays[@Granerod2026a @Weil2002]."],
  ["What if the MRI is normal?", "It showed something in about 80% of people in a British cohort[@Granerod2016]. Go on treating, wait for the PCR, and repeat the scan after a day or two (expert opinion)."],
  ["Which weight do I use for the dose?", "The actual weight, unless the person has obesity. Then many use an adjusted weight; a review of the published work found no agreement[@Aboelezz2024]."],
  ["How do I protect the kidneys?", "Fluids before the first dose and until the last one, each dose over at least an hour, never as a push[@AcycloLabel]. A creatinine every morning, read before the next dose. Stop vancomycin as soon as the cultures allow it."],
  ["How long does the treatment last?", "At least 14 days; 21 or 28 when the recovery is slow or the immune system is weak[@Granerod2026a]. In European intensive care units the median was 21 days[@Volpe2026]."],
  ["Do tablets help afterwards?", "No. After 90 days of valacyclovir, 85.7% had no or mild impairment at one year, against 90.2% with placebo[@Gnann2015]."],
  ["Should steroids be added?", "Not as a routine. Two randomized trials together showed no difference in poor outcome (relative risk 1.00, 95% CI 0.68 to 1.47)[@Zhang2026]. The guideline recommends neither for nor against[@Granerod2026b]."],
  ["Can two days of ceftriaxone hide a bacterial meningitis?", "They can make the sugar and the protein look better, as measured in children; the cells stay[@Nigrovic2008]. So the antibiotics go on until the cultures have been negative for 48 hours."],
  ["Who has epilepsy afterwards?", "21% of 236 people in Sweden, after a median of 9.3 months[@Hjalmarsson2007]. Seizures during the infection are the main risk[@Sellner2012]."],
  ["What predicts a bad outcome?", "Older age, coma, restricted diffusion on the MRI, and a first dose after the first day[@Singh2016]. Only the last one is ours to change."],
  ["Does a brain biopsy still have a place?", "Only when everything else has failed to give an answer[@Granerod2026a]. In the days when it was the test, 45% of 432 people biopsied for this suspicion had the illness, 9% had another treatable one, and 33% left without a diagnosis[@Whitley1989]."],
  ["Who should interpret?", "A professional, in person or by video. Relatives repair the sentences, and the broken sentences are the finding. Professional interpreters improve communication and outcomes[@Karliner2007]."]
],

credits: [
  "<b>Five coronal scans, “Five illnesses in the same corner”.</b> One healthy volunteer, FLAIR and T1: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. All five abnormalities were <b>drawn for teaching</b>; none is a scan of a patient.",
  "<b>Figures of this case.</b> Drawn by code for this presentation. The three-dimensional brain is one healthy reference head (OpenNeuro ds000221, CC0), its gyri labeled with SynthSeg 2.0. Portrait and faces are illustrations; Linda Cheng does not exist. Intervals around counts were calculated for this case (Wilson)."
]
});
