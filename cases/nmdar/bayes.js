/* The reasoning engine of case nmdar. Fictional patient.
   Priors and likelihoods start from dossiers/nmdar.md, sections 3 and 4. What was changed, and why:
   1. Nothing on this page names the antibody or the tumor before the laboratory does (fact sheet, section 1). The true diagnosis is therefore called
      "the usual type in young adults", and on the path the panel shows no names before the step p-count (mask), and sources whose titles contain the name are given as journal, year, volume and page instead of a link,
      as long as the finding can be met before phase 5.
   2. The NMS hypothesis means "a primary psychosis treated with haloperidol, now with NMS". The dossier left its psychosis, sleep loss, delusions,
      voices and agitation at the default for a person without mental illness. Those rows are completed; otherwise the engine would be unfair to the team.
   3. Rows of the dossier that describe the opposite of what was found in her are turned around (thyroid antibodies negative, one fever instead of
      several, protein barely raised). The seizure's first movement is scored among people who had a seizure, so that the seizure is not counted twice.
   4. Two diagnoses from the neurology note are added: venous thrombosis (pill, headache, seizure) and HIV or syphilis. Their 1.2% comes from primary
      psychosis, viral encephalitis, meningitis and lupus.
   5. The weight w (default 1) is there because most of her findings hang together. Fever, stiffness, swings of the pulse and catatonia are not four
      independent witnesses. Findings that the page already told count about 0.15, a repeat of something known 0.1 to 0.4, and the findings on which the
      case turns 0.8 to 1: the mouth on the video, the mouth at the bedside, the cells in the spinal fluid. The antibody in the spinal fluid
      is a measurement of the disease itself; it counts 2.5, which undoes most of the caution factor alpha. A negative finding with one or two
      diagnoses in its list needs no weight, because it hardly moves the others.
   6. Tuned with tools/lint.mjs nmdar --bayes against the orders of this case. Revision 2: the prior of the true diagnosis is 10% and that of the requesting team's 34%, because
      nobody has asked or examined anything yet when the panel is first seen. alpha 0.22: with history and examination alone the true diagnosis reaches 67%, which keeps it first without closing
      the case; the spinal fluid adds 10 points, the EEG 6, the pelvic scans 3, and the antibody lifts it from 86% to 98%. A learner who follows the requesting team's own path (psychosis, fever,
      stiffness, CK, CT, seizure) stays at NMS 41% against this diagnosis 11%, and one who gives haloperidol again at 51% against 12%.
   Numbers with src are published; all others are teaching estimates. Published numbers were not changed in tuning, only alpha, weights and estimates. */
(function(){
"use strict";
const F = {};
/* t = what was found, d = P(finding) for every diagnosis not listed, lk = P(finding | diagnosis), o = w and src */
const f = (id, t, d, lk, o) => { F[id] = Object.assign({ t: t, d: d, lk: lk }, o); };
/* sources with the name of the disease in the title, written without the title */
const S = {
  d08: "Lancet Neurol 2008;7:1091 (100 patients)", t13: "Lancet Neurol 2013;12:157 (577 patients)", e23: "Psychol Med 2023;53:4266 (100 patients)",
  l16: "Neurol Neuroimmunol Neuroinflamm 2016;3:e280 (111 adults)", s12: "Neurology 2012;79:1094 (23 adults)", g22: "Neurology 2022;98:e1489 (118 patients, 45 with a psychiatric first episode)"
};

/* ================= history ================= */
f("h_prodrome", "Headache, aches and 38.1 °C for five days before her behavior changed", 0.10, { nmdar: 0.86, hsv: 0.70, viral: 0.80, mening: 0.70, otherAE: 0.50, hashi: 0.25, lupus: 0.30, primpsy: 0.15, nms: 0.15, malcat: 0.12, cvt: 0.30, hivsyph: 0.20, demyel: 0.30 }, { w: 0.35, src: S.d08 });
f("h_tempo_days", "Healthy and capable until about nine days ago, then a change over days", 0.45, { nmdar: 0.85, hsv: 0.85, viral: 0.85, mening: 0.80, toxic: 0.80, cvt: 0.60, nms: 0.50, malcat: 0.45, primpsy: 0.25, hivsyph: 0.15, wilson: 0.10, cjd: 0.05, otherAE: 0.75 }, { w: 0.3 });
f("h_psychosis", "Psychosis that came on within days", 0.25, { nmdar: 0.90, primpsy: 0.99, nms: 0.95, malcat: 0.70, toxic: 0.80, hashi: 0.50, porph: 0.50, hsv: 0.35, hivsyph: 0.35, otherAE: 0.50, lupus: 0.30, tle: 0.30, thyro: 0.30, wilson: 0.30, cvt: 0.06, viral: 0.30 }, { w: 0.15, src: S.d08 });
f("h_insomnia", "Three nights without sleep, and not tired", 0.20, { nmdar: 0.60, primpsy: 0.70, nms: 0.65, malcat: 0.60, toxic: 0.70, thyro: 0.60, withdr: 0.60, otherAE: 0.35, viral: 0.25 }, { w: 0.3 });
f("h_halluc", "Hears singing, looks at a corner and whispers", 0.30, { nmdar: 0.40, primpsy: 0.75, nms: 0.70, malcat: 0.50, toxic: 0.70, wilson: 0.20, cvt: 0.08, funct: 0.20, otherAE: 0.35, viral: 0.35 }, { w: 0.3, src: S.l16 });
f("h_delusion", "Believes that she is being poisoned", 0.20, { nmdar: 0.45, primpsy: 0.70, nms: 0.65, malcat: 0.40, toxic: 0.60, cvt: 0.05, otherAE: 0.30, viral: 0.22 }, { w: 0.3 });
f("h_agitation", "Agitation that needed an injection", 0.20, { nmdar: 0.65, primpsy: 0.60, nms: 0.80, malcat: 0.50, toxic: 0.70, antichol: 0.80, withdr: 0.80, hsv: 0.35, otherAE: 0.40, viral: 0.30 }, { w: 0.15 });
f("h_nopsyhx", "No mental illness before, in her or the family", 0.85, { nmdar: 0.90, primpsy: 0.40, nms: 0.42, malcat: 0.45, toxic: 0.55, withdr: 0.45, funct: 0.45, otherAE: 0.88 }, { w: 0.4 });
f("h_memory", "Asked her mother one question four times, got lost walking home", 0.15, { nmdar: 0.60, hsv: 0.80, otherAE: 0.80, wernicke: 0.90, cjd: 0.90, hashi: 0.60, viral: 0.50, toxic: 0.40, hivsyph: 0.50, primpsy: 0.10, nms: 0.10, malcat: 0.12 }, { w: 0.25 });
f("h_speech_loss", "Before admission she stopped in mid-sentence and echoed what was said", 0.10, { nmdar: 0.70, hsv: 0.45, malcat: 0.40, otherAE: 0.45, toxic: 0.15, primpsy: 0.12, nms: 0.12, cjd: 0.30, viral: 0.30 }, { w: 0.3 });
f("h_mouth_before_drug", "Chewing with an empty mouth on a video made before the first antipsychotic", 0.03, { nmdar: 0.30, wilson: 0.15, tle: 0.12, toxic: 0.12, otherAE: 0.10, malcat: 0.05, primpsy: 0.03, nms: 0.01, antichol: 0.02 }, { w: 0.8 });
f("h_early_spell", "Half a minute of staring with jerks of the left hand, two days before admission", 0.03, { nmdar: 0.25, tle: 0.70, hsv: 0.35, otherAE: 0.35, vasc: 0.25, cvt: 0.25, viral: 0.10, primpsy: 0.02, nms: 0.01, malcat: 0.01 }, { w: 0.3 });
f("h_fluctuates", "Minutes of clarity, and worse every day", 0.35, { nmdar: 0.70, hashi: 0.60, hsv: 0.50, viral: 0.50, tle: 0.50, toxic: 0.50, malcat: 0.40, nms: 0.30, primpsy: 0.20, otherAE: 0.55 }, { w: 0.25 });
f("h_intolerance", "Stiff, 38.4 °C and CK 1,240 within three days of haloperidol", 0.04, { nmdar: 0.47, nms: 0.98, malcat: 0.65, primpsy: 0.06, sero: 0.10, hsv: 0.10, viral: 0.08, toxic: 0.10, lupus: 0.08, otherAE: 0.20 }, { w: 0.15, src: S.l16 });
f("h_fever", "38.4 °C once, never again above 38.0", 0.08, { nmdar: 0.35, nms: 0.55, malcat: 0.55, hsv: 0.45, viral: 0.50, mening: 0.35, sero: 0.40, thyro: 0.40, lupus: 0.35, withdr: 0.30, antichol: 0.20, toxic: 0.20, otherAE: 0.25 }, { w: 0.3, src: S.d08 });
f("h_worsen_off", "New signs for two days after the last dose of haloperidol", 0.35, { nmdar: 0.85, hsv: 0.90, viral: 0.80, mening: 0.80, otherAE: 0.80, cjd: 0.90, hashi: 0.60, malcat: 0.60, primpsy: 0.30, nms: 0.22, toxic: 0.20, sero: 0.10, antichol: 0.05 }, { w: 0.45 });
f("h_no_benztropine", "Benztropine twice, stiffness unchanged", 0.80, { primpsy: 0.30 }, { w: 0.3 });
f("h_breath_pauses", "The night nurse counted a pause of 12 seconds without effort", 0.04, { nmdar: 0.45, porph: 0.15, hsv: 0.12, tle: 0.08, toxic: 0.08, nms: 0.05, primpsy: 0.01, otherAE: 0.20, viral: 0.08 }, { w: 0.3 });
f("h_incontinence", "Wet the bed on Day −1, before the seizure", 0.20, { nmdar: 0.50, nms: 0.50, hsv: 0.45, tle: 0.40, malcat: 0.40, toxic: 0.30, primpsy: 0.05, otherAE: 0.40 }, { w: 0.2 });
f("h_poor_intake", "Almost no food for ten days, 3.5 kg lost", 0.40, { nmdar: 0.55, wernicke: 0.95, malcat: 0.70, nms: 0.55, primpsy: 0.50 }, { w: 0.3 });
f("h_seizure", "A first convulsion this morning, with a bite on the side of the tongue", 0.05, { nmdar: 0.76, tle: 0.99, hsv: 0.50, otherAE: 0.60, vasc: 0.40, cvt: 0.40, hashi: 0.30, withdr: 0.30, porph: 0.20, viral: 0.30, mening: 0.15, toxic: 0.15, lupus: 0.15, demyel: 0.15, sero: 0.10, wilson: 0.10, cjd: 0.10, hivsyph: 0.10, nms: 0.04, malcat: 0.03, primpsy: 0.03, funct: 0.01 }, { w: 0.15, src: S.d08 });
f("h_focal_sz", "The seizure began in the left arm, with the head turning left", 0.30, { nmdar: 0.22, tle: 0.85, hsv: 0.85, vasc: 0.80, otherAE: 0.75, cvt: 0.70, viral: 0.50, demyel: 0.60, lupus: 0.40, hashi: 0.40, mening: 0.40, nms: 0.08, malcat: 0.08, primpsy: 0.08, toxic: 0.08, sero: 0.08, withdr: 0.05 }, { w: 0.4, src: S.d08 });
f("h_no_porphyria", "No belly pain, no constipation, no dark urine", 0.93, { porph: 0.10 });
f("h_no_lupus_sx", "No rash, mouth ulcers, swollen joints or hair loss", 0.92, { lupus: 0.15, thyro: 0.50 });
f("h_nodrug", "Roommates, asked in private: no drugs", 0.85, { toxic: 0.15, withdr: 0.20 });
f("h_no_serotonergic", "No serotonergic drug except a cold syrup eleven days ago", 0.90, { sero: 0.03 });
f("h_ocp", "A combined estrogen pill for two years, missing from the list", 0.30, { cvt: 0.65 }, { w: 0.5 });
f("h_no_withdrawal", "Nothing to withdraw from", 0.90, { withdr: 0.05 });
f("h_no_exposure", "No travel, ticks, animals or needlestick; housemates well, electric heat", 0.85, { viral: 0.65, mening: 0.75, toxic: 0.75, hivsyph: 0.60 });
f("h_no_epilepsy", "No earlier seizure or head injury", 0.93, { tle: 0.45 });
f("h_famauto", "An aunt with lupus", 0.12, { lupus: 0.35, hashi: 0.35, nmdar: 0.15 }, { w: 0.3 });
f("h_ovarian_cyst", "A 2.8 cm cyst in the left ovary 28 months ago, never followed", 0.07, { nmdar: 0.20 }, { w: 0.4 });

/* ================= examination ================= */
f("x_staring", "Stares, blinks six times a minute", 0.05, { nmdar: 0.50, malcat: 0.60, nms: 0.35, tle: 0.30, cjd: 0.30, otherAE: 0.30, viral: 0.12 }, { w: 0.2 });
f("x_dysaut", "Pulse and blood pressure swing up and down", 0.06, { nmdar: 0.69, nms: 0.95, malcat: 0.85, sero: 0.85, thyro: 0.85, porph: 0.80, withdr: 0.60, antichol: 0.50, toxic: 0.50, hsv: 0.25, viral: 0.25, mening: 0.20, wernicke: 0.20, otherAE: 0.40 }, { w: 0.35, src: S.d08 });
f("x_brady", "The pulse falls from 126 to 58 in 25 minutes, before any drug", 0.02, { nmdar: 0.21, nms: 0.10, malcat: 0.10, porph: 0.05, hsv: 0.04, otherAE: 0.10 }, { w: 0.3, src: S.d08 });
f("x_apnea_watch", "Two pauses in breathing without effort within two minutes", 0.04, { nmdar: 0.50, porph: 0.15, hsv: 0.12, tle: 0.08, nms: 0.06, primpsy: 0.01, otherAE: 0.20, viral: 0.08 }, { w: 0.2 });
f("x_norash", "No rash", 0.95, { lupus: 0.55, mening: 0.80 });
f("x_nodrysk", "Moist skin, normal bowel sounds, bladder nearly empty", 0.90, { antichol: 0.02 });
f("x_neck", "The neck is supple", 0.85, { mening: 0.30, viral: 0.70 });
f("x_unresp", "GCS 12; late and inconsistent responses with open eyes", 0.10, { nmdar: 0.70, malcat: 0.90, nms: 0.60, hsv: 0.60, cjd: 0.50, viral: 0.50, tle: 0.30, otherAE: 0.50 }, { w: 0.2 });
f("x_attention", "Cannot start the months backward or follow two steps: delirium", 0.30, { nmdar: 0.85, antichol: 0.98, toxic: 0.90, hsv: 0.90, hashi: 0.80, wernicke: 0.80, mening: 0.80, sero: 0.80, nms: 0.80, cjd: 0.80, viral: 0.80, malcat: 0.70, otherAE: 0.80, lupus: 0.60, porph: 0.60, primpsy: 0.15, funct: 0.10 }, { w: 0.6 });
f("x_mutism", "No words of her own", 0.10, { nmdar: 0.80, malcat: 0.85, nms: 0.55, hsv: 0.40, primpsy: 0.15, otherAE: 0.45, viral: 0.25 }, { w: 0.2 });
f("x_echo", "Gives back the last word, copies a movement", 0.02, { nmdar: 0.30, malcat: 0.45, nms: 0.10, primpsy: 0.08, otherAE: 0.12 }, { w: 0.25 });
f("x_catatonia", "Nine of the fourteen screening signs of catatonia, score 19", 0.03, { nmdar: 0.69, malcat: 0.99, nms: 0.70, otherAE: 0.35, lupus: 0.15, primpsy: 0.10, hsv: 0.10, viral: 0.12, toxic: 0.10, wernicke: 0.10, hashi: 0.10, sero: 0.05 }, { w: 0.4, src: S.e23 });
f("x_waxy", "A raised arm stays up for four minutes", 0.02, { nmdar: 0.35, malcat: 0.70, nms: 0.15, primpsy: 0.06, otherAE: 0.12 }, { w: 0.2 });
f("x_loraz", "Lorazepam brings back speech for ten minutes; confusion and chewing stay", 0.10, { nmdar: 0.60, malcat: 0.70, nms: 0.35, primpsy: 0.10, hsv: 0.05, otherAE: 0.40, viral: 0.12 }, { w: 0.3 });
f("x_orofacial", "Chewing, smacking and grimacing, 40 a minute, unchanged by distraction", 0.03, { nmdar: 0.55, tle: 0.15, toxic: 0.15, wilson: 0.15, otherAE: 0.20, malcat: 0.08, primpsy: 0.05, nms: 0.05, hsv: 0.05, viral: 0.05 }, { src: S.d08 });
f("x_not_ictal", "The chewing goes on for hours, on both sides, while she echoes words", 0.90, { tle: 0.20 });
f("x_no_dystonia", "No jaw spasm, twisted neck or forced gaze", 0.93, { primpsy: 0.85 }, { w: 0.5 });
f("x_pupils", "Pupils 4 mm, quick", 0.85, { antichol: 0.05, toxic: 0.40, withdr: 0.50, sero: 0.55 });
f("x_no_papilledema", "Optic discs sharp", 0.95, { cvt: 0.55, vasc: 0.85, mening: 0.85, demyel: 0.85 });
f("x_no_nystagmus", "Eye movements full, no nystagmus", 0.97, { wernicke: 0.15, toxic: 0.80, sero: 0.85 });
f("x_no_clonus", "No clonus at the ankles or the eyes", 0.97, { sero: 0.16, nms: 0.92 }, { src: "[@Dunkley2003]" });
f("x_nokf", "No brown ring at the cornea by penlight", 0.99, { wilson: 0.10 }, { w: 0.5 });
f("x_choreo", "Slow writhing of the fingers of both hands", 0.02, { nmdar: 0.47, wilson: 0.20, toxic: 0.08, lupus: 0.08, otherAE: 0.18, primpsy: 0.03, sero: 0.05, hivsyph: 0.04 }, { w: 0.3, src: S.d08 });
f("x_vartone", "Tone is mild and changes from pass to pass", 0.04, { nmdar: 0.45, malcat: 0.55, nms: 0.15, primpsy: 0.05, otherAE: 0.20 }, { w: 0.3 });
f("x_no_leadpipe", "No lead-pipe rigidity", 0.97, { nms: 0.12, malcat: 0.50, sero: 0.70, wilson: 0.70, nmdar: 0.80 }, { w: 0.4 });
f("x_no_tremor", "No tremor, jerks or flapping", 0.93, { sero: 0.30, cjd: 0.40, withdr: 0.40, thyro: 0.40, toxic: 0.70, nmdar: 0.88 });
f("x_hyperreflex", "Reflexes brisk and equal", 0.10, { nmdar: 0.35, sero: 0.90, thyro: 0.60, withdr: 0.50, toxic: 0.40, antichol: 0.20, nms: 0.15, otherAE: 0.25, viral: 0.20 }, { w: 0.2 });
f("x_sweat", "Drools, without sweating", 0.08, { nmdar: 0.18, nms: 0.35, malcat: 0.30, wilson: 0.25, sero: 0.12, thyro: 0.03, antichol: 0.01, otherAE: 0.12 }, { w: 0.3, src: S.d08 });
f("x_nofocal", "No weakness, field loss or sensory level", 0.85, { nmdar: 0.90, hsv: 0.55, vasc: 0.50, cvt: 0.50, cjd: 0.60, demyel: 0.40, tle: 0.60, otherAE: 0.80 }, { w: 0.5 });

/* ================= blood and urine ================= */
f("t_wbc", "White cells 11.2, 78% neutrophils", 0.35, { mening: 0.85, nms: 0.60, malcat: 0.50, thyro: 0.30 }, { w: 0.4 });
f("t_crp", "CRP 9.4 mg/L, hardly raised", 0.30, { nmdar: 0.35, viral: 0.50, hsv: 0.45, nms: 0.35, lupus: 0.40, vasc: 0.40, malcat: 0.30, primpsy: 0.20, mening: 0.10, otherAE: 0.35 }, { w: 0.6 });
f("t_pct", "Procalcitonin normal", 0.93, { mening: 0.25, viral: 0.88, hsv: 0.88, nms: 0.80 }, { w: 0.4 });
f("t_lactate", "Lactate 2.9 forty minutes after the convulsion", 0.60, { funct: 0.10 });
f("t_ck", "CK 1,240 U/L, six times the upper limit", 0.08, { nmdar: 0.30, nms: 0.90, malcat: 0.60, sero: 0.50, toxic: 0.45, tle: 0.35, thyro: 0.15, antichol: 0.10 }, { w: 0.5 });
f("t_ck_falls", "CK halves in two days while she gets worse", 0.55, { nmdar: 0.75, hsv: 0.75, viral: 0.70, otherAE: 0.70, malcat: 0.40, nms: 0.18, sero: 0.20 }, { w: 0.5 });
f("t_iron", "Serum iron 28 µg/dL, low", 0.20, { malcat: 0.90, nms: 0.85, nmdar: 0.45, hsv: 0.45, viral: 0.40, mening: 0.60, lupus: 0.40, otherAE: 0.35 }, { w: 0.5, src: "[@Lee1998]" });
f("t_tsh", "TSH and free T4 normal", 0.97, { thyro: 0.02, hashi: 0.60 });
f("t_tpo", "Thyroid antibodies negative", 0.95, { hashi: 0.05, lupus: 0.80 }, { src: "[@Hollowell2002]" });
f("t_tox", "Drug screen negative twice", 0.90, { toxic: 0.35, sero: 0.85 });
f("t_tox_ms", "Mass spectrometry finds only prescribed drugs", 0.95, { toxic: 0.12, withdr: 0.80 });
f("t_metab", "Sodium, sugar, calcium, liver and ammonia do not explain it", 0.96, { porph: 0.75, otherAE: 0.88, sero: 0.90, wernicke: 0.85, nms: 0.80 }, { w: 0.5 });
f("t_cp", "Copper and ceruloplasmin not low", 0.97, { wilson: 0.12 });
f("t_slit", "No ring at the slit lamp", 0.99, { wilson: 0.10 });
f("t_pbg", "Porphobilinogen normal while she is ill", 0.98, { porph: 0.03 });
f("t_thiamine", "Thiamine low normal, drawn before the first dose", 0.95, { wernicke: 0.15 });
f("t_ana", "ANA 1:80, speckled", 0.13, { lupus: 0.95, vasc: 0.25, hashi: 0.20, nmdar: 0.15 }, { src: "[@Tan1997]" });
f("t_dsdna", "Lupus-specific antibodies negative, complement normal", 0.95, { lupus: 0.30 }, { w: 0.5 });
f("t_hiv", "HIV test nonreactive", 0.995, { hivsyph: 0.45 });
f("t_syph", "Syphilis tests nonreactive", 0.99, { hivsyph: 0.45 });
f("t_culture", "Blood cultures sterile", 0.97, { mening: 0.50 }, { w: 0.5 });
f("t_nfl", "Neurofilament light 24 pg/mL, above the cut-off of 15", 0.55, { nmdar: 0.85, primpsy: 0.04, malcat: 0.08, nms: 0.20, hsv: 0.95, cjd: 0.98, viral: 0.80, mening: 0.80, otherAE: 0.80, vasc: 0.80, demyel: 0.80, funct: 0.03 }, { w: 0.4, src: S.g22 });
f("x_hypovent", "Carbon dioxide 71 mmHg with healthy lungs", 0.04, { nmdar: 0.66, porph: 0.30, hsv: 0.20, nms: 0.10, sero: 0.10, tle: 0.10, otherAE: 0.25, viral: 0.10 }, { w: 0.1, src: S.d08 });

/* ================= scans and EEG ================= */
f("t_ct", "CT of the head normal", 0.90, { nmdar: 0.95, hsv: 0.60, vasc: 0.70, demyel: 0.60, cvt: 0.60 });
f("t_mri_norm", "MRI of the brain normal, without and with contrast", 0.70, { nmdar: 0.67, nms: 0.95, malcat: 0.94, primpsy: 0.94, sero: 0.95, antichol: 0.95, funct: 0.98, toxic: 0.85, thyro: 0.90, withdr: 0.90, tle: 0.60, hashi: 0.60, lupus: 0.50, porph: 0.50, mening: 0.50, hivsyph: 0.50, viral: 0.50, wernicke: 0.45, otherAE: 0.55, wilson: 0.20, cjd: 0.15, vasc: 0.15, hsv: 0.10, cvt: 0.10, demyel: 0.02 }, { w: 0.7, src: S.t13 + "; first-episode psychosis [@Blackman2023]" });
f("t_mrv_norm", "Venous sinuses open", 0.98, { cvt: 0.03 });
f("t_eeg_abn", "EEG abnormal: slow, without a normal rhythm", 0.35, { nmdar: 0.90, hsv: 0.95, tle: 0.95, cjd: 0.90, hashi: 0.90, viral: 0.85, otherAE: 0.85, vasc: 0.80, mening: 0.70, hivsyph: 0.70, nms: 0.60, toxic: 0.60, wernicke: 0.60, antichol: 0.60, porph: 0.60, lupus: 0.60, cvt: 0.60, demyel: 0.60, sero: 0.50, withdr: 0.40, malcat: 0.25, primpsy: 0.04, funct: 0.02 }, { w: 0.35, src: S.t13 + "; first-episode psychosis [@Guasp2021]" });
f("t_eeg_slow", "Rhythmic slow waves over both hemispheres", 0.35, { nmdar: 0.77, hsv: 0.80, hashi: 0.80, viral: 0.60, nms: 0.50, tle: 0.20, malcat: 0.15, primpsy: 0.03, funct: 0.02, otherAE: 0.65 }, { w: 0.2, src: S.d08 });
f("t_edb", "Fast activity rides on every slow wave: extreme delta brush", 0.01, { nmdar: 0.30, otherAE: 0.05 }, { w: 0.4, src: S.s12 });
f("t_noseiz_eeg", "No seizure in the EEG, also not while she chews", 0.75, { tle: 0.15, hsv: 0.60, nmdar: 0.70, otherAE: 0.55 });
f("t_pet", "Brain PET: frontal and temporal lobes too active, occipital lobes too quiet", 0.10, { nmdar: 0.60, otherAE: 0.30, hsv: 0.20, primpsy: 0.04, malcat: 0.06, nms: 0.06 }, { w: 0.3 });

/* ================= spinal fluid ================= */
f("t_csf_pleo", "28 white cells in the spinal fluid, 94% lymphocytes", 0.05, { nmdar: 0.79, viral: 0.95, hsv: 0.90, hivsyph: 0.85, demyel: 0.50, vasc: 0.50, otherAE: 0.60, lupus: 0.30, hashi: 0.20, cvt: 0.15, mening: 0.10, primpsy: 0.032, nms: 0.03, malcat: 0.03, sero: 0.02, funct: 0.02 }, { w: 0.9, src: S.t13 + "; first-episode psychosis [@Chandra2027]" });
f("t_csf_prot", "Protein 49 mg/dL, barely raised", 0.15, { nmdar: 0.32, hsv: 0.50, viral: 0.50, vasc: 0.60, demyel: 0.50, hashi: 0.50, hivsyph: 0.50, mening: 0.10, cjd: 0.10, otherAE: 0.35 }, { w: 0.3, src: S.d08 });
f("t_csf_gluc", "Spinal fluid glucose normal", 0.95, { mening: 0.10, hivsyph: 0.85 });
f("t_csf_gram", "Gram stain and culture negative", 0.98, { mening: 0.15 });
f("t_me_panel", "Rapid PCR panel negative", 0.97, { mening: 0.15, hsv: 0.20, viral: 0.60 }, { w: 0.5, src: "[@Tansarli2020]" });
f("t_hsv_pcr", "HSV PCR negative on day 15 of the illness", 0.98, { hsv: 0.20 }, { src: "[@Lakeman1995 @Revello1997], teaching estimate for day 15" });
f("t_virus_neg", "VZV and the other viruses tested: negative", 0.98, { viral: 0.55 });
f("t_csf_ocb", "Five oligoclonal bands in spinal fluid, none in serum", 0.05, { nmdar: 0.60, demyel: 0.90, hivsyph: 0.60, viral: 0.30, otherAE: 0.45, lupus: 0.30, vasc: 0.30, hsv: 0.20, hashi: 0.20, primpsy: 0.071, cjd: 0.02 }, { w: 0.2, src: "73 of 124 patients in two series (Lancet Neurol 2008;7:1091; J Inflamm Res 2025); first-episode psychosis [@Chandra2027]" });
f("t_csf_igg", "IgG index 0.88: antibodies made inside the brain", 0.08, { nmdar: 0.55, demyel: 0.75, hivsyph: 0.60, viral: 0.30, lupus: 0.30, hsv: 0.25, vasc: 0.30, otherAE: 0.35, hashi: 0.15 }, { w: 0.1 });
f("t_rtquic", "Prion test negative", 0.98, { cjd: 0.08 });

/* ================= pelvis ================= */
f("t_us_pelvis", "Ultrasound: a bright nodule with a shadow in the left ovary", 0.04, { nmdar: 0.20, otherAE: 0.05 }, { w: 0.15 });
f("t_mri_pelvis", "MRI: a 3.2 cm mass in the left ovary that contains fat", 0.03, { nmdar: 0.46, otherAE: 0.05 }, { w: 0.35, src: S.t13 });

/* ================= treatment as a test ================= */
f("t_again_nms", "Stiff and hot again within hours of another antipsychotic", 0.04, { nms: 0.98, malcat: 0.65, nmdar: 0.47, otherAE: 0.20 });
f("t_no_dant", "No better after dantrolene or bromocriptine", 0.90, { nms: 0.40 }, { w: 0.5 });

/* ================= phase 5: from here on the name is known ================= */
f("t_csf_ab", "NMDA receptor antibodies (IgG) in the spinal fluid, 1:32", 0.004, { nmdar: 0.99, hsv: 0.03, otherAE: 0.05, viral: 0.02, nms: 0.023, malcat: 0.023, primpsy: 0.023, funct: 0.023, demyel: 0.04 }, { w: 2.5, src: "[@GresaArribas2014 @Bastiaansen2022]" });
f("t_ser_ab", "NMDA receptor antibodies in serum, weakly positive, 1:20", 0.03, { nmdar: 0.86, hsv: 0.03 }, { w: 0.1, src: "[@GresaArribas2014 @Lennox2017]" });
f("t_ae_panel", "LGI1, CASPR2, AMPA, GABA, DPPX and GAD65 antibodies negative", 0.97, { otherAE: 0.40, nmdar: 0.93 });
f("t_mog", "AQP4 and MOG antibodies negative", 0.98, { demyel: 0.55, nmdar: 0.97 }, { src: "[@Titulaer2014]" });
f("t_path", "Teratoma with atypical neurons and lymphocytes around them", 0.02, { nmdar: 0.80 }, { w: 0.1, src: "[@Day2014]" });

CASEPACK({ id: "nmdar", bayes: {
  truth: "nmdar", framing: "nms", alpha: 0.22, mask: "p-count",
  context: "A 23-year-old woman on a psychiatric unit with a first psychosis after a flu-like illness, who is stiff, febrile and silent after five days of antipsychotics and has just had a seizure, as she is described in the page. They are teaching estimates, anchored on published frequencies[@Dubey2018 @Pileggi2016 @Guasp2021]",
  cats: [
    { id: "immune", name: "Autoimmune and inflammatory", short: "Immune" },
    { id: "psych", name: "Primary psychiatric illness", short: "Psychiatric" },
    { id: "drug", name: "Reaction to a prescribed drug", short: "Drug reaction" },
    { id: "infx", name: "Infection or prion", short: "Infection" },
    { id: "vasc", name: "Vessels and veins", short: "Vascular" },
    { id: "epi", name: "Epilepsy", short: "Epilepsy" },
    { id: "tox", name: "Poisoning or withdrawal", short: "Toxic" },
    { id: "metab", name: "Metabolic, hormonal, nutritional", short: "Metabolic" }
  ],
  hyps: [
    { id: "nms", name: "Neuroleptic malignant syndrome in a primary psychosis", short: "NMS", cat: "drug", prior: 0.34 },
    { id: "nmdar", name: "Autoimmune encephalitis, the usual type in young adults", short: "Autoimmune encephalitis", cat: "immune", prior: 0.10 },
    { id: "malcat", name: "Malignant catatonia of a primary psychosis", short: "Malignant catatonia", cat: "psych", prior: 0.12 },
    { id: "primpsy", name: "Primary psychosis with ordinary drug side effects", short: "Primary psychosis", cat: "psych", prior: 0.115 },
    { id: "hsv", name: "Herpes simplex encephalitis", short: "HSV encephalitis", cat: "infx", prior: 0.05 },
    { id: "otherAE", name: "Autoimmune encephalitis with another antibody, or with none found (LGI1, CASPR2, GABA, AMPA, GAD65)", short: "Other autoimmune encephalitis", cat: "immune", prior: 0.03 },
    { id: "toxic", name: "Synthetic cannabinoids, stimulants or phencyclidine", short: "Street drugs", cat: "tox", prior: 0.045 },
    { id: "viral", name: "Another viral encephalitis", short: "Other virus", cat: "infx", prior: 0.033 },
    { id: "mening", name: "Bacterial or other meningitis", short: "Meningitis", cat: "infx", prior: 0.022 },
    { id: "sero", name: "Serotonin toxicity", cat: "drug", prior: 0.02 },
    { id: "tle", name: "Temporal lobe epilepsy or a seizure that has not stopped", short: "Ongoing seizure", cat: "epi", prior: 0.02 },
    { id: "lupus", name: "Lupus of the brain", short: "Lupus", cat: "immune", prior: 0.018 },
    { id: "hashi", name: "Hashimoto encephalopathy", short: "Hashimoto", cat: "immune", prior: 0.01 },
    { id: "antichol", name: "Anticholinergic poisoning", short: "Anticholinergic", cat: "drug", prior: 0.01 },
    { id: "withdr", name: "Withdrawal of alcohol or sedatives", short: "Withdrawal", cat: "tox", prior: 0.01 },
    { id: "demyel", name: "ADEM, multiple sclerosis or MOG antibody disease", short: "Demyelination", cat: "immune", prior: 0.01 },
    { id: "funct", name: "Functional or dissociative state", short: "Functional", cat: "psych", prior: 0.01 },
    { id: "cvt", name: "Clot in the veins of the brain", short: "Venous thrombosis", cat: "vasc", prior: 0.008 },
    { id: "wilson", name: "Wilson disease", cat: "metab", prior: 0.005 },
    { id: "porph", name: "Acute porphyria", cat: "metab", prior: 0.005 },
    { id: "thyro", name: "Thyroid storm", cat: "metab", prior: 0.005 },
    { id: "vasc", name: "Vasculitis of the brain", short: "Vasculitis", cat: "vasc", prior: 0.005 },
    { id: "hivsyph", name: "HIV or syphilis of the brain", short: "HIV or syphilis", cat: "infx", prior: 0.004 },
    { id: "wernicke", name: "Wernicke encephalopathy", short: "Wernicke", cat: "metab", prior: 0.003 },
    { id: "cjd", name: "Creutzfeldt-Jakob disease", short: "Prion disease", cat: "infx", prior: 0.002 }
  ],
  feats: F
} });
})();
