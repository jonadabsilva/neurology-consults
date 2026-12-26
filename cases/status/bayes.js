/* status: the reasoning engine.
   PRIORS describe the setting only: an adult whose convulsion lasted more than five minutes, stopped after benzodiazepines, and who does not answer when neurology is called.
   The dossier (section 3) gives the true diagnosis 0.30 "because of the 44 minutes and the twitching face". Both are findings below, so a prior of 0.30 would count them twice.
   Here the two seizure diagnoses share 0.14: the published rate once convulsive status has been controlled (more than 14 percent, DeLorenzo 1998; 39 of the 278 ESETT patients who had an EEG, Zehtabchi 2022). The split 9 to 5 is an estimate.
   Functional attacks were 10 percent of ESETT (Kapur 2019); halved here because most of them have woken by the time neurology is called.
   LIKELIHOODS: d = P(finding | any diagnosis not listed), lk = P(finding | that diagnosis). src only where the number itself is published. All others are teaching estimates.
   WEIGHTS: alpha 0.25 softens everything. w 1 = new and solid. Half or less = the same fact seen again, or a bedside sign that nobody has validated (the twitching face included: before the EEG the truth should not pass about 0.70).
   w 2.5 = the EEG criteria, the one test here with a measured sensitivity and specificity for the question that was asked. */
(function () {
"use strict";
const F = {}, f = (id, t, d, lk, o) => { F[id] = Object.assign({ t, d, lk }, o); };
/* everyone who truly convulsed: for findings that belong to the convulsion and not to its cause */
const conv = v => ({ ncse: v, gse: v, post: v, sed: v });

/* ---------------------------------------------------------------- history */
f("known_epilepsy", "Known epilepsy, treated for five years", 0.15, { ncse: 0.85, gse: 0.55, post: 0.8, sed: 0.7, pnes: 0.4, wd: 0.25, tox: 0.15, syn: 0.1, stk: 0.12, tum: 0.2 });
f("epilepsy_on_eeg", "An earlier EEG caught a seizure from the left temporal lobe", 0.05, { ncse: 0.5, gse: 0.25, post: 0.35, sed: 0.35, pnes: 0.05 }, { w: 0.4 });
f("old_left_cortical_scar", "An old left middle cerebral artery infarct with a scar in the cortex", 0.08, { ncse: 0.85, gse: 0.2, post: 0.4, sed: 0.4, stk: 0.4, bas: 0.2, ich: 0.15, tum: 0.05, pnes: 0.08 }, { w: 0.6 });
f("focal_onset_right", "It began with a stuck word, a pull at the right mouth, and the eyes to the right", 0.15, { ncse: 0.8, gse: 0.25, post: 0.5, sed: 0.5, stk: 0.35, ich: 0.3, sdh: 0.25, tum: 0.45, cvt: 0.3, enc: 0.35, aie: 0.3, pnes: 0.08, syn: 0.02, tox: 0.05, wd: 0.06, met: 0.08, hypo: 0.1, hie: 0.03, sah: 0.05, bas: 0.08 }, { w: 0.7 });
f("convulsion_over_30min", "The convulsion lasted 36 minutes, without waking in between", 0.25, { ncse: 0.7, gse: 0.75, post: 0.35, sed: 0.35, pnes: 0.4, hie: 0.6, enc: 0.4, tox: 0.4, syn: 0.01, stk: 0.12, wd: 0.25 }, { w: 0.7 });
f("faded_not_stopped", "The jerking shrank to the right arm and face before it “stopped”", 0.25, { ncse: 0.7, gse: 0.45, post: 0.35, sed: 0.3, pnes: 0.15 }, { w: 0.5 });
f("unresponsive_44min", "No answer to anything 44 minutes after the jerking stopped", 0.5, { ncse: 0.9, gse: 0.95, post: 0.15, sed: 0.35, stk: 0.45, bas: 0.85, ich: 0.75, sah: 0.7, sdh: 0.6, men: 0.8, enc: 0.8, aie: 0.6, sep: 0.7, hypo: 0.9, met: 0.7, amm: 0.8, co2: 0.85, hie: 0.95, tox: 0.75, wd: 0.35, ser: 0.6, tum: 0.35, pnes: 0.45, syn: 0.03 });
f("usual_recovery_15min", "She usually talks 10 to 15 minutes after a convulsion", 0.8, { post: 0.45 }, { w: 0.4 });
f("no_gain_since_0805", "Glasgow score 8 at five past eight, and 8 ever since", 0.65, { ncse: 0.85, gse: 0.85, post: 0.2, sed: 0.4, syn: 0.05 }, { w: 0.3 });
f("lid_flutter_reported", "The nurse saw the right eyelid flutter on and off, twice", 0.05, { ncse: 0.55, gse: 0.35, post: 0.07, pnes: 0.3, enc: 0.12, aie: 0.12 }, { w: 0.2 });
f("low_dose_benzo", "Midazolam 5 mg and lorazepam 2 mg for 74 kg: less than the full dose of either", 0.6, { ncse: 0.78, gse: 0.78, sed: 0.15 }, { src: "[@Sathe2021]" });
f("missed_drug_4d", "No levetiracetam since Monday, eight doses missed", 0.06, { ncse: 0.45, gse: 0.35, post: 0.4, sed: 0.35, pnes: 0.12, wd: 0.1, stk: 0.08 });
f("small_spell_2d_ago", "Two days ago, fifteen seconds without speech and a pull at the right mouth", 0.04, { ncse: 0.35, gse: 0.15, post: 0.3, sed: 0.25, tum: 0.2, aie: 0.3, stk: 0.08 }, { w: 0.4 });
f("sleep_loss", "Four hours of sleep a night all week", 0.2, { ncse: 0.45, gse: 0.35, post: 0.45, sed: 0.4, pnes: 0.3 });
f("right_side_normal_before", "Right arm and leg were normal yesterday: the weakness is new", 0.9, { tum: 0.5, sdh: 0.75 });
f("no_arrest", "Always breathing, always a pulse", 0.96, { hie: 0.12, syn: 0.4, co2: 0.6 });
f("no_head_injury", "Caught as she fell; no injury of the scalp", 0.9, { sdh: 0.15, syn: 0.6 });
f("no_infection_sx", "No fever, cough, stiff neck, rash or sick contacts", 0.93, { men: 0.08, enc: 0.25, sep: 0.15, aie: 0.7 });
f("no_headache", "No headache, vomiting or trouble seeing before", 0.92, { ich: 0.5, sah: 0.06, cvt: 0.15, men: 0.15, enc: 0.35, tum: 0.5, pres: 0.4, sdh: 0.5 });
f("no_alcohol", "A glass or two at a weekend, none this week", 0.93, { wd: 0.05, amm: 0.5, tox: 0.85 });
f("no_sedative_stop", "No sedatives, no patches, nothing stopped suddenly except levetiracetam", 0.95, { wd: 0.35, sed: 0.75, tox: 0.7, ser: 0.6 });
f("no_new_drug", "No new medicine: no bupropion, tramadol, antibiotic", 0.95, { tox: 0.25, ser: 0.1, pres: 0.8 });
f("no_self_harm", "Mood good, nothing in the house to overdose on", 0.95, { tox: 0.45, hypo: 0.8 });
f("no_exposure", "Gas alarm green, coworkers well, no smell of solvent or alcohol", 0.98, { tox: 0.8 });
f("no_diabetes", "No diabetes, no insulin in the house, breakfast eaten", 0.9, { hypo: 0.15 });
f("no_af", "No atrial fibrillation in a month of monitoring; the foramen is closed", 0.92, { stk: 0.6, bas: 0.65 });
f("aspirin_only", "Aspirin, no blood thinner", 0.9, { ich: 0.8, sdh: 0.75 });
f("no_clot_risk", "No hormones, no swollen leg, no recent clot", 0.9, { cvt: 0.35, stk: 0.85 });
f("no_cancer_immune", "No cancer, weight loss, steroids or immune problem", 0.95, { tum: 0.7, enc: 0.88, men: 0.85, aie: 0.85 });

/* ---------------------------------------------------------------- examination */
f("breathing_regular", "Breathing 20 a minute, quiet and regular", 0.85, { sed: 0.4, co2: 0.1, bas: 0.55, hie: 0.7, amm: 0.6, sep: 0.45, tox: 0.55 });
f("etco2_normal", "End-tidal carbon dioxide 39", 0.93, { co2: 0.03, sed: 0.45, tox: 0.65 });
f("tachycardia_bp", "Heart rate 112 and pressure 158/88, fifty minutes after the jerking stopped", 0.4, { ncse: 0.65, gse: 0.7, post: 0.4, sed: 0.15, wd: 0.85, pres: 0.7, ich: 0.65, sah: 0.6, ser: 0.8, sep: 0.3, hypo: 0.5, syn: 0.2, pnes: 0.35 }, { w: 0.5 });
f("afebrile", "37.4 °C and falling", 0.9, { men: 0.25, enc: 0.25, sep: 0.25, ser: 0.3, aie: 0.8 });
f("glucose_normal", "Glucose 134, then 126", 0.95, { hypo: 0.01 });
f("left_localizes", "The left hand crosses the midline to the pain", 0.7, { ncse: 0.8, post: 0.85, sed: 0.5, stk: 0.85, bas: 0.2, hie: 0.35, gse: 0.6, sah: 0.6, tox: 0.55, co2: 0.6 });
f("no_locked_in", "No eye movement on request", 0.99, { bas: 0.6 });
f("no_functional_signs", "The arm drops on the hand, the lids lift without a fight", 0.95, { pnes: 0.15 });
f("facial_twitch_rhythmic", "Right eyelid and mouth twitch together, 3 per second, in bursts", 0.02, { ncse: 0.6, gse: 0.25, post: 0.03, sed: 0.03, pnes: 0.05, stk: 0.05, ich: 0.06, enc: 0.15, aie: 0.15, tum: 0.1, hie: 0.1, cvt: 0.06, met: 0.05, tox: 0.05 }, { w: 0.6 });
f("twitch_not_suppressible", "Holding the cheek does not stop the beat, touch does not start it", 0.05, { ncse: 0.55, gse: 0.25, pnes: 0.02, enc: 0.12, aie: 0.12, hie: 0.05 }, { w: 0.1 });
f("thumb_follows_face", "The right thumb flicks in step with the face", 0.03, { ncse: 0.45, gse: 0.15, enc: 0.1, aie: 0.1, tum: 0.08 }, { w: 0.1 });
f("hr_rises_with_bursts", "The heart rate climbs by 10 with every burst", 0.05, { ncse: 0.5, gse: 0.4, enc: 0.12, aie: 0.12, pnes: 0.1 }, { w: 0.1 });
f("gaze_right", "Both eyes turned to her right, away from the scar", 0.04, { ncse: 0.5, gse: 0.2, post: 0.05, sed: 0.03, stk: 0.1, bas: 0.15, ich: 0.1, enc: 0.12, aie: 0.1, tum: 0.08, pnes: 0.05 }, { w: 0.4 });
f("gaze_jerks_right", "Small jerks of the eyes to the right that come and go with the face", 0.03, { ncse: 0.4, gse: 0.2, bas: 0.08, enc: 0.1, aie: 0.1 }, { w: 0.1 });
f("vor_intact", "Turning the head carries the eyes past the midline to the left", 0.92, { bas: 0.3, hie: 0.7 });
f("pupils_reactive", "Pupils 4 mm, equal, brisk", 0.92, { hie: 0.55, bas: 0.5, sah: 0.7, ich: 0.75, tox: 0.5, ser: 0.35, sdh: 0.75 });
f("hippus", "Pupils that widen and narrow in steady light", 0.12, { ncse: 0.35, gse: 0.35 }, { w: 0.2 });
f("no_brainstem_signs", "Corneal reflexes present, no bobbing, eyes level", 0.95, { bas: 0.15, hie: 0.7, ich: 0.85 });
f("no_papilledema", "Flat optic discs, no hemorrhages", 0.97, { cvt: 0.6, pres: 0.75, tum: 0.75, sah: 0.8, ich: 0.85 });
f("right_face_weak", "Weaker grimace on the right", 0.05, { ncse: 0.45, gse: 0.1, post: 0.18, sed: 0.15, stk: 0.7, ich: 0.45, sdh: 0.3, tum: 0.35, cvt: 0.25, enc: 0.2, bas: 0.25 }, { w: 0.3 });
f("right_arm_weak", "The right arm has no aim and the right leg is weak", 0.04, { ncse: 0.5, gse: 0.1, post: 0.197, sed: 0.197, stk: 0.8, ich: 0.5, sdh: 0.4, tum: 0.4, cvt: 0.3, enc: 0.25, bas: 0.35, hypo: 0.12, pnes: 0.1 }, { w: 0.6, src: "[@Sato2017]" });
f("right_tone_up", "The weak arm is stiff, and stiffer in the bursts", 0.06, { ncse: 0.5, gse: 0.25, post: 0.12, sed: 0.05, stk: 0.08, ich: 0.12, bas: 0.25, ser: 0.3, enc: 0.15 }, { w: 0.15 });
f("right_plantar_up", "A new upgoing right toe", 0.12, { ncse: 0.5, gse: 0.35, post: 0.35, sed: 0.3, stk: 0.7, ich: 0.6, sdh: 0.45, tum: 0.45, bas: 0.5, cvt: 0.4, enc: 0.3, hypo: 0.25, pnes: 0.01 }, { w: 0.5 });
f("umn_right", "Brisker reflexes on the right, known for years", 0.5, { ncse: 0.55, stk: 0.55, pnes: 0.4 }, { w: 0.3 });
f("tongue_bite_lateral", "A fresh bite on the side of the tongue", 0.22, { pnes: 0.01, syn: 0.01 }, { src: "[@Brigo2012]" });
f("incontinence", "Wet with urine", 0.38, { pnes: 0.43, syn: 0.43 }, { src: "[@Brigo2013]" });
f("airway_protected", "Strong cough and gag", 0.82, { sed: 0.45, co2: 0.4, tox: 0.5, hie: 0.5, bas: 0.5 });
f("no_multifocal_jerks", "No jerks elsewhere, none to a clap", 0.93, { met: 0.7, amm: 0.6, hie: 0.6, ser: 0.4, tox: 0.8 });
f("no_rigidity", "No stiffness elsewhere, no clonus on its own, dry skin", 0.96, { ser: 0.1, men: 0.88 });
f("neck_supple", "Supple neck", 0.95, { men: 0.2, sah: 0.35, enc: 0.7 });
f("no_infection_signs", "No purpura, no infection of ear, sinus or teeth", 0.96, { men: 0.72, sep: 0.65 });
f("no_embolic_signs", "No murmur, no splinters", 0.96, { stk: 0.85, sep: 0.85, men: 0.9 });
f("lungs_clear", "Clear lungs", 0.9, { sep: 0.5, co2: 0.6, hie: 0.75 });
f("no_liver_signs", "No sign of liver disease", 0.97, { amm: 0.15 });
f("no_drug_signs", "No patches, needle marks or powder", 0.98, { tox: 0.75, sed: 0.92 });

/* ---------------------------------------------------------------- blood, urine, ECG */
f("wbc_high", "White cells 14.6 without bands", 0.35, { ncse: 0.45, gse: 0.5, post: 0.45, sed: 0.4, men: 0.75, sep: 0.75, enc: 0.4, sah: 0.5, pnes: 0.06, syn: 0.08, hypo: 0.2 });
f("lactate_high", "Lactate 6.2 and pH 7.21 on arrival", 0.55, Object.assign(conv(0.75), { sep: 0.5, pnes: 0.05, syn: 0.08, hie: 0.8, bas: 0.2, stk: 0.35 }));
f("lactate_clears", "Lactate normal again two hours later", 0.92, { sep: 0.25, tox: 0.55, hie: 0.45 });
f("sodium_normal", "Sodium 138", 0.93, { met: 0.4 });
f("ca_mg_normal", "Calcium and magnesium normal", 0.96, { met: 0.5, wd: 0.7 });
f("kidney_normal", "Normal kidneys", 0.92, { met: 0.5, sep: 0.6, pres: 0.6 });
f("liver_normal", "Normal liver tests", 0.93, { amm: 0.3, wd: 0.5, sep: 0.7 });
f("no_osm_gap", "No osmolar gap, no toxic alcohol", 0.97, { tox: 0.75 }, { w: 0.6 });
f("ck_690", "CK 690", 0.4, Object.assign(conv(0.5), { pnes: 0.1, syn: 0.08, ser: 0.7, bas: 0.12 }), { w: 0.6 });
f("ammonia_68", "Ammonia 68", 0.4, Object.assign(conv(0.765), { amm: 0.3, pnes: 0.15, syn: 0.15 }), { src: "[@Hung2011]" });
f("troponin_normal", "Normal troponin", 0.86, { syn: 0.6, hie: 0.4, sah: 0.6, sep: 0.6 });
f("ecg_sinus", "Sinus rhythm, no block, normal QTc", 0.94, { syn: 0.4, tox: 0.65, sah: 0.75, wd: 0.88 });
f("ethanol_zero", "No alcohol in the blood", 0.95, { wd: 0.8, tox: 0.85 });
f("viral_tests_neg", "Tests for flu, coronavirus and mosquito viruses negative", 0.98, { enc: 0.88 });
f("no_bp_drop", "Blood pressure does not fall on standing", 0.9, { syn: 0.5 });
f("co_normal", "No carbon monoxide in the blood", 0.99, { tox: 0.85 });
f("tox_levels_neg", "No acetaminophen, no salicylate", 0.98, { tox: 0.8 }, { w: 0.6 });
f("tox_only_benzo", "Drug screen: only the benzodiazepines we gave", 0.95, { tox: 0.4, wd: 0.8 });
f("ua_clean", "Clean urine", 0.9, { sep: 0.45 });
f("hcg_neg", "Not pregnant", 0.98, { pres: 0.8 });
f("crp_pct_normal", "CRP 3, procalcitonin 0.06", 0.85, { men: 0.05, sep: 0.07, enc: 0.55 });
f("bcx_neg", "Blood cultures without growth", 0.97, { sep: 0.55, men: 0.5 });
f("asm_level_zero", "No levetiracetam in the blood before the first dose", 0.12, { ncse: 0.5, gse: 0.4, post: 0.45, sed: 0.4, pnes: 0.2 }, { w: 0.4 });
f("nse_high", "Neuron-specific enolase 21", 0.25, { ncse: 0.7, gse: 0.8, post: 0.4, sed: 0.4, hie: 0.85, stk: 0.5, ich: 0.45, enc: 0.5, pnes: 0.05 }, { w: 0.5 });
f("npi_low", "Pupil index 3.8 on the left, 0.4 below the right", 0.15, { ncse: 0.55, gse: 0.55, sah: 0.3, bas: 0.4 }, { w: 0.3 });

/* ---------------------------------------------------------------- CT, vessels, flow. CT showed a new infarct in 6 of 90 patients scanned within 3 hours, MRI in 41: CT misses 35 of 41, or 0.85 */
f("ct_old_scar_only", "CT: the old scar and nothing new", 0.95, { stk: 0.85, tum: 0.15, sdh: 0.04, ich: 0.03, sah: 0.1, cvt: 0.6, pres: 0.4, enc: 0.75, hie: 0.6, men: 0.85, bas: 0.85 }, { src: "[@Chalela2007]" });
f("ct_no_blood", "CT: no blood", 0.99, { ich: 0.03, sdh: 0.04, sah: 0.07, cvt: 0.7 }, { w: 0.5 });
f("no_mass", "Contrast scan: no mass, no abscess", 0.98, { tum: 0.06, enc: 0.9, men: 0.9, aie: 0.95 });
f("neck_arteries_open", "Open arteries in the neck", 0.93, { stk: 0.7, bas: 0.65 }, { w: 0.6 });
f("mra_open", "No blocked artery", 0.97, { stk: 0.35, bas: 0.05 });
f("veins_open", "Open brain veins", 0.98, { cvt: 0.03 });
f("flow_up_left", "More blood flow in the left cortex than in the right", 0.1, { ncse: 0.79, gse: 0.45 }, { src: "[@GonzalezCuevas2019]" });

/* ---------------------------------------------------------------- EEG and the answer to treatment */
f("eeg_meets_criteria", "EEG: rhythmic discharges that meet the criteria for a seizure in progress", 0.104, { ncse: 0.977, gse: 0.977 }, { w: 2.5, src: "[@Leitinger2016]" });
f("eeg_rhythmic_evolving", "EEG: a 3 per second rhythm that starts over the left temple, changes and starts again", 0.01, { ncse: 0.85, gse: 0.1, enc: 0.05, aie: 0.06, tum: 0.05, stk: 0.03, ich: 0.03 }, { w: 1.2 });
f("eeg_timelocked_face", "EEG: each wave has its twitch in the right face", 0.005, { ncse: 0.6, gse: 0.05, enc: 0.03, aie: 0.04, tum: 0.03 }, { w: 0.4 });
f("eeg_spreads_left", "EEG: the rhythm spreads forward over the left side, then to the right", 0.02, { ncse: 0.7, gse: 0.2, enc: 0.05, aie: 0.05, tum: 0.05 }, { w: 0.2 });
f("eeg_no_fast_excess", "EEG: none of the fast waves of heavy sedation", 0.85, { sed: 0.2 });
f("eeg_breaks_up_returns", "A full dose of lorazepam breaks up the rhythm for six minutes", 0.04, { ncse: 0.55, gse: 0.5, enc: 0.1, aie: 0.1, tum: 0.08 }, { w: 0.3 });
f("seizures_stop_third_drug", "The discharges stop after the third drug", 0.04, { ncse: 0.7, gse: 0.4, enc: 0.08, aie: 0.06, tum: 0.08 }, { w: 0.3 });
f("awake_after_seizures", "Opens her eyes four hours after the last seizure, and better every day", 0.35, { ncse: 0.85, gse: 0.45, post: 0.85, sed: 0.9, hie: 0.05, stk: 0.35, bas: 0.08, ich: 0.08, men: 0.1, enc: 0.12, aie: 0.15, tum: 0.35, sep: 0.4 });
f("arm_recovers_14h", "The right arm is back to full strength after 14 hours", 0.5, { ncse: 0.75, post: 0.75, stk: 0.08, ich: 0.05, sdh: 0.1, tum: 0.2, cvt: 0.15 });

/* ---------------------------------------------------------------- MRI. Restricted diffusion in the neocortex: 25 + 11 of 206 people with status, 0.175. "Around the scar" keeps lack of oxygen and low glucose low: their ribbon is on both sides */
f("mri_cortical_ribbon", "MRI: a thin bright ribbon in the cortex around the scar", 0.01, { ncse: 0.175, gse: 0.08, post: 0.04, sed: 0.03, stk: 0.06, enc: 0.1, aie: 0.08, hie: 0.05, hypo: 0.05, amm: 0.03, cvt: 0.04, tum: 0.05 }, { src: "[@Bosque2023]" });
f("mri_pulvinar", "MRI: the same change in the left pulvinar", 0.01, { ncse: 0.1, gse: 0.08, post: 0.02, enc: 0.03, stk: 0.02 }, { w: 0.5 });
f("mri_no_new_infarct", "MRI: no new infarct in the territory of an artery", 0.95, { stk: 0.05, bas: 0.05, sah: 0.8 });
f("mri_change_gone", "Week 6: the bright ribbon has gone, the scar is unchanged", 0.4, { ncse: 0.8, gse: 0.7, post: 0.8, enc: 0.08, stk: 0.05, tum: 0.03, hie: 0.1, aie: 0.3 });
/* ---------------------------------------------------------------- evoked potentials, heart */
f("ssep_present", "The signal from both hands reaches the cortex", 0.97, { hie: 0.55 });
f("tte_normal", "Normal heart on ultrasound", 0.93, { syn: 0.5, hie: 0.5, stk: 0.8 });

/* ---------------------------------------------------------------- spinal fluid and antibodies */
f("csf_normal", "Spinal fluid: 2 white cells, normal protein and glucose", 0.85, Object.assign(conv(0.775), { men: 0.01, enc: 0.06, aie: 0.45, sah: 0.05, tum: 0.7 }), { src: "[@Barry1994b]" });
f("csf_pressure_normal", "Normal pressure of the spinal fluid", 0.92, { cvt: 0.25, men: 0.3, sah: 0.4, pres: 0.75, enc: 0.75, tum: 0.7, ich: 0.6 }, { w: 0.6 });
f("csf_pcr_neg", "Spinal fluid: no herpes, no bacteria on PCR", 0.99, { enc: 0.15, men: 0.4 }, { w: 0.6 });
f("ae_neg", "No antibodies against the brain", 0.98, { aie: 0.35 });

CASEPACK({ id: "status",
  refs: {
    Brigo2012: { pmid: "23041172", doi: "10.1016/j.yebeh.2012.06.020", au: ["Brigo F", "Storti M", "Lochner P"], n: 7, title: "Tongue biting in epileptic seizures and psychogenic events: an evidence-based perspective", j: "Epilepsy Behav", y: 2012, v: "25", i: "2", p: "251-5" },
    Brigo2013: { pmid: "23142708", doi: "10.1016/j.seizure.2012.10.011", au: ["Brigo F", "Nardone R", "Ausserer H"], n: 7, title: "The diagnostic value of urinary incontinence in the differential diagnosis of seizures", j: "Seizure", y: 2013, v: "22", i: "2", p: "85-90" }
  },
  bayes: {
  alpha: 0.25, truth: "ncse", framing: "post", mask: "p-report",
  context: "An adult whose convulsion lasted more than five minutes, stopped after benzodiazepines, and who does not answer when neurology is called",
  cats: [
    { id: "sz", name: "A seizure that goes on", short: "Seizure" },
    { id: "rec", name: "Recovery and sedation", short: "Recovery" },
    { id: "vasc", name: "Stroke, bleeding, veins", short: "Vascular" },
    { id: "infx", name: "Infection and inflammation", short: "Infection" },
    { id: "metab", name: "Metabolism, oxygen, carbon dioxide", short: "Metabolic" },
    { id: "toxic", name: "Drugs, poisons, withdrawal", short: "Toxic" },
    { id: "mass", name: "Tumor", short: "Tumor" },
    { id: "func", name: "Functional attack or faint", short: "Functional" }
  ],
  hyps: [
    { id: "ncse", name: "Seizure that outlasted the convulsion, from the old scar", short: "Seizure from the scar", cat: "sz", prior: 0.09, src: "[@DeLorenzo1998 @Zehtabchi2022]" },
    { id: "gse", name: "Seizure that outlasted the convulsion, in the whole brain", short: "Seizure, whole brain", cat: "sz", prior: 0.05, src: "[@DeLorenzo1998 @Zehtabchi2022]" },
    { id: "post", name: "Slow recovery after the convulsion (post-ictal)", short: "Slow recovery", cat: "rec", prior: 0.28 },
    { id: "sed", name: "Too much sedation (midazolam, lorazepam)", short: "Sedation", cat: "rec", prior: 0.12 },
    { id: "stk", name: "New stroke of the left hemisphere", short: "New stroke", cat: "vasc", prior: 0.06 },
    { id: "bas", name: "Brainstem stroke (basilar artery)", short: "Brainstem stroke", cat: "vasc", prior: 0.01 },
    { id: "ich", name: "Bleeding in the brain", cat: "vasc", prior: 0.04 },
    { id: "sah", name: "Ruptured aneurysm", cat: "vasc", prior: 0.01 },
    { id: "sdh", name: "Subdural hematoma (from the fall)", short: "Subdural hematoma", cat: "vasc", prior: 0.02 },
    { id: "cvt", name: "Clot in the brain’s veins", short: "Venous clot", cat: "vasc", prior: 0.012 },
    { id: "pres", name: "Posterior reversible encephalopathy (or eclampsia)", short: "PRES", cat: "vasc", prior: 0.013 },
    { id: "men", name: "Bacterial meningitis", cat: "infx", prior: 0.015 },
    { id: "enc", name: "Viral encephalitis (herpes)", short: "Encephalitis", cat: "infx", prior: 0.015 },
    { id: "aie", name: "Autoimmune encephalitis", cat: "infx", prior: 0.007 },
    { id: "sep", name: "Sepsis with clouded brain", short: "Sepsis", cat: "infx", prior: 0.02 },
    { id: "hypo", name: "Low glucose", cat: "metab", prior: 0.012 },
    { id: "met", name: "Low sodium, low calcium, kidney failure", short: "Salts and kidneys", cat: "metab", prior: 0.025 },
    { id: "amm", name: "Liver failure with high ammonia", short: "Liver failure", cat: "metab", prior: 0.008 },
    { id: "co2", name: "Failing breath (carbon dioxide retained)", short: "Failing breath", cat: "metab", prior: 0.02 },
    { id: "hie", name: "Lack of oxygen to the brain", short: "Lack of oxygen", cat: "metab", prior: 0.025 },
    { id: "tox", name: "Poison or drug that causes seizures", short: "Poison", cat: "toxic", prior: 0.03 },
    { id: "wd", name: "Alcohol or sedative withdrawal", short: "Withdrawal", cat: "toxic", prior: 0.035 },
    { id: "ser", name: "Serotonin toxicity or neuroleptic malignant syndrome", short: "Serotonin toxicity", cat: "toxic", prior: 0.005 },
    { id: "tum", name: "Brain tumor", cat: "mass", prior: 0.018 },
    { id: "pnes", name: "Functional (dissociative) attack", short: "Functional attack", cat: "func", prior: 0.05, src: "[@Kapur2019]" },
    { id: "syn", name: "Faint or heart rhythm with jerking", short: "Faint", cat: "func", prior: 0.01 }
  ],
  feats: F
} });
})();
