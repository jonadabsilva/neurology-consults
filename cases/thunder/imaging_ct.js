/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_thunder.md */
CASEPACK({
 "id": "thunder",
 "studies": {
  "ct": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "when": "Day 2 · 10:50",
   "main": "ax",
   "first": "ct",
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "thunder/ct_head",
     "plane": "ax",
     "needs": [
      "ct-head",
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
        38,
        40
       ]
      },
      {
       "n": "Blood",
       "win": [
        60,
        130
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
   "note": "Real plain CT of another person, lightly changed for teaching; the credits slide says how.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  },
  "cta": {
   "title": "CT ANGIOGRAPHY, HEAD",
   "short": "CTA",
   "when": "Day 2 · 12:14",
   "main": "ax",
   "first": "cta",
   "series": [
    {
     "k": "cta",
     "label": "AX CTA",
     "sub": "0.4 mm slices",
     "vol": "thunder/cta_head",
     "plane": "ax",
     "needs": [
      "cta-hn",
      "cta-head"
     ],
     "win": [
      200,
      600
     ],
     "pair": "cow",
     "rot": {
      "vol": "thunder/cta_rot",
      "win": [
       205,
       330
      ],
      "step": 5
     },
     "slab": {
      "mode": "off",
      "mm": 10
     }
    },
    {
     "k": "cow",
     "label": "Close view, circle of Willis",
     "sub": "0.3 mm, small field",
     "vol": "thunder/cta_cow",
     "plane": "ax",
     "needs": [
      "cta-hn",
      "cta-head"
     ],
     "win": [
      250,
      600
     ],
     "pair": "cta",
     "slab": {
      "mode": "off",
      "mm": 10
     }
    },
    {
     "k": "mip",
     "label": "CTA, 20 mm slab",
     "sub": "maximum intensity",
     "vol": "thunder/cta_head",
     "plane": "ax",
     "needs": [
      "cta-hn",
      "cta-head"
     ],
     "win": [
      230,
      500
     ],
     "slab": {
      "mode": "mip",
      "mm": 20
     }
    },
    {
     "k": "r3d",
     "label": "3D view, turning",
     "sub": "shaded surface, bone removed",
     "kind": "stack",
     "src": "img/rot3d/a_{n}.webp",
     "n": 72,
     "pad": 2,
     "from": 1,
     "fps": 14,
     "hold": 0,
     "mm": 0.0633,
     "needs": [
      "cta-hn",
      "cta-head"
     ]
    }
   ],
   "findings": [
    {
     "t": "Saccular aneurysm of the right internal carotid artery",
     "s": "7 mm long, 6 mm wide, neck 4 mm, at the origin of the posterior communicating artery",
     "w": [
      10.5,
      -0.0,
      -23.7
     ],
     "series": "cow",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 4,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Bleb on the back wall of the sac",
     "s": "1.5 mm",
     "w": [
      12.7,
      0.0,
      -26.4
     ],
     "series": "cow",
     "plane": "sag",
     "win": [
      250,
      600
     ],
     "r": 1.6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Right posterior communicating artery, open",
     "s": "leaves beside the neck",
     "w": [
      4.9,
      -4.0,
      -21.5
     ],
     "series": "cow",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 2,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "The right third nerve passes here",
     "s": "not visible on CT; the sac lies on its path",
     "w": [
      13.2,
      -4.6,
      -26.6
     ],
     "series": "cow",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 3,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "The same aneurysm in the turning view",
     "s": "seen from her right side",
     "series": "r3d",
     "plane": "st",
     "frame": 54,
     "xy": [
      630.9,
      687.3
     ],
     "r": 46
    }
   ],
   "note": "Real CT angiogram of another person, changed for teaching; the credits slide says how. Head only: the neck was read from the report.",
   "credit": "CTA: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  },
  "ct2": {
   "title": "CT HEAD WITHOUT CONTRAST, DAY 9",
   "short": "CT day 9",
   "when": "Day 9 · 06:20",
   "main": "ax",
   "first": "ct2",
   "prior": "ct",
   "series": [
    {
     "k": "ct2",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "thunder/ct2_head",
     "plane": "ax",
     "needs": [
      "cta-ctp",
      "ct-head-9"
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
        38,
        40
       ]
      },
      {
       "n": "Blood",
       "win": [
        60,
        130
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
     "t": "Coils in the aneurysm",
     "s": "metal streaks at this level hide what lies beside them",
     "w": [
      9.7,
      -0.3,
      -23.9
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      60,
      200
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Tip of the drain in the right frontal horn",
     "s": "no blood along its path",
     "w": [
      6.0,
      7.3,
      8.3
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "r": 4,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Both frontal horns wider than on day 2",
     "s": "43 mm across, Evans index 0.32; it was 0.26",
     "w": [
      -3.0,
      18.0,
      10.7
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "r": 20,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    }
   ],
   "note": "The plain CT of day 2 with wider ventricles, coils with computed metal streaks, and a drain.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  },
  "cta2": {
   "title": "CT ANGIOGRAPHY, HEAD, DAY 9",
   "short": "CTA day 9",
   "when": "Day 9 · 06:20",
   "main": "ax",
   "first": "cta2",
   "prior": "cta",
   "series": [
    {
     "k": "cta2",
     "label": "AX CTA",
     "sub": "0.4 mm slices",
     "vol": "thunder/cta2_head",
     "plane": "ax",
     "needs": [
      "cta-ctp",
      "cta-9"
     ],
     "win": [
      200,
      600
     ],
     "pair": "cta/cta",
     "rot": {
      "vol": "thunder/cta2_rot",
      "win": [
       205,
       330
      ],
      "step": 5
     },
     "slab": {
      "mode": "off",
      "mm": 10
     }
    },
    {
     "k": "cow2",
     "label": "Close view, circle of Willis",
     "sub": "0.3 mm, small field",
     "vol": "thunder/cta2_cow",
     "plane": "ax",
     "needs": [
      "cta-ctp",
      "cta-9"
     ],
     "win": [
      250,
      600
     ],
     "pair": "cta/cow",
     "slab": {
      "mode": "off",
      "mm": 10
     }
    },
    {
     "k": "mip2",
     "label": "CTA, 20 mm slab",
     "sub": "maximum intensity",
     "vol": "thunder/cta2_head",
     "plane": "ax",
     "needs": [
      "cta-ctp",
      "cta-9"
     ],
     "win": [
      230,
      500
     ],
     "slab": {
      "mode": "mip",
      "mm": 20
     },
     "pair": "cta/mip"
    },
    {
     "k": "r3d",
     "label": "3D view, turning",
     "sub": "shaded surface, coils in gray",
     "kind": "stack",
     "src": "img/rot3d/b_{n}.webp",
     "n": 72,
     "pad": 2,
     "from": 1,
     "fps": 14,
     "hold": 0,
     "mm": 0.0633,
     "needs": [
      "cta-ctp",
      "cta-9"
     ]
    }
   ],
   "findings": [
    {
     "t": "Right middle cerebral artery, first segment: narrowed",
     "s": "about 60%: 1.0 mm open, 2.5 mm on day 2",
     "w": [
      19.2,
      6.8,
      -20.4
     ],
     "series": "cow2",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 4,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Right anterior cerebral artery, first segment: narrowed",
     "s": "about 50%: 1.1 mm open, 2.2 mm on day 2",
     "w": [
      6.7,
      4.5,
      -15.3
     ],
     "series": "cow2",
     "plane": "cor",
     "win": [
      250,
      600
     ],
     "r": 3.5,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Left middle cerebral artery, normal width",
     "s": "for comparison",
     "w": [
      -20.1,
      4.1,
      -14.7
     ],
     "series": "cow2",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 4,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Coils in the aneurysm",
     "s": "metal streaks at this level hide what lies beside them",
     "w": [
      9.7,
      -0.3,
      -23.9
     ],
     "series": "cow2",
     "plane": "ax",
     "win": [
      250,
      600
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "The narrow segments in the turning view",
     "s": "from the front: thin on her right, wide on her left",
     "series": "r3d",
     "plane": "st",
     "frame": 0,
     "xy": [
      391.1,
      648.5
     ],
     "r": 60
    }
   ],
   "note": "The CT angiogram of day 2 with the first segments of two right-sided arteries narrowed, coils, streaks and drain added.",
   "credit": "CTA: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  },
  "ctp2": {
   "title": "CT PERFUSION, BRAIN, DAY 9",
   "short": "Perfusion day 9",
   "when": "Day 9 · 06:20",
   "main": "ax",
   "first": "tmax",
   "layout": 3,
   "series": [
    {
     "k": "tmax",
     "label": "Tmax",
     "sub": "arrival delay",
     "vol": "thunder/ctp2_tmax",
     "cmap": "tmax",
     "win": [
      6,
      12
     ],
     "unit": "s",
     "over": "ct2/ct2",
     "alpha": 0.8,
     "needs": [
      "cta-ctp",
      "ctp"
     ],
     "plane": "ax",
     "pair": "cbf",
     "thr": [
      {
       "op": ">",
       "v": 6,
       "min": 3
      },
      {
       "op": ">",
       "v": 10,
       "min": 3
      }
     ]
    },
    {
     "k": "cbf",
     "label": "CBF",
     "sub": "blood flow",
     "vol": "thunder/ctp2_cbf",
     "cmap": "cbf",
     "win": [
      40,
      80
     ],
     "unit": "mL/100 g/min",
     "over": "ct2/ct2",
     "alpha": 1,
     "needs": [
      "cta-ctp",
      "ctp"
     ],
     "plane": "ax",
     "pair": "cbv",
     "thr": [
      {
       "op": "<",
       "v": 30,
       "pct": true,
       "ref": 46,
       "min": 1
      }
     ]
    },
    {
     "k": "cbv",
     "label": "CBV",
     "sub": "blood volume",
     "vol": "thunder/ctp2_cbv",
     "cmap": "cbv",
     "win": [
      3,
      6
     ],
     "unit": "mL/100 g",
     "over": "ct2/ct2",
     "alpha": 1,
     "needs": [
      "cta-ctp",
      "ctp"
     ],
     "plane": "ax"
    },
    {
     "k": "mtt",
     "label": "MTT",
     "sub": "transit time",
     "vol": "thunder/ctp2_mtt",
     "cmap": "tmax",
     "win": [
      6,
      12
     ],
     "unit": "s",
     "over": "ct2/ct2",
     "alpha": 0.8,
     "needs": [
      "cta-ctp",
      "ctp"
     ],
     "plane": "ax"
    },
    {
     "k": "mask",
     "label": "Late flow",
     "sub": "Tmax > 6 s; no core",
     "vol": "thunder/ctp2_mask",
     "cmap": "mask",
     "labels": [
      "Core",
      "Tmax > 6 s"
     ],
     "over": "ct2/ct2",
     "alpha": 0.55,
     "needs": [
      "cta-ctp",
      "ctp"
     ],
     "plane": "ax"
    }
   ],
   "findings": [
    {
     "t": "Blood arrives late: right frontal lobe",
     "s": "Tmax above 6 s in 90 mL in all; flow 29 against 46 mL/100 g/min on the left",
     "w": [
      42.2,
      8.7,
      33.3
     ],
     "series": "tmax",
     "plane": "ax",
     "r": 22
    },
    {
     "t": "The same in the right parietal lobe",
     "s": "middle cerebral territory",
     "w": [
      46.0,
      -38.4,
      34.9
     ],
     "series": "tmax",
     "plane": "ax",
     "r": 18
    },
    {
     "t": "And on the inner side of the right frontal lobe",
     "s": "anterior cerebral territory",
     "w": [
      10.3,
      28.6,
      33.2
     ],
     "series": "tmax",
     "plane": "ax",
     "r": 16
    }
   ],
   "note": "Computed maps: flow and volume follow the real maps of the same person, the delay was laid over the territories of the two narrowed arteries.",
   "credit": "CT perfusion: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  }
 },
 "images": {
  "k_ct": {
   "src": "img/k_ct.webp",
   "alt": "Four plain CT pictures of the brain",
   "cap": "Plain CT, hour 40. a, The star-shaped space above the sella and b, the space around the midbrain are dark on both sides: no blood. c, Frontal horns of normal width. d, The grooves over the top of the brain are dark too.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT. a, level of the suprasellar cistern. b, level of the midbrain. c, frontal horns. d, top of the brain."
   }
  },
  "k_cta": {
   "src": "img/k_cta.webp",
   "alt": "CT angiogram, four close views of the circle of Willis",
   "cap": "CT angiogram, hour 41. a, Close axial section: a sac of 7 mm on the right carotid artery (arrow), beside the posterior clinoid. b, Side view: it points backward and down; the bleb sits on its back wall (arrow). c, Circle of Willis, 24 mm slab: one aneurysm (arrow), no narrowing. d, Surface view from her right side.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT angiogram, close views. a, axial. b, sagittal. c, 24 mm slab. d, surface view."
   }
  },
  "k_ct2": {
   "src": "img/k_ct2.webp",
   "alt": "Four plain CT pictures, day 9 and day 2",
   "cap": "Plain CT, day 9. a, Coils (arrow) with metal streaks. b, Drain in the right frontal horn (arrow); the horns measure 43 mm across. c, Cut along the drain, from the hole in the skull to its tip (arrow). d, The same level as b on day 2.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT, day 9 (a to c) and day 2 (d)."
   }
  },
  "k_cta2": {
   "src": "img/k_cta2.webp",
   "alt": "CT angiogram pictures of day 2 and day 9 side by side",
   "cap": "CT angiogram, day 2 (a, c) and day 9 (b, d), the same place. The first segments of the right middle cerebral artery (lower arrow) and of the right anterior cerebral artery (upper arrow) have lost about 60% and 50% of their width. The left side is unchanged. Bright mass: coils.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT angiogram, day 2 (a, c) and day 9 (b, d)."
   }
  },
  "k_ctp2": {
   "src": "img/k_ctp2.webp",
   "alt": "Four CT perfusion maps",
   "cap": "CT perfusion, day 9. a, Blood flow is lower on the right. b, Blood volume is kept. c, Blood arrives late (Tmax). d, Tmax above 6 seconds in blue: 90 mL in the right middle and anterior cerebral territories. No core.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT perfusion: flow (a), volume (b), arrival delay (c), summary map (d)."
   }
  },
  "s_cta_zoom_ax": {
   "src": "img/cta_zoom_ax.webp",
   "cap": "CT angiogram, day 2, close axial section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 789.6,
    "y": 767.1
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_zoom_sag": {
   "src": "img/cta_zoom_sag.webp",
   "cap": "CT angiogram, day 2, close sagittal section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 808.0,
    "y": 823.5
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_zoom_cor": {
   "src": "img/cta_zoom_cor.webp",
   "cap": "CT angiogram, day 2, close coronal section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 873.0,
    "y": 894.3
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_ax_m1": {
   "src": "img/cta_ax_m1.webp",
   "cap": "CT angiogram, day 2, right middle cerebral artery, 7 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1440,
    "mm": 0.0393,
    "x": 1161.7,
    "y": 871.7
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_cor_m1": {
   "src": "img/cta_cor_m1.webp",
   "cap": "CT angiogram, day 2, right middle and anterior cerebral arteries, coronal 12 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1170,
    "mm": 0.0393,
    "x": 967.0,
    "y": 800.8
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_ax_cow": {
   "src": "img/cta_ax_cow.webp",
   "cap": "CT angiogram, day 2, circle of Willis, 24 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1429,
    "mm": 0.056
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_front": {
   "src": "img/cta_front.webp",
   "cap": "CT angiogram, day 2, all vessels from the front",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1638,
    "h": 1429,
    "mm": 0.105,
    "x": 733.9,
    "y": 1070.7
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_lat_right": {
   "src": "img/cta_lat_right.webp",
   "cap": "CT angiogram, day 2, right hemisphere from the side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_lat_left": {
   "src": "img/cta_lat_left.webp",
   "cap": "CT angiogram, day 2, left hemisphere from the side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_top": {
   "src": "img/cta_top.webp",
   "cap": "CT angiogram, day 2, all vessels from above",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1455,
    "h": 1727,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta_3d_front": {
   "src": "img/cta_3d_front.webp",
   "cap": "Surface view of the arteries, day 2, from the front",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.037,
    "x": 878.8,
    "y": 1098.9
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_right": {
   "src": "img/cta_3d_right.webp",
   "cap": "Surface view of the arteries, day 2, from her right side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.035,
    "x": 1077.3,
    "y": 1121.9
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_back": {
   "src": "img/cta_3d_back.webp",
   "cap": "Surface view of the arteries, day 2, from behind and right",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.037,
    "x": 1131.4,
    "y": 1085.6
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_zoom": {
   "src": "img/cta_3d_zoom.webp",
   "cap": "Surface view of the arteries, day 2, close, from behind and right",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.015,
    "x": 988.1,
    "y": 1001.4
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_right_mark": {
   "src": "img/cta_3d_right_mark.webp",
   "cap": "Surface view of the arteries, day 2, from her right side, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.035,
    "x": 1077.3,
    "y": 1121.9
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_back_mark": {
   "src": "img/cta_3d_back_mark.webp",
   "cap": "Surface view of the arteries, day 2, from behind and right, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.037,
    "x": 1131.4,
    "y": 1085.6
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_zoom_mark": {
   "src": "img/cta_3d_zoom_mark.webp",
   "cap": "Surface view of the arteries, day 2, close, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.015,
    "x": 988.1,
    "y": 1001.4
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_bone_side": {
   "src": "img/cta_3d_bone_side.webp",
   "cap": "Surface view of the arteries, day 2, from her right side with the skull base, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.025,
    "x": 1022.3,
    "y": 1026.4
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_bone_top": {
   "src": "img/cta_3d_bone_top.webp",
   "cap": "Surface view of the arteries, day 2, from above and right with the skull base, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.029,
    "x": 1072.8,
    "y": 1019.0
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_bone_back": {
   "src": "img/cta_3d_bone_back.webp",
   "cap": "Surface view of the arteries, day 2, from behind with the skull base, aneurysm in crimson",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.042,
    "x": 1154.4,
    "y": 925.9
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta_3d_bone_side_plain": {
   "src": "img/cta_3d_bone_side_plain.webp",
   "cap": "Surface view of the arteries, day 2, from her right side with the skull base",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.025,
    "x": 1022.3,
    "y": 1026.4
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_ct_ax_fm": {
   "src": "img/ct_ax_fm.webp",
   "cap": "Plain CT, day 2, foramen magnum",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_pf": {
   "src": "img/ct_ax_pf.webp",
   "cap": "Plain CT, day 2, pons and fourth ventricle",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_coil": {
   "src": "img/ct_ax_coil.webp",
   "cap": "Plain CT, day 2, pituitary fossa, lower",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_sella": {
   "src": "img/ct_ax_sella.webp",
   "cap": "Plain CT, day 2, pituitary fossa",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_supra": {
   "src": "img/ct_ax_supra.webp",
   "cap": "Plain CT, day 2, suprasellar cistern",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_amb": {
   "src": "img/ct_ax_amb.webp",
   "cap": "Plain CT, day 2, midbrain and ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_mid": {
   "src": "img/ct_ax_mid.webp",
   "cap": "Plain CT, day 2, third ventricle, lower part",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_bg": {
   "src": "img/ct_ax_bg.webp",
   "cap": "Plain CT, day 2, basal ganglia and frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_lv": {
   "src": "img/ct_ax_lv.webp",
   "cap": "Plain CT, day 2, bodies of the lateral ventricles",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_cr": {
   "src": "img/ct_ax_cr.webp",
   "cap": "Plain CT, day 2, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_cs": {
   "src": "img/ct_ax_cs.webp",
   "cap": "Plain CT, day 2, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_top": {
   "src": "img/ct_ax_top.webp",
   "cap": "Plain CT, day 2, upper convexity",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_cist": {
   "src": "img/ct_zoom_cist.webp",
   "cap": "Plain CT, day 2, close view of the suprasellar cistern",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_amb": {
   "src": "img/ct_zoom_amb.webp",
   "cap": "Plain CT, day 2, close view of the ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_horns": {
   "src": "img/ct_zoom_horns.webp",
   "cap": "Plain CT, day 2, close view of the frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_sac": {
   "src": "img/ct_zoom_sac.webp",
   "cap": "Plain CT, day 2, close view beside the right posterior clinoid",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.05
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_sag_mid": {
   "src": "img/ct_sag_mid.webp",
   "cap": "Plain CT, day 2, midline, sagittal",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1600,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_cor_horns": {
   "src": "img/ct_cor_horns.webp",
   "cap": "Plain CT, day 2, coronal through the frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1500,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_cor_sella": {
   "src": "img/ct_cor_sella.webp",
   "cap": "Plain CT, day 2, coronal through the sella",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1500,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_fm": {
   "src": "img/ct2_ax_fm.webp",
   "cap": "Plain CT, day 9, foramen magnum",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_pf": {
   "src": "img/ct2_ax_pf.webp",
   "cap": "Plain CT, day 9, pons and fourth ventricle",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 623.3,
    "y": 748.9
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_coil": {
   "src": "img/ct2_ax_coil.webp",
   "cap": "Plain CT, day 9, pituitary fossa, lower",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 629.1,
    "y": 760.3
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_sella": {
   "src": "img/ct2_ax_sella.webp",
   "cap": "Plain CT, day 9, pituitary fossa",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 631.3,
    "y": 764.6
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_supra": {
   "src": "img/ct2_ax_supra.webp",
   "cap": "Plain CT, day 9, suprasellar cistern",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_amb": {
   "src": "img/ct2_ax_amb.webp",
   "cap": "Plain CT, day 9, midbrain and ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_mid": {
   "src": "img/ct2_ax_mid.webp",
   "cap": "Plain CT, day 9, third ventricle, lower part",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_bg": {
   "src": "img/ct2_ax_bg.webp",
   "cap": "Plain CT, day 9, basal ganglia and frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 646.5,
    "y": 688.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_lv": {
   "src": "img/ct2_ax_lv.webp",
   "cap": "Plain CT, day 9, bodies of the lateral ventricles",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_cr": {
   "src": "img/ct2_ax_cr.webp",
   "cap": "Plain CT, day 9, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_cs": {
   "src": "img/ct2_ax_cs.webp",
   "cap": "Plain CT, day 9, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_top": {
   "src": "img/ct2_ax_top.webp",
   "cap": "Plain CT, day 9, upper convexity",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_zoom_cist": {
   "src": "img/ct2_zoom_cist.webp",
   "cap": "Plain CT, day 9, close view of the suprasellar cistern",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_zoom_amb": {
   "src": "img/ct2_zoom_amb.webp",
   "cap": "Plain CT, day 9, close view of the ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_zoom_horns": {
   "src": "img/ct2_zoom_horns.webp",
   "cap": "Plain CT, day 9, close view of the frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667,
    "x": 748.3,
    "y": 717.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_zoom_sac": {
   "src": "img/ct2_zoom_sac.webp",
   "cap": "Plain CT, day 9, close view beside the right posterior clinoid",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.05,
    "x": 767.1,
    "y": 711.6
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_sag_mid": {
   "src": "img/ct2_sag_mid.webp",
   "cap": "Plain CT, day 9, midline, sagittal",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1600,
    "mm": 0.1,
    "x": 645.8,
    "y": 876.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_cor_horns": {
   "src": "img/ct2_cor_horns.webp",
   "cap": "Plain CT, day 9, coronal through the frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1500,
    "mm": 0.1,
    "x": 808.4,
    "y": 805.6
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_cor_sella": {
   "src": "img/ct2_cor_sella.webp",
   "cap": "Plain CT, day 9, coronal through the sella",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1500,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_drain": {
   "src": "img/ct2_drain.webp",
   "cap": "Plain CT, day 9, cut along the drain",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1560,
    "h": 1360,
    "mm": 0.1,
    "x": 780.0,
    "y": 840.0
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ctp2_tmax_bg": {
   "src": "img/ctp2_tmax_bg.webp",
   "cap": "CT perfusion, day 9, Tmax, basal ganglia",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_tmax_bg_on_ct": {
   "src": "img/ctp2_tmax_bg_on_ct.webp",
   "cap": "CT perfusion, day 9, Tmax, basal ganglia, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_bg": {
   "src": "img/ctp2_cbf_bg.webp",
   "cap": "CT perfusion, day 9, blood flow, basal ganglia",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_bg_on_ct": {
   "src": "img/ctp2_cbf_bg_on_ct.webp",
   "cap": "CT perfusion, day 9, blood flow, basal ganglia, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_bg": {
   "src": "img/ctp2_cbv_bg.webp",
   "cap": "CT perfusion, day 9, blood volume, basal ganglia",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_bg_on_ct": {
   "src": "img/ctp2_cbv_bg_on_ct.webp",
   "cap": "CT perfusion, day 9, blood volume, basal ganglia, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_bg": {
   "src": "img/ctp2_mtt_bg.webp",
   "cap": "CT perfusion, day 9, transit time, basal ganglia",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_bg_on_ct": {
   "src": "img/ctp2_mtt_bg_on_ct.webp",
   "cap": "CT perfusion, day 9, transit time, basal ganglia, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mask_bg": {
   "src": "img/ctp2_mask_bg.webp",
   "cap": "CT perfusion, day 9, late flow over the plain CT, basal ganglia",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_tmax_cr": {
   "src": "img/ctp2_tmax_cr.webp",
   "cap": "CT perfusion, day 9, Tmax, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_tmax_cr_on_ct": {
   "src": "img/ctp2_tmax_cr_on_ct.webp",
   "cap": "CT perfusion, day 9, Tmax, corona radiata, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_cr": {
   "src": "img/ctp2_cbf_cr.webp",
   "cap": "CT perfusion, day 9, blood flow, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_cr_on_ct": {
   "src": "img/ctp2_cbf_cr_on_ct.webp",
   "cap": "CT perfusion, day 9, blood flow, corona radiata, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_cr": {
   "src": "img/ctp2_cbv_cr.webp",
   "cap": "CT perfusion, day 9, blood volume, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_cr_on_ct": {
   "src": "img/ctp2_cbv_cr_on_ct.webp",
   "cap": "CT perfusion, day 9, blood volume, corona radiata, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_cr": {
   "src": "img/ctp2_mtt_cr.webp",
   "cap": "CT perfusion, day 9, transit time, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_cr_on_ct": {
   "src": "img/ctp2_mtt_cr_on_ct.webp",
   "cap": "CT perfusion, day 9, transit time, corona radiata, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mask_cr": {
   "src": "img/ctp2_mask_cr.webp",
   "cap": "CT perfusion, day 9, late flow over the plain CT, corona radiata",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_tmax_cs": {
   "src": "img/ctp2_tmax_cs.webp",
   "cap": "CT perfusion, day 9, Tmax, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_tmax_cs_on_ct": {
   "src": "img/ctp2_tmax_cs_on_ct.webp",
   "cap": "CT perfusion, day 9, Tmax, centrum semiovale, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_cs": {
   "src": "img/ctp2_cbf_cs.webp",
   "cap": "CT perfusion, day 9, blood flow, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbf_cs_on_ct": {
   "src": "img/ctp2_cbf_cs_on_ct.webp",
   "cap": "CT perfusion, day 9, blood flow, centrum semiovale, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_cs": {
   "src": "img/ctp2_cbv_cs.webp",
   "cap": "CT perfusion, day 9, blood volume, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_cbv_cs_on_ct": {
   "src": "img/ctp2_cbv_cs_on_ct.webp",
   "cap": "CT perfusion, day 9, blood volume, centrum semiovale, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_cs": {
   "src": "img/ctp2_mtt_cs.webp",
   "cap": "CT perfusion, day 9, transit time, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mtt_cs_on_ct": {
   "src": "img/ctp2_mtt_cs_on_ct.webp",
   "cap": "CT perfusion, day 9, transit time, centrum semiovale, over the plain CT",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_ctp2_mask_cs": {
   "src": "img/ctp2_mask_cs.webp",
   "cap": "CT perfusion, day 9, late flow over the plain CT, centrum semiovale",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT perfusion."
   }
  },
  "s_cta2_zoom_ax": {
   "src": "img/cta2_zoom_ax.webp",
   "cap": "CT angiogram, day 9, close axial section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 408.6,
    "y": 553.0
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_zoom_sag": {
   "src": "img/cta2_zoom_sag.webp",
   "cap": "CT angiogram, day 9, close sagittal section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 564.3,
    "y": 533.5
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_zoom_cor": {
   "src": "img/cta2_zoom_cor.webp",
   "cap": "CT angiogram, day 9, close coronal section at the aneurysm",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0262,
    "x": 490.8,
    "y": 838.6
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_ax_m1": {
   "src": "img/cta2_ax_m1.webp",
   "cap": "CT angiogram, day 9, right middle cerebral artery, 7 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1440,
    "mm": 0.0393,
    "x": 1066.8,
    "y": 643.5
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_cor_m1": {
   "src": "img/cta2_cor_m1.webp",
   "cap": "CT angiogram, day 9, right middle and anterior cerebral arteries, coronal 12 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1170,
    "mm": 0.0393,
    "x": 713.4,
    "y": 762.4
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_ax_cow": {
   "src": "img/cta2_ax_cow.webp",
   "cap": "CT angiogram, day 9, circle of Willis, 24 mm slab",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1429,
    "mm": 0.056,
    "x": 757.1,
    "y": 606.7
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_front": {
   "src": "img/cta2_front.webp",
   "cap": "CT angiogram, day 9, all vessels from the front",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1638,
    "h": 1429,
    "mm": 0.105,
    "x": 742.0,
    "y": 1071.6
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_lat_right": {
   "src": "img/cta2_lat_right.webp",
   "cap": "CT angiogram, day 9, right hemisphere from the side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_lat_left": {
   "src": "img/cta2_lat_left.webp",
   "cap": "CT angiogram, day 9, left hemisphere from the side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_top": {
   "src": "img/cta2_top.webp",
   "cap": "CT angiogram, day 9, all vessels from above",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1455,
    "h": 1727,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT angiogram."
   }
  },
  "s_cta2_3d_front": {
   "src": "img/cta2_3d_front.webp",
   "cap": "Surface view of the arteries, day 9, from the front",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.037,
    "x": 642.5,
    "y": 1030.8
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta2_3d_right": {
   "src": "img/cta2_3d_right.webp",
   "cap": "Surface view of the arteries, day 9, from her right side",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.035,
    "x": 1312.8,
    "y": 1059.4
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta2_3d_back": {
   "src": "img/cta2_3d_back.webp",
   "cap": "Surface view of the arteries, day 9, from behind and right",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.037,
    "x": 1428.4,
    "y": 988.7
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  },
  "s_cta2_3d_zoom": {
   "src": "img/cta2_3d_zoom.webp",
   "cap": "Surface view of the arteries, day 9, close, from behind and right",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1720,
    "mm": 0.015,
    "x": 1663.8,
    "y": 806.0
   },
   "pre": {
    "cap": "Surface view of the arteries."
   }
  }
 },
 "credits": [
  "ISLES'24, A Real-World Longitudinal Multimodal Stroke Dataset (Riedel EO, de la Rosa E, et al.; doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0), sub-stroke0109, a man of 37: plain CT, CT angiogram and perfusion maps of the thunder case, modified for teaching. Added or changed: the aneurysm of the right posterior communicating artery (also on the plain CT, at the density of blood), a short gap in his right middle cerebral artery closed; for day 9 wider ventricles, coils with computed metal streaks, drain, narrowed right middle and anterior cerebral arteries, delay on the perfusion maps. The derived volumes and pictures are shared under the same license."
 ]
});
