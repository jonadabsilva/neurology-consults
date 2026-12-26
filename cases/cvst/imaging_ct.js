/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_cvst.md */
CASEPACK({
 "id": "cvst",
 "studies": {
  "ct": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "when": "Day 0 · 04:10",
   "main": "ax",
   "first": "ct",
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "cvst/ct_head",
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
        36,
        44
       ]
      },
      {
       "n": "Blood",
       "win": [
        60,
        120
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
    },
    {
     "k": "dense",
     "label": "Second look, window for dense vessels",
     "sub": "2 mm, the same scan",
     "vol": "cvst/ct_head",
     "plane": "ax",
     "needs": [
      "c-nrad",
      "ctv",
      "ct-head-w",
      "ct-head-wwo",
      "ct-head-d1"
     ],
     "win": [
      55,
      70
     ],
     "presets": [
      {
       "n": "Dense vessel",
       "win": [
        55,
        70
       ]
      },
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
        36,
        44
       ]
      },
      {
       "n": "Blood",
       "win": [
        60,
        120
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
     "t": "Hemorrhage beside the midline, right frontal and parietal lobes",
     "s": "24 mL · 64 HU",
     "w": [
      20.2,
      -20.9,
      42.1
     ],
     "series": "ct",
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
    },
    {
     "t": "Low density around it",
     "s": "with the hemorrhage about 6 cm across",
     "w": [
      37.0,
      -38.6,
      30.7
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      36,
      50
     ],
     "r": 8,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Midline pushed to the left",
     "s": "3 mm; the right lateral ventricle is narrower",
     "w": [
      -2.5,
      -12.0,
      17.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      36,
      60
     ],
     "r": 5,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Superior sagittal sinus: a white triangle at the back",
     "s": "72 HU; an open sinus in her measures 46 HU",
     "w": [
      0.0,
      -96.1,
      -9.0
     ],
     "series": "dense",
     "plane": "ax",
     "win": [
      55,
      70
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Right transverse sinus dense",
     "s": "68 HU; left side 46 HU",
     "w": [
      50.6,
      -61.2,
      -22.9
     ],
     "series": "dense",
     "plane": "ax",
     "win": [
      55,
      70
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Dense surface vein beside the hemorrhage",
     "s": "70 HU, about 4 mm wide, 4 cm long",
     "w": [
      25.9,
      -58.5,
      52.4
     ],
     "series": "dense",
     "plane": "ax",
     "win": [
      55,
      70
     ],
     "r": 5,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    }
   ],
   "note": "Plain CT of a real woman of 31, changed for teaching; the credits slide says how. Thin scan shown as 2 mm slices.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>"
  },
  "ctv": {
   "title": "CT VENOGRAPHY, HEAD",
   "short": "CT venogram",
   "when": "Day 0 · 05:50",
   "main": "ax",
   "first": "ctv",
   "prior": "ct",
   "series": [
    {
     "k": "ctv",
     "label": "AX CT venogram",
     "sub": "0.5 mm slices",
     "vol": "cvst/ctv_head",
     "plane": "ax",
     "needs": [
      "ctv"
     ],
     "win": [
      110,
      260
     ],
     "presets": [
      {
       "n": "Veins",
       "win": [
        110,
        260
       ]
      },
      {
       "n": "Sinus wall",
       "win": [
        110,
        180
       ]
      },
      {
       "n": "Brain",
       "win": [
        45,
        90
       ]
      },
      {
       "n": "Bone",
       "win": [
        600,
        2800
       ]
      }
     ],
     "rot": {
      "vol": "cvst/ctv_rot",
      "win": [
       105,
       170
      ],
      "step": 5
     },
     "slab": {
      "mode": "off",
      "mm": 10
     }
    },
    {
     "k": "mip",
     "label": "CT venogram, 20 mm slab",
     "sub": "maximum intensity",
     "vol": "cvst/ctv_head",
     "plane": "ax",
     "needs": [
      "ctv"
     ],
     "win": [
      170,
      280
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
     "src": "img/rot3d/v_{n}.webp",
     "n": 72,
     "pad": 2,
     "from": 1,
     "fps": 14,
     "hold": 0,
     "mm": 0.1708,
     "needs": [
      "ctv"
     ]
    }
   ],
   "findings": [
    {
     "t": "Bright walls around a dark center",
     "s": "superior sagittal sinus: contrast in the wall, none in the lumen",
     "w": [
      0.0,
      -96.1,
      -9.0
     ],
     "series": "ctv",
     "plane": "ax",
     "win": [
      110,
      220
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Right transverse sinus does not fill",
     "s": "the left one is bright",
     "w": [
      50.6,
      -61.2,
      -22.9
     ],
     "series": "ctv",
     "plane": "ax",
     "win": [
      110,
      260
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Wide, winding surface veins on the right",
     "s": "they lead the blood around the closed segment",
     "w": [
      25.4,
      14.0,
      51.9
     ],
     "series": "mip",
     "plane": "ax",
     "win": [
      180,
      260
     ],
     "r": 12,
     "slab": {
      "mode": "mip",
      "mm": 20,
      "user": false
     }
    },
    {
     "t": "Left transverse sinus, open",
     "s": "190 HU",
     "w": [
      -39.2,
      -73.1,
      -24.0
     ],
     "series": "ctv",
     "plane": "ax",
     "win": [
      110,
      260
     ],
     "r": 6,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Front third of the superior sagittal sinus, open",
     "w": [
      0.2,
      51.9,
      40.1
     ],
     "series": "ctv",
     "plane": "sag",
     "win": [
      110,
      260
     ],
     "r": 6,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Straight sinus and deep veins, open",
     "w": [
      0.3,
      -57.9,
      1.9
     ],
     "series": "ctv",
     "plane": "sag",
     "win": [
      110,
      260
     ],
     "r": 8,
     "normal": true,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "The back of the midline sinus and the right side are missing",
     "s": "seen from behind; the left side is there",
     "series": "r3d",
     "plane": "st",
     "frame": 36,
     "xy": [
      599.7,
      563.4
     ],
     "r": 70
    }
   ],
   "note": "The veins are those of the same woman, read from her contrast MRI and drawn into the CT; changed for teaching, see the credits slide. Head only; arteries are shown as far as they carry contrast.",
   "credit": "CT and contrast MRI: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>"
  },
  "ct2": {
   "title": "CT HEAD WITHOUT CONTRAST, DAY 1",
   "short": "CT day 1",
   "when": "Day 1 · 18:20",
   "main": "ax",
   "first": "ct2",
   "prior": "ct",
   "series": [
    {
     "k": "ct2",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "cvst/ct2_head",
     "plane": "ax",
     "needs": [
      "ct-head-d1",
      "ct-head-d2"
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
        36,
        44
       ]
      },
      {
       "n": "Blood",
       "win": [
        60,
        120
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
     "t": "The same hemorrhage, a little larger",
     "s": "29 mL; it was 24 mL",
     "w": [
      20.1,
      -20.8,
      42.0
     ],
     "series": "ct2",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "r": 21,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    }
   ],
   "note": "The same head as on Day 0, 38 hours later. “Compare” in the top bar puts the two scans side by side. Changed for teaching, see the credits slide.",
   "credit": "CT: Yao S, Tan Y, Wang J. A paired head CT-MRI dataset, <a href=\"https://doi.org/10.5281/zenodo.17486320\">doi:10.5281/zenodo.17486320</a>, CC BY 4.0 · <b>modified for teaching</b>"
  }
 },
 "images": {
  "k_ct_plain": {
   "src": "img/k_ct_plain.webp",
   "alt": "Four plain CT pictures of the head",
   "cap": "First plain CT, as it came from the scanner. a, b, Hemorrhage beside the midline in the right frontal and parietal lobes with low density around it. c, d, Two more levels of the same scan: look at the large veins.",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "First plain CT. a, axial. b, coronal. c, d, two more levels."
   }
  },
  "k_ct": {
   "src": "img/k_ct.webp",
   "alt": "Plain CT, close views of the large veins",
   "cap": "The CT of 04:10 again, in a window for dense vessels. a, The back of the superior sagittal sinus is a white triangle, 72 HU (arrow). b, The right transverse sinus is dense, 68 HU (arrow); the left one, 46 HU, is not. c, A dense surface vein next to the hemorrhage (arrow). d, The hemorrhage, 24 mL.",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "The CT of 04:10, second look. a to c, window for dense vessels. d, brain window."
   }
  },
  "k_ctv": {
   "src": "img/k_ctv.webp",
   "alt": "CT venogram, four pictures",
   "cap": "CT venogram, 05:50. a, Bright walls around a dark center: the superior sagittal sinus holds something that lets no contrast in (arrow). b, The right transverse sinus does not fill (arrow), the left one does. c, Midline: only the front of the superior sagittal sinus is bright; the deep veins fill. d, Seen from behind: the midline sinus and the right transverse sinus are missing (arrows: where they should be).",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "CT venogram. a, close axial view of the back of the midline sinus. b, transverse sinuses. c, midline slab. d, from behind."
   }
  },
  "k_ct2": {
   "src": "img/k_ct2.webp",
   "alt": "Plain CT of day 0 and day 1 side by side",
   "cap": "Plain CT, Day 0 04:10 (a, c) and Day 1 18:20 (b, d), the same levels. The hemorrhage grew from 24 to 29 mL and the midline shift from 3 to 4 mm. No second hemorrhage.",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "pre": {
    "cap": "Plain CT, Day 0 (a, c) and Day 1 (b, d)."
   }
  },
  "s_ctv_3d_front": {
   "src": "img/ctv_3d_front.webp",
   "cap": "CT venogram, surface view from the front",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 1000.5,
    "y": 699.4
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_front_clot": {
   "src": "img/ctv_3d_front_clot.webp",
   "cap": "CT venogram, surface view from the front, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 1000.5,
    "y": 699.4
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_back": {
   "src": "img/ctv_3d_back.webp",
   "cap": "CT venogram, surface view from behind",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 999.5,
    "y": 939.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_back_clot": {
   "src": "img/ctv_3d_back_clot.webp",
   "cap": "CT venogram, surface view from behind, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 999.5,
    "y": 939.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_right": {
   "src": "img/ctv_3d_right.webp",
   "cap": "CT venogram, surface view from her right side",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 313.3,
    "y": 795.0
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_right_clot": {
   "src": "img/ctv_3d_right_clot.webp",
   "cap": "CT venogram, surface view from her right side, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 313.3,
    "y": 795.0
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_left": {
   "src": "img/ctv_3d_left.webp",
   "cap": "CT venogram, surface view from her left side",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 1686.7,
    "y": 795.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_left_clot": {
   "src": "img/ctv_3d_left_clot.webp",
   "cap": "CT venogram, surface view from her left side, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 1686.7,
    "y": 795.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_top": {
   "src": "img/ctv_3d_top.webp",
   "cap": "CT venogram, surface view from above",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 999.5,
    "y": 1557.9
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_top_clot": {
   "src": "img/ctv_3d_top_clot.webp",
   "cap": "CT venogram, surface view from above, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 999.5,
    "y": 1557.9
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_oblique": {
   "src": "img/ctv_3d_oblique.webp",
   "cap": "CT venogram, surface view from behind, right and above",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 558.2,
    "y": 1026.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_3d_oblique_clot": {
   "src": "img/ctv_3d_oblique_clot.webp",
   "cap": "CT venogram, surface view from behind, right and above, closed segments in crimson",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 2000,
    "h": 1800,
    "mm": 0.1025,
    "x": 558.2,
    "y": 1026.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ct_ax_ts": {
   "src": "img/ct_ax_ts.webp",
   "cap": "Plain CT, Day 0, transverse sinuses",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 291.1,
    "y": 1229.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_ts_dense": {
   "src": "img/ct_ax_ts_dense.webp",
   "cap": "Plain CT, Day 0, transverse sinuses, window for dense vessels",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 291.1,
    "y": 1229.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_torc": {
   "src": "img/ct_ax_torc.webp",
   "cap": "Plain CT, Day 0, where the sinuses meet",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1544.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_torc_dense": {
   "src": "img/ct_ax_torc_dense.webp",
   "cap": "Plain CT, Day 0, where the sinuses meet, window for dense vessels",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1544.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_delta": {
   "src": "img/ct_ax_delta.webp",
   "cap": "Plain CT, Day 0, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1547.3
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_delta_dense": {
   "src": "img/ct_ax_delta_dense.webp",
   "cap": "Plain CT, Day 0, back of the midline sinus, window for dense vessels",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1547.3
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_bg": {
   "src": "img/ct_ax_bg.webp",
   "cap": "Plain CT, Day 0, basal ganglia",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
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
   "cap": "Plain CT, Day 0, lateral ventricles",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 756.2,
    "y": 843.0
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_low": {
   "src": "img/ct_ax_low.webp",
   "cap": "Plain CT, Day 0, lower part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 414.9,
    "y": 1044.5
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_hem": {
   "src": "img/ct_ax_hem.webp",
   "cap": "Plain CT, Day 0, middle of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.1,
    "y": 906.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_hem_dense": {
   "src": "img/ct_ax_hem_dense.webp",
   "cap": "Plain CT, Day 0, middle of the hemorrhage, window for dense vessels",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.1,
    "y": 906.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_hem2": {
   "src": "img/ct_ax_hem2.webp",
   "cap": "Plain CT, Day 0, upper part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.0,
    "y": 900.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_cord": {
   "src": "img/ct_ax_cord.webp",
   "cap": "Plain CT, Day 0, parietal surface veins",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.0,
    "y": 900.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_cord_dense": {
   "src": "img/ct_ax_cord_dense.webp",
   "cap": "Plain CT, Day 0, parietal surface veins, window for dense vessels",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.0,
    "y": 900.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_ax_top": {
   "src": "img/ct_ax_top.webp",
   "cap": "Plain CT, Day 0, top of the brain",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_cor_hem": {
   "src": "img/ct_cor_hem.webp",
   "cap": "Plain CT, Day 0, coronal through the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1520,
    "mm": 0.1,
    "x": 658.4,
    "y": 518.7
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_cor_delta": {
   "src": "img/ct_cor_delta.webp",
   "cap": "Plain CT, Day 0, coronal, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1520,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_sag_mid": {
   "src": "img/ct_sag_mid.webp",
   "cap": "Plain CT, Day 0, midline, sagittal",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1818,
    "h": 1509,
    "mm": 0.11,
    "x": 857.3,
    "y": 737.9
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_ts": {
   "src": "img/ct2_ax_ts.webp",
   "cap": "Plain CT, Day 1, transverse sinuses",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_torc": {
   "src": "img/ct2_ax_torc.webp",
   "cap": "Plain CT, Day 1, where the sinuses meet",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_delta": {
   "src": "img/ct2_ax_delta.webp",
   "cap": "Plain CT, Day 1, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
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
   "cap": "Plain CT, Day 1, basal ganglia",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_lv": {
   "src": "img/ct2_ax_lv.webp",
   "cap": "Plain CT, Day 1, lateral ventricles",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_low": {
   "src": "img/ct2_ax_low.webp",
   "cap": "Plain CT, Day 1, lower part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_hem": {
   "src": "img/ct2_ax_hem.webp",
   "cap": "Plain CT, Day 1, middle of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 564.0,
    "y": 905.2
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_hem2": {
   "src": "img/ct2_ax_hem2.webp",
   "cap": "Plain CT, Day 1, upper part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.9,
    "y": 899.2
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_cord": {
   "src": "img/ct2_ax_cord.webp",
   "cap": "Plain CT, Day 1, parietal surface veins",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 563.9,
    "y": 899.2
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_ax_top": {
   "src": "img/ct2_ax_top.webp",
   "cap": "Plain CT, Day 1, top of the brain",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_cor_hem": {
   "src": "img/ct2_cor_hem.webp",
   "cap": "Plain CT, Day 1, coronal through the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1520,
    "mm": 0.1,
    "x": 659.4,
    "y": 519.6
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_cor_delta": {
   "src": "img/ct2_cor_delta.webp",
   "cap": "Plain CT, Day 1, coronal, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1520,
    "mm": 0.1
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct2_sag_mid": {
   "src": "img/ct2_sag_mid.webp",
   "cap": "Plain CT, Day 1, midline, sagittal",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1818,
    "h": 1509,
    "mm": 0.11
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_delta": {
   "src": "img/ct_zoom_delta.webp",
   "cap": "Plain CT, Day 0, close view of the back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1400,
    "mm": 0.03,
    "x": 779.5,
    "y": 1069.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_ts": {
   "src": "img/ct_zoom_ts.webp",
   "cap": "Plain CT, Day 0, close view of the transverse sinuses",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1375,
    "mm": 0.08,
    "x": 170.0,
    "y": 615.2
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct_zoom_cord": {
   "src": "img/ct_zoom_cord.webp",
   "cap": "Plain CT, Day 0, close view of a dense surface vein",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1389,
    "mm": 0.0475,
    "x": 706.3,
    "y": 859.7
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ctv_ax_ts": {
   "src": "img/ctv_ax_ts.webp",
   "cap": "CT venogram, transverse sinuses",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 291.1,
    "y": 1229.8
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_torc": {
   "src": "img/ctv_ax_torc.webp",
   "cap": "CT venogram, where the sinuses meet",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1544.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_delta": {
   "src": "img/ctv_ax_delta.webp",
   "cap": "CT venogram, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 695.5,
    "y": 1547.3
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_bg": {
   "src": "img/ctv_ax_bg.webp",
   "cap": "CT venogram, basal ganglia",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_lv": {
   "src": "img/ctv_ax_lv.webp",
   "cap": "CT venogram, lateral ventricles",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_low": {
   "src": "img/ctv_ax_low.webp",
   "cap": "CT venogram, lower part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_hem": {
   "src": "img/ctv_ax_hem.webp",
   "cap": "CT venogram, middle of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_hem2": {
   "src": "img/ctv_ax_hem2.webp",
   "cap": "CT venogram, upper part of the hemorrhage",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 764.0,
    "y": 307.2
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_cord": {
   "src": "img/ctv_ax_cord.webp",
   "cap": "CT venogram, parietal surface veins",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 764.0,
    "y": 307.2
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_ax_top": {
   "src": "img/ctv_ax_top.webp",
   "cap": "CT venogram, top of the brain",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 536.3,
    "y": 605.3
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_zoom_delta": {
   "src": "img/ctv_zoom_delta.webp",
   "cap": "CT venogram, close view of the back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1400,
    "mm": 0.03,
    "x": 779.5,
    "y": 1069.8
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_zoom_delta_cor": {
   "src": "img/ctv_zoom_delta_cor.webp",
   "cap": "CT venogram, close coronal view of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1400,
    "mm": 0.04
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_zoom_ts": {
   "src": "img/ctv_zoom_ts.webp",
   "cap": "CT venogram, close view of the transverse sinuses",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1375,
    "mm": 0.08,
    "x": 170.0,
    "y": 615.2
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_sag_mid": {
   "src": "img/ctv_sag_mid.webp",
   "cap": "CT venogram, midline, sagittal",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1818,
    "h": 1509,
    "mm": 0.11,
    "x": 309.9,
    "y": 450.8
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_cor_delta": {
   "src": "img/ctv_cor_delta.webp",
   "cap": "CT venogram, coronal, back of the midline sinus",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1520,
    "mm": 0.1,
    "x": 1246.9,
    "y": 1186.5
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_mip_side": {
   "src": "img/ctv_mip_side.webp",
   "cap": "CT venogram, all vessels from the side",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1818,
    "h": 1509,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_mip_sag": {
   "src": "img/ctv_mip_sag.webp",
   "cap": "CT venogram, midline, 30 mm slab",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1818,
    "h": 1509,
    "mm": 0.11
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_mip_front": {
   "src": "img/ctv_mip_front.webp",
   "cap": "CT venogram, all vessels from the front",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1720,
    "h": 1600,
    "mm": 0.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_mip_top": {
   "src": "img/ctv_mip_top.webp",
   "cap": "CT venogram, all vessels from above",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1600,
    "h": 1960,
    "mm": 0.1
   },
   "pre": {
    "cap": "CT venogram."
   }
  },
  "s_ctv_mip_ts": {
   "src": "img/ctv_mip_ts.webp",
   "cap": "CT venogram, transverse sinuses, 26 mm slab",
   "credit": "Paired CT-MRI dataset, Yao S, Tan Y, Wang J, doi:10.5281/zenodo.17486320 (CC BY 4.0), modified for teaching.",
   "px": {
    "w": 1667,
    "h": 1378,
    "mm": 0.09
   },
   "pre": {
    "cap": "CT venogram."
   }
  }
 },
 "credits": [
  "A paired head CT-MRI dataset for cross-modality image synthesis (Yao S, Tan Y, Wang J; doi:10.5281/zenodo.17486320; CC BY 4.0), vestibular schwannoma group, sub-10, a woman of 31: plain CT and contrast MRI of the CT studies of this case, modified for teaching. Added or changed: hemorrhage and edema at the place of the case’s MRI, 3 to 4 mm of shift (elastic model), dense clot in the back two thirds of the superior sagittal sinus, the right transverse and upper right sigmoid sinus and one surface vein; for the venogram, contrast in all open vessels of her contrast MRI and in the walls of the closed sinuses, right surface veins widened. Her small tumor of the right hearing nerve was taken out, and the head was scaled to the head of the MRI (0.93, 0.98 and 1.04 in the three directions)."
 ]
});
