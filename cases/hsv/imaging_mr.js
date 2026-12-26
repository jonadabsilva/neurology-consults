/* MRI studies, imaging agent MR. See FORMAT.md section 8 and docs/VIEWER.md. Study note and credit are neutral on purpose (always visible in the viewer); the full statement is in credits */
CASEPACK({
 "id": "hsv",
 "studies": {
  "mri": {
   "title": "MRI BRAIN WITHOUT AND WITH CONTRAST",
   "short": "MRI",
   "when": "Day 0 · 21:00",
   "main": "ax",
   "first": "flair",
   "layout": 3,
   "start": [
    0,
    -14,
    30
   ],
   "outline": "hsv/mri_les",
   "series": [
    {
     "k": "flair",
     "label": "SAG 3D FLAIR",
     "sub": "0.5 x 0.5 x 1 mm",
     "vol": "hsv/mri_flair",
     "win": [
      350,
      700
     ]
    },
    {
     "k": "dwi",
     "label": "AX DWI b1000",
     "sub": "trace image, distortion corrected",
     "vol": "hsv/mri_dwi",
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
     "vol": "hsv/mri_adc",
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
     "vol": "hsv/mri_t2",
     "win": [
      380,
      760
     ]
    },
    {
     "k": "swi",
     "label": "AX SWI",
     "sub": "0.8 mm, 3D",
     "vol": "hsv/mri_swi",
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
     "vol": "hsv/mri_t1",
     "win": [
      0.45,
      0.9
     ]
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1 MPRAGE + contrast",
     "sub": "1 mm, multiplanar",
     "vol": "hsv/mri_t1post",
     "win": [
      0.45,
      0.9
     ]
    }
   ],
   "findings": [
    {
     "t": "Left medial temporal lobe: hippocampus, amygdala, uncus",
     "s": "swollen, FLAIR bright",
     "w": [
      -22.4,
      -0.0,
      -22.4
     ],
     "series": "flair",
     "plane": "ax",
     "r": 9
    },
    {
     "t": "Left temporal pole and anterior temporal cortex",
     "s": "cortex and the white matter under it",
     "w": [
      -40.0,
      16.0,
      -30.4
     ],
     "series": "flair",
     "plane": "ax",
     "r": 9
    },
    {
     "t": "Left insula",
     "s": "stops sharply at the putamen",
     "w": [
      -36.0,
      -4.0,
      -4.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Left orbitofrontal cortex",
     "s": "FLAIR and diffusion bright",
     "w": [
      -24.0,
      24.8,
      -8.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Left cingulate cortex",
     "s": "thin bright ribbon",
     "w": [
      -4.0,
      36.0,
      8.0
     ],
     "series": "flair",
     "plane": "ax",
     "r": 4
    },
    {
     "t": "Right medial temporal lobe",
     "s": "faint signal only",
     "w": [
      20.0,
      -8.8,
      -20.8
     ],
     "series": "flair",
     "plane": "cor",
     "r": 6
    },
    {
     "t": "Basal ganglia spared",
     "s": "putamen, caudate and thalamus normal on both sides",
     "w": [
      -26,
      4,
      -2
     ],
     "series": "flair",
     "plane": "ax",
     "r": 8,
     "normal": true
    },
    {
     "t": "Mixed diffusion",
     "s": "ADC low in patches of cortex, raised in the white matter",
     "w": [
      -36.0,
      -4.0,
      -4.0
     ],
     "series": "dwi",
     "plane": "ax",
     "r": 5
    },
    {
     "t": "Small bleed, left hippocampus",
     "s": "about 4 mm on SWI",
     "w": [
      -31.2,
      -11.2,
      -22.4
     ],
     "series": "swi",
     "plane": "ax",
     "r": 2.5
    },
    {
     "t": "Small bleed, left temporal pole",
     "s": "about 3 mm on SWI",
     "w": [
      -40.8,
      6.4,
      -29.6
     ],
     "series": "swi",
     "plane": "ax",
     "r": 2.5
    },
    {
     "t": "Patchy cortical enhancement",
     "s": "left temporal lobe and insula, faint",
     "w": [
      -36.0,
      -4.0,
      -4.0
     ],
     "series": "t1post",
     "plane": "ax",
     "r": 5
    }
   ],
   "note": "Real MRI data, prepared for teaching; what was changed is listed on the credits slide.",
   "credit": "OpenNeuro ds000221 (CC0)"
  }
 },
 "images": {
  "k_mri": {
   "src": "img/k_mri.webp",
   "cap": "<b>The limbic pattern.</b> <b>a</b>, <b>b</b>, FLAIR: left medial and anterior temporal lobe, insula and orbitofrontal cortex (arrows). <b>c</b>, <b>d</b>, FLAIR, coronal: the change stops at the putamen; cingulate cortex is involved. <b>e</b>, <b>f</b>, DWI; <b>g</b>, ADC; <b>h</b>, SWI: a small bleed (arrow).",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "MRI of the brain. <b>a</b>, <b>b</b>, FLAIR, axial; <b>c</b>, <b>d</b>, FLAIR, coronal; <b>e</b>, <b>f</b>, DWI; <b>g</b>, ADC; <b>h</b>, SWI."
   }
  },
  "k_mri_post": {
   "src": "img/k_mri_post.webp",
   "cap": "<b>T1 before (a, c) and after contrast (b, d).</b> The left temporal lobe is dark and swollen; the cortex takes up a little contrast in patches.",
   "credit": "OpenNeuro ds000221 (CC0), prepared for teaching",
   "pre": {
    "cap": "T1 before (<b>a</b>, <b>c</b>) and after contrast (<b>b</b>, <b>d</b>)."
   }
  }
 },
 "credits": [
  "<b>MRI study “MRI”, Day 0 · 21:00.</b> A real scan of a healthy woman of her age; the encephalitis, its swelling, the two small bleeds and the contrast enhancement were added digitally in every sequence. Volunteer scan: MPI-Leipzig Mind-Brain-Body dataset (Babayan et al.), OpenNeuro ds000221, doi:10.18112/openneuro.ds000221.v1.0.0, CC0. Disease added digitally for teaching."
 ]
});
