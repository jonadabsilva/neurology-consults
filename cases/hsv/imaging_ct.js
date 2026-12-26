/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_hsv.md */
CASEPACK({
 "id": "hsv",
 "studies": {
  "ct": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT Day 0",
   "when": "Day 0 · 15:20",
   "main": "ax",
   "first": "ct",
   "prior": "ctm2",
   "start": [
    0,
    -10,
    -23
   ],
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "hsv/ct_head",
     "plane": "ax",
     "needs": [
      "ct-head-2",
      "ct-head-w",
      "ct-head-wwo"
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
     "t": "Low density, left anteromedial temporal lobe",
     "s": "cortex about 6 HU low, gray-white border lost",
     "w": [
      -27.0,
      -2.0,
      -23.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      35,
      35
     ],
     "slab": 0
    },
    {
     "t": "Left anterior insula low",
     "s": "the ribbon fades into the white matter",
     "w": [
      -36.0,
      5.0,
      -8.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      35,
      35
     ],
     "slab": 0
    },
    {
     "t": "Left temporal sulci effaced",
     "s": "compare with the right side",
     "w": [
      -44.0,
      2.0,
      -24.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      35,
      35
     ],
     "slab": 0
    }
   ],
   "note": "Plain CT, thin-section acquisition shown as 2 mm slices. Try the narrow window.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: left temporal and insular low density and sulcal effacement added."
  }
 },
 "images": {
  "k_ct": {
   "src": "img/k_ct.webp",
   "cap": "Plain CT of Day 0. a, Brain window: the left medial temporal lobe (arrow) is only a little darker than the right. b, The same slice in a narrow window (35/35): the low density and the lost gray-white border are clear. c, It reaches the anterior insula. d, Coronal reformat.",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "Plain CT of Tuesday afternoon. Temporal lobes in two windows (a, b), insula (c), coronal (d)."
   }
  },
  "ct_temp": {
   "src": "img/ct_temp.webp",
   "cap": "Plain CT, temporal lobes, brain window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_temp_narrow": {
   "src": "img/ct_temp_narrow.webp",
   "cap": "Plain CT, same slice, narrow window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_ins_narrow": {
   "src": "img/ct_ins_narrow.webp",
   "cap": "Plain CT, insula, narrow window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct_cor_narrow": {
   "src": "img/ct_cor_narrow.webp",
   "cap": "Plain CT, coronal reformat, narrow window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  }
 },
 "credits": [
  "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: left temporal and insular low density and sulcal effacement added."
 ]
});
