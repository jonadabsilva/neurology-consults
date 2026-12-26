/* Charts of the status case: published numbers (dossiers/status.md section 11) and her own values. Written by work/status/charts.mjs. */
CASEPACK({
 "id": "status",
 "refs": {
  "Naylor2013": {
   "pmid": "23313318",
   "doi": "10.1016/j.nbd.2012.12.015",
   "au": [
    "Naylor DE",
    "Liu H",
    "Niquet J"
   ],
   "n": 4,
   "title": "Rapid surface accumulation of NMDA receptors increases glutamatergic excitation during status epilepticus",
   "j": "Neurobiol Dis",
   "y": 2013,
   "v": "54",
   "i": "",
   "p": "225-38"
  },
  "Jenssen2006": {
   "pmid": "16981866",
   "doi": "10.1111/j.1528-1167.2006.00622.x",
   "au": [
    "Jenssen S",
    "Gracely EJ",
    "Sperling MR"
   ],
   "n": 3,
   "title": "How long do most seizures last? A systematic comparison of seizures recorded in the epilepsy monitoring unit",
   "j": "Epilepsia",
   "y": 2006,
   "v": "47",
   "i": "9",
   "p": "1499-503"
  }
 },
 "charts": {
  "wake": {
   "kind": "bars",
   "unit": " min",
   "max": 50,
   "rows": [
    {
     "name": "Start in a frontal lobe",
     "v": 6.6,
     "text": "6.6 min",
     "color": "blue"
    },
    {
     "name": "Both sides at once",
     "v": 7.2,
     "text": "7.2 min",
     "color": "blue"
    },
    {
     "name": "Start in the right temporal lobe",
     "v": 10,
     "text": "10 min",
     "color": "blue"
    },
    {
     "name": "Start in the left temporal lobe",
     "v": 15.7,
     "text": "15.7 min",
     "color": "blue"
    },
    {
     "name": "Ruth Ann, when you were paged",
     "v": 44,
     "text": "44 min, no answer yet",
     "hl": true
    }
   ]
  },
  "arm": {
   "kind": "line",
   "x": [
    "09:55",
    "12:00",
    "14:00",
    "16:00",
    "18:00",
    "20:00",
    "22:00",
    "23:50"
   ],
   "yMin": 0,
   "yMax": 5,
   "ylab": "Right arm, strength 0 to 5",
   "xlab": "Clock time, Day 0",
   "series": [
    {
     "name": "Right arm",
     "y": [
      1,
      1,
      1,
      2,
      3,
      3.7,
      4.3,
      5
     ],
     "color": "navy"
    }
   ],
   "marks": [
    {
     "x": "14:00",
     "label": "your decision"
    },
    {
     "x": "18:00",
     "label": "limit"
    }
   ]
  },
  "first": {
   "kind": "bars",
   "unit": "%",
   "max": 90,
   "rows": [
    {
     "name": "Midazolam into the muscle (448)",
     "v": 73.4,
     "text": "73.4%",
     "color": "blue"
    },
    {
     "name": "Lorazepam into the vein (445)",
     "v": 63.4,
     "text": "63.4%",
     "color": "blue"
    },
    {
     "name": "Lorazepam 2 mg, once or twice (66)",
     "v": 59.1,
     "text": "59.1%",
     "color": "navy"
    },
    {
     "name": "Diazepam 5 mg, once or twice (68)",
     "v": 42.6,
     "text": "42.6%",
     "color": "navy"
    },
    {
     "name": "Placebo (71)",
     "v": 21.1,
     "text": "21.1%",
     "color": "grey"
    }
   ]
  },
  "ages": {
   "kind": "forest",
   "left": 262,
   "min": 0,
   "max": 80,
   "ref": 0,
   "xlab": "% of the people treated",
   "rows": [
    {
     "name": "Levetiracetam, 18 to 65",
     "v": 44,
     "lo": 33,
     "hi": 55,
     "text": "44 (33 to 55)"
    },
    {
     "name": "Fosphenytoin, 18 to 65",
     "v": 46,
     "lo": 34,
     "hi": 59,
     "text": "46 (34 to 59)"
    },
    {
     "name": "Valproate, 18 to 65",
     "v": 46,
     "lo": 34,
     "hi": 58,
     "text": "46 (34 to 58)"
    },
    {
     "name": "Levetiracetam, over 65",
     "v": 37,
     "lo": 19,
     "hi": 59,
     "text": "37 (19 to 59)"
    },
    {
     "name": "Fosphenytoin, over 65",
     "v": 35,
     "lo": 17,
     "hi": 59,
     "text": "35 (17 to 59)"
    },
    {
     "name": "Valproate, over 65",
     "v": 47,
     "lo": 25,
     "hi": 70,
     "text": "47 (25 to 70)"
    }
   ]
  },
  "coma": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "left": 250,
   "ticks": [
    0.01,
    0.1,
    1,
    10
   ],
   "favL": "less often",
   "favR": "more often",
   "xlab": "Relative risk or odds ratio, 95% CI, log scale",
   "rows": [
    {
     "name": "Any infusion: death",
     "v": 2.88,
     "lo": 1.45,
     "hi": 5.73,
     "text": "2.88 (1.45 to 5.73)",
     "hl": true
    },
    {
     "name": "Coma: infection",
     "v": 3.8,
     "lo": 1.7,
     "hi": 8.8,
     "text": "3.8 (1.7 to 8.8)"
    },
    {
     "name": "Higher dose: death",
     "v": 0.09,
     "lo": 0.01,
     "hi": 0.86,
     "text": "0.09 (0.01 to 0.86)"
    }
   ]
  },
  "delay": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "left": 300,
   "ticks": [
    1,
    2,
    5,
    10
   ],
   "favL": "less often",
   "favR": "more often",
   "xlab": "Odds of not returning to the old state, 95% CI, log scale",
   "rows": [
    {
     "name": "Each hour of delay",
     "v": 1.11,
     "lo": 1.01,
     "hi": 1.22,
     "text": "1.11 (1.01 to 1.22)"
    },
    {
     "name": "A dose below the guideline",
     "v": 3.43,
     "lo": 1.1,
     "hi": 10.68,
     "text": "3.43 (1.10 to 10.68)",
     "hl": true
    }
   ]
  },
  "score": {
   "kind": "bars",
   "unit": "%",
   "max": 100,
   "rows": [
    {
     "name": "0 points",
     "v": 5,
     "text": "5%",
     "color": "blue"
    },
    {
     "name": "1 point",
     "v": 12,
     "text": "12%",
     "color": "blue"
    },
    {
     "name": "2 points",
     "v": 27,
     "text": "27%",
     "color": "blue"
    },
    {
     "name": "3 points",
     "v": 50,
     "text": "50%",
     "color": "blue"
    },
    {
     "name": "4 points",
     "v": 73,
     "text": "73%",
     "color": "blue"
    },
    {
     "name": "5 points",
     "v": 88,
     "text": "88%",
     "color": "blue"
    },
    {
     "name": "6 or 7 points",
     "v": 95,
     "text": "over 95%",
     "color": "blue"
    }
   ]
  },
  "mrisee": {
   "kind": "bars",
   "unit": "%",
   "max": 60,
   "rows": [
    {
     "name": "Any change",
     "v": 45,
     "text": "45%",
     "color": "navy"
    },
    {
     "name": "Raised blood flow (ASL)",
     "v": 37,
     "text": "37%, 51 of 140",
     "color": "blue"
    },
    {
     "name": "Diffusion",
     "v": 27,
     "text": "27%",
     "color": "blue"
    },
    {
     "name": "FLAIR",
     "v": 18,
     "text": "18%, 37 of 203",
     "color": "blue"
    }
   ]
  }
 }
});
