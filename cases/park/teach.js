/* The teaching path of the case "Before the operation": path, slides, quiz, glossary, questions.
   Numbers of the patient: dossiers/park.facts.md, the scans from work/img_mr/NOTES_park.md and work/img_sp/NOTES_park.md. Published numbers: dossiers/park.md and the abstracts, with [@Key] beside them.
   The illness is named on the slide "dx" (phase 5, step p-dx). Before that no text and no cited title names it: node work/park/spoil_teach.mjs. */
(() => {
const J = o => JSON.stringify(o).replace(/'/g, "&#39;"), EYE = { up: 0.85, down: 0.7 }, EYES = { R: EYE, L: EYE, vvel: 0.2, swj: { amp: 1.5 } };

/* his levodopa and his falls on one time axis (flowsheets "levohx" and "falls") */
const DOSE = (() => {
  const X = m => +(66 + (m + 24) * 25.6).toFixed(1), Y = d => +(258 - d * .185).toFixed(1), F = [1, 2, 3, 3, 4, 6, 7, 9], ST = [[-20, -14, 300], [-14, -5, 600], [-5, 0, 1000]];
  return `<svg viewBox="0 0 700 520" role="img" aria-label="Two charts on one time axis of 24 months. Above, the daily dose of levodopa rises in three steps to 1,000 milligrams. Below, the falls in each quarter rise from 1 to 9." font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#1A1A1A">
<text x="0" y="22" font-weight="700" fill="#0F2B4C" font-size="22">Levodopa, mg a day</text>
<path d="M${X(-20)} 258${ST.map(s => `V${Y(s[2])}H${X(s[1])}`).join("")}V258Z" fill="#DCE2E8"/><path d="M${X(-24)} 258H${X(-20)}${ST.map(s => `V${Y(s[2])}H${X(s[1])}`).join("")}" fill="none" stroke="#0F2B4C" stroke-width="3"/>
<path d="M${X(-24)} 258H${X(0)}" stroke="#0F2B4C" stroke-width="2"/>${ST.map((s, i) => `<text x="${(X(s[0]) + X(s[1])) / 2}" y="${Y(s[2]) + 28}" text-anchor="middle" font-weight="700">${s[2].toLocaleString("en-US")}</text>`).join("")}
<g class="frag"><rect x="${X(-5)}" y="${Y(1000)}" width="${X(0) - X(-5)}" height="${258 - Y(1000)}" fill="#0072B2" opacity=".3"/><path d="M${X(-24)} ${Y(1000)}H${X(0)}" stroke="#0072B2" stroke-width="2.5" stroke-dasharray="8 6"/><text x="${X(-24)}" y="${Y(1000) - 12}" fill="#0072B2" font-weight="700">The yardstick: 1,000 mg a day, for a month</text><text x="${(X(-5) + X(0)) / 2}" y="${Y(1000) + 62}" text-anchor="middle" font-weight="700" fill="#0F2B4C">5 months</text></g>
<text x="0" y="314" font-weight="700" fill="#961720" font-size="22">Falls in each quarter</text>
${F.map((f, i) => `<rect x="${X(-24 + i * 3) + 5}" y="${468 - f * 13}" width="66.8" height="${f * 13}" fill="#B81D24"/><text x="${X(-22.5 + i * 3)}" y="${460 - f * 13}" text-anchor="middle" font-weight="700" fill="#961720">${f}</text>`).join("")}
<path d="M${X(-24)} 468H${X(0)}" stroke="#0F2B4C" stroke-width="2"/>${[-24, -18, -12, -6, 0].map(m => `<text x="${X(m)}" y="492" text-anchor="${m === 0 ? "end" : m === -24 ? "start" : "middle"}" fill="#525C68">${m ? -m : "today"}</text>`).join("")}<text x="${X(-12)}" y="516" text-anchor="middle" fill="#525C68">months before today</text></svg>`;
})();

/* the dopamine scans of three men, cut to the striatum: healthy, early Parkinson disease, Arthur */
/* his rating scale after the diagnosis beside the published average: 11.3 points a year, SD 11.0 (Golbe2007) */
const YEAR = (() => {
  const X = m => +(48 + m * 37.4).toFixed(1), Y = v => +(464 - v * 6.4).toFixed(1), P = [[3, 33], [6, 36], [12, 41], [18, 47]], at = (m, k) => 33 + (m - 3) / 12 * k;
  return `<svg viewBox="0 0 760 540" role="img" aria-label="Line chart. His score on the rating scale rises from 33 in month 3 to 47 in month 18. The published average, 11.3 points a year, runs along the same line." font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#1A1A1A">
<text x="0" y="22" font-weight="700" fill="#0F2B4C" font-size="22">Rating scale, 0 to 100 points. Higher is worse</text>
${[0, 20, 40, 60].map(v => `<path d="M${X(0)} ${Y(v)}H${X(18)}" stroke="${v ? "#DCE2E8" : "#0F2B4C"}" stroke-width="2"/><text x="${X(0) - 12}" y="${Y(v) + 7}" text-anchor="end" fill="#525C68">${v}</text>`).join("")}
<g class="frag"><path d="M${X(3)} ${Y(33)}L${X(18)} ${Y(at(18, 22.3))}V${Y(at(18, .3))}Z" fill="#C9D2DC" opacity=".75"/><path d="M${X(3)} ${Y(33)}L${X(18)} ${Y(at(18, 11.3))}" stroke="#525C68" stroke-width="3" stroke-dasharray="9 7"/><text x="${X(18)}" y="${Y(25)}" text-anchor="end" fill="#525C68" font-weight="700">Gray: the average of 162 people,</text><text x="${X(18)}" y="${Y(25) + 28}" text-anchor="end" fill="#525C68">and one standard deviation to each side</text></g>
<path d="${P.map((p, i) => (i ? "L" : "M") + X(p[0]) + " " + Y(p[1])).join("")}" fill="none" stroke="#B81D24" stroke-width="4"/>${P.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="9" fill="#B81D24"/><text x="${X(p[0])}" y="${Y(p[1]) - 20}" text-anchor="middle" font-weight="700" font-size="26" fill="#961720">${p[1]}</text>`).join("")}
${[0, 3, 6, 12, 18].map(m => `<text x="${X(m)}" y="496" text-anchor="middle" fill="#525C68">${m}</text>`).join("")}<text x="${X(9)}" y="528" text-anchor="middle" fill="#525C68">months after his first visit</text></svg>`;
})();

const DATS = `<svg viewBox="0 0 660 566" role="img" aria-label="Three dopamine transporter scans, lettered a, b and c, cut to the two striata" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#1A1A1A">${["normal", "pd", "psp"].map((k, i) => `<svg x="0" y="${i * 190}" width="316" height="180" viewBox="330 470 826 470.5" preserveAspectRatio="xMidYMid slice"><image href="img/s_dat_${k}_z5.webp" width="1476" height="1746"/></svg><text x="14" y="${i * 190 + 30}" fill="#fff" font-weight="700" font-size="24">${"abc"[i]}</text>`).join("")}<text x="14" y="168" fill="#fff" font-size="20">R</text><text x="288" y="168" fill="#fff" font-size="20">L</text>
<g class="frag">${[["Healthy man, 68", "two bright commas"], ["Parkinson disease, early", ["one tail is lost first,", "on his left"]], ["Arthur", ["tails and heads both dim,", "on both sides"]]].map((q, i) => `<text x="336" y="${i * 190 + 72}" font-weight="700" fill="${i === 2 ? "#961720" : "#0F2B4C"}" font-size="24">${q[0]}</text>${[].concat(q[1]).map((l, j) => `<text x="336" y="${i * 190 + 102 + j * 27}">${l}</text>`).join("")}`).join("")}</g></svg>`;

CASEPACK({ id: "park", footer: "Consult · Movement clinic", recorded: "From his first visit to you, Day 0, 09:10 to 09:45. What changed later stands above, in the notes and in the flowsheets.",

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. This case is solved by watching: before every explanation you look, and you commit. Leave the path whenever the room wants to ask, examine or order something, then press → to come back.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the movement disorders team, and the page came in at nine. This case is solved by watching. So before every explanation you look first, and you commit."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 09:00", k: [["Levodopa", "1,000 mg a day"], ["Operation", "Day 37"]] } },
    say: "Arthur Mensah is 68 and taught mathematics for 35 years. He is treated for Parkinson disease, the tablets do nothing, and he keeps falling. A scan of his dopamine cells is abnormal. That seems to settle the diagnosis, and the operating room is booked. The panel on the right is yours. Write down what you think of, and rank it.",
    ask: "What would have to be true for this operation to help him?",
    consider: [
      "That he has Parkinson disease, and nothing else.",
      "That levodopa helps him, if only for an hour. The operation improves the signs that levodopa improves[@Bronstein2011].",
      "That he was given enough of it, for long enough.",
      "“Parkinson’s for three years” can mean three years of trouble or three years of a label. Ask which."
    ],
    faq: [
      ["How often is the label wrong?", "In 11 studies that checked it after death, the clinical diagnosis of Parkinson disease was right in 80.6% (95% credible interval 75.2 to 85.3%), and in 73.8% when it was made mainly by doctors who are not specialists for it[@Rizzo2016]."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: what he tells everyone",
    act: { hx: ["hx-why", "hx-falls", "hx-warning", "hx-side", "hx-tremor", "hx-voice", "hx-swallow", "hx-levo"] },
    say: "He goes down two or three times a month, with a clear head, while he turns, reaches up or gets up. His voice has become a growl, and water makes him cough. Neither side was worse at the start, and he has never trembled. Levodopa is the tablet that the brain turns into dopamine, and he says: “I have tried to be fair to it. One hour after, two hours after, I am the same man.” Nothing else he tells you changes the picture: bladder, sleep, mood and side effects are unremarkable.",
    ask: "What do you still want to know before you examine him?",
    consider: [
      "How he falls, and whether he puts his hands out. A trip, a faint and a lost reflex look different.",
      "What came first, and when.",
      "How the tablets were taken. A dose that was never swallowed has not failed."
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "History: what you have to ask for",
    act: { hx: ["hx-first", "hx-catch", "hx-chair", "hx-read", "hx-stairs", "hx-laugh", "hx-pharm", "hx-drive"] },
    say: "None of this was in the referral. Three years ago this month he stepped back off a curb, and then he was looking at the sky. Out of a chair he goes “like a rocket”. He loses the next line when he reads, and dreads the stairs going down. He laughed out loud at a funeral. The pharmacist confirms every fill of levodopa, and knows of a sleep aid that is on no list. Also there if you ask: four ruined ties, quiet nights, and a man who no longer starts anything by himself.",
    ask: "Put the three years in order. When was he last a healthy man?",
    consider: [
      "On the day of the curb. The label came 14 months later.",
      "“My Parkinson patients shuffle. My father charges.” Abena is a nurse, and she has been saying it for a year.",
      "The sleep aid is diphenhydramine, bought from the shelf. It clouds thinking and adds to falls. It ends today.",
      "So does driving. He goes only to church and to the library, and he has taken the mirror off in the garage twice."
    ],
    faq: [
      ["Why did three new pairs of glasses not help?", "Glasses sharpen the picture. They do not move the eyes. The last pair had its reading part at the bottom, and that is where he cannot look."]
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: which fact speaks loudest?",
    say: "Four things about him, all true. Each could make you doubt the label, or comfort you. Which one speaks loudest?",
    ask: "Vote. Then say what you would expect of a man who has had Parkinson disease for three years.",
    consider: [
      "The percentages in the answers come from people whose diagnosis was checked under the microscope[@Fox2025].",
      "Everybody looks for tremor and a worse side. Their absence is weaker evidence than it feels."
    ]
  },
  {
    id: "p-falls", phase: 1, slide: "falls", t: 1.5, title: "When do people start to fall?", act: { hx: ["hx-count"] },
    say: "Five men set out on the day of their first symptom. One footprint is one month. The man on the top line has Parkinson disease. Click where you think his first fall will be.",
    ask: "After how many years does a man with Parkinson disease fall for the first time?",
    consider: [
      "After nine years, as a median[@Williams2006].",
      "Arthur’s first symptom was a fall. His line has no footprints before it."
    ],
    faq: [
      ["Does nobody with Parkinson disease fall early?", "Some do. Repeated falls within three years were found in 3.8% of 124 people with a proven diagnosis[@Fox2025]. An early fall is a reason to look again."]
    ]
  },
  {
    id: "p-oldnote", phase: 1, tab: "notes", t: 0.5, title: "The examination of 22 months ago",
    act: { note: "n-cneuro", hx: ["hx-oldneuro"] },
    say: "This is the note with which the label began. It was a careful visit: a still face, a soft voice, stiffness on both sides, small slow fingers. EOMI means that the eye movements were intact, and “akinetic-rigid” means slow and stiff, without a tremor.",
    ask: "Which two tests would you have wanted, and cannot find?",
    consider: [
      "Fast looks on command. The eyes followed a finger, and nothing else was asked of them.",
      "The pull test, one quick pull at the shoulders from behind: “deferred, room too small”.",
      "“A few falls, which he puts down to new shoes.” The first of them was 14 months old by then."
    ]
  },
  {
    id: "p-pairs", phase: 2, slide: "pairs", t: 1, title: "Skill: can you see an eye on its way?", act: { clock: { t: "Day 0, 09:25", k: [["Last tablet", "08:00"], ["Operation", "Day 37"]] } },
    say: "Before you examine him, learn the test on each other. Hold up two fingers, one above eye level and one below, and say “up”, “down” in an uneven rhythm. Do not let the eyes follow a moving finger: following uses a different system.",
    ask: "Can you see your partner’s eyes travel?",
    consider: [
      "No. You see them leave, and you see them land.",
      "A slowly moving finger hides a slow eye. Say a command instead.",
      "In older people the look up is often shorter. It is not slower.",
      "Alone? Stand in front of a mirror and look from one of your eyes to the other. You will not catch them moving: during a jump the brain hardly uses the picture[@Matin1974]."
    ]
  },
  {
    id: "p-watch", phase: 2, slide: "watch", t: 1, title: "Watch his eyes",
    say: "Now him. His face, his eyes at rest, left and right, up and down. Say nothing. Write down one word for each.",
    ask: "Steady or restless, fast or slow, all the way or not?"
  },
  {
    id: "p-q2", phase: 2, slide: "q2", t: 0.5, title: "Question 2: what is wrong with these eyes?",
    say: "Vote before you talk to your neighbor.",
    ask: "Vote. Then say which look gave it away.",
    consider: [
      "The note of 22 months ago was true: the finger moved, and the eyes followed."
    ]
  },
  {
    id: "p-eyes", phase: 2, tab: "exam", t: 0.5, title: "Examination: the eyes in words",
    act: { ex: ["ey-vsacc", "ey-fix", "ey-pursuit", "ey-hsacc", "ey-range", "ey-card", "cn-face", "ey-blink"] },
    say: "Now the chart says it in words. Sideways nearly normal. Down to about 70% of the way, slowly. Five small jumps in ten seconds while he looks at your nose. With the card at eye level he reads the line for 20/25, which is nearly perfect sight. In his lap he loses it. He blinks four times a minute. Pupils, lids and the backs of the eyes are normal.",
    ask: "Which complaints from the history do these eyes explain?",
    consider: [
      "The next line in a book, the near half of the plate, four ties, the stairs going down.",
      "He sees the lower half of the world. He cannot send his eyes there quickly."
    ]
  },
  {
    id: "p-looks", phase: 2, slide: "looks", t: 1.5, title: "The same looks, four times slower",
    say: "Here he is beside another man, who has Parkinson disease. The same commands, four times slower than life, with the position of the eyes drawn underneath.",
    ask: "Before the look down: will Arthur’s eyes jump, glide or stay?",
    consider: [
      "They glide, in three pieces, and need three times as long.",
      "Following a slow finger, the two men look alike for most of the way. That is how it was missed."
    ],
    faq: [
      ["Does Parkinson disease ever slow the looks down?", "Rarely. Slow or limited vertical looks were recorded in 6.8% of 146 people with a proven diagnosis[@Fox2025]. In the criteria for Parkinson disease, slowed looks down count as an absolute exclusion[@Postuma2015]."]
    ]
  },
  {
    id: "p-doll", phase: 2, slide: "doll", t: 1.5, title: "Question 3: where is the break?",
    act: { ex: ["ey-doll", "ey-okn"] },
    say: "His eyes will not go down. The nerve may be weak, its nucleus sick, or the order may never arrive. So hold his eyes on your nose and tip his head back, slowly, because the neck resists. There are two ways to move one eye, and you compare them.",
    ask: "Nerve, nucleus, or above? Choose in the figure, then see whether both red marks are reached.",
    consider: [
      "Above. The reflex from the balance organ uses the same nucleus and the same nerve, and it works.",
      "The order for fast looks up and down is made at the top of the midbrain, the upper end of the brainstem. Keep that place in mind for the scan.",
      "The striped strip in the chart asks for a dozen fast looks in ten seconds, without a word. His eyes ride up with the stripes, and the quick flicks back down are missing."
    ],
    faq: [
      ["What if the neck is too stiff to tip?", "Tilt the whole man back in his chair, or use the striped strip."]
    ]
  },
  {
    id: "p-three", phase: 2, slide: "three", t: 1.5, title: "Question 4: which one is Arthur?",
    say: "Three men and the same four tasks: stand up, walk, turn, and one pull from behind. One of them is Arthur. Choose before the last step, and remember the moment that decided it.",
    ask: "A, B or C?",
    consider: [
      "B is Arthur. The pull decides it: he takes no step, lifts no arm and goes over like a plank.",
      "A has Parkinson disease. He is bent, small and slow, and he saves himself with quick steps.",
      "C has normal pressure hydrocephalus, too much fluid in the brain. His feet hardly leave the floor."
    ],
    faq: [
      ["How do you do the pull test safely?", "Stand behind him with a wall at your back and both hands ready. Explain it, practice with a gentle pull, then pull once, quickly. One or two steps back is normal. Arthur fell on the practice pull, so the quick one was not done."]
    ]
  },
  {
    id: "p-gait", phase: 2, tab: "exam", t: 1, title: "Examination: trunk, tone and brakes",
    act: { ex: ["ga-chair", "ga-walk", "ga-turn", "ga-pull", "mo-neck", "mo-limbs", "ge-ortho", "ms-praxis"] },
    say: "The neck is stiff, 3 of 4, and held slightly back. The limbs are nearly loose, the same on both sides. After three minutes of standing his pressure is 134 over 80, against 138 over 82 lying. His hands copy everything you show them. Also normal: no tremor anywhere, a straight aim from finger to nose, feet that never stick, full strength and feeling.",
    ask: "Which of the normal findings helped you most?",
    consider: [
      "The blood pressure. A steep drop on standing would point to multiple system atrophy, a disease that also damages the nerves of pressure and bladder.",
      "Both hands know what to do. That speaks against corticobasal syndrome, which starts in one limb and makes it clumsy and strange.",
      "A dry bladder and feet that never stick speak against hydrocephalus."
    ]
  },
  {
    id: "p-hands", phase: 2, slide: "hands", t: 1, title: "Question 5: which hand has Parkinson disease?",
    act: { ex: ["mo-tap-r", "mo-tap-l", "mo-rapid", "mo-toes", "mo-write"] },
    say: "Fifteen seconds of finger taps, as wide and as fast as they can. Three hands, painted alike, so that the skin does not help you. Watch the hand first, then the line under it.",
    ask: "Vote: which hand has Parkinson disease?",
    consider: [
      "A small hand tempts you. The sign of Parkinson disease is the change from the first tap to the last.",
      "Asked for one big stretch, Arthur opens his hand to 9 cm. The muscle can. The order is small."
    ]
  },
  {
    id: "p-signs", phase: 2, slide: "signs", t: 1, title: "Hand, eye and trunk, side by side",
    say: "Put it together. Four diseases that can look like this, and Arthur, in three tests that need no machine. Predict every row before you see it.",
    ask: "In which rows does Arthur behave like Parkinson disease?",
    consider: [
      "In none. His taps do not fade, his looks down do not jump, his feet do not step.",
      "The other three share something with him: the falls, the stiffness, the wide walk. None of them has slow looks down."
    ],
    faq: [
      ["Can the looks be slow in the other three?", "In a study of 30 people with multiple system atrophy, clinically slow looks suggested another diagnosis[@Anderson2008]. In corticobasal syndrome they start late[@Armstrong2016]. Rarer diseases do slow them: Niemann-Pick disease type C[@Patterson2012], Whipple disease[@Louis1996] and the illness with IgLON5 antibodies[@Gaig2017]."],
      ["Are the taps measured or drawn?", "Drawn, after measurements. The opening shrank by 0.56 degrees with each tap in Parkinson disease and by 1.48 in multiple system atrophy. In a third disease it hardly shrank, by 0.12[@DjuricJovicic2016]."]
    ]
  },
  {
    id: "p-rare", phase: 2, slide: "rare", t: 0.5, title: "How strange is he for Parkinson disease?",
    say: "How strange is that for Parkinson disease? Somebody counted, in people whose diagnosis was checked after death. Arthur has the first four signs. The fifth, no answer to levodopa, you know only from a sentence in a referral. Nobody has measured it.",
    ask: "He has four of the five. May you multiply the percentages?",
    consider: [
      "No, and he would object at once. Signs of one illness come together, so they are not independent.",
      "For the fifth you need a number: his motor score before one dose of levodopa and after it."
    ]
  },
  {
    id: "p-engine", phase: 2, tab: "exam", t: 0.5, title: "What the findings did to the list", act: { ex: ["ms-moca", "ms-fluency", "ms-clap"], rp: "engine" },
    say: "Three findings are still missing. He scores 22 of 30 on the thinking test, finds five words with F in a minute, and asked for three claps he gives seven. Now look at the panel on the right. It has counted everything since you opened the chart, and it adds up groups of disease without a name. One group leads. If you have a name in mind, keep it to yourself for a while: the last name went into his chart after one visit and stayed for 22 months.",
    ask: "Which single finding did most for the group that leads?",
    consider: [
      "The slow look down. It costs ten seconds. On this path the leading group stood at 42% before the eyes and at 67% after them.",
      "Seven claps show a brake that fails. The sign occurs in several brain diseases[@Schonecker2019 @Luzzi2011], so it moves the list very little.",
      "The engine is a teaching model. It counts what you found. It does not know what you forgot to look for."
    ]
  },
  {
    id: "p-orders", phase: 2, tab: "orders", t: 1, title: "Sign the first orders",
    act: { ocat: "set:falls", clock: { t: "Day 0, 10:00", k: [["Falls in 3 months", "9"], ["Operation", "Day 37"]] } },
    say: "Ten o’clock. Six order sets lay claim to him. To pend an order is to write it without signing. “Pend the whole set” puts a set on the right, with its price at the 2026 Medicare rate. Nothing counts until you sign.",
    ask: "Pend at least two sets, compare the prices, and sign only what answers a question you have.",
    consider: [
      "New patient with falls: 16 orders for about $970. Each answers one question: pressure, tablets, midbrain, home, throat.",
      "The extended panel for dementia and movement disorders: 30 orders for about $14,100. Nothing in it changes what you do this week.",
      "The pre-operative set: about $4,570. Its last line is the operation.",
      "As-needed medicines: $6 for eight drugs, and six of them would harm him."
    ],
    faq: [
      ["Which drugs would harm him?", "Haloperidol, metoclopramide and prochlorperazine block the dopamine he has left. Diphenhydramine, meclizine and zolpidem cloud a man who already falls. He has taken diphenhydramine from the shelf for four months."]
    ]
  },
  {
    id: "p-surgeon", phase: 2, tab: "results", t: 0.5, title: "10:40: call the surgeon back",
    act: { rsel: "cons", ord: ["orthostatics", "moca", "c-pharm", "c-nsgy", "c-slp", "nur-fall", "nur-driving", "x-card"], stop: ["st-diphen"], clock: { t: "Day 0, 10:40", k: [["Operation", "on hold"], ["Car keys", "with Comfort"]] } },
    say: "You call before you write. The surgeon has had him on the list for two weeks, and there is a family that counts the days. He asks for a reason, and he is entitled to one.",
    ask: "You have one minute. Which fact do you give him first?",
    consider: [
      "Levodopa has never helped him, and the operation improves what levodopa improves[@Bronstein2011].",
      "Then the eyes and the pull test. “Nobody told me about the eyes, and I did not look.”",
      "He puts the date on hold until the tablets are tested and the scan is measured. That is fair."
    ],
    faq: [
      ["What did you tell Arthur today?", "“I doubt that this is Parkinson disease, and nobody should operate until we know.” He said: “Show your working.”"],
      ["What stops today?", "The sleep aid from the shelf, and driving. Levodopa goes on until it has been tested once with a score."]
    ]
  },
  {
    id: "p-q5", phase: 3, slide: "q5", t: 1, title: "Question 6: what does his dopamine scan prove?",
    act: { ord: ["cmp", "tsh", "b12", "vitd", "tx-vitd", "c-pt", "c-ot", "x-walker"], clock: { t: "Day 1", k: [["Operation", "on hold"], ["Vitamin D", "19 ng/mL, low"]] } },
    say: "Day 1. The blood tests are back: only vitamin D is low. Now the pictures, and first the one that settled everything. A tracer sticks to the endings of dopamine cells, and a camera shows how many are left. One of these men is healthy, one has Parkinson disease, one is Arthur.",
    ask: "Which is which? Then vote on what Arthur’s scan proves.",
    consider: [
      "a is healthy. In b the tail of one comma goes first. In c everything is dim, on both sides.",
      "On the way to the operating room, “consistent with” became “confirms”."
    ],
    faq: [
      ["When is the scan worth its price?", "When the question is whether dopamine cells are lost at all: essential tremor, a drug effect or a functional disorder on one side, a degenerative disease on the other. None of 47 people with proven Parkinson disease had a normal scan[@Fox2025]."]
    ]
  },
  {
    id: "p-ruler", phase: 3, slide: "ruler", t: 1.5, title: "Put a ruler on it",
    say: "The new MRI was ordered with a question: an exact midline slice, and please measure. The midbrain is the short stalk at the top of the brainstem, and the pons is the round belly below it. An eye can be fooled, and a ruler is free. Somebody comes forward and draws around the midbrain, and everybody else writes down a guess.",
    ask: "How many square millimeters is Arthur’s midbrain?",
    consider: [
      "62, about half of the healthy average.",
      "The old scan, measured for the first time: 66. The answer had been in the archive for 22 months."
    ],
    faq: [
      ["Is a small midbrain a proof?", "No. In a comparison of 391 patients and 73 healthy people it was the best single measure for one disease, and the ratio to the pons separated two others[@Moller2017]. It counts together with the eyes and the falls."]
    ]
  },
  {
    id: "p-mri", phase: 3, tab: "imaging", t: 1, title: "Now the rest of the scan",
    act: { ord: ["mri-brain-wo", "c-nrad"], viewer: { order: "mri-brain-wo", series: "t2", findings: false }, clock: { t: "Day 9, 14:20", k: [["Midbrain", "62 mm²"], ["22 months ago", "66 mm²"]] } },
    say: "A small midbrain is only half of the reading. Scroll through all of it and look for the reasons to think again: a stroke, a tumor, fluid that does not drain, a cross-shaped signal in the pons, a bright rim beside the putamen. The report stays folded until you have looked.",
    ask: "What else is there, and what is missing?",
    consider: [
      "The third ventricle is 12 mm wide. About 4 is usual. The furrows at the top of the brain are open, and so is the channel to the fourth ventricle, so this is not hydrocephalus.",
      "No cross, no rim: nothing speaks for multiple system atrophy.",
      "Open the report: every measured number stands beside its normal range. One study gives healthy people a midbrain of 118 mm² on average, another 126. His 62 is about half of either.",
      "The neuroradiologist measured all three scans again. “Next time send the question with the scan. I would rather measure than guess.”"
    ]
  },
  {
    id: "p-q6", phase: 3, slide: "q6", t: 1, title: "Question 7: a fair chance?",
    act: { hx: ["hx-levotime", "hx-levoside"] },
    say: "The referral says “not responding to levodopa”. Before you believe it, ask whether the drug ever had a chance. The chart above shows his doses, the one below his falls. He took every dose by the alarm on his telephone, half an hour before food, and the pharmacist confirms every fill. He was never sick from it, and it never made him move too much.",
    ask: "Vote. Did levodopa get a fair chance?",
    consider: [
      "Yes. Dose, time and the hour before food were all right, and the pharmacy has every fill on record.",
      "As the dose went up, the falls went up. That does not mean the drug caused them. It did not hold them back."
    ],
    faq: [
      ["Would he not need 1,500 mg?", "The benefit of levodopa is visible long before that. No visible effect of a high dose was recorded in 1.7% of 247 people with proven Parkinson disease[@Fox2025]."]
    ]
  },
  {
    id: "p-offon", phase: 3, tab: "results", t: 0.5, title: "One tablet, one morning, three numbers",
    act: { rsel: "bed", ord: ["levo-test"], clock: { t: "Day 14, 09:35", k: [["Before", "36"], ["After 60 min", "35"], ["After 90 min", "34"]] } },
    say: "Day 14, ten to eight, twelve hours without a tablet. The motor score of Parkinson disease runs from 0 to 132, and higher is worse. His is 36. He swallows one and a half tablets, 375 mg, half more than his usual dose. Comfort is asked to say when she sees a change, and nobody tells her when he took it.",
    ask: "Did he respond? Read the figure first, then open the report.",
    consider: [
      "No. Two points of 36 are 6%. A response is more than 30%: 25 points or less.",
      "“The same man,” says Comfort."
    ],
    faq: [
      ["How good is a single-dose test?", "It found 75% of people with established Parkinson disease (95% CI 64 to 85), with a specificity of 87% (77 to 97). It is no better than a long trial of tablets[@Clarke2000]."]
    ]
  },
  {
    id: "p-circuit", phase: 3, slide: "circuit", t: 1, title: "What levodopa can repair, and what it cannot",
    say: "The scan says dopamine is missing, and for five months we gave it back. So why does nothing change? Follow the order to move from the cortex through the deep nuclei.",
    ask: "When the dopamine comes back in Arthur, what will the movement trace do?",
    consider: [
      "Almost nothing. The messenger is there again. The stations that should turn it into standing, stepping and looking are sick themselves."
    ]
  },
  {
    id: "p-dispo", phase: 3, tab: "dispo", t: 1, title: "Day 17: is he cleared?",
    act: { clock: { t: "Day 17, 16:00", k: [["Levodopa test", "36 → 34"], ["Operation", "Day 37"]] } },
    say: "The stimulation conference has twenty minutes for him, and the room is still booked. The surgeon puts the question the way he put it on the page.",
    ask: "Is he cleared? Choose, and give the one reason that would convince a surgeon.",
    consider: [
      "Clear him: the operation helps what levodopa helps. In him that is 2 points of 36.",
      "More levodopa: he had five months at the full dose, and one supervised dose that moved the score by 6%.",
      "A lumbar drain: the third ventricle is wide, but his bladder is dry, his feet do not stick and the furrows at the top of his brain are open.",
      "Keep the date and wait for more tests: ask first which answer would change your mind. Here none would."
    ]
  },
  {
    id: "p-dbs", phase: 3, slide: "dbs", t: 0.5, title: "The entrance rules for the operation",
    act: { dispo: "no", ord: ["tx-ldopa-taper", "mbs", "nur-diet-dys"] },
    say: "In epilepsy surgeons operate because the drugs fail. In Parkinson disease they operate because the drug works, but not smoothly enough. The left column holds the entrance rules.",
    ask: "How many of the four does he meet?",
    consider: [
      "None. The operating room is released the same day.",
      "Two things are already under way: the tablets come down step by step from Day 15, and after the swallow study of Day 16 his drinks are thickened."
    ],
    faq: [
      ["What could it have cost him?", "A bleed with symptoms in about 2 of 100 such operations[@Zrinzo2012], and words: after stimulation of the subthalamic nucleus people lost more verbal fluency than on tablets[@WymanChick2016]. He has five F-words a minute."]
    ]
  },
  {
    id: "p-pet", phase: 4, slide: "pet", t: 1, title: "Two late tests",
    act: { ord: ["lp", "csf-cells", "csf-prot", "csf-glu", "csf-asyn", "pet-fdg-brain"], clock: { t: "Day 33", k: [["Operation", "canceled"], ["Levodopa", "500 mg a day"]] } },
    say: "A diagnosis is being reversed, so the conference asked for two supporting tests before it closes the file. The scan of Day 24 shows how much sugar each part of the brain burns: first a healthy man, then Arthur, then the difference. The spinal fluid was drawn on Day 21, and the answer came today, on Day 33. The laboratory looks in it for seeds: tiny wrongly folded copies of alpha-synuclein, the protein of Parkinson disease, that make other copies fold the same way.",
    ask: "Which two places burn less in Arthur?",
    consider: [
      "The midbrain and the inner side of the frontal lobes. The first moves his eyes and helps to catch him. The second starts things, and Comfort says he no longer starts anything by himself.",
      "No seeds in his fluid: that proves little. The test finds none in 12 of 100 people with Parkinson disease when all are counted, and in 22 of 100 of those who can still smell. Arthur can, so the second number is the one for him[@Siderowf2023]."
    ]
  },
  {
    id: "p-taper", phase: 4, tab: "exam", t: 1, title: "Day 50: has he lost anything?",
    act: { ex: ["d50-score", "d50-tone", "d50-turn", "d50-chair", "d50-eyes", "d50-gen"], clock: { t: "Day 50, 11:00", k: [["Levodopa", "250 mg a day"], ["Score, Day 14", "36"]] } },
    say: "Nobody stops a drug after two years without asking what it was hiding. One tablet less every two weeks, with a call before each step. On Day 49 Comfort rings: for two nights he has been slower to turn over in bed. He comes the next morning.",
    ask: "Back up, hold, or go on with the taper?",
    consider: [
      "Hold one week, then go on. The score is 36, as it was without any tablet, and on the couch he turns as he did on Day 0.",
      "If something is lost for more than three days, and the examination shows it, he goes back to the last dose.",
      "Comfort suspects the winter blanket. It went back into the cupboard, and he turned as always.",
      "He comes to the telephone himself: “So it was the wrong tablet for two years. I would like to hear the right question.”"
    ]
  },
  {
    id: "p-dx", phase: 5, slide: "dx", t: 1.5, title: "The name",
    act: { clock: { t: "Month 3, 14:00", k: [["Present", "all three"], ["Levodopa", "stopped"]] } },
    say: "Three months after the page the work is checked, and his daughter is in the room, as he wished. You may say the name now. Every word of it is something you have already seen.",
    ask: "Which two signs are enough for the diagnosis?",
    consider: [
      "Slow looks up and down, and repeated falls in the first three years. That is “probable”, the highest level before an autopsy[@Hoglinger2017].",
      "Radiologists call the thin midbrain on top of a normal pons the hummingbird. The sign is almost never wrong (specificity 99.5%) and often missing (sensitivity 51.6%)[@Mueller2018].",
      "It took him three years and three months. In one British cohort the final diagnosis took a median of 4.0 years, against 1.0 in Parkinson disease[@Swallow2023]."
    ],
    faq: [
      ["Could the MRI index have misled you?", "By itself, yes. In 30 people with hydrocephalus it was 15.2 (SD 3.2), almost as high as in 32 with this disease (17.0, SD 4.1), and 8.6 (SD 1.4) in 37 healthy people[@Ugga2020]. In 43 people with an autopsy it had a sensitivity of 83% and a specificity of 85%[@Grijalva2022]. His eyes and his falls carry the diagnosis. The ruler agrees with them."]
    ]
  },
  {
    id: "p-talk", phase: 5, slide: "talk", t: 1, title: "How to say it",
    say: "A quiet room, telephones off, fifty minutes. He had made his peace with another disease. These are the words that were used.",
    ask: "Read the first part aloud, as you would to him. Where would you stop and wait?",
    consider: [
      "After the name. Nobody spoke for about a minute.",
      "An apology without excuses. The first name was a reasonable guess, and it was wrong."
    ],
    faq: [
      ["Can he decide for himself?", "Yes. His MoCA is 22, he takes in what he is told, weighs it and repeats it back. The large decisions were taken twice, a week apart. Comfort speaks for him if he no longer can, and after her Abena."],
      ["Should he have been told on the first day?", "He was told what was known: this is probably not Parkinson disease, it is serious, and nobody should operate. On Day 14 he asked to hear the name when the work was checked, with his daughter there."]
    ]
  },
  {
    id: "p-number", phase: 5, slide: "number", t: 1.5, title: "The number, and the error on the number",
    say: "“Give me the number,” he says, “and then give me the error on the number.” He taught this for 35 years. Click where you think the middle of the line is.",
    ask: "After how many years has half of a hundred people died?",
    consider: [
      "What they agreed on: years, not months, and probably not ten."
    ]
  },
  {
    id: "p-family", phase: 5, tab: "notes", t: 0.5, title: "What each of the three asked for",
    act: { note: "n-family" },
    say: "Read how the conversation went on. He did the subtraction aloud. Abena asked for herself and for her daughter. Comfort asked last.",
    ask: "What does each of them want?",
    consider: [
      "Arthur: his Saturdays, his wife’s back, and to be asked while he can still answer.",
      "Comfort: sleep, and somebody else to catch him two mornings a week.",
      "Abena: to know whether it runs in the family. It almost never does."
    ]
  },
  {
    id: "p-protein", phase: 5, slide: "protein", t: 1, title: "Two diseases, two places to start",
    act: { hx: ["hx-smell", "hx-rbd"] },
    say: "Abena is a nurse, and she wants to know why. Two diseases, two proteins, two starting points. That explains what he has, and also what he does not have. The pallidum and the striatum on the slide are deep nuclei: the striatum is where dopamine arrives, and the pallidum hands its answer on.",
    ask: "Why can Arthur still smell the onions?",
    consider: [
      "Because his protein, tau, does not begin in the smell bulb. In Parkinson disease the bulb is among the first places, years before the tremor."
    ],
    faq: [
      ["Is it inherited?", "Almost never. A common variant near the tau gene is found more often in people with this disease, and most people who carry it never fall ill[@Williams2005]. Nobody else in his family is affected, so no test is advised."]
    ]
  },
  {
    id: "p-q7", phase: 5, slide: "q7", t: 1, title: "Question 8: what helps him now?",
    say: "No drug slows the disease. That is the sentence after which many people stop listening, doctors included. All four bundles could come from a careful doctor. Three of them hold something that will make him fall.",
    ask: "Vote. Which bundle do you write for Arthur, and which line would you strike from the others?",
    consider: [
      "The one that fits his own list: he falls, he chokes, he weeps at advertisements, and he wants his Saturdays.",
      "Donepezil was tested in 21 people with this disease. Memory gained a little, and daily life and walking got worse[@Litvan2001]."
    ]
  },
  {
    id: "p-amant", phase: 5, tab: "mar", t: 1, title: "Three in the morning, Day 148",
    act: { ord: ["tx-dxm-quin", "tx-tears", "x-voice"], clock: { t: "Day 148, 03:00", k: [["Calling", "Comfort"]] } },
    say: "The night line rings. Arthur is up and dressed, with his tie on, and looks for his lesson plans, because he believes that his class is waiting. He has no fever, and he has not fallen. It is the first night like this. His medicines are on the screen, each with its dates.",
    ask: "Which drug do you stop, and how do you know?",
    consider: [
      "Amantadine. It came last, the dose was doubled two weeks ago, and it has not helped his walking.",
      "It blocks the NMDA receptor, and so does the dextromethorphan in his capsule. The two add up.",
      "The team wrote both prescriptions. It said so to him and to Comfort, and it stands in the note of month 18."
    ],
    faq: [
      ["Why was amantadine tried at all?", "Because everybody wants something for the walking. In an old chart review 6 of 14 people with his disease had some improvement on it, and there is no controlled trial[@Rajput1997]. A drug tried on such evidence needs an end date from the first day."]
    ]
  },
  {
    id: "p-care", phase: 5, slide: "care", t: 0.5, title: "What was done, and what it did",
    act: { ord: ["tx-amant", "c-pall", "x-glasses"], stop: ["st-amant"] },
    say: "Amantadine is out, and three days later he is clear. Now read the table from right to left: first what changed for him, then how good the evidence is.",
    ask: "Which line would you have forgotten?",
    consider: [
      "Most people forget the eyes: a book stand, the plate on a box, single-vision reading glasses.",
      "Pseudobulbar affect is the name for tears and laughter that do not fit the feeling. He is not sad while it lasts, so nobody should treat it as a depression.",
      "Swallowing did not get well. He coughs less, and in month 15 he had a pneumonia all the same."
    ],
    faq: [
      ["Is there a trial for him?", "A platform trial that tests more than one drug enrolled its first participant in August 2026, for people within five years of the first symptom[@PTP2026]. He qualified on paper and declined: two and a half hours each way every month, with Comfort at the wheel."]
    ]
  },
  {
    id: "p-year", phase: 5, slide: "year", t: 0.5, title: "Fifteen months on one page",
    act: { clock: { t: "Day 549, month 18", k: [["Rating scale", "33 → 47"], ["Weight", "73 → 65 kg"]] } },
    say: "The rating scale for his disease has 28 items and 100 points, and higher is worse. The dots are his. Before the gray line appears, guess how steep the average is.",
    ask: "Is he getting worse faster than others?",
    consider: [
      "No. He gained 14 points in 15 months, about 11 a year. In 162 people the average was 11.3 a year, with a standard deviation of 11.0[@Golbe2007].",
      "He falls less because he stands less, and because somebody is there."
    ]
  },
  {
    id: "p-q8", phase: 5, slide: "q8", t: 1, title: "Question 9: the feeding tube",
    act: { clock: { t: "Day 549, month 18", k: [["Weight", "65 kg"], ["A meal", "one hour"]] } },
    say: "Thin liquids now reach his lungs without a cough, and a meal takes an hour. You tell him about a study in which people with a tube lived longer. He spells his answer on the letter board, held at eye level.",
    ask: "Vote. What does the study show?",
    consider: [
      "To get one, you must be alive and fit enough when it is offered. That alone makes the group look better."
    ],
    faq: [
      ["Does a tube prevent pneumonia?", "It did not in that study: 0.76 against 0.68 admissions a year, rate ratio 1.41 (95% CI 0.74 to 2.68)[@Ruttle2026]. Saliva still goes the wrong way."]
    ]
  },
  {
    id: "p-miss", phase: 5, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five sentences from his chart, or from the next one. Each sounded reasonable when it was written.",
    ask: "Which of them have you written yourself?"
  },
  {
    id: "p-debrief", phase: 5, tab: "debrief", t: 0.5, title: "What you did today",
    say: "This page compares your session with the team and with the careful pathway: the questions you never asked, the signs you skipped, the warnings you met.",
    ask: "Which maneuver will you add to your own examination?"
  },
  {
    id: "p-cost", phase: 5, slide: "cost", t: 0.5, title: "What it cost",
    say: "From the top: what the team spent, what you ordered, and a careful pathway. Medicare rates of 2026.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "The examination that turned the case takes eight minutes and is not on any bill."
    ]
  },
  {
    id: "p-take", phase: 5, slide: "take", t: 1, title: "Three things to keep",
    say: "He still does algebra with Efua on Saturdays. She reads the problem aloud, he does it in his head and spells the answer. She had 96 in the last test. He wants to know what happened to the other four.",
    ask: "What will you do differently with the next man who falls?"
  },
  {
    id: "p-q9", phase: 5, slide: "q9", t: 0.5, title: "Question 10: the last patient",
    say: "One more, from the same waiting room. A woman of 64 whose right hand trembles in her lap. She has not smelled coffee for six years, she shouts and kicks in her dreams, and levodopa, 300 mg a day, helps her clearly.",
    ask: "Vote. When do you send her for stimulation?",
    consider: [
      "Not when levodopa fails. Arthur was sent for that reason, and it was a reason against the operation."
    ]
  },
  {
    id: "p-quiz", phase: 5, slide: "quiz", t: 7.5, title: "Team quiz",
    say: "Fifteen questions, half a minute each. One finger for A, two for B, three for C, four for D."
  }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Movement clinic", title: "Before the operation",
    html: `<div class="cover-l"><p class="lede">A movement clinic consult, worked through together.</p>
<blockquote class="pull">“68M with Parkinson’s for three years, not responding to levodopa 1000 mg a day, several falls. DaT scan abnormal, confirms PD. Referred for DBS evaluation. Please clear him neurologically.”<cite>Functional neurosurgery, 09:00</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a man of 68 with short gray hair"></figure></div>`,
    notes: "About 41 minutes of case and teaching, then a team quiz of 8 minutes. DaT scan: a picture of the dopamine cell endings. DBS: deep brain stimulation. Do not name the illness before the slide “The name”. The lesson is watching: let the room look and commit before every explanation."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the movement disorders team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Examine by watching</h4><p>Eyes, hands and trunk, in eight minutes, without a machine.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Give levodopa a fair trial</h4><p>Dose, time, and a number before and after.</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Ask a scan the right question</h4><p>What it can answer, and what a ruler adds.</p></div></div></div>
<div class="sep"><h4 class="lab">How it works</h4><p>The chart is live: ask, examine, order.</p><p>You look and vote before every explanation. Fingers against your chest: one for A, two for B.</p></div></div>`,
    notes: "No cold calling. Take answers from the room as a whole."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "Which fact speaks loudest against Parkinson disease?",
    html: `<div class="cols2 even"><div><h4 class="lab">What you have heard</h4><ol class="tline"><li><b>3 years ago</b>Falls backward off a curb</li><li><b>2½ years</b>Voice, and food on his tie</li><li><b>22 months</b>“Parkinson’s disease”</li><li><b>5 months</b>Levodopa 1,000 mg a day</li><li class="now"><b>Today</b>No better, 38 falls</li></ol>
<p class="cap frag">Percentages: people with Parkinson disease, proven after death[@Fox2025].</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>He has never had a tremor<small>32 of 100 with Parkinson disease have none at rest.</small></span></li>
<li class="opt ok"><b>B</b><span>The first thing that went wrong was a fall</span></li>
<li class="opt"><b>C</b><span>Both sides were the same from the start<small>Unusual, but true of 18 in 100.</small></span></li>
<li class="opt"><b>D</b><span>A quiet voice and small handwriting<small>That is what Parkinson disease looks like.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Repeated falls within three years: 4 of 100. He had three in the first year.</div></div></div>`,
    notes: "All four facts are true. No answer to a high dose of levodopa is rarer still, but first we have to know whether he had a fair trial. That is Question 7."
  },
  {
    id: "falls", kicker: "When do people start to fall?", title: "In Parkinson disease, when does the first fall come?",
    html: `<div data-anim="park-falls"></div>`,
    notes: "Click on the top line to place the room’s guess. The look-alikes A, B and C get their names later: A and C are two forms of one disease, B is multiple system atrophy. Medians, no intervals in the paper."
  },
  {
    id: "pairs", kicker: "Try it yourself · half a minute each", title: "Can you see an eye on its way?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "face", person: "vertigo", eyes: "none", tests: ["vertical"], real: true, caps: { vertical: "“Up. Down.” A healthy pair of eyes, at real speed." } })}'></div>
<div class="sep side"><h4 class="lab">In pairs</h4><ol class="chk"><li><b>Two fingers,</b> one above eye level, one below, at arm’s length.</li><li><b>Say “up”, “down”.</b> Quick and uneven. The head stays still.</li><li><b>Watch one eye.</b> Where does it start, where does it land?</li></ol>
<div class="strip frag"><b>You never see it travel.</b> A look takes under 3 thousandths of a second for each degree[@Baloh1975]. If you can watch an eye move, it is slow.</div></div></div>`,
    notes: "Keep it to a minute. A command, never a finger to follow."
  },
  {
    id: "watch", kicker: "Now him", title: "Watch his eyes, and say nothing yet",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "face", person: "park", blink: 4, stare: true, surprise: true, eyes: EYES, tests: ["ahead", "horizontal", "vertical"], auto: true, caps: { rest: "Look at his face for ten seconds.", vertical: "“Up. Down.” One word for what you see." } })}'></div>
<div class="sep side"><h4 class="lab">What to look at</h4><ol class="chk"><li data-cur="0"><b>The face.</b> Forehead, lids, blinks.</li><li data-cur="1"><b>At rest.</b> He looks at your nose. Are the eyes still?</li><li data-cur="2"><b>Left, right.</b> Do both arrive together?</li><li data-cur="3"><b>Up, down.</b> Does anything change?</li></ol>
<div class="strip frag">Write down one word for each. Then vote.</div></div></div>`,
    notes: "Silence. Thirty seconds for each step. Slow motion first, then the button “Real speed”."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "What is wrong with these eyes?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="eyes" data-opts='${J({ lesion: Object.assign({ name: "His eyes", desc: "Two eyes looking up and down." }, EYES), gaze: "updown" })}'></div><figcaption>Arthur, looking up and down on command.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Nothing. They move in every direction<small>So said the note of 22 months ago: “EOMI, follows finger”.</small></span></li>
<li class="opt ok"><b>B</b><span>The look down is slow, and stops short</span></li>
<li class="opt"><b>C</b><span>One eye lags behind the other<small>They arrive together, sideways and down.</small></span></li>
<li class="opt"><b>D</b><span>They shoot past the target and come back<small>That points to the cerebellum. His fall short.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Sideways his eyes jump. Down they travel, and you can watch them do it.</div></div></div>`,
    notes: "The small paired jumps at rest are real as well (square-wave jerks). They occur in many diseases, so they decide nothing."
  },
  {
    id: "looks", spoil: 1, kicker: "The same looks, four times slower", title: "A slow finger hides a slow eye",
    html: `<div data-anim="park-looks"></div>`,
    notes: "Step 2 asks for a prediction. The last step shows how a slow finger hides a slow eye."
  },
  {
    id: "doll", kicker: "Question 3 · choose in the figure", title: "The nerve, the nucleus, or above?",
    html: `<div data-anim="park-doll"></div>`,
    notes: "Let the room choose at step 3 and run both tests for each break. The generator is the riMLF; the name is not needed. In the criteria, a limited gaze that the reflex overcomes is what the word in the diagnosis means."
  },
  {
    id: "three", kicker: "Question 4 · choose in the figure", title: "One of these three men is Arthur",
    html: `<div data-anim="park-three"></div>`,
    notes: "Each arrow plays one task for all three. Repeat a task with its button. Choose before the last step. If there is room, somebody stands up with arms crossed: normal people bend forward first."
  },
  {
    id: "hands", spoil: 1, kicker: "Question 5 · vote with your fingers", title: "Which of these hands has Parkinson disease?",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='${J({ scene: "hand", hands: [{ person: "park", pattern: "parkinson", label: "A", name: "Parkinson disease" }, { person: "park", pattern: { base: "psp", name: "Arthur" }, label: "B" }, { person: "park", pattern: "normal", label: "C", name: "Healthy" }] })}'></div>
<div class="sep side"><ol class="mcq" data-shown-at="0">
<li class="opt ok"><b>A</b><span>Hand A</span></li>
<li class="opt"><b>B</b><span>Hand B<small>The smallest. But the last tap is as good as the first.</small></span></li>
<li class="opt"><b>C</b><span>Hand C<small>Wide and even to the end.</small></span></li>
<li class="opt"><b>D</b><span>None. Taps cannot tell<small>They can, if you wait fifteen seconds.</small></span></li></ol>
<div class="strip frag" data-at="1"><b>A.</b> It slows, halts and fades. Without that fading the criteria do not call it Parkinson disease[@Postuma2015].</div></div></div>`,
    notes: "Three taps are not enough: the difference grows with time. Fading, or decrement, is part of the definition of bradykinesia."
  },
  {
    id: "signs", spoil: 1, kicker: "Hand, eye and trunk", title: "Four look-alikes and Arthur, in three tests",
    html: `<div data-anim="park-signs"></div><p class="credit">Drawn after descriptions and measurements[@DjuricJovicic2016 @Anderson2008 @Armstrong2016 @Krauss1997 @Hanson2024 @Wenning2022 @Wenning1998]. Not recordings.</p>`,
    notes: "Ask for a prediction before each row. Slow hands: found in 55% of 118 people with hydrocephalus. Corticobasal syndrome: one clumsy limb at the start in half of 14 proven cases, poor balance in 45% after three years. Multiple system atrophy: unsteady within three years in 27 to 45%."
  },
  {
    id: "rare", spoil: 1, kicker: "How strange is he?", title: "Which of these signs is truly rare in Parkinson disease?",
    html: `<div class="chart tall" data-chart="rare" style="max-width:1240px"></div><p class="cap">People with proven Parkinson disease who had the sign, and how many were studied[@Fox2025]. Thin lines: lowest to highest study.</p>
<div class="cols2 even" style="margin-top:26px"><div class="nb"><span class="n">01</span><div><h4>What everybody looks for</h4><p>A tremor, and one side that is worse. Without them you still know little.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>What nobody had looked for</h4><p>Fast looks, the first fall, and a number after levodopa. He has the first four signs. The fifth is a sentence in a referral.</p></div></div></div>`,
    notes: "The last bar anticipates Question 7: whether he had a fair trial. The study pooled published series; the share of slow looks does not separate up from down."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 6 · the scan that “confirms”", title: "What does Arthur’s dopamine scan prove?",
    html: `<div class="cols2 even"><figure class="fig">${DATS}</figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Parkinson disease. The report says so<small>It says “consistent with”. Other diseases look the same[@Kaasinen2019].</small></span></li>
<li class="opt ok"><b>B</b><span>He has lost endings of dopamine cells</span></li>
<li class="opt"><b>C</b><span>Levodopa must work, if the dose is right<small>It shows the sender. It says nothing about the receiver.</small></span></li>
<li class="opt"><b>D</b><span>He needs no other picture of the brain<small>It cannot show a stroke, wide ventricles or a thin midbrain.</small></span></li></ol>
<div class="strip frag"><b>B.</b> The label says it: the scan “was not designed to distinguish among the conditions”[@LabelDaTscan2026].</div>
<div class="strip c frag">About $3,440[@Noridian2026 @CMSPFS2026], for an answer to a question nobody had.</div></div></div>`,
    notes: "The letters come first: which scan is Arthur’s? Uptake is computed on real brain anatomy for this case. Same scale for all three."
  },
  {
    id: "ruler", kicker: "Day 9 · the MRI", title: "Put a ruler on the midbrain",
    html: `<div data-anim="park-ruler"></div>`,
    notes: "From step 2 on you can draw on the scan with the mouse; choose midbrain or pons with the buttons. The area appears in the table. The published means come from 31 healthy people, 23 with Parkinson disease, 25 with multiple system atrophy and 21 with look-alike C; the source stands on the backup slide about the index. Real brain; the midbrain was reshaped for this case."
  },
  {
    id: "q6", spoil: 1, kicker: "Question 7 · vote with your fingers", title: "Did levodopa get a fair chance?",
    html: `<div class="cols2 even"><figure class="fig">${DOSE}</figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>No, the dose was too low<small>1,000 mg a day is the yardstick, and he reached it.</small></span></li>
<li class="opt"><b>B</b><span>No, five months are too short<small>One month at that dose is enough.</small></span></li>
<li class="opt"><b>C</b><span>No, food got in the way<small>Half an hour before meals, by the alarm on his telephone.</small></span></li>
<li class="opt ok"><b>D</b><span>Yes, and it did nothing</span></li></ol>
<div class="strip frag"><b>D.</b> In proven Parkinson disease, a high dose had no visible effect in 2 of 100[@Fox2025].</div>
<div class="strip c frag">What is missing is a number: before and after one dose.</div></div></div>`,
    notes: "The yardstick is in the criteria cited on the slide “The name”: at least 1,000 mg a day, if tolerated, for at least a month. The falls rose with the dose because the disease went on, not because of the drug."
  },
  {
    id: "circuit", spoil: 1, kicker: "The circuit that moves you", title: "What can levodopa repair?",
    html: `<div data-anim="basalganglia" data-opts='${J({ h: 540, steps: [
      { labels: ["n-ctx", "n-gpi", "c-caud", "c-put", "c-stn", "c-sn"], cap: "The cortex plans a movement. The inner pallidum is the brake, and dopamine from the substantia nigra loosens it. Look at the trace at the top left: this is a healthy movement." },
      { dopamine: 0.2, damage: "nigra", clear: true, labels: ["n-sn", { p: "c-sn", t: "Substantia nigra", s: "cells lost" }, "n-gpi"], cap: "Parkinson disease: the dopamine cells are lost. The brake stays on, and the movement comes out slow and small." },
      { dopamine: 0.95, damage: "nigra", clear: true, labels: ["n-gpi", { p: "c-put", t: "Putamen", s: "dopamine is back" }], cap: "Levodopa brings the messenger back. The other stations are healthy, so the circuit works again." },
      { dopamine: 0.2, damage: "midbrain", clear: true, labels: ["n-sn", { p: "c-stem", t: "Midbrain", s: "sick as a whole" }], cap: "Arthur has lost the same cells, so his dopamine scan is dark as well. But the disease also sits around them, in the midbrain. <b>We give levodopa. What will the trace do?</b>" },
      { dopamine: 0.95, damage: "midbrain", clear: true, labels: ["n-gpi", { p: "c-put", t: "Putamen", s: "dopamine is back" }, { p: "c-stem", t: "Midbrain", s: "still sick" }], cap: "The dopamine is back, and the trace hardly changes. The parts that turn the signal into standing, stepping and looking down are sick themselves." },
      { dopamine: 0.2, damage: "midbrain", electrode: true, clear: true, labels: ["electrode", { p: "c-stem", t: "Midbrain", s: "still sick" }], cap: "An electrode quiets the subthalamic nucleus. That helps where levodopa helps. It does not repair a midbrain." }] })}'></div>`,
    notes: "A teaching model with two pathways, not a measurement. Let the room answer at step 4 before you go on."
  },
  {
    id: "dbs", spoil: 1, kicker: "Day 17 · the conference", title: "The operation improves what the tablets improve",
    html: `<table class="bt"><colgroup><col style="width:52%"><col></colgroup>
<thead><tr><th>A good candidate[@Bronstein2011]</th><th>Arthur</th></tr></thead><tbody>
<tr><td>Has Parkinson disease</td><td><span class="frag" data-at="1">No longer likely</span></td></tr>
<tr><td>Is clearly better on levodopa</td><td><span class="frag" data-at="1">36 points before, 34 after: 6%</span></td></tr>
<tr><td>Suffers from swings, stubborn tremor or side effects</td><td><span class="frag" data-at="2">None of the three</span></td></tr>
<tr><td>Has no active trouble with thinking or mood</td><td><span class="frag" data-at="2">MoCA 22 of 30, five F-words in a minute</span></td></tr></tbody></table>
<div class="strip frag" data-at="3"><b>None of four.</b> And in other parkinsonisms? A review of 25 studies found 66 such patients and does not support the operation[@Artusi2022].</div>
<div class="strip c frag" data-at="4">Of 41 people sent on after a failed operation, 5 had never had an adequate trial of medicines[@Okun2005].</div>`,
    notes: "Give the reason in the surgeon’s own terms. The surgeon did nothing wrong: the referral said Parkinson disease."
  },
  {
    id: "pet", spoil: 1, kicker: "Days 21 to 33 · sugar scan and spinal fluid", title: "Two more tests agreed, and decided nothing",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='${J({ study: "pet", series: "pet_ref", plane: "sag", world: [-3, -27, -14], height: 540, cap: "A healthy man of his age, cut down the middle. Bright: burns much sugar", steps: [{ series: "pet", cap: "Arthur, the same slice" }, { series: "pet_z", cap: "Where Arthur burns less than a healthy man, laid over his MRI" }] })}'></div>
<div class="sep side"><ol class="chk"><li data-cur="0"><b>Healthy.</b> The whole ribbon of cortex is bright.</li><li data-cur="1"><b>Arthur.</b> Can you see it without help?</li><li class="frag" data-at="2"><b>The difference.</b> The midbrain and the inner frontal lobes.</li></ol>
<div class="strip frag"><b>Spinal fluid:</b> no seeds of alpha-synuclein. That fits another disease and proves nothing. The test misses 12 of 100 people with Parkinson disease, and 22 of 100 of those who can still smell, as he can[@Siderowf2023].</div>
<div class="strip c frag">Together about $2,130. No decision changed.</div></div></div>`,
    notes: "The conference asked for both because a diagnosis was being reversed. Fair, and not necessary. Computed scan on real anatomy. Read by computer, such patterns told Parkinson disease from its look-alikes with a sensitivity of 84% (95% CI 79 to 88) and a specificity of 96% (91 to 98)[@Papathoma2022]."
  },
  {
    id: "dx", spoil: 2, kicker: "Month 3 · the name", title: "Progressive supranuclear palsy",
    html: `<div class="cols2 w-3d"><div data-anim="brain3d" data-opts='${J({ alt: "A glass brain with the brainstem, then the brainstem alone. The midbrain, at its top, becomes thinner.", rl: false, aspect: 1.18, show: { brain: { glass: 1 }, pons: { glass: 0, color: "g1" }, medulla: { glass: 0, color: "g1" }, midbrain: { glass: 0, color: "g2" } }, camera: { az: 70, el: 6, zoom: 1 }, steps: [
      { show: { brain: { a: 0 } }, camera: { az: 70, el: 8, at: [-2, -30, 2], zoom: 2.6 }, labels: [{ text: "Midbrain", at: [8, -26, 20], side: "right" }, { text: "Pons", at: [9, -22, 8], side: "right" }, { text: "Medulla", at: [6, -36, -14], side: "right" }] },
      { show: { midbrain: { morph: 1, color: "crimson" } }, labels: [{ text: "Midbrain: thinned", at: [8, -26, 20], side: "right" }, { text: "Pons: as before", at: [9, -22, 8], side: "right" }] }] })}'></div>
<div class="sep"><p class="leadin">You have seen every word of it.</p>
<ol class="reg"><li data-lit="1"><b>Progressive</b><span>3 falls in the first year, then 9, then 26</span></li><li data-lit="1"><b>Supranuclear</b><span>above the nucleus: on command 70%, with the head tipped 100%</span></li><li data-lit="1"><b>Palsy</b><span>fast looks down are slow</span></li></ol>
<div class="strip frag"><b>Enough for “probable”:</b> slow fast looks up and down, plus repeated falls in the first three years[@Hoglinger2017]. His form is called Richardson syndrome.</div>
<div class="strip c frag">One small place moves the eyes, holds the dopamine cells and helps to catch you when you tip.</div></div></div>`,
    notes: "PSP for short. Radiologists call the thin midbrain on the normal pons the hummingbird: show it again on the ruler slide. The criteria ask for a look that is slow enough for you to see the eye move."
  },
  {
    id: "talk", spoil: 2, kicker: "At the bedside · Month 3", title: "“That is one illness, not four”",
    html: `<div class="cols2 wide-l"><div class="talk"><p>“The illness is called progressive supranuclear palsy, PSP for short. It is not Parkinson disease, although in the beginning it can look like it.”</p>
<p class="frag">“A protein builds up in small groups of nerve cells at the top of the brainstem. Those cells catch you when you tip backward, and they send your eyes down. That is why you fall, and why you cannot find the next line.”</p>
<p class="frag">“The falls, the glasses, the voice, the laughing at the funeral: that is one illness, not four. Nothing you did caused it.”</p>
<p class="frag">“The first name was wrong, and I am sorry you carried it for 22 months. You do not have to make peace with this one today.”</p></div>
<div class="sep"><h4 class="lab">What each part does</h4><ol class="chk"><li><b>The name,</b> once, clearly. Then silence.</li><li><b>His own words,</b> explained: the line, the curb.</li><li><b>One cause</b> for everything, and no blame.</li><li><b>An apology</b> without excuses.</li></ol></div></div>`,
    notes: "Two people read it to each other. He said: “I had made my peace with the other one.” Next steps on the same day: one page in large print, a call after two days, a visit after four weeks."
  },
  {
    id: "number", spoil: 2, kicker: "“Give me the number”", title: "“And then give me the error on the number”",
    html: `<div data-anim="park-number"></div>`,
    notes: "Click on the axis for the room’s guess. Only the median and the two quartiles are published, so the people inside each group stand where there is room, not where they died."
  },
  {
    id: "protein", spoil: 2, kicker: "Why he can smell the onions", title: "Two proteins, two places to start",
    html: `<div class="cols2 w-fig"><div data-anim="brain3d" data-opts='${J({ alt: "A glass brain with the places that each of two diseases reaches first.", rl: false, aspect: 1.65, show: { brain: { glass: 1 }, brainstem: { glass: 0.5, color: "g1" } }, camera: { az: 62, el: 6, zoom: 1.02, pan: [-0.16, 0] }, steps: [
      { lesions: [{ id: "ob1", at: [3.5, 30, 4], r: [2.8, 8, 2.8], color: "blue" }, { id: "ob2", at: [-8.7, 30, 4], r: [2.8, 8, 2.8], color: "blue" }, { id: "dmv", at: [-2.6, -45, -12], r: [4, 3.4, 7], color: "blue" }], labels: [{ text: "Smell bulbs", at: "ob1", side: "right" }, { text: "Vagus nucleus", at: "dmv", side: "right" }] },
      { "+lesions": [{ id: "sn1", at: [5.5, -23, 15], r: [4, 7, 4], color: "blue" }, { id: "sn2", at: [-10.7, -23, 15], r: [4, 7, 4], color: "blue" }], "+labels": [{ text: "Dopamine cells: later", at: "sn1", side: "right" }] },
      { lesions: [{ region: "nigra" }, { region: "stn" }, { region: "pallidum" }], labels: [{ text: "Dopamine cells", at: "nigra", side: "right" }, { text: "Pallidum", at: "pallidum_r", side: "right" }] },
      { "+lesions": [{ region: "caudate" }, { region: "putamen" }], paint: [{ r: "superiorfrontal", color: "crimson", a: 0.35 }], labels: [{ text: "Frontal lobes: last", at: "superiorfrontal_r", side: "right" }, { text: "Striatum", at: "putamen_r", side: "right" }] }] })}'></div>
<div class="sep"><p class="leadin">From upstairs he can tell when the onions burn. Why?</p><div class="nb frag" data-at="1"><span class="n">01</span><div><h4>Parkinson disease</h4><p>Alpha-synuclein starts in the smell bulbs and low in the brainstem, and reaches the dopamine cells later[@Braak2017].</p></div></div>
<div class="nb frag" data-at="3"><span class="n">02</span><div><h4>Arthur</h4><p>Tau starts in the dopamine cells, the subthalamic nucleus and the pallidum, then moves to the striatum and the frontal lobes[@Kovacs2020].</p></div></div>
<div class="strip frag">His quiet nights were a clue as well: “Forty-two years in the same bed, and he has never once hit me.”</div></div></div>`,
    notes: "Tau is a protein that holds the inner skeleton of nerve cells together. In 206 brains the tau disease followed this order."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 8 · vote with your fingers", title: "Which bundle helps Arthur now?",
    html: `<div class="cols2 even"><div><h4 class="lab">What bothers him, Month 3</h4><ul class="plain"><li>Six falls in three months</li><li>Water goes down the wrong way, without a cough</li><li>He weeps at advertisements, every day</li><li>Page, plate and stairs lie where he cannot look</li><li>His neck is stiff. His nights are quiet</li></ul></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>A rollator with a seat, big-step training, thicker drinks<small>Four free wheels roll away from a man who leans back.</small></span></li>
<li class="opt"><b>B</b><span>A heavy walker, thicker drinks, donepezil for his memory<small>Donepezil made walking and daily life worse[@Litvan2001].</small></span></li>
<li class="opt ok"><b>C</b><span>A heavy walker, chin down to swallow, a capsule against the tears</span></li>
<li class="opt"><b>D</b><span>A heavy walker, baclofen for the neck, clonazepam for the nights<small>Both make a man who falls drowsy, and his nights need nothing.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Start from his list, and leave out what makes him fall.</div></div></div>`,
    notes: "Ask which bundle they have seen written in real charts."
  },
  {
    id: "care", spoil: 2, kicker: "What was done", title: "No cure, and four things that got better",
    html: `<table class="bt tight"><colgroup><col style="width:35%"><col style="width:29%"><col></colgroup>
<thead><tr><th>What was done</th><th>What it did for him</th><th>How good is the evidence?</th></tr></thead><tbody>
<tr><td><b>Falls.</b> Heavy front-wheeled walker, belt, second rail, from Day 7</td><td>9 falls in a quarter at first, then 6, then 4. He also stands less</td><td>Training helped 24 people[@Clerici2017]; pooled, a small and uncertain effect[@Slade2020]</td></tr>
<tr><td><b>Tears that do not fit the feeling,</b> called pseudobulbar affect. Dextromethorphan/quinidine from Day 92</td><td>From every day to once or twice a week</td><td>49% fewer spells than placebo in ALS and multiple sclerosis[@Pioro2010]</td></tr>
<tr><td><b>Lids that stay shut,</b> new in month 11. Botulinum toxin</td><td>Open again within five days</td><td>83% of 29 people improved[@Krack1994]</td></tr>
<tr><td><b>Eyes.</b> Book stand, plate on a box, reading glasses</td><td>Reads a page without losing the line</td><td>Expert opinion</td></tr>
<tr><td><b>Swallowing.</b> Chin down, thicker drinks</td><td>Fewer wet coughs, and still a pneumonia in month 15</td><td>Pneumonia in 9.8% with the chin down, 11.6% with thick drinks (515 people, other diseases)[@Robbins2008]</td></tr></tbody></table>`,
    notes: "Palliative care joined in month 5: see the backup slide."
  },
  {
    id: "year", spoil: 2, kicker: "Month 3 to month 18", title: "Is he getting worse faster than others?",
    html: `<div class="cols2 wide-l"><figure class="fig">${YEAR}</figure>
<div class="sep"><table class="bt tight"><thead><tr><th></th><th>Day 0</th><th>Month 18</th></tr></thead><tbody>
<tr><td><b>Weight</b></td><td>73 kg</td><td>65 kg</td></tr>
<tr><td><b>Falls in the quarter before</b></td><td>9</td><td>2</td></tr>
<tr><td><b>Speech</b></td><td>a growl, every sentence clear</td><td>half of his words</td></tr>
<tr><td><b>Getting about</b></td><td>alone</td><td>wheelchair, two people</td></tr></tbody></table>
<div class="strip frag"><b>No.</b> 14 points in 15 months, about 11 a year. The average is 11.3 a year (SD 11.0)[@Golbe2007].</div></div></div>`,
    notes: "Let the room guess the slope of the average before the gray area appears. The fewer falls are not a success: he stands less, and somebody is there. One pneumonia in month 15, four days in hospital."
  },
  {
    id: "q8", spoil: 2, kicker: "Question 9 · Month 18", title: "“Is it the tube that lives longer, or the kind of man who is given the tube?”",
    html: `<div class="cols2 even"><div><div class="chart tall" data-chart="tube"></div><p class="cap">72 people with this or a related disease. Median survival from the first trouble with swallowing (95% CI)[@Ruttle2026].</p>
<p class="cap frag">He decided twice, a week apart: no tube, careful feeding by hand, hospital for what can be fixed.</p></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>The tube adds two and a half years<small>Only if both groups were alike, and nobody made them alike.</small></span></li>
<li class="opt"><b>B</b><span>The tube prevents pneumonia<small>Admissions for pneumonia were no fewer with a tube[@Ruttle2026].</small></span></li>
<li class="opt ok"><b>C</b><span>People who got a tube lived longer. The reason is open</span></li>
<li class="opt"><b>D</b><span>Nothing. It is too small<small>The difference is large. Its cause is unknown.</small></span></li></ol>
<div class="strip frag"><b>C.</b> To get a tube you must live long enough to be offered one.</div></div></div>`,
    notes: "His own words, spelled on the letter board. The doctor said that nobody knows. He smiled. It took a while to arrive. Give both roads the same time and the same tone of voice."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five sentences that sounded reasonable",
    html: `<table class="bt"><colgroup><col style="width:28%"><col style="width:38%"><col></colgroup>
<thead><tr><th>In the chart</th><th>What it hides</th><th>Do this instead</th></tr></thead><tbody>
<tr><td>“EOMI, follows finger”</td><td>A slow finger hides a slow eye</td><td>Say “quick, look down”, and watch</td></tr>
<tr><td>“Pull test deferred, room too small”</td><td>The first fall was already a year old</td><td>Do it in the corridor</td></tr>
<tr><td>“DaT abnormal, confirms PD”</td><td>Several diseases look like this[@Kaasinen2019]</td><td>Ask what the scan can answer</td></tr>
<tr><td>“MRI age-appropriate”</td><td>Nobody was asked to measure</td><td>Send the question with the scan</td></tr>
<tr class="hl"><td>“Metoclopramide 10 mg for nausea”</td><td>It blocks the dopamine he has left[@LabelReglan2026]</td><td>Ondansetron, and a card in the handbag</td></tr></tbody></table>`,
    notes: "The first neurologist, when called: “When the tablets did nothing I raised them, and then the scan came back positive and I stopped asking.” Treat every one of these sentences with respect; we have all written them."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The largest bill was the scan that could not answer",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The dopamine scan</h4><p>About $3,440, four of every ten dollars the team spent[@Noridian2026 @CMSPFS2026].</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The two late tests</h4><p>Spinal fluid and sugar scan: about $2,130. They agreed.</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>Eight minutes of watching, a ruler, a call to the surgeon.</p></div></div></div>`,
    notes: "An MRI without contrast costs $195, a supervised levodopa test one long visit, $192. The operation would have cost $3,594 in surgeons’ fees before the device and the hospital."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag"><span class="n">01</span><div><h4>Ask when the first fall was.</h4><p>In Parkinson disease it comes after a median of nine years[@Williams2006]. For Arthur it was the first day.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Say “quick, look down”. Then fifteen seconds of taps and one pull.</h4><p>If you can see the eye travel, it is slow.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Before an operation, see levodopa work with your own eyes.</h4><p>And ask every scan which question it can answer.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "q9", spoil: 2, kicker: "Question 10 · the last patient", title: "When do you send her for stimulation?",
    html: `<div class="cols2 wide-l"><figure class="fig"><div data-anim="rig" data-opts='${J({ scene: "hand", person: { sex: "f", age: 64 }, action: "rest", side: "R", who: "her", cap: "Her right hand, in her lap.", controls: false })}'></div><figcaption>She is 64, has had no smell for six years and acts out her dreams. Levodopa, 300 mg a day, helps her clearly.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Now. Earlier is better<small>A small dose serves her well, and an operation has risks.</small></span></li>
<li class="opt ok"><b>B</b><span>When levodopa works, but no longer smoothly</span></li>
<li class="opt"><b>C</b><span>When levodopa has stopped working<small>Then ask again whether the diagnosis is right.</small></span></li>
<li class="opt"><b>D</b><span>Never. It is only for tremor<small>It also helps with swings and extra movements[@Bronstein2011].</small></span></li></ol>
<div class="strip frag"><b>B.</b> Swings between good and bad hours, extra movements, or a tremor that tablets do not stop[@Bronstein2011].</div>
<div class="strip c frag">She has Parkinson disease. You knew it from her nose, her nights and one tablet.</div></div></div>`,
    notes: "In every point the opposite of Arthur."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "b-criteria", backup: true, spoil: 2, kicker: "Backup · criteria of 2017", title: "The criteria, worked out for him",
    html: `<table class="bt tight"><colgroup><col style="width:17%"><col style="width:45%"><col></colgroup><thead><tr><th>Domain</th><th>What counts</th><th>Arthur</th></tr></thead><tbody>
<tr class="hl"><td>Eyes</td><td>Vertical gaze palsy, or slow vertical saccades</td><td>Slow, downward worst</td></tr>
<tr class="hl"><td>Balance</td><td>Repeated unprovoked falls, or a fall on the pull test, within three years</td><td>Three falls in year one; falls on the practice pull</td></tr>
<tr><td>Slowness</td><td>Stiff and slow, trunk more than limbs, no answer to levodopa</td><td>Neck 3 of 4, limbs 1 of 4; 6% after a dose</td></tr>
<tr><td>Thinking</td><td>Three of: apathy, slowness, poor planning, few words by letter, impulsive or repeated acts</td><td>Five F-words, seven claps for three, starts nothing by himself</td></tr>
<tr><td>Support</td><td>Growling voice, trouble with swallowing, light hurts, a midbrain that is small for its pons</td><td>All four</td></tr></tbody></table>
<div class="strip"><b>Probable, Richardson syndrome:</b> one from the eyes and one from balance[@Hoglinger2017].</div>
<p class="cap">In 129 people diagnosed after death: sensitivity 87.9%, specificity of “probable” 85.7%[@Ali2019a]. Only an autopsy makes it definite.</p>`
  },
  {
    id: "b-variants", backup: true, spoil: 2, kicker: "Backup · other beginnings", title: "Only one in four begins like Arthur",
    html: `<div class="cols2 wide-l"><table class="bt tight"><colgroup><col style="width:34%"><col></colgroup><thead><tr><th>Form</th><th>How it begins</th></tr></thead><tbody>
<tr class="hl"><td>Richardson syndrome</td><td>Falls and slow looks down</td></tr><tr><td>Parkinsonism</td><td>One side worse, sometimes tremor, some help from levodopa</td></tr><tr><td>Gait freezing</td><td>Feet stick, little else for years</td></tr><tr><td>Frontal</td><td>Change of behavior</td></tr><tr><td>Speech</td><td>Effortful, halting speech</td></tr><tr><td>Corticobasal</td><td>One clumsy, stiff limb</td></tr></tbody></table>
<div class="sep"><div class="stat"><b>24%</b><span>of 100 proven cases had begun as Richardson syndrome[@Respondek2014]</span></div><div class="stat" style="margin-top:22px"><b>5.9 or 9.1 years</b><span>mean duration: Richardson syndrome, and the form that looks like Parkinson disease[@Williams2005]</span></div>
<p class="cap">In 21 people with the parkinsonian form, 11 had lost their vertical looks after a mean of 28.5 months. A high MRI index had announced it[@Quattrone2016].</p></div></div>`
  },
  {
    id: "b-redflags", backup: true, spoil: 2, kicker: "Backup · Parkinson disease, checked after death", title: "How often each sign turns up in the two diseases",
    html: `<table class="bt"><colgroup><col style="width:46%"><col style="width:27%"><col></colgroup><thead><tr><th>Sign</th><th>Parkinson disease</th><th>Progressive supranuclear palsy</th></tr></thead><tbody>
<tr class="hl"><td>Slow or limited vertical looks</td><td>6.8% of 146</td><td>66.9% of 51</td></tr>
<tr class="hl"><td>No visible answer to high-dose levodopa</td><td>1.7% of 247</td><td>75% of 16</td></tr>
<tr><td>Repeated falls within three years</td><td>3.8% of 124</td><td>33.6% of 28</td></tr>
<tr><td>Both sides alike</td><td>17.6%</td><td>84%</td></tr>
<tr><td>Tremor at rest</td><td>68% of 675</td><td>22% of 45</td></tr>
<tr><td>Normal dopamine transporter scan</td><td>0 of 47</td><td>6.8% of 73</td></tr></tbody></table>
<p class="cap">Means of the published series[@Fox2025]. The two highlighted rows are absolute exclusions in the criteria for Parkinson disease; early falls and symmetry are red flags[@Postuma2015].</p>`
  },
  {
    id: "b-index", backup: true, spoil: 2, kicker: "Backup · measuring the brainstem", title: "One index from four measurements",
    html: `<div class="cols2 wide-l"><div><div class="chart" data-chart="mrpi"></div><p class="cap">MR parkinsonism index, medians[@Quattrone2008]. Arthur: (490 ÷ 62) × (9.1 ÷ 2.8) = 26.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Areas</h4><p>Midbrain 56 mm² on average in this disease, 97 in multiple system atrophy, 103 in Parkinson disease, 118 in healthy people[@Oba2005].</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Checked after death</h4><p>In 43 people with an autopsy the index found the disease with a sensitivity of 83% and a specificity of 85%[@Grijalva2022].</p></div></div>
<div class="nb"><span class="n">03</span><div><h4>Two lines</h4><p>In 2,111 people a two-line index reached an area under the curve of 0.97 (95% CI 0.95 to 0.98)[@Quattrone2026].</p></div></div></div></div>
<p class="cap">The index: pons ÷ midbrain (areas) × middle ÷ superior cerebellar peduncle (widths). Version 2.0 multiplies it by third ventricle ÷ frontal horns[@Quattrone2018]: 26 × 12 ÷ 45 = 6.9.</p>`,
    notes: "The hummingbird sign: specificity 99.5%, sensitivity 51.6%, and 35.3% in early disease. The midbrain loses 2.2% of its volume a year (SD 1.5), seven times the healthy rate[@Paviour2006]."
  },
  {
    id: "b-dat", backup: true, spoil: 2, kicker: "Backup · the dopamine scan", title: "Groups differ. One man cannot be sorted",
    html: `<div class="chart tall" data-chart="dat" style="max-width:1080px"></div><p class="cap">35 studies, 204 people with progressive supranuclear palsy[@Kaasinen2019]. On average uptake is lower by 34%, 18% and 31%, and the ranges overlap.</p>
<div class="strip">A normal scan speaks for essential tremor, a drug effect or a functional disorder. An abnormal one says only that dopamine cells are lost.</div>`
  },
  {
    id: "b-seed", backup: true, spoil: 2, kicker: "Backup · seeding assays", title: "Dark wells are weaker evidence in people who can smell",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="seed"></div><p class="cap">Positive spinal fluid assay for alpha-synuclein, with 95% confidence intervals[@Siderowf2023].</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>In the look-alikes</h4><p>One assay found Lewy-type seeds in 3.5% with multiple system atrophy and in nobody with progressive supranuclear palsy[@Rossi2025]. On another, 4 of 16 with the latter were positive, and so were 7 of 24 healthy people[@FernandesGomes2023].</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Skin</h4><p>A biopsy told Parkinson disease or multiple system atrophy from healthy people with 82% sensitivity and 90% specificity[@Kuzkina2026].</p></div></div></div></div>`
  },
  {
    id: "b-levo", backup: true, spoil: 2, kicker: "Backup · testing levodopa", title: "How to give levodopa a fair hearing",
    html: `<div class="cols2 even"><div><ol class="chk"><li><b>Before.</b> No levodopa for 12 hours. Same examiner, same order, same shoes.</li><li><b>Score.</b> Motor scale and a 10-meter walk.</li><li><b>Dose.</b> At least 200 mg, with water, before breakfast. Arthur took 250.</li><li><b>Again</b> after 60 and 90 minutes. More than 30% better is a response[@Hoglinger2017].</li><li><b>Ask a witness</b> who does not know when the tablet was given.</li></ol></div>
<div class="sep"><div class="chart" data-chart="levo"></div><p class="cap">No visible answer to a high dose, by the diagnosis after death[@Fox2025].</p><p class="small">An answer does not rule his disease out: it is more common than the criteria suggest[@Constantinescu2007].</p></div></div>`
  },
  {
    id: "b-msa", backup: true, spoil: 2, kicker: "Backup · the nearest neighbor", title: "Multiple system atrophy in one table",
    html: `<table class="bt"><colgroup><col style="width:44%"><col style="width:28%"><col></colgroup><thead><tr><th>Sign, within the first years</th><th>Multiple system atrophy</th><th>Arthur</th></tr></thead><tbody>
<tr class="hl"><td>Severe failure of blood pressure control</td><td>47% of 438</td><td>−4/−2 mmHg after 3 minutes</td></tr>
<tr><td>Urinary retention or incontinence</td><td>46% of 246</td><td>None</td></tr>
<tr><td>High-pitched breathing at night</td><td>21% of 363</td><td>None</td></tr>
<tr><td>Limb ataxia</td><td>48%</td><td>None</td></tr>
<tr><td>Clear early benefit from levodopa</td><td>36% of 293</td><td>None</td></tr></tbody></table>
<p class="cap">Shares from autopsy-proven series[@Fox2025]. The criteria of 2022 also ask for an MRI marker, such as a cross-shaped signal in the pons or a bright rim beside the putamen[@Wenning2022]. A fall of 20/10 mmHg within 3 minutes of standing counts as orthostatic hypotension[@Freeman2011].</p>`
  },
  {
    id: "b-nph", backup: true, spoil: 2, kicker: "Backup · hydrocephalus", title: "A wide third ventricle is not yet hydrocephalus",
    html: `<div class="cols2 even"><div><h4 class="lab">What would have to be there</h4><ul class="plain"><li>Feet that stick, a wide base, tiny steps</li><li>Urgency or incontinence</li><li>Tight furrows at the top of the brain and wide Sylvian fissures[@Nakajima2021]</li></ul><div class="strip">Arthur has none of the three.</div><p class="cap">The MRI index does not help here. It averaged 15.2 (SD 3.2) in 30 people with hydrocephalus, 17.0 (SD 4.1) in 32 with progressive supranuclear palsy and 8.6 (SD 1.4) in 37 healthy people[@Ugga2020].</p></div>
<div class="sep"><h4 class="lab">Taking off fluid as a test</h4><div class="stat"><b>64%</b><span>sensitivity (95% CI 49 to 77)</span></div><div class="stat" style="margin-top:20px"><b>55%</b><span>specificity (95% CI 42 to 67)</span></div><p class="cap">Pooled, for the answer to a shunt[@Aliyar2026]. In a man who does not have the picture, a good day after the puncture could lead to a useless operation.</p></div></div>`
  },
  {
    id: "b-drug", backup: true, spoil: 2, kicker: "Backup · drugs", title: "Parkinsonism from a prescription",
    html: `<div class="cols2 even"><div><h4 class="lab">Ask for these by name</h4><ul class="plain"><li><b>For the stomach:</b> metoclopramide[@LabelReglan2026], prochlorperazine</li><li><b>For the mind:</b> haloperidol[@LabelHaloperidol2024], risperidone, olanzapine</li><li><b>For movements:</b> tetrabenazine[@LabelTetrabenazine2026]</li></ul></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>How to recognize it</h4><p>Both sides alike, weeks to months after the drug began. The dopamine scan is normal.</p></div></div><div class="nb"><span class="n">02</span><div><h4>Why the pharmacist matters</h4><p>Ten years of fills showed no such drug, and a sleeping aid nobody had mentioned.</p></div></div><div class="nb"><span class="n">03</span><div><h4>In someone who already has too little dopamine</h4><p>One dose can cost days. For nausea: ondansetron.</p></div></div></div></div>`
  },
  {
    id: "b-trials", backup: true, spoil: 2, kicker: "Backup · trials", title: "What has failed, and what is running",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="trials"></div><p class="cap">Points lost in a year on the rating scale: mean with gosuranemab, 486 people, p = 0.85[@Dam2021]; median with davunetide, 313 people, p = 0.41[@Boxer2014]. Natural course: 11.3 (SD 11.0)[@Golbe2007].</p></div>
<div class="sep"><ul class="plain"><li><b>Tilavonemab,</b> an antibody against tau: 378 people, stopped for futility[@Hoglinger2021]</li><li><b>Tideglusib:</b> 146 people, no benefit[@Tolosa2014]</li><li><b>Coenzyme Q10:</b> no significant difference[@Apetauerova2016]</li><li><b>AMX0035:</b> stopped in August 2025, company report[@ORION2025]</li><li><b>Bepranemab:</b> free tau in spinal fluid down by 80%, 25 people, safety only[@Hoglinger2026]</li></ul>
<div class="strip"><b>Running:</b> a platform trial with several drugs and 440 places, first participant in August 2026[@PTP2026].</div></div></div>`
  },
  {
    id: "b-mile", backup: true, spoil: 2, kicker: "Backup · what makes it faster", title: "Four early signs that go with a shorter course",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="hazard"></div><p class="cap">187 people; the trouble began within the stated time[@Nath2003]. Wide intervals: the direction is sure, the size is not.</p></div>
<div class="sep"><h4 class="lab">When things happen (medians)</h4><ul class="plain"><li><b>48 months:</b> first large loss, such as standing alone</li><li><b>57 months:</b> walking alone</li><li><b>71 months:</b> speech that others understand</li></ul><p class="cap">50 people, from the first symptom[@Goetz2003]. With 40 to 49 points on the rating scale, 41.9% were alive after three years (95% CI 31.0 to 56.6)[@Golbe2007].</p></div></div>`
  },
  {
    id: "b-access", backup: true, spoil: 2, kicker: "Backup · who is missing", title: "21 people among 11,022",
    html: `<div class="cols2 even"><div><div class="stat c"><b>0.19%</b><span>of 11,022 people in trials of disease-modifying drugs for Parkinson disease were Black[@Rodrigues2026]. Half of the trials reported no race at all.</span></div><p class="cap">For progressive supranuclear palsy we found no figures by ethnic group. That is a gap, not a reassurance.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>Distance</h4><p>Two and a half hours each way every month, with his wife driving. He qualified, and declined.</p></div></div><div class="nb"><span class="n">02</span><div><h4>Language</h4><p>The letter test was repeated in Twi, his first language: six words. The loss was in the search, not in the English.</p></div></div><div class="nb"><span class="n">03</span><div><h4>The label</h4><p>“He blames his shoes.” Write down what the family says, also when it does not fit.</p></div></div></div></div>`
  },
  {
    id: "b-pall", backup: true, spoil: 2, kicker: "Backup · palliative care", title: "Early palliative care improved the days, not only the end",
    html: `<div class="cols2 even"><div><div class="stat"><b>+1.87 points</b><span>quality of life after six months, against usual care (95% CI 0.47 to 3.27), in 210 people with Parkinson disease and related disorders[@Kluger2020]</span></div><p class="cap">The burden on caregivers did not differ at six months; at twelve months it was lower.</p></div>
<div class="sep"><h4 class="lab">For Arthur</h4><ol class="tline"><li><b>Month 4</b>Comfort, then Abena, speak for him; brain donation</li><li><b>Month 5</b>First visit with palliative care</li><li><b>Month 12</b>Lids that will not open: botulinum toxin</li><li><b>Month 15</b>Pneumonia, four days in hospital</li><li class="now"><b>Month 18</b>No tube, no breathing machine, hospice when he says so</li></ol></div></div>`
  }
],

quiz: [
  { q: "A man is treated for Parkinson disease and keeps falling backward. Which question tells you most?", a: ["Does it run in the family?", "When was the very first fall?", "Has his handwriting become small?", "Does he sleep badly?"], c: 1, why: "The first fall came after a median of 108 months in Parkinson disease and after 12 in Richardson syndrome[@Williams2006]." },
  { q: "How do you find a slow eye at the bedside?", a: ["Move your finger slowly and ask him to follow", "Shine a light into each pupil", "Cover one eye at a time", "Say “quick, look down” and watch whether you can see the eye travel"], c: 3, why: "A slow finger hides a slow eye. On command, a normal eye is too fast to be seen on its way[@Hoglinger2017]." },
  { q: "On command his eyes stop at 70% of the way down. When you tip his head back, they go all the way. Where is the break?", a: ["Above the eye nuclei", "In the third nerve", "In the nucleus of the third nerve", "In the eye muscles"], c: 0, why: "The balance reflex uses the same nucleus, nerve and muscle, and it works. What fails is the order from above." },
  { q: "Fifteen seconds of finger taps. Which pattern is Parkinson disease?", a: ["Small from the first tap, and never smaller", "A new size and rhythm with every tap", "Wide at first, then slower and smaller, with halts", "Wide and even to the end"], c: 2, why: "Fading is part of the definition of its slowness[@Postuma2015]. Small without fading was typical of progressive supranuclear palsy[@Ling2012]." },
  { q: "You stand behind a man and pull once at his shoulders. Which answer is normal?", a: ["No step, no arms, he falls into you", "One or two steps back, without help", "Six small steps, then you catch him", "He grips the chair before you pull"], c: 1, why: "One or two steps are normal. To fall without a step means that the reflexes that keep us upright are lost." },
  { q: "The dopamine transporter scan is abnormal on both sides. What do you know now?", a: ["He has lost endings of dopamine cells", "He has Parkinson disease", "Levodopa will help him", "Multiple system atrophy is excluded"], c: 0, why: "The scan is abnormal in all degenerative parkinsonisms[@Kaasinen2019] and “was not designed to distinguish among the conditions”[@LabelDaTscan2026]." },
  { q: "Arthur’s midbrain measures 62 mm² on the middle slice. What is the average in healthy people?", a: ["About 60 mm²", "About 90 mm²", "About 118 mm²", "About 490 mm²"], c: 2, why: "117.7 mm² in healthy people, 103.0 in Parkinson disease, 56.0 in progressive supranuclear palsy[@Oba2005]. A second study gives 126 for healthy people[@Grijalva2022]. 490 is his pons." },
  { q: "When has levodopa had a fair chance?", a: ["After two weeks at 300 mg a day", "As soon as nausea limits the dose", "Only after a year, whatever the dose", "After a month at 1,000 mg a day or more, if he tolerates it"], c: 3, why: "That is the definition in the criteria[@Hoglinger2017]. Arthur had five months." },
  { q: "His motor score is 36 without levodopa and 34 after a full dose. How do you read that?", a: ["A small but real response: raise the dose", "No response: 6%, and more than 30% is needed", "A failed test, because he did not feel sick", "Proof that the scale is too coarse"], c: 1, why: "A response means an improvement of more than 30%[@Hoglinger2017]. For him that is 25 points or less." },
  { q: "Who is a good candidate for deep brain stimulation?", a: ["Someone whom no tablet has ever helped", "Someone who falls without a step", "Someone whom levodopa helps, but with swings, a stubborn tremor or side effects", "Anyone with an abnormal dopamine scan"], c: 2, why: "The operation improves signs that levodopa improves, extra movements and tremor[@Bronstein2011]." },
  { q: "Why does levodopa do so little in progressive supranuclear palsy?", a: ["The parts of the brain that should use the dopamine are sick as well", "The tablets do not reach the brain", "There is already too much dopamine", "The drug is destroyed in the stomach"], c: 0, why: "Tau disease starts in the dopamine cells, the subthalamic nucleus and the pallidum together[@Kovacs2020]. The messenger comes back, the receivers do not." },
  { q: "Alpha-synuclein seeds are not found in his spinal fluid, and he can smell. What does that mean?", a: ["Parkinson disease is excluded", "The sample must be repeated", "It proves progressive supranuclear palsy", "It fits another disease, but about 22 of 100 people with Parkinson disease who can smell also test negative"], c: 3, why: "The assay was positive in 78.3% of people with Parkinson disease without a loss of smell (95% CI 69.8 to 86.7)[@Siderowf2023]." },
  { q: "He asks how long he has. Which answer is honest?", a: ["“Nobody can say anything about that.”", "“Half of people are alive 6.4 years after the first symptom. For the middle half it is 4.8 to 8.6.”", "“Six years and five months.”", "“Do not think about it now.”"], c: 1, why: "A median with its middle half[@Marchand2024]. Then say what pulls him to one side: he fell in the first year[@Nath2003]." },
  { q: "In an emergency department he is nauseated. Which drug must he not get?", a: ["Ondansetron", "Acetaminophen", "Metoclopramide", "Intravenous fluid"], c: 2, why: "Metoclopramide blocks the dopamine he has left[@LabelReglan2026]. So do prochlorperazine and haloperidol. It is on the card in Comfort’s handbag." },
  { q: "In a study of 72 people, those with a feeding tube lived longer. Why does that not prove that the tube did it?", a: ["The tubes were not given by chance, and only people who lived long enough were offered one", "72 people are too few for any conclusion", "People with a tube had fewer pneumonias", "Survival was measured from birth"], c: 0, why: "Median 48.8 against 17.4 months[@Ruttle2026]. Arthur asked the right question: is it the tube, or the kind of man who is given the tube?" }
],

glossary: [
  ["20/25", "Sight on an eye chart: he reads at 20 feet what a person with normal sight reads at 25 feet. Nearly normal."],
  ["Akinetic-rigid", "Slow and stiff, without a tremor."],
  ["Alpha-synuclein", "A protein that folds wrongly and clumps in Parkinson disease, dementia with Lewy bodies and multiple system atrophy."],
  ["Amantadine", "A drug sometimes tried for stiffness and slowness. It can cause confusion."],
  ["Applause sign", "Asked to clap three times, the person claps on. A sign that the brake on a started action fails. It occurs in several diseases."],
  ["Apraxia", "The hand is strong, but it no longer knows how to do a learned movement."],
  ["Aqueduct", "The narrow channel through the midbrain that carries fluid from the third to the fourth ventricle."],
  ["Basal ganglia", "Deep nuclei that help to start, scale and stop movements: striatum, pallidum, subthalamic nucleus, substantia nigra."],
  ["Bradykinesia", "Slowness of movement in which the movement also fades or halts as it goes on."],
  ["Cerebellar peduncles", "Stalks of nerve fibers between the brainstem and the cerebellum. The MRI index uses the width of two of them."],
  ["Cogwheeling", "A ratchet felt when a stiff joint is moved, from tremor on top of stiffness."],
  ["Corticobasal syndrome", "A disease that usually begins in one limb, which becomes stiff, clumsy and strange to its owner."],
  ["DaT scan", "A nuclear scan (SPECT) whose tracer sticks to the endings of dopamine cells."],
  ["Deep brain stimulation (DBS)", "Thin electrodes in a deep nucleus, driven by a battery under the collarbone."],
  ["Dextromethorphan/quinidine", "A capsule that reduces laughing and crying that do not fit the feeling."],
  ["Doll’s-head maneuver", "The examiner moves the head while the eyes hold a target. It tests the reflex path to the eye nuclei."],
  ["Dopamine", "The messenger that makes movement easier. It comes from cells in the substantia nigra."],
  ["Dyskinesia", "Extra, twisting movements caused by levodopa."],
  ["EOMI", "“Extraocular movements intact”, a common note. It often means only that the eyes followed a finger."],
  ["Fazekas grade", "A score from 0 to 3 for the white spots in the brain that come with age and high blood pressure."],
  ["FDG-PET", "A scan that shows how much sugar each part of the brain burns."],
  ["FLAIR, SWI, ADC", "Three kinds of MRI picture. FLAIR shows old damage bright, SWI shows traces of blood dark, ADC shows a fresh stroke dark."],
  ["Fluctuations", "Swings between good and bad hours as each dose of levodopa works and wears off."],
  ["Hummingbird sign", "The outline of a thin midbrain on a normal pons, seen on the middle slice of an MRI.", "p-dx"],
  ["Lacunes", "Small holes deep in the brain, left by old small strokes."],
  ["Levodopa", "A tablet that the brain turns into dopamine. It is always combined with carbidopa, which keeps it from being used up on the way."],
  ["Levodopa resistance", "An improvement of 30% or less after at least 1,000 mg a day for at least a month."],
  ["MDS-UPDRS part III", "The motor scale for Parkinson disease, 0 to 132 points. Higher is worse."],
  ["Median", "The middle value: half lie below it, half above."],
  ["Midbrain", "The top of the brainstem. It holds the dopamine cells and the generator of fast looks up and down."],
  ["Middle half (interquartile range)", "The span that leaves out the lowest and the highest quarter."],
  ["MoCA", "A 10-minute test of thinking, 30 points."],
  ["MR parkinsonism index", "Pons divided by midbrain, both as areas, times the width of the middle divided by the superior cerebellar peduncle. About 9 to 12 in healthy people."],
  ["Multiple system atrophy", "A disease with parkinsonism or ataxia and early failure of blood pressure and bladder."],
  ["NMDA receptor", "A docking place for glutamate, the main exciting messenger of the brain. Amantadine and dextromethorphan both block it.", "p-care"],
  ["Normal pressure hydrocephalus", "Too much fluid in the brain’s chambers, with a sticking walk, a hurried bladder and slow thinking."],
  ["Nystagmus", "Eyes that swing back and forth by themselves."],
  ["Orthostatic hypotension", "A fall in blood pressure of 20/10 mmHg or more within 3 minutes of standing."],
  ["Pallidum", "A deep nucleus that hands the answer of the striatum on. Its inner part is the brake on movement."],
  ["Parkinsonism", "Slowness with stiffness or tremor, from any cause. Parkinson disease is one of them."],
  ["Pend", "To write an order without signing it. Nothing happens until it is signed."],
  ["Pons", "The middle part of the brainstem, below the midbrain. It drives the fast looks to the side."],
  ["Probable (in criteria)", "The highest level of certainty before an autopsy."],
  ["Pseudobulbar affect", "Laughing or crying that does not fit the feeling."],
  ["Pull test", "One quick pull at the shoulders from behind. One or two steps back are normal."],
  ["Pursuit", "Following a slowly moving target with the eyes."],
  ["Richardson syndrome", "The classic form of progressive supranuclear palsy, with early falls and slow vertical looks.", "p-dx"],
  ["Rigidity", "Stiffness that is the same through the whole movement of a joint, slow or fast."],
  ["riMLF", "The small generator in the midbrain that starts fast looks up and down."],
  ["Ropinirole", "A drug that acts like dopamine. It can make people fall asleep without warning."],
  ["Saccade", "A fast look: the eyes jump from one point to another."],
  ["Seeding assay", "Seed amplification: a test in which a trace of wrongly folded protein makes normal protein in a well fold the same way, until it lights up."],
  ["Shunt", "A tube under the skin that drains fluid from the brain into the belly."],
  ["Square-wave jerks", "Small paired sideways jumps of the eyes while the person tries to look at one point."],
  ["Striatum", "Caudate nucleus and putamen, where dopamine arrives."],
  ["Substantia nigra", "The dopamine cells of the midbrain."],
  ["Subthalamic nucleus", "A small deep nucleus, the usual target of deep brain stimulation."],
  ["Supranuclear", "Above the nucleus: the order is lost before it reaches the nerve cells that move the eyes.", "p-dx"],
  ["Tau", "A protein that holds the skeleton of nerve cells together. It clumps in progressive supranuclear palsy.", "p-dx"]
],

faq: [
  ["His dopamine scan is abnormal. Why is it not Parkinson disease?", "Because the scan shows that endings of dopamine cells are lost, and that happens in all degenerative parkinsonisms. Uptake in the caudate is on average 34.1% lower in progressive supranuclear palsy than in Parkinson disease (Hedges g −1.08, 95% CI −1.52 to −0.64)[@Kaasinen2019]. That separates groups. It does not sort one man."],
  ["Could he have both diseases?", "It happens, but it is never the best first bet. Slowed looks down and no visible answer to high-dose levodopa are each an absolute exclusion in the criteria for Parkinson disease[@Postuma2015]. After death they were found in 6.8% and 1.7% of people who had it[@Fox2025]."],
  ["How reliable is the diagnosis without an autopsy?", "In 129 people the 2017 criteria had a sensitivity of 87.9%, against 45.5% for the older ones, and “probable” had a specificity of 85.7%[@Ali2019a]. Of diagnoses made in life between 2010 and 2022, 86% were confirmed[@Wrigley2025]."],
  ["Who imitates it best?", "In the same brain bank, 72 people had been taken for it and had something else: Lewy body disease in 30.5%, corticobasal degeneration in 23.6%, multiple system atrophy in 18.1%[@Wrigley2025]."],
  ["Was the first MRI really normal?", "It was read without a question. The visual signs are present in only 35.3% early in the disease[@Mueller2018], and a midbrain that looks small was missing in about one in seven proven cases[@Whitwell2017]. Measured now, his was 66 mm² even then."],
  ["Is a hollow upper edge of the midbrain enough?", "If you see it, it is almost certainly right: specificity 99.5%. If you do not, it means little: sensitivity 51.6%[@Mueller2018]. In 2,111 people a two-line index did better than the eye, with an area under the curve of 0.97[@Quattrone2026]."],
  ["Does a negative seeding assay prove the diagnosis?", "No. It missed 12.3% of people with Parkinson disease, and more of those who can still smell[@Siderowf2023]. In progressive supranuclear palsy one assay found no Lewy-type seeds at all[@Rossi2025], another was positive in 4 of 16, but also in 7 of 24 healthy people[@FernandesGomes2023]."],
  ["Why not a trial of stimulation, if nothing else helps?", "Because there is no signal that it would. A review collected 66 people with atypical parkinsonism in 25 studies, most at high risk of bias, and does not support it[@Artusi2022]. Stimulation of the pedunculopontine nucleus was tested in a small randomized trial[@Scelzo2017]; a recent review calls the field a dead end[@Bellini2025]."],
  ["Is the applause sign specific?", "No. It was seen in 73.9% of people with progressive supranuclear palsy and 21.7% with Parkinson disease in one series[@Somme2013], in 29.5% with corticobasal syndrome in another[@Schonecker2019], and also in Alzheimer disease[@Luzzi2011]."],
  ["And zolpidem? I read that it helped.", "A small crossover study reported a short benefit for movement[@Daniele1999]. The label carries a boxed warning for sleepwalking with injuries[@LabelZolpidem2023]. In a man who gets up like a rocket, the risk is larger than the hope."],
  ["Does physical therapy work?", "In 24 people, four weeks of intensive training improved gait scores, balance and the number of falls, with or without a walking robot[@Clerici2017]. There was no untrained group. A review of 11 studies found small and uncertain effects[@Slade2020]. We use it because nothing better exists."],
  ["Can he drive if he is careful?", "No. He cannot look down quickly, he plans slowly, and he has hit the garage twice. This is expert opinion; the rules for reporting differ between states. Say it on the first day, with his wife in the room, and offer a way to get to church."],
  ["What is the outlook compared with Parkinson disease?", "Median survival after the diagnosis was 2.9 years in a British register[@Coyle2016]; from the first symptom it was 6.4 years in France[@Marchand2024] and 7.3 in a clinic in New Jersey[@Golbe2007]. The clock starts at different points, so compare like with like."],
  ["Is anything new coming?", "Four drugs and antibodies against tau failed in trials with 146 to 486 people[@Tolosa2014 @Boxer2014 @Dam2021 @Hoglinger2021]. A platform trial that can test several drugs side by side has been enrolling since August 2026, for people within five years of the first symptom and with a mini-mental score of at least 25[@PTP2026]."]
],

/* papers added for the slides; records from PubMed (work/park/mkref.py) */
refs: {
  Anderson2008: {"pmid": "18383533", "doi": "10.1002/mds.21999", "au": ["Anderson T", "Luxon L", "Quinn N"], "n": 6, "title": "Oculomotor function in multiple system atrophy: clinical and laboratory features in 30 patients", "j": "Mov Disord", "y": 2008, "v": "23", "i": "7", "p": "977-984"},
  RivaudPechoux2000: {"pmid": "10720270", "doi": "10.1212/wnl.54.5.1029", "au": ["Rivaud-Péchoux S", "Vidailhet M", "Gallouedec G"], "n": 6, "title": "Longitudinal ocular motor study in corticobasal degeneration and progressive supranuclear palsy", "j": "Neurology", "y": 2000, "v": "54", "i": "5", "p": "1029-32"},
  DjuricJovicic2016: {"pmid": "27343040", "doi": "10.1016/j.jocn.2015.10.053", "au": ["Djurić-Jovičić M", "Petrović I", "Ječmenica-Lukić M"], "n": 9, "title": "Finger tapping analysis in patients with Parkinson's disease and atypical parkinsonism", "j": "J Clin Neurosci", "y": 2016, "v": "30", "p": "49-55"},
  Golbe2007: {"pmid": "17405767", "doi": "10.1093/brain/awm032", "au": ["Golbe LI", "Ohman-Strickland PA"], "n": 2, "title": "A clinical rating scale for progressive supranuclear palsy", "j": "Brain", "y": 2007, "v": "130", "i": "Pt 6", "p": "1552-65"},
  Paviour2006: {"pmid": "16455792", "doi": "10.1093/brain/awl021", "au": ["Paviour DC", "Price SL", "Jahanshahi M"], "n": 5, "title": "Longitudinal MRI in progressive supranuclear palsy and multiple system atrophy: rates and regions of atrophy", "j": "Brain", "y": 2006, "v": "129", "i": "Pt 4", "p": "1040-9"},
  Krauss1997: {"pmid": "8990054", "doi": "10.1002/mds.870120110", "au": ["Krauss JK", "Regel JP", "Droste DW"], "n": 6, "title": "Movement disorders in adult hydrocephalus", "j": "Mov Disord", "y": 1997, "v": "12", "i": "1", "p": "53-60"},
  Hanson2024: {"pmid": "38440378", "doi": "10.1016/j.wnsx.2024.100299", "pmc": "PMC10911844", "au": ["Hanson JT", "Sabal LT", "Jean JN"], "n": 8, "title": "Utilizing kinematic analysis of postural instability as an objective measure to aid in distinguishing between normal pressure hydrocephalus and Parkinson's disease", "j": "World Neurosurg X", "y": 2024, "v": "22", "p": "100299"},
  Kovacs2020: {"pmid": "32383020", "doi": "10.1007/s00401-020-02158-2", "pmc": "PMC7360645", "au": ["Kovacs GG", "Lukic MJ", "Irwin DJ"], "n": 23, "title": "Distribution patterns of tau pathology in progressive supranuclear palsy", "j": "Acta Neuropathol", "y": 2020, "v": "140", "i": "2", "p": "99-119"},
  Braak2017: {"pmid": "28282810", "doi": "10.3233/JPD-179001", "pmc": "PMC5345633", "au": ["Braak H", "Del Tredici K"], "n": 2, "title": "Neuropathological Staging of Brain Pathology in Sporadic Parkinson's disease: Separating the Wheat from the Chaff", "j": "J Parkinsons Dis", "y": 2017, "v": "7", "i": "s1", "p": "S71-S85"},
  Baloh1975: {"pmid": "1237825", "doi": "10.1212/wnl.25.11.1065", "au": ["Baloh RW", "Sills AW", "Kumley WE"], "n": 4, "title": "Quantitative measurement of saccade amplitude, duration, and velocity", "j": "Neurology", "y": 1975, "v": "25", "i": "11", "p": "1065-70"},
  Bovonsunthonchai2018: {"pmid": "29581614", "doi": "10.18999/nagjms.80.1.53", "pmc": "PMC5857501", "au": ["Bovonsunthonchai S", "Witthiwej T", "Ngamsombat C"], "n": 10, "title": "Effect of spinal tap test on the performance of sit-to-stand, walking, and turning in patients with idiopathic normal pressure hydrocephalus", "j": "Nagoya J Med Sci", "y": 2018, "v": "80", "i": "1", "p": "53-60"},
  Armstrong2016: {"pmid": "27553583", "doi": "10.1111/cxo.12429", "au": ["Armstrong RA"], "n": 1, "title": "Visual signs and symptoms of corticobasal degeneration", "j": "Clin Exp Optom", "y": 2016, "v": "99", "i": "6", "p": "498-506"},
  Wenning1998: {"pmid": "9489528", "doi": "10.1136/jnnp.64.2.184", "pmc": "PMC2169933", "au": ["Wenning GK", "Litvan I", "Jankovic J"], "n": 11, "title": "Natural history and survival of 14 patients with corticobasal degeneration confirmed at postmortem examination", "j": "J Neurol Neurosurg Psychiatry", "y": 1998, "v": "64", "i": "2", "p": "184-9"},
  Grijalva2022: {"pmid": "34970796", "doi": "10.1002/mds.28901", "pmc": "PMC9018485", "au": ["Grijalva RM", "Pham NTT", "Huang Q"], "n": 15, "title": "Brainstem Biomarkers of Clinical Variant and Pathology in Progressive Supranuclear Palsy", "j": "Mov Disord", "y": 2022, "v": "37", "i": "4", "p": "702-712"},
  Ugga2020: {"pmid": "32710162", "doi": "10.1007/s00234-020-02500-1", "pmc": "PMC7666671", "au": ["Ugga L", "Cuocolo R", "Cocozza S"], "n": 12, "title": "Magnetic resonance parkinsonism indices and interpeduncular angle in idiopathic normal pressure hydrocephalus and progressive supranuclear palsy", "j": "Neuroradiology", "y": 2020, "v": "62", "i": "12", "p": "1657-1665"},
  Quattrone2021: {"pmid": "33151015", "doi": "10.1002/mds.28364", "pmc": "PMC8330364", "au": ["Quattrone A", "Antonini A", "Vaillancourt DE"], "n": 24, "title": "A New MRI Measure to Early Differentiate Progressive Supranuclear Palsy From De Novo Parkinson's Disease in Clinical Practice: An International Study", "j": "Mov Disord", "y": 2021, "v": "36", "i": "3", "p": "681-689"},
  Matin1974: {"pmid": "4612577", "doi": "10.1037/h0037368", "au": ["Matin E"], "n": 1, "title": "Saccadic suppression: a review and an analysis", "j": "Psychol Bull", "y": 1974, "v": "81", "i": "12", "p": "899-917"}
}
});
})();
