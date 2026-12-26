/* vertigo: asked and examined again in later phases, and the drugs that can be stopped.
   Every value is in dossiers/vertigo.facts.md (section 13 lists what was added here), the notes, the flowsheets or the medication record. */
(function () {
"use strict";
/* left sixth nerve: the left eye stops halfway when he looks to his left (the same pattern as in teach.js) */
const SIXTH = { name: "Eye movements", R: { left: { gain: 1, vel: 1, nyst: 1 }, right: { gain: 1, vel: 1, nyst: 1 } }, L: { left: { gain: 0.5, vel: 0.4, pulse: 0.42 }, right: { gain: 1, vel: 1, nyst: 1 }, rest: -4 } };

CASEPACK({ id: "vertigo",
  recorded: "As recorded in the emergency department on Day 0, 18:35 to 18:58. What he says and shows later stands above.",

  now: {
    /* ------------------------------------------------------------ Day 0, evening */
    2: { when: "Day 0 · 19:26", lead: "ED 11 again, fifty minutes after your first examination. Mrs. Park and Hana are with him.",
      hx: [
        { q: "Is the spinning different from an hour ago?", syn: "better worse same changed improved course vertigo dizzy still constant", a: "“The same.” He opens one eye to check. “No. The same.”" },
        { q: "Has the headache changed?", syn: "head pain worse grown stronger severe", a: "“Three. The same hat.” The palm goes to the same place, low at the back." },
        { q: "Are you more sleepy than before?", syn: "tired drowsy awake sleep sedated alert", a: "“A little, since the small pill at five. But I hear everything.” He answers at once, every time." },
        { q: "Anything new: double vision, hearing, a numb face, swallowing, a weak arm?", syn: "diplopia deaf numbness weakness speech new symptoms", a: "“No. One clock. And I hear all of you.”" },
        { q: "Mrs. Park, has he ever had anything like this before?", syn: "wife grace cooler episode spell earlier previous", a: "“In the cooler, twelve days ago. He came out like on a ship and walked into the door, on the left. I looked at the clock because I wanted to call somebody. Ten minutes.”", ev: ["h_spells"] },
        { q: "They told you that you can go home. What do you want?", syn: "want wish home stay discharge", a: "“My own bed.” Then he thinks of the stairs. “Seventeen steps. Somebody would have to carry me.”" }
      ],
      ex: [
        { m: "Head impulse to both sides", syn: "head thrust hit vestibulo-ocular reflex vor", f: "No jump to the right, no jump to the left. The eyes stay on your nose, as an hour ago.", ev: ["e_hit_norm"], why: "Repeat what the decision rests on, above all when a test is about to disagree with it." },
        { m: "Nystagmus: straight ahead, looking right, looking left", syn: "eye movements gaze beats direction", f: "Steady straight ahead. Beats right on right gaze and left on left gaze.", abn: true, ev: ["e_nys_gen"] },
        { m: "Alternate cover test", syn: "skew deviation ocular alignment", f: "The left eye comes down, the right eye comes up, about 3 prism diopters.", abn: true, ev: ["e_skew"] },
        { m: "Sitting on the edge of the bed, arms crossed", syn: "trunk ataxia balance sit gait stand walk", f: "Over to the left within two seconds. The nurse has him by the belt.", abn: true, ev: ["e_trunk3"] },
        { m: "Finger to nose, heel to shin", syn: "heel to shin heel to knee then down the shin leg coordination coordination cerebellar ataxia limbs", f: "Exact on both sides." },
        { m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "15 (E4 V5 M6). He keeps his eyes shut because open eyes make it worse." },
        { m: "Pupils, and each eye outward", syn: "pupil light sixth abducens", f: "3 to 2 mm on both sides, brisk. Both eyes reach the end." },
        { m: "Pressure, pulse, breathing, oxygen", syn: "vital signs blood pressure heart rate saturation", f: "166/90, pulse 78 and regular, 16 breaths a minute, 98% on room air." }
      ] },

    /* ------------------------------------------------------------ the first morning and the second night upstairs */
    3: [
      { when: "Day 1 · 08:40", lead: "Stroke unit, bed 4, hour 25. He has washed his own face, lying back.",
        hx: [
          { q: "Is the room still turning?", syn: "spinning dizzy vertigo better worse same now", a: "“Slower. Like the last minute of the ferry. If I lie like a stone it almost stops.”" },
          { q: "How is the headache today?", syn: "head pain hurt worse", a: "“Three. The same hat.”" },
          { q: "Did you vomit in the night?", syn: "vomiting nausea throw up sick", a: "“Once, at four. I turned to the left for the water. My mistake.”" },
          { q: "Where are you, and what day is it?", syn: "orientation confused date place", a: "“The hospital, upstairs. Wednesday. Wednesday is chicken soup.”" },
          { q: "Do you see double?", syn: "vision diplopia eyes", a: "“One clock. It still jumps when I look to the side.”" },
          { q: "Mrs. Park, by phone: how does he sound to you?", syn: "wife grace different change since last night worse better himself", a: "“He asked who opened the door. That is him.” Then: “He sounds tired. Is he tired?”" },
          { q: "How did you sleep, and what do you want for tonight?", syn: "sleep tired rest want need", a: "“Every two hours somebody asks me my name. Tonight, let me sleep.” The nurse shakes her head behind him." }
        ],
        ex: [
          { id: "n3-gcs", m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "15 (E4 V5 M6). Opens his eyes when you say good morning, and keeps them open for you." },
          { id: "n3-nys", m: "Nystagmus: straight ahead, looking right, looking left", syn: "eye movements gaze beats direction", f: "Unchanged. Right on right gaze, left on left gaze.", abn: true, ev: ["e_nys_gen"] },
          { id: "n3-hit", m: "Head impulse to both sides", syn: "head thrust hit vor", f: "Normal to both sides.", ev: ["e_hit_norm"] },
          { id: "n3-skew", m: "Alternate cover test", syn: "skew deviation", f: "The left eye still comes down, less than yesterday: about 2 prism diopters.", abn: true, ev: ["e_skew"] },
          { id: "n3-out", m: "Pupils, and each eye outward", syn: "pupil light sixth abducens range", f: "3 to 2 mm, brisk. Both eyes reach the end." },
          { id: "n3-sit", m: "Sitting on the edge of the bed, arms crossed", syn: "trunk ataxia balance sit gait stand walk", f: "Falls to the left, as yesterday. With both hands on the mattress he holds half a minute.", abn: true, ev: ["e_trunk3"] },
          { id: "n3-heel", is: "exam-day1", m: "Heel to shin: heel to knee, then down the shin, three times each leg", syn: "heel to shin leg coordination cerebellar ataxia", f: "Right: exact. <b>Left: misses the shin in two of three tries.</b> Yesterday both were exact. Finger to nose is exact on both sides.", abn: true, ev: ["d1_heel"], why: "The first sign in a limb, on the side he falls to. The disease is showing itself at the bedside before any scan has shown it." },
          { id: "n3-fnf", m: "Nose to finger, both arms", syn: "arm hand dysmetria", f: "Exact on both sides." },
          { id: "n3-face", m: "Face, palate, voice, strength, toes", syn: "cranial nerves power motor babinski speech weakness", f: "Face even, palate in the middle, voice clear, strength 5 of 5, toes down." },
          { id: "n3-nihss", m: "NIH Stroke Scale", syn: "nihss score", f: "<b>1</b>, for the left leg. Yesterday it was 0.", abn: true },
          { id: "n3-vs", m: "Pressure, pulse, breathing, oxygen, temperature", syn: "vital signs blood pressure heart rate saturation fever", f: "158/86, pulse 74, 16 breaths a minute, 97% on room air, 36.8 °C." }
        ] },
      { when: "Day 2 · 00:20", after: "p-danger", lead: "Hour 40. The night nurse has called: he vomited five minutes ago, lying still.",
        hx: [
          { q: "What happened?", syn: "vomit vomiting nausea throw up why", a: "“I didn’t move. I was lying like a stone. It just came.”" },
          { q: "The headache, from zero to ten?", syn: "head pain worse", a: "“Five. It was four when Grace went home.”" },
          { q: "Is the spinning worse?", syn: "dizzy vertigo better same", a: "“No. That is the funny part. It’s slower.”" },
          { q: "What day is it, and where are you?", syn: "orientation confused date place", a: "“Still the hospital. After midnight? Then it’s Thursday. Meatloaf.”" },
          { q: "Nurse, what have you seen tonight?", syn: "worse better change sleepy how was he", a: "“He was awake at every check and knew everything. But he left his soup, he wanted the curtain shut, and now this. I would like to look at him every hour.”" }
        ],
        ex: [
          { m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "15 (E4 V5 M6). Awake before you reach the bed." },
          { m: "Pupils, and each eye outward", syn: "pupil light sixth abducens range", f: "3 mm, brisk. Both eyes reach the end." },
          { m: "Nystagmus: straight ahead, looking right, looking left", syn: "eye movements gaze beats", f: "As in the morning.", abn: true, ev: ["e_nys_gen"] },
          { m: "Heel to shin, finger to nose", syn: "heel to shin heel to knee then down the shin leg coordination coordination cerebellar ataxia", f: "The left heel misses, as in the morning. The rest is exact.", abn: true, ev: ["d1_heel"] },
          { m: "Face, cough, strength, toes", syn: "cranial nerves power motor babinski weakness", f: "Face even, strong cough, strength 5 of 5, toes down. NIH Stroke Scale 1." },
          { m: "Pressure, pulse, breathing", syn: "vital signs blood pressure heart rate", f: "168/90, pulse 70, 16 breaths a minute.", why: "He vomited without moving, and the headache has gone from 3 to 5 since the afternoon. Both are on the list of reasons to call. The team chose checks every hour and an earlier MRI. Others would have done a CT now, and nobody could call that wrong." }
        ] }
    ],

    /* ------------------------------------------------------------ Day 2: the call, the afternoon, the evening */
    4: [
      { when: "Day 2 · 06:12", lead: "Hour 46. You are at the bedside seven minutes after the call.",
        hx: [
          { q: "How do you feel?", syn: "how are you now tired sick", a: "“Tired.” The eyes close. You say his name again. “Head.”" },
          { q: "Where are you, and what day is it?", syn: "orientation confused date place", a: "“Hospital. Thursday.” It takes him six seconds, and it is right." },
          { q: "The headache, from zero to ten?", syn: "head pain worse hurt", a: "“Seven.” He does not open his eyes for the number." },
          { q: "Nurse, how was he in the last hours?", syn: "worse than yesterday better change changed sleepy wake night when did it start since when different", a: "“Always right in his answers. At four I had to say his name twice. At five he was slow, and I thought, well, it’s five in the morning. Now his eyes are open only while I talk to him.”" },
          { q: "Nurse, how is he breathing?", syn: "breath breathing respiratory rate pauses airway cough", a: "“Quietly. Fourteen a minute, no pauses, 96% without oxygen. He coughed well when he vomited.”" },
          { q: "If you need an operation, what matters to you?", syn: "want wish wishes goals consent afraid fear", a: "It takes so long that you think he has gone again. “Grace knows.” And then: “I want to cook.”" },
          { q: "Has he had anything that makes him sleepy?", syn: "sedative opioid medication drug given benzodiazepine meclizine", a: "“Nothing. One meclizine on the first evening, a day and a half ago. Acetaminophen at two.”" }
        ],
        ex: [
          { id: "n4-gcs", m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "<b>14 (E3 V5 M6).</b> Opens his eyes to his name, answers correctly, and they close in the middle of the sentence.", abn: true, ev: ["d2_drowsy"], why: "One point. A tired man wakes up and stays with you. This man falls back while he is speaking." },
          { m: "Pupils", syn: "pupil light", f: "3 to 2 mm on both sides, brisk." },
          { m: "Each eye outward", syn: "sixth abducens range eye movements", f: "Both reach the end." },
          { m: "Nystagmus: straight ahead, looking right, looking left", syn: "gaze beats", f: "Still in both directions, coarser to the left than yesterday.", abn: true, ev: ["e_nys_gen"] },
          { m: "Heel to shin", syn: "heel to shin heel to knee then down the shin leg coordination coordination cerebellar ataxia leg", f: "Left misses, right exact.", abn: true, ev: ["d1_heel"] },
          { m: "Face, cough, strength, toes", syn: "cranial nerves power motor babinski weakness", f: "Face even, strong cough, strength 5 of 5, toes down." },
          { m: "Pressure, pulse, breathing, oxygen, sugar", syn: "vital signs blood pressure heart rate saturation glucose fever temperature", f: "174/90, pulse 64, 14 breaths a minute, 96% on room air, 36.9 °C, fingerstick 121. At midnight it was 168/90 and 70.", abn: true },
          { m: "NIH Stroke Scale", syn: "nihss score", f: "2: one for alertness, one for the left leg. Nobody asks him to sit now.", abn: true }
        ] },
      { when: "Day 2 · 14:00", after: "p-wish", lead: "Neuro ICU, bed 9, hour 54. His wife, his daughter and the teams stand around the bed.",
        hx: [
          { id: "n4-wish", q: "If it gets worse, what do you want us to do?", syn: "want wishes goals consent operation surgery agree", a: "He says again what he told the surgeon at half past seven: “If I can cook and know my family, do it. If I would lie in a bed and not know them, then no.” And after a while: “No machine for the rest of my life. A few weeks, fine.”" },
          { q: "The headache, now?", syn: "head pain hurt worse", a: "“Six.” The eyes stay shut." },
          { q: "Mrs. Park, what have you understood?", syn: "wife grace understand explain", a: "“The small brain is swelling.” She asks for the interpreter for the next part." },
          { q: "Mrs. Park, what worries you most?", syn: "wife grace afraid fear guilt", a: "“Did I wait too long? The nurse on the phone said water.” She did not wait. She called." },
          { q: "Hana, what do you want to know?", syn: "daughter question future himself", a: "“Will he be himself?” The part that is damaged runs balance and coordination, not who he is." },
          { q: "Nurse, is he worse than this morning?", syn: "better change changed same since breathing how is he", a: "“The same since half past eight. At noon he told me the soup of the day. I write that down, because one day he won’t know it.”" }
        ],
        ex: [
          { m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "14 (E3 V5 M6), as at six in the morning.", abn: true },
          { id: "n4-cap", m: "Can he decide? He tells the plan back", syn: "capacity consent understand", f: "“You look every hour. One thing on the list, and you open the back of my head.” Right. He can decide this today." },
          { m: "Pupils, and each eye outward", syn: "pupil light sixth abducens range", f: "3 mm, brisk. Both eyes reach the end." },
          { m: "Strength and heel to shin", syn: "heel to shin heel to knee then down the shin leg coordination motor power coordination limbs", f: "All four limbs on command. The left leg is clumsy.", abn: true },
          { m: "Pressure, pulse, breathing, oxygen", syn: "vital signs blood pressure heart rate saturation", f: "170/88, pulse 62, 14 breaths a minute, 97% on 2 L." },
          { m: "Lines and position", syn: "central line arterial femoral head of bed", f: "Femoral and arterial lines clean. Head of the bed at 30 degrees, neck straight." }
        ] },
      { when: "Day 2 · 18:00", after: "p-watch", lead: "Hour 58. One hour before the change of shift.",
        hx: [
          { q: "Nurse, what has changed since four?", syn: "worse better change different how is he breathing sleepy", a: "“Nothing on the list. But at four he opened his eyes when I spoke. Now I have to raise my voice.” She looks at the monitor. “And he yawns.”" },
          { q: "Where are you, Mr. Park?", syn: "orientation confused place date", a: "“Hospital.” You had to ask twice." },
          { q: "The headache?", syn: "head pain worse", a: "“Seven.”" },
          { q: "Mrs. Park, how does he seem to you?", syn: "wife grace worse better", a: "“At two he talked to us. Now he only answers.”" }
        ],
        ex: [
          { m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "14 (E3 V5 M6), the same number, but only to a loud voice.", abn: true, why: "The eye part of the score has four steps, and “louder than before” is none of them. Say it in words." },
          { m: "Pupils, and each eye outward", syn: "pupil light sixth abducens range", f: "3 mm, brisk. Both eyes reach the end." },
          { m: "Breathing", syn: "respiratory rate yawning pattern", f: "14 a minute, regular. He yawns three times in two minutes.", abn: true },
          { m: "Pressure and pulse", syn: "vital signs blood pressure heart rate", f: "176/90, pulse 60. At two it was 170/88 and 62.", abn: true },
          { m: "Limbs, face, cough", syn: "heel to shin heel to knee then down the shin leg coordination motor power weakness coordination", f: "No change. The left leg is clumsy, the rest is strong." }
        ] }
    ],

    /* ------------------------------------------------------------ hour 60 and after */
    5: [
      { when: "Day 2 · 20:02", lead: "Hour 60, neuro ICU, bed 9. He cannot decide for himself any more. The chart goes on when his wife has been asked.",
        hx: [
          { q: "Where are you, Mr. Park?", syn: "orientation confused place date how are you", a: "“At the restaurant.” A pause. “Who has the door?”" },
          { q: "Nurse, which lines of the card are met?", syn: "triggers what changed worse list when", a: "“Three. Thirteen points. The left eye stops halfway. Pressure up while the pulse goes down. The fourth line is the scan, and he hasn’t had it yet.”" },
          { q: "When did he last have aspirin, and when did he last eat?", syn: "antiplatelet blood thinner fasting npo food", a: "“Aspirin 81, yesterday at nine in the morning. Nothing by mouth since this morning.”" },
          { q: "Nurse, how is he breathing?", syn: "breath breathing respiratory rate pauses airway cough", a: "“Twelve a minute, even. No pauses yet. 95% on two liters.”" },
          { q: "Does your head hurt?", syn: "headache pain", a: "No answer to that one. He frowns when the light goes on." },
          { id: "n5-consent", q: "Mrs. Park, he cannot decide this now. What would he say?", syn: "consent operation surgery wishes agree permission wife grace sign health care agent proxy want", a: "She listens to the interpreter to the end, with Hana on the other line. The surgeon reads out what he said this morning. “He told you this morning,” she says. “Do it.” Signed at 20:42." }
        ],
        ex: [
          { id: "n5-gcs", m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "<b>13 (E3 V4 M6).</b> Opens his eyes to a loud voice, names the wrong place, follows commands with all four limbs.", abn: true, ev: ["d2_drowsy"] },
          { id: "n5-eyes", m: "Each eye outward", syn: "sixth abducens range eye movements double vision", f: "The right eye reaches the end. <b>The left eye stops halfway.</b> At seven it was full.", abn: true, anim: { kind: "eyes", opts: { lesion: SIXTH, gaze: "left" }, label: "Animation, looking left", title: "Looking to his left, Day 2, 20:00" } },
          { m: "Pupils", syn: "pupil light", f: "3 mm on both sides, now sluggish.", abn: true, why: "Pressure on the pons makes pupils small and slow[@Wijdicks2014]. Whoever waits for one wide pupil waits too long." },
          { m: "Pressure, pulse, breathing, oxygen, sugar", syn: "vital signs blood pressure heart rate saturation glucose temperature", f: "188/92, pulse 54, 12 breaths a minute, 95% on 2 L, 37.1 °C, fingerstick 134.", abn: true },
          { m: "Face, cough, limbs", syn: "motor power weakness coordination cranial nerves", f: "Face even, cough good. All four limbs on command, the left leg clumsy." },
          { m: "NIH Stroke Scale", syn: "nihss score", f: "5: alertness 2, questions 1, gaze 1, left leg 1.", abn: true }
        ] },
      { when: "Day 4 · 12:00", after: "p-outcome", lead: "Second day after the operation. The tube came out at 10:20. The notes of this day open when you have spoken with him.",
        hx: [
          { id: "n5-day4", q: "How do you feel?", syn: "how are you now", a: "“Who made the soup?” The voice is hoarse. It is the first thing he has said in a day and a half." },
          { q: "What day is it?", syn: "orientation confused date place", a: "“Monday.” It is Saturday." },
          { q: "Does anything hurt?", syn: "headache pain neck wound", a: "“The neck. Four.”" },
          { q: "What do you remember?", syn: "memory evening operation", a: "“A lot of light.” He thinks. “Grace.”" },
          { q: "Mrs. Park, how does he seem to you?", syn: "wife grace himself better", a: "“Slow. But it’s him.”" }
        ],
        ex: [
          { m: "Alertness, in its three parts", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts", f: "14 (E4 V4 M6). Awake on his own, two days off.", abn: true },
          { m: "Each eye outward, and the pupils", syn: "sixth abducens range pupil", f: "The left eye now reaches three quarters. Pupils 3 to 2 mm, brisk.", abn: true },
          { m: "Nystagmus", syn: "gaze beats", f: "To both sides, finer than before.", abn: true },
          { m: "Voice and a glass of water", syn: "swallow dysphagia cough speech", f: "Hoarse. Coughs on 90 mL of water, wet voice after it. He is fed by a tube for two days.", abn: true },
          { m: "Limbs", syn: "heel to shin heel to knee then down the shin leg coordination motor power coordination ataxia", f: "Strength 5 of 5. The left arm and the left leg miss the target.", abn: true },
          { m: "Wound and drain", syn: "incision csf leak evd", f: "Dry. A soft swelling under the skin, the size of a plum, no leak. Clear fluid in the drain, pressure 8 to 13 mmHg." },
          { m: "Pressure, pulse, breathing, oxygen", syn: "vital signs blood pressure heart rate saturation fever temperature", f: "146/78, pulse 82, 18 breaths a minute, 96% on 2 L, 37.2 °C." }
        ] },
      { when: "Day 12 · 09:00", after: "p-outcome", lead: "The day he leaves for rehabilitation.",
        hx: [
          { id: "n5-day12", q: "Is the room still turning?", syn: "spinning dizzy vertigo better", a: "“Only when I’m fast.”" },
          { q: "What can you do alone?", syn: "function walk help eat", a: "“Sit. Eat. Complain.” He looks at the walker. “Not the bathroom.”" },
          { q: "You get dizzy for ten minutes and it goes away. What do you do?", syn: "warning teach back spell 911 return", a: "“911. Not the phone line.” Mrs. Park nods before he has finished." },
          { q: "What do you want to do first at home?", syn: "want goals future", a: "“Taste the soup. Luis is afraid of salt.”" }
        ],
        ex: [
          { m: "Alertness", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts orientation", f: "15. Knows the day, the place and the soup." },
          { m: "Eye movements", syn: "nystagmus gaze sixth", f: "Full. A few beats of nystagmus at far left gaze.", abn: true },
          { m: "Sitting, standing, walking", syn: "gait trunk balance ataxia", f: "Sits alone. Stands with one helper. Walks 20 m with a walker and one helper.", abn: true },
          { m: "Limbs", syn: "heel to shin heel to knee then down the shin leg coordination coordination motor power", f: "Left arm and leg mildly clumsy, full strength.", abn: true },
          { m: "Scales", syn: "nihss sara rankin score", f: "NIH Stroke Scale 2. SARA, a scale of unsteadiness from 0 to 40, 13.5. Modified Rankin 4: cannot walk or look after himself without help.", abn: true },
          { m: "Pressure, pulse, breathing, oxygen", syn: "vital signs blood pressure heart rate saturation", f: "132/78, pulse 74, 16 breaths a minute, 98% on room air." }
        ] },
      { when: "Day 90 · 10:20", after: "p-clinic", lead: "Stroke clinic. He walks in by himself.",
        hx: [
          { id: "n5-day90", q: "What does a day look like?", syn: "work restaurant function kitchen", a: "“I do the soup until eleven. Luis carries the cabbage.” Tired after two." },
          { q: "Are you still dizzy?", syn: "spinning vertigo balance", a: "“When I turn fast. And in the cooler, because it’s dark.”" },
          { q: "Any new spells?", syn: "episode attack tia again", a: "“No. And I would tell you.” Mrs. Park: “I would tell you.”" },
          { q: "Do the calves hurt on the new tablet?", syn: "statin atorvastatin muscle adherence", a: "“No. And she counts them.”" },
          { q: "Are you driving?", syn: "car license", a: "“Not before the test. She has the keys.”" }
        ],
        ex: [
          { m: "Walking", syn: "gait tandem stance romberg balance", f: "Alone, slightly wide, turns in four steps. Heel to toe: three steps, then a hand on the wall.", abn: true },
          { m: "Eyes", syn: "nystagmus skew head impulse", f: "Full. Two or three beats at far left gaze. No skew. Head impulse normal." },
          { m: "Alertness", syn: "gcs glasgow coma scale level of consciousness awake mental status say his name score the three parts orientation", f: "15 (E4 V5 M6). Alert, speech clear." },
          { m: "Limbs", syn: "heel to shin heel to knee then down the shin leg coordination coordination heel shin finger nose", f: "Finger to nose exact. The left heel wavers a little.", abn: true },
          { m: "Scales", syn: "nihss sara rankin score", f: "NIH Stroke Scale 1, for the left heel. On the evening when he could not sit it was 0. SARA 3.5 of 40. Modified Rankin 2." },
          { m: "Pressure, pulse, weight", syn: "vital signs blood pressure heart rate", f: "126/76, pulse 70 and regular, 75 kg." }
        ] }
    ]
  },

  /* ------------------------------------------------------------------ drugs somebody may stop: first those that harm here, then those that must go on */
  stops: [
    { id: "st-mecl", med: "Meclizine 25 mg, every 8 hours as needed", syn: "antivert antihistamine dizziness vestibular suppressant", phase: 1, until: 3, good: true, text: "Right. One tablet made him sleepy for two hours and did nothing for the spinning. As long as the cause is open, you want to be able to say that sleepiness is not the drug." },
    { id: "st-diaz", med: "Diazepam 5 mg IV, ordered at 18:15 to help him walk", syn: "valium benzodiazepine sedative", phase: 1, until: 3, good: true, text: "Right, and before it was given. It would not teach him where the middle is. It would only make him fall more quietly." },
    { id: "st-amlo", med: "Amlodipine 10 mg every morning", syn: "norvasc blood pressure home medicine", phase: 1, good: true, text: "Right, tomorrow’s tablet is held. While nobody knows why he cannot sit, a lower pressure could mean less blood exactly where it is short. It comes back later." },
    { id: "st-rosu", med: "Rosuvastatin 10 mg at night", syn: "crestor statin cholesterol home medicine", phase: 1, good: false, text: "Not before you have asked him whether he takes it." },
    { id: "st-ondan", med: "Ondansetron 4 mg as needed", syn: "zofran antiemetic nausea vomiting", phase: 1, good: false, text: "Keep it. It stops the vomiting without making him sleepy, and his QTc is 432 ms." },
    { id: "st-ator", med: "Atorvastatin 80 mg at night", syn: "lipitor statin cholesterol", phase: 3, good: false, text: "Keep it. He has already stopped one statin on his own, and without it his LDL is 131 mg/dL. The muscle enzyme is normal." },
    { id: "st-nacl", med: "Sodium chloride 0.9% 75 mL/h IV", syn: "saline iv fluids infusion", phase: 3, good: false, text: "Keep it while he eats half a bowl of soup a day. It is also the right bag: water without salt goes into swollen tissue." },
    { id: "st-apap", med: "Acetaminophen 650 mg as needed", syn: "tylenol paracetamol painkiller", phase: 3, good: false, text: "Keep it. It helps the headache and does not make him sleepy." },
    { id: "st-asa0", med: "Aspirin 81 mg once a day", syn: "antiplatelet asa", phase: 3, until: 4, good: false, text: "Not today. It lowers the chance of the next clot, and nobody is planning an operation. Ask again on the day the swelling grows." },
    { id: "st-asa", med: "Aspirin 81 mg once a day", syn: "antiplatelet", phase: 4, good: true, text: "Right, from this morning. He may need an operation today. The last tablet was yesterday at nine." },
    { id: "st-prop", med: "Propofol 10 to 40 mcg/kg/min IV", syn: "diprivan sedation", phase: 5, after: "n5-consent", good: true, text: "Right, every morning: off, look at him, on again only if the tube needs it. The team ended it on Day 4 at 07:30, and the tube came out three hours later." },
    { id: "st-hts", med: "Sodium chloride 3% IV", syn: "hypertonic saline", phase: 5, after: "n5-consent", good: true, text: "Right, but in steps. The team ended it on Day 4 at 18:00 and let the sodium fall by no more than 4 mmol/L a day, so that the swelling would not come back." },
    { id: "st-hep", med: "Heparin 5,000 units under the skin every 8 hours", syn: "dvt prophylaxis clot", phase: 5, after: "n5-consent", good: false, text: "Keep it. He lies in bed after a long operation. It began 31 hours after closure, with the surgeon’s agreement, and paused once, when the drain came out." }
  ]
});
})();
