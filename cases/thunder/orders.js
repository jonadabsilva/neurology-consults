/* Orders of the case "thunder": what every test, consult and treatment gives in Priya Raman. Facts: dossiers/thunder.facts.md; numbers that are neither
   there nor in the notes are listed in dossiers/thunder.facts.md, section 11.
   Rules kept here (seven phases: 1 and 2 = day 2 in the emergency department, 3 = first night, 4 = day 4, 5 = day 7, 6 = day 9, 7 = clinic)
   - rphase = first phase in which the answer can be back; when = its time in the real course. An order without a time takes the time of the phase.
   - What can appear in phases 1 and 2 does not name the diagnosis. The CT angiogram names it, and so do the scans that show the same thing.
   - What can appear in a phase does not tell what happens in the next one. The same test on another day is an order of its own ("…, day 4"),
     latest day first in orders.extra, or it has values by phase (byPhase).
   - An alert quotes nothing that somebody still has to measure, and nothing that comes later. Where one text does not fit every phase, byPhase has the others.
   - early = the reply when somebody orders it before its time. It is read in phase 1 as well, so it names no diagnosis.
   - The lumbar puncture never runs here. The separate fluid tests (csf-…) are those of the drain on day 4. */
(function(){
const PK = (window.PACKS || {}).thunder || {};
/* studies and key pictures announced in docs/IMAGING.md: buttons and "read it yourself first" appear as soon as the imaging files exist */
const has = (box, k) => !!(PK[box] || {})[k];
const see = k => has("studies", k) ? { viewer: k } : {};
const pics = (...k) => { const x = k.filter(y => has("images", y)); return x.length ? { images: x } : {}; };
const read1 = k => has("studies", k) ? { look: true } : {};
const no = text => ({ given: false, text: "Not given. " + text });
const nd = text => ({ given: false, text: "Not done. " + text });
const says = (text, by) => ({ text, by });
const pad = rows => rows.map(r => r.concat(["", "", ""]).slice(0, 4));      /* rows in byPhase need all four cells */
const not = (word, by) => Object.fromEntries(Object.entries(by).map(([k, x]) => [k, { text: `Not ${word}. ${x}` }]));

/* ---------- values that several orders share */
const V = {
  cbc: [["WBC", "9.8 ×10³/µL", "4.0–10.5"], ["Hemoglobin", "13.1 g/dL", "12.0–15.5"], ["Hematocrit", "39.0%", "36–46"], ["MCV", "86 fL", "80–100"], ["Platelets", "268 ×10³/µL", "150–400"], ["Neutrophils", "72%", "40–75"]],
  bmp: [["Sodium", "137 mmol/L", "135–145"], ["Potassium", "3.8 mmol/L", "3.5–5.1"], ["Chloride", "102 mmol/L", "98–107"], ["CO₂", "25 mmol/L", "22–29"], ["BUN", "14 mg/dL", "7–20"], ["Creatinine", "0.72 mg/dL", "0.50–1.00"], ["eGFR (CKD-EPI 2021)", "104 mL/min/1.73 m²", "> 60"], ["Glucose", "98 mg/dL", "70–99 (fasting)"], ["Calcium", "9.3 mg/dL", "8.6–10.2"]],
  lft: [["Albumin", "4.2 g/dL", "3.5–5.0"], ["Total bilirubin", "0.6 mg/dL", "0.2–1.2"], ["ALT", "19 U/L", "< 35"], ["AST", "22 U/L", "< 35"], ["Alkaline phosphatase", "68 U/L", "35–105"]],
  coag: [["PT", "12.6 s", "11.5–14.5"], ["INR", "1.0", "0.9–1.1"], ["PTT", "29 s", "25–36"]],
  osm7: [["Osmolality, serum", "268 mOsm/kg", "275–295", "L"]],
  urine7: [["Sodium, urine", "142 mmol/L", "Below 30 when the body saves salt", "H"], ["Osmolality, urine", "598 mOsm/kg", "Below 100 when the body gets rid of water", "H"]]
};
/* the two columns that grow every day: day, value, first phase in which it is known */
const NA = [["Day 2", 137, 3], ["Day 3", 138, 3], ["Day 4", 136, 4], ["Day 5", 134, 5], ["Day 6", 131, 5], ["Day 7, 06:00", 128, 5], ["Day 7, 12:00", 130, 6], ["Day 7, 18:00", 131, 6], ["Day 8", 133, 6], ["Day 9", 135, 6], ["Day 10", 137, 7], ["Day 12", 139, 7], ["Day 14", 139, 7], ["Day 18", 140, 7], ["Day 22", 140, 7]];
const naTo = n => ({ rows: pad(NA.filter(x => x[2] <= n).map(x => [x[0], `${x[1]} mmol/L`, "135–145", x[1] < 135 ? "L" : ""])) });
const TCD = [[3, 68, 62, 1.8], [4, 76, 66, 2.0], [5, 92, 70, 2.5], [6, 118, 74, 3.3], [7, 146, 76, 4.2], [8, 172, 77, 5.1], [9, 188, 78, 5.6], [10, 142, 80, 3.9], [11, 150, 82, 4.1], [12, 136, 80, 3.7], [13, 124, 76, 3.4], [14, 108, 72, 3.0], [16, 90, 68, 2.4]];
const tcdTo = d => { const x = TCD.filter(r => r[0] <= d);
  return { rows: pad(x.map(r => [`Day ${r[0]}: right MCA, left MCA, ratio on the right`, `${r[1]} cm/s, ${r[2]} cm/s, ${r[3].toFixed(1)}`, "Below 120, ratio below 3", r[1] >= 120 || r[3] > 3 ? "H" : ""])),
    trace: x.length > 2 ? { type: "tcd-trend", opts: { vessel: "Right MCA", days: x.map(r => [r[0], r[1], r[3]]) } } : null }; };
/* the plain CT and the arteries of day 9: read alone or as parts of the package */
const CT9 = "- Coils beside the right carotid with metal streaks around them. No new blood.\n- Drain in the right frontal horn. Ventricles slightly large, Evans index 0.32.\n- No infarct. Gray and white matter well separated.";
const CTA9 = "- Right middle cerebral artery, first segment: narrowed by about 60%. Right anterior cerebral artery, first segment: by about 50%. Both were normal on day 2.\n- Left side, back of the brain and neck unchanged. No clot, no cut-off.";
/* the surgeons on day 4 and the catheter team on day 9: the answer of an order of its own, and of the first consult if nobody had called them before */
const NS4 = "Seen at the bedside with the CT of 06:45. She opens her eyes to voice and is confused, and the ventricles have grown since Thursday. The aneurysm is closed, so we can let fluid out without fear of pulling on it.\nWe place a drain through the right frontal bone now, before the day list. Please call her husband for consent, give cefazolin 2 g, and send platelets and an INR if they are older than a day.\nLevel 15 cm of water above the ear canal and not lower: too much fluid out too fast can tear a vein.";
const NIR9 = "The suite is free from 08:30, and anesthesia is called. For the plan we look at the pictures ourselves, not at a report: this morning’s CT angiogram with perfusion.\nHold the pressure where her arm works. If she stays well at a pressure you can keep, we watch. If not, call us, whatever the hour.\nPlease no heparin from your side; we give it on the table.";
/* the same scan or the same echo asked for again: why it is not repeated, or the order of day 9 that has the new pictures */
const CTAREP = {
  3: "Not repeated. The catheter angiogram of Thursday evening shows the same arteries from inside, in more detail than any CT.",
  4: "Not repeated this morning. The question is why she is hard to wake, and the plain CT comes first: 30 minutes, no contrast, and it shows blood and the size of the ventricles. Friday’s Doppler of the arteries was normal.",
  5: "Not repeated on day 7 or day 8. Doppler watches the arteries every day at the bedside, without contrast and without a trip with an open drain. The scan is kept for the first new sign; then it runs with perfusion, within the hour.",
  6: "cta-9",
  7: "Not repeated. The catheter angiogram at 6 months is the test for the small rest at the neck of the aneurysm."
};
const TTEREP = {
  4: "Not repeated this morning. The question is her head, and cardiology asked for a second look in about a week.",
  5: "Not repeated on day 7 or day 8. Cardiology asked for about a week, and for an earlier look before any drug that raises her pressure. Nobody gives one for a Doppler number alone. The day somebody does, the echo comes with it.",
  6: "tte-9",
  7: "Not repeated. It was normal on day 9, with an ejection fraction of 60%."
};
/* clot-dissolving drugs: what the stroke team says on each day */
const LYSIS = {
  3: { text: "Stroke team: nothing is weak, no word is missing, and an aneurysm bled on Tuesday. The clot that seals it is the first one this drug would dissolve." },
  4: { text: "Stroke team: she is hard to wake, and no limb is weak. An aneurysm bled four days ago, and nobody has seen a CT since she changed. Scan her. This drug makes any new blood far worse." },
  5: { text: "Stroke team: nothing is weak, and no artery is blocked. An aneurysm bled a week ago, and a drain runs through her right frontal lobe." },
  6: { text: "Stroke team: last normal at 04:40, and a weak left arm. The hours would fit. The head does not: an aneurysm bled in it nine days ago, and a drain runs through the right frontal lobe. That rules this drug out, whatever the arteries show. Scan her now." },
  7: { text: "Stroke team: she walked in by herself, and nothing is weak. Which artery is blocked?" }
};
const LYSISHERE = Object.fromEntries([3, 4, 5, 6, 7].map(k => [k, { here: "A bleed inside the head this recent rules a clot-dissolving drug out, whatever else is wrong." }]));
const NS7 = { action: "0.9% saline 1 liter over two hours from 07:20, then 150 mL an hour, matched to the urine", effect: "Pulse from 104 to 92 by 09:20, and no longer light-headed on sitting up." };
const NS9 = { action: "0.9% saline 500 mL at 06:05", effect: "Volume first, and the pressure with it. By itself it did not bring the arm back." };
/* replies that several orders share */
const EARLYBP = "Pain raises the pressure. Treat the pain, then measure again. At 156/94 a drug for the pressure would treat a number.";
const LATEBP = { 4: "The aneurysm is closed, and nothing is gained by a lower pressure now.", 5: "The aneurysm is closed. From now on a narrow artery may need every millimeter of pressure she has.", 6: "Lower pressure is the last thing this brain needs today.", 7: "She takes a tablet for it." };
/* what the arteries look like on any study that shows them before the procedure */
const AN = "- Right internal carotid artery, where the posterior communicating artery leaves it: a saccular aneurysm of 7 mm with a neck of 4 mm and a bleb of 1.5 mm on its back wall. It points backward, outward and down, onto the course of the right third nerve.\n- The right posterior communicating artery is open and leaves beside the neck.";
const TREAT = "In a person with a headache at full force within a minute and a third nerve palsy on the same side, treat it as ruptured until proven otherwise.";
const CTPLAIN = "- No bright blood in the basal cisterns, the sylvian fissures, the grooves of the brain, the interhemispheric fissure or the ventricles. The cisterns on the right and on the left of the brainstem have the same density.\n- No bleeding inside the brain, under the skull or along the tentorium.\n- Ventricles normal for 46 years: Evans index 0.26, temporal horns under 2 mm on both sides.\n- Cisterns open. No swelling, no shift. Gray and white matter well separated.\n- No mass: none at the foramen of Monro, none in or above the sella. No dense artery, no dense venous sinus.\n- Orbits, paranasal sinuses and mastoids clear. Skull intact.";

/* MRI of the head on day 2: the same brain under every protocol name. extra = findings of the protocol, imp = extra impression */
const MRWAIT = { level: "caution", text: "MRI control room: the next slot is in two hours, and she will lie for up to an hour where nobody can look at her. Can your question wait that long, and does it need a magnet?" };
const MRLATE = not("done", { 4: "She is hard to wake, and nobody puts such a person into a magnet. The CT is free now.", 5: "It waits until the drain is out of her head. Nothing this week needs a magnet.", 6: "She has a drain in the head and an infusion that holds up her blood pressure. CT, CT angiography and CT perfusion take eight minutes together.", 7: "The MRI of day 14 has answered it." });
const mriHead = (tech, extra, imp, o) => Object.assign({ value: "low", rphase: 3, when: "Day 2 · 14:05", abn: true, alert: MRWAIT, ev: ["t_flair", "t_swi", "t_nodwi", "t_nopres", "t_nopit", "t_nosih"],
  result: { text: "TECHNIQUE: " + tech + "\nCOMPARISON: CT head of 10:50.\nFINDINGS:\n- FLAIR: bright fluid in the right sylvian fissure and the right ambient cistern, faint in some grooves of the right temporal lobe.\n- Susceptibility images: dark blood products in the same places.\n- T2: beside the right internal carotid artery, just above the skull base, a round flow void of 7 mm.\n- Diffusion: no fresh infarct.\n- Ventricles normal. No sagging of the brain. Pituitary gland of normal size and signal." + (extra ? "\n" + extra : "") + "\nIMPRESSION:\n- Blood in the fluid around the brain, more on the right.\n- Flow void next to the right internal carotid artery: aneurysm suspected. CT or MR angiography today." + (imp ? "\n" + imp : "") + "\nNURSING NOTE: In the scanner from 14:05. Nobody could check her pupils until she was out.", byPhase: MRLATE } }, o);
/* three slow ways to picture blood flow */
const slowFlow = text => ({ value: "low", result: nd(text), interp: { here: "When blood flow is the question, CT perfusion answers it in the scanner she is already lying in." } });

const items = {
/* ================= already back when neurology is called */
"cbc": {
  value: "core", when: "Day 2 · 10:34", ev: ["t_cbc"], result: { rows: V.cbc },
  interp: { here: "Normal. The white count argues against meningitis, and the hematocrit of 39% means that blood in the wrong place would have been bright enough to see on the first day. It says nothing about the second." }
},
"bmp": {
  value: "core", when: "Day 2 · 10:34", ev: ["t_na", "t_cbc"], result: { rows: V.bmp },
  interp: { here: "Normal. Write the sodium down: 137 is the number every later one is compared with. The creatinine allows contrast." }
},
"coag": {
  value: "core", when: "Day 2 · 10:34", ev: ["t_cbc"], result: { rows: V.coag },
  interp: { here: "Normal, and it cannot see what she swallowed from the drugstore. PT and PTT do not measure platelets, so aspirin leaves no trace here." }
},
"hcg": {
  value: "core", when: "Day 2 · 09:58", ev: ["h_noestrogen"], result: { rows: [["hCG, urine", "Negative", "Negative"]] },
  interp: { here: "Right at 46, before radiation and contrast and before any drug that is off limits in pregnancy. It also removes the weeks after a birth, when arteries can clamp and veins can clot, from the list." }
},
"ct-head": { abn: false,
  value: "core", when: "Day 2 · 11:12", ev: ["t_ctneg", "t_sinusclear"],
  result: { ...see("ct"), ...pics("k_ct"), text: "TECHNIQUE: Axial CT of the head without contrast at 10:50, hour 40 after onset. 2 mm slices, reformats in three planes.\nCOMPARISON: None.\nFINDINGS:\n" + CTPLAIN + "\nIMPRESSION: No acute intracranial abnormality." },
  interp: {
    read: "Fresh blood is white on CT because hemoglobin is dense. In the fluid around the brain it thins out and breaks down over hours to days, and the scan turns normal again.",
    means: "In people with a headache that peaked within an hour and a normal examination, a modern CT within 6 hours found all 121 of 121 bleeds around the brain (95% CI 97.0 to 100%). After 6 hours it missed 17 of 119 and found 85.7% (78.3 to 90.9%)[@Perry2011]. Another series found 90.0% after 6 hours (76.3 to 97.2%)[@Backes2012]; one found every bleed on days 1 to 5[@Cortnum2010].",
    pre: { means: "Within 6 hours of a sudden headache, a normal scan on a modern scanner makes a bleed very unlikely. The later the scan, the less a normal result is worth." },
    here: "Correctly read, and taken at hour 40. After the first 6 hours a normal CT misses about one bleed in seven, in people whose examination is normal[@Perry2011]. What this one is worth depends on two things the page does not mention: how fast the pain came, and what her examination shows."
  }
},

/* ================= CT of the head, other versions */
"ct-head-w": {
  value: "low", rphase: 3, when: "Day 2 · 13:05", abn: true, ev: ["t_cta"],
  result: { text: "TECHNIQUE: CT of the head after 60 mL of contrast.\nCOMPARISON: Plain CT of 10:50.\nFINDINGS:\n- Beside the right internal carotid artery, just above the skull base, a round, strongly enhancing focus of 7 mm. It enhances like the artery.\n- Venous sinuses fill. No mass, no abnormal enhancement of the brain or its linings.\n- Ventricles normal.\nIMPRESSION: Probable aneurysm of the right internal carotid artery at the origin of the posterior communicating artery. CT angiography is advised for its size, neck and direction." },
  interp: { here: "Contrast finds the outline and not the shape. The neck, the bleb and the direction decide between coil and clip, and they need arterial timing. One CT angiogram would have given all of it, with one injection." }
},
"ct-head-wwo": {
  value: "low", rphase: 3, when: "Day 2 · 13:05", abn: true, ev: ["t_ctneg", "t_cta", "t_sinusclear"],
  result: { text: "TECHNIQUE: CT of the head before and after 60 mL of contrast.\nFINDINGS:\n- Before contrast: no blood, ventricles normal, unchanged since 10:50.\n- After contrast: a round focus of 7 mm beside the right internal carotid artery, just above the skull base, enhancing like the artery.\n- Venous sinuses fill. No mass.\nIMPRESSION: No blood. Probable aneurysm of the right internal carotid artery. CT angiography is advised." },
  interp: { here: "Double the radiation of the scan she had an hour before, for half the answer of a CT angiogram." }
},
"ct-orbits": {
  value: "low", rphase: 2, when: "Day 2 · 12:20",
  result: { text: "TECHNIQUE: Thin-section CT of both orbits without contrast.\nFINDINGS: Both globes, eye muscles, optic nerves and lacrimal glands are normal and symmetric. No mass behind either eye. No swelling of the eyelids. Orbital walls intact.\nIMPRESSION: Normal orbits." },
  interp: { here: "The droop looks like an eye problem. The cause sits 4 cm behind the eye, beyond the edge of this scan." }
},
"ct-orbits-w": {
  value: "low", rphase: 3, when: "Day 2 · 13:05", abn: true, ev: ["t_cta"],
  result: { text: "TECHNIQUE: Thin-section CT of both orbits after contrast.\nFINDINGS:\n- Orbits: normal muscles, no mass, superior ophthalmic veins of equal size.\n- Cavernous sinuses: symmetric, normal filling.\n- At the back edge of the field, beside the right internal carotid artery, a round enhancing focus of about 7 mm, partly covered.\nIMPRESSION: Normal orbits and cavernous sinuses. Possible aneurysm of the right internal carotid artery, incompletely seen. CT angiography of the head is advised." },
  interp: { here: "The radiologist looked one slice further than the request. That is luck, not a plan." }
},
"ct-sinus": {
  value: "low", rphase: 2, when: "Day 2 · 12:20", ev: ["t_sinusclear"],
  result: { text: "TECHNIQUE: CT of the paranasal sinuses without contrast.\nFINDINGS: All sinuses are filled with air. No swelling of the lining, no fluid level. Nasal passages open.\nIMPRESSION: Normal sinuses." },
  interp: { here: "The CT of the head had already shown clear sinuses. A sinus headache builds over days, with a blocked nose and pressure in the face; hers came in under a minute." }
},
"ct-c": {
  value: "low", rphase: 2, when: "Day 2 · 12:20",
  result: { text: "TECHNIQUE: CT of the cervical spine without contrast.\nFINDINGS: Normal alignment and disc heights. No fracture. No calcified disc behind the dens. Normal soft tissues.\nIMPRESSION: Normal cervical spine." },
  interp: { here: "She has no neck pain and turns her head freely. A neck that resists only when the chin goes down is not a problem of bone." }
},
"xr-c": {
  value: "low", rphase: 2, when: "Day 2 · 12:15",
  result: { text: "FINDINGS: Normal alignment in neutral position, flexion and extension; flexion is limited by pain at the back of the head. Normal disc heights.\nIMPRESSION: Normal cervical spine." },
  interp: { here: "The radiographer noticed the limit. The bones cannot explain it." }
},

/* ================= arteries and veins on CT */
"cta-hn": { repeat: CTAREP, syn: "cta head and neck cta head neck ct angiogram of the brain ct angiogram of the head and neck angiogram arteries of the brain circle of willis",
  value: "core", rphase: 2, when: "Day 2 · 12:30", ...read1("cta"), ev: ["t_cta", "t_nobeads", "t_nodiss", "t_veins"],
  result: { ...see("cta"), ...pics("k_cta"), text: "TECHNIQUE: CT angiography of the head and neck, aortic arch to vertex, at 12:14, hour 41 after onset. 70 mL iohexol 350, 0.6 mm slices, thick-slab and 3D views.\nCOMPARISON: CT head of 10:50.\nFINDINGS:\n" + AN + " The right posterior cerebral artery fills mainly from behind.\n- No second aneurysm on the carotid, anterior, middle, posterior, vertebral or basilar arteries.\n- No narrowing and no beading of the brain arteries.\n- Neck: carotid and vertebral arteries smooth and open on both sides. No flap, no tapered narrowing.\n- Dural sinuses and deep veins fill.\n- Brain: no bright blood, ventricles unchanged.\nIMPRESSION:\n- 7 mm saccular aneurysm of the right internal carotid artery at the origin of the posterior communicating artery, with a bleb, on the path of the right third nerve. " + TREAT + "\n- No dissection, no venous thrombosis, no arterial narrowing.\nCalled to neurology at 12:30 and read back." },
  interp: {
    read: "Contrast makes the inside of the arteries white. Follow the carotid from the neck to the skull base, then stop at every place where an artery divides: that is where outpouchings sit.",
    means: "After a bleed around the brain, CT angiography finds an aneurysm in 98% of the people who have one (95% CI 97 to 99%)[@Westerlaan2011]. When a plain CT and a CT angiogram are both normal, a model puts the chance that no aneurysm has bled at 99.43% (95% CI 98.86 to 99.81)[@McCormack2010]. The price is the accidental find: about 3% of adults carry an aneurysm that has never bled (3.2%, 95% CI 1.9 to 5.2)[@Vlak2011].",
    pre: { means: "It shows the inside of the arteries and veins of the head and neck in minutes: narrowing, tears, clots, and outpouchings at the branching points." },
    here: "It answers her eye in one scan: something on the carotid is leaning on the nerve that opens her lid and narrows her pupil. An accidental aneurysm would not bring a new droop and a slow pupil on its own side. In 225 people with a third nerve palsy, 13 had an aneurysm, and the pupil was large in 10 of those 13 from the start[@Rueda2026]."
  }
},
"cta-head": { repeat: CTAREP, syn: "cta head cta brain ct angiogram of the head angiogram circle of willis",
  value: "reasonable", rphase: 2, when: "Day 2 · 12:30", ...read1("cta"), ev: ["t_cta", "t_nobeads", "t_veins"],
  result: { ...see("cta"), ...pics("k_cta"), text: "TECHNIQUE: CT angiography of the head, skull base to vertex, at 12:14. 60 mL iohexol 350, 0.6 mm slices.\nCOMPARISON: CT head of 10:50.\nFINDINGS:\n" + AN + "\n- No second aneurysm. No narrowing, no beading.\n- Dural sinuses and deep veins fill.\n- The neck was not scanned.\nIMPRESSION: 7 mm saccular aneurysm of the right internal carotid artery at the origin of the posterior communicating artery, on the path of the right third nerve. " + TREAT },
  interp: { here: "It finds the cause. Adding the neck costs one more second of scanning and answers the other artery question of a sudden headache, a tear in the carotid. It would have given a small pupil, not a large one." }
},
"cta-neck": { repeat: CTAREP, syn: "cta neck ct angiogram of the neck carotid vertebral dissection",
  value: "low", rphase: 2, when: "Day 2 · 12:30", abn: true, ev: ["t_nodiss"],
  result: { text: "TECHNIQUE: CT angiography of the neck, aortic arch to skull base, at 12:14.\nFINDINGS:\n- Carotid and vertebral arteries smooth and open on both sides. No flap, no tapered narrowing.\n- At the top edge of the scan, the right internal carotid artery shows a rounded outpouching of about 7 mm, partly covered.\nIMPRESSION: Normal neck arteries. Possible aneurysm of the right internal carotid artery at the skull base: CT angiography of the head is advised now." },
  interp: { here: "The right artery, the wrong half of it. A tear in the neck part of the carotid gives a small pupil and a mild droop. Hers is large." }
},
"cta-ctp": { name: "Stroke CT package: plain CT, arteries, perfusion", syn: "stroke protocol code stroke ct with perfusion package ctp", early: "Perfusion shows brain that is short of blood. That question comes with a new deficit. If you want to see the arteries, order the CT angiogram of head and neck; if you want to see blood or large ventricles, the plain CT.",
  value: "core", rphase: 6, when: "Day 9 · 06:20", ...read1("ctp2"), ev: ["t_spasm"],
  result: { ...see("ctp2"), ...pics("k_ctp2", "k_cta2", "k_ct2"), text: "TECHNIQUE: CT of the head without contrast, CT angiography of the head and neck, and CT perfusion, at 06:20 on day 9, with norepinephrine running. 120 mL iohexol 350 in all.\nCOMPARISON: CT of day 4, CT angiography of day 2.\nBRAIN:\n" + CT9 + "\nARTERIES:\n" + CTA9 + "\nPERFUSION:\n- Blood arrives late (Tmax above 6 seconds) in about 90 mL of the right hemisphere, in the territories of both narrowed arteries. Blood flow is lower there; blood volume is kept.\n- Core 0 mL.\nIMPRESSION:\n- Narrowing of the right middle and anterior cerebral arteries, with late flow in about 90 mL of the right hemisphere and no infarct yet: delayed cerebral ischemia.\n- No new bleeding.\nDiscussed with the neuro ICU and neurointervention at 06:45." },
  interp: {
    means: "In 15 studies with 882 people, the transit time of blood through the brain was the perfusion measure most closely associated with later ischemia (mean difference 0.30 seconds, 95% CI 0.10 to 0.49)[@Han2022]. Angiographic narrowing alone predicts the clinical event less well than Doppler does (sensitivity 57% against 90%)[@Kumar2019].",
    pre: { here: "It answers three questions in one trip: no new bleed, no blocked drain, and two narrowed arteries whose territory matches the weak left arm and the lost left side. Late flow with normal volume and no core is brain that is short of blood and still alive." }, here: "It answers three questions in one trip: no new bleed, no blocked drain, and two narrowed arteries whose territory matches the weak left arm and the lost left side. Late flow with normal volume and no core is brain that is short of blood and still alive. That is why the artery was opened the same morning."
  }
},
"ctp": { early: "Perfusion shows brain that is short of blood. Come back to it when a new deficit asks that question.",
  value: "reasonable", rphase: 6, when: "Day 9 · 06:20", ...read1("ctp2"), ev: ["t_spasm"],
  result: { ...see("ctp2"), ...pics("k_ctp2"), text: "TECHNIQUE: CT perfusion of the brain at 06:20 on day 9, 40 mL of contrast, coils in the field.\nFINDINGS:\n- Tmax above 6 seconds in about 90 mL of the right hemisphere: middle and anterior cerebral territories.\n- Blood flow reduced there, blood volume preserved.\n- Core (blood flow below 30%): 0 mL.\n- Streaks from the coils at the level of the skull base; no perfusion can be read there.\nIMPRESSION: Late flow in about 90 mL of the right hemisphere without a core." },
  interp: { here: "The part of the scan that says how much brain is at risk. On day 2 it would have been normal: the arteries were wide open." }
},
"ct-head-4": { syn: "stat ct ct now ct head now",
  value: "core", minPhase: 4, rphase: 4, when: "Day 4 · 06:45", ...read1("ct4"), ev: ["t_hydro"],
  result: { ...see("ct4"), ...pics("k_ct4"), text: "TECHNIQUE: Axial CT of the head without contrast at 06:45 on day 4, 2 mm slices.\nCOMPARISON: CT of day 2 · 10:50.\nFINDINGS:\n- Lateral ventricles larger: 46 mm across both frontal horns, Evans index 0.34 (0.26 on day 2).\n- Third ventricle round, 7 mm wide (3 mm on day 2).\n- Left temporal horn open, 6 mm; it was a slit. The right one is hidden by streaks from the coils.\n- Coils in place. No bright blood in the cisterns, the grooves or the ventricles.\n- No infarct, no shift.\nIMPRESSION:\n- All ventricles larger than on day 2: hydrocephalus.\n- No new bleeding.\nCalled to the neuro ICU at 06:55." },
  interp: {
    read: "Compare with the older scan at the same level. Look first at the temporal horns: in a healthy adult of 46 they are slits. Then measure the frontal horns against the inside of the skull (Evans index, normal up to 0.30).",
    here: "Two answers in one scan: no second bleed, and ventricles that have grown in two days. The fluid is made and cannot leave. This explains a person who is hard to wake, and a drain can treat it."
  }
},
"ct-head-9": { syn: "stat ct ct now ct head now",
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 06:20", ...read1("ct2"),
  result: { ...see("ct2"), ...pics("k_ct2"), text: "TECHNIQUE: Axial CT of the head without contrast at 06:20 on day 9.\nCOMPARISON: CT of day 4.\nFINDINGS:\n" + CT9 + "\nIMPRESSION: No new blood, no infarct, drain in place." },
  interp: { here: "It excludes a second bleed and a blocked drain in two minutes. It cannot show a narrow artery, and an infarct of one hour is not visible yet." }
},
"cta-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 06:20", ...read1("cta2"), ev: ["t_spasm"],
  result: { ...see("cta2"), ...pics("k_cta2"), text: "TECHNIQUE: CT angiography of the head and neck at 06:20 on day 9, with norepinephrine running.\nCOMPARISON: CT angiography of day 2.\nFINDINGS:\n" + CTA9 + "\n- Streaks from the coils beside the right carotid; the neck of the aneurysm cannot be judged.\nIMPRESSION: New narrowing of the right middle and anterior cerebral arteries." },
  interp: { here: "The two arteries that feed the left arm, and the attention to the left side, are narrow. How much brain is short of blood is the next question, and perfusion answers it." }
},
"ctv": {
  value: "low", rphase: 3, when: "Day 2 · 13:05", abn: true, ev: ["t_veins", "t_cta"],
  result: { text: "TECHNIQUE: CT of the head timed for the veins, 75 mL of contrast.\nFINDINGS:\n- Sagittal, transverse, sigmoid and straight sinuses, deep veins and cortical veins fill. No clot.\n- Arteries at the end of their phase: beside the right internal carotid artery, just above the skull base, a round focus of 7 mm.\nIMPRESSION: Normal veins. Probable aneurysm of the right internal carotid artery. CT angiography is advised." },
  interp: { here: "A clot in a brain vein was worth a thought: it can start with a thunderclap[@Schwedt2006]. Her flat discs, a headache that is the same lying down and a CT angiogram that fills the sinuses answer it without this scan." }
},
"cta-aorta": {
  value: "low", rphase: 3, when: "Day 2 · 13:15",
  result: { text: "TECHNIQUE: CT angiography from the skull base to the groin.\nFINDINGS: Aorta of normal width, no flap, no ulcer. Both carotid origins normal. Kidneys of normal size without cysts. No adrenal mass.\nIMPRESSION: Normal aorta and branches." },
  interp: { here: "A torn aorta can present with a sudden pain and a neurologic sign. Hers was in the head from the first second, her blood pressure is the same in both arms, and no pulse is missing." }
},

/* ================= MRI */
"mri-brain-wo": mriHead("3 T without contrast: 3D T1, axial T2, 3D FLAIR, diffusion with ADC, susceptibility-weighted images, 25 minutes.", "", "", {
  value: "reasonable",
  interp: {
    means: "FLAIR makes blood in the fluid around the brain bright. Against spinal fluid in 245 people it had a sensitivity of 78.6% and a specificity of 96.5%[@Ashraf2019]. Pus, contrast, oxygen and propofol can look the same.",
    here: "On the second day it sees what CT no longer does, and it hints at the cause. It comes two hours after a CT angiogram would, in a scanner far from a team that can act, and it does not show the neck of the aneurysm. Choose it first only when a CT angiogram is impossible."
  }
}),
"mri-brain-wwo": mriHead("3 T before and after gadolinium: 3D T1, axial T2, 3D FLAIR, diffusion with ADC, susceptibility-weighted images, 40 minutes.", "- After contrast: no enhancement of the linings of the brain, no mass. Venous sinuses fill.", "- No tumor, no inflammation, no low-pressure pattern.", {
  syn: "mri brain with contrast with and without contrast gadolinium enhancement contrast-enhanced mri with contrast", ev: ["t_flair", "t_swi", "t_nodwi", "t_nopres", "t_nopit", "t_nosih", "t_veins"], interp: { here: "The contrast answers questions she does not raise: tumor, inflammation, a leak of spinal fluid. The blood shows up without it." }
}),
"mri-dwi": {
  value: "reasonable", rphase: 3, when: "Day 2 · 14:05", abn: true, ev: ["t_flair", "t_swi", "t_nodwi"], alert: MRWAIT,
  result: { text: "TECHNIQUE: MRI of the brain, 10 minutes: diffusion with ADC, FLAIR, susceptibility-weighted images.\nCOMPARISON: CT head of 10:50.\nFINDINGS:\n- FLAIR: bright fluid in the right sylvian fissure and the right ambient cistern, faint in some grooves of the right temporal lobe.\n- Susceptibility images: dark blood products in the same places.\n- Diffusion: no fresh infarct.\n- Beside the right internal carotid artery, just above the skull base, a round dark focus of 7 mm on every sequence.\nIMPRESSION:\n- Blood in the fluid around the brain, more on the right.\n- Round focus beside the right internal carotid artery: aneurysm suspected. CT or MR angiography today.\nNURSING NOTE: In the scanner from 14:05. Nobody could check her pupils until she was out.", byPhase: MRLATE },
  interp: { here: "The shortest MRI that sees old blood. It still comes two hours after a CT angiogram would, and it says only “aneurysm suspected”: the arteries have to be pictured anyway." }
},
"mri-dwi-14": {
  value: "reasonable", minPhase: 7, rphase: 7, when: "Day 14 · 10:40", abn: true, ev: ["t_swi"],
  result: { text: "TECHNIQUE: MRI of the brain, 10 minutes: diffusion with ADC, FLAIR, susceptibility-weighted images. The drain was removed the day before.\nCOMPARISON: CT of day 13.\nFINDINGS:\n- Two small spots of restricted diffusion in the right border zone between the middle and anterior cerebral arteries, the larger 8 mm, both dark on ADC.\n- Susceptibility: old blood in the right ambient cistern and the right sylvian fissure. Signal loss around the coils.\n- No larger infarct, no swelling. A thin track of the drain in the right frontal lobe, without a bleed.\n- Ventricles normal.\nIMPRESSION:\n- Two small recent infarcts in the right border zone.\n- Old blood in the right ambient cistern and sylvian fissure." },
  interp: { here: "This is the bill of day 9: two spots, the larger 8 mm, out of about 90 mL that were short of blood that morning. The old blood on the right side is the last witness of the first evening, in the place that the CT on day 2 called normal." }
},
"mri-ms": mriHead("3 T, demyelination protocol before and after gadolinium: 3D FLAIR, 3D T1, T2, diffusion, susceptibility-weighted images, 45 minutes.", "- No white-matter lesions next to the ventricles, in the corpus callosum or in the brainstem. No enhancement.", "", { interp: { here: "Built for the wrong disease. A plaque in the midbrain can weaken a third nerve, but not in under a minute, and not with a stiff neck." } }),
"mri-epi": mriHead("3 T, epilepsy protocol without contrast: 3D T1, coronal T2 and FLAIR through the temporal lobes, diffusion, susceptibility-weighted images, 40 minutes.", "- Hippocampi symmetric. No malformation of the cortex.", "", { interp: { here: "Nobody saw a seizure and she remembers every second. The FLAIR in this protocol finds the blood anyway." } }),
"mri-epi-wwo": mriHead("3 T, epilepsy protocol before and after gadolinium, 55 minutes.", "- Hippocampi symmetric. No malformation of the cortex. No abnormal enhancement.", "", { interp: { here: "Nearly an hour in the scanner for a seizure she did not have." } }),
"mri-pit": mriHead("3 T, sella protocol before and after gadolinium: thin coronal and sagittal T1 and T2, with FLAIR and susceptibility images of the whole brain.", "- Pituitary gland and stalk of normal size, no hemorrhage, no swelling. Optic chiasm free. Cavernous sinuses symmetric.", "- No bleed into the pituitary gland.", { interp: { here: "Bleeding into the pituitary gland is a fair idea: it can start suddenly and press on the third nerve. Full fields, normal acuity and a normal sella on CT had made it unlikely. The gland is normal." } }),
"mri-cn": mriHead("3 T, cranial nerve protocol: 3D heavily T2-weighted images of the brainstem and cisterns, 3D FLAIR, T1 after gadolinium, susceptibility images.", "- Third nerves: the right nerve is lifted and flattened over 6 mm where the round flow void touches it. The left nerve is normal. Fourth to sixth nerves normal on both sides.", "- Contact between the right third nerve and the suspected aneurysm.", { interp: { here: "The clearest picture of nerve and pouch in one image, and the slowest road to it. The treatment starts with a CT angiogram." } }),
"mri-iac": mriHead("3 T, inner ear protocol: thin T2 images of the internal auditory canals, T1 after gadolinium, with FLAIR and susceptibility images of the brain.", "- Seventh and eighth nerves normal. No mass in the cerebellopontine angle.", "", { interp: { here: "She hears normally and is not dizzy. The slices are centered a few centimeters behind the trouble." } }),
"mri-orbits": mriHead("3 T, orbits before and after gadolinium with fat suppression, and FLAIR with susceptibility images of the brain.", "- Eye muscles, optic nerves and fat behind the eyes normal on both sides. Cavernous sinuses symmetric.", "- Normal orbits.", { interp: { here: "The droop starts behind the orbit. The orbits are normal; the abnormal finding lies at the edge of the field." } }),
"mri-nav": mriHead("3 T, 1 mm 3D T1 after gadolinium for surgical navigation, with FLAIR and susceptibility images.", "- No mass and nothing to plan a biopsy for.", "", { interp: { here: "A map for an operation on a lump. Neurosurgery plans the way to an aneurysm on angiography." } }),
"mri-csf-flow": mriHead("3 T with cine phase-contrast images of the fluid at the skull base and the aqueduct.", "- Normal pulsation of the fluid at the foramen magnum and in the aqueduct. Tonsils in normal position.", "", { interp: { here: "Made for a tight skull base. Her headache came once, in a second, and lying down or sitting up makes no difference." } }),
"mra-head": { alert: MRWAIT,
  value: "reasonable", rphase: 3, when: "Day 2 · 14:20", abn: true, ev: ["t_cta", "t_nobeads"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: MR angiography of the head without contrast (time of flight), 0.5 mm, 6 minutes.\nFINDINGS:\n- Right internal carotid artery at the origin of the posterior communicating artery: a saccular aneurysm of 7 mm, neck about 4 mm, pointing backward and outward. The bleb is not seen for certain, because slow flow loses signal.\n- No second aneurysm. No narrowing and no beading.\n- The right posterior cerebral artery fills mainly from the basilar artery.\nIMPRESSION: 7 mm aneurysm of the right internal carotid artery at the origin of the posterior communicating artery. " + TREAT },
  interp: { means: "Pooled sensitivity for aneurysms 95% (95% CI 89 to 98%) and specificity 89% (80 to 95%)[@Sailer2014]. The misses sit at the skull base and in the middle cerebral artery.", here: "A good plan B: no radiation and no contrast. In most emergency departments it comes one to three hours after a CT angiogram, and she would lie still for it with a headache." }
},
"mra-neck": { alert: MRWAIT,
  value: "low", rphase: 3, when: "Day 2 · 14:20", ev: ["t_nodiss"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: MR angiography of the neck without contrast, and fat-suppressed T1 images across the carotid and vertebral arteries.\nFINDINGS: Both carotid and both vertebral arteries smooth and open. No bright crescent in the wall, no tapered narrowing.\nIMPRESSION: No dissection." },
  interp: { here: "Her pupil is the wrong one for a torn carotid: the abnormal pupil is the large one. The CT angiogram had already shown the neck arteries smooth." }
},
"mra-neck-w": { alert: MRWAIT,
  value: "low", rphase: 3, when: "Day 2 · 14:20", ev: ["t_nodiss"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: MR angiography of the neck with gadolinium, aortic arch to skull base.\nFINDINGS: Aortic arch, both carotid and both vertebral arteries normal. No narrowing, no flap.\nIMPRESSION: Normal neck arteries." },
  interp: { here: "Normal, as on the CT angiogram. The answer is above the neck." }
},
"mrv": { alert: MRWAIT,
  value: "low", rphase: 3, when: "Day 2 · 14:25", ev: ["t_veins"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: MR venography without contrast (time of flight).\nFINDINGS: Sagittal, transverse, sigmoid and straight sinuses open. The left transverse sinus is smaller than the right, a common variant. No clot on the T1 and susceptibility images.\nIMPRESSION: No venous thrombosis." },
  interp: { here: "Her discs are flat, she takes no estrogen, and the CT angiogram showed the sinuses full. A clot in a vein is off the list without this scan." }
},
"mrv-w": { alert: MRWAIT,
  value: "low", rphase: 3, when: "Day 2 · 14:25", ev: ["t_veins"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: MR venography with gadolinium.\nFINDINGS: All dural sinuses, deep veins and cortical veins fill. No filling defect.\nIMPRESSION: No venous thrombosis." },
  interp: { here: "Normal, as on the CT angiogram." }
},
"vwmri": { alert: MRWAIT,
  value: "low", rphase: 3, when: "Day 2 · 15:20", abn: true, ev: ["t_cta"],
  result: { byPhase: MRLATE, text: "TECHNIQUE: High-resolution black-blood MRI of the arteries at the skull base before and after gadolinium.\nFINDINGS:\n- 7 mm aneurysm at the origin of the right posterior communicating artery. The wall of the dome enhances, most of all at the bleb.\n- No enhancement of the walls of the other arteries. No beading.\nIMPRESSION: Aneurysm of the right posterior communicating artery with enhancement of its wall. No sign of inflamed arteries." },
  interp: { here: "Enhancement of the wall is under study as a sign that an aneurysm is unstable. She already carries better signs: a third nerve palsy and a thunderclap. The scan would have pushed the angiography suite back by an hour." }
},
"mrp": slowFlow("An MRI takes an hour to arrange, and nobody can look at her while it runs. CT perfusion takes five minutes."),
"asl": slowFlow("Arterial spin labeling needs six still minutes in a magnet and gives a weak signal."),
"spect-perf": slowFlow("The tracer is injected and photographed hours later. Questions about her blood flow are about the next hour."),

/* ================= angiography, Doppler, ultrasound */
"angio-brain": { repeat: "ia-vaso", syn: "catheter angiogram catheter angiogram of the brain conventional angiogram invasive angiogram",
  value: "core", rphase: 3, when: "Day 2 · 17:35", ...read1("dsa"), ev: ["t_dsa"],
  result: { ...see("dsa"), ...pics("k_dsa"), text: "TECHNIQUE: Catheter angiography under general anesthesia through the right radial artery, sheath in at 17:10. Selective injections of both internal carotid and both vertebral arteries, 3D rotational run of the right carotid.\nCOMPARISON: CT angiography of 12:14.\nFINDINGS:\n- Right internal carotid artery: aneurysm of 7.1 × 5.8 mm at the origin of the posterior communicating artery, neck 4.0 mm, a bleb of 1.5 mm on its back wall. It points backward, outward and down.\n- The right posterior communicating artery is open and leaves beside the neck; the right posterior cerebral artery fills from the vertebral side.\n- Left internal carotid and both vertebral arteries: no aneurysm.\n- No narrowing of any brain artery. Veins normal and symmetric.\nIMPRESSION:\n- Aneurysm of the right posterior communicating artery, suited to balloon-assisted coiling, done in the same session.\n- No second aneurysm." },
  interp: {
    read: "A catheter puts contrast into one artery at a time and films it at several pictures a second. No other test shows flow, the neck of an aneurysm and the small arteries at once.",
    here: "It confirms the CT angiogram, finds no second aneurysm, and it is the way in: the coils go through the same catheter, under the same anesthesia. Ordered in the emergency department it would have had to wait for the team that treats."
  }
},
"angio-spine": { name: "Spinal cord angiography, by catheter", syn: "spinal angiogram spine arteries cord dural fistula",
  value: "low", alert: { level: "caution", text: "Neurointervention: this one is for the arteries of the spinal cord. Do you mean the catheter angiogram of the brain?" },
  result: nd("Nothing in her legs, her bladder or her back points to the spinal cord."), interp: { here: "It costs as much as a small operation and answers a question nobody has." }
},
"venogram": {
  value: "low", rphase: 3, when: "Day 2 · 17:35", result: { text: "TECHNIQUE: Venous phase of the catheter angiogram.\nFINDINGS: Superior sagittal, transverse, sigmoid and straight sinuses and the deep veins fill at the normal time.\nIMPRESSION: No venous thrombosis, no pressure measurement needed." },
  interp: { here: "The venous phase of the angiogram had it for free. A separate catheter into the veins answers a question nobody has." }
},
"tcd": { when: "first on day 3 · 08:00, then every morning",
  value: "core", rphase: 3, abn: false, repeat: "A new value every morning at 08:00: see Flowsheets, Transcranial Doppler, and the ICU notes.",
  result: Object.assign(tcdTo(16), { byPhase: { 3: tcdTo(3), 4: tcdTo(4), 5: tcdTo(7), 6: tcdTo(8) } }),
  interp: {
    read: "Ultrasound through the thin bone at the temple measures how fast blood runs in the middle cerebral artery. The ratio compares it with the carotid in the neck: a fast heart raises both, a narrow brain artery only the first.",
    means: "For delayed ischemia, Doppler signs of narrowing had a sensitivity of 90% (95% CI 77 to 96%) and a specificity of 71% (51 to 84%)[@Kumar2016]. For narrowing on angiography: 76% and 77%; the ratio alone 82% and 88%[@Fujimoto2026].",
    pre: { here: "One value says little. Compare it with her own first day, with the other side, and with the artery in the neck. Then compare it with her." }, here: "Day 3 was her baseline: 68 cm/s, ratio 1.8. The right side then rose by about 27 cm/s a day and passed 120 on day 7, with the left side flat, two days before her arm drifted. A number is a reason to look harder, not to raise the blood pressure."
  }
},
"tcd-bubble": { value: "low", rphase: 3, when: "Day 3 · 11:00", result: nd("No clot is suspected, so a hole in the heart has nothing to explain."), interp: { here: "A test for a clot that crosses the heart. Her symptom is a nerve under pressure." } },
"carotid": {
  value: "low", rphase: 3, when: "Day 2 · 13:40", result: { text: "FINDINGS: Both carotid bifurcations without plaque. Velocities normal and symmetric. Both vertebral arteries with forward flow.\nIMPRESSION: Normal carotid duplex." },
  interp: { here: "Ultrasound of the neck ends at the jaw. The artery that matters is inside the skull." }
},
"us-temporal": {
  value: "low", rphase: 3, when: "Day 2 · 15:00", ev: ["t_tanl"], result: { text: "FINDINGS: Both superficial temporal arteries and their branches with normal walls, no dark halo, no narrowing.\nIMPRESSION: No sign of giant cell arteritis." },
  interp: { here: "Giant cell arteritis is a disease of people over 50. Her arteries are soft and painless, and her ESR is 14." }
},
"bx-ta": {
  value: "low", result: nd("She is 46, and her temporal arteries are soft and painless. There is nothing to biopsy."),
  interp: { here: "A biopsy is worth it when the blood tests and the arteries point there. Here neither does." }
},
"us-dvt": {
  value: "low", result: { text: "FINDINGS: Common femoral, femoral, popliteal and calf veins of both legs compress fully.\nIMPRESSION: No deep vein thrombosis in either leg." },
  interp: { here: "No swelling, no pain, two calves of 35 cm: the legs had given no reason to look." }
},
"us-renal": {
  value: "low", result: { text: "FINDINGS: Right kidney 10.8 cm, left kidney 11.0 cm. No cysts, no stones, no swelling.\nIMPRESSION: Normal kidneys." },
  interp: { pre: { means: "It shows size, cysts, stones and a blocked outflow.", here: "Normal. Her creatinine and her soft abdomen had said so." }, here: "Kidneys full of cysts would have pointed to polycystic kidney disease, which runs in families together with brain aneurysms. Her abdomen was soft and her creatinine normal, and the family trail leads to her mother's brain, not to the kidneys." }
},
/* ================= heart and lungs */
"ecg": {
  value: "core", rphase: 2, when: "Day 2 · 12:42", look: true, ev: ["t_ecg"],
  result: { rows: [
      ["Rhythm", "Sinus rhythm, 92/min", "60–100"], ["PR interval", "148 ms", "120–200"], ["QRS duration", "88 ms", "Below 120"], ["QT", "392 ms", ""], ["QTc (Bazett)", "486 ms", "Below 460 (women)", "H"],
      ["T waves", "Inverted in V2 to V4, deep and even, up to 6 mm", "Upright", "A"], ["ST segments", "No elevation, no depression", "Flat"], ["Q waves", "None", "None"]
    ], text: "IMPRESSION: Sinus rhythm. Deep symmetric T-wave inversion V2 to V4 with a long QT interval. Compare with the clinical picture: heart muscle under stress or ischemia. No earlier tracing.",
    trace: { type: "ecg", opts: { rhythm: "sinus", rate: 92, pr: 148, qrs: 88, qtc: 486, T: { V2: -0.4, V3: -0.6, V4: -0.5 } } } },
  interp: {
    read: "Start with rate and rhythm, then the QT corrected for the rate. T waves that point down deep and even in several neighboring leads mean that the heart muscle recovers in the wrong order.",
    means: "After a bleed around the brain, changes like these go with weak movement of the ventricle and with a worse outcome (adjusted relative risk 1.8, 95% CI 1.1 to 3.0, for more than slight weakness)[@vanderBilt2014].",
    pre: { means: "Deep, even T-wave inversion can come from a narrowed coronary artery, and from a brain that has just been injured: a surge of stress hormones strains the heart. The rest of the patient tells which." },
    here: "She has no chest pain, no ST elevation and no Q waves, and her trouble began in the head. The QTc of 486 ms rules out more metoclopramide and ondansetron now. Next: a troponin and a look at the heart itself, before anyone thins her blood."
  }
},
"ecg-90": {
  value: "low", minPhase: 7, rphase: 7, when: "Day 90 · 09:20", abn: false,
  result: { rows: [["Rhythm", "Sinus rhythm, 70/min", "60–100"], ["QT", "392 ms", ""], ["QTc (Bazett)", "424 ms", "Below 460 (women)"], ["T waves", "Upright in V2 to V6", "Upright"]], trace: { type: "ecg", opts: { rhythm: "sinus", rate: 70, pr: 150, qrs: 88, qtc: 424 } } },
  interp: { here: "Normal. The heart never was the disease." }
},
"ecg-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 06:10", abn: true,
  result: { rows: [["Rhythm", "Sinus rhythm, 94/min", "60–100"], ["QT", "366 ms", ""], ["QTc (Bazett)", "458 ms", "Below 460 (women)"], ["T waves", "Shallow inversion in V2 to V4, up to 2 mm", "Upright", "A"], ["ST segments", "No elevation, no depression", "Flat"]], trace: { type: "ecg", opts: { rhythm: "sinus", rate: 94, pr: 146, qrs: 88, qtc: 458, T: { V2: -0.1, V3: -0.2, V4: -0.15 } } } },
  interp: { here: "On its way back to normal: the QTc was 486 ms on day 2. No sign of a heart in trouble before a drug that makes it work harder." }
},
"trop": { syn: "cardiac enzymes heart enzymes",
  value: "core", rphase: 3, when: "Day 2 · 13:25", ev: ["t_trop"],
  result: { rows: [["hs-Troponin T, 12:45", "62 ng/L", "Up to 10 (women)", "H"]] },
  interp: {
    means: "Troponin measures damage to heart muscle, not its cause. After a bleed around the brain, a higher peak goes with weaker movement of the left ventricle (odds ratio 1.3 per quintile, 95% CI 1.0 to 1.7) and with delayed ischemia (1.3, 1.07 to 1.7)[@Naidech2005b].",
    here: "Raised. One value says that heart muscle is hurt, not why. A blocked coronary artery makes the next value climb, so measure again after three hours, look at the heart, and give no heparin until then."
  }
},
"trop-2": {
  value: "reasonable", minPhase: 3, rphase: 3, when: "Day 2 · 16:30",
  result: { rows: [["hs-Troponin T, day 2 15:45", "58 ng/L (62 three hours before)", "Up to 10 (women)", "H"], ["hs-Troponin T, day 3 06:00", "34 ng/L", "Up to 10 (women)", "H"]] },
  interp: { here: "Flat over three hours and falling by morning: strain, not a growing heart attack. Together with the echo it closes the question of heparin." }
},
"bnp": {
  value: "low", rphase: 3, when: "Day 2 · 13:25", result: { rows: [["NT-proBNP", "1,180 pg/mL", "Below 125", "H"]] },
  interp: { here: "High, as expected when the heart is strained. The lungs are clear and the echo says how strained, so the number changes nothing." }
},
"tte": { syn: "heart ultrasound ultrasound of the heart", repeat: TTEREP,
  value: "core", rphase: 3, when: "Day 2 · 15:10", ev: ["t_echo"],
  result: { rows: [["Ejection fraction", "45%", "50% or higher", "L"], ["Wall motion", "Middle third weak all the way around; base and apex normal", "Even", "A"]], text: "TECHNIQUE: Transthoracic echocardiogram at the bedside in the neuro ICU, good windows, agitated saline injected once.\nFINDINGS:\n- Left ventricle: normal size and wall thickness. The middle third of all walls moves weakly; the base and the apex move normally. The pattern crosses the territories of all three coronary arteries. Ejection fraction 45%. No clot.\n- Right ventricle normal. No significant valve disease. No fluid around the heart.\n- No bubbles cross to the left side.\nIMPRESSION: Mid-ventricular weakness with an ejection fraction of 45%, in no coronary territory. Stress cardiomyopathy is likely. Repeat in about a week, and earlier before any drug that raises blood pressure." },
  interp: {
    means: "In 173 people with a bleed around the brain, echocardiograms on three days showed that weakness of the ventricle is common early and recovers[@Banki2006].",
    pre: { here: "The pattern settles the question of the T waves: a middle ring that crosses three coronary arteries is stress, not a blocked artery. It also tells the anesthetist to go slowly." }, here: "The pattern settles the question of the T waves: a middle ring that crosses three coronary arteries is stress, not a blocked artery. Anesthesia plans a slow induction because of it, and the balloon in the angiography suite spares her two antiplatelet drugs."
  }
},
"tte-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 07:25", abn: false,
  result: { rows: [["Ejection fraction", "60%", "50% or higher"], ["Wall motion", "Even in every segment", "Even"]], text: "TECHNIQUE: Transthoracic echocardiogram at the bedside, with norepinephrine running.\nCOMPARISON: Day 2.\nIMPRESSION: Normal. The weakness of the middle of the ventricle has gone; the ejection fraction was 45%." },
  interp: { here: "A stunned heart recovers within days to weeks. It matters this morning: a drug that raises the pressure asks more of the heart, and hers can give it." }
},
"tee": { value: "low", rphase: 3, when: "Day 2 · 16:00", result: nd("The pictures through the chest wall were good, and a probe down the throat of a person who must not cough or strain today needs a better reason."), interp: { here: "It looks for clots, vegetations and holes. None of them would explain a droopy lid." } },
"holter": { value: "low", rphase: 3, when: "Day 3", result: nd("The ICU monitor records every beat."), interp: { here: "For rhythm problems at home. In a monitored bed it adds nothing." } },
"ltm": { value: "low", rphase: 3, when: "Day 3", result: nd("The ICU monitor records every beat."), interp: { here: "A patch looks for atrial fibrillation over weeks. No stroke, no palpitations, sinus rhythm throughout." } },
"ilr": { value: "low", result: nd("There is no unexplained stroke for which a recorder under the skin would look."), interp: { here: "The question belongs to a stroke without a cause." } },
"mri-cardiac": { value: "low", result: nd("The echocardiogram says how strongly the heart pumps, at the bedside. A magnet for an hour would add nothing that changes the plan."), interp: { here: "It can tell a scar from a stunned muscle, weeks later. A stunned heart has recovered by then." } },
"cor-angio": { early: "She has no chest pain. Start with an ECG.",
  value: "harm", rphase: 3, when: "Day 2 · 14:05",
  alert: { level: "stop", text: "Cardiology: she has no chest pain. The catheter laboratory gives heparin, often with two antiplatelet drugs. What do the ECG and an echo show, and what could heparin do inside her head?" },
  result: { text: "COURSE: Taken to the door of the catheter laboratory at 14:05, then turned back: the team compared the CT angiogram with the ECG and called cardiology. No heparin had been given.\nIMPRESSION: Not done. An echo at 15:10 showed a pattern that fits no coronary artery." },
  interp: { here: "The most expensive way to ask a question that an echo answers, and the most dangerous: the medicines for it are the ones she must not have before the aneurysm is closed." }
},
"cxr-port": {
  value: "reasonable", rphase: 3, when: "Day 2 · 14:50", result: { text: "FINDINGS: Lungs clear, no fluid. Heart of normal size. Arterial line and monitor leads only.\nIMPRESSION: Normal chest." },
  interp: { here: "Fair before a general anesthetic in a person whose heart is weak: fluid in the lungs would have delayed it." }
},
"cta-chest": { name: "CT angiography, chest, for a clot in the lung", syn: "ctpa pe protocol pulmonary embolism ct pulmonary angiogram", early: "Her oxygen is 97 to 98% on room air, she breathes calmly, and her calves are soft. Which finding points to a clot in the lung?",
  value: "low", rphase: 5, when: "Day 7 · 08:40", result: { text: "TECHNIQUE: CT pulmonary angiography, 70 mL of contrast.\nFINDINGS: Pulmonary arteries fill to the smallest branches. Lungs clear.\nIMPRESSION: No pulmonary embolism." },
  interp: { pre: { here: "Ordered for a heart rate of 104. She breathed calmly, with a saturation of 98%. Ask what else makes a heart run." }, here: "Ordered for a heart rate of 104. The scale by the bed had the answer: 3 kg lost in three days. She breathed calmly with 98% saturation, and the contrast cost her kidneys some of the fluid they had just lost." }
},

/* ================= blood */
"cmp": {
  value: "low", rphase: 2, when: "Day 2 · 12:20", ev: ["t_na", "t_cbc"], result: { rows: V.bmp.concat(V.lft) },
  interp: { here: "The metabolic panel was back at 10:34. The liver tests added to it are normal and nobody was asking about the liver." }
},
"lft": { value: "low", rphase: 2, when: "Day 2 · 12:20", result: { rows: V.lft }, interp: { here: "Normal. A liver that works matters for several of the drugs she may need." } },
"plt-fn": { syn: "platelet function test aspirin effect aspirin response", repeat: "Not repeated. No treatment hangs on it, and new platelets take over day by day.",
  value: "low", rphase: 3, when: "Day 2 · 13:50",
  result: { rows: [["Aspirin reaction units", "480 ARU", "≥ 550: no aspirin effect", "L"], ["P2Y12 reaction units", "246 PRU", "180–376 without a P2Y12 inhibitor"]], byPhase: {
    4: { when: "Day 4 · 07:50", rows: pad([["Aspirin reaction units", "538 ARU", "≥ 550: no aspirin effect", "L"], ["P2Y12 reaction units", "244 PRU", "180–376 without a P2Y12 inhibitor"]]) },
    5: { when: "Day 7 · 08:00", rows: pad([["Aspirin reaction units", "604 ARU", "≥ 550: no aspirin effect"], ["P2Y12 reaction units", "249 PRU", "180–376 without a P2Y12 inhibitor"]]) },
    6: { when: "Day 9 · 07:40", rows: pad([["Aspirin reaction units", "616 ARU", "≥ 550: no aspirin effect"], ["P2Y12 reaction units", "246 PRU", "180–376 without a P2Y12 inhibitor"]]) } } },
  interp: { here: "480 is below the cut-off of 550: the 500 mg of aspirin in the two caplets of Wednesday noon still holds her platelets back, and the blood count cannot show it. The question “what is in the headache tablet?” gives the same answer for nothing. Nobody gives platelets for it. It goes into the call to neurointervention.",
    byPhase: Object.fromEntries([4, 5, 6].map(k => [k, { here: "Aspirin lasts as long as the platelets it has touched. In volunteers every platelet function test was normal again within 6 days of the last dose[@Cahill2005]. Hers was taken on Wednesday at 12:30." }])) }
},
"type-screen": {
  value: "core", rphase: 3, when: "Day 2 · 13:10", result: { rows: [["ABO and Rh", "O positive"], ["Antibody screen", "Negative", "Negative"]] },
  interp: { here: "Cheap insurance before any procedure on a vessel in the head: the blood is matched before it is needed." }
},
"mg": {
  value: "reasonable", rphase: 3, when: "Day 2 · 13:25", result: { rows: [["Magnesium", "1.8 mg/dL", "1.7–2.4"]] },
  interp: { here: "In range, and low for a heart with a QTc of 486 ms. The aim is 2.0 or higher. It is given for the rhythm; as a drug against narrowing of the arteries it failed[@DorhoutMees2012]." }
},
"na-serial": { when: "every 12 hours from day 2", syn: "serum sodium level twice daily every 12 hours serial check daily sodium labs",
  value: "core", rphase: 3, abn: false, repeat: "The next values are in Flowsheets: sodium, fluids and weight.",
  result: Object.assign(naTo(7), { byPhase: { 3: naTo(3), 4: naTo(4), 5: naTo(5), 6: naTo(6) } }),
  interp: {
    means: "Sodium fell below 135 mmol/L in 34% of 208 people after an aneurysm bled, and in them delayed ischemia was twice as frequent (24% against 12%, p = 0.045)[@Hasan1990]. That is an association, not proof that the low sodium caused it.",
    pre: { here: "Read the column from top to bottom, together with the weight, the urine and the pulse. One value is a number, four are a direction." }, here: "It slid for three days before anyone treated it: 136, 134, 131, 128. Read it with the weight, which fell from 64.4 to 61.3 kg in the same days. Falling together, they mean that salt and water are leaving. After saline and salt it rose by 5 in 24 hours, safely under the limit of 10."
  }
},
"osm-serum": {
  value: "core", abn: false, repeat: "osm-7", result: { rows: [["Osmolality, serum", "285 mOsm/kg", "275–295"]], byPhase: { 5: { rows: pad(V.osm7) }, 6: { rows: pad([["Osmolality, serum", "281 mOsm/kg", "275–295"]]) } } },
  interp: { pre: { here: "It tells whether a low sodium is real, or made by high sugar or fat in the blood. It does not say where the salt went." }, here: "Low on day 7, so the low sodium was real and not made by high sugar or fat in the blood. It does not say where the salt went." }
},
"osm-7": { value: "core", minPhase: 5, rphase: 5, when: "Day 7 · 06:00", result: { rows: V.osm7 }, interp: { here: "Low, so the low sodium is real and not made by high sugar or fat in the blood. It does not say where the salt went." } },
"urine-lytes": {
  value: "core", abn: false, repeat: "urine-7", result: { rows: [["Sodium, urine", "86 mmol/L", "Follows what she eats and drinks"], ["Osmolality, urine", "512 mOsm/kg", "50 to 1,200"]], byPhase: { 5: { rows: pad(V.urine7) }, 6: { rows: pad([["Sodium, urine", "118 mmol/L", "Below 30 when the body saves salt", "H"], ["Osmolality, urine", "534 mOsm/kg", "50 to 1,200"]]) } } },
  interp: {
    means: "Concentrated, salty urine with a low blood sodium has two causes. In SIADH the body holds water and dilutes the salt. In cerebral salt wasting the kidney throws salt out and water follows. The laboratory cannot tell them apart. Volume can.",
    pre: { here: "Read it beside the scale, the pulse and the urine jug." }, here: "She had lost 3 kg, her pulse was 104, her blood pressure 112/66, and she passed 4.3 liters of urine the day before. That is a person losing salt and water: give both back. The night order treated her as if she were holding water."
  }
},
"urine-7": { value: "core", minPhase: 5, rphase: 5, when: "Day 7 · 06:30", result: { rows: V.urine7 }, interp: { means: "Concentrated, salty urine with a low blood sodium has two causes. In SIADH the body holds water and dilutes the salt. In cerebral salt wasting the kidney throws salt out and water follows. The laboratory cannot tell them apart. Volume can.", here: "Read it beside the scale, the pulse and the urine jug." } },
"uric": {
  value: "low", result: { rows: [["Uric acid", "4.1 mg/dL", "2.4–6.0"]], byPhase: { 5: { rows: pad([["Uric acid", "2.8 mg/dL", "2.4–6.0"]]) }, 6: { rows: pad([["Uric acid", "2.9 mg/dL", "2.4–6.0"]]) } } },
  interp: { here: "Low in SIADH and in salt wasting alike at the start. It does not help with the decision." }
},
"cortisol": {
  value: "reasonable", result: { rows: [["Cortisol, at noon", "24 µg/dL", "Varies through the day"]], byPhase: { 4: { rows: pad([["Cortisol, morning", "26 µg/dL", "6–23", "H"]]) }, 5: { rows: pad([["Cortisol, morning", "21 µg/dL", "6–23"]]) }, 6: { rows: pad([["Cortisol, morning", "22 µg/dL", "6–23"]]) }, 7: { rows: pad([["Cortisol, morning", "14 µg/dL", "6–23"]]) } } },
  interp: { here: "High in the range, as expected in illness. A failing adrenal or pituitary gland, a cause of a low sodium that must not be missed, would show a low value." }
},
"tsh": {
  value: "low", result: { rows: [["TSH", "1.6 mIU/L", "0.45–4.50"]] },
  interp: { here: "Normal. An underactive thyroid lowers sodium slowly, over months, never over a few days." }
},
"a1c": {
  value: "low", rphase: 2, when: "Day 2 · 12:20", ev: ["h_nodm"], result: { rows: [["Hemoglobin A1c", "5.4%", "Below 5.7"]] },
  interp: { here: "The same as in November. Diabetes can stop a third nerve from inside, but then the difference between the pupils is usually 1 mm or less[@Jacobson1998]. Hers is 2 mm in room light and grows." }
},
"cbc-7": {
  value: "reasonable", minPhase: 5, rphase: 5, when: "Day 7 · 06:00",
  result: { rows: [["WBC", "10.4 ×10³/µL", "4.0–10.5"], ["Hemoglobin", "12.9 g/dL (day 5: 11.8)", "12.0–15.5"], ["Hematocrit", "38.4% (day 5: 35.1%)", "36–46"], ["Platelets", "262 ×10³/µL", "150–400"]] },
  interp: { here: "Every value is normal, and the change is the finding: nobody gave her blood, and the hematocrit went from 35 to 38% in two days. The same red cells swim in less water." }
},
"cbc-4": {
  value: "reasonable", minPhase: 4, rphase: 4, when: "Day 4 · 06:25",
  result: { rows: [["WBC", "10.2 ×10³/µL", "4.0–10.5"], ["Hemoglobin", "12.1 g/dL", "12.0–15.5"], ["Hematocrit", "36.1%", "36–46"], ["Platelets", "241 ×10³/µL", "150–400"], ["INR", "1.0", "0.9–1.1"]] },
  interp: { here: "Good to have before anybody drills. It does not explain why she is hard to wake." }
},
"bmp-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 05:50",
  result: { rows: [["Sodium", "135 mmol/L", "135–145"], ["Potassium", "3.5 mmol/L", "3.5–5.1"], ["Chloride", "101 mmol/L", "98–107"], ["CO₂", "25 mmol/L", "22–29"], ["BUN", "12 mg/dL", "7–20"], ["Creatinine", "0.64 mg/dL", "0.50–1.00"], ["Glucose", "114 mg/dL", "70–99 (fasting)", "H"]] },
  interp: { here: "Neither the sodium nor the sugar explains a weak arm and a lost left side. The creatinine allows contrast." }
},
"bmp-7": {
  value: "core", minPhase: 5, rphase: 5, when: "Day 7 · 06:00",
  result: { rows: [["Sodium", "128 mmol/L", "135–145", "L"], ["Potassium", "3.6 mmol/L", "3.5–5.1"], ["Chloride", "94 mmol/L", "98–107", "L"], ["CO₂", "24 mmol/L", "22–29"], ["BUN", "19 mg/dL", "7–20"], ["Creatinine", "0.78 mg/dL", "0.50–1.00"], ["Glucose", "112 mg/dL", "70–99 (fasting)", "H"]] },
  interp: { here: "The sodium fell by 10 in five days. The BUN went from 14 to 19 in the same days." }
},
"bmp-4": {
  value: "core", minPhase: 4, rphase: 4, when: "Day 4 · 06:20",
  result: { rows: [["Sodium", "136 mmol/L", "135–145"], ["Potassium", "4.1 mmol/L", "3.5–5.1"], ["Chloride", "102 mmol/L", "98–107"], ["CO₂", "24 mmol/L", "22–29"], ["BUN", "13 mg/dL", "7–20"], ["Creatinine", "0.68 mg/dL", "0.50–1.00"], ["Glucose", "124 mg/dL", "70–99 (fasting)", "H"]] },
  interp: { here: "A sodium of 136 and a glucose of 124 do not make anybody hard to wake. One of the five suspects is off the list." }
},
"lipid": {
  value: "low", rphase: 3, when: "Day 3 · 06:00", result: { rows: [["Total cholesterol", "196 mg/dL", "Below 200"], ["LDL cholesterol", "118 mg/dL", "Below 130"], ["HDL cholesterol", "52 mg/dL", "Above 50"], ["Triglycerides", "130 mg/dL", "Below 150"]] },
  interp: { here: "A question for her own doctor in the summer. A statin does nothing for the brain here: in 803 people simvastatin did not shift disability (common odds ratio 0.97, 95% CI 0.75 to 1.25)[@Kirkpatrick2014]." }
},
"esr": {
  value: "low", rphase: 2, when: "Day 2 · 12:25", ev: ["t_esrnl"], result: { rows: [["ESR", "14 mm/h", "Below 30"]] },
  interp: { here: "Normal. Giant cell arteritis and inflammation of the brain arteries are off the list at 46 with soft temporal arteries and a normal ESR." }
},
"crp": {
  value: "low", rphase: 2, when: "Day 2 · 12:25", ev: ["t_esrnl"], result: { rows: [["CRP", "0.6 mg/dL", "Below 1.0"]] },
  interp: { here: "Normal, like the white count. No fever, no meningitis." }
},
"co-ox": {
  value: "low", rphase: 2, when: "Day 2 · 12:20", ev: ["t_conl"], result: { rows: [["Carboxyhemoglobin", "3.8%", "Below 1.5 (smokers below 9)"], ["Methemoglobin", "0.6%", "Below 1.5"]] },
  interp: { here: "A smoker's value. Carbon monoxide gives a dull headache in everyone in the house at once, and everyone else, cat included, was well." }
},
"uds": {
  value: "low", rphase: 2, when: "Day 2 · 12:40", ev: ["h_novaso"], result: { rows: [["Amphetamines", "Negative", "Negative"], ["Cocaine metabolite", "Negative", "Negative"], ["Cannabinoids", "Negative", "Negative"], ["Opiates", "Negative", "Negative"], ["Benzodiazepines", "Negative", "Negative"]] },
  interp: { here: "Cocaine and amphetamines clamp arteries and raise the pressure in seconds. She told you no, and her husband laughed as she said he would. Ask first, test only when the answer would change something." }
},
"metaneph": {
  value: "low", rphase: 5, when: "Day 6 · 15:00", ev: ["t_metanl"], result: { rows: [["Metanephrine, plasma", "0.31 nmol/L", "Below 0.50"], ["Normetanephrine, plasma", "0.71 nmol/L", "Below 0.90"]] },
  interp: { here: "Normal. An adrenal tumor announces itself in attacks: sweating, a racing heart, a pounding head, again and again. She had one blow." }
},
"covid": {
  value: "low", rphase: 2, when: "Day 2 · 12:40", result: { rows: [["SARS-CoV-2 PCR", "Not detected", "Not detected"]] },
  interp: { here: "Rohan brought a cold home; she did not catch it. A swab does not explain a headache that arrives in a second." }
},
"bcx": {
  value: "low", rphase: 4, result: { rows: [["Blood cultures, two sets", "No growth at 48 h", "No growth"]] },
  interp: { here: "No temperature above 38 °C and a normal white count: the bottles had little to find. A temperature a little up is common in the second week; look before you culture." }
},
/* ================= spinal fluid: the puncture (own counts) and the drain on day 4 */
"lp": {
  value: "timing", rphase: 2,
  early: "The tray is ready, and the idea is right: after a normal CT at hour 40 a lumbar puncture is the next step, if the examination is normal as well. Finish your own examination first, all of it. If you find nothing, order this again. If you find a sign, ask what it points to and picture that.",
  result: Object.assign(nd("Neurology's plan puts the arteries first, because her right eye points to one. If the angiogram is normal, the puncture is next, the same afternoon."), { byPhase: not("done", {
    3: "The aneurysm is the answer. Yellow fluid would add nothing, clear fluid would convince nobody, and fluid let out below while the aneurysm is open carries a risk of its own.",
    4: "She is hard to wake and nobody knows why. A CT first: a needle in the back is not for a person whose ventricles nobody has seen today.",
    5: "The drain in her head gives a sample any morning, without a needle.",
    6: "The drain in her head gives a sample any morning, without a needle.",
    7: "There is no question left that spinal fluid would answer." }) }),
  interp: {
    read: "Compare the first and the last tube, then spin one and look at the fluid above the red cells. Blood from the needle thins out from tube to tube and leaves the fluid clear.",
    means: "In 1,739 people with a sudden headache and a normal examination, fewer than 2,000 red cells per µL in the last tube and colorless fluid excluded a bleed from an aneurysm (sensitivity 100%, 95% CI 74.7 to 100; only 15 had one)[@Perry2015]. The yellow color needs time: every one of 111 people with a proven bleed had it from 12 hours to 2 weeks after[@Vermeulen1989].",
    pre: { means: "Blood that the needle brought in falls from tube to tube, and the fluid above it is clear. Blood that was there before does neither, and after some hours the fluid turns yellow.", here: "Ask first what the answer would change. A picture of the arteries can show what presses on a nerve; spinal fluid cannot." },
    here: "It would have shown about 8,000 red cells in the first tube and in the last, and yellow fluid. The guideline asks for a lumbar puncture after a normal CT when the scan comes late or a deficit is new[@Hoh2023]. This team went to the arteries first because the deficit was a third nerve palsy: only a picture shows what is leaning on the nerve. Done first, the puncture would have cost about 70 minutes before the same scan. Had the arteries been normal, it would have been next, the same afternoon."
  }
},
"lp-fluoro": {
  value: "low", result: nd("Her back is easy to find. X-ray guidance is for a back that is not."),
  interp: { here: "First decide whether she needs a needle at all, then how to guide it." }
},
"lp-lvp": {
  value: "low", result: nd("A test for people who have walked badly for months because of too much fluid. She walked in from the car, steady."),
  interp: { here: "Taking out a lot of fluid at once is the last thing to do in a head whose arteries nobody has seen." }
},
"csf-cells": { early: "There is no fluid to test. Nobody has put a needle in.",
  value: "reasonable", rphase: 4, when: "Day 4 · 14:10",
  result: { rows: [["Sample", "From the ventricular drain, day 4 · 08:20"], ["White cells", "14 /µL", "0–5", "H"], ["Red cells", "2,900 /µL", "0", "H"], ["Color", "Yellow, clear", "Colorless", "A"]] },
  interp: { here: "Fluid from the drain, two days after the scan. The red cells are fewer than in a fresh bleed because they have had four days to fall apart. The white cells come with the blood, about one for every 700 to 1,000 red ones[@Kannarkat2022], and a few more here from irritation." }
},
"csf-prot": { early: "There is no fluid to test. Nobody has put a needle in.",
  value: "reasonable", rphase: 4, when: "Day 4 · 14:10", result: { rows: [["Protein, drain fluid", "71 mg/dL", "15–45", "H"]] },
  interp: { here: "Blood brings protein into the fluid. This one says nothing on its own." }
},
"csf-glu": { early: "There is no fluid to test. Nobody has put a needle in.",
  value: "low", rphase: 4, when: "Day 4 · 14:10", result: { rows: [["Glucose, drain fluid", "66 mg/dL", "40–70"], ["Glucose, blood, same time", "124 mg/dL", ""]] },
  interp: { here: "Normal compared with the blood. An infected drain would pull it down; this is the baseline before that can happen." }
},
"csf-gram": { early: "There is no fluid to test yet.",
  value: "reasonable", rphase: 5, when: "Day 6 · 14:00", ev: ["t_nobug"], result: { rows: [["Gram stain", "No organisms; few white cells", "No organisms"], ["Culture", "No growth at 2 days", "No growth"]] },
  interp: { here: "The baseline of the drain. After this, no sample without a reason: every opening of the line is a chance for bacteria." }
},
"csf-xantho": { early: "There is no fluid to test. Nobody has put a needle in.",
  value: "core", rphase: 4, when: "Day 4 · 14:10", ev: ["t_xanth"], result: { rows: [["Color after spinning", "Yellow", "Colorless", "A"], ["Absorbance scan", "Bilirubin peak at 450 to 460 nm", "No peak", "A"], ["Oxyhemoglobin peak", "Small, at 413 to 415 nm", "No peak", "A"]] },
  interp: {
    means: "Red cells that break apart in the fluid release hemoglobin, which cells turn into yellow bilirubin over hours. By eye the color is specific (97%, 95% CI 92 to 99%)[@Perry2006]; the absorbance scan finds it even when the eye does not. In 111 proven bleeds it was there in everyone from 12 hours to 2 weeks[@Vermeulen1989].",
    here: "This is the proof the CT on day 2 could not give. The yellow was made in the fluid before the catheter went in, so the blood was there first: the aneurysm had bled on the Tuesday evening."
  }
},
"csf-me": { early: "There is no fluid to test yet.",
  value: "low", rphase: 5, when: "Day 5 · 10:00", ev: ["t_nobug"], result: { rows: [["Meningitis and encephalitis PCR panel, drain fluid", "No bacteria, virus or yeast detected", "Not detected"]] },
  interp: { here: "No fever, no meningitis. The panel cannot tell the cells of a bleed from those of an infection, and it did not need to." }
},
"shunt-tap": { value: "low", result: nd("She has no shunt."), interp: { here: "For people who already have one." } },

/* ================= eyes */
"pupillometry": { syn: "pupillometer", repeat: "Both pupils are measured at every check: see Flowsheets, neuro checks.",
  value: "reasonable", when: "Day 2 · 11:52", abn: true, ev: ["e_aniso"],
  result: { rows: [["Right pupil, size in room light", "5.0 mm"], ["Left pupil, size in room light", "3.0 mm"], ["Difference in size", "2.0 mm", "Below 0.5 mm", "H"], ["Constriction to a flash, right", "9%", "Above 10%", "L"], ["Constriction to a flash, left", "36%", "Above 10%"], ["Pupil index, right", "2.2", "3.0–5.0", "L"], ["Pupil index, left", "4.6", "3.0–5.0"]] },
  interp: { here: "Your penlight said the same: the right pupil is the large one, and it hardly closes. The machine earns its place later, when the same light at the same angle every hour turns “maybe a little bigger” into a number." }
},
"iop": {
  value: "low", when: "Day 2 · 11:55", ev: ["t_iopnl"], result: { rows: [["Pressure, right eye", "15 mm Hg", "10–21"], ["Pressure, left eye", "14 mm Hg", "10–21"]] },
  interp: { here: "Acute glaucoma gives a red, hard eye, a cloudy cornea and a pupil stuck halfway. Her eyes were white and soft." }
},
"dfe": {
  value: "harm", rphase: 2, when: "Day 2 · 12:10", ev: ["e_nopapil", "e_noterson"],
  alert: { level: "caution", text: "Ophthalmology: dilating drops widen both pupils for hours, and in that time nobody can follow them. Have you measured both, and can you do without the drops for a day?" },
  result: { text: "FINDINGS: After tropicamide 1% in both eyes: discs flat with sharp edges on both sides, vessels and retina normal, no hemorrhage on the disc or in front of the retina.\nCOURSE: For about four hours both pupils stayed wide. In that time a growing right pupil would have gone unseen." },
  interp: { here: "The discs were seen without drops, flat and sharp. The drops bought a prettier view and took away the one sign that can warn." }
},
"vf": {
  value: "low", rphase: 3, when: "Day 3 · 15:00", ev: ["e_nobitemp"], result: { text: "TECHNIQUE: Humphrey 24-2, both eyes, right eye with the lid taped up.\nFINDINGS: Reliable. Full fields in both eyes, apart from the edge of the right lid in the upper field before taping.\nIMPRESSION: Full visual fields." },
  interp: { here: "Your red cap had already shown full fields. A bleed into the pituitary gland would have cut the outer halves." }
},
"ocular-motor": {
  value: "reasonable", rphase: 3, when: "Day 3 · 11:30", ev: ["e_ptosis", "e_only3"], abn: true,
  result: { rows: [["Straight ahead", "Right eye out 6 and down 2 prism diopters", "Aligned", "A"], ["Up and to the left", "Double, red image higher and further left", "Single", "A"], ["Right eye: in, up, down", "−1, −1, −0.5", "0", "A"], ["Right eye: out", "0 (full)", "0"], ["Right eye: roll on looking down", "Present: the fourth nerve works", "Present"], ["Left eye", "Full in every direction", "Full"], ["Lids, opening", "8.5 mm right, 10 mm left", "Equal", "A"]] },
  interp: { here: "The bedside examination in numbers, and the baseline for the weeks of recovery. In, up and down are weak together with the lid and the pupil: one nerve, the third, and only that one." }
},
"vng": { early: "She is not dizzy and has no nystagmus. It can wait until she leaves the ICU, if anybody still wants it.",
  value: "low", rphase: 7, when: "Day 16 · 11:00", result: { text: "FINDINGS: Fast eye movements: the right eye arrives late going in and up. No spontaneous or positional nystagmus. Caloric response equal, side difference 8%.\nIMPRESSION: Both inner ears normal. Weakness of the right eye in the pattern of the third nerve." },
  interp: { here: "Both inner ears work. It sees the right eye arriving late, as you did with a finger and a nose." }
},
"oct": { value: "low", rphase: 3, when: "Day 3 · 15:20", ev: ["e_nopapil"], result: { rows: [["Nerve fiber layer, right and left", "96 and 97 µm", "75–107"]], text: "IMPRESSION: Flat discs, normal nerve fiber layer on both sides." }, interp: { here: "It counts fibers of the optic nerve. The nerve in trouble is the third." } },
"onsd": {
  value: "low", abn: false, result: { rows: [["Right eye", "4.8 mm", "Below 5 to 6 mm (cutoffs vary)"], ["Left eye", "4.7 mm", "Below 5 to 6 mm (cutoffs vary)"]], byPhase: { 4: { rows: pad([["Right eye", "5.9 mm", "Below 5 to 6 mm (cutoffs vary)", "H"], ["Left eye", "5.8 mm", "Below 5 to 6 mm (cutoffs vary)", "H"]]) }, 5: { rows: pad([["Right eye", "5.0 mm", "Below 5 to 6 mm (cutoffs vary)"], ["Left eye", "5.0 mm", "Below 5 to 6 mm (cutoffs vary)"]]) }, 6: { rows: pad([["Right eye", "5.1 mm", "Below 5 to 6 mm (cutoffs vary)"], ["Left eye", "5.0 mm", "Below 5 to 6 mm (cutoffs vary)"]]) } } },
  interp: { here: "The sheath around the optic nerve widens when the pressure in the head rises. The cutoffs differ between studies, so it can raise a question and cannot close one. A CT shows the ventricles themselves." }
},
"poc-glucose": {
  value: "reasonable", result: { rows: [["Glucose, fingertip", "101 mg/dL", "70–139 (random)"]], byPhase: { 4: { rows: pad([["Glucose, fingertip", "124 mg/dL", "70–139 (random)"]]) }, 5: { rows: pad([["Glucose, fingertip", "112 mg/dL", "70–139 (random)"]]) }, 6: { rows: pad([["Glucose, fingertip", "114 mg/dL", "70–139 (random)"]]) } } },
  interp: { here: "Thirty seconds, and one cause of a sleepy or a weak person is off the list." }
},
"us-orbit": { value: "low", rphase: 3, when: "Day 2 · 15:30", result: { text: "FINDINGS: Both globes normal. Optic discs flat, no drusen. Optic nerve sheaths 4.8 mm right and 4.7 mm left.\nIMPRESSION: Normal orbital ultrasound." }, interp: { here: "Normal, as the discs were at the bedside." } },

/* ================= EEG and cognition */
"eeg": {
  value: "low", rphase: 3, repeat: "ceeg", result: { text: "TECHNIQUE: 21 electrodes, 25 minutes, awake with short naps.\nFINDINGS: Posterior rhythm of 9 Hz, symmetric, reacts to opening the left eye. No slow waves on one side, no epileptiform discharges.\nIMPRESSION: Normal EEG, awake and drowsy.", trace: { type: "eeg", opts: { pattern: "normal" } }, byPhase: { 4: { text: "TECHNIQUE: 21 electrodes, 25 minutes, lying with eyes closed, woken twice.\nFINDINGS: Waves of 5 to 6 Hz over both sides, no side slower than the other, faster for some seconds after a loud voice. No epileptiform discharges.\nIMPRESSION: Slowing on both sides, as in drowsiness from any cause. No seizure.", trace: null }, 6: { text: "TECHNIQUE: 21 electrodes, 25 minutes, awake.\nFINDINGS: 9 Hz over the left side, slower and weaker over the right, with waves of 4 to 6 Hz there. No epileptiform discharges.\nIMPRESSION: Slowing over the right hemisphere. No seizure.", trace: null } } },
  interp: { here: "No seizure. On day 2 she remembered every second and nobody had seen a shake. An EEG is for a person who is not clear, or whose story has a gap." }
},
"ceeg-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 8 to day 9", abn: true,
  result: { text: "TECHNIQUE: Continuous EEG with trend displays, right and left hemispheres compared.\nFINDINGS:\n- Until day 8 · 20:00: symmetric.\n- From day 8 · 20:00: the alpha rhythm over the right hemisphere loses variability, then power. From 02:00, slower waves on the right.\n- No seizures.\nIMPRESSION: Falling activity over the right hemisphere from the evening of day 8. No seizure." },
  interp: {
    means: "In 103 people with severe bleeds, an EEG alarm came in 96.2% of those who later had delayed ischemia and in 19.6% of those who did not, with a median of 1.9 days before[@Rosenthal2018]. The people in that study were sicker than she was.",
    here: "It would have rung about ten hours before the nurse saw her arm. Practice varies: many units monitor the EEG in severe bleeds only, and rely on hourly examinations and Doppler in someone who can lift both arms."
  }
},
"ceeg": {
  value: "reasonable", rphase: 4, abn: false, early: "For people who cannot be examined. She can: ask her, every hour. Order it again if she becomes slower than her scan explains.",
  result: { text: "TECHNIQUE: Continuous EEG with trend displays, right and left hemispheres compared.\nFINDINGS: Both sides alike, first slow, then with an alpha rhythm once she was awake. No seizures.\nIMPRESSION: Symmetric so far. The trend is read again every morning.", byPhase: { 6: { text: "TECHNIQUE: Continuous EEG with trend displays, started today.\nFINDINGS: Slower waves and less alpha rhythm over the right hemisphere than over the left. No seizures.\nIMPRESSION: Right-sided slowing. No seizure." } } },
  interp: { means: "In 103 people with severe bleeds, an EEG alarm came in 96.2% of those who later had delayed ischemia and in 19.6% of those who did not, with a median of 1.9 days before[@Rosenthal2018].", here: "It excludes silent seizures and watches both halves of the brain between two examinations. Many units keep it for people who cannot lift both arms on request." }
},
"moca": {
  value: "reasonable", rphase: 7, when: "Day 21 and day 90", result: { rows: [["Day 21, total", "22/30", "26 or higher", "L"], ["Day 21, points lost", "Attention, delayed recall"], ["Day 90, total", "27/30", "26 or higher"]] },
  interp: { here: "It names what her husband sees: slower with numbers, and tired by two in the afternoon. After this illness attention and energy are the last to come back, and most people improve over the first year[@Rinkel2011]." }
},
"neuropsych": { early: "Tired people in pain test badly. Ask again at the first clinic visit.",
  value: "timing", rphase: 7, when: "Day 90", result: nd("Booked for month 6 if work is still hard. In the first three months the test measures the illness more than the person."),
  interp: { here: "An accountant who doubts her own sums needs an exact answer, at the right time. At day 90 she scores 27 of 30 on the short test and works half days." }
},

/* ================= procedures */
"coil": { includes: ["angio-brain"],
  value: "core", minPhase: 2, rphase: 3, when: "Day 2 · 17:48 to 18:34", abn: false,
  result: { ...see("dsa"), ...pics("k_dsa"), text: "PROCEDURE: Balloon-assisted coil embolization of an aneurysm of the right posterior communicating artery, general anesthesia, right radial artery, by neurointervention.\nCOURSE:\n- A balloon across the neck, deflated, and a microcatheter over a wire into the sac, its tip short of the bleb.\n- 17:48: first coil, a frame of 7 mm. It holds its shape and stays in the sac when the balloon is let down.\n- 17:50: heparin 3,000 units IV; clotting time 246 seconds at 18:00.\n- Six more platinum coils, each smaller than the last. The balloon was up for less than 4 minutes at a time.\n- 18:34, final pictures: no contrast enters the sac or the bleb; a sliver of the neck still fills (Raymond-Roy class II). Carotid, posterior communicating, middle and anterior cerebral arteries open, no clot.\nRESULT: Aneurysm closed, no complication. Awake at 18:58, third nerve unchanged. Contrast 110 mL, fluoroscopy 38 minutes.\nPLAN: No limit on systolic pressure below 200 mm Hg. Catheter angiogram at 6 months." },
  interp: {
    means: "In 2,143 people suited to both treatments, 23.7% were dependent or dead one year after coiling, 30.6% after clipping[@Molyneux2002]. Coils close less completely: complete closure at 6 years in 48% against 96%, and more treatment needed in 16.4% against 4.6%[@Spetzler2015].",
    here: "Coils fit her: awake, a heart at 45%, and a neck narrow enough to hold a coil with a balloon and without a stent. The price is a small remnant of the neck, which needs watching. The nerve may take months to recover; whether a clip helps it more is still argued[@Nikova2022 @Zhong2019]."
  }
},
"clip": {
  value: "reasonable", minPhase: 2, rphase: 3, when: "Day 2 · 15:50", result: nd("Neurosurgery: we could clip it through a small craniotomy, and we said so. She chose the coils after the neurointerventional team had explained both. We stay on standby tonight."),
  interp: { here: "Both ways are defensible. For the clip: more complete closure, and a pressed nerve freed at once. Against it here: an open skull and a brain pulled aside, in a week in which it will be fragile, and a heart at 45%." }
},
"flow-div": { early: "Neurosurgery and neurointervention decide together, after both have seen her. A flow diverter needs two antiplatelet drugs from the first minute.",
  value: "low", minPhase: 2, rphase: 3, when: "Day 2 · 15:50", alert: { level: "caution", text: "Neurointervention: a flow diverter needs two antiplatelet drugs from the first minute and closes a sac over weeks to months. Who needs that today?" },
  result: nd("Neurointervention: not in the first days after a bleed, with a drain a real possibility this week. It stays an option for the neck remnant later."),
  interp: { here: "Good for wide or fused aneurysms that have not bled. Aspirin and clopidogrel in the same week as a drain into the brain is a trade nobody wants." }
},
"evd": { syn: "ventriculostomy external drain drain the ventricles drain in the head", early: "What would it drain? The ventricles on her CT are of normal size, and she is awake. Order it when a scan shows them growing.",
  value: "core", rphase: 4, when: "Day 4 · 07:50", abn: true, ev: ["t_xanth", "t_hydro"],
  result: { rows: [["Opening pressure", "27 cm H₂O", "10–25", "H"], ["Fluid", "Yellow", "Colorless", "A"], ["Red cells", "2,900 /µL", "0", "H"], ["White cells", "14 /µL", "0–5", "H"], ["Protein", "71 mg/dL", "15–45", "H"], ["Glucose (blood 124)", "66 mg/dL", "40–70"], ["Gram stain and culture", "Negative", "Negative"]],
    text: "BEFORE: At 04:00 slower, at 05:50 hard to wake, GCS 13. CT at 06:45: ventricles larger, 46 mm across the frontal horns, Evans index 0.34 (0.26 on day 2), third ventricle 7 mm, left temporal horn 6 mm (a slit on day 2). No new blood.\nPROCEDURE: Consent by phone from her husband. Cefazolin 2 g. Burr hole at Kocher's point on the right, 11 cm behind the nasion and 3 cm from the midline. One pass, fluid at 5.5 cm, catheter tunneled 5 cm. Opened at 08:05 at a level of 15 cm H₂O above the ear canal.\nAFTER: Opens her eyes to voice at 08:40. CT at 10:30: tip in the right frontal horn, no bleed along it. GCS 15 at 14:00." },
  interp: {
    means: "Ventricles too large within 72 hours of the bleed were found in 34 of 174 people (20%)[@vanGijn1985]. Closing the drain in one step or over days led to the same number of shunts: 63.4% and 62.5%[@Klopfenstein2004].",
    here: "Drowsiness after a bleed around the brain has five common causes: a second bleed, fluid that cannot drain, a seizure, a low sodium, too much opioid. The CT named the second one, and the aneurysm was already closed, so a drain could be opened without fear. The yellow fluid was the proof of the bleed that the CT on day 2 could not give."
  }
},
"lumbar-drain": { early: "Not before the arteries have been seen and made safe. After that it is a fair idea in someone who is awake.",
  value: "reasonable", rphase: 4, when: "Day 4 · 07:10", result: nd("On day 4 her ventricles were large and she was hard to wake. The drain went where the pressure was. A lumbar drain is an idea for day 3 in someone who is awake."),
  interp: { means: "In a randomized trial of 287 people, a lumbar drain after the aneurysm was closed was followed by fewer bad outcomes at 6 months: 32.6% against 44.8% (risk ratio 0.73, 95% CI 0.52 to 0.98)[@Wolf2023].", here: "One good trial, not yet everywhere in practice. In her case the ventricular drain did both jobs: it lowered the pressure and let out the blood." }
},
"icp-monitor": { early: "She is awake, and her examination is the best pressure monitor there is. The question comes back when she cannot be examined.", value: "low", rphase: 4, when: "Day 4 · 07:10", result: nd("A drain measures the pressure and lets fluid out. A probe only measures."), interp: { here: "For a swollen brain with small ventricles. Hers were large." } },
"vp-shunt": { early: "A shunt is for good. That decision waits until a drain has been tried and closed, and the ventricles have shown what they do.",
  value: "timing", rphase: 7, when: "Day 13 · 11:00", result: nd("The drain was closed for 25 hours: pressure never above 14 mm Hg, Evans index 0.28, awake. She does not need one."),
  interp: { here: "Right only for the person whose ventricles grow again every time the drain is closed. Ask her family to watch for slow walking, forgetfulness and wet sheets in the next months; that is how a late need shows." }
},
"etv": { early: "Her ventricles are of normal size, and nothing blocks the way inside.", value: "low", rphase: 4, when: "Day 4 · 07:10", result: nd("Neurosurgery: the fluid is blocked where the brain takes it up, at its surface, not at a narrow point inside. A hole in the floor of the third ventricle would not reach the problem."), interp: { here: "For a blockage inside the ventricles, such as a narrowed aqueduct." } },
"ommaya": { value: "low", result: nd("A port for giving drugs into the ventricle. She needs no drug there."), interp: { here: "For chemotherapy or antibiotics into the fluid." } },
"ia-vaso": { syn: "open the artery open the arteries balloon verapamil into the artery endovascular rescue", early: "For a narrowed artery that starves the brain. Show first that an artery is narrow, and that the brain suffers from it.",
  value: "core", rphase: 6, when: "Day 9 · 08:50 to 10:15", abn: true, ev: ["t_spasm"],
  result: { ...see("dsa2"), ...pics("k_dsa2"), text: "PROCEDURE: Catheter angiography of the right carotid and both vertebral arteries, intra-arterial verapamil and balloon angioplasty, general anesthesia, right femoral artery.\nFINDINGS: Right middle cerebral artery, first segment: narrowed by 60%. Right anterior cerebral artery, first segment: by 50%. Coils unchanged, neck remnant no larger. Left side and back of the brain: no narrowing that matters.\nCOURSE:\n- Heparin 3,000 units IV.\n- Verapamil 15 mg into the right carotid in three parts of 5 mg over 20 minutes. Systolic pressure fell from 156 to 134 mm Hg and came back with norepinephrine.\n- Balloon angioplasty of the end of the carotid and the first segment of the middle cerebral artery: 60% to 15%.\n- The anterior cerebral artery is too small for a balloon and opened on verapamil alone: 50% to 25%.\nRESULT: No tear, no clot. At 10:45 awake, no drift, NIHSS 3." },
  interp: {
    means: "In 70 studies, balloon angioplasty was followed by clinical improvement in 65%, with ischemic complications in 5% and death in 20%, in people who were very ill[@Musmar2025]. After high-dose verapamil into the artery, 74% improved; 10 of 86 people had a seizure[@Mao2021]. None of this comes from a trial with a control group.",
    here: "Her arm fell every time the pressure did, so the pressure was carrying a brain with a narrow artery. Opening the artery let the pressure come down again in the days after. The balloon went only where the artery was thick enough to take it."
  }
},
"art-line": {
  value: "reasonable", rphase: 3, when: "Day 2 · 14:55", result: { text: "Left radial artery, first attempt, agrees with the cuff to within 4 mm Hg." },
  interp: { here: "Every beat on the screen, before an anesthetic, before a drug that holds the pressure, and for blood samples without another needle." }
},
"central-line": { early: "What has to run through it? The veins in her forearms are good.",
  value: "reasonable", rphase: 6, when: "Day 9 · 06:15", result: nd("At this dose, for less than three days, the norepinephrine ran through two large forearm veins, checked every hour."),
  interp: { here: "Right when the dose climbs or the veins fail. Until then it is one more hole near the neck of a patient whose fluid must drain." }
},
"intubation": { syn: "intubate breathing tube protect the airway", early: "She is awake, talks in full sentences and breathes 14 times a minute.",
  value: "timing", rphase: 3, when: "Day 2 · 16:55", result: { text: "For the angiography suite, by anesthesia, with an arterial line and a slow induction; extubated awake at 18:58.", byPhase: not("done", { 4: "She coughs and swallows, and she opens her eyes to a voice. The drain comes first; anesthesia stands ready.", 5: "She breathes and talks by herself.", 6: "She breathes and talks by herself. For the angiography suite, yes, at 08:50.", 7: "She breathes and talks by herself." }) },
  interp: { here: "As part of the anesthetic, yes. Awake, with a Glasgow Coma Scale of 15, she protects her own airway. Watch how easily she wakes, not only her oxygen." }
},
"thrombectomy": { early: "Which artery is blocked? No scan has shown one.", value: "low", rphase: 3, when: "Day 2 · 12:45", result: nd("Neurointervention: no artery is blocked. The narrow point on your CT angiogram is a pouch, not a clot."), interp: { here: "For a blocked artery. A third nerve palsy with a wide pupil comes from pressure on the nerve." } },
"crani-decomp": { early: "For half a brain that swells after a large infarct. No scan of hers shows one.", value: "low", rphase: 6, when: "Day 9 · 11:30", result: nd("Neurosurgery: no swelling and no large infarct. The bone stays on."), interp: { here: "For a swelling half brain after a large infarct. Hers never got that far." } },
"gonb": { early: "A block for a headache that begins in the neck muscles or the migraine nerves. Find out first which headache this is.", value: "low", rphase: 2, when: "Day 2 · 12:10", result: nd("The headache clinic can offer it for her migraines. It would numb the back of her head and leave the cause where it is."), interp: { here: "A block for a headache that began in the neck muscles or the migraine nerves. This one began at 18:50." } },

/* ================= small siblings */
"ct-temporal": { value: "low", rphase: 2, when: "Day 2 · 12:20", result: { text: "FINDINGS: Both middle ears and mastoids filled with air, inner ears normal.\nIMPRESSION: Normal temporal bones." }, interp: { here: "She hears and is not dizzy. The CT of the head already showed clear mastoids." } },
"cisterno": { value: "low", result: nd("A leak of spinal fluid makes a headache that is better lying down. Hers is the same in every position."), interp: { here: "A day of scans to find a hole that nobody suspects." } },
"pet-cardiac": { value: "low", result: nd("Nothing in her story or on her ECG suggests inflammation of the heart."), interp: { here: "Made to find sarcoid in the heart." } },
/* ================= consults that matter */
"c-nsgy": { syn: "surgery surgeon call the surgeons",
  value: "core", rphase: 3,
  result: Object.assign({ byPhase: { 4: { text: NS4, when: "Day 4 · 07:05" }, 5: { text: "She is awake, and the drain runs. Nothing for us to do today. We close it when the fluid is less than about 100 mL a day and she stays awake.", by: "resident at the bedside" }, 6: { when: "Day 9 · 06:50", text: "Seen at 06:50 with the new CT. No new blood, and the drain runs: this is not for us. Keep the pressure up and call neurointervention.", by: "resident at the bedside" }, 7: { text: "Nothing to add. We see her if the small neck of the aneurysm grows.", by: "by phone" } } }, says("Seen at 12:50 with the CT angiogram. Hunt and Hess 2, and a third nerve palsy with the pupil: we treat it as ruptured, and we do not want a lumbar puncture first.\nIt can be clipped or coiled. With a neck of 4 mm and a good grade we lean to coils this evening, if neurointervention agrees and her heart can take an anesthetic. If they cannot, we clip.\nPlease keep the room quiet, nothing by mouth, the systolic below about 160, and no aspirin, heparin or platelets. Call us at once for a sudden new headache, vomiting, or a drop of two points in the Glasgow Coma Scale.", "resident and attending at the bedside")),
  interp: { here: "They took the decision at the bedside, not in the reading room. Everything else tonight is getting her safely to 17:10." }
},
"c-nsgy-4": {
  value: "core", minPhase: 4, rphase: 4, when: "Day 4 · 07:05", result: says(NS4, "resident and attending at the bedside"),
  interp: { here: "They came before the report was typed. A person who is hard to wake and has large ventricles is a call, not a message." }
},
"c-em": {
  value: "reasonable", rphase: 1,
  result: Object.assign({ byPhase: Object.fromEntries([[2, { text: "She stays, understood. The prescription is canceled, she is on the monitor, and a nurse is with her. Tell me which pressure you want and who else has to come down." }]].concat([3, 4, 5, 6, 7].map(k => [k, { text: "She went up to the neuro ICU at 14:20 on day 2, and nothing is open on our side. We would like to hear how it goes on.", by: "emergency medicine attending, by phone" }]))) },
    says("That is me: I called you. She came at 09:40, the CT of 10:50 is normal, and the infusion took her from 8 to 4. She would like to go home, and I need the room. So, can she?\nIf the answer is no, give me one sentence for why, and I put in whatever you need while you finish with her.", "emergency medicine attending")),
  interp: { here: "A consult is a question from a colleague. The answer goes back to the person who asked, in one sentence, before the note is written." }
},
"c-nir-9": {
  value: "core", minPhase: 6, rphase: 6, when: "Day 9 · 06:50", result: says(NIR9, "attending"),
  interp: { here: "A plan with an “if”: it tells the unit what to look for in the next hour." }
},
"c-nir": {
  value: "core", rphase: 3,
  result: Object.assign({ byPhase: { 4: { when: "Day 4 · 07:00", text: "The coils are where they should be, and the CT shows no new blood. This is a question for neurosurgery: the ventricles.", by: "by phone" }, 5: { text: "The Doppler numbers rise. We know, and we have anesthesia on call. As long as nothing is weak there is nothing to open.", by: "by phone" }, 6: { text: NIR9, when: "Day 9 · 06:50" }, 7: { text: "Catheter angiogram at 6 months, date given.", by: "by phone" } } }, says("Images reviewed with neurosurgery at 13:10. The neck is 4 mm wide and the sac only 1.75 times as wide, so coils could slip out: we hold a small balloon across the neck while we work. No stent, and so no aspirin and clopidogrel in a week in which she may need a drain in the head.\nThe suite has a stroke thrombectomy until 16:30. She is next, ahead of every planned case. We need general anesthesia and an arterial line. Please enter the request for the coiling; the catheter angiogram belongs to it.\nTell us about any drug that touches platelets, including the ones from the drugstore. Follow-up is a catheter angiogram at 6 months.", "attending")),
  interp: { here: "A 7 mm aneurysm with a bleb and a nerve palsy goes today. “First case tomorrow” would be another night with an open aneurysm." }
},
"c-nicu": { syn: "admit to icu admit to the neuro icu transfer to the neuro icu icu bed intensive care unit",
  value: "core", rphase: 3, when: "Day 2 · 13:20",
  result: says("Bed 3 is free from 14:30. Please send her with a nurse, a monitor and her husband, and with both pupils written in millimeters, so that our nurse compares like with like.\nWe will place an arterial line, give nimodipine as the oral solution, ask for an echo and check sodium twice a day.\nPeople with this illness look well until they do not. A normal Glasgow Coma Scale is no reason for a ward bed.", "attending"),
  interp: { here: "Two weeks of hourly checks begin with one sentence written down properly: right 5.0 slow, left 3.0 brisk." }
},
"c-nrad": {
  value: "reasonable", rphase: 2, when: "Day 2 · 12:05", ev: ["t_ctneg"],
  result: says("Second look at the 10:50 CT with your question. Still normal: no blood in the cisterns, and I checked the right ambient cistern twice. The ventricles are small, the sella is normal, nothing beside the cavernous sinus.\nTwo comments. A normal CT at hour 40 does not close a sudden headache. And if the right third nerve is weak, I would not read another plain CT; I would read a CT angiogram of head and neck. Write “third nerve, right” in the request and I will look at that corner first.", "attending on call"),
  interp: { here: "The scan did not change. The question did. Radiology answers what you ask, so tell them what you saw at the bedside." }
},
"c-nop": {
  value: "reasonable", rphase: 2, when: "Day 2 · 12:10", ev: ["e_aniso", "e_ptosis", "e_only3"],
  result: says("5 and 3 mm in room light, 4.5 and 2 in bright light, the lid 1.5 mm low, the eye short in and up. The difference grows in the light, so the large pupil is the sick one. That is a third nerve palsy with the pupil, and it is new since the photo on her badge.\nImage the arteries today, head and neck. A sick pupil on a third nerve is an artery until the scan says no. Please no dilating drops: that pupil is your alarm.\nWe see her in clinic at 6 weeks, or tomorrow if anything changes.", "by phone"),
  interp: { means: "A normal pupil does not rule out an aneurysm: 3 of 13 people who had one began with normal pupils[@Rueda2026]. In diabetic palsies the pupil is involved in 38%, usually by 1 mm or less[@Jacobson1998].", pre: { means: "A normal pupil does not exclude pressure on the nerve, and a pupil 1 mm larger does not exclude diabetes. A difference of 2 mm that grows in the light is another matter." }, here: "They read the light and dark numbers and did not need to see her. That is what measuring buys." }
},
"c-cards": {
  value: "core", rphase: 3, when: "Day 2 · 13:50",
  result: says("Please do not start heparin, and no aspirin. No chest pain, no ST elevation, a troponin of 62: deep even T waves with a long QT are what the brain does to the heart.\nWe will be in the neuro ICU at 15:05 with the echo machine. Until then potassium 4.0 or higher, magnesium 2.0 or higher, no ondansetron and no more metoclopramide.\nIf the echo shows a pattern of one coronary artery we will talk again. We do not expect it to.", "fellow, by phone"),
  interp: { here: "The question from the emergency department was a good one, and it was asked before anyone gave the drug. The answer came in ten minutes." }
},
"c-anes": {
  value: "core", rphase: 3, when: "Day 2 · 16:20",
  result: says("Ejection fraction 45%, QTc 486, an aneurysm that must not feel a pressure spike. Arterial line is in; slow induction, systolic between 120 and 150 throughout, no ondansetron at the end.\nWe wake her on the table so that you can check her pupils and her arms before she leaves the suite. Has anyone given her anything since the nimodipine at 14:50?", "attending"),
  interp: { here: "The question at the end is the useful part: the pupil after an anesthetic can only be read if someone wrote down what went in." }
},
"c-pharm": {
  value: "reasonable", rphase: 3, when: "Day 2 · 13:35",
  result: says("Two things from the home medicines. The “headache tablet” in triage is two drugstore caplets: 500 mg of aspirin yesterday at lunch. Please tell neurointervention.\nAnd nimodipine capsules have shells of gelatin. She is a strict vegetarian, so we are sending the oral solution, 60 mg in 10 mL, labeled for the mouth or a stomach tube only.\nWith a QTc of 486 ms, please leave out ondansetron, metoclopramide, haloperidol and azithromycin.", "neuro ICU"),
  interp: { here: "The most useful two sentences of the afternoon came from the person who read the packet. “No blood thinners” in the chart had been wrong since 09:46." }
},
"c-heme": {
  value: "low", rphase: 3, when: "Day 2 · 14:00",
  result: says("For an approach through the artery we would give no platelets, aspirin or not. In people on antiplatelet drugs with a bleed inside the brain, platelet transfusion made death or dependence more likely (adjusted common odds ratio 2.05, 95% CI 1.18 to 3.56)[@Baharoglu2016]. Call us again if she needs an open operation; then the answer may change.", "fellow, by phone"),
  interp: { here: "A bag of platelets looks like doing something. The trial says leave it on the shelf." }
},
"oph": {
  value: "reasonable", rphase: 5, when: "Day 6 · 10:30", ev: ["e_aniso", "e_ptosis", "e_noterson"],
  result: says("Acuity 20/20 in each eye. Right lid 1.5 mm low. Pupils 5.0 mm slow and 3.0 mm brisk. Right eye limited in and up, a trace down; out and the inward roll are full: a partial third nerve palsy with the pupil. Double vision up and to the left.\nNo hemorrhage in front of either retina.\nFor reading, tape over the right lens of her glasses, or a patch. No prism yet, it is still changing. We see her at 6 weeks. No drops that change the pupil while she is with you.", "resident at the bedside"),
  interp: { here: "They confirm the nerve and rule out bleeding into the eye, which can blind. Recovery takes months: in 102 people with this palsy, 55.9% recovered completely and 42.2% partly[@Zhong2019]." }
},
"c-nephro": { early: "Her creatinine and her sodium are normal. What is the question?",
  value: "reasonable", rphase: 5, when: "Day 7 · 09:30",
  result: says("Weight 64.4 to 61.3 kg in three days, pulse 104, blood pressure 112/66, hematocrit up from 35 to 38%, 4.3 liters of urine yesterday. She is losing salt and water together: salt wasting, not SIADH.\nGive back both. Saline to match the urine, 3% saline once now, salt tablets. Fludrocortisone is fair; watch the potassium. No more than 10 mmol/L up in 24 hours.\nPlease no fluid restriction, whatever the urine sodium says. We sign off when she is above 135.", "fellow at the bedside"),
  interp: { here: "They looked at the scale before the laboratory sheet." }
},
"c-endo": { early: "Her sodium and her sugar are normal. What is the question?",
  value: "low", rphase: 5, when: "Day 7 · 07:30",
  result: says("Sodium 128, serum osmolality 268, urine osmolality 598 and urine sodium 142 fit SIADH. Restrict fluid to one liter a day and check again tomorrow. We go by your numbers; we have not seen her.", "by phone"),
  interp: { here: "Wrong, and the numbers cannot save you from it: SIADH and salt wasting look the same on paper. Nobody told them that she had lost 3 kg. A phone consult knows only what you say." }
},

/* ================= consults with a smaller part */
"c-stroke": {
  value: "low", rphase: 2, when: "Day 2 · 11:55",
  result: says("Came by with the stroke bag. Onset 40 hours ago, NIHSS 1 for the right eye, no weakness, no trouble speaking, no visual field loss. Not a stroke alert, and nothing for a clot-dissolving drug.\nA pupil like that is a nerve under pressure until the arteries have been seen. Get the CT angiogram; if it shows a blocked artery, call us back.", "fellow at the bedside"),
  interp: { here: "They push back, and they are right. They also give away the next test for free." }
},
"c-headache": { syn: "headache clinic neurology clinic follow-up appointment",
  value: "low", rphase: 2, when: "Day 2 · 12:00",
  result: says("A long history of migraine, light sensitivity, nausea and a partial response to metoclopramide: this sounds like status migrainosus. We suggest dihydroergotamine 1 mg IV every 8 hours for three days and a steroid taper. Clinic in two weeks.", "by phone"),
  interp: { here: "Wrong, because of the story they were given. Nobody told them how fast it came, that her chin stops short of her chest, or that one pupil is larger. A consult answers the question you ask." }
},
"c-epilepsy": { value: "low", rphase: 2, when: "Day 2 · 12:15", result: says("No shaking, no bitten tongue, no gap in memory: nothing here is a seizure. No EEG for now. Call us if she becomes slower and the CT does not explain it.", "by phone"), interp: { here: "Short, and right. The useful half of the answer is the last sentence." } },
"c-neuromusc": { value: "low", rphase: 2, when: "Day 2 · 12:20", result: says("Myasthenia never touches the pupil. A lid that droops together with a large, slow pupil is a nerve, not a junction. We have no test for you.", "by phone"), interp: { here: "One sentence that saves an antibody panel and a week of waiting." } },
"c-neuroimm": { value: "low", rphase: 2, when: "Day 2 · 12:25", result: says("Inflammation does not reach full force in under a minute. Nothing for us here. Please hold any steroid until you know what it is: it would blur the next days.", "by phone"), interp: { here: "They leave the list and take the steroid with them." } },
"idc": { value: "low", rphase: 2, when: "Day 2 · 12:15", result: says("No fever, normal white count, nobody ill at home, a neck that turns freely. This is not meningitis, and we would not treat it as one. If a drain goes in one day, call us for a temperature above 38.5 °C or cloudy fluid, and not before.", "fellow, by phone"), interp: { here: "No antibiotics, and a clear line for later." } },
"c-neuroid": { value: "low", rphase: 2, when: "Day 2 · 12:15", result: says("We agree with infectious diseases. No fever, no contacts, no rash, so no antibiotics and no acyclovir from us.", "by phone"), interp: { here: "Two infection services, one answer." } },
"rheum": { value: "low", rphase: 2, when: "Day 2 · 12:30", result: says("46 years old, soft and painless temporal arteries, no jaw pain, no shoulder stiffness. Giant cell arteritis is not on our list. No steroids, no biopsy.", "by phone"), interp: { here: "They close one door in four lines." } },
"c-ent": { value: "low", rphase: 2, when: "Day 2 · 12:20", result: says("Ears and sinuses are clear on your CT. Nothing for us.", "by phone"), interp: { here: "She has no ear and no nose complaint." } },
"c-tox": { value: "low", rphase: 2, when: "Day 2 · 12:35", result: says("No cocaine, no amphetamines, no decongestants, no carbon monoxide source at home. Nothing from the poison center.", "poison center, by phone"), interp: { here: "A clear no is an answer: the drugs that narrow arteries are out." } },
"c-micu": { value: "low", rphase: 3, when: "Day 2 · 13:15", result: says("She breathes well and her blood pressure is fine. What she needs is somebody looking at her pupils every hour. That is the neuro ICU, and they have a bed.", "attending, by phone"), interp: { here: "Right: the skill she needs lives next door." } },
"c-ep": { value: "low", rphase: 3, when: "Day 2 · 14:20", result: says("A long QT with deep T-wave inversion from the brain, not a rhythm disorder of its own. Potassium and magnesium up, QT-prolonging drugs off, ECG again tomorrow. No device.", "by phone"), interp: { here: "The same as cardiology, with a stethoscope less." } },
"c-genetics": { value: "timing", rphase: 7, when: "Day 90", result: says("No loose joints, no thin skin, no wide scars: no sign of a connective tissue disease. With her mother and herself affected, a familial form is likely. Screening of her brother and sister is right; Anika and Rohan have one affected parent and do not need a scan now. A gene panel would not change this advice today.", "attending with a genetic counselor"), interp: { here: "The family tree answers it. Two affected first-degree relatives carry odds far above one: 51.0 (95% CI 8.56 to 1117) against 2.15 (1.77 to 2.59)[@Bor2008]." } },
"c-psych": { value: "reasonable", rphase: 7, when: "Day 22 · 11:00", result: says("Frightened, tired, and glad to be going home. Sleeps badly, cries at night, no thoughts of harming herself, looks forward to her garden and her son's chess. This is how many people come out of this illness. No medicine now. Please repeat a mood questionnaire at the first visit, and tell her husband to call if she stops enjoying things.", "at the bedside"), interp: { here: "Low mood and fatigue after this illness are common and treatable, and rarely volunteered. Ask at every visit." } },
"c-neuropsych": { value: "timing", rphase: 7, when: "Day 90", result: says("Gladly at month 6 if work is still hard. Now we would measure tiredness. Tell her to keep a short list of what goes wrong at work: it will tell us which tests to give.", "by phone"), interp: { here: "The right test, three months early. The list is the useful part." } },
"c-pt": {
  value: "reasonable", rphase: 3, when: "Day 3 · 09:30", result: says("Sat in the chair, stood, walked 20 meters beside us: steady, blood pressure 140/78 after walking, headache unchanged. We come twice a day. Please tell us before each visit if anything in the plan has changed.", "therapist at the bedside"),
  interp: { means: "Early movement after the aneurysm was closed did not add complications in a controlled study, and each step of mobilization in the first four days went with 30% less severe narrowing of the arteries[@Karic2017].", here: "Bed rest belongs to the hours before the aneurysm is closed. After that, walking helps." }
},
"c-ot": { value: "reasonable", rphase: 7, when: "Day 12 · 14:00", result: says("Washes and dresses alone. When both sides are busy she misses the left: she poured tea next to the cup on her left. Practiced scanning to the left with a red strip at the edge of the page. For home: no cooking alone for the first weeks, rest before she is tired, not after.", "therapist at the bedside"), interp: { here: "The strip at the edge of the page is a small trick for a real problem: a tea cup nobody sees." } },
"c-slp": { value: "reasonable", rphase: 7, when: "Day 13 · 11:00", result: says("Swallows water and toast without a cough. Speech clear, names everything. Attention and recall are the weak points: three of five words after a delay, slow when two things happen at once. Outpatient therapy twice a week, with her own spreadsheets as material.", "therapist at the bedside"), interp: { here: "Her job decides how much this matters. The therapy uses her own work." } },
"c-nutrition": { value: "low", rphase: 6, when: "Day 8 · 12:00", result: says("Strict vegetarian, eats two thirds of each tray, drinks well. Salted soup and nuts from the kitchen on top of the tablets. Vitamin B12 as at home.", "dietitian"), interp: { here: "Salt from the kitchen costs nothing. Whatever she cannot eat, she will tell them, label in hand." } },
"c-sw": { syn: "family meeting talk to the family support for the children", value: "reasonable", rphase: 5, when: "Day 8 · 16:00", result: says("Met Mr. Raman with Anika and Rohan. Anika has not slept and looks after her brother; we called her school counselor with her permission. Sick leave papers for ten weeks are signed, and her office has found someone for the returns that were due. A patient group has a meeting for families on Thursday.", "with the family"), interp: { here: "A teenager who asked whether her mother would die needed more than an answer." } },
"c-cm": { value: "reasonable", rphase: 7, when: "Day 20 · 10:00", result: says("Home, not a rehabilitation hospital: walks alone, stairs with a rail, her husband is off work for two weeks. Outpatient occupational and speech therapy twice a week, starting on day 28. Booked: primary care within 2 weeks, ophthalmology at 6 weeks, neurovascular clinic on day 90, catheter angiogram at 6 months.", "case manager"), interp: { here: "Four appointments, four different letters. Someone has to make sure they all exist." } },
"c-medicine": { value: "reasonable", rphase: 7, when: "Day 21 · 15:00", result: says("148/92 in July, 144/90 in November, and nobody treated it. Start amlodipine 5 mg on the day after the last nimodipine, so that two calcium channel blockers do not overlap. Goal below 130/80, recheck in 2 weeks. No statin for this.", "at the bedside"), interp: { here: "High blood pressure raises the risk of a bleed like hers (relative risk 2.5, 95% CI 2.0 to 3.1)[@Feigin2005]. The two clinic visits before March were the easiest moment to act." } },
"c-addiction": { value: "reasonable", rphase: 3, when: "Day 3 · 10:00", result: says("Ten cigarettes a day for 18 years, four attempts, longest 7 months. She has already stopped for a day and did not notice. Patch 14 mg a day from this morning. In a matched cohort after this kind of bleed, patches were not associated with more narrowing of the arteries[@Carandang2011]. We call her once a week for three months.", "at the bedside"), interp: { here: "She has a chance now that no advice at a clinic ever gave her. Smoking more than doubles the risk of a bleed (relative risk 2.2, 95% CI 1.3 to 3.6)[@Feigin2005]." } },
"c-pain": { value: "low", rphase: 6, when: "Day 8 · 15:00", result: says("Headache 6 out of 10 in the second week is expected with blood on the surface of the brain. Acetaminophen 1 g every 6 hours as you have it, oxycodone 5 mg at most three times a day, no NSAID. Before you add anything: check the sodium and the drain.", "at the bedside"), interp: { here: "The last line is the useful one: a worse headache in the second week is a question first, a prescription second." } },
"c-ethics": { value: "reasonable", when: "Day 2 · 11:50", result: says("She may leave. An adult who understands the risk, weighs it and decides can go home against our advice, and a form does not make that safer. What helps is what you can still do: a number she can check, the plan in plain words, and time to answer her questions. She asked for exactly that.", "on call, at the bedside"), interp: { here: "Capacity is yours to judge at the bedside, for this decision and this moment. Ethics helps most when you and she disagree after the talk, not before it." } },
"c-chaplain": { value: "low", rphase: 3, when: "Day 2 · 17:30", result: says("Sat with Mr. Raman while his wife was in the angiography suite. He talked about her mother. He has my number.", "hospital chaplain"), interp: { here: "Two hours in a corridor are long. He was not alone." } },
"c-pall": { value: "low", rphase: 3, when: "Day 2 · 15:00", result: says("Her goals are clear and she can speak for herself, with a husband who can speak for her. Call us for symptoms that stay hard to treat, or if things turn very bad. Not today.", "attending, by phone"), interp: { here: "Decided, awake, with a treatable aneurysm: this is not the day." } },
"c-interp": { value: "low", when: "Day 2 · 11:50", result: says("Not needed. Her English is fluent and faster than ours.", "by phone"), interp: { here: "Ask anyway, once, and write it down. For her brother in Chennai, on the phone, the question may come up again." } },
"c-gyn": { value: "low", rphase: 3, when: "Day 2 · 16:10", result: says("Last period ended Sunday, test negative, no hormones, her husband had a vasectomy. Heavier bleeding while she is on heparin under the skin: call us. Otherwise nothing.", "by phone"), interp: { here: "One question they thought of that you did not: her period during two weeks of heparin." } },

/* ================= treatment: the headache */
"tx-metoclo": {
  value: "low", when: "Day 2 · 10:20", result: { action: "Metoclopramide 10 mg IV over 15 minutes, by the emergency department", effect: "Pain from 8 to 4 out of 10 by 11:20, nausea gone. Before a second dose, an ECG: the drug can lengthen the QT interval." },
  interp: { pre: { here: "Relief is not a diagnosis. Pain from many causes eases with this drug, and no study gives it a likelihood ratio." }, here: "Relief is not a diagnosis. No study gives a likelihood ratio for “better after metoclopramide”, and pain from many causes eases with it. In a series of 482 people with a bleed around the brain, 56 had been given another diagnosis at first, most often migraine or tension headache (36%)[@Kowalski2004]." }
},
"tx-diphen": { name: "Diphenhydramine 25 mg IV",
  value: "low", when: "Day 2 · 10:20", result: { action: "Diphenhydramine 25 mg IV, by the emergency department", effect: "No restlessness. She was drowsy for an hour." },
  interp: { here: "It protects against restlessness from metoclopramide, and it makes people sleepy. Sleepy is the first sign you are watching for; know what caused it." }
},
"tx-apap": { syn: "treat the pain pain control",
  value: "core", when: "Day 2 · 10:25", result: { action: "Acetaminophen 1,000 mg: the first dose into a vein, then by mouth every 6 hours", effect: "Together with metoclopramide, pain from 8 to 4 out of 10 by 11:20. Not more than 4 g in 24 hours." },
  interp: { here: "The dull end of the pain without a cost: it does not touch platelets, pupils or alertness." }
},
"tx-oxycod": { name: "Oxycodone 5 mg every 4 h as needed (20 tablets)",
  value: "reasonable", rphase: 3, when: "Day 2 · 21:30 onward", result: { action: "Oxycodone 5 mg by mouth every 4 hours as needed, one to three doses a day", effect: "Pain from 5 to 3 out of 10 within an hour. Never two doses in a row." },
  interp: { here: "Ask before every dose: is she sleepier than an hour ago? An opioid is one of the five usual suspects for drowsiness in this illness." }
},
"tx-fentanyl": { syn: "treat the pain pain control", name: "Fentanyl 25 mcg IV",
  value: "reasonable", rphase: 3, when: "Day 2 · 12:50", result: { action: "Fentanyl 25 µg IV, a quiet room, the lamp off", effect: "Pain from 6 to 4 out of 10; blood pressure 166/98 to 150/88 by 13:05, without a drip." },
  interp: { here: "Pain and bad news raised the pressure; treating the pain lowered it. A small dose, and the pupils checked before and after." }
},
"tx-morphine": { early: "Her pain is down to 4 out of 10 and she asks to go home. Nobody needs a long opioid now.",
  value: "low", rphase: 3, when: "Day 2 · 13:00", result: no("The nurse suggested a small dose of fentanyl instead: it wears off in half an hour, so the next pupil check means something."),
  interp: { here: "A long, deep opioid narrows both pupils and makes her sleepy, and hides the two things that warn." }
},
"tx-suma": {
  value: "harm", when: "Day 2 · 11:25",
  alert: { level: "stop", text: "Pharmacy: a triptan narrows arteries. A headache that is at its worst in under a minute is not a migraine until somebody has found its cause. In two people whose first sumatriptan was given for a supposed migraine, the arteries of the brain clamped down[@Kato2016]." },
  result: { action: "Sumatriptan 100 mg by mouth, one tablet, while she waited to go home", effect: "The headache stayed. Half an hour later her chest felt tight and her blood pressure was higher than at triage. The next scan of her arteries was read with a drug in her blood that narrows them." },
  interp: { pre: { here: "A triptan is for migraine, and this is a new kind of headache. Find the cause first." }, here: "The prescription was written at 11:25 and canceled at 11:58, before she took a tablet. A triptan is for migraine, and this is a new kind of headache: find the cause first. It stays off her list for good." }
},
"tx-riza": {
  value: "harm", when: "Day 2 · 11:40",
  alert: { level: "stop", text: "Pharmacy: another triptan, the same question. It narrows arteries, and a headache that is at its worst in under a minute is not a migraine until somebody has found its cause." },
  result: no("The pharmacist wants to hear the cause of this headache first, and so far nobody knows it."),
  interp: { here: "All triptans narrow arteries. It is the headache that forbids them here, not the brand." }
},
"tx-suma-sc": {
  value: "harm", when: "Day 2 · 11:25",
  alert: { level: "stop", text: "Pharmacy: an injection works in ten minutes, and it narrows arteries in ten minutes. A headache that is at its worst in under a minute is not a migraine until somebody has found its cause." },
  result: { action: "Sumatriptan 6 mg under the skin", effect: "Hot face and tight chest within ten minutes. The headache stayed at 4 out of 10." },
  interp: { here: "Faster than the tablet, and wrong for the same reason." }
},
"tx-dhe": { early: "A drug that narrows arteries for a day, for a headache nobody has explained. Find the cause first.",
  value: "harm", rphase: 2, when: "Day 2 · 12:20",
  alert: { level: "stop", text: "Pharmacy: dihydroergotamine narrows arteries for up to a day. Has anybody seen her arteries, and do they have room to spare?" },
  result: { action: "Dihydroergotamine 1 mg IV, on the advice of the headache clinic", effect: "Nausea and cold fingers. The headache did not change. Its effect on the arteries outlasted the next two scans." },
  interp: { here: "The advice came from a phone call that left out the onset. Ergots and triptans narrow the arteries of the brain; a sudden headache without a cause is not the moment for either." }
},
"tx-ketorolac": { name: "Ketorolac 15 mg IV",
  value: "harm", when: "Day 2 · 10:12",
  alert: { level: "caution", text: "Nurse: I held it at 10:12, because she took ibuprofen at 06:30. It blocks platelets. With a headache that came in a second, can you spare them?" },
  result: { action: "Ketorolac 15 mg IV", effect: "Pain from 4 to 3 out of 10 for four hours. Two platelet blockers in one day, before the cause was known." },
  interp: { here: "A good drug for a migraine. For a headache that came in a second, platelets are the first thing to leave alone." }
},
"tx-ibuprofen": { name: "Ibuprofen 400 mg every 6 h (7 days)",
  value: "harm", when: "Day 2 · 11:40",
  alert: { level: "caution", text: "Nurse: she had four doses at home before she came. It blocks platelets. With a headache that came in a second, can you spare them?" },
  result: { action: "Ibuprofen 400 mg by mouth", effect: "Pain 3 out of 10 for three hours." },
  interp: { pre: { here: "Acetaminophen does the job without touching platelets. With a sudden headache that nobody has explained, that matters." }, here: "She treated a bleed at home with a drug that keeps blood from clotting, and so did the nurse line. Acetaminophen does the job without touching platelets." }
},
"tx-ondans": { early: "The nausea has been gone since 11:20. If it comes back, look at an ECG first.",
  value: "harm", rphase: 3, when: "Day 2 · 12:55",
  alert: { level: "caution", text: "Pharmacy: ondansetron lengthens the QT interval, and so does the metoclopramide she had at 10:20. What is her QTc?" },
  result: { action: "Ondansetron 4 mg IV", effect: "Nausea better. The ECG afterwards: QTc 498 ms, and the monitor was watched all evening." },
  interp: { here: "At 12:42 her QTc was 486 ms, with metoclopramide already on board. Another drug of the same kind can bring a dangerous rhythm; ask for the ECG first." }
},
"tx-prochlor": { early: "Her pain is down from 8 to 4. Before another drug of this kind, look at an ECG.",
  value: "harm", rphase: 3, when: "Day 2 · 12:55",
  alert: { level: "caution", text: "Pharmacy: prochlorperazine lengthens the QT interval, and so does the metoclopramide she had at 10:20. What is her QTc?" },
  result: { action: "Prochlorperazine 10 mg IV", effect: "Sleepy for two hours, nausea better. The ECG afterwards: QTc 494 ms." },
  interp: { here: "It works for migraine and makes people sleepy. A sleepy person with an unexplained headache cannot be watched." }
},
"tx-haldol": { early: "For whom? She is calm, clear and tired.",
  value: "harm", rphase: 4, when: "Day 4 · 05:55",
  alert: { level: "stop", text: "Pharmacy: haloperidol lengthens the QT interval, and it hides the reason for new confusion. In someone being watched for a problem in the head, what is the reason?" },
  result: no("The nurse asked for a CT instead."),
  interp: { pre: { here: "New confusion in the first week is a symptom to explain, not to quiet." }, here: "New confusion in the first week is a symptom to explain. This one had a drain-shaped answer." }
},
"tx-dex": { syn: "steroids steroid decadron", early: "For which swelling? Her CT shows none.",
  value: "low", rphase: 3, when: "Day 2 · 13:30", result: no("It treats swelling around a tumor. Here it would raise her glucose, hide a fever and bring nothing against a bleed."),
  interp: { here: "Blood on the surface of the brain does not swell the brain the way a tumor does." }
},
"tx-rimeg": {
  value: "low", when: "Day 2 · 11:40", result: no("A gepant does not narrow arteries, which makes it a better idea than a triptan. It treats migraine, and this headache did not build up like one."),
  interp: { here: "Choosing the drug with the fewest side effects does not answer the question of what it is treating." }
},
"tx-ubrog": {
  value: "low", when: "Day 2 · 11:40", result: no("Like rimegepant: safe for the arteries, and a treatment for a headache she does not have."),
  interp: { here: "If her migraines return in a year, this is the class to ask her neurologist about, because triptans are off her list." }
},

/* ================= treatment: platelets, clotting and blood */
"tx-asa": {
  value: "harm", when: "Day 2 · 12:00",
  alert: { level: "stop", text: "Pharmacy: aspirin blocks platelets for the rest of their life, about a week. Which clot is it for? And what if a headache that came in under a minute is a bleed?" },
  result: { action: "Aspirin 325 mg by mouth", effect: "Nothing to see. Neurointervention had to plan with one more week of weak platelets than they wanted." },
  interp: { here: "Before the arteries have been seen, no antiplatelet drug has a place. Ask what she took at home as well: some drugstore headache tablets contain aspirin." }
},
"tx-clopidogrel": { early: "For which clot? Nothing she has told you points to one.", name: "Clopidogrel 300 mg once, then 75 mg daily (30 days)",
  value: "harm", rphase: 3, when: "Day 2 · 13:45",
  alert: { level: "stop", text: "Pharmacy: clopidogrel blocks platelets for a week, and nothing takes that back. Which clot is it for? And what if somebody has to operate on her head this week?" },
  result: { action: "Clopidogrel 300 mg by mouth", effect: "Neurointervention planned for more bleeding than they had to." },
  interp: { here: "For a stent across the neck it would be needed, and that is one reason the team used a balloon instead." }
},
"tx-dapt": { early: "For which clot? Nothing she has told you points to one.",
  value: "harm", rphase: 3, when: "Day 2 · 13:45",
  alert: { level: "stop", text: "Pharmacy: two antiplatelet drugs together, for a week at least, and nothing takes that back. Which clot are they for? And what if somebody has to operate on her head this week?" },
  result: { action: "Aspirin 325 mg and clopidogrel 300 mg by mouth", effect: "The team planned the evening around a bleeding risk that nobody had asked for." },
  interp: { here: "It belongs to stents and fresh small strokes. Neither is here." }
},
"tx-heparin": { syn: "blood thinner anticoagulate", early: "For which clot? Nobody has found one, and nobody knows yet why her head hurts.",
  value: "harm", rphase: 3, when: "Day 2 · 13:45",
  alert: { level: "stop", text: "Pharmacy: heparin for what? If it is for her heart, has anybody looked at it yet? If anything in her head has bled, or is about to, this drug can kill her." },
  result: { action: "Heparin bolus of 4,000 units, then an infusion", effect: "Stopped at 13:50, when cardiology called back. Reversed with protamine 25 mg. Clotting time normal at 15:00, before the procedure. She did not bleed." },
  interp: { pre: { here: "Five minutes, and it was reversible. Had she bled in those minutes, nothing would have stopped the blood." }, here: "Five minutes, and it was reversible. If the aneurysm had opened again in those minutes, nothing would have stopped the blood. The only heparin she had that day went in after the first coil was in place." }
},
"tx-enox": { early: "For which clot? Nobody has found one, and nobody knows yet why her head hurts.", name: "Enoxaparin 1 mg/kg SC every 12 h (60 mg, 5 days)",
  value: "harm", rphase: 3, when: "Day 2 · 13:45",
  alert: { level: "stop", text: "Pharmacy: at this dose enoxaparin works for 12 hours, and protamine takes back only part of it. If anything in her head has bled, or is about to, we cannot switch it off." },
  result: { action: "Enoxaparin 60 mg under the skin", effect: "It cannot be switched off. Neurointervention had to go ahead with thinned blood." },
  interp: { here: "Worse than heparin for the same wrong question: it stays." }
},
"tx-tnk": { early: "The stroke team asks which artery is blocked, and which symptom began less than four and a half hours ago. There is neither.", name: "Tenecteplase 0.25 mg/kg IV bolus (16 mg)",
  value: "harm", rphase: 2,
  alert: { level: "stop", text: "Stroke team: 40 hours since it began, and no weakness. Which artery is blocked? A clot-dissolving drug makes any bleeding far worse.", byPhase: LYSIS },
  result: no("The stroke team was at the bedside and took the syringe back to the pharmacy."),
  interp: { here: "It dissolves clots, and nobody has excluded a bleed. If there is one, the clot that seals it is exactly what this drug takes away.", byPhase: LYSISHERE }
},
"tx-tpa": { early: "The stroke team asks which artery is blocked, and which symptom began less than four and a half hours ago. There is neither.", name: "Alteplase 0.9 mg/kg IV over 60 min (58 mg)",
  value: "harm", rphase: 2,
  alert: { level: "stop", text: "Stroke team: 40 hours since it began, and no weakness. Which artery is blocked? A clot-dissolving drug makes any bleeding far worse.", byPhase: LYSIS },
  result: no("The stroke team was at the bedside and took the vial back to the pharmacy."),
  interp: { here: "It dissolves clots, and nobody has excluded a bleed. If there is one, the clot that seals it is exactly what this drug takes away.", byPhase: LYSISHERE }
},
"tx-txa": { early: "It helps clots to hold. First find out whether she has bled, and where.",
  value: "low", rphase: 3, when: "Day 2 · 13:15", result: no("Neurosurgery: she goes to the angiography suite today, and the trials do not support it."),
  interp: { here: "It works on the bleeding and not on the person. In 11 trials, rebleeding fell (risk ratio 0.65, 95% CI 0.47 to 0.91) and bad outcomes did not (1.03, 0.94 to 1.13)[@Germans2022]. In ULTRA, started within hours, good outcome was 60% with it and 64% without[@Post2021]." }
},
"tx-platelets": { syn: "reverse the aspirin undo the aspirin", early: "Her count is 268, and nothing is bleeding that a bag of platelets would stop.",
  value: "low", rphase: 3, when: "Day 2 · 14:00", result: no("Hematology and neurointervention agree: no platelets for a procedure through the artery."),
  interp: { here: "In people taking antiplatelets with a bleed inside the brain, platelet transfusion made things worse[@Baharoglu2016]. For an open operation the question is a different one." }
},
"tx-ddavp": { early: "It helps platelets stick. Which bleeding should it stop?", name: "Desmopressin 0.3 mcg/kg IV (20 mcg)",
  value: "low", rphase: 3, when: "Day 2 · 14:10",
  alert: { level: "caution", text: "Pharmacy: desmopressin tells the kidney to hold water, and the sodium falls. Which bleeding should it stop today?" },
  result: { action: "Desmopressin 20 µg IV, once", effect: "Less urine until midnight. Sodium 138 the next morning." },
  interp: { here: "For aspirin before an open operation it is an argument. For coils through the artery, the platelets do not need help, and holding water is the wrong direction for the next two weeks." }
},
"tx-prbc": { early: "Her hemoglobin is normal.",
  value: "low", rphase: 5, when: "Day 5 · 09:00", result: no("Hemoglobin 11.8 g/dL is above every threshold."),
  interp: { here: "In 742 people with this illness and anemia, transfusing at 10 g/dL instead of 8 did not clearly reduce bad outcomes: 33.5% against 37.7% (risk ratio 0.88, 95% CI 0.72 to 1.09)[@English2025]. Her lowest value was 11.8." }
},

/* ================= treatment: blood pressure */
"tx-nicardipine": { syn: "lower bp lower the blood pressure lower the pressure blood pressure drip antihypertensive", early: EARLYBP,
  value: "timing", rphase: 3, when: "Day 2 · 12:50", result: Object.assign(no("It stayed ready at the bedside. With fentanyl and a dark, quiet room she was at 150/88 fifteen minutes later."), { byPhase: not("given", LATEBP) }),
  interp: { here: "Ready before the aneurysm is closed, in case the systolic stays above about 160. The 2023 guideline gives no number because the evidence is too thin, and it warns against a mean below 65[@Hoh2023]. At 156/94 the drip would have treated a number." }
},
"tx-clevidipine": { early: EARLYBP,
  value: "timing", rphase: 3, when: "Day 2 · 12:50", result: Object.assign(no("Nicardipine was already at the bedside, and neither was needed."), { byPhase: not("given", LATEBP) }),
  interp: { here: "The same drip under another name: a plan, not a treatment, while the pain is untreated." }
},
"tx-labetalol": { early: EARLYBP,
  value: "low", rphase: 3, when: "Day 2 · 12:50", alert: { level: "caution", text: "Nurse: what raises her pressure, and does she need it? A beta blocker slows the heart, and we should know how well hers pumps." },
  result: { action: "Labetalol 10 mg IV", effect: "Blood pressure 144/84 for 40 minutes, pulse 74. No harm, and the pain was still 6 out of 10.", byPhase: { 4: { effect: "At 158/84 it was the drowsy brain that raised the pressure. 122/70 afterwards, and she was no easier to wake." }, 5: { effect: "92/50 for half an hour in a person who was already dry. She fainted on sitting up." }, 6: { effect: "Mean pressure 74. The left arm fell to the bed and stayed there until the pressure was back." } } },
  interp: { here: "Sensible after an echo that shows a strong heart. Hers shows an ejection fraction of 45%." }
},
"tx-esmolol": { early: EARLYBP,
  value: "low", rphase: 3, when: "Day 2 · 12:50", alert: { level: "caution", text: "Pharmacy: a beta blocker as an infusion. How well does her heart pump, and what raises the pressure?" },
  result: Object.assign(no("The echo at 15:10 showed an ejection fraction of 45%, so the team kept to nicardipine as the plan."), { byPhase: not("given", LATEBP) }),
  interp: { here: "A beta blocker for the heart's own sake is a question for cardiology, and they said no beta blocker for this tracing." }
},
"tx-hydralazine": { early: EARLYBP,
  value: "low", rphase: 3, when: "Day 2 · 12:55", result: Object.assign(no("Its effect comes late, overshoots and speeds up the heart. Nicardipine can be turned up and down by the minute."), { byPhase: not("given", LATEBP) }),
  interp: { here: "When the pressure must not swing in either direction, choose a drug with a dial." }
},
"tx-metoprolol": { early: EARLYBP,
  value: "low", rphase: 3, when: "Day 2 · 16:00", result: no("Cardiology: no beta blocker for the ECG. The heart recovers when the brain does."),
  interp: { here: "The T waves are a sign of the bleed, not a disease of their own." }
},
"tx-amlodipine": { early: "A good tablet for the years to come. In an acute illness of the head nobody wants a drug that lowers the pressure all day and cannot be turned down.",
  value: "reasonable", rphase: 7, when: "Day 23 onward", result: { action: "Amlodipine 5 mg by mouth once a day, started the day after the last nimodipine", effect: "134/82 at discharge, 128/78 at the clinic on day 90." },
  interp: { here: "Her clinic measured 148/92 and 144/90 the year before and waited. This tablet is the easiest protection for the rest of her arteries. It starts after nimodipine because two drugs of one class would drop her pressure when her brain can least afford it." }
},
"tx-lisinopril": { early: "A tablet for the years to come. In an acute illness of the head nobody wants a drug that lowers the pressure all day and cannot be turned down.",
  value: "low", rphase: 7, when: "Day 22", result: no("One tablet, started once, is enough for now. The clinic adds a second if 130/80 is not reached."),
  interp: { here: "A good drug for her later, if one is not enough." }
},
"tx-atorva": { early: "A tablet for the next ten years. It does nothing for this headache.",
  value: "low", rphase: 3, when: "Day 2 · 16:00", result: no("Trials of statins against narrowing of the brain arteries did not help the people who took them."),
  interp: { here: "In STASH, 803 people took simvastatin or placebo after an aneurysm bled: no difference in disability (common odds ratio 0.97, 95% CI 0.75 to 1.25)[@Kirkpatrick2014]. Her LDL of 118 can wait for summer." }
},
"tx-rosuva": { early: "A tablet for the next ten years. It does nothing for this headache.",
  value: "low", rphase: 3, when: "Day 2 · 16:00", result: no("The same answer as for any statin: nothing gained for the brain after a bleed."),
  interp: { here: "Her LDL of 118 belongs to her next checkup." }
},

/* ================= treatment: nimodipine, fluids, sodium */
"tx-nimodipine": {
  value: "core", rphase: 3,
  result: { action: "Nimodipine 60 mg (10 mL of the oral solution) every 4 hours by mouth or stomach tube, day and night, for 21 days", effect: "First dose at 14:50, 44 hours after the bleed. An hour later 146/84, no dizziness.", byPhase: { 4: { effect: "First dose on day 4, 84 hours after the bleed. The label asks for a start within 96 hours[@FDA2013]: just in time." }, 5: { effect: "First dose on day 7. The label asks for a start within 96 hours of the bleed[@FDA2013]; she has gone the first days without the one drug that lowers the risk of an infarct." }, 6: { effect: "First dose on day 9, with an arm that is already weak. The label asks for a start within 96 hours of the bleed[@FDA2013]." } } },
  interp: {
    means: "In the British trial, nimodipine by mouth lowered brain infarction from 33% (92 of 276) to 22% (61 of 278) and poor outcome by 40% (95% CI 20 to 55)[@Pickard1989]; across trials the relative risk of a poor outcome was 0.67 (0.55 to 0.81)[@DorhoutMees2007]. It is the only drug shown to improve outcome after an aneurysm bleeds.",
    here: "The label asks for a start within 96 hours and 21 days in a row[@FDA2013]; hers began at hour 44. By mouth only: capsule contents given into a vein have stopped hearts[@FDA2006]. If her pressure falls after a dose, split it into 30 mg every 2 hours and keep going; about half of the people in one series needed that[@Mahmoud2022]."
  }
},
"tx-nimo-iv": { minPhase: 3,
  value: "harm", rphase: 3, when: "Day 2 · 14:50",
  alert: { level: "stop", text: "Pharmacy: there is no nimodipine for injection in this country. The liquid from capsules or the oral solution, given into a vein, has caused cardiac arrest and death[@FDA2006]. By mouth or by stomach tube only." },
  result: no("The pharmacy sent the oral solution with a red label: “For the mouth or a feeding tube. Never into a vein.”"),
  interp: { here: "Every hospital that uses it has had, or fears, this mistake. The solution comes in an oral syringe that does not fit a vein." }
},
"tx-nimo-30": {
  value: "core", minPhase: 4, rphase: 4,
  result: { action: "Nimodipine 30 mg (5 mL) by mouth every 2 hours instead of 60 mg every 4 hours", effect: "The same 360 mg a day in smaller steps. The systolic pressure after a dose stays at 118 mm Hg or higher." },
  interp: { here: "Split it, do not stop it: about half of the people in one series needed this step[@Mahmoud2022]. It is the one drug that has been shown to improve outcome after this bleed." }
},
"tx-ns": { repeat: { 3: "No second liter tonight. Pulse 88 and pressure 152/88: she is not dry. The ICU runs 0.9% saline at 100 mL an hour.", 4: "Not this morning. A pulse of 62 and a pressure of 158/84 do not belong to a dry person. Ask what else makes her slow.", 5: "tx-ns-7", 6: "tx-ns-9" },
  value: "reasonable", result: { action: "0.9% saline 1 liter over an hour, by the emergency department at 10:20", effect: "Pulse from 92 to 84. She had drunk little since Tuesday.", byPhase: { 3: { action: "0.9% saline 1 liter over two hours, on top of the drip of 100 mL an hour", effect: "Pulse and pressure as before. The liter in the emergency department had filled her. From here on the scale tells you how much she needs." }, 4: { action: "0.9% saline 1 liter over two hours", effect: "Pulse and pressure as before. She was no easier to wake." }, 5: { ...NS7, when: "Day 7 · 09:20" }, 6: { ...NS9, when: "Day 9 · 06:05" } } },
  interp: { here: "She had vomited twice and drunk little for two days. A liter was fair, and it told nobody why the headache came." }
},
"tx-ns-7": {
  value: "core", minPhase: 5, rphase: 5, when: "Day 7 · 09:20", result: NS7,
  interp: { here: "She had lost 3 kg in three days, and the pulse shows it before the pressure does. Salt water gives back both things that ran out. The usual order for a low sodium, less to drink, would have taken more." }
},
"tx-ns-9": {
  value: "reasonable", minPhase: 6, rphase: 6, when: "Day 9 · 06:05", result: NS9,
  interp: { here: "Volume goes in together with the norepinephrine. A full vessel answers the drug better, and half a liter is a small price if the heart can take it." }
},
"tx-mivf": { name: "Maintenance IV fluid, normal saline 100 mL/h (24 h)", repeat: { 4: "The drip has not stopped: 0.9% saline, 100 mL an hour.", 5: "tx-ns-7", 6: "tx-ns-9" },
  value: "core", rphase: 3, when: "Day 2 · 14:40", result: { action: "0.9% saline at 100 mL an hour from arrival in the ICU", effect: "Weight 64.3 kg the next morning, urine 2.1 liters in 24 hours." },
  interp: { here: "Normal volume, watched by the scale. Extra volume and extra pressure in advance have not prevented ischemia in trials[@Treggiari2003], and the 2023 guideline advises against them[@Hoh2023]." }
},
"tx-lr": { early: "She has just had a liter of saline.",
  value: "low", rphase: 3, when: "Day 2 · 15:00", result: no("Saline was chosen: 154 mmol of sodium per liter against 130 in Ringer's lactate."),
  interp: { here: "A small difference on a surgical ward. In an illness where sodium often falls, the difference points the wrong way." }
},
"tx-hts3": { early: "For a low sodium with symptoms, or for a brain that swells. Which of the two does she have?",
  value: "core", rphase: 5, when: "Day 7 · 09:00", result: { action: "3% saline 250 mL IV over 30 minutes, once, after 1 liter of 0.9% saline in two hours", effect: "Sodium 128 at 06:00, 130 at 12:00, 131 at 18:00, 133 the next morning: up 5 in 24 hours." },
  interp: { here: "For a sodium below 130 with a headache and arteries about to narrow. The limit is 10 mmol/L in 24 hours, because the brain has adapted to the low value and a fast rise can damage it." }
},
"tx-hts23": { early: "For the last minutes before a brain herniates, through a central line. She is awake and talking.",
  value: "low", rphase: 4, alert: { level: "caution", text: "Pharmacy: 23.4% saline is for a brain that is herniating, through a central line. What is happening right now?" },
  result: Object.assign(no("Three percent through a good vein was enough."), { byPhase: not("given", { 4: "Neurosurgery: look at the CT first. If the ventricles are full, a needle lets the fluid out within minutes." }) }),
  interp: { here: "A drug for the last minutes. She was talking and thirsty." }
},
"tx-saltabs": { early: "Her sodium is normal.", name: "Sodium chloride tablets 2 g three times daily (7 days)", med: 2.44,
  value: "reasonable", rphase: 5, when: "Day 7 onward", result: { action: "Sodium chloride tablets 2 g by mouth three times a day, with food", effect: "Sodium 133 the next morning, 135 the day after." },
  interp: { here: "The cheap half of the treatment, and the half that keeps working when the drip is off. The other half is volume: salt alone in a dry person makes the thirst worse." }
},
"tx-fludro": { early: "Her sodium is normal. Come back to it when the sodium, the weight and the urine say otherwise.", name: "Fludrocortisone 0.1 mg twice daily (6 days)", med: 3.84,
  value: "reasonable", rphase: 5, when: "Day 7 onward", result: { action: "Fludrocortisone 0.1 mg by mouth twice a day, with potassium 40 mEq once a day", effect: "Less salt in the urine from the second day. Lowest potassium 3.5 mmol/L." },
  interp: { here: "It tells the kidney to keep salt. In trials it reduced the loss of salt and water without better outcomes[@Mistry2016]; in one retrospective series delayed ischemia was more frequent with it (39.8% against 26.6%, p = 0.058)[@Sadoul2025]. A fair option, not a must." }
},
"nur-fluidres": { syn: "restrict fluids restrict water less water limit fluids", early: "Her sodium is normal. Keep her volume normal as well: water in, water out, the scale every morning.",
  value: "harm", rphase: 5, when: "Day 7 · 06:40",
  alert: { level: "stop", text: "ICU nurse: fluid restriction is right for SIADH on most wards. What does the scale say? If she is losing salt and water, this takes away the volume her brain needs." },
  result: { action: "Fluid restriction of 1 liter a day, ordered by the night resident for “SIADH”", effect: "Canceled at 07:05 by the ICU attending, before it reached the bedside. She got 1 liter of saline at 07:20 instead." },
  interp: { here: "Same laboratory sheet, opposite treatment. Salt wasting with a small volume, in the days when the arteries narrow, is the wrong moment to give less. The proof that restriction causes infarcts is weak; that it cannot help is clear[@Hasan1990 @Mistry2016]." }
},
"tx-furos": { early: "Her lungs are clear and nothing is swollen. Which fluid should it take away?",
  value: "harm", rphase: 5, when: "Day 7 · 06:45",
  alert: { level: "stop", text: "Pharmacy: a diuretic pushes salt and water out. What does her weight say today?" },
  result: no("The pharmacist read the weights next to the order: 64.4 kg on day 4, 61.3 on day 7."),
  interp: { here: "It would have sped up exactly what was wrong." }
},
"tx-mannitol": { name: "Mannitol 1 g/kg IV (64 g)", early: "For a swollen brain. Her CT shows none, and she is awake.",
  value: "low", rphase: 4, when: "Day 4 · 06:20", alert: { level: "caution", text: "ICU: mannitol makes the kidney pour out water and salt. Is the brain swelling, and can she spare the volume?" },
  result: no("Neurosurgery: look at the CT first. If the ventricles are full, a needle lets the fluid out within minutes and costs her no volume."),
  interp: { here: "For a swollen brain on the way to the operating room. Hers was not swollen." }
},
"tx-acetazol": { early: "For a pressure that has been high for weeks, with swollen discs. Hers are flat.",
  value: "low", rphase: 4, when: "Day 4 · 06:20", result: no("It lowers the making of fluid a little, over days, and it costs salt and water. A drain works in minutes."),
  interp: { here: "For slowly rising pressure with swollen discs, in a clinic." }
},
"tx-kcl": { name: "Potassium chloride 40 mEq by mouth",
  value: "reasonable", rphase: 3, when: "Day 2 · 15:40", result: { action: "Potassium chloride 40 mEq by mouth, once", effect: "Potassium 4.2 mmol/L the next morning." },
  interp: { here: "For the long QT: potassium at 4.0 or higher lowers the risk of a dangerous rhythm." }
},
"tx-mag": {
  value: "reasonable", rphase: 3, when: "Day 2 · 15:30", result: { action: "Magnesium sulfate 2 g IV, once", effect: "For a QTc of 486 ms. No dangerous rhythm on the monitor." },
  interp: { here: "For the heart. For the brain it failed: in 1,203 people a magnesium infusion led to poor outcome in 26.2%, placebo in 25.3%[@DorhoutMees2012]." }
},

/* ================= treatment: narrowed arteries */
"tx-htn-induced": { syn: "raise the blood pressure raise the pressure raise her pressure higher blood pressure pressors pressor vasopressors map goal augment", early: "A higher pressure on purpose: for which deficit? Before the arteries are safe it can kill, and without a new sign it has helped nobody.",
  value: "reasonable", rphase: 6, when: "Day 9 · 06:05",
  result: { action: "Norepinephrine from 0.04 to 0.12 µg/kg/min; goal mean pressure 105 to 115 mm Hg, about 20 above hers", effect: "07:10, mean 112: the left arm is up again, NIHSS 3. The aneurysm is closed, so a higher pressure is far safer than it was on day 2." },
  interp: {
    means: "The only randomized trial stopped after 41 people: poor outcome with raised pressure risk ratio 1.0 (95% CI 0.6 to 1.8), serious side effects 2.1 (0.9 to 5.0)[@Gathier2018].",
    pre: { here: "Raise the pressure, look at the arm, and write down both. If the sign does not move with the pressure, the drip has no reason to stay." }, here: "Few drugs show their effect so plainly: the arm followed the pressure up, down and up again. That shows what this artery needed on that morning, not that the treatment helps people on average. It bought the hours until the artery was opened."
  }
},
"tx-norepi": { syn: "pressors pressor raise the blood pressure drip", early: "A drip that raises her pressure needs a reason you can examine: a new deficit, or a mean below 65.",
  value: "reasonable", rphase: 6, when: "Day 9 · 06:05",
  result: { action: "Norepinephrine from 0.04 to 0.12 µg/kg/min through two forearm veins, for the goal of 105 to 115 mm Hg", effect: "At a mean of 112 mm Hg the left arm is up again." },
  interp: { here: "The drug and the goal belong in one order. On day 2 the same drip would have been dangerous; on day 9 the aneurysm was closed." }
},
"tx-phenyleph": { early: "Nothing today needs a higher pressure.",
  value: "low", rphase: 6, when: "Day 9 · 06:00", result: no("Norepinephrine was chosen: her heart had been weak a week before, and phenylephrine slows it."),
  interp: { here: "Practice varies between units. The goal matters more than the name of the drug." }
},
"tx-milrinone": { early: "For narrowed arteries with a new deficit, when the pressure alone does not help.",
  value: "reasonable", rphase: 6, when: "Day 9 · 08:25", result: no("Neurointervention can reach these arteries this morning. Milrinone is the next step if the narrowing comes back."),
  interp: { here: "In a study without randomization, milrinone was associated with less disability at 6 months (adjusted odds ratio 0.28, 95% CI 0.10 to 0.77)[@Lakhal2021]. It opens arteries and strengthens the heart, and it can drop the pressure she needed." }
},
"tx-cilostazol": { early: "An antiplatelet drug. For which clot?",
  value: "low", rphase: 3, result: no("An antiplatelet drug in the week of a bleed, for a use nobody has approved here."),
  interp: { here: "In a meta-analysis of five studies with 543 people it was associated with less symptomatic narrowing and less infarction[@Saber2018]. The trials are small, and with a drain in place a platelet blocker is a risk she did not have to take." }
},
"tx-clazo": {
  value: "low", minPhase: 3, result: no("Not licensed in this country."),
  interp: { here: "In the global REACT trial it did not reduce clinical deterioration from ischemia: 15.8% against 17.2%[@Mayer2025]. Two trials in Japan, where it is approved, were positive[@Endo2022]." }
},

/* ================= treatment: seizures and alertness */
"tx-lev-load": { early: "Nobody has seen a seizure, and she remembers every minute.", name: "Levetiracetam 60 mg/kg IV load (3,800 mg)",
  value: "low", rphase: 3, when: "Day 2 · 15:00", result: no("No seizure and no clear reason to expect one. The team watches and treats a seizure if it comes."),
  interp: { here: "Seizures after the treatment of an aneurysm are uncommon, about 2% in a review of 56 studies[@Lanzino2011]. In a pooled analysis of people with brain bleeds, injuries and operations, preventive levetiracetam did not clearly lower seizures (odds ratio 0.79, 95% CI 0.53 to 1.16)[@Fang2022]. The guideline does not advise it for everyone[@Hoh2023]." }
},
"tx-lev": { syn: "anticonvulsant seizure prophylaxis prevent seizures keppra", early: "Nobody has seen a seizure, and she remembers every minute.",
  value: "low", rphase: 3, result: no("Nobody has seen a seizure, and a month of tablets would guard against something that has not come. The team watches her and treats a seizure if there is one."),
  interp: { here: "Thirty days of a drug that can make people irritable, for a seizure that has not come." }
},
"tx-fos-load": { early: "Nobody has seen a seizure, and she remembers every minute.", name: "Fosphenytoin 20 mg PE/kg IV load (1,280 mg PE)",
  value: "harm", rphase: 3, when: "Day 2 · 15:10",
  alert: { level: "stop", text: "Pharmacy: nobody has seen a seizure. Fosphenytoin makes the eyes jump and people unsteady for a day. What would you still be able to examine?" },
  result: { action: "Fosphenytoin 20 mg PE/kg IV, stopped after the first dose", effect: "For a day her eyes jumped on looking to either side and she was unsteady on her feet. Nobody could say how much of the third nerve palsy was left." },
  interp: { here: "In 527 people with this illness, more phenytoin was associated with worse function at 14 days (odds ratio 1.5 per quartile, 95% CI 1.3 to 1.8) and with worse thinking still at 3 months[@Naidech2005]." }
},
"tx-pht": { early: "Nobody has seen a seizure, and she remembers every minute.",
  value: "harm", rphase: 3, when: "Day 3 · 21:00",
  alert: { level: "stop", text: "Pharmacy: thirty days of phenytoin, for a seizure nobody saw? It makes people slow and unsteady, and those are the signs you are watching for." },
  result: no("The pharmacist asked for the seizure, and there was none."),
  interp: { here: "The old habit of preventing seizures with phenytoin is gone from the guideline for good reasons." }
},
"tx-naloxone": {
  value: "low", result: Object.assign(no("She is awake, and she has had no opioid."), { byPhase: not("given", { 3: "She is awake. The fentanyl of 12:50 was gone within the hour.", 4: "An opioid makes both pupils small. Hers are 5 and 3 mm, and one tablet of 5 mg nine hours ago does not explain this morning.", 5: "She is awake.", 6: "She is awake. An opioid does not pick the left arm.", 7: "She takes no opioid." }) }),
  interp: { here: "It undoes an opioid within two minutes, and it can make a person in pain vomit and strain. Look at the pupils and the number of breaths before you reach for it." }
},
"tx-loraz": { early: "She is tired enough. Sleepiness is the first thing everybody here is watching for.", name: "Lorazepam 1 mg by mouth", med: null, chg: null,
  value: "harm", rphase: 3, when: "Day 2 · 22:00", alert: { level: "caution", text: "Nurse: the one thing I watch for every hour is sleepiness. Shall I make her sleepy?" },
  result: { action: "Lorazepam 1 mg by mouth", effect: "Slept until 06:00. At 02:00 and 04:00 the nurse could not tell sleep from trouble, and had to shake her." },
  interp: { here: "On the first night, a tired patient is safer than a sedated one. Dark room, earplugs, a quiet hour between the checks." }
},
"tx-melatonin": { early: "It is noon.",
  value: "low", rphase: 3, when: "Day 3 · 21:00", result: { action: "Melatonin 3 mg at bedtime", effect: "She slept between the hourly checks, as before." },
  interp: { here: "Harmless, and no match for a nurse who wakes her every hour for a good reason." }
},

/* ================= treatment: infection, clots, general */
"tx-acyclovir": { name: "Acyclovir 10 mg/kg IV every 8 h (640 mg, first 24 h)", value: "low", when: "Day 2 · 11:45", result: no("Awake, clear, no fever, no seizure: not an encephalitis."), interp: { here: "Never wait with it when encephalitis is likely. Here it is not." } },
"tx-ceftriax": { value: "low", when: "Day 2 · 11:45", result: no("No fever, a normal white count, a neck that turns freely. Not meningitis."), interp: { here: "If a spinal tap had been cloudy, or she had a fever, this would be the first drug and not the last." } },
"tx-vanc": { name: "Vancomycin 20 mg/kg IV (1,250 mg), first dose", value: "low", when: "Day 2 · 11:45", result: no("No infection to treat."), interp: { here: "Nothing in her story or her blood points to bacteria." } },
"tx-cefazolin": { early: "One dose before the skin is cut. Nobody is about to cut.",
  value: "reasonable", rphase: 4, when: "Day 4 · 07:35", result: { action: "Cefazolin 2 g IV, once, 15 minutes before the drain", effect: "Given at 07:35, before the skin was cut." },
  interp: { here: "One dose before the skin is cut. No antibiotic for as long as the drain stays: it would only choose the bacteria." }
},
"tx-hep-ppx": { early: "Not yet. Until the cause of this headache has been found and treated, and no needle or drain has to go into her head, sleeves on both legs do the job.",
  value: "reasonable", rphase: 5, when: "Day 5 · 08:00 onward", result: { action: "Heparin 5,000 units under the skin every 8 hours", effect: "No clot in the legs, no bleed along the drain." },
  interp: { here: "The right time is a day after the drain, with a CT that shows no bleed along it. Before the aneurysm was closed, compression sleeves did the job." }
},
"tx-enox-ppx": { early: "Not yet. Until the cause of this headache has been found and treated, and no needle or drain has to go into her head, sleeves on both legs do the job.",
  value: "low", rphase: 5, when: "Day 5 · 08:00", result: no("Heparin wears off in hours and can be reversed. With a drain in the head, that matters."),
  interp: { here: "Once the drain is out and nobody plans an operation, either drug will do." }
},
"tx-bowel": {
  value: "reasonable", rphase: 3, when: "Day 3 onward", result: { action: "Senna 17.2 mg at bedtime and polyethylene glycol 17 g in the morning", effect: "Bowels open every other day, without straining." },
  interp: { here: "She said she had not dared to go to the toilet properly since Tuesday. Straining raises the pressure in the head; opioids make it worse." }
},
"tx-famotidine": { early: "She breathes on her own and can eat. Her stomach is not the problem.", value: "low", rphase: 3, when: "Day 3", result: no("She breathes on her own and eats from day 3."), interp: { here: "Stress ulcers are a problem of ventilated and shocked patients." } },
"tx-insulin-ss": { value: "low", result: no("Her glucose has stayed below 140 mg/dL."), interp: { here: "Treat high sugar when it is there." } },
"tx-nicotine": {
  value: "reasonable", rphase: 3, when: "Day 3 · 09:00 onward", result: { action: "Nicotine patch 14 mg per 24 hours, a new place every day, for six weeks; then 7 mg for two weeks", effect: "No craving that woke her." },
  interp: { here: "Patches were not associated with more narrowing of the arteries in a matched cohort[@Carandang2011]. A smoker who is not treated leaves the hospital and smokes." }
},

/* ================= nursing and safety */
"nur-neuro-q1h": {
  value: "core", rphase: 2, when: "Day 2 · 11:58 onward", result: { action: "Alertness, both pupils in millimeters, face, arm drift and speech: every 15 minutes in the emergency department, then every hour", effect: "Unchanged at 11:57 and 12:15: right 5.0 mm slow, left 3.0 mm brisk, no drift." },
  interp: { here: "The monitor cannot see a pupil or an arm. Every surprise of the next two weeks will be found by a nurse with a penlight, so write the numbers down each time." }
},
"nur-neuro-q4h": {
  value: "low", when: "Day 2 · 11:58 onward", result: { action: "Neuro checks every 4 hours", effect: "Changed to every 15 minutes after neurology's note." },
  interp: { pre: { here: "Four hours are long while nobody knows what this is." }, here: "Four hours is long enough for a second bleed or a brain without blood to become permanent." }
},
"nur-sah": { syn: "visitors bleed precautions dark room",
  value: "core", rphase: 3, when: "Day 2 · 14:35 onward", result: { action: "Quiet, dark room, head up 30 degrees, stool softener, two visitors at a time, no straining, no caffeine", effect: "She sleeps between the checks." },
  interp: { here: "None of these was tested in a trial. All are cheap, and they keep the blood pressure from peaking before the aneurysm is closed." }
},
"nur-bp-goal": { syn: "bp control blood pressure control",
  value: "core", rphase: 3, when: "Day 2 · 12:50 onward", result: { action: "Before the aneurysm is closed: call if systolic stays above 160 mm Hg or the mean falls below 65. After 18:34: no limit below 200, mean above 65", effect: "Never needed a drip on day 2." },
  interp: { here: "Two limits, two reasons: too high risks a second bleed while it is open; too low starves the brain at any time. The guideline names a floor of 65 and no ceiling with proof behind it[@Hoh2023]." }
},
"nur-tele": {
  value: "core", rphase: 3, when: "Day 2 · 14:35 onward", result: { action: "Continuous ECG monitoring in the neuro ICU", effect: "Sinus rhythm, 78 to 96, no pauses, no dangerous rhythm." },
  interp: { here: "For the QTc of 486 ms and a heart under stress. It stays on until the QTc is back to normal." }
},
"nur-io": { syn: "weight every day daily weight weigh her every morning scale",
  value: "core", rphase: 3, when: "Day 2 · 14:45 onward", result: { action: "Every milliliter in and out; the scale every morning at 06:00, before breakfast", effect: "Day 3: 64.3 kg, 2.9 liters in, 2.1 liters of urine." },
  interp: { here: "In this illness the kidney can start to waste salt without warning. The scale sees it before the laboratory does. It costs one trip to the scale a day." }
},
"nur-scd": {
  value: "core", rphase: 3, when: "Day 2 · 14:45", result: { action: "Compression sleeves on both legs", effect: "On, except when she walks." },
  interp: { here: "Blood clots without a blood thinner on board, until the aneurysm is closed and any drain is safe." }
},
"nur-hob30": {
  value: "core", when: "Day 2 · 11:58 onward", result: { action: "Head of the bed at 30 degrees", effect: "More comfortable, and the pressure in the head a little lower." },
  interp: { here: "Flat is for a stroke with a blocked artery. Hers is not one." }
},
"nur-flat": {
  value: "low", when: "Day 2 · 11:58", result: { action: "Bed flat for an hour, then up again", effect: "Headache worse, no other change." },
  interp: { here: "It helps blood reach a brain behind a blocked artery. Here it raises the pressure in the head." }
},
"nur-npo": {
  value: "core", rphase: 2, when: "Day 2 · 12:05 onward", result: { action: "Nothing by mouth except medicines, from noon", effect: "Mouth swabs, and a promise of tea." },
  interp: { here: "She may need an anesthetic today. Say why: she had promised herself lunch." }
},
"nur-bedrest": { syn: "bed rest stay in bed",
  value: "reasonable", rphase: 3, when: "Day 2 · 14:35 to 19:20", result: { action: "Bed rest until the aneurysm is closed", effect: "Five hours." },
  interp: { here: "Common practice without a trial, for the hours before the aneurysm is closed. After that it turns into a risk: weak legs, clots, pneumonia." }
},
"nur-mobility": {
  value: "reasonable", rphase: 3, when: "Day 3 · 08:00 onward", result: { action: "Out of bed from the first morning: chair, then the corridor, twice a day", effect: "Day 3: tea and toast in the chair, 20 meters with physical therapy." },
  interp: { here: "In a controlled study, each step of mobilization in the first four days after the aneurysm was closed went with 30% less severe narrowing of the arteries, and nothing got worse[@Karic2017]." }
},
"nur-temp": {
  value: "reasonable", rphase: 3, when: "Day 2 · 14:35 onward", result: { action: "Temperature every 4 hours, acetaminophen, a cool room", effect: "36.9 to 37.5 °C on the first days." },
  interp: { here: "A fever makes a hungry brain hungrier. Look for the cause before you treat the number: lungs, urine, veins, and any line that goes into the body." }
},
"nur-glucose": {
  value: "low", rphase: 3, when: "Day 3", result: { action: "Finger-prick glucose every 6 hours", effect: "Between 92 and 108 mg/dL on day 3." },
  interp: { here: "Useful in people with diabetes or on steroids. For her it was a fifth needle a day." }
},
"nur-foley": {
  value: "low", rphase: 3, when: "Day 2 · 16:55", result: { action: "Catheter during the procedure, out at 22:00", effect: "Urine measured in a jug after that." },
  interp: { here: "She can use a bedpan and a jug. Every extra day of a catheter is a chance for a urinary infection." }
},
"nur-seizure": { value: "low", rphase: 3, when: "Day 2 · 14:35", result: { action: "Padded rails, suction and oxygen at the bed", effect: "Never used." }, interp: { here: "In an ICU bed all of it is there anyway." } },
"nur-fall": { value: "reasonable", rphase: 3, when: "Day 3 onward", result: { action: "Slippers with grip, help to the bathroom, bed alarm at night", effect: "No fall." }, interp: { here: "She sees double up and to the left, where the call light hangs." } },
"nur-delirium": { value: "reasonable", rphase: 3, when: "Day 2 onward", result: { action: "Glasses on, clock in view, light in the day, dark at night", effect: "Oriented on every check." }, interp: { here: "Every new confusion is a new question about the brain. Remove the confusion that a dark room and no glasses can make." } },
"nur-iv": { value: "reasonable", rphase: 2, when: "Day 2 · 12:00", result: { action: "Two lines: right forearm 18 G for contrast, left forearm 20 G", effect: "Both good on day 3." }, interp: { here: "One for contrast, one for whatever happens next. Ask for the big one in the arm nearer the scanner." } },
"nur-patch": {
  value: "reasonable", rphase: 3, result: { action: "Tape over the right lens of her reading glasses, or a patch, for reading", effect: "She reads again. The other side of the bed and the stairs without it." },
  interp: { here: "It treats a symptom while the nerve heals. For stairs both eyes are better: judging distance needs them." }
},
"nur-driving": {
  value: "core", rphase: 7, when: "Day 23 · 11:00", result: { action: "No driving until the double vision is gone and ophthalmology agrees. In writing, to her and to Mr. Raman", effect: "She drove again from week 9." },
  interp: { here: "Double vision to one side is a blind side at a crossroads. Also part of the plan: no lifting over 5 kg for 6 weeks." }
},
"nur-discharge": { syn: "discharge home send her home let her go home go home", early: "Nurse: gladly, as soon as somebody can tell me what this headache is. The first line of the sheet is the diagnosis.",
  value: "core", rphase: 7, when: "Day 23 · 11:00", result: { action: "Written instructions, read aloud with her husband: when to call an ambulance, no triptans, no cigarettes, work not before week 8", effect: "She corrected one date." },
  interp: { here: "Sudden headache, new droop, weakness, a seizure or a person who is hard to wake: call an ambulance. Slow walking and wet sheets over weeks: call the clinic the same day." }
},
"nur-code": {
  value: "core", rphase: 3, when: "Day 2 · 15:50", result: { action: "Full code; decision maker if she cannot speak: her husband", effect: "Both present, both agreed." },
  interp: { here: "Asked while she could answer, and before an anesthetic. A day may come when she cannot, and he will know what she wants." }
},
"nur-spo2": { value: "low", rphase: 3, when: "Day 2 · 14:35 onward", result: { action: "Finger sensor on, with the monitor", effect: "97 to 98% on room air." }, interp: { here: "Part of any monitored bed. It changes nothing while she breathes normally." } },
"nur-restraint": { early: "She is calm and clear.", value: "low", rphase: 4, when: "Day 4 · 05:55", result: no("Confused and slow is not pulling at lines. The nurse stayed, and called for the CT."), interp: { here: "Tying hands down makes confusion worse and hides its reason." } },
"nur-stockings": { value: "low", rphase: 3, when: "Day 3", result: no("The compression sleeves are on, and she walks."), interp: { here: "For blood pressure that drops on standing. Hers does not." } },
/*ITEMS*/
};
/* an echo that nobody had asked for before: the report of day 2 and the reason why it is not repeated; on day 9 the new one */
Object.assign(items.tte.result, { byPhase: Object.fromEntries([4, 5].map(k => [k, { text: "Done on day 2 at 15:10. " + TTEREP[k] + "\n" + items.tte.result.text }]).concat([[6, { ...items["tte-9"].result, rows: pad(items["tte-9"].result.rows), when: items["tte-9"].when }]])) });

/* ---------- things the catalog lacks */
const extra = [
{ id: "iop", cat: "eye", kind: "bedside", name: "Intraocular pressure (tonometry)", syn: "tonometry eye pressure glaucoma applanation tonopen", tat: "10 min" },
{ id: "tx-nicotine", cat: "tx-neuro", kind: "tx", name: "Nicotine patch 14 mg per 24 h", syn: "nicotine smoking cessation patch tobacco", tat: "1 h" },
{ id: "tx-cefazolin", cat: "tx-id", kind: "tx", name: "Cefazolin 2 g IV, once", syn: "cefazolin antibiotic prophylaxis drain surgery", tat: "1 h" },
{ id: "tx-nimo-iv", cat: "tx-vasc", kind: "tx", name: "Nimodipine oral solution, injected into a vein", syn: "nimodipine iv intravenous infusion", tat: "1 h" },
{ id: "tx-clazo", cat: "tx-vasc", kind: "tx", name: "Clazosentan IV infusion", syn: "clazosentan pivlaz endothelin", tat: "1 day" },
{ id: "tx-nimo-30", cat: "tx-vasc", kind: "tx", name: "Nimodipine 30 mg by mouth every 2 h", syn: "nimodipine split smaller dose half dose low blood pressure hypotension after nimodipine", tat: "1 h" },
/* the same test on another day, latest day first: “repeat” takes the first one that can be ordered */
{ id: "ct-head-9", cat: "ct", kind: "img", name: "CT head without contrast, day 9", syn: "ct brain noncontrast head repeat again follow-up", cpt: ["70450"], med: 106.55, chg: 563.09, tat: "30 min" },
{ id: "ct-head-4", cat: "ct", kind: "img", name: "CT head without contrast, day 4", syn: "ct brain noncontrast head repeat again follow-up hydrocephalus ventricles", cpt: ["70450"], med: 106.55, chg: 563.09, tat: "30 min" },
{ id: "cta-9", cat: "ct", kind: "img", name: "CT angiography, head and neck, day 9", syn: "ct angiogram vessels repeat again follow-up vasospasm narrowing", cpt: ["70471"], med: 376.76, chg: 2312.63, tat: "30 min" },
{ id: "mri-dwi-14", cat: "mri", kind: "img", name: "MRI brain, rapid stroke protocol, day 14", syn: "mri diffusion infarct repeat follow-up", cpt: ["70551"], med: 195.4, chg: 1290.96, tat: "30 min" },
{ id: "ecg-90", cat: "bed", kind: "bedside", name: "ECG, 12-lead, day 90", syn: "electrocardiogram ekg qtc repeat follow-up", cpt: ["93000"], med: 15.36, chg: 69.03, tat: "10 min" },
{ id: "ecg-9", cat: "bed", kind: "bedside", name: "ECG, 12-lead, day 9", syn: "electrocardiogram ekg qtc repeat follow-up", cpt: ["93000"], med: 15.36, chg: 69.03, tat: "10 min" },
{ id: "tte-9", cat: "card", kind: "img", name: "Transthoracic echocardiogram, day 9", syn: "echo ejection fraction repeat follow-up heart", cpt: ["93306"], med: 196.73, chg: 690.55, tat: "Same day" },
{ id: "trop-2", cat: "chem", kind: "lab", name: "Troponin, high-sensitivity, repeat after 3 h and next morning", syn: "troponin serial trend again", cpt: ["84484"], med: 24.94, chg: 202.68, tat: "1 h" },
{ id: "cbc-7", cat: "heme", kind: "lab", name: "CBC with differential, day 7", syn: "blood count hemoglobin hematocrit repeat", cpt: ["85025"], med: 7.77, chg: 37.12, tat: "1 h" },
{ id: "cbc-4", cat: "heme", kind: "lab", name: "CBC with differential, day 4, with INR", syn: "blood count platelets coagulation repeat before drain", cpt: ["85025", "85610"], med: 12.06, chg: 61.3, tat: "1 h" },
{ id: "bmp-9", cat: "chem", kind: "lab", name: "Basic metabolic panel, day 9", syn: "sodium potassium creatinine glucose repeat", cpt: ["80048"], med: 8.46, chg: 47.97, tat: "1 h" },
{ id: "bmp-7", cat: "chem", kind: "lab", name: "Basic metabolic panel, day 7", syn: "sodium potassium creatinine glucose repeat", cpt: ["80048"], med: 8.46, chg: 47.97, tat: "1 h" },
{ id: "bmp-4", cat: "chem", kind: "lab", name: "Basic metabolic panel, day 4", syn: "sodium potassium creatinine glucose repeat", cpt: ["80048"], med: 8.46, chg: 47.97, tat: "1 h" },
{ id: "osm-7", cat: "chem", kind: "lab", name: "Osmolality, serum, second sample (day 7)", syn: "osmolality hyponatremia", cpt: ["83930"], med: 6.61, chg: 65.16, tat: "2 h" },
{ id: "urine-7", cat: "urine", kind: "lab", name: "Urine sodium and osmolality, second sample (day 7)", syn: "urine sodium siadh salt wasting", cpt: ["84300", "83935"], med: 11.88, chg: 108.75, tat: "2 h" },
{ id: "ceeg-9", cat: "neph", kind: "img", name: "EEG, continuous video monitoring, day 8 to day 9", syn: "continuous eeg trend repeat", cpt: ["95715", "95720"], med: null, chg: null, tat: "24 h" },
{ id: "c-nsgy-4", cat: "cons", kind: "consult", name: "Consult to neurosurgery, day 4", syn: "neurosurgery drain evd hydrocephalus neurosurgeon again", cpt: ["99222"], med: 116.9, chg: 383.78, tat: "20 min" },
{ id: "c-nir-9", cat: "cons", kind: "consult", name: "Consult to neurointerventional surgery (neuro-IR), day 9", syn: "neurointervention angioplasty verapamil spasm narrowing again", cpt: ["99222"], med: 116.9, chg: 383.78, tat: "20 min" }
, { id: "tx-ns-7", cat: "tx-icu", kind: "tx", name: "Normal saline 1 L IV over 2 hours, day 7", syn: "normal saline bolus fluid volume iv fluids sodium chloride liter again repeat", med: 2.26, chg: 19.69, basis: "J7030 (Part B drug limit)", tat: "15 min" },
{ id: "tx-ns-9", cat: "tx-icu", kind: "tx", name: "Normal saline 500 mL IV, day 9", syn: "normal saline bolus fluid volume iv fluids sodium chloride again repeat", med: 1.39, chg: 18.03, basis: "J7040 (Part B drug limit)", tat: "15 min" },
{ id: "c-em", cat: "cons", kind: "consult", name: "Call back to emergency medicine", syn: "emergency medicine physician attending emergency doctor ed er who called referring colleague", med: 0, chg: 0, basis: "A call between colleagues, not billed", tat: "5 min" }
/*EXTRA*/
];

CASEPACK({ id: "thunder", refs: {
  English2025: { pmid: "39655786", doi: "10.1056/NEJMoa2410962", au: ["English SW", "Delaney A", "Fergusson DA"], n: 39, title: "Liberal or Restrictive Transfusion Strategy in Aneurysmal Subarachnoid Hemorrhage", j: "N Engl J Med", y: 2025, v: "392", i: "11", p: "1079-1088" },
  Karic2017: { pmid: "27058204", doi: "10.3171/2015.12.JNS151744", au: ["Karic T", "Røe C", "Nordenmark TH"], n: 6, title: "Effect of early mobilization and rehabilitation on complications in aneurysmal subarachnoid hemorrhage", j: "J Neurosurg", y: 2017, v: "126", i: "2", p: "518-526" },
  Saber2018: { pmid: "30093204", doi: "10.1016/j.jstrokecerebrovasdis.2018.06.027", au: ["Saber H", "Desai A", "Palla M"], n: 6, title: "Efficacy of Cilostazol in Prevention of Delayed Cerebral Ischemia after Aneurysmal Subarachnoid Hemorrhage: A Meta-Analysis", j: "J Stroke Cerebrovasc Dis", y: 2018, v: "27", i: "11", p: "2979-2985" },
  Fang2022: { pmid: "34286461", doi: "10.1007/s12028-021-01296-z", au: ["Fang T", "Valdes E", "Frontera JA"], n: 3, title: "Levetiracetam for Seizure Prophylaxis in Neurocritical Care: A Systematic Review and Meta-analysis", j: "Neurocrit Care", y: 2022, v: "36", i: "1", p: "248-258" },
  Rosenthal2018: { pmid: "29659050", doi: "10.1002/ana.25232", au: ["Rosenthal ES", "Biswal S", "Zafar SF"], n: 19, title: "Continuous electroencephalography predicts delayed cerebral ischemia after subarachnoid hemorrhage: A prospective study of diagnostic accuracy", j: "Ann Neurol", y: 2018, v: "83", i: "5", p: "958-969" },
  Baharoglu2016: { pmid: "27178479", doi: "10.1016/S0140-6736(16)30392-0", au: ["Baharoglu MI", "Cordonnier C", "Al-Shahi Salman R"], n: 13, title: "Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH): a randomised, open-label, phase 3 trial", j: "Lancet", y: 2016, v: "387", i: "10038", p: "2605-2613" },
  Kato2016: { pmid: "27904122", doi: "10.2169/internalmedicine.55.7185", au: ["Kato Y", "Hayashi T", "Mizuno S"], n: 7, title: "Triptan-induced Reversible Cerebral Vasoconstriction Syndrome: Two Case Reports with a Literature Review", j: "Intern Med", y: 2016, v: "55", i: "23", p: "3525-3528" }
/*REFS*/
  , Cahill2005: { pmid: "15804471", doi: "10.1016/j.jamcollsurg.2004.11.002", au: ["Cahill RA", "McGreal GT", "Crowe BH"], n: 7, title: "Duration of increased bleeding tendency after cessation of aspirin therapy", j: "J Am Coll Surg", y: 2005, v: "200", i: "4", p: "564-73" }
}, alias: Object.fromEntries(["emergency medicine", "emergency medicine attending", "emergency physician", "emergency doctor", "emergency attending", "emergency department", "emergency room", "emergency", "ed", "er", "ed attending", "ed physician", "ed doctor", "er doctor", "er physician"].map(w => [w, "c-em"])), orders: { items, extra,
resulted: ["cbc", "bmp", "coag", "hcg", "ct-head"], reason: "severe headache for two days",
prefs: ["ct-head", "ct-head-9", "ct-head-4", "tx-suma", "lp", "mri-brain-wo", "c-headache", "cta-hn", "tx-ketorolac", "ecg", "esr", "c-nsgy", "tx-metoclo", "tcd", "mra-head", "eeg", "trop", "nur-neuro-q1h", "tx-nicardipine", "tte", "tx-heparin", "mrv", "tx-lev-load", "c-cards", "tx-ondans", "c-ethics", "type-screen", "c-nrad", "tx-apap"],
sets: [
  { id: "set-ed", name: "Severe headache, emergency department", items: ["cbc", "bmp", "coag", "hcg", "ct-head", "tx-metoclo", "tx-apap", "tx-ns"] },
  { id: "set-mig", name: "Acute migraine: infusion and discharge", items: ["tx-ketorolac", "tx-dhe", "tx-dex", "tx-suma", "nur-discharge", "c-headache"] },
  { id: "set-all", name: "Headache, complete work-up", items: ["mri-brain-wwo", "mra-head", "mra-neck", "mrv", "ctv", "lp", "csf-me", "esr", "crp", "a1c", "lipid", "tsh", "co-ox", "uds", "eeg", "vf", "ct-sinus", "c-headache", "c-neuroimm"] },
  { id: "set-eye", minPhase: 2, name: "Sudden headache with a new third nerve palsy", items: ["cta-hn", "ecg", "trop", "type-screen", "nur-neuro-q1h", "nur-npo", "nur-hob30", "nur-iv", "c-nsgy", "c-nir"] },
  { id: "set-nicu", minPhase: 3, name: "Neuro ICU admission: bleed around the brain", items: ["tx-nimodipine", "tx-mivf", "tx-apap", "tx-oxycod", "tx-bowel", "nur-neuro-q1h", "nur-sah", "nur-bp-goal", "nur-tele", "nur-io", "nur-scd", "na-serial", "tcd", "tte", "art-line", "c-pharm", "c-pt"] },
  { id: "set-drowsy", minPhase: 4, name: "Hard to wake in the neuro ICU", items: ["ct-head-4", "bmp-4", "cbc-4", "eeg", "c-nsgy-4"] },
  { id: "set-na", minPhase: 5, name: "Low sodium, standard set of the ward", items: ["bmp-7", "osm-serum", "urine-lytes", "uric", "tsh", "cortisol", "nur-fluidres"] },
  { id: "set-new", minPhase: 6, name: "New neurologic sign in the neuro ICU", items: ["cta-ctp", "tx-htn-induced", "bmp-9", "ecg-9", "tte-9", "c-nir-9"] }
]
/*SETS*/
}
, cost: {
team: ["cbc", "bmp", "coag", "hcg", "ct-head", "cta-hn", "ecg", "trop", "trop-2", "bnp", "mg", "type-screen", "tte", "angio-brain", "coil", "tcd", "na-serial", "osm-serum", "urine-lytes", "uric", "cortisol", "tsh", "evd", "csf-cells", "csf-prot", "csf-glu", "csf-gram", "csf-xantho", "bmp-4", "cbc-4", "ct-head-4", "cta-ctp", "tte-9", "ecg-9", "cbc-7", "ia-vaso", "mri-dwi-14", "art-line", "moca",
  "c-nsgy", "c-nir", "c-nicu", "c-cards", "c-anes", "c-pharm", "c-nsgy-4", "oph", "c-nir-9", "c-pt", "c-ot", "c-slp", "c-sw", "c-cm",
  "tx-metoclo", "tx-diphen", "tx-apap", "tx-ns", "tx-ns-7", "tx-ns-9", "tx-fentanyl", "tx-nimodipine", "tx-nimo-30", "tx-mag", "tx-kcl", "tx-mivf", "tx-oxycod", "tx-bowel", "tx-nicotine", "tx-cefazolin", "tx-hep-ppx", "tx-hts3", "tx-saltabs", "tx-fludro", "tx-htn-induced", "tx-amlodipine",
  "nur-neuro-q1h", "nur-sah", "nur-bp-goal", "nur-tele", "nur-io", "nur-scd", "nur-hob30", "nur-npo", "nur-mobility", "nur-patch", "nur-code", "nur-driving", "nur-discharge"],
drg: "020",
labels: { team: "17 days in the neuro ICU, two procedures", core: "the tests that decided, bed not counted", reasonable: "plus hormones, MRI, EEG, therapists, bed not counted", teamLong: "Every order of the real course, day 2 to day 23." },
ideal: {
  core: ["cbc", "bmp", "coag", "hcg", "ct-head", "cta-hn", "ecg", "trop", "type-screen", "tte", "angio-brain", "coil", "tx-nimodipine", "tx-apap", "tx-mivf", "tcd", "na-serial", "osm-serum", "urine-lytes", "ct-head-4", "evd", "csf-xantho", "tx-hts3", "cta-ctp", "c-nsgy", "c-nir", "c-nicu", "nur-neuro-q1h", "nur-bp-goal", "nur-io", "nur-scd", "nur-tele", "nur-discharge"],
  reasonable: ["mg", "trop-2", "cortisol", "tte-9", "mri-dwi-14", "ceeg", "tx-htn-induced", "ia-vaso", "tx-saltabs", "tx-fludro", "tx-nicotine", "tx-bowel", "c-cards", "c-pharm", "c-anes", "oph", "c-pt", "c-ot", "c-slp", "c-sw", "moca"],
  deferred: ["tx-hep-ppx", "tx-amlodipine", "neuropsych", "c-genetics"],
  steps: [
    "<b>At the bedside, for nothing:</b> ask how fast it came. Look at the neck, and at both pupils in bright light and in the dark. That is where the plan changed, and it cost a penlight.",
    "<b>Before noon:</b> after the plain CT, a CT angiogram of the head and neck, because the pupil points to an artery. ECG, troponin, blood group. No triptan, no antiplatelet drug, no heparin.",
    "<b>The same day:</b> neurosurgery, neurointervention, neuro ICU. Close the aneurysm, start nimodipine by mouth for 21 days, look at the heart before treating the ECG.",
    "<b>The two weeks after:</b> hourly checks, daily Doppler, sodium and weight. For drowsiness a CT and, if the ventricles grew, a drain. For a falling sodium, salt and volume, never less fluid. For a new sign on days 4 to 14, raise the pressure and scan within the hour.",
    "<b>Afterwards:</b> no cigarettes, a treated blood pressure, a catheter angiogram at 6 months, and a scan for her brother and her sister."
  ]
},
pearls: [
  "The clock decides what a CT is worth. Within 6 hours a modern CT found 121 of 121 bleeds; after that it missed 17 of 119[@Perry2011]. Hers was at hour 40: $107 of Medicare money and a normal picture, which her pupil overruled.",
  "A CT angiogram of head and neck costs $377 (Medicare) and minutes. A lumbar puncture first would have cost $165, the fluid tests and about 70 minutes, and the same scan would have followed.",
  "Relief after metoclopramide is not evidence. Among people whose bleed was missed at first, migraine or tension headache was the most common wrong label (36%)[@Kowalski2004].",
  "The bill is written by the bleed, not by the tests. Medicare pays about $57,000 for an admission like hers (MS-DRG 020), and hospitals charge about $407,000 on average.",
  "Three drugs that trials took off the list for this illness, and none is missed: tranexamic acid (good outcome 60% against 64%)[@Post2021], magnesium (poor outcome 26.2% against 25.3%)[@DorhoutMees2012], simvastatin (common odds ratio 0.97)[@Kirkpatrick2014]. One pill that stays: nimodipine by mouth, about $354 for 21 days, brain infarction 22% against 33%[@Pickard1989].",
  "Fluid restriction costs nothing and could have cost her brain. Sodium 128 with a weight 3 kg down is salt wasting: give both back. After an aneurysm bled, sodium fell in 34% of people, and ischemia was twice as frequent in them[@Hasan1990].",
  "The echo ($197) kept her off heparin. Deep T waves and a troponin of 62 are not a heart attack until someone has looked at the heart.",
  "Two affected first-degree relatives raise the odds of a bleed far more than one: 51.0 (95% CI 8.56 to 1117) against 2.15 (1.77 to 2.59)[@Bor2008]. An MR angiogram for a brother or a sister costs $215 (Medicare)."
],
caveat: "Medicare amounts: CMS physician, laboratory and inpatient schedules for 2026 (FY2026 for the admission), without geographic adjustment. Charges: national averages of submitted charges, 2024. Drugs and nursing without a public price are not counted. No amount is what a patient pays."
}
/*COST*/
});
})();
