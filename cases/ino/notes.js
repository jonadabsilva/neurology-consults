/* Notes, drugs given and timeline of the INO case. Single source of truth: dossiers/ino.facts.md. The approved notes are unchanged except for the corrections of section 10 there. */
CASEPACK({ id: "ino",

notes: [
  {
    id: "n-triage", phase: 1, title: "ED triage note", author: "Triage RN", time: "Day 0 · 13:02",
    body: `<p><b>CC:</b> “I’ve been seeing double for five days, mostly when I look to the left, and my head has been hurting.”</p>
<p>29F. Horizontal diplopia 5 days, worse on left gaze, resolves covering either eye. Dull headache 4/10. Migraine history. On OCP. Denies trauma, fever, weakness, slurred speech. GCS 15, steady gait. ESI 3.</p>`
  },
  {
    id: "n-ed", phase: 1, title: "ED provider note", author: "Emergency Medicine attending", time: "Day 0 · 15:10",
    body: `<p><b>HPI:</b> 29-year-old woman with 5 days of horizontal binocular diplopia, worse looking left, and a dull occipital headache. Migraine without aura. Combined OCP. BMI 26. Recent neck soreness after moving boxes.</p>
<p><b>Exam (ED):</b> alert, normal vitals. “Left eye does not seem to move fully out; double vision on left gaze.” Pupils equal. Fundi not well seen undilated. No limb weakness.</p>
<p><b>Results:</b> CBC, BMP normal. Urine hCG negative. CT head without contrast: no acute abnormality.</p>
<p><b>Assessment:</b> possible left CN VI palsy with headache in a woman on OCP: concern for IIH or cerebral venous sinus thrombosis.</p>
<p><b>Plan:</b> neurology consult. Question for neurology: LP for opening pressure and/or CT venogram tonight? Admission?</p>`
  },
  {
    id: "n-urgent", phase: 1, after: "hx-urgent", title: "Urgent care visit, 14 months earlier (faxed)", author: "Physician assistant, urgent care", time: "14 months before",
    body: `<p><b>CC:</b> numb right hand for 6 days.</p>
<p><b>HPI:</b> 28F, right-handed, teacher. Woke with tingling of the right hand, now numb: thumb to little finger, palm and back of the hand, up to the wrist. Drops chalk and cups. No injury, no neck pain, no fever. Left hand and legs fine. Types a lot for school.</p>
<p><b>Exam:</b> hand warm, pulses good. Tinel negative, Phalen negative. Grip strong and equal. Can tell sharp from dull “but it feels far away”. Reflexes not tested. Rest of the neurological exam not done.</p>
<p><b>Assessment:</b> carpal tunnel syndrome, right.</p>
<p><b>Plan:</b> wrist splint at night, ibuprofen 400 mg with food, ergonomic keyboard. Return if no better in 6 weeks. No imaging, no referral.</p>`
  },
  {
    id: "n-neuro", phase: 2, veil: "This note holds the team’s localization, differential and plan. Write down yours in three lines first, then open it.", title: "Neurology ED consult", author: "Neurology resident / attending", time: "Day 0 · 16:45",
    body: `<p><b>Reason:</b> diplopia on left gaze; ED concern for left CN VI palsy (IIH vs CVT).</p>
<p><b>Key history:</b> 5 days of horizontal diplopia, worst on left gaze, subacute onset then stable, no fatigability. New occipital headache without raised-pressure features. Left neck soreness after lifting 10 days ago. 14 months ago: 3 weeks of whole right-hand numbness and clumsiness, called carpal tunnel. Migraine, OCP, smoker (4 pack-years). Lives in Connecticut; no tick bite or rash.</p>
<p><b>Exam:</b> no papilledema (venous pulsations present), normal afferent function. 2Δ right hypertropia. On left gaze the <b>right eye adducts incompletely and slowly</b>; the <b>left eye abducts fully</b> with abducting nystagmus. Convergence intact. Right Hoffmann, right-sided hyperreflexia with crossed adductor, equivocal right plantar, reduced vibration at the right great toe.</p>
<p><b>Assessment:</b> <b>right internuclear ophthalmoplegia</b> (right MLF) with a small skew deviation, <b>not a sixth nerve palsy</b>. Right-sided upper motor neuron and dorsal column signs cannot come from the same right pontine lesion (that would give left-sided signs), so there is probably a second lesion, most likely in the right cervical cord: a <b>multifocal CNS process</b>. Differential: demyelination (MS, NMOSD, MOGAD), brainstem ischemia (including vertebral dissection, given the neck strain, smoking and estrogen), less likely cavernous malformation, sarcoidosis, lymphoma or infection. No papilledema: IIH unlikely; CVT not excluded by exam alone.</p>
<p><b>Recommendations:</b> MRI brain without and with contrast tonight (DWI, SWI, 3D FLAIR). Team added MRA head and neck and MR venogram to address dissection and venous thrombosis. No LP tonight; no CT venogram. Hold steroids until MRI. Disposition after MRI.</p>`
  },
  {
    id: "n-nurse", phase: 4, title: "Nursing note, first night on 9 East", author: "Night nurse, 9 East", time: "HD 1 · 06:40",
    body: `<p><b>21:40</b> Arrived by wheelchair, walks to the bed by herself. Patch over the right eye. Partner with her until 22:30. Oriented to the room, call button on her left arm. She asked for it on the right because she sees one picture there. Moved.</p>
<p><b>23:00, 03:00, 07:00 (due)</b> Neuro checks unchanged: alert, clear speech, full strength, pupils 4 mm and brisk. Double on looking left. Pain 3, then 2 of 10.</p>
<p><b>23:10</b> Drank a glass of water and ate crackers without coughing. Up to the bathroom twice, steady, holds the door frame because distances look odd with one eye.</p>
<p><b>01:30</b> Awake, phone in hand. Has read about brain tumors, now about other things. Asked me straight out what I think it is. I told her that the scan showed no tumor and no stroke, that I do not know the name, and that the team comes at half past eight. She wrote five questions on the back of the menu.</p>
<p><b>06:30</b> Nothing by mouth is <b>not</b> needed for the spine MRI or the lumbar puncture, confirmed with the resident. Breakfast ordered. Scanner calls for her at 07:25.</p>`
  },
  {
    id: "n-hp", phase: 4, veil: "This note holds the team’s impression and plan. Which three tests would you still send? Decide first, then open it.", title: "Neurology admission H&P (HD 1)", author: "Neurology inpatient team", time: "HD 1 · 08:30",
    body: `<p><b>Summary:</b> 29F with a right INO and right-sided cord signs. MRI brain: 13 white-matter lesions (periventricular, juxtacortical, callosal, right MLF), two enhancing (nodular right MLF, open-ring right frontal), central vein sign in 9 of 12 supratentorial lesions, one paramagnetic rim lesion, no restricted diffusion. MRA head and neck and MRV normal.</p>
<p><b>Impression:</b> first recognized clinical attack of a demyelinating disease, MS most likely; possible prior attack 14 months ago (right hand).</p>
<p><b>Plan (team):</b> MRI cervical, thoracic and lumbar spine with and without contrast. Lumbar puncture with opening pressure, cell count, protein, glucose, Gram stain and culture, meningitis/encephalitis PCR panel, VDRL, cytology, oligoclonal bands, IgG index and κFLC index. Serum: ANA, ESR, CRP, TSH, B12, folate, vitamin D, HIV, syphilis, Lyme, AQP4-IgG, MOG-IgG, ACE, antiphospholipid antibodies, A1c, lipids, NfL, coagulation; pre-treatment screen (hepatitis B and C, QuantiFERON, VZV IgG, JCV antibody, immunoglobulins). Ophthalmology consult with OCT. Methylprednisolone 1 g IV daily × 3 after the LP. Nicotine patch.</p>`
  },
  {
    id: "n-lp", phase: 4, after: "p-workup", title: "Procedure note: lumbar puncture", author: "Neurology resident, supervised by the attending", time: "HD 1 · 10:50",
    body: `<p><b>Indication:</b> inflammation of the central nervous system on MRI; look for infection and tumor cells, measure the pressure once, paired bands and light chains.</p>
<p><b>Before:</b> brain MRI without mass or shift. Platelets 268, INR 1.0, no blood thinner. Risks explained: headache on standing (about 4 in 100 with this needle), sore back, bleeding, infection. Her question was whether the needle can paralyze her. Shown on her own MRI that the cord ends at L1 and that we go in two levels below. Written consent. Time-out 10:10.</p>
<p><b>Procedure:</b> left side, knees up. L3–L4 found by touch. Chlorhexidine, sterile drape, lidocaine 1% 4 mL. 22-gauge atraumatic needle, one pass, clear fluid. Legs straightened, neck relaxed, column moves with breathing: <b>opening pressure 17 cm H₂O</b>. 15 mL in four tubes. Stylet back in before the needle came out. Blood for the paired tests drawn at 10:20.</p>
<p><b>Sent:</b> cells (tubes 1 and 4), protein, glucose, Gram stain and culture, PCR panel, VDRL, cytology; oligoclonal bands, IgG index and κ light chain index with serum.</p>
<p><b>After:</b> no pain in the legs, no headache on sitting up after ten minutes. May walk at once; lying flat does not prevent a headache. First dose of methylprednisolone planned for 13:30.</p>`
  },
  {
    id: "n-oph", phase: 4, after: "p-workup", title: "Ophthalmology consult", author: "Neuro-ophthalmology", time: "HD 1 · 11:40",
    body: `<p>VA 20/20 OU, full color plates, no RAPD. Dilated fundus: no disc edema (Frisén 0), venous pulsations present. No proptosis or lid retraction. Prism cover: orthophoric at distance in primary gaze, 4Δ exophoria at near, 2Δ right hypertropia. Right adduction −1 with slow adducting saccades and left abducting nystagmus. OCT normal and symmetric.</p>
<p><b>Impression:</b> right INO with a small skew deviation. No papilledema.</p><p><b>Plan:</b> no driving while diplopic; occlusion as needed; recheck 6–8 weeks.</p>`
  },
  {
    id: "n-prog", phase: 4, after: "p-workup", veil: "This note names what the team made of the results. Read the results first.", title: "Neurology progress note (HD 2)", author: "Neurology inpatient team", time: "HD 2 · 09:15",
    body: `<p><b>S:</b> slept poorly (steroids). Diplopia unchanged. Headache gone.</p>
<p><b>Results:</b> spine MRI: right dorsolateral C3–C4 lesion (12 mm), left lateral T6 lesion (7 mm), both non-enhancing; normal lumbar spine. CSF: opening pressure 17 cm H₂O, WBC 7 (92% lymphocytes), protein 41, glucose 58; meningitis/encephalitis PCR negative. ANA positive 1:80 speckled; ESR, CRP, TSH, B12, folate, HIV, syphilis normal; vitamin D 17. IgG index pending; OCB, κFLC, AQP4, MOG, NfL and JCV are send-outs.</p>
<p><b>A/P:</b> RRMS likely. Because of the ANA, sent anti-dsDNA, ENA and complement, and asked rheumatology to comment. IVMP dose 2 of 3. Start cholecalciferol.</p>`
  },
  {
    id: "n-talk", phase: 5, title: "Conversation about the diagnosis", author: "Neurology attending, with the resident and the bedside nurse", time: "HD 3 · 10:30",
    body: `<p><b>Present:</b> Ms. Lynn, her partner, the bedside nurse. Door closed, pager handed over, 35 minutes.</p>
<p><b>What she knew:</b> “There are spots, two of them are new, it is not a tumor and not a stroke. And nobody says the word.” She had guessed the word on the first night.</p>
<p><b>What we said:</b> this is most likely multiple sclerosis, and we are as sure as one can be before two blood tests are back. Her immune system has attacked the insulation of nerve fibers in several places. The spot behind her double vision is seven millimeters long. The numb hand of last year was probably the first attack; carpal tunnel syndrome was a fair guess for a tired doctor and the wrong one. Double vision of this kind usually fades over weeks to months. The infusions shorten the attack and do not change the years after it. What changes the years is a drug that prevents new attacks, and there are good ones. Nobody can tell her how she will be in twenty years; many people who start treatment early keep walking and working.</p>
<p><b>What we said we do not know:</b> when the next attack comes, or whether it does. Which drug is best for her: that is for the clinic in two weeks, with her plans for children on the table from the first minute.</p>
<p><b>Her questions:</b> Is it my fault? (No. Stopping smoking is worth it for many other reasons.) Can I have children? (Yes. We choose the drug around it.) Will my children get it? (The risk is higher than for others and still low.) Do I tell the school? (Not a duty. Many people wait until they have the words.) When can I drive? (When she sees one picture everywhere; the clinic checks it.)</p>
<p><b>At the end</b> she told us in her own words what she will tell her mother tonight, and it was right. Number of the clinic nurse given. She cried, and then asked for the menu.</p>`
  },
  {
    id: "n-dc", phase: 5, title: "Discharge summary", author: "Neurology inpatient team", time: "HD 3 · 15:00",
    body: `<p><b>Discharge diagnosis:</b> first recognized clinical attack of a CNS demyelinating disease (right INO) with MRI dissemination in space and time, consistent with relapsing–remitting MS. The MRI alone meets the 2024 criteria: typical lesions in 4 of 5 regions, enhancing and non-enhancing lesions together. The CSF send-outs will support the diagnosis; the antibody results are pending to exclude a better explanation.</p>
<p><b>Course:</b> methylprednisolone 1 g IV × 3 completed. Diplopia unchanged at discharge. ANA 1:80 with normal ENA, dsDNA and complement; rheumatology: no systemic autoimmune disease.</p>
<p><b>Discharge plan:</b> MS clinic in 2 weeks. No driving while diplopic. Cholecalciferol 2,000 IU daily. Smoking cessation (nicotine patch 14 mg/day). Continue the oral contraceptive for now; review the method when a long-term drug is chosen (smoking, migraine, wish for children in 2 to 3 years). Return for new weakness, numbness, vision loss or bladder symptoms.</p>`
  },
  {
    id: "n-clinic", phase: 5, veil: "This note holds the diagnosis and the plan of the clinic. Name the disease, count its places and choose a treatment first.", title: "MS clinic visit (Day 16)", author: "Neuroimmunology", time: "Day 16 · 10:00",
    body: `<p><b>Interval:</b> diplopia much better; still sees double at the far left. Exam: mild residual right adduction lag on saccades, no skew. Right Hoffmann persists.</p>
<p><b>Results:</b> CSF 6 oligoclonal bands absent from serum; κFLC index 28.4; IgG index 0.91. AQP4-IgG and MOG-IgG negative (cell-based). Serum NfL Z-score +2.3. Hepatitis B: vaccinated, never infected. Hepatitis C, QuantiFERON negative. VZV immune. JCV antibody negative. Immunoglobulins normal.</p>
<p><b>Diagnosis:</b> relapsing–remitting MS (2024 McDonald criteria): dissemination in space in 4 of 5 regions (periventricular, juxtacortical, infratentorial, spinal cord), dissemination in time on MRI, central vein sign (Select-6), CSF-restricted oligoclonal bands, κFLC index above 6.1, and no better explanation.</p>
<p><b>Plan:</b> discussed early higher-efficacy therapy (an anti-CD20 antibody) versus a moderate-efficacy start, including pregnancy plans in 2–3 years. Smoking cessation. Vitamin D. Repeat brain MRI before treatment as a new baseline. Recheck vision and alignment with ophthalmology.</p>`
  }
],

mar: [
  {
    phase: 4, after: "p-workup", med: "Methylprednisolone 1,000 mg IV daily × 3", given: "HD 1 13:30 · HD 2 12:45 · HD 3 12:50",
    note: "Given after the LP; that order is a choice, not a rule. By mouth: methylprednisolone 1,000 mg a day for 3 days did as well as IV in a trial of 199 people[@LePage2015]. Prednisone 1,250 mg gave a similar 24-hour exposure in a study of 16[@Morrow2004]."
  },
  { phase: 4, after: "p-workup", med: "Famotidine 20 mg PO twice daily", given: "HD 1–3", note: "GI prophylaxis during high-dose steroids (optional)." },
  { phase: 4, after: "p-workup", med: "Point-of-care glucose after each dose", given: "168 · 152 · 141 mg/dL", note: "No insulin needed." },
  {
    phase: 4, med: "Nicotine patch 14 mg/24 h", given: "HD 1–3, continued at discharge",
    note: "Half a pack a day. Stopping helps heart, lungs and vessels, and takes one risk away from the pill."
  },
  { phase: 4, med: "Acetaminophen 650 mg PO every 6 h as needed", given: "× 2 (Day 0, HD 1)", note: "Headache." },
  { phase: 4, after: "p-workup", med: "Melatonin 3 mg at bedtime as needed", given: "HD 1, HD 2", note: "Steroid insomnia." },
  { phase: 4, after: "p-workup", med: "Discharge: cholecalciferol 2,000 IU PO daily", given: "Start at discharge", note: "For 25-OH vitamin D 17 ng/mL. It fills the store. It is not a treatment of the attack." }
],

timeline: [
  { phase: 1, t: "14 months before", e: "Three weeks of numbness and clumsiness of the whole right hand; urgent care diagnosed carpal tunnel syndrome. Resolved." },
  { phase: 1, t: "10 days before", e: "Moves apartments; left neck soreness for a week." },
  { phase: 1, t: "5 days before", e: "Wakes with horizontal double vision on left gaze and a dull occipital headache." },
  { phase: 1, t: "Day −1", e: "Drives home with one eye shut and stops driving.", after: "hx-why" },
  { phase: 1, t: "Day 0, morning", e: "The school nurse covers one eye, then the other, and sends her to the emergency department.", after: "hx-why" },
  { phase: 1, t: "Day 0 · 12:58", e: "ED arrival. CBC, BMP, urine hCG normal. CT head normal (14:35)." },
  { phase: 1, t: "Day 0 · 15:20", e: "Neurology consulted for a possible left sixth nerve palsy." },
  { phase: 2, t: "Day 0 · 16:45", e: "Neurology: right INO with skew deviation and right-sided cord signs." },
  {
    phase: 2, t: "Day 0 · 19:30",
    e: "MRI brain with and without contrast, MRA head and neck, MRV: 13 lesions, two enhancing, central veins, one rim lesion; vessels normal."
  },
  { phase: 3, t: "Day 0 · 21:15", e: "Admitted to neurology." },
  { phase: 4, t: "HD 1 · 07:30", e: "MRI cervical, thoracic and lumbar spine (read 10:40): C3–C4 and T6 cord lesions; normal lumbar spine." },
  { phase: 4, after: "p-workup", t: "HD 1 · 10:15", e: "Lumbar puncture, opening pressure 17 cm H₂O." },
  { phase: 4, after: "p-workup", t: "HD 1 · 11:40", e: "Ophthalmology: right INO with skew, no papilledema, normal OCT." },
  { phase: 4, after: "p-workup", t: "HD 1 · 13:30", e: "Methylprednisolone 1 g IV, dose 1 of 3." },
  { phase: 4, after: "p-workup", t: "HD 1 · 17:30", e: "ANA 1:80 speckled → anti-dsDNA, ENA, complement sent; rheumatology consulted." },
  { phase: 4, after: "p-workup", t: "HD 2 · 14:00", e: "Rheumatology: ENA, dsDNA and complement normal; no systemic disease." },
  { phase: 4, after: "p-workup", t: "HD 3 · 12:50", e: "Methylprednisolone, last dose." },
  { phase: 5, t: "HD 3 · 10:30", e: "Conversation about the diagnosis with her and her partner." },
  { phase: 5, t: "HD 3 · 15:00", e: "Discharged after dose 3." },
  { phase: 5, t: "Days 5–7", e: "OCB positive (6 CSF-restricted bands), κFLC index 28.4; AQP4-IgG and MOG-IgG negative." },
  { phase: 5, t: "About Day 10", e: "The double vision begins to fade. Back at school for half days from Day 12." },
  { phase: 5, t: "Day 16", e: "MS clinic: relapsing–remitting MS by 2024 McDonald criteria; treatment discussion." }
]

});
