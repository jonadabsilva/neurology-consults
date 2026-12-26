/* Notes, medication record and timeline of the cvst case. Every value comes from dossiers/cvst.facts.md.
   Five phases: 1 the call, 2 the scan, 3 Neuro ICU to Day 1 18:00, 4 the morning of Day 2, 5 home and after.
   Phase 1 and 2 texts never hint at the diagnosis. Phase 3 and 4 texts describe what the scan shows in plain anatomy. The name appears in phase 5. */
CASEPACK({ id: "cvst",

notes: [
  /* ================================================================ phase 1 */
  {
    id: "n-records", phase: 1, title: "Earlier records: birth, epidural, blood patch, phone call", author: "Obstetrics and obstetric anesthesia", time: "Day −13 to Day −5",
    body: `<p><b>Anesthesia record, Day −13 17:40.</b> Epidural requested for labor pain, cervix 4 cm. Sitting. 17-gauge Tuohy needle, loss of resistance to saline. First attempt at L3–L4: clear fluid runs back at 5.5 cm, needle withdrawn. <b>Accidental dural puncture.</b> Second attempt at L2–L3: catheter placed, nothing on aspiration, test dose negative. Good relief. Patient and partner told: a headache on sitting up is likely in the next days, call if it comes.</p>
<p><b>Delivery summary, Day −12.</b> 31F, first pregnancy, 39 weeks 5 days. Labor from Day −13 09:00. Spontaneous vaginal birth Day −12 05:05 after 20 hours: a boy, 3,480 g, Apgar 8 and 9. Placenta complete. Second-degree tear, repaired. Measured blood loss <b>900 mL</b>: uterine massage, oxytocin infusion, misoprostol 800 micrograms under the tongue once. Methylergonovine not given. Tranexamic acid not given. No transfusion. No fever in labor. Blood pressure in labor 112 to 128 over 70 to 80.</p>
<p><b>Discharge summary, Day −10 11:30.</b> Well, no headache. BP 116/72. Hemoglobin 9.6 (11.9 before the birth). Breastfeeding established. Clot risk after birth scored low, no injections. Family history: high blood pressure (father); no clots known to the patient.<br>
<b>Medicines:</b> ibuprofen 600 mg by mouth every 6 hours as needed; acetaminophen 1,000 mg every 6 hours as needed; docusate 100 mg twice a day; ferrous sulfate 325 mg once a day; prenatal vitamin.<br>
<b>Contraception:</b> plans to resume the combined pill at the 6-week visit.</p>
<p><b>Procedure note, epidural blood patch, Day −8 10:30.</b> Headache since yesterday morning, 7/10 sitting or standing, gone within 10 minutes of lying flat, stiff neck. Began the fourth day after the dural puncture. Afebrile, BP 118/74. No weakness, no visual complaint, cranial nerves grossly intact. <b>Diagnosis:</b> post-dural puncture headache, typical. Consent for back pain, infection, nerve injury, a second dural puncture, failure. Left side down, sterile technique, 17-gauge Tuohy at L3–L4, loss of resistance at 5 cm. 20 mL of her own blood from the left arm injected slowly, stopped for mild pressure in the back. Flat for 30 minutes. 11:05: sits up, headache 0/10. Home 13:30.</p>
<p><b>Telephone encounter, obstetric anesthesia line, Day −5 16:20.</b> Patient calls: “My headache is back.” Since yesterday, 6/10. No fever, no weakness.<br>
Changes with position? <b>Yes.</b><br>
Assessment: recurrent positional headache, patch wearing off. Advice: lie flat as much as possible, fluids, caffeine, ibuprofen. Call again if no better in 2 to 3 days; a second patch can be offered.</p>`
  },
  {
    id: "n-triage", phase: 1, title: "Obstetric triage, nursing note", author: "Triage nurse, Labor and Delivery", time: "Day −1 · 18:50",
    body: `<p><b>Chief complaint:</b> “I still have the headache.”</p>
<p>31F, 11 days after a vaginal birth with an epidural. Here with her partner and the baby. Headache came back 5 days ago after a blood patch on Day −8. 7/10 now. Ibuprofen 600 mg at 14:00 and acetaminophen 1,000 mg at 13:00 today. Vomited twice yesterday morning. Sent in by the nurse at the baby’s weight check. No fever, belly pain, heavy bleeding or chest pain. Breastfeeding only.</p>
<p><b>Vital signs 18:45:</b> T 37.0 °C, HR 92, <b>BP 144/90</b>, RR 16, SpO₂ 99% on room air. 19:15 138/86. 20:00 142/88. Large cuff not needed.<br>
Hands and face not swollen. Knee reflexes 2+, no clonus. Lochia scant. Urine dipstick: protein trace, ketones 1+, specific gravity 1.030.</p>
<p><b>Observations:</b> sits bent forward in the wheelchair with her eyes shut. Lights turned down at her request. Laid flat for the 19:15 pressure and asked to be sat up again. Caught her left foot on the door frame on the way in, laughed about it.</p>
<p><b>Screens:</b> Edinburgh depression scale 7, no thoughts of self-harm. Safe at home. Fall risk moderate.</p>
<p><b>Done:</b> IV in the right forearm 19:00. Blood and urine sent 19:05. Obstetric resident informed of the pressures at 19:20.</p>
<p><b>20:45</b> To Room 6. Partner and baby stay with her. Enoxaparin per unit order 21:00.</p>`
  },
  {
    id: "n-rrt", phase: 1, title: "Night nursing entries and rapid response record", author: "Night nurse, Labor and Delivery, with the rapid response nurse", time: "Day 0 · 00:10 to 04:05",
    body: `<p><b>00:10</b> Awake. Headache 5/10 with the head of the bed at 60 degrees. Lowered the bed for sleep: 8/10, asks to have it up again. “Flat is worse.” BP 140/88. Water offered.<br>
<b>01:30</b> Feeds the baby.<br>
<b>02:10</b> Sitting on the edge of the bed, head in her hands, 8/10 after trying to lie flat. Ibuprofen 600 mg by mouth 02:15.<br>
<b>03:05</b> Dozing upright.</p>
<p><b>Rapid response</b></p>
<ul>
<li><b>03:21</b> Call bell. <b>03:22</b> In the room. Patient on her back, rails up, arms and legs shaking on both sides, eyes open, lips blue. Stops within half a minute of my arrival. The partner timed the whole convulsion by the wall clock: a minute and a half.</li>
<li><b>03:23</b> On her side, mouth suctioned, oxygen 15 L by mask. SpO₂ 88%, then 96%. Blood on the tongue. Bed wet.</li>
<li><b>03:24</b> Rapid response called. <b>03:26</b> Glucose 118 mg/dL.</li>
<li><b>03:30</b> T 37.3 °C, HR 124, <b>BP 148/92</b>, RR 24, SpO₂ 94% on 2 L. GCS 9 (E2 V2 M5). Pupils 4 mm, equal, react.</li>
<li><b>03:32</b> Obstetrics at the bedside. Order: magnesium sulfate 4 g IV over 20 minutes, then 1 g an hour.</li>
<li><b>03:40</b> Magnesium load started. <b>03:45</b> Second IV, right elbow. Bladder catheter: 180 mL, dark.</li>
<li><b>03:45</b> Partner: “It started in her left foot. Then the leg, then the arm. She was still talking to me.” Passed on by word of mouth.</li>
<li><b>03:50</b> Blood drawn. GCS 12 (E3 V4 M5). Opens her eyes to her name, asks where the baby is.</li>
<li><b>04:00</b> Load finished, 1 g/h running. Knee reflexes 3+.</li>
<li><b>04:05</b> GCS 13 (E3 V4 M6). Squeezes with the right hand and lifts the right leg when asked. Left side slower. BP 146/90. Leaves for CT with nurse, monitor and oxygen.</li>
</ul>
<p>No fall, no injury. The baby is with his father.</p>`
  },
  {
    id: "n-ob", phase: 1, title: "Obstetrics event note and consult request", author: "Obstetrics chief resident, discussed with the attending", time: "Day 0 · 04:55",
    body: `<p><b>Event:</b> generalized tonic-clonic seizure at 03:20, about 90 seconds, stopped without treatment.</p>
<p><b>History:</b> 31F, 12 days after a vaginal birth (epidural with accidental dural puncture, blood loss 900 mL). Positional headache from Day −9, typical for post-dural puncture headache, relieved by a blood patch on Day −8. It has since recurred. Readmitted last evening with persistent positional headache and new, mildly raised pressures (138 to 144 over 86 to 90). Preeclampsia laboratory at 19:05 normal, no severe features. No visual symptoms volunteered, no right upper quadrant pain, no dyspnea. Admitted for observation. Repeat blood patch planned with anesthesia for 10:00. Routine enoxaparin 40 mg given at 21:00.</p>
<p><b>Past history:</b> none. Prenatal pressures normal. <b>Medicines:</b> ibuprofen, acetaminophen, prenatal vitamin. <b>Allergies:</b> none. <b>Family:</b> father has hypertension. No bleeding or clotting disorder known.</p>
<p><b>Examination:</b> BP 148/92, now 144/88. HR 102. SpO₂ 98%, oxygen off. Drowsy, answers, follows commands. Heart and lungs normal. Abdomen soft, uterus firm, not tender. No edema. Reflexes brisk, no clonus. Moves all four limbs, left side sluggish, likely postictal. Fundi not examined.</p>
<p><b>Laboratory 03:50:</b> hemoglobin 9.8, platelets 412, creatinine 0.6, AST 22, ALT 18, INR 1.0, fibrinogen 610, urine protein trace. Lactate 3.6.</p>
<p><b>CT head without contrast 04:10, preliminary read:</b> right frontoparietal hemorrhage, about 4.5 cm, with surrounding edema and 3 mm of midline shift. No subdural or subarachnoid blood. Most likely hypertensive in the setting of eclampsia.</p>
<p><b>Assessment:</b> late postpartum eclampsia with an intracerebral hemorrhage. A first seizure within six weeks of a birth is eclampsia until proven otherwise. Her pressures are only mildly raised and her laboratory is normal; neither excludes it. The headache may be part dural puncture, part evolving preeclampsia.</p>
<p><b>Plan</b></p>
<ul>
<li>Magnesium 4 g, then 1 g/h, for 24 hours after the seizure. Level at 05:00. Reflexes, breathing and urine every hour.</li>
<li>Treat pressures at or above 160/110, labetalol first.</li>
<li>Enoxaparin stopped at 04:25 because of the hemorrhage. Ask about reversal.</li>
<li>Blood patch on hold until she has been seen; anesthesia informed.</li>
<li>Page sent 04:50: “31F, 12 days postpartum, readmitted last night with BP 144/90, now an eclamptic seizure. Magnesium running. CT: right-sided brain bleed, radiology says hypertensive. We stopped her enoxaparin. Neurosurgery or neurology?”</li>
<li>Baby stays with his father in the room.</li>
</ul>`
  },

  /* ================================================================ phase 2 */
  {
    id: "n-look", phase: 2, veil: "Write down first: where is the lesion, what raises the pressure in her head, and which picture do you want? Then open the note.", title: "Neurology, first look (before the scan)", author: "Neurology resident, seen with the attending", time: "Day 0 · 05:42",
    body: `<p><b>Short note while the scanner is being prepared. Full consult to follow.</b></p>
<p><b>What we heard that is not in the page.</b> There were two headaches. The first was worse upright and ended with the blood patch. The second woke her at 4 a.m. on Day −6. It is worse flat, with coughing and bending, and better sitting. Since Day −3 her sight goes gray for seconds when she stands or bends. Since Day −2 she sees double across the room. The seizure began while she was awake, in the left foot, and climbed to the arm before she convulsed. The night nurse charted “flat is worse” at 00:10.</p>
<p><b>What we saw.</b> GCS 15 and drowsy. Both optic discs swollen (Frisén grade 3) with small hemorrhages. Neither eye turns out fully; the left is the worse one. Left hip and ankle 3, left arm 4, face equal. Misses the left hand on double touch. Left toe up. No clonus, no edema, no tenderness under the right ribs. Neck supple. BP 146/90, then 142/86 without a drug.</p>
<p><b>What we make of it.</b> One lesion at the top of the right hemisphere, beside the midline. And pressure in the head that has been high for days: discs like these were swollen long before 03:20. A leak after an epidural lowers the pressure, so it cannot be the cause of this headache. The hemorrhage on CT has more edema than its age explains, and it crosses the border between two arterial territories.</p>
<p><b>What we ask for now</b></p>
<ul>
<li>CT with contrast, timed first for the arteries and then for the veins of the head. Next slot, before anything else. MRI has no slot before 11:00.</li>
<li>Blood before any treatment dose. IV levetiracetam 1,000 mg.</li>
<li>Head of the bed at 30 degrees or more. Saline 75 mL/h.</li>
<li>No lumbar puncture. No second blood patch. No reversal of the enoxaparin. No pressure drug below 160/110.</li>
<li>Magnesium may run until the scan is read.</li>
</ul>`
  },

  /* ================================================================ phase 3 */
  {
    id: "n-consult", phase: 3, veil: "Write down first: the diagnosis in one line, the drug and the dose, and what must bring everybody back to her bed. Then open the note.", title: "Neurology consult", author: "Neurology resident and attending", time: "Day 0 · 06:50",
    body: `<p><b>Asked by</b> obstetrics: “Neurosurgery or neurology?” <b>Answer:</b> neurology, and a bed in the neuro ICU. Neurosurgery knows her and is not operating now.</p>
<p><b>In one line:</b> her superior sagittal and right transverse sinuses are blocked by clot, and the hemorrhage is blood that could not leave. Enoxaparin at treatment dose was given at 06:25.</p>
<p><b>History.</b> 31-year-old right-handed pastry chef, 12 days after her first birth. The epidural needle went through the dura once. <b>First headache</b> (Day −9): only upright, gone in 10 minutes flat, ended by a blood patch on Day −8. <b>Second headache</b> (Day −6, 4 a.m.): on top and behind both eyes, worse flat, on waking, with cough and bending, better sitting, a little worse every day, never sudden. Whooshing in both ears at night from Day −4. Vision gray for 3 to 5 seconds on standing or bending from Day −3. Vomiting on waking and double vision at distance from Day −2. Left foot buzzed twice, left slipper keeps falling off. Under observation here since last evening with pressures of 138 to 144 over 86 to 90. At 03:20, awake, left foot jerking, then leg and arm, head to the left, then a convulsion of 90 seconds.</p>
<p>No fever, neck pain, migraine or lost pregnancy. Drinks about half a bottle of water a day. Combined pill for 8 years, none for 14 months. Her mother’s sister had a clot in the leg at 40. Breastfeeds and wants to go on. Given so far: one dose of enoxaparin 40 mg (21:00), ibuprofen 600 mg (02:15), magnesium.</p>
<p><b>Examination 05:15.</b> T 37.2, HR 98, BP 146/90, RR 14, SpO₂ 98% on air, glucose 104. GCS 15, drowsy, slow, oriented; language normal. Acuity 20/25 in each eye, fields full, pupils equal. <b>Both discs swollen, Frisén 3, with flame hemorrhages;</b> retinal arteries normal. Abduction left −2, right −1. Face equal. Left arm 4; left hip and ankle 3, rest of the leg 4−; right side 5. Left reflexes 3+, left plantar up, no clonus. Left toe position sense lost, extinction to touch on the left. Neck supple, no edema, calves soft. NIHSS 6 (alertness 1, gaze 1, arm 1, leg 2, extinction 1). The ankle is no better at 05:35 although she is more awake.</p>
<p><b>Results.</b> Hemoglobin 9.8, platelets 412, creatinine 0.6, liver enzymes normal, INR 1.0, fibrinogen 610, urine protein trace. Magnesium 5.2 mg/dL. D-dimer 3,850 ng/mL, which means little 12 days after a birth. hCG 21 mIU/mL, as expected. <b>CT 04:10, read again at 06:10:</b> hemorrhage of 24 mL beside the midline, wide edema, 3 mm shift, and dense clot in both sinuses that the first report did not mention. <b>CT venogram 05:50:</b> the back two thirds of the superior sagittal sinus, the right transverse and the first part of the right sigmoid sinus do not fill. Deep veins, left side and both jugular bulbs open. Arteries of the head and neck normal.</p>
<p><b>Localization.</b> Foot, leg, then arm, with the face spared: the motor strip where it curls over the top of the right hemisphere. Lost toe position and extinction: the parietal lobe just behind it. The discs, the sixth nerves and the headache are pressure in the whole head and do not point to a place.</p>
<p><b>What else we considered</b></p>
<ul>
<li><b>Eclampsia, PRES:</b> the right first thought. Against it: onset in one foot, a week of pressure headache, grade 3 discs, normal platelets, kidneys, liver and urine. MRI will show whether both are present.</li>
<li><b>Epidural headache with a subdural hematoma:</b> fits the first headache only. No subdural blood.</li>
<li><b>Vasospasm after a birth (RCVS), aneurysm, malformation, dissection:</b> no thunderclap, normal arteries.</li>
<li><b>Hypertensive hemorrhage:</b> wrong place and too little pressure.</li>
<li><b>Arterial stroke with bleeding:</b> the lesion crosses two arterial territories.</li>
<li><b>Meningitis, abscess:</b> no fever, supple neck, clean epidural sites.</li>
<li><b>HELLP, TTP:</b> normal platelets and liver enzymes. <b>Tumor, pituitary:</b> for the MRI.</li>
</ul>
<p><b>Recommendations</b></p>
<ul>
<li>Enoxaparin 70 mg (1 mg/kg) SC every 12 hours, next 18:25. The hemorrhage is no reason to hold it. Heparin drip without a bolus if surgery becomes likely. No protamine, platelets or tranexamic acid.</li>
<li>Levetiracetam 1,000 mg IV given 06:30, then 500 mg every 12 hours.</li>
<li>Hourly checks: GCS, pupils, left hip and ankle. Head of the bed at 30 degrees, flat only for scans.</li>
<li>Saline 75 mL/h, and let her drink. No steroid. Mannitol only if she herniates.</li>
<li>No pressure drug below 160/110. If one is needed, aim for 130 to 150 systolic, not lower.</li>
<li>Magnesium can stop from our side; to be settled with obstetrics at 07:00.</li>
<li>MRI with MR venogram 11:00, then EEG. Ophthalmology today.</li>
<li>Antibody and gene tests were drawn before the dose. No other clotting tests now: a birth and heparin distort them.</li>
<li>Breastfeeding continues. Acetaminophen instead of ibuprofen.</li>
<li>Call us at once for a GCS fall of 2, a new pupil, any sign on the right, a seizure, or a climbing headache.</li>
</ul>`
  },
  {
    id: "n-family", phase: 3, title: "Conversation with Sofia and Marco", author: "Neurology attending", time: "Day 0 · 06:18, written 07:05",
    body: `<p><b>Present:</b> Sofia, awake and slow; Marco with Luca on his arm; the obstetrics resident; the night nurse. Seven minutes before the injection, five after it.</p>
<p><b>What we said.</b> The two headaches had two causes. The first came from the epidural, and the patch fixed it. The second came from clots in the large veins at the top of the head. Blood gets into the brain and cannot get out. The pressure rises, a small vessel leaks. That leak is the bleeding on the scan, and it set off the seizure. The medicine stops the clot from growing. Over the next weeks her body reopens the vein.</p>
<p><b>Marco:</b> “So you are thinning the blood of someone who is bleeding.” We told him that it is the right question, and that it sounds wrong to doctors too. The bleeding comes from the blockage. In the studies we have, people with a bleed did better with this medicine than without it. Those studies are small. The bleed can still grow, with or without the medicine, most of all in the first days. That is why she goes to a unit where someone looks at her every hour. If she gets worse there is a plan: a new scan, a catheter into the vein, an operation.</p>
<p><b>Sofia:</b> “Can I feed him?” Yes. The injection does not reach him in a way that matters. The seizure medicine passes into the milk in small amounts; we watch him for sleepiness and weight. Until the arm is stronger and some time has passed without a seizure, somebody sits next to her when she holds him.<br>
“And the leg?” We expect it to get better, starting within days. We cannot promise all of it tonight. Most people with this, about eight in ten, end up with no complaints or small ones.</p>
<p><b>Did it land?</b> We asked her to say it back. “The drain is blocked, so the sink runs over. You clear the drain. You do not mop first.” Marco laughed, then cried.</p>
<p><b>Consent.</b> She understands the problem, the choices and the risk, and she decides. She agrees to the injections, the neuro ICU and the scans. Health care proxy: Marco. Her mother arrives this morning to help with the baby.</p>
<p><b>What matters to them:</b> Luca stays where she is. Somebody tells them before a plan changes, also at night.</p>`
  },
  {
    id: "n-nsgy", phase: 3, title: "Neurosurgery consult", author: "Neurosurgery resident, discussed with the attending", time: "Day 0 · 07:35",
    body: `<p><b>Question:</b> remove the hemorrhage? <b>Answer:</b> not now.</p>
<p><b>Seen 07:10.</b> GCS 15, drowsy. Pupils 4 mm, equal, brisk. Left arm 4, left hip 3, left ankle 3. Headache 5/10 with the head up.</p>
<p><b>Images reviewed with neuroradiology.</b> Right frontal and parietal hemorrhage beside the midline, 4.5 × 3.5 × 3.0 cm, 24 mL. Edema to 5.8 cm. Shift 3 mm. Cisterns open, ventricles normal, nothing under the dura. The superior sagittal sinus runs directly above it and is closed in its back two thirds.</p>
<p><b>Assessment.</b> The bleeding comes from blocked outflow. Taking the hemorrhage out does not open the sinus. It would mean cutting through swollen cortex full of tense veins, and it would keep her off the one drug that treats the cause. Volume and shift are well below what would make us think of taking the bone off. She is 31, the lesion is on the right and she talks to us. If she herniates, we operate the same hour: a wide craniectomy, not just an evacuation.</p>
<p><b>Recommendations</b></p>
<ul>
<li>We agree with enoxaparin at treatment dose. We do not expect to operate in the next 24 hours. If that changes, switch to a heparin drip without a bolus and tell us the time of the last injection.</li>
<li>No pressure monitor and no drain: she can be examined, and the ventricles are small.</li>
<li>No steroid. No mannitol by the clock.</li>
<li>The MRI at 11:00 doubles as the control scan.</li>
<li>CT at once for a GCS fall of 2, a new pupil, vomiting with drowsiness, or any weakness on the right.</li>
<li>Call us to the bedside for GCS 12 or lower, shift above 5 mm or closing cisterns.</li>
</ul>
<p>We see her every day. Marco has our direct number.</p>`
  },
  {
    id: "n-oph", phase: 3, title: "Ophthalmology consult", author: "Ophthalmology resident", time: "Day 0 · 16:00",
    body: `<p><b>Question:</b> confirm the disc swelling, set a baseline, say what to watch.</p>
<p><b>Examination at the bedside, without dilating drops,</b> because the neuro ICU needs her pupils. Acuity (near card) 20/25 right, 20/25 left. Color 14 of 14 in each eye. Pupils 4 to 2 mm, no afferent defect. Eye pressure 14 and 15 mmHg. Abduction −1 right, −2 left; eyes turned in by 8 prism diopters at distance, 2 near. Fields full to finger counting.</p>
<p><b>Fundi, handheld camera, photographs saved.</b> Right: swelling all around the disc with a gray halo, vessels hidden at two points on the margin, two flame hemorrhages. Left: the same, three flame hemorrhages. Veins full, no pulsation. Macula flat in both eyes, no exudates, no cotton-wool spots, arteries of normal width. <b>Frisén grade 3 in each eye.</b></p>
<p><b>Impression.</b> Disc swelling in both eyes from raised pressure in the head, present for days. Central vision is preserved. Partial sixth nerve weakness on both sides, from the same pressure. No sign of damage from high blood pressure.</p>
<p><b>What can go wrong.</b> If the pressure stays high, the field shrinks from the edge first. The patient does not notice, and acuity stays normal until late.</p>
<p><b>Plan</b></p>
<ul>
<li>Acuity and color at the bedside every day for three days. Any loss of two lines: call us the same day.</li>
<li>Automated 24-2 fields and OCT on Day 3, when she can sit at the machine. Then Day 9, week 6, month 3.</li>
<li>Acetazolamide: not now. It comes in if acuity or fields fall. If they fall fast, we talk about surgery to protect the nerve.</li>
<li>For the double vision: frosted tape on one lens of plain glasses, changing sides every few hours. It should clear as the pressure falls.</li>
<li>No dilating drops without a word to the neuro ICU nurse.</li>
</ul>`
  },
  {
    id: "n-call", phase: 3, after: "p-day1", title: "Nurse’s entry and call, Day 1", author: "Day nurse, Neuro ICU", time: "Day 1 · 17:45",
    body: `<p><b>12:00</b> Awake, ate some soup. Headache 6/10. <b>15:00</b> Saline off, she is drinking. <b>15:30</b> Headache 7/10. Oxycodone 5 mg by mouth, one dose. <b>16:50</b> Sheets changed with the aide.</p>
<p><b>17:40</b> Hard to keep awake: opens her eyes to her name and shuts them again. Headache 9/10. Bed at 0 degrees, raised to 30. GCS 14 (E3 V5 M6). Pupils 4 mm, equal, brisk.</p>
<p><b>17:43</b> Called neurology: “Bed 4. She is hard to keep awake, and the headache is nine. Can you come?”</p>
<p><b>Due at 18:25:</b> enoxaparin 70 mg. The syringe is on my table. Do I give it?</p>`
  },

  /* ================================================================ phase 4 */
  {
    id: "n-day1", phase: 4, veil: "Write down first what would have made you change course last night: one sign at the bedside, one on the scan. Then open the note.", title: "Neuro ICU event note, Day 1", author: "Neurocritical care attending", time: "Day 1 · 20:15",
    body: `<p><b>Called for:</b> sleepier, headache 9/10.</p>
<p><b>Course today.</b> 12:00 GCS 15, headache 6/10. 15:30 oxycodone 5 mg for 7/10. 16:50 linen change, bed left flat. 17:40 her nurse finds her hard to keep awake with the head of the bed at 0 degrees, raises it and calls. <b>18:00 GCS 13</b> (eyes to voice 3, wrong month 4, obeys 6). Pupils 4 mm, equal, brisk. Left arm 4−, left hip 2. NIHSS 8. BP 152/88, HR 72, RR 14, SpO₂ 97%, T 37.2, glucose 108. No jerking.</p>
<p><b>CT 18:20:</b> hemorrhage 4.8 × 3.8 × 3.2 cm, <b>29 mL (24 mL on Day 0)</b>. Edema wider, 6.4 cm. Shift 4 mm (3). Cisterns open, ventricles unchanged, no second hemorrhage.<br>
<b>CT venogram 18:25:</b> the same sinuses are closed, nothing further. Deep veins open.<br>
<b>Blood 18:40:</b> sodium 135 (138), platelets 398, hemoglobin 9.6, creatinine 0.6.<br>
<b>EEG 19:00 to 19:30:</b> more slowing on the right, no seizure.<br>
<b>Enoxaparin:</b> three treatment doses, all on time. The 18:25 dose waited for the scan.</p>
<p><b>19:50, neurology, neurosurgery and neurocritical care at the bedside, Marco present.</b> Has the treatment failed? In 38 hours the hemorrhage grew by 5 mL and the shift by 1 mm. The clot has not spread. Two things pushed the same way this afternoon: fifty minutes flat, and an opioid. The sodium drifted to 135, still normal. If we stop, the cause goes untreated. If we reverse, we feed it. The catheter and the operation stay ready and are not needed tonight.</p>
<p><b>Decision: keep going.</b> Enoxaparin 70 mg given at 20:00.</p>
<ul>
<li>Head of the bed 30 to 45 degrees, sign above the bed. Flat for scans only.</li>
<li>No opioid. Acetaminophen 1,000 mg every 6 hours by the clock.</li>
<li>Saline back on at 75 mL/h, no free water by drip. Sodium at midnight and 06:00.</li>
<li>Checks every hour, pupils every 30 minutes until midnight. CT 08:30.</li>
<li><b>We change course for any of these:</b> GCS 12 or lower, or two more points; a new pupil; a sign on the right; clot in the deep veins; shift above 5 mm or closing cisterns. Then: angiography for the clot, operating room for the swelling.</li>
</ul>
<p>Marco asked whether the injections did this. We said that one scan cannot tell, that such bleeds grow in some people with and without the drug, and that the greater danger is the clot left untreated. He asked us to wake him if anything changes.</p>
<p><b>Added 22:00:</b> GCS 14, headache 6/10, left hip 3. Marco told. <b>Added 02:00:</b> GCS 15, asks for the baby.</p>`
  },
  {
    id: "n-day2", phase: 4, veil: "Write down first which tablet follows the injections, and for how long the two run together. Then open the note.", title: "Progress note, Day 2", author: "Neurology resident, Neuro ICU rounds", time: "Day 2 · 11:30",
    body: `<p><b>Overnight:</b> GCS 15 since 02:00. Headache 4/10. No seizure. Fed the baby at 05:00 and 08:30 with her mother beside her.</p>
<p><b>Examination 08:00:</b> T 36.8, HR 78, BP 126/76 without a drug. Alert, month and day right, months backward in 28 seconds without an error. Acuity 20/25 in each eye. Left eye abducts better, right eye full. Left arm 4, left hip and ankle 3. Extinction now 3 of 10. NIHSS 5.</p>
<p><b>CT 08:30:</b> hemorrhage 29 mL, shift 4 mm, unchanged. <b>MRI of Day 0:</b> hemorrhage and wide edema beside the midline, across two arterial territories; mixed diffusion; clot in both sinuses and in two veins on the surface above the lesion; no edema at the back of the brain, so no PRES; pituitary normal for the time after a birth. <b>Also done by the ICU on Day 1:</b> an echocardiogram (ejection fraction 62%, normal) and an ultrasound of the leg veins (no clot).</p>
<p><b>Assessment and plan</b></p>
<ul>
<li><b>Blocked sinuses with hemorrhage.</b> Stable scan, better patient. Enoxaparin 70 mg, now at 08:00 and 20:00. <b>Warfarin 5 mg tonight at 18:00,</b> target INR 2.0 to 3.0. Both drugs together for at least 5 days and until the INR has been 2.0 or more on two days in a row. INR every morning.</li>
<li><b>Why warfarin.</b> She breastfeeds. Pharmacy and lactation agree: long experience, nothing special to do for the baby. The newer tablets pass into milk to different degrees, and few mothers have been studied.</li>
<li><b>Clotting tests.</b> Free protein S came back at 38%, from the thrombophilia panel. Hematology (seen 10:00): this is what protein S does in pregnancy and after a birth. It is not a deficiency. Not on the problem list, not repeated now. Antiphospholipid antibodies pending, second sample after 12 weeks whatever the first one shows. Gene tests pending. None of them changes this week.</li>
<li><b>Seizure.</b> None since 03:20 on Day 0. Levetiracetam 500 mg twice a day, by mouth from tonight. It does not interfere with warfarin. No driving.</li>
<li><b>Sight.</b> Fields and OCT tomorrow. No acetazolamide.</li>
<li><b>Anemia.</b> Hemoglobin 9.6, ferritin 9. Iron every other day from Day 4, with something for the bowel this time.</li>
<li><b>Luca.</b> Eight feeds in 24 hours, no sleepiness, weight up 25 g since yesterday. Somebody sits beside her for every feed.</li>
<li><b>Moving.</b> Sat out for 10 minutes. Stands with two people. The left foot drags; ankle splint ordered.</li>
<li><b>Next.</b> Neurology floor tomorrow afternoon if the night is quiet.</li>
</ul>`
  },

  /* ================================================================ phase 5 */
  {
    id: "n-dc", phase: 5, veil: "Write down first what this letter must say about contraception, about painkillers and about the next headache. Then open it.", title: "Discharge summary", author: "Neurology floor team", time: "Day 9 · 11:00",
    body: `<p><b>Diagnosis:</b> cerebral venous thrombosis of the superior sagittal and right transverse sinuses, 12 days after a birth, with a hemorrhagic venous infarct in the right frontal and parietal lobes.<br>
<b>Also:</b> focal seizure becoming generalized (one); papilledema, both eyes; sixth nerve weakness, both sides, nearly resolved; iron deficiency anemia; factor V Leiden, one copy.<br>
<b>Contributing:</b> the first weeks after a birth, dural puncture, blood loss of 900 mL, little to drink.</p>
<p><b>Course.</b> Admitted for observation with a headache read as a recurrent epidural headache. Seizure at 03:20 on Day 0, treated as eclampsia. CT: right hemorrhage, 24 mL. CT venogram at 05:50 showed the closed sinuses. Enoxaparin 70 mg every 12 hours from 06:25. Magnesium stopped at 07:00. MRI: no PRES. On Day 1 at 18:00 GCS 13 and hemorrhage 29 mL; treatment continued; GCS 15 by 02:00, CT unchanged on Day 2. Warfarin from the evening of Day 2. INR 2.1 on Day 6 and 2.3 on Day 7; last enoxaparin on the morning of Day 7. No further seizure. No pressure drug at any time.</p>
<p><b>Results to know.</b> Anticardiolipin and anti-β2-glycoprotein I antibodies negative (first sample). Factor V Leiden: one copy. Prothrombin gene normal. Free protein S 38% on Day 2: <b>not valid after a birth, please do not record it as a deficiency.</b> Platelets 418 on Day 9. Hemoglobin 10.1. INR 2.5 today.</p>
<p><b>On leaving.</b> Alert. Acuity 20/20 right, 20/25 left. Discs Frisén 2 in each eye. Left eye abducts −1. Left arm 5−, hip 4+, ankle 4. Walks alone, takes four flights with the rail. NIHSS 1. Modified Rankin 2.</p>
<p><b>Medicines</b></p>
<ul>
<li><b>Warfarin 5 mg</b> by mouth every evening. Target INR 2.0 to 3.0. Next INR in 3 days, then weekly, then every 4 weeks. Planned for 6 months.</li>
<li><b>Levetiracetam 500 mg</b> by mouth twice a day. Do not stop suddenly.</li>
<li><b>Ferrous sulfate 325 mg</b> by mouth every other day. Polyethylene glycol 17 g a day as needed.</li>
<li><b>Acetaminophen 1,000 mg</b> up to every 6 hours for headache.</li>
<li><b>Stopped:</b> ibuprofen, enoxaparin, the feeding tea (its effect on warfarin is unknown).</li>
</ul>
<p><b>Corrected in the record:</b> the earlier plan to restart the combined pill at 6 weeks is cancelled. <b>No estrogen in any form.</b> No pregnancy while on warfarin. Condoms until the 6-week visit, then an intrauterine device.</p>
<p><b>Come back at once for:</b> a new or climbing headache, sight that fades or doubles, a seizure, new weakness, black stools or bleeding that does not stop. For a seizure call an ambulance. <b>No driving</b> until neurology clears it. Shower, not bath, when alone. Somebody near when she bathes Luca.</p>
<p><b>Follow-up:</b> INR clinic week 2 · neurology and ophthalmology week 6 · obstetrics week 6 · neurology with MRI month 3. Copy to the pediatrician: mother takes warfarin and levetiracetam and breastfeeds; watch weight and alertness.</p>`
  },
  {
    id: "n-m3", phase: 5, after: "p-clinic", title: "Neurology clinic, month 3", author: "Vascular neurology", time: "Day 91 · 09:30",
    body: `<p><b>Since discharge.</b> Week 2: INR 2.6. Week 6: discs Frisén 1, fields nearly normal, a headache about once a week. Week 8: levonorgestrel intrauterine device placed by obstetrics; she chose it because periods are heavier on warfarin. No seizure. No bleeding. Has not missed a dose (“it is on the list between the flour and the eggs”).</p>
<p><b>How she is.</b> Tired by noon. Can carry Luca (6.2 kg) down four flights on her left arm. Left foot slaps when she is tired. Wants to go back to work and is afraid of the 4 a.m. start, because of the hour, not the ovens. Mood good; Edinburgh scale 4.</p>
<p><b>Examination.</b> BP 114/72, 65 kg. Acuity 20/20 in each eye, discs flat (Frisén 0), eye movements full. Left arm 5, hip 5, ankle 4+. Left foot taps slower. Tandem walk steady. NIHSS 0, modified Rankin 1.</p>
<p><b>MRI and MR venogram today.</b> Superior sagittal sinus open again, with an irregular channel in its back third. Right transverse sinus: a thin channel only. Old cavity of 14 × 9 mm beside the midline with a rim of iron. No edema, no new lesion, no fistula. <b>Fields:</b> normal blind spots, mean deviation −0.8 right, −1.1 left.</p>
<p><b>Blood.</b> INR 2.4. Hemoglobin 12.8, ferritin 31. Anticardiolipin and anti-β2-glycoprotein I antibodies <b>negative again</b>, 13 weeks after the first sample. Lupus anticoagulant cannot be read on warfarin; it waits until she is off it.</p>
<p><b>Assessment.</b> Good recovery, partly reopened veins. The cause was the time after the birth, and that has passed. One copy of factor V Leiden is common and mild. An aunt with a clot is worth knowing and changes nothing today.</p>
<p><b>Plan</b></p>
<ul>
<li>Warfarin to month 6, then stop. Nobody knows whether a partly open sinus is a reason to go on longer. We do not treat it as one.</li>
<li>She asked about a tablet without blood tests. Rivaroxaban and dabigatran have been measured in the milk of a few mothers with low amounts; apixaban passes more. With three months to go and Luca still at the breast, she prefers to stay on warfarin.</li>
<li>Levetiracetam to month 6. EEG before the taper.</li>
<li>Work: half days from month 4, no start before 7 a.m. for the first four weeks, no ladder. Letter written.</li>
<li>Iron can stop.</li>
</ul>`
  },
  {
    id: "n-m6", phase: 5, after: "p-clinic", title: "Neurology clinic, month 6, with the plan for another baby", author: "Vascular neurology", time: "Day 182 · 10:00",
    body: `<p><b>How she is.</b> At the bakery half days since month 4, on the early shift again since last week. A headache twice a month, gone with acetaminophen, never worse lying down. Tired by noon. No seizure since Day 0. Breastfeeds morning and evening. Brought a panettone for the night nurse who charted “flat is worse”.</p>
<p><b>Examination.</b> BP 112/70, 64 kg. Acuity 20/20, discs flat, fields normal, eye movements full. Power 5 everywhere, left ankle 5−. Runs down the corridor. NIHSS 0, modified Rankin 1.</p>
<p><b>Results.</b> INR 2.5. EEG: slight slowing over the right frontocentral region, no epileptiform discharges.</p>
<p><b>Warfarin: stop today.</b> For stopping: the trigger was a birth and it is over; one Leiden copy; antibodies negative twice; no second clot. For going on: a sinus still narrow, an aunt. We talked through both. She does not want to go on “for a cousin of a reason”. The risk of another clot is low but real, highest in the first year. She knows the signs: a headache that builds over days, worse lying down; sight that goes gray; a swollen leg; breathlessness.</p>
<p><b>Levetiracetam:</b> 250 mg twice a day for 2 weeks, then stop. No driving during the taper and until cleared.</p>
<p><b>Another baby, perhaps in two years.</b></p>
<ul>
<li>A pregnancy is possible. After this illness it has mostly gone well.</li>
<li>Enoxaparin 40 mg SC once a day from the positive test until six weeks after the birth.</li>
<li>First visit in the first weeks with high-risk obstetrics and hematology; neurology once in each half of the pregnancy.</li>
<li>Anesthesia clinic in the third trimester: how to time the last injection and the epidural. A spinal or an epidural is allowed.</li>
<li>Intrauterine device out when they are ready. Tell us first.</li>
<li>No estrogen, for contraception or later for the menopause, without asking hematology.</li>
</ul>
<p><b>Family.</b> Her mother and her sister may ask their own doctors about factor V Leiden, mainly before taking estrogen. No test for Luca.</p>
<p><b>Next:</b> lupus anticoagulant 4 weeks after the last tablet, then a visit at month 12. Copies to obstetrics, hematology and her new family doctor.</p>
<p><b>Addendum, month 7.</b> Off warfarin for 4 weeks. Lupus anticoagulant negative. Off levetiracetam, no seizure. Phoned: “Good. I have three hundred croissants, can I call you back?”</p>`
  }
],

mar: [
  /* phase 1 */
  { phase: 1, med: "Enoxaparin 40 mg SC", given: "Day −1 21:00, once", note: "Unit order for women who stay in the hospital. Stopped at 04:25 because of the CT. The next dose would have been 21:00." },
  { phase: 1, med: "Acetaminophen 1,000 mg PO", given: "Day −1 21:05", note: "Headache 7 to 6." },
  { phase: 1, med: "Metoclopramide 10 mg IV", given: "Day −1 21:10", note: "Nausea and headache. No change." },
  { phase: 1, med: "Lactated Ringer’s 1,000 mL IV", given: "Day −1 21:15 to Day 0 01:15", note: "Ketones and concentrated urine." },
  { phase: 1, med: "Ibuprofen 600 mg PO", given: "Day 0 02:15", note: "One hour before the seizure. No further doses." },
  { phase: 1, med: "Oxygen, 15 L by mask, then 2 L by nasal prongs", given: "Day 0 03:23 to 04:45", note: "SpO₂ 88% during the convulsion, 98% on room air from 04:45." },
  { phase: 1, med: "Magnesium sulfate 4 g IV over 20 minutes", given: "Day 0 03:40 to 04:00", note: "The convulsion had stopped by itself at 03:22." },
  { phase: 1, until: 3, med: "Magnesium sulfate 1 g/h IV", given: "from Day 0 04:00", note: "Level at 05:00: 5.2 mg/dL (2.1 mmol/L). Reflexes, breathing and urine every hour." },
  /* phase 2 */
  { phase: 2, med: "Iohexol 350 mg iodine/mL, 80 mL IV", given: "Day 0 05:50", note: "Creatinine 0.6. First contrast of her life, no reaction. Breastfeeding was not interrupted." },
  /* phase 3: to Day 1 18:00 */
  { phase: 3, until: [4, "enox-eve"], med: "Enoxaparin 70 mg SC every 12 hours (1 mg/kg)", given: "Day 0 06:25, 18:25 · Day 1 06:25", note: "Next dose: Day 1 18:25. Kidneys normal, 70 kg: no drug level needed." },
  { phase: 3, after: "enox-eve", until: 4, med: "Enoxaparin 70 mg SC every 12 hours (1 mg/kg)", given: "Day 0 06:25, 18:25 · Day 1 06:25, 20:00", note: "The evening dose waited 95 minutes for the CT and the decision. Next dose: Day 2 08:00." },
  { phase: 3, med: "Levetiracetam 1,000 mg IV over 15 minutes", given: "Day 0 06:30", note: "Ordered at 05:25, hung when she came back from the scanner." },
  { phase: 3, until: 4, med: "Levetiracetam 500 mg IV every 12 hours", given: "Day 0 18:30 · Day 1 06:30", note: "Next dose: Day 1 18:30." },
  { phase: 3, med: "Magnesium sulfate 1 g/h IV", given: "Day 0 04:00 to 07:00, then stopped", note: "4 g plus 3 g in total. Decided by obstetrics and neurology together." },
  { phase: 3, med: "Sodium chloride 0.9%, 75 mL/h IV", given: "Day 0 06:30 to Day 1 15:00", note: "She came in dry. Stopped because she was drinking." },
  { phase: 3, until: 4, med: "Acetaminophen 1,000 mg PO as needed", given: "Day 0 09:00, 17:00 · Day 1 09:00", note: "Headache 5 to 4 for some hours." },
  { phase: 3, med: "Gadobutrol 7 mL IV (0.1 mmol/kg)", given: "Day 0 11:35", note: "For the MRI and the MR venogram." },
  { phase: 3, med: "Polyethylene glycol 17 g PO daily", given: "from Day 1 09:00", note: "Straining raises the pressure in the head." },
  { phase: 3, after: "p-day1", med: "Oxycodone 5 mg PO", given: "Day 1 15:30, once", note: "For a headache of 7/10." },
  /* phase 4: to the morning of Day 2 */
  { phase: 4, until: 5, med: "Enoxaparin 70 mg SC every 12 hours (1 mg/kg)", given: "Day 0 06:25, 18:25 · Day 1 06:25, 20:00 · Day 2 08:00", note: "The Day 1 evening dose waited 95 minutes for the CT and the decision. Next dose: Day 2 20:00." },
  { phase: 3, after: "p-change", med: "Iohexol 350 mg iodine/mL, 80 mL IV", given: "Day 1 18:25", note: "Second CT venogram." },
  { phase: 3, after: "p-change", until: 4, med: "Sodium chloride 0.9%, 75 mL/h IV", given: "from Day 1 19:00", note: "Back on: the sodium is 135, and she is too sleepy to drink." },
  { phase: 4, med: "Sodium chloride 0.9%, 75 mL/h IV", given: "Day 1 19:00 to Day 2 07:00", note: "Back on when the sodium was 135. Drinks by herself since this morning." },
  { phase: 4, med: "Acetaminophen 1,000 mg PO every 6 hours", given: "from Day 1 20:30", note: "By the clock, instead of an opioid." },
  { phase: 4, until: 5, med: "Levetiracetam 500 mg IV every 12 hours", given: "Day 0 18:30 · Day 1 06:30, 18:30 · Day 2 06:30", note: "By mouth from this evening." },
  { phase: 4, after: "p-milk", until: 5, med: "Warfarin 5 mg PO every evening", given: "first tablet Day 2 18:00", note: "Started after the unchanged CT of Day 2." },
  /* phase 5 */
  { phase: 5, med: "Enoxaparin 70 mg SC every 12 hours", given: "Day 0 06:25 to Day 7 08:00, the last", note: "15 treatment doses in all. INR 2.1 on Day 6, 2.3 on Day 7." },
  { phase: 5, until: "p-clinic", med: "Warfarin 5 mg PO every evening", given: "from Day 2 18:00", note: "INR 2.1 on Day 6, 2.3 on Day 7, 2.5 today. Target 2.0 to 3.0." },
  { phase: 5, after: "p-clinic", med: "Warfarin 5 mg PO every evening", given: "Day 2 to Day 181", note: "INR 2.4 to 2.6 at every visit after Day 7. Stopped on Day 182." },
  { phase: 5, until: "p-clinic", med: "Levetiracetam 500 mg PO twice daily", given: "from Day 2 18:30", note: "No second seizure." },
  { phase: 5, after: "p-clinic", med: "Levetiracetam 500 mg PO twice daily", given: "Day 2 to Day 182, then 250 mg twice daily for 2 weeks, then stopped", note: "No second seizure." },
  { phase: 5, until: "p-clinic", med: "Ferrous sulfate 325 mg PO every other day", given: "from Day 4 08:00", note: "Ferritin 9 on Day 1." },
  { phase: 5, after: "p-clinic", med: "Ferrous sulfate 325 mg PO every other day", given: "Day 4 to month 3", note: "Ferritin 9 on Day 1, 31 at month 3." },
  { phase: 5, after: "p-clinic", med: "Levonorgestrel intrauterine device", given: "Week 8, placed by obstetrics", note: "No estrogen. Makes the periods on warfarin lighter." }
],

timeline: [
  { phase: 1, t: "14 months ago", e: "Stops the combined pill after eight years, to become pregnant." },
  { phase: 1, t: "Day −13 · 17:40", e: "Epidural. The needle goes through the dura once; the second attempt works." },
  { phase: 1, t: "Day −12 · 05:05", e: "Luca is born after 20 hours of labor. Blood loss 900 mL." },
  { phase: 1, t: "Day −10", e: "Home." },
  { phase: 1, t: "Day −9 · 09:00", e: "First headache: 7/10 upright, gone within 10 minutes of lying down." },
  { phase: 1, t: "Day −8 · 10:30", e: "Blood patch, 20 mL. No headache for nearly two days." },
  { phase: 1, t: "Day −6 · 04:00", e: "A headache wakes her. Worse flat, better sitting, worse with coughing and bending." },
  { phase: 1, t: "Day −5 · 16:20", e: "Calls the anesthesia line: “My headache is back.” Told to lie flat." },
  { phase: 1, t: "Day −3", e: "Sight goes gray for seconds on standing or bending." },
  { phase: 1, t: "Day −2", e: "Vomits twice on waking. Sees two televisions. The left foot buzzes for a minute." },
  { phase: 1, t: "Day −1 · 18:40", e: "Obstetric triage: BP 144/90, preeclampsia laboratory normal. Kept for observation; second blood patch planned." },
  { phase: 1, t: "Day −1 · 21:00", e: "Enoxaparin 40 mg, one dose." },
  { phase: 1, t: "Day 0 · 00:10", e: "The night nurse charts: “flat is worse”." },
  { phase: 1, t: "Day 0 · 03:20", e: "Left foot, left leg, left arm, then a convulsion of 90 seconds." },
  { phase: 1, t: "Day 0 · 03:40", e: "Magnesium 4 g, then 1 g/h, for eclampsia." },
  { phase: 1, t: "Day 0 · 04:10", e: "CT head: right frontoparietal hemorrhage, 24 mL. Preliminary read: hypertensive." },
  { phase: 1, t: "Day 0 · 04:50", e: "Page to neurology." },
  { phase: 1, t: "Day 0 · 05:15", e: "Neurology at the bedside: both discs swollen, left leg weaker than the arm, face spared." },
  { phase: 2, t: "Day 0 · 05:50", e: "CT with contrast, timed for arteries and veins. Read at the scanner at 05:58." },
  { phase: 3, t: "Day 0 · 06:10", e: "Final read: superior sagittal and right transverse sinuses closed. Addendum to the 04:10 CT: the clot was visible there too." },
  { phase: 3, t: "Day 0 · 06:18", e: "Talk with Sofia and Marco: “So you are thinning the blood of someone who is bleeding.”" },
  { phase: 3, t: "Day 0 · 06:25", e: "Enoxaparin 70 mg, first treatment dose. Levetiracetam 1,000 mg IV at 06:30." },
  { phase: 3, t: "Day 0 · 07:00", e: "Magnesium stopped. Neuro ICU at 07:20. BP 128/78 at 08:00 without a drug." },
  { phase: 3, t: "Day 0 · 11:00", e: "MRI and MR venogram. EEG at 12:20: slowing on the right, no seizures. Eye photographs at 16:00." },
  { phase: 3, after: "p-day1", t: "Day 1 · 18:00", e: "Hard to keep awake: GCS 13, headache 9/10. The next enoxaparin is due at 18:25." },
  { phase: 3, after: "p-change", t: "Day 1 · 18:20", e: "CT: 29 mL, shift 4 mm. Venogram unchanged, deep veins open." },
  { phase: 4, t: "Day 1 · 19:50", e: "Joint decision: keep going. Enoxaparin at 20:00. GCS 15 by 02:00." },
  { phase: 4, t: "Day 2 · 08:30", e: "CT unchanged." },
  { phase: 5, t: "Day 2 · 18:00", e: "First warfarin, together with enoxaparin." },
  { phase: 5, t: "Day 3 · 14:00", e: "Neurology floor. First automated visual fields: large blind spots." },
  { phase: 5, t: "Day 5", e: "Factor V Leiden, one copy. Walks with a frame." },
  { phase: 5, t: "Day 7", e: "INR 2.3, second day in range. Last enoxaparin." },
  { phase: 5, after: "p-clinic", t: "Day 9 · 11:00", e: "Home on warfarin and levetiracetam. The plan to restart the pill is cancelled." },
  { phase: 5, after: "p-clinic", t: "Week 6 to 8", e: "Discs nearly flat. Levonorgestrel intrauterine device." },
  { phase: 5, after: "p-clinic", t: "Month 3", e: "Sinuses partly open again. Antibodies negative a second time." },
  { phase: 5, after: "p-clinic", t: "Month 6", e: "Warfarin stopped, levetiracetam tapered. Back at work." },
  { phase: 5, after: "p-clinic", t: "Month 7", e: "Lupus anticoagulant negative. Plan for a next pregnancy: enoxaparin from the first test to six weeks after the birth." }
]

});
