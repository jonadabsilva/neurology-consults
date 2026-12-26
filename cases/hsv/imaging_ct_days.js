/* CT of Day −2 and Day 7, made from the head of the Day 0 CT (work/hsv/r1/ct_days.py, ct_d7b.py, ct_pics2.py). Fields: docs/VIEWER.md. The Day 0 study is in imaging_ct.js. */
CASEPACK({
 "id": "hsv",
 "studies": {
  "ctm2": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT Sunday",
   "when": "Day −2 · 19:20",
   "main": "ax",
   "first": "ct",
   "start": [
    0,
    -10,
    -18
   ],
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "hsv/ct_dm2",
     "plane": "ax",
     "needs": [
      "ct-head"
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
     "t": "Worth a second look",
     "s": "not in the report; compare both sides in a narrow window",
     "w": [
      -27,
      -2,
      -23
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
   "note": "Plain CT of the emergency department, shown as 2 mm slices.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: a faint left temporal and insular low density added."
  },
  "ct7": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT Day 7",
   "when": "Day 7 · 15:10",
   "main": "ax",
   "first": "ct",
   "start": [
    0,
    -10,
    -14
   ],
   "prior": "ct",
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "hsv/ct_d7",
     "plane": "ax",
     "needs": [
      "ct-head-3"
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
     "t": "Low density, left temporal lobe and insula",
     "s": "larger and darker than on Day 0",
     "w": [
      -34,
      -4,
      -20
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
     "t": "Midline moved 2 mm to her right",
     "s": "septum pellucidum, the thin wall between the ventricles",
     "w": [
      2.3,
      8,
      8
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
     "t": "Left sylvian fissure and sulci closed",
     "s": "compare with the right side",
     "w": [
      -46,
      6,
      -8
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
     "t": "Cisterns around the brainstem open",
     "s": "nothing is being squeezed",
     "w": [
      0,
      -22,
      -14
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "slab": 0,
     "normal": true
    }
   ],
   "note": "Plain CT, shown as 2 mm slices. “Compare” opens the scan of Day 0 beside it.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: left temporal and insular low density, swelling and midline shift added by simulation."
  }
 },
 "images": {
  "kday2_ct": {
   "src": "img/kday2_ct.webp",
   "cap": "Plain CT of Sunday evening, level of the temporal lobes. a, Usual brain window: read as normal for age. b, Narrow window (35/35): the left temporal lobe, on the right of the picture, is a little darker than its twin.",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "Plain CT of Sunday evening. Level of the temporal lobes in the usual window (a) and in a narrow one (b)."
   }
  },
  "kday7_ct": {
   "src": "img/kday7_ct.webp",
   "cap": "Plain CT of Day 0 (a, c) and Day 7 (b, d), the same levels. a, b, Narrow window: the low density of the left temporal lobe has grown and darkened (arrows). c, d, Usual window: the left ventricle is narrower, and the midline has moved 2 mm to her right (arrow).",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching; swelling simulated."
  },
  "ctm2_temp": {
   "src": "img/ctm2_temp.webp",
   "cap": "Plain CT, Day −2, temporal lobes, brain window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ctm2_temp_narrow": {
   "src": "img/ctm2_temp_narrow.webp",
   "cap": "Plain CT, Day −2, same slice, narrow window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  },
  "ct7_temp_narrow": {
   "src": "img/ct7_temp_narrow.webp",
   "cap": "Plain CT, Day 7, temporal lobes, narrow window",
   "credit": "Plain CT, paired CT-MRI dataset (CC BY 4.0), modified for teaching."
  }
 },
 "credits": [
  "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>: left temporal and insular low density of Day −2, Day 0 and Day 7 added, with the swelling and the midline shift of Day 7 simulated."
 ]
});
