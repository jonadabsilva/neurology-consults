/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "park",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT CONTRAST",
   "short": "MRI",
   "when": "Day 9",
   "main": "sag",
   "first": "t1",
   "layout": 3,
   "start": [
    14,
    -18,
    20
   ],
   "series": [
    {
     "k": "t1",
     "label": "SAG 3D T1 MPRAGE",
     "sub": "1 mm, multiplanar",
     "vol": "park/mri_t1",
     "win": [
      0.45,
      0.9
     ],
     "plane": "sag"
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "park/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "park/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "park/mri_swi",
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
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "park/mri_dwi",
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
     "vol": "park/mri_adc",
     "win": [
      0.95,
      1.7
     ],
     "unit": "x10⁻³ mm²/s",
     "pair": "dwi"
    }
   ],
   "findings": [
    {
     "t": "Small midbrain with a concave upper border",
     "s": "midsagittal area 62 mm2 (this brain before reshaping: 119 mm2)",
     "w": [
      0,
      -22,
      -11
     ],
     "series": "t1",
     "plane": "sag",
     "r": 3
    },
    {
     "t": "Pons of normal size",
     "s": "490 mm2; midbrain to pons 0.13",
     "w": [
      0,
      -27,
      -31
     ],
     "series": "t1",
     "plane": "sag",
     "r": 9
    },
    {
     "t": "Wide third ventricle",
     "s": "12 mm",
     "w": [
      0,
      -14,
      2
     ],
     "series": "t1",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Thin superior cerebellar peduncles",
     "s": "2.8 mm (middle peduncle 9.1 mm); MR parkinsonism index 26",
     "w": [
      -6.5,
      -44,
      -26
     ],
     "series": "t1",
     "plane": "cor",
     "r": 2.5
    },
    {
     "t": "No putaminal rim, no hot cross bun",
     "s": "putamen on both sides and pons normal on T2 and SWI",
     "w": [
      0,
      -27,
      -31
     ],
     "series": "t2",
     "plane": "ax",
     "r": 9,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  }
 },
 "images": {
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>The hummingbird.</b> <b>a</b>, midsagittal T1. <b>b</b>, the upper border of the midbrain is concave (arrow). <b>c</b>, outlines: midbrain 62 mm², pons 490 mm², ratio 0.13. <b>d</b>, a normal midbrain, 119 mm². <b>e</b>, T2 through the midbrain; <b>f</b>, wide third ventricle on FLAIR; <b>g</b>, coronal T1; <b>h</b>, SWI.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>c</b>, midsagittal T1; <b>d</b>, midsagittal T1 of a healthy person; <b>e</b>, T2; <b>f</b>, FLAIR; <b>g</b>, coronal T1; <b>h</b>, SWI."
   }
  },
  "k_midbrain": {
   "src": "img/k_midbrain.webp",
   "cap": "<b>Measure it.</b> Midbrain and pons on the midsagittal slice, same scale. <b>a</b>, this patient: 62 and 490 mm² (ratio 0.13). <b>b</b>, healthy: 119 and 507 mm² (ratio 0.23).",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "Midsagittal T1, same scale. <b>a</b>, this patient; <b>b</b>, a healthy person."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 9.</b> A real scan of a healthy man of his age; the midbrain, the third ventricle and the superior cerebellar peduncles were reshaped by a smooth deformation. Signal is untouched. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Midbrain reshaped digitally for teaching."
 ]
});
