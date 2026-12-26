/* Asked and examined again in later phases, and the drugs that can be stopped. Values are those of the notes, the flowsheets and the medication record; what was added here stands in dossiers/park.facts.md section 11.
   Before phase 5 nothing names the disease. */
CASEPACK({ id: "park",
  now: {
    2: { when: "Day 0 · 10:10", after: "p-orders", lead: "The examination is done. He sits by the wall again, tie straight, belt on. Comfort has her handbag on her knees.",
      hx: [
        { q: "Do you still want the operation on Day 37?", syn: "surgery stimulation dbs decide consent cancel", a: "“If it does what the tablets do, it will do nothing.” He thinks for three seconds. “Not before somebody has checked the working.”" },
        { q: "Please stop driving today. Do you understand why?", syn: "drive car keys license road church", a: "“Because I cannot look down. And because my foot does not ask me first.” He takes the keys out of his jacket and gives them to Comfort. “The choir has a van.”" },
        { q: "Will you leave out the sleeping tablets from the shelf?", syn: "diphenhydramine benadryl sleep aid over the counter otc stop", a: "Comfort has already taken the box out of her handbag. “I thought that what needs no prescription can do no harm.”" },
        { q: "What do you want to know today?", syn: "questions ask diagnosis what is it tell me worried", a: "“What it is. And whether it will take my Saturdays.” You say that you doubt it is Parkinson disease. “Show your working,” he says." },
        { q: "(To his wife) And how are you holding up?", syn: "caregiver wife comfort tired burden back help", a: "“I am fine.” You ask again. “I am fine.” The third time she puts a hand on the small of her back." },
        { q: "How do you feel after all these tests?", syn: "tired dizzy pain wrist now", a: "“Tired in the neck. The wrist is a two. I am not dizzy.”" }
      ],
      ex: [
        { m: "Fast looks up and down, once more", syn: "saccades vertical eyes eye movements again", f: "The same: up a little slow, down slow and short. You still see the eyes travel.", abn: true, ev: ["e_vert_sacc_slow"] },
        { m: "Fast looks to the sides, for comparison", syn: "saccades horizontal", f: "Quick, both ways.", ev: ["e_horiz_ok"] },
        { m: "Finger taps, two hours after his tablet", syn: "bradykinesia hand tapping", f: "Small, fast, no fading, right and left. The tablet of eight o’clock has changed nothing you can see.", abn: true, ev: ["e_tap_nodec"] },
        { m: "Watch him get up without being asked", syn: "chair rising stand up", f: "On his feet before you have finished the sentence, and back in the chair a second later. The third time this morning.", abn: true, ev: ["e_chair_rise"] },
        { m: "The brisk pull", syn: "pull test balance retropulsion postural", f: "Not done. He went over like a plank on the gentle one.", abn: true, ev: ["e_pull_fall"] },
        { m: "One line of the card at eye level, then on his lap", syn: "reading vision acuity near", f: "Reads it at eye level. On his lap he loses it.", abn: true, ev: ["e_down_range"] },
        { m: "Pressure, seated", syn: "blood pressure vitals pulse", f: "136/80 in the right arm, 134/80 in the left." }
      ] },

    3: [
      { when: "Day 14 · 07:50", after: "p-q6", lead: "He has come without his morning tablet, as asked. The last one was at eight last night. He walks behind the new front-wheeled walker, with Comfort’s hand on the belt.",
        hx: [
          { q: "What do you feel without the tablet?", syn: "how are you now feel levodopa off without withdrawal worse stiff", a: "“I feel an alarm that did not ring.” Nothing else." },
          { q: "Have you fallen since we met?", syn: "falls fall fell since last visit", a: "“Once. Onto the bed.” No injury. Since the walker came, a week ago, not at all." },
          { q: "How do you sleep without the sleeping tablets?", syn: "sleep insomnia night diphenhydramine", a: "“As before. Ten to three, and then sums.”" },
          { q: "How is it at the table, now that the plate stands on a box?", syn: "eating food swallow cough plate meals", a: "Comfort: “He eats the near half as well. I had stopped cooking for it.” Water still makes him cough." },
          { q: "What did you hear from the surgeon?", syn: "operation surgery dbs date", a: "“Nothing yet. The date stands on the kitchen calendar, with a question mark.”" }
        ],
        ex: [
          { m: "Motor score, twelve hours without levodopa", syn: "updrs part III rating scale off", f: "36 points of 132. On Day 0, with the tablet, it was 34.", abn: true },
          { m: "Fast looks up and down", syn: "saccades vertical eyes eye movements", f: "As on Day 0: down slow and short.", abn: true, ev: ["e_vert_sacc_slow"] },
          { m: "Neck and limbs", syn: "tone rigidity stiffness", f: "Neck 3 of 4, limbs 1 of 4, right equal to left.", abn: true, ev: ["e_neck_axial"] },
          { m: "Ten meters with the walker, and a turn", syn: "gait walk turning pivot", f: "Ten meters in 9.9 seconds. He turns in a wide half circle when he is reminded, and on one foot when he is not.", abn: true, ev: ["e_turn_fast"] },
          { m: "Pressure and pulse, lying", syn: "blood pressure vitals", f: "142/84, 70 a minute." },
          { m: "Left wrist", syn: "fracture pain splint", f: "Pain 1 of 10. Fingers move fully." }
        ] },
      { when: "Day 14 · 10:30", after: "p-offon", lead: "Two and a half hours after 375 mg of levodopa, half more than his usual dose. The test is over.",
        hx: [
          { q: "Did the tablet this morning do anything?", syn: "how are you now change after the tablet levodopa test response better effect help", a: "“Nothing that I could plot.” Comfort had been asked to say when she sees a change: “The same man.”", ev: ["h_levo_none"] },
          { q: "Were you sick, or dizzy?", syn: "nausea side effects dyskinesia vomiting", a: "“Neither.” No extra movements either." },
          { q: "How much do you want to hear today?", syn: "diagnosis name tell truth know prognosis", a: "“I have had one wrong answer already. Check your working. When you have the answer, sit us all down and tell me then.”" },
          { q: "If the operation cannot help, is there something you would miss?", syn: "surgery dbs hope disappointed stimulation", a: "“The blackboard.” The therapist has put a small one beside his chair, at the height of his eyes. “It will do for Efua.”" }
        ],
        ex: [
          { m: "Motor score, 90 minutes after 375 mg", syn: "updrs part III rating scale on", f: "34 points. Before the tablet it was 36. The two points are in the toe taps.", abn: true },
          { m: "Fast looks up and down", syn: "saccades vertical eyes eye movements", f: "Unchanged. The tablet has not reached them.", abn: true, ev: ["e_vert_sacc_slow"] },
          { m: "Getting up, arms crossed", syn: "chair rising stand", f: "Up in one jump and back. Unchanged.", abn: true, ev: ["e_chair_rise"] },
          { m: "Ten meters", syn: "gait walk", f: "9.7 seconds.", abn: true, ev: ["e_gait_upright"] },
          { m: "The gentle pull, two people ready", syn: "pull test balance postural retropulsion", f: "No step, no arms. Caught.", abn: true, ev: ["e_pull_fall"] },
          { m: "Pressure lying, and after three minutes on his feet", syn: "orthostatic blood pressure standing", f: "136/80 and 130/78. Not dizzy.", ev: ["e_bp_ok"] }
        ] }
    ],

    4: [
      { when: "Day 21 · 15:10", after: "p-pet", lead: "An hour and a half after the lumbar puncture. He sits in the clinic with a cup of thickened tea. He takes three tablets of levodopa a day now, not four.",
        hx: [
          { q: "Any headache, any pain in the legs?", syn: "how are you now feel lumbar puncture headache back pain spinal tap", a: "“No. I reached two hundred and eleven.” He had counted prime numbers aloud." },
          { q: "One tablet less since last week. Do you notice it?", syn: "levodopa taper withdrawal worse", a: "“I notice the alarm. It rings three times.” Comfort sees no difference." },
          { q: "How do you like the thickened drinks?", syn: "swallow drink liquids cough", a: "“Paint,” he says. Comfort: “But he coughs less.”" },
          { q: "The operating room has been given back. How is that for you?", syn: "operation surgery dbs cancelled disappointed", a: "“Somebody else will need the room.” After a while: “I had already told Efua about the battery.”" }
        ],
        ex: [
          { m: "Back and legs after the puncture", syn: "lumbar puncture site strength", f: "Dressing dry. No pain down the legs, full strength." },
          { m: "Pulse and pressure, seated", syn: "vitals blood pressure", f: "70 a minute, 134/80." },
          { m: "Voice before and after a sip", syn: "swallow wet voice speech", f: "Low and slow. Clear after thickened tea with the chin down, wet after a sip of water.", abn: true, ev: ["h_dysphagia"] },
          { m: "Finger taps, on 750 mg a day", syn: "bradykinesia hand tapping", f: "Small, fast, no fading. As before.", abn: true, ev: ["e_tap_nodec"] },
          { m: "Fast looks up and down", syn: "saccades vertical eyes eye movements", f: "Unchanged.", abn: true, ev: ["e_vert_sacc_slow"] },
          { m: "Getting up", syn: "chair rising stand", f: "Two people, a belt, and a count aloud to three. He goes on two.", abn: true, ev: ["e_chair_rise"] }
        ] },
      { when: "Day 50 · 11:00", after: "p-taper", lead: "Comfort rang last night. He takes one tablet of levodopa a day, 250 mg, since Day 42.",
        hx: [
          { q: "What has changed at night?", syn: "how are you now feel turn over in bed slower night worse", a: "“The blanket is winning.” Comfort: “For two nights he starts to turn and stops halfway.” By day neither of them has noticed anything." },
          { q: "Walking, getting up, voice, eating, mood: is any of it worse?", syn: "falls speech swallow lost", a: "“No,” five times, each after a pause." },
          { q: "Fever, confusion, sudden stiffness?", syn: "withdrawal malignant temperature confused", a: "None. He did the church accounts yesterday, and they balanced." },
          { q: "Is anything new at home?", syn: "changed bedroom blanket new", a: "Comfort: “The cold. I put the winter blanket on the bed two nights ago.” She hears it as she says it." }
        ],
        ex: [
          { id: "d50-score", m: "Motor score, the same examiner, the same order", syn: "updrs part III rating scale", f: "36. On Day 14, before the tablet, it was 36.", abn: true, why: "The scale that did not move when levodopa was given does not move when it is taken away." },
          { id: "d50-tone", m: "Neck and limbs", syn: "tone rigidity stiffness", f: "Neck 3 of 4, limbs 1 of 4. No stiffer.", abn: true },
          { id: "d50-turn", m: "Let him turn over on the couch, both ways, without a blanket", syn: "bed mobility roll turning", f: "To the left and to the right without help, slowly, as he turned on Day 0." },
          { id: "d50-chair", m: "Getting up, and one turn", syn: "chair gait walk", f: "Unchanged.", abn: true },
          { id: "d50-eyes", m: "Fast looks up and down", syn: "saccades vertical eyes eye movements", f: "Unchanged.", abn: true },
          { id: "d50-gen", m: "Temperature, pulse, wakefulness", syn: "fever vitals confusion", f: "No fever, pulse regular, clear." }
        ] }
    ],

    5: [
      { when: "Month 3 · 14:50", after: "p-family", lead: "The family room, after the conversation. Nobody is in a hurry.",
        hx: [
          { q: "What have you taken in?", syn: "how are you now feel understand explain understood diagnosis", a: "“One illness, not four. It sits at the top of the brainstem. It has a name that I can spell.”" },
          { q: "What is your first question?", syn: "questions prognosis how long live time", a: "“Give me the number, and then give me the error on the number.”" },
          { q: "How often do you laugh or cry against your will?", syn: "laughing crying tears pseudobulbar emotional", a: "“Every day. It passes over my face like weather.” He does not feel sad while it lasts.", ev: ["h_pba"] },
          { q: "How many falls since we first met?", syn: "fall falls fell", a: "Comfort has the calendar: six in three months. Nine in the three months before." },
          { q: "Do you miss the levodopa?", syn: "tablets stopped worse", a: "“I miss the alarm. It gave the day four corners.”" },
          { q: "(To Abena) What do you need to know?", syn: "daughter nurse inherited family genetic", a: "“Whether it runs in the family. For me, and for Efua.” It almost never does." }
        ],
        ex: [
          { m: "Rating scale of his disease, 28 items", syn: "psprs rating scale score", f: "33 of 100: daily life 7, thinking 4, speech and swallowing 3, eyes 5, limbs 3, gait and trunk 11.", abn: true },
          { m: "Motor score without levodopa", syn: "updrs part III", f: "37. On Day 14 it was 36. The extra point is speech.", abn: true },
          { m: "Fast looks down, and the head tipped back", syn: "saccades vertical eyes eye movements dolls", f: "Down slow and short. The head tipped back still brings the eyes all the way.", abn: true },
          { m: "Thinking", syn: "moca mmse memory cognition mental status", f: "MoCA 22 of 30 again, MMSE 26 of 30.", abn: true },
          { m: "Capacity: tell me back what you have decided", syn: "decision capacity consent", f: "He repeats both sides of it, in his own order, after three seconds." },
          { m: "Weight, pulse and pressure", syn: "vitals blood pressure weight", f: "71.8 kg, 1.2 kg less than on Day 0. 74 a minute, 136/82.", abn: true }
        ] },
      { when: "Day 148 · 03:00", after: "p-amant", lead: "The night line. You cannot see him. Comfort holds the telephone, his boxes in front of her: “Which one do I leave out in the morning?” Ask her what you need to know. Then stop a drug, with the button in the medication list, before you let time go on.",
        hx: [
          { q: "What is he doing?", syn: "happening confused behavior", a: "“He is dressed. He has his tie on. He is looking for his lesson plans.”" },
          { q: "May I speak to him?", syn: "how are you now talk phone orientation", a: "A long breath. “Fourth period. They are waiting.” He knows her, and he does not know that it is night." },
          { q: "Fever, cough, a fall, pain, a full bladder?", syn: "infection temperature urine head injury", a: "“No fever, I have measured. No fall. He went to the bathroom as always.”" },
          { q: "Has anything in his medicines changed?", syn: "drugs tablets new dose amantadine", a: "She reads from the box. “The amantadine. One in the morning since four weeks, and two a day for the last two.” The capsule against the crying he has taken for eight weeks." },
          { q: "Does he walk any better on the amantadine?", syn: "gait falls effect benefit help", a: "“No,” she says at once." }
        ],
        ex: [
          { m: "Listen to his voice on the telephone", syn: "speech talk", f: "The growl, slow and clear. He is awake and in good spirits. He asks who will take the class.", abn: true },
          { m: "Ask Comfort to count his breaths", syn: "respiration breathing", f: "Fourteen in a minute, quiet." }
        ] },
      { when: "Month 12", after: "p-care", lead: "First the night of Day 148: amantadine, the newest drug, went down to one in the morning and ended on Day 151, and on Day 154 he was clear. The capsule against the crying stayed. Now, in month 12, his lids have closed on him for a month.",
        hx: [
          { q: "What happens with your eyes?", syn: "how are you now lids eyelids shut closed open", a: "“I blink, and the curtain stays down.” Up to a minute. Comfort lifts the lids with her thumb." },
          { q: "How do you get about?", syn: "walking walker wheelchair chair falls", a: "The walker indoors with somebody beside him, a transport chair outdoors since month 9. Five falls in three months. The bed stands downstairs." },
          { q: "How long is a meal?", syn: "what have you eaten eat swallow eating food weight", a: "Comfort: “Long. Soft food, small spoon. I say swallow, and he swallows.”" },
          { q: "How are the spells of crying?", syn: "laughing tears pseudobulbar", a: "“Once a week. Twice, if there are advertisements.”" },
          { q: "What is still good?", syn: "enjoy hope saturday mood", a: "“Saturdays.”" }
        ],
        ex: [
          { m: "“Shut your eyes. Now open.”", syn: "eyelid opening apraxia lids blepharospasm", f: "The lids stay down. He raises his brows as high as they go, and nothing opens for forty seconds. No squeezing.", abn: true, why: "The muscle that lifts the lid is not weak. The order to let go does not arrive. Five days after small doses of botulinum toxin close to the lashes the lids open again." },
          { m: "Rating scale of his disease", syn: "psprs score", f: "41 of 100, against 33 nine months ago.", abn: true },
          { m: "Fast looks up and down", syn: "saccades vertical eyes eye movements", f: "Slower than a year ago, and shorter. The head tipped back still helps.", abn: true },
          { m: "Speech", syn: "voice dysarthria", f: "Low and slow. A stranger has to ask twice.", abn: true },
          { m: "Weight, pulse and pressure", syn: "vitals", f: "68.4 kg, 78 a minute, 128/78.", abn: true },
          { m: "Lungs", syn: "chest breath sounds", f: "Clear." }
        ] },
      { when: "Month 18 · 10:00", after: "p-q8", lead: "He answers on a letter board, held at the height of his eyes. Give him the time.",
        hx: [
          { q: "What do you want?", syn: "wish goals matters most", a: "SATURDAYS. Then: NO TUBE. He looks at Comfort until she nods." },
          { q: "Are you in pain?", syn: "how are you now feel hurt pain comfort", a: "NO. Then: NECK, and half a smile that takes a while." },
          { q: "What are you afraid of?", syn: "fear worried scared", a: "He had said it on the first day: that she is under him when he falls. NOT NOW, he spells. Somebody else catches him five mornings a week." },
          { q: "(To Comfort) Do you sleep?", syn: "wife caregiver tired help", a: "“Abena takes Sundays. On Sundays I sleep.”" },
          { q: "How long is a meal?", syn: "what have you eaten eat eating swallow food choke", a: "An hour. He coughs less than he should." }
        ],
        ex: [
          { m: "Rating scale of his disease", syn: "psprs score", f: "47 of 100: daily life 11, thinking 5, speech and swallowing 5, eyes 9, limbs 4, gait and trunk 13.", abn: true },
          { m: "Speech", syn: "voice dysarthria words", f: "About half of his words can be understood. He understands every one of yours.", abn: true },
          { m: "Letter board on his lap, then at eye level", syn: "communication eyes downgaze", f: "On his lap it is useless. At eye level he points without a mistake.", abn: true },
          { m: "Getting up", syn: "stand transfer wheelchair walk", f: "Two people. He still tries it alone.", abn: true },
          { m: "Lids", syn: "eyelid opening", f: "Open. The last injection is ten weeks old." },
          { m: "Weight, pulse, pressure, saturation", syn: "vitals oxygen", f: "65.0 kg, 8 kg less than on Day 0. 80 a minute, 122/74, 95% on room air.", abn: true },
          { m: "Capacity: the two roads, told back", syn: "decision capacity consent tube", f: "He spells both of them, with what each one costs. It takes eleven minutes. A week ago he said the same." }
        ] }
    ]
  },

  /* Harmful first. The others are what a careful person might stop for a good reason and should not. */
  stops: [
    { id: "st-diphen", med: "Anything he takes from the shelf, without a prescription", syn: "diphenhydramine benadryl sleep aid sleeping tablet pill over the counter otc antihistamine", phase: 1, until: 3, good: true,
      text: "Right, and on the first day. It is diphenhydramine 25 mg, two or three nights a week for four months, and it is on no list: his wife knows of it, and so does the pharmacist. It clouds thinking, dries the mouth, holds back the bladder and adds to falls[@Beers2023]. The box goes into the bin, and the card in the handbag gets one more line." },
    { id: "st-amant", med: "Amantadine 100 mg, once a day from Day 120, twice a day from Day 134", syn: "symmetrel newest drug twice daily", phase: 5, after: "p-amant", until: "p-care", good: true,
      text: "Right. It came last, the dose was doubled two weeks ago, and it has done nothing for his walking. It blocks the same receptor as the dextromethorphan in his capsule, so the two add up. One a day for three days, then none. On Day 154 he is clear." },
    { id: "st-ldopa", med: "Carbidopa/levodopa, all of it from one day to the next", syn: "sinemet levodopa parkinson tablets", phase: 1, until: 5, good: false,
      text: "Never from one day to the next: fever, rigidity and confusion can follow[@LabelLevodopa2026]. And not before it has been tested once, with a score before and after one dose, while he still takes it. After that, one tablet less every two weeks.", byPhase: { 4: { text: "Never from one day to the next: fever, rigidity and confusion can follow[@LabelLevodopa2026]. The taper is running, one tablet less every two weeks, and each step waits until the last one has cost him nothing." } } },
    { id: "st-dxm", med: "Dextromethorphan/quinidine 20/10 mg, once a day from Day 92, twice a day from Day 99", syn: "nuedexta capsule crying pseudobulbar", phase: 5, after: "p-amant", good: false,
      text: "Not this one. The crying has become rare on it, and he took the capsule for four weeks without trouble before the other drug was added. When two drugs clash, the one that has done nothing goes." },
    { id: "st-amlo", med: "Amlodipine 5 mg in the morning", syn: "norvasc blood pressure antihypertensive", phase: 1, good: false,
      text: "Measure before you stop it: lying, then one and three minutes on his feet. If the pressure does not fall, the tablet is not why he does. He has taken a drug for it since he was 55 and has never had a stroke." },
    { id: "st-atorva", med: "Atorvastatin 20 mg at night", syn: "lipitor statin cholesterol", phase: 1, good: false,
      text: "It has nothing to do with his falls. Ask again in a year what he still gains from it." },
    { id: "st-apap", med: "Acetaminophen for the wrist, some evenings", syn: "tylenol paracetamol painkiller", phase: 1, good: false,
      text: "Leave it. It is the one painkiller that neither clouds him nor hurts his stomach and kidneys." },
    { id: "st-vitd", med: "Cholecalciferol 2,000 units a day, since Day 1", syn: "vitamin d supplement", phase: 3, good: false,
      text: "Leave it. The level was 19 ng/mL, and a wrist that breaks in a fall from standing height is a weak bone until shown otherwise." }
  ]
});
