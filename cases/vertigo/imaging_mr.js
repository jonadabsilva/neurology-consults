/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "vertigo",
 "studies": {
  "mri1": {
   "title": "MRI BRAIN WITHOUT CONTRAST",
   "short": "MRI",
   "when": "Day 0 · 19:05",
   "main": "ax",
   "first": "dwi",
   "layout": 3,
   "start": [
    0,
    -30,
    10
   ],
   "series": [
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "vertigo/mri1_dwi",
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
     "vol": "vertigo/mri1_adc",
     "win": [
      0.95,
      1.7
     ],
     "unit": "x10⁻³ mm²/s",
     "pair": "dwi"
    },
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "vertigo/mri1_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "vertigo/mri1_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "vertigo/mri1_swi",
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
     "k": "t1",
     "label": "SAG 3D T1 MPRAGE",
     "sub": "1 mm, multiplanar",
     "vol": "vertigo/mri1_t1",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Cerebellum: no diffusion change",
     "s": "DWI and ADC equal on both sides (ADC 0.69)",
     "w": [
      -20,
      -66,
      -44
     ],
     "series": "dwi",
     "plane": "ax",
     "normal": true
    },
    {
     "t": "Left vertebral artery (V4): no flow void",
     "s": "grey on T2 and bright on FLAIR instead of black; the right one is normal",
     "w": [
      -13.4,
      -40.5,
      -52
     ],
     "series": "t2",
     "plane": "ax",
     "r": 2.5,
     "from": "r"
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  },
  "mri2": {
   "title": "MRI BRAIN WITHOUT CONTRAST",
   "short": "MRI day 2",
   "when": "Day 2 · 06:45",
   "main": "ax",
   "first": "dwi",
   "layout": 3,
   "start": [
    0,
    -30,
    10
   ],
   "prior": "mri1",
   "outline": "vertigo/mri2_les",
   "series": [
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "vertigo/mri2_dwi",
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
     "vol": "vertigo/mri2_adc",
     "win": [
      0.95,
      1.7
     ],
     "unit": "x10⁻³ mm²/s",
     "pair": "dwi"
    },
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "vertigo/mri2_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "vertigo/mri2_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "vertigo/mri2_swi",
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
     "k": "t1",
     "label": "SAG 3D T1 MPRAGE",
     "sub": "1 mm, multiplanar",
     "vol": "vertigo/mri2_t1",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Acute infarct, left inferior cerebellar hemisphere",
     "s": "28 mL in all; DWI 2.2 times normal, ADC 0.49 (other side 0.69)",
     "w": [
      -22,
      -66,
      -44
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 14
    },
    {
     "t": "Infarct in the left side of the inferior vermis",
     "s": "sharp edge at the midline",
     "w": [
      -3,
      -60,
      -38
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Infarct in the left tonsil",
     "s": "lowest slices",
     "w": [
      -9,
      -52,
      -52
     ],
     "series": "flair",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Swelling is still mild",
     "s": "fourth ventricle open, folia on the left side closed",
     "w": [
      0,
      -45,
      -33
     ],
     "series": "t2",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Left vertebral artery (V4): no flow void",
     "s": "grey on T2 and bright on FLAIR instead of black; the right one is normal",
     "w": [
      -13.4,
      -40.5,
      -52
     ],
     "series": "t2",
     "plane": "ax",
     "r": 2.5,
     "from": "r"
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0) · ISLES 2022 (CC BY 4.0)"
  }
 },
 "images": {
  "k_mri1": {
   "src": "img/k_mri1.webp",
   "cap": "<b>Hour 11: diffusion is still normal.</b> <b>a</b> to <b>d</b>, DWI from the tonsils up; <b>e</b>, ADC; <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, DWI, coronal. Both cerebellar hemispheres look the same.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the cerebellum, hour 11. <b>a</b> to <b>d</b>, DWI; <b>e</b>, ADC; <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, DWI, coronal."
   }
  },
  "k_mri1_v4": {
   "src": "img/k_mri1_v4.webp",
   "cap": "<b>The clue on the negative scan.</b> Moving blood is black on T2. <b>a</b>, <b>b</b>, T2: the right vertebral artery is black, the left one (arrows) is grey. <b>c</b>, <b>d</b>, FLAIR: the left one is bright. It is blocked.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI at the level of the medulla, hour 11. <b>a</b>, <b>b</b>, T2; <b>c</b>, <b>d</b>, FLAIR."
   }
  },
  "k_mri2": {
   "src": "img/k_mri2.webp",
   "cap": "<b>Hour 47: infarct of the left posterior inferior cerebellar artery, 28 mL.</b> <b>a</b> to <b>d</b>, DWI from the tonsils up: tonsil, inferior vermis and inferior hemisphere are bright, with a sharp edge at the midline. <b>e</b>, ADC is dark (true restriction); <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, FLAIR, coronal.",
   "credit": "OpenNeuro ds000221 (CC0) · ISLES 2022 (CC BY 4.0), prepared for teaching",
   "pre": {
    "cap": "MRI of the cerebellum, day 2. <b>a</b> to <b>d</b>, DWI; <b>e</b>, ADC; <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, FLAIR, coronal."
   }
  },
  "k_mri_compare": {
   "src": "img/k_mri_compare.webp",
   "cap": "<b>Same patient, same slices.</b> DWI at hour 11 (<b>a</b>, <b>c</b>) and at hour 47 (<b>b</b>, <b>d</b>).",
   "credit": "OpenNeuro ds000221 (CC0) · ISLES 2022 (CC BY 4.0), prepared for teaching",
   "pre": {
    "cap": "DWI on day 0 (<b>a</b>, <b>c</b>) and on day 2 (<b>b</b>, <b>d</b>), same slices."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 0 · 19:05.</b> A real scan of a healthy volunteer of his age; only the signal of the left vertebral artery was changed (blocked, no flow void). Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0.",
  "<b>MRI study “MRI day 2”, Day 2 · 06:45.</b> The head is the same volunteer; the infarct is a real one from another patient (left posterior inferior cerebellar artery), moved into this cerebellum and drawn in every sequence with the signal of hour 47. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Infarct shape and signal: ISLES 2022 (Hernandez Petzsche et al.), doi:10.5281/zenodo.7153326, CC BY 4.0, modified for teaching."
 ]
});
