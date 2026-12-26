/* The reasoning engine of the INO case. Priors and published accuracies: dossiers/ino.md, sections 3 and 4. Findings without src are teaching estimates.
   Findings of one scan, and the five findings that come from the one lesion in her neck, are not independent: they carry w < 1. mask: until the diagnosis is on the slide, the panel shows groups and no names. */
CASEPACK({ id: "ino",

bayes: {
  truth: "ms", framing: "iih",
  alpha: 0.4,
  context: "A 29-year-old woman with five days of horizontal double vision, worse on left gaze, and a new headache, framed by the emergency department as a sixth nerve palsy",
  cats: [
    { id: "demy", name: "CNS demyelinating", short: "Demyelinating" },
    { id: "vasc", name: "Vascular", short: "Vascular" },
    { id: "icp", name: "Raised ICP / venous", short: "ICP / venous" },
    { id: "nmj", name: "Nerve, NMJ, orbit", short: "Nerve/NMJ/orbit" },
    { id: "infx", name: "Infectious", short: "Infectious" },
    { id: "neo", name: "Neoplastic", short: "Neoplastic" },
    { id: "sys", name: "Systemic inflammatory", short: "Systemic" },
    { id: "metab", name: "Toxic / metabolic", short: "Toxic/metab." },
    { id: "benign", name: "Benign / functional", short: "Benign/functional" }
  ],
  hyps: [
    { id: "ms", name: "Multiple sclerosis (first attack)", short: "Multiple sclerosis", cat: "demy", prior: 0.105, src: "[@LangerGould2013]" },
    { id: "nmosd", name: "AQP4-IgG NMOSD", short: "NMOSD", cat: "demy", prior: 0.015, src: "[@Lee2025]" },
    { id: "mogad", name: "MOG antibody–associated disease", short: "MOGAD", cat: "demy", prior: 0.015 },
    { id: "stroke", name: "Brainstem infarct (small vessel or embolic)", short: "Brainstem infarct", cat: "vasc", prior: 0.045 },
    { id: "vad", name: "Vertebral artery dissection with brainstem ischemia", short: "Vertebral dissection", cat: "vasc", prior: 0.03 },
    { id: "cav", name: "Cavernous malformation or other bleed", short: "Cavernoma or bleed", cat: "vasc", prior: 0.03 },
    { id: "cvst", name: "Cerebral venous sinus thrombosis", short: "Venous sinus clot", cat: "icp", prior: 0.05, src: "[@Dentali2006]" },
    { id: "iih", name: "Idiopathic intracranial hypertension (sixth nerve palsy)", short: "Raised pressure (IIH)", cat: "icp", prior: 0.11 },
    { id: "mg", name: "Ocular myasthenia gravis (pseudo-INO)", short: "Ocular myasthenia", cat: "nmj", prior: 0.1 },
    { id: "mfs", name: "Miller Fisher syndrome", short: "Miller Fisher", cat: "nmj", prior: 0.02 },
    { id: "cn6", name: "Isolated sixth nerve palsy (idiopathic, post-viral)", short: "Sixth nerve palsy", cat: "nmj", prior: 0.085, src: "[@Patel2004]" },
    { id: "ted", name: "Thyroid eye disease", short: "Thyroid eye disease", cat: "nmj", prior: 0.03 },
    { id: "orbit", name: "Orbital inflammation or myositis", short: "Orbital inflammation", cat: "nmj", prior: 0.03 },
    { id: "lyme", name: "Lyme neuroborreliosis", short: "Lyme", cat: "infx", prior: 0.02 },
    { id: "infother", name: "Other CNS infection (syphilis, HIV, Listeria, TB)", short: "Other infection", cat: "infx", prior: 0.015 },
    { id: "tumor", name: "Brainstem or skull-base tumor, CNS lymphoma", short: "Tumor or lymphoma", cat: "neo", prior: 0.045 },
    { id: "sarcoid", name: "Neurosarcoidosis", short: "Sarcoidosis", cat: "sys", prior: 0.02 },
    { id: "sysother", name: "SLE, Sjögren, Behçet or other vasculitis", short: "Lupus, Behçet, others", cat: "sys", prior: 0.02 },
    { id: "wernicke", name: "Wernicke encephalopathy", short: "Wernicke", cat: "metab", prior: 0.01 },
    { id: "toxic", name: "Drug or toxin effect", short: "Drug or toxin", cat: "metab", prior: 0.02 },
    { id: "phoria", name: "Decompensated phoria / convergence insufficiency", short: "Decompensated phoria", cat: "benign", prior: 0.1 },
    { id: "functional", name: "Functional (convergence spasm)", short: "Functional", cat: "benign", prior: 0.05 },
    { id: "migraine", name: "Migraine-related ophthalmoplegia", short: "Migraine-related", cat: "benign", prior: 0.035 }
  ],
  feats: {
    dipl_by_direction: {
      t: "Double by direction, not by distance; reading is single", d: 0.6,
      lk: { ms: 0.75, nmosd: 0.7, mogad: 0.7, stroke: 0.75, vad: 0.75, cav: 0.75, cn6: 0.5, iih: 0.45, cvst: 0.5, phoria: 0.15, functional: 0.3, mg: 0.45, ted: 0.5, orbit: 0.6 }
    },
    osc_left: {
      t: "The picture trembles for a moment at the far left", d: 0.06, w: 0.5,
      lk: { ms: 0.3, nmosd: 0.3, mogad: 0.25, stroke: 0.35, vad: 0.35, cav: 0.35, tumor: 0.25, sarcoid: 0.2, sysother: 0.2, infother: 0.2, wernicke: 0.3, toxic: 0.3, mfs: 0.1, mg: 0.08, functional: 0.08 }
    },
    no_childhood_squint: { t: "No squint as a child; eyes straight in old photographs", d: 0.95, lk: { phoria: 0.4 } },
    no_aura: { t: "Migraines without any neurological sign, then or now", d: 0.92, lk: { migraine: 0.35 } },
    no_uhthoff: { t: "Heat and exertion change nothing", d: 0.95, src: "[@Davis2008]", lk: { ms: 0.7, nmosd: 0.75, mogad: 0.85, mg: 0.8 } },
    no_bladder: { t: "Bladder, bowel and sacral sensation normal", d: 0.88, lk: { ms: 0.75, nmosd: 0.5, mogad: 0.5, tumor: 0.65, infother: 0.75, sarcoid: 0.75 } },
    no_tox_drugs: { t: "No drug or substance that raises pressure or stops eye movements", d: 0.97, lk: { iih: 0.85, toxic: 0.3 } },
    mono_hx: { t: "Mononucleosis at 17", d: 0.1, src: "[@Handel2010]", lk: { ms: 0.2 } },
    no_clot_risk: { t: "No long trip, swollen leg, dehydration or pregnancy", d: 0.95, lk: { cvst: 0.75 } },
    no_horner: { t: "No Horner sign", d: 0.98, lk: { vad: 0.75, stroke: 0.88 } },
    ice_neg: { t: "Ice changes nothing (no droopy lid)", d: 0.97, w: 0.5, src: "[@Golnik1999]", lk: { mg: 0.45 } },
    orbic_strong: { t: "Strong lid closure", d: 0.97, lk: { mg: 0.5, mfs: 0.7 } },
    no_lid_twitch: { t: "No lid twitch on looking back up", d: 0.95, w: 0.5, src: "[@Pietris2023]", lk: { mg: 0.5 } },
    no_limb_fatigue: { t: "Shoulders and neck keep their strength with use", d: 0.97, lk: { mg: 0.8, mfs: 0.75 } },
    rns_normal: { t: "Repetitive nerve stimulation normal", d: 0.98, lk: { mg: 0.7 } },
    sfemg_normal: { t: "Single-fiber EMG normal", d: 0.92, lk: { mg: 0.1, mfs: 0.6 } },
    onsd_normal: { t: "Optic nerve sheaths of normal width", d: 0.95, w: 0.5, lk: { iih: 0.2, cvst: 0.5, tumor: 0.8 } },
    ddimer_normal: { t: "D-dimer normal", d: 0.85, src: "[@Dentali2012]", lk: { cvst: 0.1, vad: 0.75, tumor: 0.7, infother: 0.6 } },
    trab_neg: { t: "TSH receptor antibodies negative", d: 0.98, lk: { ted: 0.15 } },
    mrz_pos: { t: "Antibodies against measles and zoster made in the nervous system", d: 0.03, w: 0.4, src: "[@Jarius2017]", lk: { ms: 0.63, nmosd: 0.04, mogad: 0.04, sysother: 0.06, infother: 0.05, lyme: 0.05 } },
    binoc_horiz_left: {
      t: "Binocular horizontal diplopia, worst on left gaze", d: 0.5,
      lk: {
        ms: 0.6, stroke: 0.55, vad: 0.55, cav: 0.5, cvst: 0.5, iih: 0.55, mg: 0.5, mfs: 0.35, cn6: 0.75, ted: 0.3, orbit: 0.4, phoria: 0.25, functional: 0.3,
        migraine: 0.3, wernicke: 0.3, toxic: 0.35, tumor: 0.45, nmosd: 0.45, mogad: 0.4, lyme: 0.4, infother: 0.35, sarcoid: 0.4, sysother: 0.35
      }
    },
    subacute_days: {
      t: "Noticed on waking, settled over a day or two, then stable", d: 0.35,
      lk: {
        ms: 0.5, nmosd: 0.45, mogad: 0.4, stroke: 0.45, vad: 0.45, cav: 0.4, cvst: 0.35, iih: 0.3, mg: 0.25, mfs: 0.3, cn6: 0.5, ted: 0.15, orbit: 0.35, lyme: 0.35,
        infother: 0.25, tumor: 0.15, sarcoid: 0.25, sysother: 0.3, wernicke: 0.25, toxic: 0.35, phoria: 0.3, functional: 0.4, migraine: 0.35
      }
    },
    no_fatigability: { t: "No fluctuation, fatigability, ptosis or bulbar symptoms", d: 0.85, lk: { mg: 0.25, mfs: 0.6 } },
    ha_nonpositional: {
      t: "New dull occipital headache, no raised-pressure features", d: 0.4,
      lk: {
        iih: 0.3, cvst: 0.4, vad: 0.6, migraine: 0.6, ms: 0.35, tumor: 0.4, cav: 0.5, stroke: 0.35, functional: 0.4, phoria: 0.4, mg: 0.25, cn6: 0.45, sarcoid: 0.4,
        lyme: 0.45, infother: 0.45
      }
    },
    no_icp_sx: { t: "No pulsatile tinnitus, obscurations or vomiting; stable weight", d: 0.8, lk: { iih: 0.25, cvst: 0.45, tumor: 0.6 } },
    neck_strain: { t: "Left neck soreness after lifting boxes 10 days ago", d: 0.15, lk: { vad: 0.55, stroke: 0.2 } },
    no_visual_loss: {
      t: "No vision loss, eye pain or color change", d: 0.85,
      lk: { nmosd: 0.55, mogad: 0.6, iih: 0.6, cvst: 0.7, ms: 0.8, tumor: 0.75, sarcoid: 0.7, orbit: 0.7, ted: 0.75 }
    },
    no_new_deficits: {
      t: "No weakness, numbness, vertigo, bulbar or bladder symptoms now", d: 0.6,
      lk: {
        stroke: 0.35, vad: 0.35, cav: 0.45, ms: 0.55, nmosd: 0.4, mogad: 0.4, tumor: 0.4, wernicke: 0.3, mfs: 0.15, infother: 0.4, cn6: 0.85, iih: 0.8, mg: 0.6,
        phoria: 0.9, functional: 0.6, ted: 0.9, orbit: 0.9, migraine: 0.7
      }
    },
    lhermitte_hx: {
      t: "Months of electric sensations on neck flexion (Lhermitte)", d: 0.05, w: 0.6, src: "[@AlAraji2005]",
      lk: { ms: 0.2, nmosd: 0.12, mogad: 0.1, sarcoid: 0.07, sysother: 0.06, tumor: 0.07, infother: 0.06, cav: 0.06, functional: 0.06 }
    },
    prior_hand_episode: {
      t: "Prior 3-week episode of whole-hand numbness and clumsiness, resolved", d: 0.1, w: 0.6,
      lk: { ms: 0.25, nmosd: 0.13, mogad: 0.1, sysother: 0.1, sarcoid: 0.1, functional: 0.12, stroke: 0.1, vad: 0.08, cav: 0.12, migraine: 0.12, tumor: 0.09 }
    },
    no_enceph: { t: "No encephalopathy or seizures", d: 0.9, lk: { mogad: 0.75, wernicke: 0.4, toxic: 0.6, infother: 0.6, cvst: 0.75, tumor: 0.8, sysother: 0.8 } },
    no_ted_sx: { t: "No proptosis, gritty eyes or thyroid symptoms", d: 0.9, lk: { ted: 0.3, orbit: 0.6 } },
    lyme_area_no_rash: { t: "Lives in an endemic area; no tick bite or rash recalled", d: 0.9, lk: { lyme: 0.6 } },
    no_recent_infx: { t: "No fever or recent infection", d: 0.85, lk: { mfs: 0.35, infother: 0.5, lyme: 0.7, mogad: 0.6, cn6: 0.7, sysother: 0.8 } },
    no_systemic: { t: "No fevers, weight loss, rash or arthritis", d: 0.85, lk: { sarcoid: 0.55, sysother: 0.45, tumor: 0.75, infother: 0.6, lyme: 0.6 } },
    ocp: { t: "Combined oral contraceptive", d: 0.3, src: "[@Dentali2006]", lk: { cvst: 0.6, stroke: 0.4, vad: 0.32 } },
    smoker: { t: "Smoker, 4 pack-years", d: 0.15, lk: { stroke: 0.3, vad: 0.18, ms: 0.22, cvst: 0.2 } },
    migraine_hx: { t: "Migraine without aura since adolescence", d: 0.15, lk: { migraine: 0.85, vad: 0.25, stroke: 0.22, ms: 0.2 } },
    fhx_autoimm: { t: "Family history of autoimmune disease", d: 0.2, lk: { sysother: 0.3, ms: 0.25, nmosd: 0.25 } },
    no_papilledema: { t: "No papilledema; venous pulsations present", d: 0.95, lk: { iih: 0.08, cvst: 0.6, tumor: 0.8 } },
    afferent_normal: { t: "Normal acuity, color, fields and pupils", d: 0.95, lk: { nmosd: 0.75, mogad: 0.75, ms: 0.9, iih: 0.85, sarcoid: 0.85, ted: 0.9, orbit: 0.85, tumor: 0.85 } },
    no_fatigable_ptosis: { t: "No ptosis or fatigable lid signs", d: 0.95, lk: { mg: 0.4, mfs: 0.7 } },
    skew_small: {
      t: "Small right hypertropia (skew deviation)", d: 0.06, src: "[@Brandt1994 @Dieterich1993]",
      lk: {
        ms: 0.3, nmosd: 0.25, mogad: 0.25, stroke: 0.4, vad: 0.35, cav: 0.35, tumor: 0.25, wernicke: 0.2, infother: 0.15, lyme: 0.08, sarcoid: 0.15, sysother: 0.15,
        mg: 0.15, mfs: 0.15, cn6: 0.05, ted: 0.2, orbit: 0.15, phoria: 0.06, functional: 0.03, iih: 0.06, cvst: 0.06, migraine: 0.04, toxic: 0.1
      }
    },
    ino_right: {
      t: "Right eye slow and short turning in, left eye beating as it turns out", d: 0.02, src: "[@Keane2005 @NijBijvank2019]",
      lk: {
        ms: 0.25, nmosd: 0.25, mogad: 0.2, stroke: 0.45, vad: 0.4, cav: 0.4, tumor: 0.2, sarcoid: 0.15, sysother: 0.15, infother: 0.15, wernicke: 0.15, toxic: 0.1, lyme: 0.08, mg: 0.08,
        mfs: 0.08, cn6: 0.01, iih: 0.01, cvst: 0.01, ted: 0.02, orbit: 0.03, phoria: 0.01, functional: 0.01, migraine: 0.01
      }
    },
    left_abduction_full: { t: "Left eye abducts fully and fast: no sixth nerve palsy", d: 0.95, lk: { cn6: 0.03, iih: 0.3, cvst: 0.35, mg: 0.6, ted: 0.7, orbit: 0.6, mfs: 0.4, tumor: 0.7 } },
    conv_intact: { t: "Convergence intact", d: 0.8, src: "[@Gamlin1989]", lk: { mg: 0.6, functional: 0.3, phoria: 0.4, ms: 0.85, stroke: 0.75, wernicke: 0.6, mfs: 0.4 } },
    no_other_nyst: { t: "No primary-position, vertical or gaze-evoked nystagmus", d: 0.75, lk: { wernicke: 0.2, toxic: 0.35, mfs: 0.5, stroke: 0.6, ms: 0.7 } },
    other_cn_normal: { t: "Other cranial nerves normal", d: 0.8, lk: { stroke: 0.55, vad: 0.55, cav: 0.6, tumor: 0.5, sarcoid: 0.55, lyme: 0.45, mfs: 0.5, infother: 0.6, nmosd: 0.6 } },
    umn_right: {
      t: "Right-sided upper motor neuron signs (Hoffmann, brisk reflexes)", d: 0.08, w: 0.7,
      lk: {
        ms: 0.4, nmosd: 0.3, mogad: 0.25, stroke: 0.15, vad: 0.18, cav: 0.12, tumor: 0.3, sarcoid: 0.25, sysother: 0.2, infother: 0.2, wernicke: 0.05, functional: 0.06,
        cvst: 0.12, iih: 0.04
      }
    },
    vib_right_toe: {
      t: "Reduced vibration at the right great toe", d: 0.08, w: 0.4,
      lk: {
        ms: 0.3, nmosd: 0.25, mogad: 0.2, sarcoid: 0.18, sysother: 0.14, infother: 0.18, tumor: 0.16, stroke: 0.12, vad: 0.12, cav: 0.12, wernicke: 0.1, toxic: 0.1,
        functional: 0.1
      }
    },
    lhermitte_exam: {
      t: "Lhermitte sign on passive neck flexion", d: 0.04, w: 0.3, src: "[@AlAraji2005]",
      lk: { ms: 0.25, nmosd: 0.18, mogad: 0.12, sarcoid: 0.09, sysother: 0.08, tumor: 0.09, infother: 0.07, cav: 0.07, functional: 0.05 }
    },
    coord_gait_normal: { t: "Normal coordination and gait", d: 0.8, lk: { mfs: 0.1, wernicke: 0.2, toxic: 0.5, stroke: 0.6, ms: 0.7, tumor: 0.6 } },
    no_meningismus: { t: "No meningismus", d: 0.95, lk: { infother: 0.6, lyme: 0.8 } },
    no_ted_signs: { t: "No proptosis, lid retraction or lag", d: 0.95, lk: { ted: 0.2, orbit: 0.5 } },
    ms_normal: { t: "Normal mental status", d: 0.95, lk: { wernicke: 0.4, toxic: 0.7, infother: 0.75, cvst: 0.85, mogad: 0.85, tumor: 0.85 } },
    cbc_normal: { t: "CBC normal", d: 0.9, lk: { infother: 0.7, sysother: 0.7, tumor: 0.85, sarcoid: 0.8 } }, bmp_normal: { t: "Basic chemistry normal", d: 0.92, lk: { wernicke: 0.75, toxic: 0.85 } },
    ecg_normal: { t: "ECG normal", d: 0.95, lk: { stroke: 0.9 } },
    ct_normal: { t: "Non-contrast CT head normal", d: 0.85, src: "[@SaposnikMS2024]", lk: { cav: 0.3, tumor: 0.4, stroke: 0.7, cvst: 0.4, iih: 0.9, ms: 0.9 } },
    mri_multifocal: {
      t: "Multifocal ovoid periventricular, juxtacortical, callosal and pontine lesions", d: 0.01, w: 0.4, src: "[@Barkhof2025]",
      lk: {
        ms: 0.85, nmosd: 0.15, mogad: 0.15, stroke: 0.03, vad: 0.03, cav: 0.02, cvst: 0.01, iih: 0.01, mg: 0.01, mfs: 0.01, cn6: 0.01, ted: 0.01, orbit: 0.01, lyme: 0.05,
        infother: 0.06, tumor: 0.04, sarcoid: 0.12, sysother: 0.15, wernicke: 0.01, toxic: 0.02, phoria: 0.01, functional: 0.01, migraine: 0.03
      }
    },
    mri_mlf_lesion: {
      t: "Small lesion in the right dorsal pons that matches the eye sign", d: 0.02, w: 0.5, src: "[@Kim2004]",
      lk: {
        ms: 0.6, nmosd: 0.3, mogad: 0.3, stroke: 0.7, vad: 0.55, cav: 0.5, tumor: 0.4, infother: 0.2, sarcoid: 0.2, sysother: 0.2, wernicke: 0.1, toxic: 0.05, mg: 0.01,
        mfs: 0.02, cn6: 0.01, iih: 0.01, cvst: 0.03, ted: 0.01, orbit: 0.01, phoria: 0.01, functional: 0.01, migraine: 0.01, lyme: 0.05
      }
    },
    dwi_no_restrict: { t: "No restricted diffusion", d: 0.85, src: "[@Kattah2009 @Oppenheim2000 @Kim2025]", lk: { stroke: 0.15, vad: 0.15, cav: 0.6, mogad: 0.75, nmosd: 0.75 } },
    gd_pattern: {
      t: "Nodular and open-ring enhancement alongside non-enhancing lesions", d: 0.04, w: 0.3,
      lk: { ms: 0.5, nmosd: 0.1, mogad: 0.15, sarcoid: 0.15, tumor: 0.1, infother: 0.08, sysother: 0.08, stroke: 0.04, vad: 0.03 }
    },
    cvs_pos: {
      t: "Central veins in 9 of 12 lesions", d: 0.08, w: 0.3, src: "[@Borrelli2024]",
      lk: { ms: 0.89, nmosd: 0.15, mogad: 0.15, stroke: 0.1, vad: 0.1, sysother: 0.15, sarcoid: 0.15, migraine: 0.1, infother: 0.15, tumor: 0.2 }
    },
    prl_pos: { t: "One paramagnetic rim lesion", d: 0.07, w: 0.2, src: "[@Maggi2020]", lk: { ms: 0.52, nmosd: 0.08, mogad: 0.06, sarcoid: 0.1, infother: 0.1, tumor: 0.1 } },
    no_meningeal_enh: { t: "No meningeal enhancement", d: 0.9, lk: { sarcoid: 0.5, infother: 0.5, tumor: 0.7, lyme: 0.6 } },
    swi_no_bleed: { t: "No microbleeds or cavernoma on SWI", d: 0.9, lk: { cav: 0.05, stroke: 0.7, sysother: 0.8 } },
    orbits_normal: { t: "Normal optic nerves and extraocular muscles on MRI", d: 0.9, lk: { ted: 0.1, orbit: 0.1, nmosd: 0.8, mogad: 0.75 } },
    mra_normal: { t: "Normal arteries; no dissection", d: 0.95, lk: { vad: 0.1, stroke: 0.6, sysother: 0.8 } },
    mrv_normal: { t: "Normal venous sinuses, no stenosis", d: 0.95, lk: { cvst: 0.03, iih: 0.2 } },
    cord_lesions: {
      t: "Short, peripheral, partial-width cord lesions (C3–C4, T6)", d: 0.03, w: 0.5,
      lk: { ms: 0.55, nmosd: 0.1, mogad: 0.15, sarcoid: 0.1, sysother: 0.1, infother: 0.08, tumor: 0.03, stroke: 0.02, vad: 0.03 }
    },
    no_letm: { t: "No longitudinally extensive cord lesion", d: 0.97, lk: { nmosd: 0.35, mogad: 0.6, sarcoid: 0.6, sysother: 0.7 } },
    op_normal: { t: "Opening pressure 17 cm H₂O", d: 0.9, src: "[@Friedman2013]", lk: { iih: 0.05, cvst: 0.4, tumor: 0.7 } },
    csf_mild_pleo: {
      t: "Mild lymphocytic pleocytosis (7/µL), normal protein and glucose", d: 0.15, w: 0.6,
      lk: { ms: 0.35, nmosd: 0.4, mogad: 0.4, lyme: 0.6, infother: 0.5, sarcoid: 0.45, sysother: 0.4, tumor: 0.25 }
    },
    ocb_pos: {
      t: "CSF-restricted oligoclonal bands", d: 0.08, w: 0.5, src: "[@Hegen2023]", lk: { ms: 0.85, nmosd: 0.2, mogad: 0.12, lyme: 0.3, infother: 0.4, sarcoid: 0.3, sysother: 0.3, tumor: 0.1 }
    },
    kflc_high: { t: "κFLC index 28.4", d: 0.11, w: 0.3, src: "[@Hegen2023]", lk: { ms: 0.88, nmosd: 0.25, mogad: 0.2, lyme: 0.45, infother: 0.45, sarcoid: 0.35, sysother: 0.35, tumor: 0.15 } },
    iggi_high: { t: "IgG index 0.91", d: 0.1, w: 0.3, src: "[@Arrambide2022]", lk: { ms: 0.47, nmosd: 0.2, mogad: 0.15, lyme: 0.4, infother: 0.45, sarcoid: 0.3, sysother: 0.3, tumor: 0.15 } },
    csf_infx_neg: { t: "CSF stains, culture and PCR negative", d: 0.95, lk: { infother: 0.3 } },
    csf_cyto_neg: { t: "CSF cytology / flow negative", d: 0.95, lk: { tumor: 0.6 } }, csf_lyme_neg: { t: "No intrathecal Lyme antibodies", d: 0.95, w: 0.5, src: "[@Mygland2010]", lk: { lyme: 0.3 } },
    aqp4_neg: { t: "AQP4-IgG negative (cell-based)", d: 0.99, src: "[@Waters2012]", lk: { nmosd: 0.27 } }, mog_neg: { t: "MOG-IgG negative (cell-based)", d: 0.99, lk: { mogad: 0.08 } },
    achr_neg: { t: "AChR antibody negative", d: 0.99, src: "[@Peeler2015]", lk: { mg: 0.3 } }, musk_neg: { t: "MuSK antibody negative", d: 0.99, lk: { mg: 0.95 } },
    gq1b_neg: { t: "GQ1b antibody negative", d: 0.99, lk: { mfs: 0.1 } }, hiv_neg: { t: "HIV nonreactive", d: 0.99, lk: { infother: 0.7 } },
    syph_neg: { t: "Syphilis treponemal antibody nonreactive", d: 0.99, lk: { infother: 0.7 } },
    lyme_ser_neg: { t: "Lyme serology negative", d: 0.98, src: "[@Mygland2010]", lk: { lyme: 0.3 } },
    ana_low_pos: { t: "ANA 1:80, speckled", d: 0.13, src: "[@Tan1997]", lk: { sysother: 0.6, sarcoid: 0.2, ms: 0.2, nmosd: 0.4 } },
    ena_neg: { t: "ENA, dsDNA and complement normal", d: 0.97, lk: { sysother: 0.3 } },
    apl_neg: { t: "Antiphospholipid antibodies negative", d: 0.95, lk: { sysother: 0.6, stroke: 0.85 } }, anca_neg: { t: "ANCA negative", d: 0.98, lk: { sysother: 0.8 } },
    ace_normal: { t: "Serum ACE normal", d: 0.9, lk: { sarcoid: 0.65 } },
    cxr_normal: { t: "Chest X-ray normal", d: 0.95, lk: { sarcoid: 0.5, tumor: 0.9, infother: 0.9 } },
    ct_chest_normal: { t: "CT chest normal", d: 0.97, lk: { sarcoid: 0.25 } },
    tsh_normal: { t: "TSH normal", d: 0.95, lk: { ted: 0.3 } }, vitd_low: { t: "25-OH vitamin D 17 ng/mL", d: 0.35, lk: { ms: 0.45 } },
    nfl_high: {
      t: "Serum NfL raised for age", d: 0.15, src: "[@Benkert2022]",
      lk: {
        ms: 0.6, nmosd: 0.6, mogad: 0.6, stroke: 0.8, vad: 0.8, cav: 0.6, tumor: 0.6, infother: 0.6, sarcoid: 0.5, sysother: 0.4, wernicke: 0.5, mfs: 0.5, toxic: 0.3,
        iih: 0.15, mg: 0.15, cn6: 0.2, ted: 0.05, orbit: 0.05, phoria: 0.05, functional: 0.05, migraine: 0.1
      }
    },
    thiamine_normal: { t: "Thiamine normal", d: 0.98, lk: { wernicke: 0.2 } }, ebv_past: { t: "EBV past infection", d: 0.93, src: "[@Bjornevik2022]", lk: { ms: 0.99 } },
    uds_neg: { t: "Urine drug screen negative", d: 0.9, lk: { toxic: 0.3 } },
    oct_normal: { t: "OCT normal and symmetric", d: 0.9, src: "[@Saidha2025]", lk: { nmosd: 0.7, mogad: 0.7, ms: 0.75, iih: 0.5 } },
    vep_normal: { t: "VEP normal", d: 0.9, lk: { ms: 0.7, nmosd: 0.7, mogad: 0.7 } }, vf_normal: { t: "Visual fields full", d: 0.95, lk: { iih: 0.6 } },
    tte_normal: { t: "Echocardiogram normal", d: 0.95, lk: { stroke: 0.8 } }, carotid_normal: { t: "Carotid duplex normal", d: 0.98, lk: { stroke: 0.95 } },
    esr_crp_normal: { t: "ESR and CRP normal", d: 0.85, lk: { sysother: 0.5, sarcoid: 0.7, infother: 0.6, tumor: 0.8 } },
    no_gaze_fatigue: { t: "No change with sustained gaze", d: 0.85, lk: { mg: 0.3 } }
  }
}

});
