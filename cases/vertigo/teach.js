/* The teaching path of the case "The room won't stop spinning": path, slides, quiz, glossary, questions.
   Numbers of the patient: dossiers/vertigo.facts.md. Published numbers: dossiers/vertigo.md, with [@Key] beside them. */
(function () {
const opt = (a, i) => `<li class="opt${a[2] ? " ok" : ""}"><b>${"ABCD"[i]}</b><span>${a[0]}${a[1] ? `<small>${a[1]}</small>` : ""}</span></li>`;
const mcq = list => `<ol class="mcq" data-shown-at="1">${list.map(opt).join("")}</ol>`;
const J = o => JSON.stringify(o).replace(/'/g, "’");
/* the eyes at hour 60: the left eye stops halfway on its way out */
const SIXTH = { name: "Eye movements", R: { left: { gain: 1, vel: 1, nyst: 1 }, right: { gain: 1, vel: 1, nyst: 1 } }, L: { left: { gain: 0.5, vel: 0.4, pulse: 0.42 }, right: { gain: 1, vel: 1, nyst: 1 }, rest: -4 } };
/* the balance nerve: the model of the brain has only the bundle of nerve VII, so VIII is drawn beside it, right and left */
const EIGHTH = [["n8l", -28.05, 1], ["n8r", 28.05, -1]].map(q => ({ id: q[0], at: [q[1], -34.6, 0], r: [13.5, 1.8, 1.8], rot: [0, 13.1 * q[2], -20.9 * q[2]], color: "sky", rough: 0 }));
const CAM = { az: 0, el: -52, at: [-2, -46, -9], zoom: 2.25 };

CASEPACK({ id: "vertigo",

refs: { Kim2012: { pmid: "22215238", doi: "10.1007/s00415-011-6375-4", au: ["Kim JS", "Kim HJ"], n: 2, title: "Inferior vestibular neuritis", j: "J Neurol", y: 2012, v: "259", i: "8", p: "1553-60" },
  Hu2026: { pmid: "42127389", doi: "10.1056/NEJMoa2514120", au: ["Hu W", "Jing X", "Chen Z"], n: 50, title: "Endovascular Treatment of Medium-Vessel-Occlusion Strokes", j: "N Engl J Med", y: 2026, v: "394", i: "19", p: "1894-1904" } },

images: {
  s_dwi11: { src: "img/mri1_ax_dwi.webp", cap: "Diffusion MRI at hour 11, lower cerebellum.", credit: "OpenNeuro ds000221 (CC0), prepared for teaching" },
  s_dwi47: { src: "img/mri2_ax_dwi.webp", cap: "Diffusion MRI at hour 47, the same slice.", credit: "OpenNeuro ds000221 (CC0) · ISLES 2022 (CC BY 4.0), prepared for teaching" },
  s_ct10: { src: "img/ct0_zoom_pf.webp", cap: "Plain CT at hour 10, back of the skull.", credit: "ISLES’24 (CC BY-NC-SA 4.0), modified for teaching" },
  s_ct60: { src: "img/ct2_zoom_pf.webp", cap: "Plain CT at hour 60, the same slice.", credit: "ISLES’24 (CC BY-NC-SA 4.0), modified for teaching" }
},

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  /* ---------------------------------------------------------------- phase 1: the call */
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. The page came at 18:20, and you reach the bedside at 18:35."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 18:35", k: [["Dizzy for", "10½ h"], ["CT", "normal"]] } },
    say: "Daniel Park is 61 and owns a restaurant with forty seats. At eight this morning he was carrying in a crate of cabbage when the room began to spin. The emergency team has done blood tests, an ECG and a CT, and gave two drugs and a liter of fluid. They think of vestibular neuritis: the nerve of one balance organ suddenly stops working. It is unpleasant and harmless, and it is a fair guess. The panel on the right is yours: write down what you think of, and rank it.",
    ask: "What would have to be true for him to go home safely tonight?",
    consider: [
      "The trouble would have to sit in his ear or its nerve, and somebody would have had to show that.",
      "The CT would have to be able to see the dangerous causes at hour ten. Keep that question for later.",
      "Somebody would have had to see him walk. He failed that test at 18:15."
    ],
    faq: [
      ["How often is a dizzy person in the emergency department having a stroke?", "In about 4 to 6 of 100, if you count everybody who comes with dizziness[@NewmanToker2013]. In people who are dizzy without a break, have nystagmus (beating eyes) and at least one risk factor, it was more than half in one referral center (59.5% of 190)[@NewmanToker2013]."]
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: what do you ask first?",
    say: "Before you walk in: you have one question. His answer decides which examination comes next.",
    ask: "Vote. Which question do you want answered first?",
    consider: [
      "When it started, and whether it has stopped since. Timing and trigger, the thing that sets it off, sort dizziness into a few groups, and each group has its own test[@NewmanToker2015].",
      "The word he uses is a weak guide. People change it within minutes. What they say about duration and triggers stays the same[@NewmanToker2007]."
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1.5, title: "History: what he says, and what he says when asked",
    act: { hx: ["hx-onset", "hx-still", "hx-side", "hx-hear", "hx-head", "hx-spells", "hx-other", "hx-home"] },
    say: "He answers with his eyes shut. It came within a second or two and has not stopped in ten and a half hours. It is there when he lies still. Two things came out only because somebody asked: a dull ache at the back of his head since noon, and two spells last month in which he walked like a drunk for ten minutes, without a drop. The rest is one click away and is all “no”: no weakness, no numb face, no double vision, no neck pain.",
    ask: "What came out only because somebody asked, and which of it worries you most?",
    consider: [
      "The headache. Next to the spinning it was nothing to him.",
      "Two spells of ten minutes that nothing set off, 23 and 12 days ago. His wife saw one and rang the doctor’s office. The advice was to drink more.",
      "No alcohol for three days, no sleeping pill, no seizure medicine. Remember that for the second eye test."
    ]
  },
  {
    id: "p-map", phase: 1, slide: "map", t: 2, title: "Sort first: five dizzy people",
    say: "Two questions are enough to sort dizziness. Does it come in spells, or does it not stop? And is there a trigger, something that sets it off, such as rolling over in bed? Every corner of this map has its own causes and its own test.",
    ask: "Place the five people. In which corner does Daniel belong?",
    consider: [
      "Without a break, and set off by nothing. Two illnesses matter in this corner: a balance nerve that has failed, and a stroke.",
      "His two spells last month belong in another corner: spells that nothing sets off.",
      "Dix-Hallpike, lying down quickly with the head turned, is the test for people who are well until they move."
    ],
    faq: [
      ["Why do the three eye tests mean nothing in the other corners?", "They ask whether an ear has just failed. In a person who feels well at the moment, both ears work, so the head impulse is normal, and you would read that as a stroke. The guideline limits the tests to people who are dizzy now and have nystagmus[@Edlow2023]."]
    ]
  },
  {
    id: "p-shake", phase: 1, slide: "shake", t: 1, title: "Try it yourself: shake your head",
    say: "Three eye movements will decide this evening. The first one tests a reflex you use all day long. Read the line on the screen while you shake your head. Then hold still and let the line do the moving.",
    ask: "When could you read it, and when not?",
    consider: [
      "While your head moves, the balance organs in your inner ears drive your eyes the other way. That takes 9 thousandths of a second[@Collewijn2000].",
      "When the line moves, your eyes have to see it first. That takes more than ten times as long[@Carl1987]."
    ]
  },
  {
    id: "p-impulse", phase: 1, slide: "impulse", t: 1, title: "Eye test 1: head impulse",
    say: "“Mr. Park, keep your eyes on my nose.” Both hands on his head, then one small, quick turn that he does not expect. You see it in slow motion.",
    ask: "Do his eyes stay on the target, or do they slip and jump back? Look at both sides.",
    consider: [
      "They stay, to his right and to his left, five times out of five.",
      "In a slow turn his vision can keep up, and the test shows nothing."
    ]
  },
  {
    id: "p-note", phase: 1, tab: "notes", t: 0.5, title: "What the emergency resident wrote",
    act: { note: "n-ed", ex: ["em-hit-r", "em-hit-l"] },
    say: "You have just done the first eye test. The emergency resident did it too, an hour and a half ago, at the end of a long line of patients. Open the note and find the sentence.",
    ask: "What did the resident see, and what did they make of it?",
    consider: [
      "“Head impulse test normal, no corrective saccade, reassuring.” The same finding as yours. A saccade is a quick jump of the eyes.",
      "The rest of that paragraph comes back test by test: a nystagmus without a direction, a Dix-Hallpike called positive, a gait “deferred, too dizzy”."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: is a normal test good news?",
    say: "The resident saw what you saw, and the note calls it reassuring.",
    ask: "Vote. Do you agree?",
    consider: [
      "The resident looked at the right thing and saw it correctly. Only the meaning is turned round.",
      "If one ear had failed, this test would have to be abnormal. A normal result leaves ten hours of spinning without an ear to explain it[@Kattah2009 @Kim2022].",
      "The Dix-Hallpike “positive on both sides”: he was dizzy before it began, and lying down fast makes every dizzy person worse. A true positive starts after a pause, beats upward with a twist, and is gone within a minute[@Bhattacharyya2017]."
    ]
  },
  {
    id: "p-arc", phase: 1, slide: "arc", t: 1.5, title: "Why normal is the bad sign",
    act: { ex: ["em-dh"] },
    say: "Here is the wiring. The head turns, fluid moves in the rings of the inner ear, and the nerve fires. The signal crosses in the brainstem, the stalk between brain and spinal cord, and reaches the muscles of the eyes. Look at it healthy first, then with one nerve gone, then with the damage farther back.",
    ask: "The right nerve is gone. What will the eyes do when the head turns to the right?",
    consider: [
      "They go along with the head and have to jump back. That jump is the sign of a dead ear or nerve.",
      "Damage behind the wire makes a person just as dizzy, and the wire still works."
    ],
    faq: [
      ["Can neuritis ever pass this test?", "Rarely. When only the lower branch of the nerve fails, the sideways turn stays normal: 9 of 703 people with neuritis or labyrinthitis in one clinic. Their eyes beat downward with a twist, also straight ahead[@Kim2012]. His are steady straight ahead and change direction with the gaze."],
      ["Does a stroke never give an abnormal head impulse?", "It can. A stroke in the outer pons, the middle of the brainstem, where the nerve enters, or in the inner ear itself breaks the wire as well. In the first study the cover test found two of three such strokes[@Kattah2009]. New deafness in one ear is the other warning[@Anburajan2026]."],
      ["Is a video recording better than my eyes?", "It is finer. In 17 people with a stroke in this part of the brain the recordings showed small, equal losses on both sides, and in neuritis a clear difference between the sides[@Nam2021]. The recording is a help where nobody is trained, and it is not a reason to wait."]
    ]
  },
  {
    id: "p-gaze", phase: 1, slide: "gaze", t: 1, title: "Eye test 2: nystagmus",
    say: "The note says “horizontal nystagmus on lateral gaze” and stops there. Let him look to his right, straight ahead, and to his left. Whenever he looks to a side, his eyes drift slowly and jump back quickly. That is nystagmus, and it is named after the quick part.",
    ask: "Point with your finger where the quick beat goes, each time he looks to a side.",
    consider: [
      "To the right when he looks right, to the left when he looks left, and nothing straight ahead. The direction changes with the gaze.",
      "Only 1 or 2 of 100 people with a cause in the ear show this[@Shah2023].",
      "Alcohol, seizure medicines and sedatives do the same to healthy people. He has had none of them. The beat was seen at 17:10, before the meclizine."
    ],
    faq: [
      ["What if it never changes direction?", "Then the ear is more likely, but it is no proof. In 240 people with a stroke in the cerebellum alone, 25 looked like neuritis[@Lee2006]. The head impulse is what separates them: normal in the stroke, abnormal in neuritis."]
    ]
  },
  {
    id: "p-cover", phase: 1, slide: "cover", t: 1, title: "Eye test 3: cover test",
    act: { ex: ["em-center", "em-right", "em-left"] },
    say: "The third test. Cover one eye, then the other, back and forth, while he looks at a point across the room. Watch the eye that has just been uncovered.",
    ask: "Does it have to move up or down to find the target again?",
    consider: [
      "The left eye comes down and the right eye comes up, every time. His left eye stands a little higher than the right, by 3 prism diopters, which is less than 2 degrees.",
      "He does not see double, although his eyes are out of line. He will not complain of it, so you have to test for it."
    ],
    faq: [
      ["Does the side of the skew show the side of the damage?", "Not reliably. In 31 people with a stroke of the cerebellum and a tilted sense of upright, 23 leaned away from the stroke, as he does, and 8 toward it. Which way it goes depends on the part that is hit[@Baier2008]. Use the presence of a skew, not its direction."]
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "Everything else is normal, lying down",
    act: { ex: ["ea-rub", "vi-pupils", "cn-v", "cn-ix", "ms-speech", "co-fnf", "co-heel", "sc-nihss"] },
    say: "The rest takes four minutes, and all of it is normal. Eight findings are open here: hearing, pupils, the feeling in the face, the throat, speech, finger to nose, heel to shin, and the NIH Stroke Scale, the fifteen items every stroke team uses. It gives him zero points. Strength, reflexes and feeling in the limbs are normal as well.",
    ask: "Zero points. What has nobody asked him to do yet?",
    consider: [
      "To sit, to stand, to walk. The scale has no line for any of them[@Alemseged2022], and all eight tests were done lying down.",
      "Hearing is the quiet fourth test. His is equal on both sides. Keep it in mind for the last patient of this hour.",
      "Keep the other normal findings as well. In a few minutes they will tell you where the damage is not."
    ],
    faq: [
      ["Is a zero common in strokes that make people dizzy?", "In 15 people with small strokes of this kind, only 27% had any focal sign[@SaberTehrani2014]. A version of the scale for the back of the brain adds three points for an unsteady trunk or gait[@Alemseged2022]."]
    ]
  },
  {
    id: "p-sit", phase: 1, slide: "sit", t: 1, title: "Sit him up",
    act: { ex: ["em-cover"] },
    say: "The note says “gait deferred, too dizzy”. His legs are strong, so sit him on the edge of the bed. With both hands pressed on the mattress he holds for ten seconds. Now he crosses his arms on his chest, with a helper on each side.",
    ask: "What will happen? Say it before he lets go.",
    consider: [
      "He falls to the left within two seconds, like a plank, three times out of three. On the stroke scale that is still a zero.",
      "A person with a silent ear is miserable and veers to one side, but can sit. In 114 people with ongoing vertigo, only those with a stroke fell while upright[@Carmona2016].",
      "And if the eyes do not beat at all, the three eye tests cannot be used. Then the trunk decides[@Carmona2023]."
    ],
    faq: [
      ["How good is the trunk as a test?", "An unsteadiness of grade 2 or 3 found 71% of central causes, with a specificity of 83%[@Martinez2024]. In one study 15% of people with acute vertigo were unsteady without any nystagmus[@Carmona2023]."]
    ]
  },
  {
    id: "p-hints", phase: 1, slide: "hints", t: 2.5, title: "The lab: three patients, three tests",
    act: { ex: ["ba-hands", "ba-cross", "ba-stand", "ba-grade"] },
    say: "Now you do it yourself, on three people at once. The three tests together are called HINTS: head impulse, nystagmus, test of skew. All three have been dizzy for hours without a break, and all have nystagmus. A is Daniel. Mark what you see, and call each one at the end: ear or brain.",
    ask: "Which of the three has a problem of the ear?",
    consider: [
      "B. Her eyes jump when the head turns to her left, the nystagmus always beats to her right, and the cover test is quiet. Her left ear has fallen silent.",
      "C is the difficult one. The head impulse says ear, the cover test shows a skew. One brain sign is enough.",
      "Together the three tests find 95 of 100 strokes in trained hands[@Tarnutzer2023]. Each one alone finds far fewer."
    ],
    faq: [
      ["Can I rely on this after one lecture?", "Not yet. The emergency medicine guideline asks clinicians to be trained in these tests before they use them[@Edlow2023]. When emergency physicians and neurologists examined together in one study, specificity was only 44%[@Ohle2020]. Practice on your next dizzy patients, and compare with somebody who knows the tests."]
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1, title: "Question 3: where is the damage?",
    act: { ex: ["sc-hints"] },
    say: "It is in the brain. Now say where. Four places are marked. A, the balance nerve, carries the signal of the ear. B, the side of the medulla at the foot of the brainstem, serves the face, the voice and the pupil. C and D belong to the cerebellum, the small brain at the back: C steadies the middle of the body, D steers the hand and the speech.",
    ask: "Vote. Which normal finding rules out each of the other places?",
    consider: [
      "He cannot hold his trunk, and he cannot hold his gaze. Both are the work of the lower middle part of the cerebellum.",
      "His hands are exact and his speech is clear, so the outer half works.",
      "No numb face, no hoarse voice, no small pupil: that speaks against the side of the medulla."
    ],
    faq: [
      ["Can a stroke of the medulla look just like this?", "Now and then. Of 15 small strokes that made people dizzy, 60% lay in the side of the medulla, and only 27% of the 15 had any sign besides the dizziness[@SaberTehrani2014]. A normal face, voice and pupil make it less likely. They do not exclude it."]
    ]
  },

  /* ---------------------------------------------------------------- phase 2: the scans */
  {
    id: "p-mri1", phase: 2, tab: "imaging", t: 1, title: "19:28: read the MRI yourself",
    act: { ord: ["etoh", "uds", "coag", "lft", "mri-brain-wo"], hold: { until: "p-cta", ids: ["cta-hn"] }, viewer: { order: "mri-brain-wo", series: "dwi", world: [-2, -60, -44], findings: false }, clock: { t: "Day 0, 19:28", k: [["MRI", "on the screen"], ["Arteries", "not seen yet"]] } },
    say: "The emergency physician agrees to keep him for now. The MRI scanner had a free slot at 19:05, and the scan took 17 minutes. Before you look, finish this sentence on paper: if the MRI is normal, I will … Then go to the place you pointed at. Diffusion pictures light up where cells are dying and water no longer moves. The ADC map is the control: there the same place has to be dark.",
    ask: "What do you see in the lower left cerebellum?",
    consider: [
      "Both sides look the same on the diffusion pictures and on the ADC map. No stroke shows.",
      "Keep the paper with your sentence. The next question asks for it."
    ]
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 1, title: "Question 4: the MRI is normal",
    say: "The report says: normal MRI of the brain. The emergency physician reads it on the same screen. “The blood is normal, the CT is normal, and now the MRI is normal. Can he go?”",
    ask: "Vote. What do you do now?",
    consider: [
      "Look at your sentence from two minutes ago.",
      "You repeated the head impulse and the sitting test when he came back from the scanner. He is the same as before.",
      "The scan did help. It takes a tumor, an inflammation and an old bleed off the list."
    ],
    faq: [
      ["Why not skip the MRI altogether?", "The guideline does not want it as a routine first test when a trained examiner is there[@Edlow2023]. Where nobody is trained, it is the practical choice, and then a normal early result needs a second look in one or two days."]
    ]
  },
  {
    id: "p-misses", phase: 2, slide: "misses", t: 1, title: "What each test can miss",
    say: "Two normal scans stand against one examination. Which do you believe? Guess before you see the numbers.",
    ask: "Of 100 people whose dizziness comes from a stroke, how many does each test find?",
    consider: [
      "CT: about 28. MRI in the first two days: 85. The three eye tests in trained hands: 95.",
      "Be fair to the MRI. It mostly misses small strokes: 8 of 15 small ones, against 7 of 90 larger ones[@SaberTehrani2014]. When it misses, the examination is the safety net."
    ],
    faq: [
      ["Why does CT see so little there?", "A fresh stroke differs from healthy brain by a little water, and the thick bone around the cerebellum throws streaks across the picture. His own report says so: the streaks “limit the view”."],
      ["Why can an early diffusion scan be blind?", "Nobody has a full explanation. Missed strokes were milder and more often in the back of the brain[@Simonsen2015], 19% there against 2% in the front in one series[@Oppenheim2000]."]
    ]
  },
  {
    id: "p-talk", phase: 2, slide: "talk", t: 1.5, title: "19:30: Hana asks why he can’t come home",
    act: { ord: ["talk"] },
    say: "His daughter Hana teaches science. She has seen every result on her phone. These are the words the resident used, sitting down, with Daniel, his wife Grace and Hana.",
    ask: "Say the second line aloud, as you would to her. What would you add?",
    consider: [
      "She is right about the tests, so start there.",
      "Tell them what to watch for. They sit beside him longer than any of us.",
      "He agreed to stay, “if Luis can do the soup”."
    ]
  },
  {
    id: "p-cta", phase: 2, tab: "imaging", t: 1.5, title: "20:05: look at the arteries",
    act: { rp: "engine", release: ["cta-hn"], viewer: { order: "cta-hn", series: "cta", findings: false }, clock: { t: "Day 0, 20:05", k: [["MRI", "normal"], ["Arteries", "on the screen"]] } },
    say: "The CT scanner was busy with a trauma until 19:35. Now the angiogram is on the screen, with contrast in the arteries. Follow the two vertebral arteries, which climb through the neck and join to form the basilar artery in front of the brainstem.",
    ask: "Where does one of them stop?",
    consider: [
      "The left one stops inside the skull at a plaque, a hard deposit in its wall, just where its branch to the lower cerebellum should begin.",
      "The right one is half closed at the same level, and it now feeds the brainstem alone. His blood pressure must not fall tonight.",
      "The basilar artery is open, so there is no work for a catheter.",
      "The panel on the right has weighed every finding so far, the normal ones included. It shows groups, no names yet. The inner ear began level with the arteries and is now down to about 1%, and the normal MRI did not bring it back. It is a teaching model."
    ],
    faq: [
      ["Would it have been better to do this with the first CT?", "Yes. He had been triaged as an inner ear. Ordered together with the CT at 18:00, the angiogram would have answered the question before anybody paged you."]
    ]
  },
  {
    id: "p-void", phase: 2, slide: "void", t: 1, title: "Back to the normal MRI",
    say: "Now go back to the scan that was called normal. These are the T2 pictures, in which water is bright. At the level of the medulla the two vertebral arteries lie on either side.",
    ask: "Compare the two arteries. Which one is not black?",
    consider: [
      "The left one. Blood that moves gives no signal on T2, so an open artery is black.",
      "The report did not mention it, and nobody had asked. Write your question into the order: “Are both vertebral arteries black?”"
    ]
  },
  {
    id: "p-artery", phase: 2, slide: "artery", t: 1.5, title: "One artery and what it feeds",
    say: "Three findings, one map. The artery stops where the branch to the lower cerebellum begins. Turn the brain round and look at what this branch feeds: the lower vermis, which is the strip in the middle of the cerebellum, and the tonsil, a small lobe at its lower edge that has nothing to do with the throat.",
    ask: "Which part explains the fall, and which part the nystagmus?",
    consider: [
      "The lower vermis steadies the trunk. The hands are steered higher up, by another artery.",
      "The lower vermis and the tonsil also hold the gaze. In 21 people with a stroke of the cerebellum, nystagmus of his kind went with damage there[@Baier2011].",
      "In people whose stroke looked like neuritis, it lay in the middle branch of this artery in 24 of 25[@Lee2006]."
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1, title: "20:15: where does he sleep tonight?",
    act: { clock: { t: "Day 0, 20:15", k: [["CT and MRI", "normal"], ["Left vertebral", "closed"]] } },
    say: "The emergency department needs bed 11. He has a normal CT, a normal MRI, a left vertebral artery that is closed inside the skull, and zero points on the stroke scale. The hospital offers five kinds of beds.",
    ask: "Choose one, and say what has to happen in that bed at two in the morning.",
    consider: [
      "Home: he cannot sit, and seventeen steps lead to his door.",
      "Observation or a general ward: nobody there wakes him every two hours and looks at his eyes.",
      "Stroke unit, with a monitor: the team’s choice. Intensive care tonight is defensible as well; he is wide awake, and they will take him if that changes."
    ]
  },
  {
    id: "p-order", phase: 2, tab: "orders", t: 1, title: "Sign tonight’s orders",
    act: { dispo: "stroke", ocat: "set:stroke" },
    say: "Two order sets are waiting for a dizzy man. One treats the symptoms, with meclizine, diazepam and a scopolamine patch, three drugs that calm and make sleepy: eight orders for about $61. The other is the first day in a stroke unit: seventeen orders for about $830. Put a set on the right, read the alerts, and sign what he needs tonight.",
    ask: "Which orders do you strike, and which one matters most?",
    consider: [
      "Strike the three drugs. Sleepiness is the sign you will be watching for.",
      "Aspirin 325 mg after the swallow test. Clopidogrel, a second drug against clotting, stays out for now, because he may need an operation. That is judgment: for a minor stroke the guideline asks for both drugs for 21 days[@Prabhakaran2026].",
      "Leave 168/90 alone. The right vertebral artery needs the pressure.",
      "What matters most costs nothing: somebody wakes him every two hours, and knows whom to call."
    ],
    faq: [
      ["Why no thrombolysis?", "It is hour twelve. The guideline supports it up to 4.5 hours, and up to 9 with a scan that shows tissue to save[@Prabhakaran2026]. One trial helped people with a stroke in the back of the brain up to hour 24[@Yan2025]. He fits it by the clock and by his CT, but it asked for at least 1 point on the stroke scale[@NCT05429476], and he has 0. With an operation possible, the team did not stretch that. It is a judgment (backup slide “Thrombolysis by the hour”). Had he come at hour two, zero points would not have excluded him: a man who cannot sit is disabled."],
      ["Why no heparin?", "He has no clot from the heart and no torn artery. For a stroke of this kind the guideline prefers antiplatelet drugs[@Prabhakaran2026], and heparin would stand in the way of an operation."]
    ]
  },

  /* ---------------------------------------------------------------- phase 3: day 1 */
  {
    id: "p-day1", phase: 3, tab: "exam", t: 1, title: "Day 1, 08:40: the same tests again",
    act: { ex: ["n3-gcs", "n3-hit", "n3-nys", "n3-skew", "n3-sit", "n3-fnf", "n3-heel", "n3-nihss"], ord: ["c-stroke", "swallow-screen", "tx-asa", "tx-atorva", "tx-ondans", "tx-mivf", "nur-neuro-q2h", "nur-tele", "nur-hob30", "nur-npo", "nur-fall", "nur-scd", "nur-bp-goal", "tsh"], clock: { t: "Day 1, 08:40", k: [["Hour", "25"], ["GCS", "15"]] } },
    say: "Stroke unit, bed 4. He slept in pieces. The room turns more slowly, and he feels less sick. You repeat the same tests in the same order as last night. His coma scale, the GCS, is 15: fully awake.",
    ask: "He feels better. Are you relieved?",
    consider: [
      "One line is new. The left heel misses the shin in two of three tries, on the side he falls to. The stroke scale goes from 0 to 1.",
      "You find this only if you do the same examination every morning.",
      "He has one wish for tonight: “Let me sleep.”"
    ]
  },
  {
    id: "p-results", phase: 3, tab: "results", t: 0.5, opt: true, title: "The night’s results: one number with a story",
    act: { rsel: "chem", hx: ["hx-adh"], ord: ["lipid", "a1c", "esr", "crp", "ck", "tte", "c-pt", "c-slp"] },
    say: "Eight results, and one of them has a story. His LDL, the cholesterol that builds plaque, is 131. Seven months ago it was 84, with a tablet. He had told everybody that he takes it, until somebody asked: “Most people skip some of their tablets. Which one do you skip?” He stopped it five months ago, because his calves hurt.",
    ask: "What do you say to him now, with Grace beside the bed?",
    consider: [
      "Thank him first. A man who is scolded hides the next one. His CK is normal, 142 U/L. He gets atorvastatin in its place, with one request: call before you stop it.",
      "The heart ultrasound shows a slightly thick wall from years of high pressure, no clot and no hole, and the monitor no atrial fibrillation. The cause sits in the artery.",
      "Physical therapy has put the trunk into numbers: 30 seconds with both hands on the bed, 2 seconds without."
    ]
  },
  {
    id: "p-room", phase: 3, slide: "room", t: 1, title: "If it swells",
    say: "Damaged tissue takes up water and swells. In the lower cerebellum there is little room for that. Look at the place, and at the fourth ventricle, the one passage by which the fluid of the brain leaves it.",
    ask: "When the swelling begins, what gives way first, and what would you notice in him?",
    consider: [
      "The passage between brainstem and cerebellum is squeezed shut. Fluid backs up above it, and he gets sleepy.",
      "Then the brainstem is pressed: eyes, pupils, pressure, pulse, and last the breathing. The pupils can become small and slow long before one gets wide[@Wijdicks2014].",
      "So the first sign is a man who is a little harder to wake."
    ]
  },
  {
    id: "p-danger", phase: 3, slide: "danger", t: 1, title: "How long do we keep waking him?",
    say: "“Tonight, let me sleep.” It is a fair wish, because every check wakes him. Bet on the hour after which you would stop.",
    ask: "After which hour would you let him sleep through?",
    consider: [
      "Not tonight. He is at hour 25. All 33 dangerous swellings in this series came between hour 24 and hour 144, 13 of them after hour 72[@Baki2025].",
      "When is he safe? Nobody has tested it, and the guideline calls it an open question[@Prabhakaran2026]. This team plans six days of checks, longer if he is drowsy."
    ],
    faq: [
      ["How many swell at all?", "In people whose stroke already takes up room, 33 of 93[@Baki2025]. Of 150 people with any stroke of the cerebellum in intensive care, 38 were operated on[@Wang2022]."],
      ["Is it not cruel to wake a man every two hours for a week?", "It is hard, so make each check short: name, date, one look at the eyes, one squeeze. Lights low, no blood draws at night, nobody else in the room. A sleeping pill would take away what you are looking for."]
    ]
  },

  /* ---------------------------------------------------------------- phase 4: day 2 */
  {
    id: "p-q5", phase: 4, slide: "q5", t: 1, title: "Question 5: the phone rings at 06:05",
    act: { clock: { t: "Day 2, 06:05", k: [["Hour", "46"], ["GCS", "15 → 14"]] } },
    say: "The second night, in two calls. At 00:15 he vomits again, lying still, with a headache of 5. He is awake, GCS 15, and the examination is as before. The MRI is planned for 08:00. At 06:05 the night nurse calls again.",
    ask: "First 00:15: do you scan him now, or wait for the MRI? Then vote on 06:05: what comes next, and in which order?",
    consider: [
      "At 00:15 a CT is a good choice: five minutes, and it shows whether there is still room. Waiting can be defended only with more eyes on him. This team did not scan, went to checks every hour and moved the MRI up to 07:00.",
      "At 06:05 there is nothing left to weigh. One point on the coma scale is the sign you wrote on his door.",
      "Look at the headache line. It climbed for hours before the score moved. At four she had to say his name twice.",
      "The scan will show how bad it is. The call does not have to wait for that."
    ],
    faq: [
      ["What speaks against a CT at 00:15?", "He has to lie flat for it and leave the unit for half an hour, and a scan that shows room can make everybody look away. It never replaces the checks: they caught the change at 06:00."]
    ]
  },
  {
    id: "p-mri2", phase: 4, tab: "imaging", t: 1, title: "06:45: the second MRI",
    act: { ex: ["n4-gcs"], ord: ["mri-repeat", "nur-neuro-q1h", "c-nsgy", "c-nicu", "type-screen"], viewer: { order: "mri-repeat", series: "dwi", findings: false }, clock: { t: "Day 2, 07:10", k: [["Hour", "47"], ["Surgeon", "called 06:15"]] } },
    say: "The resident was at the bedside at 06:12 and called neurosurgery at 06:15, before any scan. The MRI ran at 06:45 with a nurse beside him. Go to the same place as on the first evening, then use “Find it yourself”.",
    ask: "What is there now, and is the fourth ventricle still open?",
    consider: [
      "The lower left cerebellum is bright on diffusion and dark on the ADC map, up to a sharp edge at the midline.",
      "The fourth ventricle is narrower and pushed 1 mm to the right, but open. The ventricles above it are not enlarged."
    ],
    faq: [
      ["What would a CT at 00:15 have shown?", "Most likely the dark area in the lower left cerebellum, six hours earlier, and a fourth ventricle that was still open. No reason to operate at that hour, but the surgeon would have known him since one in the morning."]
    ]
  },
  {
    id: "p-dx", phase: 4, slide: "dx", t: 1, title: "The name",
    say: "The same slice of the same man, thirty-six hours apart. Now the illness has a name, and it lies exactly where you put your finger on the first evening. An infarct is tissue that has died because its artery closed.",
    ask: "Which of the three pieces would have been enough to keep him in the hospital?",
    consider: [
      "The first one. The examination was complete at 18:58 on Day 0.",
      "A stroke of this size is usually seen on the first MRI. He is the exception that the examination protects against."
    ],
    faq: [
      ["Did the stroke happen later, after the first MRI?", "Some of it may have. He had the full signs at hour ten, and the heel failed only the next morning, so the damage may have grown. The scan cannot tell."]
    ]
  },
  {
    id: "p-q6", phase: 4, slide: "q6", t: 1, title: "Question 6: operate this morning?",
    act: { clock: { t: "Day 2, 07:50", k: [["Volume", "28 mL"], ["GCS", "14"]] } },
    say: "The neurosurgeon is at the bedside. Daniel is drowsy. He opens his eyes when you speak, tells the date and why he is here, and falls asleep again.",
    ask: "Vote. What do you advise?",
    consider: [
      "Two reasonable neurosurgeons can disagree here. No randomized trial has tested the operation.",
      "The team chose to wait, with everything ready and a written list of what ends the waiting."
    ]
  },
  {
    id: "p-surgery", phase: 4, slide: "surgery", t: 1, title: "What is known about the operation",
    say: "This is the largest comparison so far: 531 people in five German hospitals. Some were operated on and some were not, and the surgeons had chosen who. Look at the first line, then at the second.",
    ask: "He has 28 milliliters. On which side of the line is he, and how sure can you be?",
    consider: [
      "Above 35 mL, 61% of the operated and 25% of the others looked after themselves a year later, alone or with some help. The odds of doing well were 4.8 times as high. The true figure may lie anywhere from 1.2 to 19, because only a dozen people in this group had no operation[@Won2024].",
      "Below 25 mL the picture is reversed. In the whole group there was no difference."
    ],
    faq: [
      ["Are the dead people hidden in these numbers?", "They count as a bad outcome. In another series 39% of 56 operated people had died when they were followed up three years later or more[@Jttler2009]."]
    ]
  },
  {
    id: "p-card", phase: 4, slide: "card", t: 1, title: "What will make us operate",
    act: { ord: ["central-line", "art-line"], clock: { t: "Day 2, 08:20", k: [["Bed", "ICU 9"], ["Checks", "every hour"]] } },
    say: "The surgeon, the stroke team and intensive care agree on one card and tape it to his monitor. Before you see it, write two lines of your own that begin with “We operate if”.",
    ask: "Which of your lines is not on the card, and which of theirs had you forgotten?",
    consider: [
      "Any one of the four is enough. Nobody has to add them up at night.",
      "A central line, a catheter in a large vein, went in this morning. Through it concentrated saline can be given within minutes: salt in the blood draws water out of the brain. It is a bridge to the operation, for an hour or two.",
      "A good line names a number or a sign. “If he gets worse” is not a line: at four in the morning everybody reads it differently."
    ]
  },
  {
    id: "p-wish", phase: 4, tab: "history", t: 0.5, title: "14:00: ask him while he can answer",
    act: { hx: ["n4-wish"], ex: ["n4-cap"], ord: ["c-interp", "c-sw"], clock: { t: "Day 2, 14:00", k: [["Hour", "54"], ["GCS", "14"]] } },
    say: "A quiet afternoon. His wife, his daughter and the teams stand around the bed, with an interpreter on the phone for the medical words. He keeps his eyes shut between sentences, and he knows what he is saying.",
    ask: "You have heard him. What has to be on paper before he falls asleep again?",
    consider: [
      "His sentence, word for word. Somebody may have to read it aloud.",
      "Who speaks for him when he cannot. He names Grace, in writing.",
      "That he could decide at 14:00, and how you know: he told the plan back in his own words."
    ]
  },
  {
    id: "p-watch", phase: 4, slide: "watch", t: 1, title: "Say “now” when you would call",
    say: "This is his second day in intensive care, check by check. On the left is the card with the four lines. On the right is what the nurse writes down.",
    ask: "Say “now” at the moment you would pick up the phone.",
    consider: [
      "At 18:00 he needs a louder voice than at four o’clock. No line of the card is met.",
      "At 20:00 three of the four are met in the same hour. One page went to everybody at 20:02.",
      "A line such as “needs a louder voice than at the last check” would have gained up to two hours."
    ]
  },

  /* ---------------------------------------------------------------- phase 5: that evening, and after */
  {
    id: "p-ct2", phase: 5, tab: "imaging", t: 1, title: "20:18: the CT",
    act: { ex: ["n5-gcs", "n5-eyes"], ord: ["ct-evening", "tx-hts23"], viewer: { order: "ct-evening", findings: false }, clock: { t: "Day 2, 20:26", k: [["GCS", "13"], ["Pulse", "54"]] } },
    say: "The concentrated saline is running while he lies in the scanner. You have the CT of the first evening for comparison. “Compare” puts them side by side.",
    ask: "Name three things that have changed since hour ten.",
    consider: [
      "A dark, swollen area in the lower left cerebellum: about 37 mL. It was 28 this morning.",
      "The fourth ventricle is a slit of 1.5 mm. It was 8.",
      "The third ventricle is 12 mm wide instead of 5, and the temporal horns, the side pockets of the ventricles, are open. That is the easiest place to see fluid backing up."
    ]
  },
  {
    id: "p-q7", phase: 5, slide: "q7", t: 1, title: "Question 7: what is the treatment?",
    say: "Four people stand around the bed. The left eye no longer turns outward, the pupils are slow, and the CT has been read by phone. Three lines of the card were met at eight. The scan is the fourth.",
    ask: "Vote. What do you do in the next hour?",
    consider: [
      "He has two problems. Fluid backs up, and the brainstem is pressed. A drain solves the first.",
      "The left eye fits. The sixth nerve, which turns the eye outward, is long and thin and gives way under pressure. It does not need a second stroke to explain it."
    ],
    faq: [
      ["Is a drain alone ever right?", "The advice has moved. In 2014 the American Heart Association wrote that a drain should come together with the opening of the skull[@Wijdicks2014]. The 2026 guideline calls the drain a reasonable first step that is often enough when fluid is the problem, and recommends the opening for pressure on the brainstem[@Prabhakaran2026]. Daniel had both."],
      ["Does the salt do him good in the long run?", "It buys time. The guideline accepts it as a bridge to the operation[@Prabhakaran2026]. In 76 episodes of herniation, a rise in sodium of 5 mmol/L or a level of 145 one hour later went with a reversal[@Koenig2008]. His rose from 139 to 144."],
      ["Why no steroids?", "The water sits inside dying cells. The guideline advises against steroids, cooling and barbiturates here[@Prabhakaran2026]."]
    ]
  },
  {
    id: "p-box", phase: 5, slide: "box", t: 1.5, title: "Three ways to make room",
    act: { hx: ["n5-consent"], ord: ["evd", "crani-post", "ct-postop", "intubation", "tx-fentanyl", "tx-rocuronium", "tx-propofol", "vent", "cxr-tube", "abg-vent", "tx-cefazolin", "csf-cells", "csf-prot", "csf-glu"], clock: { t: "Day 2, 21:35", k: [["Operating", "room"], ["Hour", "62"]] } },
    say: "Here is his day as a drawing. Drag the hour, or follow the steps. Then try the three ways to make room and watch what each one does to the box.",
    ask: "Why did the surgeon place the drain first and keep it closed?",
    consider: [
      "With the drain open and the back of the skull still closed, the pressure falls above and stays high below. The cerebellum can be pushed upward[@Kase1993].",
      "So: drain in at 21:52 and closed, bone off, dura open at 23:35, dead tissue out, drain opened at 23:40.",
      "By evening he could no longer tell back what was explained. Grace signed at 20:42: “He told you this morning. Do it.”",
      "The chart holds the rest of the night: breathing tube, antibiotic, fluid samples, the scan of the next morning. Nothing in it changes the plan."
    ],
    faq: [
      ["Does removing the dead tissue help?", "In a retrospective comparison of 92 people, 65% did well at discharge after removal and 28% after opening the skull alone[@HernandezDuran2024]. The surgeons had chosen the method, so other differences may explain part of it."]
    ]
  },
  {
    id: "p-outcome", phase: 5, slide: "outcome", t: 1, title: "What you could have told them",
    act: { hx: ["n5-day4", "n5-day12"], ord: ["c-pmr", "nur-discharge", "nur-driving", "ct-day8", "csf-gram", "path-cbl", "na-serial", "osm-serum", "tx-hts3", "tx-nicardipine", "ng-tube", "tx-tubefeed", "tx-famotidine", "tx-hep-ppx", "tx-bowel", "tx-amlodipine"], clock: { t: "Day 12, 09:00", k: [["Walks", "with help"], ["Stroke scale", "2"]] } },
    say: "He followed commands at ten the next morning, breathed on his own on Day 4 and went to rehabilitation on Day 12. Grace had asked on the second afternoon what usually happens. These are two groups of people like him.",
    ask: "What number would you give her, and how would you say it?",
    consider: [
      "Of 56 operated people about half looked after themselves years later, one in three with few or no limits, and about four in ten had died[@Jttler2009]. Say both.",
      "The German series said 61% after one year. This one says 52% after three years and more, in other hospitals. Neither is wrong, and neither is a promise.",
      "He is among the better outcomes. Luck has a part in that, and so has the nurse who called at 06:05."
    ]
  },
  {
    id: "p-clinic", phase: 5, tab: "notes", t: 0.5, title: "Day 90",
    act: { note: "n-clinic", hx: ["n5-day90"], ord: ["cta-d88"], clock: { t: "Day 90, 10:20", k: [["Walks", "alone"], ["Stroke scale", "1"]] } },
    say: "“I do the soup until eleven. Luis carries the cabbage.” He walks alone and turns carefully. His left heel still wavers, so the stroke scale gives him one point. On the evening when he could not sit, it gave him none.",
    ask: "One point today, none on that evening. What does the scale not count?",
    consider: [
      "The trunk. Sitting, standing and walking are not on the list, and that evening he could do none of them.",
      "What protects the artery that is left: aspirin for life, an LDL cholesterol below 70 mg/dL (his is 58), a blood pressure below 130/80, no cigarettes. No stent.",
      "And one sentence he repeated back: any new spell, even ten minutes, means 911 and not the phone line."
    ],
    faq: [
      ["Why no stent in the narrowed right artery?", "In a trial of narrowed brain arteries, stroke or death within 30 days came to 14.7% with a stent and 5.8% with drugs alone[@Chimowitz2011]. A later trial with experienced centers found no advantage either[@Gao2022]."]
    ]
  },
  {
    id: "p-q8", phase: 5, slide: "q8", t: 1, title: "Question 8: the next page",
    say: "The next morning the same emergency resident pages you. They have learned the three eye tests from Daniel, and they are worried.",
    ask: "Vote. Is this a stroke?",
    consider: [
      "She is well between the spells. She was well when the tests were done.",
      "A normal head impulse is alarming only in a person who is dizzy at that moment."
    ],
    faq: [
      ["How well does the maneuver work?", "In trials of the Epley maneuver, 56% were free of vertigo afterward, against 21% with a sham or nothing[@Hilton2014]."]
    ]
  },
  {
    id: "p-miss", phase: 5, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Each of these steps looked reasonable to a careful person on that evening.",
    ask: "Which of them would you have taken on a busy evening?",
    consider: [
      "Sitting him up with his arms crossed takes one minute. Nobody had done it before you came.",
      "After a discharge with “peripheral vertigo” a stroke within 30 days was rare, 0.18%, and still 9.3 times as frequent as in similar people (95% CI 4.3 to 20.3)[@Atzema2016]."
    ]
  },
  {
    id: "p-cost", phase: 5, tab: "cost", t: 0.5, title: "What it cost",
    say: "Three columns: the team’s orders, yours, and a pathway that keeps only what changed a decision. Prices are what Medicare, the public insurance for people over 65, pays in 2026.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "The CT angiogram, $377, was the one test of the first evening that changed the plan. It belongs to the first CT.",
      "Each MRI costs $195. One at 24 to 48 hours would have answered more than one on the first evening.",
      "Waking him every hour has no price on the list. It found the change before any scan did."
    ]
  },
  {
    id: "p-take", phase: 5, slide: "take", t: 1, title: "Three things to keep",
    say: "Before the three points appear: what will you do differently with the next dizzy patient?",
    ask: "Write down one sentence for yourself.",
    consider: ["The Debrief tab in the chart compares your questions and orders with the team’s."]
  },
  {
    id: "p-q9", phase: 5, slide: "q9", t: 1, title: "Question 9: the last patient",
    say: "One more, and this one is dizzy right now. All three eye tests say ear.",
    ask: "Vote. Is she safe to go home?",
    consider: [
      "Neuritis is an illness of the balance nerve and spares the hearing. New deafness does not fit.",
      "The artery of the inner ear comes from the basilar artery’s branch to the pons, the middle of the brainstem. When it closes, the ear dies together with the brainstem beside it, and the head impulse is abnormal."
    ],
    faq: [
      ["How much does the hearing test add?", "For strokes in this territory, the three eye tests found 73%, and 91% when new deafness counted as a brain sign[@Anburajan2026]. Of 50 people with new deafness and ongoing vertigo, 29 had a central cause[@Anburajan2026]. Rubbing two fingers beside each ear is enough, as you did with Daniel."]
    ]
  },
  { id: "p-quiz", phase: 5, slide: "quiz", t: 7.5, opt: true, title: "Team quiz", say: "Fifteen questions, half a minute each, in teams or alone. Everything in them was on the way." }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Emergency department", title: "The room won’t stop spinning",
    html: `<div class="cover-l"><p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“61M, vertigo and vomiting since this morning. CT head normal, labs fine, exam nonfocal except he is too dizzy to walk. Vestibular neuritis. OK to go with meclizine and ENT follow-up?”<cite>Emergency Medicine, 18:20</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a man of about sixty with short grey hair"></figure></div>`,
    notes: "About 48 minutes of case and teaching, then a team quiz of 7 to 8 minutes. → moves through chart and slides in one sequence. Do not say “stroke” before Question 3, and do not say where before Question 3 is answered."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Sort a dizzy patient with two questions</h4><p>Has it stopped since it began? Does something set it off?</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Do and read three eye movements</h4><p>And know in whom they mean nothing.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Get him through the first week</h4><p>With a written list of what will make you act.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask him anything, examine him, order what you like.</li><li>Vote before the answer shows. A wrong vote costs nothing.</li><li>You will need your own head once, and your eyes all the time.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart. In a room: votes by fingers, held against the chest, and nobody is called on."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1", title: "A man says he is dizzy. What do you ask first?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you know</h4><p>61 years old. “Vertigo” and vomiting since this morning. He cannot walk. CT normal.</p>
<div class="stat frag" style="margin-top:34px"><b>52%</b><span>of dizzy people choose another word six minutes later. What they say about timing and triggers stays the same[@NewmanToker2007].</span></div></div>
<div>${mcq([["“Is it spinning, or are you light-headed?”", "The word changes."], ["“Does it get worse when you move?”", "Every vertigo does."], ["“When did it start, and has it stopped?”", "", 1], ["“Any weakness, numbness, trouble speaking?”", "Ask it too. Most small strokes of this kind show none[@SaberTehrani2014]."]])}
<div class="strip frag"><b>C.</b> Timing and trigger choose the examination.</div></div></div>`,
    notes: "Votes by fingers. The statistic appears with the answer: 872 dizzy people in two emergency departments. Option A is what most of the room was taught. Option D: 27% of small strokes with ongoing vertigo showed a focal sign."
  },
  {
    id: "map", kicker: "Sort first", title: "Five people say “dizzy”. Where does each one belong?",
    html: `<div data-anim="vertigo-map"></div>`,
    notes: "Let the room place all five before the first arrow key. The trap is E: worse with every movement, so many people put him in the upper row. Point to the red line."
  },
  {
    id: "shake", kicker: "Try it yourself", title: "Your eyes have a stabilizer. Test it",
    html: `<div data-anim="vertigo-shake"></div>`,
    notes: "Everybody shakes the head, about twice a second, a hand’s width to each side. People with a sore neck can move a finger in front of their face instead."
  },
  {
    id: "impulse", kicker: "Eye test 1 of 3", title: "Do his eyes stay on your nose?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "hints", person: "vertigo", pattern: "central-l", only: ["hit"] })}'></div>
<div class="sep side"><h4 class="lab">How to do it</h4><ol class="chk"><li><b>Say:</b> “Keep your eyes on my nose.”</li><li><b>Turn</b> the head 10 to 20 degrees, fast and without warning.</li><li><b>Watch the eyes.</b> They stay, or they slip with the head and jump back.</li><li><b>Both sides,</b> several times, in no order.</li></ol>
<div class="strip frag"><b>They stay, on both sides.</b> Say what you saw before you say what it means.</div></div></div>`,
    notes: "Two presses for each side: first the movement in slow motion, then the recording. Ask for fingers, one for “they stay”, two for “they jump”, before the recording appears. Do not interpret yet."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2", title: "“Head impulse normal, reassuring.” Do you agree?",
    html: `<div class="cols2 even"><div><h4 class="lab">Emergency note, 18:24</h4><blockquote class="pull">“Head impulse test normal, no corrective saccade, reassuring. Dix-Hallpike positive on both sides.”</blockquote><p class="cap">Corrective saccade: the eyes jump back to the target.</p></div>
<div>${mcq([["Yes. His balance system is healthy", "Then why does the room still spin?"], ["No. In a man who is dizzy now, it points away from the ear", "", 1], ["The Dix-Hallpike decides: loose crystals", "They spin for seconds, not for ten hours."], ["It says nothing without a video", "You saw what counts: no jump."]])}
<div class="strip c frag"><b>B.</b> An ear that makes a man vomit all morning has failed. Then his eyes would jump. They do not[@Kattah2009].</div></div></div>`,
    notes: "This is the paradox of the case. Leave ten seconds of silence after the vote. The word to correct is “reassuring”, and not the person who wrote it."
  },
  {
    id: "arc", kicker: "Why normal is the bad sign", title: "A dead nerve breaks this reflex. Damage farther back leaves it whole",
    html: `<div data-anim="vestibular" data-opts='${J({ steps: [
      { run: false, t: 0.15, side: "R", turn: "R", labels: ["canal-R", "nerve-R", "nucleus-R", "cross-R", "muscle-R"], cap: "The balance organ measures the turn of the head. Its signal crosses in the brainstem and drives the eyes the other way." },
      { run: true, side: "R", turn: "R", labels: ["muscle-R"], clear: true, cap: "All parts work: the head turns, and the eyes stay on the target." },
      { run: true, side: "R", turn: "R", dead: "nerve", labels: ["nerve-R"], clear: true, cap: "The right nerve is gone. Turned to that side, the eyes go along with the head and have to jump back. This is neuritis." },
      { run: true, dead: null, central: true, side: "R", turn: "R", labels: [{ p: "stroke-R", t: "Damage", s: "farther back in the brain" }, { p: "nucleus-R", t: "Balance nucleus", s: "spared" }], clear: true, cap: "The damage lies behind the wire. The person is just as dizzy, and the eyes stay on the target. This is what you saw in Daniel." },
      { run: true, dead: null, central: true, side: "R", turn: "R", labels: [], clear: true, cap: "The rule holds only for somebody who is dizzy now. In a person who feels well, a normal head impulse is simply normal." }] })}'></div>`,
    notes: "Before step 3 ask the room what the eyes will do. The example is drawn on the right side on purpose: his side is still open."
  },
  {
    id: "gaze", kicker: "Eye test 2 of 3", title: "Which way does the quick beat go?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "hints", person: "vertigo", pattern: "central-l", only: ["nyst"] })}'></div>
<div class="sep side"><h4 class="lab">Point with your finger</h4><p>He looks to his right, straight ahead, and to his left.</p>
<p class="frag"><b>Why it changes sides.</b> He cannot hold his eyes out there. They drift back and jump out again. Holding the gaze is work of the brainstem and the lower cerebellum[@Baier2011].</p>
<p class="frag"><b>An ear</b> pushes both eyes one way, wherever he looks[@Strupp2022].</p>
<div class="strip frag">Alcohol and seizure medicines imitate this. Ask, and measure.</div></div></div>`,
    notes: "First press: the movement. Everybody points in the direction of the quick beat. Second press: the recording with slow and quick parts in different colors."
  },
  {
    id: "cover", kicker: "Eye test 3 of 3", title: "Does the uncovered eye move up or down?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "hints", person: "vertigo", pattern: "central-l", only: ["skew"] })}'></div>
<div class="sep side"><h4 class="lab">Watch the eye that has just been uncovered</h4>
<p class="frag">His left eye stands higher. This is <b>skew</b>. No single eye muscle explains it: the signals that tell both eyes what is level no longer agree.</p>
<p class="frag"><b>Most do not have it.</b> Of 100 people with a central cause, 24 had it (95% CI 15 to 35)[@Shah2023]. With a stroke in the cerebellum alone, 4 of 100[@Kattah2009].</p>
<div class="strip c frag">Finding it counts. Missing it proves nothing.</div></div></div>`,
    notes: "The movement is small, about 3 prism diopters, less than 2 degrees. In the drawing it is easier to see than at the bedside. Do the test with the patient looking at a far target."
  },
  {
    id: "sit", kicker: "The test nobody had finished", title: "He holds himself with both hands. Now he crosses his arms",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "body", person: "vertigo", actions: [{ action: "sit", sit: "lean", side: "L", hands: true, label: "Hands on the mattress" }, { action: "sit", sit: "falls", side: "L", label: "Arms crossed" }, { action: "stand", stand: "falls", side: "L", label: "Standing" }], auto: true })}'></div>
<div class="sep side"><h4 class="lab">How unsteady is he?</h4><table class="bt tight"><colgroup><col style="width:16%"><col></colgroup><tbody><tr><td><b>0</b></td><td>Steady</td></tr><tr><td><b>1</b></td><td>Unsteady, walks alone</td></tr><tr><td><b>2</b></td><td>Stands, cannot walk alone</td></tr><tr><td><b>3</b></td><td>Falls while sitting or standing still</td></tr></tbody></table>
<div class="strip frag"><b>Grade 3.</b> In 114 people with ongoing vertigo, nobody with neuritis had it[@Carmona2016].</div>
<p class="cap frag">Specificity 99% (95% CI 98 to 100), sensitivity 36% (5 to 67)[@Tarnutzer2023]: strong when present, often absent.</p></div></div>`,
    notes: "Ask for the prediction before the second press. The first press shows the arms crossed, the next one the attempt to stand. A helper stands on the side he falls to."
  },
  {
    id: "hints", kicker: "The lab", title: "Three patients, three tests: ear or brain?",
    html: `<div data-anim="vertigo-hints"></div>`,
    notes: "Two and a half minutes. Rows can be clicked and replayed, and the head impulse has a switch for real speed. Mark each face before the next press. C is the trap: one ear sign and one brain sign."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3", title: "Where is the damage?",
    html: `<div class="cols2 even"><figure class="fig"><div style="font-size:36px" data-anim="brain3d" data-opts='${J({ show: { cerebellum: {}, brainstem: { color: "g2" } }, nerves: [{ n: "cn7", color: "g3" }], lesions: EIGHTH, aspect: 1.32, camera: CAM, alt: "Brainstem and cerebellum from below, with four places on the left side marked A to D", labels: [{ text: "A", bold: true, at: [-31, -33.4, 1], side: "right" }, { text: "B", bold: true, at: [-8, -38, -14], side: "right" }, { text: "C", bold: true, at: [-15, -70, -14], side: "right" }, { text: "D", bold: true, at: [-46, -60, -4], side: "right" }] })}'></div><figcaption>Brainstem and cerebellum from below, his left on the right. Blue: the balance nerves. Drag to turn.</figcaption></figure>
<div>${mcq([["The left balance nerve", "His eyes would jump."], ["The left side of the medulla", "Usually with a numb face, a hoarse voice or a small pupil."], ["The lower left cerebellum, near the midline", "", 1], ["The outer half of the left cerebellum", "His hand would miss, his speech would slur."]])}
<div class="strip frag"><b>C.</b> It holds the trunk and the gaze. He can do neither, and the rest works.</div></div></div>`,
    notes: "Name the job of each place before the vote (the text on the left does it). The falls go to the side of the damage. Ask for the finding that speaks against each of the other three."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4", title: "“Now the MRI is normal too. Can he go?”",
    html: `<div class="cols2 even"><div data-anim="inlineviewer" data-opts='${J({ study: "mri1", series: "dwi", plane: "ax", world: [-20, -66, -44], zoom: 1.5, height: 480, cap: "Diffusion MRI, hour 11, at the lower cerebellum", steps: [{ study: "ct0", series: "ct0", world: [-16, -60, -36], zoom: 1.5, cap: "CT, hour 10, the same place" }] })}'></div>
<div>${mcq([["Neuritis after all: steroids, home, ENT in a week", "His head impulse is still normal. An ear would show."], ["Stroke unit, arteries tonight, MRI again in a day or two", "", 1], ["MRI again now, with thin slices and contrast", "What is missing is time, not contrast."], ["Observe overnight, home if he can walk", "Nobody there would look at his eyes again."]])}
<div class="strip frag"><b>B.</b> A picture has been added. Nothing in him has changed.</div></div></div>`,
    notes: "Ask for the sentence everybody wrote before the scan. The room can scroll the pictures."
  },
  {
    id: "misses", kicker: "Which do you believe?", title: "How many strokes does each test find?",
    html: `<div data-anim="vertigo-misses"></div>`,
    notes: "Click a guess into each field first. CT: 6 studies of dizzy people in emergency departments. MRI and eye tests: pooled from 14 papers. The low specificity in untrained hands belongs to the honest picture."
  },
  {
    id: "talk", kicker: "At the bedside · 19:30", title: "“The pictures are normal. His eyes and his balance are not”",
    html: `<div class="cols2 wide-l"><div class="talk" style="text-wrap:pretty"><p>Hana: “Every test is normal. Why can’t he come home?”</p>
<p class="frag">“The pictures are normal. His eyes and his balance are not. They tell us the trouble is in the back of the brain, and a picture this early can miss it.”</p>
<p class="frag">“We think it is a stroke, and we are not certain. We will look at his arteries tonight and take a second picture in a day or two.”</p>
<p class="frag">“Damaged brain swells, and there is little room back there. So the next days worry us more than tonight.”</p>
<p class="frag">“You know him best. If he is harder to wake, has more headache or vomits again, call the nurse.”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li data-cur="1"><b>She is right.</b> Begin there.</li><li data-cur="2"><b>The word, and the doubt.</b></li><li data-cur="3"><b>Why he must stay.</b></li><li data-cur="4"><b>A task for the family.</b></li></ol></div></div>`,
    notes: "Two people read it to each other, one as Hana. Then ask: what would you say if she asks, “Will he die?” Ten minutes, sitting down, an interpreter offered for the medical words."
  },
  {
    id: "void", kicker: "Back to the first evening’s MRI", title: "One thing on this normal scan was not normal",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='${J({ study: "mri1", series: "t2", plane: "ax", world: [-2, -46, -60], zoom: 4, height: 560, cap: "T2, at the level of the medulla", steps: [{ arrow: { w: [7, -44, -60], r: 4, from: "l" }, cap: "T2: the right vertebral artery is black" }, { arrow: { w: [-13, -46, -60], r: 4, from: "r" }, cap: "T2: the left one is grey" }, { series: "flair", arrow: { w: [-13, -46, -60], r: 4, from: "r" }, cap: "FLAIR: the same artery is bright" }] })}'></div>
<div class="sep side"><h4 class="lab">What to look for</h4><ol class="chk"><li data-cur="0"><b>Moving blood is black on T2.</b> Look beside the medulla, on both sides.</li><li class="frag" data-at="1" data-cur="1"><b>The right artery is black.</b> Blood moves in it.</li><li class="frag" data-at="2" data-cur="2"><b>The left one is grey.</b> Nothing moves.</li><li class="frag" data-at="3" data-cur="3"><b>On FLAIR, where water is dark, it shines.</b> The sign is called a lost flow void.</li></ol>
<div class="strip frag">The report said “normal”. Nobody had asked about the arteries.</div></div></div>`,
    notes: "His right is on the left of the picture. The point for radiology requests: write the question. “Left lower cerebellum? Both vertebral arteries black?”"
  },
  {
    id: "artery", kicker: "The artery and what hangs on it", title: "One artery feeds the part that keeps him upright",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='${J({ show: { cerebellum: {}, brainstem: {}, arteries: { only: ["posterior"] } }, aspect: 1.22, camera: Object.assign({}, CAM, { zoom: 1.78 }), alt: "Brainstem, cerebellum and the arteries at the back of the brain, from below and from behind", labels: [{ text: "Basilar artery", at: "ba_prox@0.6", side: "left" }, { text: "Right vertebral", width: 5.2, at: "va_v3_r@0.5", side: "left" }, { text: "Left vertebral", width: 5.2, at: "va_v3_l@0.5", side: "right" }], steps: [
      { vessel: [{ occlude: "va_v4_l", at: 0.05, clot: 5, shade: false }, { narrow: "va_v4_r", from: 0.35, to: 0.55, by: 0.5 }], labels: [{ text: "Closed at a plaque", width: 5.2, at: "va_v4_l@0.05", side: "right" }, { text: "Half closed", at: "va_v4_r@0.45", side: "left" }] },
      { camera: { az: 172, el: -16, at: [-2, -62, 6], zoom: 1.8 }, labels: [], paint: [{ r: "pica_l", color: "crimson", a: 0.8 }] },
      { labels: [{ text: "Lower vermis", width: 5.2, at: [-6, -84, 4], side: "right" }, { text: "Tonsil", at: [-10, -66, -12], side: "right" }, { text: "Lower hemisphere", width: 5.2, at: [-34, -84, 0], side: "left" }] }] })}'></div>
<div class="sep"><ol class="chk"><li data-cur="0"><b>Two arteries become one.</b> The vertebral arteries join to form the basilar artery.</li><li data-cur="1"><b>The left one is closed,</b> just before its branch to the lower cerebellum. The right one now works alone.</li><li data-cur="2"><b>Seen from behind:</b> this is what the branch feeds.</li><li class="frag" data-at="3" data-cur="3"><b>The lower vermis</b> holds the trunk. With the <b>tonsil</b> it also holds the gaze[@Baier2011]. The <b>lower hemisphere</b> helps to steer the leg.</li></ol>
<div class="strip frag">Hands and speech are steered higher up, by another artery.</div></div></div>`,
    notes: "The view turns: from the front his right is on the left of the picture, from behind his left is on the left. The letters in the corners follow. Drag to turn it yourself."
  },
  {
    id: "room", kicker: "Day 1 · what we are watching for", title: "A small closed box, with one way out for the fluid",
    html: `<div data-anim="csfspace" data-opts='${J({ h: 560, steps: [
      { labels: ["lateral", { p: "brainstem", t: "Brainstem", s: "waking, breathing" }, { p: "fourth", t: "Fourth ventricle", s: "the only way out" }], cap: "Fluid is made inside the brain and leaves through one narrow passage, between the brainstem and the cerebellum." },
      { swell: 1, hydro: 0.25, vol: 0.3, clear: true, labels: [{ p: "infarct", t: "Swollen tissue", s: "" }, { p: "fourth", t: "Fourth ventricle", s: "squeezed shut" }], cap: "Swelling takes the passage first." },
      { swell: 1, hydro: 1, vol: 0.5, clear: true, labels: [{ p: "lateral", t: "Fluid backs up", s: "he gets sleepy" }], cap: "The fluid cannot leave, and the spaces above it widen. The first sign is a person who is harder to wake." },
      { swell: 1, hydro: 1, vol: 0.58, herniate: "tonsillar", clear: true, labels: ["h-tonsillar", { p: "brainstem", t: "Brainstem", s: "pressed: eyes, pupils, breathing" }], cap: "Then the brainstem is pressed against the bone, and the lower cerebellum into the hole at the base of the skull. The curve is a drawing. A pressure like this looks harmless on a monitor, and the brainstem is in danger all the same." }] })}'></div>`,
    notes: "Ask for the prediction before the first press. One analogy is enough: a sink with one drain, and a sponge that swells beside it. The surgeon will measure 20 mm Hg on the evening of Day 2: do not wait for a high number."
  },
  {
    id: "danger", kicker: "Day 1 · hour 25", title: "After which hour would you let him sleep?",
    html: `<div data-anim="vertigo-danger"></div>`,
    notes: "Click a bet first. The exact hours of the 33 people are not published, only that all fell on the second to the sixth day, the median on the third, and 13 after 72 hours. The dots are placed evenly within these limits."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 5 · Day 2, 06:05", title: "“He is not just tired.” You go to him. And then, in which order?",
    html: `<div class="cols2 even"><div><h4 class="lab">The night nurse, on the phone</h4><blockquote class="pull">“He wakes up, he answers, and he is gone again. And he is vomiting again.”</blockquote>
<div class="chart" data-chart="night"></div></div>
<div>${mcq([["Treat the nausea, MRI at seven as planned", "He is getting harder to wake. An hour is long."], ["CT at once, then call whoever it suggests", "The surgeon needs longer than the scan."], ["Call neurosurgery and intensive care, then scan", "", 1], ["Concentrated saline, then CT", "It buys an hour for an operation nobody has prepared."]])}
<div class="strip frag"><b>C.</b> From the nurse’s call to the surgeon’s phone: ten minutes.</div></div></div>`,
    notes: "GCS: the coma scale, 3 to 15. He lost one point because he opens his eyes only when spoken to. His pulse at four the day before was 80, now it is 64."
  },
  {
    id: "dx", spoil: 2, kicker: "The name", title: "A cerebellar infarct, where the examination had put it",
    html: `<div class="cols2 w-seq"><div data-anim="compare" data-opts='{"a":"s_dwi11","b":"s_dwi47","la":"Hour 11","lb":"Hour 47"}'></div>
<div class="sep"><h4 class="lab">Three pieces, in the order they came</h4>
<table class="bt"><colgroup><col style="width:32%"><col></colgroup><tbody><tr><td>Day 0, 18:58</td><td><b>The examination.</b> Brain, lower left cerebellum</td></tr><tr><td>Day 0, 20:05</td><td><b>The CT angiogram.</b> Left vertebral artery closed at a plaque</td></tr><tr class="hl"><td>Day 2, 07:10</td><td><b>The second MRI.</b> Dead tissue, 28 mL, in the area of the <b>posterior inferior cerebellar artery</b> (PICA)</td></tr></tbody></table>
<div class="strip frag">Thirty-six hours lie between the first piece and the last.</div>
<p class="cap frag">An early miss of a stroke this large is unusual: 7 of 90 in one study[@SaberTehrani2014].</p></div></div>`,
    notes: "The wipe takes two presses. Infarct: tissue that has died because its blood supply stopped. The right half of the cerebellum is fed by the other side and is untouched, hence the sharp edge."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 6 · Day 2, 07:50", title: "28 mL, drowsy, talking. Do you operate this morning?",
    html: `<div class="cols2 even"><div><div class="stat"><b>28 mL</b><span>infarct, lower left cerebellum</span></div><div class="stat" style="margin-top:24px"><b>14</b><span>GCS: opens his eyes to a voice, knows the date</span></div><div class="stat" style="margin-top:24px"><b>Open</b><span>fourth ventricle, narrowed</span></div></div>
<div>${mcq([["Operate now, before it swells further", "Defensible. But he may never need it."], ["Intensive care, hourly checks, a written list of what ends the waiting", "", 1], ["A drain now, to be safe", "No fluid is backing up."], ["Stay on the stroke unit, MRI again tomorrow", "He changed within an hour. Tomorrow is too far away."]])}
<div class="strip frag"><b>B,</b> as a judgment. No randomized trial exists.</div></div></div>`,
    notes: "Leave room for disagreement between A and B. The next slide shows how thin the evidence is. Somebody will ask for dexamethasone: the guideline advises against steroids here."
  },
  {
    id: "surgery", spoil: 2, kicker: "The evidence for surgery", title: "Above 35 mL the operated did better. Nobody was randomized",
    html: `<div class="chart tall" data-chart="won"></div>
<p class="cap">Good outcome: modified Rankin 0 to 3. 531 people in five German hospitals, matched for age, coma scale, volume and brainstem damage where all sizes are compared[@Won2024].</p>
<div class="cols2 even" style="margin-top:14px"><div class="strip frag"><b>2026 guideline:</b> operate for decline from pressure on the brainstem, or from 35 mL[@Prabhakaran2026].</div><div class="strip c frag"><b>Daniel: 28 mL this morning.</b> The volume says stay close. A change in him says go.</div></div>`,
    notes: "The wide interval in the first line comes from a comparison group of about twelve people. Surgeons chose whom to operate on. Another review draws the line at 51 mL (backup slide)."
  },
  {
    id: "card", spoil: 2, kicker: "Day 2, 08:20 · on his monitor", title: "“We operate if …” Write two lines of your own first",
    html: `<div class="cols2 wide-l big"><div>
<div class="nb"><span class="n">1</span><div class="frag"><h4>He is harder to wake</h4><p>GCS 13 or less</p></div></div>
<div class="nb"><span class="n">2</span><div class="frag"><h4>A new sign</h4><p>In an eye, a pupil, the face or a limb</p></div></div>
<div class="nb"><span class="n">3</span><div class="frag"><h4>Fourth ventricle closed</h4><p>Or the ventricles above it wider, on CT</p></div></div>
<div class="nb"><span class="n">4</span><div class="frag"><h4>Pressure up while the pulse goes down</h4><p>Or irregular breathing</p></div></div></div>
<div class="sep frag"><h4 class="lab">What makes a good line</h4><ol class="chk"><li><b>A number or a sign.</b> “If he gets worse” means something else to everybody at four in the morning.</li><li><b>One is enough.</b> Nobody adds them up at night.</li><li><b>One page to all four:</b> surgeon, stroke team, anesthesia, operating room.</li></ol></div></div>`,
    notes: "A minute with pen and paper before the first press. Then compare: which line is missing from yours, and which of yours is better? Many rooms write “needs a louder voice”. Keep that for the next slide."
  },
  {
    id: "watch", spoil: 2, kicker: "Day 2, 08:30 to 20:00", title: "Say “now” when you would call",
    html: `<div data-anim="vertigo-watch"></div>`,
    notes: "Each press is the next check. Keep quiet after 18:00 and wait for somebody to say “now”."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · Day 2, 20:30", title: "All four lines of the card are met. What now?",
    html: `<div class="cols2 even"><div><h4 class="lab">“Look to your left.”</h4><div data-anim="eyes" data-opts='${J({ lesion: SIXTH, gaze: "left" })}'></div>
<ul class="plain" style="margin-top:18px"><li>The left eye stops halfway. New since 19:00.</li><li>CT: 37 mL, fourth ventricle shut, ventricles above it wide.</li><li>188/92, pulse 54.</li></ul></div>
<div>${mcq([["A drain into the ventricles, then look again", "Enough for the fluid. His brainstem is pressed too."], ["More concentrated saline, CT at midnight", "It is a bridge. To what?"], ["A drain and an opening of the skull, in one operation", "", 1], ["CT angiogram: has the right artery closed?", "The CT explains every sign."]])}
<div class="strip c frag"><b>C.</b> In the operating room ninety-five minutes after the first line was met.</div></div></div>`,
    notes: "Three lines were met at 20:00, the CT is the fourth. Decompression: the bone over the cerebellum is removed and the dura, the tough skin of the brain, is opened, so that the swelling has room."
  },
  {
    id: "box", spoil: 2, kicker: "Day 2, the evening", title: "Three ways to make room, and one that makes it worse",
    html: `<div data-anim="vertigo-box" data-opts='{"part":"night"}'></div>`,
    notes: "At the third step the room clicks one of the three ways and sees the result. The hour can be dragged at any time."
  },
  {
    id: "outcome", spoil: 2, kicker: "What you could have told them", title: "Some go back to work and some die. Nobody can promise which",
    html: `<div class="chart tall" data-chart="after"></div>
<p class="cap">Top: modified Rankin score, 0 no symptoms to 6 dead[@Jttler2009]. Bottom: an older series[@Hornig1994]. Both looked back at people who had been treated; neither was a trial.</p>
<ol class="tline frag" style="margin-top:14px"><li><b>Day 4</b>Breathes on his own</li><li><b>Day 12</b>Rehabilitation. Needs help to walk</li><li><b>Day 44</b>Walks with a cane</li><li class="now"><b>Day 90</b>Walks alone. In his kitchen from seven to eleven</li></ol>`,
    notes: "Modified Rankin: 0 no symptoms, 2 looks after himself but cannot do everything as before, 5 bedridden, 6 dead. His score was 4 on Day 12, 3 on Day 44, 2 on Day 90. If somebody remembers 61%: that was one year after surgery for strokes of 35 mL or more, in another series."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 8 · the next morning", title: "“Her head impulse is normal. Is it a stroke?”",
    html: `<div class="cols2 even"><div><h4 class="lab">A woman of 72, page at 09:10</h4><table class="bt"><colgroup><col style="width:36%"><col></colgroup><tbody><tr><td>For three days</td><td>The room spins for 20 to 30 seconds</td></tr><tr><td>When</td><td>Rolling over in bed, looking up</td></tr><tr><td>In between</td><td>Well. She walked in</td></tr><tr><td>Head impulse</td><td>Normal on both sides</td></tr><tr><td>Nystagmus, skew</td><td>None</td></tr></tbody></table></div>
<div>${mcq([["A stroke: a normal head impulse points to the brain", "Only in somebody dizzy during the test."], ["The eye tests do not apply. Do a Dix-Hallpike", "", 1], ["Neuritis: meclizine, back in a week", "Neuritis does not stop after 30 seconds."], ["CT of the head first", "It cannot show loose crystals."]])}
<div class="strip frag"><b>B.</b> Loose crystals in the inner ear (BPPV). A maneuver treats it at the bedside.</div></div></div>`,
    notes: "This is the other half of the lesson: the same finding means nothing in the wrong patient. BPPV: benign paroxysmal positional vertigo. Backup slide “BPPV” has the maneuver."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five things that sounded reassuring and were not",
    html: `<table class="bt"><colgroup><col style="width:27%"><col style="width:31%"><col></colgroup><thead><tr><th>What it said</th><th>Why it sounded right</th><th>What to do instead</th></tr></thead><tbody>
<tr><td>“Worse with movement”</td><td>Sounds like the ear</td><td>Ask whether it ever stops</td></tr>
<tr class="frag"><td>“Head impulse normal”</td><td>Normal is good</td><td>In ongoing vertigo, normal points to the brain</td></tr>
<tr class="frag"><td>“Stroke scale 0”</td><td>Zero is zero</td><td>Sit him up with his arms crossed</td></tr>
<tr class="frag"><td>“CT and MRI normal”</td><td>Two scans, one answer</td><td>Look at the arteries, scan again in 1 to 2 days</td></tr>
<tr class="frag"><td>“He is just tired”</td><td>Six in the morning, second night</td><td>Harder to wake means: call</td></tr></tbody></table>`,
    notes: "Read the left column aloud in the voice of a busy evening."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "Take-home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Ask when it started and whether it has stopped. Then choose the test.</h4><p>Spells set off by movement: Dix-Hallpike. No break, and eyes that beat: head impulse, nystagmus, skew, hearing, and a minute on the edge of the bed.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>In somebody who is dizzy now, a normal head impulse is the bad sign.</h4><p>One brain sign is enough. A normal early scan does not take it back.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>A stroke in the cerebellum is most dangerous after the first day, not on it.</h4><p>Keep waking him, write down what will make you operate, and call before the scan.</p></div></div></div>`,
    notes: "Ask for sentences from the room first. Then one point at a time."
  },
  {
    id: "q9", spoil: 2, kicker: "Question 9 · the last patient", title: "All three eye tests say ear. Is she safe to go home?",
    html: `<div class="cols2 even"><div><h4 class="lab">A woman of 34, dizzy without a break since 7:00</h4><table class="bt"><colgroup><col style="width:36%"><col></colgroup><tbody><tr><td>Head impulse</td><td>Eyes jump, head to her left</td></tr><tr><td>Nystagmus</td><td>Always beats to her right</td></tr><tr><td>Cover test</td><td>Neither eye moves</td></tr><tr><td>Finger rub</td><td>Left ear deaf since this morning</td></tr><tr><td>Walking</td><td>Unsteady, without help</td></tr></tbody></table></div>
<div>${mcq([["Yes. Three ear signs: vestibular neuritis", "Neuritis spares the hearing[@Strupp2022]."], ["Yes, with steroids for an inflamed inner ear", "Nobody can tell that from a blocked artery."], ["No. Image the brain and its arteries", "", 1], ["Dix-Hallpike first", "She is dizzy at rest."]])}
<div class="strip c frag"><b>C.</b> New deafness counts as a brain sign. With it (HINTS plus) 91% of these strokes are found, without it 73%[@Anburajan2026].</div></div></div>`,
    notes: "The territory is that of the anterior inferior cerebellar artery (AICA), which also feeds the inner ear. Rub two fingers beside each ear: ten seconds."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "Teams of three or four. Half a minute per question, one point each." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-consent", backup: true, spoil: 2, kicker: "Backup · consent at hour 60", title: "“He told you this morning”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“The swelling has closed the way out for the fluid, and it presses on the part of the brain that keeps him awake. We want to operate now.”</p><p>“We open the bone at the back of the head, take out the dead tissue, and put a thin tube into the fluid.”</p><p>“In groups of people with a large stroke here, about six of ten who were operated on could look after themselves a year later, some with help. Without it, one in four[@Won2024]. We cannot promise a number for one man, and some people die.”</p><p>“This morning he said: if I can cook and know my family, do it.”</p><p>Grace: “He told you this morning. Do it.”</p></div>
<div class="sep"><h4 class="lab">What made it possible</h4><ol class="chk"><li><b>Asked while he could answer.</b> At 07:35 he had capacity, and he repeated the plan correctly.</li><li><b>An agent, named in writing</b> at 14:28.</li><li><b>An interpreter</b> for the medical words, by phone.</li><li><b>His own sentence,</b> read out by the surgeon.</li></ol></div></div>`,
    notes: "By 20:30 he could not repeat what was explained and had no capacity for this decision."
  },
  {
    id: "b-signs", backup: true, kicker: "Backup · the signs one by one", title: "No single sign is enough to send somebody home",
    html: `<div class="chart tall" data-chart="signs"></div><p class="cap">Single eye signs[@Shah2023], trunk[@Martinez2024], all three together in trained hands[@Tarnutzer2023]. Specificities: 89%, 99%, 98%, 83% and 93%, in the order head impulse, nystagmus, skew, trunk, all three.</p><div class="strip">A present brain sign convinces. An absent one means: do the next test.</div>`,
    notes: "Central nystagmus: changes direction, or beats vertically or in a circle."
  },
  {
    id: "b-hands", backup: true, kicker: "Backup · who is examining?", title: "The tests are as good as the examiner",
    html: `<div class="chart tall" data-chart="hands"></div><p class="cap">Sensitivity was 94%, 95% and 83%, in the same order[@Tarnutzer2023 @Ohle2020].</p><div class="cols2 even" style="margin-top:12px"><div class="strip"><b>Guideline:</b> emergency clinicians should be trained in these tests, and should use them only in people with ongoing vertigo and nystagmus[@Edlow2023].</div><div class="strip">Untrained? Then finger rub, gait and a low threshold for a second, later MRI.</div></div>`,
    notes: "The 44% comes from one study in which emergency physicians and neurologists examined."
  },
  {
    id: "b-hearing", backup: true, spoil: 2, kicker: "Backup · hearing as the fourth test", title: "The stroke that hides behind an abnormal head impulse",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="hearing"></div><p class="cap">Strokes of the anterior inferior cerebellar artery, 11 studies[@Anburajan2026].</p></div><div class="sep"><ol class="chk"><li><b>Why.</b> This artery feeds the inner ear, the entry of the nerve and the side of the pons. The wire itself is broken, so the eyes jump.</li><li><b>How often.</b> Of 50 people with ongoing vertigo and new deafness, 29 had a central cause[@Anburajan2026].</li><li><b>How.</b> Rub your fingers beside each ear, his eyes closed. New deafness on one side means: image the brain and its arteries.</li></ol></div></div>`,
    notes: "HINTS plus: head impulse, nystagmus, test of skew, plus hearing."
  },
  {
    id: "b-medulla", backup: true, spoil: 2, kicker: "Backup · the neighbor", title: "The same artery can hit the side of the medulla",
    html: `<div data-anim="brainstemsection" data-opts='{"preset":"lateralmedullary","side":"L","h":500}'></div><div class="strip frag">Of 15 small strokes that made people dizzy, 60% lay here[@SaberTehrani2014]. Test the feeling of cold on the face and the other arm, the voice, the pupils.</div>`,
    notes: "Lateral medullary (Wallenberg) syndrome. People fall toward the lesion here as well. The numb face, the hoarse voice and the small pupil make the difference."
  },
  {
    id: "b-neuritis", backup: true, kicker: "Backup · if it had been the ear", title: "Vestibular neuritis: the nerve recovers better with steroids. The person may not notice",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="neuritis"></div><p class="cap">Recovery of the caloric response, the reaction of the balance organ to warm and cold water, in percentage points after 12 months[@Strupp2004].</p></div><div class="sep"><ol class="chk"><li><b>Steroids:</b> complete recovery of the test 2.8 times as likely (95% CI 1.3 to 6.0), low certainty, and no clear gain in how people feel[@OliveiraJESilva2023]. The guideline says: consider them[@Edlow2023].</li><li><b>Drugs against the spinning:</b> a few days at most.</li><li><b>Move early.</b> Balance exercises teach the brain to do without the ear.</li></ol></div></div>`,
    notes: "The last two lines are common practice. A pooled analysis found no gain in the dizziness handicap score (Kim 2022)."
  },
  {
    id: "b-bppv", backup: true, spoil: 2, kicker: "Backup · loose crystals", title: "BPPV: set it off, then roll the crystals out",
    html: `<div class="cols2 even"><div><h4 class="lab">Dix-Hallpike, in a person who is well at rest</h4><ol class="chk"><li>Sitting, head turned 45 degrees to one side.</li><li>Lie her down quickly, head slightly over the edge.</li><li>Wait. After a few seconds the eyes beat upward with a twist, for less than a minute.</li></ol><h4 class="lab" style="margin-top:26px">Then the Epley maneuver, from that position</h4><ol class="chk"><li>Turn the head a quarter turn to the other side.</li><li>Roll head and body another quarter turn.</li><li>Sit her up. Half a minute in each position[@Bhattacharyya2017].</li></ol></div>
<div class="sep"><div class="chart" data-chart="epley"></div><p class="cap">Free of vertigo at follow-up, in trials of the Epley maneuver. It comes back in 36%[@Hilton2014].</p><div class="strip">Vestibular suppressants did not improve recovery[@Sharif2023].</div></div></div>`,
    notes: "No imaging is needed for a typical picture. An untypical nystagmus, for example straight downward, or one that does not fade, needs a look at the brain."
  },
  {
    id: "b-lysis", backup: true, spoil: 2, kicker: "Backup · thrombolysis by the hour", title: "At hour two, yes. At hour twelve, a judgment",
    html: `<table class="bt"><colgroup><col style="width:30%"><col style="width:40%"><col></colgroup><thead><tr><th>When and what</th><th>What the evidence says</th><th>For him</th></tr></thead><tbody><tr class="hl"><td>Up to 4.5 h, disabling</td><td>Treat, whatever the score[@Prabhakaran2026]</td><td>He could not sit: yes, at hour 2</td></tr><tr><td>Up to 4.5 h, not disabling</td><td>Two antiplatelet drugs did as well as alteplase: 94% against 91% excellent[@Chen2023]</td><td>Does not apply</td></tr><tr><td>4.5 to 9 h</td><td>Only with a mismatch on MRI or perfusion[@Prabhakaran2026]</td><td>He was in the waiting room</td></tr><tr><td>Minor stroke with a closed artery, up to 12&nbsp;h</td><td>Tenecteplase: no benefit (72% against 75%), more deaths (5% against 1%)[@Coutts2024]</td><td>No</td></tr><tr class="hl"><td>4.5 to 24 h, back of the brain, no large dark area on CT</td><td>Alteplase: 89.6% against 72.6% independent, bleeding with symptoms 1.7% against 0.9% (one trial, 234 people)[@Yan2025]</td><td>Clock and CT fit. The trial asked for 1 point or more[@NCT05429476]; he has 0</td></tr></tbody></table><p class="cap">Alteplase and tenecteplase are drugs that dissolve clots.</p>`,
    notes: "Disabling is a judgment about this person. Being unable to sit or walk counts. The last row is the EXPECTS trial, done in China: median stroke scale 3, no thrombectomy planned, perfusion imaging not required. The team did not treat him: one trial, 0 points on the scale, and an operation that might be needed within a day. Say openly that another team could have decided otherwise."
  },
  {
    id: "b-evt", backup: true, spoil: 2, kicker: "Backup · when a catheter helps", title: "Basilar artery: yes. Smaller arteries: the trials disagree",
    html: `<div class="chart tall" data-chart="evt"></div><p class="cap">ATTENTION[@Tao2022], BAOCHE[@Jovin2022], ESCAPE-MeVO[@Goyal2025]. Good outcome: modified Rankin 0 to 3 in the first two, 0 to 1 in the third. In the third, 13.3% died after thrombectomy and 8.4% without.</p><div class="strip">A fourth trial took only people with 6 points or more on the stroke scale: 58.6% against 46.6% independent[@Hu2026]. Daniel has 0. A single closed vertebral artery with an open basilar artery has not been tested.</div>`,
    notes: "The guideline recommends thrombectomy for a basilar occlusion with an NIHSS of 10 or more within 24 hours."
  },
  {
    id: "b-dapt", backup: true, spoil: 2, kicker: "Backup · one drug or two", title: "Two antiplatelet drugs prevent strokes, and he did not get them",
    html: `<div class="chart tall" data-chart="dapt"></div><p class="cap">After a minor stroke or a brief attack: CHANCE[@Wang2013], POINT[@Johnston2018], INSPIRES[@Gao2023].</p><div class="strip">Clopidogrel stayed out because an operation was possible for days. That was a judgment of the team.</div>`,
    notes: "The guideline recommends both drugs for 21 days when the NIHSS is 3 or less. His was 0."
  },
  {
    id: "b-stent", backup: true, spoil: 2, kicker: "Backup · the narrowed artery that is left", title: "Drugs, not a stent",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="stent"></div><p class="cap">SAMMPRIS, 451 people[@Chimowitz2011]. CASSISS, 358 people: 14 of 176 with a stent, 13 of 181 without, up to a year[@Gao2022].</p></div><div class="sep"><ol class="chk"><li><b>LDL below 70 mg/dL:</b> 8.5% against 10.9% new vascular events (hazard ratio 0.78, 95% CI 0.61 to 0.98)[@Amarenco2020].</li><li><b>The risk is early.</b> With narrowed arteries at the back of the brain, 24.6% had a stroke within 90 days of the first event, against 7.2% without[@Gulli2013].</li><li><b>His two spells of “drunk walking”</b> were probably such first events.</li></ol></div></div>`,
    notes: "The 90 days are counted from the first event, which was often a brief attack before the visit."
  },
  {
    id: "b-volume", backup: true, spoil: 2, kicker: "Backup · how large is too large?", title: "Every study draws the line somewhere else",
    html: `<table class="bt tight"><colgroup><col style="width:17%"><col style="width:45%"><col></colgroup><thead><tr><th>Volume</th><th>What happened above it</th><th>Who</th></tr></thead><tbody><tr class="hl"><td>35 mL</td><td>61% did well with, 25% without an operation</td><td>531 people, retrospective[@Won2024]</td></tr><tr><td>35 mL</td><td>Operate, or for any decline from pressure</td><td>2026 guideline[@Prabhakaran2026]</td></tr><tr><td>38 mL</td><td>More than half swelled dangerously</td><td>93 people, retrospective[@Baki2025]</td></tr><tr><td>51 mL</td><td>61.5% did well with, 35% without an operation</td><td>754 people, 18 studies[@MendietaBarrera2026]</td></tr></tbody></table>
<div class="cols2 even" style="margin-top:18px"><div><div class="chart" data-chart="plateau"></div><p class="cap">Growth over the first two days: 20 mL a day against 8[@Wang2022].</p></div><div class="sep"><div class="strip">Daniel: 28 mL at hour 47, 37 mL at hour 60. About 16 mL a day.</div></div></div>`,
    notes: "Volumes include swelling in some studies and not in others. That alone explains part of the difference."
  },
  {
    id: "b-missed", backup: true, spoil: 2, kicker: "Backup · sent home with “peripheral vertigo”", title: "Rare, but early: the first week carries the risk",
    html: `<div class="chart tall" data-chart="late"></div><p class="cap">41,794 people in Ontario, compared with similar people who had a kidney stone. 76 had a stroke within 30 days (0.18%)[@Atzema2016].</p><div class="cols2 even" style="margin-top:12px"><div class="strip">When a stroke shows itself as dizziness, 39% are missed at the first visit; with weakness, 4%[@Tarnutzer2017].</div><div class="strip">Those who had a CT before going home had more strokes than those without: 0.29% against 0.13%[@Grewal2015].</div></div>`,
    notes: "The CT did not cause the strokes. Doctors scanned people who worried them, and a normal picture ended the worry."
  },
  {
    id: "b-dwi", backup: true, spoil: 2, kicker: "Backup · the blind spot of diffusion MRI", title: "Small, and in the back: that is what the first scan misses",
    html: `<div class="chart tall" data-chart="blind"></div><p class="cap">By size, in people with ongoing vertigo scanned 6 to 48 hours after the start[@SaberTehrani2014]. By place, in a general stroke series[@Oppenheim2000].</p><div class="strip">In 105 infarcts the first MRI missed 15. All but one of these scans were made within 48 hours, and every missed stroke showed on a later one[@NewmanToker2013].</div>`,
    notes: "His infarct is large, so his case is the unusual one (7 of 90)."
  }
],

quiz: [
  { q: "A woman of 66 has been dizzy since five this morning. “It is bad when I move, and when I lie still it is only less.” Where does she belong on the map?", a: ["Spells set off by movement: Dix-Hallpike, then a maneuver", "Spells that nothing sets off: ask for migraine, look at the arteries", "No break, set off by nothing: three eye tests, if her eyes beat", "Light-headed on standing: measure the pressure lying and standing"], c: 2, why: "Worse with movement is not the same as set off by movement. Hers never stops[@NewmanToker2015]." },
  { q: "In whom does a normal head impulse point to the brain?", a: ["A man who was dizzy for two hours yesterday and is well now", "A woman whose room spins for 20 seconds when she rolls over", "A man who feels faint when he stands up", "A woman dizzy since breakfast, vomiting, with beating eyes"], c: 3, why: "The test asks whether an ear has just failed. That question makes sense only while the person is dizzy and has nystagmus[@Edlow2023]." },
  { q: "A man of 49, dizzy without a break since last night. The note says: “Head impulse normal on both sides, inner ear fine, reassured.” What is wrong with it?", a: ["Nothing: a normal test means a healthy balance system", "If both ears work, the cause lies behind them", "Without a video recording the test means nothing", "The test counts only after the first 24 hours"], c: 1, why: "The finding may be right. The conclusion is turned round[@Kattah2009]." },
  { q: "A woman of 40, dizzy since the morning. Her eyes always beat to the right. When the head turns to the left, they slip and jump back. Cover test quiet, hearing equal. What is it?", a: ["Failure of the left balance nerve", "Failure of the right balance nerve", "A stroke of the right cerebellum", "Loose crystals on the left"], c: 0, why: "The eyes jump when the head turns toward the dead side, and the quick beat goes away from it." },
  { q: "The eyes beat right on right gaze and left on left gaze. The patient has epilepsy and takes phenytoin. What now?", a: ["This proves a stroke of the cerebellum: admit, MRI tomorrow", "This proves that the ear is at fault: meclizine for a week", "The drug can do this: measure it, test head impulse and trunk", "Drugs never do this: there is no need to measure anything"], c: 2, why: "Alcohol, sedatives and seizure medicines take away the ability to hold the gaze in people without a stroke." },
  { q: "A man of 70 has been dizzy since noon, and his eyes do not beat in any direction. What decides now?", a: ["The head impulse, repeated on both sides", "The cover test, done with a prism", "A CT of the head with thin slices", "Whether he can sit and walk by himself"], c: 3, why: "Without nystagmus the three eye tests do not apply. In one study 15% of people with acute vertigo were unsteady without it[@Carmona2023]." },
  { q: "“NIH Stroke Scale 0.” What has the scale not asked him to do?", a: ["Speak a sentence", "Sit without holding on", "Count fingers at the side", "Lift his legs"], c: 1, why: "It has no line for sitting, standing or walking[@Alemseged2022]. Daniel fell off the edge of the bed with zero points." },
  { q: "Hour 9. The eyes say brain, the MRI is normal, and the report says “no stroke”. What do you write?", a: ["Too early to exclude: arteries now, MRI again in a day or two", "Stroke excluded: steroids for neuritis, ENT in two weeks", "Doubtful: MRI again tonight, with contrast and thin slices", "Observation overnight, and home if the walking gets better"], c: 0, why: "In people with ongoing vertigo early diffusion MRI misses about 15 of 100 strokes[@Tarnutzer2023]." },
  { q: "On the T2 pictures of an MRI called normal, one vertebral artery is black and the other is grey. What do you do?", a: ["Nothing, the two sides often differ", "Order a CT angiogram today", "Repeat the MRI with contrast in a week", "Treat a bleeding artery"], c: 1, why: "Moving blood is black on T2. Grey means that nothing moves, so the artery may be closed." },
  { q: "A large stroke of the cerebellum, hour 70, fully awake. “Is the danger over?” What is true?", a: ["Yes, the swelling comes on the first day or not at all", "Yes, 72 hours of checks are enough for everybody", "No, more than a third of the dangerous swellings came later", "No, most of the dangerous swellings come after two weeks"], c: 2, why: "13 of 33 came after hour 72, and all 33 between hour 24 and hour 144[@Baki2025]. Keep waking the person." },
  { q: "Four in the morning, second night. The nurse has to say his name twice. He is oriented, GCS 15. What do you do?", a: ["Nothing, it is four in the morning", "Wait for the next check: the score is normal", "Give him something to sleep", "Look at him now, and again in an hour"], c: 3, why: "How loud or how often you have to call is a finding of its own. In Daniel it came two hours before the score moved, and two hours before the card was met." },
  { q: "A stroke of 40 mL in the cerebellum, hour 30, wide awake, fourth ventricle open. What does the line at 35 mL tell you?", a: ["Above it operated people did better, but nobody was randomized", "Above it a randomized trial has proven the operation", "Below it nobody needs an operation, whatever the signs", "Above it he has to be in the operating room within the hour"], c: 0, why: "So call the surgeon today. 61% against 25% did well after a year, and surgeons had chosen whom to operate on[@Won2024]. The guideline names both: decline from pressure on the brainstem, or 35 mL[@Prabhakaran2026]." },
  { q: "A swollen cerebellum, and now the left eye no longer turns outward. What is the most likely reason?", a: ["A second stroke in the brainstem", "The skew of the first evening", "Pressure on the sixth nerve", "A third nerve palsy"], c: 2, why: "The sixth nerve turns the eye outward, and it gives way when the pressure rises. One cause explains all signs." },
  { q: "Swollen cerebellum, fourth ventricle shut, pupils slow. Somebody places a drain and stops there. What can go wrong?", a: ["The cerebellum can be pushed upward", "The drain cannot reach the ventricle", "Nothing: the fluid was the only problem", "The drain makes the infarct larger"], c: 0, why: "The pressure falls above and stays high below. It has been described after a drain alone[@Kase1993]. Slow pupils say that the brainstem is pressed as well." },
  { q: "Dizzy without a break. The eyes jump when the head turns left, the beat goes always to the right, no skew. The left ear has been deaf since this morning. What now?", a: ["Vestibular neuritis: home with steroids and an ENT visit", "A stroke until shown otherwise: brain and arteries today", "An inflamed inner ear: antibiotics, and ENT within a week", "Loose crystals: Dix-Hallpike to both sides, then a maneuver"], c: 1, why: "Neuritis spares the hearing. Counting new deafness as a brain sign raised the share of strokes found in this territory from 73% to 91%[@Anburajan2026]." }
],

glossary: [
  ["ADC map", "A control picture for diffusion MRI. A fresh stroke is bright on diffusion and dark on the ADC map."],
  ["Alternate cover test", "Covering one eye and then the other, back and forth, to see whether the uncovered eye has to move to find the target."],
  ["Basilar artery", "The single artery in front of the brainstem, formed by the two vertebral arteries."],
  ["BPPV", "Benign paroxysmal positional vertigo: loose crystals in the inner ear that cause short spells of spinning when the head changes position."],
  ["Brainstem", "The stalk between brain and spinal cord. It keeps us awake and breathing and moves the eyes."],
  ["Central", "From the brain or brainstem. The opposite of peripheral."],
  ["Central line", "A catheter in a large vein. Concentrated salt solutions need one.", 4],
  ["Cerebellum", "The part at the back and bottom of the brain that steers movement and balance."],
  ["Clopidogrel", "A tablet against clotting. After some strokes it is given together with aspirin.", 2],
  ["Concentrated saline (23.4%)", "Very strong salt water, given by vein. It draws water out of the brain for an hour or two.", 4],
  ["Confidence interval (95% CI)", "The range in which the true value probably lies. A wide range means an uncertain result."],
  ["Corrective saccade", "The quick jump of the eyes back to a target they have slipped off."],
  ["CT angiogram", "A CT with contrast in the blood that shows the arteries."],
  ["Decompression", "Taking away bone and opening the dura, so that swollen brain has room.", 4],
  ["Diffusion MRI (DWI)", "Pictures that show how freely water moves. Fresh strokes light up."],
  ["Dix-Hallpike test", "Lying a person down quickly with the head turned, to set off BPPV. Meaningless in somebody who is dizzy all the time."],
  ["Dura", "The tough outer skin of the brain."],
  ["Epley maneuver", "A series of slow turns of head and body that rolls loose crystals out of the balance organ."],
  ["External ventricular drain", "A thin tube through the skull into a ventricle that lets fluid out.", 4],
  ["FLAIR", "An MRI picture in which water is dark and damaged tissue bright."],
  ["Flow void", "The black look of an open artery on T2 pictures, because moving blood gives no signal.", 2],
  ["Foramen magnum", "The large hole at the base of the skull through which the spinal cord passes."],
  ["Fourth ventricle", "The fluid space between brainstem and cerebellum, and the only way out for the fluid made above it."],
  ["Gaze-evoked nystagmus", "Nystagmus that appears when the eyes look to a side and beats toward that side."],
  ["GCS", "Glasgow Coma Scale, 3 to 15. Points for opening the eyes (E), speaking (V) and moving (M)."],
  ["Head impulse test", "One small, quick turn of the head while the person looks at your nose. It tests the reflex from ear to eye."],
  ["Herniation", "Brain that is pushed through an opening where it does not belong.", 3],
  ["HINTS", "Head impulse, nystagmus, test of skew: the three eye tests of this case. HINTS plus adds hearing."],
  ["Infarct", "Tissue that has died because its artery closed.", "p-dx"],
  ["LDL", "The part of the cholesterol that builds plaque in arteries."],
  ["Meclizine", "A drug against motion sickness and vertigo. It makes people sleepy."],
  ["Medulla", "The lowest part of the brainstem, just above the spinal cord."],
  ["Ménière disease", "An inner ear illness with spells of vertigo for hours, a roaring ear and loss of hearing."],
  ["Modified Rankin score", "How much help a person needs: 0 none and no symptoms, 6 dead."],
  ["NIH Stroke Scale (NIHSS)", "Fifteen items, 0 to 42 points. It does not test sitting, standing or walking."],
  ["Nystagmus", "Eyes that drift slowly one way and jump back quickly. It is named after the quick part."],
  ["Peripheral", "From the inner ear or its nerve. The opposite of central."],
  ["PICA", "Posterior inferior cerebellar artery, the branch of the vertebral artery that feeds the lower back of the cerebellum.", "p-dx"],
  ["Plaque", "A hard deposit in the wall of an artery.", 2],
  ["Pons", "The middle of the brainstem. The nerves of balance, hearing and the face enter at its side."],
  ["Prism diopter", "The unit for how far the two eyes are out of line. Two prism diopters are a little more than one degree."],
  ["Pursuit", "Slow eye movement that follows a moving target."],
  ["Saccade", "A quick jump of the eyes from one point to another."],
  ["SARA", "A scale of unsteadiness, from 0 (steady) to 40.", 5],
  ["Scopolamine", "A patch against motion sickness. It makes people sleepy and can widen a pupil.", 2],
  ["Sensitivity", "Of 100 people with the illness, how many the test finds."],
  ["Skew", "One eye stands higher than the other because the balance signals to the eyes no longer agree."],
  ["Specificity", "Of 100 people without the illness, how many the test clears."],
  ["Sixth nerve", "The nerve that turns the eye outward."],
  ["T2", "An MRI picture in which water is bright and moving blood black."],
  ["Tonsil (of the cerebellum)", "A small lobe at the lower edge of the cerebellum on each side, just above the hole at the base of the skull. It has nothing to do with the throat."],
  ["Trigger", "What sets a spell off, for example rolling over in bed. Something that only makes it worse is no trigger."],
  ["Vermis", "The strip in the middle of the cerebellum. Its lower part steadies the trunk."],
  ["Vertebral arteries", "Two arteries that climb through the neck to the back of the brain."],
  ["Vertigo", "The feeling that you or the room are moving when nothing is."],
  ["Vestibular", "Of the balance organ in the inner ear and its connections."],
  ["Vestibular neuritis", "Sudden failure of one balance nerve: vertigo for days, normal hearing, no lasting danger."],
  ["Vestibulo-ocular reflex", "The reflex by which the balance organs keep the eyes on a target while the head moves."]
],

faq: [
  ["Why not simply do an MRI in everybody?", "In the first 24 to 48 hours it misses about 15 of 100 strokes in people with ongoing vertigo[@Tarnutzer2023], and among small strokes 8 of 15[@SaberTehrani2014]. The guideline keeps it for people whose eye tests point to the brain or are unclear, when a trained examiner is there[@Edlow2023]."],
  ["Can emergency physicians do the three eye tests?", "With training, yes. Sensitivity was the same for specialists and other trained doctors, specificity lower (98% against 89%)[@Tarnutzer2023]. In a group of emergency physicians and neurologists together it was 44%[@Ohle2020]. The guideline recommends training first[@Edlow2023]."],
  ["Could he have neuritis and a small stroke by chance?", "Then the head impulse would be abnormal on one side. Nystagmus that changes direction is seen in 1 or 2 of 100 people with an ear cause[@Shah2023]."],
  ["Would you have given thrombolysis at hour two?", "Yes, after a CT without blood. The 2026 guideline supports it within 4.5 hours for a disabling deficit, whatever the score[@Prabhakaran2026], and a man who cannot sit is disabled."],
  ["And at hour twelve?", "The team did not, and it is a judgment. In one trial, 234 people in China with a stroke in the back of the brain and no large dark area on CT, alteplase between 4.5 and 24 hours left 89.6% independent after 90 days, against 72.6% without it (risk ratio 1.16, 95% CI 1.03 to 1.30)[@Yan2025]. The trial asked for at least 1 point on the stroke scale[@NCT05429476]. He had 0, and for a day after the drug nobody could have operated on him."],
  ["Should the closed vertebral artery have been opened with a catheter?", "No trial has tested that. For the basilar artery it works[@Tao2022 @Jovin2022]. For smaller arteries the trials disagree[@Goyal2025 @Hu2026]. His basilar artery was open."],
  ["One antiplatelet drug or two?", "For a minor stroke two drugs for 21 days prevent more strokes than aspirin alone, for example 8.2% against 11.7%[@Wang2013], at the price of more bleeding (0.9% against 0.4%)[@Johnston2018]. The team left clopidogrel out because an operation was possible. That is judgment, not guideline."],
  ["Operate by volume or by the change in the person?", "Both are in the guideline: decline from pressure on the brainstem, or 35 mL and more[@Prabhakaran2026]. The data behind the volume are retrospective[@Won2024], and another review found its line at 51 mL[@MendietaBarrera2026]."],
  ["Is a drain without decompression ever right?", "In 2014 the American Heart Association wrote that a drain should come together with the opening of the skull[@Wijdicks2014]. The 2026 guideline calls the drain a reasonable first step when fluid backs up, often enough by itself, and recommends the opening for pressure on the brainstem or from 35 mL[@Prabhakaran2026]. The risk of a drain alone is that the swollen cerebellum moves upward[@Kase1993]."],
  ["Does salt solution or mannitol improve the outcome?", "They lower the pressure for hours. Whether people do better in the end is not shown[@Cook2020]. The guideline calls them reasonable as a bridge to surgery[@Prabhakaran2026]."],
  ["How long should he be watched?", "No study fixes the number of days, and the 2026 guideline lists it as an open question[@Prabhakaran2026]. In one series all 33 dangerous swellings came between hour 24 and hour 144, 13 of them after hour 72, and its authors ask for longer monitoring than the usual three days[@Baki2025]. This team wakes him every two hours for six days."],
  ["Is ABCD2 useful here?", "No. It was made for attacks that are over. In ongoing vertigo a score of 4 or more found 61% of strokes, the three eye tests 97%[@NewmanToker2013]."],
  ["Why does he fall if both his legs and his coordination are normal?", "Lying down, the limbs are steered by the hemispheres of the cerebellum. Sitting upright is the work of the vermis in the middle. Only the second was damaged on the first evening."],
  ["Do steroids help in true vestibular neuritis?", "They improve the recovery of the balance organ in tests[@Strupp2004]. A gain in how people feel is not shown[@Kim2022a]. The guideline says that they may be considered[@Edlow2023]."],
  ["Is meclizine harmful in general?", "For a day or two in an ear illness it is accepted. In an emergency department trial with 40 people it was no better and no worse than diazepam[@Shih2017]. In somebody whose alertness you must follow, it takes away the sign you need."]
]
});
})();
