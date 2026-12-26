/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_vertigo.md */
CASEPACK({
 "id": "vertigo",
 "studies": {
  "ct0": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "when": "Day 0 · 18:00",
   "main": "ax",
   "first": "ct0",
   "series": [
    {
     "k": "ct0",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "vertigo/ct0_head",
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
       "n": "Posterior fossa",
       "win": [
        36,
        40
       ]
      },
      {
       "n": "Fluid spaces",
       "win": [
        36,
        60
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
   "findings": [],
   "note": "Plain CT, thin axial source images.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: calcified vertebral plaques.",
   "start": [
    -12,
    -45,
    -36
   ]
  },
  "cta": {
   "title": "CT ANGIOGRAPHY, HEAD",
   "short": "CTA",
   "when": "Day 0 · 19:40",
   "main": "ax",
   "first": "cta",
   "series": [
    {
     "k": "cta",
     "label": "AX CTA",
     "sub": "0.4 mm",
     "vol": "vertigo/cta_head",
     "plane": "ax",
     "needs": [
      "cta-head",
      "cta-hn",
      "cta-ctp"
     ],
     "win": [
      200,
      600
     ],
     "rot": {
      "vol": "vertigo/cta_rot",
      "win": [
       210,
       340
      ],
      "step": 10
     }
    },
    {
     "k": "mip",
     "label": "CTA, 12 mm slab",
     "sub": "maximum intensity",
     "vol": "vertigo/cta_head",
     "plane": "ax",
     "needs": [
      "cta-head",
      "cta-hn",
      "cta-ctp"
     ],
     "win": [
      200,
      600
     ],
     "slab": {
      "mode": "mip",
      "mm": 12
     }
    }
   ],
   "findings": [
    {
     "t": "Left vertebral artery stops",
     "s": "V4 segment, at the origin of the posterior inferior cerebellar artery",
     "w": [
      -14.2,
      -35.0,
      -48.7
     ],
     "series": "cta",
     "plane": "ax",
     "win": [
      250,
      700
     ],
     "slab": 6
    },
    {
     "t": "Right vertebral artery narrowed",
     "s": "about 50%, short, with a small calcium spot",
     "w": [
      4.3,
      -34.1,
      -49.5
     ],
     "series": "cta",
     "plane": "ax",
     "win": [
      250,
      700
     ],
     "slab": 4
    },
    {
     "t": "No left posterior inferior cerebellar artery",
     "s": "it should leave the left vertebral artery here",
     "w": [
      -17.5,
      -42.0,
      -46.5
     ],
     "series": "cta",
     "plane": "cor",
     "win": [
      250,
      600
     ],
     "slab": 8
    }
   ],
   "note": "Head only: the neck and the aortic arch are not on these images. Bone is removed in the rotating view.",
   "credit": "CTA: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: left V4 occluded, right V4 narrowed, bone removed in the rotating view.",
   "start": [
    -14,
    -35,
    -49
   ]
  },
  "ct2": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "when": "Day 2 · 20:18",
   "main": "ax",
   "first": "ct2",
   "series": [
    {
     "k": "ct2",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "vertigo/ct2_head",
     "plane": "ax",
     "needs": [
      "ct-evening"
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
       "n": "Posterior fossa",
       "win": [
        36,
        40
       ]
      },
      {
       "n": "Fluid spaces",
       "win": [
        36,
        60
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
     "t": "Swollen low density, left inferior cerebellum",
     "s": "5.4 x 4.5 x 4.8 cm, 37 mL · 21 HU, normal side 31 HU",
     "w": [
      -15.8,
      -60.5,
      -36.5
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      36,
      40
     ],
     "slab": 0
    },
    {
     "t": "Fourth ventricle closed to a slit",
     "s": "1.5 mm; it was 8 mm at hour 10",
     "w": [
      -1.3,
      -41.5,
      -29.9
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      36,
      40
     ]
    },
    {
     "t": "Third ventricle wide",
     "s": "12 mm; 5 mm at hour 10",
     "w": [
      0.0,
      -8.0,
      -13.1
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      36,
      60
     ]
    },
    {
     "t": "Right temporal horn wide",
     "s": "10 mm; 5 mm at hour 10",
     "w": [
      32.0,
      -13.0,
      -20.4
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      36,
      60
     ]
    },
    {
     "t": "Left temporal horn wide",
     "s": "9 mm; 3 mm at hour 10",
     "w": [
      -27.0,
      -13.5,
      -14.8
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      36,
      60
     ]
    },
    {
     "t": "Left tonsil in the foramen magnum",
     "s": "reaches the lower edge of the scan",
     "w": [
      -8.0,
      -50.0,
      -54.4
     ],
     "series": "ct2",
     "plane": "sag",
     "win": [
      36,
      60
     ]
    }
   ],
   "note": "Plain CT, thin axial source images.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: infarct, swelling and hydrocephalus simulated.",
   "start": [
    -16,
    -60,
    -36
   ]
  }
 },
 "images": {
  "k_ct0": {
   "src": "img/k_ct0.webp",
   "cap": "Plain CT at hour 10, reported normal. a, Posterior fossa: no low density, fourth ventricle open. b, Temporal horns slim. c, Basal ganglia and front horns. d, Midline, side view. A normal CT this early does not exclude an infarct here.",
   "credit": "CT and CT angiogram of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT at hour 10: posterior fossa (a), temporal lobes (b), basal ganglia (c), midline (d)."
   }
  },
  "k_cta": {
   "src": "img/k_cta.webp",
   "cap": "CT angiogram. a, b, Axial and coronal slabs at the skull base: the left vertebral artery stops at a calcified plaque (arrow); the right one is narrowed (other arrow). c, Back circulation with the bone removed: the basilar artery fills from the right side. d, Circle of Willis: the front circulation is open.",
   "credit": "CT and CT angiogram of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT angiogram: skull base, axial (a) and coronal (b); back circulation from the front (c); circle of Willis (d)."
   }
  },
  "k_ct2": {
   "src": "img/k_ct2.webp",
   "cap": "Plain CT at hour 60. a, Swollen low density in the left lower cerebellum, 37 mL. b, The fourth ventricle is a slit. c, The third ventricle and both temporal horns are wide: fluid backs up. d, The left tonsil is down in the foramen magnum.",
   "credit": "CT and CT angiogram of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT at hour 60: posterior fossa (a, b), temporal lobes (c), side view through the left tonsil (d)."
   }
  },
  "k_ct_compare": {
   "src": "img/k_ct_compare.webp",
   "cap": "The same head at hour 10 (a, b) and hour 60 (c, d). The new low density in the left cerebellum (arrow) and the wide third ventricle and temporal horns (arrows).",
   "credit": "CT and CT angiogram of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT at hour 10 (a, b) and hour 60 (c, d)."
   }
  }
 },
 "credits": [
  "CT and CT angiogram: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>. The infarct shape comes from a second ISLES case (ISLES 2022, see the MRI credit)."
 ]
});
