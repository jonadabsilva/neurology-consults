/* Charts of the case (work/thunder/charts.mjs writes this file: numbers and intervals come from the cited papers, her values from the fact sheet) and two references for the last patient. */
CASEPACK({ id: "thunder", charts: {
 "pupil": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Pupil affected at the start, by cause of the third nerve palsy",
  "xlab": "Pupil affected at the start, percent",
  "rows": [
   {
    "name": "Aneurysm",
    "v": 76.9,
    "lo": 49.7,
    "hi": 91.8,
    "text": "77% (10 of 13)",
    "hl": true
   },
   {
    "name": "Every other cause",
    "v": 31.6,
    "lo": 25.7,
    "hi": 38.1,
    "text": "32% (67 of 212)",
    "color": "grey"
   },
   {
    "name": "Diabetes, separate study",
    "v": 38.5,
    "lo": 22.4,
    "hi": 57.5,
    "text": "38% (10 of 26)",
    "color": "slate"
   }
  ]
 },
 "isat": {
  "kind": "bars",
  "unit": "%",
  "max": 40,
  "title": "Dead or dependent after one year",
  "xlab": "Dead or dependent after one year, percent",
  "rows": [
   {
    "name": "Coils",
    "v": 23.7,
    "lo": 20.9,
    "hi": 26.8,
    "text": "23.7% (190 of 801)"
   },
   {
    "name": "Clip",
    "v": 30.6,
    "lo": 27.5,
    "hi": 33.9,
    "text": "30.6% (243 of 793)",
    "color": "grey"
   }
  ]
 },
 "closed": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Aneurysm closed completely after six years",
  "xlab": "Closed completely after six years, percent",
  "rows": [
   {
    "name": "Coils",
    "v": 47.9,
    "lo": 34.5,
    "hi": 61.7,
    "text": "48% (23 of 48)"
   },
   {
    "name": "Clip",
    "v": 95.7,
    "lo": 90.3,
    "hi": 98.1,
    "text": "96% (111 of 116)",
    "color": "grey"
   }
  ]
 },
 "again": {
  "kind": "bars",
  "unit": "%",
  "max": 40,
  "title": "Treated a second time within six years",
  "xlab": "Treated a second time within six years, percent",
  "rows": [
   {
    "name": "Coils",
    "v": 16.4,
    "lo": 11,
    "hi": 23.8,
    "text": "16.4% (21 of 128)"
   },
   {
    "name": "Clip",
    "v": 4.6,
    "lo": 2.7,
    "hi": 7.8,
    "text": "4.6% (13 of 280)",
    "color": "grey"
   }
  ]
 },
 "third": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Recovery of the third nerve in 102 people",
  "xlab": "Third nerve at the last visit, percent of 102 people",
  "rows": [
   {
    "name": "Back to normal",
    "v": 55.9,
    "lo": 46.2,
    "hi": 65.1,
    "text": "56% (57 of 102)"
   },
   {
    "name": "Better, not normal",
    "v": 42.2,
    "lo": 33,
    "hi": 51.9,
    "text": "42% (43 of 102)",
    "color": "slate"
   },
   {
    "name": "No change",
    "v": 2,
    "lo": 0.5,
    "hi": 6.9,
    "text": "2% (2 of 102)",
    "color": "grey"
   }
  ]
 },
 "after": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "After a subarachnoid hemorrhage, population studies",
  "xlab": "Percent of everyone who bled, awake or not",
  "rows": [
   {
    "name": "Independent after a year",
    "v": 45,
    "lo": 39,
    "hi": 50,
    "text": "45%"
   },
   {
    "name": "Died",
    "v": 38,
    "lo": 15,
    "hi": 60,
    "text": "38%",
    "color": "grey"
   }
  ]
 },
 "lumbar": {
  "kind": "bars",
  "unit": "%",
  "max": 60,
  "title": "Dead or dependent after six months, with and without an early lumbar drain",
  "xlab": "Dead or dependent after six months, percent",
  "rows": [
   {
    "name": "Early lumbar drain",
    "v": 32.6,
    "lo": 25.5,
    "hi": 40.7,
    "text": "32.6% (47 of 144)"
   },
   {
    "name": "Usual care",
    "v": 44.8,
    "lo": 36.8,
    "hi": 52.9,
    "text": "44.8% (64 of 143)",
    "color": "grey"
   }
  ]
 },
 "wean": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Needed a permanent shunt, by the way the drain was closed",
  "xlab": "Needed a permanent shunt, percent",
  "rows": [
   {
    "name": "Closed within 24 hours",
    "v": 63.4,
    "lo": 48.1,
    "hi": 76.4,
    "text": "63.4% (26 of 41)"
   },
   {
    "name": "Raised over four days",
    "v": 62.5,
    "lo": 47,
    "hi": 75.8,
    "text": "62.5% (25 of 40)",
    "color": "grey"
   }
  ]
 },
 "doppler": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Accuracy of Doppler after a bleed",
  "xlab": "Percent, with 95% interval",
  "rows": [
   {
    "name": "Ischemia: found",
    "v": 90,
    "lo": 77,
    "hi": 96,
    "text": "90%"
   },
   {
    "name": "Ischemia: correctly quiet",
    "v": 71,
    "lo": 51,
    "hi": 84,
    "text": "71%",
    "color": "grey"
   },
   {
    "name": "Narrowing: found",
    "v": 76,
    "lo": 70,
    "hi": 81,
    "text": "76%"
   },
   {
    "name": "Narrowing: correctly quiet",
    "v": 77,
    "lo": 68,
    "hi": 84,
    "text": "77%",
    "color": "grey"
   }
  ]
 },
 "chance": {
  "kind": "bars",
  "unit": "%",
  "max": 6,
  "title": "Rupture of an aneurysm that was found by chance",
  "xlab": "Ruptured, percent of people followed",
  "rows": [
   {
    "name": "Within one year",
    "v": 1.4,
    "lo": 1.1,
    "hi": 1.6,
    "text": "1.4%"
   },
   {
    "name": "Within five years",
    "v": 3.4,
    "lo": 2.9,
    "hi": 4,
    "text": "3.4%"
   }
  ]
 },
 "trials": "<svg viewBox=\"0 0 1456 458\" role=\"img\" aria-label=\"Six treatments and the risk of death or dependency: nimodipine 0.67, tranexamic acid 1.03, magnesium 1.03, simvastatin 0.97, raised blood pressure 1.0, early lumbar drain 0.73\" font-family=\"Arial, Helvetica, sans-serif\" style=\"width:100%;height:auto;display:block\"><text x=\"919\" y=\"24\" font-size=\"22\" text-anchor=\"end\" fill=\"#525C68\">← fewer people dead or dependent</text><text x=\"951\" y=\"24\" font-size=\"22\" text-anchor=\"start\" fill=\"#525C68\">more →</text><rect x=\"0\" y=\"44\" width=\"1456\" height=\"58\" fill=\"#E8EDF2\" opacity=\".55\"/><text x=\"14\" y=\"82\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Nimodipine by mouth, 21 days</text><text x=\"674\" y=\"82\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">pooled trials</text><rect x=\"0\" y=\"102\" width=\"1456\" height=\"58\" fill=\"none\" opacity=\".55\"/><text x=\"14\" y=\"140\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Tranexamic acid, against rebleeding</text><text x=\"674\" y=\"140\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">2,359 people</text><rect x=\"0\" y=\"160\" width=\"1456\" height=\"58\" fill=\"#E8EDF2\" opacity=\".55\"/><text x=\"14\" y=\"198\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Magnesium into a vein</text><text x=\"674\" y=\"198\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">1,203 people</text><rect x=\"0\" y=\"218\" width=\"1456\" height=\"58\" fill=\"none\" opacity=\".55\"/><text x=\"14\" y=\"256\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Simvastatin</text><text x=\"674\" y=\"256\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">803 people</text><rect x=\"0\" y=\"276\" width=\"1456\" height=\"58\" fill=\"#E8EDF2\" opacity=\".55\"/><text x=\"14\" y=\"314\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Raised blood pressure, once a deficit appears</text><text x=\"674\" y=\"314\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">41 people</text><rect x=\"0\" y=\"334\" width=\"1456\" height=\"58\" fill=\"none\" opacity=\".55\"/><text x=\"14\" y=\"372\" font-size=\"25\" text-anchor=\"start\" fill=\"#1A1A1A\">Early drain in the lower back</text><text x=\"674\" y=\"372\" font-size=\"21\" text-anchor=\"end\" fill=\"#525C68\">287 people</text><path d=\"M935 44V392\" stroke=\"#525C68\" stroke-width=\"1.6\" stroke-dasharray=\"5 5\"/><path d=\"M700 392H1170\" stroke=\"#525C68\" stroke-width=\"1.6\"/><path d=\"M700 392v8\" stroke=\"#525C68\" stroke-width=\"1.6\"/><text x=\"700\" y=\"424\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">0.5</text><path d=\"M837.5 392v8\" stroke=\"#525C68\" stroke-width=\"1.6\"/><text x=\"837.5\" y=\"424\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">0.75</text><path d=\"M935 392v8\" stroke=\"#525C68\" stroke-width=\"1.6\"/><text x=\"935\" y=\"424\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">1</text><path d=\"M1072.5 392v8\" stroke=\"#525C68\" stroke-width=\"1.6\"/><text x=\"1072.5\" y=\"424\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">1.5</text><path d=\"M1170 392v8\" stroke=\"#525C68\" stroke-width=\"1.6\"/><text x=\"1170\" y=\"424\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">2</text><text x=\"935\" y=\"452\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">Relative risk with 95% interval, log scale</text><g class=\"frag\" data-at=\"1\"><path d=\"M732.3 73H863.6M732.3 66v14M863.6 66v14\" stroke=\"#B81D24\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"791.2\" y=\"65\" width=\"16\" height=\"16\" fill=\"#B81D24\"/><text x=\"1442\" y=\"82\" font-size=\"25\" text-anchor=\"end\" fill=\"#B81D24\" font-weight=\"700\">0.67 (0.55 to 0.81)</text></g><g class=\"frag\" data-at=\"2\"><path d=\"M914 131H976.4M914 124v14M976.4 124v14\" stroke=\"#0F2B4C\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"937\" y=\"123\" width=\"16\" height=\"16\" fill=\"#0F2B4C\"/><text x=\"1442\" y=\"140\" font-size=\"25\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">1.03 (0.94 to 1.13)</text></g><g class=\"frag\" data-at=\"2\"><path d=\"M879.9 189H1010.7M879.9 182v14M1010.7 182v14\" stroke=\"#0F2B4C\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"937\" y=\"181\" width=\"16\" height=\"16\" fill=\"#0F2B4C\"/><text x=\"1442\" y=\"198\" font-size=\"25\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">1.03 (0.85 to 1.25)</text></g><g class=\"frag\" data-at=\"2\"><path d=\"M837.5 247H1010.7M837.5 240v14M1010.7 240v14\" stroke=\"#0F2B4C\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"916.7\" y=\"239\" width=\"16\" height=\"16\" fill=\"#0F2B4C\"/><text x=\"1442\" y=\"256\" font-size=\"25\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">0.97 (0.75 to 1.25)</text></g><g class=\"frag\" data-at=\"3\"><path d=\"M761.8 305H1134.3M761.8 298v14M1134.3 298v14\" stroke=\"#0F2B4C\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"927\" y=\"297\" width=\"16\" height=\"16\" fill=\"#0F2B4C\"/><text x=\"1442\" y=\"314\" font-size=\"25\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">1.0 (0.6 to 1.8)</text></g><g class=\"frag\" data-at=\"4\"><path d=\"M713.3 363H928.2M713.3 356v14M928.2 356v14\" stroke=\"#B81D24\" stroke-width=\"3.4\" fill=\"none\"/><rect x=\"820.3\" y=\"355\" width=\"16\" height=\"16\" fill=\"#B81D24\"/><text x=\"1442\" y=\"372\" font-size=\"25\" text-anchor=\"end\" fill=\"#B81D24\" font-weight=\"700\">0.73 (0.52 to 0.98)</text></g></svg>",
 "week": "<svg viewBox=\"0 0 700 540\" role=\"img\" aria-label=\"Days 2 to 7: sodium 137, 138, 136, 134, 131, 128 millimoles per liter; weight 64.0, 64.3, 64.4, 63.9, 63.2, 61.3 kilograms; urine 2.1, 2.6, 3.1, 4.3 liters on days 3 to 6\" font-family=\"Arial, Helvetica, sans-serif\" style=\"width:100%;height:auto;display:block\"><text x=\"0\" y=\"28\" font-size=\"23\" text-anchor=\"start\" fill=\"#1A1A1A\" font-weight=\"700\">Sodium in the morning, mmol/L (135 to 145)</text><path d=\"M90 96.6L201.2 84L312.4 109.2L423.6 134.4L534.8 172.2L646 210\" fill=\"none\" stroke=\"#0F2B4C\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/><circle cx=\"90\" cy=\"96.6\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"90\" y=\"82.6\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">137</text><circle cx=\"201.2\" cy=\"84\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"201.2\" y=\"70\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">138</text><circle cx=\"312.4\" cy=\"109.2\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"312.4\" y=\"95.2\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">136</text><circle cx=\"423.6\" cy=\"134.4\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"423.6\" y=\"120.4\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">134</text><circle cx=\"534.8\" cy=\"172.2\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"534.8\" y=\"158.2\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">131</text><circle cx=\"646\" cy=\"210\" r=\"6\" fill=\"#0F2B4C\"/><text x=\"646\" y=\"196\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">128</text><path d=\"M60 232H676\" stroke=\"#C8C2B4\" stroke-width=\"1.4\"/><text x=\"0\" y=\"256\" font-size=\"23\" text-anchor=\"start\" fill=\"#1A1A1A\" font-weight=\"700\">Weight, kg</text><path d=\"M90 322.8L201.2 314.7L312.4 312L423.6 325.5L534.8 344.5L646 396\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/><circle cx=\"90\" cy=\"322.8\" r=\"6\" fill=\"#0072B2\"/><text x=\"90\" y=\"308.8\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">64.0</text><circle cx=\"201.2\" cy=\"314.7\" r=\"6\" fill=\"#0072B2\"/><text x=\"201.2\" y=\"300.7\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">64.3</text><circle cx=\"312.4\" cy=\"312\" r=\"6\" fill=\"#0072B2\"/><text x=\"312.4\" y=\"298\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">64.4</text><circle cx=\"423.6\" cy=\"325.5\" r=\"6\" fill=\"#0072B2\"/><text x=\"423.6\" y=\"311.5\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">63.9</text><circle cx=\"534.8\" cy=\"344.5\" r=\"6\" fill=\"#0072B2\"/><text x=\"534.8\" y=\"330.5\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">63.2</text><circle cx=\"646\" cy=\"396\" r=\"6\" fill=\"#0072B2\"/><text x=\"646\" y=\"382\" font-size=\"22\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">61.3</text><path d=\"M60 418H676\" stroke=\"#C8C2B4\" stroke-width=\"1.4\"/><text x=\"0\" y=\"458\" font-size=\"23\" text-anchor=\"start\" fill=\"#1A1A1A\" font-weight=\"700\">Urine, L</text><text x=\"201.2\" y=\"460\" font-size=\"22\" text-anchor=\"middle\" fill=\"#3B5B7C\" font-weight=\"700\">2.1</text><text x=\"312.4\" y=\"460\" font-size=\"22\" text-anchor=\"middle\" fill=\"#3B5B7C\" font-weight=\"700\">2.6</text><text x=\"423.6\" y=\"460\" font-size=\"22\" text-anchor=\"middle\" fill=\"#3B5B7C\" font-weight=\"700\">3.1</text><text x=\"534.8\" y=\"460\" font-size=\"22\" text-anchor=\"middle\" fill=\"#3B5B7C\" font-weight=\"700\">4.3</text><path d=\"M60 480H676\" stroke=\"#C8C2B4\" stroke-width=\"1.4\"/><text x=\"90\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">Day 2</text><text x=\"201.2\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">3</text><text x=\"312.4\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">4</text><text x=\"423.6\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">5</text><text x=\"534.8\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">6</text><text x=\"646\" y=\"516\" font-size=\"22\" text-anchor=\"middle\" fill=\"#525C68\">7</text></svg>",
 "three": "<svg viewBox=\"0 0 700 330\" role=\"img\" aria-label=\"Pain over one week: three sudden peaks, on Monday, Thursday and Sunday, each gone within hours\" font-family=\"Arial, Helvetica, sans-serif\" style=\"width:100%;height:auto;display:block\"><text x=\"0\" y=\"26\" font-size=\"22\" text-anchor=\"start\" fill=\"#525C68\">Pain</text><path d=\"M56 40V262H690\" fill=\"none\" stroke=\"#525C68\" stroke-width=\"1.8\"/><path d=\"M56 258L69.2 258C70.2 202 70.2 104 72.2 74C80.2 170 96.2 228 128.2 258L348.1 258C349.1 202 349.1 104 351.1 74C359.1 170 375.1 228 407.1 258L612.8 258C613.8 202 613.8 104 615.8 74C623.8 170 639.8 228 671.8 258L688 258\" fill=\"none\" stroke=\"#B81D24\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"82.2\" y=\"292\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\" font-weight=\"700\">Monday</text><text x=\"82.2\" y=\"320\" font-size=\"21\" text-anchor=\"start\" fill=\"#525C68\">sex</text><text x=\"361.1\" y=\"292\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1A1A1A\" font-weight=\"700\">Thursday</text><text x=\"361.1\" y=\"320\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">weights</text><text x=\"647.8\" y=\"292\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1A1A1A\" font-weight=\"700\">Sunday</text><text x=\"647.8\" y=\"320\" font-size=\"21\" text-anchor=\"middle\" fill=\"#525C68\">sex</text></svg>"
},
refs: {
 "Singhal2017": {
  "pmid": "27940651",
  "doi": "10.1212/WNL.0000000000003510",
  "au": [
   "Singhal AB",
   "Topcuoglu MA"
  ],
  "n": 2,
  "title": "Glucocorticoid-associated worsening in reversible cerebral vasoconstriction syndrome",
  "j": "Neurology",
  "y": 2017,
  "v": "88",
  "i": "3",
  "p": "228-236"
 },
 "Ducros2010": {
  "pmid": "19945250",
  "doi": "10.1016/j.lpm.2009.09.009",
  "au": [
   "Ducros A"
  ],
  "n": 1,
  "title": "[Reversible cerebral vasoconstriction syndrome]",
  "j": "Presse Med",
  "y": 2010,
  "v": "39",
  "i": "3",
  "p": "312-22"
 }
} });
