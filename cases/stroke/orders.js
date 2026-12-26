/* Orders of the stroke case: tests with their results, consults, treatments, order sets, costs. Fictional patient.
   Every value comes from dossiers/stroke.facts.md; change it there first. Prices, codes and turnaround come from the catalog.
   Phases: 1 the first 20 minutes · 2 the scanner · 3 the first night · 4 Day 1 to Day 90. rphase = the phase in which a result is back in life:
   blood drawn at 07:06 comes back in phase 2 or 3, the MRI of Day 1 in phase 4, whenever it was ordered.
   The rhythm of the first night is named only in phase 4. */
(function(){
"use strict";
const P = ((typeof window !== "undefined" ? window : globalThis).PACKS || {}).stroke || {}, I = {};

/* Pictures are wired only if they exist when this file loads (the imaging files load first). Study keys as in docs/IMAGING.md: ct, cta, ctp, dsa, mri */
const see = (k, ...imgs) => { const o = {}; if ((P.studies || {})[k]) o.viewer = k; const l = imgs.filter(x => (P.images || {})[x]); if (l.length) o.images = l; return o; };

/* builders. o = anything else for the entry (ev, alert, tat, interp ...) */
const mix = (a, b) => { const o = Object.assign({}, a, b); ["result", "interp"].forEach(k => { if (a[k] || (b || {})[k]) o[k] = Object.assign({}, a[k], (b || {})[k]); }); return o; };
const lab = (value, rphase, when, rows, here, o) => mix({ value, rphase, when, result: { rows }, interp: { here } }, o);          /* table of values */
const rep = (value, rphase, when, text, here, o) => mix({ value, rphase, when, result: { text }, interp: { here } }, o);          /* written report */
const same = (value, here, o) => mix({ value, interp: { here } }, o);                                                              /* the catalog's normal result is right for him */
const undone = (value, text, here, o) => mix({ value, result: { text: "Not done. " + text }, interp: { here } }, o);               /* a procedure nobody carries out */
const ask = (value, rphase, when, text, here, o) => mix({ value, rphase, when, result: { text } }, Object.assign(here ? { interp: { here } } : {}, o)); /* consult */
const tx = (value, when, action, effect, here, o) => mix({ value, when, result: { action, effect }, interp: { here } }, o);        /* treatment, given */
const not = (value, text, here, o) => mix({ value, result: { given: false, text: "Not given. " + text }, interp: { here } }, o);   /* treatment, declined */
const nurse = (value, when, text, here, o) => mix({ value, when, result: { text }, interp: { here } }, o);
const stop = text => ({ alert: { level: "stop", text } }), check = text => ({ alert: { level: "caution", text } });

/* ================================================================ at the bedside */
Object.assign(I, {
"poc-glucose": lab("core", 1, "Day 0 · 07:04",
  [["Glucose, fingerstick", "148 mg/dL", "70–139 (random)", "H"], ["In the ambulance, 06:25", "151 mg/dL", "", ""]],
  "The first test of every stroke alert, because low sugar can copy this whole picture and is repaired in minutes. At 148 it explains nothing, and he needs neither sugar nor insulin.",
  { ev: ["glucose_ge_60", "glucose_lt_250"] }),

"ecg": mix(lab("core", 1, "Day 0 · 07:12",
  [["Rhythm", "Sinus, 78 bpm; 3 early atrial beats in 10 seconds", "Sinus, 60–100", "A"], ["PR interval", "172 ms", "120–200", ""], ["QRS duration", "94 ms", "< 120", ""], ["QTc (Bazett)", "432 ms", "< 450", ""],
   ["P wave", "128 ms in II; the last part points down in V1", "< 120 ms", "A"], ["ST segments and T waves", "No acute change", "", ""]],
  "It took three minutes while the scanner was made ready. A restless atrium and a stretched one, and no proof of anything. Keep the monitor on: the more early atrial beats in a day, the more often a hidden rhythm problem turns up later[@Gladstone2015].",
  { ev: ["ecg_sinus_with_frequent_apbs", "ecg_no_af_on_arrival", "echo_or_ecg_lae"] }),
  { result: { text: "COMPARISON: 2019 (outside record): normal rhythm, normal P wave.\n\nIMPRESSION: Sinus rhythm with frequent atrial premature beats. Broad P wave with a negative end in V1, which suggests an enlarged left atrium. No sign of a heart attack.",
      trace: { type: "ecg", opts: { rhythm: "apb", rate: 73, seed: 31, lae: true, pr: 172, qrs: 94, qtc: 432, label: "12-lead ECG, 07:12",
        teach: [{ k: "early", note: "Most beats keep the same distance. Three come early, each after a P wave of another shape: they start in the atrium, outside the pacemaker." }, { k: "lae", note: "The P wave is wide and notched, and in V1 its last part points down: the left atrium takes longer than usual to be activated." }] } } },
    interp: { pre: { read: "Rhythm, conduction times and signs of a heart attack, from ten seconds of heartbeats.", means: "It must never hold up the scan. A normal recording says nothing about the other 86,390 seconds of the day." } } }),

"bp-arms": lab("reasonable", 1, "Day 0 · 07:10",
  [["Left arm", "174/92 mmHg", "", ""], ["Right arm", "170/90 mmHg", "Difference < 15 mmHg systolic", ""]],
  "Twenty seconds that speak against a torn aorta, before anyone gives him something that thins the blood. The number is a reaction to the stroke: below 185/110 it stands in the way of no treatment.",
  { ev: ["bp_ge_160", "no_arm_bp_difference"] }),

"inr-poc": same("reasonable", "No warfarin at work. A normal INR does not exclude apixaban and its relatives: for those, ask the family and call the pharmacy. Nobody in this house fills one.", { rphase: 1, when: "Day 0 · 07:10" }),

"swallow-screen": lab("core", 3, "Day 0 · 14:00",
  [["Drinks 90 mL of water without stopping", "Stops after the third swallow", "Passed", "A"], ["Cough or wet voice within 1 min", "Coughs twice, voice wet", "None", "A"], ["Result", "Fail: nothing by mouth, no tablets", "", "A"]],
  "It could not be done at 07:10: first the scanner, and he coughed on his own saliva. Hospitals with a formal swallow screen saw pneumonia in 2.4% of their stroke patients, the others in 5.4%[@Hinchey2005]. The speech therapist tests him again on Day 1 at 10:30.",
  { ev: ["dysphagia_risk"] }),

"bladder-scan": lab("reasonable", 3, "Day 0 · 16:00", [["Volume in the bladder", "110 mL", "< 200 mL", ""]],
  "He empties his bladder. The scan takes two minutes and is the reason that no catheter was needed."),

"orthostatics": mix(lab("timing", 4, "Day 4 · 10:30",
  [["Lying, 5 min", "134/76 mmHg, 68 bpm", "", ""], ["Standing, 1 min", "128/74 mmHg, 74 bpm", "Fall < 20 systolic, < 10 diastolic", ""], ["Standing, 3 min", "130/76 mmHg, 73 bpm", "Fall < 20 systolic, < 10 diastolic", ""], ["Symptoms on standing", "None", "", ""]],
  "On the morning of the stroke he falls to the right when he sits, so nobody stood him up. Before he goes home on lisinopril it is a fair question, and the answer is good."),
  check("Nurse D. Brandt: he leans over to the right even when he sits on the bed. I am not standing him up before the scan. Can this wait until he is on his feet?")),

"pupillometry": same("low", "Made for sedated patients whose brain may be swelling. He is awake, and a penlight gives the same answer: 3 mm to 2 mm, equal.", { rphase: 3, when: "Day 0 · 10:30" }),
"onsd": same("low", "It looks for raised pressure in the head. With a small infarct, open sulci and sharp discs there is no reason to expect any.", { rphase: 3, when: "Day 0 · 11:00" }),

"tcd": mix(lab("low", 3, "Day 0 · 11:20",
  [["Middle cerebral artery, mean velocity, right", "56 cm/s", "< 80 cm/s", ""], ["Middle cerebral artery, mean velocity, left", "92 cm/s, open along its whole length", "< 80 cm/s; > 120 suggests spasm", "H"], ["Anterior cerebral arteries, right and left", "48 and 52 cm/s", "< 80 cm/s", ""], ["Basilar artery", "38 cm/s", "< 60 cm/s", ""], ["Lindegaard ratio, left", "2.1", "< 3", ""]],
  "At 07:10 it would have taken twenty minutes to find what CT angiography shows in five. Now it can say at the bedside that the artery is still open."),
  { result: { text: "IMPRESSION: Open left middle cerebral artery with faster flow than on the right. This is common in the hours after an artery has been reopened. No sign of spasm or of a new blockage." } }),
"tcd-emb": same("low", "It listens for small clots on the move, from a carotid plaque or an artificial valve. His neck arteries carry only mild plaque, and the monitor has already given a cause.", { rphase: 4, when: "Day 2 · 11:00" }),
"tcd-bubble": same("low", "It looks for a hole between the atria. That question belongs to people under 60 with no other cause of a stroke. He is 67 and has one.", { rphase: 4, when: "Day 2 · 11:30" }),

"moca": undone("timing", "Occupational therapist B. Lund: this test is made of words, and a man with aphasia fails it without being demented. I watched him make coffee instead. He did it in the right order, with the left hand.",
  "A score of 9 written into the chart now would follow him for years. Test thinking when language has settled, after about three months.", { rphase: 4, when: "Day 1 · 15:00" }),
"cam": mix(lab("low", 3, "Day 0 · 22:00",
  [["Acute or fluctuating change", "Yes, the stroke", "", ""], ["Inattention (squeezes the left hand at the letter A)", "1 mistake in 10", "Up to 2", ""], ["Level of consciousness", "Awake, calm", "", ""], ["Result", "Negative for delirium", "Negative", ""]],
  "The ED note says “not oriented.” He could not say the month because he had no words, and his attention was steady all along. Aphasia is not delirium: read the two apart, or he will be treated for the wrong thing."),
  { ev: ["attention_intact"] }),
});

/* ================================================================ blood count and clotting */
Object.assign(I, {
"cbc": lab("core", 2, "Day 0 · 07:24",
  [["WBC", "8.4 ×10³/µL", "4.0–11.0", ""], ["Hemoglobin", "14.6 g/dL", "13.5–17.5", ""], ["Hematocrit", "43.5%", "41–53", ""], ["MCV", "89 fL", "80–100", ""], ["Platelets", "214 ×10³/µL", "150–400", ""]],
  "Platelets 214: no barrier to any treatment. Only the glucose has to be known before a clot-dissolving drug, unless there is a reason to expect trouble in the blood[@Powers2019]. The scanner did not wait for this number."),
"coag": lab("core", 2, "Day 0 · 07:38", [["PT", "12.4 s", "11.5–14.0", ""], ["INR", "1.0", "0.9–1.1", ""], ["PTT", "29 s", "25–35", ""]],
  "Normal, as expected in a man who takes only aspirin. It came back seven minutes after the last scan."),
"fibrinogen": lab("low", 3, "Day 0 · 08:10", [["Fibrinogen", "348 mg/dL", "200–400", ""]], "The number to ask for when someone bleeds after a clot-dissolving drug. He was not given one."),
"thrombin-time": same("low", "A normal thrombin time means that no dabigatran is on board. His pharmacy has never filled it.", { rphase: 3, when: "Day 0 · 08:10" }),
"antixa-doac": same("low", "Useful when a patient takes apixaban or rivaroxaban, or might. For him the wife, the bag of bottles and two years of pharmacy records all say no.", { rphase: 3, when: "Day 0 · 11:00" }),
"ddimer": lab("low", 3, "Day 0 · 08:05", [["D-dimer", "0.94 µg/mL FEU", "< 0.67 (age 67)", "H"]],
  "Any fresh clot raises it, and he has one in the head. It does not point to the legs or the lungs, and the next wrong step would be a scan of both."),
"plt-fn": lab("low", 4, "Day 1 · 09:00", [["Aspirin reaction units", "438 ARU", "≥ 550: no aspirin effect", "A"], ["P2Y12 reaction units", "241 PRU", "180–376 without a P2Y12 inhibitor", ""]],
  "He took his aspirin and it worked on his platelets. It is the wrong tool for a clot that forms in the heart: in atrial fibrillation antiplatelet drugs lower the risk of stroke by about 22%, warfarin by 64%[@Hart2007]. This is not “aspirin failure,” and a second antiplatelet drug is not the answer."),
"type-screen": same("low", "Fair before a large needle goes into an artery. The blood was never needed.", { rphase: 3, when: "Day 0 · 07:55" }),
"hypercoag": same("low", "At 67, with a clot in an artery and the cause on the monitor, no result here would change his treatment. Drawn in the first days after a clot, protein C, protein S and antithrombin can also be falsely low.", { rphase: 4, when: "Day 4 · 09:00" }),
"apla": same("low", "It belongs to younger people with a stroke that nothing explains, or with clots in veins and arteries. Send it before an anticoagulant is started, because the lupus test turns falsely positive on one.", { rphase: 4, when: "Day 4 · 09:00" }),
"lupus-ac": same("low", "Negative, and drawn before the first tablet of apixaban. On an anticoagulant this test turns falsely positive.", { rphase: 4, when: "Day 4 · 09:00" }),
"homocys": same("low", "Normal. No treatment follows from it.", { rphase: 4, when: "Day 3 · 09:00" }),
});

/* ================================================================ chemistry */
const BMP = [["Sodium", "139 mmol/L", "135–145", ""], ["Potassium", "4.1 mmol/L", "3.5–5.1", ""], ["Chloride", "103 mmol/L", "98–107", ""], ["CO₂", "24 mmol/L", "22–29", ""], ["BUN", "19 mg/dL", "7–20", ""], ["Creatinine", "1.1 mg/dL", "0.70–1.30", ""], ["eGFR (CKD-EPI 2021)", "74 mL/min/1.73 m²", "> 60", ""], ["Glucose", "152 mg/dL", "70–139 (random)", "H"], ["Calcium", "9.3 mg/dL", "8.6–10.3", ""]];
const LFT = [["Albumin", "4.2 g/dL", "3.5–5.0", ""], ["AST", "22 U/L", "10–40", ""], ["ALT", "27 U/L", "7–45", ""], ["Alkaline phosphatase", "71 U/L", "35–115", ""], ["Total bilirubin", "0.6 mg/dL", "0.2–1.2", ""]];
const KIDNEY = "The creatinine came back at 07:46, nineteen minutes after the first contrast and six minutes after the decision. That is the right order. Kidney injury after CT angiography and perfusion for stroke is about 3%, with or without kidney disease beforehand[@Brinjikji2017], and patients without a kidney history need not wait for the number[@Hopyan2008]. Repeat it tomorrow: he will have had 195 mL of contrast in all.";
Object.assign(I, {
"bmp": lab("core", 3, "Day 0 · 07:46", BMP, KIDNEY, { ev: ["labs_no_metabolic_cause"] }),
"cmp": lab("reasonable", 3, "Day 0 · 07:46", BMP.concat(LFT), KIDNEY + " The liver values are a baseline for a high-dose statin.", { ev: ["labs_no_metabolic_cause"] }),
"lft": lab("low", 3, "Day 0 · 07:46", LFT, "Normal. A baseline before the statin goes up, and nothing more."),
"mg": lab("reasonable", 3, "Day 0 · 23:40", [["Magnesium", "1.9 mg/dL", "1.6–2.6", ""], ["Potassium, same tube", "3.9 mmol/L", "3.5–5.1", ""]], "Sent by the night resident at 23:05, because of the monitor. Low magnesium or potassium makes any rhythm problem worse and is easy to correct. Neither is low."),
"trop": lab("reasonable", 3, "Day 0 · 07:52", [["Troponin, high-sensitivity", "18 ng/L", "< 22 (99th percentile, men)", ""], ["Repeat, 10:10", "19 ng/L", "Change < 4", ""]],
  "Normal and flat: no heart attack last night. A heart that was not injured can still have sent the clot.", { ev: ["troponin_normal"] }),
"bnp": lab("low", 3, "Day 0 · 10:40", [["NT-proBNP", "486 pg/mL", "< 125 (< 450 above age 75)", "H"]],
  "Higher in strokes that begin in the heart than in the others, for up to 72 hours[@Llombart2015]. A hint in the right direction that changes no decision. The monitor gives an answer that a drug can act on.", { ev: ["ntprobnp_raised"] }),
"lactate": same("low", "After a convulsion it is high for an hour or two. This tube was drawn 56 minutes after he was found, and it is normal.", { rphase: 3, when: "Day 0 · 07:50", ev: ["lactate_ck_normal"] }),
"ck": same("low", "Normal: no convulsion, no night on the floor.", { rphase: 3, when: "Day 0 · 08:00", ev: ["lactate_ck_normal"] }),
"prolactin": same("low", "It helps only when it is drawn 10 to 20 minutes after an event that somebody watched. Nobody watched anything here.", { rphase: 3, when: "Day 0 · 11:30", ev: ["lactate_ck_normal"] }),
"abg": mix(same("low", "He breathes 18 times a minute and holds 96% on room air. The numbers are normal, and the wrist hurts.", { rphase: 3, when: "Day 0 · 07:50" }),
  check("Respiratory therapist: he is at 96% on air. Every hole in an artery bleeds longer if someone gives him a clot-dissolving drug in the next hour. Do you need this one?")),
"vbg": same("low", "Normal. For a sleepy patient who may be holding carbon dioxide. He is wide awake.", { rphase: 3, when: "Day 0 · 07:50" }),
"co-ox": same("low", "Found ill in the morning in a closed house: a fair thought, and a cheap one. Carmen slept beside him and is well, and so is the dog.", { rphase: 3, when: "Day 0 · 07:50" }),
"ammonia": same("low", "Ammonia makes people drowsy and vague. He is awake, attentive, and has lost his words.", { rphase: 3, when: "Day 0 · 08:00" }),
"lipid": lab("core", 4, "Day 1 · 07:00", [["Total cholesterol", "190 mg/dL", "< 200", ""], ["LDL cholesterol", "118 mg/dL", "< 70 (his goal)", "H"], ["HDL cholesterol", "41 mg/dL", "> 40", ""], ["Triglycerides", "156 mg/dL", "< 150", "H"]],
  "118 on atorvastatin 20 mg. With diabetes and plaque in both neck arteries his goal is below 70 mg/dL: in the trial that tested it after stroke, 8.5% had a major vascular event against 10.9% with a goal of 90 to 110 (hazard ratio 0.78, 95% CI 0.61 to 0.98)[@Amarenco2020]. On 80 mg he reached 58 by Day 90."),
"lpa": same("low", "Inherited, and worth one measurement in a lifetime, above all in a family where a brother had a heart attack at 60. Low here. It changes nothing this week.", { rphase: 4, when: "Day 4 · 09:00" }),
"a1c": lab("core", 4, "Day 1 · 07:00", [["Hemoglobin A1c", "7.4%", "< 5.7 (goal with diabetes: ≤ 7 for most)", "H"], ["Two months ago, outside", "7.6%", "", ""]],
  "Fair control on metformin alone. A goal of 7% or less suits most people after a stroke[@Kleindorfer2021]. Nothing to change in the hospital: 6.9% on Day 90, after three months of walking."),
"insulin-cpep": lab("low", 4, "Day 3 · 09:00", [["Insulin", "14 µIU/mL", "2–25", ""], ["C-peptide", "2.9 ng/mL", "0.8–3.9", ""], ["Glucose, same tube", "133 mg/dL", "", ""]], "The test asks why a sugar is low. His never was."),
"tsh": same("reasonable", "Sent because of the rhythm: an overactive thyroid is a cause that can be treated. 1.9, normal.", { rphase: 4, when: "Day 1 · 11:00", result: { rows: [["TSH", "1.9 mIU/L", "0.45–4.50", ""]] } }),
"b12": lab("low", 4, "Day 2 · 11:00", [["Vitamin B12", "388 pg/mL", "232–1,245", ""]], "Nine years of metformin can lower it, so his family doctor should check it now and then. It has nothing to do with this morning."),
"esr": lab("low", 3, "Day 0 · 08:30", [["ESR", "14 mm/h", "< 20 (rises with age)", ""]], "The cheap question about giant cell arteritis, a rare cause of stroke after 50. His temporal arteries are soft and he has no headache.", { ev: ["no_infection_in_labs"] }),
"crp": lab("low", 3, "Day 0 · 08:20", [["CRP", "3.1 mg/L", "< 5.0", ""]], "Normal. Together with 36.7 °C and clean fingernails it makes an infected heart valve very unlikely.", { ev: ["no_infection_in_labs"] }),
"pct": same("low", "He has no fever and no infection to look for.", { rphase: 3, when: "Day 0 · 08:40", ev: ["no_infection_in_labs"] }),
"nfl": lab("low", 4, "Day 6", [["Neurofilament light chain, serum", "96 pg/mL", "Range for his age: up to about 25", "H"], ["Z-score for age and BMI", "+3.9", "< +1.5", "H"]], "Damaged nerve fibers release it, so it is raised after every stroke. The MRI has already measured the damage, in milliliters and in place."),
"gfap-blood": lab("low", 3, "Day 0 · 08:30", [["GFAP", "61 pg/mL", "< 30 (assay-specific)", "H"], ["UCH-L1", "412 pg/mL", "< 360 (assay-specific)", "H"]], "Built to decide who needs a CT after a blow to the head. He has had his CT. The question whether such a test could tell a bleed from a clot in the ambulance is still being studied."),
"csf-nfl": same("low", "It would need a needle in the back, for a number that the MRI has made unnecessary.", { rphase: 4, when: "Not collected", result: { text: "Not collected. No spinal fluid was taken in this case." } }),
});

/* ================================================================ drugs, urine, infection, antibodies */
Object.assign(I, {
"uds": same("low", "Cocaine and amphetamines cause strokes at any age, and asking costs little. Negative at 11:00, when he first passed urine. Nothing waited for it.", { rphase: 3, when: "Day 0 · 11:00", ev: ["tox_screen_negative"] }),
"uds-confirm": same("low", "The first screen was negative, so there is nothing to confirm.", { rphase: 4, when: "Day 3" }),
"fentanyl-u": lab("low", 3, "Day 0 · 11:00", [["Fentanyl screen, urine", "Positive", "Negative", "A"]], "It found the 25 mcg that anesthesia gave him twice, at 08:08 and 08:22. A test taken after a procedure tests the procedure. Before it, his pupils were 3 mm and he breathed 18 times a minute."),
"etoh": same("low", "Below 10. His last beer was on Sunday.", { rphase: 3, when: "Day 0 · 07:50", ev: ["tox_screen_negative"] }),
"ua": same("low", "The trap in the word “disoriented.” A positive strip at 67 is common and would have sent someone after his bladder. It is clean, and he is aphasic, not confused.", { rphase: 3, when: "Day 0 · 11:00", ev: ["no_infection_in_labs"] }),
"ucx": same("low", "No fever, no symptoms, a clean strip. A culture could only find something that should not be treated.", { rphase: 4, when: "Day 2" }),
"bcx": same("low", "Send them before anything else when a stroke comes with fever, a new murmur or spots under the nails. He has none of the three.", { rphase: 4, when: "Day 1 (24 hours), final Day 5", ev: ["blood_culture_negative"] }),
"syph": same("low", "A cheap question when nothing explains a stroke. Here something does.", { rphase: 4, when: "Day 1 · 12:00" }),
"hiv": same("low", "Everyone deserves one test in a lifetime. It does not explain this stroke.", { rphase: 4, when: "Day 1 · 12:00" }),
"chagas": same("reasonable", "Few of us think of it. The parasite is caught in rural Latin America, often in childhood, and decades later it can damage the heart: infected people had about twice the odds of a stroke in pooled studies (odds ratio 2.10, 95% CI 1.17 to 3.78)[@Cardoso2014]. Ask where he grew up, and in what kind of house. Negative.", { rphase: 4, when: "Day 6" }),
"ana": same("low", "No rash, no joints, no kidney disease. A weakly positive result, common at his age, would have started a hunt.", { rphase: 4, when: "Day 3" }),
"anca": same("low", "Vasculitis of the small vessels does not close one large artery in one night.", { rphase: 4, when: "Day 4" }),
"lp": mix(lab("harm", 3, "Day 0 · 07:35 to 08:20",
  [["Position", "Left side; he could not curl up when asked", "", ""], ["Needle", "22 G atraumatic, L3–L4, second attempt", "", ""], ["Opening pressure", "16 cm H₂O", "10–25", ""], ["Appearance", "Clear, colorless", "", ""], ["White cells and red cells", "1 and 4 per µL", "0–5 and 0", ""], ["Protein, glucose", "46 mg/dL, 88 mg/dL (blood 152)", "15–45; > 60% of blood", ""]],
  "Normal fluid, as expected. The price was 49 minutes. Behind a blocked large artery the infarct grows by 5.4 mL an hour on average[@Pensato2025]: more than 4 mL of brain, for an answer that nobody needed.",
  { ev: ["csf_no_pleocytosis"] }), Object.assign({ result: { text: "COURSE: The angiography team waited. The artery was opened at 09:30 instead of 08:41. Because of the hole in his back, no clot-dissolving drug could have been given if the catheter had failed." } },
  stop("Dr. I. Novak: which result of the fluid would change the next hour? No fever, a soft neck, no headache. It takes 45 minutes that he does not have, and a fresh hole beside the spinal canal closes the door to a clot-dissolving drug and delays every blood thinner. What are you afraid of missing?"))),
"lp-fluoro": mix(rep("harm", 4, "Day 0 · 14:00", "TECHNIQUE: Lumbar puncture under X-ray guidance, L3–L4, first attempt.\n\nFINDINGS: Clear fluid, opening pressure 15 cm H₂O. White cells 1, red cells 2 per µL. Protein 44 mg/dL.\n\nCOURSE: On his back for four hours afterwards, a second time that day. The first blood thinner was put off by a day.\n\nIMPRESSION: Normal spinal fluid.",
  "Normal, and one more day without protection against the next clot.", { ev: ["csf_no_pleocytosis"] }),
  stop("Radiology: we can do it. He has no fever, no stiff neck and no headache, and he will need a blood thinner soon. What is the question?")),
"lp-lvp": undone("low", "Neurology: this test drains fluid to see whether a slow walk gets faster. He walked two miles yesterday.", "For normal-pressure hydrocephalus.", { rphase: 3, when: "Day 0 · 10:00" }),
"csf-cells": same("low", "Only if someone puts a needle in his back, and nobody should today. There is no fever, no stiff neck and no headache.", { rphase: 3, when: "Day 0 · 09:00", ev: ["csf_no_pleocytosis"] }),
"csf-prot": same("low", "A question without a question behind it.", { rphase: 3, when: "Day 0 · 09:00" }),
"csf-glu": lab("low", 3, "Day 0 · 09:00", [["Glucose, CSF", "88 mg/dL", "> 60% of blood", ""], ["Glucose, blood, same hour", "152 mg/dL", "", ""]], "Read it beside the blood sugar: 88 against 152 is normal for a man with diabetes."),
"csf-hsv": same("low", "Herpes encephalitis steals words over days, with fever and confusion. This came in one night, with 36.7 °C.", { rphase: 4, when: "Day 1 · 09:00", ev: ["csf_no_pleocytosis"] }),
"csf-me": same("low", "A panel for meningitis. His neck is soft and his temperature normal.", { rphase: 3, when: "Day 0 · 10:00", ev: ["csf_no_pleocytosis"] }),
"csf-xantho": same("low", "It looks for old blood after the worst headache of a life. He had no headache.", { rphase: 3, when: "Day 0 · 10:00" }),
});

/* ================================================================ CT: head, arteries, perfusion */
const CTF = ["- No hemorrhage in the brain, in the ventricles or over the surface.",
  "- Left middle cerebral artery: the first segment is dense over 12 mm, 52 HU (blood elsewhere 38 HU), clearly denser than its partner on the right.",
  "- Left insula: the gray ribbon is lost, 23 HU (right side 29 HU). Left lentiform nucleus: faint, 29 HU (right side 32 HU), its outer edge blurred.",
  "- Caudate head, internal capsule and the six cortical regions of the same territory keep their gray-white border. ASPECTS 8 of 10."].join("\n");
const CTAF = ["- Left middle cerebral artery: stops abruptly in its first segment (M1), 12 mm beyond the end of the internal carotid artery. No contrast inside or just beyond the clot.",
  "- Beyond it the branches (M2) fill backward, over the surface, from the anterior and posterior cerebral arteries. More than half of the territory is reached: good collaterals.",
  "- Left anterior cerebral artery, right anterior circulation, vertebral, basilar and posterior cerebral arteries: normal."].join("\n");
const NECKF = ["- Carotid arteries in the neck: calcified plaque at both bifurcations, stenosis below 50% on both sides (NASCET). No flap, no tapering, no double lumen.",
  "- Vertebral arteries open on both sides.",
  "- Aortic arch normal, three branches, no sharp angle at the origin of the left common carotid artery."].join("\n");
const CTPF = ["- Blood flow below 30% of the other side: 14 mL, in the left insula, lentiform nucleus and corona radiata.",
  "- Tmax above 6 seconds: 118 mL, most of the territory of the left middle cerebral artery.",
  "- Mismatch 104 mL, ratio 8.4. Outside the core the blood volume is kept.",
  "- Right hemisphere normal. He lay still; the curves are good."].join("\n");
const EV_CT = ["ct_no_blood", "ct_no_mass_effect", "ct_hyperdense_artery", "ct_insular_ribbon_loss", "ct_lentiform_obscuration", "ct_aspects_ge_6"];
const EV_NECK = ["cta_no_flow_limiting_cervical_stenosis", "cta_no_dissection_signs", "cta_arch_normal"], EV_CTA = ["cta_m1_occlusion", "cta_good_collaterals"].concat(EV_NECK);
Object.assign(I, {
"ct-head": mix(rep("core", 2, "Day 0 · 07:21",
  "FIRST READ: 07:24, at the console, radiology resident: “No blood, no mass.”\n\nTECHNIQUE: CT of the head without contrast, thin slices with 3 mm axial, coronal and sagittal reformats. He moved his head once; slices 8 to 10 were repeated.\n\nCOMPARISON: None.\n\nFINDINGS:\n" + CTF + "\n- No swelling: sulci and cisterns open, midline in place. No old infarct. Right hemisphere, brainstem and cerebellum normal.\n- Orbits: no metal. Skull and sinuses unremarkable.\n\nIMPRESSION:\n- No hemorrhage.\n- Dense left middle cerebral artery: a clot until shown otherwise.\n- Early infarct in the left insula and lentiform nucleus, ASPECTS 8.\n\nFINAL READ: 07:52, Dr. T. Feld, neuroradiology. Called to the stroke team, who had the arteries on the screen by then.",
  "The first read answered the question on the form: blood, yes or no. The rest was on the same slices: a bright line on the left, a missing ribbon in the insula. Eight of ten regions still look healthy more than eight hours after he was last known well, and that is the first sign that the clock may be wrong about him.",
  { look: true, abn: true, ev: EV_CT }),
  { result: see("ct", "k_ct"), interp: { read: "Blood first. Then compare left with right: the artery behind the eye socket, the thin gray ribbon of the insula, the outline of the lentiform nucleus. Narrow the window (about 40 wide) and the early signs come out.",
    means: "A dense artery has a specificity of 95% and a sensitivity of 52% for a blocked one: if you see it, believe it; if you do not, you know nothing[@Mair2015]. ASPECTS starts at 10 and loses a point for each region that has gone faint. Around the cut-off of 7, two readers agree only moderately (kappa 0.53)[@Gupta2012]." } }),
"ct-head-w": rep("low", 2, "Day 0 · 07:25",
  "TECHNIQUE: CT of the head after intravenous contrast only.\n\nCOMPARISON: None.\n\nFINDINGS:\n- The first segment of the left middle cerebral artery does not fill. Its branches fill late.\n- Left insula and left lentiform nucleus are faint.\n- No mass, no abnormal enhancement, no swelling.\n- A thin layer of blood cannot be excluded: contrast is white as well.\n\nIMPRESSION:\n- Signs of a fresh infarct and of a blocked left middle cerebral artery.\n- Hemorrhage not excluded on these images. CT without contrast and CT angiography are advised.",
  "Contrast hides the one thing the first CT must exclude. Plain first, then the arteries, on the same table.",
  { abn: true, ev: ["ct_insular_ribbon_loss", "ct_lentiform_obscuration", "ct_aspects_ge_6", "ct_no_mass_effect"] }),
"ct-head-wwo": mix(rep("low", 2, "Day 0 · 07:25",
  "TECHNIQUE: CT of the head before and after intravenous contrast.\n\nCOMPARISON: None.\n\nFINDINGS:\n" + CTF + "\n- After contrast the first segment of the left middle cerebral artery does not fill. No mass, no abnormal enhancement.\n- No swelling, midline in place.\n\nIMPRESSION:\n- No hemorrhage.\n- Early infarct in the left insula and lentiform nucleus, ASPECTS 8, with a dense, blocked left middle cerebral artery. CT angiography is advised.",
  "The plain half says everything that this examination can say. The contrast half is a poor substitute for CT angiography, which shows the arteries from the heart to the top of the head for the same injection.",
  { abn: true, ev: EV_CT }), { result: see("ct", "k_ct") }),

"cta-hn": mix(rep("core", 2, "Day 0 · 07:27",
  "TECHNIQUE: CT angiography from the aortic arch to the top of the head, 70 mL iohexol 350 through the left elbow, thin slices with thick-slab projections.\n\nCOMPARISON: CT head of 07:21.\n\nFINDINGS:\n" + CTAF + "\n" + NECKF + "\n- Veins and sinuses open where included. Lung tops clear.\n\nIMPRESSION:\n- Blocked left middle cerebral artery, first segment (M1), with good collaterals.\n- Mild plaque in both carotid arteries, below 50%. No dissection. Straight way up for a catheter.\n- Shown to neurology at the console; neurointerventional team called at 07:33.",
  "This picture ends the discussion that the page began. The page offered an admission; the artery offers a treatment. It was added by phone at 07:16 and cost six minutes on the same table. The neck is part of the answer: no tight stenosis and no tear, so the clot came from somewhere else.",
  { look: true, abn: true, ev: EV_CTA }),
  { result: see("cta", "k_cta"), interp: { read: "Follow each large artery from the arch upward and look for the place where it stops. Then look beyond it: how many branches still fill, and from which side?",
    means: "The plain CT misses about half of the blocked arteries[@Mair2015], and no bedside score replaces this picture: at the best cut-off at least one in five is missed[@Heldner2016]. In a late-window trial, collateral flow on this scan was enough to choose patients for treatment (common odds ratio for a better outcome 1.67, 95% CI 1.20 to 2.32)[@Olthuis2023]." } }),
"cta-head": mix(rep("reasonable", 2, "Day 0 · 07:27",
  "TECHNIQUE: CT angiography of the head with intravenous contrast.\n\nCOMPARISON: CT head of 07:21.\n\nFINDINGS:\n" + CTAF + "\n- Veins and sinuses open.\n- The neck and the arch are outside the field.\n\nIMPRESSION: Blocked left middle cerebral artery, first segment (M1), with good collaterals. The cause and the way up for a catheter cannot be judged without the neck.",
  "It finds the blocked artery and leaves two questions open that the same injection could have answered: is the carotid artery narrow or torn, and can a catheter get up there?",
  { abn: true, ev: ["cta_m1_occlusion", "cta_good_collaterals"] }), { result: see("cta", "k_cta") }),
"cta-neck": mix(rep("low", 2, "Day 0 · 07:27",
  "TECHNIQUE: CT angiography of the neck with intravenous contrast, from the aortic arch to the base of the skull.\n\nCOMPARISON: None.\n\nFINDINGS:\n" + NECKF + "\n- Top edge of the field: the end of the left internal carotid artery is open; the left middle cerebral artery fills for about 12 mm, then seems to stop.\n\nIMPRESSION: Mild plaque, no stenosis above 50%, no dissection. Possible blockage of the left middle cerebral artery at the edge of the images: CT angiography of the head is advised now.",
  "Half of the order. The trouble is in the head, at the very edge of a neck scan.", { abn: true, ev: EV_NECK })),

"ctp": mix(rep("core", 2, "Day 0 · 07:31",
  "TECHNIQUE: CT perfusion of the brain, 40 mL iohexol 350, automatic maps. On the screen at 07:36.\n\nCOMPARISON: CT and CT angiography of the same visit.\n\nFINDINGS:\n" + CTPF + "\n\nIMPRESSION: Small core with a large area of delayed blood flow behind the blocked left middle cerebral artery (target mismatch).",
  "118 mL of brain is hungry and 14 mL is lost: for every milliliter gone, seven are waiting. Seen by the clock he is late; seen by the tissue he is early. He fits both trials of late treatment, DAWN and DEFUSE 3.",
  { look: true, abn: true, ev: ["ctp_target_mismatch"] }),
  { result: Object.assign({ rows: [["Core (blood flow < 30%)", "14 mL", "0", "A"], ["Delayed flow (Tmax > 6 s)", "118 mL", "0", "A"], ["Mismatch volume", "104 mL", "0", "A"], ["Mismatch ratio", "8.4", "", ""]] }, see("ctp", "k_ctp")),
    interp: { read: "Two numbers. Blood flow under 30% of the other side estimates tissue that is already lost: the core. Tmax above 6 seconds marks tissue that the blood reaches late and that will be lost if nothing happens. The difference is what can still be saved.",
      means: "DEFUSE 3 asked for a core under 70 mL, a ratio of 1.8 or more and at least 15 mL to save. DAWN asked, under the age of 80 with a stroke scale of 10 or more, for a core under 31 mL[@Moshayedi2020]. It is an estimate, and each program draws its own lines. Without a perfusion scan a late patient can still be chosen: in 1,604 patients treated after 6 to 24 hours, those selected by plain CT did as well as those selected by perfusion (adjusted odds ratio for independence 0.90, 95% CI 0.70 to 1.16)[@Nguyen2022]." } }),
"cta-ctp": mix(rep("core", 2, "Day 0 · 07:21 to 07:36",
  "TECHNIQUE: CT of the head without contrast, CT angiography from the arch to the top of the head, CT perfusion. One visit, 15 minutes, 110 mL iohexol 350.\n\nCOMPARISON: None.\n\nFINDINGS, PLAIN CT:\n" + CTF + "\n\nFINDINGS, ARTERIES:\n" + CTAF + "\n- Neck: calcified plaque at both carotid bifurcations, below 50%. No dissection. Normal arch.\n\nFINDINGS, PERFUSION:\n" + CTPF + "\n\nIMPRESSION:\n- No hemorrhage. ASPECTS 8.\n- Blocked left middle cerebral artery, first segment (M1), good collaterals.\n- Core 14 mL, mismatch 104 mL, ratio 8.4 (target mismatch).",
  "The three questions of a stroke alert on one table: is it blood, is an artery closed, is there brain to save? The ED’s order set for “more than 6 hours” asks only the first.",
  { look: true, abn: true, ev: EV_CT.concat(EV_CTA, ["ctp_target_mismatch"]) }), { result: see("cta", "k_ct", "k_cta", "k_ctp") }),

"ctv": rep("low", 2, "Day 0 · 07:40",
  "TECHNIQUE: CT venography of the head.\n\nFINDINGS:\n- All sinuses, both internal jugular veins and the deep veins fill completely.\n- Included by the timing of the contrast: the left middle cerebral artery fills late and from its far end.\n\nIMPRESSION: No clot in the veins. See CT angiography for the arteries.",
  "A blocked vein brings headache, seizures and swelling that does not respect the territory of one artery. He has none of these.", { ev: ["cvt_venogram_normal"] }),
"cta-aorta": mix(rep("low", 2, "Day 0 · 07:45",
  "TECHNIQUE: CT angiography of the chest, abdomen and pelvis.\n\nFINDINGS:\n- Aorta of normal width from the root to its division. No flap, no blood in the wall, no aneurysm.\n- Origins of the arch branches open. Both kidneys enhance normally.\n- No clot in the pulmonary arteries as far as this timing shows. Lungs clear.\n\nIMPRESSION: No aortic dissection.",
  "CT angiography of the head and neck already includes the arch, and the arch is normal. No chest pain, equal pulses, 4 mmHg between the arms.", { ev: ["cta_arch_normal"] }),
  check("Radiology: the CT angiography of the head and neck shows the arch as well. This adds a second dose of contrast and ten minutes on the table. Is there chest pain, or a missing pulse?")),
"cta-chest": same("low", "Out of breath on his daughter’s stairs last Sunday: a fair thought. He is at 96% on air with a heart rate of 84, and a clot in the lung does not take away words.", { rphase: 3, when: "Day 0 · 11:30" }),
"ct-cap": same("low", "A hidden cancer can cause strokes, usually several at once in different arteries, with weight loss and a very high D-dimer. He has weighed the same since he retired.", { rphase: 4, when: "Day 2 · 14:00" }),
"ct-orbits": same("reasonable", "The question comes from 1994: a metal splinter in the left eye. No metal here. The head CT had already shown the same, because the orbits are on it.", { rphase: 3, when: "Day 0 · 08:10" }),
"xr-orbits": same("reasonable", "The usual gate before an MRI when someone has had metal in the eye. No metal. The head CT of 07:21 had already cleared both orbits, so the film was not needed.", { rphase: 3, when: "Day 0 · 11:15" }),
"ct-c": same("low", "He did not fall and his neck is soft. Nothing asks for it.", { rphase: 2, when: "Day 0 · 07:40" }),
"cor-cta": rep("low", 4, "Week 8",
  "TECHNIQUE: ECG-gated CT angiography of the coronary arteries.\n\nFINDINGS:\n- Calcium score 96.\n- Mild plaque in the left anterior descending artery, below 30%. Other vessels smooth.\n- Left atrium enlarged. No filling defect in its appendage on the late images.\n\nIMPRESSION: Mild coronary plaque without a stenosis.",
  "He has no chest pain and his troponin was flat. A little plaque is expected at 67 with diabetes, and he already takes the treatment for it. It would not be a reason to add aspirin to apixaban."),
"cxr-port": rep("low", 3, "Day 0 · 10:20",
  "TECHNIQUE: One portable view, sitting.\n\nFINDINGS:\n- Lungs clear. No sign of aspiration.\n- Heart at the upper limit of normal for a portable film.\n- No effusion, no pneumothorax.\n\nIMPRESSION: No acute disease of the chest.",
  "Useful as a baseline in a man who coughs on water. It must never come between the door and the scanner.", { ev: ["no_infection_in_labs"] }),
"cxr": rep("low", 4, "Day 2 · 10:00",
  "TECHNIQUE: Two views, standing.\n\nFINDINGS:\n- Lungs clear, no infiltrate.\n- Heart slightly enlarged, mostly the left atrium.\n\nIMPRESSION: No pneumonia. Slightly enlarged heart.",
  "Two days after he failed the water screen the lungs are clean. The echocardiogram measures the heart better."),
});

/* ================================================================ ultrasound, catheter, legs and lungs */
Object.assign(I, {
"carotid": mix(lab("low", 4, "Day 1 · 14:00",
  [["Peak systolic velocity, right ICA", "88 cm/s", "< 180 (< 50% stenosis)", ""], ["Peak systolic velocity, left ICA", "94 cm/s", "< 180 (< 50% stenosis)", ""], ["ICA/CCA ratio, right and left", "1.1 and 1.2", "< 2.0", ""], ["Plaque", "Mild, calcified, both bifurcations", "", "A"], ["Vertebral arteries", "Forward flow on both sides", "Forward", ""]],
  "The same arteries that CT angiography showed on Day 0, a day later and in less detail. Ordered out of habit on many stroke units."),
  { result: { text: "IMPRESSION: Mild plaque on both sides, stenosis below 50%." } }),
"angio-brain": mix(rep("low", 3, "Day 0 · 08:24",
  "TECHNIQUE: Right femoral artery. Injection of the left internal carotid artery, before and after treatment.\n\nCOMPARISON: CT angiography of 07:27.\n\nFINDINGS:\n- 08:24: the left middle cerebral artery ends in its first segment (M1) with a curved edge. The anterior cerebral artery fills well and feeds the upper branches backward, late.\n- 08:41: trunk and both divisions open. One small branch behind stays slow.\n- No stenosis where the clot had been. No tear, no leak, no spasm that needed treatment.\n- Left carotid artery in the neck: mild plaque.\n\nIMPRESSION: Blocked left middle cerebral artery, open after treatment (eTICI 2c).",
  "Nobody orders this picture alone here. It is the first minute of the treatment: if the artery is blocked, the catheter that shows it is the catheter that opens it.",
  { abn: true, ev: ["cta_m1_occlusion", "dsa_no_residual_stenosis"] }),
  Object.assign({ result: see("dsa", "k_dsa") }, check("Neurointerventional team: a catheter in the neck is not a first test. Show us a CT without blood and a CT angiogram with a target, ten minutes for both, and we come for the whole job."))),
"venogram": same("low", "The veins are open on every scan that shows them.", { rphase: 4, when: "Day 3" }),
"us-temporal": same("low", "No headache, soft temporal arteries, an ESR of 14. Giant cell arteritis rarely closes an artery inside the skull.", { rphase: 4, when: "Day 1 · 15:00" }),
"us-dvt": same("low", "Both calves measure 37 cm and nothing hurts. A clot in the leg reaches the brain only through a hole in the heart, and the monitor has given a better answer.", { rphase: 4, when: "Day 1 · 14:30", ev: ["no_dvt_signs"] }),
"us-dvt-arm": same("low", "The weak arm is limp, not swollen.", { rphase: 4, when: "Day 1 · 14:45" }),
"mrv-pelvis": same("low", "A search for the source of a clot that crosses a hole in the heart, in young people with no other cause.", { rphase: 4, when: "Day 3" }),
"vq": same("low", "He breathes well on room air. The raised D-dimer comes from the clot in his head.", { rphase: 4, when: "Day 1 · 16:00" }),
});

/* ================================================================ MRI. The scan that was made: Day 1, 09:20 */
const MRF = "- Left insula, left lentiform nucleus and left corona radiata: one area, bright on diffusion and dark on the ADC map, 18 mL.\n- FLAIR and T2: bright inside the same borders and nowhere else.\n- No blood on susceptibility-weighted images, inside the infarct or elsewhere.\n- The cortex above and below the insula is spared: the tissue that was at risk yesterday is alive.\n- No older infarct. No swelling, midline in place.";
const MRI1 = "MRI of Day 1, about 24 hours after the artery was opened.";
const EV_MRI = ["mri_dwi_territorial_L_mca", "mri_small_infarct", "mri_dwi_single_territory"];
const seeM = () => see("mri", "k_mri");
/* the same brain under another protocol */
const mr = (tech, extra, imp, here, o) => mix(rep("low", 4, "Day 1 · 09:20", "TECHNIQUE: " + tech + "\n\nCOMPARISON: CT of Day 0.\n\nFINDINGS:\n" + MRF + (extra ? "\n" + extra : "") + "\n\nIMPRESSION: " + imp, here, { abn: true, ev: EV_MRI }), mix({ result: seeM() }, o));
Object.assign(I, {
"mri-brain-wo": mix(rep("core", 4, "Day 1 · 09:20",
  "TECHNIQUE: MRI of the brain without contrast: diffusion with ADC, FLAIR, susceptibility-weighted, T2 and T1. Orbits cleared of metal on the CT of Day 0.\n\nCOMPARISON: CT and CT perfusion of Day 0.\n\nFINDINGS:\n" + MRF + "\n- Left middle cerebral artery: normal flow void in the first segment and in both divisions.\n\nIMPRESSION:\n- Fresh infarct of 18 mL in the left insula, lentiform nucleus and corona radiata.\n- No hemorrhage.\n- Open left middle cerebral artery.",
  "On Day 1 this is the right scan: 18 mL and no blood set the day for the blood thinner. At 07:10 on Day 0 it was the right scan at the wrong time. It would have confirmed at 10:30 what CT angiography showed at 07:27. Of the 118 mL that were at risk, 100 were saved.",
  { abn: true, ev: EV_MRI }),
  { result: seeM(), interp: { read: "Diffusion shows the infarct within minutes, FLAIR only after some hours, susceptibility-weighted images show the smallest bleed.",
    means: "About a day after an artery was opened somebody must look for blood before the first blood thinner. MRI or plain CT can do that; MRI also measures the infarct, and its size sets the date." } }),
"mri-dwi": mix(rep("timing", 4, "Day 1 · 09:20",
  "TECHNIQUE: Rapid MRI, 6 minutes: diffusion with ADC, FLAIR, susceptibility-weighted images.\n\nCOMPARISON: CT of Day 0.\n\nFINDINGS:\n" + MRF + "\n\nIMPRESSION: Fresh infarct of 18 mL in the left insula, lentiform nucleus and corona radiata. No hemorrhage.",
  "“Rapid” is the scan, not the way to it: the safety form, the metal question, the transfer to another table, 20 to 40 minutes in all. In a stroke found on waking, a lesion that is bright on diffusion and still dark on FLAIR can open the way to a clot-dissolving drug[@Thomalla2018]. He had a better way, and it was thirty minutes off.",
  { abn: true, ev: EV_MRI }), { result: seeM() }),
"mri-brain-wwo": mr("MRI of the brain before and after gadolinium: diffusion with ADC, FLAIR, susceptibility-weighted, T2, T1.", "- After contrast: a few bright surface vessels over the left insula, usual on the first days. No mass, no ring.",
  "Fresh infarct of 18 mL in the left insula, lentiform nucleus and corona radiata. No hemorrhage, no mass.", "Contrast answers questions about tumor, abscess and inflammation. A stroke that followed one artery and healed with it does not raise them.", { ev: EV_MRI.concat(["mri_no_enhancing_lesion"]) }),
"mri-ms": mr("MRI of the brain, multiple sclerosis protocol, before and after gadolinium.", "- No lesion of demyelinating shape or place. No enhancement of a plaque.",
  "Fresh arterial infarct of 18 mL on the left. Nothing to suggest demyelination.", "The question on this order form does not belong to a man of 67 who lost his words overnight.", { ev: EV_MRI.concat(["mri_no_enhancing_lesion"]) }),
"mri-epi": mr("MRI of the brain, epilepsy protocol, without contrast.", "- Hippocampi equal and normal. No old scar, no malformation of the cortex.",
  "Fresh infarct of 18 mL on the left. No other source of seizures.", "He had no seizure. The new scar could cause one some day, and then this protocol has its time."),
"mri-epi-wwo": mr("MRI of the brain, epilepsy protocol, before and after gadolinium.", "- Hippocampi equal and normal. No enhancing lesion.",
  "Fresh infarct of 18 mL on the left. No other source of seizures.", "He had no seizure, and contrast adds nothing.", { ev: EV_MRI.concat(["mri_no_enhancing_lesion"]) }),
"mri-nav": mr("MRI of the brain with contrast for surgical navigation, 1 mm.", "- No surgical target.", "Fresh infarct of 18 mL on the left. Nothing to operate on.", "Made to steer an operation. None is planned.", { ev: EV_MRI.concat(["mri_no_enhancing_lesion"]) }),
"mri-pit": mr("Thin MRI slices through the pituitary gland, before and after gadolinium. Diffusion, FLAIR and susceptibility-weighted images of the whole brain in the same session.", "- Pituitary gland, stalk and optic chiasm normal.", "Normal pituitary gland. Whole-brain images: fresh infarct of 18 mL on the left.", "A pituitary bleed takes sight and eye movements, not words."),
"mri-iac": mr("Thin MRI slices through the inner ear canals, before and after gadolinium. Diffusion, FLAIR and susceptibility-weighted images of the whole brain in the same session.", "- Hearing and facial nerves normal on both sides.", "Normal nerves. Whole-brain images: fresh infarct of 18 mL on the left.", "His forehead moves, so the facial nerve is not the problem."),
"mri-cn": mr("High-resolution MRI of the cranial nerves, before and after gadolinium. Diffusion, FLAIR and susceptibility-weighted images of the whole brain in the same session.", "- All cranial nerves normal, no enhancement.", "Normal cranial nerves. Fresh infarct on the left.", "Face, eyes and speech fail here because of the hemisphere. The nerves are the healthy cables below it."),
"mri-orbits": mr("MRI of the orbits before and after gadolinium. Diffusion, FLAIR and susceptibility-weighted images of the whole brain in the same session.", "- Both eyes, optic nerves and muscles normal. No metal artifact on the left.", "Normal orbits. Whole-brain images: fresh infarct of 18 mL on the left.", "The half of the field that he lost was lost in both eyes, so the trouble lay behind the chiasm. A trace of the splinter of 1994 would have shown as a black hole; there is none."),
"mri-csf-flow": mr("MRI with cine images of the spinal fluid flow. Diffusion, FLAIR and susceptibility-weighted images of the whole brain in the same session.", "- Normal flow through the aqueduct and at the base of the skull.", "Normal fluid flow. Fresh infarct on the left.", "It asks about water on the brain. His ventricles are normal."),

"mra-head": rep("low", 4, "Day 1 · 09:35",
  "TECHNIQUE: Time-of-flight MR angiography of the head.\n\nCOMPARISON: CT angiography of Day 0.\n\nFINDINGS:\n- Left middle cerebral artery open: trunk and both divisions. One small branch behind is thin and slow, as at the end of the procedure.\n- No stenosis where the clot had been.\n- Other arteries normal. No aneurysm.\n\nIMPRESSION: Left middle cerebral artery open one day after treatment.",
  "Good news in a picture. The examination had already told it: the stroke scale fell from 17 to 4. On Day 0 it would have shown the blockage too, half an hour later than CT angiography.", { ev: ["dsa_no_residual_stenosis"] }),
"mra-neck": rep("low", 4, "Day 1 · 09:45", "TECHNIQUE: Time-of-flight MR angiography of the neck with fat-saturated T1.\n\nFINDINGS:\n- Both carotid bifurcations: mild plaque, below 50%.\n- No bright crescent in any wall. Vertebral arteries open.\n\nIMPRESSION: No dissection, no stenosis above 50%.",
  "CT angiography had answered it. The bright crescent of a tear takes two or three days to appear anyway.", { ev: ["cta_no_flow_limiting_cervical_stenosis", "cta_no_dissection_signs"] }),
"mra-neck-w": rep("low", 4, "Day 1 · 09:45", "TECHNIQUE: MR angiography from the arch to the base of the skull with gadolinium.\n\nFINDINGS:\n- Normal arch with three branches.\n- Both carotid bifurcations: mild plaque, below 50%. Vertebral arteries open.\n\nIMPRESSION: No stenosis above 50%. No dissection.",
  "The third picture of the same healthy arch and the same mild plaque.", { ev: ["cta_no_flow_limiting_cervical_stenosis", "cta_no_dissection_signs", "cta_arch_normal"] }),
"mrv": same("low", "All sinuses open. A blocked vein would bring headache, seizures and an infarct that ignores the borders of the arteries.", { rphase: 4, when: "Day 1 · 09:50", ev: ["cvt_venogram_normal"] }),
"mrv-w": same("low", "All sinuses open. The infarct follows one artery to the millimeter.", { rphase: 4, when: "Day 1 · 09:50", ev: ["cvt_venogram_normal"] }),
"vwmri": rep("low", 4, "Day 3 · 13:00", "TECHNIQUE: Black-blood T1 images of the arteries at the base of the brain, before and after gadolinium.\n\nFINDINGS:\n- First segment of the left middle cerebral artery: thin, even enhancement of the wall over 15 mm, where the stent retriever was opened.\n- No lopsided plaque in it. All other arteries normal.\n\nIMPRESSION: Expected reaction of the wall after the procedure. No plaque, no vasculitis.",
  "It asks whether a plaque in the wall held the clot. The angiogram had shown a smooth artery, and the monitor a rhythm that makes clots.", { ev: ["no_vessel_wall_disease"] }),
"mrp": rep("low", 4, "Day 1 · 09:55", "TECHNIQUE: MR perfusion with gadolinium.\n\nCOMPARISON: CT perfusion of Day 0.\n\nFINDINGS:\n- No tissue with Tmax above 6 seconds.\n- Low blood volume in the left insula and lentiform nucleus (the infarct).\n- Slightly raised flow in the cortex around it.\n\nIMPRESSION: The area at risk is gone. Normal supply outside the infarct.",
  "Yesterday 118 mL, today none. It confirms what he shows by asking for his dog.", { abn: true }),
"asl": rep("low", 4, "Day 1 · 09:55", "TECHNIQUE: Arterial spin labeling without contrast.\n\nFINDINGS:\n- Raised flow in the cortex around the left insula.\n- Low flow inside the infarct.\n\nIMPRESSION: Reactive high flow after the artery was opened, common in the first days.",
  "High flow around a fresh infarct can also come from a seizure. He has no twitching, and his speech gets better by the hour.", { abn: true }),
"mrs": rep("low", 4, "Day 1 · 10:00", "TECHNIQUE: Proton MR spectroscopy, one voxel in the left lentiform nucleus, one on the right.\n\nFINDINGS:\n- Left: lactate peak, N-acetylaspartate halved, choline not raised.\n- Right: normal.\n\nIMPRESSION: Fresh infarct. Nothing to suggest a tumor.",
  "The chemistry of an infarct, in an infarct. Diffusion had said so in two minutes.", { abn: true }),
"dti": rep("low", 4, "Day 3 · 13:10", "TECHNIQUE: Diffusion tensor imaging with tracking of the motor and language pathways.\n\nFINDINGS:\n- Left motor pathway: passes along the back edge of the infarct in the corona radiata. About a third of its fibers cannot be followed through it.\n- Left arcuate fasciculus: thinner in its front part. Right side normal.\n\nIMPRESSION: Left motor pathway partly interrupted, its main part spared.",
  "A handsome picture of why the hand is slow and will be useful again. The therapist’s peg test says the same: 64 seconds on Day 2, 27 on Day 90.", { abn: true }),
"fmri": rep("low", 4, "Week 8", "TECHNIQUE: Functional MRI while he thinks of words, reads and taps his fingers.\n\nFINDINGS:\n- Words: activity on the left, weaker than usual in front of the infarct, with a share on the right.\n- Tapping with the right hand: left motor cortex and a little of the right.\n\nIMPRESSION: Language on the left, in recovery.",
  "Used to plan an operation close to language. For him it is research: the way he speaks is the measure that counts.", { abn: true }),
"wada": undone("low", "Epilepsy surgery: this test puts one hemisphere to sleep to find out where language lives. We know where his lives.", "He lost his speech with a lesion on the left, in both of his languages. That settles the question.", { rphase: 3 }),
});

/* he cannot answer the safety form: every magnet asks first */
["mri-brain-wo", "mri-dwi", "mri-brain-wwo", "mri-ms", "mri-epi", "mri-epi-wwo", "mri-nav", "mri-pit", "mri-iac", "mri-cn", "mri-orbits", "mri-csf-flow", "mra-head", "mra-neck", "mra-neck-w", "mrv", "mrv-w", "vwmri", "mrp", "asl", "mrs", "dti", "fmri"].forEach(k => {
  I[k] = Object.assign({}, I[k], { alert: { level: "caution",
    text: "MRI safety desk: he cannot answer our form, and his wife says that a metal splinter was taken out of his left eye in 1994. Nobody goes into the magnet before an X-ray or a CT has cleared both orbits. Our first free slot is 10:30. What do you have to know before then?",
    byPhase: {
      2: { text: "MRI safety desk: the head CT shows both orbits, so ask the radiologist to look there for metal. Then he changes tables, 20 to 40 minutes in all. Which of your questions is still open after the pictures you have?" },
      3: { text: "MRI safety desk: the head CT has cleared both orbits, and his wife has answered the form. He has a place tomorrow at 09:20. Tonight it means forty minutes away from the monitor and the neuro checks. What cannot wait until the morning?" },
      4: { text: "" } } } });
});

/* ================================================================ nuclear medicine, EEG, nerves, sleep, thinking */
const EEGT = "FINDINGS:\n- Right hemisphere: 9 Hz rhythm at the back, blocks when he opens his eyes.\n- Left hemisphere: slow waves of 2 to 5 Hz without a pause, most over the temporal and central regions. The rhythm at the back is lower than on the right.\n- No spikes, no periodic or rhythmic discharges, no seizures.\n\nIMPRESSION: Slowing over the left hemisphere, which fits the known injury below it. No sign of seizures.\n\nNOTE FOR THE TEAM: An injured hemisphere is slow, whatever injured it. This tracing changes nothing that you do today. Call us if he twitches, stares, or gets worse without a reason on the scan.";
const eegE = { abn: true, ev: ["eeg_no_epileptiform", "eeg_focal_slowing_only"], result: { trace: { type: "eeg", opts: { pattern: "focal-slowing", side: "L", label: "EEG page" } } } };
const eg = (when, rph, tech, here, o) => mix(rep("low", rph, when, "TECHNIQUE: " + tech + "\n\n" + EEGT, here, eegE), o);
Object.assign(I, {
"eeg": eg("Day 0 · 11:40", 3, "EEG with 21 electrodes, 30 minutes, awake, at the bedside in the neuro ICU.", "An injured hemisphere is slow, whatever injured it. The EEG is for the patient who swings, twitches, or stays worse than his scan explains. He does none of these."),
"eeg-rapid": mix(eg("Day 0 · 10:40", 3, "Headband with 10 electrodes, 60 minutes, at the bedside in the neuro ICU. Automatic seizure burden 0%.", "Six minutes to put on, at a moment when six minutes are one more slice of brain. A seizure explains his picture badly: no jerks, clean tongue, dry bed, eyes toward the lesion. And a blocked artery has to be excluded first in any case."),
  check("EEG technologist: I can have the headband on in six minutes. The scanner is free now. Which of the two goes first?")),
"ceeg": eg("Day 0 · 12:00 to Day 1 · 12:00", 4, "Video EEG for 24 hours, 21 electrodes.", "Twenty-four hours of slowing that got a little faster toward morning. For a patient who stays drowsy or swings without a reason, this is the right test."),
"eeg-ext": eg("Day 2 · 10:00", 4, "EEG with 21 electrodes, 75 minutes, awake and asleep.", "Longer, with the same answer."),
"eeg-sd": eg("Day 3 · 08:00", 4, "EEG after a short night, 45 minutes.", "Keeping a man awake two nights after a stroke, to look for something that nothing suggests."),
"eeg-24": eg("Week 3", 4, "Ambulatory EEG, 24 hours at home.", "For spells that keep coming back at home. He has none."),
"emu": eg("Week 6", 4, "Five days of video EEG in the epilepsy unit. No events.", "Five days in a hospital bed, for seizures that he never had."),
"meg": mix(rep("low", 4, "Week 8", "TECHNIQUE: Magnetoencephalography, 60 minutes, laid over the MRI.\n\nFINDINGS: Slow activity over the left temporal and central regions. No spikes.\n\nIMPRESSION: Slowing over the known infarct.", "A tool for planning epilepsy surgery."), { abn: true, ev: ["eeg_no_epileptiform", "eeg_focal_slowing_only"] }),
"spect-perf": rep("low", 4, "Day 3", "TECHNIQUE: SPECT of cerebral blood flow at rest.\n\nFINDINGS:\n- No uptake in the left insula and lentiform nucleus.\n- Slightly raised uptake in the cortex around them.\n\nIMPRESSION: Small infarct on the left. Good supply around it.", "Blurred, slow and radioactive, and the same answer as the MRI.", { abn: true }),
"pet-fdg-brain": rep("low", 4, "Day 10", "TECHNIQUE: FDG-PET of the brain. Glucose 128 mg/dL.\n\nFINDINGS:\n- No uptake in the left insula and lentiform nucleus.\n- Mildly lower uptake in the left lower frontal lobe and in the right half of the cerebellum: regions that have lost their partner.\n\nIMPRESSION: Infarct on the left with quiet partner regions.", "The quiet partner regions explain a part of the symptoms and of the recovery. Nobody needs the scan to treat him.", { abn: true }),
"pet-body": same("low", "A search for a hidden cancer in a man who has not lost a pound and has a full explanation for his stroke.", { rphase: 4, when: "Week 3" }),
"ncs-emg": same("low", "The nerve to a limp hand is healthy: the order does not reach it. Normal in the first weeks after a stroke, as here.", { rphase: 4, when: "Day 3" }),
"mep": rep("low", 4, "Day 3 · 11:00", "TECHNIQUE: Magnetic stimulation over both motor areas, recording from both hands.\n\nFINDINGS:\n- Left hand: normal answer, central conduction time 6.6 ms.\n- Right hand: an answer is present, small and late, central conduction time 9.4 ms (normal below 8.5).\n\nIMPRESSION: The left motor pathway conducts, with a loss.", "An answer in the hand during the first days goes with a good recovery of the hand. So does the way he already picks up pegs.", { abn: true }),
"ssep": rep("low", 4, "Day 3 · 11:30", "TECHNIQUE: Stimulation of the median nerve at both wrists.\n\nFINDINGS:\n- Right hemisphere: normal answer after 19.6 ms.\n- Left hemisphere: answer after 20.4 ms, half as high.\n\nIMPRESSION: Sensation from the right hand reaches the brain, weakened.", "It tells what he can now tell you himself: he feels the pinch on both sides.", { abn: true }),
"hsat": mix(lab("timing", 4, "Day 60",
  [["Respiratory event index", "21 per hour", "< 5", "H"], ["Lowest oxygen saturation", "83%", "≥ 88%", "L"], ["Position", "Worse on his back", "", ""]],
  "Carmen has been kicking him for it for twenty years. In pooled studies 72% of people after a stroke or TIA stopped breathing more than 5 times an hour, and 38% more than 20 times[@Johnson2010]. In the hospital the test measures the sedatives and the noise; at home, after two months, it measures him." ),
  { result: { text: "IMPRESSION: Moderate obstructive sleep apnea. CPAP is advised." } }),
"psg": mix(lab("low", 4, "Day 62", [["Apnea-hypopnea index", "23 per hour", "< 5", "H"], ["Lowest oxygen saturation", "84%", "≥ 88%", "L"], ["Sleep efficiency", "78%", "> 80%", "L"]],
  "The home test had said the same for less than a sixth of the price. The laboratory is for unclear results, and for people with heart failure or weak breathing muscles."), { result: { text: "One night in the laboratory, two days after the home test and before the first night with a mask.\n\nIMPRESSION: Moderate obstructive sleep apnea." } }),
"oxim-night": lab("low", 4, "Day 3 · night", [["Average oxygen saturation", "94%", "≥ 92%", ""], ["Time below 88%", "19 min", "< 5 min", "H"], ["Dips of 4% or more", "17 per hour", "< 5", "H"]],
  "A cheap hint, and it points to sleep apnea. It does not make the diagnosis: the home sleep test on Day 60 does."),
"mslt": same("low", "It asks about narcolepsy. He is tired because he is healing and because he stops breathing at night.", { rphase: 4, when: "Week 10" }),
"actigraphy": same("low", "His days are regular. The dog sees to that.", { rphase: 4, when: "Week 10" }),
"neuropsych": mix(lab("timing", 4, "Week 13",
  [["Language", "9th percentile", "> 9th", "L"], ["Attention and processing speed", "14th percentile", "> 9th", ""], ["Memory", "42nd percentile", "> 9th", ""], ["Visuospatial skills", "61st percentile", "> 9th", ""], ["Executive function", "30th percentile", "> 9th", ""], ["Mood scales", "Tired, not depressed", "", ""]],
  "In the first week it measures aphasia and exhaustion. After three months it tells him what to train, and it helps with the question about the car."), { result: { text: "IMPRESSION: Mild aphasia with slow reading. Thinking otherwise normal for his age and schooling." } }),
"vf": mix(lab("timing", 4, "Day 75", [["Right eye, mean deviation", "0.0 dB, full field", "> −2 dB", ""], ["Left eye, mean deviation", "0.1 dB, full field", "> −2 dB", ""], ["Reliability", "Good in both eyes", "", ""]],
  "On Day 0 he lost the right half of both fields, and a machine that asks for a button press could not have tested him. On Day 75 it can, and the answer is full. He needs it for the car."), { result: { trace: { type: "perimetry", opts: { age: 67, teach: false, label: "Visual fields, both eyes" } } } }),
"dfe": rep("low", 4, "Day 3 · 15:00", "FINDINGS:\n- Optic discs sharp on both sides.\n- Narrow arterioles with light crossing changes. No diabetic changes in the retina.\n- No bright plaque in an arteriole.\n- Left cornea: a pale scar of 1 mm, below the center.\n\nIMPRESSION: Mild changes from high blood pressure. Old scar on the left cornea, without metal.",
  "The scar is the splinter of 1994. Nine years of diabetes ask for this examination once a year, in the clinic. It has no part in the first night.", { ev: ["no_papilledema"] }),
});

/* ================================================================ heart */
Object.assign(I, {
"tte": mix(lab("core", 4, "Day 1 · 13:30",
  [["Left ventricular ejection fraction", "58%", "55–70", ""], ["Left atrium, volume index", "44 mL/m²", "≤ 34", "H"], ["Left ventricular wall", "Mildly thick", "Normal", "A"], ["Valves", "No significant stenosis or leak; no vegetation", "", ""], ["Agitated saline, rest and Valsalva", "No bubbles in the left heart", "None", ""], ["Thrombus or mass", "None seen", "", ""]],
  "The large atrium is the mark of years of high blood pressure, and it is the room where such clots form. No clot is left, which does not acquit it: this view misses the appendage. The result changes no treatment, because the rhythm had already decided it.",
  { ev: ["echo_or_ecg_lae", "tte_normal_ef_no_thrombus", "tte_no_vegetation"] }), { result: { text: "IMPRESSION: Moderately enlarged left atrium. Normal pump function. No thrombus, no vegetation, no shunt." } }),
"tee": mix(lab("low", 4, "Day 3 · 10:00",
  [["Left atrial appendage", "No thrombus; emptying speed 24 cm/s", "> 40 cm/s", "L"], ["Left atrium", "Slow swirling echoes (“smoke”)", "None", "A"], ["Atrial septum, agitated saline", "No shunt", "None", ""], ["Valves", "No vegetation", "", ""], ["Aortic arch", "Smooth plaque, 2 mm", "< 4 mm", ""]],
  "Slow blood in the pouch where clots are born: it fits the story. The treatment is the same with or without this picture, and a tube down the throat of a man who coughed on water three days ago has its own risk.",
  { ev: ["slow_atrial_appendage", "tte_no_vegetation", "echo_or_ecg_lae"] }),
  Object.assign({ result: { text: "IMPRESSION: Slow flow in an enlarged left atrium. No thrombus, no vegetation." } }, check("Cardiology, Dr. L. Haddad: he failed a water screen and he will need a blood thinner whatever I see. Which result would change what you do?"))),
"holter": mix(lab("low", 4, "Day 2 · 09:00 to Day 4 · 09:00",
  [["Rhythm", "Sinus, average 71 bpm (range 54–112)", "", ""], ["Atrial fibrillation", "None", "None", ""], ["Pauses", "None over 2.0 s", "", ""], ["Atrial premature beats", "1,240 and 1,090 in 24 hours", "Rare", "A"]],
  "It would have missed it. The one episode of the whole stay had ended 31 hours before this recorder was switched on. A monitor is worth most from the first minute."), { result: { text: "IMPRESSION: Sinus rhythm with frequent atrial premature beats. No atrial fibrillation in 48 hours." } }),
"ltm": rep("low", 4, "Day 4", "Not applied. Cardiology, Dr. L. Haddad: a patch is for the stroke that nothing explains. We have his answer on paper, 3 hours and 10 minutes of it.",
  "If the first night had been quiet, this would have been the next step: after an unexplained stroke, 30 days of recording found atrial fibrillation more than five times as often as one more day[@Gladstone2014]."),
"ilr": undone("low", "Dr. L. Haddad: I would have to cut his skin to find something that is already in the chart.", "For an unexplained stroke with a clean patch, a recorder under the skin finds atrial fibrillation in some patients months later[@Sanna2014]. His was found in 16 hours.", { rphase: 4, when: "Day 1 · 08:45" }),
"abpm": lab("low", 4, "Week 10", [["Average, 24 hours", "124/73 mmHg", "< 125/75", ""], ["Average, daytime", "128/76 mmHg", "< 130/80", ""], ["Average, night", "112/65 mmHg", "< 110/65", ""], ["Fall at night", "13%", "10–20%", ""]],
  "At goal, day and night. Carmen’s notebook with the home readings had said so for free: 126/75 that week."),
"stress": same("low", "No chest pain, a flat troponin, two miles a day with the dog. Ask the question again if a symptom does.", { rphase: 4, when: "Week 8" }),
"mri-cardiac": rep("low", 4, "Week 8", "TECHNIQUE: Cardiac MRI with cine images and late gadolinium.\n\nFINDINGS:\n- Left atrium enlarged, 45 mL/m².\n- Left ventricle: ejection fraction 57%, wall 12 mm. No scar.\n- No thrombus in the atrium or its appendage.\n\nIMPRESSION: Enlarged left atrium, otherwise normal heart.",
  "Prettier than the echocardiogram, and no different.", { abn: true, ev: ["echo_or_ecg_lae", "tte_normal_ef_no_thrombus"] }),
"pet-cardiac": same("low", "It looks for sarcoidosis of the heart, which announces itself with a slow pulse and blocked conduction. His ECG conducts normally.", { rphase: 4, when: "Week 8" }),
});

/* ================================================================ procedures */
Object.assign(I, {
"thrombectomy": mix(rep("core", 3, "Day 0 · 08:12 to 08:41",
  "PROCEDURE: Cerebral angiography and mechanical thrombectomy, left middle cerebral artery (M1). Dr. S. Lindqvist. Sedation: Dr. P. Rao, no tube.\n\nTECHNIQUE: Right femoral artery under ultrasound, 08:12, 8 French sheath. Guide catheter in the left internal carotid artery at 08:20. A microcatheter was passed through the clot. A stent retriever of 4 × 40 mm was opened across it at 08:30 and left for six minutes, with a large suction catheter at its near end. Both came out together, under suction, at 08:36. One pass. No clot-dissolving drug, no heparin bolus.\n\nFINDINGS:\n- 08:24: the left middle cerebral artery ends in its first segment with a curved edge. The anterior cerebral artery fills and feeds the upper branches backward, late.\n- 08:41: trunk and both divisions open. One small branch behind stays slow. eTICI 2c, about 95% of the territory.\n- No stenosis where the clot had been. No tear, no leak of contrast, no spasm that needed treatment.\n- Clot: dark red, 12 mm long, sent to pathology.\n\nCOMPLICATIONS: None. Groin closed at 08:52, foot pulses present.\n\nIMPRESSION: Left M1 occlusion reopened in one pass. Door to puncture 70 min, puncture to open artery 29 min, last known well to open artery 9 h 41 min.",
  "He met the criteria of both late-window trials: under 80, stroke scale 17, core 14 mL, mismatch 104 mL, ratio 8.4. At 08:46 he moved his right fingers, at 09:10 he said “agua.”",
  { abn: true, ev: ["cta_m1_occlusion", "dsa_no_residual_stenosis"] }),
  Object.assign({ result: see("dsa", "k_dsa"), interp: { read: "A catheter goes from the groin to the clot. A small wire basket catches it, suction holds it, and both come out together. The grade says how much of the territory has blood again: eTICI 3 is all of it, 2c is 90 to 99%[@Liebeskind2019].",
    means: "Six to 24 hours after last known well, in patients chosen by their pictures, 45.9% were independent at 90 days with thrombectomy and 19.3% without it (505 patients, six trials). Deaths 16.5% against 19.3%, bleeding that made things worse 5.3% against 3.3%[@Jovin2022]. Of 100 treated, about 52 end up less disabled and 3 worse[@Moshayedi2020]." } },
    check("Dr. S. Lindqvist, neurointerventional: I need three things before I move. A CT without blood, a picture of the artery that is blocked, and somebody who can consent for him. Do you have all three?"))),
"cas": mix(rep("harm", 4, "Day 0 · 08:44",
  "PROCEDURE: Stent in the left internal carotid artery.\n\nFINDINGS: Plaque with a stenosis of 30% before, 5% after. Pulse 38 for two minutes when the balloon was inflated; atropine 0.5 mg.\n\nCOURSE: The stent needs aspirin and clopidogrel for at least a month. Two days later he also needed apixaban. On Day 9 the bruise at the groin grew to 14 cm and the hemoglobin fell to 10.1 g/dL.",
  "The plaque was a bystander. A stent treats a tight artery that sends clots; his was open and smooth."),
  stop("Neurointerventional team: the left carotid artery has a stenosis below 50%. A stent there prevents nothing, and it forces two antiplatelet drugs on a man who may need a stronger blood thinner tomorrow.")),
"cea-op": undone("low", "Vascular surgery: stenosis below 50%. This operation helps when the artery on the side of the stroke is narrowed by 50% or more, and most from 70%.", "The plaque needs a statin and a low blood pressure, not a surgeon.", { rphase: 4, when: "Day 1 · 14:00" }),
"intubation": mix(rep("harm", 2, "Day 0 · 07:34",
  "PROCEDURE: Tube through the mouth, first attempt, after etomidate and rocuronium.\n\nCOURSE: Systolic pressure 104 for six minutes after the injection, corrected with phenylephrine. CT angiography started at 07:41 instead of 07:27. From then on nobody could examine his speech or his arm. The tube came out at 13:20.",
  "He had an open airway, a cough and 96% on room air. The tube cost fourteen minutes, the examination, and six minutes of low pressure in a brain that lived on detours. General anesthesia for the catheter itself is another matter: in three single-center trials with strict pressure rules the outcome was at least as good as with sedation[@Schonenberger2019]."),
  stop("Dr. P. Rao, anesthesia: he is awake, he coughs, he holds 96% on air. If I put him to sleep now, his pressure drops, you lose your examination, and the scan starts fifteen minutes later. I will be next to him with the equipment. Do you want the tube anyway?")),
"vent": undone("low", "Dr. P. Rao: he breathes by himself, 14 to 18 times a minute, and I want to keep it that way.", "And nobody lets him breathe faster on purpose: a low carbon dioxide narrows the arteries of the brain, and his have nothing to spare.", { rphase: 3, when: "Day 0 · 08:05" }),
"bipap": undone("low", "Respiratory therapist: 96% on room air, and a mask tied over the mouth of a man who coughs on his saliva is an accident waiting to happen.", "For tired breathing muscles or a wet lung. He has neither.", { rphase: 3, when: "Day 0 · 10:15" }),
"central-line": undone("low", "Two good lines, 18-gauge at the left elbow and 20-gauge in the left forearm. Nothing he gets needs a central vein.", "Contrast for the arteries goes through the elbow. A needle in the neck of a man who may get a clot-dissolving drug is a bad trade.", { rphase: 2 }),
"art-line": undone("low", "Dr. P. Rao: the cuff measured every three minutes during the procedure and his systolic pressure stayed between 160 and 172. Starting the catheter first would have cost ten minutes.", "It earns its place when a drip has to steer the pressure. He never needed a drip.", { rphase: 3, when: "Day 0 · 08:05" }),
"crani-decomp": undone("low", "Neurosurgery: the infarct is 18 mL and the artery is open. We take off a piece of skull when most of the territory swells.",
  "In people over 60 with a massive infarct of this artery, the operation raised survival without severe disability from 18% to 38%[@Jttler2014]. Had his artery stayed closed, this would have been the conversation on Day 2.", { rphase: 3, when: "Day 0 · 10:30" }),
"cardioversion": mix(rep("harm", 3, "Day 1 · 00:30",
  "PROCEDURE: One shock of 200 joules under propofol.\n\nCOURSE: Sinus rhythm at once. He would have reached it by himself at 01:50. The sedation blurred the neuro checks for two hours, so at 02:10 he was taken for a CT of the head (no blood). No new embolus, by luck and not by plan.",
  "He was comfortable, with a pressure of 148/86. A shock is for a rhythm that takes the blood pressure away. In a patient without a blood thinner it can push a second clot out of a sluggish atrium.", { minPhase: 3 }),
  stop("Cardiology on call: his pressure is 148/86 and he feels nothing. He has no blood thinner on board, he had a stroke this morning, and nobody has looked for a clot in his atrium. If I shock him and one is there, it goes the same way as the last one.")),
"laao": undone("low", "Dr. L. Haddad: this device is for people who cannot take a blood thinner. He can.", "It closes the pouch in which such clots form. Tablets protect him from the other places as well.", { rphase: 4, when: "Day 1 · 08:45" }),
"pfo-close": undone("low", "Dr. L. Haddad: there is no hole. The bubble test was negative.", "Closing one helps selected people, mostly under 60, whose stroke has no other cause.", { rphase: 4, when: "Day 1 · 14:45" }),
"ng-tube": undone("timing", "Neuro ICU nurse K. Osei: he failed the water screen at 14:00, but the speech therapist sees him tomorrow at 10:30. One night on saline does him no harm. If he fails then, I will place it.",
  "He passed on Day 1. The tube is for a patient who will not swallow safely within a day or two, or who needs a tablet that cannot wait.", { rphase: 3, when: "Day 0 · 15:00" }),
"peg": undone("low", "Gastroenterology: ask us in two or three weeks, if he still cannot swallow.", "Most people swallow again within days or weeks. He did 27 hours after he came in.", { rphase: 4, when: "Day 1 · 09:00" }),
"fees": undone("low", "N. Whitcomb, speech-language pathology: at the bedside he drank from a cup without a cough and with a clear voice. The camera is for patients who fail, or who might aspirate without coughing.", "Available if he coughs again.", { rphase: 4, when: "Day 1 · 10:45" }),
"mbs": undone("low", "N. Whitcomb, speech-language pathology: the bedside test was clean. I would order the X-ray film if he coughed, lost weight or had a fever.", "Same question as the camera, with radiation.", { rphase: 4, when: "Day 1 · 10:45" }),
"hbo": undone("low", "Hyperbaric medicine: our chamber is 40 minutes away and takes no patient who cannot call for help.", "Eleven small trials found no good evidence that it helps in acute stroke (deaths at six months: relative risk 0.97, 95% CI 0.34 to 2.75)[@Bennett2014].", { rphase: 3, when: "Day 0 · 10:00" }),
"tms": undone("low", "Rehabilitation research unit: not outside a study. We keep his number.", "Magnetic stimulation is being tested for aphasia and for the hand. Therapy that he does every day has better evidence.", { rphase: 4, when: "Week 3" }),
"vns": undone("timing", "Neurosurgery: for epilepsy there is no reason. For the arm after a stroke it exists, but his hand is already too good.",
  "With daily hand training, a stimulator on the vagus nerve gave a useful gain of arm function in 47% of 53 people, against 24% of 55 with training alone. They had a moderate or severe weakness that had lasted for months or years[@Dawson2021].", { rphase: 4, when: "Week 13" }),
"ivc-filter": undone("low", "Interventional radiology: there is no clot in his legs.", "A filter is for a fresh clot in the leg of someone who must not take a blood thinner.", { rphase: 4, when: "Day 1 · 15:00" }),
"evt-cvt": undone("low", "Dr. S. Lindqvist: the veins are open. Wrong side of the circulation.", "The same catheters, for clots in the veins. His clot sat in an artery.", { rphase: 3, when: "Day 0 · 08:00" }),
});

/* ================================================================ consults: colleagues answer */
const by = (name, o) => mix({ result: { by: name } }, o);
Object.assign(I, {
/* ---- the ones who carried him */
"c-neuro": ask("reasonable", 1, "Day 0 · 07:05", "That is you. The page went out at 07:05 and you were at the bedside at 07:09.", "", by("the pager")),
"c-stroke": ask("core", 1, "Day 0 · 07:15", "I am six minutes away. Three things before I arrive: who last saw him well, and at what time on a clock; the stroke scale item by item, not as a sum; and which artery you think it is. Then look at the scan that is booked and tell me whether it can show you that artery. If it cannot, change the order while he is still in the room.",
  "He asks for the artery before he asks for the bed. At 07:16 the plain CT got two more words by phone: arteries, perfusion.", by("Dr. I. Novak")),
"c-nir": ask("core", 2, "Day 0 · 07:34", "I have him on my screen. Left M1, good collaterals, and a way up that I like. The room can be ready in thirty minutes. Tell me what the maps say and what you decide. Until then find the person who can consent, leave his pressure alone, and do not wait for the creatinine.",
  "Called at 07:33, while the perfusion maps were still being computed. Calls made side by side save ten minutes; calls made one after the other lose them.", by("Dr. S. Lindqvist")),
"c-nrad": ask("reasonable", 3, "Day 0 · 07:52", "Second read of all three scans. The first read of the plain CT, “no blood, no mass,” was true and stopped too early: the left middle cerebral artery is dense and the insular ribbon is gone. I also looked at the orbits, because your note mentions a splinter in 1994. No metal on either side. He can go into the magnet whenever you need it. One request: M1 on my report means the first segment of the artery. In the ASPECTS score, M1 is a piece of cortex, and his is fine.",
  "The useful surprise is the metal: the head CT had already done the job of the orbit X-ray.", by("Dr. T. Feld")),
"c-nicu": ask("core", 3, "Day 0 · 09:40", "Bed 9 is his. Systolic 140 to 180 for 24 hours, and nobody treats a 172. Neuro checks every 15 minutes for two hours, every 30 for six, then hourly; four points worse and he goes to the scanner before anyone calls me. Nothing by mouth, no dextrose. I want the rhythm alarms on and the strips on paper.",
  "The last sentence paid off at 22:40.", by("Dr. J. Farrell")),
"c-anes": ask("reasonable", 3, "Day 0 · 07:58", "Seen on the way from the scanner. He is calm, he copies me, he last ate at half past seven yesterday evening. I plan light sedation and no tube. Dexmedetomidine, slowly, because he is over 65. If his systolic falls below 140 I stop the drug and raise it; that matters more to me than a man who wriggles. If he vomits or fights, I will put him to sleep in two minutes, and I have said so to his wife.",
  "The pressure never fell below 160 during the procedure.", by("Dr. P. Rao")),
"c-cards": ask("core", 4, "Day 1 · 08:45", "Read together at 07:40: atrial fibrillation, 22:40 to 01:50, 3 hours 10 minutes, started by an early beat. That is your source. CHA₂DS₂-VASc 5 now; it was 3 last week, already enough for a tablet, if anyone had known[@Lip2010]. Apixaban 5 mg twice daily, full dose: he is 67, weighs 82 kg, creatinine 1.0. You choose the day once you have read the MRI. Stop the aspirin on that day. No drug for the rate now. Echocardiogram at 13:30; it will not change my mind.",
  "The pharmacy machine had said it in March and in October. Pressure cuffs with a rhythm algorithm find atrial fibrillation with a sensitivity of 97% and a specificity of 93%, and need an ECG to prove it[@Kyriakoulis2024]. His slips went on the refrigerator.", by("Dr. L. Haddad")),
"c-ep": ask("reasonable", 4, "Week 6", "We found this rhythm early, and that is when it pays to hold a heart in sinus: 3.9 against 5.0 deaths, strokes or hospital stays for the heart per 100 patient-years (hazard ratio 0.79)[@Kirchhof2020]. I offered him a tablet for the rhythm or an ablation. He wants to decide after his granddaughter’s birthday. The apixaban stays, whatever he chooses: a quiet ECG does not prove a quiet atrium.",
  "A question for the clinic, once he is well enough to weigh it.", by("electrophysiology clinic")),
"c-slp": ask("core", 4, "Day 1 · 10:30", "Swallowing: he coughed with the nurse yesterday. Today he drinks from a cup without a cough and with a clear voice, and chews slowly on the right. Soft, bite-sized food, thin liquids, no straw, upright, someone beside him. Language: mild to moderate nonfluent aphasia. Names 11 of 15, repeats short phrases, sings whole lines. Ask one short thing at a time and wait ten seconds. I start today and have asked for an outpatient place three times a week.",
  "The first tablet could be given an hour later.", by("N. Whitcomb")),
"c-pt": ask("core", 4, "Day 1 · 15:00", "Stands with one person, leans to the right and corrects it when he sees himself in the mirror. Three steps to the chair, no more today. Up for every meal, three short sessions a day, walking from tomorrow. He goes home if he climbs a flight of stairs alone; I expect that on Day 3 or 4.",
  "In a trial of 2,104 people, heavy exercise that began within 24 hours lowered the odds of a good outcome[@AVERT2015]. Short and often is better.", by("A. Reyes")),
"c-ot": ask("core", 4, "Day 1 · 15:20", "The right hand holds a spoon and drops a pill. He made coffee with me: every step in the right order, with the left hand. Shoulder supported on a pillow, never pulled by the arm. I asked what he wants to be able to do. He drew a screwdriver. So that is what we train.",
  "The peg test: not possible on Day 1, 64 seconds on Day 2, 27 on Day 90.", by("B. Lund")),
"c-pharm": ask("core", 2, "Day 0 · 07:35", "Home drugs checked with the bottles, the wife and his pharmacy. No anticoagulant, ever. No insulin, no sulfonylurea. One thing that is in no record: ibuprofen 400 mg from the store, two or three times a week, last on Monday. Metformin is no reason to hold up contrast. Doses at 82 kg, if you ask for them: tenecteplase 20.5 mg once, or alteplase 73.8 mg, of which 7.4 mg first. He takes lisinopril: if you give either, look at his tongue every 15 minutes.",
  "The ibuprofen will matter on the day somebody wants to thin his blood.", by("M. Tran, PharmD")),
"c-interp": ask("reasonable", 1, "Day 0 · 07:13", "Interpreter by video. I asked him the same things in Spanish. He closes his eyes for me, and to everything else he says “ya.” Please know that “ya” means “done” or “enough” in everyday Spanish. So I cannot tell you whether it is an answer or the only word left. His wife’s English is excellent. Even so, let me repeat the risks in Spanish before she signs anything: people say yes in their second language and no in their first.",
  "The triage sheet says “Language: English,” and nobody had asked. Whoever has to explain a decision to this family should keep this line open.", by("Spanish interpreter")),
"c-pmr": ask("reasonable", 4, "Day 2 · 14:00", "He walks 60 meters with a hand near his belt, eats alone and wants to go home. Inpatient rehabilitation would accept him, and I would not send him. Home with speech therapy three times and occupational therapy twice a week, booked before he leaves. Call me again if he has not climbed a flight of stairs by Day 4.", "The stairs, the wife and the bookings decide the place.", by("physical medicine and rehabilitation")),

/* ---- support */
"c-nutrition": ask("low", 4, "Day 1 · 14:00", "One missed day of food at a BMI of 27.7 needs no tube and no supplement. Soft plate, enough to drink. The flan can wait until his sugar has settled. For later: less salt, more vegetables, fish twice a week and half of the rice.", "", by("clinical dietitian")),
"c-sw": ask("reasonable", 4, "Day 2 · 11:00", "Carmen is the health care agent; the form is in the chart. The daughter moves in for the first week. They live on two pensions, and the copay for apixaban is within reach. My worry is Carmen: she has slept two nights in a chair. She has my number and that of the caregivers’ group.", "She used it on Day 20.", by("social work")),
"c-cm": ask("reasonable", 4, "Day 2 · 15:00", "Apixaban: covered, first month will be in his hand when he leaves, not at the pharmacy. Speech therapy starts Day 7, occupational therapy Day 8, both confirmed by phone. A home blood pressure cuff from the list of tested devices. Nurse’s call on Day 10. If you change the discharge drug on the last morning, please call me first.", "A prescription that is not filled prevents nothing.", by("case management")),
"c-chaplain": ask("reasonable", 4, "Day 1 · 11:30", "I went for him and stayed for her. Mrs. Vidal did not want a prayer. She wanted to tell somebody that she heard his steps at four o’clock and went back to sleep. She thinks that this is what it was. I am not the one to answer that. One of you is, and soon.",
  "The most useful sentence of the day came from the chaplain. It was the first question she asked at the family meeting, and the team had an answer ready.", by("chaplain on call")),
"c-pall": ask("low", 4, "Day 1 · 13:00", "Not now, and thank you for asking early rather than late. We read the form he signed two years ago: “Do what you can, but do not leave me in a bed where I cannot talk.” On Day 0 that was a reason to treat him, fast. If things had gone badly it would have helped you to decide how long to go on.", "A written wish does not only say when to stop.", by("palliative care")),
"c-ethics": ask("low", 3, "Day 0 · 10:30", "You did not need us. He could not decide, his wife is his agent in writing, she was reached in two minutes, and she was told the risks in both languages. If nobody can be reached and brain is dying, two physicians may treat under the emergency rule. Write down whom you called and when. And write “assent,” as Dr. Lindqvist did, when a man with aphasia nods.", "The consent took eight minutes, 07:42 to 07:50, while the room was being set. It cost him nothing.", by("ethics consult service")),

/* ---- they push back, or are wrong */
"c-medicine": ask("low", 3, "Day 0 · 08:30", "Chart reviewed. 67, diabetic, “does not answer questions, not oriented”: altered mental status. We suggest urinalysis and culture, ammonia, B12, TSH, blood cultures, and ceftriaxone until the cultures are back. Please hold contrast until the creatinine has been seen and trended. Happy to take him on the general ward for the work-up.",
  "Careful, courteous and wrong. All of it is built on one phrase in the ED note. He is not disoriented. He is aphasic, and by 08:30 he was on the angiography table.", by("internal medicine, chart review")),
"c-nsgy": ask("low", 3, "Day 0 · 10:30", "Nothing for us. Core 14 mL, artery open, no blood. We remove bone when most of a territory swells, usually between Day 2 and Day 5, and he has no such territory. Call for sleepiness, vomiting or one wide pupil. Please do not hold the ICU transfer for our note.", "Had the artery stayed closed, they would have been the most important call of Day 2: in people over 60 with a massive infarct the operation raised survival without severe disability from 18% to 38%[@Jttler2014].", by("neurosurgery resident on call")),
"c-vasc": ask("low", 4, "Day 1 · 14:00", "We were asked to fix a carotid artery. Which one? Both are below 50% on your own CT angiography. A stenosis of 20% did not close an artery in his head overnight. Treat the plaque with tablets. We do not need a duplex to say this, and we do not need to see him again.",
  "Blunt and right. In a man with a new rhythm problem, mild plaque in the neck is a bystander.", by("vascular surgery")),
"c-heme": ask("low", 4, "Day 1 · 12:30", "Two points. We advise against a thrombophilia panel at 67 with a clot in an artery. As for the anticoagulant, we follow the 1-3-6-12 rule: with a stroke of this size, not before Day 6, better Day 12, with enoxaparin until then.",
  "The first point is right. The second is the old rule, and the trials have overtaken it: started early instead of late, the tablets gave fewer strokes and no more bleeding (30-day strokes and bleeds 2.1% against 3.0%, odds ratio 0.70, 95% CI 0.50 to 0.98)[@Dehbi2025]. Injections as a bridge add bleeding[@Paciaroni2007].", by("hematology")),
"c-nephro": ask("low", 3, "Day 0 · 09:30", "Asked whether he may have contrast. He has had it, and I am glad that nobody waited for me. eGFR 74. Even at 30 I would have said go: the brain does not grow back, and kidneys usually do. Metformin can go on at this eGFR. Repeat the creatinine tomorrow, give him his saline, and take the sentence “no contrast until the creatinine is back” out of your order set.",
  "Consensus: preventive saline is for an eGFR below 30 or an acute kidney injury[@Davenport2020].", by("nephrology")),
"idc": ask("low", 3, "Day 0 · 11:00", "No fever, no murmur, clean nails, white cells 8.4, a dental cleaning in the spring. I do not see an infected valve. If he gets a temperature of 38, take three sets of blood cultures from three places before anyone gives an antibiotic, and call me at any hour. Until then, no antibiotics from my side.", "A stroke with a fever is an infected valve until shown otherwise, and then a clot-dissolving drug would be dangerous.", by("infectious diseases")),
"c-epilepsy": ask("low", 3, "Day 0 · 11:30", "A fair question when nobody saw it begin. But his eyes looked toward the lesion, he had no jerks, no bitten tongue and a dry bed, and you found a blocked artery. That is enough for me. No drug to prevent seizures. If he twitches, stares or gets worse without a reason on the scan, call and I will bring the EEG myself.",
  "Preventive antiseizure drugs after a stroke are not supported by the evidence[@Chang2022].", by("epilepsy")),
"c-ir": ask("low", 2, "Day 0 · 07:45", "Wrong team. We do livers, kidneys and leg veins. The people who go into the brain are neurointerventional. I have paged them for you; they say that they already know.", "Two services, almost the same name. Save the right number in your phone today.", by("interventional radiology, body")),
"c-micu": ask("low", 3, "Day 0 · 08:30", "We have a bed, and we would do our best. Our nurses do not score a stroke scale every 15 minutes. If the neuro ICU is full, call back and send one of yours with him.", "Honest. In a network of trials, a ward made for stroke lowered the odds of a poor outcome against a general ward (odds ratio 0.74, 95% CI 0.62 to 0.89)[@Langhorne2020].", by("medical ICU fellow")),
"c-rrt": ask("low", 3, "Day 0 · 22:58", "Four of us, here in three minutes. He says “bien,” pressure 148/86, sat 96%, same arm, same leg. The rhythm is irregular and he does not mind it. Your night resident and nurse Osei have it in hand. We leave the strip where it is, at the front of the chart. Good alarm, no emergency.", "They come for a number. The nurse had called because of a change: 76 to 118 in one minute.", by("rapid response team")),
"c-pulm": ask("low", 4, "Day 2 · 10:00", "Lungs clear, 97% on room air. The breathlessness on the stairs last Sunday was probably his heart rhythm. If he snores as his wife says, he belongs to sleep medicine.", "The daughter’s one odd observation, explained.", by("pulmonology")),
"rheum": ask("low", 4, "Day 2 · 16:00", "ESR 14, CRP 3, soft temporal arteries, one artery closed by one clot. There is no vasculitis here. Please do not send an ANA; you would only have to explain it.", "", by("rheumatology")),
"c-geri": ask("low", 4, "Day 2 · 13:00", "He is 67 and walks two miles a day, so he is not really ours. Two suggestions all the same: glasses on his nose, not in his wife’s purse, and lights out at ten.", "", by("geriatrics")),
"c-endo": ask("low", 4, "Day 2 · 12:00", "HbA1c 7.4% on metformin. I would change nothing in the hospital. In the clinic his doctor may think of a GLP-1 drug: they lower weight and sugar, and in diabetes they have been associated with fewer strokes. Avoid lows above all.", "In the acute phase, a tight range of 80 to 130 mg/dL brought no better outcome than ordinary control (20.5% against 21.6% favorable)[@Johnston2019].", by("endocrinology")),
"oph": ask("low", 4, "Day 3 · 15:00", "The splinter of 1994 left a pale scar on the left cornea and no metal. Discs sharp, no diabetic changes. By confrontation his fields are full now. For the car he needs a printed field, and for that he must understand the instructions. Send him in two or three months.", "The printed field on Day 75 was full.", by("ophthalmology")),
"c-psych": ask("low", 4, "Day 2 · 15:30", "He cried once because a word would not come. That is grief, and it has a cause. A questionnaire full of words is the wrong tool in the first week; ask his wife whether he still laughs. Screen again at every visit. No tablet now.",
  "About one in three people becomes depressed after a stroke (31%, 95% CI 28 to 35%)[@Hackett2014]. His PHQ-9 on Day 90 was 6.", by("consultation psychiatry")),
"c-neuropsych": ask("timing", 4, "Day 3 · 11:00", "Too early. Today I would measure exhaustion and aphasia. Book him for three months after the stroke, morning slot, and tell him to bring his glasses.", "", by("neuropsychology")),
"c-cognitive": ask("low", 4, "Day 3 · 12:00", "This is aphasia from a stroke, and the speech therapists do more for it than I can. If he plans badly or gets lost after three months, I will see him.", "", by("behavioral neurology")),
"c-sleep": ask("timing", 4, "Week 10", "His wife’s description is better than any questionnaire. Home test on Day 60: 21 breathing stops an hour, saturation down to 83%. CPAP since week 9. I promised him better days, not fewer strokes.",
  "In 2,717 people with sleep apnea and vascular disease, CPAP improved sleepiness and mood and did not lower the number of vascular events (17.0% against 15.4%)[@McEvoy2016].", by("sleep medicine")),
"c-resp": ask("low", 3, "Day 0 · 10:15", "96% on room air, strong cough, no secretions. No oxygen, no treatment. I left a cannula in the drawer.", "Oxygen for everyone after a stroke was tested in 8,003 people and changed nothing[@Roffe2017].", by("respiratory therapy")),
"c-gi": ask("low", 4, "Day 2 · 10:00", "No ulcer, no black stool, hemoglobin 14. I see no reason for an endoscopy before apixaban, and none for an acid blocker. Take the ibuprofen away from him; that is the stomach protection he needs.", "In people who take a blood thinner, two weeks of such pain tablets went with 2.5 more serious bleeds per 1,000[@Lamberts2014].", by("gastroenterology")),
});

/* ================================================================ treatments: clot, blood thinners, blood pressure, cholesterol */
const PRESSURE = "Dr. I. Novak: 174/92 is his brain asking for blood. Behind a blocked artery the tissue lives on pressure and detours. Below 185/110 nothing that we might give him needs a lower number, and once an artery is open again the range is 140 to 180. Which number are you aiming for, and why?";
const PUSH = "In a trial that lowered the pressure in the ambulance, people with an ischemic stroke did worse (odds ratio for a poor outcome 1.30, 95% CI 1.06 to 1.60)[@Li2024b]. After an artery has been opened, a target below 140 left fewer people independent than 140 to 180 (39.4% against 54.4%)[@Nam2023], and a target below 120 did harm as well[@Yang2022].";
Object.assign(I, {
"tx-tnk": mix(tx("low", "Day 0 · 07:46", "Tenecteplase 20.5 mg (0.25 mg/kg at 82 kg), one injection", "Nothing changed before the angiogram: at 08:24 the clot was where it had been. The artery was opened as planned. The groin needed 25 minutes of pressure instead of 5 and kept a bruise of 11 cm.",
  "He qualified: by perfusion, and by time, 5 h 05 min after the midpoint of his sleep. But the angiography team was thirty minutes away, and between 4.5 and 24 hours no gain from a lytic in front of thrombectomy could be shown: common odds ratio 1.13 (95% CI 0.82 to 1.57) in TIMELESS[@Albers2024], 44.2% against 43.2% independent in TNK-PLUS[@Xiong2026]. Where nobody can do a thrombectomy, this is the treatment: 33.0% against 24.2% with little or no disability[@Xiong2024].", { rphase: 3 }),
  check("M. Tran, PharmD: the kit is in my hand, and it stays closed until you tell me three things. Does the CT show no blood? By the clock he is out of time, last known well at 23:00: is there a picture that shows tissue to save? And is the angiography team on its way? If it is, two trials between 4.5 and 24 hours found no gain from giving this first[@Albers2024 @Xiong2026]. He takes lisinopril, so his tongue may swell[@Hill2003]. Dose at 82 kg: 20.5 mg, once.")),
"tx-tpa": mix(tx("low", "Day 0 · 07:46", "Alteplase 7.4 mg over one minute, then 66.4 mg over an hour (0.9 mg/kg at 82 kg)", "At 08:20 the right half of his tongue began to swell. The drip was stopped, and he was given epinephrine, diphenhydramine and methylprednisolone, with anesthesia beside him. No tube was needed. At 08:24 the clot was where it had been. The artery opened at 09:02 instead of 08:41.",
  "Swelling of the lips or tongue follows alteplase in about 5% (95% CI 2.3 to 9.5). An ACE inhibitor raises the risk (relative risk 13.6), and so does an injured insula or frontal cortex on the first CT (relative risk 9.1)[@Hill2003]. He has both. It starts on the side of the weak face.", { rphase: 3 }),
  check("M. Tran, PharmD: three questions first. No blood on the CT? A picture that shows tissue to save, since he was last known well at 23:00? And nobody who can take the clot out? This one also needs an hour on a pump, which would travel with him. He takes lisinopril and his insula is at risk: airway kit, epinephrine, diphenhydramine and a steroid stay with me[@Hill2003]. Dose at 82 kg: 73.8 mg, of which 7.4 mg first.")),
"tx-asa": mix(tx("timing", "Day 1 · 11:30", "Aspirin 81 mg, chewed, one dose, after the MRI and the swallow test", "No bleeding. One dose: a bridge until the better drug begins.",
  "A bridge of one day. Started within 48 hours of an ordinary stroke, aspirin saves 13 of 1,000 people from death or dependence[@Minhas2022]. On Day 0 it would have been a tablet in the lungs, or one more reason for the groin to bleed. The neighbor had one ready before the ambulance came, and the paramedic was right to say no.", { rphase: 4 }),
  check("Nursing: two questions before I open the packet. Has a scan shown that there is no blood? And can he swallow? He coughs on his own saliva.")),
"tx-clopidogrel": not("low", "Dr. I. Novak: one weak drug does not become right by being another weak drug. Wait for the cause.", "For clots that form on plaque. His plaque is mild.", { rphase: 3 }),
"tx-dapt": mix(not("low", "Dr. I. Novak: two antiplatelet drugs are for small strokes and TIAs. His score is 17.", "After a minor stroke or a high-risk TIA the pair lowered major ischemic events from 6.5% to 5.0% in 90 days and raised major bleeding from 0.4% to 0.9%[@Johnston2018]. A large infarct that has just been reopened stands on the bleeding side of that bargain.", { rphase: 3 }),
  check("M. Tran, PharmD: this pair was tested in strokes with a score of 5 or less. What is his score, and has anyone looked for blood on a scan?")),
"tx-ticagrelor": not("low", "Dr. I. Novak: no stent, no small stroke, no reason.", "Tested in small strokes and TIAs.", { rphase: 3 }),
"tx-eptifib": mix(tx("harm", "Day 0 · 07:50", "Eptifibatide bolus and drip for 6 hours", "The clot did not move. After the puncture the groin bled for 50 minutes; hemoglobin from 14.6 to 11.9 g/dL. Nosebleed at noon. The drip was stopped.",
  "Added to a lytic within three hours it did not reduce disability, and more people died: 12% against 8% with placebo[@Adeoye2024].", { rphase: 3 }),
  stop("M. Tran, PharmD: this drug paralyzes every platelet he has, for hours, and there is no antidote on the shelf. It has failed in stroke[@Adeoye2024]. What do you hope to gain?")),
"tx-argatroban": mix(tx("harm", "Day 0 · 07:50", "Argatroban bolus and drip for 6 hours", "The clot did not move. PTT 74 s at the time of the puncture; the closure device failed, and a sandbag lay on his groin until midnight.",
  "Added to a lytic it did not reduce disability, and deaths at 90 days were 24% against 8% with placebo[@Adeoye2024].", { rphase: 3 }),
  stop("M. Tran, PharmD: an anticoagulant by drip, with a large needle about to go into an artery? In the trial that tried it in stroke, three times as many people died[@Adeoye2024].")),
"tx-heparin": mix(tx("harm", "Day 0 · 23:30", "Heparin infusion, no bolus, stopped at 05:10", "PTT 92 s at 04:00. At 05:00 the groin was tense, a hematoma of 12 cm, systolic pressure 118, stroke scale from 6 to 8. Protamine, one hour of pressure on the groin, a unit of blood. The CT showed a few spots of blood in the infarct. Apixaban had to wait until Day 9.",
  "It feels logical: a clot from the heart, so thin the blood at once. In seven trials with 4,624 people, early heparin and its relatives after such strokes brought no less disability and more bleeding in the brain: 2.5% against 0.7%[@Paciaroni2007]. A tablet on Day 2 does the job.", { rphase: 4 }),
  stop("Dr. J. Farrell: a fresh infarct, a fresh hole in an artery, and no picture of the brain since. Heparin does not dissolve the clot, and it bleeds into dead tissue. Nobody has a second stroke tonight because we waited for the MRI. If you still want it, tell me what you would do at the first headache.")),
"tx-enox": mix(tx("harm", "Day 0 · 23:30", "Enoxaparin 80 mg under the skin, two doses", "By morning the bruise at the groin had grown from 2 to 13 cm; hemoglobin 11.4 g/dL. The MRI showed small spots of blood in the infarct. The third dose was canceled, and apixaban had to wait until Day 7.",
  "Full-dose injections after such a stroke bled like heparin[@Paciaroni2007], and they cannot be switched off.", { rphase: 4 }),
  stop("M. Tran, PharmD: this is the treatment dose, not the one that prevents clots in the legs. He has a fresh infarct, and once it is in it works for twelve hours. The MRI is tomorrow. Can it wait?")),
"tx-apixaban": mix(tx("core", "Day 2 · 09:00", "Apixaban 5 mg by mouth twice daily, first dose 58 hours after he was last known well", "No bleeding and no second stroke up to Day 90. One evening tablet missed, found by the nurse’s call on Day 10; the bottle now stands beside his toothbrush.",
  "Not on the first night: no picture of the brain yet, and a fresh hole in an artery. Not on Day 14 either. ELAN started within 48 hours after strokes of his size (30-day events 2.9% early, 4.1% late)[@Fischer2023], OPTIMAS within 4 days (3.3% and 3.3%)[@Werring2024]; pooled, early was better (odds ratio 0.70, 95% CI 0.50 to 0.98) with no more brain bleeding (0.4% in both groups)[@Dehbi2025]. Having had his clot removed does not change that[@Wouters2025].", { rphase: 4 }),
  check("M. Tran, PharmD: show me the reason on paper, a scan without blood that is newer than any procedure, and a passed swallow test. Full dose is 5 mg twice daily. The lower dose is for people with two of these three: 80 years or older, 60 kg or less, creatinine 1.5 mg/dL or more. And any aspirin or ibuprofen stops on the day this begins.")),
"tx-rivarox": not("reasonable", "One tablet a day, with the evening meal. Cardiology preferred apixaban, and one such drug is enough.", "A fair alternative for someone who forgets the second dose.", { rphase: 4 }),
"tx-dabig": not("reasonable", "Twice a day, and it upsets some stomachs. Apixaban was chosen.", "It has the simplest antidote. It leaves through the kidneys, so it needs a good eGFR; his is 74.", { rphase: 4 }),
"tx-edox": not("reasonable", "Once a day. Apixaban was chosen.", "An alternative that few pharmacies near him stock.", { rphase: 4 }),
"tx-warfarin": not("low", "Days until it works, a blood test every few weeks for life, and spinach becomes a topic. Apixaban was chosen.", "In 18,201 people apixaban was better on every count: strokes and emboli 1.27% against 1.60% a year, major bleeding 2.13% against 3.09%, deaths 3.52% against 3.94%[@Granger2011]. Warfarin stays for mechanical valves and tight mitral valves. Carmen’s sister takes “the one with the blood tests.”", { rphase: 4 }),
"tx-hep-ppx": not("low", "Dr. J. Farrell: not in the first 24 hours after the procedure. He wears the sleeves until he walks.", "Injections prevent some leg clots at the price of some bleeds. The sleeves do it without the bleeds.", { rphase: 3 }),
"tx-enox-ppx": not("low", "Dr. J. Farrell: not in the first 24 hours after the procedure. He wears the sleeves until he walks.", "For a patient who stays in bed and has no other blood thinner, it is right from the second day.", { rphase: 3 }),
"tx-txa": not("low", "M. Tran, PharmD: he is not bleeding, and this drug protects clots. He has one too many.", "For wounds.", { rphase: 2 }),

"tx-nicardipine": mix(tx("harm", "Day 0 · 07:22", "Nicardipine drip, 5 then 10 mg per hour, stopped after 14 minutes", "Systolic pressure from 174 to 124. The right leg, which had still come off the bed, lay still, and he no longer closed his eyes when asked: stroke scale from 17 to 20. Drip off, bed flat, saline and phenylephrine. At 162 systolic the leg moved again after twenty minutes, and the scans started late.", PUSH, { rphase: 2 }), stop(PRESSURE)),
"tx-clevidipine": mix(tx("harm", "Day 0 · 07:22", "Clevidipine drip, stopped after 8 minutes", "Systolic pressure from 174 to 120. The right leg stopped moving and his one word was gone: stroke scale 21. The drug wears off in minutes, and so did most of the harm.", PUSH, { rphase: 2 }), stop(PRESSURE)),
"tx-labetalol": mix(tx("harm", "Day 0 · 07:20", "Labetalol 20 mg IV", "Pulse 54 and systolic pressure 136 for forty minutes. Stroke scale from 17 to 19: the right leg, and the gaze that he had been able to overcome.", "Once an artery is open again, the order reads “10 mg above 180”: a drug to have in the drawer. " + PUSH, { rphase: 2 }), stop(PRESSURE)),
"tx-hydralazine": mix(tx("harm", "Day 0 · 07:20", "Hydralazine 10 mg IV", "Nothing for ten minutes. Then systolic 112 and pulse 108, for an hour. Stroke scale from 17 to 20.", "Late, long and hard to steer: the wrong habits for a drug in this situation. " + PUSH, { rphase: 2 }), stop(PRESSURE)),
"tx-esmolol": not("low", "Dr. J. Farrell: for a torn aorta, or a racing heart that takes the pressure away. He has neither.", "At 22:40 his rate was 118 with a pressure of 148/86 and no complaint.", { rphase: 3 }),
"tx-amlodipine": not("timing", "Family doctor’s decision. If the home readings stay above 130/80 on lisinopril, this is the next tablet.", "The home log came down to 126/74 without it, helped by CPAP and less salt.", { rphase: 4 }),
"tx-lisinopril": tx("timing", "Day 2 · 08:00", "Lisinopril 20 mg by mouth every morning, his old dose", "142/78 before the first tablet, 134/76 on Day 4, 126/74 on Day 90.", "Held for the first 48 hours, while his brain needed the pressure. Then back, because over the years pressure is what counts: below 130/80 after a stroke[@Kleindorfer2021].", { rphase: 4 }),
"tx-metoprolol": not("low", "Dr. L. Haddad: he is in sinus rhythm at 76. If the fast rhythm comes back above 110 for more than an hour, 25 mg by mouth, if the pressure allows.", "A plan for next time.", { minPhase: 3, rphase: 4 }),
"tx-nimodipine": mix(not("harm", "M. Tran, PharmD: this is for the days after a ruptured aneurysm. Here it would lower his pressure and do nothing else.", "In 22 trials with 6,684 people, drugs of this family after an ischemic stroke did not change death or dependence (risk ratio 1.05, 95% CI 0.98 to 1.13)[@Zhang2019]."),
  check("M. Tran, PharmD: nimodipine belongs to subarachnoid hemorrhage. Each dose can take 20 points off his pressure, and he needs them. Do you see an aneurysm?")),
"tx-atorva": tx("core", "Day 1 · 21:00", "Atorvastatin 80 mg by mouth at bedtime (was 20 mg)", "LDL from 118 to 58 mg/dL on Day 90. No muscle pain.", "After stroke, 80 mg a day lowered the rate of a second one from 13.1% to 11.2% in five years[@Amarenco2006], and a goal below 70 mg/dL did better than one of 90 to 110[@Amarenco2020]. He has diabetes and plaque in both neck arteries. It can wait until he swallows.", { rphase: 4 }),
"tx-rosuva": not("low", "20 mg would do the same as 80 mg of atorvastatin. He already knows his tablet.", "A good second choice if his muscles complain.", { rphase: 4 }),
"tx-ezetimibe": not("timing", "LDL was 58 mg/dL on Day 90. Not needed.", "The next step if the LDL is still 70 or more after 4 to 12 weeks on the high dose.", { rphase: 4 }),
"tx-pcsk9": not("low", "LDL reached the goal with one tablet.", "Injections for people whose LDL stays high on two tablets.", { rphase: 4 }),
});

/* ================================================================ treatments: fluids, sugar, oxygen, rhythm */
Object.assign(I, {
"tx-mivf": tx("reasonable", "Day 0 · 09:30 to Day 1 · 11:00", "Normal saline 75 mL per hour", "1,610 mL by 07:00, urine 1,640 mL. Stopped when he drank by himself.", "For a man who may not drink and has had 195 mL of contrast. No dextrose in it.", { rphase: 3 }),
"tx-ns": tx("low", "Day 0 · 07:15", "Normal saline 1 L in 30 minutes", "No change in pressure or examination. The bag traveled with him to the scanner and was in the way.", "His pressure is 174 and he is not dry. A line that stays open is enough.", { rphase: 2 }),
"tx-lr": tx("low", "Day 0 · 07:15", "Lactated Ringer’s 1 L in 30 minutes", "No change in pressure or examination.", "Slightly thinner than blood, which an injured brain does not need. If he needs volume, saline.", { rphase: 2 }),
"tx-dextrose": mix(tx("harm", "Day 0 · 07:14", "Dextrose 50%, 25 g IV", "Glucose 274 mg/dL at 07:30, 166 at 09:30. Words, arm and leg unchanged. The scan started four minutes late.",
  "Below 60 mg/dL this is the treatment, at once, and it can wipe out a “stroke” in minutes. At 148 it only feeds the wrong fire.", { rphase: 2 }),
  stop("Nurse D. Brandt: his fingerstick was 148 at 07:04, and 151 in the ambulance. Sugar is for a low number. Are you sure this is his order?")),
"tx-insulin-ss": tx("reasonable", "Day 0 · 09:30 to Day 2", "Checks every 6 hours, insulin lispro only above 180 mg/dL", "Highest value 156. No insulin was ever given.", "A range of 140 to 180 is enough. The work is in the checking.", { rphase: 3 }),
"tx-insulin-gtt": mix(tx("harm", "Day 0 · 10:00 to Day 1 · 04:00", "Insulin drip, target 80 to 130 mg/dL", "At 03:10 he was sweating, pulse 104, glucose 47. Two syringes of dextrose. Stroke scale from 6 to 9 for an hour. One nurse did nothing else that night.",
  "Tight control did not help: 20.5% against 21.6% with a favorable outcome (adjusted relative risk 0.97, 95% CI 0.87 to 1.08)[@Johnston2019]. His sugar never passed 156.", { rphase: 3 }),
  stop("Dr. J. Farrell: his glucose is 139. A drip to 80 to 130 was tried in 1,151 people after a stroke. It did not improve recovery, and it brought lows[@Johnston2019].")),
"tx-o2": tx("low", "Day 0 · 07:10", "Oxygen 2 L per minute by cannula", "Saturation from 96% to 99%. Nothing else.", "In 8,003 people with a normal saturation after a stroke, routine oxygen did not reduce death or disability (odds ratio for a better outcome 0.97, 95% CI 0.89 to 1.05)[@Roffe2017]."),
"tx-o2-high": not("low", "Respiratory therapist: 96% on room air. A mask over the mouth of a man who cannot call for help is a hazard of its own.", "For smoke, for shock, for a low saturation."),
"tx-cpap": tx("timing", "Week 9", "CPAP every night, automatic pressure", "Uses it five nights in seven. Home pressure 126/75. Carmen sleeps too.", "It treats the days: less sleepiness, better mood. Fewer strokes have not been shown[@McEvoy2016]. In the first nights, with a mask on a man who has just failed a water test, it could wait.", { rphase: 4 }),
"tx-dexmed": tx("reasonable", "Day 0 · 08:02 to 09:00", "Dexmedetomidine 41 mcg over 10 minutes, then 0.3 mcg/kg per hour, by anesthesia", "Calm, eyes open to a voice, breathing by himself. Systolic never below 160.", "Light sedation keeps the examination alive: at 08:46 he could show that his fingers moved.", { rphase: 3 }),
"tx-propofol": not("low", "Dr. P. Rao: it takes the pressure away together with the wakefulness. He stayed calm without it.", "For a tube, or for a patient who fights.", { rphase: 3 }),
"tx-fentanyl": tx("reasonable", "Day 0 · 08:08 and 08:22", "Fentanyl 25 mcg IV twice, by anesthesia", "Lay still for the puncture.", "Small doses, for a needle in the groin. The urine screen found it at 11:00.", { rphase: 3 }),
"tx-diltiazem": mix(tx("harm", "Day 0 · 23:10", "Diltiazem 20 mg IV over two minutes", "Rate 74, systolic pressure 104 for forty minutes. He lost the words he had found since noon, and the right arm fell: stroke scale from 6 to 10. Saline and phenylephrine; back to 6 at 01:30. CT at 00:40: no blood.",
  "His brain needed the pressure more than his heart needed the lower rate. 118 a minute at 148/86, without a complaint, is a rhythm to write down and to discuss at 07:30. It ended by itself at 01:50.", { rphase: 3, minPhase: 3 }),
  stop("Resident Dr. L. Brandão: he has no complaint, 148/86, and the same examination as at 22:00. This drug lowers the pressure as reliably as the rate, and our floor is 140. What happens to the brain behind a freshly opened artery at 105?")),
"tx-amio": mix(tx("harm", "Day 0 · 23:20", "Amiodarone 150 mg IV over ten minutes, then 1 mg per minute, stopped at 07:40", "Sinus rhythm at 01:35, a quarter of an hour before it would have come by itself. Systolic 126 for half an hour. An inflamed vein in the left forearm, sore for a week.",
  "A drug that can bring back sinus rhythm can also send off a clot, and he had nothing on board against that. No complaint, no fall in pressure: no hurry.", { rphase: 3, minPhase: 3 }),
  check("Cardiology on call: if he stays in this rhythm he is no worse off tonight. If we push him out of it without a blood thinner on board, a clot in the atrium may leave with the first strong beat. Can this wait for rounds?")),
"tx-mag": not("low", "Magnesium 1.9 mg/dL. Nothing to correct.", "Given in the ambulance as brain protection to 1,700 people, it changed nothing[@Saver2015].", { rphase: 3 }),
"tx-kcl": not("low", "Potassium 3.9 mmol/L. Nothing to correct.", "For the heart, above 4 is nice to have. It is no reason for a burning vein.", { rphase: 3 }),
"tx-phenyleph": not("low", "Dr. J. Farrell: he makes his own pressure. Ready in a drawer in case the systolic falls below 140.", "The lowest reading of the first night was 142.", { rphase: 3 }),
"tx-hts3": not("low", "Dr. J. Farrell: nothing swells. Open sulci, midline in place, awake.", "Swelling after a large stroke peaks between Day 2 and Day 5. His infarct measures 18 mL.", { rphase: 4 }),
"tx-mannitol": not("low", "Dr. J. Farrell: nothing swells, and it would take water and pressure out of him.", "It buys hours before an operation. No operation is coming.", { rphase: 3 }),
"tx-ttm": not("low", "Dr. J. Farrell: he is at 36.6 °C. We treat a fever and we do not cool an awake man.", "Cooling after a stroke has not been shown to help.", { rphase: 3 }),
"tx-ppi": not("low", "No ulcer, no tube, no steroid. Leaving the ibuprofen out protects his stomach.", "Often started in the ICU and then forgotten for years.", { rphase: 3 }),
"tx-bowel": tx("reasonable", "Day 1 and Day 2 · 21:00", "Senna 8.6 mg, two tablets at bedtime", "Worked on Day 2. Stopped when he walked.", "Two days in bed and less to drink. A kind order that is easily forgotten.", { rphase: 4 }),
"tx-tubefeed": not("low", "He ate on Day 1.", "For a patient who still cannot swallow after a day or two.", { rphase: 4 }),
});

/* ================================================================ treatments: seizures, steroids, infection, pain, mood */
Object.assign(I, {
"tx-loraz": mix(tx("harm", "Day 0 · 07:15", "Lorazepam 4 mg IV", "Same arm, same leg, no word at all. He slept, saturation 91% on air, oxygen by mask. Nobody could examine him before noon, and anesthesia had to place a tube for the procedure.",
  "If it were a seizure, the jerks or the staring would have stopped. It was not one, and the price was his examination and his airway.", { rphase: 3, ev: ["no_change_after_lorazepam"] }),
  stop("Dr. I. Novak: where do you see a seizure? No jerks in a full minute, a clean tongue, a dry bed, eyes toward the lesion. This drug takes away the only instrument that we have for him, the examination.")),
"tx-lev-load": not("low", "Epilepsy: no seizure, no drug.", "It would not hurt him much. It would also answer a question that nobody has asked."),
"tx-lev": not("low", "Epilepsy: no seizure, no drug. If one comes, we start then.", "There is not enough evidence to give antiseizure drugs for prevention after a stroke[@Chang2022]. Levetiracetam also makes some people irritable, and he has reason enough."),
"ivmp": mix(tx("harm", "Day 0 · 09:00", "Methylprednisolone 1,000 mg IV, one dose", "Glucose 312 mg/dL in the evening, insulin for two days. Sleepless and restless for two nights. Nothing in his speech or arm changed.",
  "Steroids calm inflammation, and his trouble is a blocked pipe. In eight trials with 466 people they changed neither deaths nor function after an ischemic stroke[@Sandercock2011].", { rphase: 3 }),
  stop("M. Tran, PharmD: a gram of steroid for a diabetic with a stroke? It treats no part of this, and his sugar will pass 300 tonight. Is this the right patient?")),
"tx-dex": not("low", "No tumor, no swelling around one.", "Dexamethasone dries the leaky vessels around a tumor. An infarct swells by another road."),
"tx-ceftriax": not("low", "Infectious diseases: no infection, no antibiotic.", "Given to prevent pneumonia in 2,538 people with stroke, it changed nothing in their recovery (adjusted common odds ratio 0.95, 95% CI 0.82 to 1.09)[@Westendorp2015]."),
"tx-acyclovir": not("low", "No fever, no confusion, a start overnight, and a blocked artery that explains all of it.", "With fever and days of odd behavior it would be the first drug, before any proof.", { rphase: 3 }),
"tx-apap": tx("reasonable", "Day 0 · 15:10", "Acetaminophen 650 mg as a suppository: he had failed the water screen", "Groin pain from 3 to 1 out of 10.", "The right drug by the right route. At home it takes the place of ibuprofen for the shoulder, up to three times a day.", { rphase: 3, name: "Acetaminophen 650 mg, tablet or suppository" }),
"tx-ibuprofen": mix(tx("harm", "Day 3 · 09:00", "Ibuprofen 600 mg every 6 hours, together with apixaban", "Black stool on Day 6, hemoglobin 10.8 g/dL. Apixaban paused for five days, with a stroke six days old.",
  "Fourteen days of such a drug on top of a blood thinner went with 2.5 more serious bleeds per 1,000 people[@Lamberts2014]. He has bought it himself for years, for the shoulder, and it stands in no list. Ask, and offer something else.", { rphase: 4 }),
  stop("M. Tran, PharmD: this is how he treats his shoulder at home, and nobody knew. It raises his pressure, works against lisinopril, and turns any blood thinner into a bleed. Acetaminophen and heat instead?")),
"tx-ketorolac": mix(not("harm", "Pharmacy did not release it.", "The strongest stomach bleeder of its family, for a groin pain of 3 out of 10.", { rphase: 3 }),
  stop("M. Tran, PharmD: for which pain? This drug makes people bleed, on a day when nobody knows yet what he will need. I will send acetaminophen.")),
"tx-ondans": not("low", "He is not nauseated.", "Order it when he vomits, and before that ask for a CT: vomiting after a stroke means blood until shown otherwise."),
"tx-haldol": not("low", "Neuro ICU nurse: he is not agitated. He hits the mattress because he cannot find a word.", "Give him ten seconds, a picture card and the light on. It works better and it does not slow recovery.", { rphase: 3 }),
"tx-quet": not("low", "He slept from midnight to six.", "Sleep, glasses, daylight and his wife’s voice come first.", { rphase: 4 }),
"tx-escital": not("low", "Psychiatry: he is sad for a reason and still laughs at the dog.", "Fluoxetine for everyone after a stroke did not improve function (common odds ratio 0.95, 95% CI 0.84 to 1.08). It prevented some depressions and cost some broken bones (2.9% against 1.5%)[@FOCUS2019]. Treat a depression when it is there.", { rphase: 4 }),
"tx-melatonin": not("low", "He slept.", "Harmless. Lights out at ten did the same.", { rphase: 4 }),
"tx-baclofen": not("low", "His right side is limp, not stiff.", "Stiffness comes after weeks, if it comes. This drug makes tired people more tired."),
"tx-naloxone": not("low", "Pupils 3 mm, 18 breaths a minute, awake.", "For small pupils and slow breathing. He has neither."),
"tx-thiamine": not("low", "One beer on Sundays, two plates last night.", "For people who drink, vomit or starve."),
"tx-semaglut": not("timing", "Endocrinology: a question for his own doctor, in three months.", "It would help the diabetes. In the first weeks after a stroke he needs his appetite.", { rphase: 4 }),
"tx-suma": mix(not("harm", "He has no headache, and it is his wife who has migraine.", "Triptans narrow arteries. After a stroke they are out for good."), stop("M. Tran, PharmD: a drug that narrows arteries, for a man with a stroke? The one with migraine in this family is his wife.")),
});

/* ================================================================ normal results of the catalog that could not be true for a man who has lost his words */
Object.assign(I, {
"cssrs": undone("timing", "Nurse K. Osei: he cannot answer ten questions about his thoughts today. I ask his wife, and I watch his face.", "Every such screen is made of words. Ask again with pictures and yes-or-no cards after a few days, and at every visit.", { rphase: 3, when: "Day 0 · 12:00" }),
"breath-count": undone("low", "He says “ya” instead of numbers.", "A good test for weak breathing muscles in someone who can count. He breathes 18 times a minute, holds 96% and lifts his chest evenly.", { rphase: 1, when: "Day 0 · 07:11" }),
"fvc-nif": undone("low", "Respiratory therapist: he cannot close his lips around the mouthpiece, and the right corner leaks.", "Made for Guillain-Barré syndrome and myasthenia.", { rphase: 3, when: "Day 0 · 10:15" }),
"pft": same("low", "Thirty-two years of a pack a day would justify it in the clinic, one day. His lungs have no part in this.", { rphase: 4, when: "Week 10" }),
"sniff": same("low", "Both halves of the diaphragm move. The muscle has its nerve from the neck, and his neck is well.", { rphase: 4, when: "Day 3" }),
"us-diaphragm": same("low", "Moves well on both sides.", { rphase: 4, when: "Day 3" }),
"phrenic": same("low", "The nerve is healthy, like all his nerves.", { rphase: 4, when: "Day 5" }),
"tilt": undone("low", "Autonomic laboratory: he did not faint. Nobody straps a man with a weak side to a table and stands it up.", "For blackouts. He was awake when he was found.", { rphase: 4, when: "Day 2" }),
"stand-10": undone("low", "Nurse D. Brandt: he cannot stand for ten seconds today, let alone ten minutes.", "Lying, then standing for three minutes, is enough once he can stand.", { rphase: 3, when: "Day 0 · 10:00" }),
"ocular-motor": same("low", "On Day 0 the eyes rested to the left. Within an hour of the treatment they moved to both sides again, and on Day 3 the measurement is normal.", { rphase: 4, when: "Day 3 · 15:20" }),
"audio": rep("low", 4, "Week 13", "FINDINGS:\n- Pure tones: 24 dB on the right, 26 dB on the left, usual for his age.\n- Speech test: not scored. He hears the word and cannot always say it.\n\nIMPRESSION: Hearing good enough for conversation.",
  "Whisper his name behind each ear: he turned to both sides at 07:12, and that was the hearing test he needed. A speech test in the first week would have called him deaf."),
"laryngoscopy": rep("low", 4, "Day 1 · 16:30", "FINDINGS: Both vocal cords move and close fully. Slightly less feeling on the right side of the throat. No saliva pooled above the voice box.\n\nIMPRESSION: Normal movement of the vocal cords.",
  "The wet voice of the first morning came from saliva that he swallowed too late. By Day 1 it was clear."),
"ct-orbits-w": same("low", "No metal, no mass. The head CT had already cleared the orbits, without a needle.", { rphase: 3, when: "Day 0 · 08:10" }),
"ct-temporal": same("low", "Normal. His face is weak from above: the forehead moves.", { rphase: 4, when: "Day 2" }),
"cisterno": same("low", "It looks for a leak of spinal fluid. He has no headache, sitting or lying.", { rphase: 4, when: "Not needed" }),
});

/* ================================================================ nursing, monitoring, safety */
Object.assign(I, {
"nur-neuro-q1h": mix(nurse("core", "Day 0 · 09:30 to Day 1 · 09:30", "Every 15 minutes for 2 hours, every 30 minutes for 6 hours, then hourly. Pupils equal at every check. One check was added at 22:50 because of the monitor.",
  "The fall from 17 to 9 within the hour says that the tissue was alive. From then on the same numbers are the alarm: 4 points up, a headache or vomiting means a CT now.", { rphase: 3, ev: ["recovery_after_opening"] }),
  { result: { rows: [["07:14, before treatment", "Stroke scale 17", "", ""], ["09:30, 49 minutes after the artery was opened", "9", "", ""], ["13:00", "7", "", ""], ["22:00 and 22:50", "6", "", ""], ["06:00", "5", "", ""]] } }),
"nur-neuro-q4h": mix(nurse("harm", "Day 0 · 09:30", "At 09:30 a stroke scale of 9, at 13:30 of 7. Between them, nobody looked.", "Right for the third day on the ward. In the first hours after an artery has been opened, a bleed can take his words in ten minutes.", { rphase: 3 }),
  check("Nurse K. Osei: every four hours, tonight? After a procedure like this we look every 15 minutes, then every 30, then every hour. Do you want the usual schedule?")),
"nur-tele": mix(nurse("core", "from Day 0 · 07:02; strips read Day 1 · 07:40", "Alarm at 22:40, two strips saved, read with cardiology on morning rounds: atrial fibrillation, 3 hours 10 minutes, 90 to 130 per minute. It begins after an early atrial beat and stops by itself.",
  "The answer to the question that the CT could not answer: where did the clot come from? Monitoring after a stroke finds atrial fibrillation in about 11.5% of patients (95% CI 8.9 to 14.3)[@Kishore2014], and in 23.7% when several methods follow one another[@Sposato2015]. More than 1,500 early atrial beats a day, as he has, went with a chance of about 40%[@Gladstone2015]. It works from the first minute or not at all.",
  { rphase: 4, abn: true, ev: ["telemetry_af_30s_first_72h", "apb_burden_ge_1500_per_24h"] }),
  { result: { rows: [["Day 0 10:00 to 22:40", "Sinus, 72 to 80 bpm, about 90 early atrial beats an hour", "", ""], ["22:40 to 01:50", "Atrial fibrillation, 90 to 130 bpm", "None", "A"], ["After 01:50", "Sinus, early beats as before", "", ""], ["First 24 hours", "1,860 atrial premature beats", "", "A"]],
      trace: { type: "telemetry", opts: { time: "Day 0 · 22:40", before: 76, rate: 118, seed: 3, label: "Monitor strip, first night, 22:40" } } } }),
"nur-npo": nurse("core", "Day 0 · 07:02", "Sign on the bed. No water, no tablets, no aspirin. Mouth care every 4 hours. Told to the wife and to the neighbor.", "Carmen had tried a glass of water while she waited: it ran out of the corner of his mouth. That was the first swallow test of the day."),
"nur-diet-dys": nurse("timing", "Day 1 · 11:00", "Soft, bite-sized food, sitting upright, someone beside him, no straw. He ate half of it and asked for more salt.", "After the speech therapist’s test, not before. Thickened liquids were not needed: he drinks water from a cup without a cough.", { rphase: 4 }),
"nur-diet-reg": mix(nurse("harm", "Day 0 · 12:00", "He took a spoon of rice and a sip of juice, coughed for a minute and turned grey. Saturation 88%. At 22:00 he had 38.4 °C and a shadow at the base of the right lung. That pneumonia kept him in the hospital five days longer, and every tablet had to wait.",
  "Hospitals with a formal swallow screen saw pneumonia in 2.4% of stroke patients, the others in 5.4%[@Hinchey2005]. Food comes after the test.", { rphase: 3 }),
  stop("Speech-language pathology, N. Whitcomb: nobody has tested his swallow. His voice is wet, he coughs on his own saliva, and he cannot tell us when something goes the wrong way. Nothing by mouth until somebody has watched him drink.")),
"nur-hob30": nurse("reasonable", "Day 0 · 14:00", "Head at 30 degrees since the leg may bend. Before that, flat for the scanner and for the groin.", "Flat or raised made no difference to disability in a trial of 11,093 people (odds ratio 1.01, 95% CI 0.92 to 1.10)[@Anderson2017]. A man who coughs on his saliva is better off raised.", { rphase: 3 }),
"nur-flat": nurse("low", "Day 0 · 07:17 and 08:52 to 14:00", "Flat for the scans, and with a straight leg after the puncture. Then raised.", "It was tried as a treatment, to bring more blood to the brain. It changed nothing[@Anderson2017].", { rphase: 3 }),
"nur-aspiration": nurse("core", "Day 0 · 07:02", "Suction at the bed. Mouth clean. Upright for everything that goes in.", "When a fever comes after a stroke, look at the chest first."),
"nur-seizure": nurse("low", "Day 0 · 07:10", "Padded rails up, suction ready.", "Nothing points to a seizure. The rails make a man with half a visual field feel locked in."),
"nur-fall": nurse("reasonable", "Day 0 · 07:10", "Bed low, brakes on, call bell on the LEFT side, where he sees it.", "Whoever puts the bell on his right has taken it away from him."),
"nur-bp-goal": nurse("core", "Day 0 · 08:41 to Day 1 · 08:41", "Systolic 140 to 180 for 24 hours after the artery was opened. Highest 172, lowest 142. No drug was given in either direction.",
  "Two borders, and the lower one matters as much. Before the artery was open: leave it alone below 185/110. After it: fewer people were independent with a target below 140 than with 140 to 180 (39.4% against 54.4%)[@Nam2023], and a target below 120 did harm[@Yang2022].", { rphase: 3 }),
"nur-io": nurse("reasonable", "Day 0 · 09:30 to Day 1 · 07:00", "In: 1,610 mL of saline, 195 mL of contrast. Out: 1,640 mL of urine.", "Contrast, a drip and no drink: worth a line on the chart for one day.", { rphase: 3 }),
"nur-foley": mix(nurse("harm", "Day 0 · 07:18", "It took six minutes in the ED while the scanner waited, and it stayed until Day 3 because nobody asked. On Day 4 he had 38.6 °C, burning urine and a second course of drugs. Home on Day 7.",
  "Early catheters after a stroke go with a poorer outcome (adjusted odds ratio 1.40, 95% CI 1.13 to 1.74)[@Ouyang2021]. That is an association, not proof. The bladder scan at 16:00 showed 110 mL.", { rphase: 4 }),
  check("Nurse D. Brandt: his bladder is not full and he is on his way to the scanner. A catheter costs five minutes now and an infection later. May I use an external one?")),
"nur-cath": nurse("low", "Day 0", "Not needed. Bladder scan 110 mL.", "For a bladder that does not empty. His does.", { rphase: 3 }),
"nur-scd": nurse("core", "Day 0 · 15:00 to Day 2", "Sleeves on both legs from 15:00, until he walks. Skin intact.", "In 2,876 immobile patients after a stroke the sleeves lowered leg clots from 12.1% to 8.5%[@CLOTS2013], without thinning the blood.", { rphase: 3 }),
"nur-stockings": mix(nurse("harm", "Day 0 to Day 3", "A blister on the right heel, where he feels pressure late and could not say so. It healed in three weeks.", "Thigh-length stockings did not prevent clots after a stroke (10.0% against 10.5%) and broke the skin in 5% against 1%[@CLOTS2009].", { rphase: 4 }),
  check("Nurse K. Osei: we stopped using these after strokes. They do not prevent clots and they hurt the skin. Shall I put on the compression sleeves?")),
"nur-mobility": nurse("timing", "Day 0 · 14:00 chair, Day 1 · 15:00 on his feet", "In a chair on the first afternoon. With the therapist on Day 1, 60 m on Day 2, 150 m and two flights on Day 4.", "Early is good, a lot on the first day is not: 2,104 people were tested, and those with frequent, heavy exercise within 24 hours had lower odds of a good outcome[@AVERT2015].", { rphase: 4 }),
"nur-bedrest": nurse("low", "Day 0 · 08:52 to 14:00", "Right leg straight for five hours, for the groin. Then up.", "Each needless day in bed costs strength, and a clot in the leg is born there.", { rphase: 3 }),
"nur-temp": nurse("reasonable", "Day 0 to Day 2", "36.6 to 36.9 °C at every reading.", "Fever after a stroke goes with a poorer outcome and has a cause. Look for it, above all in the chest.", { rphase: 3 }),
"nur-glucose": nurse("core", "Day 0 · 09:30 to Day 2", "139, 142, 156, 134, 128 mg/dL. No insulin needed.", "Between 140 and 180 is fine. Below 60 is an emergency that looks like a new stroke.", { rphase: 3 }),
"nur-iv": nurse("core", "Day 0 · 07:06", "18-gauge at the left elbow from the ambulance, 20-gauge in the left forearm. Nothing in the weak arm.", "Contrast for the arteries goes in fast and needs a large vein at the elbow. In the right arm he would feel a leak late and could not say so."),
"nur-code": nurse("core", "Day 0 · 07:41", "Full code. The health care agent form names his wife; a copy was in the chart at 07:41. Mrs. Vidal said the sentence by heart: “Do what you can, but do not leave me in a bed where I cannot talk.”", "One minute, before the consent and not after it. She decided for him within eight minutes because he had told her two years ago what he wanted.", { rphase: 2 }),
"nur-restraint": mix(nurse("harm", "Day 0 · 12:00", "The left hand was tied: the only one that worked, and the only one that could speak for him. He fought it for an hour, 178/94. His wife untied it.", "His left hand taps the watch, turns the key and strokes the blanket. It is his voice today.", { rphase: 3 }),
  stop("Nurse K. Osei: he is not pulling at anything. He hits the mattress when a word does not come. If I tie the good hand, he has nothing left to talk with.")),
"nur-sitter": nurse("low", "Day 0", "His wife was in the chair beside him all night.", "He is not confused and does not climb out of bed.", { rphase: 3 }),
"nur-delirium": nurse("reasonable", "Day 0 to Day 4", "Glasses out of the purse, clock in view, lights out at ten, wife’s voice, radio in Spanish at noon.", "Cheap, kind, and more effective than any drug against confusion.", { rphase: 3 }),
"nur-splint": nurse("low", "Day 1", "Not needed. Arm on a pillow, hand open, never pulled by the arm.", "For a hand that stays clenched. His opened on Day 1.", { rphase: 4 }),
"nur-turn": nurse("reasonable", "Day 0 · 09:30 to Day 1", "Every 2 hours during the first night. Skin intact.", "At 22:40 they were turning him when the alarm rang, and for a moment everyone blamed the movement.", { rphase: 3 }),
"nur-spo2": nurse("reasonable", "Day 0 · 07:02", "96% on room air at the door, 96 to 98% later. During sleep brief dips to 88%, with snoring.", "The dips belong to a story that his wife could have told you: he stops breathing at night.", { rphase: 3 }),
"nur-driving": nurse("core", "Day 4", "Told to him and to his wife, on paper, in both languages: no driving until the field test and the clinic visit. He looked at the car key for a long time.", "Thirty-one years behind the wheel of a bus. Say why, say until when, and say who decides. On Day 90 he got daylight driving back.", { rphase: 4 }),
"nur-discharge": nurse("core", "Day 4 · 13:00", "At home one tablet at eight and one at eight; the nine o’clock of the hospital stays in the hospital. No ibuprofen, no aspirin. 911 first, Lucía second. Carmen said it back to us; he said “ya,” and this time it meant “done.”", "Let them say it back. The one tablet that he missed was found by a phone call on Day 10.", { rphase: 4 }),
});

/* ================================================================ two orders that the catalog does not have */
Object.assign(I, {
"ct-head-24h": rep("reasonable", 4, "Day 1 · 08:50",
  "TECHNIQUE: CT of the head without contrast.\n\nCOMPARISON: CT of Day 0, 07:21.\n\nFINDINGS:\n- Left insula, left lentiform nucleus and the white matter above it are now clearly dark, with sharp edges.\n- No blood in the infarct or elsewhere.\n- The left middle cerebral artery is no longer dense.\n- The six cortical regions of its territory look normal. No swelling, midline in place.\n\nIMPRESSION: Small infarct in the deep territory of the left middle cerebral artery, no hemorrhage. The artery looks open.",
  "It answers the question that has to be answered before the first blood thinner, is there blood, for about half the price of an MRI. The team chose MRI because it also measures the infarct, and the size sets the day for the tablets. One of the two is enough.",
  { abn: true, ev: ["ct_no_blood", "ct_no_mass_effect", "mri_dwi_territorial_L_mca", "mri_small_infarct"] }),
"clot-path": rep("low", 4, "Day 6",
  "SPECIMEN: Clot from the left middle cerebral artery, 12 mm, dark red.\n\nMICROSCOPY:\n- Layers of red cells and fibrin, platelets along the edge.\n- No bacteria and no fungi on special stains.\n- No cholesterol crystals, no calcium, no tumor cells.\n\nDIAGNOSIS: Fresh thrombus.",
  "In pooled studies clots from the heart held more fibrin than others, but the overlap is too wide to name the source in one person[@Huang2022]. What it does say: no infection, no tumor, no crumbs of plaque. The report was still open when he went home, and the treatment did not wait for it.",
  { ev: ["clot_no_bacteria"] }),
});

/* ---------- replies that fit the hour in which an order is placed (round 1) ---------- */
const up = (id, o) => { if (!I[id]) throw new Error("stroke orders: no " + id); I[id] = mix(I[id], o); };
const early = (text, ...ids) => ids.forEach(id => up(id, { early: text }));
const now1 = (id, result, o) => up(id, Object.assign({ rphase: 1, when: undefined }, o, result ? { result } : {}));     /* the same reply in every phase, so without a clock time */
const warn = (text, ...ids) => ids.forEach(id => { I[id] = Object.assign({}, I[id], { alert: Object.assign({}, I[id].alert, { text }) }); });

/* the two clot-dissolving drugs: the pharmacist keeps the kit closed, and the notes stay true */
const NOLYSIS = "Dr. S. Lindqvist can puncture in thirty minutes, and after 4.5 hours two trials could not show a gain from a drug before the catheter[@Albers2024 @Xiong2026]. So nothing was injected, and every later note says “no lytic”.";
up("tx-tnk", { name: "Tenecteplase 0.25 mg/kg IV bolus (20.5 mg)", rphase: 2, when: undefined, early: "M. Tran, PharmD: not before a CT. Nobody knows yet whether this is a blocked artery or a bleed. The kit comes along to the scanner; at 82 kg the dose is 20.5 mg, once.",
  result: { given: false, action: undefined, effect: undefined, text: "Not given. M. Tran checked the dose with you, 20.5 mg, left the kit closed and called Dr. I. Novak. " + NOLYSIS + " If you had pushed it: the clot most likely where it was at the first picture of 08:24, the artery open at the same minute, 08:41, and a groin that needs 25 minutes of pressure instead of 5. In a hospital without a catheter team this would be the treatment, now." } });
up("tx-tpa", { name: "Alteplase 0.9 mg/kg IV over 60 min (73.8 mg)", rphase: 2, when: undefined, early: "M. Tran, PharmD: not before a CT. Nobody knows yet whether this is a blocked artery or a bleed. At 82 kg the dose is 73.8 mg, 7.4 mg of it first; it stays in my bag.",
  result: { given: false, action: undefined, effect: undefined, text: "Not given. M. Tran checked the dose with you, 73.8 mg, left the kit closed and called Dr. I. Novak. " + NOLYSIS + " If you had started it: an hour on a pump that travels with him, and a tongue that may swell on the right side, because he takes lisinopril and his insula is injured. Then the drip stops, anesthesia stands beside him, and the artery opens twenty minutes later than 08:41." } });
warn("M. Tran, PharmD: the kit is in my hand, and it stays closed until you tell me three things. Does the CT show no blood? He was last known well at 23:00: which picture shows me that there is tissue to save? And can anybody take this clot out, and how soon? He takes lisinopril, so I will watch his tongue[@Hill2003]. Dose at 82 kg: 20.5 mg, once.", "tx-tnk");
warn("M. Tran, PharmD: three questions first. No blood on the CT? A picture that shows tissue to save? And nobody who can take the clot out? This one also needs an hour on a pump. He takes lisinopril: airway kit, epinephrine, diphenhydramine and a steroid stay with me[@Hill2003]. Dose at 82 kg: 73.8 mg, of which 7.4 mg first.", "tx-tpa");

/* names and words that people type */
up("tx-lisinopril", { name: "Lisinopril 20 mg daily, his home dose (30 days)" });
up("tx-asa", { name: "Aspirin 81 mg by mouth, once a day" });
up("bmp", { name: "Basic metabolic panel (sodium, potassium, creatinine, glucose)", syn: "chem 7 electrolytes sodium level potassium level creatinine kidney function renal egfr glucose bun calcium" });
up("c-pt", { name: "PT evaluation and treatment (physical therapy)", syn: "pt physical therapy physiotherapy walking gait balance" });
up("c-ot", { name: "OT evaluation and treatment (occupational therapy)", syn: "ot occupational therapy hand arm function daily living driving" });
up("c-nir", { syn: "neurointervention neurointerventional neuro-interventional neuro-ir interventional neuroradiology endovascular angiography team angiogram thrombectomy team" });
up("nur-tele", { syn: "telemetry cardiac monitor rhythm strip monitor strip heart monitor" });
up("cta-ctp", { includes: ["ct-head", "cta-hn", "ctp"], desc: "Plain CT, CT angiogram and perfusion, on one table" });

/* read it yourself first */
["thrombectomy", "mri-brain-wo"].forEach(id => up(id, { look: true }));

/* ordered a second time */
up("ecg", { repeat: "ecg-night" });
up("ct-head", { repeat: { 3: "ct-head-now", 4: "ct-head-24h" } });
I["ecg-night"] = mix(lab("reasonable", 3, "Day 0 · 22:52", [["Rate", "112 per minute, 90 to 130", "60–100", "H"], ["Distances between beats", "No two alike", "Equal", "A"], ["P waves", "None that repeat; in V1 the baseline trembles", "One before each beat", "A"], ["QRS duration", "92 ms", "< 120", ""], ["ST segments and T waves", "No acute change", "", ""]],
  "The team kept only the strip of the monitor. Twelve leads are better proof: they show the upper chambers in V1 and exclude a heart attack behind a fast pulse. Order them while the rhythm is still there."),
  { result: { text: "Recorded on Day 0 at 22:52, while the monitor was calling.\n\nMACHINE READING: “Undetermined rhythm, to be confirmed by a physician.”", trace: { type: "ecg", opts: { rhythm: "af", rate: 112, seed: 9, qrs: 92, label: "12-lead ECG, 22:52" } } } });

/* harmful in every phase: the consequence comes at once and names no later hour */
const PRES2 = "Dr. I. Novak: which number are you aiming for, and why? Part of his brain has just lived on very little blood, and the pressure carries what still arrives. Below 185/110 nothing that we might give him needs a lower one.";
const LATER = { pre: { means: "In the first hours after a stroke the pressure is left alone, unless it is very high or a treatment asks for a lower number." } };
warn(PRES2, "tx-nicardipine", "tx-clevidipine", "tx-labetalol", "tx-hydralazine");
now1("tx-nicardipine", { effect: "Within a quarter of an hour the systolic pressure was 50 lower. The right leg, which had still come off the bed, lay still, and he no longer closed his eyes when asked: three points more on the stroke scale. Drip off, bed flat, saline and phenylephrine. Twenty minutes after the pressure was back, the leg moved again." }, { interp: LATER });
now1("tx-clevidipine", { effect: "The systolic pressure fell by 50 within minutes. The right leg stopped moving, and he had no word left. The drug wears off in minutes, and so did most of the harm." }, { interp: LATER });
now1("tx-labetalol", { effect: "Pulse 54, and a systolic pressure 40 lower for forty minutes. As long as it lasted he had two points more on the stroke scale." }, { interp: LATER });
now1("tx-hydralazine", { effect: "Nothing for ten minutes. Then the systolic pressure fell by 60 and the pulse rose to 108, for an hour. Three points more on the stroke scale." }, { interp: LATER });
warn("Nurse: his fingerstick was 148 at the door and 151 in the ambulance, and he has not been low since. Sugar is for a low number. Are you sure that this is his order?", "tx-dextrose");
now1("tx-dextrose", { effect: "Glucose 274 mg/dL after a quarter of an hour, 166 two hours later. Words, arm and leg unchanged." });
now1("tx-loraz", { effect: "Same arm, same leg, and no word at all. He slept for hours, with 91% on air and oxygen by mask. Nobody could examine him, so nobody knew whether he was better or worse." });
now1("tx-ns", { effect: "No change in pressure or examination. One more thing on the bed when it has to move." });
now1("tx-lr");
warn("Dr. P. Rao, anesthesia: he is awake, he coughs, he holds 96% on air. If I put him to sleep now, his pressure drops, you lose your examination, and whatever comes next starts fifteen minutes later. I will stay beside him with the equipment. Do you want the tube anyway?", "intubation");
now1("intubation", { text: "PROCEDURE: Tube through the mouth, first attempt, after etomidate and rocuronium.\n\nCOURSE: Systolic pressure 104 for six minutes after the injection, corrected with phenylephrine. Everything that was planned for this hour came fourteen minutes later. From then on nobody could examine his speech or his arm. The tube came out six hours later." });
now1("ivmp", { effect: "Twelve hours later his glucose was 312 mg/dL, and he needed insulin for two days. Two nights without sleep. Nothing in his speech or his arm changed." });
now1("tx-eptifib", { effect: "Nothing changed in his words or his arm. Every place where a needle had gone in kept bleeding, the largest for 50 minutes; hemoglobin from 14.6 to 11.9 g/dL. The drip was stopped." });
warn("M. Tran, PharmD: an anticoagulant by drip, before anybody knows what he will need next? In the trial that tried it in stroke, three times as many people died[@Adeoye2024].", "tx-argatroban");
now1("tx-argatroban", { effect: "Nothing changed in his words or his arm. PTT 74 s when the next needle was due, and a sandbag on the puncture site until midnight." });
now1("nur-foley", { text: "It took six minutes, and the next bed move waited for it. It stayed for three days, because nobody asked. On the fourth he had 38.6 °C, burning urine and an antibiotic." });
now1("nur-restraint"); now1("nur-stockings", { text: "A blister on the right heel within two days, where he feels pressure late and could not say so. It healed in three weeks." });
["tx-ketorolac", "tx-clopidogrel", "tx-ticagrelor", "tx-esmolol", "tx-ppi", "tx-semaglut", "lp-lvp", "wada", "central-line", "bipap", "vent", "hbo", "tms", "ivc-filter"].forEach(id => now1(id));
now1("tx-dapt", { text: "Not given. Dr. I. Novak: two antiplatelet drugs are for small strokes and TIAs. His began with 17 points." });
now1("tx-ttm", { text: "Not given. Dr. J. Farrell: he has no fever. We treat one when it comes, and we do not cool an awake man." });
now1("tx-haldol", { text: "Not given. He is not agitated. He hits the mattress because he cannot find a word." });
now1("tx-propofol", { text: "Not given. Dr. P. Rao: it takes the pressure away together with the wakefulness, and he is calm." });
now1("tx-phenyleph", { text: "Not given. Dr. J. Farrell: he makes his own pressure. It lies ready in a drawer in case it falls." });
now1("nur-cath", { text: "Not needed. His bladder is not full." });

/* heparin: the night it could be given, and why not before */
warn("M. Tran, PharmD: heparin does not dissolve a clot, and it bleeds into brain that has just died. Which scan tells me that there is no blood in his head, and how old is it? If you still want it, say what we do at the first headache.", "tx-heparin");
up("tx-heparin", { rphase: 3, when: undefined, result: { action: "Heparin infusion, no bolus, stopped after five hours", effect: "PTT 92 s after four hours. An hour later the groin was tense, with a hematoma of 12 cm, a systolic pressure of 118 and two points more on the stroke scale. Protamine, an hour of pressure on the groin, a unit of blood. The CT showed a few spots of blood in the infarct. The tablet that he needs had to wait until Day 9." } });
warn("M. Tran, PharmD: this is the treatment dose, not the one that prevents clots in the legs. He has a fresh stroke, and once it is in it works for twelve hours. Which scan says that there is no blood? And can it wait for the next one?", "tx-enox");
up("tx-enox", { rphase: 3, when: undefined, result: { effect: "By the next morning the bruise at the groin had grown from 2 to 13 cm; hemoglobin 11.4 g/dL. The next scan showed small spots of blood in the infarct. The third dose was canceled, and the tablet that he needs had to wait until Day 7." } });
early("M. Tran, PharmD: not now. No scan has excluded blood yet, or the next step is a needle in an artery. Once this runs, a clot-dissolving drug and a puncture are both off the table.", "tx-heparin", "tx-enox");

/* values that were not known yet */
up("tx-kcl", { result: { text: "Not given. Potassium 4.1 mmol/L in the first blood. Nothing to correct." }, early: "No potassium is back yet, and nobody gives it blind." });
early("No magnesium is back yet, and nobody gives it blind.", "tx-mag");
up("crani-decomp", { result: { text: "Not done. Neurosurgery: the artery is open and the core was small. We take off a piece of skull when most of the territory swells." }, early: "Neurosurgery: nothing swells in the first hour. Call us if most of the territory is lost." });
warn("Dr. J. Farrell: his glucose has never been above 160. A drip to 80 to 130 was tried in 1,151 people after a stroke. It did not improve recovery, and it brought lows[@Johnston2019].", "tx-insulin-gtt");
warn("Nurse: every four hours, today? In the first hours we look every 15 minutes, then every 30, then every hour. Do you want the usual schedule?", "nur-neuro-q4h");
warn("Neurointerventional team: a stent is for an artery that is narrowed by half or more. What does the CT angiogram say? And it asks for two antiplatelet drugs for a month, whatever else he may need.", "cas");
warn("Cardiology, Dr. L. Haddad: this is a tube down the throat of a man who does not swallow safely. Which result would change what you do?", "tee");
up("tx-metoprolol", { early: "Not given, by vein or by mouth. The pulse is fast, the pressure is good, and he feels well. A beta blocker takes the pressure along with the pulse, and tonight his brain needs the pressure more." });

/* right, and too early: what the team says until then */
early("Dr. S. Lindqvist: I need a CT without blood, a picture of the blocked artery, and somebody who signs. Thirty minutes after your call I puncture. The choice itself is made under Decision.", "thrombectomy");
early("Dr. I. Novak: not now. It takes 45 minutes that he does not have, and a fresh hole beside the spinal canal closes the door to a clot-dissolving drug. Which question would it answer?", "lp", "lp-fluoro");
early("Not now. The cuff shows what you need to know, and ten minutes are worth more than a line.", "art-line");
early("Not now. He needs nothing in his stomach in the next hours, and a tube through the nose bleeds if a clot-dissolving drug follows.", "ng-tube");
early("Nobody has looked at his vessels yet.", "evt-cvt"); up("evt-cvt", { rphase: 2, when: undefined });
early("Vascular surgery: below 50% we do not operate, and nobody operates in the first hours. What does the CT angiogram say?", "cea-op", "cas");
early("Not now. Nobody has found a reason for it.", "laao", "pfo-close", "vns");
early("Not now. The monitor over his bed has just begun to look, and it costs nothing.", "ilr");
early("Not before the bedside test with a glass of water.", "peg", "fees", "mbs", "laryngoscopy", "nur-diet-dys");
early("Nursing: 81 or 325, not now. The tablet waits for two things: a scan without blood that is newer than any procedure, and a passed swallow test.", "tx-asa");
early("M. Tran, PharmD: nobody has written down a reason for it, and no scan so far allows it. Ask me again when both are on paper.", "tx-apixaban", "tx-rivarox", "tx-dabig", "tx-edox", "tx-warfarin");
early("Not today. Nothing that thins the blood before the scans and the first 24 hours are over. Compression sleeves do that job.", "tx-hep-ppx", "tx-enox-ppx");
early("A tablet for the coming years. He may not swallow today, and nothing is lost if it starts tomorrow.", "tx-atorva", "tx-rosuva", "tx-ezetimibe");
early("He may not swallow today. It starts with his first supper.", "tx-bowel");
early("An injection for people whose LDL stays high on two tablets. He has not had the full dose of one yet.", "tx-pcsk9");
early("Held for now. The brain needs the pressure, and he may not swallow a tablet.", "tx-lisinopril", "tx-amlodipine");
["tx-hts3", "tx-mannitol"].forEach(id => up(id, { rphase: 2, when: undefined })); early("Nothing says that anything swells. He is awake, and nobody has seen a picture yet.", "tx-hts3", "tx-mannitol");
early("A line that stays open is enough for the next hour. Fluid comes when he has a bed and still may not drink.", "tx-mivf");
early("At 148 mg/dL he needs no insulin.", "tx-insulin-ss", "tx-insulin-gtt");
early("After a sleep test, and that comes later.", "tx-cpap");
early("Dr. P. Rao: only when he has to lie still for something. He is calm, and you need the examination.", "tx-dexmed", "tx-fentanyl");
early("Not today. One day on saline does him no harm, and somebody tests his swallow first.", "tx-tubefeed");
up("tx-acyclovir", { rphase: 2, when: undefined }); early("No fever, no confusion, and it began overnight. Look at the pictures first.", "tx-acyclovir");
early("He has no fever and shows no pain, and he may not swallow a tablet.", "tx-apap");
early("Not given. M. Tran, PharmD: nothing hurts, he may not swallow, and it makes bleeding more likely on a day when nobody knows yet what he will need.", "tx-ibuprofen");
early("Not now. He is calm, and you need him awake.", "tx-quet", "tx-melatonin");
early("Not on the first day. Ask him about his mood when he can answer.", "tx-escital");
early("Nobody has seen blood. Ask again if the CT shows it.", "tx-txa");
early("Not needed yet: somebody repeats the stroke scale with every step of the alert. The schedule is written when he has a bed.", "nur-neuro-q1h", "nur-neuro-q4h");
early("No new order needed: it has been running since 07:02. Sinus rhythm with early beats, alarms on, every strip kept.", "nur-tele");
early("No new order needed: it is running. 96% on room air, so he needs no oxygen.", "nur-spo2");
early("The nurse puts the tray away. Nothing by mouth before somebody has tested his swallow.", "nur-diet-reg");
early("At 30 degrees now, flat in the scanner.", "nur-hob30", "nur-flat");
early("His wife sits beside him, and the nurse stays with him during a stroke alert.", "nur-sitter");
early("Glasses, clock and a quiet night come with the bed.", "nur-delirium");
early("For now: nobody treats 174/92, and everybody calls above 185/110. The range for later is written when the decision has been made.", "nur-bp-goal");
early("This comes with the bed. He is about to move.", "nur-io", "nur-scd", "nur-turn", "nur-bedrest", "nur-splint", "nur-mobility");
early("36.7 °C at the door. It is taken again with every set of vital signs.", "nur-temp");
early("148 mg/dL at 07:04. The next check comes in six hours, and at once if anything changes.", "nur-glucose");
early("Full code until somebody says otherwise. His wife signed as his agent two years ago, and the form is being looked for.", "nur-code");
early("True, and too early to talk about. He hears it when he can answer.", "nur-driving");
early("Nobody goes home today.", "nur-discharge");

/* ================================================================ round 2: the same request at another hour */
warn("Nursing: the MRI first, then the swallow test at 10:30. If both are good he gets it at half past eleven. And until when: for good, or until something better begins?", "tx-asa");
I["tx-asa325"] = mix(not("low", "Dr. J. Farrell: no aspirin on this day. He may not swallow, he has a fresh hole in an artery, and nobody has seen his brain since the procedure.",
  "A good dose for another patient: 160 to 300 mg a day, begun within 48 hours, is what the large trials of ordinary strokes tested[@Minhas2022]. Here it has to wait for the swallow test and for a new picture, and by then there is a better drug.", { rphase: 3 }),
  { early: "Nursing: this is the dose from the plan of the ED, “after a swallow screen”. Nobody has tested his swallow, and nobody has decided about a clot-dissolving drug or a puncture. The tablet stays in the drawer.",
    result: { byPhase: { 4: { text: "Not given. One tablet of 81 mg at 11:30 on Day 1, after the MRI and the swallow test, is enough: a bridge of one day, until the better drug begins." } } } });

/* EEG without a question */
const EEGQ = { alert: { level: "caution", text: "EEG technologist: paste, 21 electrodes and half an hour of recording. The scanner is free now. What have you seen that looks like a seizure?",
  byPhase: { 2: { text: "EEG technologist: he lies on the scanner table, and I need forty minutes with him. What have you seen that looks like a seizure?" }, 3: { text: "EEG technologist: I can come at 11:40. The nurse tells me that he gets better from hour to hour. Which spell do you want me to catch?" }, 4: { text: "EEG laboratory: nobody has seen a spell, and he is better every day. Which question should the tracing answer?" } } } };
["eeg", "ceeg", "eeg-ext", "eeg-sd", "eeg-24", "emu"].forEach(id => { I[id] = Object.assign({}, I[id], EEGQ); });
I["eeg-rapid"] = Object.assign({}, I["eeg-rapid"], { alert: Object.assign({}, I["eeg-rapid"].alert, { byPhase: { 3: EEGQ.alert.byPhase[3], 4: EEGQ.alert.byPhase[4] } }) });

/* the second call to a colleague. The visits of a later phase are hidden orders: “again” finds them */
const visit = (id, value, rphase, when, text, who, here) => { I[id] = ask(value, rphase, when, text, here || "", by(who)); const b = I[id.replace(/-\d$/, "")]; b.result = Object.assign({}, b.result, { byPhase: Object.assign({}, b.result.byPhase, { [rphase]: { when, text } }) }); b.interp = Object.assign({}, b.interp, { byPhase: Object.assign({}, (b.interp || {}).byPhase, { [rphase]: { here: here || "" } }) }); };
visit("c-stroke-2", "core", 2, "Day 0 · 07:38", "I am standing behind you, and for one minute I say nothing. Show me where the clot is. Tell me how much is gone and how much can still be saved. Then tell me what you want to do, and whom you have to call for it.", "Dr. I. Novak");
visit("c-stroke-3", "core", 3, "Day 0 · 23:00", "You did the hard part this morning. Tonight the work is watching. Call me for four points more on the scale, a new headache, vomiting, or a pressure outside the range. A number on a monitor, in a man who feels well and has not changed, can wait for daylight. Write down when it began and when it stops.", "Dr. I. Novak");
visit("c-stroke-4", "core", 4, "Day 1 · 11:45", "Three questions, in this order. What made the clot? How large is the infarct? On which day does he take the first tablet? Then tell me which trial you would show to a colleague who wants to wait for two weeks. And sit down with his wife before the meeting. She has a question that she has not asked any of us.", "Dr. I. Novak");
visit("c-nir-3", "core", 3, "Day 0 · 09:05", "One pass, and about 95% of the territory is back. One small branch behind is still slow, and I leave it alone: a catheter up there would risk more than it could save. Look at the groin and at both feet with every neuro check; the leg stays straight until two. Swelling, back pain or a cold foot: call me. Four points worse: CT and CT angiogram first, and call me while he is on the way.", "Dr. S. Lindqvist");
visit("c-nir-4", "low", 4, "Day 1 · 10:15", "I have seen the MRI. The trunk is open, and the strip behind the slow branch is healthy. In the groin a soft bruise of 3 cm without a sound over it. From our side nothing stands in the way of a blood thinner. We are done, and I would like to hear him say his name.", "Dr. S. Lindqvist");
visit("c-pharm-3", "reasonable", 3, "Day 0 · 10:30", "On hold: lisinopril, metformin and aspirin. Ready in the drawer: labetalol and nicardipine, for a systolic pressure above 180 and for nothing else. Contrast of the day 195 mL; the creatinine is on the list for tomorrow. And the ibuprofen is on his chart now, in red.", "M. Tran, PharmD");
visit("c-pharm-4", "reasonable", 4, "Day 1 · 12:00", "Apixaban 5 mg twice daily, the full dose: 67 years, 82 kg, creatinine 1.0. Nothing on his list gets in its way. Aspirin ends with the first tablet, ibuprofen has ended. We give it at nine and nine. At home he will do better with eight and eight, because his morning pills already live beside the coffee. The evening one still needs a place.", "M. Tran, PharmD");
visit("c-nicu-4", "low", 4, "Day 1 · 09:30", "Twenty-four hours, no drug for his pressure: highest 172, lowest 142. Stroke scale 4. The first episode of that rhythm came and went without us. He leaves for the stroke unit at six this evening, with a monitor. We need the bed, and he does not need us. That is how I like it.", "Dr. J. Farrell");
up("c-stroke", { repeat: { 2: "c-stroke-2", 3: "c-stroke-3", 4: "c-stroke-4" } });
up("c-nir", { repeat: { 3: "c-nir-3", 4: "c-nir-4" } });
up("c-pharm", { repeat: { 3: "c-pharm-3", 4: "c-pharm-4" } });
up("c-nicu", { repeat: { 4: "c-nicu-4" } });
[["c-neuro", "That is still you."], ["c-nrad", "Dr. T. Feld: the reports of all his scans are in the chart. Ring me for a new scan or for a new question."], ["c-anes", "Dr. P. Rao: one hour of light sedation, and nothing since. We have no further part in this."],
  ["c-interp", "The line is open day and night. Carmen prefers English. For him: one short sentence in Spanish at a time, and then wait."], ["c-medicine", "Internal medicine: we have read your note and take our list back. Call us for his sugar or his kidneys at any hour."],
  ["c-nsgy", "Neurosurgery: no blood, no swelling, an open artery. Nothing has changed for us."], ["c-nephro", "Nephrology: creatinine 1.0 mg/dL after 195 mL of contrast. We sign off."], ["idc", "Infectious diseases: no fever since then. We sign off."],
  ["c-epilepsy", "Epilepsy: no spell, no drug. The same answer as before."], ["c-ir", "Still the wrong team. The people you need are called neurointerventional surgery."]].forEach(([id, text]) => up(id, { repeat: text }));

/* the same blood, a day later */
I["bmp-day1"] = lab("reasonable", 4, "Day 1 and Day 2 · 06:00", [["Creatinine, Day 1", "1.0 mg/dL", "0.70–1.30", ""], ["Creatinine, Day 2", "1.0 mg/dL", "0.70–1.30", ""], ["Potassium, Day 2", "4.2 mmol/L", "3.5–5.1", ""], ["Glucose, Day 1", "128 mg/dL", "70–139 (random)", ""], ["Glucose, Day 2", "131 mg/dL", "70–139 (random)", ""]], "After 195 mL of contrast in one morning the creatinine is lower than on arrival. Metformin comes back on Day 2.");
I["cbc-day1"] = lab("reasonable", 4, "Day 1 and Day 2 · 06:00", [["Hemoglobin, Day 1", "14.1 g/dL", "13.5–17.5", ""], ["Hemoglobin, Day 2", "14.0 g/dL", "13.5–17.5", ""], ["Platelets, Day 2", "208 ×10³/µL", "150–400", ""]], "No hidden bleed at the groin, and no barrier to the tablets.");
up("bmp", { repeat: { 4: "bmp-day1" } }); up("cmp", { repeat: { 4: "bmp-day1" } }); up("cbc", { repeat: { 4: "cbc-day1" } });
up("poc-glucose", { repeat: "148 mg/dL at 07:04. The next one comes with the bed, then one every six hours: see the vital signs under Flowsheets." });
up("trop", { repeat: "The second value, at 10:10 on Day 0, was 19 ng/L. Flat." });
I["ct-head-now"] = { value: "low", when: undefined, result: { given: false, text: "Not done. His examination is stable, and the next picture is the MRI of tomorrow morning. With four points more, a new headache or vomiting he goes to the scanner at once, and nobody has to ask you." }, interp: { here: "After a reopened artery the examination decides about the next CT. Hourly checks find a bleed earlier than a scan by the clock." } };

/* orders of the first night carry that name, not the hour at which the phase begins */
["tx-heparin", "tx-enox", "tx-hep-ppx", "tx-enox-ppx", "tx-kcl", "tx-mag", "ct-head-now", "tx-asa325"].forEach(id => { const r = I[id].result || {}; I[id] = Object.assign({}, I[id], { when: "First night", result: Object.assign({}, r, { byPhase: Object.assign({}, r.byPhase, { 4: Object.assign({ when: "Day 1" }, (r.byPhase || {})[4]) }) }) }); });

/* comments that knew more than their hour */
const hush = (id, here) => up(id, { interp: { pre: Object.assign({}, (I[id].interp || {}).pre, { here }) } });
hush("c-nicu", "Alarms on, strips on paper. What the first night shows is often seen only once.");
hush("nur-turn", "Every two hours, the weak arm on a pillow.");
hush("tx-esmolol", "It takes the pressure down together with the pulse, and his brain needs the pressure.");
hush("tx-hts3", "Swelling after a large stroke peaks between Day 2 and Day 5. Nothing swells in the first hours.");
hush("tx-heparin", "It feels logical: a clot, so thin the blood at once. In seven trials with 4,624 people, early heparin and its relatives after strokes from the heart brought no less disability and more bleeding in the brain: 2.5% against 0.7%[@Paciaroni2007].");
hush("swallow-screen", "It could not be done at 07:10: first the scanner, and he coughed on his own saliva. Hospitals with a formal swallow screen saw pneumonia in 2.4% of their stroke patients, the others in 5.4%[@Hinchey2005].");
hush("ng-tube", "The tube is for a patient who will not swallow safely within a day or two, or who needs a tablet that cannot wait.");

CASEPACK({ id: "stroke",
refs: {
  Hart2007: {"pmid": "17577005", "doi": "10.7326/0003-4819-146-12-200706190-00007", "au": ["Hart RG", "Pearce LA", "Aguilar MI"], "n": 3, "title": "Meta-analysis: antithrombotic therapy to prevent stroke in patients who have nonvalvular atrial fibrillation", "j": "Ann Intern Med", "y": 2007, "v": "146", "i": "12", "p": "857-67"},
  Anderson2017: {"pmid": "28636854", "doi": "10.1056/NEJMoa1615715", "au": ["Anderson CS", "Arima H", "Lavados P"], "n": 26, "title": "Cluster-Randomized, Crossover Trial of Head Positioning in Acute Stroke", "j": "N Engl J Med", "y": 2017, "v": "376", "i": "25", "p": "2437-2447"},
  AVERT2015: {"pmid": "25892679", "doi": "10.1016/S0140-6736(15)60690-0", "au": ["AVERT Trial Collaboration group"], "n": 1, "title": "Efficacy and safety of very early mobilisation within 24 h of stroke onset (AVERT): a randomised controlled trial", "j": "Lancet", "y": 2015, "v": "386", "i": "9988", "p": "46-55"},
  CLOTS2013: {"pmid": "23727163", "doi": "10.1016/S0140-6736(13)61050-8", "au": ["CLOTS (Clots in Legs Or sTockings after Stroke) Trials Collaboration", "Dennis M", "Sandercock P"], "n": 7, "title": "Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3): a multicentre randomised controlled trial", "j": "Lancet", "y": 2013, "v": "382", "i": "9891", "p": "516-24"},
  CLOTS2009: {"pmid": "19477503", "doi": "10.1016/S0140-6736(09)60941-7", "au": ["CLOTS Trials Collaboration", "Dennis M", "Sandercock PA"], "n": 9, "title": "Effectiveness of thigh-length graduated compression stockings to reduce the risk of deep vein thrombosis after stroke (CLOTS trial 1): a multicentre, randomised controlled trial", "j": "Lancet", "y": 2009, "v": "373", "i": "9679", "p": "1958-65"},
  Roffe2017: {"pmid": "28973619", "doi": "10.1001/jama.2017.11463", "au": ["Roffe C", "Nevatte T", "Sim J"], "n": 8, "title": "Effect of Routine Low-Dose Oxygen Supplementation on Death and Disability in Adults With Acute Stroke: The Stroke Oxygen Study Randomized Clinical Trial", "j": "JAMA", "y": 2017, "v": "318", "i": "12", "p": "1125-1135"},
  Saver2015: {"pmid": "25651247", "doi": "10.1056/NEJMoa1408827", "au": ["Saver JL", "Starkman S", "Eckstein M"], "n": 14, "title": "Prehospital use of magnesium sulfate as neuroprotection in acute stroke", "j": "N Engl J Med", "y": 2015, "v": "372", "i": "6", "p": "528-36"},
  Westendorp2015: {"pmid": "25612858", "doi": "10.1016/S0140-6736(14)62456-9", "au": ["Westendorp WF", "Vermeij JD", "Zock E"], "n": 28, "title": "The Preventive Antibiotics in Stroke Study (PASS): a pragmatic randomised open-label masked endpoint clinical trial", "j": "Lancet", "y": 2015, "v": "385", "i": "9977", "p": "1519-26"},
  FOCUS2019: {"pmid": "30528472", "doi": "10.1016/S0140-6736(18)32823-X", "au": ["FOCUS Trial Collaboration"], "n": 1, "title": "Effects of fluoxetine on functional outcomes after acute stroke (FOCUS): a pragmatic, double-blind, randomised, controlled trial", "j": "Lancet", "y": 2019, "v": "393", "i": "10168", "p": "265-274"},
  Sandercock2011: {"pmid": "21901674", "doi": "10.1002/14651858.CD000064.pub2", "au": ["Sandercock PA", "Soane T"], "n": 2, "title": "Corticosteroids for acute ischaemic stroke", "j": "Cochrane Database Syst Rev", "y": 2011, "v": "2011", "i": "9", "p": "CD000064"},
  Minhas2022: {"pmid": "35028933", "doi": "10.1002/14651858.CD000029.pub4", "au": ["Minhas JS", "Chithiramohan T", "Wang X"], "n": 8, "title": "Oral antiplatelet therapy for acute ischaemic stroke", "j": "Cochrane Database Syst Rev", "y": 2022, "v": "1", "i": "1", "p": "CD000029"},
  Johnston2018: {"pmid": "29766750", "doi": "10.1056/NEJMoa1800410", "au": ["Johnston SC", "Easton JD", "Farrant M"], "n": 10, "title": "Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA", "j": "N Engl J Med", "y": 2018, "v": "379", "i": "3", "p": "215-225"},
  Paciaroni2007: {"pmid": "17204681", "doi": "10.1161/01.STR.0000254600.92975.1f", "au": ["Paciaroni M", "Agnelli G", "Micheli S"], "n": 4, "title": "Efficacy and safety of anticoagulant treatment in acute cardioembolic stroke: a meta-analysis of randomized controlled trials", "j": "Stroke", "y": 2007, "v": "38", "i": "2", "p": "423-30"},
  Lip2010: {"pmid": "19762550", "doi": "10.1378/chest.09-1584", "au": ["Lip GY", "Nieuwlaat R", "Pisters R"], "n": 5, "title": "Refining clinical risk stratification for predicting stroke and thromboembolism in atrial fibrillation using a novel risk factor-based approach: the euro heart survey on atrial fibrillation", "j": "Chest", "y": 2010, "v": "137", "i": "2", "p": "263-72"},
  Noorian2018: {"pmid": "29459391", "doi": "10.1161/STROKEAHA.117.019228", "au": ["Noorian AR", "Sanossian N", "Shkirkova K"], "n": 16, "title": "Los Angeles Motor Scale to Identify Large Vessel Occlusion: Prehospital Validation and Comparison With Other Screens", "j": "Stroke", "y": 2018, "v": "49", "i": "3", "p": "565-572"},
  Kleindorfer2021: {"pmid": "34024117", "doi": "10.1161/STR.0000000000000375", "au": ["Kleindorfer DO", "Towfighi A", "Chaturvedi S"], "n": 19, "title": "2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: A Guideline From the American Heart Association/American Stroke Association", "j": "Stroke", "y": 2021, "v": "52", "i": "7", "p": "e364-e467"},
  Schonenberger2019: {"pmid": "31573636", "doi": "10.1001/jama.2019.11455", "au": ["Schönenberger S", "Hendén PL", "Simonsen CZ"], "n": 15, "title": "Association of General Anesthesia vs Procedural Sedation With Functional Outcome Among Patients With Acute Ischemic Stroke Undergoing Thrombectomy: A Systematic Review and Meta-analysis", "j": "JAMA", "y": 2019, "v": "322", "i": "13", "p": "1283-1293"},
  Kirchhof2020: {"pmid": "32865375", "doi": "10.1056/NEJMoa2019422", "au": ["Kirchhof P", "Camm AJ", "Goette A"], "n": 30, "title": "Early Rhythm-Control Therapy in Patients with Atrial Fibrillation", "j": "N Engl J Med", "y": 2020, "v": "383", "i": "14", "p": "1305-1316"},
  Granger2011: {"pmid": "21870978", "doi": "10.1056/NEJMoa1107039", "au": ["Granger CB", "Alexander JH", "McMurray JJ"], "n": 33, "title": "Apixaban versus warfarin in patients with atrial fibrillation", "j": "N Engl J Med", "y": 2011, "v": "365", "i": "11", "p": "981-92"},
  Li2024b: {"pmid": "38752650", "doi": "10.1056/NEJMoa2314741", "au": ["Li G", "Lin Y", "Yang J"], "n": 62, "title": "Intensive Ambulance-Delivered Blood-Pressure Reduction in Hyperacute Stroke", "j": "N Engl J Med", "y": 2024, "v": "390", "i": "20", "p": "1862-1872"},
  Lamberts2014: {"pmid": "25402512", "doi": "10.7326/M13-1581", "au": ["Lamberts M", "Lip GY", "Hansen ML"], "n": 12, "title": "Relation of nonsteroidal anti-inflammatory drugs to serious bleeding and thromboembolism risk in patients with atrial fibrillation receiving antithrombotic therapy: a nationwide cohort study", "j": "Ann Intern Med", "y": 2014, "v": "161", "i": "10", "p": "690-8"},
  Johnson2010: {"pmid": "20411688", "au": ["Johnson KG", "Johnson DC"], "n": 2, "title": "Frequency of sleep apnea in stroke and TIA patients: a meta-analysis", "j": "J Clin Sleep Med", "y": 2010, "v": "6", "i": "2", "p": "131-7"},
  Hackett2014: {"pmid": "25117911", "doi": "10.1111/ijs.12357", "au": ["Hackett ML", "Pickles K"], "n": 2, "title": "Part I: frequency of depression after stroke: an updated systematic review and meta-analysis of observational studies", "j": "Int J Stroke", "y": 2014, "v": "9", "i": "8", "p": "1017-25"},
  McEvoy2016: {"pmid": "27571048", "doi": "10.1056/NEJMoa1606599", "au": ["McEvoy RD", "Antic NA", "Heeley E"], "n": 28, "title": "CPAP for Prevention of Cardiovascular Events in Obstructive Sleep Apnea", "j": "N Engl J Med", "y": 2016, "v": "375", "i": "10", "p": "919-31"},
  Nguyen2022: {"pmid": "34747975", "doi": "10.1001/jamaneurol.2021.4082", "au": ["Nguyen TN", "Abdalkader M", "Nagel S"], "n": 42, "title": "Noncontrast Computed Tomography vs Computed Tomography Perfusion or Magnetic Resonance Imaging Selection in Late Presentation of Stroke With Large-Vessel Occlusion", "j": "JAMA Neurol", "y": 2022, "v": "79", "i": "1", "p": "22-31"},
  Huang2022: {"pmid": "36278687", "doi": "10.3390/neurolint14040063", "au": ["Huang J", "Killingsworth MC", "Bhaskar SMM"], "n": 3, "title": "Is Composition of Brain Clot Retrieved by Mechanical Thrombectomy Associated with Stroke Aetiology and Clinical Outcomes in Acute Ischemic Stroke?-A Systematic Review and Meta-Analysis", "j": "Neurol Int", "y": 2022, "v": "14", "i": "4", "p": "748-770"},
  Llombart2015: {"pmid": "25765726", "doi": "10.1161/STROKEAHA.114.008311", "au": ["Llombart V", "Antolin-Fontes A", "Bustamante A"], "n": 23, "title": "B-type natriuretic peptides help in cardioembolic stroke diagnosis: pooled data meta-analysis", "j": "Stroke", "y": 2015, "v": "46", "i": "5", "p": "1187-95"},
  Zhang2019: {"pmid": "30758052", "doi": "10.1002/14651858.CD001928.pub3", "au": ["Zhang J", "Liu J", "Li D"], "n": 5, "title": "Calcium antagonists for acute ischemic stroke", "j": "Cochrane Database Syst Rev", "y": 2019, "v": "2", "i": "2", "p": "CD001928"},
  Chang2022: {"pmid": "35129214", "doi": "10.1002/14651858.CD005398.pub4", "au": ["Chang RS", "Leung WC", "Vassallo M"], "n": 6, "title": "Antiepileptic drugs for the primary and secondary prevention of seizures after stroke", "j": "Cochrane Database Syst Rev", "y": 2022, "v": "2", "i": "2", "p": "CD005398"},
  Ouyang2021: {"pmid": "32075569", "doi": "10.1177/1747493020908140", "au": ["Ouyang M", "Billot L", "Song L"], "n": 16, "title": "Prognostic significance of early urinary catheterization after acute stroke: Secondary analyses of the international HeadPoST trial", "j": "Int J Stroke", "y": 2021, "v": "16", "i": "2", "p": "200-206"},
  Cardoso2014: {"pmid": "25230241", "doi": "10.1016/j.cardfail.2014.09.003", "au": ["Cardoso RN", "Macedo FY", "Garcia MN"], "n": 8, "title": "Chagas cardiomyopathy is associated with higher incidence of stroke: a meta-analysis of observational studies", "j": "J Card Fail", "y": 2014, "v": "20", "i": "12", "p": "931-8"},
  Adeoye2024: {"pmid": "39231343", "doi": "10.1056/NEJMoa2314779", "au": ["Adeoye O", "Broderick J", "Derdeyn CP"], "n": 33, "title": "Adjunctive Intravenous Argatroban or Eptifibatide for Ischemic Stroke", "j": "N Engl J Med", "y": 2024, "v": "391", "i": "9", "p": "810-820"},
  Bennett2014: {"pmid": "25387992", "doi": "10.1002/14651858.CD004954.pub3", "au": ["Bennett MH", "Weibel S", "Wasiak J"], "n": 6, "title": "Hyperbaric oxygen therapy for acute ischaemic stroke", "j": "Cochrane Database Syst Rev", "y": 2014, "v": "2014", "i": "11", "p": "CD004954"},
  Kyriakoulis2024: {"pmid": "38602099", "doi": "10.1161/HYPERTENSIONAHA.123.22563", "au": ["Kyriakoulis KG", "Kollias A", "Menti A"], "n": 5, "title": "Atrial Fibrillation Screening During Routine Automated Office, Home, and Ambulatory Blood Pressure Measurement: A Diagnostic Test Accuracy Systematic Review and Meta-Analysis", "j": "Hypertension", "y": 2024, "v": "81", "i": "7", "p": "1477-1488"},
  Dawson2021: {"pmid": "33894832", "doi": "10.1016/S0140-6736(21)00475-X", "au": ["Dawson J", "Liu CY", "Francisco GE"], "n": 21, "title": "Vagus nerve stimulation paired with rehabilitation for upper limb motor function after ischaemic stroke (VNS-REHAB): a randomised, blinded, pivotal, device trial", "j": "Lancet", "y": 2021, "v": "397", "i": "10284", "p": "1545-1553"},
  Langhorne2020: {"pmid": "32324916", "doi": "10.1002/14651858.CD000197.pub4", "au": ["Langhorne P", "Ramachandra S", "Stroke Unit Trialists' Collaboration"], "n": 3, "title": "Organised inpatient (stroke unit) care for stroke: network meta-analysis", "j": "Cochrane Database Syst Rev", "y": 2020, "v": "4", "i": "4", "p": "CD000197"}
},
orders: {
  resulted: ["poc-glucose"],
  reason: "speech disturbance, right-sided weakness, found on waking",
  prefs: ["ct-head", "mri-brain-wo", "tx-asa", "cta-hn", "eeg-rapid", "nur-npo", "coag", "ctp", "carotid", "c-nir", "tx-labetalol", "ecg", "cxr-port", "mri-dwi", "nur-tele", "tx-tnk", "lp", "cbc", "bmp", "c-interp", "ua", "c-nsgy", "nur-foley", "tte", "tx-heparin", "nur-hob30", "cta-ctp", "swallow-screen"],
  sets: [
    { id: "s-late", name: "Stroke alert, more than 6 hours", items: ["poc-glucose", "ct-head", "ecg", "cbc", "cmp", "coag", "trop", "etoh", "type-screen", "nur-npo", "c-neuro", "mri-brain-wo"] },
    { id: "s-ams", name: "Altered mental status, adult", items: ["poc-glucose", "cbc", "cmp", "ammonia", "lactate", "vbg", "tsh", "b12", "ua", "ucx", "uds", "etoh", "bcx", "cxr-port", "ct-head", "eeg", "lp", "c-medicine", "c-psych"] },
    { id: "s-alert", name: "Stroke alert, any hour: CT, arteries, perfusion", items: ["poc-glucose", "nur-iv", "cta-ctp", "ecg", "cbc", "coag", "bmp", "nur-npo", "nur-tele", "c-stroke", "c-nir"] },
    { id: "s-htn", name: "Hypertensive emergency", items: ["tx-nicardipine", "tx-labetalol", "art-line", "ct-head", "cta-aorta", "trop", "bmp", "ua", "cxr-port", "ecg"] },
    { id: "s-post", minPhase: 3, name: "After a catheter procedure in the head, first 24 hours", items: ["nur-neuro-q1h", "nur-bp-goal", "nur-tele", "nur-npo", "swallow-screen", "nur-aspiration", "nur-glucose", "tx-insulin-ss", "tx-mivf", "nur-temp", "nur-scd", "nur-io", "c-nicu"] },
    { id: "s-cause", minPhase: 3, name: "Stroke of unknown cause, complete work-up", items: ["hypercoag", "apla", "homocys", "ana", "anca", "esr", "crp", "syph", "hiv", "ddimer", "tte", "tee", "tcd-bubble", "tcd-emb", "carotid", "mra-neck-w", "vwmri", "us-dvt", "mrv-pelvis", "ct-cap", "ltm", "ilr"] }
  ],
  items: I,
  extra: [
    { id: "ecg-night", cat: "bed", kind: "bedside", name: "ECG, 12-lead, repeated", syn: "repeat ecg ekg second electrocardiogram again rhythm strip 12 lead", cpt: ["93000"], med: 15.36, chg: 69.03, basis: "93000", tat: "10 min", minPhase: 3,
      interp: { read: "Twelve views of the same ten seconds of heartbeat.", means: "A monitor strip calls you to the bed. Twelve leads show what the upper chambers do, and whether the heart muscle suffers." } },
    { id: "ct-head-24h", cat: "ct", kind: "img", name: "CT head without contrast, control after 24 hours", syn: "repeat follow-up ct brain hemorrhage check", cpt: ["70450"], med: 106.55, chg: 563.09, basis: "70450", tat: "1 h", minPhase: 3,
      interp: { read: "The same scan as on arrival, compared with it.", means: "Before the first blood thinner after a treated stroke, somebody looks for blood. A plain CT at about 24 hours is enough for that." } },
    { id: "tx-asa325", cat: "tx-vasc", kind: "tx", name: "Aspirin 325 mg", desc: "One dose, by mouth or as a suppository", syn: "aspirin 325 full dose loading dose 300 mg rectal suppository", cpt: [], med: null, chg: null, tat: "30 min",
      interp: { read: "Blocks platelets for their whole life of about 10 days.", means: "The first dose of an ordinary ischemic stroke, when nothing stands against it: no blood on the scan, no clot-dissolving drug in the last 24 hours, a safe swallow (or the rectal route)." } },
    { id: "ct-head-now", hidden: true, cat: "ct", kind: "img", name: "CT head without contrast, tonight", cpt: ["70450"], med: null, chg: null, tat: "30 min", minPhase: 3 },
    { id: "bmp-day1", hidden: true, cat: "chem", kind: "lab", name: "Basic metabolic panel, Day 1 and Day 2", cpt: ["80048"], med: 8.46, chg: 47.97, basis: "80048", tat: "1 h", minPhase: 4 },
    { id: "cbc-day1", hidden: true, cat: "heme", kind: "lab", name: "CBC, Day 1 and Day 2", cpt: ["85025"], med: 7.77, chg: 37.12, basis: "85025", tat: "1 h", minPhase: 4 },
    ...[["c-stroke-2", "vascular neurology (stroke team), beside the scanner", 2], ["c-stroke-3", "vascular neurology (stroke team), first night", 3], ["c-stroke-4", "vascular neurology (stroke team), Day 1", 4], ["c-nir-3", "neurointerventional surgery, after the procedure", 3], ["c-nir-4", "neurointerventional surgery, Day 1", 4],
      ["c-pharm-3", "clinical pharmacist, neuro ICU", 3], ["c-pharm-4", "clinical pharmacist, Day 1", 4], ["c-nicu-4", "neurocritical care, Day 1", 4]].map(([id, name, minPhase]) => ({ id, hidden: true, cat: "cons", kind: "consult", name: "Consult to " + name, cpt: [], med: null, chg: null, tat: "10 min", minPhase })),
    { id: "clot-path", cat: "proc", kind: "lab", name: "Pathology of material taken out during a procedure", syn: "histology thrombus clot specimen", cpt: [], med: null, chg: null, tat: "3–6 days", minPhase: 3,
      interp: { read: "The specimen under the microscope, with stains for bacteria, fungi and fat.", means: "It finds the rare surprises: bacteria from an infected valve, tumor cells, cholesterol from a plaque." } }
  ]
},

cost: {
  team: ["poc-glucose", "ecg", "cbc", "cmp", "coag", "trop", "etoh", "type-screen", "ct-head", "cta-hn", "ctp", "c-pharm", "c-interp", "c-nir", "c-anes", "thrombectomy", "c-nrad", "c-nicu", "nur-iv", "nur-npo", "nur-neuro-q1h", "nur-bp-goal", "nur-tele",
    "nur-glucose", "nur-scd", "nur-io", "tx-mivf", "tx-insulin-ss", "tx-apap", "uds", "swallow-screen", "bladder-scan", "mg", "lipid", "a1c", "c-cards", "mri-brain-wo", "c-slp", "tsh", "tx-asa", "tte", "c-pt", "c-ot", "tx-atorva", "tx-bowel",
    "tx-lisinopril", "tx-apixaban", "c-sw", "c-cm", "nur-discharge", "nur-driving", "clot-path", "c-ep", "hsat", "tx-cpap", "vf"],
  drg: "024",
  labels: { team: "every order of the real course, with the admission", core: "core orders; the hospital stay is the same and comes on top", reasonable: "" },
  caveat: "Medicare: CMS laboratory and physician fee schedules 2026, without geographic adjustment, and the FY2026 inpatient payment for the admission (opening an artery in the brain is paid in the same group as a craniotomy). Charges: CMS national averages, 2024. Neither is what a patient pays. The hospital stay is counted in “This session” and “What the team did” and not in the cost-aware pathway, because it is the same on every road that treats him. *At least one item has no published charge.",
  ideal: {
    core: ["poc-glucose", "nur-iv", "ct-head", "cta-hn", "ctp", "ecg", "cbc", "coag", "cmp", "c-nir", "thrombectomy", "nur-npo", "nur-neuro-q1h", "nur-bp-goal", "nur-tele", "nur-glucose", "nur-scd", "swallow-screen", "mri-brain-wo", "lipid", "a1c", "tte", "c-slp", "c-pt", "c-ot", "tx-atorva", "tx-apixaban", "nur-discharge", "nur-driving"],
    reasonable: ["trop", "type-screen", "c-pharm", "c-interp", "c-anes", "c-nicu", "c-nrad", "c-cards", "tsh", "bladder-scan", "tx-mivf", "tx-insulin-ss", "tx-asa", "tx-bowel", "tx-lisinopril", "c-cm", "c-sw"],
    deferred: ["c-ep", "hsat", "tx-cpap", "vf", "neuropsych", "tx-ezetimibe", "tx-amlodipine"],
    steps: [
      "<b>Minutes 0 to 15.</b> Fingerstick, a clock time for “last known well,” the stroke scale, two lines in the good arm. One trip to one table: plain CT, arteries, perfusion. Blood is drawn on the way and nobody waits for it.",
      "<b>Minutes 15 to 40.</b> Call the angiography team while the maps are being computed. The wife consents in the meantime. Artery blocked and brain alive: open it, whatever the clock says. No team within reach: tenecteplase, and a transfer.",
      "<b>The first 24 hours.</b> Neuro checks, systolic 140 to 180, monitor on from the first minute, nothing by mouth before a swallow test, nothing that thins the blood.",
      "<b>Day 1.</b> One picture of the brain to exclude blood (MRI, or a plain CT for about half the price), lipids, HbA1c, one echocardiogram, the three therapists.",
      "<b>Day 2 and later.</b> Cause on paper and no blood on the scan: the anticoagulant starts and aspirin stops. High-dose statin. Sleep test, visual fields and the rhythm clinic after he is home. No second look at the neck arteries, no EEG, no clotting panel."
    ]
  },
  pearls: [
    "<b>Order by the question, not by the clock.</b> A plain CT finds a blocked artery in about half of the cases (sensitivity of the dense artery 52%, specificity 95%)[@Mair2015]. CT angiography, six minutes later on the same table, finds it.",
    "<b>Do not wait for the creatinine.</b> Kidney injury after CT angiography and perfusion for stroke: 3% (95% CI 2 to 4%). Dialysis: 3 of 4,373 patients[@Brinjikji2017].",
    "<b>Few treatments give this much.</b> Of 100 people treated late and chosen by their pictures, about 52 are less disabled and 32 more are independent; 3 are worse[@Moshayedi2020]. In a Dutch model the price was 16,442 euros per year of life in good health gained, and it was cost-effective in 87% of the runs at a limit of 50,000 euros[@Pinckaers2024].",
    "<b>The cheapest orders did a lot.</b> A swallow screen costs a glass of water: pneumonia 2.4% where it is a rule, 5.4% where it is not[@Hinchey2005]. The monitor over the bed found the cause of the stroke in the first night.",
    "<b>Four tests that would have changed nothing here:</b> carotid duplex after CT angiography ($189), EEG without a suspicion ($414), transesophageal echocardiogram once the rhythm is known ($315), thrombophilia panel at 67 ($192). Together $1,109 at Medicare rates.",
    "<b>After the artery is open, the best blood pressure drug is often none.</b> A target below 140 left 39.4% independent, 140 to 180 left 54.4%[@Nam2023]. He needed no drug in 24 hours.",
    "<b>Start the anticoagulant early, not at once.</b> With a cause on paper and a scan without blood, within four days: odds ratio 0.70 (95% CI 0.50 to 0.98) for a new stroke or a bleed at 30 days, against five days or later[@Dehbi2025]. Heparin on the first night adds bleeding (2.5% against 0.7%) and no function[@Paciaroni2007].",
    "<b>Ask three free questions.</b> What did the machine at the pharmacy print? What do you buy without a prescription? What does his “ya” mean? They led to the rhythm, to the ibuprofen and to a better examination."
  ]
}
});
})();
