/* The reasoning engine of the stroke case. Fictional patient.
   Priors and likelihoods start from dossiers/stroke.md, sections 3 and 4. Four deliberate changes:
   1. The page now comes before the CT, so bleeding starts at 11% instead of 1% (final diagnosis of 94 ambulance strokes: 19% bleeding, Noorian 2018).
   2. The dossier's 50% for a clot from the heart is split by the question of this case: is the brain behind the clot already lost ("late")
      or still alive? The bedside cannot tell them apart, only the pictures can. The dossier's values for collaterals (0.55) and mismatch
      (0.45) are the average of the two halves.
   4. (round 2) What the heart, the family and the bedside show says almost nothing about the state of the tissue. Those values of "late" were
      moved next to the ones of the treatable artery, so that the two lines run side by side until the first picture.
   3. Rows that left out dissection, "late" or a mimic by oversight are completed. Published numbers (src) are unchanged.
   Numbers without src are teaching estimates. */
(function(){
"use strict";
const F = {}, r = x => Math.round(x * 1e4) / 1e4;
/* the same value for every blocked trunk of the left middle cerebral artery */
const L = (v, o) => Object.assign({ late: v, lvo_card: v, lvo_athero: v, lvo_diss: v }, o);
/* yes: P(finding | diagnosis). no: the numbers are P(abnormal finding | diagnosis); the feature is its absence */
const yes = (id, t, d, lk, o) => { F[id] = Object.assign({ t, d, lk }, o); };
const no = (id, t, d, lk, o) => yes(id, t, r(1 - d), Object.fromEntries(Object.entries(lk).map(([k, v]) => [k, r(1 - v)])), o);

/* ================= history ================= */
yes("onset_unwitnessed_sleep", "Found with it on waking: nobody saw it begin", 0.20, L(0.25, { mca_branch: 0.22, lacunar: 0.25, ich: 0.15, sdh: 0.10, todd: 0.35, status: 0.25 }), { src: "[@Zhao2026]" });
yes("walked_at_four", "Walked to the bathroom and back at four: heard, not seen", 0.40, L(0.42, { late: 0.38, mca_branch: 0.42, lacunar: 0.42, basilar: 0.25, hsv: 0.30, sdh: 0.30 }));
no("no_stuttering_course", "Unchanged from 06:10 to 07:16: no steps, no swings", 0.08, { lvo_athero: 0.30, lvo_diss: 0.20, lacunar: 0.30, status: 0.40, migraine: 0.30, basilar: 0.30, aortic: 0.20, caa: 0.60 });
no("no_headache_at_onset", "No headache, no vomiting", 0.15, L(0.15, { lvo_diss: 0.45, ich: 0.48, sdh: 0.50, cvt: 0.80, migraine: 0.85, hsv: 0.60, abscess: 0.70, tumor: 0.50, pres: 0.60, vasc: 0.60 }));
no("no_convulsion_or_tongue_bite", "No convulsion seen, dry bed, clean tongue", 0.02, { todd: 0.80, status: 0.70, hsv: 0.30, tumor: 0.15, cvt: 0.20, abscess: 0.15, pres: 0.50, sdh: 0.06, ich: 0.04 });
no("no_epilepsy_history", "Never had a seizure", 0.03, { todd: 0.60, status: 0.55 });
no("no_head_trauma", "No fall, no head injury", 0.05, { sdh: 0.60, ich: 0.10, todd: 0.15, status: 0.15 });
no("no_fever_or_prodrome", "No fever or illness in the last days", 0.04, { hsv: 0.85, abscess: 0.50, septic: 0.85, toxmeta: 0.60 });
no("no_chest_or_back_pain", "No chest or back pain", 0.02, { aortic: 0.60 });
no("no_neck_pain_or_trauma", "No neck pain, injury or manipulation", 0.04, { lvo_diss: 0.55, cvt: 0.10, aortic: 0.10 });
no("no_insulin_or_sulfonylurea", "Takes no drug that causes low sugar", 0.25, { hypogly: 0.80 });
yes("htn_dm_lipids_all_three", "Hypertension, diabetes and high cholesterol together", 0.15, { lvo_card: 0.35, late: 0.36, lvo_athero: 0.50, mca_branch: 0.35, lacunar: 0.45, basilar: 0.40, ich: 0.20, hypogly: 0.45, hyperg: 0.60, toxmeta: 0.35 });
no("no_prior_stroke_deficit", "No earlier stroke, no old deficit", 0.05, { toxmeta: 0.75, todd: 0.12, status: 0.12 });
no("no_prior_tia", "No earlier spell of lost words, numb hand or lost sight in one eye", 0.04, { lvo_athero: 0.25, lacunar: 0.12, caa: 0.60, basilar: 0.20 });
no("no_migraine_history", "No migraine", 0.12, { migraine: 0.85 });
no("no_psychiatric_or_stress_history", "No depression, panic or recent stress", 0.06, { functional: 0.50 });
yes("no_cancer_or_clots", "No cancer, weight loss or clots in the veins", 0.93, { tumor: 0.75, cvt: 0.75 });
yes("no_anticoagulant", "No blood thinner", 0.92, { ich: 0.80, sdh: 0.65 });
yes("no_endocarditis_risk", "No recent dental surgery, skin infection or needles", 0.93, { septic: 0.45, abscess: 0.65 });
yes("kiosk_irregular_pulse_history", "A pharmacy machine printed “irregular heartbeat” twice this year", 0.06, { lvo_card: 0.36, late: 0.35, lvo_athero: 0.07, mca_branch: 0.28, septic: 0.10 });
yes("palpitations_at_night", "His heart “dances” at night for 10 to 20 minutes", 0.08, { lvo_card: 0.30, late: 0.29, mca_branch: 0.25, lvo_athero: 0.08 }, { w: 0.5 });
yes("family_af_stroke", "His father had a stroke at 71 and an irregular heart", 0.06, { lvo_card: 0.12, late: 0.12, mca_branch: 0.11 });
yes("snores_apneas", "Snores and stops breathing", 0.28, L(0.38, { lvo_card: 0.40, late: 0.39, lvo_diss: 0.28, mca_branch: 0.38, lacunar: 0.38, ich: 0.38 }));

/* ================= first look and vital signs ================= */
yes("glucose_ge_60", "Glucose 148: not low", 0.99, { hypogly: 0.01 });
no("glucose_lt_250", "Glucose 148: not very high", 0.06, { hyperg: 0.90 });
yes("bp_ge_160", "Systolic pressure 174", 0.45, L(0.55, { ich: 0.80, sdh: 0.50, pres: 0.85, lacunar: 0.65, basilar: 0.60, aortic: 0.50, functional: 0.20, septic: 0.20, hypogly: 0.35, toxmeta: 0.25 }));
no("no_arm_bp_difference", "Equal pressure and pulses in both arms", 0.02, { aortic: 0.35, lvo_diss: 0.05 });
no("no_fever_on_exam", "36.7 °C", 0.04, { septic: 0.75, hsv: 0.80, abscess: 0.50, toxmeta: 0.50, ich: 0.08 });
no("alert_no_quadriparesis", "Awake, one side weak, not four limbs", 0.04, { basilar: 0.80, late: 0.06, ich: 0.20, todd: 0.45, status: 0.50, hypogly: 0.50, hyperg: 0.45, hsv: 0.40, sdh: 0.35, toxmeta: 0.50, pres: 0.45, cvt: 0.25, abscess: 0.30 });
yes("attention_intact", "Attends, and knows that his words are wrong", 0.88, { late: 0.86, toxmeta: 0.20, hypogly: 0.15, hyperg: 0.30, hsv: 0.30, status: 0.25, basilar: 0.35, pres: 0.45, sdh: 0.55, todd: 0.50, ich: 0.72 });

/* ================= stroke scale and localization ================= */
yes("aphasia_nonfluent_or_global", "Severe aphasia: one word, the same loss in both languages", 0.03, L(0.85, { lvo_athero: 0.80, lvo_diss: 0.80, mca_branch: 0.60, lacunar: 0.02, basilar: 0.02, ich: 0.62, sdh: 0.15, todd: 0.30, status: 0.50, hypogly: 0.15, hyperg: 0.10, migraine: 0.30, functional: 0.10, toxmeta: 0.20, hsv: 0.50, abscess: 0.40, tumor: 0.50, cvt: 0.30, septic: 0.60, aortic: 0.45, tdm: 0.30, vasc: 0.25, caa: 0.25, pres: 0.10 }), { src: "[@Heldner2016]" });
yes("gaze_deviation_toward_lesion", "Eyes rest to the left and pass the midline only a little", 0.02, L(0.60, { mca_branch: 0.24, ich: 0.52, sdh: 0.03, todd: 0.15, status: 0.08, hsv: 0.05, septic: 0.30, aortic: 0.40, tumor: 0.05, toxmeta: 0.05, basilar: 0.05 }), { src: "[@Heldner2016]" });
yes("hemianopia_right_homonymous", "The right half of the field is lost in both eyes", 0.02, L(0.50, { mca_branch: 0.28, lacunar: 0.01, ich: 0.38, sdh: 0.02, todd: 0.06, status: 0.08, septic: 0.30, aortic: 0.40, pres: 0.20, tumor: 0.15, cvt: 0.10, migraine: 0.20, toxmeta: 0.10, abscess: 0.10, tdm: 0.10, basilar: 0.15 }), { src: "[@Heldner2016]" });
yes("face_weak_upper_motor_neuron", "Right lower face weak, forehead spared", 0.06, L(0.85, { mca_branch: 0.60, lacunar: 0.60, ich: 0.80, sdh: 0.25, todd: 0.40, status: 0.20, hypogly: 0.20, basilar: 0.40, septic: 0.60, aortic: 0.70, toxmeta: 0.40, tumor: 0.40, abscess: 0.40, cvt: 0.30, tdm: 0.35, vasc: 0.30, hsv: 0.15, migraine: 0.12 }));
yes("arm_weak_severe", "The right arm cannot be held up at all", 0.05, L(0.75, { lvo_athero: 0.70, mca_branch: 0.38, lacunar: 0.30, ich: 0.72, sdh: 0.20, todd: 0.30, status: 0.10, hypogly: 0.25, functional: 0.30, basilar: 0.40, septic: 0.40, aortic: 0.60, toxmeta: 0.20, tumor: 0.15, abscess: 0.20, cvt: 0.25 }), { src: "[@Heldner2016]" });
yes("leg_weak_against_gravity", "The right leg reaches the bed before five seconds", 0.12, L(0.65, { lvo_diss: 0.60, mca_branch: 0.28, lacunar: 0.45, ich: 0.70, sdh: 0.25, todd: 0.35, functional: 0.35, basilar: 0.60, aortic: 0.55, septic: 0.30 }));
yes("sensory_loss_pinch", "Less response to a pinch on the right side", 0.08, L(0.60, { mca_branch: 0.32, lacunar: 0.35, ich: 0.55, basilar: 0.30, functional: 0.40, aortic: 0.50, septic: 0.30, migraine: 0.30, tumor: 0.20 }));
no("no_neglect", "No neglect", 0.02, L(0.05, { mca_branch: 0.05 }), { w: 0.5 });
yes("dysarthria", "Slurred speech", 0.12, L(0.60, { mca_branch: 0.30, lacunar: 0.50, ich: 0.50, toxmeta: 0.35, basilar: 0.85, hypogly: 0.30, aortic: 0.50, septic: 0.35 }), { w: 0.5 });
yes("nihss_ge_10", "Stroke scale 17 of 42", 0.08, L(0.80, { mca_branch: 0.35, lacunar: 0.03, basilar: 0.75, ich: 0.68, sdh: 0.18, todd: 0.35, status: 0.40, hypogly: 0.25, hyperg: 0.15, functional: 0.20, septic: 0.50, aortic: 0.70, toxmeta: 0.15, hsv: 0.20 }), { src: "[@Heldner2016]", w: 0.5 });
yes("lams_ge_4", "Ambulance motor scale 5 of 5", 0.06, L(0.75, { lvo_athero: 0.72, lvo_diss: 0.70, mca_branch: 0.28, lacunar: 0.20, ich: 0.66, todd: 0.20, functional: 0.15, basilar: 0.40, aortic: 0.60, septic: 0.35 }), { w: 0.5 });
yes("cortical_signs_present", "The weakness comes with signs of the cortex (VAN screen positive)", 0.75, L(0.97, { mca_branch: 0.93, lacunar: 0.12, basilar: 0.40, functional: 0.40, toxmeta: 0.40, sdh: 0.50, hypogly: 0.50 }), { w: 0.5 });
yes("face_arm_worse_than_leg", "Face and hand weaker than shoulder and leg", 0.20, L(0.70, { mca_branch: 0.80, lacunar: 0.30, ich: 0.52, todd: 0.30, septic: 0.60, aortic: 0.60 }), { w: 0.5 });
yes("babinski_up", "The right big toe goes up", 0.08, L(0.65, { mca_branch: 0.32, lacunar: 0.40, ich: 0.62, todd: 0.25, functional: 0.01, hypogly: 0.15, basilar: 0.60, septic: 0.40, aortic: 0.55, sdh: 0.30, tumor: 0.35, toxmeta: 0.25 }));
no("no_functional_signs", "Hoover sign negative", 0.03, { functional: 0.70 });
no("no_ongoing_twitching", "No jerks during one full minute", 0.02, { status: 0.65 });
yes("no_brainstem_signs", "Full reflex eye movements, level eyes, no nystagmus", 0.97, { basilar: 0.12, ich: 0.90, hypogly: 0.93 });
yes("no_old_deficit_signs", "No stiffness, wasting or clonus on the weak side", 0.95, { toxmeta: 0.45, tumor: 0.80 });
yes("dysphagia_risk", "Coughs on his own saliva", 0.30, L(0.45, { mca_branch: 0.35, basilar: 0.70, ich: 0.45, functional: 0.10, migraine: 0.05 }), { w: 0.5 });
yes("no_papilledema", "Sharp discs", 0.97, { cvt: 0.60, tumor: 0.75, abscess: 0.80, pres: 0.80 });

/* ================= neck, heart, vessels ================= */
no("no_meningismus", "Neck supple", 0.02, { hsv: 0.25, abscess: 0.15, septic: 0.15 });
no("no_cervical_bruit", "No bruit over the carotid arteries", 0.03, { lvo_athero: 0.20, lvo_diss: 0.08 });
no("no_horner_or_neck_tenderness", "No small pupil with a low lid, no tender carotid", 0.01, { lvo_diss: 0.45, aortic: 0.08 });
no("pulse_not_irregular_now", "Pulse not irregular all the time", 0.05, { lvo_card: 0.20, late: 0.20, lvo_athero: 0.05, mca_branch: 0.15 });
yes("early_beats_on_pulse", "Five early beats in one minute, at the wrist and on the monitor", 0.10, { lvo_card: 0.35, late: 0.34, mca_branch: 0.30, lvo_athero: 0.14, lacunar: 0.12 }, { w: 0.5 });
no("no_murmur_or_stigmata", "No murmur, clean nails", 0.04, { septic: 0.70 });
yes("no_dvt_signs", "No clot in the leg veins", 0.96, { cvt: 0.92 });

/* ================= ECG, monitor, heart ================= */
yes("ecg_sinus_with_frequent_apbs", "ECG: sinus rhythm with three early atrial beats in ten seconds", 0.08, { lvo_card: 0.35, late: 0.34, mca_branch: 0.30, lvo_athero: 0.12, lacunar: 0.10 }, { src: "[@Gladstone2015]" });
no("ecg_no_af_on_arrival", "ECG: P waves before the beats", 0.02, { lvo_card: 0.15, late: 0.15, mca_branch: 0.12, lvo_athero: 0.02 }, { w: 0.5 });
yes("echo_or_ecg_lae", "Enlarged left atrium", 0.15, { lvo_card: 0.50, late: 0.48, mca_branch: 0.40, lvo_athero: 0.25, lacunar: 0.20, ich: 0.25 });
yes("telemetry_af_30s_first_72h", "Atrial fibrillation on the monitor for 3 h 10 min", 0.03, { lvo_card: 0.30, late: 0.26, mca_branch: 0.20, lvo_athero: 0.05, lacunar: 0.03 }, { src: "[@Kishore2014 @Sposato2015]" });
yes("apb_burden_ge_1500_per_24h", "1,860 early atrial beats in 24 hours", 0.03, { lvo_card: 0.15, late: 0.13, mca_branch: 0.12, lvo_athero: 0.04 }, { src: "[@Gladstone2015]", w: 0.5 });
yes("tte_normal_ef_no_thrombus", "Heart pumps normally, no clot seen", 0.90, { lvo_card: 0.85, late: 0.85, septic: 0.30 });
no("tte_no_vegetation", "No growth on a heart valve", 0.002, { septic: 0.80 });
yes("slow_atrial_appendage", "Slow, smoky flow in the pouch of the left atrium", 0.06, { lvo_card: 0.45, late: 0.40, mca_branch: 0.32, lvo_athero: 0.08 }, { w: 0.5 });
yes("troponin_normal", "Troponin normal and flat", 0.90, { lvo_card: 0.88, late: 0.86, aortic: 0.60, septic: 0.70 });
yes("ntprobnp_raised", "NT-proBNP raised", 0.30, { lvo_card: 0.75, late: 0.72, mca_branch: 0.60, lvo_athero: 0.40, septic: 0.60 }, { w: 0.5 });

/* ================= other blood tests ================= */
yes("labs_no_metabolic_cause", "Sodium, kidney and calcium normal", 0.93, { toxmeta: 0.35, hyperg: 0.15 });
yes("no_infection_in_labs", "No sign of infection in blood, urine or chest film", 0.90, { toxmeta: 0.40, septic: 0.12, abscess: 0.35, hsv: 0.55 });
yes("tox_screen_negative", "No alcohol, no drugs of abuse", 0.95, { toxmeta: 0.80, functional: 0.90 }, { w: 0.5 });
yes("lactate_ck_normal", "Lactate, CK and prolactin normal", 0.93, { todd: 0.45, status: 0.55, toxmeta: 0.75, septic: 0.70 });
no("blood_culture_negative", "Blood cultures sterile", 0.003, { septic: 0.90, abscess: 0.15, toxmeta: 0.15 });
no("csf_no_pleocytosis", "Spinal fluid without cells", 0.02, { hsv: 0.90, abscess: 0.40, septic: 0.20, vasc: 0.70, tdm: 0.30 });

/* ================= CT, arteries, perfusion ================= */
no("ct_no_blood", "No blood on CT", 0.02, { ich: 0.98, sdh: 0.97, tumor: 0.12, cvt: 0.20, pres: 0.12, caa: 0.12 });
no("ct_no_mass_effect", "No swelling and no mass on CT", 0.02, { late: 0.30, tumor: 0.80, abscess: 0.80, tdm: 0.60, sdh: 0.80, ich: 0.60, hsv: 0.20, cvt: 0.30 });
yes("ct_hyperdense_artery", "The left middle cerebral artery is dense on the plain CT", 0.04, L(0.50, { lvo_athero: 0.35, mca_branch: 0.15, septic: 0.20, aortic: 0.12 }), { src: "[@Mair2015]" });
yes("ct_insular_ribbon_loss", "The left insular ribbon is lost", 0.02, L(0.55, { late: 0.75, mca_branch: 0.15, septic: 0.25, aortic: 0.35, hsv: 0.20 }));
yes("ct_lentiform_obscuration", "The left lentiform nucleus is faint", 0.03, L(0.40, { late: 0.65, mca_branch: 0.10, lacunar: 0.10, aortic: 0.30 }), { w: 0.5 });
yes("ct_aspects_ge_6", "ASPECTS 8 of 10: only two small regions lost", 0.98, { late: 0.42, lvo_card: 0.95, lvo_athero: 0.93, lvo_diss: 0.93, mca_branch: 0.95, septic: 0.85, aortic: 0.70 });
yes("cta_m1_occlusion", "The left middle cerebral artery is blocked in its first segment (M1)", 0.01, L(0.99, { lvo_diss: 0.90, mca_branch: 0.02, septic: 0.20, aortic: 0.15, vasc: 0.03 }));
yes("cta_good_collaterals", "Good detours: more than half of the territory fills backward", 0.50, { lvo_card: 0.80, late: 0.25, lvo_athero: 0.85, lvo_diss: 0.70, mca_branch: 0.60 });
yes("cta_no_flow_limiting_cervical_stenosis", "Neck arteries: mild plaque, no narrowing that limits flow", 0.85, { lvo_athero: 0.30, lvo_diss: 0.10, late: 0.80, aortic: 0.50 });
no("cta_no_dissection_signs", "No flap, no tapering in the neck arteries", 0.005, { lvo_diss: 0.95, aortic: 0.40 });
no("cta_arch_normal", "Normal aortic arch", 0.05, { aortic: 0.90 });
yes("ctp_target_mismatch", "Small core, large tissue at risk: 14 mL against 118 mL", 0.02, { lvo_card: 0.90, late: 0.03, lvo_athero: 0.92, lvo_diss: 0.88, mca_branch: 0.30, septic: 0.25, aortic: 0.35, migraine: 0.10, basilar: 0.10 });
yes("cvt_venogram_normal", "Veins and sinuses open", 0.998, { cvt: 0.05 });

/* ================= after the artery was opened ================= */
yes("dsa_no_residual_stenosis", "No narrowing where the clot had been", 0.90, { lvo_card: 0.93, late: 0.90, lvo_athero: 0.10, lvo_diss: 0.10 });
yes("recovery_after_opening", "Stroke scale 17 before the artery was opened, 9 within the hour after", 0.12, { lvo_card: 0.55, lvo_athero: 0.50, lvo_diss: 0.50, late: 0.05, mca_branch: 0.40, todd: 0.55, status: 0.25, migraine: 0.55, functional: 0.35, hypogly: 0.20, caa: 0.50 }, { w: 0.5 });
no("clot_no_bacteria", "The clot holds no bacteria", 0.002, { septic: 0.80 });

/* ================= MRI, EEG and the rest ================= */
yes("mri_dwi_territorial_L_mca", "MRI: fresh infarct in the territory of the left middle cerebral artery", 0.02, L(0.98, { mca_branch: 0.95, lacunar: 0.10, todd: 0.05, status: 0.10, hypogly: 0.10, migraine: 0.02, functional: 0.005, hsv: 0.15, tumor: 0.10, septic: 0.60, aortic: 0.60, cvt: 0.05, vasc: 0.30 }));
yes("mri_small_infarct", "MRI: the final infarct measures 18 mL", 0.60, { late: 0.03, lvo_card: 0.75, lvo_athero: 0.70, lvo_diss: 0.70, mca_branch: 0.75, lacunar: 0.20 }, { w: 0.5 });
yes("mri_dwi_single_territory", "MRI: one artery’s territory, no other fresh spots", 0.97, { lvo_card: 0.85, late: 0.85, lvo_athero: 0.95, mca_branch: 0.85, septic: 0.30, vasc: 0.40, aortic: 0.60 });
no("mri_no_enhancing_lesion", "MRI with contrast: no enhancing mass", 0.01, { tumor: 0.80, abscess: 0.95, tdm: 0.90, hsv: 0.30, vasc: 0.25 });
no("eeg_no_epileptiform", "EEG: no seizure activity", 0.03, { lvo_card: 0.05, late: 0.08, status: 0.95, todd: 0.35, hsv: 0.60, tumor: 0.25, abscess: 0.25 });
yes("eeg_focal_slowing_only", "EEG: slow over the left side, nothing else", 0.15, L(0.80, { mca_branch: 0.70, todd: 0.70, status: 0.04, ich: 0.70, tumor: 0.60, abscess: 0.60, hsv: 0.30, sdh: 0.50 }), { w: 0.5 });
yes("no_vessel_wall_disease", "No disease in the walls of the brain’s arteries", 0.95, { vasc: 0.30, lvo_athero: 0.35, lvo_diss: 0.20 }, { w: 0.5 });
yes("no_change_after_lorazepam", "No change after a dose of lorazepam", 0.97, { status: 0.40 });

CASEPACK({ id: "stroke",
bayes: {
  truth: "lvo_card", framing: "late", alpha: 0.38,
  context: "A 67-year-old man with hypertension, diabetes and high cholesterol, found on waking unable to speak and weak on the right, eight hours after he was last known well, before any scan",
  cats: [
    { id: "open", name: "Large artery blocked, brain still alive", short: "Artery, treatable" },
    { id: "late", name: "Large artery blocked, infarct complete", short: "Artery, too late" },
    { id: "small", name: "Another artery", short: "Other artery" },
    { id: "bleed", name: "Bleeding", short: "Bleeding" },
    { id: "elec", name: "Seizure, migraine or functional", short: "Seizure, migraine" },
    { id: "metab", name: "Sugar, drugs, or an old stroke unmasked", short: "Metabolic" },
    { id: "infx", name: "Infection", short: "Infection" },
    { id: "mass", name: "Tumor, vein or inflammation", short: "Tumor, vein, other" }
  ],
  hyps: [
    { id: "late", name: "Left middle cerebral artery blocked, infarct already complete", short: "Infarct complete", cat: "late", prior: 0.23 },
    { id: "lvo_card", name: "Left middle cerebral artery blocked by a clot from the heart, brain still alive", short: "Clot from the heart, brain alive", cat: "open", prior: 0.21, src: "[@Engelter2006]" },
    { id: "mca_branch", name: "Blocked branch of the left middle cerebral artery", short: "Branch occlusion", cat: "small", prior: 0.12 },
    { id: "ich", name: "Bleeding inside the brain", short: "Brain hemorrhage", cat: "bleed", prior: 0.11, src: "[@Noorian2018]" },
    { id: "lvo_athero", name: "Plaque of the left carotid or middle cerebral artery with a clot on it", short: "Plaque with a clot", cat: "open", prior: 0.075 },
    { id: "toxmeta", name: "Old stroke unmasked by infection, sodium or a drug", short: "Old stroke unmasked", cat: "metab", prior: 0.038 },
    { id: "lacunar", name: "Small deep stroke (lacune)", short: "Lacune", cat: "small", prior: 0.03 },
    { id: "todd", name: "Weakness and lost speech after a seizure", short: "After a seizure", cat: "elec", prior: 0.03 },
    { id: "status", name: "Seizure that is still going on", short: "Ongoing seizure", cat: "elec", prior: 0.02 },
    { id: "tumor", name: "Brain tumor with a sudden start", short: "Tumor", cat: "mass", prior: 0.018 },
    { id: "basilar", name: "Blocked basilar artery", short: "Basilar occlusion", cat: "small", prior: 0.015 },
    { id: "sdh", name: "Subdural hematoma", cat: "bleed", prior: 0.015 },
    { id: "functional", name: "Functional weakness and loss of speech", short: "Functional", cat: "elec", prior: 0.015 },
    { id: "hypogly", name: "Low blood sugar", cat: "metab", prior: 0.015 },
    { id: "lvo_diss", name: "Tear of the left carotid artery with a clot in the brain", short: "Carotid dissection", cat: "open", prior: 0.01 },
    { id: "migraine", name: "Migraine with aura", short: "Migraine", cat: "elec", prior: 0.01 },
    { id: "septic", name: "Infected heart valve with a clot in the brain", short: "Endocarditis", cat: "infx", prior: 0.007 },
    { id: "hsv", name: "Herpes encephalitis", cat: "infx", prior: 0.005 },
    { id: "hyperg", name: "Very high blood sugar", cat: "metab", prior: 0.005 },
    { id: "cvt", name: "Clot in the veins of the brain", short: "Venous thrombosis", cat: "mass", prior: 0.005 },
    { id: "abscess", name: "Brain abscess", cat: "infx", prior: 0.003 },
    { id: "aortic", name: "Torn aorta that reaches the left carotid artery", short: "Aortic dissection", cat: "small", prior: 0.003 },
    { id: "pres", name: "Posterior reversible encephalopathy (PRES)", short: "PRES", cat: "mass", prior: 0.003 },
    { id: "vasc", name: "Inflammation of the brain’s arteries (vasculitis)", short: "Vasculitis", cat: "mass", prior: 0.003 },
    { id: "caa", name: "Amyloid spells", cat: "bleed", prior: 0.003 },
    { id: "tdm", name: "Large demyelinating lesion", short: "Demyelination", cat: "mass", prior: 0.002 }
  ],
  feats: F
} });
})();
