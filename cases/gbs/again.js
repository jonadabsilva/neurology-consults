/* What he says and shows when somebody asks and examines again, hour by hour, and the drugs that can be stopped.
   A block opens with the step of the path named in "after", in free play with "Time passes". Every value stands in dossiers/gbs.facts.md
   (sections 4 to 6 and 12), the notes, the flowsheets or the MAR. */
CASEPACK({ id: "gbs",
  recorded: "As recorded at the first visit, Day 0, between 13:40 and 14:25. What he says and shows later stands above, hour by hour.",
  now: {
    /* ------------------------------------------------ still in the emergency department */
    2: [
      { when: "Day 0 · 16:45", after: "p-dispo", lead: "The therapist has just measured again, same position, same hands on his lips. Naomi has not left.",
        hx: [
          { q: "How is your breathing compared with two hours ago?", syn: "breath now worse short dyspnea since", a: "“The same.” He waits. “No. I stop more often.” Naomi: “He has not finished a sentence since the needle.”", ev: ["h_dyspnea"] },
          { q: "Are the legs and arms weaker than at noon?", syn: "worse progression progressing move moving strength weakness since arrival", a: "“The legs cannot get much worse.” He breathes. “The phone is heavy. I hold it with both hands.”", ev: ["h_arm_sx"] },
          { q: "Can you swallow your own saliva?", syn: "drool choke cough water throat", a: "“If I do it slowly.” His voice sounds wet, and he clears it twice.", ev: ["h_bulbar_symptoms"] },
          { q: "Did you pass urine again?", syn: "bladder pee void", a: "“Not since half past twelve. I do not feel that I need to.”" },
          { q: "Any headache since the needle?", syn: "lumbar puncture tap side effect back pain", a: "“No. The back is the old pain.”" },
          { q: "They offer you a quiet bed upstairs without monitors. What do you think?", syn: "observation floor afraid worried scared", a: "“I would like to sleep.” He looks at Naomi. “I am afraid to sleep.”" }
        ],
        ex: [
          { m: "Vital capacity, lying at 45 degrees, lips held", syn: "fvc spirometry breathing test repeat", f: "2.3 L, 32 mL/kg, 46% of what is expected. It was 2.5 L at 14:00.", abn: true, why: "Two numbers make a slope: 8% lost in less than three hours, with a saturation that has not moved." },
          { m: "Pull and push against the closed valve", syn: "mip nif mep inspiratory expiratory pressure", f: "44 cm H₂O in (48 at 14:00), 56 out (62).", abn: true },
          { m: "Count aloud on one breath", syn: "single breath count", f: "18, after 19. A healthy adult reaches 25 or more.", abn: true, ev: ["e_sbc_le19"] },
          { m: "Oxygen saturation and breathing rate", syn: "sat pulse oximeter respirations respiratory rate", f: "98% on room air, 24 a minute, shallow.", ev: ["e_shallow_breathing"] },
          { m: "Neck flexion", syn: "lift the head chin to chest", f: "4 of 5, as before. The head comes off the pillow for ten seconds.", abn: true, ev: ["e_neck_flex_weak"] },
          { m: "Strength, six movements on each side", syn: "motor power arms legs sum score mrc", f: "40 of 60, as at 13:40.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"], why: "The limbs have not changed in three hours. The breath has. If you had only checked his arms and legs you would have written: stable." },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "None in the legs, also when he pulls on his hands.", abn: true, ev: ["e_ankle_areflexia"] },
          { m: "Bladder: feel and percuss above the pubic bone", syn: "percuss palpate urine retention suprapubic", f: "Nothing to feel, and no urge. Four hours since he last went.", why: "A bladder that sends no signal is felt only when it is very full. A scan gives you the number." }
        ] }
    ],

    /* ------------------------------------------------ the first week in intensive care */
    3: [
      { when: "Day 0 · 17:40", lead: "Neuro ICU, bed 6. He came up at 17:30, awake, propped at 45 degrees. The monitor is on, and a nurse sits where she can see him.",
        hx: [
          { q: "How is your breathing now?", syn: "breath short dyspnea worse", a: "“Five words.” He stops. “Then I need the next one.”", ev: ["h_dyspnea"] },
          { q: "Can you still swallow your saliva?", syn: "drool choke throat secretions", a: "“Slowly.” The voice is wet.", ev: ["h_bulbar_symptoms"] },
          { q: "Do you need to pass urine?", syn: "bladder pee void", a: "“I do not feel it. Give me the bottle, I will try.”" },
          { q: "What would make this night easier for you?", syn: "want need fear afraid scared worried", a: "“Somebody who sits where I can see them.”" },
          { q: "Naomi, what do you need to know?", syn: "wife family questions home daughter emi", a: "“Whether I can go home to Emi for an hour. Or whether I will be sorry.”" }
        ],
        ex: [
          { m: "Pulse, pressure, breathing rate, saturation", syn: "vital signs respiratory rate respirations oxygen", f: "118 a minute, 160/92, 24 breaths, 98% on room air." },
          { m: "Vital capacity", syn: "fvc nif mip breathing test spirometry count", f: "2.3 L at 16:45, in the emergency department. The next one is due at 20:00.", abn: true },
          { m: "Chest", syn: "lungs breath sounds auscultation cough", f: "Clear and quiet at both bases. The cough is a throat clearing.", abn: true, ev: ["e_weak_cough"] },
          { m: "Face, neck and throat", syn: "facial strength eye closure neck flexion voice palate", f: "Face 4, neck flexion 4. Nasal, wet voice.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak", "e_bulbar_weak"] },
          { m: "Strength, scored together with the neurology resident", syn: "motor power arms legs sum score mrc", f: "40 of 60, the same on both sides.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"] },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "None in the legs.", abn: true, ev: ["e_ankle_areflexia"] },
          { m: "Pin up the trunk, squeeze of the anal sphincter", syn: "sensory level saddle perianal rectal tone cord", f: "Sharp at every step, no line. Strong squeeze.", ev: ["e_no_sens_level", "e_sphincter_normal"] }
        ] },

      { when: "Day 0 · 21:00", after: "p-board", lead: "Friday night. The first bag of immunoglobulin is running, the arterial line has been in his left wrist since 19:10. Grace is his nurse until the morning.",
        hx: [
          { q: "How is your breathing compared with this afternoon?", syn: "breath short dyspnea worse now", a: "“Shorter.” Two breaths. “I do not want to lie back.”", ev: ["h_orthopnea"] },
          { q: "Any chill, itching or headache since the drip started?", syn: "reaction side effect rash fever infusion", a: "“No.” Grace: “36.9, no rash. I look every fifteen minutes.”" },
          { q: "Do you have to pass urine?", syn: "bladder pee void", a: "“No.” Grace: “150 at ten to six, with a lot of pushing. Nothing since. I scan him at ten.”" },
          { q: "How is the pain?", syn: "hurt ache back calves", a: "“Five.” The back and both calves. The acetaminophen went in at 20:30." },
          { q: "What are you afraid of tonight?", syn: "fear scared worried anxious sleep", a: "“If I sleep.” He looks at the monitor. “Who counts?” Grace: “I do. At midnight, at four and at six.”" }
        ],
        ex: [
          { m: "Vital capacity, pressures and count at 20:00", syn: "fvc nif mip mep breathing test spirometry", f: "2.1 L, 29 mL/kg. 40 in, 52 out. He counts to 17. pCO₂ 36.", abn: true, why: "Down 16% in six hours, and the saturation is 98%." },
          { m: "Pulse and pressure", syn: "vital signs blood pressure heart rate autonomic arterial line", f: "116 a minute, 158/92. It jumped to 172/102 at 19:20 when he was turned, and came back by itself.", abn: true },
          { m: "Strength, six movements on each side", syn: "motor power arms legs sum score mrc", f: "36 of 60. The hips have gone from 3 to 2.", abn: true, ev: ["e_hip_flex_weak", "e_arm_involved"] },
          { m: "Face, neck and throat", syn: "facial strength eye closure neck flexion saliva", f: "Face 4, neck flexion 4. He swallows his saliva when he is reminded.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak"] },
          { m: "Eyes: do the lids close?", syn: "cornea eye closure ointment lagophthalmos", f: "A gap of 2 mm on both sides when he shuts them gently. The cornea is clear under the ointment.", abn: true },
          { m: "Bladder: feel and percuss above the pubic bone", syn: "percuss palpate urine retention suprapubic", f: "Dull two fingers above the pubic bone. He feels nothing there.", abn: true, why: "A full bladder without an urge. Scan it now, and do not wait for ten o’clock." },
          { m: "Pin up the trunk, squeeze of the anal sphincter", syn: "sensory level saddle perianal rectal tone cord", f: "Sharp at every step, no line. Strong squeeze.", ev: ["e_no_sens_level", "e_sphincter_normal"] },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "None. The trace at the biceps has gone as well.", abn: true, ev: ["e_ankle_areflexia"] }
        ] },

      { when: "Day 1 · 09:10", after: "p-q5", lead: "Saturday, rounds. He has not slept and speaks one or two words at a time. A towel lies under his chin. Naomi is on her way.",
        hx: [
          { q: "How is your breathing?", syn: "breath short dyspnea worse now", a: "“Work.” He breathes twice. “All of it.”", ev: ["h_dyspnea"] },
          { q: "Can you still swallow your saliva?", syn: "drool choke throat secretions", a: "He moves his head: no. Grace: “I have suctioned his mouth every half hour since six.”", ev: ["h_bulbar_symptoms"] },
          { q: "Grace, how was the night?", syn: "nurse numbers slope trend vital capacity overnight", a: "“1.9 at midnight, 1.7 at four, 1.5 at six, 1.3 just now. I called at four. The saturation read 98 every time.”" },
          { q: "Did you sleep?", syn: "night tired rest", a: "“No.” A breath. “I counted beeps.”" },
          { q: "Can you move the legs? And the hands?", syn: "strength weaker worse than yesterday anything", a: "“Legs, no.” A breath. “Hands. A little.”" },
          { q: "If a machine has to breathe for you for a while: is that still all right?", syn: "consent tube ventilator intubation wishes goals", a: "“For a while.” A breath. “Naomi first. And Emi.”" }
        ],
        ex: [
          { m: "Vital capacity", syn: "fvc breathing test spirometry", f: "1.3 L, 18 mL/kg. Half of it has gone in nineteen hours.", abn: true },
          { m: "Pull and push against the closed valve", syn: "mip nif mep inspiratory expiratory pressure", f: "31 cm H₂O in, 37 out.", abn: true },
          { m: "Count aloud on one breath", syn: "single breath count", f: "11.", abn: true, ev: ["e_sbc_le19"] },
          { m: "Watch him breathe, head of the bed lowered to 20 degrees for a moment", syn: "paradoxical breathing accessory muscles belly chest respiratory rate respirations", f: "30 a minute, shallow. The muscles of the neck pull with every breath, and the belly sinks when the chest rises.", abn: true, ev: ["e_paradox_breath"], why: "The diaphragm no longer pulls down. It is being sucked up." },
          { m: "Cough and saliva", syn: "secretions throat clear airway", f: "The cough moves nothing. Saliva stands in both cheeks.", abn: true, ev: ["e_weak_cough"] },
          { m: "Oxygen saturation, and the blood gas of 06:00", syn: "abg pco2 carbon dioxide oximeter", f: "98% on room air. pH 7.40, pCO₂ 40. It was 33 yesterday at two.", abn: true, why: "Forty is a normal number for somebody who breathes 14 times a minute. He breathes 30 times." },
          { m: "Neck flexion", syn: "lift the head chin to chest", f: "3 of 5. The head leaves the pillow and falls back at the touch of a finger.", abn: true, ev: ["e_neck_flex_weak"] },
          { m: "Strength, face and limbs", syn: "motor power arms legs sum score mrc facial", f: "Face 3, shoulders and wrists 3, elbows 4, hips and knees 2, ankles 1. 30 of 60 at six o’clock.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved", "e_face_bilateral"] },
          { m: "Pulse and pressure", syn: "vital signs blood pressure heart rate autonomic", f: "126 a minute, 156/94.", abn: true },
          { m: "Pin up the trunk, squeeze of the anal sphincter, reflexes", syn: "sensory level saddle perianal rectal tone cord knee jerk", f: "Sharp at every step, strong squeeze, no reflexes. Checked at every round since the bladder failed.", ev: ["e_no_sens_level", "e_sphincter_normal", "e_ankle_areflexia"] }
        ] },

      { when: "Day 1 · 12:15", after: "p-tube", lead: "The tube went in at 11:24. He is asleep on propofol, and the rocuronium still holds his muscles. The nurse, the anesthesiologist and Naomi can answer.",
        hx: [
          { q: "How did the tube go in?", syn: "intubation airway complications anesthesiologist", a: "The anesthesiologist: “First pass. Lowest saturation 98. One dip to 92 over 54, one syringe, and back.”" },
          { q: "Naomi, how was the morning?", syn: "wife family emi daughter phone goodbye", a: "“He told Emi that he has to borrow a machine to breathe. She asked whether he has to give it back.”" },
          { q: "When will he wake up?", syn: "sedation propofol awake sleep", a: "His nurse: “I turn the propofol off at six. He is not confused, he is weak. He should know where he is.”" },
          { q: "How will he call you tonight?", syn: "communication talk speak yes no bell", a: "His nurse: “A pad beside his right cheek. He turns his head by a finger and it rings. Eyes up is yes, eyes down is no.”" }
        ],
        ex: [
          { m: "Tube and chest", syn: "lungs breath sounds film x-ray position", f: "Size 8.0, 23 cm at the teeth. Air on both sides, less at the left base. Film: tip 4 cm above the carina, a small collapse at the left base." },
          { m: "Ventilator and blood gas", syn: "settings abg pco2 oxygen", f: "500 mL, 14 times a minute, oxygen 40%. At 12:15 pH 7.41, pCO₂ 39." },
          { m: "Pupils", syn: "eyes light reaction cranial nerves", f: "3 mm, equal, brisk.", ev: ["e_pupils_normal"], why: "Rocuronium stops the muscles that you move on purpose. It does not reach the pupil." },
          { m: "Movement and reflexes", syn: "strength motor power limbs response", f: "Nothing moves. Rocuronium went in at 11:22.", abn: true, why: "This is the drug and not the illness. Write the hour of the last dose beside every examination of a paralyzed patient." },
          { m: "Pulse and pressure", syn: "vital signs blood pressure heart rate", f: "98 a minute, 122/70, after one dip to 92/54 at 11:26." },
          { m: "Eyes and skin", syn: "cornea lids tape heels pressure", f: "The lids stay open by 2 to 3 mm: ointment, then tape. Heels and tailbone intact." }
        ] },

      { when: "Day 2 · 16:30", after: "p-storm", lead: "Sunday, the day of the bicycle. He has been awake since yesterday evening. At 14:20 his heart stopped for six seconds while he was being suctioned. Pads are on his chest. He answers with his eyes: up means yes.",
        hx: [
          { q: "Do you know what happened this afternoon?", syn: "pause heart stopped scared afraid", a: "Eyes up. He was awake for all of it. He had spelled WHAT WAS THAT, and at half past three the cardiologist told him." },
          { q: "Can you move anything?", syn: "strength worse than yesterday weaker arms legs hands", a: "Eyes up, then he looks at his right hand. The wrist turns over on the sheet. For the legs: eyes down." },
          { q: "Are you in pain?", syn: "hurt burning ache calves", a: "Eyes up. Naomi goes through the list: back, no. Heels, no. Calves, yes. Worst at three in the morning." },
          { q: "Naomi, how is he since the tube?", syn: "wife family coping communication", a: "“Yesterday he spelled COLD. His arm had been outside the blanket for three hours, and four of us were in the room.”" },
          { q: "Did you sleep?", syn: "night tired alarms rest", a: "Eyes down. Then he looks at the pump that beeps." }
        ],
        ex: [
          { m: "Pulse and pressure", syn: "vital signs blood pressure heart rate autonomic swing monitor", f: "108 a minute, 138/80. At 14:20 within one minute: 190/110 and 136, no beat for six seconds, then 84/50 and 62.", abn: true },
          { m: "Suction again, the new way", syn: "secretions airway cough vagal trigger", f: "Oxygen 100% first, one pass, eight seconds. The pulse falls from 110 to 98 and comes back." },
          { m: "Wakefulness", syn: "mental status consciousness alert orientation", f: "Awake without sedation. He follows every request he has the strength for.", ev: ["e_ms_normal"] },
          { m: "Eyes and pupils", syn: "eye movements cranial nerves gaze", f: "Full movements, pupils 3 mm and brisk. This is how he talks.", ev: ["e_eom_full", "e_pupils_normal"] },
          { m: "Arms and legs", syn: "strength motor power sum score mrc", f: "Shoulders, elbows and wrists 2, hips and knees 1, ankles a flicker.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"] },
          { m: "Face and neck", syn: "neck flexion smile eye closure", f: "Face 3, neck 2. The lids do not meet.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak"] },
          { m: "Reflexes, pin up the trunk", syn: "sensory level knee ankle jerk cord", f: "No reflexes. The pin is felt everywhere on the trunk.", abn: true, ev: ["e_ankle_areflexia", "e_no_sens_level"] },
          { m: "Belly and bladder", syn: "abdomen bowel sounds urine catheter", f: "Soft, few bowel sounds, no stool since Wednesday. The catheter drains.", abn: true }
        ] },

      { when: "Day 3 · 10:00", after: "p-wire", lead: "Monday, fifth day of the weakness. He is awake, hears everything and answers with his eyes: up means yes. Longer answers take the letter board. The nerve laboratory is setting up beside the bed.",
        hx: [
          { q: "Are you in pain?", syn: "hurt burning ache", a: "Eyes up. Six on the scale from zero to ten. The calves burn.", ev: ["h_pain_onset"] },
          { q: "Can you move anything? Is it worse than yesterday?", syn: "strength weaker better progression arms legs hands move moving", a: "He looks at his hand, and the fingers bend. Then eyes down for the legs. Worse than yesterday: he waits, then eyes up." },
          { q: "Did you sleep?", syn: "night tired rest", a: "Eyes down. Naomi: “A little toward morning. The alarm of the pump wakes him.”" },
          { q: "Do you know where you are, and what is wrong with you?", syn: "orientation confused understand diagnosis", a: "Eyes up to “intensive care”, “tube” and “nerves”. Eyes down to “stroke”. He is clear.", ev: ["e_ms_normal"] },
          { q: "What do you need right now?", syn: "want help", a: "He looks past you, up and to the side. Naomi: “The clock. It hangs behind his head. He wants to know what time it is.”" },
          { q: "Naomi, how is he since the tube?", syn: "wife family coping communication", a: "“He is all there. People talk to me instead of him. I say: ask him.”" }
        ],
        ex: [
          { m: "Wakefulness and answers", syn: "mental status consciousness alert", f: "Awake without sedation. Follows every request that he has the strength for. A motionless man, not an unconscious one.", ev: ["e_ms_normal"] },
          { m: "Eyes and pupils", syn: "eye movements cranial nerves gaze", f: "Full movements, pupils 3 mm and brisk. This is how he talks.", ev: ["e_eom_full", "e_pupils_normal"] },
          { m: "Cornea, with a drop of fluorescein and a blue light", syn: "corneal eye surface dry spots ulcer lids", f: "A few dry spots on the lower third of both, no ulcer. The lids stay 2 to 3 mm open.", abn: true, why: "The cornea dries in hours. He cannot say that it hurts, and without his eyes he cannot speak." },
          { m: "Strength, best muscle to worst", syn: "motor power arms legs sum score mrc", f: "Shoulders, elbows and wrists 2, hips and knees 1, ankles 0. Sum score 16 of 60. On arrival it was 40.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"] },
          { m: "Face and neck", syn: "neck flexion smile eye closure facial", f: "Neck 2, face 3.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak"] },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "None.", abn: true, ev: ["e_ankle_areflexia"] },
          { m: "Feeling", syn: "sensory pinprick vibration level", f: "Pin felt everywhere on the trunk, no level. Vibration lost to the knees.", abn: true, ev: ["e_no_sens_level", "e_vibration_loss"] },
          { m: "Pulse and pressure while he is turned", syn: "autonomic blood pressure heart rate monitor vital signs", f: "112 a minute, 148/84, and it stays there: he was told first, and turned slowly. The pads stay on the chest since the pause.", abn: true },
          { m: "Belly and bladder", syn: "abdomen bowel sounds urine catheter", f: "Soft, few bowel sounds, no stool since Wednesday. The catheter drains.", abn: true },
          { m: "Skin, heels and calves", syn: "pressure sore clot leg swelling", f: "Skin intact. Both heels lie on the mattress, and he cannot move them. Calves tender to touch, soft, equal in girth.", abn: true }
        ] },

      { when: "Day 5 · 09:30", after: "p-days", lead: "Wednesday. The last of the five doses ended yesterday at 23:20. A sign hangs over the bed: “Kenji hears everything. Say what you are about to do.”",
        hx: [
          { q: "Is anything stronger or weaker than on Monday?", syn: "better worse improving progression move", a: "Stronger: eyes down. Weaker: he looks at his right wrist, then up." },
          { q: "How is the pain?", syn: "hurt burning heels calves", a: "Six on the scale. Calves and heels burn, and the worst time is between three and five in the morning." },
          { q: "What do people do that you do not like?", syn: "need want complain touch", a: "TELL ME BEFORE. He spelled it last night. People had touched him without a word." },
          { q: "Do you have bad dreams?", syn: "nightmares sleep delirium hallucinations", a: "Eyes up. The night before last he spelled FREEZER DOOR: he was in the walk-in freezer at work, and it would not open. He knew that it was a dream." },
          { q: "Naomi, what would you like to ask?", syn: "wife family questions prognosis worse", a: "“He got all five bags, and he moves less than on Friday. Is it not working?”" }
        ],
        ex: [
          { m: "Strength", syn: "motor power arms legs sum score mrc", f: "Shoulders and elbows 2, wrists and hips 1, knees and ankles 0. Sum score 12 of 60. It was 16 on Monday.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"] },
          { m: "Vital capacity, one breath off the ventilator", syn: "fvc breathing test spirometry", f: "0.4 L, 6 mL/kg.", abn: true },
          { m: "Face, neck and eyes", syn: "facial neck flexion eye movements pupils cranial nerves", f: "Face 3, neck 2. Eye movements and pupils normal, as on every day.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak", "e_eom_full", "e_pupils_normal"] },
          { m: "Cornea", syn: "corneal eye surface dry", f: "The dry spots of Monday are smaller. No ulcer." },
          { m: "Reflexes and feeling", syn: "knee jerk sensory level pinprick", f: "No reflexes. Pin felt everywhere on the trunk, no level.", abn: true, ev: ["e_ankle_areflexia", "e_no_sens_level"] },
          { m: "Pulse and pressure", syn: "vital signs autonomic blood pressure heart rate", f: "112 a minute, 138/82. No pause since Sunday. Yesterday a turn with a full belly took him to 88/52 for some minutes.", abn: true },
          { m: "Belly", syn: "abdomen bowel sounds ileus stool", f: "Softer than yesterday, some bowel sounds. One small stool last evening, and the feeds run again." },
          { m: "Skin, heels and calves", syn: "pressure sore clot leg swelling", f: "The left heel is red over 2 cm and turns white under the finger. Both heels have hung free since Monday night, when he spelled HEEL. Calves soft, equal.", abn: true }
        ] }
    ],

    /* ------------------------------------------------ week two, and the way back */
    4: [
      { when: "Day 10 · 10:00", lead: "Monday, day 12 of the weakness, tenth day on the ventilator. On Saturday he had a fever from a pneumonia in the right lower lobe. The culture came back this morning.",
        hx: [
          { q: "Is anything stronger than last week?", syn: "better improving weakness move strength worse", a: "Eyes down. Then he spells SAME." },
          { q: "Naomi, what would you like to ask?", syn: "wife family second course treatment questions", a: "“I read about a second course of the antibodies. Ten days, and nothing has moved. Would you give it to your own husband?”" },
          { q: "What worries you most?", syn: "afraid scared depressed mood sad", a: "FOREVER, and he raises his eyebrows as far as they go. Naomi: “He asks that every night.”" },
          { q: "How is the pain?", syn: "hurt burning heels calves", a: "Eyes up, and five on the scale from zero to ten. It was six before the gabapentin went up." },
          { q: "Would you agree to a small opening in the neck instead of the tube in your mouth?", syn: "tracheostomy trach consent", a: "He looks at Naomi, then up. TALK AFTER? A speaking valve is possible once he breathes for a part of the day on his own." },
          { q: "What would you like to do today?", syn: "want need bored bike emi daughter", a: "He looks at the photograph of a small bicycle on the wall. The training wheels are on it." }
        ],
        ex: [
          { m: "Strength", syn: "motor power arms legs sum score mrc", f: "Shoulders and elbows 2, wrists and hips 1, knees and ankles 0. Sum score 12 of 60, as on Day 5 and Day 7.", abn: true, ev: ["e_hip_flex_weak", "e_ankle_df_worst", "e_arm_involved"] },
          { m: "Face, neck and throat", syn: "facial eye closure neck flexion", f: "Face 3, neck 2. The lids still do not meet.", abn: true, ev: ["e_face_bilateral", "e_neck_flex_weak"] },
          { m: "Eyes, pupils and cornea", syn: "eye movements gaze corneal cranial nerves", f: "Full movements, pupils brisk. The cornea is clear again.", ev: ["e_eom_full", "e_pupils_normal"] },
          { m: "Vital capacity, one breath off the ventilator", syn: "fvc breathing test spirometry", f: "0.5 L. It was 0.4 on Day 5.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "None.", abn: true, ev: ["e_ankle_areflexia"] },
          { m: "Feeling, trunk level, sphincter", syn: "sensory pinprick vibration saddle perianal", f: "Pin felt everywhere on the trunk, no level. Vibration lost to the knees. Normal squeeze.", abn: true, ev: ["e_no_sens_level", "e_sphincter_normal"] },
          { m: "Chest and temperature", syn: "lungs fever pneumonia sputum secretions", f: "37.6 °C, after 38.6 on Saturday. Coarse sounds at the right base, less sputum than on Saturday, oxygen down from 40 to 35%.", abn: true },
          { m: "Pulse and pressure", syn: "autonomic vital signs blood pressure heart rate", f: "104 a minute, 134/80. The last swing was on Day 6." },
          { m: "Joints, skin and calves", syn: "contracture pressure sore clot heels", f: "Ankles held at 90 degrees by splints. The heel has healed. Calves soft and equal." }
        ] },

      { when: "Day 40 · 10:00", after: "p-vent", lead: "Neurology floor. He sits in a wheelchair and talks. The tube has been out of his neck for two days. After lunch he goes to rehabilitation.",
        hx: [
          { q: "What do you remember of the weeks on the machine?", syn: "ventilator icu tube memory", a: "“I heard everything. They talked about their weekend over my chest. The worst was not the tube. The worst was three in the morning, when the machine beeps and nobody says why.”" },
          { q: "What helped?", syn: "good nurse grace", a: "“Grace, on nights. She said: Kenji, I am going to turn you now. And then she turned me.”" },
          { q: "What did you say first, with the speaking valve?", syn: "first words voice talk", a: "“Did she ride it? Naomi said no. She is waiting for me.”" },
          { q: "What can you do now that you could not do last week?", syn: "better improving strength progress eat stand", a: "“Hold my own spoon. Stand between the bars. Twenty seconds. I count them, I have practice.”" },
          { q: "What is hardest now?", syn: "tired fatigue pain worry mood sleep", a: "“By eleven I am done for the day. The feet burn, three of ten. And some nights I am in that freezer again.”" }
        ],
        ex: [
          { m: "Strength", syn: "motor power arms legs sum score mrc", f: "Arms 4, hips and knees 3, ankles 2. 40 of 60: the number of the first afternoon, on the way up.", abn: true },
          { m: "Face, voice and swallowing", syn: "facial throat speech eat dysphagia", f: "Face 4, voice clear. He eats normal food." },
          { m: "Vital capacity", syn: "fvc breathing test spirometry", f: "2.6 L, 36 mL/kg. On the first afternoon it was 2.5.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "A trace at the biceps, none in the legs.", abn: true },
          { m: "Get up and stand", syn: "walk gait transfer chair balance", f: "From bed to wheelchair with one person. He stands between the bars for 20 seconds.", abn: true },
          { m: "Blood pressure lying and sitting", syn: "orthostatic pulse vital signs autonomic", f: "122/74, then 116/72. Pulse 88." },
          { m: "Neck, bladder, weight", syn: "tracheostomy scar catheter urine thin wasting", f: "The opening is closed under a small dressing. He passes urine without a catheter since Day 24. 63.8 kg, 72 on arrival.", abn: true }
        ] },

      { when: "Day 120 · 10:00", after: "p-year", lead: "Neurology clinic, four months. Home since Day 75. He walks in with a cane, and Naomi carries the bag.",
        hx: [
          { q: "What troubles you most?", syn: "tired fatigue weakness complaint", a: "“Not the legs. By two in the afternoon I am a phone at five percent.”" },
          { q: "Have you been back to the restaurant?", syn: "work job kitchen", a: "“I have walked past it. I am afraid that I drop something in front of the others.”" },
          { q: "How do you sleep?", syn: "dreams nightmares night", a: "“Better. Once a week I am in the freezer, and the door will not open.”" },
          { q: "Any pain?", syn: "hurt burning feet", a: "“The feet at night. Two of ten.”" },
          { q: "Has anything become weaker again since you came home?", syn: "relapse setback worse again fluctuation", a: "“No. Every week a little more.”" },
          { q: "And the bicycle?", syn: "bike emi daughter training wheels", a: "“In the yard. The wheels are still on. She says she can wait.”" }
        ],
        ex: [
          { m: "Strength", syn: "motor power arms legs sum score mrc", f: "Face, neck and arms normal. Hips, knees and ankles 4. 54 of 60.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "Biceps 1+, knees a trace, ankles absent.", abn: true },
          { m: "Chair, walk, run", syn: "gait stand walking stairs", f: "He rises with his arms crossed. Ten meters in 9 seconds without the cane. He cannot run.", abn: true },
          { m: "Blood pressure lying and standing", syn: "orthostatic pulse vital signs autonomic", f: "124/76, then 120/78. Pulse 78." },
          { m: "Vital capacity", syn: "fvc breathing test spirometry", f: "4.1 L." }
        ] },

      { when: "Month 12", after: "p-clinic", lead: "One year. He walks in without a cane, between two shifts.",
        hx: [
          { q: "What can you do now?", syn: "work job strength better", a: "“Full shifts, four days a week. After eight hours the legs are heavy.”" },
          { q: "Do you run?", syn: "bike emi daughter bicycle training wheels", a: "“To the second lamp post. She rides past me and waits there. The wheels came off in March.”" },
          { q: "How do you sleep? Any pain?", syn: "dreams pain tired night", a: "“I sleep through. No pills since month six.”" },
          { q: "Would you do anything differently?", syn: "chicken food regret advice", a: "“I use a thermometer now.”" }
        ],
        ex: [
          { m: "Strength", syn: "motor power arms legs sum score mrc", f: "58 of 60. Only the ankles are still at 4.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk dtr", f: "Back at the biceps and the knees, still absent at the ankles.", abn: true, why: "They may never come back, and he does not need them." },
          { m: "Vital capacity", syn: "fvc breathing test spirometry", f: "4.7 L." },
          { m: "Walk, run, stand on the heels", syn: "gait stand walking", f: "Walks and runs. On his heels he manages three steps.", abn: true }
        ] }
    ]
  },

  /* good: true = it had to stop. false = stopping it is a mistake, it goes on */
  stops: [
    { id: "st-loraz", med: "Lorazepam 1 mg by mouth, ordered for anxiety", syn: "ativan benzodiazepine sedative", phase: 1, until: 2, good: true, text: "Right, and before the first tablet. He is anxious because he cannot breathe deeply, and a sedative takes away part of what is left." },
    { id: "st-cyclo", med: "Cyclobenzaprine 5 mg at bedtime", syn: "flexeril muscle relaxant", phase: 1, until: 2, good: true, text: "Right. It makes him sleepy, speeds the pulse and holds back urine, and it did nothing for his back." },
    { id: "st-napro", med: "Naproxen 500 mg twice a day", syn: "nsaid aleve", phase: 1, until: 2, good: true, text: "Reasonable. It did not help, and his kidneys will need to be in order for whatever comes next." },
    { id: "st-mivf", med: "Lactated Ringer’s 75 mL/h", syn: "iv fluid fluids maintenance drip", phase: 2, until: "p-storm", good: false, text: "Not yet. He takes nothing by mouth since 14:20, and his vessels cannot make up for missing volume." },
    { id: "st-ivig", med: "Immunoglobulin, the running course", syn: "ivig immune globulin infusion", phase: 3, after: "p-board", until: "p-days", good: false, text: "Do not. That he gets weaker on it is no reason: it needs weeks to show. Stop it for wheeze, hives, a falling pressure or a clot. He has none of these." },
    { id: "st-prop", med: "Propofol", syn: "sedation sedative", phase: 3, after: "p-tube", until: "p-storm", good: true, text: "Right, as soon as the rocuronium has worn off and he is calm. The nurse turns it off at 18:00. After that he needs somebody who talks to him more than he needs sleep." },
    { id: "st-enox", med: "Enoxaparin 40 mg once a day", syn: "lovenox heparin prophylaxis clot", phase: 3, after: "p-board", until: "p-year", good: false, text: "Better not. He cannot move his legs. It only makes room for a needle: the puncture waits until 12 hours after a dose, and the next dose waits for some hours after the puncture." },
    { id: "st-gaba", med: "Gabapentin by tube", syn: "neurontin nerve pain", phase: 3, after: "p-storm", until: "p-vent", good: false, text: "Not now. The burning in his calves and heels is nerve pain, and this is the drug that was tested against it in this illness. Because of the tube its sleepiness does no harm." },
    { id: "st-famo", med: "Famotidine twice a day", syn: "pepcid stomach ulcer prophylaxis", phase: 3, after: "p-storm", until: "p-vent", good: false, text: "It stays as long as the ventilator does, and it ends with it. Write that into the order, or he will still be taking it in a year." },
    { id: "st-cefep", med: "Cefepime 2 g every 8 hours", syn: "antibiotic", phase: 4, until: "p-results", good: true, text: "Right. The culture of this morning shows a methicillin-sensitive Staphylococcus: cefazolin instead, seven days of antibiotic in all." }
  ]
});
