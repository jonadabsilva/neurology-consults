/* Charts of the case: written by work/nmdar/charts.mjs from the numbers of the cited papers; intervals are Wilson 95% CI. */
CASEPACK({ id: "nmdar", charts: {
 "tests": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Share of people with an abnormal first test",
  "xlab": "Abnormal at first, percent",
  "rows": [
   {
    "name": "MRI of the brain",
    "v": 33.3,
    "lo": 29.5,
    "hi": 37.4,
    "text": "33% (180 of 540)",
    "hl": true
   },
   {
    "name": "Spinal fluid",
    "v": 78.6,
    "lo": 74.9,
    "hi": 81.8,
    "text": "79% (418 of 532)",
    "color": "slate"
   },
   {
    "name": "EEG",
    "v": 89.6,
    "lo": 86.6,
    "hi": 92,
    "text": "90% (432 of 482)",
    "color": "slate"
   }
  ]
 },
 "tumor": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Share of people in whom a tumor was found",
  "xlab": "Tumor found, percent",
  "rows": [
   {
    "name": "Women and girls from 12 years",
    "v": 52,
    "text": "52%",
    "hl": true
   },
   {
    "name": "Girls under 12",
    "v": 6,
    "text": "6%",
    "color": "slate"
   },
   {
    "name": "Men and boys",
    "v": 6.4,
    "lo": 3.1,
    "hi": 12.7,
    "text": "6% (7 of 109)",
    "color": "slate"
   }
  ]
 },
 "second": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Independent after 24 months, by second-line treatment",
  "xlab": "Independent after two years, percent",
  "rows": [
   {
    "name": "Second drug added",
    "v": 78.2,
    "lo": 65.6,
    "hi": 87.1,
    "text": "78% (43 of 55)",
    "color": "navy"
   },
   {
    "name": "No second drug",
    "v": 55.2,
    "lo": 42.5,
    "hi": 67.3,
    "text": "55% (32 of 58)",
    "color": "grey"
   }
  ]
 },
 "experts": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "When 68 experts add a second-line drug",
  "xlab": "Percent of 68 experts",
  "rows": [
   {
    "name": "After more than one first treatment failed",
    "v": 50,
    "text": "50%",
    "hl": true
   },
   {
    "name": "After one first treatment failed",
    "v": 32,
    "text": "32%",
    "color": "slate"
   },
   {
    "name": "In every patient, from the start",
    "v": 15,
    "text": "15%",
    "color": "slate"
   }
  ]
 },
 "outcome": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "What became of people with this illness",
  "xlab": "Percent",
  "rows": [
   {
    "name": "Independent after 2 years",
    "v": 80.6,
    "lo": 75.2,
    "hi": 85,
    "text": "81% (203 of 252)",
    "color": "navy"
   },
   {
    "name": "Back at work or school after 3 years",
    "v": 73,
    "lo": 67.5,
    "hi": 77.9,
    "text": "73% (203 of 278)",
    "color": "slate"
   },
   {
    "name": "Tests of memory or thinking still low after 3 years",
    "v": 34.1,
    "lo": 21.9,
    "hi": 48.9,
    "text": "34% (15 of 44)",
    "color": "slate"
   },
   {
    "name": "A relapse within 2 years",
    "v": 12,
    "text": "12%",
    "color": "grey"
   },
   {
    "name": "Died",
    "v": 6,
    "lo": 4.2,
    "hi": 8.4,
    "text": "6% (30 of 501)",
    "hl": true
   }
  ]
 },
 "neos": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Not independent after one year, by score",
  "xlab": "Not independent after one year, percent",
  "rows": [
   {
    "name": "0 or 1 point",
    "v": 3,
    "text": "3%",
    "color": "slate"
   },
   {
    "name": "Everybody",
    "v": 26.4,
    "lo": 22.3,
    "hi": 31.1,
    "text": "26% (101 of 382)",
    "color": "grey"
   },
   {
    "name": "4 or 5 points",
    "v": 69,
    "text": "69%",
    "hl": true
   }
  ]
 },
 "veg": {
  "kind": "stack",
  "title": "Forty-five people five years later",
  "cats": [
   "Recovered",
   "Independent",
   "Needs help",
   "Died"
  ],
  "cut": 2,
  "xlab": "Percent of 45 people",
  "rows": [
   {
    "name": "After 5 years",
    "v": [
     33,
     29,
     24,
     13
    ]
   }
  ]
 },
 "fep": {
  "kind": "bars",
  "unit": "%",
  "max": 20,
  "title": "Antibody found in people with a first psychosis",
  "xlab": "Antibody found, percent",
  "rows": [
   {
    "name": "Blood, first psychosis",
    "v": 3.1,
    "lo": 1.5,
    "hi": 6.2,
    "text": "3% (7 of 228)",
    "hl": true
   },
   {
    "name": "Blood, healthy",
    "v": 0,
    "lo": 0,
    "hi": 3.5,
    "text": "0% (0 of 105)",
    "color": "slate"
   },
   {
    "name": "Blood and spinal fluid, first psychosis",
    "v": 0,
    "lo": 0,
    "hi": 3.5,
    "text": "0% (0 of 105)",
    "color": "navy"
   }
  ]
 },
 "signs": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Signs in the first hundred patients",
  "xlab": "Percent of 100 patients",
  "rows": [
   {
    "name": "Thought, behavior or memory",
    "v": 100,
    "text": "100",
    "color": "slate"
   },
   {
    "name": "Unresponsive",
    "v": 88,
    "text": "88",
    "color": "slate"
   },
   {
    "name": "Movements",
    "v": 86,
    "text": "86",
    "color": "slate"
   },
   {
    "name": "Seizures",
    "v": 76,
    "text": "76",
    "color": "slate"
   },
   {
    "name": "Pulse and pressure",
    "v": 69,
    "text": "69",
    "color": "slate"
   },
   {
    "name": "Breathing too little",
    "v": 66,
    "text": "66",
    "color": "slate"
   }
  ]
 }
} });
