/* The reasoning engine of the mg case. Fictional patient.
   Priors are dossiers/mg.facts.md section 3 (unchanged). Likelihoods marked "dossier" are section 4 of dossiers/mg.md, copied as they stand;
   the rest are teaching estimates by the chart author and carry no src. Written for the feature ids that case.js and orders.js actually use
   (work/mg/features.txt), with w = 0.5 for the second and later findings of one cluster, as the dossier asks.
   Truth is "tmg": the thymoma cannot be told from the bedside, so the engine keeps it second to "mg" until the chest is seen. */
(function () {
"use strict";
const F = {};
/* one feature: id, plain sentence, default likelihood, the diagnoses that differ, extras (w, src) */
const f = (id, t, d, lk, o) => { F[id] = Object.assign({ t: t, d: d, lk: lk }, o); };
/* the same value for both forms of the disorder of the junction: with and without a thymoma */
const MG = (v, o) => Object.assign({ mg: v, tmg: v }, o);

/* ================================================================ history */
f("h_evening", "Double vision and slurred speech worse in the evening, normal after sleep, for three months", 0.05,
  MG(0.90, { musk: 0.70, lems: 0.45, bot: 0.20, tia: 0.05, pcs: 0.06, bst: 0.03, mfs: 0.05, als: 0.10, opmd: 0.05, mito: 0.10, ted: 0.15, n3: 0.05, ino: 0.05, gli: 0.03, wer: 0.05, pm: 0.15, sta: 0.15, drug: 0.30, asp: 0.15, lev: 0.15, fun: 0.30 }));
f("h_lost_morning", "Today, for the first time, sleep did not clear it", 0.30, MG(0.45, { musk: 0.45, drug: 0.60, als: 0.20, tia: 0.30 }), { w: 0.5 });
f("h_creeping_earlier", "His notebook: double vision first at 20:40, a month later at 18:30, last week at 15:00", 0.1,
  MG(0.55, { musk: 0.45, lems: 0.20, bot: 0.10, ted: 0.08, fun: 0.08 }), { w: 0.35 });
f("h_after_use", "Every bad spell followed an hour or more of talking, chewing or singing", 0.08,
  MG(0.70, { musk: 0.70, lems: 0.20, bot: 0.15, als: 0.20, tia: 0.06, pcs: 0.08, fun: 0.20, drug: 0.15 }), { w: 0.35 });
f("h_cold_helps", "Better in the cold garage, worse after a hot shower", 0.1, MG(0.45, { musk: 0.25, lems: 0.30, ino: 0.35 }), { w: 0.35 });
f("h_gradual", "Each spell builds over an hour or two", 0.50,
  MG(0.85, { musk: 0.80, lems: 0.70, bot: 0.80, als: 0.90, mito: 0.90, opmd: 0.90, ted: 0.85, pm: 0.85, sta: 0.85, tia: 0.12, pcs: 0.15, bst: 0.10, n3: 0.60, fun: 0.50 }), { w: 0.5 });
f("h_resolve", "Both earlier episodes were gone by midnight", 0.08,
  MG(0.55, { tia: 0.95, pcs: 0.70, bst: 0.15, musk: 0.40, lems: 0.30, drug: 0.30, fun: 0.40 }));
f("h_nap_clears", "Clear after an hour of sleep on the ward, slurred again after a phone call", 0.08,
  MG(0.70, { musk: 0.55, lems: 0.25, tia: 0.04, pcs: 0.05, fun: 0.15, drug: 0.08 }), { w: 0.35 });
f("h_video", "Video: lids half down and nasal at 7 p.m., normal at 7:30 a.m.", 0.1, MG(0.80, { musk: 0.55, lems: 0.30, bot: 0.05, fun: 0.10 }), { w: 0.35 });
f("h_medic_lids", "The paramedics saw both lids half closed, open again after 21 minutes with his eyes shut", 0.09,
  MG(0.60, { musk: 0.35, lems: 0.25, bot: 0.10, fun: 0.06 }), { w: 0.35 });
f("h_months", "The symptoms began three months ago, long before the first attack", 0.60,
  MG(0.80, { musk: 0.70, als: 0.85, opmd: 0.95, mito: 0.95, lev: 0.90, tia: 0.12, pcs: 0.20, bst: 0.04, bot: 0.02, mfs: 0.02, drug: 0.03, asp: 0.02, wer: 0.10, n3: 0.10, ino: 0.15, gli: 0.60 }), { w: 0.5 });
f("h_dapt", "Two more episodes although he took aspirin and clopidogrel", 0.95, { tia: 0.40, pcs: 0.45, bst: 0.45 });
f("h_no_focal", "No one-sided weakness, numbness, vertigo, headache or loss of sight with the spells", 0.90,
  MG(0.95, { tia: 0.35, pcs: 0.35, bst: 0.30, lems: 0.50, bot: 0.80, mfs: 0.40, als: 0.90 }), { w: 0.5 });
f("h_binocular", "The double vision disappears when either eye is covered", 0.85,
  { lev: 0.25, als: 0.30, sta: 0.25, pm: 0.30, asp: 0.40, fun: 0.55, opmd: 0.60 }, { w: 0.5 });
f("h_dysarthria", "Slurred, nasal speech with the words and the understanding intact", 0.30,
  MG(0.80, { musk: 0.85, als: 0.92, bot: 0.80, tia: 0.45, pcs: 0.45, bst: 0.60, drug: 0.40, asp: 0.35, mfs: 0.35, lems: 0.30, opmd: 0.45, fun: 0.30, mito: 0.12, ted: 0.02, n3: 0.02, lev: 0.02, ino: 0.15, gli: 0.45, wer: 0.20, pm: 0.20, sta: 0.05 }), { w: 0.5 });
f("h_dip_var", "The double vision changes in direction and size and fits no single nerve", 0.03,
  MG(0.80, { musk: 0.50, lems: 0.20, bot: 0.50, mfs: 0.50, mito: 0.15, ted: 0.30, n3: 0.10, ino: 0.15, bst: 0.20, pcs: 0.15, tia: 0.20, wer: 0.30 }));
f("h_lids", "The lids droop later in the day, the left one first", 0.08,
  MG(0.85, { musk: 0.50, lems: 0.45, bot: 0.55, mfs: 0.60, mito: 0.30, opmd: 0.30, lev: 0.25, n3: 0.45, tia: 0.08, pcs: 0.08, bst: 0.08, ted: 0.05, gli: 0.15 }), { w: 0.35 });
f("h_chew", "He has to rest while chewing a steak", 0.07, MG(0.75, { musk: 0.80, lems: 0.25, bot: 0.30, als: 0.35, opmd: 0.15, pm: 0.12 }), { w: 0.35 });
f("h_voice", "His voice turns nasal at the end of a long telephone call", 0.07, MG(0.70, { musk: 0.75, lems: 0.20, bot: 0.35, als: 0.35, opmd: 0.10 }), { w: 0.35 });
f("h_choke", "He choked on water the day before, and some came back through his nose", 0.06,
  MG(0.50, { musk: 0.55, lems: 0.10, bot: 0.50, als: 0.45, mfs: 0.15, asp: 0.50, bst: 0.25 }), { w: 0.35 });
f("h_arms_tire", "His arms give out while shaving or working above his head", 0.12,
  MG(0.60, { musk: 0.50, lems: 0.50, bot: 0.40, als: 0.45, pm: 0.75, sta: 0.45, drug: 0.30, opmd: 0.15 }), { w: 0.35 });
f("h_legs_good", "No trouble with stairs, chairs or walking", 0.85, { lems: 0.08, pm: 0.12, sta: 0.30, als: 0.60, mfs: 0.15, bot: 0.50, wer: 0.30 });
f("h_short_breath", "He runs out of air at the end of a sentence", 0.1, MG(0.35, { musk: 0.40, asp: 0.70, als: 0.35, bot: 0.45, drug: 0.35 }), { w: 0.35 });
f("h_chair", "He slept in a chair because he cannot lie flat", 0.04, MG(0.35, { musk: 0.35, bot: 0.40, als: 0.30, asp: 0.30, lems: 0.08 }), { w: 0.35 });
f("h_weak_cough", "He cannot cough the phlegm up", 0.07, MG(0.40, { musk: 0.40, bot: 0.50, als: 0.45, asp: 0.35, mfs: 0.15, drug: 0.25 }), { w: 0.35 });
f("h_morning_headache", "A dull headache on waking for two mornings", 0.08, MG(0.25, { musk: 0.25, als: 0.25, bot: 0.25, asp: 0.15, gli: 0.25 }), { w: 0.35 });
f("h_infect", "Bronchitis for four days", 0.20, MG(0.45, { musk: 0.45, lems: 0.25, mfs: 0.35, drug: 0.90, asp: 0.80, tia: 0.20, bst: 0.20, pcs: 0.20 }), { w: 0.5 });
f("h_abx", "Clearly worse within a day of starting azithromycin and levofloxacin", 0.04,
  MG(0.40, { musk: 0.40, lems: 0.30, bot: 0.05, drug: 0.85, asp: 0.30, als: 0.10, tia: 0.04, pcs: 0.04, bst: 0.06, mfs: 0.05 }),
  { w: 0.5 });
f("t_mg_drug", "Weaker straight after 2 g of intravenous magnesium", 0.02, MG(0.35, { musk: 0.35, lems: 0.35, bot: 0.30, drug: 0.70 }),
  { w: 0.5 });
f("h_otc_mg_quinine", "Magnesium oxide and tonic water every night", 0.10, { drug: 0.35 }, { w: 0.5 });
f("h_vasc", "Hypertension, high cholesterol, age 71", 0.65, { tia: 0.92, pcs: 0.92, bst: 0.92, n3: 0.85 });
f("h_fhx_autoimm", "A sister with autoimmune thyroid disease", 0.12, MG(0.22, { musk: 0.18, lems: 0.20, ted: 0.35, ino: 0.20 }), { w: 0.5 });
f("h_no_ici", "Never had immunotherapy, radiation or botulinum toxin", 0.97, { bot: 0.90 }, { w: 0.5 });
f("h_no_toxin", "No solvents, lead or pesticides at work, and lead was measured every year", 0.95, { bot: 0.70 }, { w: 0.4 });
f("h_fhx_none", "No droopy lids or muscle disease in the family", 0.95, { opmd: 0.12, mito: 0.55 });
f("h_photo_normal", "Lids level and open in a photograph from four years ago", 0.92, { opmd: 0.30, mito: 0.20, lev: 0.45 });
f("h_no_bot", "Nobody else who ate the home-canned beans is ill, and he has no wound", 0.95, { bot: 0.20 });
f("h_no_auton", "No dry mouth, constipation, erectile trouble or faintness", 0.88, { lems: 0.25, bot: 0.15, als: 0.85 });
f("h_no_myalgia", "No muscle pain and no dark urine", 0.92, { pm: 0.60, sta: 0.30 });
f("h_no_twitch", "No twitching, no thinning of muscle", 0.95, { als: 0.35 }, { w: 0.5 });

/* ================================================================ examination
   Sources whose title would give the diagnosis away before the last phase are left out of src on purpose; the same numbers are cited
   in the interpretation of the matching order, which is only read in the last phase (see work/mg/TODO.md). */
f("e_posture", "He holds his chin with his hand and his lids up with his forehead", 0.02,
  MG(0.35, { musk: 0.40, als: 0.15, bot: 0.20, pm: 0.08, opmd: 0.15 }), { w: 0.35 });
f("e_ptosis", "Lids low at rest, the left 3 mm and the right 1 mm", 0.03,
  MG(0.75, { musk: 0.60, lems: 0.55, bot: 0.60, mfs: 0.60, mito: 0.40, opmd: 0.35, lev: 0.40, n3: 0.55, gli: 0.15, tia: 0.05, pcs: 0.05, bst: 0.07, ted: 0.05, ino: 0.03 }));
f("e_fatigable", "Both lids sink within 60 seconds of looking up", 0.02,
  MG(0.85, { musk: 0.55, lems: 0.40, bot: 0.45, mfs: 0.20, n3: 0.10, mito: 0.05, lev: 0.05, opmd: 0.03, tia: 0.02, pcs: 0.02, bst: 0.03, ted: 0.03 }));
f("e_curtain", "Lifting the left lid lets the right one fall", 0.02, MG(0.50, { musk: 0.30, lems: 0.20, bot: 0.15, lev: 0.05, n3: 0.03, mito: 0.03, opmd: 0.03 }), { w: 0.5 });
f("e_cogan", "The lid overshoots and then sinks after looking down", 0.04, MG(0.75, { musk: 0.30, lems: 0.10, bot: 0.10, mfs: 0.10, lev: 0.04, n3: 0.06, mito: 0.03, opmd: 0.02 }), { w: 0.5 });
f("e_rest", "Two minutes of rest lift the tired lid by 2 mm", 0.04, MG(0.65, { musk: 0.50, lems: 0.30 }), { w: 0.5 });
f("e_ice", "Two minutes of ice lift the same lid by 4 mm", 0.03, MG(0.80, { musk: 0.60, lems: 0.30, bot: 0.30, lev: 0.03, n3: 0.03, mito: 0.03, opmd: 0.02, ted: 0.02 }), { w: 0.5 });
f("e_levator", "Rested, the lids travel a full 14 mm and the crease sits at 8 mm", 0.88, { lev: 0.10, opmd: 0.10, mito: 0.10, n3: 0.20 });
f("e_proptosis", "No bulging eyes, no lid retraction, no red conjunctiva", 0.93, { ted: 0.05 });
f("e_pupil", "Pupils normal and brisk, also after ten flashes", 0.95,
  MG(0.98, { musk: 0.98, lems: 0.90, bot: 0.15, mfs: 0.30, n3: 0.50, wer: 0.90, gli: 0.70, bst: 0.80, drug: 0.50 }));
f("e_ophth", "The left eye fails to turn in and the right eye fails to go up", 0.02,
  MG(0.80, { musk: 0.45, lems: 0.15, bot: 0.50, mfs: 0.90, mito: 0.90, opmd: 0.30, wer: 0.85, ted: 0.85, gli: 0.25, bst: 0.25, pcs: 0.10, tia: 0.05, n3: 0.02, ino: 0.05 }));
f("e_gaze_tires", "Double after 8 seconds of right gaze, single again after a rest", 0.03, MG(0.75, { musk: 0.45, lems: 0.25, bot: 0.15 }), { w: 0.5 });
f("e_sacc_fast_short", "Quick eye movements start fast and later fall short", 0.04, MG(0.55, { musk: 0.35, lems: 0.20, ino: 0.03, mito: 0.02 }), { w: 0.5 });
f("e_conv_fails", "Convergence fails and tires as well", 0.15, MG(0.60, { musk: 0.45, ino: 0.15, n3: 0.60, mito: 0.70, mfs: 0.60, bot: 0.60 }), { w: 0.5 });
f("e_no_nyst", "No nystagmus, and none in the outward-looking eye", 0.92, { ino: 0.10, bst: 0.55, pcs: 0.60, wer: 0.35, gli: 0.55, mfs: 0.70 });
f("e_infranuclear", "The eyes do not move further when his head is turned", 0.50,
  MG(0.85, { musk: 0.85, bot: 0.85, mfs: 0.85, mito: 0.95, opmd: 0.80, n3: 0.95, ted: 0.90, ino: 0.60, tia: 0.50 }), { w: 0.5 });
f("e_orbic", "Eye closure and lips weak on both sides", 0.03,
  MG(0.65, { musk: 0.75, bot: 0.60, mfs: 0.35, opmd: 0.30, mito: 0.35, als: 0.15, lems: 0.15, pm: 0.06, bst: 0.06 }), { w: 0.5 });
f("e_smile", "The smile looks like a snarl on both sides", 0.03, MG(0.50, { musk: 0.40, lems: 0.15, bot: 0.25, mfs: 0.15, als: 0.12 }));
f("e_jaw", "Jaw closing weak, and it tires", 0.02, MG(0.45, { musk: 0.60, lems: 0.08, bot: 0.25, als: 0.20 }));
f("e_palate", "The palate rises less with each repeated \u201cah\u201d", 0.02, MG(0.55, { musk: 0.60, bot: 0.30, als: 0.25, lems: 0.10 }), { w: 0.5 });
f("e_count", "The voice is nasal by a count of 45", 0.02, MG(0.70, { musk: 0.70, lems: 0.15, bot: 0.35, als: 0.10 }), { w: 0.5 });
f("e_swallow", "He coughs and his voice stays wet after 20 mL of water", 0.03, MG(0.50, { musk: 0.55, bot: 0.50, als: 0.50, asp: 0.45, bst: 0.30 }));
f("e_fasc", "No wasting and no twitching, the tongue included", 0.95, MG(0.97, { als: 0.12, musk: 0.60, opmd: 0.80, pm: 0.90, lems: 0.97, bot: 0.95 }));
f("e_neck", "Neck flexion 3/5 and a head lift of 8 seconds", 0.04, MG(0.60, { musk: 0.75, lems: 0.15, als: 0.35, pm: 0.60, sta: 0.12, bot: 0.40, mfs: 0.10 }));
f("e_deltoid", "Shoulders 5/5, then 4−/5 after 30 arm lifts", 0.03, MG(0.70, { musk: 0.45, lems: 0.50, bot: 0.30, als: 0.08, pm: 0.10 }));
f("e_recovers", "The shoulders are back to 5−/5 after two minutes of rest", 0.03, MG(0.70, { musk: 0.45, lems: 0.30, bot: 0.10, fun: 0.20 }), { w: 0.5 });
f("e_arms_timed", "The arms sink after about a minute and the grip falls with repetition", 0.10,
  MG(0.65, { musk: 0.50, lems: 0.45, bot: 0.50, als: 0.50, pm: 0.70, sta: 0.40, fun: 0.40 }), { w: 0.5 });
f("e_hip", "Hip flexors 5/5 and ten rises from a chair", 0.85, MG(0.85, { lems: 0.10, pm: 0.15, sta: 0.30, musk: 0.70, als: 0.60 }));
f("e_no_drift", "No pronator drift", 0.92, { tia: 0.85, bst: 0.60, pcs: 0.80 }, { w: 0.5 });
f("e_no_myotonia", "No slow release of the grip and no dimple after a tap", 0.97, { opmd: 0.55, mito: 0.80, pm: 0.80 }, { w: 0.4 });
f("e_reflex", "Reflexes normal", 0.85, MG(0.95, { musk: 0.95, lems: 0.08, bot: 0.20, mfs: 0.04, als: 0.35, pm: 0.90, sta: 0.90, tia: 0.85, bst: 0.60 }));
f("e_no_facil", "The knee jerk is unchanged after ten seconds of effort", 0.96, { lems: 0.15, bot: 0.85 });
f("e_sens", "Sensation normal in the face, the hands and the feet", 0.90, MG(0.98, { mfs: 0.60, als: 0.98 }));
f("e_umn", "No spasticity, no brisk reflexes, no Babinski or Hoffmann sign, no sudden crying", 0.90,
  MG(0.97, { als: 0.30, bst: 0.50, gli: 0.50, pcs: 0.80, tia: 0.90 }));
f("e_atax", "Finger-to-nose, gait and balance normal", 0.95, MG(0.98, { mfs: 0.05, bst: 0.50, pcs: 0.50, wer: 0.30, gli: 0.40 }));
f("e_alert", "Awake and attentive, with intact memory", 0.95, { wer: 0.15, asp: 0.35, gli: 0.70 });
f("e_lang_ok", "Language intact; only the sound of the speech is wrong", 0.95, { tia: 0.75 }, { w: 0.5 });
f("e_no_rash", "No rash on the lids or the knuckles, and no wound", 0.97, { pm: 0.60, bot: 0.80 });
f("e_no_dysauton", "No fall in blood pressure on standing", 0.88, { bot: 0.45, lems: 0.50, mfs: 0.70 }, { w: 0.5 });
f("e_no_consolidation", "Rhonchi that move with coughing, and no signs of pneumonia", 0.85, { asp: 0.25 });
f("e_neck_breathing", "The neck muscles help with every breath at rest", 0.06, MG(0.35, { musk: 0.35, bot: 0.45, als: 0.35, asp: 0.40, mfs: 0.15 }), { w: 0.35 });
f("e_sbc", "A one-breath count of 14, where 25 or more is normal", 0.02,
  MG(0.55, { musk: 0.55, bot: 0.45, als: 0.45, lems: 0.12, mfs: 0.15, asp: 0.20, pm: 0.10 }), { w: 0.5 });
f("e_paradox", "The belly moves inward when he lies flat", 0.03, MG(0.25, { musk: 0.25, bot: 0.35, als: 0.35, pm: 0.08, mfs: 0.10 }), { w: 0.35 });
f("e_weak_cough", "A weak cough and a weak sniff", 0.05, MG(0.40, { musk: 0.40, bot: 0.50, als: 0.45, mfs: 0.15, asp: 0.10, pm: 0.10 }), { w: 0.35 });
f("e_secret", "Saliva pools in the throat and has to be suctioned every ten minutes", 0.03,
  MG(0.30, { musk: 0.35, bot: 0.35, als: 0.30, asp: 0.35 }), { w: 0.5 });

/* ================================================================ results */
f("t_wbc", "White cell count 9.8 ×10³/µL with a normal differential", 0.80, { asp: 0.30, drug: 0.70 });
f("t_pct", "Procalcitonin 0.08 ng/mL", 0.85, { asp: 0.15 });
f("t_virus", "A common cold virus on the respiratory panel", 0.20, { drug: 0.60, asp: 0.35, mg: 0.25, tmg: 0.25, musk: 0.25 });
f("t_ck", "Creatine kinase normal at 98 U/L", 0.95, MG(0.97, { pm: 0.05, sta: 0.45, als: 0.65, opmd: 0.85, mito: 0.80 }));
f("t_tsh", "TSH normal at 1.9 mIU/L", 0.95, { ted: 0.45 });
f("t_myositis", "Myositis antibody panel negative", 0.95, { pm: 0.20 }, { w: 0.5 });
f("t_hmgcr", "HMG-CoA reductase antibody negative", 0.96, { sta: 0.25 }, { w: 0.5 });
f("t_abg_early", "A normal blood gas at 17:20 with a rate of 22", 0.90, MG(0.60, { musk: 0.60, bot: 0.60, als: 0.65, asp: 0.45, mfs: 0.70 }), { w: 0.5 });
f("t_fvc", "Vital capacity 1.90 L, which is 22.6 mL/kg and 42% of predicted", 0.02,
  MG(0.45, { musk: 0.45, bot: 0.35, als: 0.30, asp: 0.20, lems: 0.10, mfs: 0.10 }), { src: "[@Lawn2001]" });
f("t_nif", "Inspiratory force −38 cmH₂O at 17:00, −24 cmH₂O by 01:20", 0.01,
  MG(0.50, { musk: 0.50, bot: 0.40, als: 0.25, asp: 0.05, mfs: 0.20 }), { w: 0.5, src: "[@Lawn2001]" });
f("t_fvc_fall", "The vital capacity falls from 1.90 to 1.20 L in eight and a half hours, a drop of 37%", 0.01,
  MG(0.55, { musk: 0.55, bot: 0.40, als: 0.08, asp: 0.08, mfs: 0.20 }), { src: "[@Lawn2001]" });
f("t_cxr", "Chest film: small left basal atelectasis, no consolidation", 0.12,
  MG(0.40, { musk: 0.40, bot: 0.35, als: 0.30, asp: 0.70, lems: 0.15, tia: 0.08, pcs: 0.08, bst: 0.08 }));
f("t_ct_head", "CT of the head: no bleeding and no infarct", 0.96, { bst: 0.70, gli: 0.40 });
f("t_mri", "MRI of the brain: no diffusion lesion, the third negative study", 0.96,
  { tia: 0.62, pcs: 0.70, bst: 0.15, ino: 0.25, gli: 0.05, wer: 0.45, mito: 0.85, n3: 0.90, asp: 0.90 }, { src: "[@Brazzelli2014 @Oppenheim2000]" });
f("t_cta", "CT angiogram and duplex: no stenosis of the vertebral or basilar arteries", 0.90, { pcs: 0.08, tia: 0.60, bst: 0.50 });
f("t_echo", "Echocardiogram normal with a negative bubble study", 0.90, { tia: 0.70, bst: 0.70, pcs: 0.85 });
f("t_ltm", "Fourteen days of heart monitoring in sinus rhythm", 0.92, { tia: 0.55, bst: 0.60, pcs: 0.80 }, { w: 0.5 });
f("t_orbit", "MRI of the orbits: extraocular muscles of normal thickness", 0.95, { ted: 0.05 });
f("t_csf", "Spinal fluid acellular with a normal protein", 0.94, { mfs: 0.45, ino: 0.35, gli: 0.60 });
f("t_gq1b", "Anti-GQ1b antibody negative", 0.97, { mfs: 0.15 }, { src: "[@Noioso2023]" });
f("t_vgcc_neg", "Calcium channel antibody negative", 0.97, { lems: 0.15 });
f("t_ncs", "Nerve conduction normal, with normal resting amplitudes", 0.90, MG(0.95, { musk: 0.95, lems: 0.50, bot: 0.30, mfs: 0.30, als: 0.50, pm: 0.80 }));
f("t_emg", "Needle examination: no denervation, unstable motor units in weak proximal muscles", 0.10,
  MG(0.80, { musk: 0.80, lems: 0.70, bot: 0.60, als: 0.05, pm: 0.15, sta: 0.15, opmd: 0.20, mito: 0.20 }), { src: "[@Denys1979]" });
f("t_rns_prox", "Repetitive stimulation of the trapezius: a decrement of 24% at the fourth response", 0.02,
  { mg: 0.60, tmg: 0.65, musk: 0.45, lems: 0.65, bot: 0.55, mfs: 0.08, als: 0.30, mito: 0.03, opmd: 0.03, pm: 0.05, sta: 0.02, tia: 0.01 },
  { src: "[@Lamb2020 @Costa2004 @Zinman2006]" });
f("t_rns_fac", "The decrement repairs after 10 seconds of effort and is worse at 3 minutes", 0.02,
  MG(0.55, { musk: 0.35, lems: 0.20, bot: 0.20 }), { w: 0.5 });
f("t_cmap", "Resting response amplitudes normal, with no increment after exercise", 0.95,
  MG(0.95, { lems: 0.08, bot: 0.20, mfs: 0.50, als: 0.60, pm: 0.80 }), { src: "[@Kongsaengdao2009]" });
f("t_sfemg", "Single-fiber recording: jitter 68 µs with blocking in 4 of 18 pairs", 0.05,
  MG(0.95, { musk: 0.75, lems: 0.95, bot: 0.95, als: 0.70, mfs: 0.30, mito: 0.08, opmd: 0.06, pm: 0.20, sta: 0.05, ted: 0.03 }), { src: "[@Juel2019 @Giannoccaro2020]" });
f("t_achr", "Acetylcholine receptor binding antibody 14.2 nmol/L", 0.02,
  { mg: 0.88, tmg: 0.97, musk: 0.02, lems: 0.04, bot: 0.01, als: 0.02 }, { src: "[@Vincent1985 @Murai2011]" });
f("t_mod", "Receptor modulating antibody 78%", 0.02, { mg: 0.75, tmg: 0.90 }, { w: 0.5 });
f("t_stri", "Striated muscle antibody positive at 1:1,920", 0.03, { tmg: 0.85, mg: 0.30, musk: 0.02 }, { src: "[@Skeie2006 @Moura2024]" });
f("t_ct", "CT of the chest: a lobulated 3.1 cm mass in front of the heart", 0.01,
  { tmg: 0.97, mg: 0.01, musk: 0.02, lems: 0.02 }, { src: "[@AlvarezVelasco2021]" });
f("t_path", "Pathology after the operation: thymoma, WHO type B1", 0.01, { tmg: 0.99 }, { src: "[@Safieddine2014]" });
f("t_ivig", "He improves over the five days of immune globulin", 0.02,
  MG(0.70, { musk: 0.60, lems: 0.55, bot: 0.15, mfs: 0.55, asp: 0.02, tia: 0.01, als: 0.02 }), { w: 0.5 });
f("t_pyr", "A drug that boosts transmission lifts the lid and clears the voice within an hour", 0.02,
  MG(0.75, { musk: 0.30, lems: 0.30, bot: 0.12, mito: 0.02, opmd: 0.02, lev: 0.03, n3: 0.02, als: 0.05, tia: 0.01 }));

/* MORE */

CASEPACK({ id: "mg", bayes: {
  alpha: 0.40,
  truth: "tmg",
  framing: "tia",
  /* until the room has placed the lesion itself (p-places, the four columns), the panel shows groups of disease and no names */
  mask: "p-places",
  context: "A 71-year-old man on a medical ward, paged as a third transient ischemic attack in seven weeks with slurred speech and double vision, three normal diffusion studies, and two antibiotics started two days ago.",
  cats: [
    { id: "vasc", name: "Vascular", short: "Vascular" },
    { id: "nmj", name: "Junction between nerve and muscle", short: "Junction" },
    { id: "musc", name: "Motor neuron and muscle", short: "Nerve cell and muscle" },
    { id: "brain", name: "Immune nerve disease and brainstem lesions", short: "Brainstem and nerve" },
    { id: "orbit", name: "Cranial nerve and orbit", short: "Nerve and orbit" },
    { id: "other", name: "Metabolic, drug and infection", short: "Drug and infection" },
    { id: "fun", name: "Functional", short: "Functional" }
  ],
  hyps: [
    { id: "tia", name: "Recurrent transient ischemic attacks", short: "TIA", cat: "vasc", prior: 0.280 },
    { id: "mg", name: "Generalized disorder of the junction with receptor antibodies, no tumor", short: "Junction disorder", cat: "nmj", prior: 0.200 },
    { id: "pcs", name: "Narrowing of the posterior circulation arteries", short: "Posterior stenosis", cat: "vasc", prior: 0.080 },
    { id: "bst", name: "Small brainstem stroke", short: "Brainstem stroke", cat: "vasc", prior: 0.080 },
    { id: "tmg", name: "Generalized disorder of the junction with a tumor of the gland behind the breastbone", short: "Junction disorder with a tumor", cat: "nmj", prior: 0.060 },
    { id: "asp", name: "Aspiration pneumonia with delirium", short: "Aspiration", cat: "other", prior: 0.030 },
    { id: "drug", name: "Drug effect alone (quinolone, macrolide, magnesium)", short: "Drug effect", cat: "other", prior: 0.030 },
    { id: "als", name: "Motor neuron disease beginning in the throat", short: "Motor neuron disease", cat: "musc", prior: 0.030 },
    { id: "lev", name: "Age-related stretching of the eyelid tendon", short: "Lid tendon", cat: "orbit", prior: 0.030 },
    { id: "lems", name: "Presynaptic disorder of the junction (Lambert-Eaton)", short: "Presynaptic disorder", cat: "nmj", prior: 0.020 },
    { id: "n3", name: "Third nerve palsy from small-vessel disease", short: "Third nerve palsy", cat: "orbit", prior: 0.020 },
    { id: "sta", name: "Statin myopathy", short: "Statin myopathy", cat: "musc", prior: 0.020 },
    { id: "fun", name: "Functional weakness", short: "Functional", cat: "fun", prior: 0.020 },
    { id: "musk", name: "Disorder of the junction with muscle-kinase antibodies", short: "Muscle-kinase form", cat: "nmj", prior: 0.010 },
    { id: "bot", name: "Botulism", short: "Botulism", cat: "nmj", prior: 0.010 },
    { id: "mfs", name: "Miller Fisher syndrome", short: "Miller Fisher", cat: "brain", prior: 0.010 },
    { id: "opmd", name: "Oculopharyngeal muscular dystrophy", short: "Oculopharyngeal dystrophy", cat: "musc", prior: 0.010 },
    { id: "mito", name: "Mitochondrial external ophthalmoplegia", short: "Mitochondrial", cat: "musc", prior: 0.010 },
    { id: "ted", name: "Thyroid eye disease", short: "Thyroid eye disease", cat: "orbit", prior: 0.010 },
    { id: "ino", name: "Internuclear ophthalmoplegia from demyelination", short: "Internuclear palsy", cat: "brain", prior: 0.010 },
    { id: "gli", name: "Brainstem tumor", short: "Brainstem tumor", cat: "brain", prior: 0.010 },
    { id: "wer", name: "Wernicke encephalopathy", short: "Wernicke", cat: "other", prior: 0.010 },
    { id: "pm", name: "Inflammatory myopathy", short: "Myositis", cat: "musc", prior: 0.010 }
  ],
  feats: F
} });
})();
