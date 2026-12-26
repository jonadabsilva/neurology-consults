/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "cvst",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT AND WITH CONTRAST",
   "short": "MRI",
   "when": "Day 0 · 11:00",
   "main": "ax",
   "first": "flair",
   "layout": 3,
   "start": [
    0,
    -18,
    10
   ],
   "outline": "cvst/mri_les",
   "series": [
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "cvst/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "cvst/mri_dwi",
     "win": [
      400,
      800
     ],
     "pair": "adc"
    },
    {
     "k": "adc",
     "label": "AX ADC",
     "sub": "x10⁻³ mm²/s",
     "vol": "cvst/mri_adc",
     "win": [
      0.95,
      1.7
     ],
     "unit": "x10⁻³ mm²/s",
     "pair": "dwi"
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "cvst/mri_swi",
     "win": [
      215,
      430
     ],
     "presets": [
      {
       "n": "SWI",
       "win": [
        215,
        430
       ]
      }
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "cvst/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "t1",
     "label": "SAG 3D T1 MPRAGE",
     "sub": "1 mm, multiplanar",
     "vol": "cvst/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1 MPRAGE + contrast",
     "sub": "1 mm, multiplanar",
     "vol": "cvst/mri_t1post",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Hemorrhage, right frontal and parietal lobe next to the midline",
     "s": "25 mL; dark on T2 and SWI",
     "w": [
      18,
      -18,
      40
     ],
     "series": "swi",
     "plane": "ax",
     "r": 11
    },
    {
     "t": "Edema around the hemorrhage",
     "s": "with the hemorrhage 77 mL; ADC raised",
     "w": [
      33,
      2,
      36
     ],
     "series": "flair",
     "plane": "ax",
     "r": 6
    },
    {
     "t": "Mixed diffusion at the edge",
     "s": "small patches with low ADC in the cortex, most of the edema has high ADC",
     "w": [
      32.0,
      13.6,
      45.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Clot in the superior sagittal sinus",
     "s": "bright on T1 instead of black; the flow void is gone on T2",
     "w": [
      1,
      -79,
      50
     ],
     "series": "t1",
     "plane": "sag",
     "r": 3
    },
    {
     "t": "Clot in the right transverse and sigmoid sinus",
     "s": "bright on T1; the left side is open",
     "w": [
      27,
      -83,
      -14
     ],
     "series": "t1",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Clotted cortical vein",
     "s": "thick dark cord on SWI, right parietal, 5 cm long",
     "w": [
      21.6,
      -55.2,
      47.2
     ],
     "series": "swi",
     "plane": "ax",
     "r": 3
    },
    {
     "t": "Empty delta sign",
     "s": "after contrast the wall of the sinus is bright, the clot inside is not",
     "w": [
      1,
      -66,
      58
     ],
     "series": "t1post",
     "plane": "cor",
     "r": 4
    },
    {
     "t": "Right hemisphere: does not follow an arterial territory",
     "s": "crosses the border between anterior and middle cerebral artery, spares the deep nuclei",
     "w": [
      20,
      -17,
      42
     ],
     "series": "flair",
     "plane": "cor",
     "r": 14
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  },
  "mrv": {
   "title": "MR VENOGRAPHY OF THE HEAD",
   "short": "MRV",
   "when": "Day 0 · 11:00",
   "main": "rot",
   "first": "mrv",
   "layout": 1,
   "series": [
    {
     "k": "mrv",
     "label": "3D MRV",
     "sub": "0.8 mm, 3D",
     "vol": "cvst/mrv_mrv",
     "win": [
      430,
      780
     ],
     "rot": {
      "vol": "cvst/mrv_mrv",
      "win": [
       460,
       840
      ],
      "step": 3
     },
     "slab": {
      "mode": "mip",
      "mm": 30
     },
     "plane": "sag",
     "start": [
      0,
      -30,
      10
     ]
    }
   ],
   "findings": [
    {
     "t": "No flow in the superior sagittal sinus",
     "s": "from the coronal suture back",
     "w": [
      1,
      -60,
      62
     ],
     "series": "mrv",
     "plane": "sag",
     "r": 4
    },
    {
     "t": "No flow in the right transverse and sigmoid sinus",
     "s": "",
     "w": [
      40,
      -72,
      -14
     ],
     "series": "mrv",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Open: left transverse and sigmoid sinus, straight sinus",
     "s": "",
     "w": [
      -40,
      -70,
      -14
     ],
     "series": "mrv",
     "plane": "ax",
     "r": 8,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  },
  "mrv_normal": {
   "title": "MR VENOGRAPHY, HEALTHY PERSON FOR COMPARISON",
   "short": "MRV normal",
   "when": "Reference",
   "main": "rot",
   "first": "mrv",
   "layout": 1,
   "series": [
    {
     "k": "mrv",
     "label": "3D MRV",
     "sub": "0.8 mm, 3D",
     "vol": "cvst/mrv_normal_mrv",
     "win": [
      430,
      780
     ],
     "rot": {
      "vol": "cvst/mrv_normal_mrv",
      "win": [
       460,
       840
      ],
      "step": 3
     },
     "slab": {
      "mode": "mip",
      "mm": 30
     },
     "plane": "sag",
     "start": [
      0,
      -30,
      10
     ]
    }
   ],
   "findings": [],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  }
 },
 "images": {
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>Venous infarct with hemorrhage.</b> <b>a</b>, FLAIR: edema (arrow) around the blood; <b>b</b>, T2; <b>c</b>, DWI; <b>d</b>, ADC: high in the edema, low in small patches of cortex. <b>e</b>, SWI: blood is black (arrow). <b>f</b>, SWI: a clotted cortical vein, a thick dark cord (arrow). <b>g</b>, <b>h</b>, T1: bright clot in the superior sagittal and right transverse sinus (arrows).",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b>, FLAIR; <b>b</b>, T2; <b>c</b>, DWI; <b>d</b>, ADC; <b>e</b>, <b>f</b>, SWI; <b>g</b>, <b>h</b>, T1."
   }
  },
  "k_mri_post": {
   "src": "img/k_mri_post.webp",
   "cap": "<b>Empty delta.</b> T1 before (<b>a</b>, <b>c</b>) and after contrast (<b>b</b>, <b>d</b>): the wall of the sinus lights up around a clot that does not (arrows).",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "T1 before (<b>a</b>, <b>c</b>) and after contrast (<b>b</b>, <b>d</b>)."
   }
  },
  "k_mrv": {
   "src": "img/k_mrv.webp",
   "cap": "<b>What is missing.</b> <b>a</b> to <b>c</b>, this patient, from the front, from the side and oblique: no superior sagittal sinus behind the coronal suture, no right transverse or sigmoid sinus. <b>d</b> to <b>f</b>, a healthy woman, same views.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MR venography, <b>a</b>, front; <b>b</b>, side; <b>c</b>, oblique; <b>d</b> to <b>f</b>, a healthy person, same views."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 0 · 11:00.</b> A real scan of a healthy woman of her age; the clots, the hemorrhage, the edema and the contrast enhancement were added digitally in every sequence. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Disease added digitally for teaching.",
  "<b>MRI study “MRV”, Day 0 · 11:00.</b> Computed from the flow voids and veins of the same head, with the blocked sinuses removed. Venography computed from the flow voids and SWI veins of ds000221 volunteers (CC0).",
  "<b>MRI study “MRV normal”, Reference.</b> A healthy woman of 20 to 25 years; computed from the flow voids and veins of her own scan. Venography computed from the flow voids and SWI veins of ds000221 volunteers (CC0)."
 ]
});
