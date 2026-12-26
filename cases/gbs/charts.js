/* Charts of the case (work/gbs/charts.mjs writes this file: numbers and intervals come from the cited papers) and two references: Yuki2004 (figure gbs-mimic) and Elsheikh2016 (breath count). */
CASEPACK({ id: "gbs", charts: {
 "risk": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Share of people who needed a ventilator within a week, by points",
  "rows": [
   {
    "name": "0 to 2 points",
    "v": 4,
    "color": "grey"
   },
   {
    "name": "3 to 4 points",
    "v": 24,
    "color": "grey"
   },
   {
    "name": "5 to 7 points: him",
    "v": 65,
    "hl": true
   }
  ]
 },
 "sae": {
  "kind": "bars",
  "unit": "%",
  "max": 60,
  "title": "Serious adverse events in the first 30 days",
  "rows": [
   {
    "name": "Second course",
    "v": 34.7,
    "lo": 22.9,
    "hi": 48.7,
    "text": "35% (17 of 49)",
    "hl": true
   },
   {
    "name": "Placebo",
    "v": 15.9,
    "lo": 7.9,
    "hi": 29.4,
    "text": "16% (7 of 44)",
    "color": "grey"
   }
  ]
 },
 "walk1y": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Walking without help after one year, by region",
  "rows": [
   {
    "name": "Asia, without Bangladesh",
    "v": 91.2,
    "lo": 77,
    "hi": 97,
    "text": "91% (31 of 34)",
    "color": "grey"
   },
   {
    "name": "Europe and the Americas",
    "v": 82.7,
    "lo": 78.7,
    "hi": 86.1,
    "text": "83% (334 of 404)"
   },
   {
    "name": "Bangladesh",
    "v": 69.1,
    "lo": 59.3,
    "hi": 77.4,
    "text": "69% (67 of 97)",
    "color": "grey"
   }
  ]
 },
 "mort": {
  "kind": "bars",
  "unit": "%",
  "max": 30,
  "title": "Deaths by region",
  "xlab": "Died during follow-up, percent",
  "rows": [
   {
    "name": "Bangladesh",
    "v": 16.7,
    "lo": 10.9,
    "hi": 24.6,
    "text": "17% (19 of 114)",
    "color": "grey"
   },
   {
    "name": "Europe and the Americas",
    "v": 4.7,
    "lo": 3.2,
    "hi": 7,
    "text": "5% (23 of 486)"
   },
   {
    "name": "Asia, without Bangladesh",
    "v": 2.2,
    "lo": 0.4,
    "hi": 11.6,
    "text": "2% (1 of 45)",
    "color": "grey"
   }
  ]
 },
 "pain": {
  "kind": "line",
  "x": [
   1,
   2,
   3,
   4,
   5,
   6,
   7
  ],
  "yMin": 0,
  "yMax": 8,
  "ylab": "Median pain, 0 to 10",
  "xlab": "Day of treatment",
  "title": "Median pain score by day and drug",
  "values": false,
  "series": [
   {
    "name": "Gabapentin",
    "y": [
     3.5,
     2.5,
     2,
     2,
     2,
     2,
     2
    ],
    "color": "navy"
   },
   {
    "name": "Carbamazepine",
    "y": [
     6,
     6,
     5,
     4,
     4,
     3.5,
     3
    ],
    "color": "slate",
    "dash": true
   },
   {
    "name": "Placebo",
    "y": [
     6,
     6,
     6,
     6,
     6,
     6,
     6
    ],
    "color": "grey"
   }
  ]
 },
 "triggers": {
  "kind": "bars",
  "unit": "%",
  "max": 50,
  "title": "Recent infections found by serology",
  "xlab": "Recent infection, percent of 154 people",
  "rows": [
   {
    "name": "Campylobacter jejuni",
    "v": 31.8,
    "lo": 25,
    "hi": 39.5,
    "text": "32%",
    "hl": true
   },
   {
    "name": "Cytomegalovirus",
    "v": 13,
    "lo": 8.6,
    "hi": 19.2,
    "text": "13%",
    "color": "slate"
   },
   {
    "name": "Epstein-Barr virus",
    "v": 9.7,
    "lo": 6,
    "hi": 15.4,
    "text": "10%",
    "color": "slate"
   },
   {
    "name": "Mycoplasma pneumoniae",
    "v": 5.2,
    "lo": 2.7,
    "hi": 9.9,
    "text": "5%",
    "color": "slate"
   }
  ]
 },
 "wean": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Weaning from the ventilator in 513 people",
  "xlab": "Percent of 513 people",
  "rows": [
   {
    "name": "Prolonged weaning, 7 days or more",
    "v": 63.9,
    "lo": 59.7,
    "hi": 68,
    "text": "64%"
   },
   {
    "name": "Tracheostomy",
    "v": 56.9,
    "lo": 52.6,
    "hi": 61.1,
    "text": "57%"
   },
   {
    "name": "Reintubated after extubation",
    "v": 25.8,
    "lo": 20.7,
    "hi": 31.8,
    "text": "26%",
    "color": "grey"
   },
   {
    "name": "Died",
    "v": 9.4,
    "lo": 7.1,
    "hi": 12.2,
    "text": "9%",
    "color": "grey"
   }
  ]
 },
 "auto": {
  "kind": "bars",
  "unit": "%",
  "max": 60,
  "title": "Autonomic trouble in 118 people",
  "xlab": "Percent of 118 people",
  "rows": [
   {
    "name": "Any autonomic trouble",
    "v": 41.5,
    "lo": 33,
    "hi": 50.5,
    "text": "42% (49 of 118)"
   },
   {
    "name": "Constipation",
    "v": 22,
    "lo": 15.5,
    "hi": 30.3,
    "text": "22% (26 of 118)",
    "color": "grey"
   },
   {
    "name": "Diarrhea",
    "v": 21.2,
    "lo": 14.8,
    "hi": 29.4,
    "text": "21% (25 of 118)",
    "color": "grey"
   },
   {
    "name": "Retention of urine",
    "v": 15.3,
    "lo": 9.9,
    "hi": 22.8,
    "text": "15% (18 of 118)",
    "color": "grey"
   },
   {
    "name": "Swings of blood pressure",
    "v": 13.6,
    "lo": 8.5,
    "hi": 20.9,
    "text": "14% (16 of 118)",
    "color": "grey"
   },
   {
    "name": "Swings of the pulse",
    "v": 13.6,
    "lo": 8.5,
    "hi": 20.9,
    "text": "14% (16 of 118)",
    "color": "grey"
   }
  ]
 },
 "day0": {
  "kind": "bars",
  "unit": "%",
  "max": 110,
  "title": "Nerve studies in the first week",
  "xlab": "Percent of 31 people studied in the first week",
  "rows": [
   {
    "name": "H reflex absent",
    "v": 96.8,
    "lo": 83.8,
    "hi": 99.4,
    "text": "97%"
   },
   {
    "name": "F wave abnormal",
    "v": 84,
    "text": "84%"
   },
   {
    "name": "Motor responses small",
    "v": 71,
    "lo": 53.4,
    "hi": 83.9,
    "text": "71%",
    "color": "slate"
   },
   {
    "name": "Distal latency long",
    "v": 64.5,
    "lo": 46.9,
    "hi": 78.9,
    "text": "65%",
    "color": "slate"
   },
   {
    "name": "Sensory response of the hand small",
    "v": 61.3,
    "lo": 43.8,
    "hi": 76.3,
    "text": "61%",
    "color": "slate"
   },
   {
    "name": "Conduction block",
    "v": 12.9,
    "lo": 5.1,
    "hi": 28.9,
    "text": "13%",
    "color": "slate"
   },
   {
    "name": "Definite diagnosis",
    "v": 54.8,
    "lo": 37.8,
    "hi": 70.8,
    "text": "55%",
    "hl": true
   }
  ]
 }
},
refs: {
 "Yuki2004": {
  "pmid": "15277677",
  "doi": "10.1073/pnas.0402391101",
  "au": [
   "Yuki N",
   "Susuki K",
   "Koga M"
  ],
  "n": 11,
  "title": "Carbohydrate mimicry between human ganglioside GM1 and Campylobacter jejuni lipooligosaccharide causes Guillain-Barre syndrome",
  "j": "Proc Natl Acad Sci U S A",
  "y": 2004,
  "v": "101",
  "i": "31",
  "p": "11404-9"
 },
 "Elsheikh2016": {
  "pmid": "26437790",
  "doi": "10.1002/mus.24929",
  "au": [
   "Elsheikh B",
   "Arnold WD",
   "Gharibshahi S"
  ],
  "n": 6,
  "title": "Correlation of single-breath count test and neck flexor muscle strength with spirometry in myasthenia gravis",
  "j": "Muscle Nerve",
  "y": 2016,
  "v": "53",
  "i": "1",
  "p": "134-6"
 }
} });
