/* vertigo: the reasoning engine. Priors: dossier section 3. Likelihoods: dossier section 4 (published values keep their source in src;
   where src is missing the numbers are teaching estimates, most of them the dossier's [TE] rows). "not(row, d)" turns a dossier row for a POSITIVE finding into the row for its
   absence. Weights (w) below 1 mark findings that repeat information the engine already has. Tuned with: node tools/lint.mjs vertigo --bayes */
(function () {
"use strict";
/* the absence of a finding: 1 - P(finding) for every diagnosis */
const not = (lk, d) => { const o = {}; Object.keys(lk).forEach(k => { o[k] = Math.round((1 - lk[k]) * 1000) / 1000; }); return { lk: o, d: Math.round((1 - d) * 1000) / 1000 }; };
/* a likelihood row for all central causes of the brain, then the exceptions */
const central = (v, more) => Object.assign({ pica: v, aica: v, sca: v, lms: v, bas: v, cbh: v, vad: v, ms: v, tum: v, cer: v }, more);

CASEPACK({ id: "vertigo", bayes: {
  alpha: 0.3,
  truth: "pica",
  framing: "vn",
  mask: "p-dx",                                      /* until the second MRI the panel shows groups of disease and no names */
  context: "An adult around 60 with vertigo for hours without a break, vascular risk factors and a normal CT, sent to neurology by an emergency department that thinks of the inner ear. They sit between the stroke rate among all dizzy people in an ED (3.2%[@Kerber2006]) and the rate in a high-risk group with continuous vertigo (59.5%[@NewmanToker2013])",

  cats: [
    { id: "ear", name: "Inner ear and its nerve", short: "Inner ear" },
    { id: "artery", name: "Blocked brain artery", short: "Blocked artery" },
    { id: "bleed", name: "Bleeding in the brain", short: "Bleeding" },
    { id: "inflam", name: "Inflammation, infection, tumor", short: "Inflammation, tumor" },
    { id: "metab", name: "Alcohol, drugs, sugar, vitamins", short: "Drugs, metabolic" },
    { id: "circ", name: "Heart and blood pressure", short: "Circulation" },
    { id: "mind", name: "Migraine and anxiety", short: "Migraine, anxiety" }
  ],

  hyps: [
    { id: "vn", name: "Vestibular neuritis", short: "Neuritis", cat: "ear", prior: 0.300, src: "[@NewmanToker2013]" },
    { id: "pica", name: "Stroke in the lower cerebellum", short: "Lower cerebellar stroke", cat: "artery", prior: 0.220 },
    { id: "lms", name: "Stroke in the side of the medulla", short: "Medullary stroke", cat: "artery", prior: 0.070 },
    { id: "aica", name: "Stroke in the pons and the inner ear", short: "Stroke of pons and ear", cat: "artery", prior: 0.050 },
    { id: "lab", name: "Labyrinthitis", cat: "ear", prior: 0.030 },
    { id: "bas", name: "Blocked basilar artery", short: "Basilar occlusion", cat: "artery", prior: 0.030 },
    { id: "vm", name: "Vestibular migraine", cat: "mind", prior: 0.030 },
    { id: "tox", name: "Alcohol, seizure medicine or sedative", short: "Drugs or alcohol", cat: "metab", prior: 0.030 },
    { id: "orth", name: "Low blood pressure on standing", short: "Low pressure standing", cat: "circ", prior: 0.030 },
    { id: "pan", name: "Panic attack or functional dizziness", short: "Panic or functional", cat: "mind", prior: 0.030 },
    { id: "sca", name: "Stroke in the upper cerebellum", short: "Upper cerebellar stroke", cat: "artery", prior: 0.020 },
    { id: "cbh", name: "Bleeding into the cerebellum", short: "Cerebellar bleeding", cat: "bleed", prior: 0.020 },
    { id: "vad", name: "Tear in the wall of a vertebral artery", short: "Vertebral dissection", cat: "artery", prior: 0.020 },
    { id: "bppv", name: "Benign positional vertigo (BPPV)", short: "Positional vertigo", cat: "ear", prior: 0.020 },
    { id: "arr", name: "Abnormal heart rhythm", short: "Heart rhythm", cat: "circ", prior: 0.020 },
    { id: "men", name: "Ménière disease", cat: "ear", prior: 0.010 },
    { id: "ms", name: "Multiple sclerosis or similar inflammation", short: "Multiple sclerosis", cat: "inflam", prior: 0.010 },
    { id: "wer", name: "Wernicke encephalopathy (thiamine deficiency)", short: "Wernicke disease", cat: "metab", prior: 0.010 },
    { id: "hypo", name: "Low blood sugar", cat: "metab", prior: 0.010 },
    { id: "tum", name: "Tumor in the back of the skull", short: "Tumor", cat: "inflam", prior: 0.010 },
    { id: "cer", name: "Inflammation of the cerebellum (cerebellitis)", short: "Cerebellitis", cat: "inflam", prior: 0.010 },
    { id: "rh", name: "Shingles of the ear (Ramsay Hunt syndrome)", short: "Shingles of the ear", cat: "ear", prior: 0.010 },
    { id: "scd", name: "Gap in the bone over a balance canal", short: "Canal gap", cat: "ear", prior: 0.005 },
    { id: "bvl", name: "Loss of balance function in both ears", short: "Loss of both ears", cat: "ear", prior: 0.005 }
  ],

  feats: {
    /* ---------- history ---------- */
    h_sudden: { t: "Full strength within one or two seconds", d: 0.30, lk: { pica: 0.80, aica: 0.80, sca: 0.80, lms: 0.85, bas: 0.70, cbh: 0.80, men: 0.60, vad: 0.60, arr: 0.50, vn: 0.30, lab: 0.30, tox: 0.10, wer: 0.10, ms: 0.10, tum: 0.05, cer: 0.10, rh: 0.10 } },
    h_no_trigger: { t: "Began while walking straight ahead, without a head turn or strain", d: 0.50, w: 0.5, lk: { vn: 0.70, lab: 0.70, pica: 0.70, aica: 0.70, sca: 0.70, lms: 0.70, bas: 0.70, cbh: 0.70, vad: 0.45, men: 0.75, vm: 0.70, bppv: 0.06, scd: 0.06, orth: 0.15, bvl: 0.25 } },
    h_cont: { t: "Vertigo without a break for more than ten hours", d: 0.85, lk: { pica: 0.95, bppv: 0.02, men: 0.05, vm: 0.10, orth: 0.05, arr: 0.05, scd: 0.03, pan: 0.10, hypo: 0.20, wer: 0.60, bvl: 0.50 } },
    h_not_pos: { t: "Vertigo is there while he lies still; movement only makes it worse", d: 0.97, lk: { pica: 0.97, bppv: 0.03, scd: 0.70, vm: 0.80, orth: 0.15, bvl: 0.30 } },
    h_vomit: { t: "Vomited six times", d: 0.60, lk: { pica: 0.90, aica: 0.85, sca: 0.85, lms: 0.85, bas: 0.75, cbh: 0.90, vad: 0.80, vn: 0.75, lab: 0.75, bppv: 0.30, arr: 0.10, orth: 0.15, pan: 0.15, tox: 0.40 } },
    h_cannot_walk: { t: "Has not walked since it began, even with two people", d: 0.15, w: 0.5, lk: central(0.75, { pica: 0.85, vn: 0.17, lab: 0.17, bppv: 0.10 }), src: "Central 70.8%, inner ear 17.3% (needs support to walk)[@Martinez2024]; the split by diagnosis is estimated" },
    h_falls_left: { t: "Always goes over to the same side, the left", d: 0.10, w: 0.5, lk: { pica: 0.60, lms: 0.80, aica: 0.50, sca: 0.30, bas: 0.30, cbh: 0.50, vad: 0.50, vn: 0.45, lab: 0.45, rh: 0.40, ms: 0.30, tum: 0.30, cer: 0.20, men: 0.30, vm: 0.15, orth: 0.03, arr: 0.03, pan: 0.05, tox: 0.06, hypo: 0.05, bppv: 0.05, scd: 0.05, bvl: 0.05 } },
    h_no_relief: { t: "Ondansetron and meclizine stopped the vomiting, not the vertigo", d: 0.75, w: 0.5, lk: { vn: 0.65, lab: 0.65, pan: 0.60 } },
    h_nohear: { t: "No hearing loss, ringing or fullness in an ear", d: 0.90, w: 0.6, lk: { pica: 0.90, lab: 0.02, aica: 0.35, men: 0.10, rh: 0.30, scd: 0.40 } },
    h_no_ear_pain: { t: "No ear pain, discharge or blisters", d: 0.97, lk: { rh: 0.15, lab: 0.70 } },
    h_no_diplopia: { t: "No double vision and no missing part of the picture", d: 0.95, w: 0.5, lk: { bas: 0.50, lms: 0.60, aica: 0.70, sca: 0.80, ms: 0.50, wer: 0.50, tum: 0.70, cbh: 0.85 } },
    h_headache: { t: "New dull ache at the back of the head since noon", d: 0.12, lk: { pica: 0.35, cbh: 0.85, vad: 0.80, aica: 0.30, sca: 0.30, lms: 0.30, bas: 0.40, tum: 0.30, vm: 0.60, vn: 0.12, lab: 0.12 } },
    no_neck_pain: Object.assign({ t: "No neck pain, injury or manipulation" }, not({ pica: 0.08, vad: 0.60 }, 0.03)),
    no_brainstem_sx: Object.assign({ t: "No facial numbness, slurred speech or trouble swallowing" }, not({ pica: 0.10, lms: 0.85, bas: 0.70, aica: 0.50, sca: 0.20, ms: 0.30, vn: 0.01 }, 0.02)),
    h_isol: { t: "Vertigo is the only complaint", d: 0.97, w: 0.5, lk: { pica: 0.90, lms: 0.10, bas: 0.15, aica: 0.60, cbh: 0.60, tum: 0.50 }, src: "Isolated vertigo in about 11% of cerebellar infarcts[@Lee2014]; the other values are estimates" },
    no_limb_sx: { t: "No weakness, numbness or clumsiness of a limb", d: 0.95, w: 0.5, lk: { bas: 0.40, ms: 0.60, lms: 0.70, tum: 0.70, sca: 0.50, cbh: 0.70, aica: 0.70, wer: 0.80 } },
    no_presyncope: Object.assign({ t: "No light-headedness, palpitations or near fainting" }, not({ pica: 0.05, orth: 0.90, arr: 0.85, pan: 0.30 }, 0.05)),
    clear_mind: { t: "Awake, oriented, clear in his mind since it began", d: 0.95, lk: { wer: 0.15, hypo: 0.30, tox: 0.50, cer: 0.60, bas: 0.60, cbh: 0.70, sca: 0.90 } },
    no_panic: Object.assign({ t: "No fear or fast breathing before it began" }, not({ pan: 0.90 }, 0.03)),
    no_uri: Object.assign({ t: "No cold, fever or infection in the last weeks" }, not({ pica: 0.12, vn: 0.35, lab: 0.40, cer: 0.30 }, 0.15)),
    no_prior_attacks: Object.assign({ t: "Never had vertigo like this before" }, not({ pica: 0.20, men: 0.90, vm: 0.85, bppv: 0.90, orth: 0.70, arr: 0.60, pan: 0.60, vn: 0.05 }, 0.10)),
    h_spells: { t: "Two spells of ten minutes of unsteady walking in the last month", d: 0.03, lk: { pica: 0.25, aica: 0.30, sca: 0.20, bas: 0.35, lms: 0.20, vad: 0.20, cbh: 0.05, ms: 0.10, vn: 0.03, bppv: 0.02, arr: 0.10, orth: 0.10 } },
    no_positional_hx: { t: "No short spins on rolling over or looking up in past months", d: 0.95, lk: { bppv: 0.25 } },
    no_migraine: Object.assign({ t: "No migraine" }, not({ pica: 0.15, vm: 0.90 }, 0.15)),
    well_before: { t: "Completely well until the minute it began", d: 0.95, w: 0.5, lk: { tum: 0.20, cer: 0.50, wer: 0.20, ms: 0.70, men: 0.80, vm: 0.80, orth: 0.60 } },
    no_shared_exposure: { t: "Nobody else ill, no gas in the room", d: 0.95, w: 0.5, lk: { tox: 0.85, hypo: 0.90 } },
    h_vasc: { t: "High blood pressure, high cholesterol, prediabetes, 25 pack-years, father with a stroke", d: 0.45, w: 0.6, lk: { pica: 0.90, aica: 0.90, sca: 0.90, lms: 0.90, bas: 0.90, cbh: 0.90, vad: 0.50, vn: 0.45, vm: 0.30, ms: 0.25 } },
    h_age60: { t: "Age 60 or more", d: 0.40, lk: { pica: 0.75, aica: 0.75, sca: 0.75, lms: 0.75, bas: 0.75, cbh: 0.75, vad: 0.25, vn: 0.35, bppv: 0.45, ms: 0.10, vm: 0.15, men: 0.30 } },
    statin_stopped: { t: "Stopped his statin five months ago", d: 0.08, w: 0.5, lk: { pica: 0.15, aica: 0.15, sca: 0.15, lms: 0.15, bas: 0.15, cbh: 0.10 } },
    no_drug_cause: Object.assign({ t: "No sedative, seizure medicine or herb on board" }, not({ pica: 0.03, tox: 0.95, wer: 0.30 }, 0.03)),
    no_alcohol: { t: "No alcohol for three days, no other drugs", d: 0.93, w: 0.5, lk: { tox: 0.40, wer: 0.20 } },
    no_malnutrition: Object.assign({ t: "Eats well, weight steady, no stomach surgery" }, not({ pica: 0.03, wer: 0.80, tox: 0.30 }, 0.05)),

    /* ---------- examination ---------- */
    e_bp160: { t: "Systolic pressure 160 or more", d: 0.25, lk: { pica: 0.45, cbh: 0.70, aica: 0.45, sca: 0.45, lms: 0.45, bas: 0.45, vad: 0.35, vn: 0.30, lab: 0.30, pan: 0.35 } },
    e_gluc: { t: "Glucose normal, 118 mg/dL", d: 0.95, lk: { pica: 0.97, hypo: 0.02 } },
    no_fever: Object.assign({ t: "Temperature 36.6 °C" }, not({ cer: 0.50, rh: 0.10 }, 0.03)),
    no_orth_drop: Object.assign({ t: "No fall in blood pressure on sitting up" }, not({ pica: 0.05, orth: 0.90, hypo: 0.10, arr: 0.10 }, 0.04)),
    regular_pulse: { t: "Regular pulse", d: 0.95, lk: { arr: 0.50 } },
    no_vesicles: Object.assign({ t: "No blisters in the ear or on the palate" }, not({ rh: 0.90 }, 0.01)),
    e_hear_norm: { t: "Hearing equal on both sides", d: 0.90, w: 0.5, lk: { pica: 0.97, lab: 0.03, aica: 0.45, men: 0.40, rh: 0.50 } },
    no_fistula_sign: { t: "Pressure on the ear canal does not move the eyes", d: 0.99, lk: { scd: 0.30 } },
    no_dysarthria: { t: "Clear speech with an even rhythm", d: 0.98, w: 0.5, lk: { sca: 0.40, bas: 0.40, lms: 0.60, aica: 0.70, cbh: 0.60, tox: 0.50, cer: 0.50, ms: 0.70, tum: 0.80, wer: 0.80 } },
    no_horner: Object.assign({ t: "Pupils and lids equal, also in the dark", w: 0.5 }, not({ pica: 0.05, lms: 0.60, aica: 0.30, vad: 0.30 }, 0.01)),
    sharp_discs: { t: "Optic discs with sharp margins", d: 0.97, lk: { tum: 0.70, cbh: 0.90 } },
    full_eye_movements: { t: "Both eyes reach the end of every direction", d: 0.98, w: 0.5, lk: { bas: 0.40, wer: 0.30, ms: 0.60, aica: 0.80 } },
    no_spont_nys: { t: "Eyes steady straight ahead", d: 0.75, w: 0.5, lk: { vn: 0.15, lab: 0.15, rh: 0.15, men: 0.40, pica: 0.60, aica: 0.55, lms: 0.45, sca: 0.60, bas: 0.60, cbh: 0.60, vad: 0.60, ms: 0.60, tum: 0.60, cer: 0.55, vm: 0.60, wer: 0.60, tox: 0.75, bppv: 0.97, orth: 0.98, arr: 0.98, pan: 0.98, hypo: 0.97, scd: 0.95, bvl: 0.90 } },
    e_nys_gen: { t: "Nystagmus beats right on right gaze and left on left gaze", d: 0.03, lk: { pica: 0.45, aica: 0.45, lms: 0.35, sca: 0.50, bas: 0.60, cbh: 0.50, vad: 0.45, ms: 0.50, wer: 0.50, tum: 0.50, cer: 0.50, tox: 0.85, vn: 0.015, lab: 0.015, rh: 0.02, bppv: 0.02, men: 0.03, vm: 0.05, scd: 0.01, bvl: 0.05, hypo: 0.02, orth: 0.02, arr: 0.02, pan: 0.02 }, src: "Central 50.7%, inner ear 1.5%[@Shah2023]; the split by diagnosis is estimated" },
    no_vert_nys: Object.assign({ t: "No vertical or twisting nystagmus" }, not({ pica: 0.08, cbh: 0.10, wer: 0.30, tox: 0.30, tum: 0.15, ms: 0.20, bas: 0.20, vn: 0.01 }, 0.01)),
    nys_not_fixation: { t: "Nystagmus does not grow when he has nothing to look at", d: 0.70, w: 0.5, lk: central(0.80, { vn: 0.10, lab: 0.10, rh: 0.10, men: 0.40, tox: 0.80, wer: 0.70 }) },
    e_hit_norm: { t: "Head impulse normal to both sides: no catch-up jump", d: 0.85, lk: { pica: 0.85, vn: 0.11, lab: 0.10, aica: 0.20, lms: 0.70, sca: 0.85, bas: 0.70, cbh: 0.90, vad: 0.80, ms: 0.70, wer: 0.50, rh: 0.10, bvl: 0.02, bppv: 0.90, men: 0.90, vm: 0.90, tox: 0.95, hypo: 0.98, orth: 0.98, arr: 0.98, pan: 0.98, scd: 0.95 }, src: "Inner ear 10.9% (specificity 89.1%)[@Shah2023]; the split by diagnosis is estimated" },
    e_skew: { t: "Skew: left eye higher, right eye lower", d: 0.03, lk: { pica: 0.10, lms: 0.40, bas: 0.40, aica: 0.20, sca: 0.10, cbh: 0.08, vad: 0.10, ms: 0.10, vn: 0.03, lab: 0.03, rh: 0.03, bppv: 0.02, men: 0.02, vm: 0.03, tox: 0.02, hypo: 0.02, orth: 0.02, arr: 0.02, pan: 0.02, scd: 0.02, bvl: 0.02 }, src: "Central 23.7%, inner ear 2.4%[@Shah2023]; pure cerebellar 4%[@Kattah2009]" },
    svv_tilt: { t: "The line he calls upright leans 6 degrees to his right", d: 0.20, w: 0.5, lk: { pica: 0.60, aica: 0.60, lms: 0.90, sca: 0.30, bas: 0.50, cbh: 0.50, vad: 0.60, vn: 0.70, lab: 0.70, rh: 0.70, ms: 0.30, tum: 0.30, cer: 0.30, men: 0.30, bppv: 0.15, orth: 0.05, arr: 0.05, pan: 0.05, tox: 0.10 } },
    no_ocular_pull: { t: "No pull of the eyes to one side, quick looks land on target", d: 0.95, w: 0.5, lk: { lms: 0.40, sca: 0.60, aica: 0.80 } },
    pursuit_broken: { t: "Slow following is jerky", d: 0.35, w: 0.5, lk: central(0.70, { tox: 0.80, wer: 0.70 }) },
    vor_cancel_fail: { t: "Cannot switch off the inner-ear reflex when his head and the target move together", d: 0.35, w: 0.5, lk: { pica: 0.50, sca: 0.50, cbh: 0.50, tum: 0.50, cer: 0.50, aica: 0.45, vad: 0.40, lms: 0.40, bas: 0.40, ms: 0.45, tox: 0.70, wer: 0.40, vn: 0.25, lab: 0.25, rh: 0.25 } },
    no_dh_classic: Object.assign({ t: "Positioning test without a pause, a twist or fading" }, not({ pica: 0.02, bppv: 0.85 }, 0.02)),
    no_bulbar: Object.assign({ t: "Feeling in the face, palate, voice and swallowing normal", w: 0.5 }, not({ pica: 0.05, lms: 0.85, bas: 0.50, aica: 0.40 }, 0.01)),
    no_facial: Object.assign({ t: "Face equal in all three zones", w: 0.5 }, not({ pica: 0.02, aica: 0.35, rh: 0.60, bas: 0.30 }, 0.01)),
    no_weakness: Object.assign({ t: "Full strength, no drift" }, not({ pica: 0.03, bas: 0.50, lms: 0.05, cbh: 0.05, vn: 0.01 }, 0.015), { src: "Central 11.4%, inner ear 1.5%[@Shah2023]; the split by diagnosis is estimated" }),
    no_dysmetria: Object.assign({ t: "Finger to nose and heel to shin exact on both sides" }, not({ pica: 0.30, aica: 0.50, sca: 0.80, cbh: 0.50, tum: 0.50, cer: 0.50, lms: 0.45, ms: 0.35, vn: 0.02 }, 0.03), { src: "Central 24.6%, inner ear 2.2%[@Shah2023]; the split by diagnosis is estimated" }),
    no_past_pointing: { t: "Arms do not drift when the eyes are closed", d: 0.85, w: 0.5, lk: { vn: 0.40, lab: 0.40, rh: 0.40, men: 0.70, lms: 0.60 } },
    e_trunk3: { t: "Falls to the left while sitting with arms crossed, cannot stand: grade 3", d: 0.02, lk: { pica: 0.55, aica: 0.60, sca: 0.50, lms: 0.60, bas: 0.50, cbh: 0.60, vad: 0.35, tum: 0.30, cer: 0.40, ms: 0.20, wer: 0.30, tox: 0.15, vn: 0.01, lab: 0.01, bppv: 0.01 }, src: "Central 35.8%, inner ear 0.8%[@Tarnutzer2023]; the split by diagnosis is estimated" },
    no_neuropathy: { t: "Vibration and position sense normal at the toes", d: 0.90, w: 0.5, lk: { wer: 0.70, tox: 0.80 } },
    e_nihss01: { t: "NIH Stroke Scale 0", d: 0.95, lk: { pica: 0.75, vn: 0.98, aica: 0.60, lms: 0.50, bas: 0.15, cbh: 0.50 }, src: "Focal signs in 27% of small strokes with continuous vertigo[@SaberTehrani2014]; the split by diagnosis is estimated" },

    /* ---------- tests ---------- */
    t_labs_norm: { t: "Blood count, salts and kidney function normal", d: 0.90, lk: { pica: 0.90, tox: 0.80, wer: 0.70, hypo: 0.50 } },
    t_ecg_norm: { t: "ECG in sinus rhythm", d: 0.95, lk: { pica: 0.90, arr: 0.50 } },
    t_ct_norm: { t: "CT of the head without blood or a visible stroke at hour 10", d: 0.98, lk: { pica: 0.85, aica: 0.85, lms: 0.95, vad: 0.90, bas: 0.60, sca: 0.85, cbh: 0.02, tum: 0.15, cer: 0.60 }, src: "CT showed a fresh ischemic stroke in 10% of suspected strokes[@Chalela2007]; the split by diagnosis is estimated" },
    t_tox_neg: { t: "Ethanol and drug screen negative", d: 0.98, lk: { tox: 0.10 } },
    t_dwi_neg: { t: "MRI at hour 11 without a diffusion change", d: 0.98, lk: { pica: 0.15, aica: 0.15, lms: 0.50, bas: 0.10, sca: 0.15, vad: 0.25, cbh: 0.95, vn: 0.98 }, src: "Diffusion imaging missed 15% of strokes in the first 24 to 48 h[@Tarnutzer2023], and 53% of small ones[@SaberTehrani2014]" },
    t_mri_nomass: Object.assign({ t: "MRI without a mass in the back of the skull", w: 0.5 }, not({ tum: 0.98 }, 0.005)),
    t_mri_nodemy: Object.assign({ t: "MRI without inflammatory lesions", w: 0.5 }, not({ ms: 0.80 }, 0.01)),
    t_mri_nower: Object.assign({ t: "MRI without the changes of thiamine deficiency", w: 0.5 }, not({ wer: 0.60 }, 0.01)),
    t_cta_occl: { t: "CT angiogram: left vertebral artery blocked, right one half narrowed", d: 0.02, lk: { pica: 0.75, aica: 0.30, lms: 0.50, bas: 0.95, vad: 0.85, vn: 0.03 } },
    t_no_dissection: { t: "Plaque at the blocked spot, no torn vessel wall", d: 0.97, w: 0.5, lk: { vad: 0.15 } },
    t_us_vert: { t: "Ultrasound: almost no flow in the left vertebral artery", d: 0.03, w: 0.5, lk: { pica: 0.55, aica: 0.25, lms: 0.40, bas: 0.55, vad: 0.60 } },
    t_perf_deficit: { t: "Too little blood flow in the left lower cerebellum", d: 0.02, lk: { pica: 0.85, aica: 0.60, sca: 0.50, lms: 0.30, bas: 0.85, vad: 0.60, cbh: 0.60, ms: 0.05, tum: 0.10, cer: 0.10 }, src: "Diffusion plus perfusion found 97.5% of strokes[@Simonsen2015]; the split by diagnosis is estimated" },
    t_vhit_norm: { t: "Camera test of the head impulse: both ears work, no catch-up jump", d: 0.95, w: 0.5, lk: { pica: 0.80, vn: 0.10, lab: 0.10, rh: 0.10, aica: 0.40, lms: 0.80, men: 0.80, bvl: 0.02, bppv: 0.98 } },
    t_audio_norm: { t: "Hearing test equal on both sides", d: 0.97, w: 0.5, lk: { lab: 0.05, men: 0.15, aica: 0.50, rh: 0.40 } },
    t_ct_temporal: { t: "CT of the ear bone: canals covered, nothing destroyed", d: 0.98, lk: { scd: 0.05, lab: 0.85, rh: 0.90 } },
    t_ldl_high: { t: "LDL cholesterol 131 mg/dL", d: 0.45, w: 0.5, lk: { pica: 0.65, aica: 0.65, sca: 0.65, lms: 0.65, bas: 0.65, cbh: 0.50, vad: 0.40 } },
    t_tte_norm: { t: "Heart ultrasound: strong heart, no clot, no shunt", d: 0.90, w: 0.5, lk: { arr: 0.70 } },
    t_tele_noaf: { t: "No atrial fibrillation on the monitor", d: 0.95, lk: { pica: 0.85, arr: 0.50 } },
    t_thiamine_norm: { t: "Thiamine level normal", d: 0.95, lk: { wer: 0.35 } },
    t_csf_norm: { t: "Spinal fluid: two white cells, normal protein", d: 0.95, lk: { cer: 0.35, ms: 0.70, tum: 0.85 } },

    /* ---------- the next days ---------- */
    d1_heel: { t: "Day 1: the left heel now misses the shin", d: 0.02, lk: { pica: 0.45, aica: 0.45, sca: 0.60, lms: 0.45, bas: 0.40, cbh: 0.40, vad: 0.35, ms: 0.25, tum: 0.25, cer: 0.30, vn: 0.005, lab: 0.005, tox: 0.05 } },
    d2_drowsy: { t: "Day 2, hour 46: harder to wake, vomiting again, headache 7 of 10", d: 0.01, lk: { pica: 0.25, sca: 0.25, cbh: 0.40, bas: 0.40, aica: 0.12, lms: 0.05, vad: 0.10, tum: 0.15, cer: 0.25, wer: 0.10, tox: 0.05, vn: 0.004, lab: 0.004 }, src: "38 of 150 people with a cerebellar infarct needed an operation[@Wang2022]; the split by diagnosis is estimated" },
    t_dwi_rep: { t: "Repeat MRI: a fresh stroke in the left cerebellum", d: 0.02, lk: { pica: 0.97, aica: 0.97, sca: 0.97, lms: 0.90, bas: 0.97, vad: 0.90, vn: 0.02, cbh: 0.05 }, src: "Every stroke missed at first showed later[@NewmanToker2013]" },
    t_mrapica: { t: "It fills the area of one artery: lower hemisphere, tonsil, lower vermis", d: 0.01, w: 0.5, lk: { pica: 0.97, aica: 0.03, vad: 0.35, bas: 0.05 } },
    t_mass_effect: { t: "Fourth ventricle closed, fluid backed up above it", d: 0.005, w: 0.5, lk: { pica: 0.30, sca: 0.25, cbh: 0.30, tum: 0.30, aica: 0.05, bas: 0.10, vad: 0.10, cer: 0.10 } },
    t_path_infarct: { t: "Pathology: dead cerebellar tissue, no tumor, no inflamed vessels", d: 0.01, w: 0.5, lk: { pica: 0.95, aica: 0.60, sca: 0.90, vad: 0.80, bas: 0.60, cbh: 0.10, tum: 0.02, cer: 0.02 } }
  }
} });
})();
