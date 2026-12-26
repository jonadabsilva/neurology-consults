/* The teaching path of the case "Seizure, sleeping it off": path, slides, quiz, glossary, questions.
   Her numbers: dossiers/status.facts.md. Published numbers: dossiers/status.md, with [@Key] beside them. Parts in work/status/src, joined by work/status/build.sh. */
(function () {
"use strict";
/* a hundred people, filled column by column from the left. sets: [[from, to, color, press at which they appear or 0]] */
const person = (x, y, k) => `M${(x - 5.6 * k).toFixed(1)} ${(y + 6.4 * k).toFixed(1)}a${5.6 * k} ${5.6 * k} 0 1 0 ${11.2 * k} 0a${5.6 * k} ${5.6 * k} 0 1 0 ${-11.2 * k} 0ZM${(x - 9.4 * k).toFixed(1)} ${(y + 37 * k).toFixed(1)}V${(y + 23 * k).toFixed(1)}a${9.4 * k} ${8.6 * k} 0 0 1 ${18.8 * k} 0V${(y + 37 * k).toFixed(1)}Z`;
const people = (rows, k, label, sets) => { const cols = 100 / rows, w = 680 / cols, h = 52 * k, at = i => person(w * (Math.floor(i / rows) + 0.5), 2 + h * (i % rows), k), block = (a, b) => Array.from({ length: b - a }, (_, i) => at(a + i)).join(""); return `<svg viewBox="0 0 680 ${Math.round(h * rows)}" role="img" aria-label="${label}"><path d="${block(0, 100)}" fill="#C3CDD8"/>${sets.map(q => `<g${q[3] ? ` class="frag" data-at="${q[3]}"` : ""}><path d="${block(q[0], q[1])}" fill="${q[2]}"/></g>`).join("")}</svg>`; };

CASEPACK({ id: "status",

pathIntro: "One sequence through her chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  /* ============================================================ 1 · 08:15, the page */
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team. It is 08:15 on a Friday in November, and you have just been paged."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "08:15", k: [["Shaking began", "06:55"], ["Shaking stopped", "07:31"], ["Glasgow", "8"]] } },
    say: "Ruth Ann Delgado is 52 and runs the cafeteria of an elementary school. This morning she had a convulsion in the kitchen, and it took 36 minutes until the shaking stopped. The page is written in hospital words. Ativan is lorazepam, a drug that stops seizures and makes sleepy. Keppra is levetiracetam, the seizure medicine she takes every day. Post-ictal means after a seizure, while the brain recovers. Thirty-one people are in the waiting room, and the request is fair: a known epilepsy, good vital signs, two sedatives on board. The panel on the right is yours. Write down what could be going on, and rank it.",
    ask: "Before you see her: what would have to be true for a floor bed to be safe?",
    consider: [
      "The seizure would have to be over. Who decided that at 07:31, and by what?",
      "She would have to be waking up, a little more every quarter of an hour.",
      "The sleep would have to fit the doses. Somebody would have to add them up.",
      "Somebody who knows her would have to say: this is how she always is afterward."
    ],
    faq: [
      ["Is it unusual to sleep after a convulsion?", "No, nearly everyone does for some minutes. How long it should last is the first question of this hour."]
    ]
  },
  {
    id: "p-start", phase: 1, tab: "history", t: 1, title: "History: the people who saw it",
    act: { hx: ["hx-start", "hx-course", "hx-fall", "hx-ems", "hx-ride", "hx-stop"] },
    say: "Begin with the people who stood next to her. Denise, the lead cook, was checking in the milk with her: “eleven crates of”, and then no word came. The paramedic drove in with her. Her nurse saw the last jerk at 07:31. Two more answers are in the list if you want them: a delivery slip fixes the start at 06:55, and she breathed and had a pulse all the time.",
    ask: "On which side did it begin? And did it stop, or did it fade?",
    consider: [
      "It began with a stuck word and a pull at the right corner of the mouth. Speech and the right face belong to the left half of the brain.",
      "It faded. The left side was quiet at 07:16, the right arm at 07:31. The paramedic had said so in his report: “It was getting smaller.”",
      "From 06:55 to 07:31 nobody saw her awake. That is one seizure of 36 minutes.",
      "She did not hit her head. She was short of oxygen for some minutes, 86% on air at 07:04."
    ]
  },
  {
    id: "p-clock", phase: 1, slide: "clock", t: 1.5, title: "The first hour, minute by minute",
    say: "The minutes count from the first jerk. Drag the marker to the minute from which you would call this an emergency that needs a drug. After that you will see when the drugs went in, and what happened after 07:31.",
    ask: "From which minute on would you treat?",
    consider: [
      "Five. From then on a convulsion is treated as status epilepticus, a seizure that does not end by itself[@Trinka2015].",
      "Thirty was the old definition, and many of us learned it. Today it is the second line, from which lasting harm becomes likely.",
      "The ambulance reached her at minute 9. The first drug went in at 11, the second at 27. Nobody was slow, and still both lines were crossed.",
      "Between 07:31 and 08:15 there are 44 minutes in which nobody measured what the brain was doing."
    ],
    faq: [
      ["Why five minutes?", "Most seizures are over by then. In 159 adults recorded on video, a focal seizure that became a convulsion was unlikely to last more than 11 minutes from its first sign[@Jenssen2006]. The line for treatment is drawn earlier, because the drugs work best early."],
      ["Is it five for every kind of seizure?", "No. For a focal seizure with clouded consciousness the line is ten minutes[@Trinka2015 @Leitinger2019]."]
    ]
  },
  {
    id: "p-doses", phase: 1, slide: "doses", t: 1.5, title: "Milligrams for 74 kilograms", act: { hx: ["hx-dose"] },
    say: "The bed scale said 74 kilograms at 07:24. The ambulance had her down as sixty. Four syringes lie in front of you, one for each time somebody gave her a drug: midazolam in the ambulance, lorazepam twice, levetiracetam once. Draw up a full first dose in each, and then look at what was in them this morning.",
    ask: "How many milligrams of each drug for 74 kg?",
    consider: [
      "Midazolam into the muscle: 10 mg above 40 kg. She got 5, the standing order of the ambulance.",
      "Lorazepam: 4 mg at once, and again after a few minutes if needed. She got 1, and 1 again, “because the midazolam was already in”.",
      "Levetiracetam: 60 mg/kg, so 4,440 mg. The order set filled in 500 by itself.",
      "In the large trial 10 mg of midazolam counted as 4 mg of lorazepam[@Sathe2021]. By that rule, everything she got adds up to one full dose, spread over 23 minutes."
    ],
    faq: [
      ["Would full doses have stopped it?", "Nobody can say. In 893 people treated by paramedics, seizures had stopped on arrival in 73.4% after midazolam into the muscle and in 63.4% after lorazepam into the vein[@Silbergleit2012]. Among people whose seizures had already outlasted the first drug, a higher first dose was not associated with a better result[@Sathe2021]. Those people were in the trial because the first drug had failed, so this cannot tell us what a full first dose does."],
      ["Do full doses stop the breathing?", "Less often than the seizure does. In one ambulance trial, trouble with breathing or circulation was seen in 10.6% after lorazepam and in 22.5% after placebo (p = 0.08)[@Alldredge2001]. Higher ambulance doses of midazolam were not associated with more breathing support (odds ratio 0.9, 95% CI 0.8 to 1.0)[@Guterman2020]."]
    ]
  },
  {
    id: "p-ct", phase: 1, tab: "imaging", t: 0.5, title: "The CT, read by you",
    act: { viewer: { order: "ct-head", findings: false } },
    say: "Six years ago she had a stroke: an artery in the left half of the brain closed, and the tissue behind it died. Dead tissue of this kind is called an infarct, and with the years it turns into a hollow. The CT was done at 07:55. Scroll through it before you open the report.",
    ask: "What is old, and is anything new?",
    consider: [
      "Old: a cavity in the left temporal and parietal lobes, as dark as fluid, with sharp edges. The ventricle beside it is drawn toward it, because it fills the room that the lost tissue has left. The report calls that ex vacuo.",
      "New: nothing. No blood, no swelling.",
      "This scar is the place her seizures come from. It explains why they begin on the right side of her body.",
      "A CT cannot show a seizure, and an infarct of the last hours can be invisible on it."
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: how long is normal?",
    say: "The emergency physician writes: “Post-ictal. I expect her to wake over the morning.” You need a number to set against that sentence.",
    ask: "Vote. Then name the minute at which you would stop waiting.",
    consider: [
      "Monitored seizures say minutes. The slowest group, with a start in the left temporal lobe, needed about 16 on average[@Dabir2022].",
      "Her own time is in the clinic letter: she talks again after 10 to 15 minutes.",
      "A convulsion of 36 minutes can be followed by a longer sleep than one of two. So the number does not prove anything. It tells you when to look for another reason."
    ],
    faq: [
      ["Is there a rule: after so many minutes, an EEG?", "No study has tested one. Many neurologists set a limit of about half an hour without improvement. That is opinion. What helps more than the exact minute is to set it in advance and say it aloud."]
    ]
  },
  {
    id: "p-bed", phase: 1, tab: "exam", t: 0.5, title: "Examination: is she waking up?",
    act: { ex: ["ex-look", "ex-breath", "ex-capno", "ex-voice", "ex-pain", "ex-gcs", "ex-trend"], clock: { t: "08:22", k: [["Since the shaking stopped", "51 min"], ["Glasgow", "8"]] } },
    say: "Now stand at the foot of the bed. She breathes 20 times a minute, quietly, and the carbon dioxide in her breath is normal. She does not answer her name, in English or in Spanish. When you press hard on her brow, her left hand comes up and pushes yours away. That is called localizing: she cannot answer, but she finds the pain. The monitor, a hand on the shoulder and spoken commands add nothing new.",
    ask: "Read the nurse’s four Glasgow scores in a row. What do they do?",
    consider: [
      "6, 7, 8, and 8. She climbed until five past eight and then stopped. In this hour a flat line is a finding.",
      "A sedative that takes a person down to Glasgow 8 also slows the breath. Hers is normal.",
      "Say the parts, not the sum: eyes 2, voice 1, movement 5. The left hand still finds the pain."
    ]
  },
  {
    id: "p-face", phase: 1, slide: "face", t: 1.5, title: "Twenty seconds on her face",
    act: { clock: { t: "08:26", k: [["Since the shaking stopped", "55 min"], ["Glasgow", "8"]] } },
    say: "Her lids are closed. Turn on the light, take your hands away, and watch her face for twenty seconds, in silence. Then vote.",
    ask: "What did you see? Vote, and then tap the table with it for ten seconds.",
    consider: [
      "The right eyelid and the right corner of the mouth, together, three times a second. Thirty taps in ten seconds, as even as a clock.",
      "It runs for 40 to 60 seconds, stops for about 40, and starts again. Whoever looks during the pause sees a sleeping woman."
    ]
  },
  {
    id: "p-signs", phase: 1, tab: "exam", t: 0.5, title: "What her nurse had written down",
    act: { ex: ["ex-face", "ex-rate", "ex-hold", "ex-thumb", "ex-hr"] },
    say: "Ask her nurse whether anything has moved by itself since 07:31. She charted the right eyelid at 07:50 and again at 08:05. The second time she said it out loud, and somebody answered that the patient was trying to wake up. Then put the flutter to the test: count it, hold it, and look for others that keep the same time.",
    ask: "Which findings turn a flutter into evidence?",
    consider: [
      "The beat. It is even, and a finger on the cheek does not stop it.",
      "The company it keeps. The right thumb flicks with it, and the pulse climbs from 108 to 118 in every burst.",
      "The side. The lid, the mouth, the thumb and the weak arm are all on the right. So is the bite on her tongue.",
      "The nurse saw it 36 minutes before you did. Ask the person who has stood at the bed the longest."
    ]
  },
  {
    id: "p-gaze", phase: 1, slide: "gaze", t: 1.5, title: "Lift both lids",
    act: { hx: ["hx-since", "hx-better"], ex: ["ex-gaze", "ex-jerks", "ex-doll", "ex-pupils", "mo-pain", "rf-plantar"] },
    say: "Lift both lids and see where the eyes are. To read them you need one rule, and you can work it out yourself in two steps. The rest of the examination is in the chart: the right arm is stiff and stretches slowly when it hurts, the reflexes are brisker on the right, and the right big toe goes up when you stroke the sole. All of that says that the path from the left half of the brain to the right side is disturbed. None of it says why.",
    ask: "Where do the eyes go when the left half falls silent, and where when it fires too much?",
    consider: [
      "Silent: toward the damage. Firing: away from it.",
      "Hers stand 15 degrees to her right, with small jerks to the right. Her right arm is weak, which fits every row of the table. The eyes and the face fit only one.",
      "Turn her head to the right, and the eyes swing across the middle to her left. So the brainstem works, and the push comes from above it."
    ],
    faq: [
      ["Can the eyes look away from a stroke?", "Yes, in two places. In the pons, a part of the brainstem: there the eyes turn toward the weak side, and they stay when you turn the head. And rarely with a bleed deep in the brain: in a study of 133 people whose eyes were turned by damage above the brainstem, 5 looked away from it, and all five had bled[@Tijssen1994]. Her eyes cross the middle, and her CT shows no blood."],
      ["How good is this sign?", "In 48 people sent for an urgent EEG, abnormal eye movements were more common in the 12 with ongoing seizure activity[@Husain2003]. The numbers are small. It is a reason to test, and it does not replace the test."]
    ]
  },
  {
    id: "p-dispo", phase: 1, tab: "dispo", t: 1, title: "08:28: where does she go?",
    act: { clock: { t: "08:28", k: [["Since the shaking stopped", "57 min"], ["Glasgow", "8"], ["Floor bed", "ready"]] } },
    say: "The floor bed is ready, and the emergency department needs this room. So far you have a suspicion. Decide where she goes and what happens first.",
    ask: "Choose. Then give the best argument against your own choice.",
    consider: [
      "Which of the five choices tells you within minutes what her brain is doing?",
      "What could go wrong on the way, and who would see it?",
      "And would you give her something before you know? The Orders tab is open."
    ],
    faq: [
      ["Would you treat before the EEG is on?", "Many would, and it is a good decision when the signs are as strong as here: lorazepam 4 mg, and a full load of levetiracetam behind it. The face may go still, and that proves nothing, so the EEG is needed even more. This team had a technologist in the house and waited for the first page. Without one, treat first. Experts differ on how far to go without a tracing."],
      ["And if there is no EEG at this hour?", "A headband with eight channels, if your hospital has one: in 164 people in intensive care it was running after a median of 5 minutes, about four hours before the usual EEG[@Vespa2020]. Otherwise call the nearest center that has one, and do not wait with the drugs."]
    ]
  },
  {
    id: "p-engine", phase: 1, tab: "exam", t: 0.5, title: "What the findings did to your list", act: { rp: "engine" },
    say: "Look at your own list again and put a percentage beside your three best ideas. Then look at the panel on the right. It has counted every answer and every sign since you opened the chart, the normal ones too. It shows groups of illness for now; the names come when the proof is in. With what the emergency department had on paper, a slow recovery led the list.",
    ask: "Which findings moved the list, and which of them could anybody have had at 08:15?",
    consider: [
      "The rhythm in the face, the eyes to the right, the score that stopped rising.",
      "All of it was there at 08:15: in the nurse’s flowsheet, and under two closed lids.",
      "The engine is a teaching model. It counts what you found. It does not know what you forgot to look for."
    ]
  },
  {
    id: "p-known", phase: 1, tab: "history", t: 1, title: "08:31: what the page did not say",
    act: { hx: ["hx-wake", "hx-missed", "hx-refill", "hx-small", "hx-sleep", "hx-base", "hx-told", "hx-worry"], ex: ["nt-again"], clock: { t: "08:31", k: [["Since the shaking stopped", "60 min"], ["EEG", "on its way"]] } },
    say: "While the technologist wheels the machine up, Marisol arrives, her daughter. She lives with her mother, and she had been told by phone that the seizure was over and that there was no rush. At 08:38 the pharmacist of their neighborhood calls back. He speaks of a prior authorization: the insurer wants to approve a drug before it pays for it. Between them they change four lines of the page.",
    ask: "Which lines of the page fall after these answers?",
    consider: [
      "“Right side weaker, old stroke.” Last night she opened a jar for her daughter. The weakness is from today.",
      "“Restarted her Keppra.” She had taken none since Monday morning: eight doses, about 97 hours.",
      "“Post-ictal.” After her other seizures she was cranky within 15 minutes and wanted coffee.",
      "“Known epilepsy”, quiet for 19 months. On Wednesday evening, at the sink, she stopped in the middle of a sentence and the right corner of her mouth pulled. That was a small seizure, and a warning."
    ],
    faq: [
      ["Do missed tablets explain all of this?", "They explain why today. In an older series of 65 people with epilepsy and status, at least one antiseizure drug was in range in 65%, so a low level explains only part of the cases[@Barry1994]. She has a scar, no drug, and a week with four hours of sleep a night."]
    ]
  },

  /* ============================================================ 2 · 08:50, the next hour */
  {
    id: "p-lines", phase: 2, slide: "lines", t: 1.5, title: "Two minutes of EEG school",
    act: { ord: ["nur-iv", "nur-spo2", "nur-tele", "nur-npo", "ck", "ammonia", "ua", "uds"], hold: { until: "p-report", ids: ["ceeg"] }, clock: { t: "08:50", k: [["Since the shaking stopped", "79 min"], ["EEG", "running"]] } },
    say: "The floor bed is given back, a second line is in, and suction stands ready. The technologist has put a cap with 21 electrodes on her head, and the recording starts at 08:50. While the wires are checked, learn how to read what comes.",
    ask: "Which way will the two lines point that share the electrode T7?",
    consider: [
      "Toward each other. One line ends at T7 and the other begins there, so the same voltage counts once with a minus and once with a plus.",
      "Then three questions, always the same: where is it, is it rhythmic, does it change?"
    ],
    faq: [
      ["What do the letters mean?", "Fp is the forehead, F frontal, C central, T temporal, P parietal, O the back of the head. Odd numbers are left, even numbers right. T7 sits above the left ear, P7 behind it. Older reports write T3 and T5."]
    ]
  },
  {
    id: "p-q3", phase: 2, slide: "q3", t: 1, title: "Question 3: which page is a seizure?",
    say: "Three people who do not wake up, ten seconds from each. Ask the three questions of every page.",
    ask: "Vote: a, b or c. Which one do you treat as a seizure?",
    consider: [
      "a: both sides alike, one steady pace, every wave in three parts. A brain poisoned by a failing kidney or liver, or by a drug.",
      "b: the left side alone, rhythmic, and it changes while you watch.",
      "c: low and slow on the left, and nothing repeats. This is what the hours after a seizure look like."
    ]
  },
  {
    id: "p-read", phase: 2, slide: "read", t: 1.5, title: "Her page, read by you",
    say: "This is Ruth Ann from 08:51 on, four times faster than life, with her face beside the page. Say “now” when you see it start and “now” when it is over. The two buttons mark your calls.",
    ask: "Where does it start, and when does her face join in?",
    consider: [
      "It starts behind the left ear, at the edge of the old scar.",
      "The face joins 20 seconds later, when the rhythm has reached the left front. The right side of the head follows after 40.",
      "It speeds up, slows down and stops after 69 seconds. Twenty seconds later the next one begins."
    ]
  },
  {
    id: "p-report", phase: 2, tab: "results", t: 0.5, title: "The report",
    act: { release: ["ceeg"], clock: { t: "08:52", k: [["Seizures", "75% of the record"], ["Glasgow", "8"]] } },
    say: "The epilepsy attending reads along from her own screen and calls at 08:52. Open the report and compare it with what you called. Two words in it are new. A bipolar montage is the pairing of neighbors that you have just seen. The posterior rhythm is the calm rhythm at the back of a healthy, waking head. She has none.",
    ask: "Which sentence of the report turns four seizures into one long one?",
    consider: [
      "“She does not wake in between.” Four seizures in six minutes without recovery are one long event.",
      "“One twitch for each wave.” The flutter in the nurse’s note at 07:50 was very likely the same seizure."
    ],
    faq: [
      ["How reliable is a reading like this?", "In 120 people with suspected ongoing seizures and no convulsion, the usual EEG criteria had a sensitivity of 97.7% (95% CI 87.9 to 99.6) and a specificity of 89.6% (80.8 to 94.6), with trained readers[@Leitinger2016]."],
      ["What counts as status on the EEG?", "Seizures that take up 20% of an hour, or 10 minutes on end[@Hirsch2021]. Hers took 75% of the first six minutes and 37% of the first hour."]
    ]
  },
  {
    id: "p-often", phase: 2, slide: "often", t: 0.5, title: "How often does this happen?",
    say: "Is she a rare case? Two groups put electrodes on people whose convulsion had just been stopped. In Richmond everybody was recorded, at once and for a day. In the second group, from a large drug trial named ESETT, only some were recorded, and most of them hours later.",
    ask: "Guess first: how many of a hundred were still seizing?",
    consider: [
      "Between one in seven and one in two, depending on who was recorded and how soon.",
      "In the newer study only 278 of 475 people had an EEG within a day, after a median of five hours[@Zehtabchi2022]. Seizures that ended before that are not counted.",
      "The range in brackets is the 95% confidence interval: how far the true number may lie from the one that was counted."
    ]
  },
  {
    id: "p-lock", phase: 2, slide: "lock", t: 1, title: "One wave, one twitch",
    say: "Go back to her face, this time in slow motion and with the brain waves beside it. Then the same three minutes at six times the speed.",
    ask: "How long does the seizure run before the face shows anything?",
    consider: [
      "Twenty seconds in every cycle. During that time a person at the door sees sleep.",
      "Each wave over the left front sends one order down to the face. It crosses in the brainstem and arrives on the right.",
      "So the face can prove that a seizure is on. It can never prove that it is over."
    ]
  },
  {
    id: "p-q4", phase: 2, slide: "q4", t: 1, title: "Question 4: 08:56, what now?",
    act: { clock: { t: "08:56", k: [["Since the first jerk", "121 min"], ["Full doses so far", "none"]] } },
    say: "The seizures are proven. Two lines are in, suction and airway equipment stand at the head of the bed, and the pharmacist is in the room with three syringes and a calculator.",
    ask: "Vote. Then say your order aloud, with milligrams, route and minutes.",
    consider: [
      "Lorazepam 4 mg into the vein over 2 minutes, and levetiracetam 4,440 mg over 10 minutes, started without waiting.",
      "The careful options all repeat the mistake of the first hour: parts of a dose, one after the other."
    ]
  },
  {
    id: "p-second", phase: 2, slide: "second", t: 1.5, title: "Which second drug?",
    say: "Lorazepam works within two minutes, and it fades. Behind it goes a second drug that lasts for hours. Three are in use, and one trial compared them. Choose the winner before you see the bars. Then look at what this patient brings with her. PE stands for phenytoin equivalents, the unit in which fosphenytoin is ordered.",
    ask: "Which one stopped the most seizures? And which one would you keep away from her?",
    consider: [
      "None won. Each of them worked in a little under half.",
      "Valproate stays out. Her ammonia is 68, and valproate can raise it until people grow drowsy and seize more[@Segura2006]. Her last period was five months ago; until twelve have passed a pregnancy is possible, and valproate harms an unborn child[@Christensen2019].",
      "Levetiracetam suits her: no interactions, no ECG, normal kidneys. It made her irritable once, and Marisol should know that.",
      "Fosphenytoin would have been as good a choice. It slows conduction in the heart, so it asks for an ECG without a block, and it can lower the pressure."
    ],
    faq: [
      ["Is levetiracetam safe if the kidneys fail?", "The load stays the same, the daily dose goes down. The load fills the body, and the kidneys decide how fast it empties. That is common practice; ask a pharmacist for the daily dose."],
      ["Did one of the three harm more?", "Not clearly. There were numerically more falls in pressure and more tubes with fosphenytoin, and more deaths with levetiracetam. None of these differences was significant[@Kapur2019]."]
    ]
  },
  {
    id: "p-order", phase: 2, tab: "orders", t: 1, title: "Sign the orders",
    act: { ocat: "set:set-se", ord: ["c-pharm", "lactate-rpt"], hold: { until: "p-fos", ids: ["tx-loraz", "tx-lev-load"] } },
    say: "Six order sets are waiting in the list. Open three of them: the floor admission, the complete work-up for altered mental status, and the one with doses by weight. Compare what is inside and what it costs, and sign what she needs in the next ten minutes.",
    ask: "Which set would you sign, and what would you take out of it?",
    consider: [
      "The floor set carries the doses that have already failed: lorazepam 1 mg and levetiracetam 500 mg.",
      "The complete work-up has 37 items. None of them treats her, and a lumbar puncture would take the team away from the bed.",
      "The set with doses by weight has done the arithmetic: 4 mg, 4,440 mg, 1,480 mg. The third drug waits until the second has failed.",
      "Full doses are cheap. Four milligrams of lorazepam cost $4.39 and 4,440 mg of levetiracetam $11.70."
    ],
    done: "Lorazepam and levetiracetam are signed. What they did is on the next page."
  },
  {
    id: "p-drugs1", phase: 2, slide: "drugs1", t: 1, title: "What each drug does",
    say: "08:56, lorazepam. 09:00, levetiracetam. Watch three things at once: the page, her face, and the numbers beside it.",
    ask: "After the lorazepam the page looks better. Is she better?",
    consider: [
      "No. Glasgow 7, one less than before. The twitching has stopped, and she is further away.",
      "The rhythm is back after six minutes. The next drug was already running, because nobody had waited for this.",
      "At 09:20 the page shows a seizure and the face is still. From here on the face is a poor guide."
    ],
    faq: [
      ["Does it prove a seizure if lorazepam makes the page better?", "No. The page and the patient both have to improve[@Leitinger2023]. A benzodiazepine also calms the waves of a poisoned brain[@Tchapyjnikov2019]. Here the diagnosis stood before the drug: the rhythm changed in speed, height and place."]
    ]
  },
  {
    id: "p-brake", phase: 2, slide: "brake", t: 1, title: "Why four milligrams held for six minutes",
    say: "The right drug in the right dose held for six minutes. It came at minute 121, and by then much of what it works on had moved.",
    ask: "Set the clock to minute 5, give the drug and count the arrows. Then do the same at minute 60.",
    consider: [
      "GABA is the brain’s brake. A benzodiazepine presses it harder, and only where a receptor sits on the surface of the cell.",
      "During a long seizure the cells pull these receptors inside. In rats a synapse goes from about 38 to 20 within an hour[@Niquet2016].",
      "At the same time NMDA receptors, the accelerator, come to the surface[@Naylor2013].",
      "So the same dose does less with every quarter of an hour, and the next drug has to work in another way."
    ],
    faq: [
      ["Then why not ketamine, which blocks the accelerator?", "The idea is good and the proof is missing. In 144 children, ketamine with midazolam had stopped the seizure after five minutes in 76%, midazolam alone in 21%[@Othman2025]. That is one trial, in children. A trial in people whose seizures outlast the first drug is recruiting and has no results[@KESETT2026]."]
    ]
  },
  {
    id: "p-q5", phase: 2, slide: "q5", t: 1, title: "Question 5: 09:25, two drugs are in",
    act: { clock: { t: "09:25", k: [["Seizures", "40% of the record"], ["End-tidal CO₂", "43"], ["Glasgow", "8"]] } },
    say: "Neurocritical care has been at the bedside since 09:15. A full benzodiazepine and a full second drug have failed. In the language of the trials her seizures are now refractory. Here good teams part ways: some put in a breathing tube and start an anesthetic, others try one more drug first.",
    ask: "Vote. Then say what would make you change your mind, and by what hour.",
    consider: [
      "For one more drug: she coughs, she holds 97% on 3 liters, there is no convulsion, and the EEG is running. A tube would take away the examination, and no trial shows that it helps at this point[@Vossler2020].",
      "For the tube: a European guideline of 2010 expects most people who stay in coma like this to need an anesthetic[@Meierkord2010]. That is expert opinion. If you voted for it, you are in good company.",
      "What makes the third drug safe is the clock beside it. At 09:15 the team wrote down three limits: seizures on the EEG at 10:00, a convulsion, or carbon dioxide above 50.",
      "A second dose of lorazepam is in the rules for a convulsion. Here the first full dose held for six minutes, and every further one costs breathing."
    ],
    faq: [
      ["When would you intubate at once?", "If a convulsion returns and does not stop, if she vomits and cannot clear it, if the carbon dioxide climbs. For a convulsion that goes on, most teams move to an anesthetic faster than they did here. That is common practice, without a trial behind it."],
      ["What do the numbers say about anesthetics?", "They conflict. In 171 people an infusion was associated with a relative risk of death of 2.9 (95% CI 1.45 to 5.73)[@Sutter2014]. In 111 others, raising the dose was associated with fewer deaths (odds ratio 0.09, 0.01 to 0.86)[@Fisch2024]. Sicker people get the infusion, so neither study settles it."]
    ]
  },
  {
    id: "p-fos", phase: 2, tab: "results", rsel: "cons", t: 0.5, title: "The third drug is signed, and the limits",
    act: { ord: ["c-nicu"], release: ["tx-loraz", "tx-lev-load"], hold: { until: "p-day", ids: ["tx-fos-load"] } },
    say: "Fosphenytoin is signed. The pharmacist wants to see the ECG before the first drop. Now read the answer from neurocritical care: three limits, and one of them is an hour on the clock.",
    ask: "What do you check before this drug runs, and what while it runs?",
    consider: [
      "Before: an ECG without a block. Her PR interval is 152 ms, which is normal.",
      "While it runs: no faster than 150 mg PE a minute, the cuff every two minutes, a bag of fluid within reach.",
      "The limits stand in the chart now, with an hour beside them. Everybody on the team can read them."
    ]
  },
  {
    id: "p-drugs2", phase: 2, slide: "drugs2", t: 1, title: "The third drug", act: { ord: ["c-epilepsy", "tx-lr"] },
    say: "Fosphenytoin, 1,480 mg PE, with the ECG running. Keep an eye on the pressure.",
    ask: "At 09:31 the pressure is 96/54. What do you do?",
    consider: [
      "Halve the rate, give 250 mL of fluid, look at the ECG. At 09:40 it was 112/66.",
      "Do not stop the drug. Four times this morning she got a part of a dose.",
      "In a small series the pressure fell in 11 of 28 people (39%)[@Kim2017]. Expect it, and have the bag of fluid hanging."
    ],
    done: "09:52, the last seizure ends. 10:02, slow waves over the left temple and no rhythm. The electrodes stay on for 24 hours."
  },
  {
    id: "p-two", phase: 2, slide: "two", t: 0.5, title: "Two time lines",
    say: "Put the two time lines under each other: what one could see, and what the brain was doing.",
    ask: "At which moment could somebody have known?",
    consider: [
      "At 07:50, when the nurse charted the right eyelid.",
      "At 08:05, when the score stopped rising.",
      "At 07:45, on the phone, when “the seizure has stopped” was said about a woman who had not answered since 06:55."
    ]
  },
  {
    id: "p-talk", phase: 2, slide: "talk", t: 1.5, title: "Two minutes in the family room",
    act: { clock: { t: "10:05", k: [["Last seizure ended", "09:52"], ["Awake", "not yet"]] } },
    say: "Marisol is waiting in the family room. At a quarter to eight somebody told her that the seizure had stopped, and she took a shower and dried her hair before she came. She will ask whether that was her fault.",
    ask: "Say the first line aloud, to a neighbor or to an empty chair, as you would say it to her. What would you add, and what would you leave out?",
    consider: [
      "The sentence of 07:45 has to be corrected, and by you. It does not need a culprit.",
      "Is it her fault? She came late because we told her there was no rush. Say that. Do not promise that an earlier visit would have changed nothing: you cannot know.",
      "Say what you do not know before she finds out: how fast she wakes, and when the words return. Her worst fear is that the words are gone again.",
      "Marisol is the health care representative, and the form is on file. As long as her mother cannot decide, she speaks for her: “Everything, if she can come back to us.”"
    ]
  },

  /* ============================================================ 3 · the first 48 hours */
  {
    id: "p-q6", phase: 3, slide: "q6", t: 1, title: "Question 6: the right arm",
    act: { clock: { t: "14:20", k: [["Eyes open to voice", "14:00"], ["Right arm", "1 of 5"], ["EEG", "quiet"]] } },
    say: "Neuro ICU, bed 7, no tube. At 14:00 she opens her eyes when Marisol speaks, looks at her, and squeezes with the left hand. The right arm has not moved since the last seizure ended at 09:52. Strength is graded from 0, nothing, to 5, normal. The ICU team asks whether this is a stroke. A drug that dissolves clots, such as tenecteplase, is given in the first four and a half hours.",
    ask: "Vote. And name the hour at which you would change your plan.",
    consider: [
      "The trap is the start of the clock. It runs from the last moment she was known to be well, 06:55, and for most people the drug ends 4.5 hours later[@Prabhakaran2026]. That was 11:25. Whoever counts from 09:52 believes that two minutes are left, and hurries.",
      "Nothing here looks like a new stroke either. The arm was weak at 08:22 already, it went limp when the last seizure ended, and the leg is better than at noon.",
      "A CT angiogram, a scan of the arteries, would be a fair choice: ten minutes and little harm. The team chose the cheaper test, the same arm an hour later, with a limit: no gain by 18:00, and the arteries are scanned.",
      "Weakness after a seizure is called Todd paralysis. In one series it lasted from half an hour to 36 hours, 15 on average[@Rolak1992]."
    ],
    faq: [
      ["Does a seizure at the start forbid the drug?", "No, if a scan proves the stroke[@Polymeris2019]. And a mistake is rarely punished: people treated for a stroke that was none had a brain bleed in 0.5% (95% CI 0 to 2)[@Tsivgoulis2015]. What speaks against it here is that nothing points to a blocked artery."],
      ["Is there a later window?", "For selected people, yes: with special imaging, or with a catheter that takes the clot out[@Prabhakaran2026]. Both begin with a picture of the arteries."]
    ]
  },
  {
    id: "p-day", phase: 3, tab: "flow", t: 0.5, title: "Read the day in one table", act: { release: ["tx-fos-load"], clock: { t: "23:50", k: [["Since the last seizure", "14 h"], ["EEG", "quiet"]] } },
    say: "The nurses of the ICU graded her every hour. Scroll past the vital signs to the neuro checks, and follow the two lines: the Glasgow score and the right arm.",
    ask: "In which order did things come back?",
    consider: [
      "The leg by 20:00, the face by 22:00, the arm at 23:50. In the same minutes came the first word: “agua”.",
      "By 18:00 she lifts the arm off the bed, so the limit was never needed.",
      "Single words on Day 1, short phrases on Day 2, her usual speech on Day 3."
    ]
  },
  {
    id: "p-refill", phase: 3, slide: "refill", t: 1.5, title: "Why today?",
    say: "After 19 quiet months, why this Friday? The pharmacist has put the week together: the tablets, the drug in her blood, and a request that went around four desks.",
    ask: "On which day was the drug gone from her blood? And at which desk could it have been stopped?",
    consider: [
      "Tuesday evening. Half of it leaves every 6 to 8 hours[@Patsalos2004].",
      "At every desk, with one sentence: “You can pay cash for a few days.” “This fax is for a seizure drug.” “I took my last one today.”",
      "She did everything right: she asked four days early, and she called on the day of the last tablet."
    ],
    faq: [
      ["Does a gap like this matter in larger numbers?", "In 33,658 people with epilepsy, periods without enough medicine were associated with more hospital admissions (rate ratio 1.86, 95% CI 1.84 to 1.88) and more deaths (hazard ratio 3.32)[@Faught2008]."]
    ]
  },
  {
    id: "p-mri", phase: 3, tab: "imaging", t: 0.5, title: "Day 2: the MRI, read by you",
    act: { ord: ["mri-brain-wwo", "mra-head"], report: [], viewer: { order: "mri-brain-wwo", series: "dwi", findings: false, world: [-8, -30, 22] }, clock: { t: "Day 2, 09:40", k: [["Seizures since 09:52, Day 0", "none"], ["Speech", "short phrases"]] } },
    say: "Sunday morning. The EEG came off yesterday after a day without seizures, and she speaks in short phrases. Now a scan takes nothing away from her. Start with the diffusion images: they turn bright where water can no longer move freely, as in tissue that is in trouble.",
    ask: "What is bright, and what shape does it have?",
    consider: [
      "The old cavity is dark. Around and behind it a bright band follows the folds of the cortex.",
      "Deep inside there is one more bright spot on the left, at the back of the thalamus.",
      "Keep the report closed. The next question is what it means."
    ]
  },
  {
    id: "p-q7", phase: 3, slide: "q7", t: 1, title: "Question 7: bright on diffusion",
    say: "Bright on diffusion and dark on the ADC map, the partner that tells true restriction from old brightness. In a stroke clinic that would be a fresh infarct.",
    ask: "Vote. Which line on this picture would an infarct have respected?",
    consider: [
      "The border between two arteries. This band runs across it, from the middle into the posterior cerebral artery.",
      "An infarct takes cortex and white matter together. Here the white matter under the band is normal.",
      "She is better every day. A new infarct and an encephalitis would not behave like that."
    ],
    faq: [
      ["Does it leave damage?", "Mostly not at first sight. In one study 39 of 66 people had no change left after a week[@Bosque2023]. In a later one, 28 of 45 who were scanned after four weeks or more had lost some brain volume[@BosqueVarela2026]. Hers was gone at week 6."]
    ]
  },
  {
    id: "p-map", phase: 3, slide: "map", t: 0.5, title: "One scar explains every sign",
    say: "Put the scar, the EEG, the bedside and the MRI on one brain.",
    ask: "Name the sign that belongs to each area before its label appears.",
    consider: [
      "The lowest part of the motor strip: lid and mouth. A little higher: the thumb. In front of it: the eyes.",
      "The language area lies at the edge of the scar. That is why the words came back last."
    ]
  },

  /* ============================================================ 4 · going home */
  {
    id: "p-level", phase: 4, tab: "results", t: 0.5, title: "Day 3: a number from Friday",
    act: { ord: ["lvl-lev"], rsel: "tox", clock: { t: "Day 3, 10:20", k: [["Sample drawn", "Day 0, 07:22"], ["Language", "her usual"]] } },
    say: "Monday. She speaks in sentences again. The laboratory calls with the levetiracetam level of Friday, 07:22: below 2 mg/L, which means none.",
    ask: "What would you know now if the sample had been taken after the first bag?",
    consider: [
      "Nothing useful. 500 mg raise the level by about 10 to 14 mg/L, and the empty bottle at home would have stayed hidden.",
      "Draw it before the first dose in the hospital, and never wait for it. It took three days."
    ]
  },
  {
    id: "p-dx", phase: 4, slide: "dx", t: 1, title: "The name",
    say: "Now the name, and the four pieces it is built from. Status epilepticus: a seizure that does not end by itself. Focal: it starts in one place. Nonconvulsive: without big shaking. Look at the bars: the shortest is the one that everybody saw.",
    ask: "At 08:28 you had to decide where she goes. Which of the four pieces was enough for that?",
    consider: [
      "The second. An even twitch on one side, eyes pushed to the same side, a score that had stopped rising. That bought the EEG, and the EEG bought the drugs.",
      "“Nonconvulsive” is said from the door. From the bedside there was a lot to see."
    ],
    faq: [
      ["The face twitched. Is that still nonconvulsive?", "By the usual words, yes. The international classification sorts by how prominent the movements are[@Trinka2015]. Small twitches in a person who stays in coma after a convulsion count among the forms without prominent movement; older texts call it subtle status."],
      ["Does the name change the treatment?", "In part. The European guideline of 2010 expected most people with subtle status to need an anesthetic, and advised against one in milder forms[@Meierkord2010]. She stood between the two: in coma, breathing well, and with fewer seizures after each drug."]
    ]
  },
  {
    id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 8: the prescription",
    say: "She sits in her own family meeting now and makes her own decisions. The question on the table is her medicine.",
    ask: "Vote. And what do you want to hear from her before you write it?",
    consider: [
      "How many tablets are in the house, who picks them up, and what she would do on the day the bottle is empty.",
      "The team disagreed on the dose. The epilepsy attending: back to 1,000 mg twice a day, the drug did not fail. The ward attending: 1,500 until the MRI has cleared. She chose 1,500, with a review at six weeks.",
      "At week 6 she was short-tempered again, “like the first time”. The dose went down to 1,000."
    ]
  },
  {
    id: "p-spray", phase: 4, slide: "spray", t: 1, title: "Teach it in one minute",
    say: "Marisol learned this in one minute with a trainer and explained it back in fifty seconds. Take a pen as the spray, turn to your neighbor and teach it. Then let the neighbor teach you. If you are alone, teach it to an empty chair, aloud.",
    ask: "What are the two moments on the clock, and how many sprays are there at most?",
    consider: [
      "Five minutes: one spray, and call 911. Ten minutes later, if she still seizes and breathes well: the other nostril.",
      "Two for one seizure, never more.",
      "The label says 5 mg for home, where nobody can support the breathing. In the ambulance the same 5 mg were too little: there the rule is 10 mg above 40 kg."
    ],
    faq: [
      ["Does it work?", "In 1,998 seizure clusters treated at home with midazolam spray, one spray was enough in 55%, and a second one worked in 80% of those who used it. No breathing trouble from the drug was seen[@Wheless2019]. For one long seizure its use is common practice; the trial was in clusters."]
    ]
  },
  {
    id: "p-outcome", phase: 4, slide: "outcome", t: 0.5, opt: true, title: "What you could have told Marisol",
    say: "On Friday at ten nobody could tell Marisol how this would end. These numbers would have helped.",
    ask: "Which two facts about Ruth Ann spoke for her?",
    consider: [
      "She had a known epilepsy, and people with a known epilepsy recovered 1.4 times as often as the others (relative risk 1.40, 95% CI 1.23 to 1.60)[@DeStefano2026].",
      "The cause was a missing drug, which can be replaced. No fresh bleeding, no infection.",
      "Against her: she was unconscious while it ran."
    ]
  },
  {
    id: "p-clinic", phase: 4, tab: "notes", t: 0.5, title: "Six months later", act: { note: "n-clinic", clock: { t: "Month 6, 09:30", k: [["Seizures since Day 0", "none"], ["Missed doses", "none"]] } },
    say: "No seizure, no missed dose, the spray unused in the kitchen drawer. She runs the cafeteria again and does the seating plan in the afternoon. On the first of every month she counts her tablets.",
    ask: "Which line of this note would have prevented that Friday?",
    consider: [
      "“If there’s fewer than twenty I call.” And, near the end, the renewal of the authorization in the clinic’s own calendar.",
      "The driving form was signed on this day, after six months without a seizure, by the rule of her state."
    ]
  },
  {
    id: "p-q9", phase: 4, slide: "q9", t: 1, title: "Question 9: the next page",
    say: "The pager again. A man of 78 on a medical floor has been treated for a kidney infection for five days. Since yesterday he is confused, stares into space for minutes at a time, and his hands jerk now and then. The ward asks for something that helps him sleep.",
    ask: "Vote. Which of his numbers made you stop?",
    consider: [
      "An eGFR of 22, a kidney function of about a quarter, with a drug that leaves through the kidneys. Among 135 published cases of cefepime poisoning, 80% had weak kidneys, and the trouble began after a median of four days[@Payne2017].",
      "From the door it looks like delirium. With an EEG in 98 of them, 40% had triphasic waves, the three-part waves of a poisoned brain, and 25% were in status[@Payne2017]. Nobody can tell these apart without the recording.",
      "The same lesson: a person who is not himself, small signs, an EEG today."
    ],
    faq: [
      ["Triphasic waves or seizures: does it change the treatment?", "Less than one would think. The cure is to stop the drug, and one group argues against pushing antiseizure drugs in this setting[@Tchapyjnikov2019]. Others treat seizures on the EEG as they would anywhere. Both stop the cefepime first."]
    ]
  },
  {
    id: "p-miss", phase: 4, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five steps that looked reasonable that morning. Each of them was proposed by somebody sensible. Flumazenil is the antidote to lorazepam and midazolam.",
    ask: "Which of these would you have taken?"
  },
  {
    id: "p-cost", phase: 4, slide: "cost", t: 0.5, title: "What it cost",
    say: "Your orders beside those of the team and of a careful pathway.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "The most expensive test of the first day decided the case.",
      "What the team left out: lumbar puncture, CT angiogram, prolactin, antibody panels, a tube. Nothing was missed."
    ]
  },
  {
    id: "p-debrief", phase: 4, tab: "debrief", t: 0.5, opt: true, title: "What you did today",
    say: "The chart has kept a list of the questions you asked and of those you did not.",
    ask: "Which question would you ask first next time?"
  },
  {
    id: "p-take", phase: 4, slide: "take", t: 1, title: "Three things to keep",
    say: "Before the points appear, write down the one thing you will do differently on Monday.",
    ask: "What is yours?",
    consider: ["Take three from the room, then show the slide."]
  },
  { id: "p-quiz", phase: 4, slide: "quiz", t: 7.5, title: "Team quiz", say: "Fifteen questions, thirty seconds each. Every one of them was answered somewhere in the last forty minutes." }
],

/* ================================================================== slides */
slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Emergency department", title: "Seizure, sleeping it off",
    html: `<div class="cover-l"><p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“52F known epilepsy after an old stroke, long seizure at work, stopped with Ativan. Post-ictal and sedated, vitals fine, protecting her airway. Restarted her Keppra. Floor bed, EEG in the morning?”<cite>Emergency Medicine, 08:15</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a woman with black hair tied back"></figure></div>`,
    notes: "About 42 minutes of case and teaching, then a team quiz of 7 to 8 minutes. One sequence for everything: → moves through chart and slides. The bar at the bottom compares the plan with the timer. Do not say what you think is going on before the room has watched her face."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Treat a convulsion by the clock</h4><p>With milligrams that fit the weight on the scale.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Examine someone after a convulsion</h4><p>And decide where she goes, what she needs, and how soon.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Find out why it happened today</h4><p>And keep the next one from happening.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain"><li>The chart is live. Ask, examine, order what you like.</li><li>Nine votes. In a room with your fingers, alone with a click. Commit before you press on.</li><li>Twice you will need your hands. You will notice when.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "clock", kicker: "06:55 to 08:25", title: "From which minute on does a convulsion need a drug?",
    html: `<div data-anim="status-clock" data-opts='{"part":"body"}'></div>`,
    notes: "Drag the marker for the room. Then: the two lines, the drugs, and the empty row for the brain. Leave the question mark standing."
  },
  {
    id: "doses", kicker: "The first 45 minutes", title: "Draw up four full doses for 74 kilograms",
    html: `<div data-anim="status-doses" data-opts='{"to":4}'></div>`,
    notes: "Let four people draw up one syringe each. Steps: the full doses, what she got, how common that is, and what the fear for the breathing is worth. The slider shows another weight."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote", title: "The convulsion is over. When do most people answer you again?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Within 2 minutes<small>Few do. The breathing recovers first.</small></span></li>
<li class="opt ok"><b>B</b><span>After 5 to 15 minutes</span></li>
<li class="opt"><b>C</b><span>After 45 to 60 minutes<small>Widely believed. By then you should be looking for another reason.</small></span></li>
<li class="opt"><b>D</b><span>After 2 to 3 hours<small>After an anesthetic, perhaps. Her sedatives were small.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Her clinic letter says it too: “She talks again after 10 to 15 minutes.”</div></div>
<div class="sep frag" data-at="1"><h4 class="lab">Until the first answer, by where the seizure starts</h4><div class="chart" data-chart="wake"></div><p class="cap">Tonic-clonic seizures on video, four groups of 15 people; the time was known in 28[@Dabir2022]. Her convulsion lasted 36 minutes, far longer than theirs, so allow her more. Forty-four minutes are still a question.</p></div></div>`,
    notes: "The averages come from a small series; say so. The point is the size: minutes, not a morning."
  },
  {
    id: "face", kicker: "Question 2 · watch first, then vote", title: "Twenty seconds on her face",
    html: `<div class="cols2 w-fig"><div data-anim="status-face" data-opts='{"from":0,"to":1}'></div>
<div class="sep side"><h4 class="lab">What did you see?</h4><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Nothing. She sleeps<small>It pauses for 40 seconds at a time. Look longer.</small></span></li>
<li class="opt"><b>B</b><span>Both lids flicker, as in a dream<small>Only one side moves.</small></span></li>
<li class="opt ok"><b>C</b><span>The right lid and right mouth corner, together</span></li>
<li class="opt"><b>D</b><span>The right half of the face hangs<small>At rest the two sides are level.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Three a second. Sleep does not keep a beat.</div></div></div>`,
    notes: "Silence for the full twenty seconds. The next press names the two places and starts the count: the room taps along for ten seconds and should reach 30."
  },
  {
    id: "gaze", spoil: 1, kicker: "The eyes", title: "Which way do the eyes go?",
    html: `<div data-anim="status-gaze"></div>`,
    notes: "Two predictions, then the table with three patterns and her own row. Let the room point with a hand before you click. The row that decides is the pons: the eyes look the same, and only turning the head tells the two apart."
  },
  {
    id: "lines", kicker: "EEG in two minutes", title: "Three questions for every EEG page",
    html: `<div data-anim="status-lines"></div>`,
    notes: "Ask for the direction of the lines before you show it. The spark can be dragged along the head. The three questions carry the next two slides: where, is it rhythmic, does it change."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote", title: "Three people who do not wake up. Which page is a seizure?",
    html: `<div data-anim="trace" data-opts='{"type":"compare","ask":"Vote: a, b or c","answer":1,"label":"Three EEG pages side by side","items":[{"pattern":"triphasic","cap":"Both sides, one steady pace, every wave in three parts: a poisoned brain."},{"pattern":"ncse","side":"L","seed":"q3","cap":"One side, rhythmic, and it changes in speed, height and place: a seizure."},{"pattern":"postictal","side":"L","cap":"Slow and low on the left, nothing repeats: after a seizure."}]}'></div>`,
    notes: "The middle page is the seizure. The first page returns at the end of the hour, with another patient."
  },
  {
    id: "read", spoil: 1, kicker: "Her recording · 08:51", title: "Say “now” when it starts, and “now” when it is over",
    html: `<div data-anim="status-hour" data-opts='{"part":"read"}'></div>`,
    notes: "The recording is computed for this case: sources in a model of the head, seen through ten pairs of electrodes. It runs by itself, four times life. “Run it again” repeats it. Then five marks: start, the left front and the face, the right side, the end, and the six minutes together."
  },
  {
    id: "often", spoil: 2, kicker: "How often?", title: "The shaking has stopped. How many go on seizing?",
    html: `<div class="cols2 even"><div><h4 class="lab">Everybody recorded: Richmond, 164 people</h4><p>One hospital in the 1990s. All of them had an EEG for a day or more once the shaking was under control[@DeLorenzo1998].</p>
${people(5, 1.06, "One hundred people, 48 of them marked", [[0, 48, "#B81D24", 1], [0, 14, "#0F2B4C", 2]])}
<p class="frag" data-at="1" style="margin-top:14px;color:#961720"><b>48 of 100</b> had seizures on the EEG</p><p class="frag" data-at="2"><b>14 of 100</b> were in coma from them, with nothing to see from the outside</p></div>
<div class="sep"><h4 class="lab">Some recorded, later: ESETT, 278 people</h4><p>A drug trial with 475 people. Only 278 had an EEG on the first day, half of them after five hours or more[@Zehtabchi2022].</p>
${people(5, 1.06, "One hundred people, 14 of them marked", [[0, 14, "#B81D24", 1], [0, 5, "#0F2B4C", 2]])}
<p class="frag" data-at="1" style="margin-top:14px;color:#961720"><b>14 of 100</b> (95% CI 10 to 19)</p><p class="frag" data-at="2"><b>5 of these 14</b> showed no sign (38%, 95% CI 25 to 54)</p></div></div>`,
    notes: "Take a guess from the room before the first press. The two groups differ: one hospital that recorded everyone, and a trial that recorded some. Both numbers are too high for an EEG in the morning."
  },
  {
    id: "lock", spoil: 2, kicker: "The face and the brain", title: "One wave, one twitch",
    html: `<div data-anim="status-face" data-opts='{"from":2}'></div>`,
    notes: "First in slow motion: wave, then twitch. Then three minutes at six times the speed: the shaded parts are seizure without a sign. Last the way from the left motor strip to the right face."
  },
  {
    id: "q4", spoil: 2, kicker: "Question 4 · 08:56", title: "What do you give now, for 74 kilograms?",
    html: `<div class="cols2 even"><div><h4 class="lab">What she has had</h4><table class="bt tight"><tbody><tr><td>07:06</td><td>Midazolam, into the muscle</td><td class="num">5 mg</td></tr><tr><td>07:22</td><td>Lorazepam</td><td class="num">1 mg</td></tr><tr><td>07:29</td><td>Lorazepam</td><td class="num">1 mg</td></tr><tr><td>07:40</td><td>Levetiracetam</td><td class="num">500 mg</td></tr></tbody></table>
<h4 class="lab" style="margin-top:26px">How she is</h4><p>She coughs. 18 breaths a minute, 98% on 2 liters, carbon dioxide 39. Pressure 150/84, pulse 108. Two lines.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Levetiracetam 1,000 mg, because the 500 were too little<small>Together a third of her load, and still no full benzodiazepine.</small></span></li>
<li class="opt"><b>B</b><span>Lorazepam 1 mg, and 1 mg again if she keeps breathing well<small>A quarter of a dose. It has failed twice.</small></span></li>
<li class="opt"><b>C</b><span>A breathing tube, then midazolam by infusion until the EEG is quiet<small>She coughs, and no full dose of anything has been tried.</small></span></li>
<li class="opt ok"><b>D</b><span>Lorazepam 4 mg, with levetiracetam 4,440 mg right behind it</span></li></ol>
<div class="strip frag"><b>D.</b> Start the second drug while the first is still working. Do not wait to see whether it holds.</div></div></div>`,
    notes: "Whoever votes for D says the order aloud: drug, milligrams, route, minutes. C is what many of us have done; treat it with respect."
  },
  {
    id: "second", spoil: 2, kicker: "After the benzodiazepine", title: "Three drugs, one trial, and this patient",
    html: `<div data-anim="status-secondline"></div>`,
    notes: "Step 0 is a vote. In the last step the room builds a new patient: heart block, kidney failure, low pressure."
  },
  {
    id: "drugs1", spoil: 2, kicker: "08:55 to 09:25", title: "Look at the page, then at her",
    html: `<div data-anim="status-hour" data-opts='{"part":"drugs","from":0,"to":3}'></div>`,
    notes: "Ask before each press what the room expects. A click on the strip opens the page of that minute."
  },
  {
    id: "brake", spoil: 2, kicker: "Why the same dose does less", title: "The brake moves inside the cell",
    html: `<div data-anim="synapse" data-opts='{"type":"gaba","controls":true,"h":462,"aria":"A synapse with receptors on the surface of the cell, and a plot of their number against minutes","steps":[{"min":0,"exc":0.3,"labels":["term","ves","rec"],"cap":"The brain’s own brake: GABA opens a channel, chloride flows in, the cell calms down. A benzodiazepine makes the same channel open more often."},{"min":11,"exc":0.3,"clear":true,"labels":["rec","endo"],"cap":"Minute 11, her first dose. Receptors are already leaving the surface: about 30 of 38 are left. Estimates from rats; nobody has measured them in people."},{"min":60,"exc":1,"show":["nmda"],"clear":true,"labels":["nmda","exc"],"cap":"After an hour 20 are left. At the same time NMDA receptors, the accelerator, come to the surface."},{"min":60,"exc":0.3,"drug":"benzodiazepine","clear":true,"labels":["drug","endo"],"cap":"The drug can only work on receptors in the membrane. Fewer receptors, less effect. At minute 121 a full dose bought her six minutes."}]}'></div>
<p class="cap">Receptors per synapse in rats, estimated from their currents after an hour of status[@Naylor2005 @Naylor2013 @Niquet2016].</p>`,
    notes: "Use the slider: minute 5, give the drug, count the arrows; then minute 60. Say that this is measured in rats."
  },
  {
    id: "q5", spoil: 2, kicker: "Question 5 · 09:25", title: "Two full drugs are in, and she is still seizing. What now?",
    html: `<div class="cols2 even"><div><div class="stat c"><b>40%</b><span>of the recording is seizure. In the first six minutes it was 75%</span></div><div class="stat" style="margin-top:26px"><b>43</b><span>end-tidal carbon dioxide; 97% on 3 liters, strong cough</span></div><div class="stat" style="margin-top:26px"><b>8</b><span>on the Glasgow scale; the face is still, no convulsion</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The tube now, and midazolam by infusion until the EEG is quiet<small>Defensible, and some experts ask for it. She pays with the examination.</small></span></li>
<li class="opt ok"><b>B</b><span>Fosphenytoin 1,480 mg PE now, and the tube at 10:00 if the EEG is not quiet</span></li>
<li class="opt"><b>C</b><span>Lorazepam 4 mg again: the rules allow a second dose<small>The first one held for six minutes. More of it costs breathing.</small></span></li>
<li class="opt"><b>D</b><span>Nothing new yet: the seizures grow fewer, and the face is still<small>40% is twice the limit for status. The face went quiet before the EEG.</small></span></li></ol>
<div class="strip frag"><b>B.</b> One more drug, with a limit agreed before it runs: seizures on the EEG at 10:00, a convulsion, or carbon dioxide above 50.</div></div></div>`,
    notes: "A and B are both practiced. A European guideline of 2010 expects most people who stay in coma from seizures to need an anesthetic[@Meierkord2010]; no trial has tested it. What the room should take away is the limit with an hour beside it. See the backup slide on anesthetics."
  },
  {
    id: "drugs2", spoil: 2, kicker: "09:20 to 10:05", title: "The third drug, and its price",
    html: `<div data-anim="status-hour" data-opts='{"part":"drugs","from":3}'></div>`,
    notes: "The slide stops at 96/54. Let the room answer; the next press shows what the team did."
  },
  {
    id: "two", spoil: 2, kicker: "06:55 to 10:05", title: "Two seizures: one you could see, one you could not",
    html: `<div data-anim="status-clock" data-opts='{"part":"both"}'></div>`,
    notes: "The first picture is what everyone believed. Ask at which mark somebody could have known. The pale line between 07:31 and 08:50 is an assumption: nobody recorded that time."
  },
  {
    id: "talk", spoil: 2, kicker: "At the bedside · 10:05, the family room", title: "“The shaking stopped at 7:31. The seizure did not.”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“This morning you were told that the seizure had stopped. That was not right. The shaking had stopped, and from the outside it looked like sleep.”</p>
<p class="frag">“Inside the left side of her brain it went on until 9:52. We found it with electrodes on her head. It has stopped now.”</p>
<p class="frag">“We do not know yet how fast she will wake. The words may take days. We are recording her brain all night, and I will tell you what we see, also when I am not sure.”</p>
<p class="frag">“You asked whether it was your fault. No. You came late because we told you there was no rush, and that was our mistake. What you told us about Monday explains why it happened today.”</p></div>
<div class="sep"><h4 class="lab">What each line does</h4><ol class="chk"><li><b>Corrects the sentence,</b> without naming a culprit.</li><li class="frag" data-at="1"><b>Says what is true now.</b></li><li class="frag" data-at="2"><b>Says what you do not know,</b> and when she will hear more.</li><li class="frag" data-at="3"><b>Answers the question she really has.</b></li></ol>
<p class="cap frag" data-at="3">For next time, on the phone: “The shaking has stopped. We do not know yet whether the seizure has.”</p></div></div>`,
    notes: "Ask two people to read it to each other, one as Marisol. Two minutes are enough. Marisol speaks for her mother until her mother can."
  },
  {
    id: "q6", spoil: 2, kicker: "Question 6 · 14:20, neuro ICU", title: "She opens her eyes. The right arm does not move. What do you do?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Stroke alert now: limp since 09:52, so the 4.5 hours for tenecteplase end at 14:22<small>The clock starts when she was last well, at 06:55. It ran out at 11:25.</small></span></li>
<li class="opt"><b>B</b><span>CT angiogram of head and neck now, then decide<small>Fair, and it does little harm. The leg has begun to answer the question.</small></span></li>
<li class="opt ok"><b>C</b><span>Grade the arm every hour, and set an hour for the next step</span></li>
<li class="opt"><b>D</b><span>One more seizure medicine, the arm may still be seizing<small>The EEG is running, and it is quiet.</small></span></li></ol>
<div class="strip frag"><b>C.</b> No gain by 18:00 would have meant looking at the arteries.</div></div>
<div class="sep"><h4 class="lab">What you find</h4><table class="bt tight"><tbody><tr><td>Right arm</td><td>1 of 5, as at noon</td></tr><tr><td>Right leg</td><td>3 of 5, at noon 2</td></tr><tr><td>EEG, still running</td><td>no seizure since 09:52</td></tr></tbody></table><div class="frag" data-at="1"><h4 class="lab" style="margin-top:20px">What the arm did</h4><div class="chart" data-chart="arm"></div><p class="cap">Todd paralysis, a passing weakness after a seizure. It followed 89 of 1,381 convulsions (6.4%), and 39 of 198 (19.7%) when there was an old lesion such as a stroke[@Sato2017].</p></div></div></div>`,
    notes: "Let the room do the sum: 09:52 plus four and a half hours is 14:22, two minutes from now. That hurry is the trap. The arm was limp from the minute the last seizure ended; a stroke would not have waited for that minute."
  },
  {
    id: "refill", spoil: 2, kicker: "Why today?", title: "Sixty tablets, and a fax that waited seven days",
    html: `<div data-anim="status-refill"></div>`,
    notes: "Step 1 is a guess: click the day on which the drug is gone. In step 4 let the room find the four places before they appear. The curve is a simple model with a half-life of 8 hours."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · Day 2", title: "Bright on diffusion, dark on ADC. What is it?",
    html: `<div class="cols2 even"><div data-anim="inlineviewer" data-opts='{"study":"mri","series":"dwi","plane":"ax","world":[-6,-30,3],"zoom":1.15,"height":540,"cap":"Diffusion (DWI), Day 2","steps":[{"series":"adc","cap":"ADC map, the same slice: the band is dark"},{"series":"flair","cap":"FLAIR: the old cavity with a bright rim, and swollen cortex behind it"},{"series":"dwi","arrow":{"w":[-14,-26,3]},"cap":"Diffusion again: a second bright spot, the left pulvinar at the back of the thalamus"}]}'></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>The trace of three hours of seizures</span></li>
<li class="opt"><b>B</b><span>A new infarct beside the old one<small>It crosses the border between two arteries and spares the white matter.</small></span></li>
<li class="opt"><b>C</b><span>Encephalitis, an infection of the brain<small>No fever, and better every day.</small></span></li>
<li class="opt"><b>D</b><span>A tumor that grows around the scar<small>It follows the folds of the cortex, and nothing takes up contrast.</small></span></li></ol>
<div class="strip frag"><b>A.</b> Overworked cortex swells. In 206 people with status epilepticus the MRI showed a change in 45%, on diffusion in 27%[@Bosque2023].</div></div></div>`,
    notes: "The first three presses show ADC, FLAIR and the pulvinar. Then the room votes, and the fourth press answers. Outside the cortex the change sat in the pulvinar or the hippocampus in 95% of cases[@Bosque2023]. The old infarct is real; the change from the seizures was added for this case."
  },
  {
    id: "map", spoil: 2, kicker: "Putting it together", title: "One scar explains every sign",
    html: `<div class="cols2 w-fig"><div data-anim="brain3d" data-opts='{"aspect":1.55,"alt":"The left side of a brain with an old scar and the areas around it","show":["brain"],"camera":{"az":-88,"el":8,"zoom":1.02},"paint":[{"r":"supramarginal_l","color":"slate","a":0.9},{"r":"bankssts_l","color":"slate","a":0.9},{"r":"transversetemporal_l","color":"slate","a":0.9}],"labels":[{"text":"The old infarct","at":"smg_l","side":"left"}],"steps":[{"+paint":[{"r":"inferiorparietal_l","color":"crimson","a":0.85}],"labels":[{"text":"Start: behind the scar, T7 to P7","at":"angular_l","side":"right"}]},{"+paint":[{"r":"motor_face_l","color":"crimson","a":0.85},{"r":"motor_hand_l","color":"crimson","a":0.85},{"r":"fef_l","color":"crimson","a":0.85}],"labels":[{"text":"Hand area: right thumb","at":"motor_hand_l","side":"left"},{"text":"Eye area: eyes to her right","at":"fef_l","side":"left"},{"text":"Face area: lid and mouth","at":"motor_face_l","side":"left"}]},{"glass":0.72,"camera":{"az":-100,"el":12,"zoom":1.02},"paint":[{"r":"supramarginal_l","color":"slate","a":0.6},{"r":"lateraloccipital_l","color":"crimson","a":0.8},{"r":"inferiorparietal_l","color":"crimson","a":0.8},{"r":"motor_face_l","color":"crimson","a":0.8}],"lesions":[{"region":"pulvinar_l"}],"labels":[{"text":"Cortex behind the scar","at":"angular_l","side":"right"},{"text":"Lowest motor strip","at":"motor_face_l","side":"left"},{"text":"Left pulvinar","at":"pulvinar_l","side":"left"}]}]}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>The scar.</b> Six years old. Dead tissue cannot seize; its edge can.</li><li data-cur="1"><b>Second 0.</b> The rhythm starts at that edge.</li><li data-cur="2"><b>Second 20.</b> It reaches the strip that moves the right face, the thumb and the eyes.</li><li data-cur="3"><b>Day 2.</b> The MRI is bright where the work was hardest, down to the pulvinar, the part of the thalamus wired to this cortex.</li></ol>
<p class="cap">A standard brain; the areas are painted by their usual place.</p></div></div>`,
    notes: "Ask for the sign that belongs to each area before the label appears."
  },
  {
    id: "dx", spoil: 2, kicker: "The name", title: "Focal nonconvulsive status epilepticus, after a convulsion",
    html: `<div class="cols2 even"><div>
<div class="nb"><span class="n">01</span><div><h4>A convulsion that ended on the outside</h4><p>36 minutes. The left side went quiet first, and she never woke.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Small signs on one side, with one beat</h4><p>Lid, mouth, thumb, eyes, pulse.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Seizures on the EEG without recovery</h4><p>37% of the first hour. From 20% on an EEG is called status[@Hirsch2021].</p></div></div>
<div class="nb frag"><span class="n">04</span><div><h4>A scar, and a reason for today</h4><p>An infarct six years old, eight missed doses, four hours of sleep a night.</p></div></div></div>
<div class="sep"><h4 class="lab">How long each part lasted</h4><svg viewBox="0 0 690 500" role="img" aria-label="Five bars over three days: shaking 36 minutes, seizures in the brain 2 hours 57 minutes, eyes closed 7 hours, right arm weak 14 hours, words missing 3 days" font-family="Arial, Helvetica, sans-serif">${[0, 24, 48, 72].map((h, i) => `<path d="M${2 + h * 9.4} 6V452" stroke="#D6D0C3" stroke-width="1.5"/><text x="${2 + h * 9.4}" y="482" font-size="20" fill="#525C68" text-anchor="${i === 0 ? "start" : i === 3 ? "end" : "middle"}">${["Friday, 07:00", "Saturday", "Sunday", "Monday"][i]}</text>`).join("")}<path d="M2 452H679" stroke="#0F2B4C" stroke-width="2"/>
${[["Shaking", 0, 0.6, "36 minutes", 1], ["Seizures in the brain", 0, 2.95, "2 hours 57 minutes, 79 minutes of it not recorded", 1], ["Eyes closed", 0, 7.1, "7 hours", 0], ["Right arm weak", 2.95, 16.9, "14 hours", 0], ["Words missing", 0, 71, "until Monday, 3 days", 0]].map((q, i) => { const y = 30 + i * 86, x0 = 2 + q[1] * 9.4, x1 = 2 + q[2] * 9.4, long = q[2] > 40; return `<text x="8" y="${y}" font-size="22" font-weight="700" fill="${q[4] ? "#961720" : "#0F2B4C"}">${q[0]}</text><rect x="${x0.toFixed(1)}" y="${y + 11}" width="${(x1 - x0).toFixed(1)}" height="30" fill="${q[4] ? "#B81D24" : "#3B5B7C"}"/><text x="${(long ? x1 - 14 : x1 + 12).toFixed(1)}" y="${y + 33}" font-size="21" text-anchor="${long ? "end" : "start"}" fill="${long ? "#fff" : "#1A1A1A"}">${q[3]}</text>`; }).join("")}</svg></div></div>`,
    notes: "The name is said here for the first time. “Refractory” belongs to it from 09:25 on: a full benzodiazepine and a full second drug had failed."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 8 · Day 3", title: "Which prescription goes home with her?",
    html: `<div class="cols2 even"><div><div class="stat c"><b>&lt; 2</b><span>mg/L levetiracetam on Friday at 07:22 (on treatment 10 to 40)</span></div><div class="stat" style="margin-top:26px"><b>19</b><span>months without a convulsion on 1,000 mg twice a day</span></div><div class="stat" style="margin-top:26px"><b>8</b><span>doses missed before this one</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Levetiracetam and lacosamide: three hours of seizures ask for two drugs<small>There was no drug in her blood, so none has failed.</small></span></li>
<li class="opt"><b>B</b><span>Valproate instead, because levetiracetam let her down<small>Gives up 19 good months, for a drug she should not have.</small></span></li>
<li class="opt"><b>C</b><span>Levetiracetam until the MRI is clear, then stop it slowly<small>The scar stays, and so does the epilepsy.</small></span></li>
<li class="opt ok"><b>D</b><span>Levetiracetam again, 90 days at a time, and a refill plan</span></li></ol>
<div class="strip frag"><b>D.</b> On the dose the team disagreed: 1,000 mg twice a day, or 1,500 for a margin. Both opinions are in the chart.</div></div></div>`,
    notes: "She chose 1,500 with a review at six weeks, and went back to 1,000 when the old irritability returned."
  },
  {
    id: "spray", spoil: 2, kicker: "Try it yourself · with a pen", title: "The plan on the kitchen wall, taught in one minute",
    html: `<svg viewBox="0 0 1456 300" role="img" aria-label="A time line from 0 to 15 minutes with a spray at 5 and at 15 minutes" font-family="Arial, Helvetica, sans-serif">
<path d="M40 196H1416" stroke="#0F2B4C" stroke-width="3"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${40 + i * 88} 196v${i % 5 ? 9 : 16}" stroke="#0F2B4C" stroke-width="${i % 5 ? 1.5 : 3}"/>`).join("")}
<g font-size="24" font-weight="700" fill="#0F2B4C"><text x="40" y="246">0 min</text><text x="480" y="246" text-anchor="middle">5 min</text><text x="1360" y="246" text-anchor="middle">15 min</text></g>
<path d="M40 178C70 130 90 210 120 164S170 200 200 160S250 204 280 162S330 200 360 164S410 200 440 160" fill="none" stroke="#B81D24" stroke-width="4" stroke-linecap="round"/><g font-size="24" font-weight="700" fill="#961720"><text x="40" y="96">She shakes, or she stares</text><text x="40" y="126">and does not answer</text></g>
${[[480, "frag", 1], [1360, "frag", 2]].map(q => `<g class="${q[1]}" data-at="${q[2]}"><g transform="translate(${q[0]} 66)"><path d="M-8 26L-5 -14Q0 -20 5 -14L8 26Z" fill="#DCE2E8" stroke="#3B5B7C" stroke-width="2.4" stroke-linejoin="round"/><path d="M-24 26H24V40H-24Z" fill="#B9C3CE" stroke="#3B5B7C" stroke-width="2.4" stroke-linejoin="round"/><path d="M-15 40H15V84Q15 90 9 90H-9Q-15 90 -15 84Z" fill="#4BA1D4" stroke="#0F2B4C" stroke-width="2.4" stroke-linejoin="round"/><path d="M-9 90H9V104H-9Z" fill="#DCE2E8" stroke="#3B5B7C" stroke-width="2.4"/><g stroke="#0072B2" stroke-width="2.6" stroke-linecap="round"><path d="M0 -28V-46M-11 -26L-18 -42M11 -26L18 -42"/></g></g></g>`).join("")}
</svg>
<div class="cols3" style="margin-top:8px"><div class="nb"><span class="n">01</span><div><h4>Look at the clock</h4><p>On her side, something soft under the head, nothing between the teeth.</p></div></div>
<div class="nb sep frag" data-at="1"><span class="n">02</span><div><h4>One spray, one nostril</h4><p>Midazolam 5 mg. Push all the way. Call 911 when you give it.</p></div></div>
<div class="nb sep frag" data-at="2"><span class="n">03</span><div><h4>Still seizing, breathing well?</h4><p>The second spray into the other nostril. Never more than two.</p></div></div></div>
<div class="strip frag" data-at="3">Also for a second seizure on the same day. One box at home, one in the school office.</div>`,
    notes: "Marisol taught it back in 50 seconds. The label is for seizure clusters; using it for one long seizure is common practice."
  },
  {
    id: "outcome", spoil: 2, kicker: "What to tell the family", title: "What counts most is whether she is awake while it runs",
    html: `<div class="cols2 even"><div><h4 class="lab">967 adults with status, on leaving the hospital[@DeStefano2026]</h4>
${people(5, 1.06, "One hundred people, 48 blue and 8 dark", [[0, 48, "#0072B2", 0], [92, 100, "#1A1A1A", 0]])}
<p style="margin-top:14px"><b style="color:#0072B2">48 of 100</b> were back in their old life, <b>8 of 100</b> had died. The others left with new problems.</p>
<p class="cap">Basel and Geneva. Coma from seizures without convulsions did worst, whatever the cause.</p></div>
<div class="sep"><h4 class="lab">Who died, in Salzburg[@Leitinger2019]</h4><p style="margin-bottom:6px">Awake while it ran: <b>8 of 100</b></p>${people(4, 0.76, "One hundred people, 8 dark", [[0, 8, "#1A1A1A", 0]])}
<p style="margin:16px 0 6px">Not fully awake: <b>33 of 100</b></p>${people(4, 0.76, "One hundred people, 33 dark", [[0, 33, "#1A1A1A", 0]])}</div></div>
<div class="strip frag">For Ruth Ann: a known epilepsy, and a cause that can be repaired. Eyes open four hours after the last seizure, her usual speech on Day 3.</div>`,
    notes: "Exact numbers: 48.5% recovered, 7.9% died in the hospital, 13.9% within 30 days; known epilepsy went with recovery, relative risk 1.40, 95% CI 1.23 to 1.60[@DeStefano2026]. Salzburg: 8.2% and 33%. These are associations, not effects of treatment."
  },
  {
    id: "q9", spoil: 2, kicker: "Question 9 · another patient", title: "Confused since yesterday, and the CT is normal. What next?",
    html: `<div class="cols2 even"><div><p><b>A man of 78,</b> Day 5 of cefepime for a kidney infection. No fever now. He stares for minutes at a time, and both hands jerk now and then.</p>
<table class="bt tight"><tbody><tr><td>Kidney function (eGFR, normal above 60)</td><td class="num">22</td></tr><tr><td>Cefepime</td><td class="num">2 g every 8 hours</td></tr><tr><td>Sodium, glucose, ammonia</td><td class="num">normal</td></tr></tbody></table>
<div class="frag" data-at="1" style="margin-top:14px"><div data-anim="trace" data-opts='{"type":"eeg","pattern":"triphasic","freq":1.8,"channels":["Fp1-F3","F3-C3","C3-P3","P3-O1","Fp2-F4","F4-C4","C4-P4","P4-O2"],"sens":7,"map":false,"teach":false,"controls":false,"notes":false,"h":300,"label":"EEG page of another patient"}'></div></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Another antibiotic instead of cefepime, and look again tomorrow<small>Half right. One in four was in status, unseen from the door.</small></span></li>
<li class="opt ok"><b>B</b><span>An EEG today, and no more cefepime</span></li>
<li class="opt"><b>C</b><span>Levetiracetam 60 mg/kg now, and cefepime until Day 7<small>Treats a seizure nobody has seen, and keeps the cause.</small></span></li>
<li class="opt"><b>D</b><span>Cefepime goes on, haloperidol at night, MRI tomorrow<small>The scan shows neither of the two likely causes.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Three-part waves on both sides at one pace: the antibiotic, which his kidneys do not clear.</div>
<div class="strip c frag">In 98 reported cases with an EEG, 40% had these waves and 25% were in status[@Payne2017]. Only the recording tells.</div></div></div>`,
    notes: "Symptoms began after a median of 4 days and cleared a median of 2 days after the drug was stopped or treated; 89% improved[@Payne2017]."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt"><colgroup><col style="width:31%"><col style="width:36%"><col></colgroup>
<thead><tr><th>What looked reasonable</th><th>Why it goes wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr class="hl"><td>“The seizure has stopped,” said from the door</td><td>Only the shaking had</td><td>Face for twenty seconds, both lids up, EEG now</td></tr>
<tr><td>Flumazenil, the antidote, to see whether she is just sedated</td><td>It takes away the drug that holds the seizures[@Weinbroum1997]</td><td>Ask the EEG</td></tr>
<tr><td>A part of the dose, for the sake of the breathing</td><td>The seizure harms the breathing more[@Alldredge2001]</td><td>The full dose, with suction and a second pair of hands</td></tr>
<tr><td>A muscle relaxant because the face still twitches</td><td>It hides the seizure and does not end it</td><td>Never without a running EEG</td></tr>
<tr><td>Waiting for the drug level</td><td>It came on Day 3</td><td>Count the tablets, call the pharmacy</td></tr></tbody></table>`,
    notes: "Fatal seizures have followed flumazenil after a mixed overdose[@Haverkos1994]."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The missing drug cost ten dollars a month",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The empty bottle</h4><p>60 tablets of 1,000 mg: about $10 at the pharmacy’s price. The stay: $6,568 from Medicare, billed at $48,759 on average.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The full doses</h4><p>Lorazepam 4 mg $4.39, levetiracetam 4,440 mg $11.70. The half doses saved about thirteen dollars.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>The one test</h4><p>Continuous video-EEG, $1,432, the most expensive of the first day. It decided the case.</p></div></div></div>`,
    notes: "The rescue spray is the dear item on the way home, $327 a spray. Check the coverage before the day of discharge."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>The shaking has stopped. Has the seizure?</h4><p>If she does not wake on time, watch the face for twenty seconds, lift both lids, and get an EEG now.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The whole dose, for the weight on the scale, early.</h4><p>Hang the next drug before the first has worked. The brake wears out by the minute, and the face goes quiet before the brain does.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Ask how many tablets are left.</h4><p>The scar gave her epilepsy. An empty bottle gave her that Friday.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-first", backup: true, spoil: 0, kicker: "Backup · the first drug", title: "No vein? Midazolam into the muscle",
    html: `<div class="cols2 wide-l"><div><h4 class="lab">Seizure over on arrival at the hospital</h4><div class="chart" data-chart="first"></div><p class="cap">Blue: 893 people treated by paramedics[@Silbergleit2012]. Navy and grey: an earlier trial with 205 adults[@Alldredge2001]. Other patients and other rules, so do not compare across the two colors.</p></div>
<div class="sep"><h4 class="lab">What decides it</h4><ul class="plain"><li><b>Minutes.</b> The muscle took 1.2 minutes to the drug, the vein 4.8[@Silbergleit2012].</li><li><b>The dose.</b> 10 mg above 40 kg, in one injection.</li><li><b>The breathing.</b> A tube was needed as often in both groups: 14.1% and 14.4%[@Silbergleit2012].</li></ul></div></div>`,
    notes: "The difference between muscle and vein was 10 points, 95% CI 4.0 to 16.1. With a line already in place, lorazepam is as good a choice."
  },
  {
    id: "b-ages", backup: true, spoil: 1, kicker: "Backup · the second drug", title: "Young or old, the three drugs did about the same",
    html: `<div class="cols2 wide-l"><div><h4 class="lab">Seizure over and more alert after 60 minutes, by drug and age</h4><div class="chart" data-chart="ages"></div><p class="cap">ESETT, with 95% credible intervals[@Chamberlain2020].</p></div>
<div class="sep"><h4 class="lab">How to read it</h4><ul class="plain"><li>All intervals overlap.</li><li>Over 65 they are so wide that a real difference could hide in them.</li><li>So the choice follows the patient: heart rhythm, pressure, kidneys, liver, ammonia, pregnancy.</li></ul></div></div>`,
    notes: "The trial had 384 people and was stopped early because no drug could win any more[@Kapur2019]."
  },
  {
    id: "b-next", backup: true, spoil: 2, kicker: "Backup · 10:00, if the EEG were not quiet", title: "If the third drug had failed",
    html: `<table class="bt"><colgroup><col style="width:27%"><col style="width:33%"><col></colgroup><thead><tr><th>Next step, 74 kg</th><th>What is known</th><th>For her</th></tr></thead><tbody>
<tr><td><b>Lacosamide</b> 400 mg</td><td>19 of 30 quiet for a day, fosphenytoin 16 of 32[@Husain2018]</td><td>Would do. Look at the PR interval first</td></tr>
<tr><td><b>Valproate</b> 2,960 mg</td><td>46%, like the other two[@Kapur2019]</td><td>Ammonia 68 already</td></tr>
<tr><td><b>Phenobarbital</b> 1,110 mg</td><td>58% as a first drug[@Treiman1998]</td><td>Sleeps for days, may need a tube</td></tr>
<tr class="hl"><td><b>Tube,</b> midazolam 15 mg, then 7 mg an hour</td><td>No trial has tested it</td><td>The agreed step at 10:00</td></tr>
<tr><td><b>Ketamine</b> on top</td><td>Trial still recruiting[@KESETT2026]</td><td>Planned as the next one after midazolam</td></tr></tbody></table>`,
    notes: "With a convulsion the order changes: tube and infusion come before another slow drug. That is expert opinion."
  },
  {
    id: "b-coma", backup: true, spoil: 2, kicker: "Backup · the infusion", title: "The anesthetic goes to the sickest, and the numbers disagree",
    html: `<div class="cols2 wide-l"><div><div class="chart" data-chart="coma"></div><p class="cap">From the top: 171 people[@Sutter2014], 467 people[@Marchi2015], and 111 people whose status had not stopped with two drugs[@Fisch2024].</p></div>
<div class="sep"><h4 class="lab">Why nobody can tell yet</h4><ul class="plain"><li>In two cohorts the infusion went with more deaths or infections.</li><li>In the third, a higher dose went with fewer deaths.</li><li>Nobody drew lots. The worst seizures get the infusion.</li></ul>
<div class="strip">Start it for a convulsion that goes on, an airway that fails, or a limit that has passed.</div></div></div>`,
    notes: "In the 467 people the stay was 16 against 9 days[@Marchi2015]. In the American review the evidence for every infusion was called insufficient[@Vossler2020]."
  },
  {
    id: "b-ketamine", backup: true, spoil: 2, kicker: "Backup · ketamine", title: "A good reason, and no proof in adults yet",
    html: `<table class="bt"><colgroup><col style="width:34%"><col style="width:38%"><col></colgroup><thead><tr><th>Who</th><th>What was found</th><th>What it proves</th></tr></thead><tbody>
<tr><td>144 children, first drug: midazolam with or without ketamine</td><td>Over at 5 minutes: 76% with, 21% without[@Othman2025]</td><td>One trial, in children</td></tr>
<tr><td>68 adults, many drugs had failed</td><td>Seizures at least halved in 81%[@Alkhachroum2020]</td><td>No control group</td></tr>
<tr><td>28 adults without a tube</td><td>20 stopped seizing and needed none[@Kimmons2024]</td><td>A look back at charts</td></tr>
<tr class="hl"><td>770 people planned: levetiracetam with or without ketamine</td><td>Recruiting since March 2026[@KESETT2026]</td><td>Nothing so far</td></tr></tbody></table>
<div class="strip">The reason: NMDA receptors come to the surface while GABA receptors leave it[@Naylor2013]. Ketamine blocks the first kind.</div>`,
    notes: "No guideline recommends it as an early drug[@Wasterlain2026]."
  },
  {
    id: "b-delay", backup: true, spoil: 2, kicker: "Backup · time and dose", title: "Late and too little went with a worse outcome",
    html: `<div class="cols2 wide-l"><div><div class="chart" data-chart="delay"></div><p class="cap">74 people treated for this illness in an emergency department[@Misirocchi2026].</p></div>
<div class="sep"><div class="stat c"><b>184 min</b><span>until the first benzodiazepine (median)</span></div><div class="stat" style="margin-top:24px"><b>223 min</b><span>until the first seizure medicine</span></div>
<p class="cap" style="margin-top:22px">An association. Seizures that are hard to see are found late, and may be worse to begin with.</p></div></div>`,
    notes: "In children with refractory status, a first drug after ten minutes or more went with higher odds of death: 11.0, lower limit of the interval 1.43[@GainzaLein2018]."
  },
  {
    id: "b-rules", backup: true, spoil: 2, kicker: "Backup · the definition", title: "Ten minutes in a row, or a fifth of an hour",
    html: `<svg viewBox="0 0 1456 372" role="img" aria-label="Three bars of sixty minutes: ten minutes in one piece, twelve minutes in several pieces, and her first hour" font-family="Arial, Helvetica, sans-serif">${[["In one piece", "10 minutes", [[14, 24]]], ["In pieces", "12 of 60 minutes (20%)", [[4, 6.5], [15, 17], [26, 29], [41, 43], [52, 54.5]]], ["Her first hour, 08:50 to 09:50", "37%", [[0, 1.1], [1.53, 2.68], [3.08, 4.15], [4.53, 5.75], [6.05, 7.5], [12, 13.6], [14.03, 15.4], [15.83, 17.2], [17.63, 19], [20.63, 21.8], [23.63, 24.8], [26.83, 28], [29.83, 31], [32.83, 34], [36.53, 37.9], [40.63, 42], [44.83, 46.2], [53.03, 54]]]].map((r, i) => { const y = 40 + i * 112; return `<text x="0" y="${y - 12}" font-size="24" font-weight="700" fill="#0F2B4C">${r[0]}</text><text x="1456" y="${y - 12}" font-size="24" text-anchor="end" fill="${i > 1 ? "#961720" : "#3B4754"}" font-weight="${i > 1 ? 700 : 400}">${r[1]}</text><rect x="0" y="${y}" width="1456" height="44" fill="#E3E9EF"/>${r[2].map(q => `<rect x="${(q[0] * 24.267).toFixed(1)}" y="${y}" width="${((q[1] - q[0]) * 24.267).toFixed(1)}" height="44" fill="#B81D24"/>`).join("")}`; }).join("")}<g font-size="22" fill="#4A5663">${[0, 10, 20, 30, 40, 50, 60].map(m => `<path d="M${m * 24.267} 312v8" stroke="#4A5663" stroke-width="2"/><text x="${m * 24.267}" y="346" text-anchor="${m === 0 ? "start" : m === 60 ? "end" : "middle"}">${m}${m === 60 ? " min" : ""}</text>`).join("")}</g></svg>
<div class="cols2 even" style="margin-top:14px"><div class="nb"><span class="n">01</span><div><h4>How long</h4><p>Seizures for 10 minutes without a break, or for 20% of any hour[@Hirsch2021].</p></div></div>
<div class="nb sep"><span class="n">02</span><div><h4>How sure</h4><p>The Salzburg rules found 97.7% of the true cases and cleared 89.6% of the others, in 120 people[@Leitinger2016].</p></div></div></div>`,
    notes: "The Salzburg rules, in short: discharges faster than 2.5 a second; or slower ones that change over time, go with small twitches, or get better together with the patient after a drug."
  },
  {
    id: "b-rapid", backup: true, spoil: 1, kicker: "Backup · nights and weekends", title: "No technologist in the house: a band with ten electrodes",
    html: `<div class="cols2 wide-l"><div data-anim="trace" data-opts='{"type":"eeg","pattern":"ncse","side":"L","region":"temporoparietal","seed":"band","jerk":false,"at":2,"map":false,"teach":false,"controls":false,"notes":false,"h":500,"channels":["Fp1-F7","F7-T7","T7-P7","P7-O1","Fp2-F8","F8-T8","T8-P8","P8-O2"],"label":"EEG page from a headband, eight channels"}'></div>
<div class="sep"><div class="stat c"><b>5 min</b><span>until it ran, in 164 people. The full EEG came four hours later[@Vespa2020].</span></div><div class="stat" style="margin-top:22px"><b>64 to 89%</b><span>specificity of the doctors at the bedside, before and after they saw the page</span></div>
<p style="margin-top:22px"><b>Its blind spot:</b> nothing sits on the top of the head. If it looks clean and your doubt stays, get the full EEG.</p></div></div>`,
    notes: "Specificity: the share of people without seizures who are called free of seizures. Sensitivity went from 77.8 to 100% in the same study[@Vespa2020]."
  },
  {
    id: "b-score", backup: true, spoil: 1, kicker: "Backup · how long to record", title: "No seizure so far. Who needs the electrodes for longer?",
    html: `<div class="cols2 even"><div><h4 class="lab">The 2HELPS2B score</h4><table class="bt tight"><tbody><tr><td>Short runs of rhythmic waves (under 10 seconds)</td><td class="num">2</td></tr><tr><td>A rhythm or repeated sharp waves on one side</td><td class="num">1</td></tr><tr><td>Any earlier seizure</td><td class="num">1</td></tr><tr><td>Single sharp waves now and then</td><td class="num">1</td></tr><tr><td>A pattern faster than 2 per second</td><td class="num">1</td></tr><tr><td>Fast or sharp waves riding on the pattern</td><td class="num">1</td></tr></tbody></table><p class="cap">For people whose EEG has shown no seizure yet. She is past that question.</p></div>
<div class="sep"><h4 class="lab">Chance of a seizure on the recording</h4><div class="chart" data-chart="score"></div><p class="cap">5,427 recordings, 4,772 people, three hospitals[@Struck2017].</p></div></div>`,
    notes: "In 570 people in intensive care 88% of the first seizures came within 24 hours. In coma, one in five came later[@Claassen2004]."
  },
  {
    id: "b-mri", backup: true, spoil: 2, kicker: "Backup · the MRI", title: "What seizures leave on the scan, and for how long",
    html: `<div class="cols2 even"><div><h4 class="lab">Changes in 206 people with status</h4><div class="chart" data-chart="mrisee"></div><p class="cap">Outside the cortex the change sat in the pulvinar or the hippocampus in 95%[@Bosque2023].</p></div>
<div class="sep"><h4 class="lab">What becomes of it</h4><ul class="plain"><li><b>One week:</b> gone in 39 of 66 people who were scanned again[@Bosque2023].</li><li><b>Four weeks and more:</b> 28 of 45 had lost some volume there[@BosqueVarela2026].</li></ul>
<div class="strip">Tell the family that the bright band usually fades. Scan again after four to six weeks only if the answer would change something.</div></div></div>`,
    notes: "An infarct keeps to the territory of an artery and stays. This change follows the cortex that seized."
  },
  {
    id: "b-level", backup: true, spoil: 2, kicker: "Backup · the drug level", title: "What a level can tell you, and what it cannot",
    html: `<table class="bt"><colgroup><col style="width:34%"><col></colgroup><thead><tr><th>Levetiracetam level</th><th>What it says</th></tr></thead><tbody>
<tr class="hl"><td><b>Below 2 mg/L,</b> drawn before your first dose</td><td>No tablet for about a day or more. The half-life is 6 to 8 hours[@Patsalos2004]</td></tr>
<tr><td><b>About 11 mg/L,</b> drawn after 500 mg in the vein</td><td>Your own dose, and nothing about hers</td></tr>
<tr><td><b>In the usual range</b></td><td>The seizure came through the drug. In an older series 65% of the people with epilepsy and status had at least one drug in range[@Barry1994]</td></tr>
<tr><td><b>Any result</b></td><td>It comes back after days. The bottle and the pharmacy answer within minutes</td></tr></tbody></table>`,
    notes: "The 11 mg/L is arithmetic: 500 mg in about 44 liters, the volume of distribution of a person of 74 kg."
  },
  {
    id: "b-life", backup: true, spoil: 2, kicker: "Backup · before she goes home", title: "Two talks that belong to the discharge",
    html: `<div class="cols2 even"><div><h4 class="lab">A rare death, mostly at night</h4><svg viewBox="0 0 690 262" role="img" aria-label="A thousand dots, one of them red"><g fill="#B7C4D1">${Array.from({ length: 1000 }, (_, i) => i === 617 ? "" : `<circle cx="${8 + (i % 50) * 13.75}" cy="${8 + Math.floor(i / 50) * 12.9}" r="4.1"/>`).join("")}</g><circle cx="${8 + 17 * 13.75}" cy="${8 + 12 * 12.9}" r="7.5" fill="#B81D24"/></svg>
<p>Sudden death in epilepsy (SUDEP) takes about 1 in 1,000 adults with epilepsy a year. The risk grows with the number of convulsions; living without them is the best protection[@Harden2017].</p></div>
<div class="sep"><h4 class="lab">Driving</h4><p>The seizure-free time that is asked for differs by state. Look up the rule, tell her, write it down.</p>
<div class="stat c" style="margin-top:20px"><b>93%</b><span>lower odds of a crash after 12 months without a seizure, in 50 drivers who crashed and 50 who did not</span></div>
<div class="stat" style="margin-top:20px"><b>1 in 5</b><span>of those who crashed had missed a dose just before[@Krauss1999]</span></div></div></div>`,
    notes: "Say it as the guideline words it: 999 of 1,000 adults are not affected in a year. Then say what lowers the risk."
  },
  {
    id: "b-lp", backup: true, spoil: 1, kicker: "Backup · no cause in sight", title: "A first status without a reason needs a needle",
    html: `<div class="cols2 even"><div><h4 class="lab">Lumbar puncture today, if</h4><ul class="plain"><li>fever, a stiff neck or a weak immune system</li><li>no known epilepsy and no cause on the scan or in the blood</li><li>odd behavior, movements or memory in the weeks before</li></ul>
<div class="strip">Do not wait for the result to treat herpes and bacteria.</div></div>
<div class="sep"><h4 class="lab">NORSE</h4><p>New-onset refractory status epilepticus: it does not stop with two drugs, in a person without epilepsy, and no clear cause is found[@Hirsch2018]. With a fever that began one day to two weeks earlier it is called FIRES.</p>
<p class="cap" style="margin-top:18px">For Ruth Ann the answer is no: a known epilepsy, a scar, eight missed doses, no fever.</p></div></div>`,
    notes: "The list on the left is expert opinion. NORSE is the name of a situation. Look for antibodies against the brain in blood and spinal fluid, and call a center early."
  },
  {
    id: "b-fnd", backup: true, spoil: 1, kicker: "Backup · it does not stop, and it is not epilepsy", title: "One in ten in the trial had functional seizures",
    html: `<table class="bt"><colgroup><col style="width:24%"><col style="width:38%"><col></colgroup><thead><tr><th></th><th>Convulsive status</th><th>Functional seizure</th></tr></thead><tbody>
<tr><td><b>Eyes</b></td><td>Open or half open, turned to one side</td><td>Shut, and they resist your fingers</td></tr>
<tr><td><b>Movement</b></td><td>One rhythm that slows down before it ends</td><td>Stops and starts, changes direction</td></tr>
<tr><td><b>Lactate</b></td><td>High: 6.2 mmol/L in her first sample</td><td>Often normal</td></tr>
<tr class="hl"><td><b>EEG during it</b></td><td>Seizure</td><td>Normal, with muscle on top</td></tr></tbody></table>
<div class="strip">In ESETT 10% of the people enrolled had functional seizures[@Kapur2019]. They are real, they are not faked, and a breathing tube is the harm to avoid.</div>`,
    notes: "The bedside signs are clinical experience, without numbers here. None is enough alone. The EEG during the event decides."
  }
],

/* ==================================================================== quiz */
quiz: [
  { q: "A man convulses in the waiting room. From which minute on do you treat it as status epilepticus?", a: ["2 minutes", "5 minutes", "15 minutes", "30 minutes"], c: 1,
    why: "After 5 minutes a convulsion rarely stops by itself. From 30 minutes on, lasting harm is expected[@Trinka2015]. Treat at the first line, so that you never reach the second." },
  { q: "She weighs 82 kg, she is convulsing, and nobody finds a vein. What do you give?", a: ["Lorazepam 4 mg into the muscle", "Midazolam 5 mg into the muscle", "Midazolam 10 mg into the muscle", "Levetiracetam as soon as there is a line"], c: 2,
    why: "Above 40 kg the dose is 10 mg in one injection. It ended the seizure before arrival in 73%, lorazepam into the vein in 63%[@Silbergleit2012]." },
  { q: "A convulsion ended 40 minutes ago. The Glasgow score has not moved for half an hour. What do you do next?", a: ["Repeat the CT of the head", "Flumazenil, to see whether it is the sedation", "Wait until an hour has passed, then look again", "Watch the face, lift both lids, and get an EEG now"], c: 3,
    why: "Most people answer again after 5 to 15 minutes[@Dabir2022]. A score that stands still needs a reason. Flumazenil can bring the seizure back[@Weinbroum1997]." },
  { q: "Coma, the eyes turned to the right, the right arm weak. The scan shows no bleeding. What fits?", a: ["A seizure in the left half of the brain", "An infarct in the left half of the brain", "An infarct in the right half of the brain", "A seizure in the right half of the brain"], c: 0,
    why: "A seizing left half pushes the eyes to the right. An infarct there would let them drift to the left. A stroke in the left half of the brainstem can look the same, but then the eyes stay when you turn the head. The EEG decides." },
  { q: "On an EEG page the lines of two neighboring channels point at each other. What does it tell you?", a: ["One electrode has come loose", "The source lies near the electrode they share", "The seizure is about to end", "Both halves of the brain take part"], c: 1,
    why: "It is called a phase reversal. In her record it sat at P7, behind the left ear, at the edge of the old scar." },
  { q: "Three EEG pages. Which one shows a seizure?", a: ["Waves in three parts, both sides, always two per second", "Slow waves on the left, no two alike", "Sharp waves on the left that repeat, change their speed and spread", "Low, fast waves over the forehead"], c: 2,
    why: "Rhythm alone is not enough. A seizure changes in speed, shape or place[@Hirsch2021]. The first page is a poisoned brain, the second follows a seizure, the last is the drug lorazepam." },
  { q: "After lorazepam 4 mg the EEG calms down for six minutes. She does not wake, and the rhythm comes back. What now?", a: ["The next drug, at the full dose, at once", "It was no seizure, look for a poison", "It was a seizure and it is over, she needs sleep", "Wait an hour, then lorazepam again"], c: 0,
    why: "The first drug worked, and too briefly. That is why the second should hang before the first one fails." },
  { q: "Levetiracetam for a man of 60 kg in status epilepticus. How much?", a: ["500 mg", "1,000 mg", "1,800 mg", "3,600 mg"], c: 3,
    why: "60 mg for every kilogram, at most 4,500 mg[@Vossler2020]. 500 mg is a tablet, and 1,000 mg is a habit." },
  { q: "Why does the same dose of lorazepam do less after an hour of seizing?", a: ["The liver has learned to break it down", "Fewer GABA receptors are left on the surface of the cells", "The proteins in the blood have bound it", "The brain gets less blood by then"], c: 1,
    why: "Measured in rats: the receptors move inside, and the drug can only act on those in the membrane[@Naylor2005]." },
  { q: "Levetiracetam, fosphenytoin or valproate after the benzodiazepine: which one stopped more seizures in the large trial?", a: ["Levetiracetam", "Fosphenytoin", "Valproate", "None of them"], c: 3,
    why: "47%, 45% and 46%[@Kapur2019]. Choose by the patient: heart block, pressure, ammonia, pregnancy, kidneys." },
  { q: "After the second drug her face is still. What do you know about the seizure?", a: ["It has ended", "It has moved to the right half of the brain", "Nothing, until you look at the EEG", "The drug has reached its full level"], c: 2,
    why: "Her face was still while seizures filled 40% of the record. Muscles tire and signs fade before the brain is quiet." },
  { q: "Fosphenytoin is running, and the pressure falls to 96/54. What comes first?", a: ["Run it at half the speed and give fluid", "Stop it for good and change to valproate", "Start norepinephrine", "A breathing tube"], c: 0,
    why: "The fall depends on the speed. It happened to 11 of 28 people in one series[@Kim2017]. That is why the monitor and the bag of fluid are there before the drug." },
  { q: "The arm is limp after the last seizure. What speaks against a new stroke?", a: ["The CT of this morning showed no new infarct", "The leg on that side is stronger than the arm", "It began when the seizures ended, and it improves by the hour", "It is the side that was weak after the old stroke"], c: 2,
    why: "An infarct can spare the leg, and a CT can miss it for hours. Todd paralysis lasted 15 hours on average, from half an hour to 36 hours[@Rolak1992]. Grade it every hour, and set a time at which you will look at the vessels." },
  { q: "MRI two days after status: a thin bright band in the cortex around the scar, and a bright spot in the back of the left thalamus. What is it most likely?", a: ["The trace of the seizures", "A second infarct in the same artery", "Encephalitis", "A tumor in the scar"], c: 0,
    why: "It follows the cortex that seized and the part of the thalamus wired to it, across the border of two arteries. Changes like this fade in most people[@Bosque2023]." },
  { q: "What would most likely have prevented this Friday?", a: ["A second seizure medicine", "A yearly MRI", "A drug level every three months", "A few days of tablets while the insurer decided"], c: 3,
    why: "She had 19 good months on one drug, and none of it in her blood that morning. The empty bottle was known to four desks." }
],

/* ================================================================ glossary */
glossary: [
  ["95% confidence interval", "The range in which the true number probably lies. The fewer people were studied, the wider it is."],
  ["ADC map", "The partner picture of diffusion. Tissue in trouble is bright on diffusion and dark here."],
  ["Ammonia", "A waste product that the liver clears. When it is high, people grow drowsy. Valproate can raise it."],
  ["Ativan", "Brand name of lorazepam."],
  ["Benzodiazepine", "The first drug against a seizure: midazolam, lorazepam, diazepam. It strengthens the brain’s brake, GABA."],
  ["Capnography", "A small tube at the nose shows the carbon dioxide in each breath. It warns of weak breathing before the oxygen falls."],
  ["Channel", "One line on the EEG page: the difference between two electrodes."],
  ["Clonus", "Beats that go on by themselves when a muscle is stretched. A sign from the brain or the spinal cord."],
  ["Convulsion", "A seizure in which the whole body stiffens and shakes, with loss of consciousness."],
  ["Cortex", "The outer layer of the brain, 2 to 4 mm thick, where seizures of this kind begin."],
  ["CT angiogram", "A CT with contrast that shows the arteries."],
  ["Diffusion (DWI)", "An MRI picture that turns bright where water can no longer move freely, as in a fresh infarct or in overworked cortex."],
  ["EEG", "Electroencephalography: electrodes on the scalp record the voltage of the cortex."],
  ["eGFR", "How much blood the kidneys clean in a minute. Normal is above 60; below 30 many drugs pile up."],
  ["End-tidal carbon dioxide", "The carbon dioxide at the end of a breath, normally 35 to 45 mmHg."],
  ["ESETT", "The large trial that compared levetiracetam, fosphenytoin and valproate as the second drug."],
  ["Evolution", "Change of a rhythm in speed, shape or place. It is what separates a seizure from other rhythms on an EEG."],
  ["Ex vacuo", "A ventricle that is wide because it fills the room of lost tissue."],
  ["Eye deviation", "Both eyes stay turned to one side."],
  ["FLAIR", "An MRI picture in which the fluid is dark and swollen or scarred tissue is bright."],
  ["Flumazenil", "The antidote to benzodiazepines. It can set off seizures."],
  ["Focal seizure", "A seizure that begins in one place of the brain."],
  ["Fosphenytoin", "A seizure medicine that slows sodium channels. It can lower the blood pressure and disturb the heart rhythm."],
  ["FOUR score", "A coma scale that also counts the brainstem reflexes and the breathing, 0 to 16."],
  ["GABA", "The messenger that calms nerve cells. Benzodiazepines act on its receptor."],
  ["Glasgow Coma Scale", "Eyes, voice and movement, scored from 3 to 15. Eight or less is called coma."],
  ["Half-life", "The time in which half of a drug leaves the blood. For levetiracetam 6 to 8 hours."],
  ["Health care representative", "The person who decides when a patient cannot, chosen by the patient in writing."],
  ["Hounsfield units (HU)", "The gray scale of a CT. Water is 0, brain about 35, bone far above."],
  ["Infarct", "Brain tissue that died because an artery was closed."],
  ["Keppra", "Brand name of levetiracetam."],
  ["Lacosamide", "A seizure medicine on sodium channels. Look at the PR interval of the ECG before you give it."],
  ["Lactate", "An acid that working muscle releases. High after a convulsion, and it falls within an hour or two."],
  ["Levetiracetam", "A seizure medicine with few interactions. It can make people irritable. The kidneys clear it."],
  ["Loading dose", "A large first dose that brings the drug to its working level at once."],
  ["Localizing", "A hand that comes up to the painful place and pushes it away: 5 of 6 points for movement on the Glasgow scale."],
  ["Menopause", "Twelve months without a period. Until then a pregnancy is still possible."],
  ["Montage", "The plan by which electrodes are paired into channels."],
  ["NMDA receptor", "A receptor that excites nerve cells. Ketamine blocks it."],
  ["Norepinephrine", "A drug that raises the blood pressure by narrowing the vessels."],
  ["PE", "Phenytoin equivalents, the unit in which fosphenytoin is ordered."],
  ["Phase reversal", "Two neighboring EEG lines point at each other. The source lies near the electrode they share."],
  ["Plantar reflex", "Stroke the sole. A big toe that goes up points to the brain or the spinal cord."],
  ["Pons", "The middle of the brainstem. It turns both eyes to its own side."],
  ["Postictal", "After a seizure, while the brain recovers."],
  ["Prior authorization", "The insurer wants to approve a drug before it pays for it."],
  ["Pulvinar", "The back part of the thalamus. It is wired to the cortex behind and below the ear."],
  ["Relative risk", "How many times as often something happens in one group as in the other. 1 means no difference."],
  ["Refractory", "A seizure that goes on after a full benzodiazepine and a full second drug."],
  ["Seizure cluster", "Several seizures within a day, more than usual for this person."],
  ["Spike", "A sharp wave on the EEG that stands out from its surroundings. It marks tissue that can start seizures."],
  ["Status epilepticus", "A seizure that does not stop by itself. For a convulsion the limit is 5 minutes."],
  ["Strength, 0 to 5", "0 no movement, 1 a flicker, 3 lifts against gravity, 5 normal."],
  ["SUDEP", "Sudden unexpected death in epilepsy, mostly during sleep and after a convulsion."],
  ["Tenecteplase", "A drug that dissolves blood clots, given in the first 4.5 hours of a stroke."],
  ["Thalamus", "The relay in the middle of the brain between the senses, the cortex and wakefulness."],
  ["Todd paralysis", "Weakness of a limb after a seizure. It passes within hours, at most a day and a half.", "p-day"],
  ["Triphasic waves", "EEG waves in three parts, on both sides, at a steady pace. Common in a poisoned brain: drugs, liver, kidney."],
  ["Valproate", "A seizure medicine. Not for women who may become pregnant, and not with a sick liver or high ammonia."]
],

/* ===================================================================== faq */
faq: [
  ["Her epilepsy explains everything. Why an EEG?", "It explains the convulsion. It does not explain the hour after it. Once the shaking had been stopped, 48% of 164 people in Richmond had seizures on the EEG[@DeLorenzo1998], and 14% of 278 in ESETT. More than a third of those showed nothing on the outside[@Zehtabchi2022]."],
  ["48% or 14%: which number is right?", "Both, for their group. Richmond recorded everyone for a day or more in one hospital in the 1990s. In ESETT only 278 of 475 people had an EEG in the first day, half of them after five hours or more[@Zehtabchi2022]. Either way it is too common for the next morning."],
  ["How long may somebody sleep after a seizure?", "No study has tested a limit. On video the first answer came after 7 to 16 minutes on average[@Dabir2022]. Our rule of thumb, which is expert opinion: eyes open and a word within half an hour, with the score rising on the way. If not, EEG."],
  ["Does a normal EEG of twenty minutes settle it?", "No. In people in coma, recording without a break found more seizures than two short recordings, relative risk 3.37, 95% CI 1.63 to 7.00[@Rossetti2020]. In coma one first seizure in five came after more than 24 hours[@Claassen2004]."],
  ["If lorazepam calms the page, is that proof of a seizure?", "No. Triphasic waves of a poisoned brain calm down as well[@Tchapyjnikov2019]. The page and the patient both have to get better[@Leitinger2023]. With a benzodiazepine the patient often gets sleepier instead, which makes the test weak."],
  ["Does recording without a break save lives?", "Nobody has shown it. In 364 people in coma without recent seizures, about half died with either method, relative risk 1.02, 95% CI 0.83 to 1.26[@Rossetti2020]. It changes what you treat."],
  ["Did 500 mg of levetiracetam harm her?", "We cannot know for one person. In 74 people a dose below the guideline went with not returning to the old state, odds ratio 3.43, 95% CI 1.10 to 10.68[@Misirocchi2026]. People were not assigned to doses, so other reasons are possible."],
  ["In ESETT, higher benzodiazepine doses did not help. Why insist?", "Everybody in ESETT had already failed the first drug[@Sathe2021]. Those who stopped with a full dose never entered the trial. It cannot answer the question."],
  ["Which second drug for somebody over 65?", "Unknown. Levetiracetam worked in 37%, fosphenytoin in 35%, valproate in 47%, and the intervals reach from about 20 to 70%[@Chamberlain2020]. Look at the heart, the kidneys and the other drugs."],
  ["Phenytoin or fosphenytoin?", "Fosphenytoin is easier on the vein and can run faster; the guideline prefers it[@Glauser2016]. A review found 82 cases of a swollen purple hand after phenytoin and 5 after fosphenytoin[@Garbovsky2015]. Both need an ECG and pressure checks."],
  ["Why not valproate for her?", "Her ammonia was 68, and valproate can raise it until people grow drowsy and have more seizures[@Segura2006]. Her periods have not ended for good either, and valproate harms an unborn child[@Christensen2019]."],
  ["Why no tube at 09:25?", "She coughed, breathed well and did not convulse. The evidence on anesthetics conflicts: more deaths in one cohort[@Sutter2014], fewer with a higher dose in another[@Fisch2024]. The European guideline of 2010 expects most people in her state to need one[@Meierkord2010]. The team set a limit at 10:00 instead. Starting at once would have been defensible."],
  ["And ketamine?", "The idea is sound, the proof is missing. A trial in children was positive[@Othman2025]; the large one, which also takes adults, is recruiting[@KESETT2026]."],
  ["Does a late first dose cost lives?", "In children with refractory status, a first drug after ten minutes or more went with higher odds of death, 11.0, with a wide interval that starts at 1.43[@GainzaLein2018]. In adults the proof of cause and effect is missing."],
  ["Has status become less deadly over the years?", "Not clearly. A review that compared the decades found no sure fall[@Neligan2023]. What counts most is the cause and whether the person is awake."],
  ["Should she have a lumbar puncture?", "No fever, a supple neck, a known epilepsy and a clear cause: no. Do it when one of these is missing."],
  ["How rare is this?", "About 36 of 100,000 adults have a first episode of status in a year, and a third of them without convulsions, 12 of 100,000[@Leitinger2019]."]
]
});
})();
