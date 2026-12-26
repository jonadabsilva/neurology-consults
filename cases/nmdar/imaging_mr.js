/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "nmdar",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT AND WITH CONTRAST",
   "short": "MRI",
   "when": "Day 0 · 13:10",
   "main": "ax",
   "first": "flair",
   "layout": 3,
   "start": [
    0,
    -18,
    40
   ],
   "series": [
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "nmdar/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "nmdar/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "nmdar/mri_dwi",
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
     "vol": "nmdar/mri_adc",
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
     "vol": "nmdar/mri_swi",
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
     "vol": "nmdar/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1 MPRAGE + contrast",
     "sub": "1 mm, multiplanar",
     "vol": "nmdar/mri_t1post",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Both medial temporal lobes normal",
     "s": "same size and signal on both sides",
     "w": [
      -27,
      -14,
      -18
     ],
     "series": "flair",
     "plane": "cor",
     "r": 10,
     "normal": true
    },
    {
     "t": "Cortex and white matter normal",
     "s": "no FLAIR change",
     "w": [
      0,
      -18,
      26
     ],
     "series": "flair",
     "plane": "ax",
     "r": 20,
     "normal": true
    },
    {
     "t": "No diffusion change",
     "s": "",
     "w": [
      0,
      -18,
      4
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 20,
     "normal": true
    },
    {
     "t": "No abnormal enhancement",
     "s": "vessels, choroid plexus and pituitary only",
     "w": [
      0,
      -18,
      4
     ],
     "series": "t1post",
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
   "cap": "<b>A normal brain MRI.</b> <b>a</b> to <b>d</b>, FLAIR, with the medial temporal lobes in <b>a</b> and <b>d</b>; <b>e</b>, DWI; <b>f</b>, T2; <b>g</b>, SWI; <b>h</b>, T1 after contrast.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>d</b>, FLAIR; <b>e</b>, DWI; <b>f</b>, T2; <b>g</b>, SWI; <b>h</b>, T1 after contrast."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 0 · 13:10.</b> A real scan of a healthy woman of her age, nothing added; the contrast series is simulated from her own T1 and vessels. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Contrast enhancement simulated for teaching."
 ]
});
