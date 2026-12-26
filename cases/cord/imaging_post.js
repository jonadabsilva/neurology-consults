/* MRI of Day 3, after the operation (work/img_sp/src/cord_post.py and cord_post_keys.py) */
CASEPACK({
 "id": "cord",
 "studies": {
  "post": {
   "title": "MRI THORACIC SPINE WITHOUT AND WITH CONTRAST, DAY 3",
   "short": "MRI, day 3",
   "when": "Day 3 · 16:30",
   "main": "sag",
   "first": "t2",
   "start": [
    0,
    -52,
    -188
   ],
   "levels": [
    {
     "l": "L1",
     "z": -315.7
    },
    {
     "l": "T12",
     "z": -285.5
    },
    {
     "l": "T11",
     "z": -256.5
    },
    {
     "l": "T10",
     "z": -231.2
    },
    {
     "l": "T9",
     "z": -206.6
    },
    {
     "l": "T8",
     "z": -183.9
    },
    {
     "l": "T7",
     "z": -160.8
    },
    {
     "l": "T6",
     "z": -139.0
    },
    {
     "l": "T5",
     "z": -117.5
    },
    {
     "l": "T4",
     "z": -98.6
    }
   ],
   "series": [
    {
     "k": "t2",
     "label": "SAG 3D T2",
     "sub": "0.5 mm (1 mm acquired)",
     "vol": "cord/post_t2",
     "win": [
      430,
      860
     ],
     "plane": "sag",
     "pair": "t1post"
    },
    {
     "k": "t1post",
     "label": "SAG 3D T1",
     "sub": "after gadolinium",
     "vol": "cord/post_t1post",
     "win": [
      480,
      900
     ],
     "plane": "sag",
     "pair": "t2"
    }
   ],
   "findings": [
    {
     "t": "Laminectomy at T8, no hematoma",
     "s": "a layer of fluid about 3 mm thick on the dura; the sac keeps its round shape",
     "w": [
      1.3,
      -66.6,
      -186.0
     ],
     "series": "t2",
     "plane": "ax",
     "r": 6,
     "from": "b"
    },
    {
     "t": "The veins behind the cord are open",
     "s": "thinner than on Day 0, and they take up contrast from T7 to T12: no clot",
     "w": [
      -0.7,
      -62.1,
      -255.2
     ],
     "series": "t1post",
     "plane": "sag",
     "r": 4,
     "from": "r"
    },
    {
     "t": "Clip at the left T8 root sleeve",
     "s": "a small black spot where the metal erases the signal",
     "w": [
      -6.5,
      -57.9,
      -193.6
     ],
     "series": "t2",
     "plane": "ax",
     "r": 4,
     "from": "l"
    },
    {
     "t": "Bright cord from T6 to the conus, unchanged",
     "s": "water leaves over months, not in a day",
     "w": [
      0.7,
      -56.8,
      -230.0
     ],
     "series": "t2",
     "plane": "sag",
     "r": 9,
     "from": "l"
    }
   ],
   "note": "The same volunteer and the same added lesion as in the first MRI. The wound, the clip and the thinner veins were added for this study.",
   "credit": "Images: OpenNeuro ds005616 v1.1.7, Molinier et al., doi:10.18112/openneuro.ds005616.v1.1.7, CC0 (volunteer sub-unfErssm020) · <b>modified for teaching</b>"
  }
 },
 "images": {
  "k_post": {
   "src": "img/k_post.webp",
   "cap": "MRI on day 3. a, T2: the back arch of T8 is gone, and a thin layer of fluid lies on the dura (arrow); nothing presses on the cord. b, T1 after gadolinium: the veins behind the cord are thin and take up contrast (arrows), so they are open. c, axial T2 at T8: open canal, round sac. d, axial T1 after gadolinium at T10-T11: an open vein behind the cord (arrow).",
   "credit": "Images: OpenNeuro ds005616 v1.1.7, Molinier et al., doi:10.18112/openneuro.ds005616.v1.1.7, CC0 (volunteer sub-unfErssm020) · <b>modified for teaching</b>",
   "pre": {
    "cap": "MRI of the thoracic spine on day 3. a, sagittal T2. b, sagittal T1 after gadolinium. c, axial T2 at T8. d, axial T1 after gadolinium at T10-T11."
   }
  }
 },
 "credits": [
  "Images: OpenNeuro ds005616 v1.1.7, Molinier et al., doi:10.18112/openneuro.ds005616.v1.1.7, CC0 (volunteer sub-unfErssm020) · <b>modified for teaching</b>: wound, clip and thinner veins of the MRI on day 3 added (img_sp)."
 ]
});
