/* Charts of the case (work/rpd/charts.mjs writes this file: numbers and intervals come from the cited papers) and six references that the case file did not have. */
CASEPACK({ id: "rpd", charts: {
 "missed": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "w": 700,
  "fs": 21,
  "title": "How often the change on the first scan was seen",
  "xlab": "percent of 91 first scans",
  "rows": [
   {
    "name": "Specialists, reading it again",
    "v": 91.2,
    "lo": 83.6,
    "hi": 95.5,
    "text": "91% (83 of 91)"
   },
   {
    "name": "The report of the first hospital",
    "v": 47.3,
    "lo": 37.3,
    "hi": 57.4,
    "text": "47% (43 of 91)",
    "hl": true
   }
  ]
 },
 "weak": {
  "kind": "bars",
  "unit": "%",
  "max": 30,
  "title": "Antibodies in the general population of the United States",
  "xlab": "Positive in the general population, percent",
  "rows": [
   {
    "name": "ANA",
    "v": 13.8,
    "lo": 12.2,
    "hi": 15.5,
    "text": "13.8%"
   },
   {
    "name": "Thyroid peroxidase antibodies",
    "v": 11.3,
    "lo": 10.5,
    "hi": 12.1,
    "text": "11.3%"
   },
   {
    "name": "One of the two, or both (computed)",
    "v": 23.5,
    "text": "23.5%",
    "color": "grey"
   }
  ]
 },
 "drugs": {
  "kind": "forest",
  "log": true,
  "min": 0.35,
  "max": 4,
  "ticks": [
   0.5,
   1,
   2,
   4
  ],
  "w": 1200,
  "fs": 22,
  "left": 560,
  "title": "Hazard ratio of death on three treatments",
  "favL": "fewer deaths on the drug",
  "favR": "more deaths",
  "rows": [
   {
    "name": "Doxycycline, randomized, 121 people",
    "v": 1.1,
    "lo": 0.8,
    "hi": 1.7,
    "text": "1.1 (0.8 to 1.7)"
   },
   {
    "name": "Quinacrine, randomized, 51 people",
    "v": 1.43,
    "lo": 0.58,
    "hi": 3.53,
    "text": "1.43 (0.58 to 3.53)"
   },
   {
    "name": "Doxycycline, mostly observational, 100 people",
    "v": 0.63,
    "lo": 0.402,
    "hi": 0.999,
    "text": "0.63 (0.40 to 1.00)"
   }
  ]
 },
 "tau217": {
  "kind": "forest",
  "fs": 23,
  "min": 0.38,
  "max": 1,
  "ref": 0.5,
  "ticks": [
   0.4,
   0.5,
   0.6,
   0.7,
   0.8,
   0.9,
   1
  ],
  "title": "How well blood tests separate the two diseases",
  "xlab": "Area under the curve: 0.5 is a coin toss, 1.0 is perfect",
  "rows": [
   {
    "name": "GFAP",
    "v": 0.514,
    "lo": 0.389,
    "hi": 0.64,
    "text": "0.514"
   },
   {
    "name": "p-tau181",
    "v": 0.554,
    "lo": 0.446,
    "hi": 0.661,
    "text": "0.554"
   },
   {
    "name": "p-tau217",
    "v": 0.605,
    "lo": 0.486,
    "hi": 0.724,
    "text": "0.605",
    "hl": true
   },
   {
    "name": "Aβ42/40",
    "v": 0.77,
    "lo": 0.684,
    "hi": 0.856,
    "text": "0.770"
   },
   {
    "name": "Brain-derived tau",
    "v": 0.934,
    "lo": 0.89,
    "hi": 0.978,
    "text": "0.934"
   },
   {
    "name": "Neurofilament (NfL)",
    "v": 0.988,
    "lo": 0.974,
    "hi": 1,
    "text": "0.988"
   },
   {
    "name": "NfL divided by p-tau217",
    "v": 0.996,
    "lo": 0.987,
    "hi": 1,
    "text": "0.996"
   }
  ]
 },
 "mimics": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 62,
  "title": "What it was instead, 304 examinations after death",
  "xlab": "percent of 304; blue: treatable",
  "rows": [
   {
    "name": "Alzheimer disease",
    "v": 50.7,
    "lo": 45.1,
    "hi": 56.2,
    "text": "51% (154)",
    "color": "grey"
   },
   {
    "name": "Vascular dementia",
    "v": 11.8,
    "lo": 8.7,
    "hi": 16,
    "text": "12% (36)",
    "color": "grey"
   },
   {
    "name": "Immune-mediated",
    "v": 8.6,
    "lo": 5.9,
    "hi": 12.2,
    "text": "9% (26)",
    "color": "blue"
   },
   {
    "name": "Tumor, most often lymphoma",
    "v": 8.2,
    "lo": 5.6,
    "hi": 11.9,
    "text": "8% (25)",
    "color": "blue"
   },
   {
    "name": "Infection",
    "v": 4.6,
    "lo": 2.8,
    "hi": 7.6,
    "text": "5% (14)",
    "color": "blue"
   },
   {
    "name": "Metabolic",
    "v": 2,
    "lo": 0.9,
    "hi": 4.2,
    "text": "2% (6)",
    "color": "blue"
   }
  ]
 },
 "causes": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 42,
  "title": "Causes of rapidly progressive dementia in 185 people",
  "xlab": "Percent of 185 people",
  "rows": [
   {
    "name": "Autoimmune",
    "v": 29.7,
    "lo": 23.6,
    "hi": 36.7,
    "text": "30% (55)",
    "color": "blue"
   },
   {
    "name": "Other degenerative",
    "v": 27.6,
    "lo": 21.6,
    "hi": 34.4,
    "text": "28% (51)",
    "color": "grey"
   },
   {
    "name": "Prion disease",
    "v": 18.9,
    "lo": 13.9,
    "hi": 25.2,
    "text": "19% (35)",
    "hl": true
   },
   {
    "name": "Everything else",
    "v": 23.8,
    "lo": 18.2,
    "hi": 30.4,
    "text": "24% (44)",
    "color": "grey"
   }
  ]
 },
 "biopsy": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 100,
  "title": "What a brain biopsy gave",
  "xlab": "Percent of biopsies",
  "rows": [
   {
    "name": "Gave a diagnosis, 2004 to 2009",
    "v": 73.7,
    "lo": 51.2,
    "hi": 88.2,
    "text": "74% (14 of 19)"
   },
   {
    "name": "Gave a diagnosis, 1989 to 2003",
    "v": 56.7,
    "lo": 46.4,
    "hi": 66.4,
    "text": "57% (51 of 90)"
   },
   {
    "name": "Changed the treatment",
    "v": 11.1,
    "lo": 6.1,
    "hi": 19.3,
    "text": "11% (10 of 90)",
    "hl": true
   }
  ]
 },
 "immune": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 100,
  "title": "Immunotherapy for suspected autoimmune dementia",
  "xlab": "Percent",
  "rows": [
   {
    "name": "Improved, most within a week",
    "v": 63.9,
    "lo": 52.4,
    "hi": 74,
    "text": "64% (46 of 72)",
    "color": "blue"
   },
   {
    "name": "Relapsed after stopping",
    "v": 76.9,
    "lo": 57.9,
    "hi": 89,
    "text": "77% (20 of 26)",
    "color": "grey"
   }
  ]
 },
 "forms": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 100,
  "title": "Forms of prion disease in ten registries",
  "xlab": "Percent of 2,774 people",
  "rows": [
   {
    "name": "Sporadic",
    "v": 83.1,
    "lo": 81.6,
    "hi": 84.4,
    "text": "83% (2,304)"
   },
   {
    "name": "Inherited",
    "v": 10,
    "lo": 9,
    "hi": 11.2,
    "text": "10% (278)",
    "hl": true
   },
   {
    "name": "From medical treatment",
    "v": 3.8,
    "lo": 3.2,
    "hi": 4.6,
    "text": "4% (106)",
    "color": "grey"
   },
   {
    "name": "Variant (from beef)",
    "v": 3.1,
    "lo": 2.5,
    "hi": 3.8,
    "text": "3% (86)",
    "color": "grey"
   }
  ]
 },
 "palliative": {
  "kind": "bars",
  "unit": "%",
  "fs": 24,
  "max": 60,
  "title": "Use of palliative care by 172 people",
  "xlab": "Percent of 172 people",
  "rows": [
   {
    "name": "Hospice",
    "v": 40.1,
    "lo": 33.1,
    "hi": 47.6,
    "text": "40% (69)"
   },
   {
    "name": "Hospice and consultation",
    "v": 17.4,
    "lo": 12.5,
    "hi": 23.8,
    "text": "17% (30)"
   },
   {
    "name": "Consultation only",
    "v": 8.1,
    "lo": 4.9,
    "hi": 13.2,
    "text": "8% (14)"
   },
   {
    "name": "Neither",
    "v": 34.3,
    "lo": 27.6,
    "hi": 41.7,
    "text": "34% (59)",
    "hl": true
   }
  ]
 },
 "ptau": "<svg viewBox=\"0 0 712 456\" role=\"img\" aria-label=\"Two blood tests in healthy people, in sporadic prion disease and in Alzheimer disease. The first is high in both diseases, the second only in one\" font-family=\"Arial, Helvetica, sans-serif\"><text x=\"0\" y=\"22\" font-size=\"22\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">p-tau217, pg/mL</text><path d=\"M392.5 34V202\" stroke=\"#525C68\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"400.5\" y=\"22\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">“positive” above 0.63</text><text x=\"252\" y=\"65\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">Healthy, 41 people</text><path d=\"M301.6 58H337.2\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"321.4\" cy=\"58\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"65\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">0.27</text><text x=\"252\" y=\"105\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">George’s disease, 121</text><path d=\"M394.5 98H495.3\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"434\" cy=\"98\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"105\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">0.84</text><text x=\"252\" y=\"145\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">Alzheimer disease, 30</text><path d=\"M412.3 138H582.3\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"473.6\" cy=\"138\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"145\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">1.04</text><text x=\"252\" y=\"185\" font-size=\"21\" text-anchor=\"end\" fill=\"#961720\" font-weight=\"700\">George</text><circle cx=\"408.3\" cy=\"178\" r=\"9.5\" fill=\"#B81D24\"/><text x=\"712\" y=\"185\" font-size=\"22\" text-anchor=\"end\" fill=\"#961720\" font-weight=\"700\">0.71</text><path d=\"M268 202H604\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/><path d=\"M268 202v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"268\" y=\"230\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">0</text><path d=\"M366.8 202v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"366.8\" y=\"230\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">0.5</text><path d=\"M465.6 202v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"465.6\" y=\"230\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">1</text><path d=\"M564.5 202v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"564.5\" y=\"230\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">1.5</text><text x=\"0\" y=\"266\" font-size=\"22\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">Neurofilament (NfL), pg/mL</text><text x=\"252\" y=\"307\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">Healthy</text><path d=\"M275.4 300H309.8\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"288.4\" cy=\"300\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"307\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">13</text><text x=\"252\" y=\"347\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">George’s disease</text><path d=\"M489.1 340H576.3\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"534.3\" cy=\"340\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"347\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">185</text><text x=\"252\" y=\"387\" font-size=\"21\" text-anchor=\"end\" fill=\"#1A1A1A\">Alzheimer disease</text><path d=\"M305 380H362.3\" stroke=\"#4BA1D4\" stroke-width=\"12\"/><circle cx=\"327.4\" cy=\"380\" r=\"8.5\" fill=\"#0F2B4C\"/><text x=\"712\" y=\"387\" font-size=\"22\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">19</text><path d=\"M268 404H604\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/><path d=\"M268 404v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"268\" y=\"432\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">10</text><path d=\"M368.2 404v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"368.2\" y=\"432\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">30</text><path d=\"M478 404v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"478\" y=\"432\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">100</text><path d=\"M578.2 404v7\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"578.2\" y=\"432\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">300</text></svg>",
 "jerks": "<svg viewBox=\"0 0 860 430\" role=\"img\" aria-label=\"Jerks at rest, counted for two minutes each morning, from 11 on Day 0 to 5 on Day 13\" font-family=\"Arial, Helvetica, sans-serif\"><path d=\"M52 368H834\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/><text x=\"40\" y=\"375\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">0</text><path d=\"M52 289.9H834\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"40\" y=\"296.9\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">5</text><path d=\"M52 211.8H834\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"40\" y=\"218.8\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">10</text><path d=\"M52 133.6H834\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"40\" y=\"140.6\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">15</text><path d=\"M52 110V184.1\" stroke=\"#8A99A8\" stroke-width=\"1.5\" stroke-dasharray=\"3 5\"/><text x=\"52\" y=\"76\" font-size=\"20\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">Donepezil and</text><text x=\"52\" y=\"100\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">trazodone stopped</text><path d=\"M232.5 58V246.6\" stroke=\"#8A99A8\" stroke-width=\"1.5\" stroke-dasharray=\"3 5\"/><text x=\"228.5\" y=\"24\" font-size=\"20\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">Levetiracetam</text><text x=\"228.5\" y=\"48\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">500 mg twice a day</text><path d=\"M352.8 110V215.4\" stroke=\"#8A99A8\" stroke-width=\"1.5\" stroke-dasharray=\"3 5\"/><text x=\"348.8\" y=\"76\" font-size=\"20\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">Clonazepam</text><text x=\"348.8\" y=\"100\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">0.25 mg at night</text><path d=\"M533.2 110V137.3\" stroke=\"#8A99A8\" stroke-width=\"1.5\" stroke-dasharray=\"3 5\"/><text x=\"529.2\" y=\"76\" font-size=\"20\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">Levetiracetam 750 mg,</text><text x=\"529.2\" y=\"100\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">Day 9 more clonazepam</text><path d=\"M52 196.1L112.2 180.5L172.3 243L232.5 258.6L292.6 258.6L352.8 227.4L412.9 243L473.1 227.4L533.2 149.3L593.4 164.9L653.5 227.4L713.7 274.3L773.8 289.9L834 289.9\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"52\" cy=\"196.1\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"112.2\" cy=\"180.5\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"172.3\" cy=\"243\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"232.5\" cy=\"258.6\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"292.6\" cy=\"258.6\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"352.8\" cy=\"227.4\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"412.9\" cy=\"243\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"473.1\" cy=\"227.4\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"533.2\" cy=\"149.3\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"593.4\" cy=\"164.9\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"653.5\" cy=\"227.4\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"713.7\" cy=\"274.3\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"773.8\" cy=\"289.9\" r=\"6\" fill=\"#0072B2\"/><circle cx=\"834\" cy=\"289.9\" r=\"6\" fill=\"#0072B2\"/><text x=\"46\" y=\"178.1\" font-size=\"24\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">11</text><text x=\"549.2\" y=\"153.3\" font-size=\"24\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">14</text><text x=\"838\" y=\"273.9\" font-size=\"24\" text-anchor=\"start\" fill=\"#0F2B4C\" font-weight=\"700\">5</text><text x=\"52\" y=\"398\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">Day 0</text><text x=\"172.3\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">2</text><text x=\"292.6\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">4</text><text x=\"412.9\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">6</text><text x=\"533.2\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">8</text><text x=\"653.5\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">10</text><text x=\"773.8\" y=\"398\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">12</text><text x=\"834\" y=\"426\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">jerks in two minutes, at rest</text></svg>",
 "long": "<svg viewBox=\"0 0 1456 372\" role=\"img\" aria-label=\"Weeks from the first symptom to death in three groups of people, and how far George has come\" font-family=\"Arial, Helvetica, sans-serif\"><path d=\"M470 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"470\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">0</text><path d=\"M625 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"625\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">10</text><path d=\"M780 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"780\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">20</text><path d=\"M935 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"935\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">30</text><path d=\"M1090 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"1090\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">40</text><path d=\"M1245 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"1245\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">50</text><path d=\"M1400 14V306\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"1400\" y=\"336\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">60</text><text x=\"470\" y=\"366\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">weeks from the first symptom to death</text><text x=\"446\" y=\"30\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Europe, 501 people</text><text x=\"446\" y=\"56\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">examined after death</text><path d=\"M635.6 34H962.2\" stroke=\"#4BA1D4\" stroke-width=\"14\"/><circle cx=\"731.3\" cy=\"34\" r=\"9\" fill=\"#0F2B4C\"/><text x=\"731.3\" y=\"16\" font-size=\"23\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">17 weeks</text><text x=\"976.2\" y=\"41\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">half of them between 11 and 32</text><text x=\"446\" y=\"104\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">The visual form, 20 people</text><text x=\"446\" y=\"130\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">two university hospitals</text><path d=\"M547.5 108H1400\" stroke=\"#4BA1D4\" stroke-width=\"4\"/><path d=\"M1388 99L1400 108L1388 117\" fill=\"none\" stroke=\"#4BA1D4\" stroke-width=\"4\"/><circle cx=\"811\" cy=\"108\" r=\"9\" fill=\"#0F2B4C\"/><text x=\"811\" y=\"90\" font-size=\"23\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">22 weeks</text><text x=\"1400\" y=\"140\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">from 5 to 155</text><text x=\"446\" y=\"178\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Taiwan, 400 people</text><text x=\"446\" y=\"204\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">all sporadic forms</text><circle cx=\"1144\" cy=\"182\" r=\"9\" fill=\"#0F2B4C\"/><text x=\"1144\" y=\"164\" font-size=\"23\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">10 months</text><text x=\"1164\" y=\"189\" font-size=\"20\" text-anchor=\"start\" fill=\"#525C68\">mean 13.3 (SD 14.2)</text><text x=\"446\" y=\"252\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">George</text><text x=\"446\" y=\"278\" font-size=\"20\" text-anchor=\"end\" fill=\"#525C68\">since the scraped car</text><path d=\"M470 256H613.9\" stroke=\"#B81D24\" stroke-width=\"8\"/><circle cx=\"613.9\" cy=\"256\" r=\"10\" fill=\"#B81D24\"/><text x=\"635.9\" y=\"264\" font-size=\"23\" text-anchor=\"start\" fill=\"#961720\" font-weight=\"700\">today, in the tenth week</text><path d=\"M470 306H1400\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/></svg>",
 "dxline": "<svg viewBox=\"0 0 1456 470\" role=\"img\" aria-label=\"Six pieces of the diagnosis and the day on which each could be seen, from Day −56 to Day 9\" font-family=\"Arial, Helvetica, sans-serif\"><path d=\"M328.5 404v9\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"328.5\" y=\"438\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">Day −56</text><path d=\"M528 404v9\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"528\" y=\"438\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">−42</text><path d=\"M727.5 404v9\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"727.5\" y=\"438\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">−28</text><path d=\"M927 404v9\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"927\" y=\"438\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">−14</text><path d=\"M1326 404v9\" stroke=\"#0F2B4C\" stroke-width=\"2\"/><text x=\"1326\" y=\"438\" font-size=\"20\" text-anchor=\"middle\" fill=\"#525C68\">14</text><path d=\"M1126.5 8V404\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/><text x=\"1126.5\" y=\"438\" font-size=\"21\" text-anchor=\"middle\" fill=\"#0F2B4C\" font-weight=\"700\">Day 0, the page</text><text x=\"272\" y=\"48\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Vision first</text><circle cx=\"328.5\" cy=\"40\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"348.5\" y=\"48\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">the scraped car</text><circle cx=\"556.5\" cy=\"40\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"576.5\" y=\"48\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">“could not find the light”</text><path d=\"M0 73H1440\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"272\" y=\"114\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Ribbon on diffusion</text><circle cx=\"627.8\" cy=\"106\" r=\"10\" fill=\"#B81D24\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"647.8\" y=\"114\" font-size=\"22\" text-anchor=\"start\" fill=\"#961720\" font-weight=\"700\">on the disc, not in the report</text><circle cx=\"1140.8\" cy=\"106\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"1160.8\" y=\"114\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">both sides and striatum</text><path d=\"M0 139H1440\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"272\" y=\"180\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Speed</text><circle cx=\"727.5\" cy=\"172\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"747.5\" y=\"180\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">21 of 30</text><circle cx=\"1126.5\" cy=\"172\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"1146.5\" y=\"180\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">7 of 30</text><path d=\"M0 205H1440\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"272\" y=\"246\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">Jerks</text><circle cx=\"784.5\" cy=\"238\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"804.5\" y=\"246\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">the soup spoon</text><circle cx=\"1126.5\" cy=\"238\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"1146.5\" y=\"246\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">at every clap</text><path d=\"M0 271H1440\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"272\" y=\"312\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">EEG</text><circle cx=\"1240.5\" cy=\"304\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"1260.5\" y=\"312\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">once a second</text><path d=\"M0 337H1440\" stroke=\"#C8C2B4\" stroke-width=\"1\"/><text x=\"272\" y=\"378\" font-size=\"23\" text-anchor=\"end\" fill=\"#0F2B4C\" font-weight=\"700\">RT-QuIC</text><circle cx=\"1254.8\" cy=\"370\" r=\"10\" fill=\"#0F2B4C\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"1274.8\" y=\"378\" font-size=\"22\" text-anchor=\"start\" fill=\"#1A1A1A\">positive</text><path d=\"M300 404H1440\" stroke=\"#0F2B4C\" stroke-width=\"2.5\"/></svg>"
},
refs: {
 "Zahn2000": {
  "pmid": "10618385",
  "doi": "10.1073/pnas.97.1.145",
  "au": [
   "Zahn R",
   "Liu A",
   "Lührs T"
  ],
  "n": 10,
  "title": "NMR solution structure of the human prion protein",
  "j": "Proc Natl Acad Sci U S A",
  "y": 2000,
  "v": "97",
  "i": "1",
  "p": "145-50"
 },
 "CDCcwd2026": {
  "url": "https://www.cdc.gov/chronic-wasting/about/index.html",
  "au": [
   "Centers for Disease Control and Prevention"
  ],
  "n": 1,
  "title": "About chronic wasting disease (CWD)",
  "j": "",
  "y": "2026"
 },
 "CJDF2026": {
  "url": "https://cjdfoundation.org",
  "au": [
   "Creutzfeldt-Jakob Disease Foundation"
  ],
  "n": 1,
  "title": "HelpLine and support groups for families",
  "j": "",
  "y": "2026"
 },
 "Kraus2021": {
  "pmid": "34433091",
  "doi": "10.1016/j.molcel.2021.08.011",
  "au": [
   "Kraus A",
   "Hoyt F",
   "Schwartz CL"
  ],
  "n": 10,
  "title": "High-resolution structure and strain comparison of infectious mammalian prions",
  "j": "Mol Cell",
  "y": 2021,
  "v": "81",
  "i": "21",
  "p": "4540-4551.e6"
 },
 "Brown1991": {
  "pmid": "1884185",
  "doi": "10.1093/brain/114.4.1903",
  "au": [
   "Brown P",
   "Rothwell JC",
   "Thompson PD"
  ],
  "n": 6,
  "title": "The hyperekplexias and their relationship to the normal startle reflex",
  "j": "Brain",
  "y": 1991,
  "v": "114 ( Pt 4)",
  "p": "1903-28"
 },
 "Baile2000": {
  "pmid": "10964998",
  "doi": "10.1634/theoncologist.5-4-302",
  "au": [
   "Baile WF",
   "Buckman R",
   "Lenzi R"
  ],
  "n": 6,
  "title": "SPIKES-A six-step protocol for delivering bad news: application to the patient with cancer",
  "j": "Oncologist",
  "y": 2000,
  "v": "5",
  "i": "4",
  "p": "302-11"
 }
} });
