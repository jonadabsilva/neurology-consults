/* Orders of the INO case. First part: the approved orders of the real course. Second part: tests close to them, treatments, consults, nursing.
   Third part: long-term drugs, everything else somebody would try, and the layer of phases, early replies and neutral readings.
   Single source of truth: dossiers/ino.facts.md. Prices and turnaround come from the catalog unless an order says otherwise. */
CASEPACK({ id: "ino",

orders: {
  resulted: ["cbc", "bmp", "hcg", "ct-head"], reason: "diplopia, headache",
  prefs: [
    "mri-brain-wwo",
    "mri-brain-wo",
    "mra-head",
    "mra-neck",
    "mrv",
    "cta-hn",
    "mri-c-wwo",
    "mri-t-wwo",
    "mri-l-wwo",
    "lp",
    "ocb",
    "kflc",
    "aqp4",
    "mog",
    "hiv",
    "syph",
    "b12",
    "vitd",
    "ana",
    "oct",
    "oph",
    "ivmp",
    "oral-steroid"
  ],
  sets: [
    { id: "set-ed", name: "ED diplopia and headache labs", items: ["cbc", "bmp", "hcg", "ua"] },
    { id: "set-mri", name: "MRI brain with contrast, MRA head and neck, MR venogram", items: ["mri-brain-wwo", "mra-head", "mra-neck", "mrv"] },
    { id: "set-spine", name: "MRI spine with contrast: cervical, thoracic, lumbar", items: ["mri-c-wwo", "mri-t-wwo", "mri-l-wwo"] },
    {
      id: "set-csf", name: "Lumbar puncture: CSF inflammation and infection panel",
      items: ["lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "csf-me", "csf-vdrl", "ocb", "iggi", "kflc", "csf-cyto"]
    },
    {
      id: "set-serum", name: "Serum inflammation and mimic panel",
      items: ["ana", "esr", "crp", "tsh", "b12", "folate", "vitd", "hiv", "syph", "lyme", "aqp4", "mog", "ace", "apla", "a1c", "lipid", "nfl", "coag"]
    },
    { id: "set-dmt", name: "Screen before immunotherapy", items: ["hbv", "hcv", "qft", "vzv", "jcv", "igs"] }
  ],
  items: {
    ecg: {
      value: "low", when: "Day 0 · 16:20", ev: ["ecg_normal"],
      result: {
        rows: [
          ["Rhythm", "Sinus rhythm, 84 bpm"],
          ["PR interval", "152 ms", "120–200 ms"],
          ["QRS", "86 ms", "< 120 ms"],
          ["QTc (Bazett)", "421 ms", "< 460 ms (women)"],
          ["Axis", "Normal"]
        ]
      },
      interp: {
        read: "Rhythm, conduction and QTc.",
        means: "Needed before drugs that slow conduction (for example the first dose of an S1P modulator), not for diagnosing a demyelinating event.",
        here: "Normal. Does not address the consult question."
      },
      med: 15.36, chg: 69.03, tat: "Minutes"
    },
    cbc: {
      value: "core", when: "Day 0 · 13:40", ev: ["cbc_normal"],
      result: {
        rows: [
          ["WBC", "6.8 ×10³/µL", "4.0–11.0"],
          ["Hemoglobin", "12.9 g/dL", "12.0–15.5"],
          ["Hematocrit", "38.6 %", "36–46"],
          ["MCV", "88 fL", "80–100"],
          ["Platelets", "268 ×10³/µL", "150–400"],
          ["Neutrophils", "62 %", "40–75"],
          ["Lymphocytes", "29 %", "20–45"]
        ]
      },
      interp: { read: "Cell lines, MCV, differential.", means: "Baseline before steroids or a lumbar puncture; a high MCV would prompt a look at B12.", here: "Normal." },
      med: 7.77, chg: 37.12, tat: "1 h"
    },
    coag: {
      value: "low", when: "HD 1 · 07:10", result: { rows: [["PT", "12.4 s", "11.5–14.5"], ["INR", "1.0", "0.9–1.1"], ["PTT", "29 s", "25–37"]] },
      interp: {
        read: "Clotting times.", means: "Before a lumbar puncture they matter for people on anticoagulants or with liver disease or a bleeding history.",
        here: "Normal, as expected: no anticoagulant, no bleeding history, normal platelets."
      },
      med: 10.3, chg: 72.39, tat: "1 h"
    },
    esr: {
      value: "low", when: "HD 1 · 09:30", ev: ["esr_crp_normal"], result: { rows: [["ESR", "14 mm/h", "0–20"]] },
      interp: {
        read: "Nonspecific marker of inflammation.", means: "Raised in systemic inflammation, infection and malignancy; neither sensitive nor specific for CNS disease.",
        here: "Normal. Rarely changes management in a typical demyelinating syndrome."
      },
      med: 2.7, chg: 29.54, tat: "2 h"
    },
    bmp: {
      value: "core", when: "Day 0 · 13:40", ev: ["bmp_normal"],
      result: {
        rows: [
          ["Sodium", "139 mmol/L", "135–145"],
          ["Potassium", "4.1 mmol/L", "3.5–5.1"],
          ["Chloride", "104 mmol/L", "98–107"],
          ["CO₂", "25 mmol/L", "22–29"],
          ["BUN", "11 mg/dL", "7–20"],
          ["Creatinine", "0.71 mg/dL", "0.50–1.00"],
          ["eGFR (CKD-EPI 2021)", "> 90 mL/min/1.73 m²", "> 60"],
          ["Glucose", "94 mg/dL", "70–99"],
          ["Calcium", "9.4 mg/dL", "8.6–10.3"]
        ]
      },
      interp: {
        read: "Electrolytes, kidney function, glucose.",
        means: "Kidney function matters before gadolinium and iodinated contrast; glucose matters before high-dose steroids.", here: "Normal."
      },
      med: 8.46, chg: 47.97, tat: "1 h"
    },
    cmp: {
      value: "low", when: "HD 1 · 08:30", ev: ["bmp_normal"],
      result: {
        rows: [
          ["Sodium", "140 mmol/L", "135–145"],
          ["Potassium", "4.0 mmol/L", "3.5–5.1"],
          ["Creatinine", "0.69 mg/dL", "0.50–1.00"],
          ["Glucose", "92 mg/dL", "70–99"],
          ["Albumin", "4.3 g/dL", "3.5–5.0"],
          ["Total protein", "7.4 g/dL", "6.0–8.3"],
          ["AST", "19 U/L", "10–35"],
          ["ALT", "16 U/L", "7–35"],
          ["Alkaline phosphatase", "61 U/L", "35–104"],
          ["Total bilirubin", "0.5 mg/dL", "0.2–1.2"]
        ]
      },
      interp: {
        read: "Basic panel plus liver tests.", means: "Liver tests are useful before some disease-modifying therapies.",
        here: "Normal. Duplicates the ED’s basic panel for the acute question."
      },
      med: 10.56, chg: 61.45, tat: "1 h"
    },
    crp: {
      value: "low", when: "HD 1 · 09:30", ev: ["esr_crp_normal"], result: { rows: [["CRP", "2.1 mg/L", "< 5.0"]] },
      interp: { read: "Acute-phase protein.", means: "Nonspecific; mild rises are common with oral estrogen and obesity.", here: "Normal." }, med: 5.18, chg: 55.53,
      tat: "2 h"
    },
    tsh: {
      value: "low", when: "HD 1 · 13:00", ev: ["tsh_normal"], result: { rows: [["TSH", "1.84 mIU/L", "0.45–4.50"]] },
      interp: {
        read: "Thyroid screen.", means: "Relevant to fatigue and to thyroid eye disease, which causes restrictive (not internuclear) diplopia.",
        here: "Normal. Thyroid eye disease does not cause slow adducting saccades with abducting nystagmus."
      },
      med: 16.8, chg: 95.9, tat: "Same day"
    },
    b12: {
      value: "core", when: "HD 1 · 13:00", ev: ["b12_normal"], result: { rows: [["Vitamin B12", "412 pg/mL", "232–1245"]] },
      interp: {
        read: "Serum cobalamin.",
        means: "B12 deficiency causes a dorsal-column myelopathy and can produce a Lhermitte sign; values in the low-normal range need methylmalonic acid.",
        here: "Normal and well above the gray zone, so methylmalonic acid and homocysteine add nothing."
      },
      med: 15.08, chg: 88.02, tat: "Same day"
    },
    folate: {
      value: "low", when: "HD 1 · 13:00", result: { rows: [["Folate", "14.8 ng/mL", "> 5.9"]] },
      interp: { read: "Serum folate.", means: "Deficiency is rare in people with a normal diet.", here: "Normal. Low value." }, med: 14.7, chg: 85.17, tat: "Same day"
    },
    vitd: {
      value: "reasonable", when: "HD 1 · 13:00", ev: ["vitd_low"], result: { rows: [["25-OH vitamin D", "17 ng/mL", "30–100", "L"]] },
      interp: {
        read: "Vitamin D stores; deficiency < 20 ng/mL.", means: "Low vitamin D is associated with MS and is easy to replace. Whether replacing it changes the disease is open: high doses lowered activity after a first attack in one trial (hazard ratio 0.66, 95% CI 0.50 to 0.87)[@Thouvenot2025], and 1,000 to 10,000 IU a day did not in another[@Butzkueven2024].",
        here: "Deficient. Start cholecalciferol to fill the store, not to treat MS. A management test, not a diagnostic one, so it can wait for clinic."
      },
      med: 29.6, chg: 184.27, tat: "Same day"
    },
    a1c: {
      value: "low", when: "HD 1 · 13:00", result: { rows: [["Hemoglobin A1c", "5.3 %", "< 5.7"]] },
      interp: {
        read: "Average glucose over about 3 months.", means: "Sometimes checked before high-dose steroids in people at risk of diabetes.",
        here: "Normal. She had no risk factors and a normal glucose."
      },
      med: 9.71, chg: 58.04, tat: "Same day"
    },
    lipid: {
      value: "low", when: "HD 1 · 13:00",
      result: { rows: [["Total cholesterol", "172 mg/dL", "< 200"], ["LDL", "98 mg/dL", "< 100"], ["HDL", "54 mg/dL", "> 50"], ["Triglycerides", "101 mg/dL", "< 150"]] },
      interp: { read: "Lipids.", means: "Part of a stroke workup.", here: "Normal. Not a question this admission needs to answer." }, med: 13.39, chg: 96.06,
      tat: "Same day"
    },
    ace: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", ev: ["ace_normal"], result: { rows: [["ACE", "38 U/L", "14–82"]] },
      interp: {
        read: "Produced by granulomas, among other sources.",
        means: "Too insensitive and nonspecific to screen for neurosarcoidosis; chest imaging and tissue are what matter when sarcoid is suspected.",
        here: "Normal. No systemic features of sarcoidosis, so this does not move the needle either way."
      },
      med: 14.6, chg: 121.35, tat: "2–3 days"
    },
    homocys: {
      value: "low", rphase: 4, when: "HD 2 · 11:00", result: { rows: [["Homocysteine", "8.9 µmol/L", "< 11.4"]] },
      interp: { read: "Raised in B12 and folate deficiency and some thrombophilias.", means: "Adds information when B12 is borderline.", here: "Normal; B12 was clearly normal." },
      med: 17.92, chg: 152.61, tat: "1–2 days"
    },
    mma: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", result: { rows: [["Methylmalonic acid", "0.18 µmol/L", "0.00–0.40"]] },
      interp: { read: "Functional marker of B12 deficiency.", means: "Useful when B12 is 200–400 pg/mL.", here: "Normal and not needed." }, med: 21.21, chg: 212.42,
      tat: "2–3 days"
    },
    copper: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", result: { rows: [["Copper", "138 µg/dL", "80–155"], ["Ceruloplasmin", "34 mg/dL", "19–39"]] },
      interp: {
        read: "Copper status.",
        means: "Copper deficiency causes a myelopathy like B12 deficiency (after bariatric surgery or with zinc excess). Estrogen raises both values.",
        here: "Normal. No risk factors."
      },
      med: 23.15, chg: 159.5, tat: "2–3 days"
    },
    thiamine: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", ev: ["thiamine_normal"], result: { rows: [["Thiamine", "142 nmol/L", "70–180"]] },
      interp: {
        read: "Thiamine stores.", means: "Wernicke encephalopathy can cause ophthalmoplegia, but it is a clinical diagnosis: treat first, test later.",
        here: "Normal. No malnutrition, vomiting, alcohol misuse or confusion."
      },
      med: 21.23, chg: 146.75, tat: "2–3 days"
    },
    igs: {
      value: "timing", when: "HD 1 · 15:00", result: { rows: [["IgG", "1,020 mg/dL", "700–1600"], ["IgA", "210 mg/dL", "70–400"], ["IgM", "98 mg/dL", "40–230"]] },
      interp: {
        read: "Baseline immunoglobulins.", means: "Checked before and during anti-CD20 therapy, which can lower them over years.",
        here: "Normal. A pre-treatment test: useful in clinic once a therapy is chosen, not for the inpatient question."
      },
      med: 27.9, chg: 174.6, tat: "Same day"
    },
    hcg: {
      value: "core", when: "Day 0 · 13:30", result: { rows: [["hCG, urine", "Negative", "Negative"]] },
      interp: { read: "Qualitative urine hCG.", means: "Needed before CT, contrast and high-dose steroids in anyone who could be pregnant.", here: "Negative." },
      med: 8.61, chg: 28.81, tat: "Minutes"
    },
    ua: {
      value: "low", when: "Day 0 · 14:10",
      result: {
        rows: [
          ["Specific gravity", "1.015", "1.005–1.030"],
          ["Protein", "Negative", "Negative"],
          ["Blood", "Negative", "Negative"],
          ["Leukocyte esterase", "Negative", "Negative"],
          ["Nitrite", "Negative", "Negative"]
        ]
      },
      interp: { read: "Dipstick.", means: "Looks for infection or kidney involvement of systemic disease.", here: "Normal." }, med: 2.25, chg: 15.18, tat: "1 h"
    },
    uds: {
      value: "low", when: "Day 0 · 14:10", ev: ["uds_neg"],
      result: {
        rows: [
          ["Amphetamines", "Negative"],
          ["Benzodiazepines", "Negative"],
          ["Cannabinoids", "Negative"],
          ["Cocaine", "Negative"],
          ["Opiates", "Negative"],
          ["Phencyclidine", "Negative"]
        ]
      },
      interp: {
        read: "Immunoassay screen; false positives occur.", means: "Some drug toxicities cause nystagmus and ophthalmoplegia, usually with encephalopathy and ataxia.",
        here: "Negative. She is alert with a focal, lateralized deficit."
      },
      med: 62.14, chg: 211.28, tat: "1 h"
    },
    ana: {
      value: "low", when: "HD 1 · 17:30", ev: ["ana_low_pos"],
      result: { rows: [["ANA (HEp-2 IFA)", "Positive", "Negative at 1:80", "A"], ["Titer", "1:80", "< 1:80", "A"], ["Pattern", "Speckled"]] },
      interp: {
        read: "Screening titer and pattern. Low titers (1:40–1:80) are common in healthy people.",
        means: "In a study across 15 laboratories, 13.3% of healthy people were ANA-positive at 1:80 and 5.0% at 1:160[@Tan1997]. A low-titer ANA without symptoms of systemic autoimmune disease does not explain brain lesions.",
        here: "Low-titer positive with no systemic features. On the team’s orders it set off reflex antibody testing and a rheumatology question: a cascade."
      },
      med: 23.25, chg: 137.63, tat: "Same day"
    },
    dsdna: {
      value: "low", rphase: 4, when: "HD 2 · 10:00", ev: ["ena_neg"], result: { rows: [["Anti-dsDNA", "Negative", "Negative"]] },
      interp: {
        read: "Specific for lupus when clearly positive.", means: "Ordered after a positive ANA when lupus is clinically suspected.",
        here: "Negative. Ordered because of the ANA, not because of a clinical suspicion of lupus."
      },
      med: 13.74, chg: 95.75, tat: "1–2 days"
    },
    ena: {
      value: "low", rphase: 4, when: "HD 2 · 10:00", ev: ["ena_neg"],
      result: { rows: [["SSA/Ro", "< 0.2 AI", "< 1.0"], ["SSB/La", "< 0.2 AI", "< 1.0"], ["Smith", "< 0.2 AI", "< 1.0"], ["RNP", "< 0.2 AI", "< 1.0"]] },
      interp: {
        read: "Antibodies that define specific connective tissue diseases.",
        means: "The American College of Rheumatology advises against ANA sub-serologies without a positive ANA and a clinical suspicion of autoimmune disease[@Yazdany2013].",
        here: "Negative. A positive ANA alone was the trigger."
      },
      med: 71.72, chg: 419, tat: "1–2 days"
    },
    c3c4: {
      value: "low", rphase: 4, when: "HD 2 · 10:00", ev: ["ena_neg"], result: { rows: [["C3", "118 mg/dL", "90–180"], ["C4", "24 mg/dL", "10–40"]] },
      interp: { read: "Consumed in active lupus.", means: "Part of a lupus evaluation.", here: "Normal." }, med: 24, chg: 172.44, tat: "1 day"
    },
    anca: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", ev: ["anca_neg"],
      result: { rows: [["ANCA (IFA)", "Negative", "Negative"], ["MPO antibody", "< 0.2 AI", "< 1.0"], ["PR3 antibody", "< 0.2 AI", "< 1.0"]] },
      interp: { read: "Small-vessel vasculitis antibodies.", means: "Useful with kidney, lung, sinus or skin involvement.", here: "Negative. No systemic features." },
      tat: "2–3 days"
    },
    apla: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", ev: ["apl_neg"],
      result: {
        rows: [
          ["Anticardiolipin IgG", "< 9.4 GPL", "< 15"],
          ["Anticardiolipin IgM", "< 9.4 MPL", "< 15"],
          ["β2-glycoprotein I IgG", "< 9 U/mL", "< 20"],
          ["β2-glycoprotein I IgM", "< 9 U/mL", "< 20"],
          ["Lupus anticoagulant (dRVVT ratio)", "1.02", "≤ 1.20"]
        ]
      },
      interp: {
        read: "Antibodies of antiphospholipid syndrome.",
        means: "Relevant after unexplained thrombosis or pregnancy loss; white-matter lesions from antiphospholipid syndrome are ischemic, not ovoid and perivenular.",
        here: "Negative. On an estrogen-containing pill, a positive result would have mattered for contraception, but she had no clotting history."
      },
      med: 111.38, chg: 584.69, tat: "2–3 days"
    },
    aqp4: {
      value: "core", rphase: 5, when: "Day 7 · 11:00", ev: ["aqp4_neg"], result: { rows: [["AQP4-IgG (CBA)", "Negative", "Negative"]] },
      interp: {
        read: "Cell-based assays are the most sensitive and specific[@Waters2012].",
        means: "A positive result means neuromyelitis optica spectrum disorder, where some MS drugs can make things worse. NMOSD incidence is highest in Black people[@Lee2025].",
        here: "Negative. Worth sending after a first demyelinating event even when the scan looks like MS: the disease it looks for is treated differently, and it is several times more common in Black and Asian people than in white people."
      },
      med: 12.05, chg: 743.63, tat: "Send-out (5–7 days)"
    },
    mog: {
      value: "reasonable", rphase: 5, when: "Day 7 · 11:00", ev: ["mog_neg"], result: { rows: [["MOG-IgG1 (CBA)", "Negative (< 1:10)", "< 1:10"]] },
      interp: {
        read: "Titers matter: low titers can be false positives, especially with typical MS findings.",
        means: "The 2023 MOGAD criteria say MS must be excluded but not every person with MS needs MOG-IgG testing[@Banwell2023].",
        here: "Negative. With ovoid periventricular lesions, central veins and a paramagnetic rim lesion, the pretest probability of MOGAD was low; reasonable but optional."
      },
      med: 12.05, chg: 751.55, tat: "Send-out (5–7 days)"
    },
    nfl: {
      value: "low", rphase: 5, when: "Day 7 · 11:00", ev: ["nfl_high"], result: { rows: [["sNfL", "15.8 pg/mL"], ["Z-score for age and BMI", "+2.3", "< +1.5", "H"]] },
      interp: {
        read: "Marker of axonal injury. Interpreted as an age- and BMI-adjusted Z-score against a reference database[@Benkert2022].",
        means: "Rises with any neuroaxonal injury (stroke, trauma, infection, demyelination). It predicts future disease activity in MS but is not a diagnostic criterion.",
        here: "Raised, as expected with active lesions. Prognostic, not diagnostic: it does not separate MS from its mimics."
      },
      med: 116.23, chg: null, tat: "Send-out (5–7 days)"
    },
    achr: {
      value: "low", rphase: 5, when: "Day 5 · 11:00", ev: ["achr_neg"], result: { rows: [["AChR binding Ab", "0.00 nmol/L", "≤ 0.02"]] },
      interp: {
        read: "The main antibody of myasthenia gravis.",
        means: "Positive in 71% of 223 people with purely ocular myasthenia, so a negative test does not exclude it[@Peeler2015]. Myasthenia can mimic an INO, but not with a slow adducting saccade.",
        here: "Negative. Low value once the MRI shows the MLF lesion."
      },
      med: 18.4, chg: 285.65, tat: "Send-out (3–5 days)"
    },
    musk: {
      value: "low", rphase: 5, when: "Day 7 · 11:00", ev: ["musk_neg"], result: { rows: [["MuSK Ab", "Negative", "Negative"]] },
      interp: { read: "Second myasthenia antibody.", means: "Usually bulbar and neck-predominant disease.", here: "Negative. Not indicated." }, med: 18.4, chg: 1114.62,
      tat: "Send-out (5–7 days)"
    },
    gq1b: {
      value: "low", rphase: 5, when: "Day 7 · 11:00", ev: ["gq1b_neg"], result: { rows: [["GQ1b IgG", "Negative", "Negative"]] },
      interp: {
        read: "Marker of Miller Fisher syndrome.", means: "Ophthalmoplegia with ataxia and areflexia, often after an infection.",
        here: "Negative. She had brisk reflexes, no ataxia and no preceding infection."
      },
      med: 11.53, chg: 88.38, tat: "Send-out (5–7 days)"
    },
    hiv: {
      value: "core", when: "HD 1 · 14:00", ev: ["hiv_neg"], result: { rows: [["HIV-1/2 Ag/Ab", "Nonreactive", "Nonreactive"]] },
      interp: {
        read: "Fourth-generation screen.", means: "HIV and its opportunistic infections mimic demyelinating disease, and status matters before immunotherapy.",
        here: "Nonreactive."
      },
      med: 24.08, chg: 124.42, tat: "Same day"
    },
    syph: {
      value: "core", when: "HD 1 · 14:00", ev: ["syph_neg"], result: { rows: [["Treponemal antibody (CIA)", "Nonreactive", "Nonreactive"]] },
      interp: {
        read: "Treponemal-first (reverse) algorithm.",
        means: "Neurosyphilis can cause almost any brainstem syndrome. A nonreactive treponemal test makes it very unlikely.",
        here: "Nonreactive. The CSF VDRL then adds nothing."
      },
      med: 13.24, chg: 84.83, tat: "Same day"
    },
    lyme: {
      value: "reasonable", rphase: 4, when: "HD 2 · 11:00", ev: ["lyme_ser_neg"], result: { rows: [["Lyme EIA (VlsE/C6)", "Negative (index 0.21)", "< 0.90"]] },
      interp: {
        read: "First tier of two-tier testing.",
        means: "Lyme neuroborreliosis usually causes meningitis, cranial neuropathy (often facial) or radiculitis, not ovoid white-matter lesions.",
        here: "Negative. Reasonable in Connecticut; low pretest probability."
      },
      med: 17.03, chg: 142.89, tat: "1–2 days"
    },
    hbv: {
      value: "timing", when: "HD 1 · 15:00",
      result: { rows: [["HBsAg", "Nonreactive", "Nonreactive"], ["Anti-HBc, total", "Nonreactive", "Nonreactive"], ["Anti-HBs", "84 mIU/mL (immune by vaccination)", "≥ 10"]] },
      interp: {
        read: "Infection and immunity.", means: "Required before anti-CD20 therapy because of the risk of reactivation.",
        here: "Vaccinated, never infected. A pre-treatment test ordered before the diagnosis was made."
      },
      med: 33.12, chg: 240.42, tat: "Same day"
    },
    hcv: {
      value: "timing", when: "HD 1 · 15:00", result: { rows: [["HCV antibody", "Nonreactive", "Nonreactive"]] },
      interp: { read: "Screen.", means: "Part of pre-treatment screening.", here: "Nonreactive. Pre-treatment test." }, med: 14.27, chg: 115.58, tat: "Same day"
    },
    qft: {
      value: "timing", rphase: 4, when: "HD 2 · 15:00",
      result: { rows: [["TB antigen minus nil", "0.02 IU/mL", "< 0.35"], ["Mitogen minus nil", "> 10 IU/mL", "≥ 0.50"], ["Interpretation", "Negative"]] },
      interp: { read: "Latent TB screen.", means: "Done before many immunotherapies.", here: "Negative. Pre-treatment test." }, med: 61.98, chg: 284.21, tat: "1–2 days"
    },
    vzv: {
      value: "timing", rphase: 4, when: "HD 2 · 11:00", result: { rows: [["VZV IgG", "Positive (immune)", "Positive"]] },
      interp: { read: "Immunity.", means: "Non-immune people are vaccinated before some MS therapies.", here: "Immune. Pre-treatment test." }, med: 12.88, chg: 113.76,
      tat: "1–2 days"
    },
    jcv: {
      value: "timing", rphase: 5, when: "Day 7 · 11:00", result: { rows: [["JCV antibody", "Negative (index 0.18)", "Negative < 0.20"]] },
      interp: {
        read: "Risk stratification for natalizumab-associated PML.", means: "Only matters if natalizumab is on the table.",
        here: "Negative. A pre-treatment test for one specific drug."
      },
      med: 16.89, chg: 776.32, tat: "Send-out (5–7 days)"
    },
    ebv: {
      value: "low", rphase: 4, when: "HD 2 · 11:00", ev: ["ebv_past"],
      result: { rows: [["VCA IgG", "Positive"], ["VCA IgM", "Negative"], ["EBNA IgG", "Positive"], ["Interpretation", "Past infection"]] },
      interp: {
        read: "Pattern of past infection.",
        means: "Almost every adult has been infected, and nearly everyone with MS is seropositive, so the test does not help diagnosis.",
        here: "Past infection. Uninformative."
      },
      med: 51.57, chg: 323.24, tat: "1–2 days"
    },
    bcx: {
      value: "low", rphase: 5, when: "Day 5 · 09:00", result: { rows: [["Set 1", "No growth at 5 days"], ["Set 2", "No growth at 5 days"]] },
      interp: { read: "Bacteremia.", means: "For fever or suspected endocarditis (septic emboli).", here: "No growth. Afebrile; not indicated." }, med: 20.64, chg: 175.24,
      tat: "5 days"
    },
    lp: {
      value: "reasonable", when: "HD 1 · 10:15", ev: ["op_normal"], desc: "22 G atraumatic needle, lateral decubitus",
      result: {
        rows: [
          ["Opening pressure", "17 cm H₂O", "10–25 (adults)"],
          ["Position", "Left lateral decubitus, legs relaxed"],
          ["Appearance", "Clear, colorless"],
          ["Volume", "15 mL"],
          ["Complications", "None"]
        ]
      },
      interp: {
        read: "Opening pressure is valid only in the lateral position with the legs relaxed.",
        means: "A lumbar puncture is not required for the 2024 McDonald criteria when MRI shows dissemination in space and time, and typical lesions in 4 of 5 regions are enough by themselves[@Barkhof2025]. CSF still helps rule out mimics and supports the diagnosis[@Montalban2025]. Atraumatic needles lower the rate of post-dural puncture headache from 11.0% to 4.2%[@Nath2018].",
        here: "Normal pressure, which also answers the ED’s original question about raised intracranial pressure."
      },
      med: 165, chg: 659.65, tat: "Bedside"
    },
    "csf-cells": {
      value: "reasonable", when: "HD 1 · 11:30", ev: ["csf_mild_pleo"],
      result: { rows: [["WBC (tube 1)", "7 /µL", "0–5", "H"], ["Lymphocytes", "92 %"], ["Monocytes", "8 %"], ["RBC (tube 1)", "3 /µL", "0"], ["RBC (tube 4)", "0 /µL", "0"]] },
      interp: {
        read: "White cells under 50/µL, mostly lymphocytes, fit MS.", means: "More than 50 cells or neutrophils point away from MS (infection, NMOSD, MOGAD, neoplasm).",
        here: "Mild lymphocytic pleocytosis, typical of MS."
      },
      med: 5.6, chg: 51.86, tat: "1 h"
    },
    "csf-prot": {
      value: "reasonable", when: "HD 1 · 11:30", result: { rows: [["Protein", "41 mg/dL", "15–45"]] },
      interp: { read: "Mostly albumin; rises with barrier breakdown.", means: "Protein over 100 mg/dL is a red flag against MS.", here: "Normal." }, med: 4, chg: 41.45,
      tat: "1 h"
    },
    "csf-glu": {
      value: "reasonable", when: "HD 1 · 11:30",
      result: { rows: [["Glucose", "58 mg/dL", "40–70"], ["Serum glucose (paired)", "94 mg/dL"], ["CSF/serum ratio", "0.62", "about 0.6; low below 0.4"]] },
      interp: { read: "Compare with serum.", means: "Low glucose suggests bacterial, fungal or TB infection, or carcinomatous meningitis.", here: "Normal." },
      med: 3.93, chg: 19.15, tat: "1 h"
    },
    "csf-gram": {
      value: "low", rphase: 4, when: "HD 3 · 11:00", ev: ["csf_infx_neg"],
      result: { rows: [["Gram stain", "Rare mononuclear cells; no organisms"], ["Culture", "No growth at 3 days"]] },
      interp: { read: "Bacterial infection.", means: "Standard with fever, meningismus or a neutrophilic CSF.", here: "Negative. Commonly sent with any LP; low yield here." },
      med: 12.89, chg: 112.6, tat: "3 days"
    },
    "csf-me": {
      value: "low", when: "HD 1 · 15:30", ev: ["csf_infx_neg"],
      result: { rows: [["Bacterial targets (6)", "Not detected"], ["Viral targets (7, incl. HSV-1/2, VZV, enterovirus)", "Not detected"], ["Cryptococcus", "Not detected"]] },
      interp: {
        read: "Multiplex PCR for common meningitis and encephalitis pathogens.",
        means: "Most useful with fever, meningismus, encephalopathy or pleocytosis above about 50 cells.",
        here: "Negative. With 7 cells, no fever and no encephalopathy, the pretest probability was very low; at about $417 Medicare this is the costliest CSF test she had."
      },
      med: 416.78, chg: 732.28, tat: "Same day"
    },
    "csf-vdrl": {
      value: "low", rphase: 4, when: "HD 2 · 11:00", result: { rows: [["CSF VDRL", "Nonreactive", "Nonreactive"]] },
      interp: {
        read: "Specific but insensitive for neurosyphilis.", means: "Indicated when serum treponemal tests are reactive.",
        here: "Nonreactive, and not needed with a nonreactive serum treponemal test."
      },
      med: 4.27, chg: 38.47, tat: "1–2 days"
    },
    ocb: {
      value: "reasonable", rphase: 5, when: "Day 7 · 11:00", ev: ["ocb_pos"],
      result: {
        rows: [
          ["CSF oligoclonal bands", "6 bands", "< 2", "A"],
          ["Serum oligoclonal bands", "None"],
          ["Pattern", "Type 2: CSF-restricted bands (intrathecal synthesis)", "", "A"]
        ]
      },
      interp: {
        read: "Bands in CSF that are absent from paired serum mean IgG is made inside the CNS.",
        means: "Two or more CSF-restricted bands count as positive CSF in the 2024 McDonald criteria and can substitute for dissemination in time[@Montalban2025 @Solomon2026].",
        here: "Positive."
      },
      med: 54.78, chg: 394.42, tat: "Send-out (5–7 days)"
    },
    iggi: {
      value: "low", rphase: 4, when: "HD 2 · 15:00", ev: ["iggi_high"],
      result: {
        rows: [
          ["CSF IgG", "5.2 mg/dL", "0.5–6.1"],
          ["CSF albumin", "24 mg/dL", "8–42"],
          ["Serum IgG", "1,020 mg/dL", "700–1600"],
          ["Serum albumin", "4,300 mg/dL", "3500–5000"],
          ["Albumin quotient (Q-alb)", "5.6 ×10⁻³", "< 5.9 ×10⁻³ at age 29"],
          ["IgG index", "0.91", "≤ 0.70", "H"]
        ]
      },
      interp: {
        read: "(CSF IgG ÷ serum IgG) ÷ (CSF albumin ÷ serum albumin).",
        means: "Less sensitive and specific than OCB or the κFLC index, and not part of the 2024 criteria.", here: "Raised. Adds little once OCB or κFLC is sent."
      },
      med: 31.33, chg: 164.15, tat: "1–2 days"
    },
    kflc: {
      value: "reasonable", rphase: 5, when: "Day 5 · 11:00", ev: ["kflc_high"],
      result: { rows: [["CSF κFLC", "2.25 mg/L"], ["Serum κFLC", "14.2 mg/L", "3.3–19.4"], ["Albumin quotient", "5.6 ×10⁻³"], ["κFLC index", "28.4", "< 6.1", "H"]] },
      interp: {
        read: "(CSF κFLC ÷ serum κFLC) ÷ albumin quotient. The 2024 criteria use a cutoff of 6.1.",
        means: "In a meta-analysis the κFLC index had 88% sensitivity and 89% specificity, not different from OCB[@Hegen2023]. A quantitative, cheaper alternative to OCB.",
        here: "Positive. One of OCB or κFLC is enough; ordering both plus an IgG index triples the work for one answer."
      },
      med: 39.93, chg: 188.33, tat: "Send-out (3–5 days)"
    },
    "csf-cyto": {
      value: "low", rphase: 4, when: "HD 3 · 10:00", ev: ["csf_cyto_neg"],
      result: { html: "<p><b>Specimen:</b> CSF, 10 mL, cytospin.</p><p><b>Diagnosis:</b> Negative for malignant cells. Small mature lymphocytes and rare monocytes.</p>" },
      interp: {
        read: "Malignant cells; sensitivity improves with larger volumes and repeat taps.", means: "For suspected leptomeningeal cancer or CNS lymphoma.",
        here: "Negative. Nothing suggested malignancy."
      },
      med: 68.81, chg: 180.77, tat: "2 days"
    },
    "csf-flow": {
      value: "low", rphase: 4, when: "HD 3 · 10:00", ev: ["csf_cyto_neg"],
      result: { rows: [["Population", "Predominantly CD3+ T cells; no clonal B- or T-cell population"]] },
      interp: { read: "Clonality.", means: "For suspected lymphoma.", here: "Negative. Not indicated; at about $278 Medicare and $1,246 typical charge." }, med: 277.58,
      chg: 1246.48, tat: "2 days"
    },
    "csf-lyme": {
      value: "low", rphase: 5, when: "Day 7 · 11:00", ev: ["csf_lyme_neg"], result: { rows: [["Lyme antibody index", "1.0", "< 1.5"]] },
      interp: {
        read: "Intrathecal Borrelia antibody production.", means: "Used when serology is positive and neuroborreliosis is suspected.",
        here: "Negative. Serum screen was negative."
      },
      med: 34.06, chg: 285.78, tat: "Send-out (5–7 days)"
    },
    "csf-ace": {
      value: "low", rphase: 4, when: "HD 3 · 11:00", result: { rows: [["CSF ACE", "1.1 U/L", "< 2.5"]] },
      interp: { read: "Poor accuracy for neurosarcoidosis.", means: "Not recommended as a screening test.", here: "Normal." }, med: 14.6, chg: 121.35, tat: "2–3 days"
    },
    "csf-hsv": {
      value: "low", when: "HD 1 · 15:30", ev: ["csf_infx_neg"], result: { rows: [["HSV-1 DNA", "Not detected"], ["HSV-2 DNA", "Not detected"]] },
      interp: { read: "HSV encephalitis.", means: "For encephalopathy, seizures or temporal lobe signs.", here: "Negative. No indication." }, med: 35.09, chg: 86.4,
      tat: "Same day"
    },
    "ct-head": {
      value: "low", when: "Day 0 · 14:35", ev: ["ct_normal"],
      result: {
        html: `<p><b>Technique:</b> axial CT of the head without contrast, 5 mm and 1.25 mm reconstructions.</p>
<p><b>Findings:</b> no intracranial hemorrhage, mass effect or midline shift. Gray–white differentiation preserved. Ventricles and sulci normal for age. No hyperdense dural venous sinus. Posterior fossa limited by beam-hardening, without gross abnormality. Paranasal sinuses and mastoids clear.</p>
<p><b>Impression:</b> no acute intracranial abnormality.</p>`
      },
      interp: {
        read: "CT is good for blood, large masses and hydrocephalus.",
        means: "It misses most small brainstem and white-matter lesions, and a normal CT does not exclude venous sinus thrombosis.",
        here: "Normal, as it usually is in an INO. It did not answer the question; MRI does."
      },
      med: 106.55, chg: 563.09, tat: "1 h"
    },
    "mri-brain-wwo": {
      value: "core", when: "Day 0 · 19:30",
      ev: ["mri_multifocal", "mri_mlf_lesion", "dwi_no_restrict", "gd_pattern", "cvs_pos", "prl_pos", "no_meningeal_enh", "swi_no_bleed"], abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D FLAIR (1 mm) with axial and coronal reformats; axial T2; axial DWI (b 0 and 1000 s/mm²) with ADC; 3D susceptibility-weighted imaging (0.8 mm) with filtered phase and FLAIR* (FLAIR × SWI); sagittal 3D T1-weighted gradient echo (1 mm) before and 5 minutes after gadobutrol 7.2 mL IV.</p>
<p><b>Comparison:</b> CT head, same day.</p>
<p><b>Findings:</b> 13 T2/FLAIR-hyperintense white-matter lesions, ovoid, several oriented perpendicular to the lateral ventricles.</p>
<table class="res lestab"><thead><tr><th>Location</th><th>Size</th><th>T1</th><th>Gd</th><th>Central vein</th></tr></thead><tbody>
<tr><td><b>Infratentorial:</b> right dorsal paramedian pontine tegmentum at the floor of the 4th ventricle (right MLF)</td><td>7&nbsp;mm</td><td>Mildly low</td><td><b>Nodular</b></td><td>n/a</td></tr>
<tr><td><b>Periventricular:</b> right frontal, above the frontal horn</td><td>11&nbsp;mm</td><td>Mildly low</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> right, lateral to the body of the lateral ventricle</td><td>10&nbsp;mm</td><td>Mildly low</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> left, lateral to the body of the lateral ventricle</td><td>12&nbsp;mm</td><td><b>Markedly low</b></td><td>—</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> left peritrigonal</td><td>11&nbsp;mm</td><td><b>Markedly low</b></td><td>—</td><td>Yes · <b>paramagnetic rim</b></td></tr>
<tr><td><b>Periventricular:</b> right peritrigonal</td><td>8&nbsp;mm</td><td>Mildly low</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Corpus callosum:</b> undersurface of the body, left paramedian</td><td>8&nbsp;mm</td><td>Mildly low</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Corpus callosum:</b> splenium, right paramedian</td><td>5&nbsp;mm</td><td>Iso</td><td>—</td><td>No</td></tr>
<tr><td><b>Deep white matter:</b> right frontal centrum semiovale</td><td>10&nbsp;mm</td><td>Mildly low</td><td><b>Open ring</b> (open toward the cortex)</td><td>Yes</td></tr>
<tr><td><b>Deep white matter:</b> left parietal centrum semiovale</td><td>7&nbsp;mm</td><td>Iso</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Temporal white matter:</b> right, near the temporal horn</td><td>7&nbsp;mm</td><td>Iso</td><td>—</td><td>Yes</td></tr>
<tr><td><b>Juxtacortical:</b> left superior frontal gyrus</td><td>8&nbsp;mm</td><td>Iso</td><td>—</td><td>No</td></tr>
<tr><td><b>Juxtacortical:</b> right supramarginal gyrus</td><td>6&nbsp;mm</td><td>Iso</td><td>—</td><td>No</td></tr>
</tbody></table>
<p><b>Diffusion:</b> no restricted diffusion. Lesions have raised ADC, including the pontine lesion.</p>
<p><b>Susceptibility:</b> central vein sign in 9 of 12 supratentorial lesions (75%), seen in two planes on SWI and FLAIR*. One paramagnetic rim lesion (left peritrigonal): a thin dark rim on SWI and phase around most of the lesion edge on consecutive slices. No microhemorrhages, cavernous malformation or superficial siderosis.</p>
<p><b>Other:</b> no leptomeningeal or pachymeningeal enhancement. Normal ventricular size. Dural venous sinuses enhance normally on the post-contrast T1 images. Normal pituitary and craniocervical junction. Orbits partly included, unremarkable.</p>
<p><b>Impression:</b></p><ol>
<li>Multifocal white-matter lesions in periventricular, juxtacortical and infratentorial locations, with simultaneous enhancing (right MLF, nodular; right frontal, open ring) and non-enhancing lesions. Central vein sign in 75% of supratentorial lesions and one paramagnetic rim lesion. Highly suggestive of demyelinating disease, favoring multiple sclerosis.</li>
<li>The right dorsal pontine lesion matches the clinical right internuclear ophthalmoplegia.</li>
<li>No acute infarct, hemorrhage or mass. Recommend MRI of the cervical and thoracic spinal cord.</li></ol>`,
        viewer: "brain", images: ["k_pons", "k_flair", "k_swi", "k_ring"]
      },
      interp: {
        read: "Count locations for dissemination in space (periventricular, juxtacortical/cortical, infratentorial, spinal cord, optic nerve) and look for dissemination in time (enhancing and non-enhancing lesions together). Then check susceptibility imaging for the central vein sign (Select-6: at least six positive lesions, or, with fewer than ten lesions, more positive than negative ones) and for paramagnetic rims.",
        means: "The 2024 McDonald criteria need typical lesions in at least 2 of 5 regions, plus DIT or a substitute: positive CSF, a κFLC index ≥ 6.1, the Select-6 central vein sign, or DIS in 4 or more regions[@Montalban2025 @Solomon2026]. MRI for diagnosis should cover brain and cord and include susceptibility-sensitive imaging[@Barkhof2025]. The central vein sign had a pooled sensitivity of 97% and specificity of 90%, counted as a vein in at least 37.5% of the lesions[@Baiamonte2026]; one or more paramagnetic rim lesions had 93% specificity and 52% sensitivity[@Maggi2020].",
        here: "DIS (periventricular, juxtacortical, infratentorial) and DIT (enhancing and non-enhancing lesions) are both met on this one scan, with central veins in 9 of 12 lesions. No restricted diffusion, so not an acute infarct.",
        pre: {
          read: "Look at lesion location, shape and orientation, enhancement pattern, diffusion and the susceptibility series.",
          means: "Lesion pattern, enhancement and susceptibility features separate inflammatory, vascular, infectious and neoplastic causes."
        }
      },
      med: 316.97, chg: 1918.76, tat: "2 h"
    },
    "mri-brain-wo": {
      value: "reasonable", when: "Day 0 · 19:30", ev: ["mri_multifocal", "mri_mlf_lesion", "dwi_no_restrict", "cvs_pos", "prl_pos", "swi_no_bleed"], abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D FLAIR (1 mm) with axial and coronal reformats; axial T2; axial DWI (b 0 and 1000 s/mm²) with ADC; 3D susceptibility-weighted imaging (0.8 mm) with filtered phase and FLAIR* (FLAIR × SWI); sagittal 3D T1-weighted gradient echo (1 mm) (no contrast given).</p>
<p><b>Comparison:</b> CT head, same day.</p>
<p><b>Findings:</b> 13 T2/FLAIR-hyperintense white-matter lesions, ovoid, several oriented perpendicular to the lateral ventricles.</p>
<table class="res lestab"><thead><tr><th>Location</th><th>Size</th><th>T1</th><th>Gd</th><th>Central vein</th></tr></thead><tbody>
<tr><td><b>Infratentorial:</b> right dorsal paramedian pontine tegmentum at the floor of the 4th ventricle (right MLF)</td><td>7&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>n/a</td></tr>
<tr><td><b>Periventricular:</b> right frontal, above the frontal horn</td><td>11&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> right, lateral to the body of the lateral ventricle</td><td>10&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> left, lateral to the body of the lateral ventricle</td><td>12&nbsp;mm</td><td><b>Markedly low</b></td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Periventricular:</b> left peritrigonal</td><td>11&nbsp;mm</td><td><b>Markedly low</b></td><td>not given</td><td>Yes · <b>paramagnetic rim</b></td></tr>
<tr><td><b>Periventricular:</b> right peritrigonal</td><td>8&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Corpus callosum:</b> undersurface of the body, left paramedian</td><td>8&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Corpus callosum:</b> splenium, right paramedian</td><td>5&nbsp;mm</td><td>Iso</td><td>not given</td><td>No</td></tr>
<tr><td><b>Deep white matter:</b> right frontal centrum semiovale</td><td>10&nbsp;mm</td><td>Mildly low</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Deep white matter:</b> left parietal centrum semiovale</td><td>7&nbsp;mm</td><td>Iso</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Temporal white matter:</b> right, near the temporal horn</td><td>7&nbsp;mm</td><td>Iso</td><td>not given</td><td>Yes</td></tr>
<tr><td><b>Juxtacortical:</b> left superior frontal gyrus</td><td>8&nbsp;mm</td><td>Iso</td><td>not given</td><td>No</td></tr>
<tr><td><b>Juxtacortical:</b> right supramarginal gyrus</td><td>6&nbsp;mm</td><td>Iso</td><td>not given</td><td>No</td></tr>
</tbody></table>
<p><b>Diffusion:</b> no restricted diffusion. Lesions have raised ADC, including the pontine lesion.</p>
<p><b>Susceptibility:</b> central vein sign in 9 of 12 supratentorial lesions (75%), seen in two planes on SWI and FLAIR*. One paramagnetic rim lesion (left peritrigonal): a thin dark rim on SWI and phase around most of the lesion edge on consecutive slices. No microhemorrhages, cavernous malformation or superficial siderosis.</p>
<p><b>Other:</b> Normal ventricular size. Normal venous flow voids. Normal pituitary and craniocervical junction. Orbits partly included, unremarkable.</p>
<p><b>Impression:</b></p><ol>
<li>Multifocal white-matter lesions in periventricular, juxtacortical and infratentorial locations. No contrast was given, so dissemination in time cannot be assessed by enhancement. Central vein sign in 75% of supratentorial lesions and one paramagnetic rim lesion. Highly suggestive of demyelinating disease, favoring multiple sclerosis.</li>
<li>The right dorsal pontine lesion matches the clinical right internuclear ophthalmoplegia.</li>
<li>No acute infarct, hemorrhage or mass. Recommend MRI of the cervical and thoracic spinal cord.</li></ol>`,
        viewer: "brain", images: ["k_pons", "k_flair", "k_swi"]
      },
      interp: {
        read: "Count locations for dissemination in space (periventricular, juxtacortical/cortical, infratentorial, spinal cord, optic nerve) and look for dissemination in time (enhancing and non-enhancing lesions together). Then check susceptibility imaging for the central vein sign and paramagnetic rims.",
        means: "Without gadolinium, DIT must come from something else: positive CSF, κFLC, the central vein sign, 4 or more DIS regions, or a follow-up scan.",
        here: "Here the central vein sign (Select-6) and 4 DIS regions (with the spinal cord) would substitute for DIT, but the contrast scan also shows which lesions are active. In a first presentation, most protocols give gadolinium.",
        pre: {
          read: "Look at lesion location, shape and orientation, enhancement pattern, diffusion and the susceptibility series.",
          means: "Lesion pattern, enhancement and susceptibility features separate inflammatory, vascular, infectious and neoplastic causes."
        }
      },
      med: 195.4, chg: 1290.96, tat: "2 h"
    },
    "mri-orbits": {
      value: "low", when: "Day 0 · 19:30", ev: ["orbits_normal"],
      result: {
        html: "<p><b>Technique:</b> coronal and axial fat-saturated T2 and post-gadolinium fat-saturated T1 of the orbits.</p><p><b>Findings:</b> optic nerves normal in caliber and signal, without enhancement. Optic nerve sheaths normal. Extraocular muscles normal in size and signal. No orbital mass or inflammation.</p><p><b>Impression:</b> normal MRI of the orbits.</p>"
      },
      interp: {
        read: "Optic nerve signal and enhancement; muscle size for thyroid eye disease and myositis.",
        means: "An optic nerve lesion counts toward DIS in the 2024 criteria, but MRI of the orbits is usually reserved for visual symptoms.",
        here: "Normal. No visual symptoms; OCT covered the optic nerve question at a tenth of the cost."
      },
      med: 337.02, chg: 1955.9, tat: "2 h"
    },
    "mra-head": {
      value: "reasonable", when: "Day 0 · 19:30", ev: ["mra_normal"],
      result: {
        html: "<p><b>Technique:</b> 3D time-of-flight MRA of the circle of Willis.</p><p><b>Findings:</b> normal intracranial internal carotid, anterior, middle and posterior cerebral arteries. Codominant vertebral arteries; normal basilar artery. No stenosis, occlusion, aneurysm or vascular malformation.</p><p><b>Impression:</b> normal intracranial MRA.</p>"
      },
      interp: {
        read: "Arterial stenosis, occlusion, aneurysm.", means: "Relevant when an acute infarct or a vascular malformation is on the table.",
        here: "Normal. Reasonable on the evening of the consult (smoker, estrogen, neck strain), unnecessary in hindsight once DWI showed no infarct."
      },
      med: 214.77, chg: 1317.56, tat: "2 h"
    },
    "mra-neck": {
      value: "reasonable", when: "Day 0 · 19:30", ev: ["mra_normal"],
      result: {
        html: "<p><b>Technique:</b> 2D and 3D time-of-flight MRA of the neck with axial fat-saturated T1.</p><p><b>Findings:</b> normal cervical internal carotid and vertebral arteries. No intramural hematoma on fat-saturated T1, no stenosis, flap or pseudoaneurysm.</p><p><b>Impression:</b> no cervical artery dissection.</p>"
      },
      interp: {
        read: "Look for a crescent of intramural blood on fat-saturated T1 and a tapered narrowing.",
        means: "Head or neck pain was present in 88% of patients with vertebral artery dissection and ischemia or hemorrhage in one series[@Arnold2006], and is a cause of brainstem infarction in young adults[@Debette2009].",
        here: "Normal. A defensible order at the time of the consult; the DWI result made it unnecessary."
      },
      med: 214.77, chg: 1316.83, tat: "2 h"
    },
    mrv: {
      value: "low", when: "Day 0 · 19:30", ev: ["mrv_normal"],
      result: {
        html: "<p><b>Technique:</b> 2D time-of-flight MR venography of the head.</p><p><b>Findings:</b> normal flow in the superior sagittal, transverse, sigmoid and straight sinuses, internal cerebral veins and vein of Galen. No thrombosis. No transverse sinus stenosis.</p><p><b>Impression:</b> normal MR venogram.</p>"
      },
      interp: {
        read: "Flow gaps and filling defects; transverse sinus stenosis is common in IIH.",
        means: "Combined oral contraceptives raise the odds of cerebral venous thrombosis (OR 5.6 in a meta-analysis)[@Dentali2006], and headache is its most common symptom[@Bousser2007].",
        here: "Normal. After the exam (no papilledema, no abduction deficit) and a brain MRI with post-contrast images, the case for a dedicated venogram was weak."
      },
      med: 214.77, chg: 1317.56, tat: "2 h"
    },
    "cta-hn": {
      value: "low", when: "Day 0 · 17:10", ev: ["mra_normal"],
      result: {
        html: "<p><b>Technique:</b> CT angiography of the head and neck after 75 mL iodinated contrast.</p><p><b>Findings:</b> normal aortic arch branches, cervical carotid and vertebral arteries and circle of Willis. No dissection, stenosis, occlusion or aneurysm. Brain parenchyma unremarkable on source images.</p><p><b>Impression:</b> normal CTA of the head and neck.</p>"
      },
      interp: {
        read: "Arterial lumen and wall.", means: "Fast and widely available for suspected stroke or dissection.",
        here: "Normal. Duplicates MRA, adds radiation and iodinated contrast, and does not answer the demyelination question."
      },
      tat: "1 h"
    },
    "mri-c-wwo": {
      value: "core", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "C", abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 (1 mm) and sagittal 3D T1 MPRAGE (1 mm) before and after gadobutrol 7.2 mL IV, with axial reformats.</p>
<p><b>Findings:</b> normal alignment, vertebral body heights and marrow signal. Discs well hydrated; no disc herniation, canal or foraminal stenosis, or cord compression.</p>
<p><b>Cord:</b> a T2-hyperintense lesion in the <b>right dorsolateral cord at C3–C4</b>, 12 mm craniocaudal, about 5 × 4 mm in cross-section, involving less than half of the cord area. No cord swelling. No enhancement. No other cervical cord lesion. Cervicomedullary junction and the visualized lower medulla normal.</p>
<p><b>Impression:</b> short, peripheral, non-enhancing demyelinating-type lesion in the right dorsolateral cervical cord at C3–C4. No compressive myelopathy.</p>`,
        viewer: "spine", images: ["k_cord"]
      },
      interp: {
        read: "MS cord lesions are short (under 3 vertebral segments), peripheral, and occupy less than half the cord area.",
        means: "Long lesions (3 or more segments) or central, swollen lesions point to NMOSD, MOGAD, infection, sarcoid or B12/copper deficiency. Cord lesions at onset predict later disability (OR 4.71 for secondary progression in one cohort)[@Brownlee2019].",
        here: "Adds the spinal cord as a fourth DIS region. The right dorsolateral position fits her right-sided upper motor neuron signs, reduced right toe vibration, Lhermitte sign and the right-hand episode 14 months ago.",
        pre: { read: "Length, position in the cord, swelling and enhancement.", means: "Cord findings add a DIS region and narrow the differential." }
      },
      med: 317.98, chg: 1907.46, tat: "3 h"
    },
    "mri-t-wwo": {
      value: "core", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "T", abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 and sagittal 3D T1 MPRAGE before and after gadobutrol, with axial reformats.</p>
<p><b>Findings:</b> normal thoracic kyphosis, vertebral heights and marrow signal. No disc herniation or stenosis.</p>
<p><b>Cord:</b> a small T2-hyperintense lesion in the <b>left lateral cord at T6</b>, 7 mm craniocaudal, about 3 × 4 mm, without swelling or enhancement. No other lesion. The conus medullaris ends at L1 with normal signal.</p>
<p><b>Impression:</b> small non-enhancing demyelinating-type lesion of the thoracic cord at T6. Normal conus.</p>`,
        viewer: "spine", images: ["k_cord"]
      },
      interp: {
        read: "MS cord lesions are short (under 3 vertebral segments), peripheral, and occupy less than half the cord area.",
        means: "Thoracic lesions are often silent, as this one is. The conus sits at T12–L1, so it is covered by the thoracic study.",
        here: "Silent cord lesion. Confirms the cord region and adds prognostic information.",
        pre: { read: "Length, position in the cord, swelling and enhancement.", means: "Cord findings add a DIS region and narrow the differential." }
      },
      med: 318.64, chg: 1899.28, tat: "3 h"
    },
    "mri-l-wwo": {
      value: "low", when: "HD 1 · 10:40", segment: "L",
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 and sagittal 3D T1 MPRAGE before and after gadobutrol, with axial reformats. The field of view ends at the upper sacrum.</p>
<p><b>Findings:</b> normal lumbar alignment, vertebral heights and marrow signal. Discs well hydrated; no herniation, canal or foraminal stenosis. The conus medullaris ends at L1 with normal signal. Normal cauda equina without thickening or enhancement.</p>
<p><b>Impression:</b> normal MRI of the lumbar spine.</p>`,
        viewer: "spine"
      },
      interp: {
        read: "There is no spinal cord below L1–L2.",
        means: "Lumbar imaging cannot show MS cord lesions and often shows incidental disc findings: disc bulges are reported in about 30% of asymptomatic 20-year-olds and 40% of 30-year-olds[@Brinjikji2015].",
        here: "Normal. It could not have helped, and an incidental bulge could have started its own cascade. About $318 Medicare and $1,850 typical charge."
      },
      med: 318.31, chg: 1849.76, tat: "3 h"
    },
    "mri-c-wo": {
      value: "reasonable", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "C", abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 (1 mm) and sagittal 3D T1 MPRAGE (1 mm) without contrast, with axial reformats.</p>
<p><b>Findings:</b> normal alignment, vertebral body heights and marrow signal. Discs well hydrated; no disc herniation, canal or foraminal stenosis, or cord compression.</p>
<p><b>Cord:</b> a T2-hyperintense lesion in the <b>right dorsolateral cord at C3–C4</b>, 12 mm craniocaudal, about 5 × 4 mm in cross-section, involving less than half of the cord area. No cord swelling. No other cervical cord lesion. Cervicomedullary junction and the visualized lower medulla normal.</p>
<p><b>Impression:</b> short, peripheral, demyelinating-type lesion in the right dorsolateral cervical cord at C3–C4. No compressive myelopathy.</p>`,
        viewer: "spine", images: ["k_cord"]
      },
      interp: {
        read: "MS cord lesions are short (under 3 vertebral segments), peripheral, and occupy less than half the cord area.",
        means: "Long lesions (3 or more segments) or central, swollen lesions point to NMOSD, MOGAD, infection, sarcoid or B12/copper deficiency. Cord lesions at onset predict later disability (OR 4.71 for secondary progression in one cohort)[@Brownlee2019].",
        here: "Shows the same lesion. Contrast adds activity information; whether to give it for the cord at diagnosis varies between centers.",
        pre: { read: "Length, position in the cord, swelling and enhancement.", means: "Cord findings add a DIS region and narrow the differential." }
      },
      med: 190.72, chg: 1233.04, tat: "3 h"
    },
    "mri-t-wo": {
      value: "reasonable", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "T", abn: true,
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 and sagittal 3D T1 MPRAGE without contrast, with axial reformats.</p>
<p><b>Findings:</b> normal thoracic kyphosis, vertebral heights and marrow signal. No disc herniation or stenosis.</p>
<p><b>Cord:</b> a small T2-hyperintense lesion in the <b>left lateral cord at T6</b>, 7 mm craniocaudal, about 3 × 4 mm, without swelling. No other lesion. The conus medullaris ends at L1 with normal signal.</p>
<p><b>Impression:</b> small demyelinating-type lesion of the thoracic cord at T6. Normal conus.</p>`,
        viewer: "spine", images: ["k_cord"]
      },
      interp: {
        read: "MS cord lesions are short (under 3 vertebral segments), peripheral, and occupy less than half the cord area.",
        means: "Thoracic lesions are often silent, as this one is. The conus sits at T12–L1, so it is covered by the thoracic study.",
        here: "Silent cord lesion. Confirms the cord region and adds prognostic information.",
        pre: { read: "Length, position in the cord, swelling and enhancement.", means: "Cord findings add a DIS region and narrow the differential." }
      },
      med: 190.39, chg: 1260.01, tat: "3 h"
    },
    "mri-l-wo": {
      value: "low", when: "HD 1 · 10:40", segment: "L",
      result: {
        html: `<p><b>Technique:</b> 3 T. Sagittal 3D T2 and sagittal 3D T1 MPRAGE without contrast, with axial reformats. The field of view ends at the upper sacrum.</p>
<p><b>Findings:</b> normal lumbar alignment, vertebral heights and marrow signal. Discs well hydrated; no herniation, canal or foraminal stenosis. The conus medullaris ends at L1 with normal signal. Normal cauda equina without thickening.</p>
<p><b>Impression:</b> normal MRI of the lumbar spine.</p>`,
        viewer: "spine"
      },
      interp: {
        read: "There is no spinal cord below L1–L2.",
        means: "Lumbar imaging cannot show MS cord lesions and often shows incidental disc findings: disc bulges are reported in about 30% of asymptomatic 20-year-olds and 40% of 30-year-olds[@Brinjikji2015].",
        here: "Normal. It could not have helped, and an incidental bulge could have started its own cascade. About $192 Medicare and $1,235 typical charge."
      },
      med: 191.72, chg: 1235.09, tat: "3 h"
    },
    cxr: {
      value: "low", when: "HD 1 · 12:00", ev: ["cxr_normal"],
      result: {
        html: "<p><b>Findings:</b> clear lungs. Normal heart size and mediastinal contours. No hilar adenopathy. No effusion.</p><p><b>Impression:</b> normal chest radiograph.</p>"
      },
      interp: {
        read: "Hilar adenopathy suggests sarcoidosis.", means: "Chest imaging is the useful first step when neurosarcoidosis is suspected.",
        here: "Normal. No clinical features of sarcoidosis."
      },
      med: 33.07, chg: 89.42, tat: "1 h"
    },
    "ct-chest": {
      value: "low", when: "HD 1 · 16:00", ev: ["ct_chest_normal"],
      result: {
        html: "<p><b>Findings:</b> no mediastinal or hilar lymphadenopathy. Clear lungs without nodules or interstitial change.</p><p><b>Impression:</b> normal CT of the chest.</p>"
      },
      interp: {
        read: "More sensitive than a radiograph for sarcoid adenopathy.", means: "Reserved for real suspicion of sarcoidosis or malignancy.",
        here: "Normal. Radiation without a question to answer."
      },
      med: 132.6, chg: 671.96, tat: "2 h"
    },
    tte: {
      value: "low", when: "HD 1 · 15:00", ev: ["tte_normal"],
      result: {
        html: "<p><b>Findings:</b> normal left ventricular size and function (EF 62%). Normal valves. No intracardiac thrombus. Agitated saline: no right-to-left shunt at rest or with Valsalva.</p><p><b>Impression:</b> normal echocardiogram.</p>"
      },
      interp: { read: "Cardiac source of emboli.", means: "Part of the workup of an ischemic stroke.", here: "Normal. No infarct on DWI, so no indication." },
      med: 196.73, chg: 690.55, tat: "Same day"
    },
    carotid: {
      value: "low", when: "HD 1 · 14:00", ev: ["carotid_normal"],
      result: {
        html: "<p><b>Findings:</b> normal flow velocities in both carotid systems. No plaque. Antegrade vertebral flow bilaterally.</p><p><b>Impression:</b> normal carotid duplex.</p>"
      },
      interp: {
        read: "Carotid stenosis.", means: "Anterior-circulation question.",
        here: "Normal and irrelevant to a pontine lesion; the vertebral arteries are better seen on MRA."
      },
      med: 189.05, chg: 531.14, tat: "Same day"
    },
    oct: {
      value: "reasonable", when: "HD 1 · 11:40", ev: ["oct_normal"],
      result: {
        rows: [
          ["pRNFL, global", "OD 98 µm · OS 97 µm", "80–110"],
          ["pRNFL inter-eye difference", "1 µm", "< 6"],
          ["GCIPL, average", "OD 82 µm · OS 81 µm", "70–90"],
          ["GCIPL inter-eye difference", "1 µm", "< 4"],
          ["Disc", "No swelling OU"]
        ]
      },
      interp: {
        read: "Under the 2024 criteria the optic nerve counts as a fifth location when the inter-eye difference is ≥ 6 µm (pRNFL) or ≥ 4 µm (GCIPL), with quality control and no better explanation[@Saidha2025].",
        means: "Cheap and quick; also shows disc swelling objectively.",
        here: "Normal and symmetric: no optic nerve involvement, and no disc swelling to support raised pressure."
      },
      med: 30.73, chg: 111.03, tat: "Same day"
    },
    vep: {
      value: "low", rphase: 4, when: "HD 2 · 14:00", ev: ["vep_normal"],
      result: {
        rows: [["P100 latency OD", "104 ms", "< 115"], ["P100 latency OS", "106 ms", "< 115"], ["Inter-eye difference", "2 ms", "< 8"], ["Amplitudes", "Normal and symmetric"]]
      },
      interp: {
        read: "Delayed P100 latency suggests demyelination of the optic pathway.",
        means: "Accepted as optic nerve evidence in the 2024 criteria, but technique- and center-dependent[@Saidha2025].", here: "Normal. Added nothing to the OCT."
      },
      med: 67.8, chg: 225.19, tat: "1–2 days"
    },
    vf: {
      value: "low", when: "HD 1 · 12:10", ev: ["vf_normal"], result: { rows: [["OD", "Full; reliable", "MD −0.4 dB"], ["OS", "Full; reliable", "MD −0.6 dB"]] },
      interp: {
        read: "Field loss patterns.", means: "Enlarged blind spot and nasal loss in papilledema; central scotoma in optic neuritis.",
        here: "Normal. No visual symptoms and no papilledema."
      },
      med: 63.8, chg: 150.15, tat: "Same day"
    },
    eeg: {
      value: "low", when: "HD 1 · 16:00",
      result: { html: "<p>Posterior dominant rhythm 10 Hz, reactive. No focal slowing, no epileptiform discharges. Normal awake and drowsy EEG.</p>" },
      interp: { read: "Background and epileptiform activity.", means: "For seizures or encephalopathy.", here: "Normal. Not indicated." }, med: 413.5, chg: 701.62,
      tat: "Same day"
    },
    oph: {
      value: "reasonable", when: "HD 1 · 11:40", ev: ["ino_right", "no_papilledema", "no_ted_signs"], abn: true,
      result: {
        html: "<p><b>Exam:</b> VA 20/20 OU. Color plates full. No RAPD. Dilated fundus: sharp discs, no edema (Frisén 0), spontaneous venous pulsations, normal maculae. No proptosis, lid retraction or conjunctival injection. IOP 15/16. Prism cover test: orthophoric at distance in primary gaze, 4Δ exophoria at near, 2Δ right hypertropia in primary gaze. Right adduction −1 with slow adducting saccades and left abducting nystagmus.</p><p><b>Impression:</b> right internuclear ophthalmoplegia with a small skew deviation. No papilledema. No orbital signs. OCT normal.</p><p><b>Recommendations:</b> no driving while diplopic; occlude one eye or use a frosted lens on one side of the glasses for symptomatic relief; recheck in 6–8 weeks.</p>"
      },
      interp: {
        read: "Measured alignment and a dilated fundus exam.",
        means: "Confirms the localization and rules out papilledema with more confidence than an undilated bedside exam.",
        here: "Answers the ED’s question directly: no papilledema. The deviation is internuclear, not a sixth nerve palsy."
      },
      tat: "Same day"
    },
    rheum: {
      value: "low", rphase: 4, when: "HD 2 · 14:00",
      result: {
        html: "<p>Asked to evaluate a positive ANA (1:80, speckled). No arthritis, rash, ulcers, serositis, sicca, Raynaud or cytopenias. ENA, dsDNA and complement normal.</p><p><b>Impression:</b> low-titer ANA without features of systemic autoimmune disease, as seen in about 13% of healthy people. No further rheumatologic testing recommended.</p>"
      },
      interp: {
        read: "Professional opinion.", means: "Valuable when a systemic disease is clinically suspected.",
        here: "Here it closed a loop opened by a screening test that did not need to be sent."
      },
      tat: "Next day"
    },
    idc: {
      value: "low", rphase: 4, when: "HD 2 · 14:00",
      result: { html: "<p>No fever, exposures or CSF findings suggesting infection. Lyme serology negative. No further infectious workup recommended.</p>" },
      interp: { read: "Professional opinion.", means: "For atypical CSF, immunosuppression, travel or exposures.", here: "Not needed." }, tat: "Next day"
    },
    ivmp: {
      value: "reasonable", when: "HD 1 · 13:30",
      result: {
        rows: [
          ["Doses given", "HD 1 13:30 · HD 2 12:45 · HD 3 12:50"],
          ["Glucose (post-dose peak)", "168 · 152 · 141 mg/dL"],
          ["Side effects", "Insomnia, metallic taste"],
          ["Diplopia", "Unchanged at discharge; improving by the clinic visit"]
        ]
      },
      interp: {
        read: "High-dose steroids for a relapse.",
        means: "Steroids speed recovery but do not change long-term disability[@Brusaferri2000]. Oral methylprednisolone 1,000 mg was non-inferior to IV in COPOUSEP (81% vs 80% improved at day 28)[@LePage2015].",
        here: "Reasonable for a symptomatic brainstem attack that stopped her driving. Oral treatment at home would have done the same job."
      },
      med: 354.42, chg: 2138.16, tat: "HD 1–3"
    },
    "oral-steroid": {
      value: "reasonable", when: "Day 0 · 21:00",
      result: {
        rows: [["Prescription", "Prednisone 50 mg, take 25 tablets each morning with food × 3 days"], ["Advice", "Glucose and mood effects, insomnia; famotidine optional"]]
      },
      interp: {
        read: "Oral alternative.",
        means: "Oral prednisone 1,250 mg gave a 24-hour systemic exposure similar to 1 g IV methylprednisolone in a small study (n = 16)[@Morrow2004]; oral methylprednisolone was non-inferior to IV in a randomized trial[@LePage2015].",
        here: "A cost-aware option: about $11 of tablets (Medicaid acquisition cost) versus about $354 Medicare for IV drug and infusion."
      },
      med: 11.05, chg: null, tat: "Outpatient"
    }
  }
}

});

/* ===================================================================================================================== second part */
(function(){
const I = PACKS.ino.orders.items;
/* a copy of a study that is already written, for the same scan under another name */
const like = (id, over) => { const o = Object.assign({}, I[id], over); ["med", "chg", "tat"].forEach(k => delete o[k]); o.interp = Object.assign({}, I[id].interp, over.interp); return o; };

CASEPACK({ id: "ino",
orders: { items: {

/* ---------- brain imaging */
"mri-ms": like("mri-brain-wwo", { value: "core", interp: { here: "The same scan with its sequences named in the order. Ask for 3D FLAIR and susceptibility images whenever demyelination is on the list." } }),
"mri-dwi": {
  value: "low", when: "Day 0 · 18:10", ev: ["mri_multifocal", "mri_mlf_lesion", "dwi_no_restrict", "swi_no_bleed"], abn: true,
  result: { viewer: "brain", text: "TECHNIQUE: 3 T. Diffusion with ADC, FLAIR and susceptibility-weighted images, 6 minutes, no contrast.\nFINDINGS:\n- No restricted diffusion.\n- Several ovoid FLAIR-bright lesions next to the ventricles, in the corpus callosum and under the cortex, and one of 7 mm in the right dorsal pons at the floor of the 4th ventricle.\n- No hemorrhage.\nIMPRESSION:\n- No acute infarct.\n- White-matter lesions in a pattern that suggests demyelination. A complete MRI without and with contrast is advised." },
  interp: { here: "It answers the stroke question and finds the lesions, and then she needs the complete scan anyway. One full study would have been enough." }
},
"mri-epi": {
  value: "low", when: "Day 0 · 19:30", ev: ["mri_multifocal", "mri_mlf_lesion", "dwi_no_restrict", "swi_no_bleed"], abn: true,
  result: { viewer: "brain", text: "TECHNIQUE: 3 T, epilepsy protocol, no contrast: 1 mm 3D T1 and FLAIR, coronal T2 through the hippocampi, diffusion, susceptibility-weighted images.\nFINDINGS:\n- Hippocampi are symmetric. No malformation of the cortex.\n- 13 ovoid white-matter lesions: next to the ventricles, in the corpus callosum, under the cortex, and one of 7 mm in the right dorsal pons.\n- No restricted diffusion. No hemorrhage.\nIMPRESSION:\n- No epileptogenic lesion.\n- White-matter lesions that suggest demyelination." },
  interp: { here: "Built for another question. The lesions show up because the protocol contains a 3D FLAIR." }
},
"mri-epi-wwo": {
  value: "low", when: "Day 0 · 19:30", ev: ["mri_multifocal", "mri_mlf_lesion", "dwi_no_restrict", "swi_no_bleed", "gd_pattern"], abn: true,
  result: { viewer: "brain", text: "TECHNIQUE: 3 T, epilepsy protocol before and after gadolinium.\nFINDINGS:\n- Hippocampi are symmetric. No malformation of the cortex.\n- 13 ovoid white-matter lesions: next to the ventricles, in the corpus callosum, under the cortex, and one of 7 mm in the right dorsal pons.\n- Two lesions enhance: the pontine one, and one of 10 mm in the right frontal white matter as an open ring.\n- No restricted diffusion. No hemorrhage.\nIMPRESSION:\n- No epileptogenic lesion.\n- White-matter lesions of different ages that suggest demyelination." },
  interp: { here: "Built for another question, but with FLAIR and contrast it finds what matters." }
},
"mri-iac": {
  value: "low", when: "Day 0 · 19:30", ev: ["mri_mlf_lesion"], abn: true,
  result: { text: "TECHNIQUE: thin T2 and T1 images through the internal auditory canals and the posterior fossa, before and after gadolinium.\nFINDINGS:\n- Seventh and eighth nerves are normal. No mass in the cerebellopontine angle.\n- A 7 mm T2-bright, enhancing lesion in the right dorsal pons at the floor of the 4th ventricle, next to the midline.\nIMPRESSION: Right dorsal pontine lesion, probably inflammatory. MRI of the whole brain is advised." },
  interp: { here: "The slices happen to cross the place where the examination pointed. The rest of the brain is outside the field." }
},
"mri-cn": {
  value: "low", when: "Day 0 · 19:30", ev: ["mri_mlf_lesion"], abn: true,
  result: { text: "TECHNIQUE: high-resolution T2 (CISS) through the brainstem and cisterns, thin T1 before and after gadolinium.\nFINDINGS:\n- Cranial nerves III to XII are normal on both sides, without enhancement. Both sixth nerves are seen from the brainstem to the cavernous sinus.\n- Cavernous sinuses are normal.\n- A 7 mm T2-bright, enhancing lesion in the right dorsal pons at the floor of the 4th ventricle.\nIMPRESSION: Normal cranial nerves. Right dorsal pontine lesion, probably inflammatory. MRI of the whole brain is advised." },
  interp: { here: "The left sixth nerve, which the emergency department suspected, is normal. The lesion sits inside the brainstem." }
},
"mri-pit": {
  value: "low", when: "Day 0 · 19:30", abn: true,
  result: { text: "TECHNIQUE: thin-section MRI of the sella before and after gadolinium.\nFINDINGS:\n- Pituitary gland, stalk, chiasm and cavernous sinuses are normal. No hemorrhage.\n- At the edge of the field, a bright spot in the white matter next to the right frontal horn, incompletely covered.\nIMPRESSION: Normal pituitary. White-matter lesion, incompletely seen. MRI of the whole brain is advised." },
  interp: { here: "Headache with double vision can be pituitary apoplexy, but her fields, lids and pupils are normal. The slices are centered on the gland and not on the pons." }
},
"mri-nav": {
  value: "low", when: "HD 1 · 09:00", ev: ["gd_pattern"], abn: true,
  result: { viewer: "brain", text: "TECHNIQUE: 1 mm 3D T1 after gadolinium.\nFINDINGS: two enhancing lesions, 7 mm in the right dorsal pons (nodular) and 10 mm in the right frontal white matter (open ring). No mass effect.\nIMPRESSION: No surgical target. The open ring suggests demyelination." },
  interp: { here: "This scan is made to plan an operation, and none is planned." }
},
"mri-csf-flow": { value: "low", interp: { here: "Normal. The cerebellar tonsils sit where they should, and nothing in the history suggests a Chiari malformation." } },
"mrs": {
  value: "low", when: "HD 2 · 16:00", rphase: 4, abn: true,
  result: { text: "TECHNIQUE: proton MR spectroscopy, one voxel over the right frontal lesion and a mirror voxel on the left.\nFINDINGS:\n- Right frontal lesion: raised choline, lower N-acetylaspartate, a small lactate peak, no lipid.\n- Mirror voxel: normal.\nIMPRESSION: Not specific. Active demyelination and tumor can both look like this." },
  interp: { here: "The chemistry cannot separate a fresh inflammatory lesion from a tumor. The open ring, the central veins and the company of the other lesions can." }
},
"mrp": {
  value: "low", when: "HD 1 · 11:20", rphase: 4,
  result: { text: "TECHNIQUE: dynamic susceptibility contrast perfusion.\nFINDINGS: No raised blood volume in the enhancing right frontal lesion or in the pons. Symmetric flow elsewhere.\nIMPRESSION: Nothing to suggest a high-grade tumor." },
  interp: { here: "Low blood volume agrees with inflammation. The standard MRI had already said so." }
},
"dti": {
  value: "low", when: "HD 2 · 16:00", rphase: 4,
  result: { text: "TECHNIQUE: diffusion tensor imaging with tractography.\nFINDINGS: Tracts run normally and are not displaced. Lower anisotropy inside the larger lesions.\nIMPRESSION: No displacement of the corticospinal tracts." },
  interp: { here: "Surgeons use it to plan an operation. The examination has already shown that a tract is damaged." }
},
"vwmri": { value: "low", ev: ["mra_normal"], interp: { here: "Normal walls: no dissection and no inflammation of the large arteries." } },
"mra-neck-w": { value: "low", ev: ["mra_normal"], interp: { here: "Normal. Only worth asking after an abrupt onset, neck pain that persists, or an infarct on the diffusion images." } },
"mrv-w": { value: "low", ev: ["mrv_normal"], interp: { here: "Normal veins. Sharp discs, venous pulsations and full movement of the left eye had made a clot unlikely." } },
"ctv": {
  value: "low", ev: ["mrv_normal"],
  interp: { here: "Normal, and it is the scan the emergency department asked about. It rules out a clot and leaves her real question open: which eye fails, and why? With sharp discs and a left eye that moves fully outward, the first scan should show the brainstem." }
},
"cta-head": { value: "low", ev: ["mra_normal"], interp: { here: "Normal arteries. It cannot show inflammation in the brainstem." } },
"cta-neck": { value: "low", ev: ["mra_normal"], interp: { here: "No dissection. Reasonable to think of after a neck strain, but the course over five days and the signs on the right side of the body do not fit one artery." } },
"cta-ctp": { value: "low", ev: ["ct_normal", "mra_normal"], interp: { here: "The stroke package is made for the first hours. Five days after the onset nothing in it could change her treatment tonight." } },
"ctp": { value: "low", interp: { here: "Normal. Perfusion maps cover the brainstem poorly, and five days after the onset they cannot help." } },
"ct-head-w": {
  value: "low",
  result: { text: "TECHNIQUE: axial CT of the head after intravenous contrast.\nFINDINGS: No mass, hemorrhage or swelling. No definite abnormal enhancement. The pons is blurred by streaks from the skull base.\nIMPRESSION: No mass. Small lesions of the brainstem and the white matter cannot be excluded." },
  interp: { here: "A normal CT is expected here and settles nothing. Lesions of a few millimeters need MRI." }
},
"ct-head-wwo": {
  value: "low", ev: ["ct_normal"],
  result: { text: "TECHNIQUE: axial CT of the head before and after intravenous contrast.\nFINDINGS: No hemorrhage, mass or swelling. No definite abnormal enhancement. The pons is blurred by streaks from the skull base.\nIMPRESSION: No mass. Small lesions of the brainstem and the white matter cannot be excluded." },
  interp: { here: "Twice the radiation for the same answer. Lesions of a few millimeters need MRI." }
},
"angio-brain": {
  value: "harm", when: "HD 1 · 15:30", rphase: 4, ev: ["mra_normal"],
  alert: { level: "stop", text: "Neurointerventional team: a catheter in the neck arteries can cause a stroke. MRI and MRA come first, and we see no question that they leave open." },
  result: { text: "TECHNIQUE: catheter angiography of both carotid arteries and both vertebral arteries.\nFINDINGS: Normal arteries and veins.\nIMPRESSION: Normal angiogram. A bruise of 6 cm at the groin, seen again the next morning." },
  interp: { here: "Normal, as the MRA had shown. She lay flat for hours and had a painful groin for a week." }
},

/* ---------- spine */
"mri-spine-wwo": {
  value: "reasonable", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "C", abn: true,
  result: { viewer: "spine", images: ["k_cord"], text: "TECHNIQUE: 3 T. Sagittal 3D T2 and 3D T1 of the whole spine before and after gadolinium, with axial reformats.\nFINDINGS:\n- C3–C4: T2-bright lesion in the right dorsolateral cord, 12 mm long, less than half of the cord area, no swelling, no enhancement.\n- T6: 7 mm lesion in the left lateral cord, no swelling, no enhancement.\n- The conus ends at L1 and is normal. Normal cauda equina.\n- No disc herniation, stenosis or compression.\nIMPRESSION: Two short lesions at the edge of the cord, of demyelinating type. No compression." },
  interp: { here: "The three studies of the real course under one name and at the same price. The cervical and thoracic parts would do: there is no cord in the lumbar spine." }
},
"mri-spine-wo": {
  value: "reasonable", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "C", abn: true,
  result: { viewer: "spine", images: ["k_cord"], text: "TECHNIQUE: 3 T. Sagittal 3D T2 and 3D T1 of the whole spine without contrast, with axial reformats.\nFINDINGS:\n- C3–C4: T2-bright lesion in the right dorsolateral cord, 12 mm long, less than half of the cord area, no swelling.\n- T6: 7 mm lesion in the left lateral cord, no swelling.\n- The conus ends at L1 and is normal.\n- No disc herniation, stenosis or compression.\nIMPRESSION: Two short lesions at the edge of the cord, of demyelinating type. No compression." },
  interp: { here: "It shows both cord lesions. Contrast would add whether they are active, and the lumbar part adds nothing." }
},
"mri-spine-dwi": {
  value: "low", when: "HD 1 · 10:40", ev: ["cord_lesions", "no_letm"], segment: "C", abn: true,
  result: { viewer: "spine", text: "TECHNIQUE: MRI of the spine without contrast with diffusion images of the cord.\nFINDINGS:\n- No restricted diffusion in the cord.\n- T2-bright lesions in the right dorsolateral cord at C3–C4 (12 mm) and in the left lateral cord at T6 (7 mm), without swelling.\n- No compression.\nIMPRESSION: No cord infarct. Two short lesions of demyelinating type." },
  interp: { here: "An infarct of the cord comes within hours and is severe. Hers was a numb hand for three weeks, 14 months ago." }
},
"mri-myelo": {
  value: "low",
  result: { text: "TECHNIQUE: heavily T2-weighted 3D MRI of the whole spine.\nFINDINGS:\n- No fluid outside the dura. Normal root sleeves.\n- Detail inside the cord is limited on these images.\nIMPRESSION: No spinal fluid leak. For the cord itself, ordinary T2 images are needed." },
  interp: { here: "Her headache does not depend on posture, so a leak was never likely." }
},
"ct-myelo": {
  value: "low", alert: { level: "caution", text: "Radiology asks: what should this show that MRI cannot? It needs a lumbar puncture, contrast in the spinal canal and radiation to the whole spine." },
  interp: { here: "It outlines the cord from outside. A lesion inside a cord of normal size does not show." }
},
"ct-c": { value: "low", interp: { here: "Normal bones. CT does not show lesions inside the cord." } },
"ct-t": { value: "low", interp: { here: "Normal bones. CT does not show lesions inside the cord." } },
"ct-l": { value: "low", interp: { here: "Normal bones, and there is no cord at this level." } },
"xr-c": { value: "low", interp: { here: "Normal bones. An electric feeling on bending the neck comes from the cord, and X-rays do not show the cord." } },
"xr-l": { value: "low", interp: { here: "Normal. It has no bearing on her eyes or her right hand." } },
"mra-spine": { value: "low", interp: { here: "Normal vessels. A fistula causes slow leg weakness in later life, not this." } },

/* ---------- spinal fluid */
"lp-fluoro": {
  value: "low", when: "HD 1 · 14:00", ev: ["op_normal"],
  result: { rows: [["Position", "Prone for the needle, then turned to the left side for the pressure"], ["Level", "L3–L4"], ["Opening pressure", "17 cm H₂O", "10–25 (adults)"], ["Appearance", "Clear, colorless"], ["Volume", "14 mL"], ["Complications", "None"]] },
  interp: { here: "With a BMI of 26 the bedside puncture is likely to succeed. Keep X-ray guidance for a failed attempt or a difficult back." }
},
"lp-lvp": { value: "low", interp: { here: "A test for normal pressure hydrocephalus. She walks normally before and after." } },
"csf-nfl": {
  value: "low", rphase: 5, when: "Day 10 · 11:00", ev: ["nfl_high"],
  result: { rows: [["Neurofilament light chain, CSF", "1,640 pg/mL", "< 830 (rises with age)", "H"]] },
  interp: { here: "Raised, like the blood test. It measures damage to nerve fibers and does not name the cause." }
},
"csf-mbp": {
  value: "low", rphase: 5, when: "Day 7 · 11:00", abn: true,
  result: { rows: [["Myelin basic protein, CSF", "6.2 ng/mL", "< 4.0", "H"]] },
  interp: { here: "Raised, as after any fresh injury of white matter. The bands and the kappa index answer the question better." }
},
"csf-aqp4": { value: "low", ev: ["aqp4_neg"], interp: { here: "Negative. Blood is the right sample for this antibody." } },
"csf-mog": { value: "low", ev: ["mog_neg"], interp: { here: "Negative. Blood comes first for this antibody as well." } },
"csf-jcv": { value: "low", interp: { here: "Negative. This virus matters in people who already take a drug such as natalizumab, or whose immune system fails." } },
"csf-ae": { value: "low", interp: { here: "Negative. No seizures, no confusion, no change of behavior." } },
"csf-pnp": { value: "low", interp: { here: "Negative. A paraneoplastic brainstem syndrome progresses over weeks and does not stand still after two days." } },
"gfap-blood": { value: "low", interp: { here: "Made for head injuries. A normal value says nothing about inflammation." } },
"cd19": { value: "timing", interp: { here: "A baseline before an antibody that removes B cells. It does not help to choose the drug, so it can wait for the clinic." } },

/* ---------- eyes, ears, nerves */
"ocular-motor": {
  value: "reasonable", rphase: 4, when: "HD 2 · 10:30", ev: ["ino_right", "left_abduction_full", "conv_intact", "skew_small"],
  result: { rows: [
    ["Straight ahead, distance", "No horizontal deviation; right eye 2 prism diopters higher", "Eyes aligned", "A"], ["Left gaze", "10 prism diopters exotropia", "Eyes aligned", "A"], ["Right gaze, up, down", "No horizontal deviation; right eye 2 prism diopters higher", "Eyes aligned", "A"], ["Near", "4 prism diopters exophoria", "0–6 exophoria"],
    ["Right eye turning in", "About 80% of the range, slow", "Full and fast", "A"], ["Left eye turning out", "Full, with nystagmus beating to the left", "Full, no nystagmus", "A"], ["Convergence", "Both eyes turn in fully", "Full"]] },
  interp: { here: "The numbers behind the bedside examination. The left eye turns out fully, so its sixth nerve works. The right eye fails to turn in on looking left and succeeds on looking near." }
},
"vng": {
  value: "low", rphase: 5, when: "Day 12 · 10:00", ev: ["ino_right"],
  result: { rows: [["Fast movements to the left", "Right eye slow and late; left eye fast, then nystagmus", "Both eyes equal", "A"], ["Speed ratio on looking left (eye turning out / eye turning in)", "2.1", "≤ 1.23", "H"], ["Fast movements to the right", "Both eyes look equal", "Both eyes equal"], ["Speed ratio on looking right", "1.26", "≤ 1.23", "H"], ["Spontaneous and positional nystagmus", "None", "None"], ["Caloric response, side difference", "7%", "< 20–25%"]], text: "IMPRESSION: Both inner ears work normally. Slow inward movement of the right eye on looking left. The left eye is at the limit on looking right." },
  interp: { means: "The ratio averages 0.92 in healthy people. With eye tracking, 16 of 23 people whose sign looked one-sided at the bedside had it on both sides[@Frohman2002], but 13% of healthy people cross a similar limit[@Hof2022].", here: "It agrees with the bedside test of fast eye movements, which takes ten seconds. The side that looked normal is just outside the limit: a bedside-normal eye is not always a normal eye." }
},
"vhit": {
  value: "low", rphase: 5, when: "Day 12 · 10:30", abn: true,
  result: { rows: [["Eye recorded", "Left (the camera of this device sees one eye)"], ["Gain, horizontal canals, right and left", "0.84 and 0.96", "> 0.80"], ["Gain, anterior canals, right and left", "0.86 and 0.84", "> 0.70"], ["Gain, posterior canal, right", "0.87", "> 0.70"], ["Gain, posterior canal, left", "0.56", "> 0.70", "L"], ["Catch-up movements", "With the left posterior canal", "None", "A"]], text: "IMPRESSION: Low gain of the left posterior canal alone." },
  interp: {
    means: "The signal of a posterior canal crosses the midline and climbs in the opposite MLF. In 16 people with a one-sided internuclear ophthalmoplegia, the posterior canal opposite the lesion had a mean gain of 0.55, against 0.89 in healthy people[@Lee2017]. When both eyes are recorded, the eye that should turn in lags as well: gain 0.48 against 0.81 in the other eye[@Aw2017].",
    here: "The ear is healthy. A lesion of the right MLF weakens the left posterior canal, on the side opposite the slow eye. The slow right eye itself is missed, because the camera looks at the left one."
  }
},
"vemp": {
  value: "low", rphase: 5, when: "Day 12 · 11:00", abn: true,
  result: { rows: [["Neck response, right and left", "124 µV and 119 µV", "Side difference < 33%"], ["Eye response under the left eye (right ear stimulated)", "9.4 µV", "Present"], ["Eye response under the right eye (left ear stimulated)", "Absent", "Present", "A"]], text: "IMPRESSION: Gravity sensors work on both sides. The pathway from the left ear to the right eye is interrupted." },
  interp: {
    means: "The signal from the ear to the opposite eye travels in the MLF. In 13 people with an internuclear ophthalmoplegia, 69% of the eye responses were abnormal, against 8% of the neck responses[@Rosengren2011].",
    here: "One more way to show a lesion of the right MLF. The bedside examination had already done so."
  }
},
"baep": { value: "low", interp: { here: "Normal. The hearing pathway climbs further to the side of the pons than the MLF, and this lesion spares it." } },
"ssep": {
  value: "low", rphase: 4, when: "HD 2 · 15:30", abn: true,
  result: { rows: [["Median N20, right and left", "19.8 ms and 19.4 ms", "< 22"], ["Tibial P37, right", "48 ms", "< 45", "H"], ["Tibial P37, left", "39 ms", "< 45"]], text: "IMPRESSION: Slow conduction from the right leg, above the lumbar cord." },
  interp: { here: "It confirms the lower vibration sense of the right great toe. MRI shows where the lesion is, so the test adds little." }
},
"mep": {
  value: "low", rphase: 4, when: "HD 2 · 15:45", abn: true,
  result: { rows: [["Central motor conduction, right arm", "9.7 ms", "< 8.5", "H"], ["Central motor conduction, left arm", "6.8 ms", "< 8.5"], ["Central motor conduction, right leg", "18.6 ms", "< 17", "H"], ["Central motor conduction, left leg", "15.4 ms", "< 17"]], text: "IMPRESSION: Slow central conduction to the right arm and leg." },
  interp: { here: "It fits the right Hoffmann sign and the brisk right reflexes, which had already shown it." }
},
"rns": { value: "low", interp: { here: "Normal. Nothing in her history or her examination changes with use or with the time of day." } },
"sfemg": { value: "low", interp: { here: "Normal. Myasthenia can copy an internuclear ophthalmoplegia, but the eye then moves fast until it stops. Hers moves slowly." } },
"ice-pack": { value: "low", interp: { here: "There is no droopy lid to measure, so the test has no answer." } },
"dfe": { value: "reasonable", ev: ["no_papilledema"], interp: { here: "Sharp discs through wide pupils. This is the test that answers the pressure question, tonight and without a needle." } },
"onsd": { value: "low", interp: { here: "Normal width on both sides. It agrees with the sharp discs." } },

/* ---------- treatment of the attack */
"tx-ivmp5": {
  value: "low", when: "HD 1 to HD 5", result: { action: "Methylprednisolone 1,000 mg IV once a day for five days", effect: "Double vision unchanged on day 5, clearly better at the clinic visit. Peak glucose 176 mg/dL. She slept three hours a night." },
  interp: { here: "Two days more than usual, and two more nights in the hospital. The longer course is for severe attacks of the cord, the optic nerve or the brainstem." }
},
"tx-pred": {
  value: "harm", when: "Day 0 · 21:00",
  alert: { level: "caution", text: "Pharmacy asks: is this meant for an attack? The dose for an attack is about 1,250 mg a day for three days. 60 mg a day for a month is a different treatment." },
  result: { action: "Prednisone 60 mg daily, stopped by the clinic on day 16", effect: "No change of the double vision in the first week. Poor sleep, a rounder face and a gain of 2 kg." },
  interp: { means: "In the optic neuritis trial, prednisone at 1 mg/kg a day did no better than placebo, and new episodes were more frequent (relative risk 1.79)[@Beck1992].", here: "The dose is too low for an attack, and a month is long enough for side effects." }
},
"tx-dex": {
  value: "low", when: "Day 0 · 21:00", result: { given: false, text: "Not given. The team waited for the MRI. Dexamethasone treats swelling around a tumor, and a steroid given before the scan can hide a lymphoma." },
  interp: { here: "No mass and no swelling, so no use for it." }
},
"plex": {
  value: "timing", when: "HD 2 · 11:00", rphase: 4, result: { text: "Not done. Apheresis service: we help when a severe attack does not respond to steroids. She walks, reads and works with one eye covered, and has just started treatment." },
  interp: { means: "In a small trial of severe attacks that had not responded to steroids, 8 of 19 courses brought a clear improvement, against 1 of 17 sham courses[@Weinshenker1999].", here: "Her attack is mild. It is the right idea for a severe one that fails to respond." }
},
"tx-ivig": {
  value: "low", when: "HD 1 to HD 5", name: "IVIG 2 g/kg over 5 days (144 g)", med: 14421.10, chg: 44622.59,
  alert: { level: "caution", text: "Pharmacy asks: 144 g of immunoglobulin, for which diagnosis? She smokes and takes estrogen, and immunoglobulin adds to the risk of a clot." },
  result: { action: "Immunoglobulin 2 g/kg over five days", effect: "Headache and nausea on day 2. The double vision did not change." },
  interp: { means: "Immunoglobulin before methylprednisolone did not improve recovery from an attack in a randomized trial of 76 people[@Sorensen2004].", here: "A high price and a clot risk without a benefit." }
},
"tx-acetazol": {
  value: "low", when: "Day 0 · 18:30",
  alert: { level: "caution", text: "Pharmacy asks: are the optic discs swollen? Acetazolamide treats raised pressure, and no pressure has been measured." },
  result: { action: "Acetazolamide 500 mg, two doses", effect: "Tingling fingers and a metallic taste. The double vision did not change." },
  interp: { here: "Nothing points to raised pressure: sharp discs with venous pulsations, no whooshing, no graying of vision, and a headache that is not worse lying down." }
},
"tx-tnk": {
  value: "harm", when: "Day 0 · 16:10",
  alert: { level: "stop", text: "Stroke team: she woke up with this five days ago. That is far outside the window, and no scan shows a blocked artery." },
  result: { action: "Tenecteplase, one IV push", effect: "The eyes moved as before, because there was no clot to dissolve. Her gums bled for an hour. She spent the night in intensive care, and the lumbar puncture had to wait a day." },
  interp: { here: "A risk of brain hemorrhage for no possible gain." }
},
"tx-tpa": {
  value: "harm", when: "Day 0 · 16:10", name: "Alteplase 0.9 mg/kg IV over 60 min (65 mg)",
  alert: { level: "stop", text: "Stroke team: she woke up with this five days ago. That is far outside the window, and no scan shows a blocked artery." },
  result: { action: "Alteplase over 60 minutes", effect: "The eyes moved as before, because there was no clot to dissolve. A nosebleed needed packing. She spent the night in intensive care, and the lumbar puncture had to wait a day." },
  interp: { here: "A risk of brain hemorrhage for no possible gain." }
},
"tx-heparin": {
  value: "harm", when: "Day 0 · 18:00",
  alert: { level: "stop", text: "Pharmacy asks: which clot? No scan shows a thrombosis or a dissection." },
  result: { action: "Heparin infusion, stopped after 6 hours", effect: "The vessel scans were normal, so it was stopped. The lumbar puncture had to wait until the effect was gone." },
  interp: { here: "Estrogen raises the risk of a venous clot, but her discs are sharp and her left eye moves outward. Scan first." }
},
"tx-asa": {
  value: "low", when: "Day 0 · 16:30", result: { action: "Aspirin 325 mg once. No second dose: the MRI showed no stroke", effect: "No change, no harm." },
  interp: { here: "A single dose is a small mistake while a brainstem stroke is still on the list. The MRI took it off." }
},
"tx-dapt": {
  value: "low", when: "Day 0 · 16:30", result: { given: false, text: "Not given. Stroke team: no infarct has been shown, and she needs a lumbar puncture. Please wait for the diffusion images." },
  interp: { here: "Two blood thinners need a proven stroke or TIA." }
},
"tx-acyclovir": { value: "low", when: "Day 0 · 17:00", name: "Acyclovir 10 mg/kg IV every 8 h (720 mg, first 24 h)", result: { given: false, text: "Not given. She is awake and thinks clearly, without fever or seizures. That is not an encephalitis." }, interp: { here: "Never wait with acyclovir when encephalitis is likely. Here it is not." } },
"tx-ceftriax": { value: "low", when: "Day 0 · 17:00", result: { given: false, text: "Not given. No fever, a supple neck, no rash. For Lyme disease, the blood test comes first." }, interp: { here: "She walks in wooded country in Connecticut, so send Lyme serology and treat if it is positive." } },
"tx-doxy": { value: "low", when: "Day 0 · 17:00", result: { given: false, text: "Not given. No rash and no facial palsy. For Lyme disease, the blood test comes first." }, interp: { here: "Lyme disease rarely stops one eye from turning in, and it does not leave a numb hand a year earlier." } },
"tx-pyrido": {
  value: "low", when: "HD 1 to HD 3", result: { action: "Pyridostigmine 60 mg, three days", effect: "The right eye turned in as poorly as before. Cramps and loose stools." },
  interp: { here: "A trial for myasthenia, which nothing in her history or her examination supports." }
},
"tx-thiamine": {
  value: "low", when: "Day 0 · 17:00", result: { action: "Thiamine 500 mg IV, one dose", effect: "No change of the eye movements after an hour." },
  interp: { here: "Right for anyone who drinks, vomits or eats poorly and has an eye movement problem. She does none of these, and she thinks clearly." }
},

/* ---------- comfort and general care */
"tx-apap": { value: "reasonable", when: "Day 0 · 17:30", name: "Acetaminophen 650 mg by mouth", result: { action: "Acetaminophen 650 mg by mouth", effect: "Headache from 4 to 2 out of 10 within an hour." }, interp: { here: "Simple treatment for a mild headache." } },
"tx-ibuprofen": { value: "reasonable", when: "Day 0 · 17:30", result: { action: "Ibuprofen 600 mg, one dose", effect: "Headache from 4 to 2 out of 10. Stopped before the steroids, to spare her stomach." }, interp: { here: "Fine once. High-dose steroids and anti-inflammatory drugs together hurt the stomach." } },
"tx-ketorolac": { value: "low", when: "Day 0 · 17:30", result: { given: false, text: "Not given. The headache is 4 out of 10 and tablets help." }, interp: { here: "Keep it for a severe attack of migraine." } },
"tx-suma": { value: "low", when: "Day 0 · 17:30", result: { given: false, text: "Not given. This is not her usual migraine, and a triptan narrows arteries. Dissection has not been excluded." }, interp: { here: "A headache that is different from the usual one is a new headache." } },
"tx-suma-sc": { value: "low", when: "Day 0 · 17:30", result: { given: false, text: "Not given. This is not her usual migraine, and a triptan narrows arteries. Dissection has not been excluded." }, interp: { here: "A headache that is different from the usual one is a new headache." } },
"tx-meclizine": { value: "low", when: "Day 0 · 17:00", result: { given: false, text: "Not given. She sees double. She is not dizzy." }, interp: { here: "Ask what the patient means by dizzy or blurry before you treat it." } },
"tx-vitd": { value: "reasonable", when: "At discharge", result: { action: "Cholecalciferol 2,000 units daily from discharge", effect: "For a level of 17 ng/mL. To be repeated in three months." }, interp: { here: "Cheap and sensible for a low level. It fills a store. It treats neither the attack nor the disease." } },
"tx-famotidine": { value: "reasonable", when: "HD 1 to HD 3", result: { action: "Famotidine 20 mg twice daily during the steroids", effect: "No stomach pain." }, interp: { here: "Optional during three days of high-dose steroids." } },
"tx-ppi": { value: "low", when: "HD 1", result: { given: false, text: "Not given. She has no ulcer history and takes famotidine tablets for three days." }, interp: { here: "She can swallow tablets, so an IV drug has no advantage." } },
"tx-melatonin": { value: "reasonable", when: "HD 1, HD 2", result: { action: "Melatonin 3 mg at bedtime", effect: "Slept five hours, better than the night before." }, interp: { here: "Steroids keep people awake. Give them early in the day." } },
"tx-insulin-ss": { value: "low", when: "HD 1 to HD 3", result: { action: "Glucose checks after each steroid dose", effect: "168, 152 and 141 mg/dL. No insulin was needed." }, interp: { here: "A short rise without diabetes needs watching, not insulin." } },
"tx-enox-ppx": { value: "low", when: "HD 1", result: { given: false, text: "Not given. She walks the ward all day." }, interp: { here: "People who walk do not need it." } },
"tx-hep-ppx": { value: "low", when: "HD 1", result: { given: false, text: "Not given. She walks the ward all day." }, interp: { here: "People who walk do not need it." } },

"tx-vax-pneumo": { value: "timing", when: "At discharge", result: { given: false, text: "Not given. She is on high-dose steroids in the hospital. The clinic gives it some weeks before the first dose of an antibody against B cells." }, interp: { here: "Vaccines work poorly once the B cells are gone, so they belong before the treatment." } },
"tx-dalfam": { value: "low", when: "Day 16", rphase: 5, result: { given: false, text: "Not given. It helps slow walkers. She walks normally." }, interp: { here: "She walks normally, so there is nothing to improve." } },
"tx-baclofen": { value: "low", when: "HD 1", result: { given: false, text: "Not given. There is a slight catch at the right knee and no stiffness that bothers her." }, interp: { here: "Treat spasticity when it hurts or hinders." } },

/* ---------- procedures */
"bx-brain": {
  value: "harm", rphase: 4, when: "HD 3 · 10:00", abn: true,
  alert: { level: "stop", text: "Neurosurgery: the picture on MRI and the spinal fluid can answer this. A needle in the white matter can leave a deficit, and we will not biopsy the pons." },
  result: { text: "TECHNIQUE: stereotactic needle biopsy of the right frontal lesion.\nFINDINGS: Lymphocytes around small veins, macrophages filled with myelin debris, nerve fibers mostly preserved.\nIMPRESSION: Active demyelination. No tumor.\nCOURSE: a small bleed along the needle track. Her left hand was clumsy for ten days." },
  interp: { read: "Tissue under the microscope.", means: "Worth its risk when a mass might be a tumor or a lymphoma and nothing else can tell.", here: "It confirmed what the MRI had shown and cost her the use of a hand for ten days." }
},

/* ---------- nursing */
"nur-patch": { value: "reasonable", when: "Day 0 · 17:00", result: { action: "Patch over one eye, changed to the other side every day", effect: "Single vision at once. She can read and use the stairs again." }, interp: { here: "It treats the symptom while the lesion heals. Judging distance is harder with one eye, so no driving." } },
"nur-driving": { value: "core", when: "Day 0 · 17:00", result: { action: "Told her not to drive while she sees double, and why. Written copy given", effect: "She had already stopped. Her partner drives her." }, interp: { here: "It prevents the accident that double vision could cause tonight." } },
"nur-neuro-q1h": { value: "low", interp: { here: "She has been stable for three days. Checks every hour would only cost her the night." } },
"nur-neuro-q4h": { value: "reasonable", interp: { here: "Enough for a stable deficit." } },
"nur-tele": { value: "low", result: { text: "Order acknowledged. Normal rhythm all night." }, interp: { here: "No stroke, no blackout, a normal ECG: nothing to look for." } },
"nur-fall": { value: "reasonable", interp: { here: "Sensible on the first day with a patch." } },
"nur-seizure": { value: "low", interp: { here: "No seizure and no reason to expect one." } },

/* ---------- consults */
"c-neuroimm": {
  value: "reasonable", rphase: 4, when: "HD 2 · 11:00", abn: true,
  result: { text: "A 29-year-old teacher with a right internuclear ophthalmoplegia, right-sided cord signs and lesions in the brain and the cord, two of them active. This is multiple sclerosis unless the antibodies say otherwise.\nThree days of high-dose steroids are enough, by vein or by mouth. Please send AQP4-IgG before any long-term drug, and a hepatitis B panel.\nShe does not need to stay in the hospital for us. We will see her within two weeks, with all results, to talk about treatment and her plans for children." },
  interp: { here: "The most useful call of the admission: it ends the search for rare causes and makes the discharge possible." }
},
"c-nop": {
  value: "reasonable", rphase: 4, when: "HD 2 · 09:30", ev: ["ino_right", "no_papilledema", "skew_small"], abn: true,
  result: { text: "The right eye turns in slowly and stops at about 80% on looking left. The left eye turns out fully, with nystagmus. Both eyes turn in normally for near. The right eye sits 2 prism diopters higher.\nThis is a right internuclear ophthalmoplegia with a small skew deviation. The left sixth nerve is normal. The discs are sharp, so there is no sign of raised pressure.\nPatch or frosted lens for now. No prisms while it is changing. We will see her again in 6 to 8 weeks." },
  interp: { here: "They confirm the bedside examination, sentence by sentence." }
},
"c-neurootol": { value: "low", when: "HD 2 · 12:00", rphase: 4, result: { text: "She has no vertigo, and the head impulse test shows a slow right eye, not a weak ear. We agree with you: this is the brainstem. Nothing to add from our side." }, interp: { here: "They agree with the bedside localization." } },
"c-stroke": {
  value: "low", when: "Day 0 · 16:20",
  result: { text: "She woke up with this five days ago and has been stable since the second day. A small infarct of the pons can look the same, so the MRI needs diffusion images. There is nothing to treat tonight. If the MRI shows no infarct, we sign off." },
  interp: { here: "A fair question at her age with smoking, estrogen and a sore neck. The MRI answers it." }
},
"c-headache": { value: "low", when: "HD 1 · 16:00", rphase: 4, result: { text: "The new headache is mild, dull and at the back of the head, unlike her migraines. It eased within two days. Acetaminophen as needed. Please keep triptans for her usual migraine." }, interp: { here: "The headache came with the attack and made the emergency team think of raised pressure." } },
"c-nrad": {
  value: "reasonable", rphase: 2, when: "Day 0 · 20:30", ev: ["mri_mlf_lesion"], abn: true,
  result: { text: "Second read with your question, “is there a lesion in the right dorsal pons?” Yes. The 7 mm lesion lies at the floor of the 4th ventricle, next to the midline, where the MLF runs. It enhances, so it is recent. We also confirm the two lesions under the cortex and the central veins. No infarct and no tumor.\nPlease image the cervical and thoracic cord." },
  interp: { here: "A second reading finds more when you say where to look." }
},
"c-nsgy": { value: "low", when: "Day 0 · 21:00", rphase: 2, result: { text: "No mass, no hydrocephalus, no compression. There is nothing for us to do, and we would not biopsy this. Please call again for a new problem." }, interp: { here: "Nothing in her case needs a surgeon." } },
"c-neuroid": { value: "low", when: "HD 2 · 13:00", rphase: 4, result: { text: "No fever, no travel, no immune suppression. Seven white cells, normal protein and glucose, a negative PCR panel. This is not an infection. Lyme serology is a fair question in Connecticut and is enough." }, interp: { here: "Their answer ends the search for an infection." } },
"c-neuromusc": { value: "low", when: "HD 1 · 15:00", rphase: 4, result: { text: "No droopy lids, no fatigue on sustained gaze, and one eye that moves slowly. A weak muscle or junction gives a short movement, not a slow one. We see no nerve or muscle disease." }, interp: { here: "Speed of the movement separates the brainstem from the junction." } },
"c-nicu": { value: "low", when: "Day 0 · 21:00", rphase: 2, result: { text: "She breathes, swallows and walks normally. No reason for intensive care. Please call for trouble swallowing, drowsiness or new weakness." }, interp: { here: "A brainstem lesion sounds alarming. This one is small and stable." } },
"c-pt": { value: "low", when: "HD 1 · 16:30", rphase: 4, result: { text: "Walks 200 m, tandem and two flights of stairs without help, with one eye patched. No therapy needed." }, interp: { here: "Her gait was normal on the first examination." } },
"c-ot": { value: "reasonable", when: "HD 1 · 16:00", rphase: 4, result: { text: "Reads, writes and uses a screen with either eye covered. We practiced stairs and pouring with one eye. Advice for the classroom: keep the children on her right side, because she sees double on looking left. No driving for now." }, interp: { here: "Practical help for the weeks until the lesion heals." } },
"c-sw": { value: "reasonable", when: "HD 2 · 14:00", rphase: 4, result: { text: "Met with her and her partner. They had read about wheelchairs on the internet and were relieved to talk. We discussed work, sick leave and insurance, gave them the address of a patient organization, and will help with the application for drug costs." }, interp: { here: "Plan time for this conversation. The diagnosis affects work, money and family plans." } },
"c-cm": { value: "reasonable", when: "HD 2 · 15:00", rphase: 4, result: { text: "No home services needed. She can leave as soon as the third dose is in, or take it by mouth at home. Please name the long-term drug early: the approval takes weeks." }, interp: { here: "The approval often takes longer than the recovery from the attack, so name the drug early." } },
"c-gyn": {
  value: "timing", when: "HD 2 · 16:30", rphase: 4,
  result: { text: "She takes estrogen, smokes, and has migraine without aura. At 29 the pill is acceptable, but smoking and migraine add to the risk of stroke. If she keeps smoking, we advise a method without estrogen; from 35 on, smokers should not take the pill.\nHer multiple sclerosis is no reason against any method. She wants children in two to three years: please choose a drug that fits." },
  interp: { means: "In the 2024 US criteria, combined pills are category 2 (benefits outweigh risks) under 35 for smokers and for migraine without aura, category 3 or 4 for smokers from 35 on, and category 1 in multiple sclerosis without prolonged immobility[@Nguyen2024].", here: "Belongs to the clinic visit, together with the choice of the long-term drug." }
},
"c-pharm": { value: "reasonable", when: "HD 1 · 12:30", rphase: 4, result: { text: "No interaction between the pill and three days of steroids. Give each dose as early in the day as you can, or she will not sleep. If you prefer tablets: 25 tablets of prednisone 50 mg each morning with food, for three days." }, interp: { here: "They have the oral dose at hand. Ask them before you choose the IV route." } },
"c-psych": { value: "low", when: "HD 2 · 17:00", rphase: 4, result: { text: "Worried and appropriate after a new diagnosis. No depression and no plan to harm herself. No medication. High-dose steroids can lift or drop the mood for some days; we told her partner what to watch for." }, interp: { here: "Ask about mood yourself. It belongs to every follow-up visit in multiple sclerosis." } },
"c-apheresis": { value: "low", when: "HD 2 · 11:00", rphase: 4, result: { text: "Plasma exchange is for a severe attack that does not respond to steroids. She is mildly affected and on day 2 of treatment. We have not placed a line. Please call if she gets worse." }, interp: { here: "They are the right team when steroids fail." } }
} } });
})();

/* =====================================================================================================================
   Third part (rev 5): the long-term drugs with evidence, screening and price; tests, consults and treatments somebody
   would still try; and, for all orders, the phase in which a result comes back, the reply to an order that comes too
   early, and a neutral reading until the last phase. Values: dossiers/ino.facts.md. Labels: FDA, read on 25 Dec 2026.
   Yearly prices are the chart's own price list (2026) times the number of doses. */
(function(){
const I = PACKS.ino.orders.items;
const own = {};
const add = (id, o) => { if (I[id]) throw new Error("ino orders: " + id + " exists already"); own[id] = o; };
/* a test on its normal default, with what it means here */
const N = (id, value, here, over) => add(id, Object.assign({ value, interp: { here } }, over));
/* declined by the people who would have to do it */
const no = (id, value, text, here, over) => add(id, Object.assign({ value, result: { given: false, text }, interp: { here } }, over));
/* a consultant's reply */
const reply = (id, value, when, text, here, over) => add(id, Object.assign({ value, when, rphase: 4, result: { text }, interp: { here } }, over));

/* ---------- long-term treatment: the decision of the clinic visit. One line each: how, evidence, screening, children, price */
const NOTYET = "Not now. A drug for the coming years is chosen when the disease has a name, the antibodies are back and she has had time to think. That is a visit to the clinic, not a line in tonight’s orders.";
const up = t => t.charAt(0).toUpperCase() + t.slice(1);
const lines = o => [o.first, "GIVEN: " + up(o.given), "EVIDENCE: " + up(o.ev), "BEFORE THE FIRST DOSE: " + up(o.before), "CHILDREN: " + up(o.child), "PRICE: " + up(o.price)].join("\n");
const dmt = (id, o, here, over) => { const x = Object.assign({ value: "timing", rphase: 5, when: "Day 16", early: NOTYET, result: { given: false, text: lines(o) }, interp: { here } }, over); if (I[id]) I[id] = x; else own[id] = x; };
const TWO = "Not started on the day of the visit. It is one of the options the clinic put first: ";
const LATER = "Not started on the day of the visit. ";
const HBV = "hepatitis B (she is immune by vaccination), immunoglobulins (normal) and liver tests; ";
const BCELL = HBV + "vaccines first, by the label live ones at least four weeks before the drug and the others at least two[@FDALabels2026].";

dmt("tx-ocre", { first: TWO + "an antibody that removes B cells, in two infusions a year. The approval of the insurance takes weeks.", given: "300 mg into a vein twice, two weeks apart, then 600 mg every six months.",
  ev: "0.16 against 0.29 relapses a year compared with interferon beta-1a, in both OPERA trials; disability progressed in 9.1% against 13.6%[@Hauser2017]. On long treatment, IgG fell below 600 mg/dL in 14.6%[@Khatri2025].",
  before: BCELL, child: "contraception during treatment and for six months after the last infusion, by the US label[@FDALabels2026]; British advice is about three months[@Dobson2023]. Among 2,444 reported pregnancies, malformations were as frequent after exposure in the womb as without it (2.1% and 1.9% of live births)[@Vukusic2025].", price: "about $73,000 a year for two infusions." },
  "It fits her: strong protection, two days a year in a chair, and an infusion that can be timed around a pregnancy.");
dmt("tx-ofa", { first: TWO + "the same idea as ocrelizumab, injected at home.", given: "20 mg under the skin in weeks 0, 1 and 2, then once a month from week 4.",
  ev: "0.11 against 0.22 and 0.10 against 0.25 relapses a year compared with teriflunomide in two trials[@Hauser2020].", before: BCELL, child: "contraception during treatment and for at least six months after the last dose[@FDALabels2026]. Few data on pregnancies so far[@Dobson2023].", price: "about $117,000 a year." },
  "For somebody who prefers a pen in the refrigerator to a day at the infusion center.");
dmt("tx-ublit", { first: LATER + "The third antibody of this class; the insurance often decides between them.", given: "150 mg into a vein, 450 mg two weeks later, then 450 mg every 24 weeks. After the first dose an infusion takes one hour.",
  ev: "0.08 against 0.19 and 0.09 against 0.18 relapses a year compared with teriflunomide in two trials[@Steinman2022].", before: BCELL, child: "contraception during treatment and for at least six months afterwards[@FDALabels2026].", price: "about $64,000 a year." }, "The same class as ocrelizumab with shorter infusions.");
dmt("tx-rtx", { first: LATER + "Used in many countries for the same purpose, without an approval for it in the United States.", given: "1,000 mg into a vein, then 500 mg every six months, as in the Swedish trial.",
  ev: "3% against 16% of 195 people had a relapse within two years compared with dimethyl fumarate[@Svenningsson2022].", before: HBV + "vaccines at least four weeks earlier.", child: "the same caution as for the other antibodies against B cells.", price: "about $4,700 for two infusions of 1,000 mg." },
  "The cheapest way to strong protection. Whether she can have it depends on the insurance, which may refuse an unapproved use.");
dmt("tx-natal", { first: LATER + "Possible for her, because her JC virus antibody is negative (index 0.18).", given: "300 mg into a vein every four weeks, under a national safety program.",
  ev: "68% fewer relapses in the first year than with placebo; disability progressed in 17% against 29% over two years[@Polman2006]. The feared brain infection (PML) came in fewer than 0.07 of 1,000 people with a negative antibody test, and in 1.7% of carriers after six years[@Ho2017].",
  before: "JC virus antibody, repeated every six months while she is negative, and a recent brain MRI.", child: "the disease can return within months after stopping, which makes a planned pregnancy harder.", price: "about $95,000 a year." },
  "Very effective, and the first one to think of when the antibody test is negative and the disease is very active. Her plans for the next three years speak against it.");
dmt("tx-dmf", { first: LATER + "It is the gentler start that the clinic discussed with her.", given: "a capsule of 120 mg twice a day for a week, then 240 mg twice a day.",
  ev: "0.17 against 0.36 relapses a year compared with placebo; disability progressed in 16% against 27% over two years[@Gold2012].", before: "blood count with lymphocytes and liver tests, both repeated after six months.", child: "no increase of birth defects in the registry so far[@FDALabels2026]; most clinics stop it when the pregnancy test turns positive.", price: "about $275 a year as a generic." },
  "A fair choice for a milder course. Two active lesions and two lesions in the cord speak for more.");
dmt("tx-ifn", { first: LATER + "An old injection with the longest safety record.", given: "30 µg into a muscle once a week.",
  ev: "disability progressed in 21.9% against 34.9% over two years compared with placebo[@Jacobs1996].", before: "liver tests, blood count, a question about depression. Exclude neuromyelitis optica first, because interferon can make it worse; her aquaporin-4 antibody is negative.", child: "no clear link with malformations; often continued until conception.", price: "about $114,000 a year." },
  "Safe, moderate, and a day of flu every week. Few people start with it today.");
dmt("tx-glat", { first: LATER + "Moderate, and the most relaxed choice around a pregnancy.", given: "40 mg under the skin three times a week.",
  ev: "0.331 against 0.505 relapses a year compared with placebo[@Khan2013].", before: "no blood test. Since 2025 the label has carried a boxed warning: a rare and sometimes fatal allergic shock, after the first dose or after years[@FDALabels2026].", child: "decades of use without a sign of harm to the child[@FDALabels2026].", price: "about $12,600 a year as a generic." }, "If she wanted a child this spring, this would move up the list. She plans for two to three years from now.");
dmt("tx-fingo", { first: LATER + "Not a good match.", given: "0.5 mg by mouth once a day; the first dose under observation for six hours, because the pulse can fall.",
  ev: "0.18 against 0.40 relapses a year compared with placebo[@Kappos2010], 0.16 against 0.33 compared with interferon[@Cohen2010].", before: "ECG, zoster antibody (she is immune), a look at the macula, liver tests, skin.", child: "it can harm the child, and it has to be stopped two months before conception. After stopping, 5 of 46 people in one clinic had a severe relapse within 4 to 16 weeks[@Hatcher2016].", price: "about $510 a year as a generic." },
  "She would have to stop exactly when the disease is most likely to return.");
dmt("tx-sipon", { first: LATER + "Made for a later stage of the disease.", given: "2 mg by mouth once a day after a slow start; 1 mg with some gene variants.",
  ev: "disability progressed in 26% against 32% compared with placebo, in people who had been ill for 17 years on average[@Kappos2018].", before: "a gene test (CYP2C9), ECG, zoster antibody, macula, liver tests.", child: "contraception during treatment and for ten days afterwards[@FDALabels2026].", price: "about $113,000 a year." }, "She had her first recognized attack three weeks ago.");
dmt("tx-ozan", { first: LATER + "The same class as fingolimod, with less effect on the pulse.", given: "0.92 mg by mouth once a day after a week of small doses.",
  ev: "0.17 against 0.28 relapses a year compared with interferon beta-1a over two years[@Cohen2019].", before: "ECG, zoster antibody, liver tests, macula.", child: "contraception during treatment and for three months afterwards[@FDALabels2026].", price: "about $105,000 a year." }, "It shares the problem of its class: the disease can flare when it is stopped for a pregnancy.");
dmt("tx-ponesi", { first: LATER + "The member of this class that leaves the body fastest.", given: "20 mg by mouth once a day after two weeks of rising doses.",
  ev: "0.202 against 0.290 relapses a year compared with teriflunomide[@Kappos2021].", before: "ECG, zoster antibody, liver tests, macula.", child: "contraception during treatment and for one week afterwards[@FDALabels2026].", price: "about $113,000 a year." }, "The short stay in the body helps before a pregnancy. The protection leaves just as fast.");
dmt("tx-cladr", { first: LATER + "Two short courses a year apart, then often years without a drug.", given: "3.5 mg per kg in all: tablets for four or five days, twice in each of two years.",
  ev: "79.7% against 60.9% of people had no relapse over nearly two years, and 0.14 against 0.33 relapses a year, compared with placebo[@Giovannoni2010].", before: "lymphocytes, pregnancy test, HIV, hepatitis, tuberculosis, zoster antibody, age-appropriate cancer screening. The label warns of cancer and malformations and keeps the drug for people in whom another one has failed[@FDALabels2026].",
  child: "contraception for six months after the last dose of each course.", price: "about $141,000 for the first year." }, "The order of events could even suit her: treat first, children later. The US label advises against it as a first drug.");
dmt("tx-terif", { first: "", given: "", ev: "", before: "", child: "", price: "" }, "Ask about children before you choose the drug.", {
  value: "harm", alert: { level: "stop", text: "Pharmacy: teriflunomide can harm an unborn child and stays in the body for up to two years. She wants children in two to three years." },
  result: { action: "Teriflunomide 14 mg daily, stopped after four weeks", effect: "The clinic stopped it when she spoke about her plans. She took cholestyramine for 11 days to wash it out, and the level had to be checked twice.",
    text: "EVIDENCE: 0.37 against 0.54 relapses a year compared with placebo[@OConnor2011]. It was the weaker arm in the trials of ofatumumab, ublituximab and ponesimod.\nBEFORE THE FIRST DOSE: Liver tests, blood count, tuberculosis test, pregnancy test.\nCHILDREN: A pregnancy is excluded before and avoided during treatment, until the level is below 0.02 mg/L[@FDALabels2026].\nPRICE: About $76 a year as a generic." } });
dmt("tx-alem", { first: "Not given. The infusion center did not accept the order for a first treatment.", given: "12 mg into a vein on five days, and on three days a year later.",
  ev: "22% against 40% of people had a relapse within two years compared with interferon beta-1a[@Cohen2012].", before: "blood count, kidney and urine, repeated every month, and the thyroid, repeated every three months, for four years.", child: "contraception for four months after a course.", price: "about $151,000 for the first course." },
  "It is kept for people in whom other strong drugs have failed.", { value: "harm", alert: { level: "stop", text: "Neuroimmunology: we keep this for people in whom other strong drugs have failed. It can cause autoimmune disease of the thyroid, the blood and the kidneys, and strokes in the days after the infusion." } });

const extra = [
  { id: "x-ocre-sc", cat: "tx-imm", kind: "tx", name: "Ocrelizumab 920 mg under the skin, every 6 months", syn: "ocrevus zunovo subcutaneous ocrelizumab injection", tat: "1–2 weeks" },
  { id: "x-btk", cat: "tx-imm", kind: "tx", name: "BTK inhibitor (remibrutinib, tolebrutinib or fenebrutinib)", syn: "bruton kinase brain penetrant tablet remibrutinib tolebrutinib fenebrutinib evobrutinib", tat: "Not available" },
  { id: "x-hsct", cat: "tx-imm", kind: "tx", name: "Autologous stem cell transplantation", syn: "hsct bone marrow transplant stem cells ahsct", tat: "Months" },
  { id: "x-prism", cat: "eye", kind: "proc", name: "Press-on (Fresnel) prism for the glasses", syn: "prism fresnel lens diplopia glasses", tat: "1 day" }
];
dmt("x-ocre-sc", { first: LATER + "The same drug as the infusion, pushed under the skin of the belly in about ten minutes by a nurse. Approved in the United States in September 2024[@FDALabels2026].", given: "920 mg every six months.",
  ev: "the exposure over twelve weeks was as high as with the infusion (ratio 1.29, 90% CI 1.23 to 1.35)[@Newsome2025].", before: "the same tests as for the infusion.", child: "the same as for the infusion.", price: "about $87,000 a year, against $73,000 for the infusion." }, "It saves her two half days a year at the infusion center, and changes nothing else.");
dmt("x-btk", { first: "Not given. No drug of this group is approved for this disease in the United States in December 2026[@FDALabels2026].", given: "by mouth, once or twice a day in the trials.",
  ev: "remibrutinib 0.073 against 0.112 and 0.080 against 0.116 relapses a year compared with teriflunomide[@Wiendl2026]; tolebrutinib no better than teriflunomide in relapsing disease[@Oh2025], but slower progression in later disease without relapses (22.6% against 30.7%)[@Fox2025]; evobrutinib failed[@Montalban2024]. Fenebrutinib had 51% and 59% fewer relapses than teriflunomide in two trials that only the company and a congress have reported; the FDA took it into priority review in September 2026[@Roche2026b].",
  before: "liver tests, often: enzymes rose above three times the limit in 4.0% on tolebrutinib against 1.6% on placebo[@Fox2025].", child: "no data.", price: "none yet." }, "Worth knowing, because she will read about it. Not a first drug today.");
dmt("x-hsct", { first: "Not done. The transplant team keeps it for people whose disease breaks through strong drugs.", given: "stem cells are collected, the immune system is wiped out by chemotherapy, and the cells are returned.",
  ev: "in 110 people whose disease was active on treatment, 3 progressed after the transplant against 34 on other drugs[@Burt2019].", before: "heart, lungs, infections, and a talk about fertility.", child: "eggs are frozen beforehand, because the chemotherapy can end fertility.", price: "far more than any drug in this list." }, "She has not yet taken a single dose of any drug.", { value: "harm", alert: { level: "stop", text: "Transplant team: chemotherapy that can cost her fertility, before any drug has been tried? We would not accept this referral." } });
add("x-prism", { value: "low", when: "Not done", result: { given: false, text: "Not done. Ophthalmology: a prism shifts the picture by a fixed amount. Her deviation is zero straight ahead and ten on looking left, and it changes from week to week. A patch or a frosted lens does more." },
  interp: { read: "A thin plastic film on the lens that bends light.", means: "Helpful for a deviation that is constant and similar in all directions.", here: "Hers is neither." } });

/* ---------- bedside */
N("poc-glucose", "low", "Normal. A fingerstick belongs to the triage of anything sudden. Hers began five days ago.", { when: "Day 0 · 13:02", result: { rows: [["Glucose, fingerstick", "96 mg/dL", "70–139 (random)"]] } });
N("orthostatics", "low", "No fall in pressure and no dizziness on standing.", { result: { rows: [["Lying, 5 min", "122/76 mmHg, 78 bpm"], ["Standing, 1 min", "118/78 mmHg, 88 bpm", "Fall < 20 systolic, < 10 diastolic"], ["Standing, 3 min", "120/78 mmHg, 86 bpm"], ["Symptoms", "None"]] } });
N("fvc-nif", "low", "Normal. Take two minutes for it when double vision comes with trouble swallowing or a weak neck. She has neither.", { result: { rows: [["Forced vital capacity", "3.6 L (50 mL/kg)", "> 80% predicted"], ["Maximal inspiratory pressure", "−84 cmH₂O", "stronger than −60"], ["Maximal expiratory pressure", "102 cmH₂O", "> 80"]] } });
N("bladder-scan", "reasonable", "She empties her bladder. A brisk right leg and a tingle down the spine are reason enough to look once.", { ev: ["no_bladder"], result: { rows: [["Post-void residual", "18 mL", "< 100 mL"]] } });
N("swallow-screen", "reasonable", "Passed. Do it before the first tablet in anybody with a sign in the brainstem.", { ev: ["other_cn_normal"] });
N("dix-hallpike", "low", "Negative. She sees double. She is not dizzy.");
N("neostig-test", "low", "An injection that slows the heart, for a question that the speed of her eye has already answered.");

/* ---------- blood */
N("ddimer", "low", "Normal. Together with a low suspicion this speaks against a clot in the veins of the brain. It does not say which eye fails, or why.", { ev: ["ddimer_normal"], interp: { means: "In a meta-analysis of 14 studies it was raised in 93.9% of people with a clot in the veins of the brain[@Dentali2012]. It misses some small and old clots, and some with headache alone.", here: "Normal. Together with a low suspicion this speaks against a clot. It does not say which eye fails, or why." } });
N("hypercoag", "low", "Nobody has found a clot, so there is nothing to explain. The pill also lowers protein S and sends people to a second round of tests.");
N("lft", "timing", "Normal. A baseline that several of the long-term drugs ask for, so it belongs to the clinic visit.", { result: { rows: [["Total protein", "7.4 g/dL", "6.0–8.3"], ["Albumin", "4.3 g/dL", "3.5–5.0"], ["AST", "19 U/L", "10–35"], ["ALT", "16 U/L", "7–35"], ["Alkaline phosphatase", "61 U/L", "35–104"], ["Total bilirubin", "0.5 mg/dL", "0.2–1.2"]] } });
N("flc", "low", "Normal. The serum value is one half of the kappa index; the answer lies in the comparison with the spinal fluid.", { result: { rows: [["Kappa free light chains", "14.2 mg/L", "3.3–19.4"], ["Lambda free light chains", "12.6 mg/L", "5.7–26.3"], ["Kappa/lambda ratio", "1.13", "0.26–1.65"]] } });
N("ft4", "low", "Normal, like the TSH.");
N("trab", "low", "Negative. No lid retraction, no bulging, and an eye that turns in fully for near: this was never the thyroid.", { ev: ["trab_neg"] });
N("ssa-ssb", "low", "Negative. No dry eyes, no dry mouth.", { ev: ["ena_neg"] });
N("smith-rnp", "low", "Negative. A cousin with lupus is not a reason to test.", { ev: ["ena_neg"] });
N("scl70", "low", "Negative. Her skin is soft and her fingers do not turn white in the cold.");
N("centromere", "low", "Negative. No Raynaud, no trouble swallowing.");
N("ribo-p", "low", "Negative. It is a test for people who are known to have lupus.");
N("lyme-blot", "low", "Negative. The second step is only worth its price after a positive or borderline first one.", { ev: ["lyme_ser_neg"] });
N("measles-ab", "timing", "Immune. Worth knowing before a drug that removes B cells: the measles vaccine is a live one and cannot be given afterwards.");

/* ---------- spinal fluid: the two halves of the antiviral pattern, and one more infection */
const MRZ = { read: "Antibodies against a virus of childhood, made inside the nervous system. An index of 1.5 or more counts as positive.",
  means: "Antibodies against at least two of measles, rubella and zoster without an infection are called the MRZ reaction. It was positive in 63% of people with multiple sclerosis and in 2.5% of others[@Jarius2017].", pre: { means: "Antibodies against two such viruses at once, without an infection, mean that B cells have settled inside the nervous system and make whatever they once learned." } };
add("csf-measles", { value: "low", rphase: 5, when: "Day 10 · 11:00", ev: ["mrz_pos"], result: { rows: [["Measles IgG antibody index", "2.4", "< 1.5", "H"]] }, interp: Object.assign({ here: "Raised, and so is the zoster index: a very specific pattern. It is little used in the United States, and the bands and the kappa index had already answered the question." }, MRZ) });
add("csf-vzv-ab", { value: "low", rphase: 5, when: "Day 10 · 11:00", ev: ["mrz_pos"], result: { rows: [["VZV IgG antibody index", "1.9", "< 1.5", "H"]] }, interp: Object.assign({ here: "Raised together with the measles index. With no rash, no pain and seven cells this is not shingles of the nervous system." }, MRZ) });
N("csf-vzv", "low", "Negative. The raised antibody index beside it is an old memory of the immune system, not a virus at work.", { rphase: 4, when: "HD 2 · 11:00", ev: ["csf_infx_neg"], interp: { here: "Negative. No rash, no pain, seven cells: nobody expected shingles of the nervous system.", } });
N("csf-tbpcr", "low", "Negative. Normal protein and glucose, no fever, no travel and no contact.", { rphase: 4, when: "HD 2 · 11:00", ev: ["csf_infx_neg"] });

/* ---------- pictures and physiology */
N("ct-temporal", "low", "Normal ear and bone. Nothing in her story starts in the ear.");
N("ct-orbits", "low", "Normal muscles. An eye that turns in fully for near is not held back by them.", { ev: ["orbits_normal"] });
N("us-orbit", "low", "Flat discs and nerve sheaths of normal width. It agrees with the ophthalmoscope.", { ev: ["no_papilledema"] });
N("fmri", "low", "A map for surgeons. No operation is planned.");
N("wada", "low", "A catheter in a neck artery to plan epilepsy surgery. She has no epilepsy.");
N("pet-body", "low", "No tumor and no bright lymph nodes: about $1,400 for a question that nothing in her story had asked.", { rphase: 5, when: "Day 8 · 10:00", ev: ["ct_chest_normal"] });
N("ncs-emg", "low", "Normal, the median nerve at the right wrist included. It takes the old label away, fourteen months late. The MRI of the neck says where the numbness came from.", { rphase: 4, when: "HD 2 · 14:30", interp: { here: "Normal, the median nerve at the right wrist included. It takes the old label away, fourteen months late.", pre: { here: "Normal, the median nerve at the right wrist included. The numb hand of last year did not come from the wrist." } } });
N("neuropsych", "timing", "Normal. A baseline is worth having in the first year, and not in the week of an attack.", { rphase: 5, when: "Day 16", interp: { here: "Normal. A baseline is worth having in the first year. A symbol digit test of 90 seconds in the clinic does most of the work." } });
N("tee", "low", "Normal. A tube down the throat to find the source of a stroke that she has not had.", { ev: ["tte_normal"], rphase: 4, when: "HD 2 · 11:30", alert: { level: "caution", text: "Echo lab asks: which stroke are we looking for the source of? It needs sedation and a tube down the throat." } });
N("ltm", "low", "Normal. It looks for atrial fibrillation after a stroke, and she has had none.", { rphase: 5, when: "Day 16" });
add("venogram", { value: "harm", rphase: 4, when: "HD 1 · 15:00", ev: ["mrv_normal"], early: "Not tonight. Look at the optic discs first, and at the veins on an ordinary scan.",
  alert: { level: "stop", text: "Neurointerventional team: this means a catheter from the groin into the veins of the brain. Has anybody seen swollen discs, or measured a raised pressure?" },
  result: { rows: [["Superior sagittal sinus pressure", "13 mmHg"], ["Transverse sinus pressure, right and left", "12 and 12 mmHg", "No step of 8 mmHg or more"]], text: "IMPRESSION: Open sinuses, no pressure step.\nCOURSE: a bruise at the groin and an evening flat on her back." }, interp: { here: "It answers the emergency department’s question a third time, now with a catheter." } });

/* ---------- procedures that a wrong name would lead to */
no("vsstent", "low", "Not done. Neurointerventional surgery: a stent is for a narrowed sinus with a measured pressure step and sight that is failing. Nobody has shown us any of the three.", "The treatment of a diagnosis that the ophthalmoscope takes away.");
no("vp-shunt", "low", "Not done. Neurosurgery: we shunt a measured pressure that threatens sight, or a hydrocephalus. We see neither.", "A tube for life, for a pressure that nobody has measured.");
no("ctr", "low", "Not done. Hand surgery: the numbness took in the little finger and the back of the hand, and it went away by itself. That is not the median nerve.", "The old label from urgent care would have led here.");
no("blood-patch", "low", "Not done. Anesthesia: she has no headache on sitting up, so there is no leak to close.", "Headache that comes on standing and goes on lying down, after a needle, would be the reason.");
no("picc", "low", "Not done. Vascular access team: three doses run through a cannula in the forearm.", "A long line brings its own clots, and she takes estrogen.");
no("mri-sedation", "low", "Not done. She lay still for an hour with a mirror and a call button.", "Ask about narrow spaces before the scan. Most people need an explanation more than a drug.");
no("acdf", "low", "Not done. Spine surgery: we operate on a disc or a bone that presses on the cord. Nobody has shown us one.", "An electric feeling on bending the neck has more causes than a disc.");
no("abscess-drain", "low", "Not done. Neurosurgery: no fever, and nothing on the scan that looks like pus. An abscess is bright on the diffusion images.", "There is nothing to drain.");
no("bx-mening", "low", "Not done. Neurosurgery: show us a membrane that enhances, and we will talk about it.", "The membranes around her brain are normal.");
no("bx-vitreous", "low", "Not done. Ophthalmology: the gel of both eyes is clear.", "It is a test for lymphoma in the eye, which causes floaters and blurred sight.");
add("tumor-resect", { value: "harm", rphase: 4, when: "Not done", early: "Not now. Nobody has shown a tumor.", alert: { level: "stop", text: "Neurosurgery: which tumor? The floor of the pons is no place for a first look, and the picture can usually be read without a knife." }, result: { given: false, text: "Not done. The surgeons asked for the full MRI report and closed the request." }, interp: { here: "Open rings and company in other places are not how a tumor looks." } });
add("bx-cord", { value: "harm", rphase: 4, when: "Not done", early: "Not now. Nobody has looked at the cord yet.", alert: { level: "stop", text: "Neurosurgery: an open biopsy of the cord can cost her the hand or the legs. What would you do differently with the result?" }, result: { given: false, text: "Not done. The surgeons declined." }, interp: { here: "Short lesions at the edge of the cord, with others in the brain, do not need tissue." } });

/* ---------- drugs somebody would still try */
add("tx-enox", { value: "harm", when: "Day 0 · 18:00", name: "Enoxaparin 1 mg/kg SC every 12 h (70 mg, 5 days)", alert: { level: "stop", text: "Pharmacy asks: which clot? No scan has shown one, and a lumbar puncture has to wait 24 hours after this dose." }, result: { action: "Enoxaparin 70 mg under the skin, one dose, then stopped", effect: "Veins and arteries were open on the scans. The lumbar puncture moved to the second morning, and so did the discharge." }, interp: { here: "Estrogen makes a clot in the veins possible, not proven. Scan first." } });
no("tx-clopidogrel", "low", "Not given. Stroke team: no stroke has been shown, and a tablet that thins the blood for a week gets in the way of a lumbar puncture.", "It prevents the next stroke. She would need a first one.");
no("tx-atorva", "low", "Not given. It protects people whose arteries have caused a stroke, and nobody has shown one.", "Her LDL of 98 mg/dL needs no tablet at 29. Statins are also avoided when a pregnancy is planned.");
add("tx-nicotine", { value: "reasonable", name: "Nicotine patch 14 mg/24 h (28 days)", result: { action: "Nicotine patch 14 mg every 24 hours, continued at home", effect: "No cigarette in the hospital. Vivid dreams on the first night." }, interp: { means: "Smoking raises the risk of stroke in anybody who takes estrogen. Its link with multiple sclerosis is less clear in Black people, in whom it was not associated with the risk in one study (relative risk 1.08, 95% CI 0.63 to 1.85)[@Schoeps2024]. Smokers scored a little worse on disability (standardized difference 0.15, 95% CI 0.01 to 0.28)[@Heydarpour2018].", here: "Ten cigarettes a day call for 14 mg, not 21. A stay that nobody planned is a good moment to stop.", pre: { means: "Smoking raises the risk of stroke, above all in people who take estrogen or have migraine." } } });
no("tx-varen", "reasonable", "Not started in the hospital. The clinic offers it if the patch is not enough.", "It works better than a patch alone, and it is stopped before a pregnancy.");
no("tx-ocp", "low", "Not given. She has her own pack with her and took today’s pill at breakfast.", "She continues it for now. A smoker with migraine does better without estrogen, and that talk belongs to the choice of the long-term drug.");
no("tx-hcq", "low", "Not given. It treats lupus and Sjögren disease. She has no swollen joints, no rash, no ulcers and no dryness.", "A blood test alone does not make lupus.");
add("tx-inflix", { value: "harm", rphase: 4, when: "Not given", early: "Not now. For which disease should it be?", alert: { level: "stop", text: "Pharmacy: drugs that block TNF can bring on inflammation in the brain and the optic nerves. For which disease is this?" }, result: { given: false, text: "Not given. The infusion center asked for a diagnosis of sarcoidosis or Behçet disease, and there is none." },
  interp: { means: "In a trial of lenercept, which also blocks TNF, more people with multiple sclerosis had attacks than on placebo (p = 0.007), and the attacks came earlier[@Lenercept1999].", here: "It is a good drug for sarcoidosis and could make her disease worse.", pre: { means: "It blocks TNF. New inflammation of the brain and the optic nerves has been reported in people who took such drugs for their joints or bowels.", here: "Be sure of the diagnosis before you give a drug that helps one cause and harms another." } } });
no("tx-mmf", "low", "Not given. It is used in myasthenia, lupus and neuromyelitis optica, and it can harm an unborn child.", "Not for this disease, and not for a woman who plans a pregnancy.");
no("tx-ctx", "low", "Not given. It is a drug for vasculitis of the brain. It can end fertility at 29.", "Normal arteries, a normal sedimentation rate and lesions of another kind.", { interp: { here: "It treats a disease that she does not have, at a price that she would pay for life." } });
const NMO = "Not given. It prevents attacks in people with aquaporin-4 antibodies, and hers are negative.", NMOE = "Not now. It needs a positive aquaporin-4 antibody, and that test takes days.";
no("tx-satra", "low", NMO, "The right idea for the other disease on the list.", { rphase: 5, when: "Day 16", early: NMOE });
no("tx-ineb", "low", NMO, "It also removes B cells, but it is studied and approved for another disease.", { rphase: 5, when: "Day 16", early: NMOE });
no("tx-ecul", "low", NMO, "Without the antibody there is nothing for it to protect.", { rphase: 5, when: "Day 16", early: NMOE });
no("tx-vax-flu", "low", "Not given. She had this season’s vaccine six weeks ago.", "Already done. On a drug that removes B cells the response is weaker, so next year’s vaccine comes before an infusion if possible[@BarOr2020].", { interp: { here: "Already done. On a drug that removes B cells the response is weaker, so next year’s vaccine comes before an infusion if possible[@BarOr2020].", pre: { here: "Already done, six weeks ago." } } });
no("tx-vax-zoster", "timing", "Not given. The clinic plans two doses before a drug that removes B cells.", "It holds no live virus, so it can be given at any time. It works best before the drug.", { rphase: 5, when: "Day 16", early: "Not now, in the middle of an attack that is still being sorted out." });
no("tx-ampi", "low", "Not given. Listeria can inflame the brainstem, with days of fever and headache and then one nerve after the other. She has no fever, and her one sign has stood still for three days.", "With fever, give it first and ask later.");
const FAT = { rphase: 5, when: "Day 16", early: "Not now. First find out what she has." };
no("tx-amant", "low", "Not given. She is a little tired in a school year with 23 children and works full days.", "Sleep, exercise and mood come before a tablet.", Object.assign({}, FAT, { interp: { means: "For fatigue in multiple sclerosis, amantadine, modafinil and methylphenidate were no better than placebo in a crossover trial of 141 people[@Nourbakhsh2021].", here: "Sleep, exercise and mood come before a tablet." } }));
no("tx-modaf", "low", "Not given. She is a little tired in a school year with 23 children and works full days.", "It can also make the pill less reliable.", Object.assign({}, FAT, { interp: { means: "For fatigue in multiple sclerosis, modafinil was no better than placebo in a crossover trial of 141 people[@Nourbakhsh2021].", here: "It can also make the pill less reliable." } }));
no("tx-oxybut", "low", "Not given. Her bladder works.", "Ask about the bladder at every visit; treat it when it troubles her.");
no("tx-gbp", "low", "Not given. The tingle lasts a second, and she had not thought it worth a word.", "Symptoms that do not hurt or hinder need an explanation, not a drug.");
no("tx-tpm", "low", "Not given. It treats raised pressure with failing sight, or frequent migraine. She has neither, and it can harm an unborn child.", "At higher doses it also weakens the pill.", { alert: { level: "caution", text: "Pharmacy asks: for migraine or for raised pressure? She takes the pill, which becomes less reliable at higher doses, and the drug can harm an unborn child." } });
no("tx-edroph", "low", "Not given. The drug has not been sold in the United States for years.", "And there is no droopy lid that could rise.");
no("tx-loraz-1", "low", "Not given. She was calm in the scanner with a mirror and a call button.", "Explain the noise and the length first. A sedative would also blur the examination.");

/* ---------- nursing */
N("nur-npo", "low", "She eats and drinks without trouble. Nothing is planned that needs an empty stomach.");
N("nur-flat", "low", "Lying flat after a lumbar puncture does not prevent the headache. A thin needle without a cutting edge does[@Nath2018].");
N("nur-glucose", "reasonable", "168, 152 and 141 mg/dL after the three doses. Nobody needed to act.", { rphase: 4, when: "HD 1 to HD 3", early: "Not needed yet. It belongs to the days of high-dose steroids." });
add("nur-discharge", { value: "core", rphase: 4, when: "HD 3 · 14:30", early: "Not yet. She is not going home at this moment.", result: { action: "Written plan and a talk with her and her partner", effect: "Come back for new weakness, numbness, loss of sight, trouble with the bladder, or fever. No driving while she sees double. A number for the night, and a clinic date in two weeks." }, interp: { here: "Name the four or five things that would bring her back. Everybody remembers three." } });

/* ---------- consults */
add("c-neuro", { value: "low", when: "Day 0 · 15:25", result: { text: "That is you. The emergency department is waiting for three answers: which eye fails, where the lesion is, and which test she needs tonight." }, interp: { here: "Examine her first." } });
reply("c-ent", "low", "HD 1 · 14:00", "Normal eardrums, normal hearing, no nystagmus of an ear. Clear sinuses on the CT. Nothing for us.", "The ear explains spinning. It does not explain one slow eye.");
reply("c-endo", "low", "HD 1 · 15:30", "No goiter, no lid retraction, no tremor, normal TSH. Thyroid eye disease holds an eye back in every movement, and hers turns in fully for near. No tests from our side.", "One look at the lids and one at the near target had answered it.");
reply("c-cards", "low", "HD 1 · 16:00", "Normal ECG, no murmur. We look for a source in the heart when there is a stroke, and there is none. No echocardiogram needed.", "A short, useful no.");
reply("c-slp", "low", "HD 1 · 09:30", "Drinks 90 mL without a cough, clear speech, normal palate. Regular diet. We sign off.", "The bedside test with a cup of water had said the same.");
reply("c-neuropsych", "timing", "HD 2 · 15:00", "Testing in the week of an attack, on high-dose steroids and three hours of sleep, would measure the week. Please send her in three to six months.", "A baseline is worth having, later.");
reply("c-addiction", "reasonable", "HD 2 · 10:00", "Ten cigarettes a day for eight years, first one with the morning coffee. She wants to stop before a pregnancy. Patch 14 mg, gum for the bad moments, a call in one week. If that is not enough, varenicline.", "Quitting helps heart, lungs and vessels, and it takes one risk away from the pill.", { syn: "smoking cessation quit smoking tobacco nicotine cigarettes counselor" });
reply("c-psychol", "reasonable", "HD 3 · 09:30", "She is frightened and copes well: she asks, she sleeps when she can, and she has a partner who listens. We talked about how to tell her class and what to do at three in the morning. We offer four sessions from January.", "Offer it to everybody with news like this, before the low mood arrives.");
reply("c-nir", "low", "Day 0 · 21:10", "Normal arteries, normal veins, no narrowing. There is nothing here for a catheter.", "The scans had answered it.", { rphase: 3 });
reply("c-heme", "low", "HD 2 · 12:30", "No clot, no miscarriage, no family history, normal platelets and clotting times. We advise against a search for clotting disorders, above all on the pill.", "They saved her six blood tests.");
reply("c-voc", "timing", "Day 16", "She is back at school for half days. We wrote to the principal: seat the noisy table on her right, no playground duty until she sees one picture everywhere, a stool in the afternoon. Full days from January.", "Work is what most people with this news ask about first.", { rphase: 5 });
reply("c-medicine", "low", "HD 1 · 10:00", "Healthy apart from her neurological problem. Blood pressure, sugar and kidneys are fine for the steroids. We sign off.", "Nothing to add.");

CASEPACK({ id: "ino",
  orders: { items: own, extra } });

/* =====================================================================================================================
   Layer over all orders: when a result comes back, what an early order is answered, neutral readings, repeats */
const each = (ids, f) => ids.split(" ").forEach(id => { if (!I[id]) throw new Error("ino layer: " + id); f(I[id], id); });
const phase = (n, ids) => each(ids, o => { o.rphase = n; });
phase(2, "mri-brain-wwo mri-brain-wo mri-orbits mra-head mra-neck mrv mri-ms mri-dwi mri-epi mri-epi-wwo mri-iac mri-cn mri-pit");
phase(3, "oral-steroid c-nsgy c-nicu");
phase(4, "coag esr cmp crp tsh b12 folate vitd a1c lipid igs ana hiv syph hbv hcv csf-cells csf-prot csf-glu csf-me csf-hsv lp lp-fluoro mri-c-wwo mri-t-wwo mri-l-wwo mri-c-wo mri-t-wo mri-l-wo cxr ct-chest tte carotid oct vf eeg mri-nav mri-spine-wwo mri-spine-wo mri-spine-dwi oph ivmp tx-ivmp5 tx-ivig tx-pyrido tx-famotidine tx-melatonin tx-insulin-ss tx-vitd");
/* tests without a time stamp that need spinal fluid or a second day */
phase(4, "csf-aqp4 csf-mog csf-jcv csf-ae csf-pnp lp-lvp mri-myelo ct-myelo baep rns sfemg mri-csf-flow");
["csf-aqp4", "csf-mog", "csf-jcv", "csf-ae", "csf-pnp"].forEach(id => { I[id].rphase = 5; I[id].when = "Day 10 · 11:00"; });
[["lp-lvp", "HD 1 · 14:00"], ["mri-myelo", "HD 1 · 10:40"], ["ct-myelo", "HD 1 · 16:00"], ["baep", "HD 2 · 15:00"], ["rns", "HD 1 · 15:30"], ["sfemg", "HD 1 · 16:00"], ["mri-csf-flow", "HD 1 · 10:40"]].forEach(([id, w]) => { I[id].when = w; });

const LP = "Not now. Look at the optic discs first, and scan the brain before a needle goes into the back. If pressure or inflammation is still a question after that, it takes half an hour tomorrow morning.";
each("lp lp-fluoro", o => { o.early = LP; });
I["lp-lvp"].early = "Not now. It treats a slow, broad walk with large ventricles. Watch her walk first.";
I.ivmp.early = "Not on the first evening. Before the scan it could hide a lymphoma, and after the scan the team waits for the lumbar puncture in the morning. That is a choice and not a rule: in the trial, treatment began about a week after the attack.";
I["oral-steroid"].early = "Not before the scan is read. A steroid given first can hide a lymphoma and blur the picture.";
I["tx-ivmp5"].early = "Not now. The scan comes first, and three days are the usual course.";
I["tx-ivig"].early = "Not now. For which disease? Nobody has a name for this yet.";
I["tx-pyrido"].early = "Not now. Look for a droopy lid, a tired gaze or a weak neck first.";
I.plex.early = "Not now. It is for a severe attack that high-dose steroids have failed to stop.";
I["bx-brain"].early = "Not now. Nobody has seen the brain yet.";
I["angio-brain"].early = "Not now. An ordinary scan shows the arteries without a catheter.";
I["tx-dalfam"].early = "Not now. It helps people who walk slowly. Watch her walk.";
each("tx-famotidine tx-melatonin tx-insulin-ss", o => { o.early = "Not needed yet. It goes with high-dose steroids, and she is not taking any."; });
I["tx-vitd"].early = "Not now. Measure the level first; it can wait for the clinic.";
I["c-apheresis"].repeat = "They have not placed a line. Call them if an attack gets worse on steroids.";

/* neutral readings until the last phase */
const pre = (id, p) => { const o = I[id]; o.interp = Object.assign({}, o.interp, { pre: Object.assign({}, (o.interp || {}).pre, p) }); };
pre("ecg", { means: "Needed before drugs that slow the conduction of the heart. It does not explain an eye that moves slowly." });
pre("esr", { here: "Normal. It rarely changes the next step in somebody who is otherwise well." });
pre("tsh", { means: "Relevant to tiredness and to thyroid eye disease, which holds the eye muscles back." });
pre("vitd", { means: "Low values are common, above all in winter and in people with dark skin. A low value names no disease.", here: "Low. It can be replaced, and it can wait for the clinic." });
pre("hiv", { means: "HIV and the infections that follow it can copy almost any disease of the brain, and the result matters before drugs that calm the immune system." });
pre("vzv", { means: "People who are not immune are vaccinated before some immune drugs." });
pre("ebv", { means: "Almost every adult has been infected, so a positive test tells you little." });
pre("lp", { means: "It measures pressure and looks for inflammation, infection and tumor cells. Thin needles without a cutting edge lower the rate of headache afterwards from 11.0% to 4.2%[@Nath2018]." });
pre("csf-cells", { read: "Up to 5 white cells are normal. The kind of cell matters as much as the number.", means: "A few lymphocytes fit a quiet inflammation. Hundreds of cells, or neutrophils, point to an infection.", here: "Seven cells, almost all lymphocytes: a mild inflammation, not an infection." });
pre("csf-prot", { means: "Values over 100 mg/dL point to a blocked canal, an infection, a tumor or inflamed roots." });
pre("ct-head", { here: "Normal, as it is with most small lesions of the brainstem. It did not answer the question; MRI does." });
pre("cta-hn", { here: "Normal. It duplicates the MRA, adds radiation and iodine, and cannot show a small lesion inside the brainstem." });
pre("mrv", { here: "Normal. With flat discs and a left eye that turns out fully, the case for a separate picture of the veins was weak." });
each("mri-l-wwo mri-l-wo", (o, id) => pre(id, { means: "The spinal cord ends at the first or second lumbar vertebra. Lumbar pictures often show incidental findings of the discs: bulges are reported in about 30% of 20-year-olds and 40% of 30-year-olds without pain[@Brinjikji2015]." }));
pre("vep", { read: "A flickering checkerboard and an electrode at the back of the head. A late answer means slow conduction in the optic nerve." });
pre("oph", { here: "It answers the emergency department’s question: no swollen discs. And it confirms which eye fails." });
pre("mri-ms", { here: "The same scan with its sequences named in the order: 3D FLAIR and susceptibility images are the two that people forget." });
pre("baep", { here: "Normal. The hearing pathway climbs further to the side of the pons than the lesion reaches." });
pre("sfemg", { here: "Normal. Myasthenia can copy this eye sign, but the eye then moves fast until it stops. Hers moves slowly." });
pre("tx-baclofen", { means: "A drug for stiff muscles after damage to the cord. Some stiffness helps a weak person stand, so aim for comfort and not for zero." });
pre("mrs", { here: "The chemistry cannot separate a fresh inflammatory lesion from a tumor. The shape of the ring and the company of the other lesions can." });
pre("c-gyn", { means: "In the 2024 US criteria, combined pills are category 2 (benefits outweigh risks) under 35 for smokers and for migraine without aura, and category 3 or 4 for smokers from 35 on[@Nguyen2024]." });
pre("c-psych", { here: "Ask about mood yourself, now and at every visit." });
pre("igs", { means: "Checked before and during antibody treatments that lower them over years." });

/* findings that these tests carry */
I.rns.ev = ["rns_normal"]; I.sfemg.ev = ["sfemg_normal"]; I.onsd.ev = ["onsd_normal"]; I["ice-pack"].ev = ["ice_neg"]; delete I.b12.ev;
I["mri-csf-flow"].abn = false;

/* the same test again */
const again = (ids, t) => each(ids, o => { o.repeat = t; });
again("cbc bmp", "Repeated before the first dose of steroids and on HD 3: the white cells rose to 13.2 × 10³/µL with the steroids, everything else stayed as it was.");
again("mri-brain-wwo mri-brain-wo mri-ms", "Not again this week. The lesions will still be there. The next scan is planned as a new baseline before a long-term drug starts.");
again("lp", "Once is enough. The bands and the light chains are on their way.");
again("oph c-nop", "Nothing new on HD 3. They see her again in six to eight weeks.");
again("c-neuroimm", "They have a date for her on Day 16 and ask for two things: no long-term drug before the antibodies are back, and a note if she gets worse.");
again("ana", "It would be 1:80 again, or 1:40, or 1:160. None of them would mean anything in somebody without symptoms.");
again("aqp4 mog", "The first sample is still at the laboratory. It is repeated later only if a new attack hits an optic nerve or a long piece of the cord.");
again("vitd", "In three months, with the tablets.");
again("oct", "In a year, or with new visual symptoms.");
again("ecg", "Unchanged.");
})();
