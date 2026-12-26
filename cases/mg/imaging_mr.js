/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "mg",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT CONTRAST",
   "short": "MRI",
   "when": "Day 0 · 13:20",
   "main": "ax",
   "first": "dwi",
   "layout": 3,
   "start": [
    0,
    -18,
    40
   ],
   "series": [
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "mg/mri_dwi",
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
     "vol": "mg/mri_adc",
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
     "vol": "mg/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "mg/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "mg/mri_swi",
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
     "vol": "mg/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "No diffusion change in the brainstem",
     "s": "DWI and ADC normal; nothing to explain slurred speech or double vision",
     "w": [
      0,
      -28,
      -34
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 9,
     "normal": true
    },
    {
     "t": "No diffusion change in either hemisphere",
     "s": "",
     "w": [
      0,
      -18,
      24
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 20,
     "normal": true
    },
    {
     "t": "A few small white-matter spots",
     "s": "bright on FLAIR, under 5 mm, both sides, usual at 71 years (Fazekas grade 1 of 3)",
     "w": [
      20.0,
      6.0,
      22.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Thin caps on both frontal horns",
     "s": "age-related",
     "w": [
      22.0,
      28.0,
      5.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Mild loss of brain volume for age",
     "s": "",
     "w": [
      0,
      -18,
      40
     ],
     "series": "t1",
     "plane": "ax",
     "r": 20,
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
   "cap": "<b>Nothing here explains his speech.</b> <b>a</b> to <b>d</b>, DWI from the medulla up: no stroke. <b>e</b> to <b>g</b>, FLAIR: a few small white-matter spots, usual for 71 years. <b>h</b>, SWI: no bleeding.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>d</b>, DWI; <b>e</b> to <b>g</b>, FLAIR; <b>h</b>, SWI."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day −1.</b> A real scan of a healthy man of his age, nothing added. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0."
 ]
});
