/* Asked and examined again in the later phases, and the drugs and habits that can be stopped.
   Every value is in dossiers/ino.facts.md, sections 5 and 6. Nothing here names the disease before the last phase. */
(function () {
const LEFT = "On looking left the right eye still stops at about 80% and arrives late. The left eye goes all the way and beats to the left.";
const EXAM = { kind: "exam", opts: { lesion: "ino-r" }, label: "Animation of her eye movements", title: "Her eye movements" };

CASEPACK({ id: "ino",

recorded: "As recorded by neurology on Day 0 between 15:45 and 16:40.",

now: {
  /* ---------------------------------------------------------------- the evening, back from the scanner */
  2: { when: "Day 0 · 19:50", lead: "Back in bed 22 from the scanner, a patch over the right eye since five o’clock, half a sandwich on the table. Her partner sits on her right, because there is only one of him there.",
    hx: [
      { q: "How is the double vision now?", syn: "double vision now better worse tonight patch same as before", a: "“The same.” Two pictures to the left, one straight ahead. With the patch there is one picture everywhere, and the door frame is closer than she thinks.", ev: ["binoc_horiz_left"] },
      { q: "How is the headache?", syn: "headache now pain score head pain tablet helped", a: "3 out of 10. It went from 4 to 2 after the tablet at half past five and came back during the hour in the scanner." },
      { q: "Is there anything new since you came: numbness, weakness, dizziness, trouble swallowing?", syn: "anything new worse weakness numbness swallowing change since arrival", a: "Nothing new. She ate half a sandwich and it went down as always.", ev: ["no_new_deficits"] },
      { q: "How was the scan? Any trouble with the dye?", syn: "mri scanner contrast gadolinium reaction claustrophobia", a: "Loud and long. The dye felt cold in her arm and nothing else happened. She kept her eyes shut and went through the names of her class." },
      { q: "What have you been told so far?", syn: "understand explained told what do you know diagnosis news", a: "That the nerve the emergency doctor worried about works, and that the trouble is in the wiring between the two eyes. She asks twice whether somebody has looked at the pictures yet." }
    ],
    ex: [
      { m: "Both eyes in all directions", syn: "eye movements versions gaze again repeat extraocular", f: LEFT + " Everything else is full.", abn: true, ev: ["ino_right", "left_abduction_full"], anim: EXAM },
      { m: "Cover one eye, then the other", syn: "alternate cover alignment hypertropia skew", f: "The right eye sits 2 prism diopters higher, as before. No horizontal deviation straight ahead.", abn: true, ev: ["skew_small"] },
      { m: "Discs once more", syn: "fundus papilledema optic disc ophthalmoscope", f: "Sharp on both sides. The veins pulsate.", ev: ["no_papilledema"] },
      { m: "Arms, legs and reflexes", syn: "strength power hoffmann reflexes motor", f: "Full strength. Right Hoffmann sign and brisker right reflexes, as before.", abn: true, ev: ["umn_right"] },
      { m: "Speech, swallowing, face", syn: "bulbar speech swallow water face", f: "Clear speech, a glass of water without a cough, a symmetric face.", ev: ["other_cn_normal"] },
      { m: "Walk to the door and back with the patch on", syn: "gait walking balance patch one eye", f: "Steady. She reaches for the door frame and misses it by a hand’s width.", ev: ["coord_gait_normal"], why: "With one eye covered, distances are guessed. That is why the patch does not make her fit to drive." },
      { m: "Vital signs", syn: "vitals temperature pulse blood pressure saturation", f: "36.7 °C, 78 a minute, 118/74, 14 breaths, 99% on room air, pain 3 of 10." }
    ] },

  /* ---------------------------------------------------------------- the decision */
  3: { when: "Day 0 · 21:00", lead: "The scan has been read. She sits on the edge of the bed with her shoes on. Whether she keeps them on is your decision.",
    hx: [
      { q: "Would you rather stay or go home?", syn: "stay admit go home discharge preference wish what do you want tonight", a: "“Home, if somebody can promise me that it is safe.” If staying makes everything faster, she will stay. She looks at her partner. He says: “You decide.”" },
      { q: "Who is with you tonight, and how fast could you come back?", syn: "partner at home support safe distance hospital return alone", a: "Her partner, tonight and all day tomorrow. Twenty minutes by car, and he drives." },
      { q: "Could you take high-dose tablets at home for three mornings?", syn: "tablets pills oral steroid prednisone swallow at home", a: "“Twenty-five tablets at once? If that is what it takes.” She swallows well and has never had an ulcer." },
      { q: "What did you understand about the scan?", syn: "understand scan result explained told news spots", a: "“There are spots. Two of them are new. It is not a tumor and not a stroke.” She says it back correctly, and starts to cry at the second “not”." },
      { q: "What are you afraid of tonight?", syn: "afraid scared fear worry night", a: "“That I wake up and the other eye has stopped as well.”" },
      { q: "Can you come to a clinic in the next two weeks? Insurance, work?", syn: "insurance follow up appointment clinic work school coverage primary care", a: "Any day after three. She is insured through the school district and has a primary care doctor whom she last saw a year ago." }
    ],
    ex: [
      { m: "Both eyes in all directions", syn: "eye movements versions gaze again", f: LEFT + " No change since the afternoon.", abn: true, ev: ["ino_right", "left_abduction_full"], anim: EXAM },
      { m: "Ten stairs up and down with the patch on", syn: "stairs walking gait safe at home balance", f: "Steady, one hand on the rail. She misjudges the first step down and corrects herself.", ev: ["coord_gait_normal"] },
      { m: "Breathing, voice, swallowing", syn: "breath count respiratory bulbar airway swallow intensive care", f: "Counts to 34 on one breath. Clear voice. Drinks without coughing.", ev: ["other_cn_normal"], why: "This is the question behind an intensive care bed. A small, stable lesion in the back of the pons does not touch any of the three." },
      { m: "Wakefulness and thinking", syn: "alert oriented mental status consciousness", f: "Wide awake, exact, asks what each option would cost her in days of school.", ev: ["ms_normal"] },
      { m: "Strength and reflexes", syn: "motor power hoffmann reflexes", f: "Full strength. Right-sided reflexes brisker, right Hoffmann sign.", abn: true, ev: ["umn_right"] },
      { m: "Vital signs", syn: "vitals blood pressure pulse temperature", f: "Not measured again since 19:50: 118/74, 78 a minute, 36.7 °C." }
    ] },

  /* ---------------------------------------------------------------- the ward */
  4: [
    { when: "Day 1 · 08:30 (HD 1)", lead: "First morning on 9 East, just back from the scanner for the spine. The patch is on the left eye today.",
      hx: [
        { q: "How was the night?", syn: "sleep night slept rest woken", a: "Short. Somebody woke her at eleven, at three and at seven to look at her eyes. “They are still there,” she told the nurse." },
        { q: "How is the double vision this morning?", syn: "double vision today now better worse", a: "No better, no worse. There are two windows on the left side of the room and she counts four.", ev: ["binoc_horiz_left"] },
        { q: "And the headache?", syn: "headache pain today score", a: "2 out of 10, dull, at the back. She has asked for one tablet." },
        { q: "Does bending your neck still give you that buzz?", syn: "lhermitte neck flexion electric tingle phone", a: "Yes, last night when she looked down at her phone. A second long, down the back and into both hands.", ev: ["lhermitte_hx"] },
        { q: "We would like to take some fluid from your lower back. Is that all right with you?", syn: "lumbar puncture consent spinal tap needle agree afraid", a: "“Is that the needle that can paralyze people?” She agrees when you show her on her own pictures where the cord ends, and how far below that the needle goes in." }
      ],
      ex: [
        { m: "Both eyes in all directions", syn: "eye movements versions gaze again", f: LEFT + " The same as yesterday.", abn: true, ev: ["ino_right", "left_abduction_full"], anim: EXAM },
        { m: "Reflexes, Hoffmann, soles", syn: "reflexes hoffmann babinski plantar clonus", f: "3+ in the right arm and at the right knee with the crossed adductor, 2+ on the left. Hoffmann sign on the right. Right sole equivocal, left toe down.", abn: true, ev: ["umn_right"] },
        { m: "Vibration at the great toes", syn: "tuning fork vibration sensation toes", f: "Right 8 seconds, left 14.", abn: true, ev: ["vib_right_toe"] },
        { m: "Chin to the chest", syn: "lhermitte neck flexion", f: "A brief tingle down the back into both hands.", abn: true, ev: ["lhermitte_exam"] },
        { m: "Her back, before the needle", syn: "lumbar spine back palpate l3 l4 skin scoliosis landmarks", f: "Clean skin, no curve. The spaces between L3 and L5 are easy to feel." },
        { m: "Vital signs", syn: "vitals blood pressure pulse temperature", f: "36.6 °C, 72 a minute, 116/72, 14 breaths, 100% on room air, pain 2 of 10." }
      ] },
    { after: "p-workup", when: "Day 3 · 14:00 (HD 3)", lead: "The last infusion is in, the bag is packed, and somebody is printing her papers.",
      hx: [
        { q: "How do you sleep on the steroid?", syn: "sleep night insomnia awake steroid", a: "Three hours the first night: she tidied the drawer at two in the morning. Five last night, with the small tablet." },
        { q: "Has the double vision changed?", syn: "double vision now better improvement", a: "“No.” She had hoped for a miracle after the first bag. You tell her that the drug shortens weeks, not hours.", ev: ["binoc_horiz_left"] },
        { q: "Any headache on sitting up, or pain in the back, since the needle?", syn: "post dural puncture headache back pain lumbar puncture sitting standing", a: "A sore spot the size of a coin. No headache since yesterday, lying or standing." },
        { q: "How is your mood? Anything racing?", syn: "mood steroid mania anxious crying depressed appetite", a: "Cheerful, tearful for an hour, then hungry. The metallic taste is still there. “It is like being my own third-graders.”" },
        { q: "What do you still want to ask?", syn: "questions what else worried drive children class anything left", a: "She had her long talk with the attending this morning. Three things are left on the back of the menu: when she can drive, whether she can have children, and what she tells a class of eight-year-olds." }
      ],
      ex: [
        { m: "Both eyes in all directions", syn: "eye movements versions gaze again", f: LEFT + " No change on the third day of treatment.", abn: true, ev: ["ino_right", "left_abduction_full"], anim: EXAM, why: "It is too early to judge. Recovery after a brainstem attack takes weeks, with or without steroids." },
        { m: "Reflexes and strength", syn: "motor power hoffmann reflexes", f: "Full strength. The right side is still brisker, with the Hoffmann sign.", abn: true, ev: ["umn_right"] },
        { m: "The place of the needle", syn: "lumbar puncture site back wound leak bruise", f: "Dry, a bruise of one centimeter." },
        { m: "Sit up quickly, then stand for five minutes", syn: "orthostatic headache post puncture stand", f: "No headache, no dizziness." },
        { m: "Sugar and blood pressure", syn: "glucose blood sugar pressure steroid side effects", f: "141 mg/dL after the last dose, 168 and 152 after the two before. Pressure 124/78 this morning." },
        { m: "Discs", syn: "fundus papilledema optic disc", f: "Flat, as ophthalmology found through wide pupils on the first day.", ev: ["no_papilledema"] }
      ] }
  ],

  /* ---------------------------------------------------------------- the clinic */
  5: { when: "Day 16 · 10:00", lead: "The multiple sclerosis clinic. She walks in without a patch, with her partner and a page of questions.",
    hx: [
      { q: "How is the double vision?", syn: "double vision now better improvement recovery", a: "Much better. It began to fade about six days ago, at breakfast: “He had only one face again.” It is still there at the far left, when she looks over her shoulder." },
      { q: "Anything new: hand, legs, eyesight, bladder?", syn: "new symptoms relapse numb weak vision bladder", a: "Nothing new. The buzz on bending the neck still comes, less often." },
      { q: "Are you back at school, and are you driving?", syn: "work school driving job concert", a: "Half days since Monday. Not driving: she wants to hear it from you first. She conducted the winter concert last night and turned her head to see the left half of the choir." },
      { q: "How are you coping?", syn: "mood depression cope sleep anxiety support", a: "She cried in the car after the concert and says that it was mostly relief. She sleeps. She has told her mother, two friends and the principal. Her mother asked about wheelchairs first." },
      { q: "And the cigarettes?", syn: "smoking cigarettes quit patch nicotine", a: "Four in two weeks, two of them on the day the letter with the results came. The patch helps." },
      { q: "What matters most to you when we choose a treatment?", syn: "treatment preferences children pregnancy needles goals choice injections infusions pills tablets thought about", a: "“A child in two or three years. No needle every day. And I do not want to find out in ten years that I should have started earlier.”" }
    ],
    ex: [
      { m: "Both eyes: slow following, then quick looks", syn: "eye movements versions saccades gaze recovery", f: "The right eye now turns in almost fully, about 95%. On quick looks to the left it still arrives a little late. The left eye beats two or three times at the far left and then holds still.", abn: true, why: "The range comes back first. The speed keeps the memory of the lesion, sometimes for good." },
      { m: "Cover one eye, then the other", syn: "alternate cover alignment skew height", f: "Level. The difference in height is gone." },
      { m: "Red glass over the right eye", syn: "red glass double images where", f: "One light in every direction except the last degrees to the left.", abn: true },
      { m: "Reflexes and Hoffmann", syn: "reflexes hoffmann upper motor neuron", f: "Right Hoffmann sign and brisker right reflexes, as in the hospital.", abn: true, why: "These come from the older lesion in the neck. They did not change with the attack, and they will not change with its recovery." },
      { m: "Vibration at the great toes", syn: "tuning fork vibration sensation", f: "Right 8 seconds, left 14, as before.", abn: true },
      { m: "Baseline numbers: 25 feet, nine pegs, symbols and digits", syn: "timed walk t25fw nine hole peg test sdmt baseline msfc cognition", f: "25 feet in 4.1 seconds. Nine-hole peg test: right 21.0 seconds, left 19.4. Symbol digit test: 58 in 90 seconds.", why: "All normal, and that is the point: next year’s numbers need something to be compared with." },
      { m: "Disability score (EDSS)", syn: "edss expanded disability status scale kurtzke", f: "2.0: brainstem 2, motor pathway 1, sensation 1. She walks without limit.", abn: true },
      { m: "Vital signs and weight", syn: "vitals weight blood pressure", f: "36.7 °C, 74 a minute, 118/74, 72.5 kg." }
    ] }
},

stops: [
  { id: "st-drive", med: "Driving", syn: "driving car drive behind the wheel", phase: 1, until: 5, good: true, is: "nur-driving", text: "Yes, and write it down. She sees two center lines in every bend to the left. A patch gives her one picture and takes the depth out of it, so it does not make her fit to drive either. She starts again when she sees one picture everywhere." },
  { id: "st-smoke", med: "Cigarettes, half a pack a day", syn: "smoking cigarettes tobacco smoke quit", phase: 1, good: true, text: "Yes, and today is a good day for it: nobody smokes in a hospital bed. Offer a 14 mg patch with the advice. She takes estrogen and has migraine, and smoking is the one of the three that she can drop." },
  { id: "st-suma", med: "Sumatriptan 50 mg as needed (home)", syn: "triptan migraine tablet imitrex", phase: 1, until: 3, good: true, text: "Hold it for now. This headache is not her migraine, and a triptan narrows arteries. When the pictures show healthy arteries, she may use it for her usual attacks again." },
  { id: "st-ibu", med: "Ibuprofen as needed (home)", syn: "nsaid advil motrin anti-inflammatory", phase: 1, until: 5, good: true, text: "Yes, before high-dose steroids start: the two together hurt the stomach. Until then a single tablet does no harm. Acetaminophen takes over." },
  { id: "st-ocp", med: "Combined contraceptive pill (levonorgestrel and ethinyl estradiol)", syn: "birth control pill estrogen contraceptive ocp", phase: 1, good: false, text: "Not tonight. The reason to stop it now would be a clot, and nobody has shown one. If the pictures show a clot, it goes the same hour. Stopping in the middle of a pack leaves her without protection just before drugs that can harm a pregnancy. A smoker with migraine does better with a method without estrogen, and that is a talk for the clinic." },
  { id: "st-ivmp", med: "Methylprednisolone 1,000 mg IV daily", syn: "steroid solumedrol infusion ivmp", phase: 4, until: 5, after: "p-workup", good: false, text: "Not before the third dose. Three days are the course, and it ends without a taper. Stop early for psychosis, bleeding from the stomach or an infection. Three hours of sleep and a metallic taste are not reasons." },
  { id: "st-nic", med: "Nicotine patch 14 mg/24 h", syn: "nicotine patch", phase: 4, good: false, text: "Better not. The patch is what stands between her and the first cigarette on the way home. If the dreams trouble her, take it off at night." },
  { id: "st-vitd", med: "Cholecalciferol 2,000 units daily", syn: "vitamin d d3 supplement", phase: 5, good: false, text: "No need. Her level was 17 ng/mL. The tablets fill a store and cost a few cents. Do not sell them as a treatment of multiple sclerosis: the trials conflict[@Thouvenot2025 @Butzkueven2024]." }
]
});
})();
