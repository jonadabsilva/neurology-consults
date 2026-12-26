/* CT of day 4. Built by work/thunder/ct4/js4.py from the scans of work/img_ct (see NOTES_thunder.md there). */
CASEPACK({
 "id": "thunder",
 "studies": {
  "ct4": {
   "title": "CT HEAD WITHOUT CONTRAST, DAY 4",
   "short": "CT day 4",
   "when": "Day 4 · 06:45",
   "main": "ax",
   "first": "ct4",
   "prior": "ct",
   "series": [
    {
     "k": "ct4",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "thunder/ct4_head",
     "plane": "ax",
     "needs": [
      "ct-head-4"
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
     "t": "Both frontal horns wider than on day 2",
     "s": "46 mm across, Evans index 0.34; it was 0.26",
     "w": [
      -3.0,
      18.0,
      10.7
     ],
     "series": "ct4",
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
     "t": "Third ventricle round",
     "s": "7 mm wide; on day 2 a slit of 3 mm",
     "w": [
      0.0,
      -3.0,
      -4.0
     ],
     "series": "ct4",
     "plane": "ax",
     "win": [
      40,
      80
     ],
     "r": 6,
     "slab": {
      "mode": "off",
      "mm": 10,
      "user": false
     }
    },
    {
     "t": "Left temporal horn open",
     "s": "6 mm; on day 2 a slit. The right one hides in the streaks of the coils",
     "w": [
      -33.4,
      -7.5,
      -23.0
     ],
     "series": "ct4",
     "plane": "ax",
     "win": [
      40,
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
     "t": "Coils in the aneurysm",
     "s": "no white blood around them",
     "w": [
      9.5,
      -0.4,
      -24.0
     ],
     "series": "ct4",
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
    }
   ],
   "note": "The plain CT of day 2 with wider ventricles and coils with computed metal streaks.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>"
  }
 },
 "images": {
  "k_ct4": {
   "src": "img/k_ct4.webp",
   "alt": "Four plain CT pictures, day 4 and day 2",
   "cap": "Plain CT, day 4 (a, c) and day 2 (b, d), the same levels. a, The frontal horns measure 46 mm across, Evans index 0.34; on day 2 (b) 0.26. c, The left temporal horn is open (arrow), and at the right carotid the upper edge of the coils is seen; on day 2 (d) the horn is a slit. No white blood.",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT, day 4 (a, c) and day 2 (b, d)."
   }
  },
  "s_ct4_ax_sella": {
   "src": "img/ct4_ax_sella.webp",
   "cap": "Plain CT, day 4, pituitary fossa",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 993.4,
    "y": 756.7
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_ax_amb": {
   "src": "img/ct4_ax_amb.webp",
   "cap": "Plain CT, day 4, midbrain and ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 707.3,
    "y": 757.7
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_ax_mid": {
   "src": "img/ct4_ax_mid.webp",
   "cap": "Plain CT, day 4, third ventricle, lower part",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 711.6,
    "y": 766.2
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_ax_bg": {
   "src": "img/ct4_ax_bg.webp",
   "cap": "Plain CT, day 4, basal ganglia and frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1467,
    "h": 1767,
    "mm": 0.12,
    "x": 703.5,
    "y": 585.5
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_ax_lv": {
   "src": "img/ct4_ax_lv.webp",
   "cap": "Plain CT, day 4, bodies of the lateral ventricles",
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
  "s_ct4_ax_cr": {
   "src": "img/ct4_ax_cr.webp",
   "cap": "Plain CT, day 4, corona radiata",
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
  "s_ct4_zoom_cist": {
   "src": "img/ct4_zoom_cist.webp",
   "cap": "Plain CT, day 4, close view of the suprasellar cistern",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667,
    "x": 1342.4,
    "y": 665.0
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_zoom_amb": {
   "src": "img/ct4_zoom_amb.webp",
   "cap": "Plain CT, day 4, close view of the ambient cisterns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667,
    "x": 802.7,
    "y": 541.5
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_zoom_horns": {
   "src": "img/ct4_zoom_horns.webp",
   "cap": "Plain CT, day 4, close view of the frontal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667,
    "x": 851.0,
    "y": 531.8
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_zoom_temp": {
   "src": "img/ct4_zoom_temp.webp",
   "cap": "Plain CT, day 4, close view of the temporal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667,
    "x": 1240.6,
    "y": 616.5
   },
   "pre": {
    "cap": "Plain CT."
   }
  },
  "s_ct4_cor_horns": {
   "src": "img/ct4_cor_horns.webp",
   "cap": "Plain CT, day 4, coronal through the frontal horns",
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
  "s_ct_zoom_temp": {
   "src": "img/ct_zoom_temp.webp",
   "cap": "Plain CT, day 2, close view of the temporal horns",
   "credit": "ISLES'24 dataset (doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.06666666666666667
   },
   "pre": {
    "cap": "Plain CT."
   }
  }
 },
 "credits": [
  "Plain CT of day 4: made from the same CT of sub-stroke0109 (ISLES'24, CC BY-NC-SA 4.0) with ventricles widened by an elastic model and coils with computed metal streaks. Same license."
 ]
});
