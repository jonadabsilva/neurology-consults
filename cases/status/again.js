/* status: asked and examined again in later phases, and the drugs that can be stopped.
   Values: notes, flowsheets and MAR of this case. What is new here (small answers of Marisol, the nurse and the patient) stands in dossiers/status.facts.md, section 12. */
CASEPACK({ id: "status",
  now: {
    /* ------------------------------------------------ the next hour. Before the drugs, under the drugs, after the last one */
    2: [
      { when: "Day 0 · 08:50", lead: "She still cannot answer. Her daughter and her nurse can.",
        hx: [
          { q: "Did she wake up while the cap went on?", syn: "react response awake wake arousal technologist electrodes eeg cap", a: "The technologist: “A cap, gel in twenty-one electrodes, a lot of rubbing, and she slept through all of it. She pushed me away once, with the left hand.”", ev: ["no_gain_since_0805"] },
          { q: "Does anything twitch right now?", syn: "twitching see jerking moving still face eyelid mouth seizure now", a: "Her nurse: “The right lid and the corner of the mouth, together. It goes for most of a minute, stops, and starts again. The arm goes stiff with it.”", ev: ["lid_flutter_reported"] },
          { q: "How is she breathing now?", syn: "breath airway oxygen saturation respirations carbon dioxide", a: "Her nurse: “Eighteen a minute, 98 on two liters, carbon dioxide 39. She fights me when I suction. The second line is in, right elbow.”", ev: ["airway_protected", "etco2_normal"] },
          { q: "Is everything ready if a drug stops her breathing?", syn: "suction bag mask oxygen monitor prepare safety line iv access", a: "Her nurse: “Suction, bag and mask, the carbon dioxide line. Two good lines. Tell me what you want drawn up.”" },
          { q: "Marisol, did she ever react badly to a sedative or an anesthetic?", syn: "anesthesia sedation surgery operation allergy reaction side effect", a: "“They put her to sleep for the ankle and for the thing in her heart. Both times she woke up and asked for coffee.”" },
          { q: "What do you want to know, Marisol?", syn: "questions worried afraid scared fear family daughter", a: "“Can she hear me? And is this one of those that don’t stop?”" }
        ],
        ex: [
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 2, voice 1, movement 5: 8. The same as at 08:05, 08:22 and 08:45.", abn: true, ev: ["no_gain_since_0805"] },
          { m: "Her face, watched for two minutes", syn: "facial twitching eyelid mouth jerks movements", f: "The RIGHT lid and the RIGHT corner of the mouth twitch together, 3 times a second, for 40 to 60 seconds. Then about 40 seconds of stillness, and again.", abn: true, ev: ["facial_twitch_rhythmic"] },
          { m: "Eyes, lids held open", syn: "gaze deviation nystagmus eye movements dolls", f: "Both 15 degrees to her RIGHT, with small jerks to the right in time with the face. When the head is turned they cross the middle to her left.", abn: true, ev: ["gaze_right", "vor_intact"] },
          { m: "Arms and legs, to pressure on the nail", syn: "motor strength weakness power limbs", f: "The RIGHT arm stretches out slowly and stiffens while the face twitches. The right leg barely lifts. The left side is quick and strong.", abn: true },
          { m: "Cough and gag", syn: "airway protect reflex swallow", f: "Strong cough, brisk gag.", ev: ["airway_protected"] },
          { m: "Pulse, pressure, breathing", syn: "vital signs heart rate blood pressure monitor", f: "108, up by 10 whenever the face twitches. 150/84. 18 breaths a minute, 98% on 2 liters, end-tidal carbon dioxide 39.", abn: true, ev: ["hr_rises_with_bursts"] },
          { m: "Temperature, neck, skin", syn: "fever meningismus rash infection", f: "37.4 °C, neck supple, no rash.", ev: ["afebrile", "neck_supple"] }
        ] },
      { when: "Day 0 · 09:12", after: "p-drugs1", lead: "Lorazepam 4 mg went in at 08:56, levetiracetam 4,440 mg from 09:00 to 09:10.",
        hx: [
          { q: "Is she any better?", syn: "improving awake wake waking up response to drug lorazepam", a: "Her nurse: “She was an 8, now she’s a 7. The face has gone quiet. I’d call that asleep. But that’s what we said at half past seven.”" },
          { q: "Is anything still twitching?", syn: "twitch see jerking moving face eyelid mouth seizure now right now", a: "Her nurse: “Hardly. The lid went for a few seconds just now, finer than before. If I hadn’t been looking I’d have missed it.”" },
          { q: "How is her breathing after the drugs?", syn: "breath airway oxygen saturation respirations carbon dioxide sedated", a: "Her nurse: “Fourteen a minute, 97 on three liters, carbon dioxide 44. She still coughs when I touch her with the suction.”", ev: ["airway_protected"] },
          { q: "What do you see, Marisol?", syn: "daughter family worried questions", a: "“Her mouth stopped. That’s good, isn’t it?”" },
          { q: "Did the pressure drop?", syn: "blood pressure hypotension side effect", a: "Her nurse: “136 over 78. No.”" }
        ],
        ex: [
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 1, voice 1, movement 5: 7. She no longer opens her eyes to pressure.", abn: true },
          { m: "Her face, watched for two minutes", syn: "facial twitching eyelid mouth jerks movements", f: "Still for most of the time. Once the RIGHT lid and mouth twitch for some seconds, finer than before.", abn: true, why: "The movements shrink before the seizures do. From here on only the EEG can say what is going on." },
          { m: "Eyes, lids held open", syn: "gaze deviation nystagmus eye movements", f: "Still turned to her RIGHT, a little less far. Jerks only now and then.", abn: true },
          { m: "Arms and legs, to pressure on the nail", syn: "motor strength weakness power limbs", f: "The left hand comes to the pain more slowly than before. The RIGHT arm stretches out slowly.", abn: true },
          { m: "Cough and gag", syn: "airway protect reflex", f: "Strong cough, gag present.", ev: ["airway_protected"] },
          { m: "Pulse, pressure, breathing", syn: "vital signs heart rate blood pressure monitor", f: "102, 136/78, 14 breaths a minute, 97% on 3 liters, end-tidal carbon dioxide 44." }
        ] },
      { when: "Day 0 · 09:55", after: "p-two", lead: "The last seizure ended three minutes ago. All of the fosphenytoin is in.",
        hx: [
          { q: "What has changed on the right side?", syn: "arm weak limp movement nurse twitch twitching jerking still see now face", a: "Her nurse: “It was stiff all morning. Now it’s like a wet towel. Nothing twitches.”" },
          { q: "What would you like to ask me, Marisol?", syn: "daughter family worried questions fault guilt", a: "“They told me there was no rush. I dried my hair. Did I do this?”" },
          { q: "How is she breathing now?", syn: "breath airway oxygen saturation", a: "Her nurse: “Fifteen a minute, 98 on three liters, carbon dioxide 42. Good cough.”", ev: ["airway_protected"] },
          { q: "How are the arms where the drug went in?", syn: "iv site infiltration purple glove swelling", a: "Her nurse: “Both warm, no swelling, no color. I’ve looked every ten minutes.”" }
        ],
        ex: [
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 2, voice 1, movement 5: 8. The same number as at 08:22, in another state.", abn: true },
          { m: "Her face", syn: "facial twitching eyelid mouth droop weakness", f: "Still. The RIGHT cheek droops now.", abn: true },
          { m: "Eyes, lids held open", syn: "gaze deviation nystagmus eye movements", f: "In the middle, no jerks. They move freely both ways when the head is turned." },
          { m: "Right arm", syn: "motor strength weakness power arm hand paralysis", f: "Limp. A flicker when the nail is pressed: 1 of 5.", abn: true, why: "It was stiff as long as the seizures ran and went limp when the last one ended. Write down the minute." },
          { m: "Right leg and both soles", syn: "leg plantar babinski reflexes", f: "The right leg lifts weakly. The RIGHT big toe goes up, the left goes down.", abn: true },
          { m: "Pulse, pressure, breathing", syn: "vital signs heart rate blood pressure monitor", f: "96, 118/70, 15 breaths a minute, 98% on 3 liters, end-tidal carbon dioxide 42. 37.3 °C." }
        ] }
    ],

    /* ------------------------------------------------ first 48 hours */
    3: [
      { when: "Day 0 · 10:45", lead: "Neuro ICU, bed 7. No tube. The electrodes came with her and are plugged in again at 10:48.",
        hx: [
          { q: "Has she reacted to your voice, Marisol?", syn: "daughter family response awake", a: "“Not yet. I keep talking. The chaplain said to talk to her as if she could hear me.”" },
          { q: "Does anything still twitch?", syn: "seizure movement face jerking", a: "Her ICU nurse: “No. I’ve been looking since she rolled in.”" },
          { q: "How is she breathing?", syn: "breath airway oxygen saturation", a: "Her ICU nurse: “Fifteen, 98 on two liters, carbon dioxide 41. She coughs well.”" },
          { q: "What do we do if it starts again?", syn: "plan escalation seizure returns recurs breakthrough midazolam tube", a: "Her ICU nurse: “I call neurology and epilepsy together. Midazolam 15 mg, then 7 an hour, and a tube. It’s taped to the pump.”" }
        ],
        ex: [
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 2, voice 1, movement 5: 8.", abn: true },
          { m: "Eyes and face", syn: "gaze facial twitching droop pupils", f: "Eyes in the middle. The face is still, the RIGHT cheek droops. Pupils 4 mm, brisk.", abn: true },
          { m: "Strength, right and left", syn: "motor weakness power arm leg", f: "RIGHT arm 1 of 5, right leg 2 of 5, both to pain. The left side is strong.", abn: true },
          { m: "Cough, gag, saliva", syn: "airway swallow secretions", f: "Strong cough. No pooling of saliva.", ev: ["airway_protected"] },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "37.3 °C, 92 a minute, 122/70, 98% on 2 liters." },
          { m: "Calves and skin", syn: "legs dvt clot pressure sore", f: "Calves soft and equal, sleeves on. Skin intact." }
        ] },
      { when: "Day 0 · 14:20", after: "p-q6", lead: "She opened her eyes at 14:00, when Marisol spoke.",
        hx: [
          { q: "Ruth Ann, can you squeeze my hand?", syn: "command follow understand hear", a: "She looks at you. At the second request the left hand squeezes and lets go. No word.", ev: ["awake_after_seizures"] },
          { q: "Does anything hurt?", syn: "pain headache", a: "She looks at your mouth while you speak, and does not answer." },
          { q: "Marisol, does she know you?", syn: "recognize daughter awake", a: "“She followed me to the window with her eyes. Yes. She knows me.”" },
          { q: "Does anything twitch now?", syn: "see twitch twitching twitched jerk jerking seizure again now still moving", a: "Her ICU nurse: “Nothing. The electrodes are on, and epilepsy says the page has been quiet since ten to ten.”" },
          { q: "Has the right arm done anything?", syn: "arm weakness paralysis stroke moved", a: "Her ICU nurse: “A flicker, same as noon. The leg is better. She pushed the blanket down with it.”" }
        ],
        ex: [
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 3, voice 2, movement 6: 11.", abn: true },
          { m: "Speech", syn: "language aphasia naming repeat words", f: "Moans, no word. Follows one simple request with the LEFT hand after a delay.", abn: true },
          { m: "Right arm", syn: "motor strength weakness power arm hand", f: "1 of 5, as at noon.", abn: true },
          { m: "Right leg", syn: "motor strength weakness power leg", f: "3 of 5. It was 2 at noon.", abn: true },
          { m: "Eyes and face", syn: "gaze facial droop", f: "The eyes follow Marisol to both sides. The RIGHT cheek droops.", abn: true },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "37.2 °C, 88 a minute, 126/74, 97% on 1 liter." }
        ] },
      { when: "Day 0 · 23:50", after: "p-day",
        hx: [
          { q: "What do you need?", syn: "want help thirsty water speak", a: "“Agua.” It is her first word. Marisol, from the chair: “Water. It’s always Spanish first.”", ev: ["awake_after_seizures"] },
          { q: "Can you lift both arms for me?", syn: "arm strength", a: "She does, and looks at the right one for a long time." },
          { q: "Has anything twitched tonight?", syn: "see twitch twitching twitched jerk jerking seizure again now still moving", a: "Her ICU nurse: “No. The electrodes are still on, and epilepsy has not called.”" },
          { q: "Do you know where you are?", syn: "orientation confused place", a: "She looks around the room and shakes her head." }
        ],
        ex: [
          { m: "Right arm", syn: "motor strength weakness power arm hand", f: "5 of 5. Both arms held up for ten seconds, no drift. It was 2 at 16:00 and 3 at 18:00.", ev: ["arm_recovers_14h"], why: "Fourteen hours after the last seizure. A new infarct does not climb from 1 to 5 in an evening." },
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 4, voice 3, movement 6: 13.", abn: true },
          { m: "Speech", syn: "language aphasia naming repeat words", f: "One word. She looks for a second one and does not find it.", abn: true },
          { m: "Face, eyes, right leg", syn: "facial droop gaze leg", f: "Even face, full eye movements, leg 5 of 5." },
          { m: "Soles", syn: "plantar babinski reflexes", f: "The RIGHT big toe still goes up.", abn: true }
        ] },
      { when: "Day 1 · 09:30", after: "p-refill", lead: "Saturday morning. She is awake and answers with single words. The electrodes come off at 10:30.",
        hx: [
          { q: "Who is this in the chair?", syn: "name daughter recognize orientation", a: "“Marisol.” She smiles with both sides of her mouth." },
          { q: "What is the last thing you remember?", syn: "memory remember happened amnesia friday", a: "“Milk.” A long pause. She tries again, and shakes her head." },
          { q: "Does anything hurt?", syn: "pain headache sore", a: "She points to her tongue, then to her thighs." },
          { q: "Did anything twitch overnight?", syn: "see twitch twitching twitched jerk jerking seizure again now still moving", a: "Her ICU nurse: “Nothing all night. The electrodes come off at half past ten.”" },
          { q: "Marisol, was it like this after the stroke?", syn: "aphasia words speech daughter worried", a: "“Like the first week. That took her a year. Please tell me it won’t take a year.”" }
        ],
        ex: [
          { m: "Speech: naming, repeating, understanding", syn: "language aphasia name objects words comprehension repeat", f: "One word at a time. Names 1 of 10 objects, repeats single words, follows requests of one step and none of two. The same in Spanish. She knows that the words are missing.", abn: true, ev: ["awake_after_seizures"] },
          { m: "Swallow test: 3 ounces of water", syn: "swallowing dysphagia drink", f: "All of it without a stop, a cough or a wet voice.", is: "swallow-screen" },
          { m: "Glasgow Coma Scale", syn: "gcs consciousness awake level arousal", f: "Eyes 4, voice 3, movement 6: 13.", abn: true },
          { m: "Strength and drift", syn: "motor weakness power arm leg", f: "5 of 5 everywhere, no drift.", ev: ["arm_recovers_14h"] },
          { m: "Soles", syn: "plantar babinski reflexes", f: "RIGHT up, left down.", abn: true },
          { m: "Muscles and urine", syn: "ck rhabdomyolysis thighs calves urine color", f: "Thighs sore, soft. Urine clear yellow." },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "37.1 °C, 82 a minute, 132/78, 97% on air." }
        ] },
      { when: "Day 2 · 08:00", after: "p-mri", lead: "Sunday morning, before the scan. Seven hours of sleep.",
        hx: [
          { q: "How are you this morning?", syn: "feel feeling better", a: "“I want to go home. The, the thing, the lunch, did they do the lunch?”" },
          { q: "Do you know what happened to you?", syn: "memory remember friday seizure understand", a: "“I fell. No. The seizure.” She waits for the word. “A long one.”" },
          { q: "Does anything hurt?", syn: "pain headache sore", a: "“Legs. Like stairs. All the stairs.”" },
          { q: "Has anything twitched since yesterday?", syn: "see twitch twitching twitched jerk jerking seizure again now still moving", a: "Her nurse: “Nothing. She slept seven hours.”" },
          { q: "Did you run out of your medicine?", syn: "keppra tablets missed doses refill pharmacy", a: "“Monday. They said wait. For the doctor.”", ev: ["missed_drug_4d"] }
        ],
        ex: [
          { m: "Speech: naming, repeating, understanding", syn: "language aphasia name objects words comprehension repeat", f: "Phrases of three to five words. Names 6 of 10 objects, follows requests of two steps. Long words lose their order, “cateferia”, and she hears it.", abn: true },
          { m: "Strength and drift", syn: "motor weakness power arm leg", f: "5 of 5, no drift." },
          { m: "Soles", syn: "plantar babinski reflexes", f: "Both big toes go down." },
          { m: "Visual fields and neglect", syn: "vision sight fields", f: "Full to both sides. Nothing overlooked." },
          { m: "Walking", syn: "gait walk stand balance", f: "To the door and back with one hand held." },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "36.9 °C, 76 a minute, 128/76, 98% on air." }
        ] }
    ],

    /* ------------------------------------------------ going home */
    4: [
      { when: "Day 3 · 10:30", lead: "Monday, Neurology 9 East. She speaks for herself again.",
        hx: [
          { q: "How many tablets did you have left last week?", syn: "missed doses keppra run out refill adherence", a: "“None. Monday was the last one. I thought a few days wouldn’t matter. I had the lunch.”", ev: ["missed_drug_4d"] },
          { q: "What do you remember of Friday?", syn: "memory remember seizure happened amnesia", a: "“The milk. Then this ceiling.”" },
          { q: "How are the words?", syn: "speech language aphasia", a: "“They come. The long ones make me wait.”" },
          { q: "How were you when you started on Keppra?", syn: "mood irritable temper side effects depression", a: "“I bit everybody. Ask Marisol.”" },
          { q: "Have you had thoughts of harming yourself?", syn: "suicide depression mood sad", a: "“No. I’m cross with the fax machine. That’s all.”" },
          { q: "What worries you most now?", syn: "afraid scared fear want going home", a: "“Falling down in front of the children. And the car.”" }
        ],
        ex: [
          { m: "Speech: naming, repeating, understanding", syn: "language aphasia name objects words comprehension repeat", f: "Whole sentences with a short pause now and then. Names 9 of 10 objects, as in the clinic seven months ago. Repeats sentences, follows requests of three steps." },
          { m: "Glasgow Coma Scale and attention", syn: "gcs consciousness orientation awake", f: "15. Knows the day, the place and why she is here." },
          { m: "Strength, face, eyes", syn: "motor weakness power arm leg facial gaze", f: "5 of 5, even face, full eye movements." },
          { m: "Walking and stairs", syn: "gait walk stand balance", f: "Alone in the corridor, one flight of stairs with the rail." },
          { m: "Tongue, thighs, right shoulder", syn: "injury bite sore dislocation", f: "The bite on the RIGHT edge is closing. Thighs a little sore. Both shoulders move fully.", abn: true },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "36.8 °C, 74 a minute, 126/74, 98% on air." }
        ] },
      { when: "Day 4 · 11:00", after: "p-spray", lead: "The bag is packed. Before you open the discharge summary, decide for yourself: how much levetiracetam a day, when she may drive, and where the spray is kept.",
        hx: [
          { q: "What do you still want to know before you go home?", syn: "questions open decide discharge worried concerns", a: "“Three things. Is it a thousand again, or more? When do I get my car keys back? And does that spray stay at home or come to work with me?”" },
          { q: "What did we agree on: dose, car, spray?", syn: "discharge plan decision dose milligrams driving license rescue spray teach back told agreed", a: "“Fifteen hundred twice a day until the scan in six weeks. The epilepsy doctor would have gone back to a thousand, because it was the pharmacy that failed and not the pill. No driving until my state’s rule is met and the form is signed. One box of spray at home, one in the school office.” Both doses can be defended. Going home without tablets in the bag cannot." },
          { q: "What do you do when the bottle runs low?", syn: "refill tablets keppra plan", a: "“I call when there are ten days left. If they make me wait, I pay for a few days myself.”" },
          { q: "How does a seizure begin with you?", syn: "warning signs aura", a: "“A word that sticks. Then this.” She pulls at the right corner of her mouth." },
          { q: "Marisol, what do you do after five minutes?", syn: "rescue spray midazolam emergency plan", a: "“One spray, one nostril, and I call 911. Ten minutes later the other side, if she’s still going and breathing well. Never three.”" },
          { q: "Who drives you?", syn: "car driving", a: "“Marisol. And Denise from the kitchen, once I’m back at work. I’m not happy about it.”" }
        ],
        ex: [
          { m: "Speech: naming, repeating, understanding", syn: "language aphasia name objects words", f: "Names 9 of 10 objects. Full sentences." },
          { m: "Strength, eyes, fields, walking", syn: "motor gait vision", f: "Normal." },
          { m: "Vital signs", syn: "blood pressure heart rate temperature oxygen", f: "36.7 °C, 72 a minute, 124/76, 98% on air." }
        ] },
      { when: "Month 6 · 09:30", after: "p-clinic", lead: "Epilepsy clinic. She came with Marisol, who drove.",
        hx: [
          { q: "Any seizure since then, large or small?", syn: "seizures spells recurrence", a: "“None. I’d tell you.” Marisol: “I’d tell you first.”" },
          { q: "How many tablets are in the house?", syn: "missed doses keppra refill adherence supply", a: "“I count them on the first of the month. If there’s fewer than twenty I call.”" },
          { q: "How is your temper?", syn: "mood irritable depression side effects", a: "“Mine again. Ask the kitchen.”" },
          { q: "How do you sleep?", syn: "sleep tired rest", a: "“Seven hours, most nights. The seating plan is done in the afternoon now.”" }
        ],
        ex: [
          { m: "Speech: naming, repeating, understanding", syn: "language aphasia name objects words", f: "Names 9 of 10 objects, a pause for a word now and then, as before that Friday." },
          { m: "Strength, face, eyes, fields", syn: "motor weakness power facial gaze vision", f: "Normal, no drift." },
          { m: "Reflexes and soles", syn: "plantar babinski tendon", f: "A little brisker on the RIGHT, as for years. Both big toes go down.", abn: true },
          { m: "Walking", syn: "gait walk stand balance", f: "Normal, also in a line." },
          { m: "Vital signs and weight", syn: "blood pressure heart rate temperature", f: "36.6 °C, 70 a minute, 122/74, 73 kg." }
        ] }
    ]
  },

  /* ================================================ drugs that can be stopped */
  stops: [
    { id: "st-lev500", med: "Levetiracetam 500 mg twice a day (order set)", syn: "keppra 500 low dose", phase: 1, until: 3, good: true, text: "Right. 500 mg is 11% of the load for 74 kg, and half of one tablet from home. This morning it is 60 mg/kg, and the daily dose is written by weight and history, not by the panel." },
    { id: "st-loraz1", med: "Lorazepam 1 mg as needed (order set)", syn: "ativan 1 mg prn benzodiazepine", phase: 1, until: 3, good: true, text: "Right. A quarter of a dose has failed twice. What stays at the bedside is a syringe with 4 mg and the dose written on it." },
    { id: "st-asa", med: "Aspirin 81 mg", syn: "asa antiplatelet", phase: 1, good: false, text: "Better not. It protects her from a second stroke. She misses today’s tablet because she cannot swallow, and takes it again tomorrow. The bite on the tongue stops with a gauze.", byPhase: { 3: { text: "Better not. It protects her from a second stroke. She takes it again from the morning of Day 1." }, 4: { text: "Better not. It protects her from a second stroke, and she swallows her own tablets again." } } },
    { id: "st-atorva", med: "Atorvastatin 40 mg", syn: "statin lipitor cholesterol 40 mg", phase: 1, good: false, text: "It pauses today, because nothing goes in by mouth. If the muscle enzyme rises, that is the convulsion and not the statin. She goes on with it tomorrow.", byPhase: { 3: { text: "It goes on from Day 1. The muscle enzyme rose because of the convulsion, not because of the statin." }, 4: { text: "It goes on. The muscle enzyme rose because of the convulsion and has fallen again with the statin in her." } } },
    { id: "st-melat", med: "Melatonin gummies", syn: "sleep supplement", phase: 1, good: false, text: "Harmless in epilepsy, and no reason for this morning. She may go on with them at home." },
    { id: "st-fos", med: "Fosphenytoin, while it is running", syn: "infusion cerebyx pressure hypotension 96/54", phase: 2, after: "p-drugs2", until: "p-two", good: false, text: "Slow it, do not stop it. The pressure falls with the speed of the infusion: half the rate and 250 mL of fluid brought 96/54 back to 112/66. Stopped, it would have been one more part of a dose." },
    { id: "st-lev1500", med: "Levetiracetam 1,500 mg every 12 hours", syn: "keppra maintenance 1500 mg twice daily", phase: 3, good: false, text: "Never, and never suddenly. This is the drug whose absence brought her here." },
    { id: "st-enox", med: "Enoxaparin 40 mg once a day", syn: "lovenox heparin prophylaxis clot", phase: 3, until: 4, good: false, text: "Not while she lies in bed. Her stroke six years ago began with a clot in the calf, twelve days after the ankle was plated. The injections ended when she walked the corridor alone." },
    { id: "st-lr", med: "Lactated Ringer’s, the steady drip", syn: "iv fluids fluid", phase: 3, until: "p-mri", good: false, text: "Not on the first day. The muscles are still leaking, and the water carries their pigment through the kidneys. It ran until the CK had turned, Day 2 at 08:00." }
  ]
});
