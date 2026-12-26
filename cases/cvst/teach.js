/* The teaching path of the case "A seizure twelve days after the birth": path, slides, quiz, glossary, questions.
   Numbers of the patient: dossiers/cvst.facts.md. Published numbers: dossiers/cvst.md, with [@Key] beside them. Figures: work/cvst/FIGURES.md. */
CASEPACK({ id: "cvst",

pathIntro: "One sequence through her chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. It is ten to five in the morning, and obstetrics has paged."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 04:50", k: [["Seizure", "03:20"], ["Luca", "12 days old"]] } },
    say: "Sofia Marchetti is 31 and a pastry chef. Luca, her first baby, is twelve days old and sleeps in her room. Obstetrics has done a lot right: oxygen, magnesium, a CT within the hour, a call to you. And their story holds together. Eclampsia is a seizure in pregnancy or in the weeks after it, in an illness with high blood pressure, and a high pressure can break a vessel. Enoxaparin, the drug they stopped, is a heparin given under the skin; she had one small dose to prevent clots. The panel on the right is yours. Write down what you think of, and rank it.",
    ask: "What would have to be true for their story to be right?",
    consider: [
      "The pressure would have to be high enough to break a vessel. It was 144/90 last night and 148/92 a few minutes after the convulsion.",
      "The seizure would have to begin everywhere at once. The page says nothing about its first second.",
      "The bleed would have to lie where high pressure bleeds: deep in the brain.",
      "She was readmitted last night. The page does not say what for."
    ],
    faq: [
      ["Can eclampsia come twelve days after a birth?", "Yes. It is described up to six weeks after a birth. Among 152 women readmitted with preeclampsia after a birth 14.5% had eclampsia, and more than 90% of these within seven days of going home[@AlSafi2011]. Sofia has been home for ten."],
      ["Is 148/92 too low for eclampsia?", "No. In a British survey 38% of women with eclampsia had high pressure and protein in the urine in the week before the first seizure, so 62% did not[@Knight2007]. A mild pressure does not exclude it."]
    ]
  },
  {
    id: "p-ct1", phase: 1, tab: "imaging", t: 1, title: "The 04:10 scan: look before you read",
    act: { viewer: { order: "ct-head", findings: false }, clock: { t: "Day 0, 04:10", k: [["Asked", "“bleed?”"], ["Phoned", "04:22"]] } },
    say: "The report opens with the next press. Take one minute for the scan itself. Scroll from the base of the skull to the top. Her right side is on the left of the picture. “Find it yourself” checks your click.",
    ask: "Where does the blood lie, and what surrounds it?",
    consider: [
      "Right frontal and parietal lobes, high up and beside the midline: 4.5 × 3.5 × 3.0 cm, about 24 mL.",
      "Bleeds from high blood pressure usually lie deep: basal ganglia, thalamus, brainstem, cerebellum.",
      "The dark rim is water in the tissue, called edema. With it the lesion measures 5.8 cm, which is a lot for a bleed less than an hour old.",
      "The report names the blood, the edema and the shift, and gives a cause. You will read this scan again."
    ],
    faq: [["How do you get milliliters from a CT?", "Length times width times height in centimeters, divided by two: 4.5 × 3.5 × 3.0 / 2 is 23.6 mL. The formula treats the bleed as an ellipsoid."]]
  },
  {
    id: "p-seizure", phase: 1, tab: "history", t: 1, title: "History: the first second of the seizure",
    act: { hx: ["hx-sz-witness", "hx-sz-self", "hx-sz-length", "hx-sz-before", "hx-weak"] },
    say: "The nurse came for the last half minute and saw a convulsion. Marco saw all of it from the first second, with Luca on the changing table. He told the nurse, and she wrote it down. It did not reach the page.",
    ask: "Which part of her moved first, and what does that tell you?",
    consider: [
      "The left foot, alone, for twenty seconds, while she was awake and talking. Then the leg, the arm, and the head to the left.",
      "A seizure that begins in one foot begins in one place in the brain. Look for what sits there.",
      "That place was in trouble before tonight. The foot buzzed twice, and the left slipper keeps falling off.",
      "Weakness after a seizure can last for hours. Weakness from the day before cannot be blamed on it."
    ]
  },
  {
    id: "p-headache", phase: 1, tab: "history", t: 1, title: "History: what the page left out",
    act: { hx: ["hx-why", "hx-epidural", "hx-ha-first", "hx-patch", "hx-ha-calls", "hx-anes", "hx-ha-sudden"] },
    say: "She came in with a headache, and it has a history. At the first try of the epidural clear fluid came back: the needle had gone through the dura, the sac that holds the spinal fluid. She was told that a headache might follow, and it did. An anesthesiologist closed the hole with a blood patch, 20 mL of her own blood injected beside it. Three days later she called the anesthesia line.",
    ask: "The phone note reads: “Recurrent positional headache, patch wearing off.” Which question is missing?",
    consider: [
      "“Positional” has two directions: better lying down, or worse. The form had one box for both.",
      "The idea was fair. After a first patch a severe headache came back in 31% of 81 women[@Banks2001].",
      "The advice was to lie flat, to drink and to take coffee.",
      "It was never sudden. A thunderclap would make you think of a burst aneurysm, or of arteries in spasm."
    ],
    faq: [
      ["How often does a headache follow such a puncture?", "In one Irish maternity hospital 68% of the women with a recognized puncture had it[@Abela2020]."],
      ["Does a blood patch work?", "Better than waiting. In the trials fewer women still had the headache (odds ratio 0.18, 95% CI 0.04 to 0.76), but these trials are very small[@Boonmak2010]."]
    ]
  },
  {
    id: "p-diary", phase: 1, slide: "diary", t: 1.5, title: "Her diary: one headache or two?",
    say: "Sofia writes everything down; it is a kitchen habit. Her phone has one line for each day, with one number for sitting and one for lying down. The gray line is her worst pain of the day, and that is all the phone line heard. Tonight is Day 0, so the birth was Day −12.",
    ask: "One headache, or two? If two, on which day does the second one start?",
    consider: [
      "Two. The lines cross on Day −6. Before it, sitting up hurts. After it, lying flat hurts.",
      "The second one brings company: a whoosh in both ears, gray sight on standing, double vision, vomiting on waking.",
      "The date does not decide. On Day −6 four illnesses can begin, and the last bar has no name yet. Write your guess on paper."
    ]
  },
  {
    id: "p-flat", phase: 1, slide: "flat", t: 1.75, title: "Sit up, lie down: what the pressure does",
    say: "Try it on yourself first. Let one hand hang for twenty seconds, then lift it above your head, and watch the veins on its back. Something similar happens inside the skull when a person sits up. The two beds show Sofia on Day −9 and at ten past midnight, when the night nurse lowered the bed so that she could sleep.",
    ask: "Predict her pain each time, before the bed moves.",
    consider: [
      "Day −9: she sits up, and the pain goes from 1 to 7. Too little fluid is left, the brain sinks, and its lining is pulled.",
      "Ten past midnight: the bed goes down, and the pain goes from 5 to 8. The pressure is too high, and lying flat adds to it.",
      "“Lie flat” was the right advice for the first headache."
    ],
    faq: [
      ["What is the normal pressure in the head?", "About 9 mm Hg lying flat (SD 3.8) and −2 mm Hg standing (SD 4.2), in nine people with a pressure sensor who were as close to healthy as such a study can get[@Petersen2016]."],
      ["Were her pressures measured?", "No. Her two curves are drawn to explain the idea. Only the healthy curve passes through measured values."]
    ]
  },
  {
    id: "p-bed", phase: 1, tab: "exam", t: 0.5, title: "The story is enough: nobody lays her flat",
    act: { hx: ["hx-nurse", "hx-ha-same", "hx-ha-flat", "hx-gray", "hx-double"], ex: ["ex-bp", "ex-bed"], clock: { t: "Day 0, 05:15", k: [["Pain", "5 up, 8 flat"], ["BP", "146/90, no drug"]] } },
    say: "You could lower her bed now and watch the number climb. Leave it up. The night nurse has seen it at ten past midnight, and the answer was in the house all night. Sofia has a bleed and a shift on her CT, and she drifts off in the pauses. Lying flat adds to a pressure that is already too high, so she lies flat for a scan and for nothing else. The rest in one line: a cough is “a hammer from the inside”, she vomited twice before breakfast, no fever, sugar 104.",
    ask: "Who knew it before you asked, and why did it not reach the page?",
    consider: [
      "Sofia knew. “Nobody asked me that,” she says. On the phone she had said: “My headache is back.”",
      "The night nurse knew, and wrote it down: “flat is worse”. The doctors’ notes do not quote the nursing record. Read it before you walk in.",
      "When may you try it at a bedside? When the story stays unclear, the patient is wide awake, and a scan has shown no bleed, no mass and no shift. Ten degrees, one minute, up again at the first rise."
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: the patch at ten o’clock",
    say: "Anesthesia has her on the list for a second blood patch at ten. They are on the phone and want to know whether it stands.",
    ask: "Vote. What do you tell them?",
    consider: [
      "B. A patch closes a hole and adds volume. Her pressure is already too high.",
      "Make this call yourself. Nobody knows the first headache better than they do."
    ],
    faq: [["Is a lumbar puncture dangerous here?", "Not before you know what the lesion is: there are 24 mL of blood and a shift above the needle. In a large registry of the illness she turns out to have, the outcome was similar with and without one (dead or dependent at six months 13.4% and 14.4%). The authors exclude large lesions with a risk of herniation[@Canhao2013]."]]
  },
  {
    id: "p-eyes", phase: 1, tab: "exam", t: 0.5, title: "Examination: the eyes",
    act: { ex: ["ey-fundus-r", "ey-fundus-l", "ey-acuity", "ey-pupils", "ey-blindspot", "em-versions", "em-double"] },
    say: "Dim the light, let her look at the door handle, and take the direct ophthalmoscope. Then let her follow your finger to both sides. The left eye stops halfway on its way out, the right one a little short. The sixth nerve turns each eye outward. Color, fields and lids are normal.",
    ask: "What do the two discs and the two weak eye muscles have in common?",
    consider: [
      "They are on both sides. Keep that for the next vote.",
      "The weak sixth nerves explain the two televisions: images side by side, only across the room.",
      "Both discs are swollen, with small bleeds at the edge. Her sight is 20/25 in each eye."
    ]
  },
  {
    id: "p-disc", phase: 1, slide: "disc", t: 1.5, title: "How swollen is this disc?",
    say: "The optic nerve runs inside a sleeve of the same fluid that surrounds the brain. When the pressure rises, the end of the nerve swells where you can see it, at the disc. Grading it takes two looks: first the edge, then the vessels.",
    ask: "Which grade is her right disc?",
    consider: [
      "Grade 3: haze all the way round, and two vessels vanish as they cross the edge.",
      "A disc does not reach grade 3 in two hours. The pressure was up long before the seizure, so the seizure is not its cause.",
      "Swollen discs with good sight are typical of pressure. Acuity is the last thing to fail.",
      "Together with the bleed they settle the bed for tonight: head up at 30 degrees or more, flat for the scanner only."
    ],
    faq: [["How reliable is the grading?", "From photographs its specificity was 88 to 96% and its sensitivity 93 to 100%[@Frisen1982]. At the bedside, take a picture if you can, so that the next person can compare."]]
  },
  {
    id: "p-blind", phase: 1, slide: "blind", t: 0.75, title: "Try it: find your own blind spot",
    say: "This is for everyone, with one eye covered. It works from any seat, near or far, because the dot passes through the right place at every distance. The disc has no receptors for light, so everybody has a hole in the sight of each eye.",
    ask: "Cover your left eye and keep the right one on the cross. When is the dot gone, and when is it back?",
    consider: [
      "You had never noticed the hole, because the other eye covers it. Sofia has not noticed hers, and hers is twice as wide.",
      "For the same reason nobody reports a visual field that shrinks. It has to be measured."
    ]
  },
  {
    id: "p-weak", phase: 1, tab: "exam", t: 0.5, title: "Examination: strength and feeling",
    act: { ex: ["mo-power", "mo-legraise", "cn-face", "rf-plantar", "se-position", "se-extinction", "ms-gcs"] },
    say: "Test the strength muscle by muscle and write the numbers down. You will test the left ankle once more before she leaves the room. The rest in one line: language, touch and neck are normal, the reflexes are brisk on the left only, no clonus, no swelling, calves soft.",
    ask: "Which is weaker, her left arm or her left leg? And her face?",
    consider: [
      "The leg: hip 3, ankle 3, knee 4 minus. The arm is 4 throughout. The face is strong, also when Marco makes her laugh.",
      "Weakness left behind by a seizure fades while the patient wakes up. So a second look at this ankle is worth more than the first.",
      "Touched on both hands at once, she misses the left one 7 times out of 10. This is called extinction."
    ],
    faq: [["Could the leg be weak from the birth itself?", "A nerve can be pressed during a long labor: 56 of 6,048 women had a new nerve injury in a leg[@Wong2003]. That takes the reflex away. Hers is brisk, and the toe goes up."]]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: one bleed, four signs",
    say: "You have seen where the blood lies: at the top on the right, beside the midline. Watch both arms for ten seconds, then one leg after the other. Then hold each of her four signs against that one place.",
    ask: "Vote. Which sign does the bleed not explain?",
    consider: [
      "D. When the pressure in the head rises, both sixth nerves fail, wherever the lesion lies. This is called a false localizing sign.",
      "So she has two problems, a place and a pressure. You need one cause for both."
    ]
  },
  {
    id: "p-march", phase: 1, slide: "march", t: 1.25, title: "Where the left foot lives",
    say: "The strip of cortex that moves the body is a map. The seizure walked along that map while Marco watched. Two hours later the weakness draws it a second time.",
    ask: "Where in her brain did it begin? Click on the place.",
    consider: [
      "On the inner wall of the right half, beside the midline.",
      "The usual stroke, in the middle cerebral artery, weakens the face and the arm more than the leg. Hers is the other way round."
    ]
  },
  {
    id: "p-respect", phase: 1, slide: "respect", t: 0.75, title: "Does this bleed respect an artery?",
    say: "A blocked artery starves its own field and stops at the border, like a power cut that ends at the end of the street. Here are four lesions on four slices of one head. Compare them with the scan you scrolled through: high up on the right, beside the midline.",
    ask: "Which of the four could one blocked artery make?",
    consider: [
      "a and c fill one field and stop at its border.",
      "b and d cross the border. Her bleed lies like b.",
      "A bleed that ignores the arteries needs another explanation: high pressure, a tumor, a weak vessel, or something wrong with the way out."
    ]
  },
  {
    id: "p-labs", phase: 1, tab: "results", t: 0.5, title: "What the laboratory has already said",
    act: { clock: { t: "Day 0, 05:20", k: [["BP", "142/86"], ["Magnesium", "2.1 mmol/L"]] } },
    say: "Obstetrics sent blood at ten to four, and all of it is back. The panel was chosen for one question: is this eclampsia, or its cousin with falling platelets and a failing liver?",
    ask: "Which common causes of a seizure can you cross off, and which number will you need again?",
    consider: [
      "Low sugar and low sodium are off the list: glucose 112, sodium 138.",
      "Magnesium is in the range that prevents seizures (1.8 to 3.0 mmol/L), and her knee reflexes are still there[@Lu2000].",
      "Hematocrit 30%. Keep this one. It will help you read a scan.",
      "Platelets, liver and kidneys are normal. What that is worth is the next question."
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: eclampsia, for and against",
    say: "Be fair to the first idea. The obstetrician says: “I cannot let go of eclampsia yet.” Four facts are on the table, and people use all four against it.",
    ask: "Vote. Which fact speaks loudest against eclampsia?",
    consider: [
      "C. Discs need days to swell like this. A blood pressure high enough to swell them leaves marks in the retina, narrow arteries and cotton-wool spots. Hers is clean.",
      "The convulsion alone could still be eclampsia. Magnesium runs until a scan gives another reason, and then the two services stop it together."
    ],
    faq: [["Does a normal uric acid speak against it?", "No. In women who already have preeclampsia it shifts the odds of eclampsia a little (likelihood ratio 2.1 when high, 0.38 when not)[@Thangaratinam2006]. It does not make or exclude the diagnosis."]]
  },
  {
    id: "p-q4", phase: 1, slide: "q4", t: 1, title: "Question 4: one slot in the scanner",
    say: "The CT next door is free in twenty-five minutes. The next MRI slot is at eleven. Whatever you order, you have to tell the technologist what to look at.",
    ask: "Vote. What do you order?",
    consider: [
      "B. One injection, scanned twice: first the arteries, then the veins.",
      "The price is the same with or without the second pass, $377 at Medicare rates.",
      "Put the examination in the order: headache worse lying flat, swollen discs, left leg weaker than the arm. The radiologist reads what you ask."
    ]
  },
  {
    id: "p-orders", phase: 1, tab: "orders", t: 0.75, title: "Sign the first orders",
    act: { ocat: "set:s-pph", clock: { t: "Day 0, 05:25", k: [["Scanner free", "05:50"]] } },
    say: "Six order sets fit a night like this one. “Pend the whole set” puts one on the right, with its price at the 2026 Medicare rate. Nothing counts until you sign.",
    ask: "Pend the sets, compare the prices, and sign what she needs in the next half hour.",
    consider: [
      "“Headache or seizure after a birth”: 16 orders, about $980. It holds the scan, the blood that must be drawn before treatment, and the three phone calls.",
      "“Stroke in the young, complete work-up”: 33 orders, about $9,800. The right pictures are in it somewhere, and so is a lumbar puncture.",
      "“Hemorrhage on a blood thinner” would give protamine, the antidote to heparin, then platelets, and tranexamic acid, which keeps clots from dissolving. She had one small dose, eight hours ago. There is next to nothing to reverse.",
      "D-dimer is in none of them on purpose: this breakdown product of clots is raised in every woman after a birth[@Epiney2005]."
    ]
  },
  {
    id: "p-drain", phase: 2, slide: "drain", t: 1, title: "While the contrast runs: how blood leaves the head",
    act: { ord: ["c-ob", "c-anes", "c-nsgy", "c-nicu", "tx-lev", "tx-mivf", "nur-hob30", "nur-seizure", "nur-fall", "acl", "b2gp1", "fvl"], hold: { until: "p-scan", ids: ["ctv"] }, hx: ["hx-clots", "hx-drink", "hx-pill", "hx-feeding"], ex: ["sc-recheck"], clock: { t: "Day 0, 05:52", k: [["Contrast", "running"], ["Left ankle", "still 3 of 5"]] } },
    say: "The calls are made, and the drip for the seizure is ordered. At 05:35 you tested her left ankle once more. She was wider awake, and it was still 3 of 5, so the seizure alone does not explain it. Before you read a picture of veins you need their map, and it is short. Follow every channel to its end. A closed vein leaves no mark on the scan, so you have to notice what is missing.",
    ask: "One of the two side channels is often smaller. Which one, and why does that matter tonight?",
    consider: [
      "The left one. In 105 healthy people the left transverse sinus was small in 39% and missing in 20%, the right one small in 6% and missing in 4%[@Alper2004].",
      "So a missing left side is often normal. A missing right side deserves a second look.",
      "The bone helps. A sinus that was small from birth lies in a small groove.",
      "Use the wait for one call. Her mother says: aunt Paola had a clot in the whole left leg at 40, and nobody found out why."
    ]
  },
  {
    id: "p-scan", phase: 2, tab: "imaging", t: 1.5, title: "05:58: read it at the scanner",
    act: { release: ["ctv"], viewer: { order: "ctv", findings: false }, clock: { t: "Day 0, 05:58", k: [["Contrast in", "05:50"], ["Report", "not yet"]] } },
    say: "The obstetrician has walked down with you. Nobody has reported these images yet. Start at the forehead and follow the large channel along the midline to the back of the head, then out to both sides.",
    ask: "Where does the contrast stop? “Find it yourself” checks your click, and the report opens with the next press.",
    consider: [
      "The front third of the channel along the midline is bright. The back two thirds are dark inside, with bright walls.",
      "On the right the side channel does not fill. On the left it does.",
      "The groove for the right channel is as wide as the left one, so it was not small from birth.",
      "The arteries are normal: no aneurysm, no tangle of vessels, no narrowing."
    ],
    faq: [["How good is this test?", "In 19 patients it found every clot and raised no false alarm[@Linn2007]. Expect a little less in daily practice. A narrow sinus and a granulation, a small bulge of the lining into the sinus, are the usual false alarms[@Zedde2025]."]]
  },
  {
    id: "p-dx", phase: 2, slide: "dx", t: 1, title: "What is missing",
    say: "These are her own vessels, seen from behind, above and from her right. The first picture shows what the contrast reached. Move the line across, and the second one shows what should have been there.",
    ask: "What do you call this? Then sort her findings: which come from the pressure, and which from the place?",
    consider: [
      "Cerebral venous thrombosis: a clot in the veins that drain the brain. The fifth bar of her diary has its name.",
      "Pressure: headache, discs, sixth nerves, whoosh. Place: foot, leg, arm.",
      "The first headache was a leak, and a leak helps a clot. When fluid runs out, the veins widen to fill the room, and the blood in them slows down. Four more reasons come when her tests are back."
    ],
    faq: [
      ["Did the needle cause the clot?", "It raised the odds. Among 4,808 women with a headache after a dural puncture 1 in 320 had a clot in the brain’s veins or a bleed under the dura. Among women without that headache it was 1 in 6,250 (adjusted odds ratio 19.0, 95% CI 11.2 to 32.1)[@Guglielminotti2019]. This is an association in the records of a million births."],
      ["How often does the diagnosis come late?", "The median was 4 days after the first symptom (interquartile range 1 to 10), and 23% waited more than 10. Delay went with a headache without other signs (adjusted odds ratio 2.36, 95% CI 1.50 to 3.73) and with swollen discs (2.00, 1.03 to 3.89)[@Bakradze2023]."],
      ["Is there a score?", "Yes: seizure 4 points, known clotting disorder 4, the pill 2, more than six days of symptoms 2, worst headache ever 1, focal deficit 1. Counted from her first headache, Sofia has 7. With 6 to 12 points 92.5% had the illness[@Heldner2020]."]
    ]
  },
  {
    id: "p-first", phase: 2, slide: "first", t: 1.25, title: "The 04:10 scan, read again",
    act: { ord: ["c-nrad"], clock: { t: "Day 0, 06:10", k: [["04:10 scan", "again"], ["Hematocrit", "30%"]] } },
    say: "You phone the neuroradiologist with the examination in the first sentence: both discs swollen, left leg weaker than the arm. The scan of 04:10 comes up again. Same pictures, two hours later, a different question.",
    ask: "What else is bright on that first scan, and should not be?",
    consider: [
      "A white triangle at the back, just inside the skull: the superior sagittal sinus, full of clot. It measures 72 units, an open sinus of hers 46.",
      "Her hematocrit is 30%. Thin blood should look darker.",
      "The place would have told you where to look: beside the midline the sagittal sinus, in the temporal lobe the transverse sinus, in the thalamus the deep veins[@Arnoux2017].",
      "A normal plain CT does not exclude this illness: pooled sensitivity 0.79, specificity 0.90, 27 studies[@SaposnikMS2024]."
    ]
  },
  {
    id: "p-decide", phase: 2, tab: "dispo", t: 1.5, title: "06:15: the blood thinner",
    act: { rp: "engine", clock: { t: "Day 0, 06:15", k: [["Bleed", "24 mL"], ["INR", "1.0"]] } },
    say: "Obstetrics stopped her enoxaparin at 04:25 because of the blood on the scan. Now you have a clot and a bleed in the same head. Neurosurgery, the neuro ICU and obstetrics are on one call and wait for a sentence from you. The panel beside it has counted your findings all night, and it opens now.",
    ask: "What do you do about the blood thinner in the next half hour? Choose, then give your reason in one sentence.",
    consider: [
      "“Nothing for now” watches the bleed and leaves its cause in place. The preventive dose is a compromise that treats neither.",
      "A catheter first: the only randomized trial showed no benefit[@Coutinho2020].",
      "The team chose the full dose: enoxaparin 70 mg under the skin at 06:25, then every twelve hours. The next slides are the reason and the evidence."
    ]
  },
  {
    id: "p-why", phase: 2, slide: "why", t: 1.75, title: "Why the leak needs a blood thinner",
    act: { dispo: "treat", ord: ["c-nir", "capacity"] },
    say: "It sounds wrong, and everybody in the room feels it. So go back to the plumbing. Follow one patch of her cortex, the one that moves the foot, through the last six days.",
    ask: "Two questions wait on the way. What leaves the small vessels first? And what lowers the pressure: reverse, wait, or heparin?",
    consider: [
      "Water leaves first, then red cells. The bleed is the end of a line that starts with the clot.",
      "Reversal feeds the clot. Waiting leaves the pressure where it is.",
      "Heparin does not dissolve anything. It stops the clot from growing, and the body does the rest."
    ],
    faq: [["Does this tissue die, as in an arterial stroke?", "Often it does not. Of 12 lesions with restricted diffusion, the sign of dying tissue on MRI, 66% disappeared completely, mostly where the vein reopened early[@AguiarDeSousa2020]."]]
  },
  {
    id: "p-evidence", phase: 2, slide: "evidence", t: 1.5, title: "Forty people with a bleed",
    say: "A mechanism can be beautiful and wrong, so count. In 1991 one group looked back at its patients who had already bled into the brain. Some received heparin after the bleed, some did not.",
    ask: "How many of 27 died with heparin, and how many of 13 without it? Set the two sliders.",
    consider: [
      "4 of 27, and 9 of 13. Nobody drew lots, so the sickest may have gone without.",
      "The two trials that did draw lots point the same way. Pooled, the relative risk of death was 0.33 (95% CI 0.08 to 1.21) in 79 people[@Coutinho2011].",
      "The first trial concluded that a bleed is no reason against heparin[@Einhaupl1991], and the European guideline recommends it in the acute phase[@Ferro2017]. When you say so, say also how small the basis is."
    ],
    faq: [
      ["Enoxaparin or a heparin drip?", "The European guideline prefers low-molecular-weight heparin[@Ferro2017]. In a trial of 66 people six died, all of them on the drip (P = 0.01)[@Misra2012]. Take the drip, without a bolus, when you expect an operation, because it can be switched off."],
      ["Will the bleed grow on heparin?", "It can grow with and without it. Of 174 people with this clot 35% had bled on arrival, and a bleed grew in 7%. Anticoagulants were not associated with growth (P = 0.62)[@Shakibajahromi2019]."]
    ]
  },
  {
    id: "p-talk", phase: 2, slide: "talk", t: 1.25, title: "06:18: the talk",
    say: "Seven minutes before the injection, and five after it. Marco has Luca on his arm. Sit down, so that he can sit down too. One person speaks.",
    ask: "Say the first line aloud, as you would to them. What would you add, and what would you leave out?",
    consider: [
      "Marco asks the right question. Tell him so before you answer it.",
      "Say what you do not know: the studies are small, and the bleed can still grow.",
      "Let them say it back. Sofia’s version is better than ours.",
      "She decides herself: she can explain the problem, the choices and the risk. Write that down. Marco is her health care proxy."
    ]
  },
  {
    id: "p-seq", phase: 2, slide: "mri", t: 1, title: "Five pictures, five questions",
    act: { ord: ["tx-enox", "nur-neuro-q1h", "nur-bp-goal", "nur-bf", "tx-apap", "mri-brain-wwo", "mrv-w", "eeg", "oph", "c-pharm", "c-lact"], stop: ["st-mag"], report: [], clock: { t: "Day 0, 12:30", k: [["Enoxaparin 70 mg", "next at 18:25"], ["BP", "128/78, no drug"]] } },
    say: "Half past twelve, neuro ICU. Magnesium has been off since seven, she fed Luca at ten, and nobody has seen another seizure. The MRI slot came at eleven. It does not change the treatment. It answers what was still open, one question for each kind of picture. The slices scroll with the mouse.",
    ask: "The fourth picture gives the age of the clot. Compare it with her diary. What do they have in common?",
    consider: [
      "Clot is gray on this kind of picture for about five days and then turns bright[@Isensee1994]. Hers is bright. The second headache was six days old.",
      "In one series 46 of 47 women with eclampsia had swelling at the back of both hemispheres[@Brewer2013]. She has none, and nothing hides behind the blood.",
      "Dark on the diffusion map is not always the end of the tissue here. In a small series 66% of 12 such lesions disappeared[@AguiarDeSousa2020]."
    ]
  },
  {
    id: "p-day1", phase: 3, tab: "exam", t: 1, title: "17:43: the phone rings",
    act: { hx: ["n3-nurse", "n3-marco"], ex: ["n3-gcs", "n3-power", "n3-pupils", "n3-breath", "n3-bp", "n3-glu"], clock: { t: "Day 1, 18:00", k: [["GCS", "15 → 13"], ["Injection due", "18:25"]] } },
    say: "The next day, a day and a half after the first injection. “Bed 4. She is hard to keep awake, and the headache is nine. Can you come?” At six you stand at her bed. The Glasgow Coma Scale scores eyes, speech and movement, 15 at best. Hers was 15 at half past three. On the table lies the next syringe, due in twenty-five minutes, and Marco asks: “Did the injections do this?”",
    ask: "What do you examine in the first two minutes, and what does each finding take off your list?",
    consider: [
      "Eyes open to voice, wrong month, follows commands: 13. Left arm and leg are weaker than at noon.",
      "Pupils equal and brisk: nothing presses on the brainstem yet.",
      "14 breaths and strong cough: not the picture of an opioid alone. Sugar 108.",
      "What is left, you cannot see from the bedside: more blood, more clot, water in the ventricles, a silent seizure."
    ]
  },
  {
    id: "p-q5", phase: 3, slide: "q5", t: 1, title: "Question 5: 18:05, what first?",
    say: "Twenty minutes until the injection is due. The nurse has the syringe in her hand, the ICU doctor has the phone, and both look at you.",
    ask: "Vote. What do you do first?",
    consider: [
      "A. Two points down was the line that everybody wrote down on Day 0. The scanner needs twenty minutes, and an injection every twelve hours can wait that long.",
      "Put the veins in the order again. More blood and more clot look the same from the bedside, and they call for opposite things."
    ]
  },
  {
    id: "p-grow", phase: 3, tab: "imaging", t: 0.75, title: "18:20: the scan of this evening",
    act: { ord: ["ct-head-d1", "ctv-d1"], viewer: { order: "ct-head-d1", findings: false, plane: "ax", world: [20.1, -20.8, 42] }, clock: { t: "Day 1, 18:20", k: [["GCS", "13"], ["Injection", "waits"]] } },
    say: "Read it yourself first, as you did the other two. “Compare” puts the scan of Day 0 beside it; there the bleed measured 4.5 × 3.5 × 3.0 cm. The report opens with the next press, and the veins stand below it.",
    ask: "Is the bleed larger? And has the clot moved on while she was treated?",
    consider: [
      "24 mL then, 29 mL now: 5 mL or 21% more in 38 hours. The shift went from 3 to 4 mm, and the cisterns are open.",
      "The same veins are closed as on Day 0. The deep ones are open.",
      "Two items of your list are still open: the blood is on its way to the laboratory, and the EEG is being set up."
    ]
  },
  {
    id: "p-q6", phase: 3, slide: "q6", t: 1, title: "Question 6: 19:50, does she get the injection?",
    act: { ord: ["na-serial", "eeg-d1"], report: [], clock: { t: "Day 1, 19:50", k: [["Bleed", "24 → 29 mL"], ["Clot", "has not spread"]] } },
    say: "Neurology, neurosurgery and the neuro ICU stand at her bed with Marco. The syringe is an hour and a half late. The EEG at seven showed more slowing on the right and no seizure. Move the line to compare the two scans, and read what else happened to her that afternoon.",
    ask: "Vote. What happens to the blood thinner tonight?",
    consider: [
      "C. They gave it at 20:00.",
      "Two things pushed the same way that afternoon, and both can be put right: fifty minutes flat, and an opioid. The sodium went from 138 to 135. That is still normal and explains nothing by itself; it should not go further.",
      "Marco’s question deserves the honest answer: one scan cannot tell. Such bleeds grow in some people with the drug and in some without it."
    ]
  },
  {
    id: "p-change", phase: 3, slide: "change", t: 0.5, title: "What would change the plan",
    say: "Before they leave the bed, the three services write down what would make them change course. It takes ten minutes, and the night nurse gets the list.",
    ask: "Read only the left column. What would you do for each line?",
    consider: [
      "The operating room: a shift above 5 mm, closing cisterns (the fluid spaces around the brainstem), a new pupil.",
      "The angiography suite: a clot that spreads on full treatment, above all into the deep veins.",
      "Neither was needed. By two in the morning she was at 15 again and asked for the baby."
    ],
    faq: [["How sure is the benefit of the operation?", "There is no randomized trial. In DECOMPRESS2 118 people had surgery, most within a day of the diagnosis, and more than half were in coma before it. After a year 34% had died and 36% were independent; four in five survivors thought it had been worthwhile[@Aaron2024]."]]
  },
  {
    id: "p-morning", phase: 4, tab: "history", t: 0.5, title: "Day 2: she is awake",
    act: { ord: ["ct-head-d2", "c-pt"], hx: ["n4-mem", "n4-feed", "n4-inj"], ex: ["n4-gcs", "n4-power"], report: [], clock: { t: "Day 2, 11:30", k: [["GCS", "15"], ["CT", "unchanged"]] } },
    say: "At two in the morning she opened her eyes and asked for the baby. The scan of 08:30 has not changed. Tonight something has to follow the injections, for about six months, and the choice depends on her more than on the clot.",
    ask: "What do you have to know from her before you choose?",
    consider: [
      "That she feeds Luca and means to go on. What she takes, he drinks.",
      "That she could give herself injections, and what she thinks of months of them.",
      "The rest stands in the chart: creatinine 0.6, 70 kg, a bleed that holds still."
    ]
  },
  {
    id: "p-q7", phase: 4, slide: "q7", t: 1, title: "Question 7: a drug for a mother who feeds",
    say: "“What I take, he drinks, so ask me first.” She will need a blood thinner for months, and Luca lives on her milk alone.",
    ask: "Vote. Which drug for the next six months?",
    consider: [
      "D. Warfarin has been measured in milk and in nursed infants, and it was not found.",
      "Six months, because the trigger was the birth, and the birth is over. The usual range is 3 to 12 months[@Saposnik2024]."
    ],
    faq: [
      ["Are the newer tablets worse for this illness?", "In trials and cohorts they did about as well as warfarin, but breastfeeding women were excluded from the largest cohort[@vandeMunckhof2025], and the American statement advises against them while breastfeeding[@SaposnikMS2024]. The backup slide has the numbers."],
      ["Would a positive antiphospholipid test change this?", "Yes. It goes with more new clots (adjusted hazard ratio 3.85, 95% CI 1.97 to 7.50)[@Shu2022], and it speaks for warfarin and a longer course. Hers were negative twice, thirteen weeks apart."]
    ]
  },
  {
    id: "p-milk", phase: 4, slide: "milk", t: 0.5, title: "What reaches the child",
    act: { ord: ["tx-warfarin", "c-heme-2", "prots"], clock: { t: "Day 2, 12:30", k: [["Warfarin", "tonight, 18:00"], ["INR", "1.0, goal 2 to 3"]] } },
    say: "For every drug you give a nursing mother there is one number to look up: the share of her dose, by weight, that the child drinks. Ten percent is the usual limit.",
    ask: "Two drugs on this list cross the line. One is given all the same. Which, and why?",
    consider: [
      "Levetiracetam: 13.8% (SD 3.1) in fully breastfed infants[@Dinavitser2022]. Their blood levels stay at about a tenth of the mother’s, and feeding is encouraged[@Tomson2022].",
      "Apixaban crosses it too, and there are better choices."
    ]
  },
  {
    id: "p-switch", phase: 5, tab: "results", t: 0.5, title: "Days 2 to 7: two drugs at once",
    act: { rsel: "heme", ord: ["inr-daily", "ferritin", "tx-iron", "vf", "nur-discharge", "nur-driving"], clock: { t: "Day 9, 09:00", k: [["INR", "2.5"], ["Last enoxaparin", "Day 7, 08:00"]] } },
    say: "She took her first warfarin tablet on the evening of Day 2. Warfarin blocks the making of clotting factors and needs days to work, so the injections run alongside. The INR measures its effect, and it was taken every morning. She has walked with a frame since Day 5.",
    ask: "Which two conditions had to be met before the injections could stop?",
    consider: [
      "Five days of both drugs, and an INR of 2.0 or more on two days in a row: 2.1 on Day 6, 2.3 on Day 7.",
      "One good value is not enough. The INR rises before the clotting has really changed.",
      "Warfarin waited for a stable scan. Nobody starts it beside a bleed that has just grown."
    ]
  },
  {
    id: "p-weeks", phase: 5, slide: "weeks", t: 0.75, title: "How long the risk lasts",
    say: "Why now, and for how long? This study counted clots in 1.7 million women after a birth, and once more in the same women, in the same weeks one year later. The gray bars are that second year.",
    ask: "How tall is the first blue bar? Drag it, then check.",
    consider: [
      "10.8 times the usual in the first six weeks (95% CI 7.8 to 15.1), 2.2 times until week 12, and no clear difference after that[@Kamel2014].",
      "In absolute numbers: about one woman in 4,100.",
      "Three decisions come out of this one picture: how long she is treated, heparin after the next birth, and no estrogen."
    ]
  },
  {
    id: "p-whyher", phase: 5, slide: "whyher", t: 1, title: "Why Sofia?",
    act: { clock: { t: "Day 9, 10:00", k: [["Gene test", "factor V Leiden, one copy"], ["Going home", "at eleven"]] } },
    say: "Marco asks it while she packs: “Millions of women have babies. Why her?” You can give him an answer now, because the last test is back: one copy of factor V Leiden, an inherited change in a clotting factor. The number for the birth you know. Four rows are still empty.",
    ask: "Which of the other four raises the odds most, and which one has no number at all?",
    consider: [
      "The needle. After a headache from a dural puncture the odds were 19 times higher (95% CI 11.2 to 32.1). Even so 319 of 320 such women had neither a clot nor a bleed under the dura[@Guglielminotti2019].",
      "Anemia: 3.6 times in women (2.1 to 6.0)[@Coutinho2015]. The gene: 2.7 times (2.2 to 3.4)[@Li2018]; about one person in twenty in the comparison groups carried it.",
      "Drinking too little: nobody has measured what it adds. Of 553 women with this illness around a birth 23% were dry[@Khan2023].",
      "Do not multiply them. They come from different studies, and they overlap. Tell her that nothing she did caused it."
    ]
  },
  {
    id: "p-q8", phase: 5, slide: "q8", t: 1, title: "Question 8: the letter from Day −10",
    say: "The discharge letter after the birth is still in her bag. Nobody has crossed the sentence out. At the same time she must not become pregnant on warfarin, because it harms an unborn child.",
    ask: "Vote. What do you write instead?",
    consider: [
      "C. In the pooled studies a coil with a progestin did not raise the risk of clots.",
      "The coil also makes periods lighter, and on warfarin they are heavier.",
      "Strike the old sentence out, and phone whoever will see her at six weeks."
    ]
  },
  {
    id: "p-clinic", phase: 5, tab: "notes", t: 0.5, title: "Six months later",
    act: { note: "n-m6", ord: ["mri-m3", "apl-m3", "tx-lngiud", "eeg-m6", "lupus-m7", "tx-enox-next"], report: [], clock: { t: "Month 6", k: [["Warfarin", "stops today"], ["Left ankle", "5−"]] } },
    say: "She runs down the corridor. She carries Luca down four flights of stairs on her left arm, which is what she had asked for on the first night. For the nurse who wrote “flat is worse” she has brought a panettone.",
    ask: "Which two sentences belong on the first page of her record for the rest of her life?",
    consider: [
      "No estrogen, neither for contraception nor later for the menopause, without asking hematology.",
      "In every pregnancy enoxaparin once a day, from the positive test until six weeks after the birth.",
      "And one sentence belongs off it. “Protein S deficiency” came from a test in the wrong week: protein S is low after every birth[@Comp1986]."
    ]
  },
  {
    id: "p-outcome", phase: 5, slide: "outcome", t: 0.5, title: "What you could have promised",
    say: "“And the leg?” she asked at 06:18, and you said: better within days, not all of it promised. These are the numbers behind that answer.",
    ask: "Of 100 people with this illness, how many end up without symptoms, or with small ones?",
    consider: [
      "79 of 100 in the largest registry, after a median of 16 months. About 8 had died[@Ferro2004].",
      "Well on a scale is not the same as back at work. Warn people about the tiredness."
    ]
  },
  {
    id: "p-q9", phase: 5, slide: "q9", t: 1, title: "Question 9: the next page",
    say: "It is Tuesday, and the page comes from the emergency department. A woman of 28 has had a headache for two weeks. She takes a combined pill. Her examination is normal, except for the discs, and so is her CT.",
    ask: "Vote. What has to happen before anyone writes “idiopathic”?",
    consider: [
      "A. Look at the veins. High pressure is a finding, and it has a cause until the veins have been seen.",
      "The normal CT does not help: it was normal in 27 of 50 people with a clot and raised pressure alone[@Biousse1999]."
    ]
  },
  {
    id: "p-miss", phase: 5, slide: "miss", t: 0.5, opt: true, title: "Do not miss",
    say: "Five steps, all taken by careful people in this story or in others like it.",
    ask: "Which of these would you have taken tonight?",
    consider: ["The fourth is the one that would have hurt her most."]
  },
  {
    id: "p-cost", phase: 5, slide: "cost", t: 0.5, title: "What it cost",
    say: "The team, your session, and the pathway a careful team would aim for.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "Never the scan of the veins, and never the second reading of the first CT.",
      "The clotting panel of Day 1 cost money and produced one false label."
    ]
  },
  {
    id: "p-debrief", phase: 5, tab: "debrief", t: 0.5, opt: true, title: "What you did tonight",
    say: "Your own session is on the left, the team and the pathway beside it. Below are the questions and maneuvers nobody used, sorted by how much they would have told you.",
    ask: "Which one will you ask first next time?",
    consider: ["Most of the strong ones are free: which way does the headache hurt, which limb moved first, what do the discs look like?"]
  },
  {
    id: "p-take", phase: 5, slide: "take", t: 0.5, title: "Three things to keep",
    say: "Before you look: write down one sentence you will use on your next night.",
    ask: "What will you ask the next woman who calls with a headache after a birth?",
    consider: ["“Is it better or worse when you lie down?”"]
  },
  {
    id: "p-quiz", phase: 5, slide: "quiz", t: 7, title: "Team quiz",
    say: "Fifteen questions, half a minute each. Vote with your fingers, then the answer. Some of them go beyond this case."
  }
]
});

CASEPACK({ id: "cvst",

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Labor and Delivery", title: "A seizure twelve days after the birth",
    html: `<div class="cover-l"><p class="lede">One night on Labor and Delivery, worked through together.</p>
<blockquote class="pull">“31F, 12 days postpartum, readmitted last night with BP 144/90, now an eclamptic seizure. Magnesium running. CT: right-sided brain bleed, radiology says hypertensive. We stopped her enoxaparin. Neurosurgery or neurology?”<cite>Obstetrics, 04:50</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a woman with brown hair tied up"></figure></div>`,
    notes: "About 43 minutes of case and teaching, then a team quiz of 7 minutes. One sequence for everything: → moves through chart and slides. The bar at the bottom compares the plan with the timer. Do not name the illness before the slide after the second scan, and do not say “vein” before Question 4. The page does not mention the headache: let the room find it."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Hear what a page leaves out</h4><p>The first second of a seizure, and the week before it.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Read a scan before its report</h4><p>Where does it lie, what surrounds it, and does the explanation fit?</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Decide when two dangers pull in opposite directions</h4><p>And say it so that a tired family can say it back.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask her anything, examine her, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "diary", kicker: "History · her phone", title: "One headache, or two?",
    html: `<div data-anim="cvst-diary" data-opts='{"to":5,"early":true}'></div>`,
    notes: "Let the room pick a day before the second press. Step 5 shows what else belongs to the second headache, step 6 the usual windows of five causes. The fifth stays without a name until the second scan. All days are case days: tonight is Day 0. Windows of the five causes[@ICHD2018 @Cagino2023 @AlSafi2011 @Kumar2021 @Srinivasan1983 @SaposnikMS2024]."
  },
  {
    id: "flat", kicker: "Position and pressure", title: "Sit up, lie down: the same bed, twice",
    html: `<div data-anim="cvst-tilt" data-opts='{"early":true}'></div>`,
    notes: "Two predictions: after step 1 (she sits up on Day −9) and after step 3 (the night nurse lowers the bed at 00:10). On the last step the slider moves both beds, and “Cough” shows why a cough is “a hammer from the inside”. Twenty seconds for the hands first. The pressures come from measurements in healthy people[@Petersen2016 @Holmlund2017]."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "A second blood patch is booked for 10:00. Does it stand?",
    html: `<div class="cols2 even"><div><h4 class="lab">What the anesthesiologist knows</h4><table class="bt"><colgroup><col style="width:24%"><col></colgroup><tbody>
<tr><td>Day −13</td><td>Epidural. The needle went through the dura once</td></tr><tr><td>Day −9</td><td>Headache: 7 sitting up, 1 lying flat</td></tr><tr><td>Day −8</td><td>Blood patch, 20 mL. No pain after half an hour</td></tr><tr><td>Day −5</td><td>On the phone: “My headache is back”</td></tr><tr><td>Day −1</td><td>21:00, enoxaparin 40 mg</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>It stands. Many women need a second one<small>A severe headache came back in 31% after a first patch[@Banks2001]. Theirs hurt upright. Hers hurts lying flat.</small></span></li>
<li class="opt ok"><b>B</b><span>Cancel it, and find out what keeps the pressure up</span></li>
<li class="opt"><b>C</b><span>Lumbar puncture instead: measure the pressure, take fluid off<small>Not with 24 mL of blood and 3 mm of shift above the needle.</small></span></li>
<li class="opt"><b>D</b><span>Postpone it to tomorrow, because of the enoxaparin<small>Twelve hours after the small dose are enough[@Leffert2018], and at ten they have passed. The drug is not the reason.</small></span></li></ol>
<div class="strip frag"><b>B.</b> A patch closes a hole and adds volume. Her pressure is already too high.</div></div></div>`,
    notes: "The booking was a fair plan yesterday: nobody had asked in which direction the headache was positional."
  },
  {
    id: "disc", kicker: "Skill · reading a disc", title: "How swollen is this disc?",
    html: `<div data-anim="cvst-disc" data-opts='{"to":4}'></div>`,
    notes: "Step 3 shows the whole scale; click a grade to see it large. Step 4 is hers: the room votes with zero to five fingers. The drawing follows the modified Frisén scale[@Frisen1982 @Scott2010]."
  },
  {
    id: "blind", kicker: "Try it yourself · one eye", title: "Find the place where your own eye is blind",
    html: `<div data-anim="cvst-blind"></div>`,
    notes: "The second press starts the dot; it takes 17 seconds. Hands go up at different moments, first in the front rows. “Again” repeats the run. Alone at a laptop, use the buttons “Gone” and “Back”, and the spot is drawn from your own marks. In 11,449 visual fields the spot lay 14.3 degrees outward and 2.1 degrees below the point of fixation[@Wang2017]. Why it grows when the disc swells[@Corbett1988]."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "One bleed, at the top on the right. Which sign does it not explain?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="rig" data-opts='{"scene":"body","person":"cvst","side":"L","actions":[{"action":"arms","label":"Arms out","arms":{"R":"hold","L":"pronate"},"palms":"up"},{"action":"legs","label":"One leg, then the other","legs":{"R":"hold","L":"falls"}}],"auto":true,"w":760}'></div></figure>
<div><ol class="mcq" data-shown-at="2">
<li class="opt"><b>A</b><span>The left leg is weaker than the arm<small>The leg has its place at the top, beside the midline. There lies the blood.</small></span></li>
<li class="opt"><b>B</b><span>The face is strong<small>The face lies far down on the outer side, out of its reach.</small></span></li>
<li class="opt"><b>C</b><span>Touched on both hands, she misses the left one<small>The bleed reaches back into the parietal lobe, which does the noticing.</small></span></li>
<li class="opt ok"><b>D</b><span>Neither eye turns out fully</span></li></ol>
<div class="strip frag"><b>D.</b> Both sixth nerves fail when the pressure rises, wherever the lesion lies. She has two problems: a place and a pressure.</div></div></div>`,
    notes: "First press: the legs. Second press: the answer. Power on the MRC scale from 0 to 5: hip and ankle 3, arm 4, face normal."
  },
  {
    id: "march", kicker: "Where is the lesion?", title: "A seizure that climbs in the order of a map",
    html: `<div data-anim="cvst-march"></div>`,
    notes: "Click on the cut before the second press; the caption answers the click. On the last step “The usual stroke” shows the opposite pattern. The map of the strip comes from stimulation during surgery[@Roux2020]."
  },
  {
    id: "respect", kicker: "The bleed again", title: "Does this bleed respect an artery?",
    html: `<div data-anim="cvst-territory" data-opts='{"early":true,"to":2}'></div>`,
    notes: "Vote on each slice before the map comes down. The shares under the slices are measured on this head."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "Which of these speaks loudest against eclampsia?",
    html: `<div class="cols2 even"><div><table class="bt tight"><colgroup><col style="width:44%"><col></colgroup><thead><tr><th>Looked for</th><th>Found</th></tr></thead><tbody>
<tr><td>Blood pressure</td><td>148/92, then 146/90 without a drug</td></tr><tr><td>Platelets, AST, creatinine</td><td>412, 22, 0.6: all normal</td></tr><tr><td>Protein ratio in the urine</td><td>0.18 (below 0.30)</td></tr><tr><td>Ankle clonus, edema</td><td>none</td></tr><tr><td>Optic discs</td><td>grade 3 on both sides</td></tr><tr><td>Arteries of the retina</td><td>normal width, no cotton-wool spots</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The birth was twelve days ago<small>Late eclampsia is described up to six weeks[@AlSafi2011].</small></span></li>
<li class="opt"><b>B</b><span>The pressure was only 148/92<small>62% did not have high pressure and protein in the week before[@Knight2007].</small></span></li>
<li class="opt ok"><b>C</b><span>Both discs are swollen, grade 3</span></li>
<li class="opt"><b>D</b><span>Platelets, liver, kidneys and urine are normal<small>Normal tests do not exclude it: in about three of four women with preeclampsia after a birth the blood tests are normal[@Hauspurg2022].</small></span></li></ol>
<div class="strip frag"><b>C.</b> Such discs take days. A blood pressure that swells them leaves marks in the retina, and hers is clean. The convulsion could still be eclampsia.</div></div></div>`,
    notes: "Most people vote A, B or D, because these are the usual arguments. None of them is strong. Magnesium goes on until the scan gives another reason."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · vote with your fingers", title: "One slot in the scanner. What do you order?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you know at 05:25</h4>
<div class="nb"><span class="n">01</span><div><h4>Pressure</h4><p>Too high in the head, for about six days.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Place</h4><p>One lesion, top of the right half, beside the midline.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Border</h4><p>It crosses from the field of one artery into the next.</p></div></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>CT with contrast, timed for the arteries of head and neck<small>It ends when the arteries are full. The report would say: normal arteries.</small></span></li>
<li class="opt ok"><b>B</b><span>CT with contrast, timed for the arteries, then the veins</span></li>
<li class="opt"><b>C</b><span>MRI with contrast, in the first free slot at eleven<small>Good pictures, five hours later, in somebody who has just bled.</small></span></li>
<li class="opt"><b>D</b><span>Catheter angiogram through the groin, right away<small>An hour flat with a needle in the groin, for a question that a five-minute scan can answer.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Blood that cannot leave would explain the pressure, the place and the border. Only a scan of the veins can show it.</div>
<div class="strip frag">Five minutes, next door, $377 with or without the second pass.</div></div></div>`,
    notes: "This is the turn. Let somebody in the room say it before you do: what if the way out is closed? The price is CPT 70471 at the 2026 Medicare rate."
  },
  {
    id: "drain", kicker: "Skill · reading a picture of veins", title: "How blood leaves the head",
    html: `<div class="cols2 w-fig"><div data-anim="venous" data-opts='{"w":980,"h":560,"caption":false,"steps":[{"labels":["cortical","sss","straight","transverse","sigmoid"]},{"labels":["b-left","b-right"],"clear":true}]}'></div>
<div class="sep side"><h4 class="lab">Read it in this order</h4><ol class="chk"><li data-cur="0"><b>The midline.</b> From the forehead over the top to the back: the superior sagittal sinus.</li><li data-cur="0"><b>Out to both sides.</b> Two transverse sinuses, then down to the neck.</li><li data-cur="1"><b>Left against right.</b> In 105 healthy people the left one was small or missing in 59%, the right one in 10%[@Alper2004].</li></ol>
<div class="strip c frag">A closed vein leaves no mark. Notice what is not there.</div></div></div>`,
    notes: "The view from behind has the patient’s left on the left of the picture. On the scans that follow her right is on the left again."
  },
  {
    id: "dx", spoil: 2, kicker: "05:58 · the name", title: "Cerebral venous thrombosis: the way out is closed",
    html: `<div class="cols2 w-3d"><div style="max-width:640px"><div data-anim="cvst-wipe" data-opts='{"a":"s_ctv_3d_oblique","b":"s_ctv_3d_oblique_clot","la":"What the contrast reached","lb":"What is missing, in red"}'></div></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>The clot</h4><p>The back two thirds of the superior sagittal sinus, the right transverse sinus, the top of the right sigmoid sinus, two surface veins.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The pressure</h4><p>Blood stays, and so does fluid: the pain lying flat, the discs, both sixth nerves, the whoosh.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>The place</h4><p>The cortex behind the clot moves the left foot. It swelled, it bled, and it fired.</p></div></div>
<p class="cap frag">0.5 to 3% of all strokes, mostly in young adults and in women of childbearing age[@Saposnik2024].</p></div></div>`,
    notes: "Two presses move the line across. The view is from behind, above and her right. The deep veins and the left side are open, and that is good news."
  },
  {
    id: "first", spoil: 2, kicker: "The 04:10 CT, second reading", title: "The scan of 04:10, with a different question",
    html: `<div data-anim="cvst-delta"></div>`,
    notes: "Step 1: the room moves the loupe and clicks. Step 4 asks what contrast will do to the triangle. The neuroradiologist wrote: visible in retrospect on the 04:10 study. Sources of the figure[@Canakci2021 @Virapongse1987 @SaposnikMS2024 @Linn2009 @Linn2007]."
  },
  {
    id: "why", spoil: 2, kicker: "Mechanism", title: "Blood comes in and cannot get out",
    html: `<div data-anim="cvst-plumbing"></div>`,
    notes: "Two questions: what leaves the vessel first (step 4), and what lowers the pressure (step 6). Click each of the three choices and watch the vein. The pressures are a model; the two bands are measured. Sources of the figure[@Stam2005 @Boukobza2020 @Schaller2004 @AguiarDeSousa2020]."
  },
  {
    id: "evidence", spoil: 2, kicker: "The evidence", title: "Forty people with a bleed. How many died?",
    html: `<div data-anim="cvst-heparin" data-opts='{"to":4}'></div>`,
    notes: "The sliders are the vote. Three more of the 43 patients with a bleed are not described in the abstract. In the trial of 1991, 8 of 10 recovered fully with heparin and 1 of 10 without it. Sources of the figure[@Einhaupl1991 @deBruijn1999 @Coutinho2011]."
  },
  {
    id: "talk", spoil: 2, kicker: "At the bedside · 06:18", title: "“So you are thinning the blood of someone who is bleeding”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“You had two headaches, and they had two causes. The epidural made the first, and the patch fixed it. The second comes from a clot in the large veins at the top of your head.”</p>
<p class="frag">“Blood gets in and cannot get out. The pressure rises, and a small vessel leaks. That leak is the bleeding, and it set off the seizure.”</p>
<p class="frag">“You are right, Marco, it sounds wrong. The medicine keeps the clot from growing, and her body reopens the vein. In small studies people with a bleed did better with it.”</p>
<p class="frag">“The bleed can still grow. So somebody looks at her every hour, and there is a plan. And yes, you can feed him.”</p>
<p class="frag">Sofia: “And the leg?” “It should get better, starting within days. I cannot promise all of it tonight.”</p></div>
<div class="sep"><h4 class="lab">What each part does</h4><ol class="chk"><li><b>One cause for each headache</b></li><li><b>The mechanism</b> in three sentences</li><li><b>Marco’s question,</b> taken seriously</li><li><b>What can go wrong,</b> and the plan for it</li><li><b>Her question,</b> without a promise</li></ol>
<div class="strip frag"><b>Sofia says it back:</b> “The drain is blocked, so the sink runs over. You clear the drain. You do not mop first.”</div></div></div>`,
    notes: "The words come from the family note. Ask two people to read them, one as Marco. Consent: she can explain the problem, the choices and the risk, and she decides. Marco is her health care proxy."
  },
  {
    id: "mri", spoil: 2, kicker: "MRI of Day 0, 11:00", title: "Five pictures, five questions",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"mri","series":"flair","plane":"ax","world":[33,2,36],"zoom":1.25,"height":560,"cap":"FLAIR, axial","steps":[{"series":"adc","world":[32,14,46],"cap":"Diffusion map (ADC), axial"},{"series":"swi","world":[22,-55,47],"arrow":true,"zoom":1.5,"cap":"SWI, axial"},{"series":"t1","plane":"sag","world":[1,-79,50],"arrow":true,"zoom":1.25,"cap":"T1, seen from the side"},{"series":"t1post","plane":"cor","world":[1,-66,58],"arrow":true,"zoom":2.2,"cap":"T1 after contrast, coronal"}]}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>FLAIR, where water is bright.</b> The rim is wider than the blood explains.</li><li data-cur="1"><b>ADC, how freely water moves.</b> Bright along the rim: loose water between the cells. Dark in the core, where it is trapped inside them.</li><li data-cur="2"><b>SWI, where blood and clot are black.</b> A thick cord, right parietal, 5 cm long: a closed surface vein.</li><li data-cur="3"><b>T1, where flowing blood is black.</b> A clot turns bright after about five days[@Isensee1994]. Hers is bright.</li><li data-cur="4"><b>T1 after contrast.</b> The wall lights up, the inside does not: clot, and not slow blood.</li></ol>
<div class="strip frag">The swelling of eclampsia sits at the back, on both sides. There is none.</div></div></div>`,
    notes: "Scroll with the mouse where the room wants to see more. Do not compare the midline of this MRI with the CT. The head is real, the lesion was added for this case; see the credits."
  },
  {
    id: "q5", spoil: 2, kicker: "Question 5 · Day 1, 18:05", title: "The injection is due at 18:25. What do you do first?",
    html: `<div class="cols2 even"><div><h4 class="lab">Sofia, six hours apart</h4><table class="bt"><colgroup><col style="width:48%"><col><col></colgroup><thead><tr><th></th><th class="num">12:00</th><th class="num">18:00</th></tr></thead><tbody>
<tr><td>Glasgow Coma Scale</td><td class="num">15</td><td class="num">13</td></tr><tr><td>Headache, 0 to 10</td><td class="num">6</td><td class="num">9</td></tr><tr><td>Left arm, hip, ankle</td><td class="num">4, 3, 3</td><td class="num">4−, 2, 2</td></tr><tr><td>Pupils, right and left</td><td class="num">4 and 4 mm</td><td class="num">4 and 4 mm</td></tr></tbody></table><p class="cap">Enoxaparin 70 mg three times since yesterday 06:25. Oxycodone 5 mg once, at 15:30.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>CT with the veins now. The injection waits for it</span></li>
<li class="opt"><b>B</b><span>Protamine now, and a CT straight after it<small>You would undo the treatment before you know what happened. If the clot has grown, that is the wrong way.</small></span></li>
<li class="opt"><b>C</b><span>Naloxone, and look again in an hour<small>An antidote to opioids. The tablet may explain the sleep. It does not explain a weaker leg.</small></span></li>
<li class="opt"><b>D</b><span>Give it on time, and scan in the morning<small>Two points down and a weaker leg: look before the next dose, not after it.</small></span></li></ol>
<div class="strip frag"><b>A.</b> “CT at once for a fall of 2 points,” neurosurgery had said on Day 0. The scan takes twenty minutes.</div></div></div>`,
    notes: "Nobody knows the answer to Marco’s question yet. Let the room say what each wrong option would cost."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 6 · Day 1, 19:50", title: "24 mL yesterday, 29 mL today. Does she get the injection?",
    html: `<div class="cols2 even"><div style="display:grid;grid-template-columns:360px 1fr;gap:28px;align-items:start"><div data-anim="cvst-wipe" data-opts='{"a":"s_ct_ax_hem","b":"s_ct2_ax_hem","la":"Day 0, 24 mL","lb":"Day 1, 29 mL","sides":true}'></div><div><h4 class="lab">Her afternoon</h4><ul class="plain"><li><b>15:00</b><br>saline off</li><li><b>15:30</b><br>oxycodone 5 mg</li><li><b>16:50</b><br>sheets changed, bed flat for 50 minutes</li><li><b>18:40</b><br>sodium 135; it was 138</li></ul></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Not tonight. CT in the morning, then decide<small>The clot made the bleed. A night without the drug is a night for the clot.</small></span></li>
<li class="opt"><b>B</b><span>Change to a heparin drip, which can be turned off<small>Right when an operation is likely. Here nobody plans one, and the level needs hours to be right.</small></span></li>
<li class="opt ok"><b>C</b><span>Give it now, and put right the afternoon</span></li>
<li class="opt"><b>D</b><span>Open the vein with a catheter tonight<small>The clot has not spread. In the trial 67% did well with it and 68% without[@Coutinho2020].</small></span></li></ol>
<div class="strip frag"><b>C.</b> Given at 20:00. Head up, no opioid, saline back on. By 02:00 she scored 15. Next morning: 29 mL.</div>
<div class="strip frag">Of 174 people with this clot 35% had bled on arrival; a bleed grew in 7%, and anticoagulants were not associated with it (P = 0.62)[@Shakibajahromi2019].</div></div></div>`,
    notes: "Two presses move the line from Day 0 to Day 1, the third shows the answer. Two things pushed the same way: fifty minutes flat, and an opioid. The sodium is still normal, and it should not fall further."
  },
  {
    id: "change", spoil: 2, kicker: "Day 1, 19:50", title: "Write down tonight what would change the plan",
    html: `<table class="bt"><colgroup><col style="width:33%"><col style="width:25%"><col></colgroup><thead><tr><th>If this happens</th><th>Then</th><th>What is known about it</th></tr></thead><tbody>
<tr><td>GCS 12 or lower, two more points down, a new pupil, a sign on the right</td><td><span class="frag" data-at="1">CT and veins at once, everybody to the bedside</span></td><td><span class="frag" data-at="1">This was Sofia at 18:00: from 15 to 13.</span></td></tr>
<tr><td>The clot spreads on full treatment, above all into the deep veins</td><td><span class="frag" data-at="2">Catheter</span></td><td><span class="frag" data-at="2">One trial of 67 people: no benefit, deaths 12% and 3% (P = 0.20)[@Coutinho2020]. A rescue, not a routine.</span></td></tr>
<tr><td>Shift above 5 mm, or closing cisterns</td><td><span class="frag" data-at="3">Take off part of the skull</span></td><td><span class="frag" data-at="3">118 people, no comparison group: 34% died, 36% independent after a year[@Aaron2024].</span></td></tr>
<tr class="hl"><td>None of these</td><td><span class="frag" data-at="4">Go on</span></td><td><span class="frag" data-at="4">The cause is under treatment.</span></td></tr></tbody></table>
<div class="strip frag" data-at="4"><b>Neurosurgery or neurology?</b> Both, from the first hour, and nobody operates.</div>`,
    notes: "Four presses, one for each line: let the room answer first. The strip answers the question on the page. The neurosurgeon had said it on Day 0: “Both.”"
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · Day 2, 11:30", title: "She feeds Luca herself. Which drug for the next six months?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you need to know</h4><table class="bt"><colgroup><col style="width:36%"><col></colgroup><tbody><tr><td>The bleed</td><td>unchanged on the CT of 08:30</td></tr><tr><td>Her kidneys</td><td>creatinine 0.6, weight 70 kg</td></tr><tr><td>Antibody tests</td><td>drawn on Day 0, not back yet</td></tr><tr><td>Luca</td><td>two weeks old, drinks nothing but her milk</td></tr><tr><td>Sofia</td><td>“I can do a needle. Twice a day, for how long?”</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Apixaban<small>12.8 to 18% of her dose, by weight, would reach him[@Hirsh2026].</small></span></li>
<li class="opt"><b>B</b><span>Rivaroxaban<small>Little reaches the milk, but few mothers were measured. The American statement advises against it while breastfeeding[@SaposnikMS2024].</small></span></li>
<li class="opt"><b>C</b><span>Enoxaparin injections<small>Safe for him. For her some 360 needles, when a tablet will do.</small></span></li>
<li class="opt ok"><b>D</b><span>Warfarin, INR 2 to 3</span></li></ol>
<div class="strip frag"><b>D.</b> Thirteen mothers on warfarin: under 25 ng/mL in the milk of each, and none in the blood of seven nursed infants[@Orme1977].</div>
<div class="strip frag">Six months, because the trigger was the birth, and the birth is over.</div></div></div>`,
    notes: "New milk data make rivaroxaban and dabigatran a topic for discussion, in very few women. Warfarin harms an unborn child: contraception is part of this prescription."
  },
  {
    id: "milk", spoil: 2, kicker: "Breastfeeding", title: "How much of each drug does the child drink?",
    html: `<div class="cols2 w-fig"><div><div class="chart tall" data-chart="milk"></div><p class="cap">Relative infant dose: the child’s dose per kilogram as a share of the mother’s. Newer tablets: a review of 39 women[@Hirsh2026]. Levetiracetam: mean ± SD[@Dinavitser2022]. Warfarin: below the limit of detection[@Orme1977].</p></div>
<div class="sep side"><h4 class="lab">For Sofia</h4><ol class="chk"><li><b>Enoxaparin.</b> Too large a molecule to reach the milk in amounts that matter, or to be absorbed[@LactMedEnoxaparin]. Its relative dalteparin was measured in 15 mothers: very little[@Richter2001].</li><li><b>Warfarin.</b> Not found in milk or child.</li><li class="frag"><b>Levetiracetam.</b> Over the line and still given. Infants keep about a tenth of the mother’s level[@Tomson2022]. Watch for sleepiness and weight.</li></ol>
<div class="strip frag">She never had to pour milk away.</div></div></div>`,
    notes: "Ask which two bars cross the dashed line. Apixaban is the one with better alternatives."
  },
  {
    id: "weeks", spoil: 2, kicker: "Twelve days after a birth", title: "How much higher is the risk of a clot, and for how long?",
    html: `<div data-anim="cvst-weeks"></div>`,
    notes: "The bar can be dragged, or pick a multiple. The main outcome of this study did not include clots in the brain’s veins; its wider list did, with the same shape[@Kamel2014]."
  },
  {
    id: "whyher", spoil: 2, kicker: "Day 9 · Marco’s question", title: "Millions of women have babies. Why her?",
    html: `<div data-anim="cvst-five"></div>`,
    notes: "The room guesses the strongest of the four rows before the second press. Then one row for each press: the needle, the iron, the water, the gene. The vein on the right shows what each of them does. The numbers come from different studies and must not be multiplied; the one for the birth counts clots, strokes and heart attacks together. Sources of the figure[@Kamel2014 @Guglielminotti2019 @Coutinho2015 @Khan2023 @Li2018 @Canhao2005]."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 8 · the letter from Day −10", title: "“Resume the combined pill at the 6-week visit”",
    html: `<div class="cols2 even"><div><h4 class="lab">What the letter did not know</h4><p>A clot in the veins of the brain. One copy of factor V Leiden, an inherited trait that favors clots. An aunt with a clot in the leg at 40. Warfarin, which harms an unborn child.</p>
<div class="frag" data-at="1" style="margin-top:26px"><div class="chart" data-chart="pill"></div><p class="cap">Against women without hormones. First row: odds ratio for a clot in the brain’s veins[@Amoozegar2015]. Others: relative risk for a clot in any vein[@Mantha2012]. 95% intervals.</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The pill, while warfarin protects her<small>The warfarin ends. The pill stays in the drawer.</small></span></li>
<li class="opt"><b>B</b><span>The three-month injection<small>The one progestin that went with more clots.</small></span></li>
<li class="opt ok"><b>C</b><span>A coil that releases a progestin</span></li>
<li class="opt"><b>D</b><span>Condoms, and no hormones for six months<small>Good until week 6. Not safe enough for months on a drug that harms an unborn child.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Placed in week 8. It also makes periods lighter, and on warfarin they are heavier.</div>
<div class="strip c frag">No estrogen again. Strike the sentence out today.</div></div></div>`,
    notes: "A copper coil is the other good answer; it makes periods heavier. The European guideline suggests avoiding estrogen after this illness."
  },
  {
    id: "outcome", spoil: 2, kicker: "The long run", title: "Of 100 people, how many end up well?",
    html: `<div style="position:relative"><div class="chart" data-chart="outcome0"></div><div class="chart frag" data-at="1" data-chart="outcome" style="position:absolute;top:0;left:0;width:100%"></div></div><p class="cap">Modified Rankin score at the last visit, 624 people, median 16 months[@Ferro2004]. One figure is one person in a hundred.</p>
<div class="cols3 frag" data-at="2" style="margin-top:30px"><div class="stat"><b>79%</b><span>without disability. So is Sofia at month 6, and tired by noon</span></div><div class="stat sep"><b>42%</b><span>of 303 people not back at work or school after six months, although 87% were independent[@SaposnikMS2024]</span></div><div class="stat c sep"><b>11%</b><span>of 1,128 people had later seizures[@Lindgren2024]</span></div></div>`,
    notes: "Take a guess from the room before the chart. After a birth the outlook was good as well: 59% without symptoms and 94% independent in a pooled series of 66 women[@Kashkoush2017]. Worse with coma, a bleed on arrival (hazard ratio 1.9) or closed deep veins (2.9)."
  },
  {
    id: "q9", spoil: 2, kicker: "Question 9 · the next page", title: "28, on the pill, two weeks of headache, two swollen discs",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="cvst-fundus" data-opts='{"grade":{"R":2,"L":2},"hem":false,"caption":false}'></div><figcaption>Sight and examination normal, plain CT normal. The referral reads: “Probable idiopathic intracranial hypertension. Please do a lumbar puncture and start acetazolamide.”</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>MRI or CT of the veins first</span></li>
<li class="opt"><b>B</b><span>Lumbar puncture today, as asked<small>High in both illnesses. It cannot tell them apart.</small></span></li>
<li class="opt"><b>C</b><span>Acetazolamide, and a visit in six weeks<small>It treats a number while a clot may be growing.</small></span></li>
<li class="opt"><b>D</b><span>Stop the pill, and look at the discs again in two weeks<small>Right about the pill. Two weeks are long for a vein that may be closed.</small></span></li></ol>
<div class="strip frag"><b>A.</b> Of 160 people with a clot in the brain’s veins 59 (37%) had raised pressure and nothing else[@Biousse1999].</div>
<div class="strip c frag">“Idiopathic” means: the veins have been looked at. And she takes the pill.</div></div></div>`,
    notes: "Sofia’s illness without the bleed. The spinal fluid was normal in most of those 59, so a normal tap does not help either."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt"><colgroup><col style="width:28%"><col style="width:37%"><col></colgroup>
<thead><tr><th>What it looked like</th><th>What goes wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>“Positional headache”</td><td>Two opposite headaches share the word</td><td>Ask: better or worse lying down?</td></tr>
<tr><td>“Hypertensive bleed” at 148/92</td><td>It lay at the top, across two arteries</td><td>Ask which vessel could do this</td></tr>
<tr><td>A CT angiogram</td><td>It ends before the veins fill</td><td>Order the veins by name</td></tr>
<tr class="hl"><td>Enoxaparin stopped because of the blood</td><td>The cause of the bleed goes untreated</td><td>Full dose, as soon as the clot is seen</td></tr>
<tr><td>A full clotting panel in the ICU</td><td>Protein S is low after every birth[@Comp1986]</td><td>Antiphospholipid antibodies, twice, 12 weeks apart</td></tr></tbody></table>`,
    notes: "Low platelets with this clot are another story: think of antibodies against platelet factor 4, after heparin or an adenovirus vaccine, and do not give heparin. See the backup slide."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The treatment was the cheap part",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The scan that decided</h4><p>One injection, arteries and veins: $377. The arteries alone cost the same and miss the clot.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The drug</h4><p>Fifteen injections of enoxaparin: $52. A month of warfarin: under $3.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>A minute with the bed down, a look at two discs, and the words “which foot?”.</p></div></div></div>`,
    notes: "2026 Medicare rates. The complete stroke work-up for the young would have cost about $9,800 and answered later."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Ask which way the headache hurts.</h4><p>The story is enough; nobody has to lie down for it. Worse sitting up: the pressure is too low. Worse lying flat, after a birth: look at the veins the same day.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>A bleed that ignores the arteries: order the veins by name.</h4><p>The clot was on the first CT. It was found when somebody asked about it.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Treat the clot, even when there is blood.</h4><p>Heparin at full dose within the hour, then 3 to 12 months of a tablet. No estrogen again.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Under thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "map", backup: true, spoil: 2, kicker: "Backup · the other map", title: "It ignores the arteries and fits one drain",
    html: `<div data-anim="cvst-territory" data-opts='{"from":3,"to":5}'></div>`,
    notes: "Three steps. The last one is the exception worth knowing: the border-zone infarct. Sources of the figure[@Arnoux2017 @Mangla2011]."
  },
  {
    id: "b-who", backup: true, spoil: 2, kicker: "Backup · who gets it", title: "Young, more often women, and usually with a reason",
    html: `<div class="cols2 even"><div><h4 class="lab">How often</h4><table class="bt tight"><colgroup><col style="width:56%"><col></colgroup><tbody>
<tr><td>All adults, per 100,000 a year</td><td>1.3 (95% CI 1.1 to 1.6)[@Coutinho2012]</td></tr><tr><td>Women aged 31 to 50</td><td>2.8 (2.0 to 3.8)[@Coutinho2012]</td></tr><tr><td>Per 100,000 births</td><td>9 to 12[@Swartz2017 @Lanska2000]</td></tr></tbody></table>
<h4 class="lab" style="margin-top:26px">How much more likely</h4><table class="bt tight"><colgroup><col style="width:56%"><col></colgroup><tbody><tr><td>The combined pill</td><td>7.6 times (3.8 to 15.1)[@Amoozegar2015]</td></tr><tr><td>Anemia, all adults</td><td>4.4 times (2.8 to 6.9)[@Coutinho2015]</td></tr><tr><td>Anemia, women</td><td>3.6 times (2.1 to 6.0)[@Coutinho2015]</td></tr></tbody></table><p class="cap">Odds ratios with 95% intervals. Sofia’s hemoglobin was 9.8.</p></div>
<div class="sep"><h4 class="lab">What is found, in percent of patients[@SaposnikMS2024]</h4><table class="bt tight"><colgroup><col style="width:66%"><col></colgroup><tbody>
<tr><td>The pill, among women</td><td class="num">54–71</td></tr><tr><td>Pregnancy or the weeks after</td><td class="num">11–59</td></tr><tr><td>An inherited clotting trait</td><td class="num">31–41</td></tr><tr><td>Obesity</td><td class="num">23</td></tr><tr><td>Anemia</td><td class="num">9–27</td></tr><tr><td>Antiphospholipid syndrome</td><td class="num">6–17</td></tr><tr><td>Infection of ear, sinus, face or neck</td><td class="num">8–11</td></tr><tr><td>Cancer</td><td class="num">7</td></tr></tbody></table></div></div>`
  },
  {
    id: "b-needle", backup: true, spoil: 2, kicker: "Backup · the first headache", title: "A dural puncture makes the second headache more likely",
    html: `<div class="cols2 wide-l"><div><div class="chart" data-chart="needle"></div><p class="cap">Women with a clot in the brain’s veins or a bleed under the dura, among 1,003,803 with an epidural or spinal for a birth, New York State, 2005 to 2014[@Guglielminotti2019]. Intervals computed from the published rates. Adjusted odds ratio 19.0 (95% CI 11.2 to 32.1).</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Why it could be true</h4><p>When fluid leaks out, the veins of the head widen and flow slows. Both favor a clot. Such cases have been collected[@Zhang2018].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>What it changes</h4><p>A headache that changes its rule after a patch needs a picture of the veins. 70% of these complications were found on readmission.</p></div></div></div></div>`,
    notes: "An association. Women with a hard labor and a puncture also move less and drink less."
  },
  {
    id: "b-ddimer", backup: true, spoil: 2, kicker: "Backup · D-dimer", title: "A test for other months",
    html: `<div class="cols2 even"><div><div class="nb"><span class="n">01</span><div><h4>After a birth it answers nothing</h4><p>All of 150 women were above 500 ng/mL for three days. Four weeks after the birth it can be used again[@Epiney2005]. Hers was 3,850.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>In other people it helps to exclude</h4><p>With a low clinical score and a value under 500, nobody in a series of 359 had the illness[@Heldner2020].</p></div></div></div>
<div class="sep"><h4 class="lab">How good are the quick tests?</h4><table class="bt"><colgroup><col style="width:50%"><col><col></colgroup><thead><tr><th></th><th class="num">Finds</th><th class="num">False alarm</th></tr></thead><tbody>
<tr><td>D-dimer over 500[@Ramponi2026]</td><td class="num">91%</td><td class="num">16%</td></tr><tr><td>Plain CT, any sign[@SaposnikMS2024]</td><td class="num">79%</td><td class="num">10%</td></tr><tr><td>Bright clot on plain CT[@Linn2009]</td><td class="num">65%</td><td class="num">3%</td></tr><tr><td>Density over 1.64 per point of hematocrit[@Canakci2021]</td><td class="num">90%</td><td class="num">0%</td></tr></tbody></table>
<p class="cap">Missed cases with a normal D-dimer had a headache alone, long symptoms or a small clot[@Dentali2012].</p></div></div>`
  },
  {
    id: "b-mimics", backup: true, spoil: 2, kicker: "Backup · false alarms", title: "A missing sinus is not always a clot",
    html: `<div class="cols2 even"><div class="panels"><figure><img data-img="mrv_front" alt="MR venogram from the front, right side channel missing"><figcaption>Sofia, from the front</figcaption></figure><figure><img data-img="mrv_normal_front" alt="MR venogram of a healthy person from the front"><figcaption>A healthy woman</figcaption></figure></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Small from birth</h4><p>Look at the groove in the bone. With a groove as wide as the other side, a missing sinus was a clot: sensitivity 91%, specificity 86% in 53 people[@Chik2012].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Slow flow</h4><p>MR venograms without contrast show flow. In 131 people 69 transverse sinuses looked small, and 30 really were[@Han2016].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>A granulation</h4><p>A round bulge of the lining into the sinus. Sharp edge, fluid signal, veins around it normal[@Zedde2025].</p></div></div></div></div>`
  },
  {
    id: "b-deep", backup: true, spoil: 2, kicker: "Backup · another place", title: "When the deep veins close",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='{"show":{"brain":{"glass":1},"veins":{"a":1}},"camera":{"az":118,"el":14,"zoom":1.1},"aspect":1.25,"controls":false,"alt":"The veins of the head inside a glass brain","labels":[{"text":"Straight sinus","at":"straight@0.5","side":"right"},{"text":"Internal cerebral veins","at":"icv_r@0.5","side":"left"}],"steps":[{"vessel":[{"clot":["straight","galen","icv_l","icv_r"],"shade":false}],"lesions":[{"region":"thalamus_l"},{"region":"thalamus_r"}],"labels":[{"text":"Clot","at":"straight@0.5","side":"right"},{"text":"Both thalami","at":"thalamus_r","side":"left"}]}]}'></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>What you see</h4><p>Confusion, sleepiness, then coma, over days. Often no headache worth mentioning, and no focal sign.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>What the scan shows</h4><p>Swelling of both thalami. An artery rarely does that. In 44 people with venous lesions 11% lay there[@Arnoux2017].</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Why it matters</h4><p>Death or dependence was 2.9 times more likely with closed deep veins[@Ferro2004]. Sofia’s were open on every scan.</p></div></div></div></div>`
  },
  {
    id: "b-doac", backup: true, spoil: 2, kicker: "Backup · which tablet", title: "Newer tablets against warfarin: about the same, on thin data",
    html: `<div class="cols2 w-fig"><div><div class="chart tall" data-chart="doac"></div><p class="cap">Odds, risk or hazard ratios with 95% intervals. Six trials[@Delrue2026]; 31 studies, most of them observational[@Waseem2025]; ACTION-CVT[@Yaghi2022]; DOAC-CVT[@vandeMunckhof2025].</p></div>
<div class="sep side"><ol class="chk"><li><b>Trials alone</b> leave room for more clots with the newer tablets, mostly because of one trial of 89 people[@Ma2024].</li><li><b>Cohorts</b> show less bleeding.</li><li><b>RE-SPECT CVT,</b> 120 people: no new clot in either group, major bleeding in 1 and 2[@Ferro2019].</li><li><b>Not for</b> pregnancy, breastfeeding or antiphospholipid syndrome[@SaposnikMS2024].</li></ol></div></div>`,
    notes: "The European guideline of 2017 advised against them; the American statement of 2024 calls them a reasonable alternative."
  },
  {
    id: "b-rescue", backup: true, spoil: 2, kicker: "Backup · catheter and surgery", title: "Two rescues, and what each of them can show",
    html: `<div class="cols2 even"><div><h4 class="lab">Catheter, one randomized trial[@Coutinho2020]</h4><div class="chart" data-chart="toact"></div><p class="cap">67 people with a severe form, followed for 12 months. “Well” is a Rankin score of 0 or 1. Stopped early, because a benefit had become unlikely.</p></div>
<div class="sep"><h4 class="lab">Taking off part of the skull, one cohort[@Aaron2024]</h4><div class="stat"><b>58%</b><span>of 118 people were in coma before the operation</span></div><div class="stat" style="margin-top:28px"><b>36%</b><span>were independent after a year; 34% had died</span></div><div class="stat" style="margin-top:28px"><b>79%</b><span>of the survivors thought it had been worthwhile</span></div></div></div>`,
    notes: "After surgery 39% of 90 patients started the blood thinner within 24 hours and 61% later, without a difference in new bleeds or clots[@Taveira2025]."
  },
  {
    id: "b-seizure", backup: true, spoil: 2, kicker: "Backup · seizures", title: "One seizure and one lesion: treat",
    html: `<div class="cols2 w-fig"><div><h4 class="lab">Her EEG, Day 0, 12:20</h4><div data-anim="trace" data-opts='{"type":"eeg","pattern":"focal-slowing","side":"R","region":"frontocentral","intermittent":true,"alpha":9,"amp":78,"teach":false,"controls":false,"seed":"cvst-0","h":500}'></div><p class="cap">Slow waves on the right, front and middle. No seizure.</p></div>
<div class="sep side"><h4 class="lab">Another seizure within two weeks[@Ferro2008]</h4><div class="stat c"><b>25 of 47</b><span>without a drug</span></div><div class="stat" style="margin-top:24px"><b>1 of 148</b><span>with a drug. Not drawn by lot: doctors chose</span></div>
<div class="strip frag" style="margin-top:28px">Before any seizure no group had a risk that justified a drug (1,281 people)[@Lindgren2020].</div></div></div>`,
    notes: "The people in the count had a seizure before the diagnosis and a lesion in the hemispheres. Sofia took levetiracetam 500 mg twice a day for six months, then a taper over two weeks. It does not interfere with warfarin. Later epilepsy: 11% of 1,128 people. The DIAS3 score estimates the risk after one year between 7 and 68%[@Lindgren2024]."
  },
  {
    id: "b-fields", backup: true, spoil: 2, kicker: "Backup · clinic", title: "What every visit measures until the discs are flat",
    html: `<div data-anim="cvst-disc" data-opts='{"from":5,"to":6}'></div>`,
    notes: "The columns can be clicked. By month 6 the mean deviation was −0.6 and −0.9 dB, and the fiber layer 95 and 96 µm."
  },
  {
    id: "b-pressure", backup: true, spoil: 2, kicker: "Backup · pressure and sight", title: "When the pressure threatens the eyes",
    html: `<table class="bt"><colgroup><col style="width:32%"><col style="width:30%"><col></colgroup><thead><tr><th>Finding</th><th>Do</th><th>Reason</th></tr></thead><tbody>
<tr><td>Swollen discs, acuity and fields safe</td><td>Blood thinner, head up, fields at each visit</td><td>This was Sofia: mean deviation −3.2 and −4.1 dB on Day 3, −0.6 and −0.9 at month 6</td></tr>
<tr><td>Fields or acuity fall</td><td>Acetazolamide, 250 mg two or three times a day, more if needed</td><td>Expert opinion. The guideline does not suggest it as a routine[@Ferro2017]</td></tr>
<tr><td>Sight falls within days</td><td>Operation on the nerve sheath, or a shunt</td><td>Expert opinion. Ask early: the blood thinner has to pause</td></tr>
<tr class="hl"><td>Large lesion with shift</td><td>No lumbar puncture</td><td>Safe in a registry of 624 people, but not studied with a risk of herniation[@Canhao2013]</td></tr></tbody></table>
<p class="cap">No steroids: no better overall, worse in people without a lesion (odds ratio 4.2, 95% CI 1.6 to 11.6)[@Canhao2008].</p>`
  },
  {
    id: "b-thrombo", backup: true, spoil: 2, kicker: "Backup · clotting tests", title: "Which test, and in which week",
    html: `<table class="bt"><colgroup><col style="width:30%"><col style="width:36%"><col></colgroup><thead><tr><th>Test</th><th>When it can be read</th><th>Sofia</th></tr></thead><tbody>
<tr class="hl"><td>Anticardiolipin, anti-β2-glycoprotein I</td><td>Any time; repeat after 12 weeks</td><td>Negative on Day 0 and in month 3. The only result that would have changed the drug</td></tr>
<tr><td>Lupus anticoagulant</td><td>Not on heparin or warfarin[@Favaloro2022]</td><td>Negative in month 7, off warfarin</td></tr>
<tr><td>Factor V Leiden, prothrombin gene</td><td>Any time</td><td>One copy of factor V Leiden. Odds of another clot 1.41 times higher (1.14 to 1.75)[@Ho2006]; nothing changes</td></tr>
<tr><td>Protein S, protein C, antithrombin</td><td>Not after a birth, not on heparin or warfarin</td><td>Free protein S 38%, sent in the wrong week</td></tr></tbody></table>
<div class="strip frag">The European guideline suggests no routine screening[@Ferro2017].</div>`,
    notes: "In pregnancy and after a birth protein S worked at 38% of normal on average[@Comp1986]."
  },
  {
    id: "b-platelets", backup: true, spoil: 2, kicker: "Backup · the exception", title: "A clot with low platelets: no heparin",
    html: `<div class="cols2 even"><div><div class="nb"><span class="n">01</span><div><h4>What it is</h4><p>Antibodies against platelet factor 4 switch platelets on. They clot, and their number falls. It can follow heparin, and it followed two adenovirus vaccines against COVID-19.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>When to think of it</h4><p>Headache after such a vaccine: 5 to 24 days in the first reports, up to 48 days in a series of 220[@Pavord2021]. Or platelets that halve on heparin.</p></div></div></div>
<div class="sep"><div class="nb"><span class="n">03</span><div><h4>What to do</h4><p>Send PF4 antibodies. No heparin and no platelets. Immunoglobulin 1 g/kg on two days, and a different blood thinner such as argatroban or fondaparinux.</p></div></div>
<div class="nb"><span class="n">04</span><div><h4>How serious</h4><p>39 to 61% died in the first reports.</p></div></div></div></div>
<p class="cap">The rest is from the American statement of 2024[@SaposnikMS2024]. Sofia’s platelets were 412 before the first injection and 398 to 430 on the days they were checked.</p>`
  },
  {
    id: "b-magnesium", backup: true, spoil: 2, kicker: "Backup · eclampsia", title: "Magnesium: dose, level, and when to stop",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:44%"><col></colgroup><tbody><tr><td>Loading dose</td><td>4 g into the vein over 20 minutes</td></tr><tr><td>Then</td><td>1 g an hour, usually for 24 hours</td></tr><tr><td>Level that prevents seizures</td><td>1.8 to 3.0 mmol/L[@Lu2000]</td></tr><tr><td>Knee reflex goes at</td><td>3.5 to 5 mmol/L[@Lu2000]</td></tr><tr class="hl"><td>Sofia at 05:00</td><td>2.1 mmol/L (5.2 mg/dL), reflexes present</td></tr></tbody></table><p class="cap">Check the knee reflex, the breathing and the urine every hour.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>It works in preeclampsia</h4><p>58% lower risk of eclampsia (95% CI 40 to 71) in the Magpie trial[@Altman2002].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>It clouds the examination</h4><p>Hers stopped at 07:00, by joint decision, once the scan had explained the seizure. To finish the 24 hours would also have been right.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>What would restart it</h4><p>A pressure of 160/110, or swelling at the back of both hemispheres.</p></div></div></div></div>`
  },
  {
    id: "b-next", backup: true, spoil: 2, kicker: "Backup · another baby", title: "The next pregnancy is possible, and it is planned",
    html: `<div class="cols2 even"><div><h4 class="lab">After one such clot[@AguiarDeSousa2016]</h4><div class="stat"><b>9 in 1,000</b><span>pregnancies with another clot in the brain’s veins (95% CI 3 to 33; 1 of 217)</span></div><div class="stat" style="margin-top:34px"><b>27 in 1,000</b><span>with a clot elsewhere (12 to 61; 5 of 186)</span></div><p class="cap">Miscarriages were about as frequent as in other women.</p></div>
<div class="sep"><h4 class="lab">Her plan, written in month 6</h4><ol class="chk"><li><b>Before.</b> No pregnancy on warfarin. The coil comes out when they are ready.</li><li><b>Positive test.</b> Enoxaparin 40 mg once a day from that day.</li><li><b>Last months.</b> Anesthesia clinic: when to pause the injection for an epidural. An epidural is allowed.</li><li><b>After the birth.</b> Injections for six more weeks. Any new headache: the bed test, and a scan the same day.</li></ol></div></div>`,
    notes: "The European guideline suggests that later pregnancies are safe and that preventive low-molecular-weight heparin be considered throughout[@Ferro2017]."
  }
]
});

CASEPACK({ id: "cvst",

quiz: [
  { q: "A woman with a headache after an epidural is well lying flat and in pain within minutes of sitting up. What is wrong with the pressure in her head?", a: ["It is too low", "It is too high", "Nothing; this is migraine", "It is too high only when she sits"], c: 0, why: "A leak leaves too little fluid, and sitting up drains the rest downward. A blood patch closes the hole. A headache that is worse lying flat is the opposite illness." },
  { q: "Which story fits raised pressure in the head best?", a: ["Pain on sitting up, gone after ten minutes of lying flat", "Pain that wakes her at 4 a.m., and gray sight on standing", "Zigzag lines, then a headache on one side for hours", "A headache that reaches its peak within one minute"], c: 1, why: "Worse lying down, worse on waking, and gray sight for seconds: the discs are swollen. A peak within a minute is a thunderclap. Think of an aneurysm or of arteries in spasm." },
  { q: "Neither eye turns out fully, the left less than the right. Where is the lesion?", a: ["In the left pons", "In the right frontal lobe", "Behind the left eye", "The sign alone does not say"], c: 3, why: "Both sixth nerves fail when the pressure rises, wherever its cause lies. It is called a false localizing sign." },
  { q: "A disc is hazy all the way round. One large vessel disappears as it crosses the edge. On the disc itself every vessel can be followed. Which Frisén grade?", a: ["1", "2", "3", "4"], c: 2, why: "A vessel hidden at the edge makes a 3. At grade 4 a vessel is hidden on the disc itself[@Frisen1982 @Scott2010]." },
  { q: "A seizure starts in the left foot and climbs to the arm. Where does it begin?", a: ["Right half, outer side, low down", "Right half, inner wall at the midline", "Left half, inner wall at the midline", "Right half, deep in the thalamus"], c: 1, why: "Foot and leg lie beside the midline, then come trunk, arm, hand and face[@Roux2020]. Each half moves the other side of the body." },
  { q: "Which blood test can be trusted in the second week after a birth?", a: ["Protein S, free and active", "D-dimer, with the usual cut-off of 500", "Lupus anticoagulant, on enoxaparin", "The gene test for factor V Leiden"], c: 3, why: "A gene does not change. Protein S stays low for weeks[@Comp1986], the D-dimer is raised for about four weeks[@Epiney2005], and heparin disturbs the lupus anticoagulant[@Favaloro2022]." },
  { q: "On a plain CT the superior sagittal sinus measures 72 units. The hematocrit is 30%. What does the hematocrit add?", a: ["Thin blood is darker, so 72 is more suspicious", "Thin blood is brighter, so 72 is normal", "Nothing: the two are not related", "It gives the age of the clot in days"], c: 0, why: "72 divided by 30 is 2.4 units per point. Above 1.64 the sensitivity was 90% and the specificity 100%[@Canakci2021]." },
  { q: "How often is the left transverse sinus missing on the MR venogram of a healthy person?", a: ["Never", "In about 1 of 100", "In about 1 of 5", "In about half"], c: 2, why: "20% of 105 healthy people. The right one was missing in 4%[@Alper2004]. The groove in the bone tells a small sinus from a closed one." },
  { q: "What does heparin do to a clot in the brain’s veins?", a: ["It dissolves the clot within a few hours", "It lets blood flow past the clot at once", "Nothing: it only prevents the next clot", "It stops the clot; the body reopens the vein"], c: 3, why: "After eight days the vein was partly open in 68% of 63 people and fully open in 6%[@AguiarDeSousa2020]." },
  { q: "Day 1 on enoxaparin: GCS from 15 to 13, the bleed from 24 to 29 mL, the clot unchanged, the deep veins open. What did her team do with the drug?", a: ["Went on, put the rest right, scanned in the morning", "Stopped it, and scanned again after a week", "Gave protamine, and waited for the next scan", "Opened the vein with a catheter the same night"], c: 0, why: "The clot is the cause of the bleed. The bed had been flat for fifty minutes and she had received an opioid. By 02:00 she was at 15 again." },
  { q: "In the randomized trial of catheter treatment, how many people did well after a year?", a: ["67% with the catheter, 40% without", "67% with it, 68% without", "40% with it, 67% without", "Nearly all in both groups"], c: 1, why: "67 people, relative risk 0.99 (95% CI 0.71 to 1.38), stopped early for futility[@Coutinho2020]. The catheter is a rescue when full treatment fails." },
  { q: "When does part of the skull have to come off in this illness?", a: ["With any bleed of more than 20 mL", "With a headache that climbs to 9 out of 10", "When swelling is about to push the brain out of place", "With a second seizure in spite of treatment"], c: 2, why: "It saves lives, on the evidence of cohorts: of 118 people 34% died and 36% were independent after a year[@Aaron2024]. The European guideline recommends it for this situation[@Ferro2017]." },
  { q: "Which of these drugs was looked for in mothers’ milk and in the blood of nursed infants, and not found?", a: ["Warfarin", "Apixaban", "Edoxaban", "Levetiracetam"], c: 0, why: "Thirteen mothers, seven nursed infants[@Orme1977]. Levetiracetam does reach the child, at levels of about a tenth of the mother’s, and is given all the same[@Tomson2022]." },
  { q: "For how long after a birth is the risk of a clot clearly raised?", a: ["Two weeks, and a little until week 4", "Six weeks, and a little until week 12", "Six months, and a little until month 9", "One year, and a little until the second"], c: 1, why: "10.8 times in weeks 1 to 6, 2.2 times in weeks 7 to 12, no clear difference later[@Kamel2014]." },
  { q: "Why does a hole in the dura favor a clot in the brain’s veins?", a: ["Air gets into the veins and blocks the flow", "The blood of the patch travels up to the head", "The needle has scratched a vein of the brain", "The veins widen, and the blood in them slows down"], c: 3, why: "They widen to fill the room of the lost fluid. In 13 people the flow in one large sinus fell by 47% after a lumbar puncture, and it was still low six hours later[@Canhao2005]." }
],

glossary: [
  ["Abduction", "Turning an eye outward, toward the ear. The sixth nerve does it."],
  ["ADC", "A map of how freely water moves in the tissue. Dark means trapped water inside swollen cells, bright means loose water between them."],
  ["Antiphospholipid antibodies", "Antibodies that make clots more likely. They count only when they are found twice, at least 12 weeks apart."],
  ["Blind spot", "The place in each field of view where the optic nerve leaves the eye. Nothing is seen there."],
  ["Blood patch", "Some of the patient’s own blood, injected beside the dura to close a leak after an epidural or a spinal tap."],
  ["Cerebral venous thrombosis", "A clot in the veins or in the large channels (sinuses) that carry blood out of the brain."],
  ["Cisterns", "Fluid spaces around the brainstem. When they close on a scan, the brain has run out of room."],
  ["Clonus", "A rhythmic beating of the foot when it is pushed up quickly and held. A sign of overactive reflexes."],
  ["Collaterals", "Detours. Smaller vessels that widen when the main one is closed."],
  ["Cord sign", "A surface vein that looks like a bright string on a plain CT because it is full of clot."],
  ["CT venogram", "A CT taken when injected contrast has reached the veins, about 45 seconds after the injection."],
  ["D-dimer", "A breakdown product of clots in the blood. It is raised in everyone after a birth."],
  ["Dense triangle", "The back end of the superior sagittal sinus, bright on a plain CT because it holds clot."],
  ["Direct oral anticoagulants", "Newer blood thinners taken as tablets: apixaban, dabigatran, edoxaban, rivaroxaban."],
  ["Dura", "The tough outer sac around brain and spinal cord. It holds the spinal fluid."],
  ["Eclampsia", "A seizure in pregnancy or in the weeks after, in an illness of the mother’s blood vessels with high blood pressure."],
  ["Edema", "Too much water in a tissue."],
  ["Empty delta", "After contrast, a triangle with bright walls and a dark center: a sinus with a clot inside."],
  ["Enoxaparin", "A heparin given under the skin. 40 mg once a day prevents clots; 1 mg per kilogram twice a day treats them."],
  ["Epidural", "Pain relief for a birth: a thin tube beside the sac that holds the spinal fluid. The needle for it can go through that sac by accident."],
  ["Extinction", "A touch on one side is missed when both sides are touched at the same time."],
  ["Factor V Leiden", "A common inherited change in a clotting factor. One copy raises the risk of clots a little."],
  ["False localizing sign", "A finding that points to one place although the lesion is somewhere else."],
  ["Ferritin", "The blood test for the iron stores. Low means empty."],
  ["FLAIR", "An MRI picture that shows swelling and scars bright and spinal fluid dark."],
  ["Frisén grade", "A scale from 0 to 5 for swelling of the optic disc."],
  ["Glasgow Coma Scale", "Eyes, speech and movement, scored together from 3 (no response) to 15 (awake and oriented)."],
  ["Hematocrit", "The share of the blood that consists of red cells, in percent."],
  ["Hounsfield unit", "The measure of density on a CT: water 0, brain 30 to 38, fresh clot 60 to 80, bone several hundred and more."],
  ["Idiopathic intracranial hypertension", "Raised pressure in the head without a cause. The veins must have been looked at first."],
  ["INR", "How long the blood takes to clot, compared with normal (1.0). The target on warfarin is 2 to 3."],
  ["Lochia", "What still flows from the uterus in the weeks after a birth."],
  ["Lupus anticoagulant", "An antiphospholipid antibody found with a clotting test. It cannot be read on heparin or warfarin."],
  ["Midline shift", "How far a swelling on one side has pushed the middle of the brain, in millimeters."],
  ["Modified Rankin score", "Disability from 0 (none) to 6 (dead). 0 to 1: free of disability. 0 to 2: independent."],
  ["MRC grade", "Muscle strength from 0 (nothing) to 5 (normal). 3: just lifts against gravity."],
  ["Naloxone", "The antidote to opioids. It works within minutes."],
  ["Papilledema", "Swelling of the optic discs caused by raised pressure in the head."],
  ["Parasagittal", "Beside the midline, near the top of the brain."],
  ["Postpartum", "After a birth. The first six weeks are also called the puerperium."],
  ["Preeclampsia", "High blood pressure in pregnancy or after a birth, with signs from kidneys, liver, blood or brain."],
  ["PRES", "Posterior reversible encephalopathy syndrome: swelling at the back of both hemispheres, for example in eclampsia."],
  ["Protamine", "The antidote to heparin. It works only in part against enoxaparin."],
  ["Relative infant dose", "The dose a nursed child receives per kilogram, as a share of the mother’s dose per kilogram. Under 10% is usually accepted."],
  ["Reversible vasoconstriction", "Arteries of the brain that go into spasm for weeks, often after a birth, with repeated thunderclap headaches."],
  ["Superior sagittal sinus", "The large vein along the midline, from the forehead over the top to the back of the head."],
  ["SWI", "An MRI picture that shows blood and clot as black."],
  ["T1 and T2", "Two basic kinds of MRI picture. On T1 water is dark, on T2 it is bright. A clot of more than about five days is bright on T1."],
  ["Tranexamic acid", "A drug that keeps clots from dissolving. It is given for heavy bleeding after a birth."],
  ["Transverse and sigmoid sinus", "The channels on each side that lead blood from the back of the head to the jugular vein in the neck."],
  ["Venous infarct", "Brain that swells, and often bleeds, because its vein is closed. It is more often reversible than an arterial infarct."],
  ["Warfarin", "A tablet that slows the making of clotting factors. It needs days to work, and blood tests to set the dose."]
],

faq: [
  ["Why give heparin when the CT shows blood?", "The blood is there because it cannot leave. The evidence is small and points one way: 8 of 10 people recovered fully with heparin and 1 of 10 without it, and of 40 people with a bleed 4 of 27 died with heparin and 9 of 13 without[@Einhaupl1991]. All trials together, 79 people: relative risk of death 0.33 (95% CI 0.08 to 1.21)[@Coutinho2011]."],
  ["Is eclampsia excluded? Could she have both?", "Nothing excludes it. Late eclampsia exists[@AlSafi2011], and a mild pressure and normal blood tests are common in it. The scan gave a better explanation for the seizure, and the MRI showed no swelling at the back, which 46 of 47 women with eclampsia had[@Brewer2013]. The two illnesses can occur together, so obstetrics kept the numbers that would restart magnesium."],
  ["Did the epidural or the patch cause the clot?", "The puncture made it more likely, although 319 of 320 women with such a headache had neither a clot nor a bleed under the dura[@Guglielminotti2019]. Whether the patch itself adds anything is not known[@Poteau2023]."],
  ["Did the pill or the bleeding drugs at the birth do it?", "Hardly. The pill raises the risk while it is taken (odds ratio 7.59, 95% CI 3.82 to 15.09)[@Amoozegar2015]; she had stopped 14 months before. She received no tranexamic acid. In 20,060 women it did not lead to more clots when given for bleeding after a birth[@Woman2017]."],
  ["Why not open the vein with a catheter at once?", "In the only randomized trial it added nothing: 67% with it and 68% without were free of disability after a year, and 12% and 3% had died (P = 0.20)[@Coutinho2020]. It is kept for people who get worse on full treatment, or who cannot have a blood thinner[@SaposnikMS2024]."],
  ["How long should she be treated? Would longer be better?", "The usual range is 3 to 12 months when a passing cause is known[@Saposnik2024]. A lasting cause goes with more new clots (hazard ratio 2.59, 95% CI 1.29 to 5.22)[@AlKasab2025]. A trial of short against long treatment has shown no advantage of 12 months so far; this is a conference report[@AguiarDeSousa2026]."],
  ["Does the sinus have to be open before the drug stops?", "Nobody knows. In one cohort 37% of the veins were fully open at the last visit, 48% partly and 15% not at all[@Yaghi2022]. The American statement leaves the question open[@SaposnikMS2024]. Sofia’s right transverse sinus was a thin channel, and warfarin still stopped at month 6."],
  ["When can warfarin start after a bleed?", "By expert opinion, when the bleed is stable on a second scan. Hers was unchanged on Day 2, and the first tablet followed that evening. Both drugs overlap for at least five days, and until the INR is 2.0 or more twice in a row."],
  ["Does everybody with this clot need an antiseizure drug?", "No. People with a first seizure and a lesion do: 1 of 148 had another seizure with a drug, 25 of 47 without[@Ferro2008]. Without a first seizure no group had a risk high enough to justify it[@Lindgren2020]."],
  ["Which drugs and tests are safe while she breastfeeds?", "Enoxaparin and warfarin: yes[@LactMedEnoxaparin @Orme1977]. Levetiracetam: yes, watch the child for sleepiness[@Tomson2022]. Contrast for CT or MRI: no pause is needed[@Webb2005]; less than 0.04% of a gadolinium dose reached the milk[@KubikHuch2000]. Apixaban: choose another drug[@Hirsh2026]."],
  ["Why not bring the pressure down to 120?", "No trial supports it here. Swollen tissue under a high venous pressure needs a good arterial pressure to be fed at all. She was treated only above 160/110, and she settled at 128/78 by herself. This is expert opinion."],
  ["Do steroids help against the swelling?", "Not in this illness. In a registry of 624 people they did not improve the outcome (odds ratio for a poor one 1.7, 95% CI 0.9 to 3.3), and in people without a lesion it was worse with them (4.2, 1.6 to 11.6)[@Canhao2008]."],
  ["Will her sight recover?", "It did. In general 13 to 27% have some loss of vision at the start[@SaposnikMS2024], and lasting loss comes from discs that stay swollen. So fields are measured at every visit until the discs are flat, and again after that."],
  ["Is it a different illness after a birth?", "The same illness with a louder start. Among women of 18 to 45 in one registry, 16 of 38 had a seizure after a birth (42%) against 70 of 335 others (21%), and 55% against 36% had a bleed[@Fang2022]."],
  ["Does the bleed make the outlook worse?", "Yes. A bleed on the first CT went with more death and dependence (hazard ratio 1.9)[@Ferro2004]. The treatment is the same."],
  ["Which clotting tests are worth sending?", "Two antiphospholipid tests before the first treatment dose, and again after 12 weeks. A positive result can change the drug and the duration[@Shu2022]. The European guideline does not suggest routine screening for inherited traits[@Ferro2017]."],
  ["Does she need an angiogram later, to look for a fistula?", "Not as a routine. In 112 people scanned six months after the clot there was no new dural fistula, an abnormal link between an artery and a sinus[@Ferro2020]. In a cohort of 1,218 people 2.4% had one[@SaposnikMS2024]. A new whoosh in the ear is a reason to look."],
  ["Can she have another baby?", "Yes. Another clot in the brain’s veins occurred in 9 of 1,000 later pregnancies (95% CI 3 to 33)[@AguiarDeSousa2016]. She takes enoxaparin once a day from the positive test until six weeks after the birth."],
  ["Was the CT misread?", "It was read with the question that was asked. Without contrast a clot is seen in about four of five people, and only by those who look for it[@SaposnikMS2024]. The remedy is cheap: phone the reader and say what you found at the bedside."]
]
});
