/* Notes, medications and timeline of case nmdar. Fictional. Numbers agree with dossiers/nmdar.facts.md.
   Notes of phases 1 to 4 never use a word from the spoilers list. A note that gives a decision away sits in the phase after that decision, or waits for the step after it.
   Every note knows only what was known at the hour at its top. What came later is a note of its own. */
CASEPACK({ id: "nmdar",

notes: [
  {
    id: "n-psych", phase: 1, title: "Psychiatry progress note and consult request", author: "Psychiatry resident, discussed with the attending", time: "Day 0 · 10:15",
    body: `<p><b>Overnight and this morning:</b> at 07:40 a generalized tonic-clonic seizure of about two minutes, witnessed by staff, which stopped on its own. Rapid response: glucose 104, oxygen, IV access. Eyes open at 08:05. Bit her tongue and wet herself. No earlier seizures.</p>
<p><b>Course:</b> 23-year-old woman admitted Wednesday with a first episode of psychosis. Olanzapine 10 mg once, then refused tablets. Thursday she ran for the door: haloperidol 5 mg IM with diphenhydramine 50 mg IM, then haloperidol 5 mg three times daily, with good effect on the agitation. Saturday (weekend cover): stiff arms, read as an extrapyramidal side effect, benztropine without benefit. Sunday 14:20: mute, rigid, T 38.4, HR 132, BP 158/96, CK 1,240. Haloperidol stopped at 16:30 for suspected NMS. CK has come down since, 985 yesterday and 610 today. She is still mute and stiff, repeats words and drools, which is not unexpected this early after stopping.</p>
<p><b>Examination:</b> sitting up, eyes open, does not answer. Arms resist movement and keep their position. Chewing movements, probably extrapyramidal. Did not cooperate with attention tasks. Neurological examination otherwise grossly nonfocal. At 10:00 T 37.9, HR 122, BP 164/98.</p>
<p><b>Data today:</b> WBC 11.2 (78% neutrophils), sodium 139, glucose 98, creatinine 0.74, AST 58, lactate 2.9 just after the seizure, CK 610. CT head without contrast: normal. ECG: sinus tachycardia 128, QTc 446 ms.</p>
<p><b>Assessment:</b> first psychotic episode complicated by <b>neuroleptic malignant syndrome</b> after haloperidol (rigidity, fever, unstable vital signs, raised CK, mutism), and a <b>provoked seizure on a lowered threshold</b> (antipsychotics, a week of poor sleep). Schizophrenia with catatonic features is possible. She remains psychotic and is not eating, so leaving her untreated is not a plan either.</p>
<p><b>Plan:</b></p>
<ul><li>Supportive care, fluids, daily CK. Haloperidol stays off.</li>
<li>She needs treatment for the psychosis. We would like an agent with a low risk of NMS and of seizures, for example quetiapine or aripiprazole.</li>
<li><b>Neurology consult:</b> which antipsychotic is safest now, and does she need an antiseizure drug?</li>
<li>Otherwise medically cleared: ED work-up on Wednesday, CT today.</li>
<li>Mother and brother are in the family room and have been updated.</li></ul>`
  },
  {
    id: "n-psych-hp", phase: 1, title: "Psychiatry admission history and physical", author: "Psychiatry resident, reviewed by the attending", time: "Day −6 · 20:40",
    body: `<p><b>Identification:</b> 23-year-old woman, third-year nursing student, lives with two roommates. Brought by ambulance. Admitted on an emergency certificate (barefoot outdoors in winter, not eating, no insight).</p>
<p><b>Chief complaint:</b> “They are putting it in the milk.”</p>
<p><b>History of present illness:</b> According to a roommate by phone, four or five days of little or no sleep, writing on her bedroom wall, and the belief that her roommates are poisoning her food. She eats only sealed yogurt. She had a pharmacology examination this week. She says that the refrigerator is “charting” her and that someone is singing. “Flu” last week with headache and a temperature of 38.1, resolved. She denies wanting to die or to hurt anyone.</p>
<p><b>Past psychiatric history:</b> none. <b>Past medical history:</b> none. <b>Medications:</b> none. <b>Allergies:</b> none.<br><b>Substances:</b> denies; drug screen and ethanol negative.<br><b>Family history:</b> no psychiatric illness known. An aunt has lupus.<br><b>Social history:</b> works two nights a week as a nursing assistant. Good grades until this week.</p>
<p><b>Mental status:</b> disheveled, alert, guarded, then suddenly friendly. Speech pressured. At times stops mid-sentence or repeats my last words. Mood “fine,” affect labile. Persecutory delusions. Looks toward a corner of the room as if listening. Oriented to person and place, not to date. Could not say the months backward: poor effort. No insight.</p>
<p><b>Physical examination:</b> T 37.4. HR 118 and BP 148/94 on arrival, 72 and 108/62 an hour later at rest: agitation. Heart and lungs normal, abdomen soft. Scraped soles. Chews and licks her lips through the interview: dry mouth, anxiety. Neurological: grossly nonfocal, walks normally.</p>
<p><b>Data:</b> CBC, BMP and TSH (1.84) normal. Urine drug screen negative. Urine hCG negative. ECG: sinus tachycardia 112, QTc 431 ms. Medically cleared by the ED at 19:40.</p>
<p><b>Assessment:</b> first episode of psychosis with manic features in a young woman under academic strain, after a week of lost sleep. Differential: brief psychotic disorder, bipolar I disorder with psychotic features, schizophreniform disorder. Substance-induced psychosis less likely.</p>
<p><b>Plan:</b> admit to 6 East. Olanzapine 10 mg at bedtime. For agitation as needed: haloperidol 5 mg with diphenhydramine 50 mg. Prochlorperazine 10 mg IM as needed for nausea. Melatonin 3 mg. Call the mother. Sleep chart. ECG again in three days.</p>`
  },
  {
    id: "n-triage", phase: 1, title: "ED triage note", author: "Triage nurse", time: "Day −6 · 17:55",
    body: `<p><b>Chief complaint:</b> “Somebody has to tell them about the milk.”</p>
<p>23F by ambulance from the college with strange behavior for about a week. Barefoot, wrapped in a blanket. Believes that she is being poisoned. Talks fast, then stops in the middle of a sentence and looks past me. Knows her name and where she is. Denies drugs, alcohol, a fall, or wanting to hurt herself or others. Roommate by phone: no psychiatric history, no medicines that she can think of.</p>
<p><b>Vital signs 17:50:</b> T 37.4 °C, HR 118, BP 148/94, RR 18, SpO₂ 99% on room air. Glucose 88 in the ambulance. <b>Recheck 18:50,</b> lying quietly: HR 72, BP 108/62.</p>
<p><b>Allergies:</b> none. <b>Medications:</b> none reported. <b>Last period:</b> “last week.”</p>
<p><b>ESI 2.</b> Behavioral health area, room 3, belongings secured, one-to-one observer. Blood and urine sent from triage. Paramedic’s report: “chewing on nothing.” Offered water, took two sips. Warm socks.</p>`
  },
  {
    id: "n-ems", phase: 1, title: "Ambulance run sheet (outside record)", author: "Paramedic, city ambulance", time: "Day −6 · 17:50",
    body: `<p><b>Dispatch 17:02:</b> campus police request, female, confused, no shoes, bus shelter on the east side of campus. Outside temperature 1 °C. <b>With the patient 17:09.</b></p>
<p><b>Found:</b> 23-year-old woman standing in the shelter in leggings and a nursing-school sweatshirt, telling people not to drink milk. Follows a calm voice. A phone number is written on her left forearm: roommate, called 17:16, “she’s been getting strange for a week, she doesn’t do drugs.”</p>
<p><b>Assessment:</b> airway open. <b>Keeps chewing. Mouth checked twice for a foreign body: nothing in it.</b> Lungs clear. Skin warm, toes cold, soles scraped, no frostbite. Pupils 4 mm, equal, reactive. Moves all limbs. GCS 14 (E4 V4 M6). Knows her name and the college, not the day. Now and then gives my question back to me instead of an answer. No injury, no needle marks, no bottles, no medical tag.</p>
<p><b>Vital signs:</b> 17:12 HR 124, BP 152/96, RR 20, SpO₂ 98%, glucose 88. 17:26 HR 84, BP 118/70, RR 16, SpO₂ 99%, still seated, nothing given in between.</p>
<p><b>Care:</b> blanket, socks, quiet ride. No medication, no restraint. ED 17:48. Handed over to triage.</p>`
  },

  /* ---- phase 2 */
  {
    id: "n-neuro", veil: "This note answers the page. Write down your own answer first: what do you think, and what do you do today?", phase: 2, after: "p-mri", title: "Neurology consult", author: "Neurology resident / attending", time: "Day 0 · 13:00",
    body: `<p><b>Question:</b> safest antipsychotic after suspected NMS and a seizure. <b>Short answer:</b> none for now, and she comes to neurology today.</p>
<p><b>Sources:</b> mother, brother, two roommates by phone, night nurse, the technician who saw the seizure, unit pharmacist, ambulance sheet, student health chart. She cannot give a history.</p>
<p><b>History:</b> 23-year-old right-handed nursing student, well until mid-January. Fifteen days ago: headache, aches and 38.1 °C for five days. Then three nights without sleep, writing on her wall, fear of poison. In the same days she asked her mother one question four times, got lost walking home, and began to stop in mid-sentence and to echo what was said. Eight days ago: half a minute of staring with jerks of the left hand. A phone video from the evening before admission shows constant chewing with an empty mouth. Olanzapine once, haloperidol 5 mg three times daily, 11 doses, the last 45 hours before this visit. Stiff on the third day of it, then mute, 38.4 °C once, CK 1,240. Since the drug was stopped she has become worse: drooling, finger movements, no words of her own. The night nurse has counted pauses in breathing of 12 seconds. Today 07:40: left arm up and jerking, head to the left, then all four limbs, two minutes.</p>
<p><b>Background:</b> no earlier illness, no seizures, no drugs (roommate, asked alone). A combined contraceptive pill is missing from the admission list. Left ovarian cyst on ultrasound 28 months ago, not followed. Aunt with lupus.</p>
<p><b>Examination 10:50 to 11:30:</b> T 37.9. HR 126 to 58 and BP 168/102 to 96/54 within 25 minutes, before any drug. Two pauses in breathing without effort, 8 and 11 s. GCS 12 (E4 V3 M5). Stares, echoes, hums. Cannot start the months backward; no two-step command. <b>Catatonia:</b> a raised arm stays up four minutes, echolalia, echopraxia; Bush-Francis 19. <b>Movements:</b> constant chewing, lip-smacking, tongue thrusts and grimacing, unchanged by distraction; slow writhing of the fingers, more on the left. Tone mild and variable, no lead-pipe rigidity. Reflexes 3+, equal, no clonus, toes down. Pupils, eye movements, discs normal. Neck supple, skin moist, no rash. No focal weakness. Lorazepam 2 mg IV: for ten minutes she moved and spoke (score 7), still disoriented, still chewing.</p>
<p><b>Localization:</b> no single spot explains this. Behavior, memory and attention: both frontal and temporal lobes. Left arm first, head to the left: right frontal cortex. Chewing, writhing and catatonia: frontal cortex, striatum and the loops between them. Pulse, pressure and breathing: hypothalamus and brainstem. Nothing points to nerve, muscle or spinal cord. This is a multifocal disease of the brain, cortical and deep, two weeks old, that began with a fever.</p>
<p><b>Assessment:</b> psychosis was the first sign of an encephalopathy that now has six parts: psychosis, confusion, a seizure, a movement disorder, catatonia, and failing control of heart and breathing. NMS explains stiffness, one fever, the CK and some of the pressure swings, and she may have had it. It does not explain what was there before the first dose, what is new two days after the last one, or a seizure that starts in one arm. <b>Encephalitis until spinal fluid and EEG say otherwise.</b></p>
<p><b>Differential:</b></p>
<ul><li><b>Immune-mediated encephalitis</b> (antibodies against proteins on the surface of neurons): fits her age, the pace and all six parts. Most likely.</li>
<li><b>Viral encephalitis, herpes simplex first:</b> less typical, too dangerous to wait for. Treated from now.</li>
<li><b>Seizures that have not stopped:</b> only EEG can tell.</li>
<li><b>NMS or malignant catatonia in a primary psychosis:</b> what is left if the tests are clean.</li>
<li><b>Toxic:</b> synthetic cannabinoids and other drugs that the routine screen misses. Serotonin toxicity and anticholinergic delirium do not fit (no clonus, moist skin, reactive pupils).</li>
<li><b>To exclude on the way:</b> venous sinus thrombosis (pill, headache, seizure), lupus, thyroid antibodies, thiamine deficiency, Wilson disease, porphyria, HIV, syphilis.</li></ul>
<p><b>Recommendations:</b></p>
<ul><li>No antipsychotic. Cancel as-needed haloperidol and prochlorperazine; no metoclopramide. List as intolerance.</li>
<li>Neurology floor since 12:40, with telemetry, capnography and a one-to-one nurse. ICU for a pause over 20 s, end-tidal CO₂ over 55, HR under 45 or another seizure.</li>
<li>Acyclovir 610 mg IV every 8 h (10 mg/kg), started 11:45, with fluids.</li>
<li>MRI with and without contrast, including susceptibility images, then lumbar puncture this afternoon. The same surface antibodies in spinal fluid and in serum; freeze 2 mL.</li>
<li>Continuous video-EEG from today.</li>
<li>Lorazepam 1 mg IV every 6 h, raise as her breathing allows. Lacosamide 200 mg IV, then 100 mg twice daily (PR 148 ms); levetiracetam can worsen agitation.</li>
<li>Thiamine 200 mg IV every 8 h before glucose. Nothing by mouth.</li>
<li>No antibacterial cover for now: 15 days, supple neck, fluid in the laboratory within hours. Start it if the puncture slips past 16:00.</li>
<li><b>Consent:</b> she lacks capacity (tested at 11:25, and at 11:45 while lorazepam let her speak). Her mother is her health care representative; her brother is bringing the signed form. At 12:50 she said no to the puncture. We will talk again after the MRI.</li></ul>
<p>Discussed with psychiatry at 12:10. They agree and will follow her with us.</p>`
  },
  {
    id: "n-lp", veil: "Look at the numbers in the results first, and say what they mean.", phase: 2, after: "p-csf", title: "Procedure note: lumbar puncture", author: "Neurology resident, attending present", time: "Day 0 · 15:35, first results added 16:05",
    body: `<p><b>Why:</b> suspected encephalitis.</p>
<p><b>Consent:</b> from Denise Brooks, mother and health care representative (form seen 13:40, copy in the chart), after two conversations. At 12:50 she said no: a cousin could not lift her head for a week after a spinal tap. At 14:15, with the MRI done, we went over what the fluid can show that no scan can, how it is done, and the risks: headache in about 4 in 100 with the thin blunt needle we use, and a treatment for it if it comes; bleeding, infection or nerve injury, all rare. We also said what we would do without it: treat for everything at once and know less. She asked to stay in the room and signed.</p>
<p><b>Safety:</b> MRI at 13:10 without mass or shift. Discs sharp. Platelets 268, INR 1.0. No anticoagulant. Time-out 14:56.</p>
<p><b>Procedure:</b> on her left side, knees held up by two nurses, her mother at her head, humming. No extra sedation. Chlorhexidine, sterile drapes, lidocaine 1% 4 mL. L3–L4, 22 G atraumatic needle, first pass. Legs relaxed before the reading: <b>opening pressure 19 cm H₂O</b>. Clear, colorless fluid, 14 mL in four tubes. Closing pressure 14. Stylet back in before the needle came out. No bleeding, legs move as before. She tolerated it without a change of expression; heart rate 96 to 118.</p>
<p><b>Sent:</b> cells and differential (tubes 1 and 4), protein, glucose, lactate, Gram stain and culture, multiplex PCR panel, HSV-1/2 and VZV PCR, VDRL, cryptococcal antigen, cytology, IgG index, oligoclonal bands, antibodies against neuronal surface proteins. 2 mL frozen. Serum at 15:20 for glucose, albumin, IgG, bands and the same antibodies.</p>
<p><b>First results, 16:05:</b> WBC 28 /µL (94% lymphocytes, 6% monocytes), RBC 1. Protein 49 mg/dL. Glucose 62 mg/dL with serum 98 (ratio 0.63). Lactate 1.6 mmol/L. Gram stain: no organisms.</p>
<p><b>Reading:</b> mild lymphocytic inflammation, not a bacterial pattern. Viral or immune-mediated. Acyclovir continues until the single-target HSV PCR is back, because the rapid panel can miss HSV. No antibiotics.</p>
<p><b>Afterward:</b> position as she likes. She cannot tell us about a headache: look for a grimace or a faster pulse when the head of the bed goes up. Enoxaparin from 09:00 tomorrow.</p>`
  },

  /* ---- phase 3 */
  {
    id: "n-day1", veil: "This note holds the decision of the first evening. Take yours first, in the tab Decision.", phase: 3, title: "Neurology progress note, Day 1: decision to treat", author: "Neurology attending", time: "Day 1 · 17:45",
    body: `<p><b>Last 24 hours:</b> no seizure. Eyes open, hums, no words since last night. Chewing constant while awake, now with grinding of the teeth. Heart rate 54 to 126, systolic pressure 96 to 164. Longest pause in breathing 14 s, end-tidal CO₂ 47. T 37.8 at most.</p>
<p><b>Examination 16:30:</b> E4 V2 M5. Follows no command. Bush-Francis 18. Fingers writhe, left more than right. No focal weakness. Neck supple.</p>
<p><b>Results:</b></p>
<ul><li><b>MRI brain</b> (3 T, without and with contrast): normal. Hippocampi equal, no diffusion change, no enhancement, venous sinuses open.</li>
<li><b>EEG, first 14 hours:</b> rhythmic slow waves, one to two a second, over both hemispheres, with fast activity of 20 to 30 a second riding on each wave. No normal background. No seizures. 41 runs of chewing on video, none with a change in the EEG.</li>
<li><b>Spinal fluid:</b> WBC 28, 94% lymphocytes, protein 49, glucose normal. Rapid panel, HSV-1/2 PCR (07:50), VZV PCR and Gram stain negative. Cytology, IgG index and bands pending.</li>
<li><b>Blood:</b> CK 540 and falling. Iron 28 (low), CRP 9.4. Free T4, B12, ammonia, HIV, syphilis normal. ANA, copper, porphobilinogen and extended toxicology pending.</li>
<li><b>Pelvic ultrasound</b> through the abdominal wall, 14:20: left ovary 3.4 × 2.8 cm with a bright nodule that casts a shadow. Not definite. MRI advised.</li>
<li><b>Antibodies</b> in spinal fluid and serum: at the reference laboratory, one to two weeks.</li></ul>
<p><b>Assessment:</b> probable immune-mediated encephalitis. Six kinds of signs within three weeks (four are enough for the consensus criteria), an abnormal EEG, inflamed spinal fluid, and infection reasonably excluded. The pattern points to one antibody in particular. Its name can wait for the laboratory; the treatment cannot. NMS does not put lymphocytes in spinal fluid, and her CK is falling while she gets worse.</p>
<p><b>Plan:</b></p>
<ul><li>Methylprednisolone 1,000 mg IV daily for five days, first dose 18:00. Pantoprazole, glucose every 6 h with insulin scale.</li>
<li>Immune globulin 0.4 g/kg = 24.4 g IV daily for five days (122 g), first dose 20:00, below 2 mL/kg/h.</li>
<li>Drawn at 17:10, before the first bottle, because donated antibodies blur these tests for months: hepatitis B and C, IgG, IgA, IgM, TB test.</li>
<li>Plasma exchange was the alternative. It needs a central line in a patient who does not lie still and takes volume from an unstable circulation; and it would wash out immune globulin given before it.</li>
<li>Acyclovir stopped 09:00 after three doses.</li>
<li>Lorazepam 2 mg IV every 6 h since noon. Hold for a rate below 10 or a pause above 20 s.</li>
<li>Enoxaparin 40 mg daily. The estrogen pill stays off.</li>
<li>MRI of the pelvis in the first free slot, Day 3. Whatever it shows, the treatment starts tonight.</li>
<li>Infectious disease asked us to hold the steroid until cultures are negative at 48 hours. We answered with the facts: 15 days of illness, a supple neck, normal glucose, no organism, two negative PCR tests. They accept, and they want a call for any fever above 38.5.</li>
<li>Intensive care saw her at 16:10: no bed tonight. Triggers unchanged.</li></ul>
<p><b>Consent:</b> Denise Brooks signed at 17:25 for steroid and immune globulin. She knows that we are treating before the final proof, that improvement can take weeks, and that the risks are clots, infection, high sugar and a worse mood. She asked: “If you’re wrong, did you hurt her?” We said that the risks of treating can be watched and mostly reversed, and that the risk of waiting is harder to undo.</p>`
  },
  {
    id: "n-icu", veil: "This note tells what happened after the call at 22:00. What did you do with the midnight dose?", phase: 4, after: "p-icu", title: "ICU admission note", author: "Neurocritical care", time: "Day 3 · 05:30",
    body: `<p><b>Event:</b> at 22:00 the floor nurse reported pauses of 18 s and an end-tidal CO₂ of 53; a bed was requested here, none was free. Lorazepam 2 mg was given at midnight as ordered. At 02:31, worried by a rate of 8 and an end-tidal CO₂ of 62, she had an arterial gas drawn. At 02:40 the monitor showed a sinus pause of 6.4 s, then a rate of 34. BP 78/40, SpO₂ 74%, breathing 6 a minute. Bag and mask, atropine 1 mg IV at 02:44, pulse 104 a minute later. Intubated 02:58 (etomidate 18 mg, rocuronium 70 mg; no succinylcholine after days of immobility and a recent high CK; first look, 7.5 tube at 22 cm). Norepinephrine from 03:05. ICU 03:20.</p>
<p><b>Gas at 02:31 on room air (cannula had slipped off):</b> pH 7.21, PaCO₂ 71, PaO₂ 55, bicarbonate 28. Alveolar–arterial gradient about 6 mmHg. The lungs are working. <b>The drive to breathe is not.</b></p>
<p><b>Before intubation:</b> E2 V1 M4. Pupils 3 mm, reactive. Chewing had stopped; it came back ten minutes after she was bagged.</p>
<p><b>Tests:</b> chest film: tube 4 cm above the carina, a thin band of collapse at the left base. ECG after atropine: sinus tachycardia 118, PR 152, QTc 452 ms. Troponin 9 ng/L (below 14). Echocardiogram 04:40: ejection fraction 62%, no wall-motion abnormality. Lactate 1.8, CK 290, potassium 3.4, phosphate 2.0. EEG was running: same pattern as before, no seizure at 02:40. Gas at 04:30 on the ventilator: 7.39, PaCO₂ 41.</p>
<p><b>Assessment:</b> central hypoventilation and autonomic failure from encephalitis, day 18 of the illness, after two doses of immune treatment. Lorazepam (8 mg in 24 hours) will have added to it. It is not the cause: pauses were counted on the psychiatry unit before she had ever received a dose.</p>
<p><b>Plan:</b></p>
<ul><li><b>Brain:</b> steroid and immune globulin continue, third doses tonight. Propofol for comfort. Lorazepam off for now. EEG continues. No haloperidol for delirium, no metoclopramide for feeding. No ketamine, at the request of neurology.</li>
<li><b>Breathing:</b> volume control 16 × 420 mL (7 mL/kg predicted weight), PEEP 5, FiO₂ 0.40. A trial of her own breathing every day. Expect weeks.</li>
<li><b>Heart and pressure:</b> pacing pads on, atropine at the bedside. Oxygen for a minute before each suction, a voice before each touch. Lacosamide stopped, because it slows conduction; levetiracetam 1,500 mg, then 1,000 mg twice daily. No beta-blocker: the next swing may go down. Spikes shorter than 15 minutes are left alone.</li>
<li><b>Infection:</b> blood, urine and sputum cultures. No antibiotic without a source.</li>
<li><b>Food:</b> tube feeding began yesterday at 18:00. It stays at 20 mL/h until potassium and phosphate are replaced and hold, then slowly up. Before that she had eaten almost nothing for twelve days.</li>
<li><b>Mouth, eyes, skin, clots:</b> bite block (two stitches in the lower lip yesterday), eye ointment, turning, enoxaparin and compression.</li>
<li><b>Lines:</b> right internal jugular 03:40, left radial artery.</li></ul>
<p><b>Family:</b> Denise was called at 03:05 and is at the bedside. We told her that this was one of the things we had been watching for and that it does not mean the treatment has failed. Full treatment. <b>For us to learn from:</b> lorazepam was given two hours after the warning at 22:00. Safety huddle with the neurology floor at 08:15.</p>`
  },
  {
    id: "n-huddle", phase: 4, after: "p-icu", title: "Safety huddle: the midnight dose", author: "Charge nurse and neurology attending", time: "Day 3 · 08:15",
    body: `<p><b>What happened:</b> at 22:00 the night nurse called neurology: pauses of 18 seconds, carbon dioxide 53, 2 liters of oxygen started. No limit on the list was crossed. We asked for a bed in intensive care, and none was free. At midnight lorazepam 2 mg was given as ordered. At 02:31 the nurse did not like what she saw and asked for a blood gas. At 02:40 the heart paused for 6.4 seconds, and breathing almost stopped.</p>
<p><b>What went well:</b> the nurse called early, and she called again. Atropine was drawn up and in the room. The tube was in after 18 minutes, on the first look.</p>
<p><b>What we missed:</b> at 22:00 everybody talked about the bed and nobody about the next dose of the sedative. We read each number against its limit. Nobody read it against the day before. The finger probe showed 93% on oxygen, and that calmed us.</p>
<p><b>What changes today:</b></p>
<ul><li>A call about breathing stops every sedative until a physician has stood at the bedside.</li>
<li>Pause, carbon dioxide and breathing rate are read out together with those of the day before.</li>
<li>No oxygen for pauses in breathing without a capnography line.</li></ul>
<p><b>The family:</b> the attending told Denise Brooks at 07:30, in person: a sedative was given after the warning, it added to what happened, it did not begin it, and the rule has changed. She asked for the name of the nurse, to thank her.</p>`
  },
  {
    id: "n-gyn", veil: "What would you do with this mass, and when? Write it down first.", phase: 4, after: "p-talk", title: "Gynecology consult", author: "Gynecologic surgery", time: "Day 4 · 15:30",
    body: `<p><b>Question:</b> left ovarian mass in a ventilated 23-year-old with immune-mediated encephalitis. Remove it, when, and how?</p>
<p><b>History</b> (mother, student health chart): painful periods since age 14, combined pill for two years, last taken Day −7. Never pregnant, no surgery in the abdomen. An ultrasound 28 months ago showed a 2.8 cm left ovarian cyst with internal echoes, “probably hemorrhagic, repeat in 8 to 12 weeks.” The repeat never happened. She cannot tell us about pain.</p>
<p><b>Examination:</b> abdomen soft, no mass. No internal examination: she cannot agree to it, and the scan answers the question.</p>
<p><b>Images, seen with radiology:</b> MRI today 11:00. Left ovary: one chamber, 3.2 × 2.9 × 2.7 cm, contents bright on T1 that turn dark when fat is suppressed, a calcification of 4 mm, no solid part that enhances. Right ovary and uterus normal, no free fluid. The nodule on the ultrasound of Day 1 is the same thing.</p>
<p><b>Blood:</b> hCG below 5, AFP 2.1, CA-125 24, LDH 212. These neither make nor exclude the diagnosis; they are a baseline.</p>
<p><b>Impression:</b> a benign-looking mass that contains fat, four millimeters larger than 28 months ago. Alone, at this size, we would watch it. In her it may be what set off the immune reaction, and neurology asks for early removal. We agree.</p>
<p><b>Plan:</b></p>
<ul><li>Laparoscopic cystectomy Monday, Day 6, first case. The mass comes out whole, in a bag. The ovary stays.</li>
<li>Look at the right ovary, uterus and peritoneum. Frozen section only if something looks solid.</li>
<li>Skip enoxaparin that morning; compression boots; restart Day 7.</li>
<li>Anesthesia, discussed with the ICU and neurology: propofol and remifentanil. No ketamine, no nitrous oxide, no droperidol, no metoclopramide. Low gas pressure, atropine drawn up.</li></ul>
<p><b>Consent:</b> Denise signed for cystectomy, and for removal of the ovary only if bleeding cannot be stopped any other way. She asked about grandchildren. One normal ovary and most of the other stay; we expect no loss of fertility.</p>`
  },
  {
    id: "n-family", veil: "How would you begin? Write down your first sentence first.", phase: 4, after: "p-talk", title: "Family meeting", author: "Neurology attending", time: "Day 4 · 17:00 (45 min)",
    body: `<p><b>Present:</b> Denise and Isaiah Brooks, aunt Yvonne by phone; neurology, intensive care, gynecology (first ten minutes), the psychiatry attending, her day nurse, the social worker.</p>
<p><b>What they told us they know:</b> Denise: “Something is attacking her brain and she can’t breathe by herself.” Isaiah: “And you found something on her ovary.”</p>
<p><b>What we said:</b> Aaliyah has an inflammation of the brain. We think that her own immune system is making it. It is not schizophrenia, and nobody caused it: not the exam, not the night shifts, not anyone in this room. We found a small growth in her left ovary. It does not look like cancer. Growths like this can teach the immune system to make the wrong antibodies, so taking it out on Monday is part of the treatment. The other part started on Wednesday evening, before the last test is back, because waiting would have cost her more than being early.</p>
<p><b>How long:</b> weeks before she wakes up more, months before she is home, a year or longer for memory and energy. If this is what we think, about eight in ten people get back to an independent life. Some do not, and about one in seventeen dies, mostly of complications in intensive care. Those are what we watch for every hour.</p>
<p><b>What she will remember:</b> probably very little of these weeks. A diary helps later. Write down what happens, who came, what the weather was.</p>
<p><b>Questions:</b></p>
<ul><li>Isaiah: “Can she hear us?” Assume so. Talk to her, hum, tell her the day.</li>
<li>Denise: “Did the psychiatric medicine do this?” No. It made her stiffer, and people with this illness often react badly to such drugs. The illness was there before the first dose. Her roommate’s video shows it.</li>
<li>Yvonne: “Is it lupus?” Her screening test is weakly positive, as it is in about one in eight healthy people. The specific tests are negative.</li>
<li>Denise: “And if your test comes back negative?” Then she still has an inflamed brain that needs treatment, and we look for a rarer cause.</li></ul>
<p>The psychiatry attending spoke for herself: “I called it the wrong thing. I am glad we called.” Denise thanked her.</p>
<p><b>Agreed:</b> full treatment. Operation on Monday. Denise decides, Isaiah is second. One doctor calls every evening at six, whether or not there is news. Social work: hotel rate, parking, papers for Denise’s employer. A letter to the nursing school that says “medical leave” and nothing else.</p>`
  },

  /* ---- phase 5 */
  {
    id: "n-op", phase: 5, title: "Operative note", author: "Gynecologic surgery", time: "Day 6 · 11:20",
    body: `<p><b>Operation:</b> laparoscopic left ovarian cystectomy, 09:40 to 10:48. Consent from her mother, Day 4.</p>
<p><b>Findings:</b> smooth cyst of about 3 cm in the left ovary, shelled out whole and taken out in a bag through the navel, no spill. Cut open on the side table: yellow, greasy contents. Ovary closed with one suture. Right ovary, tubes, uterus, appendix and liver surface normal. Washings sent. Blood loss 20 mL.</p>
<p><b>Anesthesia:</b> propofol and remifentanil, no ketamine, no nitrous oxide. When the abdomen was filled the heart rate fell to 46: gas released, glycopyrrolate 0.2 mg, completed at 10 mmHg.</p>
<p><b>Afterward:</b> back to intensive care intubated, as planned. Enoxaparin again tomorrow at 09:00. Pathology to follow, in about four days.</p>`
  },
  {
    id: "n-day9", veil: "The laboratory has called. What changes today? Write it down first.", phase: 5, after: "p-dx", title: "Neurology progress note, Day 9: the result", author: "Neurology resident / attending", time: "Day 9 · 15:00",
    body: `<p><b>11:20, call from the reference laboratory:</b> IgG antibodies against the NMDA receptor (GluN1 part), cell-based assay: <b>spinal fluid positive, 1:32. Serum weakly positive, 1:20.</b> LGI1, CASPR2, AMPA, GABA-A and GABA-B receptors, DPPX and GAD65 negative in both. AQP4 and MOG antibodies negative.</p>
<p><b>What it means:</b> definite anti-NMDA receptor encephalitis. The serum alone would have been a weak maybe; the spinal fluid settles it. It confirms what we have been treating for eight days. Nothing in the plan changes today, and that is the point of having started.</p>
<p><b>Also back:</b> IgG index 0.88, five oligoclonal bands in spinal fluid and none in serum. Cytology: reactive lymphocytes. ANA 1:80, speckled; dsDNA, Smith, SSA, SSB, RNP negative, complement normal. Extended toxicology: only drugs that we or the unit gave. Copper, ceruloplasmin, porphobilinogen normal. Thiamine 74 (70–180), low normal.</p>
<p><b>Since the family meeting:</b> steroid and immune globulin complete on Day 5. On that morning dexmedetomidine was tried for three hours and stopped, after a sinus pause of 4.8 seconds during suction. Operation on Day 6 without trouble. Cultures of blood, urine and sputum: no growth, final.</p>
<p><b>Today:</b> eighth day after the first dose, third day after the operation. Ventilated, midazolam 5 mg/h. Opens her eyes, follows nothing. Bush-Francis 17. Chewing constant around a bite block, fingers writhe. Heart rate 56 to 126, no pause since Day 5. T 37.6. Wounds clean. No seizure since Day 0; EEG off since Day 5.</p>
<p><b>Assessment:</b> no improvement yet, which is common this early: about half of patients improve within four weeks of first treatment.</p>
<p><b>Plan:</b></p>
<ul><li>Go on as before. Decide about second-line treatment at two weeks. Screening for it was done on Day 1, before the immune globulin.</li>
<li>Psychiatry sees her with us every other day for the catatonia. Electroconvulsive therapy stays in reserve.</li>
<li>No antipsychotic. No repeat antibody titers: they lag behind the patient and often stay positive after recovery.</li>
<li>Family told at 14:00. Denise asked us to write the name down in the diary, with the date.</li></ul>`
  },
  {
    id: "n-path", phase: 5, after: "p-dx", title: "Pathology, final report", author: "Pathology", time: "Day 10 · 15:20",
    body: `<p><b>Left ovary, cystectomy:</b> <b>mature cystic teratoma</b>, 3.1 cm, with skin, hair follicles, fat, glia and neurons. Some neurons are abnormal in shape, with lymphocytes around the small vessels next to them. No immature tissue, no malignancy. Washings negative.</p>
<p><b>Comment:</b> nervous tissue with abnormal neurons and lymphocytes is the picture described in patients with this encephalitis. In teratomas of other women it was not found.</p>`
  },
  {
    id: "n-day14", veil: "Wait longer, or add a drug? Decide first.", phase: 5, after: "p-rtx", title: "Neurology progress note, Day 14: second line or wait?", author: "Neurology attending", time: "Day 14 · 09:15",
    body: `<p><b>Where we are:</b> 13 days after the first dose, eight days after the operation. She opens her eyes and follows no command. GCS E4 V1T M4. Bush-Francis 15 (18 on the day treatment began). Movements constant on midazolam 6 mg/h. Two or three autonomic spells a day, milder. Pneumonia since Day 11 (right lower lobe, methicillin-sensitive <i>Staphylococcus aureus</i>), day 4 of 7 of cefazolin: no fever for 48 hours, WBC 9.8, oxygen back at 0.30.</p>
<p><b>The question:</b> wait longer, or add rituximab?</p>
<ul><li><b>For waiting:</b> studies in adults speak of failure only after four weeks, and some patients turn in the third or fourth. Rituximab lowers B cells for half a year or more, and she has just had pneumonia.</li>
<li><b>For acting:</b> the illness is as severe as it gets, the tumor is already out, and rituximab needs weeks to work. In the largest cohort, patients who had not responded did better with a second-line drug than without. The pediatric consensus considers it after about two weeks.</li></ul>
<p><b>Decision</b> with intensive care, infectious disease and pharmacy; Denise agrees: <b>rituximab 375 mg/m² = 633 mg IV weekly, four doses</b> (Days 14, 21, 28, 35). Height 168 cm, weight 61 kg, body surface 1.69 m². Experts disagree about the timing, and we told her so.</p>
<p><b>Safety:</b> hepatitis B surface antigen and core antibody nonreactive on Day 1, before the immune globulin; a sample taken today could show a donor’s antibody. TB test negative. hCG below 5 yesterday. IgG 1,840, mostly donated. Before each dose acetaminophen 650 mg, diphenhydramine 50 mg IV and methylprednisolone 100 mg IV. Start at 50 mg/h, add 50 every half hour, 400 at most. Stop for wheeze, hives or a systolic pressure below 90. Today’s dose: 10:00 to about 13:20.</p>
<p><b>Not chosen:</b> cyclophosphamide (infection, and her ovaries); a second round of steroid and immune globulin; electroconvulsive therapy, which stays ready if catatonia is what remains once sedation is off.</p>
<p><b>Outlook:</b> the NEOS score is complete only four weeks after treatment starts. Intensive care and more than 20 cells in the spinal fluid give two points today; no improvement by Day 29 would make it three of five. It describes groups. It does not decide what we do for her.</p>
<p><b>Next:</b> tracheostomy and feeding tube on Day 16, so that the sedation can come down.</p>`
  },
  {
    id: "n-dc", phase: 5, after: "p-back", title: "Transfer summary to inpatient rehabilitation", author: "Neurology", time: "Day 63 · 10:00",
    body: `<p><b>Stay:</b> psychiatry Day −6 to 0, neurology Day 0 to 3, neuro ICU Day 3 to 38, neurology Day 38 to 63.</p>
<p><b>Diagnoses:</b></p>
<ul><li>Anti-NMDA receptor encephalitis, definite (IgG in spinal fluid 1:32, serum 1:20).</li>
<li>Mature cystic teratoma of the left ovary, removed Day 6, ovary kept.</li>
<li>Its parts: psychosis, delirium, catatonia (Bush-Francis 19), one seizure from the left arm to both sides and one probable focal seizure before admission, orofacial and limb dyskinesia, central hypoventilation, unstable heart rate and pressure with two sinus pauses.</li>
<li>Complications: ventilator pneumonia Day 11, low phosphate on refeeding, bite wounds, weight down to 56 kg (59 kg today).</li></ul>
<p><b>Course:</b> normal MRI, 28 cells in the spinal fluid, EEG with extreme delta brush. Treated from Day 1: methylprednisolone 5 g and immune globulin 122 g in five days. Ventilated from Day 3. Antibody result Day 9. No improvement at two weeks; rituximab 633 mg on Days 14, 21, 28 and 35. Tracheostomy and PEG Day 16. From Day 24 pulse and pressure settled, then the movements. Midazolam off Day 21, lorazepam instead. Off the ventilator Day 33. <b>Day 35: squeezed her brother’s hand and put out her tongue when asked.</b> First word Day 47. Tracheostomy tube out Day 55. NEOS at four weeks: 3 of 5.</p>
<p><b>Today:</b> alert, short sentences, three-step commands, knows the place and the month but not the day. MoCA 14/30. Laughs and cries easily, grabs food, sleeps 14 hours. No hallucinations. Strength 4+ at hips and shoulders. Walks 40 m with one person. Soft food by mouth, PEG for the rest. mRS 4. Bush-Francis 1.</p>
<p><b>Medicines:</b> levetiracetam 1,000 mg twice daily. Lorazepam 1 mg three times daily, down by 0.5 mg a day every third day, off by about Day 80; go back one step if she freezes or stops eating. Melatonin 3 mg. Enoxaparin stopped today, she walks. No estrogen.</p>
<p><b>Please do not give</b> haloperidol, other antipsychotics, metoclopramide, prochlorperazine or promethazine without calling us. For agitation: sleep, daylight, few visitors, a known voice, then a phone call.</p>
<p><b>Call the same day for:</b> new sleeplessness, odd ideas, change of speech, odd movements, a seizure (relapse); fever of 38.0 or more (rituximab).</p>
<p><b>Follow-up:</b> neurology month 3, 6 and 8. EEG month 3, then levetiracetam down. B cells and IgG every three months. Pelvic ultrasound month 6. Contraception without estrogen, no pregnancy until 12 months after the last rituximab. No live vaccines. Neuropsychology month 7.</p>
<p><b>School:</b> letter sent, leave for two semesters, return part-time with extra time and a quiet room. <b>With her:</b> the ICU diary, 61 pages, mostly in her mother’s hand.</p>`
  },
  {
    id: "n-clinic", phase: 5, after: "p-clinic", title: "Neurology clinic, month 8", author: "Neurology attending", time: "Month 8 · 14:00",
    body: `<p><b>Since the last visit:</b> home with her mother since week 13. Six weeks ago she started one course and the simulation lab, with extra time. “I can do it. I write everything down, and by three o’clock I’m finished.” Sleeps ten hours. Weight 66 kg. Mood low in the summer, better since school: 6 of 27 points on the PHQ-9, a questionnaire for depression (5 to 9 is mild). No suspicion, no voices, no seizure, no odd movements. Drives again since last month.</p>
<p><b>What she remembers:</b> “The milk. Then a ceiling with a brown stain, and my mother humming.” Nothing in between. She has read the diary twice and watched Priya’s video once. “I asked her to delete it, and then I asked her not to.”</p>
<p><b>Examination:</b> alert, fluent, dry sense of humor. Months backward without error. MoCA, a short test of thinking, 27 of 30 (two words lost, one point for fluency). Eye movements, face, strength, reflexes, coordination and gait normal. No involuntary movements. HR 68, BP 110/68. Bush-Francis 0.</p>
<p><b>Neuropsychology, month 7:</b> delayed recall of a word list 1.6 SD below average, processing speed 1.2 SD below; attention span, language, spatial skills and planning within 1 SD of average.</p>
<p><b>Tests:</b> pelvic ultrasound month 6: both ovaries normal. EEG month 3: normal, 10 Hz. IgG 790. B cells (CD19) 12 /µL.</p>
<p><b>Medicines:</b> none. Levetiracetam ended in month 4. Hormonal IUD (levonorgestrel) since month 3.</p>
<p><b>Assessment:</b> good recovery eight months after anti-NMDA receptor encephalitis, mRS 2. Word memory, speed and stamina lag behind, and they often go on improving into the second and third year.</p>
<p><b>Plan:</b></p>
<ul><li>No maintenance immune treatment. No routine antibody titers: they stay positive in most people after recovery, and we treat her, not the number.</li>
<li><b>Relapse card</b> for her wallet, with our number. About one in eight relapse within two years. It can look purely psychiatric: new sleeplessness or strange ideas mean a call to neurology the same day.</li>
<li>Accommodations through the spring: one more course, not three. Memory therapy every two weeks.</li>
<li>Influenza vaccine today. B cells and IgG in three months.</li>
<li>Haloperidol and other antipsychotics stay on her list as “severe reaction during encephalitis.”</li>
<li>Pregnancy: not before month 14 (12 months after the last rituximab), and talk to us first.</li>
<li>Next visit month 12, then yearly.</li></ul>
<p>She came straight from the simulation lab, in scrubs with foxes on them. The tag is off.</p>`
  }
],

mar: [
  /* psychiatry unit */
  { phase: 1, med: "Olanzapine 10 mg PO, dissolving tablet, at bedtime", given: "Day −6 21:10", note: "Refused Day −5 (“poison”). Order stopped." },
  { phase: 1, med: "Haloperidol 5 mg IM", given: "Day −5 10:40", note: "Ran for the door. Right thigh." },
  { phase: 1, med: "Diphenhydramine 50 mg IM", given: "Day −5 10:40", note: "Given with the haloperidol." },
  { phase: 1, med: "Haloperidol 5 mg three times daily, IM on Day −5, then oral solution", given: "Day −5 16:00, 22:00 · Days −4 and −3 08:00, 14:00, 20:00 · Day −2 08:00, <b>14:00 (last dose)</b>", note: "Takes the solution if the bottle is opened in front of her. With the first injection 11 doses, 55 mg. Held Day −2 16:30: T 38.4, CK 1,240." },
  { phase: 1, med: "Benztropine 1 mg", given: "IM Day −3 20:00 · PO Day −2 08:00", note: "For stiffness. No change." },
  { phase: 1, med: "Melatonin 3 mg PO", given: "Day −6 21:10 · Day −4 21:00", note: "Slept 1 h and 3 h." },
  { phase: 1, med: "Acetaminophen 650 mg rectal", given: "Day −2 16:40, 23:00 · Day −1 09:10", note: "T 38.4, later 37.8." },
  { phase: 1, med: "Oxygen 2 L by nasal cannula", given: "Day 0 07:46 to 08:30", note: "After the seizure, SpO₂ 93% to 98%. No antiseizure drug was given." },
  { phase: 1, med: "Haloperidol 5 mg IM as needed for agitation", given: "Never given", note: "Order still active when neurology arrives." },
  { phase: 1, med: "Prochlorperazine 10 mg IM as needed for nausea", given: "Never given", note: "Order still active when neurology arrives. It blocks dopamine too." },
  { phase: 1, after: "ca-loraz", med: "Lorazepam 2 mg IV over 2 min (challenge)", given: "Day 0 11:35", note: "Bush-Francis 19 to 7 within ten minutes, 17 at 11:58." },

  /* neurology floor */
  { phase: 2, med: "Acyclovir 610 mg IV every 8 h (10 mg/kg)", given: "From Day 0 11:45", note: "Each over 1 h, with fluid running." },
  { phase: 2, med: "0.9% saline IV", given: "1,000 mL from Day 0 11:50, then 125 mL/h", note: "For CK, acyclovir and three days without drinking." },
  { phase: 2, after: "p-q3", med: "Thiamine 200 mg IV every 8 h", given: "From Day 0 12:50, nine doses planned", note: "Level drawn first. Before any glucose." },
  { phase: 2, after: "p-mri", med: "Gadobutrol 6 mL IV", given: "Day 0 13:35", note: "Contrast for MRI. Creatinine 0.74." },
  { phase: 2, after: "p-csf", med: "Lidocaine 1%, 4 mL under the skin", given: "Day 0 15:02", note: "Lumbar puncture." },
  { phase: 2, after: "p-eeg", med: "Lacosamide 200 mg IV over 30 min, then 100 mg IV every 12 h", given: "Day 0 16:30, then from Day 1 04:30", note: "PR 148 ms before the first dose." },
  { phase: 2, after: "p-eeg", med: "Lorazepam 1 mg IV every 6 h", given: "Day 0 17:30, 23:30 · Day 1 05:30", note: "For the catatonia." },
  { phase: 2, after: "p-trigger", med: "Acyclovir, stopped", given: "Three doses, the last Day 1 03:45", note: "Stopped Day 1 09:00: HSV PCR not detected." },
  { phase: 2, after: "p-trigger", med: "Enoxaparin 40 mg SC daily", given: "From Day 1 09:00", note: "18 h after the lumbar puncture. She cannot move and took estrogen until last week." },
  { phase: 2, after: "p-us", med: "Lorazepam 2 mg IV every 6 h", given: "From Day 1 12:00", note: "Raised. Hold for a rate under 10 or a pause over 20 s." },

  /* second night */
  { phase: 3, med: "Methylprednisolone 1,000 mg IV over 90 min, daily × 5", given: "Day 1 and Day 2, 18:00", note: "Peak glucose 186 and 204 mg/dL." },
  { phase: 3, med: "Immune globulin 10%, 24.4 g IV (0.4 g/kg), daily × 5", given: "Day 1 and Day 2, 20:00", note: "Slow (at most 1.8 mL/kg/h). No reaction." },
  { phase: 3, med: "Pantoprazole 40 mg IV daily", given: "From Day 1 18:00", note: "With high-dose steroid." },
  { phase: 3, med: "Insulin lispro by scale, 2 to 6 units SC", given: "Day 1 and Day 2, three doses", note: "Glucose above 180 mg/dL." },
  { phase: 3, med: "Sodium phosphate 30 mmol IV", given: "Day 2 09:00", note: "Phosphate 2.3 mg/dL, before the first feed." },
  { phase: 3, med: "Tube feeding, 1 kcal/mL, 20 mL/h", given: "From Day 2 18:00", note: "After twelve days of almost no food: slowly." },
  { phase: 3, med: "Oxygen 2 L by nasal cannula", given: "From Day 2 22:00", note: "SpO₂ 93%." },
  { phase: 3, med: "Lorazepam 2 mg IV, next dose", given: "Due at midnight", note: "8 mg in the last 24 hours." },

  /* intensive care */
  { phase: 4, after: "p-night", med: "Atropine 1 mg IV", given: "Day 3 02:44", note: "Heart rate 34 to 104. Two syringes stay at the bedside." },
  { phase: 4, after: "p-night", med: "Etomidate 18 mg IV and rocuronium 70 mg IV", given: "Day 3 02:56", note: "Intubation. No succinylcholine (potassium)." },
  { phase: 4, after: "p-icu", med: "Lorazepam, stopped", given: "Last dose Day 3 00:00", note: "Stopped after the collapse at 02:40." },
  { phase: 4, after: "p-icu", med: "Norepinephrine 2 to 6 µg/min IV", given: "From Day 3 03:05", note: "Mean pressure above 65." },
  { phase: 4, after: "p-icu", med: "Propofol 10 to 40 µg/kg/min IV", given: "From Day 3 03:10", note: "Comfort on the ventilator." },
  { phase: 4, after: "p-icu", med: "Levetiracetam 1,500 mg IV, then 1,000 mg every 12 h", given: "From Day 3 05:00", note: "Replaces lacosamide (last dose Day 2 16:30), which slows conduction." },
  { phase: 4, after: "p-icu", med: "Potassium chloride 40 mmol and sodium phosphate 30 mmol IV", given: "Day 3 06:00", note: "Refeeding: potassium 3.4 mmol/L, phosphate 2.0 mg/dL." },
  { phase: 4, after: "p-pelvis", med: "Norepinephrine, stopped", given: "Day 3 09:40", note: "The pressure holds by itself." },
  { phase: 4, after: "p-storm", med: "Midazolam 2 to 8 mg/h IV", given: "From Day 4 12:30", note: "For movements that injure her and dislodge the tube." },
  { phase: 4, after: "p-talk", med: "Acetaminophen 650 mg by tube every 6 h as needed", given: "Day 4 15:10", note: "T 39.1. A cooling blanket does more." },

  /* answer and recovery */
  { phase: 5, med: "Methylprednisolone, complete", given: "Days 1 to 5, 18:00", note: "5 g in all. Peak glucose 186, 204, 212, 198, 176 mg/dL. No oral taper." },
  { phase: 5, med: "Immune globulin, complete", given: "Days 1 to 5, 20:00", note: "122 g in all. No reaction." },
  { phase: 5, med: "Insulin lispro by scale", given: "Days 1 to 6, nine doses", note: "None since the last steroid." },
  { phase: 5, med: "Dexmedetomidine 0.2 to 0.5 µg/kg/h IV", given: "Day 5 08:00 to 11:10", note: "Stopped: heart rate 38 and a 4.8 s pause during suction." },
  { phase: 5, med: "Propofol and remifentanil infusion, rocuronium 40 mg", given: "Day 6 09:20 to 11:00", note: "Anesthesia. No ketamine, no nitrous oxide." },
  { phase: 5, med: "Glycopyrrolate 0.2 mg IV", given: "Day 6 09:52", note: "Heart rate 46 when the abdomen was filled with gas." },
  { phase: 5, med: "Propofol, stopped", given: "Day 6 18:00", note: "Midazolam goes on, 5 mg/h on Day 9." },
  { phase: 5, med: "Fentanyl 25 to 50 µg IV as needed", given: "Days 6 to 9, eleven doses", note: "After surgery." },
  { phase: 5, med: "Enoxaparin 40 mg SC daily", given: "Skipped Day 6, again from Day 7 09:00", note: "Surgery on Day 6." },
  { phase: 5, after: "p-day14", med: "Cefazolin 2 g IV every 8 h, 7 days", given: "From Day 11", note: "Ventilator pneumonia, methicillin-sensitive <i>S. aureus</i>." },
  { phase: 5, after: "p-rtx", med: "Before each rituximab: acetaminophen 650 mg, diphenhydramine 50 mg IV, methylprednisolone 100 mg IV", given: "First on Day 14, 09:30", note: "" },
  { phase: 5, after: "p-rtx", med: "Rituximab 633 mg IV (375 mg/m²), weekly × 4", given: "First dose Day 14, 10:00", note: "50 mg/h at first, 400 at most." },
  { phase: 5, after: "p-35", med: "Rituximab, second to fourth dose", given: "Days 21, 28, 35", note: "2,532 mg in all. No infusion reaction." },
  { phase: 5, after: "p-35", med: "Midazolam, stopped", given: "Day 21", note: "Lowered by 10 to 20% a day from Day 17." },
  { phase: 5, after: "p-35", med: "Lorazepam 2 mg by tube every 6 h", given: "From Day 21", note: "Instead of midazolam, and for the catatonia." },
  { phase: 5, after: "p-back", med: "Lorazepam, slowly down", given: "1 mg three times daily on Day 63", note: "Down by 0.5 mg a day every third day." },
  { phase: 5, after: "p-back", med: "Enoxaparin, stopped", given: "Day 63", note: "She walks." },
  { phase: 5, after: "p-clinic", med: "Levetiracetam 1,000 mg twice daily", given: "Until month 3, off by month 4", note: "EEG normal at month 3." },
  { phase: 5, after: "p-clinic", med: "Levonorgestrel IUD", given: "Month 3", note: "Replaces the estrogen pill." },
  { phase: 5, after: "p-clinic", med: "Influenza vaccine IM, inactivated", given: "Month 8", note: "" },
  { phase: 5, med: "Antipsychotics", given: "None after Day −2", note: "Listed as a severe reaction during encephalitis." }
],

timeline: [
  { phase: 1, after: "hx-gyn", t: "28 months before", e: "Student health: ultrasound for painful periods. Left ovarian cyst, 2.8 cm. The repeat is never done. She starts the pill." },
  { phase: 1, after: "hx-prodrome", t: "Day −15 to −11", e: "Headache, aches, 38.1 °C. “Flu.”" },
  { phase: 1, t: "Day −10 to −8", e: "Three nights without sleep. Writes on her wall. Believes that her roommates poison the milk." },
  { phase: 1, after: "hx-memory", t: "Day −9", e: "Asks her mother the same question four times." },
  { phase: 1, after: "hx-spell", t: "Day −8, evening", e: "Stares at the kettle while her left hand jerks for half a minute. Nobody is told." },
  { phase: 1, after: "hx-moves", t: "Day −7, evening", e: "Priya films her humming and chewing with an empty mouth." },
  { phase: 1, t: "Day −6 · 17:09", e: "Barefoot at a bus stop. Ambulance, ED, “medically cleared” 19:40, admitted to 6 East 20:20. Olanzapine 10 mg." },
  { phase: 1, t: "Day −5 · 10:40", e: "Runs for the door. Haloperidol, then 5 mg three times daily." },
  { phase: 1, t: "Day −3", e: "Stiff arms. Benztropine without effect." },
  { phase: 1, t: "Day −2 · 14:20", e: "Mute, stiff, 38.4 °C, CK 1,240. Haloperidol stopped after 11 doses." },
  { phase: 1, after: "hx-after", t: "Day −1", e: "Worse without the drug: echoes, drools, wets the bed." },
  { phase: 1, after: "hx-nights", t: "Day 0 · 03:00", e: "The night nurse counts a pause in breathing of 12 seconds." },
  { phase: 1, t: "Day 0 · 07:40", e: "Seizure, two minutes." },
  { phase: 1, after: "hx-szfirst", t: "Day 0 · 07:40", e: "The left arm moved first, then the head turned left." },
  { phase: 1, t: "Day 0 · 08:50", e: "CT head: normal." },
  { phase: 1, t: "Day 0 · 10:30", e: "Psychiatry pages neurology: which antipsychotic is safest?" },
  { phase: 1, after: "ge-vit2", t: "Day 0 · 11:20", e: "Pulse from 126 to 58, pressure from 168/102 to 96/54 within 25 minutes, before any drug." },
  { phase: 1, after: "ca-loraz", t: "Day 0 · 11:35", e: "Lorazepam 2 mg IV: she talks to her mother for ten minutes." },
  { phase: 2, t: "Day 0 · 11:45", e: "First dose of acyclovir." },
  { phase: 2, t: "Day 0 · 12:10", e: "No antipsychotic. The two as-needed orders are cancelled, and psychiatry agrees." },
  { phase: 2, t: "Day 0 · 12:40", e: "Neurology floor, monitor and capnography." },
  { phase: 2, after: "p-mri", t: "Day 0 · 12:50", e: "Denise says no to a spinal tap." },
  { phase: 2, after: "p-q4", t: "Day 0 · 13:10", e: "MRI of the brain: normal." },
  { phase: 2, after: "p-csf", t: "Day 0 · 15:00", e: "Lumbar puncture, after a second talk with her mother. 28 white cells, 94% lymphocytes." },
  { phase: 2, after: "p-eeg", t: "Day 0 · 17:05", e: "Continuous video-EEG. Denise undoes four braids to make room for the electrodes." },
  { phase: 2, after: "p-trigger", t: "Day 1 · 07:50", e: "HSV PCR not detected. Acyclovir stopped at 09:00." },
  { phase: 2, after: "p-dispo", t: "Day 1 · 14:20", e: "Pelvic ultrasound through the abdominal wall: a bright nodule in the left ovary, unclear. MRI advised." },
  { phase: 3, t: "Day 1 · 18:00", e: "Methylprednisolone 1 g and immune globulin, first of five days, without waiting for the antibodies." },
  { phase: 3, t: "Day 2", e: "Movements stronger, two stitches in the lower lip. Feeding tube, first feed 18:00." },
  { phase: 3, t: "Day 2 · 22:00", e: "Pauses in breathing 18 seconds, carbon dioxide 53. Her nurse calls. No bed in intensive care." },
  { phase: 4, after: "p-night", t: "Day 3 · 02:40", e: "Stops breathing, pulse 34. Atropine, tube, intensive care." },
  { phase: 4, after: "p-storm", t: "Day 4 · 11:00", e: "MRI of the pelvis, planned for Day 3: 3.2 cm mass in the left ovary that contains fat." },
  { phase: 4, after: "p-talk", t: "Day 4 · 17:00", e: "Family meeting." },
  { phase: 5, t: "Day 5", e: "Fifth and last doses of steroid and immune globulin. Second sinus pause, 4.8 seconds." },
  { phase: 5, t: "Day 6 · 09:40", e: "Laparoscopic removal of the mass. The ovary stays." },
  { phase: 5, t: "Day 9 · 11:20", e: "Antibodies against the NMDA receptor in spinal fluid, 1:32." },
  { phase: 5, after: "p-dx", t: "Day 10", e: "Pathology: mature cystic teratoma with nervous tissue, atypical neurons and lymphocytes." },
  { phase: 5, after: "p-day14", t: "Day 11", e: "Pneumonia on the ventilator. Cefazolin for seven days." },
  { phase: 5, after: "p-rtx", t: "Day 14", e: "No better. Rituximab, first of four weekly doses." },
  { phase: 5, after: "p-35", t: "Day 16", e: "Tracheostomy and feeding tube." },
  { phase: 5, after: "p-35", t: "Day 33", e: "Breathes alone, day and night." },
  { phase: 5, after: "p-35", t: "Day 35", e: "Squeezes Isaiah’s hand and puts out her tongue when asked." },
  { phase: 5, after: "p-back", t: "Day 47", e: "First word: “Mama.”" },
  { phase: 5, after: "p-back", t: "Day 63", e: "Rehabilitation, then home in week 13." },
  { phase: 5, after: "p-clinic", t: "Month 8", e: "One course and the simulation lab. Remembers the milk, then a ceiling." }
]
});
