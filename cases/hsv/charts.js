/* Charts of the case (work/hsv/charts.mjs writes this file: numbers and intervals come from the cited papers). */
CASEPACK({ id: "hsv", charts: {
 "gcs": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Deaths by coma score at the start of treatment, 1986",
  "xlab": "Died within six months, percent",
  "rows": [
   {
    "name": "Above 10: vidarabine",
    "v": 42,
    "text": "42%",
    "color": "grey"
   },
   {
    "name": "Above 10: acyclovir",
    "v": 0,
    "text": "0%",
    "hl": true
   },
   {
    "name": "7 to 10: vidarabine",
    "v": 46,
    "text": "46%",
    "color": "grey"
   },
   {
    "name": "7 to 10: acyclovir",
    "v": 25,
    "text": "25%",
    "color": "navy"
   },
   {
    "name": "6 or less: vidarabine",
    "v": 67,
    "text": "67%",
    "color": "grey"
   },
   {
    "name": "6 or less: acyclovir",
    "v": 25,
    "text": "25%",
    "color": "navy"
   }
  ]
 },
 "delay": {
  "kind": "forest",
  "log": true,
  "ref": 1,
  "favL": "fewer deaths",
  "favR": "more deaths",
  "xlab": "Relative risk or odds ratio of death (log scale)",
  "title": "Time to the first dose, and death",
  "rows": [
   {
    "name": "Over 6 hours after the tap",
    "v": 1.85,
    "lo": 1.01,
    "hi": 3.45,
    "text": "1.85 (1.01 to 3.45)",
    "hl": true
   },
   {
    "name": "Over 6 hours after admission",
    "v": 1.15,
    "lo": 0.39,
    "hi": 3.41,
    "text": "1.15 (0.39 to 3.41)"
   },
   {
    "name": "Each further day",
    "v": 1.06,
    "lo": 1.004,
    "hi": 1.13,
    "text": "1.06 (1.004 to 1.13)"
   },
   {
    "name": "On the first day",
    "v": 0.51,
    "lo": 0.41,
    "hi": 0.62,
    "text": "0.51 (0.41 to 0.62)"
   }
  ]
 },
 "tests": {
  "kind": "bars",
  "unit": "%",
  "max": 110,
  "title": "How often each test finds the infection",
  "xlab": "Found, of 100 people who have it",
  "rows": [
   {
    "name": "PCR for one virus",
    "v": 98.1,
    "lo": 90.2,
    "hi": 99.7,
    "text": "98% (53 of 54)",
    "color": "navy"
   },
   {
    "name": "Quick PCR for two viruses",
    "v": 97.1,
    "lo": 88.1,
    "hi": 99.6,
    "text": "97%",
    "color": "navy"
   },
   {
    "name": "Panel for 14 germs",
    "v": 84.3,
    "lo": 72.3,
    "hi": 93,
    "text": "84%",
    "hl": true
   },
   {
    "name": "MRI",
    "v": 80,
    "text": "about 80%",
    "color": "grey"
   },
   {
    "name": "CT",
    "v": 80,
    "text": "about 80%",
    "color": "grey"
   }
  ]
 },
 "regions": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Where the MRI was abnormal",
  "xlab": "Of 40 people with an MRI, percent",
  "rows": [
   {
    "name": "Temporal lobe",
    "v": 87.5,
    "lo": 73.9,
    "hi": 94.5,
    "text": "88% (35 of 40)",
    "hl": true
   },
   {
    "name": "Insula",
    "v": 70,
    "lo": 54.6,
    "hi": 81.9,
    "text": "70% (28 of 40)",
    "color": "navy"
   },
   {
    "name": "Frontal lobe",
    "v": 67.5,
    "lo": 52,
    "hi": 79.9,
    "text": "68% (27 of 40)",
    "color": "navy"
   },
   {
    "name": "Thalamus",
    "v": 27.5,
    "lo": 16.1,
    "hi": 42.8,
    "text": "28% (11 of 40)",
    "color": "grey"
   }
  ]
 },
 "outcome": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Managing their own lives",
  "xlab": "Modified Rankin 0 to 2, percent",
  "rows": [
   {
    "name": "On leaving the hospital",
    "v": 35.6,
    "lo": 23.2,
    "hi": 50.2,
    "text": "36% (16 of 45)",
    "color": "grey"
   },
   {
    "name": "After 6 to 12 months",
    "v": 65.9,
    "lo": 50.5,
    "hi": 78.4,
    "text": "66% (27 of 41)",
    "hl": true
   }
  ]
 },
 "steroid": {
  "kind": "forest",
  "log": true,
  "ref": 1,
  "favL": "steroid better",
  "favR": "steroid worse",
  "xlab": "Relative risk (log scale)",
  "title": "Steroids in this infection, two randomized trials pooled",
  "rows": [
   {
    "name": "Poor outcome",
    "v": 1,
    "lo": 0.68,
    "hi": 1.47,
    "text": "1.00 (0.68 to 1.47)"
   },
   {
    "name": "Death",
    "v": 0.92,
    "lo": 0.35,
    "hi": 2.4,
    "text": "0.92 (0.35 to 2.40)"
   }
  ]
 },
 "second": {
  "kind": "bars",
  "unit": "%",
  "max": 50,
  "title": "A second, immune illness",
  "xlab": "Autoimmune encephalitis afterwards, percent",
  "rows": [
   {
    "name": "Spain, followed closely",
    "v": 27.5,
    "lo": 17.1,
    "hi": 40.9,
    "text": "27% (14 of 51)",
    "hl": true
   },
   {
    "name": "Denmark, the whole country",
    "v": 5.8,
    "lo": 3.1,
    "hi": 10.7,
    "text": "6% (9 of 154)",
    "color": "navy"
   }
  ]
 },
 "aki": {
  "kind": "bars",
  "unit": "%",
  "max": 30,
  "title": "Kidney injury during IV acyclovir",
  "xlab": "Percent of courses",
  "rows": [
   {
    "name": "Ryan 2018",
    "v": 13,
    "lo": 9.5,
    "hi": 17.6,
    "text": "13% of 269",
    "color": "navy"
   },
   {
    "name": "Richelsen 2018",
    "v": 10.5,
    "lo": 7.4,
    "hi": 14.7,
    "text": "11% (29 of 276)",
    "color": "navy"
   }
  ]
 },
 "causes": {
  "kind": "bars",
  "unit": "%",
  "max": 60,
  "title": "Causes of encephalitis in 203 people in England",
  "xlab": "Percent of 203 people",
  "rows": [
   {
    "name": "Herpes simplex",
    "v": 19,
    "lo": 14,
    "hi": 25,
    "text": "19%",
    "hl": true
   },
   {
    "name": "Varicella zoster",
    "v": 5,
    "lo": 2,
    "hi": 9,
    "text": "5%",
    "color": "navy"
   },
   {
    "name": "Tuberculosis",
    "v": 5,
    "lo": 2,
    "hi": 9,
    "text": "5%",
    "color": "navy"
   },
   {
    "name": "Immune system",
    "v": 21,
    "lo": 15,
    "hi": 27,
    "text": "21%",
    "color": "navy"
   },
   {
    "name": "Never found",
    "v": 37,
    "lo": 30,
    "hi": 44,
    "text": "37%",
    "color": "grey"
   }
  ]
 }
} });
