/* Asked and examined again in later phases, and the drugs that can be stopped.
   Every value is in the notes, the flowsheets or the medication record; what was added for this file stands in dossiers/cvst.facts.md, section "Asked again". */
CASEPACK({ id: "cvst",
  recorded: "As recorded between 05:15 and 05:40 on Day 0, before the second scan. How she is later stands above.",
  now: {
    2: { when: "Day 0 · 06:12", lead: "Back from the scanner, in Room 6 again. Magnesium is still running.",
      hx: [
        { q: "How is your head now?", syn: "headache pain worse better after the scan flat table", a: "“Five, sitting. On that table it was eight. Can we please not do that again?”" },
        { q: "Is anything new: the leg, the eyes, another twitch?", syn: "change changed worse than before weakness vision seizure jerk again new symptoms", a: "“The foot is still asleep.” Nothing else. Marco kept his eyes on that foot all the way back: it did not move by itself." },
        { q: "When did you last eat, drink and feed Luca?", syn: "food meal water breastfeed last milk hungry thirsty", a: "“Toast at lunch. A little water in the night.” Luca drank at half past one. “He will wake up any minute. Can I?”" },
        { q: "Do you bleed easily? An ulcer, black stools, an operation that would not stop?", syn: "bleeding risk ulcer stomach gums bruise bruises contraindication", a: "“No. They took out four wisdom teeth and I baked the next day.” Never an ulcer, never black stools. What still comes after the birth is almost nothing." },
        { q: "Marco, what do you want to ask us?", syn: "partner husband family questions worry afraid", a: "“You all went quiet in front of that screen. What did you see?”" }
      ],
      ex: [
        { m: "Wakefulness", syn: "gcs glasgow coma scale consciousness mental status alert orientation", f: "15 and drowsy, as at 05:15. She finds the month after a few seconds.", abn: true },
        { m: "Strength of the left side", syn: "power motor arm leg hip ankle weakness", f: "Left arm 4, left hip 3, left ankle 3. The right side is strong.", abn: true },
        { m: "Pupils", syn: "light reflex pupil size", f: "4 mm, equal, brisk." },
        { m: "Blood pressure and pulse", syn: "bp heart rate vital signs", f: "138/84, 92 a minute. Nobody has given a drug for it.", why: "It falls by itself. A pressure that had broken a vessel would not." },
        { m: "Knee reflexes, breaths and urine on magnesium", syn: "magnesium toxicity respiratory rate reflex", f: "Both knee reflexes present, 14 breaths a minute, 45 mL of urine in the last hour." },
        { m: "Skin and breathing after the contrast", syn: "allergy allergic hives rash wheeze reaction", f: "No hives, no wheeze, no swelling of the lips." },
        { m: "Look for bleeding: gums, skin, needle sites, epidural sites, pad", syn: "bruises puncture back lochia", f: "Dry everywhere. A little brown-pink on the pad." },
        { m: "Weight, on the bed scale", syn: "kilograms kg dose body weight", f: "70 kg." }
      ] },
    3: [{ after: "p-day1", when: "Day 1 · 18:00", lead: "The phone rang at 17:43. “Bed 4. She is hard to keep awake, and the headache is nine. Can you come?” The nurse holds the syringe that is due at 18:25 and waits for your word (under Orders: give that dose, or hold it).",
      hx: [
        { id: "n3-nurse", q: "Nurse, what has happened since noon?", syn: "nurse afternoon today course timeline what changed", a: "“Soup at twelve, awake, headache six. At half past three it was seven, and she got one oxycodone. At ten to five we changed her sheets. At twenty to six I could hardly keep her awake. The bed was still flat from the sheets. I put it up and called you.”" },
        { id: "n3-sofia", q: "Sofia, how is your head?", syn: "headache pain how are you feeling sofia", a: "Her eyes open and close again. “Nine.” Asked for the month, she names the wrong one." },
        { id: "n3-marco", q: "Marco, when was she last herself?", syn: "last known well normal husband partner when did it start", a: "“At three. I came back from my nap and she complained about the coffee. Since five she only sleeps.” He looks at the syringe on the table. “Did the injections do this?”" },
        { id: "n3-drugs", q: "What has she had today, and what is due?", syn: "medicines medications drugs given last dose enoxaparin oxycodone saline chart", a: "The nurse reads from the chart. Enoxaparin 70 mg at 06:25, the next at 18:25. Levetiracetam at 06:30. Acetaminophen 1 g at 09:00. Oxycodone 5 mg at 15:30. The saline came off at 15:00, because she was drinking." },
        { id: "n3-new", q: "Any jerking, vomiting or a fall?", syn: "seizure twitch convulsion vomit vomiting nausea fall trauma", a: "“None of it. She has not been out of bed,” says the nurse." },
        { id: "n3-luca", q: "When did she last feed Luca, and how is he?", syn: "baby breastfeed milk sleepy newborn", a: "“At two. He drank well,” says Marco. “He is more awake than she is.”" }
      ],
      ex: [
        { id: "n3-gcs", m: "Glasgow Coma Scale", syn: "gcs wakefulness consciousness mental status alert orientation neuro check neurological examination", f: "Eyes open to voice (3), confused (4), obeys (6): 13. At 15:30 it was 15.", abn: true, why: "On Day 0 neurosurgery and the ICU wrote down the same line: two points down, and everybody comes." },
        { id: "n3-power", m: "Strength, side against side", syn: "motor power weakness arm leg hip ankle left right", f: "Left arm 4 minus, left hip 2, left ankle 2. At noon it was 4, 3 and 3. The right side is 5.", abn: true, why: "A sleepy person moves everything less. She moves the left less than before and the right as always." },
        { id: "n3-pupils", m: "Pupils", syn: "light reflex pupil size blown", f: "4 mm, equal, brisk.", why: "A wide, slow right pupil would mean that the brain is being pushed against the brainstem. Pinpoint pupils would point to an opioid." },
        { id: "n3-breath", m: "Breaths, saturation, cough", syn: "airway respiratory rate oxygen spo2 breathing", f: "14 a minute, 97% on room air, strong cough.", why: "An opioid that makes somebody this sleepy usually slows the breathing as well." },
        { id: "n3-bp", m: "Blood pressure, pulse, temperature", syn: "vital signs bp heart rate fever", f: "152/88, 72 a minute, 37.2 °C.", abn: true, why: "The pressure is up and the pulse is down compared with this morning (130/78, 80). In a swollen brain that pair is a warning." },
        { id: "n3-glu", m: "Fingerstick glucose", syn: "sugar", f: "108 mg/dL." },
        { id: "n3-bed", m: "The bed, the neck, the drips", syn: "head of bed angle position flat pillow iv line", f: "Head of the bed at 30 degrees since 17:40, flat for 50 minutes before that. Neck straight. No drip is running.", abn: true },
        { id: "n3-twitch", m: "Watch face, hands and feet for a full minute", syn: "seizure nonconvulsive jerking eye deviation twitching", f: "No jerking. The eyes rest in the middle, the lids are still." },
        { id: "n3-disc", m: "Optic discs and eye movements", syn: "fundus fundoscopy papilledema sixth nerve abduction", f: "As yesterday: both discs swollen, both eyes short on the way out, the left more.", abn: true },
        { id: "n3-nihss", m: "NIH Stroke Scale", syn: "nihss stroke score", f: "8. On arrival it was 6.", abn: true }
      ] },
    { after: "p-change", when: "Day 1 · 19:50", lead: "The scan of the evening has been read. Neurology, neurosurgery and the neuro ICU stand at her bed with Marco. The syringe is still on the table.",
      hx: [
        { q: "Sofia, can you hear me? What hurts?", syn: "headache pain how is your head sofia", a: "Her eyes open. “Eight.” She still names the wrong month." },
        { q: "Neurosurgeon, would you operate tonight?", syn: "surgery operation craniectomy neurosurgery", a: "“No. The cisterns are open, and she obeys. The operating room knows her name. I want a list on this wall of what brings me back.”" },
        { q: "ICU doctor, what went wrong this afternoon?", syn: "cause why sleepier reason sodium oxycodone flat intensivist", a: "“Two things that I can put right in ten minutes: fifty minutes flat, and one opioid. The sodium went from 138 to 135. That is still normal, and I want it to stay there.”" },
        { q: "Marco, what do you want to know?", syn: "partner husband family question worry", a: "“If you stop it, what does the clot do? If you give it, what does the blood do? I want to hear both in one sentence.”" },
        { q: "Nurse, what do you need from us for the night?", syn: "night orders plan checks nurse", a: "“One page. What I do at which number, and whom I call first. And a sign above the bed, so that nobody lays her flat for the sheets again.”" }
      ],
      ex: [
        { m: "Glasgow Coma Scale", syn: "gcs wakefulness consciousness mental status alert orientation neuro check neurological examination", f: "Eyes open to voice (3), confused (4), obeys (6): 13, as at 18:00.", abn: true },
        { m: "Pupils", syn: "light reflex pupil size blown", f: "4 mm, equal, brisk." },
        { m: "Strength, side against side", syn: "motor power weakness arm leg hip ankle left right", f: "Left arm 4 minus, left hip 2, left ankle 2: no worse than two hours ago. The right side is 5.", abn: true },
        { m: "Blood pressure, pulse, temperature", syn: "vital signs bp heart rate fever", f: "144/84, 74 a minute, 37.1 °C. No drug for it." },
        { m: "The bed, the neck, the drips", syn: "head of bed angle position flat pillow iv line", f: "Head of the bed at 30 degrees, neck straight. Saline has been running again since 19:00." }
      ] }],
    4: { when: "Day 2 · 11:30", lead: "She has been awake since two in the morning.",
      hx: [
        { id: "n4-head", q: "How is your head this morning?", syn: "headache pain today better worse", a: "“Four. The hammer has gone home.” Lying down is still worse than sitting." },
        { id: "n4-mem", q: "What do you remember of last evening?", syn: "memory yesterday confused sleepy", a: "“They changed my sheets. Then somebody asked me for the month, and Marco had wet eyes.” The hours between are missing." },
        { q: "How are the leg and the eyes?", syn: "walk stand weakness double vision see sight better", a: "“The leg is a sack of flour. But I stood on it today, two people held me.” She sees one television straight ahead, and two when she looks to the left." },
        { id: "n4-feed", q: "How is the feeding going, and do you want to go on?", syn: "breastfeeding nursing milk baby luca", a: "“Five o’clock and half past eight. My mother holds his head. I want to go on. What I take, he drinks, so ask me first.”" },
        { id: "n4-inj", q: "Could you give yourself injections at home for months?", syn: "tablet pill prefer injection shots needles treatment at home", a: "“I weigh sugar to the gram, so I can do a needle. Twice a day, for how long? My belly is already blue.”" }
      ],
      ex: [
        { id: "n4-gcs", m: "Wakefulness and attention", syn: "gcs glasgow coma scale mental status orientation months backward", f: "15. Month and day are right. Months backward in 28 seconds without an error; on Day 0 it took 45, with two errors." },
        { id: "n4-power", m: "Strength of the left side", syn: "power motor arm leg hip ankle weakness", f: "Left arm 4, left hip 3, left ankle 3: back to where it was before the bad evening.", abn: true },
        { m: "Eye movements", syn: "abduction sixth nerve double vision gaze", f: "The right eye turns out fully again. The left still stops short.", abn: true },
        { m: "Acuity", syn: "vision sight visual eye chart", f: "20/25 in each eye." },
        { m: "Touch on both hands at once", syn: "extinction neglect sensation double simultaneous", f: "Misses the left one 3 times out of 10. It was 7.", abn: true },
        { m: "Blood pressure, pulse, temperature", syn: "vital signs bp heart rate fever", f: "126/76, 78 a minute, 36.8 °C. No drug for it." },
        { m: "Standing", syn: "walk gait stand", f: "With two people. The left foot points down and drags.", abn: true },
        { m: "Look for bleeding: belly, gums, needle sites, stool", syn: "bruise bruises bleeding", f: "Blue spots on the belly where the needle goes in. Nothing else." },
        { m: "NIH Stroke Scale", syn: "nihss stroke score", f: "5. Last evening it was 8.", abn: true }
      ] },
    5: [{ when: "Day 9 · 10:00", lead: "She is packing. Luca is in his car seat, and the discharge letter is being written.",
      hx: [
        { q: "How is your head?", syn: "headache pain lying down position today", a: "“One. When I lie down it is still one. I tried it, twice.”" },
        { q: "What can the left side do again?", syn: "leg arm walk stairs weakness foot", a: "“Four flights, with the rail. The foot is slow. On the arm he may sit, if somebody stands beside me.”" },
        { q: "What brings you back here at once?", syn: "warning signs return precautions danger red flags teach back", a: "“A headache that climbs. Sight that goes gray, or double. A seizure. The leg or the arm weaker. Black stools. I have it on the fridge list already.”" },
        { q: "Which painkiller do you take at home?", syn: "ibuprofen acetaminophen pain medicine nsaid", a: "“The other one. Not the ibuprofen, because of the warfarin. My mother has thrown it out.”" },
        { q: "What are you afraid of?", syn: "worry fear scared home", a: "“Four in the morning. If I wake and it is only the baby, how will I know?”" }
      ],
      ex: [
        { m: "Strength of the left side", syn: "power motor arm leg hip ankle weakness", f: "Left arm 5 minus, left hip 4 plus, left ankle 4.", abn: true },
        { m: "Walking and stairs", syn: "gait walk stand stairs", f: "Alone, without a frame. Four flights with the rail.", abn: false },
        { m: "Optic discs", syn: "fundus fundoscopy papilledema", f: "Frisén grade 2 on both sides; it was 3.", abn: true },
        { m: "Acuity", syn: "vision sight visual eye chart", f: "Right 20/20, left 20/25." },
        { m: "Eye movements", syn: "abduction sixth nerve double vision gaze", f: "The left eye still stops a little short on its way out. The right one is full.", abn: true },
        { m: "Blood pressure, pulse, temperature", syn: "vital signs bp heart rate fever", f: "118/72, 74 a minute, 36.7 °C. No drug for it." },
        { m: "NIH Stroke Scale", syn: "nihss stroke score", f: "1, for the left eye.", abn: true }
      ] },
    { after: "p-clinic", when: "Month 6 · Day 182", lead: "In the clinic. Luca sits on her left arm.",
      hx: [
        { q: "How is work?", syn: "job bakery back to work how are you", a: "“Half days since month four, and since last week at four in the morning again. The ovens did not ask where I had been.”" },
        { q: "Do you still get headaches?", syn: "headache pain lying down position", a: "“Twice a month. Acetaminophen, and gone. Never worse lying down. I check.”" },
        { q: "What is not yet as it was before?", syn: "tired fatigue residual left over leg foot symptoms", a: "“At noon I am finished. And the left foot slaps when I am tired. They hear me coming.”" },
        { q: "Any seizure, any bleeding, a tablet you forgot?", syn: "seizures bleed missed dose warfarin compliance adherence", a: "“No, no and no. It is on the list, between the flour and the eggs.”" },
        { q: "How is Luca?", syn: "baby child son weight breastfeeding", a: "“Eight kilos. I carry him down four floors on this arm.” She still nurses him morning and evening." },
        { q: "What do you want to know before the tablets stop?", syn: "afraid fear worry come back recurrence another baby pregnancy child questions", a: "“How will I know if it comes back? I am awake at four every day now, and that is when it came.” And then: “In two years maybe a sister for him. Is that stupid?”" }
      ],
      ex: [
        { m: "Strength", syn: "power motor arm leg ankle weakness", f: "5 everywhere, the left ankle 5 minus." },
        { m: "Walking and running", syn: "gait run tandem", f: "Runs down the corridor." },
        { m: "Optic discs", syn: "fundus fundoscopy papilledema", f: "Flat, with sharp edges, on both sides." },
        { m: "Acuity and fields", syn: "vision sight visual perimetry", f: "20/20 in each eye. Mean deviation −0.6 and −0.9 dB: normal." },
        { m: "Eye movements", syn: "abduction sixth nerve double vision gaze", f: "Full to both sides. One television." },
        { m: "Touch on both hands at once", syn: "extinction neglect sensation", f: "Feels both, ten times out of ten." },
        { m: "Blood pressure and weight", syn: "bp vital signs kg", f: "112/70, 64 kg." },
        { m: "Calves and skin", syn: "leg clot swelling bruises dvt", f: "Calves soft and equal. No bruises." }
      ] }]
  },
  stops: [
    { id: "st-ibu", med: "Ibuprofen 600 mg by mouth, as needed", syn: "motrin advil nsaid painkiller", phase: 1, until: 5, good: true, text: "Right. There is blood on the CT, and ibuprofen blocks platelets for about a day[@Goldenberg2005]. It stands on her home list as well: cross it out there too." },
    { id: "st-patch", med: "Second blood patch, booked for 10:00", syn: "epidural blood patch procedure anesthesia appointment", phase: 1, until: 3, good: true, text: "Right. Phone the anesthesiologist yourself. A patch closes a leak and adds volume, and this headache is worse lying flat." },
    { id: "st-mag", med: "Magnesium sulfate 1 g an hour", syn: "mag drip infusion", phase: 1, until: 3, good: true, text: "Together with obstetrics, and after the next scan has been read. Until then eclampsia is possible, and this is its treatment. Once a scan gives another reason for the seizure it can stop; the team does that at 07:00. To finish the 24 hours would not have been wrong." },
    { id: "st-oxy", med: "Oxycodone 5 mg by mouth, as needed", syn: "opioid opiate narcotic percocet", phase: 3, until: 5, good: true, text: "Right. Her wakefulness is the monitor, and Luca drinks the milk. Acetaminophen 1 g every six hours, by the clock." },
    { id: "st-pill", med: "Combined pill, planned for the 6-week visit", syn: "oral contraceptive estrogen birth control", phase: 5, until: "p-clinic", good: true, text: "Right. While it is taken, the pill multiplies the odds of this illness by 7.6[@Amoozegar2015]. Strike the sentence out, and phone whoever sees her at six weeks." },
    { id: "st-bf", med: "Breastfeeding", syn: "nursing milk lactation wean", phase: 1, good: false, text: "No. Nothing she gets is a reason to wean, and contrast is none either[@Webb2005]. Ask her first: “It is the one thing that is going well.”" },
    { id: "st-enox", med: "Enoxaparin 70 mg under the skin every 12 hours", syn: "lovenox heparin blood thinner anticoagulant", phase: 3, until: 5, good: false, text: "One dose can wait for a scan. To stop the drug is something else: the clot made the bleed, and nothing would hold it back." },
    { id: "st-lev", med: "Levetiracetam 500 mg twice a day", syn: "keppra antiseizure antiepileptic", phase: 3, until: "p-clinic", good: false, text: "No. After one seizure with a lesion, 25 of 47 people without a drug had another early one, and 1 of 148 with a drug[@Ferro2008]." },
    { id: "st-warf", med: "Warfarin 5 mg every evening", syn: "coumadin blood thinner anticoagulant", phase: 5, good: false, text: "Not before month 6. The usual course is 3 to 12 months[@Saposnik2024]. On Day 182 it stops by plan." }
  ]
});
