/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_status.md */
CASEPACK({
 "id": "status",
 "studies": {
  "ct": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "when": "Day 0 · 07:55",
   "main": "ax",
   "first": "ct",
   "start": [
    -46,
    -32,
    11
   ],
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "status/ct_head",
     "plane": "ax",
     "needs": [
      "ct-head",
      "ct-head-wwo",
      "ct-head-w"
     ],
     "presets": [
      {
       "n": "Brain",
       "win": [
        40,
        80
       ]
      },
      {
       "n": "Narrow",
       "win": [
        35,
        35
       ]
      },
      {
       "n": "Subdural",
       "win": [
        75,
        215
       ]
      },
      {
       "n": "Bone",
       "win": [
        600,
        2800
       ]
      }
     ]
    }
   ],
   "findings": [
    {
     "t": "Old infarct, left temporal and parietal lobe",
     "s": "fluid density (10 HU), sharp edges, about 85 mL; no swelling, no blood",
     "w": [
      -46.0,
      -32.0,
      11.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "slab": 0
    },
    {
     "t": "Back of the left lateral ventricle slightly wide",
     "s": "pulled toward the old infarct (loss of tissue)",
     "w": [
      -26.0,
      -44.0,
      11.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "slab": 0
    }
   ],
   "note": "Plain CT, thin-section acquisition shown as 2 mm slices.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: the old infarct of the MRI patient (Aphasia Recovery Cohort, CC0) drawn in."
  }
 },
 "images": {
  "k_ct": {
   "src": "img/k_ct.webp",
   "cap": "Plain CT on arrival. a to c, An old infarct in the left temporal and parietal lobes: a cavity of fluid density with sharp edges (arrow), and a slightly wide back of the left lateral ventricle. Nothing swells, nothing bleeds. d, Coronal reformat. A plain CT does not show what a seizure is doing to the cortex around it.",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "Plain CT on arrival: three axial levels (a to c) and a coronal reformat (d)."
   }
  },
  "ct_scar": {
   "src": "img/ct_scar.webp",
   "cap": "Plain CT at the level of the atria",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_scar_low": {
   "src": "img/ct_scar_low.webp",
   "cap": "Plain CT, temporal lobe",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_scar_high": {
   "src": "img/ct_scar_high.webp",
   "cap": "Plain CT, parietal lobe",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_scar_cor": {
   "src": "img/ct_scar_cor.webp",
   "cap": "Plain CT, coronal reformat",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  }
 },
 "credits": [
  "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: the old infarct of the MRI patient (Aphasia Recovery Cohort, CC0) drawn in."
 ]
});
