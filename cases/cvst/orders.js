/* Orders of the cvst case, part 2: results, consult replies, treatments, order sets, costs.
   Values come from dossiers/cvst.facts.md. The few that are not on that sheet are listed in work/cvst/TODO.md.
   Naming rule: what can be read in phases 1 and 2 does not name the disease; phases 3 and 4 say what the scans show in plain anatomy; the name
   appears in phase 5. Alerts can be seen at any time, so they stay neutral. Explanations that name the disease have a neutral twin in interp.pre. */
(function(){
const OWN = (window.PACKS || {}).cvst || {}, STUDY = OWN.studies || {}, PIC = OWN.images || {};
/* Pictures attach themselves as soon as they exist: the viewer (study keys ct, ctv, mri, mrv of docs/IMAGING.md) and the key images k_<study>, k_<study>_something.
   plain = true: only pictures without arrows (k_<study>_plain). The first CT gets those, because arrows on the bright sinus would answer the case in phase 1. */
const scan = (k, plain) => { const pics = Object.keys(PIC).filter(i => (i === "k_" + k || i.indexOf("k_" + k + "_") === 0) && /_plain$/.test(i) === !!plain), r = {}; if (STUDY[k]) r.viewer = k; if (pics.length) r.images = pics; return r; };
const I = {}, put = o => Object.assign(I, o);
/* the same study under another name: the reference result with its own changes */
const like = (id, over) => { const b = I[id], o = Object.assign({}, b, over); delete o.name; delete o.med; delete o.chg; delete o.cpt; delete o.basis; if (over.name) o.name = over.name; o.interp = Object.assign({}, b.interp, over.interp); if (over.result) o.result = Object.assign({}, b.result, over.result); return o; };
/* somebody declines the order: no effect, no cost */
const no = (value, text, here, more) => { const m = more || {}; return Object.assign({ value, result: { given: false, text } }, m, { interp: Object.assign({ here }, m.interp) }); };

const NEEDLE = "[@Leffert2018]";

/* ================================================================ bedside */
put({
"poc-glucose": {
  value: "core", when: "Day 0 · 05:15",
  result: { rows: [["Glucose, 03:26 (after the convulsion)", "118 mg/dL", "70–139 (random)"], ["Glucose, 05:15", "104 mg/dL", "70–139 (random)"]] },
  interp: { here: "Normal twice. Low sugar can cause a seizure and a weak side, and one drop of blood takes it off the list." }
},
"ecg": {
  value: "reasonable", when: "Day 0 · 05:28", ev: ["t_ecg_normal"],
  result: { rows: [["Rhythm", "Sinus rhythm, 98 bpm", "60–100"], ["PR interval", "152 ms", "120–200"], ["QRS duration", "84 ms", "< 120"], ["QTc (Bazett)", "438 ms", "< 460"], ["Axis", "Normal", ""], ["ST segments and T waves", "No change", ""]], trace: { type: "ecg", opts: { rate: 98, pr: 152, qrs: 84, qtc: 438 } } },
  interp: { here: "A heart damaged by the pregnancy can cause a blackout or send a clot to the brain. Hers conducts normally, without strain, and magnesium has not slowed it." }
},
"orthostatics": no("low", "Not done. The test starts with five minutes flat, and flat is what hurts her. The left leg does not hold her either.",
  "The question behind the order is good: why does her sight go gray when she stands? A fall in blood pressure dims the sight slowly, with dizziness. Hers goes gray in both eyes for 3 to 5 seconds, also on bending down, and comes back by itself. That pattern belongs to the optic discs. Look at them.", { when: "Day 0 · 05:30" }),
"stand-10": no("low", "Not done. She cannot stand for ten minutes tonight, and lying flat first makes the headache climb to 8 out of 10.", "Made for a racing heart on standing. Her problem gets worse when she lies down.", { when: "Day 0 · 05:30" }),
"bp-arms": {
  value: "reasonable", when: "Day 0 · 05:20", ev: ["e_bp_mild"],
  result: { rows: [["Right arm", "146/90 mmHg", "", "H"], ["Left arm", "144/88 mmHg", "Difference < 15 mmHg systolic", "H"], ["Right arm, 10 minutes later", "142/86 mmHg", "", "H"]] },
  interp: { here: "Equal, and mildly raised. The unit treats from 160 systolic or 110 diastolic. In a series of 47 women with eclampsia 22 had severe systolic pressures and 25 did not[@Brewer2013], so this number does not decide the question in either direction." }
},
"bladder-scan": { value: "low", when: "Day 0 · 05:30", result: { rows: [["Volume around the catheter", "12 mL", "< 100 mL"]] }, interp: { here: "The catheter went in at 03:45 for the magnesium and drained 180 mL. She was not retaining urine then and is not now." } },
"swallow-screen": {
  value: "reasonable", when: "Day 0 · 05:35",
  result: { rows: [["Drinks 90 mL of water without stopping", "Passed", ""], ["Cough or wet voice within 1 minute", "None", ""], ["Result", "Pass: tablets, water and food allowed", ""]] },
  interp: { here: "She came in dry, so let her drink. “Nothing by mouth” out of habit would do harm here." }
},
"pupillometry": {
  value: "reasonable", rphase: 3, when: "Day 0 · 08:00",
  result: { rows: [["Right pupil, size", "4.0 mm", ""], ["Left pupil, size", "3.9 mm", "Difference < 0.5 mm"], ["Constriction, right and left", "38% and 37%", "> 10%"], ["Neurological Pupil index, right and left", "4.5 and 4.5", "3.0–5.0"]] },
  interp: { here: "A baseline in numbers for the hourly checks. The lesion is on the right, so the pupil to watch is the right one." }
},
"onsd": {
  value: "reasonable", when: "Day 0 · 05:34", ev: ["t_onsd_wide", "e_papilledema"],
  result: { rows: [["Right sheath, 3 mm behind the globe", "6.3 mm", "< 5–6 mm (cut-offs vary by study)", "H"], ["Left sheath", "6.4 mm", "< 5–6 mm (cut-offs vary by study)", "H"], ["Optic discs", "Raised on both sides: right 0.9 mm, left 1.0 mm", "Flat", "A"]] },
  interp: { means: "In a meta-analysis of six studies with 352 patients, a sheath above 5.0 mm found raised pressure, as judged on CT, with a sensitivity of 99% and a specificity of 73%[@Kim2019].",
    here: "Wide on both sides: the pressure in her head is high. A leak of spinal fluid would do the opposite. The probe cannot say why it is high. In severe preeclampsia 43% of women also measured above 5.8 mm[@Biswas2023]." }
},
"tcd": {
  value: "low", rphase: 3, when: "Day 0 · 14:30", ev: ["t_no_beading"],
  result: { rows: [["MCA mean velocity, right and left", "66 and 62 cm/s", "< 80 cm/s; > 120 suggests spasm"], ["ACA mean velocity, right and left", "50 and 47 cm/s", "< 80 cm/s"], ["PCA mean velocity, right and left", "40 and 39 cm/s", "< 60 cm/s"], ["Basilar mean velocity", "40 cm/s", "< 60 cm/s"], ["Lindegaard ratio (MCA/ICA)", "1.5", "< 3"], ["Pulsatility index", "1.2", "0.6–1.2"]] },
  interp: { here: "No spasm of the arteries. The scan with contrast had shown them directly at 05:50, so the probe repeats an answer." }
},
"tcd-bubble": { value: "low", rphase: 3, when: "Day 1 · 11:30", interp: { here: "No passage from the right heart to the left. It would matter if a clot had travelled into a brain artery. Hers never left the vein." } },
"inr-poc": { value: "timing", when: "Day 0 · 05:30", interp: { here: "Normal, as in the laboratory at 03:50. This test has its day when she takes a tablet that changes it." } },
"moca": {
  value: "timing", rphase: 5, when: "Day 8 · 10:00",
  result: { rows: [["Total score", "25/30", "≥ 26", "L"], ["Visuospatial and executive", "4/5", ""], ["Naming", "3/3", ""], ["Attention", "4/6", "", "L"], ["Language", "3/3", ""], ["Abstraction", "2/2", ""], ["Delayed recall", "3/5", "", "L"], ["Orientation", "6/6", ""]] },
  interp: { here: "One point under the cut-off, lost in attention and recall, in a mother who sleeps three hours at a time. On Day 0 the test would only have measured her drowsiness. Repeat it before she goes back to the ovens." }
},
"cam": {
  value: "low", when: "Day 0 · 05:30", ev: ["e_drowsy"],
  result: { rows: [["Acute or fluctuating change", "Yes", "", "A"], ["Inattention", "Yes: months backward with 2 errors", "", "A"], ["Disorganized thinking", "No", ""], ["Altered level of consciousness", "Yes: drowsy", "", "A"], ["Result", "Positive for delirium", "Negative", "A"]] },
  interp: { here: "Positive, and that is the trap. Delirium is a description, like fever. Once the word is in the chart the search tends to stop. Two weeks of broken nights do not make a left leg weak." }
},
"cssrs": { value: "low", when: "Day 0 · 05:35", interp: { here: "Asked with nobody else in the room, as it should be. The Edinburgh depression scale at triage was 7. She is worried, and she has reason to be." } },
"capacity": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:18",
  result: { rows: [["Understands what was found", "Yes: “the drain is blocked, so the sink runs over”", ""], ["Understands the choices and their risks", "Yes, says them back", ""], ["Weighs them for herself", "Yes: wants to go on feeding, accepts the injections", ""], ["States a choice that holds", "Yes, the same after ten minutes", ""], ["Result", "Has capacity for this decision", ""]] },
  interp: { here: "Drowsy and slow, and still able to decide. A score on a scale does not take that away. Ask her first, then Marco." }
},
"fetal-nst": { value: "low", result: { given: false, text: "Not done. Luca was born twelve days ago." }, interp: { means: "The heart rate of a fetus over 20 to 40 minutes. In late pregnancy it belongs to every neurological emergency.", here: "Obstetrics is already here, and the fetus is asleep on his father’s arm." } }
});

/* ================================================================ blood count, clotting */
put({
"cbc": {
  value: "core", when: "Day 0 · 04:20", ev: ["t_plt_normal"],
  result: { rows: [["WBC", "12.4 ×10⁹/L", "4.0–11.0", "H"], ["Hemoglobin", "9.8 g/dL", "12.0–15.5", "L"], ["Hematocrit", "30%", "36–46", "L"], ["MCV", "80 fL", "80–100"], ["Platelets", "412 ×10⁹/L", "150–400", "H"], ["Neutrophils", "80%", "40–75", "H"], ["Lymphocytes", "14%", "20–45", "L"], ["Monocytes", "5%", "2–10"], ["Eosinophils", "1%", "0–6"], ["Day −1 19:05, for comparison", "Hemoglobin 9.9, platelets 405, WBC 10.9", ""]] },
  interp: { here: "Platelets of 412 point away from HELLP and TTP, which use them up. After a birth the count can stay off for more than six weeks[@Hellgren2003]. The white cells are the convulsion. And keep the hematocrit of 30% in mind when you judge how bright blood ought to look on her CT." }
},
"smear": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:20", ev: ["t_smear_clean"],
  result: { rows: [["Red cells", "Small and pale. No schistocytes, no spherocytes", "", "A"], ["White cells", "Mature neutrophils, no blasts", ""], ["Platelets", "Increased, normal size", ""]] },
  interp: { here: "No broken red cells, so no TTP and no HELLP. Small pale cells mean that iron was short long before the birth." }
},
"retic": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Reticulocytes", "2.4%", "0.5–2.0", "H"], ["Absolute count", "90 ×10⁹/L", "25–100"]] },
  interp: { here: "The marrow answers the blood loss, but weakly. It is waiting for iron." }
},
"coag": {
  value: "core", when: "Day 0 · 04:20", ev: ["t_coag_normal"],
  result: { rows: [["PT", "11.4 s", "10.0–13.0"], ["INR", "1.0", "0.9–1.1"], ["aPTT", "27 s", "25–37"]] },
  interp: { here: "Normal. A dose of 40 mg enoxaparin does not show in these tests, so they do not prove that the drug is gone. They do exclude a failing liver and a clotting system that is being used up. This is also the baseline for every INR that follows." }
},
"fibrinogen": {
  value: "reasonable", when: "Day 0 · 04:20", ev: ["t_coag_normal"], result: { rows: [["Fibrinogen", "610 mg/dL", "200–400", "H"]] },
  interp: { here: "High, as after every birth. In disseminated intravascular coagulation it falls. At 610 she is not using up her clotting factors." }
},
"ddimer": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", ev: ["t_ddimer_high"], result: { rows: [["D-dimer, drawn 05:40", "3,850 ng/mL FEU", "< 500", "H"]] },
  interp: {
    pre: { means: "A normal value makes a leg or lung clot unlikely when suspicion is low. Age, cancer, infection, surgery, pregnancy and birth all raise it." },
    means: "In cerebral venous thrombosis a cut-off of 500 ng/mL had a pooled sensitivity of 91.1% (95% CI 85.9 to 94.6) and a specificity of 83.8% (72.9 to 90.8)[@Ramponi2026]. False negatives cluster in isolated headache, in long symptom duration and in clots of limited extent[@Dentali2012].",
    here: "It would be raised without any illness. After uncomplicated pregnancies all 150 women were above 500 ng/mL through day 3, with a slight rise again on day 10; the test becomes useful about 4 weeks after a birth[@Epiney2005]. It came back twenty minutes after the scan had been read. A normal value would not have cancelled the scan either."
  }
},
"thrombin-time": { value: "low", rphase: 2, when: "Day 0 · 06:20", interp: { here: "Normal. It reacts to a heparin drip and hardly at all to enoxaparin." } },
"antixa-hep": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Anti-factor Xa activity, drawn 05:40", "0.11 IU/mL", "Without heparin: < 0.10"]] },
  interp: { here: "Next to nothing is left of the 40 mg from 21:00, so there is nothing to reverse. During treatment no level is needed at 70 kg and with normal kidneys: the hematology society advises against routine levels around a pregnancy[@Bates2018]." }
},
"plt-fn": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Aspirin reaction units", "498 ARU", "≥ 550: no aspirin effect", "L"], ["P2Y12 reaction units", "241 PRU", "180–376 without a P2Y12 inhibitor"]] },
  interp: { here: "The ibuprofen of 02:15 shows. In healthy volunteers platelet function was normal again 24 hours after the last dose[@Goldenberg2005]. Do not treat the number: in 190 people with a brain hemorrhage on antiplatelet drugs, a platelet transfusion was followed by more death or dependence (odds ratio 2.05, 95% CI 1.18 to 3.56)[@Baharoglu2016]." }
},
"teg": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Reaction time (R)", "4.4 min", "5–10", "L"], ["Alpha angle", "74°", "53–72", "H"], ["Maximum amplitude", "76 mm", "50–70", "H"], ["Lysis at 30 min", "0.3%", "0–8"]] },
  interp: { here: "Her blood clots faster and firmer than average, as it does in every woman twelve days after a birth. Read it as a warning against drugs that stop bleeding." }
},
"type-screen": { value: "reasonable", when: "Day 0 · 04:40", result: { rows: [["ABO and Rh", "A positive", ""], ["Antibody screen", "Negative", "Negative"]] }, interp: { here: "Kept ready in case somebody has to operate. At a hemoglobin of 9.8 she needs no transfusion." } },
"iron": {
  value: "reasonable", rphase: 3, when: "Day 1 · 10:00",
  result: { rows: [["Iron", "24 µg/dL", "37–145", "L"], ["Iron-binding capacity", "462 µg/dL", "250–400", "H"], ["Transferrin saturation", "5%", "20–50", "L"], ["Ferritin", "9 ng/mL", "15–150", "L"]] },
  interp: {
    pre: { means: "Low ferritin means empty stores." },
    means: "In a case-control study anemia was present in 27.0% of 152 people with cerebral venous thrombosis and in 6.5% of 2,916 controls (adjusted odds ratio 4.4, 95% CI 2.8 to 6.9)[@Coutinho2015].",
    here: "Empty stores: ten months of pregnancy, 900 mL of blood, and iron tablets stopped after two days. One tablet every other day is enough. In women with low iron the body took up 21.8% of each dose that way and 16.3% on consecutive days[@Stoffel2017]."
  }
},
"hemolysis": {
  value: "reasonable", when: "Day 0 · 05:30, added to the 03:50 sample", ev: ["t_ldh_normal"], result: { rows: [["Lactate dehydrogenase", "214 U/L", "120–246"], ["Haptoglobin", "168 mg/dL", "30–200"]] },
  interp: { here: "Red cells are not breaking down. HELLP and TTP would show a high LDH and a haptoglobin near zero." }
},
"ldh": { value: "reasonable", when: "Day 0 · 04:20", ev: ["t_ldh_normal"], result: { rows: [["LDH", "214 U/L", "120–246"]] }, interp: { here: "Normal. HELLP begins with broken red cells, and they would push this number up." } },
"ferritin": { value: "reasonable", rphase: 3, when: "Day 1 · 10:00", result: { rows: [["Ferritin", "9 ng/mL", "15–150", "L"]] }, interp: { here: "One number is enough to start iron again. The rest of the iron panel adds nothing at a value of 9." } },
"adamts13": { value: "low", rphase: 4, when: "Day 2 · 09:00", ev: ["t_adamts_ok"], result: { rows: [["ADAMTS13 activity", "72%", "> 60"], ["Inhibitor", "Not detected", "Not detected"]] }, interp: { here: "Normal, and it was never in doubt: TTP needs low platelets and broken red cells, and she has neither. Order it with those two in hand, and then at once." } },
"hit": {
  value: "timing", rphase: 3, when: "Day 1 · 12:00", result: { rows: [["PF4-heparin antibody, optical density", "0.08", "< 0.40"], ["Interpretation", "Negative", ""]] },
  interp: {
    pre: { means: "A strong positive with a fall in platelets 5 to 10 days after heparin means heparin-induced thrombocytopenia, which clots rather than bleeds. Then all heparin stops, flushes included." },
    here: "One injection nine hours earlier cannot have caused this: the antibody needs days, and her platelets are 412. Count the platelets on Day 3, 5 and 7 instead. In a review of 2,777 pregnancies on low molecular weight heparin there was no case[@Greer2005]."
  }
},
"esr": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["ESR", "58 mm/h", "< 30 (rises with age)", "H"]] }, interp: { here: "Raised by the birth and by the anemia. It points nowhere." } },
"pnh": { value: "low", rphase: 4, when: "Day 2 · 15:00", interp: { here: "Worth a thought when a clot in an unusual vein comes with dark urine, a high LDH or falling counts. She has none of these." } },
"jak2": { value: "low", rphase: 5, when: "Day 8", interp: { here: "Platelets of 412 after a birth with empty iron stores are a reaction. They were 268 at 28 weeks and 296 at week 6, without treatment." } },
"fvl": {
  value: "reasonable", rphase: 5, when: "Day 5", ev: ["t_fvl_pos"], result: { rows: [["Factor V Leiden (R506Q)", "One copy (heterozygous)", "Not detected", "A"]] },
  interp: { here: "One copy. It helps to explain why her and why now. It does not decide how long she is treated: after a first clot the odds of another were 1.41 times higher with one copy (95% CI 1.14 to 1.75), which the authors call modest and no reason by itself to go on longer[@Ho2006]. Her mother and her aunt may want to know before anybody offers them estrogen." }
},
"pt20210": { value: "reasonable", rphase: 5, when: "Day 5", interp: { here: "Absent. A gene test is valid during a clot, after a birth and on any blood thinner." } },
"protc": { value: "timing", rphase: 4, when: "Day 2 · 09:00", result: { rows: [["Protein C activity", "104%", "70–140"]] }, interp: { here: "Normal, so it can be believed. A tablet that blocks vitamin K would lower it." } },
"prots": {
  value: "timing", rphase: 4, when: "Day 2 · 09:00", result: { rows: [["Protein S activity", "40%", "55–140", "L"], ["Free protein S antigen", "38%", "55–123", "L"]] },
  interp: {
    means: "In pregnancy and after a birth the activity averaged 38% (SD 17), against 97% (SD 32) in other women[@Comp1986]. Free protein S can stay low for more than six weeks. One review advises no clotting tests before three months and before weaning[@Hellgren2003]. Warfarin lowers it as well.",
    here: "Do not write “protein S deficiency” on her problem list. Her value is the average for a woman twelve days after a birth. Hematology: ignore it, do not repeat it."
  }
},
"at3": { value: "timing", rphase: 4, when: "Day 2 · 09:00", result: { rows: [["Antithrombin activity", "84%", "80–120"]] }, interp: { here: "In range although enoxaparin pulls it down, so a deficiency is unlikely. A low value would have proved nothing." } },
"f8": { value: "low", rphase: 5, when: "Day 3 · 09:00", result: { rows: [["Factor VIII activity", "236%", "55–180", "H"]] }, interp: { means: "It rises with inflammation, birth, stress and seizures, so one high value during an illness says little.", here: "High, like everybody’s twelve days after a birth. No consequence." } },
"mthfr": { value: "low", rphase: 5, when: "Day 8", interp: { here: "A common normal variant. It does not cause clots, and now somebody has to explain a gene result that means nothing." } },
"homocys": { value: "low", rphase: 4, when: "Day 2 · 15:00", result: { rows: [["Homocysteine", "8.9 µmol/L", "< 15"]] }, interp: { here: "Normal. Nothing would have followed from a high value this week." } },
"hypercoag": {
  value: "timing", rphase: 4, when: "Day 2 · 09:00",
  result: { rows: [["Factor V Leiden (R506Q)", "Pending: gene test, back on Day 5", "Not detected"], ["Prothrombin G20210A", "Pending: gene test, back on Day 5", "Not detected"], ["Protein C activity", "104%", "70–140"], ["Protein S activity", "40%", "55–140", "L"], ["Free protein S antigen", "38%", "55–123", "L"], ["Antithrombin activity", "84%", "80–120"]] },
  interp: {
    means: "Five inherited tendencies to clot in veins, sent together. A fresh clot, heparin, warfarin, estrogen and pregnancy distort the three proteins. The two gene tests are valid at any time.",
    here: "A “full panel”, sent while she was on treatment. Three of the five answers cannot be used, and one of them looks like a disease. The European guideline suggests not to screen routinely[@Ferro2017]. The two gene tests had gone out before the first treatment dose anyway."
  }
},
"lupus-ac": no("timing", "Not done. Coagulation laboratory: the sample carries enoxaparin from last night, and this test cannot be read on heparin or on warfarin. Please send it when she has been off all blood thinners for some weeks.",
  "The antibodies against cardiolipin and β2-glycoprotein I are not disturbed by heparin, so send those now, before the next injection. This one has to wait[@Favaloro2022].", { rphase: 2, when: "Day 0 · 06:00" }),
"acl": {
  value: "reasonable", rphase: 5, when: "Day 3 · 10:00", ev: ["t_apl_neg"], result: { rows: [["Anticardiolipin IgG", "6 GPL", "< 20"], ["Anticardiolipin IgM", "8 MPL", "< 20"]] },
  interp: { here: "Negative, in blood drawn 45 minutes before the first treatment dose. One sample settles nothing either way; it is repeated after at least 12 weeks. A lasting positive would have meant longer treatment, and warfarin rather than a newer tablet." }
},
"b2gp1": { value: "reasonable", rphase: 5, when: "Day 3 · 10:00", ev: ["t_apl_neg"], result: { rows: [["Beta-2 glycoprotein I IgG", "4 U/mL", "< 20"], ["Beta-2 glycoprotein I IgM", "5 U/mL", "< 20"]] }, interp: { here: "Negative. The second sample is due at month 3, however she feels." } },
"apla": {
  value: "reasonable", rphase: 5, when: "Day 3 · 10:00", ev: ["t_apl_neg"],
  result: { rows: [["Anticardiolipin IgG", "6 GPL", "< 20"], ["Anticardiolipin IgM", "8 MPL", "< 20"], ["Beta-2 glycoprotein I IgG", "4 U/mL", "< 20"], ["Beta-2 glycoprotein I IgM", "5 U/mL", "< 20"], ["Lupus anticoagulant", "Not done: enoxaparin in the sample", ""]] },
  interp: { here: "Order the two antibody tests by themselves. The third part of the panel cannot be run on heparin." }
}
});

/* ================================================================ chemistry, hormones */
const BMP = [["Sodium", "138 mmol/L", "135–145"], ["Potassium", "3.9 mmol/L", "3.5–5.1"], ["Chloride", "104 mmol/L", "98–107"], ["CO₂", "20 mmol/L", "22–29", "L"], ["BUN", "15 mg/dL", "7–20"], ["Creatinine", "0.6 mg/dL", "0.5–1.0"], ["eGFR (CKD-EPI 2021)", "> 60 mL/min/1.73 m²", "> 60"], ["Glucose", "112 mg/dL", "70–139 (random)"], ["Calcium", "8.7 mg/dL", "8.6–10.3"], ["Anion gap", "14 mmol/L", "8–16"]];
const LFT = [["Total protein", "6.3 g/dL", "6.0–8.3"], ["Albumin", "3.3 g/dL", "3.5–5.0", "L"], ["AST", "22 U/L", "10–35"], ["ALT", "18 U/L", "7–35"], ["Alkaline phosphatase", "124 U/L", "35–115", "H"], ["Total bilirubin", "0.4 mg/dL", "0.2–1.2"]];
put({
"cmp": {
  value: "core", when: "Day 0 · 04:20", ev: ["t_creat_normal", "t_liver_normal"],
  result: { rows: BMP.concat(LFT, [["Day −1 19:05, for comparison", "Creatinine 0.6, AST 20, ALT 17, sodium 139", ""]]) },
  interp: { here: "Kidneys and liver are normal, twice within nine hours. That feels like proof against preeclampsia and is not: of women whose preeclampsia began after the birth, only about one in four had abnormal blood tests[@Hauspurg2022]. The low bicarbonate is the convulsion. The alkaline phosphatase is left over from the placenta." }
},
"bmp": { value: "reasonable", when: "Day 0 · 04:20", ev: ["t_creat_normal"], result: { rows: BMP }, interp: { here: "Creatinine 0.6: contrast is safe, and a treatment dose of any drug can be calculated by weight. The sodium of 138 is the value to compare with tomorrow." } },
"lft": { value: "reasonable", when: "Day 0 · 04:20", ev: ["t_liver_normal"], result: { rows: LFT.concat([["Direct bilirubin", "0.1 mg/dL", "0.0–0.3"]]) }, interp: { here: "Normal AST and ALT make HELLP unlikely. Low albumin and a raised alkaline phosphatase belong to the weeks after a birth." } },
"mg": {
  value: "core", when: "Day 0 · 05:30", result: { rows: [["Magnesium, drawn 05:00", "5.2 mg/dL (2.1 mmol/L)", "1.7–2.2 mg/dL", "H"], ["Range used against seizures", "4.4–7.3 mg/dL (1.8–3.0 mmol/L)", ""]] },
  interp: { means: "The knee reflex goes at 3.5 to 5 mmol/L, breathing at 5 to 6.5 mmol/L[@Lu2000].", here: "Where it was meant to be. At this level magnesium does not explain drowsiness or a weak leg. It softens reflexes a little, so the brisk ones on the left mean more." }
},
"phos": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Phosphate", "3.1 mg/dL", "2.5–4.5"]] }, interp: { here: "Normal. She has eaten little for two weeks, but not so little that refeeding is a danger." } },
"ca-ion": { value: "low", rphase: 2, when: "Day 0 · 05:50", result: { rows: [["Ionized calcium", "1.11 mmol/L", "1.15–1.30", "L"]] }, interp: { here: "Magnesium pushes calcium down. This value is an effect of the drip. The seizure came first." } },
"osm-serum": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Osmolality, serum", "289 mOsm/kg", "275–295"], ["Calculated osmolality", "288 mOsm/kg", ""], ["Osmolar gap", "1 mOsm/kg", "< 10"]] }, interp: { here: "Normal. It is needed before and during mannitol, and mannitol is not planned." } },
"na-serial": {
  value: "reasonable", rphase: 3, when: "Day 1 · 18:40", result: { rows: [["Sodium, Day 0 03:50", "138 mmol/L", "135–145"], ["Sodium, Day 1 18:40", "135 mmol/L", "135–145"]] },
  interp: { here: "Still in range, and 3 lower than yesterday. The direction counts more than the number: water follows salt, and here it goes into a swollen brain." }
},
"lactate": {
  value: "reasonable", when: "Day 0 · 04:10", result: { rows: [["Lactate, venous, drawn 03:50", "3.6 mmol/L", "0.5–2.0", "H"]] },
  interp: { means: "Within three hours of an attack a level of 2.4 mmol/L separated convulsions from other seizures well (area under the curve 0.94 to 0.97)[@Patel2022].", here: "Half an hour after 90 seconds of convulsion. It supports a real convulsion and needs no infection to explain it. Look again at 05:40." }
},
"vbg": { value: "low", rphase: 2, when: "Day 0 · 05:45", result: { rows: [["pH", "7.39", "7.32–7.42"], ["pCO₂", "43 mmHg", "40–50"], ["Bicarbonate", "24 mmol/L", "23–28"], ["Lactate", "1.3 mmol/L", "0.5–2.0"]] }, interp: { here: "Lactate fell from 3.6 to 1.3 in two hours without any treatment. That is how it behaves after a convulsion, and not in sepsis." } },
"abg": { value: "low", rphase: 2, when: "Day 0 · 05:45", result: { rows: [["pH", "7.42", "7.35–7.45"], ["pCO₂", "37 mmHg", "35–45"], ["pO₂", "94 mmHg (room air)", "80–100"], ["Bicarbonate", "24 mmol/L", "22–26"], ["O₂ saturation", "98%", "95–100"], ["Lactate", "1.3 mmol/L", "0.5–2.0"]] }, interp: { here: "Saturation of 98% and 14 calm breaths had told you this. The needle went into an artery of a woman who had enoxaparin last night." } },
"bhb": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Beta-hydroxybutyrate", "0.7 mmol/L", "0.0–0.4", "H"]] }, interp: { here: "Toast, coffee and a baby who drinks eight times a day. The treatment is breakfast." } },
"ck": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Creatine kinase", "268 U/L", "30–180", "H"]] }, interp: { here: "The muscles of a convulsion. Nothing to do and nothing to repeat." } },
"trop": { value: "reasonable", rphase: 2, when: "Day 0 · 06:20", ev: ["t_heart_markers"], result: { rows: [["hs-Troponin T, drawn 03:50", "6 ng/L", "< 14 (99th percentile)"], ["Repeat, drawn 05:40", "7 ng/L", "Change < 4"]] }, interp: { here: "No damage to the heart muscle. With a normal ECG this leaves little room for a heart that failed after the pregnancy." } },
"bnp": { value: "reasonable", when: "Day 0 · 05:30, added to the 03:50 sample", ev: ["t_heart_markers"], result: { rows: [["NT-proBNP", "88 pg/mL", "< 125"]] }, interp: { here: "Normal. A heart weakened by the pregnancy would push it up clearly, and she would be short of breath lying flat. She lies badly because of her head." } },
"crp": { value: "reasonable", when: "Day 0 · 05:30, added to the 03:50 sample", ev: ["t_crp_normal"], result: { rows: [["CRP", "6 mg/L", "< 10"]] }, interp: { here: "Low for a woman twelve days after a birth. An abscess at the epidural site, an infected uterus or a bacterial meningitis are unlikely." } },
"pct": { value: "low", rphase: 2, when: "Day 0 · 06:20", ev: ["t_crp_normal"], result: { rows: [["Procalcitonin", "0.05 ng/mL", "< 0.10"]] }, interp: { here: "It adds nothing to a CRP of 6 and a normal temperature." } },
"uric": {
  value: "low", when: "Day 0 · 04:20", result: { rows: [["Uric acid", "4.4 mg/dL", "2.4–6.0"]] },
  interp: { here: "Normal, and it carries no argument. In women who have preeclampsia a high value made eclampsia only a little more likely (likelihood ratio 2.1), and a low one did not exclude it (0.38)[@Thangaratinam2006]." }
},
"lipid": { value: "low", rphase: 4, when: "Day 2 · 09:00", result: { rows: [["Total cholesterol", "252 mg/dL", "< 200", "H"], ["LDL cholesterol", "158 mg/dL", "< 100", "H"], ["HDL cholesterol", "61 mg/dL", "> 50"], ["Triglycerides", "164 mg/dL", "< 150", "H"]] }, interp: { here: "Every pregnancy raises them. The question belongs to diseased arteries, and hers are clean." } },
"a1c": { value: "low", rphase: 4, when: "Day 2 · 09:00", result: { rows: [["Hemoglobin A1c", "5.0%", "< 5.7"]] }, interp: { here: "Normal, and after blood loss it reads too low. The glucose test in the pregnancy was normal as well." } },
"tsh": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["TSH", "1.9 mIU/L", "0.45–4.50"]] }, interp: { here: "Normal. A fair test for a tired new mother in a clinic. It has nothing to do with tonight." } },
"cortisol": { value: "low", rphase: 2, when: "Day 0 · 06:20", ev: ["t_pituitary_works"], result: { rows: [["Cortisol, drawn 05:40", "26 µg/dL", "6.0–18.4 in the morning", "H"]] }, interp: { here: "High, as it should be two hours after a convulsion. A pituitary gland that had bled, or had died in the hemorrhage at the birth, could not do this." } },
"prolactin": {
  value: "low", rphase: 2, when: "Day 0 · 06:20", ev: ["t_pituitary_works"], result: { rows: [["Prolactin", "184 ng/mL", "4–25 (much higher in breastfeeding)", "H"]] },
  interp: { here: "She breastfeeds, and that is the whole result. As a test for a seizure it has to be drawn within 10 to 20 minutes and compared with a baseline[@Chen2005]. She has neither. It does show that the pituitary works." }
},
"hcg-quant": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:20", ev: ["t_hcg_low"], result: { rows: [["hCG, serum", "21 mIU/mL", "Falls below 5 in the weeks after a birth"]] },
  interp: { means: "After a birth hCG falls, at the end with a half-time of about 53 hours[@Korhonen1997]. A level that stays or climbs means tissue left behind, a new pregnancy or a tumor of the placenta.", here: "As expected twelve days after a birth. A choriocarcinoma that had spread to the brain would give a far higher number, and a rising one. Once more at the 6-week visit and the question is closed." }
}
});

/* ================================================================ drugs, urine */
put({
"uds": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:20", ev: ["t_tox_neg"],
  interp: { here: "No cocaine, no amphetamines. The strip does not look for ergots, decongestants, triptans or bromocriptine. For those, ask her and call the pharmacy." }
},
"uds-confirm": { value: "low", rphase: 5, when: "Day 3 · 09:00", ev: ["t_tox_neg"], result: { rows: [["Found", "Caffeine, ibuprofen, acetaminophen, metoclopramide", ""], ["Not found", "Ergots, triptans, decongestants, opioids, benzodiazepines", ""]] }, interp: { here: "It confirms the list she gave at the bedside, three days later." } },
"etoh": { value: "low", rphase: 2, when: "Day 0 · 06:20", interp: { here: "None since the pregnancy test, she said, and it is true." } },
"apap": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Acetaminophen", "6 µg/mL", "Toxic above 150 at 4 h"]] }, interp: { here: "The rest of the gram she had at 21:05. Harmless." } },
"lvl-lev": { value: "low", rphase: 4, when: "Day 2 · 16:00", result: { rows: [["Levetiracetam, before a dose", "14 µg/mL", "On treatment: 10–40"]] }, interp: { here: "A level helps when seizures go on, or when a pregnancy washes the drug out. Neither is the case." } },
"ua": {
  value: "reasonable", when: "Day 0 · 04:20", ev: ["e_proteinuria_absent"],
  result: { rows: [["Specific gravity", "1.030", "1.005–1.030"], ["pH", "6.0", "5.0–8.0"], ["Protein", "Trace", "Negative", "A"], ["Glucose", "Negative", "Negative"], ["Ketones", "1+", "Negative", "A"], ["Blood", "Small (from the birth canal, and a new catheter)", "Negative", "A"], ["Leukocyte esterase", "Negative", "Negative"], ["Nitrite", "Negative", "Negative"]] },
  interp: { here: "Dark, concentrated urine with ketones: she has hardly drunk or eaten. A trace of protein at this concentration is nothing." }
},
"upcr": {
  value: "reasonable", when: "Day 0 · 04:20", ev: ["e_proteinuria_absent"], result: { rows: [["Protein/creatinine ratio, 03:50", "0.18 mg/mg", "Preeclampsia ≥ 0.30"], ["Day −1 19:05", "0.17 mg/mg", "Preeclampsia ≥ 0.30"]] },
  interp: { pre: { means: "In and after a pregnancy, 0.30 or more together with high blood pressure means preeclampsia. A value just below it deserves a second sample." }, here: "Clean, twice. When preeclampsia begins after the birth, only about 20 to 40% of women reach 0.30[@Hauspurg2022]. So clean urine takes a little weight off it and no more." }
},
"ucx": { value: "low", rphase: 4, when: "Day 2 · 09:00", interp: { here: "No symptoms, no nitrite, and still no growth. It was sent because there was a catheter." } },
"urine-lytes": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Sodium, urine", "18 mmol/L", "Depends on intake"], ["Osmolality, urine", "868 mOsm/kg", "50–1,200"]] }, interp: { here: "Kidneys that hold on to salt and water: she is dry. The dark urine in the bag had said so." } },
"hcg": {
  value: "low", when: "Day 0 · 05:30", result: { rows: [["hCG, urine", "Weakly positive", "Negative", "A"]] },
  interp: { here: "Left over from the placenta. A yes-or-no test twelve days after a birth answers no question. If you need hCG, ask for the number." }
}
});

/* ================================================================ antibodies, infection */
put({
"ana": { value: "low", rphase: 4, when: "Day 2 · 15:00", interp: { here: "Negative. She has had no pregnancy loss, ulcers, sun rash or swollen joints. Those questions come first, because a positive result in a healthy woman would have cost her months of worry." } },
"anca": { value: "low", rphase: 5, when: "Day 3 · 15:00", interp: { here: "Negative. Nothing in her nose, lungs, kidneys or nerves asks for this test." } },
"hla-b51": { value: "low", rphase: 5, when: "Day 8", interp: { here: "Behçet disease can clot the veins of the brain, and it is recognized by ulcers in the mouth and on the genitals. She has none. The gene does not make the diagnosis." } },
"bcx": {
  value: "reasonable", rphase: 5, when: "Day 3 · 06:00, preliminary", ev: ["t_bcx_neg"], result: { rows: [["Set 1, drawn Day 0 05:40", "No growth after 3 days", "No growth"], ["Set 2, drawn Day 0 05:45", "No growth after 3 days", "No growth"], ["Final report", "On Day 5, only if something grows", ""]] },
  interp: { here: "No fever, CRP 6, clean puncture sites. One pair is fair twelve days after a birth, because an infection near the brain or in the uterus would change the treatment." }
},
"covid": { value: "low", rphase: 3, when: "Day 0 · 07:45", interp: { means: "Infection raises the risk of clots, stroke and delirium. The test can stay positive for weeks after recovery, so date the symptoms.", here: "No cough, no fever, nobody ill at home. The ward asks for it before a transfer. That is a reason of its own, and not a medical one." } },
"hiv": { value: "low", rphase: 3, when: "Day 0 · 09:30", result: { rows: [["HIV-1/2 antigen/antibody", "Nonreactive", "Nonreactive"], ["Prenatal record, first visit", "Nonreactive", ""]] }, interp: { here: "Already known from the pregnancy. Read the prenatal record before you draw blood." } },
"syph": { value: "low", rphase: 3, when: "Day 0 · 09:30", result: { rows: [["Treponemal antibody (CIA)", "Nonreactive", "Nonreactive"], ["Prenatal record, first visit", "Nonreactive", ""]] }, interp: { here: "Already known from the pregnancy." } }
});

/* ================================================================ spinal fluid: the puncture is the wrong move tonight */
const LP = {
  value: "harm", rphase: 3, early: "The tray is being set up for 06:40, after the scanner.", when: "Day 0 · 06:40", abn: true, ev: ["t_lp_open_high", "t_csf_no_infection"],
  alert: { level: "stop", text: "Obstetric anesthesia and neurosurgery: the CT shows 24 mL of blood with 3 mm of shift, and she had enoxaparin at 21:00. We leave at least 12 hours between a low dose and a needle in the back, and 24 hours after a treatment dose" + NEEDLE + ". What would the fluid change tonight?" },
  result: {
    rows: [["Opening pressure, lying on the side", "38 cm H₂O", "10–25", "H"], ["Appearance", "Clear, faintly yellow after spinning", "Clear, colorless", "A"], ["White cells", "6 /µL", "0–5", "H"], ["Red cells, tubes 1 and 4", "340 and 310 /µL", "0", "A"], ["Protein", "68 mg/dL", "15–45", "H"], ["Glucose (blood 104)", "63 mg/dL", "> 60% of blood"], ["Gram stain, culture, PCR panel", "Negative", "Negative"]],
    text: "COURSE: 8 mL taken. The headache was better for an hour. Because of the fresh hole in her back the anesthesia team would not have a treatment dose of a blood thinner before the next morning. At 21:00 the headache was 9 out of 10 and the left arm weaker. The clot had reached the left transverse sinus. The first injection was given on Day 1 at 07:00."
  },
  interp: {
    pre: { means: "It measures the pressure and shows infection or inflammation. With a mass that pushes the brain aside it can be dangerous, so the scan comes first." },
    means: "Of 624 patients with cerebral venous thrombosis 224 had a lumbar puncture, and they did no worse (death or dependence 13.4% against 14.4%). The authors add that this does not hold for large lesions with a risk of herniation[@Canhao2013]. With raised pressure as the only sign, the opening pressure was high in 25 of 32[@Biousse1999].",
    here: "The pressure can be seen in her eyes without a needle, and the fluid cannot show where it comes from. The puncture costs her what she can least spare: the first hours of treatment."
  }
};
put({ "lp": LP, "lp-fluoro": Object.assign({}, LP, { interp: Object.assign({}, LP.interp, { here: "X-ray guidance makes it easier to hit the space. It changes neither the hemorrhage above nor the enoxaparin in her blood." }) }) });
put({
"lp-lvp": no("harm", "Not done. Radiology and anesthesia declined: 40 mL out from below, with a hemorrhage and a shift above, is how a brain is pulled down.", "A test for normal pressure hydrocephalus in older people who walk badly. It has no place here.", { alert: LP.alert }),
"lumbar-drain": no("harm", "Not done. Neurosurgery: we do not drain from below while there are 24 mL of blood and 3 mm of shift above.", "Her pressure is high because something keeps it high. Letting fluid out treats the number.", { alert: { level: "stop", text: "Neurosurgery: draining spinal fluid from below, with a hemorrhage and a shift above, can pull the brain down. She also had enoxaparin at 21:00." } })
});
/* no fluid was taken, so every test on it gets the same honest answer */
const DRY = "Not done. No spinal fluid was taken: with 24 mL of blood, a shift and enoxaparin on board, a puncture is off the list tonight.";
const CSF = { "csf-cells": "Meningitis after an epidural is the only good reason to ask. She has no fever, a supple neck and a CRP of 6.", "csf-gram": "No fever, supple neck, CRP 6, clean puncture sites. Blood cultures are the safer sample.", "csf-me": "A panel for people with fever and confusion. She has neither.", "csf-xantho": "Yellow fluid is looked for after a thunderclap headache with a normal CT. Her headache grew over days, and her CT shows blood.", "csf-hsv": "Herpes encephalitis brings fever, confusion and trouble with words. She has none of them.", "csf-prot": "It would be raised beside any fresh hemorrhage and would not name the cause.", "ocb": "Bands show inflammation that has gone on for weeks. This began six days ago.", "csf-cyto": "Tumor cells are looked for when a scan suggests tumor. Look at the scan first." };
["csf-cells", "csf-prot", "csf-glu", "csf-lactate", "csf-xantho", "csf-gram", "csf-16s", "csf-me", "csf-mngs", "csf-hsv", "csf-vzv", "csf-vzv-ab", "csf-entero", "csf-wnv", "csf-arbo", "csf-cmv", "csf-ebv", "csf-hhv6", "csf-hiv", "csf-htlv", "csf-jcv", "csf-measles", "csf-crag", "csf-fungal", "csf-histo", "csf-cocci", "csf-afb", "csf-tbpcr", "csf-vdrl", "csf-tp", "csf-lyme", "csf-toxo", "csf-cystic", "csf-whipple", "ocb", "iggi", "kflc", "csf-mbp", "csf-cyto", "csf-flow", "csf-myd88", "csf-ctdna", "csf-gct", "csf-ace", "csf-ae", "csf-nmdar", "csf-pnp", "csf-gfap", "csf-aqp4", "csf-mog", "csf-1433", "csf-ttau", "csf-rtquic", "csf-ad", "csf-asyn", "csf-nfl", "csf-hcrt"]
  .forEach(id => { I[id] = no("low", DRY, CSF[id] || "She has no question that only spinal fluid can answer."); });

/* ================================================================ CT */
const CT_TECH = "TECHNIQUE: Axial CT of the head without contrast, 0.6 mm acquisition, 3 mm axial, coronal and sagittal reformats.";
const BLOOD = "Right frontal and parietal lobes beside the midline: hemorrhage of 4.5 × 3.5 × 3.0 cm (24 mL)";
put({
"ct-head": Object.assign({
  value: "core", when: "Day 0 · 04:22", abn: true, ev: ["t_ct_lobar", "t_ct_edema_disprop", "t_ct_no_extraaxial"],
  result: Object.assign({ text: "READ BY: Night radiology resident, preliminary. Phoned to obstetrics at 04:22. The attending’s final read follows.\nINDICATION: Seizure, 12 days postpartum, eclampsia. Bleed?\n" + CT_TECH + "\nCOMPARISON: None.\nFINDINGS:\n- Hemorrhage in the right frontal and parietal lobes beside the midline, 4.5 × 3.5 × 3.0 cm, about 24 mL.\n- Low density around it. Hemorrhage and edema together measure 5.8 × 5.0 × 4.4 cm.\n- Midline shift of 3 mm to the left. Sulci over the right convexity are effaced. The body of the right lateral ventricle is slightly compressed.\n- Basal cisterns are open. No hydrocephalus. No blood in the ventricles.\n- No subdural, epidural or subarachnoid blood.\n- Basal ganglia, thalami, brainstem and cerebellum are normal. No low density in the occipital lobes.\n- Skull, paranasal sinuses, mastoids and orbits show nothing acute.\nIMPRESSION:\n- Acute right frontoparietal hemorrhage with edema and 3 mm of midline shift, most likely hypertensive in the setting of eclampsia.\n- No subdural hematoma after the epidural." }, scan("ct", true)),
  interp: {
    means: "CT finds blood within seconds. A preliminary read answers the question on the request form, and this form said “eclampsia, bleed?”.",
    here: "Ask the report three things. Does a bleed caused by blood pressure sit at the top of the brain beside the midline, at 148/92? Why is there so much edema around blood that is less than an hour old? And which parts of the picture does the report not mention at all?"
  }
}, STUDY.ct ? { look: true } : {}),
"ct-head-w": {
  value: "low", rphase: 2, when: "Day 0 · 06:00", abn: true, ev: ["t_ctv_defect", "t_ctv_empty_delta"],
  result: { text: "TECHNIQUE: Axial CT of the head, five minutes after 80 mL of iodinated contrast.\nCOMPARISON: CT of 04:10.\nFINDINGS:\n- " + BLOOD + " with wide edema, unchanged. No enhancing mass in or behind it.\n- In the back of the superior sagittal sinus the wall enhances and the center stays dark, on eight slices in a row. The right transverse sinus looks the same.\n- The other large veins are bright.\n- No enhancement of the coverings of the brain. No abscess.\nIMPRESSION:\n- Something fills the back of the superior sagittal sinus and the right transverse sinus: probably clot. A venogram with thin slices is advised for the extent.\n- Hemorrhage unchanged, no mass." },
  interp: { here: "It caught the clot because the contrast had five minutes to reach the veins. A venogram shows how far it goes, and the arteries as well, with the same dose of contrast." }
}
});
I["ct-head-wwo"] = like("ct-head-w", { result: { text: I["ct-head-w"].result.text.replace("Axial CT of the head, five minutes after 80 mL of iodinated contrast.", "Axial CT of the head before and five minutes after 80 mL of iodinated contrast.") }, interp: { here: "The part without contrast repeats the scan of 04:10. The part with contrast finds the clot. One venogram would have done more with less radiation." } });

const ARTERIES = "- Aortic arch, common, internal and external carotid arteries and both vertebral arteries are normal. No dissection.\n- Internal carotid, middle, anterior and posterior cerebral arteries and the basilar artery are open to the small branches. No narrowing, no beading.\n- No aneurysm, no malformation, no early filling of a vein.";
put({
"ctv": Object.assign({
  name: "CT venogram, head, with an arterial phase of head and neck", med: 376.76, chg: 2312.63, cpt: ["70471"], basis: "70471, the closest code for one injection scanned for arteries and veins", tat: "30 min",
  value: "core", rphase: 2, when: "Day 0 · 05:58", abn: true, ev: ["t_ctv_defect", "t_ctv_empty_delta", "t_ct_two_territories", "t_cta_no_aneurysm", "t_no_beading", "t_neck_arteries_ok"],
  result: Object.assign({ text: "READ BY: Neuroradiology attending, at the scanner 05:58, final 06:10.\nINDICATION: Seizure that began in the left foot, headache worse lying flat, both optic discs swollen. Hemorrhage on CT that does not fit an artery.\nTECHNIQUE: CT of the head and neck after 80 mL of iodinated contrast. Arterial phase from the aortic arch to the vertex, venous phase of the head about 45 seconds after the injection. 0.6 mm slices, multiplanar and 3D reformats.\nCOMPARISON: CT without contrast, 04:10.\nFINDINGS:\n- Superior sagittal sinus: the front third fills. The back two thirds, down to where the sinuses meet, do not. The lumen holds a filling defect with enhancing walls; in cross section a bright triangle surrounds a dark center.\n- Right transverse sinus and the first part of the right sigmoid sinus: no filling, the same picture. The right sigmoid notch in the bone is as wide as the left, so this sinus was not small from birth.\n- Left transverse and sigmoid sinuses, straight sinus, internal cerebral veins, vein of Galen and both jugular bulbs fill normally.\n- Surface veins over the right convexity are wide and winding and drain around the closed segment.\n" + ARTERIES + "\n- " + BLOOD + ", unchanged after 100 minutes. No contrast leaks into it.\n- Lung apices are clear.\nIMPRESSION:\n- Clot in the back two thirds of the superior sagittal sinus, in the right transverse and in the upper right sigmoid sinus. The deep veins are open.\n- The hemorrhage lies in the area that these veins drain. Unchanged.\n- Normal arteries of the head and neck." }, scan("ctv")),
  interp: {
    read: "One injection, two pictures: first the arteries, then the veins. Follow each large vein from front to back and ask whether it is bright all the way.",
    pre: { means: "A gap in the contrast inside a large vein means that something fills it. A vein that was small from birth can look the same. The groove in the bone tells them apart." },
    means: "In 19 patients CT venography found cerebral venous thrombosis with a sensitivity and specificity of 100%[@Linn2007]; expect a little less in daily practice. The filling defect is the criterion. The triangle with a dark center (empty delta sign) was the most frequent sign in an early review and still made up only 28.6% of the signs reported[@Virapongse1987]. A sinus that was small from birth and a granulation that bulges into the lumen are the usual false alarms[@Chik2012 @Zedde2025].",
    here: "This scan turns the case. The arteries that bring blood to the right hemisphere are normal. The veins that should take it away are closed. The hemorrhage lies where the blood cannot leave."
  }
}, STUDY.ctv ? { look: true } : {}),
"cta-hn": {
  value: "timing", rphase: 2, when: "Day 0 · 05:58", ev: ["t_cta_no_aneurysm", "t_no_beading", "t_neck_arteries_ok"],
  alert: { level: "caution", text: "CT technologist: arteries only? I have one slot, at 05:50. The same injection can be scanned a second time for whatever fills later. Two separate studies would mean two injections, 150 mL together." },
  result: { text: "TECHNIQUE: CT angiography of the head and neck after 70 mL of iodinated contrast, arterial phase only, 0.6 mm slices with multiplanar and 3D reformats.\nCOMPARISON: CT of 04:10.\nFINDINGS:\n" + ARTERIES + "\n- " + BLOOD + ", unchanged. No contrast leaks into it.\n- The large veins and sinuses hold almost no contrast in this early phase and cannot be judged.\n- Lung apices are clear.\nIMPRESSION:\n- Normal arteries of the head and neck. No arterial cause of the hemorrhage.\n- The veins were not assessed." },
  interp: { means: "An angiogram stops after about 20 seconds, when the arteries are full. The veins fill later.", here: "Half of the answer. It takes the aneurysm, the malformation, the dissection and the vasospasm off the list. The last line of the report is the one to read. The same injection, scanned some 25 seconds later as well, answers the other half." }
},
"ctp": {
  value: "low", rphase: 2, when: "Day 0 · 05:58", abn: true, ev: ["t_ct_two_territories"],
  result: { text: "TECHNIQUE: CT perfusion of the brain, 8 cm coverage, 40 mL of iodinated contrast.\nFINDINGS:\n- Around the right frontoparietal hemorrhage the contrast arrives and leaves late (Tmax 6 to 8 seconds in 31 mL).\n- The slow area crosses the border between the anterior and the middle cerebral artery territory.\n- Blood flow there is lower. Blood volume is normal to high.\n- Left hemisphere and both posterior territories are normal.\nIMPRESSION: Slow passage of blood around the hemorrhage with preserved blood volume. This is not the pattern of a blocked artery." },
  interp: { here: "Blood gets in and stays too long. Behind a blocked artery it would be slow and scarce. The software still draws a “penumbra” around her hemorrhage, and nobody should treat a color." }
}
});
I["cta-head"] = like("cta-hn", { ev: ["t_cta_no_aneurysm", "t_no_beading"], result: { text: "TECHNIQUE: CT angiography of the head after 60 mL of iodinated contrast, arterial phase only.\nCOMPARISON: CT of 04:10.\nFINDINGS:\n- Internal carotid, middle, anterior and posterior cerebral arteries, vertebral arteries and basilar artery are open to the small branches. No narrowing, no beading.\n- No aneurysm, no malformation, no early filling of a vein.\n- " + BLOOD + ", unchanged. No contrast leaks into it.\n- The large veins hold almost no contrast in this early phase and cannot be judged.\nIMPRESSION: Normal arteries of the head. The veins were not assessed." }, interp: { here: "The question behind the order is right: what lies behind this hemorrhage? The arteries are not the answer, and the report says that it did not look at the veins." } });
I["cta-neck"] = like("cta-hn", { value: "low", ev: ["t_neck_arteries_ok"], result: { text: "TECHNIQUE: CT angiography of the neck after 60 mL of iodinated contrast.\nFINDINGS:\n- Aortic arch, common, internal and external carotid arteries and both vertebral arteries are normal. No dissection, no narrowing.\n- Jugular veins are not opacified in this early phase.\n- Lung apices are clear.\nIMPRESSION: Normal arteries of the neck." }, interp: { here: "Twenty hours of labor can tear a neck artery. She has no neck pain, no small pupil and no drooping lid, and the lesion does not follow an artery." } });
I["cta-ctp"] = { value: "low", rphase: 2, when: "Day 0 · 05:58", abn: true, ev: ["t_ct_two_territories", "t_cta_no_aneurysm", "t_no_beading", "t_neck_arteries_ok"],
  result: { text: "TECHNIQUE: CT of the head without contrast, CT angiography of the head and neck, CT perfusion.\nFINDINGS:\n- " + BLOOD + ", edema to 5.8 cm, shift of 3 mm.\n" + ARTERIES + "\n- Perfusion: slow passage around the hemorrhage across two arterial territories, blood volume normal to high.\n- The veins were not timed and cannot be judged.\nIMPRESSION: Hemorrhage without an arterial cause. No arterial occlusion. The veins were not assessed." },
  interp: { here: "The stroke package is built around one question, a blocked artery. It gives three times the radiation and skips the veins." } };

put({
"ct-orbits": { value: "low", rphase: 2, when: "Day 0 · 06:00", abn: true, ev: ["e_papilledema", "t_onsd_wide"], result: { text: "TECHNIQUE: Thin-section CT of the orbits without contrast.\nFINDINGS:\n- Both optic nerve sheaths are wide, 6.4 mm right and 6.5 mm left.\n- The back of each eyeball is flattened and the discs bulge forward.\n- Muscles, fat and bones of the orbits are normal. No mass.\nIMPRESSION: Signs of raised pressure in the head on both sides. No disease of the orbits." }, interp: { here: "It sees with radiation what an ophthalmoscope sees with light." } },
"ct-sinus": { value: "low", rphase: 2, when: "Day 0 · 06:00", ev: ["no_head_infection"], interp: { here: "Clear sinuses. An infection there can spread to the veins and the coverings of the brain. She has had no blocked nose, fever or facial pain." } },
"ct-temporal": { value: "low", rphase: 2, when: "Day 0 · 06:00", ev: ["no_head_infection"], result: { text: "TECHNIQUE: Thin-section CT of both temporal bones without contrast.\nFINDINGS:\n- Mastoid cells and middle ears are clear on both sides.\n- The bone over the right and the left sigmoid sinus is intact. The two notches are of the same width.\n- Inner ears are normal.\nIMPRESSION: Normal temporal bones." }, interp: { here: "An infected mastoid can inflame the large vein that runs beside it. Hers is clean, and she has had no earache." } },
"cxr-port": { value: "reasonable", rphase: 3, when: "Day 0 · 07:45", interp: { here: "Clear. She did not breathe in vomit during the convulsion, and there is no fluid from the heart." } },
"cxr": { value: "low", rphase: 3, when: "Day 0 · 07:45", interp: { here: "Clear. One portable film would have done; she should not be wheeled to the basement for two views." } },
"cta-chest": { value: "low", rphase: 2, when: "Day 0 · 06:12", ev: ["t_legs_clear"], interp: { here: "No clot in the lungs. She was not short of breath, and her saturation is 98%. A second dose of contrast and radiation to full breasts answered a question that nobody had." } },
"ct-cap": {
  value: "low", rphase: 4, when: "Day 2 · 16:00",
  result: { text: "TECHNIQUE: CT of the chest, abdomen and pelvis with intravenous contrast.\nFINDINGS:\n- Chest: lungs clear, no enlarged nodes, no clot in the central lung arteries.\n- Abdomen: liver, spleen, pancreas, kidneys and adrenal glands are normal.\n- Pelvis: uterus 11 cm long, as expected two weeks after a birth. Both ovarian veins are open. No mass, no abscess.\n- Bones are normal.\nIMPRESSION: No tumor, no infection, no clot. Uterus after a recent birth." },
  interp: { here: "No cancer, as expected at 31 with a cause as clear as a birth. The European guideline suggests not to search for cancer routinely[@Ferro2017]." }
}
});
I["ct-ap"] = like("ct-cap", { result: { text: "TECHNIQUE: CT of the abdomen and pelvis with intravenous contrast.\nFINDINGS:\n- Liver, spleen, pancreas, kidneys, adrenal glands and bowel are normal.\n- Uterus 11 cm long, as expected two weeks after a birth. Both ovarian veins are open.\n- No mass, no abscess, no free fluid.\nIMPRESSION: Uterus after a recent birth. Nothing else." }, interp: { here: "Belly soft, uterus firm, no fever. There was no question for this scan." } });
I["ct-myelo"] = no("harm", "Not done. Radiology: it takes a needle through the dura and contrast in the spinal fluid, in a woman with a hemorrhage and enoxaparin on board, to look for a leak that a patch closed eight days ago.", "A leak makes a headache that is worse upright. Ask her which position hurts now.", { alert: { level: "stop", text: "Radiology: this needs a lumbar puncture. The CT shows 24 mL of blood with 3 mm of shift, and she had enoxaparin at 21:00." } });
/* later scans of the real course */
put({
"ct-head-d1": {
  value: "core", rphase: 3, minPhase: 3, when: "Day 1 · 18:20", abn: true, look: true,
  result: { text: CT_TECH + "\nINDICATION: Sleepier, headache 9 out of 10, 36 hours after the start of enoxaparin.\nCOMPARISON: CT of Day 0 04:10, MRI of Day 0.\nFINDINGS:\n- Right frontoparietal hemorrhage: 4.8 × 3.8 × 3.2 cm, 29 mL. It was 24 mL (+5 mL, +21%).\n- Edema: 6.4 cm across. It was 5.8 cm.\n- Midline shift: 4 mm. It was 3 mm.\n- Basal cisterns are open. The ventricles have not changed.\n- No second hemorrhage. No new low density.\n- The back of the superior sagittal sinus and the right transverse sinus are dense, as before.\nIMPRESSION: Small growth of the hemorrhage and its edema. No herniation, no hydrocephalus, no new bleed.", ...scan("ct2") },
  interp: {
    means: "How much growth counts is debated. By the common definitions 13% to 32% of 531 patients with ordinary brain hemorrhages had it[@Dowlatshahi2011].",
    here: "Compare before you judge: the same three planes, the same windows. Then ask two questions. Has the clot moved on while she was treated? And what else has happened to her since noon?"
  }
},
"ctv-d1": {
  value: "core", rphase: 3, minPhase: 3, when: "Day 1 · 18:25", abn: true,
  result: { text: "TECHNIQUE: CT venogram of the head after 80 mL of iodinated contrast.\nCOMPARISON: CT venogram of Day 0 05:50.\nFINDINGS:\n- The back two thirds of the superior sagittal sinus, the right transverse and the upper right sigmoid sinus are still closed. No extension.\n- Straight sinus, internal cerebral veins, vein of Galen, left transverse and sigmoid sinuses and both jugular veins are open.\nIMPRESSION: The clot has not spread. The deep veins are open." },
  interp: { here: "This answers the question that decides the evening: has the clot moved on while she was treated? Look at the deep veins first. A clot there would call for the catheter team tonight." }
},
"ct-head-d2": {
  value: "core", rphase: 4, minPhase: 4, when: "Day 2 · 08:30", abn: true,
  result: { text: CT_TECH + "\nCOMPARISON: CT of Day 1 18:20.\nFINDINGS:\n- Right frontoparietal hemorrhage 29 mL, unchanged.\n- Edema 6.4 cm and midline shift 4 mm, unchanged.\n- Cisterns open. No hydrocephalus. No new hemorrhage.\nIMPRESSION: No change in 14 hours.", ...scan("ct2") },
  interp: { here: "Unchanged after two more treatment doses, in a woman who is awake again. A tablet waits for a scan like this one." }
}
});

/* ================================================================ MRI: one scan at 11:00, under every name it can be ordered */
const MR = {
  blood: "- " + BLOOD + ", unchanged since 04:10. Dark on T2 with a thin bright rim.",
  edema: "- FLAIR: edema to 5.9 cm around it, across the border between the anterior and the middle cerebral artery territory.",
  dwi: "- Diffusion is mixed: low ADC in the core (0.55 × 10⁻³ mm²/s), raised ADC in the rim.",
  swi: "- Susceptibility images: strong signal loss in the hemorrhage, in the back two thirds of the superior sagittal sinus, in the right transverse sinus, and in two veins on the surface of the right convexity.",
  clot: "- The clot in both sinuses is bright on T1, and on T2 the black line of flowing blood is gone: most of it is more than five days old.",
  gad: "- After gadolinium the walls of both sinuses enhance and the lumen does not. No enhancing mass in or behind the hemorrhage.",
  pres: "- No edema in the parietal and occipital lobes of either side beyond the lesion, none in the brainstem or cerebellum.",
  sag: "- The brain does not sag. No fluid under the dura.",
  pit: "- Pituitary gland large and even, 10 mm high, normal after a pregnancy. No hemorrhage in it.",
  eyes: "- Both optic nerve sheaths are wide and the discs bulge forward."
};
const MR_IMP = "- Clot, about a week old, in the superior sagittal and right transverse sinuses and in two surface veins.\n- Hemorrhage with wide edema in the area that they drain.\n- No sign of posterior reversible encephalopathy, tumor or pituitary hemorrhage.";
const mr = (tech, keys, imp, comp) => ({ text: "TECHNIQUE: " + tech + "\nCOMPARISON: " + (comp || "CT 04:10 and CT venogram 05:50 today.") + "\nFINDINGS:\n" + keys.map(k => MR[k] || k).join("\n") + "\nIMPRESSION:\n" + (imp || MR_IMP) });
/* t_ctv_defect is the same fact on every kind of scan (the sinus does not fill), so the engine counts it once */
const MR_EV = ["t_ctv_defect", "t_mri_swi_bloom", "t_mri_dwi_mixed", "t_mri_no_pres", "t_mri_no_mass", "t_mri_sella_ok", "t_mri_no_sag"];
put({
"mri-brain-wwo": {
  value: "reasonable", rphase: 3, when: "Day 0 · 11:50", abn: true, ev: MR_EV,
  result: Object.assign(mr("3 T. Diffusion with ADC, FLAIR, T2, 3D T1 before and after 7 mL of gadobutrol, susceptibility-weighted images. The MR venogram is reported separately.", ["blood", "edema", "dwi", "swi", "clot", "gad", "pres", "sag", "pit", "eyes"]), scan("mri")),
  interp: {
    means: "In the first five days clot is gray on T1 and dark on T2, so it is easily taken for flowing blood; in the second week it turns bright on both[@Isensee1994]. Susceptibility images found clot in surface veins with a sensitivity of 0.93 and a specificity of 1.0[@Boukerche2023]. A low ADC is not always the end of the tissue here: 66% of 12 such lesions were fully reversible[@AguiarDeSousa2020].",
    here: "It changes no treatment this morning, and it answers two open questions. There is no posterior edema, which 46 of 47 women with eclampsia had on a scan in one series[@Brewer2013]. And nothing else hides behind the blood. It also serves as the control scan after the first dose."
  }
},
"mri-brain-wo": {
  value: "reasonable", rphase: 3, when: "Day 0 · 11:40", abn: true, ev: MR_EV.filter(x => x !== "t_mri_no_mass"),
  result: Object.assign(mr("3 T. Diffusion with ADC, FLAIR, T2, 3D T1, susceptibility-weighted images. No contrast.", ["blood", "edema", "dwi", "swi", "clot", "pres", "sag", "pit", "eyes"], "- Clot, about a week old, in the superior sagittal and right transverse sinuses and in two surface veins.\n- Hemorrhage with wide edema in the area that they drain.\n- No sign of posterior reversible encephalopathy or pituitary hemorrhage. A tumor behind the blood cannot be excluded without contrast."), scan("mri")),
  interp: { here: "Without contrast it shows nearly everything. The missing part is the question whether something enhances behind the hemorrhage." }
},
"mri-dwi": {
  value: "reasonable", rphase: 3, when: "Day 0 · 11:15", abn: true, ev: ["t_mri_swi_bloom", "t_mri_dwi_mixed", "t_mri_no_pres"],
  result: Object.assign(mr("3 T, rapid protocol, 6 minutes: diffusion with ADC, FLAIR, susceptibility-weighted images. No contrast.", ["blood", "edema", "dwi", "swi", "pres"], "- Hemorrhage across two arterial territories, with mixed diffusion.\n- Signal loss in two large sinuses and two surface veins: clot.\n- No sign of posterior reversible encephalopathy."), scan("mri")),
  interp: { here: "Six minutes and the right sequences. If an MRI scanner had been free at 05:30, this with an MR venogram would have been a good first test. It was not free before 11:00." }
}
});
const MRX = (id, value, tech, extra, here, ev) => { I[id] = { value, rphase: 3, when: "Day 0 · 11:50", abn: true, ev: ev || MR_EV, result: Object.assign(mr(tech, extra), scan("mri")), interp: { here } }; };
MRX("mri-ms", "low", "3 T, multiple sclerosis protocol before and after gadolinium: 3D FLAIR, diffusion, susceptibility-weighted images, 3D T1.", ["blood", "edema", "dwi", "swi", "clot", "gad", "- No white-matter lesions.", "pres", "pit"], "Made for another disease. The susceptibility images in it find the clot.");
MRX("mri-epi", "low", "3 T, epilepsy protocol without contrast: 1 mm 3D T1 and FLAIR, coronal T2 through the hippocampi, diffusion, susceptibility-weighted images.", ["- Hippocampi are symmetric. No malformation of the cortex.", "blood", "edema", "dwi", "swi", "clot", "pres"], "The seizure has a fresh cause. Thin slices through the hippocampi do not help today.", ["t_ctv_defect", "t_mri_swi_bloom", "t_mri_dwi_mixed", "t_mri_no_pres"]);
MRX("mri-epi-wwo", "low", "3 T, epilepsy protocol before and after gadolinium.", ["- Hippocampi are symmetric. No malformation of the cortex.", "blood", "edema", "dwi", "swi", "clot", "gad", "pres"], "The seizure has a fresh cause. The ordinary brain protocol answers it.", ["t_ctv_defect", "t_mri_swi_bloom", "t_mri_dwi_mixed", "t_mri_no_pres", "t_mri_no_mass"]);
MRX("mri-pit", "low", "3 T, thin slices through the sella before and after gadolinium.", ["pit", "- Stalk in the middle, optic chiasm free, cavernous sinuses normal.", "- At the upper edge of the field: hemorrhage beside the midline on the right, and no enhancement in the lumen of the back of the superior sagittal sinus, incompletely covered."], "Headache, double vision and 900 mL of blood at the birth make a pituitary stroke a fair thought. The gland is normal, and the finding that matters lies at the edge of the picture.", ["t_mri_sella_ok"]);
MRX("mri-iac", "low", "3 T, thin T2 and T1 through the internal auditory canals, before and after gadolinium.", ["- Seventh and eighth nerves, inner ears and the angle between pons and cerebellum are normal.", "- The right transverse sinus, at the edge of the field, has no flow void and does not enhance: clot."], "A whoosh in time with the pulse is blood flow and seldom comes from the ear. The slices happen to cross the right transverse sinus.", ["t_mrv_absent_sss"]);
MRX("mri-cn", "low", "3 T, high-resolution T2 and T1 after gadolinium through the brainstem and the cisterns.", ["- Both sixth nerves are seen from the pons to the cavernous sinus. Normal, no enhancement.", "- Brainstem and cavernous sinuses are normal.", "eyes"], "The sixth nerves are healthy. They fail because the pressure is high, which no picture of the nerve can show.", ["e_papilledema"]);
MRX("mri-nav", "low", "1 mm 3D T1 after gadolinium with surface markers for navigation.", ["blood", "gad"], "A map for an operation that nobody plans. If she needed one in an hour, the CT would be enough.", ["t_mri_no_mass"]);
MRX("mri-csf-flow", "low", "3 T, cine phase contrast in the sagittal midline.", ["- Tonsils in normal position. Flow at the foramen magnum and through the aqueduct is normal.", "- The back of the superior sagittal sinus has no flow signal."], "No Chiari malformation. A headache with coughing raises that question, and the rest of her story answers it.", ["t_mrv_absent_sss"]);
MRX("mri-orbits", "low", "3 T, orbits with fat suppression before and after gadolinium.", ["eyes", "- The back of each eyeball is flattened. No enhancement of the optic nerves. Muscles are normal.", "- Large veins of the orbits are of normal width."], "Raised pressure, seen from the eye. Both nerves are healthy, so this is not an inflammation of the nerve.", ["e_papilledema", "t_onsd_wide"]);

put({
"mrv-w": {
  value: "reasonable", rphase: 3, when: "Day 0 · 11:50", abn: true, ev: ["t_ctv_defect"],
  result: Object.assign({ text: "TECHNIQUE: 3 T. Contrast-enhanced MR venogram of the head, 0.7 mm, with projections. Same injection as the brain MRI.\nCOMPARISON: CT venogram 05:50 today.\nFINDINGS:\n- Superior sagittal sinus: the front third is bright, the back two thirds are missing.\n- Right transverse sinus and upper right sigmoid sinus: missing. The lower right sigmoid sinus and the jugular bulb fill from other veins.\n- Left transverse and sigmoid sinuses, straight sinus, internal cerebral veins and vein of Galen are normal.\n- Winding surface veins on the right lead around the closed segment.\nIMPRESSION: Clot in the superior sagittal, right transverse and upper right sigmoid sinuses. Same extent as on CT. The deep veins are open." }, scan("mrv")),
  interp: {
    pre: { means: "Gadolinium fills the veins, so slow flow no longer looks like a closed vein." },
    here: "It repeats the CT venogram without radiation and gives the picture with which every later one will be compared."
  }
},
"mrv": {
  value: "reasonable", rphase: 3, when: "Day 0 · 11:40", abn: true, ev: ["t_mrv_absent_sss"],
  result: Object.assign({ text: "TECHNIQUE: 3 T. Time-of-flight and phase-contrast MR venography of the head, no contrast.\nCOMPARISON: CT venogram 05:50 today.\nFINDINGS:\n- No flow signal in the back two thirds of the superior sagittal sinus, in the right transverse and in the upper right sigmoid sinus.\n- Left transverse and sigmoid sinuses, straight sinus and deep veins show normal flow.\n- A sinus with slow flow, or one that was small from birth, can be missing on this kind of image. Here the notch for the right sigmoid sinus is of normal width on CT, and the T2 and susceptibility images show clot in the lumen.\nIMPRESSION: No flow in the superior sagittal, right transverse and upper right sigmoid sinuses, because of clot." }, scan("mrv")),
  interp: {
    pre: { means: "It shows flow and no walls. Slow flow and a sinus that is small from birth can look closed, so compare it with the other sequences." },
    means: "It shows flow and no walls. Among 131 people a transverse sinus looked too small on this kind of venogram in 69 and really was in only 30[@Han2016]. A missing signal alone does not prove cerebral venous thrombosis. Look for the clot itself on T2 and susceptibility images, or repeat with contrast.",
    here: "Useful when contrast cannot be given. A missing right transverse sinus by itself would have been a weak finding. The clot on the other sequences makes it a strong one."
  }
},
"mra-head": { value: "low", rphase: 3, when: "Day 0 · 11:50", ev: ["t_cta_no_aneurysm", "t_no_beading"], interp: { here: "Normal arteries, as on the CT five hours earlier. Ask for the veins when you book the scanner." } },
"mra-neck": { value: "low", rphase: 3, when: "Day 0 · 11:50", ev: ["t_neck_arteries_ok"], interp: { here: "No blood in the wall of a neck artery. She never had neck pain on one side, and the lesion does not follow an artery." } },
"mra-neck-w": { value: "low", rphase: 3, when: "Day 0 · 11:50", ev: ["t_neck_arteries_ok"], interp: { here: "Normal. The CT had shown these arteries at 05:50." } },
"vwmri": {
  value: "low", rphase: 3, when: "Day 1 · 10:00", abn: true, ev: ["t_no_beading", "t_ctv_defect"],
  result: { text: "TECHNIQUE: 3 T. 3D black-blood T1 before and after gadolinium.\nFINDINGS:\n- Walls of the large arteries at the base of the brain are thin and do not enhance.\n- The lumen of the back of the superior sagittal sinus and of the right transverse sinus is filled with bright material instead of black flowing blood.\nIMPRESSION: Normal arterial walls. Clot in two large sinuses." },
  interp: { here: "Made for inflamed arteries. Because flowing blood is black on these images, the clot stands out. The answer was in the chart since the day before." }
},
"mrp": { value: "low", rphase: 3, when: "Day 0 · 11:50", abn: true, ev: ["t_ct_two_territories"], result: { text: "TECHNIQUE: Dynamic susceptibility contrast perfusion.\nFINDINGS: Late passage around the right frontoparietal hemorrhage, across two arterial territories. Blood volume there is normal to high. No raised blood volume in a mass.\nIMPRESSION: Slow outflow of blood. Nothing that suggests a tumor." }, interp: { here: "It draws in color what the veins had shown. No decision hangs on it." } },
"asl": { value: "low", rphase: 3, when: "Day 0 · 11:50", abn: true, ev: ["t_mrv_absent_sss"], result: { text: "TECHNIQUE: Arterial spin labeling, one delay of 2 seconds.\nFINDINGS: Bright signal stands in the surface veins beside the closed part of the superior sagittal sinus. Lower flow around the hemorrhage.\nIMPRESSION: Labeled blood waits in front of the closed sinus." }, interp: { here: "Pretty, and it proves the same point again." } }
});
[["mrs", "Chemistry beside fresh blood cannot be measured, and nobody suspects a tumor after the contrast images."], ["fmri", "It maps speech and movement before an operation. None is planned, and she needs to rest."], ["dti", "It shows whether a tract is pushed aside. Her left ankle tells you every hour."]]
  .forEach(x => { I[x[0]] = no("low", "Not done. Neuroradiology asked what this would change this week, and nobody had an answer.", x[1], { rphase: 3, when: "Day 0 · 11:50" }); });

/* ---------- spine: is there a leak or an abscess? */
const SPINE = (tech, here, value) => ({
  value: value || "low", rphase: 3, when: "Day 1 · 10:30", ev: ["t_no_leak", "no_epidural_infection"],
  result: { text: "TECHNIQUE: " + tech + "\nFINDINGS:\n- Puncture tracks at L2–L3 and L3–L4 without fluid. No abscess.\n- A thin film of old blood behind the dura from L1 to L4, left from the patch of Day −8. It does not press on the nerves.\n- No spinal fluid outside the dura.\n- The cord ends at L1 and is normal. Roots are normal.\n- Discs and bones are normal for age.\nIMPRESSION: No leak, no abscess, no hematoma that needs treatment." }, interp: { here }
});
put({
"mri-l-wwo": SPINE("MRI of the lumbar spine before and after gadolinium.", "The hole is closed and the patch has done its work. An abscess would have brought back pain and fever."),
"mri-l-wo": SPINE("MRI of the lumbar spine without contrast.", "No blood pressing on the nerves and no fluid outside the dura. Two weak legs or a numb seat would make this urgent. She has one weak leg with brisk reflexes."),
"mri-spine-wwo": SPINE("MRI of the whole spine before and after gadolinium.", "One weak leg, a toe that goes up, brisk reflexes in the arm as well: the lesion is above the neck. The spine is normal."),
"mri-spine-wo": SPINE("MRI of the whole spine without contrast.", "The arm is weak too, so the lesion is above the neck. The spine is normal."),
"mri-myelo": SPINE("Heavily T2-weighted 3D MRI of the whole spine.", "It looks for a leak, and there is none. The second headache never behaved like one: it is worse lying down."),
"mri-wb": no("low", "Not done. Radiology: an hour in the scanner to look for a cancer that nothing suggests.", "The birth explains the clot. The European guideline suggests not to search for cancer routinely[@Ferro2017].", { rphase: 4, when: "Day 2" })
});

/* ================================================================ ultrasound, catheter studies, nuclear medicine */
put({
"carotid": { value: "low", rphase: 3, when: "Day 1 · 13:00", ev: ["t_neck_arteries_ok"], interp: { here: "Normal neck arteries. It looks for plaque in people twice her age, and the CT had shown these vessels already." } },
"us-dvt": { value: "low", rphase: 3, when: "Day 1 · 14:00", ev: ["t_legs_clear"], interp: { here: "No clot in either leg. She already has the full treatment dose, so a clot there would not have changed it." } },
"us-dvt-arm": { value: "low", rphase: 3, when: "Day 1 · 14:00", interp: { here: "No swelling, no long catheter, no question." } },
"mrv-pelvis": { value: "low", rphase: 3, when: "Day 1 · 10:30", ev: ["t_legs_clear"], interp: { here: "Pelvic veins open. No fever and no belly pain, so an infected ovarian vein was unlikely from the start." } },
"us-pelvis": {
  value: "low", rphase: 3, when: "Day 1 · 15:00", ev: ["no_sepsis_source"],
  result: { text: "TECHNIQUE: Pelvic ultrasound through the abdominal wall.\nFINDINGS:\n- Uterus 11 cm long, contracted. Cavity empty, lining 6 mm.\n- No tissue left behind, no fluid.\n- Both ovaries are normal.\nIMPRESSION: Normal uterus for the second week after a birth." },
  interp: { here: "An empty uterus and an hCG that is falling leave no room for a tumor of the placenta." }
},
"us-ob": no("low", "Not done. The pregnancy ended twelve days ago with a healthy boy.", "For the uterus after a birth, order a pelvic ultrasound, and have a reason: heavy bleeding, fever or pain."),
"us-abd": { value: "low", rphase: 4, when: "Day 2 · 11:00", interp: { here: "No pain under the ribs, normal liver enzymes, normal liver." } },
"angio-brain": {
  value: "low", rphase: 3, when: "Day 0 · 10:00", abn: true, ev: ["t_ctv_defect", "t_cta_no_aneurysm", "t_no_beading"],
  alert: { level: "caution", text: "Neurointerventional: a catheter through the groin, up into four neck arteries. What did the noninvasive scan leave open?" },
  result: { text: "TECHNIQUE: Catheter angiography of both carotid and both vertebral arteries through the right groin, 110 mL of iodinated contrast.\nFINDINGS:\n- Arterial phase: normal on both sides. No aneurysm, no malformation, no shunt, no beading.\n- Venous phase: the back two thirds of the superior sagittal sinus and the right transverse sinus do not fill. Veins of the right convexity empty late, forward and across to the left.\n- Deep veins, left transverse sinus and both jugular veins are open.\nIMPRESSION: Clot in the superior sagittal and right transverse sinuses. Normal arteries.\nCOURSE: The morning dose of enoxaparin made the puncture bleed for 40 minutes. She lay flat for four hours afterwards, with a headache of 8 out of 10." },
  interp: { here: "Once the reference test, now kept for a venogram that stays unclear or for a plan to open the sinus. Hers was clear at 05:58." }
},
"venogram": no("timing", "Not done. Neurointerventional: we go into the sinus in order to open it. She is awake, the deep veins are open, and she had her first dose half an hour ago. We keep the room in mind.",
  "Pressure measured inside the vein would tell what the discs have told already. Its place is during a rescue, or years later when a narrow sinus still raises the pressure.", { rphase: 3, when: "Day 0 · 07:00", alert: { level: "caution", text: "Neurointerventional: is this for a diagnosis or for a treatment? Please call us first." }, interp: { read: "A catheter in the large veins of the head measures the pressure on both sides of a narrow place." } }),
"pet-body": no("low", "Not done. Nuclear medicine: two weeks after a birth the uterus and the breasts light up by themselves, and she breastfeeds.", "A search for cancer without a hint of one. The European guideline suggests not to do it routinely[@Ferro2017].", { rphase: 4, when: "Day 2" }),
"cisterno": no("harm", "Not done. It needs a lumbar puncture and a tracer in the spinal fluid.", "A test for a leak. Her headache is worse lying down.", { alert: { level: "stop", text: "Nuclear medicine: this needs a lumbar puncture. The CT shows 24 mL of blood with 3 mm of shift, and she had enoxaparin at 21:00." } }),
"vq": { value: "low", rphase: 3, when: "Day 0 · 15:00", ev: ["t_legs_clear"], interp: { here: "No clot in the lungs, no breathlessness, and she is treated for clots anyway." } }
});

/* ================================================================ EEG, nerves, evoked potentials */
const EEGFIG = { type: "eeg", opts: { pattern: "focal-slowing", side: "R", region: "frontocentral", intermittent: true, alpha: 9, amp: 78, teach: false, seed: "cvst-0" } };
const eegText = (tech, find, imp) => "TECHNIQUE: " + tech + "\nFINDINGS:\n- Background: 9 Hz on the left, 8 Hz on the right. Both react to opening the eyes.\n- Right frontal and central region: irregular delta waves of 2 to 3 Hz that come and go, more of them when she dozes.\n- No epileptiform discharges and no periodic pattern.\n" + find + "\nIMPRESSION:\n- Slowing over the right frontal and central region, as expected over a lesion there.\n" + imp;
put({
"eeg": {
  value: "reasonable", rphase: 3, when: "Day 0 · 13:30", abn: true, ev: ["t_eeg_focal", "t_eeg_no_seizure"],
  result: { text: eegText("21 electrodes, 10–20 system, video, 40 minutes from 12:20, awake and drowsy.", "- No seizures, neither seen nor recorded. The left foot was uncovered and did not move.\n- Heart rhythm regular, 86 a minute.", "- No seizures in 40 minutes. That does not exclude seizures at other times. If she becomes sleepier, please order a repeat."), trace: EEGFIG },
  interp: { here: "It shows where the brain is hurt, and you knew that. The useful part is the negative one: her drowsiness is not a hidden seizure. Whether she needs an antiseizure drug does not depend on this record." }
},
"eeg-d1": {
  value: "reasonable", rphase: 3, minPhase: 3, when: "Day 1 · 19:40", abn: true, ev: ["t_eeg_focal", "t_eeg_no_seizure"],
  result: { text: "TECHNIQUE: 21 electrodes, 10–20 system, video, 30 minutes from 19:00, drowsy, wakes to voice.\nCOMPARISON: EEG of Day 0.\nFINDINGS:\n- Background slower on both sides, 7 to 8 Hz.\n- Right frontal and central delta waves are now almost continuous.\n- No epileptiform discharges, no periodic pattern, no seizures.\nIMPRESSION: More slowing on the right than yesterday. No seizure explains the change in alertness.", trace: { type: "eeg", opts: { pattern: "focal-slowing", side: "R", region: "frontocentral", alpha: 7.5, amp: 96, teach: false, seed: "cvst-1" } } },
  interp: { here: "A patient with a cortical hemorrhage who becomes sleepier may be having a seizure that nobody sees. Half an hour of EEG took that off the list." }
}
});
I["eeg-ext"] = like("eeg", { value: "low", result: { text: eegText("21 electrodes, video, 75 minutes, awake, drowsy and asleep.", "- Sleep spindles are present on both sides, smaller on the right.\n- No seizures.", "- No seizures in 75 minutes.") }, interp: { here: "Longer, with the same answer. The extra half hour is worth it for somebody who does not wake up." } });
I["ceeg"] = like("eeg", { value: "low", when: "Day 1 · 13:00", result: { text: eegText("Continuous video EEG with 21 electrodes for 24 hours.", "- No seizures in 24 hours, awake or asleep.", "- No seizures in 24 hours.") }, interp: { here: "For a patient who stays drowsy without a reason or who has had more than one seizure. She wakes to her name every hour. The leads would also keep the baby at a distance." } });
I["eeg-24"] = like("ceeg", { value: "low" });
I["emu"] = no("timing", "Not done. Epilepsy unit: five days of recording, with drugs taken away, for people whose seizures have no clear cause.", "One seizure from a fresh hemorrhage has its cause.", { rphase: 3, when: "Day 1" });
put({
"eeg-rapid": {
  value: "low", when: "Day 0 · 05:40", rphase: 2, abn: true, ev: ["t_eeg_focal", "t_eeg_no_seizure"],
  result: { text: "TECHNIQUE: Headband with 10 electrodes around the hairline, 15 minutes, automatic alarm for seizures.\nFINDINGS:\n- Slower waves on the right than on the left.\n- No rhythmic or periodic pattern. The seizure alarm stayed at 0%.\n- The top of the head is not covered.\nIMPRESSION: No status epilepticus of a hemisphere. Slowing on the right. A seizure confined to the foot area would not be seen by this montage." },
  interp: { here: "She talks and obeys, so a hidden status is unlikely. And the headband has no electrode where her seizure began: at the top, beside the midline." }
},
"eeg-sd": { value: "timing", rphase: 5, when: "Month 6", abn: true, result: { text: "TECHNIQUE: EEG after a night with four hours of sleep, 60 minutes, awake and asleep.\nFINDINGS:\n- Slight slowing over the right frontal and central region.\n- No epileptiform discharges, awake or asleep.\nIMPRESSION: Slight slowing over the old lesion. No sign of an increased readiness for seizures in this record." }, interp: { here: "In the first week she needs sleep more than she needs this test. Before the drug is stopped it is a fair question." } },
"eeg-m6": {
  value: "reasonable", rphase: 5, minPhase: 5, when: "Month 6", abn: true,
  result: { text: "TECHNIQUE: 21 electrodes, video, 40 minutes, awake and drowsy.\nCOMPARISON: EEG of Day 0 and Day 1.\nFINDINGS:\n- Background 10 Hz on both sides.\n- Slight theta slowing over the right frontal and central region.\n- No epileptiform discharges.\nIMPRESSION: Slight slowing over the scar. No epileptiform discharges." },
  interp: { means: "Seizures later than the first week came in 128 of 1,128 people after a cerebral venous thrombosis (11%). A hemorrhage and an early seizure raise the risk[@Lindgren2024].", here: "It supports the plan to taper levetiracetam. A clean record lowers the risk. It does not remove it, so she does not drive during the taper." }
},
"ncs-emg": {
  value: "low", rphase: 5, when: "Day 3 · 11:00",
  result: { text: "TECHNIQUE: Nerve conduction in both legs, needle examination of the left leg.\nFINDINGS:\n- Fibular and tibial motor responses and sural and superficial fibular sensory responses are normal and equal on both sides. No block at the knee.\n- Left tibialis anterior, gastrocnemius, vastus medialis and gluteus medius: no abnormal activity at rest. Few motor units on effort, of normal shape, firing slowly.\nIMPRESSION: Nerves, roots and plexus are normal. Slow firing of normal motor units: the order to move comes too weakly from above." },
  interp: { means: "A nerve injury in the leg was confirmed in 56 of 6,048 women after a birth (0.92%), more often after a first birth and a long second stage[@Wong2003].", here: "A weak foot after 20 hours of labor can be a pressed nerve, so the thought is fair. Such a foot has weak reflexes, a toe that goes down and numb skin. Hers has brisk reflexes, a toe that goes up and normal pin." }
}
});
I["ncs"] = like("ncs-emg", { result: { text: "TECHNIQUE: Nerve conduction in both legs.\nFINDINGS: Fibular, tibial, sural and superficial fibular responses are normal and equal on both sides. No block at the knee.\nIMPRESSION: Normal nerves of the legs." } });
put({
"ssep": {
  value: "low", rphase: 5, when: "Day 3 · 12:00", abn: true, ev: ["e_cortical_sensory"],
  result: { rows: [["Median N20, right and left arm", "19.2 and 19.4 ms", "< 22"], ["Tibial P37, right leg", "38 ms", "< 45"], ["Tibial P37, left leg", "Absent over the vertex", "< 45", "A"], ["Tibial response at the lower back, both legs", "Present, normal", "Present"]], text: "IMPRESSION: The signal from the left foot reaches the spinal cord and does not arrive in the cortex. The arms are normal." },
  interp: { here: "It proves with electricity what the big toe had shown: she does not know where it is. The cortex of the foot lies beside the midline, that of the hand does not." }
},
"vep": { value: "low", rphase: 5, when: "Day 3 · 12:30", interp: { here: "Normal. Swollen discs conduct at normal speed until fibers die. Follow the visual field, not this." } },
"neuropsych": {
  value: "timing", rphase: 5, when: "Month 4", abn: true,
  result: { text: "TESTS: Attention, speed, memory, language, planning, attention to both sides, mood, two hours with a break.\nFINDINGS:\n- Speed and divided attention are a little below what is expected for her schooling.\n- Memory, language and planning are normal. She misses nothing on the left.\n- Fatigue scale high. Mood normal.\nIMPRESSION: Mild slowing with fatigue. Return to work by steps: half days, no work alone at the ovens for the first month." },
  interp: { here: "In the hospital it would have measured the hospital. At month 4 it explains why she is tired by noon and gives the bakery a plan." }
}
});

/* ================================================================ eyes and ears */
put({
"dfe": {
  name: "Eye examination with fundus photographs (undilated)", value: "reasonable", rphase: 3, when: "Day 0 · 16:00", abn: true, ev: ["e_papilledema", "e_papilledema_g3", "e_fundus_hemorrhage", "no_svp", "no_htn_retinopathy"],
  result: { rows: [["Acuity, right and left", "20/25 and 20/25", "20/20"], ["Color plates, right and left", "14/14 and 14/14", "14/14"], ["Pupils", "4 mm to 2 mm, no afferent defect", ""], ["Eye pressure, right and left", "14 and 15 mmHg", "10–21"], ["Right disc", "Swollen all round, vessels hidden at two points, 2 flame hemorrhages: Frisén grade 3", "Flat", "A"], ["Left disc", "The same, 3 flame hemorrhages: Frisén grade 3", "Flat", "A"], ["Pulsation of the disc veins", "None on either side", "Present in many people", "A"], ["Macula, arteries, periphery", "Normal. No cotton-wool spots, no exudates", ""]], text: "NOTE: Done with a handheld camera and without drops, because the neuro ICU needs her pupils. Photographs are saved." },
  interp: { means: "Graded from photographs, the scale had a specificity of 88 to 96% and a sensitivity of 93 to 100%[@Frisen1982].", here: "Photographs let somebody compare next week without trusting a memory. Drops would take away the pupils for hours, on the day they matter most." }
},
"vf": {
  value: "core", rphase: 5, when: "Day 3 · 11:00", ev: ["e_visual_fields_bs"],
  result: { rows: [["Mean deviation, right and left", "−3.2 and −4.1 dB", "> −2", "L"], ["Visual field index, right and left", "91% and 89%", "> 95%", "L"], ["Pattern", "Enlarged blind spot in each eye, nothing else", "", "A"], ["Reliability", "Good on both sides", ""]], text: "IMPRESSION: Enlarged blind spots in both eyes from swollen discs. No loss at the edge of the field.", trace: { type: "perimetry", opts: { age: 31, seed: "v1", right: { defect: "blind-spot", size: 1.24 }, left: { defect: "blind-spot", size: 1.37 } } } },
  interp: { means: "When discs stay swollen the field shrinks from the edge inward. The person does not notice, and acuity stays normal until late.", here: "The number to follow at every visit. If it falls, acetazolamide comes in, and an operation on the nerve sheath if it falls fast. This is the baseline." }
},
"oct": {
  value: "reasonable", rphase: 5, when: "Day 3 · 11:20", ev: ["e_papilledema"],
  result: { rows: [["Nerve fiber layer, average, right", "238 µm", "80–110", "H"], ["Nerve fiber layer, average, left", "256 µm", "80–110", "H"], ["Macula, both eyes", "Flat, no fluid", ""], ["Ganglion cell layer, both eyes", "Normal thickness", ""]], text: "IMPRESSION: Swelling of both optic discs. No loss of fibers so far.", trace: { type: "oct", opts: { right: { T: 130, S: 300, N: 196, I: 326 }, left: { T: 138, S: 324, N: 214, I: 348 } } } },
  interp: { here: "It gives the swelling a number: 238 and 256 now, about 95 when the disc is flat again. A fall can be good news or dying fibers, so read it together with the field." }
},
"us-orbit": { value: "low", rphase: 3, when: "Day 0 · 16:20", abn: true, ev: ["t_onsd_wide", "e_papilledema"], result: { text: "TECHNIQUE: B-scan of both eyes.\nFINDINGS:\n- Discs raised by 0.9 mm right and 1.0 mm left.\n- No calcium in the discs.\n- Sheaths 6.3 and 6.4 mm wide; they narrow when she looks to the side.\nIMPRESSION: True swelling of both discs from raised pressure. No drusen." }, interp: { here: "Buried drusen can look like swelling, and this is the test for them. Flame hemorrhages and gray-outs had already said that hers is real." } },
"ocular-motor": {
  value: "low", rphase: 3, when: "Day 0 · 16:10", ev: ["e_cn6", "distance_diplopia"],
  result: { rows: [["Straight ahead, distance", "8 prism diopters esotropia", "Aligned", "A"], ["Near", "2 prism diopters esotropia", "Aligned", "A"], ["Left gaze", "14 prism diopters esotropia", "Aligned", "A"], ["Right gaze", "10 prism diopters esotropia", "Aligned", "A"], ["Left eye turning out", "−2 (about half)", "Full", "A"], ["Right eye turning out", "−1", "Full", "A"], ["All other movements", "Full", "Full"]] },
  interp: { here: "Both sixth nerves, the left more. It measures the double vision for later comparison and does not point to a place in the brain." }
},
"fa": { value: "low", rphase: 5, when: "Day 3 · 12:00", abn: true, result: { text: "TECHNIQUE: Fluorescein angiography of both eyes.\nFINDINGS: Late leakage of dye from both discs. Vessels of the retina are normal.\nIMPRESSION: True disc swelling on both sides." }, interp: { here: "It confirms what the photographs show. The dye makes one person in several sick to the stomach, and she would have to vomit with a raised pressure." } },
"audio": { value: "low", rphase: 5, when: "Week 6", interp: { here: "Normal hearing. A noise in time with the pulse is blood flow. Hers went away as the pressure fell." } }
});

/* ================================================================ heart */
put({
"tte": {
  value: "low", rphase: 3, when: "Day 1 · 11:30", ev: ["t_echo_normal"],
  result: { text: "TECHNIQUE: Transthoracic echocardiogram with agitated saline.\nFINDINGS:\n- Left ventricle: normal size, ejection fraction 62%.\n- Right ventricle normal. No sign of strain.\n- Valves normal. No clot, no vegetation.\n- No bubbles in the left heart, at rest or with straining.\nIMPRESSION: Normal heart. No source for a clot." },
  interp: { here: "A heart weakened by the pregnancy can send clots to the brain, and then they block arteries. Her clot sits in the veins. The scan was reassuring and changed nothing." }
},
"tee": no("low", "Not done. Cardiology: normal echocardiogram through the chest, no murmur, negative blood cultures, arteries clean. There is no reason to put a probe down the throat of a drowsy woman.", "It looks for clots and infected valves that send material into arteries.", { rphase: 4, when: "Day 2" }),
"holter": { value: "low", rphase: 5, when: "Day 3", interp: { here: "Normal rhythm. A search for atrial fibrillation belongs to an artery blocked by a clot from the heart." } },
"ltm": { value: "low", rphase: 5, when: "Week 6", interp: { here: "Normal rhythm for two weeks. It had no question to answer." } }
});

/* ================================================================ procedures */
const NS_LINE = "GCS 12 or lower, a new pupil, new signs on the right, shift above 5 mm or closing cisterns";
put({
"blood-patch": {
  value: "harm", rphase: 3, early: "On the list for 10:00. She will have to lie flat for it.", when: "Day 0 · 10:00",
  alert: { level: "stop", text: "Obstetric anesthesia: I just lowered the head of her bed and the headache got worse. That is not a leak. And with blood on her CT I put nothing into her spine until I know why it is there." },
  result: { text: "TECHNIQUE: 20 mL of her own blood at L3–L4, lying on the left side, head flat.\nCOURSE: No relief. The headache rose from 5 to 9 while she lay flat, and she vomited. Because of the planned puncture nobody gave a treatment dose of a blood thinner that morning. At 13:00 the left arm fell to the bed. The clot had reached the left transverse sinus. The first injection had to wait until the next day." },
  interp: {
    pre: { means: "The patient’s own blood seals a hole in the dura. It helps a headache that is worse upright and gone when lying flat. Of 81 women with that headache a severe one returned after the first patch in 31%: in 59% when the patch came within 48 hours of the puncture, in 11% when it came later[@Banks2001]." },
    means: "It helps a headache that is worse upright and gone when lying flat. A severe headache returned after the first patch in 31%: in 59% when the patch came within 48 hours of the puncture, in 11% when it came later[@Banks2001]. A headache that changes its pattern after a patch needs a picture of the veins: a dural puncture is a described setting for cerebral venous thrombosis[@Poteau2023].",
    here: "Her patch came nearly five days after the puncture, the kind that seldom fails, and it worked: two days without pain. What came afterwards was another headache, worse lying down. A second patch treats a leak that is no longer there."
  }
},
"evd": no("timing", "Not done. Neurosurgery: the ventricles are small and she can be examined. A drain would pass close to swollen brain in a woman who is getting a blood thinner.", "For ventricles that fill or for a patient whom nobody can examine. She is neither.", { rphase: 2, when: "Day 0 · 06:15" }),
"icp-monitor": no("low", "Not done. Neurosurgery: she talks to you every hour, and her discs show that the pressure is up. A probe adds a hole and a number.", "The examination is the monitor. It is lost if you sedate her.", { rphase: 2, when: "Day 0 · 06:15" }),
"crani-decomp": no("timing", "Not done. Neurosurgery: GCS 15, 3 mm of shift, open cisterns. We operate the same hour for " + NS_LINE + ".",
  "The plan for a bad evening, agreed before it is needed. Say the triggers aloud and write them down.", { rphase: 2, when: "Day 0 · 06:15", alert: { level: "caution", text: "Neurosurgery: she is awake, the shift is 3 mm and the cisterns are open. What has changed?" }, interp: { pre: { means: "Taking off a piece of the skull gives a swollen brain room. It is for a brain that is being pushed out of its place." }, means: "In DECOMPRESS2, a cohort without a control group, 118 patients with severe cerebral venous thrombosis had surgery at a median of 1 day. After 12 months 33.9% had died and 35.6% were independent[@Aaron2024]." } }),
"crani-hem": no("harm", "Not done. Neurosurgery: the bleeding comes from blocked outflow. If we take the hemorrhage out, the outflow is still blocked, the swollen cortex around it bleeds from tense veins, and she loses the one drug that treats the cause.",
  "The page asked for neurosurgery because of the word bleed. Here the bleed is the result. Removing it leaves the cause.", { rphase: 2, when: "Day 0 · 06:15", alert: { level: "stop", text: "Neurosurgery: 24 mL, awake, 3 mm of shift, cause not yet known. We do not open the skull for this picture." } }),
"thrombectomy": no("low", "Not done. Neurointerventional: this order is for a blocked artery. All her arteries are open.", "Right idea about pipes, wrong side of the circulation.", { rphase: 2, when: "Day 0 · 06:20" }),
"evt-cvt": no("timing", "Not done. Neurointerventional, Day 0: she is awake, the deep veins are open, and the drug has not had a chance yet. We stay on call for " + NS_LINE + ", or for clot in the deep veins.",
  "The rescue plan. Agree now, while she is awake, on what would make you use it.", { name: "Catheter treatment inside a large vein of the head (suction, stent retriever, local lysis)", minPhase: 2, rphase: 2, when: "Day 0 · 06:20", alert: { level: "caution", text: "Neurointerventional: please call us before you book the room. How is she, and what has been tried?" }, interp: { read: "Through the groin and the jugular vein a catheter reaches the clot and takes it out in pieces.", pre: { means: "One randomized trial compared it with heparin alone in 67 people with severe disease. Two thirds were free of disability in both groups." }, means: "TO-ACT, 67 patients with severe cerebral venous thrombosis: free of disability at 12 months 67% with the catheter and 68% without (relative risk 0.99, 95% CI 0.71 to 1.38). It was stopped early for futility[@Coutinho2020]." } }),
"vsstent": no("low", "Not done. Neurointerventional: a stent keeps a narrow vein open. Hers is full of fresh clot.", "A question for years later, if a narrowed vein keeps the pressure up after the clot has gone.", { name: "Stent in a transverse sinus", rphase: 3, when: "Day 0", interp: { means: "Used for raised pressure with a narrow transverse sinus when drugs fail. It needs months of two platelet drugs." } }),
"onsf": no("timing", "Not done. Ophthalmology: acuity 20/25 in both eyes, fields full to finger counting. We do this when sight falls although everything else has been tried.", "A window in the sheath of the optic nerve saves sight and does nothing for the cause. Know the number to call.", { rphase: 3, when: "Day 0 · 16:00" }),
"vp-shunt": no("low", "Not done. Neurosurgery: her ventricles are small, and a shunt is a decision for life.", "The pressure falls when the vein opens.", { rphase: 3, when: "Day 0 · 07:30" }),
"ivc-filter": no("low", "Not done. Interventional radiology: no clot in the legs and no reason to withhold a blood thinner.", "A filter is for people with a leg clot who cannot have a blood thinner. The hemorrhage is no reason against it in her.", { rphase: 3, when: "Day 1" }),
"intubation": no("harm", "Not done. Anesthesia came, talked with her for two minutes and left.", "She protects her airway, breathes 14 times a minute and answers questions. A tube would take away the examination, and coughing on it would raise the pressure.", { when: "Day 0 · 05:35", alert: { level: "stop", text: "Anesthesia: GCS 15, clear voice, swallows her saliva, saturation 98% on room air. What is the tube for?" } }),
"art-line": no("low", "Not done. Neuro ICU: no pressor, no pressure drip, a cuff that works.", "A needle in an artery needs a reason, all the more on a treatment dose of a blood thinner.", { rphase: 3, when: "Day 0 · 07:30" }),
"central-line": no("low", "Not done. Two good veins in the arms are enough for everything she gets.", "A line in the jugular vein would narrow one of the two pipes that still drain her head.", { rphase: 3, when: "Day 0 · 07:30" }),
"bx-brain": no("harm", "Not done. Neurosurgery: the veins explain this lesion. We would be cutting swollen cortex to learn what the venogram shows.", "A tumor that has bled is on the list. MRI with contrast, and again at month 3, answers it without a needle.", { rphase: 3, when: "Day 1", alert: { level: "stop", text: "Neurosurgery: a needle into a fresh hemorrhage, in a woman who may need a blood thinner? Wait for the images." } }),
"gonb": no("low", "Not done. Obstetric anesthesia sometimes offers it for a headache after a dural puncture. Hers is not that headache any more.", "A block numbs the scalp. It does not lower the pressure underneath.", { when: "Day 0 · 05:40" }),
"csection": no("low", "Not done. Luca was born on Day −12.", "Look at the calendar of the pregnancy first."),
"plex": no("low", "Not done. Apheresis: for TTP we need low platelets and broken red cells. She has 412 and none.", "The right emergency for another disease.", { rphase: 2, when: "Day 0 · 06:20" })
});

/* ================================================================ treatment: blood thinners */
const BLED = "Pharmacy: there are 24 mL of blood on the CT, and obstetrics stopped her enoxaparin at 04:25.";
put({
"tx-enox": {
  name: "Enoxaparin 70 mg SC every 12 h (1 mg/kg), treatment dose", med: 52.19, chg: 1338.75, basis: "15 doses of 70 mg: 105 x J1650 (Part B drug limit)",
  value: "core", rphase: 2, early: "Not yet. There is blood on her scan, and nobody has named the cause. Name it first, then the drug and the dose.", when: "Day 0 · 06:25",
  alert: { level: "caution", text: BLED + " Please confirm the indication, the weight (70 kg), and that neurosurgery knows." },
  result: { action: "Enoxaparin 70 mg under the skin, then every 12 hours", effect: "First injection at 06:25, on the left side of the belly. No bleeding where the needle went in. The next one is due at 18:25." },
  interp: {
    pre: { read: "Heparin in a form that needs no blood tests, given under the skin.", means: "1 mg/kg every 12 hours treats a clot. 40 mg once a day only prevents one." },
    means: "The European guideline prefers it to a heparin drip in cerebral venous thrombosis[@Ferro2017]. In the trial that compared them, 6 of 66 patients died, all on the drip (P = 0.01)[@Misra2012]. Blood on the scan is no reason to hold back. In the first placebo trial 8 of 10 recovered fully on heparin and 1 of 10 without it. The same group looked back at patients who already had a hemorrhage: 4 of 27 died with heparin, 9 of 13 without[@Einhaupl1991].",
    here: "The blood is there because it cannot leave, and this drug treats the reason. An injection was chosen over a drip because her kidneys work, nobody expects to operate tonight, and the first injection already gives the full effect."
  }
},
"tx-heparin": {
  value: "reasonable", rphase: 2, early: "Not yet. There is blood on her scan, and nobody has named the cause. Name it first, then the drug and the dose.", when: "Day 0 · 06:40",
  alert: { level: "caution", text: BLED + " If you want a drip: which indication, no bolus, and never together with enoxaparin. Correct?" },
  result: { action: "Heparin drip without a bolus in place of enoxaparin, adjusted every 6 hours to an anti-factor Xa level of 0.3 to 0.7 IU/mL", effect: "No second dose of enoxaparin while the drip runs. The first level is due after six hours, and then every six hours until it is right." },
  interp: {
    pre: { means: "Its effect is gone a few hours after the drip stops, and protamine reverses it. It needs a blood test every six hours until the level is right." },
    means: "The accepted alternative in cerebral venous thrombosis, also with a hemorrhage. Three small placebo trials were the start of it; two could be pooled, with 79 patients: relative risk of death 0.33 (95% CI 0.08 to 1.21)[@Coutinho2011].",
    here: "The better choice if the surgeon expects to operate tonight, because it can be turned off. Nobody expected that here. The hours until the level is right are its weak point."
  }
},
"tx-enox-ppx": no("timing", "Not given. The team gave the treatment dose at 06:25.", "It sounds like a careful compromise. Forty milligrams a day is less than a third of the treatment dose (140 mg a day). It prevents a new clot in someone who lies in bed, and it does not stop one that is growing.",
  { rphase: 2, early: "On hold. Obstetrics stopped the 40 mg at 04:25. Nothing goes back on before somebody can say where the blood comes from.", when: "Day 0 · 06:25", alert: { level: "caution", text: BLED + " This is the small dose for people who lie in bed. What should it do for her tonight?" } }),
"tx-hep-ppx": no("timing", "Not given. The team gave the treatment dose of enoxaparin at 06:25.", "The preventive dose again, in another form and three times a day.", { rphase: 2, early: "On hold, like the enoxaparin. Nothing goes back on before somebody can say where the blood comes from.", when: "Day 0 · 06:25", alert: { level: "caution", text: BLED + " This is the small dose for people who lie in bed. What should it do for her tonight?" } }),
"tx-warfarin": {
  value: "core", rphase: 4, early: "Not yet. Warfarin takes days to work, and nobody starts it while the hemorrhage may still grow. Ask again after a scan that has not changed.", when: "Day 2 · 18:00",
  alert: { level: "caution", text: "Pharmacy: warfarin takes days to work, and in the first days it can make clotting worse unless heparin runs alongside. Is the hemorrhage stable on a repeat CT?" },
  result: { action: "Warfarin 5 mg by mouth every evening from Day 2, together with enoxaparin", effect: "First tablet tonight at 18:00. INR this morning 1.0, target 2.0 to 3.0." },
  interp: {
    means: "Both drugs together for at least five days, and until the INR has been 2.0 or more on two days in a row. A breastfed baby needs no special precautions[@LactMedWarfarin]. It harms an unborn child, so no pregnancy while she takes it.",
    here: "The right drug, and the wrong one for Day 0 or Day 1: it takes days to work, and nobody starts it beside a hemorrhage that has just grown. It started after the unchanged CT of Day 2. Warfarin was preferred to a newer tablet because she breastfeeds."
  }
}
});
const MILK = "Share of the mother’s dose that reaches the baby: apixaban 12.8 to 18%, edoxaban 3.85%, rivaroxaban 0.82 to 3.39%, dabigatran 0.0035%. Above 10% counts as too much. All of it comes from 39 women in ten studies[@Hirsh2026].";
const DOAC = "After the first week of heparin these tablets have done about as well as warfarin in this disease. Women who breastfeed were left out of the largest prospective study[@vandeMunckhof2025], and the American statement advises against them in breastfeeding[@SaposnikMS2024].";
put({
"tx-apixaban": no("harm", "Not given. ICU pharmacist and lactation consultant: of the four tablets this one passes into the milk most.", DOAC, { rphase: 4, early: "Not yet. Tablets are a question for the days after the injections, once a scan shows that the hemorrhage holds still.", when: "Day 2 · 09:00", alert: { level: "caution", text: "Pharmacy: she breastfeeds a baby of twelve days, and this one reaches the milk in amounts above the usual safety limit. A hemorrhage that has just happened is a second reason to wait." }, interp: { means: MILK } }),
"tx-rivarox": no("timing", "Not given. The amounts in milk are low, but few mothers have been measured. It is a topic for month 3.", DOAC, { rphase: 4, early: "Not yet. Tablets are a question for the days after the injections, once a scan shows that the hemorrhage holds still.", when: "Day 2 · 09:00", alert: { level: "caution", text: "Pharmacy: not in the first days, and she breastfeeds. Shall we talk about warfarin first?" }, interp: { means: MILK } }),
"tx-dabig": no("timing", "Not given. Hardly any of it reaches the milk, in the few mothers who were measured. It is a topic for month 3.", DOAC, { rphase: 4, early: "Not yet. Tablets are a question for the days after the injections, once a scan shows that the hemorrhage holds still.", when: "Day 2 · 09:00", alert: { level: "caution", text: "Pharmacy: not in the first days, and she breastfeeds. Shall we talk about warfarin first?" }, interp: { pre: { means: MILK }, means: "In a randomized trial of 120 patients nobody on dabigatran or warfarin had another clot within 24 weeks; one major bleed on dabigatran, two on warfarin[@Ferro2019]. " + MILK } }),
"tx-edox": no("low", "Not given. Pharmacy: there is less experience with it in this situation than with any of the others.", DOAC, { rphase: 4, early: "Not yet. Tablets are a question for the days after the injections, once a scan shows that the hemorrhage holds still.", when: "Day 2 · 09:00", alert: { level: "caution", text: "Pharmacy: not in the first days, and she breastfeeds. Shall we talk about warfarin first?" }, interp: { means: MILK } }),
"tx-argatroban": no("low", "Not given. She has no heparin-induced thrombocytopenia: one dose, platelets 412.", "It replaces heparin when heparin itself has become dangerous.", { rphase: 3, when: "Day 0" }),
"tx-tnk": no("harm", "Not given. The pharmacist would not release it.", "It dissolves a clot in an artery within the first hours. With blood on the CT it can kill.", { when: "Day 0 · 05:30", alert: { level: "stop", text: "Stroke team: there is a hemorrhage of 24 mL on the CT, and no artery is known to be blocked." } }),
"tx-tpa": no("harm", "Not given. The pharmacist would not release it.", "It dissolves a clot in an artery within the first hours. With blood on the CT it can kill.", { when: "Day 0 · 05:30", alert: { level: "stop", text: "Stroke team: there is a hemorrhage of 24 mL on the CT, and no artery is known to be blocked." } }),
"tx-asa": {
  value: "harm", rphase: 3, early: "On the list, with breakfast at 07:30. What it does shows later.", when: "Day 0 · 07:30",
  alert: { level: "stop", text: "Pharmacy: aspirin with a hemorrhage on the CT, five hours after ibuprofen? It blocks platelets for about ten days and cannot be taken back." },
  result: { action: "Aspirin 325 mg, one dose", effect: "Nothing to see that day. For the next ten days a treatment dose of enoxaparin ran on top of blocked platelets. Neurosurgery asked to be told before any operation." },
  interp: { means: "On an anticoagulant, aspirin raised clinically relevant bleeding 1.70 times (95% CI 1.38 to 2.11)[@Davidson2014].", here: "Aspirin is for clots in arteries. It adds bleeding and leaves the vein closed." }
},
"tx-dapt": no("harm", "Not given. Stroke team: that is for a small stroke from a blocked artery.", "Two platelet drugs, a hemorrhage, and no artery to protect.", { when: "Day 0 · 05:30", alert: { level: "stop", text: "Stroke team: two platelet drugs with 24 mL of blood on the CT? No." } }),
"tx-clopidogrel": no("harm", "Not given. Stroke team: that is for a blocked artery.", "The wrong side of the circulation, and more bleeding.", { when: "Day 0 · 05:30", alert: { level: "stop", text: "Stroke team: a platelet drug with 24 mL of blood on the CT? No." } })
});

/* ================================================================ treatment: stopping the bleeding */
put({
"tx-protamine": {
  value: "harm", rphase: 2, early: "The pharmacist is drawing it up. What it does you see after the scan.", when: "Day 0 · 05:35",
  alert: { level: "stop", text: "Pharmacy: she had one preventive dose, eight hours ago. Next to nothing is left to reverse. Protamine can make the blood pressure fall, and it works only in part against enoxaparin. What exactly should get better?" },
  result: { action: "Protamine IV, one dose over 10 minutes", effect: "Flushing, and a blood pressure of 94/56 for twenty minutes. Nobody dared to give heparin right after its antidote, and the first treatment dose came at 18:00. By then the left leg did not move at all." },
  interp: { means: "It reverses low molecular weight heparin only in part. Of 14 bleeding patients who were given it, 12 could be judged and in 8 the bleeding stopped[@VanVeen2011].", here: "Obstetrics asked for this at 04:53. One dose of 40 mg does not cause a hemorrhage of 24 mL. Before you reverse a drug, ask whether the drug did it." }
},
"tx-txa": {
  value: "harm", rphase: 3, early: "The pharmacist is drawing it up. What it does shows in the next hours.", when: "Day 0 · 05:35",
  alert: { level: "stop", text: "Pharmacy: tranexamic acid keeps clots from dissolving. In 2,325 people with a brain hemorrhage it did not improve recovery[@Sprigg2018]. Do you know what this hemorrhage comes from?" },
  result: { action: "Tranexamic acid 1 g IV over 10 minutes", effect: "At 14:00 the headache was 8 out of 10 and the left arm had gone from 4 to 3. The MR venogram showed clot in two more surface veins. The hemorrhage had the same size as without the drug." },
  interp: { means: "Recovery at 90 days after a brain hemorrhage: odds ratio 0.88 (95% CI 0.76 to 1.03)[@Sprigg2018]. In 20,060 women who bled after a birth it did not cause more clots than placebo[@Woman2017]. Neither trial was about a brain whose veins are blocked.", here: "Her body has to dissolve a clot. This drug forbids it." }
},
"tx-platelets": no("harm", "Not given. The physician of the blood bank called back, and the order was withdrawn.", "She has 412 of her own. The ibuprofen effect is gone by the evening. Fresh platelets would feed the clot.", { when: "Day 0 · 05:40", rphase: 2, alert: { level: "stop", text: "Blood bank: platelets are 412. In 190 people with a brain hemorrhage on antiplatelet drugs a transfusion was followed by more death or dependence[@Baharoglu2016]. Please call us." } }),
"tx-pcc": no("harm", "Not given. The pharmacist asked for the INR, and the INR is 1.0.", "It replaces the factors that warfarin takes away. She takes no warfarin. Given to her it would only make clots.", { when: "Day 0 · 05:40", rphase: 2, alert: { level: "stop", text: "Pharmacy: INR 1.0, no warfarin, no factor Xa tablet. This concentrate makes blood clot. What for?" } }),
"tx-ffp": no("harm", "Not given. Blood bank: INR 1.0, fibrinogen 610. Plasma has nothing to add.", "A liter of somebody else’s clotting factors for a woman who has too many of her own.", { when: "Day 0 · 05:40", rphase: 2, alert: { level: "stop", text: "Blood bank: INR 1.0 and fibrinogen 610. There is nothing to correct." } }),
"tx-cryo": no("harm", "Not given. Blood bank: her fibrinogen is 610.", "For a fibrinogen that is low. Hers is twice normal.", { when: "Day 0 · 05:40", rphase: 2, alert: { level: "stop", text: "Blood bank: fibrinogen 610 mg/dL. We give this below 150." } }),
"tx-ddavp": no("harm", "Not given. ICU pharmacist: it holds back water, and a low sodium swells the brain.", "Meant for platelets that do not work. Hers recover by themselves before the evening.", { when: "Day 0 · 05:40", rphase: 2, alert: { level: "caution", text: "Pharmacy: it makes the kidneys keep water. Sodium 138, a swollen brain, platelets 412. Really?" } }),
"tx-vitk": no("low", "Not given. INR 1.0, and she takes no warfarin.", "It repairs what warfarin does, a day later.", { when: "Day 0 · 05:40" }),
"tx-andexanet": no("low", "Not given. It catches factor Xa tablets, which she does not take, and it is no longer sold here.", "One dose of 40 mg enoxaparin eight hours ago needs no antidote.", { when: "Day 0 · 05:40" }),
"tx-prbc": no("low", "Not given. Hemoglobin 9.8, no bleeding, saturation 98%.", "The usual limit is 7. Iron and three months will do it.", { when: "Day 0 · 05:40" })
});

/* ================================================================ treatment: blood pressure and magnesium */
const BPLINE = "The unit treats from 160 systolic or 110 diastolic, and then within 30 to 60 minutes[@ACOG2019 @ACOG2020].";
put({
"tx-nicardipine": {
  value: "harm", rphase: 2, early: "The drip is being mixed. What it does you see after the scan.", when: "Day 0 · 05:40",
  alert: { level: "caution", text: "Neuro ICU: 146 over 90 is below the line at which obstetrics treats. The headache tells us that the pressure inside her skull is high. If you lower the one and leave the other, less blood reaches the brain. Which number do you want, and why?" },
  result: { action: "Nicardipine drip, aiming at a systolic pressure of 120", effect: "118/70 after 20 minutes. She grew sleepier (GCS 14), and the left arm sank to the bed. The drip was stopped. Forty minutes later she was as before." },
  interp: { means: "Lowering the pressure belongs to ordinary hemorrhages from an artery with a high pressure. For a hemorrhage from blocked veins there is no trial. " + BPLINE, here: "Take the mean pressure, 109 mmHg, and subtract the pressure in the skull. If that is 25, the brain is supplied with 84. At 118/70 it would be 61. Without any drug she was at 138/84 at 06:12." }
},
"tx-labetalol": no("timing", "Not given. The order stands: labetalol IV from 160 systolic or 110 diastolic. She has not reached it.", "The right first drug, kept in the drawer. " + BPLINE + " At 146/90 it would treat a number.", { when: "Day 0 · 05:30" }),
"tx-hydralazine": no("timing", "Not given. She is at 146/90. If she ever needs a drug, labetalol comes first.", "Hard to steer: the pressure can fall for hours. " + BPLINE, { when: "Day 0 · 05:30" }),
"tx-nifed": no("timing", "Not given. She is at 146/90 and has a working vein.", "By mouth it works about as fast as the drugs given into a vein, which helps when there is no line. " + BPLINE, { when: "Day 0 · 05:30" }),
"tx-nimodipine": no("low", "Not given. No aneurysm, no spasm of the arteries.", "It protects after a ruptured aneurysm. In her it would only lower the pressure.", { rphase: 2, when: "Day 0 · 06:20" }),
"tx-amlodipine": no("low", "Not given. Without any drug she was at 128/78 at 08:00 and at 118/72 on Day 9.", "Her pressures were 104 to 118 in the pregnancy and are on their way back. Measure at week 2 and week 6.", { rphase: 5, when: "Day 9" }),
"tx-mag-ecl": {
  name: "Magnesium sulfate for eclampsia (4 g IV, then 1 g/h)", med: 6.1, chg: 96.74, basis: "7 g: 14 x J3475 (Part B drug limit)",
  value: "reasonable", when: "running since 03:40",
  result: { action: "Started by obstetrics: 4 g IV from 03:40 to 04:00, then 1 g an hour", effect: "Level at 05:00 5.2 mg/dL. Knee reflexes present, 14 breaths a minute, 45 mL of urine an hour. No second seizure so far." },
  interp: { means: "In women with preeclampsia it halved the number of eclamptic seizures (0.8% against 1.9% on placebo). Side effects: 24% against 5%[@Altman2002]. In 401 women with eclampsia the first dose alone and the first dose plus 24 hours did not clearly differ (relative risk of another seizure 1.13, 95% CI 0.42 to 3.05)[@Duley2010b].", here: "Reasonable from the first minute, and no reason to stop thinking. The convulsion had ended by itself at 03:22, before the first drop. That no second one followed proves nothing about the cause. Let it run until the next scan is read, then decide together with obstetrics." }
},
"tx-mag": no("low", "Not given. Her level is 5.2 mg/dL and a drip is running.", "She has more than enough. Look at the drip chart before adding to it.", { when: "Day 0 · 05:30", alert: { level: "caution", text: "Pharmacy: magnesium is already running at 1 g an hour, and her level is 5.2." } }),
"tx-calcium": no("low", "Not given. The syringe lies at the bedside as the antidote to magnesium.", "Knee reflexes present, 14 breaths a minute, level 5.2: no overdose.", { when: "Day 0 · 05:30" })
});

/* ================================================================ treatment: pressure in the head, fluids */
put({
"tx-mannitol": {
  value: "harm", rphase: 3, early: "The bag is on its way up. What it does shows in the next hours.", when: "Day 0 · 06:40",
  alert: { level: "caution", text: "Neuro ICU: is she herniating? GCS 15, equal pupils, open cisterns. Mannitol pulls water out of a woman who came in dry." },
  result: { action: "Mannitol 70 g IV over 20 minutes", effect: "The headache went from 5 to 3 for two hours and then to 6. By noon she had passed 2,100 mL of urine. Heart rate 112, blood pressure 104/62, hematocrit up from 30 to 34%." },
  interp: { means: "A bridge of a few hours, 0.5 to 1 g/kg, for a brain that is being pushed out of its place. It has not been tested in this disease.", here: "It thickens the blood behind a clot. Keep it for a wide pupil or a falling coma score, on the way to the operating room." }
},
"tx-hts3": no("timing", "Not given. It lies ready for a new pupil or a falling coma score.", "If she ever needs something for swelling, this is the better one of the two: it does not dry her out.", { when: "Day 0 · 06:40", rphase: 3 }),
"tx-hts23": no("timing", "Not given. No sign of herniation, and no central line.", "For the minutes in which a pupil widens. Know where it is kept.", { when: "Day 0 · 06:40", rphase: 3 }),
"tx-hypervent": no("harm", "Not done. She breathes by herself, 14 times a minute, and talks.", "It narrows the arteries of the brain for minutes and needs a tube.", { when: "Day 0 · 05:40", alert: { level: "stop", text: "Anesthesia: she is awake. For this we would have to put her to sleep and intubate her." } }),
"tx-furos": {
  value: "harm", rphase: 3, early: "On the list for 07:30. What it does shows in the next hours.", when: "Day 0 · 07:30",
  alert: { level: "caution", text: "Nurse: dry tongue, dark urine, 45 mL an hour. You want more water out?" },
  result: { action: "Furosemide 20 mg IV", effect: "1,300 mL of urine in three hours, heart rate 108, dizzy on sitting up. The headache did not change. The milk ran short that evening." },
  interp: { here: "After a birth it helps women who are full of water and have a high pressure. She is the opposite. Drying out her blood helps the clot." }
},
"tx-acetazol": {
  value: "timing", rphase: 3, early: "It waits for the eye doctors, who come at 16:00.", when: "Day 0 · 17:00",
  alert: { level: "caution", text: "Pharmacy: what should get better, the headache or the sight? Has anybody measured the sight? It makes her lose water, and her bicarbonate was 20 at 03:50." },
  result: { action: "Acetazolamide 500 mg, two doses", effect: "Tingling fingers, a metallic taste, bicarbonate 17. The headache did not change." },
  interp: { means: "Less spinal fluid is made. It is proven for raised pressure without a clot. For a blocked vein the European guideline suggests not to use it to prevent death or dependence[@Ferro2017].", here: "Its hour comes if acuity or fields fall. Hers did not." }
},
"tx-mivf": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:30",
  result: { action: "0.9% saline, 75 mL an hour, until she drinks by herself", effect: "The bag hangs at 06:30. Urine has been 45 mL an hour, and the heart rate 98 at 05:15." },
  interp: { here: "She came in dry, and thick blood clots more easily. Saline, because fluid with free water would swell the brain. Stop it when she drinks." }
},
"tx-ns": no("low", "Not given. No bolus: the same saline runs at 75 mL an hour.", "Normal pressure, heart rate 98: she is dry, and she is not in shock. She has time.", { when: "Day 0 · 05:40" }),
"tx-lr": no("low", "Not given. She had one liter between 21:15 and 01:15.", "Slightly dilute. With a swollen brain take saline.", { when: "Day 0 · 05:40" }),
"tx-d5w": no("harm", "Not given. The ICU pharmacist changed it to saline.", "Sugar water is water. It goes where the swelling is.", { when: "Day 0 · 05:40", alert: { level: "stop", text: "Pharmacy: free water with 3 mm of shift on the CT? Saline, please." } }),
"tx-dextrose": no("low", "Not given. Glucose 104.", "Two readings are normal.", { when: "Day 0 · 05:20" }),
"tx-thiamine": no("low", "Not given. She vomited twice and has eaten little for two weeks, but she thinks clearly and has no nystagmus.", "Cheap and harmless, and a fair thought in somebody who has vomited for weeks. Hers has another cause: weak abduction with swollen discs.", { when: "Day 0 · 05:40" }),
"tx-o2": no("low", "Not given. 98% on room air since 04:45.", "Oxygen has a target like every drug. She has reached it.", { when: "Day 0 · 05:20" })
});

/* ================================================================ treatment: seizures */
const LEVMEANS = "Of 148 patients with a brain lesion and a first seizure who took an antiseizure drug, one had another early seizure. Without a drug it was 25 of 47[@Ferro2008]. The groups were not randomized. The European guideline suggests treatment in this situation[@Ferro2017].";
put({
"tx-lev": {
  name: "Levetiracetam 1,000 mg IV once, then 500 mg twice daily", value: "core", rphase: 2, when: "Day 0 · 06:30",
  result: { action: "Levetiracetam 1,000 mg IV over 15 minutes, then 500 mg every 12 hours", effect: "The bag was empty at 06:45. No second seizure so far." },
  interp: { pre: { means: "It works from the first dose, has hardly any interactions and needs no level." }, means: LEVMEANS, here: "A lesion plus a seizure is the group in which a drug made a difference. It does not interfere with blood thinners, and she can breastfeed. Magnesium is not made for this kind of seizure: a woman with the same illness had another one while it was running[@Massanga2027]." }
},
"tx-lev-load": {
  name: "Levetiracetam 60 mg/kg IV load (4,200 mg)", value: "low", rphase: 3, early: "The pharmacy mixes it for 06:30. What it does shows in the next hours.", when: "Day 0 · 06:30",
  alert: { level: "caution", text: "Pharmacy: 60 mg/kg is the dose for a seizure that does not stop. She is awake and talking. Did you mean 1,000 mg?" },
  result: { action: "Levetiracetam 4,200 mg IV over 10 minutes", effect: "No seizure. She was sleepier until noon. At 10:00 the ICU sent her for a CT, because nobody could tell the drug from the hemorrhage. The CT was unchanged." },
  interp: { here: "The dose for status epilepticus. Here it costs you the examination on the day you need it every hour." }
},
"tx-loraz": {
  value: "harm", rphase: 2, early: "The nurse is drawing it up and asks you to stay at the bedside. What it does you see after the scan.", when: "Day 0 · 05:40",
  alert: { level: "caution", text: "Pharmacy: the seizure stopped by itself at 03:22. She is awake. What is this dose for?" },
  result: { action: "Lorazepam 4 mg IV", effect: "Asleep within minutes: GCS 10, saturation 88%, oxygen again. For five hours nobody could say whether she was sleeping or getting worse." },
  interp: { here: "The right drug, written as “if a convulsion lasts five minutes”. Given to a woman who has stopped seizing it only takes away her examination." }
},
"tx-fos-load": no("low", "Not given. Levetiracetam does the same without a heart monitor.", "Phenytoin speeds up the breakdown of most blood thinner tablets, and she will need one for months.", { rphase: 3, when: "Day 0 · 06:30" }),
"tx-pht": no("low", "Not given. ICU pharmacist: with a blood thinner tablet ahead, please choose something else.", "It speeds up the breakdown of many drugs, blood thinner tablets included.", { rphase: 3, when: "Day 0 · 09:30" }),
"tx-cbz": no("low", "Not given. ICU pharmacist: it speeds up the breakdown of blood thinner tablets and lowers sodium.", "Two reasons against it in one tablet.", { rphase: 3, when: "Day 0 · 09:30" }),
"tx-vpa-load": no("harm", "Not given. Levetiracetam works, and nobody wants to touch her platelets now.", "She is 31 and may want another baby. In a registry 10.3% of children exposed to valproate had a major malformation, and 2.8% after levetiracetam[@Tomson2018]. It also lowers platelets and disturbs clotting.", { rphase: 3, when: "Day 0 · 06:30", alert: { level: "caution", text: "Pharmacy: a woman of 31, platelets that matter this week, and a drug that harms an unborn child. Is there a reason against levetiracetam?" } }),
"tx-vpa": no("harm", "Not given. Not for a woman who may become pregnant while there is another drug.", "Major malformations in 10.3% of 1,381 pregnancies, against 2.8% of 599 with levetiracetam[@Tomson2018]. For six months of protection there are safer drugs.", { rphase: 3, when: "Day 0 · 09:30", alert: { level: "stop", text: "Pharmacy: she is 31 and may want another child. Valproate in pregnancy causes malformations in about 1 in 10. Is there a reason against levetiracetam?" } }),
"tx-ltg": no("timing", "Not given. It takes six to eight weeks to reach a useful dose.", "A good drug if she needed one for years, also in a next pregnancy. It does not protect her this week.", { rphase: 3, when: "Day 0 · 09:30" }),
"tx-lcm-load": no("low", "Not given. Kept as the second drug if levetiracetam fails or makes her angry.", "No trouble with blood thinners. Little is known about it in milk.", { rphase: 3, when: "Day 0 · 06:30" }),
"tx-tpm": no("low", "Not given. It makes words hard to find and takes weeks to build up.", "It lowers the pressure in the head a little, like acetazolamide, and clouds the thinking that you want to follow.", { rphase: 3, when: "Day 0 · 09:30" })
});
I["tx-midaz-im"] = like("tx-loraz", { result: { action: "Midazolam 10 mg into the muscle" }, interp: { here: "For a convulsion without a vein. She has two veins and no convulsion." } });
I["tx-diaz-iv"] = like("tx-loraz", { result: { action: "Diazepam 10 mg IV" } });

/* ================================================================ treatment: steroids, hormones, infection */
put({
"tx-dex": {
  value: "harm", rphase: 3, early: "The first dose is due at 07:30. What it does shows in the next days.", when: "Day 0 · 07:30",
  alert: { level: "stop", text: "Neurology attending: around a tumor, yes. Around a hemorrhage it does not help, and we do not know yet what lies behind this one." },
  result: { action: "Dexamethasone 10 mg IV, then 4 mg every 6 hours", effect: "Glucose up to 214 mg/dL, and a night without sleep. The headache did not change." },
  interp: { means: "Among 624 patients with this disease 150 were given steroids. Death or dependence was no less frequent with them than in matched patients (odds ratio 1.7, 95% CI 0.9 to 3.3), and more frequent in those without a brain lesion (4.2, 1.6 to 11.6)[@Canhao2008]. The European guideline suggests not to use them[@Ferro2017].", here: "The swelling comes from blood that cannot leave. A steroid opens no vein, and it pushes clotting in the wrong direction." }
},
"ivmp": no("harm", "Not given. Neurology attending: no inflammation, a fresh hemorrhage, a clot. No.", "For attacks of multiple sclerosis. Here a gram of it would do harm for no gain[@Canhao2008].", { rphase: 3, when: "Day 0 · 07:30", alert: { level: "stop", text: "Neurology attending: a gram of steroid, with 24 mL of blood on the CT and no inflammation shown? No." } }),
"tx-pred": no("harm", "Not given. Neurology attending: there is nothing for it to treat.", "A month of side effects for a disease that does not respond to it[@Canhao2008].", { rphase: 3, when: "Day 0 · 07:30", alert: { level: "stop", text: "Neurology attending: which inflammation are you treating?" } }),
"tx-hydrocort": no("low", "Not given. Cortisol 26 µg/dL two hours after the seizure: her glands work.", "At once in a pituitary stroke with a low blood pressure. Hers is 146/90.", { rphase: 2, when: "Day 0 · 06:20" }),
"tx-bromo": no("harm", "Not given. She feeds her baby and wants to go on.", "Stopping the milk is not needed for any drug she gets.", { rphase: 3, when: "Day 0 · 09:30", alert: { level: "stop", text: "Lactation and pharmacy: to dry up the milk? She wants to feed him. After a birth bromocriptine has been reported with high blood pressure, stroke and seizures[@Katz1985]." } }),
"tx-cabergoline": no("harm", "Not given. She feeds her baby and wants to go on.", "Two tablets would end what she calls the one thing that is going well.", { rphase: 3, when: "Day 0 · 09:30", alert: { level: "stop", text: "Lactation: has anybody asked her? She wants to feed him, and none of her drugs forbids it." } }),
"tx-ocp": no("harm", "Not given. The sentence “resume combined pill at the 6-week visit” in the letter of Day −10 is struck out.", "Taking the pill raises the odds of this disease 7.59 times (95% CI 3.82 to 15.09)[@Amoozegar2015]. With one copy of factor V Leiden and one clot behind her, estrogen is over for good.", { rphase: 5, when: "Day 9", alert: { level: "stop", text: "Obstetrics: estrogen, a few weeks after a birth and a brain hemorrhage? Please call me before you sign this." }, interp: { read: "Estrogen with a progestin to prevent pregnancy.", means: "Not after a clot in a vein or an artery." } }),
"tx-lngiud": {
  value: "core", rphase: 5, early: "Not in the hospital. Obstetrics talks it over at the 6-week visit.", when: "Week 8",
  result: { action: "Levonorgestrel intrauterine device, placed by obstetrics", effect: "INR 2.4 that week, no bleeding. Lighter periods from the second month." },
  interp: { read: "A small device in the uterus releases a progestin there, with very little in the blood.", means: "Contraception with a progestin alone did not raise the risk of clots (relative risk 1.03, 95% CI 0.76 to 1.39). The three-month injection was the exception (2.67, 1.29 to 5.53)[@Mantha2012].", here: "She must not become pregnant on warfarin, and she must not take estrogen. The device solves both, and it makes periods lighter while she takes a blood thinner." }
},
"tx-dmpa": no("low", "Not given. Obstetrics advised against it.", "The one progestin method with a raised risk of clots: relative risk 2.67 (95% CI 1.29 to 5.53)[@Mantha2012].", { rphase: 5, when: "Week 6", alert: { level: "caution", text: "Obstetrics: of the methods without estrogen this is the one we would not choose for her." } }),
"tx-ceftriax": no("low", "Not given. Infectious diseases: 37.2, supple neck, CRP 6, clean puncture sites.", "Never wait with antibiotics when bacterial meningitis is likely. Here it is not.", { when: "Day 0 · 05:40" }),
"tx-vanc": no("low", "Not given. Infectious diseases: no sign of an infection of the spine or its coverings.", "It covers skin germs after an epidural. The sites are dry and painless.", { when: "Day 0 · 05:40" }),
"tx-ampi": no("low", "Not given. No fever, and she knows about the cheese.", "Added for Listeria in and after pregnancy when meningitis is likely.", { when: "Day 0 · 05:40" }),
"tx-acyclovir": no("low", "Not given. No fever, no confusion, normal language.", "Herpes attacks the temporal lobes. Her lesion lies at the top of the brain.", { when: "Day 0 · 05:40" })
});

/* ================================================================ treatment: pain, nausea, bowel, blood count */
const VASO = "Of 67 people with spasm of the brain arteries (RCVS) 37 had taken something that acts on blood vessels, and 5 had just given birth[@Ducros2007].";
put({
"tx-apap": {
  value: "core", rphase: 3, when: "Day 0 · 09:00",
  result: { action: "Acetaminophen 1,000 mg by mouth, no more often than every 6 hours", effect: "From 5 to 4 for a few hours." },
  interp: { here: "It leaves platelets, wakefulness and milk alone. It will not end the headache, because the reason is pressure. If warfarin ever follows, count the tablets: in 20 patients on a stable dose 4 g of acetaminophen a day raised the INR to 3.45 on average, against 2.66 with placebo[@Mahe2006]." }
},
"tx-ibuprofen": {
  value: "harm", rphase: 3, early: "On the list. The next dose is due at 08:15.", when: "Day 0 · 08:15",
  alert: { level: "caution", text: "Pharmacy: ibuprofen, with a hemorrhage on the CT? Acetaminophen is free, and the last ibuprofen was at 02:15." },
  result: { action: "Ibuprofen 600 mg by mouth, every 6 hours", effect: "Headache from 5 to 3 for two hours. The ICU pharmacist found the order at 09:30 and stopped it after one dose." },
  interp: { means: "In 8,246 patients treated for a clot in a leg or a lung, major bleeding was 2.37 times as frequent on days with such a painkiller (95% CI 1.51 to 3.75)[@Davidson2014].", here: "She had been taking three a day at home, so everyone will want to write it again. Take it off the list before somebody does." }
},
"tx-ketorolac": no("harm", "Not given. ICU pharmacist: a hemorrhage on the CT is written on the package as a reason not to.", "The strongest drug of its family, on top of a treatment dose of enoxaparin. The same family raised major bleeding 2.37 times[@Davidson2014].",
  { rphase: 3, when: "Day 0 · 08:15", alert: { level: "stop", text: "Pharmacy: not with bleeding in the brain. It blocks platelets for a day. Acetaminophen 1,000 mg is free." } }),
"tx-suma": no("harm", "Not given. Neurology attending: this is not a migraine, and it narrows arteries.", VASO + " For the headache after a dural puncture it did nothing measurable either[@Basurto2015].",
  { when: "Day 0 · 05:40", alert: { level: "stop", text: "Neurology: a drug that narrows arteries, twelve days after a birth, two hours after a seizure? No." } }),
"tx-dhe": no("harm", "Not given. Neurology attending: an ergot after a birth, with a hemorrhage. No.", "Ergots raise the blood pressure and narrow arteries for hours. " + VASO,
  { when: "Day 0 · 05:40", alert: { level: "stop", text: "Neurology: an ergot after a birth, with a hemorrhage on the CT? It narrows arteries and raises the pressure. No." } }),
"tx-metoclo": {
  value: "low", rphase: 2, early: "It goes in at 05:45. Ask her again after the scan.", when: "Day 0 · 05:45",
  result: { action: "Metoclopramide 10 mg IV over 15 minutes", effect: "No change, as at 21:10 last evening. She was a little restless for half an hour." },
  interp: { here: "A good drug for migraine, and safe with breastfeeding. It had its chance last evening and did nothing. Her vomiting comes without nausea, on waking: that is pressure, and a stomach drug does not reach it." }
},
"tx-prochlor": no("low", "Not given. She is not nauseated, and it would make her sleepier.", "One of the best drugs for a migraine in an emergency room. She has one migraine-like headache a year, after a wedding cake.", { when: "Day 0 · 05:40" }),
"tx-ondans": no("low", "Not given. She has not vomited since Day −2.", "Keep it for the day she needs it. It adds constipation, and straining hurts her.", { when: "Day 0 · 05:40" }),
"tx-diphen": no("low", "Not given. It would only make her sleepier.", "You want to read her wakefulness every hour. Do not paint over the dial.", { when: "Day 0 · 05:40" }),
"tx-oxycod": {
  name: "Oxycodone 5 mg by mouth, one dose", med: 0.09, basis: "1 of 20 tablets",
  value: "harm", rphase: 3, early: "Not given. The nurse asks whether you want her sleepier.", when: "Day 1 · 15:30",
  alert: { level: "caution", text: "Pharmacy: an opioid for someone whose wakefulness is the monitor, and who breastfeeds a newborn. Is there another way?" },
  result: { action: "Oxycodone 5 mg by mouth, once, for a headache of 7 out of 10", effect: "The headache is 9 out of 10 two hours later, and she is hard to keep awake. Now nobody can say what belongs to the tablet and what to the brain." },
  interp: { means: "Of 139 mothers who took oxycodone while breastfeeding 28 (20.1%) reported a sleepy, slowed baby, against 1 of 184 (0.5%) on acetaminophen[@Lam2012].", here: "Somebody wrote it on Day 1 at 15:30, with the best intention. The drug takes away the one thing you watch, her wakefulness. Acetaminophen by the clock does not." }
},
"tx-morphine": no("harm", "Not given. Neurology attending: her wakefulness is our monitor.", "It makes her sleepy, slows her breathing and narrows the pupils you are watching. It also blocks the bowel, and straining hurts her.", { when: "Day 0 · 05:40", alert: { level: "caution", text: "Neuro ICU: we follow her by how awake she is and by her pupils. This changes both. Acetaminophen first, please." } }),
"tx-fentanyl": no("harm", "Not given. There is no procedure to cover, and she breathes 14 times a minute with magnesium running.", "Short, and still an opioid: sleepy, small pupils, slower breathing.", { when: "Day 0 · 05:40", alert: { level: "caution", text: "Neuro ICU: magnesium is running and her breaths are being counted. Which procedure is this for?" } }),
"tx-tramadol": no("harm", "Not given. ICU pharmacist: it lowers the threshold for a seizure, and she had one at 03:20.", "It can cause seizures by itself, it lowers sodium, and it reaches the milk.", { when: "Day 0 · 05:40", alert: { level: "stop", text: "Pharmacy: she had a convulsion at 03:20. Tramadol can cause the next one. Acetaminophen, please." } }),
"tx-gbp": no("low", "Not given. It clouds the examination and takes days to help.", "The pain service suggested it by phone. It treats pain from nerves. Hers comes from pressure on the coverings of the brain.", { when: "Day 0 · 05:40" }),
"tx-amitrip": no("low", "Not given. It prevents headaches over months. Hers is twelve days old and has a cause.", "It makes people sleepy and lowers the threshold for a seizure a little.", { rphase: 3, when: "Day 0 · 09:30" }),
"tx-caffeine": {
  value: "low", rphase: 2, early: "The cup is on its way. Ask her again after the scan.", when: "Day 0 · 05:45",
  alert: { level: "caution", text: "Pharmacy: she has had four coffees a day for a week on advice by phone, and a seizure at 03:20. More of it?" },
  result: { action: "Caffeine 300 mg by mouth", effect: "The headache stays at 5 upright and 8 flat. Wide awake, thirsty, and no sleep in the hours after it." },
  interp: { here: "After a dural puncture caffeine left fewer people with a headache one to two hours later[@Basurto2015]. That headache ended on Day −8. This one has stood up to a week of coffee." }
},
"tx-bowel": {
  value: "reasonable", rphase: 3, when: "Day 1 · 09:00",
  result: { action: "Polyethylene glycol 17 g by mouth every day; senna kept in reserve", effect: "First dose taken. No straining so far." },
  interp: { here: "Straining raises the pressure in the head within a second, and she has stitches. Iron is what shut her bowel down last time, and she will need iron again." }
},
"tx-iron": {
  name: "Ferrous sulfate 325 mg by mouth every other day", value: "reasonable", rphase: 5, early: "Not today. Her bowel stopped on iron last time, and she has stitches. The first tablet comes on Day 4.", when: "Day 4 · 08:00",
  result: { action: "Ferrous sulfate 325 mg in the morning, every other day, from Day 4 to month 3", effect: "Hemoglobin 10.1 on Day 9, 11.8 at week 6, 12.8 at month 3. Ferritin 9, then 31. No constipation with the laxative." },
  interp: { read: "Refills the iron stores.", means: "Women with empty stores took up 21.8% of the iron when they swallowed it every other day and 16.3% when they swallowed it daily[@Stoffel2017].", here: "Ferritin 9: her stores are empty. Anemia itself is linked to this illness: 27.0% of patients had it and 6.5% of controls (adjusted odds ratio 4.4)[@Coutinho2015]. It can wait until Day 4, when the bowel works and the first days are over." }
},
"tx-atorva": no("low", "Not given. Her arteries are normal at 31.", "It treats fat in arteries. Her illness is in a vein, and she breastfeeds.", { rphase: 3, when: "Day 0 · 08:00" }),
"tx-sertral": no("low", "Not given. Edinburgh scale 7 at triage: no depression.", "Ask again at week 6. Depression is more frequent in women who had a headache after a dural puncture (adjusted odds ratio 1.9)[@Guglielminotti2019].", { rphase: 3, when: "Day 1" }),
"tx-ppi": no("low", "Not given. She eats, breathes by herself and takes no steroid.", "For people on a ventilator or with a bleeding disorder. She goes home with fewer tablets, not more.", { rphase: 3, when: "Day 0 · 08:00" })
});
I["tx-suma-sc"] = like("tx-suma", {});
I["tx-riza"] = like("tx-suma", {});
I["tx-naprox"] = like("tx-ibuprofen", { result: { action: "Naproxen 500 mg by mouth, twice daily", effect: "Headache from 5 to 3 for some hours. The ICU pharmacist found the order at 09:30 and stopped it after one dose." }, alert: { level: "caution", text: "Pharmacy: naproxen, with a hemorrhage on the CT? Acetaminophen is free." }, interp: { here: "The same family as ibuprofen, and it lasts longer. Acetaminophen does the job without touching the platelets." } });
I["tx-indometh"] = no("harm", "Not given. The ICU pharmacist stopped it: the same family as ibuprofen.", "It is the test drug for two rare one-sided headaches. Hers is on both sides, and she bleeds.", { rphase: 3, when: "Day 0 · 09:30", alert: { level: "caution", text: "Pharmacy: the ibuprofen family, with a hemorrhage on the CT? Acetaminophen is free." } });

/* ================================================================ treatment: the next pregnancy */
put({
"tx-enox-next": {
  value: "core", rphase: 5, early: "That is a plan for later. She has a son of a few days.", when: "Month 6 · Day 182",
  result: { action: "Written into the plan: enoxaparin 40 mg under the skin once a day, from the positive test until six weeks after the birth", effect: "Nothing to take now. The letter goes to obstetrics, hematology and her new family doctor." },
  interp: { read: "The small dose of heparin that prevents a clot. It does not cross the placenta.", means: "In a review, cerebral venous thrombosis came back in 9 of 1,000 pregnancies (95% CI 3 to 33) and another clot in 27 of 1,000 (12 to 61)[@AguiarDeSousa2016]. In a cohort 82 pregnancies followed the illness, with three clots[@AguiarDeSousa2017].", here: "She may have another baby. Hers came after a birth, so the weeks after the next one count most. Warfarin harms an unborn child, so the injections begin with the positive test and not with the first visit." }
}
});

/* ================================================================ nursing */
put({
"nur-neuro-q1h": {
  value: "core", rphase: 1, when: "Day 0 · 05:35", ev: ["deficit_not_fading"],
  result: { action: "Every hour: wakefulness, orientation, pupils, left arm, left hip, left ankle. The nurse calls for a fall of 2 points, a new pupil, any sign on the right, a seizure or a climbing headache", effect: "05:35: GCS 15, pupils 4 and 4 mm, left arm 4, left hip 3. The ankle is still 3 of 5, more than two hours after the convulsion." },
  interp: { here: "A brain hemorrhage can grow in the first days, and the 15-point scale is how you notice. Write down hip and ankle: the usual list asks for a grip, and her grip is the good part." }
},
"nur-neuro-q4h": { value: "timing", rphase: 5, early: "Not yet. For now somebody looks at her every hour.", when: "Day 3 · 14:00", result: { action: "Every 4 hours, from the move to the neurology floor", effect: "GCS 15 at every check." }, interp: { here: "Right from Day 3. On the first day four hours are long enough to lose her: on Day 1 she went from 15 to 13 in two and a half." } },
"nur-tele": { value: "reasonable", rphase: 3, when: "Day 0 · 07:20", result: { action: "Heart monitor from the arrival in the ICU", effect: "Sinus rhythm, 72 to 98 a minute. No pauses, no fibrillation." }, interp: { here: "Magnesium slows conduction, and a hemorrhage can disturb the rhythm. One quiet day answers the question." } },
"nur-spo2": { value: "reasonable", when: "Day 0 · 05:20", result: { action: "Finger clip, alarm at 92%", effect: "98% on room air. 14 breaths a minute, counted." }, interp: { here: "Useful while magnesium runs, and only together with a count: too much magnesium slows the breathing before the oxygen falls." } },
"nur-hob30": {
  value: "core", when: "Day 0 · 05:20", ev: ["e_worse_flat"],
  result: { action: "Head of the bed at 30 degrees or higher, head straight, nothing tight around the neck. A sign above the bed. Flat only for scans", effect: "Flat on the scanner table she had 8 out of 10. With the head up it is 5." },
  interp: { here: "The cheapest treatment in this chart. Upright, blood runs out of the head more easily. She found that out by herself and has slept in an armchair for four nights. Put the sign up: the next person who changes the sheets does not know it." }
},
"nur-flat": {
  value: "harm", when: "Day 0 · 05:20", ev: ["e_worse_flat"],
  alert: { level: "stop", text: "Night nurse: I tried that at ten past midnight. She went from 5 to 8 and asked to come up again. It is in my charting: “flat is worse”." },
  result: { action: "Bed flat for ten minutes, until she sat up by herself", effect: "Headache from 5 to 8, fullness behind both eyes, and the whoosh in her ears louder. Two minutes after sitting up it is 5 again." },
  interp: { here: "Flat helps when spinal fluid leaks out: the pressure is low, and lying down evens it. She gets worse flat, so her pressure is high. The advice by phone on Day −5 to lie flat came from the first headache." }
},
"nur-npo": { value: "low", when: "Day 0 · 05:35", result: { action: "Nothing by mouth until the water test", effect: "Five minutes. She drinks 90 mL without a cough and asks for more." }, interp: { here: "Do the test and lift the ban. She is dry already. A line saying “nothing by mouth” that nobody takes down costs her a day of fluid." } },
"nur-diet-reg": { value: "reasonable", when: "Day 0 · 05:40", result: { action: "Normal food, a full jug of water within reach of the right hand", effect: "Two glasses of water at once, then half a sandwich." }, interp: { here: "She makes milk and arrived dry. Let her drink." } },
"nur-diet-dys": { value: "low", result: { text: "Not needed. She passed the water test at 05:35." }, interp: { here: "Thickened water is drunk less. She needs more of it." } },
"nur-seizure": {
  value: "core", when: "Day 0 · 05:20", ev: ["no_ongoing_seizure"],
  result: { action: "Suction and oxygen at the bed, rails padded. Written above the bed: if a convulsion lasts 5 minutes, lorazepam 4 mg IV, then call neurology. Nothing in the mouth", effect: "No jerking so far." },
  interp: { here: "A brain that has bled once and convulsed once can do it again within hours. The plan has a drug, a dose and a time, so nobody has to think at that moment." }
},
"nur-fall": { value: "core", when: "Day 0 · 05:20", result: { action: "Bed low, alarm on, call bell in the right hand, two people for standing. The crib stands on her right side", effect: "No fall." }, interp: { here: "She does not notice how weak the leg is, she pays less attention to the left side, and there is a baby to get up for. That is how people fall." } },
"nur-aspiration": { value: "low", result: { text: "Order acknowledged. She sits up for meals anyway, because lying down hurts." }, interp: { here: "She swallows normally and is awake. Look again if she becomes sleepy." } },
"nur-bp-goal": {
  value: "core", rphase: 2, when: "Day 0 · 06:12", ev: ["t_bp_settles"],
  result: { action: "Every 15 minutes at first, then every hour. Call at 160 systolic or 110 diastolic. No drug below that. If one is needed, aim for 130 to 150, not for 120", effect: "03:30 148/92. 05:15 146/90. 06:12 138/84. Nobody has given a drug. Every later value is in Vitals." },
  interp: { here: "The pressure comes down by itself. A pressure high enough to cause a hemorrhage does not behave like that. A goal needs two ends: too low starves a brain under pressure." }
},
"nur-io": { value: "reasonable", rphase: 3, when: "Day 0 · 07:20", result: { action: "Everything in and out, every shift", effect: "Up by 1,075 mL at 07:00 on Day 0 and by 560 mL more in the 24 hours after that." }, interp: { here: "She came in dry and needs fluid, without free water that would lower her sodium. The table shows both. Milk counts as output." } },
"nur-foley": { value: "low", when: "Day 0 · 05:30", result: { action: "In since 03:45, for the hourly urine under magnesium", effect: "45 mL an hour, dark." }, interp: { here: "She has a reason for it as long as magnesium runs. When the drip stops, so does the reason." } },
"nur-cath": { value: "low", result: { text: "Not needed. The bladder empties: 12 mL around the catheter." }, interp: { here: "For a bladder that does not empty after an epidural or with a damaged cord. Hers does." } },
"nur-scd": { value: "reasonable", when: "Day 0 · 05:40", result: { action: "Air sleeves on both calves", effect: "Calves soft, 36 cm." }, interp: { here: "Safe with any hemorrhage and from the first minute. They cover the hours between the stopped injection and the next decision. After that they mostly get in the way of standing up." } },
"nur-mobility": { value: "timing", rphase: 4, early: "Not yet. The left leg does not hold her, and the scan has to hold still first.", when: "Day 2 · 10:30", result: { action: "Out to the chair with two people, 10 minutes", effect: "Stands with two people, the left foot drags." }, interp: { here: "From Day 2, with a stable scan. On Day 0 she would have stood on a leg that does not hold her, with the pressure in her head at its peak." } },
"nur-bedrest": { value: "low", rphase: 3, early: "She is in bed. The unit writes its own rule when she arrives, at 07:20.", when: "Day 0 · 07:20", result: { action: "In bed with the head up until a scan shows that the hemorrhage holds still", effect: "Turns by herself. Feeds the baby sitting up." }, interp: { here: "Hours to two days, not a week. Every day more costs muscle." } },
"nur-sitter": { value: "low", result: { text: "Not needed as an order. Marco has not left the room since last evening, and for each feed somebody sits beside her." }, interp: { here: "She is safe, clear and tired. What needs a second pair of hands is the baby on a weak arm." } },
"nur-sah": { value: "low", result: { text: "Not needed. There is no blood around the brain." }, interp: { here: "For an aneurysm that may burst again. Quiet and no straining are still kind to her." } },
"nur-code": { value: "reasonable", rphase: 2, when: "Day 0 · 06:18", result: { action: "Asked during the talk at 06:18, with Marco in the room", effect: "Full code. Health care proxy: Marco. “Everything, please. And wake him up, he sleeps through alarms.”" }, interp: { here: "Ask while she can answer. The danger in her case is the opposite one: a young person is given up too early because a scan looks bad." } },
"nur-iv": { value: "low", when: "Day 0 · 05:30", result: { action: "She has two: right forearm since 19:00, right elbow since 03:45", effect: "Magnesium in one, the other free for contrast." }, interp: { here: "Enough. Both sit on the right, the arm she can feel and use, and contrast goes into the elbow." } },
"nur-glucose": { value: "low", rphase: 3, early: "It starts on the unit, at noon.", when: "Day 0 · 12:00", result: { action: "Every 6 hours for a day", effect: "96 to 112 mg/dL." }, interp: { here: "No diabetes, no steroid, eats normally. Four finger pricks for nothing." } },
"nur-temp": { value: "low", rphase: 3, early: "It starts on the unit, at 08:00.", when: "Day 0 · 08:00", ev: ["h_no_fever"], result: { action: "Every 4 hours", effect: "36.7 to 37.2 °C on every reading." }, interp: { here: "It costs nothing. A fever would bring back the epidural sites, the uterus, the breasts and meningitis." } },
"nur-delirium": { value: "reasonable", rphase: 3, when: "Day 0 · 21:00", result: { action: "Lights off at 21:00, ear plugs, checks and feeds at the same time of the night", effect: "She sleeps between the checks, for the first time in days in a bed and not in an armchair." }, interp: { here: "Hourly checks and a newborn leave no night. Put them on the same clock." } },
"nur-patch": { value: "reasonable", rphase: 3, when: "Day 0 · 16:00", result: { action: "Frosted tape on one lens of plain glasses. The tape changes sides every few hours", effect: "One television. She keeps both eyes open for the baby, who is within arm’s reach." }, interp: { here: "She sees double only at a distance. The tape comes off when both eyes turn out fully again." } },
"nur-splint": { value: "reasonable", rphase: 4, early: "Not yet. She needs it when she stands up.", when: "Day 2 · 16:00", result: { action: "Light ankle splint for the left foot, worn for standing and walking", effect: "The toe clears the floor." }, interp: { here: "The ankle is often the last joint to come back. Until then a splint keeps the toe off the bath mat." } },
"nur-turn": { value: "low", result: { text: "Not needed. She turns by herself and feels both sides." }, interp: { here: "For people who cannot move or do not feel." } },
"nur-fluidres": {
  value: "harm", rphase: 4, early: "She arrived dry. Nobody takes water away from her today.", when: "Day 1 · 19:10",
  alert: { level: "caution", text: "ICU pharmacist: less water for someone who arrived with a dry tongue and dark urine? Saline, please." },
  result: { action: "Fluids limited to 1 liter a day", effect: "Sodium 136 the next morning. Dry lips, dark urine, 25 mL an hour, half the milk. The restriction was lifted at 10:00." },
  interp: { here: "Her sodium fell because she lost salt and drank water. She needs saline. Thicker blood is the last thing to add to a clot." }
},
"nur-restraint": { value: "harm", result: { given: false, text: "Not done. She is calm and pulls at nothing." }, alert: { level: "caution", text: "Charge nurse: tie the hands of a drowsy mother who wants to feed her baby? What for?" }, interp: { here: "Drowsy is not dangerous." } },
"nur-psychhold": { value: "harm", result: { given: false, text: "Not done. The psychiatrist on call asked one question by phone: has anyone looked at her eyes?" }, alert: { level: "stop", text: "Psychiatrist on call: she hears no voices, she is worried about her baby, and one leg is weak. That is not one of ours." }, interp: { here: "No voices, no false beliefs, no wish to harm herself or him. Tired after a birth is not a mental illness, and a weak leg is never one." } },
"nur-stockings": { value: "low", result: { text: "Order acknowledged. Not worn: she has no fall in blood pressure on standing." }, interp: { here: "Her sight goes gray on standing, which sounds like low pressure. It is not: 146/90." } },
"nur-driving": {
  value: "core", rphase: 5, early: "That comes on the day she goes home. She is not driving anywhere tonight.", when: "Day 9 · 10:00",
  result: { action: "Told Sofia and Marco: no driving until neurology clears it, no baths alone, no ladder, somebody near when she bathes Luca. Written copy given", effect: "“I start at four in the morning. There is no bus.” Marco drives her." },
  interp: { here: "One seizure with a scar behind it. The rule depends on the state. The bath, the stairs with the baby and a 230-degree oven matter as much as the car." }
},
"nur-discharge": {
  value: "core", rphase: 5, early: "That comes on the day she goes home.", when: "Day 9 · 10:30",
  result: { action: "Taught with the teach-back method: how warfarin works, which painkiller is allowed, what a dangerous headache feels like, whom to call at night", effect: "She says it back: “One that builds up over days and hates the pillow. Then I do not call the epidural people, I come in.”" },
  interp: { here: "She lost five days because “my headache is back” was heard as the old one. Give her the words that nobody can mishear: worse lying down, sight going gray, a new weakness, a seizure." }
},
"nur-alertcard": {
  value: "reasonable", rphase: 5, early: "That comes on the day she goes home.", when: "Day 9 · 10:45",
  result: { action: "Card in her wallet and a warning in the chart: takes warfarin (target INR 2.0 to 3.0), one brain hemorrhage, no estrogen, no ibuprofen", effect: "The old plan to restart the pill no longer appears on any list." },
  interp: { here: "The next doctor meets her at night, and she may not be able to talk. The card also says what the low protein S was: the birth." }
},
"nur-bf": {
  value: "core", rphase: 3, when: "Day 0 · 10:00",
  result: { action: "Baby on her right side, a pillow under the weak arm, somebody beside her for every feed. A pump for the times she sleeps", effect: "Two feeds on Day 0, and 180 mL of expressed milk. Nothing thrown away, neither after contrast nor after any drug." },
  interp: { read: "Hands, pillows and a pump, so that a sick mother can go on nursing.", means: "Stopping for a few days often means stopping for good. Few drugs in a neurology ward are a reason to stop.", here: "“It is the one thing that is going well.” It also decides which tablet follows the injections. Ask before you write a drug, not after." }
}
});

/* ================================================================ consults: the ones who decide with you */
const by = (who, more, text) => Object.assign({ by: who, text }, more);
put({
"c-ob": {
  value: "core", when: "Day 0 · 05:35", ev: ["e_no_clonus", "e_no_edema"],
  result: by("attending", {}, "Thank you for looking at the foot. I had not heard that it began there, and I have asked the night nurse to say it again to my team.\n\nI cannot let go of eclampsia yet. A first seizure within six weeks of a birth is eclampsia until something explains it better. Normal blood tests do not end that: about three in four women with preeclampsia after a birth have them[@Hauspurg2022]. What I cannot explain with it is two swollen discs and one weak leg.\n\n- Magnesium runs until a scan gives us another reason. Then we stop it together, not one of us alone.\n- Call me for 160 systolic, 110 diastolic, or a second convulsion. In the British survey 26% of women with eclampsia had more than one[@Knight2007].\n- No ergot, no methylergonovine, nothing to dry up the milk.\n- The uterus is small and firm, the lochia scant. There is no bleeding on our side that should stop you from anything.\n- The baby stays with her.\n\nI am on the unit until eight. I will come to the scanner with you."),
  interp: { here: "They asked for you, and they still own the airway, the magnesium and the baby. Agree on who stops what. The words “I cannot explain the discs” come from the service whose diagnosis is in doubt, and that is worth more than your own doubt." }
},
"c-anes": {
  name: "Consult to obstetric anesthesiology", value: "core", when: "Day 0 · 05:40", ev: ["two_headaches", "h_hx_lying"],
  result: by("attending", {}, "I did her patch on Day −8 and was going to do another at ten. I have just asked her what nobody asked on the phone on Day −5: is it better or worse when you lie down? Worse.\n\nThat is not our headache. When spinal fluid leaks, the head hurts upright and lets go when she lies down. Hers did exactly that until the patch, and has done the opposite since Day −6.\n\n- The patch at ten is cancelled. I do not want a needle near that spine tonight.\n- The two epidural sites are dry and not tender.\n- A patch placed more than 48 hours after the puncture seldom fails: in one audit a severe headache came back in 11%, against 59% after an earlier patch[@Banks2001]. Hers went in on the fifth day. A relapse was less likely than the phone note assumed.\n- If anyone still wants a needle in her back: 12 hours after the 40 mg of enoxaparin, 24 hours after a treatment dose" + NEEDLE + ".\n- If she needs sedation for a scan or a tube, call me. Head up, no coughing, no high pressures.\n\nI will change the question on our phone form. It asked “changes with position?” and the answer was yes. It has to ask in which direction."),
  interp: {
    pre: { read: "Epidurals, blood patches, airway and sedation.", means: "The service that caused the first headache, treated it, and knows best what it feels like." },
    read: "Epidurals, blood patches, airway and sedation.",
    means: "Of 4,808 women with a headache after a dural puncture 1 in 320 came back with a clot in the brain’s veins or a bleed under the dura, against 1 in 6,250 without such a headache (adjusted odds ratio 19.0, 95% CI 11.2 to 32.1)[@Guglielminotti2019]. So the first headache was the epidural, and it also made the second one more likely.",
    here: "They know the first headache better than anyone, so they can say that this is another one. Speak to them before you cancel their procedure, and they become your best witness."
  }
},
"c-nsgy": {
  value: "core", when: "Day 0 · 05:35",
  result: by("attending, by phone", {}, "I have the CT of 04:10 open. 24 mL, high up on the right beside the midline, 3 mm of shift, the cisterns around the brainstem are open, and you tell me that she talks. Nobody operates on that tonight.\n\nYou were asked “neurosurgery or neurology”. Both. And I have a question back: why does a healthy woman of 31 bleed in that place? Show me the vessels before you show me a knife.\n\n- No pressure probe, no drain. She can be examined, and the ventricles are small. No steroid.\n- One preventive dose of enoxaparin eight hours ago is no reason to reverse anything.\n- CT at once for a fall of 2 points, a new pupil, vomiting with drowsiness, or any weakness on the right.\n- Call me to the bedside for GCS 12 or lower, a shift above 5 mm, or cisterns that close. Then I take off a wide piece of bone the same hour.\n- Whatever you want to give her for her blood, in either direction, tell me the drug and the time first. A drip I can turn off. An injection I cannot.\n\nMy resident sees her at 07:10."),
  interp: {
    pre: { read: "Pressure, bleeding and masses in the head.", means: "Give the examination before the scan: pupils, commands, which side is weak, and which blood thinner was given when." },
    means: "Surgery here means taking off bone when the brain herniates, and it can save a life. Of 118 patients operated on for this illness, more than half of them in coma, 33.9% had died after 12 months and 35.6% were independent[@Aaron2024].",
    here: "Give the examination before the scan. Then ask two things and write down the answers: what would make you operate, and do you expect to in the next 24 hours? The night nurse needs the first, the pharmacy the second."
  }
},
"c-nicu": {
  value: "core", when: "Day 0 · 05:40",
  result: by("attending", {}, "Yes. Bed 4 is free from 07:15. She is awake, has a normal airway, and has a fresh hemorrhage with a high pressure in her head: she can look well at noon and be in coma at midnight. That is what we are for.\n\n- A nurse and a monitor with her on every trip, also to the scanner. Head up.\n- Checks every hour: wakefulness, pupils, left arm, left hip, left ankle.\n- No sedatives and no opioids unless I am called. Her brain is the monitor.\n- 0.9% saline 75 mL an hour. She is dry. Sodium twice a day.\n- No arterial line. A cuff will do at 146/90.\n- If she drops 2 points: head up, glucose, CT, and all of us at the bedside. Nobody changes the plan alone in the night.\n\nThe baby can stay with her. I have asked for a second bed in the room for her partner."),
  interp: { here: "She scores 15 and goes to intensive care anyway. A fresh hemorrhage can grow in the first days, and her wakefulness is the first thing that shows it. A ward looks every four hours." }
},
"c-nrad": {
  value: "core", rphase: 2, when: "Day 0 · 06:10", abn: true, ev: ["t_ct_dense_sinus", "t_ct_hu", "t_ct_two_territories"],
  result: by("attending", scan("ct"), "SECOND READ of the CT of 04:10, knowing that the left leg is weaker than the arm and that both discs are swollen. Told to neurology by phone at 06:12.\n\nADDENDUM: The hemorrhage is measured correctly (4.5 × 3.5 × 3.0 cm, 24 mL). Three findings were not reported.\n\n- The back of the superior sagittal sinus is bright and full: 72 HU. On the lowest slices it looks like a white triangle under the skull. The right transverse sinus measures 68 HU. The left one, for comparison, 46 HU.\n- One vein on the surface of the right parietal lobe, next to the hemorrhage, is bright over 3 cm.\n- The hemorrhage with its edema (5.8 × 5.0 × 4.4 cm) lies across the border between the anterior and the middle cerebral artery. A blocked artery stays within its own field.\n\nHer hematocrit is 30%. That makes 2.4 HU for each point of hematocrit in the bright sinus. Thin blood should look darker, not brighter.\n\nIMPRESSION: Fresh clot in the superior sagittal and right transverse sinuses, visible in retrospect on the first CT and confirmed by the study with contrast at 05:50. The sentence “most likely hypertensive” is withdrawn."),
  interp: {
    pre: { read: "A specialist looks at the same scan again, knowing what the examination showed.", means: "A question directs the eye. “Swollen discs, left leg: look along the midline” finds more than “seizure, high pressure”." },
    read: "A specialist looks at the same scan again, knowing what the examination showed.",
    means: "Without contrast, a bright clot was seen in 64.6% of patients with sinus thrombosis; when it was seen it was nearly always right (specificity 97.2%)[@Linn2009]. Measuring helps: more than 1.64 HU per point of hematocrit had a sensitivity of 90% and a specificity of 100%[@Canakci2021]. In a pooled analysis more than 63 HU had 80.6% and 96.7%[@Ramponi2026].",
    here: "The first reader was asked about a seizure and a high pressure and answered that question. The second had the examination. Same pictures, two hours apart. Call the reading room with the findings, not only with the order."
  }
},
"c-stroke": {
  value: "reasonable", when: "Day 0 · 05:30", ev: ["e_leg_gt_arm", "t_ct_two_territories"],
  result: by("attending, by phone", {}, "I have the CT open. No thrombolysis, that is clear, and I do not think there is an artery to open either.\n\nA leg that is worse than the arm, with the face spared, could be the anterior cerebral artery. But that is 4.5 cm of blood in two arterial fields within an hour of a seizure, in a woman with headaches for a week. A stroke from a blocked artery starts in a second and does not swell like this in an hour.\n\n- Give contrast once and time it twice: first the arteries of the neck and head, then the way back.\n- No aspirin, no clopidogrel.\n- Her pressure is not our problem at 146/90.\n- If the arteries are normal, you do not need me. If they are not, I come down.\n\nNIHSS 6, but do not trust the number. That scale was made for the middle cerebral artery and gives a leg very little."),
  interp: { here: "A short call that saves a detour: no stroke code, one scan that shows everything the contrast passes through." }
},
"c-nir": {
  value: "reasonable", rphase: 2, when: "Day 0 · 06:20",
  result: by("attending, by phone", {}, "Seen. The back two thirds of the superior sagittal sinus, the right transverse and the upper sigmoid sinus are full of clot. The deep veins are open, and she is awake.\n\nI can open this with a catheter. It takes two hours, flat on her back, through a groin or a neck. First decide what you do about her blood tonight. That is your question, and mine depends on the answer.\n\n- Call me if she loses 2 points and the clot has grown, if it reaches the deep veins, or if your first treatment cannot be given.\n- The team needs 40 minutes to open the room. Tell me early if you are getting worried.\n\nPlease send me every new scan without being asked."),
  interp: {
    pre: { means: "Treatment from inside the vessels. Useful as a second step, if the first one fails." },
    means: "TO-ACT was stopped early for futility after 67 patients. Free of disability at 12 months: 67% with the catheter, 68% without (relative risk 0.99, 95% CI 0.71 to 1.38). Deaths: 12% and 3% (P = 0.20)[@Coutinho2020].",
    here: "Call them early and let them stand by. What you want tonight is their phone number and their list of reasons to come."
  }
},
"c-neuro": { value: "low", when: "Day 0 · 05:20", result: { text: "That is us. The page came at 04:50, we called back at 04:53, and we have been at her bedside since 05:15.\n\nIf you are unsure which part of neurology to call: a weak side and swollen discs in the middle of the night go to whoever is awake. We sort out the rest in the morning. General neurology." }, interp: { here: "You are the consultant. The question now is what you want to know." } }
});

/* ================================================================ consults: eyes, blood, seizures */
put({
"oph": {
  value: "core", rphase: 3, when: "Day 0 · 16:00", abn: true, ev: ["e_papilledema", "e_papilledema_g3", "e_fundus_hemorrhage", "no_htn_retinopathy", "e_cn6"],
  result: by("resident", {}, "Your findings are right. I have photographs now, so nobody has to believe us.\n\n- **Discs:** swollen all around in both eyes, Frisén grade 3. Two flame hemorrhages at the right margin, three at the left. Veins full, no pulsation.\n- **Retina:** arteries of normal width, no cotton-wool spots, maculas flat. This is not a blood pressure eye.\n- **Function:** 20/25 in each eye, color 14 of 14, no afferent defect, fields full to fingers. Eye pressure 14 and 15 mmHg.\n- **Movements:** both sixth nerves weak, the left more. Turned in by 8 prism diopters at distance and 2 near.\n\nI did not dilate, because your nurses need the pupils.\n\nWhat I worry about is slow. If the pressure stays up, the field shrinks from the edge, she does not notice, and acuity stays normal until late. So acuity and color at the bedside every day for three days, automated fields and nerve fiber scan on Day 3, then Day 9, week 6 and month 3. Any loss of two lines: call the same day.\n\nAcetazolamide only if acuity or fields fall. For the double vision: frosted tape on one lens of plain glasses, changing sides every few hours.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")),
  interp: { here: "You had the answer at 05:15 with a hand-held light. They add photographs, numbers and a plan that protects her sight. Ask when to be worried, and write their threshold into the orders." }
},
"c-nop": {
  value: "low", rphase: 5, when: "Week 6 · Day 42",
  result: by("attending, clinic", {}, "Six weeks out. Acuity 20/20 in each eye, color normal, eye movements full, no double vision since week 3.\n\nDiscs almost flat, Frisén 1 on both sides. Mean deviation −1.4 dB right and −1.9 dB left, from −3.2 and −4.1. Nerve fiber layer 121 and 127 µm, from 238 and 256. So the swelling is going, and no nerve fibers have died under it. The two numbers belong together: a layer that gets thin while the field gets worse is losing fibers.\n\nNo treatment. I see her once more at month 3. If the sinus on the right stays narrow, ask about headaches and gray-outs at every visit, because pressure can come back quietly."),
  interp: { here: "On Day 0 the ophthalmology resident had answered the question. Their place is the follow-up of a nerve that has been under pressure." }
},
"c-heme": {
  value: "reasonable", when: "Day 0 · 05:50",
  result: by("attending, by phone", {}, "Short, because you have a scanner to catch.\n\n- **Reverse?** No. One preventive dose eight hours ago leaves next to nothing in the blood. Her clotting tests are normal.\n- **A clotting panel tonight?** No. A birth shifts protein S, a fresh clot shifts all three proteins, and heparin shifts antithrombin. You would print a wrong diagnosis into her chart.\n- **Before any blood thinner,** if it comes to that: draw anticardiolipin and anti-β2-glycoprotein I. They could change the length of a treatment. A gene test can be drawn at any time.\n- **Tell me her family story.** Somebody with a clot in a leg before 50 interests me more than any panel.\n\nI see her on the ward. Until then the telephone is enough.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")),
  interp: { here: "Two minutes, and two mistakes are off the list: the antidote and the panel. How long and which tablet are questions for the visit." }
},
"c-heme-2": {
  value: "reasonable", rphase: 4, minPhase: 4, when: "Day 2 · 10:00", ev: ["h_fam_vte"],
  result: by("attending", {}, "Two things first. Please take protein S off the problem list, and please do not send the panel again.\n\nProtein S falls in every pregnancy and stays low for weeks after it. In pregnancy and after a birth it worked at 38% of normal on average, against 97% in other women[@Comp1986]. Her free protein S is 38%. That is a birth, not a disease.\n\nI phoned the aunt. She was 40, the left leg, no flight, no operation, no pill, never tested. It makes a shared weak trait more likely. It does not change this month.\n\n- **Now:** enoxaparin 1 mg/kg twice daily goes on. No levels: 70 kg, normal kidneys. Platelets on Days 3, 5 and 7.\n- **Tonight:** warfarin 5 mg. Keep both for at least five days, and until the INR has been 2.0 or more on two days in a row.\n- **How long:** six months. The birth set this off, and the birth is over. One copy of factor V Leiden, if she has it, would not make it longer.\n- **Antiphospholipid antibodies:** the only blood test that could change the drug or the time. Whatever the first one says, repeat after 12 weeks.\n- **The letter in her bag:** it says something about the pill, and it does not know about any of this. Read it before she goes home, and send her to me before the next pregnancy.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")),
  interp: { here: "They are worth calling for how long, and for what to ignore. Someone will copy “protein S deficiency” from one letter to the next for forty years unless it is struck out today." }
},
"c-epilepsy": {
  value: "reasonable", rphase: 3, when: "Day 0 · 15:00", ev: ["h_sz_focal_foot", "t_eeg_no_seizure"],
  result: by("fellow, discussed with the attending", {}, "A seizure that begins in the left foot while she is awake, climbs to the arm and ends in a convulsion comes from the inner side of the right motor cortex. The scan has a reason in exactly that place. The EEG at 12:20 shows slowing there, no discharges and no seizure.\n\n- Levetiracetam 500 mg twice daily is right. No higher dose for a clean EEG.\n- No continuous EEG as long as she is awake and clears between checks. If she becomes sleepy without an explanation, call us and we put it on the same hour. About one in sixteen such patients has a seizure that does not stop by itself.\n- Buzzing in the foot for a minute on Day −2 and Day −1: those were seizures too.\n- Six months, then an EEG, then a slow end.\n- No driving. The rule depends on the state."),
  interp: {
    pre: { means: "Seizure type, choice of drug, and how long." },
    means: "In 1,281 patients with cerebral venous thrombosis 34% had a seizure around the diagnosis. A hemorrhage raised the odds 4.1 times (95% CI 3.0 to 5.5), and 6% had status epilepticus[@Lindgren2020]. Later epilepsy developed in 128 of 1,128 (11%) over about a year[@Lindgren2024].",
    here: "They put a name on the two spells of buzzing. The lesion had been irritating the cortex for a day and a half before anyone saw a convulsion."
  }
},
"c-headache": {
  value: "low", rphase: 3, when: "Day 1 · 11:00",
  result: by("attending", {}, "I read the diary on her phone before I read the chart. The two lines cross. Upright 7 and flat 1 on Day −9, then nothing, then upright 3 and flat 5 on Day −6. Nobody needs a headache doctor to see that these are two illnesses. Somebody has to put them on one page, and she had done it herself.\n\nNo migraine treatment. No triptan, no ergot, no nerve block. Acetaminophen and gravity.\n\nCall me in three months if a dull daily headache is left over. That happens, and by then I can help."),
  interp: { here: "Late and still useful: a graph that shows the whole story in ten seconds. You could have drawn it at 05:15." }
}
});

/* ================================================================ consults: other causes */
put({
"idc": {
  value: "low", when: "Day 0 · 05:40", ev: ["h_no_fever", "no_epidural_infection"],
  result: by("fellow, by phone", {}, "Seizure and headache twelve days after someone put a needle through the dura: I am glad you called. Bacterial meningitis is rare after that, and still about forty times as frequent as after an epidural without a leak[@Guglielminotti2019].\n\nA good deal speaks against it. She has 37.2, a supple neck, a week of headache without getting septic, a CRP of 6, clean and painless puncture sites, and no trouble in ears, teeth or sinuses. White cells of 12.4 after a convulsion do not count.\n\nI would not start antibiotics and I would not do a spinal tap before you know why the discs are swollen. If she spikes a fever or stiffens: vancomycin, ceftriaxone and ampicillin first, then call me.\n\nBlood cultures cost nothing. Send two."),
  interp: { here: "The right worry, and a good list of what would bring it back." }
},
"c-psych": {
  value: "low", when: "Day 0 · 05:38", ev: ["no_psychosis"],
  result: by("on call, by phone", {}, "Your request says exhausted, tearful on day three, sleeps three hours. So does every mother on this floor. I hear no voices, no fear for or of the baby, no wish to die, and she can tell you what day it is. That is not a postpartum psychosis.\n\nShe is drowsy, slow, and has one weak leg. That is your department. Has anyone looked at her eyes?\n\nPlease do ask her about her mood again in six weeks, and ask her partner too. He watched the seizure."),
  interp: { means: "Women with a headache after a dural puncture are treated for depression more often afterwards (adjusted odds ratio 1.9, 95% CI 1.4 to 2.6)[@Guglielminotti2019].", here: "A good psychiatrist sends her back to you within two minutes." }
},
"c-endo": {
  value: "low", rphase: 3, when: "Day 1 · 10:00", ev: ["t_pituitary_works"],
  result: by("fellow", {}, "The question is whether her pituitary bled. After a birth it is at its largest, and headache, vomiting and double vision would fit.\n\nIt did not. She makes milk, which needs the front lobe. Cortisol 26 µg/dL two hours after the seizure, TSH 1.9, sodium 138, no thirst at night. The MRI shows a large, even gland, as it should be, and nothing in the cavernous sinuses. Double vision from the pituitary would hit the third nerve first, not both sixths.\n\nNo hormones to replace. No follow-up."),
  interp: { here: "A mother who nurses has just had the best pituitary test there is." }
},
"c-cards": {
  value: "low", rphase: 3, when: "Day 1 · 12:00", ev: ["t_echo_normal", "no_heart_failure_signs"],
  result: by("fellow", {}, "Asked for a heart weakened by the pregnancy as a source of clots. The echocardiogram this morning: ejection fraction 62%, no thrombus, normal valves. NT-proBNP 88, troponin normal, ECG normal, lungs clear.\n\nNo heart disease. A clot in a brain vein also does not come from the heart: the blood would have to flow backwards. We are happy to see her again. She does not need us."),
  interp: { here: "Think about it once, look at the neck veins and the ECG, and move on. The echocardiogram was already more than her case needed." }
},
"rheum": {
  value: "low", rphase: 3, when: "Day 1 · 15:00", ev: ["no_autoimmune_hx"],
  result: by("fellow", {}, "Two diseases of ours can close brain veins. They are antiphospholipid syndrome and Behçet disease.\n\nBehçet: no mouth or genital ulcers, no red eye, no skin that reacts to a needle. Lupus: no rash, joints, white fingers, no protein in the urine, platelets high rather than low. No lost pregnancy.\n\nAntibodies against cardiolipin and β2-glycoprotein I were drawn before the heparin. Good. Lupus anticoagulant is not worth sending while she is on it. Repeat the first two after twelve weeks. Please do not order ANA “for completeness”: in a healthy young woman it is weakly positive too often, and then you have to see us again for nothing."),
  interp: { here: "Three questions at the bedside had answered most of this. The one blood test that counts was already on its way." }
},
"c-tox": {
  value: "low", when: "Day 0 · 05:38", ev: ["no_vasoactive_drugs"],
  result: by("poison control, by phone", {}, "What did she get at the birth, and what is in the house? Oxytocin and misoprostol: neither causes a seizure twelve days later. No ergot. No decongestant, no triptan, no bromocriptine. Four coffees a day are not enough. Ibuprofen and acetaminophen within the limits.\n\nFennel and fenugreek tea is harmless for the brain. Tell the pharmacist about it all the same, because herbs change other drugs.\n\nMagnesium 5.2 mg/dL is where you want it. Weakness from magnesium is on both sides and takes the reflexes first. She has reflexes, and only the left side is weak."),
  interp: { here: "The useful part is the list of drugs that a new mother may have been given without knowing that they squeeze arteries." }
},
"c-neuromusc": {
  value: "low", rphase: 3, when: "Day 0 · 14:00", ev: ["e_reflex_babinski", "no_sensory_level"],
  result: by("attending", {}, "“Left foot drop after a birth with an epidural.” That is a fair referral, and I see it a few times a year: in 6,048 women asked after a birth 56 had a new nerve injury in a leg[@Wong2003].\n\nShe is not one of them. A nerve at the knee or a root would leave the hip strong and the reflexes dull. Her hip is as weak as her ankle, the reflexes are brisk, the big toe goes up, and the arm is weak as well. The slipper fell off eleven days after the birth, not on the first morning.\n\nNo nerve study. I tapped her knees and walked out."),
  interp: { here: "A good example of a real complication that sits in the same place as hers. Hip, reflexes and toe tell them apart in one minute." }
},
"c-ent": { value: "low", rphase: 3, when: "Day 0 · 15:30", ev: ["no_head_infection"], result: by("resident", {}, "Asked because the clot reaches the right sigmoid sinus, which runs behind the ear. An infected mastoid is the old reason for that.\n\nEardrums normal, mastoid not tender, hearing equal. On CT the mastoid cells and the sinuses are full of air. No infection, no operation, no antibiotics.\n\nThe whooshing should go when the vein opens. If it is still there after three months, or if somebody can hear it with a stethoscope, call us and call the angiographer."), interp: { here: "Rare now, and quick to exclude: look at the ears, look at the mastoids on the scan you already have." } },
"c-vasc": { value: "low", rphase: 3, when: "Day 1 · 15:00", ev: ["t_legs_clear"], result: by("resident", {}, "The leg ultrasound of two o’clock shows all veins open and compressible. Nothing for us. No filter: she can have a blood thinner, and she has no clot in the leg.\n\nThe brain’s veins are not a vessel we operate on."), interp: { here: "They look after veins, but not these." } },
"c-ir": { value: "low", rphase: 3, when: "Day 1 · 15:15", result: by("attending, by phone", {}, "If this is about a filter in the vena cava: no. If it is about the veins in the head: that is my colleague upstairs in neurointerventional surgery, and I know that you have already spoken."), interp: { here: "Same word on the door, other end of the body." } },
"c-apheresis": { value: "low", when: "Day 0 · 06:00", rphase: 2, ev: ["t_smear_clean", "no_petechiae"], result: by("physician of the blood bank", {}, "Plasma exchange for thrombotic thrombocytopenic purpura after a birth: always call, at any hour, and thank you for not waiting. But this is not it. Platelets 412, no fragments on the smear that I have in front of me, LDH 214, haptoglobin 168, creatinine 0.6.\n\nShe needs no platelets either. If somebody orders them, I will call back."), interp: { here: "One look at the platelet count and the smear ends it. If the platelets had been 14, this would have been the first call of the night." } },
"c-onc": { value: "low", rphase: 3, when: "Day 1 · 16:30", ev: ["t_hcg_low", "no_pmh"], result: by("fellow", {}, "You ask about a hidden cancer. She is 31, had a normal pregnancy with blood tests in every trimester, has lost only the weight of the baby, and has an obvious reason: she gave birth two weeks ago.\n\nThe one tumor that belongs to a birth and bleeds in the brain is choriocarcinoma. Its hCG is high and climbs from week to week. Hers is 21 and falling.\n\nNo whole-body scan. Age-appropriate screening, which at 31 is a cervical smear."), interp: { here: "A clot without a reason makes people look for cancer. She has a reason, and it is asleep in the crib." } },
"c-neuroonc": { value: "low", rphase: 3, when: "Day 0 · 17:00", ev: ["t_mri_no_mass"], result: by("attending", {}, "I looked at the MRI for a tumor that bled. No enhancing nodule, no second lesion, and a closed vein right above it that explains the hemorrhage.\n\nFresh blood can hide a small tumor. The MRI that you plan for month 3 answers that. If there is only a small scar, I do not need to know about it."), interp: { here: "The right plan for a hemorrhage that has a good explanation: look again when the blood has gone." } },
"c-neuroimm": { value: "low", rphase: 3, when: "Day 0 · 17:30", result: by("attending", {}, "Multiple sclerosis often flares after a birth, so I see the thought. It does not bleed, it does not swell both discs, and it does not wake people at four in the morning. No steroids from us, please."), interp: { here: "A disease of her age, and nothing in her story fits it." } },
"c-micu": { value: "low", when: "Day 0 · 05:38", result: by("attending, by phone", {}, "I can take her. I would rather not: with a hemorrhage and a changing examination she belongs where the nurses check pupils every hour and a neurosurgeon is on the corridor. Ask the neuro ICU first. If they have no bed, I have one, and I will not argue."), interp: { here: "The honest answer. In a small hospital this call would be about the transfer." } },
"c-rrt": { value: "reasonable", when: "Day 0 · 03:24", result: by("rapid response nurse", {}, "Called at 03:24, there at 03:27. Airway clear, on her side, oxygen by mask, glucose 118. GCS 9 at 03:30, 12 at 03:50, 13 at 04:05. Handed over to obstetrics.\n\nCall again, without asking anyone, for a second convulsion, a GCS down by 2, fewer than 10 breaths a minute, or a systolic pressure of 160. You are standing next to her now, so you do not need us at the moment."), interp: { here: "Their record holds the times that nobody else wrote down, and one line that nobody read: “It started in her left foot.”" } }
});

/* ================================================================ consults: drugs, milk, the baby */
put({
"c-pharm": {
  value: "reasonable", rphase: 3, when: "Day 0 · 09:30",
  result: by("ICU pharmacist", {}, "I went through everything she swallows, including the tea.\n\n- **Enoxaparin 70 mg every 12 hours:** right for 70 kg and creatinine 0.6. No level. The preventive order that L&D stopped at 04:25 sat on the transfer list as “resume at 21:00”. I have deleted it, so nobody gives both.\n- **Ibuprofen:** stopped, and marked “do not restart”. It was on her home list and would have come back at discharge.\n- **Levetiracetam:** 500 mg twice daily, no interaction with anything here. About 14% of the dose per kilogram reaches the baby. In 20 nursing mothers three babies were sleepy[@Dinavitser2022]. Watch him, do not stop feeding.\n- **The tablet that follows the injections:** call me before you choose it. Luca drinks what she takes. Until then no phenytoin and no carbamazepine; they speed up the breakdown of half the pharmacy.\n- **Fennel and fenugreek tea:** nobody knows what it does together with a blood thinner. Stop it.\n- **Iron:** apart from other tablets, every other day, with something for the bowel.".replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")),
  interp: { here: "They found a second enoxaparin order and a tea. That is a normal morning for a pharmacist, and either could have hurt her." }
},
"c-lact": {
  value: "reasonable", rphase: 3, when: "Day 0 · 10:20", ev: ["e_extinction"],
  result: by("lactation consultant", {}, "She nursed at ten. Good milk, good latch, a calm boy.\n\nSomething for you. When he lies on her left arm his head slides off the elbow, and she does not notice until he cries. On the right she corrects him at once. She says the arm is not that weak. I think she does not feel that he is moving. I have put him on the right side with a pillow, and somebody sits next to her at every feed.\n\n- Nothing has to be poured away. Less than 0.04% of a gadolinium dose reached the milk in one study[@KubikHuch2000], and iodine contrast needs no pause either[@Webb2005].\n- Enoxaparin is too large a molecule to reach the milk in amounts that matter, and he would not absorb it[@LactMedEnoxaparin].\n- If she is too sleepy, pump within three hours. The supply goes faster than it comes.\n- For the tablet that follows: choose one that lets her go on."),
  interp: { here: "This is the finding of the day, made without a hammer: she loses the left side when something else asks for her attention. The examiner calls it extinction. The lactation consultant saw what it means." }
},
"c-peds": {
  value: "reasonable", rphase: 3, when: "Day 1 · 11:00",
  result: by("attending", {}, "Luca, 13 days, 3,660 g today; he was 3,480 at birth. Pink, loud, sucks well, passes urine eight times a day. He had his vitamin K at birth, which matters now that his mother takes blood thinners.\n\n- Go on nursing. Levetiracetam and enoxaparin are fine. Ask me about every new tablet.\n- Watch for one thing: a baby who has to be woken for feeds. Then weigh him and call us. We measure a level only if he is sleepy.\n- We weigh him every day while he is here.\n- No oxycodone or codeine for his mother if you can avoid it.\n- He does not need any clotting test. Not now, not at school."),
  interp: { here: "The baby is part of the treatment plan and not a visitor. One sentence from the pediatrician stops the well-meant advice to wean." }
}
});

/* ================================================================ consults: getting home */
put({
"c-pt": {
  value: "core", rphase: 4, when: "Day 2 · 10:30",
  result: by("physical therapist", {}, "First time up. Sits at the edge of the bed alone, leans to the left when she is distracted. Stands with two people for 40 seconds. The left foot points down and drags. Headache from 4 to 5 while standing, no gray-out.\n\n- Out to the chair twice a day, ten minutes, more each day.\n- Light ankle splint for the left foot. I have ordered it.\n- No stairs before Day 6. She lives on the fourth floor without an elevator, and she will tell you that she can.\n- The goal she set: down the stairs with the baby on her left arm.\n\nI see her every day."),
  interp: { here: "Not on Day 0, and not later than Day 2. Write down the goal she names. It decides when she can go home." }
},
"c-ot": {
  value: "reasonable", rphase: 4, when: "Day 2 · 14:00", ev: ["e_extinction", "e_cortical_sensory"],
  result: by("occupational therapist", {}, "I had her change a diaper on a doll and then weigh 250 g of flour by hand.\n\nThe diaper went well until Marco started to talk to her. Then the left hand stopped, and she did not notice. Strength is nearly there. Attention to the left side is not.\n\nWith her eyes shut she cannot tell a spoon from a pen in the left hand.\n\n- Baby: change him on a mat on the bed, everything within reach of the right hand, nobody talks to her during it.\n- Kitchen: no knives, no hot trays until I have tested her again.\n- Practice: left hand first, eyes on the hand, ten minutes, five times a day. Dough is allowed. She laughed."),
  interp: { here: "A bedside test finds extinction. A diaper shows when it matters." }
},
"c-slp": { value: "low", rphase: 3, when: "Day 1 · 10:30", ev: ["e_language_normal"], result: by("speech therapist", {}, "Swallows everything from water to toast. Speech clear, words come slowly and are the right ones. No aphasia, no swallowing problem. Reading a recipe aloud: perfect, with comments on the recipe.\n\nNothing to treat. If she cannot follow two conversations at once when she goes back to work, that is attention, and I can help then."), interp: { here: "She had passed the water test and her language was normal at 05:15." } },
"c-pmr": { value: "reasonable", rphase: 5, when: "Day 6 · 14:00", result: by("attending", {}, "She walks 60 m with a frame, hip 4, ankle 4−. She is getting better by the day, sleeps next to a newborn, and has two adults at home. She does not need a rehabilitation hospital. It would take her away from the baby for two weeks and give her three hours of therapy that she can have at home.\n\nHome therapy three times a week, then outpatient. Splint until the toe clears the floor when she is tired. I will see her at week 6. If the stairs do not work on Day 8, call me and we talk again."), interp: { here: "They ask where she can do the most, which is a better question than whether she qualifies." } },
"c-nutrition": { value: "low", rphase: 5, when: "Day 4 · 12:00", result: by("dietitian", {}, "For two weeks she has lived on coffee and toast. Nursing needs about half a liter more to drink a day than usual. She has a list of small things she can eat with one hand.\n\nWarfarin does not forbid spinach. Eat the same amount of green vegetables each week, and tell the clinic before a diet. Red meat, beans and vitamin C for the iron. She has corrected my recipe for lentils."), interp: { here: "She came in dry and with empty iron stores. A dietitian does not fix a vein, and still deals with two of the reasons why it closed." } },
"c-sw": { value: "reasonable", rphase: 3, when: "Day 1 · 14:00", result: by("social worker", {}, "Marco has not slept since the evening before last. He has gone to lie down now. Rosa, her mother, came yesterday and can stay for six weeks.\n\nHis worry is his job, because he is paid by the hour. Her worry is that everyone decides about the baby without her. Safe at home, asked alone.\n\n- Letter for his employer and family leave forms: done.\n- Her sick pay: started. She needs a letter from you before she goes home.\n- Who takes the baby at night in the first weeks: Marco until two, Rosa from two. Three hours of sleep in one piece for Sofia is on the discharge list as if it were a drug."), interp: { here: "A plan for the nights keeps a mother asleep and nursing, and lowers the chance that she stops taking her tablets." } },
"c-cm": { value: "reasonable", rphase: 5, when: "Day 7 · 11:00", result: by("case manager", {}, "Three things have to be true before she leaves. The warfarin clinic has a place for her in three days, the first tablets go with her, and she knows whom to phone at two in the morning. All three are done.\n\n- INR: Day 12, then every week. Home nurse for the first two, so she does not climb four floors for a drop of blood.\n- Home therapy approved: three times a week for four weeks.\n- Letters to neurology, ophthalmology, obstetrics, hematology and the pediatrician. She has no family doctor. I found one two streets away.\n- Date: Day 9 before noon, if she climbs the stairs tomorrow."), interp: { here: "The dangerous week for warfarin is the first one at home. An appointment within three days is part of the prescription." } },
"c-voc": { value: "reasonable", rphase: 5, when: "Month 3", result: by("counselor", {}, "Bakery, starts at four, ovens at 230 degrees, trays of 15 kg, ladder to the flour store.\n\nThe owner wants her back and will bend. Half days from month 4, no start before seven for the first four weeks, no ladder, somebody else takes out the trays until neurology says so. She should tell one colleague what a seizure looks like and what to do. Review in month 6."), interp: { here: "She is afraid of the hour, not of the ovens: four in the morning is when the headache came. Name that, and the plan becomes easier." } },
"c-neuropsych": { value: "timing", rphase: 5, when: "Month 4", result: by("neuropsychologist", {}, "Two hours of tests. Memory, language and planning are normal for a woman who counts grams for a living. Speed and divided attention are a little below what I would expect, more so in the second hour. The left side is no longer missed.\n\nThis matches what she says. She is fine until noon. Shorter mornings, breaks before she is tired, one thing at a time. No second visit unless work goes badly."), interp: { here: "At the bedside on Day 0 this would only have measured drowsiness. In month 4 it explains a tiredness that nobody can see." } },
"c-psychol": { value: "reasonable", rphase: 5, when: "Week 6", result: by("psychologist", {}, "I saw both of them. She sleeps, eats, laughs, and wakes at four with her heart racing. That is when the headache used to come. He sees the convulsion when he closes his eyes.\n\nNeither is ill. Both have been through something. Three sessions each, together once. Edinburgh scale 5. I will ask again in month 3."), interp: { here: "Partners who watched a convulsion often carry it longer than the person who had it. Somebody has to ask." } },
"c-gyn": { value: "timing", rphase: 5, when: "Week 6", result: by("attending, clinic", {}, "The obstetrics team follows her, and I agree with them: a levonorgestrel device at week 8, while she is on warfarin. It makes periods lighter, which matters on a blood thinner.\n\nNo pill, patch or ring with estrogen. Not the three-month injection either. Condoms until then. Warfarin harms an unborn child, so no gap."), interp: { here: "The right question at the wrong time on Day 0, and a bad thing to forget on Day 9: her old letter still told her to restart the pill at week 6." } },
"c-genetics": { value: "low", rphase: 5, when: "Month 3", result: by("genetic counselor", {}, "One copy of factor V Leiden. Each of her brothers, sisters and children has a chance of one in two. Most carriers never have a clot.\n\nI do not recommend a test for Luca. It would not change anything for him as a child, and it would stay in his record. Her sister may want to know before she takes a pill with estrogen. Her aunt may want to know why.\n\nThe letter is written for the family, without Latin."), interp: { means: "One copy raises the risk of another clot only a little (odds ratio 1.41, 95% CI 1.14 to 1.75)[@Ho2006].", here: "A test for relatives makes sense when the answer changes what they do. For estrogen it can." } }
});

/* ================================================================ consults: tempting, wrong or not needed */
put({
"c-pain": {
  value: "low", when: "Day 0 · 05:36",
  result: by("fellow, by phone", {}, "Postural headache after a dural puncture, patch failed, we see that a lot. I have not seen her, but this is the usual list:\n\n- strictly flat for 24 hours\n- 2 to 3 liters of fluid, caffeine 300 mg twice a day\n- gabapentin 300 mg three times daily\n- a second blood patch today, 30 mL this time\n- if that fails, a nerve block at the back of the head\n\nThe seizure was the eclampsia, I read. That does not change the headache plan. Call us if the second patch does not hold."),
  interp: { here: "Every line follows from a label that has been wrong since Day −6. Flat makes her worse, caffeine has had a week, a needle in the back is a bad idea now, and gabapentin clouds the examination. Advice by phone is as good as the first sentence you give: tell them how the headache behaves lying down, and they will answer something else." }
},
"c-legal": { value: "reasonable", rphase: 3, when: "Day 1 · 09:00", result: by("risk manager", {}, "Thank you for calling before anyone else did.\n\nTwo things to tell the family, soon and plainly: the phone call of Day −5 was filed under the wrong diagnosis, and the first reading of the CT missed something that was visible. Say what happened, that you are sorry, and what will change. Do not guess about what would have been different.\n\nWrite the facts and the times. Do not alter any note. I will open a review with obstetrics, anesthesia and radiology: the phone form, and who gives the radiologist the examination."), interp: { here: "An open word early costs less trust than a letter later. Decide today who sits down with Sofia and Marco, and when." } },
"c-ethics": { value: "low", rphase: 3, when: "Day 0 · 10:30", result: by("ethicist on call", {}, "“She is drowsy, can she consent?” You asked her to say it back, and she said it better than the textbook: the drain is blocked, so the sink runs over. She understands, weighs, chooses and sticks to it. She can consent.\n\nHer partner speaks for her only if she cannot. You have that in writing. I do not see a conflict."), interp: { here: "Drowsy is not the same as unable. The test is whether she can use what you tell her." } },
"c-chaplain": { value: "low", rphase: 3, when: "Day 1 · 16:00", result: by("chaplain", {}, "I sat with Marco in the corridor for half an hour. He is not religious. He wanted to tell somebody in order, from the foot to the ICU, without being asked a medical question. Then he went back in.\n\nSofia’s mother would like the baby blessed. We will do it on Sunday, in the room, with cake."), interp: { here: "Nobody else had half an hour." } },
"c-interp": { value: "low", when: "Day 0 · 05:20", result: { text: "Not needed for Sofia or Marco. Both speak English at home and at work. Her mother is on the phone in English with an accent and no doubts.\n\nItalian is available at any hour. If she becomes confused and falls back into her parents’ language, call us, and do not use her partner." }, interp: { here: "Ask, do not guess from a name. She answers slowly in every language tonight." } },
"c-pall": { value: "low", rphase: 3, when: "Day 0 · 11:00", result: by("attending", {}, "I am glad to come for symptoms or for a hard conversation at any stage. I do not think she needs me. She is 31, awake, and this illness has a good outlook. Please do not limit any treatment in the first days because of a picture."), interp: { here: "The outlook is good. A scan with blood in it makes people pessimistic too early." } },
"c-resp": { value: "low", when: "Day 0 · 05:40", result: by("respiratory therapist", {}, "14 breaths a minute, clear on both sides, strong cough, 98% on room air. Nothing breathed in during the seizure as far as I can hear.\n\nMagnesium is running, so call me for fewer than 10 breaths or a weak cough. The antidote is calcium. It lies at the bed."), interp: { here: "Count breaths yourself, every hour." } },
"c-ortho": { value: "low", rphase: 3, when: "Day 1 · 09:30", result: by("resident", {}, "Asked about a clot of blood pressing on the nerves after an epidural. She has no back pain, both legs feel everything, the bladder works, and only one leg is weak, together with the arm on the same side. That does not come from the lower back.\n\nIf she loses strength in both legs or cannot pass urine, that is an MRI the same hour. She will be on a blood thinner, so please remember the epidural sites."), interp: { here: "A useful warning for later: two needle holes in the back, and now a treatment dose." } },
"c-medicine": { value: "low", rphase: 3, when: "Day 1 · 10:15", result: by("attending", {}, "Reviewed at your request. Anemia: iron from Day 4, no transfusion at 9.6. Blood pressure: 130/78 without a drug, so none. Mild low bicarbonate after the seizure: gone. Fluids: she drinks.\n\nThere is nothing here that needs another team. I would rather have one list of drugs than two."), interp: { here: "Every extra team writes a note and adds a tablet. This one added neither." } }
});

/* ================================================================ neighbors of abnormal tests, so that no family contradicts itself */
put({
"il6": { value: "low", rphase: 4, when: "Day 2", result: { rows: [["Interleukin-6", "5.1 pg/mL", "< 7.0"]] }, interp: { here: "Normal. Nothing in her story asks for it, and no answer would change a treatment." } },
"pth": { value: "low", rphase: 3, when: "Day 1", result: { rows: [["Parathyroid hormone, intact", "19 pg/mL", "15–65"], ["Calcium", "8.7 mg/dL", "8.6–10.3"]] }, interp: { here: "Low normal, because magnesium holds the gland down. Both recover after the drip." } },
"lact-pyr": { value: "low", rphase: 5, when: "Day 3", result: { rows: [["Lactate, drawn 03:50", "3.6 mmol/L", "0.5–2.0", "H"], ["Pyruvate", "0.21 mmol/L", "0.03–0.10", "H"], ["Ratio", "17", "< 20"]] }, interp: { here: "Both went up together, which is what working muscle does. A disease of the mitochondria raises the ratio. Lactate was back to 1.3 by 05:40." } },
"aldolase": { value: "low", rphase: 4, when: "Day 2", result: { rows: [["Aldolase", "7.2 U/L", "1.5–8.1"]] }, interp: { here: "Normal. She has no muscle disease. One left leg is weak, and its reflex is brisk." } },
"myoglobin": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Myoglobin, serum", "142 ng/mL", "25–58", "H"]] }, interp: { here: "Ninety seconds of convulsion. Gone by tomorrow." } },
"u-myoglobin": { value: "low", rphase: 2, when: "Day 0 · 06:20", result: { rows: [["Myoglobin, urine", "< 5 ng/mL", "< 5"]] }, interp: { here: "Nothing reaches the kidneys. The urine is dark because she drinks half a bottle of water a day." } },
"lpa": { value: "low", rphase: 5, when: "Day 3", result: { rows: [["Lipoprotein(a)", "14 mg/dL", "< 30"]] }, interp: { here: "A risk for arteries. Hers are clean." } },
"acth": { value: "low", rphase: 3, when: "Day 1", ev: ["t_pituitary_works"], result: { rows: [["ACTH, drawn 05:40", "58 pg/mL", "7–63"]] }, interp: { here: "High normal together with a cortisol of 26: the pituitary answered the stress of the night." } },
"acth-stim": no("low", "Not done. Cortisol was 26 µg/dL without any stimulation.", "You test a gland by asking it for more. Hers has already shown that it can.", { rphase: 2, when: "Day 0 · 06:20" }),
"lh-fsh": { value: "low", rphase: 3, when: "Day 1", result: { rows: [["LH", "1.8 IU/L", "1.9–12.5 (early cycle)", "L"], ["FSH", "3.1 IU/L", "2.5–10.2 (early cycle)"]] }, interp: { here: "Low, as in every mother who breastfeeds day and night. It says nothing about the pituitary." } },
"estradiol": { value: "low", rphase: 3, when: "Day 1", result: { rows: [["Estradiol", "16 pg/mL", "20–150 (early cycle)", "L"]] }, interp: { here: "It fell with the placenta and stays low while she nurses. She takes no estrogen, and she should not get any." } },
"igf1": { value: "low", rphase: 5, when: "Day 4", result: { rows: [["IGF-1", "Within range for age and sex (z-score +0.6)", "−2.0 to +2.0"]] }, interp: { here: "Normal. The large pituitary is the birth." } },
"testosterone": { value: "low", rphase: 3, when: "Day 1", result: { rows: [["Testosterone, total", "22 ng/dL", "8–60"]] }, interp: { here: "Normal and beside the question." } },
"shunt-tap": no("low", "Not done. She has no shunt.", "A test for people with a tube from the brain to the belly.", { when: "Day 0 · 05:40" }),
"spect-perf": no("low", "Not done. The scans of Day 0 show where blood flow is slow and why.", "A map without a cause, from a tracer.", { rphase: 3, when: "Day 0 · 12:00" }),
"ct-orbits-w": { value: "low", rphase: 2, when: "Day 0 · 06:00", abn: true, ev: ["e_papilledema", "t_onsd_wide"], result: { text: "TECHNIQUE: Thin-section CT of the orbits after iodinated contrast.\nFINDINGS:\n- Both optic nerve sheaths are wide, 6.4 mm right and 6.5 mm left. The discs bulge into the eyeballs, and the back of each eyeball is flattened.\n- Superior ophthalmic veins of normal width on both sides. The cavernous sinuses fill evenly.\n- Eye muscles, fat and bone normal. No abscess, no mass.\nIMPRESSION: Signs of raised pressure on both sides. Nothing wrong in the orbits themselves." }, interp: { here: "Her eyes do not bulge and are not red, so the trouble is behind them. The ophthalmoscope gave the same answer without radiation." } },
"meg": no("low", "Not done. The scan shows the lesion, and the EEG was read the same day.", "Built to look for the source of seizures when the MRI is normal. Hers is not.", { rphase: 3, when: "Day 1" }),
"mep": no("low", "Not done. The laboratory does not stimulate a brain with a fresh hemorrhage and a fresh seizure.", "It would confirm that the pathway to the left leg is hurt. The toe has said so.", { rphase: 3, when: "Day 1" }),
"erg": no("low", "Not done. The retina works: acuity 20/25, color 14 of 14, normal arteries.", "It tests the rods and cones. Her trouble is the nerve behind them.", { rphase: 3, when: "Day 1" }),
"vng": no("low", "Not done. No vertigo, no nystagmus.", "For ears and dizziness. Two weak sixth nerves need a cover test and a penlight.", { rphase: 3, when: "Day 1" })
});

/* a few more orders that people reach for at such a bedside */
put({
"tilt": no("low", "Not done. The test needs 45 minutes strapped upright on one good leg, after a rest lying flat.", "Her sight goes gray for seconds on standing, and her pressure is 146/90. Look at the discs before you tilt the patient.", { when: "Day 0 · 05:30" }),
"dix-hallpike": no("low", "Not done. She has no vertigo, and the head hanging down is the last position she needs.", "For spinning that lasts seconds when somebody turns over in bed. She has a headache and two pictures of the television.", { when: "Day 0 · 05:30" }),
"ice-pack": no("low", "Not done. No lid droops, so there is nothing to measure.", "Double vision after a birth can be myasthenia. It would change with fatigue, and near and far would not matter. Hers is always at a distance.", { when: "Day 0 · 05:30" }),
"tcd-emb": { value: "low", rphase: 3, when: "Day 1 · 14:30", ev: ["no_heart_failure_signs"], result: { rows: [["Monitoring time", "60 min, both middle cerebral arteries", ""], ["Microembolic signals", "0", "0"]] }, interp: { here: "It listens for clots that travel up an artery. Hers sits in a vein and goes nowhere near this probe." } },
"tx-loraz-1": {
  value: "harm", rphase: 3, early: "On the list for the night, at 22:00.", when: "Day 0 · 22:00",
  alert: { level: "caution", text: "Night nurse, Neuro ICU: something to help her sleep? I wake her every hour to see whether she can be woken. How would I tell the tablet from the brain?" },
  result: { action: "Lorazepam 1 mg by mouth for the night", effect: "At 01:00 she opened her eyes only when her shoulder was shaken: GCS 13. CT at 01:40, unchanged. She was clear again at 05:00. One tablet, one scan, and nobody in the room slept." },
  interp: { here: "Dark room, ear plugs, and checks on the same clock as the feeds did more. A small dose of the right drug at the wrong time." }
},
"tx-haldol": no("harm", "Not given. The psychiatrist on call: there is no psychosis here to treat.", "It lowers the threshold for a seizure and makes her sleepier. Drowsy and worried is not agitated.", { when: "Day 0 · 05:38", alert: { level: "caution", text: "Pharmacy: she had a convulsion at 03:20, and this lowers the threshold for the next one. What are we treating?" } }),
"tx-quet": no("low", "Not given. She sleeps badly because lying flat hurts and a baby is hungry.", "A sleeping tablet does not raise the head of the bed.", { rphase: 3, when: "Day 0 · 21:00" }),
"tx-melatonin": no("low", "Not given. She fell asleep before the nurse came back with it.", "Harmless and beside the point. What wakes her is the headache, the checks and Luca, in this order.", { rphase: 3, when: "Day 0 · 21:00" }),
"tx-dexmed": no("harm", "Not given. For the MRI she got a wedge under the shoulders, acetaminophen two hours before, and a break halfway.", "Fifty minutes nearly flat are hard for her. Sedation would have made them easier for the scanner and harder for everyone who had to examine her afterwards.", { rphase: 3, when: "Day 0 · 10:40", alert: { level: "caution", text: "Anesthesia: she can lie still if somebody tells her why. If I sedate her, nobody can judge her until the afternoon. Shall we try without?" } }),
"tx-saltabs": no("low", "Not given. Saline went back on at 19:00, and the sodium was 137 on the morning of Day 2.", "Her sodium drifted because the drip had been stopped while she drank little but water. Give back what was missing.", { rphase: 4, when: "Day 1 · 19:10" }),
"tx-idaruciz": no("low", "Not given. It catches dabigatran and nothing else. She has never had any.", "An antidote belongs to one drug. Ask which one she had, and when.", { when: "Day 0 · 05:40" }),
"tx-mvi": { value: "low", rphase: 5, early: "It goes back on the list for home.", when: "Day 9", result: { action: "The pregnancy vitamin goes on once a day while she nurses", effect: "It was missing from the discharge list. The pharmacist found it on the phone and told the warfarin clinic." }, interp: { here: "Useful while she nurses. Vitamins and herbs are what nobody mentions to a warfarin clinic, so ask for them by name." } }
});
I["tx-olanz"] = like("tx-haldol", {});
I["tx-propofol"] = like("tx-dexmed", {});
I["tx-trazodone"] = like("tx-quet", {});

/* ================================================================ tests that come later */
put({
"inr-daily": {
  value: "core", rphase: 5, when: "Day 2 to Day 9 · 06:00",
  result: { rows: [["INR, Day 2 (before the first tablet)", "1.0", "Target 2.0–3.0"], ["Day 3", "1.1", ""], ["Day 4", "1.3", ""], ["Day 5", "1.7", ""], ["Day 6", "2.1", "In range"], ["Day 7 (last enoxaparin at 08:00)", "2.3", "In range, second day"], ["Day 8", "2.4", "In range"], ["Day 9 (going home)", "2.5", "In range"]] },
  interp: { here: "Two days in a row at 2.0 or more, and five days of both drugs: on Day 7 enoxaparin could stop. One value in range is not enough, because the INR rises before the clotting has really changed." }
},
"mri-m3": {
  value: "reasonable", rphase: 5, when: "Month 3 · Day 91", abn: true,
  result: Object.assign({ text: "TECHNIQUE: MRI of the brain at 3 T with T1, T2, FLAIR, diffusion and susceptibility-weighted images, T1 after 6.5 mL of gadobutrol, MR venogram with contrast.\nCOMPARISON: MRI and MR venogram of Day 0, CT of Day 2.\nFINDINGS:\n- Superior sagittal sinus: open again over its whole length. In the back third the channel is irregular, with thin bands across it.\n- Right transverse sinus: a thin channel only. Right sigmoid sinus and jugular bulb open. Left side, straight sinus and deep veins normal, as before.\n- Brain: an old cavity of 14 × 9 mm beside the midline, at the border of the right frontal and parietal lobes, with a dark rim of iron on the susceptibility images. The edema has gone. No new hemorrhage, no infarct.\n- After contrast: no nodule in or around the cavity. The walls of the reopened sinus still enhance.\n- No early filling of a sinus and no cluster of widened vessels, so no sign of a fistula between an artery and a vein.\n- Pituitary back to its normal size.\nIMPRESSION: 1. Cerebral venous thrombosis, partly reopened: superior sagittal sinus open with an irregular channel, right transverse sinus narrow.\n2. Small scar where the hemorrhage was. No tumor, no fistula." }, scan("mri_m3")),
  interp: { here: "It answers three questions in one visit: is the vein open, was a tumor hiding under the blood, has a fistula formed. It does not decide how long she takes warfarin. Nobody has shown that a narrow sinus is a reason to go on." }
},
"apl-m3": {
  value: "core", rphase: 5, when: "Month 3 · Day 91", ev: ["t_apl_neg"],
  result: { rows: [["Anticardiolipin IgG", "5 GPL", "< 20"], ["Anticardiolipin IgM", "7 MPL", "< 20"], ["Anti-β2-glycoprotein I IgG", "3 units", "< 20"], ["Anti-β2-glycoprotein I IgM", "5 units", "< 20"], ["Interval to the first sample", "91 days", "At least 12 weeks"]] },
  interp: { here: "Negative twice, thirteen weeks apart. That closes the question for these two antibodies, and it is what allows six months instead of a lifetime. The third test, the lupus anticoagulant, cannot be read while she takes warfarin." }
},
"lupus-m7": {
  value: "reasonable", rphase: 5, when: "Month 7, four weeks after the last tablet", ev: ["t_apl_neg"],
  result: { rows: [["Dilute Russell viper venom time, ratio", "1.0", "< 1.2"], ["Lupus-sensitive aPTT, ratio", "1.0", "< 1.2"], ["Result", "No lupus anticoagulant", ""]] },
  interp: { here: "The last open question, asked at the first moment when the answer can be trusted. Negative: no reason to go back on a blood thinner." }
}
});

/* near-duplicates under another name */
I["tx-clevidipine"] = like("tx-nicardipine", { result: { action: "Clevidipine drip, aiming at a systolic pressure of 120", effect: "120/72 within ten minutes. She grew sleepier (GCS 14), and the left arm sank to the bed. The drip was stopped. A quarter of an hour later she was as before." } });

const EXTRA = [
  { id: "ct-head-d1", cat: "ct", kind: "img", name: "CT head without contrast, repeat for a change in alertness", syn: "second ct repeat scan day 1 deterioration", cpt: ["70450"], med: 106.55, chg: 563.09, basis: "70450", tat: "20 min", minPhase: 3, interp: { read: "The same scan as on Day 0, compared with it.", means: "Measure in the same three planes, or the number means nothing." } },
  { id: "ctv-d1", cat: "ct", kind: "img", name: "CT venogram, head, repeat", syn: "second venogram ctv day 1 veins propagation", cpt: ["70496"], med: 273.89, chg: 1157.92, basis: "70496", tat: "30 min", minPhase: 3, interp: { read: "Contrast timed for the veins, a second time.", means: "It shows whether the clot has grown into veins that were open before." } },
  { id: "ct-head-d2", cat: "ct", kind: "img", name: "CT head without contrast, control the next morning", syn: "third ct control day 2 stability", cpt: ["70450"], med: 106.55, chg: 563.09, basis: "70450", tat: "1 h", minPhase: 4, interp: { read: "The same scan again, fourteen hours later.", means: "It answers one question: has the hemorrhage stopped growing?" } },
  { id: "eeg-d1", cat: "neph", kind: "img", name: "EEG, repeat, 30 min", syn: "second eeg sleepy nonconvulsive", cpt: ["95816"], med: 413.5, chg: 701.62, basis: "95816", tat: "1 h", minPhase: 3, interp: { read: "Brain waves for half an hour.", means: "For somebody who becomes sleepy and has a reason for seizures. A seizure without jerking looks like sleep." } },
  { id: "eeg-m6", cat: "neph", kind: "img", name: "EEG before stopping the antiseizure drug", syn: "month 6 follow-up eeg taper", cpt: ["95816"], med: 413.5, chg: 701.62, basis: "95816", tat: "1–2 days", minPhase: 5, interp: { read: "Brain waves, in the clinic.", means: "Discharges raise the chance of another seizure. A clean recording lowers it and does not remove it." } },
  { id: "inr-daily", cat: "heme", kind: "lab", name: "INR every morning", syn: "warfarin monitoring series pt daily inr", cpt: ["85610"], med: 34.32, chg: 219.28, basis: "8 x 85610", tat: "Every morning", minPhase: 4, interp: { read: "How long the blood takes to clot when warfarin is at work.", means: "Daily while both drugs run together, then in three days, then every week, then every four weeks." } },
  { id: "mri-m3", cat: "mri", kind: "img", name: "MRI brain with contrast and MR venogram, 3-month control", syn: "follow-up mri mrv recanalization month 3", cpt: ["70553", "70546"], med: 543.43, chg: 3484.86, basis: "70553 + 70546", tat: "1 day", minPhase: 5, interp: { read: "The same pictures as in the first week, compared with them.", means: "In a trial with scans after six months of treatment 43 of 108 patients had fully open veins and 49 partly open ones[@Ferro2022]." } },
  { id: "apl-m3", cat: "heme", kind: "lab", name: "Anticardiolipin and anti-β2-glycoprotein I antibodies, second sample", syn: "antiphospholipid repeat 12 weeks", cpt: ["86147", "86146"], med: 101.8, chg: 487.22, basis: "2 x 86147 + 2 x 86146", tat: "2–3 days", minPhase: 5, interp: { read: "Antibodies that make blood clot, a second time.", means: "One positive sample can be chance or an infection. Only a second one after at least 12 weeks makes the diagnosis." } },
  { id: "lupus-m7", cat: "heme", kind: "lab", name: "Lupus anticoagulant, off warfarin", syn: "drvvt month 7 antiphospholipid", cpt: ["85613", "85730"], med: 15.59, chg: 142.45, basis: "85613 + 85730", tat: "2–3 days", minPhase: 5, interp: { read: "A clotting test that takes too long when these antibodies are present.", means: "Heparin, warfarin and the newer tablets can all make it falsely positive or falsely negative, so it waits until they are out of the blood[@Favaloro2022]." } },
  { id: "tx-nifed", cat: "tx-vasc", kind: "tx", name: "Nifedipine 10 mg by mouth, short-acting", syn: "adalat procardia blood pressure pregnancy", cpt: [], med: null, chg: null, tat: "20 min", interp: { read: "Opens arteries.", means: "One of the three first drugs for a severe pressure in and after pregnancy." } },
  { id: "tx-lngiud", cat: "tx-vasc", kind: "tx", name: "Levonorgestrel intrauterine device", syn: "iud coil mirena contraception hormonal progestin", cpt: [], med: null, chg: null, tat: "Clinic", minPhase: 5 },
  { id: "tx-dmpa", cat: "tx-vasc", kind: "tx", name: "Medroxyprogesterone 150 mg IM every 3 months", syn: "depo provera three-month injection contraception", cpt: [], med: null, chg: null, tat: "Clinic", minPhase: 5, interp: { read: "A progestin injection that lasts three months.", means: "Works without estrogen and without a daily tablet." } },
  { id: "tx-enox-next", cat: "tx-vasc", kind: "tx", name: "Enoxaparin 40 mg SC daily in the next pregnancy", syn: "prophylaxis lmwh future pregnancy plan", cpt: [], med: null, chg: null, tat: "Plan", minPhase: 5 },
  { id: "c-heme-2", cat: "cons", kind: "consult", name: "Hematology, visit on the ward (which tablet, how long)", syn: "consult to hematology second visit duration warfarin protein s", cpt: [], med: null, chg: null, tat: "Same day", minPhase: 4, interp: { read: "The doctors of clots and bleeding, at the bedside.", means: "Ask them three things: which tablet, how long, and which of the odd results to forget." } },
  { id: "nur-bf", cat: "nurs", kind: "nursing", name: "Breastfeeding support and pump at the bedside", syn: "nursing lactation milk pump feed", cpt: [], med: null, chg: null, tat: "Now" },
  { id: "c-peds", cat: "cons", kind: "consult", name: "Consult to pediatrics (the baby)", syn: "newborn neonatology infant luca", cpt: ["99253"], med: 116.9, chg: 383.78, basis: "99253", tat: "Same day", interp: { read: "The doctors of the child.", means: "Ask them two things: may he drink this milk, and what should his parents watch for?" } }
];

/* ================================================================ the same order on another day (round 2)
   Phase 3 is the evening of Day 1 (18:05 to 18:15: GCS 13, no scan yet; nobody here answers Question 5 or 6), phase 4 is Day 2, phase 5 starts on Day 9.
   byPhase follows the phase in which an order COMES BACK. So a text of the evening may stand only on orders with rphase 1 or 2; what waits for phase 3
   anyway (MRI, EEG, eye doctors …) keeps its report of Day 0, and gets a warning instead when somebody orders it that evening. */
const BLANK = { given: null, action: "", effect: "", text: "", html: "", rows: [], images: [], viewer: null, trace: null };
const AT = { 3: "Day 1 · 18:10", 4: "Day 2 · 12:00", 5: "Day 9 · 10:00" };
const day = (ids, n, warn, res) => [].concat(ids).forEach(id => {
  const o = I[id]; if (!o) throw new Error("later: no order " + id);
  if (warn != null) o.alert = Object.assign({ level: "caution", text: "" }, o.alert, { byPhase: Object.assign({}, (o.alert || {}).byPhase, { [n]: { text: warn } }) });
  if (res != null) o.result = Object.assign({}, o.result, { byPhase: Object.assign({}, (o.result || {}).byPhase, { [n]: Object.assign({}, BLANK, { when: AT[n] }, typeof res === "string" ? { given: false, text: res } : res) }) });
});
/* a warning for one phase only: silent in the others */
const only = (ids, n, warn) => [].concat(ids).forEach(id => { const o = I[id], quiet = {}; [1, 2, 3, 4, 5].forEach(k => { if (k !== n) quiet[k] = { text: "" }; }); o.alert = { level: "caution", text: warn, byPhase: quiet }; });

/* ---------- what a colleague stops: in phase 1 he says why (the engine answers with "early" before it warns); from phase 2 on he warns, and whoever goes on reads what followed */
const HARM2 = ["lp", "lp-fluoro", "blood-patch", "tx-asa", "tx-txa", "tx-mannitol", "tx-hts3", "tx-hts23", "tx-furos", "tx-dex", "ivmp", "tx-pred", "tx-ketorolac", "tx-ibuprofen", "tx-naprox", "tx-indometh",
  "tx-acetazol", "tx-lev-load", "tx-vpa-load", "tx-vpa", "tx-bromo", "tx-cabergoline", "tx-propofol", "tx-dexmed", "bx-brain", "venogram", "angio-brain"];
HARM2.forEach(id => { I[id].rphase = 2; });
["tx-protamine", "tx-txa", "tx-nicardipine", "tx-clevidipine", "tx-loraz", "tx-midaz-im", "tx-diaz-iv", "tx-pcc", "tx-ddavp", "tx-platelets", "tx-ffp", "tx-cryo", "tx-caffeine"].forEach(id => { I[id].when = "Day 0 · 06:20"; });
I["blood-patch"].alert = { level: "stop", text: "Obstetric anesthesia: I have just asked her. Lying down makes it worse, and the night nurse wrote the same at 00:10. That is not a leak. And with blood on her CT I put nothing into her spine until I know why it is there." };
HARM2.concat(["tx-protamine", "tx-nicardipine", "tx-clevidipine", "tx-loraz", "tx-midaz-im", "tx-diaz-iv", "tx-caffeine", "tx-pcc", "tx-ddavp", "tx-platelets", "tx-ffp", "tx-cryo", "crani-decomp", "crani-hem"])
  .forEach(id => { if (I[id].alert && id !== "angio-brain" && id !== "venogram") I[id].early = I[id].alert.text; });
I["tx-hts3"].early = I["tx-hts23"].early = "Not given. Neuro ICU: it lies ready for a new pupil or a falling coma score. She has neither.";
I["tx-lev-load"].early = "Pharmacy: 4,200 mg is the dose for a seizure that does not stop, and hers is over. To prevent the next one we start with 1,000 mg: order “keppra 500”.";
I["tx-loraz-1"].early = "Pharmacy: she had a seizure at 03:20 and drifts off by herself. A tablet for sleep would hide the next change.";

/* ---------- the evening of Day 1 */
day("tx-mannitol", 3, "Neuro ICU: GCS 13, pupils equal and brisk, and nobody has seen a scan yet. Mannitol buys an hour for a brain that is being pushed out of its place. Is hers? It also dries out a woman with a clot.",
  { when: "Day 1 · 18:20", action: "Mannitol 70 g IV over 20 minutes", effect: "Headache from 9 to 7 for an hour. By midnight she had passed 1,900 mL of urine, heart rate 104, hematocrit up from 29 to 33%. Her pupils had never changed." });
day("tx-hts3", 3, null, "Not given. The bag hangs ready at her bed. Neuro ICU: it goes in for a wide pupil, for GCS 12 or lower, or if the scan shows closing cisterns. At 18:10 she has none of the three.");
day("tx-hts23", 3, null, "Not given. Pupils 4 and 4 mm, brisk, and no central line. It lies in the drawer under the monitor, for the minute in which one of them widens.");
day("tx-protamine", 3, "Pharmacy: the last 70 mg went in at 06:25, almost twelve hours ago. Part of it still works, and protamine takes back only a part of that[@VanVeen2011]. Has anybody looked whether the bleed has grown, or the clot?",
  { when: "Day 1 · 18:20", action: "Protamine IV, one dose over 10 minutes", effect: "Flushing, and a blood pressure of 96/58 for a quarter of an hour, with a high pressure in her head. Nobody wanted to give the evening dose right after its antidote, so the clot had the night to itself. The headache stayed at 9." });
day("tx-txa", 3, "Pharmacy: she gets enoxaparin for a clot in the large veins of her head. Tranexamic acid keeps clots from dissolving. Both on the same evening?", "Not given. The pharmacist would not release it beside a treatment dose of enoxaparin.");
day("tx-platelets", 3, "Blood bank: 412 on Day 0, and no aspirin since. Which platelets do you want to replace?", "Not given. The physician of the blood bank called back, and the order was withdrawn.");
day("tx-pcc", 3, "Pharmacy: INR 1.0, no warfarin. It is no antidote to enoxaparin, and it makes blood clot. In her?", "Not given. The pharmacist asked for the INR, and the INR is 1.0.");
day("tx-ffp", 3, "Blood bank: plasma does not reverse enoxaparin, and her INR is 1.0.", "Not given. Blood bank: plasma has nothing to add.");
day("tx-ddavp", 3, "Pharmacy: it makes the kidneys keep water. Her brain is swollen, and nobody has measured the sodium since yesterday.", "Not given. ICU pharmacist: it holds back water, and a low sodium swells the brain.");
day("tx-heparin", 3, "Pharmacy: she is on enoxaparin, and the next 70 mg is due at 18:25. A drip can take its place, never run beside it, and never with a bolus. It makes sense if the surgeon may have to operate tonight. Is that the plan?",
  { when: "Day 1 · 18:25", action: "Heparin drip without a bolus, in place of the evening injection", effect: "It can be turned off, and neurosurgery liked that. The first level, at 00:25, was too low; the second, at 06:25, was in range. For twelve hours nobody knew how well she was treated." });
day("tx-enox", 3, "Pharmacy: she has been on it since Day 0, 06:25, and the next 70 mg is due at 18:25. She is sleepier than at noon. Before a scan, or after it?",
  { when: "Day 1 · 20:00", action: "Enoxaparin 70 mg under the skin, the evening dose", effect: "It lay on the table until the scan was read and everybody had stood at her bed. A dose that is 95 minutes late does no harm." });
day("tx-enox-ppx", 3, "Pharmacy: 40 mg prevents clots, and she is on the dose that treats them, 70 mg every 12 hours. If you mean the one that is due at 18:25, order “the 18:25 dose”.", "Not given. She is on the treatment dose.");
day("tx-hep-ppx", 3, "Pharmacy: she is on a treatment dose of enoxaparin. What should a preventive dose do beside it?", "Not given. She is on the treatment dose of enoxaparin.");
day("tx-asa", 3, "Pharmacy: aspirin on top of enoxaparin 70 mg, in a woman with a bleed who has just become sleepier? It blocks platelets for about ten days and cannot be taken back.", "Not given. The ICU pharmacist called, and the order was withdrawn.");
day(["tx-clopidogrel", "tx-dapt"], 3, "Stroke team: a bleed, a treatment dose of enoxaparin, and now this? No artery is blocked.", "Not given. Stroke team: that is for a blocked artery.");
day(["tx-tnk", "tx-tpa"], 3, "Stroke team: a bleed of 24 mL on Day 0, and three treatment doses of enoxaparin since. No.", "Not given. The pharmacist would not release it.");
day(["tx-morphine", "tx-fentanyl"], 3, "Neuro ICU: she had an opioid at half past three, and since five we can hardly keep her awake. More of it, before we know why?", "Not given. Neurology attending: her wakefulness is our monitor.");
day("tx-tramadol", 3, "Pharmacy: she had a convulsion on Day 0 and an opioid at half past three. This one lowers the threshold and makes her sleepier.", "Not given. ICU pharmacist: it lowers the threshold for a seizure.");
I["tx-naloxone"] = { value: "low", when: "Day 0 · 05:40", result: { given: false, text: "Not given. She has had no opioid, and she breathes 14 times a minute." }, interp: { here: "It answers one question: does an opioid make her sleepy? Count the breaths and look at the pupils first. They answer it without the pain that comes back with this drug." } };
only("tx-naloxone", 3, "Neuro ICU: 14 breaths, 97% on room air, pupils of 4 mm. An opioid that makes somebody this sleepy slows the breathing and narrows the pupils. She had 5 mg at 15:30. Still?");
day("tx-naloxone", 3, null, { action: "Naloxone 0.4 mg IV", effect: "A little more awake after two minutes, and the headache is 10 out of 10. The left hip is still 2 of 5. After forty minutes she is as sleepy as before." });
day(["tx-loraz", "tx-midaz-im", "tx-diaz-iv"], 3, "Neuro ICU: nobody has seen a jerk, and her eyes rest in the middle. If you think of a silent seizure, an EEG can show it. After this drug nobody can examine her.",
  { when: "Day 1 · 18:15", action: "One dose into the vein or the muscle", effect: "Asleep within minutes: GCS 9, saturation 89%, oxygen. When three services stood at her bed at 19:50, nobody could say what was the drug and what was the brain." });
day(["tx-haldol", "tx-olanz"], 3, "Pharmacy: she is sleepy and quiet. What are we treating?", "Not given. There is nothing here for it to treat.");
day(["tx-propofol", "tx-dexmed"], 3, "Anesthesia: for a scan of five minutes? She lies still. And her wakefulness is the only monitor that you have.", "Not given. She lay still.");
day("tx-lev-load", 3, "Pharmacy: 60 mg/kg is for a seizure that does not stop. Nobody has seen one tonight, and it would make her sleepier. She had her 500 mg at 06:30, and the next is due at 18:30.",
  { when: "Day 1 · 18:20", action: "Levetiracetam 4,200 mg IV over 10 minutes", effect: "No seizure before it and none after it. She was a little sleepier than before, and when three services stood at her bed at 19:50 nobody could say how much of it was the drug." });
day(["tx-nicardipine", "tx-clevidipine"], 3, "Neuro ICU: 152 over 88, and the pulse has gone from 80 to 72. With a high pressure inside the skull the body raises the blood pressure on purpose. Which number do you want, and why?",
  { when: "Day 1 · 18:15", action: "A drip, aiming at a systolic pressure of 120", effect: "122/70 after twenty minutes. GCS 12, and the left arm sank to the bed. The drip was stopped; half an hour later she was at 13 again." });
day(["tx-labetalol", "tx-hydralazine", "tx-nifed"], 3, null, "Not given. The line has not moved: a drug from 160 systolic or 110 diastolic. She is at 152/88, and a brain under pressure needs that.");
day(["tx-dex", "ivmp", "tx-pred"], 3, "Neurology attending: around a tumor, yes. The MRI of Day 0 shows no tumor and no inflammation. Around a bleed it does not help.", "Not given. Neurology attending: there is nothing for it to treat.");
day("tx-acetazol", 3, "Pharmacy: it works over days, and she has been worse for three hours. What should it do tonight?", "Not given. It comes in if her sight or her fields fall. Tonight the question is another one.");
day("tx-furos", 3, "Nurse: she came in dry, and the saline has been off since three. You want more water out?", { action: "Furosemide 20 mg IV", effect: "1,200 mL of urine by ten o’clock, heart rate 102. The headache did not change." });
day(["tx-ketorolac", "tx-ibuprofen", "tx-naprox", "tx-indometh"], 3, "Pharmacy: it blocks platelets, in a woman with a bleed and on a treatment dose of enoxaparin. Her last acetaminophen was at nine this morning.", "Not given. The ICU pharmacist stopped it.");
day("tx-caffeine", 3, "Pharmacy: coffee against a brain that cannot stay awake? What has made her sleepy?", "Not given. It would hide the question for an hour.");
day("tx-mag", 3, "Pharmacy: the infusion ended yesterday at seven, because the scan gave another reason for the seizure. What is it for now?", "Not given. There is no reason left for it.");
day("tx-d5w", 3, "Pharmacy: free water for a swollen brain, and nobody has measured the sodium since yesterday? Saline, please.", "Not given. The ICU pharmacist changed it to saline.");
day("tx-mivf", 3, null, { when: "Day 1 · 19:00", action: "Normal saline 75 mL an hour, back on", effect: "It had come off at 15:00, because she was drinking. Since five she has been too sleepy to drink." });
day("intubation", 3, "Anesthesia: eyes open to voice, strong cough, 97% on room air. What changes my mind: GCS 8, a weak cough, or vomiting that she cannot clear.", "Not done. Anesthesia came, looked at her, and stays within call.");
day("tx-hypervent", 3, "Anesthesia: she breathes by herself. We do this for minutes, on the way to the operating room, when a pupil is wide.", "Not done. Both pupils are 4 mm and brisk.");
day("crani-decomp", 3, "Neurosurgery: I am on my way. Equal pupils, GCS 13. Before I take off bone I want to see how far the brain has moved. What does the scan show?", "Not done. Neurosurgery: we operate the same hour for GCS 12 or lower, a new pupil, new signs on the right, a shift above 5 mm or closing cisterns.");
day("crani-hem", 3, "Neurosurgery: take out the blood and leave the vein closed? The cavity would fill again, and she would be off her drug for days.", "Not done. Neurosurgery: the bleeding comes from blocked outflow, and an evacuation does not open it.");
day("evt-cvt", 3, "Neurointerventional: two points in an afternoon, so I am listening. Has the clot moved on while she was treated? That is the question that opens my room.", "Not done. Neurointerventional: we come tonight for a clot that spreads on full treatment, above all into the deep veins. Forty minutes from your call.");
day("venogram", 3, "Neurointerventional: is this for a diagnosis or for a treatment? A CT shows the veins in five minutes.", "Not done. Neurointerventional: we go into the vein in order to open it, not in order to look.");
day("angio-brain", 3, "Neurointerventional: a catheter through the groin and hours flat on her back, on a treatment dose of enoxaparin. A CT shows arteries and veins in five minutes.", "Not done. A CT answers the same question, and she can keep her head up until the last minute.");
day("evd", 3, null, "Not done. Neurosurgery: a drain is for ventricles that fill. Show me a scan first. The last 70 mg went in at 06:25.");
day("icp-monitor", 3, null, "Not done. Neurosurgery: eyes to voice, wrong month, obeys. I can still examine her. A probe on a treatment dose of enoxaparin can make the second bleed.");
day(["lp", "lp-fluoro", "lp-lvp", "lumbar-drain", "ct-myelo", "cisterno"], 3, "Anesthesia and neurosurgery: a bleed with a shift, GCS 13, and 70 mg of enoxaparin at 06:25. After a treatment dose we leave 24 hours before a needle goes into a back[@Leffert2018]. No.", "Not done. Nobody puts a needle into her back tonight.");
day("blood-patch", 3, "Obstetric anesthesia: for a headache that gets worse flat, in a woman on a treatment dose? No needle goes near that spine.", "Not done. The patch was cancelled on Day 0, and the reason has not changed.");
day("nur-flat", 3, "Nurse: she was flat for fifty minutes this afternoon, and look at her now.", { when: "Day 1 · 18:10", action: "Bed flat for five minutes", effect: "She moaned, and GCS went to 12. The nurse put the head up again." });
day("nur-hob30", 3, null, { when: "Day 1 · 18:05", action: "Head of the bed at 30 degrees, head straight. A sign above the bed: flat for scans only", effect: "It had been flat since the sheets were changed at 16:50. The nurse raised it at 17:40." });
day("nur-neuro-q1h", 3, null, { when: "Day 1 · 18:05", action: "Every hour, and the pupils every 30 minutes until midnight", effect: "18:00: GCS 13, pupils 4 and 4 mm, brisk, left arm 4 minus, left hip 2." });
/* what waits for phase 3 anyway: the report is the one of Day 0, so say so before somebody takes it for tonight's */
only("ctv", 3, "CT technologist: her veins of Day 0, 05:50, are in the chart. For new pictures tonight order “CT venogram, head, repeat”. Do you want to open the old ones?");
only("eeg", 3, "EEG technologist: I recorded her on Day 0 at 12:20, and that trace is in the chart. For a new one tonight order “EEG, repeat”. Do you want to open the old one?");
only(["mri-brain-wwo", "mri-brain-wo", "mri-dwi", "mrv-w", "mrv"], 3, "MRI technologist: she was here on Day 0 at eleven, and those pictures are in the chart. Tonight she would lie flat for 40 minutes, and she can hardly be woken. Do you want to open the old ones?");

I["angio-brain"].alert.byPhase[1] = { text: "Neurointerventional: a catheter through the groin, up into four neck arteries, and an hour flat. Nobody has given her contrast yet, and a CT next door takes five minutes. That first?" };
I["ct-head"].repeat = { 3: "ct-head-d1", 4: "ct-head-d2", 5: "ct-head-d2" }; I.ctv.repeat = { 3: "ctv-d1", 4: "ctv-d1", 5: "mri-m3" }; I.eeg.repeat = { 4: "eeg-d1", 5: "eeg-m6" }; I["mri-brain-wwo"].repeat = { 5: "mri-m3" };
I["tx-ocp"].syn = "combined pill the pill birth control oral contraceptive resume estrogen";

/* ---------- Day 2 and later: the acute drugs and procedures have nothing left to treat */
const ACUTE = ["tx-mannitol", "tx-hts3", "tx-hts23", "tx-protamine", "tx-txa", "tx-platelets", "tx-pcc", "tx-ffp", "tx-cryo", "tx-ddavp", "tx-tnk", "tx-tpa", "tx-clopidogrel", "tx-dapt", "tx-morphine", "tx-fentanyl", "tx-tramadol", "tx-naloxone", "tx-loraz", "tx-midaz-im",
  "tx-diaz-iv", "tx-haldol", "tx-olanz", "tx-propofol", "tx-dexmed", "tx-lev-load", "tx-nicardipine", "tx-clevidipine", "tx-dex", "ivmp", "tx-pred", "tx-furos", "tx-caffeine", "tx-mag", "tx-d5w", "intubation", "tx-hypervent", "crani-decomp",
  "crani-hem", "evt-cvt", "venogram", "angio-brain", "evd", "icp-monitor", "lp", "lp-fluoro", "lp-lvp", "lumbar-drain", "ct-myelo", "cisterno", "blood-patch", "nur-flat"];
ACUTE.forEach(id => { const drug = /^tx-|^ivmp/.test(id) && id !== "tx-hypervent", who = drug ? "Pharmacy" : "Neuro ICU", none = drug ? "Not given. There is nothing left for it to treat." : "Not done. There is no question left that it would answer.";
  const asks = !!(I[id].alert && I[id].alert.text);      /* who never asks before the order does not start to ask on Day 2 */
  day(id, 4, !asks ? null : `${who}: she has been at 15 since two in the morning, the headache is 4, and the scan of 08:30 has not changed. What is it for?`, none);
  day(id, 5, !asks ? null : `${drug ? "Pharmacy" : "Neurology floor"}: she walks, the headache is 1 out of 10, and the INR is in range. What is it for?`, none); });
const NSAID = ["tx-ketorolac", "tx-ibuprofen", "tx-naprox", "tx-indometh", "tx-asa"];
day(NSAID, 4, "Pharmacy: it blocks platelets, in a woman with a fresh bleed and on a blood thinner. Acetaminophen runs by the clock.", "Not given. The ICU pharmacist stopped it.");
day(NSAID, 5, "Pharmacy: together with warfarin, for months? For headache she has acetaminophen.", "Not given. It is on the list of what she must not take while warfarin runs.");
day("tx-heparin", 4, "Pharmacy: she is stable on enoxaparin, and nobody plans to operate. Why a drip now?", "Not given. The injections go on at 08:00 and 20:00.");
day("tx-heparin", 5, "Pharmacy: warfarin, INR 2.5. A drip beside it?", "Not given. She is on warfarin, and the INR is in range.");
day(["tx-enox-ppx", "tx-hep-ppx"], 4, "Pharmacy: she is on 70 mg of enoxaparin every 12 hours. What should a preventive dose do beside it?", "Not given. She is on the treatment dose.");
day(["tx-enox-ppx", "tx-hep-ppx"], 5, "Pharmacy: she takes warfarin, and the INR is in range. What should a preventive dose add?", "Not given. She is on warfarin.");
day("tx-acetazol", 4, "Pharmacy: acuity 20/25 on both sides, as on Day 0. It comes in if her sight or her fields fall. Have they?", "Not given. Fields and the nerve fiber scan come tomorrow.");
day("tx-acetazol", 5, "Pharmacy: the fields are getting better by themselves. What should it add?", "Not given. The discs went from grade 3 to grade 2 without it.");
day(["tx-apixaban", "tx-rivarox", "tx-dabig", "tx-edox"], 5, "Pharmacy: she takes warfarin, and the INR is 2.5. Luca still lives on her milk. Why change?", "Not given. She stays on warfarin to month 6, as long as she nurses.");

/* ---------- the rest: warnings that spoke of the first night, and drugs that already run */
["tx-suma", "tx-suma-sc", "tx-riza"].forEach(id => { I[id].alert = Object.assign({}, I[id].alert, { text: "Neurology: a drug that narrows arteries, in the weeks after a birth, with a bleed in her head? No." }); });
I["nur-restraint"].alert = Object.assign({}, I["nur-restraint"].alert, { text: "Charge nurse: tie the hands of a mother who wants to feed her baby? What for?" });
[3, 4, 5].forEach(n => { day(["cta-head", "cta-neck", "cta-hn"], n, "CT technologist: her arteries were normal on Day 0, 05:50, and that report is in the chart. If you mean the veins today, order “CT venogram, head, repeat”. Do you want to open the old one?");
  day("bx-brain", n, "Neurosurgery: the MRI of Day 0 shows clot in the veins right above the bleed, and nothing that looks like a tumor. What should a needle find?"); });
day("tx-loraz-1", 3, "Nurse: I can hardly wake her at six in the evening, and you want something to make her sleep?", "Not given. She has to be woken every hour, and nobody could tell the tablet from the brain.");
day("tx-loraz-1", 4, "Neuro ICU: I wake her every hour tonight as well. How would I tell the tablet from the brain?", "Not given. She slept without it.");
day("tx-loraz-1", 5, "Pharmacy: for a mother who has to hear her baby at night, and who nurses him?", "Not given. Three hours of sleep in one piece are on the discharge list instead: Marco until two, Rosa from two.");
day("tx-oxycod", 3, "Nurse: she had one at half past three, and since five I can hardly keep her awake. Another one?", "Not given. She had 5 mg at 15:30. Now nobody can say what belongs to the tablet and what to the brain.");
day("tx-oxycod", 4, "Neuro ICU: no opioid, that is one of the rules of last night. Her headache is 4, and acetaminophen runs by the clock.", "Not given. Acetaminophen is enough.");
day("tx-oxycod", 5, "Pharmacy: for a headache of 1 out of 10, in a mother who nurses?", "Not given. Acetaminophen is enough.");
day("tx-enox", 4, "Pharmacy: she has been on it since Day 0, 06:25, and the next 70 mg is due at 20:00. No second order, please.", { when: "Day 2 · 08:00", action: "Enoxaparin 70 mg under the skin every 12 hours", effect: "It goes on: 08:00 this morning, 20:00 tonight." });
day("tx-enox", 5, "Pharmacy: her last dose was on Day 7. She takes warfarin, and the INR is 2.5. Why go back?", "Not given. The INR has been in range since Day 6.");
day("tx-warfarin", 5, "Pharmacy: she has taken it since Day 2, and the INR is 2.5. No second order, please.", { when: "Day 9 · 10:00", action: "Warfarin 5 mg by mouth every evening", effect: "It goes on. Goal 2.0 to 3.0, planned to month 6." });

/* ---------- the dose that lies on the nurse's table */
EXTRA.push({ id: "enox-eve", cat: "tx-ac", kind: "tx", name: "Enoxaparin 70 mg SC, the dose of 18:25 on Day 1", syn: "give the injection evening dose next dose syringe give it now blood thinner lovenox continue treatment dose", cpt: [], med: null, chg: null, tat: "5 min", minPhase: 3,
  interp: { read: "One of the injections that run every twelve hours.", means: "Its effect is strongest about four hours after the injection and fades until the next one." } });
I["enox-eve"] = { value: "core", rphase: 3, when: "Day 1 · 20:00",
  alert: { level: "caution", text: "Nurse: she was awake at half past three, and now I have to talk to her to see her eyes. Before a scan, or after it?", byPhase: { 4: { text: "" }, 5: { text: "" } } },
  result: { action: "Enoxaparin 70 mg under the skin", effect: "It lay on the table until the scan was read and all of them had stood at her bed, and it was given at 20:00. A dose that is 95 minutes late does no harm. A dose that is in cannot be taken back, if the surgeon needs the night.",
    byPhase: { 4: { when: "Day 2 · 08:00", effect: "20:00 last evening, 08:00 this morning, and the next one at 20:00." }, 5: { when: "Day 7 · 08:00", given: false, action: "", effect: "", text: "Not given. The fifteenth dose, on Day 7 at 08:00, was the last: the INR had been above 2.0 on two days." } } },
  interp: { here: "Two questions in one syringe. May it wait? Yes, for an hour or two. May it be left out? The clot made the bleed." } };

/* ---------- blood of the evening, for whoever sends it again */
const blood = (id, name, syn, when, rows, here, min) => { EXTRA.push({ id, cat: "chem", kind: "lab", name, syn, cpt: [], med: null, chg: null, tat: "30 min", minPhase: min || 3, interp: { read: "The same test, sent again.", means: "Read it against the first one. The direction tells more than the number." } }); I[id] = { value: "reasonable", rphase: min || 3, when, result: { rows }, interp: { here } }; };
const NA = (na, k, cl, co2, bun, glu) => [["Sodium", na + " mmol/L", "135–145"], ["Potassium", k + " mmol/L", "3.5–5.1"], ["Chloride", cl + " mmol/L", "98–107"], ["CO₂", co2 + " mmol/L", "22–29"], ["BUN", bun + " mg/dL", "7–20"], ["Creatinine", "0.6 mg/dL", "0.5–1.0"], ["Glucose", glu + " mg/dL", "70–139 (random)"]];
const NAHERE = "Sodium 135; it was 138 on Day 0. Still in range, and it should not fall further: water follows salt, and here it goes into a swollen brain. The kidneys clear the enoxaparin as they should.";
blood("bmp-d1", "Basic metabolic panel, repeat (Day 1, 18:40)", "sodium electrolytes creatinine evening again", "Day 1 · 18:40", NA(135, 3.8, 101, 24, 9, 112), NAHERE);
blood("bmp-d2", "Basic metabolic panel, repeat (Day 2, 06:00)", "sodium electrolytes creatinine morning again", "Day 2 · 06:00", NA(137, 3.9, 103, 24, 9, 98), "Sodium 137, on the way back with saline.", 4);
blood("cbc-d1", "CBC, repeat (Day 1, 18:40)", "platelets hemoglobin blood count evening again", "Day 1 · 18:40", [["WBC", "10.2 ×10⁹/L", "4.0–11.0"], ["Hemoglobin", "9.6 g/dL", "12.0–15.5", "L"], ["Hematocrit", "29%", "36–46", "L"], ["Platelets", "398 ×10⁹/L", "150–400"]], "Hemoglobin 9.6 after 9.8: she is not bleeding anywhere else. Platelets 398: no fall under heparin so far.");
blood("coag-d1", "PT/INR and PTT, repeat (Day 1, 18:40)", "inr ptt clotting evening again", "Day 1 · 18:40", [["INR", "1.0", "0.9–1.1"], ["aPTT", "34 s", "25–37"]], "Normal, twelve hours after an injection. These two tests do not measure enoxaparin.");
blood("mg-d1", "Magnesium, repeat (Day 1, 18:40)", "magnesium level evening again", "Day 1 · 18:40", [["Magnesium", "2.0 mg/dL (0.8 mmol/L)", "1.7–2.2 mg/dL"]], "Normal, a day and a half after the infusion stopped. Magnesium does not make her sleepy tonight.");
blood("glu-d1", "Glucose, point of care, repeat (Day 1, 18:00)", "fingerstick sugar evening again", "Day 1 · 18:00", [["Glucose", "108 mg/dL", "70–139 (random)"]], "One cause of a sleepy patient off the list in thirty seconds.");
I.cbc.repeat = { 3: "cbc-d1", 4: "cbc-d1", 5: "cbc-d1" }; I.coag.repeat = { 3: "coag-d1", 4: "coag-d1", 5: "inr-daily" }; I.mg.repeat = { 3: "mg-d1", 4: "mg-d1", 5: "mg-d1" }; I["poc-glucose"].repeat = { 3: "glu-d1", 4: "glu-d1", 5: "glu-d1" };
I.cmp.repeat = I.bmp.repeat = { 3: "bmp-d1", 4: "bmp-d2", 5: "bmp-d2" };
day("bmp", 3, null, { when: "Day 1 · 18:40", rows: NA(135, 3.8, 101, 24, 9, 112) }); day("bmp", 4, null, { when: "Day 2 · 06:00", rows: NA(137, 3.9, 103, 24, 9, 98) });
I.bmp.interp = Object.assign({}, I.bmp.interp, { byPhase: { 3: { here: NAHERE } } });
day("abg", 3, null, { when: "Day 1 · 18:12", rows: [["pH", "7.41", "7.35–7.45"], ["pCO₂", "39 mmHg", "35–45"], ["pO₂", "88 mmHg (room air)", "80–100"], ["Bicarbonate", "24 mmol/L", "22–26"], ["Lactate", "0.9 mmol/L", "0.5–2.0"]] });
I.abg.interp = Object.assign({}, I.abg.interp, { byPhase: { 3: { here: "An opioid that makes somebody this sleepy lets the carbon dioxide rise. Hers is 39. So the tablet does not explain it alone." } } });
day("antixa-hep", 3, null, "Not sent. The laboratory asks when the last injection was: at 06:25. The goal of 0.6 to 1.0 IU/mL is meant for a sample taken four hours after a dose. Twelve hours after it, the number cannot tell you whether she is treated well.");

/* ---------- the second call to a consultant */
const DAYS = { 3: "evening of Day 1", 4: "Day 2", 5: "Day 9" };
const again = (id, label, R) => { const o = I[id]; o.repeat = Object.assign({}, o.repeat); Object.keys(R).forEach(n => { const [when, text] = R[n], k = `${id}-d${n}`;
  if ((o.rphase || 1) < 3 || +n > o.rphase) day(id, n, null, { given: null, when, by: "attending", text });
  EXTRA.push({ id: k, cat: "cons", kind: "consult", name: `${label}, ${DAYS[n]}`, syn: "consult call again second visit " + label.toLowerCase(), cpt: [], med: null, chg: null, tat: "30 min", minPhase: +n, interp: { read: "Somebody who knows her from the first call.", means: "Say what has changed since then, in numbers." } });
  I[k] = { value: "reasonable", rphase: +n, when, result: { by: "attending", text }, interp: { here: "A colleague who has seen her before needs one minute and three numbers." } }; o.repeat[n] = k; }); };
again("c-nsgy", "Neurosurgery", {
  3: ["Day 1 · 18:08", "Two points and a weaker leg. That is the line I gave you on Day 0, and I am on my way down.\n\nWhat would make me operate tonight: GCS 12 or lower, a wide pupil, a sign on the right, a shift above 5 mm, cisterns that close. A headache of 9 is not on that list.\n\n- When I come I want to see her pupils and pictures of her brain.\n- The last 70 mg went in at 06:25, you say. If I have to open the skull, every hour since then helps me.\n- What I will not do: take the blood out and leave the veins closed."],
  4: ["Day 2 · 12:00", "Better than last night, and the scan of 08:30 stands still: 29 mL, 4 mm. Nothing for us to do today.\n\n- Checks every hour until tomorrow.\n- The list on the wall stays: GCS 12, a pupil, the right side, 5 mm.\n- You want to start something that nobody can switch off? I had asked for one scan without a change first. You have it."],
  5: ["Day 9 · 09:30", "I met her on the stairs. She saw me first.\n\nNo visit with us. The cavity shrinks by itself, and the MRI at month 3 will show it. One rule for the months on a blood thinner: if she falls on her head, a CT the same day, also if she feels well."] });
again("c-nicu", "Neurocritical care", {
  3: ["Day 1 · 18:05", "I am standing on the other side of the bed. Eyes open to voice, strong cough, 14 breaths, pupils equal. She does not need a tube.\n\nMy list for a brain that goes down two points on the second day: more blood, more clot, water in the ventricles, a silent seizure, a low sodium, a drug, a bad position. The last three I can check from here, and the blood is on its way. The first four I cannot see from the bedside, and neither can you.\n\n- A nurse and a monitor go wherever she goes. Head up until the last minute.\n- No sedation.\n- Nobody decides alone tonight. Call neurosurgery, and we meet at her bed."],
  4: ["Day 2 · 11:45", "She has been at 15 since two. If the night is quiet, she goes to the neurology floor tomorrow afternoon.\n\n- Until then: checks every hour, head up, acetaminophen by the clock, no opioid.\n- Sodium 137 this morning. Once more tomorrow.\n- The sign above her bed goes with her. The next person who changes the sheets was not here last night."],
  5: ["Day 9 · 09:15", "She left us on Day 3, and the bed belongs to somebody else. Call us for a GCS that falls by two, a seizure that does not stop within five minutes, or a headache that climbs over hours."] });
again("c-heme", "Hematology", {
  3: ["Day 1 · 18:15", "You ask whether the drug has failed. One bad afternoon cannot tell you.\n\nIt has failed if there is new clot although she got every dose. Did she? 06:25, 18:25, 06:25: three of three. So the question that is left is about the clot, and I cannot answer it from a telephone.\n\n- A level: not at 70 kg and with normal kidneys.\n- Platelets: send them tonight. It is too early for the fall that heparin can cause, and I want a number to compare with next week.\n- Reversal: that is a decision about the clot as well as about the blood. Do not take it for one of them alone."],
  5: ["Day 9 · 10:00", "INR 2.5, in range since Day 6. My part is a page for her record.\n\n- Six months, then stop.\n- The two antibody tests once more after 12 weeks. Lupus anticoagulant only when she has been off warfarin for four weeks.\n- Protein S is not on this page, on purpose.\n- Before the next pregnancy she comes to me first."] });
I["c-heme"].repeat[4] = "c-heme-2"; day("c-heme", 4, null, { given: null, when: "Day 2 · 10:00", by: "attending", text: I["c-heme-2"].result.text });
again("c-nir", "Neurointerventional surgery", {
  3: ["Day 1 · 18:12", "Her name has been on my board since yesterday morning.\n\nI open a vein for one of three reasons: the clot grows on full treatment, it reaches the deep veins, or the drug cannot be given. A sleepy patient alone is not one of them. A catheter does nothing against swelling, a low sodium or a tablet.\n\n- Show me the veins, and I can answer in two minutes.\n- From your call to the puncture I need 40 minutes, and she lies flat for two hours."],
  4: ["Day 2 · 11:50", "I have both venograms side by side. The same segments are closed, the deep veins are open, and she is awake. The room stays empty.\n\nIn the only randomized trial as many did well without the catheter as with it[@Coutinho2020]. Keep my number."],
  5: ["Day 9 · 09:45", "Nothing for me now. Two reasons to send her back: the whoosh in her ears returns, or the discs swell again while the right side is still narrow. Nobody puts a stent into a vein because of a picture."] });
again("c-ob", "Obstetrics", {
  3: ["Day 1 · 18:20", "I came up when I heard.\n\n- Eclampsia? No. 152/88 is below our line of 160/110, and the MRI of Day 0 shows none of its swelling.\n- Bleeding: the uterus is firm, the lochia scant. From our side nothing stands against a blood thinner.\n- Milk: she fed him at two. If she is still this sleepy at eight, the nurse expresses it for her. Otherwise her breasts hurt, and a fever will confuse you.\n- No ergot, no methylergonovine, whatever the night brings."],
  4: ["Day 2 · 12:15", "She fed him twice this morning, with her mother’s hand under his head. The tear heals, the lochia is scant.\n\n- On a blood thinner the first period can be heavy. Tell her now, so that it does not frighten her.\n- There is a letter in her bag from Day −10. It was written before any of this. Read it before she goes home, and call me."],
  5: ["Day 9 · 09:00", "She has her 6-week visit with me, and not with whoever has time that day.\n\n- Nothing with estrogen. Which method instead, we decide together with her.\n- No pregnancy while she takes warfarin. It harms an unborn child.\n- The next baby: she calls us before the test is positive, if she can."] });
again("c-anes", "Obstetric anesthesia", {
  3: ["Day 1 · 18:20", "Tonight’s headache is not ours either: it got worse while she lay flat.\n\n- Her back: both sites dry, not tender. The right leg is strong and she feels both. A bleed in the spine would take both legs.\n- No needle into that back within 24 hours of a treatment dose[@Leffert2018].\n- If she has to be put to sleep tonight, call me before the trolley moves. I want her head up until the last minute."],
  4: ["Day 2 · 12:30", "Both sites are dry after two days of enoxaparin.\n\nI have changed the phone form. It used to ask “changes with position?”. Now it asks “better or worse when you lie down?”. Please tell her that it was her sentence."],
  5: ["Day 9 · 10:15", "For the next baby: she may have an epidural or a spinal. Send her to our clinic in the last three months, so that somebody plans the last injection and the needle together[@Leffert2018]."] });
again("c-nrad", "Neuroradiology", {
  3: ["Day 1 · 18:10", "I am in the reading room until nine. Send her down and tell me the examination again: two points, left hip from 3 to 2. That is what nobody had told the resident at 04:22.\n\nI will tell you whether the bleed has grown and whether the cisterns are open. About the clot I can only speak if you ask for the veins."],
  4: ["Day 2 · 11:40", "08:30 against 18:20: 29 mL and 29 mL, a shift of 4 mm and 4 mm, cisterns open. You may write “unchanged”."],
  5: ["Day 9 · 09:20", "No scan before she goes home: no picture would change the letter. MRI with a venogram at month 3. Then I look at two things: how wide the channel is, and whether anything was hiding behind the blood."] });
again("c-stroke", "Stroke team", { 3: ["Day 1 · 18:10", "The same answer as on Day 0: no artery is closed, so there is nothing for us to open. Her face is strong and her words are right, only slow. If one of the two changes, call again."] });
again("c-rrt", "Rapid response", { 3: ["Day 1 · 18:06", "She is in an intensive care unit, and everybody who would come with me is already there. Call the ICU doctor and neurosurgery by name. That is faster than we are."] });
again("oph", "Ophthalmology", {
  4: ["Day 2 · 09:00", "Acuity 20/25 on both sides, color 14 of 14: nothing lost. The right eye turns out fully again, the left still stops short.\n\nTomorrow she can sit at the machine: fields and the nerve fiber scan. No acetazolamide."],
  5: ["Day 9 · 08:45", "Acuity 20/20 and 20/25. Discs Frisén grade 2, down from 3. Mean deviation −2.6 and −3.3 dB, better than on Day 3.\n\nNext visit in week 6. If her sight goes gray again: the same day."] });
again("c-epilepsy", "Epilepsy", {
  4: ["Day 2 · 11:00", "The EEG of last evening: more slowing on the right, no seizure. So the seizure is not what made her sleepy, and the dose stays at 500 mg twice a day. By mouth from tonight."],
  5: ["Day 9 · 09:10", "Six months of levetiracetam, then an EEG, then a slow end. She must not stop it by herself when she feels well. No driving until we clear it."] });
again("c-pharm", "Clinical pharmacist", {
  4: ["Day 2 · 12:10", "Thank you for calling before you choose. My three questions: does she go on nursing, does the scan stand still, and who measures her blood at home?\n\n- Warfarin was looked for in the milk of 13 mothers and in the blood of seven nursed babies, and it was not found[@Orme1977]. It needs a blood test every week at first.\n- Of the newer tablets, rivaroxaban was below the limit of measurement in the blood of three nursed babies[@Benicio2026]. Three is very few. Apixaban passes the usual limit in the milk.\n- Whatever you take: the injections run beside it until I say that the tablet works."],
  5: ["Day 9 · 09:40", "Three lines for her fridge. Warfarin in the evening, at the same hour. No ibuprofen, no aspirin, acetaminophen is allowed. No tea and no herbs before she has asked us."] });
again("c-peds", "Pediatrics", {
  4: ["Day 2 · 09:30", "Luca: eight feeds in 24 hours, 25 g more than yesterday, and nobody has to wake him. Go on.\n\nAsk me before she takes a new tablet. I mean the one for the clot."],
  5: ["Day 9 · 09:30", "He goes home as he came: loud. The letter to his pediatrician names warfarin and levetiracetam. Watch his weight, and call if he has to be woken for feeds. No blood test for him."] });


/* ================================================================ sets, costs */
CASEPACK({ id: "cvst",

refs: {
  Guglielminotti2019: { pmid: "31335402", doi: "10.1213/ANE.0000000000004336", au: ["Guglielminotti J", "Landau R", "Li G"], n: 3, title: "Major Neurologic Complications Associated With Postdural Puncture Headache in Obstetrics: A Retrospective Cohort Study", j: "Anesth Analg", y: 2019, v: "129", i: "5", p: "1328-1336" },
  Canhao2013: { pmid: "23551518", doi: "10.1111/ene.12136", au: ["Canhão P", "Abreu LF", "Ferro JM"], n: 7, title: "Safety of lumbar puncture in patients with cerebral venous thrombosis", j: "Eur J Neurol", y: 2013, v: "20", i: "7", p: "1075-80" },
  Brewer2013: { pmid: "23395926", doi: "10.1016/j.ajog.2013.02.015", au: ["Brewer J", "Owens MY", "Wallace K"], n: 8, title: "Posterior reversible encephalopathy syndrome in 46 of 47 patients with eclampsia", j: "Am J Obstet Gynecol", y: 2013, v: "208", i: "6", p: "468.e1-6" },
  Lindgren2020: { pmid: "32759191", doi: "10.1212/WNL.0000000000010577", au: ["Lindgren E", "Silvis SM", "Hiltunen S"], n: 30, title: "Acute symptomatic seizures in cerebral venous thrombosis", j: "Neurology", y: 2020, v: "95", i: "12", p: "e1706-e1715" },
  Davidson2014: { pmid: "24733305", doi: "10.1001/jamainternmed.2014.946", au: ["Davidson BL", "Verheijen S", "Lensing AW"], n: 8, title: "Bleeding risk of patients with acute venous thromboembolism taking nonsteroidal anti-inflammatory drugs or aspirin", j: "JAMA Intern Med", y: 2014, v: "174", i: "6", p: "947-53" },
  Mahe2006: { pmid: "17145598", au: ["Mahé I", "Bertrand N", "Drouet L"], n: 8, title: "Interaction between paracetamol and warfarin in patients: a double-blind, placebo-controlled, randomized study", j: "Haematologica", y: 2006, v: "91", i: "12", p: "1621-7" },
  Coutinho2015: { pmid: "26272383", doi: "10.1161/STROKEAHA.115.009843", au: ["Coutinho JM", "Zuurbier SM", "Gaartman AE"], n: 7, title: "Association Between Anemia and Cerebral Venous Thrombosis: Case-Control Study", j: "Stroke", y: 2015, v: "46", i: "10", p: "2735-40" },
  Stoffel2017: { pmid: "29032957", doi: "10.1016/S2352-3026(17)30182-5", au: ["Stoffel NU", "Cercamondi CI", "Brittenham G"], n: 8, title: "Iron absorption from oral iron supplements given on consecutive versus alternate days and as single morning doses versus twice-daily split dosing in iron-depleted women: two open-label, randomised controlled trials", j: "Lancet Haematol", y: 2017, v: "4", i: "11", p: "e524-e533" },
  Webb2005: { pmid: "15609057", doi: "10.1007/s00330-004-2583-y", au: ["Webb JA", "Thomsen HS", "Morcos SK"], n: 3, title: "The use of iodinated and gadolinium contrast media during pregnancy and lactation", j: "Eur Radiol", y: 2005, v: "15", i: "6", p: "1234-40" },
  KubikHuch2000: { pmid: "10924585", doi: "10.1148/radiology.216.2.r00au09555", au: ["Kubik-Huch RA", "Gottstein-Aalame NM", "Frenzel T"], n: 7, title: "Gadopentetate dimeglumine excretion into human breast milk during lactation", j: "Radiology", y: 2000, v: "216", i: "2", p: "555-8" },
  Lam2012: { pmid: "21880331", doi: "10.1016/j.jpeds.2011.06.050", au: ["Lam J", "Kelly L", "Ciszkowski C"], n: 9, title: "Central nervous system depression of neonates breastfed by mothers receiving oxycodone for postpartum analgesia", j: "J Pediatr", y: 2012, v: "160", i: "1", p: "33-7.e2" },
  Leffert2018: { pmid: "29099429", doi: "10.1213/ANE.0000000000002530", au: ["Leffert L", "Butwick A", "Carvalho B"], n: 17, title: "The Society for Obstetric Anesthesia and Perinatology Consensus Statement on the Anesthetic Management of Pregnant and Postpartum Women Receiving Thromboprophylaxis or Higher Dose Anticoagulants", j: "Anesth Analg", y: 2018, v: "126", i: "3", p: "928-944" },
  Baharoglu2016: { pmid: "27178479", doi: "10.1016/S0140-6736(16)30392-0", au: ["Baharoglu MI", "Cordonnier C", "Al-Shahi Salman R"], n: 13, title: "Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH): a randomised, open-label, phase 3 trial", j: "Lancet", y: 2016, v: "387", i: "10038", p: "2605-2613" },
  Sprigg2018: { pmid: "29778325", doi: "10.1016/S0140-6736(18)31033-X", au: ["Sprigg N", "Flaherty K", "Appleton JP"], n: 28, title: "Tranexamic acid for hyperacute primary IntraCerebral Haemorrhage (TICH-2): an international randomised, placebo-controlled, phase 3 superiority trial", j: "Lancet", y: 2018, v: "391", i: "10135", p: "2107-2115" },
  Patel2022: { pmid: "36242832", doi: "10.1016/j.seizure.2022.10.007", au: ["Patel J", "Tran QK", "Martinez S"], n: 5, title: "Utility of serum lactate on differential diagnosis of seizure-like activity: A systematic review and meta-analysis", j: "Seizure", y: 2022, v: "102", p: "134-142" },
  Chen2005: { pmid: "16157897", doi: "10.1212/01.wnl.0000178391.96957.d0", au: ["Chen DK", "So YT", "Fisher RS"], n: 3, title: "Use of serum prolactin in diagnosing epileptic seizures: report of the Therapeutics and Technology Assessment Subcommittee of the American Academy of Neurology", j: "Neurology", y: 2005, v: "65", i: "5", p: "668-75" },
  Kim2019: { pmid: "29768927", doi: "10.1177/0284185118776501", au: ["Kim SE", "Hong EP", "Kim HC"], n: 5, title: "Ultrasonographic optic nerve sheath diameter to detect increased intracranial pressure in adults: a meta-analysis", j: "Acta Radiol", y: 2019, v: "60", i: "2", p: "221-229" },
  Biswas2023: { pmid: "36919381", doi: "10.4274/jtgga.galenos.2022.2022-3-3", au: ["Biswas J", "Khatun N", "Bandyopadhyay R"], n: 7, title: "Optic nerve sheath diameter measurements using ultrasonography to diagnose raised intracranial pressure in preeclampsia: an observational study", j: "J Turk Ger Gynecol Assoc", y: 2023, v: "24", i: "1", p: "5-11" },
  Ducros2007: { pmid: "18025032", doi: "10.1093/brain/awm256", au: ["Ducros A", "Boukobza M", "Porcher R"], n: 6, title: "The clinical and radiological spectrum of reversible cerebral vasoconstriction syndrome. A prospective series of 67 patients", j: "Brain", y: 2007, v: "130", i: "Pt 12", p: "3091-101" },
  Greer2005: { pmid: "15811953", doi: "10.1182/blood-2005-02-0626", au: ["Greer IA", "Nelson-Piercy C"], n: 2, title: "Low-molecular-weight heparins for thromboprophylaxis and treatment of venous thromboembolism in pregnancy: a systematic review of safety and efficacy", j: "Blood", y: 2005, v: "106", i: "2", p: "401-7" },
  Ho2006: { pmid: "16606808", doi: "10.1001/archinte.166.7.729", au: ["Ho WK", "Hankey GJ", "Quinlan DJ"], n: 4, title: "Risk of recurrent venous thromboembolism in patients with common thrombophilia: a systematic review", j: "Arch Intern Med", y: 2006, v: "166", i: "7", p: "729-36" },
  Richter2001: { pmid: "11736885", doi: "10.1046/j.0306-5251.2001.01517.x", au: ["Richter C", "Sitzmann J", "Lang P"], n: 6, title: "Excretion of low molecular weight heparin in human milk", j: "Br J Clin Pharmacol", y: 2001, v: "52", i: "6", p: "708-10" },
  Massanga2027: { pmid: "43156436", doi: "10.1016/j.crwh.2026.e00875", au: ["Massanga E", "Solanki MV", "Mwagobele L"], n: 4, title: "Cerebral venous sinus thrombosis masquerading as late postpartum eclampsia: a case report", j: "Case Rep Womens Health", y: 2027, v: "53", p: "e00875" },
  Hellgren2003: { pmid: "12709915", doi: "10.1055/s-2003-38897", au: ["Hellgren M"], n: 1, title: "Hemostasis during normal pregnancy and puerperium", j: "Semin Thromb Hemost", y: 2003, v: "29", i: "2", p: "125-30" },
  VanVeen2011: { pmid: "21959588", doi: "10.1097/MBC.0b013e3283494b3c", au: ["van Veen JJ", "Maclean RM", "Hampton KK"], n: 7, title: "Protamine reversal of low molecular weight heparin: clinically effective?", j: "Blood Coagul Fibrinolysis", y: 2011, v: "22", i: "7", p: "565-70" },
  Katz1985: { pmid: "3840873", au: ["Katz M", "Kroll D", "Pak I"], n: 5, title: "Puerperal hypertension, stroke, and seizures after suppression of lactation with bromocriptine", j: "Obstet Gynecol", y: 1985, v: "66", i: "6", p: "822-4" },
  ACOG2020: { pmid: "32443079", doi: "10.1097/AOG.0000000000003891", au: [], n: 0, title: "Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin, Number 222", j: "Obstet Gynecol", y: 2020, v: "135", i: "6", p: "e237-e260" },
  ACOG2019: { pmid: "30575639", doi: "10.1097/AOG.0000000000003075", au: [], n: 0, title: "ACOG Committee Opinion No. 767: Emergent Therapy for Acute-Onset, Severe Hypertension During Pregnancy and the Postpartum Period", j: "Obstet Gynecol", y: 2019, v: "133", i: "2", p: "e174-e180" },
  Hauspurg2022: { pmid: "35177218", doi: "10.1016/j.ajog.2020.10.027", au: ["Hauspurg A", "Jeyabalan A"], n: 2, title: "Postpartum preeclampsia or eclampsia: defining its place and management among the hypertensive disorders of pregnancy", j: "Am J Obstet Gynecol", y: 2022, v: "226", i: "2S", p: "S1211-S1221" },
  Goldenberg2005: { pmid: "15809462", doi: "10.7326/0003-4819-142-7-200504050-00009", au: ["Goldenberg NA", "Jacobson L", "Manco-Johnson MJ"], n: 3, title: "Brief communication: duration of platelet dysfunction after a 7-day course of Ibuprofen", j: "Ann Intern Med", y: 2005, v: "142", i: "7", p: "506-9" },
  Wong2003: { pmid: "12576251", doi: "10.1016/s0029-7844(02)02727-8", au: ["Wong CA", "Scavone BM", "Dugan S"], n: 7, title: "Incidence of postpartum lumbosacral spine and lower extremity nerve injuries", j: "Obstet Gynecol", y: 2003, v: "101", i: "2", p: "279-88" },
  Sharma2010: { pmid: "19956935", doi: "10.1007/s00234-009-0632-6", au: ["Sharma A", "Whitesell RT", "Moran KJ"], n: 3, title: "Imaging pattern of intracranial hemorrhage in the setting of posterior reversible encephalopathy syndrome", j: "Neuroradiology", y: 2010, v: "52", i: "10", p: "855-63" },
  Tomson2018: { pmid: "29680205", doi: "10.1016/S1474-4422(18)30107-8", au: ["Tomson T", "Battino D", "Bonizzoni E"], n: 10, title: "Comparative risk of major congenital malformations with eight different antiepileptic drugs: a prospective cohort study of the EURAP registry", j: "Lancet Neurol", y: 2018, v: "17", i: "6", p: "530-538" }
},

orders: {
  resulted: ["ct-head", "poc-glucose", "cbc", "cmp", "coag", "fibrinogen", "ldh", "uric", "ua", "upcr", "lactate", "mg", "type-screen"],
  prefs: ["eeg", "cta-hn", "tx-mag-ecl", "ddimer", "mri-brain-wwo", "blood-patch", "ctv", "lp", "c-nsgy", "tx-nicardipine", "tx-lev", "hypercoag", "uds", "tx-enox", "upcr", "tx-protamine", "c-ob", "smear", "oph", "tx-dex", "c-anes", "tx-heparin", "nur-hob30", "mrv", "tx-acetazol"],
  sets: [
    { id: "s-ich", name: "Intracerebral hemorrhage on a blood thinner: reversal and blood pressure", items: ["tx-protamine", "tx-platelets", "tx-txa", "tx-nicardipine", "coag", "plt-fn", "type-screen", "cta-head", "art-line", "nur-npo", "nur-bedrest", "nur-neuro-q1h", "c-nsgy"] },
    { id: "s-ecl", name: "Preeclampsia and eclampsia after a birth (obstetrics)", items: ["tx-mag-ecl", "mg", "cbc", "cmp", "uric", "ldh", "upcr", "coag", "nur-bp-goal", "tx-labetalol", "tx-nifed", "nur-foley", "nur-io", "nur-seizure", "c-ob"] },
    { id: "s-pph", name: "Headache or seizure after a birth (neurology consult)", items: ["ctv", "cbc", "coag", "cmp", "acl", "b2gp1", "tx-lev", "tx-mivf", "nur-hob30", "nur-neuro-q1h", "nur-seizure", "nur-bp-goal", "c-nsgy", "c-nicu", "c-ob", "oph"] },
    { id: "s-pdph", name: "Headache after a dural puncture (obstetric anesthesia)", items: ["nur-flat", "tx-caffeine", "tx-ns", "tx-ibuprofen", "tx-apap", "tx-ondans", "blood-patch", "c-anes"] },
    { id: "s-young", name: "Stroke in the young, complete work-up", items: ["cta-hn", "mri-brain-wwo", "mra-neck-w", "vwmri", "carotid", "tte", "tee", "tcd-bubble", "holter", "ltm", "us-dvt", "mrv-pelvis", "hypercoag", "apla", "homocys", "mthfr", "jak2", "ana", "anca", "esr", "crp", "syph", "hiv", "lipid", "a1c", "uds", "lp", "angio-brain", "c-stroke", "c-cards", "c-heme", "rheum", "c-genetics"] },
    { id: "s-ac", name: "Anticoagulation at treatment dose (pharmacy protocol)", minPhase: 2, items: ["tx-enox", "cbc", "bmp", "coag", "antixa-hep", "tx-warfarin", "inr-daily", "c-pharm", "nur-neuro-q1h", "nur-discharge"] }
  ],
  items: I,
  extra: EXTRA
},

cost: {
  team: ["poc-glucose", "ecg", "cbc", "cmp", "coag", "fibrinogen", "ldh", "uric", "ua", "upcr", "lactate", "mg", "type-screen", "ct-head", "tx-mag-ecl", "c-rrt", "c-ob", "c-anes",
    "nur-hob30", "nur-seizure", "nur-fall", "nur-iv", "nur-foley", "swallow-screen", "ctv", "c-nrad", "smear", "hemolysis", "hcg-quant", "uds", "ddimer", "trop", "bnp", "crp", "tsh", "bcx", "acl", "b2gp1", "fvl", "pt20210",
    "c-nsgy", "c-nicu", "c-nir", "tx-enox", "tx-lev", "tx-mivf", "nur-neuro-q1h", "nur-bp-goal", "nur-io", "nur-tele", "nur-code", "capacity", "mri-brain-wwo", "mrv-w", "eeg", "oph", "nur-patch", "tx-apap", "c-pharm", "c-lact", "nur-bf",
    "tte", "us-dvt", "cxr-port", "protc", "prots", "at3", "ferritin", "tx-bowel", "tx-oxycod", "ct-head-d1", "ctv-d1", "eeg-d1", "na-serial", "c-sw", "c-peds", "ct-head-d2", "tx-warfarin", "c-heme", "c-pt", "c-ot", "nur-mobility", "nur-splint", "vf", "oct",
    "tx-iron", "inr-daily", "c-cm", "nur-discharge", "nur-driving", "nur-alertcard", "mri-m3", "apl-m3", "tx-lngiud", "eeg-m6", "lupus-m7", "tx-enox-next"],
  drg: "776", admission: "always",
  labels: { team: "every order of the real course, from the first CT to month 7, with the admission", core: "core orders; the hospital stay is the same and comes on top", reasonable: "" },
  ideal: {
    core: ["poc-glucose", "cbc", "cmp", "coag", "ct-head", "ctv", "c-nrad", "c-ob", "c-anes", "c-nsgy", "c-nicu", "tx-enox", "tx-lev", "tx-apap", "nur-hob30", "nur-seizure", "nur-fall", "nur-neuro-q1h", "nur-bp-goal", "nur-bf", "acl", "b2gp1", "oph", "c-pt", "tx-warfarin", "inr-daily", "ct-head-d1", "ct-head-d2", "vf", "apl-m3", "tx-lngiud", "nur-discharge", "nur-driving", "tx-enox-next"],
    reasonable: ["ecg", "upcr", "ldh", "fibrinogen", "mg", "tx-mag-ecl", "type-screen", "smear", "tx-mivf", "tx-bowel", "ferritin", "tx-iron", "mri-brain-wwo", "mrv-w", "eeg", "ctv-d1", "c-pharm", "c-lact", "c-peds", "c-heme", "c-ot", "c-sw", "c-cm", "oct", "mri-m3", "eeg-m6", "lupus-m7", "nur-alertcard"],
    deferred: ["fvl", "pt20210", "protc", "prots", "at3", "hypercoag", "tte", "us-dvt", "ddimer", "bnp", "eeg-d1", "c-neuropsych", "tx-rivarox"],
    steps: [
      "<b>The first ten minutes.</b> Is the headache better or worse lying down? What do the two optic discs look like? Which of the two legs is weaker, and is it still weak twenty minutes later? These questions cost nothing, and together they choose the scan.",
      "<b>The first hour.</b> One injection of contrast, timed for the arteries and then for the veins, and a call to neuroradiology with the examination in the first sentence. Blood count, clotting, creatinine, and two antiphospholipid tests before the first dose of heparin. MRI waits until the treatment runs.",
      "<b>The same hour.</b> Neurosurgery, neuro ICU and obstetrics in one call. Enoxaparin 1 mg/kg, levetiracetam, head of the bed up. Nothing that reverses, dries out, or pushes the blood pressure down.",
      "<b>Days 1 to 9.</b> A CT when she changes and one before warfarin, not one every morning. Sight and fields measured before she leaves. A tablet that fits with breastfeeding, five days of overlap, INR in range twice.",
      "<b>After that.</b> Second antibody sample after 12 weeks. No estrogen, and a written plan for the next pregnancy. No protein C, protein S or antithrombin in the weeks after a birth or on a blood thinner."
    ]
  },
  pearls: [
    "<b>The clot was on the first CT.</b> The sinus measured 72 HU at a hematocrit of 30%, which is 2.4 per point. Above 1.64 the sensitivity was 90% and the specificity 100%[@Canakci2021]. The second reading came two hours later and cost a phone call.",
    "<b>Ask for the veins by name.</b> An angiogram of the head and neck costs $377 at Medicare rates, with or without a pause for the veins. Without it the report would have said “normal arteries”, and the diagnosis would have waited for the MRI at 11:00.",
    "<b>Normal preeclampsia tests exclude little.</b> After a birth about one woman in four with preeclampsia has an abnormal blood test, and 20 to 40% reach a protein ratio of 0.30[@Hauspurg2022]. The panel was sent twice in nine hours. It could not carry the weight that was put on it.",
    "<b>D-dimer costs $10 and answers nothing this month.</b> In 150 women every value was above 500 ng/mL for the first three days after a birth. The usual cut-off works again about four weeks after it[@Epiney2005]. Hers came back twenty minutes after the scan had been read.",
    "<b>A clotting panel in the wrong week.</b> $192 at Medicare rates. Protein C, protein S and antithrombin cannot be read after a birth and on heparin. Factor V Leiden can, and changes nothing: one copy raises the odds of another clot 1.41 times (95% CI 1.14 to 1.75)[@Ho2006]. Two antiphospholipid tests for $102 can change the drug and the duration.",
    "<b>The treatment is the cheap part.</b> Fifteen injections of enoxaparin: $52. A month of warfarin: $2.62. The catheter costs $1,600 for the procedure alone, and in the only randomized trial 67% did well with it and 68% without it[@Coutinho2020].",
    "<b>A repeat scan needs a question.</b> Two of them, $107 each, changed what was done: “is it growing?” on Day 1, “may warfarin start?” on Day 2. A CT every morning would have added radiation and no decision.",
    "<b>More tests, later answer.</b> The order set “Stroke in the young, complete work-up” costs $9,848 at Medicare rates and $37,787 in charges. It contains the right pictures, somewhere among 33 orders. The set of the neurology consult costs $984."
  ],
  caveat: "Medicare: CMS laboratory and physician fee schedules 2026 and Part B drug limits, without geographic adjustment, and the FY2026 inpatient payment for the admission: $4,764 for a group of women who stay 2.4 days on average. She stayed nine. Charges: CMS national averages, 2024. Neither is what a patient pays. Clinic visits and home therapy are not counted. *At least one item has no published charge."
}
});
})();
