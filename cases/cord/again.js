/* Asked and examined again at ten later hours, and the drugs that can be stopped. Values: notes, flowsheets, MAR; what is new here stands in dossiers/cord.facts.md, section 14.
   Until phase 4 nothing here names the disease. Blocks with after wait for their step, on the path and in free play. */
CASEPACK({ id: "cord",
  now: {
    2: [
      { when: "Day 0 · 13:30", lead: "Hospital Medicine took the fifth gram off the list at noon and put the line on hold. Raymond wants to know why. Diane has her handbag on her knees.",
        hx: [
          { q: "Are your legs any different from this morning?", syn: "weaker stronger better worse change now toes wiggle move", a: "“Same boots, same concrete. The heels still slide, an inch or two. I tell the toes to move and they don’t get the message.”" },
          { q: "Has the numbness moved up since this morning?", syn: "numb numbness higher level climbing belly ribs", a: "“Still the belly button. Your colleague drew a line there with a pen. It hasn’t crossed it.”" },
          { q: "How is it with the catheter?", syn: "bladder urine foley tube pee pain", a: "“I didn’t know how full I was until I wasn’t. I can’t feel the tube. Is that good or bad?”" },
          { q: "What did they tell you about the steroid?", syn: "why stopped fifth dose gram methylprednisolone", a: "“That it’s off, and that you’re not so sure about the inflammation any more. I told the night nurse: two bags of that stuff and my legs quit. She wrote it down.”" },
          { q: "Any pain, in the calves too? Trouble breathing?", syn: "calf leg swelling clot chest pain headache short of breath SOB dyspnea", a: "“My back, one out of ten, from lying around. Nothing in the chest, no headache, I breathe fine. The calves? I’m not sure I’d feel it if they hurt.”" }
        ],
        ex: [
          { m: "Power in the legs, against 10:05", syn: "strength motor weakness hips knees ankles", f: "Unchanged. Hips 2, knees 3−, ankles 1 on both sides. 13 of 50.", abn: true, ev: ["e_paraparesis"], why: "The same muscles, the same hour written beside them: that is how a slope is found." },
          { m: "Wiggle the toes", syn: "move toes feet", f: "The right great toe flickers. On the left nothing moves.", abn: true },
          { m: "Upper edge of the numbness, against the pen mark", syn: "sensory level pin numb", f: "At the navel, on the mark.", abn: true, ev: ["e_sens_level"] },
          { m: "Reflexes", syn: "knee ankle jerk plantar babinski", f: "Knees 3+, ankles absent. Right great toe up, left mute.", abn: true, ev: ["e_mixed_unl", "e_knee_hyper", "e_ankle_absent"] },
          { m: "Belly and catheter bag", syn: "abdomen bladder urine output foley", f: "The dull swelling below the navel is gone. 150 mL in the bag since eleven, clear.", why: "He makes about 60 mL an hour. The kidneys have not suffered." },
          { m: "Calves and thighs", syn: "clot DVT swelling leg girth tender", f: "Soft and cool, 37.0 and 36.0 cm as this morning. No swelling.", why: "He would not feel a tender calf, so somebody has to look and measure." },
          { m: "Skin over the sacrum and the heels", syn: "pressure sore ulcer", f: "The red patch, 3 by 4 cm, still turns white under a finger. He lies on his left side.", abn: true },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate", f: "146/84, pulse 76." }
        ] },
      { after: "p-canal", when: "Day 0 · 17:50", lead: "He came back from the scanner an hour ago, after two hours on a hard table. Supper stands on the tray.",
        hx: [
          { q: "Did the scan or the contrast make anything worse?", syn: "MRI scanner dye lying flat after worse", a: "“Flat like a board, and that drumming. The legs? No different. My back knows about it.”" },
          { q: "Can you wiggle your toes, or lift a heel?", syn: "legs weaker stronger move now change", a: "“The heels slide. The toes don’t get the message. Same as noon.”" },
          { q: "Has the numbness gone higher?", syn: "numb level climbing belly ribs moved up", a: "“No. The nurse checks the pen line every time she turns me.”" },
          { q: "Headache, chest pain, trouble breathing?", syn: "short of breath SOB dyspnea chest headache pain", a: "“No headache, nothing in the chest. I breathe fine, flat too. The back is stiff, one out of ten.”" },
          { q: "Are your calves sore or swollen?", syn: "calf pain leg clot DVT swelling", a: "“Not that I can feel. The nurse measured them, and she put those sleeves on that squeeze me all day.”" },
          { q: "What do you think is wrong with you?", syn: "understand diagnosis worried afraid ideas", a: "“This morning I had an inflammation. Now nobody says the word, and everybody points at the same spot on the screen. You tell me.”" }
        ],
        ex: [
          { m: "Power in the legs, against noon", syn: "strength motor weakness hips knees ankles", f: "Unchanged. Hips 2, knees 3−, ankles 1 on both sides.", abn: true, ev: ["e_paraparesis"] },
          { m: "Toes", syn: "wiggle move toes feet", f: "A flicker of the right great toe, nothing on the left.", abn: true },
          { m: "Upper edge of the numbness, against the pen mark", syn: "sensory level pin numb", f: "At the navel, on the mark.", abn: true, ev: ["e_sens_level"] },
          { m: "Reflexes", syn: "knee ankle jerk plantar babinski", f: "Knees 3+, ankles absent.", abn: true, ev: ["e_mixed_unl", "e_knee_hyper", "e_ankle_absent"] },
          { m: "Calves and thighs under the sleeves", syn: "clot DVT swelling leg girth tender", f: "Soft, equal to this morning. Skin intact." },
          { m: "Catheter bag", syn: "bladder urine output foley", f: "About 330 mL since the first 690, clear." },
          { m: "Breathing: cough, and count aloud on one breath", syn: "vital capacity lungs respiratory", f: "Strong cough, counts to 38." },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate", f: "148/86, pulse 78, 97% on room air." }
        ] }
    ],
    3: [
      { when: "Day 0 · 18:45", lead: "Four services have called about him in the last hour, and he has heard the telephone.",
        hx: [
          { q: "Are your legs weaker than this morning?", syn: "worse better change now numb higher", a: "“No worse, no better. And the numbness is still at the belly button, I check it myself.”" },
          { q: "What have you heard about tonight?", syn: "plan understand told", a: "“There’s a cart outside my door with a tube for my neck on it. One of you says tonight, one says never. I’d like one answer.”" },
          { q: "If somebody offered you the fifth bag tonight, what would you say?", syn: "steroid restart dose methylprednisolone", a: "“Four times I said thank you. Tonight I’d ask what for.”" },
          { q: "Would you agree to a test of the vessels tomorrow, through the groin?", syn: "consent angiogram catheter anesthesia sedation agree", a: "“If you tell me what it’s for. And if my breathing machine comes along. Does it hurt?”" },
          { q: "When did you last eat and drink?", syn: "food fasting npo supper", a: "“Pot roast, an hour ago. I sent the jello back.”" },
          { q: "His nurse: what has he had today?", syn: "medicines drugs given doses blood thinner enoxaparin lisinopril insulin", a: "“Lisinopril and amlodipine at twenty past eight. Enoxaparin 40 at five twenty. Insulin three times, two units the last time. No steroid today.”" }
        ],
        ex: [
          { m: "Power in the legs", syn: "strength motor weakness hips knees ankles toes", f: "Unchanged since 10:05. Hips 2, knees 3−, ankles 1 on both sides.", abn: true, ev: ["e_paraparesis"] },
          { m: "Upper edge of the numbness", syn: "sensory level pin numb", f: "At the navel, on the pen mark.", abn: true, ev: ["e_sens_level"] },
          { m: "Groins and foot pulses", syn: "femoral artery pulses angiogram access", f: "Both femoral pulses strong, no bruit. Pulses in both feet 2+, warm toes.", why: "Write them down before anybody puts a needle into the groin." },
          { m: "Catheter bag", syn: "bladder urine output foley", f: "380 mL since the first 690, clear." },
          { m: "Calves", syn: "clot DVT swelling leg", f: "Soft and equal, sleeves running." },
          { m: "Skin over the sacrum", syn: "pressure sore ulcer", f: "The red patch still turns white under a finger.", abn: true },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate mean pressure MAP", f: "146/84, mean 105, pulse 76." }
        ] },
      { after: "p-talk", when: "Day 0 · 22:00", lead: "The talk is over. “Fourteen steps” stands on the whiteboard, and the mask of his breathing machine hangs on the rail.",
        hx: [
          { q: "How are you after the talk?", syn: "mood coping afraid angry feel", a: "“Angry, for ten minutes. Then I thought, at least somebody looked. Diane cried in the hallway and thinks I don’t know.”" },
          { q: "Tell me in your own words what happens tomorrow.", syn: "understand consent angiogram plan teach back", a: "“A thin tube from the groin, up to the vessels of my cord. Two or three hours, awake, with something to take the edge off. I hold my breath when they say so. Nothing to eat after midnight.”" },
          { q: "Are your legs any weaker tonight?", syn: "worse change numb higher", a: "“Same. I check every ten minutes. Is that too often?”" },
          { q: "Have your bowels moved?", syn: "stool constipation", a: "“Four days now. They gave me a powder and two pills at nine. No pushing, they said.”" },
          { q: "Can you sleep?", syn: "insomnia tired", a: "“I might. First night without that stuff in me.”" },
          { q: "His nurse: what do you give him if he feels sick?", syn: "nausea vomiting dexamethasone ondansetron antiemetic", a: "“Ondansetron. Dexamethasone is crossed out, and the pharmacist wrote why.”" }
        ],
        ex: [
          { m: "Power in the legs", syn: "strength motor weakness hips knees ankles toes", f: "Unchanged. Hips 2, knees 3−, ankles 1 on both sides.", abn: true, ev: ["e_paraparesis"], why: "If this number falls tonight: examine, blood pressure, bladder, and the telephone. No steroid." },
          { m: "Upper edge of the numbness", syn: "sensory level pin numb", f: "At the navel, on the pen mark.", abn: true, ev: ["e_sens_level"] },
          { m: "Catheter bag", syn: "bladder urine output foley", f: "190 mL since a quarter to seven." },
          { m: "Breathing with his mask on", syn: "CPAP apnea oxygen saturation", f: "14 a minute, 96%. No leak." },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate mean pressure MAP", f: "142/82, mean 102, pulse 72." },
          { m: "Skin, turned to the right side", syn: "pressure sore ulcer sacrum heels", f: "Red patch unchanged and still blanching. Heels in the air.", abn: true }
        ] }
    ],
    4: [
      { when: "Day 1 · 11:20", lead: "Back in his room since eleven. He lies flat until ten to one, with a small dressing in the right groin.",
        hx: [
          { q: "How was it?", syn: "angiogram procedure test pain", a: "“Hot, every time the dye went in. And ‘don’t breathe’ about thirty times. I’ve had worse days on a ladder.”" },
          { q: "Are your legs the same as before the test?", syn: "weaker worse change numb", a: "“Same. I slid the heels for the nurse in the hallway, and she wrote it down.”" },
          { q: "Any pain in the groin, the leg or the back?", syn: "hurt bleeding", a: "“The groin is sore, one out of ten. I’m not allowed to lift my head, so I’m reading the ceiling.”" },
          { q: "Has anybody told you what they saw?", syn: "result found find anything know understand show", a: "“The doctor at the screen said, ‘We found it,’ and that you would explain. So?”" },
          { q: "What do you want to know first?", syn: "questions want treatment options", a: "“Can it be fixed. And can it be fixed once.”" }
        ],
        ex: [
          { m: "Power in the legs, against 06:30", syn: "strength motor weakness hips knees ankles toes", f: "Unchanged. Hips 2, knees 3−, ankles 1 on both sides.", abn: true, ev: ["e_paraparesis"], why: "New weakness after an angiogram of the cord is an emergency. There is none." },
          { m: "Right groin", syn: "access site hematoma bleeding puncture", f: "Dressing dry, flat, no swelling, no bruit." },
          { m: "Foot pulses", syn: "circulation femoral", f: "2+ on both sides, feet warm." },
          { m: "Upper edge of the numbness", syn: "sensory level pin numb", f: "At the navel.", abn: true, ev: ["e_sens_level"] },
          { m: "Wakefulness after the sedation", syn: "mental status alert orientation", f: "Awake and joking, knows the date. 97% on room air." },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate", f: "138/78, pulse 72." },
          { m: "Skin over the sacrum", syn: "pressure sore ulcer", f: "The red patch is smaller than yesterday and turns white under a finger.", abn: true }
        ] },
      { after: "p-op", when: "Day 2 · 13:00", lead: "The recovery room, an hour after the last stitch. His own mask lies on the pillow.",
        hx: [
          { q: "Do you know where you are?", syn: "orientation confused awake", a: "“In the place where people ask me where I am.” He gives the day as well." },
          { q: "Are your legs any different?", syn: "better worse move toes numb", a: "“I told them to move before I opened my eyes. Same as this morning. The surgeon says that was the plan for today.”" },
          { q: "How bad is the pain?", syn: "hurt wound back", a: "“Five, in the middle of my back. Three if I don’t laugh.”" },
          { q: "Do you feel sick? Any headache?", syn: "nausea vomiting headache spinal fluid leak", a: "“No, and no.” His nurse adds: “He had ondansetron. Somebody reached for dexamethasone, and the warning in the chart stopped them.”" }
        ],
        ex: [
          { m: "Power in the legs, first check of twelve", syn: "strength motor weakness hips knees ankles toes", f: "Hips 2, knees 3−, ankles 1 on both sides, as before the operation.", abn: true, why: "The pressure is gone within a minute. The cord takes months. The same legs as this morning are a good result today." },
          { m: "Upper edge of the numbness", syn: "sensory level pin numb", f: "At the navel, as before.", abn: true },
          { m: "Wound", syn: "dressing incision back", f: "Dressing dry and flat, no swelling." },
          { m: "Arms and hands", syn: "arm power face down positioning", f: "5 of 5 everywhere, after four hours face down." },
          { m: "Reflexes", syn: "knee ankle jerk plantar", f: "Knees 3+, ankles absent.", abn: true },
          { m: "Breathing", syn: "oxygen saturation CPAP lungs", f: "14 a minute, 98% with 2 liters of oxygen." },
          { m: "Blood pressure and pulse", syn: "BP vital signs heart rate mean pressure MAP", f: "134/74, mean 94, pulse 82. The goal is a mean of 80 or more." }
        ] },
      { after: "p-q7", when: "Day 3 · 14:20", lead: "His nurse has called you. He has been sitting in a chair for eight minutes, for the first time since he came, and both legs “went like lead”.",
        hx: [
          { q: "What happened, and how fast?", syn: "weak weaker legs sudden start", a: "“I sat there like a king. Then they got heavy, both of them, from the hips down, in a minute or two. Like after the second bag.”" },
          { q: "Any new pain in your back?", syn: "hurt wound hematoma", a: "“No. The cut is sore, three out of ten, like this morning.”" },
          { q: "Are you dizzy? Is it getting dark before your eyes?", syn: "lightheaded faint vision gray", a: "“A bit gray at the edges. I thought that’s what sitting is like now.”" },
          { q: "Has the numbness gone higher? The arms?", syn: "numb level climbing hands", a: "“Still the belly button. The arms are fine.”" },
          { q: "His nurse: what has he had since last night?", syn: "medicines drugs given doses blood thinner amlodipine tamsulosin enoxaparin", a: "“Tamsulosin at bedtime and amlodipine at eight, as at home. No enoxaparin since the operation. He has hardly drunk anything today. No stockings yet.”" }
        ],
        ex: [
          { id: "d3-bp", m: "Blood pressure, in the chair", syn: "BP vital signs pulse orthostatic hypotension mean pressure MAP", f: "96/58, mean 71, pulse 104. At eight this morning, in bed, it was 128/72.", abn: true, why: "One minute, and it comes before any scan. An injured cord feels a fall in pressure that a healthy one would not notice." },
          { m: "Power in the legs, in the chair", syn: "strength motor weakness hips knees ankles toes", f: "Hips 1 (this morning 2), knees 2 (3−), ankles 0 (1), the same on both sides.", abn: true },
          { id: "d3-flat", m: "Lay him flat, and test the legs again", syn: "lie down supine bed legs up recheck", is: "nur-flat", f: "At 14:45, after twenty minutes: 126/72, pulse 86. Hips 2, knees 3−, ankles 1, as this morning.", why: "The legs came back with the pressure. That says what took them. It does not yet exclude a hematoma or a clot in the veins, and nobody gives a blood thinner before the MRI has done so." },
          { m: "Upper edge of the numbness", syn: "sensory level pin numb", f: "At the navel, as this morning.", abn: true },
          { m: "Wound", syn: "dressing incision back swelling hematoma", f: "Flat, dry, no more tender than this morning." },
          { m: "Arms, face and speech", syn: "cranial nerves arm power stroke", f: "Normal." },
          { m: "Calves", syn: "clot DVT swelling leg", f: "Soft and equal." }
        ] },
      { after: "p-closed", when: "Day 7 · 10:30", lead: "The angiography suite again, for twenty minutes this time. The groin is washed.",
        hx: [
          { q: "What is new since the operation?", syn: "better stronger legs change improving", a: "“The right foot. I can pull it up. Not much, but it’s mine again. The left one is thinking about it.”" },
          { q: "How is sitting now?", syn: "chair dizzy pressure lead", a: "“With the belly band and the long socks, an hour. No more lead.”" },
          { q: "How do you manage the bladder?", syn: "catheter urine pee", a: "“Every six hours, with a thin tube. I do it myself since yesterday. There’s a sentence I never planned to say.”" },
          { q: "And the bowels?", syn: "stool constipation", a: "“After breakfast, by appointment.”" },
          { q: "What are you working toward?", syn: "goal want stairs home", a: "“Fourteen. I count them at night.”" }
        ],
        ex: [
          { m: "Power in the legs", syn: "strength motor weakness hips knees ankles toes score", f: "Hips 3− on both sides, knees 3, ankles up 2, great toes 1, ankles down 2. 20 of 50. It was 18 on Day 5 and 13 before the operation.", abn: true, why: "Small steps, and every one of them written down with its day." },
          { m: "Upper edge of the numbness", syn: "sensory level pin saddle", f: "Still the navel. The saddle is duller than the legs.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk plantar", f: "Knees 3+, ankles absent.", abn: true },
          { m: "Blood pressure, lying and after ten minutes in the chair", syn: "BP vital signs orthostatic pulse", f: "132/78 lying, 122/72 sitting, with stockings and binder. The legs stay the same." },
          { m: "Wound", syn: "dressing incision back staples", f: "Clean and dry, staples in." },
          { m: "Bladder after voiding", syn: "residual catheter scan urine", f: "380 mL by catheter at six this morning.", abn: true },
          { m: "Calves", syn: "clot DVT swelling leg", f: "Soft and equal. Enoxaparin every evening." },
          { m: "Skin", syn: "pressure sore sacrum heels", f: "The redness over the sacrum is gone." }
        ] },
      { after: "p-waiting", when: "Day 9 · 11:00", lead: "The bag is packed. The transport to rehabilitation comes at noon.",
        hx: [
          { q: "What would make you call us the same day?", syn: "warning return precautions red flags discharge", a: "“Weaker legs. The numbness going up. Fever, a wet wound, a fat calf. Or if I can’t pass water at all. It’s on the paper, and Diane has the paper.”" },
          { q: "Who must never give you a steroid?", syn: "epidural injection allergy card pain clinic", a: "“Anybody, until you’ve looked at the scan in three months. Not in the arm, not in the back. The card is in my wallet, in front of the license.”" },
          { q: "What did you do in therapy yesterday?", syn: "walk stand steps better", a: "“Four steps, in the bars, with two braces and a big fellow holding my belt. Four. I’ll need ten more.”" },
          { q: "Diane, how are you?", syn: "wife caregiver coping", a: "“I slept. I’m taking the calendar with me. There’s a new column on it.”" }
        ],
        ex: [
          { m: "Power in the legs", syn: "strength motor weakness hips knees ankles toes score", f: "Hips 3 and 3−, knees 3+, ankles 2, great toes 2 and 1. 22 of 50.", abn: true },
          { m: "Walking", syn: "gait stand bars", f: "Four steps in the parallel bars, two ankle braces, one helper.", abn: true },
          { m: "Blood pressure and pulse", syn: "BP vital signs", f: "134/78, pulse 74." },
          { m: "Wound", syn: "dressing incision staples", f: "Clean. Staples come out on Day 16." },
          { m: "Bladder", syn: "residual catheter urine", f: "350 to 450 mL by catheter every six hours.", abn: true }
        ] },
      { after: "p-month6", when: "Month 6", lead: "Clinic. He comes in with one cane, and Diane two steps behind him with the calendar.",
        hx: [
          { q: "What can you do again?", syn: "walk stairs better goal sleep upstairs", a: "“Stairs. Fourteen, with the rail and the cane, since last month. I’m upstairs. The beagle got the couch.”" },
          { q: "What is still wrong?", syn: "numb feet soles worse problem", a: "“The soles. Same cardboard. And the left foot catches when I’m tired.”" },
          { q: "Bladder, bowels, sex?", syn: "catheter urine stool erection", a: "“I go by myself, and one catheter at bedtime. Bowels every other day. The other thing works halfway, with a pill. We laugh more than we used to.”" },
          { q: "Are you working?", syn: "job teach apprentices", a: "“Two mornings a week I teach wiring, from a stool. No ladders. Tyler sits in the front row.”" },
          { q: "How is your mood?", syn: "depressed sad sleep low", a: "“Some low days. I say so now. Diane says that’s new.”" },
          { q: "What would make you call us?", syn: "warning worse again recurrence", a: "“One step down. Diane writes it on the calendar, and then we call you and not the pain clinic.”" }
        ],
        ex: [
          { m: "Power in the legs", syn: "strength motor weakness hips knees ankles toes score", f: "Hips 4, knees 5, ankles up 4 and 3, great toes 3, ankles down 4. 39 of 50.", abn: true },
          { m: "Reflexes", syn: "knee ankle jerk plantar babinski", f: "Knees 3+, ankles absent. Both great toes go up, the left one too.", abn: true, why: "The left toe was mute on Day 0 because it had no power. Now it can answer, and it says the same as the right." },
          { m: "Feeling", syn: "sensory pin vibration saddle level", f: "Pin patchy below the knees, saddle duller on the left. Vibration felt at the knees, not at the ankles.", abn: true },
          { m: "Walking", syn: "gait cane speed", f: "One cane, 10 m in 17 seconds. The left toe catches toward the end.", abn: true },
          { m: "Strain for ten seconds again", syn: "valsalva cough strain", f: "Nothing. No tingling in the legs.", why: "On Day 0 straining made both legs buzz. The way from his chest to the veins of his cord is closed." },
          { m: "Blood pressure, lying and standing", syn: "BP vital signs orthostatic pulse", f: "132/78 lying, 126/76 after three minutes on his feet." }
        ] }
    ]
  },

  stops: [
    { id: "st-ivmp", med: "Methylprednisolone 1,000 mg IV, dose 5 due at 18:00", syn: "solumedrol solu-medrol steroid steroids corticosteroid ivmp fifth gram", phase: 1, until: 4, good: true, is: "stop-ivmp",
      text: "Right, and today. Who gets weaker on a treatment needs a new look at the diagnosis before the next dose. Four days need no taper. The pharmacist writes on the night sheet: no steroid under any name without a call to neurology." },
    { id: "st-plex", med: "Plasma exchange, dialysis line planned for 14:00", syn: "plex plasmapheresis apheresis tunneled dialysis catheter line exchange", phase: 1, until: 4, good: true, is: "stop-plex",
      text: "Right for today. It takes antibodies out of the blood, and nobody has shown that antibodies do this to him. The apheresis physician: “The machine will be here tomorrow, if you find that he needs it.”" },
    { id: "st-tamsul", med: "Tamsulosin 0.4 mg at bedtime", syn: "flomax alpha blocker prostate", phase: 1, until: "p-month6", good: true,
      text: "Right. It was started by telephone, for a prostate that nobody had examined. In three months it has done nothing for his bladder, and it lowers the blood pressure when he sits up." },
    { id: "st-ibu", med: "Ibuprofen as needed, from home", syn: "nsaid advil motrin", phase: 1, until: "p-month6", good: true,
      text: "Right. He has had none for two weeks. With contrast ahead, and perhaps a wound, it stays off." },
    { id: "st-lisin", med: "Lisinopril 20 mg in the morning", syn: "ace inhibitor zestril", phase: 1, until: "p-month6", good: true,
      text: "Right, from tomorrow on: today’s tablet went in at 08:20. Contrast may come, perhaps an anesthetic, and an injured cord needs its blood pressure." },
    { id: "st-ppi", med: "Pantoprazole 40 mg IV", syn: "protonix ppi stomach", phase: 1, until: 4, good: true,
      text: "Right. It came with the steroid and can leave with it." },
    { id: "st-amlo", med: "Amlodipine 5 mg in the morning", syn: "norvasc calcium blocker blood pressure", phase: 1, until: "p-q7", good: false,
      text: "Leave it for now. 146/84 in bed asks for no change. Look at it again on the day he sits in a chair for the first time." },
    { id: "st-gaba", med: "Gabapentin 300 mg three times a day", syn: "neurontin", phase: 1, until: "p-month6", good: false,
      text: "Not from one day to the next. It helps little and makes him drowsy, so plan a slow taper for the clinic. It does not weaken his legs." },
    { id: "st-enox2", med: "Enoxaparin 40 mg once a day", syn: "lovenox heparin blood thinner prophylaxis", phase: 2, after: "p-canal", until: "p-day3",
      text: "Paused, not ended. One dose went in at 17:20 on Day 0. The next one waits until the needles and any operation are over. The sleeves stay on, because his legs hardly move." },
    { id: "st-amlo3", med: "Amlodipine 5 mg in the morning", syn: "norvasc calcium blocker blood pressure", phase: 4, after: "p-q7", until: "p-month6", good: true,
      text: "Right, now that he sits. 96/58 in the chair took his legs away for 25 minutes. It can come back when he sits without a fall in pressure." },
    { id: "st-enox4", med: "Enoxaparin 40 mg every evening", syn: "lovenox heparin blood thinner prophylaxis", phase: 4, after: "p-day3", until: "p-month6", good: false,
      text: "Better not. The wound is dry, his legs carry him nowhere yet, and the weeks of highest risk for a clot lie ahead. It is planned until week 8." }
  ]
});
