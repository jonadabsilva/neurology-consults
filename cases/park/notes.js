/* Notes, medications and timeline of the case "Before the operation". Agrees with dossiers/park.facts.md. The disease is named only in phase 4. */
CASEPACK({ id: "park",

notes: [
  {
    id: "n-intake", phase: 1, title: "Clinic intake", author: "Clinic nurse", time: "Day 0 · 08:55",
    body: `<p><b>Reason for visit, his words:</b> “They say there is an operation.”<br><b>Sent by:</b> functional neurosurgery, for clearance before deep brain stimulation.</p>
<p><b>Vital signs, seated:</b> T 36.6 °C, HR 72 regular, BP 136/80, RR 14, SpO₂ 98% on room air, pain 2/10 in the left wrist. Weight 73.0 kg, height 176 cm.</p>
<p><b>Observed:</b> arrived 08:40 on his wife’s arm, walking stick in the right hand, not touching the floor. Rose from the waiting-room chair before I reached him and sat straight back down, twice. Not dizzy. Left wrist in a removable splint. Shirt and tie, fresh food stain. Soft voice; correct answers after a wait. Asked for the form in large print, then asked his wife to read it to him.</p>
<p><b>Falls screen:</b> more than two falls in the past month, one with a fracture 31 days ago. <b>High risk.</b> Seated by the wall with a belt on, wife beside him, not to be left alone on the couch. Wheelchair offered, declined.</p>
<p><b>Medicines, from his wife’s typed list:</b> carbidopa/levodopa 25/250, one tablet at 08:00, 12:00, 16:00 and 20:00 (08:00 taken today); amlodipine 5 mg in the morning; atorvastatin 20 mg at night; acetaminophen as needed. Medicines without a prescription: not on the list, please ask. Allergies: none known.</p>
<p><b>Language:</b> Twi and English. Interpreter offered, prefers English.<br><b>With him:</b> his wife Comfort, who would like five minutes alone with the doctor. Daughter Abena, a registered nurse, can be reached after 10:30.</p>`
  },
  {
    id: "n-nsgy", phase: 1, title: "Neurosurgery clinic note", author: "Functional neurosurgery", time: "Day −12 · 14:30",
    body: `<p><b>Reason for visit:</b> 68-year-old right-handed man referred by his neurologist for surgical treatment of Parkinson disease.</p>
<p><b>History:</b> Parkinson disease for three years with progressive gait difficulty and falls. Ropinirole stopped for sleepiness. Levodopa raised in steps to 1,000 mg a day five months ago, without benefit. Several falls, the most recent with a fracture of the left distal radius. No dyskinesia, no clear motor fluctuations. Lives with a very supportive wife. Retired teacher, highly motivated.</p>
<p><b>Past history:</b> hypertension. No anticoagulant or antiplatelet drug, no pacemaker. <b>Medicines:</b> carbidopa/levodopa 25/250 four times daily, amlodipine, atorvastatin. <b>Allergies:</b> none.</p>
<p><b>Examination:</b> alert, cooperative, quiet voice, masked face. Small finger taps on both sides. Axial rigidity. No tremor seen. Gait unsteady with his wife’s help. Cranial nerves grossly intact. Motor score and on/off examination not done; to be completed by neurology.</p>
<p><b>Imaging:</b> DaT-SPECT two weeks ago abnormal in both striata, confirming Parkinson disease. MRI brain 22 months ago (outside) age-appropriate. CT head 19 days ago without hemorrhage.</p>
<p><b>Assessment:</b> advanced, medically refractory Parkinson disease, confirmed by DaT imaging. Falls are his main disability and he has run out of medical options. Good age and health for surgery.</p>
<p><b>Plan:</b></p><ul><li>Bilateral subthalamic deep brain stimulation, provisional date Day 37.</li><li>Movement disorders clinic for neurological clearance and on/off testing.</li><li>Neuropsychology. Stereotactic MRI in the week before surgery.</li><li>DBS conference on Day 17.</li></ul>
<p>Goals and risks discussed, including hemorrhage and infection. They wish to go ahead. He asked whether he would be able to stand at a blackboard again. I said that this is what we are hoping for.</p>`
  },
  {
    id: "n-ed", phase: 1, title: "Ambulance and emergency department record", author: "Paramedic · Emergency Medicine", time: "Day −31 · 06:47 to 10:50",
    body: `<p><b>Ambulance, call 06:38, at patient 06:47.</b> 68M sitting on the bedroom floor with his back against a dresser. Wife: “He stood up from the bed and went straight over. He goes over like a tree. He does not even put his hands out.” No trip, no dizziness, no loss of consciousness, no seizure, no chest pain. GCS 15 (E4 V5 M6). Seated BP 146/84, HR 78 regular, RR 16, SpO₂ 98% on room air, glucose 104 mg/dL. Standing between two crew: BP 142/82, no symptoms, leans backward, has to be held. Left wrist swollen and tender, pulse and sensation intact, splinted. Small swelling at the back of the head, skin intact. No midline neck tenderness.</p>
<p><b>Emergency department, arrival 07:20.</b> Mechanical fall in a patient with Parkinson disease. No blood thinners. Left distal radius tender, neurovascularly intact. Neurological examination “at baseline per wife”.</p>
<p><b>Results:</b></p><ul><li>X-ray left wrist: nondisplaced fracture of the distal radius.</li><li>CT head without contrast: no hemorrhage or skull fracture. “Mild prominence of the third and lateral ventricles, likely age-related.”</li><li>ECG: sinus rhythm 76, PR 168 ms, QRS 92 ms, QTc 416 ms.</li><li>WBC 7.4, Hb 13.9 g/dL, platelets 244. Na 139, K 4.0, creatinine 0.94 mg/dL, glucose 108 mg/dL.</li></ul>
<p><b>Treatment:</b> acetaminophen 1,000 mg by mouth at 07:40. Short-arm cast at 09:30.</p>
<p><b>Disposition 10:50:</b> home with his wife. Orthopedics follow-up. Neurologist to review the Parkinson medicines because of falls. <b>Diagnosis:</b> mechanical fall, closed fracture of the left distal radius.</p>`
  },
  {
    id: "n-cneuro", phase: 1, title: "Outside records, community neurology", author: "Community neurology", time: "22 months before, with later entries",
    body: `<p><b>First visit, 22 months before.</b> 66-year-old retired teacher with a year of slowing, a quiet voice and unsteadiness. A few falls, which he puts down to new shoes. Reading is tiring; has new glasses. No tremor, no hallucinations. Hypertension.</p>
<p><b>Examination:</b> masked face, soft voice, reduced arm swing, symmetric rigidity, small slow finger movements, no tremor. EOMI, follows finger. Reflexes symmetric. Gait cautious. Pull test deferred, room too small.</p>
<p><b>Results:</b> CBC and metabolic panel normal. TSH 1.9 mIU/L, B12 468 pg/mL, RPR nonreactive, ceruloplasmin 27 mg/dL. MRI brain without contrast: “Mild volume loss, age-appropriate. A few small white-matter foci. No acute abnormality.”</p>
<p><b>Impression:</b> Parkinson disease, akinetic-rigid type. <b>Plan:</b> ropinirole 0.25 mg three times a day, raised every week to 1 mg three times a day.</p>
<p><b>20 months before.</b> Falls asleep at the table on ropinirole, walking no better. Ropinirole tapered over a week and stopped. Carbidopa/levodopa 25/100, one tablet three times a day.</p>
<p><b>14 months before.</b> No clear change. Two tablets three times a day. Physical therapy for six weeks.</p>
<p><b>9 months before, by telephone.</b> Fell in the bathroom, five staples in the scalp at urgent care. Walking stick advised.</p>
<p><b>5 months before.</b> Still no response. “We may not be there yet.” Raised to 25/250, one tablet four times a day (1,000 mg levodopa). If this fails: DaT scan and a surgical opinion.</p>
<p><b>Day −26.</b> DaT scan abnormal, “consistent with Parkinson disease”. Referred for deep brain stimulation.</p>`
  },
  {
    id: "n-consult", after: "p-surgeon", veil: "This note holds the attending’s reasoning and plan for the first day. Write down your own first.", phase: 2, title: "Movement disorders consultation", author: "Movement disorders attending", time: "Day 0 · 11:15",
    body: `<p><b>Question from neurosurgery:</b> clearance for bilateral subthalamic stimulation, booked for Day 37. Seen with his wife; pharmacist and daughter by telephone.</p>
<p><b>In short:</b> retired mathematics teacher, 68, with three years of backward falls, a growling voice, trouble looking down and no response to a full trial of levodopa. <b>Not cleared. I do not think this is Parkinson disease.</b></p>
<p><b>History.</b> The first symptom of any kind was a fall: backward off a curb 36 months ago, no trip, no warning. By his wife’s calendar three falls in the first year, nine in the second, 26 in the third; 35 of 38 backward, hands never out. Voice low and growling for 30 months. For 24 months he has lost the next line when reading, feared stairs going down and left food on the near side of his plate; three pairs of glasses did not help. For a year he has shot up out of chairs, and laughed or wept for seconds without the feeling to match. Coughs on water weekly; 3 kg lost in two years. Light hurts his eyes. He no longer starts things by himself.</p>
<p><b>Absent:</b> tremor, a worse side, freezing, loss of smell, acting out dreams, hallucinations, fluctuation, faintness, bladder trouble, stridor, numbness, family history. Never a dopamine-blocking drug (pharmacy record, ten years).</p>
<p><b>Levodopa.</b> 300 mg a day for six months, 600 mg for nine, 1,000 mg for five, half an hour before food, refills on time. No benefit, nausea, dyskinesia or wearing off at any dose. Not on any list: diphenhydramine 25 mg two or three nights a week.</p>
<p><b>Examination,</b> 85 to 115 minutes after levodopa. BP 138/82 lying, 134/80 after 3 minutes standing. MoCA 22/30: executive items, fluency and free recall lost, recall complete with cues. Five F-words in a minute. Asked for three claps, gives seven. Creased, surprised face; 4 blinks a minute. <b>Eyes:</b> square-wave jerks; vertical saccades slow, downward worst, on a curved path; downward range about 70%, but full when I tip his head back. Horizontal saccades near normal. Pupils normal. <b>Tone:</b> neck 3/4, limbs 1/4 and equal, no cogwheeling. <b>Finger taps</b> small and fast without fading, both hands. No tremor. Power full (left wrist not tested). Reflexes brisk, jaw jerk included; plantars down. No ataxia, apraxia or cortical sensory loss. Leaps from the chair and drops back; upright, wide gait; fast pivot turns; at the practice pull falls like a plank without a step. MDS-UPDRS III 34, tremor 0.</p>
<p><b>Where is the lesion?</b> The eyes give the address: the top of the midbrain, where fast vertical looks are generated. Fast horizontal looks come from the pons and are spared. Pupils, lids and passive downgaze are intact, so nuclei and nerves are not the problem. Falling without a postural reaction and a stiff neck point to the pallidum, the subthalamic nucleus and the brainstem locomotor region. Slow retrieval, perseveration and poor braking point to the frontal loops that run through the same nuclei. In sum, a symmetric, slowly progressive disease of midbrain, basal ganglia and their frontal connections.</p>
<p><b>Differential:</b></p><ul>
<li><b>Parkinson disease:</b> against it, falls in year one, slow vertical saccades, symmetric onset, smell kept, no levodopa effect. The DaT scan does not rescue it: it shows lost dopamine terminals, not the cause.</li>
<li><b>Multiple system atrophy:</b> no orthostatic drop, normal bladder, no stridor or cerebellar sign.</li>
<li><b>Corticobasal syndrome:</b> no apraxia, no asymmetry, no cortical sensory loss.</li>
<li><b>Dementia with Lewy bodies:</b> no hallucinations, fluctuation or dream enactment.</li>
<li><b>Normal pressure hydrocephalus:</b> the CT mentions the third ventricle, but his feet do not stick and his bladder is normal. MRI decides.</li>
<li><b>Vascular parkinsonism, dorsal midbrain tumor or stroke:</b> smooth course, normal pupils. MRI decides.</li>
<li><b>Cervical myelopathy, drug-induced parkinsonism, anti-IgLON5, Whipple, Niemann-Pick C, prion disease:</b> nothing on history or examination.</li></ul>
<p>I have a leading diagnosis and have told him so. I am leaving the name out of the chart until the midbrain has been measured and levodopa tested under supervision. The last name went in after one visit and stayed for 22 months.</p>
<p><b>Answer.</b> Stimulation helps what levodopa helps, and tremor. Levodopa helps nothing here; he has no tremor and no fluctuations. I called neurosurgery at 10:40; the date is on hold.</p>
<p><b>Plan.</b></p><ol>
<li>MRI brain without contrast, 3D T1 with a true midsagittal slice. Please <b>measure</b> midbrain, pons and cerebellar peduncles. Re-read the old MRI and the DaT scan.</li>
<li>Supervised levodopa off/on test, Day 14. No increase, no dopamine agonist.</li>
<li>Speech-language pathology with a swallow study.</li>
<li>Physical and occupational therapy this week: heavy walker, belt, home visit, no backward steps.</li>
<li>Metabolic panel, B12, TSH, vitamin D (fragility fracture).</li>
<li>Stop diphenhydramine. Never metoclopramide, prochlorperazine or haloperidol: written on the card in his wife’s handbag.</li>
<li>No driving. He gave her the keys.</li></ol>
<p>Told him: “I doubt that this is Parkinson disease, and nobody should operate until we know.” He said: “Show your working.” Back on Day 14.</p>`
  },
  {
    id: "n-offon", after: "p-offon", veil: "This note reads the levodopa test for you. Decide first whether levodopa had a fair chance.", phase: 3, title: "Supervised levodopa test (procedure note)", author: "Movement disorders attending, clinic nurse", time: "Day 14 · 09:50",
    body: `<p><b>Purpose:</b> to see in one morning, and in numbers, whether levodopa changes anything.</p>
<p><b>Method:</b> last levodopa at 20:00 the evening before, 12 hours without. No other dopaminergic drug. Motor score (MDS-UPDRS part III) by the same examiner before the dose and 60 and 90 minutes after it, a 10 m walk each time, lying and standing pressure after the dose. <b>Levodopa 375 mg with carbidopa by mouth at 08:05</b> (one and a half tablets, half more than his usual dose) with water, empty stomach. His wife was asked to say when she saw a change and was not told when the tablet was given.</p>
<p><b>Result:</b></p><ul><li>Off, 07:50: <b>36</b>. At 60 minutes: <b>35</b>. At 90 minutes: <b>34</b>. Best change 2 points, 6%, all of it in the toe taps.</li><li>Ten-meter walk 9.9, 9.8 and 9.7 seconds.</li><li>Eyes, chair rise, turn and pull: unchanged.</li><li>BP 136/80 lying, 130/78 after 3 minutes standing, not dizzy. No nausea, no dyskinesia.</li><li>His wife: “The same man.”</li></ul>
<p><b>Reading:</b> no response. The usual line is an improvement of more than 30%, which for him would be 25 points or less. Together with five months at 1,000 mg a day, correctly taken, levodopa has had a fair trial.</p>
<p><b>Limits:</b> twelve hours do not wash out every slow effect of the drug. The taper will show whether there is a hidden benefit.</p>`
  },
  {
    id: "n-week2", after: "p-offon", veil: "This note says what the team made of the scans. Read the scans yourself first.", phase: 3, title: "Clinic visit, Day 14: the scans, and what he was told", author: "Movement disorders attending", time: "Day 14 · 11:00",
    body: `<p><b>Since Day 0:</b> one fall, onto the bed, no injury. From Day 7 a heavy front-wheeled walker, a belt and a second handrail; the rugs are gone. Diphenhydramine stopped, sleep no worse. Not driving.</p>
<p><b>MRI brain, 3 T, Day 9,</b> measured by neuroradiology on the midsagittal slice: midbrain 62 mm² (healthy people about 120), pons 490 mm² (about 500), ratio 0.13 (0.24). Middle cerebellar peduncle 9.1 mm, superior 2.8 mm; combined index 26 (healthy 9 to 12). The upper border of the midbrain is hollow instead of rounded. Third ventricle wide, aqueduct open. No cross-shaped signal in the pons, no bright rim beside the putamen, no tight sulci at the vertex, no infarct, no microbleeds.</p>
<p><b>The MRI from 22 months ago, measured now for the first time:</b> midbrain 66 mm², pons 494 mm², ratio 0.13. It was small then too. Nobody had put a ruler on it.</p>
<p><b>DaT-SPECT, second reading:</b> putamen and caudate reduced on both sides, right equal to left. Dopamine terminals are lost. The picture does not say from which disease.</p>
<p><b>Levodopa test this morning:</b> no response (separate note). <b>Bloods:</b> normal except 25-OH vitamin D 19 ng/mL; cholecalciferol 2,000 IU a day since Day 1.</p>
<p><b>Assessment:</b> course, examination, levodopa test and two scans point the same way: away from Parkinson disease, and to a degenerative disease that has thinned the upper midbrain.</p>
<p><b>Conversation,</b> his wife in the room and his daughter on the telephone. I said that Parkinson disease has become unlikely, that more levodopa will not help, and that on what we know an operation would not help him either. I asked how much he wanted to hear today. He said: “I have had one wrong answer already. Check your working. When you have the answer, sit us all down and tell me then.” I told him that I am fairly sure, that it is a serious illness, and that he can have the name on any day he asks for it. He wants his daughter beside him.</p>
<p><b>Plan:</b></p><ul><li>Levodopa down by one tablet every two weeks from tomorrow, with a nurse’s call before each step. Back up at once if anything is lost.</li><li>Swallow study on Day 16.</li><li>I will present him at the DBS conference on Day 17.</li><li>Family meeting at month 3, or sooner if he wishes.</li></ul>`
  },
  {
    id: "n-slp", phase: 3, after: "p-dispo", title: "Swallow study (videofluoroscopy)", author: "Speech-language pathology", time: "Day 16 · 10:20",
    body: `<p><b>Reason:</b> coughs on water once or twice a week, wet voice after drinking, meals of 45 minutes, 3 kg lost in two years.</p>
<p><b>Before the study:</b> lips and tongue strong but slow. Fills his mouth before he has swallowed. Voice low and strained, cough weak. Sits very upright with his chin raised, which leaves the airway open.</p>
<p><b>Study,</b> seated, side view, barium:</p><ul>
<li><b>Thin liquid,</b> five sips from a cup: slow start with rocking of the tongue, two or three swallows for each sip. On 2 of 5 sips liquid enters the airway, stays above the vocal cords and is not cleared. He does not cough and does not notice. Penetration-aspiration scale 3.</li>
<li><b>Mildly thick liquid:</b> safe on 5 of 5 (scale 1).</li><li><b>Puree:</b> safe (scale 1), a thin coat left behind.</li>
<li><b>Cracker:</b> long chewing, moderate residue above the voice box, cleared by a second swallow.</li>
<li><b>Thin liquid with the chin tucked:</b> nothing enters the airway. The neck is stiff, so he needs a reminder each time.</li></ul>
<p>Nothing passed below the vocal cords today.</p>
<p><b>Impression:</b> mild to moderate dysphagia, mostly of the oral phase, with <b>silent</b> entry of thin liquid into the airway.</p>
<p><b>Advice:</b></p><ul><li>Mildly thick liquids with meals. Water between meals with the chin tucked, after cleaning the mouth.</li><li>Small spoon, one mouthful at a time; his wife says “swallow” before the next.</li><li>Put the plate on a box. He cannot look down at it, so bring it up to him.</li><li>Upright for 30 minutes after eating. Weigh every two weeks.</li><li>Repeat in six months, or sooner with weight loss, fever or a chest infection.</li><li>Begin recording his voice now, while it is his.</li></ul>`
  },
  {
    id: "n-dbs", phase: 4, title: "DBS conference", author: "Neurosurgery, movement disorders, neuropsychology, neuroradiology", time: "Day 17 · 16:00",
    body: `<p><b>Question:</b> bilateral subthalamic stimulation, booked for Day 37. Presented by movement disorders.</p>
<p><b>Discussion.</b> <b>Neurosurgery:</b> the referral read as refractory Parkinson disease with a positive scan, in a man with no other option. <b>Movement disorders:</b> after levodopa the motor score went from 36 to 34. There is no tremor and no fluctuation to treat. He falls without any postural reaction, fast downward looks are slow, and the midbrain measures 62 mm². <b>Neuroradiology</b> agrees with the measurements and found the same on the older scan. <b>Neuropsychology:</b> executive loss, MoCA 22; subthalamic stimulation can cost words, and he has none to spare.</p>
<p>Neurosurgery asked whether the wide third ventricle calls for a shunt. The sulci at the vertex are open, his bladder is normal and his feet do not stick. A drainage trial is not offered.</p>
<p><b>Decision, Day 17:</b> not a candidate on present evidence. The operating room is released. Because the diagnosis on the referral is being reversed, the conference asks for two supporting tests before it closes the file: FDG-PET, and a seeding assay for alpha-synuclein in spinal fluid. Movement disorders notes that neither result could bring the operation back. He will be asked by telephone tomorrow.</p>`
  },
  {
    id: "n-lp", phase: 4, after: "p-pet", title: "Lumbar puncture (procedure note)", author: "Movement disorders fellow, attending present", time: "Day 21 · 15:50",
    body: `<p><b>Indication:</b> alpha-synuclein seeding assay with routine cells, protein and glucose, requested by the DBS conference. This is not a drainage trial.</p>
<p><b>Safety:</b> MRI on Day 9 shows no mass, open aqueduct and normal position of the tonsils. No blood thinners; platelets 244 on Day −31. Skin over the back clean. Explained: headache, bleeding, infection, leg pain during the puncture, and the chance that the result changes nothing. He repeated it back correctly and signed. Vital signs 13:05: T 36.7 °C, HR 72, BP 140/82, RR 14, SpO₂ 98%. Time-out 13:25.</p>
<p><b>Procedure:</b> lying on his right side, left wrist free. Chlorhexidine, sterile drapes. <b>Lidocaine 1%, 5 mL</b> under the skin at L3–L4, 13:27. 22-gauge atraumatic needle, first pass, 13:30. <b>Opening pressure 14 cm H₂O</b> with the legs straightened. Clear, colorless fluid, <b>12 mL</b> in four polypropylene tubes; the tube for the seeding assay frozen within the hour. Stylet replaced, needle out 13:42. He counted prime numbers aloud throughout and reached 211.</p>
<p><b>Afterward:</b> up at 14:30 with two people. At 15:10 HR 70, BP 134/80, no headache, no leg symptoms. Home with his wife at 15:45.</p>
<p><b>First results, 15:40:</b> WBC 1/µL, RBC 3/µL, protein 46 mg/dL (15–60), glucose 62 mg/dL (blood 98). Seeding assay sent out, about two weeks.</p>`
  },
  {
    id: "n-dbs2", phase: 4, after: "p-taper", title: "DBS conference, addendum", author: "Neurosurgery, movement disorders", time: "Day 38 · 12:30",
    body: `<p><b>FDG-PET</b> (Day 24): low uptake in the midbrain and the medial frontal cortex, less in the caudate and thalamus; posterior cortex and cerebellum normal. <b>Spinal fluid</b> (Day 21, back Day 33): cells, protein and glucose normal; no alpha-synuclein seeds, which makes a Lewy body disease unlikely but does not exclude it. <b>Not a candidate for stimulation. File closed.</b> The surgeon will telephone him personally.</p>`
  },
  {
    id: "n-taper", phase: 4, after: "p-taper", title: "Levodopa taper: telephone log", author: "Clinic nurse", time: "Day 28 to Day 49",
    body: `<p><b>Agreed on Day 14:</b> one tablet less every two weeks. Before each step the same six questions: walking, rising, turning in bed, voice, eating, mood. Anything lost for more than three days: back to the last dose and a visit. Fever, confusion or sudden stiffness: call the same day.</p>
<p><b>Day 28, 10:05.</b> On 750 mg since Day 15. Wife: “No difference.” One fall in the hallway, no injury. Step to 500 mg.</p>
<p><b>Day 42, 09:50.</b> No difference. Eats and speaks as before. One fall, reaching for the curtain. Step to 250 mg.</p>
<p><b>Day 49, 17:20, wife calls.</b> “For two nights he has been slower to turn over in bed.” No fever, no confusion, swallowing the same. Booked for tomorrow.</p>`
  },
  {
    id: "n-taper2", phase: 4, after: "p-dx", veil: "This note answers the call of Day 49. Decide first what you would do with the dose.", title: "Levodopa taper: visit and end", author: "Movement disorders attending, clinic nurse", time: "Day 50 to Day 63",
    body: `<p><b>Day 50, 11:00, visit with the attending.</b> Motor score 36, the same as on Day 14 before the dose. Neck and limbs no stiffer. Watched him turn on the couch, both ways. His wife wonders about the winter blanket, on the bed for two nights. Stay on 250 mg one week longer than planned, then ask again.</p>
<p><b>Day 56, 10:10.</b> Turns as before, on the same dose, with the old blanket. One fall since Day 42, at the bathroom door, caught by the wall.</p>
<p><b>Day 63, 10:00.</b> Last tablet taken yesterday. Nothing lost. <b>Levodopa stopped</b> after 22 months. He came to the telephone himself, slowly: “So it was the wrong tablet for two years. I would like to hear the right question.”</p>`
  },
  {
    id: "n-family", phase: 5, title: "Family meeting", author: "Movement disorders attending", time: "Month 3 · 14:00 to 14:50",
    body: `<p><b>Present:</b> Mr. Mensah, his wife Comfort, his daughter Abena (registered nurse), the clinic nurse, the social worker and me. Interpreter offered again, declined. Quiet room, telephones off.</p>
<p><b>What they knew:</b> not Parkinson disease, levodopa stopped without loss, operation canceled, scans and spinal fluid done. Asked what he wished to hear, he said: “All of it. Slowly.”</p>
<p><b>What I said:</b> “The illness is called progressive supranuclear palsy, PSP for short. It is not Parkinson disease, although in the beginning it can look like it. A protein called tau builds up in small groups of nerve cells at the top of the brainstem. Those cells catch you when you tip backward, and they send your eyes down. That is why you fall, and why you cannot find the next line. The falls, the glasses, the voice, the laughing at the funeral: that is one illness, not four. Nothing you did caused it.” Then nobody spoke for about a minute.</p>
<p><b>The first diagnosis.</b> I said that the first name was wrong, that it had been a reasonable guess, and that I am sorry he carried it for 22 months. He said: “I had made my peace with the other one.” I said that he does not have to make peace with this one today.</p>
<p><b>The numbers.</b> He said: “Give me the number, and then give me the error on the number.” I told him that in a recent group of 205 people half were alive 6.4 years after the first symptom, and that the middle half ran from 4.8 to 8.6 years. He is at three and a quarter. Falls in the first year pull toward the short side. He did the subtraction aloud, then objected: a man who has already lived three of those years is no longer the average man at the start, so the plain subtraction is a little too gloomy. He is right, and nobody has published the table he would need. We agreed on “years, not months, and probably not ten”.</p>
<p><b>Inheritance.</b> Abena asked for herself and for her daughter. This illness is almost always not inherited, and nobody else in the family is affected. I do not advise a genetic test. If a second relative ever develops something similar, we would think again.</p>
<p><b>Treatment.</b> No drug slows it yet. Several trials have failed; a new one that tests more than one drug is recruiting. There is much to be done for falls, eyes, voice, swallowing and the tears. I also said what I will not offer: the operation, and more levodopa.</p>
<p><b>What matters to him:</b> Saturdays with Efua. His wife’s back. To be asked while he can still answer.<br><b>What matters to her:</b> sleep, and somebody else to catch him two mornings a week.</p>
<p><b>Next:</b> a one-page summary in large print today. The nurse calls in two days. All three return in four weeks for the plans: a health care representative, the trial, and brain donation if he wishes to talk about it.</p>`
  },
  {
    id: "n-plan", after: "p-amant", veil: "This letter holds the plan of care. Write down your own first.", phase: 5, title: "Summary and plan of care (letter)", author: "Movement disorders attending", time: "Month 3 · 16:30",
    body: `<p><b>To:</b> PCP, functional neurosurgery, community neurology. <b>Copy:</b> Mr. and Mrs. Mensah.</p>
<p><b>Diagnosis: probable progressive supranuclear palsy, Richardson syndrome.</b> Please remove Parkinson disease from the problem list.</p>
<p><b>Why:</b> falls from the first year, slow vertical saccades that are worst downward and overcome by moving the head, a fall on the pull test without a step, an axial parkinsonism without tremor, and a motor score that moved from 36 to 34 after levodopa. MRI: midbrain 62 mm², midbrain-to-pons ratio 0.13, MR parkinsonism index 26. FDG-PET and a negative alpha-synuclein seeding assay agree. The DaT scan was abnormal, as it can be in every disease of this group.</p>
<p><b>State today:</b> PSP Rating Scale <b>33</b> of 100 (daily life 7, mentation 4, bulbar 3, eye movements 5, limbs 3, gait 11). MDS-UPDRS III 37 without levodopa. MoCA 22, MMSE 26. Weight 71.8 kg. Six falls in three months, nine in the three months before.</p>
<p><b>Medicines:</b></p><ul>
<li><b>New:</b> dextromethorphan/quinidine 20/10 mg, one capsule each morning for 7 days, then every 12 hours, for daily laughing and crying that do not fit the feeling (pseudobulbar affect; controlled trials only in ALS and multiple sclerosis). QTc today 421 ms, repeat in two weeks. It can cause dizziness: stop it if he falls more. Quinidine blocks CYP2D6 and lengthens QT, so check any new antidepressant or antiarrhythmic with us.</li>
<li><b>Going on:</b> cholecalciferol 2,000 IU daily, amlodipine 5 mg, atorvastatin 20 mg, artificial tears four times a day.</li>
<li><b>Stopped:</b> levodopa (Day 63), diphenhydramine (Day 0).</li>
<li><b>Please avoid:</b> metoclopramide, prochlorperazine, haloperidol and other dopamine blockers; donepezil, which made daily function worse in the one controlled trial; benzodiazepines and sleep aids; dopamine agonists.</li></ul>
<p><b>Falls:</b> heavy front-wheeled walker, belt, someone within reach when he stands. He turns in a wide half circle, never on the spot, and never steps backward. Therapy twice a week for six weeks, then a home program. Second handrail in, rugs out. He no longer drives.</p>
<p><b>Eyes:</b> single-vision reading glasses instead of progressives. Book stand and plate at eye level. Prisms, base down, on trial for meals. Dark glasses whenever he likes.</p>
<p><b>Voice and swallowing:</b> mildly thick liquids with meals, chin tuck, repeat study at six months. He is recording his voice, and forty short algebra lessons for his granddaughter.</p>
<p><b>Bones, for the PCP:</b> a fracture from standing height, with low vitamin D. Bone density scan, please. If he needs a drug, choose one given into a vein: he cannot safely swallow a tablet that has to go down with a full glass of water.</p>
<p><b>His wife:</b> home aide two mornings a week from next Monday, caregiver group, her own doctor for her back.</p>
<p><b>Planning ahead:</b> palliative care referral now, not at the end. Health care representative: Comfort, then Abena; papers at the next visit. Registry and platform trial: he may qualify (symptoms under five years, MMSE 26). Information on brain donation given.</p>
<p><b>Call us for:</b> fever or a chest infection, weight under 68 kg, two falls in one week, lids that do not open, confusion. <b>Next visits:</b> month 4, month 6, then every three months.</p>`
  },
  {
    id: "n-m18", after: "p-q8", veil: "This note holds his last large decision. Think first about what you would tell him.", phase: 5, title: "Clinic visit, month 18", author: "Movement disorders with palliative care", time: "Month 18 · 10:00",
    body: `<p><b>Since the letter at month 3.</b></p><ul>
<li><b>Month 4:</b> qualified on paper for the platform trial and declined after two weeks’ thought: two and a half hours each way every month, with Comfort at the wheel. Consented to brain donation. Named Comfort, then Abena, as health care representative.</li>
<li><b>Months 4 and 5:</b> amantadine 100 mg each morning, then twice daily. At 3 a.m. on Day 148 he was up looking for his lesson plans. Reduced for three days, stopped on Day 151, clear by Day 154. Walking no better. Amantadine and dextromethorphan both block NMDA receptors, and we gave them together; one should have been paused first.</li>
<li><b>Month 5:</b> first visit with palliative care, every two months since.</li>
<li><b>Month 6:</b> crying spells down from daily to one or two a week.</li>
<li><b>Month 9:</b> transport chair outdoors, bed downstairs.</li>
<li><b>Months 11 and 12:</b> after a blink the lids stayed shut for up to a minute. OnabotulinumtoxinA, 15 units in all, just above and below the lashes; open again within five days, repeated every three months.</li>
<li><b>Month 15:</b> aspiration pneumonia, T 38.6 °C, SpO₂ 91% on room air. Four days in hospital, seven days of antibiotics.</li>
<li><b>Month 17:</b> swallow study. Thin liquid reaches the lungs without a cough (scale 8), mildly thick liquid reaches the vocal cords (scale 5).</li></ul>
<p><b>Today:</b> T 36.4 °C, HR 80, BP 122/74, RR 16, SpO₂ 95%. Weight 65.0 kg, 8 kg or 11% below the first visit. PSP Rating Scale <b>47</b> (daily life 11, mentation 5, bulbar 5, eye movements 9, limbs 4, gait 13). Wheelchair, two people to stand. Two falls in three months. About half of his words are understood. He uses a letter board, which works only when it is held at eye level. He understands everything. Meals take an hour. Comfort has help five mornings a week; Abena takes Sundays.</p>
<p><b>The question of a feeding tube.</b> Palliative care and I set out both roads. A tube makes medicines and calories easier and meals shorter. It needs a procedure, and it does not prevent pneumonia, because saliva still goes the wrong way. In one retrospective study of 72 people with this and related diseases, those with a tube lived longer after swallowing trouble began, a median of 48.8 months against 17.4. He spelled on the board: “Is it the tube that lives longer, or the kind of man who is given the tube?” I said that nobody knows, because the tubes were not given by chance, and people strong enough to be offered one may have lived longer anyway. He smiled. It took a while to arrive.</p>
<p><b>His decision,</b> the same on two occasions a week apart, with the consequences repeated back correctly: <b>no feeding tube.</b> Careful hand feeding, for strength and for pleasure, knowing the risk. Hospital for what can be fixed. No CPR, no breathing machine. Hospice when he says so. MOLST form signed today by him and by me. Comfort and Abena were present and agree.</p>
<p><b>Plan:</b> high-calorie soft food, dietitian, mouth care three times a day. Botulinum toxin again next week. A higher wheelchair back with head support. Respite: one week each quarter. Hospice team to introduce themselves now, so that they are not strangers later. Next visit at home in six weeks.</p>
<p><b>Saturdays go on.</b> Efua reads the problem aloud, he does it in his head and spells the answer. She had 96 in algebra. He wants to know what happened to the other four.</p>`
  }
],

mar: [
  { phase: 1, med: "Ropinirole, 0.25 mg raised weekly to 1 mg by mouth three times daily", given: "Month −22 to month −20", note: "Stopped over one week: asleep at the table, no benefit." },
  { phase: 1, until: 5, med: "Carbidopa/levodopa 25/100 mg by mouth three times daily", given: "One tablet (300 mg levodopa a day) from month −20; two tablets (600 mg) from month −14", note: "No effect noticed." },
  { phase: 1, until: 4, med: "Carbidopa/levodopa 25/250 mg by mouth four times daily (1,000 mg levodopa a day)", given: "08:00, 12:00, 16:00, 20:00 since month −5. Day 0: 08:00", note: "Half an hour before food, with water. Every refill on time." },
  { phase: 1, med: "Amlodipine 5 mg by mouth daily", given: "08:00", note: "Hypertension since age 55." },
  { phase: 1, med: "Atorvastatin 20 mg by mouth nightly", given: "21:00", note: "" },
  { phase: 1, med: "Acetaminophen 1,000 mg by mouth once (emergency department)", given: "Day −31 · 07:40", note: "Then 650 mg some evenings for the wrist." },
  { phase: 1, med: "Potassium iodide 130 mg by mouth once (nuclear medicine)", given: "Day −26 · 08:30", note: "Protects the thyroid. Given an hour before the tracer." },
  { phase: 1, med: "Ioflupane I-123, 185 MBq (5 mCi) IV once", given: "Day −26 · 09:35", note: "DaT-SPECT at 13:35, four hours later. Nothing on his list blocks the dopamine transporter." },
  { phase: 2, after: "p-surgeon", med: "Diphenhydramine 25 mg by mouth at bedtime, bought without a prescription", given: "2 or 3 nights a week from month −4 to Day 0", note: "Stopped on Day 0: clouds thinking and adds to falls." },
  { phase: 3, med: "Cholecalciferol 2,000 IU by mouth daily", given: "From Day 1", note: "25-OH vitamin D 19 ng/mL, wrist fracture." },
  { phase: 3, after: "p-offon", med: "Levodopa 375 mg with carbidopa by mouth, supervised dose", given: "Day 14 · 08:05, once", note: "After 12 hours without. Motor score 36, then 35 and 34." },
  { phase: 3, after: "p-dispo", med: "Barium sulfate by mouth: thin, mildly thick, puree, cracker", given: "Day 16 · 10:20", note: "Swallow study." },
  { phase: 4, until: 5, med: "Carbidopa/levodopa taper", given: "750 mg a day from Day 15", note: "One tablet less every two weeks, a call before each step." },
  { phase: 4, after: "p-pet", med: "Lidocaine 1%, 5 mL, under the skin at L3–L4", given: "Day 21 · 13:27", note: "Before the lumbar puncture." },
  { phase: 4, after: "pet-fdg-brain", med: "Fludeoxyglucose F-18, 296 MBq (8 mCi) IV once", given: "Day 24 · 09:40", note: "Fasting, glucose 94 mg/dL, eyes open in a dim, quiet room." },
  { phase: 4, after: "p-taper", until: 5, med: "Carbidopa/levodopa taper, continued", given: "500 mg a day from Day 28, 250 mg from Day 42", note: "" },
  { phase: 5, med: "Carbidopa/levodopa, ended", given: "Taper from Day 15 to Day 62, the last tablet", note: "None since Day 63, after 22 months. Nothing lost." },
  { phase: 5, after: "p-amant", med: "Artificial tears, one drop in each eye four times daily", given: "From month 3", note: "Rare blinking." },
  { phase: 5, after: "p-amant", med: "Dextromethorphan/quinidine 20/10 mg by mouth", given: "Once daily from Day 92, every 12 hours from Day 99", note: "Laughing and crying that do not fit the feeling (pseudobulbar affect). Fewer spells. QTc 421 ms before, 428 ms on Day 106." },
  { phase: 5, after: "p-amant", until: "p-care", med: "Amantadine 100 mg by mouth", given: "Mornings from Day 120, twice daily from Day 134", note: "For the walking. No change seen." },
  { phase: 5, after: "p-care", med: "Amantadine 100 mg by mouth, ended", given: "Mornings from Day 120, twice daily from Day 134, mornings only from Day 148 to Day 150, none since Day 151", note: "Confused at night while also on dextromethorphan (both block NMDA receptors). Clear three days after the last dose." },
  { phase: 5, after: "p-care", med: "OnabotulinumtoxinA, 2.5 units at three pretarsal points around each eye (15 units)", given: "Month 12, then every three months", note: "Lids that would not open. Worked within five days." },
  { phase: 5, after: "p-year", med: "Ampicillin/sulbactam 3 g IV every 6 hours", given: "Month 15, hospital days 1 to 3", note: "Aspiration pneumonia." },
  { phase: 5, after: "p-year", med: "Amoxicillin/clavulanate suspension, 500/125 mg by mouth every 8 hours, thickened", given: "Month 15, hospital day 4 to day 7", note: "Completes seven days." }
],

timeline: [
  { phase: 2, t: "3 years before", e: "First symptom of any kind: falls backward off a curb. No trip, no warning." },
  { phase: 2, t: "31 and 27 months before", e: "Second and third falls, backward: reaching for a high shelf, rising from the pew. Three in the first year." },
  { phase: 2, t: "30 months before", e: "The voice becomes a growl. He leaves the choir. Food on the tie." },
  { phase: 2, t: "24 months before", e: "Loses the next line when reading, fears stairs going down. Three pairs of glasses in the next 14 months." },
  { phase: 1, t: "22 months before", e: "“Parkinson’s disease.” MRI brain read as age-appropriate, bloods normal. Ropinirole." },
  { phase: 1, t: "20 months before", e: "Ropinirole stopped for sleepiness. Levodopa 300 mg a day." },
  { phase: 1, t: "14 months before", e: "Levodopa 600 mg a day. No change." },
  { phase: 2, t: "12 months before", e: "Laughs or weeps when it does not fit. Gets up “like a rocket”." },
  { phase: 1, t: "9 months before", e: "Falls backward in the bathroom, five staples in the scalp." },
  { phase: 1, t: "5 months before", e: "Levodopa 1,000 mg a day. No change." },
  { phase: 1, t: "Day −31 · 06:35", e: "Rises from the bed and falls against the dresser: fracture of the left distal radius. CT head without hemorrhage." },
  { phase: 1, t: "Day −26", e: "DaT-SPECT abnormal, “consistent with Parkinson disease”." },
  { phase: 1, t: "Day −12", e: "Neurosurgery plans bilateral deep brain stimulation for Day 37." },
  { phase: 1, t: "Day 0 · 09:00", e: "Page: “Please clear him neurologically.”" },
  { phase: 2, after: "p-eyes", t: "Day 0 · 09:25", e: "Eyes: fast looks down are slow and stop at about 70%. Tipping his head back takes the eyes all the way." },
  { phase: 2, after: "p-hands", t: "Day 0 · 09:40", e: "Falls like a plank at the practice pull. Finger taps small, fast, not fading. No tremor." },
  { phase: 2, after: "p-gait", t: "Day 0 · 09:53", e: "Standing for 3 minutes: 134/80, against 138/82 lying." },
  { phase: 2, after: "p-surgeon", t: "Day 0 · 10:40", e: "Neurosurgery is told: not cleared, date on hold. He gives his wife the car keys." },
  { phase: 3, t: "Day 7", e: "Physical and occupational therapy at home: heavy walker, belt, second handrail, no rugs." },
  { phase: 3, after: "p-mri", t: "Day 9 · 14:20", e: "MRI brain, measured: midbrain 62 mm², pons 490 mm², ratio 0.13. The old MRI, measured now: 66 mm², 0.13." },
  { phase: 3, after: "p-circuit", t: "Day 14 · 08:05", e: "Supervised levodopa dose: motor score 36, then 34. No response." },
  { phase: 3, after: "p-circuit", t: "Day 14 · 11:00", e: "Told that Parkinson disease has become unlikely. He asks to hear the name when the work is checked, with his daughter there." },
  { phase: 4, t: "Day 15", e: "Levodopa taper begins, one tablet less every two weeks." },
  { phase: 3, after: "p-dispo", t: "Day 16", e: "Swallow study: thin liquid enters the airway without a cough." },
  { phase: 4, t: "Day 17", e: "DBS conference: not a candidate on present evidence, operating room released." },
  { phase: 4, after: "p-taper", t: "Day 21 · 13:30", e: "Lumbar puncture, opening pressure 14 cm H₂O. Alpha-synuclein seeds not detected (Day 33)." },
  { phase: 4, after: "p-taper", t: "Day 24", e: "FDG-PET: low uptake in the midbrain and medial frontal cortex." },
  { phase: 4, after: "p-taper", t: "Day 38", e: "DBS conference closes the file." },
  { phase: 5, t: "Day 63", e: "Levodopa stopped. Nothing lost." },
  { phase: 5, t: "Month 3", e: "Family meeting: probable progressive supranuclear palsy, Richardson syndrome. Plan of care. Rating scale 33." },
  { phase: 5, after: "p-care", t: "Month 4", e: "Declines the platform trial, consents to brain donation, names a health care representative. Amantadine tried, stopped on Day 151 because it confused him." },
  { phase: 5, after: "p-care", t: "Month 5", e: "First visit with palliative care." },
  { phase: 5, after: "p-year", t: "Month 12", e: "Lids that will not open: botulinum toxin, open within five days. Rating scale 41." },
  { phase: 5, after: "p-year", t: "Month 15", e: "Aspiration pneumonia, four days in hospital." },
  { phase: 5, after: "p-miss", t: "Month 18", e: "Chooses careful hand feeding and no feeding tube. Wheelchair, letter board at eye level. Rating scale 47. Algebra on Saturdays goes on." }
]
});
