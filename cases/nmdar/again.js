/* Asked and examined again at later hours, and the drugs that can be stopped. Every value is in the notes, the flowsheets, the medication list or dossiers/nmdar.facts.md, section 15.
   Before phase 5 no text here uses a word from the spoilers list. A block knows only its own hour. */
CASEPACK({ id: "nmdar",
  now: {
    /* ---------------------------------------------------------------- neurology floor */
    2: [
      { when: "Day 0 · 14:00", after: "p-mri", lead: "Neurology floor, room 12, back from the scanner. Her mother sits beside her. A thin line under her nose measures the carbon dioxide in each breath.",
        hx: [
          { q: "Aaliyah, can you hear me?", syn: "name awake answer talk speak", a: "She hums. Her eyes come to you two seconds late, and go back to her mother." },
          { q: "How is she compared with this morning?", syn: "how is she today doing worse better change since course now breathing breath", a: "Denise: “She talked to me for ten minutes before noon. I keep waiting for it to come back.” Her nurse: “Not one word since we got her. And she stops breathing for up to nine seconds.”" },
          { q: "How did she manage in the scanner?", syn: "mri scan sedation still movement", a: "The technologist: “No sedation. Her mother stood at the end of the table, held her foot and hummed. We had to repeat one sequence because of the mouth.”" },
          { q: "Has she had another seizure?", syn: "convulsion jerk spell since", a: "Her nurse: “None that I have seen. But the mouth and the fingers never stop, so I would not bet on it.”" },
          { q: "Denise, what happened to your cousin Dot?", syn: "headache cousin fear needle spinal tap", a: "“They stuck her four times. Then her head hurt whenever she sat up, and she lay in the dark for a week. She called them twice, and nobody called her back.”" },
          { q: "Denise, may we talk about the needle once more?", syn: "spinal tap lumbar puncture consent mother", a: "“You said that you would come back after the scan, and here you are. Tell me about the headache first.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure saturation", f: "37.8 °C, heart rate 96, 132/80, 15 breaths a minute, 97% on room air." },
          { m: "Her breathing for two minutes, hands off", syn: "apnea pause capnography carbon dioxide respiration count", f: "Longest pause 9 seconds. Carbon dioxide at the end of a breath: 42 mmHg.", abn: true, ev: ["x_apnea_watch"], why: "The first carbon dioxide value of the day. Alone it is normal. It becomes useful with the next one beside it." },
          { m: "Wakefulness", syn: "neuro neurological gcs glasgow coma scale consciousness alert", f: "Eyes open (4), hums without words (2), reaches for the hand that hurts her (5): 11 of 15. At 11:00 it was 12.", abn: true, ev: ["x_unresp"] },
          { m: "Attention: squeeze at each letter A", syn: "months backward command follow concentration", f: "No squeeze in ten letters.", abn: true, ev: ["x_attention"] },
          { m: "Lift one arm, let go", syn: "catatonia score waxy bush francis posture", f: "It stays up. Bush-Francis 17: 19 this morning, 7 in the ten minutes after lorazepam.", abn: true, ev: ["x_catatonia"] },
          { m: "Mouth and hands", syn: "chewing face tongue fingers movement dyskinesia", f: "Chewing about 40 times a minute, fingers writhing, as this morning.", abn: true, ev: ["x_orofacial"] },
          { m: "Left against right", syn: "strength weakness todd power motor", f: "Both arms stay level. Nothing is left of the seizure that began on the left.", ev: ["x_nofocal"] },
          { m: "Her lower back, before a puncture", syn: "spine lumbar skin back landmarks", f: "Clean skin, straight spine, the gaps between the lumbar vertebrae easy to feel." }
        ] },
      { when: "Day 1 · 01:00", after: "p-eeg", lead: "She sleeps, for the first time in two days. The EEG is running, and her mother is in the chair beside the bed.",
        hx: [
          { q: "Night nurse, how has the night been?", syn: "how is she now doing evening since worse better change", a: "“At eight she gave me back a word or two. Since midnight she sleeps. I count her breathing every hour, and in her sleep the pauses are longer.”" },
          { q: "Has she had a seizure?", syn: "convulsion eeg spell jerk", a: "“None on the video so far. The neurologist looked at the EEG at half past eight. The report comes in the morning.”" },
          { q: "What has she been given tonight?", syn: "medication drug dose lorazepam acyclovir", a: "“Lorazepam 1 mg at half past five and at half past eleven, acyclovir at a quarter to eight. Nothing by mouth.”" },
          { q: "Is her mother still here?", syn: "denise family home", a: "“In the chair. She asked me to wake her if anything changes. I have promised it twice.”" }
        ],
        ex: [
          { m: "Her breathing while she sleeps", syn: "apnea pause capnography carbon dioxide respiration night", f: "Pauses up to 14 seconds, carbon dioxide 47 mmHg, oxygen 94% on room air. At 20:00 it was 11 seconds and 44.", abn: true, ev: ["x_apnea_watch"], why: "Asleep, breathing depends on the automatic drive alone, so it gets worse. Carbon dioxide tells you hours before the finger probe does." },
          { m: "Mouth and fingers while she sleeps", syn: "chewing face tongue movement dyskinesia", f: "A few movements a minute. The fingers are almost still.", abn: true, ev: ["x_orofacial"], why: "Most involuntary movements fade in sleep. That does not make them voluntary." },
          { m: "Wake her gently", syn: "neuro neurological gcs glasgow consciousness arousal name", f: "Her eyes open to her name for a few seconds (3), no word (1), both hands come up to your touch (5): 9 of 15.", abn: true, ev: ["x_unresp"] },
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure", f: "37.6 °C, heart rate 72, 108/64, 12 breaths a minute." },
          { m: "Pupils", syn: "eyes light reflex", f: "3 mm, equal, brisk." },
          { m: "Scalp under the electrodes", syn: "skin eeg head", f: "No redness. Four braids are undone, and the leads are fixed with paste." }
        ] },
      { when: "Day 1 · 16:30", after: "p-dispo", lead: "Her second afternoon on the floor. You have to decide this evening.",
        hx: [
          { q: "Aaliyah, can you squeeze my hand?", syn: "command follow name hear", a: "No squeeze. She hums one note and stops." },
          { q: "How is she compared with yesterday?", syn: "how is she now doing today worse better change since course", a: "Her nurse: “Further away. Yesterday evening she still gave me back a word. Today none. And now she grinds her teeth, you can hear it from the door.”" },
          { q: "How is her breathing today?", syn: "pause apnea carbon dioxide", a: "“Fourteen seconds is my longest. Yesterday afternoon it was nine.”" },
          { q: "Any sign of an infection?", syn: "fever cough culture", a: "“37.8 at most. No cough. Nothing has grown from her blood so far.”" },
          { q: "Denise, does she hope to have children?", syn: "fertility fertile kids child baby babies having", a: "“Two, she says, after a few years on the ward. Think of that before you give her anything.”" },
          { q: "Denise, what would she want?", syn: "wish values consent mother decide", a: "“She would ask what you would do if it were your sister. Then she would look it up.”" },
          { q: "Denise, what do you fear about a treatment?", syn: "worry risk steroid mother", a: "“That you are wrong and it makes her worse. And that you are right and I was too slow with my yes.”" }
        ],
        ex: [
          { m: "Vital signs, twice", syn: "vitals temperature pulse heart rate blood pressure", f: "37.7 °C, heart rate 110, 148/90, 16 breaths a minute, 96% on room air. An hour ago, with nobody touching her: 62 and 98/58.", abn: true, ev: ["x_dysaut"] },
          { m: "Her breathing for two minutes, hands off", syn: "apnea pause capnography carbon dioxide respiration", f: "Longest pause 14 seconds, carbon dioxide 47 mmHg. The limits agreed with intensive care are 20 and 55.", abn: true, ev: ["x_apnea_watch"] },
          { m: "Wakefulness and commands", syn: "neuro neurological gcs glasgow consciousness follow", f: "Eyes open (4), sounds without words (2), reaches for the hand that hurts her (5): 11 of 15. No command followed in six tries, none copied.", abn: true, ev: ["x_unresp", "x_attention"] },
          { m: "Lift one arm, let go", syn: "catatonia score waxy bush francis posture", f: "It stays up. Bush-Francis 18, on lorazepam 2 mg every six hours since noon.", abn: true, ev: ["x_catatonia"] },
          { m: "Mouth and hands", syn: "chewing teeth grinding face fingers dyskinesia", f: "Constant, now with grinding of the teeth. The fingers writhe, more on the left.", abn: true, ev: ["x_orofacial", "x_choreo"] },
          { m: "Neck and skin", syn: "meningeal stiff rash", f: "Neck supple. No rash.", ev: ["x_neck", "x_norash"] },
          { m: "Left against right", syn: "strength weakness power motor", f: "Pulls away from a pinch equally. No weakness.", ev: ["x_nofocal"] },
          { m: "Legs", syn: "calf swelling clot", f: "Calves soft and equal, compression boots on." }
        ] }
    ],
    /* ---------------------------------------------------------------- second night */
    3: { when: "Day 2 · 22:00", lead: "Her nurse has called you: the pauses are getting longer. Two evenings of steroid and immune globulin are in.",
      hx: [
        { q: "What made you call?", syn: "how is she now doing nurse why worried concern breathing breath pause apnea carbon dioxide", a: "“Nothing on the list. I just don’t like it. Each time I count, it is a little longer. Sixteen this afternoon, eighteen now.”" },
        { q: "What has she been given today, and what is due?", syn: "medication drug dose lorazepam sedative next", a: "“Lorazepam 2 mg at midnight, six, noon and six. The next one is due at midnight. Steroid at six, immune globulin at eight.”" },
        { q: "Why does she have oxygen?", syn: "cannula saturation liters", a: "“The probe fell to 91, so I put her on two liters ten minutes ago. Now it says 93.”" },
        { q: "Is there a bed in intensive care?", syn: "icu transfer", a: "“I asked. None. They said to call again if she crosses a number.”" },
        { q: "How was her day?", syn: "how is she doing today movement worse better change", a: "“The movements are stronger. She bit through her lower lip, and it needed two stitches. The feeding tube went in this afternoon.”" },
        { q: "Denise, what do you see?", syn: "mother family", a: "“Before, she looked at me. Tonight she looks past me.”" }
      ],
      ex: [
        { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure saturation", f: "38.2 °C, heart rate 134, 176/104, 11 breaths a minute, 93% on 2 liters.", abn: true, ev: ["x_dysaut"] },
        { m: "Her breathing for two minutes, hands off", syn: "apnea pause capnography carbon dioxide respiration", f: "Longest pause 18 seconds, no effort during it. Shallow breaths. Carbon dioxide 53 mmHg.", abn: true, ev: ["x_apnea_watch"] },
        { m: "The same numbers yesterday at 16:00", syn: "compare trend yesterday", f: "14 seconds, 47 mmHg, 16 breaths a minute, 96% without oxygen.", abn: true },
        { m: "Wakefulness", syn: "neuro neurological gcs glasgow consciousness alert", f: "Eyes open to a touch (3), hums (2), reaches for the hand that hurts her (5): 10 of 15. Yesterday 11.", abn: true, ev: ["x_unresp"] },
        { m: "Lift one arm, let go", syn: "catatonia score waxy bush francis posture", f: "It stays up. Bush-Francis 20.", abn: true, ev: ["x_catatonia"] },
        { m: "Mouth", syn: "chewing teeth lip bite tongue", f: "Strong grinding on a bite block. Two stitches in the lower lip.", abn: true, ev: ["x_orofacial"] },
        { m: "Pupils", syn: "eyes light reflex", f: "3 mm, equal, brisk." },
        { m: "Lungs", syn: "chest auscultation breath sounds aspiration", f: "Clear on both sides. The cough is weak." },
        { m: "Calves", syn: "leg clot swelling", f: "Soft and equal." }
      ] },
    /* ---------------------------------------------------------------- intensive care */
    4: [
      { when: "Day 3 · 08:00", after: "p-icu", lead: "Neuro ICU, bed 7. The tube has been in for five hours, and propofol runs. Everybody says her name before touching her.",
        hx: [
          { q: "Nurse of the night, what happened?", syn: "collapse event midnight", a: "She has stayed after her shift. “I called at ten. I asked for the blood gas at half past two. I keep thinking about the dose at midnight.”" },
          { q: "How is she now?", syn: "doing stable today morning", a: "Her day nurse: “Quiet. The ventilator does all the work, and I have turned the drip for her pressure down twice since six.”" },
          { q: "Did she have a seizure in the night?", syn: "seizures convulsion eeg", a: "“The EEG ran through all of it. The reader called at four: no seizure, the same pattern as before.”" },
          { q: "Is she in pain?", syn: "sedation comfort awake", a: "Her day nurse: “I can’t ask her. When I turn her she bites on the tube and the pulse jumps to 130, so I go slowly and I tell her first.”" },
          { q: "Denise, what have they told you?", syn: "mother family disclosure mistake", a: "“The truth, I think. That a medicine for the stiffness was given when it should have waited. Make sure that it does not happen to the next one.”" },
          { q: "Can she hear us?", syn: "aware conscious", a: "Isaiah asks it too. Nobody can say under propofol. Everybody acts as if she could." }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure", f: "37.9 °C, heart rate 90, 112/66 on norepinephrine 2 µg a minute, 98% on 40% oxygen.", abn: true },
          { m: "Does she take a breath of her own?", syn: "ventilator breathing trigger apnea", f: "None above the 16 that the machine gives.", abn: true, ev: ["x_hypovent"] },
          { m: "Pupils and eye movements", syn: "eyes brainstem reflex", f: "3 mm, equal, brisk. The eyes move fully when the head is turned." },
          { m: "Response to a touch and to a pinch", syn: "neuro neurological gcs glasgow consciousness pain arousal strength power motor limbs", f: "Opens her eyes for a moment, pulls all four limbs away. No command followed.", abn: true, ev: ["x_unresp"] },
          { m: "Mouth and hands", syn: "chewing teeth fingers movement dyskinesia", f: "The chewing came back ten minutes after the first breaths through the mask. It goes on around the tube, weaker under propofol.", abn: true, ev: ["x_orofacial"] },
          { m: "Heart and the strip above the bed", syn: "rhythm pause telemetry monitor", f: "Regular, no pause since 02:40. Pacing pads on the chest, two syringes of atropine at the bedside." },
          { m: "Chest", syn: "lungs auscultation", f: "Fewer breath sounds at the left base.", abn: true }
        ] },
      { when: "Day 4 · 16:30", after: "p-talk", lead: "Half an hour before the family meeting. The bath is over.",
        hx: [
          { q: "How is she today?", syn: "now doing stable better worse change", a: "Her nurse: “Five times up and down since midnight. She opens her eyes when I touch her, and she looks at nobody.”" },
          { q: "What sets off the spikes?", syn: "trigger pressure pulse storm nurse", a: "Her nurse: “Suction, and turning. Since we give a minute of oxygen and speak to her first, they are smaller.”" },
          { q: "Did she breathe by herself today?", syn: "trial ventilator weaning", a: "“For four minutes this morning, with the propofol off. Three breaths a minute and a pause of 26 seconds. Then we stopped.”" },
          { q: "Denise, when did you last sleep?", syn: "mother family tired home", a: "“There are a hundred and twelve tiles on that ceiling.” Isaiah: “She has not been home since Tuesday.”" },
          { q: "Isaiah, what do you want to ask in the meeting?", syn: "brother family question", a: "“If she can hear us. And I want somebody to tell Mom that it wasn’t the night shifts.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure fever", f: "38.7 °C on a cooling blanket, heart rate 94, 126/78. At 15:40 it was 182/108.", abn: true, ev: ["x_dysaut"] },
          { m: "Wakefulness", syn: "neuro neurological gcs glasgow consciousness command", f: "Opens her eyes to a touch, looks at nobody, follows no command.", abn: true, ev: ["x_unresp"] },
          { m: "Lift one arm, let go", syn: "catatonia score waxy bush francis", f: "Stays up for a minute, then sinks. Bush-Francis 19 this morning, before midazolam.", abn: true, ev: ["x_catatonia"] },
          { m: "Mouth and hands", syn: "chewing teeth fingers movement", f: "Constant around the bite block, weaker since midazolam began at 12:30.", abn: true, ev: ["x_orofacial"] },
          { m: "Belly", syn: "abdomen pelvis ovary mass", f: "Soft, no mass, also not in the left lower quadrant.", why: "A growth of three centimeters beside the uterus cannot be felt through the abdominal wall. A normal belly excludes nothing in the pelvis." },
          { m: "Neck and skin", syn: "stiff rash meningeal lines", f: "Neck supple, no rash, the line in the neck clean.", ev: ["x_neck", "x_norash"] },
          { m: "Pupils", syn: "eyes light reflex", f: "3 mm, equal, brisk." }
        ] }
    ],
    /* ---------------------------------------------------------------- answer and recovery */
    5: [
      { when: "Day 10 · 16:00", after: "p-dx", lead: "The laboratory called yesterday at 11:20. She is on the ventilator, with midazolam 5 mg an hour.",
        hx: [
          { q: "Is she better since the operation?", syn: "how is she now doing today change course worse improvement", a: "Her nurse: “Fewer spikes. The heart has not paused since Day 5. But she follows nothing.”" },
          { q: "Denise, have they told you the name?", syn: "diagnosis mother result", a: "“They wrote it down for me. I put it into the diary, with the date. It is a long name for something so small.”" },
          { q: "Does she know that you are here?", syn: "aware hear mother", a: "“When I hum, her pulse goes down. I watch the monitor. Nobody can tell me that this is nothing.”" },
          { q: "How did the breathing trial go?", syn: "ventilator weaning trial", a: "The therapist: “Six minutes yesterday, then carbon dioxide went to 54. The lungs are fine. The signal does not come.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure", f: "37.6 °C, heart rate 104, 142/88, 98% on 30% oxygen.", abn: true },
          { m: "Commands", syn: "neuro neurological gcs glasgow consciousness follow", f: "Opens her eyes to a voice. Follows no command, and does not follow a mirror.", abn: true, ev: ["x_unresp"] },
          { m: "Lift one arm, let go", syn: "catatonia score bush francis", f: "Stays up. Bush-Francis 17.", abn: true, ev: ["x_catatonia"] },
          { m: "Mouth and hands", syn: "chewing face fingers movement dyskinesia", f: "Chewing around a bite block, fingers writhing.", abn: true, ev: ["x_orofacial"] },
          { m: "Breaths of her own", syn: "ventilator breathing trigger", f: "Two or three a minute between those of the machine.", abn: true },
          { m: "Wounds", syn: "incision belly abdomen operation", f: "Four small cuts, dry. Belly soft." },
          { m: "Calves", syn: "leg clot swelling", f: "Soft and equal. The ultrasound of Day 8 showed no clot." }
        ] },
      { when: "Day 14 · 09:00", after: "p-day14", lead: "Thirteen days after the first dose, eight days after the operation, fourth day of antibiotics.",
        hx: [
          { q: "Is there any change since last week?", syn: "how is she now doing today better worse course improvement", a: "Her nurse: “Nothing that I would write down. The spikes are milder, two or three a day.”" },
          { q: "How is the pneumonia?", syn: "infection fever sputum antibiotic", a: "“No fever for two days, and less to suction. Oxygen is back at 30%.”" },
          { q: "Denise, what do you want to know?", syn: "mother question hope", a: "“Whether you still have something left to try. And whether you would tell me if you had not.”" },
          { q: "Isaiah, how is your mother?", syn: "family brother", a: "“She sleeps two hours. She says she is fine, so she isn’t.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse heart rate blood pressure", f: "37.3 °C, heart rate 98, 136/82, 98% on 30% oxygen." },
          { m: "Wakefulness and commands", syn: "neuro neurological gcs glasgow consciousness follow", f: "Eyes open on their own (4), no voice because of the tube, pulls away from a pinch (4): 9T. No command followed.", abn: true, ev: ["x_unresp"] },
          { m: "Lift one arm, let go", syn: "catatonia score bush francis", f: "Stays up for a minute. Bush-Francis 15. It was 18 on the day treatment began.", abn: true, ev: ["x_catatonia"] },
          { m: "Mouth and hands", syn: "chewing face fingers movement dyskinesia", f: "Constant, on midazolam 6 mg an hour.", abn: true, ev: ["x_orofacial"] },
          { m: "Lungs", syn: "chest auscultation pneumonia", f: "Coarse sounds at the right base, fewer than on Day 11.", abn: true },
          { m: "Wounds and skin", syn: "incision pressure sore belly", f: "Healed. No pressure sore." }
        ] },
      { when: "Day 35 · 10:00", after: "p-35", lead: "Two days without the ventilator. A collar blows moist oxygen over the short tube in her neck. She has no voice, because the air leaves below her vocal cords. Isaiah holds her hand.",
        hx: [
          { id: "d35-who", q: "Aaliyah, do you know who this is?", syn: "name brother isaiah recognize orientation", a: "She looks at Isaiah for a long time. Then her lips move without a sound: “Zay.” He says that nobody else calls him that." },
          { id: "d35-pain", q: "Are you in pain?", syn: "hurt comfort", a: "Five seconds pass. She shakes her head, once." },
          { id: "d35-where", q: "Do you know where you are?", syn: "orientation place", a: "No answer. Her eyes go to the window." },
          { id: "d35-brother", q: "Isaiah, what did she do?", syn: "how is she now doing today family brother change first", a: "“I said, squeeze if you know me. I have said it on every visit for a month. Today she did.”" }
        ],
        ex: [
          { id: "d35-hand", m: "“Squeeze his hand. Now let go.”", syn: "command follow grip one step", f: "She squeezes, and she lets go, three times out of four, after about three seconds." },
          { id: "d35-tongue", m: "“Put out your tongue.”", syn: "command follow mouth", f: "She puts it out and keeps it there until you say that it is enough." },
          { id: "d35-two", m: "Two steps: close your eyes, then squeeze", syn: "command two step attention", f: "She does the first and forgets the second.", abn: true },
          { id: "d35-breath", m: "Her breathing for two minutes, hands off", syn: "apnea pause respiration ventilator", f: "14 a minute. No pause. Carbon dioxide 41 mmHg." },
          { id: "d35-vit", m: "Pulse and pressure, twice", syn: "vitals heart rate blood pressure autonomic", f: "82 and 118/72. Ten minutes later, with nobody touching her: 80 and 116/70." },
          { id: "d35-mouth", m: "Her mouth and hands for one minute", syn: "chewing fingers movement dyskinesia", f: "Three chewing movements. The fingers are still." },
          { id: "d35-arm", m: "Lift one arm, let go", syn: "catatonia score bush francis waxy", f: "It sinks after ten seconds. Bush-Francis 5.", abn: true },
          { id: "d35-gcs", m: "Coma scale", syn: "neuro neurological gcs glasgow consciousness", f: "Eyes 4, no voice through the tube, obeys 6: 11T." }
        ] },
      { when: "Month 8, clinic", after: "p-clinic", lead: "She comes straight from the simulation lab, in scrubs with foxes on them.",
        hx: [
          { q: "What do you remember?", syn: "memory hospital recall", a: "“The milk. Then a ceiling with a brown stain, and my mother humming.” Nothing in between." },
          { q: "How is school?", syn: "how are you now doing today work study nursing course", a: "“I can do it. I write everything down, and by three o’clock I’m finished.”" },
          { q: "How is your mood?", syn: "depression anxiety voices sleep", a: "“Low in the summer. Better since school.” Ten hours of sleep. No voices, no suspicion." },
          { q: "How would you notice if it came back?", syn: "relapse warning signs card", a: "“No sleep. Strange ideas. Something moving that I don’t mean to move. Then I call you the same day. It’s on the card.”" },
          { q: "Have you seen the video?", syn: "phone roommate priya", a: "“Once. I asked Priya to delete it, and then I asked her not to.”" }
        ],
        ex: [
          { m: "Months of the year backward", syn: "attention concentration", f: "No error, in eleven seconds." },
          { m: "Short test of thinking (MoCA)", syn: "cognition memory screen", f: "27 of 30. Two of five words are gone after five minutes, and one point is lost for finding words.", abn: true },
          { m: "Mouth and hands for one minute", syn: "chewing fingers movement dyskinesia", f: "Still." },
          { m: "Vital signs, twice", syn: "vitals pulse heart rate blood pressure", f: "36.6 °C, heart rate 68, 110/68. The same ten minutes later." },
          { m: "Eyes, face, strength, reflexes, gait", syn: "neurological exam walk power", f: "Normal. She walks heel to toe and laughs about it." },
          { m: "Lift one arm, let go", syn: "catatonia score bush francis", f: "It falls, and she asks what you want. Bush-Francis 0." }
        ] }
    ]
  },

  stops: [
    { id: "st-hal", med: "Haloperidol 5 mg IM, as needed for agitation", syn: "haldol antipsychotic neuroleptic prn", phase: 1, good: true, text: "Cancelled. The order was still active from admission. It goes on her list as an intolerance, so that nobody writes it again tonight." },
    { id: "st-pro", med: "Prochlorperazine 10 mg IM, as needed for nausea", syn: "compazine antiemetic nausea prn", phase: 1, good: true, text: "Cancelled. It is a drug for the stomach, and it blocks dopamine in the brain as well. If she vomits, ondansetron does the work without that." },
    { id: "st-pill", med: "Levonorgestrel and ethinyl estradiol, her pill from home", syn: "birth control contraceptive estrogen oral", phase: 1, after: "hx-pill", good: true, text: "Right. It was missing on the unit’s list, so nobody had decided about it. She will lie still for a long time, and estrogen adds to the risk of a clot." },
    { id: "st-acy", med: "Acyclovir 610 mg IV every 8 h", syn: "zovirax antiviral", phase: 2, after: "p-q5", good: true, text: "Right, now that two herpes tests are negative and the MRI is normal on day 15 of the illness. Before that it has to run." },
    { id: "st-lor", med: "Lorazepam 2 mg IV every 6 h, next dose at midnight", syn: "ativan benzodiazepine sedative midnight dose", phase: 3, good: true, text: "Right. Catatonia can wait, and breathing cannot. On the second night this was the dose to hold: stay with her, count, and call intensive care again with the numbers of the day before beside those of tonight. The team of this chart gave it. You will read what followed." },
    { id: "st-lac", med: "Lacosamide 100 mg IV every 12 h", syn: "vimpat antiseizure anticonvulsant", phase: 4, after: "p-night", good: true, text: "Right. It slows the signal between the atria and the ventricles, and her heart has just stopped for 6.4 seconds. Levetiracetam takes its place." },
    { id: "st-enox", med: "Enoxaparin 40 mg SC once a day", syn: "lovenox heparin clot prophylaxis blood thinner", phase: 2, after: "p-trigger", good: false, text: "Better not. She cannot move, and she took estrogen until last week. It pauses for a puncture or an operation and then goes on." },
    { id: "st-mp", med: "Methylprednisolone 1 g IV once a day, five days", syn: "steroid solumedrol glucocorticoid", phase: 3, good: false, text: "Not before the fifth dose. That she is worse on the second evening does not mean that it has failed: an effect takes days to weeks. After Day 5 it ends by itself, without tablets." },
    { id: "st-ivig", med: "Immune globulin 24.4 g IV once a day, five days", syn: "ivig immunoglobulin", phase: 3, good: false, text: "Not before the fifth dose. No rash, no fever with the infusion, calves soft. To stop halfway leaves her with the risk and without the benefit." },
    { id: "st-lev", med: "Levetiracetam 1,000 mg twice a day", syn: "keppra antiseizure anticonvulsant", phase: 5, good: false, text: "Not yet. She has had a seizure from the right frontal lobe, and her brain is still inflamed. The EEG in month 3 decides." }
  ]
});
