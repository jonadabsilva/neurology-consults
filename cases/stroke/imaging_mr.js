/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "stroke",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT CONTRAST",
   "short": "MRI",
   "when": "Day 1 · 09:20",
   "main": "ax",
   "first": "dwi",
   "layout": 3,
   "start": [
    0,
    -18,
    50
   ],
   "outline": "stroke/mri_les",
   "series": [
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "stroke/mri_dwi",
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
     "vol": "stroke/mri_adc",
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
     "sub": "0.8 mm, multiplanar",
     "vol": "stroke/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "stroke/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "stroke/mri_swi",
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
     "vol": "stroke/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Infarct in the left lentiform nucleus",
     "s": "18 mL in all; DWI bright, ADC low",
     "w": [
      -30.4,
      -3.2,
      4.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 7
    },
    {
     "t": "Left insular cortex",
     "s": "",
     "w": [
      -30.4,
      1.6,
      1.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Left corona radiata",
     "s": "upper end of the same infarct",
     "w": [
      -22.4,
      -9.6,
      17.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "The rest of the left middle cerebral artery territory is normal",
     "s": "frontal, temporal and parietal cortex saved",
     "w": [
      -52,
      -30,
      24
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 20,
     "normal": true
    },
    {
     "t": "No hemorrhage",
     "s": "SWI clean",
     "w": [
      -30.4,
      -3.2,
      4.0
     ],
     "series": "swi",
     "plane": "ax",
     "r": 9,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0) · ISLES 2024 (CC BY-NC-SA 4.0)"
  }
 },
 "images": {
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>What was lost, and what was saved.</b> <b>a</b> to <b>d</b>, DWI: a small infarct, 18 mL, in the left insula, lentiform nucleus and corona radiata (arrows). <b>e</b>, ADC is dark; <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, SWI: no blood.",
   "credit": "OpenNeuro ds000221 (CC0) · ISLES 2024 (CC BY-NC-SA 4.0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>d</b>, DWI; <b>e</b>, ADC; <b>f</b>, FLAIR; <b>g</b>, T2; <b>h</b>, SWI."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 1 · 09:20.</b> DWI and ADC are the real follow-up scan of the same patient as the CT; the infarct was extended from the lentiform nucleus over the insula. FLAIR, T2, T1 and SWI are a volunteer fitted to this brain. Patient: ISLES 2024 (Riedel, de la Rosa et al.), sub-stroke0054, doi:10.5281/zenodo.17652035, CC BY-NC-SA 4.0: real follow-up DWI and ADC, infarct extended over the insula for teaching. FLAIR, T2, T1 and SWI: volunteer of ds000221 (CC0) fitted to this brain, same infarct drawn in."
 ]
});
