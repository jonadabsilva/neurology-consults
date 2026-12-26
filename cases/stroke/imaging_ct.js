/* CT studies, imaging agent CT. FORMAT.md section 8, docs/VIEWER.md. Notes for authors: work/img_ct/NOTES_stroke.md */
CASEPACK({
 "id": "stroke",
 "studies": {
  "ct": {
   "title": "CT HEAD WITHOUT CONTRAST",
   "short": "CT",
   "main": "ax",
   "first": "ct",
   "series": [
    {
     "k": "ct",
     "label": "AX CT",
     "sub": "2 mm",
     "vol": "stroke/ct_head",
     "plane": "ax",
     "needs": [
      "ct-head",
      "ct-head-wwo",
      "cta-ctp"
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
       "n": "Stroke",
       "win": [
        35,
        35
       ]
      },
      {
       "n": "Dense vessel",
       "win": [
        45,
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
     "t": "Dense left middle cerebral artery",
     "s": "12 mm long · 52 HU (normal blood here 38 HU)",
     "w": [
      -26.4,
      5.6,
      -17.6
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      45,
      60
     ]
    },
    {
     "t": "Left insular ribbon lost",
     "s": "cortex 23 HU, right side 29 HU",
     "w": [
      -38.3,
      2.5,
      -1.4
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      35,
      35
     ],
     "slab": 3
    },
    {
     "t": "Left lentiform nucleus faint",
     "s": "29 HU, right side 32 HU",
     "w": [
      -27.9,
      -2.5,
      2.0
     ],
     "series": "ct",
     "plane": "ax",
     "win": [
      35,
      35
     ],
     "slab": 3
    }
   ],
   "note": "Real plain CT of a man with a left M1 occlusion. The dark left putamen is his own; the density of the clot and the loss of the insular ribbon were strengthened for teaching.",
   "credit": "CT: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: clot density, insular ribbon and lentiform nucleus."
  },
  "cta": {
   "title": "CT ANGIOGRAPHY, HEAD",
   "short": "CTA",
   "main": "ax",
   "first": "cta",
   "series": [
    {
     "k": "cta",
     "label": "AX CTA",
     "sub": "0.45 mm",
     "vol": "stroke/cta_head",
     "plane": "ax",
     "needs": [
      "cta-head",
      "cta-hn",
      "cta-ctp"
     ],
     "win": [
      200,
      500
     ],
     "rot": {
      "vol": "stroke/cta_rot",
      "win": [
       190,
       300
      ],
      "step": 5
     }
    },
    {
     "k": "mip",
     "label": "CTA, 20 mm slab",
     "sub": "maximum intensity",
     "vol": "stroke/cta_head",
     "plane": "ax",
     "needs": [
      "cta-head",
      "cta-hn",
      "cta-ctp"
     ],
     "win": [
      200,
      400
     ],
     "slab": {
      "mode": "mip",
      "mm": 20
     }
    }
   ],
   "findings": [
    {
     "t": "Left M1 cut-off",
     "s": "12 mm beyond the end of the carotid artery",
     "w": [
      -21.8,
      3.0,
      -17.6
     ],
     "series": "cta",
     "plane": "ax",
     "slab": 8
    },
    {
     "t": "Left middle cerebral branches refilled from behind",
     "s": "good collaterals: more than half of the territory",
     "w": [
      -45.4,
      1.6,
      -4.2
     ],
     "series": "cta",
     "plane": "ax",
     "slab": 20
    }
   ],
   "note": "Real and unmodified CT angiogram of the same man, head only (the source has no neck). The rotating view has the bone removed by subtraction of the plain CT.",
   "credit": "CTA: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: bone removed in the rotating view."
  },
  "ctp": {
   "title": "CT PERFUSION, BRAIN",
   "short": "Perfusion",
   "main": "ax",
   "first": "tmax",
   "layout": 3,
   "series": [
    {
     "k": "tmax",
     "label": "Tmax",
     "sub": "arrival delay",
     "vol": "stroke/ctp_tmax",
     "cmap": "tmax",
     "win": [
      6,
      12
     ],
     "unit": "s",
     "over": "ct/ct",
     "alpha": 0.8,
     "needs": [
      "ctp",
      "cta-ctp"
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
     "vol": "stroke/ctp_cbf",
     "cmap": "cbf",
     "win": [
      30,
      60
     ],
     "unit": "mL/100 g/min",
     "over": "ct/ct",
     "alpha": 1,
     "needs": [
      "ctp",
      "cta-ctp"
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
     "vol": "stroke/ctp_cbv",
     "cmap": "cbv",
     "win": [
      3,
      6
     ],
     "unit": "mL/100 g",
     "over": "ct/ct",
     "alpha": 1,
     "needs": [
      "ctp",
      "cta-ctp"
     ],
     "plane": "ax"
    },
    {
     "k": "mtt",
     "label": "MTT",
     "sub": "transit time",
     "vol": "stroke/ctp_mtt",
     "cmap": "tmax",
     "win": [
      6,
      12
     ],
     "unit": "s",
     "over": "ct/ct",
     "alpha": 0.8,
     "needs": [
      "ctp",
      "cta-ctp"
     ],
     "plane": "ax"
    },
    {
     "k": "mask",
     "label": "Core and penumbra",
     "sub": "CBF < 30%, Tmax > 6 s",
     "vol": "stroke/ctp_mask",
     "cmap": "mask",
     "labels": [
      "Core",
      "Penumbra"
     ],
     "over": "ct/ct",
     "alpha": 0.55,
     "needs": [
      "ctp",
      "cta-ctp"
     ],
     "plane": "ax"
    },
    {
     "k": "cine",
     "label": "Contrast arriving, second by second",
     "sub": "bone removed, 36 mm slab",
     "kind": "stack",
     "vol": "stroke/ctp_cine",
     "fps": 6,
     "hold": 22,
     "mm": 0.3333,
     "letters": [
      "R",
      "L",
      "A",
      "P"
     ],
     "needs": [
      "ctp",
      "cta-ctp"
     ]
    }
   ],
   "findings": [
    {
     "t": "Core: flow below 30% of normal",
     "s": "14 mL",
     "w": [
      -29.5,
      -3.7,
      5.4
     ],
     "series": "cbf",
     "plane": "ax"
    },
    {
     "t": "Penumbra: Tmax above 6 s outside the core",
     "s": "104 mL (Tmax > 6 s in all: 118 mL)",
     "w": [
      -52.8,
      -20.1,
      7.0
     ],
     "series": "tmax",
     "plane": "ax"
    },
    {
     "t": "Left branches still empty",
     "s": "15 s after the start; the right side is full",
     "series": "cine",
     "plane": "st",
     "frame": 15,
     "xy": [
      372,
      235
     ],
     "r": 26
    },
    {
     "t": "Left branches refilled late",
     "s": "27 s, from the pial collaterals",
     "series": "cine",
     "plane": "st",
     "frame": 27,
     "xy": [
      372,
      235
     ],
     "r": 26
    }
   ],
   "note": "Perfusion maps and source frames of the same man. Flow is scaled to a normal mean of 46 mL/100 g/min on the healthy side, the core was enlarged from about 4 to 14 mL to include the insula, and the delay was rescaled by 3%.",
   "credit": "CT perfusion: Riedel EO, de la Rosa E, et al. ISLES'24, <a href=\"https://doi.org/10.5281/zenodo.17652035\">doi:10.5281/zenodo.17652035</a>, CC BY-NC-SA 4.0 · <b>modified for teaching</b>: maps rescaled, core enlarged."
  }
 },
 "images": {
  "k_ct": {
   "src": "img/k_ct.webp",
   "cap": "Plain CT at arrival. a, b, Dense left middle cerebral artery (arrows): the clot itself. c, d, The same scan in a narrow window at the level of the basal ganglia: the left insular ribbon (upper arrow) and the left lentiform nucleus (lower arrow) have lost their edge against the white matter; compare the right side. No blood.",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "Plain CT at arrival, standard window (a, b) and narrow window (c, d)."
   }
  },
  "k_cta": {
   "src": "img/k_cta.webp",
   "cap": "CT angiogram. a, b, Axial and coronal slabs: the left middle cerebral artery stops (arrows). c, d, The perfusion scan at 15 and 27 seconds: the left branches are empty when the right ones are full, then fill late and from behind (arrow): good collaterals.",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT angiogram, axial (a) and coronal (b) slabs; contrast arriving at 15 seconds (c) and 27 seconds (d)."
   }
  },
  "k_ctp": {
   "src": "img/k_ctp.webp",
   "cap": "CT perfusion at the level of the basal ganglia. a, Blood flow. b, Blood volume. c, Arrival delay (Tmax). d, Core (crimson, 14 mL: flow below 30% of normal) and penumbra (blue, 104 mL: Tmax above 6 seconds).",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "pre": {
    "cap": "CT perfusion: flow (a), volume (b), arrival delay (c), summary map (d)."
   }
  },
  "s_ct_ax_mca": {
   "src": "img/ct_ax_mca.webp",
   "cap": "Plain CT at the level of the middle cerebral artery, brain window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 911.0,
    "y": 613.8
   }
  },
  "s_ct_ax_mca_narrow": {
   "src": "img/ct_ax_mca_narrow.webp",
   "cap": "Plain CT at the level of the middle cerebral artery, narrow window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 911.0,
    "y": 613.8
   }
  },
  "s_ct_ax_bg": {
   "src": "img/ct_ax_bg.webp",
   "cap": "Plain CT at the basal ganglia, brain window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 1013.5,
    "y": 639.6
   }
  },
  "s_ct_ax_bg_narrow": {
   "src": "img/ct_ax_bg_narrow.webp",
   "cap": "Plain CT at the basal ganglia, stroke window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 1013.5,
    "y": 639.6
   }
  },
  "s_ct_ax_cr": {
   "src": "img/ct_ax_cr.webp",
   "cap": "Plain CT above the basal ganglia, brain window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ct_ax_cr_narrow": {
   "src": "img/ct_ax_cr_narrow.webp",
   "cap": "Plain CT above the basal ganglia, stroke window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ct_zoom_mca": {
   "src": "img/ct_zoom_mca.webp",
   "cap": "Plain CT, close view of the circle of Willis",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1680,
    "h": 1440,
    "mm": 0.05,
    "x": 1051.7,
    "y": 745.5
   }
  },
  "s_ct_zoom_bg_narrow": {
   "src": "img/ct_zoom_bg_narrow.webp",
   "cap": "Plain CT, close view of the basal ganglia, stroke window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0667,
    "x": 1310.7,
    "y": 582.9
   }
  },
  "s_ct_zoom_bg": {
   "src": "img/ct_zoom_bg.webp",
   "cap": "Plain CT, close view of the basal ganglia, brain window",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1679,
    "h": 1439,
    "mm": 0.0667,
    "x": 1310.7,
    "y": 582.9
   }
  },
  "s_ct_ax_pf": {
   "src": "img/ct_ax_pf.webp",
   "cap": "Plain CT, posterior fossa",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ct_ax_top": {
   "src": "img/ct_ax_top.webp",
   "cap": "Plain CT near the vertex",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_cta_sag_left": {
   "src": "img/cta_sag_left.webp",
   "cap": "cta_sag_left",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1583,
    "h": 1250,
    "mm": 0.12
   }
  },
  "s_cta_sag_right": {
   "src": "img/cta_sag_right.webp",
   "cap": "cta_sag_right",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1583,
    "h": 1250,
    "mm": 0.12
   }
  },
  "s_cta_ax_mip": {
   "src": "img/cta_ax_mip.webp",
   "cap": "CT angiogram, axial slab at the circle of Willis",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 876.0,
    "y": 646.9
   }
  },
  "s_cta_zoom_cut": {
   "src": "img/cta_zoom_cut.webp",
   "cap": "CT angiogram, close view of the left middle cerebral artery",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1800,
    "h": 1500,
    "mm": 0.05,
    "x": 1136.3,
    "y": 743.6
   }
  },
  "s_cta_cor_mip": {
   "src": "img/cta_cor_mip.webp",
   "cap": "CT angiogram, coronal slab",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1250,
    "mm": 0.12,
    "x": 902.3,
    "y": 898.0
   }
  },
  "s_cta_ax_mip_upper": {
   "src": "img/cta_ax_mip_upper.webp",
   "cap": "CT angiogram, axial slab above the circle of Willis",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 1073.4,
    "y": 643.2
   }
  },
  "s_cta_lat_left": {
   "src": "img/cta_lat_left.webp",
   "cap": "Vessels of the left hemisphere from the side",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   }
  },
  "s_cta_lat_right": {
   "src": "img/cta_lat_right.webp",
   "cap": "Vessels of the right hemisphere from the side",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1727,
    "h": 1364,
    "mm": 0.11
   }
  },
  "s_cta_front": {
   "src": "img/cta_front.webp",
   "cap": "All vessels from the front",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1638,
    "h": 1429,
    "mm": 0.105
   }
  },
  "s_cta_top": {
   "src": "img/cta_top.webp",
   "cap": "All vessels from above",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1455,
    "h": 1727,
    "mm": 0.11
   }
  },
  "s_cine_t12": {
   "src": "img/cine_t12.webp",
   "cap": "Contrast arriving, second 12",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_cine_t15": {
   "src": "img/cine_t15.webp",
   "cap": "Contrast arriving, second 15",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_cine_t18": {
   "src": "img/cine_t18.webp",
   "cap": "Contrast arriving, second 18",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_cine_t22": {
   "src": "img/cine_t22.webp",
   "cap": "Contrast arriving, second 22",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_cine_t27": {
   "src": "img/cine_t27.webp",
   "cap": "Contrast arriving, second 27",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_cine_t35": {
   "src": "img/cine_t35.webp",
   "cap": "Contrast arriving, second 35",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1584,
    "h": 1854,
    "mm": 0.1111
   }
  },
  "s_ctp_tmax_bg": {
   "src": "img/ctp_tmax_bg.webp",
   "cap": "CT perfusion, Tmax, basal ganglia",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_tmax_bg_on_ct": {
   "src": "img/ctp_tmax_bg_on_ct.webp",
   "cap": "CT perfusion, Tmax, basal ganglia, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_cbf_bg": {
   "src": "img/ctp_cbf_bg.webp",
   "cap": "CT perfusion, blood flow, basal ganglia",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_cbf_bg_on_ct": {
   "src": "img/ctp_cbf_bg_on_ct.webp",
   "cap": "CT perfusion, blood flow, basal ganglia, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_cbv_bg": {
   "src": "img/ctp_cbv_bg.webp",
   "cap": "CT perfusion, blood volume, basal ganglia",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_cbv_bg_on_ct": {
   "src": "img/ctp_cbv_bg_on_ct.webp",
   "cap": "CT perfusion, blood volume, basal ganglia, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_mtt_bg": {
   "src": "img/ctp_mtt_bg.webp",
   "cap": "CT perfusion, transit time, basal ganglia",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_mtt_bg_on_ct": {
   "src": "img/ctp_mtt_bg_on_ct.webp",
   "cap": "CT perfusion, transit time, basal ganglia, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_mask_bg": {
   "src": "img/ctp_mask_bg.webp",
   "cap": "CT perfusion, core and penumbra, basal ganglia",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12,
    "x": 945.1,
    "y": 684.8
   }
  },
  "s_ctp_tmax_cr": {
   "src": "img/ctp_tmax_cr.webp",
   "cap": "CT perfusion, Tmax, corona radiata",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_tmax_cr_on_ct": {
   "src": "img/ctp_tmax_cr_on_ct.webp",
   "cap": "CT perfusion, Tmax, corona radiata, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_cbf_cr": {
   "src": "img/ctp_cbf_cr.webp",
   "cap": "CT perfusion, blood flow, corona radiata",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_cbf_cr_on_ct": {
   "src": "img/ctp_cbf_cr_on_ct.webp",
   "cap": "CT perfusion, blood flow, corona radiata, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_cbv_cr": {
   "src": "img/ctp_cbv_cr.webp",
   "cap": "CT perfusion, blood volume, corona radiata",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_cbv_cr_on_ct": {
   "src": "img/ctp_cbv_cr_on_ct.webp",
   "cap": "CT perfusion, blood volume, corona radiata, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_mtt_cr": {
   "src": "img/ctp_mtt_cr.webp",
   "cap": "CT perfusion, transit time, corona radiata",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_mtt_cr_on_ct": {
   "src": "img/ctp_mtt_cr_on_ct.webp",
   "cap": "CT perfusion, transit time, corona radiata, over the plain CT",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  },
  "s_ctp_mask_cr": {
   "src": "img/ctp_mask_cr.webp",
   "cap": "CT perfusion, core and penumbra, corona radiata",
   "credit": "CT, CTA and CT perfusion of the ISLES'24 dataset (CC BY-NC-SA 4.0; derived images here carry the same license), modified for teaching.",
   "px": {
    "w": 1433,
    "h": 1700,
    "mm": 0.12
   }
  }
 },
 "credits": [
  "ISLES'24, A Real-World Longitudinal Multimodal Stroke Dataset (Riedel EO, de la Rosa E, et al.; doi:10.5281/zenodo.17652035; CC BY-NC-SA 4.0), one patient: plain CT, CT angiogram and CT perfusion of the stroke case, modified for teaching. The derived volumes and pictures are shared under the same license."
 ]
});
