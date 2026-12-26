/* Notes, medication record and timeline of the mg case. Values: dossiers/mg.facts.md. No note before phase 4 names the diagnosis. */
CASEPACK({ id: "mg",

notes: [
{
  id: "n-outside", phase: 1, title: "Earlier records (2 scanned documents)", author: "Hospital · family medicine", time: "Day −50 to Day −30",
  body: `<p><b>1. DISCHARGE SUMMARY, first admission, Day −50 to Day −48</b></p>
<p><b>Principal diagnosis:</b> Transient ischemic attack, probably posterior circulation.</p>
<p><b>Course:</b> 71-year-old man with hypertension and high cholesterol, sudden slurred speech and facial weakness at a family dinner. NIHSS 2 at 20:35 (face 1, dysarthria 1), 0 at 23:50. CT head and CT angiogram of head and neck: no hemorrhage, no occlusion, mild carotid plaque. Not treated with a thrombolytic: mild, not disabling, improving. Passed a swallow screen at 23:55. MRI brain next morning: no diffusion restriction, mild age-related white-matter change. Echo: EF 60 to 65%, no thrombus, left atrium normal, bubble study negative. Telemetry 36 h: sinus rhythm. LDL 118 mg/dL, HbA1c 5.6%. ABCD2 score 5 (age 1, blood pressure 1, speech without weakness 1, duration 60 minutes or more 2, diabetes 0).</p>
<p><b>Exam on both morning rounds:</b> Normal. Speech clear, face symmetric, strength 5/5.</p>
<p><b>Discharge drugs:</b> Aspirin 81 mg and clopidogrel 75 mg daily for 90 days (loading dose 300 mg given at 00:10 on Day −49). Atorvastatin raised from 20 to 40 mg. Metoprolol and tamsulosin unchanged.</p>
<p><b>Follow-up:</b> 14-day patch monitor, applied before discharge. Family medicine in one week. Return for any new symptom.</p>
<p><i>The ambulance run sheet of that evening is not in the hospital record; it belongs to the ambulance service.</i></p>
<p><b>2. FAMILY MEDICINE, Day −41 (Monday), 08:30</b><br>
Hospital follow-up. Feels well this morning. Wearing the patch monitor. Speech, face, eye movements, strength, gait: normal. BP 138/80, weight 85.5 kg (88.5 at the visit ten weeks ago; “eating less meat”). Mentions double vision when he drives home at night. <b>Plan:</b> continue aspirin, clopidogrel, atorvastatin. See an optometrist for the double vision.<br>
<i>Added Day −30:</i> monitor report: sinus rhythm for 14 days, no atrial fibrillation, longest pause 1.9 s.</p>`
},
{
  id: "n-fax", phase: 2, title: "Two records that came by fax", author: "Ambulance service · optometry", time: "Day 0 · 17:20 and 19:40",
  veil: "Asked for at 17:05, after the examination. Write down what you expect them to say before you open them.",
  body: `<p><i>Neurology asked the ambulance service and the optometrist for their records at 17:05. The run sheet came at 17:20, the eye record at 19:40.</i></p>
<p><b>1. AMBULANCE RUN SHEET, Day −50 (Saturday)</b><br>Call 19:32 · on scene 19:44 · left scene 20:00 · hospital 20:21</p>
<p><b>Dispatched for:</b> 71 M, possible stroke.<br>
<b>Found:</b> Sitting at the kitchen table at a birthday party, chin in his hand. Slurred speech since about 19:10, “got worse all evening” per son. Last seen well 19:00. Alert, answers correctly, words right but thick and through the nose. Denies headache, dizziness, numbness. One glass of beer at 17:00.<br>
<b>Vitals:</b> BP 158/88, HR 82 regular, RR 18, SpO₂ 96% room air, glucose 112.<br>
<b>Stroke screen:</b> Smile weak on both sides, slightly more on left. No arm drift. Speech slurred. 2 of 3 positive, stroke alert called at 19:52.<br>
<b>Other:</b> Both eyelids half closed, L lower than R. States he is not sleepy.<br>
<b>En route:</b> IV 18 G right forearm, sinus rhythm. Pt kept eyes closed during transport, 21 min, did not want to talk (“saving my voice”). On arrival lids open, speech clearer. Told the receiving RN.<br>
J. Kowalczyk, paramedic</p>
<p><b>2. OPTOMETRY RECORD, Day −33 (Tuesday), 16:45</b></p>
<p><b>Complaint:</b> Double vision, evenings, about 7 weeks. Television and night driving.<br>
<b>Findings:</b> 20/25 each eye. Pupils equal, reactive. Eyes drift apart, distance: 4 prism diopters at 16:50, 8 at 17:00, 2 at 17:10 after he waited in the dark room. Sometimes a vertical part, sometimes none. Left upper lid 2 mm lower at the end of the visit than at the start. Lenses, pressures and retina normal.<br>
<b>Impression:</b> Exodeviation, <b>readings do not repeat</b>. Cannot prescribe prism on this.<br>
<b>Plan:</b> New distance glasses. Asked him to come back on a morning, rested, for repeat measurement. He did not return (second hospital visit in between).</p>`
},
{
  id: "n-triage", phase: 1, title: "Emergency department nursing triage", author: "Triage RN", time: "Day 0 · 07:12",
  body: `<p><b>Arrival:</b> 07:05, private car, with son. ESI 2.</p>
<p><b>Chief complaint:</b> “My tongue is thick and I’m seeing two of everything. Again.”</p>
<p><b>History:</b> Woke at 06:15 with slurred speech and double vision. Went to bed 22:30 and was himself, slept in a recliner because of cough. Third visit for this in two months, told “small strokes” both times. Cough and low fever since Wednesday, on two antibiotics from Friday. Taking aspirin and clopidogrel, no missed doses.</p>
<p><b>Vitals 07:12:</b> T 37.6 °C, HR 78, BP 152/84, RR 20, SpO₂ 95% room air, pain 0/10. Glucose 110 mg/dL.</p>
<p><b>Stroke screen:</b> Face positive, speech positive, arms negative. Stroke alert 07:16, canceled by the emergency physician 07:38 (last known well 22:30, NIHSS 2, not disabling).</p>
<p><b>General:</b> Walked in without help. Sits with his eyes closed and his chin in his hand. Short sentences. Appears anxious.</p>
<p><b>Allergy:</b> Penicillin (rash as a child).<br><b>Home drugs:</b> List in the wallet, copied to the chart. Supplements: not asked.</p>
<p><b>Swallow screen 08:05:</b> Three sips of water from a cup, no cough, voice unchanged. PASSED. Cleared for tablets and diet.</p>
<p><b>Safety:</b> Fall risk moderate (double vision). Lives with family. Feels safe at home.</p>`
},
{
  id: "n-hp", phase: 1, title: "Hospital Medicine admission history and physical", author: "Dr. Feld, Hospital Medicine attending", time: "Day 0 · 10:40",
  body: `<p><b>Chief complaint:</b> Slurred speech and double vision, third episode.</p>
<p><b>HPI:</b> 71-year-old right-handed retired machinist with hypertension and hyperlipidemia. Admitted here seven weeks ago with sudden dysarthria and facial weakness, NIHSS 2, back to normal by midnight. Returned three weeks ago with dysarthria and diplopia, normal by 00:40, discharged from the emergency department. CT, CT angiography, MRI with diffusion (twice), echo with bubble study and a 14-day patch monitor were unrevealing. Treated as TIA with aspirin, clopidogrel and a higher statin dose. He reports perfect adherence.</p>
<p>Today he woke at 06:15 with the same symptoms, milder than the first time by his son’s account. Outside any treatment window and not disabling. Already improving when I saw him. He denies headache, vertigo, limb weakness, numbness and visual loss. He feels tired in the evenings, “for a couple of months”, and puts it down to his age.</p>
<p>Four days of cough with yellow sputum and temperature to 38.1 °C after his grandson had a cold. Started azithromycin (urgent care) and levofloxacin (covering physician, because of the penicillin allergy) on Friday. Slept in a chair last night because of the cough.</p>
<p><b>Past history:</b> Hypertension, hyperlipidemia, enlarged prostate, inguinal hernia repair. <b>Allergy:</b> penicillin (rash). <b>Social:</b> widower, lives with son’s family, former smoker (15 pack-years). <b>Family:</b> father had a stroke at 78.</p>
<p><b>Medications:</b> Aspirin 81 mg, clopidogrel 75 mg, metoprolol succinate 50 mg, atorvastatin 40 mg, tamsulosin 0.4 mg, azithromycin 250 mg, levofloxacin 750 mg.</p>
<p><b>Review of systems:</b> Positive for fatigue, cough, 10 lb weight loss (“my daughter-in-law’s cooking”). Otherwise negative.</p>
<p><b>Examination 09:55:</b> T 37.4, HR 74, BP 146/80, RR 20, SpO₂ 95% on room air. Comfortable in bed. Rhonchi, clear with cough. Heart regular, no murmur. Alert, oriented. Mild dysarthria, no aphasia. Slight flattening of the left nasolabial fold when he smiles. Pupils equal. Eye movements full on brief testing, no diplopia at present. Strength 5/5 in all four limbs, no drift. Sensation intact. Gait steady. NIHSS 2 in the emergency department, 1 now.</p>
<p><b>Data:</b> CBC and chemistry normal, magnesium 1.7. Troponin and NT-proBNP normal. Procalcitonin 0.08. LDL 61. ECG sinus rhythm, QTc 438 ms. CT head: no acute abnormality. CT angiogram: patent vertebral and basilar arteries, carotid plaque under 50%. Chest film: no consolidation. Respiratory PCR sent.</p>
<p><b>Assessment and plan</b></p>
<p><b>1. Recurrent transient dysarthria and diplopia, most consistent with posterior circulation TIA, third event, now on dual antiplatelet therapy.</b> Stereotyped, vascular risk factors, resolves within hours. Two negative MRIs do not argue against TIA. Breakthrough on two antiplatelet drugs raises concern for an embolic source that has not been found. MRI brain today. Telemetry. Continue aspirin, clopidogrel, atorvastatin. Neurology: does he need a transesophageal echo and an implantable loop recorder? Cardiology can do the echo tomorrow at 10:00. Consider a thrombophilia panel.<br>
<b>2. Acute bronchitis, low-grade fever, no infiltrate.</b> Continue levofloxacin (IV while his intake is poor) and azithromycin to complete five days. Narrow when the PCR is back.<br>
<b>3. Electrolytes.</b> Magnesium 1.7: replace by the telemetry protocol, goal above 2.0 (potassium above 4.0).<br>
<b>4. Hypertension.</b> Continue metoprolol. Accept up to 180 systolic today.<br>
<b>5. Prostate.</b> Tamsulosin.<br>
<b>6. General.</b> Cardiac diet, thin liquids (passed swallow screen). Enoxaparin 40 mg. Full code.</p>
<p>Discussed with the patient and his son, who agree.</p>`
},
{
  id: "n-rn", phase: 1, title: "Nursing note, 7 West, day shift", author: "Tomasz Wilk, RN", time: "Day 0 · 16:30",
  body: `<p><b>09:45</b> Arrived from the ED by stretcher. Oriented to the room. Asks for the head of the bed to stay up. Son with him.</p>
<p><b>10:20</b> Morning tablets with applesauce, one at a time, slowly. Levofloxacin started 10:30, finished 12:00.</p>
<p><b>11:40</b> Magnesium sulfate 2 g IV over one hour by protocol, finished 12:40. No flushing.</p>
<p><b>12:45</b> Lunch. Coughed hard after two mouthfuls of water, sat forward, recovered. Ate the mashed potato and left the chicken: “too much work”. Arms heavy, could not hold the fork for long. Told the team at 13:00; they put it down to the bronchitis.</p>
<p><b>13:10</b> To MRI. <b>Technologist’s comment on the return slip:</b> “Unable to lie flat more than about 10 min. Taken out twice to sit up and cough. Finished with a 30° wedge. FLAIR repeated for motion.”</p>
<p><b>14:05</b> Back. Worn out. Eyes half shut, left more than right. Speech thick. Slept from 14:10 with the bed up.</p>
<p><b>15:30</b> Woke by himself. Speech normal, smile normal, NIHSS 0. Told Dr. Feld that he had cleared.</p>
<p><b>15:45</b> On the telephone with his sister, 20 minutes. <b>16:15</b> NIHSS 2, lids coming down.</p>
<p><b>16:20</b> Dr. Feld at the desk, has paged neurology.</p>
<p><b>Concerns:</b> 1. I do not trust the swallow screen from this morning. Holding thin liquids until somebody looks. Asked speech-language pathology to come before they leave at 18:30. 2. He counts his words and stops in the middle of a sentence. Rate 22. 3. Please look at him yourselves before the end of the shift; the day has not been one line.</p>`
},
{
  id: "n-neuro", phase: 2, after: "p-dispo", veil: "The consult note states the answer to the page and the plan for the night. Write down your own first.", title: "Neurology consultation", author: "Dr. Okafor (resident), Dr. Haddad (attending)", time: "Day 0 · 18:10",
  body: `<p><b>Question:</b> Transesophageal echo and loop recorder for a third TIA?</p>
<p><b>Answer:</b> No. This is not TIA. He has weakness that comes with use and leaves with rest, in muscles supplied by many nerves on both sides, and it has reached his throat and his breathing. He should not spend the night on the ward.</p>
<p><b>History.</b> Twelve weeks of double vision, at first after 20:30, now from about 15:00 (he keeps a log). Lids droop after supper, the left first. He stops halfway through steak and holds his jaw; 4.5 kg lost. His voice turns nasal after 20 minutes on the telephone. He shaves with an elbow on the sink. Until today every morning was normal. Both earlier emergency visits came at the end of long evenings of talking, built up over one to two hours, and cleared while he lay with his eyes closed. Paramedics recorded both lids half closed. On Friday he took the first doses of azithromycin and levofloxacin; on Saturday his lids were down by 15:00, water came back through his nose, and he slept in a recliner because he cannot lie flat. Today at 11:40 he received 2 g of magnesium IV and at lunch could hardly hold a fork. At home he also takes magnesium oxide and a glass of tonic water every night. No pain, numbness, vertigo, dry mouth or constipation.</p>
<p><b>Examination 16:50 to 18:00.</b> Alert, language normal. <b>Lids:</b> opening right 9, left 7 mm; after 60 seconds of up-gaze 6 and 4; lifting the left lets the right fall; lid twitch on the left. Two minutes of rest: left 4 to 6 mm. Two minutes of ice: left 4 to 8 mm. <b>Eyes at 17:05:</b> left adduction −2, right elevation −1. <b>At 17:50:</b> left adduction −1, right elevation full, right abduction −1. Pupils 3 to 2 mm, brisk. <b>Face and throat:</b> eye closure 4−, transverse smile, jaw closure 4−, palate tires, speech nasal by a count of 45, cough and wet voice after 20 mL of water. Tongue normal. <b>Strength:</b> neck flexion 3, deltoids 5 falling to 4− after 30 lifts and back to 5− after two minutes, finger extension 4+, hip flexion 5. No wasting or fasciculation. Reflexes 2+, unchanged after effort; plantars flexor. Sensation, coordination, gait normal. NIHSS 3.</p>
<p><b>Breathing at 17:00:</b> rate 22, SpO₂ 95% on room air. FVC 1.90 L (22.6 mL/kg, 42% of predicted), NIF −38, MEP +46 cmH₂O, breath count 14. Belly moves inward when he lies flat. Weak cough. PCO₂ 41.</p>
<p><b>Localization.</b> <i>Hemispheres:</i> language is normal, and both sides of the face and jaw are weak. <i>Brainstem:</i> it would take several lesions that spare pupils, sensation, coordination and long tracts, and that move within 45 minutes. <i>Nerves:</i> five pairs at least, with normal pupils and reflexes, recovering in two minutes. <i>Motor neuron:</i> no wasting, twitching or brisk reflexes. <i>Muscle:</i> fits the distribution, not the recovery with rest and cold. What remains is the <b>neuromuscular junction</b>. Normal pupils, no dryness, and normal reflexes that do not grow after effort favor its muscle side.</p>
<p><b>Differential.</b></p>
<ul><li><b>Acquired autoimmune disorder of the junction, muscle side:</b> by far the most likely.</li>
<li><b>Infection and drugs</b> (levofloxacin, azithromycin, magnesium): the reason for this week, not for twelve weeks.</li>
<li><b>Lambert-Eaton syndrome:</b> strong legs, reflexes present, no dry mouth. Unlikely.</li>
<li><b>Botulism:</b> normal pupils, too slow, and the family ate the same home-canned beans. Unlikely.</li>
<li><b>Bulbar ALS:</b> would explain speech and swallowing, not lids and eyes.</li>
<li><b>Inherited eye and throat muscle disease:</b> takes decades; his lids are level in a photograph from four years ago.</li>
<li><b>Posterior circulation TIA:</b> he has the risk factors, and three normal MRIs do not exclude it. The pattern does.</li></ul>
<p><b>Recommendations</b></p>
<p><b>1. Stop now:</b> levofloxacin, azithromycin, the magnesium protocol, magnesium oxide, tonic water. PCR shows rhinovirus, procalcitonin is 0.08, the film is clear: no antibiotic tonight. Ceftriaxone if a bacterial pneumonia declares itself.<br>
<b>2. Do not give</b> aminoglycosides, IV magnesium, IV beta-blockers, or a sedative for restlessness. If he is restless, measure his breathing.<br>
<b>3. ICU tonight.</b> If declined: step-down, FVC, NIF and breath count every 2 hours by face mask, end-tidal CO₂, suction in the room. Their call limit of 1.5 L is 17.9 mL/kg in an 84 kg man, below the 20 mL/kg they quote; we have asked for <b>1.7 L</b> (20 mL/kg), NIF weaker than −30, PCO₂ above 45, a fall of more than 15% between two measurements, or secretions he cannot clear.<br>
<b>4. Nothing by mouth,</b> tablets included.<br>
<b>5. Blood before treatment:</b> antibody panel for disorders of the junction, immunoglobulins, CK, TSH, hepatitis B and C, HIV, tuberculosis test, TPMT, NUDT15. Do not wait for results.<br>
<b>6. Immune globulin</b> 0.4 g/kg (33.6 g) daily for 5 days, first dose tonight when IgA is back. It works in days and will not carry him through the night. Plasma exchange if he cannot have it or does not respond.<br>
<b>7. No steroid tonight:</b> it can make him weaker first, and he has no reserve. No trial of a drug that boosts transmission either: it also makes saliva.<br>
<b>8.</b> Stop clopidogrel. Aspirin stays during immune globulin. Halve metoprolol, do not stop it abruptly.<br>
<b>9.</b> Nerve stimulation study on Tuesday, proximal and distal. CT of the chest once his airway is secure.<br>
<b>10.</b> Cancel the transesophageal echo, the loop recorder and the thrombophilia tests.</p>
<p>Discussed with Dr. Feld at 17:55, who has stopped the three drugs.<br>Dr. Okafor</p>
<p><b>Attending addendum, 18:55.</b> Seen with the resident. I repeated the ice test: again 4 to 8 mm. I agree. The ICU has declined for now, so step-down with the limits above. He told us in front of his son: “A machine for a week or two, yes. If I would not come home, no.” Erik Lindqvist is his health care proxy (form in the chart). I want to hear the 21:00 numbers whatever they are.<br>Dr. Haddad</p>`
},
{
  id: "n-pharm", phase: 2, after: "p-sign", veil: "The pharmacist has listed what he was given this week. Make your own list first.", title: "Clinical pharmacist: medication review", author: "Priya Raman, PharmD", time: "Day 0 · 18:40",
  body: `<p><b>Asked by neurology:</b> Which drugs in the last week could weaken transmission between nerve and muscle, when were they given, and what is safe?</p>
<p><b>Sources:</b> Medication record, wallet list, call to the community pharmacy 18:05, patient and son.</p>
<p><b>What he has had</b></p>
<ul><li><b>Azithromycin:</b> 500 mg Friday 12:00, 250 mg Saturday 08:00, 250 mg today 10:20. Can weaken transmission. Stays in the tissues for days after the last dose.</li>
<li><b>Levofloxacin:</b> 750 mg Friday 18:30, Saturday 18:30, today 10:30 IV. The label carries a boxed warning about worsening weakness in one group of disorders of the junction. Cleared by the kidneys; his are normal (creatinine 0.94, eGFR 87).</li>
<li><b>Magnesium sulfate:</b> 2 g IV today 11:40 to 12:40, given by protocol for a level of 1.7 mg/dL, which is <b>inside</b> our reference range (1.7 to 2.4). Level at 17:20: 2.6. Magnesium reduces the release of transmitter from the nerve ending.</li>
<li><b>Magnesium oxide</b> 400 mg at bedtime for about nine weeks, and <b>tonic water</b> (quinine) nightly. Neither was on the admission list. Small effect each, in the same direction.</li>
<li><b>Metoprolol succinate</b> 50 mg daily for years. Weak evidence of harm. Do not stop at once.</li>
<li><b>Iodinated contrast</b> 75 mL at 07:56 for the CT angiogram. Weak evidence; mentioned for completeness.</li>
<li><b>Atorvastatin</b> 40 mg. Rare reports only. May continue.</li></ul>
<p><b>Two problems that nobody chose.</b> Azithromycin and levofloxacin came from two prescribers six hours apart; the second was added, not substituted. And the magnesium order came from a telemetry order set, without a person deciding that he needed it. QTc has gone from 438 to 468 ms on the pair of antibiotics, one more reason to stop them.</p>
<p><b>Penicillin label:</b> Spots at age 6, no other detail. He took cephalexin for ten days twelve years ago. Low risk. <b>Ceftriaxone is acceptable</b> if he needs an antibiotic. Doxycycline is a second choice.</p>
<p><b>Immune globulin:</b> 10% product without sucrose, 33.6 g (336 mL) daily for 5 days, 168 g in all. Start at 42 mL/h for 30 minutes, then 84, at most 100 mL/h because of his age and vessels. IgA pending; I will release it by telephone. Acetaminophen before the dose if needed. No diphenhydramine: it sedates.</p>
<p><b>Done:</b> Three orders discontinued with Dr. Feld at 17:55. Telemetry electrolyte protocol removed. Alert placed in the record: “Disorder of neuromuscular transmission: call pharmacy before any new antibiotic, sedative, magnesium, antiarrhythmic or muscle relaxant.” Tablets changed to tube or IV forms, or held.</p>`
},
{
  id: "n-icu", phase: 3, after: "p-watch", veil: "The intensive care note carries the numbers of the first hours in the unit.", title: "Medical ICU admission note", author: "Dr. Moreau (attending), Dr. Ashworth (night resident)", time: "Day 0 · 22:05, addendum 23:10",
  body: `<p><b>Reason:</b> Falling vital capacity in a man with a suspected disorder of neuromuscular transmission.</p>
<p><b>Course:</b> 71 M, three visits in two months for evening dysarthria and diplopia, called TIA until this afternoon. FVC 1.90 L at 17:00, 1.75 L at 19:00, 1.50 L at 21:00 (17.9 mL/kg). NIF −38, −35, −31. MEP +46, +42, +37. Moved from step-down at 21:35. We were asked at 18:20 and judged that he did not need us yet. He does now.</p>
<p><b>Examination 21:50:</b> 37.3 °C, 84, 156/86, 24, 94% on room air, 2 L started. Upright, chin on hand. Phrases of four words. Lids cover half the pupils. Neck flexion 3/5. Swallows his saliva with effort; suctioned once. Quiet left base. No fever. Awake, exact, asks what each alarm means.</p>
<p><b>Assessment:</b> Neuromuscular respiratory failure in the making. Oxygen is not the problem; moving air and clearing the mouth are.</p>
<p><b>Plan:</b></p>
<ul><li>FVC, NIF, breath count every 2 hours and with any change. End-tidal CO₂ continuous.</li>
<li>Head of bed 45°, suction in his own hand, nothing by mouth.</li>
<li>Anesthesia (Dr. Sandoval) told at 21:45: possible difficult night, not a difficult airway. No muscle relaxant without a call to them.</li>
<li>Immune globulin 33.6 g when IgA is back. Enoxaparin given 18:00.</li>
<li>Intubate for: secretions he cannot clear, PCO₂ rising on support, FVC under 15 mL/kg and falling, exhaustion. Do it early and planned, not as an emergency.</li>
<li>Full code. Proxy: son Erik, telephone on the board.</li></ul>
<p>Dr. Moreau</p>
<p><b>Addendum 23:10.</b> FVC 1.35 L, NIF −27, end-tidal CO₂ 47. IgA 212 mg/dL, normal; immune globulin released. At 23:02 I ordered lorazepam 0.5 mg IV because he was restless and pulling at the leads. The nurse, Grace Adeyemi, asked me to look at the 23:00 numbers first. She is right: he is restless because he is short of air. Order canceled at 23:08, dose not given. Sat him higher, suctioned, fan on his face; calmer.<br>Dr. Ashworth</p>
`
},
{
  id: "n-night", phase: 3, after: "p-tube", veil: "What the night resident wrote between one and three in the morning, and what she decided.", title: "Night addenda, Medical ICU", author: "Dr. Ashworth (night resident), Dr. Moreau", time: "Day 1 · 01:30 and 02:50",
  body: `<p><b>Addendum 01:30.</b> Immune globulin running since 00:20. Since 01:00 saliva pools in the throat and he needs suction every 10 to 15 minutes. 01:20: FVC 1.20 L (14.3 mL/kg, down 37% since 17:00), NIF −24, MEP +28, breath count 7. Rate 28, belly moving inward now even at 45°. Gas on 2 L: 7.33, PCO₂ 52, PO₂ 66, HCO₃ 27. Film: small left basal atelectasis, low volumes, no consolidation.<br>
Discussed with Dr. Moreau, Dr. Haddad and Dr. Sandoval. Two choices: tube now, or a short trial of BiPAP. Against the trial: PCO₂ is already above 45 and he cannot clear his mouth. For it: he is awake and cooperative, and a mask might spare him a week on a ventilator. He wants to try. <b>BiPAP 10/5, FiO₂ 0.35, from 01:30, anesthesia in the unit, stop at 03:00 at the latest,</b> or earlier if PCO₂ rises, saturation stays under 90%, or he cannot keep the mask on.<br>Dr. Ashworth</p>
<p><b>Addendum 02:50.</b> 75 minutes of BiPAP, now 12/5. Tidal volumes 280 to 320 mL. He has taken the mask off eight times to be suctioned. Rate 30, heart rate 108, 168/92, 93% on FiO₂ 0.35. Gas 02:45: 7.30, PCO₂ 57, PO₂ 71. The trial has failed on two of the three points. <b>We will intubate now,</b> while he is awake and stable. He nodded, and wrote “OK. Tell Erik.” Erik called at 02:55 and agrees.<br>Dr. Ashworth, Dr. Moreau at the bedside</p>`
},
{
  id: "n-intub", phase: 3, after: "p-tube", veil: "The airway note says what was prepared and what was used.", title: "Airway procedure note", author: "Dr. Sandoval, anesthesiology", time: "Day 1 · 03:25",
  body: `<p><b>Procedure:</b> Endotracheal intubation, urgent, planned. <b>Place:</b> Medical ICU bed 11. <b>Time of tube:</b> 03:10.</p>
<p><b>Indication:</b> Hypercapnic respiratory failure from neuromuscular weakness, secretions not cleared, BiPAP trial failed after 75 minutes.</p>
<p><b>Consent:</b> Patient (nod, written “OK”). Son by telephone 02:55.</p>
<p><b>Airway assessment:</b> Mouth opening three fingers, own teeth, Mallampati 2, neck supple. Uneventful general anesthesia six years ago. Last meal 12:45; nothing by mouth since the water test at 18:00.</p>
<p><b>Drug plan and why:</b> In a disorder of the neuromuscular junction the response to relaxants is not the usual one: succinylcholine may do too little, and the ordinary dose of rocuronium may last for hours. He is already weak, and his jaw offers no resistance. Plan: no relaxant. Rocuronium 25 mg (0.3 mg/kg) and sugammadex 200 mg drawn up and labeled in case of a bad view. Not used.</p>
<p><b>Technique:</b> Head up 30°, suction, BiPAP 12/5 with FiO₂ 1.0 for 4 minutes, SpO₂ 99%. Fentanyl 50 µg and etomidate 20 mg IV. Video laryngoscope, full view of the cords, 8.0 mm tube, first attempt, 22 seconds. Fixed at 23 cm at the teeth. End-tidal CO₂ 58 mmHg on the first breath, 41 after ten minutes. Breath sounds equal, less at the left base. Lowest SpO₂ 95%.</p>
<p><b>After:</b> BP 92/54 at 03:14, phenylephrine 100 µg twice, 108/62 at 03:25. Immune globulin paused 03:05 to 03:25. Nasogastric tube 16 Fr. Film 03:30: tube tip 4 cm above the carina, gastric tube in the stomach, left basal atelectasis, no pneumothorax. Gas 04:10 on FiO₂ 0.50: 7.42, PCO₂ 39, PO₂ 142.</p>
<p><b>Ventilator:</b> 450 mL (6 mL/kg of predicted weight) × 14, PEEP 5. Propofol at a low rate; he should be awake enough to write.</p>
<p><b>Complications:</b> Brief low blood pressure, treated.</p>
<p><b>For the next team:</b> Easy laryngoscopy, grade 1 view, no relaxant needed. Before anybody takes the tube out: strength first, then secretions, then a leak around the cuff.</p>`
},
{
  id: "n-family", phase: 3, after: "p-family", veil: "What the family was told the next morning.", title: "Family meeting", author: "Dr. Haddad (neurology), Dr. Moreau (ICU)", time: "Day 1 · 10:30",
  body: `<p><b>Present:</b> Mr. Lindqvist (awake on the ventilator, writing on a board), his son Erik, daughter-in-law Joanna, sister Karin by telephone, Grace Adeyemi RN, unit social worker. 35 minutes, in his room at his request.</p>
<p><b>What they knew:</b> Erik: “He had a stroke, and then the bronchitis went to his lungs.”</p>
<p><b>What we said:</b></p>
<ul><li>We do not think he had strokes, this time or before. Three brain scans are normal, and what matters more, a stroke does not go away every night and come back every afternoon.</li>
<li>The signal from his nerves reaches his muscles too weakly. The muscles start well and run out: first the lids, then jaw and voice, last night the breathing.</li>
<li>We think his own immune system is causing it. A blood test will tell us in three to five days. We are not waiting for it.</li>
<li>The cold, both antibiotics and the magnesium probably pushed him over. The drugs are stopped.</li>
<li>The treatment started last night works over days. We expect one to three weeks on the ventilator; some people need longer. He may lose a little more strength in the next days. The ventilator covers that.</li>
<li>Tomorrow there will be a nerve test at the bedside and a CT of the chest, which everyone with this kind of illness gets.</li></ul>
<p><b>Erik:</b> “I gave him both boxes. I put them next to his plate.” We told him that two doctors had written for them, that a computer had checked them, and that nobody knew then what his father had. He did what he was asked to do.</p>
<p><b>Karin:</b> “So it wasn’t a cold, on Sundays.” No.</p>
<p><b>Mr. Lindqvist wrote:</b> “HOW LONG?” then “CLOCK WHERE I CAN SEE IT”. A wall clock was moved. He confirmed what he said yesterday: ventilator for weeks, yes; if he would not come home, no.</p>
<p><b>Decisions:</b> Full treatment. Full code. Proxy Erik. We meet again on Day 7, or earlier if he is not improving. If he is still ventilated at two weeks we will talk about a tracheostomy before it is urgent.</p>
<p><b>Support:</b> Letter for Erik’s employer. Theo may visit; child-life worker offered. The family will bring glasses, his notebook and the crossword.</p>`
},
{
  id: "n-prog", phase: 4, after: "p-course", veil: "The progress notes name the disease and the result of every test.", title: "Neurology progress notes, Day 2 to Day 10", author: "Dr. Okafor, Dr. Haddad", time: "Day 2 to Day 10",
  body: `<p><b>DAY 2 (Tuesday), 16:30.</b> Awake, writes full sentences. VC 1.00 L (11.9 mL/kg), NIF −22. Lids 6 and 4 mm, neck flexion 2/5, deltoids 4−. Suction hourly.<br>
<b>Nerve stimulation 10:00:</b> 3 Hz, right trapezius: the fourth response is 24% smaller than the first; after ten seconds of effort the loss is 6%, three minutes later 27%. Right hand muscle 7%, within normal limits. Resting amplitudes and conduction normal. No increase after effort. The face could not be recorded because of the tube tape.<br>
<b>CT chest with contrast 11:40:</b> lobulated mass in front of the aortic arch, 3.1 × 2.3 × 2.8 cm, fat planes kept, no sign of invasion. Left basal atelectasis.<br>
<b>Assessment:</b> <b>Myasthenia gravis, generalized, in crisis (MGFA class V),</b> now supported by the bedside, the cold, and physiology. The mass is a thymoma until shown otherwise. Immune globulin dose 2 of 5 given.<br>
<b>Plan:</b> Continue. Thoracic surgery has seen him. No biopsy. Watch for worsening after contrast: none so far. No steroid yet.<br>
<b>Evening addendum:</b> 38.4 °C at 19:00, thicker secretions. Film unchanged. Cultures of blood and tracheal aspirate, then ceftriaxone 2 g IV daily.</p>
<p><b>DAY 4 (Thursday), 15:00.</b> VC 1.25 L, NIF −28. On pressure support. No fever since yesterday. Aspirate: <i>Haemophilus influenzae</i>, susceptible; blood cultures negative.<br>
<b>Antibodies (14:10):</b> acetylcholine receptor binding 14.2 nmol/L (below 0.4), blocking 48%, modulating 78%, striational 1:1,920. MuSK not run, as the lab stops when these are positive. CK 98, TSH 1.9.<br>
<b>Assessment:</b> The result confirms what we have been treating since the first night. The level says nothing about severity and will not be used to follow him. Striational antibodies fit a thymoma.<br>
<b>Plan:</b> “TIA” removed from the problem list and “myasthenia gravis with thymoma” entered, with the drug alert.</p>
<p><b>DAY 6 (Saturday), 11:00.</b> Immune globulin finished yesterday, 168 g. VC 1.55 L (18.5 mL/kg), NIF −35. Breathing trial stopped at 40 minutes: rate 34, throat full. He is annoyed; we are not. Lids 8 and 6 mm, neck flexion 4−. Creatinine 0.96. No headache, no clot.<br>
<b>Plan:</b> He gains 0.10 to 0.15 L a day. If he stalls below 20 mL/kg by Day 8 we add plasma exchange. Metoprolol taper finished; losartan 50 mg started.</p>
<p><b>DAY 8 (Monday), 17:00.</b> Trial of 120 minutes passed, VC 1.95 L (23.2 mL/kg), NIF −44, suction every 4 hours, leak around the cuff. <b>Extubated 10:20</b> to high-flow oxygen. First words: “What time is it?”<br>
<b>Pyridostigmine 30 mg every 6 hours</b> by tube from 14:00. Not before: it makes saliva, and saliva was the problem.</p>
<p><b>DAY 9 (Tuesday), 10:30.</b> VC 2.00 L. Endoscopic swallow study: thickened liquids and minced food are safe, thin liquids are not yet.<br>
<b>Prednisone 20 mg</b> this morning, then up by 10 mg every four days to 50 mg. Why now and not on Day 0: steroids make many people with this disease weaker before they make them stronger, and the risk is higher with age and throat weakness. He now has the immune globulin behind him and a nurse at the door. Vital capacity twice a day for two weeks.</p>
<p><b>DAY 10 (Wednesday), 16:00.</b> Sat with Mr. Lindqvist and Erik for half an hour. Told him that he did not have strokes; that the disease has a name and a treatment; that the CT shows a growth in front of the heart, most likely one that surgery can cure; that he will need tablets for a long time; and that some drugs are dangerous for him. He asked: could the antibiotics have done it alone? Not alone; together with the infection and the magnesium they probably brought the crisis on. Would he have been found sooner if somebody had seen him at night? Yes. Can he sing? Probably, not this month. He asked to see the scan and wanted the size in thousandths of an inch.</p>`
},
{
  id: "n-thor", phase: 4, after: "p-ct", veil: "The surgeon answers three questions: biopsy, operation, and when.", title: "Thoracic surgery consultation", author: "Dr. Rao, thoracic surgery", time: "Day 2 · 15:20",
  body: `<p><b>Asked:</b> Anterior mediastinal mass in a ventilated man with myasthenia gravis. Biopsy? Surgery, and when?</p>
<p><b>Imaging, reviewed with radiology:</b> Lobulated soft-tissue mass in the prevascular space, 3.1 × 2.3 × 2.8 cm, in front of the aortic arch. A 2 mm line of fat is kept along its whole length, and it ends 1 cm below the left brachiocephalic vein without touching it. No calcified capsule, no pleural or pericardial nodules, no nodes, no effusion. Both halves of the diaphragm at normal height, so the phrenic nerves are probably free.</p>
<p><b>Impression:</b> Thymoma, clinically early stage, resectable. In a 71-year-old with proven myasthenia, lymphoma and germ cell tumor are remote. AFP, beta-hCG and LDH sent for completeness.</p>
<p><b>Recommendations:</b></p>
<ul><li><b>No needle biopsy.</b> It would open the capsule of a tumor that I can take out whole, and it would not change the plan.</li>
<li><b>Not now.</b> An operation in crisis buys a long time on the ventilator. I want him out of the ICU, eating, with a vital capacity that has been stable for weeks, and with a second course of immune globulin finished about a week before.</li>
<li><b>Target:</b> four to eight weeks from now. This tumor grows slowly; the month costs him nothing.</li>
<li><b>Operation:</b> removal of the tumor with the whole thymus and the fat between the phrenic nerves, by robot from the left side, with a sternotomy tray open in the room in case of bleeding from the vein.</li>
<li><b>Lowest steroid dose that keeps him strong</b> at the time of surgery, for wound healing.</li></ul>
<p>The operation is for the tumor. It may help the myasthenia, and I will not promise him that. I will come back and explain it to him when he can ask me questions.</p>
<p>Dr. Rao</p>
<p><b>Addendum, Day 3:</b> AFP 2.8 ng/mL (below 8.4), beta-hCG below 1 mIU/mL (below 2), LDH 186 U/L (125 to 220). Normal.</p>`
},
{
  id: "n-dc", phase: 4, after: "p-talk", veil: "The discharge summary is the whole admission in one page, diagnosis first.", title: "Discharge summary", author: "Dr. Okafor, Dr. Haddad, neurology", time: "Day 15 · 11:00",
  body: `<p><b>Admitted:</b> Day 0, Hospital Medicine. <b>Discharged:</b> Day 15, neurology, home with family.</p>
<p><b>Principal diagnosis:</b> Myasthenia gravis with acetylcholine receptor antibodies, generalized, myasthenic crisis.<br>
<b>Secondary:</b> Thymoma, 3.1 cm, not yet operated. Hypercapnic respiratory failure, ventilated Day 1 to Day 8. Rhinovirus bronchitis, then <i>Haemophilus influenzae</i> tracheobronchitis, treated. Hypertension. Hyperlipidemia. Enlarged prostate.<br>
<b>Removed from the problem list:</b> transient ischemic attack (Day −50, Day −21, Day 0).</p>
<p><b>Course.</b> Admitted for a third “TIA”. Neurology found fatigable weakness of lids, eyes, face, jaw, palate, neck and shoulders with normal pupils, reflexes and sensation, and an ice test of 4 to 8 mm. Vital capacity 1.90 L at 17:00 on Day 0 fell to 1.20 L by 01:20. A trial of BiPAP failed because of secretions, and he was intubated at 03:10. Triggers: rhinovirus infection, azithromycin and levofloxacin from Day −2, magnesium 2 g IV on Day 0. Immune globulin 168 g over five days. Extubated on Day 8. Pyridostigmine from Day 8, prednisone from Day 9. Moved to the neurology floor on Day 11.</p>
<p><b>Key results.</b> Nerve stimulation: trapezius −24%. Antibodies: binding 14.2 nmol/L, striational 1:1,920. CT chest: thymoma, no invasion. MRI brain: age-related change only. TPMT and NUDT15 normal. Hepatitis B and C, HIV and tuberculosis tests negative.</p>
<p><b>On the day of discharge.</b> 36.7 °C, 72, 134/76, 16, 97% on room air. Vital capacity 2.7 L, breath count 24. Lids 9 and 8 mm, double vision by evening. Neck flexion 4+, deltoids 4+ after 30 lifts. Walks the stairs. Eats a soft diet, thin liquids with chin tuck. MG-ADL 8. Weight 82.6 kg.</p>
<p><b>Medications</b></p>
<ul><li><b>New:</b> prednisone 30 mg every morning (40 mg from Day 17, 50 mg from Day 21); pyridostigmine 60 mg every 6 hours while awake, 30 minutes before meals; azathioprine 50 mg daily, to be raised in clinic; losartan 50 mg; pantoprazole 40 mg and calcium with vitamin D while on prednisone; atovaquone 1,500 mg daily against Pneumocystis.</li>
<li><b>Continued:</b> atorvastatin 40 mg, tamsulosin 0.4 mg.</li>
<li><b>Stopped:</b> clopidogrel and aspirin (given for TIAs he did not have), metoprolol, magnesium oxide, tonic water, azithromycin, levofloxacin.</li></ul>
<p><b>Drug card (in his wallet, on the refrigerator, at his pharmacy).</b> Avoid unless a neurologist agrees: quinolone and macrolide antibiotics, telithromycin, gentamicin and its relatives, IV magnesium and magnesium supplements, quinine and tonic water, botulinum toxin, IV beta-blockers, sedatives at night. Tell every anesthetist. Tell every doctor who writes a prescription.</p>
<p><b>Call or come back the same hour for:</b> choking, a voice that does not clear with rest, trouble lying flat, a breath count under 20, fever. Do not wait for the morning.</p>
<p><b>Follow-up.</b> Neuromuscular clinic Day 29. Thoracic surgery Day 24. Home speech and physical therapy. Blood count and liver tests every two weeks. No driving while he sees double.</p>
<p><b>Pending:</b> none.</p>`
},
{
  id: "n-clinic", phase: 4, after: "p-surgery", veil: "The first clinic visit, with the plan for the operation.", title: "Neuromuscular clinic, first visit", author: "Dr. Haddad", time: "Day 29 · 14:30",
  body: `<p>Appointment made in the afternoon on purpose. With his son.</p>
<p><b>Interval.</b> Two weeks at home. No choking, sleeps flat on one pillow. Reads the headlines aloud at breakfast and at supper. Steak still tires him. Double vision most evenings, less with a frosted lens. Prednisone 50 mg since Day 21: sleeps badly, eats well, no dip in strength at any step. Loose stools with pyridostigmine, better with food.</p>
<p><b>Examination 14:45.</b> BP 136/78, weight 83.8 kg. Lids 9 and 8 mm, falling to 8 and 6 after 60 seconds. Double after 15 seconds of right gaze. Eye closure 4+. Speech clear at 50. Neck flexion 4+, head lift 46 seconds. Arms held out 118 and 104 seconds. Reflexes normal. FVC 3.1 L (68% of predicted). <b>MG-ADL 5, QMG 13</b> (14 and 22 on Day 0).</p>
<p><b>Laboratory.</b> WBC 9.1, lymphocytes 1.0, liver tests normal, glucose 118 before breakfast, HbA1c 5.8%.</p>
<p><b>Assessment.</b> Generalized myasthenia with thymoma, improving, ready to be prepared for surgery.</p>
<p><b>Plan.</b></p>
<ul><li><b>Before the operation:</b> immune globulin 168 g over four days, Day 30 to 33. The last day happens to be the date of the clinic appointment he was given after his second emergency visit.</li>
<li><b>Operation:</b> Day 40, robotic, Dr. Rao. Vital capacity on Day 38; go if above 3 L and swallowing is safe. Pyridostigmine on the morning of surgery as usual. The anesthetist has the airway note from Day 1.</li>
<li><b>Prednisone:</b> stay at 50 mg until three weeks after surgery, then down by 5 mg every two weeks.</li>
<li><b>Azathioprine:</b> 100 mg from today, aiming at 200 mg (2.4 mg/kg). It takes most of a year to do its work, which is why it starts now.</li>
<li><b>Vaccines today:</b> inactivated influenza and pneumococcal conjugate. No live vaccines. Meningococcal vaccines only if he ever needs a complement inhibitor.</li>
<li><b>If this is not enough</b> after surgery: an FcRn blocker or a complement inhibitor. Not now; he is getting better.</li></ul>
<p>He brought the notebook. The column that used to say when he first saw double now has two blank days a week.</p>`
},
{
  id: "n-year", phase: 4, after: "p-clinic", veil: "One year later.", title: "Neuromuscular clinic, one year", author: "Dr. Haddad", time: "Day 365 · 16:00",
  body: `<p><b>Diagnosis.</b> Generalized myasthenia gravis, acetylcholine receptor antibody positive, with thymoma, one year after crisis.</p>
<p><b>Surgery, Day 40.</b> Robotic removal of tumor and thymus from the left side, 3 h 5 min, blood loss 40 mL, both phrenic nerves seen and spared. Rocuronium 25 mg with train-of-four monitoring, sugammadex 200 mg, tube out in the operating room. One night in the ICU, home on Day 43. <b>Pathology:</b> thymoma, WHO type B1, 3.1 × 2.3 × 2.8 cm, microscopic growth through the capsule (Masaoka-Koga IIa), margins clear by 3 mm, four nodes negative; pT1a pN0, stage I (TNM, 9th edition). Tumor board Day 47: complete resection, no radiotherapy, CT of the chest every year.</p>
<p><b>The year.</b> Prednisone lowered from Day 60. Day 92: MG-ADL 3, FVC 3.6 L. Day 170, on 10 mg, a head cold: double vision all day, nasal voice by evening, MG-ADL 6, vital capacity 3.4 L. He called on the first evening, as agreed. Prednisone back to 20 mg, no antibiotic, no hospital, better in three weeks. Since then a slower reduction to 5 mg.</p>
<p><b>Today, 16:00.</b> Drooping of the left lid and some double vision on a few evenings a month. Eats steak. Shaves with both elbows in the air. <b>MG-ADL 2, QMG 6.</b> FVC 3.9 L (86% of predicted). Reflexes normal. BP 132/76, weight 86.0 kg.</p>
<p><b>Drugs.</b> Prednisone 5 mg, azathioprine 200 mg, pyridostigmine 60 mg three times a day, losartan 50 mg, atorvastatin 40 mg, tamsulosin 0.4 mg.</p>
<p><b>Results.</b> CT chest: no recurrence. Blood count and liver tests normal. Bone density: mild osteopenia.</p>
<p><b>Assessment.</b> A good result. He still needs two immune drugs, and many people with a thymoma do for years. Surgery removed the tumor; it did not cure the myasthenia, and we had told him so.</p>
<p><b>Plan.</b> Prednisone 2.5 mg from next month, then stop if he stays well for three months. Azathioprine continues. CT of the chest yearly. Card renewed. The hospital has changed its telemetry order set: magnesium is no longer replaced when the level is inside the reference range, and pharmacy checks the record for disorders of neuromuscular transmission first.</p>
<p>He sang in the Advent concert, both halves. Karin came from Duluth. He says the second tenor was flat.</p>`
}
],

mar: [
  /* ---------- phase 1: up to the page ---------- */
  { phase: 1, med: "Iodinated contrast (iohexol 350) 75 mL IV", given: "Day 0 07:56", note: "CT angiogram of head and neck." },
  { phase: 1, med: "Aspirin 81 mg PO daily", given: "Day 0 10:20", note: "Home drug since Day −49." },
  { phase: 1, med: "Clopidogrel 75 mg PO daily", given: "Day 0 10:20", note: "Home drug since Day −49 (300 mg at 00:10, then 75 mg). Planned for 90 days." },
  { phase: 1, med: "Metoprolol succinate 50 mg PO daily", given: "Day 0 10:20", note: "Home drug for years." },
  { phase: 1, med: "Azithromycin 250 mg PO daily", given: "Home: Day −2 12:00 (500 mg) · Day −1 08:00 · Hospital: Day 0 10:20", note: "Urgent care, five-day pack. Continued on admission." },
  { phase: 1, med: "Levofloxacin 750 mg daily", given: "Home PO: Day −2 18:30 · Day −1 18:30 · Hospital IV: Day 0 10:30 to 12:00", note: "Added by a covering physician on the telephone (fever, penicillin label). IV while his intake is poor." },
  { phase: 1, med: "Magnesium sulfate 2 g IV over 60 min", given: "Day 0 11:40 to 12:40", note: "Telemetry electrolyte protocol, goal above 2.0 mg/dL. Level before the dose 1.7 (reference 1.7 to 2.4)." },
  { phase: 1, med: "Atorvastatin 40 mg PO nightly", given: "Home: Day −1 21:00 · due Day 0 21:00", note: "20 mg until Day −49." },
  { phase: 1, med: "Tamsulosin 0.4 mg PO nightly", given: "Home: Day −1 21:00 · due Day 0 21:00", note: "" },

  /* ---------- phase 2: the evening ---------- */
  { phase: 2, after: "p-sign", med: "STOPPED: levofloxacin, azithromycin, magnesium protocol, clopidogrel", given: "Day 0 17:55", note: "Neurology with Dr. Feld. Level of magnesium at 17:20: 2.6 mg/dL." },
  { phase: 2, after: "p-hidden", med: "Magnesium oxide 400 mg PO nightly (home, over the counter)", given: "Last dose Day −1 21:00", note: "Added to the home list by pharmacy at 18:05 and stopped. Also a glass of tonic water at bedtime." },
  { phase: 2, after: "p-dispo", med: "Enoxaparin 40 mg SC daily", given: "Day 0 18:00, then daily at 18:00", note: "Prevention of clots. Continues through immune globulin." },
  { phase: 2, after: "p-dispo", med: "Sodium chloride 0.9% IV 75 mL/h", given: "From Day 0 18:30", note: "While nothing by mouth." },
  { phase: 2, after: "p-dispo", med: "HELD: atorvastatin, tamsulosin", given: "Day 0 21:00", note: "Nothing by mouth, tablets included." },

  /* ---------- phase 3: the night and Day 1 ---------- */
  { phase: 3, med: "Oxygen, nasal, 2 L/min", given: "From Day 0 21:05", note: "Raises the saturation. Does not move air." },
  { phase: 3, med: "NOT GIVEN: lorazepam 0.5 mg IV", given: "Ordered Day 0 23:02, canceled 23:08", note: "For restlessness that was shortness of breath. Stopped by the bedside nurse’s question.", after: "p-watch" },
  { phase: 3, after: "p-night", med: "Immune globulin 10%, 33.6 g (0.4 g/kg) IV", given: "Dose 1 of 5: Day 1 00:20 to 04:35", note: "42 mL/h, then 84, then 100. Paused 03:05 to 03:25 for the airway." },
  { phase: 3, after: "p-tube", med: "Fentanyl 50 µg IV", given: "Day 1 03:07", note: "Intubation." },
  { phase: 3, after: "p-tube", med: "Etomidate 20 mg IV", given: "Day 1 03:08", note: "Intubation." },
  { phase: 3, after: "p-tube", med: "NOT GIVEN: rocuronium 25 mg, sugammadex 200 mg", given: "Drawn up Day 1 03:00", note: "In case of a poor view. No relaxant was needed." },
  { phase: 3, after: "p-tube", med: "Phenylephrine 100 µg IV", given: "Day 1 03:14 · 03:17", note: "Blood pressure 92/54 after induction." },
  { phase: 3, med: "Propofol 10 to 15 µg/kg/min IV", given: "From Day 1 03:16", note: "Light enough to write.", after: "p-tube" },
  { phase: 3, med: "Fentanyl 25 µg IV as needed", given: "From Day 1 06:10", note: "Discomfort from the tube. On the ventilator, small doses are safe.", after: "p-family" },
  { phase: 3, med: "Pantoprazole 40 mg IV daily", given: "From Day 1 06:00", note: "While he is ventilated and not eating.", after: "p-family" },
  { phase: 3, med: "Aspirin 81 mg by tube daily", given: "From Day 1 10:00", note: "Kept while he receives immune globulin.", after: "p-family" },
  { phase: 3, med: "Metoprolol tartrate 12.5 mg by tube twice daily", given: "From Day 1 20:00", note: "Half of the old dose, to taper. Hold for pressure under 100 or rate under 55.", after: "p-family" },
  { phase: 3, med: "Atorvastatin 40 mg by tube nightly", given: "From Day 1 21:00", note: "", after: "p-family" },
  { phase: 3, med: "Tube feeding, 1.2 kcal/mL", given: "From Day 1 14:00: 20 mL/h", note: "Nasogastric, 16 Fr. The goal is 65 mL/h.", after: "p-family" }
  ,{ phase: 4, med: "Through the week on the ventilator: pantoprazole, metoprolol 12.5 mg twice daily to Day 5, aspirin, atorvastatin, tube feeding at 65 mL/h from Day 3", given: "Day 1 to Day 8", note: "Propofol stopped Day 2 09:00. Losartan replaced the metoprolol on Day 6." },

  /* ---------- phase 4 ---------- */
  { phase: 4, med: "Immune globulin 10%, 33.6 g IV", given: "Doses 2 to 5: Day 2 00:25 · Day 3 00:20 · Day 4 00:30 · Day 5 00:20", note: "168 g in five days (2 g/kg). Creatinine 0.96 to 1.02." },
  { phase: 4, med: "Iodinated contrast (iohexol 350) 80 mL IV", given: "Day 2 11:42", note: "CT chest. No change in strength in the next 24 h." },
  { phase: 4, med: "Acetaminophen 650 mg by tube", given: "Day 2 19:15 · Day 3 02:00", note: "38.4 °C." },
  { phase: 4, med: "Ceftriaxone 2 g IV daily", given: "Day 2 21:00 to Day 6 21:00 (5 doses)", note: "Haemophilus influenzae in the tracheal aspirate. Tolerated in spite of the penicillin label." },
  { phase: 4, med: "Losartan 50 mg daily", given: "From Day 6 08:00", note: "Replaces metoprolol. Not a calcium channel blocker: those are on the caution list too." },
  { phase: 4, med: "Pyridostigmine 30 mg every 6 h, then 60 mg", given: "By tube Day 8 14:00 · PO 60 mg from Day 10 08:00", note: "Started only after the breathing tube was out. One year later: 60 mg three times a day." },
  { phase: 4, med: "Prednisone PO every morning", given: "20 mg Day 9 · 30 mg Day 13 · 40 mg Day 17 · 50 mg Day 21 to 60", note: "Then 5 mg less every two weeks; 10 mg on Day 158, back to 20 mg on Day 170, 5 mg at one year." },
  { phase: 4, med: "Pantoprazole 40 mg PO, calcium 600 mg with vitamin D 800 units", given: "From Day 9", note: "While on prednisone." },
  { phase: 4, med: "Tamsulosin 0.4 mg PO nightly", given: "From Day 10 21:00", note: "Bladder catheter out on Day 9." },
  { phase: 4, med: "STOPPED: aspirin, enoxaparin", given: "Day 15", note: "He never had a stroke, and he is walking." },
  { phase: 4, med: "Atovaquone 1,500 mg PO daily", given: "From Day 15", note: "Pneumocystis prevention on prednisone and azathioprine." },
  { phase: 4, med: "Azathioprine PO daily", given: "50 mg Day 15 · 100 mg Day 29 · 150 mg Day 54 · 200 mg Day 92", note: "TPMT and NUDT15 normal. Blood count and liver tests every two weeks, then monthly." },
  { phase: 4, med: "Inactivated influenza and pneumococcal conjugate vaccines IM", given: "Day 29 15:20", note: "" },
  { phase: 4, med: "Immune globulin 10%, 42 g IV", given: "Day 30 · 31 · 32 · 33", note: "168 g before surgery." },
  { phase: 4, med: "Surgery: cefazolin 2 g, hydrocortisone 100 mg, rocuronium 25 mg, sugammadex 200 mg IV", given: "Day 40 07:50 to 11:00", note: "Relaxant at half the usual dose or less, with a nerve monitor, and fully reversed." }
],

timeline: [
  { phase: 1, t: "Day −87 · evening", e: "Two center lines on the road, driving home from choir practice. Gone the next morning. From then on most evenings." },
  { phase: 1, t: "Day −75 to −63", e: "Lids come down after supper. Steak becomes too much work. His sister hears “a cold” every Sunday, twenty minutes into the call." },
  { phase: 1, t: "Day −50 · 19:10", e: "First emergency visit: slurred speech at a birthday dinner. NIHSS 2 at 20:35, 0 at 23:50. CT and CT angiogram normal." },
  { phase: 1, t: "Day −49 to −48", e: "MRI and echo normal. Discharged as TIA on aspirin and clopidogrel. The patch monitor later shows sinus rhythm for 14 days." },
  { phase: 1, t: "Day −41 · 08:30", e: "Family medicine: normal neurological examination, in the morning." },
  { phase: 1, t: "Day −33 · 16:45", e: "Optometrist: the drift of the eyes measures 4, 8 and 2 prism diopters within twenty minutes." },
  { phase: 1, t: "Day −21 · 20:50", e: "Second emergency visit, after a long telephone call: slurred speech and double vision. MRI normal. Home at 01:30." },
  { phase: 1, t: "Day −4", e: "Bronchitis, caught from his grandson." },
  { phase: 1, t: "Day −2 · 12:00 and 18:30", e: "First doses of azithromycin and levofloxacin, from two prescribers." },
  { phase: 1, t: "Day −1", e: "Lids down by 15:00. Chokes on water at lunch. Sleeps in the recliner." },
  { phase: 1, t: "Day 0 · 06:15", e: "Wakes with slurred speech. It is the first morning in three months that did not begin well." },
  { phase: 1, t: "Day 0 · 07:05", e: "Emergency department. NIHSS 2. CT, CT angiogram and chest film without an explanation. Passes a swallow screen after three sips." },
  { phase: 1, t: "Day 0 · 10:20 to 12:40", e: "7 West: azithromycin, IV levofloxacin, and 2 g of IV magnesium by protocol." },
  { phase: 1, t: "Day 0 · 12:45 to 13:55", e: "Coughs on water at lunch. Cannot lie flat for the third MRI, which shows no diffusion lesion." },
  { phase: 1, t: "Day 0 · 15:30 and 16:15", e: "After an hour of sleep: NIHSS 0. After twenty minutes on the telephone: 2." },
  { phase: 1, t: "Day 0 · 16:20", e: "Hospital Medicine pages neurology: transesophageal echo and loop recorder?" },
  { phase: 2, after: "p-breath", t: "Day 0 · 17:00", e: "First breathing measurement of the day, ten hours after arrival: vital capacity 1.90 L (22.6 mL/kg), NIF −38." },
  { phase: 2, after: "p-ice", t: "Day 0 · 17:45", e: "Ice on the left lid: 4 → 8 mm. Rest alone had given 2 mm." },
  { phase: 2, after: "p-sign", t: "Day 0 · 17:55", e: "Levofloxacin, azithromycin and magnesium stopped. Echo, loop recorder and thrombophilia tests canceled. Nothing by mouth." },
  { phase: 2, after: "p-dispo", t: "Day 0 · 18:20 to 18:50", e: "The intensive care team declines. He names his son as proxy and says what he wants." },
  { phase: 3, t: "Day 0 · 19:00", e: "Step-down unit. Vital capacity 1.75 L." },
  { phase: 3, t: "Day 0 · 21:00", e: "1.50 L (17.9 mL/kg). In the ICU at 21:35." },
  { phase: 3, after: "p-watch", t: "Day 0 · 23:02", e: "A sedative is ordered for restlessness and canceled six minutes later. Vital capacity 1.35 L." },
  { phase: 3, after: "p-night", t: "Day 1 · 00:20", e: "First dose of immune globulin." },
  { phase: 3, after: "p-night", t: "Day 1 · 01:20", e: "1.20 L, NIF −24, PCO₂ 52, saliva pooling. BiPAP at 01:30 with a stop time." },
  { phase: 3, after: "p-tube", t: "Day 1 · 03:10", e: "Intubated without a relaxant, awake enough by morning to ask for a clock." },
  { phase: 3, after: "p-family", t: "Day 1 · 10:30", e: "Family meeting: probably never a stroke." },
  { phase: 4, after: "p-rns", t: "Day 2 · 10:00 and 11:40", e: "Nerve stimulation: trapezius −24%, hand −7%. CT of the chest: 3.1 cm anterior mediastinal mass." },
  { phase: 4, after: "p-anti", t: "Day 4 · 14:10", e: "Acetylcholine receptor antibodies 14.2 nmol/L (below 0.4). “TIA” comes off the problem list." },
  { phase: 4, after: "p-course", t: "Day 8 · 10:20", e: "Extubated, after a failed trial on Day 6. Pyridostigmine from 14:00, prednisone from Day 9." },
  { phase: 4, after: "p-talk", t: "Day 15", e: "Home, with a drug card. MG-ADL 8 (14 on Day 0)." },
  { phase: 4, after: "p-surgery", t: "Day 40", e: "Robotic thymectomy after a second course of immune globulin (Day 30 to 33). Thymoma type B1, Masaoka-Koga IIa, margins clear." },
  { phase: 4, after: "p-year", t: "Day 170", e: "Relapse with a cold on prednisone 10 mg. He calls the first evening. Better in three weeks on 20 mg." },
  { phase: 4, after: "p-year", t: "Day 365", e: "MG-ADL 2, no tumor on CT. He sings in the Advent concert." }
]

});
