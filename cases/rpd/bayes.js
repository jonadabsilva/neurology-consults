/* Reasoning engine of case rpd. Priors: dossiers/rpd.md section 3. Likelihoods: section 4, or teaching estimates.
   src = the likelihood rests on that paper; no src = teaching estimate.
   Weights. The bedside findings (history, examination) come from the same two patches of cortex and are far from independent, so each counts a fifth (B) or a tenth (b).
   A test that looks at something new counts more. A second result of the same test counts less. alpha softens everything once more.
   Tune with: node tools/lint.mjs rpd --bayes, and node work/rpd/paths.cjs (other routes through the case). Change estimates and weights, never a published number. */
(function () {
const F = {}, B = 0.2, b = 0.1;
/* f(id, sentence, P for every diagnosis that is not listed, { diagnosis: P }, weight, source keys) */
const f = (id, t, d, lk, w, src) => { F[id] = Object.assign({ t, d, lk }, w === 1 ? {} : { w }, src ? { src: src.split(" ").map(k => `[@${k}]`).join("") } : {}); };

/* ---------- history */
f("visual_first", "Vision failed first, while two eye doctors found healthy eyes", .03, { cjd: .24, pca: .85, dlb: .12, caari: .1, pcnsl: .06, ad: .04, ftd: .02 }, B, "Yang2022");
f("subacute_3mo", "From independent to daily help within three months", .1, { cjd: .55, ad: .02, pca: .02, dlb: .04, ftd: .03, vasc: .05, ae: .5, para: .5, sreat: .45, pcnsl: .4, glio: .35, ncse: .5, wern: .6, b12: .05, metab: .2, hsv: .8, cnsv: .35, nph: .02, tox: .5, depr: .05, delir: .8, oprion: .3, caari: .5 }, B);
f("seq_progress", "A new loss every week or two, without a plateau", .06, { cjd: .7, ad: .01, pca: .05, dlb: .03, ftd: .03, vasc: .15, ae: .35, para: .35, pcnsl: .3, glio: .25, ncse: .3, wern: .4, davf: .15, sdh: .3, oprion: .45, caari: .3, delir: .4, hsv: .6, cnsv: .3 }, b);
f("moca_drop", "MoCA fell from 21 to 7 in four weeks", .08, { cjd: .5, ad: .01, pca: .02, dlb: .03, ftd: .02, vasc: .04, ae: .35, para: .35, sreat: .3, pcnsl: .3, ncse: .4, wern: .4, delir: .6, hsv: .6, tox: .35, oprion: .25, caari: .3, depr: .02, nph: .02 }, b, "MiyakawaLiu2022");
f("memory_spared", "Everyday memory held up better than vision and space", .35, { cjd: .5, pca: .8, dlb: .5, oprion: .45, ftd: .45, vasc: .45, delir: .2, ad: .15, ae: .15, wern: .1, hsv: .1 }, b);
f("cannot_draw", "An architect who cannot draw a stair, a cube or a clock", .12, { cjd: .5, pca: .85, dlb: .55, ad: .4, oprion: .4, delir: .35, vasc: .3, nph: .2, caari: .2, ae: .15, depr: .04 }, b);
f("alexia", "Reads letters and no words", .04, { cjd: .35, pca: .7, ad: .06, vasc: .06, dlb: .05 }, b);
f("topo_disorient", "Lost in his own kitchen", .1, { cjd: .45, pca: .6, ad: .5, dlb: .3, vasc: .15, delir: .25, depr: .03 }, b);
f("dressing_apraxia", "Puts the jacket on upside down", .06, { cjd: .5, pca: .6, ad: .25, dlb: .12, vasc: .12, ftd: .05, delir: .1 }, b);
f("no_fluctuation", "The same all day, without clear and cloudy hours", .85, { ad: .95, pca: .95, sdh: .6, ae: .55, tox: .5, sreat: .45, ncse: .4, dlb: .3, metab: .3, delir: .08 }, b);
f("jerks_hx", "Family, nurse and paramedics saw him jerk and jump", .05, { cjd: .75, ad: .15, pca: .1, dlb: .25, ae: .25, hsv: .1, ncse: .3, metab: .25, tox: .3, delir: .15, oprion: .8, caari: .1 }, B, "Sun2022");
f("jerks_before_drug", "The first jerk came three days before the first donepezil tablet", .05, { cjd: .55, oprion: .5, sreat: .3, ae: .2, dlb: .15, metab: .15, tox: .08, ad: .07, delir: .04 }, b);
f("no_fbds", "No brief pulling of an arm and the face", .97, { ncse: .9, ae: .65 }, b);
f("no_seizure", "No seizures", .85, { cjd: .9, ae: .35, ncse: .25, hsv: .3, caari: .6, vasc: .7, glio: .6, pcnsl: .7, sreat: .5 }, B, "Wieser2006");
f("gait_hx", "Staggers for two weeks, then falls", .15, { cjd: .7, ad: .1, pca: .1, dlb: .35, ftd: .1, vasc: .4, nph: .9, ae: .4, para: .5, wern: .8, tox: .5, sdh: .3, pcnsl: .4, depr: .05, davf: .3 }, B, "Feng2021");
f("hallucinations", "Sees quiet people in the corner", .08, { cjd: .3, dlb: .75, ad: .12, pca: .25, delir: .6, ae: .2, tox: .3, vasc: .05, hsv: .15, caari: .15, depr: .03 }, B);
f("psych_prodrome", "Short temper, then anxiety, in the first weeks", .25, { cjd: .35, depr: .95, ftd: .6, ae: .6, dlb: .4, para: .5, sreat: .55, delir: .3 }, B);
f("no_behavior_change", "Manners and character are the old ones", .85, { depr: .7, ae: .6, ftd: .15 }, b);
f("no_rbd", "Never acted out his dreams", .92, { ae: .85, dlb: .3 }, b);
f("afebrile", "No fever, headache, rash or stiff neck", .95, { cjd: .97, hsv: .35, infchr: .6, cnsv: .6, pcnsl: .85, ae: .8 }, B);
f("no_cancer_sx", "No sweats, cough or lumps; he loses weight because he cannot find his food", .9, { pcnsl: .8, infchr: .8, para: .5 }, b);
f("no_incontinence", "Continent", .88, { cjd: .85, nph: .15, ftd: .7, vasc: .7 }, B);
f("no_davf_signs", "No whooshing in the ear, no bruit over the skull", .96, { davf: .5 }, b);
f("no_head_injury", "No blow to the head, no blood thinner", .9, { sdh: .4 }, b);
f("no_toxin_hx", "No bismuth, lithium, metals or gas, no serotonin toxicity", .93, { tox: .25 }, b);
f("low_alcohol", "Two glasses of wine a week", .88, { wern: .3, metab: .65, tox: .7, sdh: .7 }, B);
f("htn", "Treated high blood pressure", .4, { cjd: .45, vasc: .85, caari: .6, davf: .3, sdh: .5 }, B);
f("no_exposure", "No graft, no growth hormone, no brain or eye surgery", .97, { oprion: .2 }, B);
f("no_fhx", "No dementia in the family", .85, { cjd: .98, ad: .7, ftd: .6, oprion: .03, pca: .8 }, B);
f("hunter", "Hunts deer and eats the venison: tells you nothing", .1, { cjd: .12 }, B, "Race2018");
f("old_mri_neg", "MRI report five weeks ago: mild volume loss, nothing about diffusion", .7, { cjd: .53, ad: .85, pca: .75, dlb: .85, ftd: .6, vasc: .25, ae: .5, hsv: .15, pcnsl: .15, glio: .2, caari: .3, sdh: .05, nph: .2, davf: .4 }, .4, "Carswell2012");
f("ptau217_high", "Plasma p-tau217 raised", .2, { cjd: .75, oprion: .5, ad: .92, pca: .9, dlb: .45, ftd: .1 }, 0.8, "Ashton2024 Coysh2026");

/* ---------- examination */
f("arousal_ok", "Awake, polite and steady for more than an hour", .85, { cjd: .9, ad: .98, pca: .98, ftd: .95, depr: .98, delir: .15, ncse: .35, hsv: .45, metab: .35, wern: .5, tox: .5 }, B);
f("moca_low", "MoCA 7 of 30", .2, { cjd: .55, ad: .08, pca: .1, dlb: .15, ftd: .1, vasc: .12, delir: .7, ae: .3, hsv: .5, ncse: .5, depr: .03, nph: .1, wern: .4, sdh: .15 }, B);
f("not_depressed", "Anxious, with his humor intact, and not depressed", .88, { depr: .06 }, B);
f("simultan", "Sees one object at a time", .04, { cjd: .35, pca: .9, dlb: .1, caari: .1, vasc: .08, pcnsl: .05, ad: .03 }, B);
f("optic_ataxia", "Reaches past the pen, takes it when it touches his palm", .04, { cjd: .3, pca: .75, vasc: .08, dlb: .06, ad: .02 }, b);
f("cant_find_handle", "Stands before the door and cannot find the handle", .05, { cjd: .35, pca: .8, dlb: .12, vasc: .1, caari: .1 }, b);
f("fields_unreliable", "Visual fields cannot be tested, at the eye clinic and here", .08, { cjd: .45, pca: .6, vasc: .25, pcnsl: .1, davf: .1, ad: .06, dlb: .1, hsv: .05 }, b);
f("visual_agnosia", "Names things by touch and sound, not by sight", .04, { cjd: .25, pca: .5, oprion: .15, dlb: .1, ad: .08, vasc: .08, caari: .08 }, b);
f("left_parietal", "Finger, left-right and number trouble; misses the right side when both are touched", .06, { cjd: .35, pca: .6, ad: .2, oprion: .2, vasc: .15, caari: .15, glio: .12, pcnsl: .12, dlb: .08 }, b);
f("normal_eom", "Normal pupils, eye movements and discs", .9, { wern: .2, pcnsl: .7, davf: .6, sdh: .8 }, B);
f("spont_myoclonus", "Eleven small jerks in two minutes at rest", .05, { cjd: .7, ad: .1, pca: .08, dlb: .2, ae: .2, metab: .25, tox: .3, ncse: .25, delir: .12, oprion: .75 }, b, "Feng2021");
f("startle_myoclonus", "The whole body jerks at a hand clap, five times out of five", .05, { cjd: .55, ad: .03, dlb: .08, ae: .1, metab: .2, tox: .15, ncse: .1, hsv: .02, wern: .02, oprion: .6 }, B);
f("no_asterixis", "No flapping of the hands", .92, { metab: .3, tox: .5 }, B);
f("no_parkinsonism", "No slowness, no cogwheel stiffness", .8, { cjd: .55, dlb: .1, ftd: .6, vasc: .5, nph: .5, tox: .5 }, B);
f("no_orofacial", "No movements of the mouth or tongue", .95, { cjd: .92, ae: .55 }, B);
f("paratonia", "Resists when you move his limbs, more when you move them fast", .1, { cjd: .5, ad: .25, dlb: .2, ftd: .4, nph: .2, vasc: .3, delir: .15, depr: .02 }, B);
f("pyramidal", "Right plantar response up, brisk reflexes, right arm drifts", .15, { cjd: .45, ad: .12, pca: .08, dlb: .1, ftd: .3, vasc: .5, nph: .2, b12: .3, davf: .2, sdh: .2, pcnsl: .3, depr: .03 }, B);
f("frontal_release", "Grasps with the right hand; snout and palm-chin reflexes", .15, { cjd: .4, ftd: .6, oprion: .4, vasc: .35, nph: .35, dlb: .25, ad: .2 }, b);
f("no_dorsal_column", "Vibration and position sense normal", .88, { infchr: .7, tox: .7, b12: .35 }, b);
f("no_wasting", "No wasting, no twitching of muscles, full power", .98, { ftd: .75 }, b);
f("fn_pastpoint", "Left finger passes the target by 4 to 5 cm", .08, { cjd: .45, pca: .2, ad: .03, dlb: .05, wern: .5, tox: .45, para: .5, pcnsl: .3, ae: .2, vasc: .2 }, B);
f("ataxic_gait", "Wide, reeling gait; needs one person", .12, { cjd: .65, ad: .08, pca: .1, dlb: .3, nph: .85, vasc: .4, wern: .8, tox: .5, ae: .35, para: .5, pcnsl: .4, sdh: .3, depr: .03 }, b);
f("no_magnetic_gait", "The feet clear the floor, the arms swing", .95, { vasc: .75, nph: .15 }, b);
f("no_orthostasis", "Blood pressure holds when he stands", .85, { dlb: .5 }, b);
f("no_systemic_signs", "No goiter, nodes, rash or liver signs", .93, { pcnsl: .9, sreat: .85, cnsv: .75, infchr: .6, metab: .4 }, b);

/* ---------- blood and urine */
f("cbc_normal", "Normal blood count", .95, { b12: .55, pcnsl: .85, cnsv: .8, infchr: .85 }, .4);
f("cmp_normal", "Sodium, calcium, glucose, kidneys and liver normal", .9, { cjd: .92, metab: .12, ae: .6, hsv: .8, wern: .7, sreat: .75, depr: .95, tox: .7 }, .8);
f("ammonia_normal", "Ammonia normal", .95, { metab: .3 }, .8);
f("tsh_normal", "TSH normal", .93, { metab: .3, sreat: .85 }, .8);
f("b12_borderline", "B12 at the lower limit, methylmalonic acid slightly raised", .15, { b12: .9, tox: .12 }, .6);
f("thiamine_lownormal", "Thiamine low normal, drawn before the first dose", .88, { wern: .4 }, .8);
f("thiamine_no_effect", "No change after nine doses of thiamine", .97, { wern: .35 }, .8);
f("esr_normal", "ESR and CRP normal", .88, { cjd: .9, cnsv: .45, pcnsl: .8, ae: .85, para: .8 }, .6);
f("ana_1_80", "ANA 1:80, as in one person in seven", .14, { cnsv: .5, ae: .25, sreat: .3, pcnsl: .15 }, .4, "Satoh2012");
f("tpo_weak", "TPO antibodies weakly positive, as in one person in nine", .113, { sreat: .95, ae: .3, para: .25 }, .4, "Hollowell2002");
f("hiv_syph_neg", "HIV and syphilis tests negative", .98, { infchr: .05 }, .8);
f("whipple_neg", "Whipple PCR negative", .99, { infchr: .3 }, .4, "Mecklenburg2023");
f("li_neg", "No lithium in the blood", .98, { tox: .7 }, .6);
f("bismuth_neg", "No bismuth in the blood", .98, { tox: .6 }, .6);
f("metals_neg", "Arsenic, lead, mercury and cadmium not raised", .97, { tox: .65 }, .6);
f("uds_neg", "No alcohol and no drugs of abuse", .98, { tox: .75, delir: .9 }, .6);
f("serum_ab_neg", "Neural antibodies negative in the serum", .95, { ae: .15, para: .2, sreat: .9 }, .8);
f("lgi1_neg", "LGI1 and CASPR2 antibodies negative", .98, { ae: .5 }, .4);
f("pnp_neg", "Paraneoplastic antibodies negative", .97, { para: .25, ae: .95 }, .4);
f("single_ab_neg", "One more neural antibody negative", .98, { ae: .85, para: .92 }, .4);
f("nfl_high", "Neurofilament light very high: nerve cells are dying fast", .4, { cjd: .95, ad: .35, dlb: .35, ftd: .8, ae: .5, vasc: .5, pcnsl: .6, depr: .05, oprion: .9 }, .5, "Coysh2026");
f("prnp_neg", "No variant in the prion protein gene", .98, { cjd: .99, oprion: .06 }, 1);

/* ---------- spinal fluid */
f("csf_pressure_normal", "Opening pressure normal", .95, { davf: .6, infchr: .8, pcnsl: .85, sdh: .8 }, .4);
f("csf_cells_normal", "One white cell in the spinal fluid", .9, { cjd: .97, ad: .97, ae: .5, hsv: .15, infchr: .3, cnsv: .35, pcnsl: .4, para: .5, sreat: .6 }, .8);
f("csf_protein_54", "Spinal fluid protein 54, just above the limit", .8, { cjd: .85, ad: .9, hsv: .25, pcnsl: .3, cnsv: .3, ae: .6, infchr: .3, sreat: .4, para: .5 }, .4);
f("csf_glu_normal", "Sugar and lactate normal in the spinal fluid", .97, { infchr: .75, pcnsl: .8 }, .4);
f("hsv_neg", "Virus PCR negative in the spinal fluid", .99, { hsv: .03 }, .8);
f("csf_no_bands", "No oligoclonal bands, IgG index normal", .93, { ae: .75, infchr: .4, cnsv: .6, pcnsl: .75, sreat: .75, para: .6 }, .4);
f("csf_cyto_neg", "No tumor cells in the spinal fluid", .99, { pcnsl: .75 }, .4);
f("csf_lymph_neg", "Lymphoma marker negative in the spinal fluid", .98, { pcnsl: .3 }, .4);
f("csf_ab_neg", "Neural antibodies negative in the spinal fluid", .97, { cjd: .95, ae: .08, para: .15 }, .8);
f("abeta_normal", "Amyloid in the spinal fluid low normal", .85, { cjd: .62, ad: .15, pca: .15, dlb: .65, ftd: .88 }, .5, "Lattanzio2017");
f("asyn_neg", "Alpha-synuclein seeding test negative", .95, { dlb: .05 }, .6, "Rossi2020");
f("csf_1433", "14-3-3 protein positive", .08, { cjd: .85, ad: .1, ftd: .06, vasc: .25, hsv: .3, ae: .2, ncse: .25, pcnsl: .25, cnsv: .2, para: .2, sreat: .15, metab: .1, caari: .2, oprion: .75 }, 0.2, "Collins2006 Stoeck2012");
f("csf_ttau_high", "Total tau 6,120 pg/mL, five times the limit", .08, { cjd: .9, ad: .15, pca: .12, dlb: .1, vasc: .3, hsv: .4, ae: .2, ncse: .25, pcnsl: .25, cnsv: .2, caari: .2, oprion: .8 }, 0.2, "AbuRumeileh2019 Hamlin2012");
f("rtquic_pos", "RT-QuIC positive: misfolded prion protein in the spinal fluid", .015, { cjd: .92, oprion: .75 }, 1.4, "Rhoads2020 Watson2022");

/* ---------- scans, EEG, tissue, treatment trials */
f("ct_neg", "CT without blood, mass or wide ventricles", .95, { sdh: .03, nph: .1, pcnsl: .6, glio: .7, vasc: .75, hsv: .7, davf: .8 }, .6);
f("old_dwi_faint", "The old diffusion images show a faint bright line in the left parieto-occipital cortex", .03, { cjd: .6, oprion: .5, ncse: .2, vasc: .15, hsv: .1, pcnsl: .1, ae: .04 }, .6);
f("dwi_positive", "Diffusion bright in the cortical ribbon and in both striata", .03, { cjd: .92, ncse: .3, hsv: .6, ae: .06, pcnsl: .25, metab: .12, vasc: .35, cnsv: .3, caari: .1, glio: .05, sreat: .05, tox: .1, wern: .08, davf: .15, oprion: .85, delir: .02 }, 1.1, "Bizzi2020 Vitali2011");
f("adc_low", "ADC low in the same places", .02, { cjd: .9, ncse: .3, hsv: .55, vasc: .3, pcnsl: .25, metab: .1, oprion: .8 }, .2, "Vitali2011");
f("sparing_motor", "The strip around the central sulcus is spared", .03, { cjd: .6, oprion: .5, hsv: .05, ae: .02 }, .2, "Vitali2011");
f("no_enhance", "Nothing enhances", .9, { cjd: .95, pcnsl: .1, hsv: .3, cnsv: .35, ae: .8, vasc: .5, glio: .7, sreat: .7 }, .6);
f("vessels_normal", "Arteries and veins normal", .95, { davf: .08, cnsv: .5, vasc: .7 }, .6);
f("fdg_post", "Low metabolism at the back of both hemispheres", .03, { cjd: .45, pca: .5, ad: .15, dlb: .5, vasc: .08, oprion: .4 }, .4);
f("amyloid_neg", "Amyloid PET negative", .78, { cjd: .75, ad: .1, pca: .06, dlb: .5, ftd: .85 }, .8, "Chapleau2024 Jansen2015");
f("dat_normal", "Dopamine transporter scan normal", .93, { dlb: .2 }, .6);
f("ct_cap_clean", "No tumor in the chest, abdomen or pelvis", .93, { para: .15, pcnsl: .85, ae: .75, glio: .95 }, .6);
f("eeg_slow_sharp", "EEG slow, with sharp waves on both sides", .5, { cjd: .85, ad: .35, pca: .3, dlb: .9, ae: .85, ncse: .9, hsv: .9, metab: .95, tox: .8, delir: .95, depr: .03, nph: .2 }, .4);
f("eeg_no_seizure", "No seizure on the EEG", .98, { ncse: .05, hsv: .75, ae: .85 }, .8);
f("no_pswc_early", "No periodic complexes on the first EEG", .95, { cjd: .45, oprion: .6, ncse: .65, hsv: .8, metab: .75, tox: .75, ae: .88 }, .3);
f("pswc", "Periodic sharp wave complexes, one per second", .05, { cjd: .64, ad: .06, ncse: .35, hsv: .2, metab: .25, tox: .25, ae: .12, oprion: .4, delir: .1 }, 0.5, "Steinhoff2004");
f("vep_large", "Visual evoked potentials far too large", .05, { cjd: .45, oprion: .4, metab: .1, ncse: .15 }, .3);
f("myoclonus_persist", "The jerks go on after donepezil and trazodone were stopped", .3, { cjd: .75, oprion: .75, delir: .25, ad: .4, dlb: .4 }, 0.3);
f("no_improve_drugs", "Fewer jerks on two drugs, thinking still falling", .5, { cjd: .8, oprion: .8, delir: .3, metab: .3, ncse: .4 }, 0.3);
f("steroid_no_effect", "No improvement after five days of methylprednisolone", .97, { ae: .45, sreat: .15, pcnsl: .55, cnsv: .5, caari: .4, para: .85 }, .6, "Flanagan2010");
f("biopsy_pos", "Abnormal prion protein in the biopsy", .002, { cjd: .99, oprion: .9 }, 2);
f("autopsy_pos", "Brain examined: type MM1, no gene variant", .002, { cjd: .99, oprion: .05 }, 3);

CASEPACK({ id: "rpd", bayes: {
  truth: "cjd", framing: "ad", alpha: 0.3,
  context: "A 66-year-old man admitted from home to a medical floor, sent with an outside label of Alzheimer disease and worse since donepezil was started; nothing else is known",
  cats: [
    { id: "degen", name: "Degenerative", short: "Degenerative" },
    { id: "prion", name: "Prion", short: "Prion" },
    { id: "immune", name: "Autoimmune, inflammatory", short: "Autoimmune" },
    { id: "infx", name: "Infection", short: "Infection" },
    { id: "neo", name: "Tumor", short: "Tumor" },
    { id: "vasc", name: "Vascular, structural", short: "Vascular" },
    { id: "metab", name: "Toxic, metabolic, vitamins", short: "Toxic/metab." },
    { id: "state", name: "Delirium, seizure, mood", short: "Delirium, mood" }
  ],
  hyps: [
    { id: "ad", name: "Alzheimer disease", cat: "degen", prior: .3, src: "[@Satyadev2026]" },
    { id: "cjd", name: "Creutzfeldt-Jakob disease, sporadic", short: "CJD, sporadic", cat: "prion", prior: .15, src: "[@Satyadev2026][@CubasGuillen2025]" },
    { id: "delir", name: "Delirium (drugs, sleep loss, illness)", short: "Delirium", cat: "state", prior: .07 },
    { id: "dlb", name: "Lewy body dementia", cat: "degen", prior: .06, src: "[@Josephs2009]" },
    { id: "ae", name: "Autoimmune encephalitis (LGI1, CASPR2, NMDA receptor)", cat: "immune", prior: .06, src: "[@CubasGuillen2025]" },
    { id: "pca", name: "Posterior cortical atrophy", cat: "degen", prior: .04 },
    { id: "ftd", name: "Frontotemporal dementia", cat: "degen", prior: .04, src: "[@Josephs2009]" },
    { id: "vasc", name: "Vascular dementia, many small strokes", short: "Vascular dementia", cat: "vasc", prior: .04, src: "[@Papageorgiou2009]" },
    { id: "pcnsl", name: "Lymphoma of the brain", cat: "neo", prior: .03, src: "[@Chitravas2011]" },
    { id: "para", name: "Paraneoplastic encephalitis", cat: "immune", prior: .02 },
    { id: "sreat", name: "Steroid-responsive encephalopathy with thyroid antibodies", short: "Thyroid-antibody enceph.", cat: "immune", prior: .02 },
    { id: "ncse", name: "Nonconvulsive status epilepticus", cat: "state", prior: .015 },
    { id: "depr", name: "Depression that looks like dementia", short: "Depression", cat: "state", prior: .015, src: "[@Paterson2012]" },
    { id: "b12", name: "Vitamin B12 deficiency", cat: "metab", prior: .015 },
    { id: "cnsv", name: "Vasculitis of the brain", cat: "immune", prior: .015, src: "[@Paterson2012]" },
    { id: "oprion", name: "Prion disease, inherited or acquired", short: "Inherited prion disease", cat: "prion", prior: .015 },
    { id: "glio", name: "Diffuse glioma", cat: "neo", prior: .01 },
    { id: "wern", name: "Wernicke encephalopathy", cat: "metab", prior: .01 },
    { id: "metab", name: "Liver, kidney or thyroid failure", cat: "metab", prior: .01, src: "[@Chitravas2011]" },
    { id: "infchr", name: "Syphilis, HIV, Whipple disease", cat: "infx", prior: .01, src: "[@Chitravas2011]" },
    { id: "davf", name: "Dural arteriovenous fistula", cat: "vasc", prior: .01 },
    { id: "sdh", name: "Chronic subdural hematoma", cat: "vasc", prior: .01 },
    { id: "nph", name: "Normal pressure hydrocephalus", cat: "vasc", prior: .01 },
    { id: "tox", name: "Poisoning (bismuth, lithium, metals)", cat: "metab", prior: .01 },
    { id: "caari", name: "Inflammation around amyloid in the vessels", short: "Amyloid angiitis", cat: "immune", prior: .01 },
    { id: "hsv", name: "Herpes and other viral encephalitis", cat: "infx", prior: .005 }
  ],
  feats: F
} });
})();
