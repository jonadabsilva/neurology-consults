/* Charts of the case, five references and four pictures. Written by work/stroke/teach/charts.mjs: numbers and intervals come from the cited papers. */
CASEPACK({
 "id": "stroke",
 "charts": {
  "clock1": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "min": 0.86,
   "max": 11,
   "ticks": [
    1,
    2,
    4,
    8
   ],
   "w": 780,
   "left": 150,
   "title": "Chosen by the clock: odds of a better outcome with thrombectomy",
   "rows": [
    {
     "name": "After 3 h",
     "v": 2.79,
     "lo": 1.96,
     "hi": 3.98,
     "text": "2.79 (1.96 to 3.98)"
    },
    {
     "name": "After 6 h",
     "v": 1.98,
     "lo": 1.3,
     "hi": 3,
     "text": "1.98 (1.30 to 3.00)"
    },
    {
     "name": "After 8 h",
     "v": 1.57,
     "lo": 0.86,
     "hi": 2.88,
     "text": "1.57 (0.86 to 2.88)"
    }
   ]
  },
  "clock2": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "min": 0.86,
   "max": 11,
   "ticks": [
    1,
    2,
    4,
    8
   ],
   "w": 780,
   "left": 150,
   "title": "Chosen by the scan: odds of a better outcome with thrombectomy",
   "favL": "worse",
   "favR": "better with thrombectomy",
   "rows": [
    {
     "name": "6 to 12 h",
     "v": 1.76,
     "lo": 1.18,
     "hi": 2.62,
     "text": "1.76 (1.18 to 2.62)"
    },
    {
     "name": "12 to 24 h",
     "v": 5.86,
     "lo": 3.14,
     "hi": 10.94,
     "text": "5.86 (3.14 to 10.9)",
     "hl": true
    }
   ]
  },
  "late1": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "min": 0.8,
   "max": 2.1,
   "ticks": [
    1,
    1.5,
    2
   ],
   "w": 620,
   "left": 130,
   "title": "Late lysis without a catheter: effect with 95% interval",
   "rows": [
    {
     "name": "TRACE-III",
     "v": 1.37,
     "lo": 1.04,
     "hi": 1.81,
     "text": "1.37 (1.04 to 1.81)",
     "hl": true
    },
    {
     "name": "EXTEND",
     "v": 1.44,
     "lo": 1.01,
     "hi": 2.06,
     "text": "1.44 (1.01 to 2.06)"
    }
   ]
  },
  "late2": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "min": 0.8,
   "max": 2.1,
   "ticks": [
    1,
    1.5,
    2
   ],
   "w": 620,
   "left": 130,
   "title": "Late lysis before a catheter: effect with 95% interval",
   "favL": "worse",
   "favR": "better with the drug",
   "rows": [
    {
     "name": "TIMELESS",
     "v": 1.13,
     "lo": 0.82,
     "hi": 1.57,
     "text": "1.13 (0.82 to 1.57)"
    },
    {
     "name": "TNK-PLUS",
     "v": 1.01,
     "lo": 0.83,
     "hi": 1.24,
     "text": "1.01 (0.83 to 1.24)"
    }
   ]
  },
  "bp": {
   "kind": "bars",
   "unit": "%",
   "max": 70,
   "w": 700,
   "left": 190,
   "title": "Independent after three months, by pressure goal",
   "rows": [
    {
     "name": "Below 140",
     "v": 39.4,
     "lo": 32,
     "hi": 47.2,
     "text": "39.4%",
     "hl": true
    },
    {
     "name": "140 to 180",
     "v": 54.4,
     "lo": 46.4,
     "hi": 62.3,
     "text": "54.4%",
     "color": "navy"
    }
   ]
  },
  "core": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "ticks": [
    1,
    2,
    4
   ],
   "w": 700,
   "left": 180,
   "title": "Large infarct: odds of a better outcome with thrombectomy",
   "favL": "worse",
   "favR": "better with thrombectomy",
   "rows": [
    {
     "name": "SELECT2",
     "v": 1.51,
     "lo": 1.2,
     "hi": 1.89,
     "text": "1.51 (1.20 to 1.89)"
    },
    {
     "name": "ANGEL-ASPECT",
     "v": 1.37,
     "lo": 1.11,
     "hi": 1.69,
     "text": "1.37 (1.11 to 1.69)"
    },
    {
     "name": "TENSION",
     "v": 2.58,
     "lo": 1.6,
     "hi": 4.15,
     "text": "2.58 (1.60 to 4.15)"
    },
    {
     "name": "LASTE",
     "v": 1.63,
     "lo": 1.29,
     "hi": 2.06,
     "text": "1.63 (1.29 to 2.06)"
    },
    {
     "name": "Six trials pooled",
     "v": 1.63,
     "lo": 1.42,
     "hi": 1.88,
     "text": "1.63 (1.42 to 1.88)",
     "hl": true
    }
   ]
  },
  "basilar": {
   "kind": "bars",
   "unit": "%",
   "max": 70,
   "w": 700,
   "left": 200,
   "title": "Good function at 90 days, basilar artery",
   "rows": [
    {
     "name": "Thrombectomy",
     "v": 46,
     "lo": 39.6,
     "hi": 52.5,
     "text": "46%",
     "color": "navy"
    },
    {
     "name": "Medicines",
     "v": 22.8,
     "lo": 16.1,
     "hi": 31.3,
     "text": "22.8%",
     "color": "grey"
    }
   ]
  },
  "mevo": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "ticks": [
    0.5,
    1,
    2
   ],
   "min": 0.6,
   "max": 3.2,
   "w": 700,
   "left": 250,
   "title": "Smaller branches: effect of thrombectomy with 95% interval",
   "rows": [
    {
     "name": "ESCAPE-MeVO, function",
     "v": 0.95,
     "lo": 0.79,
     "hi": 1.15,
     "text": "0.95 (0.79 to 1.15)"
    },
    {
     "name": "DISTAL, function",
     "v": 0.9,
     "lo": 0.67,
     "hi": 1.22,
     "text": "0.90 (0.67 to 1.22)"
    },
    {
     "name": "ORIENTAL-MeVO, independent",
     "v": 1.24,
     "lo": 1.07,
     "hi": 1.44,
     "text": "1.24 (1.07 to 1.44)"
    },
    {
     "name": "ESCAPE-MeVO, death",
     "v": 1.82,
     "lo": 1.06,
     "hi": 3.12,
     "text": "1.82 (1.06 to 3.12)",
     "hl": true
    }
   ]
  },
  "tnk": {
   "kind": "bars",
   "unit": "%",
   "max": 50,
   "w": 700,
   "left": 160,
   "title": "Little or no disability at 90 days",
   "rows": [
    {
     "name": "Tenecteplase",
     "v": 36.9,
     "lo": 33.6,
     "hi": 40.3,
     "text": "36.9%",
     "color": "navy"
    },
    {
     "name": "Alteplase",
     "v": 34.8,
     "lo": 31.5,
     "hi": 38.2,
     "text": "34.8%",
     "color": "grey"
    }
   ]
  },
  "angio": {
   "kind": "forest",
   "log": true,
   "ref": 1,
   "ticks": [
    1,
    2,
    5,
    10,
    20,
    50
   ],
   "w": 940,
   "left": 330,
   "title": "Relative risk of a swollen tongue after alteplase",
   "rows": [
    {
     "name": "Takes an ACE inhibitor",
     "v": 13.6,
     "lo": 3,
     "hi": 62.7,
     "text": "13.6 (3.0 to 62.7)",
     "hl": true
    },
    {
     "name": "Early change in insula or frontal cortex",
     "v": 9.1,
     "lo": 1.4,
     "hi": 30,
     "text": "9.1 (1.4 to 30.0)"
    }
   ]
  },
  "crani": {
   "kind": "stack",
   "w": 940,
   "left": 170,
   "title": "Function at 12 months, people over 60 with a massive infarct",
   "cats": [
    "3 moderate",
    "4 moderately severe",
    "5 severe",
    "6 dead"
   ],
   "colors": [
    "#0072B2",
    "#4BA1D4",
    "#B9C3CE",
    "#8A99A8"
   ],
   "cut": 2,
   "xlab": "Modified Rankin scale, percent of patients",
   "rows": [
    {
     "name": "Operated",
     "v": [
      7,
      32,
      28,
      33
     ]
    },
    {
     "name": "Medicines",
     "v": [
      3,
      15,
      13,
      70
     ]
    }
   ]
  },
  "detect": {
   "kind": "bars",
   "unit": "%",
   "max": 40,
   "w": 700,
   "left": 290,
   "title": "Atrial fibrillation found after a stroke",
   "rows": [
    {
     "name": "One more day (Holter)",
     "v": 3.2,
     "lo": 1.7,
     "hi": 6.1,
     "text": "3.2%",
     "color": "grey"
    },
    {
     "name": "Any method, 32 studies",
     "v": 11.5,
     "lo": 8.9,
     "hi": 14.3,
     "text": "11.5%",
     "color": "navy"
    },
    {
     "name": "30 days of recording",
     "v": 16.1,
     "lo": 12.2,
     "hi": 20.8,
     "text": "16.1%",
     "color": "navy"
    },
    {
     "name": "Several methods in a row",
     "v": 23.7,
     "lo": 17.2,
     "hi": 31,
     "text": "23.7%",
     "color": "navy"
    }
   ]
  },
  "apb": {
   "kind": "bars",
   "unit": "%",
   "max": 50,
   "w": 700,
   "left": 290,
   "title": "Chance of finding atrial fibrillation within 90 days, by early beats in 24 hours",
   "rows": [
    {
     "name": "Under 100",
     "v": 9,
     "text": "under 9%",
     "color": "grey"
    },
    {
     "name": "100 to 499",
     "v": 24,
     "text": "9 to 24%",
     "color": "grey"
    },
    {
     "name": "500 to 999",
     "v": 37,
     "text": "25 to 37%",
     "color": "grey"
    },
    {
     "name": "1,500 or more: him",
     "v": 40,
     "text": "40%",
     "hl": true
    }
   ]
  }
 },
 "refs": {
  "Jones1981": {
   "pmid": "7241187",
   "doi": "10.3171/jns.1981.54.6.0773",
   "au": [
    "Jones TH",
    "Morawetz RB",
    "Crowell RM"
   ],
   "n": 7,
   "title": "Thresholds of focal cerebral ischemia in awake monkeys",
   "j": "J Neurosurg",
   "y": 1981,
   "v": "54",
   "i": "6",
   "p": "773-82"
  },
  "Guenego2018": {
   "pmid": "30168180",
   "doi": "10.1002/ana.25320",
   "au": [
    "Guenego A",
    "Mlynash M",
    "Christensen S"
   ],
   "n": 7,
   "title": "Hypoperfusion ratio predicts infarct growth during transfer for thrombectomy",
   "j": "Ann Neurol",
   "y": 2018,
   "v": "84",
   "i": "4",
   "p": "616-620"
  },
  "Vagal2018": {
   "pmid": "30354992",
   "doi": "10.1161/STROKEAHA.118.021484",
   "pmc": "PMC6206882",
   "au": [
    "Vagal A",
    "Aviv R",
    "Sucharew H"
   ],
   "n": 10,
   "title": "Collateral Clock Is More Important Than Time Clock for Tissue Fate",
   "j": "Stroke",
   "y": 2018,
   "v": "49",
   "i": "9",
   "p": "2102-2107"
  },
  "Goeldlin2024": {
   "pmid": "38805207",
   "doi": "10.1001/jamaneurol.2024.1450",
   "pmc": "PMC11134281",
   "au": [
    "Goeldlin MB",
    "Hakim A",
    "Branca M"
   ],
   "n": 29,
   "title": "Early vs Late Anticoagulation in Minor, Moderate, and Major Ischemic Stroke With Atrial Fibrillation: Post Hoc Analysis of the ELAN Randomized Clinical Trial",
   "j": "JAMA Neurol",
   "y": 2024,
   "v": "81",
   "i": "7",
   "p": "693-702"
  },
  "Huang2025": {
   "pmid": "39804681",
   "doi": "10.1001/jama.2024.23466",
   "pmc": "PMC11836761",
   "au": [
    "Huang J",
    "Yang J",
    "Liu C"
   ],
   "n": 53,
   "title": "Intra-Arterial Tenecteplase Following Endovascular Reperfusion for Large Vessel Occlusion Acute Ischemic Stroke: The POST-TNK Randomized Clinical Trial",
   "j": "JAMA",
   "y": 2025,
   "v": "333",
   "i": "7",
   "p": "579-588"
  },
  "Liu2025": {
   "pmid": "39804674",
   "doi": "10.1001/jama.2024.23480",
   "pmc": "PMC11836763",
   "au": [
    "Liu C",
    "Guo C",
    "Li F"
   ],
   "n": 53,
   "title": "Intra-Arterial Urokinase After Endovascular Reperfusion for Acute Ischemic Stroke: The POST-UK Randomized Clinical Trial",
   "j": "JAMA",
   "y": 2025,
   "v": "333",
   "i": "7",
   "p": "589-598"
  },
  "Hu2026": {
   "pmid": "42127389",
   "doi": "10.1056/NEJMoa2514120",
   "au": [
    "Hu W",
    "Jing X",
    "Chen Z"
   ],
   "n": 50,
   "title": "Endovascular Treatment of Medium-Vessel-Occlusion Strokes",
   "j": "N Engl J Med",
   "y": 2026,
   "v": "394",
   "i": "19",
   "p": "1894-1904"
  },
  "Blackshear1996": {
   "pmid": "8572814",
   "doi": "10.1016/0003-4975(95)00887-X",
   "au": [
    "Blackshear JL",
    "Odell JA"
   ],
   "n": 2,
   "title": "Appendage obliteration to reduce stroke in cardiac surgical patients with atrial fibrillation",
   "j": "Ann Thorac Surg",
   "y": 1996,
   "v": "61",
   "i": "2",
   "p": "755-9"
  }
 },
 "images": {
  "f_saved_a1": {
   "src": "img/fig_saved_a1.webp",
   "cap": "Plain CT with the perfusion result of 07:31, level of the basal ganglia. Crimson: core. Blue: late and alive.",
   "credit": "Computed from his CT, perfusion maps and MRI (ISLES'24 dataset, CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1300,
    "h": 1534,
    "mm": 0.121
   }
  },
  "f_saved_a2": {
   "src": "img/fig_saved_a2.webp",
   "cap": "The same, one level higher.",
   "credit": "Computed from his CT, perfusion maps and MRI (ISLES'24 dataset, CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1300,
    "h": 1534,
    "mm": 0.121
   }
  },
  "f_saved_b1": {
   "src": "img/fig_saved_b1.webp",
   "cap": "MRI (diffusion) of Day 1, the same slice. White: infarct. Blue line: border of the area that was late the day before.",
   "credit": "Computed from his CT, perfusion maps and MRI (ISLES'24 dataset, CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1300,
    "h": 1534,
    "mm": 0.121
   }
  },
  "f_saved_b2": {
   "src": "img/fig_saved_b2.webp",
   "cap": "The same, one level higher.",
   "credit": "Computed from his CT, perfusion maps and MRI (ISLES'24 dataset, CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1300,
    "h": 1534,
    "mm": 0.121
   }
  },
  "s_mri_dwi": {
   "src": "img/mri_ax_dwi.webp",
   "cap": "MRI of Day 1, diffusion, level of the insula and the lentiform nucleus. White: infarct.",
   "credit": "MRI: ISLES'24 (CC BY-NC-SA 4.0) and ds000221 (CC0), prepared for teaching.",
   "px": {
    "x": 1048.2,
    "y": 679.2,
    "w": 1600,
    "h": 1600,
    "mm": 0.1225
   }
  },
  "s_mri_swi": {
   "src": "img/mri_ax_swi.webp",
   "cap": "The same slice, SWI. Blood would be black in the infarct.",
   "credit": "MRI: ISLES'24 (CC BY-NC-SA 4.0) and ds000221 (CC0), prepared for teaching.",
   "px": {
    "w": 1600,
    "h": 1600,
    "mm": 0.1225
   }
  }
 }
});
