/* Asked and examined again in the later phases, and the drugs that can be stopped.
   Every value is in dossiers/mg.facts.md, in the notes, the flowsheets or the medication record. Nothing here names the diagnosis before the last phase. */
CASEPACK({ id: "mg",

now: {
  /* ---------------------------------------------------------------- the evening, after the swallow test */
  2: { when: "Day 0 · 18:10", after: "p-sign", lead: "Propped at 45 degrees, chin on his left hand. The speech therapist stopped him at the second sip of water ten minutes ago. He speaks in phrases of five or six words and stops for air between them.",
    hx: [
      { q: "How is your breathing now, compared with five o’clock?", syn: "breathing now worse than before short of breath compared with earlier",
        a: "“About the same, sitting like this.” He waits. “If I lean back, no. And I run out at the end of a sentence, which I did not do this morning.”", ev: ["h_short_breath"] },
      { q: "Can you swallow your own saliva?", syn: "saliva swallow spit drooling secretions mouth",
        a: "“Slowly. It collects, and then I get it down in two goes.” He clears his throat twice while he says it.", ev: ["e_swallow"] },
      { q: "You have been told nothing by mouth. What do you understand by that?", syn: "npo nothing by mouth understanding explanation tablets water",
        a: "“No water. The lady with the cup told me why: it went down the wrong way twice.” He points at his wallet card. “What about my pills? There is one I have taken every day for years.”" },
      { q: "If your breathing gets worse tonight, what would you want, and who speaks for you?", syn: "goals of care proxy ventilator wishes what do you want tonight code status",
        a: "“Erik. He is downstairs with Joanna, he has the form from after Margit.” He says it slowly and in his own order: “A machine for a week or two, yes, if I come home. If I would not come home, no. Write it down the way I said it.”" },
      { q: "Who is at home, and has anybody told your sister?", syn: "family at home who should we call sister karin tell the family",
        a: "“Erik and Joanna are downstairs, the boy is nine. Karin is in Duluth, she rings on Sundays. She rang today at a quarter to four. Somebody should tell her it was not a cold after all.”" },
      { q: "Is there anything you want to ask us?", syn: "questions anything else worried ask me",
        a: "“Two.” He holds up one finger at a time. “Am I having another stroke tonight. And will I be able to sing at Christmas.”" }
    ],
    ex: [
      { m: "Vital capacity and the pull in, hand-held meter", syn: "vital capacity fvc nif spirometer measure the breathing again",
        f: "Not repeated yet: the order says every two hours, so the next one is at 19:00. The value on the chart is still the 17:00 one, 1.90 L and −38 cmH₂O.", abn: true,
        why: "One value is a point. The decision tonight is about a line, so the hour of the next measurement matters more than the last one." },
      { m: "One-breath count", syn: "single breath count count aloud again", f: "13. At 17:00 it was 14, 14 and 12.", abn: true, ev: ["e_sbc"] },
      { m: "Count to 50 aloud and listen", syn: "speech counting nasal voice fatigue", f: "Clear to 28, thick from 34, nasal by 40. At 17:00 it was nasal by 45.", abn: true, ev: ["e_count"] },
      { m: "Lids, with a ruler", syn: "eyelids measure ptosis millimetres again", f: "Right 8 mm, left 5 mm. The ice at 17:45 had taken the left to 8 mm; twenty-five minutes later it is at 5.", abn: true, ev: ["e_ptosis"] },
      { m: "Neck flexion and head lift", syn: "neck flexion head lift chin to chest", f: "Flexion 3/5, unchanged. He holds his head off the pillow for 7 seconds, where it was 8 at 17:10.", abn: true, ev: ["e_neck"] },
      { m: "Look into the mouth", syn: "saliva pooling secretions mouth throat suction", f: "A small pool under the tongue, cleared with two swallows. No gurgle in the voice yet.", ev: ["e_swallow"] },
      { m: "Saturation, rate and the work of each breath", syn: "oxygen saturation respiratory rate monitor breathing effort", f: "95% on room air, 22 a minute, shallow, the neck muscles tightening with each breath.", abn: true, ev: ["e_neck_breathing"] },
      { m: "Lay him flat again", syn: "flat supine paradoxical lie down position",
        f: "Not done. It was done once at 17:20 and told you what it had to tell: the belly moves inward after 20 seconds, and he asked to come up at 40.", abn: true,
        why: "A test that costs the patient something is done once and written down, not repeated to see whether it is still true." }
    ] },

  /* ---------------------------------------------------------------- the night, hour by hour. Each block waits for the step that reaches its hour,
     so that nobody reads the two o'clock gas at ten in the evening. Values: the night table and the gas table of the fact sheet. */
  3: [
  { when: "Day 0 · 21:40", lead: "Intensive care, bed 11, twenty minutes after the step-down nurse called. He sits upright with his chin on his hand, says four or five words at a time, and turns the new suction catheter over in his free hand.",
    hx: [
      { q: "What has changed since six o’clock?", syn: "how are you now worse since this evening change breathing now",
        a: "“More work.” He waits. “It was the talking before. Now it is the breathing, and they keep asking me to blow into that thing.”", ev: ["h_short_breath"] },
      { q: "Can you still swallow your own saliva?", syn: "saliva swallow spit secretions mouth suction",
        a: "“I get it down. It takes two goes and I have to think about it.” He has not used the catheter yet.", ev: ["e_swallow"] },
      { q: "Have you spoken to Erik?", syn: "son family erik call home who knows",
        a: "“At nine. I told him to go to bed, and that there is a nurse outside my door.” A breath. “He will not have gone to bed.”" },
      { q: "If the breathing gets worse in the night, what do you want?", syn: "goals of care proxy ventilator wishes code status tonight",
        a: "“The same as I told you at six. A machine for a week or two, yes, if I come home. Erik has the form.” Then, carefully: “If you are going to do it, I would rather be awake enough to say yes.”" }
    ],
    ex: [
      { m: "Vital capacity and the pull in", syn: "vital capacity fvc nif spirometer measure the breathing",
        f: "1.50 L, 17.9 mL per kg, pull −31, push +37 cmH₂O. At 17:00 it was 1.90 L and −38: a fifth of it gone in four hours.", abn: true, ev: ["t_fvc_fall"],
        why: "This is the number the unit asked to be called at, and it has arrived four hours early." },
      { m: "One-breath count", syn: "single breath count count aloud", f: "11, then 11. It was 14 at 17:00.", abn: true, ev: ["e_sbc"] },
      { m: "Breathing pattern, sitting at 45 degrees", syn: "breathing pattern accessory muscles belly abdomen rate",
        f: "24 a minute, shallow. The neck muscles tighten with every breath. Sitting up, the belly still moves outward.", abn: true, ev: ["e_neck_breathing"] },
      { m: "Look into the mouth", syn: "saliva pooling secretions throat suction",
        f: "A pool under the tongue, cleared twice during the examination. The voice is dry, not bubbling. Suctioned once since 21:00.", abn: true, ev: ["e_swallow"] },
      { m: "Cough", syn: "cough strength clear the chest", f: "Two soft huffs. A little reaches the back of his mouth and he swallows it.", abn: true, ev: ["e_weak_cough"] },
      { m: "Lids, with a ruler", syn: "eyelids ptosis measure millimetres", f: "Right 7 mm, left 5 mm, and double in every direction after a few seconds of looking.", abn: true, ev: ["e_ptosis"] },
      { m: "Neck flexion and head lift", syn: "neck flexion head lift chin to chest", f: "Flexion 3/5. The head comes off the pillow for 5 seconds, where it was 8 at 17:10.", abn: true, ev: ["e_neck"] },
      { m: "Saturation, heart rate and blood pressure", syn: "vital signs monitor saturation pulse pressure oxygen",
        f: "94% on room air, 84 a minute, 156/86. Two litres through the nose from 21:05 takes the saturation to 96% and changes nothing else.", abn: true }
    ] },

  { when: "Day 0 · 23:05", after: "p-watch", lead: "Five past eleven. He has been pulling at the leads and asking twice for the head of the bed to come up further. The cross-cover resident has been called about restlessness and has written for lorazepam.",
    hx: [
      { q: "What is the matter?", syn: "what is wrong restless agitated why are you fidgeting trouble",
        a: "“I cannot get a deep one.” He taps his chest. “It is like breathing through a straw that somebody keeps making longer.”", ev: ["h_short_breath"] },
      { q: "Are you frightened?", syn: "afraid frightened scared anxious panic worried",
        a: "“Not of you.” A breath. “Of going to sleep like this.”" },
      { q: "Shall we give you something to settle you?", syn: "sedative lorazepam ativan something to calm you sleeping tablet",
        a: "One shake of the head. “I do not want to be quiet. I want to breathe.”" },
      { q: "Is there anything that helps?", syn: "what helps position fan sitting up comfort",
        a: "“Sitting right up. And the fan. Somebody put a fan on my face and it was the best thing all night.”" }
    ],
    ex: [
      { m: "Vital capacity and the pull in", syn: "vital capacity fvc nif measure the breathing again",
        f: "1.35 L, 16.1 mL per kg, pull −27, push +33 cmH₂O. The third of the night: 1.90, 1.50, 1.35 L.", abn: true, ev: ["t_fvc_fall"],
        why: "Three points make a line. The line, not the value, is what you take to the telephone." },
      { m: "One-breath count", syn: "single breath count count aloud", f: "9. It was 14 at 17:00 and 11 at 21:00.", abn: true, ev: ["e_sbc"] },
      { m: "Breathing pattern and speech", syn: "breathing pattern rate phrases sentences work of breathing",
        f: "26 a minute. He finishes five words, then takes a breath in the middle of the sixth.", abn: true, ev: ["e_neck_breathing"] },
      { m: "End-tidal carbon dioxide on the monitor", syn: "capnography etco2 carbon dioxide monitor",
        f: "47 mmHg, where it was 39 at 19:00 and 42 at 21:00. The last arterial gas was at 17:20 and was normal.", abn: true,
        why: "The trace on the monitor is free and continuous. It moves before anybody draws blood." },
      { m: "Look into the mouth", syn: "saliva secretions suction pooling throat",
        f: "Saliva pools and he clears it with effort. Suctioned hourly since eleven.", abn: true, ev: ["e_secret"] },
      { m: "Wakefulness and orientation", syn: "alertness confusion drowsy mental status oriented",
        f: "Awake, exact about the time, annoyed with the leads and polite about it. No confusion.", abn: false, ev: ["e_alert"],
        why: "Restlessness in a man with weak breathing muscles is shortness of breath until the numbers say otherwise. A sedative would take away the only sign he has left." },
      { m: "Saturation, heart rate and blood pressure", syn: "vital signs saturation pulse pressure monitor", f: "95% on 2 L, 92 a minute, 162/88.", abn: true }
    ] },

  { when: "Day 1 · 01:20", after: "p-night", lead: "Intensive care, bed 11, head of the bed at 45 degrees, a suction catheter in his right hand. The immune globulin has been running for an hour. He answers in three or four words and takes a breath in the middle of a sentence.",
    hx: [
      { q: "How is the breathing now?", syn: "breathing now worse tired short of breath",
        a: "“Hard work.” A breath. “Like the end of a long hill.” He points at his throat: “And this keeps filling.”", ev: ["h_short_breath"] },
      { q: "Are you frightened?", syn: "afraid frightened scared anxious worried panic",
        a: "“Yes.” He does not dress it up. “The nurse said somebody would be here all night. That helps.”" },
      { q: "They can put a mask on your face that pushes the air in. Do you want to try it?", syn: "mask bipap noninvasive ventilation try consent",
        a: "“If it means no tube, yes.” He listens to the stop time and the reason for it, and nods. “And if it does not work, do the tube while I can still say yes.”" },
      { q: "Do you want us to call Erik now?", syn: "son family call erik tell the family",
        a: "“Not yet. Half past two is a rotten hour for a telephone.” A breath. “If you are going to put the tube in, call him first.”" },
      { q: "Can you sleep at all?", syn: "sleep rest night awake tired",
        a: "“In pieces. Every time I drop off I wake up with my mouth full.”" }
    ],
    ex: [
      { m: "Vital capacity and the pull in", syn: "vital capacity fvc nif measurement night",
        f: "1.20 L, 14.3 mL/kg, 26% of predicted. Pull −24, push +28 cmH₂O. A fall of 37% since 17:00.", abn: true, ev: ["t_fvc_fall"],
        why: "The fifth measurement of the night. Each one has been lower than the one before, and the fall from the first is now more than a third." },
      { m: "One-breath count", syn: "single breath count count aloud", f: "7. It was 14 at 17:00.", abn: true, ev: ["e_sbc"] },
      { m: "Breathing pattern, sitting at 45 degrees", syn: "paradoxical breathing belly abdomen pattern accessory muscles",
        f: "28 a minute. The belly now moves inward with each breath in even at 45 degrees, and he cannot finish four words.", abn: true, ev: ["e_paradox"] },
      { m: "Look into the mouth and listen to the voice", syn: "saliva secretions suction pooling gurgle",
        f: "Saliva pools in the throat and the voice bubbles. He has been suctioned every 10 to 15 minutes since 01:00, and he holds the catheter himself.", abn: true, ev: ["e_secret"] },
      { m: "Cough", syn: "cough strength clear secretions", f: "Two soft huffs with no burst. Nothing reaches his mouth.", abn: true, ev: ["e_weak_cough"] },
      { m: "Lids, eyes and face", syn: "eyelids eyes face smile ptosis", f: "Right 6 mm, left 4 mm, and he keeps them shut between questions. The eyes are double in every direction now. The smile is a snarl.", abn: true, ev: ["e_ptosis"] },
      { m: "Neck flexion", syn: "neck flexion head lift chin to chest", f: "2/5. The head comes off the pillow and stays up for two seconds.", abn: true, ev: ["e_neck"] },
      { m: "Wakefulness and orientation", syn: "alertness consciousness confusion orientation mental status",
        f: "Awake, oriented, polite, exact about times. He asks what the number on the screen means.", ev: ["e_alert"],
        why: "A rising carbon dioxide makes people drowsy. He is not drowsy, so what is in front of you is the work of breathing, not yet the gas." },
      { m: "Saturation, heart rate and blood pressure", syn: "vital signs monitor saturation pulse pressure", f: "92% on 2 L, 102 a minute, 172/94.", abn: true }
    ] },

  { when: "Day 1 · 02:45", after: "p-mask", lead: "Seventy-five minutes of the mask. He has taken it off eight times to be suctioned and twice to talk to you. Anesthesia is in the unit, and the stop time on the board says 03:00.",
    hx: [
      { q: "Is the mask helping?", syn: "mask bipap helping better worse how does it feel",
        a: "He lifts a hand: wait. Then, four words at a time, through the mask: “It pushes. It is work to push back.”", ev: ["h_short_breath"] },
      { q: "Can you keep it on?", syn: "tolerate mask keep it on take it off suction",
        a: "“Not with the spit.” He holds up the catheter. “Every ten minutes I have to come out from under it.”", ev: ["e_secret"] },
      { q: "The stop time is three o’clock. Do we go on, or put the tube in while you can still say yes?", syn: "intubate tube decision consent now or later stop time",
        a: "He takes the mask off to answer. “Do it now. I said that at half past one and I have not changed my mind. Call Erik first.”" },
      { q: "Do you know what the tube means?", syn: "understanding tube ventilator what happens next explain",
        a: "“A week or two, and then you take it out, and I come home.” He looks at you. “That is still the deal?”" }
    ],
    ex: [
      { m: "The size of each breath on the mask", syn: "tidal volume breath size ventilator mask pressure support",
        f: "280 to 320 mL with each supported breath, 30 a minute. A vital capacity cannot be measured through a mask that is held on.", abn: true,
        why: "Under a mask the spirometer is gone, so the three things left to count are the size of the breaths, the rate, and how often the mask comes off." },
      { m: "Arterial blood gas on the mask", syn: "blood gas abg carbon dioxide pco2 repeat gas",
        f: "pH 7.30, PCO₂ 57 mmHg, PO₂ 71 mmHg on FiO₂ 0.35. At 01:20, before the mask, it was 7.33 and 52.", abn: true, ev: ["t_fvc_fall"] },
      { m: "Count how often the mask comes off", syn: "mask off suction how many times tolerance",
        f: "Eight times in 75 minutes, each time to be suctioned.", abn: true, ev: ["e_secret"] },
      { m: "Cough under the mask", syn: "cough clear secretions suction", f: "Nothing reaches his mouth. The nurse suctions for him.", abn: true, ev: ["e_weak_cough"] },
      { m: "Wakefulness and orientation", syn: "awake alert oriented drowsy confusion",
        f: "Awake, oriented, sweating a little, answering in four words between breaths.", ev: ["e_alert"],
        why: "He is still the person who can consent. That is the argument for doing it now rather than at four." },
      { m: "Saturation, heart rate and blood pressure", syn: "vital signs monitor saturation pulse pressure", f: "93% on FiO₂ 0.35, 108 a minute, 168/92.", abn: true },
      { m: "Neck flexion", syn: "neck flexion head lift", f: "2/5, as it was at half past one.", abn: true, ev: ["e_neck"] }
    ] }
  ],

  /* ---------------------------------------------------------------- the morning the tube came out */
  4: { after: "p-course", when: "Day 8 · 10:40", lead: "Twenty minutes after the breathing tube came out, on high-flow oxygen through the nose. His voice is hoarse and quiet, and he is already using it.",
    hx: [
      { q: "What was the first thing you wanted to know?", syn: "first words what did you ask clock time",
        a: "“What time it is.” It is his own joke and he makes it with care: “Eight days, they tell me. I had the clock on the wall, so I knew the hours. I lost the days.”" },
      { q: "What is stronger than it was?", syn: "better stronger improvement progress what has improved",
        a: "“My head. I can hold it up to look at you, which I could not do on the Tuesday.” He lifts it to show, and puts it back down. “And I can get a word out without planning it.”" },
      { q: "What are you afraid of now?", syn: "afraid frightened worried scared fear relapse",
        a: "“That it comes back on a Sunday when nobody is awake.” A pause. “And the thing in my chest. Nobody has used the word out loud yet, and I would rather have the word.”" },
      { q: "What do you want to know about the drugs?", syn: "drugs medication card avoid list what should i take",
        a: "“Which ones did this. Erik put both boxes next to my plate, and he has not said much since.” He wants the list on paper, for his wallet and for the pharmacy." },
      { q: "Will you be able to sing?", syn: "sing choir voice singing christmas",
        a: "“Second bass, Advent concert, both halves.” He says it like a man setting a date, not asking a question." }
    ],
    ex: [
      { m: "Vital capacity and the pull in, off the ventilator", syn: "vital capacity fvc nif breathing test extubation",
        f: "1.95 L, 23.2 mL/kg, pull −44 cmH₂O, measured at 08:20 before the tube came out. It was 1.00 L on Day 2.", abn: true, ev: ["t_fvc_fall"] },
      { m: "One-breath count", syn: "single breath count count aloud", f: "18, with a hoarse voice. It was 7 at the worst.", abn: true, ev: ["e_sbc"] },
      { m: "Lids, with a ruler", syn: "eyelids ptosis measure millimetres", f: "Right 8 mm, left 7 mm, and they still sink after a minute of looking up.", abn: true, ev: ["e_ptosis"] },
      { m: "Neck flexion and head lift", syn: "neck flexion head lift", f: "Flexion 4−/5. Head off the pillow for 20 seconds, where it was 8 on Day 0 and 2 in the night.", abn: true, ev: ["e_neck"] },
      { m: "Voice, palate and cough", syn: "voice nasal palate cough speech swallow",
        f: "Hoarse from the tube, not nasal. The palate rises evenly four times and less by the tenth. The cough now reaches his mouth, which is why the tube could come out.", abn: true, ev: ["e_palate"] },
      { m: "Try a sip of water", syn: "swallow water sip drink test chin tuck",
        f: "Not yet. Nothing by mouth until the camera study tomorrow morning; his mouth is cared for hourly and he may have ice chips.", abn: true,
        why: "He passed a three-sip screen rested on Day 0 and aspirated on the fifth sip of thin liquid on Day 9. A screen asks the easiest question of the day." },
      { m: "Shoulders, fresh and after thirty lifts", syn: "deltoid shoulder repeated lifts strength fatigue", f: "4/5, and 3+/5 after fifteen lifts. He stops himself: “That is enough of that.”", abn: true, ev: ["e_deltoid"] },
      { m: "Eye movements", syn: "eye movements double vision gaze diplopia", f: "Double on right gaze after 20 seconds, single in the middle. Both lids still lag.", abn: true, ev: ["e_ophth"] }
    ] }
},

/* ================================================================ the drugs somebody can stop, and what happens when they do.
   Harmful first. The last four are the ones a careful person stops for a good reason and should not. */
stops: [
  {
    id: "st-levo", until: 3, med: "Levofloxacin 750 mg IV daily", syn: "levofloxacin levaquin quinolone antibiotic stop the antibiotic", phase: 1, good: true, ev: ["h_abx"],
    text: "Yes. This is the first order of the consult, and it is worth being slow about it.\n• <b>It has nothing to treat.</b> The swab at 10:10 found a cold virus, the procalcitonin is 0.08 ng/mL and the chest film of 08:32 shows no pneumonia. Nobody has read the swab.\n• <b>It can make this kind of weakness worse.</b> The label carries a boxed warning about muscle weakness in people whose nerve-to-muscle handover is already failing. In reported cases the worsening came about a day after the drug; counted per course the risk is small, under 2.5%.\n• <b>The hours fit.</b> The first dose was Friday at 18:30. By Saturday afternoon his lids were down at 15:00 and he choked on water; today the third dose went into a vein from 10:30 to 12:00.\n• <b>Stopping it does not undo the week.</b> The drug leaves over the next day, and the infection that it was given for is itself a reason to get weaker. It removes one cause that you can still remove.\nWrite it with the admitting team rather than around them, and say what replaces it: nothing. A chest film and a procalcitonin, not a habit, decide that."
  },
  {
    id: "st-mag", until: 3, med: "Magnesium sulfate 2 g IV, telemetry electrolyte protocol", syn: "magnesium sulfate protocol electrolyte replacement stop the magnesium iv mag", phase: 1, good: true, ev: ["t_mg_drug"],
    text: "Yes, and notice what you are stopping. The 2 g went in between 11:40 and 12:40; you cannot take them out of him. What comes off is the <b>protocol</b>, so that the next low-looking level does not start the same thing again tonight.\n• <b>There was nothing to replace.</b> The level was 1.7 mg/dL, the bottom of this laboratory’s range of 1.7 to 2.4. The protocol aims above 2.0 to protect the heart rhythm, which is a good aim in other patients.\n• <b>What it does here.</b> Calcium has to enter the nerve ending before the messenger can leave it, and magnesium blocks the way in. Less messenger arrives at a muscle that is already not getting enough. Most people have so much in reserve that they never notice.\n• <b>The hour after it.</b> At 12:45, five minutes after the infusion finished, he coughed on his water and left the chicken because he could not hold the fork. The nurse told the team at 13:00 and it was put down to the bronchitis.\n• <b>Nobody chose it.</b> An order set attached to the telemetry bed chose it, and the same set will flag the next level the same way.\nExpect the level you draw now to come back above the range: two grams are in him and his kidneys will take a day over them. Ask the pharmacy what else that set replaces by itself."
  },
  {
    id: "st-azithro", until: 3, med: "Azithromycin 250 mg by mouth daily", syn: "azithromycin zithromax z-pak macrolide antibiotic stop the antibiotic", phase: 1, good: true, ev: ["h_abx"],
    text: "Yes, and today rather than tomorrow: it stays in the tissues for days after the last tablet, so a late stop buys less than an early one. It was started first, at urgent care on Friday at midday, and nobody took it away when the second antibiotic was added six hours later. Per course the risk of worsening weakness is about the same as the quinolone’s, around 1.5%, and this course has nothing to treat. Both drugs also lengthen the QTc, which was 438 ms this morning: worth a tracing to see where the pair has taken it."
  },
  {
    id: "st-diet", until: 3, med: "Cardiac diet with thin liquids", syn: "diet thin liquids npo nothing by mouth food tray water stop the diet", phase: 1, good: true,
    text: "Yes. He passed a swallow screen at 08:05, rested, with three sips from a cup, and that is what the chart still believes. At 12:45 he coughed hard on two mouthfuls of water, and yesterday water came back through his nose. Nothing by mouth, tablets included, until somebody tests him when he is tired: swallowing that fails with repetition needs a speech therapist now and a camera study once his airway is safe. Every held tablet needs a route or a reason, so write that list in the same minute."
  },
  {
    id: "st-mgox", until: 3, med: "Magnesium oxide 400 mg at bedtime, and a glass of tonic water (home, not on the list)", syn: "magnesium oxide supplement tonic water quinine over the counter home magnesium cramps", phase: 2, good: true, ev: ["h_otc_mg_quinine"],
    text: "Yes, both, and for good. He has taken magnesium every night for about nine weeks for calf cramps, and a glass of tonic water at bedtime because his wife’s mother swore by it; tonic water contains quinine, which acts on the same handover. Neither is on the admission list, because nobody asked for anything without a prescription. Each is a small push in the same direction as the two antibiotics and the bag before lunch. Write them onto the list yourself, with the dose and the reason, or the next admission starts the same way."
  },
  {
    id: "st-clopi", until: 3, med: "Clopidogrel 75 mg daily", syn: "clopidogrel plavix antiplatelet stop the blood thinner dapt", phase: 1, good: true,
    text: "Yes, once you have decided that these spells are not strokes. It was started after the first visit for a stroke he did not have, it has not prevented the two since, and it is the drug to stop before anybody puts a large catheter into a neck vein. The aspirin can stay: it is one drug, the bleeding risk of the pair is what matters, and stopping both at once in a man of 71 with vascular disease is a decision for the morning and for his own doctor. Say in the note which diagnosis you are taking away, or somebody will start it again."
  },
  {
    id: "st-metop", med: "Metoprolol succinate 50 mg daily", syn: "metoprolol beta blocker stop the beta blocker toprol", phase: 1, good: false,
    text: "Careful. Beta blockers are on every caution list for this kind of weakness, and the evidence for the tablet form is thin; stopping one he has taken for years from one day to the next brings its own trouble, a fast heart, and angina in people with narrow coronary arteries. Halve it and taper it instead, and ask what it is for: he takes it for blood pressure, not for his heart, so another drug can replace it over a few days. What must not happen tonight is a beta blocker by vein."
  },
  {
    id: "st-aspirin", med: "Aspirin 81 mg daily", syn: "aspirin asa antiplatelet stop the aspirin", phase: 3, good: false,
    text: "Not now. He is immobile, 71, and receiving a treatment that itself raises the risk of a clot; the aspirin is the one antiplatelet drug left and it is not what will bleed tonight. It goes on while he lies still, by whatever route he has, and it comes off in daylight, when somebody writes down that the diagnosis it was given for is gone. Stopping it at two in the morning gains nothing and has to be explained at eight."
  },
  {
    id: "st-enox", med: "Enoxaparin 40 mg under the skin daily", syn: "enoxaparin lovenox heparin clot prevention stop the blood thinner", phase: 3, good: false,
    text: "No. This is the clearest indication on the chart: a man of 71 who will not move for a week, with an infection, receiving immune globulin, which adds its own risk of clots. It pauses for a lumbar puncture and for an operation, not for a weak diaphragm. If you are worried about bleeding, look at the platelets and the INR, which are 246 and 1.0."
  },
  {
    id: "st-ivig", med: "Immune globulin 10%, 33.6 g, running", syn: "ivig immune globulin stop the infusion immunoglobulin gamunex", phase: 3, after: "p-night", good: false,
    text: "Not for this. It has been running for an hour and he is getting worse, which is what it does: it works over days, not hours, so tonight is not its test. Stop it for a real reaction, and this is not one: no chills, no rash, no headache, a normal creatinine, a normal blood pressure. It can be paused for twenty minutes if somebody needs the line and the room. If it is stopped altogether tonight and the next dose is late, the day he turns the corner moves with it."
  },
  {
    id: "st-pyrido", med: "Pyridostigmine 30 mg every 6 hours by tube", syn: "pyridostigmine mestinon stop the symptom drug cholinesterase", phase: 4, after: "p-course", good: false,
    text: "No, not now that it is running. It is what holds his day together: within an hour of the first dose on Day 8 his voice held to a count of 50 and the left lid sat 2 mm higher. It was held on purpose through the crisis, because its side effects are saliva and mucus, and saliva was what he could not clear. Started four hours after the tube came out, and the dose rises with his strength. The time to stop it is before an operation, in the hands of the anesthetist, and even then only on the day."
  }
]

});
