/* The teaching path of the case mg: path, slides, quiz, glossary, questions. Charts and five references: charts.js. Figures: widgets.js (guide: work/mg/FIGURES.md).
   Until the slide "dx" nothing names the disease, and no citation has a title that does (work/mg/spoiler_audit.mjs). */
CASEPACK({ id: "mg",

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
{ id: "p-goals", phase: 1, slide: "goals", t: .5, title: "How this hour works",
  say: "You are the neurology consult team on a Sunday afternoon. The chart is live: ask him anything, examine him, order what you like. Votes are by fingers held against your chest, so nobody is put on the spot. Once you will count on your own breath." },
{ id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
  act: { rp: "ddx", clock: { t: "Day 0, 16:20", k: [["Visit", "third in 50 days"], ["Blood thinners", "two"]] } },
  say: "Harold Lindqvist is 71, a retired machinist who sings bass in a church choir. He lives upstairs in his son Erik’s house, with Erik’s wife Joanna and his grandson Theo, who is nine; his wife Margit died four years ago, and his sister Karin rings from Duluth every Sunday evening. This is his third visit in seven weeks for slurred speech and double vision, and the first two were gone by midnight. Three brain scans are clear. He has taken two blood thinners every day. The team asks a fair question: if it keeps coming, is there a source of clots in the heart that nobody has found? The panel on the right is yours: write down what you think of, and rank it.",
  ask: "What would have to be true for a loop recorder to be his next step?",
  consider: ["Each spell would have to be a small stroke that dissolved: sudden, complete within minutes, gone within hours.", "The clots would have to come from the heart or an artery. Echo, vessel pictures and fourteen days of heart rhythm found no source.", "Somebody would have to know how each spell began. The notes do not say."] },
{ id: "p-spells", phase: 1, tab: "history", t: 1, title: "History: three spells",
  act: { hx: ["hx-today", "hx-spells", "hx-focal", "hx-double", "hx-speech", "hx-son"] },
  say: "He tells it in order and stops for air between the pieces. The first time it was his grandson’s birthday. The second time it was a Sunday, and today he woke with it. His speech goes thick, he sees two of everything, and nothing is numb or weak on one side.",
  ask: "What in this story fits a spell from a blocked artery, and what does not?",
  consider: ["It fits: his age, his blood pressure, speech and eyes failing together, which points to the back of the brain.", "It fits badly: the double vision goes away when he closes either eye, and it comes and goes within one evening.", "Nobody has asked him yet how a spell begins, and how it ends."] },
{ id: "p-visits", phase: 1, slide: "visits", t: 1, title: "The case for a TIA",
  say: "This is the team’s case, and it is not a bad one. High blood pressure, high cholesterol, speech and eyes failing together, gone within hours. The clear scans do not speak against it either.",
  ask: "If the scan cannot decide, what can?",
  consider: ["The story: how it starts, how it stops, what he was doing.", "The examination, done twice. What a stroke has taken is still missing an hour later."],
  faq: [["How often does an early scan miss a stroke in the back of the brain?", "In about 19% in one series[@Oppenheim2000]. A clear first scan is not the end of the question."], ["Why was he never given clot-dissolving treatment?", "The first time the symptoms were mild and not disabling. Today he was last seen well the evening before."]] },
{ id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: before you answer the page",
  say: "Cardiology has a slot tomorrow at ten. Before you say yes or no, choose what you do first.",
  ask: "Vote. Then say what you expect to find.",
  consider: ["His family doctor examined him on a Monday at 08:30 and found nothing. Both earlier spells came in the evening.", "Look at him at the hour when he says he is worst."] },
{ id: "p-look", phase: 1, tab: "exam", t: .5, title: "At the bedside, 16:50",
  act: { ex: ["ge-gen", "ge-vitals", "ms-lang", "cn2-pup", "ld-rest"], clock: { t: "Day 0, 16:50", k: [["Lid opening, right", "9 mm"], ["Left", "7 mm"]] } },
  say: "He sits propped up, with his chin resting on his left hand and both lids half down. His first sentence is clear. His pupils are quick and equal, and he names a caliper and a chuck key without a mistake. You put a ruler on the lids: the right eye is open by 9 millimeters, the left by 7. Ten is usual.",
  ask: "The nurse says he looks tired. Is he?",
  consider: ["Look at his forehead. The furrows are the brow holding up the lids, which a sleepy man does not do.", "The normal pupils matter: a third nerve pressed by an aneurysm, the dangerous cause of a drooping lid, often widens the pupil."] },
{ id: "p-lids", phase: 1, slide: "lids", t: 1, title: "One minute of looking up",
  say: "The ruler tells you where the lids are now. It does not tell you what they do. Ask him to look up at your finger, and watch for one minute. Then hold up the lid that hangs lower and look at the other eye. Then down for fifteen seconds, and quickly straight ahead.",
  ask: "Say nothing yet. What happened to the left lid during that minute?",
  consider: ["The left sank from 7 to 4 millimeters, the right from 9 to 6. “I’m not falling asleep,” he says.", "Hold the left one up and the right one falls. Both lids share one signal from the brain; when the weak lid is lifted for him, less is sent.", "The twitch: fifteen seconds of looking down is a rest for the lid. It shoots up too far and tires again within a second."] },
{ id: "p-breath", phase: 2, slide: "breath", t: 1.5, title: "Count with him",
  act: { ex: ["br-vc", "br-pattern", "br-count", "br-flat", "br-cough", "br-secr"], ord: ["fvc-nif", "breath-count", "abg", "c-resp"], clock: { t: "Day 0, 17:00", k: [["In hospital since", "07:05"], ["Breathing measured", "first time"]] } },
  say: "Five o’clock: the respiratory therapist measures his breathing for the first time, ten hours after he arrived. Breathe in with him, as deep as you can, and count aloud, two numbers a second, until you have to breathe again. Then lean back, lift your chin to your chest, and hold it there.",
  ask: "How far did you get, and how long could you hold your head?",
  consider: ["He reached 14, 14 and 12. A count of 25 or more is usual.", "Lying flat, his belly sank with every breath in after twenty seconds. A weak diaphragm is pulled up when it should push down.", "He held his head up for eight seconds.", "The machine agrees: 1.90 liters, 22.6 milliliters per kilogram, 42% of what a man his size should move."],
  faq: [["Why a face mask for the measurement?", "His lips cannot seal a mouthpiece. With a mouthpiece the volume read about 300 mL lower, and the difference was the leak."]] },
{ id: "p-q2", phase: 2, slide: "q2", t: 1, title: "Question 2: a glove full of ice",
  say: "You have a glove, crushed ice from the nurses’ station, and two minutes. You lay the ice on his closed left lid. Decide what will happen before you do it.",
  ask: "Vote: what will the left lid do?",
  consider: ["A gain of 2 millimeters or more counts as a positive test.", "A lid that hangs because its tendon has stretched with age does not mind the cold. It also does not sink within a minute."] },
{ id: "p-ice", phase: 2, slide: "ice", t: 1, title: "The ice test",
  act: { clock: { t: "Day 0, 17:45", k: [["Left lid, tired", "4 mm"], ["After rest", "6 mm"]] } },
  say: "Two minutes on the clock. Before the ice the left eye is open by 4 millimeters. Look now.",
  ask: "How much of the gain is the cold, and how much is simply two minutes of closed eyes?",
  consider: ["Two minutes with his eyes closed gave him 2 millimeters. Two minutes of ice gave him 4.", "In ten people with this kind of weakness the medians were 2 millimeters after rest and 4.5 after ice. Part of the ice test is rest."],
  faq: [["When does the ice test fail?", "When the lid is completely shut. In one study three of four people with a closed lid had a negative test, although they had the disease."]] },
{ id: "p-found", phase: 2, tab: "exam", t: .5, title: "What the findings did to the list",
  act: { ex: ["ld-brow", "ld-up", "ld-lift", "ld-twitch", "ld-close", "ld-ice"], rp: "engine" },
  say: "The panel on the right opens now. It has counted every answer and every sign since you opened the chart, the normal ones as well. When the page came in, TIA stood at the top of the list.",
  ask: "Which finding moved the list most?",
  consider: ["The lids, first at rest and then after one minute of work. After them there was little doubt left for the ice to remove.", "The engine is a teaching model. It counts what you found. It does not know what you did not look for."] },
{ id: "p-clock", phase: 2, tab: "history", t: 1, title: "History again: ask what time it was",
  act: { hx: ["hx-onset", "hx-end", "hx-clock", "hx-notebook", "hx-trigger", "hx-video"] },
  say: "Now go back to him. The story was there all along, and nobody had asked for the time. Each spell creeps in over an hour or two, after talking, eating or the telephone, and he comes out of it asleep. He is a machinist, so he wrote it down. His son has a film from the birthday, at five past seven in the evening, and one from the Tuesday after, at half past seven in the morning.",
  ask: "What does his notebook show that no scan could?",
  consider: ["Every evening, never in the morning, for three months.", "The hour creeps forward: 20:40, a month ago 18:30, last week 15:00.", "The birthday film: lids half down, a voice through the nose. The Tuesday morning film: a healthy man."] },
{ id: "p-day", phase: 2, slide: "day", t: 1, title: "One day, three shapes",
  act: { ex: ["sc-nihss"] },
  say: "Three illnesses, three shapes. Press once for each, and think of his story before you choose.",
  ask: "Which line is Harold: A, B or C?",
  consider: ["His nurse had written it down at half past four: better after sleep and worse after talking, twice today.", "The stroke scale scores a moment. A single number of 2 cannot tell you that it was 0 an hour ago. Score it twice and look at the difference."] },
{ id: "p-eyes", phase: 2, slide: "eyes", t: 1, title: "His eyes, twice",
  act: { ex: ["eom-align", "eom-versions", "eom-ductions", "eom-hold", "eom-conv", "eom-nyst", "eom-again"], clock: { t: "Day 0, 17:50", k: [["Eye examination", "17:05 and 17:50"], ["Between them", "a rest"]] } },
  say: "At five past five you test his eye movements, with prisms and with each eye alone. Then he closes his eyes and rests while you read his notes. At ten to six you test them again.",
  ask: "Look at each picture: which eye does not arrive?",
  consider: ["17:05: the left eye fails turning in, the right eye fails going up. 17:50: the left is nearly full, the right goes up again, and now the right fails turning out.", "The optometrist saw the same thing 33 days ago and measured it: 4, then 8, then 2 prism diopters within twenty minutes. No pair of glasses can fix that."] },
{ id: "p-q3", phase: 2, slide: "q3", t: 1, title: "Question 3: which nerve?",
  say: "Each eye is moved by three nerves, and a damaged nerve keeps its pattern.",
  ask: "Vote. Which nerve explains both examinations?",
  consider: ["None does. Two eyes, three directions and two lids are involved, and the pattern changed within 45 minutes.", "Compare it with the case of double vision on looking left in the consult list: one lesion in the brainstem, and the same picture every time you look."] },
{ id: "p-exam2", phase: 2, tab: "exam", t: .5, title: "Examine twice: fresh, then used",
  act: { ex: ["fa-eyes", "fa-smile", "fa-jaw", "fa-chew", "fa-count", "fa-water", "mo-neck", "mo-head"], clock: { t: "Day 0, 17:55", k: [["Jaw, after 22 bites", "3/5"], ["Neck flexion", "3/5"]] } },
  say: "Now his face, his throat and his neck, each of them twice: once fresh, once after use. His jaw stops at the twenty-second bite on a tongue blade. He counts to fifty, and from forty-five on the numbers come out through his nose. On the second sip from a cup he coughs. He can lift his head off the pillow but cannot hold it there against your hand.",
  ask: "Which of these would a stroke have to do, and which of them is a stroke unable to do?",
  consider: ["Both sides, every time: both lids, both corners of the mouth, both cheeks. One lesion in one hemisphere does not do that.", "Nothing here is fixed. Each muscle starts well and runs out, which is the whole point of doing everything twice.", "A weak neck often comes with weak breathing. Keep that for tonight."],
  faq: [["Why does his smile look like a snarl?", "The middle of the upper lip still lifts, and the corners stay flat. He says he looks angry in every picture from the birthday."]] },
{ id: "p-places", phase: 2, slide: "places", t: 1, title: "Where is the order lost?",
  act: { ex: ["re-dtr", "re-effort", "re-plantar", "se-pin", "mo-bulk", "co-gait", "fa-tongue", "fa-palate"] },
  say: "An order to lift a lid is written in the brain, carried by a nerve, handed over to the muscle, and carried out there. Damage at any of the four lets the lid fall. So look at what else goes wrong.",
  ask: "In which of the four columns is he?",
  consider: ["Brain and nerve leave traces in reflexes, feeling or pupils. He has none.", "A diseased muscle is as weak at breakfast as at dinner. His strength goes down with use and comes back with rest.", "Only the junction weakens with use and recovers with rest."] },
{ id: "p-q4", phase: 2, slide: "q4", t: 1, title: "Question 4: the order from 11:40",
  say: "Go back to 11:40 this morning. The telemetry unit replaces electrolytes by protocol, and the protocol has just flagged him: magnesium 1.7, goal above 2.0. The order is ready, 2 grams in the vein over one hour. The nurse only needs your name.",
  ask: "Vote. Do you sign it?",
  consider: ["1.7 lies inside the reference range, 1.7 to 2.4. His heart rhythm is normal, and so is his potassium.", "Nobody decided that he needed it. An order set did."] },
{ id: "p-margin", phase: 2, slide: "margin", t: 1.5, title: "The place itself, drawn large",
  act: { ex: ["mo-power", "mo-deltoid", "mo-again"] },
  say: "This is the junction: the end of a nerve above, the muscle below. The messenger is packed in small bubbles, and each signal opens some of them. The bars on the right are five signals in a row, three per second. The dashed line is what the muscle needs in order to answer.",
  ask: "More than half of the receptors are taken away. Which of the five responses fails first?",
  consider: ["The first still reaches the line; the fourth and the fifth do not. So his first sentence is clear, and the next ones are slurred.", "Cold keeps the messenger in the gap for longer. That was the ice.", "Magnesium lets less of it out. That was the small bag before lunch."],
  faq: [["Why is there a reserve at all?", "A healthy nerve ending sends three to five times as much as the muscle needs[@Wood2001]. The reserve runs down a little with every signal, and in a healthy person nobody notices."]] },
{ id: "p-hidden", phase: 2, tab: "history", t: 1, title: "What the first note left out",
  act: { hx: ["hx-lids", "hx-chew", "hx-phone", "hx-choke", "hx-chair", "hx-cough", "hx-abx", "hx-iv", "hx-otc", "hx-goals"], clock: { t: "Day 0, 18:00", k: [["Antibiotics", "two"], ["Magnesium", "2 g IV"]] } },
  say: "Now ask what the first note left out. He has given up steak. Yesterday he choked on water, and some of it came back through his nose. He slept in the recliner, because flat he drowns in his own saliva. On Friday he was given two antibiotics by two prescribers, six hours apart. For nine weeks he has taken magnesium for cramps, which is on nobody’s list.",
  ask: "Which of these answers worries you most tonight?",
  consider: ["The chair. A man who cannot lie flat may have a diaphragm that is failing.", "The water through the nose: his palate no longer closes the way.", "The antibiotics: azithromycin and levofloxacin can both weaken the junction. After the bag of magnesium today he felt “like a wet towel”.", "One answer for later: he wants a machine if it brings him home, and no machine if it does not."] },
{ id: "p-orders", phase: 2, slide: "orders", t: 1, title: "Twelve orders at five o’clock",
  say: "Twelve orders stand in his chart at five in the afternoon. Read them the way a pharmacist would: what does each one do to a handover that is already failing?",
  ask: "Four of them can stop his breathing before morning. Which four?",
  consider: ["Magnesium: the level was normal, and the protocol would ask again tomorrow.", "Levofloxacin: its label carries a boxed warning for this kind of weakness[@LevoLabel]. Azithromycin came first, from someone else, and nobody took it away.", "Thin liquids: he coughed at 12:45. The screen he passed at 08:05 was three sips, after a night of rest.", "At 17:55 the team stopped the first three, and at 18:00 the speech therapist stopped the fourth."],
  faq: [["Which antibiotic should replace them?", "None. The swab found a cold virus, the procalcitonin was 0.08, and the film was clear. Two days later he had a real infection and was given ceftriaxone."]] },
{ id: "p-sign", phase: 2, tab: "orders", t: 1, title: "Sign what he needs tonight",
  act: { stop: ["st-levo", "st-azithro", "st-mag", "st-diet", "st-mgox", "st-clopi"], ocat: "set:set-resp", ord: ["nur-fvc-q4h", "nur-spo2", "nur-hob30", "nur-npo", "nur-aspiration", "c-slp", "c-pharm", "mg-2", "igs", "ck", "tsh", "achr", "achr-mod", "striated", "hbv", "hcv", "hiv", "qft", "vzv"], clock: { t: "Day 0, 18:00", k: [["Vital capacity", "1.90 L"], ["Swallow", "failed at 18:00"]] } },
  say: "Two order sets fit tonight. The first watches his breathing. The second draws the blood that has to be drawn before any immune treatment. To pend an order is to write it without signing it: “Pend the whole set” puts the set on the right with its price at the 2026 Medicare rate, and nothing is ordered until you sign.",
  ask: "Pend both, compare them with the set the page asked for, and sign what he needs tonight.",
  consider: ["The breathing watch: nine orders for about $110, nearly all of it the blood gas and the breathing test.", "The blood before immune treatment: twelve tests for about $250. Some take days, and tonight does not wait for them.", "The search for clots: echo through the gullet, loop recorder, clot panels, another MRI. About $5,100."] },
{ id: "p-dispo", phase: 2, tab: "dispo", t: 1, title: "18:20: where does he sleep?",
  act: { ord: ["c-micu", "transfer-icu"], clock: { t: "Day 0, 18:20", k: [["Vital capacity", "22.6 mL/kg"], ["Intensive care", "“not yet”"]] } },
  say: "The intensive care team has looked at the numbers. A normal gas, 95% on room air, a pull of 38: he does not meet their criteria yet. The speech therapist has just stopped him at the second sip of water.",
  ask: "Choose where he spends the night, and name your strongest reason.",
  consider: ["The ward: a nurse with six patients, and a monitor that watches the oxygen. The oxygen falls last.", "Step-down: numbers every two hours and a rule for calling. That is what happened.", "Intensive care: an unsafe swallow, a belly that moves the wrong way, and three drugs still in his blood. It was the better choice, while he could still talk."] },
{ id: "p-q5", phase: 3, slide: "q5", t: 1, title: "Question 5: treat tonight?",
  act: { clock: { t: "Day 0, 22:50", k: [["Vital capacity, 21:00", "1.50 L"], ["Antibody result", "3 to 5 days"]] } },
  say: "At nine his vital capacity was 1.50 liters, and at 21:35 he was in intensive care. The blood for the antibodies left at 18:25. The laboratory says three to five days.",
  ask: "Vote. What do you start tonight against the disease itself?",
  consider: ["Immune globulin: 33.6 grams, over about four hours. It began at 00:20.", "It works within days. That is the reason to start it now, on the first night.", "Steroids belong to this disease, and later. Early on, some people get weaker before they get stronger."],
  faq: [["Why was immunoglobulin A measured first?", "A few people have almost none, and some of them react badly to a product that contains it. His was 212 mg/dL, which is normal."], ["And exchange?", "A randomized trial of 84 people with worsening weakness found 69% improved with immune globulin and 65% with exchange. A later meta-analysis leans slightly toward exchange, and so do the observational data in ventilated patients. At midnight the question is which of the two can be running within the hour."]] },
{ id: "p-watch", phase: 3, tab: "flow", t: .5, title: "Eleven o’clock",
  act: { flow: "fs-night", clock: { t: "Day 0, 23:00", k: [["Vital capacity", "1.35 L"], ["Sedative", "ordered"]] } },
  say: "Eleven o’clock, in the unit. He has pulled at the leads twice and asked for the bed to come up further. The cross-cover resident has been called about restlessness and has written for lorazepam 0.5 mg; his nurse has asked her to look at the eleven o’clock numbers first. Go and examine him again before anything is given.",
  ask: "What has to happen before that sedative?",
  consider: ["Measure, and measure the same things: 1.35 L, 16.1 mL/kg, a count of 9, end-tidal carbon dioxide 47 where it was 39 at seven.", "Then ask him. “I do not want to be quiet. I want to breathe.”", "Sitting him up, suction and a fan did what the drug was meant to do. The order was cancelled six minutes after it was written and the dose was never given."],
  faq: [["Is a benzodiazepine ever right here?", "For a procedure, with the airway team in the room. Not for restlessness in a man whose breathing muscles are failing: it takes away the one sign he has left."]] },
{ id: "p-night", phase: 3, slide: "night", t: 1, title: "The night, number by number",
  act: { flow: "fs-night-1", ord: ["fvc-2", "abg-2", "igs", "tx-ivig"] },
  say: "The night as the respiratory therapist recorded it. Each press is the next measurement. Watch four numbers, and decide which of them would have called you.",
  ask: "At what hour would you have moved him, and why then?",
  consider: ["21:00: 17.9 mL/kg, below 20[@Lawn2001]. He was in intensive care at 21:35.", "23:02: he is restless, and lorazepam is ordered. His nurse asks the resident to look at the 23:00 numbers first. The order is canceled six minutes later. He was short of air.", "From 17:00 to 01:20 the vital capacity fell by 37%, the carbon dioxide rose from 41 to 52, and the oxygen was still 92%."] },
{ id: "p-q6", phase: 3, slide: "q6", t: 1, title: "Question 6: half past one",
  act: { clock: { t: "Day 1, 01:30", k: [["Vital capacity", "14.3 mL/kg"], ["Carbon dioxide", "52 mmHg"]] } },
  say: "Half past one. He breathes 28 times a minute, and his belly moves inward even at 45 degrees. Saliva pools in his throat. The gas says pH 7.33 and carbon dioxide 52. He is awake and clear, and he wants to try the mask.",
  ask: "Vote. What now?",
  consider: ["What the team did: the mask, with a stop at 03:00 at the latest, the airway team in the unit, and his own “do the tube while I can still say yes”.", "A mask can carry a patient through: it was enough in 38% of 92 attempts in one series. In another, a carbon dioxide above 45 at the start was the one thing that predicted failure.", "A defensible choice with the odds against it. What makes it safe is the hour written on the board, not the mask."] },
{ id: "p-mask", phase: 3, tab: "flow", t: .5, title: "Quarter to three",
  act: { flow: "fs-gas-2", ord: ["bipap"], clock: { t: "Day 1, 02:45", k: [["Carbon dioxide", "57 mmHg"], ["Mask off", "8 times"]] } },
  say: "The mask went on at half past one, with a hard stop at three o’clock and the airway team in the unit. It is now seventy-five minutes in. Read the gas and the sheet, and look at him once more.",
  ask: "Let it run to three, or stop it now?",
  consider: ["The gas: pH 7.30 and carbon dioxide 57, where it was 7.33 and 52 before the mask. Both have moved the wrong way.", "Breaths of 280 to 320 mL at a rate of 30, and the mask off eight times for suction. A mask cannot clear a throat.", "He asked to be awake when the tube goes in, and his son has not been telephoned yet. Stopping at ten to three buys both of those; waiting for three o’clock buys nothing."],
  faq: [["Why set a stop time at all?", "Because the alternative is to decide at four in the morning, by which time the decision is made for you. The hour is written on the board so that nobody has to argue at the bedside."]] },
{ id: "p-tube", phase: 3, tab: "notes", t: .5, title: "03:10",
  act: { note: "n-intub", ord: ["cxr-port", "intubation", "vent", "tx-etomid", "ng-tube", "tx-enox-ppx", "tx-ppi", "tx-tubefeed", "nur-comm", "c-anes"], clock: { t: "Day 1, 03:10", k: [["CO₂ on the mask", "57 mmHg"], ["Mask off", "8 times"]] } },
  say: "At ten past three he was intubated, calmly, on the first pass, in 22 seconds. Read the note for what was prepared and then not needed.",
  ask: "Which decisions in this note were made hours earlier, before anyone was tired?",
  consider: ["The airway team had known his name since 21:45. The stop time had been set before the mask went on.", "No relaxant. In a disease of the junction succinylcholine may do too little, and the usual dose of rocuronium may last for hours. A small dose and its antidote lay ready."] },
{ id: "p-family", phase: 3, tab: "notes", t: .5, title: "The morning after",
  act: { note: "n-family", clock: { t: "Day 1, 10:30", k: [["Awake, writing", "yes"], ["Immune globulin", "dose 1 of 5"]] } },
  say: "He is awake on the ventilator and writes on a board. The first line is HOW LONG? The second is CLOCK WHERE I CAN SEE IT. His son says: I gave him both boxes. I put them next to his plate.",
  ask: "What do you say to the son?",
  consider: ["That two doctors had written for them and a computer had checked them. He did what he was asked to do.", "To the patient: the drugs are stopped, the treatment works over days, and he will probably need the ventilator for one to three weeks."] },
{ id: "p-rns", phase: 4, slide: "rns", t: 1, title: "Tuesday, ten o’clock: read it yourself",
  act: { ord: ["rns", "ncs"], clock: { t: "Day 2, 10:00", k: [["Vital capacity", "1.00 L"], ["Arm", "warmed to 34 °C"]] } },
  say: "A small shock to the nerve, three times a second, and the answer of the trapezius, the big muscle on top of the shoulder. Each spike is the whole muscle answering one shock. You have seen this picture before, in the drawing of the junction.",
  ask: "Compare the first response with the fourth. What has happened?",
  consider: ["The fourth is 24% smaller. More than 10% is abnormal.", "After ten seconds of effort the drop almost disappears. Three minutes later it is deeper than before: the nerve ending was topped up, and then ran dry.", "His hand muscle lost 7%, which is normal. Test the muscles that are weak, and test more than one: at the usual limit a single muscle finds 30 to 42 of 100 people with the disease[@Lamb2020]."],
  faq: [["Why was the arm warmed?", "For the same reason that ice lifted the lid. Cooling a muscle from 35 to 28 °C makes the drop smaller, so a cold arm can hide the disease[@Borenstein1975]."], ["Is this test needed if the antibody is on its way?", "Not for the diagnosis. It gave an answer two days earlier, on a man who could not be examined well with a tube in place."]] },
{ id: "p-q7", phase: 4, slide: "q7", t: 1, title: "Question 7: why the chest?",
  say: "The junction is certain now, and one scan is already ordered. Everyone with this diagnosis gets a CT of the chest.",
  ask: "Vote. What are they looking for?",
  consider: ["A tumor of the thymus: in a registry of 964 people, 148 had one[@AlvarezVelasco2021]. With rare exceptions it is taken out[@Sanders2016].", "Is contrast safe? In one cohort 12.3% worsened after it, and the authors still advise against withholding it when the scan is needed[@Rath2017]. He was already on a ventilator."] },
{ id: "p-ct", phase: 4, slide: "ct", t: 1, title: "The chest: find it yourself",
  act: { ord: ["ct-chest-w"], clock: { t: "Day 2, 11:40", k: [["Chest film, Day 0", "“not widened”"], ["Scanned", "ventilated"]] } },
  say: "A slice through his chest at the level of the aorta. Before you press on, point at what does not belong here.",
  ask: "Where is it?",
  consider: ["Behind the breastbone, in front of the aorta, a little to his left. It is lobulated, 3.1 by 2.3 by 2.8 centimeters.", "The line of fat between the mass and the aorta is kept, which speaks against invasion.", "The film on the first morning did not show it."] },
{ id: "p-anti", phase: 4, tab: "results", t: .5, title: "Thursday, 14:10: the blood",
  act: { rsel: "new", ord: ["ct-chest-w", "achr", "achr-block", "achr-mod", "striated", "c-thoracic", "tx-ceftriax", "bcx"], report: ["ct-chest-w"], clock: { t: "Day 4, 14:10", k: [["Immune globulin", "4 of 5 doses"], ["Vital capacity", "1.25 L"]] } },
  say: "First the report of the scan. Then the blood that was drawn on Sunday evening, back on Thursday afternoon: 14.2 nanomoles per liter, where 0.4 is the limit.",
  ask: "Which of these two results changed what he was given?",
  consider: ["Neither. The immune globulin had been running since the first night. The antibody gave the disease its name.", "The level says nothing about how ill he is, and nobody will use it to follow him.", "The antibodies against muscle proteins, found above all together with a thymoma[@Skeie2006], fit the scan."] },
{ id: "p-dx", phase: 4, slide: "dx", t: 1, title: "The name",
  say: "This is the name, with five pieces, and beside each one how often it is found in people with the disease.",
  ask: "Which of the five pieces was enough to treat him on Sunday evening?",
  consider: ["The first. Lids, eyes, face and throat that tire with use, with normal pupils, normal reflexes and no numbness.", "He is a typical patient. Of 2,110 new cases in Denmark, 49.3% had a very late onset[@JulNielsen2025]. And the disease has passed for a stroke in the back of the brain before[@Libman2002]."],
  faq: [["How long does it usually take until someone finds it?", "Long. In a US survey it took a mean of 15.5 months (SD 36.7) from the first doctor to the diagnosis[@Jiang2025]. Harold’s first visit was 54 days before his."]] },
{ id: "p-three", phase: 4, slide: "three", t: 1, title: "Three diseases of one junction",
  say: "Three diseases break the same handover, each in another place. Look at the three drawings before you press.",
  ask: "In which of them is the first response still normal?",
  consider: ["In his: the receptors on the muscle side. The nerve sends enough for the first signal.", "In Lambert-Eaton the calcium gates on the nerve side are blocked. About half of the people have a small-cell lung cancer[@Titulaer2011a].", "In botulism the packets stay shut. The pupils are wide, and the weakness runs down from the face."] },
{ id: "p-drugs", phase: 4, slide: "drugs", t: 1.5, title: "Where the treatments act",
  say: "One antibody, followed from the cell that makes it to the muscle it damages. Each point on the way has a drug. The newest were approved in November 2026.",
  ask: "If you had one night, where would you act?",
  consider: ["On the antibody itself: flood it, or wash it out.", "On its rescue in the vessel wall, on complement, on the cells: for the years after.", "On the gap: pyridostigmine, which lasts for hours. It was started only after the tube was out, because it makes saliva, and saliva was the problem."],
  faq: [["Which of the new drugs is best?", "Nobody knows. There is no trial that compares them with each other[@Gilhus2024]. Choose by antibody type, by the way it is given, by infection risk and by cost."], ["Why vaccinate before a complement blocker?", "Complement is part of the defense against meningococci. Vaccinate before the first dose where the disease allows it[@Berthele2026]."]] },
{ id: "p-course", phase: 4, tab: "notes", t: .5, title: "Day 2 to Day 10",
  act: { note: "n-prog", ord: ["fees", "tx-pyrido", "tx-pred", "nur-diet-dys", "nur-alertcard", "nur-mobility", "tpmt-nudt15"], clock: { t: "Day 8, 10:20", k: [["Vital capacity", "1.95 L"], ["First words", "“What time is it?”"]] } },
  say: "Two weeks in one note. Tuesday was the lowest point. On Day 6 a breathing trial failed after 40 minutes, and on Day 8 the tube came out. On Day 9 he took his first 20 milligrams of prednisone.",
  ask: "Why did the steroid wait until Day 9?",
  consider: ["In 23 of 55 people prednisone made the weakness definitely worse at first, more often in older people and in those with a weak throat[@Bae2006]. By Day 9 he had five days of immune globulin behind him and no tube.", "On Day 2 he had a real chest infection, Haemophilus. He got ceftriaxone: no worsening has been reported with cephalosporins[@Sheikh2021]."] },
{ id: "p-helps", phase: 4, slide: "helps", t: 1, title: "What the trials say",
  say: "The evidence behind his first two weeks, and underneath it the one thing to remember: nothing on this list works tonight except the tube.",
  ask: "Between the two on the left, what would make you choose one over the other?",
  consider: ["Exchange, with almost no immunoglobulin A, failing kidneys or a clot. Immune globulin, with a low pressure, sepsis or no way to place a central line.", "In a German series, people who began with exchange needed a ventilator less often (p = 0.003)[@Neumann2020]. They were not assigned at random.", "Deaths after adjustment did not differ between the two in US hospital data[@Mandawat2010]."] },
{ id: "p-talk", phase: 4, slide: "talk", t: 1, title: "Taking away a wrong diagnosis",
  say: "Day 10, four in the afternoon. Harold and Erik, half an hour, sitting down. Taking a diagnosis away takes longer than giving one.",
  ask: "Read the first line aloud, slowly. What would you add, and what would you leave out?",
  consider: ["Say what we did late, before he asks. He asked anyway: would he have been found sooner if somebody had seen him at night? Yes.", "He asked to see the scan, and he wanted the size in thousandths of an inch."] },
{ id: "p-surgery", phase: 4, slide: "surgery", t: 1, title: "Day 40: the operation",
  act: { ord: ["thymectomy", "tx-aza", "tx-sugam"], clock: { t: "Day 40", k: [["Immune globulin again", "Day 30 to 33"], ["Vital capacity", "3.4 L"]] } },
  say: "Before the operation he had a second course of immune globulin, because his throat and his breathing had been weak[@Juel2004]. The surgeon went in from the left through small cuts and spared both phrenic nerves, which carry the order to the diaphragm.",
  ask: "He asks: does this cure the disease as well?",
  consider: ["It takes out the tumor, and the tumor is the reason for it. Of people whose thymoma could be removed, 95% were alive after five years[@Safieddine2014].", "The disease: do not promise it. With a thymoma it is harder to treat[@AlvarezVelasco2021]. Complete remission is reported in up to 30%[@Gilhus2024].", "Without a tumor, the operation itself helps: that is the chart on the left. The trial left out people with a thymoma, and people over 65[@Wolfe2016]."] },
{ id: "p-year", phase: 4, slide: "year", t: 1, title: "One year",
  act: { clock: { t: "Day 170", k: [["Prednisone", "10 mg"], ["MG-ADL", "6 of 24"]] } },
  say: "One year on a scale of eight everyday things: talking, chewing, swallowing, breathing, brushing teeth, getting out of a chair, double vision and the eyelids. Zero means nothing is wrong.",
  ask: "What does the bump at Day 170 tell you to write into his plan?",
  consider: ["A cold, on 10 milligrams of prednisone. He called on the first evening, went up to 20, took no antibiotic, and was better in three weeks.", "One in five people admitted for this disease is admitted again within the year[@Habib2024]."] },
{ id: "p-clinic", phase: 4, tab: "notes", t: .5, title: "One year later, the note",
  act: { note: "n-year", ord: ["nur-discharge", "nur-driving", "tx-vax-flu"], clock: { t: "Day 365", k: [["MG-ADL", "2 of 24"], ["Vital capacity", "3.9 L"]] } },
  say: "The note from one year later. The tumor is gone, and two immune drugs keep the disease quiet. He eats steak again, and he sang in the Advent concert, both halves. The second tenor, he says, was flat.",
  ask: "Which line of this note protects the next patient?",
  consider: ["The one near the end: the telemetry order set has changed. Magnesium is no longer replaced when the level is normal, and the pharmacy looks at the record first.", "The operation took out the tumor and did not cure the disease. He had been told so before."] },
{ id: "p-miss", phase: 4, slide: "miss", t: .5, title: "Do not miss",
  say: "Five things that each looked right at the time.",
  ask: "Which of them would you have signed this afternoon?" },
{ id: "p-cost", phase: 4, slide: "cost", t: .5, title: "What it cost",
  say: "The bars compare your orders, what the team really ordered, and a careful pathway.",
  ask: "What found the disease, and what did it cost?",
  consider: ["A finger, a watch, a glove of ice, one breath counted aloud. No charge.", "The set the page asked for costs about $5,100. None of it was done."] },
{ id: "p-debrief", phase: 4, tab: "debrief", t: .5, title: "What you did today",
  say: "The debrief sets your orders beside the team’s and the pathway’s. It also lists the questions nobody asked, by how much they would have told you.",
  ask: "Which question will you ask first next time?",
  consider: ["“What time of day is it worst?” No scan could have answered it."] },
{ id: "p-take", phase: 4, slide: "take", t: 1, title: "Three things to keep",
  say: "Three points. Say yours before you look at mine.",
  ask: "What will you do differently with the next page that says “recurrent TIA”?" },
{ id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 8: the next patient",
  say: "One more page, from the clinic. She is 66 and smokes. For four months the stairs have been getting harder, and her mouth is dry. The knee reflexes are gone, until she pushes against your hand for ten seconds. Then they are there.",
  ask: "Vote. Which scan does she need, and why?" },
{ id: "p-quiz", phase: 4, slide: "quiz", t: 7.5, title: "Team quiz",
  say: "Fifteen questions, by show of fingers. The count of right answers runs at the top." }
],

slides: [
{ id: "title", cls: "s-navy s-cover", kicker: "Consult · 7 West", title: "Three spells, three clear scans",
  html: `<div class="cover-l"><p class="lede">A hospital consult, worked through together.</p>
<blockquote class="pull">“71M, third visit in two months for slurred speech and double vision, likely recurrent TIAs on aspirin and clopidogrel. NIHSS 2 this morning. MRI negative again. On levofloxacin and azithromycin for bronchitis. Do we need a TEE and a loop recorder?”<cite>Hospital Medicine, Sunday, 16:20</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, an older man with white hair and blue eyes"></figure></div>`,
  notes: "About 42 minutes of case and teaching, then a team quiz of 7 to 8 minutes. One sequence for everything: → moves through chart and slides. Do not name the disease before the slide “The name”. Until then the word is “the junction”. The panel of probabilities opens after the ice test." },
{ id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
  html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end of the hour you can</p>
<div class="nb"><span class="n">01</span><div><h4>Test a diagnosis that arrives with the patient</h4><p>His story, a watch, your hands. Three scans have already failed to settle it.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Choose each test by what it would change</h4><p>Beginning with the ones that cost nothing, and ending with one that must not be left out.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Get one man safely through one night</h4><p>What to stop, where he sleeps, and the number at which you act.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask him anything, examine him, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>Once you will use your own breath and your own neck.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
  notes: "Thirty seconds, then into the chart." },
{ id: "visits", kicker: "The case for a TIA", title: "Three clear scans do not speak against a TIA",
  html: `<div class="cols2 even"><div><h4 class="lab">Three visits</h4><ol class="tline"><li><b>7 weeks ago, Saturday</b>Slurred speech at a birthday dinner, 19:10. Stroke scale 2, then 0 before midnight. MRI clear.</li><li><b>3 weeks ago, Sunday</b>Slurred speech and double vision in the evening. Normal at 00:40. MRI clear.</li><li class="now"><b>Today, Sunday</b>Woke with it. Stroke scale 2. MRI clear, on two blood thinners.</li></ol></div>
<div><div class="chart" data-chart="dwi"></div><p class="cap">Share of definite TIAs with a mark on diffusion MRI, the scan that lights up in a fresh stroke: 34.3% (95% CI 30.5 to 38.4)[@Brazzelli2014].</p>
<div class="strip c frag">The scan cannot settle this. His story can, and so can your hands.</div>
<p class="small frag">Strokes at the back of the brain are also missed early: in one series the first diffusion scan was normal in 19% of them, against 2% of strokes at the front[@Oppenheim2000].</p></div></div>`,
  notes: "Give the team credit: their reading of the clear scans is correct. ABCD2 at the first visit was 5. Echo with bubble study, vessel pictures and 14 days of rhythm were normal." },
{ id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "The echo lab wants an answer. What do you do first?",
  html: `<div class="cols2 even"><div><h4 class="lab">What is known at 16:20</h4><table class="bt"><tbody><tr><td>Heart: echo, bubble study, 14-day patch</td><td>normal</td></tr><tr><td>Arteries of head and neck</td><td>open</td></tr><tr><td>LDL cholesterol</td><td>61 mg/dL</td></tr><tr><td>Family doctor, a Monday, 08:30</td><td>normal examination</td></tr><tr><td>Nurse, today, 15:30</td><td>stroke scale 0</td></tr><tr class="hl"><td>Nurse, today, 16:15</td><td>stroke scale 2</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Say yes to the echo and the recorder<small>They look for clots from the heart. Nobody has yet shown that these are clots.</small></span></li>
<li class="opt"><b>B</b><span>Order an MRI with contrast<small>Three are clear, and a fourth will not settle it either.</small></span></li>
<li class="opt ok"><b>C</b><span>Look at him now, and again after he has used his muscles<small>Twenty minutes, no cost, and somebody has to tell the echo lab to hold the slot.</small></span></li>
<li class="opt"><b>D</b><span>Add a third blood thinner<small>More bleeding, against a cause that nobody has found.</small></span></li></ol>
<div class="strip frag"><b>C.</b> He was 0 at half past three and 2 at a quarter past four. Go and see what happened in between.</div></div></div>`,
  notes: "Option A is what the page asks for; treat it with respect. What happened in between: an hour of sleep, then twenty minutes on the telephone with his sister." },
{ id: "lids", spoil: 1, kicker: "Say nothing, just look", title: "Watch his lids for one minute",
  html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"face","person":"mg","ptosis":{"R":1,"L":3,"after60":{"R":6,"L":4},"delay":{"R":12,"L":5},"curtain":{"lift":"L","other":5},"cogan":"L"},"tests":["lids","upgaze","curtain","twitch"],"auto":true}'></div>
<div class="sep side"><h4 class="lab">What to watch</h4><ol class="chk"><li class="frag" data-at="1" data-cur="1"><b>At rest.</b> Right 9 mm, left 7. Ten is usual.</li><li class="frag" data-at="3" data-cur="2,3"><b>One minute of looking up.</b> The left begins to sink after 5 seconds, the right after 12. End: 4 and 6 mm.</li><li class="frag" data-at="4" data-cur="3,4"><b>Hold up the lid that hangs lower,</b> the left. The right one falls, from 8 to 5 mm.</li><li class="frag" data-cur="4,5"><b>Down for 15 seconds, then ahead.</b> The left lid jumps 2 mm too high and sinks again.</li></ol>
<div class="strip c frag">A lid that sinks while you watch is not a stroke.</div></div></div>`,
  notes: "Let the minute run without a word. The figure plays it six times faster than life. After 60 seconds: right 6 mm, left 4." },
{ id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "Two minutes of rest gave him 2 mm. What will two minutes of ice give?",
  html: `<div class="cols2 even"><figure class="fig"><div data-anim="rig" data-opts='{"scene":"face","person":"mg","ptosis":{"R":4,"L":6},"tests":["lids"],"view":"eyes","controls":false,"caps":{"lids":"His lids after one minute of looking up. The left is open by 4 mm."}}'></div></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Less than rest: cold makes a muscle weak<small>True of a healthy muscle. His problem is in front of the muscle.</small></span></li>
<li class="opt"><b>B</b><span>The same 2 mm: under the ice the lid is only resting<small>The honest objection, and the reason the rest test is done first. Part of the gain is rest.</small></span></li>
<li class="opt ok"><b>C</b><span>More than rest: about 4 mm<small>Crushed ice, a glove and two minutes; the gain lasts about a minute.</small></span></li>
<li class="opt"><b>D</b><span>Nothing. At 71 a low lid is a stretched tendon<small>That lid is as low after a minute of looking up as before, and ice does nothing to it.</small></span></li></ol>
<div class="strip frag"><b>C.</b> A gain of 2 mm or more counts as positive. In ten people with this weakness the median gain was 2 mm after rest and 4.5 mm after ice.</div></div></div>`,
  notes: "Let the room commit before the ice goes on. The injection is edrophonium." },
{ id: "ice", spoil: 1, kicker: "Two minutes on the clock", title: "The lid rises with the cold",
  html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"face","person":"mg","ptosis":{"R":1,"L":3,"ice":{"side":"L","before":{"R":6,"L":4},"after":{"R":7,"L":8}}},"tests":["ice"],"auto":true}'></div>
<div class="sep side"><h4 class="lab">What closed eyes give back, and what ice gives back</h4><div class="chart" data-chart="icerest"></div><p class="cap">Medians in ten people with this kind of weakness.</p>
<div class="strip c frag">Harold: 2 mm after rest, 4 mm after ice. One minute later he was back at 5.</div>
<p class="small frag">At 2 mm or more the ice test was positive in 16 of 20 people with this weakness and in none of 20 without it (an American eye clinic, 1999). The rest and ice medians come from ten people in a French study of 2000.</p>
<p class="credit">Both papers name the disease in their titles, so they are cited by name on the last slide, “The numbers of the first evening”.</p></div></div>`,
  notes: "The right lid, without ice, went from 6 to 7 mm in the same two minutes: that is the rest effect on the other side. Golnik 1999 and Kubis 2000." },
{ id: "day", spoil: 1, kicker: "One day, three shapes", title: "Which of these lines is Harold?",
  html: `<div data-anim="mg-day"></div>`,
  notes: "The curves are drawings of three shapes, not measurements. The numbers below them are his: the stroke scale scored by the nurses today, and the start of the double vision from his notebook." },
{ id: "eyes", spoil: 1, kicker: "Examined twice, 45 minutes apart", title: "His double vision does not keep its shape",
  html: `<div data-anim="mg-eyes"></div>`,
  notes: "At 17:05: left eye turning in −2, right eye going up −1, drift of 8 prism diopters. At 17:50: left turning in −1, right going up full, right turning out −1 after 40 seconds of right gaze, drift of 4." },
{ id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "Which nerve explains both examinations?",
  html: `<div class="cols2 even"><div><table class="bt"><colgroup><col style="width:44%"><col style="width:28%"><col></colgroup><caption class="cap">Prism diopters measure how far the eyes are apart: at one meter, 1 prism diopter is 1 centimeter.</caption><thead><tr><th>What fails</th><th>17:05</th><th>17:50</th></tr></thead><tbody><tr><td>Left eye turning in</td><td>halfway</td><td>almost full</td></tr><tr><td>Right eye going up</td><td>short</td><td>full</td></tr><tr class="hl"><td>Right eye turning out</td><td>full</td><td>short</td></tr><tr><td>Lids</td><td>both low</td><td>both low</td></tr><tr><td>Pupils</td><td>normal</td><td>normal</td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The left third nerve<small>It would also stop the left eye going up and down. And the right eye fails too.</small></span></li>
<li class="opt ok"><b>B</b><span>None of them<small>Then the examination has to be done twice, because a pattern that changes is itself the finding.</small></span></li>
<li class="opt"><b>C</b><span>Both sixth nerves<small>They turn the eyes out. At 17:05 both eyes turned out well.</small></span></li>
<li class="opt"><b>D</b><span>The link between the two sides, in the brainstem<small>It fits the left eye at 17:05. It does not lower a lid or change within 45 minutes.</small></span></li></ol>
<div class="strip frag"><b>B.</b> No nerve and no single spot in the brainstem does this. The muscles themselves run out, one after another.</div></div></div>`,
  notes: "The link in option D is the medial longitudinal fasciculus: internuclear ophthalmoplegia, as in the case of the young teacher." },
{ id: "places", spoil: 1, kicker: "Where is the lesion?", title: "Four places where an order can get lost",
  html: `<div data-anim="mg-places"></div>`,
  notes: "The picture under “Brain” is his own MRI from this afternoon. Rows for brain and nerve give what is common, not what is certain. Ask for the column before the last press." },
{ id: "q4", spoil: 1, kicker: "Question 4 · vote with your fingers", title: "Magnesium 1.7, goal above 2.0. Do you sign the 2 grams?",
  html: `<div class="cols2 even"><div><h4 class="lab">11:40 this morning</h4><table class="bt"><tbody><tr class="hl"><td>Magnesium</td><td>1.7 mg/dL</td><td>1.7 to 2.4</td></tr><tr><td>Potassium</td><td>4.1 mmol/L</td><td>normal</td></tr><tr><td>Heart rhythm</td><td>sinus, 76</td><td>QTc 438 ms</td></tr><tr><td>Telemetry protocol</td><td>goal above 2.0</td><td>2 g in the vein</td></tr></tbody></table>
<div data-anim="trace" data-opts='{"type":"ecg","strip":"only","header":false,"rhythm":"sinus","rate":76,"qtc":438,"h":150}'></div><p class="cap">His rhythm this morning: sinus at 76, QTc 438 ms. The protocol asks for the level, not for the rhythm.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Yes, the heart needs a reserve<small>His rhythm and his potassium are normal.</small></span></li>
<li class="opt"><b>B</b><span>Yes, but over four hours<small>The same drug reaches the same nerve endings.</small></span></li>
<li class="opt ok"><b>C</b><span>No: cancel it, and ask who wrote it<small>Somebody then has to tell the nurse and the protocol why a flagged level is left alone.</small></span></li>
<li class="opt"><b>D</b><span>No, but give it as tablets<small>He already takes some, 400 mg every night, and it is on nobody’s list.</small></span></li></ol>
<div class="strip frag"><b>C.</b> 1.7 is normal, and magnesium weakens the handover from nerve to muscle. In 20 patients whose muscle relaxant had worn off, it brought the block back in all 20[@FuchsBuder1996].</div>
<div class="strip c frag">It was signed. By 17:20 his level was 2.6.</div></div></div>`,
  notes: "The trial: magnesium 60 mg/kg after vecuronium, 20 patients. The hospital has since changed its telemetry order set (one-year clinic note)." },
{ id: "margin", spoil: 1, kicker: "How a handover fails", title: "Every handover has a reserve. His is used up",
  html: `<div data-anim="synapse" data-opts='{"type":"nmj","h":500,"steps":[{"run":false,"labels":[{"p":"term","t":"Nerve ending"},{"p":"ves","t":"Packets of messenger"},{"p":"ca","t":"Calcium gates","s":"they let the packets open"},{"p":"rec","t":"Receptors","s":"on the muscle"}],"cap":"Nerve meets muscle. A signal arrives, calcium enters, some packets open, and the messenger crosses the gap."},{"run":true,"clear":true,"labels":[{"p":"ache","t":"The enzyme","s":"clears the gap for the next signal"}],"cap":"Each signal makes a response about three times as large as the muscle needs. That excess is the reserve."},{"clear":true,"labels":[{"p":"rec","t":"Receptors","s":"suppose more than half are gone"}],"cap":"<b>Which of the five responses fails first?</b> Decide before you press."},{"rec":0.45,"clear":true,"labels":[{"p":"rec","t":"Receptors lost","s":"dashed: the ones that are gone","color":"crimsonD"}],"cap":"The first three still reach the line. The fourth and the fifth do not. He speaks one clear sentence, and then he slurs."},{"rec":0.45,"cold":true,"drug":"ice","clear":true,"labels":[],"cap":"Cold keeps the messenger in the gap for longer, and all five reach the line again. That was the ice on his lid."},{"rec":0.45,"cold":false,"drug":null,"ca":0.6,"clear":true,"labels":[{"p":"ca","t":"Calcium gates","s":"magnesium in their way","color":"crimsonD"}],"cap":"Two grams of magnesium: less messenger is released. Now even the first response fails."}]}'></div>
<p class="credit">A healthy ending sends 3 to 5 times what the muscle needs[@Wood2001]. Magnesium lowers the release of the messenger[@FuchsBuder1996]. The millivolts are a model.</p>`,
  notes: "The millivolts are a model, the order in which the responses fail is the point. The healthy reserve is 3 to 5 times what is needed." },
{ id: "orders", spoil: 1, kicker: "Read them like a pharmacist", title: "Twelve orders. Four can stop his breathing by morning",
  html: `<div data-anim="mg-orders"></div>`,
  notes: "The list comes from the admission note and the medication record. Let groups mark their four on paper or click “stop?”. Whoever also marks the echo has a point: it needs a sedative." },
{ id: "breath", kicker: "With your own lungs", title: "Breathe in, and count with him",
  html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"breath","person":"mg","actions":["count","flat","neck"],"count":{"count":14,"vc":1.9,"kg":84},"flat":{"paradox":0.8,"rate":28,"onset":20},"neck":{"hold":8,"mrc":"3","vc":1.9,"kg":84},"auto":true}'></div>
<div class="sep side"><h4 class="lab">Three tests without a machine</h4><ol class="chk"><li class="frag" data-at="1" data-cur="0,1"><b>The count.</b> He reached 14, 14 and 12. From 25 up is usual.</li><li class="frag" data-at="2" data-cur="1,2"><b>Flat.</b> After 20 seconds the belly sinks when he breathes in.</li><li class="frag" data-cur="2,3"><b>The neck.</b> Eight seconds off the pillow.</li></ol>
<div class="strip c frag">17:00: 1.90 L, 22.6 mL/kg. It could have been measured at 07:05.</div></div></div>`,
  notes: "Pairs, one minute. Most people in the room will pass 30. His vital capacity is 42% of the predicted 4.54 L." },
{ id: "q5", spoil: 1, kicker: "Question 5 · vote with your fingers", title: "What do you start tonight against the disease itself?",
  html: `<div class="cols2 even"><div><h4 class="lab">His evening</h4><ol class="tline"><li><b>17:55</b>Three drugs stopped</li><li><b>18:25</b>Blood drawn for antibodies</li><li><b>21:00</b>Vital capacity 1.50 L</li><li><b>21:35</b>Intensive care</li><li class="now"><b>22:50</b>Your choice</li></ol>
<table class="bt tight"><tbody><tr><th></th><th>17:00</th><th>21:00</th><th>Line</th></tr><tr><td>Vital capacity, mL/kg</td><td>22.6</td><td>17.9</td><td>20</td></tr><tr><td>Pull in, cm H₂O</td><td>38</td><td>31</td><td>30</td></tr><tr class="hl"><td>One-breath count</td><td>14</td><td>11</td><td>25</td></tr></tbody></table><p class="cap">Four hours, and a fifth of his breath.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Prednisone 60 mg<small>It helps within weeks. In 23 of 55 people it made the weakness worse first.</small></span></li>
<li class="opt"><b>B</b><span>Nothing until the antibodies are back<small>They take three to five days. He has lost a fifth of his breath in four hours.</small></span></li>
<li class="opt"><b>C</b><span>A tablet that strengthens the handover, within the hour<small>It works, and it makes saliva. He is already being suctioned, and a mask is the plan.</small></span></li>
<li class="opt ok"><b>D</b><span>Immune globulin or plasma exchange<small>Neither works tonight, and one needs a large catheter.</small></span></li></ol>
<div class="strip frag"><b>D.</b> In a randomized trial of 84 people with worsening weakness, 69% improved with immune globulin and 65% with exchange. Immune globulin can be running within hours: 0.4 g/kg a day for five days, 168 g in all.</div></div></div>`,
  notes: "The numbers: Bae 2006 (23 of 55, 42%) and Barth 2011 (84 people). Both titles name the disease, so they are cited later." },
{ id: "night", spoil: 1, kicker: "17:00 to 01:20", title: "Three numbers get worse while the oxygen holds",
  html: `<div data-anim="trace" data-opts='{"type":"resp","stepwise":true,"h":560,"kg":84,"points":[{"h":0,"t":"17:00","vc":1.9,"nif":-38,"co2":41,"spo2":95},{"h":2,"t":"19:00","vc":1.75,"nif":-35,"co2":39,"spo2":95,"note":"19:00. Step-down unit. The vital capacity is down by 8%, and nobody is worried yet."},{"h":4,"t":"21:00","vc":1.5,"nif":-31,"co2":42,"spo2":94,"note":"21:00. 1.50 L is 18 mL/kg, below the line of 20. This is the call. In intensive care at 21:35."},{"h":6,"t":"23:00","vc":1.35,"nif":-27,"co2":47,"spo2":95,"note":"23:00. He is restless. Lorazepam is ordered at 23:02 and canceled at 23:08: he is short of air."},{"h":8.33,"t":"01:20","vc":1.2,"nif":-24,"co2":52,"spo2":92,"note":"01:20. Down 37% since 17:00. The carbon dioxide is 52, and the oxygen is still 92%."}],"events":[[2,"Step-down"],[4.58,"Intensive care"],[7.33,"Immune globulin"]]}'></div>
<p class="credit">Lines: a vital capacity of 20 mL/kg and a pull of 30 cm H₂O, from 114 people with another cause of weak breathing[@Lawn2001]. A carbon dioxide above 45 mmHg when a mask is started predicted failure in 24 episodes of this disease that began with a mask (Mayo Clinic, 2008); the title names it, so it is cited on the last slide.</p>`,
  notes: "The lines for vital capacity, pull and a fall of 30% come from 114 people with Guillain-Barré syndrome and are borrowed for every weak chest. The carbon dioxide values at 19:00, 21:00 and 23:00 are end-tidal, the first and the last from arterial blood." },
{ id: "q6", spoil: 1, kicker: "Question 6 · vote with your fingers", title: "01:30, and saliva pools in his throat. What now?",
  html: `<div class="cols2 even"><div><table class="bt"><thead><tr><th>01:20</th><th>Harold</th><th>Line</th></tr></thead><tbody><tr><td>Vital capacity</td><td>14 mL/kg</td><td>20</td></tr><tr><td>Pull, breathing in</td><td>24 cm H₂O</td><td>30</td></tr><tr><td>Carbon dioxide</td><td>52 mmHg</td><td>45</td></tr><tr><td>Oxygen saturation</td><td>92%, on 2 L</td><td></td></tr><tr class="hl"><td>Suction</td><td>every 10 to 15 min</td><td></td></tr></tbody></table></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>More oxygen, and another gas in an hour<small>Oxygen moves no air. It would hide the next step down.</small></span></li>
<li class="opt ok"><b>B</b><span>The tube, now, while it is calm<small>It buys a week or more on a ventilator, with the pneumonia and the weaning that go with it.</small></span></li>
<li class="opt"><b>C</b><span>BiPAP, a mask that pushes air, with a stop time<small>Defensible, and what the team did: a stop time on the board and the airway team in the room. A mask cannot clear a throat.</small></span></li>
<li class="opt"><b>D</b><span>Wait: the immune globulin has been running for an hour<small>It works over days. Nothing that has been given tonight will move these numbers before morning.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Carbon dioxide already above 45 mmHg, and saliva he cannot clear: both published arguments against a mask are on his chart tonight.</div></div></div>`,
  notes: "BiPAP was enough in 38% of 92 attempts in a German series (Neumann 2020). In 24 episodes that began with BiPAP, 14 avoided the tube, and a carbon dioxide above 45 at the start predicted failure (Seneviratne 2008)." },
{ id: "rns", spoil: 1, kicker: "Tuesday, 10:00 · read it yourself", title: "The same muscle, asked three times a second",
  html: `<div class="cols2 w-fig"><div data-anim="trace" data-opts='{"type":"rns","muscle":"Right trapezius","dec":24,"amp":7.8,"after":[{"label":"After 10 s of effort","dec":6},{"label":"3 minutes later","dec":27}],"teach":["Compare the first response with the fourth: it is 24% smaller. Up to 10% is normal.","A normal first response that shrinks with use: the nerve sends enough, and too little of it lands.","Ten seconds of effort top up the nerve ending. The drop is almost gone: 6%.","Three minutes later the store has run down. The drop is back, and larger: 27%."],"h":470}'></div>
<div class="sep side"><h4 class="lab">One muscle finds, of 100 people with the disease</h4><div class="chart" data-chart="rnsyield"></div><p class="cap">Drop of 10% or more in one muscle; 79 people with the disease, 62 without. False alarms: 4% at the shoulder, none elsewhere[@Lamb2020].</p>
<div class="strip c frag">His hand lost 7%, which is normal. Test the muscles that are weak, and more than one.</div></div></div>`,
  notes: "First response 7.8 mV in the trapezius, 9.2 mV in the hand. The face could not be recorded because of the tape around the tube." },
{ id: "q7", spoil: 1, kicker: "Question 7 · vote with your fingers", title: "Everyone with this disease gets a CT of the chest. Why?",
  html: `<div class="cols2 even"><div><figure class="fig"><img src="img/k_cxr.webp" alt="Chest radiograph, front view, with normal lung volumes and a thin band at the left base"></figure><figcaption class="cap">Sunday, 08:32, before any of this. The report: no pneumonia, mediastinum not clearly widened.</figcaption></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>To find the pneumonia that set it off<small>A film answers that. His showed none.</small></span></li>
<li class="opt"><b>B</b><span>To find a clot in the lung<small>His breath failed because his muscles did. The oxygen fell last.</small></span></li>
<li class="opt ok"><b>C</b><span>To find a tumor of the thymus, the gland behind the breastbone<small>It costs contrast and a trip out of the unit in a ventilated man.</small></span></li>
<li class="opt"><b>D</b><span>To find a lung cancer: he smoked for fifteen years<small>That is the scan for the other disease of this junction, the one with weak thighs and a dry mouth. His legs are the strongest part of him.</small></span></li></ol>
<div class="strip frag"><b>C.</b> 148 of 964 people with this disease had one: 15.4%[@AlvarezVelasco2021].</div>
<div class="strip c frag">A chest radiograph does not answer it. The 3.1 cm mass is on the film above: it lies over the aortic arch and makes no border of its own, which is how a careful report missed it.</div></div></div>`,
  notes: "The guidance asks for CT or MRI of the chest in everyone with a new diagnosis[@Gilhus2024]." },
{ id: "ct", spoil: 1, kicker: "Tuesday, 11:40 · find it yourself", title: "What does not belong here?",
  html: `<div class="cols2 wide-l"><div data-anim="find" data-opts='{"img":"s_chest_ax","q":"Point at what does not belong here.","answer":"Behind the breastbone, in front of the aorta: a lobulated mass, 31 mm across.","targets":[{"x":1558,"y":775,"r":165}],"aria":"CT of the chest with contrast, axial, at the level of the aortic arch"}'></div>
<div class="sep"><h4 class="lab">How to look</h4><ol class="chk"><li>Start at the breastbone, the bright bar at the top, and walk back.</li><li>Next comes a wedge of dark fat. At 71 it should be nearly empty.</li><li>Then the aorta, bright with contrast.</li></ol>
<div class="strip c frag">3.1 × 2.3 × 2.8 cm, left of the midline. The fat between it and the aorta is kept, so nothing suggests that it has grown in.</div>
<p class="credit frag">A real CT of another man of 70, with the mass added for teaching. TCIA CT Lymph Nodes, CC BY 3.0.</p></div></div>`,
  notes: "Let several people point. Then press once for the ring and again for the reading. The first morning’s chest film was read as “not clearly widened”." },
{ id: "dx", spoil: 2, kicker: "Thursday, 14:10", title: "Generalized myasthenia gravis, with a thymoma",
  html: `<table class="bt"><colgroup><col style="width:24%"><col style="width:36%"><col></colgroup><thead><tr><th>The piece</th><th>Harold</th><th>In people with the disease</th></tr></thead><tbody>
<tr><td><b>It tires</b></td><td>lids 7 → 4 mm within one minute</td><td>the core sign</td></tr>
<tr class="frag"><td><b>Ice repairs it</b></td><td>4 → 8 mm</td><td>16 of 20, and 0 of 20 without the disease[@Golnik1999]</td></tr>
<tr class="frag"><td><b>The handover fades</b></td><td>−24% at the fourth response</td><td>30 to 42 of 100, for one muscle[@Lamb2020]</td></tr>
<tr class="frag hl"><td><b>The antibody</b></td><td>14.2 nmol/L, limit 0.4</td><td>88 of 100[@Vincent1985], nearly 90 in the elderly[@Murai2011]</td></tr>
<tr class="frag"><td><b>The tumor</b></td><td>3.1 cm, in the thymus</td><td>15 of 100[@AlvarezVelasco2021]</td></tr></tbody></table>
<div class="strip c frag">His own antibodies block and destroy the receptors on his muscles. A cold, two antibiotics and magnesium pushed him over the edge: a myasthenic crisis.</div>`,
  notes: "Acetylcholine receptor antibodies: binding 14.2 nmol/L, blocking 48%, modulating 78%; striational antibodies 1:1,920. Infection is the most common trigger of a crisis, 38% in one series[@Thomas1997]." },
{ id: "three", spoil: 2, kicker: "The mimics next door", title: "One junction, three ways to break it",
  html: `<div data-anim="mg-three"></div>`,
  notes: "The responses are typical patterns, drawn. Reflexes and pupils are clinical descriptions without a percentage. Lambert-Eaton: Titulaer 2011. Botulism: responses that grow at 20 per second were the most useful sign[@Kongsaengdao2009]." },
{ id: "drugs", spoil: 2, kicker: "Where the treatments act", title: "Follow one antibody, and find the drug for each stop",
  html: `<div data-anim="mg-drugs"></div>`,
  notes: "Approval dates: FDA records, read on 25 December 2026[@FDA2026]. Gefurulimab and cemdisiran are from November 2026, nipocalimab from April 2025, inebilizumab for this disease from December 2025[@Amgen2025]. Trial results: backup slide “New drugs, each against placebo”." },
{ id: "helps", spoil: 2, kicker: "What the trials say", title: "How long each treatment takes to help",
  html: `<div class="cols2 even"><div><h4 class="lab">Immune globulin or exchange</h4><div class="chart" data-chart="ivigplex"></div><p class="cap">Moderate to severe disease, 84 people, assigned at random. No difference between the two[@Barth2011].</p><p class="small frag">Both work within days. Neither helps in the first hours, so a man who needs a tube tonight needs the tube.</p></div>
<div class="sep"><h4 class="lab">Prednisone</h4><div class="stat c"><b>42%</b><span>got definitely worse first: 23 of 55 people, more often the older ones and those with a weak throat[@Bae2006]</span></div>
<div class="strip frag">Harold: 20 mg on Day 9, after the immune globulin and after the tube. Up by 10 mg every four days, to 50.</div>
<p class="small frag">Azathioprine lets the steroid go down. After three years the median dose was 0 mg with it and 40 mg on alternate days without it[@Palace1998].</p></div></div>
<table class="bt tight"><colgroup><col style="width:30%"><col style="width:22%"><col></colgroup><thead><tr><th>Treatment</th><th>Until it helps</th><th>What that means on his first night</th></tr></thead><tbody>
<tr><td>A breathing tube</td><td>minutes</td><td>The only one that works tonight</td></tr>
<tr><td>Pyridostigmine, by mouth</td><td>15 to 30 minutes</td><td>Symptoms only, and it adds saliva</td></tr>
<tr class="hl"><td>Plasma exchange</td><td>1 to 2 exchanges</td><td>Needs a catheter, a team, three hours</td></tr>
<tr class="hl"><td>Immune globulin</td><td>1 to 2 weeks</td><td>Hanging by 00:20, and it did not stop the tube at 03:10</td></tr>
<tr><td>Prednisone</td><td>2 to 4 weeks</td><td>23 of 55 people got worse first[@Bae2006]</td></tr>
</tbody></table>
<p class="cap">Thymectomy 6 to 12 months, azathioprine 6 to 18 months: both belong to the year after. Times to onset from a 2018 review[@Farmakidis2018].</p>`,
  notes: "Guidance: raise prednisone slowly from 5 to 10 mg, or start with 30 to 50 mg only together with immune globulin or exchange[@Gilhus2024]. The table answers the question the room always asks: if it works in days, what carries him through the night?" },
{ id: "talk", spoil: 2, kicker: "At the bedside · Day 10, 16:00", title: "“You did not have strokes”",
  html: `<div class="cols2 wide-l"><div class="talk tight"><p>“You did not have strokes. Not seven weeks ago, not three weeks ago, and not that Sunday. Three scans of your brain are clear.”</p>
<p class="frag">“The trouble is where your nerves meet your muscles. Your own defense wears down the contacts. They work when you are rested, and give out when you use them. It is called myasthenia gravis, and it can be treated.”</p>
<p class="frag">“The cold, the two antibiotics and the magnesium made it much worse. We gave you some of that. And we measured your breath at five in the afternoon. It should have been at nine in the morning.”</p>
<p class="frag">“The scan shows a growth in front of your heart, three centimeters across. We expect that it can be taken out whole, and that takes care of the growth. The muscle disease stays, and we will treat it for years.”</p>
<p class="frag">“This card stays in your wallet. Show it before anyone gives you a new drug.”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>Takes the wrong name back,</b> first and plainly.</li><li><b>One picture</b> that a machinist can use.</li><li><b>Says what we did,</b> before he has to ask.</li><li><b>Hope with its limits.</b></li><li><b>His part.</b> He keeps lists.</li></ol></div></div>`,
  notes: "Two people read it to each other. Half an hour in real life. He asked: could the antibiotics have done it alone? Probably not; with the infection and the magnesium, probably. Can he sing? Probably, not this month." },
{ id: "surgery", spoil: 2, kicker: "Day 40", title: "His operation was for the tumor",
  html: `<div class="cols2 even"><div><h4 class="lab">People without a thymoma: needed azathioprine</h4><div class="chart" data-chart="mgtxaza"></div><h4 class="lab">In hospital for a worsening</h4><div class="chart" data-chart="mgtxhosp"></div><p class="cap">Prednisone with or without removal of the thymus, 126 people aged 18 to 65, three years[@Wolfe2016]. Thymoma was an exclusion.</p></div>
<div class="sep"><h4 class="lab">Harold</h4><ol class="chk"><li><b>What came out.</b> Thymoma, type B1, 3.1 cm, through its capsule only under the microscope. Margins clear.</li><li><b>What to expect.</b> Of 262 people whose thymoma was removed, 95% were alive after 5 years and 91% after 10. It came back in 12[@Safieddine2014].</li><li><b>What stays.</b> A CT every year, and the disease: with a thymoma it is harder to treat[@AlvarezVelasco2021].</li></ol></div></div>`,
  notes: "Robotic, from the left, both phrenic nerves spared, tube out in the operating room, home on Day 43. Stage IIa in the Masaoka-Koga system, stage I in the TNM system (9th edition). No radiotherapy. MGTX: the muscle score averaged 6.15 with surgery and 8.99 without, over three years." },
{ id: "year", spoil: 2, kicker: "One year", title: "From fourteen to two, with one step back",
  html: `<div class="cols2 w-fig"><div><div class="chart tall" data-chart="adl"></div><p class="cap">MG-ADL: eight everyday functions, 0 to 3 points each. Scored on the day of the page and at five visits after it.</p></div>
<div class="sep side"><h4 class="lab">What to tell the next family</h4><ol class="chk"><li><b>Survival.</b> In US hospitals 4.5% die in a crisis[@Alshekhlee2009]. In a German series of 250 ventilated people, median age 72, it was 12%[@Neumann2020].</li><li><b>The machine.</b> Half were off it by day 12 to 13[@Neumann2020][@Thomas1997]. Harold: day 7.</li><li><b>After.</b> One in five is readmitted within a year[@Habib2024].</li></ol>
<div class="strip frag">A good result. Two immune drugs keep it that way.</div></div></div>`,
  notes: "Day 0: 14, Day 15: 8, Day 29: 5, Day 92: 3, Day 170: 6 with a cold, Day 365: 2. Prednisone 5 mg, azathioprine 200 mg, pyridostigmine 60 mg three times a day. CT clear." },
{ id: "miss", spoil: 2, kicker: "Do not miss", title: "Five things that looked right at the time",
  html: `<table class="bt"><colgroup><col style="width:28%"><col style="width:36%"><col></colgroup><thead><tr><th>It looked like</th><th>What was wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>A normal examination, at 08:30</td><td>Every complaint came in the evening</td><td>Examine at the hour of the complaint, and after use</td></tr>
<tr><td>Magnesium 1.7, replaced by protocol</td><td>It holds back the messenger at every junction[@FuchsBuder1996]</td><td>Leave a normal level alone</td></tr>
<tr><td>Levofloxacin, because of a penicillin label</td><td>Boxed warning[@LevoLabel]; in reports the weakness came a median of one day later[@Jones2011]</td><td>First ask what the infection was: a cold virus on the panel, procalcitonin 0.08, a clear film. No antibiotic was needed at all. If one had been, the label was never tested, and a cephalosporin has no reports of worsening[@Sheikh2021]</td></tr>
<tr><td>Lorazepam for a restless man at 23:00</td><td>Restless because he was short of air</td><td>Measure the breath before any sedative</td></tr>
<tr class="hl"><td>95% on the monitor</td><td>At a carbon dioxide of 52 it still read 92%, on two liters</td><td>Count, vital capacity and pull, every two hours</td></tr></tbody></table>`,
  notes: "The risk of a single course is small: worsening after 1.6% of levofloxacin and 1.5% of azithromycin courses in 365 people[@Uysal2025]. In a man who already chokes, small is too much, and there is almost always another drug." },
{ id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The cheapest tests found it",
  html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>Free</h4><p>A finger, a watch, a glove of ice, one breath counted aloud.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>What the page asked for</h4><p>Echo, loop recorder, clot panels, a fourth MRI: about $5,100. None of it was done.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>The drug</h4><p>168 g of immune globulin: about $16,100 to $16,600, depending on the product[@CMS2026].</p></div></div></div>`,
  notes: "Prices are 2026 Medicare rates. The breathing watch, nine orders, costs about $110." },
{ id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
  html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>A stroke does not get better every morning.</h4><p>Worse with use and better with sleep means the junction. Ask for the hour, then use your thumb and a glove of ice.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Measure the breath while the oxygen is still normal.</h4><p>20 mL/kg, a pull of 30, or a fall of 30%[@Lawn2001]. His saturation was 92% when the carbon dioxide was 52.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Take three drugs off his list, and look into the chest.</h4><p>Quinolones, macrolides, magnesium in the vein. And one CT for everyone: 15 of 100 have a thymoma[@AlvarezVelasco2021].</p></div></div></div>`,
  notes: "Ask for the room’s points first. The debrief shows these three as well." },
{ id: "q8", spoil: 2, kicker: "Question 8 · vote with your fingers", title: "Weak thighs, dry mouth, and reflexes that come back",
  html: `<div class="cols2 even"><figure class="fig"><div data-anim="bodymap" data-opts='{"view":"front","story":false,"caption":false,"labelSide":"none","w":700,"h":540,"weak":{"hip-R":3,"hip-L":3,"thigh-R":4,"thigh-L":4,"shoulder-R":4,"shoulder-L":4},"reflex":{"knee":[0,0],"ankle":[0,0]}}'></div><figcaption>A new patient, 66, a smoker. Darker means weaker; the numbers are reflexes, 0 to 4. After ten seconds of effort the knees jerk.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>MRI of the lumbar spine<small>Pressed roots do not dry the mouth, and effort does not bring their reflexes back.</small></span></li>
<li class="opt"><b>B</b><span>MRI of the brain<small>Her reflexes are gone. The brain would make them brisk.</small></span></li>
<li class="opt ok"><b>C</b><span>CT of the chest, and PET if it is clear<small>Radiation, a wait, and a repeat in six months if both are clear.</small></span></li>
<li class="opt"><b>D</b><span>CT of the chest, to look for a thymoma<small>The right picture for the wrong growth. Her junction fails on the nerve side, and that one goes with a small-cell cancer of the lung.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The other side of the same junction: Lambert-Eaton. About half have a small-cell lung cancer[@Titulaer2011a]. A bedside score sorts them: 0 or 1 point, at most 2.6%; 4 or more, at least 93.5%[@Titulaer2011b].</div></div></div>`,
  notes: "The score is DELTA-P: age at onset, smoking, weight loss, bulbar weakness, erectile dysfunction, performance status. The blood test is the antibody against calcium channels." },
{ id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "About thirty seconds a question." },

/* ------------------------------------------------------------------ backup */
{ id: "b-numbers", backup: true, spoil: 2, kicker: "Backup · sources", title: "The numbers of the first evening, with their sources",
  html: `<table class="bt tight"><colgroup><col style="width:30%"><col style="width:46%"><col></colgroup><thead><tr><th>What you did</th><th>What is known</th><th>Source</th></tr></thead><tbody>
<tr><td>Ice, 2 minutes</td><td>2 mm or more in 16 of 20 with the disease, 0 of 20 without; negative in 3 of 4 with a closed lid</td><td>Golnik[@Golnik1999]</td></tr>
<tr><td>Rest against ice</td><td>median gain 2 mm against 4.5 mm (n = 10)</td><td>Kubis[@Kubis2000]</td></tr>
<tr><td>The breath count</td><td>25 or more is usual; in 31 people it rose and fell with vital capacity and neck strength</td><td>Dishnica[@Dishnica2023], Elsheikh[@Elsheikh2016]</td></tr>
<tr><td>Steroid tonight?</td><td>definitely worse first in 23 of 55 (42%)</td><td>Bae[@Bae2006]</td></tr>
<tr><td>Immune globulin or exchange</td><td>69% against 65% improved (n = 84)</td><td>Barth[@Barth2011]</td></tr>
<tr><td>BiPAP at 01:30</td><td>enough in 38% of 92 attempts; in another series 14 of 24 episodes avoided the tube, and CO₂ above 45 predicted failure; without a raised CO₂ a trial may prevent the tube</td><td>Neumann[@Neumann2020], Seneviratne[@Seneviratne2008], Rabinstein[@Rabinstein2002]</td></tr></tbody></table>` },
{ id: "b-tests", backup: true, spoil: 2, kicker: "Backup · tests", title: "How far can you trust each test?",
  html: `<table class="bt tight"><colgroup><col style="width:34%"><col style="width:26%"><col style="width:18%"><col></colgroup><thead><tr><th>Test</th><th>Finds</th><th>False alarms</th><th>Source</th></tr></thead><tbody>
<tr><td>Ice on a drooping lid</td><td>80%</td><td>0 of 20</td><td>Golnik[@Golnik1999]</td></tr>
<tr><td>Lid twitch</td><td>50 to 99%</td><td>0 to 25%</td><td>review[@Pietris2023]</td></tr>
<tr><td>Nerve stimulation, face</td><td>47% generalized, 18% ocular</td><td>none</td><td>Zinman[@Zinman2006]</td></tr>
<tr><td>Single-fiber EMG, ocular disease</td><td>79% (95% CI 73 to 85)</td><td>20% (10 to 29)</td><td>meta-analysis[@Giannoccaro2020]</td></tr>
<tr class="hl"><td>Receptor antibody, all patients</td><td>88%</td><td>very rare</td><td>Vincent[@Vincent1985]</td></tr>
<tr><td>Receptor antibody, ocular</td><td>71% of 223</td><td></td><td>Peeler[@Peeler2015]</td></tr></tbody></table>
<p class="cap">A normal single-fiber study in a weak muscle practically excludes a disease of the junction[@Juel2019].</p>`,
  notes: "Generalized means more than the eyes: throat, neck, limbs or breathing." },
{ id: "b-antibodies", backup: true, spoil: 2, kicker: "Backup · antibodies", title: "When the first antibody test is negative",
  html: `<div class="cols2 even"><div><ol class="chk"><li><b>Repeat it.</b> Some early samples turn positive later[@Vincent1985].</li><li><b>Ask for MuSK,</b> an antibody against a protein that gathers the receptors. Face, throat and neck are hit hardest, more often in women[@Evoli2018].</li><li><b>Cell-based tests.</b> Of 82 people without a result, 19.5% had clustered receptor antibodies and 8.5% MuSK antibodies[@Damato2022].</li><li><b>Single-fiber EMG</b> of a weak muscle.</li></ol></div>
<div class="sep"><h4 class="lab">Harold’s panel</h4><table class="bt"><tbody><tr><td>Binding</td><td>14.2 nmol/L</td><td>below 0.4</td></tr><tr><td>Blocking</td><td>48%</td><td>below 15</td></tr><tr><td>Modulating</td><td>78%</td><td>below 20</td></tr><tr><td>Striational</td><td>1:1,920</td><td>below 1:120</td></tr></tbody></table><p class="cap">Striational antibodies are found mainly with a thymoma and in some people with late onset[@Skeie2006]. MuSK was not run: the laboratory stops when the first test is positive.</p></div></div>` },
{ id: "b-ocular", backup: true, spoil: 2, kicker: "Backup · when it stays in the eyes", title: "Double vision and a drooping lid: how often does it spread?",
  html: `<div class="cols2 even"><div><div class="chart" data-chart="ocular"></div><p class="cap">Ocular disease that became generalized, with 95% intervals[@Guguen2022].</p></div>
<div class="sep"><ol class="chk"><li><b>Look for it at every visit.</b> Voice, chewing, neck, stairs, one breath counted.</li><li><b>Prednisone for the eyes</b> worked in a small trial: treatment failed in 1 of 6 people with it and in all 5 without it[@Benatar2016].</li><li><b>The chest scan</b> is due here as well.</li></ol></div></div>` },
{ id: "b-newdrugs", backup: true, spoil: 2, kicker: "Backup · new drugs", title: "New drugs, each against placebo",
  html: `<div class="chart tall" data-chart="newdrugs"></div>
<p class="cap">Difference in MG-ADL against placebo, 95% CI. Rozanolixizumab[@Bril2023], zilucoplan[@Howard2023], inebilizumab[@Nowak2025], nipocalimab[@Antozzi2025], satralizumab[@Habib2025], whose development was stopped. Different scales of time, so this is no ranking.</p>
<div class="cols2 even"><p class="small">Efgartigimod: 68% responded, 30% on placebo[@Howard2021]. Ravulizumab: −3.1 against −1.4 points at week 26[@Vu2022].</p><p class="small">Eculizumab missed the main goal of its trial (p = 0.07)[@Howard2017]. Six weekly infusions of the patient’s own trained cells: 10 of 15 improved, 3 of 11 on placebo, phase 2b[@Vu2026].</p></div>`,
  notes: "A change of 2 points in MG-ADL is usually taken as meaningful. All trials were in people with antibodies against the receptor, or mostly so." },
{ id: "b-steroids", backup: true, spoil: 2, kicker: "Backup · long treatment", title: "Prednisone without the dip, and the drugs that spare it",
  html: `<table class="bt tight"><colgroup><col style="width:30%"><col style="width:44%"><col></colgroup><thead><tr><th>Choice</th><th>What the evidence says</th><th>Source</th></tr></thead><tbody>
<tr><td>Slow start, 5 to 10 mg steps</td><td>recommended to avoid early worsening</td><td>guidance[@Gilhus2024]</td></tr>
<tr><td>30 to 50 mg from the start</td><td>only together with immune globulin or exchange</td><td>guidance[@Gilhus2024]</td></tr>
<tr><td>Azathioprine added</td><td>median steroid dose 0 against 40 mg on alternate days after 3 years</td><td>trial[@Palace1998]</td></tr>
<tr><td>Mycophenolate added</td><td>44% against 39% reached the goal: no difference</td><td>trial[@Sanders2008]</td></tr>
<tr><td>Rituximab, new disease</td><td>71% (17 of 24) against 29% (6 of 21)</td><td>trial[@Piehl2022]</td></tr></tbody></table>
<p class="cap">Harold: prednisone 20 mg from Day 9, 50 mg from Day 21, down from Day 60; azathioprine from Day 15, after a normal TPMT and NUDT15 test.</p>` },
{ id: "b-exchange", backup: true, spoil: 2, kicker: "Backup · the first week", title: "Immune globulin or plasma exchange?",
  html: `<table class="bt tight"><colgroup><col style="width:24%"><col style="width:38%"><col></colgroup><thead><tr><th></th><th>Immune globulin</th><th>Plasma exchange</th></tr></thead><tbody>
<tr><td>Dose</td><td>2 g/kg over 3 to 5 days[@Gilhus2024]</td><td>5 exchanges of one plasma volume[@Barth2011]</td></tr>
<tr><td>Needs</td><td>a normal immunoglobulin A, working kidneys</td><td>good veins or a central line, a stable pressure</td></tr>
<tr><td>Watch for</td><td>clots: 1.38 events per 100 patient-years[@Rogers2026], headache, kidneys</td><td>low pressure, infection at the line</td></tr>
<tr><td>Trial, improved</td><td>69%</td><td>65%[@Barth2011]</td></tr>
<tr><td>Observed, not assigned</td><td></td><td>less often ventilated when given first (p = 0.003)[@Neumann2020]</td></tr></tbody></table>
<p class="cap">Hospital deaths after adjustment did not differ[@Mandawat2010]. If one has not worked after about a week, the other can follow (expert opinion).</p>` },
{ id: "b-abx", backup: true, spoil: 2, kicker: "Backup · antibiotics", title: "How dangerous is one course of an antibiotic?",
  html: `<div class="cols2 even"><div><div class="chart" data-chart="abx"></div><p class="cap">365 people with the disease, 918 courses[@Uysal2025]. Intervals calculated from the counts (Wilson).</p></div>
<div class="sep"><ol class="chk"><li><b>The risk of one course is small,</b> and the infection itself is a trigger. The two are hard to separate.</li><li><b>The reported cases are severe.</b> Of 37 people who worsened on a fluoroquinolone, 11 needed a ventilator and 2 died, a median of one day after the first dose[@Jones2011].</li><li><b>So choose another drug</b> when there is one, and watch closely when there is none.</li></ol></div></div>` },
{ id: "b-card", backup: true, spoil: 2, kicker: "Backup · the card in his wallet", title: "What the card says, and how strong the reasons are",
  html: `<table class="bt tight"><colgroup><col style="width:36%"><col style="width:20%"><col></colgroup><thead><tr><th>Drug</th><th>The card says</th><th>Why</th></tr></thead><tbody>
<tr><td>Fluoroquinolones, telithromycin</td><td>avoid</td><td>boxed warning[@LevoLabel], severe reports[@Jones2011][@Perrot2006]</td></tr>
<tr><td>Magnesium in the vein</td><td>avoid</td><td>one of two drugs tied to worsening in hospital patients, with labetalol in the vein[@Petrucelli2024]</td></tr>
<tr><td>Quinine, also in tonic water</td><td>avoid</td><td>contraindicated by its label; weakens the junction on both sides[@Sheikh2021]</td></tr>
<tr><td>Macrolides, aminoglycosides</td><td>avoid if another will do</td><td>case reports and mechanism[@Sheikh2021]</td></tr>
<tr><td>Beta-blockers</td><td>ask first</td><td>more worsenings in one cohort (p &lt; .01)[@Gummi2019]; weak evidence</td></tr>
<tr><td>Contrast for CT</td><td>allowed when needed</td><td>12.3% worsened later[@Rath2017]; within a day 6.3% against 0.6%[@Somashekar2013]</td></tr>
<tr><td>Statins</td><td>allowed</td><td>a handful of case reports[@Gale2014]</td></tr></tbody></table>` },
{ id: "b-crisis", backup: true, spoil: 2, kicker: "Backup · the ventilator", title: "How long the machine is needed",
  html: `<div class="cols2 even"><div><div class="chart" data-chart="wean"></div><p class="cap">Off the ventilator, percent, in a US series[@Thomas1997]. Harold came off on Day 8, the seventh day after the tube.</p></div>
<div class="sep"><ol class="chk"><li><b>What slows it.</b> Age over 50, a vital capacity below 25 mL/kg in the first week, a collapsed lung base[@Thomas1997].</li><li><b>A tracheostomy within ten days</b> went with fewer days on the ventilator, 26 against 42 (observational)[@Angstwurm2022].</li><li><b>The first try to come off fails</b> in about one in seven, 18 of 126[@Mazeraud2024]. His own first trial did, on Day 6.</li></ol></div></div>` },
{ id: "b-checkpoint", backup: true, spoil: 2, kicker: "Backup · another trigger", title: "When a cancer drug starts the disease",
  html: `<div class="cols3"><div class="stat"><b>65</b><span>people whose disease began or flared on an immune checkpoint inhibitor[@Safa2019]</span></div><div class="stat sep"><b>45%</b><span>went into respiratory failure</span></div><div class="stat c sep"><b>38%</b><span>died, more than half of them of the junction disease itself</span></div></div>
<div class="strip frag">Weak lids, a weak voice or a weak neck on one of these drugs: count the breath today, and look at the heart and the muscle enzyme as well. Immune globulin or exchange first did better than steroids alone.</div>`,
  notes: "24 of 65 died; 15 of them because of the disease (23% of all)." },
{ id: "b-anesthesia", backup: true, spoil: 2, kicker: "Backup · anesthesia", title: "Two relaxants, two answers",
  html: `<div class="cols2 even"><div><h4 class="lab">Succinylcholine</h4><p class="leadin">Too little happens.</p><p>It works by exciting the receptors. When half are gone, a larger dose is needed for the same effect[@Eisenkraft1988].</p></div>
<div class="sep"><h4 class="lab">Rocuronium</h4><p class="leadin">Too much happens.</p><p>It blocks the receptors that are left. Give a small dose, measure at the nerve, and have sugammadex ready. In a cohort of 1,143 such operations the outcomes were no different[@Tsukada2021].</p></div></div>
<div class="strip frag">Harold: at 03:10 no relaxant at all, because he was already weak enough. On Day 40 rocuronium 25 mg, then sugammadex 200 mg, and the tube out in the operating room.</div>` },
{ id: "b-scales", backup: true, spoil: 2, kicker: "Backup · the scales", title: "MG-ADL and QMG, worked out for him",
  html: `<table class="bt tight num"><colgroup><col style="width:40%"><col><col><col><col><col><col></colgroup><thead><tr><th>MG-ADL, 0 to 3 each</th><th>Day 0</th><th>15</th><th>29</th><th>92</th><th>170</th><th>365</th></tr></thead><tbody>
<tr><td>Talking, chewing, swallowing</td><td>6</td><td>3</td><td>1</td><td>0</td><td>2</td><td>0</td></tr><tr><td>Breathing</td><td>2</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Brushing teeth or hair, chair</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Double vision, eyelids</td><td>4</td><td>3</td><td>3</td><td>2</td><td>3</td><td>2</td></tr><tr class="hl"><td>Total, 0 to 24</td><td>14</td><td>8</td><td>5</td><td>3</td><td>6</td><td>2</td></tr></tbody></table>
<p class="cap">QMG, thirteen measured items, 0 to 39: Day 0 22, Day 29 13, Day 365 6. The patient answers the first scale, the examiner measures the second. Neither is a reason to change drugs by itself.</p>` },
{ id: "b-drugcost", backup: true, spoil: 2, kicker: "Backup · prices", title: "What the drugs cost, before the rest of the bill",
  html: `<div class="chart" data-chart="drugcost"></div><p class="cap">Medicare Part B payment limits, October to December 2026[@CMS2026], for a man of 84 kg. Efgartigimod: 840 mg an infusion, four weekly infusions a cycle; the next cycle depends on symptoms.</p>
<div class="strip frag">Payment limits, not what a hospital pays and not what a family pays. The admission itself is paid as one case, about $11,700.</div>`,
  notes: "ICER set a value-based price of $13,200 to $19,400 a year for eculizumab in 2021[@ICER2021]." }
],

quiz: [
{ q: "He has had three spells of slurred speech. Which answer speaks most against a TIA?", a: ["The MRI was clear each time", "No arm was weak", "It lasted several hours", "His mornings are normal and his evenings are not"], c: 3, why: "A TIA can leave a clear scan (only 34.3% leave a mark[@Brazzelli2014]), spare the arms and last for hours. It does not follow the clock." },
{ q: "You hold up the weaker lid, and the other lid falls. Why?", a: ["The nerve on that side is damaged", "Both lids share one signal, and less is sent", "He is trying to wink", "The lid tendon has stretched"], c: 1, why: "When the weak lid is lifted for him, the brain sends less to both, and the other one loses its support." },
{ q: "Ice raised the left lid from 4 to 8 mm. How much would two minutes of closed eyes have done alone?", a: ["Nothing", "All of it", "About 2 mm", "It would have sunk further"], c: 2, why: "Medians of 2 mm after rest and 4.5 mm after ice in ten people[@Kubis2000]. His own rest test gave 2." },
{ q: "The double vision changes its pattern within 45 minutes. What does that tell you?", a: ["The problem is in the muscles or their junctions", "A nerve palsy is healing", "There is a lesion in the brainstem", "The first examination was careless"], c: 0, why: "A damaged nerve or a scar in the brainstem gives the same picture every time." },
{ q: "Weak lids, a nasal voice and a weak neck. Which finding fits a disease of the junction best?", a: ["Brisk reflexes", "Numb fingers", "Normal reflexes, before and after effort", "One wide pupil"], c: 2, why: "The order is lost in the handover to the muscle. Reflex, feeling and pupil stay as they were." },
{ q: "A weak patient on telemetry has a magnesium of 1.7 mg/dL (normal 1.7 to 2.4). The protocol asks for 2 g in the vein. You:", a: ["Give it, the heart comes first", "Give half of it", "Cancel it", "Give it by mouth"], c: 2, why: "The level is normal, and magnesium lowers the release of the messenger. In 20 patients it brought back a muscle relaxant that had worn off, in all 20[@FuchsBuder1996]." },
{ q: "84 kg, vital capacity 1.50 L, pull 31, saturation 94%. What does this mean?", a: ["Reassuring, the saturation is normal", "18 mL/kg: intensive care now", "Repeat it in the morning", "Treat the pneumonia first"], c: 1, why: "Below 20 mL/kg the risk of respiratory failure is high[@Lawn2001]. The saturation falls last." },
{ q: "At the start of BiPAP his carbon dioxide is 52. What does that predict?", a: ["The mask will probably be enough", "The mask will probably fail", "Nothing", "He is breathing too fast"], c: 1, why: "A carbon dioxide above 45 mmHg at the start was the one measurement that predicted failure in that series[@Seneviratne2008]. Saliva he cannot clear is the other argument against a mask, and he had both." },
{ q: "Nerve stimulation at three per second. Which pattern points to lost receptors on the muscle?", a: ["A small first response that grows", "A normal first response that shrinks by the fourth", "Slow conduction", "No response at all"], c: 1, why: "The nerve sends enough for the first signal. A small first response points to the nerve side of the junction." },
{ q: "Prednisone in a man with a weak throat, on the first night:", a: ["High dose, at once", "Never in this disease", "Later, or with immune globulin or exchange to cover it", "Only after the antibody result"], c: 2, why: "42% got definitely worse first[@Bae2006]. Guidance allows a high dose from the start only with one of the two rapid treatments[@Gilhus2024]." },
{ q: "Immune globulin or plasma exchange for worsening weakness?", a: ["Immune globulin works better", "Exchange works better", "A randomized trial found no clear difference; choose by the patient and the hour", "Neither works in a crisis"], c: 2, why: "69% improved with immune globulin and 65% with exchange in a randomized trial of 84 people with worsening weakness, few of them ventilated[@Barth2011]. A later meta-analysis leans slightly toward exchange, and in ventilated patients the observational data do too[@Gilhus2024 @Neumann2020]. The question at midnight is which one can be running within the hour." },
{ q: "Whom do you send for a scan of the chest?", a: ["Everyone with a new diagnosis of myasthenia gravis", "Only people over 60", "Only people with a cough", "Only people with a crisis"], c: 0, why: "15.4% of 964 people had a thymoma[@AlvarezVelasco2021]. Guidance asks for CT or MRI in all of them[@Gilhus2024]." },
{ q: "Weak thighs, a dry mouth, knee jerks that appear after ten seconds of effort. Where is the fault?", a: ["The calcium gates on the nerve ending", "The receptors on the muscle", "The nerve roots", "The muscle itself"], c: 0, why: "Lambert-Eaton. Effort pushes calcium into the ending, and for a moment enough messenger is released. About half have a small-cell lung cancer[@Titulaer2011a]." },
{ q: "In people without a thymoma, removing the thymus helped. Why does that trial not apply to Harold?", a: ["He is a man", "His antibody level was too high", "He was on a ventilator before", "It left out people with a thymoma, and people over 65"], c: 3, why: "MGTX enrolled people aged 18 to 65 without a thymoma[@Wolfe2016]. He was operated on for the tumor." },
{ q: "Half a year later: a cold, a nasal voice by evening. What is the plan he was given?", a: ["Wait a week", "Call the same day, raise the prednisone, and keep off the drugs on the card", "Levofloxacin at urgent care", "Stop the azathioprine"], c: 1, why: "He called on the first evening, went from 10 to 20 mg, took no antibiotic, and was better in three weeks." }
],

glossary: [
["Abduction", "The eye turns out, toward the ear."],
["Messenger (acetylcholine)", "The chemical a nerve ending releases to tell a muscle to pull. It crosses a gap of about 50 nanometers and is broken down within milliseconds."],
["Order set", "A ready-made group of orders in the record, signed with one click. Convenient, and the reason a drug can be given without anybody choosing it."],
["Pend", "An order that is written but not yet signed. It costs nothing and does nothing until somebody signs it."],
["Prevascular compartment", "The part of the chest in front of the great vessels, behind the breastbone. The thymus sits there."],
["Step-down unit", "A ward between the general floor and intensive care: continuous monitoring, more nurses, no ventilator."],
["Adduction", "The eye turns in, toward the nose."],
["Antibody", "A protein of the immune system that grips one target. Some illnesses come from antibodies that grip the body’s own parts."],
["BiPAP", "A tight mask that pushes air in when the patient breathes in, and less when he breathes out. No tube."],
["Blood gas", "Oxygen, carbon dioxide and acidity, measured in blood from an artery."],
["Breath count", "How far a person can count aloud after one deep breath, two numbers a second. 25 or more is usual."],
["Bubble study", "An echo with tiny bubbles in a vein. Bubbles that cross to the left side show a hole between the chambers."],
["Bulbar weakness", "Weakness of the muscles for speaking, chewing and swallowing."],
["Carbon dioxide", "The gas we breathe out. It rises when too little air is moved, often before the oxygen falls."],
["Complement", "Proteins in the blood that antibodies can call. They punch holes in membranes."],
["Curtain sign", "One lid is held up, and the other falls."],
["CT angiography", "CT with contrast that shows the arteries."],
["Decrement", "The muscle’s response to repeated nerve shocks gets smaller. More than 10% by the fourth is abnormal."],
["Diaphragm", "The main breathing muscle, between chest and belly."],
["Diffusion MRI", "A scan that lights up where brain tissue has just died, as in a fresh stroke."],
["Dysarthria", "Slurred speech. The words are right, the sound is not."],
["End-plate", "The spot on a muscle fiber where the nerve ends."],
["Fatigable weakness", "Weakness that comes with use and leaves with rest."],
["Immune globulin (IVIG)", "Antibodies from many donors, given through a vein."],
["Internuclear ophthalmoplegia", "A lesion in the brainstem that cuts the link between the two eyes: one eye is slow to turn in, the other beats."],
["Junction", "The gap where a nerve ending hands its signal to the muscle."],
["Levator", "The muscle that lifts the upper lid."],
["Loop recorder", "A small device under the skin that watches the heart rhythm for years."],
["Mediastinum", "The space between the lungs, with the heart, the large vessels and the windpipe."],
["MEP", "The strongest push a person can make breathing out, in cm H₂O."],
["Nasal speech", "Air leaks through the nose because the palate does not close."],
["NIF", "The strongest pull a person can make breathing in, in cm H₂O. Also called MIP. Written with a minus sign at the bedside."],
["NIHSS", "The NIH stroke scale, 0 to 42 points. It scores one moment and has no item for tiring."],
["Palate", "The soft roof of the mouth. It closes the way to the nose when we swallow and speak."],
["Paradoxical breathing", "The belly sinks when the person breathes in: a sign of a weak diaphragm."],
["Phrenic nerve", "The nerve that drives the diaphragm. One runs on each side of the heart."],
["Plasma exchange", "Blood is drawn, its liquid part with the antibodies is replaced, and the cells are given back."],
["Prism diopter", "The unit for how far two eyes stand apart."],
["Procalcitonin", "A blood test that rises with bacterial infection."],
["Ptosis", "A drooping upper lid."],
["Receptor", "A protein that waits for one messenger and opens when it arrives."],
["Safety factor", "How many times larger the signal is than the muscle needs. In healthy people about 3 to 5."],
["Single-fiber EMG", "A fine needle that measures how evenly two muscle fibers of one nerve fire. The most sensitive test of the junction."],
["TEE", "Transesophageal echo: an ultrasound probe in the gullet that looks at the back of the heart. It needs sedation."],
["Thrombophilia", "A tendency to form clots."],
["TIA", "A transient ischemic attack: an artery blocks for minutes to hours and opens again."],
["Vital capacity", "All the air a person can blow out after the deepest breath. About 60 to 70 mL per kilogram in a healthy man."]
],

faq: [
["Why not do the echo and the loop recorder anyway, to be safe?", "They answer one question: does the heart throw clots? His spells creep in over an hour or two and end with sleep, and no clot does that. The echo would also have brought a sedative and a probe into a throat that fails him."],
["Three scans are clear. Is a TIA excluded?", "No. Only 34.3% (95% CI 30.5 to 38.4) of definite TIAs leave a mark on diffusion MRI[@Brazzelli2014], and an early scan misses about 19% of strokes in the back of the brain[@Oppenheim2000]. The history and the bedside exclude it here."],
["Can a stroke cause weakness that varies?", "The strength lost to a stroke can fluctuate in the first days. It does not come back fully every night and fail again every evening for three months."],
["Does the stroke scale see this kind of weakness?", "Poorly. It scores one moment, it has no item for the lids, and it has none for tiring. He went from 2 to 0 to 2 to 3 on one Sunday."],
["Why does ice help?", "Cold keeps the messenger in the gap for longer. In the laboratory, cooling the muscle from 35 to 28 °C made the failing response larger. Part of the bedside effect is simply two minutes of rest."],
["Which common drugs weaken the junction?", "Fluoroquinolones, with a boxed warning on the label of levofloxacin[@LevoLabel], macrolides, aminoglycosides, magnesium in the vein[@FuchsBuder1996], quinine, and beta-blockers in the vein. Most other antibiotics are fine."],
["When do I intubate someone with weak breathing muscles?", "Before it is urgent. A vital capacity below 20 mL/kg, a pull weaker than 30, a push below 40 cm H₂O, or a fall of more than 30% went with respiratory failure in 114 people with Guillain-Barré syndrome[@Lawn2001]. Add secretions that cannot be cleared and a carbon dioxide that rises."],
["Why did the oxygen stay normal for so long?", "His lungs are healthy. The oxygen falls when the muscles have almost given out. The carbon dioxide rose from 41 to 52 while the saturation went from 95 to 92%."],
["What are the risks of immune globulin at 71?", "Clots, headache and the kidneys. In people treated for neuroinflammatory disease there were 1.38 clots per 100 patient-years with infusions into a vein and 0.52 with infusions under the skin, a difference that was not statistically significant[@Rogers2026]. He was given it slowly, with enoxaparin."],
["What if the antibody test comes back negative?", "Look for the other antibodies, and ask for single-fiber EMG of a weak muscle, the most sensitive test of the junction[@Juel2019]."],
["Can motor neuron disease look like this?", "Its form that begins in the throat, yes. Look for a wasted, flickering tongue and brisk reflexes. Nerve stimulation can mislead: in one old series 67% of patients had a decrement[@Denys1979]."],
["Could this be an inherited disease of the eye muscles?", "Those are slow and the same on both sides. The lids droop at breakfast as at dinner, and ice does not lift them[@McClelland2016][@Reintjes2026]."],
["And Miller Fisher syndrome?", "It starts within days, with an unsteady walk and lost reflexes. An antibody against GQ1b is found in about 85%[@Noioso2023]. His walk and his reflexes are normal."],
["Is a normal chest film enough?", "No. His was read as “not clearly widened” on the first morning."]
]
});
