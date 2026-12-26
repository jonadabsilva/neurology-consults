/* Case thunder: asked and examined again on later days, and the drugs that can be stopped.
   Values: flowsheets and vitals in case.js, notes.js, dossiers/thunder.facts.md (section 11 holds what exists only here).
   One block per hour that matters. On the path a block waits for its step; in free play "Time passes" opens the next one. */
CASEPACK({ id: "thunder",

recorded: "As recorded at the bedside between 11:45 and 12:00 on day 2.",

now: {
  2: [{ after: "p-cta", when: "Day 2 · 12:31", lead: "Back from the scanner, room ED 7. Her coat lies over her knees. Nobody has told her the result yet.",
    hx: [
      { id: "d2-pain", q: "How is the headache now? Is it worse?", syn: "how is your headache today now pain better same still number since scan worse now again", a: "“Four. The same four.” She holds up four fingers without opening her eyes." },
      { id: "d2-new", q: "Anything new: double vision, weakness, numbness?", syn: "see two eyes new symptoms any new double vision speech arm leg", a: "“The clock is still two clocks when I look up there. Nothing new.”" },
      { id: "d2-dye", q: "Did the dye make you feel unwell?", syn: "contrast allergy reaction itching rash hot", a: "“Hot all over for ten seconds, and a taste of coins. Nobody warns you about the coins.”" },
      { id: "d2-eat", q: "When did you last eat or drink?", syn: "food fasting npo anesthesia breakfast lunch water", a: "“A few sips of water at ten. The toast was last night. I had been thinking about lunch.”" },
      { id: "d2-know", q: "What have you understood so far?", syn: "know told explain understand worried afraid wait", a: "“That you saw something in my eye and want to know why. And that my thirty minutes are over.”" },
      { id: "d2-husband", q: "To Anand: has she changed since this morning?", syn: "husband different sleepy drowsy worse confused compared", a: "“She makes jokes.” He looks at the floor. “When she makes jokes she is frightened.”" }
    ],
    ex: [
      { id: "d2-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate oxygen", abn: true, f: "Blood pressure 152/90 mm Hg, pulse 86, 14 breaths a minute, 37.3 °C, 98% on room air.", why: "Pain at 4, pressure at 152. Nothing here needs a drip." },
      { id: "d2-gcs", m: "Alertness", syn: "gcs glasgow coma scale consciousness awake orientation drowsy", f: "Glasgow Coma Scale 15. She knows the day, the room and the minute.", why: "Write it down each time. The first change of the next days may be this one." },
      { id: "d2-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction pupils now", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk. The same as at 11:46, 11:57 and 12:15.", why: "A pupil that grows, or a lid that sinks further, would mean minutes and not hours." },
      { id: "d2-lid", m: "Right lid and eye movements", syn: "ptosis droop eyelid double vision gaze extraocular adduction elevation", abn: true, f: "Lid 1.5 mm low. The right eye stops short turning in and looking up, as before." },
      { id: "d2-arms", m: "Face, arms and legs", syn: "drift weakness power strength motor smile palms", f: "Smile equal. No drift in 20 seconds. Both legs strong." },
      { id: "d2-neck", m: "The neck again", syn: "neck stiffness flexion meningism chin", f: "Not bent again. Once was enough to know.", why: "A painful test that has given its answer is not repeated. Straining and pain push the pressure up." },
      { id: "d2-iv", m: "The arm with the dye", syn: "iv line extravasation swelling cannula vein", f: "Right forearm soft, no swelling, no rash. The second line on the left runs." }
    ] }],

  3: [
    { after: "p-trials", when: "Day 2 · 14:35", lead: "Neuro ICU, bed 3. She has known since 12:35. Her husband sits on her left.",
      hx: [
        { id: "d2i-pain", q: "How is your head now?", syn: "how is your headache today now headache pain worse better number", a: "“Five. It was four until somebody said the word brain.”" },
        { id: "d2i-chest", q: "Any chest pain, or short of breath?", syn: "heart palpitations breathing breathless pressure arm jaw", a: "“No. They tell me a man with a cold probe is coming to look at my heart. It is not my heart that hurts.”" },
        { id: "d2i-num", q: "Do you want to hear the risks in numbers?", syn: "consent percentage treatment coil clip decide options chances", a: "“Yes. On paper. Both columns.”" },
        { id: "d2i-fear", q: "What frightens you most right now?", syn: "afraid fear worry scared children mother die", a: "“That my children see me like I saw my mother.” She asks for a brush." },
        { id: "d2i-husband", q: "To Anand: what do you need from us?", syn: "husband family support aspirin guilt", a: "“I gave her those tablets.” He still has the packet in his hand." },
        { id: "d2i-nurse", q: "Ask the nurse: has she drunk, has she passed urine?", syn: "water intake output bladder nothing by mouth", a: "“Once, 300 milliliters, at two. Nothing by mouth except medicine, and she has asked about tea twice.”" }
      ],
      ex: [
        { id: "d2i-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate oxygen", abn: true, f: "Blood pressure 152/88 mm Hg, pulse 88, 16 breaths a minute, 37.4 °C, 98% on room air." },
        { id: "d2i-gcs", m: "Alertness", syn: "gcs glasgow coma scale consciousness awake orientation", f: "Glasgow Coma Scale 15. Tired, correct, a little slow, as at noon." },
        { id: "d2i-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk. No change since 11:46." },
        { id: "d2i-lid", m: "Right lid and eye movements", syn: "ptosis droop eyelid double vision gaze", abn: true, f: "Unchanged: the lid 1.5 mm low, the eye short in and up." },
        { id: "d2i-arms", m: "Face, arms, legs and speech", syn: "drift weakness power strength motor language", f: "Smile equal, no drift, both legs strong, speech clear." },
        { id: "d2i-heart", m: "Heart and lungs", syn: "murmur gallop crackles auscultation chest", f: "Regular, no murmur, no extra sound. Lungs clear to the bases.", why: "A heart can pump at 45% and sound normal. That is why the echo comes to the bed." }
      ] },
    { after: "p-weeks", when: "Day 2 · 19:25", lead: "Back from the angiography suite for five minutes. A band around her right wrist, oxygen by nasal prongs.",
      hx: [
        { id: "d2e-how", q: "How do you feel?", syn: "how is your headache today now pain headache awake after procedure operation anesthesia", a: "“Thirsty. Three.” Her voice is hoarse. “Is it closed?”" },
        { id: "d2e-throat", q: "Does your throat hurt?", syn: "tube hoarse swallow intubation voice", a: "“Like a cold. The doctor said that is the tube.”" },
        { id: "d2e-double", q: "Do you still see two clocks?", syn: "double vision eye better lid droop", a: "She looks up and to the left. “Still two. I was promised weeks, not hours.”" },
        { id: "d2e-want", q: "What would you like now?", syn: "wish need drink tea husband", a: "“Tea. And somebody should send Anand home. He has not fed the cat.”" }
      ],
      ex: [
        { id: "d2e-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate oxygen", f: "Blood pressure 138/76 mm Hg, pulse 78, 14 breaths a minute, 36.9 °C, 99% on 2 liters of oxygen." },
        { id: "d2e-gcs", m: "Alertness", syn: "gcs glasgow coma scale consciousness awake orientation sleepy", f: "Glasgow Coma Scale 15. Sleepy, opens her eyes at the first word and keeps them open." },
        { id: "d2e-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction", abn: true, f: "Right 4.5 mm, slow. Left 2.5 mm, brisk.", why: "Both are smaller than at noon, because she has had an opioid. The difference is the same 2 mm. Without the numbers from noon nobody could say so." },
        { id: "d2e-arms", m: "Face, arms, legs and speech", syn: "drift weakness power strength motor language stroke", f: "Smile equal, no drift, names three objects, lifts both legs.", why: "The first examination after a catheter in the brain's arteries looks for a clot." },
        { id: "d2e-wrist", m: "Right wrist and hand", syn: "radial access puncture site bleeding hematoma pulse band", is: "angio-brain", f: "Band dry, no swelling. Fingers warm and pink. The catheter for the angiogram went in here." },
        { id: "d2e-film", m: "The pictures of the evening, beside the neurointerventionist", syn: "angiogram coil coils coiling pictures film screen procedure result before after closed", is: "coil", f: "Before: a ball of 7 mm on the right carotid. After seven coils no dye enters it, and a sliver of the neck still fills. The arteries around it are open.", why: "“Is it closed?” is her first question. Look at the last picture yourself, and know what was left." }
      ] },
    { after: "p-weeks", when: "Day 3 · 08:00", lead: "Friday, in the chair by the window, the blind half down. Tea and toast.",
      hx: [
        { id: "d3-sleep", q: "How did you sleep?", syn: "night rest tired woken", a: "“In slices of fifty minutes. Every hour somebody shines a light into my eyes and asks me what month it is.”" },
        { id: "d3-pain", q: "How is the headache today?", syn: "how is your headache today now pain number worse better now", a: "“Four. Dull. I can live with a four.”" },
        { id: "d3-eat", q: "Have you eaten? Does swallowing hurt?", syn: "food drink breakfast tea appetite nausea vomit", a: "“Tea and toast. I read the label on the jam.”" },
        { id: "d3-smoke", q: "Do you miss the cigarettes?", syn: "smoking nicotine craving patch", a: "“I had not thought of one until you asked.”" },
        { id: "d3-double", q: "Do you still see double?", syn: "double vision two clocks eye lid", a: "“Only up there.” She points to the clock. “So I turned the chair.”" }
      ],
      ex: [
        { id: "d3-vit", m: "Vital signs and weight", syn: "blood pressure pulse temperature heart rate oxygen kilogram", f: "Blood pressure 134/74 mm Hg, pulse 80, 15 breaths a minute, 37.2 °C, 98% on room air. 64.3 kg." },
        { id: "d3-gcs", m: "Alertness and attention", syn: "gcs glasgow coma scale consciousness months backward orientation", f: "Glasgow Coma Scale 15. Months backward in 22 seconds, no slip." },
        { id: "d3-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk." },
        { id: "d3-lid", m: "Right lid and eye movements", syn: "ptosis droop eyelid gaze recovery", abn: true, f: "The lid 1.5 mm low, the eye short in and up, as on day 2.", why: "The pressure is off, and a bruised nerve needs weeks to months." },
        { id: "d3-arms", m: "Arms, legs, and both sides touched at once", syn: "drift weakness power strength neglect extinction", f: "No drift in 20 seconds. She feels both sides at once. Stands up from the chair with one hand on the nurse's arm.", why: "This is the baseline for the next two weeks." },
        { id: "d3-neck", m: "Neck, lying back, chin toward the chest", syn: "neck stiffness flexion meningism", abn: true, f: "Stops two finger-breadths short.", why: "Blood irritates the meninges for a week or more." },
        { id: "d3-tcd", m: "Ultrasound probe at both temples", syn: "transcranial doppler tcd velocity flow baseline", is: "tcd", f: "Right 68 cm/s, left 62 cm/s.", why: "Normal on both sides. Every later value is compared with these two." }
      ] }
  ],

  4: [
    { when: "Day 4 · 05:50", lead: "Saturday. The night nurse has called you. A bowl on the blanket, the lamp over the bed on.",
      hx: [
        { id: "d4-where", q: "Mrs. Raman, do you know where you are?", syn: "orientation confused day month place name", a: "She opens her eyes, looks at the nurse and says, “Anika, turn it off.” Then her eyes close." },
        { id: "d4-pain", q: "Does your head hurt?", syn: "how is your headache today now headache pain number how is your headache today", a: "“Mm.” Her hand goes to the back of her head. When the nurse asks for a number she shows six fingers." },
        { id: "d4-sleepy", q: "Are you sleepy?", syn: "drowsy tired awake sleep hard to wake", a: "She frowns, as if the question came from another room." },
        { id: "d4-night", q: "Ask the nurse: how was the night?", syn: "what happened since when timeline onset course gradual sudden worse", a: "“At midnight she corrected my spelling. At two she woke when I spoke. At four I had to say her name twice. Just now I had to touch her, she called me Anika, and then she vomited.”" },
        { id: "d4-drugs", q: "Ask the nurse: what has she been given?", syn: "opioid oxycodone sedative medicine last dose nimodipine", a: "“Oxycodone 5 mg at nine last night, nothing since. Acetaminophen and nimodipine at two. The pressure held.”" },
        { id: "d4-seiz", q: "Ask the nurse: any shaking, staring, a wet bed?", syn: "seizure convulsion tongue twitching", a: "“No. I was in here every hour. No shaking, no staring, the bed is dry.”" },
        { id: "d4-tcd", q: "Ask the nurse: what did yesterday's Doppler show?", syn: "transcranial velocity vasospasm narrowing", a: "“68 on the right, 62 on the left. Nobody was worried.”" }
      ],
      ex: [
        { id: "d4-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate breathing oxygen", abn: true, f: "Blood pressure 158/84 mm Hg, pulse 62, 12 breaths a minute, 37.5 °C, 97% on room air. On Friday morning: 134/74, 80 and 15.", why: "Higher pressure, slower pulse, slower breathing, all at once: think of pressure inside the head." },
        { id: "d4-gcs", m: "Glasgow Coma Scale, part by part", syn: "gcs alertness consciousness awake drowsy coma", abn: true, f: "Eyes 3 (to voice), words 4 (confused), movement 6 (follows commands): 13. At midnight 15." },
        { id: "d4-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk. The same as on Thursday.", why: "Unchanged pupils argue against a brain pushed onto the nerve. They do not make her safe." },
        { id: "d4-eom", m: "Look up, down, and to each side", syn: "upward gaze upgaze look up vertical gaze eye movements gaze extraocular eom sunset setting sun parinaud downgaze lid ptosis", abn: true, f: "Told twice, she tries. Neither eye goes up past the middle; on Friday the left one still did. Both look down, and the left goes fully to each side. The right is short on the way in, and its lid is low, as before.", why: "The centers for looking up lie in the roof of the midbrain, right behind the third ventricle. When that ventricle swells, both eyes stop going up, and later they may rest turned down. One weak third nerve cannot do that to the left eye." },
        { id: "d4-arms", m: "Arms, legs and toes", syn: "drift weakness power strength motor plantar babinski focal", f: "Lifts both arms when told twice, no drift. Moves both legs. Both big toes turn down." },
        { id: "d4-neck", m: "Neck, chin toward the chest", syn: "neck stiffness flexion meningism", abn: true, f: "Resists, as on the days before." },
        { id: "d4-airway", m: "Can she protect her airway?", syn: "cough gag swallow breathing intubate vomit aspiration", f: "Coughs strongly, swallows her saliva, breathes evenly. Lungs clear.", why: "A person at 13 who vomits lies on the side until somebody knows why. At 8 she would need a tube." },
        { id: "d4-glu", m: "Glucose from a fingertip", syn: "sugar hypoglycemia fingerstick", f: "124 mg/dL.", why: "Thirty seconds, and one cause of a sleepy person is off the list." }
      ] },
    { after: "p-drain", when: "Day 4 · 14:00", lead: "A tube comes out of the dressing on the right side of her head and ends in a chamber on a pole. The fluid in it is yellow.",
      hx: [
        { id: "d4p-how", q: "How are you now?", syn: "feel awake better headache", a: "“I would like tea and my laptop, in that order.”" },
        { id: "d4p-remember", q: "What do you remember of last night?", syn: "memory night nurse confused", a: "“A nurse, and then it was light. Was I rude?”" },
        { id: "d4p-pain", q: "How is the headache?", syn: "how is your headache today now pain number head better worse", a: "“Three. And it itches where you shaved me.”" },
        { id: "d4p-tube", q: "Do you know what the tube is for?", syn: "drain understand explain", a: "“A tap. Anand drew it for me, with arrows.”" },
        { id: "d4p-day", q: "What day is it?", syn: "orientation date saturday son", a: "“Saturday. Rohan has a tournament, and he is going to it. Tell him I said so.”" }
      ],
      ex: [
        { id: "d4p-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate breathing oxygen", f: "Blood pressure 138/78 mm Hg, pulse 76, 15 breaths a minute, 37.3 °C, 98% on room air." },
        { id: "d4p-gcs", m: "Alertness and attention", syn: "gcs glasgow coma scale consciousness awake months", f: "Glasgow Coma Scale 15. Months backward in 24 seconds." },
        { id: "d4p-pup", m: "Both pupils in room light", syn: "pupil anisocoria size eyes light reaction", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk." },
        { id: "d4p-eom", m: "Look up, down, and to each side", syn: "upward gaze upgaze look up vertical gaze eye movements gaze extraocular eom sunset parinaud lid ptosis", abn: true, f: "The left eye goes all the way up again. The right is short in and up, as on Thursday.", why: "The fluid is out, and the midbrain has room. If she stops looking up again, check the drain first." },
        { id: "d4p-arms", m: "Arms, legs, and both sides touched at once", syn: "drift weakness power strength neglect extinction", f: "No drift. Feels both sides at once." },
        { id: "d4p-drain", m: "The drain", syn: "evd ventricular output pressure level tube icp", abn: true, f: "Level 15 cm of water above the ear canal. The fluid moves with each heartbeat, yellow and clear, about 45 mL since eight. Closed for a minute it reads 12 mm Hg.", why: "Fluid that moves with the heartbeat means the tube is open. Write down color, amount and level every hour." },
        { id: "d4p-site", m: "The dressing and the wound", syn: "infection bleeding leak drain site", f: "Dry. No fluid beside the tube." }
      ] },
    { after: "p-sodium", when: "Day 5 · 10:40", lead: "Sunday. She sat up on the edge of the bed and turned gray. The nurse has laid her down again.",
      hx: [
        { id: "d5-what", q: "What happened?", syn: "how do you feel now headache today faint dizzy light-headed collapse", a: "“I sat up and the room went away. It is coming back.”" },
        { id: "d5-chest", q: "Did your chest hurt, or your heart race?", syn: "palpitations heart breathing", a: "“No. Cold hands, that is all.”" },
        { id: "d5-focal", q: "Any weakness, numbness, trouble with words?", syn: "arm leg speech new", a: "“No.” She lifts both hands and turns them over to show you." },
        { id: "d5-nurse", q: "Ask the nurse: what had she been given?", syn: "drug medicine nimodipine dose blood pressure", a: "“Nimodipine, the full 60, at ten. The pressure was 126 before it. Forty minutes later it was 98 over 54.”" }
      ],
      ex: [
        { id: "d5-vit", m: "Vital signs, then again after five minutes lying down", syn: "blood pressure pulse hypotension heart rate orthostatic", abn: true, f: "98/54 mm Hg (mean 69), pulse 92. Lying down: 110/62, pulse 84. 37.3 °C, 98% on room air.", why: "A mean above 65 has held, but not by much. In this week a low pressure can cost brain." },
        { id: "d5-gcs", m: "Alertness, pupils, arms", syn: "gcs glasgow pupil drift neuro check consciousness", f: "Glasgow Coma Scale 15. Pupils 5.0 mm slow and 3.0 mm brisk. No drift." },
        { id: "d5-vol", m: "Is she dry? Tongue and neck veins", syn: "volume status hydration dehydration skin turgor", f: "Tongue moist. Lying at 30 degrees the neck veins show just above the collarbone.", why: "The volume is there. The drug opened the vessels." },
        { id: "d5-drain", m: "The drain", syn: "evd ventricular output pressure level tube", f: "Level 15 cm, yellow, 168 mL until six this morning. The dressing is dry." }
      ] }
  ],

  5: [
    { when: "Day 7 · 06:00", lead: "Tuesday, one week after the headache began. She sits on the edge of the bed and holds the rail.",
      hx: [
        { id: "d7-how", q: "How do you feel this morning?", syn: "dizzy weak tired light-headed thirsty", a: "“Thirsty. As if I had licked the salt cellar. And when I sit up, it is a boat.”" },
        { id: "d7-pain", q: "How is the headache?", syn: "how is your headache today now pain number worse better", a: "“Five. It was four all weekend.”" },
        { id: "d7-pee", q: "Are you passing a lot of water?", syn: "urine urinate bladder toilet polyuria volume", a: "“All night. The nurse changed the jug twice.”" },
        { id: "d7-drink", q: "What have you been drinking?", syn: "fluid intake water tea soup eat salt", a: "“Tea, water, soup. I keep a list, if you want it. Three liters and a bit.”" },
        { id: "d7-focal", q: "Any weakness, numbness, trouble with words?", syn: "confused thinking cramps arm leg speech new vision double", a: "“No. Double up there, as before. The rest of me works.”" },
        { id: "d7-nurse", q: "Ask the nurse: what has changed since the weekend?", syn: "weight scale urine difference trend", a: "“The scale. I thought it was broken, so I weighed her twice.”" }
      ],
      ex: [
        { id: "d7-vit", m: "Vital signs, lying down", syn: "blood pressure pulse temperature heart rate oxygen tachycardia", abn: true, f: "112/66 mm Hg (mean 81), pulse 104, 16 breaths a minute, 37.4 °C, 98% on room air.", why: "On Saturday afternoon it was 138/78 with a pulse of 76." },
        { id: "d7-sit", m: "Vital signs after two minutes sitting", syn: "orthostatic standing dizzy blood pressure postural", abn: true, f: "96/58 mm Hg, pulse 122, light-headed. Laid down again.", why: "A pulse that jumps by 18 on sitting up is a body that is short of volume." },
        { id: "d7-dry", m: "Tongue, skin and neck veins", syn: "edema swelling legs ankles volume status hydration dehydration turgor dry mucosa jvp", abn: true, f: "Tongue dry. Neck veins flat, even lying down. No swelling of the legs, lungs clear.", why: "Someone who holds water has none of these signs." },
        { id: "d7-weight", m: "The scale and the urine jug", syn: "weight kilogram urine output intake balance", abn: true, f: "61.3 kg at six; 64.4 kg on Saturday. Urine 4.3 liters in 24 hours, 3.2 liters in.", why: "Two numbers that the laboratory does not send." },
        { id: "d7-gcs", m: "Alertness, pupils", syn: "gcs glasgow coma scale consciousness pupil anisocoria orientation", f: "Glasgow Coma Scale 15, months backward in 25 seconds. Pupils 5.0 mm slow and 3.0 mm brisk." },
        { id: "d7-arms", m: "Arms, legs, and both sides touched at once", syn: "drift weakness power strength neglect extinction", f: "No drift. Feels both sides at once." },
        { id: "d7-drain", m: "The drain", syn: "evd ventricular output pressure level tube", f: "Level 15 cm, pale yellow, 214 mL in 24 hours." }
      ] },
    { after: "p-doppler", when: "Day 8 · 08:00", lead: "Wednesday. The ultrasound probe is still at her temple.",
      hx: [
        { id: "d8-pain", q: "How is the headache today?", syn: "how is your headache today now pain number worse better", a: "“Six. In front, and behind both eyes. You look at me as if that were interesting.”" },
        { id: "d8-focal", q: "Any weakness, clumsiness, trouble with words?", syn: "arm leg speech numb new confusion", a: "“No. Anand and I added up a column of figures at seven. No mistakes.”" },
        { id: "d8-thirst", q: "Are you still thirsty? Does the room move when you sit up?", syn: "dizzy light-headed boat drink", a: "“No. The boat has landed.”" },
        { id: "d8-salt", q: "Can you eat what they bring you?", syn: "food appetite salt tablets nausea", a: "“They salt my soup now. In a restaurant I would have sent it back.”" },
        { id: "d8-know", q: "What have they told you about this week?", syn: "understand explain arteries narrowing vasospasm risk", a: "“That my arteries may sulk. If my arm does something stupid I am to say so.”" }
      ],
      ex: [
        { id: "d8-vit", m: "Vital signs and weight", syn: "blood pressure pulse temperature heart rate oxygen kilogram", f: "124/70 mm Hg, pulse 84, 16 breaths a minute, 37.5 °C, 98% on room air. 61.7 kg." },
        { id: "d8-gcs", m: "Alertness, pupils", syn: "gcs glasgow coma scale consciousness pupil anisocoria orientation", f: "Glasgow Coma Scale 15. Pupils 5.0 mm slow and 3.0 mm brisk." },
        { id: "d8-arms", m: "Arms out, palms up, 20 seconds; then again", syn: "drift weakness power strength pronator motor", f: "No drift, twice." },
        { id: "d8-both", m: "Both hands touched at once; read a line of print", syn: "neglect extinction inattention left side visual", f: "Feels both sides. Reads the whole line, from the left edge.", why: "The narrow side is the right one. This is what would go first." },
        { id: "d8-tcd", m: "Ultrasound probe at both temples", syn: "transcranial doppler tcd velocity flow vasospasm", abn: true, f: "Right 172 cm/s, left 77 cm/s. The ratio to the artery in the neck, right side: 5.1." },
        { id: "d8-dry", m: "Tongue and neck veins", syn: "volume status hydration dehydration", f: "Tongue moist. The neck veins can be seen again at 20 degrees." },
        { id: "d8-drain", m: "The drain", syn: "evd ventricular output pressure level tube", f: "Level 15 cm, pale yellow, 236 mL in 24 hours." }
      ] }
  ],

  6: [
    { when: "Day 9 · 05:40", lead: "Thursday. The nurse stands on the patient's left and has not been greeted.",
      hx: [
        { id: "d9-day", q: "Good morning, Mrs. Raman. What day is it?", syn: "orientation date confused month", a: "“Wednesday.” She says it to the right side of the bed, where nobody stands." },
        { id: "d9-arm", q: "Is anything wrong with your left arm?", syn: "weakness aware notice deficit hand", a: "“Nothing is wrong with my arm.” She does not look at it." },
        { id: "d9-pain", q: "How is the headache?", syn: "how is your headache today now pain number worse sudden", a: "“Five.” It has not changed since yesterday evening." },
        { id: "d9-last", q: "Ask the nurse: when was she last normal?", syn: "last known well onset time since when started", a: "“At 04:40. She held up both arms and told me the month. An hour later I stood here and she talked to the wall.”" },
        { id: "d9-seiz", q: "Ask the nurse: any shaking, any staring?", syn: "seizure convulsion jerking twitching", a: "“No. And the drain moves with every breath, I looked at that first.”" }
      ],
      ex: [
        { id: "d9-vit", m: "Vital signs", syn: "blood pressure pulse temperature heart rate oxygen fever", abn: true, f: "128/70 mm Hg (mean 89), pulse 96, 18 breaths a minute, 37.8 °C, 97% on room air.", why: "A normal pressure, for normal arteries." },
        { id: "d9-gcs", m: "Alertness", syn: "gcs glasgow coma scale consciousness awake orientation sleepy confused", abn: true, f: "Glasgow Coma Scale 14: eyes open (4), wrong day of the week (4), follows every command (6).", why: "She is awake. Trapped fluid would have made her sleepy first, as on Saturday." },
        { id: "d9-arms", m: "Arms out, palms up, eyes closed", syn: "drift weakness power strength pronator motor left arm", abn: true, f: "The left palm turns in and the arm sinks halfway to the bed in ten seconds. The right stays up." },
        { id: "d9-both", m: "Touch each hand alone, then both together", syn: "neglect extinction inattention sensation left side", abn: true, f: "Each hand alone: felt. Both together: only the right.", why: "She can feel the left. Her brain drops it when the right competes: the right side of the brain is in trouble." },
        { id: "d9-face", m: "Face, speech and language", syn: "smile droop naming aphasia dysarthria", abn: true, f: "The left corner of the mouth moves later and less. Speech clear, names watch, strap and buckle." },
        { id: "d9-vis", m: "Visual fields, fingers in four quadrants", syn: "vision hemianopia sight see fields", f: "Counts them all, and looks for them on the right first." },
        { id: "d9-legs", m: "Legs, five seconds each", syn: "leg weakness drift lower limb", f: "Both stay up." },
        { id: "d9-nihss", m: "NIH Stroke Scale", syn: "nihss score stroke", abn: true, f: "5: gaze 1 (the old palsy), face 1, left arm 1, sensation 1, inattention 1. An hour ago 1." },
        { id: "d9-pup", m: "Both pupils in room light, and the eye movements", syn: "eye movements lid pupil anisocoria size eyes light reaction gaze", abn: true, f: "Right 5.0 mm, slow. Left 3.0 mm, brisk. The right eye is short in and up, as before. No pull of both eyes to one side." },
        { id: "d9-drain", m: "The drain", syn: "evd ventricular output pressure level tube blocked icp", f: "The fluid moves with each breath, almost colorless. Closed for a minute: 14 mm Hg.", why: "A blocked drain would make her sleepy. It would not pick the left arm." },
        { id: "d9-glu", m: "Glucose from a fingertip", syn: "sugar hypoglycemia fingerstick", f: "114 mg/dL." }
      ] },
    { after: "p-arm", when: "Day 9 · 07:10", lead: "Norepinephrine runs into a vein of her right forearm. The mean pressure on the screen: 112.",
      hx: [
        { id: "d9b-arm", q: "How is your left arm?", syn: "hand weakness better", a: "“Here.” She lifts it and looks at it with some interest." },
        { id: "d9b-day", q: "What day is it?", syn: "orientation date", a: "“Thursday. Did I say something else?”" },
        { id: "d9b-feel", q: "Do you notice anything from the drip?", syn: "how is your headache today feel now side effect heart racing chest pain headache pressure", a: "“My scalp feels tight. Otherwise I am more like myself.”" }
      ],
      ex: [
        { id: "d9b-vit", m: "Vital signs", syn: "blood pressure pulse mean pressure norepinephrine", abn: true, f: "160/88 mm Hg (mean 112), pulse 88, 16 breaths a minute, 37.7 °C, 98% on room air." },
        { id: "d9b-arms", m: "Arms out, palms up, eyes closed", syn: "drift weakness power strength motor", f: "Both stay up for ten seconds." },
        { id: "d9b-both", m: "Touch both hands together", syn: "neglect extinction inattention", abn: true, f: "She still misses the left. NIH Stroke Scale 3.", why: "Better with a higher pressure: the tissue is short of blood and alive." },
        { id: "d9b-drip", m: "The infusion and the vein", syn: "norepinephrine drip extravasation iv line skin", f: "0.12 µg/kg/min through a 20 G line. The skin around it is soft and pink.", why: "Outside the vein this drug kills skin. Look every hour, and do not let the line run dry." }
      ] },
    { after: "p-open", when: "Day 9 · 08:05", lead: "The nurse changes the infusion line. For four minutes nothing runs. The mean pressure on the screen: 97.",
      hx: [
        { id: "d9c-look", q: "Mrs. Raman, look at me", syn: "speak answer eyes attention", a: "She looks to the right, past you. “I'm fine.”" },
        { id: "d9c-nurse", q: "Ask the nurse: how long was the line off?", syn: "interruption norepinephrine pump minutes", a: "“Four minutes. I was as quick as I could be.”" }
      ],
      ex: [
        { id: "d9c-arms", m: "Arms and legs", syn: "drift weakness power strength motor left", abn: true, f: "The left arm falls to the bed. The left leg drifts. NIH Stroke Scale 8, Glasgow Coma Scale 14." },
        { id: "d9c-eyes", m: "Eyes", syn: "gaze deviation pupils look", abn: true, f: "Both look to the right and can be brought back past the middle. Pupils unchanged." },
        { id: "d9c-again", m: "Again at 08:20, mean pressure 110", syn: "arm better pressure repeat", f: "The arm is up again, with a slight drift. NIH Stroke Scale 4.", why: "Down with the pressure and up with it, within minutes. This brain lives on the pressure we give it." }
      ] },
    { after: "p-open", when: "Day 9 · 11:00", lead: "Back from the angiography suite since 10:45. Mr. Raman has just come in.",
      hx: [
        { id: "d9d-how", q: "How are you?", syn: "how is your headache today now feel now after procedure awake", a: "“Tired.” Then, to her husband: “Your sweater is inside out.” It is." },
        { id: "d9d-day", q: "What day is it?", syn: "orientation date", a: "“Still Thursday.”" },
        { id: "d9d-remember", q: "What do you remember of this morning?", syn: "memory arm nurse", a: "“Somebody was very interested in my arm.”" },
        { id: "d9d-groin", q: "Does your groin hurt?", syn: "puncture site leg access bleeding", a: "“When I bend the leg. I have been told not to bend the leg.”" }
      ],
      ex: [
        { id: "d9d-vit", m: "Vital signs", syn: "blood pressure pulse mean pressure", f: "154/85 mm Hg (mean 108) with less norepinephrine, pulse 84, 37.6 °C, 98% on room air." },
        { id: "d9d-arms", m: "Arms and legs", syn: "drift weakness power strength motor", f: "No drift." },
        { id: "d9d-both", m: "Face, and both hands touched together", syn: "neglect extinction inattention smile", abn: true, f: "The left corner of the mouth still a little slow. She misses the left hand when both are touched. NIH Stroke Scale 3." },
        { id: "d9d-groin2", m: "Right groin and foot", syn: "femoral access hematoma pulse leg", f: "Soft, no bruise. The foot is warm and the pulse easy to feel.", why: "Pain in the back or the flank with a falling pressure would mean bleeding behind the abdomen." }
      ] },
    { after: "p-clinic", when: "Day 14 · 08:00", lead: "Tuesday, two weeks after. The drain has been out since yesterday.",
      hx: [
        { id: "d14-how", q: "How are you today?", syn: "feel tired slow concentration", a: "“Slow. I read a page, and then I read it again.”" },
        { id: "d14-pain", q: "How is the headache?", syn: "how is your headache today now pain number", a: "“Three, in the mornings.”" },
        { id: "d14-double", q: "Do you still see double?", syn: "double vision eye patch", a: "“Up there, a little. I read with the patch.”" },
        { id: "d14-mood", q: "How are the nights?", syn: "sleep mood cry sad depression", a: "“I cry at four in the morning, for no reason, and then I sleep.”" }
      ],
      ex: [
        { id: "d14-vit", m: "Vital signs and weight", syn: "blood pressure pulse temperature oxygen kilogram", f: "126/70 mm Hg, pulse 76, 37.0 °C, 98% on room air. 63.4 kg." },
        { id: "d14-pup", m: "Pupils and right lid", syn: "pupil anisocoria ptosis droop recovery", abn: true, f: "Right 4.5 mm, still slow. Left 3.0 mm. The lid a little over 1 mm low." },
        { id: "d14-arms", m: "Arms, legs, and both sides touched at once", syn: "drift weakness neglect extinction", f: "No drift. She feels both sides. NIH Stroke Scale 1." },
        { id: "d14-attn", m: "Months backward", syn: "attention concentration cognition", abn: true, f: "31 seconds, one slip." },
        { id: "d14-site", m: "Where the drain was", syn: "wound infection leak stitches evd", f: "Two stitches, dry." },
        { id: "d14-walk", m: "Walking", syn: "gait balance corridor", f: "The length of the corridor and back, one hand near the rail." }
      ] }
  ],

  7: [{ when: "Day 90 · 09:30", lead: "Clinic. She has driven here herself.",
    hx: [
      { id: "d90-how", q: "How are you?", syn: "feel tired fatigue energy today", a: "“By two in the afternoon I am finished. I used to do three returns after dinner.”" },
      { id: "d90-work", q: "How is work?", syn: "job office concentration thinking mistakes", a: "“Half days since week ten. I check my own figures twice. Denise says nothing, so she has noticed.”" },
      { id: "d90-drive", q: "Do you drive again?", syn: "driving car can you drive license", a: "“Since week nine. The eye doctor signed it.”" },
      { id: "d90-double", q: "Do you still see double?", syn: "double vision eye lid droop", a: "“One of everything, since week eight.”" },
      { id: "d90-pain", q: "Any headaches?", syn: "how is your headache today headache migraine pain", a: "“About once a week, mild. Acetaminophen, and it goes.”" },
      { id: "d90-smoke", q: "Have you smoked?", syn: "cigarettes smoking nicotine patch", a: "“Not since the day I came in. Eighty-eight days. Of course I counted.”" },
      { id: "d90-mood", q: "How are your mood and your sleep?", syn: "sad depression crying anxiety sleep", a: "“I cried a lot in the first month. Less now. Nine hours a night, and the garden helps.”" },
      { id: "d90-ask", q: "What would you like to ask me?", syn: "question worry mind", a: "“What would have happened if I had gone home that Thursday?”" }
    ],
    ex: [
      { id: "d90-vit", m: "Vital signs and weight", syn: "blood pressure pulse kilogram", f: "128/78 mm Hg, pulse 70, 62 kg." },
      { id: "d90-pup", m: "Lids and pupils in room light", syn: "pupil anisocoria ptosis droop size reaction", abn: true, f: "Lids level. Right pupil 4 mm and a little slower, left 3 mm.", anim: { kind: "eyes", opts: { lesion: "none", gaze: "still", speed: 1, target: false, pupils: { R: 1.33 } }, label: "Animation · her eyes, day 90", title: "Day 90, looking straight ahead in room light" }, why: "That millimeter may stay. It matters only if it changes." },
      { id: "d90-eom", m: "Eye movements, with the red glass", syn: "gaze double vision extraocular adduction elevation today", f: "Full in every direction. One light everywhere." },
      { id: "d90-attn", m: "Months backward, and a short test of thinking", syn: "attention cognition moca memory", is: "moca", f: "14 seconds, no slip. MoCA 27 of 30; it was 22 on day 21." },
      { id: "d90-arms", m: "Arms, legs, and both sides touched at once", syn: "drift weakness neglect extinction power", f: "No drift. Feels both sides. NIH Stroke Scale 0." },
      { id: "d90-walk", m: "Walking heel to toe", syn: "gait balance tandem hydrocephalus", f: "Steady.", why: "Slow, broad steps would raise the question of fluid that builds up again." },
      { id: "d90-discs", m: "Optic discs and visual fields", syn: "fundus papilledema fields vision", f: "Discs flat. Fields full." },
      { id: "d90-phq", m: "Mood questionnaire (PHQ-9)", syn: "depression mood score", f: "6 of 27: mild symptoms." }
    ] }]
},

stops: [
  { id: "st-suma", med: "Sumatriptan 100 mg, discharge prescription", syn: "triptan imitrex migraine prescription", phase: 1, good: true, text: "It narrows arteries, and a headache that was at its worst in under a minute has no cause yet. The prescription was canceled before she took a tablet." },
  { id: "st-ibu", med: "Ibuprofen 400 mg at home", syn: "advil motrin nsaid", phase: 1, good: true, text: "It holds back platelets for most of a day. Acetaminophen treats the pain without that." },
  { id: "st-cap", med: "Headache caplets from the drugstore", syn: "aspirin acetaminophen caffeine over the counter tablets", phase: 1, after: "hx-otc", good: true, text: "Write down what was in them: 500 mg of aspirin yesterday at 12:30. Whoever may have to operate on her needs to know." },
  { id: "st-ket", med: "Ketorolac 15 mg IV, held at 10:12", syn: "toradol nsaid", phase: 1, good: true, text: "The nurse held it because of the ibuprofen. Off the list, nobody can give it later." },
  { id: "st-nimo", med: "Nimodipine by mouth", syn: "nimotop calcium channel blocker", phase: 3, after: "p-family", good: false, text: "Do not. For 21 days in a row it is the one drug that lowers the risk of an infarct in this illness[@DorhoutMees2007]. If the pressure falls after a dose, give 30 mg every 2 hours in place of 60 mg every 4[@Mahmoud2022]." },
  { id: "st-mivf", med: "Saline drip", syn: "iv fluid fluids maintenance sodium chloride normal saline", phase: 3, after: "p-family", good: false, text: "Not yet. She needs a normal volume through the days in which the arteries can narrow. The scale tells you when it is too much, and when it is too little." },
  { id: "st-nic", med: "Nicotine patch", syn: "nicotine smoking", phase: 3, after: "p-weeks", good: false, text: "Leave it on. In a matched cohort patches were not associated with more narrowing of the arteries[@Carandang2011], and a smoker without one goes back to smoking." },
  { id: "st-oxy", med: "Oxycodone as needed", syn: "opioid narcotic pain", phase: 4, good: true, text: "Paused for today: nothing that makes her sleepy while nobody knows why she is. 5 mg nine hours ago is not the reason, so it must not delay the scan." },
  { id: "st-restr", med: "Fluid restriction, 1 liter a day (night resident, 06:40)", syn: "water restriction siadh", phase: 5, after: "p-salt", good: true, text: "The ICU attending canceled it at 07:05, before it reached her. She had lost 3 kg in three days: salt and water were leaving together." },
  { id: "st-hep", med: "Heparin 5,000 units under the skin", syn: "vte prophylaxis dvt blood thinner anticoagulant", phase: 5, good: false, text: "Leave it. The drain has been in for days without a bleed, and people in intensive care make clots. It pauses for some hours before anybody moves the drain." },
  { id: "st-salt", med: "Salt tablets", syn: "sodium chloride tablets", phase: 6, good: false, text: "Not in this week. The kidney still loses salt, and the arteries are narrow. They ended on day 14, with a sodium of 139." },
  { id: "st-nor", med: "Norepinephrine drip", syn: "pressor levophed noradrenaline vasopressor", phase: 6, after: "d9b-drip", good: false, text: "Not now. The arm came back with the pressure; take the pressure away and the arm goes with it. Come down in steps, with her arm in view, once the artery is open." }
]
});
