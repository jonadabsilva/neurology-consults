/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "status",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT AND WITH CONTRAST",
   "short": "MRI",
   "when": "Day 2",
   "main": "ax",
   "first": "flair",
   "layout": 3,
   "start": [
    -30,
    -40,
    4
   ],
   "outline": "status/mri_les",
   "series": [
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.9 mm, multiplanar",
     "vol": "status/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "status/mri_dwi",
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
     "vol": "status/mri_adc",
     "win": [
      0.95,
      1.7
     ],
     "unit": "x10⁻³ mm²/s",
     "pair": "dwi"
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "status/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "status/mri_swi",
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
     "vol": "status/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1 MPRAGE + contrast",
     "sub": "1 mm, multiplanar",
     "vol": "status/mri_t1post",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Old infarct, left temporal and parietal lobes",
     "s": "79 mL, filled with fluid, bright gliotic rim on FLAIR",
     "w": [
      -52.0,
      -32.0,
      10.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 16
    },
    {
     "t": "Bright cortical ribbon around and behind the old infarct",
     "s": "DWI 1.9 times normal, ADC low; crosses the border between middle and posterior cerebral artery",
     "w": [
      -38.4,
      -77.6,
      4.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Same ribbon in the left parietal cortex",
     "s": "",
     "w": [
      -36.8,
      -68.0,
      29.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Left pulvinar",
     "s": "DWI bright, ADC low, about 2 mL",
     "w": [
      -14.0,
      -26.0,
      3.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "No new infarct, no bleeding",
     "s": "SWI clean; white matter under the ribbon normal on DWI",
     "w": [
      0,
      -20,
      26
     ],
     "series": "swi",
     "plane": "ax",
     "r": 20,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0) · OpenNeuro ds004884 (CC0)"
  }
 },
 "images": {
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>An old scar, and the trace of the seizures.</b> <b>a</b> to <b>d</b>, DWI: a bright ribbon in the left occipital, temporal and parietal cortex (arrows) around the old cavity, and in the left pulvinar. <b>e</b>, ADC: both are dark. <b>f</b>, <b>g</b>, FLAIR: old infarct with a bright rim; <b>h</b>, T1.",
   "credit": "OpenNeuro ds000221 (CC0) · OpenNeuro ds004884 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>d</b>, DWI; <b>e</b>, ADC; <b>f</b>, <b>g</b>, FLAIR; <b>h</b>, T1."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 2.</b> The brain and the old infarct are real (a woman from a stroke cohort); the seizure-related cortical and pulvinar change was added digitally, and the SWI comes from a healthy volunteer fitted to this brain. Patient scan with a real old infarct: Aphasia Recovery Cohort (ARC), OpenNeuro ds004884, doi:10.18112/openneuro.ds004884.v1.0.2, CC0. Seizure-related change added digitally; SWI built from a volunteer of ds000221 (CC0) warped to this brain; contrast simulated."
 ]
});
