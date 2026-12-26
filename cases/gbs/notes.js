/* The chart of the case "Legs like rubber", part 2: notes, medication record, timeline. Values: dossiers/gbs.facts.md. No citations in chart notes. */
CASEPACK({ id: "gbs",

notes: [
  /* ==================== phase 1: what was already written when neurology was called ==================== */
  {
    id: "n-uc", phase: 1, title: "Urgent care visit (outside record)", author: "Physician assistant, walk-in clinic", time: "Day −2 · 18:40",
    body: `<p><b>Reason for visit:</b> back pain for two days.</p>
<p><b>History:</b> 41-year-old line cook. Ache between the shoulder blades since Monday, now also in the low back. Pins and needles in both feet since Monday. Lifts heavy pots all day. “My knees gave way today with a stockpot in my hands.” No injury, no fever, no loss of bladder or bowel control. Denies recent illness. No medicines.</p>
<p><b>Vital signs:</b> 36.8 °C, pulse 96, blood pressure 142/88, respirations 18, saturation 99%.</p>
<p><b>Examination:</b> uncomfortable. Walks slowly, one hand on the counter. Tender beside the lumbar spine on both sides. Straight leg raise (lifting the leg with the knee straight) painful at 60 degrees, right and left. Strength good and equal on the table. Light touch intact. Reflexes: patellar 1+ on both sides, Achilles not elicited, patient unable to relax.</p>
<p><b>Assessment:</b> lumbar strain with sciatica.</p>
<p><b>Plan:</b> naproxen 500 mg twice a day with food. Cyclobenzaprine 5 mg at bedtime. Heat, no lifting for a week, work note given. Go to the emergency department for numbness in the saddle area, loss of bladder control, or weakness.</p>`
  },
  {
    id: "n-ems", phase: 1, title: "Ambulance run sheet", author: "Paramedic", time: "Day 0 · 10:24",
    body: `<p><b>Times:</b> call 09:38 · with the patient 09:49 · left the scene 10:02 · hospital 10:17.</p>
<p><b>Called for:</b> 41M, cannot stand up.</p>
<p><b>Found:</b> sitting on the toilet, third floor, no elevator, wife with him. Alert, sweating, talks in short sentences. Says his legs are “like rubber”, worse every day since Wednesday. Could not rise with one person helping. Two-person lift to the stair chair. Hands grip equally, both weak. Stroke screen negative: no droop on one side, no drift on one side, speech clear but quiet.</p>
<p><b>09:52:</b> pulse 108, blood pressure 150/92, respirations 22, saturation 98% on room air, end-tidal CO₂ 31, glucose 104.</p>
<p><b>09:58, upright on the landing:</b> pale, “everything is going gray”. Blood pressure 112/70, pulse 114. Leaned back: 146/88, color returns. Leaned further back: says he cannot get his breath. Carried and driven at 45 degrees.</p>
<p><b>History from wife:</b> fell on the stairs last night, slept sitting up. Urgent care on Wednesday for his back, new muscle relaxant.</p>
<p><b>Impression:</b> weakness, cause unknown. Anxious. <b>Handover</b> to the triage nurse, sheet left in the rack.</p>`
  },
  {
    id: "n-triage", phase: 1, title: "ED triage note", author: "Triage RN", time: "Day 0 · 10:26",
    body: `<p><b>CC:</b> “My legs are like rubber.”</p>
<p>41M by ambulance with his wife, in a stair chair. Low back pain 6/10 and tingling feet since Monday, leg weakness since Wednesday. Seen at urgent care on Wednesday, taking naproxen and a muscle relaxant. No injury. No loss of bladder or bowel control. No allergies.</p>
<p>Looks anxious, breathing fast, sweating. Speaks in short sentences. GCS 15. Moves all four limbs on request. Two people needed to slide him onto the stretcher.</p>
<p><b>Vital signs, 10:20:</b> 36.9 °C, pulse 112, blood pressure 158/94, respirations 22, saturation 98% on room air, pain 6/10, glucose 108.</p>
<p><b>ESI 3.</b> Bed 15. Fall-risk band on, rails up, urinal at the bedside.</p>`
  },
  {
    id: "n-ed", phase: 1, title: "ED provider note", author: "Emergency Medicine attending", time: "Day 0 · 13:05",
    body: `<p><b>HPI:</b> 41-year-old man, previously healthy, line cook, with four days of pain between the shoulder blades and in the low back, tingling in both feet, and legs that feel “like rubber”. Urgent care two days ago: lumbar strain with sciatica. This morning he could not get up from the toilet and his wife called an ambulance. No trauma, cancer, injection drug use, anticoagulant or fever. No numbness in the saddle area, no incontinence. Feels short of breath and “can’t get a full breath”. No recent illness: no cough or cold, home COVID test negative. Works 60 hours a week, worried about missing shifts.</p>
<p><b>Medicines:</b> naproxen and cyclobenzaprine since Wednesday. <b>Allergies:</b> none.</p>
<p><b>Exam:</b> anxious, sweating, breathing fast, close to tears once. Lungs clear, poor effort. Heart fast and regular. Abdomen soft. Back: tender beside the spine on both sides, no midline tenderness. Legs not swollen.<br><b>Neuro:</b> alert and oriented, face symmetric, speech clear. Moves all extremities, strength symmetric, effort limited by pain and anxiety. Light touch intact. Reflexes hard to elicit, patient tense. Rectal tone normal, no saddle anesthesia. Gait not tested because of pain.</p>
<p><b>Results:</b> CBC, BMP and TSH normal, potassium 4.1. CK 240. hs-troponin T 7. D-dimer 0.31. ECG: sinus tachycardia 118. Chest film: no acute disease, low volumes, poor effort. MRI lumbar spine without contrast: mild L4–L5 disc bulge, no stenosis, no compression of the cauda equina. Bladder scan after voiding: 40 mL.</p>
<p><b>Course:</b> acetaminophen 1 g by mouth, lidocaine patch, Ringer’s lactate 1 L. Pain 6 to 5. Pulse 112 to 118.</p>
<p><b>Assessment and medical decision making:</b></p>
<ol>
<li>Back pain with tingling and a feeling of weakness. Cauda equina syndrome was the concern and is excluded: normal MRI, normal tone, empty bladder. Exam grossly nonfocal.</li>
<li>Fast pulse and fast breathing. Pulmonary embolism unlikely: Wells 1.5 (pulse only), D-dimer negative. No anemia, thyroid or cardiac cause. Most consistent with pain and anxiety. Overbreathing would also explain the tingling.</li>
</ol>
<p><b>Plan:</b> lorazepam 1 mg by mouth and reassess. Nerve conduction and EMG as an outpatient, first slot Tuesday 14:30. Neurology paged to agree before he goes. Home with his wife if so.</p>
<p><i>Department at 13:05: 22 boarders, 41 in the waiting room.</i></p>`
  },

  /* ==================== phase 2: localize and measure ==================== */
  {
    id: "n-neuro", phase: 2, title: "Neurology ED consult", author: "Neurology resident / attending", time: "Day 0 · 14:50", veil: "The team’s own examination, reasoning and plan, with tests that you may not have ordered. Write down yours first.",
    body: `<p><b>Asked:</b> back pain and weak legs in a 41-year-old man. Lumbar MRI and CK normal, “grossly nonfocal”. Home with an outpatient EMG?</p>
<p><b>Short answer: no.</b> He has flaccid weakness of all four limbs, face, throat and neck, with lost reflexes. It is two days old and getting worse, and the breathing muscles are involved.</p>
<p><b>History.</b> Well until Monday (Day −4), when both feet began to tingle and a deep ache started between the shoulder blades, later in the low back and thighs. Wednesday: needed the rail on the stairs, knees buckled under a stockpot. Thursday: went up the last flight sitting. Today: could not get up from the toilet. Since Thursday also weak hands, air leaking at the lips, coughing on rice and tea, and sleeping propped up because he cannot breathe flat. Gray vision when he is sat up (ambulance: 150/92, then 112/70). No double vision, band around the trunk, saddle numbness or incontinence.</p>
<p>After asking who would read it, he told me about <b>three days of watery diarrhea with fever that began on Day −12, two days after he tasted undercooked chicken at work</b>. No vaccine, tick, travel, nitrous oxide, home-canned food, wound, toxin or HIV risk. Never a panic attack. Urgent care on Wednesday wrote “Achilles not elicited”.</p>
<p><b>Examination, 13:40 to 14:25.</b> Lying 164/98, pulse 118. Sitting 118/70, pulse 126, vision gray. Breathing 24, shallow. Counts to 19 on one breath, weak cough. Alert, language and attention normal. Pupils, lids and eye movements normal. <b>Face weak on both sides</b> (lashes not buried, cheeks leak), nasal voice, coughs on 50 mL of water. <b>Neck flexion 4.</b> Power, right equal to left: shoulders, elbows and wrists 4, finger spread 4−, hip flexion 3, knee extension 3+, ankle dorsiflexion 2. <b>MRC sum score 40 of 60.</b> Tone low, no wasting. <b>Reflexes absent</b> at ankles, knees and triceps with reinforcement, a trace at the biceps. Plantars silent. Vibration 3 s at the big toes, pin nearly normal, <b>no level on the trunk</b>, saddle and anal tone normal. Straight leg raise painful at 45 degrees on both sides. Does not rise from a chair. Walks ten meters only when held, feet slapping. No positive functional signs.</p>
<p><b>Measured at 14:00:</b> vital capacity 2.5 L (35 mL/kg, about half of what his age and height predict), MIP 48, MEP 62 cm H₂O. Arterial blood gas: pH 7.46, pCO₂ 33. Saturation 98%.</p>
<p><b>Reviewed:</b> the lumbar MRI shows normal roots and conus, but has no contrast and stops at T11. The chest film has small volumes and high diaphragms. Potassium was 4.1 while he was weak.</p>
<p><b>Where is it?</b> Weak arms and a weak face cannot come from the lumbar spine. Low tone and lost reflexes put the lesion outside the brain and cord: root, nerve, junction or muscle. Tingling and lost vibration mean that sensory fibers are involved, and junction and muscle have none. Hips almost as weak as feet, back pain and a painful leg raise point to the roots. The pressure and the fixed pulse add the autonomic nerves. <b>Nerve roots and nerves, both sides, motor more than sensory.</b></p>
<p><b>What does this within days?</b></p>
<ul>
<li><b>Acute immune inflammation of roots and nerves after an infection:</b> first by a long way. Tempo, symmetry, face, reflexes, autonomic signs and the diarrhea all fit.</li>
<li><b>Cord</b> (compression, inflammation, infarct): the one not to miss, because a cord in shock is floppy too. Against it: weak face, no level, normal anal tone, abdominal reflexes present. Checked again at every round.</li>
<li><b>Junction</b> (botulism, myasthenia, tick): eyes and pupils normal, feeling disturbed, no tick on a full search.</li>
<li><b>Muscle, salts, porphyria:</b> CK and potassium normal. Magnesium, phosphate and urine porphobilinogen sent.</li>
<li><b>Nitrous oxide, B12, metals:</b> nothing in the history. A normal B12 alone would not settle it, so methylmalonic acid goes too.</li>
<li><b>Infection or tumor in the spinal fluid</b> (HIV, Lyme, West Nile, lymphoma): the reason to tap him today is to count cells.</li>
<li><b>Functional weakness or panic:</b> he is frightened, with reason. Fear does not abolish reflexes, and the positive signs are missing.</li>
</ul>
<p><b>Risk.</b> Two days from weakness to admission, a weak face and a sum score of 40 give 5 of 7 points for needing a ventilator. In that band about two in three did, within a week.</p>
<p><b>Recommendations</b></p>
<ol>
<li>He does not go home. The neuro ICU holds a bed until 17:00. We decide with the spinal fluid and the next vital capacity.</li>
<li>Vital capacity, MIP, MEP, breath count and neck flexion every 3 to 4 h. Call at 20 mL/kg, 30, 40, a fall of 30% (1.75 L), or a count under 15. A saturation of 98% or a “normal” pCO₂ is no comfort.</li>
<li>Nothing by mouth. Lorazepam and cyclobenzaprine canceled: he cannot afford a sedative. Naproxen stopped, for his kidneys.</li>
<li>Lumbar puncture this afternoon. A normal protein on day 2 of weakness will not change my mind.</li>
<li>Blood before any treatment: Mg, phosphate, B12, methylmalonic acid, HIV, hepatitis, Lyme, immunoglobulins, nerve antibodies. Freeze serum.</li>
<li>If he needs a tube: rocuronium, <b>never succinylcholine</b>, however normal the potassium.</li>
<li>No second lumbar MRI. Nerve conduction on Monday, in the hospital. Treatment is decided this evening.</li>
<li>Telemetry, bladder scan every 4 h. Nobody sits him up alone.</li>
</ol>
<p>I told him and Naomi what I think, what I do not know yet, and that the next two days matter most. He asked if he can keep his Sunday. I said no.</p>`
  },
  {
    id: "n-lp", phase: 2, after: "p-tap", title: "Procedure note: lumbar puncture", author: "Neurology resident", time: "Day 0 · 15:55", veil: "The procedure, the result and what the team made of it. Decide first what you want to learn from this fluid.",
    body: `<p><b>Indication:</b> flaccid weakness with lost reflexes. To look for cells (infection, lymphoma) and to record the protein.</p>
<p><b>Consent:</b> from the patient. He repeated the reason and the risks in his own words (headache, bleeding, infection, sore back). Wife present.</p>
<p><b>Safety:</b> platelets 312, INR 1.0, PTT 29 s, no anticoagulant, none given today. Lumbar MRI reviewed: no mass and no collection at the level of the needle. Vital capacity 2.5 L at 14:00. Because he cannot breathe flat, a respiratory therapist stood at his head, and the bed was level only for the 40 s of the pressure reading.</p>
<p><b>Procedure, 15:30 to 15:46:</b> left side, L3–L4, sterile technique, lidocaine 1% 4 mL. 22-gauge atraumatic needle, first pass. <b>Opening pressure 16 cm H₂O.</b> Clear, colorless fluid, 12 mL in four tubes, plus 1 mL frozen. Closing pressure 12. Stylet back in, needle out, dry dressing.</p>
<p><b>During:</b> respirations up to 30, saturation 97 to 98%, pulse 118 to 124. Sat up as soon as the needle was out. No flat bed rest: it does not prevent a headache, and he cannot do it.</p>
<p><b>Sent:</b> cells in tubes 1 and 4, protein, glucose, Gram stain, culture. Serum glucose at the same time.</p>
<p><b>Complications:</b> none. First enoxaparin at 22:00, more than 6 h after the needle.</p>
<p><b>Added at 16:40, result:</b> WBC 2, RBC 1, <b>protein 38 mg/dL (15 to 45)</b>, glucose 66 with a serum glucose of 112. Gram stain without organisms. <b>Normal.</b> This makes an infection or a lymphoma of the roots unlikely. It does not make our first diagnosis unlikely: two days into the weakness, the protein is still normal in about half. The emergency attending, the bed office and the neuro ICU were told both sentences.</p>`
  },

  /* ==================== phase 3: neuro ICU, first week ==================== */
  {
    id: "n-icu", phase: 3, after: "p-board", title: "Neurocritical care admission note", author: "Neurocritical care attending", time: "Day 0 · 18:20", veil: "The plan for the night. Write down first what you would treat, what you would measure, and at which numbers you want to be called.",
    body: `<p><b>In one sentence:</b> 41-year-old cook, healthy until Monday, with two days of spreading flaccid weakness of limbs, face, throat and neck, lost reflexes, a blood pressure that drops when he sits, and a vital capacity of 2.5 L at 14:00 and 2.3 L at 16:45.</p>
<p><b>Why here:</b> speed, weak throat, falling numbers, unstable pressure. The normal spinal fluid does not lower the level of care.</p>
<p><b>On arrival, 17:30:</b> alert, propped at 45 degrees, short phrases, wet voice, swallows his saliva. Pulse 118, 160/92, respirations 24, 98% on room air. Quiet bases. Face and neck 4 of 5, sum score 40 of 60, no reflexes. Neurology’s sheet repeated together with their resident, so that we both score the same way.</p>
<p><b>Plan by problem</b></p>
<ol>
<li><b>Breathing.</b> Vital capacity, pull (MIP), push (MEP), breath count and neck flexion every 3 to 4 h, more often once they fall. Same therapist through the shift, lips held because the face leaks. <b>Call me at home, at any hour, for:</b> vital capacity 1.75 L (30% down) or 1.44 L (20 mL/kg), MIP weaker than 30, MEP below 40, a count under 15, or saliva that he can no longer swallow. If he needs a tube, it will be a planned one, by day, with a full team. Rocuronium and its antidote sugammadex in the room. Sign over the bed: NO SUCCINYLCHOLINE. No breathing mask (BiPAP): his face and throat are weak, and it would make the numbers look better than he is.</li>
<li><b>Throat.</b> Nothing by mouth, head up, suction within his reach, teeth brushed every 4 h.</li>
<li><b>Pressure and pulse.</b> Arterial line this evening. First look for the trigger: bladder, pain, suction, position. Treat only above 180 or below 90 systolic for more than 10 min, and only with drugs that are gone in minutes: clevidipine to lower it, phenylephrine or a little fluid to raise it. No labetalol, metoprolol, clonidine or dexmedetomidine. Atropine at the bedside, pads for the external pacemaker in the drawer.</li>
<li><b>Treatment.</b> Agreed with neurology: immunoglobulin 0.4 g/kg a day for five days, 28.8 g a day at 72 kg, first dose tonight. Plasma exchange would do as well. Immunoglobulin needs no large line and no machine, and his circulation will not like shifts of volume. He signed at 17:45 after we went through headache, clots, kidney injury, allergy and sterile meningitis. We do not wait for the IgA level; epinephrine in the room for the first hour. No steroids.</li>
<li><b>Bladder.</b> Passed 150 mL at 17:50 with effort. Scan every 4 h.</li>
<li><b>Clots.</b> Enoxaparin 40 mg at 22:00, stockings and pumps now.</li>
<li><b>Pain.</b> Acetaminophen by vein. Fentanyl 25 µg only with the nurse in the room. Gabapentin once the airway is safe.</li>
<li><b>Eyes and skin.</b> The lids do not close: ointment every 4 h, taped at night. Heels off the bed. Turned every 2 h, slowly.</li>
<li><b>Talking.</b> He is awake and clear and will stay so. Tonight we practice: eyes up is yes, eyes down is no. Letter board on the wall.</li>
<li><b>Goals.</b> Full code. He agrees to a ventilator “for a while, if it comes out again”. His wife Naomi speaks for him, form signed at 17:55.</li>
</ol>`
  },
  {
    id: "n-night", phase: 3, after: "p-q5", title: "Neurocritical care, the first night", author: "Neurocritical care attending", time: "Day 1 · 06:40", veil: "What was measured that night, and what the attending did at each call. Decide first what you would have done at 22:15, at 04:00 and at 06:00.",
    body: `<p><b>20:10.</b> Vital capacity 2.1 L (29 mL/kg), MIP 40, count 17, sum score 36, pCO₂ 36. Down 16% in six hours. The anesthesia attending knows the name and the bed.</p>
<p><b>22:15 to 22:40.</b> No urine since 17:50 and no urge. Pressure 186/104. Scan 380 mL, catheter, 400 mL clear, 138/82 ten minutes later. Examined again, because a bladder that fails on day 2 is also a cord sign: pin sharp all the way up the trunk, anal tone and squeeze normal, abdominal reflexes present, arms and face weak as before. Discussed with neurology by phone. An MRI of the whole spine needs 50 min flat, and he manages 40 s. With the arms, the face and a normal sphincter against the cord, we do not scan tonight. Trunk level and anal tone at every neuro check, MRI as soon as he can lie flat.</p>
<p><b>00:00.</b> 1.9 L, count 16. Immunoglobulin finished at 23:20, no reaction.</p>
<p><b>04:00.</b> 1.7 L, 32% below the first value. The night nurse called me at home, as written in the order. I came in. MIP 36, MEP 43, count 15. He talks in single words and is awake.</p>
<p><b>06:00.</b> 1.5 L (21 mL/kg), MIP 34, count 14, neck 3. Saliva pools in his cheeks and the nurse suctions his mouth every half hour. Respirations 28, saturation 98%. Arterial gas pH 7.40, pCO₂ 40: normal on paper, and it was 33 yesterday at two. The day team of anesthesia is told. Next vital capacity at 09:00, then we decide on rounds.</p>`
  },
  {
    id: "n-family", phase: 3, after: "p-tube", title: "Family meeting", author: "Neurology attending, with neurocritical care", time: "Day 1 · 09:50", veil: "The words the team used. Say yours aloud first.",
    body: `<p><b>Present:</b> Kenji, Naomi, his night nurse who stayed on, the neurocritical care attending, neurology. At the bedside, sitting down, 35 minutes. Phones off.</p>
<p><b>Behind the talk:</b> vital capacity 1.9 L at midnight, 1.7 at 04:00, 1.5 at 06:00, 1.3 at 09:00 (18 mL/kg). MEP 37. Neck 3. He can no longer clear his saliva. On rounds at 09:10 we decided to intubate him today.</p>
<p><b>First we asked:</b> “What have you understood so far, and what worries you most?” He said: “That I fall asleep and nobody sees that I stopped breathing.” So we began there: “Somebody will be in this room all the time, and the machine does not sleep.”</p>
<p><b>What we said, as we said it:</b></p>
<p>“The wires that carry the signal from your spine to your muscles are inflamed. Your own defense is doing it, most likely after the stomach infection. Your muscles are fine. Your brain is fine. Wires like these can heal, and mostly they do. But this week it gets worse before it gets better.”</p>
<p>“Your breathing has half the strength it had yesterday at two. We do not want to wait for an emergency at night. We want to put the breathing tube in this morning, calmly, while you can still help us. You will be asleep for that part.”</p>
<p>“We expect the tube to come out again. In weeks, not in days. You will not be able to talk while it is in. You will hear us, and we will know that you hear us.”</p>
<p><b>What we said we do not know:</b> how long, and how much comes back. Most people walk again. Some keep tired legs. A few die, mostly from pneumonia, clots or the heartbeat, and that is why he is in this room.</p>
<p><b>What he asked:</b> “Will I be awake?” Yes, most of the time, and with something for pain. “Will I feel it go in?” No. “What if it does not come back?” Then we talk again, with Naomi, in two weeks, and nothing is decided behind his back.</p>
<p><b>What Naomi asked:</b> how he will talk. We practiced with both of them: eyes up yes, eyes down no, then the letter board. Her first word from him was SOUP.</p>
<p><b>Decided:</b> he agrees to the tube and the ventilator, and to a tracheostomy if it takes longer. Full code. Naomi speaks for him if he cannot. He understands and can say back what will happen and why. Consent signed, his hand steadied by the nurse.</p>
<p><b>10:40:</b> he called Emi, the nurse held the phone. “I have to borrow a machine to breathe. I cannot talk for a while, but I hear everything. The bike waits for me.” A child-life specialist will see Emi before her first visit.</p>`
  },
  {
    id: "n-airway", phase: 3, after: "p-tube", title: "Procedure note: planned intubation", author: "Anesthesiology attending", time: "Day 1 · 11:55", veil: "When, how and with which drugs the tube went in. Write down your own plan first.",
    body: `<p><b>Indication:</b> failing breathing muscles. Last numbers at 11:00: vital capacity 1.1 L (15 mL/kg, down 56% in 21 h), MIP 28, MEP 33, count 9, respirations 32, pCO₂ 44 with pH 7.36, saturation 97% on room air. The saturation and the blood gas are not why we are here.</p>
<p><b>Airway:</b> mouth opens well, Mallampati 2, neck supple, neck flexion 3. Nothing by mouth since 14:20 yesterday, treated as a full stomach because his gut is slow. Earlier anesthesia at 19 without trouble, none in the family.</p>
<p><b>Drugs that were not in the room:</b> succinylcholine. Muscle that has lost its nerve supply grows receptors over its whole surface and can release a lethal amount of potassium. His potassium of 3.9 this morning says nothing about that risk.</p>
<p><b>Preparation:</b> head up 30 degrees, high-flow oxygen by nose and mask for 4 min, saturation 100%. Arterial line running. Phenylephrine and atropine drawn up. Second operator, video laryngoscope, bougie and front-of-neck set open.</p>
<p><b>11:22 etomidate 20 mg, rocuronium 80 mg IV. 11:24 tube in:</b> video laryngoscope, full view of the cords, size 8.0, first pass, 23 cm at the teeth, carbon dioxide trace on six breaths, both sides heard. Lowest saturation 98%.</p>
<p><b>Circulation:</b> 166/100 before, 92/54 at 11:26, phenylephrine 100 µg once, 124/72 at 11:28. Pulse 128 to 96, no pause.</p>
<p><b>After:</b> chest film 11:50, tip 4 cm above the carina, small collapse at the left base. Ventilator 500 mL x 14, PEEP 5, oxygen 40%, then 30%. Blood gas 12:15: pH 7.41, pCO₂ 39. Propofol 20 µg/kg/min for the afternoon only. Own breaths back at 12:50. Sugammadex 1,152 mg was in the room and not needed.</p>
<p><b>Timing, for the record:</b> decided at 09:10, done at 11:24. The time went to his wife’s arrival, the talk, the phone call to his daughter and a full team. He was never alone and never short of oxygen. Two hours was the outer limit. With his 04:00 number we would book the room for 08:00 next time.</p>`
  },
  {
    id: "n-cards", phase: 3, after: "p-storm", title: "Cardiology consult", author: "Cardiology attending", time: "Day 2 · 15:30", veil: "The answer of the cardiologist. Decide first: a pacemaker, a drug, or neither?",
    body: `<p><b>Asked:</b> 6-second pause at 14:20. Does he need a pacemaker?</p>
<p><b>What happened:</b> tracheal suction, second pass, about 15 s. Pressure rose to 190/110 and the pulse to 136. Then the sinus node stopped for 6.0 s, two slow beats followed, then sinus rhythm at 62 and pressure 84/50. Suction stopped, 100% oxygen, legs raised, 250 mL Ringer’s lactate. 120/70 and 104 a minute after 3 min. No atropine was needed. He was awake for all of it.</p>
<p><b>Tracing:</b> sinus rhythm before and after, PR 152 ms, QRS 90 ms, QTc 438 ms. The P waves slow and then vanish together with the QRS: the sinus node was switched off. This is not a block below it.</p>
<p><b>Echocardiogram today:</b> ejection fraction 62%, normal valves, no strain on the right heart. Troponin T 9 ng/L. Potassium 4.0, magnesium 2.1.</p>
<p><b>Impression:</b> vagal pause set off by suction, in a man whose autonomic nerves are inflamed like the others. The heart is healthy. The pulse of 110 to 130 and the pause are two faces of the same problem.</p>
<p><b>Recommendations</b></p>
<ol>
<li>No permanent pacemaker: the cause is expected to heal.</li>
<li>Pads on his chest until a full week without a pause. Atropine 1 mg at the bedside.</li>
<li>100% oxygen before each suction, closed system, one pass, under 10 s, eyes on the monitor. Glycopyrrolate 0.2 mg IV five minutes before, for the next 48 h.</li>
<li>If there is another pause above 3 s in spite of this: call us, temporary wire the same day.</li>
<li>Do not treat the pulse of 120. No beta-blocker, no diltiazem, no clonidine, no dexmedetomidine.</li>
<li>Slow turns. Sit him up in steps.</li>
</ol>
<p>I explained to him what the pause was and what we changed. He had spelled WHAT WAS THAT. Now he knows.</p>`
  },
  {
    id: "n-d5", phase: 3, after: "p-days", title: "Neurology progress note, Day 5", author: "Neurology attending", time: "Day 5 · 09:30", veil: "The team’s reading of the nerve study and the scan. Look at both yourself first.",
    body: `<p><b>Since yesterday:</b> no pause since Day 2. The fifth and last dose of immunoglobulin ended at 23:20. Slept three hours.</p>
<p><b>He says</b> (eyes and letter board): calves and heels burn, 6 of 10. The worst time is between three and five in the morning. TELL ME BEFORE: people touch him without a word. There is a sign over the bed now.</p>
<p><b>Examination:</b> awake, follows everyone with his eyes. Eye movements and pupils normal. Face 3, neck 2. Shoulders and elbows 2, wrists 1, hips 1, knees and ankles 0. <b>Sum score 12 of 60</b>, after 40, 36, 30, 24 and 16. No reflexes. Pin felt everywhere on the trunk, no level. Vital capacity 0.4 L.</p>
<p><b>Results since Monday</b></p>
<ul>
<li><b>Nerve conduction and EMG, Day 3 (day 5 of weakness).</b> F waves absent in the median, ulnar, fibular and tibial nerves, H reflexes absent on both sides: the signal does not get through the roots. Long distal latencies (median 6.4 ms, fibular 8.1 ms). The muscle response falls by more than half between wrist and elbow (5.2 to 2.4 mV) and between ankle and knee (2.6 to 1.1 mV): partial block. Median and ulnar sensory responses small, sural normal. No fibrillations, and none expected this early. In plain words: the insulation of roots and nerves is damaged, and the axons still answer at the wrist and the ankle.</li>
<li><b>MRI of the whole spine with contrast, Day 3.</b> Smooth, thin enhancement of the cauda equina roots, the front ones more than the back ones. Cord normal from C1 to the conus. No compression, no nodules. This closes the question that his bladder had opened.</li>
<li>HIV, hepatitis B and C, Lyme, porphobilinogen, B12, methylmalonic acid, homocysteine and metals: normal.</li>
<li>Sodium 132 yesterday was not real. The blood gas machine read 136 and the osmolality was 287. The protein of the immunoglobulin misleads the laboratory analyzer. Do not restrict fluid.</li>
</ul>
<p><b>Assessment:</b> day 7 of weakness. Acute immune inflammation of nerve roots and nerves, motor more than sensory, with autonomic involvement. The course, the nerve studies and the MRI agree. He is at the lowest point or close to it. The trigger is still open.</p>
<p><b>What would make me doubt it:</b> a level, one side clearly weaker, many cells in the spinal fluid, or getting worse beyond four weeks.</p>
<p><b>Plan</b></p>
<ol>
<li>The treatment is complete. It works over weeks. No steroids, no plasma exchange on top, no second course because he is not better on Day 5.</li>
<li>Gabapentin 300 to 600 mg three times a day from tomorrow.</li>
<li>Splints for wrists and ankles at night, all joints moved twice a day, no exhausting exercise.</li>
<li>Psychology tomorrow. Clock, calendar and a window. The same nurses where the roster allows it.</li>
<li>Stool for pathogen PCR. Yesterday’s sample was refused because it was formed. I spoke with the laboratory: they will run the next one.</li>
<li>Naomi, this afternoon, in person: “This is the bottom, or close to it. The next change may take two weeks, and you will see it in his hands first.”</li>
</ol>`
  },

  /* ==================== phase 4: late results and recovery ==================== */
  {
    id: "n-d10", phase: 4, after: "p-results", title: "Neurology progress note, Day 10", author: "Neurology attending", time: "Day 10 · 10:15", veil: "The answer to Naomi’s question. Give yours first.",
    body: `<p><b>Question from the ICU team and from Naomi:</b> he is no better. Should he have a second course?</p>
<p><b>Where he is:</b> day 12 of weakness, tenth day on the ventilator. Sum score 12, the same as on Day 5 and Day 7. Neck 2, face 3. Vital capacity 0.4 to 0.5 L. Pressure steadier, last swing on Day 6. Temperature 37.6 °C, after 38.6 on Day 8: pneumonia in the right lower lobe, <i>Staphylococcus aureus</i> sensitive to methicillin, cefepime changed to cefazolin today, seven days in all.</p>
<p><b>New results</b></p>
<ul>
<li><b>Second spinal fluid, Day 9:</b> 3 cells, <b>protein 168 mg/dL</b> (38 on Day 0). Culture and cytology negative, blood cultures of Day 8 without growth. We tapped again because of the fever and the lack of progress, 12.5 h after one dose of enoxaparin and 11.5 h before the next, so that no dose was missed.</li>
<li><b>Stool PCR, Day 8:</b> <i>Campylobacter jejuni</i>, in a sample from Day 7. The diarrhea ended 17 days before that sample. No antibiotic: he has no diarrhea, and it would not change the nerves. The infection is reportable. I told him first that the report goes to the health department, and that his employer does not hear it from us. Eyes up.</li>
<li><b>Nerve antibodies:</b> anti-GM1 pending.</li>
</ul>
<p><b>Diagnosis: Guillain-Barré syndrome</b>, demyelinating form by nerve conduction, after <i>Campylobacter</i> enteritis. Four pieces now stand together: weakness of both sides with lost reflexes, one course that reached its lowest point on day 7 of weakness, few cells with a high protein, and typical nerve conduction.</p>
<p><b>Second course? No.</b></p>
<ul>
<li>About four in ten people do not improve in the first four weeks after a full course. Day 10 without change is not a failure of treatment.</li>
<li>A second course of immunoglobulin was tested against placebo in 93 people with a poor outlook like his. It did not help at four weeks, and serious events, clots among them, were about twice as frequent.</li>
<li>Plasma exchange now would wash out what he was given. In the large trial, one treatment after the other was no better than one alone.</li>
<li>Steroids do not work in this disease. By mouth they seem to slow recovery.</li>
<li><b>What would change this:</b> if he improves or holds and then clearly gets worse within eight weeks. That is a treatment-related fluctuation (6 to 10 in 100), and it is treated again. Worse after eight weeks, or a third time, means chronic inflammatory neuropathy that began fast.</li>
</ul>
<p><b>Are we missing something?</b> Symmetric, no level, cord clean on MRI, 3 cells. Because recovery has not begun I asked for antibodies against the proteins beside the node (neurofascin-155, contactin-1, Caspr1), in the serum we froze on Day 0, before the immunoglobulin. They would change the treatment. I expect them to be negative.</p>
<p><b>Outlook, said to both of them together:</b> the score that estimates who walks again at six months (mEGOS: age, diarrhea before, strength) was 6 of 9 at the door and 11 of 12 on Day 7. That is a long road, months and not weeks. Most people walk again. I did not promise a date.</p>
<p><b>Plan</b></p>
<ol>
<li>Tracheostomy on Thursday, Day 13. Nothing in arms, neck or breath has started to return, and the tube in his mouth hurts and keeps him silent. He agreed twice, an hour apart. Enoxaparin is left out the evening before.</li>
<li>Strength sheet and vital capacity once a day, by the same examiner.</li>
<li>Gabapentin 600 mg three times a day, heels free, turned with a warning.</li>
<li>Psychology every second day. He is not delirious. He has bad dreams, and he is bored.</li>
<li>Emi comes on Wednesday with the child-life specialist. She has a drawing for the ceiling.</li>
</ol>`
  },
  {
    id: "n-dc", phase: 4, after: "p-vent", title: "Discharge summary", author: "Neurology inpatient team", time: "Day 40 · 11:00",
    body: `<p><b>From</b> the neuro ICU (Day 0 to 28) and neurology, 9 East (Day 28 to 40), <b>to</b> inpatient rehabilitation.</p>
<p><b>Main diagnosis:</b> Guillain-Barré syndrome, acute inflammatory demyelinating form, after <i>Campylobacter jejuni</i> enteritis. Brighton level 1.</p>
<p><b>With it:</b> failure of the breathing muscles, ventilated on 26 days (Day 1 to 26). Tracheostomy Day 13, tube out Day 38. Weakness of face and throat. Autonomic instability with a 6-second sinus pause on Day 2. Retention of urine, catheter Day 0 to 24. Mild ileus Day 4. Ventilator-associated pneumonia Day 8, methicillin-sensitive <i>S. aureus</i>, treated for seven days. Neuropathic pain. Weight 72 to 63.8 kg.</p>
<p><b>Course</b></p>
<ul>
<li><b>Arrival.</b> Came on day 2 of weakness with tingling, back pain and legs “like rubber”. Lumbar MRI and CK were normal and discharge was planned. Reflexes were absent, face and neck weak, single breath count 19, vital capacity 2.5 L (35 mL/kg). Spinal fluid on Day 0 was normal (protein 38). EGRIS 5 of 7.</li>
<li><b>Breathing.</b> 2.5, 2.1, 1.5 and 1.1 L in 21 hours, saturation 97 to 98% throughout. Intubated by plan on Day 1 with etomidate and rocuronium. Lowest vital capacity 0.4 L on Day 5. First minutes alone on Day 16, last night on the ventilator Day 26, now 2.6 L (36 mL/kg).</li>
<li><b>Treatment.</b> Immunoglobulin 28.8 g a day for five days, 144 g in all, first dose 7 h 20 min after neurology saw him. No steroids, no second course, no plasma exchange.</li>
<li><b>Proof.</b> Nerve conduction on Day 3 demyelinating, F waves and H reflexes absent, sural response spared. MRI on Day 3: smooth enhancement of the cauda equina roots, normal cord. Protein 168 on Day 9. Stool PCR <i>Campylobacter jejuni</i> on Day 8. Anti-GM1 IgG 62 IV (normal 29 or less) on Day 11. Paranodal antibodies negative on Day 24.</li>
<li><b>Strength (sum of 60).</b> 40 on arrival, 12 from Day 5 to Day 12, first gain in the wrists on Day 15, 28 on Day 26, <b>40 today: the same number as on the first day, going the other way.</b></li>
</ul>
<p><b>Today:</b> face 4, voice clear, eats normal food. Arms 4, hips and knees 3, ankles 2. Reflexes: biceps trace, none in the legs. Moves from bed to wheelchair with one person, stands for 20 s between bars. Pressure 122/74 lying, 116/72 sitting. Passes urine without a catheter.</p>
<p><b>What he remembers,</b> in his words: “I heard everything. They talked about their weekend over my chest. The worst was not the tube. The worst was three in the morning, when the machine beeps and nobody says why. The best was Grace on nights. She said, Kenji, I am going to turn you now, and then she turned me. I spelled SOUP and Naomi cried, so I did not spell SOUP again.” With the speaking valve on Day 19 his first words to her were: “Did she ride it?”</p>
<p><b>Medicines:</b> gabapentin 600 mg three times a day. Enoxaparin 40 mg SC daily until he walks. Senna 17.2 mg at night. Acetaminophen 650 mg every 6 h as needed. Artificial tears.</p>
<p><b>For rehabilitation</b></p>
<ul>
<li>Exercise in short blocks with rest between them. Stop before he is spent.</li>
<li><b>Call neurology</b> if he loses strength he had, by two grades in one muscle or by a rise in help needed, until Day 54 (eight weeks from the first weakness) and beyond. Vital capacity once a week.</li>
<li>Ankle splints. Watch the pressure when he first stands. Watch his mood and his sleep; the psychologist’s notes go with him.</li>
</ul>
<p><b>Alert, in the chart and on a card in his wallet:</b> NO SUCCINYLCHOLINE. The risk can outlast the weakness.</p>
<p><b>Follow-up:</b> neurology clinic at four months.</p>`
  },
  {
    id: "n-clinic", phase: 4, after: "p-clinic", title: "Neurology clinic, four months and one year", author: "Neurology attending", time: "Day 120 · 10:00",
    body: `<p><b>Day 120.</b> Home since Day 75. Climbs his three floors with the rail and one rest. Cane outdoors, none at home. No setback at any time: more than eight weeks have passed since the first weakness, so this was one illness and not the start of a chronic one.</p>
<p><b>What troubles him:</b> not strength but tiredness. By two in the afternoon he is “a phone at five percent”. Burning feet at night, 2 of 10. About once a week the dream that began on the ventilator: he is in the walk-in freezer at work, and the door will not open. He has not been back to the restaurant. He is afraid that he will drop something in front of the others.</p>
<p><b>Examination:</b> face, neck and arms normal. Hips, knees and ankles 4. <b>Sum score 54 of 60.</b> Reflexes: biceps 1+, knees trace, ankles absent. Rises from a chair with crossed arms. Ten meters in 9 s without the cane, cannot run: disability grade 2 (0 is well, 6 is death). Pressure 124/76 lying, 120/78 standing. Vital capacity 4.1 L.</p>
<p><b>Said and planned</b></p>
<ul>
<li>Tiredness after this illness is common. It is not laziness, and it does not measure how well the nerves have healed. Graded exercise helps: a stationary bicycle, three times a week, a little more every two weeks.</li>
<li>Gabapentin down by 300 mg a week, to stop if the feet allow it.</li>
<li>Half shifts from month six, first at the cold station, sitting when he wants. The letter for the employer says what he can do and not what he had.</li>
<li>His illness did not follow a vaccine. He can have the influenza vaccine this fall; each other vaccine is weighed on its own.</li>
<li>It rarely comes back (2 to 5 in 100). New tingling with weakness that spreads: emergency department, the same day, and show them the card.</li>
<li>The psychologist has seen him five times since he came home. That goes on.</li>
</ul>
<hr>
<p><b>One year.</b> Walks in without a cane. Full shifts since month nine, four days a week. Legs heavy after eight hours. Sleeps through. No gabapentin. Sum score 58, ankle dorsiflexion still 4, ankle reflexes still absent, and they may never come back; he does not need them. Vital capacity 4.7 L. Disability grade 1: minor signs, can run. Succinylcholine alert kept.</p>
<p>He runs. Not far: to the second lamp post, beside a bicycle with no training wheels. Emi waits there for him.</p>
<p>About the chicken he says: “I use a thermometer now.”</p>
<p>No further visits planned. He knows how to reach us.</p>`
  }
],

/* after / until: from which step of the path a row is known, and when a newer row takes its place. Nothing here tells of a later day than its step */
mar: [
  /* ---------- before the hospital and in the emergency department */
  { phase: 1, until: 2, med: "Naproxen 500 mg PO twice a day (urgent care)", given: "Day −2 evening to Day 0 morning, 4 tablets", note: "Did not help." },
  { phase: 1, until: 2, med: "Cyclobenzaprine 5 mg PO at bedtime (urgent care)", given: "Day −2, Day −1", note: "Made him sleepy. Did not help." },
  { phase: 1, med: "Lactated Ringer’s 1,000 mL IV", given: "Day 0 10:55 to 11:50", note: "Pulse 112 before, 118 after. He was not dry." },
  { phase: 1, med: "Acetaminophen 1,000 mg PO", given: "Day 0 11:05", note: "Pain 6 to 5. Swallowed with one sip, no cough noted." },
  { phase: 1, until: 3, med: "Lidocaine 5% patch, low back", given: "Day 0 11:05, off at 23:00", note: "" },
  { phase: 1, until: 2, med: "Lorazepam 1 mg PO", given: "Ordered Day 0 13:05, <b>not yet given</b>", note: "For anxiety." },
  /* ---------- afternoon of Day 0 */
  { phase: 2, med: "Lorazepam 1 mg PO", given: "<b>Canceled</b> Day 0 14:20, never given", note: "No sedative for a man whose breathing muscles are failing." },
  { phase: 2, med: "Cyclobenzaprine and naproxen", given: "<b>Stopped</b> Day 0 14:20", note: "Four tablets of naproxen and two of cyclobenzaprine since Wednesday. Cyclobenzaprine sedates, and as a relative of the tricyclics it can speed the pulse and hold back urine. Naproxen is stopped for his kidneys, before contrast or any treatment that strains them." },
  { phase: 2, until: "p-storm", med: "Lactated Ringer’s 75 mL/h IV", given: "From Day 0 14:30", note: "Nothing by mouth from 14:20." },
  { phase: 2, after: "p-tap", med: "Lidocaine 1%, 4 mL, into the skin", given: "Day 0 15:32", note: "Lumbar puncture." },
  /* ---------- neuro ICU, first week */
  {
    phase: 3, after: "p-board", until: "p-days", med: "<b>Immune globulin IV 10%, 28.8 g (0.4 g/kg, 288 mL)</b>", given: "Daily at 21:00, five doses. First dose Day 0, 21:00",
    note: "43 mL/h for 30 min, 86 mL/h for 30 min, then 173 mL/h. Pressure, pulse and temperature every 15 min in the first hour."
  },
  {
    phase: 3, after: "p-days", med: "<b>Immune globulin IV 10%, 28.8 g (0.4 g/kg, 288 mL)</b>", given: "Day 0, 1, 2, 3, 4, each 21:00 to 23:20",
    note: "144 g in all. 43 mL/h for 30 min, 86 mL/h for 30 min, then 173 mL/h. Headache on Day 1, gone with acetaminophen."
  },
  { phase: 3, after: "p-board", until: "p-storm", med: "Acetaminophen 1,000 mg IV", given: "Every 8 h from Day 0 20:30", note: "Before the first drop, and for pain." },
  { phase: 3, after: "p-storm", med: "Acetaminophen", given: "1,000 mg IV every 8 h, Day 0 20:30 to Day 2", note: "By tube from Day 2, 650 mg every 6 h as needed." },
  { phase: 3, after: "p-board", until: "p-days", med: "Epinephrine 0.5 mg IM", given: "In the room for the first hour of each dose", note: "Kept ready instead of waiting for the IgA level." },
  { phase: 3, after: "p-board", until: "p-vent", med: "Enoxaparin 40 mg SC once a day", given: "Daily at 22:00, from Day 0", note: "First dose more than 6 h after the lumbar puncture. With stockings and pumps." },
  { phase: 3, after: "p-board", until: "p-vent", med: "Eye ointment, both eyes, every 4 h", given: "From Day 0 20:00", note: "The lids do not close. Taped at night." },
  { phase: 3, after: "p-q5", until: "p-vent", med: "Fentanyl 25 µg IV as needed", given: "First Day 0 23:10", note: "Before the tube only with the nurse in the room." },
  { phase: 3, after: "p-tube", med: "Etomidate 20 mg IV", given: "Day 1 11:22", note: "0.28 mg/kg." },
  { phase: 3, after: "p-tube", med: "<b>Rocuronium 80 mg IV</b>", given: "Day 1 11:22", note: "1.1 mg/kg. Succinylcholine was not in the room." },
  { phase: 3, after: "p-tube", med: "Phenylephrine 100 µg IV", given: "Day 1 11:27, once", note: "92/54 to 124/72." },
  { phase: 3, after: "p-tube", until: "p-storm", med: "Sugammadex 1,152 mg (16 mg/kg)", given: "In the room, <b>not needed</b>", note: "For immediate reversal if the tube had not gone in." },
  { phase: 3, after: "p-tube", until: "p-storm", med: "Propofol 20 µg/kg/min IV", given: "Running since Day 1 11:35", note: "For the first hours only." },
  { phase: 3, after: "p-storm", until: 4, med: "Propofol 20 µg/kg/min IV", given: "<b>Ended.</b> Day 1 11:35 to 18:00", note: "Awake from the evening on." },
  { phase: 3, after: "p-storm", until: 4, med: "Gabapentin 300 mg by tube three times a day", given: "From Day 1 16:00", note: "Not started before the airway was safe, because it makes people sleepy." },
  { phase: 3, after: "p-storm", until: "p-vent", med: "Famotidine 20 mg IV, then by tube, twice a day", given: "From Day 1", note: "While he is on the ventilator." },
  { phase: 3, after: "p-storm", until: "p-vent", med: "Senna 17.2 mg twice a day and polyethylene glycol 17 g a day, by tube", given: "From Day 1", note: "Gut slowed by the same nerves, by lying still and by fentanyl." },
  { phase: 3, after: "p-storm", until: "p-days", med: "Tube feeding, 1.2 kcal/mL", given: "20 mL/h from Day 1 20:00, 60 mL/h from Day 2", note: "" },
  { phase: 3, after: "p-days", until: "p-vent", med: "Tube feeding, 1.2 kcal/mL", given: "60 mL/h since Day 2", note: "Held for 12 h on Day 4 (ileus)." },
  { phase: 3, after: "p-storm", med: "Clevidipine 1 to 2 mg/h IV", given: "Day 2 03:20 to 03:55", note: "188/108 for 20 min with no trigger left to treat. 148/84 after 10 min, stopped, no rebound. It is gone minutes after the pump stops." },
  { phase: 3, after: "p-storm", until: "p-days", med: "Lactated Ringer’s 250 mL IV", given: "Day 2 14:22", note: "84/50 after the pause." },
  { phase: 3, after: "p-days", med: "Lactated Ringer’s 250 mL IV", given: "Day 2 14:22 · Day 4 10:17", note: "84/50 after the pause, 88/52 after a turn." },
  { phase: 3, after: "p-wire", until: "p-days", med: "Glycopyrrolate 0.2 mg IV, 5 min before suction", given: "From Day 2 18:00, for 48 h", note: "Advice of the cardiologist after the pause." },
  { phase: 3, after: "p-board", until: "p-vent", med: "Atropine 1 mg IV", given: "At the bedside from Day 0, not used", note: "" },
  { phase: 3, after: "p-days", med: "Bisacodyl 10 mg PR", given: "Day 4 17:00", note: "Small formed stool at 18:30, the first since Day −2." },
  { phase: 3, after: "p-days", until: "p-vent", med: "Melatonin 3 mg by tube at 21:00", given: "From Day 4", note: "With the lights off and the alarms turned down." },
  /* ---------- week 2 and later */
  { phase: 4, until: "p-vent", med: "Gabapentin 600 mg by tube three times a day", given: "From Day 6, 300 mg before", note: "Calves and heels, 6 of 10 on Day 5." },
  { phase: 4, until: "p-results", med: "Cefepime 2 g IV every 8 h", given: "From Day 8 09:00, last dose today 09:00", note: "New opacity in the right lower lobe, fever 38.6 °C. MRSA swab negative, so no vancomycin. Culture back today." },
  { phase: 4, after: "p-results", med: "Cefepime 2 g IV every 8 h", given: "<b>Ended.</b> Day 8 09:00 to Day 10 09:00, 7 doses", note: "New opacity in the right lower lobe, fever 38.6 °C. MRSA swab negative, so no vancomycin." },
  { phase: 4, after: "p-results", until: "p-vent", med: "Cefazolin 2 g IV every 8 h", given: "From Day 10 17:00, to run to Day 14", note: "Methicillin-sensitive <i>S. aureus</i>. Seven days of antibiotic in all." },
  { phase: 4, after: "p-vent", med: "Cefazolin 2 g IV every 8 h", given: "<b>Ended.</b> Day 10 17:00 to Day 14", note: "Methicillin-sensitive <i>S. aureus</i>. Seven days of antibiotic in all." },
  { phase: 4, after: "p-vent", med: "Rocuronium 30 mg, propofol and fentanyl 50 µg IV", given: "Day 13 10:05", note: "Tracheostomy at the bedside. Two weeks into the weakness succinylcholine would be at its most dangerous." },
  { phase: 4, after: "p-vent", med: "<b>Never given</b>", given: "Succinylcholine · steroids · a second immunoglobulin course · plasma exchange · a beta-blocker · an antibiotic for the bowel · BiPAP", note: "Each was suggested by somebody at some point. The notes say why not." },
  { phase: 4, after: "p-vent", until: "p-year", med: "Gabapentin 600 mg PO three times a day", given: "By mouth since Day 33, goes on in rehabilitation", note: "" },
  { phase: 4, after: "p-vent", until: "p-year", med: "Enoxaparin 40 mg SC once a day", given: "Since Day 0, until he walks", note: "Second puncture on Day 9 between two doses. Left out once, on Day 12, for the tracheostomy." },
  { phase: 4, after: "p-vent", until: "p-year", med: "Senna, acetaminophen as needed, artificial tears", given: "Goes on in rehabilitation", note: "By mouth again from Day 33, when the tube feeding ended." },
  { phase: 4, after: "p-year", until: "p-clinic", med: "Gabapentin 600 mg PO three times a day", given: "Down by 300 mg a week from today", note: "To stop if the feet allow it." },
  { phase: 4, after: "p-year", med: "Enoxaparin 40 mg SC once a day", given: "<b>Ended.</b> Day 0 to Day 68", note: "Until he walked with a walker." },
  { phase: 4, after: "p-clinic", med: "Gabapentin", given: "<b>Ended</b> in month six", note: "No regular medicine since then." }
],

timeline: [
  { phase: 1, after: ["hx-food", "p-q4"], t: "Day −14 · Friday", e: "Tastes chicken from a new wood grill all evening, some of it pink at the bone." },
  { phase: 1, after: ["hx-gut", "p-q4"], t: "Day −12 · Sunday", e: "Three days of watery diarrhea, once 38.9 °C. Over by Day −9." },
  { phase: 1, t: "Day −4 · Monday", e: "Both feet tingle. A deep ache between the shoulder blades, then in the low back." },
  { phase: 1, t: "Day −2 · Wednesday", e: "Needs the rail on the stairs, knees buckle. Urgent care: “lumbar strain with sciatica”. Achilles reflexes not elicited." },
  { phase: 1, t: "Day −1 · Thursday", e: "Weak hands, air leaks from the lips. Knees give way on the landing at 22:30. Sleeps sitting up." },
  { phase: 1, t: "Day 0 · 09:38", e: "Cannot get up from the toilet. Ambulance, stair chair, gray when sat upright." },
  { phase: 1, t: "Day 0 · 10:20", e: "ED triage, ESI 3. Blood, ECG, chest film. Lumbar MRI at 11:50, read at 12:41: mild disc bulge, no compression." },
  { phase: 1, t: "Day 0 · 13:10", e: "Neurology is paged: OK to go home with an outpatient EMG?" },
  { phase: 1, t: "Day 0 · 13:40", e: "Neurology at the bedside. Weak in all four limbs, face and neck. No reflexes in the legs." },
  { phase: 2, t: "Day 0 · 14:00", e: "Vital capacity 2.5 L (35 mL/kg), MIP 48, breath count 19. Discharge and lorazepam canceled at 14:20." },
  { phase: 2, after: "p-tap", t: "Day 0 · 15:30", e: "Lumbar puncture. Result at 16:35: 2 cells, protein 38 mg/dL. Normal." },
  { phase: 2, after: "p-dispo", t: "Day 0 · 16:45", e: "Vital capacity 2.3 L. The bed office asks for an observation bed because the tap is normal." },
  { phase: 3, t: "Day 0 · 17:30", e: "Neuro ICU, bed 6." },
  { phase: 3, after: "p-board", t: "Day 0 · 19:10", e: "Arterial line. Vital capacity 2.1 L at 20:00." },
  { phase: 3, after: "p-board", t: "Day 0 · 21:00", e: "First dose of immunoglobulin, one of five." },
  { phase: 3, after: "p-q5", t: "Day 0 · 22:15", e: "Cannot pass urine: 380 mL. Catheter. Trunk level and anal tone checked again, both normal." },
  { phase: 3, after: "p-q5", t: "Day 1 · 04:00", e: "Vital capacity 1.7 L, down 32%. The intensivist is called at home and comes in." },
  { phase: 3, after: "p-q5", t: "Day 1 · 09:00", e: "Vital capacity 1.3 L (18 mL/kg), below the line of 20." },
  { phase: 3, after: "p-tube", t: "Day 1 · 09:10", e: "Decision on rounds: the tube goes in today. Family meeting at 09:50, phone call to Emi at 10:40." },
  { phase: 3, after: "p-tube", t: "Day 1 · 11:24", e: "Planned intubation with rocuronium. Last vital capacity 1.1 L, pCO₂ 44, saturation 97%." },
  { phase: 3, after: "p-storm", t: "Day 2 · 14:20", e: "Suction: 190/110, the heart stops for 6 seconds, then 84/50. Cardiology: no pacemaker." },
  { phase: 3, after: "p-mri", t: "Day 3 · 10:00", e: "Nerve conduction studies at the bedside. MRI of the whole spine with contrast at 15:30." },
  { phase: 3, after: "p-days", t: "Day 4 · 21:00", e: "Fifth and last dose of immunoglobulin, 144 g in all." },
  { phase: 3, after: "p-days", t: "Day 5", e: "Sum score 12 of 60, vital capacity 0.4 L. Awake." },
  { phase: 4, t: "Day 6", e: "First session with the psychologist. Sits on the edge of the bed for two minutes." },
  { phase: 4, t: "Day 8", e: "Fever 38.6 °C, pneumonia in the right lower lobe. Cefepime." },
  { phase: 4, after: "p-results", t: "Day 8 · 10:00", e: "Stool PCR: Campylobacter jejuni." },
  { phase: 4, after: "p-results", t: "Day 9", e: "Second lumbar puncture: 3 cells, protein 168 mg/dL." },
  { phase: 4, after: "p-results", t: "Day 10", e: "No better. A second course is discussed and declined. Cefazolin instead of cefepime." },
  { phase: 4, after: "p-results", t: "Day 11", e: "Anti-GM1 IgG positive, 62 IV. Changes nothing." },
  { phase: 4, after: "p-vent", t: "Day 13", e: "Tracheostomy at the bedside." },
  { phase: 4, after: "p-vent", t: "Day 15", e: "Both wrists slide on the sheet: the first gain." },
  { phase: 4, after: "p-vent", t: "Day 19", e: "Speaking valve. First words: “Did she ride it?”" },
  { phase: 4, after: "p-vent", t: "Day 26", e: "Last night on the ventilator. Leaves the ICU on Day 28." },
  { phase: 4, after: "p-vent", t: "Day 38", e: "The tube comes out of his neck. Vital capacity 2.5 L, as on the first afternoon." },
  { phase: 4, after: "p-vent", t: "Day 40", e: "To inpatient rehabilitation. Sum score 40, as on the first afternoon." },
  { phase: 4, after: "p-year", t: "Day 75", e: "Home." },
  { phase: 4, after: "p-year", t: "Day 120", e: "Clinic: ten meters without the cane, sum score 54, tired by two in the afternoon." },
  { phase: 4, after: "p-clinic", t: "One year", e: "Works full shifts. Runs to the second lamp post beside a bicycle without training wheels." }
]
});
