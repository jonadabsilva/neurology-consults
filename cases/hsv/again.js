/* Case hsv: asked and examined again at every later hour, and the drugs that can be stopped.
   Values: notes.js, flowsheets in case.js, dossiers/hsv.facts.md (sections 15 and 16 hold what exists only here). Phases 3 and 4 never name the virus, phase 7 never the second illness. */
CASEPACK({ id: "hsv",
  now: {
    3: { when: "Day 0 · 17:45", after: ["p-csf", "lp"], lead: "Since your decision: acyclovir from 14:52, a CT at 15:20, the spinal tap at 16:10, two more antibiotics, a first drug against seizures at 17:05. She is still in room 14, propped up on two pillows, with saline running.",
      hx: [
        { q: "Ms. Cheng, how do you feel now?", syn: "how are you better worse today again", a: "“Cold. The… the rain of it.” She looks up at the bag of saline on the pole." },
        { q: "David, is she better or worse than at two o'clock?", syn: "change improving compared arrival progress sleepier sleepy drowsier drowsy fluctuating", a: "“The same. She slept for half an hour after that last small bag. Then she sat up and told me about the round again.”" },
        { q: "Does your back hurt? Does your head?", syn: "pain headache puncture needle sore", a: "She puts her hand on the plaster, low on her back. “There was a… a bee.” Then the flat hand across her forehead, as this afternoon." },
        { q: "Emily, what do you want to know?", syn: "family question worry afraid contagious catching infectious", a: "“Is it catching? I kissed her.” And after a while: “Will she know me tomorrow?”" },
        { q: "Ask the nurse: has she drunk, has she passed urine?", syn: "water drink eat pee bladder thirst output intake", a: "“Half a glass before the scan, when I held it for her. Twice into the pan, 350 milliliters together. Nothing by mouth now until somebody has watched her swallow.”" }
      ],
      ex: [
        { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "38.4 °C, pulse 88, blood pressure 122/72, breathing 16, oxygen 97% on room air. At 14:30 it was 38.8 °C and 96.", abn: true, why: "The pulse has answered to the saline. The fever will take days." },
        { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). She was drowsy for half an hour after the levetiracetam at 17:05 and is awake again." },
        { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, in order, in 55 seconds.", why: "Still the one test that tells her from the patients with delirium. Write the seconds down." },
        { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "1 of 3, the pen. The cup is “the school thing” again.", abn: true },
        { m: "Arms out, palms up, eyes closed", syn: "pronator drift arm drift weakness strength power motor", f: "The right palm turns in, as at 14:30. The arm does not drop.", abn: true },
        { m: "Fingers in each corner of the visual field", syn: "visual fields vision confrontation eyes", f: "The upper right corner is missing in both eyes, unchanged.", abn: true },
        { m: "Pupils and eye movements", syn: "pupil gaze nystagmus", f: "Pupils 3 mm, equal and brisk. Full movements, no pull to one side." },
        { m: "Her back and legs after the needle", syn: "lumbar puncture site spinal tap leg walking gait", f: "Dry plaster, no swelling. Both legs strong. She walks to the bathroom with the nurse." },
        { m: "Both arm veins", syn: "IV line infiltration phlebitis swelling redness cannula", f: "Left forearm, where acyclovir ran: soft, not red, not swollen. Saline and the antibiotics run on the right.", why: "Acyclovir irritated the vein in about 9% of patients, and outside the vein it can kill tissue[@AcycloLabel]. Look at the skin at every dose." }
      ] },
    4: [
      { when: "Day 0 · 19:30", lead: "Neuro step-down 5. She came up at 18:20. The laboratory has just called: the rapid PCR panel on her spinal fluid has found none of its fourteen germs. The MRI is booked for 21:00.",
        hx: [
          { q: "Ms. Cheng, how do you feel up here?", syn: "how are you now today better worse", a: "“It has… wheels.” She pats the side of the bed and looks for Emily." },
          { q: "Ask the nurse: has she changed since she came up?", syn: "sleepier sleepy drowsy fluctuating seizure staring jerking event worse change different", a: "“No. Awake the whole way up, and awake now. One of my three objects. No staring and no jerks that I have seen.”" },
          { q: "The laboratory: what exactly was tested?", syn: "panel pcr negative germs which viruses bacteria result meaning", a: "“Six bacteria, seven viruses and one yeast, in one cartridge, in about an hour. None of them detected. One more tube of hers has gone to the reference laboratory, for one virus alone. That takes a day or two.”" },
          { q: "David, what have they told you?", syn: "family husband emily understand told know worried worry afraid what does the family want to know question", a: "“That it is probably an infection in the brain. And now somebody says a test is negative.” He looks from you to the nurse. “Which is it?”" },
          { q: "Is she eating and drinking?", syn: "water drink eat food thirst swallow urine", a: "The nurse: “Nothing by mouth until somebody has tested her swallowing tomorrow. The saline runs at a hundred, and she has been to the toilet.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "38.3 °C, pulse 88, blood pressure 120/70, breathing 16, oxygen 97% on room air.", abn: true },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). Wide awake. The missing point is for her words." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 57 seconds." },
          { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "1 of 3, the pen.", abn: true },
          { m: "Arms out, palms up, eyes closed", syn: "pronator drift arm drift weakness strength power motor", f: "The right palm turns in, as this afternoon.", abn: true },
          { m: "Fingers in each corner of the visual field", syn: "visual fields vision confrontation eyes", f: "The upper right corner is missing in both eyes, unchanged.", abn: true },
          { m: "Is she still dry?", syn: "hydration dehydration dehydrated dry volume status tongue urine output", f: "Lips still cracked, tongue moist at the edges. About 550 mL of urine since the afternoon." },
          { m: "Neck and skin", syn: "neck stiffness meningism rash", f: "The neck bends freely. No rash." }
        ] },
      { after: "p-talk", when: "Day 0 · 22:40", lead: "Neuro step-down 5. She is back from the MRI scanner, and the EEG electrodes are on.",
        hx: [
          { q: "Ms. Cheng, how was the scan?", syn: "MRI how do you feel now how are you", a: "“Loud. The big… the washing.” She laughs, and she does not let go of Emily's hand." },
          { q: "Does anything hurt?", syn: "pain headache back", a: "On a card with six faces she points to the one that smiles." },
          { q: "Ask the nurse: has anything happened since she came up?", syn: "seizure seizures staring jerking event convulsion twitching", a: "“No. I look in every two hours. She watches the door and talks to her daughter. No jerks, no staring that I have seen.”" },
          { q: "David, is she better or worse than this afternoon?", syn: "change improving progress compared sleepier sleepy drowsier drowsy", a: "“Not worse. She is tired.” He has not eaten since noon. “I keep counting the days. Thursday, Friday, Saturday.”" },
          { q: "Emily, what have you understood so far?", syn: "family told know negative test understand question what does the family want to know question", a: "“That test found nothing. So it isn't an infection?” She looks from one of you to the other." },
          { q: "Is she eating and drinking?", syn: "water drink eat food thirst swallow", a: "The nurse: “Nothing by mouth until the swallow test in the morning. The saline runs at a hundred.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "38.2 °C, pulse 88, blood pressure 122/70, breathing 16, oxygen 97% on room air.", abn: true },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). She yawns, opens her eyes at your first word and follows the talk from face to face." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 61 seconds, with one long pause after June. It is late." },
          { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "1 of 3.", abn: true },
          { m: "Arms out, palms up, eyes closed", syn: "pronator drift arm drift weakness strength power motor", f: "The right palm turns in, as before.", abn: true },
          { m: "Pupils", syn: "pupil eyes anisocoria", f: "3 mm, equal and brisk." },
          { m: "Face, hands and eyes, watched for two minutes", syn: "seizure twitching automatisms staring observe", f: "No twitch, no chewing, no staring.", why: "Two quiet minutes at the bedside exclude a convulsion and nothing else." },
          { m: "Is she still dry?", syn: "hydration dehydration dehydrated dry volume status tongue urine output", f: "Tongue moist, the nail bed pink again after 2 seconds. About 900 mL of urine since the afternoon, against 1,600 mL by vein." },
          { m: "Neck and skin", syn: "neck stiffness meningism rash", f: "The neck bends freely. No rash." }
        ] },
      { after: "p-eeg", when: "Day 1 · 04:25", lead: "The middle of the night, neuro step-down 5. The EEG technologist has called twice, and more levetiracetam has just run in.",
        hx: [
          { q: "Ask the night nurse: what did you see?", syn: "seizure seizures event happened staring jerking convulsion eeg anything", a: "“The EEG called at twelve minutes past one, and again at a quarter to four. The second time I was standing next to her, and she was looking at me. I would have sworn that nothing was happening.”" },
          { q: "Ms. Cheng, are you awake?", syn: "how are you feel sleepy sleepier drowsy", a: "“It's dark in the… in the paper room.” She finds Emily's hand and closes her eyes again." },
          { q: "Emily, did you notice anything?", syn: "family daughter seizure strange", a: "“No. I was awake the whole time. She lay there like now.”" }
        ],
        ex: [
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6), once you have said her name." },
          { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "1 of 3. Just after the second seizure it was none.", abn: true },
          { m: "Face, hands and eyes, watched for two minutes", syn: "seizure twitching automatisms staring observe", f: "Nothing moves that should not.", why: "It looked like this during the second seizure as well." },
          { m: "Pupils, and arms held out", syn: "pupil eyes anisocoria pronator drift weakness strength", f: "Pupils 3 mm, equal and brisk. The right palm turns in, as before.", abn: true }
        ] },
      { after: "p-drug", when: "Day 1 · 10:20", lead: "Wednesday morning, neuro step-down 5. The EEG is still running. Infectious Diseases is at the bedside, and the speech therapist comes at half past eleven.",
        hx: [
          { q: "Ms. Cheng, how was the night?", syn: "how are you feel now today sleep", a: "“Long. All the little… strings.” She touches the wires on her head." },
          { q: "Ask the nurse: any seizure since the night?", syn: "seizure seizures event happened staring jerking convulsion eeg anything", a: "“The EEG has not called again. Nobody saw the two in the night, so please don't ask me to swear.”" },
          { q: "David, is she better or worse?", syn: "change improving progress compared", a: "“The fever is lower. The words are the same.” He went home for four hours and came back with her glasses." },
          { q: "Emily, is she sleepier than yesterday?", syn: "sleepy drowsy drowsier fluctuating awake", a: "“She slept from four until seven. Now she tells everybody about the round.”" },
          { q: "Has she drunk anything?", syn: "water drink eat food thirst swallow urine", a: "The nurse: “Nothing by mouth yet. There is a cup for the test. She looks at it and leaves it where it is.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "37.9 °C, pulse 84, blood pressure 118/68, breathing 16, oxygen 97% on room air." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). Awake." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 54 seconds." },
          { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "2 of 3, the pen and the key.", abn: true },
          { m: "Arms out, palms up, eyes closed", syn: "pronator drift arm drift weakness strength power motor", f: "The right palm turns in later and less than yesterday.", abn: true },
          { m: "Fingers in each corner of the visual field", syn: "visual fields vision confrontation eyes", f: "The upper right corner is missing in both eyes, unchanged.", abn: true },
          { m: "Face, hands and eyes, watched for two minutes", syn: "seizure twitching automatisms staring observe", f: "Nothing moves that should not.", why: "It looked like this during the seizures of the night as well." },
          { m: "Is she still dry?", syn: "hydration dehydration dehydrated dry volume status tongue urine output", f: "Tongue moist, nail bed pink within 2 seconds. Pale urine, about 140 mL an hour." }
        ] }
    ],
    5: [
      { when: "Day 2 · 10:40", lead: "Thursday, neuro step-down 5. The EEG came off at nine. The reference laboratory has just called about the spare tube.",
        hx: [
          { q: "Ms. Cheng, how are you today?", syn: "how do you feel now better worse", a: "“The letters man is here.” David is standing in the door." },
          { q: "Ask the nurse: is she eating and drinking?", syn: "water drink eat food thirst swallow urine intake fluids", a: "“Soft food since yesterday noon, once I have put the spoon in her hand. The drip still runs, so I haven't counted the glasses.”" },
          { q: "David, is she better or worse?", syn: "change improving progress compared sleepier sleepy drowsy than yesterday", a: "“She laughed at something on the television, and it was funny. The words are the same.”" },
          { q: "Any more seizures?", syn: "seizure staring event convulsion eeg twitching", a: "The nurse: “Not one since early Wednesday. The technologist took the wires off at nine.”" },
          { q: "Emily, what do you want to know?", syn: "family question worry afraid contagious catching cause name", a: "“Does it have a name now? And did she catch it from the children?”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "37.5 °C, pulse 80, blood pressure 118/70, breathing 16, oxygen 98% on room air." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). Awake, curious about the visitors." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 50 seconds." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "2 of 8, the pen and the key, as on Tuesday.", abn: true },
          { m: "Repeating a sentence, and a command of three steps", syn: "repetition comprehension speech language", f: "Neither. She smiles and hands you the paper.", abn: true },
          { m: "Three words after two minutes", syn: "memory three words recall short term memory", f: "0 of 3.", abn: true },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "The right palm turns in a little. The upper right corner is still missing in both eyes.", abn: true },
          { m: "Is she dry?", syn: "hydration dehydration dehydrated dry volume status tongue urine output", f: "Tongue moist, urine pale. The saline runs at 100 mL an hour." }
        ] },
      { after: "p-route", when: "Day 3 · 11:00", lead: "Friday, neuro step-down 5. The evening team took the drip off yesterday at six, because she is eating. Acyclovir still runs every eight hours.",
        hx: [
          { q: "Ms. Cheng, are you thirsty?", syn: "water drink thirst dry how are you feel do you now", a: "“Yes. The… the window of it.” She looks at the jug on her tray and does not reach for it." },
          { q: "Ask the nurse: how much has she drunk since the drip came off?", syn: "fluid intake output urine pee void jug water balance eat drink", a: "“I put fresh water on her tray at seven. It's still there. She didn't say she was thirsty.” She looks at the chart. “One void since midnight.”" },
          { q: "Has anyone opened this morning's blood results?", syn: "labs blood creatinine kidney results morning", a: "The nurse scrolls down. “Drawn at ten past six, back since seven. It still says ‘new’.”" },
          { q: "David, is she better or worse?", syn: "change improving progress compared sleepier sleepy drowsy than yesterday", a: "“Better. She said ‘phone’ to my phone.” He thinks. “Quieter, though.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "37.4 °C, pulse 82, blood pressure 114/68, breathing 16, oxygen 98% on room air." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6)." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "3 of 8: the pen, the key and the phone.", abn: true },
          { m: "Three words after two minutes", syn: "memory three words recall short term memory", f: "0 of 3.", abn: true },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "The right palm turns in a little. The upper right corner is still missing in both eyes.", abn: true },
          { m: "Is she dry?", syn: "hydration dehydration dehydrated dry volume status tongue urine output kidneys", f: "Tongue dry in the middle again, nail bed pink after 3 seconds. In the pan 180 mL, dark.", abn: true, why: "Seventeen hours without the drip, and two doses of a drug that leaves through the kidneys. The number that says so has been in the chart since seven." }
        ] }
    ],
    6: [
      { when: "Day 4 · 08:10", lead: "Saturday, neuro step-down 5. The dose of 06:50 has run in. Her creatinine of this morning is 1.9 mg/dL.",
        hx: [
          { q: "Ms. Cheng, how are you?", syn: "how do you feel now today better worse", a: "“Tired. The round is… so long today.”" },
          { q: "Emily, has she been drinking?", syn: "water drink thirst jug glass eat fluid intake", a: "“That jug has not moved since Thursday. I thought you were measuring something.”" },
          { q: "Ask the nurse: how much urine?", syn: "urine output pee void bladder catheter", a: "“900 milliliters all day yesterday. Once this morning, not much, and dark.”" },
          { q: "Any painkiller, contrast or new drug since Thursday?", syn: "nsaid ibuprofen medicines medication new drugs vancomycin contrast", a: "The nurse: “No. The three antibiotics stopped on Thursday. Levetiracetam by mouth since last evening. Acyclovir every eight hours. That is all.”" },
          { q: "David, is she sleepier? Does she see things, does she jerk?", syn: "sleepy drowsy drowsier confused hallucinations jerks twitching change has she had any seizures seizure fit", a: "“No. She is awake. She is just quiet.”" },
          { q: "Does your back or your side hurt?", syn: "pain flank kidney headache", a: "She thinks about it and shakes her head." }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "37.2 °C, pulse 78, blood pressure 116/70, breathing 16, oxygen 98% on room air." },
          { m: "Is she dry?", syn: "hydration dehydration dehydrated dry volume status tongue orthostatic", f: "Tongue dry, neck veins flat, nail bed pink after 3 seconds. Sitting up: 104/66, and the pulse goes from 78 to 98.", abn: true, why: "The reason for the injury, and the way out of it." },
          { m: "Bladder and kidney angles", syn: "abdomen flank retention costovertebral", f: "Bladder not felt. No tenderness on either side." },
          { m: "Legs and lungs", syn: "edema swelling fluid overload chest", f: "No swelling. Clear to both bases." },
          { m: "Wrists bent back, then a loud clap", syn: "asterixis myoclonus jerks tremor flap", f: "No flap, no jerk.", why: "When acyclovir builds up in failing kidneys, people jerk, see things and become confused. Today she does none of it." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6)." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 49 seconds." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "3 of 8, as yesterday.", abn: true },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "The right palm turns in a little. The upper right corner is still missing in both eyes.", abn: true }
        ] },
      { after: "p-swell", when: "Day 7 · 15:25", lead: "Tuesday of the second week, neuro step-down 5. Since half past one she opens her eyes only when somebody speaks to her.",
        hx: [
          { q: "Ms. Cheng, can you hear me?", syn: "how are you feel", a: "She opens her eyes. “Later,” she says, and closes them." },
          { q: "David, when did this begin?", syn: "sleepier sleepy drowsy onset start change worse is she better or worse than yesterday", a: "“At noon she ate, and she named the spoon. At half past one she put it down and shut her eyes. Yesterday she walked the corridor with me.”" },
          { q: "Ask the nurse: any seizure, jerk or strange behavior?", syn: "seizure staring event convulsion hallucinations", a: "“No jerks, no staring, nothing she picks at. Just harder to wake.”" },
          { q: "Does anything hurt? Has she vomited?", syn: "pain head nausea does anything hurt", a: "She puts her hand on her forehead. She has not vomited." },
          { q: "Is she drinking, and is there urine?", syn: "water drink intake output pee kidney eating and drinking eat food", a: "The nurse: “A glass every hour until one o'clock. The drip runs at 125, and the pan fills.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen breathing", f: "37.4 °C, pulse 72, blood pressure 134/78, breathing 16 and regular, oxygen 97% on room air." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "13 (eyes 3, words 4, movement 6). Yesterday it was 14.", abn: true, why: "One point, and it is the point for the eyes. The change is what counts." },
          { m: "Pupils", syn: "pupil eyes anisocoria blown herniation", f: "3 mm, equal and brisk.", why: "If the swollen lobe presses on the nerve beside the brainstem, the pupil on that side widens. Look every hour." },
          { m: "Eye movements", syn: "gaze deviation nystagmus", f: "Full while she looks at you, no pull to one side." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "“December, November…” and she is asleep.", abn: true },
          { m: "Naming a pen, a key and a cup", syn: "naming objects name objects language aphasia words speech", f: "The pen. Then her eyes close.", abn: true },
          { m: "Arms out, palms up, eyes closed", syn: "pronator drift arm drift weakness strength power motor", f: "The right palm turns in, as in the first days.", abn: true },
          { m: "Neck, and a loud clap", syn: "neck stiffness meningism jerk myoclonus asterixis", f: "The neck bends freely. No flap, no jerk." },
          { m: "Visual field, and three words to remember", syn: "visual fields vision confrontation memory three words recall", f: "Not possible today. She closes her eyes before the second finger and before the third word.", abn: true }
        ] },
      { after: "p-trials", when: "Day 13 · 11:00", lead: "Monday. Her bag is packed for the rehabilitation hospital, and a thin line in her left arm goes with her.",
        hx: [
          { q: "Ms. Cheng, does anything hurt? Where are you going today?", syn: "how are you feel orientation do you now does anything hurt pain headache", a: "“To the… the practice place.” She is wearing her shoes. Nothing hurts: she shakes her head." },
          { q: "David, what will you watch for?", syn: "warning signs card family worry relapse", a: "He knows the card by heart and reads it out all the same. “No sleep, suspicious, fewer words, a fit, a fever. Come the same day.”" },
          { q: "Is she drinking enough?", syn: "water drink intake kidney urine thirst eating and drinking eat food", a: "“A glass an hour, into her hand,” says the nurse. “She empties every one.”" },
          { q: "Emily, is she better?", syn: "worse change improving sleepier sleepy memory is she better or worse than yesterday", a: "“She is awake all day, and I understand her. She asked me three times this morning when I would come.”" },
          { q: "Any more seizures?", syn: "has she had any seizures seizure staring event convulsion twitching fit", a: "The nurse: “None since that first Wednesday.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "36.8 °C, pulse 74, blood pressure 118/70, breathing 14, oxygen 99% on room air." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "5 of 8.", abn: true },
          { m: "Repeating sentences, and commands of three steps", syn: "repetition comprehension speech language", f: "One of three, and one of three.", abn: true },
          { m: "Three words after two minutes", syn: "memory three words recall short term memory", f: "0 of 3.", abn: true },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "No drift. The upper right corner is still missing in both eyes.", abn: true },
          { m: "Walk down the corridor and back", syn: "gait walking navigation", f: "She walks well and alone, and she gets lost.", abn: true },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status pupils pupil", f: "14 (eyes 4, words 4, movement 6). Awake all day. Pupils 3 mm, equal and brisk." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 46 seconds." }
        ] }
    ],
    7: { when: "Day 35 · 14:00", lead: "The emergency department again, five weeks after the first illness. She walks up and down between the bed and the curtain.",
      hx: [
        { id: "w5-why", q: "Ms. Cheng, what brought you here today?", syn: "how are you how do you feel now again does anything hurt pain", a: "She looks behind the curtain before she answers. “It's from the school.” She means the sandwich on the tray. She pushes it away." },
        { id: "w5-who", q: "Ms. Cheng, who is this man beside you?", syn: "recognize husband david delusion suspicious paranoid afraid hallucinations seeing things", a: "“He is wearing David.” She does not take her eyes off him." },
        { id: "w5-days", q: "David, tell me about the last days", syn: "when start timeline change worse better sleep sleepier onset what happened is she better or worse than yesterday", a: "“She was doing well. Six of the eight things on your list. Sunday she stopped sleeping, and she hasn't slept since. Monday at four in the morning she had every book off the shelves.” He waits. “She hardly talks. And she won't eat what I cook.”" },
        { id: "w5-fever", q: "Any fever, headache, seizure, missed pill or new medicine?", syn: "temperature convulsion levetiracetam keppra drugs alcohol medication", a: "“No fever, I measure every evening. No fit. The seizure pill at eight and at eight, she hasn't missed one. Nothing new.”" },
        { id: "w5-safe", q: "Has she tried to leave, or to hurt herself or anyone?", syn: "safe danger suicide violence harm wander", a: "“No. She walks. She pulled her arm away when I gave her the tea, that's all.”" },
        { id: "w5-fear", q: "David, what are you afraid of?", syn: "worry worried scared hope what does the family want to know question", a: "“That it is back.” He takes a card out of his shirt pocket and lays it on the bed." },
        { q: "Is she eating and drinking?", syn: "water drink eat food thirst appetite", a: "David: “Nothing to eat since yesterday. It is from the school, she says. Water she takes from my glass, after I have drunk from it.”" }
      ],
      ex: [
        { id: "w5-vitals", m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "37.2 °C, pulse 112, blood pressure 148/92, breathing 20, oxygen 98% on room air.", abn: true },
        { id: "w5-months", m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "“December, November, October.” Then she looks at the curtain. Three times the same.", abn: true, why: "On Day 0 she said all twelve. Her attention fails now, and you know that this is new because somebody wrote down the first result." },
        { id: "w5-name", m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "4 of 8. A week ago it was 6.", abn: true },
        { id: "w5-speech", m: "Talking, repeating, following commands", syn: "speech language aphasia comprehension repetition", f: "Few words, long gaps, and what she says does not hang together. One of three sentences repeated, one of three three-step commands. A week ago it was two and two.", abn: true },
        { id: "w5-recall", m: "Three words after two minutes", syn: "memory three words recall short term memory", f: "0 of 3, as at every visit.", abn: true },
        { id: "w5-moves", m: "Face, mouth and limbs at rest, and the tone", syn: "dyskinesia chorea catatonia rigidity waxy movements", f: "No chewing, no grimacing, no writhing. No rigidity, no frozen posture. She paces.", why: "Write it down, as somebody did on Day 0. If her face or her hands begin to move by themselves, you will know the day." },
        { id: "w5-field", m: "Visual field and arms held out", syn: "visual fields vision confrontation pronator drift arm drift arms out palms up strength weakness", f: "The upper right corner is still missing in both eyes, and nothing else has gone. No drift, full strength.", abn: true },
        { id: "w5-neck", m: "Neck, skin and throat", syn: "neck stiffness meningism rash", f: "The neck bends freely. No rash, no blisters." },
        { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "14 (eyes 4, words 4, movement 6). Wide awake. Her eyes go to every step in the hallway." },
        { m: "Pupils and eye movements", syn: "pupil gaze nystagmus", f: "Pupils 4 mm, equal and brisk. Full movements." }
      ] },
    8: [
      { when: "Day 48 · 11:00", lead: "The neurology ward. Behind her are five days of steroid and immunoglobulin, and a first dose of rituximab. She is going home today.",
        hx: [
          { q: "Ms. Cheng, who is this man beside you?", syn: "recognize husband david delusion suspicious how are you feel", a: "“David.” She is surprised that anyone would ask." },
          { q: "David, how are the nights?", syn: "sleep sleepier better worse change evening suspicious", a: "“Five hours, sometimes six. In the evening she still asks who has cooked.”" },
          { q: "And if it begins again?", syn: "relapse warning signs card worry afraid what does the family want to know question", a: "He pats his shirt pocket." },
          { q: "Ms. Cheng, how do you feel now? Does anything hurt?", syn: "how are you today pain headache", a: "“Home. I feel… home.” She picks up her bag. Nothing hurts." },
          { q: "Ask the nurse: any seizures, and is she eating and drinking?", syn: "has she had any seizures seizure convulsion fit water drink eat food thirst", a: "“No seizure. She eats what David brings. She drinks when the glass is in her hand.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "36.9 °C, pulse 80, blood pressure 122/74, breathing 14, oxygen 99% on room air." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve again, 58 seconds." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "7 of 8.", abn: true },
          { m: "Three words after two minutes", syn: "memory three words recall short term memory", f: "0 of 3.", abn: true },
          { m: "Face, mouth and limbs at rest", syn: "dyskinesia chorea catatonia movements agitation", f: "Nothing moves by itself. She sits still and listens." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "15 (eyes 4, words 5, movement 6). She answers in sentences now." },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "No drift. The upper right corner is still missing in both eyes.", abn: true },
          { m: "Pupils, neck and skin", syn: "pupil eyes neck stiffness meningism rash", f: "Pupils 3 mm, equal and brisk. The neck bends freely. No rash." }
        ] },
      { after: "p-clinic", when: "Month 6", lead: "The neurology clinic, six months after the first page. She has come with David, and a notebook.",
        hx: [
          { q: "Ms. Cheng, how are you? Does anything hurt?", syn: "how do you feel today work library now does anything hurt pain", a: "“I'm fine. Nothing hurts.” She looks at her notebook. “I read to the kindergarten this morning.”" },
          { q: "What do you remember of January?", syn: "memory hospital remember illness", a: "“I don't remember it. I have it written down.”" },
          { q: "David, and how are you?", syn: "caregiver carer tired burden husband", a: "“Tired.” He does the pills and the stove. “She makes lists about the lists.”" },
          { q: "Sleep, strange ideas, seizures, fever?", syn: "relapse suspicious insomnia seizure convulsion sleepy is she better or worse has she had any seizures", a: "“She sleeps. None of the others. The words came back, and the days do not stay.”" },
          { q: "Does she drive?", syn: "car driving license", a: "“No. Her key is on my ring.”" },
          { q: "Is she eating and drinking?", syn: "water drink eat food thirst appetite", a: "David: “The alarm on her phone says lunch, and then she has lunch. The glass stands next to the phone.”" }
        ],
        ex: [
          { m: "Vital signs", syn: "temperature blood pressure pulse fever heart rate oxygen", f: "36.6 °C, pulse 70, blood pressure 116/70, breathing 14, oxygen 99% on room air." },
          { m: "Attention: the months backward again", syn: "months backward months of the year backwards attention test concentration delirium CAM", f: "All twelve, 34 seconds." },
          { m: "The same eight objects", syn: "naming objects name objects language aphasia words speech", f: "8 of 8. She reaches for one of them and finds it." },
          { m: "Repeating sentences, and commands of three steps", syn: "repetition comprehension speech language", f: "Three of three, and three of three." },
          { m: "Three words after five minutes", syn: "memory three words recall short term memory", f: "0 of 3. From a list she recognizes 2 of 3.", abn: true },
          { m: "Smell, one nostril at a time", syn: "olfaction coffee", f: "She recognizes coffee with either nostril." },
          { m: "Arms out, and the visual field", syn: "pronator drift arm drift weakness strength visual fields visual field vision confrontation", f: "No drift. A small loss in the upper right corner of both eyes, smaller than in January.", abn: true },
          { m: "Walk to the waiting room and back", syn: "gait walking navigation", f: "She walks normally and finds the way." },
          { m: "Alertness and coma score", syn: "level of consciousness glasgow coma scale GCS awake alert sleepy drowsy mental status", f: "15 (eyes 4, words 5, movement 6). Pupils equal and brisk." }
        ] }
    ]
  },
  /* good: true = it has to stop; false = it goes on, and the engine says so before the text */
  stops: [
    { id: "st-haldol", med: "Haloperidol 0.5 mg IV as needed for agitation", syn: "haldol antipsychotic neuroleptic prn", phase: 1, until: 3, good: true, text: "Right, and before the first dose. She is calm. It would blur the examination that matters today, and it can make a seizure more likely." },
    { id: "st-enox", med: "Enoxaparin 40 mg SC once a day", syn: "lovenox clot prevention vte blood thinner anticoagulant lmwh hold", phase: 1, until: 3, good: true, text: "Right: hold tonight's dose, she may need a lumbar puncture today. The last dose was on Monday at 21:00. The US label asks for at least 12 hours between 40 mg and a catheter near the spinal cord[@EnoxLabel], and the same distance is used for this needle. Compression sleeves until then." },
    { id: "st-cef1", med: "Ceftriaxone 1 g IV once a day (for the urine)", syn: "antibiotic rocephin uti", phase: 1, until: 3, good: true, text: "Right for the urine: open the culture, it is contaminated. It is not the last word on antibiotics. Until somebody has seen her spinal fluid she needs four times this daily dose." },
    { id: "st-levo", med: "Levothyroxine 88 mcg every morning", syn: "synthroid thyroid", phase: 1, good: false, text: "The same dose for six years, with a normal thyroid test in September. It causes neither a fever nor wrong words." },
    { id: "st-apap", med: "Acetaminophen as needed", syn: "tylenol paracetamol", phase: 1, until: 6, good: false, text: "It eases the headache and the fever. Write down when it was given, so that nobody mistakes three cooler hours for a cure." },
    { id: "st-acv", med: "Acyclovir 570 mg IV every 8 h", syn: "antiviral zovirax", phase: 2, after: "p-hour", until: 5, good: false, text: "Three things have to be true first: a negative PCR on a test that can find the virus you are treating, a normal cell count, and no change in the temporal lobe on MRI[@Granerod2026a]. Count how many of them you have." },
    { id: "st-acv5", med: "Acyclovir 570 mg IV every 8 h", syn: "antiviral zovirax", phase: 5, until: 6, good: false, text: "The cause has a name, so the question is only how long: at least 14 days from the first dose, and 21 if she is slow to recover[@Granerod2026a]." },
    { id: "st-acv6", med: "Acyclovir 570 mg IV", syn: "antiviral zovirax", phase: 6, until: 7, good: false, text: "The virus is still there, and she has no other drug against it. What else can you change for the kidneys?" },
    { id: "st-acv7", med: "Acyclovir 570 mg IV every 8 h (week 5)", syn: "antiviral zovirax", phase: 7, after: "p-week5", until: 8, good: false, text: "It covers a return of the virus until the PCR on today's fluid is back. That is rare, and only the test can say so." },
    { id: "st-mivf", med: "Saline 100 mL an hour", syn: "iv fluid fluids maintenance drip sodium chloride", phase: 3, until: "p-route", good: false, text: "Acyclovir leaves through the kidneys, and in dry kidneys it forms crystals[@AcycloLabel]. The water runs as long as the drug does, unless somebody counts what she drinks." },
    { id: "st-mivf6", med: "Saline 125 mL an hour", syn: "iv fluid fluids maintenance drip sodium chloride", phase: 6, after: "p-kidney", until: "p-trials", good: false, text: "Now it is the treatment. It ends when the creatinine is back and somebody has counted enough glasses." },
    { id: "st-cef2", med: "Ceftriaxone 2 g IV every 12 h", syn: "antibiotic antibiotics rocephin meningitis", phase: 3, until: 5, good: false, text: "The cultures have to be quiet for 48 hours first, until Thursday at 16:30. Two days of ceftriaxone can make the fluid of a bacterial meningitis look better than it is[@Nigrovic2008]." },
    { id: "st-ampi", med: "Ampicillin 2 g IV every 4 h", syn: "antibiotic antibiotics listeria", phase: 3, after: ["p-csf", "lp"], until: 5, good: false, text: "It covers Listeria until the cultures have been quiet for 48 hours, on Thursday at 16:30." },
    { id: "st-vanc", med: "Vancomycin 1,000 mg IV every 12 h", syn: "antibiotic antibiotics", phase: 3, after: ["p-csf", "lp"], until: 5, good: false, text: "Until Thursday at 16:30, when the cultures have been quiet for 48 hours, and not a day longer: it burdens the kidneys. A level is due before the fourth dose." },
    { id: "st-cef5", med: "Ceftriaxone 2 g IV every 12 h", syn: "antibiotic antibiotics rocephin", phase: 5, until: 6, good: true, is: "tx-abx-stop", text: "Right, this afternoon: at 16:30 the cultures have been quiet for 48 hours, and the cause has a name." },
    { id: "st-ampi5", med: "Ampicillin 2 g IV every 4 h", syn: "antibiotic antibiotics listeria", phase: 5, until: 6, good: true, is: "tx-abx-stop", text: "Right, with the other two." },
    { id: "st-vanc5", med: "Vancomycin 1,000 mg IV every 12 h", syn: "antibiotic antibiotics", phase: 5, until: 6, good: true, is: "tx-abx-stop", text: "Right, and the first of the three to go: it burdens the kidneys." },
    { id: "st-lev", med: "Levetiracetam every 12 h", syn: "keppra seizure anticonvulsant antiseizure", phase: 3, after: ["p-csf", "lp"], until: 7, good: false, text: "She has had at least four seizures, and what causes them is still there. The dose follows her kidneys. Ask again at the one-year visit." },
    { id: "st-lev7", med: "Levetiracetam 750 mg twice a day", syn: "keppra seizure anticonvulsant antiseizure", phase: 7, good: false, text: "It can make people irritable. It does not take away names and months. Her seizures were real; look at it again once she is calm." },
    { id: "st-hep", med: "Heparin 5,000 units SC every 8 h", syn: "clot prevention vte blood thinner anticoagulant", phase: 4, after: "p-drug", until: 7, good: false, text: "It pauses for some hours before a lumbar puncture and goes on after it. She is feverish, has a line in each arm and spends most of the day in bed." }
  ]
});
