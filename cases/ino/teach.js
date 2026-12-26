/* Path, slides, quiz and glossary of the INO case. */
CASEPACK({ id: "ino", footer: "Adult neurology · Noon conference",

refs: {
  Prabhakaran2026: { pmid: "41582814", doi: "10.1161/STR.0000000000000513", au: ["Prabhakaran S", "Gonzalez NR", "Zachrison KS"], n: 35, title: "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association", j: "Stroke", y: 2026, v: "57", i: "8", p: "e316-e436" },
  Chen2023: { pmid: "37367978", doi: "10.1001/jama.2023.7827", au: ["Chen HS", "Cui Y", "Zhou ZH"], n: 31, title: "Dual Antiplatelet Therapy vs Alteplase for Patients With Minor Nondisabling Acute Ischemic Stroke: The ARAMIS Randomized Clinical Trial", j: "JAMA", y: 2023, v: "329", i: "24", p: "2135-2144" },
  Tien2024: { pmid: "36626595", doi: "10.1097/WNO.0000000000001783", au: ["Tien CW", "Donaldson L", "Parra-Farinas C"], n: 5, title: "Sensitivity of Magnetic Resonance Imaging of the Medial Longitudinal Fasciculus in Internuclear Ophthalmoplegia", j: "J Neuroophthalmol", y: 2024, v: "44", i: "1", p: "107-111" },
  Kleinsorge2021: { pmid: "33793026", doi: "10.1111/jon.12847", au: ["Kleinsorge MT", "Ebert A", "Förster A"], n: 8, title: "MRI topography of lesions related to internuclear ophthalmoplegia in patients with multiple sclerosis or ischemic stroke", j: "J Neuroimaging", y: 2021, v: "31", i: "3", p: "471-474" },
  Tallantyre2026: { pmid: "42218617", doi: "10.1177/13524585261449988", au: ["Tallantyre EC", "Planchon SM", "Howard H"], n: 50, title: "Disease-modifying treatment preferences and decision-making in a multiple sclerosis randomized and observational clinical trial (DELIVER-MS)", j: "Mult Scler", y: 2026, v: "32", i: "7", p: "722-736" },
  Lim2023: { pmid: "36879252", doi: "10.1186/s13256-022-03699-8", au: ["Lim XY", "Wai YZ", "Yong YX"], n: 4, title: "Eight-and-a-half syndrome as the first presentation of multiple sclerosis in an Asian male: a case report", j: "J Med Case Rep", y: 2023, v: "17", i: "1", p: "99" }
},

pathIntro: "One path through the whole hour: chart and slides in a single sequence. Press → (or the clicker) to advance and ← to step back. Each step shows its planned time; the bar at the bottom compares the plan with the timer. Leave the path whenever the room wants to ask, examine or order something, then press → to come back. The backup slides behind the last one hold the evidence for the hard questions.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. The chart is live: you can ask her anything, examine anything and order anything. Votes are by fingers held against your chest, so nobody is put on the spot. There is a short team quiz at the end.",
    consider: ["Applicants and students: no cold-calling. Take answers from the room as a whole.", "Start the timer now (top bar) if it is not running."]
  },
  {
    id: "p-consult", phase: 1, tab: "summary", t: 1.5, title: "The consult",
    say: "Neurology is paged at 15:20. A 29-year-old teacher has had five days of double vision, worse looking left, and a headache. She takes a combined pill. Blood tests, pregnancy test and CT head are normal. The emergency department thinks this is a left sixth nerve palsy and asks whether she needs a lumbar puncture for opening pressure or a CT venogram tonight, and whether to admit.",
    ask: "Before we see her: what can make double vision worse on looking left?",
    consider: [
      "The left eye cannot turn out: left sixth nerve (raised pressure, venous thrombosis, microvascular, skull base).",
      "The right eye cannot turn in: right medial rectus or third nerve, or the connection between the two sides (internuclear ophthalmoplegia).",
      "Neuromuscular junction (myasthenia mimics anything), orbit (thyroid eye disease), decompensated phoria.",
      "The emergency department’s question is fair, but it assumes the localization. The exam decides it."
    ],
    faq: [
      [
        "Is a normal CT reassuring?",
        "For a bleed or a large mass, yes. For the causes of an eye-movement disorder in a young adult it is not: CT misses most small brainstem and white-matter lesions and many venous thromboses."
      ],
      [
        "Why not just do the LP?",
        "Opening pressure only helps if raised pressure is the question. Look at the fundi and the eye movements first; an LP before imaging in someone with a possible mass is also a safety issue."
      ]
    ],
    done: "The ED attending framed it as a left CN VI palsy with headache on an oral contraceptive."
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 2, title: "History: the double vision and the headache",
    act: { hx: ["hx-eyes", "hx-onset", "hx-fatig", "hx-ha", "hx-icp", "hx-neck"] },
    say: "Two images side by side, worst on left gaze, gone when either eye is covered. Noticed on waking five days ago, slightly worse for two days, then stable. No fatigability. A dull occipital headache since the same day, not positional. Ten days ago she carried boxes and her left neck was sore for a week.",
    ask: "Does the history tell you which eye is the problem? Which headache diagnoses worry you?",
    consider: [
      "Double vision that goes away with either eye covered is a misalignment of the two eyes, not a problem inside one eye.",
      "Worse on left gaze fits a weak left lateral rectus and also a weak right medial rectus. History cannot separate them.",
      "Cerebral venous thrombosis: estrogen raises the odds about 5.6-fold[@Dentali2006]; headache is its most common symptom[@Bousser2007].",
      "Vertebral artery dissection: head or neck pain in 88% of patients with ischemia or hemorrhage in one series[@Arnold2006]; a cause of brainstem stroke in young adults[@Debette2009]."
    ],
    faq: [
      [
        "Which image belongs to which eye?",
        "Cover one eye: the image that disappears belongs to the covered eye. The outer image in the direction of gaze belongs to the eye that lags."
      ],
      [
        "Does a normal CT exclude venous sinus thrombosis?",
        "No. A dense sinus is seen in a minority; MRI with venography or CT venography is needed if the suspicion is real."
      ]
    ]
  },
  {
    id: "p-ros", phase: 1, tab: "history", t: 1, title: "History: anything before this?",
    act: { hx: ["hx-vision", "hx-neuro", "hx-prior", "hx-enceph", "hx-meds", "hx-pmh", "hx-fhx", "hx-social", "hx-ob", "hx-tick", "hx-infx", "hx-syst"] },
    say: "No vision loss, weakness or numbness now. Fourteen months ago her whole right hand was numb and clumsy for three weeks; urgent care called it carpal tunnel. Migraine, combined pill, half a pack a day. A cousin has lupus.",
    ask: "Anything in the past history you would go back to?",
    consider: [
      "Carpal tunnel spares the little finger and the back of the hand and rarely makes a hand clumsy. A whole-hand sensory loss with poor object recognition suggests the dorsal columns of the cervical cord: a possible earlier attack.",
      "A follow-up worth asking: electric sensations on bending the neck (Lhermitte).",
      "Vascular risk: smoking, estrogen, migraine."
    ],
    faq: [
      [
        "How common is MS in Black women?",
        "In Kaiser Permanente Southern California, MS incidence was 10.2 per 100,000 per year in Black people versus 6.9 in White people; Black women had a risk ratio of 1.59[@LangerGould2013]."
      ],
      [
        "And NMOSD?",
        "Incidence is highest in Black people (0.90 per 100,000 per year in the same health system)[@Lee2025]. That is why AQP4-IgG belongs in her workup even if MS looks likely."
      ]
    ]
  },
  {
    id: "p-primer", phase: 1, slide: "primer", t: 2.5, title: "Skill: how to examine eye movements",
    say: "Before we examine her, sixty seconds on how. Four things: are the eyes aligned, how far does each eye go (pursuit), how fast does it get there (saccades), and do both turn in for a near target (convergence).",
    ask: "Pair up. Thirty seconds each: ask your neighbor to look at your nose, then at your finger held to one side. Watch whether both eyes arrive together.",
    consider: [
      "Adduction: the eye turns in, toward the nose. Abduction: the eye turns out, toward the ear.",
      "Saccade speed is the most sensitive part of this exam; most people only test pursuit.",
      "Keep the pairs short; bring the room back with the next slide."
    ],
    faq: [
      [
        "Why saccades and not just ‘follow my finger’?",
        "Pursuit shows the range. A mild lesion can leave the range full and only slow the fast movement, so it is missed unless saccades are tested[@Frohman2003]."
      ]
    ]
  },
  {
    id: "p-eyes1", phase: 1, tab: "exam", t: 1, title: "Exam: fundi, lids, alignment",
    act: { ex: ["cn2-va", "cn2-color", "cn2-vf", "cn2-pup", "cn2-fundus", "eom-lids", "eom-primary"] },
    say: "Normal acuity, color, fields and pupils. Sharp discs with venous pulsations. No ptosis or fatigable lid signs. On alternate cover there is a small right hypertropia.",
    ask: "What does the fundus do to the emergency department’s hypothesis?",
    consider: [
      "No papilledema makes raised intracranial pressure unlikely.",
      "A small vertical deviation that does not fit a single muscle is usually a skew deviation: a brainstem sign.",
      "Neither of these localizes the horizontal problem yet."
    ],
    faq: [
      [
        "Do venous pulsations exclude raised pressure?",
        "They argue against it, but they are absent in some normal people and can persist in a minority with raised pressure. Dilated exam and OCT help."
      ]
    ]
  },
  {
    id: "p-watch", phase: 1, slide: "watch", t: 1.5, title: "Watch her eyes",
    say: "Here are her eye movements. Watch both eyes. I will ask you to vote on the next slide.",
    ask: "Say nothing yet. Decide for yourself which eye is not doing its job, and which movement.",
    consider: ["Step through: right gaze, left gaze, fast looks to the left in slow motion, near target.", "Do not name the sign. The room votes next."]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1.5, title: "Question 1: which eye is the problem?",
    say: "Vote with your fingers: one for A, two for B, three for C, four for D.", ask: "Now turn to your neighbor for thirty seconds and convince them. Vote again.",
    consider: [
      "Answer B. The left eye gets all the way out, so the sixth nerve works. The right eye is slow and stops short turning in.",
      "Peer instruction: vote, discuss, vote again, then reveal."
    ],
    faq: [["Can myasthenia look like this?", "Yes, a pseudo-INO is described in case reports[@Munasinghe2023], but fatigability is usually present."]]
  },
  {
    id: "p-eyes2", phase: 1, tab: "exam", t: 0.5, title: "Exam: what was documented",
    act: { ex: ["eom-versions", "eom-ductions", "eom-sacc", "eom-conv", "eom-nyst", "eom-dipl"] },
    say: "The chart agrees: on left gaze the right eye stops short and arrives slowly; the left eye abducts fully, with nystagmus. Convergence is intact.",
    ask: "So where is the lesion? To answer that we need the wiring.",
    consider: ["The left eye abducts fully: this is not a left sixth nerve palsy.", "With the skew deviation, the higher eye tends to be on the side of the lesion[@Brandt1994]."],
    faq: [
      [
        "Can an INO have a full range of adduction?",
        "Yes. In one MS series many INOs were found only by slowed adducting saccades[@Muri1985]. Watch the speed, not just the range."
      ]
    ],
    done: "Ophthalmology later measured the same movements, and a 2Δ right hypertropia (skew: one eye a little higher)."
  },
  {
    id: "p-circuit", phase: 1, slide: "circuit", t: 2.5, title: "Build the circuit for looking left",
    say: "To look left, two different muscles in two different eyes must fire together. One nucleus gives the order to both, and the message to the far eye travels in one cable: the medial longitudinal fasciculus.",
    ask: "Before each step: what has to happen next?",
    consider: [
      "Analogy: the left sixth nucleus is on a conference call. One line goes to its own lateral rectus; the other crosses the midline and runs up to the opposite third nucleus. That second line is the MLF.",
      "Keep the view fixed: the patient’s right is on the left of the screen, as when you face her."
    ],
    faq: [
      [
        "Where does the order to look left come from?",
        "From the right frontal eye field (voluntary saccades) through the left paramedian pontine reticular formation, which drives the left sixth nucleus."
      ]
    ]
  },
  {
    id: "p-lab", phase: 1, slide: "lab", t: 3, title: "Lesion lab: predict, then test",
    say: "Now cut one cable at a time. Predict out loud what each eye will do, then we test it.", ask: "Lesion in the right MLF: what happens on left gaze? On near gaze?",
    consider: [
      "Right MLF: slow, incomplete adduction of the right eye, nystagmus of the abducting left eye, convergence intact. That is her exam.",
      "Left sixth nerve: the left eye cannot abduct. Not her exam.",
      "If time allows, let the room choose the next lesion."
    ],
    faq: [
      [
        "Why does the other eye have nystagmus?",
        "The best-supported explanation is adaptation: the brain increases the signal to help the weak adducting eye, and by Hering’s law the same increase goes to the normal abducting eye, which overshoots and drifts back[@Zee1987]."
      ],
      [
        "What is a one-and-a-half syndrome?",
        "A lesion of one sixth nucleus (or the reticular formation next to it) plus the MLF on the same side: a gaze palsy to that side and an INO on gaze to the other side. Only abduction of the far eye is left."
      ]
    ]
  },
  {
    id: "p-ino", phase: 1, slide: "ino", t: 1.5, title: "The sign in real patients",
    say: "This is an internuclear ophthalmoplegia. It is named for the eye that is slow to turn in, and the lesion is on that side. Here it is in three real patients.",
    ask: "In the clip: which side is each lesion on?",
    consider: [
      "Mild cases have a full range and only a slow adducting saccade, so test saccades.",
      "In a study that used infrared eye tracking as the reference, physicians watching the exam missed most mild cases[@Frohman2003]."
    ],
    faq: [
      [
        "Does preserved convergence localize?",
        "It tells you the medial rectus, its nerve and its nucleus work. It often goes with a pontine lesion, but it is a rule of thumb, not a law[@Gamlin1989]."
      ]
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "The rest of the exam",
    act: {
      ex: [
        "ms-loc",
        "ms-att",
        "ms-lang",
        "cn5",
        "cn7",
        "cn8",
        "cn9",
        "mo-tone",
        "mo-drift",
        "mo-power",
        "mo-fine",
        "rf-grid",
        "rf-hoff",
        "rf-plantar",
        "rf-clonus",
        "se-lt",
        "se-vib",
        "se-prop",
        "co-fnf",
        "ga-casual",
        "ge-gen",
        "ge-heent",
        "ge-neck"
      ]
    },
    say: "Full strength, but brisk right-sided reflexes, a right Hoffmann sign, an equivocal right plantar, slower right finger taps and less vibration at the right great toe.",
    ask: "Her eye sign puts a lesion in the right pons. Does that lesion explain right-sided limb signs?",
    consider: ["Ask for the Lhermitte maneuver if nobody has.", "Hold the answer: the room votes on the next slide."],
    faq: [
      [
        "Is a Hoffmann sign always abnormal?",
        "No. Symmetric Hoffmann signs occur in some healthy people. An asymmetric Hoffmann with brisk reflexes on the same side is more meaningful."
      ]
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 2, title: "Question 2: one lesion or two?", say: "Vote: one finger for one lesion, two for two.",
    ask: "Where do the motor and vibration pathways cross?",
    consider: [
      "Both cross in the medulla. Above the crossing, the right side of the brainstem carries the left side of the body.",
      "A right pontine lesion would give left-sided signs. Hers are on the right: a second lesion, in the right cervical cord.",
      "Two lesions in two places is dissemination in space, found before any scan."
    ]
  },
  {
    id: "p-ddx", phase: 1, tab: "exam", t: 1, title: "The differential before imaging", act: { rp: "engine" },
    say: "A young woman with a right INO, a skew deviation, right-sided cord signs and a possible earlier episode, with vascular risk factors and recent neck strain. The panel on the right shows how each finding moved the differential.",
    ask: "What are the two leading causes of an INO, and which fits her better?",
    consider: [
      "Infarction and MS lead in the large series: 38% and 34% of 410 inpatients[@Keane2005]; 37% and 32% of 65 patients[@Bolanos2004].",
      "Against stroke here: onset over days, a second lesion in the cord, a possible earlier episode. For it: smoking, estrogen, migraine, neck strain.",
      "Other multifocal causes: NMOSD, MOGAD, sarcoidosis, lupus, lymphoma, infection."
    ],
    faq: [
      [
        "Is MS the most common cause of INO in young adults?",
        "It is a common teaching point, but the two series above do not report causes by age, so treat it as plausible rather than proven."
      ]
    ]
  },
  {
    id: "p-q3", phase: 1, slide: "q3", t: 1.5, title: "Question 3: one test tonight", say: "You can order one test tonight. Vote with your fingers.",
    ask: "Which question does each test answer?",
    consider: [
      "C. One MRI with diffusion, contrast and susceptibility images answers stroke, demyelination and mass together[@Barkhof2025].",
      "A and B answer the emergency department’s question (raised pressure, venous thrombosis). The exam already made that unlikely: no papilledema, and the left eye abducts fully."
    ],
    faq: [
      [
        "Why give gadolinium at diagnosis?",
        "Enhancing and non-enhancing lesions on one scan show lesions of different ages, and enhancement patterns help with the differential."
      ]
    ]
  },
  {
    id: "p-imaging", phase: 2, tab: "orders", t: 1, title: "What the team ordered tonight",
    act: { ord: ["mri-brain-wwo", "mra-head", "mra-neck", "mrv"], note: "n-neuro" },
    say: "The team ordered the MRI brain with and without contrast, and added MRA of the head and neck and an MR venogram. Watch the cost monitor on the left.",
    ask: "Which of these four did she need?",
    consider: [
      "MRA neck: defensible given the neck strain, smoking and estrogen, until diffusion shows no infarct.",
      "MR venogram: weak once there is no papilledema and no abduction deficit.",
      "Every order shows its 2026 Medicare payment and its average charge."
    ],
    done: "MRI brain, MRA head and neck and MRV, Day 0 at 17:40; reports at 19:30."
  },
  {
    id: "p-where", phase: 2, slide: "where", t: 1, title: "The scan: go to where the exam pointed",
    say: "The exam predicted a small lesion in the right dorsal pons. This is her brain, built from her own scan. Let us go there.",
    ask: "Which side of the picture is her right?",
    consider: [
      "The cut is seen from below, as on every axial MRI: her right is on the left of the picture.",
      "The lesion sits just under the floor of the fourth ventricle, where the MLF runs."
    ]
  },
  {
    id: "p-seq", phase: 2, slide: "seq", t: 2, title: "Four sequences, four questions",
    say: "Each MRI sequence answers one question. Is there a lesion? Is it a fresh stroke? Is it active right now? Is there a vein or iron in it?",
    ask: "Before each picture: what would a stroke look like? What would an active lesion look like?",
    consider: [
      "FLAIR: water-rich tissue is bright and CSF is dark, so lesions stand out.",
      "Diffusion: in a fresh infarct water cannot move, so it is bright on DWI and dark on ADC. Hers is not restricted.",
      "T1 after gadolinium: contrast leaks where the blood-brain barrier is open. Hers enhances.",
      "Susceptibility: veins and iron are dark. A vein through the middle of a lesion points to MS."
    ],
    faq: [
      [
        "How good is the central vein sign?",
        "With a vein in at least 37.5% of the lesions: pooled sensitivity 97% and specificity 90% in a meta-analysis of 28 studies. With the simpler rule of four or more such lesions: 87% and 88%[@Baiamonte2026]. A paramagnetic rim is 93% specific and 52% sensitive[@Maggi2020]."
      ]
    ]
  },
  {
    id: "p-mri", phase: 2, tab: "imaging", t: 1.5, title: "Scroll her MRI", act: { viewer: { order: "mri-brain-wwo", finding: 0 } },
    say: "Thirteen white-matter lesions. Two enhance: the pontine lesion and a right frontal lesion with an open ring. No restricted diffusion. Central veins in 9 of 12 and one paramagnetic rim.",
    ask: "Count the regions: next to the ventricles, touching the cortex, below the tentorium.",
    consider: [
      "Use the findings list on the left of the viewer to jump between lesions.",
      "Open-ring enhancement and central veins point away from tumor, abscess and small-vessel disease.",
      "The rim is a ring of iron-laden cells at the edge of a lesion: inflammation that goes on quietly for years[@Bagnato2024]."
    ],
    faq: [
      [
        "Can a paramagnetic rim lesion alone replace dissemination in time?",
        "No. In the 2024 criteria rims add specificity; they do not stand in for time or CSF when space is met in two typical regions[@Foster2026]."
      ]
    ]
  },
  {
    id: "p-dispo", phase: 3, tab: "dispo", t: 1.5, title: "Disposition: vote", say: "She is stable, walking and eating. The emergency department needs a decision.",
    ask: "Admit, observe, or send home with a fast-track plan? Vote, then click the room’s choice.",
    consider: [
      "What does she need in the next 72 hours that cannot be done as an outpatient?",
      "Safety: double vision, driving, reliable follow-up.",
      "Cost: an admission is the largest single item in this workup."
    ],
    done: "Admitted to neurology for three days. Going home that evening with a scan and a clinic date within days would have been as safe: she walks, eats and has been stable for three days. The cost slide comes back to this."
  },
  {
    id: "p-spine", phase: 4, tab: "imaging", t: 1, title: "Hospital day 1: spine MRI",
    act: { dispo: "admit", note: "n-hp", ord: ["mri-c-wwo", "mri-t-wwo", "mri-l-wwo"], viewer: { order: "mri-c-wwo", finding: 0 } },
    say: "Cervical, thoracic and lumbar spine MRI. A 12 mm lesion in the right half of the cord at C3–C4 and a 7 mm lesion at T6. The lumbar spine is normal.",
    ask: "Which lesion explains her exam, and which of the three studies could not have helped?",
    consider: [
      "The C3–C4 lesion explains the right-sided signs and probably the right-hand episode 14 months ago. The bedside count of two lesions was right.",
      "Cord lesions at onset are associated with later disability[@Brownlee2019].",
      "The cord ends at L1–L2, and the thoracic study covers it. The lumbar MRI added about $318 (Medicare) and $1,850 (charge)."
    ],
    faq: [
      [
        "Is spine MRI needed if the brain MRI already meets criteria?",
        "Not to make the diagnosis, but the 2024 consensus recommends imaging brain and cord at diagnosis, for prognosis and to catch features of NMOSD or MOGAD[@Barkhof2025]."
      ]
    ],
    done: "Spine MRI HD 1, 07:30–10:40."
  },
  {
    id: "p-workup", phase: 4, tab: "results", t: 1.5, title: "Hospital days 1–3: lumbar puncture, blood tests, steroids",
    act: {
      ord: [
        "lp",
        "csf-cells",
        "csf-prot",
        "csf-glu",
        "csf-gram",
        "csf-me",
        "csf-vdrl",
        "csf-cyto",
        "oph",
        "oct",
        "ana",
        "esr",
        "crp",
        "tsh",
        "b12",
        "folate",
        "vitd",
        "hiv",
        "syph",
        "lyme",
        "ace",
        "apla",
        "a1c",
        "lipid",
        "coag",
        "hbv",
        "hcv",
        "qft",
        "vzv",
        "igs",
        "dsdna",
        "ena",
        "c3c4",
        "rheum",
        "ivmp"
      ],
      hold: { until: "p-clinic", ids: ["ocb", "iggi", "kflc", "aqp4", "mog", "nfl", "jcv"] }, note: "n-prog"
    },
    say: "A lumbar puncture with ten CSF tests, twenty-seven blood tests, an ophthalmology and a rheumatology consult, and three days of intravenous methylprednisolone. Opening pressure 17. Seven white cells. An ANA of 1:80 led to three more tests and the rheumatology consult, all normal.",
    ask: "Which of these results would change what you do this week?",
    consider: [
      "Core: AQP4-IgG (changes treatment), HIV, syphilis, B12.",
      "The LP was not required here: the MRI already shows space and time[@Montalban2025]. One of oligoclonal bands or κFLC index is enough[@Hegen2023].",
      "A 1:80 ANA is found in 13.3% of healthy people[@Tan1997]; sub-serologies without a clinical question are on the Choosing Wisely list[@Yazdany2013].",
      "Oral methylprednisolone 1,000 mg was non-inferior to intravenous[@LePage2015]."
    ],
    faq: [
      ["Which needle?", "Atraumatic needles cut post-dural puncture headache from 11.0% to 4.2% in a meta-analysis of 110 trials[@Nath2018]."],
      [
        "Should Lyme serology be sent in Connecticut?",
        "Reasonable but low-yield: Lyme neuroborreliosis causes meningitis, cranial (often facial) neuropathy and radiculitis, not ovoid periventricular lesions with central veins."
      ],
      [
        "What about the optic neuritis trial’s warning on oral prednisone?",
        "That was low-dose oral prednisone (1 mg/kg), which was linked to more new optic neuritis episodes[@Beck1992]. High-dose oral regimens are different."
      ]
    ],
    done: "LP HD 1 10:15; IVMP HD 1–3; discharged HD 3."
  },
  {
    id: "p-clinic", phase: 5, tab: "notes", t: 0.5, title: "Day 16: the send-out results",
    act: { release: ["ocb", "iggi", "kflc", "aqp4", "mog", "nfl", "jcv"], note: "n-clinic", keepVeil: true },
    say: "Six oligoclonal bands found only in the CSF, κ free light chain index 28.4. AQP4-IgG and MOG-IgG negative. The double vision is much better.",
    ask: "What is the diagnosis?", consider: ["NfL is prognostic, not diagnostic[@Benkert2022].", "How she was told, on her third hospital day, is in the note ‘Conversation about the diagnosis’: what she knew, what was said, what was left open."]
  },
  {
    id: "p-dx", phase: 5, slide: "dx", t: 2.5, title: "Diagnosis: space and time",
    say: "Multiple sclerosis is lesions in different places at different times, with no better explanation. Count the places on her own brain.",
    ask: "How many of the five regions does she have? What shows time?",
    consider: [
      "Four of five regions: periventricular, juxtacortical, infratentorial, spinal cord. The optic nerve is normal.",
      "Time: enhancing and non-enhancing lesions on the same scan. In 2024, CSF bands, the κFLC index or the central vein sign can also stand in[@Montalban2025].",
      "No better explanation: AQP4-IgG and MOG-IgG negative, no infarct, normal vessels.",
      "Her cord lesions are short and sit at the edge, as in MS. Three or more segments point to NMOSD[@Wingerchuk2015]; an H of gray matter points to MOGAD[@Banwell2023]."
    ],
    faq: [
      [
        "Why does it matter that she smokes and has migraine?",
        "With vascular risk factors or migraine, white-matter lesions are less specific, and the 2024 criteria ask for extra evidence such as a cord lesion, positive CSF or the central vein sign[@Solomon2026]. She has all three."
      ]
    ]
  },
  {
    id: "p-criteria", phase: 5, slide: "criteria", t: 0.5, opt: true, title: "The new criteria: what changed",
    say: "Three practical changes from 2017: the optic nerve is a fifth region, CSF and the central vein sign can stand in for time, and people over 50 or with vascular risk factors need more evidence.",
    consider: ["Optional: skip if the clock is tight."],
    done: "Maya smokes and has migraine, so the last point concerns her too. She has the extra evidence: a lesion in the cord, bands in the CSF, and veins in most lesions."
  },
  {
    id: "p-treat", phase: 5, slide: "treat", t: 1.5, title: "Treatment: the attack, then the disease",
    say: "Steroids shorten the attack and do not change long-term disability. Oral works as well as intravenous. The larger decision is the disease-modifying therapy.",
    ask: "What would you start, and what does she need before starting it?",
    consider: [
      "Early higher-efficacy therapy was associated with less disability at 5 years in an observational cohort[@Harding2019]; the randomized trials had not published primary results as of December 2026.",
      "Pregnancy plans, smoking cessation, vitamin D, vaccines before immunotherapy."
    ],
    done: "Before an anti-CD20 antibody: hepatitis B and C, HIV, immunoglobulins, tuberculosis and varicella tests, and the vaccines she still needs. Hers were all in order. She wants children in two to three years, so the timing was planned with her."
  },
  {
    id: "p-cost", phase: 5, slide: "cost", t: 1, title: "What her workup cost",
    say: "Here is what this workup cost, what this room ordered, and a pathway that reaches the same diagnosis for much less.",
    ask: "Where would you cut, and what would you never cut?",
    consider: [
      "Never cut: the MRI brain with contrast and susceptibility imaging, cervical and thoracic cord imaging, AQP4-IgG, HIV, syphilis, B12.",
      "Biggest lever: the admission. Then duplicate vascular imaging, lumbar MRI, reflex CSF tests, and serology without a question.",
      "Practice varies; this is a reference, not a rule."
    ]
  },
  {
    id: "p-take", phase: 5, slide: "take", t: 1, title: "Three things to keep",
    say: "Before I show them: tell your neighbor the one thing you will remember from this case.", ask: "Then reveal the three points one at a time.",
    consider: ["Retrieval first, then the summary."]
  },
  {
    id: "p-new", phase: 5, slide: "newpt", t: 1.5, title: "One new patient",
    say: "One last page from the same emergency department. He is 74, a retired mail carrier with high blood pressure. Fifty minutes ago, over the newspaper, he saw two of everything, all at once. His eyes move exactly like Maya’s.",
    ask: "What does he need in the next ten minutes?",
    consider: [
      "A is Maya’s plan. It fits an illness that took two days to build.",
      "C: myasthenia can copy these eyes[@Munasinghe2023], but it comes and goes through the day.",
      "D: the stroke scale gives these eyes one point. It counts what is lost, not what is at risk.",
      "B. The exam finds the same place, and the start of the illness names another cause."
    ],
    faq: [
      [
        "Would you give thrombolysis for double vision?",
        "The question is whether it disables him, not how many points it scores. The 2026 guideline supports alteplase or tenecteplase within 4.5 hours for a disabling deficit, whatever the NIHSS[@Prabhakaran2026]. For minor strokes that do not disable, aspirin plus clopidogrel was non-inferior to alteplase in 760 people[@Chen2023]. Ask him what he can no longer do."
      ],
      [
        "Could his MRI be normal?",
        "Yes. In 11 people with an INO from a stroke, a neuroradiologist saw the lesion in 7[@Tien2024]. A clear sign outweighs a clean scan."
      ]
    ]
  },
  {
    id: "p-new2", phase: 5, slide: "newpt2", t: 1, opt: true, title: "Same sign, another disease",
    say: "Both have a lesion in the same cable, and the exam found it in both. What separates them is the beginning: his double vision was at its worst within a minute, hers after two days.",
    ask: "What will you ask the next patient with double vision before you look at the eyes?",
    consider: [
      "“When did you last see one picture, and how long did it take to get to its worst?”",
      "In 82 people, several lesions along this pathway favored MS and a lesion in the midbrain favored stroke[@Kleinsorge2021].",
      "The INO disappeared in all 30 people of a series of small brainstem infarcts[@Kim2004]. His next stroke is the danger."
    ]
  },
  {
    id: "p-quiz", phase: 5, slide: "quiz", t: 7, title: "Team quiz", say: "Ten questions. Form teams of two or three with the people next to you; one phone per team.",
    consider: [
      "Kahoot free plan: 10 devices at most, so use team mode with one device per team, or run the same ten questions here by show of fingers.",
      "If the clock is tight, do the first five.",
      "Alone? Five more questions, each with a new patient, are the last of the backup slides."
    ]
  }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Adult neurology · Noon conference", title: "Double vision, worse looking left",
    html: `<div class="cover-l">
<p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“We think this is a left sixth nerve palsy. Does she need a lumbar puncture or a CT venogram tonight, and does she need to be admitted?”<cite>Emergency Medicine, 15:20</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button class="btn big" data-act="g-next">Start</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><div data-anim="brain3d-ino" data-opts='{"preset":"cover"}'></div></div>`,
    notes: "Plan: 42 minutes of case and teaching, then a 7-minute team quiz. One sequence for everything: press → to advance through chart and slides. The bar at the bottom shows the planned time against the timer. Do not name the diagnosis before the room has voted on Question 1."
  },
  {
    id: "goals", kicker: "The next 45 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div>
<p class="leadin">By one o’clock you will be able to</p>
<div class="nb"><span class="n">01</span><div><h4>Examine eye movements</h4><p>and say which eye fails, and at which movement.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Localize from the exam</h4><p>Find the lesion, and count the lesions, before any scan.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Choose tests that answer a question</h4><p>and know what each one costs.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4>
<ul class="plain"><li>The chart is live. Ask her anything, examine anything, order anything.</li>
<li>Votes are by fingers held against your chest. Nobody is called on.</li>
<li>An unfamiliar word? There is a glossary on the G key.</li>
<li>A ten-question team quiz at the end.</li></ul></div></div>`,
    notes: "Thirty seconds. Then into the chart."
  },
  {
    id: "primer", kicker: "Bedside skill", title: "How to examine eye movements",
    html: `<div class="cols2 w-fig"><div data-anim="primer"></div>
<div class="sep side"><h4 class="lab">Four things to check</h4>
<ol class="chk"><li data-cur="0"><b>Alignment.</b> Is the light reflex in the center of both pupils?</li>
<li data-cur="1,2"><b>Range.</b> “Follow my finger.” How far does each eye go? (pursuit)</li>
<li data-cur="3"><b>Speed.</b> “Look at my nose, now my finger.” Do both eyes arrive together? (saccades)</li>
<li data-cur="4"><b>Convergence.</b> Do both eyes turn in for a near target?</li></ol>
<div class="strip frag"><b>Try it now.</b> Pair up, thirty seconds each. Nose, finger, nose, finger. Watch both eyes land.</div></div></div>`,
    notes: "Adduction = the eye turns in, toward the nose. Abduction = out, toward the ear. Keep the pairs to thirty seconds each; the next slide brings the room back."
  },
  {
    id: "watch", kicker: "Examination", title: "Watch her eyes",
    html: `<div class="cols2 w-fig"><div data-anim="exam" data-vt="eyes" data-opts='{"lesion":"ino-r","auto":true}'></div>
<div class="sep side"><h4 class="lab">While you watch</h4>
<ul class="plain"><li>Look at <b>both</b> eyes each time she moves.</li><li>Which eye is late, or stops short?</li><li>Is it failing to turn <b>in</b>, or to turn <b>out</b>?</li></ul>
<p class="cap">Her right eye is on the left of the picture, as when you face her. Animation drawn from the documented exam; not a recording of a patient.</p></div></div>`,
    notes: "Step through: right gaze, left gaze, fast looks to the left in slow motion, near target, straight ahead. Say nothing about the sign. The vote is next."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "When she looks left, which eye is the problem?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="eyes" data-vt="eyes" data-opts='{"lesion":"ino-r","gaze":"left"}'></div><figcaption>Looking to her left. Her right eye is on the left of the picture.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1"><li class="opt"><b>A</b><span>The left eye: it cannot turn out</span></li><li class="opt ok"><b>B</b><span>The right eye: it is slow and stops short turning in</span></li><li class="opt"><b>C</b><span>Both eyes are weak</span></li><li class="opt"><b>D</b><span>Neither: the jerking is the main problem</span></li></ol>
<div class="strip frag"><b>B.</b> The left eye gets all the way out, so its sixth nerve works. The right eye fails at one movement: turning in (adduction).</div>
<div class="strip c frag">So this is not a sixth nerve palsy. The lumbar puncture and the CT venogram were answers to a different question.</div></div></div>`,
    notes: "Peer instruction: vote, thirty seconds with a neighbor, vote again, then reveal. Click an option to mark the room’s choice."
  },
  {
    id: "circuit", spoil: 1, kicker: "Localization", title: "To look left, two eyes need one command",
    html: "<div data-anim=\"circuit\" data-vt=\"circuit\"></div>",
    notes: "Before each step, ask what has to happen next. The view never changes: her right is on the left of the screen."
  },
  {
    id: "lab", spoil: 1, kicker: "Lesion lab · predict, then test", title: "Cut one cable. What do the eyes do?",
    html: "<div data-anim=\"lab\" data-vt=\"circuit\"></div>",
    notes: "Predict out loud, then test. Right MLF is her lesion; the left sixth nerve is what the emergency department suspected. Other lesions are on the buttons if the room wants them."
  },
  {
    id: "ino", spoil: 1, kicker: "The sign", title: "Internuclear ophthalmoplegia: the eye on the side of the lesion is slow to turn in",
    html: `<div class="cols2 even"><div class="vidcol"><div class="vidwrap"><video controls playsinline preload="metadata" data-src="media/gold_ino_ms.mp4"></video></div>
<p class="credit">Three patients with MS, not our patient. Gold DR. Internuclear Ophthalmoplegia (INO) in Multiple Sclerosis. NOVEL, 2016. CC BY-NC-ND 4.0, shown unmodified.</p></div>
<div class="sep">
<div class="nb"><span class="n">01</span><div><h4>Name it by the eye that fails</h4><p>Right eye slow to turn in: a right INO, with the lesion in the right MLF.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Test the fast movements</h4><p>A mild INO has a full range and only a slow saccade[@Muri1985].</p>
<div class="chart" data-chart="frohman"></div><p class="cap">Share of 279 physician observers who did not identify the INO, by severity. Reference: infrared eye tracking[@Frohman2003].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Convergence usually works</h4><p>The muscle and its nerve are fine. The connection is cut[@Gamlin1989].</p></div></div></div></div>`,
    notes: "Play the clip and ask which side each lesion is on. The nystagmus of the other eye is probably the brain turning up the signal to help the weak eye (Hering’s law; Zee 1987)."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · one finger or two", title: "One lesion or two?", html: "<div data-anim=\"tracts\"></div>",
    notes: "Her limb signs are on the right. Ask where the long pathways cross before pressing on. Two lesions in two places is dissemination in space, found before any scan."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · one test tonight", title: "You can order one test tonight. Which one?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1"><li class="opt"><b>A</b><span>Lumbar puncture with opening pressure</span></li><li class="opt"><b>B</b><span>CT venogram</span></li><li class="opt ok"><b>C</b><span>MRI brain with and without contrast, with diffusion and susceptibility images</span></li><li class="opt"><b>D</b><span>Acetylcholine receptor antibodies</span></li></ol>
<div class="strip frag"><b>C.</b> One MRI answers three questions at once: stroke (diffusion), demyelination (FLAIR, contrast, central veins) and mass[@Barkhof2025].</div>
<div class="strip frag">A and B test for raised pressure and venous thrombosis. The exam had made both unlikely: no papilledema, and the left eye turns out fully.</div></div>
<div class="sep frag"><div class="chart" data-chart="ino_causes"></div><p class="cap">Causes of INO in two hospital series[@Keane2005 @Bolanos2004]. Neither reports causes by age, so “MS is the commonest cause in the young” is plausible but unproven.</p></div></div>`,
    notes: "Stroke and MS are the two leading causes, so the one test has to tell them apart: an MRI with diffusion, contrast and susceptibility images."
  },
  {
    id: "where", spoil: 1, kicker: "Her scan", title: "Go to where the exam pointed: the right dorsal pons",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d-ino" data-vt="mri" data-opts='{"preset":"pons"}'></div>
<div class="sep side"><h4 class="lab">What you are looking at</h4>
<ol class="chk"><li data-cur="0">Her brain, built from her own MRI.</li>
<li data-cur="1">The lesion the exam predicted: 7 mm, in the right dorsal pons, where the MLF runs.</li>
<li data-cur="2">An axial cut through it.</li>
<li data-cur="3">The cut seen from below, as every axial MRI is displayed: <b>her right is on the left</b>.</li></ol>
<p class="cap">Surface and lesions computed from the teaching MRI: a healthy volunteer’s scan with lesions added for this case.</p></div></div>`,
    notes: "The exam predicted the place; the scan confirms it. Drag the brain to turn it."
  },
  {
    id: "seq", spoil: 1, kicker: "Reading the scan", title: "Four sequences, four questions",
    html: `<div class="cols2 w-seq"><div data-anim="seq" data-vt="mri" data-opts='{"items":[{"img":"seq_pons_flair_full","tab":"FLAIR","label":"FLAIR","sub":"the axial slice through the lesion"},{"img":"seq_pons_flair_zoom","tab":"Close-up","label":"FLAIR","sub":"pons and fourth ventricle"},{"img":"seq_pons_dwi_zoom","tab":"DWI","label":"DWI","sub":"diffusion-weighted"},{"img":"seq_pons_adc_zoom","tab":"ADC","label":"ADC map","sub":"a fresh infarct would be dark"},{"img":"seq_pons_t1_zoom","tab":"T1","label":"T1","sub":"before contrast"},{"img":"seq_pons_t1post_zoom","tab":"T1+Gd","label":"T1 after gadolinium","sub":"the lesion enhances"},{"img":"seq_trig_swi_zoom","tab":"SWI","label":"SWI","sub":"another lesion, beside the left ventricle"},{"img":"seq_trig_flairstar_zoom","tab":"FLAIR*","label":"FLAIR*","sub":"FLAIR × SWI: a vein through the lesion"}]}'></div><div class="sep seqlist">
<div class="nb q" data-cur="0,1"><span class="n">01</span><div><h4>Is there a lesion?</h4><p><b>FLAIR.</b> Water-rich tissue is bright and CSF is dark. Hers: a bright spot in the right dorsal pons.</p></div></div>
<div class="nb q" data-cur="2,3"><span class="n">02</span><div><h4>Is it a fresh stroke?</h4><p><b>Diffusion.</b> In a new infarct water cannot move: bright on DWI, dark on ADC. Hers: not restricted.</p></div></div>
<div class="nb q" data-cur="4,5"><span class="n">03</span><div><h4>Is it active right now?</h4><p><b>T1 after gadolinium.</b> Contrast leaks where the blood–brain barrier is open. Hers: it enhances.</p></div></div>
<div class="nb q" data-cur="6,7"><span class="n">04</span><div><h4>Is there a vein or iron in it?</h4><p><b>Susceptibility.</b> Veins and iron are dark. A vein through the center of a lesion points to MS.</p></div></div></div></div>`,
    notes: "Ask before each picture: what would a stroke look like here? What would an active lesion look like? Then the room scrolls the full study in the viewer."
  },
  {
    id: "dx", spoil: 2, kicker: "Diagnosis", title: "Multiple sclerosis: lesions in different places, at different times",
    html: `<div class="cols2 w-3d dxgrid"><div data-anim="brain3d-ino" data-opts='{"preset":"dis"}'></div>
<div class="sep side"><h4 class="lab">Space: 2 or more of 5 regions</h4>
<ol class="reg"><li data-lit="1"><b>Periventricular</b><span>6 lesions beside the lateral ventricles</span></li>
<li data-lit="2"><b>Cortical or juxtacortical</b><span>left frontal and right parietal, touching the cortex</span></li>
<li data-lit="3"><b>Infratentorial</b><span>right pons, at the MLF: the lesion behind her eye sign</span></li>
<li data-lit="4"><b>Spinal cord</b><span>C3–C4 and T6: the lesion behind her right-sided signs</span></li>
<li data-lit="5" class="no"><b>Optic nerve</b><span>normal exam and OCT</span></li></ol>
<p class="tally frag" data-at="5"><b>4 of 5</b> regions</p>
<div class="frag" data-at="6"><h4 class="lab">Time</h4>
<p class="small">Enhancing and non-enhancing lesions on one scan: lesions of different ages. In 2024 these also count: CSF-only bands (she has 6), a κ free light chain index of 6.1 or more (hers is 28.4), or the central vein sign (9 of 12 lesions)[@Montalban2025].</p>
<p class="small"><b>No better explanation:</b> AQP4-IgG and MOG-IgG negative, no infarct, normal vessels.</p></div></div></div>`,
    notes: "Composite teaching case. Count the regions on her own brain: periventricular, juxtacortical, infratentorial, spinal cord. Four of five. Time: enhancing and non-enhancing lesions on one scan. No better explanation: AQP4-IgG and MOG-IgG negative, no infarct, normal vessels."
  },
  {
    id: "criteria", spoil: 2, kicker: "2024 McDonald criteria", title: "What changed from 2017",
    html: `<table class="bt"><colgroup><col style="width:30%"><col style="width:22%"><col></colgroup><thead><tr><th></th><th>2017</th><th>2024</th></tr></thead><tbody>
<tr><td>Regions that count for space</td><td>4</td><td>5: adds the <b>optic nerve</b> (MRI, OCT or visual evoked potentials)[@Montalban2025 @Saidha2025]</td></tr>
<tr><td>What can stand in for time</td><td>CSF-only oligoclonal bands</td><td>2 or more CSF-only bands, a κ free light chain index of 6.1 or more, the central vein sign, or lesions in 4 or more regions[@Solomon2026]</td></tr>
<tr><td>When to ask for more evidence</td><td>No rule</td><td>Age 50 or older, vascular risk factors or migraine[@Solomon2026]. She smokes and has migraine.</td></tr></tbody></table>
<div class="cols2 even charts2 frag"><div><div class="chart" data-chart="kflc"></div><p class="cap">κ free light chain index and oligoclonal bands, meta-analysis[@Hegen2023].</p></div>
<div class="sep"><div class="chart" data-chart="cvs_prl"></div><p class="cap">Central vein sign[@Baiamonte2026] and paramagnetic rim lesions[@Maggi2020].</p></div></div>`,
    notes: "Optional. The optic nerve as a fifth region and the CSF and central vein stand-ins are the practical changes. Protocol: brain and cord, with susceptibility-sensitive imaging (Barkhof 2025)."
  },
  {
    id: "treat", spoil: 2, kicker: "Treatment", title: "Treat the attack, then the disease",
    html: `<div class="cols2 even"><div><h4 class="lab">The attack</h4>
<ul class="plain"><li>Steroids shorten the attack. Long-term disability is unchanged[@Brusaferri2000 @Beck1992].</li>
<li class="frag">Oral methylprednisolone 1,000 mg was non-inferior to intravenous[@LePage2015].</li></ul>
<div class="frag"><div class="chart" data-chart="copousep"></div><p class="cap">Improved at day 28, per protocol: 66 of 82 (oral) and 72 of 90 (intravenous). Difference 0.5 points, 90% CI −9.5 to 10.4.</p></div></div>
<div class="sep"><h4 class="lab">The disease</h4>
<ul class="plain"><li class="frag">Starting with a higher-efficacy therapy was associated with less disability at 5 years in an observational cohort[@Harding2019].</li></ul>
<div class="frag"><div class="chart" data-chart="harding"></div><p class="cap">Change in disability score (EDSS) at 5 years: adjusted difference −0.85 (95% CI −1.38 to −0.32). Randomized trials (DELIVER-MS, TREAT-MS) had not published primary results as of December 2026[@Ontaneda2020 @Mowry2025].</p></div>
<div class="strip frag"><b>Her plan.</b> Pregnancy timing, stopping smoking, vitamin D, vaccines before immunotherapy.</div></div></div>`,
    notes: "Keep this short. The inpatient stay was not needed for the treatment: oral prednisone 1,250 mg costs about $11 and gives similar exposure to 1 g of intravenous methylprednisolone in a small study (Morrow 2004)."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "What her workup cost",
    html: `<div data-mount="cost"></div>
<div class="cols3">
<div class="nb"><span class="n">01</span><div><h4>The admission</h4><p>About $6,700 (Medicare) and $51,000 (average charge): more than every test combined.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>Tests without a question</h4><p>A CSF infection panel ($417), a lumbar spine MRI, and an ANA that led to three more tests and a consult[@Tan1997 @Yazdany2013].</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What you never cut</h4><p>MRI brain with contrast and susceptibility images, cervical and thoracic cord, AQP4-IgG, HIV, syphilis, B12.</p></div></div></div>`,
    notes: "The bars are live: the middle bar is what this room ordered today. Medicare = 2026 national payment; charge = 2024 average submitted charge. Lumbar MRI has no cord and finds disc bulges in about 40% of asymptomatic 30-year-olds (Brinjikji 2015). Practice varies; treat the figures as a reference."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "Summary", title: "Three things to keep",
    html: `<div class="take">
<div class="nb frag"><span class="n">01</span><div><h4>Name the eye and the movement that fails.</h4><p>Right eye, turning in: a right INO, not a left sixth nerve palsy. The exam answered the emergency department’s question.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Count lesions at the bedside.</h4><p>Signs that one lesion cannot explain mean a second lesion. Two places is dissemination in space.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Order the test that answers the question.</h4><p>One MRI with contrast, diffusion and susceptibility images did. The admission cost more than everything else combined.</p></div></div></div>`,
    notes: "Retrieval first: ask everyone to tell a neighbor the one thing they will remember, then reveal."
  },
  {
    id: "newpt", spoil: 2, kicker: "Question 4 · one new patient", title: "Another patient, the same eyes. What now?",
    html: `<div class="cols2 even"><div>
<figure class="fig"><div data-anim="eyes" data-opts='{"lesion":"ino-r","gaze":"left"}'></div><figcaption><b>Maya, 29,</b> looking to her left.</figcaption></figure>
<figure class="fig"><div data-anim="eyes" data-opts='{"lesion":"ino-r","gaze":"left","who":"his","look":{"tone":0.8,"iris":"blue","hair":"grey","age":74}}'></div><figcaption><b>New patient, 74,</b> looking to his left.</figcaption></figure></div>
<div><p class="small"><b>He is&nbsp;74,</b> a retired mail carrier with high blood pressure. At 9:10, over the newspaper, he saw two of everything, all at once. It is 10:00. Strength, speech and walking are normal. NIHSS 1.</p>
<ol class="mcq" data-shown-at="1"><li class="opt"><b>A</b><span>MRI with contrast tomorrow, then steroids<small>Maya’s plan, for an illness that took two days to build.</small></span></li><li class="opt ok"><b>B</b><span>Stroke code: glucose, CT and CT angiogram now</span></li><li class="opt"><b>C</b><span>Ice test and acetylcholine receptor antibodies<small>Myasthenia comes and goes. It does not arrive in a second.</small></span></li><li class="opt"><b>D</b><span>Patch, aspirin, clinic next week: NIHSS is only 1<small>The scale counts what is lost, not what is at risk.</small></span></li></ol>
<div class="strip c frag"><b>B.</b> The place is the same, the right MLF. The start is not: sudden, at&nbsp;74, with high blood pressure, is an infarct until a scan says otherwise. Of 157 infarcts with this sign, 136 (87%) were one-sided[@Keane2005].</div></div></div>`,
    notes: "Vote, thirty seconds with a neighbor, vote again. A is the tempting answer, because the last forty minutes taught it. The eyes are drawn with the same settings in both pictures; only the person changes."
  },
  {
    id: "newpt2", spoil: 2, kicker: "Same sign, another disease", title: "The eyes give the place. The clock gives the cause.",
    html: `<div class="cols2 w-fig"><div><div data-anim="ino-tempo"></div>
<p class="cap">Height of the curve: how bad the double vision is. Drawn for teaching; single patients differ.</p></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>The place.</b> The same cable in both. The exam found it before any scan.</li>
<li data-cur="1"><b>His clock: one minute.</b> A normal first diffusion scan does not clear him: 31% of strokes in this territory had one within 24 hours[@Oppenheim2000].</li>
<li data-cur="2"><b>Her clock: two days.</b> Inflammation builds, holds and fades.</li>
<li data-cur="3"><b>Two more clocks.</b> Myasthenia comes and goes. A tumor takes months.</li></ol>
<div class="strip frag"><b>His treatment</b> depends on what the double vision takes from him, not on the score: thrombolysis within 4.5 hours if it disables him[@Prabhakaran2026], otherwise aspirin and clopidogrel[@Chen2023].</div></div></div>`,
    notes: "Optional. In ARAMIS (760 people with minor, non-disabling stroke) aspirin plus clopidogrel was non-inferior to alteplase. The INO went away in all 30 people of a series of small brainstem infarcts (Kim 2004); the next stroke is the danger."
  },
  {
    id: "quiz", spoil: 2, kicker: "Team quiz", title: "Ten questions",
    html: `<div class="cols2 even"><div><h4 class="lab">On your phones</h4>
<ol class="chk"><li>Form a team of two or three with the people next to you. One phone per team.</li><li>Go to <b>kahoot.it</b> and enter the Game PIN on the host screen.</li><li>Twenty to thirty seconds per question.</li></ol>
<p class="cap">The free Kahoot plan takes 10 devices, so teams share a phone. No phones? Run the same ten questions here.</p></div>
<div class="sep"><div data-anim="quiz" data-opts='{"n":10}'></div></div></div>`,
    notes: "Host the Kahoot from create.kahoot.it in another tab (choose Teams, one device per team), or click Start here and take answers by show of fingers. If the clock is tight, do the first five."
  },
  {
    id: "cvs", spoil: 2, backup: true, kicker: "Backup · susceptibility imaging", title: "Central veins and paramagnetic rims",
    html: `<figure class="fig full"><img data-img="k_swi" alt=""><figcaption>Left peritrigonal lesion: a central vein and a dark paramagnetic rim on SWI (a), phase (b) and FLAIR* (c).</figcaption></figure>
<div class="cols2 even"><div><div class="chart" data-chart="cvs_prl"></div><p class="cap">Central vein sign[@Baiamonte2026] and paramagnetic rim lesions[@Maggi2020].</p></div>
<div class="sep"><ul class="plain"><li><b>In her:</b> 9 of 12 supratentorial lesions had a central vein, and one had a rim.</li>
<li>A rim marks chronic active inflammation[@Bagnato2024]. It adds specificity but does not stand in for time or CSF[@Foster2026].</li></ul></div></div>`,
    notes: "Open the viewer if the room wants to scroll the SWI and phase. If somebody asks: 97% and 90% belong to the rule that at least 37.5% of the lesions have a vein. Four or more lesions with a vein, whatever the total, gave 87% and 88% (Baiamonte 2026)."
  },
  {
    id: "cord", spoil: 2, backup: true, kicker: "Backup · spinal cord", title: "Cervical and thoracic MRI cover the cord and the conus",
    html: `<figure class="fig full"><img data-img="k_cord" alt=""><figcaption>C3–C4 right dorsolateral lesion (a, b) and T6 left lateral lesion (c, d), both non-enhancing.</figcaption></figure>
<div class="cols2 wide-l"><svg class="cordfig" viewBox="0 0 720 210" role="img" aria-label="Axial cord diagrams: MS, NMOSD and MOGAD lesion patterns">
<defs><clipPath id="cordclip"><ellipse cx="0" cy="0" rx="72" ry="50"/></clipPath>
<g id="gm"><rect x="-26" y="-5" width="52" height="10" rx="4"/><ellipse cx="-24" cy="-17" rx="13" ry="17" transform="rotate(25 -24 -17)"/><ellipse cx="24" cy="-17" rx="13" ry="17" transform="rotate(-25 24 -17)"/>
<ellipse cx="-20" cy="20" rx="6" ry="21" transform="rotate(-28 -20 20)"/><ellipse cx="20" cy="20" rx="6" ry="21" transform="rotate(28 20 20)"/></g></defs>
<g transform="translate(120,70)"><ellipse cx="0" cy="0" rx="72" ry="50" class="wm"/><use href="#gm" class="gmf"/><g clip-path="url(#cordclip)"><ellipse cx="-50" cy="22" rx="22" ry="15" transform="rotate(-30 -50 22)" class="les"/></g><ellipse cx="0" cy="0" rx="72" ry="50" class="cordo"/></g>
<g transform="translate(360,70)"><ellipse cx="0" cy="0" rx="72" ry="50" class="wm"/><use href="#gm" class="gmf"/><ellipse cx="0" cy="2" rx="50" ry="36" class="les"/><ellipse cx="0" cy="0" rx="72" ry="50" class="cordo"/></g>
<g transform="translate(600,70)"><ellipse cx="0" cy="0" rx="72" ry="50" class="wm"/><use href="#gm" class="les"/><ellipse cx="0" cy="0" rx="72" ry="50" class="cordo"/></g>
<text x="120" y="150" class="t b">MS</text><text x="120" y="172" class="t">peripheral, under half the area</text><text x="120" y="192" class="t">short, under 3 segments</text>
<text x="360" y="150" class="t b">NMOSD</text><text x="360" y="172" class="t">central, most of the area</text><text x="360" y="192" class="t">often 3 or more segments</text>
<text x="600" y="150" class="t b">MOGAD</text><text x="600" y="172" class="t">gray matter (H-sign)</text><text x="600" y="192" class="t">often long; conus</text>
</svg><div class="sep">
<p class="small">Cord lesions at onset were associated with secondary progression 15 years later (OR 4.71, p &lt; 0.01)[@Brownlee2019].</p>
<p class="small">The cord ends at L1–L2, so the conus is on the thoracic study.</p></div></div>`,
    notes: "The C3–C4 lesion explains the exam and probably the old right-hand episode (dorsal column, ‘useless hand’ pattern). MOGAD features follow the 2023 MOGAD criteria (Banwell 2023)."
  },
  {
    id: "csf", spoil: 2, backup: true, kicker: "Backup · CSF and serum", title: "Tests that answer the diagnostic question",
    html: `<div class="cols2 even"><div><ul class="plain">
<li><b>Lumbar puncture:</b> not required when MRI already shows space and time[@Montalban2025]; useful for mimics and as positive CSF.</li>
<li><b>κ free light chain index</b> (cutoff 6.1) performs like bands; one of the two is enough[@Hegen2023].</li>
<li><b>AQP4-IgG:</b> recommended; the result changes treatment, and NMOSD incidence is highest in Black people[@Lee2025].</li>
<li><b>MOG-IgG:</b> for selected presentations, since low titers have low specificity[@Banwell2023]. <b>Serum NfL:</b> prognostic, not diagnostic[@Benkert2022].</li></ul>
<p class="cap">Atraumatic needles cut post-LP headache from 11.0% to 4.2%[@Nath2018].</p></div>
<div class="sep"><table class="bt num"><thead><tr><th>Her CSF</th><th>Result</th></tr></thead><tbody>
<tr><td>Cells, protein, glucose</td><td>7 WBC · 41 · 58</td></tr><tr><td>Oligoclonal bands</td><td>6 bands, CSF only</td></tr>
<tr><td>κ free light chain index</td><td>28.4</td></tr><tr><td>IgG index</td><td>0.91</td></tr>
<tr><td>Meningitis/encephalitis PCR</td><td>negative</td></tr><tr><td>Cytology</td><td>negative</td></tr></tbody></table></div></div>`,
    notes: "Without fever, meningism, encephalopathy or more than about 50 cells, infection panels, cytology and flow cytometry are low yield."
  },
  {
    id: "causes", spoil: 1, backup: true, kicker: "Backup · differential", title: "Stroke or demyelination?",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="ino_unilateral"></div><p class="cap">Share of INOs that were unilateral, by cause[@Keane2005].</p></div>
<div class="sep"><table class="bt"><thead><tr><th>Points to stroke or dissection</th><th>Points to demyelination</th></tr></thead><tbody>
<tr><td>Abrupt onset; restricted diffusion</td><td>Onset over days</td></tr>
<tr><td>Vascular risk factors</td><td>Young age, earlier episodes</td></tr>
<tr><td>Head or neck pain: 88% of vertebral dissections with ischemia or hemorrhage[@Arnold2006]</td><td>A second lesion on exam</td></tr></tbody></table>
<p class="small"><b>Other causes:</b> trauma, tumor, infection, vasculitis, Wernicke, drugs. Myasthenia can mimic an INO[@Munasinghe2023].</p></div></div>`,
    notes: "Smoking, estrogen, migraine and neck strain favored a vascular cause; onset over days and a second lesion favored demyelination. Diffusion imaging showed no restriction."
  },
  {
    id: "calc", spoil: 2, backup: true, kicker: "Backup · try it", title: "McDonald 2017 and 2024, side by side",
    html: "<div data-anim=\"mcdonald\"></div>",
    notes: "Start with ‘Our patient’, then ‘Brain MRI without SWI, no LP’ and ‘Age 58, hypertension’ to show when the 2024 criteria ask for more."
  },
  {
    id: "measured", spoil: 2, backup: true, kicker: "Backup · measuring the eyes", title: "Measured, her normal side is not quite normal",
    html: `<div class="cols2 wide-l"><div><div class="chart" data-chart="vog"></div><p class="cap">One fast look to her left, drawn from her values: the right eye covers 80% of the way at half the speed.</p>
<div class="chart" data-chart="vdi" style="margin-top:14px"></div><p class="cap">Versional dysconjugacy index: 40 healthy people and the limit, 1.23 (dashed)[@Frohman2002]; Maya on Day 12.</p></div>
<div class="sep"><ul class="plain"><li><b>On left gaze</b> her left eye was 2.1 times as fast as the right. That is the INO we saw.</li>
<li class="frag"><b>On right gaze</b> we saw nothing, and the index is just over the limit. Of 23 people with MS and an INO on one side at the bedside, 16 (70%) had it on both when measured[@Frohman2002].</li>
<li class="frag"><b>The limit is not a diagnosis.</b> In a population study 24% of people with MS crossed theirs, and so did 13% of the controls[@Hof2022].</li></ul></div></div>`,
    notes: "The index is the peak speed of the eye that turns out divided by the peak speed of the eye that turns in. The limit is 2 SD above the highest value of the 40 controls."
  },
  {
    id: "variants", spoil: 2, backup: true, kicker: "Backup · next to the MLF", title: "One more structure, and the pattern changes",
    html: `<div class="cols2 w-fig"><div><div data-anim="brainstemsection" data-opts='{"w":980,"h":540,"level":"pons-lower","side":"R","labelSide":"L","steps":[{"light":["mlf-R"],"labels":[{"p":"mlf-R","t":"MLF","s":"alone: an INO"}],"cap":"The lower pons, front at the top. The MLF runs just under the floor of the fourth ventricle."},{"syndrome":"oneandahalf","clear":true,"labels":[{"p":"n6-R","t":"Sixth nerve nucleus","s":"neither eye looks right"},{"p":"mlf-R","t":"MLF","s":"the right eye does not turn in"}],"cap":"A few millimeters more, and the sixth nerve nucleus is in it: one-and-a-half."},{"syndrome":"oneandahalf","keep":true,"labels":[{"p":"n7-R","t":"Facial nerve","s":"the right face is weak"}],"cap":"The facial nerve starts next to it. Seven plus one and a half: eight-and-a-half."}]}'></div></div>
<div class="sep"><figure class="fig"><div data-anim="eyes" data-opts='{"lesion":"oah-r","gaze":"sides","width":560,"who":"his","look":{"tone":0.5,"iris":"brown","hair":"brown"}}'></div><figcaption><b>One-and-a-half.</b> Right abducens nucleus and right MLF: only the left eye still moves, outward. With a weak right face it is called eight-and-a-half[@Lim2023].</figcaption></figure>
<figure class="fig frag"><div data-anim="eyes" data-opts='{"lesion":{"name":"Both eyes turned out","short":"Turned out","desc":"Both eyes stand turned out, and neither turns in past the midline.","R":{"left":{"gain":0.12,"vel":0.3,"pulse":0.08},"right":{"gain":1,"vel":1,"nyst":1},"rest":-12},"L":{"left":{"gain":1,"vel":1,"nyst":1},"right":{"gain":0.12,"vel":0.3,"pulse":0.08},"rest":12}},"gaze":"sides","width":560,"who":"his","look":{"tone":0.5,"iris":"brown","hair":"brown"}}'></div><figcaption><b>Wall-eyed bilateral INO.</b> Both MLFs: neither eye turns in, and both stand turned out[@Wu2015].</figcaption></figure></div></div>`,
    notes: "Seven of 65 people in one INO series had a one-and-a-half syndrome (Bolaños 2004). Eight-and-a-half = seventh nerve plus one and a half; it has been the first sign of MS."
  },
  {
    id: "mimics", spoil: 2, backup: true, kicker: "Backup · mimics", title: "Two things that copy her eyes, and how to tell",
    html: `<div class="cols3"><figure class="fig"><div data-anim="eyes" data-opts='{"lesion":"ino-r","gaze":"near","width":570}'></div><figcaption><b>INO, near target:</b> both eyes turn in.</figcaption></figure>
<figure class="fig"><div data-anim="eyes" data-opts='{"lesion":"cn3-r-part","gaze":"near","width":570}'></div><figcaption><b>Third nerve:</b> the right eye stays behind.</figcaption></figure>
<div><h4>Ask for near, then wait</h4><p class="small">A near target separates the nerve from the cable. A minute of looking up brings out a lid that tires.</p></div></div>
<table class="bt tight" style="margin-top:14px"><colgroup><col style="width:16%"><col style="width:23%"><col style="width:33%"><col></colgroup><thead><tr><th></th><th>Right INO</th><th>Myasthenia</th><th>Partial right third nerve palsy</th></tr></thead><tbody>
<tr><td>Turning in</td><td>slow every time</td><td>changes from minute to minute</td><td>short every time</td></tr>
<tr><td>Near target</td><td>usually turns in[@Gamlin1989]</td><td>changes</td><td>does not turn in</td></tr>
<tr><td>Lid and pupil</td><td>normal</td><td>lid drops, pupil normal</td><td>lid drops, pupil may be large</td></tr>
<tr><td>Next test</td><td>fast looks, striped drum</td><td>ice on the lid: better in 16 of 20 with myasthenia, in 0 of 20 without[@Golnik1999]</td><td>images of the vessels today</td></tr>
<tr class="hl"><td>Maya</td><td>all of these</td><td>no drop after 60 seconds, ice changes nothing, antibodies negative</td><td>near and vertical looks normal, pupils equal</td></tr></tbody></table>
`,
    notes: "Myasthenia as a pseudo-INO is known from case reports (Munasinghe 2023). Acetylcholine receptor antibodies are positive in 71% of ocular myasthenia (Peeler 2015), so a negative test does not exclude it."
  },
  {
    id: "sooner", spoil: 2, backup: true, kicker: "Backup · the 2024 criteria at work", title: "The 2024 criteria find MS sooner, and in more people",
    html: `<div class="cols2 even charts2"><div><h4 class="lab">At the first workup</h4><div class="chart" data-chart="mcd24"></div><p class="cap">Percent with 95% CI, 274 people. The judge is the 2017 criteria after a mean of 15 months[@Brownlee2026], so a “false” positive may be early MS.</p></div>
<div class="sep"><h4 class="lab">When the optic nerve counts</h4><div class="chart" data-chart="optic"></div><p class="cap">Difference between the two eyes on OCT, in micrometers: what the criteria ask for[@Saidha2025], and Maya’s.</p></div></div>
<div class="cols3 frag" style="margin-top:24px"><div class="stat"><b>40 days</b><span>to the diagnosis (median), 84 with the 2017 criteria[@Brownlee2026]</span></div><div class="stat sep"><b>220 of 274</b><span>met the new criteria at once, 172 the old ones[@Brownlee2026]</span></div><div class="stat sep"><b>55%</b><span>of the extra diagnoses in another cohort came from the optic nerve[@Konen2026]</span></div></div>`,
    notes: "The price of speed is specificity. In one pooled analysis 15% of MS diagnoses were wrong (95% CI 9% to 26%; Zürrer 2024), under older criteria. The new ones ask for more evidence at age 50 or older and with vascular risk factors."
  },
  {
    id: "ris", spoil: 2, backup: true, kicker: "Backup · lesions without symptoms", title: "The same spots in someone who feels well",
    html: `<div class="cols2 wide-l"><div><h4 class="lab">First attack on treatment, against placebo</h4><div class="chart" data-chart="ris"></div><p class="cap">Hazard ratio with 95% CI. Dimethyl fumarate[@Okuda2023], teriflunomide[@LebrunFrenay2023]. Two small trials: 87 and 89 people.</p></div>
<div class="sep"><div class="stat"><b>51%</b><span>had a first attack within 10 years of the scan (277 people)[@LebrunFrenay2020]</span></div>
<ul class="plain" style="margin-top:20px"><li><b>The name:</b> radiologically isolated syndrome. A scan made for another reason shows typical lesions.</li>
<li class="frag">The 2024 criteria call some of these people MS already: 35% of the extra diagnoses in one cohort[@Konen2026].</li>
<li class="frag"><b>Maya is not one of them.</b> She has an attack now, and probably had one 14 months ago.</li></ul></div></div>`,
    notes: "Migraine is the usual trap in the other direction: small white-matter spots that are not demyelination. Ask for typical places, a cord lesion, or central veins."
  },
  {
    id: "nmomog", spoil: 2, backup: true, kicker: "Backup · two relatives", title: "When it is not MS: signs of NMOSD and MOGAD",
    html: `<table class="bt"><colgroup><col style="width:17%"><col style="width:25%"><col style="width:29%"><col></colgroup><thead><tr><th></th><th>MS</th><th>NMOSD[@Wingerchuk2015]</th><th>MOGAD[@Banwell2023]</th></tr></thead><tbody>
<tr><td>Optic nerve</td><td>one eye, short lesion</td><td>long lesion or the chiasm</td><td>both eyes at once, swollen discs, long lesion</td></tr>
<tr><td>Cord</td><td>short, at the edge</td><td>3 or more segments</td><td>center or gray matter (H), conus</td></tr>
<tr><td>Brainstem</td><td>the MLF, as in Maya</td><td>days of hiccups or vomiting (area postrema)</td><td>blurred lesion of the pons or cerebellar peduncle</td></tr>
<tr><td>Virus antibodies in CSF</td><td>positive in 63% of tests[@Jarius2017]</td><td colspan="2">absent in 52 of 53 people with either disease[@Jarius2017]</td></tr>
<tr><td>Blood test</td><td>none</td><td>AQP4-IgG, cell-based</td><td>MOG-IgG, a clear titer</td></tr>
<tr class="hl"><td>Maya</td><td>short cord lesions at the edge, two virus antibodies raised</td><td>AQP4-IgG negative</td><td>MOG-IgG negative</td></tr></tbody></table>
<p class="cap">Virus antibodies: the MRZ reaction, antibodies made in the CSF against at least two of measles, rubella and zoster. Hers: measles 2.4, zoster 1.9 (limit 1.5).</p>`,
    notes: "Why it matters: several MS drugs can make NMOSD worse, so the antibody result comes before the drug. NMOSD is most frequent in Black people (Lee 2025), which is why AQP4-IgG belongs in her workup and MOG-IgG is optional."
  },
  {
    id: "early", spoil: 2, backup: true, kicker: "Backup · which drug first", title: "Strong drug first? The cohorts agree, the trials have not reported",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="early"></div><p class="cap">Difference in disability (EDSS, 0 to 10) between an early strong start and a later one. 95% CI: −1.38 to −0.32 (592 people)[@Harding2019], −1.51 to −0.45 (466 people)[@He2020], −0.83 to −0.43 (908 pairs)[@Iaffaldano2025].</p></div>
<div class="sep"><ul class="plain"><li>Half a point to one point less disability after 5 to 10 years, in three cohorts.</li>
<li class="frag"><b>The catch:</b> doctors and patients chose the drug. In DELIVER-MS, people who let chance decide had milder disease than those who chose[@Tallantyre2026].</li>
<li class="frag"><b>For Maya:</b> brainstem and cord lesions, and two that enhance, are reasons to start strong. Her plans for children decide which drug.</li></ul>
<div class="strip frag">TREAT-MS and DELIVER-MS ask the question at random. No primary result had been published by December 2026[@Mowry2025 @Ontaneda2020].</div></div></div>`,
    notes: "Matched or adjusted cohorts, not trials: ‘associated with’, not ‘caused by’. He 2020 compares a start within 2 years of onset with a start at 4 to 6 years."
  },
  {
    id: "drugs", spoil: 2, backup: true, kicker: "Backup · new drugs", title: "Against the same tablet, not every new drug cuts relapses",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="arr"></div><p class="cap">Relapse rate against teriflunomide: rate ratio with 95% CI, eight trials[@Steinman2022 @Wiendl2026 @Oh2025 @Montalban2024].</p></div>
<div class="sep"><ul class="plain"><li><b>B-cell antibodies</b> do most. Ofatumumab, against the same tablet: 0.11 and 0.22 relapses a year, then 0.10 and 0.25[@Hauser2020].</li>
<li class="frag"><b>BTK inhibitors</b> are tablets that quiet B cells and microglia. Of the three with published trials, one cut relapses.</li>
<li class="frag">Tolebrutinib failed here and slowed later disease without relapses: 22.6% got worse, 30.7% on placebo[@Fox2025].</li>
<li class="frag">None was approved for MS in the United States in December 2026[@FDALabels2026]. Fenebrutinib is under review[@Roche2026b].</li></ul></div></div>`,
    notes: "Teriflunomide is a daily tablet of moderate strength, which makes the eight trials comparable, though not the same: years, entry criteria and relapse rates differ. Fenebrutinib, the fourth BTK inhibitor, had 51% and 59% fewer relapses than teriflunomide in two trials, known so far only from a congress and a company release (Roche, September 2026)."
  },
  {
    id: "before", spoil: 2, backup: true, kicker: "Backup · before the first dose", title: "What she needs before the first dose, and before a child",
    html: `<table class="bt tight"><colgroup><col style="width:23%"><col style="width:26%"><col style="width:22%"><col></colgroup><thead><tr><th>Drug</th><th>Check first</th><th>Maya</th><th>A child in two or three years</th></tr></thead><tbody>
<tr><td>Ocrelizumab, ofatumumab, ublituximab</td><td>hepatitis B, immunoglobulins, liver tests; vaccines first</td><td>immune by vaccination; IgG 1,020 mg/dL</td><td>can be timed: US labels ask for six months of contraception after the last dose[@FDALabels2026]; British advice for ocrelizumab is three[@Dobson2023]</td></tr>
<tr><td>Natalizumab</td><td>JC virus antibody, again every six months; a recent MRI</td><td>index 0.18, negative</td><td>harder: the disease can return within months after stopping</td></tr>
<tr><td>Cladribine</td><td>lymphocytes, HIV, hepatitis, tuberculosis, pregnancy test</td><td>infection tests negative</td><td>six months of contraception after each course[@FDALabels2026]</td></tr>
<tr><td>Dimethyl fumarate</td><td>lymphocytes, liver tests</td><td>liver tests normal</td><td>most clinics stop it when the test is positive</td></tr></tbody></table>
<div class="cols3 frag" style="margin-top:24px"><div class="stat"><b>2.1%</b><span>malformations after ocrelizumab in the womb, 1.9% without it (live births)[@Vukusic2025]</span></div><div class="stat sep"><b>14.6%</b><span>had IgG below 600 mg/dL after up to 5.9 years of ocrelizumab (238 people)[@Khatri2025]</span></div><div class="stat sep"><b>&lt; 0.07</b><span>per 1,000: risk of PML on natalizumab with a negative JC virus test[@Ho2017]</span></div></div>`,
    notes: "PML: progressive multifocal leukoencephalopathy, a severe brain infection by the JC virus. Check the current label on the day you prescribe."
  },
  {
    id: "outlook", spoil: 2, backup: true, kicker: "Backup · prognosis", title: "What to tell her about the years ahead",
    html: `<div class="cols2 even charts2"><div><h4 class="lab">Her eyes</h4><div class="chart" data-chart="inoend"></div><p class="cap">When the INO was gone, all causes[@Bolanos2004]. In 33 it was still there after a year. Hers went from 80% to 95% of the range in 16 days.</p></div>
<div class="sep"><h4 class="lab">The disease, by the first brain scan</h4><div class="chart" data-chart="cis20"></div><p class="cap">Twenty years after a first attack: 107 people who fell ill in the 1980s[@Fisniku2008].</p></div></div>
<ul class="plain" style="margin-top:20px"><li class="frag">Of the 67 with MS after 20 years, 39 still had the relapsing form and 28 had secondary progression[@Fisniku2008].</li>
<li class="frag">Cord lesions at the start were associated with secondary progression at 15 years (odds ratio 4.71)[@Brownlee2019]. She has two.</li>
<li class="frag">Those people had no drug that prevents attacks when they began. She has a choice of several.</li></ul>`,
    notes: "Words that were used with her: nobody can tell you how you will be in twenty years; many people who start treatment early keep walking and working. The whole conversation is in the note of HD 3."
  },
  {
    id: "five", spoil: 2, backup: true, kicker: "Backup · for self-study", title: "Five more questions, five new patients",
    html: `<div data-anim="ino-more"></div>`,
    notes: "The ten questions of the team quiz stay as they are on Kahoot. These five carry the same lessons to new people."
  }
],

quiz: [
  {
    q: "On left gaze her right eye adducts slowly and the left eye has abducting nystagmus. Where is the lesion?",
    a: ["Right MLF", "Left MLF", "Left abducens nerve", "Right PPRF"], c: 0, why: "An INO is named for the eye that is slow to turn in, and the lesion is on that side."
  },
  {
    q: "Which bedside finding rules out a left sixth nerve palsy?",
    a: ["Diplopia worse on left gaze", "Esotropia worse at distance", "Full abduction of the left eye", "Normal fundi"], c: 2,
    why: "A sixth nerve palsy is a failure of abduction. Her left eye abducts fully."
  },
  {
    q: "Right INO plus right hyperreflexia, reduced right toe vibration and Lhermitte sign. Best explanation?",
    a: ["One right pontine lesion explains it all", "A second lesion in the right cervical cord", "Left sixth nerve palsy plus neuropathy", "Myasthenia gravis"],
    c: 1, why: "The long tracts cross in the medulla, so a right pontine lesion would give left-sided signs."
  },
  {
    q: "In Keane’s series of 410 inpatients with INO, the most common cause was:", a: ["Multiple sclerosis", "Trauma", "Brainstem tumor", "Brainstem infarction"], c: 3,
    why: "Infarction 38%, multiple sclerosis 34%."
  },
  {
    q: "The 2024 McDonald criteria add a fifth region for dissemination in space. Which one?",
    a: ["Corpus callosum", "Optic nerve", "Deep gray matter", "Cerebellar peduncles"], c: 1, why: "Shown by MRI, OCT or visual evoked potentials."
  },
  {
    q: "Under the 2024 McDonald criteria, which of these can stand in for dissemination in time?",
    a: ["One paramagnetic rim lesion", "High serum neurofilament light", "High CSF IgG index", "Central vein sign (Select-6)"], c: 3,
    why: "So can CSF-only oligoclonal bands and a κ free light chain index of 6.1 or more. A rim adds specificity only."
  },
  {
    q: "A dark paramagnetic rim around a lesion on SWI phase marks:",
    a: ["Chronic active (smoldering) inflammation", "Acute blood–brain barrier leak", "A remyelinated shadow plaque", "An old microbleed"], c: 0,
    why: "Iron-laden microglia and macrophages at the lesion edge."
  },
  {
    q: "Which spinal cord lesion pattern fits MS best?",
    a: ["Three or more segments, central", "Whole cross-section with a swollen cord", "Short, peripheral, under half the cord area", "Gray matter H-sign on axial T2"],
    c: 2, why: "Long central lesions suggest NMOSD; the H-sign suggests MOGAD."
  },
  {
    q: "Of her CSF tests, which cost the most and added the least to the MS question?",
    a: ["Oligoclonal bands", "Kappa free light chain index", "Cell count, protein and glucose", "Meningitis/encephalitis PCR panel"], c: 3,
    why: "About $417, with no fever, meningism or encephalopathy."
  },
  {
    q: "What was the single largest cost of her care?",
    a: ["MRI brain with and without contrast", "The admission (MS-DRG 060)", "Cervical and thoracic spine MRI", "Lumbar puncture and CSF studies"], c: 1,
    why: "About $6,700 in Medicare payment: more than every test combined."
  },
  {
    q: "New patient, 34. She sees double in the evening and never in the morning. Her right eye stops short turning in, and her right lid drops after a minute of looking up. Next bedside test?",
    a: ["Fundus photographs", "Lying flat, to look for a skew deviation", "Ice on the closed lid for two minutes", "Vibration at the toes"], c: 2,
    why: "A lid that tires points to myasthenia, which can copy these eyes. Ice helped 16 of 20 people with myasthenia and none of 20 without it[@Golnik1999]."
  },
  {
    q: "New patient, 58. Looking right, neither eye passes the midline. Looking left, only the left eye moves, and it beats. Where is the lesion?",
    a: ["Both MLFs, in the midbrain", "Right abducens nucleus and right MLF", "Right third nerve", "Left MLF alone"], c: 1,
    why: "One-and-a-half syndrome: no gaze to the side of the lesion, and an INO of the same eye on looking the other way."
  },
  {
    q: "New patient, 74. The double vision was at its worst in the first minute. His eyes move like Maya’s, and the first diffusion scan is normal. What now?",
    a: ["It is no stroke: look for antibodies", "Three days of steroids", "Home with a patch", "It stays a stroke: treat it and repeat the scan"], c: 3,
    why: "In one series 31% of strokes in the vertebrobasilar territory had a normal first diffusion scan within 24 hours[@Oppenheim2000]."
  },
  {
    q: "New patient, 31, first attack. Typical lesions in four of the five regions, no better explanation. What is missing for the diagnosis under the 2024 criteria?",
    a: ["Nothing", "Oligoclonal bands", "A second attack", "A new lesion on a later scan"], c: 0,
    why: "Typical lesions in four or more regions are enough[@Montalban2025]. A lumbar puncture then answers other questions."
  },
  {
    q: "New patient, 41, known MS, a new attack since Monday. The infusion center has no chair until Friday. What do you offer?",
    a: ["Waiting until Friday", "Prednisone 60 mg by mouth for ten days", "Methylprednisolone 1,000 mg by mouth for three days", "Admission for the infusion"], c: 2,
    why: "By mouth it was non-inferior to the infusion: 81% and 80% had improved at day 28[@LePage2015]."
  }
],

glossary: [
  ["Abduction", "The eye turns out, toward the ear. Muscle: lateral rectus. Nerve: sixth (abducens)."],
  ["Adduction", "The eye turns in, toward the nose. Muscle: medial rectus. Nerve: third (oculomotor)."],
  ["Duction and version", "Duction: one eye tested alone, the other covered. Version: both eyes together."],
  ["Saccade", "A fast jump of the eyes from one target to another."],
  ["Pursuit", "A slow, smooth movement of the eyes following a moving target."],
  ["Nystagmus", "A repeated drift of the eye followed by a quick corrective beat."],
  ["Convergence", "Both eyes turn in together to look at a near target."],
  ["Skew deviation", "A small vertical misalignment of the eyes from a brainstem or cerebellar lesion."],
  ["Ice test", "Ice on a drooping lid for two minutes. In myasthenia the lid rises."],
  ["PPRF", "Paramedian pontine reticular formation: the starter for fast looks to its own side, next to the sixth-nerve nucleus.", "p-circuit"],
  ["MLF", "Medial longitudinal fasciculus: the fiber bundle that links the sixth-nerve nucleus on one side to the third-nerve nucleus on the other.", "p-circuit"],
  ["INO", "Internuclear ophthalmoplegia: slow or incomplete adduction of one eye on side gaze from an MLF lesion on that side, usually with nystagmus of the other eye.", "p-ino"],
  ["One-and-a-half syndrome", "No gaze to the side of the lesion, and an INO on looking the other way: one movement of one eye is left.", "p-ino"],
  ["WEBINO", "Wall-eyed bilateral INO: both eyes stand turned out, and neither turns in.", "p-ino"],
  ["Versional dysconjugacy index", "On an eye recording, the speed of the eye turning out divided by the speed of the eye turning in. Healthy people: about 0.9. Above 1.23 counts as an INO.", "p-ino"],
  ["Lhermitte sign", "An electric feeling down the back on bending the neck; points to the cervical cord."],
  ["Hoffmann sign", "Flicking the middle fingernail makes the thumb flex: an upper motor neuron sign when one-sided."],
  ["NIHSS", "The stroke scale, 0 to 42 points. A partial gaze palsy scores 1, double vision scores nothing."],
  ["FLAIR", "An MRI sequence where water-rich lesions are bright and CSF is dark."],
  ["DWI / ADC", "Diffusion imaging. A fresh infarct is bright on DWI and dark on the ADC map."],
  ["Gadolinium", "MRI contrast. It leaks into lesions where the blood–brain barrier is open (active inflammation)."],
  ["SWI", "Susceptibility-weighted imaging: veins and iron look dark."],
  ["OCT", "Optical coherence tomography: light measures the thickness of the nerve layers of the retina, in micrometers."],
  ["Central vein sign", "A small vein running through the center of a white-matter lesion on susceptibility imaging; typical of MS.", "p-dx"],
  ["Select-6", "The central vein rule of the 2024 criteria: at least six lesions with a central vein; with fewer than ten lesions in all, more with a vein than without.", "p-dx"],
  ["Paramagnetic rim", "A dark ring of iron-laden cells at the edge of a lesion; marks chronic active inflammation.", "p-seq"],
  ["Dissemination in space", "Lesions in at least two of five typical regions: periventricular, cortical or juxtacortical, infratentorial, spinal cord, optic nerve.", "p-q2"],
  ["Dissemination in time", "Evidence that lesions formed at different times, such as enhancing and non-enhancing lesions on one scan.", "p-dx"],
  ["Oligoclonal bands", "Antibody bands found in CSF but not in blood: a sign of antibody production inside the nervous system."],
  ["κ free light chain index", "A CSF measure of antibody production; 6.1 or more counts as positive in the 2024 criteria.", "p-clinic"],
  ["AQP4-IgG / MOG-IgG", "Blood antibodies that mark two other demyelinating diseases, NMOSD and MOGAD.", "p-ddx"],
  ["Neurofilament light", "A protein that damaged nerve fibers release. Measured in blood and CSF.", "p-clinic"],
  ["CIS and RIS", "Clinically isolated syndrome: a first attack that does not yet meet the criteria. Radiologically isolated syndrome: typical lesions in someone without symptoms.", "p-dx"],
  ["EDSS", "Expanded Disability Status Scale: a 0 to 10 disability score used in MS studies.", "p-dx"],
  ["Annualized relapse rate", "Relapses per person and year. A rate of 0.1 is one attack in ten years.", "p-dx"],
  ["Non-inferior", "Not worse by more than a margin that was fixed before the trial."],
  ["Anti-CD20 antibody", "An antibody that removes B cells: ocrelizumab, ofatumumab, ublituximab.", "p-treat"],
  ["BTK inhibitor", "A tablet that quiets B cells and microglia by blocking Bruton’s tyrosine kinase.", "p-treat"],
  ["JC virus and PML", "A common virus. In people on some immune drugs, mainly natalizumab, it can cause a severe brain infection: progressive multifocal leukoencephalopathy.", "p-treat"],
  ["MS-DRG", "The diagnosis group Medicare uses to pay a hospital for an admission. MS stands for Medicare severity here."]
],

faq: [
  [
    "She has a one-sided INO. Does that speak for MS?",
    "Not by itself. In 410 inpatients 87% of the INOs from infarction were one-sided, and 27% of those from MS[@Keane2005]. Her age, the two days it took to build and the second lesion on exam speak for MS. The eye sign alone leans the other way."
  ],
  [
    "Convergence works. How much can I lean on that?",
    "It says that the muscle, its nerve and its nucleus work. With the MLF blocked in an animal experiment, the eye still turned in for near[@Gamlin1989]. That lost convergence proves a midbrain lesion is a rule of thumb."
  ],
  [
    "Could this be a stroke with a normal diffusion scan?",
    "A normal diffusion scan does not exclude one: 31% of strokes in the vertebrobasilar territory had a false-negative first scan within 24 hours in one series[@Oppenheim2000]. Hers was done on the fifth day. The lesion was visible on FLAIR and took up contrast, and twelve others were there."
  ],
  [
    "What if the MRI shows nothing in the MLF?",
    "Then trust the exam and look again. With an INO at the bedside, a neuroradiologist saw the lesion in 25 of 33 people with demyelination and in 7 of 11 with a stroke[@Tien2024]. If nothing fits, go back to the lids and the ice: myasthenia can copy the sign[@Munasinghe2023]."
  ],
  [
    "The MRI meets the criteria. Why do a lumbar puncture at all?",
    "For the diagnosis she did not need it: typical lesions in four of five regions are enough[@Montalban2025]. In one cohort 51% were diagnosed on MRI alone, and 49% also needed the CSF[@Konen2026]. It earns its place when something does not fit, or at age 50 and over, where the criteria ask for more evidence[@Solomon2026]."
  ],
  [
    "How often is MS diagnosed in someone who does not have it?",
    "About 15% in a pooled analysis of six studies (95% CI 9% to 26%)[@Zrrer2024]. In two American centers it was 17% and 19% of the people referred with the diagnosis, and migraine was the most common answer instead[@Kaisey2019]. What protects her: a typical attack, signs that match the lesions, two cord lesions, central veins."
  ],
  [
    "How do you report a paramagnetic rim lesion?",
    "A thin dark rim on phase and SWI at the lesion edge, around most of the circumference and on more than one slice, by consensus definitions[@Bagnato2024]. Rims mark chronic active inflammation."
  ],
  [
    "Do AQP4-IgG and MOG-IgG belong in every first attack?",
    "AQP4-IgG belongs in hers: a positive result changes the drug, NMOSD incidence is highest in Black people[@Lee2025], and cell-based assays are highly specific[@Waters2012]. MOG-IgG does not belong in everyone’s[@Banwell2023]. Send it for ADEM, both optic nerves at once, a long cord lesion, the conus, or an MRI that does not look like MS."
  ],
  [
    "Neurofilament Z +2.3, JC virus index 0.18. What do they change?",
    "A neurofilament Z score above 1.5 was associated with more disease activity later (odds ratio 3.15, 95% CI 2.35 to 4.23)[@Benkert2022]. It does not make the diagnosis. The negative JC virus test keeps natalizumab open to her: the risk of PML was below 0.07 per 1,000 people with a negative test[@Ho2017]."
  ],
  [
    "Strong drug first, or step up?",
    "The cohorts favor the strong start: 0.63 EDSS points less disability at 10 years in 908 matched pairs (95% CI 0.43 to 0.83)[@Iaffaldano2025]. They cannot remove the reasons why somebody got the strong drug. TREAT-MS and DELIVER-MS randomize; no primary result had been published by December 2026[@Mowry2025 @Ontaneda2020]. Tell her exactly that."
  ],
  [
    "She wants children in two or three years. Which drug leaves that open?",
    "An anti-CD20 antibody can be timed around it. The US label of ocrelizumab asks for contraception until six months after the last infusion[@FDALabels2026]; British advice is about three[@Dobson2023]. Malformations were as frequent after exposure as without it (2.1% and 1.9% of live births)[@Vukusic2025]. With natalizumab the disease can return when it stops."
  ],
  [
    "Can she keep taking the pill?",
    "For now, yes. The pill was a reason to think about venous thrombosis (odds 5.6-fold in a meta-analysis[@Dentali2006]), which the exam and the scan made unlikely. The US eligibility criteria weigh migraine with aura, smoking from age 35 and long immobility against it[@Nguyen2024]; she has none of the three. Decide again when a drug is chosen."
  ],
  [
    "Should she take vitamin D? Does smoking matter?",
    "Replace it, because her level is low (17 ng/mL). As a treatment the trials disagree: 100,000 IU every two weeks lowered disease activity (hazard ratio 0.66, 95% CI 0.50 to 0.87)[@Thouvenot2025], and up to 10,000 IU a day did not[@Butzkueven2024]. Smoking was not associated with MS risk in Black people (relative risk 1.08, 95% CI 0.63 to 1.85)[@Schoeps2024] and only weakly with disability[@Heydarpour2018]. Heart and lungs are reason enough to stop."
  ],
  [
    "Will the double vision go, and when can she stop her drug?",
    "In 65 INOs of mixed causes, 49% resolved within 9 months and the rest persisted beyond a year[@Bolanos2004]. Until she sees one picture: a patch, and no driving. Stopping the drug was tested in people over 55 without recent activity: 12.2% had a relapse or a new lesion within two years, 4.7% of those who went on[@Corboy2023]. That says nothing about age 29."
  ],
  [
    "How are the costs calculated?",
    "National Medicare payment amounts for 2026 (clinical lab fee schedule, physician fee schedule, inpatient DRG) and 2024 national average submitted charges, from CMS files[@CMS2026]. They are not what a patient pays and leave out consult fees."
  ]
]
});
