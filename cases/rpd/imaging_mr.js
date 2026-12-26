/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "rpd",
 "studies": {
  "mri0": {
   "title": "MRI BRAIN WITHOUT CONTRAST (OUTSIDE HOSPITAL)",
   "short": "Outside MRI",
   "when": "Week −5",
   "main": "ax",
   "first": "t1",
   "layout": 3,
   "start": [
    0,
    -18,
    60
   ],
   "outline": "rpd/mri0_les",
   "series": [
    {
     "k": "t1",
     "label": "SAG 3D T1 MPRAGE",
     "sub": "1 mm, multiplanar",
     "vol": "rpd/mri0_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "rpd/mri0_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "rpd/mri0_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "rpd/mri0_dwi",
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
     "vol": "rpd/mri0_adc",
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
     "t": "Faint bright ribbon, left parietal cortex",
     "s": "DWI about 1.3 times the other side; reported as normal",
     "w": [
      -53.6,
      -56.8,
      36.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Faint bright ribbon, left lateral occipital cortex",
     "s": "same slices as the cortex, not the white matter",
     "w": [
      -43.2,
      -80.0,
      9.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Mild atrophy",
     "s": "normal for 66 years",
     "w": [
      0,
      -20,
      24
     ],
     "series": "t1",
     "plane": "ax",
     "r": 10,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  },
  "mri": {
   "title": "MRI BRAIN WITHOUT AND WITH CONTRAST",
   "short": "MRI",
   "when": "Day 1",
   "main": "ax",
   "first": "dwi",
   "layout": 3,
   "start": [
    0,
    -18,
    60
   ],
   "prior": "mri0",
   "outline": "rpd/mri_les",
   "series": [
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "rpd/mri_dwi",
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
     "vol": "rpd/mri_adc",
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
     "vol": "rpd/mri_flair",
     "win": [
      290,
      580
     ]
    },
    {
     "k": "t2",
     "label": "3D T2",
     "sub": "1 mm, multiplanar",
     "vol": "rpd/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "rpd/mri_swi",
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
     "vol": "rpd/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1 MPRAGE + contrast",
     "sub": "1 mm, multiplanar",
     "vol": "rpd/mri_t1post",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Cortical ribbon, left parietal lobe",
     "s": "DWI twice normal cortex, ADC low",
     "w": [
      -53.6,
      -56.8,
      36.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Cortical ribbon, right parietal lobe",
     "s": "less than on the left",
     "w": [
      52.8,
      -56.0,
      36.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Cortical ribbon, left occipital lobe",
     "s": "",
     "w": [
      -43.2,
      -80.0,
      9.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Posterior cingulate cortex, both sides",
     "s": "",
     "w": [
      -6.4,
      -45.6,
      36.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Insula, both sides",
     "s": "",
     "w": [
      -37.6,
      -2.4,
      1.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Caudate heads, left more than right",
     "s": "",
     "w": [
      -17.6,
      12.8,
      9.6
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Front of the putamen, both sides",
     "s": "",
     "w": [
      -24.0,
      8.0,
      4.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Motor and sensory strip spared",
     "s": "normal cortex next to the ribbon",
     "w": [
      -38,
      -22,
      52
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 8,
     "normal": true
    },
    {
     "t": "No enhancement",
     "s": "T1 before and after contrast almost normal",
     "w": [
      0,
      -18,
      36
     ],
     "series": "t1post",
     "plane": "ax",
     "r": 10,
     "normal": true
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  }
 },
 "images": {
  "k_mri0": {
   "src": "img/k_mri0.webp",
   "cap": "<b>The outside scan, as it was read.</b> <b>a</b>, T1; <b>b</b>, FLAIR; <b>c</b>, <b>d</b>, DWI. The report says mild atrophy. Look at the cortex of the left parietal lobe in <b>c</b> and <b>d</b>.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "Outside MRI, five weeks ago. <b>a</b>, T1; <b>b</b>, FLAIR; <b>c</b>, <b>d</b>, DWI."
   }
  },
  "k_mri0_found": {
   "src": "img/k_mri0_found.webp",
   "cap": "<b>It was there five weeks ago.</b> DWI of the outside scan: a faint bright ribbon in the left occipital (<b>a</b>) and parietal cortex (<b>b</b> to <b>d</b>, arrows). The right side is normal.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "Outside MRI, DWI: <b>a</b> to <b>c</b>, axial; <b>d</b>, coronal."
   }
  },
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>Cortical ribbon and striatum.</b> <b>a</b> to <b>d</b>, DWI: insula, caudate heads (arrow), occipital, parietal and cingulate cortex, left more than right; the motor strip is spared. <b>e</b>, <b>f</b>, ADC is low in the same places. <b>g</b>, FLAIR shows little; <b>h</b>, T1 after contrast is normal.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b> to <b>d</b>, DWI; <b>e</b>, <b>f</b>, ADC; <b>g</b>, FLAIR; <b>h</b>, T1 after contrast."
   }
  },
  "k_then_now": {
   "src": "img/k_then_now.webp",
   "cap": "<b>Five weeks apart.</b> DWI at the same two levels: outside scan (<b>a</b>, <b>c</b>) and now (<b>b</b>, <b>d</b>).",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "DWI, outside scan (<b>a</b>, <b>c</b>) and today (<b>b</b>, <b>d</b>), same slices."
   }
  }
 },
 "credits": [
  "<b>MRI study “Outside MRI”, Week −5.</b> A real scan of a healthy man of his age; the faint cortical signal was added digitally. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Disease added digitally for teaching.",
  "<b>MRI study “MRI”, Day 2.</b> The same head as the outside scan (a healthy volunteer of his age); the cortical and striatal signal was added digitally in DWI, ADC, FLAIR and T2. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Disease added digitally for teaching."
 ]
});
