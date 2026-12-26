/* Orders of the cord case: every result, reply and treatment that differs from the catalog. Facts: dossiers/cord.facts.md (section 13 lists the values first written here).
   Phase rule. Before phase 4 a text may say "vessels behind the cord" (from phase 2) but never names the disease, and it cites no paper whose title does.
   A meaning that names it sits in interp.means with a neutral twin in interp.pre, which the engine shows until the last phase.
   The MR angiogram and the catheter angiograms open their images by themselves as soon as the studies "mra" and "dsa" exist (functions study and pics). */
(function(){
const PACK = (window.PACKS || {}).cord || {}, STUDIES = PACK.studies || {}, IMAGES = PACK.images || {};
/* the viewer lists its finding titles as soon as the report is read (phase 2), and "flow void" is on the spoiler list of the case */
Object.keys(STUDIES).forEach(k => (STUDIES[k].findings || []).forEach(f => { f.t = f.t.replace(/^Flow voids behind/, "Dark vessels behind"); }));
const study = k => STUDIES[k] ? { viewer: k } : {};                                       // a viewer only for a study that exists
const pics = re => Object.keys(IMAGES).filter(k => re.test(k));                           // key images that exist
const priced = id => { const c = ((window.CATALOG || {}).items || []).find(x => x.id === id) || {}; return { med: c.med, chg: c.chg, cpt: c.cpt, basis: c.basis }; };
const I = {};                                                                             // id -> order
const AM = "Day 0 · 05:30", LAB = { rphase: 2, when: "Day 0 · 17:00" }, FAX = { rphase: 2, when: "Day −11, faxed Day 0 · 12:15" };
const REAL = " (In the real course this was not given, and the rest of the chart follows the real course.)";
/* the same study under another name: copies value, phase, time and evidence, and takes over what differs */
const like = (id, over) => { const o = Object.assign({}, I[id], over); o.interp = Object.assign({}, I[id].interp, over.interp); if (over.result) o.result = over.result.only ? Object.assign({}, over.result, { only: undefined }) : Object.assign({}, I[id].result, over.result); return o; };

/* ================================================================== bedside */
Object.assign(I, {
"poc-glucose": { value: "reasonable", when: "Day 0 · 08:10",
  result: { rows: [["Glucose", "218 mg/dL", "70–139 (random)", "H"], ["Last night, 22:55", "241 mg/dL", "70–139 (random)", "H"]] },
  interp: { here: "He has no diabetes. Four grams of methylprednisolone did this, and it should settle within 24 to 48 hours of the last dose. Check before meals and at bedtime until then." } },
"ecg": { value: "reasonable", when: "Day 0 · 10:30",
  result: { rows: [["Rhythm", "Sinus rhythm, 76 bpm", "60–100"], ["PR interval", "168 ms", "120–200"], ["QRS duration", "94 ms", "< 120"], ["QTc (Bazett)", "424 ms", "< 450"], ["Axis", "Normal"], ["ST segments and T waves", "No acute change"]],
    trace: { type: "ecg", opts: { rate: 76, qtc: 424 } } },
  interp: { here: "Normal. It says nothing about the legs, but anesthesia will want one before any procedure." } },
"orthostatics": { value: "reasonable", when: "Day 0 · 10:20",
  result: { rows: [["Lying, 5 min", "148/86 mmHg, 78 bpm"], ["Sitting with support, 3 min", "142/84 mmHg, 82 bpm", "Fall < 20 systolic, < 10 diastolic"], ["Standing", "Not possible: both knees give way"], ["Symptoms", "None"]] },
  interp: { here: "The nerves that tighten the vessels of the belly and the legs leave the cord from T6 down, so he could lose pressure when he sits up. Today he does not. Repeat it after every change of treatment, and the first time he goes into a chair." } },
"bp-arms": { value: "reasonable", when: "Day 0 · 10:05", ev: ["e_no_pulse_diff"],
  result: { rows: [["Right arm", "148/86 mmHg"], ["Left arm", "144/84 mmHg", "Difference < 15 mmHg systolic"]] },
  interp: { here: "No difference. A tear of the aorta can take away the legs, but it does so within minutes and usually with pain." } },
"bladder-scan": { value: "core", when: "Day 0 · 10:40", ev: ["e_pvr_high"],
  result: { rows: [["Voided just before", "90 mL"], ["Post-void residual", "640 mL", "< 100 mL", "H"], ["Voided during the night", "450 mL in five voids of 70 to 110 mL"]] },
  interp: { means: "Urologists speak of chronic retention above 300 mL, found on two occasions over six months[@Stoffel2017]. With weak legs or a numb saddle, a large residual means the cord or the cauda equina until shown otherwise.",
    here: "The chart says “voiding”. Those five small voids were the overflow of a full bladder. Catheter now: it drains 690 mL." } },
"fvc-nif": { value: "low", when: "Day 0 · 10:35",
  result: { rows: [["Forced vital capacity", "4.2 L (46 mL/kg)", "> 80% predicted"], ["Maximal inspiratory pressure (NIF)", "−88 cmH₂O", "More negative than −80"], ["Maximal expiratory pressure", "104 cmH₂O", "> 80"], ["Mask seal", "Good"]] },
  interp: { here: "Normal, as a strong cough and a count to 38 on one breath already said. The lesion starts at T6 and the diaphragm is driven from C3 to C5. Repeat it only if the numb level climbs." } },
"capacity": { value: "reasonable", interp: { here: "A clear mind, even after four grams of steroid and three hours of sleep. He can weigh a treatment himself, and he names Diane as his health care agent." } },

/* ================================================================== blood count and clotting */
"cbc": { value: "core", when: AM,
  result: { rows: [["WBC", "17.0 ×10³/µL", "4.0–11.0", "H"], ["Hemoglobin", "14.6 g/dL", "13.5–17.5"], ["Hematocrit", "43.2%", "41–53"], ["MCV", "90 fL", "80–100"], ["Platelets", "268 ×10³/µL", "150–400"], ["Neutrophils", "89%", "40–75", "H"], ["Lymphocytes", "7%", "20–45", "L"], ["Monocytes", "4%", "2–10"], ["Eosinophils", "0%", "0–6"]] },
  interp: { here: "Steroids release white cells from the vessel walls into the blood: 7.4 on Day −12, before the first dose, and 17.0 now. He has no fever. The count alone is no sign of infection." } },
"smear": { value: "low", when: "Day 0 · 10:20",
  result: { rows: [["Red cells", "Normal size and color; no schistocytes"], ["White cells", "Many mature neutrophils; no bands, no toxic granules, no blasts", "", "A"], ["Platelets", "Adequate number, normal size"]] },
  interp: { here: "The pattern of steroids: many mature cells and nothing immature." } },
"retic": { value: "low", interp: { here: "He has no anemia, so there is nothing to explain." } },
"coag": { value: "core", when: AM,
  result: { rows: [["PT", "12.1 s", "11.5–14.5"], ["INR", "1.0", "0.9–1.1"], ["PTT", "28 s", "25–37"]] },
  interp: { here: "Normal. You need it before a puncture of an artery and before any operation near the cord." } },
"ddimer": { value: "low", when: "Day 0 · 11:00",
  result: { rows: [["D-dimer", "1.10 µg/mL FEU", "< 0.50 (age-adjusted < 0.64)", "H"]] },
  interp: { here: "Raised, as in most people who have spent a week in bed. It cannot tell a clot from an illness. If a calf swells or his oxygen falls, go straight to ultrasound or CT." } },
"type-screen": { value: "core",
  result: { rows: [["ABO and Rh", "A positive"], ["Antibody screen", "Negative", "Negative"]] },
  interp: { here: "Negative screen, so blood can be ready within minutes. Worth sending as soon as an operation is on the table." } },
"apla": Object.assign({ value: "low", interp: { here: "Negative. These antibodies cause clots, and a clot in an artery of the cord takes the legs in hours." } }, LAB),
"hypercoag": { value: "low", interp: { here: "No scan has shown a clot, in the cord or anywhere else. An inherited clotting disorder would have to block something first." } },

/* ================================================================== chemistry */
"bmp": { value: "core", when: AM,
  result: { rows: [["Sodium", "138 mmol/L", "135–145"], ["Potassium", "3.9 mmol/L", "3.5–5.1"], ["Chloride", "101 mmol/L", "98–107"], ["CO₂", "26 mmol/L", "22–29"], ["BUN", "24 mg/dL", "7–20", "H"], ["Creatinine", "0.9 mg/dL", "0.70–1.30"], ["eGFR (CKD-EPI 2021)", "95 mL/min/1.73 m²", "> 60"], ["Glucose", "212 mg/dL", "70–99 (fasting)", "H"], ["Calcium", "9.1 mg/dL", "8.6–10.3"], ["Anion gap", "11 mmol/L", "8–16"]] },
  interp: { here: "Creatinine 0.9 clears him for contrast. The sugar and the high urea belong to the steroid, which breaks down protein and blocks insulin." } },
"lft": { value: "low", when: AM,
  result: { rows: [["Total protein", "6.7 g/dL", "6.0–8.3"], ["Albumin", "3.9 g/dL", "3.5–5.0"], ["AST", "22 U/L", "10–40"], ["ALT", "31 U/L", "7–45"], ["Alkaline phosphatase", "61 U/L", "35–115"], ["Total bilirubin", "0.7 mg/dL", "0.2–1.2"], ["Direct bilirubin", "0.1 mg/dL", "0.0–0.3"]] },
  interp: { here: "Normal. It matters only if a drug that needs the liver is planned." } },
"a1c": { value: "reasonable", when: AM,
  result: { rows: [["Hemoglobin A1c", "5.9%", "< 5.7", "H"]] },
  interp: { here: "Just above normal: prediabetes at most. The 212 of this morning is the steroid. His own doctor can repeat it in three months." } },
"insulin-cpep": { value: "low", when: AM,
  result: { rows: [["Insulin", "38 µIU/mL", "2–25", "H"], ["C-peptide", "6.4 ng/mL", "0.8–3.9", "H"], ["Proinsulin", "16 pmol/L", "< 18"], ["Glucose, same tube", "212 mg/dL", "", "H"]] },
  interp: { here: "High sugar with high insulin: steroids make the body deaf to it. There is nothing here to treat beyond the next two days." } },
"cortisol": { value: "low", rphase: 3, when: "Day 1 · 06:10",
  result: { rows: [["Cortisol, 06:10", "0.9 µg/dL", "6.0–18.4", "L"]] },
  interp: { means: "After a steroid the body’s own production pauses. How long depends on the duration: in studies of asthma 1.4% (95% CI 0.3 to 7.4) had adrenal insufficiency after less than 28 days of treatment, and 27.4% after more than a year[@Broersen2015].",
    here: "Low a day and a half after the last gram, as expected. He is well and his blood pressure is normal. Treating the number would put him back on the drug that took his legs." } },
"acth": { value: "low", rphase: 3, when: "Day 1 · 06:10",
  result: { rows: [["ACTH, morning", "< 5 pg/mL", "7–63", "L"]] },
  interp: { here: "Low for the same reason as the cortisol. It comes back on its own after four days of treatment." } },
"acth-stim": { value: "low", rphase: 3, when: "Day 1 · 07:10",
  result: { rows: [["Cortisol, baseline", "0.9 µg/dL", "", "L"], ["Cortisol, 30 min", "15.1 µg/dL", "≥ 18 (newer assays ≥ 14–15)"], ["Cortisol, 60 min", "19.2 µg/dL", "≥ 18 (newer assays ≥ 14–15)"]] },
  interp: { here: "The gland answers when it is asked. After a four-day course he needs no steroid cover for a procedure." } },
"esr": { value: "reasonable", when: AM, ev: ["lab_inflam_normal"],
  result: { rows: [["ESR", "14 mm/h", "< 20 (rises with age)"]] },
  interp: { here: "Normal, with one caution: four grams of steroid can hide inflammation." } },
"crp": { value: "reasonable", when: AM, ev: ["lab_inflam_normal"],
  result: { rows: [["CRP", "3.0 mg/L", "< 5.0"]] },
  interp: { here: "Normal. With no fever and a spine that is not tender it makes an abscess unlikely, although steroids blunt it." } },
"pct": { value: "low", when: "Day 0 · 11:30", ev: ["lab_inflam_normal"],
  result: { rows: [["Procalcitonin", "0.05 ng/mL", "< 0.10"]] },
  interp: { here: "Normal. The white count of 17 is the steroid." } },
"tsh": { value: "low", when: AM, result: { rows: [["TSH", "1.80 mIU/L", "0.45–4.50"]] },
  interp: { here: "Normal. A slow thyroid can weaken the thighs, but it slows the knee jerks and his are brisk." } },
"ck": { value: "low", when: AM, result: { rows: [["Creatine kinase", "96 U/L", "40–300"]] },
  interp: { here: "Normal. Neither his muscles nor his statin explain the legs." } },
"spep": Object.assign({ value: "low", result: { rows: [["Total protein", "6.7 g/dL", "6.0–8.3"], ["Albumin", "3.9 g/dL", "3.5–5.0"], ["Alpha-1 and alpha-2 globulins", "0.3 and 0.8 g/dL", "0.1–0.3 and 0.5–1.0"], ["Beta globulin", "0.8 g/dL", "0.6–1.2"], ["Gamma globulin", "0.9 g/dL", "0.7–1.6"], ["Monoclonal band", "None", "None"]] },
  interp: { here: "No band. It would matter for a disease of the nerves or for a myeloma that presses on the cord, and the MRI shows no compression." } }, LAB),
"ace": Object.assign({ value: "low", ev: ["lab_ace_normal"], result: { rows: [["ACE", "38 U/L", "16–85"]] },
  interp: { means: "In a county-wide study a high ACE found 41.4% of people with sarcoidosis (95% CI 35.3 to 47.8), and 89.9% of people without it had a normal one[@Ungprasert2016].",
    here: "Normal, and he takes lisinopril, which lowers it. The number cannot exclude sarcoidosis. A chest CT and the way the cord takes up contrast say more." } }, LAB),

/* ================================================================== vitamins and metals */
"b12": Object.assign({ value: "reasonable", ev: ["lab_b12_normal"], result: { rows: [["Vitamin B12", "480 pg/mL", "232–1,245"]] },
  interp: { here: "Normal. B12 deficiency numbs the feet and stiffens the legs, but it does not come in steps after lifting and it does not empty the saddle of feeling." } }, LAB),
"mma": Object.assign({ value: "reasonable", ev: ["lab_mma_normal"], result: { rows: [["Methylmalonic acid", "0.18 µmol/L", "< 0.40"]] },
  interp: { here: "Normal. It closes the question that a borderline B12 would leave open." } }, LAB),
"homocys": Object.assign({ value: "low", ev: ["lab_mma_normal"], result: { rows: [["Homocysteine", "10 µmol/L", "< 15"]] },
  interp: { here: "Normal. It asks the same question as methylmalonic acid; one of the two is enough." } }, LAB),
"folate": Object.assign({ value: "low", result: { rows: [["Folate, serum", "12 ng/mL", "> 5.9"]] }, interp: { here: "Normal. He eats pot roast and drinks little." } }, LAB),
"copper": Object.assign({ value: "reasonable", ev: ["lab_cu_normal"], result: { rows: [["Copper, serum", "108 µg/dL", "70–140"], ["Ceruloplasmin", "28 mg/dL", "18–36"]] },
  interp: { means: "In 13 people with a cord disease from copper deficiency all had a gait problem from lost position sense and stiff legs, much like B12 deficiency[@Kumar2004]. It is rare, and it can be stopped with tablets.",
    here: "Normal. He has the numb feet and the stiff knees of this disease, but no stomach surgery, no zinc and no denture cream." } }, LAB),
"zinc": Object.assign({ value: "low", result: { rows: [["Zinc, serum", "84 µg/dL", "60–120"]] }, interp: { here: "Normal. It explains a low copper, and his copper is not low." } }, LAB),
"vite": Object.assign({ value: "low", result: { rows: [["Vitamin E (alpha-tocopherol)", "11.2 mg/L", "5.5–17.0"], ["Ratio to total lipids", "Normal", "> 0.8 mg/g"]] }, interp: { here: "Normal. Deficiency takes years of poor fat absorption and brings ataxia, not a full bladder." } }, LAB),

/* ================================================================== urine */
"ua": { value: "reasonable", when: "Day 0 · 11:30",
  result: { rows: [["Specific gravity", "1.018", "1.005–1.030"], ["pH", "6.0", "5.0–8.0"], ["Protein", "Negative", "Negative"], ["Glucose", "2+", "Negative", "A"], ["Ketones", "Negative", "Negative"], ["Leukocyte esterase", "Negative", "Negative"], ["Nitrite", "Negative", "Negative"], ["White cells", "2 per field", "0–5"]] },
  interp: { here: "Taken from the new catheter. The sugar spills over from a blood glucose above 200. No sign of infection, in spite of weeks of a bladder that did not empty." } },
"ucx": { value: "low", rphase: 4, when: "Day 2 · 11:00", result: { rows: [["Culture", "No growth", "No growth"]] },
  interp: { means: "Bacteria without symptoms are common in people with a catheter or a cord injury, and guidelines advise against looking for them or treating them[@Nicolle2019].", here: "No fever and a clean urinalysis. The culture had no question to answer." } },

/* ================================================================== antibodies */
"ana": Object.assign({ value: "low", ev: ["lab_ana_neg"], result: { rows: [["ANA (HEp-2 IFA)", "Negative", "Negative at 1:80"]] },
  interp: { means: "At 1:80 the test is positive in 13.3% of healthy people, at 1:160 in 5.0%[@Tan1997]. It helps only when the rest of the patient suggests lupus or a related disease.", here: "Negative. No rash, no mouth ulcers, no swollen joints, no dry eyes. It needs no panel behind it." } }, LAB),
"dsdna": Object.assign({ value: "low", ev: ["lab_ana_neg"], interp: { here: "Negative, like the ANA. Lupus of the cord as a first sign in a man of 64 would be a rarity." } }, LAB),
"ena": Object.assign({ value: "low", ev: ["lab_ana_neg"], interp: { here: "Negative. SSA can travel with the antibody disease the team suspects, which is why people send it. It would not change what you do today." } }, LAB),
"ssa-ssb": Object.assign({ value: "low", ev: ["lab_ana_neg"], interp: { here: "Negative, and he has no dry eyes or mouth." } }, LAB),
"hla-b51": { value: "low", rphase: 4, when: "Day 7", interp: { here: "Behçet disease inflames the cord in younger adults who have ulcers of the mouth and genitals. He has never had one." } },
"aqp4": { value: "reasonable", tat: "In-house, 2 days", rphase: 4, when: "Day 2 · 10:05", ev: ["lab_aqp4_neg"],
  result: { rows: [["AQP4-IgG, in-house cell-based assay (drawn Day 0)", "Negative", "Negative"], ["AQP4-IgG, outside reference laboratory (drawn Day −11)", "Negative, reported Day 4", "Negative"]] },
  interp: { means: "A cell-based assay finds about 76% of people with neuromyelitis optica (95% CI 67 to 82) and is negative in 99% of the others[@RuizGaviria2015]. So a positive test nearly settles it, and a negative one does not fully exclude it.",
    here: "Right to send, wrong to wait for. When the answer came he was on the operating table." } },
"mog": { value: "reasonable", tat: "In-house, 2 days", rphase: 4, when: "Day 2 · 10:05", ev: ["lab_mog_neg"],
  result: { rows: [["MOG-IgG1, in-house cell-based assay (drawn Day 0)", "Negative (< 1:20)", "< 1:20"], ["MOG-IgG1, outside reference laboratory (drawn Day −11)", "Negative, reported Day 4", "< 1:20"]] },
  interp: { means: "MOG antibody disease of the cord is long in 79% of cases (37 of 47) and reaches the conus more often than AQP4 disease[@Dubey2019].",
    here: "The conus lesion made it a fair test. The age, the three cells and the nine months did not." } },
"pnp-serum": { value: "low", rphase: 4, when: "Day 9", ev: ["lab_paraneo_neg"],
  interp: { means: "In 31 people with a cord disease caused by a distant cancer, 14 had a long lesion and 15 a signal along tracts or gray matter. The cord fell ill before the cancer was found in 18, by a median of 12 months[@Flanagan2011].",
    here: "It can creep on for months and brighten a long stretch of cord, so the thought is fair. It does not come and go with ladders and beer. The result came back on the day he left for rehabilitation." } },
"nfl": { value: "low", rphase: 4, when: "Day 6", result: { rows: [["Neurofilament light chain, serum", "118 pg/mL", "Within range for age", "H"], ["Z-score for age and BMI", "+3.4", "< +1.5", "H"]] },
  interp: { here: "High: nerve fibers are being lost. It measures the damage and is silent about the cause." } },
"gfap-blood": { value: "low", interp: { here: "A blood test for head injury. He has not hit his head." } },

/* ================================================================== infection */
"hiv": Object.assign({ value: "reasonable", ev: ["lab_hiv_neg"], interp: { here: "Nonreactive. Cheap, treatable, and worth one question in every unexplained disease of the cord." } }, LAB),
"syph": Object.assign({ value: "reasonable", ev: ["lab_rpr_neg"], interp: { here: "Nonreactive. That closes syphilis of the cord at any stage." } }, LAB),
"rpr": Object.assign({ value: "low", ev: ["lab_rpr_neg"], interp: { here: "Nonreactive. The treponemal test already gave the better answer." } }, LAB),
"htlv": Object.assign({ value: "low", ev: ["lab_htlv_neg"], interp: { here: "Nonreactive. The virus stiffens the legs slowly and troubles the bladder, but it comes with a birthplace, a family or a transfusion, and he has none of these." } }, LAB),
"hbv": Object.assign({ value: "low", interp: { here: "The test to send before rituximab. The better question is whether he needs rituximab." } }, LAB),
"hcv": Object.assign({ value: "low", interp: { here: "Nonreactive. Every adult should have it once; it has no part in this illness." } }, LAB),
"lyme": Object.assign({ value: "low", interp: { here: "Negative. No tick, no rash, no facial palsy, and three cells in the spinal fluid." } }, LAB),
"qft": { value: "timing", rphase: 4, when: "Day 3 · 09:00",
  result: { rows: [["TB antigen minus nil", "0.01 IU/mL", "< 0.35"], ["Mitogen minus nil", "0.31 IU/mL", "≥ 0.50", "L"], ["Interpretation", "Indeterminate", "Negative", "A"]] },
  interp: { here: "It belongs to the day someone plans long immune suppression. High-dose steroids weakened the control sample, so nothing can be read from it. By the time it came back the plan was gone." } },
"tb-sputum": { value: "low", result: { given: false, text: "Not done. No cough, no sputum, clear lungs." }, interp: { here: "Tuberculosis reaches the cord through a vertebra or the meninges. His bones are intact and his spinal fluid holds three cells and a normal glucose." } },
"bcx": { value: "low", rphase: 4, when: "Day 5", interp: { here: "Ordered because of the white count. He has no fever, no tender spine and a CRP of 3." } },
"psa": Object.assign({ value: "low", result: { rows: [["PSA, total", "1.4 ng/mL", "< 4.0"]] }, interp: { here: "Normal, with a soft gland of about 30 mL. The slow stream was put down to the prostate. The numb saddle and the lost erections were not on that list." } }, LAB),
"gen-hsp": { value: "low", rphase: 4, when: "Week 6", interp: { here: "He climbed ladders at 63, and his mother walks the mall at 88. A numb level on the trunk and a bladder that does not empty are not this disease." } }
});
/* the full chemistry panel is the basic panel plus the liver tests */
I.cmp = { value: "low", when: AM, result: { rows: I.bmp.result.rows.concat(I.lft.result.rows.slice(0, 6)) }, interp: { here: "The basic panel of this morning plus normal liver tests." } };

/* ================================================================== spinal fluid: done outside on Day −11 */
Object.assign(I, {
"lp": { value: "reasonable", when: "Day −11 · 10:15",
  result: { rows: [["Where", "Community hospital, before any steroid"], ["Position", "Left lateral, legs relaxed"], ["Needle", "22 G, L3-L4, one pass"], ["Opening pressure", "17 cm H₂O", "10–25"], ["Appearance", "Clear, colorless"], ["Complications", "None written down"]] },
  interp: { here: "Reasonable for a suspected myelitis, and done in the right order, before the steroids. “None written down” is not the same as none. Ask him how the next morning went." } },
"csf-cells": { value: "reasonable", when: "Day −11 · 10:15", ev: ["csf_acellular"],
  result: { rows: [["WBC", "3 /µL", "0–5"], ["Lymphocytes", "90%"], ["Monocytes", "10%"], ["Neutrophils", "0%", "0–6"], ["RBC", "2 /µL", "0"], ["Color and clarity", "Colorless, clear"]] },
  interp: { here: "Three cells, a week before the first steroid could have cleared any away. A long stretch of inflamed cord usually brings more. It is a point against, not a proof." } },
"csf-prot": { value: "reasonable", when: "Day −11 · 10:15", ev: ["csf_protein_high"],
  result: { rows: [["Protein, CSF", "74 mg/dL", "15–45", "H"]] },
  interp: { here: "High protein with no cells means that fluid leaks out of a sick cord or its vessels, or that flow is blocked. It does not mean inflammation, although it is often read that way." } },
"csf-glu": { value: "reasonable", when: "Day −11 · 10:15",
  result: { rows: [["Glucose, CSF", "64 mg/dL", "40–70"], ["Glucose, serum, same hour", "104 mg/dL", "70–139 (random)"], ["CSF/serum ratio", "0.62", "> 0.60"]] },
  interp: { here: "Normal. It argues against tuberculosis, fungi and cancer cells in the fluid. The blood glucose was 104 before the steroids." } },
"csf-gram": { value: "reasonable", when: "Day −11 · 10:15",
  result: { rows: [["Gram stain", "No organisms, no white cells", "No organisms"], ["Culture", "No growth at 5 days", "No growth"]] },
  interp: { here: "Negative, as expected without fever and with three cells." } },
"ocb": { value: "reasonable", when: "Day −11 · 10:15", ev: ["csf_no_ocb"],
  result: { rows: [["Bands in CSF", "0", "0–1"], ["Bands in serum", "0"], ["Pattern", "Type 1, normal", "Type 1 (or type 4)"]] },
  interp: { here: "None. That counts against multiple sclerosis. It hardly helps between the antibody diseases: only 1 of 38 people with MOG myelitis had bands[@Dubey2019]." } },
"iggi": Object.assign({ value: "low",
  result: { rows: [["IgG index", "0.52", "≤ 0.70"], ["Albumin quotient", "11.2 × 10⁻³", "< 7–9 × 10⁻³ (rises with age)", "H"]] },
  interp: { here: "The index is normal: nobody is making antibodies inside. The albumin quotient is high: the barrier leaks. It says the same as the protein." } }, FAX),
"csf-cyto": Object.assign({ value: "low",
  result: { text: "SPECIMEN: Cerebrospinal fluid, 8 mL, cytospin.\nDIAGNOSIS: No malignant cells. Rare lymphocytes and monocytes." },
  interp: { here: "Negative, and taken before the steroids, which can make lymphoma cells vanish. One clean sample does not exclude cancer in the meninges, but nothing else points there." } }, FAX),
"csf-vdrl": Object.assign({ value: "low", ev: ["lab_rpr_neg"], interp: { here: "Nonreactive. The blood test for syphilis is the better first question." } }, FAX),
"csf-hsv": Object.assign({ value: "low", interp: { here: "Not detected. No fever, no rash, no pain and no cells." } }, FAX),
"csf-vzv": Object.assign({ value: "low", interp: { here: "Not detected. Zoster of the cord comes days to weeks after a rash in a band. He has had none." } }, FAX),

"lp-fluoro": { value: "harm", when: "Day 0 · 15:30",
  alert: { level: "caution", text: "Radiology asks what a second puncture would change. The first one had 3 cells, no bands, and negative cultures, PCR and cytology. The morning after it he went from a cane to a walker. A puncture lowers the pressure of the fluid around the cord, and in some diseases of the cord that is followed by a step down." },
  result: { text: "TECHNIQUE: Prone, 22 G needle at L3-L4 under X-ray, one pass. Turned to the left side for the pressure.\nRESULT: Opening pressure 18 cm H₂O. Clear. 2 white cells, protein 78 mg/dL, glucose normal for his blood sugar.\nCOMPLICATIONS: None during the puncture. At 06:30 the next morning he can no longer slide his heels. Hip flexion is 1 on both sides, from 2, and it stays there for two days.\nNOTE: The fluid says what it said on Day −11. (In the real course there was no second puncture, and the rest of the chart follows the real course.)" },
  interp: { pre: { means: "Repeat a puncture for a question the first one left open: new fever, new headache, cells that need a second look for cancer." },
    means: "In case reports, steroids and lumbar punctures are among the triggers named most often when a spinal dural fistula suddenly gets worse[@Alhendawy2021]. The fall in fluid pressure may let the swollen veins fill further; that is an explanation, not a proven mechanism.",
    here: "The first puncture answered the question and cost him the cane. The second one could only confirm it." } }
});
/* tests that would need new fluid */
Object.entries({
  "kflc": "It asks the same question as the oligoclonal bands, and those are negative.",
  "csf-mbp": "It rises with any fresh damage to white matter and names no cause.",
  "csf-flow": "It looks for lymphoma. The cytology from before the steroids was clean; after four grams the test would be close to worthless.",
  "csf-me": "Cultures and the PCR tests for HSV and VZV were negative on Day −11, and he has no fever.",
  "csf-htlv": "A blood test comes first. If that is negative, the fluid adds nothing.",
  "csf-ace": "It misses most cases of sarcoidosis in the nervous system and should not decide anything.",
  "csf-afb": "A normal glucose and three cells make tuberculosis very unlikely.",
  "csf-tbpcr": "A normal glucose and three cells make tuberculosis very unlikely.",
  "csf-aqp4": "Blood is the better sample, and it has been sent twice.",
  "csf-mog": "Worth it only when the picture is typical and the blood is negative. His picture is not typical.",
  "csf-pnp": "The blood panel comes first, and even that is a long shot.",
  "csf-nfl": "The blood test gives nearly the same answer without a needle."
}).forEach(([id, here]) => { I[id] = { value: "low", result: { given: false, text: "Not done. There is no spinal fluid here. The community hospital throws leftover fluid away after a week, and the puncture was on Day −11. It would take a second one." }, interp: { here } }; });

/* ================================================================== the spine: one set of findings, used by every study that shows them */
const F = {
  cord: "Cord: the center is bright from T6 to the tip of the conus at L1, 175 mm, about two thirds of the cross-section. A thin dark rim is spared at the edge. Slight swelling.",
  vein: "Behind the cord: dark, winding dots and curves of 1 to 2 mm from T7 to T12, faint at T6, none above T6 or below L1. They are vessels. A few thinner ones lie in front, T10 to L1.",
  left: "One of them, 1.7 mm wide, enters through the left T8 root sleeve and runs to the back of the cord.",
  gd: "After contrast: patchy uptake in the cord from T7 to T11 that skips one segment, T9 (19 mm). The vessels take up contrast too. None along the back surface of the cord or around its central canal.",
  comp: "No epidural collection. Nothing presses on the cord. Small right disc protrusion at T5-T6.",
  lum: "Moderate canal stenosis at L4-L5 with fluid still visible around the roots, mild at L3-L4. The conus ends at L1.",
  neck: "Neck: normal cord. Shallow disc ridges at C5-C6 and C6-C7 that do not touch it.",
  ribs: "Old, healed fractures of the left eighth and ninth ribs."
};
const rep = (tech, comp, find, imp, more) => `TECHNIQUE: ${tech}\nCOMPARISON: ${comp}\nFINDINGS:\n- ${find.join("\n- ")}\n${more ? more + "\n" : ""}IMPRESSION:\n- ${imp.join("\n- ")}`;
const LOOKED = ["mri_flow_voids", "mri_missing_piece", "mri_dark_rim", "mri_central", "mri_no_trident", "mri_long_signal", "mri_conus", "mri_enhance", "mri_no_compress", "mri_lss"];
const PLAIN = LOOKED.filter(f => !/missing_piece|enhance|trident/.test(f));                 // a study without contrast
const VESSELS = { means: "In one center all 53 people with a spinal dural fistula had visible vessels on T2 and 48 of 50 had a bright cord, down to the conus in 85% of them[@Lindenholz2014]. An older series saw the vessels in only 45%[@Gilbertson1995], so thin slices and a reader who looks for them matter. A skipped segment, the missing-piece sign, was seen in 19 of 44 patients whose cord took up contrast and in none of 144 with other cord diseases[@Zalewski2018a].",
  pre: { means: "Vessels on the surface of a normal cord are too thin to stand out on MRI. Follow the bright fluid behind the cord from top to bottom on thin sagittal T2 images, and count what lies in it." } };

Object.assign(I, {
/* ---------- the outside study: first the paper, then the pictures */
"mri-spine-wwo": { value: "core", when: "Day −12 · 16:40", abn: true, ev: ["mri_long_signal", "mri_conus", "mri_enhance", "mri_no_compress", "mri_lss"],
  result: { text: "Outside report, received on paper. The images could not be sent.\nCLINICAL INFORMATION: Weak legs for two days after lifting at work. Compression?\nTECHNIQUE: Whole spine, sagittal and axial T2 and T1, sagittal and axial T1 after gadolinium.\nFINDINGS: Abnormal increased T2 signal in the spinal cord from T6 to the conus medullaris with mild expansion. Patchy intramedullary enhancement. Cervical cord normal. No epidural collection or cord compression. Moderate L4-L5 central canal stenosis.\nIMPRESSION:\n- Longitudinally extensive transverse myelitis, T6 to conus. Correlate with AQP4 and MOG antibodies.\n- Moderate L4-L5 stenosis." },
  interp: { means: "“Longitudinally extensive” means three vertebral segments or more. It describes a length, not a cause: neuromyelitis optica, MOG antibody disease, sarcoidosis, tumor and diseases of the vessels can all look like this.",
    here: "This is a report, not a scan. The question on the request was compression after two days of weakness, and the answer fits that question. It does not say what the space around the cord looks like. Nobody in this hospital has seen the pictures." } },
"disc": { value: "core", rphase: 2, when: "Day 0 · 13:30 (scanned on Day −12)", look: true, abn: true, ev: LOOKED,
  result: Object.assign({ images: ["k_spine_plain"], text: rep("Outside study of Day −12, from the disc his wife brought. Whole spine: T2, T1, T1 after gadolinium. Read with neurology.", "The outside report, on paper.",
    [F.cord, F.vein, F.gd + " The outside report mentions neither vessels nor gap.", F.comp, "Neck: normal cord, shallow disc ridges at C5-C6 and C6-C7.", F.lum.replace(" with fluid still visible around the roots", "")],
    ["A long, swollen, bright cord from T6 to the conus.", "Vessels behind it, T7 to T12, wider than they should be. They are not in the first report.", "One segment at T9 that takes up no contrast between two that do.", "Moderate stenosis at L4-L5, below the end of the cord."]) }, study("spine")),
  interp: Object.assign({ read: "Look at the picture first and at the report second. Ask three things: how long is the signal, what does the edge of the cord look like, and what lies in the fluid around it?",
    here: "The answer was on the first scan, in a handbag in his room. A report answers the question on the request, and that request said “two days”." }, VESSELS) },
"mri-l-old": { value: "reasonable", rphase: 2, when: "Day 0 · 16:30 (scanned seven months ago)", abn: true, ev: ["mri_old_conus", "mri_lss"],
  result: { text: rep("Lumbar spine without contrast, seven months old: sagittal T1, T2 and STIR, axial T2. Images sent by the imaging center today.", "Its own report (“conus ends at L1, unremarkable”) and the MRI of Day −12.",
    ["The conus lies at the upper edge of the field. On T2 it is already faintly bright.", "Two dark dots lie in the fluid behind it at T12, 1 mm each. The same dots are on the scan of Day −12, larger.", "Moderate canal stenosis at L4-L5, mild at L3-L4, unchanged since.", "No fracture, no mass."],
    ["Early signal change in the conus, seven months ago.", "Moderate stenosis at L4-L5."]) },
  interp: { here: "The cord was ill seven months before anyone called it acute. No attack of myelitis starts that far ahead. The original report looked at the discs, because that was the question." } },

/* ---------- Day 0, 15:00: what the team ordered */
"mri-t-wo": { repeat: { 4: "mri-t-post" }, value: "core", rphase: 2, when: "Day 0 · 17:50", look: true, abn: true, ev: PLAIN,
  result: Object.assign({ images: ["s_thin_sag", "s_ax_thin_T8", "s_ax_thin_T10"], text: rep("3 T, thin sagittal 3D T2 from T5 to L2 with axial reformats, 15:00. No contrast.", "Outside MRI of Day −12.",
    [F.cord + " Unchanged in length since Day −12.", F.vein, F.left, F.comp],
    ["The same long lesion of the cord down to the conus.", "Vessels behind the cord from T7 to T12. One of them comes in from the side, at the left T8 root sleeve."]) }, study("thin")),
  interp: Object.assign({ read: "Millimeter slices through the bright fluid behind the cord. The vessels show as dark dots where they cross the slice.",
    here: "Thin slices turn a row of dots into one vessel with an address. That gives the next two tests a place to start." }, VESSELS) },
"mra-spine": { value: "core", rphase: 2, when: "Day 0 · 17:50", look: !!STUDIES.mra, abn: true, ev: ["mra_vein"],
  result: Object.assign({ images: pics(/^k_mra/), text: rep("Time-resolved MR angiogram of the spinal canal, T4 to L3, during and after gadobutrol 9 mL IV, 15:50. Subtracted projections in two planes, then one late, sharp volume.", "Thin T2 of the same afternoon.",
    ["The aorta and the segmental arteries fill normally.", "12 seconds after the injection a thin vessel inside the dura appears at the left T8 root sleeve and runs to the back of the cord. It fills together with the arteries, when no vein should be visible yet.", "From there the vessels behind the cord fill upward to T6 and downward to L1. They are still bright at the end of the recording.", "The artery that feeds the lower cord cannot be identified with confidence.", "No second early vessel. No tangle of vessels inside the cord."],
    ["A vein that fills too early, on the left. Suggests left T8, plus or minus one level.", "A catheter angiogram of all levels is needed to prove it and to find the artery of the lower cord."]) }, study("mra")),
  interp: { means: "Pooled over the studies, a time-resolved MR angiogram finds 98.2% of spinal dural fistulas (95% CI 91.5 to 99.6) with a specificity of 88.2% (57.5 to 97.6). It names the right side in 91% and the exact level in 76%[@Raymaekers2025].",
    pre: { means: "It shows which vessel fills first, and from where. That tells the angiographer where to begin and saves time and contrast. The level it gives can be off by one." },
    here: "Veins fill after arteries, not with them. This is the finding to bring to the surgeon and the angiographer tonight, with the caveat of one level." } },
"mri-t-wwo": { repeat: { 4: "mri-t-post" }, value: "reasonable", rphase: 2, when: "Day 0 · 17:50", look: true, abn: true, ev: LOOKED,
  result: Object.assign({ images: ["s_thin_sag", "s_ax_thin_T8", "s_ax_thin_T10"], text: rep("3 T, thoracic spine: thin sagittal 3D T2, axial T2, T1 before and after gadolinium.", "Outside MRI of Day −12.",
    [F.cord, F.vein, F.left, F.gd, F.comp],
    ["The same long lesion of the cord down to the conus, with patchy uptake and one skipped segment.", "Vessels behind the cord from T7 to T12, traced to the left T8 root sleeve.", "An MR angiogram of the spinal canal is advised."]) }, study("thin")),
  interp: Object.assign({ here: "It shows everything the outside scan showed, more sharply. The uptake of contrast is already known, so the dose is better spent on an MR angiogram." }, VESSELS) },
"angio-spine": { value: "core", rphase: 4, when: "Day 1 · 11:20", look: !!STUDIES.dsa, abn: true, ev: ["dsa_fistula"],
  result: Object.assign({ images: pics(/^k_dsa(?!.*(post|after|control|ctl))/), text: rep("Right femoral artery, 5 French, 08:21 to 10:46. Selective injections of every segmental artery from T4 to L4 on both sides, left T8 first; 26 of 26 seen. Frontal runs at every level, lateral runs at T8 and T10. Iodixanol 150 mL. Light sedation by anesthesia, breath held for each run.", "MR angiogram of Day 0.",
    ["Left T8: a small meningeal branch of the segmental artery reaches the root sleeve in the T8-T9 foramen and opens straight into a single vein. The vein pierces the dura, runs up to the back of the cord and fills the veins of the cord surface upward to T6 and downward to L1.", "The flow is slow. Contrast still stands in these veins 18 seconds after the injection.", "Left T10: the artery of Adamkiewicz with its hairpin turn into the anterior spinal artery, on a stem of its own. After this injection the veins of the cord do not empty in the normal time.", "All other levels: normal. No second feeder, no nidus, no aneurysm."],
    ["Spinal dural arteriovenous fistula at the left T8 root sleeve: one feeder, one draining vein, slow flow, congested veins of the cord from T6 to L1.", "The artery of Adamkiewicz arises two levels lower, from left T10."], "COMPLICATIONS: None. Legs unchanged at 10:55, groin flat, foot pulses 2+.") }, study("dsa")),
  interp: { read: "Three questions. Does an artery open straight into a vein, and at which level? Where does the artery of the lower cord arise? Was every level injected?",
    means: "The reference test, and only as good as its completeness: 30 angiograms had been called normal in 18 people who did have a malformation, all through correctable errors such as a level not injected or a finding not recognized[@Barreras2017]. In 302 consecutive studies there was no neurological complication; 3 patients had a hematoma of the groin. Of those sent with the diagnosis transverse myelitis, 31% had a vascular malformation[@Chen2011].",
    pre: { means: "The reference test for the vessels of the cord. In 302 consecutive studies there was no neurological complication, and 3 patients had a hematoma of the groin[@Chen2011]. It is only as good as its completeness: every level has to be injected." },
    here: "Proof, an address, and the one fact the surgeon was waiting for: the artery of the cord is not on the same stem." } },
"angio-ctl": { value: "reasonable", rphase: 4, when: "Day 7 · 10:30", look: true, ev: [],
  result: Object.assign({ images: pics(/^k_dsa.*(post|after|control|ctl)/), text: rep("Right femoral artery, 5 French. Selective injections of the left T7 to T10 segmental arteries. Iodixanol 40 mL.", "Catheter angiogram of Day 1.",
    ["Left T8: the segmental artery fills and ends normally. No vein inside the dura fills at any time.", "Left T7 and T9: normal. No new feeder.", "Left T10: the artery of Adamkiewicz and the anterior spinal artery are intact. The veins of the cord now empty in the normal time."],
    ["The fistula is closed.", "Normal supply of the lower cord."], "COMPLICATIONS: None.") }, STUDIES.dsa ? { viewer: "dsa" } : {}),
  interp: { means: "One year after surgery 97.8% were free of recurrence (95% CI 96.8 to 98.8), against 83.6% after embolization (80.1 to 87.3)[@ElHajj2026].",
    here: "Practice varies. Some centers rely on the green dye in the operating room and an MRI at three months. A limited run settles it while he is still in the house." } },
"mri-t-post": { value: "core", rphase: 4, when: "Day 3 · 18:10", look: !!STUDIES.post, abn: true, ev: [],
  result: Object.assign({ images: pics(/^k_post/), text: rep("Thoracic spine, T4 to L2: sagittal and axial T2, T1 before and after gadobutrol 9 mL IV, 16:30. Request: weaker in both legs for 25 minutes, 26 hours after closure of a fistula at T8. Hematoma? Clot in the veins of the cord?", "Thin T2 of Day 0.",
    ["Laminectomy at T8. A thin, expected layer of fluid on the dura, about 3 mm. No hematoma, nothing pressing on the cord.", "A small black spot from the metal clip at the left T8 root sleeve.", "The veins behind the cord are thinner than on Day 0. They take up contrast along their whole length: no clot.", "Cord signal unchanged from T6 to the conus. Patchy uptake from T7 to T11, as before.", "No uptake in the wound that would suggest infection."],
    ["No hematoma and no thrombosed vein.", "Congestion of the cord not yet resolved, as expected on the day after closure."]) }, study("post")),
  interp: { means: "In a series of 10 operated patients, 3 got severely worse on days 1 to 3 from clotting in the slow veins of the cord. Anticoagulation helped, and stopping it early brought the weakness back[@Saito2021].",
    here: "Two dangerous explanations need opposite treatments: a hematoma needs the operating room, a clotted vein needs heparin. The scan shows neither. What is left is the pressure of 96/58 in the chair." } },
"mri-m3": { value: "timing", rphase: 4, when: "Month 3", abn: true, ev: [],
  result: { text: rep("Thoracic spine without and with contrast.", "Thin T2 of Day 0, MRI of Day 3.",
    ["The bright signal now reaches from T10 to the tip of the conus: 80 mm. It was 175 mm.", "The cord is no longer swollen. The conus is slightly thin.", "No vessels behind or in front of the cord.", "No uptake of contrast in the cord. Scar in the wound at T8, no collection."],
    ["No sign that the fistula is open.", "The signal is 54% shorter. What remains is likely to be scar."]) },
  interp: { means: "In one series a fall of 50% or more in the length of the edema at three months predicted improvement[@Luo2022].",
    here: "Right test, and it needs three months: earlier, the signal has not had time to shrink and the scan only worries people." } },

/* ---------- near relatives: the same findings under other names */
"mri-spine-wo": { value: "low", rphase: 2, when: "Day 0 · 17:50", look: true, abn: true, ev: PLAIN,
  result: Object.assign({ images: ["k_spine_plain"], text: rep("Whole spine without contrast: sagittal T1, T2 and STIR, selected axial T2.", "Outside report of Day −12.",
    [F.cord, F.vein, F.comp, F.neck, F.lum],
    ["A long, swollen, bright cord from T6 to the conus, with vessels behind it.", "Nothing presses on the cord. Moderate stenosis at L4-L5."]) }, study("spine")),
  interp: Object.assign({ here: "It repeats, with thicker slices, a scan that already exists. The pictures from Day −12 are the quicker way to the same answer." }, VESSELS) },
"mri-spine-dwi": { value: "low", rphase: 2, when: "Day 0 · 17:50", abn: true, ev: PLAIN.concat("mri_no_dwi"),
  result: { text: rep("Sagittal and axial diffusion images of the cord with ADC, sagittal and axial T2. No contrast.", "Outside report of Day −12.",
    ["No restricted diffusion in the cord.", F.cord, "The front horns do not stand out as a pair of bright dots. No infarct in a neighboring vertebra.", F.vein],
    ["No sign of a recent infarct of the cord.", "A long bright lesion down to the conus, with vessels behind it."]) },
  interp: { means: "In spontaneous cord infarction diffusion was restricted in 19 of 29 people tested, and the paired bright dots (owl eyes) were present in 82 of 126[@Zalewski2019].",
    here: "A test for legs that are lost within hours. His T2 images, taken along the way, show more than the diffusion does." } },
"mri-myelo": { value: "low", rphase: 2, when: "Day 0 · 17:50", abn: true, ev: ["mri_flow_voids", "mri_no_compress"],
  result: { text: rep("Heavily T2-weighted 3D images of the whole spine: only fluid is bright.", "Outside report of Day −12.",
    ["The column of fluid is open from the skull to the sacrum. No collection outside the dura.", "In the bright fluid behind the cord winds a chain of dark dots and curves, 1 to 2 mm wide, from T7 to T12. " + F.left, "The sac is narrowed at L4-L5."],
    ["No leak and no block.", "Prominent vessels behind the cord, T7 to T12."]) },
  interp: { pre: { means: "Made to look for leaking spinal fluid. Because only fluid is bright, anything thin and dark inside it stands out." },
    here: "Built for another question, and it shows the vessels better than an ordinary spine MRI does. It leaves out the cord itself." } },
"ct-myelo": { value: "low", rphase: 3, when: "Day 0 · 18:20", abn: true, ev: ["myelo_vessels", "mri_no_compress"],
  alert: { level: "caution", text: "This test starts with a lumbar puncture. The morning after his last one he went from a cane to a walker. An MRI can answer the same question without a needle." },
  result: { text: rep("Puncture at L3-L4 under X-ray, 10 mL of contrast into the spinal fluid, then CT of the whole spine.", "Outside MRI report of Day −12.",
    ["Contrast flows freely from the sacrum to the neck. No block.", "Winding, thread-like gaps in the contrast behind the cord from T7 to T12.", "The cord is slightly wide from T8 to the conus.", "Moderate stenosis at L4-L5."],
    ["No compression of the cord.", "Thread-like filling defects behind the cord: enlarged vessels."], "COMPLICATIONS: The next morning his legs are heavier. Hip flexion 1 on both sides, from 2, for one day.\nNOTE: In the real course this was not done, and the rest of the chart follows the real course.") },
  interp: { means: "Before MRI this was the test: vessels were seen on the myelogram in all 37 people with a spinal dural fistula[@Gilbertson1995]. Today it is for people who cannot have an MRI.",
    pre: { means: "For people who cannot have an MRI. Contrast in the spinal fluid outlines everything that lies in it." }, here: "It finds the vessels, at the price of a needle and of radiation. He has no pacemaker and has been in the scanner twice." } },
"mri-l-wwo": { value: "low", rphase: 2, when: "Day 0 · 17:50", segment: "L", abn: true, ev: ["mri_lss", "mri_conus", "mri_flow_voids"],
  result: Object.assign({ images: ["k_lumbar"], text: rep("Lumbar spine, T12 to the sacrum: sagittal T1, T2 and STIR, axial T2, T1 after gadolinium.", "Report of the MRI of seven months ago.",
    ["L4-L5: moderate narrowing of the canal by disc, facets and ligament. Fluid is still visible around the roots. L3-L4: mild.", "The roots of the cauda equina are thin and do not take up contrast.", "At the upper edge of the field the conus is bright on T2 and slightly swollen. Dark dots, probably vessels, lie behind it at T12."],
    ["Moderate stenosis at L4-L5, unchanged.", "The conus is abnormal. MRI of the thoracic cord is advised."]) }, study("spine")),
  interp: { means: "Narrow lumbar canals are found in 11% of people without any symptom (95% CI 5 to 18)[@Jensen2020].", here: "The third look at the same discs. The useful finding is at the very top of the picture, where few people look." } },
"mri-c-wwo": { value: "low", rphase: 2, when: "Day 0 · 17:50", segment: "C", ev: ["mri_no_compress"],
  result: Object.assign({ text: rep("Cervical spine: sagittal T1, T2 and STIR, axial T2, T1 after gadolinium.", "Outside report of Day −12.",
    ["The cord has a normal width and signal from the skull to T2. No uptake of contrast.", "Shallow disc ridges at C5-C6 and C6-C7 touch the sac and not the cord. The canal measures 12 mm at its narrowest.", "The junction of skull and neck is normal."],
    ["Normal cervical cord.", "Wear of the discs, usual at his age."]) }, study("spine")),
  interp: { means: "Worn discs are the rule: 37% of people of 20 and 96% of people of 80 have them on imaging without any pain[@Brinjikji2015].", here: "Normal arms, normal arm reflexes, and an outside scan that had already cleared the neck." } },
"ct-t": { value: "low", when: "Day 0 · 12:10",
  result: { text: rep("Thoracic spine without contrast, 1 mm slices, bone and soft tissue.", "None.",
    ["Vertebral bodies of normal height. No fracture, no destroyed bone. Small bony spurs from T7 to T10.", "The bony canal is wide.", "The cord itself cannot be judged on CT.", F.ribs],
    ["No bone disease that would explain weak legs. A cord problem needs MRI."]) },
  interp: { here: "It clears the bones. The surgeon will like the old rib fractures: they are landmarks for counting levels." } },
"ct-l": { value: "low", when: "Day 0 · 12:10", abn: true, ev: ["mri_lss"],
  result: { text: rep("Lumbar spine without contrast.", "Report of the MRI of seven months ago.",
    ["L4-L5: moderate narrowing of the canal from thick facets, ligament and a broad disc. L3-L4: mild.", "No fracture, no slip.", "The bladder is empty around a catheter. Its wall is thick."],
    ["Moderate stenosis at L4-L5.", "Thick bladder wall, as after a long time of emptying against resistance or without force."]) },
  interp: { here: "The stenosis was known. The thick bladder wall says that the retention is older than two weeks." } },
"ct-c": { value: "low", when: "Day 0 · 12:10", result: { text: rep("Cervical spine without contrast.", "None.", ["Normal alignment. No fracture.", "Shallow ridges and narrow disc spaces at C5-C6 and C6-C7. The canal stays wide enough for the cord."], ["Wear of the discs. No fracture."]) },
  interp: { here: "His arms, hands and arm reflexes are normal. Nothing sends you to the neck." } },
"xr-l": { value: "low", when: "Day 0 · 11:40", result: { text: rep("Lumbar spine, frontal and lateral.", "None.", ["Five lumbar vertebrae in line. The L4-L5 disc space is narrow, with worn facets.", "No fracture."], ["Wear at L4-L5."]) },
  interp: { here: "X-rays show bone. The question is about the cord, which ends above most of this picture." } },
"xr-c": { value: "low", when: "Day 0 · 11:40", result: { text: rep("Cervical spine, neutral, bent forward and back.", "None.", ["No slip in any position. Narrow disc spaces at C5-C6 and C6-C7."], ["No instability."]) }, interp: { here: "No neck pain, no arm sign, no injury." } },
"mri-plexus-ls": { value: "low", rphase: 2, when: "Day 0 · 17:50", interp: { here: "Normal. A plexus lesion is painful, usually on one side, and leaves the bladder and the knee jerks alone." } },
"abi": Object.assign({ value: "low", result: { rows: [["Right", "1.12", "1.00–1.40"], ["Left", "1.10", "1.00–1.40"], ["Where and when", "Family medicine, eight months ago"]] },
  interp: { here: "Already done and normal, and his foot pulses are strong. Legs that tire on stairs with good arteries leave two suspects: the lumbar canal and the cord." } }, { rphase: 2, when: "Eight months ago, faxed Day 0 · 12:15" })
});
I["mri-l-wo"] = like("mri-l-wwo", { result: { text: I["mri-l-wwo"].result.text.replace(", T1 after gadolinium", "").replace("are thin and do not take up contrast", "are thin and evenly spread") } });
I["mri-c-wo"] = like("mri-c-wwo", { result: { text: I["mri-c-wwo"].result.text.replace(", T1 after gadolinium", "").replace(" No uptake of contrast.", "") } });

/* orders the catalog does not have */
const EXTRA = [
  { id: "stop-ivmp", cat: "nurs", kind: "nursing", name: "Stop methylprednisolone: cancel dose 5 (18:00), no taper", syn: "hold discontinue cancel refuse steroid steroids corticosteroid solumedrol solu-medrol prednisone fifth gram dose dc", tat: "Now", med: null, chg: null,
    interp: { read: "Stopping is an order too. Write the reason beside it, or the night team will start the drug again.", means: "In studies of asthma 1.4% of people had adrenal insufficiency after less than 28 days of steroids (95% CI 0.3 to 7.4)[@Broersen2015]. Four days need no taper." } },
  { id: "stop-plex", cat: "nurs", kind: "nursing", name: "Hold plasma exchange and cancel the dialysis catheter (14:00)", syn: "stop hold cancel refuse plex apheresis line dialysis catheter tunneled exchange no", tat: "Now", med: null, chg: null,
    interp: { read: "Not today is an answer. Say what would change it.", means: "The guideline says that exchange may be considered for myelitis that fails steroids[@Scott2011]. It needs a disease that antibodies cause." } },
  { id: "disc", cat: "spine", kind: "img", name: "Import outside images: MRI whole spine, Day −12", syn: "disc cd upload outside hospital second read pacs load films", tat: "40 min", med: null, chg: null },
  { id: "mri-l-old", cat: "spine", kind: "img", name: "Import outside images: MRI lumbar spine, earlier this year", syn: "old lumbar mri compare prior imaging center seven months", tat: "3 h", med: null, chg: null,
    interp: { read: "A new look at old pictures, with a new question.", means: "Old scans are free, and they date an illness better than any memory does." } },
  Object.assign({ id: "abi", cat: "vasc", kind: "img", name: "Ankle-brachial index", syn: "abi claudication peripheral artery leg pressure", tat: "1 h",
    interp: { read: "Blood pressure at the ankle divided by the pressure at the arm.", means: "Below 0.90 the leg arteries are narrowed. A normal value at rest makes them an unlikely reason for legs that tire." } }, { med: 83.17, chg: 239.88, cpt: ["93922"], basis: "93922" }),
  Object.assign({ id: "mri-t-post", cat: "spine", kind: "img", name: "MRI thoracic spine without and with contrast, after the operation", syn: "postoperative hematoma stat mri new weakness day 3 clot", tat: "2 h", minPhase: 4,
    interp: { read: "Three questions: is something pressing on the cord, are the veins open, has the signal grown?" } }, priced("mri-t-wwo")),
  Object.assign({ id: "angio-ctl", cat: "vasc", kind: "img", name: "Catheter angiography, spinal cord, limited control after surgery", syn: "control postoperative dsa spinal angiogram", tat: "1 day", minPhase: 4,
    interp: { read: "Only the operated level and its neighbors are injected." } }, { med: 3824.06, chg: 14585.84, cpt: ["36215", "75705"], basis: "2.5 x 36215; 4 x 75705. Assumes 4 intercostal injections, with the usual reduction for multiple procedures" }),
  Object.assign({ id: "bmp-2", cat: "chem", kind: "lab", name: "Basic metabolic panel, repeat (Day 0, evening)", syn: "bmp chem 7 creatinine potassium repeat tonight", tat: "1 h", minPhase: 2 }, priced("bmp")),
  Object.assign({ id: "bmp-4", cat: "chem", kind: "lab", name: "Basic metabolic panel, repeat (after the contrast)", syn: "bmp chem 7 creatinine potassium repeat", tat: "1 h", minPhase: 4 }, priced("bmp")),
  Object.assign({ id: "cbc-4", cat: "heme", kind: "lab", name: "CBC, repeat (after the operation)", syn: "blood count white cells hemoglobin platelets repeat", tat: "1 h", minPhase: 4 }, priced("cbc")),
  Object.assign({ id: "mri-m3", cat: "spine", kind: "img", name: "MRI thoracic spine without and with contrast, three-month follow-up", syn: "follow-up control mri month 3", tat: "Month 3", minPhase: 4,
    interp: { read: "Compare the length of the bright signal, the width of the cord and the space behind it with the first scan." } }, priced("mri-t-wwo"))
];

/* ================================================================== other imaging, heart, eyes */
Object.assign(I, {
"mri-brain-wwo": { value: "reasonable", when: "Day −10 · 11:20", ev: ["mri_brain_normal"],
  result: { text: rep("Community hospital, 1.5 T: sagittal T1, axial T2, FLAIR, diffusion, susceptibility-weighted images, T1 before and after gadolinium.", "None.",
    ["No lesion next to the ventricles, in the corpus callosum, under the cortex, in the brainstem or around the third and fourth ventricles.", "A few pinpoint bright spots in the white matter, within the range of his age.", "No restricted diffusion, no hemorrhage, no mass. No abnormal uptake of contrast.", "The junction of skull and neck, the upper cord and the large vessels at the base are normal."],
    ["Normal MRI of the brain."]) },
  interp: { here: "Reasonable for a long cord lesion: it looks for a second place. There is none, which counts strongly against multiple sclerosis and a little against the antibody diseases." } },
"mri-brain-wo": { value: "low", rphase: 2, when: "Day 0 · 17:50", ev: ["mri_brain_normal"], result: { text: rep("Sagittal T1, axial T2, FLAIR, diffusion, susceptibility-weighted images.", "MRI of Day −10, by report.", ["No lesion in the white matter beyond a few pinpoint spots, usual at his age.", "No infarct, no hemorrhage, no mass."], ["Normal, as ten days ago."]) }, interp: { here: "He had a complete brain MRI ten days ago, and nothing above the navel has changed." } },
"mri-ms": { value: "low", rphase: 2, when: "Day 0 · 17:50", ev: ["mri_brain_normal"], interp: { here: "The scan of Day −10 already contained the sequences that matter, and it was clean." } },
"mri-orbits": { value: "low", rphase: 2, when: "Day 0 · 17:50", ev: ["e_optic_normal"], interp: { here: "Normal. He reads 20/25 with each eye, sees every color plate and has sharp discs. The bedside had answered this." } },
"ct-cap": { value: "low", when: "Day 0 · 12:10", ev: ["ct_no_cancer"],
  result: { text: rep("Chest, abdomen and pelvis with intravenous contrast.", "None.",
    ["Chest: no mass and no enlarged lymph nodes at the hila or in the mediastinum. Lungs clear apart from a little collapse at both bases, as in someone lying in bed. " + F.ribs, "Abdomen: liver, spleen, pancreas, adrenals and kidneys normal. No enlarged nodes. Much stool in the whole colon.", "Pelvis: catheter in the bladder, thick bladder wall. Prostate about 30 mL.", "Aorta normal in width, no tear, no clot in the wall.", "Bones: no destroyed bone."],
    ["No cancer and no enlarged lymph nodes.", "Stool throughout the colon. Thick bladder wall."]) },
  interp: { here: "The right search for sarcoidosis and for a cancer behind a cord disease, and it can wait until the pictures of the cord have been read. Two quiet clues: a colon that does not empty and a thick bladder wall are months old." } },
"cta-aorta": { value: "low", when: "Day 0 · 12:10", ev: ["ct_no_cancer"],
  result: { text: rep("CT angiography from the arch to the groins, 1 mm slices, with 3D views.", "None.",
    ["Ascending aorta 3.4 cm, descending 2.6 cm, below the kidneys 2.0 cm. No tear, no blood in the wall, no clot.", "Celiac, mesenteric, renal and iliac arteries are open. The segmental arteries fill from T5 to L4 on both sides.", "The spinal canal cannot be judged on this scan.", "No mass, no enlarged nodes. " + F.ribs],
    ["Normal aorta."]) },
  interp: { means: "The first test when legs fail suddenly. Among people whose torn aorta caused neurological symptoms, only two-thirds had chest pain[@Gaul2007].", here: "He lost his legs over days, without pain, with equal pressures in both arms and strong pulses in both groins. Keep this test for the patient who loses them in ten minutes." } },
"cta-chest": { value: "low", when: "Day 0 · 12:10", result: { text: rep("CT angiography of the lung arteries.", "None.", ["No clot in the lung arteries down to the segments.", "No mass, no enlarged nodes. " + F.ribs], ["No pulmonary embolism."]) }, interp: { here: "97% on room air, pulse 78, no chest pain. A raised D-dimer after a week in bed is not a reason." } },
"cxr": { value: "low", when: "Day 0 · 11:10", result: { text: rep("Chest, one view sitting in bed.", "None.", ["Clear lungs. Normal heart size. Hila not enlarged.", F.ribs], ["No acute disease."]) }, interp: { here: "Normal lungs and hila. A normal film does not exclude sarcoidosis." } },
"kub": { value: "low", when: "Day 0 · 10:25", abn: true, result: { text: rep("Abdomen, lying down.", "None.", ["Stool in the whole colon, much of it in the rectum. No widened bowel loops, no free air.", "A round shadow the size of a melon rises out of the pelvis."], ["Constipation. Probably a full bladder."]) }, interp: { here: "The hand on his belly had found the bladder already. The colon needs a program, not a picture." } },
"us-dvt": { value: "low", when: "Day 0 · 12:30", interp: { here: "No clot in either leg after two weeks of little walking. His enoxaparin is on hold for the dialysis line. Start prevention today." } },
"us-dvt-arm": { value: "low", interp: { here: "His arms are strong, slim and without a line. No clot." } },
"mrv-pelvis": { value: "low", rphase: 2, when: "Day 0 · 17:50", interp: { here: "Open veins. A pelvic clot swells legs; it does not weaken them." } },
"vq": { value: "low", interp: { here: "Normal. He breathes easily, 97% on room air." } },
"us-renal": { value: "reasonable", when: "Day 0 · 12:40", abn: true,
  result: { text: rep("Kidneys and bladder, catheter in place.", "None.", ["Right kidney 11.4 cm, left kidney 11.6 cm, normal thickness. The collecting systems are not widened.", "The bladder is almost empty around the catheter. Its wall measures 6 mm and is uneven.", "Prostate 30 mL."], ["No damage to the kidneys from the retention.", "Thick bladder wall: this did not begin two weeks ago."]) },
  interp: { here: "A bladder that stays full can ruin the kidneys without a symptom. His escaped. He needs this once a year for as long as he uses a catheter." } },
"angio-brain": { value: "low", rphase: 3, when: "Day 0 · 18:45", result: { given: false, text: "Not done. Neurointerventional team: the signal stops at T6, and his neck and brain are normal on MRI. We look at the arteries of the head only if every level of the spine turns out normal." },
  interp: { pre: { means: "The arteries of the head can matter when the upper part of the cord is swollen. His is not." }, means: "A fistula of the dura inside the skull can drain down into the cord of the neck and imitate myelitis there. In one series 5 of 6 such patients had been given steroids[@Whittam2021].", here: "The right test when the neck is swollen, or when the spinal angiogram is normal and the vessels are still on the MRI." } },
"pet-body": { value: "low", rphase: 4, when: "Day 6 · 14:00", ev: ["ct_no_cancer"],
  result: { text: rep("FDG-PET/CT from skull base to thighs. Glucose 112 mg/dL at the injection.", "None.", ["No focus in lungs, lymph nodes, liver, bone or prostate.", "The muscles of the calves take up less than those of the arms.", "Mild uptake in the fresh wound at T8."], ["No cancer and no active sarcoidosis."]) },
  interp: { here: "Low value now. With a glucose of 212 it could not even have been done on Day 0. It is a search for a second disease before the first explanation has been tested." } },
"tte": { value: "low", when: "Day 0 · 14:20",
  result: { rows: [["Left ventricular ejection fraction", "60%", "55–70"], ["Left ventricular wall", "1.0 cm", "0.6–1.0"], ["Left atrium, volume index", "29 mL/m²", "≤ 34"], ["Valves", "No significant stenosis or regurgitation"], ["Agitated saline, rest and Valsalva", "No bubbles in the left heart", "None"]] },
  interp: { here: "Normal. Anesthesia does not need it in a man who helped carry ninety pounds up a ramp two weeks ago without chest pain, and it does not explain the legs." } },
"oct": { value: "low", when: "Day 0 · 14:00", ev: ["e_optic_normal"],
  result: { rows: [["Nerve fiber layer, right and left", "93 µm and 92 µm", "80–110"], ["Difference between the eyes", "1 µm", "< 6"], ["Ganglion cell layer, right and left", "79 µm and 78 µm", "70–90"], ["Disc", "No elevation"]] },
  interp: { here: "No trace of an old optic neuritis that he might have missed. A small point against the antibody diseases." } },
"mri-muscle": { value: "low", rphase: 2, when: "Day 0 · 17:50", abn: true, ev: ["emg_denerv"],
  result: { text: rep("Thighs and calves, axial T1 and STIR.", "None.", ["Both calves: mild, even brightness on STIR in the gastrocnemius and the tibialis anterior, more in the inner calf. Bulk slightly reduced, little fat.", "Thighs: normal signal."], ["The pattern of muscles that have lost their nerve supply for weeks to months.", "No inflammation of muscle."]) },
  interp: { here: "It confirms, at the price of an MRI, what a tape measure and a flashlight had shown: the calves have been losing nerve for longer than two weeks." } },
"mrn-leg": { value: "low", rphase: 2, when: "Day 0 · 17:50", abn: true, ev: ["emg_denerv"],
  result: { text: rep("MR neurography of both thighs and calves.", "None.", ["Sciatic, tibial and fibular nerves: normal width and signal on both sides.", "The calf muscles are faintly bright on STIR, as after loss of nerve supply."], ["Normal nerves. The loss lies above them, in the roots or the cord."]) },
  interp: { here: "Brisk knee jerks and a numb level on the trunk had already moved the problem out of the legs." } },
"us-nerve": { value: "low", interp: { here: "Normal tibial and fibular nerves. The trouble sits higher." } },
"mrn-arm": { value: "low", interp: { here: "His arms are the healthiest part of him." } },
"us-abd": { value: "low", interp: { here: "Normal liver, spleen and gallbladder. No question led here." } },
"mri-abd": { value: "low", rphase: 2, when: "Day 0 · 17:50", interp: { here: "Normal. A slot in the MRI scanner is worth more to his cord." } },
"beta2-tf": { value: "low", interp: { here: "A test for clear fluid from the nose or ear. He has none." } },
"cisterno": { value: "low", interp: { here: "It looks for a leak of spinal fluid. He has no headache on sitting up." } }
});
I["ct-chest-w"] = { value: "low", when: "Day 0 · 12:10", ev: ["ct_no_cancer"], result: { text: rep("Chest with intravenous contrast.", "None.", ["No mass and no enlarged lymph nodes at the hila or in the mediastinum.", "Lungs clear apart from a little collapse at both bases.", F.ribs], ["No sign of sarcoidosis, no cancer."]) }, interp: { here: "The best quick question about sarcoidosis, and the answer is no. It can wait until the pictures of the cord have been read." } };
I["ct-chest"] = like("ct-chest-w", { result: { text: I["ct-chest-w"].result.text.replace("Chest with intravenous contrast.", "Chest without contrast.") } });
I["cxr-port"] = like("cxr", {});
I["ct-ap"] = { value: "low", when: "Day 0 · 12:10", ev: ["ct_no_cancer"], result: { text: rep("Abdomen and pelvis with intravenous contrast.", "None.", ["Solid organs normal. No enlarged nodes.", "Much stool in the whole colon.", "Catheter in the bladder, thick bladder wall. Prostate about 30 mL.", "Aorta normal in width. Moderate stenosis at L4-L5."], ["No cancer.", "Constipation and a thick bladder wall."]) }, interp: { here: "No cancer. The bowel and the bladder tell the same story as the examination: segments S2 to S4 have been failing for months." } };

/* ================================================================== nerve, muscle, evoked potentials, bladder pressure (limits as in engine/neurophys.js) */
const MOTOR = [
  { nerve: "Tibial", side: "R", sites: [["Ankle", 4.9, 3.6, 6.2], ["Knee", 14.2, 3.1, 6.8, 400]], f: { lat: 53.6, pers: 30 } },
  { nerve: "Tibial", side: "L", sites: [["Ankle", 5.0, 3.1, 6.3], ["Knee", 14.5, 2.7, 6.9, 400]], f: { lat: 54.2, pers: 10 } },
  { nerve: "Fibular", side: "R", sites: [["Ankle", 5.2, 1.1, 6.1], ["Below knee", 12.7, 1.0, 6.5, 330]] },
  { nerve: "Fibular", side: "L", sites: [["Ankle", 5.3, 0.9, 6.2], ["Below knee", 13.0, 0.8, 6.6, 330]] }];
const NCS_ROWS = [["Sural sensory, amplitude, right and left", "11 and 10 µV", "≥ 4"], ["Sural sensory, peak, right and left", "3.9 and 4.0 ms", "≤ 4.5"],
  ["Tibial motor, amplitude, right and left", "3.6 and 3.1 mV", "≥ 4.4", "L"], ["Tibial motor, velocity, right and left", "43 and 42 m/s", "≥ 39"],
  ["Fibular motor, amplitude, right and left", "1.1 and 0.9 mV", "≥ 1.3", "L"], ["Fibular motor, velocity, right and left", "44 and 43 m/s", "≥ 38"],
  ["Tibial F waves, right", "3 of 10 stimuli, 53.6 ms", "≤ 61.4 ms", "A"], ["Tibial F waves, left", "1 of 10 stimuli, 54.2 ms", "≤ 61.4 ms", "A"], ["H reflex, both sides", "Absent", "≤ 35 ms", "A"]];
const NCS_TRACE = { type: "ncs", opts: { motor: MOTOR, sensory: [["Sural", "R", 3.9, 11], ["Sural", "L", 4.0, 10]], h: [["R", null], ["L", null]] } };
const NERVE = { means: "In 26 people with vascular malformations of the spine, 20 of them dural fistulas, signs of sick lower motor neurons were found in 95%, spread over several segments, while the sural nerve was normal[@Koenig1989]. In another series the EMG was abnormal in 11 of 18[@Linden1996].",
  pre: { means: "Three patterns to tell apart. Slow nerves with block: disease of myelin. Small sensory responses: disease of the nerve fibers. Small motor and normal sensory responses: the motor cells in the cord, or the roots, are sick." } };
Object.assign(I, {
"ncs-emg": { value: "reasonable", rphase: 3, when: "Day 0 · 17:45", ev: ["emg_denerv", "ncs_no_demyel"],
  result: { rows: NCS_ROWS, trace: NCS_TRACE,
    figure: { anim: "trace", opts: { type: "emg-table", rows: [
      { muscle: "Tibialis anterior, right", fib: "2+", dur: "long", poly: "many", rec: "few units" }, { muscle: "Tibialis anterior, left", fib: "2+", dur: "long", poly: "many", rec: "few units" },
      { muscle: "Medial gastrocnemius, right", fib: "1+", fasc: "present", dur: "long", rec: "few units" }, { muscle: "Medial gastrocnemius, left", fib: "2+", fasc: "present", dur: "long", rec: "few units" },
      { muscle: "Gluteus maximus, right", fib: "1+", rec: "few units" }, { muscle: "Gluteus maximus, left", fib: "1+", rec: "few units" },
      { muscle: "Vastus lateralis, both", rec: "few units, firing slowly" }, { muscle: "Lumbar paraspinals, both" }, { muscle: "First dorsal interosseous, right" }] } },
    text: "TECHNIQUE: Bedside study of both legs and the right arm after the MRI. Skin 32 °C.\nNERVE CONDUCTION: The sural sensory responses are normal. The motor responses of the tibial and fibular nerves are small on both sides, with normal speed and no block. F waves come back rarely, H reflexes not at all.\nNEEDLE: Fibrillations and few, long motor units in tibialis anterior, medial gastrocnemius and gluteus maximus on both sides; fasciculations in both inner calves. Vastus lateralis has no fibrillations; its units are few and fire slowly, which means that the drive from above is weak. The lumbar paraspinals and the arms are normal.\nIMPRESSION:\n- Loss of motor cells or their roots from L5 to S2 on both sides, for at least several weeks, with intact sensory nerves. Together with brisk knees: the lower end of the cord.\n- Weak drive from above to the thighs.\n- No polyneuropathy, no demyelination, no widespread disease of motor neurons." },
  interp: Object.assign({ read: "First the nerves, then the needle. Ask whether the sensory responses are kept: if they are, the damage lies before the sensory nerve cell, inside the canal.",
    here: "It confirms the place that the reflex hammer had found and adds an age: fibrillations in the calves need weeks. It cannot name the cause." }, NERVE) },
"ncs": { value: "low", rphase: 3, when: "Day 0 · 17:45", ev: ["ncs_no_demyel"],
  result: { rows: NCS_ROWS, trace: NCS_TRACE, text: "IMPRESSION: Small motor responses in both legs with normal speed, normal sensory responses, rare F waves, no H reflexes. The lesion lies in the motor cells or the roots, not in the nerves. Needle EMG would show how far it reaches." },
  interp: Object.assign({ here: "Half a test. Without the needle you do not learn which segments are affected or for how long." }, NERVE) },
"ssep": { value: "reasonable", rphase: 2, when: "Day 0 · 14:20", ev: ["ssep_abn"],
  result: { rows: [["Behind the knee (N8), right and left", "8.9 and 8.8 ms", "about 8.5"], ["Lower cord (N22), right and left", "23.4 and 23.9 ms, small", "about 22.5", "A"], ["Cortex (P37), right and left", "47.6 and 49.2 ms", "< 45", "H"], ["Size of P37, right and left", "0.4 and 0.3 µV", "> 0.5", "L"], ["Median nerve, cortex (N20), right and left", "19.6 and 19.8 ms", "< 22"]],
    trace: { type: "ssep", opts: { nerve: "tibial", right: { N8: 8.9, N22: 23.4, P37: 47.6 }, left: { N8: 8.8, N22: 23.9, P37: 49.2 }, label: "Somatosensory evoked potentials of both legs", teach: ["Small shocks at each ankle. The signal passes the knee on time. At the lower cord the answer is already small.", "It reaches the top of the brain about ten milliseconds late, from both legs. The normal time is about 37 ms. From the wrists it arrives on time, so the delay lies in the cord below the neck."] } },
    text: "IMPRESSION: Late and small cortical responses from both legs, normal from both arms. Conduction in the back of the cord is impaired between the conus and the neck. The cause cannot be read from this test." },
  interp: { means: "In 18 people with this group of diseases the responses from the legs were abnormal in 16[@Linden1996]. B12 or copper deficiency, myelitis and compression do the same.", pre: { means: "It proves that touch travels badly somewhere between the ankle and the brain, and it says where. It never says why: B12 or copper deficiency, myelitis and compression all look like this." },
    here: "It measures what the tuning fork had found. Its real use comes later: if he needs an operation near the cord, this is the baseline for the operating room." } },
"mep": { value: "low", rphase: 3, when: "Day 0 · 18:00", ev: ["mep_abn"],
  result: { rows: [["Central motor conduction time, arms", "6.9 ms right, 7.0 ms left", "< 8.5"], ["Central motor conduction time, legs", "24.1 ms right, 25.3 ms left", "< 17", "H"], ["Response in the foot, right and left", "Very small", "", "L"]],
    text: "IMPRESSION: Normal central conduction to the arms, slow to both legs. The motor pathway is damaged between the neck and the lower cord." },
  interp: { means: "The most sensitive of the electrical tests in this group of diseases: abnormal in 17 of 18 people, with slow central conduction in 14[@Linden1996]. Spinal stenosis and motor neuron disease can look the same.", pre: { means: "Slow conduction from the brain to the legs proves damage to the motor pathway. It does not name the cause." },
    here: "The Babinski sign had said so, free of charge." } },
"vep": { value: "low", rphase: 2, when: "Day 0 · 14:40", ev: ["e_optic_normal"],
  result: { rows: [["P100 latency, right eye", "106 ms", "< 115"], ["P100 latency, left eye", "107 ms", "< 115"], ["Difference between the eyes", "1 ms", "< 8–10"], ["Amplitude, right and left", "8 µV and 8 µV", "Side difference < 50%"]], trace: { type: "vep", opts: { right: 106, left: 107 } } },
  interp: { here: "Both optic nerves conduct on time. An old, unnoticed optic neuritis would leave a delay." } },
"blink": { value: "low", interp: { here: "Normal. His face and brainstem were never in question." } },
"phrenic": { value: "low", interp: { here: "Normal. The nerves of the diaphragm leave the cord at C3 to C5, far above the lesion." } },
"urodynamics": { value: "timing", rphase: 4, when: "Month 3",
  result: { rows: [["First feeling of filling", "410 mL", "150–250", "H"], ["Bladder capacity", "620 mL", "300–600", "H"], ["Detrusor activity while filling", "None", "None"], ["Highest detrusor pressure while voiding", "14 cmH₂O", "about 40–60", "L"], ["Sphincter while voiding", "Relaxes", "Relaxes"], ["Residual", "180 mL", "< 100", "H"]],
    text: "IMPRESSION: Late feeling and a weak bladder muscle. The sphincter opens as it should. The pattern of damage to the sacral cord. Continue intermittent catheterization." },
  interp: { here: "The right test at the wrong time in the first weeks, when the bladder changes from day to day. At three months it answers a real question: weak muscle, safe pressure, so a catheter once or twice a day protects the kidneys." } }
});

/* ================================================================== procedures and operations */
const NOTREAL = "\nNOTE: In the real course this was not done, and the rest of the chart follows the real course.";
Object.assign(I, {
"plex": { value: "harm", when: "Day 0 · 16:30",
  alert: { level: "caution", text: "The apheresis nurse asks which disease to write on the form. Plasma exchange removes antibodies. He has none so far, and three cells in the spinal fluid. He took lisinopril at 08:20, and together with albumin that can crash the pressure in the first session. It means a large central line and five sessions in about ten days. The guideline says it may be considered for myelitis that fails steroids[@Scott2011]. Has anyone shown that this is myelitis?" },
  result: { text: "PROCEDURE: First of five exchanges through a catheter in the right internal jugular vein. 3.8 L of plasma replaced with albumin over two and a half hours.\nCOURSE: After 40 minutes the pressure falls from 148/86 to 92/54 and both legs “go like lead”. The session is stopped, he lies flat and gets 500 mL of saline. In 25 minutes the pressure is back, and so are the few movements he had. His lips tingle from the citrate; calcium gluconate 1 g IV.\nRESULT: Power the next morning: unchanged. The afternoon slot in the MRI scanner was lost, and four more sessions stand in the calendar before anyone looks at the cord again." + NOTREAL },
  interp: { means: "The evidence is real. In a small trial against sham exchange, severe attacks of demyelination that had not answered to steroids improved clearly in 8 of 19 courses against 1 of 17[@Weinshenker1999]. In neuromyelitis optica the chance of full recovery fell from 50% when exchange started on day 0 to between 1% and 5% after day 20[@Bonnan2018].",
    here: "All of that belongs to a disease he has not been shown to have. Speed matters for him too, but it is the speed of looking at his cord." } },
"dialysis-cath": { value: "low", when: "Day 0 · 14:05",
  alert: { level: "caution", text: "Interventional radiology holds a 14:00 slot. His enoxaparin is on hold for this line, so for now his legs hardly move and nothing protects him against clots. What is the line for?" },
  result: { text: "PROCEDURE: Tunneled double-lumen catheter, right internal jugular vein, under ultrasound and X-ray. Tip in the right atrium. No bleeding, no pneumothorax.\nCOURSE: Nobody uses it. Two days later it comes out again." + NOTREAL },
  interp: { here: "A line is part of a treatment. Settle the diagnosis first, then the line." } },
"esi": { value: "harm", when: "Day 0 · 16:00",
  alert: { level: "stop", text: "The pain clinic can do it at 16:00. Before you sign, ask his wife what the evening was like after each of the first two. This injection leaves 80 mg of a slow-release steroid beside the dura. For a narrow lumbar canal it does little: in a trial of 400 people the steroid lowered a 24-point disability score by 1.0 point more than lidocaine alone (95% CI −2.1 to 0.1)[@Friedly2014]. It is not a treatment for legs that are getting weaker." },
  result: { text: "PROCEDURE: L4-L5, methylprednisolone acetate 80 mg with lidocaine, under X-ray. No complication in the room.\nCOURSE: At 20:00 the heels no longer slide on the sheet. Hip flexion 1, knee extension 2, on both sides. Third injection, third evening of this kind." + NOTREAL },
  interp: { means: "Case reports describe weak legs or paraplegia within hours of an epidural steroid injection in people with an unrecognized spinal dural fistula[@Sharma2016 @Annaswamy2017 @Dunay2025]. Nobody knows how often it happens.",
    pre: { means: "It can ease leg pain from a disc for some weeks. It has no place in weakness that is getting worse." }, here: "The same needle, the same level, the same evening, twice already. He refused the third one himself." } },
"lami-decomp": { value: "harm", when: "Day 0 · 16:10",
  alert: { level: "caution", text: "The spine surgeon’s office offers Thursday. The stenosis is at L4-L5. His knee jerks are brisk, his right toe goes up and he is numb to the navel. The cord ends at L1. What would this operation free?" },
  result: { text: "Not done. Neurosurgery looked at the film and declined: “The canal at L4-L5 is tight, and it is not why he cannot stand. If I open it, he will wake up sore, with the same legs. Find me the reason above L1.”" },
  interp: { means: "A narrow lumbar canal is present on imaging in 11% of people without symptoms (95% CI 5 to 18)[@Jensen2020]. Signs above the narrow level belong to something else.", here: "An operation at the wrong place costs an anesthetic, a wound and the belief that the problem has been solved." } },
"acdf": { value: "low", result: { text: "Not done. The ridges at C5-C6 and C6-C7 do not touch the cord, and his arms are normal." }, interp: { here: "Worn discs in the neck of a man of 64 are the rule." } },
"abscess-drain": { value: "low", result: { text: "Not done. The MRI shows no collection." }, interp: { here: "No fever, no tender vertebra, a CRP of 3." } },
"spine-rt": { value: "low", result: { text: "Not done. There is no tumor and nothing presses on the cord." }, interp: { here: "Radiation needs a target and, unless the cancer is known, a piece of tissue." } },
"bx-cord": { value: "harm", rphase: 4, when: "Day 5",
  alert: { level: "stop", text: "Neurosurgery wants the reason in writing. A biopsy takes a piece out of the segment that still moves his hips. It is the last resort for a lesion that stays unexplained after blood, spinal fluid, chest CT and every picture of the cord. Have those been done, and read by someone who knows the whole story?" },
  result: { text: "PROCEDURE: Laminectomy of T10, 2 mm of the back of the cord removed under the microscope. Thick veins on the surface of the cord bled and had to be coagulated.\nPATHOLOGY: Small vessels wide, with thick glassy walls. Loss of nerve cells and fibers, dense gliosis. A few lymphocytes around the vessels. No granuloma, no tumor cells, no demyelination.\nCOURSE: He wakes with a left leg that does not move at all. The report says what the vessels behind the cord had said." + NOTREAL },
  interp: { means: "In rabbits with a surgically raised venous pressure the cord shows wide, glassy small vessels, lymphocytes around them, gliosis and lost nerve cells[@Zhang2013]. Lymphocytes under the microscope can be read as inflammation, and the wrong label gets a stamp.",
    pre: { means: "A last resort for a lesion that takes up contrast, grows and stays unexplained. Look first for anything easier to sample, such as a lymph node." }, here: "It would have cost him a leg to learn less than an angiogram shows." } },
"bx-nerve": { value: "low", result: { text: "Not done. The sural nerve conducts normally, and its removal leaves a numb foot for good." }, interp: { here: "The problem lies in the cord." } },
"bx-node": { value: "low", result: { text: "Not done. No enlarged node was found by hand or on CT." }, interp: { here: "There is nothing to sample." } },
"bronch": { value: "low", result: { text: "Not done. Pulmonology: the chest CT shows no nodes at the hila. Without a target we would be fishing." }, interp: { here: "The way to prove sarcoidosis when the chest is abnormal. His is not." } },
"lumbar-drain": { value: "low", result: { text: "Not done. Neurosurgery: draining spinal fluid protects the cord while the aorta is clamped or replaced. His aorta is healthy, and a drain is a puncture that stays for days." }, interp: { here: "A measure for a cord that loses its arteries. Nothing suggests that his arteries are blocked." } },
"ivc-filter": { value: "low", result: { text: "Not done. No clot, and no reason to withhold a preventive dose of enoxaparin." }, interp: { here: "A device for people with a clot who cannot have a blood thinner. He has neither problem." } },
"itb": { value: "timing", rphase: 4, when: "Week 5", result: { text: "Not done. Rehabilitation: his knees are stiff and his ankles are slack, and he cannot stand yet. We will talk about stiffness when he walks. In week 5 baclofen tablets, 5 mg three times a day, were enough." }, interp: { here: "A pump is for severe stiffness that tablets do not control, and that question comes months later." } },
"art-line": { value: "reasonable", rphase: 4, when: "Day 2 · 07:50", result: { text: "PROCEDURE: Right radial artery, placed by anesthesia before the operation. Removed on Day 3 after the first stable night.\nREADINGS: Mean pressure 82 to 96 during the operation, 86 to 94 during the night." }, interp: { here: "Useful for one day: a mean pressure of 80 or more had to be kept from induction on." } },

/* ---------- the two ways to close it (names give the diagnosis away: orderable only from phase 4) */
"lami-avf": { value: "core", minPhase: 4, rphase: 4, when: "Day 2 · 13:30",
  result: { text: "PROCEDURE: Laminectomy of T8 with the upper edge of T9, opening of the dura, clipping, coagulation and division of the arterialized draining vein, under the microscope, with indocyanine green and evoked potentials.\nANESTHESIA: General, intravenous. Rocuronium 50 mg once, no succinylcholine. Cefazolin 2 g at 08:20. Mean pressure 82 to 96. No steroid.\nTIMES: Incision 08:52, dura open 09:47, clip 10:31, dura closed 11:20, skin closed 11:58.\nFINDINGS:\n- Level confirmed twice by X-ray, counting from the sacrum and from the first rib.\n- The veins on the back of the cord are thick, red and pulsating. One vein, about 2 mm wide, enters through the left T8 root sleeve and joins them. At 10:12 it lights up with the arteries.\n- Test clip for ten minutes: within one minute the veins turn from red to blue and go slack. Evoked potentials do not change.\n- After the permanent clip and division, at 10:38, no early filling. The nerve root was kept.\nBLOOD LOSS: 120 mL. No transfusion. No complication.\nRECOVERY ROOM: Hips 2, knees 3−, ankles 1, the same as in the morning." },
  interp: { means: "The first operation closed 588 of 609 fistulas (96.6%, 95% CI 94.8 to 97.8), the first embolization 363 of 503 (72.2%, 68.1 to 75.9)[@Bakker2015]. These are case series, not a randomized trial. After any treatment, walking improved in 55% and the bladder in 46% of patients at a median of 20 months[@ElHajj2026].",
    here: "One vein, easy to reach, in a man fit for an anesthetic, with the artery of the cord on another stem. The aim is to stop the damage; the recovery is a bonus that takes months." } },
"spine-embo": { value: "reasonable", minPhase: 4, rphase: 4, when: "Day 1 · 16:30",
  result: { text: "Not done. Neurointerventional and neurosurgery decided together at the console. The branch to the fistula is thin and curved, and the glue would have to reach the first part of the vein to last. He cannot afford a second attempt. His own words: “One go, please.”" },
  interp: { means: "The first attempt fails in 32.2% (329 of 1,023) against 2.3% (19 of 804) with surgery[@Musmar2025]. Glue does better than Onyx: with Onyx the odds of failure or recurrence were 3.87 times as high (95% CI 1.73 to 8.68)[@Goyal2019]. Complication rates were similar[@Hafiz2025].",
    here: "A fair choice for someone too frail for an operation, and it spares a wound. If the artery of Adamkiewicz came from the same stem, glue could run into it and infarct the cord; that would be a reason to operate." } },
"avm-embo": { value: "low", minPhase: 4, result: { text: "Not done. His brain and its vessels are normal on MRI." }, interp: { here: "A treatment for the head. His problem lies below the navel." } }
});

/* ================================================================== treatments */
const STEROID = { means: "In pooled case series 54.7% of people with a spinal dural fistula got worse after steroids, and in case reports 81.4%, a figure that favors bad outcomes[@Palermo2026]. In 516 patients a steroid before the repair went with lower odds of improvement (odds ratio 0.559, 95% CI 0.401 to 0.778)[@Yang2026]. Why is not known. Holding salt and water, which raises the pressure in the veins, is one idea.",
  pre: { means: "Good for attacks of myelitis with a known cause. In someone who gets worse on it, the next step is a new look at the diagnosis and not the next dose." } };
const NOANTIBODY = "It prevents the next attack in people who carry AQP4 antibodies. He has no antibody and no earlier attack, and it does nothing for the legs of today.";
const lowbp = (dose, when, bp) => ({ value: "harm", when, alert: { level: "caution", text: "148/86 is not an emergency. Blood gets through the cord on the difference between the pressure in the arteries and the pressure in the veins. His cord is swollen, so a sudden fall of arterial pressure can cost him what is left. The goal is a mean pressure of 80 or more." },
  result: { action: dose, effect: `Within the hour his blood pressure is ${bp}. Both legs go heavy and hip flexion falls from 2 to 1. He is laid flat, the drug is stopped, and two hours later he is back where he was.` + REAL }, interp: { here: "He needs his blood pressure. At 148 systolic there is nothing to treat." } });

Object.assign(I, {
/* ---------- steroids */
"tx-ivmp5": { value: "harm", when: "Day 0 · 18:00",
  alert: { level: "stop", text: "The pharmacist calls before mixing dose 5: “First gram on Day −4 at 18:10. That afternoon he had walked ten meters. Second gram on Day −3 at 17:45, and at about 21:00 he could not get up. That is 27 hours after the first dose, and four grams have brought nothing back. What am I treating?” Of 226 people referred with suspected idiopathic myelitis only 41 met the criteria, and 55 needed a different treatment[@Zalewski2018b]." },
  result: { action: "The fifth gram, 1,000 mg IV over 1 h", effect: "By 23:00 the heels no longer slide on the sheet: hip flexion 1 on both sides, from 2, and knee extension 2. The numb edge has climbed from the navel to the ribs. Glucose 268." + REAL },
  interp: Object.assign({ here: "He was weaker after every exposure. Stop it today. Four days of treatment need no taper." }, STEROID) },
"ivmp": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "He has just had four grams of this. Before the first he walked ten meters with a walker; 27 hours later he could not stand, and he has not stood since. Three more grams are not a new plan. Which finding says that inflammation is what weakens him? There are three cells in the spinal fluid." },
  result: { action: "1,000 mg IV, the first of three more doses", effect: "That night he can no longer turn himself in bed. Hip flexion 1, knee extension 2, a numb edge two segments higher. The other two doses are cancelled." + REAL },
  interp: Object.assign({ here: "More of a drug that has failed, in a patient who got worse on it." }, STEROID) },
"oral-steroid": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "1,250 mg of prednisone by mouth is worth a gram of methylprednisolone in the vein. The route changes, the drug effect does not. He lost his legs 27 hours after the first of four such doses." },
  result: { action: "25 tablets of 50 mg", effect: "By midnight the legs are weaker by one grade at the hips and the knees. Glucose 281, no sleep." + REAL },
  interp: Object.assign({ here: "The same treatment in tablets." }, STEROID) },
"tx-pred": { value: "harm", when: "Day 0 · 18:00",
  alert: { level: "stop", text: "Is this meant as a taper? After four days none is needed. In studies of asthma 1.4% of people had adrenal insufficiency after less than 28 days of steroids (95% CI 0.3 to 7.4)[@Broersen2015]. A taper would only give him two more weeks of the drug on which he got weaker." },
  result: { action: "60 mg by mouth every morning", effect: "Over five days nothing comes back. Hips stay at 2, the glucose stays near 200, and each evening he says the legs are “more concrete than yesterday”." + REAL },
  interp: Object.assign({ here: "No taper after four days, and no tablets to follow." }, STEROID) },
"tx-dex": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "Dexamethasone shrinks the swelling around tumors. Nothing on the report says tumor, and his cord got worse under four grams of a sister drug. Watch for it later too: it hides in orders for nausea after an anesthetic." },
  result: { action: "10 mg IV, then 4 mg every 6 h", effect: "No gain in the legs. The next morning knee extension is 2, from 3−, on both sides. Glucose 264." + REAL },
  interp: Object.assign({ here: "Same family, same risk." }, STEROID) },
"tx-hydrocort": { value: "harm", when: "Day 1 · 07:30",
  alert: { level: "caution", text: "For adrenal crisis? His blood pressure is 148/86, sodium 138, potassium 3.9, glucose 218. He has had steroids for four days, not for months. This is one more steroid in a man who gets weaker on them." },
  result: { action: "100 mg IV", effect: "Nothing to treat, so nothing improves. Glucose 219 at noon. The legs feel heavier for a day." + REAL },
  interp: Object.assign({ here: "A low cortisol two days after high-dose steroids is expected and passes." }, STEROID) },

/* ---------- other immune treatments */
"tx-rtx": { value: "harm", when: "Day 0 · 15:00",
  alert: { level: "stop", text: "Pharmacy holds the bag. In a trial of 38 people with AQP4 antibodies rituximab prevented attacks: none of 19 relapsed, against 7 of 19 on placebo[@Tahara2020]. It does not treat the attack itself, it needs weeks to work, and it takes his B cells away for six months or more. He has no antibody. Hepatitis B serology is not back. And the usual premedication contains 100 mg of methylprednisolone." },
  result: { action: "First 1,000 mg IV over 5 h, after acetaminophen, diphenhydramine and methylprednisolone 100 mg", effect: "Chills in the second hour and a pressure of 98/56; the infusion is slowed. The next morning the heels no longer slide: the premedication was a steroid too. He will go into any operation without B cells." + REAL },
  interp: { here: "It treats a disease that nobody has shown he has. The question on the page was fair; the diagnosis behind it was not." } },
"tx-ivig": { value: "harm", when: "Day 0 · 16:00",
  alert: { level: "caution", text: "For his weight this is 182 g in 1.8 liters over five days. It adds fluid and thickens the blood of a man whose legs hardly move. Which disease is it meant to treat?" },
  result: { action: "36 g (360 mL) on the first of five days", effect: "Headache and 164/92 the same evening, legs heavier by bedtime. Stopped on Day 1." + REAL },
  interp: { here: "Good for nerves and neuromuscular junctions. His nerves are healthy." } },
"tx-ctx": { value: "harm", when: "Day 0 · 16:00",
  alert: { level: "stop", text: "Cyclophosphamide is for vasculitis and severe lupus. He has no ulcers, no rash, no joints, a normal ESR and a normal CRP. It needs liters of fluid to protect the bladder, and his bladder does not empty." },
  result: { action: "1,600 mg IV with 3 L of saline", effect: "The fluid does the harm before the drug does. By the evening both legs are heavier, hip flexion 1. White cells reach their lowest point on Day 10, with a wound to heal." + REAL },
  interp: { here: "The strongest drug on the shelf, for a disease without a single sign of being there." } },
"tx-ecul": { value: "low", result: { given: false, text: NOANTIBODY + " Two meningococcal vaccines would have to come first." }, interp: { means: "In people with AQP4 antibodies 3 of 96 had a relapse on eculizumab, against 20 of 47 on placebo[@Pittock2019].", here: "An excellent drug for another patient." } },
"tx-ravu": { value: "low", result: { given: false, text: NOANTIBODY }, interp: { means: "None of 58 people with AQP4 antibodies had a relapse in 84 patient-years of treatment[@Pittock2023].", here: "The same answer as for eculizumab." } },
"tx-satra": { value: "low", result: { given: false, text: NOANTIBODY }, interp: { means: "Added to other treatment, it lowered the share with a relapse from 43% to 20%. The gain was in those with AQP4 antibodies (11% against 43%)[@Yamamura2019].", here: "Prevention for people who have the antibody." } },
"tx-ineb": { value: "low", result: { given: false, text: NOANTIBODY }, interp: { means: "21 of 174 people (12%) had an attack on inebilizumab, against 22 of 56 (39%) on placebo[@Cree2019].", here: "Prevention for people who have the antibody." } },
"tx-mmf": { value: "low", result: { given: false, text: "It needs months to work, and there is no diagnosis that calls for it." }, interp: { here: "A drug for years, not for this week." } },
"tx-aza": { value: "low", result: { given: false, text: "It needs 6 to 12 months to work, and there is no diagnosis that calls for it." }, interp: { here: "A drug for years, not for this week." } },

/* ---------- blood thinners */
"tx-enox-ppx": { value: "core", rphase: 2, when: "Day 0 · 17:20",
  result: { action: "40 mg SC, together with compression sleeves", effect: "First dose since his transfer: the line had kept it on hold. The next one waits until it is clear which needles he needs tomorrow." },
  interp: { means: "In 866 acutely ill medical patients 40 mg a day lowered clots from 14.9% to 5.5% in two weeks (relative risk 0.37)[@Samama1999].", here: "Two legs that hardly move, a bed, and weeks of immobility ahead. The prevention had been stopped for a dialysis line that he never needed." } },
"tx-hep-ppx": { value: "reasonable", result: { given: false, text: "Enoxaparin 40 mg once a day was chosen: one injection instead of three. One of the two is enough." }, interp: { here: "Either drug would do. What counts is that he gets one today." } },
"tx-heparin": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "Pharmacy asks: which clot? No scan shows one. He had a lumbar puncture eleven days ago, and more procedures are likely. A bleed inside the spinal canal on heparin can take the rest of his legs in an hour." },
  result: { action: "Infusion, PTT 71 s", effect: "Nothing improves, because nothing was clotted. A nosebleed on the CPAP mask at 03:00. The procedure planned for the morning has to wait until the drug has worn off." + REAL },
  interp: { pre: { means: "For a proven clot. A swollen cord is not one." }, means: "After the closure of a spinal dural fistula the slow veins of the cord can clot. In a series of 10 patients 3 got severely worse on days 1 to 3, and anticoagulation helped them[@Saito2021]. That is the moment to think of heparin, with an MRI in hand.", here: "The right drug for a clot that somebody has seen." } },
"tx-enox": { value: "harm", name: "Enoxaparin 1 mg/kg SC every 12 h (90 mg for his 91 kg)", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "This is the full dose, 90 mg twice a day for his weight. There is no clot to treat, and it closes the door to any puncture for 24 hours. Did you mean 40 mg once a day?" },
  result: { action: "90 mg SC every 12 h, two doses", effect: "No benefit. Every puncture is off the table until the evening of the next day." + REAL }, interp: { here: "The preventive dose is the one he needs." } },
"tx-apixaban": { value: "low", result: { given: false, text: "Sinus rhythm, no clot in the legs, and procedures ahead." }, interp: { here: "There is nothing to prevent that 40 mg of enoxaparin does not cover." } },
"tx-asa": { value: "low", result: { given: false, text: "No artery is blocked. It would make any operation near the cord bleed more for a week." }, interp: { here: "A cord infarct reaches its worst within 12 hours in 77% of people[@Zalewski2019]. On the note alone, his took two days, stood still for a week and then fell off a step after a drug." } },

/* ---------- pressure and fluid */
"tx-ns": { value: "harm", when: "Day 0 · 11:30",
  alert: { level: "caution", text: "What is low? Pressure 148/86, pulse 78, sodium 138. A liter of saline fills the veins, those of the spine too. Have you asked him what straining and lifting do to his legs? Expert opinion, not a trial: no boluses until you know what this cord cannot bear." },
  result: { action: "1 L IV in 30 minutes", effect: "Pressure 162/92. After 40 minutes both legs buzz as they do when he strains, and the heels slide only half as far. It takes three hours to pass." + REAL },
  interp: { here: "Fluid is a drug. He needs none today: he eats, drinks and makes urine." } },
"tx-lr": { value: "timing", rphase: 4, when: "Day 3 · 14:30",
  alert: { level: "caution", text: "Not now. His blood pressure is normal, and fluid fills the veins, those of the spine too. Have you asked him what straining and lifting do to his legs?" },
  result: { action: "500 mL IV over 1 h, after he had been laid flat", effect: "Pressure 126/72 at 14:45, from 96/58 in the chair. The legs were back at their level of the morning before half the bag was in." },
  interp: { here: "The same bag that would have hurt on Day 0 is allowed on Day 3. What changed is that the fistula was closed." } },
"tx-mivf": { value: "low", alert: { level: "caution", text: "He eats and drinks. 75 mL an hour is 1.8 liters a day into his veins." }, result: { given: false, text: "He drinks enough. A sip-by-sip chart does the job without a line." }, interp: { here: "Write a reason and a stop time for every bag. Here there is no reason." } },
"tx-mannitol": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "caution", text: "Mannitol works on the brain inside a closed skull. In the first half hour it pulls water into the blood and fills the veins; after that he loses liters and his blood pressure falls. Nobody has shown a benefit for a swollen cord." },
  result: { action: "1 g/kg IV (90 g)", effect: "Legs heavier twice: at 20 minutes, with 166/94, and at three hours, after 2.1 L of urine, with 104/60. The swelling on MRI is unchanged." + REAL }, interp: { here: "Wrong organ, and the wrong thing at both ends." } },
"tx-furos": { value: "low", result: { given: false, text: "The idea has logic: less fluid, less pressure in the veins. But the pressure that feeds the cord would fall as well, and no study says which effect wins." }, interp: { here: "He is not overloaded. Leave the balance alone and find the cause." } },
"tx-norepi": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "caution", text: "His mean pressure is 107 without help. Pushing it up is a treatment for a cord that lacks arterial blood. Even after an injury the guideline aims for 75 to 80 at least and no more than 90 to 95, on weak evidence[@Kwon2024]." },
  result: { action: "5 to 8 µg/min through a new central line, mean pressure 118", effect: "Within an hour the legs feel “full of sand” and hip flexion falls to 1. It comes back after the drug is stopped." + REAL },
  interp: { means: "In nine operations the pressure in the veins of the cord was about 74% of the arterial pressure and rose with it[@Hassler1989]. That may be why exertion made him worse, and why more pressure is no treatment before the repair.", pre: { means: "Raising the pressure helps a cord that gets too little arterial blood. It helps nothing else." }, here: "Protect his blood pressure from falling. Do not push it up." } },
"tx-phenyleph": { value: "timing", rphase: 4, when: "Day 2 · 07:55",
  result: { action: "Infusion during the anesthetic, 07:55 to 12:05", effect: "Mean pressure 82 to 96 through the whole operation." }, interp: { here: "Awake he needs none. Under propofol the pressure falls, and there it keeps the mean at 80 or more." } },
"tx-midodrine": { value: "timing", rphase: 4, when: "Day 4", result: { given: false, text: "Considered after the fall to 96/58 in the chair. Two drugs that lower pressure were stopped, stockings and an abdominal binder went on, and the next day he sat with 118/70." }, interp: { here: "Take away what lowers the pressure before adding what raises it." } },
"tx-fludro": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "This is a steroid made to hold salt and water. His blood pressure is high, not low, and his legs got worse on steroids." },
  result: { action: "0.1 mg daily", effect: "After three days: ankles swollen, 164/94 lying down, legs heavier than on any morning before." + REAL }, interp: { here: "The one effect it is given for is the one he cannot use." } },
"tx-labetalol": lowbp("20 mg IV", "Day 0 · 11:00", "108/62"),
"tx-hydralazine": lowbp("10 mg IV", "Day 0 · 11:00", "102/58, pulse 104"),
"tx-nicardipine": lowbp("Infusion, 5 to 10 mg/h", "Day 0 · 11:00", "106/60"),
"tx-amlodipine": { value: "reasonable", when: "Day 0 · 08:20", result: { action: "5 mg by mouth, as at home", effect: "142 to 150 systolic in bed." }, interp: { here: "Continue what he takes at home and do not chase the number. Look at it again the first time he sits in a chair." } },
"tx-lisinopril": { value: "timing", rphase: 3, when: "Day 0 · 19:10", result: { given: false, text: "He had 20 mg at 08:20 today. Held from tomorrow: contrast and possibly an anesthetic are coming, and he needs his blood pressure. Back in week 5." }, interp: { here: "A good drug for a bad week to take it." } },

/* ---------- sugar, stomach, bowel, bladder */
"tx-insulin-ss": { value: "reasonable", rphase: 2, when: "Day 0 · 17:35",
  result: { action: "Lispro before meals by scale", rows: [["08:15", "4 units for 218 mg/dL"], ["12:15", "4 units for 236 mg/dL"]], effect: "The later values are in the flowsheet. Expect them to fall within a day or two of the last steroid." }, interp: { here: "Treat the numbers above 180 and remove the cause." } },
"tx-insulin-gtt": { value: "low", result: { given: false, text: "The sugar is 212 and will be normal in two days. A drip is more likely to end in a sugar of 50 at three in the morning." }, interp: { here: "A few units under the skin are enough." } },
"tx-metformin": { value: "low", result: { given: false, text: "He has no diabetes, and contrast is coming." }, interp: { here: "A1c 5.9%. The steroid is the disease here, and it has been stopped." } },
"tx-ppi": { value: "low", when: "Day 0 · 08:00", result: { action: "40 mg IV, started with the steroid at the other hospital", effect: "No bleeding, no stomach pain." }, interp: { here: "It came with the steroid and can leave with it. Stomach pills outlive their reason unless somebody stops them." } },
"tx-bowel": { value: "core", rphase: 3, when: "Day 0 · 21:00", result: { action: "Senna 17.2 mg at night, polyethylene glycol 17 g daily, a bisacodyl suppository each morning", effect: "First doses at 21:00. His last bowel movement was four days ago.", byPhase: { 4: { effect: "First bowel movement on Day 1, the first in five days, without straining." } } }, interp: { here: "Three or four days between bowel movements and no strength to push. Straining makes his legs tingle, so a soft stool is part of the treatment." } },
"tx-tamsul": { value: "low", when: "Day 0 · 21:00",
  alert: { level: "caution", text: "He has taken it for three months. Do you know how much stays behind after he passes water? It lowers the pressure on standing: in the first four weeks after a start or restart admissions for severe hypotension were about twice as frequent[@Bird2013]." },
  result: { action: "0.4 mg at night, as at home", effect: "The bladder does not notice. The gland is small; it is the muscle that has lost its nerves." }, interp: { here: "It opens a door that was never closed." } },
"tx-oxybut": { value: "harm", when: "Day 0 · 12:00",
  alert: { level: "stop", text: "It relaxes the muscle that should push the urine out. Five small portions in one night can be a full bladder running over. Has anyone scanned it? It also slows the bowel, and his last movement was four days ago." },
  result: { action: "5 mg twice daily", effect: "When the catheter comes out he cannot pass a drop. Dry mouth, no bowel movement for five days." + REAL }, interp: { here: "A drug for a bladder that empties too often. His does not empty." } },

/* ---------- stiffness, numbness, vitamins, infection */
"tx-baclofen": { value: "timing", rphase: 4, when: "Week 5", result: { action: "5 mg by mouth three times a day", effect: "The knees no longer jerk him awake. He walks as well as before." }, interp: { here: "Too early, it takes away the stiffness a weak man stands on. In week 5 the stiff knees at night had become the bigger problem." } },
"tx-tizan": { value: "low", when: "Day 0 · 21:00", alert: { level: "caution", text: "Tizanidine lowers blood pressure and makes people drowsy. He has sleep apnea and a cord that needs its pressure." }, result: { action: "4 mg by mouth", effect: "104/60 an hour later, asleep before the mask is on, legs heavier until midnight." + REAL }, interp: { here: "His stiffness is mild and no trouble in bed." } },
"tx-gbp": { value: "low", when: "Day 0 · 08:20", result: { action: "300 mg three times a day, as at home", effect: "A little drowsy. The soles stay cardboard." }, interp: { here: "It dulls nerve pain. He has numbness, and no drug brings feeling back. Do not raise it, and do not stop it from one day to the next." } },
"tx-pgb": { value: "low", result: { given: false, text: "He already takes gabapentin, a close relative, without benefit." }, interp: { here: "For pain. He has none." } },
"tx-dulox": { value: "low", result: { given: false, text: "No nerve pain and no depression today." }, interp: { here: "Numb is not painful. Ask again in the clinic." } },
"tx-amitrip": { value: "harm", when: "Day 0 · 21:00", alert: { level: "caution", text: "Amitriptyline blocks the bladder and the bowel and lowers the pressure on sitting up. Ask him about his bladder and his bowel first." }, result: { action: "25 mg at night", effect: "The next day his mouth is dry, his bowel is silent, and he is dizzy at 40 degrees." + REAL }, interp: { here: "The wrong side effects for a man with a sick lower cord." } },
"tx-b12": { value: "low", when: "Day 0 · 12:00", result: { action: "1,000 mcg IM", effect: "Harmless, and without effect. The level was 480 before the injection." }, interp: { here: "Cheap and safe, so people give it while they wait. It must not replace the thinking." } },
"tx-copper": { value: "low", result: { given: false, text: "Copper is 108, in the middle of the normal range." }, interp: { here: "Nothing to replace." } },
"tx-acyclovir": { value: "low", result: { given: false, text: "HSV and VZV PCR were negative on Day −11. No fever, no rash, three cells." }, interp: { here: "It strains the kidneys and covers nothing here." } },
"tx-ceftriax": { value: "low", result: { given: false, text: "No fever, a spine that is not tender, no collection on MRI, sterile spinal fluid. The white count of 17 comes from the steroid." }, interp: { here: "Treat a person with an infection, not a number." } },
"tx-vanc": { value: "low", result: { given: false, text: "No sign of an abscess on examination or MRI." }, interp: { here: "The same answer as for ceftriaxone." } },
"tx-dalfam": { value: "low", result: { given: false, text: "It helps some people with multiple sclerosis walk a little faster. He does not have multiple sclerosis and he cannot stand." }, interp: { here: "It can cause seizures, for no gain here." } },
"tx-riluzole": { value: "low", result: { given: false, text: "Sensory level, full bladder, normal arms and tongue: this is not ALS." }, interp: { here: "Calf flickers and brisk knees make people think of it. The numb belly ends the thought." } },

/* ---------- sleep, pain, anesthesia, mood, sex */
"tx-cpap": { value: "reasonable", when: "Day −1 · 23:30", result: { action: "His own machine and mask, 10 cm H₂O", effect: "96% asleep. The machine goes with him to every procedure." }, interp: { here: "He wears it every night at home. A swollen cord does not need nights at 80% oxygen." } },
"tx-o2": { value: "low", result: { given: false, text: "97% on room air." }, interp: { here: "Nothing to correct." } },
"tx-melatonin": { value: "reasonable", rphase: 4, when: "Day 0 · 22:00", result: { action: "3 mg by mouth", effect: "Six hours of sleep after four short nights. The last steroid was 28 hours earlier, which deserves most of the credit." }, interp: { here: "A mild answer to a mild problem. Sleeping pills and sleep apnea do not mix." } },
"tx-apap": { value: "reasonable", rphase: 4, when: "Day 2 · 18:00", result: { action: "1,000 mg by mouth every 8 h until Day 7", effect: "Wound pain 5 of 10 in the recovery room, 2 of 10 on Day 5." }, interp: { here: "Before the operation he had no pain to treat. After it, given by the clock, it saves opioids." } },
"tx-oxycod": { value: "reasonable", rphase: 4, when: "Day 2 to Day 6", result: { action: "5 mg by mouth when needed, seven doses in all", effect: "Good relief. CPAP on for every nap, senna every night." }, interp: { here: "Fine for a wound, for days. It slows the bowel and the breathing, and both are weak points of his." } },
"tx-ibuprofen": { value: "low", alert: { level: "caution", text: "Contrast is likely, and perhaps an operation near the cord. Ibuprofen strains the kidneys and makes wounds ooze." }, result: { given: false, text: "Off the list until the wound has healed." }, interp: { here: "He took it for his back and has had none for two weeks. Keep it that way." } },
"tx-ondans": { value: "reasonable", rphase: 4, when: "Day 2 · 11:40", result: { action: "4 mg IV at the end of the operation", effect: "No nausea." }, interp: { here: "The usual second drug against nausea after an anesthetic is dexamethasone, a steroid. It was crossed out in the plan the day before." } },
"tx-succinyl": { value: "harm", rphase: 4, when: "Day 2 · 07:45",
  alert: { level: "stop", text: "Anesthesia stops you. Muscles that have lost their nerve supply grow receptors over their whole surface. Succinylcholine opens all of them at once and lets potassium out, and the heart can stop[@Martyn2006]. His legs have been denervated for weeks to months." },
  result: { action: "80 mg IV for the tube", effect: "Potassium 3.9 to 6.9 in four minutes, wide complexes on the monitor. Calcium, insulin with glucose, bicarbonate. Sinus rhythm after six minutes. The operation is put off by a day." + REAL }, interp: { here: "Rocuronium does the same job without the potassium." } },
"tx-rocuronium": { value: "reasonable", rphase: 4, when: "Day 2 · 07:45", result: { action: "50 mg IV once, for the tube", effect: "Easy intubation. It had worn off when the surgeon needed the motor potentials." }, interp: { here: "One dose only: a paralyzed muscle cannot tell the surgeon that the cord is in trouble." } },
"tx-sertral": { value: "timing", rphase: 4, when: "Month 3", result: { given: false, text: "Screened at three and six months. Low days, but he teaches his apprentices and sleeps. He wants to talk, not a tablet." }, interp: { means: "Depression was diagnosed in 22.2% of people with a spinal cord injury (95% CI 18.7 to 26.3)[@Williams2015].", here: "Ask at every visit. The first days are for the legs; the hard weeks come at home." } },
"tx-sildenafil": { value: "timing", rphase: 4, when: "Month 3", result: { given: false, text: "Urology chose tadalafil 10 mg as needed, which works for longer. Partial erections. Not with nitrates, and with an eye on his blood pressure." }, interp: { means: "In men with erectile dysfunction after a spinal cord injury 47.6% of attempts succeeded with tadalafil, against 16.8% with placebo[@Giuliano2007].", here: "He told nobody for months. It is worth asking, because it can be treated." } }
});

/* ================================================================== nursing, monitoring, safety */
Object.assign(I, {
"nur-foley": { value: "core", when: "Day 0 · 10:55",
  result: { action: "14 French catheter, clear urine", rows: [["At once", "690 mL"]], effect: "He says: “I didn’t know I was carrying that around.”" },
  interp: { here: "The first thing you can fix today. A bladder stretched beyond 600 mL for days loses the strength it has left, and the kidneys are next in line." } },
"nur-cath": { value: "timing", rphase: 4, when: "Day 5 · 09:40",
  result: { action: "Bladder scan after voiding, catheter every 6 h, more often above 500 mL", effect: "He voids 120 mL and 410 mL stay behind. His hands are good, and from the next day he learns to do it himself. On Day 9 it is 350 to 450 mL each time." }, interp: { here: "On Day 0 he needs a catheter that stays. From Day 5 on, going in and out four times a day is better: fewer infections, and he can go home with it." } },
"nur-io": { value: "reasonable", when: "Day 0 · 10:00", result: { action: "Every volume in and out", effect: "The night sheet adds up to 450 mL in five voids and 700 mL drunk. The column “bladder scan” says “not done” five times." }, interp: { here: "The sheet was there all night. Five small voids in a row are a finding." } },
"nur-turn": { value: "core", when: "Day 0 · 11:15", result: { action: "New position every 2 h, heels off the mattress, foam on the sacrum, low-air-loss mattress", effect: "The night nurse had begun with it. The red patch of 3 by 4 cm still turns white under a finger." }, interp: { here: "He cannot feel the pressure and cannot move away from it. The patch over the sacrum is the warning." } },
"nur-scd": { value: "core", rphase: 2, when: "Day 0 · 17:20", result: { action: "Sleeves on both legs, off only for washing and skin checks", effect: "No clot, skin intact." },
  interp: { means: "In 2,876 people who could not walk after a stroke, sleeves lowered clots in the large leg veins from 12.1% to 8.5%. Skin breaks on the legs went from 1% to 3%[@Dennis2013].", here: "They work from the first hour and do not get in the way of any procedure. Look at the skin, because he will not feel a sore." } },
"nur-neuro-q4h": { value: "core", when: "Day 0 · 12:00", result: { action: "Heel slide, foot up, upper edge of the numbness, bladder, every 4 h", effect: "First check at noon: hips 2, knees 3−, ankles 1, numb to the navel. A pen line marks the edge." }, interp: { here: "Say what to look for. “Neuro checks” for a brain watch the pupils. His nurse has to lift the sheet and look at the legs." } },
"nur-neuro-q1h": { value: "timing", rphase: 4, when: "Day 2 · 13:00", result: { action: "Power and feeling every hour for 12 h after the operation, then every 2 h", effect: "Unchanged until Day 3 at 14:20, when the nurse sees both hips fall from 2 to 1 in the chair." }, interp: { here: "Every hour on Day 0 only costs him the night. After an operation on the cord it is the alarm that works." } },
"nur-bp-goal": { value: "core", when: "Day 0 · 11:00", result: { action: "Mean pressure 80 or more; call below 80 or above 120. No treatment for 150 systolic", effect: "107 at your visit. The sheet now says why nobody treats 150 systolic." },
  interp: { means: "For injured cords a guideline suggests a mean pressure of at least 75 to 80 and no active push beyond 90 to 95, on weak evidence[@Kwon2024]. For his illness there is no trial.", here: "Write the number and the reason. The usual reflex on a ward is to treat 150 systolic, and that is the harmful direction." } },
"nur-hob30": { value: "reasonable", when: "Day 0 · 11:00", result: { action: "Head of the bed at 30 to 40 degrees", effect: "Comfortable, breathes well with CPAP." }, interp: { here: "No study says which position suits his cord. Comfort, skin and breathing decide, and so does the pressure when he is raised." } },
"nur-flat": { value: "low", when: "Day 0 · 11:00", result: { action: "Flat on his back", effect: "He tolerates twenty minutes. The sacrum gets redder and the mask leaks." }, interp: { here: "Lying flat is for low pressure, and his is 148/86. Keep the order for the day it falls." } },
"nur-bedrest": { value: "low", when: "Day 0 · 11:00", result: { action: "Bed rest", effect: "He lies still, and that is what his skin, his bowel and his veins like least." }, interp: { here: "He cannot stand, but he can sit, with help. Nothing in his spine is unstable." } },
"nur-mobility": { value: "timing", rphase: 4, when: "Day 3 · 14:12", alert: { level: "caution", text: "He cannot stand, and his trunk is weak below the navel. Pressure lying and sitting first, two people, a belt, and somebody who watches his legs." },
  result: { action: "Chair for the first time, 26 hours after the operation", effect: "After eight minutes both legs “go like lead”: 96/58, pulse 104. Flat again, and 25 minutes after the start everything is back. From Day 4 with stockings and binder: 118/70, and he stays up." }, interp: { here: "Right idea. The way there is slow: raise the head in steps, stockings and binder on, pressure every time." } },
"nur-stockings": { value: "timing", rphase: 4, when: "Day 4 · 10:00", result: { action: "Compression stockings to the thigh and an abdominal binder, on before he sits up", effect: "118/70 in the chair, legs unchanged at 2, 3− and 1." }, interp: { here: "Nerves from T6 down no longer tighten the vessels of his belly and legs. The binder does it for them." } },
"nur-fall": { value: "reasonable", when: "Day 0 · 10:00", result: { action: "Mechanical lift and two people for every transfer, bed low, bell on his left", effect: "No fall." }, interp: { here: "Both knees give way at once. Never leave him alone on the edge of the bed; he tips backward." } },
"nur-npo": { syn: "npo nothing by mouth nothing to eat after midnight fasting empty stomach", value: "timing", rphase: 3, when: "Day 1 · 00:00", result: { action: "Nothing to eat after midnight, water until 06:00", effect: "Fasting for the first procedure of the morning." }, interp: { here: "He swallows well, so no reason to fast before tonight." } },
"nur-diet-reg": { value: "reasonable", when: "Day 0 · 12:00", result: { action: "Regular diet with more fiber, fewer sweets while the sugar is high", effect: "He eats the pot roast and sends back the jello." }, interp: { here: "He swallows normally. Fiber and water are part of the bowel program." } },
"nur-glucose": { value: "reasonable", when: "Day 0 · 08:10", result: { action: "Before meals and at bedtime", rows: [["08:10", "218 mg/dL", "", "H"], ["12:10", "236 mg/dL", "", "H"]], effect: "The later values are in the flowsheet." }, interp: { here: "Two days of finger sticks after the last gram are enough." } },
"nur-tele": { value: "low", when: "Day 0 · 10:00", result: { action: "Heart monitor", effect: "Sinus rhythm all night, eleven false alarms." }, interp: { here: "The slow pulse and wild pressure of cord injury come from lesions above T6. His begins at T6 and his pulse is steady." } },
"nur-spo2": { value: "reasonable", when: "Day 0 · 22:00", result: { action: "Finger probe at night, with CPAP", effect: "95 to 97%." }, interp: { here: "For the sleep apnea, above all on nights after sedation." } },
"nur-splint": { value: "reasonable", when: "Day 0 · 16:30", result: { action: "Soft splints that hold both feet at a right angle, at night", effect: "The ankles stay loose. Skin checked twice a day." }, interp: { here: "Feet that hang for weeks stay down. He will need them flat on the floor." } },
"nur-spine": { value: "low", when: "Day 0 · 10:00", result: { action: "Log roll, no sitting", effect: "The physical therapist asks which bone is broken. None is. Order removed at noon." }, interp: { here: "For an unstable spine. His bones are intact." } },
"nur-fluidres": { value: "low", when: "Day 0 · 12:00", result: { action: "1 liter a day", effect: "Thirsty, dark urine, harder stool. Lifted the next day." }, interp: { here: "No boluses does not mean dry. Let him drink when he is thirsty." } },
"nur-code": { value: "reasonable", when: "Day 0 · 20:10", rphase: 3, result: { action: "Talk about what he would want", effect: "Full code. Diane is his health care agent. What matters to him: “I want to sleep upstairs.” It goes on the whiteboard." }, interp: { here: "Ask what he wants to get back to in the same talk. It decides more than the code status will." } },
"nur-alertcard": { value: "core", rphase: 4, when: "Day 1 · 17:00", result: { action: "Allergy field: “Corticosteroids: neurological worsening.” A card for his wallet, a letter to the family doctor and the pain clinic", effect: "In the operating room somebody reaches for dexamethasone against nausea. The screen stops them." }, interp: { here: "It is not an allergy, but that field is the only one that shouts at the next prescriber." } },
"nur-discharge": { value: "reasonable", rphase: 4, when: "Day 9 · 11:00", result: { action: "Written plan for him and Diane", effect: "Call the same day for weaker legs, a higher numb level, new retention, fever, a leaking wound or a swollen calf. No steroid by any route before the three-month scan. He keeps the paper; she keeps the calendar." }, interp: { here: "The step down that they reported twice by phone and that was explained away is now the first item on the list." } }
});

/* ================================================================== consults: colleagues with opinions, some of them wrong */
const say = (value, when, by, text, here, more) => { const o = Object.assign({ value, when, result: { by, text }, interp: { here } }, more); if (o.images){ o.result.images = o.images; delete o.images; } return o; };
Object.assign(I, {
/* ---------- the ones who decide */
"c-nrad": say("core", "Day 0 · 13:30", "neuroradiology attending", "Bring me the disc and tell me the story, not the label. Many of the scans that reach me with the word myelitis on the request show something else.\nThe long bright cord is real, and it runs into the conus. Before I say more, put your finger on the white fluid behind the cord at T5 and move it down to L1. Then look at the slices after contrast, one vertebra at a time. Tell me what you see. My reading is with the images, under the report button.\nThere is a free hour on the scanner at 15:00. You tell me what to look for.", "A radiologist answers the question on the request. A second reading with the whole story finds what a first reading with the wrong question missed.", { rphase: 2 }),
"c-nsgy": say("core", "Day 0 · 18:30", "attending on call", "I have both scans open, and those vessels should not be there. You want to know whether I can operate tonight. I will not cut on an MR angiogram: the level can be off by one, and I need to know where the artery to the lower cord comes from. Get me the catheter film first.\nI am holding a room for Day 2, first case. The enoxaparin from 17:20 is fine, no more until I say so. No steroid, no fluid boluses, mean pressure 80 or more.\nCall me tonight if he loses the heel slide or if the numbness climbs.", "Call the surgeon before the angiogram and not after it. The room was held 36 hours ahead.", { rphase: 3 }),
"c-nir": say("core", "Day 0 · 18:30", "neurointerventional attending", "First case tomorrow, 08:00, right groin. I start at left T8, where your MR angiogram points, and then I inject every level from T4 to L4 on both sides. When a study like this is called normal by mistake, either the finding was on the film and nobody saw it, or a level was never injected. I would like to do neither. I also need the artery of the lower cord.\nCreatinine 0.9 and no allergies: fine. No general anesthetic. He stays awake and holds his breath for each run, and an anesthesiologist gives the light sedation because of his apnea.\nIf I could close it from the inside, I will call neurosurgery from the console before I do anything. I marked the vein on your thin slices.", "An angiogram ordered with a question, a side and a level takes less time and less contrast.", { rphase: 3, images: ["k_thin"] }),
"c-anes": say("reasonable", "Day 0 · 19:15", "anesthesia attending", "Sleep apnea on CPAP, weak legs for weeks, blood pressure pills this morning. For the angiogram: awake, light sedation, one of us in the room, his own machine beside him.\nIf it comes to an operation: arterial line before induction, mean pressure 80 or more from the first minute, propofol and remifentanil so that you can record motor potentials. No succinylcholine, with legs like these the potassium can stop his heart[@Martyn2006]. And I have crossed dexamethasone off the nausea list. If steroids did this to him, it is not going to happen on my table.", "Two drugs that nobody else had thought of, one of them a hidden steroid.", { rphase: 3 }),

/* ---------- the requesting team and the two who are ready to treat */
"c-medicine": say("reasonable", "Day 0 · 10:45", "Hospital Medicine attending", "We called you, so we are all ears. I have no feelings for the word myelitis; I want him to walk. Tell me what to stop and I stop it now. Tell me what to say to apheresis, they have called twice.\nOne thing from the night nurse that did not make it to rounds: he told her, “Two bags of that stuff and my legs quit.”\nAnd yes, I wrote “rectal exam deferred”. Go ahead.", "The team that calls is the best ally you have, and it holds the drug chart."),
"c-neuroimm": say("reasonable", "Day 0 · 10:15", "neuroimmunology attending", "A long lesion, severe, failing steroids: I worry about AQP4 disease, and there the clock matters. In one large series the chance of full recovery fell from 50% when plasma exchange started on day 0 to between 1% and 5% after day 20[@Bonnan2018]. I would exchange him today and not wait for the antibody. Rituximab can wait until it is positive.\nTwo things bother me. Three cells is very little for an attack this bad. And all I have been told is “two weeks”. If the story is longer than that, call me back, because then I am wrong.", "A good argument for the disease on the label. It rests on two weeks. Ask him when his legs were last normal."),
"c-apheresis": say("low", "Day 0 · 10:05", "apheresis physician", "We can start at 15:00 if he has a line by then: five exchanges, every other day, about 3.5 to 5 liters each. I need a diagnosis for the consent form, and “myelitis, antibodies pending” is thin.\nHe took lisinopril at 08:20. With albumin that can crash the pressure, so I would rather wait 24 hours. Send AQP4 and MOG before the first session, because we wash the antibodies out.\nIf you are still arguing about the diagnosis, finish the argument. The machine will be here tomorrow.", "A service that asks for the diagnosis before it starts does you a favor."),
"c-ir": say("low", "Day 0 · 10:30", "interventional radiology", "The 14:00 slot for the tunneled catheter is yours. INR 1.0, platelets 268, enoxaparin on hold: ready when you are. Tell me by 13:00 whether you still want it. I have a woman without a dialysis line who does.", "Cancel early. Someone else needs the room."),

/* ---------- neurology */
"c-neuro": say("low", "Day 0 · 09:41", "operator", "That is you, since 09:40. The tele-neurologist of the other hospital saw him for twenty minutes on a screen and is a phone call away.", "The consult has reached the right desk."),
"c-stroke": say("low", "Day 0 · 10:40", "vascular neurology attending", "Not an infarct of the cord. In 133 spontaneous infarcts 102 reached their worst within 12 hours[@Zalewski2019]. He walked into the other hospital, and he lost his legs 27 hours after a drug. Please do not push his blood pressure up on our account; there is no blocked artery to save.\nI asked him when his legs were last normal and got a longer answer than the note has. Ask him yourself.\nIf anyone ever tells you “ten minutes, with chest pain”, call us and scan the aorta first.", "A no with a reason, and a hint worth following."),
"c-neuromusc": say("reasonable", "Day 0 · 11:45", "neuromuscular attending", "Thin calves that flicker, no ankle jerks, and brisk knees above them. People will say ALS. ALS does not make you numb to the navel and does not take the bladder, and his tongue and hands are fine.\nI can do nerve conduction and a needle study at the bedside when he is back from the scanner. I expect lost motor cells from L5 to S2 with a normal sural nerve. That puts it inside the lower cord. It will not tell you why.", "The electrical test confirms a place. The cause has to come from the time course and the pictures."),
"c-neuroonc": say("reasonable", "Day 0 · 14:30", "neuro-oncology attending", "A tumor inside the cord can take months, swell it and take up contrast, so the question is fair. I looked at your disc. The uptake is patchy and leaves out a whole segment, there is no mass and no cyst, and the dots behind the cord are the most interesting thing on the film. Steroids usually help our patients, at least for a week.\nPlease do not biopsy this. Find out what those vessels are first.", "The second specialist who looks at the pictures and not at the report.", { rphase: 2 }),
"c-autonomic": say("timing", "Day 4 · 11:00", "autonomic disorders", "The fall to 96/58 in the chair is no mystery and needs no tilt table: signal up to T6, a week in bed, an operation, amlodipine and tamsulosin. You have stopped the two you could stop. Stockings, binder, head of the bed up in steps, water before sitting. I would add midodrine only if he still cannot sit by Day 7.", "He sat with 118/70 on Day 4, so the tablets stayed in the drawer.", { rphase: 4 }),
"c-nicu": say("low", "Day 0 · 11:20", "neurocritical care fellow", "He breathes well, coughs well and needs no drip, so he can stay where he is. Call us if the mean pressure falls below 80 and stays there, if the numb level climbs above the nipples, or if his cough gets weak. After an operation on the cord we take him for a night if you want hourly checks.", "Step-down is the right place, with clear triggers."),
"c-rrt": say("low", "Day 0 · 10:00", "rapid response nurse", "Four minutes to the bedside. 148/86, 78, 97% on room air, wide awake and finishing a crossword. Nothing for us to run. It is an emergency all the same, only a slow one. That is your department.", "Stable vital signs, unstable cord."),

/* ---------- spine, pain, rehabilitation */
"c-ortho": say("low", "Day 0 · 11:30", "spine surgery fellow", "Moderate stenosis at L4-L5, legs that tire on walking, two injections that did not hold. That is a good story for a decompression and I can offer Thursday. The myelitis is yours.", "Wrong, for the same reason as everybody before: the lumbar film was read and the knees were not tested. A canal that is tight at L4-L5 cannot make knee jerks brisk or numb a man to the navel."),
"c-pain": say("low", "Day 0 · 11:40", "pain medicine fellow", "We know him. Lumbar stenosis, two L4-L5 epidurals, both “tolerated well”. The third one was offered and is still open; we can do it today while he is in the house. Methylprednisolone acetate 80 mg, twenty minutes.", "“Tolerated well” was written in the recovery room. Ask his wife about the evenings. This injection would be the most harmful order of the day."),
"c-pmr": say("core", "Day 0 · 15:30", "rehabilitation attending", "Thank you for calling on the first day and not on the last. Start now: turns, heels, splints at night, sitting balance twice a day, a bladder that never holds more than 500 mL, a bowel movement every other day.\nI cannot set goals until somebody tells me what this is. I will examine him three days after whatever you do and write the plan then.\nThe fourteen steps go on the whiteboard.", "Rehabilitation begins with the first turn in bed. The full examination and the plan follow three days after treatment.", { rphase: 2 }),
"c-pt": say("core", "Day 0 · 11:50", "physical therapist", "Two people and a belt: no weight on either leg. He sits only with both hands down.\nThe transfer letter says “weaker”, and I like numbers, so I called my colleague at the other hospital. Day −4 at 16:20: ten meters with a walker. Day −3 at 10:00: five meters, two rests. Day −2 at 10:15: two people cannot get him up.", "The therapists had measured what the doctors described. Write their times down."),
"c-ot": say("reasonable", "Day 0 · 15:00", "occupational therapist", "His arms are normal, so he can learn almost anything: a sliding board, dressing in bed, later his own catheter. Bell and phone go on his left, he is left-handed. At home there are fourteen steps, a couch he hates and a bathroom on each floor. That is better news than most houses give me.", "This plan starts from what works, not from what is lost.", { rphase: 2 }),
"c-voc": say("timing", "Month 4", "vocational rehabilitation", "He will not go back up a ladder and says so before I can. The union runs an apprentice school with a wiring lab and two mornings free. He needs a stool, a parking space and a bathroom nearby.", "He teaches two mornings a week, from a stool.", { rphase: 4 }),

/* ---------- medicine and its branches */
"idc": say("low", "Day 0 · 11:30", "infectious diseases attending", "No fever, no tender spine, three cells, sterile cultures, HSV and VZV negative. The 17,000 white cells are four grams of steroid: all mature, no bands. No antibiotics and no acyclovir from us.\nSend HIV and syphilis once, they are cheap and both can be treated. If someone insists on rituximab, I want hepatitis B back first.", "A clear no, with two tests worth having."),
"rheum": say("low", "Day 0 · 11:55", "rheumatology attending", "No rash, no ulcers, no dry mouth, no joints, a normal ESR. Lupus or Behçet disease that begins in the cord of a man of 64 would be a case report. If the ANA comes back 1:80, do not call: 13% of healthy people have that[@Tan1997].", "This reply saves you a panel."),
"c-onc": say("low", "Day 0 · 12:00", "medical oncology", "No cancer, no weight loss, a clean colonoscopy. There is nothing for us to treat. If the cord problem stays unexplained, a CT of chest, abdomen and pelvis is a sensible first look. Call when you have tissue.", "Reasonable, and not today’s question."),
"c-heme": say("low", "Day 0 · 12:05", "hematology fellow", "The white count is the steroid. Please do not send a clotting panel without a clot. He should be on 40 mg of enoxaparin today; I see that it was stopped for a line. Is the line still happening?", "A fair question from someone who has never met him: what is the line for?"),
"c-endo": say("low", "Day 0 · 12:10", "endocrinology attending", "Four days of a gram: stop it, no taper. In studies of asthma only 1.4% of people had trouble with their adrenals after less than 28 days[@Broersen2015]. Please do not send a cortisol tomorrow. It will be low, somebody will treat it, and he is back on steroids.\nThe sugar will be normal in two days. A1c 5.9% is a matter for his own doctor in three months.", "Good advice before the mistake is made."),
"c-nephro": say("low", "Day 0 · 12:20", "nephrology attending", "Creatinine 0.9 after days with more than 600 mL in the bladder: he was lucky. Leave the catheter in. Contrast is fine at this kidney function, no special fluids needed. Hold lisinopril on the day of any arterial contrast, and no ibuprofen.", "“No special fluids” is the useful part."),
"c-uro": say("reasonable", "Day 0 · 14:00, addendum 16:30", "urology resident, then attending", "Resident: slow stream and three trips a night at 64 is a prostate until shown otherwise. Continue tamsulosin, we take the catheter out in a week.\nAddendum, attending: I examined him. The gland is soft and about 30 mL. When I squeeze the glans nothing happens at the anus, and he cannot feel the paper. This bladder has lost its nerves, not its way out. Catheter for now, then in and out every six hours. Urodynamics in three months, not next week.\nHe also told me about his erections, once the door was closed. We can help with that later. Put me on the follow-up list.", "The first answer is the one he got by telephone three months ago. The second one came from an examination.", { rphase: 2, abn: true, ev: ["e_bcr_absent"] }),
"c-gi": say("low", "Day 0 · 14:15", "gastroenterology fellow", "Constipation for months, weak tone, no anal wink: that is not a colon problem. No scope. A suppository after breakfast, senna at night, polyethylene glycol, and a footstool for the day he can sit on a toilet. He should not strain.", "Another organ that points to segments S2 to S4.", { rphase: 2 }),
"c-cards": say("low", "Day 0 · 14:40", "cardiology attending", "Sinus rhythm, 76. He helped carry ninety pounds up a ramp two weeks ago without chest pain. No stress test and no delay from our side, whatever you plan. Keep the statin. Do not chase 150 systolic in a man with a sick cord.", "Cleared without a test, which is a skill of its own.", { rphase: 2 }),
"c-vasc": say("low", "Day 0 · 10:50", "vascular surgery resident", "Strong pulses down to both feet, warm toes, no mass in the belly, and his family doctor measured normal ankle pressures months ago. Legs that tire with pulses like these are not our kind of claudication. Look at the cord or the canal.", "One of three reasons for legs that tire is out."),
"c-pulm": say("low", "Day 0 · 15:10", "pulmonology attending", "His machine says 7.1 hours a night at 10 cm, with 2 events an hour. Perfect use. Keep it on for every sleep, naps after sedation included. Vital capacity 4.2 liters. The chest CT, if you did one, has no nodes at the hila, so I have nothing to sample for sarcoidosis.", "His lungs are ready for an anesthetic.", { rphase: 2 }),
"oph": say("low", "Day 0 · 13:40", "ophthalmology resident", "20/25 with each eye, 14 of 14 color plates, no afferent defect, pink sharp discs. The nerve fiber layer is normal in both eyes. If he ever had optic neuritis, it left no trace. Nothing here supports neuromyelitis optica or multiple sclerosis.", "A normal result that takes a little weight off the first diagnosis.", { rphase: 2, ev: ["e_optic_normal"] }),
"c-genetics": say("low", "Day 0 · 15:20", "clinical genetics", "He climbed ladders for forty years, his mother walks the mall at 88, and a numb level on the trunk belongs to none of our diseases. No test. If he had come with stiff legs since school and a father in a wheelchair, we would talk.", "A family history of three sentences did the work of a gene panel.", { rphase: 2 }),
"c-psych": say("low", "Day 0 · 11:15", "consultation psychiatry", "Talkative and short of sleep after four grams of steroid. No false beliefs, no agitation, sound judgment. It should fade within days of the last dose. Melatonin if he wants something.\nLook again in a month. After an injury of the cord about one person in five has a depression[@Williams2015], and he is the kind who will say he is fine.", "Fine today. The date to ask again is in the reply."),
"c-pall": say("low", "Day 0 · 12:30", "palliative care nurse practitioner", "He is frightened and he jokes about it. He has a problem that may still be fixable, so I am not the one he needs this morning. If the news turns bad, or if you want someone else in the room when you tell him what the steroids may have done, call me.", "Kind, and right about the timing."),
"c-ethics": say("low", "Day 0 · 19:00", "ethics consultant", "He has capacity, he has a health care agent, and nobody disagrees about what he wants. Telling him that a treatment has probably harmed him is not a dilemma. It is owed to him, today, in plain words.", "No committee needed.", { rphase: 3 }),
"c-legal": say("reasonable", "Day 0 · 19:05", "risk management", "Tell him and his wife tonight, before they hear it from someone else: what happened, what you think it means, what you do not know, what comes next. You may say that you are sorry.\nIn the chart: doses, times, findings. No adjectives, no blame for the other hospital, and nobody edits an old note. File a safety report. Call the other hospital yourself; they will want to know.", "The conversation is in the family meeting note.", { rphase: 3 }),

/* ---------- the rest of the house */
"c-pharm": say("core", "Day 0 · 10:20", "clinical pharmacist", "Methylprednisolone, one gram each: Day −4 at 18:10, Day −3 at 17:45, Day −2 at 18:05, Day −1 at 17:30. Dose 5 is written for 18:00 today, and I mix it at five.\nHome drugs, checked against Diane’s card: lisinopril, amlodipine, atorvastatin, gabapentin, tamsulosin. The last two are new this year. One makes him drowsy, the other lowers his blood pressure when he sits up. Neither weakens legs. No blood thinner.\nIf you want to change anything about the steroid, call me before five.", "He gives you the clock of the drug. Put it beside the notes of the nurses and the therapists."),
"c-wound": say("reasonable", "Day 0 · 13:00", "wound care nurse", "Sacrum: red, 3 by 4 cm, turns white when pressed, skin closed. Not a pressure injury yet. Foam dressing, low-air-loss mattress, turns every two hours, heels in the air. No ring cushions. I come back tomorrow. If it no longer blanches, call me the same hour.", "The day to prevent a pressure injury is the day before it.", { rphase: 2 }),
"c-nutrition": say("low", "Day 0 · 15:40", "dietitian", "Good appetite, 91 kg, eight pounds up this year. Fewer sweets until the sugar is normal, protein with every meal for his skin, 30 g of fiber and about two liters to drink over the day. No fluid restriction, and no need for a drip.", "Two liters by mouth over a day is not a bolus.", { rphase: 2 }),
"c-slp": say("low", "Day 0 · 12:15", "speech and swallow therapist", "Speech clear, three ounces of water without a cough. Regular diet. I wish all my mornings were like this.", "Normal, as the examination had said."),
"c-resp": say("low", "Day 0 · 12:15", "respiratory therapist", "4.2 liters, strong cough, clear bases. CPAP at 10, mask fits. I check him once a day and will be there after any sedation.", "Nothing threatens his breathing."),
"c-sw": say("reasonable", "Day 0 · 11:00", "social worker", "Diane drove behind the ambulance last night and has slept in a chair. I found her a room across the street. She asks about his health plan through the union and about disability papers; I have both.\nShe also asked me whether anyone here would like to see her kitchen calendar. She has written down every bad week of the past year. I said I would pass it on.", "Read that last paragraph again, then go and ask her."),
"c-cm": say("reasonable", "Day 0 · 18:50", "case manager", "The insurer approved this transfer for plasma exchange. If that is off, I need one sentence from you tonight with the new reason, or they will ask on Monday. For inpatient rehabilitation he must manage three hours of therapy a day; I will send the first papers on Day 5.", "One sentence tonight saves a week of phone calls.", { rphase: 3 }),
"c-chaplain": say("low", "Day 0 · 16:00", "chaplain", "He wanted help with a crossword, not a prayer. Then he talked about Tyler, his apprentice, who thinks the breaker panel did this and has not slept since. Could one of you find a way to let the young man know that it was not the panel?", "Ray called Tyler himself that evening.", { rphase: 2 })
});

/* ================================================================== the rest of the house: orders whose ordinary default would contradict this patient, and the remaining services */
const cant = (text, here, more) => Object.assign({ value: "low", result: { given: false, text: "Not done. " + text }, interp: { here } }, more);

/* ---------- spinal fluid, second page: the same empty tube */
Object.entries({
  "csf-lactate": "It helps to tell bacteria from viruses. He has neither: three cells and sterile cultures.",
  "csf-xantho": "It looks for old blood after a hemorrhage. The fluid was clear, with two red cells, and he had no headache.",
  "csf-16s": "It looks for bacteria that a culture misses. Nothing in this fluid asks for one.",
  "csf-mngs": "A wide search for germs. It earns its price when the fluid is full of cells and the cultures are silent. His holds three.",
  "csf-vzv-ab": "The PCR for this virus was negative on Day −11, and he has had no rash.",
  "csf-entero": "Viruses that inflame the cord bring fever and cells. He has had neither.", "csf-wnv": "Viruses that inflame the cord bring fever and cells. He has had neither.", "csf-arbo": "Viruses that inflame the cord bring fever and cells. He has had neither.",
  "csf-cmv": "A virus of people without defenses. His were normal until the steroids.", "csf-ebv": "A virus of people without defenses. His were normal until the steroids.", "csf-hhv6": "A virus of people without defenses. His were normal until the steroids.",
  "csf-hiv": "A blood test answers this.",
  "csf-jcv": "It looks for a brain infection of people with weak immunity. His brain MRI is normal.", "csf-measles": "It looks for a late brain disease after measles in childhood. His mind is clear.",
  "csf-crag": "Fungi raise the cells and lower the glucose. His were 3 and 64.", "csf-fungal": "Fungi raise the cells and lower the glucose. His were 3 and 64.", "csf-histo": "Fungi raise the cells and lower the glucose. His were 3 and 64.", "csf-cocci": "Fungi raise the cells and lower the glucose. His were 3 and 64.",
  "csf-tp": "The blood test comes first. Order that one.",
  "csf-lyme": "No tick, no rash, no facial palsy, and three cells.",
  "csf-toxo": "A parasite that makes round lesions in the brain of people with weak immunity.", "csf-cystic": "No travel, and no cyst on any scan.", "csf-whipple": "No diarrhea, no weight loss, no strange eye movements.",
  "csf-myd88": "It looks for lymphoma. The cytology from before the steroids was clean.", "csf-ctdna": "It looks for tumor DNA. Look at the pictures of the cord first.", "csf-gct": "Markers of a tumor of children and young adults.",
  "csf-ae": "It looks for inflammation of the brain. His mind is clear and his brain MRI is normal.", "csf-nmdar": "It looks for inflammation of the brain. His mind is clear and his brain MRI is normal.",
  "csf-gfap": "This antibody can inflame the cord, nearly always together with headache, confusion and many cells.",
  "csf-1433": "A test for dementia. His mind is clear.", "csf-ttau": "A test for dementia. His mind is clear.", "csf-rtquic": "A test for prion disease. His mind is clear.", "csf-ad": "A test for dementia. His mind is clear.", "csf-asyn": "A test for Parkinson disease and its relatives. His arms are quick and steady.",
  "csf-hcrt": "A test for narcolepsy. He is awake, too awake since the steroids."
}).forEach(([id, here]) => { I[id] = Object.assign({}, I["csf-nfl"], { interp: { here } }); });

Object.assign(I, {
/* ---------- bedside, lungs, sleep, heart: he cannot stand and he has sleep apnea */
"stand-10": { value: "low", when: "Day 0 · 10:20", result: { rows: [["Lying, 5 min", "148/86 mmHg, 78 bpm"], ["Standing", "Not possible: both knees give way"]] }, interp: { here: "He cannot stand. Measure lying and sitting instead: that is the test he can do." } },
"tilt": cant("He has never fainted, and he would hang in the straps.", "Lying and sitting pressures ask the same question at the bedside."),
"breath-count": { value: "reasonable", when: "Day 0 · 10:15", ev: ["h_upper_normal"], result: { rows: [["Count on one breath", "38", "About 50 in healthy adults; > 25 usually adequate"]] }, interp: { here: "Good breath for a lesion that starts at T6. It costs nothing, so repeat it if the numb level climbs." } },
"pft": { value: "low", rphase: 2, when: "Day 0 · 14:30", result: { rows: [["FVC, sitting", "4.2 L (87% predicted)", "≥ 80% predicted"], ["FVC, lying", "4.0 L (fall 5%)", "Fall < 10–15%"], ["FEV1/FVC", "0.78", "≥ 0.70"], ["DLCO", "88% predicted", "≥ 75%"]], text: "IMPRESSION: Normal, in spite of 25 pack-years." }, interp: { here: "The breathing muscles are spared. A cough and a count to 38 had said so." } },
"oxim-night": { value: "low", rphase: 3, when: "Day 1 · 06:00", result: { rows: [["Average oxygen saturation, on CPAP", "96%", "≥ 92%"], ["Time below 88%", "0 min", "< 5 min"], ["Dips of 4% or more", "2 per hour", "< 5"]] }, interp: { here: "His machine does its work. The nurse’s finger probe shows the same for free." } },
"psg": cant("Sleep laboratory: he was diagnosed years ago and sleeps with CPAP every night. The card in his machine shows 7.1 hours a night and 2 events an hour.", "The question has been answered, and the answer is on his bedside table."),
"hsat": cant("He has known sleep apnea and wears CPAP. A home test is for people who do not know yet.", "The question has been answered, and the answer is on his bedside table."),
"autonomic": cant("Autonomic laboratory: he cannot stand for the tilt, and no result would change the plan of today.", "Three questions are the better test: bladder, bowel, erections. Most people never ask the third."),
"tst": cant("It needs an hour in a heat chamber.", "It would show where the skin stops sweating. A pin and a cold fork draw the same line in two minutes."),
"abpm": cant("He already has a cuff on his arm: 146 to 158 systolic since he arrived.", "A test for the family doctor, months from now."),
"stress": cant("Cardiology: no chest pain, a normal ECG, and two weeks ago he helped carry ninety pounds up a ramp. He cannot walk on a treadmill today.", "His work was the stress test, and he passed it."),
"cd4": { value: "low", rphase: 2, when: "Day 0 · 17:00", result: { rows: [["CD4+ T cells", "512 cells/µL", "365–1,437"], ["CD4/CD8 ratio", "1.6", "0.7–3.1"], ["Total lymphocytes", "1,190 cells/µL", "1,000–4,000"]] }, interp: { here: "Low normal, as after four grams of steroid. The question behind it is HIV, and a test for HIV answers it better." } },
"cd19": { value: "low", rphase: 2, when: "Day 0 · 17:00", result: { rows: [["CD19+ B cells", "143 cells/µL", "90–539"], ["CD19+ share of lymphocytes", "12%", "5–20"]] }, interp: { here: "It follows the effect of rituximab. He has had none and needs none." } },

"dfe": { value: "low", rphase: 2, when: "Day 0 · 13:40", ev: ["e_optic_normal"], result: { rows: [["Visual acuity with his glasses, right and left", "20/25 and 20/25", "20/20"], ["Pupils", "Equal; no relative afferent defect"], ["Color plates, right and left", "14 of 14 and 14 of 14"], ["Eye pressure, right and left", "15 and 16 mmHg", "10–21"], ["Discs and retina", "Pink, sharp discs; veins pulsate; no vasculitis"]] }, interp: { here: "No trace of an old optic neuritis, and no inflammation that would speak for sarcoidosis." } },
"osm-serum": { value: "low", when: "Day 0 · 05:30", result: { rows: [["Osmolality, serum", "295 mOsm/kg", "275–295"], ["Calculated osmolality", "296 mOsm/kg"], ["Osmolar gap", "−1 mOsm/kg", "< 10"]] }, interp: { here: "At the upper edge because of the sugar. It has no part in the legs." } },
"lvl-gbp": { value: "low", when: "Day 0 · 11:30", result: { rows: [["Gabapentin", "4.2 µg/mL", "On treatment: 2–20 µg/mL"]] }, interp: { here: "He takes it as prescribed, 300 mg three times a day. The level is fine and the soles are still cardboard." } },
"catechol": cant("The second tube is drawn after five minutes of standing.", "He cannot stand, and his blood pressure held when he sat up."),
"pth": { value: "low", when: "Day 0 · 11:30", result: { rows: [["Parathyroid hormone, intact", "41 pg/mL", "15–65"], ["Calcium", "9.1 mg/dL", "8.6–10.3"]] }, interp: { here: "Normal. High calcium tires muscles; his is in the middle of the range." } },
"testosterone": { value: "low", rphase: 2, when: "Day 0 · 17:00", result: { rows: [["Testosterone, total", "486 ng/dL", "264–916"]] }, interp: { here: "Normal. His erections failed in the same month as his bladder and his bowel. Look for what the three have in common." } },
"neuropsych": cant("Neuropsychology: after four short nights and four grams of steroid the numbers would describe the drug and not the man.", "Nobody has a question about his mind."),
"pet-fdg-brain": cant("Nuclear medicine: glucose 212, so sugar from his blood would compete with the tracer. And what is the question?", "A clear mind and a normal brain MRI."),

/* ---------- pictures of everything else */
"mri-wb": { value: "low", rphase: 2, when: "Day 0 · 17:50", abn: true, ev: ["ct_no_cancer", "mri_long_signal"],
  result: { text: "TECHNIQUE: Whole body, coronal STIR and T1, axial diffusion. No contrast.\nCOMPARISON: Outside MRI report of Day −12.\nFINDINGS:\n- No mass, no enlarged lymph nodes, normal bone marrow. Old, healed fractures of the left eighth and ninth ribs.\n- The lower half of the cord is bright. Nothing finer can be judged at this resolution.\n- Much stool in the colon.\nIMPRESSION:\n- No cancer and no enlarged nodes.\n- Long signal change of the cord, already known." },
  interp: { here: "A wide net with large holes. It catches the lesion and misses what lies on the surface of the cord." } },
"mri-pelvis": { value: "low", rphase: 2, when: "Day 0 · 17:50", ev: ["ct_no_cancer"],
  result: { text: "TECHNIQUE: Pelvis without and with contrast.\nCOMPARISON: None.\nFINDINGS:\n- Prostate about 30 mL, no mass. Bladder almost empty around a catheter, its wall thick. Rectum full of stool.\n- Sacral roots and plexus normal. No enlarged nodes.\nIMPRESSION:\n- No tumor in the pelvis.\n- Thick bladder wall: it has worked against retention for longer than two weeks." },
  interp: { here: "Bladder, bowel and erections fail together because their nerves share one address, and that address is in the lower cord." } },
"pet-dotatate": cant("Nuclear medicine: this tracer finds meningiomas and neuroendocrine tumors. The report shows no mass to look for.", "No mass, no target."),
"xr-skeletal": { value: "low", when: "Day 0 · 11:40", result: { text: "TECHNIQUE: Skull, spine, chest, pelvis and long bones.\nFINDINGS:\n- No destroyed bone. Old, healed fractures of the left eighth and ninth ribs.\n- Worn discs at C5-C6, C6-C7 and L4-L5.\nIMPRESSION:\n- No sign of myeloma or metastasis." }, interp: { here: "The outside MRI has already looked at the marrow of every vertebra." } },
"bone-scan": { value: "low", rphase: 2, when: "Day 0 · 17:30", ev: ["ct_no_cancer"], result: { text: "TECHNIQUE: Whole-body images three hours after injection of technetium-99m MDP.\nFINDINGS: Mild uptake at worn lumbar facets. The old rib fractures are silent. No focus that suggests a metastasis.\nIMPRESSION: No evidence of bone metastasis." }, interp: { here: "No cancer is known, no vertebra is tender, and nothing presses on the cord." } },
"lp-lvp": cant("This test compares the walk before and after 30 to 50 mL of fluid are taken. He cannot walk, and his brain MRI shows no wide ventricles.", "A test for another disease of old legs, the one that starts in the ventricles of the brain."),

/* ---------- steroids under other names */
"tx-dex-men": like("tx-dex", { alert: { level: "stop", text: "This order belongs to bacterial meningitis. He has three cells, sterile cultures and no fever. For him it is only one more steroid, and he has lost his legs on the last ones." }, result: { action: "10 mg IV every 6 h", effect: "The next morning knee extension is 2, from 3−, on both sides. Glucose 281." + REAL } }),
"tx-betameth": cant("Pharmacy called back: this order ripens the lungs of a baby before birth. It is also one more steroid.", "Read the name twice: a steroid can hide in any order set.", { value: "harm", alert: { level: "stop", text: "This is a drug for women who are about to give birth too early. It is also a strong steroid." } }),

/* ---------- pressure up, pressure down, fluid */
"tx-htn-induced": like("tx-norepi", { alert: { level: "caution", text: "This protocol is for spasm of the arteries of the brain after a hemorrhage. His mean pressure is 107 without help, and nobody has shown that an artery is the problem. Even after an injury of the cord the guideline aims for no more than 90 to 95, on weak evidence[@Kwon2024]." }, result: { action: "Norepinephrine to 180 systolic", effect: "Within an hour the legs feel “full of sand” and hip flexion falls to 1. It comes back after the drug is stopped." + REAL } }),
"tx-vaso": like("tx-norepi", { result: { action: "0.03 units/min through a new central line, mean pressure 116", effect: "The legs grow heavy within two hours, hip flexion 1. It comes back after the drug is stopped." + REAL } }),
"tx-clevidipine": lowbp("Infusion, 5 mg/h", "Day 0 · 11:00", "104/58"),
"tx-esmolol": lowbp("Infusion, 50 µg/kg/min", "Day 0 · 11:00", "106/62, pulse 54"),
"tx-hts3": cant("Pharmacy asks for the sodium, and it is 138. Salt water of this strength is for a swollen brain in a closed skull.", "In him it would only fill the veins.", { alert: { level: "caution", text: "Sodium 138, a clear mind, a normal brain MRI. What would this treat?" } }),
"tx-albumin": cant("His albumin is 3.9 and his blood pressure is 148/86.", "It pulls water into the blood. He has enough of it there."),
"tx-txa": cant("Nothing bleeds. The drug would only add a risk of clots in a man whose legs hardly move.", "It has a place in some operations. Ask the surgeon and the anesthetist, not the order set."),

/* ---------- drugs he really takes, or was given */
"tx-atorva": { value: "reasonable", when: "Day 0 · 21:00", result: { action: "20 mg at night, as at home, and not 80 mg", effect: "Creatine kinase 96, no muscle pain." }, interp: { here: "Continue what he takes. No blocked artery asks for a high dose." } },
"tx-propofol": { value: "timing", rphase: 4, when: "Day 2 · 07:42", result: { action: "Infusion together with remifentanil, 07:42 to 12:10", effect: "He sleeps, and the motor potentials stay readable. Anesthetic gases would have weakened them." }, interp: { here: "The right drug in the operating room. On the ward, with sleep apnea, it is a danger." } },
"tx-fentanyl": { value: "timing", rphase: 4, when: "Day 1 · 08:14, 09:20 and 10:05", result: { action: "25 µg IV three times during the angiogram, given by anesthesia", effect: "Comfortable, breathing on his own, awake enough to hold his breath when asked." }, interp: { here: "Before that morning he has no pain to treat." } },
"tx-mirabeg": cant("Pharmacy will not release this drug without a bladder scan, and asks for the number.", "A drug for a bladder that empties too often. His does not empty.", { value: "harm", alert: { level: "caution", text: "It relaxes the bladder so that it holds more. How much does his hold already?" } }),
"tx-droxidopa": { value: "timing", rphase: 4, when: "Day 4", result: { given: false, text: "Considered after the fall to 96/58 in the chair and not needed. Two drugs that lower pressure were stopped, stockings and a binder went on, and he sat with 118/70." }, interp: { here: "Take away what lowers the pressure before adding what raises it." } },

/* ---------- consults: everyone else who picks up the phone */
"c-epilepsy": say("low", "Day 0 · 13:00", "epilepsy fellow", "No seizures, no blackouts. The only drug of ours on his list is gabapentin, and he takes that for his feet.", "The right answer to the wrong call."),
"c-movement": say("low", "Day 0 · 11:20", "movement disorders attending", "The stiffness sits at the knees and depends on how fast I move them. That is spasticity, not Parkinson disease. No tremor, quick fingers, a face that laughs at my jokes. Above his navel I find nothing at all.", "Stiff is not one thing. The hand that tests it can tell two diseases apart."),
"c-cognitive": say("low", "Day 0 · 11:35", "behavioral neurology attending", "Months of the year backward in 14 seconds, three of three words, and he explained the wiring of this room to me. He can decide for himself.", "No question here, but a good sentence for the consent."),
"c-headache": say("low", "Day 0 · 12:50", "headache medicine", "No headache now and none after the spinal tap, as far as he recalls. Call me if one comes when he sits up.", "No question here."),
"c-neuroid": say("low", "Day 0 · 13:05", "neuroinfectious diseases attending", "Three cells, a normal glucose, sterile cultures, no fever, no travel. If this is an infection, it is the quietest I have seen. HIV, syphilis and HTLV-1 from the blood, once, and then please look somewhere else.", "Two infection services, one answer. The first call was enough."),
"c-neurootol": say("low", "Day 0 · 12:55", "neuro-otology", "He is not dizzy. He falls because his legs are weak, and he says so himself.", "Unsteady is not the same as dizzy."),
"c-nop": say("low", "Day 0 · 13:50", "neuro-ophthalmology attending", "Acuity, color, pupils, discs, fields and eye movements are normal, each eye tested alone. The nerve fiber layer is intact on both sides. An old optic neuritis would have left a mark, even one he never noticed.", "One normal eye examination carries this message. Ophthalmology says the same.", { rphase: 2, ev: ["e_optic_normal"] }),
"c-micu": say("low", "Day 0 · 11:25", "medical ICU fellow", "No drip, no oxygen, no confusion. He is better off with nurses who know spines. If he needs us later, neurocritical care will call before I hear about it.", "He is where he should be."),
"c-ep": say("low", "Day 0 · 12:35", "electrophysiology", "Sinus rhythm, QTc 424, no device. Nothing keeps him out of a scanner.", "The last sentence is the useful one."),
"c-radonc": say("low", "Day 0 · 12:40", "radiation oncology attending", "I need a tumor, or at least a picture of one. The report says neither mass nor compression. Radiation harms a cord, so nobody gets it on suspicion.", "A fair request. Nobody in this hospital has seen the pictures yet."),
"c-ent": say("low", "Day 0 · 13:15", "ENT resident", "Voice strong, swallow normal, nose fit for his mask. Nothing for us.", "No question here."),
"c-addiction": say("low", "Day 0 · 11:50", "addiction medicine", "No withdrawal to expect. He gave up his daily beer some time ago, and not for his health. Somebody should ask him why.", "Take the hint. What a beer did to his legs belongs in the history."),
"c-neuropsych": say("low", "Day 0 · 13:20", "neuropsychology", "Not this week. After four short nights and four grams of steroid my tests would measure the drug and not the man.", "Right, and there is no question."),
"c-tox": say("low", "Day 0 · 12:25", "toxicologist, poison center", "Ask about nitrous oxide, zinc tablets, denture cream and stomach surgery. If he says no four times, send a B12 and a copper and you are done with us. Lead would weaken his wrists before his legs.", "Four questions, two tests. That is the whole toxic work-up of a cord."),
"c-derm": say("low", "Day 0 · 12:45", "dermatology resident", "Healthy skin for a man of his age. No rash in a band, no ulcers, no birthmark over the spine. The red patch on the sacrum belongs to the wound nurse, today.", "A quick look at the whole back is part of every cord examination."),
"c-allergy": say("low", "Day 0 · 13:10", "allergy and immunology attending", "He has no allergy. If a drug has made him weaker, that is not an allergy in our sense either. Put it in the allergy field all the same: it is the only field everybody reads.", "Good advice. Follow it as soon as you are sure which drug."),
"c-thoracic": say("low", "Day 0 · 13:25", "thoracic surgery", "Two old rib fractures on the left, long healed, and a clear chest. Nothing to operate on.", "No question here."),
"c-surg": say("low", "Day 0 · 10:50", "general surgery resident", "A soft belly with a full bladder and a full colon in it. He needs a catheter and a laxative, not a surgeon.", "Two findings in one hand on the belly."),
"c-transplant": say("low", "Day 0 · 13:30", "transplant coordinator", "His own organs all work. I think you meant another service.", "Wrong number."),
"c-dental": say("low", "Day 0 · 13:35", "dentist on call", "His own teeth, well kept, and no denture cream. That last part is for whoever is thinking about copper.", "A strange place to find an answer, but it is one."),
"c-sleep": say("low", "Day 0 · 13:20", "sleep medicine", "One of our better patients: 7.1 hours a night, 2 events an hour at 10 cm. Keep the machine with him wherever he goes, above all after sedation. The three wide-awake nights are the steroid and will end with it.", "His apnea is treated. The machine has to travel with him."),
"c-geri": say("low", "Day 0 · 12:15", "geriatrics attending", "At 64 he is young for us. The advice is the same: no sleeping pills, no bladder pills, glasses within reach, and out of bed as soon as somebody knows what this is.", "Three of the four are about drugs he should not get."),
"c-interp": say("low", "Day 0 · 10:00", "interpreter services", "He and his wife speak English. We are here if another member of the family needs us.", "No need, and right to check."),
"c-infctrl": say("low", "Day 0 · 11:05", "infection prevention nurse", "No isolation. The catheter is the risk: write down every day why it is still in.", "Today the reason is easy to write: a bladder that does not empty and legs that hardly move."),
"c-pubhealth": say("low", "Day 0 · 13:40", "public health department", "Nothing to report. Call us if the HIV or the syphilis test comes back positive.", "A health department counts diagnoses, and he has none yet."),
"c-opo": say("low", "Day 0 · 10:05", "organ procurement coordinator", "He is awake and talking. This is not a referral.", "Wrong list."),
"c-psychol": say("reasonable", "Day 0 · 15:20", "clinical psychologist", "He asked whether I would tell him to think positive. I said no. We talked about fourteen steps, and about not telling anyone for months. I will come twice a week. Somebody should also ask Diane how she is.", "He carries this with jokes. His wife carries it with a calendar.", { rphase: 2 }),
"c-hospice": say("low", "Day 0 · 13:45", "hospice nurse", "He has a problem that may be fixable and, I hope, twenty years ahead of him. Not us.", "No question here."),
"c-prion": say("low", "Day 0 · 13:50", "surveillance center", "A clear mind and a normal brain MRI. There is nothing to report.", "No question here."),
"c-lowvision": say("low", "Day 0 · 13:55", "low vision clinic", "20/25 with glasses from a drugstore. He reads the crossword and so he passes.", "No question here.")
});

Object.assign(I, {
"stop-ivmp": { value: "core", when: "Day 0 · 12:00", result: { action: "Dose 5 is taken off the list. No taper, no prednisone by mouth", effect: "The pharmacist adds a line for the night team: no steroid under any name without a call to neurology. Pantoprazole can go tomorrow. Finger sticks go on until his glucose has settled." },
  interp: { here: "Before the first gram he walked ten meters. Whatever weakens him, this drug has not helped, and it may be part of the reason." } },
"stop-plex": { value: "core", when: "Day 0 · 12:00", result: { action: "The 14:00 slot in interventional radiology and the apheresis nurse are called off for today", effect: "Enoxaparin had been held for the line and can start. The apheresis physician: “The machine will be here tomorrow, if you find that he needs it.”" },
  interp: { here: "Nobody has shown that antibodies do this to him. The hours are better spent on finding out what does." } }
});

/* tests that leave the house come back when the catalog says so, not the same afternoon */
Object.entries({ mma: 4, copper: 4, zinc: 4, vite: 4, htlv: 4, ace: 3, apla: 3, ana: 2, dsdna: 2, ena: 2, "ssa-ssb": 2, spep: 2, homocys: 2, lyme: 2 }).forEach(([id, d]) => { I[id].rphase = 4; I[id].when = `Day ${d} · 10:00`; });


/* ================================================================== the same order at another hour: too early, again, or after the operation */
const at = (id, o) => { const x = I[id] || (I[id] = {}); Object.entries(o).forEach(([k, v]) => { x[k] = v && typeof v === "object" && !Array.isArray(v) && x[k] && typeof x[k] === "object" ? Object.assign({}, x[k], v) : v; }); };
/* words people type */
at("ace", { name: "ACE (angiotensin-converting enzyme), serum", syn: "ace level blood" });
at("tx-ivmp5", { syn: "restart resume methylprednisolone fifth gram dose 5 steroid" });
at("nur-bp-goal", { syn: "map goal mean arterial pressure target above 80 85 90" });
at("capacity", { syn: "informed consent for a procedure anesthesia angiogram operation", result: { text: "He takes in the facts, weighs them, chooses, and says the choice back in his own words. He decides, with Diane in the room.\nThe signature for a procedure is taken by the person who does it, on the day, with its own risks." } });
at("bmp", { syn: "bmp repeat", repeat: { 2: "bmp-2", 3: "bmp-2", 4: "bmp-4" } }); at("cbc", { repeat: { 4: "cbc-4" } }); at("poc-glucose", { repeat: "Every finger stick stands in the flowsheets: below 200 since the evening of Day 0, normal since Day 1." });
at("bladder-scan", { repeat: { 4: "nur-cath" } }); at("ncs", { repeat: { 4: "ncs-emg" } });

/* asked for before its day: the reason, no cost, and it can be ordered again */
Object.entries({
  "tx-lr": "Not now. His blood pressure is normal, and fluid fills the veins, those of the spine too. Have you asked him what straining and lifting do to his legs?",
  "tx-phenyleph": "Not now. His mean pressure is above 100 without any help. It belongs to an anesthetic, when the pressure falls.",
  "tx-rocuronium": "Nobody is putting a tube in today.", "tx-ondans": "He does not feel sick. If he does one day, this is the right drug and dexamethasone the wrong one.",
  "tx-apap": "His pain is one out of ten. There is nothing to treat.", "tx-oxycod": "His pain is one out of ten. There is nothing to treat.",
  "art-line": "No infusion and no operation today. The cuff is enough.",
  "tx-baclofen": "Not yet. The stiffness at his knees is mild, and a weak man stands on it.", "itb": "Not now. A pump is for severe stiffness that tablets do not control, and his ankles are slack.",
  "tx-midodrine": "Not now. His pressure holds when he sits up with support. Ask again if it falls.",
  "tx-sertral": "Not today. He is frightened and he sleeps badly on steroids. Ask about his mood again in a month.", "tx-sildenafil": "Worth asking about, and not today. First the cord, then the consequences.",
  "nur-cath": "First empty the bladder and leave a catheter in for some days. In and out every six hours comes when he can sit up and learn it.",
  "nur-stockings": "He has not been in a chair yet. Order them for the day he sits up.",
  "nur-mobility": "Not today. Both knees give way, and he tips backward on the edge of the bed. The therapist begins with sitting balance.",
  "nur-neuro-q1h": "Every hour costs him the night and finds nothing that every four hours would miss. Keep it for the first night after a procedure on the cord.",
  "nur-npo": "Nothing is booked that needs an empty stomach. Let him eat.",
  "bx-cord": "Neurosurgery declines: “A biopsy takes a piece out of the segment that still moves his hips. Show me first that no picture and no blood test can explain this.”",
  "tx-succinyl": "Nobody is putting a tube in today. When somebody does: not with this drug, in legs that have lost their nerves.",
  "tx-lisinopril": "Today’s 20 mg went in at 08:20. Hold it from tomorrow until it is clear whether contrast or an anesthetic is coming.",
  "tx-propofol": "Nobody is being put to sleep today.", "tx-fentanyl": "His pain is one out of ten. There is nothing to treat.", "tx-droxidopa": "His pressure holds when he sits up with support. Ask again if it falls.",
  "urodynamics": "Too early. In the first weeks the bladder changes from day to day. At three months the test answers a real question.",
  "c-voc": "Rehabilitation first. They come when he knows what his legs can do.", "c-autonomic": "They ask for two numbers first: his pressure lying, and after three minutes sitting. If it falls, call again."
}).forEach(([id, early]) => at(id, { early }));

/* the key test, asked for before anyone knows where to begin; and two surgeons without pictures */
at("angio-spine", { alert: { level: "caution", text: "The angiographer on call: “Gladly, and what do I look for? It is a needle in the groin, 26 arteries, about 150 mL of contrast and two to three hours on a hard table, with sleep apnea. Nobody here has even seen his MRI. Look at that first, then call me again and tell me the side and the level.”", byPhase: { 3: { text: "" }, 4: { text: "" },
  2: { text: "The angiographer on call: “My first free slot is 08:00 tomorrow, and I will take it for him. An MR angiogram this afternoon needs no needle and tells me where to begin. What I need from you: creatinine, blood thinners, allergies, and somebody for the sedation, because of his apnea.”" } } } });
at("c-nsgy", { alert: { level: "caution", text: "The resident on call: “A paper that says myelitis, and no pictures. What would I operate on? Call me the minute you have images, and I will look at them with you.”", byPhase: { 2: { text: "" }, 3: { text: "" }, 4: { text: "" } } },
  repeat: "“I have read the catheter film and I have examined him. One vein, easy to reach, and the artery of his cord is on a stem of its own. My note has the numbers for both ways of closing it. Read them to him before he signs.\nAnd for every day after an operation: if his legs get weaker, lay him flat, take the pressure, get the MRI within the hour, give nothing that thins his blood, and call me while he is on the way to the scanner.”" });
at("c-nir", { alert: { level: "caution", text: "The attending: “I film every artery of a cord when somebody gives me a reason. Which one is it? Show me an MRI, and I will tell you where I would begin.”", byPhase: { 2: { text: "" }, 3: { text: "" }, 4: { text: "" } } },
  repeat: "“All 26 arteries are on film. Two addresses matter: left T8 for the hole, left T10 for the artery of the lower cord. I can try to close it from the inside. The branch is thin and curved, and unless the glue reaches the vein it will not last. I have told neurosurgery the same.”" });

/* called for the first time only after the angiogram: the reply of that day */
["c-nsgy", "c-nir"].forEach(id => at(id, { result: { byPhase: { 4: { when: "Day 1 · 14:00", text: I[id].repeat.replace(/[“”]/g, "") } } } }));

/* the second call to the same colleague */
Object.entries({
  "c-neuroimm": "“Nine months, in steps, with three cells? Then I take back what I said this morning. No exchange. Let the antibodies run, they cost nothing while you look, and find out why this cord is swollen.”",
  "c-medicine": "“The steroid is off the list and stays off. Whatever you want stopped or started, I sign it within the minute. But tell him yourself what you think. He asks me every time I pass his door.”",
  "c-pharm": "“No steroid since Day −1 at 17:30. Anything with a steroid in it, under any name, now stops at my desk until you have called.”",
  "c-pt": "“I see him every day and write the number beside the hour. Today’s are in the flowsheets.”",
  "c-apheresis": "“Cancelled, and no hard feelings. If the antibodies come back positive, call me, and we start the same day.”",
  "c-ir": "“The slot went to the woman without a line. She says thank you.”",
  "c-pain": "“Nobody told me about those two evenings. The third injection is crossed out, and I have written a safety report. Send me the end of this story, please.”",
  "c-ortho": "“You tested the knee jerks. I had not. The lumbar canal can wait, probably for ever.”",
  "c-nrad": "“Three scans side by side now: Day −12, this afternoon’s thin slices, and the MR angiogram. The vein comes in at left T8, give or take one level. That is where I would tell the angiographer to begin.”",
  "c-anes": "“Nothing new from me: arterial line first, mean pressure 80 or more from the first minute, no succinylcholine, no dexamethasone. His own breathing machine travels with him.”",
  "c-uro": "“The catheter stays until he can sit. Then out with it, and in and out every six hours. No bladder pressure test before three months, and no more tamsulosin.”",
  "c-pmr": "“I come back on the third day after whatever you do to him, examine him from top to toe and write the plan. Until then: turns, splints at night, a soft stool, and nobody tells him that he will walk or that he will not.”",
  "c-stroke": "“Still no infarct. Still no drip to raise his pressure.”", "c-neuromusc": "“My needle study says where: the motor cells from L5 to S2. It cannot say why, and it does not need repeating.”",
  "idc": "“Still nothing for us. No antibiotics.”", "c-endo": "“Still no taper, and still no cortisol, please.”"
}).forEach(([id, t]) => at(id, { repeat: t }));

/* phase 4: the angiogram has named the disease, and after Day 2 the hole is closed */
const LATE_STEROID = { alert: { byPhase: { 4: { text: "The pharmacist stops you: “No steroid under any name, it says on my sheet.” Three exposures, three steps down. A cord that cannot drain does not answer to a steroid, and neither does a hematoma. What is it for?" } } },
  result: { byPhase: { 4: { when: "Day 3 · 15:00", effect: "Nothing comes back, because nothing here answers to a steroid. Before the closure it would have cost him another step. After it, it costs him two days of glucose above 230 and a wound that heals more slowly." + REAL } } } };
["tx-ivmp5", "ivmp", "oral-steroid", "tx-pred", "tx-dex", "tx-hydrocort"].forEach(id => at(id, LATE_STEROID));
at("tx-heparin", { alert: { byPhase: { 4: { text: "Weaker legs in the days after an operation on the cord? A clot in its slow veins is possible: it happened to 3 of 10 people in one series, and heparin helped them[@Saito2021]. A hematoma is possible too, and heparin finishes that cord. Which of the two have you seen on a picture?" } } },
  result: { byPhase: { 4: { when: "Day 3 · 15:00", effect: "It runs for three hours before the MRI is read: no clot, no hematoma. The drip is stopped. The wound oozes for a night, and the next preventive dose has to wait. He was lucky." + REAL } } } });
at("tx-enox", { alert: { byPhase: { 4: { text: "The full dose, 90 mg twice a day, right after an operation on the cord, and it cannot be switched off like a drip. A clot in the veins of the cord would be a reason, a hematoma the opposite. Which of the two have you seen on a picture?" } } },
  result: { byPhase: { 4: { when: "Day 3 · 15:00", effect: "The MRI three hours later shows no clot. The wound oozes until the next evening, and nobody can take the dose back." + REAL } } } });
at("tx-enox-ppx", { result: { byPhase: { 3: { when: "Day 0 · 18:30", action: "40 mg were given at 17:20", effect: "No second dose tonight. The next one waits for the needles of tomorrow. Compression sleeves on both legs." },
  4: { when: "Day 3 · 20:00", action: "40 mg SC every evening, from 32 hours after the closure on", effect: "Not while a needle or an operation is ahead, and only with a dry wound. No bleeding and no clot. Planned until week 8." } } } });
at("tx-ns", { alert: { byPhase: { 4: { text: "Two questions before the bag: is the hole closed, and is he lying flat? Before the closure a bolus fills the veins of his cord. After it, 500 mL are fine if his pressure has fallen." } } },
  result: { byPhase: { 4: { when: "Day 3 · 14:30", action: "500 mL IV over 1 h, after he had been laid flat", effect: "The pressure and the legs came back within twenty minutes, before half the bag was in. Lying flat did most of it." } } } });
at("tx-lr", { alert: { text: "Two questions before the bag: is the hole closed, and is he lying flat? Before the closure a bolus fills the veins of his cord. After it, 500 mL are fine if his pressure has fallen." } });
at("tx-norepi", { alert: { byPhase: { 4: { text: "What is his mean pressure, and in which position was it taken? If it fell when he sat up, lay him flat first. That needs no central line." } } },
  result: { byPhase: { 4: { when: "Day 3 · 14:40", effect: "Not needed: by the time the pump is ready he lies flat, and his mean pressure is 90 again." + REAL } } } });
at("nur-flat", { syn: "lay him flat lie down supine legs up", result: { byPhase: { 4: { when: "Day 3 · 14:24", action: "Flat on his back, at once", effect: "126/72 at 14:45. Hips, knees and ankles are back where they were in the morning." } } }, interp: { byPhase: { 4: { here: "On Day 0 the order made no sense. On the day the pressure falls it is the first thing to do." } } } });
at("plex", { alert: { byPhase: { 4: { text: "The apheresis physician has read the angiogram report: “An artery that opens into a vein. That is plumbing. Which antibody am I supposed to take out?”" } } },
  result: { byPhase: { 4: { when: "", text: "Not done. No disease of antibodies is left on the list, and nobody places the line." } } } });
at("tx-rtx", { alert: { byPhase: { 4: { text: "Pharmacy reads the problem list back to you: a fistula between an artery and a vein. Which B cell made that?" } } }, result: { byPhase: { 4: { given: false, text: "Not given. It has no target here." } } } });

/* the values of later days */
Object.assign(I, {
"bmp-2": { value: "low", rphase: 2, when: "Day 0 · 17:30", result: { rows: [["Sodium", "139 mmol/L", "135–145"], ["Potassium", "4.0 mmol/L", "3.5–5.1"], ["Chloride", "102 mmol/L", "98–107"], ["CO₂", "26 mmol/L", "22–29"], ["BUN", "22 mg/dL", "7–20", "H"], ["Creatinine", "0.9 mg/dL", "0.70–1.30"], ["Glucose", "198 mg/dL", "70–139 (random)", "H"], ["Calcium", "9.0 mg/dL", "8.6–10.3"]] },
  interp: { here: "The same kidneys as at 05:30, with the bladder now empty. Good to know before any contrast, and not a reason to wait." } },
"bmp-4": { value: "reasonable", rphase: 4, when: "Day 2 · 06:15", result: { rows: [["Sodium", "139 mmol/L", "135–145"], ["Potassium", "4.0 mmol/L", "3.5–5.1"], ["Chloride", "103 mmol/L", "98–107"], ["CO₂", "26 mmol/L", "22–29"], ["BUN", "17 mg/dL", "7–20"], ["Creatinine", "0.9 mg/dL", "0.70–1.30"], ["Glucose", "118 mg/dL", "70–99 (fasting)", "H"], ["Calcium", "9.0 mg/dL", "8.6–10.3"]] },
  interp: { here: "The morning after 150 mL of contrast the creatinine is where it was. The potassium matters too: it is the number to know before an anesthetic in a man with sick leg muscles." } },
"cbc-4": { value: "reasonable", rphase: 4, when: "Day 3 · 06:10", result: { rows: [["WBC", "11.9 ×10³/µL", "4.0–11.0", "H"], ["Hemoglobin", "13.6 g/dL", "13.5–17.5"], ["Platelets", "254 ×10³/µL", "150–400"]] },
  interp: { here: "The white cells fall by themselves: 17.0 on Day 0, 14.2 on Day 1, 11.9 now. The steroid is leaving, and there is no fever." } }
});

/* ================================================================== lists, order sets, cost */
const resulted = ["cbc", "bmp", "coag", "mri-spine-wwo", "mri-brain-wwo", "lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "ocb"];
const prefs = ["mri-l-wwo", "aqp4", "plex", "b12", "bladder-scan", "tx-rtx", "c-neuroimm", "mri-t-wo", "tx-ivmp5", "stop-ivmp", "stop-plex", "ct-cap", "c-nrad", "mog", "lp-fluoro", "ncs-emg", "copper", "tx-enox-ppx", "mra-spine", "c-ortho", "ana", "disc", "pet-body", "c-pt", "hiv", "nur-foley", "c-nsgy", "ssep"];
const sets = [
  { id: "s-tm", name: "Transverse myelitis, refractory to steroids", items: ["tx-ivmp5", "dialysis-cath", "plex", "tx-rtx", "hbv", "tx-ppi", "tx-insulin-ss", "c-apheresis", "c-neuroimm"] },
  { id: "s-myel", name: "Myelopathy of unknown cause, first blood tests", items: ["b12", "mma", "copper", "hiv", "syph", "aqp4", "mog"] },
  { id: "s-care", name: "Weak legs and retention, nursing and safety", items: ["bladder-scan", "nur-foley", "nur-turn", "nur-scd", "tx-enox-ppx", "tx-bowel", "nur-bp-goal", "nur-neuro-q4h", "c-pt"] },
  { id: "s-all", name: "Myelitis, complete inflammatory, infectious and tumor panel", items: ["ana", "ena", "dsdna", "apla", "ace", "hla-b51", "esr", "crp", "pct", "hiv", "syph", "rpr", "htlv", "lyme", "hbv", "hcv", "qft", "bcx", "spep", "nfl", "pnp-serum", "kflc", "csf-me", "csf-flow", "vep", "oct", "mri-orbits", "ct-cap", "pet-body"] },
  { id: "s-canal", name: "MRI thoracic spine, thin T2, with MR angiogram of the canal", items: ["mri-t-wo", "mra-spine"] },
  { id: "s-perf", name: "Cord perfusion protocol, mean pressure above 90", items: ["tx-ns", "tx-norepi", "nur-flat", "nur-neuro-q1h", "lumbar-drain", "c-nicu"] }
];
const med = (...ids) => ids.reduce((a, id) => a + (priced(id).med || (EXTRA.find(x => x.id === id) || {}).med || 0), 0), usd = (...ids) => "$" + Math.round(med(...ids)).toLocaleString("en-US");     // prices follow the catalog
const cost = {
  drg: "029", admission: "always",
  labels: { team: "nine days, one operation, two angiograms, two hospitals", core: "core only", reasonable: "spinal fluid, brain MRI, blood tests, EMG, scan on Day 3, control angiogram", teamLong: "" },
  team: ["mri-spine-wwo", "mri-brain-wwo", "lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "csf-cyto", "csf-vdrl", "csf-hsv", "csf-vzv", "ocb", "iggi",
    "cbc", "bmp", "coag", "poc-glucose", "tx-insulin-ss", "bladder-scan", "nur-foley", "nur-turn", "nur-scd", "tx-enox-ppx", "tx-bowel", "tx-cpap",
    "stop-ivmp", "stop-plex", "b12", "mma", "copper", "hiv", "syph", "htlv", "ana", "ace", "aqp4", "mog", "disc", "mri-l-old", "c-nrad", "mri-t-wo", "mra-spine",
    "c-nir", "c-nsgy", "c-anes", "type-screen", "angio-spine", "art-line", "lami-avf", "tx-phenyleph", "tx-rocuronium", "tx-ondans", "tx-apap", "tx-oxycod", "tx-lr", "mri-t-post", "angio-ctl",
    "c-pt", "c-ot", "c-pmr", "nur-cath", "nur-stockings", "nur-alertcard", "tx-baclofen", "urodynamics", "mri-m3"],
  ideal: {
    core: ["cbc", "bmp", "coag", "mri-spine-wwo", "stop-ivmp", "stop-plex", "bladder-scan", "nur-foley", "disc", "c-nrad", "mri-t-wo", "mra-spine", "c-nir", "c-nsgy", "type-screen", "angio-spine", "lami-avf", "nur-turn", "nur-scd", "tx-enox-ppx", "tx-bowel", "c-pt", "c-pmr"],
    reasonable: ["lp", "csf-cells", "csf-prot", "csf-glu", "ocb", "mri-brain-wwo", "b12", "copper", "hiv", "syph", "aqp4", "mog", "ncs-emg", "tx-insulin-ss", "c-anes", "c-uro", "mri-t-post", "angio-ctl"],
    deferred: ["urodynamics", "mri-m3", "tx-baclofen", "tx-sildenafil", "c-voc"],
    steps: [
      `<b>First hour, no scanner.</b> Ask when the legs were last normal, do not accept the first answer, and ask what followed each injection. Compare the knee jerks with the ankle jerks. Scan the bladder (${usd("bladder-scan")}).`,
      "<b>Same morning.</b> Stop the steroid, cancel the dialysis line, place the catheter. Get the pictures of Day −12 on the screen, with a neuroradiologist who has heard the whole story.",
      `<b>Same afternoon.</b> A thin T2 of the thoracic cord (${usd("mri-t-wo")}) and an MR angiogram of the spinal canal (${usd("mra-spine")}). Blood for B12, copper, HIV, syphilis, AQP4 and MOG goes out at the same time and holds nothing up.`,
      "<b>Next morning.</b> One complete catheter angiogram that starts at the level the MR angiogram gave. One operation the day after.",
      "<b>Later.</b> Rehabilitation from the first day on, MRI and urodynamics at three months. A limited control angiogram is a choice, not a rule."
    ]
  },
  pearls: [
    "<b>The cheapest test was a question.</b> In 457 people referred as transverse myelitis, 46% had something else, and the time course did more than any other predictor to tell them apart[@Barreras2018].",
    `<b>Read the old pictures before you order new ones.</b> The scan that showed the vessels had been paid for twelve days earlier (${usd("mri-spine-wwo")}). Loading a disc has no price in any fee schedule.`,
    `<b>MR angiogram first.</b> For ${usd("mra-spine")} it names the right side in 91% and the exact level in 76%[@Raymaekers2025]. The catheter angiogram (${usd("angio-spine")}) then has a place to start, and it still has to show every level.`,
    "<b>A normal angiogram can be wrong.</b> 30 studies in 18 people had been called normal although a malformation was there[@Barreras2017]. If the vessels are on the MRI, look again.",
    `<b>What was not done.</b> Five plasma exchanges with their line (${usd("plex", "dialysis-cath")}) and two infusions of rituximab (${usd("tx-rtx")}), for a disease he did not have.`,
    "<b>One operation that holds.</b> The first attempt closed the fistula in 96.6% with surgery and in 72.2% with embolization, in 1,112 patients of 35 case series, none of them randomized[@Bakker2015].",
    `<b>Treat the signs and not the lumbar film.</b> A narrow canal is found in 11% of people without any symptom (95% CI 5 to 18)[@Jensen2020]. His cost him two injections (${usd("esi")} each) and seven months.`,
    "<b>Delay is the expensive part, and no fee schedule lists it.</b> From the first symptom to the diagnosis the median is 9 months (interquartile range 4 to 18), and 35% are given a wrong diagnosis first[@ElHajj2026]."
  ],
  caveat: "Medicare: CMS clinical laboratory and physician fee schedules 2026, without geographic adjustment, and the FY2026 inpatient payment for MS-DRG 029. In real life that payment is a bundle that already covers the tests and drugs of the stay, so the single lines show relative weight and are not a bill. Charges: CMS national averages of submitted charges, 2024. Neither is what a patient pays. A consult counts as one initial hospital visit. The four grams of methylprednisolone from the first hospital are not in the list. *At least one item has no published charge."
};
const STAY = ((window.CATALOG || {}).drg || {})[cost.drg] || {};
cost.labels.teamLong = `Every order of the real course, the first hospital included (${usd(...cost.team)}), plus the admission ($${Math.floor(STAY.med || 0).toLocaleString("en-US")}). The pathway does not count the admission, which is the same on every road.`;

const CRED = (IMAGES.k_thin || {}).credit || "";
const plain = (src, cap) => ({ src: "img/" + src + ".webp", cap, credit: CRED, pre: { cap, credit: CRED } });
CASEPACK({ id: "cord",
refs: {
  Tan1997: { pmid: "9324014", doi: "10.1002/art.1780400909", au: ["Tan EM", "Feltkamp TE", "Smolen JS"], n: 18, title: "Range of antinuclear antibodies in \"healthy\" individuals", j: "Arthritis Rheum", y: 1997, v: "40", i: "9", p: "1601-11" },
  Brinjikji2015: { pmid: "25430861", doi: "10.3174/ajnr.A4173", au: ["Brinjikji W", "Luetmer PH", "Comstock B"], n: 13, title: "Systematic literature review of imaging features of spinal degeneration in asymptomatic populations", j: "AJNR Am J Neuroradiol", y: 2015, v: "36", i: "4", p: "811-6" },
  Weinshenker1999: { pmid: "10589540", doi: "10.1002/1531-8249(199912)46:6<878::aid-ana10>3.0.co;2-q", au: ["Weinshenker BG", "O'Brien PC", "Petterson TM"], n: 9, title: "A randomized trial of plasma exchange in acute central nervous system inflammatory demyelinating disease", j: "Ann Neurol", y: 1999, v: "46", i: "6", p: "878-86" },
  Broersen2015: { pmid: "25844620", doi: "10.1210/jc.2015-1218", au: ["Broersen LH", "Pereira AM", "Jørgensen JO"], n: 4, title: "Adrenal Insufficiency in Corticosteroids Use: Systematic Review and Meta-Analysis", j: "J Clin Endocrinol Metab", y: 2015, v: "100", i: "6", p: "2171-80" },
  Ungprasert2016: { pmid: "26563332", doi: "10.1007/s00408-015-9826-3", au: ["Ungprasert P", "Carmona EM", "Crowson CS"], n: 4, title: "Diagnostic Utility of Angiotensin-Converting Enzyme in Sarcoidosis: A Population-Based Study", j: "Lung", y: 2016, v: "194", i: "1", p: "91-5" },
  Chen2011: { pmid: "21917768", doi: "10.1212/WNL.0b013e3182302068", au: ["Chen J", "Gailloud P"], n: 2, title: "Safety of spinal angiography: complication rate analysis in 302 diagnostic angiograms", j: "Neurology", y: 2011, v: "77", i: "13", p: "1235-40" },
  Friedly2014: { pmid: "24988555", doi: "10.1056/NEJMoa1313265", au: ["Friedly JL", "Comstock BA", "Turner JA"], n: 30, title: "A randomized trial of epidural glucocorticoid injections for spinal stenosis", j: "N Engl J Med", y: 2014, v: "371", i: "1", p: "11-21" },
  Samama1999: { pmid: "10477777", doi: "10.1056/NEJM199909093411103", au: ["Samama MM", "Cohen AT", "Darmon JY"], n: 11, title: "A comparison of enoxaparin with placebo for the prevention of venous thromboembolism in acutely ill medical patients. Prophylaxis in Medical Patients with Enoxaparin Study Group", j: "N Engl J Med", y: 1999, v: "341", i: "11", p: "793-800" },
  Dennis2013: { pmid: "23727163", doi: "10.1016/S0140-6736(13)61050-8", au: ["CLOTS Trials Collaboration", "Dennis M", "Sandercock P"], n: 7, title: "Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3): a multicentre randomised controlled trial", j: "Lancet", y: 2013, v: "382", i: "9891", p: "516-24" },
  Martyn2006: { pmid: "16394702", doi: "10.1097/00000542-200601000-00022", au: ["Martyn JA", "Richtsfeld M"], n: 2, title: "Succinylcholine-induced hyperkalemia in acquired pathologic states: etiologic factors and molecular mechanisms", j: "Anesthesiology", y: 2006, v: "104", i: "1", p: "158-69" },
  Nicolle2019: { pmid: "30895288", doi: "10.1093/cid/ciy1121", au: ["Nicolle LE", "Gupta K", "Bradley SF"], n: 17, title: "Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by the Infectious Diseases Society of America", j: "Clin Infect Dis", y: 2019, v: "68", i: "10", p: "e83-e110" },
  Yamamura2019: { pmid: "31774956", doi: "10.1056/NEJMoa1901747", au: ["Yamamura T", "Kleiter I", "Fujihara K"], n: 13, title: "Trial of Satralizumab in Neuromyelitis Optica Spectrum Disorder", j: "N Engl J Med", y: 2019, v: "381", i: "22", p: "2114-2124" },
  Bird2013: { pmid: "24192967", doi: "10.1136/bmj.f6320", au: ["Bird ST", "Delaney JA", "Brophy JM"], n: 6, title: "Tamsulosin treatment for benign prostatic hyperplasia and risk of severe hypotension in men aged 40-85 years in the United States: risk window analyses using between and within patient methodology", j: "BMJ", y: 2013, v: "347", p: "f6320" },
  Kwon2024: { pmid: "38526923", doi: "10.1177/21925682231202348", au: ["Kwon BK", "Tetreault LA", "Martin AR"], n: 21, title: "A Clinical Practice Guideline for the Management of Patients With Acute Spinal Cord Injury: Recommendations on Hemodynamic Management", j: "Global Spine J", y: 2024, v: "14", i: "3_suppl", p: "187S-211S" },
  Linden1996: { pmid: "8869380", doi: "10.1007/BF00878524", au: ["Linden D", "Berlit P"], n: 2, title: "Spinal arteriovenous malformations: clinical and neurophysiological findings", j: "J Neurol", y: 1996, v: "243", i: "1", p: "9-12" },
  Koenig1989: { pmid: "2760642", doi: "10.1007/BF00314453", au: ["Koenig E", "Thron A", "Schrader V"], n: 4, title: "Spinal arteriovenous malformations and fistulae: clinical, neuroradiological and neurophysiological findings", j: "J Neurol", y: 1989, v: "236", i: "5", p: "260-6" },
  Williams2015: { pmid: "25220943", doi: "10.1016/j.apmr.2014.08.016", au: ["Williams R", "Murray A"], n: 2, title: "Prevalence of depression after spinal cord injury: a meta-analysis", j: "Arch Phys Med Rehabil", y: 2015, v: "96", i: "1", p: "133-40" },
  Flanagan2011: { pmid: "21670438", doi: "10.1212/WNL.0b013e31821f468f", au: ["Flanagan EP", "McKeon A", "Lennon VA"], n: 11, title: "Paraneoplastic isolated myelopathy: clinical course and neuroimaging clues", j: "Neurology", y: 2011, v: "76", i: "24", p: "2089-95" },
  Giuliano2007: { pmid: "17846260", doi: "10.1001/archneur.64.11.nct70001", au: ["Giuliano F", "Sanchez-Ramos A", "Löchner-Ernst D"], n: 11, title: "Efficacy and safety of tadalafil in men with erectile dysfunction following spinal cord injury", j: "Arch Neurol", y: 2007, v: "64", i: "11", p: "1584-92" },
  RuizGaviria2015: { pmid: "26195055", doi: "10.1016/j.msard.2015.06.003", au: ["Ruiz-Gaviria R", "Baracaldo I", "Castañeda C"], n: 6, title: "Specificity and sensitivity of aquaporin 4 antibody detection tests in patients with neuromyelitis optica: A meta-analysis", j: "Mult Scler Relat Disord", y: 2015, v: "4", i: "4", p: "345-9" },
  Stoffel2017: { pmid: "28163030", doi: "10.1016/j.juro.2017.01.075", au: ["Stoffel JT", "Peterson AC", "Sandhu JS"], n: 6, title: "AUA White Paper on Nonneurogenic Chronic Urinary Retention: Consensus Definition, Treatment Algorithm, and Outcome End Points", j: "J Urol", y: 2017, v: "198", i: "1", p: "153-160" }
},
/* unmarked panels, so that the learner can look before the report opens */
images: {
  s_thin_sag: plain("s_thin_sag", "Thin T2 of the thoracic cord, middle slice, T5 to L2. Front on the left."),
  s_ax_thin_T8: plain("s_ax_thin_T8", "Thin T2, cross-section at T8. The patient’s right is on the left."),
  s_ax_thin_T10: plain("s_ax_thin_T10", "Thin T2, cross-section at T10. The patient’s right is on the left.")
},
orders: { reason: "weak legs, numb to T10, cannot stand", resulted, prefs, sets, items: I, extra: EXTRA },
cost });
})();
