/* vertigo: chart notes, medication record, timeline. Values from dossiers/vertigo.facts.md.
   Imaging sizes sit in SIZE, the same numbers as in case.js: change both. */
(function () {
"use strict";
const SIZE = { v47: "28 mL", d47: "4.9 × 4.9 × 4.4 cm at its longest", v60: "37 mL", d60: "5.4 × 4.5 × 4.8 cm at its longest" };

CASEPACK({ id: "vertigo",

  notes: [
    { id: "n-triage", phase: 1, title: "ED triage and nursing note", author: "Triage nurse, then ED nurse", time: "Day 0 · 15:18 to 18:17",
      body: `<p><b>15:18, triage.</b> 61-year-old man brought by his wife, wheelchair from the car. “The room won’t stop spinning.” Dizzy and vomiting since 08:00 at work, six times, last time in the car. Keeps his eyes closed. Speech clear. Did not pass out, no chest pain. No known allergies. Takes amlodipine and rosuvastatin.</p>
<p>T 36.6 °C, HR 84, BP 172/94, RR 18, SpO₂ 98% on room air. Fingerstick glucose 118 mg/dL. Asked for a pain score: “It’s not pain, it’s spinning.” Could not stand on the scale, stated weight 78 kg. Face, arm and speech screen negative.</p>
<p>Impression: inner ear? <b>ESI 3.</b> No bed free. To the waiting area, basin given, wife with him.</p>
<p><b>15:24</b> ECG done, signed by the physician in charge. <b>15:30</b> Blood drawn by protocol: CBC, basic metabolic panel, magnesium, troponin. <b>15:35</b> Ondansetron 4 mg, dissolving tablet, by protocol.</p>
<p><b>16:20, waiting area.</b> BP 170/92, HR 82. In the wheelchair with his head against the wall. Has not vomited since the tablet. Wife asks how long. Eleven ahead of him.</p>
<p><b>17:05</b> To bed ED 11. Two of us to get him onto the stretcher; he slid to his left and we caught him. 18-gauge line, right forearm. <b>17:20</b> Ondansetron 4 mg IV, meclizine 25 mg with a sip of water, 0.9% saline 1 L started. Second troponin 17:30.</p>
<p><b>18:15, walking test before discharge.</b> CT is done and was read as normal. Sat him on the edge of the bed. He went over to the left, I had him by the belt. Tried again with the technician on the other side, same thing. We did not get to standing. He says he is sorry for the trouble.</p>
<p><b>18:17</b> Told the resident and the attending: he cannot do it. Discharge on hold.</p>` },

    { id: "n-ed", phase: 1, title: "ED provider note", author: "ED resident, with attending statement", time: "Day 0 · 18:24",
      body: `<p><b>Chief complaint:</b> dizziness and vomiting.</p>
<p><b>History:</b> 61-year-old man with hypertension, high cholesterol and prediabetes. Sudden room-spinning dizziness at 08:00 while unloading a delivery, constant since, with nausea and six episodes of non-bloody vomiting. Worse with any movement of the head, eased by lying still with his eyes closed. No hearing loss, no ringing. No chest pain, no syncope, no weakness, numbness or trouble speaking. No fever. Took one of his wife’s travel tablets this morning and vomited it.</p>
<p><b>Medicines:</b> amlodipine 10 mg daily, rosuvastatin 10 mg nightly. <b>Allergies:</b> none. <b>Social:</b> owns a restaurant, former smoker, drinks on weekends.</p>
<p><b>Examination, 17:10:</b> uncomfortable, eyes closed, basin in his lap. HR 80, BP 170/92, afebrile. Eardrums clear. Neck supple. Heart regular, lungs clear, abdomen benign.
<br>Neurologic: alert and oriented. Cranial nerves II to XII intact. Horizontal nystagmus on lateral gaze. Strength 5/5, sensation intact, finger to nose normal. <b>Head impulse test normal, no corrective saccade, reassuring.</b> Dix-Hallpike positive on both sides: vertigo and nystagmus reproduced. Gait deferred, too dizzy. NIHSS 0.</p>
<p><b>Results:</b> CBC, basic metabolic panel and magnesium unremarkable; glucose 118. High-sensitivity troponin T 9 and 10 ng/L. ECG: sinus rhythm 82, QTc 432 ms, no ischemia. CT head without contrast 18:00: no acute abnormality.</p>
<p><b>Course:</b> ondansetron 4 mg twice, meclizine 25 mg, 1 L saline. Vomiting has stopped, still dizzy. Failed a walking test at 18:15.</p>
<p><b>Medical decision making:</b> acute vertigo with horizontal nystagmus, worse with head movement, normal neurologic examination otherwise, NIHSS 0, normal CT ten hours after onset. No corrective saccade on head impulse. This fits a peripheral cause. Constant symptoms favor vestibular neuritis over positional vertigo, although the Dix-Hallpike was positive. Stroke considered: low suspicion with no focal signs and a clean CT.</p>
<p><b>Plan:</b> meclizine 25 mg every 8 hours as needed for five days, ondansetron as needed, ENT in one to two weeks. Diazepam 5 mg IV ordered at 18:15 in case it helps him walk. Home when he can.</p>
<p><b>Attending, 18:24:</b> I saw and examined the patient with the resident and agree that this is most likely vestibular neuritis. He is still not walking after two drugs and a liter of fluid, and I would like neurology to look at him before he goes. Paged at 18:20.</p>` },

    { id: "n-record", phase: 2, after: "p-cta", title: "Outside record: primary care", author: "Community internal medicine, through the record exchange", time: "Received Day 0 · 19:50",
      body: `<p><b>Office visit, seven months ago, yearly check-up.</b> Feels well. On his feet fourteen hours a day. Calves ache in the evening; thinks it is the cholesterol tablet. BP 148/88, second reading 144/86. Weight 79 kg. Heart regular, no bruits, pulses full. HbA1c 6.0%, LDL 84 mg/dL, HDL 46, triglycerides 132, creatinine 0.95 mg/dL, CK 164 U/L (normal).</p>
<p><b>Assessment then:</b> hypertension above goal, amlodipine raised from 5 to 10 mg. Cholesterol at goal on rosuvastatin 10 mg; continue for now, look at the calves again next time. Prediabetes, diet discussed. Asked for a list of home blood pressures; none received.</p>
<p><b>Telephone encounter, eleven days ago (Friday), 09:10.</b> Caller: wife.
<br>“Wife reports that yesterday at about 1 p.m., at work, the patient walked ‘like a drunk man’ for ten minutes and bumped into a door on his left side. Now completely well and at work. No weakness, no trouble speaking, no chest pain. Patient does not want to come to the phone, says he was tired. Has had little to drink because of the heat in the kitchen. Advice: fluids, regular meals, 911 if it comes back with weakness or trouble speaking. Keep the check-up already booked, in two and a half weeks.” Nurse triage line.</p>
<p><b>Covering physician, same day, 12:40:</b> “Reviewed, agree. Likely dehydration. Orthostatic pressures at the visit.”</p>
<p><b>Medicine list on file:</b> amlodipine 10 mg daily, rosuvastatin 10 mg nightly. <b>Allergies:</b> none. <b>Imaging on file:</b> none.</p>
<p><b>Neurology resident, 19:55:</b> read and compared with the history. The spell in the call was the second of two. The office knows of neither the first one nor the statin he stopped five months ago. Pharmacy confirms the last refill of rosuvastatin eight months ago, 90 tablets. I will phone the office in the morning.</p>` },

    { id: "n-neuro", phase: 2, veil: "The first answer of the neurology team. Write down yours first: where is it, what is it, where does he sleep tonight?", title: "Neurology consult", author: "Neurology resident and stroke attending", time: "Day 0 · 19:04",
      body: `<p><b>Asked by</b> Emergency Medicine at 18:20: “Vestibular neuritis. OK to go with meclizine and ENT follow-up?” Seen 18:35 to 18:58 with his wife and daughter. <b>Short answer: no. Please keep him.</b></p>
<p><b>History.</b> 61-year-old right-handed restaurant owner. At 08:00, walking in with a crate, he was seized by vertigo within one or two seconds and fell to the left against a door frame, without hitting his head. The vertigo has been there without a break for ten and a half hours, also now, lying still with his eyes closed. Moving makes it worse, but it was never gone before he moved. Six bouts of vomiting. He has not sat or stood alone since, and always goes over to the left. No change in hearing, no double vision, no trouble with speech, swallowing or feeling, no weakness. When asked: a dull ache at the back of the head since noon, 3/10. When asked twice: two spells of about ten minutes of “walking like a drunk”, 23 and 12 days ago, both gone without a trace.</p>
<p><b>Background.</b> Hypertension, high cholesterol, prediabetes, 25 pack-years until eight years ago; father had a stroke at 70. Takes amlodipine 10 mg. Stopped rosuvastatin on his own five months ago. No blood thinner, sedative or seizure medicine; last alcohol three days ago. Ondansetron and meclizine here stopped the vomiting, not the spinning.</p>
<p><b>Examination.</b> BP 168/90 right, 166/90 left, pulse 78 and regular, T 36.6 °C. Awake and clear, GCS 15, speech normal.
<br><b>Eyes:</b> steady straight ahead, with and without fixation. Looking right the nystagmus beats right; looking left it beats left. Head impulse normal to both sides, five turns each. On alternate cover the left eye comes down and the right eye comes up, about 3 prism diopters. Full range. Slow following jerky; he cannot suppress the vestibulo-ocular reflex.
<br><b>Ears:</b> hearing equal, drums normal, no blisters.
<br><b>Trunk:</b> sitting with his arms crossed he falls to the left within two seconds, three times out of three. Cannot stand with two helpers. Grade 3 of 3.
<br><b>The rest:</b> no Horner syndrome, face and palate normal, no crossed sensory loss, strength 5/5, reflexes equal, toes down, finger to nose and heel to shin exact on both sides. NIHSS 0.</p>
<p><b>Where is it?</b> Continuous vertigo with nystagmus and vomiting comes from an inner ear and its nerve, or from the balance pathways in the brainstem and cerebellum. The head impulse test separates the two. It is normal, so both ears, both nerves and the reflex to the eye muscles work. An ear that makes a man vomit all morning would not pass it. Nystagmus that changes direction is a failure to hold gaze. Skew is a failure of the otolith pathways. The trunk falls while the limbs are exact, which puts the fault in the lower middle part of the cerebellum, on the side he falls to, the left. Against the side of the medulla: no Horner syndrome, no numbness, normal palate and voice. Against the lower pons: normal hearing and face. Against the upper cerebellum: clean speech and limbs.</p>
<p><b>What is it?</b> It began within a second in a man with several vascular risk factors and two warning spells in a month. Vascular until shown otherwise, in the supply of the left vertebral artery.</p>
<p><b>What else could it be?</b></p>
<ul><li><b>Vestibular neuritis</b> needs a catch-up saccade to one side and nystagmus that keeps one direction. He has neither.</li>
<li><b>Positional vertigo</b> lasts seconds and leaves people well in between. His Dix-Hallpike shows only that moving makes him worse.</li>
<li><b>Bleeding into the cerebellum:</b> excluded by the CT.</li>
<li><b>Labyrinthitis, Ménière disease, blocked artery of the inner ear:</b> hearing is equal.</li>
<li><b>Torn vertebral artery:</b> no neck pain, no injury. The angiogram will tell.</li>
<li><b>Alcohol, seizure medicines, sedatives</b> give the same nystagmus. Nothing in the history; levels sent.</li>
<li><b>Vestibular migraine, multiple sclerosis, Wernicke disease:</b> no history, wrong tempo, clear mind, good diet.</li></ul>
<p>The CT excludes bleeding and nothing else at this hour. NIHSS 0 is no comfort: the scale does not ask him to sit.</p>
<p><b>Recommendations</b></p>
<ul><li>Do not discharge. Monitored bed in the stroke unit, under neurology.</li>
<li>MRI brain with diffusion now, without sedation. A normal MRI will not change this plan; repeat it at 24 to 48 hours.</li>
<li>CT angiogram of head and neck tonight.</li>
<li>Aspirin 325 mg once after a swallow screen, then 81 mg daily. No clopidogrel for now: if this swells he may need an operation. That is our judgment, not a rule.</li>
<li>No thrombolysis. At ten and a half hours he is past the guideline’s window[@Prabhakaran2026]. One trial treated strokes of this region up to hour 24, with benefit[@Yan2025], but asked for at least 1 point on the stroke scale[@NCT05429476]; he has 0, and he may need an operation. A judgment, not a rule. Thrombectomy only if the basilar artery is blocked.</li>
<li>Stop meclizine and cancel the diazepam: they blur what we need to watch. Ondansetron 4 mg IV for vomiting (QTc 432 ms).</li>
<li>Leave the blood pressure alone up to 220/120. Hold amlodipine.</li>
<li>Head of the bed at 30 degrees, 0.9% saline, compression sleeves, a helper on his left for every move.</li>
<li>Every two hours: GCS in its three parts, pupils, eye movements, headache, vomiting.</li>
<li><b>Call us at once</b> if vomiting returns or the headache grows by 2 points. <b>Call and send him to the scanner at once</b> if he is harder to wake or an eye or pupil changes.</li>
<li>Ethanol, urine drug screen, INR, liver tests, TSH tonight; lipids and HbA1c in the morning; telemetry; echocardiogram.</li></ul>
<p>Discussed with the ED attending at 19:02, who agrees and keeps the bed.</p>` },

    { id: "n-addend", phase: 3, veil: "Two additions of the first evening: the scans, the talk with the family, the first tablet. Write down your own reading first.", title: "Neurology consult, two additions", author: "Neurology resident, stroke attending", time: "Day 0 · 19:45 and 20:30",
      body: `<p><b>19:45, resident.</b> MRI 19:05 to 19:22, read 19:28: no diffusion change, no blood. I expected to see it. This early, in this part of the brain, it can be missed. I repeated the head impulse and the sitting test at 19:26, as soon as he was back: the same as before. The plan stands.
<br>At 19:30 I sat down with Mr. and Mrs. Park and Hana. Hana: “Every test is normal. Why can’t he come home?” I said: “The pictures are normal. His eyes and his balance are not. They tell us the trouble is in the back of the brain, and a picture this early can miss it. We want him where a nurse checks him every two hours.” We went over what we will watch for (sleepiness, more headache, vomiting) and why the next days worry us more than tonight. He agrees to stay, “if Luis can do the soup.”</p>
<p><b>20:30, stroke attending.</b> Seen and examined with the resident at 20:15; findings as above. CT angiogram, read 20:05: the left vertebral artery is blocked inside the skull, with calcified plaque at the spot; the right one is narrowed by about half at the same level; the basilar artery is open. That is the cause. With an open basilar artery and NIHSS 0 there is nothing here for a catheter tonight. Ethanol below 10 mg/dL, drug screen negative. Swallow screen passed at 20:10, aspirin 325 mg given at 20:20.</p>` },

    { id: "n-day1", phase: 3, veil: "The plan of the stroke team for the next days. Write down first how often you want him looked at, for how long, and what for.", title: "Neurology progress note, day 1", author: "Stroke attending with resident", time: "Day 1 · 09:30, results added 14:10",
      body: `<p><b>Overnight.</b> Slept in pieces. Vomited once at 04:10 after turning over, ondansetron given. The spinning is “a little slower.” Headache 3/10, the same place. Ate nothing.</p>
<p><b>Examination, 08:40 (hour 25).</b> T 36.8 °C, HR 74, BP 158/86, RR 16, SpO₂ 97% on room air. GCS 15 (E4 V5 M6). Nystagmus unchanged, right on right gaze, left on left gaze. Head impulse normal to both sides. Skew smaller, about 2 prism diopters, same direction. Both eyes turn out fully. Pupils 3 to 2 mm, brisk. Sitting with arms crossed he still falls to the left. <b>New: the left heel misses the shin in two of three tries.</b> Finger to nose exact. No Horner syndrome, face and palate normal, toes down. <b>NIHSS 1</b> (limb ataxia).</p>
<p><b>Results.</b> LDL 131 mg/dL, total cholesterol 204, HDL 44, triglycerides 145. HbA1c 5.9%. Sodium 138, potassium 3.8, creatinine 0.94. ESR 10, CRP 1.9. Troponin T 9 ng/L. QTc 438 ms. Telemetry: sinus rhythm, 58 to 92, no atrial fibrillation.</p>
<p><b>Assessment.</b> Acute vestibular syndrome of central origin, presumed ischemia in the supply of the blocked left vertebral artery. The scan has not shown it yet. The left heel is the first limb sign, and it is on the side he falls to. That is one more reason to believe the examination.</p>
<p><b>What worries me.</b> The rest of this week, more than yesterday. Damaged tissue in this part of the brain swells, and there is little room for it. The first sign will be a man who is a bit harder to wake, and it may come at night.</p>
<ul><li><b>Watch:</b> checks every two hours, day and night, up to Day 6 and longer if he is drowsy: in a series of 93 people all 33 dangerous swellings came between hour 24 and hour 144, 13 of them after hour 72[@Baki2025]. Every hour after any vomiting or if the headache grows. Reasons to call are on the door.</li>
<li><b>Look again:</b> MRI tomorrow at 08:00, hour 48, earlier for any change.</li>
<li><b>Prevent the next one:</b> aspirin 81 mg from today. Clopidogrel stays out while an operation is possible. Atorvastatin 80 mg at night, first dose last night, in place of the rosuvastatin he stopped for sore calves; CK today 142 U/L. He knows why and is willing to try.</li>
<li><b>Blood pressure:</b> no treatment below 220/120. Amlodipine on hold.</li>
<li><b>Nothing that sedates:</b> no meclizine, benzodiazepine or opioid. Acetaminophen for the headache.</li>
<li><b>Fluids:</b> 0.9% saline 75 mL/h, no dextrose in water.</li>
<li><b>Legs:</b> compression sleeves, day and night.</li>
<li><b>Told his doctor’s office</b> at 08:15 about both spells, the statin and last night’s findings.</li></ul>
<p><b>Family, 10:15.</b> Mrs. Park and Hana updated. They know the three things to tell the nurse about: harder to wake, more headache, vomiting.</p>
<p><b>Added 14:10.</b> <b>Echocardiogram 10:30:</b> ejection fraction 62%, left ventricular wall 12 mm, left atrium normal (28 mL/m²), no clot, no shunt on bubble study. <b>Physical therapy 11:15:</b> sits 30 seconds with both hands on the bed, 2 seconds without. Two people and a belt to stand; pushes well with both legs, goes left. Not safe for any transfer alone. Seventeen steps at home. Will need inpatient rehabilitation. <b>Speech therapy 13:30:</b> no cough or wet voice with water, soup or cracker. Regular food, upright, small portions. Stop feeding and re-test if he gets sleepier.</p>` },

    { id: "n-night", phase: 4, title: "Nursing note: call to the resident", author: "Night nurse, stroke unit", time: "Day 2 · 06:08",
      body: `<p><b>Situation.</b> Called the neurology resident at 06:05 about Mr. Park, bed 4. He is harder to wake than an hour ago.</p>
<p><b>Background.</b> Second morning after sudden vertigo. Left vertebral artery blocked, first MRI normal, second one moved up to 07:00. Checks every hour since 00:15, when he vomited and the headache went to 5. The resident saw him then and found nothing new.</p>
<p><b>Assessment.</b> 05:00: GCS 15, headache 6, slow to wake, oriented. 06:00: he opens his eyes when I call and not before. He knows his name, the hospital and the day, and his eyes close in the middle of the answer. <b>GCS 14 (E3 V5 M6).</b> Pupils 3 mm, brisk. Headache 7. Vomited 100 mL at 05:55. BP 174/90. Pulse 64; at four yesterday morning it was 80. RR 14, SpO₂ 96%, T 36.9 °C, fingerstick 121. He has had nothing that makes him sleepy since the meclizine on the first day. Last acetaminophen 02:00.</p>
<p>He is not just tired. He wakes up, he answers, and he is gone again. And he is vomiting again.</p>
<p><b>Request.</b> Please come now. Head of the bed at 30 degrees, suction on, rails up, ondansetron drawn up. MRI knows he may come early and that a nurse comes with him.</p>
<p>06:08 Resident on the way.</p>` },

    { id: "n-transfer", phase: 4, after: "p-card", veil: "What the team did between 06:12 and 08:20. Decide first whom you call, and in which order.", title: "Event and ICU transfer note", author: "Night neurology resident, with neurocritical care", time: "Day 2 · 08:20",
      body: `<p><b>06:12, at the bedside.</b> Opens his eyes to his name, not on his own. Oriented, follows commands, falls asleep between questions. GCS 14 (E3 V5 M6). Nystagmus to both sides, coarser to the left than yesterday. Both eyes turn out fully. Pupils 3 to 2 mm, brisk. Face, palate and strength normal, toes down. Left heel misses the shin. NIHSS 2 (alertness 1, limb ataxia 1). BP 174/90, pulse 64, RR 14, SpO₂ 96%.</p>
<p><b>Before any scan:</b> 06:15 neurosurgery, 06:17 stroke attending, 06:20 neuro ICU, 06:25 Mrs. Park by phone. Ondansetron 4 mg IV at 06:10. A CT would have answered the urgent question just as well; the MRI scanner is on this floor, was booked for him and was free.</p>
<p><b>MRI 06:45 to 06:58</b>, with a nurse and a monitor, no sedation. Read 07:10: infarct in the territory of the left posterior inferior cerebellar artery (lower hemisphere, tonsil and lower vermis), ${SIZE.d47}, about ${SIZE.v47}. No blood. Medulla and pons spared. The fourth ventricle is narrowed and pushed 1 mm to the right, but open. The ventricles above it are not enlarged.</p>
<p><b>Assessment.</b> Left PICA infarct, hour 48, with early swelling. It is where the examination put it at hour 10. He is drowsy, oriented, and the way out for the spinal fluid is still open. The next two days will decide whether it stays open.</p>
<p><b>Plan, agreed with neurosurgery and neurocritical care at 07:55</b></p>
<ul><li>Neuro ICU, bed 9, from 08:15. Every hour: GCS by its parts, pupils, outward movement of each eye, limbs, pulse, blood pressure, breathing.</li>
<li>Head at 30 degrees, neck straight. Oxygen above 94%. Insulin only if the glucose passes 180 mg/dL.</li>
<li>0.9% saline 75 mL/h, no free water. Sodium at 14:00 and 19:00, then every six hours.</li>
<li>Nothing by mouth from now. Type and screen, INR and platelets sent.</li>
<li>Aspirin held from this morning; last dose 81 mg yesterday at 09:00. No heparin. Sleeves stay on.</li>
<li>Central line this morning, in the groin, so that he never has to lie flat for it. Then 23.4% saline can be given within minutes. It stays locked at the bedside until it is needed: it is a bridge to an operation, not a way to wait longer.</li>
<li>No sedatives, no opioids, no steroids, no lumbar puncture.</li>
<li>Next CT tonight at 21:00, or at once for any trigger.</li></ul>
<p><b>What will make us operate. Any one of these is enough.</b></p>
<ul><li>GCS 13 or less.</li>
<li>A new sign in an eye, a pupil, the face or a limb.</li>
<li>A closed fourth ventricle or enlarged ventricles on CT.</li>
<li>Blood pressure rising while the pulse falls, or irregular breathing.</li></ul>
<p>The operating room, anesthesia and the blood bank have been told. The list is taped to his monitor, and Mrs. Park has a copy. From the nurse’s call to the neurosurgeon’s phone: ten minutes.</p>` },

    { id: "n-nsgy", phase: 4, after: "p-q6", veil: "The surgeon’s view at hour 47. Decide first: operate now, or wait? And if you wait, for what?", title: "Neurosurgery at the bedside, Day 2", author: "Neurosurgery attending", time: "Day 2 · 07:50",
      body: `<p>Called 06:15, seen 07:25. 61-year-old man, hour 47 of a left PICA infarct from an occluded left vertebral artery. Continuous vertigo since Day 0 08:00, awake and talking until last night, sleepier since about 05:00, vomiting again.</p>
<p><b>Examination.</b> Opens eyes to voice, oriented to place, date and situation, follows commands with all four limbs. GCS 14 (E3 V5 M6). Pupils 3 mm, equal, brisk. Eye movements full with nystagmus to both sides. No facial weakness, good cough. Left leg clumsy. Toes down.</p>
<p><b>Imaging, reviewed by me.</b> MRI 06:45: infarct ${SIZE.d47}, ${SIZE.v47} outlined slice by slice; I get 27 to 30 mL. Inferior hemisphere, tonsil and inferior vermis. Fourth ventricle narrowed, shifted 1 mm, open. Third ventricle 6 mm, temporal horns not enlarged. Tonsils at the level of the foramen magnum. CT angiogram of Day 0: left V4 occluded, right V4 about 50% narrowed, basilar open. That right vertebral artery is what feeds his brainstem, so his blood pressure must not drop, in the ICU or in the operating room.</p>
<p><b>Impression.</b> Space-occupying cerebellar infarct, drowsy, no hydrocephalus. I would not operate this minute. I think it is likely enough that we will in the next two days that everything should be ready for it.</p>
<p><b>About the number.</b> Guideline and literature draw a line at 35 mL. He is under it, and the number will not stay still. Those data are retrospective, and surgeons chose who went to the operating room. Above the line, more operated patients were doing well after a year; over the whole group there was no difference. So the number tells me to stay close. It does not tell me to open the head of a man who is answering my questions. A change in him will.</p>
<p><b>If we go.</b> Drain and decompression in the same session. A drain alone lets the pressure out above while the swelling stays below, and the cerebellum can move up through the tentorium. I will put the drain in first and keep it closed until the bone is off. Last aspirin 81 mg, 23 hours ago; I would operate through it, without platelets.</p>
<p><b>Recommendations.</b> Neuro ICU, hourly checks, the four triggers as listed by neurology. Hold antiplatelets and heparin. Type and screen. Nothing by mouth. Osmotic therapy ready at the bedside, given on the way to the operating room. No lumbar puncture under any circumstances. I am in the building until Day 3 08:00; call me directly, not through the resident.</p>
<p><b>Conversation, 07:35, wife present.</b> I explained the operation, its risks (bleeding, infection, leak of spinal fluid, another stroke, trouble swallowing, death) and the chance that it leaves him with poor balance. He told it back to me correctly, with his eyes closed. Asked what matters to him, he said: “If I can cook and know my family, do it. If I would lie in a bed and not know them, then no.” He has capacity this morning. I have written it down because he may not have it tonight.</p>` },

    { id: "n-card", phase: 4, after: "p-card", veil: "Write your own first: two lines that begin with “We operate if”.", title: "Card on the monitor, bed 9", author: "Neurology, neurosurgery, neurocritical care", time: "Day 2 · 08:20",
      body: `<p><b>What will make us operate. Any one of these is enough.</b></p>
<ul><li>GCS 13 or less.</li>
<li>A new sign in an eye, a pupil, the face or a limb.</li>
<li>Blood pressure rising while the pulse falls, or irregular breathing.</li>
<li>A closed fourth ventricle or enlarged ventricles on CT.</li></ul>
<p><b>Then:</b> one page to all four: neurosurgery, stroke attending, anesthesia, operating room. Nobody waits for a second sign.</p>
<p><b>His words, 07:35:</b> “If I can cook and know my family, do it. If I would lie in a bed and not know them, then no.”</p>` },

    { id: "n-family", phase: 4, after: "n4-wish", title: "Family meeting", author: "Neurocritical care attending", time: "Day 2 · 14:00 to 14:35",
      body: `<p><b>Present:</b> Mr. Park (GCS 14, eyes closed between sentences, oriented), Mrs. Park, Hana; neurosurgery attending, stroke attending, ICU nurse, social worker. Mrs. Park speaks English and asked for a Korean interpreter for the medical words; interpreter by telephone.</p>
<p><b>What they understand.</b> Mrs. Park: “The small brain is swelling.” Hana: “On the first night nobody could see it, and now it’s the size of an egg.”</p>
<p><b>What we said.</b> The stroke itself is done. Swelling is the danger now, because the back of the skull is a small space that also holds the brainstem, which keeps him awake and breathing. Of people with a stroke like this one that takes up room, about one in three goes on to dangerous swelling[@Baki2025]. Most do so within three days, the others by the sixth. We look at him every hour, and we have written down what will make us operate. In the published groups with a large stroke of this kind, about six of ten people who were operated on could walk and look after themselves, some with help, a year later. Without an operation it was closer to one in four[@Won2024]. In an older group, looked at again after three years and more, about four in ten of those operated on had died[@Jttler2009]. These studies were not experiments, and we cannot promise a number for one man.</p>
<p><b>What he said.</b> He repeated what he told the surgeon this morning. Then: “No machine for the rest of my life. A few weeks, fine.” He wants the operation if the triggers are met. He told the plan back correctly; the neurosurgeon and I agree that he can make this decision today.</p>
<p><b>Questions.</b> Hana: “Will he be himself?” The damaged part runs balance and coordination, not who he is. People often tire easily and think slowly for a while. Mrs. Park: “Did I wait too long? The nurse on the phone said water.” She did not. She called. We will tell the office what it was, so that the next caller gets a different answer.</p>
<p><b>Decided</b></p>
<ul><li>Full code. Operation if any trigger is met; he agreed to it in front of his family.</li>
<li>Health care agent Mrs. Park, second Hana. Form signed by him at 14:28, two witnesses, copy in the chart.</li>
<li>Both have the direct number of the ICU. We call at once for any change, at any hour, and at 21:30 in any case, after the evening CT.</li>
<li>If things go badly we meet again within a week and ask whether he would still want this.</li>
<li>Social worker helps with the restaurant’s payroll and with leave for Hana.</li></ul>` },

    { id: "n-page", phase: 5, title: "Page from the ICU nurse", author: "ICU nurse, bed 9", time: "Day 2 · 20:02",
      body: `<p><b>To:</b> neurosurgery, stroke attending, anesthesia, operating room, ICU fellow.</p>
<p>Mr. Park, neuro ICU bed 9. At 20:00 he opened his eyes only to a loud voice and told me he was at the restaurant. He follows commands with all four limbs. <b>GCS 13 (E3 V4 M6).</b> At seven it was 14.</p>
<p><b>The left eye stops halfway</b> when he looks to the left. At seven it went all the way. Pupils 3 mm on both sides, slow now. <b>BP 188/92, pulse 54</b>, RR 12, SpO₂ 95% on 2 L, T 37.1 °C, fingerstick 134.</p>
<p>His CT is booked for 20:15. It was moved up from 21:00 at seven, because he needed a louder voice. The femoral line is open. Head at 30 degrees, nothing by mouth since this morning, last aspirin 81 mg yesterday at nine. Mrs. Park is in the waiting room, Hana answers her phone.</p>
<p>That is three lines of the card. I am at the bedside. Please come.</p>` },

    { id: "n-hour60", phase: 5, after: "n5-consent", veil: "What the team did between 20:00 and 21:30. Say first what you would do in the next ten minutes.", title: "Event note, 20:00", author: "Neurocritical care fellow", time: "Day 2 · 21:15",
      body: `<p><b>19:00.</b> I examined him because he needed a louder voice: GCS 14, eye movements full, pupils brisk. CT moved up from 21:00 to 20:15.</p>
<p><b>20:00, hourly check (hour 60).</b> Opens his eyes to a loud voice only. Says he is at the restaurant. Follows commands with all four limbs. <b>GCS 13 (E3 V4 M6).</b> New: the <b>left eye stops halfway when he looks to the left</b>. Pupils 3 mm on both sides, now sluggish. BP 188/92, pulse 54, RR 12, SpO₂ 95% on 2 L. NIHSS 5 (alertness 2, questions 1, gaze 1, limb ataxia 1). Three triggers on the list at the same time.</p>
<p><b>20:02</b> One page to neurosurgery, the stroke attending, anesthesia and the operating room. <b>20:04</b> Mrs. Park, in the waiting room; Hana by phone.
<br><b>20:10 to 20:25</b> 23.4% saline 30 mL through the femoral central line, still running in the scanner. Head at 30 degrees except in the scanner, neck straight.
<br><b>20:18</b> CT head. <b>20:26</b> read by phone: the infarct has swollen to ${SIZE.d60}, about ${SIZE.v60}. No blood. The fourth ventricle is closed and pushed 3 mm to the right. Third ventricle 12 mm, temporal horns 10 mm on the right and 9 mm on the left. The left tonsil is down in the foramen magnum, to the lower edge of the scan. The cistern behind the midbrain is narrowed.
<br><b>20:28</b> BP 176/88, pulse 60. GCS and pupils unchanged.</p>
<p><b>What is happening.</b> The swollen cerebellum has closed the fourth ventricle, so spinal fluid backs up above it, and it is pressing on the brainstem. The sixth nerve palsy is a pressure sign; it does not need a second stroke to explain it. This is what we wrote the list for.</p>
<p><b>Consent, 20:30 to 20:42.</b> He cannot tell back what we explain and has no capacity now. Mrs. Park as health care agent, interpreter by telephone at her request, Hana on the second line. The neurosurgeon named the operation, the risks and what may be left. He read out what Mr. Park said this morning. Mrs. Park: “He told you this morning. Do it.” Signed 20:42.</p>
<p><b>Intubation, 20:50.</b> For the transport and an operation lying face down, with falling alertness. Anesthesia attending, respiratory therapist, ICU nurse and I. Oxygen by mask, head up. Fentanyl 50 mcg, etomidate 20 mg, rocuronium 80 mg IV. Video laryngoscope, first pass, 8.0 tube, 23 cm at the teeth, carbon dioxide on the monitor. Lowest BP 128/70 for two minutes, lowest SpO₂ 97%. Tube 4 cm above the carina on the chest film. Propofol 20 mcg/kg/min.
<br><b>21:10</b> Blood gas on FiO₂ 0.50: pH 7.41, pCO₂ 38, pO₂ 186. Sodium 144, osmolality 300. Carbon dioxide kept at 35 to 40; no hyperventilation unless a pupil widens.</p>
<p><b>Not given, on purpose:</b> steroids, mannitol on top of the saline, anything to lower the pressure, a lumbar puncture.</p>
<p>Leaves for the operating room at 21:30.</p>` },

    { id: "n-op", phase: 5, after: "n5-consent", title: "Operative note", author: "Neurosurgery attending", time: "Day 3 · 01:40",
      body: `<p><b>Diagnosis before and after:</b> space-occupying infarct of the left cerebellar hemisphere, tonsil and inferior vermis (PICA territory) with obstructive hydrocephalus and compression of the brainstem.</p>
<p><b>Operations.</b> 1. Right frontal external ventricular drain. 2. Midline suboccipital decompressive craniectomy with opening of the foramen magnum and removal of the posterior arch of C1. 3. Removal of infarcted left cerebellar tissue. 4. Expansion of the dura with a pericardial patch.</p>
<p><b>Times.</b> In the room 21:35. Drain 21:52. Incision 22:20. Dura open 23:35. Skin closed 00:55. <b>Anesthesia:</b> general, by tube. Mean arterial pressure kept above 85 mmHg throughout because of the narrowed right vertebral artery. <b>Antibiotic:</b> cefazolin 2 g IV at 21:40. Safety pause done before each operation: patient, side, site, images on the screen, sterile water and blood available.</p>
<p><b>Findings.</b> Spinal fluid clear, 27 cm H₂O (20 mmHg) at opening. Dura of the posterior fossa tense and not pulsating. The left tonsil lay below the arch of C1 and was pale and soft. After the dead tissue was out, the medulla came into view, normal in color and pulsating. No blood clot. No sign of tumor.</p>
<p><b>Description.</b> Face up, head at 30 degrees. Small opening 11 cm behind the bridge of the nose and 3 cm to the right of the midline. Ventricle reached at 5.5 cm on the first pass. Three milliliters sent to the laboratory, catheter tunneled, stitched and <b>closed</b>, so that nothing drained from above while the space below was still tight.
<br>Turned face down in a pin holder, neck flexed two finger widths from the chest, chest and knees padded, eyes checked. Midline incision from the back of the head to C2. Muscles taken off the bone on both sides. Bone removed from below the transverse sinus to the foramen magnum, about 5 × 5 cm, and the arch of C1 over 2.5 cm. The dura was opened in a Y. The cerebellum came up through it at once. At 23:40 the ventricular drain was opened at 15 cm above the ear canal, and the bulge settled.
<br>Under the microscope the soft, bloodless part of the left lower hemisphere and tonsil was taken out with gentle suction until the edges bled and spinal fluid ran freely from the fourth ventricle. The branches on the brainstem were not touched. The dura was closed with a patch without tension and sealed; no leak when the lungs were held at 30 cm H₂O. The bone was not put back. Muscle, fascia and skin in layers.</p>
<p><b>Blood loss</b> 250 mL. <b>Fluids</b> 1,400 mL. <b>Urine</b> 620 mL. <b>Transfusion</b> none. <b>Specimen:</b> left cerebellum, to pathology. <b>Counts</b> correct twice. <b>Complications</b> none.</p>
<p><b>Condition.</b> To the ICU at 01:20, on the ventilator. Pupils 2 mm, equal, brisk.</p>
<p><b>Orders.</b> Systolic pressure 110 to 160 for 24 hours. Drain at 15 cm tonight, 10 cm from 06:00. CT at 06:00, sooner for any change. No antiplatelet and no heparin until we agree on it. Let him wake up in the morning. No pillow under the wound.</p>
<p>Spoke with Mrs. Park and Hana in the waiting room at 01:30.</p>` },

    { id: "n-day4", phase: 5, after: "n5-day4", title: "Neuro ICU progress note, day 4", author: "Neurocritical care attending", time: "Day 4 · 13:00",
      body: `<p><b>Second day after surgery.</b> Moved all four limbs on command yesterday at 10:00. Breathing trial passed this morning, cuff leak present, strong cough. <b>Extubated 10:20</b>, 2 L by nasal prongs. His first words were about who made the soup.</p>
<p><b>Examination, 12:00.</b> T 37.2 °C, HR 82, BP 146/78, RR 18, SpO₂ 96%. GCS 14 (E4 V4 M6): thinks it is Monday. Left eye now turns out to about three quarters. Pupils 3 to 2 mm, brisk. Nystagmus to both sides, finer. Voice hoarse. Strength 5/5. Left arm and left leg miss the target. Wound dry, soft swelling under it the size of a plum, no leak.</p>
<p><b>CT, Day 3 06:00.</b> Bone and infarcted tissue removed. Fourth ventricle open again. Third ventricle 7 mm (12 mm before). Drain tip in the right frontal horn. No blood collection.</p>
<ul><li><b>Swelling and spinal fluid.</b> Drain at 10 cm, 188 mL in 24 hours, pressure 8 to 13 mmHg, fluid clear, culture without growth. Raise to 15 cm on Day 6, clamp on Day 7, CT, then out if he stays well.</li>
<li><b>Sodium</b> 148 mmol/L. 3% saline at 20 mL/h, stops at 18:00. Let it come down slowly, no more than 4 mmol/L a day, so that the swelling does not come back.</li>
<li><b>Swallowing.</b> Speech therapy 12:30: coughs on 90 mL of water, wet voice after it. Feeding tube through the nose, tested again in 48 hours. The operation, the tube and the lower medulla next door are all possible reasons.</li>
<li><b>Blood pressure.</b> No drip since yesterday 07:00. Goal 110 to 160 today, amlodipine 5 mg from Day 6. No dips: the right vertebral artery has to do the work of two.</li>
<li><b>Antiplatelet.</b> Aspirin 81 mg from tomorrow by tube, about 56 hours after closure, agreed with neurosurgery, drain still in. No clopidogrel: fresh craniectomy, and the trials of two drugs were in minor stroke in the first days.</li>
<li><b>Clots in the legs.</b> Heparin 5,000 units under the skin every 8 hours since 08:00, sleeves on.</li>
<li><b>Comfort and sleep.</b> Acetaminophen on schedule. Lights off at ten, checks every two hours tonight. Nothing that sedates.</li>
<li><b>Getting up.</b> Edge of the bed with physical therapy this afternoon, neck collar not needed.</li></ul>
<p><b>Family.</b> Mrs. Park here since seven. She was told that he will be slow and clumsy for weeks, and that this is expected.</p>` },

    { id: "n-dc", phase: 5, after: "n5-day12", title: "Discharge summary", author: "Neurology (stroke)", time: "Day 12 · 10:30",
      body: `<p><b>Admitted</b> Day 0 through the ED. <b>Discharged</b> Day 12 to inpatient rehabilitation. <b>Neuro ICU</b> Day 2 to Day 9.</p>
<p><b>Main diagnosis.</b> Left cerebellar infarct, PICA territory, from atherosclerotic occlusion of the left vertebral artery (V4), with malignant swelling and obstructive hydrocephalus. <b>Also:</b> 50% narrowing of the right vertebral artery (V4), hypertension, high cholesterol, prediabetes.</p>
<p><b>Procedures.</b> Day 2: external ventricular drain, suboccipital decompressive craniectomy with removal of infarcted tissue and duraplasty. Intubation Day 2 to Day 4. Femoral central line and radial arterial line Day 2 to Day 6.</p>
<p><b>Hospital course</b></p>
<ul><li><b>Day 0.</b> Sudden continuous vertigo, vomiting, falls to the left. First called vestibular neuritis. Normal head impulse test, direction-changing nystagmus, skew and grade 3 truncal ataxia with NIHSS 0 led to admission. CT normal at hour 10, MRI with diffusion normal at hour 11, CT angiogram with left V4 occlusion. No thrombolysis (hour 12, past the guideline’s window, 0 points on the stroke scale, an operation possible), no thrombectomy (basilar artery open). Aspirin 325 mg, then 81 mg.</li>
<li><b>Day 1.</b> New ataxia of the left leg, otherwise stable. Echocardiogram normal, no shunt.</li>
<li><b>Day 2.</b> 06:00 sleepier, GCS 14. MRI: infarct of about ${SIZE.v47}, fourth ventricle narrowed. ICU with written triggers. 20:00 GCS 13, left sixth nerve palsy, sluggish pupils. CT: swelling to about ${SIZE.v60}, fourth ventricle closed, hydrocephalus. Hypertonic saline, then surgery.</li>
<li><b>Day 3 to 9.</b> Extubated Day 4. Aspirin 81 mg from Day 5. Feeding tube Day 4 to 6. Drain clamped Day 7, removed Day 8 after a stable CT. Pathology: infarcted cerebellum, no tumor, no inflammation of vessels.</li>
<li><b>Rhythm.</b> Continuous telemetry for twelve days without atrial fibrillation.</li></ul>
<p><b>At discharge.</b> T 36.7 °C, HR 74, BP 132/78. GCS 15. Eye movements full, a few beats of nystagmus at far left gaze. Sits alone, stands with one helper, walks 20 m with a walker and one helper. Left arm and leg mildly clumsy. Swallows normally. NIHSS 2, SARA 13.5 of 40, modified Rankin 4. Wound dry, staples out on Day 14.</p>
<p><b>Medicines</b></p>
<ul><li><b>New:</b> aspirin 81 mg every morning; atorvastatin 80 mg every night; acetaminophen 650 mg every six hours if needed; polyethylene glycol 17 g daily while less active.</li>
<li><b>Continue:</b> amlodipine 10 mg daily.</li>
<li><b>Stopped:</b> rosuvastatin (replaced). <b>Do not give:</b> meclizine or benzodiazepines for the remaining dizziness; they sedate and slow his recovery.</li></ul>
<p><b>Why one antiplatelet and no stent.</b> Ten days after this operation, bleeding would cost more than a second drug can gain. For narrowed arteries inside the skull, medicines did as well as stents in the trials, or better. To be looked at again in clinic.</p>
<p><b>Given to him, Mrs. Park and Hana, in writing and told back by them</b></p>
<ul><li>Call 911 for sudden dizziness, double vision, trouble speaking or swallowing, weakness, numbness, or a new severe headache. Also if it goes away again after ten minutes.</li>
<li>Call neurosurgery the same day for fever, a wet or swelling wound, a stiff neck, or headache with sleepiness.</li>
<li>No lifting over 5 kg, no driving, no ladders, no knives without someone beside him until the clinic visit. Sleep on the side, no pressure on the wound: there is no bone under it, and it will stay that way.</li>
<li>Blood pressure at home every day, goal below 130/80 from now on. LDL goal below 70 mg/dL. No tobacco. Alcohol: none until the clinic visit.</li>
<li>If the calves hurt on the new statin, call before stopping it.</li></ul>
<p><b>Follow-up.</b> Neurosurgery at two weeks after discharge. Stroke clinic Day 44 and Day 90. CT angiogram before Day 90. Lipids, liver tests and HbA1c at six weeks. His own doctor has this letter and was phoned today, also about the call of eleven days before admission.</p>
<p><b>Nothing pending.</b> Full code. Health care agent: Mrs. Park.</p>` },

    { id: "n-clinic", phase: 5, after: "n5-day90", title: "Stroke clinic, day 90", author: "Neurology attending", time: "Day 90 · 10:20",
      body: `<p><b>Since the last visit.</b> Home from rehabilitation on Day 30, cane until about Day 60, none since. Walks to work, eight minutes, twenty in the beginning. In the kitchen from seven to eleven. “I do the soup until eleven. Luis carries the cabbage.” Dizzy only when he turns fast or in the dark cooler. Tired after two in the afternoon. No new spells. Mrs. Park counts the tablets; he lets her. Mood good, two screening questions for depression negative.</p>
<p><b>Examination.</b> BP 126/76, pulse 70 and regular, weight 75 kg. Alert, speech clear. Eye movements full, two or three beats of nystagmus at far left gaze, no skew. Head impulse normal. Finger to nose exact, left heel wavers slightly. Stands with feet together, sways with eyes closed. Walks alone, slightly wide, turns in four steps. Heel to toe: three steps, then a hand on the wall. <b>SARA 3.5 of 40</b> (gait 2, stance 1, heel to shin 0.5); it was 13.5 on Day 12 and 7 on Day 44. <b>NIHSS 1</b>, for the left heel: one point more than on the evening when he could not sit. <b>Modified Rankin 2:</b> looks after himself, has not taken back all he did before.</p>
<p><b>Results.</b> CT angiogram Day 88: left vertebral artery still blocked at the same place, right one still narrowed by about half, basilar open. LDL 58 mg/dL, HbA1c 5.8%, creatinine 0.96 mg/dL, liver tests normal, CK 151 U/L. Calves quiet. Home blood pressures 118 to 134 systolic.</p>
<p><b>Assessment.</b> Very good recovery after a left PICA infarct with swelling and surgery. It could have gone otherwise at several points, and he knows it. The right vertebral artery now carries the back of his brain, so what we do next is about protecting that one.</p>
<ul><li><b>Aspirin 81 mg</b> for life. No second drug: no event in three months, and the first weeks, when it helps most, went by with an open wound.</li>
<li><b>Atorvastatin 80 mg</b>, LDL at goal, below 70. <b>Amlodipine 10 mg</b>, goal below 130/80. No stent. CT angiogram again in a year, sooner for symptoms.</li>
<li><b>Balance therapy</b> twice a week for eight more weeks, then on his own. Head turns, eyes closed, uneven ground.</li>
<li><b>Work.</b> May go up to six hours. No crates, no ladder. Non-slip mats and a second light in the cooler.</li>
<li><b>Driving.</b> On-road test booked. Not before he has passed it.</li>
<li><b>Any new spell,</b> even ten minutes: 911, not the phone line. He repeated it, and so did Mrs. Park.</li></ul>
<p><b>Next visit</b> in six months. Letter to his doctor and to neurosurgery. The ED attending asked how he is doing; with his permission, I will tell them.</p>` }
  ],

  /* ---------------------------------------------------------------- medication record */
  mar: [
    { phase: 1, med: "Dimenhydrinate 50 mg PO, his wife’s", given: "Day 0 09:30, at work", note: "Vomited within minutes. Counts as not taken." },
    { phase: 1, med: "Ondansetron 4 mg ODT (dissolving tablet)", given: "Day 0 15:35", note: "Triage protocol. Vomiting stopped." },
    { phase: 1, med: "Ondansetron 4 mg IV", given: "Day 0 17:20", note: "QTc 432 ms at 15:24. No effect on the spinning." },
    { phase: 1, med: "Meclizine 25 mg PO", given: "Day 0 17:20", note: "Made him sleepy. No effect on the spinning. Ordered every 8 hours as needed." },
    { phase: 1, med: "Sodium chloride 0.9% 1,000 mL IV", given: "From Day 0 17:20, over two hours", note: "After six bouts of vomiting." },
    { phase: 1, med: "Diazepam 5 mg IV, once", given: "Not given", note: "Ordered Day 0 18:15 to help him walk." },
    { phase: 3, med: "Meclizine and diazepam orders", given: "Cancelled Day 0 20:25", note: "Neurology asked to hold them at 18:40. The diazepam was never given." },
    { phase: 3, med: "Iodinated contrast 75 mL IV", given: "Day 0 19:40", note: "CT angiogram. Creatinine 0.98 mg/dL, no reaction." },
    { phase: 3, med: "Aspirin 325 mg PO", given: "Day 0 20:20, once", note: "After the CT excluded bleeding and he passed the swallow screen (20:10)." },
    { phase: 3, med: "Atorvastatin 80 mg PO at night", given: "Day 0 22:30", note: "Replaces rosuvastatin." },
    { phase: 3, med: "Sodium chloride 0.9% 75 mL/h IV", given: "Since Day 0 22:30", note: "No hypotonic fluid at any time." },
    { phase: 3, med: "Ondansetron 4 mg IV every 6 h as needed", given: "Day 1 04:15", note: "QTc 438 ms on Day 1." },
    { phase: 3, med: "Aspirin 81 mg PO daily", given: "From Day 1 09:00", note: "In place of 325 mg." },
    { phase: 3, med: "Amlodipine 10 mg PO daily (home medicine)", given: "On hold since Day 0", note: "Blood pressure left alone below 220/120." },
    { phase: 4, med: "Aspirin 81 mg PO", given: "Day 1 09:00", note: "The last dose so far." },
    { phase: 4, med: "Atorvastatin 80 mg PO", given: "Day 1 21:00", note: "" },
    { phase: 4, med: "Acetaminophen 650 mg PO as needed", given: "Day 1 20:00 · Day 2 02:00", note: "Headache 4 and 5 out of 10." },
    { phase: 4, med: "Ondansetron 4 mg IV as needed", given: "Day 2 00:20 · Day 2 06:10", note: "" },
    { phase: 5, med: "Aspirin and atorvastatin", given: "On hold since Day 2 08:15", note: "Nothing by mouth. An operation is possible." },
    { phase: 5, after: "n5-consent", med: "Sodium chloride 23.4% 30 mL IV", given: "Day 2 20:10 to 20:25", note: "Femoral central line only. Sodium 139 to 144 mmol/L in 45 minutes. Blood pressure watched: it can drop." },
    { phase: 5, after: "n5-consent", med: "Fentanyl 50 mcg, etomidate 20 mg, rocuronium 80 mg IV", given: "Day 2 20:48 to 20:50", note: "Intubation, one attempt. Lowest pressure 128/70." },
    { phase: 5, after: "n5-consent", med: "Propofol 10 to 40 mcg/kg/min IV", given: "From Day 2 20:55", note: "Off every morning for the examination. Ended Day 4 07:30." },
    { phase: 5, after: "n5-consent", med: "Sodium chloride 3% 20 to 40 mL/h IV", given: "From Day 2 21:15", note: "Central line. Target sodium 145 to 150 mmol/L, checked every 6 hours. Ended Day 4 18:00." },
    { phase: 5, after: "n5-consent", med: "Cefazolin 2 g IV", given: "Day 2 21:40, once", note: "Twelve minutes before the drain, forty before the incision." },
    { phase: 5, after: "n5-consent", med: "Anesthetic drugs in the operating room", given: "Day 2 21:35 to Day 3 01:10", note: "Propofol, remifentanil, rocuronium; phenylephrine to keep the mean pressure above 85 mmHg. See the anesthesia record." },
    { phase: 5, after: "n5-consent", med: "Nicardipine 5 to 7.5 mg/h IV", given: "Day 3 01:40 to 07:00", note: "Systolic goal 110 to 160 in the first 24 hours after surgery." },
    { phase: 5, after: "n5-consent", med: "Acetaminophen 1,000 mg IV every 6 h", given: "Day 3 02:00, 08:00, 14:00, 20:00", note: "Then 650 mg every 6 hours by tube or mouth until Day 9." },
    { phase: 5, after: "n5-consent", med: "Fentanyl 25 mcg IV as needed", given: "Day 3 03:10, 05:20 · Day 4 02:45", note: "While intubated only." },
    { phase: 5, after: "n5-consent", med: "Famotidine 20 mg IV every 12 h", given: "Day 3 02:00 to Day 6 08:00", note: "Stomach protection while intubated and fed by tube." },
    { phase: 5, after: "n5-day4", med: "Heparin 5,000 units SC every 8 h", given: "From Day 4 08:00", note: "First dose 31 hours after closure, agreed with neurosurgery. Paused for the drain removal on Day 8." },
    { phase: 5, after: "n5-day4", med: "Atorvastatin 80 mg", given: "From Day 4 21:00, by tube until Day 6", note: "" },
    { phase: 5, after: "n5-day4", med: "Polyethylene glycol 17 g daily", given: "From Day 4", note: "So that he does not strain." },
    { phase: 5, after: "n5-day12", med: "Sodium chloride 0.9% 50 mL/h IV", given: "Day 4 18:00 to Day 6 06:00", note: "After the 3% saline." },
    { phase: 5, after: "n5-day12", med: "Aspirin 81 mg daily", given: "From Day 5 09:00, by tube until Day 6", note: "Fifty-six hours after closure. Alone, for good." },
    { phase: 5, after: "n5-day12", med: "Amlodipine 5 mg, then 10 mg daily", given: "Day 6 to 8, from Day 9", note: "Back on the home dose at discharge." },
    { phase: 5, after: "n5-day12", med: "Discharge list", given: "Day 12", note: "Aspirin 81 mg, atorvastatin 80 mg, amlodipine 10 mg, polyethylene glycol 17 g; acetaminophen 650 mg if needed. No meclizine." }
  ],

  /* ---------------------------------------------------------------- timeline */
  timeline: [
    { phase: 1, after: "hx-adh", t: "Five months before", e: "Stops rosuvastatin because his calves ache. Tells nobody." },
    { phase: 1, after: "hx-spells", t: "Day −23, Sunday 20:30", e: "First spell: ten minutes of walking “like a drunk” while closing up. Gone after a rest." },
    { phase: 1, after: "hx-spells", t: "Day −12, Thursday 13:00", e: "Second spell: ten minutes, walks into the left door frame of the cooler." },
    { phase: 2, after: "p-cta", t: "Day −11, 09:10", e: "Grace calls his doctor’s office about the spell of the day before. Advice: fluids, and come to the check-up on Day 6." },
    { phase: 1, t: "Day 0 · 08:00", e: "Vertigo within one or two seconds while carrying a crate. Falls to the left. Hour zero." },
    { phase: 1, after: "hx-head", t: "Day 0 · 12:00", e: "Dull ache at the back of the head begins." },
    { phase: 1, t: "Day 0 · 13:50", e: "Grace finds him on the office floor, after hours of vomiting. He cannot stand." },
    { phase: 1, t: "Day 0 · 15:10", e: "ED arrival by car. Triage 15:18, ESI 3, “inner ear?” A hundred minutes in the waiting area." },
    { phase: 1, t: "Day 0 · 17:05", e: "Bed ED 11. Ondansetron, meclizine, fluids. Dix-Hallpike called positive, head impulse called reassuring." },
    { phase: 1, t: "Day 0 · 18:00", e: "CT head, hour 10: normal." },
    { phase: 1, t: "Day 0 · 18:15", e: "Walking test before discharge: falls to the left while sitting." },
    { phase: 1, t: "Day 0 · 18:20", e: "Neurology paged: vestibular neuritis, OK to go?" },
    { phase: 2, t: "Day 0 · 18:35", e: "Neurology at the bedside. Normal head impulse, direction-changing nystagmus, skew, cannot sit. The answer is no." },
    { phase: 3, t: "Day 0 · 19:05", e: "MRI with diffusion, hour 11, read 19:28: normal." },
    { phase: 3, t: "Day 0 · 19:30", e: "Talk with Daniel, Grace and Hana: why he stays although the tests are normal." },
    { phase: 3, t: "Day 0 · 19:40", e: "CT angiogram, read 20:05: left vertebral artery blocked inside the skull, right one half closed, basilar artery open." },
    { phase: 3, t: "Day 0 · 20:20", e: "Aspirin 325 mg. Meclizine and diazepam cancelled." },
    { phase: 3, t: "Day 0 · 22:05", e: "Stroke unit, bed 4. Checks every two hours." },
    { phase: 4, t: "Day 1 · 08:40", e: "Hour 25. Left heel misses the shin: NIHSS 1. Echocardiogram, physical and speech therapy." },
    { phase: 4, t: "Day 2 · 00:15", e: "Hour 40. Vomits, headache 5/10, examination unchanged. Checks every hour." },
    { phase: 4, t: "Day 2 · 06:05", e: "Hour 46. GCS 14, headache 7/10, vomits again. The nurse calls." },
    { phase: 5, t: "Day 2 · 06:15", e: "Neurosurgery, stroke attending and ICU called before the scan." },
    { phase: 5, t: "Day 2 · 06:45", e: `MRI: left cerebellar infarct, about ${SIZE.v47}. Fourth ventricle narrowed, open.` },
    { phase: 5, t: "Day 2 · 07:35", e: "He tells the neurosurgeon what matters to him." },
    { phase: 5, t: "Day 2 · 08:15", e: "Neuro ICU. Hourly checks, central line, four written triggers for surgery." },
    { phase: 5, t: "Day 2 · 14:00", e: "Family meeting. Health care agent named." },
    { phase: 5, t: "Day 2 · 20:00", e: "Hour 60. GCS 13, left sixth nerve palsy, slow pupils, pressure up, pulse down." },
    { phase: 5, after: "n5-consent", t: "Day 2 · 20:10", e: `Hypertonic saline. CT 20:18: swelling to about ${SIZE.v60}, fourth ventricle closed, hydrocephalus.` },
    { phase: 5, after: "n5-consent", t: "Day 2 · 20:42", e: "Mrs. Park signs." },
    { phase: 5, after: "n5-consent", t: "Day 2 · 21:35", e: "Operating room: ventricular drain, then decompression and removal of the infarct." },
    { phase: 5, after: "n5-consent", t: "Day 3 · 06:00", e: "CT: fourth ventricle open again. Follows commands at 10:00." },
    { phase: 5, after: "n5-day4", t: "Day 4 · 10:20", e: "Extubated." },
    { phase: 5, after: "n5-day12", t: "Day 5 to Day 9", e: "Aspirin back on Day 5, eats from Day 6, drain out Day 8, leaves the ICU Day 9." },
    { phase: 5, after: "n5-day12", t: "Day 12", e: "Inpatient rehabilitation. Modified Rankin 4." },
    { phase: 5, after: "n5-day90", t: "Day 30 and Day 44", e: "Home. Clinic: walks with a cane, modified Rankin 3." },
    { phase: 5, after: "n5-day90", t: "Day 90", e: "Clinic: walks alone, slightly wide, modified Rankin 2. Mornings in the kitchen, no crates." }
  ]
});
})();
