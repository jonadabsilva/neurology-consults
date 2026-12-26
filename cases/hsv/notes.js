/* Case hsv: notes, medication record, timeline. Values from dossiers/hsv.facts.md. No citations here: chart notes do not cite.
   Phases 1 to 4 never name the virus, phases 1 to 7 never the later antibody. Phases: see case.js. `after` = the step of the path a row waits for (in free play "Time passes"), `until` = where it ends. */
CASEPACK({ id: "hsv",

notes: [
  /* ------------------------------------------------------------ phase 1 */
  {
    id: "n-pcp", phase: 1, title: "Primary care phone note", author: "Primary care nurse line", time: "Day −4 · 11:20",
    body: `<p><b>Caller:</b> husband, David Cheng. <b>Reason:</b> fever and headache.</p>
<p>59-year-old woman with hypothyroidism on levothyroxine. Headache across the forehead since yesterday afternoon. 38.6 °C last evening, by mouth. No vomiting, no rash, neck moves freely as far as he can tell. Drinking tea. She works in a school; several children have colds and a stomach bug.</p>
<p><b>Advice:</b> acetaminophen 1,000 mg every 6 hours as needed, fluids, rest. Call back or go to the emergency department for a stiff neck, a rash, confusion, vomiting that does not stop, or a fever past three days.</p>
<p><b>Disposition:</b> home care. Husband repeated the advice back. Message sent to the physician.</p>`
  },
  {
    id: "n-triage", phase: 1, title: "ED triage note", author: "Triage RN", time: "Day −2 · 17:52",
    body: `<p><b>Chief complaint:</b> “She's got a fever and she's not making sense.” (husband)</p>
<p>59F, walked in with her husband at 17:40. Fever since Thursday, up to 39.1 °C at home. Husband says that since yesterday morning she “calls things by the wrong names” and asks the same question over and over. Patient pleasant, talks a lot, hard to follow. Points to her forehead for pain.</p>
<p>T 38.9 °C, HR 104, BP 138/80, RR 18, SpO₂ 98% on room air. GCS 14 (E4 V4 M6). Walks without help, moves all limbs. No rash seen. Acetaminophen 1,000 mg at noon. No allergies. Levothyroxine 88 mcg daily.</p>
<p><b>ESI 2.</b> Sepsis screen positive on temperature and heart rate: ED physician told; blood cultures, lactate and urine requested.</p>`
  },
  {
    id: "n-ed", phase: 1, title: "ED provider note", author: "Emergency Medicine attending", time: "Day −2 · 21:05",
    body: `<p><b>HPI:</b> 59-year-old woman with hypothyroidism, brought by her husband for three days of fever and a day and a half of confusion. Headache at the start. Husband says she “uses the wrong words” and repeats questions. No cough, vomiting, diarrhea or rash. History from the patient limited by confusion. Mother has dementia.</p>
<p><b>Medicines:</b> levothyroxine 88 mcg daily; acetaminophen since Thursday. <b>Allergies:</b> none.</p>
<p><b>Exam:</b> T 38.9 °C, HR 104, BP 138/80, RR 18, SpO₂ 98% on room air. Pleasant. Confused, rambling speech, unable to give a history. Neck supple. Heart regular, lungs clear. Abdomen soft, no flank tenderness. Cranial nerves grossly intact. Moves all extremities, follows simple commands. No rash.</p>
<p><b>Results:</b> WBC 9.6, hemoglobin 13.2, platelets 224. Sodium 132, potassium 3.9, BUN 15, creatinine 0.7, glucose 114. Lactate 1.3. Liver tests normal. Urinalysis: leukocyte esterase small, nitrite negative, 14 white cells and 9 squamous cells per high-power field, a few bacteria; culture sent. Blood cultures ×2 sent. Influenza, SARS-CoV-2 and RSV negative. ECG: sinus tachycardia 104, QTc 428 ms. CT head without contrast, read by overnight radiology: no acute intracranial abnormality, normal for age.</p>
<p><b>Medical decision making:</b> febrile woman with acute confusion and white cells in the urine: urinary tract infection with delirium most likely. Meningitis considered: neck supple, no photophobia on exam, no petechiae, looks well; lumbar puncture not done. Stroke considered: no weakness, CT normal. No sign of pneumonia.</p>
<p><b>Plan:</b> 1 L saline. Ceftriaxone 1 g IV. Admit to Hospital Medicine for urinary infection with delirium.</p>`
  },
  {
    id: "n-hm", phase: 1, title: "Hospital Medicine progress note, hospital day 3", author: "Hospital Medicine attending", time: "Day 0 · 10:40",
    body: `<p><b>Interval:</b> calm overnight, slept. 38.3 °C this morning, down after acetaminophen. CAM positive on every shift. Ate half of breakfast. Daughter at the bedside, worried about her mother's speech, asks for a neurologist.</p>
<p><b>Exam:</b> alert, confused, cooperative. Speech rambling. Knows her name; date and place wrong. Cranial nerves II to XII intact. Moves all four. Follows commands. Lungs clear, abdomen soft. No rash.</p>
<p><b>Data:</b> this morning WBC 9.7, sodium 131, creatinine 0.7. TSH and B12 added to this morning's blood. Urine culture pending. Blood cultures negative at 36 hours. CT head on admission normal.</p>
<p><b>Assessment:</b> 59-year-old woman with a febrile urinary tract infection and delirium, slower to clear than expected on appropriate antibiotics. With her mother's history, the infection may have unmasked an early neurocognitive disorder.</p>
<p><b>Plan:</b></p>
<ul><li><b>Urinary tract infection:</b> ceftriaxone 1 g daily, day 3 of 7. Follow the culture.</li>
<li><b>Delirium:</b> reorient, lights on by day, quiet at night, glasses and hearing checked, avoid sedatives. Haloperidol 0.5 mg IV as needed for agitation; none needed so far.</li>
<li><b>Possible early dementia:</b> neurology consult, not urgent. TSH and B12 sent. Consider an MRI as an outpatient.</li>
<li><b>Hypothyroidism:</b> levothyroxine 88 mcg daily.</li>
<li><b>VTE prevention:</b> enoxaparin 40 mg daily.</li>
<li><b>Disposition:</b> home with home health when clearer, or short-term rehabilitation if not. Social work to call the daughter.</li></ul>
<p><i>Note started 08:50, signed 10:40.</i></p>`
  },

  /* ------------------------------------------------------------ phase 3 */
  {
    id: "n-lp", after: ["p-csf", "lp"], phase: 3, title: "Procedure note: lumbar puncture", author: "Neurology resident, attending present", time: "Day 0 · 16:40",
    body: `<p><b>Indication:</b> fever with new aphasia, memory loss and focal signs. CT head (15:20) reviewed first: no mass effect, no shift, basal cisterns open.</p>
<p><b>Consent:</b> risks (headache, bleeding, infection, nerve pain) and benefits explained to Ms. Cheng through a professional interpreter; because of her aphasia she cannot weigh them. Informed consent from her husband, David Cheng, in person. She agreed by nodding and held out her arm for the drape.</p>
<p><b>Bleeding risk:</b> platelets 218, INR 1.0, last enoxaparin (40 mg) 19 hours earlier.</p>
<p><b>Procedure:</b> time-out done. Left side down, knees up. Chlorhexidine, sterile drapes, mask. Lidocaine 1%, 4 mL. L3–L4 interspace, 22-gauge atraumatic needle, first pass. Legs straightened and relaxed: <b>opening pressure 23 cm H₂O</b>, moving with breathing. Clear, colorless fluid. Stylet back in before the needle came out.</p>
<p><b>Samples:</b> 14 mL in four tubes: 1, cells; 2, protein, glucose, lactate; 3, Gram stain, bacterial culture, multiplex PCR panel, cryptococcal antigen, VDRL, TB smear and culture; 4, cells again, cytology. <b>A fifth tube, 1.5 mL, frozen</b> and sent out for a single-target viral PCR and neuronal antibodies (with serum). Blood glucose for the ratio: 108 mg/dL at 14:35.</p>
<p><b>Complications:</b> none. Acyclovir had started 78 minutes before the tap; that does not spoil a PCR this early. Lay flat for as long as she liked; flat bed rest does not prevent the headache. Told her daughter what a post-tap headache feels like: worse upright, better lying down.</p>`
  },
  {
    id: "n-neuro", after: ["p-csf", "lp"], veil: "The team's own examination, reasoning and plan of the afternoon. It quotes every test the team sent. If you have not ordered one of them, order it: you will find the same number. Write down first where the illness sits, what it is, and what cannot wait.", phase: 3, title: "Neurology consult", author: "Neurology resident and attending", time: "Day 0 · 17:35",
    body: `<p><b>Reason:</b> “Dementia work-up? Not urgent.” Seen 25 minutes after the page.</p>
<p><b>Sources:</b> husband and daughter, nurse, ED and floor records, pharmacy, school office. Ms. Cheng in English and, through a professional interpreter by video, in Cantonese; she cannot give a reliable history (see language).</p>
<p><b>History:</b> well until Thursday (Day −5): frontal headache, then fever, 38.6 °C. Friday: three times in the afternoon, about half a minute each, a smell of burning plastic, once with a feeling of having been there before. Saturday: calls the kettle “the school thing”, puts milk in the oven, asks what day it is about ten times; at 18:30 she does not answer for about 30 seconds, lips moving. Sunday: worse, drops a cup from the right hand, brought in. Three doses of ceftriaxone 1 g for presumed urinary infection: no change. No convulsion, travel, ticks or immune suppression. Two weeks ago she ran the school book fair and its accounts.</p>
<p><b>Background:</b> Hashimoto hypothyroidism, levothyroxine 88 mcg, none missed. No new drugs (pharmacy confirms). Mother has dementia. No allergies.</p>
<p><b>Examination:</b> 38.8 °C, 128/74 and pulse 96 lying, 118/70 and 110 sitting; dry. GCS 14, the verbal point lost to her words. Alert and steady for 30 minutes. <b>Attention:</b> months backward all twelve, 52 s; tapping test in Cantonese 8 of 8. <b>Language:</b> fluent, wrong and invented words; names 2 of 8; repeats no sentence; three-step commands 0 of 3; reads aloud without understanding. The same in Cantonese. <b>Memory:</b> 0 of 3 words at two minutes; does not recognize the examiner after a two-minute absence. <b>Cranial nerves:</b> the right nostril recognizes coffee, soap and orange, the left one none of them; upper right quadrant lost in both eyes; discs sharp, veins pulsating; the rest normal. <b>Motor:</b> right pronator drift; power full; right plantar unclear. Neck supple. No rash. Gait steady; cannot find her room again.</p>
<p><b>Tests:</b> sodium 130, creatinine 0.7, WBC 9.8, CRP 24; liver tests, TSH and B12 normal. Urine culture: mixed flora, probable contamination. CT head 15:20: ill-defined low density in the left medial temporal lobe and anterior insula, already faintly there on Sunday. Spinal fluid: pressure 23 cm H₂O; 118 white cells, 90% lymphocytes; red cells 240, then 226 in the last tube; protein 96; glucose 61 against 108 in blood; lactate 2.6; Gram stain negative. PCR panel and cultures pending.</p>
<p><b>Assessment:</b> this is not delirium. Delirium is a failure of attention; hers holds while her language and her memory fail, the same way in both languages. <b>Localization:</b> fluent aphasia with poor comprehension and repetition is the left temporal lobe. New memories that do not stick are its inner side. The lost upper right field is the visual pathway looping through the same lobe. The burnt plastic, the déjà vu and the left nostril that recognizes no smell are its front and inner part. The drift is the tissue next door. One lobe explains all of it, and the CT agrees. <b>Tempo:</b> five days, fever, focal seizures, lymphocytes in the spinal fluid: an infection of the brain until proven otherwise.</p>
<p><b>Differential:</b> (1) Viral encephalitis: fits the fever, the lobe, the seizures and the fluid, and it is the one that worsens by the day and has a drug. (2) Bacterial meningitis, partly treated, or Listeria: less likely with 90% lymphocytes, a normal glucose ratio and lactate 2.6, but two days of ceftriaxone can make the fluid look better than it is. (3) Autoimmune encephalitis: the right lobe, but usually weeks, and rarely with 39 °C. (4) Left middle cerebral artery branch stroke: would be sudden, without fever. (5) Abscess or tumor: MRI with contrast. (6) Tuberculosis or fungus: low risk, normal glucose; sent. (7) Seizures nobody can see: EEG. Unlikely: the urine (contaminated, no symptoms), a sodium of 130 (does not cause aphasia or a field loss), dementia (two weeks ago she balanced the book fair).</p>
<p><b>Recommendations:</b></p>
<ul><li><b>Acyclovir 10 mg/kg IV every 8 h: 570 mg</b> on her actual 57 kg, each dose over one hour. Running since 14:52, before the CT and the tap. Do not stop it for a negative test without calling us.</li>
<li><b>Fluids</b> 500 mL, then 100 mL/h; creatinine and sodium every morning. She is dry, and acyclovir can form crystals in dry kidneys.</li>
<li>Until cultures are back: ceftriaxone 2 g every 12 h, vancomycin 1 g every 12 h, ampicillin 2 g every 4 h. No dexamethasone.</li>
<li>Levetiracetam 1,500 mg IV, then 500 mg every 12 h. Stop the as-needed haloperidol.</li>
<li>MRI brain without and with contrast, and continuous EEG, tonight. Neuro step-down, checks every 2 hours.</li>
<li>An extra tube of fluid went out for a single-target viral PCR. If it is negative and she is no better, a second tap at about 48 hours.</li>
<li>No dementia tests and no donepezil now.</li></ul>
<p><b>Family:</b> told David and Emily that we think this is an infection of the part of the brain that handles words and new memories; that we are treating before we are certain, because waiting carries more risk than the drug; that the drug can hurt the kidneys and we will watch them; and that we do not know yet how much will come back. David asked whether he should have come on Saturday. The signs were easy to mistake for something else, and he brought her in.</p>`
  },

  /* ------------------------------------------------------------ phase 4 */
  {
    id: "n-night", after: "p-talk", veil: "What the night team made of the panel and the MRI, with the plan until morning. Look at both yourself first.", phase: 4, title: "Neurology night note", author: "Neurology night resident", time: "Day 0 · 22:40",
    body: `<p><b>19:30, call from the lab:</b> multiplex PCR panel on the spinal fluid negative for every one of its 14 targets, bacteria, viruses and yeast.</p>
<p><b>Does it change the plan? No.</b> The panel misses some of the infections we worry about most. "Too early" is not the reason either: the first seizure was four days before the tap. Everything else in the fluid is abnormal: 118 cells, almost all lymphocytes, protein 96, red cells that did not clear from the first tube to the last. The rule for stopping acyclovir asks for three things: a negative PCR on a test that can find the virus we are treating, a normal cell count, and no temporal lobe change on MRI. A panel does not count as the first, and she fails the other two.</p>
<p><b>MRI 21:00, preliminary read 22:10:</b> FLAIR and patchy diffusion changes with swelling in the left medial and anterior temporal lobe, the insula, the orbitofrontal cortex and the cingulate; faint change in the right medial temporal lobe. Basal ganglia and thalami spared. Two small microbleeds in the left temporal lobe. No mass, no abscess, no stroke in a single vessel's territory.</p>
<p><b>Examination 22:30:</b> 38.2 °C. Alert. Names 1 of 3 objects. Right palm still turns in. Pupils equal.</p>
<p><b>Plan:</b> acyclovir at 22:50, on time and over one hour. Fluids at 100 mL/h. Antibiotics unchanged until the cultures are back. Continuous EEG running since 22:30. The single-target PCR should be back in one to two days. Second tap on Thursday at about 16:00 if it is negative or still missing and she is no better.</p>
<p>Emily is staying the night. She asked whether a negative test means it is not an infection. Told her that this test can miss it, and that a better one is on its way.</p>`
  },
  {
    id: "n-night2", after: "p-eeg", veil: "What the EEG showed in the night, and what the night team did about it. Look at the trace first.", phase: 4, title: "Neurology night note, addendum", author: "Neurology night resident", time: "Day 1 · 04:25",
    body: `<p>The EEG technologist called twice. Left temporal periodic discharges, about one per second, through the night, and two seizures, 52 seconds at 01:12 and 74 seconds at 03:46, both from the left temporal lobe. Nothing to see at the bedside either time.</p>
<p>Levetiracetam 1,000 mg IV at 04:12, then 1,000 mg every 12 hours (creatinine clearance 78 mL/min). The discharges themselves are not treated. Acyclovir ran at 22:50, on time. Next dose at 06:50.</p>`
  },
  {
    id: "n-id", after: "p-drug", veil: "The advice of Infectious Diseases, with the tests that the team has sent. Decide first how long you would treat without a name, and what would make you stop.", phase: 4, title: "Infectious Diseases consult", author: "Infectious Diseases attending", time: "Day 1 · 10:20",
    body: `<p><b>Question:</b> encephalitis with a negative PCR panel: what else to look for, and how long to treat blind.</p>
<p><b>Summary:</b> 59-year-old school librarian. Five days of headache and fever, then wrong words, lost new memories and focal seizures. 118 lymphocytes in the spinal fluid, glucose ratio 0.56, lactate 2.6. MRI in the left temporal lobe, insula and frontal undersurface, faint on the right. On acyclovir since 14:52 yesterday, about 20 hours.</p>
<p><b>Impression:</b> infectious encephalitis until proven otherwise. The pattern on the MRI and in the fluid is typical enough that one negative panel should not change our minds. The panel is fast and good for many organisms, less good for some viruses. Bacterial meningitis is unlikely on this fluid, but she came to the tap after two days of ceftriaxone, which can make bacterial fluid look viral.</p>
<p><b>Tests back:</b> HIV-1/2 antigen and antibody negative; treponemal antibody negative; cryptococcal antigen negative in serum and spinal fluid; cultures, no growth so far. TB: low risk (staff screening negative three years ago); smear negative, culture running.</p>
<p><b>Recommendations:</b></p>
<ul><li>Continue acyclovir 570 mg every 8 h. Do not stop it on the panel result.</li>
<li>The single-target PCR on the frozen tube is the test that counts; it went out yesterday at 17:20. If it is negative or not back by tomorrow afternoon and she is no better, repeat the tap at 48 hours with the same test.</li>
<li>Stop vancomycin, ampicillin and ceftriaxone when the cultures are negative at 48 hours. Vancomycin adds to the load on the kidneys, so sooner is better.</li>
<li>Keep the fluids running for as long as she is on acyclovir. Creatinine every morning.</li>
<li>No mosquito- or tick-borne panel: January, no exposure. No serum antibody tests for common viruses: they cannot tell an old infection from a new one.</li>
<li>No steroids for now.</li></ul>`
  },

  /* ------------------------------------------------------------ phase 5 */
  {
    id: "n-day2", after: "p-dx", phase: 5, title: "Neurology progress note, Day 2", author: "Neurology inpatient team", time: "Day 2 · 16:45",
    body: `<p><b>10:40, the send-out PCR on the fluid from Day 0: HSV-1 DNA detected, 9,800 copies/mL. HSV-2 not detected.</b> This is herpes simplex encephalitis. The second tap planned for this afternoon is canceled.</p>
<p><b>Subjective:</b> slept four hours. Says “the letters man” is here when David comes in. Eating soft food since the swallow screen yesterday.</p>
<p><b>Objective:</b> highest temperature today 37.8 °C. Alert, GCS 14. Language as before: 2 of 8 objects, sentences not repeated. Recall 0 of 3. Right pronation smaller. EEG off at 09:00: periodic discharges until the end, no seizures since levetiracetam went up. Sodium 133, creatinine 0.8. Vancomycin trough 13.8. Blood and spinal fluid cultures: no growth at 48 hours.</p>
<p><b>Assessment:</b> HSV-1 encephalitis, left temporal lobe with insular and frontal spread. The multiplex panel missed it; the single-target test found it in fluid drawn on the same day. The delay that mattered was the two days before the right question was asked.</p>
<p><b>Plan:</b></p>
<ul><li><b>Acyclovir</b> 570 mg every 8 h, at least 14 days from Day 0 and 21 if she is slow to improve or the course is interrupted. No oral valacyclovir afterwards.</li>
<li><b>Antibiotics:</b> ceftriaxone, ampicillin and vancomycin stopped at 16:30.</li>
<li><b>Seizures:</b> levetiracetam 1,000 mg every 12 h.</li>
<li><b>Fluids:</b> eating and drinking, so maintenance fluid off this evening. Creatinine daily.</li>
<li>No dexamethasone. Heparin 5,000 units SC every 8 h continues.</li>
<li>Speech therapist tomorrow, in both languages, with a professional interpreter.</li></ul>
<p><b>Family:</b> told David and Emily that the cause is the herpes simplex virus, the one behind cold sores. Most people carry it for years and nothing like this ever happens. She did not catch it from anyone at school. Emily asked if that makes it curable. The virus, yes. What it has already damaged heals slowly, and not all of it.</p>`
  },
  {
    id: "n-neph", after: "p-kidney", veil: "The nephrologist's reading of the kidneys and the new doses. Decide first what you do with the next dose, and why this happened.", phase: 6, title: "Nephrology consult", author: "Nephrology attending", time: "Day 4 · 10:30",
    body: `<p><b>Question:</b> creatinine 0.8 to 1.9 mg/dL in two days, on IV acyclovir.</p>
<p><b>Course:</b> creatinine 0.8 on Day 2, 1.2 yesterday morning, 1.9 at 06:10 today. The 06:50 acyclovir dose was already running when the result came. Maintenance fluid stopped on Day 2 at 18:00 when she started to eat. Since then 650 mL by mouth on Day 3 and 900 mL of urine. Her daughter says the water jug has not moved since Thursday: she does not ask, and with her aphasia she cannot. Two days of vancomycin, stopped Day 2, trough 13.8. No contrast except gadolinium for the MRI. Blood pressure 116/70; tongue dry; no swelling.</p>
<p><b>Urine this morning:</b> specific gravity 1.012, trace protein, 12 white cells per field. Under polarized light: many thin, needle-shaped crystals that shine, some of them inside white cells. No red-cell casts. <b>Renal ultrasound:</b> normal size, no blockage.</p>
<p><b>Impression:</b> acute kidney injury, KDIGO stage 2, from acyclovir crystals in a dehydrated patient; vancomycin may have helped it along. Creatinine clearance by the formula is 29 mL/min; while creatinine is still climbing, the true value is lower.</p>
<p><b>Recommendations:</b></p>
<ul><li>Do not stop acyclovir. The brain is still infected, and the alternatives are harder on the kidneys.</li>
<li>Keep the dose, stretch the interval: 570 mg every 12 h from 18:50 tonight. Each dose over at least one hour, never pushed.</li>
<li>Saline 1 L now, then 125 mL/h. Keep the urine flowing and write down every void.</li>
<li>Levetiracetam 500 mg every 12 h while the clearance is under 30.</li>
<li>Creatinine every morning, and someone reads it before the morning dose. Back to every 8 h once the clearance is above 50.</li>
<li>A glass of water every hour, offered. She will not ask.</li>
<li>If she becomes confused, sees things or jerks, think of acyclovir building up in the brain, and check a level if you can.</li></ul>
<p>No reason for dialysis. Creatinine should turn within two to three days.</p>`
  },
  {
    id: "n-family", after: "p-swell", phase: 6, title: "Family meeting", author: "Neurology attending", time: "Day 5 · 14:00",
    body: `<p><b>Present:</b> Ms. Cheng for the first ten minutes; David Cheng, husband; Emily Cheng, daughter; neurology attending and resident; speech therapist; nephrology fellow; social worker; bedside nurse; professional Cantonese interpreter. 40 minutes.</p>
<p><b>What we said, in plain words.</b> A virus called herpes simplex infected the left side of the brain, the part that finds words and stores new memories. We found it, and we have treated it since the afternoon we met her. The kidneys were hurt by the medicine because she was not drinking enough and we did not notice in time; the fluids are back, and we expect them to recover. The words are already a little better: three of eight objects on Friday, two on the first day. Memory is what we worry about most. She may keep having trouble learning new things. How much, nobody can say this early; the first months show the most change.</p>
<p><b>Questions.</b> David: “Does she know who I am?” Yes. Everything from before is still there. Emily: “Is this the start of what Grandma has?” No. That is a slow disease of its own; this is an infection, and it has a beginning. David: “Did I wait too long?” No. He called on Friday and came on Sunday. Nobody recognized what it was until Tuesday. That part is ours, and we have reviewed it with the emergency and medicine teams.</p>
<p><b>Second illness.</b> About a month after this infection, some people get a second one, in which the immune system attacks the brain. It looks different from the first: sleepless nights, agitation, suspicion, strange beliefs, fewer words, sometimes seizures. It can be treated, better when it is caught early. If any of that happens, come the same day and say that she had herpes encephalitis. Written on a card for David's shirt pocket.</p>
<p><b>Decisions.</b> Ms. Cheng can choose between two things she can see or point to; she cannot weigh a treatment decision. David decides for her, with her in the room. Full treatment. Acyclovir for 21 days in all. A PICC line when she is ready for rehabilitation. No driving until neurology says so. Emily will write to the school about sick leave.</p>
<p>At the end Ms. Cheng took the resident's hand and said, clearly, “Thank you for the library.”</p>`
  },
  {
    id: "n-dc", after: "p-trials", phase: 6, title: "Discharge summary, to inpatient rehabilitation", author: "Neurology inpatient team", time: "Day 13 · 11:00",
    body: `<p><b>Admitted</b> Day −2 to Hospital Medicine; to neurology Day 0. <b>Transferred</b> to inpatient rehabilitation Day 13.</p>
<p><b>Diagnoses:</b> herpes simplex virus type 1 encephalitis, left temporal lobe, insula and frontal undersurface; focal seizures; acute kidney injury from acyclovir, recovering; hyponatremia, resolved; hypothyroidism.</p>
<p><b>Course.</b> Two days of fever and headache, then fluent aphasia, amnesia and focal seizures, first taken for a urinary infection with delirium. Acyclovir from Day 0, 14:52. Lumbar puncture the same afternoon: 118 white cells, 90% lymphocytes, protein 96, glucose ratio 0.56. Multiplex PCR negative; single-target PCR on the same fluid HSV-1 positive (Day 2). MRI and EEG typical; two electrographic seizures on Day 1, none since. Antibiotics stopped Day 2, cultures final without growth. Antibodies against nerve cells in the blood and fluid of Day 0: none. Keep this as a baseline. Creatinine rose to 2.0 on Day 5 after fluids were stopped, back to 0.9 today. Day 7: drowsy for half a day, more swelling on CT with a 2 mm shift, neuro ICU until Day 9 without needing treatment for pressure.</p>
<p><b>Today:</b> 36.8 °C, alert, GCS 14. Names 5 of 8, repeats 1 of 3 sentences, 1 of 3 three-step commands, recalls 0 of 3. Upper right field still lost. No drift. Walks alone but gets lost on the ward.</p>
<p><b>Medicines:</b></p>
<ul><li><b>Acyclovir 570 mg IV every 8 h</b>, over one hour, by PICC (left arm, placed Day 10). <b>Last dose Day 21, 06:50.</b> Then stop, and take the PICC out. No oral valacyclovir.</li>
<li><b>Levetiracetam 750 mg by mouth twice a day.</b> Do not stop without neurology.</li>
<li>Levothyroxine 88 mcg daily. Heparin 5,000 units SC every 8 h until she walks all day.</li>
<li>Water offered every hour while she is on acyclovir; saline by PICC on any day she drinks little or the creatinine rises.</li></ul>
<p><b>Rehabilitation, please:</b> creatinine and sodium Monday and Thursday until Day 21, read before the next dose. Speech therapy in both languages with a professional interpreter. Memory aids from the first day: notebook, clock, labels on doors. Someone with her when she leaves the ward.</p>
<p><b>Call neurology the same day for</b> a seizure, fever, new drowsiness, or, in the coming weeks, sleepless nights, agitation, suspicion or fewer words. That can be an immune illness after herpes encephalitis, and it is treatable.</p>
<p><b>Not allowed:</b> driving, cooking alone, managing her own pills. <b>Follow-up:</b> neurology two weeks after discharge home and at two months; neuropsychology at three to six months. Family has the emergency card.</p>`
  },
  {
    id: "n-readmit", after: "p-week5", veil: "The examination, the tests and the plan of week 5. Write down first what you would do tonight, and what tomorrow.", phase: 7, title: "Neurology admission note, week 5", author: "Neurology resident and attending", time: "Day 35 · 19:00",
    body: `<p><b>Reason:</b> new agitation and psychosis five weeks after herpes simplex encephalitis.</p>
<p><b>History (David, Emily).</b> Home from rehabilitation a week ago, doing well: 6 of 8 objects, walks with David every day. Sunday she stopped sleeping, and has not slept since. Monday she was up all night turning over the books; told Emily on the phone that the man in the kitchen “is wearing David”. Speaks less, and what she says does not hang together. Will not eat because “it's from the school”. No fever, no convulsion. Levetiracetam taken every day. David took the card out of his shirt pocket and brought her in.</p>
<p><b>ED, 11:20 to 17:00.</b> First idea: a side effect of levetiracetam, or a first psychosis. Psychiatry at 13:40: “New psychosis five weeks after encephalitis is neurological until proven otherwise. Do not admit to psychiatry before the brain has been looked at.” Agreed.</p>
<p><b>Examination:</b> 37.2 °C, HR 112, BP 148/92. Awake, paces, looks behind the curtain. Months backward stop at October: <b>attention fails now; at the first examination it held.</b> Speech sparse, disorganized; names 4 of 8. No abnormal movements of the face or limbs, no rigidity. Neck supple. Field as before. No drift.</p>
<p><b>Tests.</b> Sodium 138, creatinine 0.8, WBC 8.1, urine clean. MRI: the old left temporal change is shrinking into a scar; new patchy enhancement in the left temporal and insular cortex; no new diffusion change. EEG: slow on both sides, slower on the left; no seizures. Spinal fluid 17:40: pressure 17 cm H₂O, 34 white cells (97% lymphocytes), 3 red cells, protein 61, glucose 63 against 99 in blood. HSV PCR and neuronal antibodies sent, serum and spinal fluid.</p>
<p><b>Assessment:</b> either the virus is back or the immune system has followed it. For the immune illness: the timing, no fever, sleeplessness, psychosis, new enhancement, hardly any red cells. Only the PCR can rule out the virus, so we cover both.</p>
<p><b>Plan:</b></p>
<ul><li><b>Tonight, against the virus:</b> acyclovir 570 mg IV every 8 h with fluids, until the PCR is back. Creatinine daily, read before the next dose.</li>
<li><b>Tonight, blood before any immunoglobulin:</b> antibodies against nerve cell surfaces (with the spinal fluid), hepatitis B and C, HIV, TB blood test. After the first bottle the blood also carries the antibodies of the donors, and rituximab needs a clean hepatitis B result.</li>
<li><b>From tomorrow, against the immune illness:</b> methylprednisolone 1,000 mg IV daily for five days, and IVIG 25 g IV daily for five days (0.4 g/kg a day). We do not wait for the antibody: it takes days, and early treatment goes with a better recovery. Plasma exchange would take the place of IVIG. It cannot follow it, because it washes it out.</li>
<li><b>If that is not enough:</b> rituximab 1,000 mg twice, two weeks apart. Decide within two to four weeks. Cyclophosphamide is the reserve.</li>
<li><b>Sleep and safety:</b> quetiapine 25 mg at night. No haloperidol. A sitter. The same nurse where possible, David or Emily overnight, the interpreter for every examination.</li>
<li>Levetiracetam 750 mg twice a day unchanged: her seizures were real. Look at it again once she is calm.</li>
<li>Heparin 5,000 units SC every 8 h from tomorrow: IVIG makes clots more likely. Glucose before each dose of steroid.</li></ul>`
  },
  {
    id: "n-ward5", phase: 8, title: "Neurology ward notes, Day 37 to Day 48", author: "Neurology inpatient team", time: "Day 48 · 11:00",
    body: `<p><b>Day 37 · 10:15:</b> HSV-1 and HSV-2 PCR not detected. Acyclovir stopped. Methylprednisolone and IVIG since yesterday.</p>
<p><b>Day 39 · 14:20:</b> <b>NMDA receptor IgG positive in spinal fluid and serum.</b> LGI1, CASPR2, AMPA and GABA-B antibodies negative. Autoimmune encephalitis after herpes simplex encephalitis.</p>
<p><b>Day 45 · 16:30:</b> sleeping five hours a night, eating, calls David David. Still slow, and still suspicious in the evenings: better, and not well. Rituximab 1,000 mg today, second dose on Day 59. Hepatitis B negative.</p>
<p><b>Day 48 · 11:00:</b> home with David. Names 7 of 8. Months backward: all twelve again, slowly. Quetiapine 25 mg at night for two more weeks. Clinic in two weeks. The emergency card stays in the shirt pocket.</p>`
  },
  {
    id: "n-clinic", after: "p-clinic", phase: 8, title: "Neurology clinic, month 6", author: "Neurology attending", time: "Month 6",
    body: `<p><b>Interval:</b> second rituximab on Day 59. Sleeps well. No psychosis since week 7. No seizures since Day 1. No fever, no infections.</p>
<p><b>Words:</b> talks almost as she used to. Reaches for a name now and then and finds it. <b>New memories:</b> do not stick. She does not learn the names of new children. She reads the same newspaper twice and is glad of it both times. A notebook in her bag, alarms on her phone for pills, lunch and the bus.</p>
<p><b>Work:</b> at the library two mornings a week, with a colleague: shelving, and reading aloud to the kindergarten, because reading aloud never left her. Not at the desk: she cannot keep track of who borrowed what. The school wrote her a new job.</p>
<p><b>At home:</b> David does the pills and the stove. “She makes lists about the lists.” Emily: “She forgot my birthday. But I was Emily the whole day.”</p>
<p><b>Examination:</b> 36.6 °C, 116/70. Names 8 of 8, repeats 3 of 3 sentences, three-step commands 3 of 3. Recalls 0 of 3 words at five minutes, recognizes 2 of 3. Months backward 34 seconds. Recognizes coffee with either nostril. A small loss in the upper right field of both eyes, smaller than in the hospital. No drift. Walks normally, finds her way back to the waiting room.</p>
<p><b>Tests:</b> neuropsychology, month 5: learning and recall of new verbal information far below what is expected; visual memory low average; language, attention and speed average. MRI: scar and volume loss in the left anterior temporal lobe, insula and orbitofrontal cortex; small left hippocampus; no enhancement. EEG: mild slowing on the left, no epileptiform discharges. Creatinine 0.8.</p>
<p><b>Assessment:</b> amnestic syndrome after HSV-1 encephalitis; autoimmune relapse with NMDA receptor antibodies in remission. Modified Rankin score 2. She is one of many: most people do not get everything back.</p>
<p><b>Plan:</b></p>
<ul><li>Levetiracetam 750 mg twice a day; decide about stopping at the one-year visit.</li>
<li>No further rituximab unless she relapses. Vaccines up to date except live ones; hepatitis B check before any further dose.</li>
<li><b>No driving:</b> field loss and memory. Reported to the state as the law here requires.</li>
<li>Occupational therapy for memory aids: one notebook, not three. Medicines in a box with an alarm.</li>
<li>Asked David how he is. He is tired. Carer support group, and Emily takes one weekend a month.</li>
<li>Same rule as before: sleepless, suspicious, fewer words, a seizure or a fever, come the same day.</li>
<li>Back at month 12.</li></ul>
<p>At the door Ms. Cheng opened her notebook and showed us a page from January in David's handwriting: what happened, day by day. “I don't remember it. I have it written down.”</p>`
  }
],

mar: [
  /* phase 1: what the floor was giving */
  { phase: 1, med: "Acetaminophen 1,000 mg PO", given: "Day −2 18:05", note: "ED, by triage protocol, 38.9 °C." },
  { phase: 1, med: "Sodium chloride 0.9% 1 L IV", given: "Day −2 18:20", note: "ED, over one hour." },
  { phase: 1, med: "Ceftriaxone 1 g IV once a day", given: "Day −2 20:10 · Day −1 09:00 · Day 0 09:00", note: "Presumed urinary infection. Moved to mornings on Day −1." },
  { phase: 1, med: "Acetaminophen 650 mg PO every 6 h as needed", given: "Day −1 08:10, 15:30 · Day 0 06:10", note: "Fever." },
  { phase: 1, med: "Levothyroxine 88 mcg PO daily", given: "Every morning at 07:00 from Day −1", note: "Home dose." },
  { phase: 1, until: "p-hour", med: "Enoxaparin 40 mg SC daily", given: "Day −1 21:00", note: "VTE prevention." },
  { phase: 1, until: "p-hour", med: "Haloperidol 0.5 mg IV as needed for agitation", given: "Never given", note: "Ordered Day −1 21:40." },
  /* phase 2: started on suspicion */
  { after: "p-hour", phase: 2, med: "Enoxaparin 40 mg SC daily", given: "Day −1 21:00. Held on Day 0", note: "A needle is planned for her back." },
  { after: "p-hour", phase: 2, med: "Haloperidol 0.5 mg IV as needed for agitation", given: "Never given. Stopped Day 0 14:40", note: "It would hide the examination, and it may lower the seizure threshold." },
  { after: "p-hour", phase: 2, med: "Sodium chloride 0.9% 500 mL IV", given: "Day 0 14:48", note: "Before the first dose of acyclovir, through a new second IV line." },
  { after: "p-hour", until: 5, phase: 2, med: "Acyclovir 570 mg (10 mg/kg) IV in 100 mL saline over 60 min, every 8 h", given: "From Day 0 14:52", note: "Actual weight, 57 kg. 5.7 mg/mL. Runs alone in its line." },
  { after: "p-hour", until: "p-dx", phase: 2, med: "Ceftriaxone 2 g IV every 12 h", given: "From Day 0 15:02", note: "Meningitis dose, in place of 1 g a day." },
  /* phase 3: the afternoon */
  { until: "p-route", phase: 3, med: "Sodium chloride 0.9% 100 mL/h IV", given: "From Day 0 15:20", note: "To keep her kidneys flushed while she is on acyclovir." },
  { after: ["p-csf", "lp"], until: "p-dx", phase: 3, med: "Ampicillin 2 g IV every 4 h", given: "From Day 0 15:40", note: "Listeria: she is over 50." },
  { after: ["p-csf", "lp"], phase: 3, med: "Lidocaine 1% 4 mL into the skin", given: "Day 0 16:12", note: "Lumbar puncture." },
  { after: ["p-csf", "lp"], until: "p-dx", phase: 3, med: "Vancomycin 1,000 mg (17.5 mg/kg) IV every 12 h", given: "From Day 0 16:50", note: "Resistant pneumococcus, until cultures are back." },
  { after: ["p-csf", "lp"], phase: 3, med: "Levetiracetam 1,500 mg IV over 15 min", given: "Day 0 17:05", note: "Three smell episodes and one staring spell, all alike: focal seizures. Then 500 mg every 12 h." },
  { after: ["p-csf", "lp"], phase: 3, med: "Dexamethasone", given: "Not given", note: "Considered. The spinal fluid does not look bacterial, and for memory after this kind of infection no benefit has been shown." },
  /* phase 4: the first night and Wednesday morning */
  { after: "p-eeg", until: 5, phase: 4, med: "Acyclovir 570 mg IV, second dose", given: "Day 0 22:50", note: "On time and over one hour, also after the panel came back negative." },
  { after: "p-eeg", phase: 4, med: "Levetiracetam 1,000 mg IV", given: "Day 1 04:12, then every 12 h", note: "Two seizures on the EEG. Within the range for a creatinine clearance of 78 mL/min." },
  { after: "p-drug", until: 7, phase: 4, med: "Heparin 5,000 units SC every 8 h", given: "From Day 1 10:00", note: "VTE prevention from the morning after the lumbar puncture. Chosen over enoxaparin because a second puncture may be needed, and heparin has to pause for fewer hours." },
  /* phase 5: Day 2 and Day 3 */
  { phase: 5, until: 6, med: "Acyclovir 570 mg IV every 8 h", given: "Day 0 14:52, 22:50, then every day 06:50, 14:50, 22:50", note: "Every dose on time and over one hour. The cause has a name; the dose stays." },
  { phase: 5, med: "Acetaminophen 650 mg PO every 6 h as needed", given: "Day 1 12:00, 18:10 · Day 2 08:30", note: "Fever. By mouth once she had passed the swallow screen at 11:30." },
  { after: "p-dx", phase: 5, med: "Ceftriaxone, ampicillin, vancomycin", given: "Last doses Day 2: 15:00, 15:40, 04:50", note: "Stopped Day 2 16:30, cultures negative at 48 hours. Vancomycin trough Day 2 02:50: 13.8 µg/mL." },
  { after: "p-route", phase: 5, med: "Sodium chloride 0.9% 100 mL/h IV", given: "Day 0 15:20 to Day 2 18:00", note: "Stopped: she is eating." },
  /* phase 6: Day 4 to Day 28 */
  { phase: 6, med: "Acyclovir 570 mg IV every 8 h", given: "Day 0 14:52 to Day 4 06:50", note: "Every 8 hours. The dose of 06:50 was running when the creatinine came back." },
  { phase: 6, until: "p-kidney", med: "Levetiracetam 1,000 mg PO every 12 h", given: "Day 3 17:00 · Day 4 05:00", note: "By mouth after the speech therapist's swallow evaluation." },
  { after: "p-kidney", until: "p-trials", phase: 6, med: "Sodium chloride 0.9% 1 L IV, then 125 mL/h", given: "From Day 4 09:20", note: "Kidney injury from acyclovir crystals." },
  { after: "p-kidney", until: "p-trials", phase: 6, med: "Acyclovir 570 mg IV every 12 h", given: "From Day 4 18:50", note: "Same dose, longer interval, while the creatinine clearance is between 25 and 50 mL/min." },
  { after: "p-kidney", until: "p-trials", phase: 6, med: "Levetiracetam 500 mg PO every 12 h", given: "From Day 4 17:00", note: "Creatinine clearance under 30." },
  { after: "p-trials", phase: 6, med: "Sodium chloride 0.9% 1 L IV, then 125 mL/h", given: "Day 4 09:20 to Day 7 17:00", note: "Kidney injury from acyclovir crystals." },
  { after: "p-trials", phase: 6, med: "Acyclovir 570 mg IV every 12 h", given: "Day 4 18:50 to Day 9 06:50", note: "Same dose, longer interval, while the creatinine clearance was between 25 and 50 mL/min." },
  { after: "p-trials", phase: 6, med: "Levetiracetam 500 mg PO every 12 h", given: "Day 4 17:00 to Day 9 05:00", note: "Creatinine clearance under 30, then just above it." },
  { after: "p-trials", until: 7, phase: 6, med: "Acyclovir 570 mg IV every 8 h", given: "From Day 9 14:50", note: "Clearance above 50 again. By PICC from Day 10. Planned to Day 21." },
  { after: "p-trials", phase: 6, med: "Levetiracetam 750 mg PO twice a day", given: "From Day 9 17:00", note: "Goes on after the hospital. Look at it again at the one-year visit." },
  /* phase 7: week 5 */
  { phase: 7, med: "Acyclovir 570 mg IV every 8 h", given: "Day 9 14:50 to Day 21 06:50 (last dose)", note: "21 days in all, five of them every 12 hours." },
  { phase: 7, med: "Heparin 5,000 units SC every 8 h", given: "Day 1 10:00 to Day 20", note: "Stopped once she walked all day." },
  { phase: 7, med: "Valacyclovir by mouth", given: "Not given", note: "Not started after the IV course: 90 days of it did not help in a trial." },
  { after: "p-week5", until: 8, phase: 7, med: "Acyclovir 570 mg IV every 8 h (week 5)", given: "From Day 35 18:30", note: "Against a return of the virus, until the PCR is back. Saline from the first dose." },
  /* phase 8: Day 36 to month 6 */
  { phase: 8, med: "Acyclovir 570 mg IV every 8 h (week 5)", given: "Day 35 18:30 to Day 37 10:15", note: "Stopped when the PCR came back negative." },
  { phase: 8, med: "Methylprednisolone 1,000 mg IV daily", given: "Day 36 to 40, 10:00", note: "Started before the antibody result. Fingerstick glucose before each dose: 104 to 162 mg/dL." },
  { phase: 8, med: "Immune globulin (IVIG) 25 g IV daily", given: "Day 36 to 40, 12:00", note: "0.4 g/kg a day, rounded to whole vials: 125 g in all. Blood for antibodies and hepatitis B was drawn before the first bottle." },
  { phase: 8, med: "Heparin 5,000 units SC every 8 h (week 5)", given: "Day 36 to 48", note: "IVIG makes clots more likely." },
  { phase: 8, until: "p-clinic", med: "Quetiapine 25 mg PO at night", given: "From Day 35 21:00", note: "Sleep and agitation. Chosen over haloperidol." },
  { phase: 8, until: "p-clinic", med: "Rituximab 1,000 mg IV", given: "Day 45", note: "Better, and not well after the first treatment. Given after a negative hepatitis B test, with premedication by the infusion center's protocol. Second dose planned for Day 59." },
  { after: "p-clinic", phase: 8, med: "Quetiapine 25 mg PO at night", given: "Day 35 21:00 to Day 62", note: "Sleep and agitation." },
  { after: "p-clinic", phase: 8, med: "Rituximab 1,000 mg IV", given: "Day 45 · Day 59", note: "Better, and not well after the first treatment." }
],

timeline: [
  { phase: 1, t: "Day −11 (Fri)", e: "Closes the school book fair and its accounts." },
  { phase: 1, t: "Day −5 (Thu)", e: "Frontal headache at work, home at 14:00. 38.6 °C in the evening." },
  { phase: 1, t: "Day −4 (Fri)", e: "Fever and headache in bed. Husband phones primary care at 11:20: fluids and acetaminophen." },
  { phase: 1, t: "Day −3 (Sat)", e: "Calls the kettle “the school thing”, puts milk in the oven, asks the day about ten times. 39.1 °C at night." },
  { phase: 1, t: "Day −2 (Sun) · 17:40", e: "Emergency department: fever and confusion. Urine 14 white cells. CT read as normal for age. Ceftriaxone 1 g at 20:10. Admitted at 22:30." },
  { phase: 1, t: "Day −1 (Mon)", e: "CAM positive on every shift. Asks for “the moon for the bed”." },
  { phase: 1, t: "Day 0 (Tue) · 09:20", e: "Urine culture final: mixed flora, probable contamination." },
  { phase: 1, t: "Day 0 · 14:05", e: "Hospital Medicine pages neurology: “Dementia work-up? Not urgent.”" },
  { phase: 2, t: "Day 0 · 14:30", e: "Neurology at the bedside: aphasia and amnesia with attention kept; right upper field loss, right drift." },
  { after: "p-hour", phase: 2, t: "Day 0 · 14:52", e: "Acyclovir 570 mg IV, 47 minutes after the page, with 500 mL of saline. Ceftriaxone 2 g at 15:02." },
  { after: ["p-window", "ct-head-2"], phase: 3, t: "Day 0 · 15:20", e: "CT head: low density in the left medial temporal lobe and anterior insula. Sunday's scan re-read: the same change, fainter." },
  { after: ["p-csf", "lp"], phase: 3, t: "Day 0 · 15:40", e: "Ampicillin 2 g; vancomycin at 16:50." },
  { after: ["p-csf", "lp"], phase: 3, t: "Day 0 · 16:10", e: "Lumbar puncture: pressure 23 cm H₂O, 118 white cells, 90% lymphocytes, protein 96, glucose ratio 0.56. An extra tube is frozen and sent out." },
  { after: ["p-csf", "lp"], phase: 3, t: "Day 0 · 17:05", e: "Levetiracetam 1,500 mg IV for focal seizures." },
  { phase: 4, t: "Day 0 · 18:20", e: "Moves to the neuro step-down." },
  { phase: 4, t: "Day 0 · 19:30", e: "The laboratory calls: the rapid PCR panel is negative for all 14 targets." },
  { after: "p-talk", phase: 4, t: "Day 0 · 21:00", e: "MRI: left temporal lobe, insula, orbitofrontal cortex and cingulate, faintly the right medial temporal lobe. Acyclovir continues at 22:50." },
  { after: "p-eeg", phase: 4, t: "Day 1 (Wed) · 01:12, 03:46", e: "Two seizures on the EEG, 52 and 74 seconds, invisible at the bedside. Levetiracetam raised." },
  { after: "p-drug", phase: 4, t: "Day 1 · 10:20", e: "Infectious Diseases: treat on; the single-target PCR is the test that counts." },
  { phase: 5, t: "Day 2 (Thu) · 10:40", e: "Single-target PCR on the Day 0 fluid: HSV-1 detected, 9,800 copies/mL. Second tap canceled." },
  { after: "p-dx", phase: 5, t: "Day 2 · 16:30", e: "Cultures negative at 48 hours: ceftriaxone, ampicillin and vancomycin stopped." },
  { after: "p-route", phase: 5, t: "Day 2 · 18:00", e: "Maintenance fluid stopped: she is eating." },
  { after: "p-route", phase: 5, t: "Day 3 (Fri)", e: "Speech therapy in English and Cantonese: names 3 of 8." },
  { phase: 6, t: "Day 4 (Sat) · 06:10", e: "Creatinine 1.9. Yesterday it was 1.2, and nobody had opened the result." },
  { after: "p-kidney", phase: 6, t: "Day 4 · 10:30", e: "Needle-shaped crystals in the urine. Fluids back since 09:20; acyclovir every 12 h from 18:50." },
  { after: "p-swell", phase: 6, t: "Day 5 (Sun)", e: "Creatinine peaks at 2.0. Family meeting." },
  { after: "p-trials", phase: 6, t: "Day 7 (Tue)", e: "Drowsy; CT with more swelling, 2 mm shift. Neuro ICU until Day 9, no treatment for pressure needed." },
  { after: "p-trials", phase: 6, t: "Day 9 (Thu)", e: "Creatinine 1.0. Acyclovir back to every 8 h." },
  { after: "p-trials", phase: 6, t: "Day 13 (Mon)", e: "Inpatient rehabilitation, with a PICC line." },
  { phase: 7, t: "Day 21 (Tue)", e: "Last dose of acyclovir. No oral valacyclovir." },
  { phase: 7, t: "Day 28 (Tue)", e: "Home. Names 6 of 8." },
  { phase: 7, t: "Day 33 (Sun)", e: "Stops sleeping; then agitation, false beliefs, fewer words." },
  { after: "p-week5", phase: 7, t: "Day 35 (Tue)", e: "Emergency department. MRI with new enhancement. Lumbar puncture: 34 white cells. Acyclovir until the PCR is back." },
  { phase: 8, t: "Day 36 to 40", e: "Methylprednisolone 1 g and IVIG 25 g a day. PCR negative on Day 37: acyclovir stopped." },
  { phase: 8, t: "Day 39 (Sat)", e: "NMDA receptor antibodies positive in spinal fluid and serum." },
  { phase: 8, t: "Day 45", e: "Rituximab 1,000 mg. Home on Day 48, second dose on Day 59." },
  { after: "p-clinic", phase: 8, t: "Month 6", e: "Clinic: conversation nearly normal, new memories poor. Two mornings a week at the library, a notebook, phone alarms." }
]

});
