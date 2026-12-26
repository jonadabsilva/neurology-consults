/* The teaching path of the case "Found at 6 a.m., not speaking": path, slides, quiz, glossary, questions.
   Numbers of the patient: dossiers/stroke.facts.md. Published numbers: checked against the PubMed abstracts, with [@Key] beside them. */
CASEPACK({ id: "stroke",

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The strip at the top of the chart shows the time in the case.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology team on call. The page came at 07:05, three minutes after he was brought in."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 07:05", k: [["Last known well", "8 h 05 min"], ["Door", "3 min"]] } },
    say: "Ernesto Vidal is 67, a retired city bus driver who repairs old radios. At ten past six his wife found him on the edge of the bed, silent, his right arm hanging. He was last normal at eleven, so the page calls him out of the window: too late for the drug that dissolves clots. The plan: a plain CT (no contrast, made to look for blood), the stroke unit, an MRI at 10:30. The list on the right is yours. Write down what you think of.",
    ask: "If this plan is wrong, what does he lose while he waits for the MRI?",
    consider: [
      "Speech and the right hand, if living brain is waiting behind a blocked artery.",
      "Nothing, if the damage is complete, or if this is no stroke.",
      "The page answers with a time of night. It says nothing about the state of his brain.",
      "Low sugar can look like this, and glucose cures it within minutes. His was 151 in the ambulance and 148 at the door."
    ],
    faq: [
      ["How often is a stroke found on waking?", "In 37 studies with 196,744 people, 23.1% of ischemic strokes (95% CI 21.1 to 25.1%)[@Zhao2026]."],
      ["What was good about this page?", "The fingerstick was done, bleeding was the next question, and somebody asked for help within three minutes. The day team had taken over at seven, and the order set “more than 6 hours” had opened by itself."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: Carmen tells the night",
    act: { hx: ["hx-found", "hx-lkw", "hx-proof", "hx-night", "hx-night2", "hx-base", "hx-thinner", "hx-metal"] },
    say: "He cannot tell you, so his wife Carmen does. At eleven they lay in bed and talked about Sunday lunch. Around four she heard his slippers, the toilet, and his slippers again. At ten past six she put the light on. The questions with an answer are open on the page. The rest in one line: no convulsion, no headache, no fall, no fever, no bleeding.",
    ask: "Which of her sentences carry a clock time that you could defend?",
    consider: [
      "Eleven o’clock: she saw him and he spoke. His text message of 22:41 supports it.",
      "“I heard him at four” needs two more questions. Did you see him? Did he speak? No, and no.",
      "No blood thinner, no bleeding, no operation in three months: a clot-dissolving drug would still be possible.",
      "Before last night he managed everything alone. The modified Rankin scale runs from 0 (no symptoms) to 6 (dead). His was 0.",
      "A metal splinter was taken out of his left eye in 1994. The MRI desk will ask about it."
    ]
  },
  {
    id: "p-night", phase: 1, slide: "night", t: 0.5, title: "Question 1: the time you write down",
    say: "Every stroke alert begins with one question: when was he last known well? That is the last moment somebody saw or heard him behave normally. Put the flag on the line.",
    ask: "Where do you plant the flag: 22:41, 23:00, 03:58 or 06:10?",
    consider: [
      "23:00. Carmen saw him and heard him speak.",
      "The steps at four hint at a later start. Nobody saw his face or his arm, so they cannot be the time you write down."
    ],
    faq: [
      ["What is the middle of the sleep good for?", "Trials needed a starting point for people who wake up with a stroke. EXTEND took them up to 9 hours after the middle of their sleep[@Ma2019], 02:35 for him."]
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 0.5, title: "Examination: one word",
    act: { ex: ["ge-look", "la-fluency", "la-comp", "la-name", "la-spanish", "la-auto", "la-attn"], hx: ["hx-lang"], clock: { t: "Day 0, 07:09", k: [["Last known well", "8 h 09 min"], ["Door", "7 min"], ["Glucose", "148"]] } },
    say: "He is awake. Head and eyes are turned to his left, toward the wall. He does not see you when you come in on his right, but he turns when Carmen speaks there. Ask him what happened, in English or in Spanish, and he says “ya… ya”. Then he shakes his head at himself and hits the mattress.",
    ask: "The first note says “not oriented”. Which word would you write?",
    consider: [
      "Aphasia: the loss of language while attention is kept. A confused man drifts away from the question. Ernesto stays with it, and he knows that his answer is wrong.",
      "Nonfluent aphasia: few words, and each one costs him effort. In a birthday song two words come out clearly, because learned phrases can survive when chosen words are gone.",
      "“Ya” is his everyday word for “done”. It is the one that is left.",
      "He does not see to his right, yet he turns to a voice or a touch there. The sight is lost, the interest is not: a cut in the visual field, and no neglect."
    ]
  },
  {
    id: "p-pairs", phase: 1, slide: "pairs", t: 1, title: "Try it yourself: thirty seconds with one word",
    say: "Work in pairs. One of you is Ernesto, and the only word you have is “ya”. The other has thirty seconds to find out what he understands, what he sees, and which side is weak. If you are alone, write down three things you could test without an answer in words.",
    ask: "What can you still test in someone who has one word?",
    consider: [
      "Understanding: yes-or-no questions that he answers with his head. Ernesto got 4 of 6 right.",
      "Sight, with a quick hand from each side. Strength: lift both arms and let go. Feeling: pinch, and watch the face."
    ]
  },
  {
    id: "p-score", phase: 1, slide: "score", t: 1, title: "Score him before the chart does",
    act: { ex: ["ni-1b", "ni-2", "ni-3", "ni-5b", "ni-9"] },
    say: "The NIH stroke scale is a list of fifteen small tests, from 0 to 42 points. Five of them decide today, and we do those: two questions, gaze, visual fields, right arm, language. Score what you see the first time, and do not coach him.",
    ask: "How many points does he have? Say a number before the last step.",
    consider: [
      "17 of 42. The right arm takes the most, 3 points.",
      "The other ten in one line: awake, one of two commands, face 2, right leg 2, touch 1, the one word slurred 1. His left side is strong, and he neglects nothing.",
      "Someone who cannot answer because of aphasia gets 2 points for the two questions. One loss is counted several times.",
      "Write it down item by item. Tomorrow a bare 17 cannot be compared with anything."
    ],
    faq: [
      ["How well does the scale find a blocked large artery?", "In 1,085 people seen within 6 hours, gaze had the highest odds ratio (9.6, 95% CI 6.8 to 13.6), ahead of the arm, aphasia or neglect, and the visual fields. At their best cut-off, all scores missed at least 1 in 5 blocked arteries[@Heldner2016]."],
      ["And the short score of the ambulance?", "The paramedic gave him 5 of 5 on the Los Angeles Motor Scale: face, arm, grip. That is why the ambulance passed a nearer hospital and came here. It stood on the run sheet, unread."]
    ]
  },
  {
    id: "p-where", phase: 1, slide: "where", t: 1, title: "Five places behind the points",
    act: { ex: ["ni-4", "ni-6b", "ni-total"] },
    say: "The total says how much is lost. The items say where. Before each step, ask yourself which piece of the left hemisphere does this job.",
    ask: "Which of the five places would you not have guessed?",
    consider: [
      "Perhaps the leg. Its area lies on the inner side, with another artery, and only the fibers that leave it pass through the damage.",
      "Or the view to the right. The visual cortex is healthy. The fibers that lead to it are cut off on their way."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: the artery",
    say: "Outer surface and depth, front and back, all on the left side. One finger for A, two for B, three for C, four for D.",
    ask: "Vote. Five places are hit. Where is the clot?",
    consider: [
      "Most likely in the trunk of the left middle cerebral artery. Its branches run over the surface, and its deep twigs leave from the trunk itself.",
      "The carotid end is the one to respect: if the neighbor lends no blood, the leg goes as well. Only the pictures can exclude it.",
      "A small deep stroke weakens face, arm and leg. It does not take words, sight and gaze."
    ]
  },
  {
    id: "p-list", phase: 1, tab: "exam", t: 0.5, title: "Quick checks, and what they did to the list",
    act: { rp: "engine", stop: ["st-lisin", "st-metf", "st-asa"], ex: ["ge-glucose", "ge-bp", "ge-mouth", "mo-move", "cn-pup", "ne-carotid", "ca-heart", "ca-pulse"], ord: ["ecg", "nur-iv", "nur-npo"], clock: { t: "Day 0, 07:15", k: [["Last known well", "8 h 15 min"], ["Door", "13 min"], ["NIHSS", "17"]] } },
    say: "Quick checks for illnesses that look like this and are treated differently: low sugar, a seizure, a torn artery, an infected heart valve. All of them are quiet. The panel on the right is a small teaching model. It counts what each finding speaks for and turns the sum into percentages. Two lines lead it, and they name the same artery.",
    ask: "What separates these two lines, and which test could tell them apart?",
    consider: [
      "One says that the brain behind the artery is still alive. The other says that it is too late. The model gives both nearly the same number, because nothing at the bedside can tell them apart.",
      "Glucose 148, clean tongue, no jerk in a full minute: low sugar is out, and a seizure is unlikely.",
      "Equal pupils, nothing to hear or to hurt over the neck, no murmur. Neck, nails and the other pulses are normal too.",
      "Five early beats in one minute. Keep them in mind."
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: the next ten minutes",
    say: "07:16. The plain CT is booked, and he leaves the room in one minute. The CT desk is on the phone with you, and the page still asks for an MRI at 10:30.",
    ask: "Vote. What do you ask for?",
    consider: [
      "Three questions wait: is there blood, is an artery blocked, is the tissue alive?",
      "Creatinine came back at 07:46, after the decision had been made."
    ],
    faq: [
      ["Is contrast safe before the creatinine?", "In 14 studies with 5,727 people who had these scans for a stroke, 3% had a kidney injury (95% CI 2 to 4%), and 3 of 4,373 needed dialysis. The rate was no higher than after a plain CT[@Brinjikji2017]. Metformin delays nothing. It is paused if the kidney function is very low or has just fallen[@Davenport2020]."],
      ["Why not MRI, if it shows an infarct better?", "It does, and it takes longer. At this hour the question is which tissue can be saved, and CT answers it."]
    ]
  },
  {
    id: "p-order", phase: 1, tab: "orders", t: 1, title: "Two order sets, one signature",
    act: { ocat: "set:s-alert", hold: { until: "p-mri", ids: ["mri-brain-wo"] }, clock: { t: "Day 0, 07:16", k: [["Last known well", "8 h 16 min"], ["Scanner", "free now"]] } },
    say: "The set that opened by itself is called “Stroke alert, more than 6 hours”. It holds a plain CT, an MRI and a bed. There is no artery in it. The other set is called “Stroke alert, any hour”. Pend both and compare the lists and the prices.",
    ask: "Which set do you sign, and what does the difference buy?",
    consider: [
      "About $512 against $919 at Medicare rates. The difference buys pictures of the arteries and of the tissue, and a call to the team that could open an artery.",
      "The name of an order set is a decision that somebody made in advance. This one was made with a clock."
    ],
    done: "By phone at 07:16: arteries and perfusion added to the plain CT."
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 0.5, title: "Question 4: find it yourself",
    act: { ord: ["ct-head", "cbc", "type-screen", "c-interp"], hold: { until: "p-cta", ids: ["cta-hn"] }, clock: { t: "Day 0, 07:24", k: [["Last known well", "8 h 24 min"], ["Door", "22 min"], ["Blood on the CT", "none"]] } },
    say: "07:24. The radiology resident reads the CT at the console: “No blood, no mass.” That is correct. One thing on this slice still does not belong there.",
    ask: "Where would you point?",
    consider: [
      "At the white line on his left side, where the middle cerebral artery begins. It is 12 mm long.",
      "A dense artery is a clot until shown otherwise. An artery that looks normal proves little: about half of the blocked ones do[@Mair2015]."
    ],
    faq: [
      ["Could the white line be calcium, or thick blood?", "Both can imitate it. Calcium lies in the wall and is usually brighter. Thick blood makes the arteries dense on both sides. His is dense on one side, where the examination pointed."]
    ]
  },
  {
    id: "p-aspects", phase: 2, slide: "aspects", t: 1.5, title: "The plain CT, scored by the room",
    say: "The clot shows where the blood stops. ASPECTS, a score for the plain CT, asks what the tissue has done since. It cuts the territory of the middle cerebral artery into ten regions. Each region that has lost its normal gray costs one point.",
    ask: "Compare left with right, region by region. Which ones are lost?",
    consider: [
      "The insular ribbon and the lentiform nucleus. Eight of ten points are left.",
      "The caudate nucleus and region M6 are a little darker too, about 3 units. Some readers would call them lost and say 6. So one or two points should not decide.",
      "The narrow window changes no number. It spends all the grays on brain."
    ],
    faq: [
      ["How far can the score be trusted?", "Two experienced readers agreed well on the total and only moderately when it was cut at 7 (kappa 0.53, 155 people)[@Gupta2012]. Fifteen other readers did little better[@Farzin2016]. Do not let one point decide."]
    ]
  },
  {
    id: "p-cta", phase: 2, tab: "imaging", t: 0.5, title: "07:27: follow the arteries",
    act: { release: ["cta-hn"], hold: { until: "p-ctp", ids: ["ctp", "coag", "c-pharm", "cmp", "trop", "etoh"] }, viewer: { order: "cta-hn", series: "cta", world: [0, 3, -18], findings: false }, report: ["ct-head", "cta-hn"], clock: { t: "Day 0, 07:27", k: [["Last known well", "8 h 27 min"], ["ASPECTS", "8 of 10"]] } },
    say: "The same table, contrast through the left elbow. Turn the arteries with the mouse. These pictures begin at the base of the skull; the report covers the neck as well.",
    ask: "Follow the middle cerebral artery on both sides. Where does one of them stop, and is there contrast beyond the gap?",
    consider: [
      "The left one stops 12 mm beyond the end of the carotid artery.",
      "Beyond the gap the branches do fill. The blood reaches them from behind, over the surface of the brain, from the neighboring arteries: collaterals.",
      "Mild plaque in both carotid arteries, no narrowing above 50%, no tear."
    ]
  },
  {
    id: "p-silent", phase: 2, slide: "silent", t: 2, title: "What happens behind a blocked artery",
    say: "Behind the clot the flow falls. A little less than half of normal, and the cells fall silent. Less than a quarter, and they die within hours. What reaches them now depends on the side roads. You may have heard that 1.9 million nerve cells die every minute. That is an average. We run the same clot and the same clock three times, with poor, average and good side roads.",
    ask: "Same clot, eight and a half hours. How many milliliters are dead with poor side roads, and how many with good ones?",
    consider: [
      "In the model: more than 80 with poor side roads, about 15 with good ones.",
      "In 28 people waiting for a transfer the dead area grew by a median of 10.1 mL an hour with poor collaterals and 0.9 with good ones[@Guenego2018].",
      "“1.9 million neurons a minute” was computed from a typical stroke of 54 mL that takes 10 hours[@Saver2006]. It describes the brain in the middle.",
      "His branches filled from behind. That is a hint of good side roads, and the next scan measures them."
    ],
    faq: [
      ["So is time no longer brain?", "It is, for each person at their own speed. Among people whose artery was opened, every hour of delay was associated with lower odds of independence (odds ratio 0.81, 95% CI 0.71 to 0.92)[@Saver2016]. The scan tells you whether the clock has already won. You still hurry."],
      ["Is there proof that collaterals matter more than hours?", "In 94 people who received no treatment, the infarct grew by a median of 52.3 cm³ with poor and 0.9 cm³ with good collaterals, and time did not predict it (r = −0.05, P = 0.61)[@Vagal2018]. That is one registry, observed and not randomized."]
    ]
  },
  {
    id: "p-bolus", phase: 2, slide: "bolus", t: 1, title: "Skill: how a perfusion map is made",
    say: "07:31. Contrast goes into the vein, and the scanner takes one picture a second of the same block of brain. This is his real scan. Watch both sides while the arteries fill.",
    ask: "At second 15 the left side is empty. Will it ever fill?",
    consider: [
      "It does, from the far end, and its peak comes 5 seconds after the right one."
    ]
  },
  {
    id: "p-ctp", phase: 2, tab: "imaging", t: 1, title: "07:36: read the maps yourself",
    act: { release: ["ctp"], viewer: { order: "ctp", series: "tmax", findings: false }, report: [], clock: { t: "Day 0, 07:36", k: [["Last known well", "8 h 36 min"], ["Report", "none yet"]] } },
    say: "The maps are on the screen, and nobody has reported them yet. Look at the delay first: bright means that the blood comes late. Then go to the flow at the same place: dark means that hardly any comes.",
    ask: "Which is larger, the part that is late or the part that is empty?",
    consider: [
      "Late: nearly the whole outer side of the left hemisphere, with the areas for speech, face and arm.",
      "Empty: a strip in the depth, around the insula and the lentiform nucleus. These two regions had already lost their gray on the plain CT."
    ]
  },
  {
    id: "p-q5", phase: 2, slide: "q5", t: 1, title: "Question 5: which brain is his?",
    say: "Both maps at the same level. Three brains stood behind the same clot in the model: poor, average and good side roads. He was last known well eight and a half hours ago.",
    ask: "Vote. Which of the three is his?",
    consider: [
      "The third. Late blood is still blood. It has kept most of the territory alive, and silent.",
      "With poor side roads the dark area on the flow map would be nearly as large as the bright area on the delay map."
    ]
  },
  {
    id: "p-lines", phase: 2, slide: "lines", t: 1, title: "From two maps to three numbers",
    say: "A decision needs numbers, and numbers need a line. Two conventions: tissue that the blood reaches more than 6 seconds late is short of blood. Tissue with less than 30 percent of normal flow is counted as lost, and the reports call it the core.",
    ask: "How much is late and still alive?",
    consider: [
      "118 mL late, 14 mL core, 104 mL between them. For every milliliter lost, seven are waiting.",
      "Two trials of 2018, DAWN and DEFUSE 3, chose people for a late treatment by numbers like these. At his age and score he fits both[@Moshayedi2020]."
    ],
    faq: [
      ["Can the core on the map be wrong?", "Yes. It is estimated from flow, it can be too large in the first hours, and programs differ. Here two scans agree: the plain CT had lost its gray in the same two regions."],
      ["What if I draw the lines elsewhere?", "A backup slide lets you move them. At 4 seconds the late area more than doubles and takes in healthy brain on both sides."]
    ]
  },
  {
    id: "p-read", phase: 2, tab: "imaging", t: 0.5, title: "Open the report and watch the list",
    act: { report: ["ctp"], rp: "engine", ord: ["c-nir"], clock: { t: "Day 0, 07:38", k: [["Lost", "14 mL"], ["Late, alive", "104 mL"]] } },
    say: "Since the examination two lines have walked side by side: artery blocked and brain alive, artery blocked and too late. The CT moved them a little, the side roads a little more. Now open the perfusion report and keep your eyes on the panel.",
    ask: "Which line falls when the report opens?",
    consider: [
      "“Artery blocked, infarct complete” falls from about 30 to about 10 percent. No question and no reflex could have done that.",
      "The page was built on this line. It was a fair guess, and ten minutes could test it."
    ]
  },
  {
    id: "p-doors", phase: 2, slide: "doors", t: 0.5, title: "Back to the clock of the page",
    say: "Back to the clock. The page speaks of one door, 4.5 hours after he was last known well. It closed at 03:30, before Carmen woke up. Say which other doors you know, then press once more.",
    ask: "Which doors are open at 07:40, and what does each one ask for?",
    consider: [
      "A clot-dissolving drug chosen by a scan, up to 9 hours after the middle of the sleep[@Ma2019]. 02:35 plus nine is 11:35.",
      "Thrombectomy, a catheter that takes the clot out, up to 24 hours after last known well[@Nogueira2018 @Albers2018]. For him that is 23:00 tonight.",
      "Both ask for the same thing: living brain behind the blocked artery."
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1.5, title: "07:40: what do you do?",
    act: { clock: { t: "Day 0, 07:40", k: [["Late, alive", "104 mL"], ["Catheter team", "in 30 min"]] } },
    say: "The emergency physician asks again: stroke unit and MRI? The catheter team can start in thirty minutes. The pharmacist has the drug in hand. Carmen is his health care agent, and she is standing beside you.",
    ask: "Choose, and name the one number that decides it for you.",
    consider: [
      "The team chose thrombectomy, without a drug before it. The number was 104: milliliters of brain that were late and alive.",
      "Why no drug as well? The catheter team was thirty minutes away. After 4.5 hours, two trials could not show a gain from a drug before the catheter[@Albers2024 @Xiong2026].",
      "An MRI first would have cost 20 to 40 minutes and answered no open question.",
      "Carmen signed after eight minutes. Ernesto nodded when she told him, and the note calls that assent, because consent needs more than a nod."
    ],
    faq: [
      ["What does the guideline of 2026 say?", "Thrombectomy is recommended for selected people with a blocked large artery within 24 hours of last known well, with the strongest class of recommendation[@Albers2026]. Who counts as selected stands in the full text[@Prabhakaran2026]."],
      ["What if Carmen could not be reached?", "Without treatment most people like him stay dependent, and waiting costs brain. That is an emergency exception to consent, usually written down by two physicians."]
    ]
  },
  {
    id: "p-clock", phase: 2, slide: "clock", t: 1, title: "Where the window came from",
    act: { dispo: "evt" },
    say: "“Out of the window” came from good trials. In people chosen mostly by the clock, the benefit of opening the artery shrank with every hour, and after 7 hours and 18 minutes it could no longer be shown. Then other trials chose people by their scan.",
    ask: "In people chosen by the scan, do you expect the benefit after 12 hours to be smaller or larger than before?",
    consider: [
      "Larger: a common odds ratio of 5.86 at 12 to 24 hours, against 1.76 at 6 to 12 hours (P for interaction 0.0087)[@Jovin2022].",
      "Whoever still has living tissue after 12 hours is losing it slowly. In each single person tissue still dies while we talk."
    ]
  },
  {
    id: "p-hundred", phase: 2, slide: "hundred", t: 1.5, title: "One hundred people like him",
    say: "One hundred people like him: a large artery blocked, last known well 6 to 24 hours ago, and a scan that shows tissue to save. First with medicines alone.",
    ask: "How many of the hundred live independently after three months? Guess. Then tell Carmen the result in two sentences, without a percent sign.",
    consider: [
      "“With medicines alone, one or two of ten people like him live on their own again. With the catheter, nearly five of ten.”",
      "“In about five of a hundred the brain bleeds and they get worse. With medicines alone that happens to three.”",
      "She had one condition: do not leave him in a bed where he cannot talk. She can weigh these sentences against it."
    ],
    faq: [
      ["Can two small trials be trusted?", "Both stopped early because of the benefit, and that can inflate an effect. Six trials pooled, 505 people: 45.9% against 19.3% lived independently. No difference in deaths or in bleeding could be shown[@Jovin2022]."],
      ["Who is not covered by these numbers?", "People who needed help before the stroke were mostly kept out. People with a large core have newer trials, and the last patient of today."]
    ]
  },
  {
    id: "p-q6", phase: 2, slide: "q6", t: 1, title: "Question 6: change one thing",
    say: "Change one thing. The same man, the same scan, another hospital: no catheter team, and snow has closed the road and grounded the helicopter. It is 07:40.",
    ask: "Vote. What do you do?",
    consider: [
      "Tenecteplase, a drug that dissolves clots, as one injection. Ernesto did without it only because a catheter team stood ready.",
      "He takes lisinopril and his insula is injured, so his tongue may swell[@Hill2003]. Watch it, and have the airway plan ready."
    ],
    faq: [
      ["Then why did Ernesto not get the drug as well?", "The catheter team was 30 minutes away. Between 4.5 and 24 hours a drug before thrombectomy did not improve the outcome: TIMELESS, common odds ratio 1.13 (95% CI 0.82 to 1.57)[@Albers2024]; TNK-PLUS, 44.2% against 43.2% independent, with bleeding in 5.1% against 2.6%[@Xiong2026]."],
      ["Does that also hold before 4.5 hours?", "No. In the early window the drug comes first unless something forbids it. Two trials could not show that the catheter alone is as good[@Fischer2022 @Suzuki2021], and in BRIDGE-TNK more people were independent with tenecteplase first (52.9% against 44.1%)[@Qiu2025]."],
      ["What does the guideline say about late lysis?", "Up to 9 hours, or after waking with a stroke, if a scan shows tissue to save. Up to 24 hours in selected people with a blocked large artery who cannot have thrombectomy[@Gonzalez2026]."]
    ]
  },
  {
    id: "p-evt", phase: 3, slide: "evt", t: 1.5, title: "08:12: the way to the clot",
    act: { ord: ["c-anes", "c-nrad"], hold: { until: "p-dsa", ids: ["thrombectomy"] }, clock: { t: "Day 0, 08:41", k: [["Last known well", "9 h 41 min"], ["Door", "99 min"]] } },
    say: "08:12, light sedation, a needle in the right groin. A short tube stays in the artery there, the sheath, and everything else travels through it. From the groin it is 84 centimeters to the clot.",
    ask: "How would you get hold of a clot from there: push it on, dissolve it, suck it out, or pull it?",
    consider: [
      "Two at once: a wire cage (stent retriever) holds the clot from inside, and a wide catheter sucks at its near end.",
      "Suction first or cage first made no difference in 270 people: 52% and 50% independent[@Turk2019]."
    ],
    faq: [
      ["Why sedation and no general anesthesia?", "He was calm and protected his airway, and sedation saves minutes. In three single-center trials with strict pressure rules, general anesthesia did at least as well (common odds ratio 1.58, 95% CI 1.09 to 2.29)[@Schonenberger2019]. What harms is a fall in pressure while the artery is still closed."],
      ["Should a lytic go into the artery afterwards?", "The trials disagree. Two found more people with little or no disability: 40.5% against 26.4% with tenecteplase[@Miao2025], 57.5% against 42.5% with alteplase[@Renu2026]. In the first no secondary outcome agreed, and in the second more people died (12.1% against 6.4%). Two others found no gain: 49.1% against 44.1% with tenecteplase[@Huang2025], 45.1% against 40.2% with urokinase[@Liu2025]. It is not standard."]
    ]
  },
  {
    id: "p-dsa", phase: 3, tab: "imaging", t: 1, title: "08:41: grade the last run yourself",
    act: { release: ["thrombectomy"], hold: { until: "p-clinic", ids: ["clot-path"] }, viewer: { order: "thrombectomy", series: "lat2", findings: false } },
    say: "The last run from his left side, second by second. The large branches are back. Every procedure ends with a grade: how much of the territory behind the clot fills again? At 08:46 he moved the fingers of his right hand. At 09:10 he said “agua”.",
    ask: "Half of it, nearly all, or all? One small branch comes late: where is it?",
    consider: [
      "Nearly all, about 95 percent. The late branch lies behind, over the parietal lobe. It stands filled at 4 to 6 seconds, when the branches around it are already empty.",
      "The scale is called eTICI. 0: nothing. 2b: half or more. 2c: 90 to 99 percent. 3: all of it. This is a 2c.",
      "Of 729 people in the first trials 31% reached 2c or 3. The higher the grade, the better they did after three months[@Liebeskind2019]."
    ]
  },
  {
    id: "p-q7", phase: 3, slide: "q7", t: 1, title: "Question 7: the pressure",
    act: { hold: { until: "p-strip", ids: ["nur-glucose", "tx-insulin-ss", "tx-mivf", "nur-scd", "nur-io"] }, clock: { t: "Day 0, 09:30", k: [["Artery open for", "49 min"], ["NIHSS", "9"], ["Pressure", "172/90"]] } },
    say: "09:30, neuro ICU. His score has gone from 17 to 9. The nurse reads out 172 over 90, and there is a drug in the drawer.",
    ask: "Vote. What do you order?",
    consider: [
      "A range, and no drug as long as he stays inside it: systolic 140 to 180 for 24 hours.",
      "Four trials lowered the goal after the artery had been opened. None helped, and two were stopped early because of safety concerns."
    ],
    faq: [
      ["And if the artery had stayed closed?", "Then the pressure feeds the side roads. Without lysis and without thrombectomy the guideline tolerates up to 220/120[@Powers2019]."],
      ["What about above 180?", "All four trials kept the higher group at or below 180 or 185[@Yang2022 @Nam2023 @Mistry2023 @Mazighi2021]. A higher goal has not been tested. Labetalol or nicardipine was ordered for that case and never needed."]
    ]
  },
  {
    id: "p-alarm", phase: 3, tab: "notes", t: 0.5, title: "22:40: an alarm",
    act: { note: "n-night", ord: ["c-nicu", "nur-neuro-q1h", "swallow-screen"], hold: { until: "p-journey", ids: ["nur-bp-goal", "nur-tele", "mg"] }, clock: { t: "Day 0, 22:40", k: [["Artery open for", "14 h"], ["NIHSS", "6"], ["Pressure", "148/86"]] } },
    say: "At two in the afternoon he coughed on a glass of water, so he is still fasting. At 22:40 the monitor calls. The night nurse writes down what the strip shows, leaves the name open, and calls.",
    ask: "What would you name it, and what do you do about it tonight?",
    consider: [
      "Narrow beats, no pattern in the gaps, no P waves that anyone can find. In the morning two people will read the strip together.",
      "He feels well, 148/86, and his score has not changed. Nothing here needs a drug at this hour.",
      "Fourteen hours after the procedure, and no picture of the brain since then: nothing that thins the blood tonight. The resident checked potassium and magnesium, and wrote down start and stop."
    ]
  },
  {
    id: "p-strip", phase: 4, slide: "strip", t: 0.5, title: "Day 1, 07:40: read the strip",
    act: { hx: ["hx-kiosk", "hx-palp", "hx-fam2", "hx-snore"], ord: ["lipid", "a1c"], hold: { until: "p-journey", ids: ["c-cards"] }, clock: { t: "Day 1, 07:40", k: [["NIHSS", "5"], ["Episode", "3 h 10 min"], ["New scan", "none yet"]] } },
    say: "Morning rounds with cardiology. Two strips lie on the table, one from the emergency department and one from the night. A normal beat begins with a small wave, the P wave, and the distances between beats are equal.",
    ask: "Which strip is from the night, and what is the rhythm called?",
    consider: [
      "Atrial fibrillation: no P waves, no two equal distances. 3 hours and 10 minutes, and it stopped by itself.",
      "The slips from the pharmacy hung on the refrigerator door. His father had his stroke at 71. Nobody had put the two together.",
      "The cardiology note gives him 5 points on the CHA₂DS₂-VASc score. It adds up what makes a stroke more likely with this rhythm: his pressure, his age, his diabetes, and 2 for the stroke itself."
    ],
    faq: [
      ["How often does the monitor find it?", "In 32 studies of people after a stroke, in 11.5% (95% CI 8.9 to 14.3%)[@Kishore2014]. With several methods in a row, in 23.7% (17.2 to 31.0%)[@Sposato2015]."],
      ["Would the pharmacy slip have been enough to treat him?", "No. It should have bought him an ECG and a longer recording."]
    ]
  },
  {
    id: "p-journey", phase: 4, slide: "journey", t: 1.5, title: "Where the clot was made",
    say: "So the clot did not grow in his brain. This is the road it took.",
    ask: "From the arch of the aorta three large branches go up. Which one leads to speech?",
    consider: [
      "The second, the left common carotid. At the top the middle cerebral artery continues in the same direction, so a clot goes straight on.",
      "In people without rheumatic valve disease 201 of 222 clots in the left atrium (91%) began in the appendage, a blind pouch[@Blackshear1996].",
      "His left atrium is moderately enlarged."
    ],
    faq: [
      ["Are we sure that it came from the heart?", "Nobody saw it travel. No narrowing was left behind, the plaque in the neck is mild, and the rhythm was there on the first night."]
    ]
  },
  {
    id: "p-mri", phase: 4, tab: "imaging", t: 0.5, title: "Day 1, 09:20: the MRI of the page",
    act: { release: ["mri-brain-wo"], viewer: { order: "mri-brain-wo", series: "dwi", world: [0, -3, 4], findings: false }, clock: { t: "Day 1, 09:20", k: [["Artery open for", "24 h"], ["NIHSS", "4"], ["Orbits", "clear"]] } },
    say: "The MRI that the page asked for, one day later. On this sequence, diffusion, a fresh infarct is white.",
    ask: "What is white, and what is not white that you were afraid for?",
    consider: [
      "White: the left insula, the lentiform nucleus, and fibers above them. 18 mL.",
      "Spared: the cortex for speech, face and hand.",
      "No blood on SWI, the sequence that shows blood best, as black. This decides what may start tomorrow.",
      "Two more names in the report: ADC is dark where the white is fresh, and FLAIR shows damage that is hours to years old."
    ]
  },
  {
    id: "p-saved", phase: 4, slide: "saved", t: 0.5, title: "The same slices, one day apart",
    say: "The perfusion result of Day 0, and the MRI of Day 1. The blue line on the MRI marks the area that was short of blood.",
    ask: "How much of the area inside the blue line is white the next morning?",
    consider: [
      "18 of the 118 mL. The infarct is 4 mL larger than the core of 07:31. An hour and ten minutes lay between the map and the open artery."
    ]
  },
  {
    id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 8: on which day?",
    act: { hold: { until: "p-talk", ids: ["c-slp", "tx-asa", "tx-apap", "tx-bowel", "tsh", "tte"] } },
    say: "He needs an anticoagulant for life. Too early, and the infarct may bleed. Too late, and the heart may send the next clot. It is Day 1, the infarct measures 18 mL, and the scan shows no blood.",
    ask: "Vote. When does he take the first tablet?",
    consider: [
      "Within four days. Until then he gets one aspirin of 81 mg, after the speech therapist has tested his swallow."
    ],
    faq: [
      ["Would aspirin be enough for good?", "No. Against stroke from this rhythm aspirin and drugs like it take away 22% of the risk, warfarin 64%[@Hart2007]."]
    ]
  },
  {
    id: "p-days", phase: 4, slide: "days", t: 1, title: "What the trials chose",
        say: "First the rule of thumb. Then the trials that tested the day itself.",
    ask: "Which of these windows fits an infarct like his?",
    consider: [
      "ELAN, moderate infarct: within 48 hours, or on day 6 or 7. Difference in events at 30 days −1.2 points (95% CI −2.8 to 0.5)[@Fischer2023].",
      "Four trials pooled: 2.1% against 3.0%, odds ratio 0.70 (95% CI 0.50 to 0.98)[@Dehbi2025].",
      "He began on Day 2 at nine in the morning, 58 hours after he was last known well. That is ten hours later than ELAN’s early group, and well inside the four days of the pooled trials. Aspirin stopped the same day."
    ],
    faq: [
      ["Does the thrombectomy change the day?", "There is no sign of it. In ELAN the effect of an early start did not depend on earlier lysis or thrombectomy[@Wouters2025]."],
      ["Which dose?", "Apixaban 5 mg twice daily. The lower dose needs two of three: age 80 or more, 60 kg or less, creatinine 1.5 mg/dL or more. He has none."],
      ["And an infarct that fills the hemisphere?", "ELAN waited until day 6 or 7 in that group. Among 447 people with a major stroke, 3.7% had an event with the early and 7.0% with the later start; the interval includes no difference (odds ratio 0.52, 95% CI 0.21 to 1.18)[@Goeldlin2024]."]
    ]
  },
  {
    id: "p-talk", phase: 4, slide: "talk", t: 1.5, title: "Two questions from Carmen",
    act: { ord: ["c-pt", "c-ot"], hold: { until: "p-clinic", ids: ["tx-apixaban", "tx-atorva"] }, stop: ["st-ibu"], clock: { t: "Day 1, 16:00", k: [["NIHSS", "4"], ["Swallowing", "soft food"], ["First tablet", "tomorrow, 09:00"]] } },
    say: "Day 1, four in the afternoon. Ernesto sits in his chair, with Carmen and his daughter Lucía beside him. Carmen has not slept, and she has two questions.",
    ask: "Say the first answer aloud. What would you leave out?",
    consider: [
      "Leave out the milliliters and the names of the trials.",
      "Say what nobody knows, and say that nobody knows it.",
      "End with something she can do. Then ask her to tell it back to you."
    ]
  },
  {
    id: "p-first", phase: 4, tab: "mar", t: 0.5, title: "Day 2, 09:00: the first tablet",
    act: { clock: { t: "Day 2, 09:00", k: [["NIHSS", "3"], ["Bleeding", "none"], ["Pressure", "142/78"]] } },
    say: "Nine in the morning. The nurse stands at the bed with the first apixaban. Carmen’s bag of Day 0 held lisinopril, metformin, atorvastatin 20 and a baby aspirin. The ibuprofen for his shoulder was in no bag. Hold that bag against the list of today.",
    ask: "What is new, what is stronger, what comes back, and what is gone for good?",
    consider: [
      "New: apixaban. Stronger: atorvastatin, 80 mg instead of 20. Back since eight o’clock: lisinopril and metformin.",
      "Gone: aspirin, on the morning when apixaban begins. He has no stent and no coronary disease that would ask for both.",
      "Gone for good: ibuprofen. Two weeks of such a drug beside a blood thinner went with 2.5 more serious bleeds per 1,000 people[@Lamberts2014].",
      "The hospital gives the tablet at nine and nine. At home he takes it at eight and eight. Ask Carmen where the evening one will stand."
    ]
  },
  {
    id: "p-clinic", phase: 4, tab: "notes", t: 0.5, title: "Day 90",
    act: { note: "n-clinic", stop: ["st-asa2"], ord: ["tx-lisinopril", "c-sw", "c-cm", "nur-discharge", "nur-driving", "c-ep", "hsat", "tx-cpap", "vf"], clock: { t: "Day 90, 10:30", k: [["NIHSS", "1"], ["LDL", "58"], ["Pressure", "126/74"]] } },
    say: "He walks the dog two miles. He reads slowly and loses words when he is tired. In his words: “The words come, and when I am tired they go to lunch.” The radio for Alma, his granddaughter, is finished. On the Rankin scale from 0 to 6 he is a 1: he has symptoms, and he does what he did before, more slowly.",
    ask: "What does the 1 not tell you, and what would you ask to find out?",
    consider: [
      "That he reads aloud to the dog as homework, and that Carmen still wakes at four and listens. “How are your nights?” is a question for both of them.",
      "Whether he takes the evening tablet. He had missed one, and he says so when nobody scolds.",
      "Why he snores. Carmen had mentioned it when we asked. A sleep test found 21 breathing stops an hour."
    ],
    faq: [
      ["What else do you ask for at three months?", "Mood: 31% of people have a depression at some time after a stroke (95% CI 28 to 35%)[@Hackett2014]. Driving and fatigue."]
    ]
  },
  {
    id: "p-course", phase: 4, slide: "course", t: 0.5, title: "Back to the hundred",
    say: "The hundred people once more, those who were treated. This time you know one of them. He asks you: “Would I be here without it?”",
    ask: "What do you tell him?",
    consider: [
      "“Nobody can say that for one person. Of a hundred people like you, 45 lived on their own after the catheter, and 17 without it.”",
      "He stands among the 26 with no disability. Without the catheter that column held 12.",
      "He may be one of those who gained, or one who would have managed anyway. The trial knows the columns, and not the names."
    ]
  },
  {
    id: "p-q9", phase: 4, slide: "q9", t: 1, title: "Question 9: the patient next door",
    say: "Another morning, and nearly the same page. Read it twice.",
    ask: "Vote. What comes first?",
    consider: [
      "The page says “something for her sugar” and gives no number. His page had one: 148.",
      "A fingerstick costs about three dollars and one minute. This diagnosis can be cured in ten.",
      "After the glucose she still needs a careful look. If one sign stays, the stroke alert goes on."
    ],
    faq: [
      ["And when she is awake again?", "The tablet behind it, glipizide, goes on pushing her sugar down for hours. She eats, stays, and gets a fingerstick every hour."]
    ]
  },
  {
    id: "p-miss", phase: 4, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five sentences from this case. Careful people say them every week.",
    ask: "Which one have you said yourself?"
  },
  {
    id: "p-cost", phase: 4, slide: "cost", t: 0.5, title: "What it cost",
    say: "What the team did, what you ordered in this session, and the shortest list that would have done the job.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "Four tests that would have changed nothing here: an ultrasound of the neck after the CT angiogram, an EEG, an echocardiogram through the esophagus, a clotting panel at 67. Together about $1,100 at Medicare rates.",
      "Never the pictures of the arteries and the tissue."
    ],
    faq: [
      ["Is late thrombectomy worth its price?", "In a Dutch model it cost 16,442 euros for each year of life in good health, and it was cost-effective in 87% of the runs at a limit of 50,000 euros[@Pinckaers2024]. We found no such figure for the United States."]
    ]
  },
  {
    id: "p-debrief", phase: 4, tab: "debrief", t: 0.5, title: "What you did today",
    say: "Your orders beside those of the team, and the questions that would have told the most.",
    ask: "Which question would you ask first next time?"
  },
  {
    id: "p-take", phase: 4, slide: "take", t: 1, title: "Three things to keep",
    say: "Write down your own three first. Then compare.",
    ask: "What will you do differently at the next page like this one?"
  },
  {
    id: "p-q10", phase: 4, slide: "q10", t: 1, title: "Question 10: the last patient",
    say: "One more page. This time the clock is on her side, and the CT is not.",
    ask: "Vote. What do you offer her?",
    consider: [
      "Thrombectomy, together with a plain sentence about what it can give and what it cannot.",
      "Above a core of 150 mL the evidence is thin, most of all after 6 hours[@Sarraj2026]."
    ],
    faq: [
      ["Why does it help if so much is already dead?", "A low ASPECTS counts regions that have begun to change. Some of that tissue can still be saved, and even a smaller infarct can be the difference between a bed and a chair."]
    ]
  },
  {
    id: "p-quiz", phase: 4, slide: "quiz", t: 7.5, title: "Team quiz",
    say: "Fifteen questions, thirty seconds each. One finger for A, two for B, three for C, four for D."
  }
],

slides: [
  { id: "title", cls: "s-navy s-cover", kicker: "Consult · Emergency department", title: "Found at 6 a.m., not speaking",
    html: `<div class="cover-l"><p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“67M found this morning not talking, right side weak. Last normal at 11 last night, so he is out of the window. Plain CT is next. If there is no bleed, can you admit to stroke for an MRI today?”<cite>Emergency Medicine, 07:05</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a man of 67 with gray hair"></figure></div>`,
    notes: "About 42 minutes of case and teaching, then a team quiz of 7 to 8 minutes. One sequence for everything: → moves through chart and slides. Keep every name to yourself until the slides have shown it." },

  { id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Write down a time you can defend</h4><p>And say what it decides, and what it leaves open.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Name the artery at the bedside</h4><p>Then look for it on a plain CT.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Ask the scan what is still alive</h4><p>Choose the treatment, then run the first three days.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask his wife anything, examine him, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>Once you will have a single word left, and thirty seconds.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart." },

  { id: "night", kicker: "Question 1 · plant the flag", title: "When was he last known well?",
    html: `<div data-anim="stroke-night" data-opts='{"only":[0,1,2,3,4]}'></div>`,
    notes: "Let the room call out a time and drag the flag there before you press on. At the last step the page seems to be right. Let the room agree with it." },

  { id: "pairs", kicker: "Try it yourself · 30 seconds in pairs", title: "Ask him anything. He has one word",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"face","person":"stroke","face":"central-r","eyes":"dev-l","yaw":6,"say":[["“What happened this morning?”","“Ya… ya.”"],["“¿Qué pasó, Ernesto?”","“Ya.”"]],"commands":[1,0],"field":"R","numb":"R","tests":["speak","commands","threat","pinch"],"auto":true}'></div>
<div class="sep side"><p class="leadin">One of you may only say “ya”. The other has thirty seconds.</p><h4 class="lab">What works without words</h4>
<ol class="chk"><li data-cur="0"><b>Listen, then switch language.</b> “Ya” in both: the words are lost, and it is no matter of English.</li><li data-cur="1"><b>Show what you want.</b> He closes his eyes. He does not grip.</li><li data-cur="2"><b>A quick hand from each side.</b> No blink from his right.</li><li data-cur="3"><b>A pinch on each side.</b> The frown comes late on the right.</li></ol></div></div>`,
    notes: "Do the pairs first, with the figure on its first state. Thirty seconds, then change roles. Ask one “Ernesto” how it felt. The first note called him “not oriented”." },

  { id: "score", kicker: "Stroke scale · five of fifteen small tests", title: "Give him a number before the chart does",
    html: `<div style="max-width:1400px"><div data-anim="stroke-scale" data-opts='{"stops":[1,3,4,7,12,15],"rig":{"scene":"nihss","person":"stroke","side":"R","yaw":8,"scores":{"1a":0,"1b":2,"1c":1,"2":1,"3":2,"4":2,"5a":0,"5b":3,"6a":0,"6b":2,"7":0,"8":1,"9":2,"10":1,"11":0},"found":{"1a":"Awake, turns his head to a voice on his left without being touched.","1b":"“Ya,” to both. Asked again in Spanish: “ya.”","1c":"Closes and opens his eyes. Does not grip or let go with the left hand.","2":"The eyes rest to the left. He brings them a little beyond the midline, then they slide back.","3":"Blinks when the hand comes from the left, never from the right.","4":"The right lower face hardly moves. Both eyebrows rise.","5a":"Stays up for 10 seconds.","5b":"Falls at once.","6a":"Holds for 5 seconds.","6b":"Comes off the bed, shakes, and is down by the count of three.","7":"Smooth on the left. The right side is too weak to test.","8":"On the right the grimace comes later and weaker.","9":"One word for everything: “ya.”","10":"The one word is slurred, but you recognize it.","11":"Turns to touch on either side and to both at once."},"say":{"1b":[["“What month is it?”","“Ya.”"],["“How old are you?”","“Ya.”"]],"9":[["“What do you see here?”","“Ya… ya.”"],["“What is this?” (a watch)","“Ya.”"]],"10":[["“Say after me: tip-top.”","“Ya.” (slurred)"]]}}}'></div></div>`,
    notes: "Five stops: questions, gaze, fields, right arm, language. The last press adds the other ten and shows the total. Let the room hold up fingers for each score. A click on a line of the list opens any other item." },

  { id: "where", spoil: 1, kicker: "Where is the lesion?", title: "Seventeen points, five addresses",
    html: `<div data-anim="stroke-nihss" data-opts='{"only":[1,2,3,4,5]}'></div>`,
    notes: "One question per step: which part of the brain does this job? The leg is the interesting one. Its area has blood; its fibers do not." },

  { id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "Five places are hit. Where is the clot?",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='{"show":{"brain":{},"arteries":{"only":["ica_sup_l","ica_t_l","mca_l","aca_l","ba_dist","pca_l"]}},"glass":1,"aspect":1.18,"camera":{"az":-32,"el":4,"zoom":1.12},"alt":"The brain as glass with the arteries of its left side, four places marked A to D","labels":[{"text":"A","at":"ica_t_l@0.5","side":"left"},{"text":"B","at":"mca_m2_sup_l@0.6","side":"right"},{"text":"C","at":"mca_m1_l@0.5","side":"right"},{"text":"D","at":"pca_p2_l@0.6","side":"right"}],"steps":[{"glass":0.85,"vessel":[{"occlude":"mca_m1_l","at":0.45,"clot":12}],"labels":[{"text":"C: the trunk","at":"mca_m1_l@0.5","side":"right"}]}]}'></div>
<div class="sep"><ol class="mcq" data-shown-at="0">
<li class="opt"><b>A</b><span>The end of the left internal carotid artery<small>The leg area on the inner side would starve too. His leg is stronger than his arm.</small></span></li>
<li class="opt"><b>B</b><span>One branch of the left middle cerebral artery<small>It explains the words and the face. It does not reach the leg fibers in the depth.</small></span></li>
<li class="opt ok"><b>C</b><span>The trunk of the left middle cerebral artery</span></li>
<li class="opt"><b>D</b><span>Two clots: one in a branch, one in the left posterior cerebral artery<small>One is enough. The fibers for sight run through the depth, and there they are hit.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Surface and depth, in front of and behind the Sylvian fissure: the trunk feeds all of it.</div>
<div class="strip c frag">Most likely, not certain. Bedside scores miss at least 1 in 5 blocked arteries[@Heldner2016].</div></div></div>`,
    notes: "A backup slide shows the odds ratio of each sign." },

  { id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "The CT desk is on the phone. What do you ask for?",
    html: `<ol class="tline"><li><b>07:06</b>Blood drawn</li><li class="now"><b>07:16</b>Now. He leaves in one minute</li><li><b>07:21</b>Plain CT is booked</li><li><b>about 07:45</b>Creatinine expected</li><li><b>10:30</b>MRI slot from the page</li></ol>
<div style="height:26px"></div>
<ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The plain CT now and, without blood on it, the MRI at 10:30, as asked<small>It answers the question about blood. The artery would wait for three hours.</small></span></li>
<li class="opt"><b>B</b><span>The plain CT now, arteries and perfusion at 07:45 with the creatinine: he takes metformin<small>Kidney injury after these scans: 3%, no more than after a plain CT[@Brinjikji2017]. Metformin delays nothing.</small></span></li>
<li class="opt"><b>C</b><span>An MRI now instead of the CT, to see how old the stroke is<small>20 to 40 minutes longer. He cannot answer the safety questions, and there was metal in his eye.</small></span></li>
<li class="opt ok"><b>D</b><span>The plain CT now, with arteries and perfusion on the same table, before the creatinine</span></li></ol>
<div class="strip frag"><b>D.</b> One trip, one table, fifteen minutes: blood, artery, tissue.</div>`,
    notes: "The next step shows both order sets with their prices." },

  { id: "q4", spoil: 1, kicker: "Question 4 · find it yourself", title: "“No blood, no mass.” What else is on this slice?",
    html: `<div class="cols2 w-seq"><div style="max-width:512px"><div data-anim="find" data-opts='{"img":"s_ct_ax_mca","q":"One thing does not belong here. Click on it.","answer":"52 units, against 38 in his other arteries.","aria":"Plain CT of the head, one slice","targets":[{"x":911,"y":613.8,"r":98}]}'></div></div>
<div class="sep"><h4 class="lab">First read, 07:24, at the console</h4><p class="leadin">“No blood, no mass.” Correct, and not complete.</p>
<div class="frag" data-at="1"><figure class="fig" style="max-width:530px"><img data-img="s_ct_zoom_mca" alt="Close view of the same slice"><figcaption>Close view. A dense line, 12 mm long, on his left only.</figcaption></figure></div>
<div class="strip frag" data-at="2"><b>A clot in the artery, until shown otherwise.</b> Present in 52% of blocked arteries, absent in 95% of open ones[@Mair2015].</div></div></div>`,
    notes: "Give them ten seconds of silence. The bright bone in the middle is the skull base, and somebody will click on it." },

  { id: "aspects", spoil: 1, kicker: "Plain CT · ten regions", title: "The clot shows where. What has the tissue done since?",
    html: `<div data-anim="stroke-aspects"></div><p class="credit">Two readers, score cut at 7: kappa 0.53, where 1 is full agreement and 0 is chance[@Gupta2012]. Two of the ten levels that a reader scrolls through.</p>`,
    notes: "Tap the regions the room calls out, then Check. Let them miss one before you narrow the window: the second look is the lesson." },

  { id: "silent", spoil: 1, kicker: "Behind the clot", title: "Silent is not the same as dead",
    html: `<div data-anim="stroke-penumbra" data-opts='{"only":[0,1,2,3,4,5,6,7]}'></div><p class="credit">Flow limits from awake monkeys[@Jones1981]; growth with poor and good collaterals[@Guenego2018]; average[@Saver2006]. The curves are a teaching model.</p>`,
    notes: "At step 5 let the room set both sliders. The curves are a model set to published rates; the good curve is drawn through 14 mL at 8 h 31 min, which is his own value. Do not say so yet." },

  { id: "bolus", spoil: 1, kicker: "Skill · one minute", title: "One picture a second becomes a map",
    html: `<div data-anim="stroke-bolus"></div><p class="credit">His perfusion scan of 07:31, one picture a second. Curves measured on it and lightly smoothed.</p>`,
    notes: "Stop at second 15 and ask. Half the room will say that the left side never fills." },

  { id: "q5", spoil: 1, kicker: "Question 5 · vote with your fingers", title: "Eight and a half hours. Which of the three brains is his?",
    html: `<div class="cols2 wide-l"><div><div class="panels"><figure><img data-img="s_ctp_tmax_bg_on_ct" alt="Map of the delay, one slice"><figcaption>Delay. Bright: the blood comes late.</figcaption></figure><figure><img data-img="s_ctp_cbf_bg_on_ct" alt="Map of the flow, the same slice"><figcaption>Flow. Dark: hardly any comes.</figcaption></figure></div><p class="cap">The same slice twice, his right on the left of the picture.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The first, with poor side roads. Little is left to save<small>Then the flow map would be dark nearly everywhere the delay map is bright.</small></span></li>
<li class="opt"><b>B</b><span>The second, the average. About half is left<small>Then the dark part would reach the outer surface.</small></span></li>
<li class="opt ok"><b>C</b><span>The third, with good side roads. Most of it is left</span></li>
<li class="opt"><b>D</b><span>No map can tell. Only an MRI shows what is dead<small>An MRI draws the lost part more sharply. What can be saved is on this screen.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Late nearly everywhere, empty only in the depth.</div>
<div class="strip c frag">The clock on the wall says that he is too late. His brain says that he is not.</div></div></div>`,
    notes: "This is the turn of the case. Wait ten seconds after the vote, before you show the answer." },

  { id: "lines", spoil: 1, kicker: "How to read the maps", title: "Two lines turn two maps into three numbers",
    html: `<div data-anim="stroke-thresholds" data-opts='{"only":[0,1,2,3]}'></div><p class="credit">Limits of the late trials[@Albers2018 @Nogueira2018]. Volumes counted in the whole brain; other programs can differ by a few milliliters.</p>`,
    notes: "A backup slide lets the room move both lines." },

  { id: "doors", spoil: 1, kicker: "07:40 · back to the clock", title: "The page speaks of one door. Are there others?",
    html: `<div data-anim="stroke-night" data-opts='{"only":[4,5]}'></div><p class="credit">Lysis chosen by a scan[@Ma2019]. Thrombectomy chosen by a scan[@Nogueira2018 @Albers2018].</p>`,
    notes: "The word thrombectomy appears here for the first time: a catheter that takes the clot out." },

  { id: "clock", spoil: 1, kicker: "Why the page was wrong", title: "The window was measured in people chosen by the clock",
    html: `<div class="cols2 w-fig"><div><h4 class="lab">Chosen by the clock: time from onset to the catheter[@Saver2016]</h4><div class="chart" data-chart="clock1"></div>
<div class="frag" data-at="1" style="margin-top:12px"><h4 class="lab">Chosen by the scan: time from last known well[@Jovin2022]</h4><div class="chart" data-chart="clock2"></div></div></div>
<div class="sep side"><p>Each square: the odds of a better outcome with thrombectomy than without. Line: 95% interval.</p>
<div class="strip frag" data-at="1">After twelve hours the effect is larger, in people whose scan shows living tissue.</div>
<div class="strip c frag" data-at="2">Waiting helps nobody. The scan finds the people who lose tissue slowly.</div>
<p class="cap">Common odds ratios for a shift on the modified Rankin scale. 1,287 people in five trials, 505 people in six.</p></div></div>`,
    notes: "Ask before the second chart: smaller or larger after 12 hours? The first set of trials let people in mainly by the hours since onset. P for interaction in the second set: 0.0087." },

  { id: "hundred", spoil: 1, kicker: "The evidence", title: "One hundred people like him, three months later",
    html: `<div data-anim="stroke-hundred" data-opts='{"only":[0,1,2,3,4,5]}'></div>`,
    notes: "DAWN[@Nogueira2018], 206 people; DEFUSE 3[@Albers2018], 182 people. Number needed to treat for one more independent person: 2.8 and 3.6. Ask two people to say it to Carmen without a percent sign." },

  { id: "q6", spoil: 1, kicker: "Question 6 · change one thing", title: "Same man, same scan, no catheter team. What now?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Tenecteplase now, with an eye on his tongue: he takes lisinopril</span></li>
<li class="opt"><b>B</b><span>Aspirin and a stroke unit bed. He is past 4.5 hours, and his tongue could swell<small>That limit is for people without a scan. The tongue asks for watching, and forbids nothing.</small></span></li>
<li class="opt"><b>C</b><span>No drug. A transfer when the road opens: before a catheter the drug adds nothing<small>That was tested where the catheter team is in the house[@Xiong2026]. Nobody knows when this road opens.</small></span></li>
<li class="opt"><b>D</b><span>Tenecteplase only if an MRI shows that the stroke is young<small>One way to choose[@Thomalla2018]. His perfusion scan has already answered.</small></span></li></ol>
<div class="strip frag"><b>A.</b> 0.25 mg/kg once, 20.5 mg for him. Little or no disability: 33.0% against 24.2%[@Xiong2024].</div></div>
<div class="sep frag"><h4 class="lab">After 4.5 hours: the drug alone</h4><div class="chart" data-chart="late1"></div>
<h4 class="lab" style="margin-top:16px">The drug, then the catheter</h4><div class="chart" data-chart="late2"></div>
<p class="cap">Relative rate of a good outcome at 90 days; in TIMELESS a common odds ratio. 95% intervals[@Xiong2024 @Ma2019 @Albers2024 @Xiong2026].</p>
<div class="strip">Where a catheter team was ready, no gain from the drug could be shown. That is why he did not get it.</div></div></div>`,
    notes: "TRACE-III: mRS 0 to 1, 516 people, fewer than 2% had a thrombectomy. EXTEND: mRS 0 to 1, 225 people, 4.5 to 9 hours or on waking. TIMELESS: 458 people, 77.3% had a thrombectomy. TNK-PLUS: mRS 0 to 2, 391 people." },

  { id: "evt", spoil: 1, kicker: "08:12 to 08:41 · angiography suite", title: "Twenty-nine minutes inside one artery",
    html: `<div data-anim="stroke-thrombectomy" data-opts='{"only":[0,1,2,3,4,5,6,7,8]}'></div>`,
    notes: "Two predictions: how to get hold of the clot, and which way the blood runs when the pump starts. The grade comes next, on his own angiogram. A backup slide shows the whole scale." },

  { id: "q7", spoil: 1, kicker: "Question 7 · 09:30, neuro ICU", title: "The artery is open. His pressure is 172/90. Your order?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Nicardipine, to a systolic pressure below 140<small>Fewer people independent, 39% against 54%, and no fewer bleeds[@Nam2023].</small></span></li>
<li class="opt ok"><b>B</b><span>No drug. A systolic range of 140 to 180 for 24 hours</span></li>
<li class="opt"><b>C</b><span>Labetalol 10 mg once: 172 is close to the limit of 180<small>Treat above 180, not near it. One dose can take him below 140.</small></span></li>
<li class="opt"><b>D</b><span>No drug, and up to 220 is allowed, as before the procedure<small>That rule is for a closed artery. After reopening, no trial aimed above 185[@Nam2023 @Mazighi2021].</small></span></li></ol>
<div class="strip frag"><b>B.</b> 172 is inside the range. Leave it alone.</div></div>
<div class="sep frag"><h4 class="lab">Independent after three months, by pressure goal[@Nam2023]</h4><div class="chart" data-chart="bp"></div><p class="cap">302 people. Difference −15.1 points (95% CI −26.2 to −3.9).</p>
<h4 class="lab" style="margin-top:14px">Ernesto, first 24 hours. No drug given</h4><div data-anim="chart" data-opts='{"flow":"fs-bp"}'></div></div></div>`,
    notes: "The guideline of 2026 advises against a goal below 140 after a complete reopening[@AHA2026]. Before the artery was open, 174/92 was left alone as well: behind a closed artery the pressure feeds the side roads." },

  { id: "strip", spoil: 2, kicker: "Day 1, 07:40 · read it yourself", title: "One of these strips was printed at 22:40. Which one?",
    html: `<div style="max-width:1150px"><div data-anim="trace" data-opts='{"type":"compare","ask":"Look for a small wave before each beat, and for equal distances.","answer":1,"h":380,"items":[{"type":"ecg","strip":"only","header":false,"rhythm":"apb","rate":78,"lae":true,"cap":"07:12, on arrival. A small wave before each beat, and some beats come early."},{"type":"ecg","strip":"only","header":false,"rhythm":"af","rate":118,"cap":"22:40, the first night. No small wave, no two equal distances: atrial fibrillation."}]}'></div></div>
<div class="cols3 frag" style="margin-top:12px"><div class="nb"><span class="n">01</span><div><h4>The pharmacy knew</h4><p>In March and October its machine printed “irregular heartbeat”.</p></div></div>
<div class="nb sep"><span class="n">02</span><div><h4>The family knew</h4><p>His father’s heart “danced” before his stroke. Ernesto uses the same word.</p></div></div>
<div class="nb sep"><span class="n">03</span><div><h4>The first ECG hinted</h4><p>Early beats: 1,860 in 24 hours. Above 1,500 the chance was about 40%[@Gladstone2015].</p></div></div></div>`,
    notes: "Vote with one finger or two. Chance: of finding atrial fibrillation within 90 days, in people with an unexplained stroke. The episode lasted 3 h 10 min and stopped by itself." },

  { id: "journey", spoil: 2, kicker: "Mechanism", title: "The clot was made somewhere else",
    html: `<div data-anim="stroke-journey"></div><p class="credit">Body: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Share of clots that begin in the appendage[@Blackshear1996].</p>`,
    notes: "Three branches leave the arch. Let the room choose before the clot does." },

  { id: "saved", spoil: 2, kicker: "Day 0, 07:31 · Day 1, 09:20", title: "The same two slices, one day later",
    html: `<div data-anim="stroke-saved"></div>`,
    notes: "His own scans, in register. Let the room name a number before the line moves. The infarct is 4 mL larger than the core of the map." },

  { id: "q8", spoil: 2, kicker: "Question 8 · Day 1", title: "The rhythm has a name. When does the blood thinner start?",
    html: `<div class="cols2 wide-l"><div><div class="panels"><figure><img data-img="s_mri_dwi" alt="Diffusion MRI of Day 1"><figcaption>Infarct, 18 mL (diffusion)</figcaption></figure><figure><img data-img="s_mri_swi" alt="SWI of Day 1, the same slice"><figcaption>No blood (SWI)</figcaption></figure></div>
<p class="cap">Day 1, 09:20. Stroke scale 4. Atrial fibrillation for 3 h 10 min in the first night.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Tonight, as a heparin drip. The next clot can come any minute<small>Bleeding in the brain 2.5% against 0.7%, and no gain in function[@Paciaroni2007].</small></span></li>
<li class="opt ok"><b>B</b><span>Within the first four days, as a tablet, if he stays as he is</span></li>
<li class="opt"><b>C</b><span>On day 6, by the old rule for a moderate infarct<small>No trial stood behind the rule. From day 5 on: 3.0% had an event in 30 days, against 2.1%[@Dehbi2025].</small></span></li>
<li class="opt"><b>D</b><span>After two weeks, and after a second scan without blood<small>The same trials: waiting was not safer, and the heart does not wait.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Cause on paper, no blood on the scan: start.</div></div></div>`,
    notes: "Somebody may ask about aspirin for good: aspirin and drugs like it, relative risk reduction 22% (95% CI 6 to 35); warfarin, 64% (49 to 74)[@Hart2007]." },

  { id: "days", spoil: 2, kicker: "Anticoagulant after a stroke", title: "Too early, too late, and what the trials chose",
    html: `<div data-anim="stroke-anticoag" data-opts='{"only":[2,3,4,5,6]}'></div><p class="credit">ELAN[@Fischer2023], by size of the infarct[@Goeldlin2024]; TIMING[@Oldgren2022]; OPTIMAS[@Werring2024]; four trials pooled[@Dehbi2025].</p>`,
    notes: "Tap the infarct sizes at the left. The guideline of 2026 now supports an early start[@Gonzalez2026]." },

  { id: "talk", spoil: 2, kicker: "At the bedside · Day 1, 16:00", title: "“Is it my fault for not waking up?”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“No. He made no sound that could have told you. Nobody can say when it began, and we did not need the hour. The scan told us what could be saved. What helped him is that you called at once and stayed with him.”</p>
<p class="frag">“Will he talk again? He is already talking. Yesterday he had one word. It goes on getting better for months, with therapy and with ordinary conversation. We cannot promise every word. He will probably lose some when he is tired.”</p>
<p class="frag">“He understands more than he can say. So talk to him.”</p>
<p class="frag">“It can happen again. The tablets lower that chance by about two thirds, and only if he takes them twice a day.”</p></div>
<div class="sep"><h4 class="lab">What each part does</h4><ol class="chk"><li><b>Answers the guilt first,</b> and names what she did right.</li><li><b>Gives a direction,</b> and says what nobody knows.</li><li><b>Brings him back</b> into the conversation.</li><li><b>Turns fear into a task.</b> Then she says it back: “At home one tablet at eight and one at eight. No ibuprofen.”</li></ol>
<p class="cap">In Spanish, for him: “Lo peor ya pasó. Vamos poco a poco.” He answered: “Ya.”</p></div></div>`,
    notes: "These are the words of the family meeting note. Two people read it to each other, one as Carmen. About two thirds: warfarin against no treatment in atrial fibrillation, 64% (95% CI 49 to 74)[@Hart2007]." },

  { id: "course", spoil: 2, kicker: "Prognosis", title: "Day 90: one of the hundred has a name",
    html: `<div data-anim="stroke-hundred" data-opts='{"only":[5,6]}'></div>`,
    notes: "DEFUSE 3[@Albers2018]. His own course on the stroke scale: 17, 9 after the procedure, 4 at 24 hours, 2 when he went home, 1 on Day 90." },

  { id: "q9", spoil: 2, kicker: "Question 9 · the patient next door", title: "The same page, another morning. What comes first?",
    html: `<div class="cols2 even"><div><blockquote class="pull" style="margin-top:0">“71F found at breakfast, not talking, right arm weak. Normal last night at ten. Takes a pressure pill, a statin and something for her sugar. 148/84, pulse 96. Stroke alert called. The CT is free now.”<cite>Emergency Medicine, 08:20</cite></blockquote>
<div class="strip c frag" data-at="2">Low sugar can imitate any stroke. Ernesto’s page said “fingerstick 148”. This one says nothing, and nobody noticed.</div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>CT, arteries and perfusion, as for Ernesto. The table is free<small>In four minutes, yes. One drop of blood comes first.</small></span></li>
<li class="opt"><b>B</b><span>Her husband on the phone: when was she last well?<small>You need it, and he can tell you on the way to the CT.</small></span></li>
<li class="opt"><b>C</b><span>The stroke scale, item by item, before she leaves the room<small>This cause can score 17 as well. No number on the scale tells the two apart.</small></span></li>
<li class="opt ok"><b>D</b><span>A fingerstick for glucose, before the bed moves</span></li></ol>
<div class="strip frag" data-at="1"><b>D.</b> 38 mg/dL. Ten minutes after 25 g of glucose into a vein she says her name.</div></div></div>`,
    notes: "A backup slide lists six imitators." },

  { id: "miss", spoil: 2, kicker: "Do not miss", title: "Five sentences that cost brain",
    html: `<table class="bt"><colgroup><col style="width:32%"><col style="width:36%"><col></colgroup>
<thead><tr><th>What somebody said</th><th>What it hides</th><th>Do this instead</th></tr></thead><tbody>
<tr class="hl"><td>“He is out of the window.”</td><td>4.5 hours is the window of a drug given without a scan</td><td>Arteries and perfusion, up to 24 hours[@Nogueira2018 @Albers2018]</td></tr>
<tr><td>“The CT is negative.”</td><td>Half of all blocked arteries look normal on it[@Mair2015]</td><td>CT angiography on the same table</td></tr>
<tr><td>“No contrast before the creatinine.”</td><td>Kidney injury in 3%, dialysis in 3 of 4,373[@Brinjikji2017]</td><td>Scan now, read the creatinine later</td></tr>
<tr><td>“172 is too high after the procedure.”</td><td>Below 140, 39% were independent instead of 54%[@Nam2023]</td><td>140 to 180 for 24 hours</td></tr>
<tr><td>“He must be hungry.”</td><td>Pneumonia in 5.4% where no swallow test is the rule, 2.4% where it is[@Hinchey2005]</td><td>Nothing by mouth before the test, tablets included</td></tr></tbody></table>`,
    notes: "Hinchey 2005 compares hospitals, so it is an association. Ernesto coughed on 90 mL of water at 14:00 and passed the speech therapist’s test the next morning." },

  { id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The pictures that decided it cost $618",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The pictures</h4><p>Arteries $377, perfusion $241, at Medicare rates.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The stay</h4><p>About $28,500 for the admission, the same on every road that treats him.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>A clock time, a glass of water, the monitor over his bed.</p></div></div></div>`,
    notes: "Medicare rates 2026." },

  { id: "take", spoil: 2, cls: "s-navy", kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>The clock starts the search. The tissue decides.</h4><p>Last known well 23:00. At 07:31, 14 mL were lost and 104 mL alive.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Words, gaze, sight and arm together: look at the arteries now.</h4><p>Plain CT, arteries and perfusion on one table. Nobody waits for a creatinine.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>When the artery is open, the second half begins.</h4><p>Systolic 140 to 180 for a day. A swallow test before the first sip. Watch the rhythm, and start the anticoagulant within four days if the scan shows no blood.</p></div></div></div>`,
    notes: "Ask for the room’s points first." },

  { id: "q10", spoil: 2, kicker: "Question 10 · the last patient", title: "Five hours, and six of ten regions are gone",
    html: `<div class="cols2 even"><div><blockquote class="pull" style="margin-top:0">“74F, right side weak and silent for five hours, seen when it began. Left middle cerebral artery blocked at its trunk. ASPECTS 4. Lived alone until today.”<cite>Emergency Medicine, 14:10</cite></blockquote>
<div class="frag"><h4 class="lab">Large infarct: better outcome with thrombectomy</h4><div class="chart" data-chart="core"></div><p class="cap">Common odds ratios with 95% intervals[@Sarraj2023 @Huo2023 @Bendszus2023 @Costalat2024 @Sarraj2026].</p></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Thrombectomy, after an honest talk about what it can still give</span></li>
<li class="opt"><b>B</b><span>No catheter. With an ASPECTS of 4 too much is lost<small>That was the rule until 2022. Six trials have tested it.</small></span></li>
<li class="opt"><b>C</b><span>Perfusion first, and treat only above a ratio of 1.8<small>These trials did not ask for that ratio.</small></span></li>
<li class="opt"><b>D</b><span>Tenecteplase first, the catheter only if the artery stays closed<small>By the angiogram it had reopened 22%[@Campbell2018]. The others would have waited for nothing.</small></span></li></ol>
<div class="strip frag"><b>A.</b> 1,886 people: 31% died with thrombectomy, 37% without[@Sarraj2026].</div>
<div class="strip c frag">The honest part: independence stays rare, 20% against 7% in SELECT2[@Sarraj2023].</div></div></div>`,
    notes: "The same question from the other side: what is still alive, and what can it give?" },

  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions",
    html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`,
    notes: "Thirty seconds a question." },

  /* ---------- backup */
  { id: "b-odds", backup: true, spoil: 2, kicker: "Backup · the bedside", title: "Which four signs speak for a blocked large artery?",
    html: `<div data-anim="stroke-nihss" data-opts='{"only":[0,6,7]}'></div>`,
    notes: "The best cut-off of the whole scale was 7 (sensitivity 81%, specificity 77%)[@Heldner2016]. The VAN screen (weak arm plus vision, aphasia or neglect) found all 14 blocked arteries in its first small study, specificity 90%[@Teleb2017]." },

  { id: "b-cta", backup: true, spoil: 2, kicker: "Backup · CT angiography", title: "The same gap from four directions",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"cta","series":"mip","plane":"ax","world":[-22,3,-18],"zoom":1.7,"arrow":true,"cap":"From below, 20 mm thick: the left middle cerebral artery stops.","steps":[{"study":"cta","series":"mip","plane":"cor","world":[-22,3,-14],"zoom":1.6,"arrow":true,"cap":"From the front."},{"study":"cta","series":"mip","plane":"ax","world":[-45,2,-2],"zoom":1.5,"arrow":true,"cap":"One level higher: branches beyond the gap are full of contrast."},{"study":"ctp","series":"cine","frame":15,"cap":"The same story in time, second 15: the left branches are still empty."}]}'></div>
<div class="sep side"><h4 class="lab">What to look for</h4><ol class="chk"><li data-cur="0"><b>The gap.</b> 12 mm beyond the end of the carotid artery.</li><li data-cur="1"><b>The neighbor.</b> The anterior cerebral artery is open and will lend its blood.</li><li data-cur="2"><b>The far side.</b> More than half of the branches fill: good collaterals.</li><li data-cur="3"><b>The delay.</b> They fill 5 seconds after the right side.</li></ol>
<p class="cap">In MR CLEAN-LATE collateral flow on CT angiography alone chose people for late thrombectomy: common odds ratio 1.67 (95% CI 1.20 to 2.32)[@Olthuis2023].</p></div></div>`,
    notes: "Click into the picture to scroll it." },

  { id: "b-lines", backup: true, spoil: 2, kicker: "Backup · perfusion", title: "Move the line, and the penumbra moves with it",
    html: `<div data-anim="stroke-thresholds" data-opts='{"only":[3,4,5,6,7]}'></div>`,
    notes: "At 4 seconds 286 mL count as late, on both sides of the brain. At 10 seconds 16 mL. That small share (16 of 118) is a sign of good collaterals." },

  { id: "b-grade", backup: true, spoil: 2, kicker: "Backup · thrombectomy", title: "How much fills again? The grade after the last run",
    html: `<div data-anim="stroke-thrombectomy" data-opts='{"only":[9,10]}'></div>`,
    notes: "Share of the grades: 729 people from the first trials[@Liebeskind2019]." },

  { id: "b-table", backup: true, spoil: 2, kicker: "Backup · late thrombectomy", title: "Four sources behind one decision",
    html: `<table class="bt"><colgroup><col style="width:21%"><col style="width:10%"><col style="width:25%"><col style="width:16%"><col style="width:14%"><col></colgroup>
<thead><tr><th>Source</th><th>People</th><th>Chosen by</th><th>Independent</th><th>Died</th><th>Bleed with symptoms</th></tr></thead><tbody>
<tr><td>DAWN, 6 to 24 h[@Nogueira2018]</td><td>206</td><td>deficit larger than the core</td><td><b>49%</b> / 13%</td><td>19% / 18%</td><td>6% / 3%</td></tr>
<tr><td>DEFUSE 3, 6 to 16 h[@Albers2018]</td><td>182</td><td>perfusion mismatch</td><td><b>45%</b> / 17%</td><td>14% / 26%</td><td>7% / 4%</td></tr>
<tr><td>MR CLEAN-LATE, 6 to 24 h[@Olthuis2023]</td><td>502</td><td>collaterals on CT angiography</td><td>odds ratio 1.67*</td><td>24% / 30%</td><td>7% / 2%</td></tr>
<tr class="hl"><td>AURORA, six trials[@Jovin2022]</td><td>505</td><td>each trial’s own rule</td><td><b>45.9%</b> / 19.3%</td><td>16.5% / 19.3%</td><td>5.3% / 3.3%</td></tr></tbody></table>
<p class="cap">Thrombectomy / medicines, at 90 days. *Common odds ratio for a better Rankin score, 95% CI 1.20 to 2.32. At two years the shift in MR CLEAN-LATE was smaller and still there: 1.41 (1.00 to 1.99)[@Huijberts2024].</p>`,
    notes: "MR CLEAN-LATE asked only for some collateral flow, so it included people with less to save." },

  { id: "b-core", backup: true, spoil: 2, kicker: "Backup · large infarct", title: "What thrombectomy gives when much is already lost",
    html: `<table class="bt"><colgroup><col style="width:24%"><col style="width:9%"><col style="width:33%"><col style="width:18%"><col></colgroup>
<thead><tr><th>Trial</th><th>People</th><th>What it found</th><th>Died</th><th>Bleed with symptoms</th></tr></thead><tbody>
<tr><td>RESCUE-Japan LIMIT[@Yoshimura2022]</td><td>203</td><td>walks (Rankin 0 to 3): 31.0% / 12.7%</td><td></td><td></td></tr>
<tr><td>SELECT2[@Sarraj2023]</td><td>352</td><td>independent: 20% / 7%</td><td>similar</td><td>1 / 2 people</td></tr>
<tr><td>ANGEL-ASPECT[@Huo2023]</td><td>456</td><td>odds ratio 1.37 (1.11 to 1.69)</td><td></td><td>6.1% / 2.7%</td></tr>
<tr><td>TENSION[@Bendszus2023]</td><td>253</td><td>odds ratio 2.58 (1.60 to 4.15)</td><td>hazard ratio 0.67</td><td>6% / 5%</td></tr>
<tr><td>LASTE[@Costalat2024]</td><td>333</td><td>odds ratio 1.63 (1.29 to 2.06)</td><td>36.1% / 55.5%</td><td>9.6% / 5.7%</td></tr>
<tr class="hl"><td>Six trials pooled[@Sarraj2026]</td><td>1,886</td><td>odds ratio 1.63 (1.42 to 1.88)</td><td>31.1% / 37.3%</td><td>1.1% / 1.0%</td></tr></tbody></table>
<p class="cap">Thrombectomy / medicines, at 90 days. The trials define a bleed with symptoms in different ways.</p>`,
    notes: "Above a core of 150 mL the estimate still leans toward thrombectomy, most in the first 6 hours, with wide intervals." },

  { id: "b-other", backup: true, spoil: 2, kicker: "Backup · other arteries", title: "The artery decides: basilar yes, smaller branches case by case",
    html: `<div class="cols2 even charts2"><div><h4 class="lab">Basilar artery: good function at 90 days[@Tao2022]</h4><div class="chart" data-chart="basilar"></div><p class="cap">ATTENTION, 340 people within 12 hours. Died: 37% against 55%. Bleed with symptoms: 5% against none.</p></div>
<div class="sep frag"><h4 class="lab">Medium and small branches: effect of the catheter</h4><div class="chart" data-chart="mevo"></div><p class="cap">ESCAPE-MeVO, 530 people[@Goyal2025]; DISTAL, 543 people[@Psychogios2025]; ORIENTAL-MeVO, 563 people[@Hu2026]. Function: right of 1 is better. Death: right of 1 is worse.</p></div></div>
<div class="strip frag">Two trials found no gain. The third took only people with 6 points or more: 58.6% against 46.6% independent, bleeds with symptoms 4.7% against 2.2%[@Hu2026]. Decide on what the person has lost.</div>`,
    notes: "In DISTAL 44% of the blocked arteries were M2 branches. The guideline of 2026 is older than ORIENTAL-MeVO: it calls thrombectomy reasonable for a dominant M2 branch within 6 hours, and does not recommend it for the other branches[@Prabhakaran2026]." },

  { id: "b-tnk", backup: true, spoil: 2, kicker: "Backup · two drugs", title: "Tenecteplase or alteplase: one injection against one hour",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:30%"><col style="width:35%"><col></colgroup><thead><tr><th></th><th>Tenecteplase</th><th>Alteplase</th></tr></thead><tbody>
<tr><td>Dose</td><td>0.25 mg/kg, at most 25 mg</td><td>0.9 mg/kg, at most 90 mg</td></tr>
<tr><td>How</td><td>one injection</td><td>10% at once, the rest over 60 min</td></tr>
<tr><td>For 82 kg</td><td><b>20.5 mg</b></td><td><b>73.8 mg</b> (7.4 + 66.4)</td></tr>
<tr><td>US label</td><td>within 3 hours, in weight bands: 22.5 mg from 80 to 89 kg[@Genentech2025]</td><td>within 3 hours</td></tr></tbody></table>
<p class="cap">The guideline of 2026 accepts either drug within 4.5 hours[@AHA2026]. A higher dose of tenecteplase, 0.40 mg/kg, opened no more arteries[@Campbell2020].</p></div>
<div class="sep"><h4 class="lab">Little or no disability at 90 days, within 4.5 hours[@Menon2022]</h4><div class="chart" data-chart="tnk"></div><p class="cap">AcT, 1,577 people. Difference 2.1 points (95% CI −2.6 to 6.9). Bleed with symptoms: 3.4% and 3.2%.</p>
<div class="strip">Before a thrombectomy the artery was open again in 22% with tenecteplase and in 10% with alteplase[@Campbell2018].</div></div></div>`,
    notes: "EXTEND-IA TNK, 202 people, treated within 4.5 hours: reperfusion of more than half of the territory, or no clot left, at the first angiogram." },

  { id: "b-angio", backup: true, spoil: 2, kicker: "Backup · a drug interaction", title: "His pressure pill could make a clot-dissolving drug close his throat",
    html: `<div style="max-width:1000px"><h4 class="lab">Risk of a swollen tongue or lips after alteplase, 176 people[@Hill2003]</h4><div class="chart" data-chart="angio"></div><p class="cap">Relative risk with 95% interval. It happened in 9 of 176 people (5.1%, 95% CI 2.3 to 9.5%), was mostly mild, and began on the side opposite the infarct.</p></div>
<div class="cols3" style="margin-top:20px"><div class="nb"><span class="n">01</span><div><h4>Before the drug</h4><p>Ask for ACE inhibitors. He takes lisinopril, and his insula is injured.</p></div></div>
<div class="nb sep"><span class="n">02</span><div><h4>During and after</h4><p>Look at the tongue with every neuro check.</p></div></div>
<div class="nb sep"><span class="n">03</span><div><h4>If it swells</h4><p>Stop the infusion. Call the airway team. Epinephrine, antihistamine and steroid at the bed.</p></div></div></div>`,
    notes: "The three steps are expert opinion. Nine events make a wide interval." },

  { id: "b-bleed", backup: true, spoil: 2, kicker: "Backup · the first night", title: "Bleeding after the artery is open",
    html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:58%"><col style="width:21%"><col></colgroup><thead><tr><th>Bleed with symptoms</th><th>Treated</th><th>Control</th></tr></thead><tbody>
<tr><td>Late thrombectomy, six trials[@Jovin2022]</td><td><b>5.3%</b></td><td>3.3%</td></tr>
<tr><td>Chosen by collaterals only[@Olthuis2023]</td><td><b>7%</b></td><td>2%</td></tr>
<tr><td>Tenecteplase before the catheter[@Xiong2026]</td><td><b>5.1%</b></td><td>2.6%</td></tr>
<tr><td>Pressure below 140 afterwards[@Nam2023]</td><td><b>9.0%</b></td><td>8.1%</td></tr>
<tr><td>Early heparin after a stroke[@Paciaroni2007]</td><td><b>2.5%</b></td><td>0.7%</td></tr></tbody></table></div>
<div class="sep"><h4 class="lab">What was ordered for his first night</h4><ol class="chk"><li><b>Neuro checks</b> every 15 minutes for 2 hours, every 30 for 6, then hourly.</li><li><b>Four points worse,</b> a new headache, vomiting or sleepiness: CT at once.</li><li><b>Systolic 140 to 180.</b> No drug as long as he is inside.</li><li><b>Nothing that thins the blood</b> before the MRI of Day 1.</li><li><b>Groin and foot pulses</b> with every check.</li></ol></div></div>`,
    notes: "The rows come from different trials and definitions. Read each row alone." },

  { id: "b-swell", backup: true, spoil: 2, kicker: "Backup · if the artery had stayed closed", title: "When the whole territory dies, the skull becomes too small",
    html: `<div style="max-width:1100px"><h4 class="lab">People over 60 with a massive infarct, 12 months later[@Jttler2014]</h4><div class="chart" data-chart="crani"></div><p class="cap">DESTINY II, 112 people. Alive without severe disability (Rankin 0 to 4): 38% after removal of a piece of skull, 18% without (odds ratio 2.91, 95% CI 1.06 to 7.49). Nobody reached 0 to 2. The lower row adds up to 101 through rounding.</p></div>
<div class="strip">The operation saves lives. It does not bring back speech. Ask what he would accept before you need the answer.</div>`,
    notes: "He had told Carmen: do not leave me in a bed where I cannot talk." },

  { id: "b-first", backup: true, spoil: 2, kicker: "Backup · how it runs", title: "The first nineteen minutes, and who does what",
    html: `<table class="bt"><colgroup><col style="width:11%"><col style="width:20%"><col style="width:33%"><col></colgroup><thead><tr><th>Time</th><th>Who</th><th>What</th><th>What for</th></tr></thead><tbody>
<tr><td>06:42</td><td>Ambulance</td><td>Calls ahead: motor scale 5 of 5</td><td>The CT table is kept free</td></tr>
<tr><td>07:03</td><td>Nurse</td><td>Bed scale: 82 kg. Fingerstick: 148</td><td>The dose of a drug, and the imitator that sugar cures</td></tr>
<tr><td>07:06</td><td>Nurse</td><td>Two lines in the strong arm, blood on its way</td><td>Contrast and drugs. Nobody waits for results</td></tr>
<tr><td>07:09</td><td>Neurology</td><td>Last known well, with a clock time</td><td>23:00, seen and heard</td></tr>
<tr><td>07:14</td><td>Neurology</td><td>Stroke scale, item by item</td><td>17: a trunk until shown otherwise</td></tr>
<tr class="hl"><td>07:16</td><td>Neurology</td><td>Adds arteries and perfusion by phone</td><td>The one call that changed the day</td></tr>
<tr><td>07:17</td><td>Everybody</td><td>Leaves. Carmen comes along</td><td>She can consent</td></tr>
<tr><td>07:21</td><td>CT</td><td colspan="2">First picture, 19 minutes after the door</td></tr></tbody></table>`,
    notes: "The catheter team was called at 07:33, before the perfusion maps were ready." },

  { id: "b-mimics", backup: true, spoil: 2, kicker: "Backup · imitators", title: "Six conditions that look like this, and what gives each one away",
    html: `<table class="bt"><colgroup><col style="width:25%"><col style="width:42%"><col></colgroup><thead><tr><th>It could be</th><th>What gives it away</th><th>Ernesto</th></tr></thead><tbody>
<tr><td>Low sugar</td><td>Fingerstick below 60, gone after glucose</td><td>151 and 148</td></tr>
<tr><td>Weakness after a seizure</td><td>Shaking that somebody saw, bitten tongue, wet bed, open arteries</td><td>Dry bed, clean tongue</td></tr>
<tr><td>A seizure that goes on</td><td>Twitching of face or thumb, rhythmic discharges on the EEG</td><td>No jerk in a full minute</td></tr>
<tr><td>Migraine with aura</td><td>Bright shapes that march for 20 minutes, then headache</td><td>No headache, ever</td></tr>
<tr><td>Functional weakness</td><td>The weak heel presses down when the other leg lifts (Hoover)</td><td>It did not</td></tr>
<tr><td>Infected heart valve</td><td>Fever, a new murmur, infarcts in several territories. No lysis</td><td>36.7 °C, no murmur</td></tr></tbody></table>
<p class="cap">Giveaways: teaching estimates. Among 516 people given a clot-dissolving drug in one hospital, 75 had an imitator. In pooled data 0.5% of treated imitators had a bleed with symptoms (95% CI 0 to 2%)[@Tsivgoulis2015].</p>`,
    notes: "The low risk is a reason not to wait for certainty in the first hours. It is no reason to skip the fingerstick." },

  { id: "b-af", backup: true, spoil: 2, kicker: "Backup · the rhythm", title: "The longer you look, the more you find",
    html: `<div class="cols2 even charts2"><div><h4 class="lab">Atrial fibrillation found after a stroke</h4><div class="chart" data-chart="detect"></div><p class="cap">Holter and 30 days: EMBRACE, 572 people with an unexplained stroke[@Gladstone2014]. Any method[@Kishore2014]. Several in a row[@Sposato2015]. 95% intervals.</p></div>
<div class="sep"><h4 class="lab">Chance within 90 days, by early beats in 24 hours[@Gladstone2015]</h4><div class="chart" data-chart="apb"></div><p class="cap">237 people. Bars end at the upper limit of the published range. He had 1,860 in his first 24 hours.</p>
<div class="strip">With an implanted recorder: 12.4% after a year, against 2.0% with usual care[@Sanna2014].</div></div></div>`,
    notes: "The yield depends on whom you look at, how long, and what length counts. EMBRACE counted 30 seconds." },

  { id: "b-prevent", backup: true, spoil: 2, kicker: "Backup · prevention", title: "What keeps the next one away",
    html: `<table class="bt"><colgroup><col style="width:19%"><col style="width:30%"><col></colgroup><thead><tr><th>Risk</th><th>What he does now</th><th>What it is worth</th></tr></thead><tbody>
<tr class="hl"><td>Rhythm</td><td>Apixaban 5 mg twice daily, for life</td><td>Against warfarin: stroke or embolism 1.27% against 1.60% a year, brain bleeds 0.24% against 0.47%[@Granger2011]</td></tr>
<tr><td>Cholesterol</td><td>Atorvastatin 80 mg. LDL 118, now 58</td><td>Goal below 70 against 90 to 110: events in 8.5% against 10.9%[@Amarenco2020]</td></tr>
<tr><td>Pressure</td><td>Lisinopril. Home average 126/74</td><td>Goal below 130/80[@Kleindorfer2021]</td></tr>
<tr><td>Shoulder pain</td><td>Acetaminophen. No ibuprofen</td><td>With an anticoagulant: 2.5 more serious bleeds per 1,000 people in 14 days[@Lamberts2014]</td></tr>
<tr><td>Sleep</td><td>CPAP since week 9</td><td>Better days. No fewer strokes, heart attacks and other vascular events in the large trial (hazard ratio 1.10, 95% CI 0.91 to 1.32)[@McEvoy2016]</td></tr>
<tr><td>Aspirin</td><td>Stopped on Day 2</td><td>No stent and no heart disease that would ask for both</td></tr></tbody></table>`,
    notes: "He missed one evening tablet in the first ten days. The bottle now stands next to the toothbrush." }
],

quiz: [
  { q: "She kissed him good night at 22:00. At 23:30 he sent his sister a joke with every word in place. At 03:00 the toilet flushed. At 06:30 she found him silent. Last known well?", a: ["22:00", "03:00", "23:30", "02:35, the middle of the night"], c: 2, why: "A sensible message is proof that he was normal, like a sentence that somebody heard. A flush in the dark says nothing about words or a right hand." },
  { q: "Four people with a weak right arm. In whom is a large artery most likely blocked?", a: ["Eyes resting to the left, no words", "Slurred speech, all words in place", "Weak leg as well, eyes and words normal", "Numb hand, pain in the neck"], c: 0, why: "Gaze and words are signs of the cortex. A weak arm with slurring, or an arm and a leg alone, can come from a small deep stroke. Gaze carried the highest odds of all signs[@Heldner2016]." },
  { q: "A man answers every question with one word. The first note says “not oriented”. What is wrong with that?", a: ["Nothing, people with aphasia are not oriented", "It should say “dysarthric”", "Orientation cannot be scored before the CT", "He may know the month and lack the word for it"], c: 3, why: "Aphasia is a loss of language. Test understanding with gestures and with yes-or-no questions before you call somebody confused." },
  { q: "Plain CT, no blood. A white line, 52 units, lies where the left middle cerebral artery begins. The right one has 38. What is it?", a: ["Calcium, usual at 67", "A clot, until shown otherwise", "A small bleed along the artery", "Contrast from an earlier scan"], c: 1, why: "The dense artery is absent in 95% of open arteries and present in 52% of blocked ones[@Mair2015]. Calcium is usually brighter and lies in the wall." },
  { q: "The plain CT shows no dense artery. What does that tell you about the artery?", a: ["It is open", "At most a small branch is blocked", "Very little", "It is open in 95 of 100 people"], c: 2, why: "About half of all blocked arteries look normal on a plain CT[@Mair2015]. CT angiography answers the question on the same table." },
  { q: "ASPECTS 8 means:", a: ["Eight of ten regions are damaged", "Twenty percent of the brain is dead", "Two of ten regions have lost their normal gray", "The clot begins 8 mm beyond the carotid"], c: 2, why: "Ten points for the territory of one artery, minus one for each region with early damage. Here the insula and the lentiform nucleus." },
  { q: "Another patient: core 20 mL, late tissue 110 mL. How much can still be saved, and what is the ratio?", a: ["110 mL, ratio 5.5", "90 mL, ratio 4.5", "130 mL, ratio 6.5", "90 mL, ratio 5.5"], c: 3, why: "110 minus 20, and 110 divided by 20. DEFUSE 3 asked for at least 15 mL and a ratio of 1.8 or more[@Moshayedi2020]." },
  { q: "Two people, the same clot, both last known well 8 hours ago. One has lost 14 mL, the other 84. What explains most of the difference?", a: ["Their collaterals", "The minutes until the CT", "Their blood pressure pills", "Their age"], c: 0, why: "In 28 people waiting for a transfer the dead area grew by 0.9 mL an hour with good collaterals and by 10.1 with poor ones[@Guenego2018]." },
  { q: "Blocked trunk of the middle cerebral artery, living tissue on the scan, last known well 14 hours ago, a catheter team in the house. What do you do?", a: ["Tenecteplase first, then the catheter", "Thrombectomy, with no drug before it", "MRI, to see how old the stroke is", "Tenecteplase, and the catheter only if it fails"], c: 1, why: "Independent at 90 days: 49% against 13% in DAWN[@Nogueira2018]. Between 4.5 and 24 hours no gain from a drug before the catheter could be shown[@Albers2024 @Xiong2026]." },
  { q: "The same patient, and nobody can do a thrombectomy today. What do you give?", a: ["Nothing: 14 hours is past every window", "Half the dose of tenecteplase, because it is late", "Aspirin and a bed on the stroke unit", "Tenecteplase 0.25 mg/kg, one injection"], c: 3, why: "TRACE-III, 4.5 to 24 hours: little or no disability in 33.0% against 24.2%, with bleeding in 3.0% against 0.8%[@Xiong2024]." },
  { q: "The artery is open again. The pressure is 172/90. Which systolic range do you order for the next 24 hours?", a: ["Below 140, to prevent a bleed", "Below 120, as long as he feels well", "140 to 180, without a drug at 172", "Up to 220, as before the procedure"], c: 2, why: "Below 140 left 39.4% independent, 140 to 180 left 54.4%[@Nam2023]. Below 120 was worse as well[@Yang2022]. The 220 belongs to an artery that is still closed." },
  { q: "Twenty minutes after alteplase the right half of his tongue swells. Which of his tablets made that more likely?", a: ["Lisinopril", "Metformin", "Atorvastatin", "Ibuprofen"], c: 0, why: "Relative risk 13.6 with an ACE inhibitor, with a wide interval[@Hill2003]. Early damage in the insula adds to it. Stop the drip and call the airway team." },
  { q: "Day 1: atrial fibrillation on the monitor, an infarct of 18 mL, no blood on the MRI. When does the anticoagulant start?", a: ["Tonight, as a heparin drip", "Within four days, as a tablet", "On day 6, by the rule 1-3-6-12", "After two weeks and a second scan"], c: 1, why: "Four trials pooled, first 4 days against day 5 or later: odds ratio 0.70 (95% CI 0.50 to 0.98) for a new stroke or a bleed at 30 days[@Dehbi2025]. Early heparin added bleeding and no function[@Paciaroni2007]." },
  { q: "What may a patient with a fresh stroke swallow first?", a: ["His morning tablets with a sip of water", "Ice chips and thick juice", "Aspirin, because it cannot wait", "Nothing before a swallow test"], c: 3, why: "Pneumonia in 2.4% of people in hospitals with a formal screen and in 5.4% elsewhere[@Hinchey2005]." },
  { q: "Found silent, right arm weak. One test comes before the CT, whatever else waits. Which one?", a: ["Creatinine", "Glucose", "Clotting tests", "A 12-lead ECG"], c: 1, why: "A drop of blood and one minute. Low sugar can copy any stroke, and glucose cures it. Everything else can run while he lies in the scanner." }
],

glossary: [
  ["ADC map", "The partner of diffusion MRI. Fresh infarct is white on diffusion and dark here. If both are bright, the damage is older."],
  ["Anterior cerebral artery", "The artery for the inner side of the brain, with the leg area. It lends blood to its neighbor when that one is blocked."],
  ["Anticoagulant", "A drug that slows clotting and prevents clots that form in the heart. His is apixaban, a tablet taken twice a day."],
  ["Aphasia", "Loss of language: finding words, understanding them, reading, writing. Attention and memory can be intact. Nonfluent: few words, with effort. Fluent: many words, and they are wrong."],
  ["ASPECTS", "A score for the plain CT. Ten regions of the territory of the middle cerebral artery, minus one point for each with early damage."],
  ["Atrial appendage", "A blind pouch of the left atrium. Blood stands still in it when the atrium fibrillates."],
  ["Atrial fibrillation", "The upper chambers of the heart quiver instead of beating. The pulse has no pattern, and clots can form."],
  ["Atrial premature beat", "An early beat that starts in an atrium. Many of them in a day make atrial fibrillation more likely."],
  ["CHA₂DS₂-VASc", "A score for the yearly risk of stroke in atrial fibrillation: heart failure, pressure, age, diabetes, earlier stroke, vessel disease, sex."],
  ["Collaterals", "Side roads. Small arteries on the surface of the brain that connect neighboring territories and can fill a blocked one from behind."],
  ["Common odds ratio", "One number for the shift of a whole scale. Above 1: the treated group did better at every step taken together."],
  ["Core", "Tissue that is already lost. On perfusion maps: flow below 30% of normal."],
  ["CT angiography", "CT with contrast in the arteries. It shows where an artery stops."],
  ["CT perfusion", "One picture a second while contrast passes through the brain. It measures how late and how much blood arrives."],
  ["DAWN, DEFUSE 3", "The two trials of 2018 that chose people for late thrombectomy by their scan: 6 to 24 and 6 to 16 hours after last known well."],
  ["Dense artery sign", "A white artery on a plain CT: a fresh clot inside it, until shown otherwise."],
  ["Diffusion MRI (DWI)", "The sequence on which a fresh infarct is white within minutes."],
  ["Dysarthria", "Slurred speech from weak or clumsy muscles. The words themselves are right."],
  ["eTICI", "The grade after a thrombectomy: how much of the territory fills again. 0 is nothing, 2c is 90 to 99%, 3 is all of it."],
  ["FLAIR", "An MRI sequence on which water in damaged brain is white. In a fresh infarct it takes hours to appear, so it helps to tell the age."],
  ["Frontal eye field", "The part of the frontal lobe that turns both eyes to the opposite side."],
  ["Hemianopia", "Loss of the same half of the visual field in both eyes. The damage lies behind the crossing of the optic nerves, on the other side."],
  ["Hounsfield unit (HU)", "The unit of brightness on CT. Water is 0, brain 25 to 40, a fresh clot 50 to 80."],
  ["Insular ribbon", "The thin gray band of the insula. It is one of the first things to fade when the middle cerebral artery closes."],
  ["Last known well", "The last moment somebody saw or heard the patient behave normally."],
  ["Lentiform nucleus", "Putamen and pallidum, deep in the hemisphere. It is fed by twigs that have no side roads."],
  ["Lysis", "Treatment with a drug that dissolves clots: alteplase or tenecteplase."],
  ["M1, M2", "The first segment of the middle cerebral artery (the trunk), and its branches of second order."],
  ["Mismatch", "The late area minus the core: what can still be saved."],
  ["Modified Rankin scale (mRS)", "Life after a stroke in one number: 0 no symptoms, 1 symptoms and usual life, 2 lives alone with small limits, 3 needs some help, 4 cannot walk alone, 5 bedridden, 6 dead."],
  ["NIHSS", "The stroke scale of the National Institutes of Health. Fifteen items, 0 to 42 points."],
  ["Neglect", "One side no longer exists for the patient, although he could see and feel it. Mostly after a stroke on the right."],
  ["Number needed to treat", "How many people must be treated for one more good outcome."],
  ["Penumbra", "Brain that is silent and alive. It gets too little blood to work, and enough to survive for a while."],
  ["Sheath", "A short tube that stays in the artery of the groin during the procedure. Everything else goes through it."],
  ["Stent retriever", "A folded wire cage. It opens inside the clot, holds it, and is pulled back together with it."],
  ["Swallow screen", "A bedside test with water before anything is eaten, drunk or taken as a tablet."],
  ["SWI", "The MRI sequence that shows blood best. Blood is black on it."],
  ["Tenecteplase", "A drug that dissolves clots. For a stroke 0.25 mg/kg as one injection, at most 25 mg."],
  ["Thrombectomy", "Removal of a clot through a catheter, most often from the groin."],
  ["Tmax", "How many seconds late the contrast reaches a piece of brain. Above 6 seconds counts as short of blood."],
  ["Wake-up stroke", "A stroke that is found on waking. Its start is unknown."]
],

faq: [
  ["Does the walk to the bathroom at four move the last known well?", "No. It needs somebody who saw or heard him behave normally. His steps make a later start likely, and that is one reason to let the scan decide."],
  ["Why is TRACE-III positive and TIMELESS negative?", "The patients had different roads open. In TRACE-III fewer than 2% had a thrombectomy[@Xiong2024], in TIMELESS 77.3%[@Albers2024]. A pooled analysis of 18 trials points the same way: late lysis helps most where no catheter is available[@Doheim2026]."],
  ["Can a plain CT alone select people who wake up with a stroke for lysis?", "Not on the evidence so far. In TWIST, with tenecteplase after a plain CT, the odds ratio was 1.18 (95% CI 0.88 to 1.58)[@Roaldsen2023]. With an MRI that shows a young infarct (WAKE-UP) 53.3% against 41.8% had a favorable outcome[@Thomalla2018]."],
  ["Is perfusion imaging necessary for late thrombectomy?", "Two roads have trials behind them: a perfusion or diffusion core[@Nogueira2018 @Albers2018], and collateral flow on the CT angiogram alone[@Olthuis2023]. Perfusion must never delay a decision that the other pictures have already made."],
  ["Is there an age limit?", "DAWN and DEFUSE 3 had their own rules by age. In the pooled late trials the effect did not differ by age[@Jovin2022]. What counts most is how the person lived before."],
  ["Should his sugar be brought down hard?", "No. An insulin drip to 80 to 130 mg/dL gave 20.5% good outcomes against 21.6% with the usual care, in 1,151 people, and 11.2% had to stop early for low sugar or other events[@Johnston2019]."],
  ["Why not lower 174/92 before the procedure?", "Behind a closed artery the pressure drives blood through the side roads. Lysis would ask for less than 185/110. He had 174/92, and nobody touched it."],
  ["What if the monitor had found nothing?", "Then he gets a longer recording. After an unexplained stroke, 30 days found atrial fibrillation in 16.1%, one more day in 3.2%[@Gladstone2014]."],
  ["Is one episode of three hours enough for a lifelong anticoagulant?", "After a stroke, yes. His CHA₂DS₂-VASc score is 5 now; it was 3 the week before."],
  ["Aspirin and apixaban together?", "No. Together they bleed more. He has no stent and no coronary disease that would ask for both, so aspirin stopped on the day apixaban began."],
  ["Does a clot tell where it came from?", "Hardly. Clots from the heart hold more fibrin on average, and the overlap is too wide to name the source in one person[@Huang2022]."],
  ["What does early mobilization mean?", "Out of bed on the first day, in small portions. In 2,104 people very early and frequent training within 24 hours lowered the odds of a good outcome[@AVERT2015]."],
  ["What is still open?", "Which small branches are worth a catheter, whether a drug into the artery helps after it is open, and how to choose people when the core is very large. For all three there are trials, and no final answer."]
] });
