/* Notes, medication record and timeline of case rpd. All times, doses and sides: dossiers/rpd.facts.md. The disease is named in phase 4 only. */
CASEPACK({ id: "rpd",

notes: [
  /* ---------- phase 1 */
  { id: "n-memory", phase: 1, title: "Outside record: Lakeside Memory Clinic, second visit", author: "Dr. Paul Reyes, neurology (outside)", time: "Day −21 · 10:30",
    body: `<p><b>Reason:</b> results of the first visit (one week ago).</p>
<p><b>History:</b> 66-year-old architect, referred by Dr. Cole for confusion noticed by his wife since the summer. Trouble with drawing at work and with reading. Last week he lost his way in his own house. Wife does the driving. He complains mainly about his glasses; optometry and ophthalmology have seen him and found healthy eyes. No falls. Mood fair. No family history of dementia. Hypertension, amlodipine.</p>
<p><b>MoCA (Day −28): 21 of 30.</b> Visuospatial and executive 0 of 5, naming 2 of 3, attention 5 of 6, language 3 of 3, abstraction 2 of 2, delayed recall 3 of 5, orientation 6 of 6. Examiner’s remark: “poor effort on drawing?”</p>
<p><b>Examination:</b> pleasant, a little anxious. Language normal. Cranial nerves, power and gait normal. Reflexes brisk and equal. A few small jerks of the left hand during the visit, put down to nerves.</p>
<p><b>MRI brain without contrast (Harbor Imaging, Day −35), report:</b> “Mild generalized volume loss for age. No acute infarct, mass or hemorrhage.” Images not available today.</p>
<p><b>Blood:</b> plasma p-tau217 0.71 pg/mL (laboratory: below 0.40 negative, 0.40 to 0.63 intermediate, above 0.63 positive).</p>
<p><b>Assessment:</b> mild dementia, probable Alzheimer disease, supported by a positive blood biomarker. The visual complaints may be a posterior form.</p>
<p><b>Plan:</b></p>
<ul><li>Donepezil 5 mg at bedtime, to 10 mg later as tolerated.</li>
<li>TSH and vitamin B12 through the primary care office.</li>
<li>Amyloid PET for a possible infusion treatment, referral placed.</li>
<li>I explained that the illness usually moves slowly, over years. Return in three months.</li></ul>
<p><b>Telephone, Day −14 · 09:40 (clinic nurse):</b> wife reports that he is worse, unsteady and up at night. Per protocol donepezil increased to 10 mg at bedtime. Next visit as planned.</p>` },

  { id: "n-triage", phase: 1, title: "ED nursing triage note", author: "Triage RN", time: "Day −1 · 13:38",
    body: `<p><b>Arrival:</b> 13:31 by ambulance, with wife. <b>ESI 3.</b></p>
<p><b>Complaint:</b> fall in the bathroom at about 12:40. Wife: “I can’t lift him and I can’t leave him alone anymore.”</p>
<p><b>From the paramedics:</b> found on the bathroom floor, alert, polite, GCS 14. No loss of consciousness, no blow to the head, no blood thinners. Glucose 108 mg/dL. Scrape left elbow, sore left hip, both legs equal in length. Startled with his whole body when the stretcher legs locked.</p>
<p><b>History from wife:</b> Alzheimer’s for three weeks. High blood pressure. Donepezil, trazodone, amlodipine, multivitamin. No allergies.</p>
<p><b>Vitals:</b> 36.8 °C, HR 60, BP 142/84, RR 16, SpO2 98% on room air, pain 2 of 10 left hip, weight 79.0 kg.</p>
<p><b>Observations:</b> awake, pleasant, answers questions. Knows the city, says it is June. Did not find the armrest of the wheelchair until I put his hand on it. Jumped when the cuff inflated. Wearing his glasses.</p>
<p><b>Screens:</b> fall risk high, band on. Swallow: drank water without cough. Suicide screen negative. Lives with wife, feels safe. Wife in tears at the desk, offered a chair and water.</p>
<p><b>Plan:</b> room 11, bed low, wife at the bedside. Provider told about the jumping.</p>` },

  { id: "n-hp", phase: 1, title: "Hospital Medicine admission note", author: "Dr. Owen Pratt, night hospitalist", time: "Day −1 · 21:40",
    body: `<p><b>Chief complaint:</b> fall; wife unable to care for him at home.</p>
<p><b>History:</b> 66-year-old man with Alzheimer disease, diagnosed three weeks ago at the Lakeside Memory Clinic, brought in after a fall in the bathroom. No head injury, no syncope. His wife describes a decline since the summer, faster since donepezil was started: poor sleep, wandering at night, people in the corner of the bedroom, and jumpiness. He needs help with washing and dressing. She has slept on the floor by the front door for several nights and says she cannot go on. She asks about a memory care unit. He is pleasant and cannot give a history.</p>
<p><b>Past history:</b> Alzheimer disease (MoCA 21 of 30 four weeks ago, positive blood biomarker, MRI with mild atrophy by report). Hypertension. Appendectomy, left knee arthroscopy. Recent new glasses.</p>
<p><b>Medicines:</b> donepezil 10 mg at bedtime, trazodone 50 mg at bedtime, amlodipine 5 mg daily, multivitamin. <b>Allergies:</b> none known.</p>
<p><b>Social:</b> architect, lives with his wife, two grown sons. Two glasses of wine a week, never smoked.</p>
<p><b>Examination:</b> 36.6 °C, HR 58, BP 138/82, RR 14, SpO2 97% on room air. Well groomed, no distress. Heart regular, lungs clear, abdomen soft. Bruise left hip, full movement. <b>Neurologic:</b> alert, oriented to place and city, not to date. Moves all four limbs with good strength, follows commands. Jumps easily. Vision not tested, glasses on. Gait not tested because of the fall.</p>
<p><b>Results:</b> CBC, metabolic panel, liver tests, CK 212, troponin normal. Urinalysis: trace ketones, no infection. Influenza and COVID negative. ECG: sinus bradycardia 58, QTc 431. Chest film clear. CT head: no hemorrhage, mass or hydrocephalus, volume loss normal for age.</p>
<p><b>Assessment and plan</b></p>
<ul>
<li><b>Dementia, Alzheimer type, with behavioral symptoms.</b> The decline is quicker than usual, probably poor sleep, a new drug and now the fall. No infection or metabolic trigger found. Continue donepezil and trazodone. Neurology to advise on memantine in the morning. Lights on by day, quiet at night, glasses on.</li>
<li><b>Fall,</b> from dementia and poor sight. Physical therapy, bed alarm.</li>
<li><b>Jumpiness:</b> likely anxiety. Consider a small dose of lorazepam if he becomes unsafe.</li>
<li><b>Hypertension:</b> amlodipine.</li>
<li><b>Going home is not possible.</b> Case management to start a memory care application. Medically ready when a bed is found.</li>
<li>Enoxaparin 40 mg daily. Full code.</li>
</ul>` },

  /* ---------- phase 2 */
  { id: "n-neuro", phase: 2, after: "p-board", veil: "The team’s consult note of 13:40: its reasoning, its list and its whole plan. Write down your own first.", title: "Neurology consult", author: "Neurology resident and attending", time: "Day 0 · 13:40",
    body: `<p><b>Question:</b> memantine for Alzheimer disease?</p>
<p><b>Short answer:</b> no. This is not the course of Alzheimer disease. He has a rapidly progressive dementia of unknown cause and needs a search for treatable causes that starts now and ends within 48 hours. Please hold the memory care application. Agreed with Dr. Marsh by phone at 13:20.</p>
<p><b>History</b> (wife, son, business partner, night nurse, pharmacy). Right-handed architect, fully independent until August; in June a 40-minute public talk without notes.<br>
<b>Week −8:</b> scrapes both sides of the car, blames his glasses. Two normal eye examinations; automated fields “unreliable, could not find the light”.<br>
<b>Week −6:</b> cannot draw a stair, loses the line when reading.<br>
<b>Week −4:</b> lost in his own kitchen, jacket on upside down. MoCA 21, with 0 of 5 for drawing and 6 of 6 for orientation.<br>
<b>Week −3:</b> called Alzheimer disease (MRI report, plasma p-tau217 0.71); donepezil.<br>
<b>Week −2:</b> donepezil doubled after seven days. Staggers, sees two quiet people in the corner. Trazodone.<br>
Jerks of the left hand began three days <b>before</b> the first tablet; noise now sets off his whole body. No fever, headache, seizures, fluctuation, acted-out dreams, alcohol excess or toxic exposure. No family history. No brain, spine or eye surgery, graft or growth hormone.</p>
<p><b>Examination</b> (12:05 to 13:15). 36.7 °C, 134/80, pulse 64. Awake and steady for 70 minutes, courteous, anxious. MoCA 7 of 30; items that need no vision 6 of 22 (19 of 22 four weeks ago).<br>
<b>Vision and space:</b> single letters 20/25 in each eye; reads letters, not words; sees one object at a time; reaches 6 to 10 cm past a pen held to the side; cannot find the door handle in front of him; cannot draw or dress. Names keys by touch, not by sight. Fewer blinks to threat from the right. Pupils, discs, eye movements normal.<br>
<b>Movement:</b> 11 jerks in 2 minutes at rest, left hand and shoulders. A clap makes both arms and the trunk jerk, five of five, without wearing off. Paratonia. No parkinsonism, asterixis or mouth movements. Full power, right drift, reflexes 3+, <b>right plantar up</b>. Past-points on the left with eyes closed. Wide, lurching gait, falls without help.</p>
<p><b>Localization.</b> Both parieto-occipital cortices, left more than right; the cerebellum; the left corticospinal tract; and a cortex that is too excitable. Four systems in eight weeks, with healthy eyes and normal arousal. No single stroke or tumor does this.</p>
<p><b>Differential, in the order I will act on it</b></p>
<ul>
<li><b>Autoimmune or paraneoplastic encephalitis:</b> right speed, treatable. Against it: no seizures, no arm-and-face jerks, sodium 139.</li>
<li><b>Toxic or metabolic:</b> his two new drugs can cause jerks and confusion and must stop, but the jerks came first. Thiamine, B12, thyroid, ammonia, lithium, bismuth and metals are unmeasured.</li>
<li><b>Nonconvulsive seizures:</b> unlikely in a man who is steadily awake. EEG.</li>
<li><b>Infection:</b> syphilis, HIV, herpes, Whipple disease. Cheap to exclude.</li>
<li><b>Lymphoma, vasculitis, dural fistula, amyloid-related inflammation:</b> MRI with contrast. Subdural hematoma and hydrocephalus: excluded by CT.</li>
<li><b>Degenerative disease at unusual speed:</b> posterior cortical atrophy (the right signs, but over years), Lewy body dementia (no parkinsonism, no fluctuation), rapid Alzheimer disease. Typical Alzheimer disease costs 2 to 3 MoCA points a year. He lost 14 in four weeks.</li>
<li><b>One more disease,</b> which I have named to Dr. Marsh by phone, fits the speed, the vision, the jerks and the gait best. It has no treatment. The family knows that it is on the list; I will name it to them tomorrow, in person, with the pictures.</li>
</ul>
<p><b>Recommendations</b></p>
<ul>
<li>Stop donepezil and trazodone. No memantine, no haloperidol. No lorazepam before the EEG.</li>
<li>Blood now, then thiamine 200 mg IV every 8 hours, before any glucose.</li>
<li>Tonight: his wife has the disc of the first MRI. I will read the diffusion images with neuroradiology.</li>
<li>Tomorrow 07:40: MRI without and with contrast, no anesthetic, wife beside him.</li>
<li>Tomorrow before noon: lumbar puncture. Freeze 5 mL for the reference laboratory; it must leave on Thursday. No steroids before the fluid is out.</li>
<li>EEG; CT chest, abdomen and pelvis.</li>
<li>Quiet room, bed rail lowered by hand, cup and spoon placed in his hand. Say your name when you come in.</li>
<li>He names his wife as decision maker, twice. Proxy form tomorrow.</li>
</ul>
<p><b>Said to the family:</b> this is probably not Alzheimer disease; the list runs from things we can treat to one we cannot; we will sit down tomorrow after the MRI. Ellen asked, “So it isn’t slow?” I said no, and that she was right to push.</p>` },

  /* ---------- phase 3 */
  { id: "n-review", phase: 3, after: "p-fluid", veil: "What the team saw on both scans, and what it told the family at 09:40. Read the two scans yourself first.", title: "Neurology, Day 1: two scans side by side", author: "Neurology attending, with Dr. Imani Osei, neuroradiology", time: "Day 1 · 10:45",
    body: `<p><b>The first scan</b> (Harbor Imaging, Day −35, without contrast; disc from Mrs. Whitfield’s handbag, opened yesterday at 17:20). The report does not mention the diffusion series. On the b1000 images there is a thin, faint, bright line along the cortex of the <b>left parieto-occipital region</b>. The ADC there is at most slightly low. T1, T2 and SWI are normal for his age. Dr. Osei and I each marked the same place without having told the other.</p>
<p><b>Today’s scan</b> (07:40 to 08:30, with gadobutrol 7.9 mL, no sedation; his wife stood at his head and talked about the library). The same line is now thick and on both sides: <b>parieto-occipital cortex, left more than right, posterior cingulate, both insulae</b>. In addition <b>both caudate heads and the front of both putamina</b> are bright. The ADC is low in all of these places. FLAIR shows the same regions more faintly. The strip around the central sulcus is spared, and so are the thalami. No enhancement, no blood, no mass, no swelling, veins and arteries normal.</p>
<p><b>What it is not.</b> Not a stroke: no artery supplies this pattern. Not a tumor or vasculitis: nothing enhances. Not limbic encephalitis: the temporal lobes are normal. Not low glucose or a failing liver: glucose 104, ammonia 32. Seizures can light up a ribbon of cortex, but not both striata in a man who is awake and talking. An EEG will settle that.</p>
<p><b>What it is.</b> One condition is left at the top of the list, the one we were most worried about yesterday. Spinal fluid today.</p>
<p><b>Conversation, 09:40, family room, door closed, phones off.</b> Ellen and Peter. I asked what they had understood so far. I said that the scan had given us a strong suspicion and that I was sorry to bring it. I named the disease, wrote the name on paper, and said that a test of the spinal fluid would tell us more, with an answer expected on Friday of next week. I also said that we are still looking for causes we can treat, and which ones. Peter asked if the first scan had shown it. I said yes, faintly, and that it had not been reported. We will ask Harbor Imaging to look again, and we will tell them the answer. Ellen asked if she could hold his hand during the test. She can.</p>
<p><b>Portal:</b> Peter reads every note. Agreed with him and Ellen that the name is spoken first and written later.</p>
<p><b>Plan</b></p>
<ul>
<li>Lumbar puncture at 11:30. Last enoxaparin yesterday at 20:00.</li>
<li>Reference laboratory called: 5 mL, no blood, frozen within 20 minutes, dry ice, courier today at 15:30.</li>
<li>Infection prevention called: disposable kit, samples coded, standard precautions. Nobody needs a mask or a gown to sit with him.</li>
<li>Vitamin B12 1,000 µg into the muscle daily, starting today: the level is 238 pg/mL, the lower limit.</li>
<li>Health care proxy signed at 10:00 to 10:30: George named Ellen, two witnesses, his signature climbs off the line and is valid.</li>
</ul>` },

  { id: "n-lp", phase: 3, after: "p-fluid", title: "Procedure note: lumbar puncture", author: "Neurology resident, attending present", time: "Day 1 · 13:30",
    body: `<p><b>Indication:</b> rapidly progressive dementia; look for infection, inflammation, tumor cells, neural antibodies, and one reference test.</p>
<p><b>Consent:</b> from Mrs. Whitfield, health care proxy since 10:30. George was told in one sentence at a time and said, “If El says so.” Risks discussed: headache, back pain, bleeding, infection.</p>
<p><b>Before:</b> MRI this morning without mass or shift. Platelets 231. Enoxaparin 40 mg last given 15½ hours before. Time-out 11:32.</p>
<p><b>Position:</b> left side, knees up, wife holding both hands and talking. Every touch announced; two jerks during cleaning, none after the local anesthetic.</p>
<p><b>Procedure:</b> single-use kit, gloves, eye shield. Chlorhexidine. Lidocaine 1%, 4 mL. 22-gauge atraumatic needle, L4 to L5, first pass, 11:35. <b>Opening pressure 14 cm H₂O.</b> Clear, colorless fluid, 20 mL:</p>
<ul>
<li>Tube 1, 2 mL: cell count. The first 2 mL never go to the reference sample.</li>
<li>Tube 2, 3 mL: protein, glucose, lactate, VDRL, HSV and VZV PCR.</li>
<li>Tube 3, 3 mL: oligoclonal bands and IgG index (serum drawn at the same time).</li>
<li>Tube 4, 4 mL: second cell count, Gram stain and culture, cytology, Whipple PCR.</li>
<li>Tube 5, 3 mL: neural antibody panel.</li>
<li>Tube 6, 5 mL, polypropylene: reference laboratory. In the −80 °C freezer at 12:14, 14 minutes after the last drop.</li>
</ul>
<p><b>Labels:</b> biohazard sticker and code number in place of the name on tube 6, by agreement with the laboratory and infection prevention. Needle, manometer and drape discarded as clinical waste; nothing from this kit is reused.</p>
<p><b>After:</b> needle out 12:00 with the stylet in. He walked to the chair with two people at 12:20. BP 132/80, pulse 66, back pain 1 of 10, no headache. He thanked everyone in the room twice.</p>
<p><b>First results, 13:20:</b> white cells 1, red cells 3 in tube 1 and 0 in tube 4, protein 54 mg/dL (15 to 45), glucose 66 mg/dL with 101 in blood. No inflammation.</p>` },

  { id: "n-hm2", phase: 3, after: "p-q4", veil: "Dr. Marsh sums up two days of results and says which of them she will not follow. Decide that yourself first.", title: "Hospital Medicine progress note, Day 2", author: "Dr. Lena Marsh, Hospital Medicine", time: "Day 2 · 17:50",
    body: `<p><b>Since yesterday:</b> slept five hours. Fewer jumps at breakfast; his wife says so too. Ate about half of his meals. No fever. No headache after the lumbar puncture.</p>
<p><b>Examination:</b> 36.7 °C, BP 130/78, pulse 66, 97% on room air. Awake, thanks me for coming. Knows the city, not the date. Looks past me when he talks. Jerks of the left hand and shoulders; the whole body jumps when a tray falls. Walks with one person, wide steps.</p>
<p><b>What the search has shown so far</b></p>
<ul>
<li><b>Normal:</b> blood count, sodium 139, calcium, liver, ammonia 32, TSH 2.1, folate, ESR 12, CRP, copper and ceruloplasmin, lithium. HIV and syphilis negative.</li>
<li><b>Not normal, probably not the cause:</b> B12 238 pg/mL with methylmalonic acid 310 nmol/L (0 to 270), being replaced. ANA 1:80 speckled with negative ENA and dsDNA. Anti-TPO 48 IU/mL (below 35). Both antibodies are common in healthy people, and I will not chase them.</li>
<li><b>Spinal fluid:</b> 1 white cell, protein 54, glucose normal, HSV and VZV PCR negative, no oligoclonal bands. Culture without growth.</li>
<li><b>CT chest, abdomen, pelvis</b> (today 10:15): no tumor, no enlarged nodes.</li>
<li><b>Still out:</b> thiamine, metals, neural antibodies, Whipple PCR, reference laboratory (sample arrived this morning at 10:05, answer expected on Day 9).</li>
</ul>
<p><b>Harbor Imaging, addendum received 11:20:</b> “On re-review of the diffusion series there is subtle cortical hyperintensity in the left parieto-occipital cortex with equivocal ADC reduction. In light of the examination of Day 1 this is an earlier stage of the same process. The finding was not described in the original report.”</p>
<p>Neurology and I told Ellen and Peter at 12:00. We said what was missed and by whom, that we do not yet know what an earlier answer would have changed, and that we are sorry. We told them how to ask Harbor Imaging and patient relations for a review. Peter thanked us for not making him ask twice.</p>
<p><b>Assessment:</b> rapidly progressive dementia, cause under investigation, with one leading suspicion that the family knows. “Alzheimer disease” is off his problem list. When I called on Wednesday I had a specialist’s diagnosis, a scan report and a positive blood test, and I had not asked how fast it was going.</p>
<p><b>Plan</b></p>
<ul>
<li>Memory care application withdrawn. He stays until we have an answer.</li>
<li>Thiamine IV until tomorrow morning, then 100 mg by mouth. B12 daily for a week.</li>
<li>EEG tomorrow at 09:30, the first free slot; he is awake and talking, so it could wait. It comes before anything sedating. If he is agitated: his wife, a quiet room, then call neurology. No haloperidol.</li>
<li>Food in his hand, one item at a time. Weight twice a week. Speech therapy if he coughs.</li>
<li>Cot for Mrs. Whitfield. Social work has seen her.</li>
</ul>` },

  { id: "n-ip", phase: 3, after: "p-q4", veil: "Infection prevention answers what the staff asked: isolation, gloves, visitors, instruments. Answer it yourself first.", title: "Infection prevention consult", author: "Carla Boone, RN, infection prevention", time: "Day 2 · 14:30",
    body: `<p><b>Asked by:</b> neurology and the 5 South charge nurse. A reference test on spinal fluid is pending, and the staff have questions.</p>
<p><b>Answers I gave at the huddle (day and evening shift)</b></p>
<ul>
<li><b>Does he need isolation?</b> No. Open ward, standard precautions, the same as for every patient. No sign on the door except the one about noise.</li>
<li><b>Do visitors need a mask, a gown or gloves?</b> No. They can hug him, feed him and share the bed. So can the grandchildren.</li>
<li><b>Can I touch him without gloves?</b> Yes. Gloves for blood, urine and wounds, as always.</li>
<li><b>Dishes, linen, bathroom?</b> As usual.</li>
<li><b>Can we refuse a lumbar puncture, a blood draw or an operation?</b> No. We plan it. We do not refuse it.</li>
<li><b>I got his blood on my skin.</b> Wash it off and report it as you would for anyone.</li>
</ul>
<p><b>What does need care: instruments that touch brain, spinal cord or the back of the eye, and spinal fluid</b></p>
<ul>
<li>Lumbar puncture: single-use kit, eye shield, everything discarded. Done yesterday, documented correctly.</li>
<li>Samples of spinal fluid: biohazard label, code number, a call to the laboratory before they arrive. The routine laboratory was told yesterday.</li>
<li>Neurosurgery or eye surgery: none planned. If one is ever considered, call me before the case is booked. Reusable instruments would be quarantined and handled by the special protocol, not by the normal cycle.</li>
<li>Endoscopy, dental work, catheters, IV lines: no change in practice. Call me if in doubt.</li>
</ul>
<p><b>Tracing:</b> no brain, spine or eye operation on record, so no instruments to look for. He is a regular blood donor (last in May). The blood center will be informed if the reference test is positive.</p>
<p><b>Staff:</b> two people had asked this morning to be taken off his care. After ten minutes of questions both withdrew the request. I will stop by every day until the result is in.</p>` },

  { id: "n-day6", phase: 3, after: "p-twice", veil: "Steroids while we wait: the arguments of both sides, and what the family decided. Decide yourself first.", title: "Neurology progress note, Day 6", author: "Neurology attending", time: "Day 6 · 16:10",
    body: `<p><b>Course:</b> jerks fell from 11 to 7 in two minutes in the first three days without donepezil and trazodone. Then levetiracetam 500 mg twice daily (from Day 3, after the EEG) and clonazepam 0.25 mg at night (from Day 5). Today 8. He slept six hours last night, his first good night here.</p>
<p>In every other way he is worse. Short sentences only. Needs two people to walk since yesterday. Knows his own name and Ellen’s voice; no longer the city. Holds food in his cheek. 77.9 kg.</p>
<p><b>Examination:</b> 36.7 °C, 126/76, pulse 74. Awake. Follows one step by ear. Takes a cup only when it touches his hand. Clap: arms and trunk jerk, five of five. Grasp now on both sides. Right plantar up, left equivocal. No fever, neck supple.</p>
<p><b>New results</b></p>
<ul>
<li><b>EEG, Day 3:</b> background slow at 5 to 6 per second, intermittent sharp waves on both sides, reacts to voice. No seizures, nothing periodic.</li>
<li><b>Neural antibodies, serum and spinal fluid (10:30 today):</b> negative.</li>
<li><b>Thiamine</b> 71 nmol/L (70 to 180), drawn before the first dose. Metals and bismuth not raised. Whipple PCR negative in blood and spinal fluid.</li>
<li><b>Reference laboratory:</b> due Friday, Day 9.</li>
</ul>
<p><b>Should he have a trial of steroids while we wait?</b> Discussed from 15:00 to 15:35 with Ellen and Peter in the room and Tom on the phone.</p>
<ul>
<li><b>For:</b> an autoimmune encephalitis is the last treatable rival. Antibody tests miss some patients. In autoimmune dementia about two thirds improve with treatment, most within a week. Tom put it plainly: “What do we lose?”</li>
<li><b>Against:</b> no white cells, no bands, no antibodies, no tumor, no seizures, and a scan that is typical of something else. A fair trial takes 3 to 5 days; the answer comes in 3. Methylprednisolone 1 g a day would cost him sleep and calm and could bring sugar trouble and delirium, in a week in which he still knows her voice.</li>
<li><b>In between:</b> many good neurologists would give it. If the family had wanted it, I would have, now that the fluid is safely in the freezer.</li>
</ul>
<p><b>Decision, by Ellen with both sons:</b> wait until Friday. <b>Agreed trigger:</b> if the reference test is negative, or any antibody turns up, methylprednisolone 1 g IV starts the same afternoon, for 3 to 5 days.</p>
<p><b>How do you want to hear the result?</b> Ellen: “From you. Sitting down. The same day. With Peter.” Peter will not open the portal on Friday. The laboratory will phone me before the result is released.</p>
<p><b>Plan</b></p>
<ul>
<li>Second EEG on Thursday: he has changed, and a first EEG can come too early.</li>
<li>Speech therapy this week. Two-person help for every step, chair alarm.</li>
<li>Palliative care: I have asked them to meet the family this weekend, whatever Friday brings. The way he is going, they are needed either way.</li>
<li>No further blood tests unless something changes.</li>
</ul>` },

  /* ---------- phase 4 */
  { id: "n-day9", phase: 4, after: "p-said", veil: "How the result was told, word for word. Say your own first sentence before you read this one.", title: "Neurology, Day 9: the result", author: "Neurology attending", time: "Day 9 · 16:20",
    body: `<p><b>14:20, call from the National Prion Disease Pathology Surveillance Center.</b> Spinal fluid of Day 1: <b>RT-QuIC positive. 14-3-3 protein positive. Total tau 6,120 pg/mL</b> (0 to 1,149).</p>
<p><b>EEG yesterday:</b> generalized periodic sharp wave complexes, one per second, 150 to 300 ms, strongest over the frontal regions, brought out by a hand clap, fewer when he is drowsy. No seizures. On Day 3 they were not there.</p>
<p><b>Diagnosis: Creutzfeldt-Jakob disease, probable by U.S. surveillance criteria, visual (Heidenhain) variant.</b> Rapid dementia with myoclonus, visual, cerebellar and pyramidal signs; typical MRI; periodic EEG; positive RT-QuIC. In a man of 66 without family history or exposure it is almost certainly the sporadic form. No sign of a treatable rival after a complete search. Only brain tissue makes the diagnosis definite.</p>
<p><b>15:10 to 15:50, family room.</b> Ellen and Peter, our resident, the charge nurse, tissues, no pagers.</p>
<ul>
<li>I said: “The laboratory called an hour ago. The test is positive. George has the disease we talked about last week, Creutzfeldt-Jakob disease. I am so sorry.” Then I stopped talking.</li>
<li>Ellen, after a while: “So nobody could have fixed it.” I said no. Not in August, not now. Finding it earlier would have spared him the wrong label and the wrong pills. It would not have saved him.</li>
<li>“How long?” Weeks to a few months. Most people with this form live about five months from the first sign; he is in the tenth week.</li>
<li>“Is he in pain?” No. The jerks look worse than they feel. We will keep them down.</li>
<li>“The children?” Nobody catches this by touching, kissing or caring for him.</li>
<li>Ellen asked to be the one to tell Tom. She called him from my office.</li>
</ul>
<p><b>George.</b> Ellen sat on his bed and said, “It isn’t your glasses, love.” He held her sleeve. He did not ask anything.</p>
<p><b>Plan</b></p>
<ul>
<li>Steroid trial off the table. No further tests except a blood test for the prion protein gene after counseling.</li>
<li>Clonazepam 0.25 mg in the morning and 0.5 mg at night. Levetiracetam 750 mg twice daily since yesterday.</li>
<li>Stop routine blood draws and the night checks of vital signs.</li>
<li>Palliative care tomorrow. Family meeting on Sunday at 14:00, when Tom can be here.</li>
<li>Infection prevention told: the rules stay as they are. No isolation.</li>
</ul>` },

  { id: "n-pall", phase: 4, after: "p-care", title: "Palliative care consult", author: "Dr. Samuel Levin, palliative care", time: "Day 10 · 12:40",
    body: `<p><b>Reason:</b> Creutzfeldt-Jakob disease confirmed yesterday. Symptoms, planning, support for the family.</p>
<p><b>Who he is:</b> architect of the Eastbrook library, draws on napkins, whistles, does not like to be a bother. Married 38 years. Two sons, two grandchildren. No religious practice; a walk in the woods on Sundays.</p>
<p><b>What they know:</b> Ellen can say the name of the disease and that he will die of it within weeks to months. Peter has read everything. Tom came straight from the airport and has been with his father since noon.</p>
<p><b>Symptoms today</b></p>
<ul>
<li><b>Jerks:</b> 9 in two minutes, down from 13. They stop him from sleeping and spill his food. Clonazepam and levetiracetam are the right drugs. Avoid sudden noise, light and touch; that does as much as a tablet.</li>
<li><b>Pain:</b> none I can find. PAINAD 1 of 10. Sore hip gone.</li>
<li><b>Hallucinations:</b> still the quiet visitors. They do not trouble him, so I would leave them alone. No haloperidol: it can make him stiff. If he becomes frightened, lorazepam 0.5 mg.</li>
<li><b>Eating:</b> a third of his meals, minced, with thickened liquids since the failed water test on Day 8. He opens his mouth for a spoon that touches his lip.</li>
<li><b>Sleep</b> five to six hours. <b>Bowels</b> regular on polyethylene glycol. <b>Skin</b> intact.</li>
</ul>
<p><b>Function:</b> Palliative Performance Scale 30%. Bed and chair, full care, reduced intake.</p>
<p><b>Expected course:</b> less speech, then none; bedbound within weeks; eyes open but no contact (akinetic mutism); death most often from pneumonia. I told Ellen and Peter this at the pace they asked for. She wants to know what each step will look like. He wants dates, and I said that nobody can give them.</p>
<p><b>What Ellen is afraid of,</b> in her order: that he will choke; that he will be alone; that she will be too tired to be kind.</p>
<p><b>Recommendations for Sunday’s meeting</b></p>
<ul>
<li>Ask what George would say, not what they want for him. Ellen has a clear answer about feeding tubes and has not been asked for it yet.</li>
<li><b>Feeding tube:</b> I would advise against it. In this disease the added time is mostly time without awareness. Offer hand feeding for as long as he enjoys it.</li>
<li><b>Resuscitation and intubation:</b> would not give him back anything he values. I would recommend against both.</li>
<li><b>Where:</b> home is possible with hospice, a hospital bed, an aide in the mornings and the sons at night. If it becomes too much, the inpatient hospice unit will take him; I called and they have no concerns about infection.</li>
<li><b>Autopsy:</b> raise it yourselves, gently, and early. Families often say afterward that it helped.</li>
<li><b>Grandchildren:</b> our social worker will help Peter find words for a nine-year-old and a six-year-old.</li>
<li><b>Ellen:</b> sleep, tonight, in a bed. Tom has offered to stay.</li>
</ul>` },

  { id: "n-family", phase: 4, after: "p-decide", veil: "What the family asked on Sunday, what we answered and what they decided. Answer three of the questions first: Is it in our blood? Was it the deer? Can we catch it?", title: "Family meeting", author: "Neurology attending and Dr. Samuel Levin, palliative care", time: "Day 11 · 15:30",
    body: `<p><b>Sunday, 14:00 to 15:15, 5 South family room.</b> Ellen, Peter, Tom; neurology, palliative care, Dr. Marsh, his nurse, social work. George was with us for the first ten minutes, in the recliner by the window, holding Ellen’s hand.</p>
<p><b>What they told us they know.</b> Tom: “He has a brain disease that eats him up in weeks, and there’s nothing to do.” Ellen: “There’s plenty to do. We just can’t cure it.”</p>
<p><b>What we said.</b> George has Creutzfeldt-Jakob disease. The scan, the spinal fluid and the brain wave test agree. A protein that we all have in the brain has folded the wrong way and is making others do the same. Nobody did this to him, and nothing that he or they did or missed brought it on. No drug stops or slows it: two were tested in proper trials and did not help. New drugs are in early trials and are not available to him. We expect weeks to a few months. We can treat the jerks, keep him comfortable, and get him home.</p>
<p><b>Questions</b></p>
<ul>
<li><b>Tom: “Is it in our blood?”</b> Most likely not. Most people with this disease have no inherited form, and nobody in the family has had anything like it. One blood test on George answers the question for both sons. It takes about three weeks. Neither of them needs a test now. A genetic counselor will see them tomorrow.</li>
<li><b>Peter: “Was it the deer?”</b> No case of a person catching the deer form of this disease has been shown, and the heads Ray sent in tested negative. We cannot prove a negative. We record it and report it.</li>
<li><b>Peter: “Can we catch it? Can Nora?”</b> No. Hug him, kiss him, lie next to him.</li>
<li><b>Ellen: “His blood. He gave blood for forty years.”</b> No one is known to have caught this form from a transfusion. The blood center will be told, and they will look back. That is routine and it is not his fault.</li>
<li><b>Tom: “If someone had looked at that first scan?”</b> We would have had the right name five weeks earlier. It would not have changed how this ends. It was missed, it should not have been, and Harbor Imaging has said so in writing.</li>
</ul>
<p><b>What matters to George.</b> Ellen told the story of his friend Walt and the feeding tube. “He said, ‘Not me, El. Promise.’ I promised.” His own room, the north window, no tubes, his hands free. No one alone at night.</p>
<p><b>Decisions, by Ellen as his health care proxy, both sons agreeing</b></p>
<ul>
<li>No resuscitation, no intubation, no ICU. Order written 15:20, band changed.</li>
<li>No feeding tube. Food and drink by hand for as long as he enjoys them.</li>
<li>No further blood draws except the one gene test. No B12 injections.</li>
<li>Home with hospice on Tuesday.</li>
<li>Antibiotics for pneumonia: only if they make him more comfortable.</li>
</ul>
<p><b>Autopsy.</b> We said that it is the only way to be certain, that it gives the sons a firm answer, and that it helps the people who are working on this. The national center arranges it, for the brain only, within a few days, at no cost to the family. An open casket is possible. After the examination the family is asked not to touch or kiss his face, so that goodbye comes first, at home. Ellen looked at his pin on her jacket. “He’d want to give something.” She will sign tomorrow.</p>
<p><b>The children.</b> Words the social worker wrote down with Peter: “Grandpa’s brain is very sick, and the doctors can’t make it better. It isn’t your fault and you can’t catch it. He may not look at you, but he can hear you. You can read to him.”</p>
<p><b>At the end</b> Tom asked if he could take his father to the window. They stood there, the two of them and a nurse, and Tom told him what the roof of the parking garage looked like.</p>` },

  { id: "n-dc", phase: 4, after: "p-home", title: "Discharge summary", author: "Dr. Lena Marsh, Hospital Medicine", time: "Day 13 · 10:20",
    body: `<p><b>Admitted</b> Day −1, <b>discharged</b> Day 13, 11:00, by ambulance, home with hospice.</p>
<p><b>Main diagnosis:</b> sporadic Creutzfeldt-Jakob disease, probable, visual (Heidenhain) variant.<br>
<b>Other:</b> myoclonus; hypertension; vitamin B12 at the lower limit, treated; dysphagia. <b>Removed from the list:</b> Alzheimer disease.</p>
<p><b>Course.</b> A 66-year-old architect was admitted after a fall, with a three-week-old diagnosis of Alzheimer disease, for placement. Neurology, asked about memantine, found a rapid dementia that had begun with vision eight weeks before, with myoclonus, ataxia and a right upgoing toe. Donepezil and trazodone were stopped; the jerks eased a little and the decline went on. The search for treatable causes took three days, with the last antibody results on Day 6. It was negative apart from a low-normal B12 (238 pg/mL, methylmalonic acid 310 nmol/L). The outside MRI, re-read, already showed a faint cortical ribbon on diffusion images. MRI on Day 1: restricted diffusion in both parieto-occipital cortices, cingulate, insulae, caudate and anterior putamen. Spinal fluid: 1 white cell, protein 54 mg/dL; RT-QuIC and 14-3-3 positive, total tau 6,120 pg/mL. EEG slow on Day 3, periodic complexes on Day 8. Neural antibodies negative. CT chest, abdomen and pelvis clear. Steroids were discussed on Day 6 and not given.</p>
<p><b>At discharge:</b> 37.0 °C, 124/74, pulse 88, 95% on room air, 76.4 kg (79.0 on admission). Awake, a few words, turns to familiar voices. Two people to stand. 5 jerks in two minutes. Palliative Performance Scale 30%.</p>
<p><b>Code status:</b> do not resuscitate, do not intubate. Comfort-focused care. No hospital transfer unless comfort cannot be reached at home. <b>Proxy:</b> Ellen Whitfield.</p>
<p><b>Medicines at home</b></p>
<ul>
<li>Clonazepam 0.5 mg twice daily, melting tablet.</li>
<li>Levetiracetam 750 mg twice daily, liquid.</li>
<li>Polyethylene glycol 17 g daily while he drinks.</li>
<li><b>Comfort box, for the hospice nurse to explain:</b> lorazepam 2 mg/mL, 0.5 mg (0.25 mL) under the tongue every 4 hours if frightened or if the jerks are bad; morphine 20 mg/mL, 5 mg (0.25 mL) under the tongue every 4 hours for pain or breathlessness, the smallest dose that helps, because opioids can bring out jerks; atropine 1% eye drops, 2 drops under the tongue every 6 hours for a rattling breath; acetaminophen suppositories 650 mg for fever.</li>
<li><b>Left out on purpose:</b> haloperidol, the usual drug in this box. It can make him stiff.</li>
<li><b>Stopped:</b> donepezil, trazodone, amlodipine, enoxaparin, B12, thiamine, multivitamin.</li>
</ul>
<p><b>For the people who care for him</b></p>
<ul>
<li>Say your name when you come in. Say what you are going to do before you touch him.</li>
<li>Quiet room, doorbell off, bed rail lowered by hand.</li>
<li>Minced food and mildly thick liquids, sitting up, one spoon at a time. Stop when he turns away.</li>
<li>No masks, no gowns, no special laundry. Gloves for blood and body fluids, as for anyone.</li>
<li>Tell every dentist, surgeon and laboratory the diagnosis before a procedure.</li>
</ul>
<p><b>Pending:</b> PRNP gene test (blood drawn yesterday at 11:00 after counseling; about three weeks). Neurology will call Mrs. Whitfield with the result.</p>
<p><b>Reported on Day 12:</b> state health department, national surveillance center, blood center (last donation in May).</p>
<p><b>Autopsy:</b> consent signed. If he dies, call the hospice nurse first; the nurse calls the national center’s coordinator, who arranges and pays for the transport. Take all the time you want with him before that. The funeral home has been told.</p>
<p><b>Follow-up:</b> hospice nurse this afternoon, then weekly. Neurology by video in three weeks, or any day by phone. Letters sent to Dr. Cole and Dr. Reyes.</p>` },

  { id: "n-fu", phase: 4, after: "p-home", title: "Neurology follow-up, Day 34, with an entry of Day 78", author: "Neurology attending", time: "Day 34 · 14:00",
    body: `<p><b>Video visit at home.</b> Ellen, Peter, hospice nurse Bridget Nolan. George in a hospital bed by the north window.</p>
<p><b>Since discharge:</b> no falls, no hospital visit. In bed since Day 20. He says a word on some days, last Sunday “good”, when Sam read to him. He turns his face to Ellen’s voice and not to others. Takes thick spoonfuls, three or four at a time, about 71 kg. Jerks 2 to 3 an hour on clonazepam 0.5 mg three times daily and levetiracetam 750 mg twice daily. No pain that anyone can see. Skin intact. Morphine not used, lorazepam twice.</p>
<p><b>Seen:</b> eyes open, looks through the camera. Peter claps at my request, softly: one jerk of both arms. Ellen says, “Don’t do that again.” She is right.</p>
<p><b>The gene test is back:</b> no pathogenic variant in PRNP. Codon 129: methionine on both copies. <b>For Peter and Tom:</b> this is not an inherited form. Neither they nor the children carry a higher risk because of George, and nobody needs a test. Peter asked me to say it again, and wrote it down.</p>
<p><b>What comes next:</b> he will stop speaking and stop following with his eyes. Hunger and thirst fade. When the liquid medicines no longer go down, they go under the tongue. Bridget has gone through the comfort box with everyone.</p>
<p><b>Ellen:</b> sleeps five hours, in a bed. Her sister is staying. She reads him the minutes of the library board. On the way home on Day 13 the ambulance crew took the longer road, past the building site, and she told him what the roof looked like.</p>
<p><b>Plan:</b> clonazepam stays at three times a day, as since Day 20. No other change in drugs. Phone call every two weeks. Bereavement contact for the family through hospice, now, not afterward.</p>
<p><b>Entry, Day 78:</b> George died yesterday at 05:40 at home, with Ellen and Peter beside him and Tom on his way from the next room. He had not spoken since about Day 49. Fever and wet breathing for three days; morphine and atropine drops, no transfer. Nineteen weeks from the first scrape on the car. The national center’s coordinator had him brought in for the brain examination this morning. Called Ellen. She asked whether the pin should go back to the firehouse. I said that I would keep it if I were her.</p>` },

  { id: "n-last", phase: 4, after: "p-tau", title: "Neurology, the last entry", author: "Neurology attending", time: "Day 173 · 15:00",
    body: `<p><b>Report of the brain examination</b> (received Day 170): Creutzfeldt-Jakob disease, sporadic, type MM1, now definite. Small holes in the tissue, loss of nerve cells and scarring, worst in the parietal and occipital cortex, also in the striatum, the thalamus and the cerebellum. Alzheimer change sparse, as in many people of his age. Called Ellen with Peter on the line, 25 minutes. “So the glasses were fine,” she said. The library opened two weeks ago. The reading room under the skylight has his name on the door. A copy of the report went to Dr. Cole, to Dr. Reyes and, at Peter’s request, to Harbor Imaging.</p>` }
],

/* ---------- medication administration record */
mar: [
  { phase: 2, med: "Donepezil 10 mg by mouth at bedtime", given: "Last dose Day −1 22:05", note: "5 mg from Day −21, 10 mg from Day −14. The label asks for 4 to 6 weeks on 5 mg[@FDAAricept2026]." },
  { phase: 2, med: "Trazodone 50 mg by mouth at bedtime", given: "Last dose Day −1 22:05", note: "Started on Day −12 for bad nights. It can add to jerks and confusion." },
  { phase: 2, after: ["tx-stop", "p-primer"], med: "Stopped on Day 0 at 13:20: donepezil and trazodone", given: "Not given again", note: "Agreed with Dr. Marsh and the pharmacist. The nurses count his jerks every morning from here on." },
  { phase: 2, until: "p-home", med: "Amlodipine 5 mg by mouth daily", given: "09:00 every day", note: "Home medicine." },
  { phase: 2, until: "p-home", med: "Enoxaparin 40 mg under the skin daily", given: "Day −1 22:30, then 20:00 every evening", note: "Prevention of clots. A needle in the back waits at least 12 hours after this dose[@FDALovenox2026]." },
  { phase: 2, med: "Acetaminophen 650 mg by mouth as needed", given: "Day −1 23:00 (hip)", note: "" },
  { phase: 2, after: ["tx-thiamine", "p-primer"], until: "p-q5", med: "Thiamine 200 mg IV over 30 minutes every 8 hours", given: "Day 0 14:05, then every 8 hours, nine doses", note: "Ordered by neurology with the blood tests, not because of a result. First dose 15 minutes after the blood tube was drawn and before any glucose[@Galvin2010]." },
  { phase: 3, med: "Memantine, asked for on the page", given: "Not given", note: "It answers no question he has." },
  { phase: 3, med: "Lorazepam and haloperidol, held back on purpose", given: "Not given", note: "A benzodiazepine can hide what the EEG is looking for. Haloperidol can worsen stiffness." },
  { phase: 3, after: "p-new", until: "p-q5", med: "Melatonin 3 mg by mouth at bedtime", given: "21:00 from Day 0", note: "In place of trazodone." },
  { phase: 3, after: "p-new", med: "Gadobutrol 7.9 mL IV (0.1 mmol/kg)", given: "Day 1 08:12", note: "MRI brain, without and with contrast. No sedation." },
  { phase: 3, after: ["tx-b12", "p-fluid"], until: "p-home", med: "Cyanocobalamin 1,000 µg into the muscle daily", given: "10:00 from Day 1, seven doses", note: "The level was 238 pg/mL, at the lower limit." },
  { phase: 3, after: "p-fluid", med: "Lidocaine 1%, 4 mL under the skin", given: "Day 1 11:38", note: "Lumbar puncture, 15½ hours after the last enoxaparin. The next dose followed 8 hours after it." },
  { phase: 3, after: "p-q4", med: "Acetaminophen 650 mg by mouth", given: "Day 1 16:30 (back)", note: "After the lumbar puncture. Pain 1 of 10." },
  { phase: 3, after: "p-q4", med: "Iohexol 350, 100 mL IV", given: "Day 2 10:15", note: "CT chest, abdomen and pelvis. Creatinine 0.9 mg/dL." },
  { phase: 3, after: "p-q5", until: "p-result", med: "Levetiracetam 500 mg by mouth twice daily", given: "From Day 3 20:00", note: "Started after the first EEG." },
  { phase: 3, after: "p-q5", until: "p-home", med: "Thiamine 100 mg by mouth daily", given: "09:00 from Day 4", note: "After nine doses by vein, the last on Day 3 at 06:00." },
  { phase: 3, after: "p-q5", med: "Polyethylene glycol 17 g by mouth daily", given: "09:00 from Day 4", note: "" },
  { phase: 3, after: "p-q5", until: "p-care", med: "Clonazepam 0.25 mg by mouth at bedtime", given: "21:00 from Day 5", note: "A small dose at night only: he was still walking with help, and it adds to falls." },
  { phase: 3, after: "p-twice", med: "Methylprednisolone 1 g IV daily, talked over on Day 6", given: "Not given", note: "Agreed with the family: it starts if the reference test is negative or any antibody turns up." },
  { phase: 3, after: "p-result", med: "Levetiracetam 750 mg by mouth twice daily", given: "From Day 8 20:00", note: "500 mg from Day 3 20:00, raised after the second EEG: 14 jerks in two minutes that morning." },
  { phase: 4, after: "p-care", until: "p-home", med: "Clonazepam 0.25 mg in the morning and 0.5 mg at bedtime", given: "From Day 9 21:00", note: "Melting tablet. Levetiracetam as a liquid from Day 9." },
  { phase: 4, after: "p-home", med: "Clonazepam 0.5 mg twice daily", given: "From Day 13 09:00; three times daily from Day 20 (hospice)", note: "Melting tablet, then lorazepam liquid when he could no longer take it." },
  { phase: 4, after: "p-home", med: "Comfort box at home: lorazepam 0.5 mg, morphine 5 mg, atropine 1% drops, under the tongue", given: "Lorazepam twice before Day 34, regular from Day 49. Morphine and atropine Day 74 to Day 77", note: "No haloperidol: it can add stiffness." },
  { phase: 4, after: "p-home", med: "No longer needed: vitamin B12, enoxaparin, amlodipine, thiamine, multivitamin", given: "Last doses Day 7 (B12), Day 10 (enoxaparin), Day 11 (amlodipine), Day 12 (thiamine)", note: "They served years that he does not have. Comfort is the goal from Day 11 on." }
],

/* ---------- timeline */
timeline: [
  { phase: 1, t: "June", e: "Presents his library to the town board, 40 minutes, no notes. Draws the main stair while he talks." },
  { phase: 1, t: "Week −8 · Day −56", e: "Scrapes the right side of the car on the garage door frame, four days later the left side. “It’s the glasses.”" },
  { phase: 1, t: "Week −7 · Day −50", e: "Optometrist: a small change, new lenses." },
  { phase: 1, t: "Week −6 · Day −41", e: "Cannot draw a stair in perspective. Loses the line when reading. Ophthalmologist on Day −40: healthy eyes, field test unreliable." },
  { phase: 1, t: "Week −5 · Day −35", e: "MRI brain at Harbor Imaging. Report: mild volume loss for age, nothing acute." },
  { phase: 1, t: "Week −4 · Day −29", e: "Lost in his own kitchen. The next morning his jacket is on upside down; MoCA 21 of 30 at the memory clinic." },
  { phase: 1, t: "Day −24", e: "First jerk: the soup spoon at Sunday dinner." },
  { phase: 1, t: "Week −3 · Day −21", e: "Told that it is Alzheimer disease. Donepezil 5 mg." },
  { phase: 1, t: "Week −2 · Day −14", e: "Donepezil 10 mg after seven days. From here on he staggers, jumps at noise and sees people in the corner. Trazodone on Day −12." },
  { phase: 1, t: "Day −1 · 12:40", e: "Falls in the bathroom. ED 13:31. CT head, blood count, metabolic panel and urine normal. On 5 South at 20:45." },
  { phase: 1, t: "Day 0 · 03:10", e: "The night nurse charts that his whole body jumps when the bed rail drops." },
  { phase: 1, t: "Day 0 · 11:15", e: "Neurology is asked about memantine." },
  { phase: 2, after: "p-primer", t: "Day 0 · 13:20", e: "Donepezil and trazodone stopped, placement on hold, 48-hour search. Blood 13:50, thiamine 14:05." },
  { phase: 2, after: "p-primer", t: "Day 0 · 14:40", e: "The disc from Ellen’s handbag goes to the film library." },
  { phase: 3, after: "p-new", t: "Day 0 · 17:20", e: "Neurology and neuroradiology open the old diffusion images: a faint bright ribbon in the left parieto-occipital cortex." },
  { phase: 3, after: "p-thennow", t: "Day 1 · 07:40", e: "New MRI: the ribbon is on both sides, with both caudate heads and the front of both putamina." },
  { phase: 3, after: "p-fluid", t: "Day 1 · 09:40", e: "Ellen and Peter hear the name of the leading suspicion, in person. Proxy form signed at 10:30." },
  { phase: 3, after: "p-fluid", t: "Day 1 · 11:35", e: "Lumbar puncture, opening pressure 14 cm H₂O. One white cell. The frozen sample leaves at 15:30, the last shipping day of the week." },
  { phase: 3, after: "p-q4", t: "Day 2", e: "CT chest, abdomen and pelvis clear. Harbor Imaging corrects its report. The family is told. Infection prevention: no isolation, no masks." },
  { phase: 3, after: "p-q5", t: "Day 3 · 09:30", e: "First EEG, before any calming drug. Levetiracetam from the evening." },
  { phase: 3, after: "p-twice", t: "Day 6 · 15:00", e: "Neural antibodies negative. Steroid trial discussed with the family and not given." },
  { phase: 3, after: "p-twice", t: "Day 8 · 10:00", e: "Second EEG. He coughs on water and needs two people to stand." },
  { phase: 4, after: "p-said", t: "Day 9 · 14:20", e: "RT-QuIC positive, 14-3-3 positive, total tau 6,120 pg/mL. Ellen and Peter are told at 15:10." },
  { phase: 4, after: "p-care", t: "Day 10", e: "Palliative care. Tom arrives." },
  { phase: 4, after: "p-decide", t: "Day 11 · 14:00", e: "Family meeting: no resuscitation, no feeding tube, home with hospice, autopsy agreed." },
  { phase: 4, after: "p-home", t: "Day 12", e: "Genetic counseling, blood for the PRNP gene. Health department, national surveillance center and blood center informed." },
  { phase: 4, after: "p-home", t: "Day 13 · 11:00", e: "Home, past the library." },
  { phase: 4, after: "p-home", t: "Day 34", e: "Video visit. No PRNP variant; codon 129 MM. The sons need no test." },
  { phase: 4, after: "p-home", t: "About Day 49", e: "He no longer speaks or follows with his eyes." },
  { phase: 4, after: "p-home", t: "Day 77 · 05:40", e: "Dies at home, 19 weeks after the first scrape on the car." },
  { phase: 4, after: "p-tau", t: "Day 170", e: "Report of the brain examination: definite sporadic Creutzfeldt-Jakob disease, type MM1." }
]

});
