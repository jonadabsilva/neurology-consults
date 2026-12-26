/* The teaching path of the case "Legs like rubber": path, slides, quiz, glossary, questions.
   Numbers of the patient: dossiers/gbs.facts.md. Published numbers: dossiers/gbs.md, with [@Key] beside them. */
CASEPACK({ id: "gbs",

pathIntro: "One sequence through his chart and the slides. → moves on, ← goes back. Leave it whenever the room wants to ask, examine or order something, then press → to come back. The clock at the top shows the time in the case.",

path: [
  {
    id: "p-goals", phase: 1, slide: "goals", t: 0.5, title: "How this hour works",
    say: "You are the neurology consult team, and the page arrived at 13:10."
  },
  {
    id: "p-page", phase: 1, tab: "summary", t: 1, title: "The page",
    act: { rp: "ddx", clock: { t: "Day 0, 13:10", k: [["In the ED", "2 h 50 min"], ["Their plan", "home, nerve study on Tuesday"]] } },
    say: "Kenji Watanabe is 41 and a line cook. His back has ached since Monday, and this morning he could not get up from the toilet. The emergency physician has excluded a clot in the lung and a compressed cauda equina, the bundle of roots below the cord. The question is fair: scan and muscle enzyme are normal, the man is frightened, and there is a slot for a nerve study on Tuesday. The panel on the right is yours: write down what you think of, and rank it.",
    ask: "Before you see him: what would have to be true for this plan to be safe?",
    consider: [
      "His weakness would have to be pain and fear. Somebody who pushes with full force when you ask would fit that.",
      "Nothing may be getting worse. The page does not say how he was yesterday.",
      "The scan would have to cover the problem. It shows the lower spine, from T11 down, without contrast.",
      "Somebody would have had to see him stand. The note says: gait not tested because of pain."
    ],
    faq: [
      ["Is a CK of 240 reassuring?", "For muscle breakdown, yes: the limit is 300. It says nothing about nerve, root or cord."]
    ]
  },
  {
    id: "p-history", phase: 1, tab: "history", t: 1, title: "History: one week, in order",
    act: { hx: ["hx-open", "hx-first", "hx-days", "hx-legs", "hx-arms", "hx-pain", "hx-rest", "hx-goal"] },
    say: "Let him tell the week in order, and listen to how he speaks: four or five words, a breath, four or five words. On Monday the tingling started in both feet, and the ache came between his shoulder blades. On Wednesday he needed the rail on the stairs. On Thursday he climbed the last flight sitting down, backward. Today he cannot lift a foot over the edge of the bathtub. For Sunday he has promised his daughter to take the training wheels off her bicycle.",
    ask: "Where did the weakness start, and how far has it climbed today?",
    consider: [
      "Feet, then knees and hips, then hands. Both sides alike, a little higher every day.",
      "Rest does not bring the strength back, and evenings are no worse. That speaks against the junction between nerve and muscle.",
      "The tingling means that sensory fibers are hurt too. A disease of muscle does not tingle.",
      "The pain came before any weakness. An inflamed nerve root can hurt for days before it fails[@Ruts2010]."
    ]
  },
  {
    id: "p-hidden", phase: 1, tab: "history", t: 1, title: "History: what nobody had asked",
    act: { hx: ["hx-now", "hx-gut", "hx-food", "hx-flat", "hx-face", "hx-wife", "hx-ems", "hx-uc"] },
    say: "The note says “no recent illness”. He was asked about cough and COVID, and he answered that truthfully. His wife, the ambulance crew and the urgent care record each know one thing more. The diarrhea comes out only after he has asked who will read it: a cook with diarrhea goes home without pay.",
    ask: "Which answers would have changed the page, if someone had asked?",
    consider: [
      "Three days of diarrhea with fever, two weeks ago, after chicken that was pink at the bone. Keep it: it will matter when you ask what set this off.",
      "He slept sitting up, because lying flat feels like a child on his chest.",
      "Air leaks from his lips when he blows, and the water runs down his chin when he rinses: a weak face, on both sides.",
      "The ambulance sheet says 150/92 lying and 112/70 upright. Urgent care could not find his ankle reflexes on Wednesday, and those at the knee were 1 plus, which means faint. Both papers were written, and nobody read them."
    ]
  },
  {
    id: "p-exam", phase: 1, tab: "exam", t: 1, title: "Examination: numbers, not adjectives",
    act: { ex: ["mo-chair", "mo-sum", "rf-grid", "se-vib", "se-level", "se-anal", "fn-hoover", "mo-neckflex", "cn9-swallow", "ge-vit"] },
    say: "The emergency note says “moves all extremities, strength symmetric”. That is true. Test each muscle and write the number down: shoulders 4, hips 3, ankles 2, right and left alike. Six movements on each side add up to 40 points of 60, the MRC sum score. He does not leave a chair with his arms crossed. No reflex at the ankles, knees or triceps, even with his hands hooked together. At his big toes the tuning fork fades after three seconds. The pin is sharp all the way up his trunk, and his sphincter squeezes well.",
    ask: "How can a man who cannot get out of a chair be called nonfocal?",
    consider: [
      "Nonfocal means: no difference between the sides. His weakness is the same on both sides, so there was nothing to compare.",
      "His effort is full: the resistance is smooth and the same every time. The Hoover sign, which shows weakness without damage to a nerve, is negative.",
      "Neck flexion 4, a cough on the third sip of water, and a pressure that drops from 164/98 to 118/70 when he sits up. Tonight these will count.",
      "In a few hours you will want to know whether a 4 has become a 3. An adjective cannot tell you."
    ],
    faq: [
      ["Why is there no sensory level, if this is serious?", "A level, a line across the trunk below which feeling changes, points to the cord. Roots and nerves lose feeling from the toes upward, without a line. He has no line, a normal saddle and a strong sphincter."]
    ]
  },
  {
    id: "p-face", phase: 1, slide: "face", t: 0.5, title: "Look where both sides are the same",
    say: "Weakness that is equal on both sides hides best in the face. Ask him to squeeze his eyes shut, then to blow up his cheeks.",
    ask: "Squeeze your own eyes shut while a neighbor watches. Where do the lashes go?",
    consider: [
      "They disappear into the folds. In a weak face they stay in sight.",
      "At rest there is almost nothing to see: a flat, still face that is easily taken for fear or exhaustion."
    ]
  },
  {
    id: "p-places", phase: 1, slide: "places", t: 2, title: "Four places that make a leg weak",
    say: "An order to push the foot down has to pass four places: the cord, the root and nerve, the junction with the muscle, and the muscle itself. Damage in any one of them makes the leg weak. Hurt one place, predict what the tendon tap will do, and then tap.",
    ask: "Which column is he in?",
    consider: [
      "Cord: the reflex comes back too strong, because the brake from the brain is gone.",
      "Junction and muscle: the loop works and the feeling is normal. His toes are numb.",
      "Roots and nerves: the loop crosses the damage twice, and the longest fibers fail first. Reflexes gone, toes numb without a line, face and arms weak. Only this column has all of it."
    ],
    faq: [
      ["Can the reflexes be normal in an illness of the roots?", "Early on, yes. In 494 adults with this kind of illness the reflexes in weak limbs were decreased at the first examination in 91%, and in all of them later. Ten people kept normal reflexes in their weak arms[@Fokke2014]."],
      ["What else takes the reflexes away within days?", "Low potassium during an attack[@Statland2018], a tick, porphyria[@GandhiMehta2021], and a cord in its first days of shock. His potassium was 4.1 while he was weak, the full skin search found no tick, his belly does not hurt, and he has no line on his trunk."]
    ]
  },
  {
    id: "p-q1", phase: 1, slide: "q1", t: 1, title: "Question 1: what does this?",
    say: "The damage sits in the roots and nerves, everywhere at once: legs, arms, neck, face and throat. Healthy on Sunday, in a stair chair on Friday. What does that to a man in four days?",
    ask: "Vote. Then name the one fact that convinced you.",
    consider: [
      "The tempo. Hours would suggest a clot or a bleed, months a slow neuropathy. Days fit an immune attack.",
      "The diarrhea, two weeks before the first weak step.",
      "It has a name. Write it down if you know it. We say it when the proof is in, on Day 11."
    ]
  },
  {
    id: "p-engine", phase: 1, tab: "exam", t: 0.5, title: "What the findings did to the list", act: { rp: "engine" },
    say: "The panel on the right has counted every answer and every sign since you opened the chart, the normal ones included. When the page came in, fear and functional weakness led the list. Open “Evidence so far” and look at how the bars moved.",
    ask: "Which single finding moved the list most?",
    consider: [
      "The missing reflexes. Fear can make a person weak in the examination, but it does not take the reflexes away.",
      "The normal findings worked too: no line on the trunk, a strong sphincter, a full effort.",
      "The engine is a teaching model. It counts what you found; it does not know what you forgot to look for."
    ]
  },
  {
    id: "p-pairs", phase: 1, slide: "pairs", t: 1, title: "Try it yourself: your neck, then one breath",
    say: "Find a partner. Lean back, bring your chin to your chest, and hold it there against your partner’s hand. Then breathe in with Kenji, as deeply as you can, and count aloud with him, two numbers a second. When he stops, go on until your next breath has to come.",
    ask: "How far did you get on one breath?",
    consider: [
      "A count of 25 or more suggests normal breathing muscles[@Elsheikh2016].",
      "He reached 19, 18 and 19 in three tries.",
      "He holds his head up for 12 seconds. The neck gets its nerves right above those of the diaphragm. In 1,133 people with this kind of illness, a weak neck was one of the signs that announced the ventilator[@Luijten2023]."
    ]
  },
  {
    id: "p-q2", phase: 1, slide: "q2", t: 1, title: "Question 2: the next number",
    say: "The monitor says 98%, as it has since the ambulance. He breathes 24 times a minute, and the emergency department reads that as fear. You can send for one measurement now.",
    ask: "Vote. Which one do you want first?",
    consider: [
      "Blood gas: his carbon dioxide will be low, because he breathes fast. It returns to normal only when he tires, and by then it is late[@Orlikowski2004].",
      "Peak flow looks for narrow airways, as in asthma. The saturation looks at the lungs. He has neither problem.",
      "Vital capacity, the deepest breath he can take, measures the muscles that fill the lungs."
    ]
  },
  {
    id: "p-measure", phase: 2, tab: "results", t: 1, title: "14:00: his deepest breath",
    act: {
      rsel: "bed", ord: ["fvc-nif", "abg", "c-resp", "c-nicu", "nur-npo", "nur-aspiration", "nur-hob30", "nur-neuro-q4h"],
      hold: { until: "p-tap", ids: ["lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram"] },
      clock: { t: "Day 0, 14:45", k: [["Vital capacity, 14:00", "2.5 L"], ["Saturation", "98%"], ["Discharge", "canceled 14:20"]] }
    },
    say: "The respiratory therapist holds his lips closed with two fingers, because the air leaks at the corners. Best of three: 2.5 liters. Breathing in he pulls with 48, breathing out he pushes with 62 cm H₂O. The discharge is canceled, and with it the lorazepam that had been ordered against his fear. From now on he takes nothing by mouth. The neuro ICU has one bed left and holds it until 17:00.",
    ask: "Is 2.5 liters a good number?",
    consider: [
      "It is about half of what a man of his age and height should move (predicted about 5 L, a teaching estimate).",
      "By weight it is 35 mL/kg, well above the line of 20. Nobody reaches for a tube now.",
      "The second number will say more than the first. A fall of 30% would be 1.75 liters[@Lawn2001].",
      "The lorazepam would have taken away the effort, and the effort was all that kept him breathing."
    ],
    faq: [
      ["Why is the saturation still 98%?", "Because his lungs are healthy. The classical signs of distress come too late to guide you; the vital capacity and the pressures come first[@Orlikowski2004]."],
      ["What does the blood gas add?", "At 14:08 the pCO₂ was 33, low, as it should be in someone who breathes fast. If it climbs back to 40 or 44 while he still breathes fast, that is a warning, even though the number looks normal."]
    ]
  },
  {
    id: "p-lines", phase: 2, slide: "lines", t: 1, title: "The numbers that mean: call me",
    say: "These are the lines to write into the order, so that the night nurse can call without asking for permission. Each scale runs from zero on the left to a healthy value on the right. The dark mark is the line, the dot is Kenji at two in the afternoon.",
    ask: "Which line is he already close to?",
    consider: [
      "The count. It says two things: at 19 or fewer a ventilator is likely at some point, and under 15 failure is near[@Leonhard2019]. The first is a forecast, the second is the call.",
      "The other lines are still ahead of him. One measurement tells you where he is, the next one tells you where he is going. So the same therapist measures every three to four hours."
    ],
    faq: [
      ["Where do the lines come from?", "From 114 people with severe disease of this kind in one intensive care unit. A vital capacity below 20 mL/kg, a pull weaker than 30, a push below 40 cm H₂O, or a fall of more than 30% in any of them, went with respiratory failure[@Lawn2001]."],
      ["Is a count of 19 an alarm by itself?", "It is a reason to measure and to repeat. In 94 people the blood gas stayed safe until a count of 7; at 5, the ventilator was predicted with a sensitivity of 91% and a specificity of 95%[@Kalita2020]."]
    ]
  },
  {
    id: "p-tap", phase: 2, tab: "results", t: 0.5, title: "16:35: the spinal fluid",
    act: { rsel: "csf", release: ["lp", "csf-cells", "csf-prot", "csf-glu", "csf-gram"], clock: { t: "Day 0, 16:35", k: [["Vital capacity, 14:00", "2.5 L"], ["Spinal fluid", "back"], ["ICU bed held until", "17:00"]] } },
    say: "The lumbar puncture was done at 15:30, with a respiratory therapist at his head, because he cannot lie flat for more than 40 seconds. The result is back: 2 cells, protein 38, glucose 66.",
    ask: "What did you want to learn from this fluid, and did you learn it?",
    consider: [
      "Cells. More than 50 would point to an infection or a lymphoma of the roots[@Leonhard2019]. He has 2.",
      "The protein is 38, inside the limits of 15 to 45. How much that says depends on the day you look."
    ]
  },
  {
    id: "p-q3", phase: 2, slide: "q3", t: 1, title: "Question 3: a normal spinal fluid",
    say: "The emergency physician has seen the result and calls. “The tap is normal. So it is not that, and he can go home.” It is a reasonable sentence. The first weak step was two days ago.",
    ask: "Vote. What does this result allow you to do?",
    consider: [
      "To stop would be right only if everyone with this illness already had a raised protein by now.",
      "The tap was done to count cells, and there were two. Go on as planned."
    ]
  },
  {
    id: "p-protein", phase: 2, slide: "protein", t: 1.5, title: "A hundred people, tapped on day one",
    say: "Here are a hundred people with weakness like his, all tapped on the first day of it. Move the slider, then see how many have a raised protein.",
    ask: "How many of the hundred have a raised protein on day one?",
    consider: [
      "49 in one study. A pooled analysis gives 48 for days 0 and 1, and about 80 over all days, in 2,966 people[@Fokke2014 @Lu2026].",
      "The protein needs time: raised in 50 to 70% in the first week and 70 to 90% in the second[@Leonhard2019].",
      "The first tap is done for the cells. In 474 people with this illness, nobody had more than 50[@Fokke2014]."
    ]
  },
  {
    id: "p-risk", phase: 2, slide: "risk", t: 0.5, title: "Who will need a ventilator?",
    say: "Three facts from the bedside predict who will need a ventilator in the first week: how fast the weakness came, whether the face or throat is weak, and how much strength is left. The table gives the points for each. Find his three cells and add them up.",
    ask: "How many points does he have?",
    consider: [
      "Five of seven: two for the two days from the first weakness to the hospital, one for a weak face and throat, two for a sum score of 40. With a sum of 41 it would be four, and another band.",
      "With five points or more, 65 of 100 needed a ventilator within a week[@Leonhard2019]."
    ],
    faq: [
      ["How good is the score?", "It was built in 397 people and tested in 191. It told apart those who needed a ventilator from those who did not with an area under the curve of 0.84 and 0.82[@Walgaard2010]."],
      ["Do you count from the tingling or from the weakness?", "From the weakness. Counted from the tingling, he would have 4 points and a risk of 24%[@Leonhard2019]. Ask when the first muscle failed, and write down that day."]
    ]
  },
  {
    id: "p-dispo", phase: 2, tab: "dispo", t: 1.5, title: "16:50: where does he sleep tonight?",
    act: { clock: { t: "Day 0, 16:50", k: [["Vital capacity", "2.5 → 2.3 L"], ["Spinal fluid", "normal"], ["ICU bed", "10 more minutes"]] } },
    say: "The second number came in at 16:45: 2.3 liters. Before you can tell anyone, the bed office calls. The spinal fluid is normal and the saturation is 98%. Can he go to the observation unit, on a pulse oximeter?",
    ask: "Choose where he sleeps, and name your strongest reason.",
    consider: [
      "Observation with an oximeter: the alarm is set at 92%. It would have stayed silent all night.",
      "Neuro ICU: fast progression, a weak throat and cough, a falling vital capacity, and an unstable pressure. Any one of these is a published reason for intensive care[@Leonhard2019]. He has all four."
    ]
  },
  {
    id: "p-q4", phase: 3, slide: "q4", t: 1, title: "Question 4: the treatment",
    act: { dispo: "icu", clock: { t: "Day 0, 17:40", k: [["Bed", "Neuro ICU 6"], ["Vital capacity", "2.3 L"]] } },
    say: "The neuro ICU took him at 17:05. He is awake, propped up at 45 degrees, and swallows his own saliva. His blood for every test was drawn before any treatment. Now you choose the treatment.",
    ask: "Vote. What do you start tonight?",
    consider: [
      "Immunoglobulin or plasma exchange, one of them. He cannot walk ten meters without help, and that is when you treat[@Leonhard2019].",
      "Tonight, because treatment belongs in the first two weeks of weakness[@vanDoorn2023], and a nerve study now is often not diagnostic[@Gordon2001]."
    ],
    faq: [
      ["Will it work tonight?", "No. It shortens the illness; it does not switch it off. He kept getting weaker for four more days while it ran. Tell the family that before they see it."],
      ["Do we need the IgA level first?", "Not for the first dose. Reactions in people without IgA are rare and were reported in people with immune deficiency[@Williams2017]. Have epinephrine in the room for the first hour."]
    ]
  },
  {
    id: "p-helps", phase: 3, slide: "helps", t: 1.5, title: "What has been tested",
    say: "Eight comparisons from trials and reviews. They measured different things, so there are two scales, and nothing is added together. Click a row to see the trial behind it.",
    ask: "Which row would you show a family who asks for everything?",
    consider: [
      "The first: plasma exchange against no treatment, 623 people. It is the proof that treating changes the course[@Chevret2017].",
      "The second: immunoglobulin matched it. The difference was 0.02 of a grade (95% CI −0.20 to 0.25) in 536 people[@Hughes2014].",
      "The rest answer the wish for more: one treatment after the other, steroids, and one drug against complement (blood proteins that antibodies switch on) added nothing. A second complement drug beat placebo and is known only from conferences and a company release[@Kroon2026 @Annexon2026]."
    ],
    faq: [
      ["Why immunoglobulin and not plasma exchange?", "They work equally well. Immunoglobulin needs no large line and no machine, can start tonight, and is finished more often[@Hughes2014]. His unstable pressure would not like shifts of volume."],
      ["Will the new complement drug replace them?", "Not on this evidence. The trial compared it with placebo in people who received neither immunoglobulin nor plasma exchange[@NCT04701164]."],
      ["Why do steroids fail in an inflammation?", "Nobody knows for certain. By mouth they were worse than nothing: 0.82 of a grade less improvement (95% CI 0.17 to 1.47), in 120 people[@Hughes2016]."]
    ]
  },
  {
    id: "p-order", phase: 3, tab: "orders", t: 1, title: "Sign tonight’s orders",
    act: { ocat: "set:s-icu" },
    say: "Three order sets fit tonight: the respiratory watch, the first course of immunoglobulin, and an extended blood panel for rare neuropathies. “Pend the whole set” puts a set on the right, with its price at the 2026 Medicare rate. Nothing counts until you sign.",
    ask: "Pend the sets, compare the prices, and sign what he needs tonight.",
    consider: [
      "The respiratory watch: 14 orders for about $10. Vital capacity every four hours, telemetry, nothing by mouth, eye ointment, a letter board. Tonight these matter most. He practices while he can still speak: eyes up is yes, eyes down is no.",
      "The immunoglobulin set: 9 orders for about $14,600, nearly all of it the drug. It also draws the blood tests that must come before the first drop, because the donors’ antibodies arrive with it[@Lu2018].",
      "The extended panel: 30 tests for about $2,550. None of them would change what you do tonight."
    ],
    faq: [
      ["Who gets the first dose, and when?", "He did, at 21:00, seven hours and twenty minutes after neurology first saw him. The lumbar puncture, the blood, the bed, the consent and the pharmacy took that long."]
    ]
  },
  {
    id: "p-board", phase: 3, slide: "board", t: 2, title: "The night, as the monitors saw it",
    act: {
      ord: ["nur-fvc-q4h", "nur-tele", "nur-eye", "nur-comm", "nur-scd", "tx-enox-ppx", "nur-io", "nur-bp-goal", "nur-alertcard", "tx-ivig", "tx-apap", "coag", "hiv", "hbv", "hcv", "crp", "art-line"],
      hold: { until: "p-talk", ids: ["c-anes", "c-pharm", "igs"] },
      clock: { t: "Day 0, 21:00", k: [["Immunoglobulin", "first drop at 21:00"], ["Vital capacity, 20:00", "2.1 L"], ["Saturation", "98%"]] }
    },
    say: "This is the night from Friday 14:00 to Saturday 11:00. The first line is the one that everybody watches. Below it come the lines nobody sees unless somebody measures.",
    ask: "Start the clock. Say “now” when you would put in the tube.",
    consider: [
      "At 04:00 the vital capacity was 1.7 liters, down by a third. The nurse called the attending at home, as the order said. At 09:00 it was 18 mL/kg, and the team decided on rounds at 09:10.",
      "At 11:00: 1.1 liters, a pull of 28, a count of 9, a pCO₂ of 44, and a saturation of 97%. The tube went in at 11:24.",
      "The decision came in time. The two hours until the tube were the outer limit, in the words of the team."
    ],
    faq: [
      ["Why not put the tube in earlier?", "Too early has a price as well. In a trial of 50 people, starting the ventilator at once did not prevent pneumonia (40% against 36%), and nine of the 25 who waited never needed it[@Melone2020]."]
    ]
  },
  {
    id: "p-q5", phase: 3, slide: "q5", t: 1, title: "Question 5: four plans for one tube",
    act: { clock: { t: "Day 1, 09:10", k: [["Vital capacity, 09:00", "1.3 L, 18 mL/kg"], ["Saturation", "98%"], ["Decision", "a tube this morning"]] } },
    say: "Saturday, 09:10. He will be intubated this morning, calmly and by plan. Four colleagues, four plans. Each of them has worked before, in somebody else.",
    ask: "Vote. Whose plan do you follow?",
    consider: [
      "Succinylcholine is the drug many hands reach for, because it is fast and gone in minutes. When muscle loses its nerve, receptors spread over its whole surface. One dose opens them all, and potassium pours out of the muscle into the blood[@Martyn2006].",
      "A breathing mask needs lips that seal and a throat that clears saliva. He has neither."
    ],
    faq: [
      ["How long does the risk last?", "Longer than the weakness. A pregnant woman who had already recovered from this illness had a cardiac arrest after succinylcholine[@Feldman1990]. That is why the warning goes on a card in his wallet."],
      ["What if the tube does not go in, and rocuronium lasts an hour?", "Sugammadex reverses it within minutes[@Radkowski2024]. It lies beside the drug before the first milligram is given."]
    ]
  },
  {
    id: "p-talk", phase: 3, slide: "talk", t: 1.5, title: "The talk before the tube",
    act: { release: ["c-anes", "c-pharm"], clock: { t: "Day 1, 09:50", k: [["Vital capacity, 09:00", "1.3 L, 18 mL/kg"], ["Saturation", "98%"], ["Tube", "planned for today"]] } },
    say: "Before the tube, a conversation. Thirty-five minutes at the bedside, sitting down, with Naomi there. It began with a question to him.",
    ask: "What do you think he answered? Then read the lines aloud to a neighbor, one of you as Kenji.",
    consider: [
      "“Your brain is fine” matters to a man who cannot move.",
      "How he will speak was settled before he lost his voice. They practiced it with both of them.",
      "What you do not know, said out loud. He asked: “What if it does not come back?” The answer: “Then we talk again, with Naomi, in two weeks, and nothing is decided behind your back.”"
    ],
    faq: [
      ["Can he consent in this state?", "Yes. He is awake, understands what will happen and why, and says it back in his own words. The nurse steadies his hand while he signs. He agrees to a ventilator “for a while, if it comes out again”. Naomi speaks for him if he cannot."]
    ]
  },
  {
    id: "p-tube", phase: 3, tab: "results", t: 0.5, title: "Saturday, 11:24: the tube",
    act: {
      rsel: "proc", ord: ["intubation", "vent", "tx-etomid", "tx-rocuronium", "tx-phenyleph"],
      clock: { t: "Day 1, 12:15", k: [["Last vital capacity", "1.1 L, 15 mL/kg"], ["Tube in", "11:24, first pass"], ["pCO₂", "44, now 39"]] }
    },
    say: "At 10:40 he called his daughter, and the nurse held the phone. At 11:24 the tube was in. The lowest saturation was 98%. His pressure fell to 92/54, and one syringe of phenylephrine brought it back. Read the report as the next team would.",
    ask: "What had to be ready before the first drug went in?",
    consider: [
      "Rocuronium drawn up, its reversal drug beside it, and succinylcholine out of the room.",
      "The arterial line, running since Friday evening, and phenylephrine in a syringe. The drugs for a tube open the vessels, and his cannot close.",
      "A way to speak. Eyes up is yes, eyes down is no, then the letter board. His first word on it was SOUP."
    ]
  },
  {
    id: "p-storm", phase: 3, slide: "storm", t: 1, title: "His pressure will not hold still",
    act: { ord: ["c-cards"], clock: { t: "Day 2, 16:30", k: [["On the ventilator", "since Day 1"], ["Arterial line", "since Friday 19:10"]] } },
    say: "The tube is in, and his breathing is safe. His pressure is not: the nerves that steady the heart and the vessels are inflamed like the others. Go back to Friday evening, 22:15, and look at his arterial line, a thin tube in an artery that shows every beat.",
    ask: "186/104, and nobody knows why. What do you do first?",
    consider: [
      "Look for what set it off, and stop it. That evening it was a bladder with 380 mL in it. Ten minutes after the catheter the pressure was 138/82.",
      "Labetalol works for hours. The next swing goes the other way, and the drug is still there[@Zaeem2019].",
      "On Day 2 the suction tube stopped his heart for six seconds. The answer was to stop the suction. He needs no pacemaker: his heart is healthy, and the cause is expected to heal."
    ],
    faq: [
      ["How common is this?", "Autonomic trouble was found in 49 of 118 people in one hospital[@Singh2020]. In an older series, 11 of 33 people on a ventilator had a serious disturbance of the heart rhythm, and seven of them died. Pauses after suction often came before[@Winer1988]."]
    ]
  },
  {
    id: "p-wire", phase: 3, slide: "wire", t: 1.5, title: "How a nerve study finds the damage",
    act: { clock: { t: "Day 3, 10:00", k: [["Weakness", "day 5"], ["On the ventilator", "2 days"], ["Sum score", "16 of 60"]] } },
    say: "Monday, the first day the nerve laboratory is open. Before you read his study, see how one is made. This is the nerve to a right foot, drawn as six wires with a coat. Three recordings sit below. Strip the coat from one stretch, predict which recording changes, and then send a shock.",
    ask: "No electrode reaches the roots. Which recording tests them all the same?",
    consider: [
      "The echo, called the F wave. The signal runs up to the cord and comes back down. If the roots do not conduct, it never returns.",
      "A coat lost near the foot makes the answer late: a long distal latency. A coat lost on the way makes it slow, and some wires stop altogether: a block."
    ]
  },
  {
    id: "p-ncs", phase: 3, tab: "results", t: 0.5, title: "Now read his nerve study yourself",
    act: { rsel: "neph", ord: ["ncs-emg"], report: ["ncs-emg"], clock: { t: "Day 3, 10:00", k: [["Weakness", "day 5"], ["On the ventilator", "2 days"], ["Sum score", "16 of 60"]] } },
    say: "These are his traces. The report stays folded until you have looked.",
    ask: "Which of the three recordings are abnormal in him, and where is the coat gone?",
    consider: [
      "All three. At the foot the answer starts after 8.1 ms (limit 6.5): the last stretch is slow.",
      "From knee to ankle the signal runs at 34 meters a second (limit 38), and more than half of the response is lost on the way, from 2.6 to 1.1 mV: some fibers block.",
      "No echo in any of four nerves, and no H reflex, the ankle jerk drawn by a machine. The roots do not conduct.",
      "The sensory response of the calf is normal while those of the hand are small. In people with weak limbs, this pattern is rare outside this group of illnesses[@Derksen2014]."
    ],
    faq: [
      ["Would a study on Friday have helped?", "Rarely. In the first week the H reflex was absent in 30 of 31 people, but a definite diagnosis was possible in only 55%, and seldom before the fifth day[@Gordon2001]."],
      ["What are fibrillations, and why does he have none?", "Small discharges of muscle fibers that have lost their nerve, seen with a needle. They take two to three weeks to appear. On day 5 their absence does not prove that the wires will survive."],
      ["What are the Hadden criteria?", "A published set of limits for delay, speed and block. They sort a study into damage to the coat or damage to the wire. Two sets of such limits put a different name on about one study in three[@Arends2024], and the treatment is the same."]
    ]
  },
  {
    id: "p-mri", phase: 3, tab: "imaging", t: 1, title: "The scan that had to wait",
    act: { ord: ["mri-spine-wwo"], viewer: { order: "mri-spine-wwo", series: "l_t1post", findings: false }, clock: { t: "Day 3, 17:10", k: [["Question", "is it the cord?"], ["Bladder", "catheter since Friday 22:15"], ["Airway", "safe"]] } },
    say: "On Friday night he could no longer pass urine, and a bladder that fails early can be a sign of the cord. He could not lie flat for fifty minutes then. Now the tube protects him. Compare the series before and after contrast dye (gadolinium), then use “Find it yourself”.",
    ask: "Is the cord normal, and what is bright after contrast that was not bright before?",
    consider: [
      "The cord is normal from the neck to its tip. The question that his bladder raised is closed.",
      "Thin, smooth, bright lines run along the roots below the cord: the dye leaks where they are inflamed. Lumps or clumped roots would point to a tumor or an infection.",
      "On a cut across, the front roots are brighter than the back ones. The front roots carry movement, and movement is what he has lost most."
    ],
    faq: [
      ["How often do the roots light up?", "In 20 of 24 people in one series, on average 13 days after the start[@Gorson1996]. It fits the illness; it does not prove it."]
    ]
  },
  {
    id: "p-days", phase: 3, slide: "days", t: 1, title: "Day 5: the lowest point",
    act: { clock: { t: "Day 5, 09:30", k: [["Sum score", "12 of 60"], ["On the ventilator", "since Day 1"], ["Immunoglobulin", "last dose on Day 4"]] } },
    say: "Day 5. He is awake, on the ventilator, with a sum score of 12. This grid holds every examination since Monday, with the breath in the middle. Read it backward: what did it already show on Friday afternoon?",
    ask: "Follow the first dark cell in every row. What do they draw?",
    consider: [
      "A staircase that climbs from the ankles to the breath in five days.",
      "The face and the neck went down together with the breath. That is why they belong in the first examination.",
      "The eyes and the pupils never changed. The lowest point comes within two weeks in 80% of people with this illness, and within four in 97%[@Fokke2014]."
    ]
  },
  {
    id: "p-q6", phase: 4, slide: "q6", t: 1, title: "Question 6: ten days, and no gain",
    act: { hold: { until: "p-vent", ids: ["nodal"] }, clock: { t: "Day 10, 10:00", k: [["Sum score", "12 of 60, since Day 5"], ["On the ventilator", "9 days"], ["Immunoglobulin", "last dose on Day 4"]] } },
    say: "Day 10. Nothing has moved since Day 5. Naomi has read about a second course of immunoglobulin, and the intensive care team asks the same question.",
    ask: "Vote. Which sentence do you say to Naomi?",
    consider: [
      "A second course did not help 93 people with an outlook like his, and serious events were more common, 35% against 16%[@Walgaard2021].",
      "Plasma exchange now would wash out much of what he was given.",
      "“Has it failed?” is the question behind hers. About four in ten people are no better four weeks after treatment, and the lowest point can last for weeks[@Leonhard2019]. Day 10 without change is within the usual course."
    ],
    faq: [
      ["When would you treat again?", "If he holds or improves, and then clearly gets worse within eight weeks of the first weakness. In one study this happened after a median of 18 days (range 10 to 54)[@Ruts2010b]. After eight weeks, or a third time, think of a chronic inflammatory neuropathy that began fast."],
      ["Should we look for a rarer antibody?", "On Day 10 nothing had begun to recover, so the team asked for antibodies against the proteins beside the node, the gap in the coat of a nerve, in serum frozen before the first dose. They came back negative on Day 24. A positive result would have changed the treatment[@vanDoorn2023]."]
    ]
  },
  {
    id: "p-results", phase: 4, tab: "results", t: 0.5, title: "The late results",
    act: { rsel: "new", ord: ["stool-pcr", "lp-repeat", "gm1"], clock: { t: "Day 11, 10:00", k: [["On the ventilator", "10 days"], ["Sum score", "12 of 60"], ["Pneumonia", "treated since Day 8"]] } },
    say: "The last answers are in. The laboratory had refused his first stool sample because it was formed, and a phone call got the second one through. A second lumbar puncture was done on Day 9, because he had a fever and was not getting better.",
    ask: "Which of these results changes what you do today?",
    consider: [
      "The stool: Campylobacter jejuni. It explains the illness, and it asks for nothing: the diarrhea is long over.",
      "The antibody against GM1, a sugar on motor nerves: 62, above the limit of 29. It fits the germ. The guideline sees little use for it in typical cases[@vanDoorn2023].",
      "The second spinal fluid: 3 cells and a protein of 168. Nine days later the fluid looks like the textbook.",
      "None of them asks for a new treatment."
    ]
  },
  {
    id: "p-dx", phase: 4, slide: "dx", t: 1, title: "The name",
    say: "Now the illness gets its name. Four pieces stand side by side, and each of them arrived on a different day.",
    ask: "Which piece was enough to treat him on the first evening?",
    consider: [
      "The first: weakness on both sides, moving within days, with the reflexes gone. The other pieces confirmed it, days later.",
      "The spinal fluid and the nerve study were not wrong on the first day. They were early."
    ],
    faq: [
      ["What does Brighton level 1 mean?", "The highest level of certainty in criteria that were made for vaccine safety: the clinical picture, the spinal fluid and the nerve studies all agree. Among 335 people with complete data, 61% reached it[@Fokke2014]."],
      ["How often is it missed in the emergency department?", "In 69 people it was suspected at the first emergency visit in 49%[@Dubey2016]. When the neurologist did not suspect it either, intubation and lasting weakness were more frequent."]
    ]
  },
  {
    id: "p-mimic", phase: 4, slide: "mimic", t: 1, title: "From the gut to the nerve",
    say: "Two weeks before his legs failed, his immune system was fighting a germ in his gut. The germ wears chains of sugar on its surface, and the immune system learned to grip the tip of those chains. Then it met three chains on human cells.",
    ask: "Which of the three will the antibody grip?",
    consider: [
      "Compare the tips. One human chain ends in the same four sugars, in the same order. It sits on motor nerves, at the gaps in their coat[@Yuki2004].",
      "There the antibody calls in complement, and the signal stops[@vanDoorn2008].",
      "It is rare. After this infection about 30 in 100,000 people get this illness[@McCarthy2001]. The germ has to meet the right immune system."
    ]
  },
  {
    id: "p-vent", phase: 4, slide: "vent", t: 1, title: "The way off the machine",
    act: { clock: { t: "Day 40, 10:00", k: [["First gain", "Day 15, both wrists"], ["Last night on the ventilator", "Day 26"], ["Tube", "out since Day 38"]] } },
    say: "Day 0 to Day 38 in one line. A tracheostomy, a tube through the neck, replaced the one in his mouth on Day 13. On Day 15 both wrists slid on the sheet, the first gain in ten days. Day 26 was his last night on the ventilator.",
    ask: "Go back to Day 10. What could you have told Naomi about how long he needs the machine?",
    consider: [
      "Weeks, and nobody can give a date. Say both halves of the sentence.",
      "Where to look first. She had been told that she would see it in his hands before anything else.",
      "57% of people ventilated for this illness in France had a tracheostomy[@Thille2025]. It is a step on the way, and no sign that he is lost."
    ]
  },
  {
    id: "p-year", phase: 4, slide: "year", t: 1, title: "A year in one grid", opt: true,
    act: { clock: { t: "Day 120, 10:00", k: [["Sum score", "54 of 60"], ["Cane", "outdoors only"]] } },
    say: "The same grid, one year long. The blue bars mark the first gain in each row.",
    ask: "Which row comes back last?",
    consider: [
      "The ankles, where it began.",
      "At one year it is 58 of 60. The ankle reflexes are still missing, and he does not need them."
    ]
  },
  {
    id: "p-clinic", phase: 4, tab: "notes", t: 0.5, title: "One year later",
    act: { note: "n-clinic", clock: { t: "Month 12", k: [["First weakness", "one year ago"], ["Sum score", "58 of 60"], ["Work", "full shifts"]] } },
    say: "At four months he walks ten meters without his cane, and by two in the afternoon he feels like a phone at five percent. At one year he works full shifts. He runs as far as the second lamp post, beside a bicycle without training wheels. Emi waits there for him.",
    ask: "What belongs in his record for the rest of his life?",
    consider: [
      "No succinylcholine. The risk can outlast the weakness.",
      "The first evening he asked what comes next. Now you know what to say: in Europe and the Americas 83 of 100 walk without help after a year (334 of 404)[@Doets2018], and the tiredness often lasts longer than the weakness.",
      "Come the same day if tingling and weakness start to climb again. The illness returns in 2 to 5 of 100 people[@Leonhard2019].",
      "He is not banned from vaccines. In 550 people with this illness six had it twice, and none of the six had been vaccinated in the two months before[@Baxter2012]."
    ]
  },
  {
    id: "p-outcome", phase: 4, slide: "outcome", t: 1, title: "What you could have told him", opt: true,
    say: "On the first evening he asked you what comes next. Here are a hundred people with his illness, one year later.",
    ask: "How many of them walk without help? Write your number down before you go on.",
    consider: [
      "In Europe and the Americas, 83 (334 of 404)[@Doets2018].",
      "For people who needed a ventilator the road is longer[@Witsch2013].",
      "Talk about the tiredness before he goes home. It is common, and it is not laziness."
    ]
  },
  {
    id: "p-q7", phase: 4, slide: "q7", t: 1, title: "Question 7: the next page",
    say: "Another evening, another page from the same emergency department. A woman of 34 with double vision since yesterday. Today her arms are weak. Her chart says: anxious, breathing fast.",
    ask: "Vote. From which end did her weakness start?",
    consider: [
      "From the top: eyes, throat, neck, arms. His came up from the feet and took the reflexes with it.",
      "The dry mouth and the large pupils come from the same block: nerve endings that cannot release acetylcholine."
    ]
  },
  {
    id: "p-miss", phase: 4, slide: "miss", t: 0.5, title: "Do not miss",
    say: "Five steps that looked reasonable at the time. Each would have hurt him.",
    ask: "Which of these would you have taken this afternoon?",
    consider: [
      "The oximeter, for many of us. It is the number everybody trusts.",
      "The bladder is the quiet one. The catheter was right. The mistake would have been to stop thinking about the cord once it was in."
    ]
  },
  {
    id: "p-cost", phase: 4, slide: "cost", t: 0.5, title: "What it cost", opt: true,
    say: "The bars compare your orders today, what the team ordered in the real course, and a careful pathway.",
    ask: "Where would you save, and what would you never cut?",
    consider: [
      "The tests are small: all tests and procedures together come to about $4,600.",
      "Never cut the vital capacity every four hours and the letter board. They cost almost nothing."
    ]
  },
  {
    id: "p-debrief", phase: 4, tab: "debrief", t: 0.5, title: "What you did today", opt: true,
    say: "The debrief sets your orders beside the team’s and the pathway’s. It also lists the questions nobody asked, ordered by how much they would have told you.",
    ask: "Which question would you ask first next time?",
    consider: [
      "Questions about the breath and about the weeks before. Both cost nothing, and both were missing from the first note."
    ]
  },
  {
    id: "p-take", phase: 4, slide: "take", t: 1, title: "Three things to keep",
    say: "Three points to take home. Say yours before you look at mine.",
    ask: "What will you do differently on the next page like this one?"
  },
  {
    id: "p-q8", phase: 4, slide: "q8", t: 1, title: "Question 8: the last patient",
    say: "One last patient, and the same lesson. A student of 26 had a cold three days ago. Since this morning he sees double, and he walks with his feet wide apart. His strength is full. His reflexes are gone.",
    ask: "Vote. And what do you measure before he leaves?",
    consider: [
      "Eyes that do not move, an unsteady walk and lost reflexes: Miller Fisher syndrome, a relative of Kenji’s illness[@Leonhard2019].",
      "In about 15 of 100 it goes on to weak limbs[@Leonhard2019]. So he gets what Kenji got: a breath count, a vital capacity, and a bed where someone repeats them.",
      "Antibodies against GQ1b support the diagnosis[@vanDoorn2023]. Send them; do not wait for them."
    ]
  },
  {
    id: "p-quiz", phase: 4, slide: "quiz", t: 7.5, title: "Team quiz",
    say: "Fifteen questions, by show of fingers. The count of right answers runs at the top."
  }
],

slides: [
  {
    id: "title", cls: "s-navy s-cover", kicker: "Consult · Emergency department", title: "Legs like rubber",
    html: `<div class="cover-l"><p class="lede">An emergency department consult, worked through together.</p>
<blockquote class="pull">“41M, four days of low back pain, says his legs feel weak. Lumbar MRI normal, CK normal. Very anxious, hyperventilating, heart rate 118. Neuro exam grossly nonfocal. OK to go home with an outpatient EMG?”<cite>Emergency Medicine, 13:10</cite></blockquote>
<div class="presenter" contenteditable="true" spellcheck="false">Jonadab Silva, MD, PhD · Neurology · Yale</div>
<div class="startbox"><button type="button" class="btn big" data-act="g-next">Start</button><button type="button" class="btn big ghost" data-act="study-start">Study alone</button><span class="hint">→ next · ← back · G glossary · O overview · N notes · F full screen</span></div></div>
<div class="cover-r"><figure class="fig"><img src="img/portrait.svg" alt="Drawing of the patient, a man with short black hair and a short beard"></figure></div>`,
    notes: "About 40 minutes of case and teaching, then a team quiz of 7 to 8 minutes. Four steps near the end are optional: the year in one grid, the outlook, the cost and the debrief. One sequence for everything: → moves through chart and slides. The bar at the bottom compares the plan with the timer. Do not name the illness before the slide “The name”, and do not mention breathing measurements before Question 2."
  },
  {
    id: "goals", kicker: "The next 50 minutes", title: "You are the neurology consult team",
    html: `<div class="cols2 wide-l big"><div><p class="leadin">By the end you can</p>
<div class="nb"><span class="n">01</span><div><h4>Place a weak leg</h4><p>Cord, root, junction or muscle, with a hammer and a tuning fork.</p></div></div>
<div class="nb" style="margin-top:58px"><span class="n">02</span><div><h4>Choose the right bed for the night</h4><p>With numbers that still hold at four in the morning.</p></div></div>
<div class="nb" style="margin-top:58px"><span class="n">03</span><div><h4>Treat with what works</h4><p>And say no to the rest, with the evidence.</p></div></div></div>
<div class="sep"><h4 class="lab">How this works</h4><ul class="plain" style="line-height:1.7"><li>The chart is live. Ask him anything, examine him, order what you like.</li><li>Votes by fingers, held against your chest. Nobody is called on.</li><li>Once you will use your own breath and your own neck.</li><li>An unfamiliar word? G opens the glossary.</li></ul></div></div>`,
    notes: "Thirty seconds, then into the chart."
  },
  {
    id: "face", kicker: "Examination", title: "Weak on both sides looks like nothing at all",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"face","person":"gbs","face":{"side":"both","type":"peripheral","grade":0.45},"tests":["close","puff","teeth"],"auto":true}'></div>
<div class="sep side"><h4 class="lab">What you see</h4><ol class="chk"><li data-cur="0"><b>At rest.</b> A flat, still face. Both halves match, so nothing stands out.</li><li data-cur="1"><b>Eyes squeezed shut.</b> The lashes stay in sight. A normal squeeze buries them.</li><li data-cur="2"><b>Cheeks full of air.</b> It leaks at both corners.</li><li data-cur="3"><b>Teeth.</b> A small smile, the same on both sides.</li></ol>
<div class="strip frag">The note says “face symmetric”. It was: both sides are equally weak.</div></div></div>`,
    notes: "Ask the room to squeeze their own eyes shut and look at a neighbor: the lashes disappear. Then show his."
  },
  {
    id: "places", kicker: "Where is the lesion?", title: "One weak foot, four places it can come from",
    html: `<div data-anim="gbs-places"></div>`,
    notes: "Two predictions are built in: let the room answer before each reveal. At step 7 his findings fill the last column; the room picks the column by fingers, one to four."
  },
  {
    id: "q1", spoil: 1, kicker: "Question 1 · vote with your fingers", title: "Roots and nerves, both sides, in four days. What does that?",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="bodymap" data-opts='{"view":"front","story":false,"caption":false,"labelSide":"none","w":700,"h":560,"weak":{"face-upper-R":4,"face-upper-L":4,"face-lower-R":4,"face-lower-L":4,"neck-R":4,"neck-L":4,"shoulder-R":4,"shoulder-L":4,"upperarm-R":4,"upperarm-L":4,"forearm-R":4,"forearm-L":4,"hand-R":4,"hand-L":4,"hip-R":3,"hip-L":3,"thigh-R":3,"thigh-L":3,"leg-R":2,"leg-L":2,"foot-R":2,"foot-L":2},"reflex":{"biceps":[1,1],"triceps":[0,0],"knee":[0,0],"ankle":[0,0]}}'></div><figcaption>Kenji, Friday 13:40. Darker means weaker; the numbers are reflexes, 0 to 4.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>An abscess or tumor on the cord, above the scan<small>The scan starts at T11, so one could hide there. It would leave a line on the trunk, and it cannot weaken a face.</small></span></li>
<li class="opt ok"><b>B</b><span>His own immune system, after an infection</span></li>
<li class="opt"><b>C</b><span>A poison at the junction: botulism, or a tick<small>Both weaken within days. The feeling stays normal there; his toes are numb. No tick was found.</small></span></li>
<li class="opt"><b>D</b><span>Potassium that has fallen too low<small>It can take strength and reflexes within hours. His was 4.1 while he was weak.</small></span></li></ol>
<div class="strip frag"><b>B.</b> It attacks roots and nerves: both sides, within days, reflexes gone, an infection two weeks before. An illness of this kind is the most common cause of acute flaccid (limp) paralysis worldwide[@Leonhard2019].</div>
<div class="strip c frag">It is still climbing. The next question is how far up it has gone.</div></div></div>`,
    notes: "Vote, thirty seconds with a neighbor, vote again. Each of A, C and D is a sound idea that one bedside finding excludes: ask the room which one."
  },
  {
    id: "pairs", kicker: "Try it yourself", title: "Your neck and your breath against his",
    html: `<div class="cols2 w-fig"><div data-anim="rig" data-opts='{"scene":"breath","person":"gbs","actions":["neck","count"],"neck":{"hold":12,"mrc":"4"},"count":{"count":19},"auto":true}'></div>
<div class="sep side"><h4 class="lab">In pairs, half a minute each</h4><ol class="chk"><li data-cur="0"><b>Neck.</b> Lean back. Bring your chin to your chest and hold it against your partner’s hand. He holds for 12 seconds, at 4 of 5.</li><li data-cur="1"><b>Breath.</b> Breathe in as deeply as you can and count aloud with him. When he stops, go on.</li></ol>
<div class="strip frag"><b>He stops at 19,</b> and his voice fades after 15. A count of 25 or more suggests normal breathing muscles[@Elsheikh2016].</div></div></div>`,
    notes: "Explain the count while the neck is on the screen: he starts to count two seconds after the next press, and the room counts with him. “Again” starts him once more. Keep it to a minute."
  },
  {
    id: "q2", spoil: 1, kicker: "Question 2 · vote with your fingers", title: "98% on the monitor. Which number do you want next?",
    html: `<div class="cols2 even"><div><div class="stat"><b>98%</b><span>oxygen saturation on room air, unchanged since the ambulance</span></div><div class="stat" style="margin-top:56px"><b>24</b><span>breaths a minute, shallow, read as fear</span></div><div class="stat" style="margin-top:56px"><b>118</b><span>heart beats a minute, unchanged by a liter of fluid</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Arterial blood gas<small>The CO₂ of a fast breather is low, and it looks normal just when he tires[@Orlikowski2004].</small></span></li>
<li class="opt"><b>B</b><span>Peak flow: how fast he can blow<small>That finds narrow airways, as in asthma, and it needs lips that seal.</small></span></li>
<li class="opt ok"><b>C</b><span>Vital capacity: the deepest breath he can take</span></li>
<li class="opt"><b>D</b><span>The saturation all night, with an alarm at 92%<small>Healthy lungs keep the blood full of oxygen until the muscles give out[@Orlikowski2004].</small></span></li></ol>
<div class="strip frag"><b>C.</b> The saturation watches the lungs. His lungs are healthy. Measure the muscles that fill them.</div>
<div class="strip c frag">Nobody in this hospital had measured them yet.</div></div></div>`,
    notes: "This is the turn of the case. Leave ten seconds of silence after the vote, before the reveal."
  },
  {
    id: "lines", kicker: "How to read a breath", title: "Write down the numbers that mean: call me",
    html: (() => {
      const X = (v, max) => +(12 + v / max * 416).toFixed(1);
      const scale = (max, call, his, end, o = {}) => `<svg viewBox="0 0 440 54" role="img" aria-label="Scale from zero to ${end}: call at ${call}, he is at ${his}" font-family="Arial, Helvetica, sans-serif" font-size="20"><path d="M12 38H428" stroke="#8A99A8" stroke-width="2.5"/><path d="M12 38H${X(call, max)}" stroke="#B9C3CE" stroke-width="12"/><path d="M${X(call, max)} 24V52" stroke="#0F2B4C" stroke-width="4"/><text x="${X(call, max)}" y="17" text-anchor="middle" font-weight="700" fill="#0F2B4C">${call}${o.pc || ""}</text>${o.now ? "" : `<path d="M428 30V46" stroke="#8A99A8" stroke-width="2.5"/><text x="438" y="17" text-anchor="end" fill="#525C68">${end}</text>`}<circle cx="${X(his, max)}" cy="38" r="9.5" fill="#0072B2"/><text x="${o.now ? 438 : X(his, max)}" y="17" text-anchor="${o.now ? "end" : "middle"}" font-weight="700" fill="#0072B2">${o.now || his}</text>${o.hot ? `<g class="frag" data-at="1"><circle cx="${X(his, max)}" cy="38" r="9.5" fill="#B81D24"/><circle cx="${X(his, max)}" cy="38" r="14.5" fill="none" stroke="#B81D24" stroke-width="2.5"/></g>` : ""}</svg>`;
      const row = (name, sub, his, svg, call) => `<tr><td>${name}${sub ? `<br><span class="small muted">${sub}</span>` : ""}</td><td>${his}</td><td>${svg}</td><td>${call}</td></tr>`;
      return `<table class="bt"><colgroup><col style="width:27%"><col style="width:16%"><col style="width:32%"><col></colgroup>
<thead><tr><th>Measure</th><th>Kenji, 14:00</th><th>From zero to healthy*</th><th>Call when</th></tr></thead><tbody>
${row("Deepest breath", "vital capacity, mL per kg", "35 (2.5 L)", scale(70, 20, 35, 70), "below 20 (1.4 L)")}
${row("Pull, breathing in", "MIP, or NIF with a minus sign", "48 cm H₂O", scale(80, 30, 48, 80), "weaker than 30")}
${row("Push, breathing out", "MEP", "62 cm H₂O", scale(80, 40, 62, 80), "below 40")}
${row("Any of these, over time", "", "the first values", scale(100, 70, 100, 100, { pc: "%", now: "now" }), "down by 30% (1.75 L)")}
${row("Count on one breath", "", "19", scale(25, 15, 19, 25, { hot: true }), "under 15")}</tbody></table>
<p class="cap">*About 5 L at his size (a teaching estimate), over 80 cm H₂O, a count of 25 or more[@Elsheikh2016]. Lines from people with severe disease of this kind[@Lawn2001], the count from a review of this illness[@Leonhard2019].</p>
<div class="strip frag" data-at="1"><b>The count.</b> At 19 or fewer a ventilator is likely at some point[@Leonhard2019]. That is a forecast, not yet a call. The other lines are still ahead of him.</div>`;
    })(),
    notes: "Ask each group to write the numbers for a patient of 60 kg: 1.2 L, 30, 40, 30% below the first value, and a count of 15."
  },
  {
    id: "q3", spoil: 1, kicker: "Question 3 · vote with your fingers", title: "2 cells, protein 38: the spinal fluid is normal. What now?",
    html: `<div class="cols2 even"><div><h4 class="lab">16:35, clear fluid, opening pressure 16 cm H₂O</h4><div class="stat"><b>2</b><span>white cells per µL (up to 5)</span></div><div class="stat" style="margin-top:56px"><b>38</b><span>mg/dL protein (15 to 45)</span></div><div class="stat" style="margin-top:56px"><b>66</b><span>mg/dL glucose, with 112 in the blood</span></div></div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Look for another illness: this one raises the protein<small>It does, but it needs days. The next figure shows how many.</small></span></li>
<li class="opt"><b>B</b><span>Repeat the lumbar puncture tomorrow<small>Another needle, the same answer. Tonight’s question is his breathing.</small></span></li>
<li class="opt ok"><b>C</b><span>Go on as planned: this result changes nothing tonight</span></li>
<li class="opt"><b>D</b><span>MRI of the whole spine tonight<small>He cannot lie flat for 50 minutes. No line on the trunk and a strong sphincter speak against the cord.</small></span></li></ol>
<div class="strip frag"><b>C.</b> The tap was done to count cells. Two cells make an infection or a lymphoma of the roots unlikely[@Leonhard2019].</div></div></div>`,
    notes: "Say both sentences the neurologist told the emergency physician: the fluid is normal, and at this hour it is normal in about half the people who have what he has."
  },
  {
    id: "protein", kicker: "Reading the spinal fluid", title: "How many of 100 have a raised protein on day one?",
    html: `<div data-anim="gbs-protein" data-opts='{"first":true}'></div>`,
    notes: "The slider is the vote. The last two steps answer the question behind it: why tap on the first day at all. His second tap, nine days later, comes with the late results."
  },
  {
    id: "risk", kicker: "Who will need a ventilator?", title: "Three bedside facts, scored from 0 to 7",
    html: (() => {
      const hit = '<span class="frag" data-at="1" style="position:absolute;left:-12px;right:10px;top:7px;bottom:7px;border:3px solid #B81D24;border-radius:2px"></span>', td = (t, h) => `<td style="position:relative">${t}${h ? hit : ""}</td>`;
      const row = (name, his, cells, k) => `<tr><td>${name}<br><b style="color:#1A1A1A">Kenji: ${his}</b></td>${[0, 1, 2, 3, 4].map(c => td(cells[c] || "", c === k)).join("")}</tr>`;
      const dots = [[0, "0 to 2 points", 4, "#0F2B4C"], [510, "3 or 4 points", 24, "#0F2B4C"], [1020, "5 to 7 points", 65, "#B81D24"]].map(([x, t, n, c]) => `<text x="${x}" y="20" fill="#1A1A1A" font-weight="700">${t}</text>${Array.from({ length: 100 }, (_, i) => `<circle cx="${x + 9 + (i % 20) * 21.6}" cy="${46 + Math.floor(i / 20) * 21.6}" r="8.2" fill="${i < n ? c : "#DCE2E8"}"/>`).join("")}<text x="${x}" y="178" font-size="26" font-weight="700" fill="${c === "#B81D24" ? "#961720" : c}">${n} of 100${n === 65 ? ": his group" : ""}</text>`).join("");
      return `<table class="bt"><colgroup><col style="width:33%"><col style="width:13.4%"><col style="width:13.4%"><col style="width:13.4%"><col style="width:13.4%"><col></colgroup><thead><tr><th>On arrival</th><th>0 points</th><th>1 point</th><th>2 points</th><th>3 points</th><th>4 points</th></tr></thead><tbody>
${row("From the first weakness to the hospital", "2 days", ["over 7 days", "4 to 7 days", "3 days or less"], 2)}${row("Weak face or throat", "both", ["no", "yes"], 1)}${row("MRC sum score, of 60", "40", ["51 to 60", "41 to 50", "31 to 40", "21 to 30", "20 or less"], 2)}</tbody></table>
<p class="frag" data-at="1" style="margin:14px 0 0;font-size:26px">2 + 1 + 2 = <b>5 of 7 points</b></p>
<div class="frag" data-at="2" style="margin-top:18px"><h4 class="lab">On a ventilator within a week, of 100 people in each group[@Leonhard2019]</h4><svg viewBox="0 0 1456 186" role="img" aria-label="Three groups of one hundred dots: 4, 24 and 65 are filled" font-family="Arial, Helvetica, sans-serif" font-size="21">${dots}</svg></div>
<div class="strip frag" data-at="3" style="margin-top:14px">The score tells you who. The vital capacity tells you when.</div>`;
    })(),
    notes: "Let the room find his three cells before you press. The MRC sum score adds six movements on each side, 0 to 5 each: shoulder, elbow, wrist, hip, knee, ankle. The score was built in 397 people and tested in 191[@Walgaard2010]."
  },
  {
    id: "q4", spoil: 1, kicker: "Question 4 · vote with your fingers", title: "What do you start tonight?",
    html: `<div class="cols2 even"><div><h4 class="lab">Where he stands</h4><ol class="tline"><li><b>Mon</b>Tingling toes, back pain</li><li><b>Wed</b>First weak step, on the stairs</li><li><b>Fri 14:00</b>Vital capacity 2.5 L</li><li><b>Fri 16:45</b>2.3 L</li><li class="now"><b>Fri 17:40</b>Your choice</li></ol>
${(() => {
      const X = d => +(24 + d * 23.4).toFixed(1), T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "start"}" fill="${o.c || "#1A1A1A"}"${o.b ? ' font-weight="700"' : ""}>${t}</text>`;
      return `<svg viewBox="0 0 706 330" style="margin-top:40px" role="img" aria-label="Days since the first weakness, from 0 to 28. Tonight is day 2, the nerve study could be done on day 5" font-family="Arial, Helvetica, sans-serif" font-size="20">
<path d="M${X(0)} 236H${X(28)}" stroke="#525C68" stroke-width="2"/>${[0, 7, 14, 21, 28].map(d => `<path d="M${X(d)} 236V246" stroke="#525C68" stroke-width="2"/>${T(X(d), 270, d, { a: "middle", c: "#525C68" })}`).join("")}${T(X(28), 300, "days since the first weakness", { a: "end", c: "#525C68" })}
<g class="frag" data-at="1"><rect x="${X(0)}" y="92" width="${X(14) - X(0)}" height="44" fill="#0F2B4C"/>${T(X(6.2), 121, "immunoglobulin", { b: 1, c: "#FFFFFF" })}<rect x="${X(0)}" y="152" width="${X(28) - X(0)}" height="44" fill="#B9C3CE"/>${T(X(6.2), 181, "plasma exchange", { b: 1 })}</g>
<path d="M${X(5)} 74V236" stroke="#525C68" stroke-width="1.5" stroke-dasharray="5 5"/>${T(X(5) + 8, 72, "Monday, day 5: nerve study", { c: "#525C68" })}
<path d="M${X(2)} 40V236" stroke="#B81D24" stroke-width="3"/>${T(X(2) + 8, 38, "tonight, day 2", { b: 1, c: "#961720" })}</svg><p class="cap frag" data-at="1">When each of them was shown to work, in people who cannot walk ten meters alone[@Leonhard2019]. The window is no time to wait: in 136 treated adults an earlier start went along with less disability[@Min2024].</p>`;
    })()}</div>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Methylprednisolone 1 g a day<small>Six trials, 587 people: no benefit[@Hughes2016].</small></span></li>
<li class="opt ok"><b>B</b><span>Immunoglobulin, 0.4 g/kg a day for five days</span></li>
<li class="opt"><b>C</b><span>Plasma exchange, and immunoglobulin right after<small>No better than one of them alone[@Hughes2014]. The guideline advises against it[@vanDoorn2023].</small></span></li>
<li class="opt"><b>D</b><span>Nothing until the nerve study on Monday<small>Tonight it would often say little[@Gordon2001], and he is still getting worse.</small></span></li></ol>
<div class="strip frag"><b>B.</b> Or plasma exchange. One of them, tonight.</div></div></div>`,
    notes: "0.4 g/kg at 72 kg is 28.8 g a day, 144 g in all. Nobody has to choose between B and plasma exchange alone; the next figure compares them."
  },
  {
    id: "helps", kicker: "The evidence", title: "Eight comparisons, one decision",
    html: `<div data-anim="gbs-helps"></div>`,
    notes: "Two scales, no pooling. Click a row for the trial behind it. The last step leaves only the row that decides."
  },
  {
    id: "board", kicker: "Friday 14:00 to Saturday 11:00", title: "When would you put in the tube?",
    html: `<div data-anim="gbs-board"></div>`,
    notes: "Step 1 shows the first number. Step 2 runs the clock: the room says “now”, you press Stop. Steps 3 to 5 show the lines, the team’s decision and why the saturation stayed quiet."
  },
  {
    id: "q5", spoil: 1, kicker: "Question 5 · Saturday, 09:10", title: "The tube goes in this morning. Whose plan do you follow?",
    html: `<div class="cols2 even"><figure class="fig"><svg viewBox="0 0 700 460" role="img" aria-label="Two muscle fibers: a healthy one with receptors only under the nerve ending, and one without its nerve, with receptors all along its surface" font-family="Arial, Helvetica, sans-serif" font-size="22">
<g><text x="20" y="34" font-weight="700" fill="#0F2B4C">Healthy muscle fiber</text>
<path d="M40 128 C150 116 550 116 660 128 C668 146 668 166 660 184 C550 196 150 196 40 184 C32 166 32 146 40 128Z" fill="#E9CFC6" stroke="#8F5E52" stroke-width="2.4"/>
<g stroke="#C99C90" stroke-width="1.5" opacity=".7">${Array.from({ length: 29 }, (_, i) => `<path d="M${62 + i * 20.5} ${(124 - Math.cos((i - 14) / 9) * 2).toFixed(1)} V${(188 + Math.cos((i - 14) / 9) * 2).toFixed(1)}"/>`).join("")}</g>
<path d="M344 14 C344 44 341 58 330 72 C318 88 324 108 350 108 C376 108 382 88 370 72 C359 58 356 44 356 14" fill="#DCE2E8" stroke="#3B5B7C" stroke-width="2.4" stroke-linejoin="round"/>
<g fill="#B9C3CE">${[[340, 88], [352, 82], [362, 92], [348, 96], [334, 98], [368, 82]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="4.5"/>`).join("")}</g>
<g fill="#0072B2">${[322, 333, 344, 355, 366, 377].map(x => `<rect x="${x - 3}" y="114" width="6" height="13" rx="2"/>`).join("")}</g>
<path d="M386 121 L470 88" stroke="#525C68" stroke-width="1.5"/><text x="476" y="93" fill="#1A1A1A">receptors sit here</text></g>
<g class="frag"><text x="20" y="262" font-weight="700" fill="#0F2B4C">Days without its nerve</text>
<path d="M40 340 C150 328 550 328 660 340 C668 358 668 378 660 396 C550 408 150 408 40 396 C32 378 32 358 40 340Z" fill="#E9CFC6" stroke="#8F5E52" stroke-width="2.4"/>
<g stroke="#C99C90" stroke-width="1.5" opacity=".7">${Array.from({ length: 29 }, (_, i) => `<path d="M${62 + i * 20.5} 336 V400"/>`).join("")}</g>
<g fill="#0072B2">${Array.from({ length: 22 }, (_, i) => { const x = 64 + i * 27.3, e = 5.2 * Math.pow((x - 350) / 310, 2); return `<rect x="${(x - 3).toFixed(1)}" y="${(325 + e).toFixed(1)}" width="6" height="13" rx="2"/><rect x="${(x - 3).toFixed(1)}" y="${(398 - e).toFixed(1)}" width="6" height="13" rx="2"/>`; }).join("")}</g>
<g stroke="#B81D24" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">${[140, 290, 440, 590].map(x => `<path d="M${x} 316 C${x + 8} 304 ${x - 6} 294 ${x} 280 M${x - 6} 288 L${x} 279 L${x + 7} 286"/>`).join("")}</g>
<g fill="#961720" font-weight="700">${[140, 290, 440, 590].map(x => `<text x="${x + 13}" y="300">K⁺</text>`).join("")}</g></g></svg><figcaption>Each blue bar is a receptor for acetylcholine, the messenger from the nerve.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Succinylcholine: fast, short, and potassium is 3.9<small>The danger is in the muscle, not in the blood.</small></span></li>
<li class="opt ok"><b>B</b><span>Rocuronium, with its reversal drug in the room<small>It lasts longer. Sugammadex takes it away within minutes if the tube does not go in[@Radkowski2024].</small></span></li>
<li class="opt"><b>C</b><span>A breathing mask first, to gain a day<small>His lips leak and he cannot clear his saliva. In the first two people tried on a mask, a good start ended in an emergency tube[@Wijdicks2006].</small></span></li>
<li class="opt"><b>D</b><span>Awake, with a scope and no muscle relaxant<small>His airway is easy. Gagging would swing his pressure.</small></span></li></ol>
<div class="strip c frag"><b>Never succinylcholine.</b> It opens every receptor at once. Potassium pours out of the muscle and can stop the heart[@Martyn2006].</div>
<div class="strip frag">The risk outlasts the weakness[@Feldman1990]. The warning goes on a card in his wallet.</div></div></div>`,
    notes: "The room has now seen the numbers of the night. Ask what else has to be ready: suction, a second operator, phenylephrine, atropine, and the sign over the bed."
  },
  {
    id: "talk", kicker: "At the bedside · Saturday, 09:50", title: "“What worries you most?”",
    html: `<table class="bt" style="font-size:27px"><colgroup><col style="width:27%"><col></colgroup><thead><tr><th>What it does</th><th>What was said</th></tr></thead><tbody>
<tr class="frag"><td>His fear first, and an answer to it</td><td>He: “That I fall asleep and nobody sees that I stopped breathing.”<br>We: “Somebody will be in this room all the time, and the machine does not sleep.”</td></tr>
<tr class="frag"><td>Where it is, and what is healthy</td><td>“The wires from your spine to your muscles are inflamed. Your muscles are fine. Your brain is fine.”</td></tr>
<tr class="frag"><td>Why now</td><td>“We want to put the breathing tube in this morning, calmly, while you can still help us. You will be asleep for that part.”</td></tr>
<tr class="frag"><td>How long, and how he will speak</td><td>“We expect it to come out again. In weeks, not in days. You cannot talk while it is in. Eyes up is yes, eyes down is no, and we will know that you hear us.”</td></tr>
<tr class="frag"><td>What nobody knows, said aloud</td><td>“What we do not know is how long, and how much comes back. Most people walk again.”</td></tr></tbody></table>`,
    notes: "These are the words of the family meeting note. Let the room guess his answer before the first line appears. Then two people read them to each other, one as Kenji. At 10:40 he called Emi: “I cannot talk for a while, but I hear everything. The bike waits for me.”"
  },
  {
    id: "storm", kicker: "The first week in intensive care", title: "His pressure will not hold still",
    html: `<div data-anim="gbs-storm" data-opts='{"h":530}'></div>`,
    notes: "Step 1 is a vote: five things you could do at 186/104. Let the room choose before you press on. Step 2 gives the cause, step 3 all eight swings, step 4 the pause of Day 2, step 5 the rule."
  },
  {
    id: "wire", kicker: "Day 3 · how to read a nerve study", title: "Three recordings of one nerve",
    html: `<div data-anim="gbs-wire" data-opts='{"until":6}'></div>`,
    notes: "Two predictions: after step 2 (knee to ankle) and after step 4 (roots only). His own study comes next, in the chart."
  },
  {
    id: "days", kicker: "Day −4 to Day 5", title: "Every examination, in one grid",
    html: `<div data-anim="gbs-days"></div>`,
    notes: "Step 3 stops on Friday afternoon and asks which row decides tomorrow. The black bars in the last step draw the staircase."
  },
  {
    id: "q6", spoil: 1, kicker: "Question 6 · Day 10", title: "No change since Day 5. What do you say to Naomi?",
    html: `<div class="cols2 even"><div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>“We will give a second course.”<small>No better at four weeks, and more serious events[@Walgaard2021].</small></span></li>
<li class="opt"><b>B</b><span>“We will change to plasma exchange.”<small>No gain after immunoglobulin, and a longer stay[@OczkoWalker2010].</small></span></li>
<li class="opt"><b>C</b><span>“It has failed. We should talk about how far to go.”<small>Too early. About four in ten are no better four weeks after treatment[@Leonhard2019].</small></span></li>
<li class="opt ok"><b>D</b><span>“Nothing on top now. We support him, and we watch.”</span></li></ol>
<div class="strip frag"><b>D.</b> He has reached the lowest point, and this is where people wait. Treat again only if he holds or gains and then gets clearly worse within eight weeks[@Ruts2010b].</div></div>
<div class="sep"><div class="frag" data-at="1"><h4 class="lab">Four weeks after one full course, of 100 people[@Leonhard2019]</h4><svg viewBox="0 0 660 190" role="img" aria-label="One hundred dots: 60 dark, 40 light" font-family="Arial, Helvetica, sans-serif" font-size="21">${Array.from({ length: 100 }, (_, i) => `<circle cx="${14 + (i % 20) * 33}" cy="${14 + Math.floor(i / 20) * 29}" r="11.5" fill="${i < 60 ? "#0F2B4C" : "#DCE2E8"}" stroke="${i < 60 ? "#0F2B4C" : "#8A99A8"}" stroke-width="1.5"/>`).join("")}<text x="2" y="178" font-weight="700" fill="#0F2B4C">about 60 are better</text><text x="658" y="178" text-anchor="end" font-weight="700" fill="#525C68">about 40 are not, like Kenji</text></svg></div>
<div class="frag" data-at="2" style="margin-top:34px"><h4 class="lab">A second course: serious adverse events in 30 days[@Walgaard2021]</h4><div class="chart" data-chart="sae"></div><p class="cap">93 people with a poor outlook. Counts worked back from the published percentages. Common odds ratio for a better score at four weeks: 1.4 (95% CI 0.6 to 3.3).</p></div></div></div>`,
    notes: "This is the hardest order not to write."
  },
  {
    id: "dx", spoil: 2, kicker: "The name", title: "Guillain-Barré syndrome: four pieces that fit together",
    html: `<div class="cols2 even"><div>
<div class="nb" style="margin-bottom:50px"><span class="n">01</span><div><h4>Weak on both sides, reflexes gone</h4><p>Moving within days, lowest on day 7 of weakness.</p></div></div>
<div class="nb frag" style="margin-bottom:50px"><span class="n">02</span><div><h4>Few cells, much protein</h4><p>3 cells and 168 mg/dL on Day 9. On Day 0 it was 38.</p></div></div>
<div class="nb frag" style="margin-bottom:50px"><span class="n">03</span><div><h4>Nerves that conduct late, slow and with gaps</h4><p>No echo through the roots, partial block: the coat is damaged.</p></div></div>
<div class="nb frag" style="margin-bottom:50px"><span class="n">04</span><div><h4>Nothing better to explain it</h4><p>No line on the trunk, a normal cord, no HIV, no Lyme disease.</p></div></div></div>
<div class="sep"><h4 class="lab">When each piece arrived</h4><div data-anim="timeline" data-opts='{"story":false,"caption":false,"w":760,"h":560,"top":20,"pitch":119,"from":0,"to":10,"unit":"day","ticks":[[0,"Day 0"],[3,"Day 3"],[6,"Day 6"],[9,"Day 9"]],"lanes":[{"name":"Weak, no reflexes","events":[{"t":0,"label":"Friday 13:40","color":"crimson"}]},{"name":"Spinal fluid","events":[{"t":0,"label":"2 cells, 38","color":"muted"},{"t":9,"label":"3 cells, 168","color":"navy"}]},{"name":"Nerve study","events":[{"t":3,"label":"late, slow, blocked","color":"navy"}]},{"name":"Nothing better","events":[{"t":3,"label":"normal cord on MRI","color":"navy"}]}]}'></div><p class="cap frag">Only the first piece was there when the treatment began.</p></div></div>`,
    notes: "Brighton level 1, the highest certainty, from Day 9 on: clinical picture, spinal fluid and nerve studies agree. Ask the room which of the four they would have waited for."
  },
  {
    id: "mimic", spoil: 2, kicker: "Day 8 · Campylobacter jejuni in the stool", title: "The germ and the nerve wear the same sugars",
    html: `<div data-anim="gbs-mimic"></div>`,
    notes: "Step 3 asks which of three human chains the antibody will grip. Chain C is the one behind Miller Fisher syndrome, which returns in the last question."
  },
  {
    id: "vent", spoil: 2, kicker: "Day 0 to Day 38", title: "How long will he need the machine?",
    html: (() => {
      const X = d => +(62 + d * 19).toFixed(1), Y = v => +(330 - v * 7).toFixed(1), P = [[0, 35], [1, 15], [5, 6], [12, 7], [15, 10], [16, 11], [19, 14], [22, 17], [24, 19], [27, 22], [33, 29], [38, 35]];
      const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "start"}" fill="${o.c || "#1A1A1A"}"${o.b ? ' font-weight="700"' : ""}>${s}</text>`, L = (x, y1, y2, c = "#525C68", d = "") => `<path d="M${x} ${y1}V${y2}" stroke="${c}" stroke-width="1.5"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
      const fig = `<svg viewBox="0 0 860 474" role="img" aria-label="His vital capacity from Day 0 to Day 38, with the days on the ventilator and the days with a tube below it" font-family="Arial, Helvetica, sans-serif" font-size="20"><rect x="62" y="${Y(20)}" width="${X(40) - 62}" height="${Y(0) - Y(20)}" fill="#DCE2E8" opacity=".75"/>
<path d="M62 ${Y(40)}V${Y(0)}H${X(40)}" fill="none" stroke="#8A99A8" stroke-width="2"/>${[0, 20, 40].map(v => T(50, Y(v) + 7, v, { a: "end", c: "#525C68" })).join("")}${T(X(40) - 10, Y(0) - 12, "below 20: the machine", { a: "end", c: "#525C68" })}
${L(X(10), 40, Y(6.8) - 8, "#B81D24", "5 5")}${T(X(10), 30, "Day 10: Naomi asks", { a: "middle", b: 1, c: "#961720" })}${L(X(15), 146, Y(10) - 10)}${T(X(15), 114, "Day 15", { a: "middle", b: 1 })}${T(X(15), 138, "wrists move", { a: "middle" })}${L(X(19), 128, Y(14) - 10)}${T(X(19) + 9, 144, "Day 19", { b: 1 })}${T(X(19) + 9, 168, "first words")}
<path d="${P.map(([d, v], i) => (i ? "L" : "M") + X(d) + " " + Y(v)).join("")}" fill="none" stroke="#0F2B4C" stroke-width="3" stroke-linejoin="round"/>${P.map(([d, v]) => `<circle cx="${X(d)}" cy="${Y(v)}" r="5" fill="#0F2B4C"/>`).join("")}
${T(X(0) + 12, Y(35) + 2, "35", { b: 1, c: "#0F2B4C" })}${T(X(5), Y(6) - 14, "6", { a: "middle", b: 1, c: "#0F2B4C" })}${T(X(38) - 12, Y(35) - 2, "35 again", { a: "end", b: 1, c: "#0F2B4C" })}
<rect x="${X(1)}" y="354" width="${X(27) - X(1)}" height="32" fill="#0F2B4C"/>${T((X(1) + X(27)) / 2, 377, "on the ventilator, 26 days", { a: "middle", b: 1, c: "#FFFFFF" })}
<rect x="${X(1)}" y="394" width="${X(13) - X(1) - 2}" height="32" fill="#B9C3CE"/>${T((X(1) + X(13)) / 2, 417, "tube in the mouth", { a: "middle" })}<rect x="${X(13)}" y="394" width="${X(38) - X(13)}" height="32" fill="#DCE2E8"/>${T((X(13) + X(38)) / 2, 417, "tube in the neck (tracheostomy)", { a: "middle" })}
${[[1, "Day 1"], [13, "13"], [27, "27"], [38, "38"]].map(([d, s]) => L(X(d), 426, 438) + T(X(d), 460, s, { a: "middle", c: "#525C68" })).join("")}</svg>`;
      return `<div class="cols2 w-fig"><div><h4 class="lab">Kenji: vital capacity, mL per kg</h4>${fig}</div>
<div class="sep side"><h4 class="lab">What you can tell Naomi on Day 10</h4><ol class="chk"><li class="frag"><b>Weeks, and no date.</b> Weaning means taking over the breathing step by step. In 64% of 513 people it lasted a week or more[@Thille2025].</li><li class="frag"><b>Look at his hands first.</b> On Day 15 both wrists slid on the sheet.</li><li class="frag"><b>He will speak before the tube is out.</b> On Day 19 a valve on it gave him his voice back. His first words: “Did she ride it?”</li></ol></div></div>`;
    })(),
    notes: "The question he had carried for 19 days: the training wheels were to come off on Day 2. The backup slide on the ventilator has the older series and what people die of."
  },
  {
    id: "year", spoil: 2, kicker: "One year", title: "The way back took a year",
    html: `<div data-anim="gbs-days" data-opts='{"range":"year"}'></div>`,
    notes: "Step 0 asks which row will come back first. Day 40 has the same sum as the first afternoon."
  },
  {
    id: "outcome", spoil: 2, kicker: "The long run", title: "Of 100 people, how many walk without help after a year?",
    html: `<div class="cols2 even"><div><svg viewBox="0 0 700 176" role="img" aria-label="One hundred dots, one for each person" style="max-width:100%">${Array.from({ length: 100 }, (_, i) => `<circle cx="${17 + (i % 20) * 35}" cy="${17 + Math.floor(i / 20) * 35.5}" r="12.5" fill="#DCE2E8" stroke="#8A99A8" stroke-width="1.5"/>`).join("")}<g class="frag" data-at="1">${Array.from({ length: 83 }, (_, i) => `<circle cx="${17 + (i % 20) * 35}" cy="${17 + Math.floor(i / 20) * 35.5}" r="12.5" fill="#0F2B4C" stroke="#0F2B4C" stroke-width="1.5"/>`).join("")}</g></svg>
<div class="frag" data-at="1" style="margin-top:22px"><p><b>83 of 100</b> in Europe and the Americas.</p><h4 class="lab" style="margin-top:18px">Walking without help after a year, by region[@Doets2018]</h4><div class="chart" data-chart="walk1y"></div><p class="cap">95% intervals computed from the counts.</p></div></div>
<div class="sep frag" data-at="2"><h4 class="lab">After a ventilator, 4.4 years later on average[@Witsch2013]</h4>
<div class="stat"><b>54%</b><span>no or minor disability</span></div>
<div class="stat c" style="margin-top:34px"><b>30%</b><span>severe fatigue</span></div>
<div class="stat" style="margin-top:34px"><b>5.5%</b><span>had died in hospital</span></div>
<p class="cap">110 people in nine German hospitals.</p></div></div>`,
    notes: "Kenji: ten meters without a cane at four months, half shifts from month six, full shifts from month nine. The tiredness lasted longest. At six months about 80% of all people walk without help[@Leonhard2019]. In a small study a 12-week cycling program lowered fatigue scores by 20%[@Garssen2004]."
  },
  {
    id: "q7", spoil: 2, kicker: "Question 7 · the patient next door", title: "Double vision since yesterday. Today her arms are weak",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="bodymap" data-opts='{"view":"front","story":false,"caption":false,"labelSide":"none","w":700,"h":500,"weak":{"face-upper-R":2,"face-upper-L":2,"face-lower-R":3,"face-lower-L":3,"neck-R":3,"neck-L":3,"shoulder-R":3,"shoulder-L":3,"upperarm-R":3,"upperarm-L":3,"forearm-R":4,"forearm-L":4,"hand-R":4,"hand-L":4},"reflex":{"biceps":[2,2],"knee":[2,2],"ankle":[2,2]}}'></div><figcaption>A woman of 34. Dry mouth, nasal voice, drooping lids, double vision. Pupils 7 mm, sluggish. Reflexes normal, legs strong.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt ok"><b>A</b><span>Botulism</span></li>
<li class="opt"><b>B</b><span>The same illness as Kenji<small>His climbed from the feet and took the reflexes.</small></span></li>
<li class="opt"><b>C</b><span>Myasthenia gravis<small>It spares the pupils and does not dry the mouth.</small></span></li>
<li class="opt"><b>D</b><span>A stroke in the brainstem<small>It does not weaken both arms evenly over a day.</small></span></li></ol>
<div class="strip frag"><b>A.</b> It starts at the top and moves down, on both sides alike. Large pupils were noted in 37% of 332 confirmed cases, so small ones prove nothing[@Rao2021].</div>
<div class="strip c frag">Ask about home-canned food. Give antitoxin on the clinical picture; do not wait for the laboratory[@Rao2021]. Measure her vital capacity.</div></div></div>`,
    notes: "The same body map as in Question 1, turned upside down."
  },
  {
    id: "miss", spoil: 2, kicker: "Do not miss", title: "Five steps that looked reasonable",
    html: `<table class="bt" style="font-size:26px"><colgroup><col style="width:29%"><col style="width:35%"><col></colgroup>
<thead><tr><th>What looked reasonable</th><th>Why it goes wrong</th><th>Do this instead</th></tr></thead><tbody>
<tr class="hl"><td>Trust the 98% on the monitor</td><td>The oxygen stays normal until the muscles give out[@Orlikowski2004]</td><td>Vital capacity every four hours, with the numbers that mean call</td></tr>
<tr><td>Lorazepam for the fear</td><td>It takes away the effort that keeps him breathing</td><td>Measure the breath before any sedative</td></tr>
<tr><td>Succinylcholine for a fast tube</td><td>Potassium leaves the muscle at once[@Martyn2006]</td><td>Rocuronium, and a warning card for life</td></tr>
<tr><td>Drain the bladder, problem solved</td><td>A bladder that fails early can be a sign of the cord[@Leonhard2019]</td><td>Drain it, then test the trunk and the sphincter again. Scan the spine when he can lie flat</td></tr>
<tr><td>A second course on Day 10</td><td>Clots and serious events, and no gain[@Walgaard2021]</td><td>Wait, support, and watch for a worsening after a plateau</td></tr></tbody></table>`,
    notes: "Retention of urine was found in 9.2% of 65 people with this illness[@Sakakibara2009]. So it happens, but early and with a line on the trunk it is a cord until proven otherwise."
  },
  {
    id: "cost", spoil: 2, kicker: "Cost-aware care", title: "The bed is the bill",
    html: `<div data-mount="cost"></div>
<div class="cols3"><div class="nb"><span class="n">01</span><div><h4>The bed</h4><p>26 days on a ventilator with a tracheostomy, paid as one case: about $100,800.</p></div></div>
<div class="nb sep frag"><span class="n">02</span><div><h4>The drug</h4><p>144 g of immunoglobulin: about $13,600 to $14,800, depending on the product[@CMSASP2026].</p></div></div>
<div class="nb sep frag"><span class="n">03</span><div><h4>What cost nothing</h4><p>A breath count, a letter board, a warning before every touch.</p></div></div></div>`,
    notes: "All tests and procedures of the stay together: about $4,600 at 2026 Medicare rates. Over a lifetime the illness costs a mean of $318,966 per person in the United States (95% CI $278,378 to $359,554), 86% of it indirect[@Frenzen2008]."
  },
  {
    id: "take", cls: "s-navy", spoil: 2, kicker: "To take home", title: "Three things to keep",
    html: `<div class="take"><div class="nb frag" style="margin-bottom:62px"><span class="n">01</span><div><h4 style="font-size:40px">Weak legs without reflexes: measure the breath.</h4><p style="font-size:28px">A normal scan, a normal CK and 98% on the monitor did not make him safe.</p></div></div>
<div class="nb frag" style="margin-bottom:62px"><span class="n">02</span><div><h4 style="font-size:40px">Let the numbers call you, before he looks short of breath.</h4><p style="font-size:28px">20 mL/kg, 30, 40, or a fall of 30%[@Lawn2001]. His saturation was 97% when the tube went in.</p></div></div>
<div class="nb frag" style="margin-bottom:62px"><span class="n">03</span><div><h4 style="font-size:40px">One treatment, early, and nothing on top.</h4><p style="font-size:28px">Immunoglobulin or plasma exchange[@Hughes2014]. No steroids, no second course, never succinylcholine.</p></div></div></div>`,
    notes: "Ask for the room’s points first. The debrief shows these three as well."
  },
  {
    id: "q8", spoil: 2, kicker: "The last patient", title: "Double vision, unsteady, no reflexes, full strength",
    html: `<div class="cols2 even"><figure class="fig"><div data-anim="bodymap" data-opts='{"view":"front","story":false,"caption":false,"labelSide":"none","w":700,"h":520,"weak":{},"reflex":{"biceps":[0,0],"triceps":[0,0],"knee":[0,0],"ankle":[0,0]}}'></div><figcaption>A student of 26, a cold three days ago. His eyes hardly move in any direction, his walk is wide and unsteady, his pupils are normal.</figcaption></figure>
<div><ol class="mcq" data-shown-at="1">
<li class="opt"><b>A</b><span>Myasthenia gravis<small>The reflexes and the balance would stay.</small></span></li>
<li class="opt"><b>B</b><span>A stroke in the brainstem<small>It would not take the reflexes from all four limbs.</small></span></li>
<li class="opt ok"><b>C</b><span>Miller Fisher syndrome</span></li>
<li class="opt"><b>D</b><span>Wernicke encephalopathy, a lack of thiamine<small>Eyes and walk fit. It usually clouds the mind, and it does not take every reflex in a day. If in doubt, give thiamine.</small></span></li></ol>
<div class="strip frag"><b>C.</b> Eyes that do not move, an unsteady walk, no reflexes[@Leonhard2019]. Kenji’s illness, in a different place.</div>
<div class="strip c frag">In about 15 of 100 it goes on to weak arms and legs[@Leonhard2019]. Count his breath before he leaves.</div></div></div>`,
    notes: "What to measure: the breath count and the vital capacity."
  },
  { id: "quiz", spoil: 2, kicker: "Team quiz", title: "Fifteen questions", html: `<div data-anim="quiz" data-opts='{"n":15}'></div>`, notes: "One finger for A, two for B, three for C, four for D. Thirty seconds a question." },

  /* ---------------------------------------------------------------- backup */
  {
    id: "roots", backup: true, spoil: 1, kicker: "Backup · Day 3, MRI with contrast", title: "The roots below the cord, before and after contrast",
    html: `<div class="cols2 w-fig"><div data-anim="inlineviewer" data-opts='{"study":"spine2","series":"l_t1","plane":"sag","world":[1,-43,56],"zoom":2.1,"height":560,"cap":"T1 before contrast, from the side","steps":[{"series":"l_t1post","cap":"T1 after gadolinium, the same slice","arrow":true},{"series":"ax_t1post","plane":"ax","world":[-6,-35,20],"zoom":2.2,"arrow":false,"cap":"A cut across the roots at L3, after gadolinium"},{"series":"ax_t1post","plane":"ax","world":[-6,-35,20],"zoom":2.2,"arrow":{"w":[2.9,-32,20],"r":2,"from":"tl"},"cap":"The bright points in front are the motor roots"}]}'></div>
<div class="sep side"><h4 class="lab">What to look at</h4><ol class="chk"><li data-cur="0"><b>Before.</b> The roots hang in the dark fluid below the end of the cord.</li><li data-cur="1"><b>After.</b> Thin, smooth, bright lines along the roots. The dye leaks where they are inflamed.</li><li class="frag" data-at="2" data-cur="2"><b>Cut across.</b> Which are brighter, the roots in front or those behind?</li><li class="frag" data-at="3" data-cur="3"><b>In front:</b> the motor roots. He has lost movement more than feeling.</li></ol>
<div class="strip frag" data-at="3">The cord is normal from the neck to its tip. That closes the question his bladder raised.</div>
<p class="cap">Seen in 20 of 24 people, on average 13 days after the start[@Gorson1996]. The scan is of a healthy man; the enhancement was added for this case.</p></div></div>`,
    notes: "The room has searched the same scan in the chart. Use this slide if somebody asks which roots light up."
  },
  {
    id: "b-scores", backup: true, spoil: 2, kicker: "Backup · the two scores", title: "EGRIS and mEGOS, worked out for him",
    html: `<table class="bt"><colgroup><col style="width:40%"><col style="width:20%"><col style="width:20%"><col></colgroup><thead><tr><th>Item</th><th class="num">EGRIS, arrival</th><th class="num">mEGOS, arrival</th><th class="num">mEGOS, Day 7</th></tr></thead><tbody>
<tr><td>Age 41</td><td class="num">–</td><td class="num">1</td><td class="num">1</td></tr>
<tr><td>Diarrhea before the illness</td><td class="num">–</td><td class="num">1</td><td class="num">1</td></tr>
<tr><td>2 days from weakness to hospital</td><td class="num">2</td><td class="num">–</td><td class="num">–</td></tr>
<tr><td>Weak face or throat</td><td class="num">1</td><td class="num">–</td><td class="num">–</td></tr>
<tr><td>MRC sum 40 on Day 0, 12 on Day 7</td><td class="num">2</td><td class="num">4</td><td class="num">9</td></tr>
<tr class="hl"><td>Total</td><td class="num">5 of 7</td><td class="num">6 of 9</td><td class="num">11 of 12</td></tr></tbody></table>
<p class="cap">EGRIS estimates the need for a ventilator within a week: 65% at 5 points or more[@Leonhard2019]. mEGOS estimates walking at six months[@Papri2022]; 6 points or more was the entry line of the second-course trial[@Walgaard2021]. A newer version, mEGRIS, needs four items, among them weak neck flexion, and had an area under the curve of 0.84 (95% CI 0.80 to 0.88) in 1,133 people[@Luijten2023].</p>`,
    notes: "The European guideline of 2023 advises mEGOS for the outlook and mEGRIS for the ventilator[@vanDoorn2023]."
  },
  {
    id: "b-criteria", backup: true, spoil: 2, kicker: "Backup · criteria", title: "What supports the diagnosis, and what should make you doubt it",
    html: `<div class="cols2 even"><div><h4 class="lab">Supports it</h4><ul class="plain"><li>Weakness on both sides, getting worse for days to four weeks</li><li>Reflexes absent or weak in the weak limbs</li><li>Mild sensory signs; weak face on both sides</li><li>Autonomic trouble; pain in the back or limbs</li><li>Raised protein in the spinal fluid, normal early on</li></ul></div>
<div class="sep"><h4 class="lab">Casts doubt</h4><ul class="plain"><li>More than 50 cells in the spinal fluid</li><li>One side clearly weaker, and staying so</li><li>A sharp sensory level; brisk reflexes or clonus</li><li>Bladder or bowel failing at the start</li><li>Fever at the start; the lowest point within a day</li></ul>
<div class="strip frag">His bladder failed on the first evening. That is why the spine was scanned as soon as he could lie flat.</div></div></div>
<p class="cap">After the NINDS criteria, as revised in a ten-step guide[@Leonhard2019]. Among 335 people with complete data, 61% reached Brighton level 1, 33% level 2 and 6% level 4[@Fokke2014].</p>`
  },
  {
    id: "b-variants", backup: true, spoil: 2, kicker: "Backup · the family", title: "One illness, several places",
    html: `<table class="bt tight"><colgroup><col style="width:33%"><col style="width:15%"><col></colgroup><thead><tr><th>Form</th><th class="num">Share</th><th>What you see</th></tr></thead><tbody>
<tr><td>Classic, motor and sensory</td><td class="num">30–85%</td><td>Kenji: climbing weakness, tingling, lost reflexes</td></tr>
<tr><td>Pure motor</td><td class="num">5–70%</td><td>Weakness without sensory signs</td></tr>
<tr class="hl"><td>Miller Fisher syndrome</td><td class="num">5–25%</td><td>Eyes that do not move, unsteady walk, no reflexes; limb weakness follows in about 15%</td></tr>
<tr><td>Paraparetic</td><td class="num">5–10%</td><td>Weakness of the legs only</td></tr>
<tr><td>Pharyngeal-cervical-brachial</td><td class="num">under 5%</td><td>Throat, neck and arms, with strong legs</td></tr>
<tr><td>Weak face on both sides, with tingling</td><td class="num">under 5%</td><td>Easy to mistake for two Bell palsies</td></tr>
<tr><td>Pure sensory</td><td class="num">under 1%</td><td>Loss of feeling and balance, without weakness</td></tr></tbody></table>
<p class="cap">Share of cases in nine mostly adult cohorts, rounded to 5%[@Leonhard2019].</p>`
  },
  {
    id: "b-fluct", backup: true, spoil: 2, kicker: "Backup · worse again", title: "Worse after a plateau: a second dip, or a chronic illness?",
    html: `<div data-anim="timeline" data-opts='{"from":0,"to":100,"pitch":100,"unit":"day","ticks":[[0,"0"],[14,"14"],[28,"28"],[42,"42"],[56,"56"],[70,"70"],[84,"84"]],"title":"Days since the first weakness","lanes":[{"name":"Fluctuation","sub":"6 to 10 in 100","bands":[{"from":10,"to":54,"color":"blue","label":"range 10 to 54"}],"events":[{"t":18,"label":"median 18","color":"navy"}]},{"name":"Chronic illness","sub":"fast start, about 5 in 100","bands":[{"from":56,"to":100,"color":"crimson","label":"after 8 weeks, or a third time"}]},{"name":"Kenji","sub":"one course","events":[{"t":7,"label":"lowest point","color":"navy"},{"t":17,"label":"first gain","color":"blue"},{"t":42,"label":"to rehabilitation","color":"navy"}]}]}'></div>
<div class="cols2 even"><p class="small">A fluctuation is usually treated again, though no trial has tested it[@Leonhard2019]. In one study all came within eight weeks of the first weakness, and nobody had more than two[@Ruts2010b].</p><p class="small">Worse after eight weeks, or three times: acute-onset chronic inflammatory neuropathy[@Ruts2010b @vanDoorn2023]. In that study these people were less severely affected, and none needed a ventilator.</p></div>`
  },
  {
    id: "b-node", backup: true, spoil: 2, kicker: "Backup · antibodies", title: "The rare patient who needs a different drug",
    html: `<div class="cols2 even"><div><div class="nb"><span class="n">01</span><div><h4>When to look</h4><p>Very severe, no recovery, or worse on treatment. Then send antibodies against the proteins beside the node[@vanDoorn2023]. Kenji’s were negative.</p></div></div>
<div class="nb"><span class="n">02</span><div><h4>Send the blood early</h4><p>His serum was frozen before the first drop of immunoglobulin, which carries antibodies from thousands of donors.</p></div></div></div>
<div class="sep"><h4 class="lab">Antibodies against pan-neurofascin, 8 people[@Fehmi2021]</h4><ul class="plain"><li>All had fast, severe weakness of all four limbs</li><li>Breathing affected in 88%, autonomic nerves in 75%</li><li>Four died in spite of standard treatment</li><li>Four received rituximab, began to improve within weeks and became independent</li></ul>
<p class="cap">A very small series.</p></div></div>`
  },
  {
    id: "b-triggers", backup: true, spoil: 2, kicker: "Backup · before the illness", title: "What came before, in 154 people",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="triggers"></div><p class="cap">Recent infection found by serology in 154 people with the illness; each was more frequent than in 154 controls[@Jacobs1998]. Intervals computed from the percentages.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>After Campylobacter</h4><p>About 30 in 100,000 people within two months, some 100 times the usual risk[@McCarthy2001].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>After Zika</h4><p>In the outbreak in French Polynesia, 39 of 42 patients had Zika IgM, and 12 needed help with breathing[@CaoLormeau2016].</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Often nothing is found</h4><p>Treat the nerves. The search for a trigger does not change the treatment.</p></div></div></div></div>`
  },
  {
    id: "b-vaccines", backup: true, spoil: 2, kicker: "Backup · vaccines", title: "After a vaccine the signal is small",
    html: `<table class="bt"><colgroup><col style="width:33%"><col style="width:33%"><col></colgroup><thead><tr><th>Vaccine</th><th>Extra cases</th><th>How it was found</th></tr></thead><tbody>
<tr><td>Influenza A (H1N1), 2009</td><td>about 1.6 per million</td><td>Six monitoring systems, about 23 million vaccinated[@Salmon2013]</td></tr>
<tr><td>Recombinant zoster</td><td>3 per million doses (95% CI 0.62 to 5.64)</td><td>Medicare claims, over 2 million people of 65 or older[@Goud2021]</td></tr>
<tr><td>RSV</td><td>a signal, size still open</td><td>Surveillance after approval[@Anastassopoulou2025]</td></tr></tbody></table>
<div class="strip frag">After the illness: in 550 people it came back in six, and none of those had been vaccinated in the two months before[@Baxter2012]. Weigh each vaccine on its own. Kenji’s illness followed an infection.</div>`
  },
  {
    id: "b-pain", backup: true, spoil: 2, kicker: "Backup · pain", title: "Pain comes early, and gabapentin helped",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="pain"></div><p class="cap">Median pain score by day; 36 people in intensive care, randomized to 300 mg gabapentin, 100 mg carbamazepine or placebo three times a day[@Pandey2005].</p></div>
<div class="sep"><div class="stat"><b>36%</b><span>had pain in the two weeks before the weakness[@Ruts2010]</span></div>
<div class="stat" style="margin-top:34px"><b>38%</b><span>still had pain after a year[@Ruts2010]</span></div>
<p class="small" style="margin-top:30px">In a second trial with 18 people on ventilators, gabapentin lowered the pain score from 7.2 (SD 0.8) to 2.1 (SD 0.6) and more than halved the need for fentanyl[@Pandey2002].</p>
<p class="small">His dose: 300 mg three times a day by tube, only after the airway was safe, and 600 mg from Day 6.</p></div></div>`
  },
  {
    id: "b-vent", backup: true, spoil: 2, kicker: "Backup · the ventilator", title: "How long the machine is needed",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="wean"></div><p class="cap">People ventilated for this illness for at least 48 hours in 47 French units, 2014 to 2023[@Thille2025]. Reintubation is counted among those extubated. Intervals computed from the percentages.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>An older series, 60 people</h4><p>Only 22% came off within three weeks. 87% had a tracheostomy, a median of nine days after the tube[@Lawn1999].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>Kenji</h4><p>Tracheostomy on Day 13, because nothing in his arms, neck or breath had started to return. On the machine for 26 days, tube out on Day 38.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>What kills</h4><p>In one center 14 of 320 people died, most often of pneumonia on the ventilator[@Lawn1999b].</p></div></div></div></div>`
  },
  {
    id: "b-auto", backup: true, spoil: 2, kicker: "Backup · the autonomic nerves", title: "Bowel, bladder, pressure and pulse",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="auto"></div><p class="cap">118 people admitted to one neurology department in Karachi[@Singh2020]. Intervals computed from the counts.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>The heart</h4><p>Of 33 people on a ventilator, 11 had a serious disturbance of the rhythm and seven of them died. Wide swings of pressure and pauses after suction often came first[@Winer1988].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The bladder</h4><p>Retention of urine in 9.2% of 65 people[@Sakakibara2009]. Early on, it is a reason to look at the cord again.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>The bedside sign</h4><p>A pulse that does not move with slow, deep breathing. Kenji’s stayed at 118.</p></div></div></div></div>`
  },
  {
    id: "b-day0", backup: true, spoil: 2, kicker: "Backup · nerve studies early", title: "What a nerve study shows in the first week",
    html: `<div class="cols2 wide-l"><div><div class="chart tall" data-chart="day0"></div><p class="cap">31 people studied within seven days of the first weakness[@Gordon2001]. Intervals computed from the counts; the F wave as published, without its count.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>The echo goes first</h4><p>H reflexes and F waves travel through the roots, where the damage starts.</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>The diagnosis comes later</h4><p>Definite in 55%, and seldom before the fifth day.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>If it is not diagnostic, repeat it</h4><p>The type changes in more than a third of serial studies and does not change the treatment[@Arends2026].</p></div></div></div></div>`
  },
  {
    id: "b-new", backup: true, spoil: 2, kicker: "Backup · December 2026", title: "New drugs, and where they stand",
    html: `<table class="bt tight"><colgroup><col style="width:27%"><col style="width:26%"><col></colgroup><thead><tr><th>Drug</th><th>What it blocks</th><th>Evidence so far</th></tr></thead><tbody>
<tr><td>Eculizumab, with immunoglobulin</td><td>Complement at C5</td><td>Phase 3, 57 people: primary endpoint not met, HR 0.90 (95% CI 0.45 to 1.97)[@Kuwabara2024]</td></tr>
<tr class="hl"><td>Tanruprubart, alone</td><td>Complement at C1q</td><td>Phase 3, 242 people against placebo: odds ratio 2.4 (95% CI 1.29 to 4.50) at week 8. Conference report; a European opinion is expected in January 2027[@Kroon2026 @Annexon2026]</td></tr>
<tr><td>Imlifidase, then immunoglobulin</td><td>Cuts IgG antibodies apart</td><td>Phase 2, 27 people, no control group: median 6 days to gain one grade (95% CI 3.0 to 16.0)[@Attarian2026]</td></tr>
<tr><td>Efgartigimod</td><td>Recycling of IgG (FcRn)</td><td>Observational data; a randomized trial is registered[@Zhang2025 @NCT06885762]</td></tr>
<tr><td>Empasiprubart, with immunoglobulin</td><td>Complement at C2</td><td>Phase 2 registered[@NCT07821762]</td></tr></tbody></table>
<p class="cap">The tanruprubart trial did not compare the drug with immunoglobulin or plasma exchange[@NCT04701164].</p>`
  },
  {
    id: "b-regions", backup: true, spoil: 2, kicker: "Backup · around the world", title: "The same illness, a different outcome",
    html: `<div class="cols2 even"><div><div class="chart" data-chart="mort"></div><p class="cap">Deaths among the first 1,000 people of an international study, followed for at least a year[@Doets2018]. Intervals computed from the counts.</p></div>
<div class="sep"><div class="nb"><span class="n">01</span><div><h4>A different kind of damage</h4><p>In Bangladesh the wires themselves were damaged in 36%, in Europe and the Americas in 6%[@Doets2018].</p></div></div>
<div class="nb frag"><span class="n">02</span><div><h4>A different hospital</h4><p>The study cannot separate the illness from the access to ventilators, drugs and nurses. Both are likely.</p></div></div>
<div class="nb frag"><span class="n">03</span><div><h4>Worldwide</h4><p>About 1 to 2 people in 100,000 every year[@Leonhard2019].</p></div></div></div></div>`
  }
],

quiz: [
  { q: "Weak legs on both sides, no ankle reflexes, normal lumbar MRI and CK, no line on the trunk. Where is the damage most likely?", a: ["Spinal cord", "Nerve roots and nerves", "Junction between nerve and muscle", "Muscle"], c: 1, why: "Lost reflexes and numb toes without a level point to roots and nerves. In 494 adults with this illness reflexes in weak limbs were decreased at first in 91%[@Fokke2014]." },
  { q: "Which finding should make you look at the spinal cord again?", a: ["Pain between the shoulder blades", "Tingling in the toes", "A bladder that fails on the first evening", "Weakness of the face on both sides"], c: 2, why: "Bladder or bowel failure at the start is a sign that casts doubt on the diagnosis[@Leonhard2019]. Test the trunk and the sphincter, then scan the spine." },
  { q: "How do you find a face that is weak on both sides?", a: ["Look for asymmetry at rest", "Ask for a smile and compare the two halves", "Check the light reflex in both pupils", "Ask him to squeeze his eyes shut and look for the lashes"], c: 3, why: "Both halves match, so there is nothing to compare. A normal squeeze buries the lashes; a weak one leaves them in sight." },
  { q: "The saturation is 98% in a man who breathes 24 times a minute and has weak limbs. What does it tell you?", a: ["His breathing muscles are strong enough", "His lungs work, and no more than that", "He breathes too much, out of fear", "He can go home with an oximeter"], c: 1, why: "Healthy lungs keep the oxygen normal until the muscles give out, and the classical signs of distress come too late[@Orlikowski2004]." },
  { q: "His first vital capacity was 2.5 L (35 mL/kg). Which line should the night nurse call at?", a: ["2.0 L", "1.75 L, a fall of 30%", "1.0 L", "Only when the saturation falls below 92%"], c: 1, why: "A fall of more than 30% in vital capacity, or a value below 20 mL/kg, went with respiratory failure in people with severe disease[@Lawn2001]." },
  { q: "He breathes 32 times a minute, and his pCO₂ has risen from 33 to 44. What does that mean?", a: ["He has calmed down", "A laboratory error", "He is recovering", "He is tiring"], c: 3, why: "Someone who breathes that fast should have a low pCO₂. A normal value here means that the muscles can no longer keep up[@Orlikowski2004]." },
  { q: "A normal spinal fluid protein on the first day of weakness:", a: ["rules the diagnosis out", "is found in about half of people with this illness", "means the lumbar puncture must be repeated the next day", "points to a cord lesion"], c: 1, why: "Protein was raised in 49% on the first day and in 88% after two weeks[@Fokke2014]. The first tap is there to look for cells." },
  { q: "He cannot walk ten meters without help, two days after his first weakness. Which treatment do you start?", a: ["Immunoglobulin or plasma exchange, one of them", "Methylprednisolone 1 g a day for five days", "Plasma exchange, followed at once by immunoglobulin", "Nothing until the nerve study shows the type"], c: 0, why: "Both treatments work equally well (difference 0.02 of a grade, 95% CI −0.20 to 0.25)[@Hughes2014]. Steroids do not help[@Hughes2016], and one after the other is no better[@vanDoorn2023]." },
  { q: "Which drug should never be used to intubate him, or anyone who has had this illness?", a: ["Etomidate", "Rocuronium", "Succinylcholine", "Propofol"], c: 2, why: "Muscle without its nerve carries receptors over its whole surface, and one dose can release a fatal amount of potassium[@Martyn2006]. The risk can outlast the weakness[@Feldman1990]." },
  { q: "On Day 10 he is no better after a full course of immunoglobulin. What now?", a: ["A second course of immunoglobulin", "Plasma exchange, five times in ten days", "Prednisone by mouth for a month", "Support, and watch for a new loss"], c: 3, why: "In 93 people with a poor outlook a second course did not help (odds ratio 1.4, 95% CI 0.6 to 3.3), and serious events were more frequent, 35% against 16%[@Walgaard2021]." },
  { q: "In the first days a nerve study often looks almost normal. Which part fails first?", a: ["The echo through the roots: F wave and H reflex", "The speed between knee and ankle", "The sensory response of the calf", "The needle: fibrillations in the muscle"], c: 0, why: "The H reflex was absent in 30 of 31 people studied in the first week[@Gordon2001]. The echo runs through the roots, where the damage starts. The calf is often spared, and fibrillations take two to three weeks." },
  { q: "Pressure 190/110 during suction, then a six-second pause of the heart. What is the first step?", a: ["Labetalol", "Stop the suction and give oxygen", "A permanent pacemaker", "Clonidine by patch"], c: 1, why: "Treat the trigger. A long-acting drug is still working when the next swing goes the other way[@Zaeem2019]." },
  { q: "Weakness that starts with double vision and a nasal voice and moves down, a dry mouth, large pupils, normal reflexes. Which illness, and what must not wait?", a: ["Guillain-Barré syndrome; immunoglobulin", "Myasthenia gravis; pyridostigmine", "Botulism; antitoxin", "A brainstem stroke; thrombectomy"], c: 2, why: "Botulism descends and blocks the nerve endings of pupils and glands too. Give antitoxin on the clinical picture, without waiting for the laboratory[@Rao2021]." },
  { q: "Eyes that do not move, an unsteady walk and no reflexes, with full strength. Which statement is right?", a: ["It stays in the eyes, so he can go home", "It comes from alcohol and a lack of thiamine", "It can go on to the limbs, so measure the breath", "It needs steroids before the walk gets worse"], c: 2, why: "Miller Fisher syndrome is a relative of Guillain-Barré syndrome, and in about 15% it goes on to weak limbs[@Leonhard2019]." },
  { q: "Another patient with this illness gains strength in the third week. In the fourth, within three days, much of it is lost again. What do you do?", a: ["Treat again, as at the start", "Start prednisone: it has become chronic", "Nothing: strength goes up and down on the way back", "Search for another illness: this one does not get worse after treatment"], c: 0, why: "A clear loss after a gain or a plateau, within eight weeks of the first weakness, is called a treatment-related fluctuation[@Ruts2010b]. To repeat the treatment is common practice, though no trial has tested it[@Leonhard2019]. After eight weeks, or a third time, think of a chronic inflammatory neuropathy." }
],

glossary: [
  ["Abdominal reflex", "A twitch of the belly wall when the skin beside the navel is stroked. It is often lost in a lesion of the cord above it."],
  ["Areflexia", "No tendon reflexes."],
  ["Arterial line", "A thin tube in an artery that shows the blood pressure beat by beat."],
  ["Ascending weakness", "Weakness that starts in the feet and climbs."],
  ["Autonomic nerves", "The nerves that run pulse, blood pressure, sweating, bladder and bowel without being asked."],
  ["Breath count", "Counting aloud on one full breath, two numbers a second. 25 or more suggests normal breathing muscles; the count falls as they weaken."],
  ["BiPAP", "A breathing machine with a mask instead of a tube. It needs lips that seal and a throat that clears saliva."],
  ["Bulbar weakness", "Weakness of the throat, tongue and voice."],
  ["Cauda equina", "The bundle of nerve roots below the end of the cord. The name means horse’s tail."],
  ["Complement", "A chain of blood proteins that punches holes in whatever an antibody has marked."],
  ["Conduction block", "Some fibers of a nerve stop the signal partway. The muscle response is large near the muscle and small farther away."],
  ["Conus medullaris", "The lower tip of the spinal cord, usually at the level of the first lumbar vertebra."],
  ["CSF", "Cerebrospinal fluid, the clear fluid around the brain, the cord and the roots."],
  ["Demyelinating", "Damage to the insulation around a nerve fiber. Signals become slow, late or stop."],
  ["Diaphragm", "The large breathing muscle below the lungs, supplied by nerves from the middle of the neck."],
  ["Disability grade", "A scale from 0 (healthy) to 6 (dead) for this illness. At 2 someone walks ten meters without help, at 3 only with help, at 4 not at all, at 5 on a ventilator."],
  ["Distal latency", "The time between a shock at the wrist or ankle and the answer of the muscle."],
  ["F wave", "An echo in a nerve study: the signal runs up to the cord and back. It is lost when the roots do not conduct."],
  ["Fibrillations", "Small discharges of muscle fibers that have lost their nerve, seen with a needle in the muscle after two to three weeks."],
  ["Flaccid", "Weak and limp, with low tone."],
  ["Functional weakness", "Real weakness without damage to nerve or muscle. It has positive signs of its own, such as the Hoover sign."],
  ["Gadolinium", "The contrast dye of an MRI scan. It leaks where a vessel wall is inflamed, and the place lights up. This is called enhancement."],
  ["H reflex", "The ankle reflex, measured electrically. It passes through the S1 root."],
  ["Hadden criteria", "A published set of limits that sorts a nerve study into damage to the coat (demyelinating) or damage to the wire (axonal)."],
  ["Hoover sign", "The heel presses down harder when the other leg is lifted than on command. A sign of functional weakness."],
  ["Immunoglobulin (IVIG)", "Pooled antibodies from thousands of blood donors, given into a vein over several days."],
  ["Junction", "The gap between nerve and muscle, crossed by the messenger acetylcholine. Its diseases include myasthenia and botulism."],
  ["mEGOS", "A score from age, diarrhea and strength. It estimates who will walk again without help after six months."],
  ["MEP", "Maximal expiratory pressure: how hard someone can push air out. Call below 40 cm H₂O in this case."],
  ["MIP", "Maximal inspiratory pressure: how hard someone can pull air in. The bedside calls it NIF and writes it with a minus sign."],
  ["MRC scale", "Muscle strength from 0 (no movement) to 5 (normal)."],
  ["MRC sum score", "Six movements on each side, 0 to 5 each: 60 is normal."],
  ["Myelin", "The insulation wrapped around many nerve fibers. It lets the signal jump from gap to gap."],
  ["Node of Ranvier", "The bare gap between two stretches of insulation, where the signal is renewed."],
  ["Orthostatic hypotension", "Blood pressure that falls when someone sits or stands up. If the pulse hardly rises with it, the nerves are failing."],
  ["Peak flow", "How fast someone can blow out. It falls when the airways are narrow, as in asthma."],
  ["Plasma exchange", "Blood is drawn, its plasma is removed with the antibodies in it, and the cells go back."],
  ["Plateau", "The time when an illness neither gets worse nor better."],
  ["Reflex grades", "0 is absent, 1 plus is faint, 2 plus is normal, 3 plus and 4 plus are too strong."],
  ["Reinforcement", "Hooking the fingers together and pulling while a reflex is tested, to bring out a weak one."],
  ["Root", "The first stretch of a nerve, where it leaves the cord."],
  ["Sensory level", "A line across the trunk below which feeling is changed. It points to the cord."],
  ["Spinal shock", "The first days of a cord lesion, when the reflexes below it can be silent instead of brisk."],
  ["Straight leg raise", "Lifting the straight leg of someone who lies on the back. It pulls on the nerve roots and hurts when they are inflamed or pressed."],
  ["Sugammadex", "A drug that catches rocuronium in the blood and ends its effect within minutes."],
  ["Sural sparing", "A normal sensory response in the calf while those of the hand are abnormal. Specific for this group of illnesses, but often missing."],
  ["Tracheostomy", "An opening in the windpipe, below the voice box, for a breathing tube."],
  ["Treatment-related fluctuation", "A clear worsening after improvement or a plateau, within eight weeks of the first weakness."],
  ["Vital capacity", "The amount of air from the deepest breath in to the longest breath out. In a healthy man of his size about 5 liters."],
  ["Weaning", "Taking over the breathing from a ventilator, step by step."]
],

faq: [
  ["Why was he not just sent home for a nerve study on Tuesday?", "Two days from the first weakness to the hospital, a weak face and a sum score of 40 give him 5 points of 7. In that group 65% needed a ventilator within a week[@Leonhard2019]. By Tuesday he would have been at the bottom of the curve, at home."],
  ["Is 98% saturation reassuring in a weak patient?", "It tells you that the lungs work. It does not tell you whether the muscles do. Between 14:00 on Day 0 and 11:00 on Day 1 his vital capacity fell by 56%, and the saturation went from 98 to 97%."],
  ["When do I intubate someone with this illness?", "Before it is an emergency: vital capacity below 20 mL/kg, pull weaker than 30, push below 40 cm H₂O, or a fall of 30% in any of them[@Lawn2001], and earlier if the throat cannot clear saliva. In one hospital, 36 people were intubated by plan and seven in an emergency; one who had stopped breathing was left with brain damage[@Wijdicks2003]."],
  ["Is the first spinal tap useful at all?", "Yes, for the cells. More than 50 white cells would point elsewhere[@Leonhard2019]. The protein tells you little on day one and more after a week."],
  ["Is immunoglobulin better than plasma exchange?", "They are equal: 0.02 of a disability grade apart (95% CI −0.20 to 0.25) in 536 people[@Hughes2014]. Choose the one your hospital can start tonight."],
  ["How late can treatment start?", "Immunoglobulin within two weeks of the first weakness, by expert opinion up to four; plasma exchange within four weeks. Both in someone who cannot walk without help[@vanDoorn2023]."],
  ["What are the risks of immunoglobulin?", "In one study 43% of 117 patients had side effects, most of them minor[@Wittstock2003]. Rarer and worse: clots, kidney injury, sterile meningitis, allergy. Among 19,069 people given it for the first time in the United States, arterial clots were 4.7 times as frequent in the first three days as in the third and fourth week (95% CI 1.87 to 11.90), about 9 more per 10,000[@Ammann2022]."],
  ["Why did the laboratory sodium read 132?", "The large amount of protein in the immunoglobulin misled the analyzer. The blood gas machine read 136 and the osmolality was normal. This false low sodium has been described after immunoglobulin[@Lawn1998]. Restricting his fluids would have been a mistake."],
  ["Does he need an antibiotic for the stomach germ?", "No. His diarrhea ended a week before the first weakness, and we found no trial that shows a benefit for the nerves. The finding explains, and it is reportable."],
  ["What does a blood pressure swing need?", "First a search for its trigger: bladder, pain, suction, position. If a drug is needed, use one that is gone within minutes (expert opinion)[@Zaeem2019]."],
  ["How does a treatment-related dip differ from a new chronic illness?", "A dip comes within eight weeks of the first weakness, once or twice. Worse after eight weeks, or three times, points to a chronic inflammatory neuropathy with a fast start[@Ruts2010b]."],
  ["What can he expect in the long run?", "About 80% walk without help at six months[@Leonhard2019]. Fatigue is common, unrelated to strength, and found in 60 to 80%[@Leonhard2019]. Graded exercise helped in a small study of 20 people[@Garssen2004]."],
  ["Can he be vaccinated again?", "Yes, with a decision for each vaccine. In 550 people followed for years, six had the illness twice, and none of the six had been vaccinated in the two months before[@Baxter2012]."],
]
});
