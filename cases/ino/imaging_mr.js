/* Imaging of the INO case: studies for the viewer, pictures, credits. */
CASEPACK({ id: "ino",
studies: {
  brain: {
    title: "MRI BRAIN WITHOUT AND WITH CONTRAST", short: "Brain", main: "ax", first: "flair",
    series: [
      { k: "flair", label: "3D T2 FLAIR", sub: "1 mm isotropic", vol: "ino/brain_flair", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo", "mri-dwi"] },
      { k: "t2", label: "3D T2", sub: "1 mm isotropic", vol: "ino/brain_t2", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo"] },
      { k: "t1", label: "3D T1 (MP2RAGE), pre-contrast", sub: "1 mm isotropic", vol: "ino/brain_t1", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo"] },
      { k: "t1post", label: "3D T1, post-gadolinium (simulated)", sub: "1 mm · same window as pre", vol: "ino/brain_t1post", needs: ["mri-brain-wwo", "mri-ms", "mri-epi-wwo", "mri-nav"] },
      { k: "dwi", label: "DWI b1000 (trace)", sub: "1.5 mm", vol: "ino/brain_dwi", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo", "mri-dwi"] },
      { k: "adc", label: "ADC", sub: "1.5 mm · 0–3.0 ×10⁻³ mm²/s", vol: "ino/brain_adc", range: [0, 3], unit: "×10⁻³ mm²/s", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo", "mri-dwi"] },
      { k: "swi", label: "SWI", sub: "0.8 mm · single slices", vol: "ino/brain_swi", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo", "mri-dwi"] },
      { k: "phase", label: "SWI filtered phase", sub: "0.8 mm · paramagnetic = dark", vol: "ino/brain_phase", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo"] },
      { k: "flairstar", label: "FLAIR* (FLAIR × SWI)", sub: "0.8 mm · central vein sign", vol: "ino/brain_flairstar", needs: ["mri-brain-wwo", "mri-brain-wo", "mri-ms", "mri-epi", "mri-epi-wwo"] }
    ],
    outline: "ino/brain_les",
    findings: [
      { t: "Right MLF, dorsal pons", s: "7 mm · nodular enhancement", w: [3.4, -42.2, 10.5], series: "flair" },
      { t: "Right frontal centrum semiovale", s: "10 mm · open-ring enhancement", w: [24, -6, 74], series: "t1post" },
      { t: "Left peritrigonal", s: "11 mm · central vein and paramagnetic rim", w: [-23.66, -37.78, 52.12], series: "swi" },
      { t: "Left periventricular, body", s: "12 mm · T1 black hole", w: [-21.48, -4.54, 60.24], series: "t1" },
      { t: "Corpus callosum, undersurface of the body", s: "8 mm", w: [-3.85, -8.24, 64.78], series: "flair", plane: "sag" },
      { t: "Right frontal periventricular", s: "11 mm · central vein", w: [11.9, 13.14, 59.17], series: "flairstar" },
      { t: "Left superior frontal gyrus, juxtacortical", s: "8 mm", w: [-20.11, 30.04, 62.04], series: "flair" },
      { t: "Right supramarginal gyrus, juxtacortical", s: "6 mm", w: [41.89, -38.96, 45.04], series: "flair" }
    ],
    note: "Real 3 T images of a healthy volunteer with lesions added for teaching. Post-contrast T1 and FLAIR* are simulated.",
    credit: "Images: OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · <b>modified for teaching</b>: lesions, enhancement, central veins and a paramagnetic rim added; post-contrast T1 and FLAIR* simulated; SWI, phase and ADC computed from the source data."
  },
  spine: {
    title: "MRI SPINE (CERVICAL, THORACIC, LUMBAR)", short: "Spine", main: "sag", first: "t2",
    series: [
      { k: "t2", label: "SAG 3D T2", sub: "1 mm isotropic", vol: "ino/spine_t2" },
      { k: "t1", label: "SAG 3D T1 (MPRAGE), pre-contrast", sub: "1 mm isotropic", vol: "ino/spine_t1" },
      {
        k: "t1post", label: "SAG 3D T1, post-gadolinium (simulated)", sub: "1 mm · same window as pre", vol: "ino/spine_t1post",
        needs: ["mri-c-wwo", "mri-t-wwo", "mri-l-wwo", "mri-spine-wwo"]
      }
    ],
    outline: "ino/spine_les", segments: { C: [95, -48], T: [-28, -330], L: [-282, -472] },
    levels: [
      { l: "L5", z: -445.3 },
      { l: "L4", z: -413.4 },
      { l: "L3", z: -379.2 },
      { l: "L2", z: -345.9 },
      { l: "L1", z: -314.3 },
      { l: "T12", z: -285.9 },
      { l: "T11", z: -257.5 },
      { l: "T10", z: -232.7 },
      { l: "T9", z: -207.8 },
      { l: "T8", z: -184.6 },
      { l: "T7", z: -160.7 },
      { l: "T6", z: -138.3 },
      { l: "T5", z: -116.2 },
      { l: "T4", z: -95.9 },
      { l: "T3", z: -75.9 },
      { l: "T2", z: -58.3 },
      { l: "T1", z: -41.9 },
      { l: "C7", z: -26.3 },
      { l: "C6", z: -10.2 },
      { l: "C5", z: 4.3 },
      { l: "C4", z: 19.5 },
      { l: "C3", z: 33.2 },
      { l: "C2", z: 52.3 },
      { l: "S1", z: -464.6 }
    ],
    findings: [
      { t: "C3–C4, right dorsolateral cord", s: "12 mm · no enhancement", w: [11.75, -4.2, 26.43], seg: "C", series: "t2", plane: "sag" },
      { t: "T6, left lateral cord", s: "7 mm · no enhancement", w: [11.28, -35.1, -138.32], seg: "T", series: "t2", plane: "sag" },
      { t: "Conus medullaris", s: "ends at L1 · normal", w: [15.4, -19.2, -318], seg: "T", series: "t2", plane: "sag" }
    ],
    note: "Real 3 T whole-spine images of a healthy volunteer with two cord lesions added for teaching. Post-contrast T1 is simulated.",
    credit: "Images: OpenNeuro ds005616 (whole-spine), CC0 · <b>modified for teaching</b>: two cord lesions added; T1 denoised and intensity-normalized; post-contrast T1 simulated · vertebral levels from the dataset’s expert labels."
  }
},
images: {
  k_pons: {
    src: "img/k_pons.jpg",
    cap: "Key images, right dorsal pons at the floor of the 4th ventricle: (a) FLAIR, (b) T1 after gadolinium with nodular enhancement, (c) ADC without restriction.",
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)",
    pre: { cap: "Key images: axial FLAIR, post-contrast T1 and ADC through the upper pons.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  k_flair: {
    src: "img/k_flair.jpg", cap: "Key images: (a) axial FLAIR with periventricular lesions; (b) sagittal FLAIR with a lesion at the undersurface of the corpus callosum.",
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)",
    pre: { cap: "Key images: axial and sagittal FLAIR.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  k_swi: {
    src: "img/k_swi.jpg",
    cap: "Key images, left peritrigonal lesion: (a) SWI, (b) filtered phase, (c) FLAIR*. A central vein runs through the lesion, and a thin dark paramagnetic rim surrounds most of it.",
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)",
    pre: { cap: "Key images: SWI, phase and FLAIR* of a left peritrigonal lesion.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  k_ring: {
    src: "img/k_ring.jpg", cap: "Key images, right frontal centrum semiovale lesion: (a, b) open-ring enhancement, open toward the cortex; (c) FLAIR.",
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)",
    pre: { cap: "Key images: post-contrast T1 (axial and coronal) and FLAIR.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  k_dis: {
    src: "img/k_dis.jpg",
    cap: "Her MRI, one lesion from each region: (a) periventricular, right lateral ventricle, FLAIR; (b) juxtacortical, right parietal, FLAIR; (c) infratentorial, right dorsal pons at the MLF, FLAIR; (d) spinal cord, C3–C4, sagittal T2.",
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*); spine panel OpenNeuro ds005616 (whole-spine), CC0 · modified for teaching (cord lesions added)",
    pre: { cap: "Key images: FLAIR and sagittal T2.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  k_cord: {
    src: "img/k_cord.jpg", cap: "Key images: (a, b) right dorsolateral cord lesion at C3–C4 on sagittal and axial T2; (c, d) left lateral cord lesion at T6.",
    credit: "OpenNeuro ds005616 (whole-spine), CC0 · modified for teaching (cord lesions added)",
    pre: { cap: "Key images: sagittal and axial T2 of the cervical and thoracic cord.", credit: "Teaching images, modified. Credit and license on the credits slide." }
  },
  seq_pons_flair_full: {
    src: "img/seq_pons_flair_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t2_full: {
    src: "img/seq_pons_t2_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t1_full: {
    src: "img/seq_pons_t1_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t1post_full: {
    src: "img/seq_pons_t1post_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_dwi_full: {
    src: "img/seq_pons_dwi_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_adc_full: {
    src: "img/seq_pons_adc_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_swi_full: {
    src: "img/seq_pons_swi_full.webp", px: { w: 1680, h: 2000, mm: 0.1, x: 786, y: 1162 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_flair_zoom: {
    src: "img/seq_pons_flair_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t2_zoom: {
    src: "img/seq_pons_t2_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t1_zoom: {
    src: "img/seq_pons_t1_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_t1post_zoom: {
    src: "img/seq_pons_t1post_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_dwi_zoom: {
    src: "img/seq_pons_dwi_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_adc_zoom: {
    src: "img/seq_pons_adc_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_pons_swi_zoom: {
    src: "img/seq_pons_swi_zoom.webp", px: { w: 2048, h: 2048, mm: 0.03125, x: 851.2, y: 1158.4 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_trig_flair_zoom: {
    src: "img/seq_trig_flair_zoom.webp", px: { w: 1920, h: 1920, mm: 0.025, x: 960, y: 960 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_trig_swi_zoom: {
    src: "img/seq_trig_swi_zoom.webp", px: { w: 1920, h: 1920, mm: 0.025, x: 960, y: 960 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_trig_phase_zoom: {
    src: "img/seq_trig_phase_zoom.webp", px: { w: 1920, h: 1920, mm: 0.025, x: 960, y: 960 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_trig_flairstar_zoom: {
    src: "img/seq_trig_flairstar_zoom.webp", px: { w: 1920, h: 1920, mm: 0.025, x: 960, y: 960 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_ring_t1_zoom: {
    src: "img/seq_ring_t1_zoom.webp", px: { w: 1792, h: 1792, mm: 0.03125, x: 896, y: 896 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_ring_t1post_zoom: {
    src: "img/seq_ring_t1post_zoom.webp", px: { w: 1792, h: 1792, mm: 0.03125, x: 896, y: 896 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  },
  seq_ring_flair_zoom: {
    src: "img/seq_ring_flair_zoom.webp", px: { w: 1792, h: 1792, mm: 0.03125, x: 896, y: 896 },
    credit: "OpenNeuro ds000221 (MPI-Leipzig Mind-Brain-Body), CC0 · modified for teaching (lesions added; simulated contrast and FLAIR*)"
  }
},
credits: [
  "<b>Case.</b> Composite teaching case written for this conference. Maya Lynn, MRN MR12345 and the portrait are fictional; the portrait is an illustration, not a photo of a real person.",
  "<b>Brain MRI.</b> Babayan A, Erbey M, Kumral D, et al. A mind-brain-body dataset of MRI, EEG, cognition, emotion, and peripheral physiology in young and old adults. <i>Sci Data</i>. 2019;6:180308. <a href='https://doi.org/10.1038/sdata.2018.308' target='_blank' rel='noopener'>doi:10.1038/sdata.2018.308</a>. Data: OpenNeuro ds000221, <a href='https://doi.org/10.18112/openneuro.ds000221.v1.0.0' target='_blank' rel='noopener'>doi:10.18112/openneuro.ds000221.v1.0.0</a>, CC0. Subject sub-010036 (healthy woman, age 30–35): 3D FLAIR, 3D T2, MP2RAGE T1, 3D GRE (magnitude and phase) and diffusion. <b>Modified for teaching:</b> 13 lesions added; central veins in 9 and a paramagnetic rim in 1; post-contrast T1 simulated (nodular and open-ring enhancement, vessels); SWI, filtered phase, FLAIR*, DWI trace and ADC computed from the source data.",
  "<b>Spine MRI.</b> OpenNeuro ds005616 “whole-spine” (Molinier N, Bédard S, Boudreau M, Callot V, Pageot C, Laines-Medina N, Alonso-Ortiz E, Valošek J, Cohen-Adad J), <a href='https://doi.org/10.18112/openneuro.ds005616.v1.1.6' target='_blank' rel='noopener'>doi:10.18112/openneuro.ds005616.v1.1.6</a>, CC0. Subject sub-unfErssm029 (healthy woman, age 23): 3D T2 and 3D T1, with the dataset’s expert vertebral and cord labels. <b>Modified for teaching:</b> two cord lesions added (C3–C4, T6); T1 denoised and intensity-normalized; post-contrast T1 simulated. The field of view ends at the upper sacrum.",
  "<b>Video.</b> Gold DR. Internuclear Ophthalmoplegia (INO) in Multiple Sclerosis. Video. [Neuro-Ophthalmology Virtual Education Library: NOVEL Web Site, Dan Gold Collection; North American Neuro-Ophthalmology Society; Spencer S. Eccles Health Sciences Library, University of Utah]. 2016. Available at: <a href='https://collections.lib.utah.edu/details?id=187742' target='_blank' rel='noopener'>collections.lib.utah.edu/details?id=187742</a>. Accessed December 8, 2026. © 2016 the author; licensed <a href='https://creativecommons.org/licenses/by-nc-nd/4.0/' target='_blank' rel='noopener'>CC BY-NC-ND 4.0</a>; shown unmodified for non-commercial teaching. Three patients with MS-related INO, not this case.",
  "<b>Costs.</b> Centers for Medicare &amp; Medicaid Services: Clinical Laboratory Fee Schedule 2026 Q4 (national limit amounts); Physician Fee Schedule RVU26D (October 2026, conversion factor $33.4009, no geographic adjustment); FY2026 IPPS final rule (MS-DRG 060 weight 0.9198, base rates only); Medicare Physician &amp; Other Practitioners by Geography and Service, 2024 (national average submitted charges); Medicare Inpatient Hospitals by Geography and Service, 2024 (DRG 060 average covered charges); NADAC 2026 (prednisone 50 mg). J2930 was priced as J2919 (methylprednisolone 5 mg units); ANCA was priced with 86036.",
  "<b>Eye-movement animations and diagrams.</b> Drawn for this presentation from the documented exam and standard anatomy; not recordings of a patient.",
  "<b>3D brain.</b> Surface, ventricles and lesions computed for this presentation from the teaching MRI above (OpenNeuro ds000221, CC0, with the added lesions) and drawn in the browser.",
  "<b>Charts.</b> Drawn by code from the numbers in the cited papers; the Python and R source travels with the slides (charts.py, charts.R).",
  "<b>Design.</b> Figure and slide conventions follow the Nature News &amp; Views style skill by Wasim Syed (<a href='https://github.com/wapsyed/nature-news-and-views-style' target='_blank' rel='noopener'>github.com/wapsyed/nature-news-and-views-style</a>). Titles in Georgia; text and figures in Arial. Not affiliated with Nature.",
  "<b>Reasoning engine.</b> Naive-Bayes teaching model with hand-set likelihoods informed by the cited literature; not validated."
],
provenance: [
  [
    "Case",
    "Composite teaching case written for an adult neurology noon conference; not a real patient. The name (Maya Lynn), MRN (MR12345) and portrait are fictional. Every clinical detail (history, exam, labs, reports, notes, timeline) was written to be internally consistent and consistent with the images. Numbers quoted in teaching text come from the cited papers."
  ],
  [
    "Images",
    "<b>Brain MRI.</b> Babayan A, Erbey M, Kumral D, et al. A mind-brain-body dataset of MRI, EEG, cognition, emotion, and peripheral physiology in young and old adults. <i>Sci Data</i>. 2019;6:180308. <a href='https://doi.org/10.1038/sdata.2018.308' target='_blank' rel='noopener'>doi:10.1038/sdata.2018.308</a>. Data: OpenNeuro ds000221, <a href='https://doi.org/10.18112/openneuro.ds000221.v1.0.0' target='_blank' rel='noopener'>doi:10.18112/openneuro.ds000221.v1.0.0</a>, CC0. Subject sub-010036 (healthy woman, age 30–35): 3D FLAIR, 3D T2, MP2RAGE T1, 3D GRE (magnitude and phase) and diffusion. <b>Modified for teaching:</b> 13 lesions added; central veins in 9 and a paramagnetic rim in 1; post-contrast T1 simulated (nodular and open-ring enhancement, vessels); SWI, filtered phase, FLAIR*, DWI trace and ADC computed from the source data.<br><br><b>Spine MRI.</b> OpenNeuro ds005616 “whole-spine” (Molinier N, Bédard S, Boudreau M, Callot V, Pageot C, Laines-Medina N, Alonso-Ortiz E, Valošek J, Cohen-Adad J), <a href='https://doi.org/10.18112/openneuro.ds005616.v1.1.6' target='_blank' rel='noopener'>doi:10.18112/openneuro.ds005616.v1.1.6</a>, CC0. Subject sub-unfErssm029 (healthy woman, age 23): 3D T2 and 3D T1, with the dataset’s expert vertebral and cord labels. <b>Modified for teaching:</b> two cord lesions added (C3–C4, T6); T1 denoised and intensity-normalized; post-contrast T1 simulated. The field of view ends at the upper sacrum."
  ],
  [
    "What is real and what is simulated",
    "<ul><li><b>Real:</b> the anatomy, the FLAIR, T2, T1, gradient-echo and diffusion data of two healthy volunteers; the spine T2 and T1.</li><li><b>Added digitally:</b> every lesion, the central veins, the paramagnetic rim, all enhancement.</li><li><b>Computed from real data:</b> SWI and filtered phase (from the GRE magnitude and phase), DWI trace and ADC (from the diffusion series).</li><li><b>Simulated:</b> post-contrast T1 (brain and spine) and FLAIR* (FLAIR × SWI).</li></ul>"
  ],
  [
    "Video",
    "<b>Video.</b> Gold DR. Internuclear Ophthalmoplegia (INO) in Multiple Sclerosis. Video. [Neuro-Ophthalmology Virtual Education Library: NOVEL Web Site, Dan Gold Collection; North American Neuro-Ophthalmology Society; Spencer S. Eccles Health Sciences Library, University of Utah]. 2016. Available at: <a href='https://collections.lib.utah.edu/details?id=187742' target='_blank' rel='noopener'>collections.lib.utah.edu/details?id=187742</a>. Accessed December 8, 2026. © 2016 the author; licensed <a href='https://creativecommons.org/licenses/by-nc-nd/4.0/' target='_blank' rel='noopener'>CC BY-NC-ND 4.0</a>; shown unmodified for non-commercial teaching. Three patients with MS-related INO, not this case."
  ],
  [
    "Costs",
    "<b>Costs.</b> Centers for Medicare &amp; Medicaid Services: Clinical Laboratory Fee Schedule 2026 Q4 (national limit amounts); Physician Fee Schedule RVU26D (October 2026, conversion factor $33.4009, no geographic adjustment); FY2026 IPPS final rule (MS-DRG 060 weight 0.9198, base rates only); Medicare Physician &amp; Other Practitioners by Geography and Service, 2024 (national average submitted charges); Medicare Inpatient Hospitals by Geography and Service, 2024 (DRG 060 average covered charges); NADAC 2026 (prednisone 50 mg). J2930 was priced as J2919 (methylprednisolone 5 mg units); ANCA was priced with 86036. Each order’s value label (core, reasonable, low value, right test at the wrong time) is a teaching judgment for this patient, not a rule."
  ],
  [
    "Reasoning engine",
    "Priors describe a 29-year-old woman in the ED with five days of horizontal diplopia worse on left gaze and a new headache, framed as a sixth nerve palsy. Likelihoods are hand-set teaching estimates; findings from the same test are discounted for correlation. Not validated; not for patient care."
  ]
]
});
