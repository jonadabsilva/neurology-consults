/* Charts of the case "Before the operation": published numbers only, drawn by the engine. Sources and intervals: dossiers/park.md section 11 and the abstracts (work/park/newrefs.json for the added papers). */
CASEPACK({ id: "park", charts: {
  /* Fox 2025, table 1: mean share in autopsy-proven Parkinson disease, thin line = lowest and highest study */
  rare: { kind: "bars", unit: "%", max: 60, rows: [
    { name: "No tremor at rest", v: 32, lo: 9, hi: 57, text: "32%  (675 people)" },
    { name: "Both sides alike", v: 17.6, lo: 0, hi: 28, text: "18%" },
    { name: "Slow or short looks up or down", v: 6.8, text: "7%  (146)" },
    { name: "Repeated falls within three years", v: 3.8, lo: 0, hi: 7.7, text: "4%  (124)" },
    { name: "No answer to high-dose levodopa", v: 1.7, lo: 0, hi: 2.7, text: "2%  (247)" }
  ] },
  /* Quattrone 2008: medians; Arthur from his own scan */
  mrpi: { kind: "bars", unit: "", max: 30, rows: [
    { name: "Arthur", v: 26, text: "26", hl: true },
    { name: "Progressive supranuclear palsy", v: 19.42, text: "19.4  (33 people)" },
    { name: "Parkinson disease", v: 9.40, text: "9.4  (108)" },
    { name: "Healthy people", v: 9.21, text: "9.2  (50)" },
    { name: "Multiple system atrophy", v: 6.53, text: "6.5  (19)" }
  ] },
  /* Kaasinen 2019: Hedges g, dopamine transporter uptake */
  dat: { kind: "forest", w: 980, ref: 0, favL: "lower in progressive supranuclear palsy", favR: "higher", xlab: "Difference in uptake, Hedges g (95% CI)", rows: [
    { name: "Caudate, against Parkinson disease", v: -1.08, lo: -1.52, hi: -0.64, text: "−1.08 (−1.52 to −0.64)" },
    { name: "Putamen, against Parkinson disease", v: -0.86, lo: -1.50, hi: -0.21, text: "−0.86 (−1.50 to −0.21)" },
    { name: "Striatum, against multiple system atrophy", v: -0.70, lo: -1.21, hi: -0.19, text: "−0.70 (−1.21 to −0.19)" }
  ] },
  /* Siderowf 2023: share with a positive spinal fluid assay */
  seed: { kind: "bars", unit: "%", max: 110, rows: [
    { name: "Parkinson disease, smell lost", v: 98.6, lo: 96.4, hi: 99.4, text: "98.6%" },
    { name: "Parkinson disease, all", v: 87.7, lo: 84.9, hi: 90.5, text: "87.7%" },
    { name: "Parkinson disease, can still smell", v: 78.3, lo: 69.8, hi: 86.7, text: "78.3%", hl: true },
    { name: "Parkinson disease, LRRK2 gene", v: 67.5, lo: 59.2, hi: 75.8, text: "67.5%" },
    { name: "Healthy people", v: 3.7, lo: 0.8, hi: 6.6, text: "3.7%" }
  ] },
  /* Fox 2025: no observable response to high-dose levodopa, by diagnosis at autopsy */
  levo: { kind: "bars", unit: "%", max: 100, rows: [
    { name: "Parkinson disease", v: 1.7, lo: 0, hi: 2.7, text: "2%  (247 people)" },
    { name: "Multiple system atrophy", v: 29, lo: 27, hi: 31.2, text: "29%  (27)" },
    { name: "Progressive supranuclear palsy", v: 75, text: "75%  (16)", hl: true }
  ] },
  /* Nath 2003: 187 people, hazard ratios for earlier death */
  hazard: { kind: "forest", log: true, ref: 1, ticks: [1, 2, 5, 10, 20], favL: "", favR: "shorter survival", xlab: "Hazard ratio (95% CI)", rows: [
    { name: "Falls, first year", v: 3.28, lo: 1.17, hi: 9.13, text: "3.28 (1.17 to 9.13)", hl: true },
    { name: "Swallowing, two years", v: 3.91, lo: 1.39, hi: 11.0, text: "3.91 (1.39 to 11.0)" },
    { name: "Double vision, first year", v: 4.23, lo: 1.23, hi: 14.6, text: "4.23 (1.23 to 14.6)" },
    { name: "Speech, first year", v: 4.74, lo: 1.10, hi: 20.4, text: "4.74 (1.10 to 20.4)" }
  ] },
  /* Dam 2021, Boxer 2014: change on the PSP Rating Scale over a year; Golbe 2007: the untreated course */
  trials: { kind: "bars", unit: "", max: 14, rows: [
    { name: "Gosuranemab, against tau", v: 10.4, text: "10.4" }, { name: "Placebo", v: 10.6, text: "10.6", color: "grey" },
    { name: "Davunetide", v: 11.8, text: "11.8" }, { name: "Placebo ", v: 11.8, text: "11.8", color: "grey" },
    { name: "Natural course, 162 people", v: 11.3, text: "11.3 a year", color: "slate" }
  ] },
  /* Ruttle 2026: 72 people with atypical parkinsonism, survival from the start of swallowing trouble */
  tube: { kind: "bars", unit: "", max: 60, rows: [
    { name: "With a tube", v: 48.8, text: "48.8 months (44.8 to not reached)" },
    { name: "Without", v: 17.4, text: "17.4 months (14.0 to 24.9)", color: "grey" }
  ] }
} });
