/* Asked and examined again in later hours, and the medicines that can be stopped. Values come from the notes, the flowsheets and the MAR;
   the few that are new stand in dossiers/stroke.facts.md, section 16. A block waits for its step (after), on the path and in free play. */
CASEPACK({ id: "stroke",
  now: {
    2: { when: "Day 0 · 07:38", lead: "He lies on the scanner table. Carmen stands outside the control room with the nurse.",
      hx: [
        { q: "Has anything changed since the room?", syn: "better worse same now change course carmen", a: "Carmen: “The same word, the same arm. He looked for me with the left hand when they pushed the bed.”" },
        { q: "What risk would he accept to get his words back?", syn: "consent agree treatment wishes want would he goals decide choose his will if he could carmen", a: "Carmen: “For his words? He would sign with the wrong hand. What he does not want is a bed with no words in it.”" },
        { q: "Once more: a blood thinner, an operation, any bleeding?", syn: "anticoagulant warfarin apixaban contraindications lysis surgery ulcer", a: "“The pharmacist asked me the same. No, no, and only the thumb.” The pharmacist has read two years of fills and found nothing." },
        { q: "Ernesto, does your head hurt? (your hand on your own head)", syn: "how are you feeling pain headache hurt", a: "He watches the hand and shakes his head. “Ya.”" },
        { q: "What do you need to know from us?", syn: "afraid worried fear how are you scared questions", a: "Carmen: “Everybody tells me the time. Nobody tells me if we are late. Are we late?”" },
        { q: "Technologist, did the scans go well?", syn: "contrast reaction dye quality moved motion allergy", a: "“He moved his head once on the plain CT, so I repeated three slices. The contrast went in at the left elbow. No rash, no cough.”" }
      ],
      ex: [
        { m: "Stroke scale, once more", syn: "NIHSS score total full repeat recheck exam neuro", f: "17 again at 07:38, and the same in every item.", abn: true, why: "Two examinations, 24 minutes apart. A deficit that stays the same can mean silent tissue or dead tissue. The scale cannot tell them apart." },
        { m: "Eyes and visual fields", syn: "gaze blink threat vision pupils", f: "The eyes rest to the LEFT and pass the midline a little. No blink from the RIGHT. Pupils 3 mm, equal.", abn: true },
        { m: "Right arm and right leg", syn: "strength motor weakness drift power", f: "The RIGHT arm falls at once. The right leg comes up and is down by the count of three.", abn: true },
        { m: "Speech", syn: "language words aphasia talk naming names", f: "“Ya,” to the technologist, to the nurse and to you.", abn: true },
        { m: "Face, lips and tongue", syn: "angioedema swelling mouth facial droop", f: "The RIGHT side of the face hangs as before. Lips and tongue are not swollen.", abn: true },
        { m: "Pressure, pulse, breathing", syn: "vital signs blood pressure heart rate oxygen saturation", f: "168/90, 82 with a few early beats, 17 breaths a minute, 96% on room air." },
        { m: "The line in the left arm", syn: "iv access cannula leak", f: "18-gauge at the elbow, soft, no leak after 110 mL of contrast." },
        { m: "Wakefulness", syn: "level of consciousness awake alert arousal mental status drowsy sleepy", f: "Awake. Turns his eyes to the door when he hears Carmen." }
      ] },

    3: [
      { after: "p-q7", when: "Day 0 · 09:30", lead: "Neuro ICU, bed 9. The artery has been open for 49 minutes. He is drowsy from the sedation and lies flat because of the groin. Say his name and wait.",
        hx: [
          { q: "What is your name?", syn: "speak talk words say something speech how are you feeling name", a: "“Ernesto.” It takes him four seconds, and it comes out thick. Then he finds his wife with his eyes. “Carmen.”" },
          { q: "Does anything hurt: head, chest, groin?", syn: "pain headache hurt chest back", a: "He shakes his head at “head” and at “chest”. At “groin” he nods and lifts two fingers of the left hand: 2 of 10." },
          { q: "Are you thirsty?", syn: "water drink eat hungry swallow food", a: "“Agua.” It was his first new word, at ten past nine. He gets a wet sponge for his lips and no glass: nobody has tested his swallow yet." },
          { q: "How does he seem to you?", syn: "better worse change improvement wife carmen", a: "Carmen: “He moved the fingers. This hand, the one that was dead.” She shows you which. “Does it stop here, or does it get better?”" },
          { q: "Angiography team: how did it go?", syn: "procedure complication clot catheter sedation contrast thrombectomy result neurointervention", a: "Dr. Lindqvist: “One pass. One small branch at the back is still slow. No tear, no leak, and his systolic pressure never went below 160. The groin is closed. The right leg stays straight until two.”" },
          { q: "What do you need?", syn: "family wife caregiver rest afraid worried carmen", a: "Carmen: “A chair where I can put my feet up. I am not going home.” They found one." }
        ],
        ex: [
          { m: "Stroke scale, item by item", syn: "NIHSS score total full neuro check repeat recheck", f: "9: questions 1, visual field 1, face 1, right arm 2, right leg 1, sensation 1, language 1, articulation 1. It was 17 at 07:14.", abn: true, why: "Write it down item by item. The night is measured against this number, and four points more send him to the CT." },
          { m: "Wakefulness", syn: "level of consciousness awake alert arousal mental status drowsy sleepy", f: "Drowsy. Opens his eyes when he hears his name, and keeps them open while you talk.", abn: true, why: "The sedation ended twenty minutes ago. If he is still like this in an hour, somebody has to look for another reason." },
          { m: "Speech and commands", syn: "language naming names words aphasia talk understanding comprehension", f: "Two or three words at a time, with long gaps: “Carmen”, “agua, por favor”. He says his name and shows what he means. Closes his eyes and grips with the LEFT hand when asked.", abn: true },
          { m: "Eyes, visual fields, pupils", syn: "gaze vision cranial nerves blink threat", f: "The eyes move to both sides. He sees a hand in the upper RIGHT corner about half of the time, elsewhere always. Pupils 3 mm, closing to 2, equal.", abn: true },
          { m: "Face, lips and tongue", syn: "facial droop smile angioedema swelling mouth", f: "The RIGHT side droops less than before. Lips and tongue are not swollen.", abn: true },
          { m: "Right arm and right leg", syn: "strength motor drift power weakness fingers", f: "The RIGHT arm lifts and falls after 4 seconds. The right leg sinks and stops above the bed. The fingers moved for the first time at 08:46.", abn: true },
          { m: "Groin and both feet", syn: "puncture site hematoma pulses bruise bleeding", f: "RIGHT groin flat and dry. Both feet warm, pulses present." },
          { m: "Pressure, pulse, breathing, temperature", syn: "vital signs blood pressure heart rate oxygen fever glucose", f: "172/90 without any drug. 80, regular, with early beats. 16 breaths a minute, 97% on room air, 36.6 °C. Glucose 139 mg/dL." }
        ] },

      { after: "p-alarm", when: "Day 0 · 23:05", lead: "Neuro ICU, half an hour after the alarm. He can answer for himself now, slowly. Give him ten seconds for each answer.",
        hx: [
          { q: "How do you feel?", syn: "how are you feeling now tired", a: "“Bien.” A pause. “Cansado.” Tired." },
          { q: "Is something wrong with your heart? Chest pain? Short of breath?", syn: "palpitations racing dyspnea chest pain heart", a: "“No dolor.” He lays the left hand on his chest and lets the fingers jump. “Baila.” Carmen: “It dances. That is what he says at home.”" },
          { q: "Any pain, in the head or in the groin?", syn: "headache groin back hurt", a: "He shakes his head, then points to the groin. “Antes.” Earlier. It was 3 of 10 at one o’clock." },
          { q: "Do you know what happened to you?", syn: "understand orientation insight stroke where are you", a: "“Hablar… se fue.” He searches. “Volvió. Poco.” The talking went away. It came back, a little." },
          { q: "Do you need anything? Are you thirsty?", syn: "water drink food eat hungry want need", a: "“Agua.” He gets a wet sponge on a stick for his lips. He coughed on the glass at two, so nothing goes down tonight." },
          { q: "How does he seem to you tonight?", syn: "worse better change wife carmen", a: "Carmen: “At six he asked for the dog. Now he looks for words again. Is that the stroke, or is it the hour?”" }
        ],
        ex: [
          { m: "Stroke scale, item by item", syn: "NIHSS score total full neuro check repeat recheck", f: "6: face 1, right arm 1, right leg 1, sensation 1, language 1, articulation 1. The same as at 22:00. It was 17 at 07:14, 9 at 09:30 and 7 at 13:00.", abn: true, why: "A new rhythm with the same examination is a finding of the heart. A rise of 4 points would send him to the CT." },
          { m: "Speech", syn: "language naming names words aphasia talk commands", f: "Short phrases, in two languages. Names 4 of 6 things. Follows one-step commands at once.", abn: true },
          { m: "Eyes, visual fields, pupils", syn: "gaze vision cranial nerves", f: "Full movements. Sees a finger in all four corners. Pupils 3 mm, closing to 2, equal." },
          { m: "Right arm and right leg", syn: "strength motor drift power weakness", f: "Both lift. The RIGHT arm sinks and stops above the bed, and so does the right leg.", abn: true },
          { m: "Pulse, for one minute by the clock", syn: "rhythm irregular heart rate monitor", f: "About 118. No two gaps are alike, and some beats on the monitor do not reach the wrist.", abn: true },
          { m: "Heart, lungs, legs", syn: "auscultation murmur edema lungs heart failure listen to the heart", f: "The first sound changes from beat to beat. No murmur. Lungs clear, lying at 30 degrees without effort. No swelling." },
          { m: "Pressure, breathing, temperature", syn: "vital signs blood pressure oxygen fever", f: "148/86 without any drug, 17 breaths a minute, 96% on room air, 36.8 °C." },
          { m: "Groin and feet", syn: "puncture site hematoma pulses bruise", f: "A bruise of 2 cm, soft, no lump. Both feet warm, pulses present." },
          { m: "Swallowing", syn: "swallow screen dysphagia water", f: "Not tried again tonight. He coughed on the water at 14:00.", abn: true }
        ] }
    ],

    4: [
      { when: "Day 1 · 07:40", lead: "Morning rounds in the neuro ICU, with cardiology. Two strips are clipped to the front of the chart. Carmen wakes up in the chair.",
        hx: [
          { q: "Did you feel anything in your chest last night?", syn: "palpitations racing irregular heart night alarm chest pain", a: "He lays the hand on his chest. “Bailó.” It danced. Then he shrugs. “Dormí.” He slept, and did not notice when it stopped." },
          { q: "How often does your heart dance?", syn: "palpitations irregular pharmacy slips heart how long frequent", a: "“De noche.” At night. He points at Carmen’s purse. She takes out two slips from the pharmacy: March and October, “irregular heartbeat”." },
          { q: "Night nurse, what happened after I left?", syn: "overnight events handover report night", a: "K. Osei: “It stopped at ten to two, by itself. Start and stop are on the two strips. Same arm, same leg, same words the whole time. Nothing went into the vein for it.”" },
          { q: "Did you sleep?", syn: "wife caregiver tired family carmen snore", a: "Carmen: “In the chair. At four I was awake, and I listened. He was breathing, so I counted.”" }
        ],
        ex: [
          { m: "Stroke scale at 06:00", syn: "NIHSS score total full neuro check repeat recheck", f: "5: face 1, right arm 1, sensation 1, language 1, articulation 1. It was 6 at 22:50.", abn: true },
          { m: "Speech", syn: "language naming names words aphasia talk commands", f: "Short sentences, with a search before the nouns.", abn: true },
          { m: "Right arm and right leg", syn: "strength motor drift power weakness", f: "The RIGHT arm drifts a little. The right leg holds for five seconds again.", abn: true },
          { m: "Pulse, for one minute by the clock", syn: "rhythm irregular heart rate monitor", f: "76. The beat is back, with early beats as on the first day." },
          { m: "Heart, lungs, legs", syn: "auscultation murmur edema lungs heart failure listen to the heart", f: "No murmur. Lungs clear. No swelling." },
          { m: "Pressure, breathing, temperature", syn: "vital signs blood pressure oxygen fever", f: "144/78 without any drug, 16 breaths a minute, 96% on room air, 36.7 °C." },
          { m: "Groin and calves", syn: "puncture site hematoma dvt legs bruise", f: "A bruise of 2 cm, soft. Calves soft." }
        ] },

      { after: "p-mri", when: "Day 1 · 09:45", lead: "Back from the MRI. The speech therapist comes at half past ten.",
        hx: [
          { q: "How are you feeling today?", syn: "how are you feeling how do you feel now better hungry", a: "“Hambre.” Then, after a pause, “the dog.” Carmen explains that Chispa is with Lucía." },
          { q: "What can you say today that you could not say yesterday?", syn: "speech words talk language better", a: "He holds up one finger. “Yesterday… one.” Then he counts with you, uno to diez, and arrives." },
          { q: "What happened early this morning? You were crying.", syn: "mood sad depressed cry tearful feelings", a: "“Rabia.” A word would not come. He knows what he wants to say, and he hears that it is missing." },
          { q: "Nurse, may he eat, or take a tablet?", syn: "food drink swallow tablet pill aspirin breakfast", a: "“Not yet. He coughed on my water yesterday. The speech therapist tests him at 10:30, and until then the sign stays on the bed.”" }
        ],
        ex: [
          { m: "Stroke scale at 08:45", syn: "NIHSS score total full neuro check repeat recheck", f: "4: face 1, right arm 1, language 1, articulation 1. Yesterday at this hour the artery had just opened.", abn: true },
          { m: "Speech", syn: "language naming names words aphasia talk commands", f: "Short sentences. Names 11 of 15, follows two-step commands, sings whole lines and speaks half of them.", abn: true },
          { m: "Eyes and visual fields", syn: "gaze vision cranial nerves pupils", f: "Full movements. Counts fingers in all four corners." },
          { m: "Right arm and hand", syn: "strength motor drift power weakness fingers", f: "The RIGHT arm sinks without touching the bed. He can hold a spoon.", abn: true },
          { m: "Right leg", syn: "strength motor drift power weakness leg", f: "Holds for five seconds." },
          { m: "Sensation", syn: "pinch sensory touch numb", f: "A pinch hurts the same on both sides." },
          { m: "Pulse and pressure", syn: "vital signs rhythm heart rate blood pressure", f: "76 with early beats, 144/80 without any drug, 36.7 °C." },
          { m: "Groin and calves", syn: "puncture site hematoma dvt legs bruise", f: "A bruise of 3 cm, soft, no sound over it. Calves soft." }
        ] },

      { after: "p-talk", when: "Day 1 · 16:00", lead: "Still bed 9; at six he moves to the stroke unit. He sits in his chair, with Carmen and Lucía beside him.",
        hx: [
          { q: "There is a tablet against the next clot, twice a day, for life. Would you take it?", syn: "blood thinner anticoagulant apixaban willing accept agree consent lifelong", a: "He holds up two fingers. “Cada día.” Every day. He looks at Carmen and nods. She asks: “Is it the one with the blood tests, like my sister’s?” It is another one, and it needs none of those." },
          { q: "Do you want to drive again?", syn: "driving car when can he drive bus license", a: "“Treinta y un años.” Thirty-one years. He turns a wheel in the air with both hands, and the right one slides off. He sees it himself. Not yet: first a field test and the visit in the clinic." },
          { q: "Do you know what happened to you?", syn: "understand insight stroke diagnosis clot explain", a: "He taps his chest, then his head. “De aquí… aquí.” From here to here." },
          { q: "What worries you most?", syn: "afraid fear worried scared", a: "With the left hand he lifts the right one and lets it go. “La radio. Alma.”" },
          { q: "How was lunch?", syn: "eat food swallow cough meal", a: "“Sin sal.” No salt. He ate half of it, sitting upright, and did not cough." },
          { q: "Who will be at home?", syn: "home house stairs help discharge daughter family", a: "Lucía: “I stay with them for the first week. Their bed is upstairs, so I want to see him climb first.”" }
        ],
        ex: [
          { m: "Stroke scale", syn: "NIHSS score total full neuro check repeat recheck", f: "4, as this morning: face 1, right arm 1, language 1, articulation 1.", abn: true },
          { m: "Speech in the afternoon", syn: "language naming names words aphasia talk commands", f: "The same words as this morning, and more pauses. He is tired.", abn: true },
          { m: "Swallowing", syn: "swallow screen dysphagia water food", f: "At 10:30, with the speech therapist: a cup of water without a cough. Chews slowly on the RIGHT. Soft food, sitting upright.", abn: true },
          { m: "Right hand", syn: "strength motor fingers fine peg spoon", f: "Holds a spoon and drops a pill. He cannot put a peg into a hole yet.", abn: true },
          { m: "Sitting, standing, first steps", syn: "gait walk stand leg balance", f: "Stands with one person beside him. Leans to the RIGHT, and corrects it when he sees himself in the mirror. Three steps to the chair.", abn: true },
          { m: "Pulse and monitor", syn: "rhythm heart rate irregular", f: "Regular, with early beats. No second episode since 01:50." },
          { m: "Groin and calves", syn: "puncture site hematoma dvt legs bruise", f: "A bruise of 3 cm, soft. Calves soft." }
        ] },

      { after: "p-first", when: "Day 2 · 09:00", lead: "Stroke unit, 7 North. The nurse stands at the bed with the first tablet.",
        hx: [
          { q: "Do you know what this tablet is for?", syn: "apixaban blood thinner medicine understand purpose", a: "“Para que no baile.” So that it does not dance. He stops and shakes his head. “No. Para que no salte.” So that nothing jumps." },
          { q: "How was the night?", syn: "sleep slept feeling how are you", a: "“Dormí. This bed is good.”" },
          { q: "Any bleeding: gums, urine, stool?", syn: "bleed blood bruise black", a: "“No.” He shows you the bruise in the groin. It has turned yellow at the edge." },
          { q: "Who will think of the tablets at home?", syn: "adherence forget remember pillbox cost price insurance carmen", a: "Carmen: “The first one goes with his coffee, at eight. For the evening one I still have to find a place.”" },
          { q: "What do you want to do first at home?", syn: "goal wish want home", a: "“La radio.” Carmen: “The stairs first.”" }
        ],
        ex: [
          { m: "Stroke scale at 08:00", syn: "NIHSS score total full neuro check repeat recheck", f: "3: face 1, language 1, articulation 1.", abn: true },
          { m: "Speech", syn: "language naming names words aphasia talk commands", f: "Sentences of four or five words. Names 12 of 15.", abn: true },
          { m: "Right arm and hand", syn: "strength motor drift power weakness fingers peg", f: "No drift. Finger taps on the RIGHT are slower. Nine pegs: 64 seconds on the right, 23 on the left.", abn: true },
          { m: "Walking", syn: "gait walk stand leg balance", f: "60 meters, with the therapist’s hand near his belt.", abn: true },
          { m: "Swallowing", syn: "swallow screen dysphagia water food tablet", f: "Finishes a soft tray without a cough." },
          { m: "Pulse, pressure, temperature", syn: "vital signs rhythm heart rate blood pressure fever", f: "70 with fewer early beats, 142/78 before the first lisinopril, 36.6 °C." },
          { m: "Groin and calves", syn: "puncture site hematoma dvt legs bruise", f: "A bruise of 4 cm, yellow at the edge, soft. Calves soft." }
        ] },

      { after: "p-clinic", when: "Day 90 · 10:30", lead: "Stroke clinic. He answers for himself, in both languages.",
        hx: [
          { q: "How is the talking? And the reading?", syn: "speech words language read aphasia", a: "“I read like a boy. Slow. The words come, and when I am tired they go to lunch.” His homework is to read aloud to the dog." },
          { q: "Do you ever miss a tablet?", syn: "adherence forget compliance apixaban blood thinner medicines take pills", a: "“One. In the evening, the first days.” He says it because nobody scolds. The bottle has stood next to the toothbrush since then." },
          { q: "How do you sleep with the mask?", syn: "cpap snore apnea breathing machine tired sleep", a: "“Five nights in seven.” When he lies on his right side it leaks. A new size is ordered." },
          { q: "Do you drive?", syn: "driving car license bus when can he", a: "“Not yet.” The field test is full, and last week he passed the reaction test. From today he may, in daylight, with Carmen beside him." },
          { q: "How is your mood?", syn: "sad depressed depression anxious impatient cry feelings phq", a: "“Impatient.” The questionnaire gives 6 points: tired, not depressed." },
          { q: "Carmen, how are your nights?", syn: "caregiver wife tired worried afraid", a: "“I still wake at four, and I listen.” She has the number of the caregivers’ group." },
          { q: "Any new spell, bleeding or fall?", syn: "stroke again tia weakness blood bruise falls", a: "“No.” Carmen shakes her head as well: none of the three." }
        ],
        ex: [
          { m: "Stroke scale", syn: "NIHSS score total full neuro exam", f: "1, for language.", abn: true },
          { m: "Speech and reading", syn: "language naming names words aphasia talk", f: "Fluent short sentences with a pause before some nouns. Names 14 of 15. Reads aloud slowly, two errors in ten lines.", abn: true },
          { m: "Visual fields", syn: "vision sight driving", f: "Full to finger counting, and full on the printed test of Day 75." },
          { m: "Face, arms, right hand", syn: "strength motor drift power weakness fingers peg", f: "Face even, no drift. Finger taps on the RIGHT a little slow. Nine pegs: 27 seconds on the right, 22 on the left.", abn: true },
          { m: "Walking", syn: "gait walk balance turn", f: "Walks and turns normally." },
          { m: "Pulse, for one minute by the clock", syn: "rhythm irregular heart rate", f: "66, regular for the full minute." },
          { m: "Pressure and weight", syn: "vital signs blood pressure bp weight", f: "126/74, as in the notebook from home. 80 kg." },
          { m: "Reflexes", syn: "babinski plantar toes tendon", f: "The RIGHT big toe goes down now." }
        ] }
    ]
  },

  stops: [
    { id: "st-lisin", med: "Lisinopril 20 mg every morning", syn: "zestril ace inhibitor blood pressure pill", phase: 1, until: "p-first", good: true, text: "Right, for now. The pressure feeds whatever still lives behind a blocked artery, and he may not swallow a tablet. It comes back when the first two days are over." },
    { id: "st-metf", med: "Metformin 1,000 mg twice daily", syn: "glucophage diabetes sugar pill", phase: 1, until: "p-first", good: true, text: "Right, because he may not eat or swallow today. It is no reason to wait with the contrast. It comes back when he eats and the creatinine is normal." },
    { id: "st-atorva0", med: "Atorvastatin 20 mg at bedtime", syn: "lipitor statin cholesterol", phase: 1, until: "p-talk", good: false, text: "It pauses only because he may not swallow. Stopping a statin after a stroke is not a plan: it comes back, and stronger, as soon as he can take a tablet." },
    { id: "st-asa", med: "Aspirin 81 mg, his tablet from home", syn: "asa antiplatelet baby aspirin", phase: 1, until: "p-talk", good: true, text: "Right, until somebody has tested his swallow and the team knows whether a clot-dissolving drug or a puncture comes first." },
    { id: "st-ibu", med: "Ibuprofen 400 mg from the store, for the shoulder", syn: "nsaid advil motrin", after: ["hx-otc", "p-q4"], good: true, text: "Right, and for good. It raises the pressure and makes bleeding more likely, most of all beside a blood thinner. Acetaminophen for the shoulder. Carmen: “I will throw the box away.”" },
    { id: "st-asa2", med: "Aspirin 81 mg, the dose of Day 1", syn: "asa antiplatelet baby aspirin bridge", phase: 4, after: "p-talk", until: "p-course", good: true, text: "Right, on the morning when apixaban begins. He has no stent and no coronary disease that would ask for both, and together they bleed more." },
    { id: "st-atorva", med: "Atorvastatin at bedtime", syn: "lipitor statin cholesterol", phase: 4, after: "p-talk", good: false, text: "Better not. LDL is 118 mg/dL on 20 mg, and he has diabetes and plaque in both carotid arteries. The dose goes up to 80 mg; the goal is below 70." },
    { id: "st-apix", med: "Apixaban 5 mg twice daily", syn: "eliquis anticoagulant blood thinner doac", phase: 4, after: "p-first", good: false, text: "Do not stop it. The rhythm comes back without telling anybody, and the road to the brain is still open. A bruise, a dentist or a missed evening is a reason to call, not to stop." },
    { id: "st-lisin2", med: "Lisinopril 20 mg, back since Day 2", syn: "zestril ace inhibitor blood pressure pill", phase: 4, after: "p-first", good: false, text: "Not any more. The first 48 hours are over and the artery is open. From here on the goal is below 130/80, for years." },
    { id: "st-metf2", med: "Metformin 1,000 mg, back since Day 2", syn: "glucophage diabetes sugar pill", phase: 4, after: "p-first", good: false, text: "No reason to. He eats, and his creatinine is 1.0 mg/dL after 195 mL of contrast." }
  ]
});
