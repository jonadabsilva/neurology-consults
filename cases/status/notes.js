/* status: notes, medicines given, timeline. Facts: dossiers/status.facts.md. Notes before phase 4 describe seizures on the EEG and never name the diagnosis. */
CASEPACK({ id: "status",
  notes: [

{ id: "n-ems", phase: 1, title: "Ambulance run sheet", author: "Paramedic", time: "Day 0 · 07:34", body: `
<p><b>Call:</b> 06:57, “52-year-old woman, seizure, at work.” <b>At the patient:</b> 07:04. <b>Left the scene:</b> 07:11. <b>Handed over:</b> 07:19, ED 2.</p>
<p><b>Scene.</b> School kitchen, tiled floor, patient on her left side with a coworker holding her head. Convulsing in all four limbs, right more than left. Eyes open and turned to the right. Lips gray, saliva suctioned. Coworker saw the start at 06:55: speech stopped, then the face, then the whole body. The fall was broken and the head did not hit the floor. No collar.</p>
<p><b>07:05.</b> HR 134, BP 178/96, RR 28 and irregular, SpO₂ 86% on air. Glucose 141 mg/dL. <b>07:07</b> SpO₂ 96% on a non-rebreather mask at 15 L.</p>
<p><b>History from the coworker.</b> Epilepsy, a stroke some years ago, takes Keppra. Allergies not known. Weight estimated at 60 kg.</p>
<p><b>Treatment.</b> 07:06 midazolam 5 mg IM, left deltoid (agency protocol: 5 mg IM, may be repeated once after 10 minutes). IV attempted in the left hand and the right elbow, both failed, patient moving.</p>
<p><b>Course.</b> 07:12 jerks slower. 07:16 left arm and leg quiet; right arm and right face continue. Second dose drawn up and held, 3 minutes from the hospital. 07:19 verbal report to nurse and physician.</p>
<p><b>With the patient:</b> handbag, phone, steel medical bracelet. The coworker is calling the daughter.</p>` },

{ id: "n-triage", phase: 1, title: "ED nursing: arrival and first hour", author: "ED nurse", time: "Day 0 · 08:12", body: `
<p><b>07:19</b> To ED 2 by ambulance. Right arm and right face jerking. ESI 1. Physician at the bedside. T 37.7 °C, HR 128, BP 172/94, RR 26, SpO₂ 97% on 15 L mask.<br>
<b>07:20</b> Glucose 134 mg/dL.<br>
<b>07:22</b> 20-gauge IV, left forearm. Labs drawn, with a levetiracetam level (goes to the outside laboratory). Lorazepam 1 mg IV.<br>
<b>07:24</b> Bed scale 74.0 kg. Lactated Ringer’s 500 mL started.<br>
<b>07:26</b> ECG done, shown to physician.<br>
<b>07:29</b> Lorazepam 1 mg IV.<br>
<b>07:31</b> Right arm stops jerking. Physician at the bedside: seizure over.<br>
<b>07:35</b> Glasgow 6 (E1 V1 M4). Mask changed to nasal cannula, 4 L.<br>
<b>07:40</b> Levetiracetam 500 mg IV, finished 07:52.<br>
<b>07:45</b> HR 116, BP 162/90, RR 16, SpO₂ 99%, end-tidal CO₂ 41. Physician has called the daughter.<br>
<b>07:50</b> Glasgow 7 (E2 V1 M4). No limb movement. Does not open eyes to voice. Neuro checks: see flowsheet.<br>
<b>07:55</b> To CT with nurse and monitor, back 08:04.<br>
<b>08:05</b> Glasgow 8 (E2 V1 M5). Pushes me away with L hand. Straight catheter 350 mL, clear yellow, urine sent.<br>
<b>08:08</b> Portable chest film.</p>
<p><b>Skin and mouth.</b> Abrasion on the left elbow, 3 cm, cleaned. Bite on the right edge of the tongue, oozing, suctioned. Wet with urine on arrival, changed. Bracelet reads: “Epilepsy. Stroke. Call Marisol.”</p>
<p><b>Safety.</b> Side rails up and padded, suction on, nothing by mouth. Penicillin allergy taken from the old chart.</p>
<p><b>Family.</b> Daughter Marisol is on her way. Floor bed requested 08:10.</p>` },

{ id: "n-ed", phase: 1, title: "ED provider note", author: "Emergency Medicine attending", time: "Day 0 · 08:14", body: `
<p><b>Chief complaint:</b> seizure.</p>
<p><b>HPI:</b> 52-year-old woman with epilepsy after a left middle cerebral artery stroke six years ago, on levetiracetam, brought in after a witnessed convulsion at work that began at 06:55. Midazolam 5 mg IM in the ambulance. Still jerking on arrival. Given lorazepam 1 mg IV twice, with termination at 07:31. According to the chart she has had no convulsion for more than a year. Adherence not confirmed, daughter on the way. No fever or head injury reported.</p>
<p><b>Past history:</b> stroke, patent foramen ovale (closed), epilepsy. <b>Medicines (chart):</b> levetiracetam 1,000 mg twice daily, aspirin 81 mg, atorvastatin 40 mg. <b>Allergy:</b> penicillin.</p>
<p><b>Exam:</b> asleep, opens eyes to firm stimulation, pushes the examiner away with the left hand. Glasgow 8. Right side weaker, old stroke. Pupils equal and reactive. Neck supple, no rash. Tongue bite on the right. Lungs clear. No further seizure activity.</p>
<p><b>Results:</b> glucose 136, Na 138, K 3.9, Ca 9.3, Mg 2.0, creatinine 0.8. CO₂ 17, anion gap 20, lactate 6.2, venous pH 7.21. WBC 14.6 without bands, Hgb 13.4, platelets 288. Liver tests, INR and troponin normal. Ethanol, acetaminophen and salicylate not detected. hCG negative. Urine pending. <b>ECG:</b> sinus tachycardia 118, no ischemia. <b>Chest film:</b> clear. <b>CT head without contrast:</b> old left temporoparietal infarct, no acute abnormality.</p>
<p><b>Assessment:</b></p>
<ul><li>Convulsive status epilepticus, 36 minutes, terminated with lorazepam. Known epilepsy, so no first-seizure work-up needed.</li>
<li>Post-ictal, plus the effect of midazolam and lorazepam. Glasgow has come up from 6 to 8. I expect her to wake over the morning.</li>
<li>Lactic acidosis and raised white count from the convulsion. Afebrile, supple neck, does not look septic. No lumbar puncture.</li>
<li>Airway: coughs, saturates at 98% on 2 L, end-tidal CO₂ normal. No reason to intubate, and I would like to avoid more sedation for that reason.</li></ul>
<p><b>Plan:</b> home levetiracetam continued, 500 mg IV given, then 500 mg twice daily (order set). Repeat lactate at 09:20. Floor bed with seizure precautions. EEG in the morning. Neurology paged to agree with the plan. Daughter updated by phone at 07:45. Critical care time 38 minutes.</p>` },

{ id: "n-letter", phase: 1, title: "Outside record: neurology clinic letter, 7 months ago", author: "Community neurology clinic", time: "7 months before", body: `
<p>Dear colleague,</p>
<p>I saw Ms. Delgado for her yearly visit, with her daughter.</p>
<p><b>Diagnoses.</b> Focal epilepsy after a left middle cerebral artery branch infarct five and a half years ago. The infarct followed surgery for a left ankle fracture; a calf vein clot and a patent foramen ovale were found, and the foramen was closed with a device four months later (30 days of rhythm monitoring clean).</p>
<p><b>Seizures.</b> First at 47. They begin with speech arrest and pulling of the right side of the mouth, then the eyes turn right and a convulsion follows, up to three minutes. She talks again after 10 to 15 minutes. About two a year at first. None for 12 months.</p>
<p><b>Treatment.</b> Levetiracetam 1,000 mg twice daily. Irritable in the first three months, now well tolerated. No other antiseizure drug has been tried. Aspirin 81 mg, atorvastatin 40 mg.</p>
<p><b>Investigations.</b> EEG four years ago: sharp waves over the left temporal region and one recorded seizure of 40 seconds from the same place. MRI five years ago: chronic infarct of the left posterior temporal and inferior parietal cortex, nothing else.</p>
<p><b>Examination.</b> Speech fluent with an occasional pause for a word; names 9 of 10 objects, repeats and understands well. Visual fields full. Strength 5 of 5 on both sides. Reflexes a little brisker on the right, both plantars down. Walks normally.</p>
<p><b>Plan.</b> Continue the same dose. After 12 months without a seizure the state driving form has been signed. Call 911 for any seizure longer than five minutes. Prescription: 60 tablets, 11 refills. Return in a year.</p>` },

{ id: "n-neuro", phase: 2, title: "Neurology ED consult", author: "Neurology resident / attending", time: "Day 0 · 08:48", veil: "The neurologist’s own examination, reasoning and plan. Watch her face, choose where she goes, then compare.", body: `
<p><b>Asked:</b> “Floor bed, EEG in the morning?” <b>Seen:</b> 08:22 to 08:46. <b>Sources:</b> the coworker who saw the start, paramedic, ED nurse, daughter, pharmacist, clinic letter. The patient cannot give a history.</p>
<p><b>In one line:</b> 52-year-old right-handed woman with epilepsy from an old left temporoparietal infarct who has not woken 75 minutes after a 36-minute convulsion, has stopped improving, and has eyes turned to the right with an even, on-and-off twitch of the right face.</p>
<p><b>What happened.</b> 06:55 stuck on a word, right mouth pulling, eyes and head to the right, right arm up, then all limbs: her usual start. Not awake since. Midazolam 5 mg IM at 07:06. By 07:16 the left side was quiet, the right arm and face were not. Lorazepam 1 mg at 07:22 and 07:29, limbs still at 07:31. Levetiracetam 500 mg from 07:40. The nurse charted a fluttering right eyelid at 07:50 and 08:05.</p>
<p><b>Why today.</b> No levetiracetam since Monday morning. The refill is held up by a prior authorization: eight doses missed. On Wednesday evening she stopped speaking for about 15 seconds while the right side of her mouth pulled. About four hours of sleep a night this week. No fever, headache, head injury, alcohol, sedative withdrawal or new drug.</p>
<p><b>Before today.</b> Usually talks 10 to 15 minutes after a convulsion; the last was 19 months ago. Between seizures, mild word-finding trouble and <b>normal strength on the right</b> (daughter; clinic letter of seven months ago, both plantars down). Septal occluder. Aspirin, atorvastatin. Hives with penicillin. 74 kg on the bed scale.</p>
<p><b>Examination, 08:22.</b> T 37.4 °C, HR 112, BP 158/88, RR 20, SpO₂ 98% on 2 L, end-tidal CO₂ 39, glucose 126. Glasgow E2 V1 M5 = 8, the same as at 08:05; FOUR 12. No response to voice in English or Spanish, follows and copies nothing. Eyes 15 degrees to the right with small right-beating jerks; they cross the midline to the left when the head is turned. <b>Right eyelid and right corner of the mouth twitch 3 times a second for 40 to 60 seconds, pause for about 40, and start again.</b> Holding the cheek does not stop it, the right thumb joins in, and the heart rate rises by 10 with each burst. Pupils 4 mm and brisk, with hippus. Corneals, cough and gag present. Left arm localizes, left leg withdraws. Right arm stretches slowly and is stiff, right leg weak. Right plantar up. Bite on the right edge of the tongue. Neck supple, no rash. Unchanged at 08:45.</p>
<p><b>Data.</b> Glucose, Na, Ca, Mg and creatinine normal. Lactate 6.2, pH 7.21 and WBC 14.6 fit a long convulsion. ECG: PR 152 ms, QTc 448 ms, no block. CT: old infarct, no blood, nothing new. Levetiracetam level drawn at 07:22, before any dose; the result takes three days and cannot guide today. CK and ammonia sent at 08:30.</p>
<p><b>Localization.</b> Face, thumb and eyes move together: one source, in the left hemisphere, close to the face and hand area. A left hemisphere that has failed would pull the eyes left; one that is overactive pushes them right. The left pons could do the same, but then the eyes would not cross the midline. Pupils, corneals and breathing put the trouble above the brainstem.</p>
<p><b>Differential, most likely first.</b></p>
<ul>
<li><b>Seizure activity that has outlasted the convulsion.</b> It explains the rhythm, the side, the eyes, the pulse and the flat Glasgow score. Nothing at the bedside proves it.</li>
<li><b>Slow recovery after a long convulsion.</b> It explains the weak arm. It does not explain an even beat, or a score that has stopped rising.</li>
<li><b>Sedation.</b> The doses were small for 74 kg, she breathes normally, and sedation has no side.</li>
<li><b>New left hemisphere stroke.</b> Weak right arm, but the eyes point the wrong way and it began as her seizures begin. An early CT cannot exclude it. MRI after the EEG.</li>
<li><b>Bleeding:</b> not on CT. <b>Meningitis or encephalitis:</b> temperature falling, neck supple, a clear trigger. <b>Metabolic or toxic:</b> nothing so far. <b>Lack of oxygen:</b> a few minutes at 86%, always a pulse. <b>Functional attack:</b> lids lift freely, the arm drops, the tongue is bitten at the side, lactate 6.2.</li>
</ul>
<p><b>Opinion.</b> The arms stopped at 07:31. We cannot say that the seizure did. She should not go to a floor bed, and this question should not wait until the morning.</p>
<p><b>Plan.</b></p>
<ul>
<li>EEG with video now, in ED 2. Called 08:28, technologist here 08:35. She stays in this room until the first minutes are read.</li>
<li>Second IV line (in at 08:41, right elbow). Suction, capnography and airway equipment at the head of the bed.</li>
<li>Full doses for the measured weight, drawn up now. Given at the first clear seizure on the EEG, or without waiting for it if a convulsion returns.</li>
<li>No flumazenil: it can bring on a convulsion and answers nothing. No muscle relaxant without EEG. No thrombolysis for the arm.</li>
<li>No lumbar puncture now. Think again if there is fever or a stiff neck, or if EEG and MRI leave this unexplained.</li>
<li>Neuro ICU bed, accepted 08:36. MRI when the EEG question is settled.</li>
<li>Sort out the medicine supply before she goes home. Transitions pharmacist asked.</li>
</ul>
<p><b>Told.</b> ED attending and nurse, at the bedside at 08:28: agreed, floor bed given back. Daughter at 08:44: “We are not sure that the seizure is over. A test that starts in a few minutes will tell us.”</p>` },

{ id: "n-eeg", phase: 3, title: "Video-EEG report, first 90 minutes", author: "Epilepsy attending", time: "Day 0 · 10:20", veil: "The report of the recording. Read the page yourself first.", body: `
<p><b>Recording.</b> 08:50 to 10:20, 21 electrodes (cap), 10-20 positions, video and one ECG channel, read live from 08:51. Patient unresponsive, on no sedative infusion. Midazolam 5 mg and lorazepam 2 mg before the start.</p>
<p><b>Background.</b> Slow and low in voltage on both sides, more on the left. No posterior rhythm. No excess of fast activity, which heavy benzodiazepine sedation would give.</p>
<p><b>08:50 to 08:56.</b> Four seizures in six minutes. Each begins over the left temporal and parietal electrodes (T7, P7, P3, in older naming T3, T5, P3; phase reversal at P7) with rhythmic, sharply contoured waves at 3 per second. They change speed between 2 and 3.5 per second, grow, and spread: to the left frontocentral electrodes after about 20 seconds, to the right side after about 40. Length 60 to 80 seconds, then about 20 seconds of left-sided slow waves before the next. <b>On video the right eyelid and mouth begin to twitch when the left frontocentral electrodes join, one twitch for each wave.</b> Between seizures she does not wake.</p>
<p><b>After lorazepam 4 mg (08:56).</b> From 08:58 the rhythm slows to 1.5 to 2 per second and breaks up. The patient does not improve. At 09:02 the 3 per second rhythm is back in the same place.</p>
<p><b>After levetiracetam 4,440 mg (09:00 to 09:10).</b> Seizures are shorter and further apart: 40% of the record from 09:10 to 09:25. Several run without any twitch of the face.</p>
<p><b>After fosphenytoin 1,480 mg PE (09:25 to 09:39).</b> 30% of the record during the infusion, two seizures after it. The waves are slower and lower than at 08:50 and stay behind the left ear. The last seizure ends at <b>09:52</b>.</p>
<p><b>09:52 to 10:20.</b> Continuous slow waves over the left temporal region with occasional sharp waves at T7 and P7. No seizure.</p>
<p><b>Impression.</b></p>
<ul><li>Recurrent focal seizures from the left temporoparietal region with no recovery between them, 37% of the hour from 08:50 to 09:50, with twitching of the right face in time with the discharges for part of each.</li>
<li>Stopped after the third drug. Left temporal slowing and sharp waves remain, as in her EEG of four years ago.</li></ul>
<p><b>Comment for the bedside.</b> From 09:10 on the face was a poor guide: seizures continued while it was still. Please keep the EEG running for at least 24 hours after the last seizure. Called to the bedside team at 08:52, 09:02, 09:25 and 09:55.</p>` },

{ id: "n-treat", phase: 3, title: "Neurology: treatment at the bedside, 08:50 to 10:05", author: "Neurology resident / attending", time: "Day 0 · 10:35", veil: "What was given, when, and what each drug did. Choose your own drugs and doses first.", body: `
<p>Present: neurology, ED attending, ED nurse, ED pharmacist, EEG technologist; neurocritical care from 09:15. Weight 74 kg (bed scale). Two IV lines. ECG, pressure every 2 minutes, capnography.</p>
<p><b>08:50</b> EEG on. Seizures over the left temporoparietal region, one after another, the right face twitching with them. Confirmed by the epilepsy attending by phone at 08:52.</p>
<p><b>08:56 Lorazepam 4 mg IV over 2 minutes.</b> She had received 2 mg in two halves. This is the full single dose for her weight. 08:58 the EEG breaks up. She is no more awake: Glasgow 7, SpO₂ 96% on 3 L, end-tidal CO₂ 44. Coughs. 09:02 seizures are back.</p>
<p><b>09:00 Levetiracetam 4,440 mg IV over 10 minutes</b> (60 mg/kg). Started while the lorazepam was still working and without waiting to see whether it would hold. The 500 mg from 07:40 was not subtracted: kidneys normal, wide margin of safety.</p>
<p><b>09:15</b> Neurocritical care at the bedside. We agreed not to intubate: she coughs, holds her saturation, blows off her carbon dioxide and has no convulsion. We also agreed when to change our minds: seizures still on the EEG at 10:00, a convulsion, or an end-tidal CO₂ above 50. Then a tube and a midazolam infusion.</p>
<p><b>09:20</b> Repeat labs: lactate 1.9, pH 7.34. The muscles have recovered. The EEG has not.</p>
<p><b>09:25</b> Seizures in 40% of the last quarter of an hour. A full benzodiazepine dose and a full second drug have failed, so these are refractory. <b>Fosphenytoin 1,480 mg PE IV</b> (20 mg PE/kg), started at 148 mg PE/min. Why this one: ECG without block, different mechanism. Valproate not chosen: ammonia 68, and her periods have not stopped.</p>
<p><b>09:31</b> BP 96/54, sinus rhythm 92. Rate halved, lactated Ringer’s 250 mL. 112/66 at 09:40. Infusion finished at 09:39, 14 minutes in all. Both arms checked: no swelling or discoloration at the IV sites.</p>
<p><b>09:52</b> Last seizure ends, 2 hours 57 minutes after the first sign in the kitchen (07:31 to 08:50 not recorded). Eight minutes before the time we had set for the tube.</p>
<p><b>09:55 Examination.</b> Face still. Eyes in the middle, moving freely with the head. Lids open to pressure. Left hand localizes. <b>Right arm limp</b>, a flicker to pain; right cheek droops; right plantar up. Glasgow still 8 (E2 V1 M5): the same number as at 08:22 in a different brain.</p>
<p><b>10:05 Talked with Marisol</b> in the family room, 12 minutes. She was told that the shaking stopped at 7:31, that the seizure in the brain went on until 9:52, and that it has now stopped. We do not know yet how fast she will wake. The words may take days. She asked whether it was her fault. We said no: we had told her that there was no rush, and that was wrong.</p>
<p><b>Next.</b> Neuro ICU, EEG for 24 hours after the last seizure. Levetiracetam 1,500 mg every 12 hours from 21:00. Fosphenytoin was one load, no maintenance. Phenytoin level at 11:40. Right arm every hour: it should improve steadily, and if it does not we look for a stroke. MRI when the EEG is off.</p>` },

{ id: "n-ncc", phase: 3, after: "p-day", title: "Neurocritical care admission note", author: "Neurocritical care attending", time: "Day 0 · 11:30", veil: "The plan of the ICU, and what the team decided about the right arm. Decide about the arm first.", body: `
<p><b>52-year-old woman</b> admitted from the ED after 2 hours 57 minutes of seizures, the first 36 minutes as a convulsion, the rest found on EEG. Stopped at 09:52 after lorazepam 6 mg in total, levetiracetam 4,940 mg in total and fosphenytoin 1,480 mg PE. Cause: old left temporoparietal infarct, eight missed doses of levetiracetam, a week of short nights. Not intubated.</p>
<p><b>On arrival, 10:45:</b> T 37.3 °C, HR 92, BP 122/70, RR 15, SpO₂ 98% on 2 L, end-tidal CO₂ 41. Glasgow 8 (2 1 5). Eyes midline, face still, right cheek droops. Right arm 1 of 5, right leg 2 of 5, left side strong. Strong cough. EEG running again at 10:48, no seizures.</p>
<p><b>Neurology.</b> Continuous EEG until at least 24 hours after 09:52. Checks every hour. Levetiracetam 1,500 mg IV every 12 hours from 21:00. If seizures return: call us and epilepsy together, midazolam 15 mg IV (0.2 mg/kg) then 7 mg/h, with intubation. Ketamine would be next. No sedatives for restlessness; look at the EEG first. No haloperidol.</p>
<p><b>Lungs.</b> Head of the bed at 30 degrees, nothing by mouth. Chest film at 08:08 clear. Listen again at 16:00. No antibiotics.</p>
<p><b>Circulation.</b> Pressure dropped to 96/54 during fosphenytoin and came back with a slower rate and 250 mL. Troponin 8, then 11 ng/L at 10:25 (normal below 14). ECG after the load: sinus rhythm, PR 156 ms, QTc 456 ms.</p>
<p><b>Muscle and kidneys.</b> CK 690 at 08:30. Expect the peak tomorrow. Lactated Ringer’s 125 mL/h from 11:00, urine above 75 mL/h, CK and creatinine at 06:00. Shoulders and spine examined, no injury found; ask her when she can answer.</p>
<p><b>Infection.</b> T 37.7, 37.4, 37.3 °C. White count to be repeated. No lumbar puncture: afebrile, neck supple, cause known.</p>
<p><b>Metabolic.</b> Glucose 118, Na 139. Ammonia 68, repeat at 16:00.</p>
<p><b>Blood and clots.</b> She has had a calf clot before: compression sleeves now, enoxaparin 40 mg daily from 18:00. Aspirin and atorvastatin when she can swallow.</p>
<p><b>Family.</b> Daughter Marisol is the health care representative, form on file. Full code. She would accept a tube for days, not a machine without an end. The daughter may stay the night.</p>
<p><b>Addendum 14:20.</b> Opens her eyes to voice, looks at her daughter, squeezes with the left hand: Glasgow 11. Right arm 1 of 5. The team asked whether this is a stroke. Discussed with neurology. The arm has been limp since the minute the last seizure ended, the leg is already better, and it all began with a seizure. No stroke alert, no CT angiogram, no thrombolysis. Strength every hour, call if there is no gain by 18:00.<br><b>18:00:</b> lifts the arm off the bed, 3 of 5. <b>23:50:</b> 5 of 5, holds both arms up for 10 seconds.</p>` },

{ id: "n-pharm", phase: 3, after: "p-refill", title: "Pharmacist: medicine history and supply", author: "Transitions pharmacist", time: "Day 0 · 13:30", body: `
<p><b>Sources:</b> community pharmacy (two calls), insurer’s claims line, daughter, the empty bottle.</p>
<p><b>What she takes.</b> Levetiracetam 1,000 mg twice daily, aspirin 81 mg, atorvastatin 40 mg, melatonin gummies some nights. Nothing else dispensed in 12 months apart from a flu shot in October. No other person’s medicines in the house.</p>
<p><b>What happened to the refill.</b></p>
<ul>
<li><b>Day −34, Saturday.</b> 60 tablets of 1,000 mg. First tablet that evening, so tablet 60 falls on Monday morning.</li>
<li><b>First of the month.</b> The school district changes insurer.</li>
<li><b>Day −8, Thursday.</b> Refill requested on the phone app. Claim rejected: “prior authorization required.” The pharmacy faxes the form to the neurology clinic. The app shows the patient “waiting for your prescriber.”</li>
<li><b>Day −4, Monday.</b> Last tablet, about 05:45. She calls the pharmacy at lunch and is told that they are waiting for the doctor.</li>
<li><b>Day −2, Wednesday.</b> Second fax.</li>
<li><b>Day −1, Thursday, 16:40.</b> The clinic opens the fax and puts it in the physician’s inbox.</li>
<li><b>Day 0, Friday, 06:55.</b> Seizure. Eight doses missed, about 97 hours since the last one.</li>
</ul>
<p><b>What could have caught it.</b> The prescription was valid and had refills. The pharmacy could have sold her a few days of tablets for cash. The clinic’s fax queue has no mark for antiseizure drugs. Nobody asked her how many tablets were left.</p>
<p><b>Drug level.</b> Drawn at 07:22, before any dose here. After 97 hours, with a half-life of 6 to 8 hours, I expect it to be undetectable. Result on Monday.</p>
<p><b>Interactions.</b> One load of fosphenytoin will be gone in a few days. Not to be continued: it lowers atorvastatin and needs levels. Phenytoin at 11:40: total 22.4, free 2.1 µg/mL, a little above the range as expected two hours after the load. No level needed for levetiracetam in hospital.</p>
<p><b>Plan.</b> Prior authorization: I will call when the insurer’s line opens on Monday. Ask for 90 days and 12 months. Tablets in her hand before she leaves the building. Rescue spray: check that the plan covers it. Teaching with the daughter on Monday.</p>` },

{ id: "n-day1", phase: 3, after: "p-refill", title: "Neurology progress note, Day 1 (Saturday)", author: "Neurology resident / attending", time: "Day 1 · 10:50", veil: "The first morning, with the team’s explanation of the arm and the words. Give yours first.", body: `
<p><b>Overnight.</b> No seizures. Right arm full strength at 23:50, 14 hours after the last seizure. First word at 23:50, “agua.” Slept between checks.</p>
<p><b>She says:</b> “Marisol.” “Water.” Shakes her head when asked if anything hurts, then points to her tongue and her thighs.</p>
<p><b>Examination, 08:00.</b> T 37.1 °C, HR 82, BP 132/78, SpO₂ 97% on air. Awake, looks at the speaker, Glasgow 13 (4 3 6). <b>Speech:</b> one word at a time, long pauses, no sentences. Names 1 of 10 objects, repeats single words, follows one-step commands and no two-step ones. The same in Spanish. Frustrated, and knows that the words are missing. <b>Eyes</b> full, no jerks. <b>Face</b> even. <b>Strength</b> 5 of 5 everywhere, no drift. Right plantar still up. Visual fields full to finger movement. Sits on the edge of the bed with one person.</p>
<p><b>EEG.</b> No seizure from 09:52 yesterday to 10:30 today, 24 hours and 38 minutes. Left temporal slow waves, fewer sharp waves than yesterday. Taken off at 10:30, skin intact.</p>
<p><b>Results.</b> CK <b>2,840</b> (690 yesterday), creatinine 0.7, urine clear, 2,550 mL in 24 hours. Na 139, K 3.7. WBC 9.8. Ammonia 31 yesterday at 16:00.</p>
<p><b>Speech-language pathology, 09:30.</b> 3 ounces of water without a cough. Regular food, tablets whole. Language as above: understanding is ahead of speaking. Will see her daily. Family advised: short sentences, one question at a time, give her time, do not finish her words.</p>
<p><b>Assessment.</b> Seizures controlled for 24 hours. Aphasia after prolonged seizures in the region that already carries her stroke. Improving since yesterday, so a new infarct is unlikely; MRI tomorrow will tell. The right arm weakness has gone (Todd paralysis). CK has probably peaked, and urine output is good.</p>
<p><b>Plan.</b> Levetiracetam 1,500 mg by mouth twice daily, first tablets at 09:45. Phenytoin not continued. Lactated Ringer’s 125 mL/h until 19:00, then 75. CK at 06:00. Aspirin and atorvastatin restarted. Physical therapy: walk with a belt. MRI brain without and with contrast tomorrow at 09:40; septal occluder card copied to the MRI safety form. Lights out at 22:00 and no blood draws before 06:00: sleep is part of the treatment. Stays in the Neuro ICU until the MRI.</p>
<p><b>Marisol</b> asked whether the words will come back. We said that we expect them to, over days, because they are already coming, and that nobody can promise the last of them.</p>` },

{ id: "n-day2", phase: 3, after: "p-map", title: "Neurology progress note, Day 2 (Sunday), with MRI", author: "Neurology resident / attending", time: "Day 2 · 13:10", veil: "The team’s reading of the MRI. Look at the scan and commit first.", body: `
<p><b>She says:</b> “I want to go home. The, the thing, the lunch, did they do the lunch?” Told that 400 trays went out. Slept seven hours.</p>
<p><b>Examination, 08:00.</b> T 36.9 °C, HR 76, BP 128/76, SpO₂ 98% on air. Glasgow 14 (4 4 6). Phrases of three to five words, wrong sounds in long words (“cateferia”), notices and corrects them. Names 6 of 10 objects, follows two-step commands. No neglect, fields full. Strength 5 of 5, no drift, both plantars down. Walks to the door and back with one hand held. Mood low when a word fails.</p>
<p><b>MRI brain without and with contrast, 09:40 (read 11:15).</b> Old left temporoparietal infarct with a gliotic rim, as in the report of five years ago. New: a thin band of restricted diffusion in the cortex around the old infarct, with FLAIR signal in the same gyri, and a second area in the left pulvinar. It follows the gyri and does not fit the territory of an artery. No new infarct, no blood, no mass. MRA of the head: thin left posterior temporal branch, unchanged; no occlusion.</p>
<p><b>Results.</b> CK 1,610, creatinine 0.7. WBC 8.1. LDL 68 mg/dL, HbA1c 5.6%. Phenytoin 11.8 µg/mL and falling.</p>
<p><b>Assessment.</b> The MRI shows the places that were working hardest during the seizures: the cortex around the scar and the part of the thalamus connected to it. This can look like a stroke or like encephalitis. The gyral pattern, the pulvinar, the missing vessel occlusion and the patient getting better every day speak against both. No lumbar puncture. Expect it to clear; repeat the MRI at six weeks.</p>
<p><b>Stroke prevention.</b> No new stroke. Device in place, no atrial fibrillation on the monitor here or in the past. Aspirin and atorvastatin unchanged, LDL at goal.</p>
<p><b>Plan.</b> To Neurology 9 East at 15:00. Fluids stopped at 08:00. Levetiracetam 1,500 mg twice daily; discharge dose to be settled with epilepsy tomorrow. Enoxaparin until she walks the corridor alone. Occupational and speech therapy tomorrow. Family meeting tomorrow at 14:00 with the pharmacist. Aim for home on Day 4.</p>` },

{ id: "n-family", phase: 4, after: "p-q8", title: "Family meeting", author: "Neurology attending", time: "Day 3 · 14:45", veil: "What was said at the family meeting, and which dose was chosen. Choose yours first.", body: `
<p><b>Present, 14:00 to 14:40:</b> Ms. Delgado, her daughter Marisol, neurology attending and resident, bedside nurse, transitions pharmacist. Ms. Delgado speaks in sentences again, names 9 of 10 objects, and asked for the meeting to be in English “with Spanish when I run out.” She understands her condition, can repeat the choices in her own words, and makes her own decisions.</p>
<p><b>What we said about Friday.</b> “On Friday morning Marisol was told that the seizure had stopped. That was not right. The shaking had stopped. The seizure went on inside the left side of the brain until 9:52, and the only signs outside were the eyes and a small twitch in the face. The people who called you believed what they said, because from the outside it looks like sleep. What we should have said is: the shaking has stopped, and we do not know yet whether the seizure has.”</p>
<p><b>What Marisol asked.</b> “I took a shower. Would it have changed anything if I’d come straight away?” We said that we cannot know that, and that it was not her fault: she had been told that there was no rush, and that was our mistake. The EEG was called three minutes before she came. She asked about Wednesday at the sink. We said that it was a small seizure and a warning, that nobody had ever told her what a warning looks like, and that now she knows.</p>
<p><b>What Ms. Delgado said.</b> “I thought a few days wouldn’t matter. I had the lunch. I was going to go down there on Saturday and make a fuss.” We told her that eight missed doses and four hours of sleep would be enough to bring back seizures in many people with a scar like hers, and that the refill got stuck between three offices. She is not in trouble with anyone.</p>
<p><b>Results of today.</b> The levetiracetam level from 07:22 on Friday is back: below 2 mg/L, that is, none in the blood. The prior authorization was approved at 11:30 for 12 months, 90 days at a time.</p>
<p><b>Which dose.</b> We laid out both choices. 1,000 mg twice daily kept her free of convulsions for 19 months, and what failed was the supply. 1,500 mg gives more room if a dose is late, at the price of more tiredness and perhaps the old irritability. The epilepsy attending favors 1,000. I favor 1,500 until the MRI has cleared. She chose 1,500 with a review at six weeks: “If I start biting, Marisol will call you.”</p>
<p><b>Rescue spray.</b> Midazolam 5 mg, one spray into one nostril, for a seizure of more than 5 minutes or a second one within the day. Lay her on her side, note the time, call 911 when you give it. Second spray into the other nostril after 10 minutes if she is still seizing and breathing well. No more than two for one episode. Marisol practiced on a trainer and explained it back in 50 seconds. One box for home, one for the school office, with a one-page plan for the kitchen staff.</p>
<p><b>Driving.</b> No driving until she meets the rule of this state for time without a seizure and the form is signed. Marisol will drive her and a coworker lives nearby. She was not happy, and said so.</p>
<p><b>SUDEP.</b> Sudden unexpected death in epilepsy, explained with numbers: about 1 adult in 1,000 with epilepsy in a year. Convulsions are the main risk, and medicine taken every day is the best protection. She had never been told. “I’d rather know.”</p>
<p><b>Safety.</b> Showers, no baths, and the bathroom door not locked. No ladders, no swimming alone. At work: no slicer and no deep fryer for now, not alone in the walk-in. Seven hours of sleep. Alcohol, one glass at most. Check with the pharmacist before any new medicine, also those without prescription.</p>
<p><b>If the medicine runs low.</b> Call the clinic when 10 days are left. Pay cash for a few days rather than skip one. Never stop it suddenly. The pharmacist gave her his direct number.</p>
<p>Questions answered, written plan given in English and Spanish. Time spent 45 minutes, more than half of it talking.</p>` },

{ id: "n-dc", phase: 4, after: "p-spray", title: "Discharge summary", author: "Neurology resident / attending", time: "Day 4 · 11:15", veil: "The summary names the illness and the plan. Write your own three lines first.", body: `
<p><b>Admitted:</b> Day 0. <b>Discharged:</b> Day 4, 11:30, home with her daughter.</p>
<p><b>Main diagnosis:</b> refractory focal nonconvulsive status epilepticus after a convulsion (total 2 hours 57 minutes, 06:55 to 09:52), from an old left middle cerebral artery infarct.<br>
<b>Set off by:</b> four days without levetiracetam (eight doses, refill waiting for a prior authorization) and about four hours of sleep a night.<br>
<b>Also:</b> Todd paralysis of the right arm, 14 hours, resolved. Aphasia after the seizures, back to baseline on Day 3. Raised CK, peak 2,840 U/L, kidneys normal. Low blood pressure during fosphenytoin, brief. Bite of the tongue, abrasion of the left elbow.</p>
<p><b>Course.</b> The convulsion stopped at 07:31 after midazolam 5 mg IM and lorazepam 2 mg IV, doses below those recommended for 74 kg. She did not wake. At 08:22 neurology found a Glasgow score that had stopped rising at 8, eyes turned to the right, and a 3 per second twitch of the right eyelid and mouth. EEG at 08:50 showed one focal seizure after another from the left temporoparietal region. They paused for a few minutes after lorazepam 4 mg, became fewer after levetiracetam 4,440 mg, and stopped at 09:52 after fosphenytoin 1,480 mg PE. No intubation and no anesthetic. EEG for a further 24 hours showed none. She opened her eyes to voice at 14:00, spoke single words on Day 1 and phrases on Day 2, and was at her baseline on Day 3.</p>
<p><b>Tests.</b> CT head: old infarct only. MRI Day 2: thin cortical diffusion change around the infarct and in the left pulvinar, from the seizures; no new infarct; vessels open. EEG as above. Levetiracetam level before treatment below 2 mg/L. LDL 68, HbA1c 5.6%. Last CK 880. Lumbar puncture not done: no fever, supple neck, cause known. <b>Pending:</b> none of the team’s own tests. Blood cultures, if any were sent, are read until Day 5.</p>
<p><b>At discharge.</b> T 36.7 °C, HR 72, BP 124/76. Glasgow 15. Names 9 of 10 objects, full sentences with a pause for a word now and then. Strength, eyes, fields and walking normal.</p>
<p><b>Medicines.</b></p>
<ul>
<li><b>Changed:</b> levetiracetam 1,500 mg twice daily (two 750 mg tablets, morning and evening). 360 tablets, 90 days, in her hand; automatic refill. Attending’s choice for a margin until the MRI clears. The epilepsy attending would have returned to 1,000 mg. Review at week 6, earlier if irritable or low in mood.</li>
<li><b>New:</b> midazolam 5 mg nasal spray, two boxes, for a seizure over 5 minutes or a second one within the day. Trained, explained back.</li>
<li><b>Same:</b> aspirin 81 mg, atorvastatin 40 mg.</li>
<li><b>Not continued:</b> fosphenytoin (one load), enoxaparin.</li>
</ul>
<p><b>Told and understood</b> (patient and daughter, in writing, English and Spanish): what happened and why; no driving until the state rule is met; SUDEP; the warning signs, a stuck word or a pull at the right mouth; showers instead of baths, no heights, no slicer, fryer or walk-in alone; seven hours of sleep; little alcohol; no new medicine without asking; call when 10 days of tablets are left, and pay cash rather than miss a dose.</p>
<p><b>Come back or call 911 for:</b> a seizure longer than 5 minutes, a second one within 24 hours, no waking within 30 minutes, new weakness or loss of speech, fever with a stiff neck, thoughts of self-harm, dark urine.</p>
<p><b>Appointments.</b> Pharmacist’s phone call in one week. MRI and EEG at week 6, epilepsy clinic the same day. Speech therapy twice, then as needed. Primary care in two weeks: CK and creatinine. Off work for two weeks, then half days for two.</p>
<p><b>For the community neurologist.</b> The authorization runs for 12 months. We suggest a flag on refill requests for antiseizure drugs, so that they are answered the same day.</p>` },

{ id: "n-clinic", phase: 4, after: "p-clinic", title: "Epilepsy clinic, 6 months", author: "Epilepsy attending", time: "Month 6 · 09:30", body: `
<p><b>Since discharge.</b> No seizure, large or small. No missed dose. The rescue spray has not been used; one lives in the kitchen drawer and one in the school office. Day 11: the pharmacist called, tablets in the house, none missed. Back at work half days after two weeks and full days after four. She runs the cafeteria again and does the seating plan with a colleague, in the afternoon.</p>
<p><b>Week 6, for the record.</b> MRI: the diffusion change in the cortex and the pulvinar has gone, the old infarct is unchanged, nothing new. EEG: left temporal slow waves with rare sharp waves, no seizure. Levetiracetam before the morning dose 24 mg/L (10–40). Marisol reported that her mother was short-tempered from the second week, “like the first time.” No low mood, no thoughts of harming herself. Dose lowered to 1,000 mg twice daily over two weeks. The temper settled within a month.</p>
<p><b>Today she says:</b> “I count them on the first of the month. If there’s fewer than twenty I call.” Sleeps seven hours, most nights. One glass of wine on a weekend.</p>
<p><b>Examination.</b> T 36.6 °C, HR 70, BP 122/74, 73 kg. Alert, warm, quick. Names 9 of 10 objects, a pause for a word now and then, same as before. Fields full, eyes full, face even. Strength 5 of 5, no drift. Reflexes a little brisker on the right, both plantars down. Walks and turns normally.</p>
<p><b>Assessment.</b> Focal epilepsy from an old left middle cerebral artery infarct. Focal nonconvulsive status epilepticus six months ago after four days without treatment and little sleep. Full recovery. The drug did not fail; the supply did, and that has been repaired.</p>
<p><b>Plan.</b></p>
<ul>
<li>Levetiracetam 1,000 mg twice daily, 90 days at a time. Lifelong treatment is likely: the scar stays. If a seizure breaks through on full treatment, add a second drug and discuss surgery.</li>
<li>Rescue spray: new boxes when the date runs out, retraining of the kitchen staff in the fall.</li>
<li>Driving: six months free of seizures. The state form is filled in and signed today; she drives when the state answers.</li>
<li>Last period 11 months ago, so menopause next month by definition. Levetiracetam needs no change; vitamin D level with primary care.</li>
<li>Aspirin and atorvastatin for the stroke, blood pressure at goal.</li>
<li>The authorization runs out in six months. Renewal is in our calendar for a month before that.</li>
</ul>
<p><b>Next visit:</b> six months, sooner for any warning sign.</p>` }
  ]
});

/* every drug given */
CASEPACK({ id: "status",
  mar: [
    { phase: 1, med: "Oxygen", given: "07:05 mask 15 L · 07:35 cannula 4 L · 08:20 2 L", note: "SpO₂ 86% on air at 07:05, 96% two minutes later." },
    { phase: 1, med: "Midazolam 5 mg IM", given: "once, 07:06, left deltoid (ambulance)", note: "One dose. Agency protocol allows a second after 10 minutes; not given. Weight estimated at 60 kg." },
    { phase: 1, med: "Lorazepam 1 mg IV", given: "once at 07:22, once at 07:29", note: "2 mg in all. Bed scale at 07:24: 74 kg." },
    { phase: 1, med: "Lactated Ringer’s 500 mL IV", given: "once, 07:24 to 08:26", note: "Lactate 6.2 mmol/L." },
    { phase: 1, med: "Levetiracetam 500 mg IV", given: "once, 07:40 to 07:52", note: "Order-set dose, “home medication continued.”" },
    { phase: 2, after: "p-drugs1", med: "Lorazepam 4 mg IV", given: "once, 08:56, over 2 minutes", note: "Full single dose. EEG broke up for 6 minutes. 6 mg in all since 07:22." },
    { phase: 2, after: "p-drugs1", med: "Levetiracetam 4,440 mg IV", given: "once, 09:00 to 09:10", note: "60 mg/kg × 74 kg (upper limit for one dose 4,500 mg). With the first bag 4,940 mg." },
    { phase: 2, after: "p-drugs1", until: 3, med: "Oxygen by cannula", given: "3 L since 09:00", note: "SpO₂ 96% or more after the drugs." },
    { phase: 2, after: "p-drugs2", until: "p-two", med: "Fosphenytoin 1,480 mg PE IV", given: "running since 09:25 at 148 mg PE/min", note: "20 mg PE/kg × 74 kg. ECG monitored, pressure every 2 minutes. One load, no maintenance." },
    { phase: 2, after: "p-two", med: "Fosphenytoin 1,480 mg PE IV", given: "once, 09:25 to 09:39", note: "20 mg PE/kg × 74 kg. Started at 148 mg PE/min, halved at 09:31 for BP 96/54. ECG monitored. One load, no maintenance." },
    { phase: 2, after: "p-two", med: "Lactated Ringer’s 250 mL IV", given: "once, 09:31 to 09:39", note: "Low blood pressure during fosphenytoin; 112/66 at 09:40." },
    { phase: 3, until: "p-day", med: "Oxygen by cannula", given: "09:00 3 L · 10:45 2 L · 14:00 1 L", note: "SpO₂ never below 96% after the drugs." },
    { phase: 3, after: "p-day", med: "Oxygen by cannula", given: "09:00 3 L · 10:45 2 L · 14:00 1 L · off at 18:00", note: "SpO₂ never below 96% after the drugs." },
    { phase: 3, until: "p-mri", med: "Lactated Ringer’s IV", given: "125 mL/h since Day 0 11:00", note: "Raised CK." },
    { phase: 3, after: "p-mri", med: "Lactated Ringer’s IV", given: "125 mL/h Day 0 11:00 to Day 1 19:00 · 75 mL/h to Day 2 08:00", note: "Raised CK. Urine 2,550 mL and 2,890 mL in the first two days." },
    { phase: 3, after: "p-day", until: 4, med: "Enoxaparin 40 mg under the skin", given: "every evening at 18:00, first on Day 0", note: "Prevention; earlier calf vein clot." },
    { phase: 4, med: "Enoxaparin 40 mg under the skin", given: "Day 0 to Day 2 at 18:00", note: "Prevention; earlier calf vein clot. Stopped when she walked the corridor alone." },
    { phase: 3, after: "p-day", med: "Levetiracetam 1,500 mg IV", given: "once, Day 0 21:00", note: "Twelve hours after the load." },
    { phase: 3, after: "p-refill", med: "Levetiracetam 1,500 mg by mouth", given: "every 12 hours from Day 1 09:45", note: "First tablets after the swallow test at 09:30." },
    { phase: 3, after: "p-refill", med: "Aspirin 81 mg by mouth", given: "every morning from Day 1 10:00", note: "One dose missed on Day 0 (nothing by mouth)." },
    { phase: 3, after: "p-refill", med: "Atorvastatin 40 mg by mouth", given: "every evening from Day 1 21:00", note: "" },
    { phase: 3, after: "p-mri", med: "Acetaminophen 650 mg by mouth", given: "Day 1 10:15, 20:30 · Day 2 09:00", note: "Sore tongue and thighs." },
    { phase: 3, after: "p-mri", med: "Gadolinium contrast IV, for MRI", given: "once, Day 2 10:05", note: "eGFR 89. No reaction." },
    { phase: 4, after: "p-spray", med: "Discharge: levetiracetam 750 mg tablets, two twice daily", given: "360 tablets, 90 days, handed over Day 4", note: "Last dose on the ward Day 4 09:00. Automatic refill. Reviewed at week 6." },
    { phase: 4, after: "p-spray", med: "Discharge: midazolam 5 mg nasal spray", given: "Two boxes, handed over Day 4", note: "One spray; a second in the other nostril after 10 minutes if still seizing." }
  ],

  timeline: [
    { phase: 1, t: "6 years before", e: "Left ankle fracture, plate and screws. Twelve days later an infarct in a branch of the left middle cerebral artery; clot in the calf, patent foramen ovale, closed four months later. Mild word-finding trouble remains." },
    { phase: 1, t: "5 years before", e: "First convulsion, at 47. About two a year at first. Levetiracetam 1,000 mg twice daily." },
    { phase: 1, t: "19 months before", e: "Last convulsion." },
    { phase: 1, t: "7 months before", e: "Clinic visit: no seizure for 12 months, driving form signed." },
    { phase: 2, t: "Day −34 · Saturday", e: "Picks up 60 tablets of levetiracetam, enough for 30 days." },
    { phase: 2, t: "Day −8 · Thursday", e: "Asks for the refill. The new insurer wants a prior authorization; the pharmacy faxes the clinic." },
    { phase: 2, t: "Day −4 · Monday", e: "Takes the last tablet with her coffee." },
    { phase: 2, t: "Day −2 · Wednesday", e: "Second fax. In the evening, 15 seconds without speech at the sink, right mouth pulling." },
    { phase: 1, t: "Day 0 · 06:55", e: "School kitchen: stuck on a word, right mouth pulls, eyes to the right, then a convulsion." },
    { phase: 1, t: "Day 0 · 07:04", e: "Ambulance crew at the patient. SpO₂ 86% on air. Midazolam 5 mg IM at 07:06." },
    { phase: 1, t: "Day 0 · 07:19", e: "ED 2, right arm and face still jerking." },
    { phase: 1, t: "Day 0 · 07:22", e: "IV line, labs, lorazepam 1 mg IV. A second milligram at 07:29." },
    { phase: 1, t: "Day 0 · 07:31", e: "Limb jerking stops, 36 minutes after onset." },
    { phase: 1, t: "Day 0 · 07:40", e: "Levetiracetam 500 mg IV." },
    { phase: 2, t: "Day 0 · 07:50", e: "The nurse charts a fluttering right eyelid, and again at 08:05." },
    { phase: 1, t: "Day 0 · 07:55", e: "CT head: old infarct, nothing new." },
    { phase: 1, t: "Day 0 · 08:15", e: "Neurology paged: “Floor bed, EEG in the morning?”" },
    { phase: 2, t: "Day 0 · 08:22", e: "Neurology at the bedside. Glasgow 8 and not rising, eyes to the right, even twitch of the right face." },
    { phase: 2, t: "Day 0 · 08:28", e: "Floor bed given back. EEG called." },
    { phase: 2, t: "Day 0 · 08:31", e: "Marisol arrives: the tablets ran out on Monday. The pharmacist confirms it at 08:38." },
    { phase: 2, t: "Day 0 · 08:50", e: "EEG running, 79 minutes after the limbs stopped." },
    { phase: 2, after: "p-drugs1", t: "Day 0 · 08:56", e: "Lorazepam 4 mg. The EEG breaks up for six minutes." },
    { phase: 2, after: "p-drugs1", t: "Day 0 · 09:00", e: "Levetiracetam 4,440 mg over 10 minutes. Seizures back on the EEG at 09:02." },
    { phase: 2, after: "p-two", t: "Day 0 · 09:25", e: "Fosphenytoin 1,480 mg PE. Blood pressure 96/54 at 09:31, rate halved." },
    { phase: 2, after: "p-two", t: "Day 0 · 09:52", e: "Last seizure on the EEG ends, 2 hours 57 minutes after onset." },
    { phase: 3, t: "Day 0 · 10:05", e: "Marisol is told what the EEG showed." },
    { phase: 3, t: "Day 0 · 10:40", e: "Neuro ICU, bed 7. No tube, no anesthetic." },
    { phase: 3, after: "p-q6", t: "Day 0 · 14:00", e: "Opens her eyes to voice and squeezes with the left hand." },
    { phase: 3, after: "p-day", t: "Day 0 · 23:50", e: "Right arm back to full strength after 14 hours." },
    { phase: 3, after: "p-refill", t: "Day 1", e: "Single words. Swallows safely. EEG off at 10:30, no seizure for 24 hours. CK 2,840." },
    { phase: 3, after: "p-mri", t: "Day 2", e: "Short phrases. MRI at 09:40. To Neurology 9 East." },
    { phase: 3, after: "p-map", t: "Day 2 · 11:15", e: "MRI read: thin cortical change around the old infarct and in the left pulvinar, no new infarct." },
    { phase: 4, after: "p-q8", t: "Day 3", e: "Language back to her usual. Levetiracetam level from Day 0 below 2 mg/L. Prior authorization approved. Family meeting." },
    { phase: 4, after: "p-spray", t: "Day 4 · 11:30", e: "Home, with 90 days of tablets and a rescue spray." },
    { phase: 4, after: "p-clinic", t: "Week 6", e: "MRI: the change around the infarct has gone. Irritable; levetiracetam lowered to 1,000 mg twice daily." },
    { phase: 4, after: "p-clinic", t: "Month 6", e: "No seizure, no missed dose. Runs the cafeteria." }
  ]
});
