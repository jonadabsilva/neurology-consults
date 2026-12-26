/* Notes, medications and timeline of the cord case. Facts: dossiers/cord.facts.md. No citations in chart notes.
   Until phase 4 nothing here names the disease. */
CASEPACK({ id: "cord",

notes: [
/* ================================================================== phase 1 */
{ id: "n-osh", phase: 1, title: "Transfer summary, community hospital", author: "Hospitalist, community hospital", time: "Day −1 · 16:30",
  body: `<p><b>Reason for transfer:</b> plasma exchange, not available here.</p>
<p><b>Summary:</b> 64-year-old man with hypertension, sleep apnea and known lumbar stenosis, first seen on Day −12 with two days of increasing weakness of both legs after lifting at work. On that day power was 4 of 5 in both legs, knee reflexes were brisk, and he was numb up to the lower abdomen. MRI of the whole spine with contrast: long T2 signal from T6 to the conus with patchy enhancement, read as longitudinally extensive transverse myelitis. Moderate L4-L5 stenosis. MRI brain normal. Lumbar puncture on Day −11: 3 white cells, protein 74, glucose 64, no oligoclonal bands, cultures negative. AQP4-IgG and MOG-IgG sent to a reference laboratory, pending.</p>
<p>Tele-neurology agreed with myelitis and advised observation because he was stable. Discharged on Day −9 with a walker. He returned on Day −4, not improved, and walked 10 m with the walker. Methylprednisolone 1 g IV daily was started that evening.</p>
<p><b>Course on treatment:</b> weaker since the evening of Day −3 and now unable to stand. We read this as progression of severe myelitis despite steroids. Discussed with tele-neurology, who suggest plasma exchange.</p>
<p><b>Today:</b> afebrile, BP 152/86, 96% on room air. Glucose 190 to 250 on correction insulin. Voiding in the urinal. Regular diet. One 20-gauge IV, right forearm.</p>
<p><b>Next dose:</b> methylprednisolone dose 4 at 17:30, before transport. Dose 5 is due tomorrow evening.</p>
<p><b>Pending:</b> AQP4-IgG, MOG-IgG. <b>Sent:</b> MRI reports on paper. The images could not be sent electronically.</p>` },

{ id: "n-nurse", phase: 1, title: "Nursing admission note", author: "Registered nurse, Neuro step-down", time: "Day −1 · 23:45",
  body: `<p>64M arrived by ambulance at 22:40 from the community hospital, 95 minutes on the road. Wife drove behind and is at the bedside. Alert, oriented, pleasant, joking. T 36.7, HR 88, BP 158/90, RR 16, 95% on room air. Pain 2/10, low back, “from the stretcher”. Glucose 241 at 22:55: lispro 4 units per scale.</p>
<p><b>Neuro:</b> arms strong. Slides both heels on the sheet, cannot lift either leg, feet do not move when asked. Numb below the belly button. Patient states: “Two bags of that stuff and my legs quit.” Night team told.</p>
<p><b>GU/GI:</b> voids in the urinal, 80 mL on arrival, clear. Brief damp. Last bowel movement three days ago.</p>
<p><b>Skin:</b> sacrum red, blanches. Turned to the left side, heels floated, foam dressing on.</p>
<p><b>Safety:</b> high fall risk, mechanical lift for all transfers. CPAP from home set up, 10 cm.</p>
<p><b>Belongings:</b> glasses, phone, CPAP, cane. Wife has a folder and a disc in her handbag. Asked her to show them to the day team.</p>` },

{ id: "n-hm", phase: 1, title: "Hospital Medicine admission note", author: "Hospital Medicine attending, day team", time: "Day 0 · 07:50",
  body: `<p><b>Chief complaint:</b> weakness of both legs; transfer for plasma exchange.</p>
<p><b>HPI:</b> 64-year-old man with two weeks of progressive weakness of both legs, diagnosed with longitudinally extensive transverse myelitis (T6 to conus) at a community hospital. Onset over two days after lifting. MRI brain normal. CSF bland except for a protein of 74. AQP4 and MOG antibodies pending. No improvement with a week of observation. Methylprednisolone 1 g IV daily since Day −4, four doses. He has continued to worsen and lost the ability to stand on Day −3. No recent infection or vaccine.</p>
<p><b>Past history:</b> hypertension; obstructive sleep apnea on CPAP; chronic lumbar stenosis with neurogenic claudication, two epidural injections by the pain clinic this year, long-standing and separate from the present illness; appendectomy.</p>
<p><b>Medications:</b> lisinopril 20 mg, amlodipine 5 mg, atorvastatin 20 mg, gabapentin 300 mg three times a day, tamsulosin 0.4 mg nightly, ibuprofen as needed. <b>Allergies:</b> none.</p>
<p><b>Social:</b> electrician, married, former smoker.</p>
<p><b>Exam:</b> T 36.5, BP 146/84, HR 74. Alert, oriented. Heart and lungs normal. Arms 5/5. Legs 2/5 proximally and 1/5 distally, both sides. Knee reflexes brisk; ankles difficult to get. Right toe up. Sensation reduced up to the abdomen. Voiding. Rectal exam deferred.</p>
<p><b>Data:</b> WBC 17.0 (on steroids), Hb 14.6, platelets 268, creatinine 0.9, glucose 212. Outside MRI by report only; the images are not in our system.</p>
<p><b>Assessment:</b> severe longitudinally extensive transverse myelitis, refractory to high-dose steroids. Neuromyelitis optica spectrum disorder is the main concern because of the length of the lesion and the severity, and delay costs function.</p>
<p><b>Plan:</b></p>
<ol><li>Complete methylprednisolone 1 g IV; dose 5 tonight at 18:00.</li><li>Plasma exchange: consult neurology and apheresis today. Dialysis catheter booked for 14:00.</li><li>Ask neurology about rituximab.</li><li>Follow AQP4 and MOG.</li><li>Correction insulin. Pantoprazole.</li><li>Enoxaparin held for the line. Physical therapy.</li></ol>
<p><b>09:25:</b> seen again on rounds, legs no better. Paging neurology now.</p>` },

/* ================================================================== phase 2 */
{ id: "n-rec", phase: 2, title: "Outside records, received by fax", author: "Scanned documents", time: "Day 0 · 12:15",
  body: `<p><b>1. Family medicine, eight months ago.</b> “Legs heavy after two flights of stairs, better with rest. Pulses normal. Ankle-brachial index 1.12 right, 1.10 left. Likely lumbar. MRI ordered.” Reflexes not recorded.</p>
<p><b>2. MRI lumbar spine without contrast, seven months ago, report.</b> “Moderate central canal stenosis at L4-L5, mild at L3-L4. The conus ends at L1 and is unremarkable.”</p>
<p><b>3. Pain clinic, 26 weeks ago.</b> “L4-L5 interlaminar epidural injection under fluoroscopy, methylprednisolone acetate 80 mg with lidocaine. No complication. Walked out unaided.”<br>
<b>Telephone note, same day, 20:10.</b> “Wife calls. His legs are weaker since about six, needs an arm to the bathroom. Likely local anesthetic. Reassured.”</p>
<p><b>4. Family medicine, three months ago, telephone visit.</b> “Up three times a night, slow stream. Likely prostate. PSA 1.4. Tamsulosin 0.4 mg nightly. Examine at next visit.”</p>
<p><b>5. Pain clinic, nine weeks ago.</b> “Repeat L4-L5 interlaminar injection, methylprednisolone acetate 80 mg. Tolerated well.”<br>
<b>Telephone note, day two.</b> “Wife calls: same as last time. Legs weak, on the couch. Advised rest. Third injection offered.”</p>
<p><b>6. Community hospital, physical therapy.</b><br>
Day −10, 09:00: “Morning after lumbar puncture. Less steady than yesterday. Wheeled walker issued.”<br>
Day −4, 16:20: “10 m with wheeled walker, one person beside him. Hips 4−, knees 4, ankles 3. No steroid yet.”<br>
Day −3, 10:00: “5 m with walker, two rests. Hips 3+, ankles 3−. Tired, slept badly.”<br>
Day −2, 10:15: “Cannot stand with two people. Hips 2, knees 3−, ankles 1. Mechanical lift. Marked change since Day −4. Team informed.”</p>
<p><b>7. Community hospital, laboratory, lumbar puncture Day −11, 10:15.</b> Opening pressure 17 cm H2O. Clear. White cells 3, red cells 2, protein 74 mg/dL, glucose 64 mg/dL (serum 104). No oligoclonal bands, IgG index 0.52 (below 0.70: no antibodies made in the nervous system). Gram stain, culture, syphilis test (VDRL), HSV and VZV PCR negative. Cytology: no malignant cells.</p>` },

{ id: "n-neuro", phase: 2, veil: true, title: "Neurology consultation", author: "Neurology resident and attending", time: "Day 0 · 12:50",
  body: `<p><b>Asked:</b> help starting plasma exchange, and whether to give rituximab, for longitudinally extensive transverse myelitis that is worse after four days of IV methylprednisolone.</p>
<p><b>In one sentence:</b> a 64-year-old electrician with nine months of stepwise weakness of the legs, numb soles, and loss of bladder, bowel and erectile function, who could no longer stand 27 hours after his first gram of methylprednisolone.</p>
<p><b>History.</b> The illness did not start two weeks ago. Nine months ago his legs became heavy after two flights of stairs and recovered with five minutes of rest, standing or sitting. Ladders, carrying, and a beer with lunch made it worse; leaning on a cart did not help. Six months ago his soles went numb. Four months ago he developed a slow stream, straining to void, nocturia, constipation and loss of erections. He told no one. Tamsulosin was started by telephone.</p>
<p>The decline came in steps, with partial recovery after each. Three of the steps followed a steroid. After an L4-L5 epidural injection six months ago his legs failed the same evening, for 7 days; after the second, nine weeks ago, for 10 days, and he has used a cane since. Both calls are in the pain clinic record. Fourteen days ago he carried a 41 kg panel and weakened over two days. He needed a walker the morning after his lumbar puncture. On Day −4 at 16:20 he still walked 10 m. Methylprednisolone was given at 18:10, and at about 21:00 the next evening he could not get up.</p>
<p>No fever, infection, vaccine, weight loss, night pain, cancer, radiation, autoimmune disease, visual loss, or unexplained vomiting or hiccups. No nitrous oxide, zinc or restricted diet. No family history.</p>
<p><b>Examination, 10:05 to 11:20.</b> BP 148/86 right, 144/84 left. Mind, language, acuity, color, discs, eye movements, face, tongue and arms normal. <b>Legs</b> (right/left): hip flexion 2/2, knee extension 3−/3−, knee flexion 2/2, ankle up 1/1, great toe 1/0, ankle down 1/1; motor score 13 of 50. Catch at the knees, flaccid ankles. Calves slightly thin, with fasciculations. <b>Reflexes:</b> arms 2+, knees 3+ with a crossed adductor, <b>ankles absent</b>; right plantar up, left mute; lower abdominal reflexes absent. <b>Sensation:</b> pin and cold reduced from T10 down, more in the saddle; vibration absent up to the hip bones; joint position lost at the toes. <b>Sacral:</b> weak tone, flicker of squeeze, no anal wink, no bulbocavernosus reflex. Straining makes both legs tingle. Spine not tender. <b>Bladder: 640 mL after voiding 90 mL.</b> Catheter placed, 690 mL.</p>
<p><b>Localization.</b> Stiff knees, a Babinski sign and a level at T10 need a lesion of the long tracts above L2. Absent ankle jerks, flaccid feet, calf fasciculations, a numb saddle and a silent bulbocavernosus reflex need a lesion of segments S1 to S5, the conus. One lesion can do both if it runs down to the end of the cord, and the report describes such a lesion. Stenosis at L4-L5 explains neither: the cord ends at L1.</p>
<p><b>Assessment.</b> “Transverse myelitis” explains the place and not the time. Inflammation of the cord reaches its worst within hours to three weeks. He has gone down in steps for nine months, his spinal fluid holds 3 cells, and he gets worse each time he is given a steroid.</p>
<ol>
<li><b>A disease of the vessels of the cord, other than infarction,</b> in which it cannot drain its blood. Fits an older man, steps over months, worse with effort and straining, early bladder and sexual symptoms, conus signs, high protein without cells, and harm from steroids. The report does not mention the vessels on the cord. That may mean they are normal or that nobody looked.</li>
<li><b>Tumor inside the cord.</b> Fits the months and the enhancement. Steroids should have helped, at least for a while.</li>
<li><b>Neurosarcoidosis.</b> Can be long and slow. We would expect more cells and a response to steroids.</li>
<li><b>NMOSD or MOG antibody disease.</b> Fit the length of the lesion, not the nine months. Repeat the antibodies here.</li>
<li><b>Infarction.</b> Minutes to hours. Not this.</li>
<li><b>Deficiency or infection</b> (B12, copper, HIV, syphilis, HTLV-1). Unlikely, treatable, worth one set of blood tests.</li>
</ol>
<p><b>Recommendations.</b></p>
<ol>
<li><b>Stop methylprednisolone now.</b> No dose 5, no taper after four days, no oral prednisone.</li>
<li><b>No plasma exchange today and no dialysis catheter. No rituximab.</b> Both treat a disease we doubt he has.</li>
<li><b>Look at the outside images</b> before any new scan. His wife has the disc. We will read it with neuroradiology as soon as it is loaded.</li>
<li><b>Today, not tomorrow:</b> MRI of the thoracic spine with a thin 3D T2, and a time-resolved MR angiogram of the spinal canal. Neither waits for the antibodies.</li>
<li>One set of blood tests: B12, methylmalonic acid, copper, HIV, syphilis, HTLV-1, ANA, ACE, and AQP4-IgG and MOG-IgG in our own laboratory (two days). Nothing waits for them.</li>
<li>No second lumbar puncture. No fluid boluses. Keep the mean pressure at 80 or above.</li>
<li>Catheter to drainage, bowel program, turns every two hours, compression sleeves.</li>
<li>Correction insulin; glucose should settle within 24 to 48 hours.</li>
</ol>
<p>We told Mr. Kowalczyk and his wife that we doubt the diagnosis, that we have stopped the steroid, and why. Discussed at 12:00 with the Hospital Medicine attending, who agrees.</p>` },

/* ================================================================== phase 3 */
{ id: "n-eve", phase: 3, after: "p-q5", veil: true, title: "Neurology evening note: images and decisions", author: "Neurology attending", time: "Day 0 · 19:10",
  body: `<p><b>Images, read with neuroradiology.</b> The outside disc (Day −12) and today’s thin T2 show the same thing. The center of the cord is bright from T6 to the tip of the conus at L1, and the cord is slightly swollen. <b>Behind the cord, from T7 to T12, lies a chain of small dark dots and curves, 1 to 2 mm wide. They are vessels, and they should not be visible.</b> They are on the first scan and not in its report. After contrast the cord takes it up in patches from T7 to T11 and skips the segment at T9; that is not in the report either. Today’s thin images show one vein running from the left T8 root sleeve to the back of the cord. On the MR angiogram that vein fills 12 seconds after the injection, which is too early. Neuroradiology suggests left T8, one level up or down.</p>
<p>The lumbar MRI from seven months ago, read again: the conus was already faintly bright, with two of the same dots behind it at T12.</p>
<p>L4-L5 stenosis is moderate and not the cause.</p>
<p><b>Blood.</b> B12 480. HIV and syphilis nonreactive. Still out: AQP4 and MOG (two days), copper, methylmalonic acid, HTLV-1, ANA and ACE. None of them would change tonight.</p>
<p><b>Examination, 18:45.</b> Unchanged: hips 2, knees 3−, ankles 1. Catheter 380 mL since the first 690.</p>
<p><b>Decided on a call at 18:30</b> (neurology, neurosurgery, neurointerventional, Hospital Medicine):</p>
<ol>
<li>Methylprednisolone stays off. He lost his legs 27 hours after the first gram, and both epidural steroid injections did the same on a smaller scale.</li>
<li>Plasma exchange cancelled at 18:40. The apheresis team was told why. The line tray went back to the store room.</li>
<li>Spinal catheter angiogram tomorrow at 08:00, first case. Start at left T8, then every level from T4 to L4 on both sides, and find the artery that feeds the lower cord.</li>
<li>Neurosurgery holds an operating room for Day 2.</li>
<li>Nothing by mouth after midnight. Enoxaparin 40 mg was given at 17:20; the next dose waits until the procedures are over. No lisinopril in the morning. CPAP travels with him.</li>
<li>No fluid bolus. Mean pressure at 80 or above. Stool softener, so that he does not strain.</li>
</ol>
<p><b>If he is weaker tonight:</b> examine him, check pressure and bladder, call neurology. Do not restart steroids.</p>` },

{ id: "n-fam", phase: 3, after: "p-talk", veil: true, title: "Family meeting", author: "Neurology attending", time: "Day 0 · 20:15",
  body: `<p><b>When and who:</b> 19:40 to 20:10, at the bedside with the door closed. Raymond Kowalczyk, his wife Diane, neurology attending and resident, Hospital Medicine attending, his nurse.</p>
<p><b>What we told them.</b> “You came here with the label inflammation of the spinal cord. We think the label is wrong. On the scans there are blood vessels behind your cord that should be too small to see. We think the blood cannot get out of your cord the way it should, and the cord is swollen because of that.”</p>
<p>“The steroids were given for a good reason, by people who were trying to stop an inflammation. In the kind of problem we now suspect, steroids can make the legs weaker. We believe that happened to you this week, and probably after both injections in your back. We stopped them today. We are sorry.”</p>
<p><b>What they asked.</b></p>
<ul>
<li>Diane: “I called them after both shots. Was I right?” We said yes, and that her calendar is the reason we looked again.</li>
<li>Raymond: “Is it coming back?” We said that we expect some of it to, over months and not days, and that nobody can promise how much. The first aim is that it stops getting worse.</li>
<li>Diane: “Could somebody have seen this before?” We said that the vessels are on the first scan. They are easy to miss for someone who was not told about the nine months. We will call the community hospital and the pain clinic, and the case goes to our own review.</li>
</ul>
<p><b>Next step.</b> Catheter angiogram at 08:00: a thin tube from the groin, two to three hours. He stays awake, with light sedation from an anesthesiologist because of his sleep apnea. We went through bleeding, reaction to contrast, kidney injury, and the small risk of a stroke or of weaker legs. He repeated it back in his own words, asked whether he could keep his CPAP, and agrees. He has capacity. He names Diane as his health care agent. Full code.</p>
<p><b>What matters to him.</b> “I want to sleep upstairs.” Fourteen steps. Written on the whiteboard at his request.</p>` },

/* ================================================================== phase 4 */
{ id: "n-dsa", phase: 4, veil: "This note gives a name to what the film shows. Look at the film first: Imaging, catheter angiography.", title: "Procedure note: spinal catheter angiogram", author: "Neurointerventional attending", time: "Day 1 · 11:20",
  body: `<p><b>Indication:</b> stepwise myelopathy over nine months, worse after corticosteroids; vessels behind the cord on MRI; MR angiogram suggesting left T8.</p>
<p><b>Consent</b> signed by the patient at 07:20. Team pause 08:02.</p>
<p><b>Sedation</b> by anesthesia because of sleep apnea: midazolam 1 mg IV twice, fentanyl 25 µg IV three times. CPAP in the room, not needed. He held his breath for each run.</p>
<p><b>Access:</b> right common femoral artery under ultrasound, lidocaine 1% 10 mL, 5 French sheath at 08:21. <b>Contrast:</b> iodixanol 150 mL. Closure device at 10:46.</p>
<p><b>Vessels injected:</b> left T8 first, then every segmental artery from T4 to L4 on both sides, 26 of 26 seen. Frontal runs for all, lateral runs at T8 and T10.</p>
<p><b>Findings.</b></p>
<ul>
<li><b>Left T8:</b> a small meningeal branch of the segmental artery reaches the root sleeve in the T8-T9 foramen and opens straight into a single vein. The vein passes through the dura, runs up to the back of the cord, and fills the veins of the cord surface upward to T6 and downward to L1. The flow is slow; contrast still stands in these veins 18 seconds after the injection.</li>
<li><b>Left T10:</b> artery of Adamkiewicz with its hairpin turn into the anterior spinal artery. The veins of the cord do not empty in the normal time after this injection.</li>
<li><b>All other levels</b> normal. No second feeder, no nidus, no aneurysm.</li>
</ul>
<p><b>Complications:</b> none. Legs at 10:55 unchanged. Groin flat, foot pulses 2+.</p>
<p><b>Impression:</b> <b>spinal dural arteriovenous fistula, left T8,</b> draining into the veins of the cord. One feeder, one draining vein. The artery of Adamkiewicz arises two levels lower on the same side, from a separate stem.</p>
<p><b>Closing it from inside</b> is possible: the branch is thin and curved, and the glue would have to reach the first part of the vein to last. Discussed with neurosurgery at the console; see their note.</p>
<p>Flat until 12:50. Creatinine tomorrow.</p>` },

{ id: "n-nsgy", phase: 4, after: "p-evidence", veil: true, title: "Neurosurgery consultation", author: "Neurosurgery attending", time: "Day 1 · 14:00",
  body: `<p><b>Asked:</b> closure of a left T8 spinal dural arteriovenous fistula.</p>
<p>64-year-old electrician, nine months of stepwise weakness, unable to stand since Day −3 after high-dose steroids. I have read the angiogram and the MRI and examined him. Hips 2, knees 3−, ankles 1. Knee jerks brisk, ankle jerks absent, catheter in. Hypertension and sleep apnea on CPAP; fit for general anesthesia. Creatinine 0.9, INR 1.0, platelets 268. Last enoxaparin yesterday at 17:20.</p>
<p><b>Assessment.</b> This fistula explains the whole story. An artery of the dura empties into a vein of the cord. The pressure in that vein rises, the cord cannot drain, and it swells from the bottom up. The aim is to interrupt the first centimeter of the draining vein. Taking the feeding artery instead would be easier and would not last: the dura has other small arteries, and they find the same hole.</p>
<p><b>Operation or embolization.</b> We went through both with the neurointerventional team.</p>
<ul>
<li><b>Operation:</b> one vein, easy to reach through a small laminectomy at T8. In pooled series the first attempt closes about 97 of 100 fistulas. It costs a wound, general anesthesia and about a week.</li>
<li><b>Embolization:</b> no wound, possible in one session, but the first attempt closes about 72 of 100, and more of them come back. It is a good choice for someone too frail for an operation. If the artery of Adamkiewicz came from the same stem, it would be dangerous.</li>
<li>These numbers come from series of cases, not from a randomized trial.</li>
</ul>
<p><b>Recommendation:</b> operation tomorrow, first case. He has already lost too much for a second attempt.</p>
<p><b>For anesthesia:</b> mean pressure 80 or above from induction on. No succinylcholine (denervated leg muscles, risk of a dangerous rise in potassium). No dexamethasone for nausea. Sensory and motor evoked potentials. Arterial line.</p>
<p><b>Level:</b> to be marked under X-ray, counting from the sacrum and from the first rib. The old fractures of the left eighth and ninth ribs help with the count.</p>
<p><b>Consent, 16:30,</b> with Mr. and Mrs. Kowalczyk. The operation is meant to stop the damage. About half of people walk better afterward and somewhat fewer get better bladder control. Risks discussed: bleeding, infection, leak of spinal fluid, a clot in the cord’s veins with weaker legs in the first days, failure to close the fistula, wrong level, anesthesia. He said: “One go, please.”</p>` },

{ id: "n-op", phase: 4, after: "p-op", veil: true, title: "Operative note", author: "Neurosurgery attending", time: "Day 2 · 13:30",
  body: `<p><b>Diagnosis before and after:</b> spinal dural arteriovenous fistula, left T8.</p>
<p><b>Procedure:</b> laminectomy of T8 with the upper edge of T9; opening of the dura; clipping, coagulation and division of the arterialized draining vein; indocyanine green angiography; operating microscope; evoked potentials.</p>
<p><b>Anesthesia:</b> general, propofol and remifentanil. Rocuronium 50 mg once for the tube, so that motor potentials could be recorded. Cefazolin 2 g IV at 08:20. Phenylephrine as needed; mean pressure 82 to 96 throughout. Ondansetron 4 mg. No steroid.</p>
<p><b>Times:</b> in the room 07:30, incision 08:52, dura open 09:47, clip on 10:31, dura closed 11:20, skin closed 11:58.</p>
<p><b>Findings.</b> Level confirmed twice by X-ray. With the dura open, the veins on the back of the cord are thick, red and pulsating. One vein, about 2 mm wide, enters through the left T8 root sleeve and joins them. Indocyanine green at 10:12: this vein lights up with the arteries, before the normal veins.</p>
<p><b>Course.</b> Test clip on the vein for ten minutes: within one minute the veins on the cord turn from red to blue and go slack, and the potentials do not change. Permanent clip at 10:31. Vein coagulated and divided between the dura and the cord. Indocyanine green at 10:38: no early filling; the normal veins fill late, as they should. The nerve root was kept.</p>
<p><b>Evoked potentials.</b> At the start: tibial sensory responses small and late on both sides; motor responses present in both quadriceps, very small in the right tibialis anterior, absent in the left. No change at the end.</p>
<p><b>Blood loss</b> 120 mL. <b>Fluids</b> 1,400 mL crystalloid. <b>Urine</b> 450 mL. No transfusion. No complication.</p>
<p><b>In the recovery room, 13:00:</b> awake, arms normal, hips 2, knees 3−, ankles 1. Same as this morning.</p>
<p><b>Orders:</b> power and sensation every hour for 12 hours, then every two. Head of bed at 30 degrees. Mean pressure 80 or above for 72 hours. Enoxaparin not before 24 hours and only if the wound is dry. <b>Any new weakness: MRI at once, and call us.</b></p>` },

{ id: "n-d3", phase: 4, after: "p-day3", veil: "This note holds what the team thought and did when his legs failed in the chair. Decide first what you would do.", title: "Neurology progress note: weaker in the chair", author: "Neurology resident", time: "Day 3 · 18:30",
  body: `<p><b>Event.</b> At 14:12 he sat in a chair for the first time, 26 hours after the operation. After eight minutes both legs “went like lead”. BP 96/58, pulse 104 (128/72 and 84 in bed this morning). Hip flexion 1 on both sides, knee extension 2, ankles 0; this morning they were 2, 3− and 1. Arms normal. No new pain, no higher level. Wound flat and dry. He was laid flat at 14:24 and given 500 mL of lactated Ringer’s solution. At 14:45 BP was 126/72 and his legs were back to 2, 3− and 1.</p>
<p><b>Thinking.</b> Weaker legs in the first days after closure mean a hematoma, or a clot in the veins of the cord, until a scan says otherwise. One needs the operating room and the other needs full-dose heparin, so guessing is not allowed. We did not give an anticoagulant and we did not give a steroid. We asked for an MRI.</p>
<p><b>MRI thoracic spine without and with contrast, 16:30, read at 18:10.</b> No hematoma, nothing pressing on the cord. The veins behind the cord are smaller than on Day 0 and take up contrast; no clot. Cord signal unchanged from T6 to the conus.</p>
<p><b>Conclusion.</b> His blood pressure fell when he sat up, and an injured cord showed it at once. Reasons: a lesion that reaches T6, a week in bed, an operation, amlodipine, and tamsulosin.</p>
<p><b>Plan.</b></p>
<ol>
<li>Amlodipine paused. <b>Tamsulosin stopped:</b> it lowers standing pressure, and his bladder trouble was never the prostate.</li>
<li>Compression stockings and an abdominal binder before he sits up. Raise the head of the bed in steps. Pressure lying and sitting, every time.</li>
<li>Enoxaparin 40 mg SC tonight at 20:00, 32 hours after closure, then daily. Full dose only if there is a clot, or if he worsens and the MRI shows congestion.</li>
<li>Fluids are no longer a danger now that the fistula is closed.</li>
</ol>
<p><b>Also:</b> AQP4-IgG and MOG-IgG came back negative yesterday at 10:05, while he was on the operating table. WBC 11.9. Glucose 112, no insulin since Day 1.</p>
<p><b>Told him and Diane:</b> it was the blood pressure, the scan is clean, and we will go slower with the chair.</p>` },

{ id: "n-pmr", phase: 4, after: "p-closed", title: "Rehabilitation medicine consultation", author: "Physical medicine and rehabilitation attending", time: "Day 5 · 15:00",
  body: `<p><b>Asked:</b> rehabilitation plan, third day after closure of a left T8 spinal dural arteriovenous fistula.</p>
<p><b>Before:</b> independent until nine months ago. Cane for nine weeks, walker for two. Two-story house, 14 steps to the bedroom, bathroom on both floors. Wife at home and able to help.</p>
<p><b>Examination</b> (right/left): hip flexion 3−/2, knee extension 3/3, knee flexion 2/2, ankle up 2/1, great toe 1/1, ankle down 2/1. Motor score of the legs 18 of 50, from 13. Pin reduced from T10 down, saddle more than legs. Deep anal pressure felt, weak voluntary squeeze. ASIA impairment scale C, neurological level T9. Knees spastic, ankles loose. Sits 30 minutes with stockings and binder; pressure 118/70 in the chair yesterday. Skin: sacral redness gone.</p>
<p><b>Bladder.</b> Catheter removed at 06:00. He voided 120 mL at 09:40 and 410 mL stayed behind. Intermittent catheterization every 6 hours, more often if a volume passes 500 mL. His hands are good: he starts learning to do it himself tomorrow.</p>
<p><b>Bowel.</b> Bisacodyl suppository after breakfast, when the gut is most active, senna at night, polyethylene glycol daily. The aim is one planned bowel movement a day or every other day and no straining.</p>
<p><b>Skin.</b> Turns every two hours at night, pressure relief every 15 to 30 minutes in the chair, a mirror for checking the sacrum, a cushion before he leaves.</p>
<p><b>Sex.</b> He raised it himself. Medicine and devices exist; urology will see him after rehabilitation.</p>
<p><b>Outlook, as I told him.</b> The lesion is incomplete, and power has started to come back three days after closure. Walking is a fair goal. Feeling in the soles and the bladder usually come back less than power does. Most of the gain comes in the first months.</p>
<p><b>Plan:</b> inpatient rehabilitation for about four weeks, three hours of therapy a day, starting Day 9. Goals: move from bed to chair alone, 20 m with a walker and ankle braces, manage his own catheter, then the stairs.</p>` },

{ id: "n-dc", phase: 4, after: "p-waiting", veil: "This is the whole course on one page. Open it when you want to know how it ended.", title: "Discharge summary", author: "Neurosurgery and Neurology", time: "Day 9 · 11:00",
  body: `<p><b>Diagnoses.</b> 1. Spinal dural arteriovenous fistula, left T8, closed by operation on Day 2. 2. Venous congestive myelopathy, T6 to conus, with incomplete paraplegia (ASIA C, T9). 3. Neurogenic bladder and bowel. 4. Neurological worsening after corticosteroids: two epidural injections and four doses of IV methylprednisolone. 5. Orthostatic hypotension on Day 3, resolved. 6. Hypertension, sleep apnea.</p>
<p><b>Course.</b> Transferred for plasma exchange with the diagnosis of longitudinally extensive transverse myelitis. A history of nine months, brisk knees with absent ankles, urinary retention of 640 mL and dilated veins behind the cord on the first MRI led to a spinal angiogram on Day 1 and an operation on Day 2. Methylprednisolone was stopped on Day 0 without a taper. Plasma exchange and rituximab were not given. AQP4-IgG and MOG-IgG were negative here (Day 2) and at the outside reference laboratory (Day 4). Copper, methylmalonic acid, HTLV-1, ANA and ACE, back by Day 4, were normal. On Day 3 his legs were weaker for 25 minutes when he first sat up with a pressure of 96/58; MRI showed no hematoma and no clot. A limited control angiogram on Day 7 (left T7 to T10) showed no early vein.</p>
<p><b>Condition today</b> (right/left): hips 3/3−, knees 3+/3+, knee flexion 3−/2, ankles up 2/2, ankles down 2/2. Motor score 22 of 50; it was 13 on Day 0. Four steps in the parallel bars with two ankle braces and one helper. Intermittent catheter every 6 hours, 350 to 450 mL. Wound clean, staples out on Day 16. BP 134/78.</p>
<p><b>Medicines.</b> Enoxaparin 40 mg SC daily until week 8. Amlodipine 5 mg (back since Day 7). Atorvastatin 20 mg. Gabapentin 300 mg three times a day. Senna, polyethylene glycol, bisacodyl suppository. Acetaminophen as needed. <b>Stopped:</b> tamsulosin, ibuprofen, pantoprazole. <b>On hold:</b> lisinopril, until his standing pressure is safe.</p>
<p><b>Warning in the chart:</b> “Corticosteroids: neurological worsening.” No steroid by any route, epidural included, until the scan at three months has shown that the cord has settled, and then only for a clear reason. No lumbar decompression: the stenosis was not the cause.</p>
<p><b>Call us the same day for:</b> weaker legs, a higher level of numbness, new retention, fever, a leaking wound, a swollen calf.</p>
<p><b>Follow-up:</b> neurosurgery week 6; MRI of the thoracic spine and urodynamics at month 3; neurology months 3 and 6; urology after rehabilitation.</p>
<p><b>Told to others:</b> the community hospital and the pain clinic were called on Day 1 and have the images and this letter. The case is on the agenda of our quality meeting.</p>` },

{ id: "n-clinic", phase: 4, after: "p-month6", title: "Neurology clinic, month 6", author: "Neurology attending", time: "Month 6",
  body: `<p><b>Since the last visit.</b> Home since week 5. He slept downstairs until month 5, when he climbed the 14 steps with the rail and his cane. “I’m upstairs. The beagle got the couch.” No falls. Teaches wiring to apprentices two mornings a week, from a stool. No ladders.</p>
<p><b>Examination</b> (right/left): hip flexion 4/4, knee extension 5/5, knee flexion 4/4, ankle up 4/3, great toe 3/3, ankle down 4/4. Motor score of the legs 39 of 50. Knee jerks 3+, ankle jerks absent, right plantar up, left now up too. Pin patchy below the knees, saddle duller on the left. Vibration felt at the knees, not at the ankles. Walks with one cane, 10 m in 17 seconds, left toe catches when he is tired. ASIA D.</p>
<p><b>Aminoff-Logue scale:</b> gait 3 (one stick), from 5. Bladder 2 (some retention), from 3.</p>
<p><b>Bladder and bowel.</b> Voids on his own. 130 mL left at the end of the day, so he passes a catheter once at bedtime. Urodynamics at month 3: weak bladder muscle, 180 mL left. No urinary infection so far. Bowels every other day. Erections partial with tadalafil 10 mg.</p>
<p><b>MRI at month 3:</b> the veins behind the cord are gone. The bright signal reaches from T10 to the conus, 80 mm; it was 175 mm.</p>
<p><b>Still a problem:</b> the soles are “the same cardboard”. Gabapentin did not help and was tapered off in month 4. Stiff knees at night: baclofen 5 mg three times a day since week 5.</p>
<p><b>Assessment.</b> Closed fistula, incomplete recovery, and better than most: about half of people walk better after treatment, and fewer regain the bladder. The first months bring most of the gain. Some people lose ground again years later, so he stays in follow-up.</p>
<p><b>Plan.</b> MRI at month 12. Weaker legs, a new step down or more residual urine at any time: MRI within days, and an angiogram if vessels are back. Continue therapy, left ankle brace for long walks. Kidney ultrasound once a year while he uses a catheter. No epidural injections. Diane keeps the calendar.</p>` }
],

/* ================================================================== medications */
mar: [
  { phase: 1, med: "Methylprednisolone 1,000 mg IV over 1 h", given: "Day −4 18:10 · Day −3 17:45 · Day −2 18:05 · Day −1 17:30", note: "Community hospital. Dose 5 ordered for Day 0 18:00.", until: 2 },
  { phase: 2, med: "Methylprednisolone 1,000 mg IV over 1 h", given: "Day −4 18:10 · Day −3 17:45 · Day −2 18:05 · Day −1 17:30", note: "Community hospital. Four doses, 4 g in all." },
  { phase: 1, med: "Insulin lispro SC, correction scale", given: "4 units Day −1 22:55 (glucose 241) · 4 units Day 0 08:15 (218)", note: "150 to 199: 2 units; 200 to 249: 4 units; 250 to 299: 6 units. None at bedtime below 200." },
  { phase: 1, med: "Pantoprazole 40 mg IV daily", given: "Day −4 to Day 0", note: "Started with the steroid." },
  { phase: 1, med: "Lisinopril 20 mg PO daily", given: "Day 0 08:20", note: "Home medicine." },
  { phase: 1, med: "Amlodipine 5 mg PO daily", given: "Day 0 08:20", note: "Home medicine." },
  { phase: 1, med: "Atorvastatin 20 mg PO nightly", given: "Day −1 23:30", note: "Home medicine." },
  { phase: 1, med: "Gabapentin 300 mg PO three times a day", given: "Day −1 23:30 · Day 0 08:20", note: "Home medicine, from the pain clinic." },
  { phase: 1, med: "Tamsulosin 0.4 mg PO nightly", given: "Day −1 23:30", note: "Home medicine for three months, “prostate”." },
  { phase: 2, med: "Methylprednisolone 1,000 mg IV, dose 5", given: "Not given. Stopped Day 0 12:00", note: "By neurology with Hospital Medicine. Four days need no taper." },
  { phase: 2, after: "p-canal", med: "Insulin lispro SC, correction scale", given: "4 units Day 0 12:15 (236) · 2 units 17:35 (198)", note: "Goal below 180 mg/dL." },
  { phase: 2, after: "p-canal", med: "Enoxaparin 40 mg SC", given: "Day 0 17:20", note: "Preventive dose. Compression sleeves on both legs." },
  { phase: 2, after: "p-canal", med: "Gadobutrol 9 mL IV (0.1 mL/kg)", given: "Day 0 15:45", note: "For the MR angiogram." },
  { phase: 3, after: "p-talk", med: "Senna 17.2 mg PO nightly and polyethylene glycol 17 g PO daily", given: "From Day 0 21:00", note: "So that he does not strain." },
  { phase: 4, med: "Bisacodyl 10 mg rectal suppository", given: "Each morning from Day 1", note: "Part of the bowel program." },
  { phase: 4, med: "Midazolam 1 mg IV, fentanyl 25 µg IV", given: "Day 1: midazolam 08:14, 09:20 · fentanyl 08:14, 09:20, 10:05", note: "Light sedation for the angiogram, given by anesthesia." },
  { phase: 4, med: "Lidocaine 1% 10 mL SC, iodixanol 150 mL into arteries", given: "Day 1 08:18 to 10:40", note: "Spinal catheter angiogram." },
  { phase: 4, after: "p-evidence", med: "Insulin lispro SC", given: "2 units Day 1 17:35 (154)", note: "Below 180 since the morning." },
  { phase: 4, med: "Pantoprazole", given: "Stopped Day 1", note: "No reason to continue without steroids." },
  { phase: 4, after: "p-op", med: "Cefazolin 2 g IV", given: "Day 2 08:20", note: "32 minutes before the incision." },
  { phase: 4, after: "p-op", med: "Propofol and remifentanil infusions, rocuronium 50 mg IV once", given: "Day 2 07:42 to 12:10", note: "Total intravenous anesthesia so that motor potentials can be recorded. No succinylcholine." },
  { phase: 4, after: "p-op", med: "Phenylephrine IV infusion", given: "Day 2 07:55 to 12:05", note: "Mean pressure 82 to 96." },
  { phase: 4, after: "p-op", med: "Indocyanine green 25 mg IV", given: "Day 2 10:12 and 10:38", note: "Before and after the clip." },
  { phase: 4, after: "p-op", med: "Ondansetron 4 mg IV", given: "Day 2 11:40", note: "Instead of dexamethasone." },
  { phase: 4, after: "p-op", med: "Hydromorphone 0.4 mg IV", given: "Day 2 13:05 and 13:40", note: "Recovery room. CPAP on while asleep." },
  { phase: 4, after: "p-op", med: "Acetaminophen 1,000 mg PO every 8 h", given: "From Day 2 18:00", note: "By the clock, then as needed." },
  { phase: 4, after: "p-closed", med: "Oxycodone 5 mg PO as needed", given: "7 doses, Day 2 to Day 6", note: "" },
  { phase: 4, after: "p-day3", med: "Lactated Ringer’s solution 500 mL IV", given: "Day 3 14:30 to 15:30", note: "Low pressure in the chair. Allowed now that the fistula is closed." },
  { phase: 4, after: "p-day3", med: "Gadobutrol 9 mL IV", given: "Day 3 16:40", note: "MRI for new weakness." },
  { phase: 4, after: "p-day3", med: "Enoxaparin 40 mg SC daily", given: "Day 3 20:00, then every evening", note: "Preventive dose, planned until week 8. Full dose never needed." },
  { phase: 4, after: "p-day3", until: "p-closed", med: "Amlodipine 5 mg PO", given: "Paused since Day 3", note: "Lowers the pressure when he sits." },
  { phase: 4, after: "p-closed", med: "Amlodipine 5 mg PO", given: "Paused Day 3 to Day 6, back Day 7", note: "" },
  { phase: 4, after: "p-day3", med: "Tamsulosin", given: "Stopped Day 3", note: "Lowers standing pressure. The prostate was not the problem." },
  { phase: 4, med: "Lisinopril 20 mg PO", given: "Held since Day 1", note: "Contrast, and a cord that needs its pressure.", until: "p-month6" },
  { phase: 4, after: "p-month6", med: "Lisinopril 20 mg PO", given: "Held from Day 1, back in week 5", note: "" },
  { phase: 4, after: "p-month6", med: "Baclofen 5 mg PO three times a day", given: "From week 5", note: "Stiff knees at night." },
  { phase: 4, after: "p-month6", med: "Gabapentin", given: "Tapered off in month 4", note: "Did not help the soles." }
],

/* ================================================================== timeline */
timeline: [
  { phase: 2, t: "Nine months before", e: "Now on the record: legs heavy after two flights of stairs, better after five minutes." },
  { phase: 1, t: "Seven months before", e: "Lumbar MRI for heavy legs: moderate stenosis at L4-L5." },
  { phase: 2, t: "26 weeks before", e: "First epidural steroid injection. Seven days on the couch." },
  { phase: 2, t: "Four months before", e: "Slow stream, constipation, erections gone." },
  { phase: 2, t: "Nine weeks before", e: "Second epidural steroid injection. Ten days on the couch, a cane since." },
  { phase: 1, t: "Day −14", e: "Carries a 41 kg breaker panel. Legs weaker over the next two days." },
  { phase: 1, t: "Day −12", e: "Community emergency department. MRI of the whole spine read as longitudinally extensive transverse myelitis, T6 to the conus." },
  { phase: 1, t: "Day −11", e: "Lumbar puncture: 3 white cells, protein 74, no bands. AQP4 and MOG antibodies sent." },
  { phase: 1, t: "Day −10", e: "MRI brain normal." },
  { phase: 1, t: "Day −9", e: "Goes home with a walker." },
  { phase: 1, t: "Day −4", e: "Returns, no better. Methylprednisolone 1 g IV at 18:10, the first of four doses." },
  { phase: 1, t: "Day −3 · 21:00", e: "Cannot get up from the toilet. Has not stood since." },
  { phase: 1, t: "Day −1 · 22:40", e: "Arrives in Neuro step-down 3 for plasma exchange." },
  { phase: 1, t: "Day 0 · 09:40", e: "Neurology is paged." },
  { phase: 2, t: "Day 0 · 10:55", e: "Bladder catheter: 690 mL." },
  { phase: 2, t: "Day 0 · 12:00", e: "Your attending and Hospital Medicine cancel the fifth gram of methylprednisolone and put plasma exchange on hold." },
  { phase: 2, after: "p-look", t: "Day 0 · 13:30", e: "The disc from Diane’s handbag is loaded and read with neuroradiology." },
  { phase: 2, after: "p-canal", t: "Day 0 · 15:00", e: "Thin T2 of the thoracic cord and time-resolved MR angiogram, ordered by your attending if not by you." },
  { phase: 3, after: "p-q5", t: "Day 0 · 18:30", e: "Call with neurosurgery and the neurointerventional team. Plasma exchange cancelled. Angiogram booked for the morning." },
  { phase: 3, after: "p-talk", t: "Day 0 · 19:40", e: "Family meeting: the label was probably wrong, and the steroids probably did harm." },
  { phase: 4, after: ["p-dsa", "angio-spine"], t: "Day 1 · 08:05", e: "Spinal catheter angiogram: dural arteriovenous fistula at left T8. Artery of Adamkiewicz from left T10." },
  { phase: 4, after: "p-evidence", t: "Day 1 · 16:30", e: "Consent for the operation. “One go, please.”" },
  { phase: 4, after: "p-op", t: "Day 2 · 10:05", e: "AQP4-IgG and MOG-IgG negative." },
  { phase: 4, after: "p-op", t: "Day 2 · 10:31", e: "Clip on the draining vein. The veins of the cord turn from red to blue." },
  { phase: 4, after: "p-day3", t: "Day 3 · 14:20", e: "Weaker in the chair, BP 96/58. MRI: no hematoma, no clot. Back to baseline when flat." },
  { phase: 4, after: "p-day3", t: "Day 3 · 20:00", e: "Enoxaparin 40 mg daily starts." },
  { phase: 4, after: "p-closed", t: "Day 5", e: "First gain: motor score 18 of 50, from 13. Catheter out; 410 mL left after voiding." },
  { phase: 4, after: "p-waiting", t: "Day 7", e: "Limited control angiogram: no early vein." },
  { phase: 4, after: "p-waiting", t: "Day 9", e: "Leaves for inpatient rehabilitation. Motor score 22 of 50." },
  { phase: 4, after: "p-month6", t: "Week 5", e: "Home. 20 m with a walker and two ankle braces. Motor score 30 of 50." },
  { phase: 4, after: "p-month6", t: "Month 3", e: "MRI: veins gone, bright signal 80 mm long instead of 175 mm." },
  { phase: 4, after: "p-month6", t: "Month 5", e: "Climbs the 14 steps. Sleeps upstairs." },
  { phase: 4, after: "p-month6", t: "Month 6", e: "One cane, motor score 39 of 50, catheter once a day." }
]

});
