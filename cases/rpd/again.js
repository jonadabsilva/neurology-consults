/* Asked and examined again in later phases, and the drugs that can be stopped. Values: notes, nursing checks and medication record; what was added here stands in dossiers/rpd.facts.md, section 11.
   One block per hour that matters. A block waits for its step (after), on the path and in free play ("Time passes"). */
CASEPACK({ id: "rpd",
  recorded: "As recorded at the first visit, Day 0, between 12:05 and 13:15.",
  now: {
    2: { after: "p-primer", when: "Day 0 · 16:30", lead: "Four hours after the first visit. The therapists have been here, and Ellen has his tray on her knees.",
      hx: [
        { q: "George, why are you here?", syn: "problem today complaint reason orientation insight understand", a: "“For my eyes.” He thinks about it. “El says it isn’t the eyes.”" },
        { q: "How is your breathing? Any pain?", syn: "breath breathing now short chest hip hurt sick nausea", a: "“The hip, a little, when I turn.” He breathes easily. He would like to lie down." },
        { q: "What did you eat and drink today?", syn: "lunch food eat ate drink appetite thirst breakfast", a: "George: “Soup?” Ellen: “Half a sandwich, piece by piece out of my hand, and two cups of tea once they were in his fingers.” The aide has written 60%." },
        { q: "Is it worse than on arrival?", syn: "worse better changed compared this morning noon now evening clear", a: "Ellen: “The same as at noon. Tired, that’s all. He doesn’t have hours when he is clear, and he doesn’t have hours when he is gone.”" },
        { q: "Do you notice anything from the two tablets that were stopped, or from the vitamin?", syn: "effect donepezil trazodone stopped thiamine help side effects", a: "Not yet, and nobody should expect it today. The last tablets went in at 22:05 last night, and donepezil needs about three days to lose half of its strength[@FDAAricept2026]. The first thiamine ran in at 14:05." },
        { q: "Ellen, what are you most afraid of?", syn: "afraid worry fear scared wife family", a: "“That you find nothing and send us home with the same name.” She folds the napkin once more. “And that you find something.”" }
      ],
      ex: [
        { m: "Vital signs", syn: "vitals temperature pulse blood pressure saturation", f: "36.6 °C, pulse 62, 132/80, 14 breaths a minute, 97% on room air." },
        { m: "Wakefulness and orientation", syn: "alert arousal consciousness orientation attention delirium", f: "Awake, turns to every voice. Names the hospital and the city, and says it is June. The same as at noon.", abn: true, why: "Four hours apart and no change: a delirium would have swung in that time." },
        { m: "Jerks at rest", syn: "myoclonus twitching movements hands", f: "As at noon: the left fingers and both shoulders, single, never the face.", abn: true },
        { m: "Clap once behind his head", syn: "startle noise", f: "Both arms and the trunk. The wheels of the tray cart do the same.", abn: true },
        { m: "Hold out a cup, then let it touch his palm", syn: "vision reach object see", f: "He looks past it. As soon as it touches him he takes it and drinks, without a cough.", abn: true },
        { m: "Finger to nose, eyes closed", syn: "coordination cerebellar ataxia", f: "Right on the nose. Left past it by 4 to 5 cm, as before.", abn: true },
        { m: "Walk to the door with one person", syn: "gait balance walking stand", f: "Wide, lurching steps. He hits the right edge of the door frame.", abn: true },
        { m: "Soles and reflexes", syn: "babinski plantar toe tendon", f: "Right toe up, left down. Reflexes brisk on both sides.", abn: true }
      ] },
    3: [
      { when: "Day 1 · 09:00", lead: "Thursday. He has been back from the scanner for half an hour. Ellen slept on a cot beside his bed.",
        hx: [
          { q: "George, how was the scanner?", syn: "how are you today feel morning mri scan complaint problem speech", a: "“Loud.” He turns toward Ellen’s voice. “She built me the library again. We got as far as the roof.”" },
          { q: "How was the night?", syn: "sleep slept night rest wandering up", a: "Ellen: “Four hours. He got up twice and went to the window again, not to the bathroom.” She lay on the cot. “I slept with one ear.”" },
          { q: "Is he better or worse without the two tablets?", syn: "better worse changed compared yesterday donepezil trazodone stopped effect", a: "“The same.” It is early. The last tablets went in 35 hours ago, and donepezil needs about three days to lose half of its strength[@FDAAricept2026]." },
          { q: "How is his breathing? Any pain?", syn: "breath breathing short chest hip hurt sick headache nausea", a: "“The right hip,” says George, and lays his hand on the left one, where the bruise is. He breathes easily. No headache." },
          { q: "What has he eaten this morning?", syn: "food eat ate drink breakfast appetite swallow cough choke", a: "Ellen: “Oatmeal, once the spoon was in his hand, and tea. A bit more than half.” No cough." },
          { q: "Ellen, what do you want from us today?", syn: "want need afraid worry fear expect tell result pictures", a: "“What was on the pictures. All of it, and not in the hallway.” Peter is parking the car." }
        ],
        ex: [
          { m: "Vital signs", syn: "vitals temperature pulse blood pressure saturation", f: "At 06:30: 36.6 °C, pulse 62, 128/78, 14 breaths a minute, 97% on room air." },
          { m: "Wakefulness, orientation, speech", syn: "alert arousal consciousness orientation attention delirium mental status language", f: "Awake, whole sentences. Names the hospital and the city, not the day.", abn: true, why: "Three visits in 21 hours, and each time the same man. A delirium would have swung." },
          { m: "Jerks at rest, counted for two minutes", syn: "myoclonus twitching count movements hands", f: "12. It was 11 yesterday.", abn: true },
          { m: "Clap five times behind his head", syn: "startle noise", f: "Both arms and the trunk, five of five.", abn: true },
          { m: "Hold out a cup, then let it touch his palm", syn: "vision reach object see swallow water drink", f: "He looks past it and takes it as soon as it touches him. He drinks without a cough, and his voice stays clear.", abn: true },
          { m: "Before the needle: neck, discs, strength", syn: "meningismus fundus papilledema raised pressure power contraindication lumbar puncture safe", f: "Neck supple, sharp discs with pulsating veins, full strength. Nothing at the bedside speaks against a lumbar puncture. The last enoxaparin was at 20:00." },
          { m: "Before the needle: lower back and position", syn: "spine skin lumbar puncture back position", f: "Clean skin, no scar, and the gap between the fourth and fifth vertebra is easy to feel. He lies on his left side with his knees up for as long as Ellen holds his hands." },
          { m: "Walk ten steps with one person", syn: "gait balance walking stand", f: "Wide and lurching, toward the right edge of the door frame. As yesterday.", abn: true },
          { m: "Soles and reflexes", syn: "babinski plantar toe tendon", f: "Right toe up, left down. Reflexes brisk on both sides.", abn: true }
        ] },
      { after: "p-q5", when: "Day 6 · 15:00", lead: "Tuesday. Ellen and Peter are in the room, Tom is on the phone. The antibody results came at 10:30.",
        hx: [
          { q: "George, how are you today?", syn: "how do you feel problem complaint speech talk", a: "“I’m all right.” A little later: “Where’s El?” She is holding his hand." },
          { q: "Ellen, what has changed since last week?", syn: "worse better changed compared progress week arrival now speed", a: "“Since yesterday he needs two of you to walk. This morning he didn’t know the city. He talks in short pieces now.” She looks at Peter. “And he slept. Six hours.”" },
          { q: "What does he eat? Does he choke?", syn: "food eat ate drink swallow swallowing cough appetite weight", a: "“Not quite half. He keeps it in his left cheek and forgets it there.” No cough so far." },
          { q: "How is his breathing? Is he in pain?", syn: "pain hurt breath short dyspnea comfort", a: "“No,” says George to both. His face stays calm when he is turned." },
          { q: "Do the new drugs help?", syn: "levetiracetam clonazepam keppra effect side effects sleepy irritable jerks", a: "The nurse: “His soup arrives now.” Levetiracetam since Saturday evening, clonazepam since last night. He is not drowsy by day and not irritable." },
          { q: "What do you want for him this week?", syn: "want need hope afraid worry fear goals matters", a: "Ellen: “That he knows me. For as long as he can.” Peter: “Something we can do.” Tom, on the phone, has a question for you." }
        ],
        ex: [
          { m: "Vital signs and weight", syn: "vitals temperature pulse blood pressure saturation", f: "36.7 °C, pulse 74, 126/76, 16 breaths a minute, 96% on room air. 77.9 kg, 79.0 on arrival." },
          { m: "Wakefulness and speech", syn: "alert arousal consciousness orientation mental status language", f: "Awake. Short sentences. He knows his own name and Ellen’s voice, no longer the city. Follows one step by ear.", abn: true },
          { m: "Jerks at rest, counted for two minutes", syn: "myoclonus twitching count movements", f: "8. It was 11 on Day 0 and 7 on Day 3.", abn: true },
          { m: "Clap five times behind his head", syn: "startle noise", f: "Both arms and the trunk, five of five.", abn: true },
          { m: "Put a cup into his palm", syn: "swallow water drink cup dysphagia vision reach", f: "Takes it only when it touches his hand. No cough. There is still bread in his left cheek.", abn: true },
          { m: "Grasp, soles, reflexes", syn: "babinski plantar toe frontal release grasp", f: "He grasps with both hands now; on Day 0 only the right hand did that. Right toe up, left undecided. Reflexes brisk.", abn: true },
          { m: "Stand and walk", syn: "gait balance walking", f: "Two people since yesterday. His legs give way when he startles.", abn: true },
          { m: "Look for inflammation once more: neck, skin, nodes, arm and face", syn: "meningismus rash lymph nodes infection autoimmune fbds faciobrachial seizure fever", f: "Neck supple, no fever, no rash, no enlarged nodes. No pull of arm and face in fifteen minutes." }
        ] },
      { after: "p-twice", when: "Day 8 · 15:00", lead: "Thursday, a week after the MRI. The second EEG was recorded at 10:00, and speech therapy has just left.",
      hx: [
        { q: "George, how are you today?", syn: "how do you feel problem complaint speech talk", a: "“El.” He turns toward her voice. It is his only word in ten minutes, and he means it as an answer." },
        { q: "Ellen, is he worse than on arrival?", syn: "worse changed progress week compared better now speed", a: "“Monday he needed two people to walk. Tuesday he didn’t know the city any more. Yesterday half a sentence. Today a word.” She counts it on her fingers, as she did on the first day." },
        { q: "Does he choke? What does he still eat?", syn: "swallow swallowing cough water food eat ate drink breakfast appetite", a: "“He coughed on the water this morning, and his voice was wet after it.” Since then he drinks it thickened, and nothing has gone the wrong way. Food stays in his left cheek until somebody tells him to swallow. He finishes about a third of his meals." },
        { q: "How does he sleep?", syn: "sleep night rest tired", a: "“Five hours. Since the little tablet at night it’s better. Before that it was three.”" },
        { q: "How is his breathing now? Is he in pain?", syn: "pain hurt breath short dyspnea comfort", a: "He does not answer. His face stays calm when he is turned, and he breathes quietly. Ellen: “He would let me know with his hand.”" },
        { q: "What are you afraid of?", syn: "afraid worry fear scared want tomorrow result", a: "Ellen: “That he chokes while I’m feeding him. And of tomorrow.” Peter will not open the portal. They want to hear the answer from you." }
      ],
      ex: [
        { m: "Wakefulness and first words", syn: "alert arousal consciousness gcs orientation mental status", f: "Awake, slower than last week. Eyes open by themselves, single words, one step by ear: GCS 13 (E4 V3 M6). On Day 0 it was 14.", abn: true },
        { m: "Vital signs and weight", syn: "vitals temperature pulse blood pressure saturation", f: "At 08:00: 37.0 °C, pulse 82, 138/84, 18 breaths a minute, 96% on room air. 77.9 kg on Day 6, 79.0 on arrival." },
        { m: "Jerks at rest, counted for two minutes", syn: "myoclonus twitching count movements", f: "14 this morning. It was 11 on Day 0 and 7 on Day 3, before the levetiracetam.", abn: true, why: "Better for three days without donepezil, then worse again in spite of two drugs. The drug was not the cause." },
        { m: "Clap five times behind his head", syn: "startle noise", f: "Both arms and the trunk, five of five.", abn: true },
        { m: "Put a cup of thickened tea into his palm", syn: "swallow test water drink cup dysphagia vision", f: "Takes the cup only when it touches him. Slow, no cough, clear voice. This morning, with 90 mL of water: a cough on the second swallow and a wet voice. Nobody tries that again today.", abn: true, why: "He passed the water test on Day 0. Repeat it whenever someone changes." },
        { m: "Grasp, soles, reflexes", syn: "babinski plantar toe frontal release grasp", f: "He grasps with both hands and does not let go; on Day 0 only the right hand did that. Right toe up, left undecided.", abn: true },
        { m: "Stand and walk", syn: "gait balance walking", f: "Two people, from the bed to the chair and no further. His legs give way when he startles.", abn: true },
        { m: "Lungs, neck, skin, bladder", syn: "meningismus chest pneumonia pressure sore urine", f: "Lungs clear, neck supple, heels and back intact. 85 mL left in the bladder; it was 40 on Day 0." }
      ] } ],
    4: [ { after: "p-said", when: "Day 9 · 16:20", lead: "Half an hour after the talk in the family room. Ellen sits on his bed.",
      hx: [
        { q: "George, can you hear me?", syn: "how are you feel understand talk", a: "He turns his face to you, then back to Ellen’s voice. He holds her sleeve. No word." },
        { q: "Is he in pain? How is his breathing?", syn: "hurt comfort breath suffer", a: "He cannot tell you any more, so the nurses read his face, his voice and his body when he is moved: 1 of 10. His breathing is quiet." },
        { q: "What does he still eat and drink?", syn: "food eat ate swallow drink thirst", a: "About a third of his meals, minced, from a small spoon. Thickened tea goes down without a cough. He opens his mouth when the spoon touches his lip." },
        { q: "Ellen, what do you need today?", syn: "need want help support wife sleep home", a: "“Four hours of sleep. And somebody who tells me what comes next, before it comes.” Tom lands tomorrow and will stay the night with him." },
        { q: "What are you most afraid of?", syn: "afraid worry fear scared", a: "“That he chokes. That he is alone. That I’ll be too tired to be kind.”" },
        { q: "Peter, what is on your list?", syn: "son questions children deer contagious catch", a: "He has it on the back of a parking ticket. “What do I tell Nora and Sam. Was it the deer. Can we still hug him.”" }
      ],
      ex: [
        { m: "Wakefulness and speech", syn: "alert arousal consciousness orientation mental status", f: "Awake. Finds Ellen by her voice. Single words this morning, none now.", abn: true },
        { m: "Vital signs and weight", syn: "vitals temperature pulse blood pressure saturation", f: "36.9 °C, pulse 84, 136/82, 18 breaths a minute, 95% on room air, 77.0 kg." },
        { m: "Jerks at rest, counted for two minutes", syn: "myoclonus twitching count", f: "13 this morning, 14 yesterday.", abn: true, why: "They look worse than they feel, and they cost him sleep and soup. That is reason enough to treat them." },
        { m: "One soft clap", syn: "startle noise", f: "Both arms fly up. Do not repeat it: no answer you could get from it would help him.", abn: true },
        { m: "Tone", syn: "rigidity stiffness spasticity", f: "He pushes against every movement, the arms more than the legs. No stiffness from a drug: he never had haloperidol.", abn: true },
        { m: "A small spoon of thickened tea", syn: "swallow swallowing dysphagia drink", f: "Slow, no cough, clear voice after it." },
        { m: "Lungs, skin, heels", syn: "pressure sore chest pneumonia hip", f: "Lungs clear, skin intact, the bruise on the hip yellow and no longer sore." }
      ] },
      { after: "p-home", when: "Day 78 · 10:00", lead: "George died yesterday at 05:40, at home. You call Ellen. Bridget Nolan, the hospice nurse, is with her.",
        hx: [
          { q: "Ellen, how are you?", syn: "how are you feel today now", a: "“Tired. I still close the doors softly.” Her sister is there, and so are both sons." },
          { q: "How was the end? Were you with him?", syn: "die died death last hours night who was there end", a: "“Twenty to six. Peter had one hand and I had the other, and Tom was on his way from the next room.” The fever and the wet breathing had lasted three days. He had not spoken for four weeks." },
          { q: "Was he in pain?", syn: "pain suffer comfort morphine breathing breath now cough chest heart short", a: "“No,” says Ellen. Bridget reads from her sheet, the scale for people who cannot tell: 3 of 10 when the fever came, 1 after the morphine, 0 on the last evening." },
          { q: "What happens now?", syn: "autopsy examination brain funeral next report", a: "The coordinator of the national center had him brought in this morning, for the examination of the brain. The report takes about three months. “You will call me? Not a letter.” You promise." },
          { q: "How are Peter, Tom and the children?", syn: "sons family children nora sam gene inherited risk", a: "“Peter carries your sentence in his wallet: not inherited.” The children had read to him, on the bed. Hospice stays in touch with all of them." },
          { q: "Is there anything you want to ask me?", syn: "question ask afraid worry need want", a: "“The pin. Should it go back to the firehouse?” You say that you would keep it if you were her." }
        ],
        ex: [
          { m: "Examine him", syn: "vital signs vitals temperature pulse blood pressure breathing jerks myoclonus clap startle wakefulness consciousness tone swallow lungs skin reflexes toes pupils eyes gait walk", f: "There is nobody to examine any more. The last entry of the nurse, Day 76: no jerks, no sign of distress, mouth care only. Peter, Tom and Ellen took turns beside him." }
        ] } ]
  },
  stops: [
    { id: "st-donep", is: "tx-stop", med: "Donepezil 10 mg at bedtime", syn: "aricept cholinesterase inhibitor", phase: 1, until: "p-primer", good: true, text: "Right. It can cause jerks, bad nights, a stagger and a slow pulse, and he has become worse on it. Ask when the first jerk came, before the first tablet or after it: that tells you how much to expect. Its half-life is about 70 hours[@FDAAricept2026], so judge the effect after two weeks." },
    { id: "st-trazo", is: "tx-stop", med: "Trazodone 50 mg at bedtime", syn: "desyrel sleeping pill", phase: 1, until: "p-primer", good: true, text: "Right. It was started two days after the donepezil went up, for the nights that the donepezil had spoiled: one drug for the harm of another. It can add to jerks and falls." },
    { id: "st-loraz", med: "Lorazepam, suggested in the admission note for his jumpiness", syn: "ativan benzodiazepine sedative anxiety", phase: 1, until: "p-primer", good: true, text: "Right, before the first dose. He is not anxious, he startles. The drug would let an unsteady man fall, and it can hide what an EEG should show." },
    { id: "st-amlo", med: "Amlodipine 5 mg daily", syn: "norvasc blood pressure antihypertensive", phase: 1, until: "p-decide", good: false, text: "No reason to. 134/80 lying and 130/80 standing, and he has taken it for years. It stops on the day when comfort becomes the goal." },
    { id: "st-enox", med: "Enoxaparin 40 mg at 20:00", syn: "lovenox heparin blood thinner anticoagulation clot prevention", phase: 1, until: "p-decide", good: false, text: "Do not stop it, time it. He moves little and needs the protection. A needle in the back waits at least 12 hours after a dose of 40 mg[@FDALovenox2026]: a dose at 20:00 leaves the late morning free. It stops when comfort becomes the goal." },
    { id: "st-mvi", med: "Multivitamin", syn: "vitamin supplement", phase: 1, until: "p-decide", good: false, text: "It does no harm. The thiamine in it is far too little for an emergency, so do not count on it either." },
    { id: "st-thia", med: "Thiamine by vein", syn: "vitamin b1", phase: 2, after: ["tx-thiamine", "p-primer"], until: "p-q5", good: false, text: "Not yet. Nine doses are planned, three days in all. Stop when they are in, and judge then." },
    { id: "st-lev", med: "Levetiracetam", syn: "keppra antiseizure", phase: 3, after: ["tx-lev", "p-q5"], until: "p-home", good: false, text: "Not now. It treats the jerks and not the illness, and that is worth something: the soup stays in the bowl. If it makes him irritable, lower the dose." },
    { id: "st-clz", med: "Clonazepam at night", syn: "klonopin benzodiazepine", phase: 3, after: ["tx-clz", "p-q5"], until: "p-home", good: false, text: "Not now. The EEG is recorded, and this small tablet gave him his first good night here." },
    { id: "st-b12-run", med: "Vitamin B12 injections", syn: "cyanocobalamin shots needle", phase: 3, after: ["tx-b12", "p-fluid"], until: 4, good: false, text: "Let the seven doses run. The level is at the lower limit. The injections are cheap and harmless, and they close a question." },
    { id: "st-b12", med: "Vitamin B12 injections, the weekly ones that would follow", syn: "cyanocobalamin shots needle", phase: 4, until: "p-home", good: true, text: "Right. Seven daily doses are in and changed nothing. Nobody needs a needle for a number any more." },
    { id: "st-comfort", med: "Enoxaparin, amlodipine, thiamine tablets and the multivitamin", syn: "lovenox norvasc blood thinner vitamin b1 comfort only", phase: 4, after: "p-decide", until: "p-home", good: true, text: "Right, from Sunday on. They protect years that he does not have. What quiets the jerks stays." }
  ]
});
