/* Charts of the case (work/cvst/charts.mjs writes this file: published numbers, intervals of counts computed there), four references for the figures, and the MR venograms as slide pictures. */
CASEPACK({ id: "cvst", charts: {
 "needle": {
  "kind": "bars",
  "unit": "",
  "max": 6,
  "title": "Per 1,000 women",
  "xlab": "per 1,000 women",
  "rows": [
   {
    "name": "Headache after a dural puncture",
    "v": 3.12,
    "lo": 1.9,
    "hi": 5.1,
    "text": "3.1, or 1 in 320",
    "hl": true
   },
   {
    "name": "No such headache",
    "v": 0.16,
    "lo": 0.14,
    "hi": 0.19,
    "text": "0.16, or 1 in 6,250",
    "color": "grey"
   }
  ]
 },
 "toact": {
  "kind": "bars",
  "unit": "%",
  "max": 100,
  "title": "Twelve months after randomization",
  "xlab": "Percent of 67 people",
  "rows": [
   {
    "name": "Well, with the catheter",
    "v": 66.7,
    "lo": 49.6,
    "hi": 80.2,
    "text": "67% (22 of 33)",
    "color": "blue"
   },
   {
    "name": "Well, without it",
    "v": 67.6,
    "lo": 50.8,
    "hi": 80.9,
    "text": "68% (23 of 34)",
    "color": "grey"
   },
   {
    "name": "Died, with the catheter",
    "v": 12.1,
    "lo": 4.8,
    "hi": 27.3,
    "text": "12% (4 of 33)",
    "hl": true
   },
   {
    "name": "Died, without it",
    "v": 2.9,
    "lo": 0.5,
    "hi": 14.9,
    "text": "3% (1 of 34)",
    "color": "grey"
   }
  ]
 },
 "pill": {
  "kind": "forest",
  "log": true,
  "ticks": [
   0.25,
   0.5,
   1,
   2,
   5,
   10
  ],
  "ref": 1,
  "favL": "fewer clots",
  "favR": "more clots",
  "title": "Risk of a clot against women without hormones",
  "xlab": "Odds ratio (first row) or relative risk, log scale",
  "rows": [
   {
    "name": "Combined pill: brain’s veins",
    "v": 7.59,
    "lo": 3.82,
    "hi": 15.09,
    "text": "7.6 (3.8 to 15.1)",
    "hl": true
   },
   {
    "name": "Injection: any vein",
    "v": 2.67,
    "lo": 1.29,
    "hi": 5.53,
    "text": "2.7 (1.3 to 5.5)"
   },
   {
    "name": "Progestin tablet: any vein",
    "v": 0.9,
    "lo": 0.57,
    "hi": 1.45,
    "text": "0.9 (0.6 to 1.5)"
   },
   {
    "name": "Hormone coil: any vein",
    "v": 0.61,
    "lo": 0.24,
    "hi": 1.53,
    "text": "0.6 (0.2 to 1.5)"
   }
  ]
 },
 "doac": {
  "kind": "forest",
  "log": true,
  "ticks": [
   0.2,
   0.5,
   1,
   2,
   5,
   10
  ],
  "ref": 1,
  "favL": "newer tablet better",
  "favR": "warfarin better",
  "title": "Newer tablets against warfarin",
  "xlab": "Ratio with 95% interval, log scale",
  "rows": [
   {
    "name": "Clot again: 6 trials, 428 people",
    "v": 3.14,
    "lo": 0.95,
    "hi": 10.37,
    "text": "3.14 (0.95 to 10.37)",
    "hl": true
   },
   {
    "name": "Clot again: ACTION-CVT, 845",
    "v": 0.94,
    "lo": 0.51,
    "hi": 1.73,
    "text": "0.94 (0.51 to 1.73)"
   },
   {
    "name": "Clot again: 31 studies",
    "v": 0.84,
    "lo": 0.71,
    "hi": 0.99,
    "text": "0.84 (0.71 to 0.99)"
   },
   {
    "name": "Clot or major bleed: DOAC-CVT, 619",
    "v": 0.99,
    "lo": 0.37,
    "hi": 3.38,
    "text": "0.99 (0.37 to 3.38)"
   },
   {
    "name": "Bleed in the head: 6 trials",
    "v": 1.37,
    "lo": 0.31,
    "hi": 6.16,
    "text": "1.37 (0.31 to 6.16)",
    "color": "slate"
   },
   {
    "name": "Bleed in the head: 31 studies",
    "v": 0.67,
    "lo": 0.5,
    "hi": 0.89,
    "text": "0.67 (0.50 to 0.89)",
    "color": "slate"
   },
   {
    "name": "Major bleed: ACTION-CVT",
    "v": 0.35,
    "lo": 0.15,
    "hi": 0.82,
    "text": "0.35 (0.15 to 0.82)",
    "color": "slate"
   }
  ]
 },
 "outcome0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1456 296\" role=\"img\" aria-label=\"Five rows, from no symptoms to died\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"23\" fill=\"#1A1A1A\"><path d=\"M0 58H1456\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"38\">No symptoms</text><path d=\"M0 116H1456\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"96\">Symptoms, no disability</text><path d=\"M0 174H1456\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"154\">Slight disability</text><path d=\"M0 232H1456\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"212\">Need help</text><path d=\"M0 290H1456\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"270\">Died</text></svg>",
 "outcome": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1456 296\" role=\"img\" aria-label=\"Of 100 people 57 had no symptoms, 22 had symptoms without disability, 8 had slight disability, 5 needed help and 8 had died\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"23\" fill=\"#1A1A1A\"><circle cx=\"337.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M330.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"355.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M348.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"374.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M367.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"392.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M385.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"411.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M404.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"430.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M423.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"448.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M441.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"467.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M460.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"485.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M478.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"504.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M497.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"523.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M516.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"541.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M534.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"560.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M553.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"578.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M571.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"597.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M590.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"616.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M609.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"634.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M627.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"653.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M646.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"671.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M664.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"690.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M683.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"709.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M702.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"727.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M720.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"746.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M739.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"764.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M757.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"783.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M776.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"802.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M795.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"820.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M813.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"839.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M832.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"857.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M850.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"876.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M869.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"895.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M888.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"913.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M906.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"932.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M925.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"950.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M943.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"969.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M962.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"988.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M981.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1006.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M999.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1025.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1018.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1043.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1036.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1062.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1055.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1081.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1074.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1099.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1092.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1118.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1111.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1136.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1129.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1155.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1148.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1174.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1167.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1192.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1185.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1211.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1204.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1229.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1222.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1248.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1241.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1267.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1260.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1285.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1278.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1304.2\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1297.2 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1322.8\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1315.8 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1341.4\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1334.4 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1360.0\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1353.0 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><circle cx=\"1378.6\" cy=\"16\" r=\"5\" fill=\"#0072B2\"/><path d=\"M1371.6 29a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#0072B2\"/><text x=\"1400.2\" y=\"38\" font-weight=\"700\" fill=\"#0F2B4C\">57</text><circle cx=\"337.0\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M330.0 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"355.6\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M348.6 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"374.2\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M367.2 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"392.8\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M385.8 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"411.4\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M404.4 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"430.0\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M423.0 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"448.6\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M441.6 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"467.2\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M460.2 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"485.8\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M478.8 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"504.4\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M497.4 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"523.0\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M516.0 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"541.6\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M534.6 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"560.2\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M553.2 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"578.8\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M571.8 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"597.4\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M590.4 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"616.0\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M609.0 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"634.6\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M627.6 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"653.2\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M646.2 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"671.8\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M664.8 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"690.4\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M683.4 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"709.0\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M702.0 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><circle cx=\"727.6\" cy=\"74\" r=\"5\" fill=\"#4BA1D4\"/><path d=\"M720.6 87a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#4BA1D4\"/><text x=\"749.2\" y=\"96\" font-weight=\"700\" fill=\"#0F2B4C\">22</text><circle cx=\"337.0\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M330.0 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"355.6\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M348.6 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"374.2\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M367.2 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"392.8\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M385.8 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"411.4\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M404.4 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"430.0\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M423.0 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"448.6\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M441.6 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><circle cx=\"467.2\" cy=\"132\" r=\"5\" fill=\"#8A99A8\"/><path d=\"M460.2 145a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#8A99A8\"/><text x=\"488.8\" y=\"154\" font-weight=\"700\" fill=\"#0F2B4C\">8</text><circle cx=\"337.0\" cy=\"190\" r=\"5\" fill=\"#3B5B7C\"/><path d=\"M330.0 203a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#3B5B7C\"/><circle cx=\"355.6\" cy=\"190\" r=\"5\" fill=\"#3B5B7C\"/><path d=\"M348.6 203a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#3B5B7C\"/><circle cx=\"374.2\" cy=\"190\" r=\"5\" fill=\"#3B5B7C\"/><path d=\"M367.2 203a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#3B5B7C\"/><circle cx=\"392.8\" cy=\"190\" r=\"5\" fill=\"#3B5B7C\"/><path d=\"M385.8 203a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#3B5B7C\"/><circle cx=\"411.4\" cy=\"190\" r=\"5\" fill=\"#3B5B7C\"/><path d=\"M404.4 203a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#3B5B7C\"/><text x=\"433.0\" y=\"212\" font-weight=\"700\" fill=\"#0F2B4C\">5</text><circle cx=\"337.0\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M330.0 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"355.6\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M348.6 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"374.2\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M367.2 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"392.8\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M385.8 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"411.4\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M404.4 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"430.0\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M423.0 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"448.6\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M441.6 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><circle cx=\"467.2\" cy=\"248\" r=\"5\" fill=\"#B81D24\"/><path d=\"M460.2 261a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v9h-3v12h-8v-12h-3z\" fill=\"#B81D24\"/><text x=\"488.8\" y=\"270\" font-weight=\"700\" fill=\"#B81D24\">8</text></svg>",
 "milk": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 860 430\" role=\"img\" aria-label=\"Share of the mother’s dose that reaches the child, for six drugs, with a line at 10 percent\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"21\" fill=\"#1A1A1A\"><path d=\"M485 30V370\" stroke=\"#525C68\" stroke-width=\"1.8\" stroke-dasharray=\"7 6\"/><text x=\"485\" y=\"20\" text-anchor=\"middle\" fill=\"#525C68\">10%: the usual limit</text><path d=\"M0 89H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"69\" font-weight=\"700\" fill=\"#0F2B4C\">Warfarin</text><circle cx=\"230.0\" cy=\"62\" r=\"9\" fill=\"#F5F2EB\" stroke=\"#0F2B4C\" stroke-width=\"3\"/><text x=\"860\" y=\"69\" text-anchor=\"end\">none found</text><path d=\"M0 143H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"123\" font-weight=\"400\" fill=\"#1A1A1A\">Dabigatran</text><circle cx=\"230.1\" cy=\"116\" r=\"9\" fill=\"#8A99A8\" stroke=\"#8A99A8\" stroke-width=\"3\"/><text x=\"860\" y=\"123\" text-anchor=\"end\">0.0035%</text><path d=\"M0 197H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"177\" font-weight=\"400\" fill=\"#1A1A1A\">Rivaroxaban</text><rect x=\"250.9\" y=\"160\" width=\"65.5\" height=\"20\" fill=\"#8A99A8\"/><text x=\"860\" y=\"177\" text-anchor=\"end\">0.8 to 3.4%</text><path d=\"M0 251H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"231\" font-weight=\"400\" fill=\"#1A1A1A\">Edoxaban</text><circle cx=\"328.2\" cy=\"224\" r=\"9\" fill=\"#8A99A8\" stroke=\"#8A99A8\" stroke-width=\"3\"/><text x=\"860\" y=\"231\" text-anchor=\"end\">3.9%</text><path d=\"M0 305H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"285\" font-weight=\"700\" fill=\"#B81D24\">Apixaban</text><rect x=\"556.4\" y=\"268\" width=\"132.6\" height=\"20\" fill=\"#B81D24\"/><text x=\"860\" y=\"285\" text-anchor=\"end\">12.8 to 18%</text><path d=\"M0 359H860\" stroke=\"#C8C2B4\" stroke-width=\"1.2\"/><text x=\"0\" y=\"339\" font-weight=\"700\" fill=\"#0072B2\">Levetiracetam</text><rect x=\"502.9\" y=\"322\" width=\"158.1\" height=\"20\" fill=\"#0072B2\"/><text x=\"860\" y=\"339\" text-anchor=\"end\">13.8% ± 3.1</text><path d=\"M230 372H740\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><path d=\"M230 372v7\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><text x=\"230\" y=\"402\" text-anchor=\"middle\" fill=\"#525C68\">0%</text><path d=\"M357.5 372v7\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><text x=\"357.5\" y=\"402\" text-anchor=\"middle\" fill=\"#525C68\">5%</text><path d=\"M485 372v7\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><text x=\"485\" y=\"402\" text-anchor=\"middle\" fill=\"#525C68\">10%</text><path d=\"M612.5 372v7\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><text x=\"612.5\" y=\"402\" text-anchor=\"middle\" fill=\"#525C68\">15%</text><path d=\"M740 372v7\" stroke=\"#1A1A1A\" stroke-width=\"1.5\"/><text x=\"740\" y=\"402\" text-anchor=\"middle\" fill=\"#525C68\">20%</text></svg>"
},
images: {
 "mrv_normal_lateral": {
  "src": "img/mrv_normal_lateral.webp",
  "cap": "MR venogram of a healthy woman, from the side"
 },
 "mrv_lateral": {
  "src": "img/mrv_lateral.webp",
  "cap": "MR venogram of this patient, from the side"
 },
 "mrv_normal_front": {
  "src": "img/mrv_normal_front.webp",
  "cap": "MR venogram of a healthy woman, from the front"
 },
 "mrv_front": {
  "src": "img/mrv_front.webp",
  "cap": "MR venogram of this patient, from the front"
 }
},
refs: {
 "Roux2020": {
  "pmid": "32857862",
  "doi": "10.1113/JP280156",
  "au": [
   "Roux FE",
   "Niare M",
   "Charni S"
  ],
  "n": 5,
  "title": "Functional architecture of the motor homunculus detected by electrostimulation",
  "j": "J Physiol",
  "y": 2020,
  "v": "598",
  "i": "23",
  "p": "5487-5504"
 },
 "Wang2017": {
  "pmid": "28733615",
  "doi": "10.1038/s41598-017-06580-7",
  "au": [
   "Wang M",
   "Shen LQ",
   "Boland MV"
  ],
  "n": 8,
  "title": "Impact of natural blind spot location on perimetry",
  "j": "Sci Rep",
  "y": 2017,
  "v": "7",
  "i": "1",
  "p": "6143"
 },
 "Alper2004": {
  "pmid": "15273441",
  "doi": "10.1159/000079960",
  "au": [
   "Alper F",
   "Kantarci M",
   "Dane S"
  ],
  "n": 6,
  "title": "Importance of anatomical asymmetries of transverse sinuses: an MR venographic study",
  "j": "Cerebrovasc Dis",
  "y": 2004,
  "v": "18",
  "i": "3",
  "p": "236-9"
 },
 "Orme1977": {
  "pmid": "871666",
  "pmc": "PMC1607348",
  "doi": "10.1136/bmj.1.6076.1564",
  "au": [
   "Orme ML",
   "Lewis PJ",
   "de Swiet M"
  ],
  "n": 7,
  "title": "May mothers given warfarin breast-feed their infants?",
  "j": "Br Med J",
  "y": 1977,
  "v": "1",
  "i": "6076",
  "p": "1564-5"
 }
} });
