/* Notes, medication record and timeline of the case "thunder". Facts: dossiers/thunder.facts.md. Phases 1 and 2 never name the diagnosis.
   A row that is known when a phase opens carries that phase; a row that tells how it went carries the next one. Inside phase 3 (day 2 14:30 to day 3)
   "after" lets a row wait for its step of the path. The ICU notes of day 4, 7 and 9 belong to the phase after the day they describe. */
CASEPACK({ id: "thunder",

notes: [
  /* ================= phase 1 */
  { id: "n-line", phase: 1, title: "Outside records: nurse advice line and clinic", author: "Advice line registered nurse; clinic printout", time: "Day 1 · 16:10",
    body: `<p><b>Nurse advice line, telephone record.</b> Caller: Anand Raman, husband. Patient: Priya Raman, 46 F. Length of call: 11 minutes.</p>
<p><b>Reason for call:</b> “My wife has had a terrible headache since yesterday evening.”</p>
<p><b>Told by the caller:</b> Started suddenly at work, about 19:00 on Tuesday, while she was lifting a box. “It came out of nowhere.” She turned gray, her knees gave way, and she vomited twice. In bed since then with the curtains drawn. Took ibuprofen 400 mg three times and two headache caplets at lunchtime. Drinks sips of water. No fever by thermometer. Talks normally, walks to the bathroom. Has had migraines since her twenties.</p>
<p><b>Protocol used:</b> Migraine, adult, known diagnosis.</p>
<ul><li>Fever or rash: no</li><li>Weakness, confusion, trouble speaking: no</li><li>Head injury: no</li><li>Pregnant: no</li><li>Same as earlier migraines: “she says it is worse”</li></ul>
<p><b>Advice given:</b> Home care. Dark room, fluids, ibuprofen 400 mg every 6 to 8 hours with food. Go to the emergency department if no better by morning, or at once for new weakness, confusion, fever or a seizure. Caller repeats the advice back. Call closed 16:21.</p>
<p><b>Primary care clinic, printout of the last two visits</b> (requested by the emergency department, arrived Day 2 · 11:05).</p>
<ul><li><b>July, annual visit:</b> BP 148/92 mm Hg, repeat 146/90. Weight 64 kg. Eyes: lids symmetric, pupils equal. Migraine about once a year. Smokes 10 cigarettes a day.</li>
<li><b>November, blood pressure check:</b> BP 144/90 mm Hg. HbA1c 5.4%, LDL cholesterol 118 mg/dL. Patches offered, declined. “Likely white coat. Less salt, stop smoking, recheck in 3 months.” No later visit.</li>
<li><b>Medicines:</b> vitamin B12, vitamin D. <b>Allergies:</b> none.</li></ul>` },

  { id: "n-triage", phase: 1, title: "ED triage note", author: "Triage nurse", time: "Day 2 · 09:46",
    body: `<p><b>Chief complaint:</b> “I get migraines, but this one won’t quit. It’s been two days.”</p>
<p>46 F, walked in on her husband’s arm, sunglasses on. Headache since Tuesday evening, 8 out of 10, all over. Vomited twice on Tuesday, nauseated since, keeps down water. Light hurts. Known migraine. No fever, no fall, no head injury. No weakness or numbness. Speech clear, full sentences.</p>
<p><b>Vital signs, 09:40:</b> T 37.3 °C, HR 92, BP 156/94, RR 16, SpO₂ 98% on room air.</p>
<p><b>Neuro screen:</b> GCS 15. Face equal, grips equal, speech normal. Pupils not seen: eyes kept closed, light hurts.</p>
<p><b>Taken at home:</b> ibuprofen, last dose 06:30 today; “a headache tablet” yesterday. No blood thinners. <b>Allergies:</b> none. <b>Smoker:</b> yes. <b>Last period:</b> ended Sunday.</p>
<p><b>Triage level:</b> ESI 3. Room 7, lamp off, vomit bag, call bell. Blood drawn 09:55, urine hCG negative 09:58.</p>` },

  { id: "n-ed", phase: 1, title: "Emergency medicine note", author: "Emergency medicine attending", time: "Day 2 · 11:34",
    body: `<p><b>Chief complaint:</b> Migraine, two days.</p>
<p><b>History of present illness:</b> 46-year-old woman with a long history of migraine. Headache since Tuesday evening, began at work. Severe, all over the head, with nausea, two episodes of vomiting on Tuesday and marked light sensitivity. In bed in a dark room all day yesterday. Worse than her usual migraines. Little relief from ibuprofen and an over-the-counter headache tablet. No fever, head injury, weakness, numbness or trouble speaking. Lies with her eyes closed and answers briefly; speed of onset not clear to me.</p>
<p><b>Past history:</b> migraine without aura; blood pressure borderline at the clinic. <b>Medicines:</b> vitamins. No blood thinners. <b>Allergies:</b> none. <b>Social:</b> accountant, married, two children, smokes. <b>Family:</b> migraine in a sister.</p>
<p><b>Vital signs, 09:40:</b> T 37.3 °C, HR 92, BP 156/94, RR 16, SpO₂ 98% on room air.</p>
<p><b>Examination, 10:05, lights off for comfort:</b> Uncomfortable, not toxic. <b>Eyes:</b> PERRL, EOMI. <b>Neck:</b> supple, turns freely to both sides. <b>Lungs</b> clear. <b>Heart</b> regular, no murmur. <b>Abdomen</b> soft. <b>Skin:</b> no rash. <b>Neuro:</b> alert, oriented to person, place, time and situation. Cranial nerves II to XII grossly intact. Strength 5/5 in all limbs. Sensation intact. Finger to nose normal. Walked in without help.</p>
<p><b>Results:</b> CBC, BMP and INR normal (sodium 137 mmol/L, creatinine 0.72 mg/dL, hematocrit 39.0%). Urine hCG negative. CT head without contrast at 10:50, read by neuroradiology at 11:12: no acute intracranial abnormality.</p>
<p><b>Course:</b> At 10:20 metoclopramide 10 mg IV, diphenhydramine 25 mg IV, acetaminophen 1 g IV and 0.9% saline 1 L. Ketorolac held because she took ibuprofen at 06:30. At 11:20 pain down from 8 to 4 out of 10, nausea gone, lights tolerable. Talking about work and asking to leave.</p>
<p><b>Medical decision making:</b> Known migraine with light sensitivity, nausea and vomiting, longer and stronger than usual, with a clear response to standard treatment. Bleed considered: the CT is clean, on a modern scanner, with a neuroradiology read. Meningitis unlikely: no fever, normal white count, neck supple. No focal deficit. Pressure is probably pain; the clinic can recheck it.</p>
<p><b>Impression:</b> Severe migraine attack, improving.</p>
<p><b>Plan:</b> Prescription written for sumatriptan 100 mg by mouth at onset of headache, may repeat once after 2 hours. Paging neurology now to agree on discharge and arrange clinic. Return precautions explained to patient and husband. He will drive.</p>` },

  /* ================= phase 2 */
  { id: "n-first", phase: 2, veil: true, title: "Neurology, first contact", author: "Neurology consult resident with attending", time: "Day 2 · 12:04",
    body: `<p>Called back at 11:38, at the bedside at 11:45. The full consultation will follow. This is so that everyone works from the same plan.</p>
<p><b>Please do not discharge her yet.</b> Three things do not fit a migraine attack:</p>
<ul><li><b>Onset.</b> At its worst in under a minute, while she lifted a box at work, Tuesday 18:50. A colleague saw her knees give way.</li>
<li><b>Neck.</b> Turns freely, but resists the last third of flexion. The chin stops three finger-breadths from the chest.</li>
<li><b>Right eye.</b> The upper lid is 1.5 mm low. In room light the pupils are 5.0 mm on the right and 3.0 mm on the left, the right one slow, and the difference grows in bright light. The right eye stops short turning in and up. In the dark the difference is only 1 mm, which is why nobody saw it at 10:05. It is not on her badge photo, and her husband dates it to yesterday morning.</li></ul>
<p><b>What this means:</b> something is pressing on the right third nerve, and it is new. Relief after metoclopramide does not argue against that, and a normal CT 40 hours after onset does not settle it.</p>
<p><b>Now:</b></p>
<ul><li><b>CT angiography of the head and neck,</b> next slot, with a nurse and a monitor. Ordered 11:58; the scanner expects her at 12:10.</li>
<li>Bed, head up 30 degrees, lights low, nothing by mouth.</li>
<li>Alertness, both pupils in millimeters, and arm drift every 15 minutes. Call for any change.</li>
<li>Blood pressure: treat pain first. Call if systolic stays above 160 mm Hg.</li>
<li>No sumatriptan and no ergot; the prescription is canceled. No ketorolac, aspirin or heparin. No dilating eye drops.</li>
<li>No lumbar puncture for now. The picture of the arteries comes first, because it can show what is pressing on the nerve. If it is normal, the lumbar puncture is next.</li></ul>
<p>Discussed at 11:59 with the emergency attending, who had wondered about the onset as well and agrees with the plan. Mrs. Raman would like to go home. I told her that a normal CT on the second day misses about one bleed in seven, and that her eyelid makes it matter. She said, “That is a number,” and gave me thirty minutes.</p>` },

  /* ================= phase 3 */
  { id: "n-neuro", phase: 3, after: "p-family", veil: true, title: "Neurology consultation", author: "Neurology consult resident with attending", time: "Day 2 · 13:20",
    body: `<p><b>Question from Emergency Medicine, 11:35:</b> can she go home with sumatriptan and clinic follow-up? <b>Short answer:</b> no. CT angiography at 12:14 shows a 7 mm aneurysm on her right third nerve. We treat it as ruptured, and she is going to the neuro ICU.</p>
<p><b>History</b> (patient, husband, colleague by phone). 46-year-old right-handed accountant. On Tuesday at 18:50 she lifted a box of files and felt a blow to the back of the head, at its worst in under a minute. Her knees gave way for about five seconds, eyes open. She vomited twice in the first hour. The pain never left: 10 out of 10 on Tuesday, 8 yesterday and this morning, 4 after metoclopramide. Since yesterday there is pain behind the right eye, the right lid droops, and she sees two clocks when she looks up and to the left. No neck pain, fever, seizure or earlier sudden headache. No decongestant, antidepressant, cannabis or triptan.</p>
<p><b>Background.</b> Migraine without aura since 23, now one attack a year, each building over an hour or two. Ten cigarettes a day for 18 years. BP 148/92 and 144/90 mm Hg at the clinic, untreated. Took ibuprofen 400 mg four times and, yesterday at 12:30, two caplets containing 250 mg of aspirin each. Her mother died at 52 of “a brain bleed”; no records yet.</p>
<p><b>Examination, 11:45.</b> BP 154/92, HR 88, T 37.3 °C. GCS 15, oriented, correct but slow. Neck resists the last third of flexion; rotation free; Kernig and Brudzinski negative. Right upper lid 1.5 mm low. Pupils, right and left: 6.0 and 5.0 mm in the dark, 5.0 and 3.0 in room light, 4.5 and 2.0 in bright light; the right is slow to direct, consensual and near. No afferent defect. Right eye: adduction −1, elevation −1, depression −0.5, abduction full, inward roll on downgaze present. Discs sharp, fields full, forehead sensation and corneal reflexes normal. Face, bulbar function, power, drift, reflexes, plantars, sensation and coordination normal. NIHSS 1 (gaze).</p>
<p><b>Results.</b> CBC, BMP, INR normal; sodium 137 mmol/L. CT head at hour 40 normal, also on second look. <b>CT angiography:</b> 7 mm aneurysm where the right posterior communicating artery leaves the internal carotid, neck 4 mm, bleb 1.5 mm, pointing back, outward and down. No second aneurysm, dissection or narrowing; venous sinuses fill. ECG: T waves inverted V2 to V4, QTc 486 ms. Troponin pending.</p>
<p><b>Localization.</b> A low lid, a large slow pupil, and an eye weak in turning in, up and down belong to one nerve, the right third. The difference between the pupils grows in bright light, so the large one is abnormal and the fault is in closing it. The fourth and sixth nerves and the forehead are spared, against a lesion in the cavernous sinus or orbit. No weakness, tremor or upgoing toe on the left, and a normal left lid, against the midbrain. That leaves the open stretch between brainstem and cavernous sinus, where the nerve passes the posterior communicating artery. The pupil fibers run on the surface of the nerve, so pressure from outside reaches them early. Add a headache at full force in a minute and a neck that resists flexion, and there is blood on the meninges until proven otherwise.</p>
<p><b>Differential</b></p>
<ul><li><b>Ruptured posterior communicating aneurysm:</b> one lesion explains onset, neck, nerve and ECG. A normal CT at 40 hours does not exclude it.</li>
<li><b>The same aneurysm, swollen but not ruptured:</b> possible. Same plan, same day.</li>
<li><b>Pituitary apoplexy:</b> fields and acuity full, sella normal on CT.</li>
<li><b>Carotid dissection:</b> the pupil would be small. Not seen on CT angiography.</li>
<li><b>Reversible cerebral vasoconstriction:</b> usually several thunderclaps over days, often with a trigger drug. She has had one headache and takes no such drug.</li>
<li><b>Venous sinus thrombosis, meningitis:</b> discs flat and sinuses filled; no fever, normal white count.</li>
<li><b>Microvascular third nerve palsy:</b> no diabetes, and 2 mm of difference would be unusual.</li>
<li><b>Migraine:</b> real in her past, the wrong name for this headache.</li></ul>
<p><b>Grade:</b> Hunt and Hess 2, WFNS 1. Day 2 after the bleed.</p>
<p><b>Recommendations</b></p>
<ol><li>Neuro ICU. Close the aneurysm today; neurosurgery and neurointervention paged 12:32.</li>
<li>No lumbar puncture: it would cost time and change nothing.</li>
<li>Nimodipine 60 mg by mouth every 4 hours through day 22. Never into a vein.</li>
<li>Head up 30 degrees, quiet room, acetaminophen, low-dose opioid, stool softener. Treat pressure only if systolic stays above 160; mean above 65.</li>
<li>Normal volume with 0.9% saline, sodium every 12 hours, no fluid restriction later.</li>
<li>No tranexamic acid, preventive seizure medicine, statin or dexamethasone.</li>
<li>Echocardiogram before anyone calls the ECG a heart attack. No heparin, no antiplatelet, no more QT-prolonging antiemetics.</li>
<li>Hourly checks with both pupils in millimeters. New drowsiness: CT for hydrocephalus. Days 4 to 14: daily Doppler, and CT angiography with perfusion for any new sign.</li>
<li>Find the record of the mother’s death. It decides whether brother and sister need a scan.</li></ol>
<p><b>Communication.</b> Told Mrs. Raman and her husband at 12:35, sitting down. She asked for the number. I said that a second bleed is most likely in the first day and still possible after it, that treatment has risks of its own, and that she will see both sets of numbers before she signs.</p>` },

  { id: "n-nicu", phase: 3, after: "p-coil", veil: true, title: "Neurosurgery and neuro ICU admission note", author: "Neurocritical care attending with neurosurgery", time: "Day 2 · 15:50",
    body: `<p><b>46 F, day 2 after the bleed (hour 45).</b> Thunderclap headache Tuesday 18:50. CT at hour 40 without blood. Partial right third nerve palsy with the pupil. CT angiography: 7 mm right posterior communicating artery aneurysm, neck 4 mm, bleb 1.5 mm. Hunt and Hess 2, WFNS 1. Arrived from the ED at 14:30 with nurse, monitor and husband.</p>
<p><b>On arrival:</b> T 37.4 °C, HR 88, BP 152/88, RR 16, SpO₂ 98% on room air. GCS 15. Right pupil 5.0 mm slow, left 3.0 mm brisk, unchanged since 11:46. No drift. Lungs clear. Headache 5 out of 10. Left radial arterial line at 14:55, agrees with the cuff.</p>
<p><b>The aneurysm.</b> Images reviewed with neurointervention at 13:10. It can be clipped or coiled, and both are defensible.</p>
<ul><li><b>For a clip:</b> more complete closure, fewer repeat treatments, direct relief of the nerve, and perhaps better recovery of the eye.</li>
<li><b>For coils:</b> no craniotomy; better independence at one year in the large trial of people suited to both; easier on a heart that is squeezing at 45%.</li>
<li><b>Anatomy:</b> neck 4 mm, dome to neck ratio 1.75, wide for coils alone. A balloon held across the neck while the coils go in avoids a stent, and with it two antiplatelet drugs in a patient who may need a drain this week.</li>
<li><b>Aspirin:</b> 500 mg yesterday in over-the-counter caplets. No platelet transfusion for an approach through the artery.</li></ul>
<p><b>Joint recommendation: balloon-assisted coiling this evening.</b> The angiography suite is busy with a stroke thrombectomy until 16:30. She is next, ahead of all planned cases. If she bleeds before that: airway, CT, operating room on standby. Risks, benefits, the option of a clip and the option of waiting explained by neurointervention at 15:40; consent signed by the patient, who has capacity and asked for the percentages in writing.</p>
<p><b>Plan by system</b></p>
<ul><li><b>Neuro:</b> checks every hour. Nimodipine 60 mg every 4 hours; first dose 14:50 as the oral solution, because capsule shells contain gelatin and she is vegetarian. No preventive seizure medicine. No antifibrinolytic. Acetaminophen 1 g every 6 hours, oxycodone 5 mg as needed.</li>
<li><b>Heart:</b> T-wave inversion V2 to V4, QTc 486 ms, troponin T 62 ng/L. Echo 15:10: ejection fraction 45%, middle of the ventricle weak, base and apex normal. Cardiology agrees that this is stress on the heart from the brain. Magnesium 2 g IV, potassium 40 mEq. Telemetry.</li>
<li><b>Pressure:</b> 152/88 needs no infusion. Nicardipine at the bedside if systolic stays above 160 before the aneurysm is closed. Mean above 65 at all times.</li>
<li><b>Fluids:</b> 0.9% saline 100 mL/h. Aim for normal volume. Sodium every 12 hours.</li>
<li><b>Lungs, gut, kidneys:</b> room air. Nothing by mouth except medicines. Senna and polyethylene glycol from tomorrow, so that she need not strain. Creatinine 0.72 mg/dL before 70 mL of contrast; repeat tomorrow.</li>
<li><b>Blood:</b> hemoglobin 13.1 g/dL, platelets 268, INR 1.0. Type O positive. Compression sleeves now; heparin under the skin once the aneurysm is closed and no further procedure is planned.</li>
<li><b>Nicotine:</b> patch from tomorrow morning.</li></ul>
<p><b>Expected trouble, and when:</b> second bleed until it is closed; hydrocephalus in the first days; low sodium in the first week or so; narrowing of the arteries from day 4 to day 14. Family told that a good first week is not the end of it.</p>
<p><b>Code status:</b> full. <b>Decision maker if she cannot speak:</b> her husband.</p>` },

  { id: "n-card", phase: 3, after: "p-trials", veil: true, title: "Cardiology consultation", author: "Cardiology fellow with attending", time: "Day 2 · 15:40, addendum 16:35",
    body: `<p><b>Question from the emergency department, 13:40:</b> deep T-wave inversion and a raised troponin. Is this an NSTEMI, and should heparin be started? <b>Answered by phone at 13:50:</b> no heparin, no aspirin. Seen in the neuro ICU at 15:05.</p>
<p><b>History:</b> No chest pain, breathlessness, palpitations or faint, today or before. Walks up three floors at work. Smokes 10 a day; blood pressure mildly raised; LDL 118 mg/dL; HbA1c 5.4%. No early coronary disease in the family.</p>
<p><b>Examination:</b> BP 150/86, HR 86 regular. Neck veins flat. No murmur, no gallop. Lungs clear. Warm hands and feet.</p>
<p><b>ECG, 12:42:</b> sinus rhythm 92/min, PR 148 ms, QRS 88 ms, QT 392 ms, QTc 486 ms. T waves deeply inverted in V2 to V4, up to 6 mm. No ST elevation, no Q waves. No earlier tracing.</p>
<p><b>High-sensitivity troponin T:</b> 62 ng/L at 12:45 (women up to 10 ng/L).</p>
<p><b>Echocardiogram, 15:10, at the bedside:</b> left ventricular ejection fraction 45%. The middle third of the ventricle moves weakly all the way around; base and apex move normally. This pattern crosses the territories of all three coronary arteries. Right ventricle normal. No clot, no significant valve disease, no effusion.</p>
<p><b>Assessment:</b> Neurogenic stunned myocardium, from the surge of adrenaline at the time of the hemorrhage. A blocked coronary artery is unlikely: no symptoms, a pattern that fits no single artery, and a small troponin for the size of the ECG change. In a patient with an open cerebral aneurysm, treating this as a heart attack could kill her.</p>
<p><b>Recommendations</b></p>
<ul><li>No heparin infusion, no antiplatelet loading, no coronary angiography.</li>
<li>Safe to go ahead with general anesthesia tonight, with an arterial line and a slow induction. Avoid pressure peaks.</li>
<li>Potassium 4.0 mmol/L or higher, magnesium 2.0 mg/dL or higher. No ondansetron, more metoclopramide or haloperidol while the QTc is above 480 ms.</li>
<li>No beta blocker for the tracing itself. If pressure needs treatment before the procedure, nicardipine.</li>
<li>Repeat the echocardiogram in about a week, and earlier if anyone plans to raise her blood pressure with a drug.</li></ul>
<p><b>Addendum, 16:35:</b> troponin T at 15:45 is 58 ng/L. Flat, not rising. No change to the plan.</p>` },

  { id: "n-family", phase: 3, after: "p-family", title: "Family meeting", author: "Neurology attending", time: "Day 2 · 16:00 to 16:25",
    body: `<p><b>Present:</b> Mrs. Raman, awake in bed; her husband Anand; Anika, 16, and Rohan, 13, who came with a neighbor at 15:50; the neuro ICU nurse; neurointervention for the last ten minutes. She asked that the children hear it from us and with her in the room.</p>
<p><b>What we said.</b> “On Tuesday a small weak spot on an artery at the base of your mother’s brain leaked. It is like a blister on a garden hose. The first scan today could not see the leak, because it was already two days old. The second scan showed the blister itself. It is leaning on the nerve that opens her right eye, and that is why the lid droops. Tonight a doctor will go up through the artery at her wrist, with her asleep, and fill the blister with fine metal thread so that blood can no longer get in.”</p>
<p><b>What we do not know.</b> “We do not know yet how the next two weeks will go. From about Saturday, and for ten days after that, the arteries near the leak can tighten. Some people notice nothing. Some get weak or confused, and then we have ways to open the arteries again. That is why she stays with us even if she feels well next week.”</p>
<p><b>Questions</b></p>
<ul><li><b>Rohan:</b> “Did it happen because she lifted the box?” Answer: the blister had been there for a long time. Lifting may have chosen the minute. Nobody did anything wrong.</li>
<li><b>Anika:</b> “Is she going to die?” Answer: people do die of this, and most of those are very ill when they arrive. Her mother is awake and doing sums, and that puts her in the group that does best. Tonight makes her safer. We will telephone when it is done, whatever the hour.</li>
<li><b>Mr. Raman:</b> “I gave her aspirin.” Answer: he could not have known, and it does not change tonight.</li>
<li><b>Mrs. Raman:</b> “And my returns?” Her husband will call Denise. She laughed, then held her head.</li></ul>
<p><b>Family history.</b> She told the children, for the first time, how her own mother died. Her brother Vikram in Chennai will look for the hospital papers. We explained that this matters for him and for her sister Divya. It does not call for a scan of Anika or Rohan.</p>
<p><b>Agreed:</b> full treatment. Mr. Raman decides if she cannot. The children go home with the neighbor and may visit tomorrow after school. Call after the procedure to Mr. Raman (made at 19:05). Social work offered; family accepted for next week.</p>` },

  { id: "n-coil", phase: 3, after: "p-weeks", veil: "What would you want to know from the people who closed it? Write it down, then open the note.", title: "Procedure note, day 2, 17:04 to 18:58", author: "Neurointerventional surgery", time: "Day 2 · 19:05",
    body: `<p><b>Before and after:</b> ruptured aneurysm of the right posterior communicating artery with partial third nerve palsy.</p>
<p><b>Procedure:</b> catheter angiography of both carotids and both vertebral arteries; balloon-assisted coil embolization.</p>
<p><b>Consent</b> signed by the patient at 15:40. <b>Time-out</b> 17:04. <b>Anesthesia:</b> general, induction 16:50; systolic pressure 120 to 150 mm Hg throughout.</p>
<p><b>Findings.</b> Right internal carotid: an aneurysm of 7.1 × 5.8 mm at the origin of the posterior communicating artery, neck 4.0 mm, with a 1.5 mm bleb on its back wall, pointing backward, outward and down. The posterior communicating artery is open and leaves the carotid beside the neck; the posterior cerebral artery fills from the vertebral side. No narrowing of the arteries. No second aneurysm on the other three vessels. Veins normal.</p>
<p><b>Technique</b></p>
<ol><li>17:10, right radial artery, 6 French sheath. Guide catheter to the right internal carotid.</li>
<li>Balloon placed across the neck of the aneurysm, deflated. Microcatheter steered into the sac over a wire, tip short of the bleb.</li>
<li>17:48, first coil: a 7 mm frame that holds its shape and does not leave the sac when the balloon is let down. 17:50, heparin 3,000 units IV; activated clotting time 246 s at 18:00.</li>
<li>Six more platinum coils, each smaller than the last, with the balloon up for less than 4 minutes at a time.</li>
<li>18:34, final pictures: no contrast enters the sac or the bleb; a sliver of the neck still fills (Raymond-Roy class II). Carotid, posterior communicating, middle and anterior cerebral arteries open, no clot.</li>
<li>18:45, sheath out, band on the wrist. Heparin not reversed and not continued.</li></ol>
<p><b>Contrast</b> 110 mL. <b>Fluoroscopy</b> 38 minutes. <b>Blood loss</b> under 10 mL. <b>Complications:</b> none. Nimodipine 60 mg by stomach tube at 18:50, before waking.</p>
<p><b>After waking (18:58):</b> GCS 15, right pupil 4.5 mm slow, left 2.5 mm brisk, lid unchanged, no drift, speech normal.</p>
<p><b>Plan:</b> neuro ICU. The limit on systolic pressure is lifted now that the sac is closed; no treatment below 200 mm Hg, mean above 65. Wrist band off over 2 hours. The droop will not be gone tomorrow: the nerve needs weeks to months. Catheter angiogram at 6 months, because a small neck remnant can grow.</p>` },

  /* ================= phase 5: what happened on day 4 */
  { id: "n-day4", phase: 5, veil: "The team’s answer to Saturday morning. Write down yours first.", title: "ICU note, day 4", author: "Neurocritical care", time: "Day 4 · 08:50",
    body: `<p><b>Day 4 after the bleed, day 2 after coiling.</b></p>
<p><b>Overnight:</b> awake and talking until midnight. 04:00: slower, opens her eyes to voice. 05:50: hard to wake, calls the nurse by her daughter’s name, vomits once. GCS 13 (E3 V4 M6). T 37.5 °C, HR 62, BP 158/84, RR 12, SpO₂ 97% on room air. Pupils unchanged, 5.0 mm slow and 3.0 mm brisk. Neither eye looks up; on Friday the left one did. No drift, toes down.</p>
<p><b>Looked for:</b> second bleed, hydrocephalus, seizure, low sodium, too much opioid. Glucose 124 mg/dL. Sodium 136 mmol/L. Oxycodone 5 mg last given at 21:00.</p>
<p><b>CT head, 06:45:</b> the ventricles have grown. 46 mm across the frontal horns, Evans index 0.34 (0.26 on day 2); third ventricle 7 mm; left temporal horn 6 mm, a slit on day 2, the right one hidden by streaks from the coils. No new blood.</p>
<p><b>Assessment:</b> acute hydrocephalus. The fluid is not being absorbed. The aneurysm is closed, so a drain can be opened without fear of pulling on it.</p>
<p><b>Procedure: external ventricular drain, right frontal, 07:50.</b> Consent from her husband by phone at 07:20. Heparin under the skin not yet started; INR 1.0, platelets 241. Cefazolin 2 g IV at 07:35. Hair clipped, full drapes, lidocaine 1% 5 mL, fentanyl 25 µg. Burr hole at Kocher’s point, 11 cm behind the nasion and 3 cm to the right. One pass, fluid at 5.5 cm. <b>Opening pressure 27 cm H₂O. The fluid is yellow.</b> Catheter tunneled 5 cm, sutured at 6.5 cm. Drain opened at 08:05, level 15 cm H₂O above the ear canal. No complication.</p>
<p><b>Fluid sent 08:20:</b> cells, protein, glucose, Gram stain and culture, and a tube wrapped in foil for the absorbance scan.</p>
<p><b>After:</b> opens her eyes to voice at 08:40, asks what day it is.</p>
<p><b>Plan</b></p>
<ul><li>Drain open at 15 cm H₂O. Hourly output and pressure. Call if output is above 20 mL in an hour or stops, or if pressure stays above 20 mm Hg.</li>
<li>CT at 10:30 to check the tip.</li>
<li>No sampling of the fluid without a reason; every opening of the line is a chance for infection.</li>
<li>Oxycodone only if she is fully awake. Hourly checks.</li>
<li>Heparin 5,000 units under the skin every 8 hours from tomorrow, if the CT shows no bleed along the drain.</li>
<li>Doppler day 4: right middle cerebral 76 cm/s, left 66. Daily from now on.</li></ul>
<p><b>Addendum, 14:10.</b> CT 10:30: tip in the right frontal horn, no bleed along it. GCS 15 at 14:00; she asked for tea and her laptop, in that order. <b>Fluid:</b> red cells 2,900/µL, white cells 14/µL, protein 71 mg/dL, glucose 66 mg/dL (blood 124), Gram stain negative. After spinning, the fluid above the cells is still yellow, and the scan shows bilirubin. Red cells need hours to turn into bilirubin, so this blood was there before the drain. It is the proof of the bleed that the CT could not give on day 2.</p>` },

  { id: "n-day7", phase: 6, veil: "The team’s answer to Tuesday morning. Write down yours first.", title: "ICU note, day 7", author: "Neurocritical care", time: "Day 7 · 08:15",
    body: `<p><b>Day 7 after the bleed. Reason for this longer note: sodium 128 mmol/L at 06:00</b> (138, 136, 134, 131 on the four mornings before).</p>
<p><b>She says:</b> thirsty, light-headed when she sits up, headache 5 out of 10.</p>
<p><b>Examination:</b> GCS 15. T 37.4 °C, HR 104, BP 112/66 (mean 81), SpO₂ 98%. Weight 61.3 kg, 64.4 kg on day 4. Tongue dry, neck veins flat. Pupils 5.0 mm slow and 3.0 mm brisk. No drift, no neglect. Drain at 15 cm H₂O, 214 mL in 24 hours, pale yellow.</p>
<p><b>Numbers:</b> urine 4,300 mL yesterday against 3,200 mL in. Serum osmolality 268 mOsm/kg, urine osmolality 598 mOsm/kg, urine sodium 142 mmol/L. BUN 19 mg/dL (14 on day 2). Hematocrit 38.4% (35.1% on day 5): the blood is thicker. Glucose 112 mg/dL, morning cortisol 21 µg/dL, TSH 1.6 mIU/L. Bedside ultrasound: the vena cava collapses with each breath.</p>
<p><b>Assessment:</b> cerebral salt wasting. The kidneys are throwing out salt, and water follows. The same laboratory values can come from SIADH, where the body holds water; the difference is volume, and she has lost 3 kg, her pulse is up and her pressure is down. She is also entering the days when the arteries narrow, and a brain with narrow arteries cannot afford a low volume.</p>
<p><b>Correction to the night plan:</b> a fluid restriction of 1 L a day was ordered at 06:40 for “SIADH” and canceled at 07:05, before it reached the bedside. Reviewed with the night resident, without blame: restriction is right for SIADH on most wards and wrong here. Pharmacy will add a warning to the order.</p>
<p><b>Plan</b></p>
<ul><li>0.9% saline 1 L over 2 hours, started 07:20, then 150 mL/h and matched to the urine.</li>
<li>3% saline 250 mL over 30 minutes at 09:00: below 130 mmol/L, with headache.</li>
<li>Sodium chloride tablets 2 g three times a day. Fludrocortisone 0.1 mg twice a day, with potassium every day; it lowers the salt loss, and nobody has shown that it improves outcome.</li>
<li>Sodium at 12:00, 18:00, 00:00 and 06:00. Not more than 10 mmol/L up in 24 hours.</li>
<li>Nimodipine 30 mg every 2 hours since day 5, when 60 mg took her pressure to 98/54. Total dose unchanged.</li>
<li>Doppler today: right middle cerebral 146 cm/s, ratio 4.2; left 76 cm/s. Rising by about 27 a day for two days. No symptoms. Keep volume up, keep looking. Pressure is not raised for a number alone.</li></ul>
<p><b>Ophthalmology, day 6:</b> partial right third nerve palsy with the pupil; no retinal hemorrhage in either eye. Tape or patch for reading; prism later if needed; review at 6 weeks. No drops that change the pupil while she is in the ICU.</p>
<p><b>Family:</b> updated Mr. Raman at 08:00. Rohan played on Saturday because his mother had made him promise: two wins, one loss.</p>` },

  { id: "n-day9", phase: 7, veil: "The team’s answer to Thursday morning. Write down yours first.", title: "ICU note, day 9", author: "Neurocritical care and neurointerventional surgery", time: "Day 9 · 11:10",
    body: `<p><b>05:40.</b> At the hourly check the nurse stood on the patient’s left and was not greeted. GCS 14 (E4 V4 M6): awake, says it is Wednesday. Left arm drifts and turns in. Left lower face slightly weak. Feels a touch on the left alone, misses it when both sides are touched. NIHSS 5 (gaze 1, face 1, left arm 1, sensation 1, inattention 1). At 04:40 the examination had been normal apart from the right eye. BP 128/70 (mean 89), HR 96, T 37.8 °C, glucose 114 mg/dL. Doppler yesterday: right middle cerebral 172 cm/s, ratio 5.1.</p>
<p><b>05:50, at the bedside:</b> new deficit on day 9, with Doppler velocities rising since day 5: delayed cerebral ischemia until proven otherwise. To exclude: second bleed, blocked drain, seizure, low sodium, infection. Sodium 135 mmol/L. Drain moving with each breath, pressure 14 mm Hg. No jerks, no gaze pushed to one side.</p>
<p><b>06:05:</b> norepinephrine started before the scan, 0.9% saline 500 mL. Goal: mean pressure 105 to 115 mm Hg, about 20 above hers. The aneurysm is closed, so a higher pressure is far safer than it was on day 2. The heart was weak on day 2: an echo is asked for at once, and the drug does not wait for it.</p>
<p><b>06:20, CT, CT angiography and CT perfusion:</b> no new blood, no infarct, ventricles slightly large with the drain in place (Evans index 0.32). The right middle cerebral artery is narrowed by about 60% in its first segment and the right anterior cerebral by about 50%. Blood arrives late (Tmax above 6 seconds) in about 90 mL of the right hemisphere, middle and anterior territories. No core.</p>
<p><b>07:10,</b> mean pressure 112: the arm is up, and she misses the left only when both sides are touched. NIHSS 3. <b>07:20,</b> Doppler 188 cm/s, ratio 5.6. <b>07:25,</b> echo: ejection fraction 60%, all walls move. <b>08:05,</b> mean 97 for four minutes while the infusion line was changed: the left arm fell to the bed, the leg drifted, eyes to the right. NIHSS 8. <b>08:20,</b> mean 110: arm up again. NIHSS 4.</p>
<p><b>Decision, 08:25, with neurointervention:</b> her brain is living on the pressure we give it, and a pressure this high has its own risks. Open the artery now. Mr. Raman consented at the bedside.</p>
<p><b>Angiography, 08:50 to 10:15,</b> general anesthesia, right femoral artery. Narrowing confirmed: right middle cerebral, first segment, 60%; right anterior cerebral, first segment, 50%. Coils unchanged, the neck remnant no larger. Heparin 3,000 units IV. Verapamil 15 mg into the right carotid in three parts of 5 mg over 20 minutes; systolic fell from 156 to 134 mm Hg and came back with norepinephrine. Balloon angioplasty of the end of the carotid and the first segment of the middle cerebral artery: 60% to 15%. The anterior cerebral is too small for a balloon and opened from 50% to 25% on verapamil alone. No tear, no clot.</p>
<p><b>10:45, back in the ICU:</b> awake, knows the day. No drift. Left face slightly weak; misses the left when both sides are touched. NIHSS 3.</p>
<p><b>Plan</b></p>
<ul><li>Mean pressure 105 to 115 today, then down in steps while the examination holds.</li>
<li>Checks every 30 minutes for 6 hours, then hourly. Any relapse: call, raise the pressure, repeat the scan.</li>
<li>Sodium every 6 hours, normal volume, hemoglobin above 8 g/dL, temperature below 38 °C.</li>
<li>Nimodipine continues at 30 mg every 2 hours. No statin, no magnesium infusion, no preventive seizure medicine.</li>
<li>EEG if she is slower than the perfusion explains. MRI when the drain is out.</li></ul>
<p><b>Family:</b> Mr. Raman saw her at 11:00. She told him his sweater was inside out. It was.</p>` },

  /* ================= phase 7 */
  { id: "n-dc", phase: 7, title: "Discharge summary", author: "Neurology, 9 East", time: "Day 23 · 11:00",
    body: `<p><b>Admitted:</b> day 2 after the bleed, through the emergency department. <b>Discharged:</b> day 23, home with her husband. <b>Neuro ICU:</b> day 2 to day 18.</p>
<p><b>Main diagnosis:</b> subarachnoid hemorrhage from a 7 mm aneurysm of the right posterior communicating artery, Hunt and Hess 2, WFNS 1, not visible on CT 40 hours after onset; partial right third nerve palsy with the pupil.</p>
<p><b>Also:</b> neurogenic stunned myocardium, recovered; acute hydrocephalus, drained; cerebral salt wasting, resolved; delayed cerebral ischemia with two small infarcts in the right border zone; high blood pressure; tobacco use, stopped.</p>
<p><b>Procedures:</b> cerebral angiography and balloon-assisted coiling (day 2); external ventricular drain, right frontal (day 4 to day 13); cerebral angiography with intra-arterial verapamil and balloon angioplasty, right (day 9).</p>
<p><b>Hospital course.</b> Mrs. Raman came to the emergency department on a Thursday with a headache that had struck in under a minute on Tuesday evening. The CT was normal. A drooping right lid and a large, slow right pupil led to CT angiography, which showed the aneurysm. It was coiled the same evening, 47 hours after the bleed, with a small neck remnant. An ejection fraction of 45% on day 2 was normal by day 9. On day 4 she became drowsy; the ventricles had grown and a drain was placed. The fluid was yellow. On day 7 her sodium fell to 128 mmol/L with heavy loss of salt and water, and was corrected with saline, salt tablets and fludrocortisone, without fluid restriction. On day 9 she developed left arm drift and left neglect from narrowing of the right middle and anterior cerebral arteries. Raised blood pressure brought the arm back within the hour; verapamil and balloon angioplasty followed the same morning. Norepinephrine was off on day 11. The drain was closed on day 12 and removed on day 13. She has had no seizure, no fever above 38 °C and no infection.</p>
<p><b>MRI, day 14:</b> two small recent infarcts in the right border zone between middle and anterior cerebral arteries, the larger 8 mm. Old blood on the susceptibility images in the right ambient cistern and sylvian fissure. Ventricles normal.</p>
<p><b>Nimodipine</b> was given for 21 days, day 2 to day 22. The course is complete.</p>
<p><b>On discharge:</b> alert, oriented, tired. MoCA 22/30 on day 21 (loses points on attention and recall). Right lid 1 mm low; right pupil 4.5 mm slow, left 3.0 mm brisk; the right eye stops a trace short looking up. Mild double vision up and to the left, reads with a patch. Strength full, no neglect. Walks alone, climbs stairs with a rail. NIHSS 1, modified Rankin 2. BP 134/82, sodium 140 mmol/L, weight 63.2 kg.</p>
<p><b>Medicines:</b> amlodipine 5 mg once a day, new. Nicotine patch 14 mg a day for 3 more weeks, then 7 mg a day for 2 weeks. Acetaminophen 650 mg up to four times a day as needed. Vitamin B12 and vitamin D as before. <b>Stopped:</b> salt tablets (day 14), fludrocortisone (day 12), oxycodone (day 16). <b>Do not take:</b> triptans or ergots.</p>
<p><b>What she was told, in writing</b></p>
<ul><li>Call an ambulance for a sudden severe headache, a new droop, weakness, trouble speaking, a seizure, or if she is hard to wake.</li>
<li>Drowsiness, unsteady walking or loss of bladder control over days or weeks can mean that fluid is building up again: call the same day.</li>
<li>No driving until the double vision is gone and a doctor has checked it. No lifting above 5 kg for 6 weeks. Work: not before week 8, then half days.</li>
<li>Tiredness, poor concentration and low mood are common for months. They are part of the illness. Tell us.</li>
<li>No cigarettes. Of all her risks, this is the one she can change most.</li></ul>
<p><b>Follow-up:</b> outpatient occupational and speech therapy twice a week, attention and memory. Primary care for blood pressure within 2 weeks, goal below 130/80. Ophthalmology at 6 weeks. Neurovascular clinic on day 90. Catheter angiogram at 6 months. Her brother in Chennai is looking for their mother’s hospital paper; it decides what the family needs.</p>
<p><b>Pending:</b> none. Summary sent to primary care and given to the patient, who corrected one date.</p>` },

  { id: "n-clinic", phase: 7, title: "Neurovascular clinic, day 90: the visit", author: "Vascular neurology attending", time: "Day 90 · 09:30",
    body: `<p><b>Reason for visit:</b> 90 days after subarachnoid hemorrhage from a right posterior communicating artery aneurysm, coiled on day 2.</p>
<p><b>In her words:</b> “By two in the afternoon I am finished. I used to do three returns after dinner.” Works half days since week 10, checks her own figures twice. Double vision gone since week 8. Headache about once a week, mild, gone with acetaminophen. Sleeps nine hours. Cried often in the first month, less now; enjoys the garden and Rohan’s chess. No seizure, no falls, no bladder trouble. Has not smoked since the day she came in. Drives again since week 9, with the agreement of ophthalmology.</p>
<p><b>Medicines:</b> amlodipine 5 mg, vitamin B12, vitamin D. No patch since week 9.</p>
<p><b>Examination:</b> BP 128/78 mm Hg, HR 70, weight 62 kg. Alert, quick, dry sense of humor. MoCA 27/30 (22 on day 21). Months backward in 14 seconds, no slip. Lids level. Pupils in room light 4 mm on the right and 3 mm on the left, the right a little slower. Eye movements full, no double vision with the red glass. Visual fields full, discs flat. No drift, no neglect, reflexes equal, tandem gait steady. NIHSS 0. Mood questionnaire (PHQ-9) 6 of 27: mild symptoms. <b>Modified Rankin Scale 1</b> of 6: she has symptoms and does everything she used to do, more slowly.</p>
<p><b>ECG:</b> normal, QTc 424 ms.</p>
<p><b>Her last question.</b> “What would have happened if I had gone home that Thursday?”</p>` },

  { id: "n-clinic2", phase: 7, after: "p-miss", title: "Neurovascular clinic, day 90: family, plan, and the answer", author: "Vascular neurology attending", time: "Day 90 · 10:10",
    body: `<p><b>Family.</b> Her brother found the hospital paper from Chennai: “Subarachnoid haemorrhage, CT brain, died day 1.” So two first-degree relatives are affected, and brother and sister were advised to have their brain arteries looked at. Divya, 43: MR angiography last month, normal; repeat in 5 to 7 years. Vikram, 50, has an appointment. Anika and Rohan have one affected parent: no routine scan; no smoking, and blood pressure checks as adults.</p>
<p><b>Assessment and plan</b></p>
<ol><li><b>Aneurysm, coiled, small neck remnant.</b> Catheter angiogram at 6 months, date given. If the remnant grows, more coils or a clip.</li>
<li><b>Third nerve palsy,</b> recovered except for 1 mm of pupil. That may stay. It matters only if it changes.</li>
<li><b>Fatigue and attention.</b> Common after this illness and not a sign of new bleeding. Continue occupational therapy, plan rest before she needs it, half days until the end of the summer, then review.</li>
<li><b>Mood.</b> Mild symptoms, improving. Repeat the questionnaire at the next visit; she knows how to reach us before that.</li>
<li><b>Blood pressure.</b> At goal on amlodipine 5 mg. Continue.</li>
<li><b>Smoking.</b> Stopped for 88 days. Congratulated, and asked what will be hard in January.</li>
<li><b>Headaches.</b> Mild and rare. Acetaminophen, not more than two days a week. No triptans, no ergots. If migraine comes back, call before trying anything new.</li></ol>
<p><b>The answer.</b> I told her the truth: perhaps nothing for a while, and perhaps a second bleed, which many people do not survive. She thought about it, and asked me to thank whoever turned the lights on.</p>` }
],

mar: [
  /* phase 1 */
  { phase: 1, med: "Ibuprofen 400 mg by mouth (at home)", given: "Day 0 20:30 (vomited) · Day 1 09:00, 15:00 · Day 2 06:30", note: "Taken before arrival." },
  { phase: 1, med: "“A headache tablet” from the drugstore (at home)", given: "Day 1, lunchtime", note: "As told at triage. Name and contents not recorded." },
  { phase: 1, med: "Metoclopramide 10 mg IV over 15 min", given: "Day 2 10:20", note: "Pain 8 to 4 out of 10 by 11:20, nausea gone." },
  { phase: 1, med: "Diphenhydramine 25 mg IV", given: "Day 2 10:20", note: "Against restlessness from metoclopramide." },
  { phase: 1, med: "Acetaminophen 1,000 mg IV", given: "Day 2 10:25", note: "Dose for a weight above 50 kg." },
  { phase: 1, med: "Sodium chloride 0.9%, 1,000 mL IV", given: "Day 2 10:20 to 11:20", note: "Two days of poor intake." },
  { phase: 1, med: "Ketorolac 15 mg IV", given: "Not given", note: "Ordered 10:12, held by the nurse because of ibuprofen at 06:30." },
  { phase: 1, med: "Sumatriptan 100 mg by mouth, discharge prescription", given: "Written 11:25, not yet given", note: "One tablet at the onset of headache, may repeat once after 2 hours." },
  /* phase 2 */
  { phase: 2, med: "Sumatriptan prescription", given: "Canceled 11:58, never given", note: "Triptans and ergots narrow arteries. Not before the cause of a sudden headache is known." },
  { phase: 2, med: "Iohexol 350 mg iodine/mL, 70 mL IV", given: "Day 2 12:14", note: "CT angiography of head and neck. Creatinine 0.72 mg/dL." },
  /* phase 3 */
  { phase: 3, med: "Added to the home list: 2 headache caplets", given: "Day 1 12:30", note: "Each holds acetaminophen 250 mg, aspirin 250 mg and caffeine 65 mg: 500 mg of aspirin the day before admission. No platelet transfusion for a procedure through the artery." },
  { phase: 3, med: "Fentanyl 25 µg IV", given: "Day 2 12:50", note: "Pain 6 out of 10, BP 166/98. At 13:05 150/88, without a pressure drip." },
  { phase: 3, after: "p-family", med: "Nimodipine 60 mg (10 mL oral solution) by mouth every 4 h", given: "First dose Day 2 14:50 · 18:50 by stomach tube · then every 4 hours, day and night", note: "Label: every 4 h for 21 days in a row, started within 96 h of the bleed; never into a vein[@FDA2013 @FDA2006]. Solution chosen because capsule shells contain gelatin." },
  { phase: 3, after: "p-family", med: "Magnesium sulfate 2 g IV", given: "Day 2 15:30", note: "Magnesium 1.8 mg/dL with a QTc of 486 ms. For the heart rhythm; magnesium does not protect the brain here[@DorhoutMees2012]." },
  { phase: 3, after: "p-family", med: "Potassium chloride 40 mEq by mouth", given: "Day 2 15:40", note: "Potassium 3.8 mmol/L, goal 4.0 or higher." },
  { phase: 3, after: "p-family", med: "Sodium chloride 0.9%, 100 mL/h IV", given: "From Day 2 14:40", note: "Normal volume. Extra volume to prevent narrowing does not help[@Treggiari2003]." },
  { phase: 3, after: "p-family", med: "Nicardipine infusion", given: "At the bedside, never started", note: "For a systolic pressure that stays above 160 mm Hg before the aneurysm is closed." },
  { phase: 3, after: "p-family", med: "Compression sleeves on both legs", given: "From Day 2 14:45", note: "Clot prevention until heparin is safe." },
  { phase: 3, after: "p-weeks", med: "Heparin 3,000 units IV, once", given: "Day 2 17:50", note: "In the angiography suite, after the first coil. Clotting time 246 s. Not continued." },
  { phase: 3, after: "p-weeks", med: "Iohexol 300 mg iodine/mL, 110 mL into the artery", given: "Day 2 17:10 to 18:34", note: "Creatinine next morning 0.66 mg/dL." },
  { phase: 3, after: "p-weeks", med: "Acetaminophen 1,000 mg by mouth every 6 h", given: "From Day 2 20:00", note: "Not more than 4 g in 24 h." },
  { phase: 3, after: "p-weeks", med: "Oxycodone 5 mg by mouth every 4 h as needed", given: "Day 2 21:30 · Day 3 03:00", note: "Ask before each dose whether she is sleepier than an hour ago." },
  { phase: 3, after: "p-weeks", med: "Nicotine patch 14 mg per 24 h", given: "From Day 3 09:00", note: "Ten cigarettes a day. In a matched cohort, patches were not associated with more arterial narrowing[@Carandang2011]. Practice varies." },
  { phase: 3, after: "p-weeks", med: "Senna 17.2 mg at bedtime and polyethylene glycol 17 g daily", given: "From Day 3", note: "So that she does not strain." },
  /* phase 4: what had been given by Saturday, 05:50 */
  { phase: 4, med: "Oxycodone 5 mg by mouth, doses of Friday", given: "Day 3 13:00, 21:00", note: "None since." },
  /* phase 5: day 4 to day 6 */
  { phase: 5, med: "Cefazolin 2 g IV, once", given: "Day 4 07:35", note: "Before the drain. No antibiotic while the drain is in." },
  { phase: 5, med: "Heparin 5,000 units under the skin every 8 h", given: "From Day 5 08:00", note: "24 hours after the drain, with a CT that showed no bleed along it." },
  { phase: 5, med: "Sodium chloride 0.9%, 500 mL IV", given: "Day 5 10:45", note: "BP 98/54 forty minutes after nimodipine 60 mg." },
  { phase: 5, med: "Nimodipine changed to 30 mg (5 mL) every 2 h", given: "From Day 5 12:00", note: "Same total dose in smaller steps; about half of patients needed this in one series[@Mahmoud2022]." },
  /* phase 6: day 7 and day 8 */
  { phase: 6, med: "Fluid restriction, 1 L a day", given: "Never applied", note: "Ordered Day 7 06:40, canceled 07:05. She was losing volume." },
  { phase: 6, med: "Sodium chloride 0.9%, 1,000 mL over 2 h, then 150 mL/h", given: "From Day 7 07:20", note: "Matched to the urine." },
  { phase: 6, med: "Sodium chloride 3%, 250 mL IV over 30 min", given: "Day 7 09:00", note: "Sodium 128 mmol/L with headache. Limit: 10 mmol/L in 24 h. She rose by 5." },
  { phase: 6, med: "Sodium chloride tablets 2 g by mouth three times a day", given: "From Day 7", note: "" },
  { phase: 6, med: "Fludrocortisone 0.1 mg by mouth twice a day", given: "From Day 7", note: "Less salt in the urine; no proven effect on outcome[@Mistry2016]." },
  { phase: 6, med: "Potassium chloride 40 mEq by mouth daily", given: "From Day 7", note: "Fludrocortisone lowers potassium." },
  /* phase 7: day 9 to day 22, and home */
  { phase: 7, med: "Norepinephrine 0.04 to 0.12 µg/kg/min IV", given: "Day 9 06:05 to Day 11 22:00", note: "Goal mean pressure 105 to 115 mm Hg, by examination. A rescue: the only trial of raised pressure stopped early and showed no benefit[@Gathier2018]." },
  { phase: 7, med: "Sodium chloride 0.9%, 500 mL IV", given: "Day 9 06:05", note: "With norepinephrine." },
  { phase: 7, med: "Iohexol 350 mg iodine/mL, 120 mL IV", given: "Day 9 06:20", note: "CT angiography and CT perfusion." },
  { phase: 7, med: "Heparin 3,000 units IV, once", given: "Day 9 09:05", note: "During balloon angioplasty." },
  { phase: 7, med: "Verapamil 15 mg into the right carotid artery (5 mg × 3)", given: "Day 9 09:10 to 09:30", note: "Systolic pressure 156 to 134 mm Hg, corrected with norepinephrine." },
  { phase: 7, med: "Nimodipine back to 60 mg (10 mL) every 4 h", given: "Day 14 08:00 to Day 22 22:00", note: "21 days complete." },
  { phase: 7, med: "Discharge review: what ended during the stay", given: "Day 11 to Day 22", note: "Acetaminophen every 6 h, Day 10. Fludrocortisone and potassium, Day 12. Salt tablets and the saline drip, Day 14. Oxycodone, Day 16. Heparin under the skin, Day 18. Lowest potassium 3.5 mmol/L, Day 9." },
  { phase: 7, med: "Amlodipine 5 mg by mouth daily", given: "From Day 23", note: "Started after the last dose of nimodipine, so that two calcium channel blockers do not overlap." },
  { phase: 7, med: "Nicotine patch, step down", given: "14 mg to Day 44, 7 mg to Day 58", note: "Off since week 9." },
  { phase: 7, med: "Acetaminophen 650 mg by mouth as needed", given: "At home", note: "Up to four times a day. No triptans, no ergots." }
],

timeline: [
  { phase: 7, after: "p-tree", t: "27 years before", e: "Her mother dies at 52 in Chennai, within hours of a sudden headache." },
  { phase: 1, t: "July and November before", e: "Blood pressure 148/92 and 144/90 mm Hg at the clinic. No treatment." },
  { phase: 1, t: "Day 0 · 18:50", e: "At the office, lifting a box of files: headache at full force in under a minute. Knees give way for about five seconds. Vomits twice within the hour." },
  { phase: 1, t: "Day 1", e: "In bed, curtains drawn. At 12:30 two headache caplets from the drugstore. At 16:10 her husband calls the nurse line: home care." },
  { phase: 1, t: "Day 2 · 09:40", e: "Emergency department, hour 38.8. Pain 8 out of 10, BP 156/94. Eyes kept closed, pupils not seen. ESI 3." },
  { phase: 1, t: "Day 2 · 10:20", e: "Metoclopramide, diphenhydramine, acetaminophen, saline." },
  { phase: 1, t: "Day 2 · 10:50", e: "CT head, hour 40. Read at 11:12: normal." },
  { phase: 1, t: "Day 2 · 11:20", e: "Pain 4 out of 10. She asks to go home. Sumatriptan prescription written." },
  { phase: 1, t: "Day 2 · 11:35", e: "Neurology paged." },
  { phase: 2, t: "Day 2 · 11:45", e: "Neurology at the bedside: neck resists flexion; right lid 1.5 mm low; right pupil 5 mm, left 3 mm, more unequal in bright light. Her husband dates the lid to the morning before." },
  { phase: 2, t: "Day 2 · 11:58", e: "CT angiography ordered, sumatriptan canceled." },
  { phase: 2, t: "Day 2 · 12:14", e: "CT angiography of head and neck, hour 41.4." },
  { phase: 3, t: "Day 2 · 12:30", e: "Radiology calls: 7 mm aneurysm of the right posterior communicating artery. Neurosurgery and neurointervention paged at 12:32." },
  { phase: 3, t: "Day 2 · 12:42", e: "ECG: deep T-wave inversion V2 to V4, QTc 486 ms. Troponin T 62 ng/L at 13:25." },
  { phase: 3, after: "p-trials", t: "Day 2 · 13:50", e: "Cardiology by phone: no heparin, echo first." },
  { phase: 3, after: "p-family", t: "Day 2 · 14:30", e: "Neuro ICU. First nimodipine at 14:50. Echo at 15:10: ejection fraction 45%." },
  { phase: 3, after: "p-family", t: "Day 2 · 16:00", e: "Family meeting with the children." },
  { phase: 3, after: "p-weeks", t: "Day 2 · 17:10", e: "Angiography and balloon-assisted coiling. First coil 17:48, hour 47. Done 18:34. Awake 18:58." },
  { phase: 3, after: "p-weeks", t: "Day 3", e: "GCS 15, third nerve unchanged. First Doppler: right middle cerebral artery 68 cm/s." },
  { phase: 4, t: "Day 4 · 05:50", e: "Hard to wake, GCS 13, vomits once." },
  { phase: 5, t: "Day 4 · 06:45", e: "CT: the ventricles have grown, no new blood." },
  { phase: 5, t: "Day 4 · 07:50", e: "External ventricular drain. Pressure 27 cm H₂O, yellow fluid. GCS 15 by 14:00." },
  { phase: 5, t: "Day 5 · 10:40", e: "BP 98/54 after nimodipine 60 mg: changed to 30 mg every 2 hours." },
  { phase: 5, t: "Day 6", e: "Ophthalmology: partial right third nerve palsy with the pupil, no retinal hemorrhage. Urine 4.3 L in 24 hours." },
  { phase: 5, t: "Day 7 · 06:00", e: "Sodium 128 mmol/L. Thirsty, light-headed on sitting up." },
  { phase: 6, t: "Day 7 · 07:05", e: "Weight down 3 kg in three days. The fluid restriction of 06:40 is canceled; salt and volume instead." },
  { phase: 6, t: "Day 8", e: "Sodium 133 mmol/L. Right middle cerebral artery 172 cm/s, ratio 5.1. No symptoms." },
  { phase: 6, t: "Day 9 · 05:40", e: "Left pronator drift and left neglect, NIHSS 5. Normal at 04:40." },
  { phase: 7, t: "Day 9 · 06:05", e: "Norepinephrine. At 07:10, mean pressure 112, the arm is up again." },
  { phase: 7, t: "Day 9 · 06:20", e: "CT, CT angiography, CT perfusion: right middle and anterior cerebral arteries narrowed, late flow in about 90 mL, no infarct." },
  { phase: 7, t: "Day 9 · 08:05", e: "Mean pressure falls to 97 for four minutes and the left arm falls with it. NIHSS 8." },
  { phase: 7, t: "Day 9 · 08:50", e: "Verapamil into the carotid and balloon angioplasty. NIHSS 3 at 10:45, 2 at 14:00." },
  { phase: 7, t: "Day 11 · 22:00", e: "Norepinephrine off." },
  { phase: 7, t: "Day 13 · 11:00", e: "Drain removed after 25 hours closed." },
  { phase: 7, t: "Day 14", e: "MRI: two small infarcts in the right border zone, the larger 8 mm; old blood in the right ambient cistern." },
  { phase: 7, t: "Day 18", e: "Leaves the ICU for neurology, 9 East." },
  { phase: 7, t: "Day 22 · 22:00", e: "Last dose of nimodipine, day 21 of 21." },
  { phase: 7, t: "Day 23", e: "Home. Modified Rankin 2, MoCA 22/30." },
  { phase: 7, t: "Day 90", e: "Clinic: modified Rankin 1, MoCA 27/30, pupils 4 and 3 mm, lid level, half days at work, no cigarettes." },
  { phase: 7, after: "p-miss", t: "Day 90", e: "Her mother’s record confirms the same disease. Her sister’s scan is normal; her brother has an appointment." }
],

/* one source beyond refs.js, checked in PubMed */
refs: {
  Carandang2011: { pmid: "21868740", doi: "10.1161/STROKEAHA.111.620955", au: ["Carandang RA", "Barton B", "Rordorf GA"], n: 5, title: "Nicotine replacement therapy after subarachnoid hemorrhage is not associated with increased vasospasm", j: "Stroke", y: 2011, v: "42", i: "11", p: "3080-6" }
}
});
