/* Orders of the case "Legs like rubber": results, reports, consult replies, treatments, nursing orders, order sets, cost.
   Values: dossiers/gbs.facts.md; values added here are listed in work/gbs/TODO.md. Sources of this file: work/gbs/src/o0 to o9,
   joined by work/gbs/build_orders.sh. Edit those, not this file.
   Nothing that can be read before the last phase names the diagnosis: the standard texts of the catalog that do so get a neutral
   wording until then (see the end of the file). Harmful orders tell what would have happened; the chart itself follows the real course. */
(function(){
"use strict";
const W = typeof window !== "undefined" ? window : globalThis, PACK = (W.PACKS || {}).gbs || {}, STUDY = PACK.studies || {}, IMG = PACK.images || {};
const X = {}, EXTRA = [];

/* ---------- helpers: one entry each. Everything after "here" is merged into the entry */
const make = (id, value, result, here, os) => {
  const o = Object.assign({}, ...os), it = { value }, ip = { here };
  if (result) it.result = Object.assign({}, result);
  ["rows", "text", "given", "trace", "figure", "images", "viewer"].forEach(k => { if (o[k] !== undefined){ it.result = it.result || {}; it.result[k] = o[k]; } delete o[k]; });
  ["read", "means"].forEach(k => { if (o[k]) ip[k] = o[k]; delete o[k]; }); if (o.now){ ip.pre = { here: o.now }; delete o.now; }       /* now: what the comment says until the last phase, when "here" already knows the course */
  it.interp = ip; X[id] = Object.assign(it, o); return X[id];
};
const rows = (id, value, r, here, ...o) => make(id, value, { rows: r }, here, o);                               /* a table of values */
const text = (id, value, t, here, ...o) => make(id, value, { text: t }, here, o);                               /* a written report */
const norm = (id, value, here, ...o) => make(id, value, null, here, o);                                         /* the normal result of the catalog stands */
const none = (id, value, t, here, ...o) => make(id, value, { given: false, text: t }, here, o);                 /* not done or not given, and why. Costs nothing */
const tx = (id, value, action, effect, here, ...o) => make(id, value, { action, effect }, here, o);             /* given or done, and what happened */
const cons = (id, value, by, t, here, ...o) => make(id, value, { by, text: t }, here, o);                       /* a colleague answers */
const extra = (id, cat, kind, name, tat, price, syn, o) => EXTRA.push(Object.assign({ id, cat, kind, name, tat, syn }, price, o));

const at = (rphase, when) => ({ rphase, when }), ev = (...f) => ({ ev: f });
const stop = t => ({ alert: { level: "stop", text: t } }), caution = t => ({ alert: { level: "caution", text: t } });
const BACK = " The chart goes on as if this had not been done.";

/* ---------- when a result comes back. Blood was drawn at 16:10 on Day 0, before any treatment */
const ED = { when: "Day 0 · 11:31" }, NOW = { when: "Day 0 · 13:55" };
const PM = at(2, "Day 0 · 16:55"), EVE = at(3, "Day 0 · 20:00"), SAT = at(3, "Day 1 · 09:00"), SUN = at(3, "Day 2 · 10:00"), MON = at(3, "Day 3 · 11:00"),
  TUE = at(3, "Day 4 · 12:00"), WED = at(3, "Day 5 · 12:00"), THU = at(3, "Day 6 · 12:00"), W2 = at(4, "Day 10 · 12:00");

/* pictures are wired in as soon as the imaging file brings them (study keys spine1 and spine2, see docs/IMAGING.md) */
const pics = (study, keys) => { const k = (keys || []).filter(x => IMG[x]); return Object.assign({}, STUDY[study] ? { viewer: study } : {}, k.length ? { images: k } : {}); };
const look = study => STUDY[study] ? { look: true } : {};

/* =====================================================================================================================
   1. Back when neurology is called (blood 10:48, results 11:31)
   ===================================================================================================================== */
const BMP = [["Sodium", "138 mmol/L", "135–145"], ["Potassium", "4.1 mmol/L", "3.5–5.1"], ["Chloride", "104 mmol/L", "98–107"], ["CO₂", "23 mmol/L", "22–29"], ["BUN", "16 mg/dL", "7–20"], ["Creatinine", "0.86 mg/dL", "0.70–1.30"],
  ["eGFR (CKD-EPI 2021)", "> 60 mL/min/1.73 m²", "> 60"], ["Glucose", "112 mg/dL", "70–139 (not fasting)"], ["Calcium", "9.3 mg/dL", "8.6–10.3"], ["Anion gap", "11 mmol/L", "8–16"]];
const LFT = [["Total protein", "7.2 g/dL", "6.0–8.3"], ["Albumin", "4.3 g/dL", "3.5–5.0"], ["AST", "26 U/L", "10–40"], ["ALT", "29 U/L", "7–45"], ["Alkaline phosphatase", "68 U/L", "35–115"], ["Total bilirubin", "0.7 mg/dL", "0.2–1.2"]];

rows("poc-glucose", "reasonable", [["Glucose, fingertip", "108 mg/dL", "70–139 (random)"]],
  "Two minutes, three dollars, and low sugar is off the list.", { when: "Day 0 · 10:20" });
rows("cbc", "reasonable", [["WBC", "9.4 ×10³/µL", "4.0–11.0"], ["Hemoglobin", "14.6 g/dL", "13.5–17.5"], ["Hematocrit", "43.2%", "41–53"], ["MCV", "90 fL", "80–100"], ["Platelets", "312 ×10³/µL", "150–400"],
  ["Neutrophils", "66%", "40–75"], ["Lymphocytes", "24%", "20–45"], ["Monocytes", "7%", "2–10"], ["Eosinophils", "3%", "0–6"]],
  "No anemia behind a pulse of 118. Platelets of 312 allow a lumbar puncture. A blood count says nothing about nerves.", ED);
rows("bmp", "core", BMP,
  "Potassium is 4.1 <b>while he is weak</b>. In low-potassium paralysis the value is low during the attack[@Statland2018], so that is out. Creatinine 0.86 after two days of naproxen is worth writing down as his baseline.", ED, ev("t_k_normal"));
rows("ck", "reasonable", [["Creatine kinase", "240 U/L", "40–300"]],
  "Normal, and quoted on the page as if it measured strength. It says that muscle fibers are not breaking down. It cannot say whether a signal reaches them.", ED, ev("t_ck_normal"));
rows("tsh", "reasonable", [["TSH", "1.42 mIU/L", "0.45–4.50"]],
  "Better than it looks. Sudden weak legs, a fast pulse and sweat in a man with East Asian ancestry should raise the question of thyrotoxic periodic paralysis[@Kung2006]. A TSH of 1.42 and a potassium of 4.1 answer it.", ED, ev("t_tsh_normal"));
rows("trop", "reasonable", [["hs-Troponin T", "7 ng/L", "< 22 (99th percentile)"]],
  "Pain between the shoulder blades and a pulse of 118 made it a fair question. The heart muscle is fine.", ED);
rows("ddimer", "reasonable", [["D-dimer", "0.31 µg/mL FEU", "< 0.50"]],
  "With a Wells score of 1.5 this makes a lung clot unlikely today, and a CT for it unnecessary. The risk starts now, because his legs will lie still.", ED);
rows("ecg", "core", [["Rhythm", "Sinus tachycardia, 118 bpm", "60–100", "H"], ["PR interval", "148 ms", "120–200"], ["QRS duration", "88 ms", "< 120"], ["QTc (Bazett)", "449 ms", "< 450"], ["Axis", "Normal"], ["ST segments and T waves", "No change, no U waves"],
  ["Beat-to-beat interval", "The same on the whole strip, breathing in or out", "Varies with breathing", "A"]],
  "Sinus rhythm, so there is nothing to slow down. The odd part is how even it is: the pulse does not follow his breathing by a single beat. No U waves, which agrees with the potassium.",
  { when: "Day 0 · 10:52", trace: { type: "ecg", opts: { rate: 118, pr: 148, qrs: 88, qtc: 449 } } }, ev("t_ecg_sinus_tachy"));
rows("bladder-scan", "core", [["Voided, 12:30", "310 mL, slow start"], ["Left in the bladder, 12:35", "40 mL", "< 100 mL"]],
  "Empty at 12:35, which makes pressure on the cauda equina unlikely: in 260 people with that suspicion, a residual of 200 mL or more was found in 94% of those with real compression[@Katzouraki2020]. The number is good for 12:35. Order it again every four hours.",
  { when: "Day 0 · 12:35" }, ev("t_pvr_low"));

/* =====================================================================================================================
   2. More blood: chemistry
   ===================================================================================================================== */
rows("cmp", "low", BMP.concat(LFT),
  "The first ten lines are the panel that the emergency department already has. If you want the liver values, order those alone.", PM, ev("t_k_normal"));
rows("lft", "reasonable", LFT.concat([["Direct bilirubin", "0.1 mg/dL", "0.0–0.3"]]),
  "Normal. That is a small good sign: raised liver enzymes were one of six findings that predicted a ventilator in 722 adults with this kind of weakness (odds ratio 2.09)[@Sharshar2003]. It is also the baseline before any immune treatment.", PM);
rows("mg", "core", [["Magnesium", "2.0 mg/dL", "1.6–2.6"]],
  "Normal. Very high magnesium (kidney failure, laxatives) switches off the junction between nerve and muscle and takes the reflexes with it. One tube closes that door.", PM, ev("t_phos_mg_normal"));
rows("phos", "core", [["Phosphate", "3.3 mg/dL", "2.5–4.5"]],
  "Normal. Very low phosphate can paralyze the legs and the diaphragm, and it is treated with a drip. For five dollars you do not have to wonder.", PM, ev("t_phos_mg_normal"));
rows("ca-ion", "low", [["Ionized calcium", "1.17 mmol/L", "1.15–1.30"]],
  "Low normal, as in anyone who breathes fast. Overbreathing makes lips and fingers tingle within minutes. His toes have tingled for four days, so it does not explain them.", PM);
rows("abg", "reasonable", [["pH", "7.46", "7.35–7.45", "H"], ["pCO₂", "33 mm Hg", "35–45", "L"], ["pO₂", "96 mm Hg (room air)", "80–100"], ["Bicarbonate", "23 mmol/L", "22–26"], ["O₂ saturation", "98%", "95–100"], ["Lactate", "1.1 mmol/L", "0.5–2.0"]],
  "He blows off a little too much carbon dioxide, which is what the emergency department called anxiety. It proves only that he can still do it, at 24 breaths a minute. Write 33 on the sheet. The day it reads 40 while he breathes this fast, he is tiring.",
  at(1, "Day 0 · 14:08"), { means: "Low carbon dioxide means that a person breathes more than needed: pain, fear, a clot, or many small breaths that replace a few large ones. In weakness of the breathing muscles the gas is normal until late, and the classical signs of distress come too late to guide you[@Orlikowski2004]. Vital capacity moves first." }, ev("t_abg_alkalosis"));
rows("vbg", "low", [["pH", "7.43", "7.32–7.42", "H"], ["pCO₂", "38 mm Hg", "40–50", "L"], ["Bicarbonate", "24 mmol/L", "23–28"], ["Lactate", "1.2 mmol/L", "0.5–2.0"]],
  "The same message as the arterial gas with less pain, and good enough for a trend. Neither measures how strong he is.", at(2, "Day 0 · 14:10"), ev("t_abg_alkalosis"));
rows("co-ox", "low", [["Carboxyhemoglobin", "1.1%", "< 1.5 (smokers < 9)"], ["Methemoglobin", "0.6%", "< 1.5"]],
  "A fair thought in a cook who stands beside a grill. Carbon monoxide gives headache, nausea and a cloudy mind, not lost reflexes.", at(2, "Day 0 · 14:12"));
norm("lactate", "low", "Normal. No shock, no poisoned mitochondria, and legs that get enough blood.", PM);
rows("bnp", "low", [["NT-proBNP", "38 pg/mL", "< 125 (< 450 above age 75)"]],
  "He cannot breathe lying down, so heart failure is a fair question. The answer is no: his lungs are dry. The bellows are weak, not the pump.", PM);
rows("aldolase", "low", [["Aldolase", "5.2 U/L", "1.5–8.1"]], "A second muscle enzyme after a normal first one. It adds nothing.", SUN);
norm("myoglobin", "low", "Normal, like the CK. There is no muscle breakdown to look for.", PM);
norm("u-myoglobin", "low", "Normal, like the CK. There is no muscle breakdown to look for.", PM);
rows("crp", "reasonable", [["CRP", "3.1 mg/L", "< 5.0"]],
  "Normal, which speaks against an abscess beside the spine and against vasculitis. Inflammation inside nerve roots does not show in the blood.", PM, ev("t_inflam_low"));
rows("esr", "low", [["ESR", "11 mm/h", "< 20 (rises with age)"]],
  "Normal, like the CRP. If you measure it after immunoglobulin it will be high for weeks and mean nothing.", PM, ev("t_inflam_low"));
norm("pct", "low", "Normal. Nothing here looks like a bacterial infection.", PM);
rows("a1c", "low", [["Hemoglobin A1c", "5.4%", "< 5.7"]],
  "His father has diabetes; he does not. Diabetic nerve disease takes years, or starts with severe pain on one side.", PM);
rows("coag", "core", [["PT", "12.6 s", "11.5–14.5"], ["INR", "1.0", "0.9–1.1"], ["PTT", "29 s", "25–37"]],
  "Normal, with 312 platelets and no blood thinner: the lumbar puncture can go ahead. Do it before the first dose of enoxaparin, not after.", at(2, "Day 0 · 14:30"));
norm("spep", "low", "No abnormal protein, on the serum of Day 0. After immunoglobulin the gamma fraction is the donors’. Nerve disease from a monoclonal protein builds up over months.", SUN);
norm("sife", "low", "No monoclonal protein. A test for a neuropathy that is months old.", SUN);
norm("flc", "low", "Normal. Amyloid and POEMS syndrome are slow. This began on Monday.", SUN);
rows("igs", "low", [["Sample", "Drawn Day 0, 16:10, before the first dose", ""], ["IgG", "1,060 mg/dL", "700–1,600"], ["IgA", "196 mg/dL", "70–400"], ["IgM", "94 mg/dL", "40–230"]],
  "His own level, before treatment. Any IgG drawn later measures the drug: about 2,800 after three doses. Back the morning after the first dose, and nobody had waited for it. Severe reactions in people without IgA are rare, and the reports come mostly from patients with immune deficiency[@Williams2017]. Epinephrine in the room costs no time; a day of waiting does.", SAT);
rows("porphyrins", "reasonable", [["Porphobilinogen, urine", "0.9 mg/g creatinine", "< 2.0"], ["Delta-aminolevulinic acid, urine", "2.1 mg/g creatinine", "< 5.4"]],
  "Normal during the illness, which excludes an acute attack of porphyria[@GandhiMehta2021]. The question was fair: weak limbs, a fast pulse, swings of pressure and a slow gut. He never had the belly pain.", at(3, "Day 4 · 15:00"), ev("t_urine_pbg_normal"));
rows("catechol", "low", [["Norepinephrine, lying", "1,040 pg/mL", "70–750", "H"], ["Norepinephrine, upright 5 min", "Not drawn, he cannot stand", "About double the lying value"], ["Epinephrine, lying", "96 pg/mL", "< 110"]],
  "High, as in many people in intensive care. It tells you that his sympathetic nerves fire without a governor, which the arterial line shows for free.", WED);
rows("metaneph", "low", [["Normetanephrine, plasma", "1.38 nmol/L", "< 0.90", "H"], ["Metanephrine, plasma", "0.31 nmol/L", "< 0.50"]],
  "A trap. Sweating, a fast pulse and swings of pressure look like a pheochromocytoma, and a mild rise under stress will send him to a scan. The swings started with the weakness and each has a trigger. Repeat it after recovery if doubt remains.", WED);
norm("cortisol", "low", "Normal. Adrenal failure makes people tired and faint. It leaves the reflexes alone.", SAT);
norm("ft4", "low", "Normal. With a normal TSH there was nothing left to ask.", EVE);
norm("ft3", "low", "Normal. With a normal TSH there was nothing left to ask.", EVE);

/* sodium after immunoglobulin */
rows("osm-serum", "reasonable", [["Sodium, laboratory analyzer", "132 mmol/L", "135–145", "L"], ["Sodium, blood gas machine, same minute", "136 mmol/L", "135–145"], ["Total protein", "8.8 g/dL", "6.0–8.3", "H"], ["Osmolality, measured", "287 mOsm/kg", "275–295"],
  ["Osmolality, calculated from 132", "275 mOsm/kg"], ["Gap", "12 mOsm/kg", "< 10", "H"]],
  "The low sodium of Day 4 is an artifact. He has just received 115 g of protein; it takes up room in the sample, and the large analyzer dilutes the sample first. The gas machine does not dilute and reads 136. Do not restrict his fluid.", at(3, "Day 4 · 08:30"),
  { means: "Immunoglobulin can make sodium look low when it is normal, first described in this illness[@Lawn1998]. True low sodium from too much antidiuretic hormone is also common: 24 of 50 patients in one prospective series[@Saifudheen2011]. Measured osmolality tells them apart: normal in the first, low in the second." });
rows("na-serial", "low", [["Day 4, 06:00, laboratory", "132 mmol/L", "135–145", "L"], ["Day 4, 08:30, gas machine", "136 mmol/L", "135–145"], ["Day 4, 18:00, laboratory", "132 mmol/L", "135–145", "L"], ["Day 4, 18:05, gas machine", "137 mmol/L", "135–145"], ["Day 5, 06:00, gas machine", "137 mmol/L", "135–145"]],
  "Four more needles for the wrong question. One measured osmolality settles it.", at(3, "Day 5 · 06:30"));
rows("urine-lytes", "low", [["Sodium, urine", "92 mmol/L", "Depends on intake"], ["Osmolality, urine", "468 mOsm/kg", "50–1,200"]],
  "Read beside a sodium of 132 this looks like too much antidiuretic hormone, and he would lose his fluids for it. The sodium was never 132. Look at the osmolality of the blood first.", at(3, "Day 4 · 10:00"));

/* =====================================================================================================================
   3. Vitamins, metals, poisons, urine
   ===================================================================================================================== */
rows("b12", "reasonable", [["Vitamin B12", "512 pg/mL", "232–1,245"]],
  "Normal, which excludes little: in people harmed by nitrous oxide the B12 was clearly low in only 40%[@Ruijter2024]. In a kitchen with cream chargers the next two tests carry the answer.", EVE, ev("t_b12_normal"));
rows("mma", "reasonable", [["Methylmalonic acid", "0.17 µmol/L", "< 0.40"]],
  "Normal, together with homocysteine. At least one marker of this kind was abnormal in 90% of people harmed by nitrous oxide[@Ruijter2024]. The chargers stayed in the siphon.", at(3, "Day 5 · 10:00"), ev("t_mma_hcy_normal"));
rows("homocys", "reasonable", [["Homocysteine", "9.1 µmol/L", "< 15"]],
  "Normal, together with methylmalonic acid. B12 works in his body as it should. In people harmed by nitrous oxide these two markers rise even when the B12 itself is in range[@Largeau2022].", at(3, "Day 5 · 10:00"), ev("t_mma_hcy_normal"));
norm("folate", "low", "Normal. Lack of folate does not paralyze anyone in three days.", EVE);
norm("copper", "low", "Normal. Lack of copper damages the cord over months, with stiff legs and brisk knees.", TUE);
norm("thiamine", "low", "Normal. Severe lack of thiamine can cause a rapid paralysis after weeks of vomiting, heavy drinking or stomach surgery. He has none of these. In someone who has, give it first and measure later.", TUE);
norm("b6", "low", "Normal. Too much B6 numbs the feet over months. He takes no supplements.", TUE);
rows("heavy-metals", "low", [["Arsenic, blood", "3 µg/L", "< 13"], ["Lead, blood", "< 1.0 µg/dL", "< 3.5"], ["Mercury, blood", "2 µg/L", "< 10"], ["Cadmium, blood", "0.4 µg/L", "< 5.0"]],
  "Normal. Arsenic is the metal that can copy this picture: vomiting and diarrhea first, then burning feet and weakness over one to three weeks. Nothing in his history pointed to it.", at(3, "Day 5 · 10:00"), ev("t_metals_normal"));
rows("u-metals", "low", [["Arsenic, 24-hour urine", "8 µg/24 h", "< 33"], ["Thallium, 24-hour urine", "Not detected", "Not detected"], ["Mercury, 24-hour urine", "< 2 µg/24 h", "< 2"], ["Lead, 24-hour urine", "< 1 µg/24 h", "< 2"]],
  "Normal. Thallium (old rat poison) belongs on the list when painful feet are followed by lost hair in the second or third week. The boxes in his kitchen corners held a modern bait and were not touched.", at(3, "Day 5 · 10:00"), ev("t_metals_normal"));
norm("lead", "low", "Normal. Lead drops the wrists over months, mostly in people who work with it.", SUN);
norm("uds", "low", "Negative. It does not look for nitrous oxide, which leaves no trace in a drug screen. Asking about the chargers was the test.", PM);
norm("etoh", "low", "None. He drinks two beers a week.", PM);
norm("cholinest", "low", "Normal. Organophosphate poisoning means small pupils, saliva, tears and twitching muscles. His pupils are 4 mm and his mouth is normal.", SUN);
none("bot-toxin", "low", "Not sent. The state laboratory asks four questions on the phone before it takes a sample. Did the weakness start at the eyes and move down? No, it started at the feet and moved up. Large, slow pupils? No. Dry mouth? No. Is feeling normal? No, his toes tingle and vibration is reduced. They advise against the test and leave their night number.",
  "The phone call is the useful part. When botulism is likely, the antitoxin is given before the test is back[@Rao2021].", at(2, "Day 0 · 15:15"));
rows("ua", "low", [["Specific gravity", "1.011", "1.005–1.030"], ["pH", "6.5", "5.0–8.0"], ["Protein", "Negative", "Negative"], ["Glucose", "Negative", "Negative"], ["Ketones", "Trace", "Negative"], ["Blood", "Negative", "Negative"], ["Leukocyte esterase", "Negative", "Negative"], ["Nitrite", "Negative", "Negative"]],
  "Normal after a liter of fluid and half a banana. Urine that turned dark in the light would have pointed to porphyria.", PM);
rows("ucx", "low", [["Urine culture, catheter", "No growth at 48 hours", "No growth"]],
  "Done for the fever of Day 8. The bladder was not the source. He keeps the catheter only as long as he needs it.", at(4, "Day 10 · 09:00"));

/* =====================================================================================================================
   4. Stool: the trigger
   ===================================================================================================================== */
rows("stool-pcr", "reasonable", [["Campylobacter jejuni", "Detected", "Not detected", "A"], ["Salmonella and Shigella", "Not detected", "Not detected"], ["Shiga toxin-producing E. coli", "Not detected", "Not detected"], ["Norovirus", "Not detected", "Not detected"], ["Other targets (over 15)", "Not detected", "Not detected"], ["Culture", "No growth of Campylobacter", "No growth"]],
  "The answer to “why me?”, 20 days after the diarrhea began. He needs no antibiotic, because he is no longer ill from it, and the nerves would not notice. The laboratory refused the first sample because it was formed. A phone call got the second one through.",
  at(4, "Day 8 · 10:00"), { means: "Campylobacter jejuni was found by serology in 32% of people with this illness and few controls[@Jacobs1998]. After a proven infection the risk in the next two months was 30.4 per 100,000, about 100 times the background[@McCarthy2001]: still fewer than one in 3,000. The germ can stay in the gut for weeks after the diarrhea stops[@Bloomfield2017]. The result explains the illness and changes no treatment." }, ev("t_stool_campy"));
rows("campy-ab", "low", [["Campylobacter jejuni IgM", "Positive", "Negative", "A"], ["Campylobacter jejuni IgG", "Positive", "Negative", "A"]],
  "Positive in the blood drawn on Day 0, before the immunoglobulin. It is the way to find the trigger when there is no stool. It changes nothing for him.", at(4, "Day 8 · 14:00"), ev("t_stool_campy"));
none("cdiff", "low", "Not done. The laboratory tests loose stool only, and his is formed.", "A positive test in formed stool means that he carries the germ, not that he is ill from it.", at(3, "Day 4 · 19:00"));

/* =====================================================================================================================
   5. Antibodies
   ===================================================================================================================== */
rows("gm1", "low", [["GM1 IgG", "62 IV", "≤ 29", "H"], ["GM1 IgM", "16 IV", "≤ 29"]],
  "Positive on Day 11, when the treatment had been over for a week. It explains why a gut germ hurt his nerves: both carry the same sugar on their coat, and the antibody made against the one attacks the other[@vanDoorn2008]. Nobody treats a number like this.",
  at(4, "Day 11 · 10:00"), { means: "IgG against GM1 was found in 42% of people with this illness and 6% of controls in northern China[@Ho1995]. In a Spanish cohort of 100 it went along with a poorer outcome[@Lleixa2021]. The European guideline sees little use for it in typical cases[@vanDoorn2023]: the diagnosis is made without it and the treatment is the same." }, ev("t_gm1_pos"));
rows("ganglioside", "low", [["Asialo-GM1 IgG and IgM", "21 and 12 IV", "≤ 29"], ["GM1 IgG", "62 IV", "≤ 29", "H"], ["GM1 IgM", "16 IV", "≤ 29"], ["GM2 IgG and IgM", "8 and 10 IV", "≤ 29"], ["GD1a IgG and IgM", "14 and 9 IV", "≤ 29"], ["GD1b IgG and IgM", "27 and 11 IV", "≤ 29"], ["GQ1b IgG and IgM", "5 and 6 IV", "≤ 29"]],
  "Six antibodies for the price of three, and the same answer as the single test: GM1. It arrives when all decisions have been made.", at(4, "Day 11 · 10:00"), ev("t_gm1_pos"));
norm("gq1b", "low", "Negative. It belongs to people with double vision and unsteady gait. His eyes move normally.", at(4, "Day 11 · 10:00"));
norm("mag", "low", "Negative. The disease it stands for creeps on for years, in people over 50, with numb feet and a tremor.", at(4, "Day 11 · 10:00"));
rows("nodal", "timing", [["Neurofascin 155 IgG4", "Negative", "Negative"], ["Contactin-1 IgG4", "Negative", "Negative"], ["CASPR1 IgG4", "Negative", "Negative"], ["Neurofascin, all forms, IgG1 to IgG4", "Negative", "Negative"], ["Sample", "Serum frozen on Day 0, before immunoglobulin"]],
  "Asked for on Day 10, because nothing had begun to recover, and back on Day 24. Right idea, and right only then. It was possible because somebody had frozen a tube on the first afternoon.",
  at(4, "Day 24 · 11:00"), { means: "These antibodies stand for diseases that look alike and need another drug. In a screen of 100 people with this illness none had them[@Lleixa2021]. Antibodies against all forms of neurofascin cause a very severe, fast paralysis: four of eight patients died, and four recovered after rituximab[@Fehmi2021]. Test when the course does not fit or recovery does not come." }, ev("t_nodal_neg"));
rows("nfl", "low", [["Neurofilament light chain, serum", "148 pg/mL", "Within range for age", "H"], ["Z-score for age and BMI", "+3.9", "< +1.5", "H"]],
  "High, because axons are being damaged along with their insulation. It hints at a slow recovery, which his strength already says.", at(3, "Day 7 · 11:00"),
  { means: "Higher levels at entry went along with not walking at 4 and 26 weeks in this illness. They did not predict breathing failure[@Thomma2025]. A research tool for now." }, ev("t_nfl_high"));
norm("gfap-blood", "low", "Made for head injuries. It says nothing about nerves.", PM);
norm("achr", "low", "Negative. Myasthenia keeps the reflexes, spares feeling and almost always shows in the eyes.", TUE, ev("t_achr_ab_neg"));
norm("musk", "low", "Negative. This form weakens face, throat, neck and breathing, like his. It leaves ankle reflexes and vibration alone.", THU, ev("t_achr_ab_neg"));
norm("vgcc", "low", "Negative. Lambert-Eaton syndrome is a good thought for weak hips with lost reflexes, but it takes months, the mouth is dry, and the reflexes return for a moment after ten seconds of effort.", THU);
norm("aqp4", "low", "Negative. It answers a question about the cord, and the cord is normal.", THU, ev("t_aqp4_mog_neg"));
norm("mog", "low", "Negative. It answers a question about the cord, and the cord is normal.", THU, ev("t_aqp4_mog_neg"));
norm("ana", "low", "Negative. Lupus rarely begins in the nerve roots, and he has no rash, no joints and clean urine.", SUN);
norm("anca", "low", "Negative. Vasculitis takes out one nerve after another, painfully and one-sided. His two halves are equal.", MON, ev("t_anca_neg"));
norm("ena", "low", "Negative. Nothing in him points to a rheumatic disease.", MON);
norm("ssa-ssb", "low", "Negative. Sjögren disease can attack the sensory ganglia: people cannot feel where their feet are, but they keep their strength.", MON);
norm("myositis-panel", "low", "Negative. Inflamed muscle has a high CK and working reflexes. He has neither.", W2);
norm("hmgcr", "low", "Negative. It is linked to statins and a CK in the thousands. He never took a statin, and his CK is 240.", THU);
norm("pnp-serum", "low", "Negative. A neuropathy that heralds cancer takes weeks, starts with numbness and is often one-sided at first.", W2);

/* =====================================================================================================================
   6. Infection
   ===================================================================================================================== */
rows("hiv", "core", [["HIV-1/2 antigen/antibody", "Nonreactive", "Nonreactive"]],
  "Negative. Ask for it in every adult with this picture: new HIV infection can begin exactly like this, usually with cells in the spinal fluid[@Brannagan2003], and it changes the treatment. Draw it before immunoglobulin.", EVE, ev("t_hiv_neg"));
norm("hiv-rna", "low", "Negative. It closes the window of the first weeks, when the antibody test can still be negative. With 2 cells in the spinal fluid and no risk, the antibody test was enough.", SUN, ev("t_hiv_neg"));
norm("syph", "low", "Negative. Cheap, but syphilis does not do this in four days.", EVE);
rows("lyme", "reasonable", [["Lyme EIA (VlsE/C6)", "Negative (index 0.21)", "< 0.90"]],
  "June, a park and a weak face on both sides: worth one tube. In Lyme disease of the roots the pain is severe at night and the spinal fluid is full of lymphocytes[@Mygland2010]. His has 2 cells.", SUN, ev("t_lyme_neg"));
none("lyme-blot", "low", "Not done. The laboratory runs it only after a positive or borderline screen, and his index was 0.21.", "Ordered without a positive screen, this test finds false bands in healthy people.", SUN);
norm("tick-pcr", "low", "Negative. These infections cause fever, headache and low platelets. The tick that paralyzes does it with its saliva, so the test for that one is a comb.", SUN);
norm("wnv", "low", "Negative. West Nile paralysis is one-sided, comes with fever and fills the spinal fluid with cells[@Sejvar2003].", TUE, ev("t_wnv_neg"));
norm("zika", "low", "Negative, and he has not left the state. In the outbreak in French Polynesia nearly everyone with this kind of weakness had met the virus[@CaoLormeau2016]. Ask about travel first.", TUE);
norm("ebv", "low", "Past infection, as in most adults. Fresh infection was the trigger in 10% of one series[@Jacobs1998]. It would not change what you do.", SUN);
norm("cmv-ab", "low", "Negative. Fresh CMV infection was the trigger in 13% of one series, with more loss of feeling[@Jacobs1998]. It would not change what you do.", SUN);
norm("hev", "low", "Negative, with normal liver enzymes. Dutch patients had it more often than controls (5.0% against 0.5%)[@vandenBerg2014]; a Swiss study found no link[@Ripellino2024].", TUE);
rows("hbv", "reasonable", [["HBsAg", "Nonreactive", "Nonreactive"], ["Anti-HBc, total", "Nonreactive", "Nonreactive"], ["Anti-HBs", "48 mIU/mL (immune by vaccination)", "≥ 10"]],
  "Negative, and drawn at 16:10, before any immunoglobulin. That is the point: the product carries the antibodies of thousands of donors. One week after an infusion a third of people without hepatitis tested positive for anti-HBc[@Lu2018].", EVE);
rows("hcv", "low", [["HCV antibody", "Nonreactive", "Nonreactive"]], "Negative. Drawn before the immunoglobulin, like every antibody test.", EVE);
norm("covid", "low", "Negative, like his home test. A recent infection was associated with this kind of weakness in a large Israeli study (odds ratio 6.3, 95% CI 2.6 to 15.6)[@Bishara2023].", PM);
norm("flu-pcr", "low", "Negative. It is June, and he has no cough.", PM);
norm("resp-panel", "low", "Negative. $417 for a man without a cough or a cold.", PM);
norm("mycoplasma", "low", "Negative. It was the trigger in 5% of one series[@Jacobs1998], after a cough. He had none.", TUE);
norm("entero-resp", "low", "Negative. Enterovirus D68 paralyzes children in the fall: one limb, within hours, after a cold.", SUN);
norm("bcx", "reasonable", "Drawn on Day 8, before the first antibiotic. No growth: the germ stayed in the lung. Before the fever there was nothing to look for; with a fever on a ventilator they are the first thing to draw.", MON);
norm("mrsa-nares", "reasonable", "Negative on Day 8, which let the team leave out vancomycin for his pneumonia.", at(4, "Day 8 · 13:00"));
extra("resp-cx", "infx", "lab", "Tracheal aspirate, Gram stain and culture", "2 days", { cpt: ["87070", "87205", "87186"], med: 21.54, chg: 167.64, basis: "87070; 87205; 87186" }, "sputum culture aspirate pneumonia ventilator", {
  minPhase: 3, interp: { read: "Bacteria from the windpipe of a patient with a breathing tube.", means: "Everyone with a tube grows something after a few days. The result counts only together with fever, thick secretions, a new shadow and more need for oxygen." } });
rows("resp-cx", "reasonable", [["Gram stain", "Many neutrophils, gram-positive cocci in clusters", "", "A"], ["Culture", "Staphylococcus aureus, heavy growth", "", "A"], ["Oxacillin", "Sensitive"], ["Cefazolin", "Sensitive"]],
  "Fever 38.6 °C, thick secretions, a new shadow and a germ that fits. It allowed the change from cefepime to cefazolin on Day 10. Pneumonia is the usual complication: 63 of 81 ventilated patients had one in a French series[@Orlikowski2006].", at(4, "Day 10 · 08:00"));

/* =====================================================================================================================
   7. Spinal fluid, Day 0 15:30 (back 16:35), and the second puncture on Day 9
   ===================================================================================================================== */
const CSF = at(2, "Day 0 · 16:35");
rows("lp", "core", [["Position", "On the left side; the bed was level for 40 seconds only"], ["Needle", "22 G atraumatic, L3–L4, first pass"], ["Opening pressure", "16 cm H₂O", "10–25"], ["Appearance", "Clear, colorless"], ["Volume", "12 mL in four tubes, 1 mL frozen"], ["Closing pressure", "12 cm H₂O"],
  ["During the puncture", "Respirations up to 30, saturation 97 to 98%, pulse 118 to 124"], ["Complications", "None"]],
  "Done to look for cells, which would mean infection or lymphoma. A therapist stood at his head, because he cannot breathe flat. It delayed nothing: the bed and the treatment were arranged at the same time.",
  at(2, "Day 0 · 15:46"), { trace: { type: "csf", opts: { kind: "clear", counts: [1, 1, 1, 1] } }, means: "In an acute immune neuropathy of the roots the fluid shows raised protein with few cells, but late: protein was raised in 49% on the first day of weakness and 88% after two weeks[@Fokke2014]. A puncture on day 1 or 2 is there to exclude other diseases[@Willison2016]." });
none("lp-fluoro", "low", "Not done. The fluoroscopy table is flat, and he would have to lie on his belly. He cannot lie on his back for one minute. At the bedside, on his side, it took 16 minutes.",
  "X-ray guidance is for a failed attempt or a difficult back. His spine is easy; his breathing is not.", at(2, "Day 0 · 15:20"),
  caution("Radiology asks: can he lie on his belly for 20 minutes?"));
rows("csf-cells", "core", [["WBC, tube 4", "2 /µL", "0–5"], ["Lymphocytes", "88%"], ["Monocytes", "12%"], ["RBC, tube 1", "1 /µL", "0"], ["RBC, tube 4", "1 /µL", "0"], ["Color and clarity", "Colorless, clear"]],
  "Two cells. This is the result the puncture was done for: it speaks against infection of the roots, lymphoma and myelitis. It does not touch the first diagnosis.", CSF,
  { means: "In 474 people with an acute immune neuropathy of the roots 85% had fewer than 5 cells, 15% had 5 to 50, and nobody had more than 50[@Fokke2014]. More than 50 points to infection (Lyme disease, HIV, West Nile virus) or to cancer in the fluid." }, ev("t_csf_cells_low"));
rows("csf-prot", "core", [["Protein, CSF", "38 mg/dL", "15–45"]],
  "Normal, on day 2 of the weakness, and it changes nothing. Somebody will read it as good news. Say both sentences on the phone: the fluid is normal, and at this hour it is normal in about half of the people who have what he has.", CSF,
  { means: "Protein leaks from inflamed roots into the fluid and needs days to pile up. In this kind of illness it was raised in 49% on the first day and in 88% after two weeks[@Fokke2014]; a pooled analysis of 2,966 patients gives 48% on days 0 and 1[@Lu2026]. A normal protein in the first week excludes nothing." }, ev("t_csf_prot_normal_d0"));
rows("csf-glu", "reasonable", [["Glucose, CSF", "66 mg/dL", "40–70"], ["Glucose, serum, same time", "112 mg/dL", "70–139"], ["CSF/serum ratio", "0.59", "about 0.6"]],
  "Normal. Bacteria, tuberculosis and tumor cells eat sugar. None of them is at work here.", CSF, ev("t_csf_glucose_ok"));
norm("csf-lactate", "low", "Normal. With 2 cells and a normal glucose there was nothing left for it to find.", CSF);
rows("csf-gram", "reasonable", [["Gram stain", "No organisms, no white cells seen", "No organisms"], ["Culture, final at 72 hours", "No growth", "No growth"]],
  "Negative, as two cells had promised.", CSF);
norm("csf-me", "low", "Negative. $417 to look for 14 germs in a fluid with 2 cells. Order it when the cells or the patient ask for it.", at(2, "Day 0 · 16:50"));
norm("csf-hsv", "low", "Negative. Herpes in the brain means fever, confusion and seizures. He does the months backward in 14 seconds.", SAT);
norm("csf-wnv", "low", "Negative. West Nile paralysis comes with fever and a fluid full of cells[@Sejvar2003].", TUE, ev("t_wnv_neg"));
norm("csf-entero", "low", "Negative. Acute flaccid myelitis is a disease of children, one-sided, with cells in the fluid.", SAT);
norm("csf-cmv", "low", "Negative. CMV attacks the lower roots when the immune system has failed. His HIV test is negative.", SUN);
norm("csf-vzv", "low", "Negative. No rash, no pain on one side, 2 cells.", SAT);
norm("csf-lyme", "low", "Negative. The blood test was negative and the fluid has 2 cells: in Lyme disease of the roots there are usually many[@Mygland2010].", THU, ev("t_lyme_neg"));
norm("csf-vdrl", "low", "Negative. The blood test for syphilis comes first.", SUN);
norm("csf-crag", "low", "Negative. A test for people whose immune system fails.", at(2, "Day 0 · 16:55"));
norm("csf-ace", "low", "Normal. Sarcoidosis of the roots takes weeks and leaves cells and protein behind. The test misses most cases anyway.", TUE);
text("csf-cyto", "low", "SPECIMEN: Cerebrospinal fluid, Day 0, 3 mL, cytospin, Papanicolaou and Giemsa stains.\n\nMICROSCOPY: Very few cells. Small mature lymphocytes and monocytes. No large or atypical lymphoid cells, no cells in clusters, no tumor cells. No red cell breakdown products.\n\nDIAGNOSIS: Negative for malignant cells. The sample contains few cells, which limits the search.",
  "With 2 cells there was little to look at. When you suspect tumor in the fluid, send 10 mL and repeat the test, because one sample misses many.", SUN, ev("t_csf_cyto_neg"));
norm("csf-flow", "low", "Negative. Flow cytometry sorts cells, and there were 2 of them per microliter.", MON, ev("t_csf_cyto_neg"));
norm("ocb", "low", "No bands. It is a test for multiple sclerosis, and multiple sclerosis does not take the reflexes.", THU);
rows("iggi", "low", [["Samples", "Spinal fluid and serum of Day 0, before immunoglobulin", ""], ["IgG, CSF", "2.7 mg/dL", "0.5–6.1"], ["Albumin, CSF", "22 mg/dL", "8–42"], ["IgG, serum of Day 0", "1,060 mg/dL", "700–1,600"], ["Albumin, serum of Day 0", "4,300 mg/dL", "3,500–5,000"], ["Albumin quotient", "5.1 × 10⁻³", "< 7 × 10⁻³ (rises with age)"], ["IgG index", "0.50", "≤ 0.70"], ["IgG, serum of today, after three doses", "2,800 mg/dL", "700–1,600", "H"]],
  "Normal on the samples of Day 0: the barrier of the roots is still tight on day 2 of the weakness. Today’s serum is useless for it. The 2,800 are the donors’ antibodies, not his.", MON, { name: "IgG index (CSF against serum, with albumin)" });
rows("kflc", "low", [["Samples", "Spinal fluid and serum of Day 0, before immunoglobulin", ""], ["Kappa free light chains, CSF", "0.12 mg/L", ""], ["Kappa free light chains, serum", "13.2 mg/L", "3.3–19.4"], ["Albumin quotient", "5.1 × 10⁻³", "< 7 × 10⁻³ (rises with age)"], ["Kappa free light chain index", "1.8", "< 6.1"]],
  "Normal. No antibodies are made behind the barrier. It is a test for multiple sclerosis.", MON);
norm("csf-mbp", "low", "Normal. It rises when myelin of the brain or cord breaks down. The myelin of the nerves is outside the spinal fluid.", MON);
rows("csf-nfl", "low", [["Neurofilament light chain, CSF", "2,940 pg/mL", "< 830 (rises with age)", "H"]],
  "High, like the blood level: roots and axons are being damaged. It does not name the cause and does not change the plan.", at(3, "Day 7 · 11:00"), ev("t_nfl_high"));

extra("lp-repeat", "csf", "proc", "Lumbar puncture, repeat, with cells, protein, glucose, culture and cytology", "4 h", { cpt: ["62270", "89051", "84157", "82945", "87070", "87205", "88108"], med: 260.23, chg: 1065.48, basis: "62270; 89051; 84157; 82945; 87070; 87205; 88108" }, "second spinal tap repeat csf protein", {
  minPhase: 3, interp: { read: "The same test a second time, to see what the days have changed.", means: "In an acute immune neuropathy of the roots the protein climbs in the second week: raised in 88% after two weeks[@Fokke2014]. Repeat the puncture when the diagnosis is in doubt or something new has happened, such as a fever. If everything fits, nobody needs it." } });
rows("lp-repeat", "reasonable", [["Timing", "12.5 h after one dose of enoxaparin, 11.5 h before the next"], ["WBC", "3 /µL", "0–5"], ["RBC", "4 /µL", "0"], ["Protein, CSF", "168 mg/dL", "15–45", "H"], ["Glucose, CSF", "68 mg/dL", "40–70"], ["Glucose, serum", "121 mg/dL", "70–139"], ["Gram stain and culture", "No organisms, no growth", "No growth"], ["Cytology", "Negative for malignant cells", "Negative"]],
  "38 mg/dL on Day 0, 168 on Day 9, and still 3 cells: many proteins, few cells, the classical pattern, a week after it was needed. It was done because he had a fever and no progress, to be sure that no infection of the fluid was missed.",
  at(4, "Day 9 · 14:00"), ev("t_csf_protein_high"));

/* =====================================================================================================================
   8. Imaging. On Day 0 he cannot lie flat for a minute: every scan of 20 minutes or more waits for the breathing tube
   ===================================================================================================================== */
const FLAT = "Not possible on Day 0: he cannot lie flat for one minute. ", D3 = at(3, "Day 3 · 17:10");

/* ---------- lumbar spine, the scan of the emergency department */
text("mri-l-wo", "reasonable",
  "CLINICAL QUESTION: Low back pain, tingling feet, leg weakness. Compression of the cauda equina?\n\nTECHNIQUE: Sagittal T1 and T2, axial T2. No contrast. The field runs from T11 to S3. The patient pressed the call ball twice because he could not breathe lying flat, and sat up between the series.\n\nCOMPARISON: None.\n\nFINDINGS:\n- Alignment and marrow: normal. No fracture, no lesion.\n- Conus: the tip lies at the L1–L2 disc, normal in size and signal.\n- Cauda equina: roots of normal number and thickness, evenly spread, no clumping.\n- L4–L5: broad disc bulge of 2 mm without contact with a root. The canal and the foramina are open.\n- L5–S1: minimal bulge. Other levels: no herniation, no stenosis.\n- No epidural collection, mass or hematoma. Muscles beside the spine are normal.\n\nIMPRESSION:\n- No compression of the cauda equina. No canal stenosis.\n- Mild disc bulge at L4–L5.\n- No contrast was given, and the cord above T11 is not covered.",
  "It answers the question that was asked: nothing presses on the cauda equina. It cannot answer the one that was not. Without contrast inflamed roots look normal, most of the cord was not seen, and no lumbar scan can explain weak hands and a weak face. The bulge is an ordinary finding: 30% of healthy people have one at 20, and 84% at 80[@Brinjikji2015].",
  { when: "Day 0 · 12:41" }, pics("spine1", ["k_spine1"]), ev("t_lumbar_mri_normal"));

/* ---------- whole spine with contrast, Day 3, on the ventilator */
const CORD_OK = "- Cord: normal in size and signal from C1 to the conus, whose tip lies at the L1–L2 disc. No lesion, no swelling.\n";
text("mri-spine-wwo", "reasonable",
  "CLINICAL QUESTION: Weakness of all limbs without reflexes, retention of urine since Day 0. Lesion or compression of the cord?\n\nTECHNIQUE: On the ventilator, 52 minutes flat. Sagittal T2 and T1 of the whole spine, axial T2 at the levels in question, then gadolinium 0.1 mmol/kg (7.2 mL) and T1 in the sagittal and axial plane.\n\nCOMPARISON: Lumbar MRI without contrast, Day 0.\n\nFINDINGS:\n" + CORD_OK + "- After contrast the cord and its surface do not enhance.\n- Cauda equina: the roots enhance along their whole length, thin and smooth, from the conus down to L5. The front (motor) roots are much brighter than the back ones, best seen on the axial images at L2, L3 and L4. A thin line of uptake runs along the front of the conus. No nodules, no clumping. The roots are not visibly thicker than on Day 0.\n- Canal: no epidural collection, mass or hematoma, and none at the puncture site at L3–L4.\n- Discs: mild bulge at L4–L5, unchanged, without contact with a root.\n- Bones: normal marrow.\n- At the edge of the field: small collapse at the base of the left lung, breathing tube in place.\n\nIMPRESSION:\n- Normal spinal cord. No compression.\n- Smooth enhancement of the cauda equina roots, front more than back. This fits an acute inflammation of the nerve roots. It is not specific. Tumor and infection are usually thicker or nodular.",
  "The reason to order it was the bladder that failed on the first night, not the diagnosis. It closes that question: the cord is clean from C1 to the conus. The bright roots are a bonus. It waited until the airway was safe, because the table needs 50 flat minutes.",
  D3, { segment: "L", abn: true, means: "Root enhancement was found in 20 of 24 people with an acute immune neuropathy of the roots (83%), on average 13 days after the start[@Gorson1996]. The scan is not part of the routine work-up. Order it when there is a level, early loss of the bladder or the anal sphincter, one-sided weakness, or nerve studies that do not fit." },
  pics("spine2", ["k_spine2", "k_spine2_axial", "k_spine2_whole"]), look("spine2"), ev("t_mri_root_enhance", "t_mri_cord_normal"));
text("mri-l-wwo", "low",
  FLAT + "Done on Day 3 as part of the whole spine.\n\nTECHNIQUE: Sagittal T1 and T2, axial T2, then gadolinium and T1 in two planes, T11 to S3.\n\nCOMPARISON: Lumbar MRI without contrast, Day 0.\n\nFINDINGS:\n- Conus: tip at the L1–L2 disc, normal signal, with a thin line of uptake on its front surface.\n- Cauda equina: thin, smooth enhancement of the roots along their whole length, front much more than back, down to L5. No nodules, no clumping, no visible thickening.\n- L4–L5: mild disc bulge without contact with a root, unchanged.\n- No epidural collection, no hematoma after the puncture.\n\nIMPRESSION: Smooth enhancement of the cauda equina roots. This fits an acute inflammation of the nerve roots and is not specific. No compression.",
  "The second scan of the same place. It shows what the first could not, and it still leaves the cord above T11 unseen. If you scan again, scan the whole spine.",
  D3, { abn: true }, pics("spine2", ["k_spine2", "k_spine2_axial"]), ev("t_mri_root_enhance"));
text("mri-spine-wo", "low",
  FLAT + "Done on Day 3, when his airway was safe.\n\nTECHNIQUE: Sagittal T1 and T2 of the whole spine, axial T2 at selected levels. No contrast.\n\nCOMPARISON: Lumbar MRI, Day 0.\n\nFINDINGS:\n" + CORD_OK + "- Cauda equina: roots of normal number and thickness.\n- L4–L5: mild disc bulge, unchanged. No stenosis at any level.\n- No epidural collection or mass.\n\nIMPRESSION: Normal spinal cord. No compression.",
  "It answers the cord question. Without contrast the inflamed roots look healthy, and he would need the table a second time.", D3, ev("t_mri_cord_normal"));
text("mri-c-wwo", "low",
  FLAT + "Done on Day 3, when his airway was safe.\n\nTECHNIQUE: Sagittal T1 and T2, axial T2, T1 after gadolinium, skull base to T2.\n\nFINDINGS:\n- Cervical cord: normal size and signal, no enhancement.\n- Cervical roots: no definite enhancement at this resolution.\n- Discs and ligaments: normal. No compression.\n- Lower brain stem: normal.\n\nIMPRESSION: Normal cervical cord. No compression.",
  "A lesion high in the neck could weaken arms, legs and the diaphragm together. It would not weaken the face, and it would leave a level.", D3, { segment: "C" }, pics("spine2", ["k_spine2_neck"]), ev("t_mri_cord_normal"));
text("mri-t-wwo", "low",
  FLAT + "Done on Day 3, when his airway was safe.\n\nTECHNIQUE: Sagittal T1 and T2, axial T2, T1 after gadolinium, C7 to L2.\n\nFINDINGS:\n- Thoracic cord: normal size and signal down to the conus, whose tip lies at the L1–L2 disc. No enhancement of the cord.\n- At the lower edge of the field the first roots of the cauda equina enhance, thin and smooth.\n- No epidural mass or collection. Vertebrae normal.\n\nIMPRESSION: Normal thoracic cord. Enhancing roots below the conus: see the lumbar images.",
  "This is the part of the cord that nobody had seen on Day 0. Arms, face and a normal anal sphincter had already spoken against it.", D3, { segment: "T", abn: true }, pics("spine2", ["k_spine2_cord"]), ev("t_mri_cord_normal", "t_mri_root_enhance"));
norm("mri-c-wo", "low", "Normal cord. Contrast would have been needed to see the roots.", D3, ev("t_mri_cord_normal"));
text("mri-t-wo", "low", "TECHNIQUE: MRI of the thoracic spine without contrast: sagittal T1, T2 and STIR, and axial T2 images. On Day 3, on the ventilator.\n\nFINDINGS:\n- Cord: normal in size and signal. Its tip lies at the L1–L2 disc.\n- No disc herniation, no canal stenosis. Vertebrae normal in height and signal.\n- No abnormal vessels around the cord.\n\nIMPRESSION: Normal thoracic cord. No compression.", "Normal cord. Contrast would have been needed to see the roots.", D3, ev("t_mri_cord_normal"));
norm("mri-spine-dwi", "low", "No infarct. A cord infarct is complete within hours, often with pain, and takes pain and cold below a level[@Ke2024]. His weakness has climbed for days, and he feels the cold fork at his toes.", D3, ev("t_mri_cord_normal"));
norm("mri-myelo", "low", "Normal. It shows fluid outside the dura, a cause of headache on standing.", D3);
norm("mra-spine", "low", "Normal vessels. A fistula makes legs worse over months, in steps, and mostly after 50.", D3);
none("angio-spine", "harm", "Not done. The neurointerventional team read the MRI: a cord of normal signal and no dilated veins, so there is no target.",
  "A catheter in the arteries of the cord can cause the paralysis you are looking for.", D3, stop("Neurointerventional surgery: a catheter in the spinal arteries can cause a cord infarct. No scan shows an abnormal vessel. What should we look for?"));
none("ct-myelo", "low", "Not done. It takes a needle, contrast in the spinal canal and an hour on a flat table. He cannot lie flat for one minute.",
  "It is the substitute for MRI in people with a device that forbids it. He has none.", at(2, "Day 0 · 15:00"), caution("Radiology asks: what should this show that MRI cannot? And who watches his breathing for an hour on the flat table?"));
none("mri-sedation", "harm", "Not done. The anesthesiologist came down, watched him lie flat for 40 seconds and canceled the slot.",
  "He is not claustrophobic. When a person presses the ball because he cannot breathe lying down, the answer is a vital capacity and never a sedative.", at(2, "Day 0 · 14:50"),
  stop("Anesthesia: in the scanner this morning he pressed the ball twice because he got no air lying flat. A sedative for 50 minutes, in a tube where nobody sees him, can stop his breathing."));

/* ---------- plexus, nerve and muscle */
text("mri-plexus-ls", "low", "TECHNIQUE: Fat-suppressed 3D STIR and T1 after gadolinium through the pelvis, on Day 6, on the ventilator.\n\nFINDINGS:\n- Lumbar and sacral roots outside the spine: slightly bright and enhancing on both sides, L3 to S1, without a mass.\n- Femoral and sciatic nerves: normal size.\n- No hematoma in the psoas muscles. No pelvic mass.\n\nIMPRESSION: Mild symmetric inflammation of the lumbosacral roots.",
  "The same disease a hand's breadth further down. A plexus problem from diabetes, a bleed or a tumor would be one-sided.", at(3, "Day 6 · 16:00"), { abn: true }, ev("t_mri_root_enhance"));
text("mri-plexus-br", "low", "TECHNIQUE: Fat-suppressed 3D STIR and T1 after gadolinium through both shoulders, on Day 6, on the ventilator.\n\nFINDINGS:\n- Roots C5 to C8: slightly bright and enhancing on both sides, without a mass.\n- Trunks and cords: normal size and signal.\n- Shoulder muscles: no edema.\n\nIMPRESSION: Mild symmetric inflammation of the cervical roots.",
  "The same disease in the arms. Neuralgic amyotrophy, the usual reason for this scan, starts with fierce pain in one shoulder.", at(3, "Day 6 · 16:30"), { abn: true }, ev("t_mri_root_enhance"));
text("mrn-leg", "low", "TECHNIQUE: MR neurography of the right leg, 3D STIR and fat-suppressed T2, on Day 6, on the ventilator.\n\nFINDINGS:\n- Sciatic nerve in the upper thigh: slightly bright, normal size, bundles visible.\n- Fibular and tibial nerves: normal. No mass at the neck of the fibula.\n- Muscles: no edema, no fat.\n\nIMPRESSION: Mild diffuse signal change of the sciatic nerve. No entrapment.",
  "Made for one trapped nerve. He has a problem of all of them.", at(3, "Day 6 · 17:00"), { abn: true });
text("mrn-arm", "low", "TECHNIQUE: MR neurography of the right arm, 3D STIR and fat-suppressed T2, on Day 6, on the ventilator.\n\nFINDINGS:\n- Median and ulnar nerves in the upper arm: slightly bright, normal size, bundles visible.\n- No entrapment at the elbow or the wrist.\n- Muscles: no edema.\n\nIMPRESSION: Mild diffuse signal change of the median and ulnar nerves. No entrapment.",
  "Made for one trapped nerve. He has a problem of all of them.", at(3, "Day 6 · 17:00"), { abn: true });
norm("mri-muscle", "low", "Normal. In inflamed muscle the thighs would be bright. A muscle that has only lost its signal looks normal in the first days.", at(3, "Day 6 · 17:30"));
rows("us-nerve", "low", [["Median nerve, upper arm, right and left", "16 mm² and 15 mm²", "< 13", "H"], ["Ulnar nerve, elbow, right and left", "9 mm² and 9 mm²", "< 9–10"], ["C6 root, right and left", "5.0 mm and 4.9 mm", "< 4.5", "H"], ["Sural nerve, right and left", "Normal", "Normal"]],
  "The nerves close to the spine are swollen, the ones in the leg are not. Painless, quick and possible at the bedside. It supports what the hammer has said.", at(3, "Day 3 · 13:30"),
  { text: "IMPRESSION: Mild swelling of the proximal median nerves and the C6 roots on both sides.", means: "In 18 people with an acute immune neuropathy examined on days 1 to 3, most nerves were larger than in healthy people, the vagus nerve included, but not the sural nerve[@Grimm2014]. The numbers overlap with normal, so it is a supporting test in experienced hands." }, ev("t_us_nerve_enlarged"));

/* ---------- brain and head */
norm("ct-head", "low", "Normal, and expected. Both legs, both arms and both sides of the face with a clear mind and no reflexes is not a brain lesion.", { when: "Day 0 · 13:50" });
norm("cta-hn", "low", "Normal arteries. A blocked basilar artery can paralyze all four limbs, but within hours, with eyes that do not move and a clouded mind.", { when: "Day 0 · 13:55" });
norm("cta-ctp", "low", "Normal. The stroke package is made for the first hours of a one-sided deficit.", { when: "Day 0 · 13:55" });
text("mri-brain-wwo", "low", FLAT + "Done on Day 3 after the spine.\n\nTECHNIQUE: Sagittal T1, axial T2, 3D FLAIR, diffusion with ADC, susceptibility-weighted images, T1 after gadolinium.\n\nFINDINGS:\n- Brain and brain stem: normal. No restricted diffusion, no hemorrhage, no mass.\n- No enhancement of the meninges.\n- Facial nerves: thin enhancement at the bend (geniculate ganglion) on both sides, a normal finding.\n- Ventricles and sinuses: normal.\n\nIMPRESSION: Normal MRI of the brain.",
  "Normal. A face that is weak on both sides, forehead included, with absent reflexes points to the nerves and not to the brain.", at(3, "Day 3 · 17:30"));
norm("mri-brain-wo", "low", "Normal. A face that is weak on both sides, forehead included, with absent reflexes points to the nerves and not to the brain.", at(3, "Day 3 · 17:30"));
norm("mri-dwi", "low", "Normal. No stroke does this.", at(3, "Day 3 · 17:30"));
text("mri-cn", "low", FLAT + "Done on Day 3 after the spine.\n\nTECHNIQUE: High-resolution T2 through the brain stem and the cisterns, thin T1 before and after gadolinium.\n\nFINDINGS:\n- Cranial nerves III to XII: normal course and size.\n- Facial nerves: thin enhancement at the bend (geniculate ganglion) on both sides, a normal finding. None in the ear canal.\n- No mass, no meningeal enhancement.\n\nIMPRESSION: Normal cranial nerves.",
  "Both facial nerves are weak and look normal. A scan shows swelling and tumors, not function.", at(3, "Day 3 · 17:30"));

/* ---------- chest */
text("cxr-port", "reasonable",
  "CLINICAL QUESTION: Fast pulse, fast breathing.\n\nTECHNIQUE: One anteroposterior view, sitting on the stretcher, 11:15.\n\nCOMPARISON: None.\n\nFINDINGS:\n- Lungs: clear. No consolidation, edema or effusion. No pneumothorax.\n- Volumes: small. Seven posterior ribs show above the right diaphragm. The vessels at both bases are crowded.\n- Diaphragms: both a little high, smooth.\n- Heart and mediastinum: normal for this technique.\n- Bones: no fracture.\n\nIMPRESSION:\n- No acute disease.\n- Low lung volumes, poor inspiratory effort.",
  "“Poor effort” is an opinion about him. The finding is that both diaphragms stand high. A good breath in shows nine or ten ribs. When the muscle that should pull the diaphragm down is weak, the film looks like this.",
  { when: "Day 0 · 11:40", abn: true, means: "A chest film answers questions about the lungs. In weakness of the breathing muscles the lungs are clear until late, and small volumes may be the only sign." }, ev("t_cxr_low_vol"));
text("cxr", "low",
  "TECHNIQUE: Frontal and lateral views, sitting on a stool, held by a technologist.\n\nCOMPARISON: Portable film of the same day, 11:15.\n\nFINDINGS:\n- Lungs: clear.\n- Volumes: small, as before, although he was coached twice. Seven posterior ribs.\n- Diaphragms: both high on the lateral view. No effusion.\n- Heart, mediastinum and ribs: normal.\n\nIMPRESSION: Clear lungs. Persistently low volumes on both sides.",
  "The second film, with coaching, has the same small volumes. So it was not a matter of effort.", { when: "Day 0 · 14:30", abn: true }, at(2, "Day 0 · 14:30"), ev("t_cxr_low_vol"));
text("cta-chest", "low",
  "TECHNIQUE: CT angiography of the chest, 70 mL iodinated contrast. He could not hold his breath and was flat for three minutes, breathing 32 a minute, with a nurse in the room.\n\nCOMPARISON: Chest film of today.\n\nFINDINGS:\n- Pulmonary arteries: no clot down to the segmental branches. The smaller ones are blurred by breathing.\n- Heart: normal, no strain on the right side.\n- Aorta: normal caliber, no dissection.\n- Lungs: thin bands of collapse at both bases. Both diaphragms stand high.\n- No enlarged lymph nodes, no mass behind the breastbone.\n\nIMPRESSION:\n- No pulmonary embolism.\n- Low lung volumes with collapse at both bases.",
  "The D-dimer had already answered this. It cost him three minutes on his back at 32 breaths a minute, and contrast for his kidneys on the day they may be needed. The one useful line is the last.", at(2, "Day 0 · 15:05"), { abn: false }, ev("t_cxr_low_vol"),
  caution("Radiology asks: Wells score 1.5 and a D-dimer of 0.31, and he cannot lie flat. Do you still want it?"));
text("ct-chest", "low", "TECHNIQUE: CT of the chest without contrast, three minutes flat.\n\nFINDINGS:\n- Lungs: clear apart from thin bands of collapse at both bases.\n- Both diaphragms stand high.\n- No mass behind the breastbone, no enlarged lymph nodes, no effusion.\n\nIMPRESSION: Low lung volumes with collapse at both bases. No lung disease.",
  "It shows that the lungs are healthy and small. The stethoscope and the plain film had said so.", at(2, "Day 0 · 15:05"), { abn: true }, ev("t_cxr_low_vol"));
text("ct-chest-w", "low", "TECHNIQUE: CT of the chest with contrast, three minutes flat.\n\nFINDINGS:\n- No mass in the anterior mediastinum. Normal fat in the place of the thymus.\n- Lungs: thin bands of collapse at both bases, both diaphragms high.\n- No enlarged lymph nodes.\n\nIMPRESSION: No thymoma. Low lung volumes.",
  "The search for a thymoma follows a diagnosis of myasthenia. He has no sign of it.", at(2, "Day 0 · 15:10"), { abn: true }, ev("t_cxr_low_vol"));
text("cta-aorta", "low", "TECHNIQUE: CT angiography from the neck to the groins, 90 mL iodinated contrast.\n\nFINDINGS:\n- Aorta: normal from the root to the bifurcation. No dissection, no aneurysm, no clot.\n- Iliac and femoral arteries: open on both sides.\n- Origins of the arteries to the cord: visible at T9 to L2.\n- Lung bases: thin bands of collapse. Both diaphragms high.\n- Abdominal organs: normal.\n\nIMPRESSION: Normal aorta and leg arteries.",
  "Pain between the shoulder blades and weak legs should make you think of the aorta once. A blocked aorta paralyzed eight of 29 patients in one series[@Crawford2014], but their legs were cold, pale and without pulses. His pulses are strong and his arms are weak too.", at(2, "Day 0 · 15:10"));
norm("ct-ap", "low", "Normal. He has no belly pain, and no organ in the abdomen takes the reflexes away.", at(2, "Day 0 · 15:10"));
text("ct-cap", "low", "TECHNIQUE: CT of the chest, abdomen and pelvis with contrast.\n\nFINDINGS:\n- No mass, no enlarged lymph nodes, no free fluid.\n- Lung bases: thin bands of collapse. Both diaphragms high.\n- Bladder: moderately full.\n\nIMPRESSION: No tumor. Low lung volumes.",
  "A search for cancer belongs to a neuropathy that builds up over weeks. This took four days.", at(2, "Day 0 · 15:15"));

/* ---------- bones, belly, veins, diaphragm */
text("ct-l", "low", "TECHNIQUE: CT of the lumbar spine without contrast.\n\nFINDINGS:\n- No fracture, normal alignment.\n- L4–L5: mild disc bulge. No bony narrowing.\n- Roots cannot be judged on CT.\n\nIMPRESSION: No fracture. Mild disc bulge at L4–L5, as on the MRI.", "It repeats the MRI with less detail and more radiation.", at(2, "Day 0 · 14:40"));
norm("ct-c", "low", "Normal bones. He did not fall on his neck, and CT does not show the cord.", at(2, "Day 0 · 14:40"));
norm("ct-t", "low", "Normal bones. CT does not show the cord.", at(2, "Day 0 · 14:40"));
norm("xr-l", "low", "Normal for his age. Bones do not explain lost reflexes.", at(2, "Day 0 · 14:30"));
norm("xr-c", "low", "Normal. Bones do not explain lost reflexes.", at(2, "Day 0 · 14:30"));
text("kub", "reasonable", "TECHNIQUE: One view, lying on his back, in bed.\n\nCOMPARISON: None.\n\nFINDINGS:\n- Gas in the small and large bowel down to the rectum. Small bowel up to 3.2 cm, colon up to 6.5 cm.\n- Stool in the right colon.\n- No free air on this lying view.\n- Tip of the feeding tube in the stomach.\n\nIMPRESSION: Mild ileus. No sign of an obstruction.",
  "Day 4: a distended belly with few sounds. The feeds were stopped for 12 hours, he got a suppository, and it was over the next day. Look for the drugs first: opioids slow the gut more than his nerves do.", at(3, "Day 4 · 09:40"),
  { abn: true, means: "Ileus occurred in 17 of 114 people with a severe acute immune neuropathy (15%). In 12 of them lying still, opioids or an earlier operation on the belly could explain it[@Burns2001]." });
norm("us-dvt", "low", "No clot. Both calves measure 36 cm and the D-dimer is low. From tonight prevention matters more than searching.", at(2, "Day 0 · 16:15"));
norm("vq", "low", "No clot. The D-dimer had already answered this.", at(3, "Day 1 · 10:00"));
rows("us-diaphragm", "reasonable", [["Thickness at rest, right and left", "2.0 mm and 2.0 mm", "> 1.5"], ["Thickening fraction, right and left", "19% and 18%", "> 20", "L"], ["Movement on a deep breath, right and left", "2.1 cm and 2.0 cm", "> 3.5", "L"], ["Paradoxical movement on sniffing", "None", "None"]],
  "The muscle is there and barely pulls, equally on both sides. It turns “poor effort” into a measurement, at the bedside and sitting. It does not replace the vital capacity, which can be repeated every four hours by one person.", at(2, "Day 0 · 16:20"),
  { text: "IMPRESSION: Weak contraction of both halves of the diaphragm. No paralysis." }, ev("t_diaphragm_weak"));
none("sniff", "low", "Not done. The slot in fluoroscopy was Monday at 08:00, standing. Since Saturday he has been on a ventilator.", "A bedside ultrasound shows the same thing without radiation and without waiting.", MON);

/* ---------- near neighbours that someone may reach for */
norm("bx-lung", "low", "Not done. There is no mass and no node to put a needle into. The shadow of Day 8 is a pneumonia and the culture named the germ.", at(4, "Day 9 · 10:00"));
norm("mri-abd", "low", "Normal. The slow bowel of Day 4 is a sick gut nerve, not a blockage. A film and a suppository answered it.", at(3, "Day 4 · 14:00"));
norm("us-abd", "low", "Normal liver, spleen and bile ducts. Nothing in the belly explains lost reflexes.", at(3, "Day 4 · 12:00"));
norm("mri-pelvis", "low", "Normal. The roots outside the spine are better seen on the plexus study, which was itself a luxury.", at(3, "Day 6 · 16:00"));
none("us-pelvis", "low", "Not done. The study looks at the ovaries and the uterus.", "A click away from the bladder scan in the order list, and the wrong click. The bladder scan is the test that mattered here.", at(3, "Day 1 · 10:00"));
norm("mrv-pelvis", "low", "Normal pelvic veins. It belongs to a search for a clot that the D-dimer and the normal leg ultrasound have already ended.", at(3, "Day 2 · 12:00"));
norm("us-dvt-arm", "low", "Normal arm veins. He has no central line and no swollen arm.", at(3, "Day 2 · 12:00"));
norm("bx-skin", "low", "There is no rash to biopsy, and a punch biopsy says nothing about the roots. It counts the small fibers in the skin, which are not the problem here.", W2);
norm("bx-fat", "low", "Amyloid neuropathy takes years and comes with a heart and a kidney that are also ill. Nothing here asks for a fat pad.", W2);
norm("bx-node", "low", "Not done. There is no enlarged node on any scan, so nothing to take out.", W2);
norm("bx-marrow", "low", "It belongs to a neuropathy with an abnormal protein in the blood, and his protein study is normal.", W2);
norm("bx-lip", "low", "A test for Sjögren disease, which numbs people over months and leaves their strength alone. Not this week, and not this illness.", W2);
norm("bx-liver", "low", "Not done. His liver tests are normal, and no liver disease paralyzes a man in four days.", W2);

/* =====================================================================================================================
   9. At the bedside
   ===================================================================================================================== */
rows("orthostatics", "core", [["Lying, 5 min", "164/98 mm Hg, 118 bpm", "", "A"], ["Sitting, 1 min", "118/70 mm Hg, 126 bpm", "Fall < 20 systolic, < 10 diastolic", "A"], ["Sitting, 3 min", "124/74 mm Hg, 124 bpm", "Fall < 20 systolic, < 10 diastolic", "A"], ["Standing", "Not possible, he cannot stand alone"], ["Symptoms", "Vision gray. Laid back after 3 minutes", "None", "A"]],
  "High when lying, 46 mm Hg lower when sitting, and the pulse answers with 8 beats. That is 0.17 beats for each mm Hg. Fear raises the pressure in every position. The ambulance crew had seen the same fall at 09:58 and written it down.",
  { when: "Day 0 · 13:50", means: "When volume is missing the heart speeds up. When the nerves fail it hardly does. In 402 people with a fall of pressure, less than 0.5 beats per mm Hg pointed to the nerves with 91% sensitivity and 88% specificity[@Norcliffe2018]. The cut-off comes from Parkinson disease and its relatives and is borrowed here." }, ev("e_bp_orthostatic", "e_tachy"));
none("stand-10", "low", "Not done. He does not leave a chair in three tries.", "Sitting for three minutes gave the answer.", NOW);
none("tilt", "low", "Not done. The table is in the autonomic laboratory on another floor, and he would hang in straps for 45 minutes with half of his breath.", "You had the answer after one minute on the edge of the stretcher: a fall of 46 mm Hg.", NOW);
rows("bp-arms", "reasonable", [["Right arm", "164/98 mm Hg"], ["Left arm", "160/96 mm Hg", "Difference < 15 mm Hg systolic"], ["Pulses at the groins, knees and feet", "Strong and equal"]],
  "Equal arms and strong pulses in the feet, in two minutes. Pain between the shoulder blades with weak legs should make everyone think of the aorta once.", NOW);
rows("fvc-nif", "core", [["Vital capacity", "2.5 L", "About 5 L for his age and height", "L"], ["Vital capacity by weight", "35 mL/kg", "60–70", "L"], ["Maximal inspiratory pressure", "48 cm H₂O (NIF −48)", "> 80", "L"], ["Maximal expiratory pressure", "62 cm H₂O", "> 80", "L"], ["Breath count, same minute", "19", "25 or more", "L"], ["Technique", "Sitting, best of three within 5%, lips held closed by the therapist"]],
  "The number that turns the case. 2.5 liters sounds like a lot and is half of what a man of his size should have. 35 mL/kg is still above the line of 20, so nobody reaches for a tube. But nobody sends him home either. The next number, at 16:45, will say more than this one.",
  at(1, "Day 0 · 14:00"), { syn: "vital capacity negative inspiratory force mip mep maximal inspiratory pressure maximal expiratory pressure respiratory muscle strength neuromuscular bedside spirometry breathing test pulmonary function" }, { means: "In weakness of this kind three lines mark the way to a ventilator: vital capacity below 20 mL/kg, inspiratory pressure weaker than 30, expiratory pressure below 40 cm H₂O, or a fall of more than 30% in any of them[@Lawn2001]. In 196 adults a vital capacity below 60% of predicted nearly tripled the odds of a ventilator (odds ratio 2.86)[@Sharshar2003]. A weak face gives false low values because the lips leak. The saturation is no substitute." }, ev("t_vc_low"));
rows("breath-count", "core", [["First try", "19", "25 or more", "L"], ["Second try", "18", "25 or more", "L"], ["Third try", "19", "25 or more", "L"], ["How", "Full breath in, then counting aloud, two numbers a second"]],
  "It needs a watch and one minute, and anyone on any floor can repeat it. His 19 says that a ventilator is likely. Under 15 would mean tonight.", NOW,
  { means: "A count of 25 or more suggests normal breathing muscles, a proposal from 31 people with myasthenia[@Elsheikh2016]. In an acute immune neuropathy 19 or fewer predicts a ventilator, and under 15 is a sign of imminent failure[@Leonhard2019]; in 94 people a count of 5 meant that the ventilator was needed, with 91% sensitivity and 95% specificity[@Kalita2020]. The trend in one person counts more than one value." }, ev("e_sbc_le19"));
rows("swallow-screen", "core", [["Three sips of water", "Cough on the third sip, then a wet voice", "No cough, clear voice", "A"], ["Glass of water", "Not tried", "90 mL without stopping"], ["Result", "Failed: nothing by mouth", "Passed", "A"]],
  "It takes two minutes and changes every order by mouth: no food, no water, no tablets. At 11:05 he had swallowed a tablet with one sip, and nobody noticed anything.", { when: "Day 0 · 14:05" }, ev("e_bulbar_weak"));
none("ice-pack", "low", "Not done. His lids are 10 mm open on both sides and stay so for a minute of looking up. There is no droop to cool.", "The test needs a drooping lid.", NOW);
text("neostig-test", "harm", "Neostigmine 1.5 mg into the muscle, with atropine 0.6 mg.\n\nAFTER 30 MINUTES: Strength the same in every muscle. The pulse fell from 118 to 54, with one pause of 4 seconds. Saliva pooled in his throat and had to be suctioned. The pulse was back above 100 after an hour." + BACK,
  "He has no droop and nothing that tires and recovers, so there is nothing to measure. The drug works on the nerve that steers the heart, and his does not work properly.", NOW,
  stop("Pharmacy: neostigmine slows the heart and floods the throat with saliva. Can he swallow it? And which muscle would you measure before and after?"));
norm("moca", "low", "28 of 30, with the pen held in a weak hand. His mind is clear.", { when: "Day 0 · 14:20" });
rows("cam", "reasonable", [["Acute change", "No", "No"], ["Inattention", "No: raises his eyes at every A in a list of ten letters", "No"], ["Disorganized thinking", "No: four of four questions right, by eye movements", "No"], ["Altered alertness", "No", "No"], ["Result", "Negative for delirium", "Negative"]],
  "At 03:15 he had spelled FREEZER DOOR. It was a dream, and he knew it. A paralyzed man who cannot speak is easily called confused. Ask questions that eyes can answer.", at(3, "Day 4 · 09:00"));
rows("capacity", "reasonable", [["Understands", "Says back in his own words: the breathing muscles are failing, a machine can do the work"], ["Weighs", "“If it comes out again.” Asks what happens if it does not"], ["Chooses", "Yes to the tube, yes to a tracheostomy if it takes longer"], ["Stays with it", "The same answer an hour later"], ["Speaks for him later", "His wife Naomi"]],
  "He is frightened and he has capacity. Do this while he can still talk. Two hours later he answers with his eyes.", at(3, "Day 1 · 09:55"));

/* =====================================================================================================================
   10. Nerve conduction, EMG and related tests
   ===================================================================================================================== */
const NCS_TEXT = "MOTOR NERVES:\n- Median: distal latency 6.4 ms (up to 4.5). 5.2 mV at the wrist, 2.4 mV at the elbow, a fall of 54%. 44 m/s (from 49).\n- Ulnar: 4.3 ms (3.7). 6.8, 5.9 and 5.4 mV (from 7.9). 50 m/s in the forearm, 42 m/s across the elbow.\n- Fibular: 8.1 ms (6.5). 2.6 mV at the ankle, 1.1 mV below the knee, a fall of 58%. 34 m/s (from 38).\n- Tibial: 7.2 ms (6.1). 6.1 and 4.0 mV. 37 m/s (from 39).\n- Responses are spread out after stimulation higher up.\n\nLATE RESPONSES: F waves absent in all four nerves. H reflexes absent on both sides.\n\nSENSORY NERVES: Median 5 µV (from 11), ulnar 7 µV (10), radial 18 µV (7), sural 14 µV (4). The hand nerves are abnormal, the sural nerve is normal.\n\n";
const NCS_EV = ev("t_h_reflex_absent", "t_f_wave_abnormal", "t_demyelinating_features", "t_sural_sparing", "t_snap_reduced_upper", "t_cmap_kept");
const NCS_MEANS = { means: "Long distal latencies, spread-out responses and block mean damaged insulation; small responses everywhere mean lost axons. Early in an acute immune neuropathy of the roots the H reflex was absent in 97% and the F waves abnormal in 84% of 31 patients, but a definite diagnosis was possible in only 55%, seldom before the fifth day[@Gordon2001]. A normal sural nerve beside abnormal hand nerves is the most specific sign for the demyelinating form[@Derksen2014], and it is often missing[@Hiew2016]. Two sets of criteria disagree in about a third of studies[@Arends2024], and in 37.8% the subtype changed when the study was repeated[@Arends2026]. With modified criteria a single study classified the subtype as well as serial studies did, and showed the same shift from demyelinating to axonal in about a fifth of patients[@Rajabally2015]. The type does not change the treatment." };
text("ncs-emg", "reasonable",
  "CLINICAL QUESTION: Symmetric weakness for five days, reflexes gone. Root and nerve, junction, or muscle?\n\nTECHNIQUE: At the bedside in the ICU, skin 33 °C, right side. Adult limits in brackets.\n\n" + NCS_TEXT + "NEEDLE: Deltoid, first dorsal interosseous, vastus lateralis, tibialis anterior and gastrocnemius. No fibrillations, no fasciculations. Few motor units, of normal shape, firing fast.\n\nIMPRESSION:\n- Acute neuropathy of the nerves and their roots on both sides, motor more than sensory, with slow conduction and partial block. The insulation is damaged: demyelinating by the Hadden criteria, a published set of limits for this kind of study.\n- The axons still answer at the wrist and the ankle.\n- No fibrillations, and none are expected before the second or third week.\n- No sign of a disease of the junction or of muscle.",
  "Day 5 of the weakness is a good day for it, and Monday was the first day it could be done. It agrees with the hammer: the long loop through the roots is broken. It also shows what the breathing had shown first: a fibular ratio of 42% with half of the vital capacity. In 154 patients the risk of a ventilator was under 2.5% only when both were better than 55.6% and 81%[@Durand2006].",
  at(3, "Day 3 · 10:00"), { abn: true, look: true, trace: { type: "ncs", opts: { preset: "gbs-early" } }, figure: { anim: "trace", opts: { type: "emg-table", rows: [["R deltoid", "0", "0", "reduced"], ["R first dorsal interosseous", "0", "0", "reduced"], ["R vastus lateralis", "0", "0", "reduced"], ["R tibialis anterior", "0", "0", "reduced, 1 to 2 units"], ["R gastrocnemius", "0", "0", "reduced"]] } } }, NCS_MEANS, NCS_EV);
text("ncs", "reasonable",
  "CLINICAL QUESTION: Symmetric weakness for five days, reflexes gone.\n\nTECHNIQUE: At the bedside in the ICU, skin 33 °C, right side, H reflexes on both sides. Adult limits in brackets.\n\n" + NCS_TEXT + "IMPRESSION:\n- Acute neuropathy of the nerves and their roots, motor more than sensory, with slow conduction and partial block (demyelinating by the Hadden criteria).\n- The axons still answer at the wrist and the ankle.",
  "The part of the study that carries the information. The needle adds little in the first two weeks, because muscle needs that long to show that it has lost its nerve.",
  at(3, "Day 3 · 10:00"), { abn: true, look: true, trace: { type: "ncs", opts: { preset: "gbs-early" } } }, NCS_MEANS, NCS_EV);
extra("ncs-day0", "neph", "img", "Nerve conduction studies tonight, STAT", "2 h", { cpt: ["95910"], med: 184.71, chg: 621.11, basis: "95910" }, "emg nerve conduction tonight stat now emergency ncs", {
  interp: { read: "Shocks to nerves measure speed and size of the response. In the first days only the long loops through the roots are affected." } });
text("ncs-day0", "timing",
  "CLINICAL QUESTION: Leg weakness for two days, reflexes absent.\n\nTECHNIQUE: In the emergency department, skin 32 °C, right side, H reflexes on both sides. Adult limits in brackets.\n\nMOTOR NERVES:\n- Distal latencies at the upper limit: median 4.4 ms (4.5), ulnar 3.6 (3.7), fibular 6.2 (6.5), tibial 5.9 (6.1).\n- Amplitudes normal: median 8.9 mV, ulnar 9.4, fibular 4.1, tibial 9.6. No block, no spread.\n- Velocities normal.\n\nLATE RESPONSES: H reflexes absent on both sides. Tibial F waves absent, the other F waves slightly late.\n\nSENSORY NERVES: Normal in the hands and the calf.\n\nIMPRESSION:\n- Not diagnostic. The missing H reflexes and tibial F waves fit an early disease of the roots, and also cold legs, pressure on the S1 roots or a cord in shock.\n- Repeat in 5 to 7 days.",
  "Two hours and a technologist called back on a Friday, for half an answer. The missing H reflex is his missing ankle jerk, drawn by a machine. The study is worth its time from day 5 of the weakness on.", at(2, "Day 0 · 16:40"),
  { abn: true, means: "In the first days of an acute immune neuropathy of the roots the H reflex was absent in 97% of 31 patients, yet only 55% had a definite diagnosis, seldom before the fifth day[@Gordon2001]. Missing H reflexes on both sides were the most frequent early abnormality in a second series as well[@Rasera2021]. An early study that is not diagnostic must not delay treatment.",
    trace: { type: "ncs", opts: { motor: [{ nerve: "Median", side: "R", sites: [["Wrist", 4.4, 8.9, 5.9], ["Elbow", 8.6, 8.2, 6.2, 230]], f: 32.9 }, { nerve: "Ulnar", side: "R", sites: [["Wrist", 3.6, 9.4, 5.9], ["Below elbow", 7.4, 9.0, 6.1, 215], ["Above elbow", 9.5, 8.8, 6.2, 105]], f: 32.6 }, { nerve: "Fibular", side: "R", sites: [["Ankle", 6.2, 4.1, 6.2], ["Below knee", 14.2, 3.7, 6.6, 330]], f: 62.4 }, { nerve: "Tibial", side: "R", sites: [["Ankle", 5.9, 9.6, 6.4], ["Knee", 15.6, 7.9, 7.2, 400]], f: "absent" }], sensory: [["Median", "R", 3.7, 24], ["Ulnar", "R", 3.7, 19], ["Radial", "R", 2.5, 26], ["Sural", "R", 3.8, 15]], h: [["R", null], ["L", null]] } } }, ev("t_h_reflex_absent", "t_ncs_day0_nondiag"));
extra("emg-outpt", "neph", "img", "Nerve conduction studies and EMG, outpatient, next free slot (Tuesday 14:30)", "4 days", { cpt: ["95886", "95910"], med: 384.45, chg: 1211.47, basis: "2 x 95886; 95910" }, "outpatient emg referral clinic nerve conduction tuesday", {
  interp: { read: "A place on the list of the outpatient laboratory.", means: "Right for a numb hand or a slow neuropathy. A person whose weakness is two days old and growing needs a bed, not a slot." } });
none("emg-outpt", "timing", "Not done. The slot was on Tuesday at 14:30, and nobody came. At that hour he was in neuro ICU bed 6, on the ventilator for the fourth day, answering with his eyes. Two days earlier his heart had stopped for six seconds.",
  "This is what the page asked for. The test was a good idea and the date was the danger: the breathing failed 22 hours after the page.", at(3, "Day 4 · 14:30"));
rows("rns", "low", [["Right ulnar (abductor digiti minimi), 3 Hz", "2% decrement", "< 10%"], ["Right accessory (trapezius), 3 Hz", "3% decrement", "< 10%"], ["Right facial (nasalis), 3 Hz", "4% decrement", "< 10%"], ["Median, 30 Hz for 1 s", "No increment", "< 60–100%"]],
  "The junction passes on every impulse that reaches it. No myasthenia, no botulism, no Lambert-Eaton syndrome.", at(3, "Day 3 · 11:00"), { text: "IMPRESSION: Normal repetitive stimulation.", trace: { type: "rns", opts: { rate: 3, dec: 3, amp: 5.6, muscle: "Right trapezius" } } }, ev("t_rns_normal"));
rows("sfemg", "low", [["Mean jitter, extensor digitorum", "44 µs", "< 36", "H"], ["Pairs with increased jitter", "5 of 20", "≤ 1", "H"], ["Blocking", "None", "None"]],
  "A trap: the result can be misread as myasthenia. Any fresh damage to nerve endings makes the timing uneven. The test is sensitive for the junction and specific for nothing.", at(3, "Day 5 · 14:00"), { text: "IMPRESSION: Mildly increased jitter without blocking. Not specific. It must be read together with the nerve conduction studies." });
rows("blink", "low", [["R1, right and left", "17.2 ms and 17.6 ms", "< 13", "H"], ["R2 same side, right and left", "48 ms and 49 ms", "< 41", "H"], ["R2 opposite side, right and left", "49 ms and 48 ms", "< 44", "H"], ["Facial nerve response, right and left", "1.1 mV and 1.0 mV", "> 1.0"]],
  "Late on both sides: the facial nerves are slow, and so the lashes stay in sight. The bedside test took five seconds.", at(3, "Day 3 · 11:20"),
  { text: "IMPRESSION: Slow conduction in both facial nerves.", trace: { type: "blink", opts: { pattern: "polyneuropathy" } }, means: "Late or missing blink reflexes were frequent in 38 people with an acute immune neuropathy studied within ten days, often before the limb studies met any criteria[@Vucic2004]." }, ev("t_blink_slow"));
rows("phrenic", "low", [["Phrenic latency, right and left", "11.8 ms and 12.1 ms", "< 8.0", "H"], ["Diaphragm response, right and left", "0.18 mV and 0.17 mV", "> 0.3", "L"], ["Diaphragm needle EMG", "No fibrillations. Few units, firing fast", "", "A"]],
  "It shows on Day 3 why he needed the ventilator on Day 1. As a warning it comes too late here, and the vital capacity costs nothing.", at(3, "Day 3 · 11:40"),
  { text: "IMPRESSION: Slow and small responses of both phrenic nerves.", means: "In 40 people with an acute immune neuropathy studied within three days of admission the diaphragm response was abnormal in 83%, and its size went along with the need for a ventilator[@Zifko1996]." }, ev("t_diaphragm_weak"));
rows("ssep", "low", [["Erb point N9, right and left", "12.9 ms and 13.0 ms", "< 11.5", "H"], ["Median N20, right and left", "23.6 ms and 23.8 ms", "< 22", "H"], ["Central conduction time, right and left", "5.9 ms and 6.0 ms", "< 7.0"], ["Tibial P37", "Not obtained on either side", "< 45", "A"]],
  "The delay lies between the wrist and the shoulder, and the cord and the brain pass the signal on at normal speed. A clean way to say: nerve, not cord.", at(3, "Day 4 · 15:00"), { text: "IMPRESSION: Slow peripheral conduction. Normal central conduction from the neck to the cortex." }, ev("t_central_normal"));
rows("mep", "low", [["Central motor conduction, arms", "6.6 ms right, 6.7 ms left", "< 8.5"], ["Central motor conduction, legs", "13.6 ms right, 13.8 ms left", "< 17"], ["Root to muscle, arms", "18.4 ms right, 18.6 ms left", "< 15", "H"]],
  "The way from the brain through the cord is normal. The rest of the way is slow.", at(3, "Day 4 · 15:30"), { text: "IMPRESSION: Normal central motor conduction. Slow conduction outside the cord." }, ev("t_central_normal"));
none("long-ex", "low", "Not done. The test needs five minutes of full effort of one hand and 45 minutes of recording. His hand is weak, and his potassium was 4.1 during the weakness.", "It is a test for people who are well between attacks[@Statland2018].", at(3, "Day 3 · 12:00"));
none("autonomic", "low", "Not done. The laboratory is five minutes away for people who can walk.", "The bedside had answered: a fall of 46 mm Hg on sitting, and a pulse that does not move with slow breathing.", at(3, "Day 3 · 12:00"));
none("tst", "low", "Not done. He would be rolled into a cabinet at 45 °C, on a ventilator.", "The back of your hand is enough: forehead and trunk drenched, feet dry.", at(3, "Day 3 · 12:00"));
norm("bx-skin-nerve", "low", "Normal. It counts the thinnest fibers. His thick ones are ill: vibration is lost, pin and cold are nearly intact.", W2);
norm("eeg", "low", "Normal. He is awake, clear and paralyzed. That is a problem of the wires to the muscles, not of the brain.", SAT);

/* =====================================================================================================================
   11. Heart, lungs, sleep, bladder
   ===================================================================================================================== */
text("tte", "reasonable", "TECHNIQUE: Transthoracic echocardiogram at the bedside, 45 minutes after the pause. No bubble study.\n\nFINDINGS:\n- Left ventricle: normal size and thickness. Ejection fraction 62%. All segments move, the apex included.\n- Right ventricle: normal size and function, no strain.\n- Valves: no stenosis, trace of tricuspid regurgitation.\n- Pericardium: no effusion.\n- Inferior vena cava: 1.7 cm.\n- Rhythm during the study: sinus, 110 a minute.\n\nIMPRESSION: Normal heart. No stress cardiomyopathy.",
  "After a pause of six seconds you want to know that the heart itself is healthy. It is. The fault lies in the nerves that steer it.", at(3, "Day 2 · 15:05"),
  { means: "The storm of stress hormones can stun the heart muscle (takotsubo). Eight people with an acute immune neuropathy who had it were older (median 76.5 years), and five of them needed a ventilator[@Terayama2024]." });
rows("holter", "low", [["Rhythm", "Sinus, average 114 bpm (range 62–138)", "", "H"], ["Longest pause", "6.0 s, Day 2 at 14:20, during suction", "< 2.0 s", "A"], ["Beat-to-beat variation (SDNN)", "21 ms", "> 100 ms", "L"], ["Atrial fibrillation", "None"], ["Premature beats", "Rare"]],
  "Two days of recording for what the bedside monitor showed at the moment it happened, with a nurse in the room.", at(3, "Day 4 · 16:00"), { text: "IMPRESSION: Fast sinus rhythm that hardly varies. One sinus pause with a trigger." }, ev("t_sinus_pause"));
none("ltm", "low", "Not started. He is on a monitor day and night, with somebody who reacts to it.", "Made for people at home who have rare spells.", at(3, "Day 3 · 09:00"));
none("ilr", "low", "Not done. Electrophysiology: one pause, one trigger, a healthy heart, and an illness that is expected to heal.", "A device for a question that already has its answer.", at(3, "Day 3 · 09:00"));
none("abpm", "low", "Not done. He has an arterial line that shows every beat.", "A cuff that measures every half hour would have missed all eight swings of the first week.", at(3, "Day 1 · 09:00"));
none("pft", "low", "Not done. The laboratory is two floors away, wants people to stand, and closes on Friday at 16:00. The respiratory therapist measured the same things at his bed at 14:00.",
  "What the laboratory can add is the comparison of sitting and lying. He has told you that himself: he cannot lie flat.", at(2, "Day 0 · 15:30"), { means: "A vital capacity that falls by more than 25% on lying down points to a weak diaphragm, with 79% sensitivity and 90% specificity in 24 people with nerve and muscle disease[@Fromageot2001]." });
rows("oxim-night", "low", [["Average oxygen saturation, 20:00 to 11:00", "98%", "≥ 92%"], ["Lowest value", "97%", "≥ 88%"], ["Time below 92%", "0 min", "< 5 min"], ["Vital capacity over the same hours", "2.1 L, then 1.1 L"]],
  "The most instructive normal result of the case. In these fifteen hours he lost half of his vital capacity, and the oximeter did not notice.", at(3, "Day 1 · 11:00"));
none("urodynamics", "low", "Not done. It takes a chair, an hour and an outpatient clinic. The bladder scan showed 380 mL and no urge: a bladder that does not contract.", "It would not change the plan: a catheter now, and a trial without it when he can sit.", at(3, "Day 2 · 10:00"));

/* =====================================================================================================================
   12. Tubes, lines and procedures
   ===================================================================================================================== */
text("intubation", "core", "INDICATION: Failing breathing muscles. Decided on rounds at 09:10 with a vital capacity of 1.3 L (18 mL/kg).\n\nLAST NUMBERS: At 11:00 vital capacity 1.1 L (15 mL/kg, down 56% in 21 hours), inspiratory pressure 28, expiratory pressure 33 cm H₂O, breath count 9, respirations 32, pCO₂ 44, saturation 97% on room air.\n\nPROCEDURE: At 11:22 head up 30 degrees, high-flow oxygen for 4 minutes. Etomidate 20 mg, rocuronium 80 mg. Video laryngoscope, first pass, tube size 8.0, 23 cm at the teeth, carbon dioxide on six breaths.\n\nCOURSE: Lowest saturation 98%. Pressure 92/54 once, phenylephrine 100 µg, 124/72. No pause.",
  "Done by plan, at noon, with the best team in the house and after a phone call to his daughter. On paper his gas was still normal at that moment. Too early has a price too: in a randomized trial of 50 people, ventilation from the start did not prevent pneumonia (40% against 36%), and nine of the 25 who waited never needed a machine[@Melone2020].",
  at(3, "Day 1 · 11:24"), caution("Anesthesia asks: what is his vital capacity, and which way is it going? If the tube has to go in, we want to do it by plan, by day and with a full team, not by surprise and not a day too early. Is it time?"), { means: "Guidance: the 20/30/40 rule, a fall of 30%, saliva that can no longer be swallowed[@Lawn2001 @Leonhard2019]. In one hospital 36 people with this illness were intubated by plan and seven in an emergency; the one whose breathing had stopped was left with brain damage[@Wijdicks2003]." });
text("vent", "core", "SETTINGS: Volume control from 11:30, 500 mL (7 mL per kg of ideal weight) x 14, PEEP 5, oxygen 40%, from 13:00 30%.\n\nBLOOD GAS: At 12:15 pH 7.41, pCO₂ 39, pO₂ 148.\n\nCOURSE: Own breaths back at 12:50. Awake from the evening on, with propofol off.",
  "His lungs are healthy, so the machine only has to move air. The work of the next weeks is to keep lungs, skin and mind intact until the muscles return.", at(3, "Day 1 · 11:30"),
  { means: "Ventilated patients with an acute immune neuropathy come off slowly. In 47 French units 64% needed a week or more from the first attempt, and 57% had a tracheostomy[@Thille2025]. Of 110 ventilated patients followed for years, hospital mortality was 5.5% and 53.8% reached a near-normal level of function[@Witsch2013]." });
text("trach", "reasonable", "Percutaneous, at the bedside in the ICU, 10:05 to 10:40. Rocuronium 30 mg, propofol, fentanyl 50 µg. Bronchoscope in the tube. Size 8 cuffed tube between the second and third ring. No bleeding, no pause, lowest saturation 95%.\n\nCOURSE: Tube out of the mouth. Speaking valve on Day 19, smaller tube on Day 33, out on Day 38.",
  "Nothing in arms, neck or breath had begun to return by Day 13. Without the tube in his mouth he can move his lips, taste, and speak six days later. He had agreed twice, an hour apart.", at(4, "Day 13 · 10:40"),
  { means: "In one series of 60 ventilated patients with this illness only 22% were free of the machine within three weeks, and 87% received a tracheostomy, at a median of 9 days[@Lawn1999]. Waiting two weeks is fair when strength is returning." });
text("bipap", "harm", "BiPAP 12 over 5 through a full face mask, oxygen 30%.\n\nFIRST HOUR: The numbers looked better. Respirations 24 to 18, pCO₂ 33 to 35. Everybody relaxed.\n\nTHIRD HOUR: Air leaked at both corners of his mouth, saliva ran under the mask, and he could not take it off. He coughed, vomited a little, and the saturation fell to 84%. He was intubated in a hurry, by whoever was there." + BACK,
  "A mask needs a face that seals, a throat that closes and hands that can pull it off. He has none of the three.", at(2, "Day 0 · 15:30"),
  caution("Respiratory therapy asks: his lips do not seal, and this morning his tea went the wrong way. How does he take the mask off if he vomits?"),
  { means: "The first two people with this illness who were treated with BiPAP looked better at once, and both needed an emergency intubation, one of them blue[@Wijdicks2006]. It helps in ALS and in some myasthenic crises, where the throat works." });
text("art-line", "reasonable", "Left radial artery, 19:10, first attempt, lidocaine 1%. Good wave.\n\nTHE FIRST EVENING: 172/102 at 19:20 while he was turned, 158/92 five minutes later. Every later swing is in the flowsheet “Arterial line”.",
  "The pressure falls by 46 mm Hg when he sits, and the drugs for a tube will lower it further. A cuff every 15 minutes misses both. It also saves him a needle for every blood gas.", at(3, "Day 0 · 19:10"),
  { abn: true, trace: { type: "bp", opts: { span: 30, base: { s: 158, d: 92, hr: 116 }, episodes: [{ t: 9, s: 172, d: 102, hr: 124, len: 6, label: "19:20, turned in bed" }] } } }, ev("t_bp_lability"));
none("central-line", "low", "Not done. Two good veins in the forearms, and nothing he gets needs a central vein.", "Immunoglobulin runs through a cannula in the arm. Every large line is a risk of infection and clots.", at(3, "Day 0 · 18:30"));
none("picc", "low", "Not done. Five infusions go through a cannula in the forearm.", "A long line in a paralyzed arm invites a clot.", at(3, "Day 1 · 09:00"));
none("dialysis-cath", "low", "Not done. It would be needed for plasma exchange, and the team chose immunoglobulin.", "This line is part of the price of plasma exchange. It is one reason why immunoglobulin was easier for him.", at(3, "Day 0 · 18:30"));
none("plex", "reasonable", "Not done, because immunoglobulin was ready first. The apheresis service: “We would have treated him gladly. It is one or the other. After immunoglobulin an exchange washes out what he was given.”",
  "An equal choice on paper. For him the line, the shifts of fluid with an unstable pressure and the later start spoke against it. In a hospital without immunoglobulin, or in someone who cannot have it, take the exchange.", at(2, "Day 0 · 16:30"),
  { means: "Plasma exchange was the first treatment shown to work in this illness: 64% more people improved by one grade at four weeks than with supportive care alone (risk ratio 1.64, 95% CI 1.37 to 1.96)[@Chevret2017]. Immunoglobulin is as good: the difference was 0.02 of a grade (95% CI −0.20 to 0.25) in 536 people[@Hughes2014]." });
extra("plex-after", "proc", "proc", "Plasma exchange after immunoglobulin, 5 exchanges", "First exchange within 1 day", { cpt: ["36514"], med: 3572.25, chg: 9177.3, basis: "5 x 36514" }, "plasmapheresis add on combination rescue after ivig", {
  minPhase: 3, interp: { read: "Taking out the plasma of someone who has just received immunoglobulin.", means: "One after the other has been tested. In 379 people with this illness the gain at four weeks was 0.9 grades with exchange, 0.8 with immunoglobulin and 1.1 with exchange followed by immunoglobulin: no real difference[@PSGBSTrial1997]. The reverse order has only been looked at in charts: no benefit, a longer stay and a higher cost[@OczkoWalker2010]. The guideline advises against both[@vanDoorn2023]." } });
none("plex-after", "low", "Not done. The apheresis service: “He has received 144 grams of immunoglobulin. We would throw most of it away, and we would do it to a man whose pressure drops when he is turned.”",
  "It feels like doing more. It takes out what you have just put in.", at(4, "Day 10 · 12:30"), caution("Apheresis asks: do you want us to wash out the immunoglobulin he got last week?"));
none("bx-nerve", "harm", "Not done. The neuromuscular team declined: “The nerve you would take is the one that works.”",
  "The sural nerve is his normal nerve. The biopsy leaves a numb, sometimes painful strip on the foot. It has a place when vasculitis or amyloid is likely.", at(3, "Day 4 · 11:00"), caution("Neuromuscular medicine asks: which disease do you expect to see? A biopsy answers vasculitis and amyloid. It does not answer a weakness that is a few days old."));
none("bx-muscle", "low", "Not done. CK 240, no swelling, no rash, and nerve studies that explain the weakness.", "Biopsy the muscle when the muscle is the suspect.", at(3, "Day 4 · 11:00"));
none("lami-decomp", "harm", "Not done. The surgeon looked at the scan, then tested his arms and his face, and went home.",
  "An operation on a disc that touches nothing. General anesthesia in the wrong week, with the wrong drugs, could have been the end.", at(2, "Day 0 · 15:45"), stop("Neurosurgery: the disc touches no root, and the ambulance sheet says that his hands are weak too. What should we decompress?"));
none("esi", "harm", "Not done. He was to lie on his belly for 20 minutes. He managed ten seconds, and the pain clinic sent him back.",
  "The needle would have gone to an ordinary bulge. Steroids do not help this kind of weakness either.", at(2, "Day 0 · 16:00"), stop("Pain medicine: sciatica does not take two people to lift a man off the toilet. Who has examined his arms?"));
text("ng-tube", "reasonable", "Placed at 12:40, while he was still asleep. Soft 10 French feeding tube, right nostril, position checked on a film. Taped to the cheek, away from the corner of the eye.",
  "He has not eaten since half a banana on Friday morning. The tube also carries gabapentin and the drugs for the bowel.", at(3, "Day 1 · 12:40"));
none("peg", "timing", "Not done. The swallow returned with the face and the neck. He eats soft food from Day 33.", "For people who will need it for months. Recovery was expected, so the soft tube in the nose was enough.", at(4, "Day 20 · 10:00"));
rows("fees", "reasonable", [["Pharynx and larynx", "Palate and pharynx move, weak closure of the vocal cords", "Normal movement", "A"], ["Thin liquid", "Reaches the vocal cords, not cleared", "Stays out of the airway", "A"], ["Puree", "Residue in the throat, cleared with two more swallows", "No residue", "A"]],
  "Day 21: he can practice with ice chips and puree beside the therapist, and the feeding tube stays. On Day 0 the cough on the third sip had been enough.", at(4, "Day 21 · 14:00"), { text: "IMPRESSION: Moderate weakness of the throat. Nothing by mouth except for practice. Repeat in ten days." }, ev("e_bulbar_weak"));
rows("mbs", "low", [["Oral phase", "Slow, small leak at the lips", "Normal", "A"], ["Thin liquid", "Enters the airway above the cords and is cleared", "Stays out of the airway", "A"], ["Puree and soft food", "Slight residue, safe", "No residue"]],
  "Day 32: safe for soft food and small sips, the day before his first meal. Rice, on request.", at(4, "Day 32 · 10:00"), { text: "IMPRESSION: Mild weakness of the throat. Soft food, small sips, sitting upright." }, ev("e_bulbar_weak"));
text("laryngoscopy", "low", "FINDINGS:\n- Saliva has pooled above the larynx and slips in without a cough.\n- Both vocal cords move and are equal. They close late and leave a gap of 2 mm.\n- No swelling, no mass.\n\nIMPRESSION: Weak closure and poor clearing of saliva. No obstruction.",
  "It shows why his voice is wet. The three sips of water had said the same on Friday.", at(3, "Day 1 · 08:30"), { abn: true }, ev("e_bulbar_weak"));
none("temp-pacer", "timing", "Not done. One pause, one trigger, back on its own. Pads stay on his chest and atropine lies at the bedside. Cardiology: one more pause above 3 seconds in spite of better suctioning, and the wire goes in the same day.",
  "Right to think of it, and right to write down what would trigger it.", at(3, "Day 2 · 16:00"));
none("pacer", "low", "Not done. Electrophysiology: the heart is healthy, conduction is normal, and the nerves are expected to recover.", "A device for life, for a problem of two weeks.", at(3, "Day 2 · 16:30"), caution("Electrophysiology asks: for which rhythm, and how long do you expect its cause to last?"));
none("ivc-filter", "low", "Not done. He gets enoxaparin and has no clot.", "Only for a proven clot in someone who cannot have a blood thinner.", at(3, "Day 1 · 09:00"));
none("blood-patch", "low", "Not done. The headache of Day 1 came with the infusion, was the same lying and sitting, and went with acetaminophen.", "A headache after immunoglobulin is common. A headache from the needle comes on sitting up.", at(3, "Day 1 · 15:00"));
text("bronch", "reasonable", "Through the breathing tube, 11:00, for fever and thick secretions.\n\nFINDINGS: Yellow secretions in the right lower lobe, cleared. No mass, no foreign body. Lavage of the right lower lobe sent.\n\nCOURSE: Saturation 95 to 98% on oxygen 60%. Pads on his chest, no pause.\n\nLAVAGE: Staphylococcus aureus, sensitive to methicillin.",
  "It clears the plug and gives a clean sample. A simple aspirate through the tube would have found the same germ.", at(4, "Day 8 · 11:20"), { abn: true });

/* =====================================================================================================================
   13. Consults. Colleagues answer as they do in life: most help, some decline, a few are wrong. The interpretation says which
   ===================================================================================================================== */
/* ---------- the calls that move the case */
cons("c-nicu", "core", "attending", "I have one bed and I can hold it until 17:00.\nIt is not the 2.5 liters that worries me. He cannot bury his lashes, he holds his head up for 12 seconds, and he coughs on water. Repeat the vital capacity at 16:45, same therapist, and tell me what his pressure does when he sits.\nUntil then: monitor, a nurse who can see him, nothing by mouth, and no sedative from anybody. If he comes, he comes awake and sitting up. Call me at any time if he falls below 1.75 L or can no longer swallow his saliva.",
  "The most useful call of the afternoon, and it came with a deadline. The published reasons for intensive care are fast progression, a weak throat or a falling vital capacity, and an unstable pressure[@Leonhard2019]. One is enough. Count his.", at(2, "Day 0 · 14:45"));
cons("c-resp", "core", "respiratory therapist", "Sitting: 2.5 liters, 48 in, 62 out, best of three. I held his lips with two fingers, because without that he loses half a liter through the corners. Please write down who measured and how, or the next number means nothing.\nHe does not give up. He runs out. Flat on his back he asked to sit up after 40 seconds.\nI am here until 19:00. I will do it again at 16:45, and I have told the night therapist his name.",
  "Ask the same person to measure, in the same position. A change of technique can look like a change of strength.", at(1, "Day 0 · 14:05"), ev("t_vc_low"));
cons("c-anes", "core", "attending", "Thank you for calling while there is still time.\nThe mouth opens well, Mallampati 2, the neck is supple: the airway itself is easy. The rest is not. His stomach is slow, his heart does not answer, and his pressure falls by a quarter when he sits.\nI want to do this by day, head up, with an arterial line running, and with phenylephrine and atropine in the syringe. Rocuronium. The succinylcholine leaves the cart now, normal potassium or not.\nMy line is 20 mL per kilogram, not 10. Above it, call me with every number that falls. Below it we go the same day, with a full team.",
  "Told at 20:15 about a patient who might need them, they came at 11 the next morning with everything ready. In an emergency they would have used the standard drawer, and the wrong drug is in it.", at(3, "Day 0 · 20:15"), { now: "Told in the evening about a patient who might need them, they can plan. In an emergency they reach for the standard drawer, and the wrong drug is in it." });
cons("c-neuromusc", "reasonable", "attending", "Up from the feet, equal on both sides, no reflexes, face and neck involved, day 2 of the weakness. I agree with you: roots and nerves. Reflexes that stay normal are the usual reason this picture is missed, in up to a tenth of patients[@Wakerley2015]; his are gone, which makes it easy.\nI could do nerve studies tonight, and you would get half an answer. Give me Monday. On day 5 of the weakness the study will say something, and it will not change what you do tonight.\nTreat on the examination. And freeze a tube of serum now, before he gets any immunoglobulin. If nothing has begun to recover in ten days, we will want it.",
  "The frozen tube costs nothing on Friday and cannot be replaced on Saturday.", at(2, "Day 0 · 15:05"));
cons("c-pharm", "core", "clinical pharmacist", "Four things.\n1. Immunoglobulin 0.4 g/kg is 28.8 g a day at 72 kg, 288 mL, five days. From the signed order to the bag at the bed takes us three hours. Sign before six, and the first drop falls at 21:00. Please tell the night nurse.\n2. Naproxen stays off. His kidneys have a week of protein ahead of them.\n3. Lorazepam and cyclobenzaprine stay off. He cannot afford a sedative, and cyclobenzaprine is a close relative of the tricyclics: it speeds the pulse and holds back urine.\n4. I have put a hard stop on succinylcholine in his record.",
  "They know how long things take. The order was signed at 17:50 and the bag was there at 20:40. An hour lost over the bed is an hour later for the treatment.", at(3, "Day 0 · 17:45"));
cons("c-cards", "reasonable", "attending", "Asked about a pause of 6 seconds at 14:20. The pressure went up to 190/110 with the suction catheter, the pulse to 136, and then the sinus node stopped. P waves and QRS vanished together, so this is not a block. It came back on its own.\nThe heart is healthy: ejection fraction 62%, normal QTc, troponin 9. The nerves that steer it are not.\nNo pacemaker. Pads on his chest, atropine at the bedside, 100% oxygen before each suction, one pass, under 10 seconds. Glycopyrrolate before it for two days. One more pause above 3 seconds, and we place a wire the same day.\nPlease do not treat the pulse of 120.",
  "They answered the question and removed the trigger. In an older series 11 of 33 ventilated patients with this illness had serious rhythm trouble, and seven of them died[@Winer1988].", at(3, "Day 2 · 15:30"), ev("t_sinus_pause"), { trace: { type: "telemetry", opts: { time: "Day 2 · 14:20, during tracheal suction", segments: [
    { rhythm: "sinus", rate: 136, dur: 40 }, { rhythm: "pause", dur: 6 }, { rhythm: "sinus", rate: 62, dur: 10 }, { rhythm: "sinus", rate: 104, dur: 34 }] } } });

/* ---------- colleagues who see something that others missed */
cons("c-pt", "reasonable", "physical therapist", "I was asked to clear him for home. I cannot.\nThree tries from a chair with crossed arms, and he does not leave the seat. With one person holding him he walked ten meters: both feet slap, both knees snap back, and he was out of breath at the end. He lives on the third floor without an elevator.\nI have written “unsafe for discharge” in the chart and told the charge nurse. Something is wrong with this man's nerves, not with his back.",
  "Often the first person in the department who asks a patient to stand up. Being unable to stand was one of six predictors of a ventilator in 722 adults (odds ratio 2.53)[@Sharshar2003].", { when: "Day 0 · 14:10" }, ev("e_cant_rise_chair", "e_gait_slap"));
cons("c-pulm", "reasonable", "fellow", "We looked at the film ourselves. The lungs are clear, and both diaphragms sit two ribs too high on a film that says “poor effort”. I watched him: he gives his best, and his bases move two centimeters.\nThis is a pump that is failing, not a lung. Inhalers, oxygen and a CT will not help him. Please do not put a mask on him to “support” him on a ward.\nHe needs a unit that measures liters. Sleep apnea can wait for another year.",
  "They read the picture that had been filed as normal. The words “poor effort” had hidden the finding.", at(2, "Day 0 · 15:40"), ev("t_cxr_low_vol"));
cons("c-psych", "reasonable", "attending", "He is afraid of two real things: that he will stop breathing when he falls asleep, and that he will lose his job. He has never had an attack before, he avoids nothing, and he calms down when you explain. His pulse does not calm down with him.\nThis is not a panic attack, and fear does not take away reflexes. We would not give a benzodiazepine.\nHe told me something he had kept from you: two weeks ago he had three days of diarrhea with fever. A cook with diarrhea is sent home without pay. Ask him again, with the door closed.",
  "Called to confirm the diagnosis of the page, they took it away and brought the missing piece of the history. In 110 adults with this illness, uncertainty about what comes next was associated with later ventilation[@Sharshar2012].", at(2, "Day 0 · 15:20"), ev("h_no_panic_history", "h_diarrhea"));
cons("c-tox", "reasonable", "poison center physician", "We went through the kitchen with him. The cream chargers go into the siphon and are counted. Nobody cans at home. The bait boxes have not been opened. No homemade liquor, no herbs, no injections.\nNitrous oxide, botulism, arsenic and thallium: unlikely. If his pupils grow or his eyes stop moving, call us at once, because the antitoxin does not wait for a test.\nOne thing that nobody mentioned: two tablets of cyclobenzaprine. They paralyze nobody, but they push up the pulse and slow the bladder. Stop them.",
  "A history of exposures, taken by people who take it every day. All negative, and one new item.", at(2, "Day 0 · 15:25"), ev("h_no_n2o", "h_no_canned", "h_no_toxin"));
cons("c-nephro", "reasonable", "fellow", "You called about a sodium of 132. It is not 132.\nHe has had 115 g of immunoglobulin in four days. The protein takes up space in the sample, and our big analyzer dilutes the sample before it measures. The blood gas machine does not dilute, and it says 136. The osmolality is 287, which is normal.\nNo fluid restriction, no salt, no tolvaptan. For this week, use the gas machine for his sodium. Creatinine 0.84, urine fine. We sign off.",
  "One phone call kept a man with an unstable pressure from being dried out. The artifact was first described in this illness[@Lawn1998].", at(3, "Day 4 · 09:15"));
cons("idc", "reasonable", "fellow", "No fever, white cells 9.4, two cells in the spinal fluid. There is no infection left to treat, and we would give no antibiotic.\nThe diarrhea two weeks ago matters all the same. Send stool for PCR when he has one. Write on the request why you want it, because our laboratory refuses formed stool.\nHIV and hepatitis tests before the first drop of immunoglobulin, please, not after.",
  "They named the trigger before the test did, and warned about the laboratory rule. The first sample was refused on Day 4, exactly for that reason.", at(3, "Day 0 · 17:20"), { now: "They name the possible trigger before any test does, and they warn about the rule of the laboratory." });
cons("c-nrad", "reasonable", "attending", "Second read with your question, “is anything wrong with the roots?”\nNumber, thickness and spread of the roots are normal, and so is the conus. The disc at L4–L5 touches nothing. But there is no contrast, and without contrast inflamed roots look exactly like these. The top slice is T11: nobody has seen the rest of his cord.\nThere are also two motion streaks on the axial series. The technologist wrote that he pressed the ball because he could not breathe lying down.\nIf you still need the cord, order the whole spine with contrast, once, when he can lie flat for 50 minutes.",
  "A second reading finds more when you say where to look. The most useful line came from the technologist.", at(2, "Day 0 · 15:10"), ev("t_lumbar_mri_normal", "h_orthopnea"));

/* ---------- colleagues who are wrong, or answer another question */
cons("c-micu", "low", "triage fellow", "Reviewed on the screen. Saturation 98% on room air, lactate 1.1, no carbon dioxide retention on the gas. He does not meet our criteria for intensive care.\nA monitored bed with continuous oximetry is enough. Please call us when he needs oxygen.",
  "Their criteria were written for sick lungs. His lungs are healthy and will keep the saturation up until the muscles give out. By the time he needs oxygen, he needs a tube within minutes. Ask the unit that counts in liters.", at(2, "Day 0 · 15:20"));
cons("c-medicine", "low", "hospitalist", "We can take him in observation: normal labs, normal MRI, normal spinal fluid, 98% on room air. Continuous oximetry is standard with us, alarm at 92%, and neurology can see him in the morning.\nVital capacity at night is a problem. Our therapist goes home at 19:00.",
  "A friendly offer, and an honest one: read the last two sentences. The alarm he offers stays silent when muscles fail, and the test that would warn has gone home.", at(2, "Day 0 · 16:48"));
cons("c-ortho", "low", "spine clinic", "MRI reviewed: disc bulge at L4–L5, which can irritate roots on both sides. No emergency.\nWe can offer an epidural steroid injection next week and physical therapy for the core. Fine to go home from our side. Naproxen, heat, no lifting.",
  "The scan has a finding, and the finding has nothing to do with him. In healthy people without pain disc bulges are found in 30% at age 20 and 84% at age 80[@Brinjikji2015]. Nobody had tested his arms.", at(2, "Day 0 · 14:55"));
cons("c-neuro", "low", "operator", "That is you. The page of 13:10 went to your pager, and nobody else is coming. He is in bed 15.",
  "The neurology consult is yours.", { when: "Day 0 · 13:12" });

/* ---------- colleagues who help you to cross something off */
cons("c-stroke", "low", "fellow", "Both legs, both arms and both sides of the face, over two days, with a clear mind and no reflexes. No artery of the brain does that.\nThe one stroke that could fool you is an infarct of the cord: within hours, often with pain, with a level, bladder at once. He has no level, and a cord infarct does not weaken a face.\nNothing for us. Good luck with the bed.",
  "A clean no, with the one exception named. A review of acute weakness of all four limbs sorts the causes by where the fault sits, and makes the same point: the examination, and the reflexes above all, carries the diagnosis, and the first job is to find the patients whose breathing will fail[@Oliveira2021].", { when: "Day 0 · 14:20" });
cons("c-nsgy", "low", "resident", "Seen, with the scan. The bulge at L4–L5 touches nothing and we would not operate on it.\nHis arms are weak and his face is weak. That is not coming from L4–L5, and it is not a surgical problem.\nIf he gets a level, or the anal tone goes, scan the whole spine and call me at any hour.",
  "They examined the arms, which the page had not mentioned. Keep the last sentence for the night.", at(2, "Day 0 · 14:50"));
cons("c-neuroimm", "low", "attending", "You ask about myelitis. I would want a level, a bladder that fails early, and a cord lesion on MRI. He has a weak face, silent plantars, normal anal tone and no level.\nPlease do not give a gram of methylprednisolone “to be safe”. In his kind of weakness it has been tried and does not help.\nAQP4 and MOG only if the cord MRI shows something. I will look at it with you when you have it.",
  "The myelitis specialist argues against myelitis. The habit of giving steroids first belongs to diseases of the brain and the cord.", at(2, "Day 0 · 15:30"));
cons("c-neuroid", "low", "attending", "Two white cells, normal glucose, no fever, no travel. That closes our list: Lyme disease, West Nile virus, CMV and HIV of the roots all bring cells, usually many.\nHIV test yes, always. Lyme serology if you like, it is June. No PCR panel, no antiviral, no antibiotic.",
  "The puncture was done to ask exactly this. The normal fluid ends the search for an infection.", at(2, "Day 0 · 16:50"));
cons("c-vasc", "low", "fellow", "Femoral, popliteal and foot pulses are strong on both sides, and the skin is not marbled. His feet are cold because he is sweating and his vessels are tight.\nYou were right to call. A blocked aorta can present as two paralyzed legs, and people lose hours in the MRI. This is not one.",
  "In 29 patients with a blocked aorta, 17 had weakness or loss of feeling at rest and eight were paraplegic[@Crawford2014]. Two fingers on the groin separate it from a disease of nerves.", { when: "Day 0 · 14:15" });
cons("rheum", "low", "fellow", "Sore calves, soft and not swollen. CK 240, ESR 11, no rash, no joints, no nodules.\nInflamed muscle keeps its reflexes and has a CK in the thousands. Vasculitis takes one nerve after another. His weakness is too equal and too fast for us.",
  "Reflexes are the quickest way to separate muscle from nerve.", at(2, "Day 0 · 16:10"));
cons("c-endo", "low", "fellow", "A fast pulse, sweat and sudden weak legs in a man with Japanese parents: we thought of thyrotoxic paralysis at once. TSH 1.42 and a potassium of 4.1 during the weakness rule it out.\nNo adrenal or pituitary question either. Thank you for sending the TSH before you called.",
  "A disease worth knowing by heart: common in East Asian men with an overactive thyroid, seen more and more elsewhere, and cured by treating the thyroid[@Kung2006].", { when: "Day 0 · 14:30" }, at(2, "Day 0 · 14:30"), ev("t_tsh_normal"));
cons("c-nop", "low", "attending", "Full movements, no nystagmus, no droop after a minute of looking up, pupils 4 to 2 mm and brisk. That speaks against myasthenia and against botulism.\nThe lids do not close: a gap of 2 mm on both sides when he shuts his eyes gently. Tell whoever has him tonight to use ointment.",
  "Normal eyes in a weak face are worth a lot. They also promise that he will be able to answer with them.", at(2, "Day 0 · 15:35"), ev("e_eom_full", "e_pupils_normal", "e_no_fatigable"));
cons("c-derm", "low", "resident", "Head to toe with a good lamp, scalp with a comb, between the toes and behind the ears. No tick, no rash, no wound. A healed burn on the right forearm. No pale lines on the nails, though after arsenic those take weeks to grow out.",
  "The tick search takes ten minutes and nobody regrets it. Taking the tick off is the treatment[@Edlow2008].", at(2, "Day 0 · 15:50"), ev("t_tick_search_neg"));
cons("c-onc", "low", "fellow", "No tumor, no weight loss, two cells in the spinal fluid. Lymphoma of the roots takes weeks, is one-sided at first and fills the fluid with cells. We have nothing to add.",
  "Cytology with 2 cells is a search in an empty room.", at(2, "Day 0 · 16:55"));
cons("c-heme", "low", "fellow", "Your question was enoxaparin after the needle. Platelets 312, INR 1.0, one clean pass: the first 40 mg six hours later is fine. The label asks for at least four. Before another puncture we leave 12 hours after a dose. No filter, and no full dose without a clot.",
  "Write the hours down. If another puncture is ever needed, it goes between two doses and none has to be left out.", at(3, "Day 0 · 18:40"));
cons("c-allergy", "low", "attending", "Do not wait for the IgA. Reactions because of missing IgA are rare, and nearly all reports concern people with an immune deficiency. He has had no infections and no transfusions.\nStart slowly, have epinephrine in the room for the first hour, and stop for wheeze, hives or a falling pressure.",
  "They give the permission that the night team needs. The level came back normal the next morning (196 mg/dL)[@Williams2017].", at(3, "Day 0 · 18:50"), { now: "They give the permission that the night team needs[@Williams2017]." });
cons("c-gi", "low", "fellow", "The diarrhea ended before Day −9, and there is nothing to see with an endoscope. Stool PCR yes, colonoscopy no.\nThe ileus of today is mild. Stop the feeds for 12 hours, give a suppository, turn him, keep the potassium above 4 and the fentanyl low. Do not give neostigmine for the gut: it slows the heart, and his has already stopped once.",
  "The last sentence is the reason to be glad you called.", at(3, "Day 4 · 11:30"));
cons("c-uro", "low", "nurse practitioner", "380 mL and no urge: the bladder does not contract. The catheter stays until he can sit and feels when it is full. Then take it out in the morning and scan after each void.\nNo tamsulosin. It opens the outlet, which is not his problem, and it lowers the pressure, which is.",
  "Retention occurs in about 9% of people with this illness[@Sakakibara2009] and recovers with the rest. If the bladder fails first and the legs later, think of the cord again.", at(3, "Day 1 · 14:30"));
cons("c-ep", "low", "attending", "A permanent pacemaker for a pause during suction, in a healthy heart, in an illness that heals? No.\nIf there are more pauses in spite of oxygen, one pass and glycopyrrolate, a temporary wire for a few days is right. Leave the pulse alone.",
  "The second heart team says the same as the first. One question to one team would have been enough.", at(3, "Day 2 · 17:00"));
cons("c-autonomic", "low", "attending", "He does not need our laboratory. He has shown you everything: high lying down, low sitting up, a pulse that does not follow his breath, a bladder without an urge.\nPlease no tilt table and no fludrocortisone. Look for what sets off each swing. Treat only what lasts, with drugs that are gone in minutes. It fades as the nerves recover.",
  "Autonomic trouble is reported in up to two thirds of people with this illness[@Zaeem2019]. How to treat it rests on experience, not on trials.", at(3, "Day 3 · 13:00"));
cons("c-genetics", "low", "genetic counselor", "No one in the family with nerve or muscle disease, normal arches, no earlier episode, four days from tingling to falling. An inherited neuropathy does not begin on a Monday. No test from our side.",
  "Ask about parents and look at the feet. That is the gene test for this evening.", at(2, "Day 0 · 16:20"), ev("h_fhx_neg", "e_no_chronic_signs"));
cons("c-addiction", "low", "counselor", "He drinks two beers on Saturday nights and uses nothing else. We asked about whipped cream chargers in particular. He laughed for the first time today: the sous-chef counts them.",
  "Asked by someone who does not judge, the answer is the same as before.", at(2, "Day 0 · 16:25"), ev("h_no_n2o"));
cons("c-headache", "low", "fellow", "New headache after the first infusion, the same lying and sitting, no stiff neck, clear mind. That is the immunoglobulin. Acetaminophen before each dose and a slower start.\nCall again for a stiff neck, vomiting or fever: a sterile meningitis can follow within two days.",
  "It was gone the same evening and did not return.", at(3, "Day 1 · 09:30"));
cons("c-surg", "low", "resident", "Belly soft on Friday, distended today, with gas down to the rectum. An ileus, not an obstruction. No operation, no feeding tube through the skin.",
  "Lying still, opioids and sick nerves all slow the gut.", at(3, "Day 4 · 12:30"));
cons("c-ir", "low", "fellow", "No line needed for immunoglobulin, and no biopsy on our list. If you change to plasma exchange we can place the catheter tomorrow morning.",
  "Good to know the alternative. He did not need it.", at(3, "Day 0 · 18:10"));
cons("c-ethics", "low", "consultant", "He has capacity, he has been told the truth, and he has chosen: the machine for a while, and his wife to speak for him. There is nothing to decide in his place.\nIf he changes his mind later, he will tell you with his eyes. Believe him, check it twice, and call us then.",
  "Consent can be given with two eye movements, if somebody asks questions that can be answered with yes or no.", at(3, "Day 1 · 10:15"));
cons("c-legal", "low", "patient safety officer", "He was nearly sent home and was not. That is a near miss, and we thank you for the report. We will look at three things without names: patients who cannot stand and are not asked to, ambulance sheets that stay in the rack, and “anxiety” as an explanation for fast breathing.\nIn the chart, write what was found and done, not who was wrong.",
  "This kind of weakness was suspected at the first emergency visit in only 49% of patients in one study[@Dubey2016]. It is not one doctor's mistake.", at(3, "Day 5 · 11:00"));

/* ---------- intensive care and the weeks after */
cons("c-apheresis", "reasonable", "attending", "We would treat him, instead of immunoglobulin and not in addition. Five exchanges over ten days, each about 3.6 liters of plasma at 72 kg. That needs a large catheter, and his pressure will not like it.\nThe first exchange could start tomorrow at 10:00. If you can give immunoglobulin tonight, do that. The two are equal, and an earlier start is better than a different machine.",
  "Equal in trials[@Hughes2014]. In a Korean chart study of 136 people an earlier start went along with better walking[@Min2024].", at(2, "Day 0 · 16:20"));
cons("oph", "reasonable", "resident", "The lids stay 2 to 3 mm open on both sides. A few dry spots on the lower cornea, no ulcer.\nYour plan is right: ointment every 4 hours, and tape at night. Call us the same day for a red eye or a gray spot. His eyes are his voice at the moment. Look after them.",
  "The cornea dries out in hours when lids do not close, and he cannot tell you unless you ask.", at(3, "Day 3 · 14:30"));
cons("c-slp", "reasonable", "speech and language pathologist", "Friday evening: cough on the third sip, wet voice, slow palate. Nothing by mouth, tablets included. No endoscopy today, it would only confirm this.\nWe made him a letter board with rows, and he has practiced eyes up for yes with his wife. When he has a tracheostomy we will come back with a speaking valve.",
  "The board costs two dollars and a quarter of an hour. Make it while he can still tell you what is wrong with it.", at(3, "Day 0 · 18:00"), ev("e_bulbar_weak"));
cons("c-psychol", "reasonable", "clinical psychologist", "First session with the letter board, 25 minutes. Awake, exact, not delirious. He remembers the pause on Day 2. Everybody ran, and until the cardiologist explained it an hour later he thought that he had died.\nHe asks for three things: the time, what the alarm means, and a warning before he is touched. The nurses now have a script for every hour: name, time, what comes next.\nI will see him every second day, and his wife alone once a week.",
  "He had been awake for all of it. Being paralyzed, awake and not spoken to is what people remember from this illness.", at(3, "Day 6 · 10:30"));
cons("c-pain", "reasonable", "attending", "Burning calves and heels, 6 of 10, worst from three to five in the morning: nerve pain.\nGabapentin 300 mg three times a day is a start. Go to 600 mg from tomorrow. The tube protects his airway, so the sleepiness does not matter now. Fentanyl 25 µg before therapy, not around the clock, because his gut has only just started again. No tricyclics. No epidural.",
  "In a small trial in intensive care the pain score fell to 2 of 10 on gabapentin and stayed at 6 on placebo[@Pandey2005]. Two thirds of people have pain in the acute phase[@Ruts2010], and paralyzed people cannot rub their own heels.", at(3, "Day 5 · 16:00"));
cons("c-ot", "reasonable", "occupational therapist", "The call pad beside his right cheek has been there since Saturday evening: he turns his head by a finger's breadth, and it rings. His neck is weaker now, so we tested it again. Ten out of ten.\nSplints for both wrists and ankles at night, off every two hours for the skin. All joints moved twice a day. No squeezing balls: tired muscle does not heal faster.",
  "A paralyzed man who is awake needs a way to call for help from the first hour. Ask on every round: how does he call you?", at(3, "Day 5 · 14:00"));
cons("c-nutrition", "reasonable", "dietitian", "Tube feeding at 1.2 kcal per mL: 20 mL an hour tonight, 60 from tomorrow. That is 1,730 kcal a day, 24 per kilogram. Weight on arrival 72 kg.\nHe will lose muscle whatever we do. Hold the feeds for a distended belly, and start again after 12 hours at the same rate.",
  "Full feeding protects the rest of the body. Muscle that gets no signal shrinks anyway.", at(3, "Day 1 · 17:00"));
cons("c-sw", "reasonable", "social worker", "Spoke with Naomi for an hour. She works at the front desk of a dental office and has two weeks of leave. The rent depends on both of them. We have started the papers for his sick pay and for family leave.\nHis fear is that the restaurant hears about the stomach illness. The letter to the employer says “in hospital, back date unknown”. Nothing else.\nEmi stays with a neighbor's family after school.",
  "He could not sleep because of the job before he could not sleep because of the machine.", at(3, "Day 3 · 11:00"));
cons("c-chaplain", "low", "chaplain", "He spelled NOT RELIGIOUS, and then STAY. I sat with him from three to four in the morning and told him what each beep meant. I can do that on Tuesdays and Thursdays.",
  "The worst hour has a name on the roster now.", at(3, "Day 5 · 04:10"));
cons("c-pall", "low", "nurse practitioner", "I introduced myself to his wife as someone for bad days, not for dying people. We expect him to get better.\nWhat we can add this week: itch, sleep, a plan for the nights, and a time for her to go home. If he is still on the machine without any movement in a month, we will sit down again with all of you.",
  "Useful for symptoms, long before any question of limits.", at(3, "Day 5 · 15:00"));
cons("c-wound", "low", "wound care nurse", "Skin intact. The left heel is red over 2 cm and still turns white under my finger. Heels off the bed completely, not on a pillow edge. Look at the back of his head as well: he cannot move it.",
  "He had spelled HEEL two days before.", at(3, "Day 5 · 09:00"));
cons("c-interp", "low", "interpreter services", "English is his first language. His parents speak Japanese at home and will call tonight. We can be on the line at 19:00.",
  "Not for him. For the two people who will ask whether he is going to die.", at(3, "Day 1 · 17:30"));
cons("c-ent", "low", "resident", "Neck slim, rings easy to feel, no large vessel in the way. This can be done at the bedside by your own team. You do not need our operating room.\nWe are glad to help with the speaking valve and with taking the tube out later.",
  "The simple way was the right one: percutaneous, at the bedside, on Day 13.", at(4, "Day 12 · 11:00"));
cons("c-infctrl", "low", "infection preventionist", "Formed stool and gloves are enough, so no isolation for the Campylobacter. The pneumonia of Day 8 counts as ventilator-associated and goes into our statistics. Head of the bed up, teeth brushed every 4 hours, and ask every day whether he still needs each tube.",
  "Pneumonia is the usual complication, and in ventilated patients with this illness it was found in 63 of 81[@Orlikowski2006].", at(4, "Day 8 · 15:00"));
cons("c-pubhealth", "reasonable", "communicable disease nurse", "Report of Campylobacter received, thank you. We will ask the restaurant about its new grill as part of a routine visit and take samples there. We do not give his name or his illness to the employer.\nIf anyone else who ate there gets diarrhea or weak legs, call us the same day. A single case of this paralysis is not reportable here, a cluster is.",
  "Tell him before you report, and tell him what the report does not contain. He was more afraid of this than of the needle.", at(4, "Day 8 · 16:00"));
cons("c-pmr", "reasonable", "attending", "Accepted for inpatient rehabilitation from Day 40. He sits, he is off the ventilator, his pressure holds, and he can manage three hours of therapy a day if it comes in short blocks.\nOur rule for nerves that are growing back: stop before he is spent. Weakness that is worse the next morning means that it was too much.\nWe want his strength sheet from you every week. If he loses two grades in any muscle, we call you before we change the program.",
  "Rehabilitation is a treatment here. In a randomized trial of 79 people in the late phase, the intensive program improved function in 68%, the light one in 32%[@Khan2011].", at(4, "Day 35 · 13:00"));
cons("c-cm", "reasonable", "case manager", "Three doors, and the ventilator decides. Still on it: a long-term acute care hospital. Off it and able to do three hours of therapy a day: inpatient rehabilitation. Neither: a nursing facility.\nHe is 41 and gaining strength, so I am asking for rehabilitation. The insurance needs five working days and wants two notes that say “improving”. Please write them.",
  "Ask while he is still in intensive care. The bed is ready when he is, or it is not.", at(4, "Day 28 · 10:00"));
extra("c-childlife", "cons", "consult", "Child life specialist", "Same day", { cpt: [], med: null, chg: null }, "child family daughter visit intensive care children", { interp: { read: "Someone who explains a hospital to children.", means: "Children do better when they are told the truth in their own words and choose for themselves whether to come in." } });
cons("c-childlife", "reasonable", "child life specialist", "I met Emi, 6, in the waiting room with a doll and a piece of tube. She asked whether it hurts, whether he can hear, and whether it is because she jumped on his back in the park. No, yes, and no.\nShe went in for eight minutes. She told him that the training wheels are still on, because she is waiting. He looked up, twice. Her drawing hangs on the ceiling, where he can see it.",
  "Six-year-olds look for the cause in themselves. Somebody has to ask.", at(4, "Day 12 · 16:00"));
cons("c-voc", "timing", "vocational counselor", "Plan agreed with him: half shifts from month six, first at the cold station, a stool behind the counter, a break of 15 minutes every two hours, no carrying of stockpots up the cellar stairs. The letter says what he can do. It does not say what he had.",
  "At four months, not at four weeks. By two in the afternoon he is “a phone at five percent”, and the plan has to fit that.", at(4, "Day 120 · 11:00"));
cons("c-hospice", "low", "intake nurse", "We do not take him. He is 41, and most people with this illness walk again. If somebody has told the family otherwise, please correct it today.",
  "About 80% walk without help at six months[@Leonhard2019]. Paralyzed is not dying.", at(3, "Day 5 · 12:00"));
cons("c-rrt", "low", "nurse", "The rapid response team came with the airway bag, found him in the emergency department ten meters from the emergency physician, and stayed for five minutes. “We can add one sentence: write on the door at which number we are called. We suggest 20 mL per kilogram.”",
  "A team for the wards. In the emergency department and the ICU you have the same people around you. The sentence about the number is good.", at(2, "Day 0 · 15:35"));

/* =====================================================================================================================
   14. Treatment. What was given, what was offered and declined, and what would have happened
   ===================================================================================================================== */
const IVIG = { name: "Immune globulin IV 10%, 0.4 g/kg daily x 5 days (28.8 g a day, 144 g)", med: 14486.74, chg: 44868.33, basis: "288 x J1561; 5 x 96365; 15 x 96366 (Part B drug limit)", cpt: ["J1561", "96365", "96366"] };
tx("tx-ivig", "core", "Immune globulin 10%, 28.8 g (288 mL) a day on Days 0 to 4, 144 g in all. 43 mL/h for 30 min, 86 for 30 min, then 173. Acetaminophen 1 g before each dose. Pressure, pulse and temperature every 15 min in the first hour, epinephrine in the room.",
  "First drop at 21:00, 7 h 20 min after neurology saw him: lumbar puncture, blood for every test, the bed, consent and the pharmacy. No reaction in the first hour. Nobody can see tonight whether it works.",
  "Five doses, a headache on Day 1, no reaction, no kidney injury, no clot. It did not stop the slide: he went on to his lowest point on Day 5 and stayed there for ten days. It shortens the illness; it does not switch it off. Say that to the family before they watch him get worse on the drug.",
  at(3, "Day 0 · 21:00"), IVIG, { now: "The right treatment at the right time, and it does not work tonight. It shortens the illness; it does not switch it off. Say that to the family before they watch him get worse on the drug." },
  caution("Pharmacy asks before it prepares 288 mL. Is the blood for the antibody tests drawn? The drug brings the antibodies of thousands of donors with it. And is plasma exchange ordered as well? It would wash the drug out again: one of the two."),
  { means: "Immunoglobulin and plasma exchange are equally good: the difference at four weeks was 0.02 of a disability grade (95% CI −0.20 to 0.25) in 536 people[@Hughes2014]. Give it to people who cannot walk unaided, within two weeks of the first weakness[@vanDoorn2023]. In the first trial against plasma exchange, 53% improved by one grade at four weeks with immunoglobulin and 34% with exchange (difference 19%, 95% CI 3 to 34; n = 150)[@vanderMeche1992]. In 136 treated adults an earlier start went along with less disability at every time point up to a year[@Min2024], and people whose IgG rose least after the course recovered more slowly[@Kuitwaard2009]. Watch for headache, sterile meningitis, kidney injury and clots: arterial events were four to five times more frequent in the first three days (relative risk 4.69, 95% CI 1.87 to 11.90)[@Ammann2022]. Cost: at the July 2026 Medicare limit the five days of drug alone are about $13,600 to $14,800, depending on the brand[@CMSASP2026]." });
extra("tx-ivig2", "tx-imm", "tx", "Immune globulin, second course, 2 g/kg over 5 days (144 g)", "First dose within 6 h", { cpt: ["J1561", "96365", "96366"], med: 14486.74, chg: 44868.33, basis: "288 x J1561; 5 x 96365; 15 x 96366 (Part B drug limit)" }, "second ivig course repeat dose no improvement sid", {
  minPhase: 4, interp: { read: "The same treatment a second time, for someone who is not getting better." } });
tx("tx-ivig2", "harm", "Immune globulin, second course, 28.8 g a day on Days 11 to 15",
  "No change in strength at four weeks beyond what he did anyway. On Day 13 the tracheostomy had to be put off for a day because his creatinine rose from 0.84 to 1.46. It came back by Day 18." + BACK,
  "The hardest order not to write. He is paralyzed, the family asks, and the drug is at hand. It has been tested in exactly this situation and it does not help.",
  at(4, "Day 15 · 22:00"), caution("Pharmacy asks: a second course of 144 g. In the trial for people with a poor outlook this did not improve the four-week score and serious events were twice as common. Is there a new reason?"),
  { means: "In 93 people with a poor outlook, a second course gave an adjusted common odds ratio of 1.4 for a better score at four weeks (95% CI 0.6 to 3.3), and serious events in 35% against 16% in 30 days, clots among them[@Walgaard2021]. An earlier observational study pointed the same way (adjusted odds ratio 0.70 for a better score)[@Verboon2020], and a measurement study found no pharmacological reason to expect more[@vanTilburg2025]. What does deserve a second course is a true fluctuation: improvement or a plateau, then a clear fall within eight weeks, which happens in 6% to 10%[@Ruts2010b]." });
tx("ivmp", "harm", "Methylprednisolone 1,000 mg IV a day for three days, Days 1 to 3",
  "No change in strength at four weeks. Glucose 232 mg/dL on the second day, insulin for four days. He did not sleep for three nights and was frightened by what he saw in the room." + BACK,
  "The reflex of “inflammation, so steroids” is wrong here, and it has been tested more than once.",
  at(3, "Day 3 · 12:00"), caution("Pharmacy asks: for which diagnosis? For an inflamed cord this is standard. For inflamed nerve roots it has been tested, and it did not help."),
  { means: "Six trials, 587 people: the change in disability grade at four weeks was 0.36 grades less improvement with steroids (95% CI 0.16 more to 0.88 less). Oral steroids were worse: 0.82 grades less improvement (95% CI 0.17 to 1.47)[@Hughes2016]. Intravenous methylprednisolone alone was tested against placebo in 242 people and did not help[@GBSSteroidTrial1993]; added to immunoglobulin it gave an odds ratio of 1.68 for improvement (95% CI 0.97 to 2.88), which missed significance[@VanKoningsveld2004]." });
tx("tx-ivmp5", "harm", "Methylprednisolone 1,000 mg IV a day for five days",
  "No change in strength. Glucose up to 268 mg/dL, insulin by drip for two days, and a week of bad sleep." + BACK,
  "Five days of a drug that does not work in this disease.", at(3, "Day 5 · 12:00"), caution("Pharmacy asks: five days of high-dose steroid, for which diagnosis?"));
tx("oral-steroid", "harm", "Prednisone 1,250 mg by mouth a day for three days",
  "No change in strength, and he cannot swallow: the 25 tablets went through the feeding tube. Glucose 244 mg/dL." + BACK,
  "The oral route is the one with the worst result: in four trials recovery was slower than without it[@Hughes2016].", at(3, "Day 3 · 12:00"),
  caution("Pharmacy asks: 25 tablets a day, for which diagnosis? And has anyone watched him swallow one?"));
tx("tx-pred", "harm", "Prednisone 60 mg a day for a month",
  "No change in strength. Glucose 180 to 220 mg/dL every day, a rounder face, and a month of poor sleep in a man who is already afraid of the night." + BACK,
  "A dose for a rheumatic disease, given for a neuropathy that does not answer to steroids.", at(3, "Day 5 · 12:00"), caution("Pharmacy asks: a month of prednisone, for which diagnosis?"));
none("tx-dex", "low", "Not given. Dexamethasone treats swelling around a mass, and there is no mass.", "It would add high glucose and bad sleep to a man who needs both hands of his nurses.", at(2, "Day 0 · 16:00"));
tx("tx-scig", "timing", "Immunoglobulin under the skin, 0.2 g/kg a week",
  "Not started in the hospital. It reaches a steady level over weeks, which is the wrong speed for a man who is losing half a liter of breath a day.",
  "A treatment for chronic neuropathy at home, not for an illness that peaks in a week.", W2, { given: false });
extra("tx-tanru", "tx-imm", "tx", "Tanruprubart (anti-C1q antibody), single infusion 30 mg/kg", "Not available", { cpt: [], med: null, chg: null }, "anx005 complement c1q inhibitor new drug trial gbs", {
  minPhase: 4, interp: { read: "An antibody that blocks the first protein of the classical complement pathway, where this disease does its damage." } });
none("tx-tanru", "timing", "Not available in December 2026. The hospital pharmacy cannot buy it, and no study of it was open here while he was ill.",
  "The first new treatment in thirty years that may beat supportive care, and it is not yet a treatment you can order.", at(4, "Day 10 · 13:00"),
  { means: "In a phase 3 trial of 242 people who received no immunoglobulin or exchange, a single dose improved the disability score at week 8 (adjusted odds ratio 2.4, 95% CI 1.29 to 4.50). These numbers come from conference reports and a company release, not from a peer-reviewed paper; a European opinion is expected in January 2027[@Kroon2026 @Healio2026 @Annexon2026]. The trial compared it with placebo, not with immunoglobulin[@NCT04701164]." });
none("tx-ecul", "low", "Not given. Eculizumab blocks complement further down the chain, and the phase 3 trial in this illness missed its endpoint.",
  "A good idea that was tested and failed. It also needs a meningococcal vaccination two weeks beforehand, which he does not have.", W2,
  { means: "A phase 2 trial of 34 people did not reach its predefined response rate: 61% walking independently at four weeks on the drug against 45% on placebo, with no formal comparison[@Misawa2018]. In the phase 3 trial of 57 people with severe disease, eculizumab added to immunoglobulin did not shorten the time to running (hazard ratio 0.9, 95% CI 0.45 to 1.97)[@Kuwabara2024]." });
none("tx-efgart", "low", "Not given. Efgartigimod clears IgG from the blood, like an exchange without a machine. In this illness there are two small studies and no randomized trial.",
  "Worth following. Not worth giving to him this week.", W2,
  { means: "Two comparisons with immunoglobulin, 22 and 21 patients, found no clear difference in the main outcome[@Cai2025 @Zhang2025]. A randomized trial is registered[@NCT06885762]. The same holds for imlifidase, an enzyme that cuts IgG: 27 adults in an open study improved by one grade after a median of 6 days (95% CI 3.0 to 16.0), with no comparison group[@Attarian2026]." });
none("tx-rtx", "timing", "Not given. It was discussed on Day 10 and kept in reserve: if the antibodies against the nodes had come back positive, this would have been the treatment.",
  "The right drug for the wrong disease, and worth naming, because the one it treats is missed easily. Of eight people with antibodies against all forms of neurofascin, four died with standard treatment, and four recovered after rituximab[@Fehmi2021].", at(4, "Day 24 · 12:00"));
tx("tx-mtx", "low", "Methotrexate 15 mg by mouth weekly", "No effect on strength. Mouth ulcers in week two." + BACK,
  "A slow drug for a disease that is over in weeks. Every drug outside immunoglobulin and exchange has been tried in small studies: a Cochrane review of six of them, 151 patients in all, found no clinically important difference, all of it low or very low certainty[@Doets2020].", W2);
tx("tx-ctx", "harm", "Cyclophosphamide 1,500 mg IV", "No change in strength. White cells 1.4 on Day 20, and a fever in a man with a breathing tube." + BACK,
  "It lowers the defense of a paralyzed man who will get a pneumonia anyway.", W2, caution("Pharmacy asks: cyclophosphamide, for which diagnosis? Nothing in the chart points to vasculitis."));

/* ---------- drugs for the airway */
tx("tx-rocuronium", "core", "Rocuronium 80 mg IV (1.1 mg/kg) at 11:22 on Day 1, with etomidate 20 mg",
  "Full view of the cords, tube in on the first pass, lowest saturation 98%. Own breaths back at 12:50. Potassium 3.9 before and 4.0 after.",
  "The safe paralytic here. It lasts longer than the other one, and that is the price of not causing a cardiac arrest. Sugammadex reverses it in minutes if the tube will not go in.", at(3, "Day 1 · 11:24"));
tx("tx-succinyl", "harm", "Succinylcholine 80 mg IV (1.1 mg/kg)",
  "Twenty seconds of fasciculations, then the tube went in easily. Four minutes later the monitor showed tall, peaked T waves, then a wide complex rhythm at 160, then no pulse. Potassium 9.1 mmol/L. Calcium, insulin with glucose and bicarbonate were given, with chest compressions for 14 minutes. He survived with a potassium of 5.4, on three drugs for the pressure and a new question about his brain." + BACK,
  "The one drug in this case that can kill him in four minutes. A potassium of 4.1 this morning does not protect him: the danger comes from the muscle, not from the blood.",
  at(3, "Day 1 · 11:30"), stop("Muscle that has lost its nerve supply grows acetylcholine receptors over its whole surface within days. Succinylcholine opens all of them at once and pours potassium into the blood. Arrest has been reported in acute weakness like his. Use rocuronium."),
  { means: "When muscle loses its nerve, or lies still, the receptors spread from the end plate over the whole fiber, and depolarizing them releases potassium from every one of them[@Martyn2006]. Cardiac arrest after succinylcholine is reported in this illness, during the acute phase and in recovery[@Feldman1990 @Hor2010], and in other diseases where muscle has lost its nerve[@Turner2011]. Rocuronium with sugammadex for reversal is the safe pair[@Radkowski2024]." });
tx("tx-sugam", "reasonable", "Sugammadex 1,152 mg (16 mg/kg) drawn up and left on the airway cart",
  "Not needed. The tube went in on the first pass.",
  "The reason you can use rocuronium without fear: it takes the block away in about three minutes. Draw it up before the drug that it reverses.", at(3, "Day 1 · 11:20"));
tx("tx-etomid", "core", "Etomidate 20 mg IV (0.28 mg/kg)", "Asleep in 30 seconds. Pressure 166/100 before, 92/54 two minutes later, back to 124/72 with one dose of phenylephrine.",
  "The gentlest of the induction drugs for a circulation that cannot answer. Even so his pressure fell by 70 mm Hg. Have the vasopressor in your hand, not in the cupboard.", at(3, "Day 1 · 11:22"));
tx("tx-propofol", "reasonable", "Propofol 20 µg/kg/min from 11:35 to 18:00 on Day 1",
  "Quiet for the afternoon. Stopped in the evening; he was awake, looked around, and answered with his eyes.",
  "Sedation for the first hours, then light or none. He is not confused and he is not fighting the machine. He wants to know what is happening.", at(3, "Day 1 · 18:00"));
tx("tx-midaz-gtt", "harm", "Midazolam infusion for 24 hours",
  "Quiet and unreachable for two days, then frightened and seeing things for three more. The nurses could no longer check his strength or his cough, and physiotherapy stopped." + BACK,
  "Deep sedation hides the examination that you need daily, and it is what people remember worst afterwards.", at(3, "Day 2 · 10:00"),
  caution("Pharmacy asks: a benzodiazepine drip in an awake, oriented man. What is the target?"));
tx("tx-dexmed", "harm", "Dexmedetomidine infusion, 0.4 µg/kg/h",
  "Calm for 40 minutes. Then the pulse fell from 112 to 44 and the pressure to 78/40, and it was stopped. It took two doses of phenylephrine and 500 mL of fluid." + BACK,
  "It works by damping the same sympathetic system that his nerves have already damped. Drugs that act on the autonomic nerves are the ones to avoid here.", at(3, "Day 2 · 11:00"),
  caution("Pharmacy asks: on the ambulance sheet his pressure fell from 150 to 112 when he was sat up. Dexmedetomidine slows the heart and drops the pressure. What happens then?"));
tx("tx-fentanyl", "reasonable", "Fentanyl 25 µg IV as needed, for the first time at 23:10 on Day 0",
  "It takes the edge off before turning and before the physiotherapist comes. Nothing by the clock, because of the gut.",
  "Small doses, named reasons. Before the tube only with a nurse in the room: opioids are the drug that most often tips a weak breather over.", at(3, "Day 0 · 23:10"));
tx("tx-morphine", "harm", "Morphine 4 mg IV, before the tube",
  "Pain 6 to 3. Respirations 24 to 16 and shallow, breath count from 17 to 11, and he was hard to wake for two hours. The nurse called at 23:00." + BACK,
  "Four milligrams is a modest dose in a healthy man. He has half his breath left, and a quarter of it goes to the drug.", at(3, "Day 0 · 22:30"),
  caution("Pharmacy asks: an opioid, for a man who speaks in short pieces and breathes 24 times a minute? What is his vital capacity, and who watches him?"));
tx("tx-oxycod", "harm", "Oxycodone 5 mg by mouth",
  "He coughs on water, so the tablet went down with a sip and he coughed twice. Two hours later he was sleepy and his breath count was 12." + BACK,
  "Two mistakes in one order: a sedating drug before the airway is safe, and a tablet for a man who fails a swallow test.", at(2, "Day 0 · 16:00"),
  caution("Nursing asks: has anyone watched him swallow? And who watches him breathe when it makes him sleepy?"));
tx("tx-tramadol", "harm", "Tramadol 50 mg every 6 hours as needed",
  "The same sleepiness as any opioid, and a dose at 02:00 before the pain was recorded." + BACK, "It is an opioid with a reputation for being mild.", at(2, "Day 0 · 16:00"),
  caution("Pharmacy asks: tramadol is an opioid and lowers the seizure threshold. Has anyone watched him swallow?"));

/* ---------- pressure, pulse, fluids */
tx("tx-clevidipine", "reasonable", "Clevidipine 1 to 2 mg/h IV from 03:20 to 03:55 on Day 2",
  "188/108 for 20 minutes with no trigger left to treat, after pain had been given. 148/84 ten minutes later, stopped, no rebound.",
  "If you must treat a pressure here, use something that is gone minutes after the pump stops. Treat only what lasts, above 180 or below 90 systolic for more than ten minutes, and look for the trigger first.", at(3, "Day 2 · 03:55"), ev("t_bp_lability"));
tx("tx-nicardipine", "reasonable", "Nicardipine 5 mg/h IV", "Pressure 190/110 to 150/88 over 20 minutes. It takes longer to wear off than clevidipine, so the drop after suctioning lasted 15 minutes.",
  "A fair second choice. Both are better than anything that lasts for hours.", at(3, "Day 2 · 04:00"));
tx("tx-labetalol", "harm", "Labetalol 20 mg IV at 14:25 on Day 2, for 190/110 during suction",
  "The pressure was 128/76 after four minutes, which looked like success. With the next suction the sinus node stopped for 6 seconds, and the pressure that followed was 68/40 instead of 84/50, with no pulse at the wrist for half a minute. Atropine 1 mg, fluid and 15 minutes head down." + BACK,
  "The swing that you are treating has already ended by itself when the drug arrives. What stays is a blocked escape: the heart cannot speed up when the pressure falls.",
  at(3, "Day 2 · 14:32"), caution("Pharmacy asks: labetalol works for hours, and on the ambulance sheet his pressure fell from 150 to 112 when he was sat up. What do you do if it falls while the drug is still there?"),
  { means: "There is no trial in this illness. The advice is expert opinion: swings in both directions make long-acting drugs dangerous, and the trigger should be treated first[@Zaeem2019]. In an older series 11 of 33 ventilated patients had serious rhythm disturbance, and seven of them died, often around tracheal suction[@Winer1988]." });
tx("tx-metoprolol", "harm", "Metoprolol 25 mg twice a day, for a pulse of 120",
  "The pulse went to 88, and nobody saw the pressure fall at 03:10 until he was found gray and sweating at 92/48." + BACK,
  "The fast pulse is not the disease. It is what keeps his pressure up while his vessels cannot tighten.", at(3, "Day 2 · 12:00"),
  caution("Pharmacy asks: what is the fast pulse doing for him? If it holds his pressure up, this drug takes that away."));
tx("tx-esmolol", "harm", "Esmolol infusion", "Pulse 112 to 80, pressure 158/92 to 96/58 within ten minutes, stopped." + BACK,
  "Short-acting, and still the wrong target. Do not treat the pulse.", at(3, "Day 2 · 12:00"), caution("Pharmacy asks: are you treating the pulse of 120? It is holding his pressure up."));
tx("tx-hydralazine", "harm", "Hydralazine 10 mg IV", "Pressure 190/108 to 120/70 over 20 minutes, then 86/50 for an hour, with a pulse of 130." + BACK,
  "It lasts for hours and cannot be taken back. In a man whose pressure falls when he is turned, that hour is dangerous.", at(3, "Day 2 · 12:00"), caution("Pharmacy asks: hydralazine lasts 2 to 4 hours and cannot be titrated. Is that what you want tonight?"));
tx("tx-phenyleph", "reasonable", "Phenylephrine 100 µg IV once at 11:27 on Day 1", "92/54 to 124/72 within a minute.",
  "One syringe at the head of the bed turns a frightening fall into a footnote. The drug for the moment of intubation here.", at(3, "Day 1 · 11:27"));
tx("tx-norepi", "low", "Norepinephrine infusion", "Pressure 84/50 to 118/70. It was stopped after four hours, because the fall had ended with the suctioning.",
  "Legs up and 250 mL of fluid did the same work twice. Keep the drip for a fall that lasts.", at(3, "Day 2 · 15:00"));
tx("tx-lr", "reasonable", "Lactated Ringer's 1,000 mL in the emergency department at 10:55, and 250 mL twice later for a fall in pressure",
  "The liter in the emergency department did nothing: pulse 112 before, 118 after. Each of the two small boluses worked within three minutes, 84/50 to 120/70 and 88/52 to 118/72.",
  "He was not dry, so the first liter was wasted. Small volumes given fast are the first answer to a fall in pressure: his vessels cannot tighten, so the tank has to be full enough for the position he is in.", { when: "Day 0 · 11:50" });
tx("tx-ns", "low", "Normal saline 1,000 mL IV", "The same as the liter of Ringer's he had at 10:55: pulse 112 before, 118 after.",
  "He was not dry. The fast pulse that fluid is given for belongs to the nerves, and a liter does not touch it.", { when: "Day 0 · 11:50" });
tx("tx-mivf", "reasonable", "Maintenance fluid at 75 mL/h (Ringer's lactate) from 14:30 on Day 0, while nothing goes in by mouth", "Nothing by mouth from 14:20, so this covers him until he is fed again.",
  "Keep him full rather than dry while his pressure depends on volume.", at(2, "Day 0 · 14:30"));
tx("tx-atropine", "reasonable", "Atropine 1 mg IV, drawn up and taped to the monitor from Day 0", "Within reach, not used.",
  "The pause of Day 2 came during suction and ended by itself after six seconds. The syringe must be within reach before it happens, not in the cupboard.", at(3, "Day 0 · 18:00"), { now: "When nerves that steer the heart are sick, it can stop during suction. The syringe must be within reach before that, not in the cupboard." });
tx("tx-glyco", "reasonable", "Glycopyrrolate 0.2 mg IV, five minutes before each suction, Day 2 to Day 4",
  "No further pause, and less saliva. Stopped on Day 4 because his gut was slow.",
  "It blocks the vagal reflex that stops the heart. Weigh the dry mouth and the slower gut against the pause you are preventing.", at(3, "Day 4 · 18:00"),
  { name: "Glycopyrrolate 0.2 mg IV before tracheal suction (2 days)", med: 6.60, chg: 597, basis: "20 x J1596, glycopyrrolate 0.1 mg (Part B drug limit). Five doses of 0.2 mg a day for two days", cpt: ["J1596"] });

/* ---------- clots, stomach, gut, sleep */
tx("tx-enox-ppx", "core", "Enoxaparin 40 mg under the skin at 22:00, from Day 0, with stockings and pumps",
  "The first dose goes in six hours after the lumbar puncture. Platelets 312, one clean pass.",
  "No clot and no bleeding until it ended on Day 68. A paralyzed leg is a leg that clots, and prevention is part of the standard supportive care of this illness[@Hughes2005]. The timing around needles matters: the label asks for 12 hours between a dose of 40 mg and a needle, and for at least four hours between the needle and the next dose. Here it was six.", at(3, "Day 0 · 22:00"), { name: "Enoxaparin 40 mg SC once a day, prevention (price of 5 days)", now: "A paralyzed leg is a leg that clots, and prevention is part of the standard supportive care of this illness[@Hughes2005]. The timing around needles matters: the label asks for 12 hours between a dose of 40 mg and a needle, and for at least four hours between the needle and the next dose. Here it was six." });
tx("tx-hep-ppx", "reasonable", "Heparin 5,000 units under the skin every 8 hours", "No clot. Three injections a day instead of one.",
  "An equal alternative, and the right one in kidney failure. Enoxaparin is simpler around punctures: one dose a day, a clear window.", at(3, "Day 0 · 22:00"));
tx("tx-famotidine", "reasonable", "Famotidine 20 mg twice a day from Day 1, while the tubes are in", "No bleeding from the stomach.",
  "For a ventilated patient, where the bleeding risk is real. Stop it when the tube comes out: prophylaxis that outlasts the risk only adds a drug.", at(3, "Day 1 · 10:00"));
tx("tx-ppi", "low", "Pantoprazole 40 mg IV", "No bleeding either. At average pharmacy acquisition cost it is $2.37 a dose against about 3 cents for a famotidine tablet.", "Both work for this. Price and habit decide.", at(3, "Day 1 · 10:00"));
tx("tx-bowel", "core", "Senna 17.2 mg twice a day and polyethylene glycol 17 g a day through the tube, from Day 1",
  "Nothing yet. It needs days, and a gut that moves.",
  "First stool on Day 4 after a suppository, then every second day. Three things stop this gut: the illness, lying still and the opioid. Start the laxative with the opioid, not after the fourth day without a stool.", at(3, "Day 1 · 16:00"), { now: "Three things stop this gut: the illness, lying still and the opioid. Start the laxative with the opioid, not after the fourth day without a stool." });
tx("tx-tubefeed", "core", "Tube feeding, 1.2 kcal/mL: 20 mL/h for the first night, then 60 mL/h",
  "1,730 kcal a day at the full rate, 24 kcal/kg.",
  "Held for 12 hours on Day 4 for the ileus, then on again at the same rate. He lost weight anyway: paralyzed muscle goes first. Feeding early is easy, and it is forgotten on the day everything else happens.", at(3, "Day 1 · 20:00"), { now: "Feeding early is easy, and it is forgotten on the day everything else happens." });
tx("tx-melatonin", "reasonable", "Melatonin 3 mg through the tube at 21:00, from Day 4", "He slept three hours in one piece on Day 5, the longest since he came in.",
  "With the lights off, the alarms turned down and no blood draws between midnight and five. The drug is the smallest part of it.", at(3, "Day 4 · 21:00"));
tx("tx-trazodone", "low", "Trazodone 50 mg at night", "Slept, and was hard to wake at 06:00 for the strength check." + BACK,
  "Anything that blunts him takes away the examination that decides the next step.", at(3, "Day 4 · 21:00"));
tx("tx-quet", "harm", "Quetiapine 25 mg at night, for “agitation”",
  "He was not agitated. He was trying to spell TELL ME BEFORE with his eyes while two people turned him. He slept, and his pressure fell to 88/50 at 04:00." + BACK,
  "Before you treat a paralyzed man for agitation, give him a way to speak. The letter board was the treatment.", at(3, "Day 4 · 22:00"),
  caution("Nursing asks: he is awake and oriented. Has anybody asked him what he is trying to say?"));
tx("tx-loraz-1", "harm", "Lorazepam 1 mg, as the emergency department ordered at 13:05",
  "He slept. At 15:40 the nurse found him breathing 32 times a minute at a saturation of 93%, impossible to wake fully, with saliva at the corner of his mouth. He was intubated in the emergency department at 16:05, in a hurry, without an arterial line, and with whatever was on the cart." + BACK,
  "The most dangerous order of the afternoon, and the most reasonable looking: he is frightened, breathing fast, and a milligram is a small dose.",
  { when: "Day 0 · 13:05" }, stop("The order was written for “anxiety”. He speaks in pieces of four or five words and breathes 24 times a minute. If that is weakness and not fear, this drug takes away the effort that keeps him breathing. What is his vital capacity?"),
  { means: "Fast breathing in this illness is air hunger, not fear: the carbon dioxide stays normal until late[@Orlikowski2004]. Measure the vital capacity before any sedative in weakness of this kind, and write the number in the note beside the order." });
tx("tx-loraz", "harm", "Lorazepam 4 mg IV", "Asleep within two minutes, breathing 8 times a minute, saturation 86%, bag and mask, then an unplanned intubation." + BACK,
  "This is the dose for a seizure. He is having none.", at(2, "Day 0 · 15:00"), stop("4 mg of lorazepam is the dose for a seizure that will not end. He is not having one. In a man who breathes fast and speaks in short pieces it can stop the breathing. Who holds the airway?"));
tx("tx-diphen", "harm", "Diphenhydramine 50 mg IV, before the immunoglobulin", "Sleepy for four hours. The 20:00 vital capacity came out at 1.6 L instead of 2.1 L because he could not take a full breath on command, and nobody could say how much of that was the drug." + BACK,
  "A premedication by habit. Acetaminophen does the same job here and does not blunt him.", at(3, "Day 0 · 20:30"), caution("Pharmacy asks: this will make him sleepy for hours. Who can judge his strength and his breath then?"));
tx("tx-haldol", "harm", "Haloperidol 2 mg IV", "No agitation to treat. QTc 449 to 486 ms on the morning after, in a man with a heart that pauses." + BACK,
  "He is clear-headed. If he looks agitated, find out what he is trying to say.", at(3, "Day 4 · 22:00"), caution("Nursing asks: he is oriented and clear. What are we treating?"));

/* ---------- nerve pain and the rest */
tx("tx-gbp", "core", "Gabapentin 300 mg three times a day through the tube, from Day 1",
  "Sleepy for two days, which does no harm behind a tube. The burning gives way over weeks, not over days.",
  "6 of 10 still on Day 5, 600 mg from Day 6, 5 of 10 on Day 10, 3 by Day 26. Reduced after Day 120, stopped in month six. Started only when the airway was safe, because it makes people sleepy. Burning feet and heels at three in the morning are part of this illness, and they are treatable.",
  at(3, "Day 1 · 16:00"), { now: "Started only when the airway is safe, because it makes people sleepy. Burning feet and heels at three in the morning are part of this illness, and they are treatable.", means: "In 36 people in intensive care the pain score fell to a median of 2 of 10 on gabapentin and stayed at 6 on placebo; they also needed less fentanyl[@Pandey2005 @Pandey2002]. Two thirds have pain in the acute phase, and 38% still at one year[@Ruts2010]." });
tx("tx-pgb", "reasonable", "Pregabalin 75 mg twice a day", "The same relief as gabapentin, with fewer doses. More sleepiness in the first days.",
  "An equal choice. Gabapentin has the trials in this illness.", at(3, "Day 1 · 16:00"));
tx("tx-cbz", "low", "Carbamazepine 100 mg three times a day", "Pain 6 of 10 to 3 by Day 7, slower than gabapentin, and the sodium fell to 131.",
  "Tested against gabapentin in this illness and beaten[@Pandey2005]. A second reason to leave it: it lowers the sodium, which is already hard to read after immunoglobulin.", at(3, "Day 1 · 16:00"));
tx("tx-amitrip", "harm", "Amitriptyline 25 mg at night", "He slept. His pulse went from 112 to 134, his bladder stopped again two days after the catheter came out, and the QTc was 492 ms." + BACK,
  "A good drug for nerve pain and a poor one for this patient: it speeds the heart, holds back urine and lengthens the QT, in a man who already has all three problems.", at(3, "Day 5 · 20:00"),
  caution("Pharmacy asks: it speeds the pulse, holds back urine and lengthens the QT. His pulse is near 120. Is this the week for it?"));
tx("tx-nortrip", "harm", "Nortriptyline 25 mg at night", "The same problems as amitriptyline, a little milder: pulse 128, residual urine 320 mL." + BACK,
  "Milder, and still the wrong class for this week.", at(3, "Day 5 · 20:00"), caution("Pharmacy asks: a tricyclic speeds the pulse and holds back urine. At 12:30 he had to wait for the urine to start. Is this the week for it?"));
tx("tx-apap", "reasonable", "Acetaminophen 1 g by vein before each infusion, then 650 mg by tube every 6 hours as needed. (The dose of 11:05 went by mouth, before anyone had tested his swallow.)",
  "Pain 6 to 5. A headache after the first infusion went away within the hour.",
  "The one painkiller that does not blunt his breathing. By vein, because he takes nothing by mouth.", at(3, "Day 0 · 20:30"), { name: "Acetaminophen 1,000 mg by vein", syn: "tylenol acetaminophen paracetamol fever headache pain by mouth oral iv", med: 5, cpt: ["J0131"], basis: "100 x J0131 (Part B drug limit, July 2026)" });
tx("tx-ibuprofen", "harm", "Ibuprofen 600 mg", "Pain unchanged. Creatinine 0.86 to 1.24 within two days, in the week his kidneys have the most to do." + BACK,
  "Anti-inflammatory drugs and immunoglobulin pull at the same kidney.", at(2, "Day 0 · 16:00"), caution("Pharmacy asks: he has been taking naproxen since Wednesday, without effect. What does a second drug of the same kind add, except for the kidneys?"));
tx("tx-naprox", "harm", "Naproxen 500 mg twice a day, continued from his urgent care prescription",
  "Four tablets before he arrived did nothing for the pain. Continued, the creatinine rose to 1.31 within three days." + BACK,
  "It was stopped at 14:20 for a reason. Write down why, or the night team will restart it.", { when: "Day 0 · 14:20" }, caution("Pharmacy asks: four tablets since Wednesday did nothing for the pain. Contrast, or a treatment that strains the kidneys, may come this week. Go on with it?"));
tx("tx-ketorolac", "harm", "Ketorolac 30 mg IV", "Pain 6 to 4 for three hours. Creatinine 0.86 to 1.38 after two doses." + BACK,
  "The strongest of the group for the kidney, in the week they are most needed.", at(2, "Day 0 · 16:00"), caution("Pharmacy asks: this on top of two days of naproxen? What are his kidneys going to need this week?"));
tx("tx-lido", "reasonable", "Lidocaine 5% patch on the low back at 11:05, off at 23:00", "The back pain 6 to 5. It did nothing for the calves.",
  "Harmless, cheap, and it treats the symptom that brought him in. It does not treat the disease.", { when: "Day 0 · 11:05" });
tx("tx-capsaicin", "low", "Capsaicin 8% patches to both feet", "Burning for an hour under the patch, and he cannot tell anyone." + BACK,
  "A treatment for long-standing nerve pain in the clinic, applied to a man who cannot speak.", W2);
tx("tx-dulox", "timing", "Duloxetine 60 mg a day", "Not started in hospital. Reasonable in the clinic if the burning outlasts the gabapentin.",
  "A sensible drug at the wrong time: it needs weeks to work and cannot be swallowed this week.", W2, { given: false });
tx("tx-baclofen", "low", "Baclofen 10 mg three times a day", "No change. His limbs are floppy, not stiff.", "Treats the opposite problem.", at(3, "Day 5 · 12:00"));
tx("tx-pyrido", "low", "Pyridostigmine 60 mg three times a day through the tube", "No change in strength. Cramps, more saliva and one slow pulse of 52." + BACK,
  "It helps when the junction between nerve and muscle fails. Here the wire is broken before the junction, and the drug adds secretions to a man who cannot cough.", at(3, "Day 3 · 12:00"));
tx("tx-amifamp", "low", "Amifampridine 10 mg three times a day", "No change. It belongs to a different disease, one that improves for a moment after effort.", "The junction is normal on repetitive stimulation.", W2);
tx("tx-thiamine", "reasonable", "Thiamine 500 mg IV once", "No change in his eyes or his strength. The level came back normal five days later.",
  "Cheap, harmless and quick. In anyone who drinks, vomits or has had stomach surgery, give it before you have the level.", at(2, "Day 0 · 16:30"));
tx("tx-b12", "low", "Cyanocobalamin 1,000 µg into the muscle", "No change. His B12 was 512 and his methylmalonic acid normal.",
  "Give it to anyone whose nitrous oxide history is positive, before the levels come back. His history is negative and his markers are normal.", at(3, "Day 5 · 12:00"));
tx("tx-folate", "low", "Folic acid 1 mg a day", "No effect. His folate is normal.", "A tablet from the habit of giving vitamins.", at(3, "Day 5 · 12:00"));
tx("tx-hemin", "harm", "Hemin 240 mg IV", "No change in strength. The vein it ran into clotted and hurt for a week." + BACK,
  "The treatment for an attack of porphyria, in a man whose urine test was negative.", at(3, "Day 4 · 16:00"), caution("Pharmacy asks: hemin for porphyria? He has no abdominal pain. What did the urine porphobilinogen show?"));
tx("tx-gent", "harm", "Gentamicin 80 mg IV",
  "Two hours later he counts to a lower number in one breath, and his voice is thin. The pharmacist finds the reason on the drug list. The second dose is not given." + BACK,
  "There is no infection that needs it. It weakens the signal from nerve to muscle in a man who has little signal left.",
  at(1, null), stop("Pharmacy: this drug weakens the signal from nerve to muscle; its label carries a boxed warning about paralysis of the breathing muscles. He is losing strength by the hour. Which infection are you treating, and does nothing else treat it?"));
tx("tx-mag", "harm", "Magnesium sulfate 2 g IV, for a level of 2.0 mg/dL",
  "An hour later his grip was weaker, the vital capacity fell from 1.9 to 1.6 L, and the therapist called the intensivist." + BACK,
  "Given by reflex when a level looks low normal. Magnesium blocks the junction between nerve and muscle: the last thing he can spare.", at(3, "Day 1 · 02:00"),
  stop("Which level are you treating? Magnesium weakens the signal from nerve to muscle. In a man who is already weak it can be the dose that ends in a tube."));
tx("tx-kcl", "low", "Potassium chloride 40 mEq IV, for a potassium of 4.1", "Potassium 4.6 the next morning. No change in strength.",
  "Someone remembered that low potassium paralyzes. His is 4.1, and the paralysis that answers to potassium happens at 2.5.", at(3, "Day 1 · 02:00"));
tx("tx-o2", "low", "Oxygen 2 L by nose, for “breathing fast”", "Saturation 98% to 100%. Breath count 19, unchanged. The number on the monitor is now even less useful.",
  "Oxygen treats the lung, and his lungs are clean. It makes the one number everybody watches go up while the muscles keep failing.", at(2, "Day 0 · 15:00"));
tx("tx-o2-high", "harm", "Oxygen 15 L by non-rebreather mask", "Saturation 100%. The alarm will now stay silent until he has stopped breathing for a while." + BACK,
  "The most reassuring wrong move in the case: it turns off the alarm without touching the problem.", at(2, "Day 0 · 15:00"),
  caution("Respiratory therapy asks: his saturation is 98% on room air. High-flow oxygen will hide a rising carbon dioxide. What are we treating?"));
tx("tx-insulin-ss", "low", "Insulin, correction scale, during the steroid days", "Not given. Glucose 112 to 140 mg/dL throughout, and he received no steroid.",
  "An order that belongs to the treatment he did not get.", at(3, "Day 2 · 08:00"), { given: false });
tx("tx-cefepime", "reasonable", "Cefepime 2 g IV every 8 hours, Days 8 to 10", "Fever 38.6 °C down to 37.6 by Day 10, oxygen 40% back to 35%.",
  "Started for a new shadow, fever and thick secretions. Narrowed two days later when the culture named the germ.", at(4, "Day 10 · 09:00"));
extra("tx-cefazolin", "tx-id", "tx", "Cefazolin 2 g IV every 8 h (first 24 h)", "15 min", { cpt: ["J0690"], med: 3.12, chg: 49.16, basis: "4 x J0690 (Part B drug limit)" }, "cefazolin narrow staph aureus mssa pneumonia", {
  minPhase: 3, interp: { read: "A narrow antibiotic against staphylococci that are sensitive to methicillin.", means: "When the culture names a sensitive germ, the narrow drug works better and spares the rest." } });
tx("tx-cefazolin", "core", "Cefazolin 2 g IV every 8 hours, Days 10 to 14", "Temperature normal from Day 11. Seven days of antibiotic in all.",
  "The reason to take the culture: three days of the broad drug, four of the narrow one.", at(4, "Day 14 · 09:00"));
tx("tx-vanc", "low", "Vancomycin 1,500 mg IV", "Not given: the nose swab for resistant staphylococci was negative and the culture grew a sensitive germ.",
  "Reasonable in the first hours of a ventilator pneumonia, and stopped as soon as the culture is back.", at(4, "Day 10 · 09:00"), { given: false });
tx("tx-azithro", "harm", "Azithromycin 500 mg IV, for the Campylobacter",
  "The stool test stays positive for weeks either way. The QTc went from 449 to 478 ms in a man whose heart had paused six days before." + BACK,
  "The infection ended 17 days before the sample was taken. The antibodies that attack his nerves are already made.", at(4, "Day 8 · 12:00"),
  caution("Pharmacy asks: for which infection, and is it still there? Azithromycin lengthens the QT."));
tx("tx-acyclovir", "low", "Acyclovir 720 mg IV every 8 hours", "Not given. He is awake and clear, with no fever and two cells in his spinal fluid.",
  "Right reflex in encephalitis, wrong patient. Starting it is not harmless: it needs a liter of fluid a day and it can hurt the kidneys, which have enough to do this week.", at(2, "Day 0 · 16:30"), { given: false, name: "Acyclovir 10 mg/kg IV every 8 h (720 mg, first 24 h)" });
tx("tx-ceftriax", "low", "Ceftriaxone 2 g IV every 12 hours", "Not given. Two cells, no fever, a supple neck.",
  "For Lyme disease of the roots it would be the treatment, and the test for it is negative.", at(2, "Day 0 · 16:30"), { given: false });
tx("tx-doxy", "low", "Doxycycline 100 mg twice a day", "Not given. No tick, no rash, no fever.", "A fair thought in June, when the ticks are out, and the serology answers it.", at(2, "Day 0 · 16:30"), { given: false });
none("tx-botantitox", "low", "Not given. The health department advised against it after the phone call: weakness that climbed from the feet, normal pupils, normal saliva, and reduced vibration sense.",
  "In a real botulism case the antitoxin is given before any test comes back, because it only stops the toxin that is still floating free[@Rao2021].", at(2, "Day 0 · 16:00"));
none("tx-vax-flu", "timing", "Not given during the admission. At the clinic visit on Day 120 the question came up again: his illness did not follow a vaccine, and he can have the vaccine next autumn.",
  "After this illness, people worry about every needle. His started with a chicken, not a vaccine. In 550 confirmed cases, none of the six who had it twice had been vaccinated in the two months before the second attack[@Baxter2012]. After the 2009 H1N1 pandemic vaccine the risk was about 1.6 extra cases per million people vaccinated (incidence rate ratio 2.35, 95% CI 1.42 to 4.01)[@Salmon2013]; a signal has been reported for the newer RSV vaccines[@Anastassopoulou2025].", at(4, "Day 120 · 11:00"));
none("tx-vax-zoster", "low", "Not given now. Discussed for later with the usual warning.",
  "The recombinant zoster vaccine carries a small excess risk of this illness, about 3 extra cases per million doses in people over 65[@Goud2021]. Weigh it with him when he is well.", at(4, "Day 120 · 11:00"));
none("tx-pembro", "low", "Not given, and he needs no cancer treatment. It is here because checkpoint inhibitors can cause this picture: new neurological symptoms in someone on one of these drugs are the drug until proven otherwise[@Abrahao2024].",
  "Ask what somebody started in the last three months.", W2);

/* =====================================================================================================================
   15. Nursing and monitoring. On this unit the orders are the treatment
   ===================================================================================================================== */
tx("nur-fvc-q4h", "core", "Vital capacity, inspiratory and expiratory pressure, breath count and neck flexion every 3 to 4 hours, more often once they fall. Same therapist through the shift, lips held closed. Call the attending at 1.75 L (a fall of 30%), 1.44 L (20 mL/kg), MIP weaker than 30, MEP below 40, count under 15, or saliva he can no longer swallow.",
  "The sheet hangs on the door, with the numbers at which to call. First entry in the unit at 20:00. Every value stands with its hour in the flowsheet “Breathing”.",
  "Eight measurements in 21 hours drew the line that everything else followed: 2.5, 2.3, 2.1, 1.9, 1.7, 1.5, 1.3, 1.1 L. The single most useful order of the case. Write the numbers that trigger a call into the order, not into your head. And write who measures: a different technique looks like a change in the patient.",
  at(3, "Day 0 · 17:40"), { now: "The single most useful order of the night. Write the numbers that trigger a call into the order, not into your head. And write who measures: a different technique looks like a change in the patient.",
    means: "The 20/30/40 rule and a fall of more than 30% in any of the three[@Lawn2001]. Rounds every four hours are expert opinion; the slope decides, not one value[@Leonhard2019]." });
tx("nur-spo2", "low", "Continuous pulse oximetry, alarm at 92%",
  "It never alarmed. Between 14:00 on Day 0 and 11:00 on Day 1 the saturation went 98, 98, 98, 98, 98, 98, 98, 97 while the vital capacity fell by 56%.",
  "Not wrong, and not a monitor of breathing. It watches the lung, and his lungs are healthy. Order it beside the vital capacity, never instead of it.",
  at(3, "Day 1 · 11:00"), ev("t_spo2_normal"));
tx("nur-tele", "core", "Continuous cardiac monitoring from arrival in the unit",
  "On the monitor from the first minute: sinus rhythm, 118, as even as a clock. Alarm for every pause above 3 seconds.",
  "It caught the pause of six seconds on Day 2 at 14:20, with the suction catheter in the picture. The deaths in this illness that are not from the lungs come from the heart. A monitor with somebody watching it is the whole intervention.", at(3, "Day 0 · 17:30"),
  { now: "The deaths in this illness that are not from the lungs come from the heart. A monitor with somebody watching it is the whole intervention." });
tx("nur-npo", "core", "Nothing by mouth, tablets included, from 14:20 on Day 0. Mouth care every 4 hours, suction within reach of his right hand",
  "Nothing went down the wrong way after 14:20. The 11:05 acetaminophen had gone down with a sip and nobody had watched.",
  "One failed swallow screen changes the route of every drug. Say it out loud at handover, or someone brings tea.", at(2, "Day 0 · 14:20"), ev("e_bulbar_weak"));
tx("nur-aspiration", "core", "Aspiration precautions: upright, suction at the bedside, nothing by mouth, mouth care after each round",
  "Upright, and with the suction tube in reach of his hand, he keeps his saliva out of his lungs.",
  "The throat is weak before the diaphragm is. Saliva is the first thing that goes down the wrong way.", at(2, "Day 0 · 14:20"));
tx("nur-hob30", "core", "Head of the bed at 30 degrees or higher at all times, flat only for a named procedure",
  "He asked for it himself. Flat for 40 seconds, his rate went from 24 to 30 and the neck muscles stood out.",
  "Gravity holds the belly off a weak diaphragm. Sitting him up is a treatment and it costs nothing.", at(2, "Day 0 · 14:00"), ev("h_orthopnea"));
tx("nur-flat", "harm", "Head of the bed flat (ordered for the lumbar puncture, left in place)",
  "Respirations 30 within a minute, scalene muscles working, and he asked to sit up at 40 seconds. Left flat overnight, his vital capacity reads 1.9 L instead of 2.1 and he does not sleep." + BACK,
  "Lying flat after a lumbar puncture does not prevent the headache, and here it takes away a quarter of his breath. Cancel the order when the needle is out.",
  at(2, "Day 0 · 15:50"), caution("Nursing asks: he cannot breathe flat. For how long?"));
tx("nur-neuro-q4h", "core", "Neurological checks every 4 hours: strength in six movements, neck flexion, swallow, pin level on the trunk, anal tone if the bladder changes",
  "First sheet at 13:40: 40 of 60, no level, normal squeeze. Everybody who comes after scores the same six movements in the same words.",
  "Write what is to be checked, or you get “moves all four”. Keeping the trunk level and the sphincter on the list is what keeps the cord excluded through the night.", at(2, "Day 0 · 14:30"));
tx("nur-neuro-q1h", "low", "Neurological checks every hour", "Done on the first night in the unit. He did not sleep, and the numbers were the same as the four-hourly ones.",
  "Hourly strength testing wakes a frightened man all night and adds nothing. The breathing numbers are the ones to repeat.", at(3, "Day 1 · 08:00"));
tx("nur-io", "reasonable", "Strict intake and output with a daily weight", "The urine column is the one to watch: 310 mL at 12:30, 150 mL at 17:50, with effort.",
  "It showed the full bladder on Day 0 at 22:15 and the ileus on Day 4. Boring, and it is how a bladder that has stopped is noticed before it holds a liter.", at(3, "Day 0 · 18:00"), { now: "Boring, and it is how a bladder that has stopped is noticed before it holds a liter." });
tx("nur-cath", "reasonable", "Bladder scan every 4 hours, catheter in and out above 400 mL",
  "17:50: passes 150 mL with effort. 22:15: 380 mL, no urge, pressure 186/104. The catheter that went in then stayed, because he could not feel when the bladder was full.",
  "The gentler option while he can still feel. When the sensation goes too, an indwelling catheter saves four bladder distensions a day, and each of those sets off a pressure swing.", at(3, "Day 0 · 22:15"), ev("t_bladder_retention"));
tx("nur-foley", "reasonable", "Indwelling catheter from 22:15 on Day 0, out once he could void", "380 mL at once. The pressure fell from 186/104 to 138/82 within ten minutes, and the urine stayed clean.",
  "A full bladder is one of the triggers of the pressure swings. Ask every day whether it can come out: every catheter day adds its own risk of infection.", at(3, "Day 0 · 22:15"), ev("t_bladder_retention"));
tx("nur-turn", "core", "Turn every 2 hours, slowly, with a warning. Heels off the bed. Skin and the back of the head checked every shift",
  "Two people, a word to him first, then the turn. The pressure climbs with it and comes back.",
  "One red heel, after he had spelled HEEL on Day 3, and no ulcer. One turn dropped his pressure, on Day 4 at 10:15: 128/76 to 88/52. He cannot shift his own weight and he cannot tell you.", at(3, "Day 0 · 18:00"), { now: "He cannot shift his own weight, and soon he will not be able to tell you. Turning is also one of the triggers of a pressure swing, which is why it is done slowly." });
tx("nur-scd", "core", "Compression sleeves on both legs from arrival in the unit", "On within the hour. The first enoxaparin follows at 22:00.", "Two measures, not one, for legs that did not move for a month. No clot.", at(3, "Day 0 · 17:40"), { now: "Two measures, not one, for legs that do not move." });
tx("nur-stockings", "reasonable", "Graduated stockings and calf pumps from admission, an abdominal binder before he sits up",
  "Stockings and pumps are on, with the enoxaparin. The binder waits for the day he first sits up.",
  "No binder was used in the end: on Day 6 he went from 140/84 to 96/58 on the edge of the bed, and the second try that afternoon held at 118/70. Mechanical and cheap. Stockings and pumps are for clots; a binder is for the pressure on the day he first tries to sit.", at(3, "Day 0 · 18:00"), { now: "Mechanical and cheap. Stockings and pumps are for clots; a binder is for the pressure on the day he first tries to sit." });
tx("nur-eye", "core", "Artificial tears every 2 hours by day, ointment to both eyes every 4 hours, lids taped at night, from Day 0",
  "The cornea stays moist. The tape goes on when he wants to sleep, not before.",
  "A few dry spots on Day 3, nothing worse. His lids did not meet for about three weeks, and his eyes were how he talked. This is not a cosmetic order.", at(3, "Day 0 · 20:00"), { now: "His lids do not meet by 2 to 3 mm. A cornea dries in hours, and if he has a tube tomorrow he cannot say that his eye hurts." });
tx("nur-comm", "core", "Letter board at the bedside and an agreed signal, from Day 0: eyes up for yes, down for no. A call pad beside his right cheek",
  "Practiced with him and his wife on the first evening, while he can still say what is wrong with it.",
  "Through it he asked for a blanket on Day 1 and for a warning before being touched on Day 4, and on Day 7 he spelled BIKE: his daughter's training wheels, and the Sunday that had come and gone. Agree on yes and no before the tube, while he can still speak. Afterwards you are guessing.", at(3, "Day 0 · 19:00"), { now: "Agree on yes and no before the tube, while he can still speak. Afterwards you are guessing." });
tx("nur-splint", "reasonable", "Wrist and ankle splints at night, off every 2 hours, all joints moved twice a day", "No contractures. Skin intact under the splints.",
  "Feet that hang for six weeks come back as feet that cannot clear the floor.", at(3, "Day 2 · 10:00"));
tx("nur-mobility", "reasonable", "Out of bed as soon as the circulation allows: head up in steps, then the edge of the bed with two people",
  "The head of the bed goes up in steps. The edge of the bed follows on the first day his pressure holds.",
  "First attempt on Day 6: two minutes, 140/84 falling to 96/58, laid back, and again in the afternoon for four minutes. Early sitting is good for the lungs and the mind, and his pressure sets the pace.", at(3, "Day 6 · 11:00"), { now: "Early sitting is good for the lungs and the mind, and his pressure sets the pace. Go up in steps." });
tx("nur-bedrest", "low", "Bed rest", "Nothing moved for two days, which is what it says.", "The default that nobody orders on purpose. Order the opposite.", at(3, "Day 2 · 10:00"));
tx("nur-fall", "reasonable", "Fall precautions: rails up, bed low, a call pad he can reach, nobody sits him up alone", "He did not fall. He had fallen on the stairs at home the night before he came in.",
  "Not the usual confused patient. He is clear and his legs simply do not hold.", { when: "Day 0 · 10:30" });
tx("nur-delirium", "reasonable", "Delirium bundle: lights by day, dark and quiet at night, clock and calendar in sight, no blood draws between midnight and five, family pictures, out of bed when possible",
  "He knows the day, the hour and the name of his nurse.",
  "He was never delirious. He had one bad dream again and again, the walk-in freezer that would not open. In someone who is awake, paralyzed and voiceless, the bundle is the treatment that stops a delirium before it starts.", at(3, "Day 1 · 20:00"), { now: "In someone who is awake, paralyzed and voiceless, the bundle is the treatment that stops a delirium before it starts." });
tx("nur-sitter", "low", "One-to-one observation", "A person sat with him, which he liked. It does not replace a monitor or a therapist.", "He is not confused. What he needs is a way to call, and someone who answers.", at(3, "Day 1 · 20:00"));
tx("nur-restraint", "harm", "Soft wrist restraints", "He had moved his hand toward the tube. His hand reaches 4 cm. Tied down, he could no longer use the call pad, and he spelled nothing for two days." + BACK,
  "A paralyzed man cannot pull out a tube, and the restraint takes away his only means of calling for help.", at(3, "Day 2 · 20:00"), { minPhase: 3 },
  stop("He is awake and clear, and his hands are weak. What are you afraid he will do with them? Restraints would take away the call pad and the letter board, the only ways he can reach anyone."));
tx("nur-iv", "reasonable", "Two large cannulas", "Both in by 14:40, and everything he needed ran through them.",
  "Enough for everything he needs. No central line.", at(2, "Day 0 · 14:40"));
tx("nur-glucose", "low", "Glucose every 6 hours", "112 to 140 mg/dL throughout, with tube feeding and no steroid.", "It belongs to the steroid course he never had.", at(3, "Day 2 · 08:00"));
tx("nur-temp", "reasonable", "Temperature every 4 hours, and tell the team about every fever", "It found the 38.6 °C at 08:00 on Day 8, an hour before the first dose of cefepime.",
  "Fever in a ventilated patient means cultures and a chest film the same hour. Of 320 patients in one center 14 died, most of them of pneumonia on the ventilator[@Lawn1999b].", at(4, "Day 8 · 07:00"));
tx("nur-iso-contact", "low", "Contact isolation for Campylobacter", "Gloves and apron for two days. Infection control lifted it: the stool is formed and standard precautions are enough.",
  "Isolation is not harmless. It means fewer visits, fewer checks and a lonelier room.", at(4, "Day 8 · 16:00"));
tx("nur-fluidres", "harm", "Fluid restriction, 1 liter a day, for a sodium of 132",
  "By the next morning his pressure fell to 84/50 when he was turned, and he needed 500 mL of fluid and a vasopressor for two hours. The sodium measured on the gas machine had been 136 all along." + BACK,
  "The sodium was never low. Drying out a man whose vessels cannot tighten is the harm.", at(3, "Day 4 · 10:00"), { minPhase: 3 },
  stop("The low sodium is an artifact of the immunoglobulin: the blood gas machine reads 136 and the measured osmolality is 287. His pressure depends on his volume."));
tx("nur-bp-goal", "reasonable", "Write the pressure goal in numbers: treat above 180 systolic or below 90 for more than 10 minutes, and look for the trigger first",
  "The night nurse knows what to look for before she treats, and when to call.",
  "Eight swings in the first week: position, a full bladder, pain, suction, the drugs for the tube. A drug to lower the pressure was needed once, a drug or fluid to raise it three times. Without numbers, somebody treats the peak at four in the morning with whatever is at hand.", at(3, "Day 0 · 19:30"), ev("t_bp_lability"), { now: "Without numbers, somebody treats the peak at four in the morning with whatever is at hand." });
tx("nur-alertcard", "core", "Warning in the record, a bracelet and a card for his wallet: no succinylcholine",
  "It is on the allergy list, the pharmacy knows, and the card went home with him. In six months he will have a tooth out and nobody will remember this admission.",
  "The danger outlasts the weakness by months. The card is the part of the treatment he takes home.", at(4, "Day 40 · 10:00"));
tx("nur-code", "reasonable", "Talk about what he wants, with him, while he can still speak", "Full code. He agrees to the machine “for a while, if it comes out again”, and his wife speaks for him. Signed at 17:55 on Day 0.",
  "Thirty minutes on the first evening, not at three in the morning through an interpreter of eye movements.", at(3, "Day 0 · 17:55"));
tx("nur-discharge", "reasonable", "Teaching before rehabilitation, with teach-back: what happened, what to watch for, what to do if strength is lost again",
  "Both of them could say it back: call neurology for the loss of two grades in any muscle or for new tingling that spreads, show the card, no succinylcholine, and weekly vital capacity in rehabilitation.",
  "The thing most often forgotten: what a relapse looks like, and whom to call.", at(4, "Day 40 · 10:30"));

/* =====================================================================================================================
   15b. The second call and the second sample. again(base, phase, { … }) writes what a colleague says, or a test shows, in a later phase:
   a hidden order that "repeat" finds (id base-p3, base-p4), and the same text for whoever orders it there for the first time.
   Prices: the test costs what the first one cost; a second visit is a follow-up visit (99232: 2.11 RVU x 33.4009 = $70.48, average charge 2024 $192.23)
   ===================================================================================================================== */
const VISIT = { cpt: ["99232"], med: 70.48, chg: 192.23, basis: "99232" }, FREE = { cpt: [], med: null, chg: null };
const COST = { "fvc-nif": ["94010", 29.73, 96.77], abg: ["82805", 78.77, 151.21], bmp: ["80048", 8.46, 47.97], cbc: ["85025", 7.77, 37.12], crp: ["86140", 5.18, 55.53], "cxr-port": ["71045", 25.38, 41.07],
  ecg: ["93000", 15.36, 69.03], trop: ["84484", 12.47, 101.34], "bladder-scan": ["51798", 12.69, 70.89], bcx: ["87040", 20.64, 175.24] };
const again = (base, phase, name, cat, kind, res, here, o) => {
  const id = `${base}-p${phase}`, p = COST[base], when = res.when, r = Object.assign({}, res); delete r.when; o = o || {};
  EXTRA.push(Object.assign({ id, cat, kind, name, tat: "", syn: "", hidden: true, minPhase: phase, rphase: phase }, p ? { cpt: [p[0]], med: p[1], chg: p[2], basis: p[0] } : kind === "consult" && !o.free ? VISIT : FREE));
  X[id] = Object.assign({ value: o.value || (X[base] || {}).value || "reasonable", when, rphase: phase, result: r, interp: { here } }, o.ev ? { ev: o.ev } : {});
  const B = X[base]; B.repeat = Object.assign({}, B.repeat, { [phase]: id }); B.result = B.result || {}; if (o.first !== false) B.result.byPhase = Object.assign({}, B.result.byPhase, { [phase]: Object.assign({ rows: null, text: null, trace: null }, res) });
};
const reply = (id, ph, t, when) => { const r = X[id].result; r.byPhase = r.byPhase || {}; [].concat(ph).forEach(n => { r.byPhase[n] = { text: t, when: when || "Same day" }; }); };      /* the first call in a later phase */
const early = (id, t) => { X[id].early = t; };

/* ---------- tests a second time */
again("fvc-nif", 2, "Vital capacity and NIF, second measurement", "bed", "bedside", { when: "Day 0 · 16:45", rows: [["Vital capacity", "2.3 L", "2.5 L at 14:00", "L"], ["Vital capacity by weight", "32 mL/kg", "60–70", "L"], ["Maximal inspiratory pressure", "44 cm H₂O (NIF −44)", "> 80", "L"], ["Maximal expiratory pressure", "56 cm H₂O", "> 80", "L"], ["Breath count, same minute", "18", "25 or more", "L"], ["Technique", "Same therapist, same position, lips held closed", "", ""]] },
  "8% lost in less than three hours. One number is a state, two are a direction.", { first: false, ev: ["t_vc_low"] });
again("fvc-nif", 3, "Vital capacity and NIF, in intensive care", "bed", "bedside", { when: "Day 0 · 20:00", text: "The therapists measure every three to four hours, the same person through the shift. Every value stands with its hour in the flowsheet “Breathing”, and you get the newest one when you examine him." },
  "Do not order single values any more. Read the line.", { first: false });
again("fvc-nif", 4, "Vital capacity, off the ventilator for one breath", "bed", "bedside", { when: "Day 10 · 08:30", rows: [["Vital capacity", "0.5 L", "0.4 L on Day 5", "L"], ["Vital capacity by weight", "7 mL/kg", "60–70", "L"], ["Technique", "One breath off the ventilator, cuff inflated", "", ""]] },
  "Once a day is enough now. The first value above 10 mL/kg starts the weaning.", { first: false });
again("abg", 3, "Arterial blood gas, first night", "chem", "lab", { when: "Day 1 · 06:05", rows: [["Day 0 20:00", "pH 7.43, pCO₂ 36, pO₂ 94", "24 breaths a minute", ""], ["Day 1 06:00", "pH 7.40, pCO₂ 40, pO₂ 91", "28 breaths a minute", "A"], ["For comparison, Day 0 14:08", "pH 7.46, pCO₂ 33, pO₂ 96", "24 breaths a minute", ""]] },
  "On paper the second gas is the more normal one. It is the worse one: he breathes faster and moves less.", { first: false });
again("abg", 4, "Arterial blood gas, with the fever", "chem", "lab", { when: "Day 8 · 08:20", rows: [["pH", "7.39", "7.35–7.45", ""], ["pCO₂", "41 mm Hg", "35–45", ""], ["pO₂", "76 mm Hg on 40% oxygen", "80–100", "L"], ["Bicarbonate", "24 mmol/L", "22–26", ""]] },
  "Now the lung is the problem, for the first time in this illness.", { first: false });
again("bmp", 3, "Basic metabolic panel, daily in intensive care", "chem", "lab", { when: "Day 1 · 06:00", rows: [["Sodium", "137 mmol/L", "135–145", ""], ["Potassium", "3.9 mmol/L", "3.5–5.1", ""], ["Creatinine", "0.85 mg/dL", "0.70–1.30", ""]] },
  "Quiet numbers. The sodium is worth a look every day: a low one is common in this illness, 24 of 50 patients in one series, most of them from too much antidiuretic hormone[@Saifudheen2011].", { first: false });
again("bmp", 4, "Basic metabolic panel, first and second week", "chem", "lab", { when: "Day 10 · 06:00", rows: [["Day 4 06:00, laboratory", "Sodium 132", "135–145", "L"], ["Day 4 08:30, blood gas machine", "Sodium 136", "135–145", ""], ["Day 10, sodium", "138 mmol/L", "135–145", ""], ["Potassium", "4.1 mmol/L", "3.5–5.1", ""], ["Creatinine", "0.80 mg/dL", "0.70–1.30", ""], ["Glucose", "118 mg/dL", "70–139", ""]] },
  "Two sodiums from one patient on Day 4: the big analyzer dilutes the sample and is misled by the protein of the immunoglobulin[@Lawn1998]. The measured osmolality tells a true low sodium from a false one. Six days after the last dose the two machines agree again.", { first: false });
again("cbc", 3, "CBC, first morning in intensive care", "heme", "lab", { when: "Day 1 · 06:00", rows: [["WBC", "8.1 ×10³/µL", "4.0–11.0", ""], ["Hemoglobin", "13.9 g/dL", "13.5–17.5", ""], ["Platelets", "298 ×10³/µL", "150–400", ""]] }, "Nothing here explains anything, and nothing forbids the enoxaparin.", { first: false });
again("cbc", 4, "CBC, with the fever", "heme", "lab", { when: "Day 8 · 08:40", rows: [["WBC", "14.2 ×10³/µL", "4.0–11.0", "H"], ["Neutrophils", "86%", "40–75", "H"], ["Hemoglobin", "12.6 g/dL", "13.5–17.5", "L"], ["Platelets", "388 ×10³/µL", "150–400", ""]] }, "A fever, a new shadow and thick secretions: treat, and take cultures first.", { first: false });
again("crp", 4, "C-reactive protein, with the fever", "chem", "lab", { when: "Day 8 · 08:40", rows: [["CRP", "96 mg/L", "< 5.0", "H"]] }, "3.1 on the first day. This is the pneumonia, not the nerves.", {});
again("trop", 3, "Troponin, second sample", "chem", "lab", { when: "Day 2 · 15:00", rows: [["hs-Troponin T", "9 ng/L", "< 22 (99th percentile)", ""]] }, "The heart is healthy. The nerves that steer it are not.", { first: false });
again("ecg", 3, "ECG, second tracing", "bed", "bedside", { when: "Day 2 · 14:40", rows: [["Rhythm", "Sinus rhythm, 104 bpm", "60–100", "H"], ["PR interval", "152 ms", "120–200", ""], ["QRS duration", "90 ms", "< 120", ""], ["QTc (Bazett)", "438 ms", "< 450", ""]] }, "Normal conduction before and after. The sinus node was switched off for six seconds; no wire is loose.", { first: false });
again("cxr-port", 3, "Chest X-ray, portable, second film", "ct", "img", { when: "Day 1 · 11:50", text: "CLINICAL QUESTION: Position of the breathing tube.\n\nFINDINGS:\n- Tip of the tube 4 cm above the carina.\n- Small collapse at the base of the left lung.\n- Diaphragms high on both sides, as on Day 0.\n\nIMPRESSION: Tube in good position. Small collapse at the left base." }, "The collapse is what small breaths leave behind. The ventilator opens it again.", { first: false });
again("cxr-port", 4, "Chest X-ray, portable, with the fever", "ct", "img", { when: "Day 8 · 08:45", text: "CLINICAL QUESTION: Fever 38.6 °C, thick secretions.\n\nCOMPARISON: Day 1.\n\nFINDINGS:\n- New opacity in the right lower lobe.\n- Left base clear again.\n- Tube 4 cm above the carina. Feeding tube below the diaphragm.\n\nIMPRESSION: New opacity in the right lower lobe. With this fever a pneumonia." }, "Eight days on a ventilator. In a French series 63 of 81 ventilated patients with this illness had a pneumonia[@Orlikowski2006].", { first: false });
again("bladder-scan", 3, "Bladder scan, first evening in intensive care", "bed", "bedside", { when: "Day 0 · 22:15", rows: [["Last time he passed urine", "17:50, 150 mL with effort", "", ""], ["In the bladder", "380 mL", "< 100 mL after voiding", "H"], ["Urge", "None", "", "A"]] },
  "A bladder that fails on day 2 is also a sign of the cord. Drain it, then test the trunk and the sphincter again.", { first: false, ev: ["t_bladder_retention"] });
again("bladder-scan", 4, "Bladder scan, second week", "bed", "bedside", { when: "Day 10 · 09:00", text: "Not needed: the catheter is in since Day 0, and it drains." }, "Ask every day whether it can come out. It did on Day 24.", { first: false });
again("bcx", 4, "Blood cultures, with the fever", "infx", "lab", { when: "Day 8 · 08:40", rows: [["Set 1, right arm", "No growth", "No growth", ""], ["Set 2, left arm", "No growth", "No growth", ""], ["Drawn", "At 38.6 °C, before the first cefepime", "", ""]], text: "The aspirate from the windpipe grew Staphylococcus aureus, sensitive to methicillin (Day 10). It did not reach the blood." },
  "The right two bottles on the right morning: fever 38.6 °C, a new shadow on the film, and no antibiotic yet. Without growth in the blood, seven days are enough.", { value: "reasonable" });

/* "repeat vital capacity" finds the nursing order (an alias of the shared catalog wins over every name): in the emergency department the second value is its answer */
X["nur-fvc-q4h"].rphase = 2;
X["nur-fvc-q4h"].result.byPhase = { 2: { when: "Day 0 · 16:45", effect: "16:45, the same therapist, the same position, his lips held closed: 2.3 L (2.5 at 14:00), 32 mL/kg, 44 cm H₂O in, 56 out, and he counts to 18. The next one is due at 20:00." } };

/* ---------- colleagues a second time */
again("c-resp", 2, "Respiratory therapist, at the second measurement", "cons", "consult", { when: "Day 0 · 16:46", by: "respiratory therapist", text: "2.3 liters, 44 in, 56 out, and he counts to 18. Same chair, same hands on his lips. This is not an accident of technique: he has lost 200 milliliters since two o’clock.\nI go home at seven. The night therapist has the sheet and his name." }, "The same person, twice. Now it is a measurement.", { first: false, free: true, ev: ["t_vc_low"] });
again("c-resp", 3, "Respiratory therapist, the night shift", "cons", "consult", { when: "Day 0 · 20:05", by: "respiratory therapist", text: "I took over at seven. The day therapist showed me how she seals his lips with two fingers, so that my number can be compared with hers.\nI come every three to four hours and write the hour next to the number: flowsheet “Breathing”. When I call you tonight it will be with a number, not with a feeling." }, "Two people, one technique, one sheet. Only then does a fall mean a fall.", { free: true });
again("c-resp", 4, "Respiratory therapist, second week", "cons", "consult", { when: "Day 10 · 11:00", by: "respiratory therapist", text: "0.5 liters. We begin with minutes, when he can lift his head again, and he rests on the machine at night. Every day a little longer.\nTell his wife that this is work, and that a bad day is only a bad day." }, "Weaning is training: short, with pauses, never to exhaustion.", { free: true });
again("c-nicu", 3, "Neurocritical care, now his own team", "cons", "consult", { when: "Day 0 · 18:00", by: "attending", text: "He has been ours since five past five. The numbers at which I want a call are on the door.\nWhat we need from you: one examination a day by the same person, and your word on the treatment. What you get from us: the breathing numbers at every change of shift, and a call before anything is urgent." }, "Two teams, one sheet.", {});
again("c-nicu", 4, "Neurocritical care, second week", "cons", "consult", { when: "Day 10 · 09:30", by: "attending", text: "Day 10. The lung is clearing, the pressure has been quiet since Day 6, and nothing moves. His wife asks for a second course, and so does half of my team.\nYou are the neurologist. Give us one sentence that all of us can repeat to her." }, "What they ask for is a sentence, not a drug.", {});
again("c-pt", 3, "Physical therapist, in intensive care", "cons", "consult", { when: "Day 3 · 13:30", by: "physical therapist", text: "All joints moved twice a day, slowly, to the end of the range. Shoulders and ankles first, they stiffen fastest. Splints for the feet at night.\nNo exercise against resistance: a muscle that is losing its nerve does not get stronger by work.\nWe raise the head of the bed in steps, with the arterial line running. The edge of the bed comes when his pressure allows it." }, "The first evening they told you that he could not go home. Now they keep his joints for the day when the nerves come back.", {});
again("c-pt", 4, "Physical therapist, second week", "cons", "consult", { when: "Day 10 · 14:00", by: "physical therapist", text: "Edge of the bed with three people, one of them for his head. Six minutes today, 118/74 at the end. Both ankles reach 90 degrees.\nWhen the wrists begin to move, call me the same day. Then the program changes." }, "They will be the first to see it.", {});
again("c-slp", 4, "Speech and language pathologist, second week", "cons", "consult", { when: "Day 10 · 15:00", by: "speech and language pathologist", text: "No voice yet: a speaking valve needs a tube in the neck and some breaths of his own. After the tracheostomy we come back as soon as he manages an hour without the machine.\nUntil then the board. He is up to two words a minute, and he has begun to shorten them." }, "The voice comes back before the tube is out. Say that to him now.", {});
again("c-anes", 4, "Anesthesia and airway team, before the tracheostomy", "cons", "consult", { when: "Day 10 · 16:00", by: "attending", text: "At the bedside, with propofol, fentanyl and a small dose of rocuronium.\nThe rule has not changed, and now it is stricter. Two weeks without their nerve: his muscles carry more receptors than on the first day. No succinylcholine this week, and none next year." }, "The danger grows with the days and outlasts the weakness[@Feldman1990].", {});
again("c-pharm", 4, "Clinical pharmacist, second week", "cons", "consult", { when: "Day 10 · 10:30", by: "clinical pharmacist", text: "Cefepime off, cefazolin 2 g every 8 hours to Day 14: seven days in all. Famotidine ends with the ventilator.\nSomebody asked about a second course of immunoglobulin. 144 grams, about $14,500, and more clots. Before I mix it I would like to hear the new reason." }, "They ask the right question: what is new?", { free: true });
again("c-cards", 4, "Cardiology, second week", "cons", "consult", { when: "Day 10 · 11:00", by: "attending", text: "No pause since Day 2, so the pads came off yesterday. The pulse is 104, and it may stay there.\nHe takes home no pacemaker and no pill from us." }, "A week without a pause, as agreed.", {});
again("c-psychol", 4, "Clinical psychologist, third session", "cons", "consult", { when: "Day 10 · 14:30", by: "clinical psychologist", text: "Sad in the evening and curious in the morning. He asks FOREVER, every night.\nMy advice: answer it every time, with the same words, and write them on the wall where he can see them. “Not forever. Weeks, and we do not know how many.”" }, "A sentence that everybody says in the same way is a treatment.", { free: true });
again("idc", 4, "Infectious diseases, second week", "cons", "consult", { when: "Day 10 · 09:00", by: "fellow", text: "The aspirate grows a methicillin-sensitive Staphylococcus, the blood cultures stay clean, the fever is falling. Cefazolin, seven days in all.\nThe stool: you were right to call the laboratory. No antibiotic for it. The diarrhea has been over for almost three weeks, and the damage comes from his own antibodies." }, "One germ to treat, and one that only explains.", {});
again("oph", 4, "Ophthalmology, second week", "cons", "consult", { when: "Day 10 · 12:00", by: "resident", text: "The cornea is clear on both sides. Ointment and tape go on until the lids meet. Call us for a red eye, otherwise we do not need to come back." }, "Four orders a day kept two eyes.", {});
again("c-neuromusc", 4, "Neuromuscular neurology, second week", "cons", "consult", { when: "Day 10 · 13:00", by: "attending", text: "Day 12 of the weakness, and nothing has begun to recover. That is still ordinary.\nNow use the tube you froze: antibodies against the proteins beside the node. I expect them to be negative. If they are not, he needs a different drug.\nDo not repeat the nerve study unless you have a question for it." }, "The frozen tube of the first afternoon earns its place in the freezer.", {});
reply("c-nsgy", 3, "The bladder has failed, but the tone is normal, there is no level, and his face is weak. We would not take him down tonight either: he cannot lie flat.\nAs soon as he can, the whole spine with contrast. If he gets a level or the tone goes, call me at any hour, and we scan him with a tube in.");
reply("c-nsgy", 4, "The cord was normal on Day 3, from C1 to the tip, and he is weak on both sides alike. There is nothing for us to do.");
reply("c-psych", [3, 4], "He is awake, he cannot move, and at three in the morning he is afraid. That is not an illness of the mind.\nNo benzodiazepine and no haloperidol. A clock he can see, a warning before every touch, and a person who stays.");
reply("c-pulm", 3, "This is a pump that is failing, and his face and throat go with it. No mask: his lips leak, and saliva would follow the air.\nBelow 20 mL per kilogram it is a tube, by plan and by day. Call the airway team before the number gets there.");
reply("c-pulm", 4, "Work by day, rest at night, in minutes first. A weak pump is trained like a weak leg.\nThe right lower lobe is clearing. Nothing else from us.");
reply("c-ethics", 4, "He spells FOREVER with a question. That is a question about the outlook, and it deserves an answer. It is not a wish to stop.\nAsk him again what he wants when he can speak, and before that with yes and no.");
reply("c-tox", [3, 4], "Still nothing that points to a poison. The course speaks against it: it climbed, and no new drug or bottle has turned up. We close the case.");

/* ---------- called or ordered before its time: the answer of that hour. Nothing is placed, it can be ordered again later */
early("c-cards", "Cardiology, by phone: sinus tachycardia of 118, normal intervals, troponin 7. The heart is not the cause. A pulse that does not move with the breath points to the nerves that steer it. Do not slow it down, put him on a monitor, and call again if it ever stops.");
early("c-ep", "There is no pause and no block to talk about. Cardiology has the same answer: leave the pulse alone.");
early("c-anes", "Anesthesia, by phone: what is his vital capacity, and which way is it going? He talks and he swallows. Put him where somebody measures it every three hours, and call us early, by day.");
early("c-psychol", "Not now. He is afraid because he cannot breathe deeply. Solve that first. When he is awake on a ward or a ventilator, we come.");
early("c-pain", "Acetaminophen for the moment, and no opioid before somebody has measured his breath. Call again when he is in bed upstairs.");
early("c-ethics", "He is awake, clear and can decide. Ask him what he wants while he can still tell you. There is no dispute for us to settle.");
early("c-nephro", "Creatinine 0.86, normal sodium and potassium. No question for us today. Keep the naproxen off.");
early("c-gi", "The diarrhea is over and the belly is soft. A stool sample for PCR, when he has one. No endoscopy.");
early("c-uro", "He emptied his bladder at 12:30 and 40 mL were left. Scan again every four hours, and call us if it holds more than 400.");
early("c-ot", "He goes nowhere today. We come when he has a bed.");
early("c-nutrition", "Nothing by mouth until somebody has watched him swallow. We see him tomorrow, wherever he is.");
early("c-pall", "He is 41 and has been ill for four days. Call us for symptoms that nobody can control. That is not today.");
early("intubation", "Anesthesia: not now. He talks, he swallows and he still moves air. Take him to a unit that measures every three hours, and call us before it is urgent.");
early("vent", "There is no tube, and there is no need for one at this hour.");
["tx-etomid", "tx-rocuronium", "tx-phenyleph", "tx-sugam", "tx-propofol"].forEach(k => early(k, "Nobody is putting in a tube now. The pharmacy keeps the drug ready for the day when somebody does."));
early("tx-gbp", "Not before his breath has been measured and his airway is safe. It makes people sleepy.");
early("tx-fentanyl", "Not on this floor. An opioid only with a nurse in the room and a number for his breath.");
early("ng-tube", "Not today. He takes nothing by mouth and has fluid by vein. If he needs a tube for his breath, the feeding tube goes in the same day.");
early("tx-tubefeed", "Not today. He had breakfast, and nobody feeds a man whose airway may be needed tonight.");
early("trach", "Too early to decide. It is a question for the second week, if nothing has begun to move by then.");
early("lp-repeat", "Why a second needle? The first one answered the question about cells. Ask again if he gets a fever or a course that does not fit.");
early("tx-cefazolin", "There is no infection to treat.");
early("tx-cefepime", "There is no infection to treat.");
early("tx-ivig2", "The first course has just been given or is still running. It needs weeks to show what it can do, and nobody can call it a failure in the first week.");
early("plex-after", "The apheresis service: “You want us to take out what you put in last night?”");
X["tx-ivig2"].minPhase = 3;
/* scans, studies and visits that happened days later: whoever asks for them on the first afternoon hears why not today, and nothing comes back ahead of its day */
const LATER = [
  ["Not today: he cannot lie flat for one minute, and this scan takes longer. Radiology keeps a slot for the first day on which he can. Order it again then.", ["mri-c-wwo", "mri-c-wo", "mri-t-wwo", "mri-t-wo", "mri-l-wwo", "mri-spine-wwo", "mri-spine-wo", "mri-spine-dwi", "mra-spine", "mri-myelo", "mri-brain-wwo", "mri-brain-wo", "mri-dwi", "mri-cn", "mri-plexus-br", "mri-plexus-ls", "mrn-arm", "mrn-leg", "mri-muscle", "mri-pelvis", "mri-abd", "mrv-pelvis"]],
  ["The nerve laboratory opens on Monday at eight. The neuromuscular team, by phone: on the second day of a weakness you would get half an answer. If you want it all the same, order the study tonight.", ["ncs-emg", "ncs", "rns", "sfemg", "blink", "phrenic", "ssep", "mep", "us-nerve", "long-ex"]],
  ["Normal troponin, clear lungs, no murmur. It can wait for the day on which it has a question to answer.", ["tte"]],
  ["A monitor comes first, with somebody who looks at it.", ["holter", "abpm", "ltm", "eeg", "oxim-night"]],
  ["The slot is booked: Tuesday, 14:30. Where he will be until then is a question that nobody has answered yet.", ["emg-outpt"]],
  ["The belly is soft and he has bowel sounds. There is nothing to see on a film today.", ["kub", "us-abd"]],
  ["The sodium was 138 this morning. Order this when there is a low value to explain.", ["osm-serum", "na-serial", "urine-lytes"]],
  ["The D-dimer was normal and the legs are not swollen. There is no clot to look for.", ["vq", "us-dvt-arm"]],
  ["He emptied his bladder at 12:30. First a scan every four hours, then a decision about a catheter.", ["nur-foley", "nur-cath", "urodynamics"]],
  ["It has been on his finger since the triage and reads 98%. It watches the lung. Who watches the muscles?", ["nur-spo2"]],
  ["Not now: high when he lies, low when he sits. A drip on this floor would drop him.", ["tx-clevidipine", "tx-nicardipine"]],
  ["Not needed now. The cough on the third sip of water has given the answer.", ["laryngoscopy"]],
  ["He is awake and clear, and he says back what you tell him. Write it down before the first large decision.", ["capacity", "cam"]],
  ["He has no new headache.", ["c-headache"]], ["The belly is soft. Nothing for us.", ["c-surg"]],
  ["He cannot come to our laboratory, and he need not. Do it at the bedside: the pressure lying and sitting, and the pulse during five slow breaths.", ["c-autonomic", "autonomic", "tst"]],
  ["Fluoroscopy is closed until Monday, and he cannot stand. The ultrasound of the diaphragm tells you the same tonight.", ["sniff"]],
  ["Neurointerventional surgery: show me a cord that is ill on MRI, then we talk about a catheter.", ["angio-spine"]],
  ["We come tomorrow. For tonight one question: who is with the child? A neighbor, says his wife.", ["c-sw"]],
  ["We are here day and night. Ask him whether he wants somebody.", ["c-chaplain"]],
  ["English is his first language. We keep the number of his parents, who prefer Japanese.", ["c-interp"]],
  ["Skin intact. Heels off the mattress from the first hour, wherever he goes.", ["c-wound"]],
  ["Nobody has been harmed so far. Write down what was found, and at what time.", ["c-legal"]],
  ["No. He is 41 and has been weak for two days.", ["c-hospice"]],
  ["If the lids do not meet: ointment every four hours from tonight, and tape when he sleeps. We look at him when he has a bed.", ["oph"]]
];
LATER.forEach(([t, l]) => l.forEach(id => { if (X[id]) early(id, t); }));
X["fvc-nif"].syn = "repeat vital capacity fvc measure again";

/* ---------- the two treatments: one or the other */
X["plex"].result.byPhase = { 2: { when: "Day 0 · 16:30", text: "Not started yet. The apheresis service: “We would treat him gladly. Five exchanges, about 50 mL of plasma per kilogram each, over ten days. We need a large line, and the first one can start tomorrow at 10:00. His pressure is the difficulty. It is exchange or immunoglobulin, not both. Choose, and tell us tonight.”" } };
early("plex", "The apheresis service: “For which diagnosis? Examine him, measure his breath, and call us again this afternoon.”");
Object.assign(X["plex"], caution("Apheresis asks: is immunoglobulin ordered as well? An exchange would wash it out. The two work equally well, and it is one or the other. Which one can start tonight?"));

/* ---------- the plan of the page, as an order */
extra("dc-home", "nurs", "nursing", "Discharge home, with an outpatient nerve study (the plan of the page)", "Now", FREE, "discharge home send home go home outpatient emg follow up release", { interp: { read: "What the emergency department asked you to agree to.", means: "Before anybody who feels weak goes home: watch him stand up from a chair, walk, swallow and count on one breath." } });
none("dc-home", "harm", "Not done. The charge nurse comes back with the wheelchair: he cannot get from the stretcher into it, and he lives on the third floor. She will not sign it. Where he sleeps tonight is the decision of this case, on the tab Disposition.",
  "The question of the page was: is it safe to send him home? The answer costs three tries from a chair.", stop("The nurse asks before she prints the papers: have you seen him stand up? Who carries him to the third floor, and what happens if he chokes tonight?"));
X["dc-home"].result.byPhase = { 3: { given: false, when: "Same day", text: "Not done. He is in intensive care." }, 4: { given: false, when: "Same day", text: "Not yet. From here the way leads to a rehabilitation hospital, and home after that." } };

/* ---------- the colleague who paged */
extra("c-edmd", "cons", "consult", "Emergency medicine: call back the physician who paged you", "Now", FREE, "emergency medicine ed attending emergency department doctor requesting team call back discuss", { interp: { read: "The person who knows what has been excluded, and what nobody has looked at yet." } });
cons("c-edmd", "reasonable", "emergency physician", "I went after the cauda equina and after a clot, and both are off the table. I could not get his reflexes and wrote that he was tense. I did not make him stand, because it hurt him.\nTwenty-two boarders, forty-one in the waiting room. If you find something, tell me what to measure, and I will have it measured.",
  "They told you exactly where the gap is: nobody has seen him stand, and nobody has measured his breath.", { when: "Day 0 · 13:15" });
again("c-edmd", 2, "Emergency medicine, after the spinal fluid", "cons", "consult", { when: "Day 0 · 16:40", by: "emergency physician", text: "I have read the result: two cells, protein 38. Normal. So it is not that, and he can go?\nIf you tell me that a normal tap means nothing on the second day, I believe you, but say it to the bed office as well. They call me every ten minutes." }, "Say both sentences: the fluid is normal, and at this hour it is normal in about half of the people who have what he has.", { free: true });
reply("c-edmd", [3, 4], "How is he? I read the chart every evening. We have changed one thing down here: nobody goes home with weak legs before somebody has watched him stand up.");

/* ---------- drugs that somebody reaches for. Each of them had only the general sentence of the catalog */
const NO = { harm: [
  ["tx-amlodipine", "Not given. It lowers the pressure for days, and his pressure swings within minutes in both directions.", "The wrong time scale. If the pressure needs a drug at all, use one that is gone when the pump stops."],
  ["tx-metoclo", "Not given. It can slow the heart and raise or drop the pressure, and his heart and vessels have lost their steering. For a slow gut: less opioid, a suppository, time.", "Every drug that touches the autonomic nerves gets a second look in this patient."],
  ["tx-diltiazem", "Not given. The pulse is fast because the nerves that slow it are failing. There is nothing to treat, and a sinus node that can stop by itself needs no brake.", "Treat the patient and not the number on the screen."],
  ["tx-verapamil", "Not given. It slows the sinus node and opens the vessels, and he can answer neither.", "The same mistake as a beta-blocker, with a second one on top."],
  ["tx-propran", "Not given. The pulse of 118 is not fear. A beta-blocker would still be working when the next swing goes down.", "Slowing this pulse removes the only thing that holds his pressure when he sits."],
  ["tx-lisinopril", "Not given. High when he lies, low when he sits: a tablet for a day cannot follow that.", "He does not have hypertension. He has nerves that no longer steer the vessels."],
  ["tx-scopol", "Not given. It dries the mouth, and it also stops the gut, blocks the bladder and clouds the mind.", "For saliva: suction, the head up, and a short-acting drug before suction if it is needed."],
  ["tx-oxybut", "Not given. His bladder does not squeeze too much, it does not squeeze at all.", "Ask what the bladder does before you choose a drug for it."],
  ["tx-tamsul", "Not given. The outlet of his bladder is not the problem, and the drug lowers a pressure that already falls when he sits up.", "A catheter drains; an alpha-blocker makes him faint."],
  ["tx-furos", "Not given. He is not overloaded, and his vessels cannot make up for lost water.", "With failing autonomic nerves, volume is the pressure."],
  ["tx-saltabs", "Not given. Which sodium are you treating? Compare the laboratory with the blood gas machine, and measure the osmolality.", "The low number of Day 4 was made by the protein of the immunoglobulin."],
  ["tx-hts3", "Not given. Concentrated salt belongs to a seizure or a swollen brain from a truly low sodium. He is awake and clear.", "First ask whether the number is real."],
  ["tx-clz", "Not given. A benzodiazepine takes away part of the breath and of the cough that he has left.", "His fear has a reason. Treat the reason."],
  ["tx-diaz-iv", "Not given. He is not having a seizure, and a sedative by vein could end his own breathing within minutes.", "Measure the breath before any sedative."],
  ["tx-tizan", "Not given. His muscles are limp, not stiff, and the drug lowers the pressure and makes him sleepy.", "A muscle relaxant for a man who has no tone left."],
  ["tx-neostig", "Not given. It works where the junction is ill. In him it would only slow the heart and flood the throat.", "The trial of a drug is no substitute for the examination."],
  ["tx-edroph", "Not given, and not on the market in this country any more. The question it answers is myasthenia, and his reflexes and his numb toes have answered it.", "Reflexes stay in myasthenia, and the toes do not tingle."],
  ["tx-cpap", "Not given. A mask needs lips that close and a throat that clears saliva.", "It would also hide the numbers that should call you."],
  ["tx-enox", "Not given at this dose. He has no clot. The small dose once a day is the right one.", "Prevention and treatment are two different drugs in the same syringe."],
  ["tx-heparin", "Not given. There is no clot, and he has had or will have a needle in his back.", "Prevention is enough: enoxaparin 40 mg, stockings, pumps."]
], low: [
  ["tx-cipro-ppx", "Not given. If you mean the diarrhea of two weeks ago: it is over, and an antibiotic now would not change the nerves. Drugs of this group also carry a warning about nerve damage of their own.", "The infection started this. It is not what is going on now."],
  ["tx-levoflox", "Not given. There is no pneumonia to treat with it, and drugs of this group carry a warning about nerve damage.", "Ask for the film and the culture before the antibiotic."],
  ["tx-piptazo", "Not given. Without a fever and a new shadow there is nothing to treat, and when there was, cefepime and then cefazolin covered it.", "One antibiotic, chosen by the culture, for seven days."],
  ["tx-metro", "Not given. The stool shows no germ that needs it, and in high doses the drug can harm nerves itself.", "Diarrhea that has ended needs no treatment."],
  ["tx-midodrine", "Not given. It raises the pressure for hours, and he is already high when he lies down.", "Sit him up in steps, and give volume when he falls."],
  ["tx-fludro", "Not given. It needs days to work and raises a pressure that is already high lying down.", "Made for a chronic failure of these nerves. His recovers."],
  ["tx-ondans", "Not given. He is not sick to his stomach.", "It slows a gut that is slow already."],
  ["tx-hydrocort", "Not given. His cortisol is not in question, and steroids do not help this illness.", "Stress alone is no reason for a stress dose."],
  ["tx-apixaban", "Not given. No clot, no atrial fibrillation.", "Prevention is done with enoxaparin until he walks."],
  ["tx-escital", "Not started. He is sad in the evening and curious in the morning. The psychologist sees him every second day, and we look again in two weeks.", "A question to ask again at every visit, also in the clinic."],
  ["tx-sertral", "Not started. He is frightened, bored and awake, and he has reasons for all three. A clock, a warning before every touch and a visit from his daughter come first.", "Depression after this illness is real. Look for it when he is home."],
  ["tx-mirtaz", "Not started. He sleeps badly because of the alarms, the pain and the fear. All three can be treated without a sedative.", "First the noise, then the pain, then a drug."],
  ["tx-suvorex", "Not given. Lights off, alarms down, melatonin, and the pain treated at two in the morning and not at four.", "Sleep is a treatment on this unit, and most of it is not a drug."],
  ["tx-amant", "Not started. It was tested against exactly this tiredness, in 74 people, and it was no better than placebo[@Garssen2006].", "Graded exercise is the better offer. Say that the tiredness is common, and that it is not laziness."],
  ["tx-modaf", "Not started. The drug that was tested against this tiredness, amantadine, did no better than placebo in 74 people[@Garssen2006]. Graded exercise is the better offer.", "Say that it is common, and that it is not laziness."],
  ["tx-tpn", "Not given. His gut works well enough to be fed through a tube.", "Feeding by vein adds a large line and its infections."]
], reasonable: [
  ["tx-epi", "In the room for the first hour of each dose of immunoglobulin, not used.", "It replaces the wait for the IgA level."]
] };
const ASK = {
  "Pharmacy asks: which pressure are you treating, the one lying down or the one sitting up? This drug works for hours.": ["tx-amlodipine", "tx-lisinopril", "tx-furos", "tx-tamsul"],
  "Pharmacy asks: the pulse is fast for a reason. Which one? This drug slows the heart, and it works for hours.": ["tx-diltiazem", "tx-verapamil", "tx-propran"],
  "Pharmacy asks: this drug acts on the nerves of heart, gut and bladder. Are his working?": ["tx-metoclo", "tx-scopol", "tx-oxybut", "tx-neostig", "tx-edroph"],
  "Pharmacy asks: has anybody measured his breath? This drug takes away part of it.": ["tx-clz", "tx-diaz-iv", "tx-tizan"],
  "Pharmacy asks: which sodium are you treating, and is it real?": ["tx-saltabs", "tx-hts3"],
  "Pharmacy asks: where is the clot? For prevention the small dose is enough, and a needle in the back needs hours without this drug.": ["tx-enox", "tx-heparin"],
  "Respiratory therapy asks: do his lips seal, and can he clear his saliva?": ["tx-cpap"]
};
Object.keys(NO).forEach(v => NO[v].forEach(([id, t, h]) => none(id, v, t, h))); Object.keys(ASK).forEach(t => ASK[t].forEach(id => Object.assign(X[id], caution(t))));
X["ncs"].quiet = true;                                                          /* the panel proposes the study with the needle, which is what "nerve conduction" opens */

/* =====================================================================================================================
   16. Order sets, preference list, what the team did, and the cost
   ===================================================================================================================== */

/* names that would give the diagnosis away in the order list */
const RENAME = {
  "stool-pcr": { name: "Stool pathogen PCR panel (over 20 bacteria, viruses and parasites)", syn: "campylobacter gastroenteritis stool culture gi panel diarrhea" },
  "campy-ab": { name: "Antibodies against gut bacteria after diarrhea, serum", syn: "campylobacter jejuni serology trigger antecedent infection" },
  "gm1": { name: "Antibodies against a nerve-surface sugar, IgG and IgM", syn: "gm1 ganglioside antibody motor nerve multifocal" },
  "ganglioside": { name: "Nerve-surface sugar antibody panel (six antigens)", syn: "ganglioside panel gm1 gd1a gq1b asialo antibodies" }
};
Object.keys(RENAME).forEach(id => Object.assign(X[id], RENAME[id]));

/* the catalog explains some tests with the name of the diagnosis. Until the last phase a neutral text is shown instead */
const PRE = {
  "fvc-nif": { means: "A vital capacity near 20 mL/kg, an inspiratory pressure weaker than 30 or an expiratory pressure below 40 cm H\u2082O calls for intensive care in weakness of the breathing muscles. The trend matters more than one value, and a weak face gives falsely low numbers because the lips leak." },
  "heavy-metals": { means: "Arsenic causes vomiting and diarrhea and then a painful neuropathy that can copy an acute paralysis. Mercury causes tremor, ataxia and a change of personality. Fish raises harmless organic arsenic, the most common false alarm." },
  "csf-prot": { means: "Mostly albumin that has passed from the blood. A high protein with normal cells is the mark of an inflamed nerve root, and it is often normal in the first week. It also rises with infection, tumor, stroke, diabetes and any block in the spinal canal." },
  "iggi": { means: "A raised index means that antibodies are made inside the nervous system. A raised albumin quotient means a leaky barrier or slow flow of fluid, as in inflamed nerve roots." },
  "ncs-emg": { means: "Slow nerves with blocks mean damaged insulation, small responses mean lost axons, and the needle shows whether a muscle has lost its nerve. Changes need time: in an acute immune neuropathy the first week can look normal, and needle signs of a damaged root take two to three weeks." },
  "mri-l-wwo": { means: "Enhancing roots fit an acute inflammation of the roots (front more than back), a chronic inflammatory neuropathy, sarcoidosis, lymphoma or cancer spread. The cord ends at L1: if the signs come from the cord, image higher." },
  "mri-cn": { means: "Thick or enhancing cranial nerves suggest Lyme disease, sarcoidosis, lymphoma, cancer spread or an inflamed root disease. Normal nerves do not mean that they work." },
  "kub": { means: "A slow, distended bowel is common in severe nerve disease, after a cord injury, in Parkinson disease and with opioids. It is treated with time, fewer opioids and a suppository, not with an operation." },
  "trach": { means: "Usually discussed after 7 to 14 days on a ventilator. It makes waking, moving and speaking easier. Where the nerves are expected to recover it is a step on the way out, not a destination." },
  "temp-pacer": { means: "For a dangerous slow heartbeat that does not answer to atropine, while the cause is expected to pass." },
  "bipap": { means: "In motor neuron disease and muscle disease, night use lengthens life and improves sleep. In myasthenic crisis it can avoid a tube when it is started early. Where weakness is still growing and the throat is weak, it is unsafe." },
  "plex": { means: "Plasma with its antibodies is removed and replaced by albumin, about five times over ten days. It works within days in acute immune neuropathy, myasthenic crisis, severe attacks of neuromyelitis optica and thrombotic thrombocytopenic purpura. Draw the antibody tests first, and do not give immunoglobulin just before it." },
  "tx-ivig": { means: "Pooled antibodies from thousands of donors, which crowd out the harmful ones. For an acute immune neuropathy within two weeks of the first weakness, for myasthenic crisis and for chronic inflammatory neuropathy. As good as plasma exchange and easier to give." },
  "tx-loraz-1": { means: "A small dose of a benzodiazepine. Dangerous when \u201canxiety\u201d is air hunger: measure the vital capacity first in anyone whose breathing muscles may be weak." },
  "tx-azithro": { means: "An antibiotic for the chest and the gut. It lengthens the QT interval, and it can bring on a crisis in myasthenia." },
  "tx-pembro": { means: "A cancer drug that takes the brakes off the immune system. It can cause an immune attack on nerves, muscle, the heart or the brain. New neurological symptoms in anyone taking one of these drugs are the drug until proven otherwise." },
  "tx-vax-flu": { means: "Every autumn for people with stroke, epilepsy, multiple sclerosis, myasthenia or immune drugs. Influenza itself causes more neurological harm than the vaccine." },
  "nur-tele": { means: "For at least 24 hours after a stroke, in any illness with autonomic involvement, during intravenous phenytoin or lacosamide, and after a blackout. Without a question to answer, alarms tire the staff and keep the patient awake." },
  "nur-fvc-q4h": { means: "Strength of breathing, repeated often enough to see a slope. The slope decides about intensive care before the patient looks short of breath." },
  "nur-comm": { means: "For people on a ventilator, with aphasia, or paralyzed and awake. Agree on yes and no before the tube goes in." },
  "gq1b": { read: "An antibody against a sugar that sits mostly on the nerves that move the eyes." },
  "mri-spine-wwo": { means: "The whole cord and all the roots in one session. The right order when the level is uncertain, for cancer, for an abscess outside the dura and for a search for disease in the meninges. It takes about an hour, so the patient must be able to lie flat." },
  "zika": { means: "Consider it after travel, in pregnancy, and when an acute weakness follows a rash with red eyes. The two viruses cross-react in antibody tests." },
  "ebv": { means: "VCA IgM without EBNA means recent infection, which can come with cerebellitis, encephalitis or an immune attack on the nerve roots. Past infection is found in more than 9 of 10 adults and in nearly everyone with multiple sclerosis, so it proves nothing." },
  "cmv-ab": { means: "IgM in the weeks after a fever supports CMV as the trigger of an acute immune neuropathy with sensory loss and facial weakness. It does not change treatment." },
  "hev": { means: "Look for it in neuralgic amyotrophy on both sides or with weakness of the diaphragm, and in an acute immune neuropathy with raised liver enzymes." },
  "covid": { means: "Infection raises the risk of ischemic stroke, venous thrombosis, delirium and an immune attack on the nerves. It can stay positive for weeks after recovery, so date the symptoms." },
  "flu-pcr": { means: "Influenza can trigger acute necrotizing encephalopathy, an immune attack on the nerve roots and myositis, and it pushes myasthenia into crisis. Oseltamivir helps most when started early." },
  "mycoplasma": { means: "A trigger of encephalitis, transverse myelitis, Bickerstaff encephalitis and acute immune neuropathy in young adults. IgM can stay positive for months." },
  "csf-me": { means: "Genetic material of 14 germs in one run. Useful when the fluid shows cells or the patient is confused or feverish. In clear fluid with two cells it mostly finds nothing, at a high price." }
};
Object.keys(PRE).forEach(id => { X[id] = X[id] || { value: "low", interp: {} }; X[id].interp = X[id].interp || {}; X[id].interp.pre = Object.assign({}, PRE[id], X[id].interp.pre); });

/* ---------- order sets, named as a hospital names them */
const SETS = [
  { id: "s-ed", name: "Adult weakness, first hour (emergency department)",
    items: ["fvc-nif", "breath-count", "swallow-screen", "orthostatics", "bladder-scan", "poc-glucose", "bmp", "mg", "phos", "ck", "tsh", "ecg"] },
  { id: "s-icu", name: "Neuromuscular respiratory watch, admission bundle", minPhase: 2,
    items: ["nur-fvc-q4h", "nur-tele", "nur-neuro-q4h", "nur-npo", "nur-aspiration", "nur-hob30", "nur-eye", "nur-comm", "nur-scd", "tx-enox-ppx", "nur-io", "nur-bp-goal", "nur-alertcard", "c-resp"] },
  { id: "s-ivig", name: "Immune globulin, first course (adult, 0.4 g/kg x 5 days)", minPhase: 2,
    items: ["tx-ivig", "tx-apap", "coag", "igs", "hiv", "hbv", "hcv", "crp", "nur-io"] },
  { id: "s-rsi", name: "Rapid sequence intubation, adult (standard)", minPhase: 2,
    items: ["intubation", "tx-etomid", "tx-succinyl", "tx-fentanyl", "vent", "cxr-port", "tx-phenyleph"] },
  { id: "s-back", name: "Low back pain with sciatica, non-operative pathway", minPhase: 1,
    items: ["xr-l", "mri-l-wo", "tx-naprox", "tx-oxycod", "tx-loraz-1", "esi", "emg-outpt", "nur-discharge"] },
  { id: "s-wide", name: "Acute neuropathy, extended serological work-up", minPhase: 2,
    items: ["ana", "ena", "anca", "myositis-panel", "pnp-serum", "ganglioside", "nodal", "aqp4", "mog", "achr", "musk", "vgcc", "heavy-metals", "u-metals", "porphyrins", "syph", "lyme", "wnv", "zika", "ebv", "cmv-ab", "hev", "mycoplasma", "resp-panel", "csf-me", "csf-cyto", "csf-flow", "spep", "flc", "nfl"] }
];

/* ---------- preference list: what this unit keeps at the top, mixed with what people reach for */
const PREFS = ["fvc-nif", "mri-spine-wwo", "tx-loraz-1", "breath-count", "c-nicu", "lp", "ivmp", "emg-outpt", "orthostatics", "tx-ivig", "cta-chest", "swallow-screen", "ncs-emg", "nur-fvc-q4h", "b12", "tx-succinyl", "stool-pcr", "abg", "bladder-scan", "nur-tele", "plex", "ncs-day0", "c-resp", "bipap", "tx-gbp", "us-diaphragm"];

/* ---------- what was already back when neurology was paged */
const RESULTED = ["poc-glucose", "cbc", "bmp", "ck", "tsh", "trop", "ddimer", "ecg", "cxr-port", "mri-l-wo", "bladder-scan"];

/* ---------- everything the team really did (fact sheet sections 7 to 9) */
const TEAM = ["poc-glucose", "cbc", "bmp", "ck", "tsh", "trop", "ddimer", "ecg", "cxr-port", "mri-l-wo", "bladder-scan", "coag", "lft", "mg", "phos", "crp", "esr", "igs", "b12", "mma", "homocys", "heavy-metals", "u-metals", "porphyrins", "hiv", "hbv", "hcv", "lyme", "abg", "osm-serum",
  "fvc-nif", "bp-arms", "capacity", "lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "csf-cyto", "lp-repeat", "stool-pcr", "gm1", "nodal",
  "ncs-emg", "mri-spine-wwo", "tte", "kub", "cxr", "mrsa-nares", "resp-cx", "bcx", "ucx", "laryngoscopy", "fees", "mbs",
  "intubation", "vent", "trach", "art-line", "ng-tube",
  "tx-ivig", "tx-etomid", "tx-rocuronium", "tx-phenyleph", "tx-propofol", "tx-enox-ppx", "tx-gbp", "tx-famotidine", "tx-bowel", "tx-tubefeed", "tx-melatonin", "tx-clevidipine", "tx-glyco", "tx-lr", "tx-mivf", "tx-apap", "tx-lido", "tx-atropine", "tx-fentanyl", "tx-cefepime", "tx-cefazolin",
  "nur-fvc-q4h", "nur-tele", "nur-neuro-q4h", "nur-npo", "nur-aspiration", "nur-hob30", "nur-eye", "nur-comm", "nur-scd", "nur-stockings", "nur-io", "nur-foley", "nur-turn", "nur-splint", "nur-mobility", "nur-delirium", "nur-bp-goal", "nur-temp", "nur-code", "nur-alertcard", "nur-discharge", "nur-iv", "nur-iso-contact",
  "c-nicu", "c-anes", "c-cards", "c-resp", "c-pharm", "c-slp", "c-pt", "c-ot", "c-nutrition", "c-sw", "c-psychol", "c-pain", "c-nephro", "c-uro", "c-ent", "c-childlife", "c-infctrl", "c-pubhealth", "c-pmr", "c-cm", "c-voc", "oph", "c-neuromusc"];

const CORE = ["fvc-nif", "bladder-scan", "poc-glucose", "bmp", "mg", "phos", "ck", "tsh", "ecg", "coag", "hiv",
  "lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "c-nicu", "c-resp", "tx-ivig", "tx-apap",
  "nur-fvc-q4h", "nur-tele", "nur-neuro-q4h", "nur-npo", "nur-aspiration", "nur-hob30", "nur-eye", "nur-comm", "nur-scd", "nur-io", "nur-bp-goal", "nur-code", "nur-alertcard", "tx-enox-ppx",
  "intubation", "vent", "art-line", "tx-etomid", "tx-rocuronium", "tx-phenyleph", "tx-gbp", "tx-bowel", "tx-tubefeed", "ng-tube", "c-anes"];
const REASONABLE = ["cbc", "abg", "lft", "crp", "b12", "mma", "hbv", "hcv", "lyme", "igs", "us-diaphragm", "ncs-emg", "mri-spine-wwo", "stool-pcr", "tte", "trach", "kub", "resp-cx", "bcx", "mrsa-nares", "tx-cefepime", "tx-cefazolin", "tx-famotidine", "tx-melatonin", "tx-clevidipine", "tx-glyco", "tx-atropine", "tx-lr", "tx-mivf", "nur-foley", "nur-turn", "nur-splint", "nur-mobility", "nur-delirium", "nur-stockings", "nur-temp", "nur-discharge", "c-cards", "c-slp", "c-ot", "c-psychol", "c-pain", "c-nutrition", "c-sw", "c-pmr", "c-cm", "oph", "c-childlife", "lp-repeat", "fees"];
const DEFERRED = ["gm1", "nodal", "ganglioside", "nfl", "csf-nfl", "porphyrins", "heavy-metals", "u-metals", "campy-ab", "esr", "homocys", "mri-plexus-ls", "us-nerve", "holter", "blink", "phrenic", "ssep", "c-voc", "c-ethics", "c-genetics"];

CASEPACK({ id: "gbs",
  refs: {
  Lawn1998: {"pmid": "9722438", "doi": "10.1056/NEJM199808273390914", "au": ["Lawn N", "Wijdicks EF", "Burritt MF"], "n": 3, "title": "Intravenous immune globulin and pseudohyponatremia", "j": "N Engl J Med", "y": 1998, "v": "339", "i": "9", "p": "632"},
  Garssen2006: {"pmid": "16361594", "doi": "10.1136/jnnp.2004.046227", "au": ["Garssen MP", "Schmitz PI", "Merkies IS"], "n": 6, "title": "Amantadine for treatment of fatigue in Guillain-Barre syndrome: a randomised, double blind, placebo controlled, crossover trial", "j": "J Neurol Neurosurg Psychiatry", "y": 2006, "v": "77", "i": "1", "p": "61-5"},
  Saifudheen2011: {"pmid": "21339497", "doi": "10.1212/WNL.0b013e31820d8b40", "au": ["Saifudheen K", "Jose J", "Gafoor VA"], "n": 4, "title": "Guillain-Barre syndrome and SIADH", "j": "Neurology", "y": 2011, "v": "76", "i": "8", "p": "701-4"},
  Katzouraki2020: {"pmid": "32475252", "doi": "10.1302/0301-620X.102B6.BJJ-2020-0195.R1", "au": ["Katzouraki G", "Zubairi AJ", "Hershkovich O"], "n": 4, "title": "A prospective study of the role of bladder scanning and post-void residual volume measurement in improving diagnostic accuracy of cauda equina syndrome", "j": "Bone Joint J", "y": 2020, "v": "102-B", "i": "6", "p": "677-682"},
  Kung2006: {"pmid": "16608889", "doi": "10.1210/jc.2006-0356", "au": ["Kung AW"], "n": 1, "title": "Clinical review: Thyrotoxic periodic paralysis: a diagnostic challenge", "j": "J Clin Endocrinol Metab", "y": 2006, "v": "91", "i": "7", "p": "2490-5"},
  Brinjikji2015: {"pmid": "25430861", "doi": "10.3174/ajnr.A4173", "au": ["Brinjikji W", "Luetmer PH", "Comstock B"], "n": 13, "title": "Systematic literature review of imaging features of spinal degeneration in asymptomatic populations", "j": "AJNR Am J Neuroradiol", "y": 2015, "v": "36", "i": "4", "p": "811-6"},
  Crawford2014: {"pmid": "24393282", "doi": "10.1016/j.jvs.2013.10.080", "au": ["Crawford JD", "Perrone KH", "Wong VW"], "n": 8, "title": "A modern series of acute aortic occlusion", "j": "J Vasc Surg", "y": 2014, "v": "59", "i": "4", "p": "1044-50"},
  Burns2001: {"pmid": "11410925", "doi": "10.1002/mus.1095", "au": ["Burns TM", "Lawn ND", "Low PA"], "n": 5, "title": "Adynamic ileus in severe Guillain-Barré syndrome", "j": "Muscle Nerve", "y": 2001, "v": "24", "i": "7", "p": "963-5"},
  Grimm2014: {"pmid": "25418824", "doi": "10.1111/jns.12091", "au": ["Grimm A", "Décard BF", "Axer H"], "n": 3, "title": "Ultrasonography of the peripheral nervous system in the early stage of Guillain-Barré syndrome", "j": "J Peripher Nerv Syst", "y": 2014, "v": "19", "i": "3", "p": "234-41"},
  Vucic2004: {"pmid": "15351375", "doi": "10.1016/j.clinph.2004.05.009", "au": ["Vucic S", "Cairns KD", "Black KR"], "n": 5, "title": "Neurophysiologic findings in early acute inflammatory demyelinating polyradiculoneuropathy", "j": "Clin Neurophysiol", "y": 2004, "v": "115", "i": "10", "p": "2329-35"},
  Zifko1996: {"pmid": "8708652", "doi": "10.1136/jnnp.60.2.191", "au": ["Zifko U", "Chen R", "Remtulla H"], "n": 6, "title": "Respiratory electrophysiological studies in Guillain-Barré syndrome", "j": "J Neurol Neurosurg Psychiatry", "y": 1996, "v": "60", "i": "2", "p": "191-4"},
  Durand2006: {"pmid": "17110282", "doi": "10.1016/S1474-4422(06)70603-2", "au": ["Durand MC", "Porcher R", "Orlikowski D"], "n": 11, "title": "Clinical and electrophysiological predictors of respiratory failure in Guillain-Barré syndrome: a prospective study", "j": "Lancet Neurol", "y": 2006, "v": "5", "i": "12", "p": "1021-8"},
  Melone2020: {"pmid": "32997260", "doi": "10.1186/s13613-020-00742-z", "au": ["Melone MA", "Heming N", "Meng P"], "n": 11, "title": "Early mechanical ventilation in patients with Guillain-Barré syndrome at high risk of respiratory failure: a randomized trial", "j": "Ann Intensive Care", "y": 2020, "v": "10", "i": "1", "p": "128"},
  Orlikowski2006: {"pmid": "17019557", "doi": "10.1007/s00134-006-0332-1", "au": ["Orlikowski D", "Sharshar T", "Porcher R"], "n": 6, "title": "Prognosis and risk factors of early onset pneumonia in ventilated patients with Guillain-Barré syndrome", "j": "Intensive Care Med", "y": 2006, "v": "32", "i": "12", "p": "1962-9"},
  Lu2018: {"pmid": "30290904", "doi": "10.1016/S2352-3026(18)30152-2", "au": ["Lu H", "Lok AS", "Warneke CL"], "n": 10, "title": "Passive transfer of anti-HBc after intravenous immunoglobulin administration in patients with cancer: a retrospective chart review", "j": "Lancet Haematol", "y": 2018, "v": "5", "i": "10", "p": "e474-e478"},
  vandenBerg2014: {"pmid": "24415572", "doi": "10.1212/WNL.0000000000000111", "au": ["van den Berg B", "van der Eijk AA", "Pas SD"], "n": 8, "title": "Guillain-Barré syndrome associated with preceding hepatitis E virus infection", "j": "Neurology", "y": 2014, "v": "82", "i": "6", "p": "491-7"},
  Ripellino2024: {"pmid": "37548584", "doi": "10.1111/ene.16030", "au": ["Ripellino P", "Lascano AM", "Scheidegger O"], "n": 24, "title": "Neuropathies related to hepatitis E virus infection: A prospective, matched case-control study", "j": "Eur J Neurol", "y": 2024, "v": "31", "i": "1", "p": "e16030"},
  Bishara2023: {"pmid": "37852786", "doi": "10.1212/WNL.0000000000207900", "au": ["Bishara H", "Arbel A", "Barnett-Griness O"], "n": 9, "title": "Association Between Guillain-Barré Syndrome and COVID-19 Infection and Vaccination: A Population-Based Nested Case-Control Study", "j": "Neurology", "y": 2023, "v": "101", "i": "20", "p": "e2035-e2042"},
  Terayama2024: {"pmid": "38573364", "doi": "10.1007/s00415-024-12295-3", "au": ["Terayama A", "Kuwahara M", "Yoshikawa K"], "n": 19, "title": "Takotsubo cardiomyopathy in Guillain-Barré syndrome", "j": "J Neurol", "y": 2024, "v": "271", "i": "7", "p": "4067-4074"},
  Lleixa2021: {"pmid": "34719386", "doi": "10.1186/s12974-021-02301-0", "au": ["Lleixà C", "Martín-Aguilar L", "Pascual-Goñi E"], "n": 30, "title": "Autoantibody screening in Guillain-Barré syndrome", "j": "J Neuroinflammation", "y": 2021, "v": "18", "i": "1", "p": "251"},
  Fehmi2021: {"pmid": "34400540", "doi": "10.1136/jnnp-2021-326343", "au": ["Fehmi J", "Davies AJ", "Walters J"], "n": 12, "title": "IgG1 pan-neurofascin antibodies identify a severe yet treatable neuropathy with a high mortality", "j": "J Neurol Neurosurg Psychiatry", "y": 2021, "v": "92", "i": "10", "p": "1089-1095"},
  Min2024: {"pmid": "39360628", "doi": "10.1002/mus.28271", "au": ["Min YG", "Hong YH", "Rajabally YA"], "n": 4, "title": "Timing of intravenous immunoglobulin treatment and outcome in Guillain-Barré syndrome: Is time nerve?", "j": "Muscle Nerve", "y": 2024, "v": "70", "i": "6", "p": "1215-1222"},
  OczkoWalker2010: {"pmid": "21386771", "doi": "10.1097/CND.0b013e3181f3dbbf", "au": ["Oczko-Walker M", "Manousakis G", "Wang S"], "n": 5, "title": "Plasma exchange after initial intravenous immunoglobulin treatment in Guillain-Barré syndrome: critical reassessment of effectiveness and cost-efficiency", "j": "J Clin Neuromuscul Dis", "y": 2010, "v": "12", "i": "2", "p": "55-61"},
  Baxter2012: {"pmid": "22267712", "doi": "10.1093/cid/cir960", "au": ["Baxter R", "Lewis N", "Bakshi N"], "n": 6, "title": "Recurrent Guillain-Barre syndrome following vaccination", "j": "Clin Infect Dis", "y": 2012, "v": "54", "i": "6", "p": "800-4"},
  Khan2011: {"pmid": "21667009", "doi": "10.2340/16501977-0826", "au": ["Khan F", "Pallant JF", "Amatya B"], "n": 6, "title": "Outcomes of high- and low-intensity rehabilitation programme for persons in chronic phase after Guillain-Barré syndrome: a randomized controlled trial", "j": "J Rehabil Med", "y": 2011, "v": "43", "i": "7", "p": "638-46"},
  Fromageot2001: {"pmid": "11239298", "doi": "10.1053/apmr.2001.18053", "au": ["Fromageot C", "Lofaso F", "Annane D"], "n": 8, "title": "Supine fall in lung volumes in the assessment of diaphragmatic weakness in neuromuscular disorders", "j": "Arch Phys Med Rehabil", "y": 2001, "v": "82", "i": "1", "p": "123-8"},
  Wijdicks2006: {"pmid": "16583732", "doi": "10.1017/s0317167100004790", "au": ["Wijdicks EF", "Roy TK"], "n": 2, "title": "BiPAP in early guillain-barré syndrome may fail", "j": "Can J Neurol Sci", "y": 2006, "v": "33", "i": "1", "p": "105-6"},
  Norcliffe2018: {"pmid": "29405350", "doi": "10.1002/ana.25170", "au": ["Norcliffe-Kaufmann L", "Kaufmann H", "Palma JA"], "n": 13, "title": "Orthostatic heart rate changes in patients with autonomic failure caused by neurodegenerative synucleinopathies", "j": "Ann Neurol", "y": 2018, "v": "83", "i": "3", "p": "522-531"}
  },
  orders: { resulted: RESULTED, prefs: PREFS, sets: SETS, items: X, extra: EXTRA,
    reason: "Weakness of all four limbs with absent reflexes; back pain; respiratory muscle weakness" },
  cost: {
    team: TEAM, drg: "004", admission: 3,
    labels: { team: "every order of the real course, with 40 days in hospital", core: "core orders; the hospital stay is the same and comes on top", reasonable: "orders only, without the stay", teamLong: "Every order of the real course, plus the admission that this illness needs: 26 days on a ventilator, a tracheostomy and 40 days in hospital." },
    ideal: { core: CORE, reasonable: REASONABLE, deferred: DEFERRED, steps: [
      "<b>Measure the breathing before you order anything else.</b> Vital capacity, inspiratory and expiratory pressure, breath count and neck flexion cost nothing and take ten minutes. Repeat them every 3 to 4 hours and write the numbers that trigger a call: 20 mL/kg, 30, 40, or a fall of 30%[@Lawn2001].",
      "<b>Spend the laboratory money on what can be treated tonight:</b> potassium, magnesium, phosphate, CK, TSH, a blood count, clotting and HIV. That is under $100 and it covers the treatable copies of this picture.",
      "<b>Tap him to count cells, not to confirm a diagnosis.</b> On the second day of weakness the protein is raised in about half[@Fokke2014 @Lu2026], and a normal result must not delay anything. Draw the serum for antibodies and infections before the first dose of immunoglobulin, and freeze one tube.",
      "<b>Treat on the examination.</b> Immunoglobulin 0.4 g/kg a day for five days, or plasma exchange: they are equal[@Hughes2014]. Nerve studies on day 5 of weakness confirm and do not change it; a study on day 0 is often not diagnostic[@Gordon2001].",
      "<b>Keep the expensive scan for a question.</b> The whole spine with contrast answers “is this the cord?” when the bladder fails or a level appears. Order it once, with contrast, when he can lie flat[@Gorson1996].",
      "<b>Leave out what has been tested and failed:</b> steroids[@Hughes2016], a second course of immunoglobulin[@Walgaard2021], plasma exchange after immunoglobulin[@vanDoorn2023], an antibiotic for a diarrhea that ended two weeks ago, and oximetry as a monitor of breathing."
    ] },
    pearls: [
      "<b>The saturation is not a monitor of breathing.</b> Between 14:00 on Day 0 and 11:00 on Day 1 his vital capacity fell by 56% and the oximeter moved from 98% to 97%. Gas changes and visible distress come too late to guide you[@Orlikowski2004].",
      "<b>A normal spinal fluid protein excludes nothing in the first days.</b> It was raised in 49% on the first day of weakness and in 88% after two weeks[@Fokke2014]; a pooled analysis of 2,966 patients gives 48% on days 0 to 1[@Lu2026].",
      "<b>Three bedside items predict the ventilator:</b> days from the first weakness to admission, a weak face or throat, and the MRC sum score. The model runs from 0 to 7 points, with a risk of 1% to 91%[@Walgaard2010]; his 5 points put him in the high band, where 65% needed a ventilator within a week[@Leonhard2019].",
      "<b>Intubate by plan.</b> Of 43 ventilated patients in one hospital, seven were intubated in an emergency; the one who had stopped breathing was left with brain damage[@Wijdicks2003]. Starting the ventilator earlier than needed does not prevent pneumonia (40% against 36% in a randomized trial of 50)[@Melone2020].",
      "<b>Never succinylcholine.</b> Muscle that has lost its nerve carries receptors over its whole surface, and one dose can raise the potassium enough to stop the heart[@Martyn2006 @Feldman1990]. The risk outlasts the weakness: the card in his wallet is part of the treatment.",
      "<b>Immunoglobulin and plasma exchange are equal</b> (difference 0.02 disability grades, 95% CI \u22120.20 to 0.25, n = 536)[@Hughes2014]. Steroids do not work[@Hughes2016], a second course of immunoglobulin does not help and doubles serious events[@Walgaard2021], and exchange after immunoglobulin washes it out[@vanDoorn2023].",
      "<b>Most of the money is the bed, not the tests.</b> Every test of this admission together, blood, spinal fluid, imaging, nerve studies and procedures, comes to about $4,600 at 2026 Medicare rates; 26 days on a ventilator with a tracheostomy is paid as one case at about $100,800. The lifetime cost of this illness in the United States averaged $318,966 per patient, 86% of it indirect[@Frenzen2008].",
      "<b>The orders that cost nothing did the most:</b> a letter board agreed before the tube, eye ointment every four hours, heels off the bed, a warning before touching, and the same therapist measuring the vital capacity."
    ],
    caveat: "Medicare: CMS laboratory and physician fee schedules 2026 and Part B drug limits, without geographic adjustment, and the FY2026 inpatient payment for this admission's diagnosis group. Charges: CMS national averages of submitted charges, 2024. Neither is what a patient pays. Each consult counts as one initial hospital visit. *At least one item has no published charge."
  }
});
})();
