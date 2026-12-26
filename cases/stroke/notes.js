/* Notes, medications and timeline of the stroke case. Fictional patient. Every value comes from dossiers/stroke.facts.md. */
CASEPACK({ id: "stroke",

notes: [

  /* ================= phase 1 ================= */
  { id: "n-ems", phase: 1, title: "Ambulance run sheet", author: "Paramedic R. Talbot, Medic 7", time: "Day 0 · 07:06",
    body: `<p><b>Times:</b> call 06:14 · at the patient 06:22 · left the scene 06:36 · hospital told 06:42 · hospital 07:02.</p>
<p><b>Complaint (wife):</b> “My husband cannot speak.”</p>
<p><b>Story:</b> 67-year-old man, found by his wife at 06:10 sitting on the side of the bed, not speaking, right arm limp. She last saw him normal at 23:00, when they turned off the light. She heard him go to the bathroom some time in the night and did not see him. No fall heard. No convulsion. Hypertension, diabetes, high cholesterol. Pill bottles checked: lisinopril, metformin, atorvastatin, aspirin. No blood thinner. No allergies.</p>
<p><b>Scene:</b> bedroom on the second floor, tidy. Bed dry. One slipper on, one under the bed. Small dog, friendly. Brought down in the stair chair.</p>
<p><b>Findings:</b> awake, follows some commands. Eyes to the left. Right side of the face droops, right arm falls, no grip on the right, right leg weak. Says one word again and again. Pupils equal. No injury. Skin warm and dry.<br><b>Los Angeles Motor Scale 5 of 5</b> (face 1, arm 2, grip 2).</p>
<p><b>Vital signs:</b> 06:24: 182/96, 88, 18, 95% on air. 06:25: glucose 151 mg/dL. 06:36: 178/94, 86. 06:52: 180/94, 90, 18, 96%.</p>
<p><b>Monitor:</b> sinus rhythm with a few early beats. Strip attached.</p>
<p><b>Care:</b> head at 30 degrees, 18-gauge line at the left elbow, saline lock. No oxygen, no aspirin, nothing by mouth. Neighbor asked to put the aspirin away.</p>
<p><b>Destination:</b> 26 minutes, past the nearer hospital (11 minutes), because the motor scale was 4 or more (county stroke protocol).</p>
<p><b>Handoff:</b> 07:02, ED 4, to D. Brandt, RN, and Dr. Adeyemi. No change on the way.</p>` },

  { id: "n-triage", phase: 1, title: "ED triage and stroke alert nursing note", author: "D. Brandt, RN", time: "Day 0 · 07:08",
    body: `<p>67M by ambulance, stroke alert called ahead at 06:42. Door 07:02, straight to ED 4. ESI 2.</p>
<p><b>Told by the wife, Carmen:</b> “He looks at me and says ya, ya, and nothing else.” In bed at 23:00, found at 06:10. Hypertension, type 2 diabetes, high cholesterol. Aspirin, no blood thinner. No known allergies.</p>
<p><b>Vital signs 07:02:</b> 36.7 °C, HR 84, BP 174/92 left arm, RR 18, SpO₂ 96% on air. No sign of pain. <b>Fingerstick 148 mg/dL</b> at 07:04. <b>82 kg</b> on the bed scale at 07:03.</p>
<p><b>Lines and blood:</b> 18-gauge left elbow (ambulance), 20-gauge left forearm. Blood drawn 07:06 and sent: CBC, metabolic panel, PT/INR, aPTT, troponin, ethanol, type and screen.</p>
<p><b>Safety:</b> nothing by mouth, sign on the bed. Swallow screen not done. Skin intact, small bruise under the left thumbnail. Fall precautions. Glasses with the wife. Language: English. Interpreter: not asked for.</p>
<p><b>Stroke alert form:</b> last known well 23:00. Box ticked: “found on waking.” Hours since last known well: 8. <b>Order set opened by the form: “Stroke alert, more than 6 hours”</b> (CT head without contrast, ECG, blood as above, neurology, admit to the stroke unit, MRI brain).</p>
<p>Wife in the chair beside him. Daughter Lucía on her way.</p>` },

  { id: "n-ed", phase: 1, title: "ED provider note", author: "Dr. M. Adeyemi, Emergency Medicine attending", time: "Day 0 · 07:10 (in progress)",
    body: `<p><i>Care taken over at 07:00 from the night team; patient seen at the door.</i></p>
<p><b>HPI:</b> 67-year-old right-handed man with hypertension, type 2 diabetes and high cholesterol, brought in by ambulance because he cannot speak and his right side is weak. His wife found him at 06:10. Last known well 23:00, when he went to bed, so 8 hours before arrival. She did not see a convulsion or a fall and he did not complain of headache. Takes aspirin, no anticoagulant.</p>
<p><b>Medications:</b> lisinopril 20 mg, metformin 1,000 mg twice daily, atorvastatin 20 mg, aspirin 81 mg. <b>Allergies:</b> none known. <b>Social:</b> lives with his wife, former smoker, retired bus driver, independent.</p>
<p><b>Exam:</b> BP 174/92, HR 84, SpO₂ 96% on air, 36.7 °C, glucose 148. Awake. Does not answer questions, not oriented. Right facial droop. Right arm 1 to 2/5, right leg about 3/5. Fields not tested, does not cooperate. Heart regular. Lungs clear. Abdomen soft. No sign of injury. GCS 13.</p>
<p><b>Results so far:</b> fingerstick 148. Other blood sent. ECG being recorded.</p>
<p><b>Assessment:</b> probable acute stroke in the left hemisphere, found on waking. Bleeding must be excluded. Last known well is 8 hours ago, so he is outside the 4.5-hour window for a thrombolytic. Hypoglycemia excluded. Also considered: weakness after an unwitnessed seizure; infection bringing back an old deficit (afebrile, no old stroke known).</p>
<p><b>Plan</b> (stroke alert order set, more than 6 hours):</p>
<ul><li>CT head without contrast now. No contrast until the creatinine is back: diabetic, on metformin.</li>
<li>Nothing by mouth. Head of the bed at 30 degrees. Leave the blood pressure alone unless above 220/120.</li>
<li>If there is no blood: aspirin 325 mg after a swallow screen, stroke unit, MRI brain (slot asked for: 10:30).</li>
<li>Neurology paged at 07:05 for admission.</li></ul>
<p>Discussed with his wife, who agrees with the plan.</p>` },

  /* ================= phase 2 ================= */
  { id: "n-pharm", phase: 2, title: "ED pharmacist: medication history and drug check", author: "M. Tran, PharmD", time: "Day 0 · 07:35",
    body: `<p>Called to the scanner with the stroke alert. Sources: the bottles in the wife’s bag, the wife, his pharmacy by phone, two years of fills.</p>
<ul><li><b>Lisinopril</b> 20 mg every morning. Last dose yesterday 08:00. Filled on the 3rd. A gap of 15 days in July.</li>
<li><b>Metformin</b> 1,000 mg twice daily. Last dose yesterday 19:30.</li>
<li><b>Atorvastatin</b> 20 mg at bedtime. Last dose yesterday 22:30.</li>
<li><b>Aspirin</b> 81 mg every morning. Last dose yesterday 08:00.</li>
<li><b>Ibuprofen</b> 400 mg from the store, two or three times a week, last on Monday. Not in any record until now.</li></ul>
<p><b>Anticoagulants:</b> none, in the bag or in two years of fills. <b>Insulin or sulfonylurea:</b> none. <b>Allergies:</b> none. Contrast in 2011 without a reaction.</p>
<p><b>Contrast:</b> 110 mL iohexol given. Creatinine 1.0 mg/dL two months ago. Metformin is no reason to delay a scan; today’s creatinine is on its way.</p>
<p><b>If the team asks for a lytic</b> (weight 82 kg, bed scale): tenecteplase 0.25 mg/kg = <b>20.5 mg</b> IV once (maximum 25 mg); or alteplase 0.9 mg/kg = <b>73.8 mg</b>, 7.4 mg over one minute and 66.4 mg over 60 minutes (maximum 90 mg). Both kits are with me at the scanner. Nothing mixed, nothing given.</p>
<p><b>Checklist:</b> BP below 185/110: yes, 174/92. Glucose above 50: yes. Platelets 214. INR pending; with no anticoagulant and no bleeding history there is no need to wait for it. Surgery, head injury or internal bleeding in the last months: none according to the wife. Blood on the CT: none on the first look.</p>
<p><b>Flag:</b> he takes an ACE inhibitor. If a lytic is given, look at the lips and tongue every 15 minutes, with the airway kit, epinephrine, an antihistamine and a steroid within reach.</p>` },

  /* ================= phase 3 ================= */
  { id: "n-neuro", veil: "This note holds the whole morning as we saw it: story, examination, scans, decision and orders, with answers that you may not have asked for. Write your own first.", phase: 3, title: "Neurology consult note", author: "Neurology consult, with Dr. I. Novak (stroke attending)", time: "Day 0 · 08:05 (seen 07:09)",
    body: `<p><b>Question from the ED:</b> admit to stroke for an MRI today if the CT shows no blood.</p>
<p><b>Short answer:</b> the stroke unit can wait. The left middle cerebral artery is blocked in its first segment (M1), the core is small and the tissue at risk is large. He left for the angiography suite at 07:52 for thrombectomy. No lytic. Neuro ICU afterwards.</p>
<p><b>History</b> (his wife Carmen, his daughter by phone, the paramedic; he cannot give one). 67-year-old right-handed man, Spanish first, fluent English. Modified Rankin scale 0. Last known well 23:00, in bed, in normal conversation; last text message 22:41. Around 04:00 his wife heard him walk to the bathroom and back. She did not see him and neither spoke, so the last known well does not move. Found at 06:10 on the edge of the bed, saying only “ya,” right arm and leg weak, unchanged since. No headache, vomiting, convulsion, tongue bite, incontinence, fall, fever, neck pain or chest pain. No earlier spells. Twice this year a pressure machine at the pharmacy printed “irregular heartbeat,” and at night he sometimes feels his heart “dance” for ten to twenty minutes. Snores and stops breathing. Father: stroke at 71, irregular heart.</p>
<p><b>Past history and drugs:</b> hypertension, type 2 diabetes, high cholesterol. Lisinopril 20 mg, metformin 1,000 mg twice daily, atorvastatin 20 mg, aspirin 81 mg, ibuprofen now and then. No anticoagulant. No allergies. Metal splinter taken out of the left eye in 1994. Stopped smoking at 50.</p>
<p><b>Examination, 07:09 to 07:16:</b> BP 174/92, pulse 84 with 5 early beats in the minute, 36.7 °C, glucose 148. Awake and attentive. Severe nonfluent aphasia in both languages; closes his eyes when asked, does not grip. Eyes rest to the left and pass the midline only a little. No blink to threat from the right. Right lower face nearly still, forehead spared. Right arm: no effort against gravity, the hand worst. Right leg: down on the bed before 5 seconds. Less response to a pinch on the right. Right plantar up. No neglect, no twitching, no bruit, no murmur, no Horner.<br><b>NIHSS 17:</b> questions 2, commands 1, gaze 1, visual 2, face 2, right arm 3, right leg 2, sensory 1, language 2, dysarthria 1. Unchanged at 07:38.</p>
<p><b>Data:</b> <b>CT 07:21:</b> no blood; dense left M1; left insular ribbon lost, left lentiform nucleus faint; ASPECTS 8. <b>CT angiography 07:27:</b> left M1 cut off 12 mm beyond the end of the carotid artery, good collaterals; both neck arteries open with mild plaque; normal arch. <b>Perfusion 07:31:</b> core 14 mL (rCBF below 30%), Tmax above 6 seconds 118 mL, mismatch 104 mL, ratio 8.4. <b>ECG 07:12:</b> sinus rhythm 78, frequent early atrial beats, signs of a large left atrium. Platelets 214, INR 1.0; creatinine 1.1, back after the contrast.</p>
<p><b>Localization:</b> nonfluent speech and eyes to the left put the lesion in the left frontal lobe. The lost right half-field adds the visual fibers behind it. Face and hand worse than the leg fit the outer surface of the brain; the leg is weak because the deep fibers are taken too. Cortex and deep tissue on one side together mean one large artery near its beginning, not a branch and not a small deep stroke. Normal wakefulness and full reflex eye movements speak against the basilar artery.</p>
<p><b>Considered, and what settled it:</b></p>
<ul><li>Bleeding: the same signs are possible. No blood on CT.</li>
<li>Weakness after a seizure: none seen, dry bed, clean tongue. The cut-off artery explains him better.</li>
<li>Low sugar: 148.</li>
<li>Branch occlusion: would fit the speech and the face. The leg, the gaze and the total of 17 spoke for the trunk.</li>
<li>Torn carotid artery: no neck pain, no Horner, normal wall on the scan.</li>
<li>Infected heart valve: no fever, no murmur, clean nails.</li>
<li>Old stroke returning with an infection: no old deficit, afebrile.</li></ul>
<p><b>Assessment:</b> acute ischemic stroke found on waking, left M1 occlusion, NIHSS 17, small core 8 h 40 min after he was last known well. He meets the criteria of both late-window trials, DAWN and DEFUSE 3. By perfusion he also qualified for a late lytic (5 h 05 min after the midpoint of sleep). We did not give it: the angiography team was ready in 30 minutes, trials of a lytic before thrombectomy in this window showed no gain, and he takes lisinopril. Had the team been out of reach, we would have given tenecteplase 20.5 mg.<br>The cause is open. A clot from the heart leads the list: early beats, a large atrium on the ECG, the printouts from the pharmacy. The plaque in the neck is an unlikely source.</p>
<p><b>Recommendations:</b></p>
<ul><li>Thrombectomy now, under sedation if he stays calm.</li>
<li>Do not lower 168/90. Once the artery is open: systolic 140 to 180 for 24 hours, not below 140.</li>
<li>Nothing by mouth until a swallow screen. No dextrose. Glucose 140 to 180 mg/dL.</li>
<li>No aspirin, heparin or other blood thinner before tomorrow’s MRI.</li>
<li>Neuro checks every 15 minutes for 2 hours, every 30 minutes for 6 hours, then hourly. CT at once for a rise of 4 points, a new headache or vomiting.</li>
<li>Rhythm monitor from the first minute, alarms on, strips kept.</li>
<li>Tomorrow: MRI (neuroradiology has cleared the orbits on today’s CT), echocardiogram, HbA1c, lipids, TSH. Speech, physical and occupational therapy.</li>
<li>His wife is his health care agent and has given consent. Daughter arriving.</li></ul>` },

  { id: "n-ir", after: "p-q7", phase: 3, title: "Neurointerventional procedure note", author: "Dr. S. Lindqvist, Neurointerventional", time: "Day 0 · 09:05",
    body: `<p><b>Procedure:</b> cerebral angiography and mechanical thrombectomy, LEFT middle cerebral artery. <b>Anesthesia:</b> Dr. P. Rao, monitored sedation, no tube. Name, side and consent read aloud at 07:58.</p>
<p><b>Indication:</b> left M1 occlusion found on waking, NIHSS 17, ASPECTS 8, core 14 mL, mismatch 104 mL, last known well 23:00. Independent before.</p>
<p><b>Consent:</b> from his wife and health care agent, Carmen Vidal, 07:42 to 07:50, with neurology present. I told her that a clot closes the main artery to the left side of his brain; that without treatment most people in his situation stay dependent on others, and that with it close to half are independent again at three months; and that the risks are bleeding in the brain that makes things worse (about 5 in 100), injury to an artery, a piece of clot that travels on, trouble at the groin, and failure to open the artery. She asked whether he would feel it and whether he would speak again. The risks were repeated in Spanish by the interpreter line. She signed. He nodded when she told him, which I record as assent, not as consent.</p>
<p><b>Technique:</b> right femoral puncture under ultrasound at 08:12, 8 French sheath. Guide catheter in the left internal carotid artery at 08:20. No heparin bolus; catheters flushed with heparinized saline. A microcatheter was passed through the clot over a wire. At 08:30 a 4 × 40 mm stent retriever was opened across the clot and left for six minutes, with a large-bore suction catheter at its near end. Both were withdrawn together under suction at 08:36. A dark red clot, 12 mm long, was in the suction catheter; sent to pathology.</p>
<p><b>Findings, 08:24:</b> the left middle cerebral artery ends in its first segment with a curved edge. The anterior cerebral artery fills well and feeds the upper branches backward over the surface, late.<br><b>Findings, 08:41:</b> the trunk and both divisions are open. One small branch behind stays slow. <b>eTICI 2c, about 95% of the territory, after one pass.</b> No narrowing where the clot had been. No tear, no leak of contrast, no spasm that needed treatment. Left carotid artery in the neck: mild plaque, no stenosis.</p>
<p><b>Times:</b> door to puncture 70 min · door to first device 88 min · puncture to reperfusion 29 min · last known well to reperfusion 9 h 41 min. Fluoroscopy 14 min, iohexol 300 85 mL, blood loss under 30 mL.</p>
<p><b>Drugs:</b> dexmedetomidine, fentanyl 25 mcg twice, lidocaine 1% 10 mL in the groin. No lytic by any route, no antiplatelet drug. Systolic pressure 160 to 172 throughout.</p>
<p><b>Afterwards:</b> groin closed with a closure device at 08:52, soft, both foot pulses present. He moved the right fingers at 08:46. At 09:10 he said “agua.”</p>
<p><b>Orders from us:</b> right leg straight until 14:00. Groin and foot pulses with every neuro check. Call us for swelling, back pain or a cold foot. Pressure and blood thinners: neurology and the neuro ICU write them.</p>` },

  { id: "n-icu", after: "p-alarm", veil: "This note holds the orders for the first night: pressure, food, fluids, blood thinners. Decide first what you would order.", phase: 3, title: "Neuro ICU admission note", author: "Dr. J. Farrell, Neurocritical care", time: "Day 0 · 10:00",
    body: `<p>67M, arrives at 09:30 after thrombectomy of a left M1 occlusion: eTICI 2c at 08:41, one pass, no lytic. Found on waking, last known well 23:00. Hypertension, diabetes, high cholesterol. Details in the neurology note.</p>
<p><b>Examination 09:30:</b> drowsy from the sedation, wakes to voice. Two or three words at a time, with long gaps: “Carmen,” “agua, por favor.” Says his name. Eyes move to both sides. Sees a hand in the upper right corner about half of the time. Right face droops less than before. Right arm lifts and falls after 4 seconds, right leg drifts. <b>NIHSS 9:</b> questions 1, visual 1, face 1, right arm 2, right leg 1, sensory 1, language 1, dysarthria 1. BP 172/90, HR 80, sinus with early beats, RR 16, SpO₂ 97% on air, 36.6 °C, glucose 139. Right groin flat and dry, both feet warm.</p>
<ul><li><b>Brain:</b> checks every 15 minutes for 2 hours, every 30 for 6, then hourly. CT at once for 4 points or more, headache, vomiting or sleepiness. MRI tomorrow morning. The infarct is expected to be small; swelling that needs surgery is unlikely.</li>
<li><b>Pressure:</b> systolic 140 to 180 until 08:41 tomorrow. <b>172/90 is inside the range: no drug.</b> Labetalol 10 mg IV or a nicardipine drip only above 180. Below 140: look for bleeding, stop sedatives, give fluid, call me. Lisinopril on hold.</li>
<li><b>Heart:</b> monitor with alarms on. Many early atrial beats. Troponin 18, then 19 ng/L, flat. Echocardiogram tomorrow.</li>
<li><b>Lungs:</b> room air. Flat until 14:00 for the groin, then head at 30 degrees.</li>
<li><b>Food and fluid:</b> nothing by mouth. Nurse swallow screen after 14:00. Normal saline 75 mL per hour, no dextrose. External urinary catheter, no Foley. Creatinine tomorrow after 195 mL of contrast.</li>
<li><b>Sugar:</b> every 6 hours. Insulin only above 180.</li>
<li><b>Blood:</b> no aspirin, no heparin tonight. Compression sleeves from 15:00.</li>
<li><b>Temperature:</b> look for a cause and give acetaminophen above 38 °C.</li>
<li><b>Lines:</b> 18-gauge left elbow, 20-gauge left forearm. Nothing in the right arm.</li>
<li><b>Code:</b> full. Agent: his wife Carmen, at the bedside. She asked for a chair that reclines; found one.</li>
<li><b>Next:</b> 24 hours here, then the stroke unit.</li></ul>` },

  { id: "n-night", after: "p-alarm", phase: 3, title: "Night nurse: monitor alarm", author: "K. Osei, RN", time: "Day 0 · 22:55",
    body: `<p>22:40 alarm IRREGULAR HR while we were turning him. Rate 118, was 76. I thought it was movement, but it went on when he lay still. Beats narrow, no pattern to the gaps. I cannot find P waves.</p>
<p>He is comfortable, no chest pain, says “bien.” BP 148/86, SpO₂ 96% on air, 36.8 °C. Neuro check added at 22:50: 6, the same as at 22:00. Groin unchanged, bruise 2 cm.</p>
<p>Strip printed and clipped to the front of the chart. Resident called at 22:55. Still going on as I write.</p>` },

  { id: "n-night2", after: "p-strip", phase: 3, title: "Night resident, and the nurse at 02:05", author: "Dr. L. Brandão, neuro ICU resident · K. Osei, RN", time: "Day 0 · 23:20, Day 1 · 02:05",
    veil: "This note says what the resident did about the alarm, and what was left alone. Decide first what you would do at 23:00.",
    body: `<p><b>Resident, 23:20:</b> seen at 23:05. Awake, names 4 of 6, right arm and leg drift, NIHSS 6, unchanged. Rate 90 to 130, irregular, narrow complexes. I do not see P waves on this strip, but the baseline is noisy. No signs of heart failure. Pressure inside the ordered range.</p>
<p>Potassium 3.9, magnesium 1.9 mg/dL (sent 23:05). TSH added to the morning blood.</p>
<p><b>Plan:</b> he is stable and needs no drug for the rate at this pressure. He is 14 hours out from a femoral puncture and a reopened artery, with no picture of the brain since, so I am not starting anything that thins the blood tonight, whatever this rhythm is called. The strip and the start and stop times go on the front of the chart. I will ask cardiology to read them with us at 07:30. If the rate stays above 130, the pressure falls below 140 or the check changes: call me, 12-lead ECG, CT.</p>
<p><b>Nurse, 02:05:</b> regular again since 01:50, rate 84, early beats as before. Second strip printed. Lasted 3 hours 10 minutes. Slept through it. Wife asleep in the chair, not woken.</p>` },

  /* ================= phase 4 ================= */
  { id: "n-cards", after: "p-journey", veil: "This note names the rhythm and says what follows from it. Read the strip of the night yourself first (note of the night nurse, or the monitor under Flowsheets).", phase: 4, title: "Cardiology consult", author: "Dr. L. Haddad, Cardiology", time: "Day 1 · 08:30",
    body: `<p><b>Question:</b> read two monitor strips from last night; is this the cause of the stroke?</p>
<p><b>Answer:</b> <b>atrial fibrillation</b>, 22:40 to 01:50, 3 hours 10 minutes, 90 to 130 per minute. It starts after an early atrial beat and stops by itself. Yes, it is the likely cause.</p>
<p><b>History</b> (wife; he adds words of his own): the pressure machine at the pharmacy printed “irregular heartbeat” in March and in October. She has the slips in her purse now. At night his heart “dances” for ten to twenty minutes. Last Sunday he sat down on his daughter’s stairs, out of breath. No fainting, no chest pain. One beer a week. Snores and stops breathing. Father: stroke at 71, “his heart danced.”</p>
<p><b>Examination:</b> 144/80, 76 regular with early beats. No murmur, no edema, lungs clear.</p>
<p><b>Tracings:</b> ECG Day 0 07:12: sinus 78, frequent atrial premature beats, P wave 128 ms, negative end of P in V1. ECG today 08:20: sinus 74, the same P wave, no ischemia. Monitor, first 24 hours: 1,860 atrial premature beats and one episode of fibrillation. Troponin 18 and 19 ng/L.</p>
<p><b>Assessment:</b> newly found paroxysmal atrial fibrillation with an embolic stroke. CHA₂DS₂-VASc 5 (hypertension 1, diabetes 1, age 65 to 74 1, stroke 2). The pharmacy machine was probably right. A machine like that cannot make the diagnosis, but it should have bought him an ECG.</p>
<p><b>Recommendations:</b></p>
<ul><li>Anticoagulation for life. Apixaban 5 mg twice daily: he is under 80, above 60 kg, and his creatinine is below 1.5, so there is no reason for the lower dose. The starting day is neurology’s call once the MRI is read; from our side, as soon as you are comfortable.</li>
<li>Stop aspirin that day. He has no stent and no coronary disease that would ask for both.</li>
<li>No drug for the rate now: he is in sinus rhythm at 76. If it comes back above 110 for more than an hour, metoprolol tartrate 25 mg by mouth, pressure permitting.</li>
<li>Transthoracic echocardiogram today. A transesophageal study would not change the treatment. TSH.</li>
<li>No loop recorder: we already have the answer. No closure device for the atrial appendage: he can take a blood thinner.</li>
<li>Sleep study after discharge. Electrophysiology clinic in about six weeks: the rhythm was found this year, so early rhythm control is worth a conversation.</li></ul>` },
  { id: "n-cards2", after: "p-talk", phase: 4, title: "Cardiology, echocardiogram", author: "Dr. L. Haddad, Cardiology", time: "Day 1 · 14:45",
    body: `<p>Left atrium moderately enlarged (44 mL/m²), ejection fraction 58%, mildly thick left ventricle, no significant valve disease, no thrombus, no vegetation. TSH 1.9. Nothing changes.</p>` },

  { id: "n-prog1", after: "p-talk", veil: "This note holds the plan of Day 1, with the day on which the blood thinner starts. Look at the MRI and choose your own day first.", phase: 4, title: "Stroke progress note, Day 1", author: "Neurology, with Dr. I. Novak", time: "Day 1 · 12:00 (hospital day 2)",
    body: `<p><b>Overnight:</b> atrial fibrillation on the monitor, 22:40 to 01:50, read with cardiology at 07:40. No change in the examination. Pressure 142 to 172 systolic without any drug.</p>
<p><b>He says:</b> “Hambre.” Then, after a pause, “the dog.” Carmen explains that Chispa is with Lucía.</p>
<p><b>Examination 08:45, 24 hours after the artery was opened:</b> BP 144/80, 76, 36.7 °C. Awake, short sentences, looks for words, knows it. Names 11 of 15. Follows two-step commands. Eyes full, fields full to finger counting. Right lower face a little slow, right arm drifts without touching the bed, right leg holds. Pinch equal. <b>NIHSS 4:</b> face 1, right arm 1, language 1, dysarthria 1. Groin: bruise 3 cm, soft, no bruit.</p>
<p><b>MRI 09:20:</b> infarct of 18 mL in the left insula, lentiform nucleus and corona radiata. FLAIR change only inside it. No blood on SWI. Left M1 open. No older infarcts.</p>
<p><b>Blood:</b> creatinine 1.0, hemoglobin 14.1, HbA1c 7.4%, LDL 118 mg/dL on atorvastatin 20 mg, HDL 41, triglycerides 156.</p>
<p><b>Speech therapy 10:30:</b> coughed with the nurse’s water screen yesterday; today swallows water from a cup without coughing, chews slowly on the right. Soft, bite-sized food and thin liquids, no straw, sitting upright, someone beside him. Mild to moderate nonfluent aphasia; he sings whole lines and speaks half of them. Physical and occupational therapy at 15:00.</p>
<p><b>Assessment:</b> ischemic stroke of the left middle cerebral artery, embolic, atrial fibrillation. Reperfused 9 h 41 min after he was last known well. 17 to 4 in a day.</p>
<ul><li><b>Clot prevention:</b> aspirin 81 mg today at 11:30, after the MRI and the swallow test, as a bridge. Apixaban 5 mg twice daily from tomorrow 09:00 if he is stable: 18 mL, no blood. Aspirin stops then.</li>
<li><b>Pressure:</b> the 24-hour range is over. Lisinopril 20 mg back tomorrow. Aim: below 130/80 over the next weeks, not today.</li>
<li><b>Cholesterol:</b> atorvastatin 80 mg from tonight. Goal below 70 because of diabetes and plaque in both neck arteries. Recheck in clinic.</li>
<li><b>Diabetes:</b> metformin back tomorrow with breakfast if the creatinine holds.</li>
<li><b>Legs:</b> compression sleeves until he is up and on apixaban.</li>
<li><b>Mood:</b> tearful once this morning when a word would not come. We told him why it happens. Ask every day.</li>
<li><b>Place:</b> stroke unit at 18:00, with telemetry. Family meeting at 16:00.</li></ul>` },

  { id: "n-fam", after: "p-talk", veil: "Carmen asks: “Is it my fault for not waking up?” and “Will he talk again?” Say your own answers aloud, then read ours.", phase: 4, title: "Family meeting", author: "Dr. I. Novak and neurology team", time: "Day 1 · 16:00 (25 minutes)",
    body: `<p><b>Present:</b> Mr. Vidal in his chair, Carmen, Lucía, bedside nurse, speech therapist, Dr. Novak and the consult resident. A Spanish interpreter was offered; Carmen preferred English and asked for one sentence in Spanish at the end, for him.</p>
<p><b>What we said:</b> a clot closed the large artery on the left side of the brain, the side that runs speech and the right arm and leg. The scan showed that most of that brain was still alive, so we took the clot out through the groin, and at 08:41 the blood was running again. A small part did not survive; it is about the size of a walnut and lies deep. Last night the monitor showed why the clot formed: the upper part of the heart sometimes shivers instead of beating, blood stands still in it, and a clot can form. It is called atrial fibrillation.</p>
<p><b>Carmen: “Is it my fault for not waking up?”</b> No. He made no sound that could have told you. Nobody can say at what hour it began, and we did not need the hour: the scan told us what could be saved. What helped him was that you called at 06:14 and stayed with him.</p>
<p><b>Carmen: “Will he talk again?”</b> He is already talking. Yesterday morning he had one word. Speech goes on recovering for weeks and months, with therapy and with ordinary conversation. We cannot promise that every word will come back, and he will probably lose words when he is tired. He understands more than he can say, so talk to him, not about him.</p>
<p><b>Mr. Vidal</b>, slowly: “The radio. Alma.” Lucía told him that nobody has touched it.</p>
<p><b>Lucía: “Can it happen again?”</b> Yes. The tablets from tomorrow are the main protection; they lower the chance by about two thirds. They only work if he takes them twice every day.</p>
<p><b>Agreed:</b> full treatment. He nodded when asked whether Carmen should speak for him until his words are back. Apixaban from tomorrow, no ibuprofen, no driving for now. Home if therapy agrees, probably in two or three days. Lucía stays with them for the first week.</p>
<p><b>Asked to say it back,</b> Carmen said: “At home one tablet at eight and one at eight. No ibuprofen. If anything happens I call 911 first and Lucía second.”</p>
<p><b>In Spanish, for him:</b> “Lo peor ya pasó. Vamos poco a poco.” He answered: “Ya.”</p>` },

  { id: "n-prog2", after: "p-first", veil: "This note says what was started on Day 2 and why. Decide first.", phase: 4, title: "Stroke progress note, Day 2", author: "Neurology, with Dr. I. Novak", time: "Day 2 · 09:15 (hospital day 3)",
    body: `<p><b>Overnight:</b> slept. No atrial fibrillation since 01:50 yesterday; early atrial beats, fewer than on the first day.</p>
<p><b>Examination 08:00:</b> BP 142/78, 70, 36.6 °C, glucose 131. Sentences of four or five words. Names 12 of 15. Right face a little slow. No arm drift; finger taps on the right slower than on the left. <b>NIHSS 3:</b> face 1, language 1, dysarthria 1. Groin: bruise 4 cm, yellow at the edge, soft.</p>
<p><b>Results:</b> creatinine 1.0, hemoglobin 14.0, platelets 208, potassium 4.2.</p>
<p><b>Decision, anticoagulant:</b> started today at 09:00, apixaban 5 mg by mouth twice daily, about 51 hours after he was found and 58 hours after he was last known well. In favor: a certain cause, an infarct of moderate size (18 mL), no blood on SWI, a stable examination, a pressure that behaves. The old habit of waiting one to two weeks has not made people safer in the trials. Against: a deep infarct that was reopened late can still bleed; he and Carmen know which signs to call for. <b>Aspirin stopped,</b> one dose in all.</p>
<ul><li><b>Pressure:</b> lisinopril 20 mg given at 08:00.</li>
<li><b>Diabetes:</b> metformin 1,000 mg with breakfast.</li>
<li><b>Swallowing:</b> eats all of a soft tray, no cough. Regular diet tomorrow if the speech therapist agrees.</li>
<li><b>Walking:</b> 60 m this morning with the therapist’s hand near his belt. Nine-hole peg test: right 64 s, left 23 s.</li>
<li><b>Legs:</b> sleeves off.</li>
<li><b>Before he leaves:</b> first month of apixaban in his hand, price checked with his insurance, home blood pressure cuff (one that he trusts), therapy appointments made, not only ordered.</li></ul>
<p>Home on Day 4 if he climbs a flight of stairs alone.</p>` },

  { id: "n-dc", after: "p-clinic", veil: "This note holds his medicines for the way home. Write your own list first: what is new, what changes, what stops.", phase: 4, title: "Discharge summary", author: "Neurology, stroke unit", time: "Day 4 · 13:00",
    body: `<p><b>Admitted</b> Day 0. <b>Discharged</b> Day 4, home with his wife.</p>
<p><b>Main diagnosis:</b> acute ischemic stroke, left middle cerebral artery (M1 occlusion), embolic, from newly found paroxysmal atrial fibrillation.<br><b>Other:</b> hypertension; type 2 diabetes (HbA1c 7.4%); high LDL cholesterol; mild carotid plaque on both sides; probable sleep apnea, not yet tested.<br><b>Procedure:</b> mechanical thrombectomy, left M1, Day 0, eTICI 2c after one pass.</p>
<p><b>Course.</b> Found by his wife at 06:10, unable to speak and weak on the right; last known well 23:00. NIHSS 17 at 07:14. CT without blood, ASPECTS 8; left M1 occlusion on CT angiography; core 14 mL, mismatch 104 mL. The artery was reopened at 08:41, 9 h 41 min after he was last known well. No thrombolytic was given. Neuro ICU for 33 hours; systolic pressure 142 to 172 without treatment. On the first night the monitor showed atrial fibrillation for 3 hours 10 minutes. MRI on Day 1: 18 mL infarct in the left insula, lentiform nucleus and corona radiata, no blood. Echocardiogram: left atrium moderately enlarged, ejection fraction 58%, no thrombus. Aspirin once on Day 1; apixaban from Day 2. No bleeding, no fever, no fall. Regular diet from Day 3.</p>
<p><b>At discharge:</b> BP 134/76, 68, sinus rhythm. NIHSS 2 (face 1, language 1). Names 13 of 15, reads short sentences slowly, writes his name and a shopping list with the right hand. Walks 150 m and two flights of stairs alone. Fields full to confrontation. Groin healed, fading bruise.</p>
<p><b>Medicines</b></p>
<ul><li><b>New:</b> apixaban 5 mg twice daily, for life. First month given to him.</li>
<li><b>Changed:</b> atorvastatin 80 mg at bedtime (was 20 mg).</li>
<li><b>The same:</b> lisinopril 20 mg every morning; metformin 1,000 mg twice daily.</li>
<li><b>Stopped:</b> aspirin 81 mg. Ibuprofen and all drugs like it: with apixaban they cause bleeding. For the shoulder: acetaminophen 650 mg, up to three times a day.</li></ul>
<p><b>Told to him and to Carmen, on paper in both languages:</b></p>
<ul><li>A missed tablet: take it as soon as you remember on the same day, then go on as usual. Never two at once. Do not run out, and do not let anyone stop it, not even a dentist, without calling us.</li>
<li>Call 911 for a new droop, weakness, loss of speech or sight, the worst headache, or bleeding that does not stop. Say what time he was last normal.</li>
<li>No driving until the field test and the clinic visit. No ladders. No soldering alone for the first month.</li>
<li>Home blood pressure every morning and evening for two weeks, then twice a week. Goal below 130/80.</li>
<li>Tired is normal. Words go first when he is tired; a nap is treatment.</li></ul>
<p><b>Follow-up:</b> speech therapy three times a week and occupational therapy twice a week, first visits already booked · nurse call Day 10 · primary care two weeks (pressure, sugar) · electrophysiology week 6 · home sleep test · field test · stroke clinic Day 90 with LDL, HbA1c, blood count and creatinine.<br><b>Still open:</b> pathology of the clot (will not change treatment).</p>` },

  { id: "n-clinic", after: "p-clinic", phase: 4, title: "Stroke clinic, day 90", author: "Dr. I. Novak, Stroke clinic", time: "Day 90 · 10:30",
    body: `<p><b>Since discharge:</b> no new spells, no bleeding, no falls. The nurse’s call on Day 10 found one missed evening tablet; the bottle now stands next to the coffee machine and the toothbrush. Primary care: pressure falling, nothing changed. Electrophysiology in week 6: a rhythm drug or an ablation was offered; he wants to decide after Alma’s birthday. Home sleep test on Day 60: 21 breathing stops an hour, oxygen down to 83%; he has used CPAP since week 9, and Carmen sleeps too. Field test on Day 75: full in both eyes.</p>
<p><b>He says</b> (himself, in both languages): “I read like a boy. Slow. The words come, and when I am tired they go to lunch.” He walks the dog two miles. He repairs radios again; the small screws take longer. He brought a photograph of the one he finished for Alma. He has not driven.</p>
<p><b>Carmen:</b> she still wakes at four and listens. We talked about that, and she has the number of the caregivers’ group.</p>
<p><b>Examination:</b> BP 126/74, home average 126/74, pulse 66, regular for a full minute. Weight 80 kg. Fluent short sentences with a pause before some nouns; names 14 of 15; reads aloud slowly, with two errors in ten lines. Face even. No drift. Finger taps on the right a little slow; nine-hole peg test 27 s right, 22 s left. Walks and turns normally. Right plantar down. <b>NIHSS 1</b> (language). <b>Modified Rankin scale 1.</b> PHQ-9: 6.</p>
<p><b>Blood:</b> LDL 58 mg/dL, HbA1c 6.9%, creatinine 1.0 mg/dL, hemoglobin 14.2 g/dL.</p>
<p><b>Assessment:</b> three months after an embolic stroke of the left middle cerebral artery, treated in the late window. He does almost everything he did before, more slowly; driving comes next.</p>
<ul><li><b>Apixaban</b> 5 mg twice daily, for life. No aspirin, no ibuprofen.</li>
<li><b>Atorvastatin</b> 80 mg: LDL is at goal, nothing to add.</li>
<li><b>Pressure and sugar</b> at goal. Same tablets.</li>
<li><b>CPAP</b> every night. The mask leaks when he sleeps on his right side; new size ordered.</li>
<li><b>Speech therapy</b> once a week for three more months, with reading aloud to the dog as homework.</li>
<li><b>Driving:</b> fields full, reaction test passed last week. May drive in daylight, first with Carmen beside him.</li>
<li><b>Mood:</b> tired and impatient, not depressed. Ask again.</li>
<li><b>Rhythm:</b> electrophysiology again in May.</li></ul>
<p>Next visit in six months. If anything happens: 911 first, Lucía second. Carmen said it before we could.</p>` }
],

mar: [
  /* the drugs of today stand on top. One that runs on has a row for each hour at which somebody looks: until ends the older one */
  { after: "p-clinic", phase: 4, med: "Tablets for the way home", given: "From Day 4", note: "Apixaban 5 mg twice daily, atorvastatin 80 mg, lisinopril 20 mg, metformin 1,000 mg twice daily, acetaminophen as needed. Stopped: aspirin, ibuprofen." },
  { after: "p-talk", until: "p-first", phase: 4, med: "Apixaban 5 mg by mouth twice daily", given: "Ordered for Day 2 · 09:00", note: "If the night is quiet. Aspirin ends with the first dose." },
  { after: "p-first", until: "p-clinic", phase: 4, med: "Apixaban 5 mg by mouth twice daily", given: "Day 2 · 09:00, first dose. Next one 21:00", note: "58 hours after last known well, about 51 hours after he was found. At home it moves to eight and eight, with his coffee." },
  { after: "p-clinic", phase: 4, med: "Apixaban 5 mg by mouth twice daily", given: "Day 2, Day 3 · 09:00 and 21:00; Day 4 · 09:00", note: "First dose 58 hours after last known well. At home at eight and at eight. Continued for life." },
  { after: "p-talk", until: "p-first", phase: 4, med: "Atorvastatin 80 mg by mouth at bedtime", given: "First dose tonight, 21:00", note: "Was 20 mg at home, with LDL 118 mg/dL." },
  { after: "p-first", until: "p-clinic", phase: 4, med: "Atorvastatin 80 mg by mouth at bedtime", given: "Day 1 · 21:00", note: "Was 20 mg at home, with LDL 118 mg/dL." },
  { after: "p-clinic", phase: 4, med: "Atorvastatin 80 mg by mouth at bedtime", given: "Day 1, Day 2, Day 3 · 21:00", note: "Was 20 mg at home, with LDL 118 mg/dL. Continued at discharge." },
  { after: "p-first", until: "p-clinic", phase: 4, med: "Lisinopril 20 mg by mouth every morning", given: "Day 2 · 08:00", note: "Back after the first 48 hours." },
  { after: "p-clinic", phase: 4, med: "Lisinopril 20 mg by mouth every morning", given: "Day 2, Day 3, Day 4 · 08:00", note: "Back after the first 48 hours. Continued at discharge." },
  { after: "p-first", until: "p-clinic", phase: 4, med: "Metformin 1,000 mg by mouth twice daily", given: "Day 2 · 08:00", note: "Back, with breakfast. Creatinine 1.0 mg/dL." },
  { after: "p-clinic", phase: 4, med: "Metformin 1,000 mg by mouth twice daily", given: "Day 2, Day 3 · 08:00 and 18:00; Day 4 · 08:00", note: "Creatinine 1.0 mg/dL. Continued at discharge." },
  { after: "p-talk", phase: 4, med: "Aspirin 81 mg by mouth, chewed", given: "Day 1 · 11:30, one dose", note: "After the MRI and the swallow test. A bridge of one day." },
  { after: "p-clinic", phase: 4, med: "Acetaminophen 650 mg by mouth every 6 hours as needed", given: "Day 2 · 22:10; Day 3 · 07:30", note: "Right shoulder. Replaces ibuprofen." },
  { after: "p-talk", until: "p-first", phase: 4, med: "Senna 8.6 mg by mouth, two tablets at bedtime", given: "First dose tonight, 21:00", note: "" },
  { after: "p-first", until: "p-clinic", phase: 4, med: "Senna 8.6 mg by mouth, two tablets at bedtime", given: "Day 1 · 21:00", note: "" },
  { after: "p-clinic", phase: 4, med: "Senna 8.6 mg by mouth, two tablets at bedtime", given: "Day 1, Day 2 · 21:00", note: "" },
  { after: "p-talk", phase: 4, med: "Sodium chloride 0.9% 75 mL per hour IV", given: "Day 0 · 09:30 to Day 1 · 11:00", note: "Ended when he drank by himself." },
  /* the first day */
  { phase: 1, med: "Sodium chloride 0.9% flush 10 mL IV", given: "Day 0 · 06:31 (ambulance), 07:06", note: "Lines at the left elbow and in the left forearm. Nothing in the weak arm." },
  { phase: 2, med: "Iohexol 350 mg iodine/mL, 70 mL IV", given: "Day 0 · 07:27", note: "CT angiography, head and neck. Given before the creatinine was back." },
  { phase: 2, med: "Iohexol 350 mg iodine/mL, 40 mL IV", given: "Day 0 · 07:31", note: "CT perfusion." },
  { after: "p-q7", phase: 3, med: "Oxygen 2 L/min by nasal cannula", given: "Day 0 · 08:02 to 09:10", note: "During sedation only." },
  { after: "p-q7", phase: 3, med: "Dexmedetomidine IV, 0.5 mcg/kg (41 mcg) over 10 minutes, then 0.3 mcg/kg per hour", given: "Day 0 · 08:02 to 09:00", note: "Anesthesia. Lower dose for age over 65. No tube." },
  { after: "p-q7", phase: 3, med: "Fentanyl 25 mcg IV", given: "Day 0 · 08:08, 08:22", note: "Anesthesia." },
  { phase: 3, med: "Lidocaine 1% 10 mL under the skin", given: "Day 0 · 08:08", note: "Right groin." },
  { after: "p-q7", phase: 3, med: "Heparinized saline, catheter flush", given: "Day 0 · 08:12 to 08:52", note: "Keeps the catheters open. No heparin bolus, no treatment dose." },
  { after: "p-q7", phase: 3, med: "Iohexol 300 mg iodine/mL, 85 mL into the artery", given: "Day 0 · 08:24 to 08:41", note: "Contrast of the day: 195 mL in all. Creatinine 1.1 mg/dL before; the next one is due tomorrow morning." },
  { after: "p-q7", until: "p-talk", phase: 3, med: "Sodium chloride 0.9% 75 mL per hour IV", given: "Since Day 0 · 09:30, running", note: "While nothing goes in by mouth. No dextrose." },
  { after: "p-alarm", phase: 3, med: "Acetaminophen 650 mg rectally", given: "Day 0 · 15:10", note: "Groin pain 3 of 10. By this route because he had failed the water screen." },
  { after: "p-alarm", phase: 3, med: "Labetalol 10 mg IV as needed for systolic above 180", given: "Not given", note: "Highest reading 172." },
  { after: "p-alarm", phase: 3, med: "Nicardipine infusion as needed for systolic above 180", given: "Not given", note: "" },
  { after: "p-alarm", phase: 3, med: "Insulin lispro as needed for glucose above 180 mg/dL", given: "Not given", note: "Highest value 156 mg/dL." },
  { after: "p-alarm", until: "p-first", phase: 3, med: "Lisinopril 20 mg, metformin 1,000 mg, home doses", given: "Held since Day 0", note: "He may not swallow, and the pressure is left alone." },
  { after: "p-alarm", until: "p-talk", phase: 3, med: "Aspirin 81 mg, home dose", given: "Held since Day 0", note: "Waits for the scan of tomorrow and for a passed swallow test." }
],

timeline: [
  { after: "p-strip", phase: 4, t: "March and October", e: "A pressure machine at the pharmacy prints “irregular heartbeat.” The slips go on the refrigerator door." },
  { phase: 1, t: "Two months before", e: "Family medicine visit: 148/84, HbA1c 7.6%. No ECG since 2019." },
  { phase: 3, t: "Day −1 · 22:41", e: "Last text message, to his daughter: “OK Sunday. Bring the radio.”" },
  { phase: 1, t: "Day −1 · 23:00", e: "In bed, normal conversation with his wife. <b>Last known well.</b>" },
  { phase: 1, t: "Day 0 · about 04:00", e: "His wife hears him walk to the bathroom and back. She does not see him, and neither speaks." },
  { phase: 1, t: "Day 0 · 06:10", e: "Found sitting on the bed, silent, right arm hanging." },
  { phase: 1, t: "Day 0 · 06:14", e: "911 call. Ambulance at his side at 06:22, glucose 151, motor scale 5 of 5." },
  { phase: 1, t: "Day 0 · 07:02", e: "Door, ED 4. Fingerstick 148 mg/dL, 82 kg." },
  { phase: 1, t: "Day 0 · 07:05", e: "Neurology paged: “out of the window,” plain CT, stroke unit, MRI." },
  { phase: 1, t: "Day 0 · 07:14", e: "NIHSS 17. Arteries and perfusion are added to the CT by phone." },
  { phase: 2, t: "Day 0 · 07:21", e: "CT head: no blood. CT angiography 07:27, perfusion 07:31." },
  { phase: 3, t: "Day 0 · 07:40", e: "Decision, 8 h 40 min after he was last known well. His wife gives consent at 07:50." },
  { phase: 3, t: "Day 0 · 08:12", e: "Puncture of the right femoral artery, 70 minutes after the door." },
  { after: "p-q7", phase: 3, t: "Day 0 · 08:41", e: "The left middle cerebral artery is open: one pass, eTICI 2c. 9 h 41 min after he was last known well." },
  { after: "p-q7", phase: 3, t: "Day 0 · 08:46", e: "He moves the right fingers. At 09:10 he says “agua.”" },
  { after: "p-q7", phase: 3, t: "Day 0 · 09:30", e: "Neuro ICU, bed 9. BP 172/90. NIHSS 9." },
  { after: "p-alarm", phase: 3, t: "Day 0 · 14:00", e: "Coughs on the water screen. Nothing by mouth. NIHSS was 7 at 13:00." },
  { after: "p-alarm", until: "p-strip", phase: 3, t: "Day 0 · 22:40", e: "Monitor alarm: irregular narrow rhythm, 118 per minute. Examination unchanged." },
  { after: "p-strip", phase: 3, t: "Day 0 · 22:40", e: "Monitor alarm: irregular narrow rhythm, 90 to 130 per minute, until 01:50. Examination unchanged." },
  { after: "p-journey", phase: 4, t: "Day 1 · 07:40", e: "Strips read with cardiology: atrial fibrillation, 3 h 10 min." },
  { after: "p-mri", phase: 4, t: "Day 1 · 08:45", e: "24 hours after the artery was opened: NIHSS 4." },
  { after: "p-saved", phase: 4, t: "Day 1 · 09:20", e: "MRI: 18 mL infarct in the left insula, lentiform nucleus and corona radiata. No blood." },
  { after: "p-talk", phase: 4, t: "Day 1 · 11:30", e: "After the speech therapist’s swallow test: soft diet, and one aspirin 81 mg." },
  { after: "p-talk", phase: 4, t: "Day 1 · 13:30", e: "Echocardiogram: left atrium moderately enlarged, ejection fraction 58%, no thrombus." },
  { after: "p-talk", phase: 4, t: "Day 1 · 16:00", e: "Family meeting. Moves to the stroke unit at 18:00." },
  { after: "p-first", phase: 4, t: "Day 2 · 09:00", e: "Apixaban 5 mg twice daily begins. Aspirin stops. Lisinopril and metformin are back." },
  { after: "p-clinic", phase: 4, t: "Day 4 · 14:00", e: "Home. NIHSS 2, walks alone, speech and occupational therapy booked." },
  { after: "p-clinic", phase: 4, t: "Day 10", e: "Nurse calls: one evening tablet missed. The bottle moves next to the toothbrush." },
  { after: "p-clinic", phase: 4, t: "Week 6", e: "Electrophysiology: early rhythm control discussed." },
  { after: "p-clinic", phase: 4, t: "Day 60", e: "Home sleep test: 21 breathing stops an hour. CPAP." },
  { after: "p-clinic", phase: 4, t: "Day 75", e: "Automated visual fields: full in both eyes." },
  { after: "p-clinic", phase: 4, t: "Day 90", e: "Clinic: NIHSS 1, modified Rankin scale 1. LDL 58, BP 126/74. The radio is finished." }
]

});
