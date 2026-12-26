/* The reasoning engine of the cvst case. Fictional patient. Priors: dossiers/cvst.md, section 3. Likelihoods: section 4, corrected.

   What the prior already contains: a woman 12 days after a birth, a seizure, a week of headache, about 148/92, a hemorrhage in the right hemisphere on CT.
   So none of these is a finding here, and every likelihood below is conditional on them. The page does not name the headache (round 1);
   it is the first answer to “What brought you in?”, so the priors keep it and the text of the panel leaves it out. (The dossier counts the seizure, the days since the birth
   and the length of the headache a second time; those rows are left out. Its values for the weak side ignored the hemorrhage; they are replaced.)

   Two groups of findings say one thing each: the pressure in the head is high (flat, cough, gray vision, whoosh, double vision, discs, blind spots, sixth nerves),
   and there is one lesion beside the midline (foot, leg, touch, toe, reflexes). A second sign of the same group therefore gets a small weight w.
   Scans and their second readings say the same thing twice as well; the venogram carries the weight, the later MRI confirms.

   src = the likelihood of the diagnosis it concerns was taken from that paper. No src = teaching estimate. Two diagnoses were added to the dossier's 23,
   because people at this bedside name them: a bleed caused by the enoxaparin, and an infected heart valve. */
(function(){
"use strict";
const F = {}, r = x => Math.round(x * 1e4) / 1e4;
/* both forms of the blocked vein */
const V = (v, o) => Object.assign({ cvt: v, cvt_cort: v }, o);
/* pressure disease after a birth */
const E = (v, o) => Object.assign({ ecl: v, pres: v }, o);
/* yes: P(finding | diagnosis). no: the numbers are P(abnormal finding | diagnosis), and the feature is its absence */
const yes = (id, t, d, lk, o) => { F[id] = Object.assign({ t, d, lk }, o); };
const no = (id, t, d, lk, o) => yes(id, t, r(1 - d), Object.fromEntries(Object.entries(lk).map(([k, v]) => [k, r(1 - v)])), o);

/* ================= history: the headaches ================= */
yes("h_hx_upright", "First headache only when upright, gone lying down, ended by the blood patch", 0.30, { pdph: 0.60, cvt: 0.34, cvt_cort: 0.34 }, { w: 0.5 });
yes("two_headaches", "Two headaches, not one: the second began after nearly two good days and behaves differently", 0.22, V(0.45, E(0.22, { pdph: 0.08, iih: 0.30, rcvs: 0.25, aneu: 0.15, tth: 0.15 })), { w: 0.5 });
yes("h_hx_lying", "The headache is worse lying flat, wakes her at 4 a.m. and eases on sitting up", 0.09, { cvt: 0.50, cvt_cort: 0.25, iih: 0.60, tumor: 0.45, pdph: 0.02, ecl: 0.12, pres: 0.12, mig: 0.10, mening: 0.15, tth: 0.05 }, { w: 0.8 });
yes("h_hx_cough", "Coughing, bending and straining make it worse", 0.15, { cvt: 0.60, cvt_cort: 0.35, iih: 0.70, tumor: 0.50, pdph: 0.12, ecl: 0.15, pres: 0.15, aneu: 0.20, mig: 0.35 }, { w: 0.3 });
no("no_thunderclap", "The headache was never sudden", 0.05, { rcvs: 0.94, aneu: 0.85, diss: 0.30, pit: 0.55, cvt: 0.13, cvt_cort: 0.13, ecl: 0.08, pres: 0.10, htnich: 0.20, bleedrx: 0.20 }, { src: "[@Ducros2007]" });
yes("no_migraine_hx", "No migraine before this", 0.85, { mig: 0.15, rcvs: 0.70 });
yes("no_aura", "No zigzags, no missing half of the picture", 0.93, { mig: 0.75, art: 0.78, pres: 0.68, ecl: 0.80 });

/* ================= history: pressure in the head ================= */
yes("h_hx_tvo", "Her sight goes gray for seconds when she stands or bends", 0.04, { cvt: 0.40, cvt_cort: 0.08, iih: 0.70, tumor: 0.22, pres: 0.15, ecl: 0.12 }, { w: 0.4 });
yes("pulsatile_tinnitus", "A whoosh in both ears in time with the pulse", 0.03, { cvt: 0.16, iih: 0.55, aneu: 0.08, diss: 0.15, tumor: 0.06 }, { w: 0.3 });
yes("morning_vomiting", "Vomits on waking, without nausea", 0.15, { cvt: 0.30, cvt_cort: 0.20, tumor: 0.40, iih: 0.25, mening: 0.40, ecl: 0.20, pres: 0.20, mig: 0.35 }, { w: 0.3 });
yes("distance_diplopia", "Sees double across the room and single close up", 0.02, { cvt: 0.14, iih: 0.35, tumor: 0.15, pit: 0.12 }, { w: 0.3, src: "[@Alimohammadi2022]" });

/* ================= history: the seizure and the left leg ================= */
yes("h_sz_focal_foot", "The seizure began in the left foot while she was awake, then climbed", 0.14, V(0.36, { ecl: 0.10, pres: 0.13, rcvs: 0.20, htnich: 0.10, art: 0.28, tumor: 0.42, epi: 0.15, aneu: 0.18, mening: 0.18, ie: 0.25, bleedrx: 0.22 }), { w: 0.7 });
yes("left_leg_after_sz", "The left leg has not moved since the convulsion", 0.30, V(0.50, { art: 0.60, htnich: 0.55, tumor: 0.50, bleedrx: 0.55, ecl: 0.38, pres: 0.38, epi: 0.15, mig: 0.05, tth: 0.05, iih: 0.05 }), { w: 0.3 });
yes("left_foot_spells", "The left foot buzzed for a minute, twice, in the two days before", 0.03, V(0.13, { tumor: 0.22, epi: 0.08, art: 0.06, ie: 0.05 }), { w: 0.4 });
yes("left_leg_before_sz", "The left slipper was falling off a day before the seizure", 0.05, V(0.20, { tumor: 0.35, art: 0.12, ie: 0.10, ecl: 0.04, pres: 0.05, htnich: 0.03, bleedrx: 0.02 }), { w: 0.6 });
yes("no_epilepsy_hx", "Never had a seizure before", 0.98, { epi: 0.65 });
yes("no_language_sx", "Never lost a word", 0.92, { art: 0.85, htnich: 0.85 }, { w: 0.5 });

/* ================= history: the birth, drugs, family, everything else ================= */
yes("dural_puncture", "The epidural needle went through the dura", 0.14, { pdph: 0.90, cvt: 0.19, cvt_cort: 0.19, mening: 0.25 }, { w: 0.5 });
yes("h_ppd", "Lost 900 mL of blood at the birth", 0.20, V(0.27, { pit: 0.60 }), { w: 0.5 });
yes("poor_intake", "Drinks half a bottle of water a day and is dry", 0.25, V(0.35), { w: 0.5 });
yes("h_fam_vte", "Her aunt had a clot in the leg at 40, without a reason", 0.10, V(0.21), { w: 0.6 });
yes("no_estrogen_now", "No estrogen for 14 months", 0.97, V(0.86));
yes("no_prior_htn", "Low blood pressure and clean urine all through the pregnancy", 0.92, { ecl: 0.63, pres: 0.63, hellp: 0.60, htnich: 0.30 }, { src: "[@AlSafi2011]" });
yes("no_preeclampsia_sx", "No swelling, no flashing lights, no pain under the ribs", 0.95, { hellp: 0.20, ecl: 0.50, pres: 0.55 });
yes("no_vasoactive_drugs", "No ergot, triptan, decongestant, bromocriptine, cannabis or cocaine", 0.95, { drug: 0.04, rcvs: 0.45 }, { src: "[@Ducros2007]" });
yes("no_neck_pain", "No neck pain, no injury", 0.88, { diss: 0.30, mening: 0.40, pdph: 0.60, aneu: 0.50 });
yes("no_cardiopulm_sx", "No chest pain, breathlessness or palpitations", 0.93, { cmp: 0.15, emb: 0.10, ie: 0.65 });
yes("h_no_fever", "No fever", 0.93, { mening: 0.15, ie: 0.15 });
yes("no_sepsis_source", "Uterus, lochia and breasts are clean", 0.93, { mening: 0.70, ie: 0.75 });
yes("no_head_infection", "Ears, sinuses and teeth are clean", 0.96, { mening: 0.72, ie: 0.80, cvt: 0.92 });
yes("no_psychosis", "Tired and worried, clear in her thinking, no voices", 0.95, { ecl: 0.92, pres: 0.90, mening: 0.85, ttp: 0.85 }, { w: 0.5 });
yes("no_autoimmune_hx", "No lost pregnancy, ulcers, rash or swollen joints", 0.96, { cvt: 0.92, cvt_cort: 0.92, ttp: 0.85 });
yes("no_fhx_aneurysm", "No stroke or aneurysm in the family", 0.96, { aneu: 0.86 });
yes("no_pmh", "Healthy until now, no cancer", 0.92, { htnich: 0.45, tumor: 0.85, ie: 0.60 });

/* ================= examination: pressure in the head ================= */
yes("e_worse_flat", "The nurse lowered the bed at 00:10: the headache went from 5 to 8, and eased when it came up again", 0.09, { cvt: 0.50, cvt_cort: 0.25, iih: 0.60, tumor: 0.45, pdph: 0.02, ecl: 0.12, pres: 0.12, mening: 0.15 }, { w: 0.3 });
yes("e_papilledema", "Both optic discs are swollen", 0.02, { cvt: 0.39, cvt_cort: 0.05, iih: 0.98, tumor: 0.40, pres: 0.04, ecl: 0.03, mening: 0.08, aneu: 0.05, htnich: 0.04, pdph: 0.01 }, { w: 1.1, src: "[@Barboza2018]" });
yes("e_papilledema_g3", "The swelling is grade 3, which takes days", 0.05, { cvt: 0.50, iih: 0.60, tumor: 0.50 }, { w: 0.2 });
yes("e_fundus_hemorrhage", "Flame-shaped hemorrhages at the edge of the discs", 0.04, { cvt: 0.35, iih: 0.25, tumor: 0.25, aneu: 0.12, htnich: 0.08, ie: 0.12 }, { w: 0.2 });
yes("no_svp", "The veins on the discs do not pulse", 0.25, { cvt: 0.75, iih: 0.95, tumor: 0.70, mening: 0.50 }, { w: 0.2 });
yes("e_visual_fields_bs", "Large blind spots", 0.03, { cvt: 0.45, iih: 0.95, tumor: 0.40 }, { w: 0.2 });
yes("e_cn6", "Neither eye turns out fully", 0.02, { cvt: 0.11, iih: 0.30, tumor: 0.15, pdph: 0.06, mening: 0.06, pit: 0.10 }, { w: 0.3, src: "[@SaposnikMS2024]" });
yes("t_onsd_wide", "Both optic nerve sheaths are wide", 0.27, { cvt: 0.65, cvt_cort: 0.40, iih: 0.95, tumor: 0.65, ecl: 0.43, pres: 0.43, htnich: 0.45, aneu: 0.50, pdph: 0.04 }, { w: 0.3, src: "[@Kim2019 @Biswas2023]" });
yes("no_htn_retinopathy", "The arteries of the retina are normal, no cotton-wool spots", 0.97, { htnich: 0.40, pres: 0.70, ecl: 0.78, hellp: 0.78 });

/* ================= examination: one lesion beside the midline ================= */
yes("e_weak_focal", "The left side is weak", 0.45, V(0.62, { art: 0.90, htnich: 0.88, bleedrx: 0.85, tumor: 0.65, aneu: 0.55, ie: 0.70, ecl: 0.45, pres: 0.45, epi: 0.15, mig: 0.05, tth: 0.02, iih: 0.02 }), { w: 0.5 });
yes("e_leg_gt_arm", "The leg is weaker than the arm", 0.12, V(0.34, { art: 0.30, tumor: 0.25, htnich: 0.06, ecl: 0.14, pres: 0.17, bleedrx: 0.14 }), { w: 0.7 });
yes("face_spared", "The face is not weak", 0.85, V(0.72, { htnich: 0.22, art: 0.40, tumor: 0.62, bleedrx: 0.45, ie: 0.45 }), { w: 0.7 });
yes("e_extinction", "She drops the left side when both sides are touched", 0.15, V(0.33, { art: 0.50, htnich: 0.35, tumor: 0.33, bleedrx: 0.30, ecl: 0.22, pres: 0.26, epi: 0.04 }), { w: 0.3 });
yes("e_cortical_sensory", "Feels the toe and the palm but cannot read them", 0.15, V(0.34, { art: 0.45, htnich: 0.20, tumor: 0.35, ecl: 0.20, pres: 0.24, epi: 0.03 }), { w: 0.3 });
yes("e_reflex_babinski", "Brisk reflexes and an upgoing toe on the left only", 0.32, V(0.55, { art: 0.80, htnich: 0.80, bleedrx: 0.78, tumor: 0.52, ecl: 0.42, pres: 0.42, epi: 0.12 }), { w: 0.3 });
yes("deficit_not_fading", "She wakes up and the left ankle does not get stronger", 0.32, V(0.62, { art: 0.88, htnich: 0.85, bleedrx: 0.85, tumor: 0.62, ecl: 0.40, pres: 0.40, epi: 0.04 }), { w: 0.4 });
yes("e_language_normal", "Language is normal", 0.93, { art: 0.86, htnich: 0.86 }, { w: 0.5 });
yes("fields_full", "The visual fields are full to finger counting", 0.95, { pres: 0.60, ecl: 0.78, art: 0.75, htnich: 0.78, pit: 0.50 }, { w: 0.7 });
yes("e_drowsy", "Drowsy and slow, but oriented", 0.40, { cvt: 0.38, ecl: 0.55, pres: 0.55, mening: 0.60, ttp: 0.50, mig: 0.08, tth: 0.04, iih: 0.08 }, { w: 0.4 });

/* ================= examination: what argues against the other names ================= */
yes("e_bp_mild", "Pressure 146/90: raised, not severe", 0.32, { ecl: 0.53, pres: 0.50, hellp: 0.50, htnich: 0.15, rcvs: 0.38, aneu: 0.40, cvt: 0.36 }, { w: 0.6, src: "[@Brewer2013]" });
yes("t_bp_settles", "The pressure falls to 128/78 within three hours without a drug", 0.65, { ecl: 0.20, pres: 0.22, hellp: 0.15, htnich: 0.05 }, { w: 0.7 });
yes("e_neck_supple", "The neck is supple", 0.92, { mening: 0.25, aneu: 0.45 });
yes("e_meningism_absent", "Light does not hurt, no stiff neck now", 0.88, { mening: 0.25, aneu: 0.55, mig: 0.30 }, { w: 0.6 });
yes("e_no_ruq", "No pain under the right ribs", 0.96, { hellp: 0.30, ecl: 0.80 });
yes("e_no_clonus", "No clonus (magnesium is running)", 0.92, { ecl: 0.55, pres: 0.62, hellp: 0.60, drug: 0.55 }, { w: 0.5 });
yes("e_no_edema", "No swelling of face, hands or legs", 0.80, { ecl: 0.50, hellp: 0.50, pres: 0.58, cmp: 0.35 }, { w: 0.7 });
yes("e_calves_soft", "Both calves soft and of equal size", 0.93, V(0.90), { w: 0.5 });
yes("e_pupils_normal", "Pupils equal and brisk", 0.93, { aneu: 0.72, htnich: 0.75, pit: 0.75 }, { w: 0.7 });
yes("no_horner", "No drooping lid, no small pupil", 0.99, { diss: 0.62 });
yes("no_bruit", "No bruit over the skull, the eyes or the neck", 0.98, { aneu: 0.88, diss: 0.85 }, { w: 0.7 });
yes("no_ongoing_seizure", "No twitching for a full minute", 0.95, { epi: 0.85, tumor: 0.90 }, { w: 0.5 });
yes("no_sensory_level", "No numb level on the trunk", 0.99, { mening: 0.90 }, { w: 0.5 });
yes("no_heart_failure_signs", "No murmur, no gallop, clear lungs", 0.96, { cmp: 0.15, ie: 0.30 });
yes("no_epidural_infection", "The epidural sites are dry and not tender", 0.98, { mening: 0.55 });
yes("no_petechiae", "No petechiae, splinters or net-like rash", 0.98, { ttp: 0.45, hellp: 0.85, ie: 0.60 });

/* ================= blood and urine ================= */
yes("t_plt_normal", "Platelets 412: not low", 0.95, { ttp: 0.02, hellp: 0.02, ecl: 0.88, pres: 0.88, ie: 0.80 }, { src: "[@Hauspurg2022]" });
yes("t_liver_normal", "Liver enzymes normal", 0.96, { hellp: 0.03, ecl: 0.86, pres: 0.86 }, { src: "[@Hauspurg2022]" });
yes("t_creat_normal", "Creatinine 0.6", 0.96, { ttp: 0.50, hellp: 0.70, ecl: 0.90, pres: 0.90, ie: 0.75 }, { src: "[@Hauspurg2022]" });
yes("e_proteinuria_absent", "Protein in the urine 0.18: below 0.30, twice", 0.93, { ecl: 0.70, pres: 0.72, hellp: 0.35, ttp: 0.65 }, { src: "[@Hauspurg2022]" });
yes("t_ldh_normal", "LDH and haptoglobin normal: no blood cells are breaking", 0.93, { ttp: 0.04, hellp: 0.08, ecl: 0.75, pres: 0.80 }, { w: 0.7 });
yes("t_smear_clean", "No broken red cells on the smear", 0.97, { ttp: 0.03, hellp: 0.20 }, { w: 0.7 });
yes("t_adamts_ok", "ADAMTS13 activity 72%", 0.98, { ttp: 0.02 });
yes("t_coag_normal", "INR 1.0, fibrinogen 610", 0.95, { hellp: 0.65, emb: 0.30, ttp: 0.90, bleedrx: 0.85 }, { w: 0.7 });
yes("t_ddimer_high", "D-dimer high, as in every woman in the first weeks after a birth", 0.90, { cvt: 0.91, cvt_cort: 0.88 }, { w: 0.5, src: "[@Epiney2005 @Ramponi2026]" });
yes("t_crp_normal", "CRP 6", 0.85, { mening: 0.05, ie: 0.04, ttp: 0.70 });
yes("t_bcx_neg", "Blood cultures stay negative", 0.97, { mening: 0.50, ie: 0.12 });
yes("t_heart_markers", "Troponin and NT-proBNP normal", 0.90, { cmp: 0.04, emb: 0.20, hellp: 0.60, ecl: 0.72, pres: 0.75, ie: 0.60, aneu: 0.70 }, { w: 0.6 });
yes("t_hcg_low", "hCG 21, as expected 12 days after a birth", 0.98, { choc: 0.02 });
yes("t_tox_neg", "The drug screen finds nothing (it does not see ergots)", 0.96, { drug: 0.45 });
yes("t_pituitary_works", "She makes milk and has a high cortisol: the pituitary works", 0.96, { pit: 0.12 });
yes("t_fvl_pos", "One copy of factor V Leiden", 0.05, V(0.10), { w: 0.4 });
yes("t_apl_neg", "Antiphospholipid antibodies negative", 0.96, V(0.92, { ie: 0.85 }));

/* ================= spinal fluid ================= */
yes("t_lp_open_high", "Opening pressure of the spinal fluid far too high", 0.15, { cvt: 0.78, cvt_cort: 0.30, iih: 0.98, tumor: 0.65, mening: 0.75, aneu: 0.55, ecl: 0.25, pres: 0.25, pdph: 0.01 }, { src: "[@Biousse1999]" });
yes("t_csf_no_infection", "No sign of infection in the spinal fluid", 0.90, { mening: 0.02, ie: 0.60 });

/* ================= CT and what lies in it ================= */
yes("t_ct_lobar", "The hemorrhage lies in the cortex and just below it, beside the midline", 0.32, V(0.50, { htnich: 0.08, aneu: 0.30, bleedrx: 0.34, pres: 0.42, ecl: 0.36, tumor: 0.38, rcvs: 0.42, art: 0.25, pdph: 0.05, pit: 0.04, ie: 0.45, choc: 0.45 }), { w: 0.6 });
yes("t_ct_edema_disprop", "More swelling than a hemorrhage of an hour can make", 0.15, V(0.50, { tumor: 0.55, choc: 0.40, pres: 0.35, ecl: 0.30, art: 0.38, ie: 0.30, htnich: 0.10, aneu: 0.08, bleedrx: 0.08 }), { w: 0.6 });
yes("t_ct_no_extraaxial", "No blood under the dura or around the brain", 0.94, { pdph: 0.06, aneu: 0.35, rcvs: 0.55, cvt: 0.88, cvt_cort: 0.75 });
yes("t_ct_two_territories", "The lesion crosses the border between two arteries", 0.40, V(0.80, { art: 0.04, pres: 0.72, ecl: 0.62, htnich: 0.30, tumor: 0.55, aneu: 0.40, bleedrx: 0.45, ie: 0.20 }), { w: 0.6 });
yes("t_ct_dense_sinus", "Two large veins are bright on the CT without contrast", 0.03, { cvt: 0.65, cvt_cort: 0.10 }, { w: 1, src: "[@Linn2009]" });
yes("t_ct_hu", "The bright vein measures 72 HU at a hematocrit of 30%", 0.03, { cvt: 0.81, cvt_cort: 0.12 }, { w: 0.3, src: "[@Ramponi2026]" });
yes("t_ctv_defect", "The back of the superior sagittal sinus and the right transverse sinus do not fill", 0.02, { cvt: 0.97, cvt_cort: 0.30 }, { w: 3.5, src: "[@Linn2007]" });
yes("t_ctv_empty_delta", "The wall of the sinus enhances and its center stays dark", 0.01, { cvt: 0.29, cvt_cort: 0.03 }, { w: 0.2, src: "[@Virapongse1987]" });

/* ================= arteries, heart, legs ================= */
yes("t_cta_no_aneurysm", "No aneurysm and no malformation", 0.97, { aneu: 0.05, ie: 0.80 });
yes("t_no_beading", "The arteries of the brain are smooth", 0.97, { rcvs: 0.20, pres: 0.80, ecl: 0.88, drug: 0.55 });
yes("t_neck_arteries_ok", "The arteries of the neck are normal", 0.98, { diss: 0.03, art: 0.65 });
yes("t_legs_clear", "No clot in the legs or the lungs", 0.96, V(0.93), { w: 0.5 });
yes("t_ecg_normal", "ECG normal", 0.94, { cmp: 0.50, emb: 0.50, ie: 0.80 }, { w: 0.7 });
yes("t_echo_normal", "The heart pumps normally, no clot, normal valves", 0.96, { cmp: 0.03, ie: 0.20, emb: 0.45 });

/* ================= MRI, EEG: they confirm, so the weights are small ================= */
yes("t_mri_no_pres", "No swelling at the back of the brain on MRI", 0.96, { ecl: 0.03, pres: 0.03, hellp: 0.45, rcvs: 0.80 }, { w: 1, src: "[@Brewer2013]" });
yes("t_mrv_absent_sss", "No flow signal in the superior sagittal and right transverse sinuses", 0.06, { cvt: 0.95, cvt_cort: 0.12, iih: 0.15 }, { w: 1.5 });
yes("t_mri_swi_bloom", "Clot in two surface veins above the lesion on MRI", 0.02, V(0.93), { w: 0.25, src: "[@Boukerche2023]" });
yes("t_mri_dwi_mixed", "Swollen and dying tissue side by side on diffusion images", 0.12, V(0.60, { tumor: 0.25, pres: 0.25, ecl: 0.18, art: 0.12, bleedrx: 0.10 }), { w: 0.3 });
yes("t_mri_no_mass", "No tumor behind the hemorrhage", 0.97, { tumor: 0.10, choc: 0.12 });
yes("t_mri_sella_ok", "The pituitary is large and even, as after every pregnancy", 0.98, { pit: 0.04 });
yes("t_mri_no_sag", "No sagging of the brain, no thick coverings", 0.96, { pdph: 0.15 });
yes("t_no_leak", "No leak of spinal fluid along the spine", 0.95, { pdph: 0.20 });
yes("t_eeg_focal", "Slow waves over the right frontal region", 0.35, V(0.70, { htnich: 0.72, art: 0.75, tumor: 0.70, bleedrx: 0.72, ie: 0.60, aneu: 0.50, ecl: 0.45, pres: 0.45, epi: 0.35, mig: 0.06, tth: 0.02, iih: 0.04 }), { w: 0.3 });
yes("t_eeg_no_seizure", "No seizure and no discharges in the EEG", 0.90, { epi: 0.55, tumor: 0.80 }, { w: 0.6 });

CASEPACK({ id: "cvst", bayes: {
  alpha: 0.16, truth: "cvt", framing: "ecl",
  context: "A 31-year-old woman 12 days after a birth, back in the hospital since last night. She has just had a seizure, her blood pressure is about 148/92, and the first CT shows a hemorrhage in the right hemisphere",
  cats: [
    { id: "vein", name: "Blocked veins of the brain", short: "Blocked vein" },
    { id: "press", name: "High blood pressure disease of pregnancy and birth", short: "Pregnancy pressure" },
    { id: "artery", name: "Disease of the arteries", short: "Arteries" },
    { id: "bleed", name: "Other sources of bleeding", short: "Other bleeds" },
    { id: "csf", name: "Spinal fluid pressure too low or too high", short: "Spinal fluid" },
    { id: "mass", name: "Tumor and pituitary", short: "Tumor, pituitary" },
    { id: "inf", name: "Infection", short: "Infection" },
    { id: "sys", name: "Blood, heart and drugs", short: "Blood, heart" },
    { id: "prim", name: "Headache or seizure disorder without a lesion", short: "Headache, epilepsy" }
  ],
  hyps: [
    { id: "ecl", name: "Eclampsia after a birth", short: "Eclampsia", cat: "press", prior: 0.26, src: "[@AlSafi2011 @Knight2007 @Cagino2023]" },
    { id: "cvt", name: "Cerebral venous thrombosis (sinuses and cortical veins)", short: "Venous thrombosis", cat: "vein", prior: 0.22, src: "[@Swartz2017]" },
    { id: "pres", name: "Posterior reversible encephalopathy syndrome (PRES)", short: "PRES", cat: "press", prior: 0.09, src: "[@Fugate2015]" },
    { id: "rcvs", name: "Reversible cerebral vasoconstriction syndrome after a birth (RCVS)", short: "RCVS", cat: "artery", prior: 0.05, src: "[@Anzola2017 @Skeik2015]" },
    { id: "pdph", name: "Leak after the epidural with a subdural hematoma", short: "Leak, subdural", cat: "csf", prior: 0.04, src: "[@Goldszmidt2005]" },
    { id: "aneu", name: "Ruptured aneurysm or vascular malformation", short: "Aneurysm, AVM", cat: "bleed", prior: 0.04, src: "[@Swartz2017]" },
    { id: "htnich", name: "Hypertensive hemorrhage", short: "Hypertensive bleed", cat: "bleed", prior: 0.03 },
    { id: "art", name: "Arterial stroke that has bled", short: "Arterial stroke", cat: "artery", prior: 0.03, src: "[@Swartz2017]" },
    { id: "epi", name: "First seizure of an epilepsy", short: "Epilepsy", cat: "prim", prior: 0.03 },
    { id: "hellp", name: "HELLP syndrome", short: "HELLP", cat: "press", prior: 0.02 },
    { id: "mening", name: "Meningitis or abscess after the epidural", short: "Meningitis", cat: "inf", prior: 0.02, src: "[@Guglielminotti2019]" },
    { id: "cvt_cort", name: "Thrombosis of a cortical vein alone", short: "Cortical vein", cat: "vein", prior: 0.02, src: "[@Coutinho2014b]" },
    { id: "diss", name: "Dissection of a neck artery", short: "Dissection", cat: "artery", prior: 0.02, src: "[@Abdelnour2022]" },
    { id: "cmp", name: "Weak heart after pregnancy with an embolus", short: "Cardiomyopathy", cat: "sys", prior: 0.015 },
    { id: "pit", name: "Bleeding into the pituitary, or its death after blood loss", short: "Pituitary", cat: "mass", prior: 0.015, src: "[@Iglesias2024]" },
    { id: "tumor", name: "Brain tumor that has bled", short: "Tumor", cat: "mass", prior: 0.015 },
    { id: "bleedrx", name: "Bleeding caused by the enoxaparin", short: "Enoxaparin bleed", cat: "bleed", prior: 0.015 },
    { id: "mig", name: "Migraine", short: "Migraine", cat: "prim", prior: 0.015, src: "[@Goldszmidt2005 @Stella2007]" },
    { id: "ie", name: "Infected heart valve with an embolus", short: "Endocarditis", cat: "inf", prior: 0.01 },
    { id: "ttp", name: "Thrombotic thrombocytopenic purpura", short: "TTP", cat: "sys", prior: 0.01 },
    { id: "drug", name: "Ergot, triptan, bromocriptine or cocaine", short: "Drugs", cat: "sys", prior: 0.01 },
    { id: "iih", name: "Idiopathic intracranial hypertension", short: "IIH", cat: "csf", prior: 0.01 },
    { id: "choc", name: "Metastasis of a choriocarcinoma", short: "Choriocarcinoma", cat: "mass", prior: 0.005, src: "[@Wang2018]" },
    { id: "tth", name: "Tension-type headache", short: "Tension headache", cat: "prim", prior: 0.005, src: "[@Stella2007]" },
    { id: "emb", name: "Embolism of amniotic fluid or air", short: "Amniotic embolism", cat: "sys", prior: 0.005 }
  ],
  feats: F
} });
})();
