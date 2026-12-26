/* ==========================================================================
   eyes.js : eye illustration kit (window.EyeKit) and three widgets.
   Class prefix "ea-". No dependencies. Plain ES2019.

   SIDES. Every picture is drawn facing the patient: the patient's RIGHT eye is
   on the LEFT of the picture. Horizontal angles are in degrees and angle > 0
   means gaze toward the PATIENT'S LEFT (screen right). Vertical: > 0 is up.
   Times are in seconds of real (biological) time.

   WIDGETS (placeholders, mounted by WIDGETS[]):
     <div data-anim="exam" data-opts='{"lesion":"ino-r"}'></div>
          eye movement examination with buttons; no diagnosis is shown.
          "auto":true adds 5 presenter steps (right, left, fast looks, near, straight ahead)
     <div data-anim="primer"></div>
          how to examine eye movements, 4 steps, normal eyes
     <div data-anim="eyes" data-opts='{"lesion":"cn6-l","gaze":"left"}'></div>
          compact looping pair, no controls. "gaze": left, right, up, down, updown, sides, near, still.
          "speed": 1 = real speed (default 0.25), "target": false hides the target
   Options of all three:
     "look"   { "tone": 0 (deep brown) to 1 (very light), "iris": brown hazel green blue grey,
                "hair": black brown light grey white or a hex colour, "age": 67 (lines from 55 on) }
              default: patient.look of the open case, otherwise tone 0
     "who"    "her", "his" or "their"; default: from the open case
     "lids"   { "R": 0.4, "L": 0 } lid drop, 0 open to 1 closed (0.1 is about 1 mm)
     "pupils" { "R": 1.6 } size relative to normal
     "lesion" a code from EyeKit.LESIONS or an object of the same shape:
              none, ino-r ino-l ino-bi, cn6-r cn6-l cn6-bi, nuc6-r nuc6-l (gaze palsy), oah-r oah-l (one-and-a-half),
              cn3-r cn3-l, cn3-r-part cn3-l-part, gen (direction-changing nystagmus), vest-r vest-l (that organ is lost),
              vgp (slow, limited vertical gaze), dev-r dev-l (gaze deviation)

   KIT, for building further widgets on the same eyes and the same model:
     EyeKit.LESIONS            { code: { name, short, desc, R: eye, L: eye, ... } }
                               eye = { left, right: rules { gain, vel, pulse, nyst } for looking to that side, rest, vrest (deg),
                               up, down (vertical gain), lid, pupil }; optional vvel (vertical saccade speed), vest { dir, amp, tor }, swj { amp }
     EyeKit.MANEUVERS          named target scripts: "primary", "right", "left", "updown", "saccades", "near", "still",
                               "leftLoop", "rightLoop", "upLoop", "downLoop", "updownLoop", "sidesLoop", "saccadesLoop",
                               "pursuitLeft", "pursuitH", "nearLoop"
     EyeKit.simulate(lesion, maneuver, t [, from])
                               PURE. State of both eyes at time t (s) of a maneuver that starts in primary gaze (or from "from").
                               Returns { t, rightDeg, leftDeg, rightV, leftV, targetDeg, targetV, near (0..1), pupil (scale),
                               torsion, lidR, lidL, pupilR, pupilL, seg, realTime, done }.
                               "maneuver" is a name, or an array of steps { h, v, near, how: "jump"|"ramp", d, dur, rt }:
                                 h, v   target angles (deg); near 0..1; omitted = unchanged
                                 how    "jump": target jumps, eyes make a saccade after 150 ms
                                        "ramp": target glides for dur seconds, eyes pursue
                                 d      seconds until the next step (omit on the last = hold)
                                 rt     true = always played at real speed (default for ramps)
     EyeKit.timeline(lesion, maneuver [, from])      compiled form: { at(t), end, loop, loopStart }
     EyeKit.restPosition(lesion, gazeDeg [, near])   steady positions { rightDeg, leftDeg } for a held gaze
     EyeKit.createPair(parent, opts)
                               draws the eye region. parent is an HTML element (a new <svg> is appended) or an SVG element
                               (a <g> is appended at opts.x, opts.y). opts: width (design px, default 1100), target, labels,
                               sideWords, blink (all true), extra (px of free space under the labels), ariaLabel, look, who, lids, pupils.
                               Returns { node, width, height, eyes: { R: {x,y}, L: {x,y} }, unit, labelY, overlay (a <g> on top),
                               set(state), irisCenter(side), note(text), blink(), holdBlinks(ms), destroy() }.
     EyeKit.player({ pair, lesion, el, speed, onFrame })
                               one animation loop. Returns { play(maneuver, { loop, onEnd, sync, speed }), setSpeed(x), setLesion(code), state(), stop() }.
     EyeKit.run({ lesion, maneuver, pair, el, speed, loop, onFrame, onEnd })     shorthand: makes a player and plays one maneuver
     EyeKit.config             { slow: 0.25, blink: true, nystagmus: { hz, peak, steady, decay, quick } }

   The loop stops by itself when its element leaves the document.
   ========================================================================== */
(function () {
"use strict";
if (window.EyeKit && window.EyeKit.__eaLoaded) return;

var NS = "http://www.w3.org/2000/svg";
var DEG = Math.PI / 180;
var FONT = "Arial, Helvetica, sans-serif";
var uid = 0;

/* ---------- small helpers ---------- */
function mk(tag, at, parent) {
  var e = document.createElementNS(NS, tag);
  if (at) for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function h(tag, cls, parent, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function lerp(a, b, t) { return a + (b - a) * t; }
function sgn(x) { return x > 0 ? 1 : x < 0 ? -1 : 0; }
function mj(t) { t = clamp(t, 0, 1); return t * t * t * (10 - 15 * t + 6 * t * t); }          /* minimum-jerk step */
function easeIO(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function f1(x) { return String(Math.round(x * 10) / 10); }
function f2(x) { return String(Math.round(x * 100) / 100); }
function f3(x) { return String(Math.round(x * 1000) / 1000); }
function lcg(seed) { var s = seed; return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
function reducedMotion() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

/* ==========================================================================
   1. KINEMATICS (pure functions)
   ========================================================================== */
var RANGE = 30;        /* full horizontal excursion used in the exam, degrees */
var VRANGE = 20;       /* vertical excursion used in the exam, degrees */
var CONV = 16;         /* adduction of each eye for the near target, degrees */
var PUPIL_NEAR = 0.75; /* pupil scale at the near target (constricts by 25%) */
var LATENCY = 0.15;    /* saccade latency after a target jump, seconds */
var CFG = { slow: 0.25, blink: true, nystagmus: { hz: 2.5, peak: 3, steady: 1.5, decay: 1.0, quick: 0.14 } };

/* A rule describes one eye moving into one half of the gaze field:
   gain  = fraction of the range it reaches, vel = peak velocity as a fraction of normal,
   pulse = fraction of the range reached by the fast part before the slow creep,
   nyst  = abducting nystagmus while gaze is held there. */
var NORMAL = { gain: 1, vel: 1 };
var NYST = { gain: 1, vel: 1, nyst: 1 };
var PALSY = { gain: 0, vel: 1 };
function weak(gain, vel, pulse) { return { gain: gain, vel: vel, pulse: pulse }; }

var LESIONS = {
  "none": {
    name: "Normal eye movements", short: "Normal",
    desc: "Both eyes reach the target together, at the same speed.",
    R: { left: NORMAL, right: NORMAL }, L: { left: NORMAL, right: NORMAL }
  },
  "ino-r": {
    name: "Right internuclear ophthalmoplegia (right MLF lesion)", short: "Right INO",
    desc: "Looking left, the right eye turns in slowly and stops short; the left eye turns out fully and beats outward. Looking right and converging are normal.",
    R: { left: weak(0.8, 0.3, 0.7), right: NORMAL }, L: { left: NYST, right: NORMAL }
  },
  "ino-l": {
    name: "Left internuclear ophthalmoplegia (left MLF lesion)", short: "Left INO",
    desc: "Looking right, the left eye turns in slowly and stops short; the right eye turns out fully and beats outward. Looking left and converging are normal.",
    R: { left: NORMAL, right: NYST }, L: { left: NORMAL, right: weak(0.8, 0.3, 0.7) }
  },
  "ino-bi": {
    name: "Bilateral internuclear ophthalmoplegia (both MLFs)", short: "Bilateral INO",
    desc: "Looking to either side, the eye that should turn in is slow and stops short, and the eye that turns out beats outward. Converging is normal.",
    R: { left: weak(0.6, 0.3, 0.52), right: NYST }, L: { left: NYST, right: weak(0.6, 0.3, 0.52) }
  },
  "cn6-l": {
    name: "Left sixth nerve palsy", short: "Left sixth nerve palsy",
    desc: "Looking left, the left eye turns out slowly and only a little; the right eye is normal. At rest the left eye sits slightly turned in.",
    R: { left: NORMAL, right: NORMAL }, L: { left: weak(0.25, 0.25, 0.2), right: NORMAL, rest: -5 }
  },
  "nuc6-l": {
    name: "Left abducens nucleus lesion (left gaze palsy)", short: "Left gaze palsy",
    desc: "Looking left, neither eye gets past the midline. Looking right and converging are normal.",
    R: { left: PALSY, right: NORMAL }, L: { left: PALSY, right: NORMAL }
  },
  "oah-l": {
    name: "One-and-a-half syndrome (left dorsal pons: left abducens nucleus and left MLF)", short: "One-and-a-half syndrome",
    desc: "Looking left, neither eye moves. Looking right, the left eye does not turn in and the right eye turns out and beats outward. Converging is normal.",
    R: { left: PALSY, right: NYST }, L: { left: PALSY, right: weak(0.1, 0.3, 0.08) }
  },
  "cn3-r": {
    name: "Right third nerve palsy, complete", short: "Right third nerve palsy",
    desc: "The right lid covers the eye, the right eye is turned out and does not turn in, up or down, and the right pupil is large. The left eye is normal.",
    R: { left: weak(0.08, 0.3, 0.05), right: NORMAL, rest: -13, up: 0.08, down: 0.2, vrest: -2, lid: 0.72, pupil: 1.75, react: 0.1 }, L: { left: NORMAL, right: NORMAL }
  },
  "cn3-r-part": {
    name: "Right third nerve palsy, partial", short: "Right third nerve palsy, partial",
    desc: "The right lid is a little lower and the right pupil larger. The right eye stops short turning in and looking up. The left eye is normal.",
    R: { left: weak(0.72, 0.5, 0.6), right: NORMAL, rest: -3, up: 0.62, down: 0.85, lid: 0.24, pupil: 1.65, react: 0.35 }, L: { left: NORMAL, right: NORMAL }
  },
  "gen": {
    name: "Gaze-evoked nystagmus that changes direction", short: "Direction-changing nystagmus",
    desc: "Steady looking straight ahead. Looking right, both eyes beat to the right; looking left, both beat to the left.",
    R: { left: NYST, right: NYST }, L: { left: NYST, right: NYST }
  },
  "vest-l": {
    name: "Loss of the left vestibular organ, acute", short: "Nystagmus beating to the right",
    desc: "Both eyes drift to the left and beat to the right, most when looking right and least when looking left.",
    R: { left: NORMAL, right: NORMAL }, L: { left: NORMAL, right: NORMAL }, vest: { dir: -1, amp: 3.2, tor: 3 }
  },
  "vgp": {
    name: "Vertical gaze palsy with slow vertical saccades", short: "Slow, limited vertical gaze",
    desc: "Looking up or down, both eyes move slowly and stop short. Side to side they are fast. Small jerks interrupt steady gaze.",
    R: { left: NORMAL, right: NORMAL, up: 0.4, down: 0.35 }, L: { left: NORMAL, right: NORMAL, up: 0.4, down: 0.35 }, vvel: 0.16, swj: { amp: 1.7 }
  },
  "dev-l": {
    name: "Gaze deviation to the left", short: "Gaze to the left",
    desc: "At rest both eyes are turned to the left. Looking right, they barely pass the midline.",
    R: { left: NORMAL, right: weak(0.2, 0.7, 0.18), rest: 17 }, L: { left: NORMAL, right: weak(0.2, 0.7, 0.18), rest: 17 }
  },
  "cn6-bi": {
    name: "Sixth nerve palsy on both sides", short: "Both sixth nerves",
    desc: "Both eyes are turned in slightly. Looking to either side, the eye that should turn out is slow and stops short.",
    R: { left: NORMAL, right: weak(0.4, 0.3, 0.32), rest: 4 }, L: { left: weak(0.4, 0.3, 0.32), right: NORMAL, rest: -4 }
  }
};
/* the same lesion on the other side */
function mirror(l, name, short, desc) {
  function eye(e) { return Object.assign({}, e, { left: e.right, right: e.left, rest: e.rest ? -e.rest : 0 }); }
  return Object.assign({}, l, { name: name, short: short, desc: desc, R: eye(l.L), L: eye(l.R), vest: l.vest ? { dir: -l.vest.dir, amp: l.vest.amp, tor: l.vest.tor ? -l.vest.tor : 0 } : undefined });
}
function swapSides(t) { return t.replace(/\b(left|right|Left|Right)\b/g, function (w) { return { left: "right", right: "left", Left: "Right", Right: "Left" }[w]; }); }
[["cn6-l", "cn6-r"], ["nuc6-l", "nuc6-r"], ["oah-l", "oah-r"], ["cn3-r", "cn3-l"], ["cn3-r-part", "cn3-l-part"], ["vest-l", "vest-r"], ["dev-l", "dev-r"]].forEach(function (p) {
  var l = LESIONS[p[0]]; LESIONS[p[1]] = mirror(l, swapSides(l.name), swapSides(l.short), swapSides(l.desc));
});

/* a code from the list above, or an object of the same shape (missing parts are normal) */
function lesionOf(code) {
  if (code && typeof code === "object") return Object.assign({ name: "Eye movements", short: "", desc: "" }, code, { R: Object.assign({ left: NORMAL, right: NORMAL }, code.R), L: Object.assign({ left: NORMAL, right: NORMAL }, code.L) });
  return LESIONS[code] || LESIONS.none;
}
function okLesion(code) { return !!(code && (typeof code === "object" || LESIONS[code])); }
/* vertical position of one eye when the command is v */
function vert(eye, v) { var g = v > 0 ? eye.up : eye.down; return (eye.vrest || 0) * (1 - Math.min(1, Math.abs(v) / 20)) + v * (g == null ? 1 : g); }
/* spontaneous nystagmus of a vestibular loss: slow drift away from dir, quick beat toward it, stronger when looking toward dir */
function vestWave(vs, t, h) {
  var hz = 2.2, q = 0.16, ph = (((t * hz) % 1) + 1) % 1, a = vs.amp * clamp(0.62 + 0.5 * vs.dir * h / RANGE, 0.1, 1.15), x = ph < 1 - q ? ph / (1 - q) : 1 - mj((ph - (1 - q)) / q);
  return { h: -vs.dir * a * (x - 0.5), tor: (vs.tor || 0) * (a / vs.amp) * (x - 0.5) };
}
/* square-wave jerks: small paired jumps that interrupt steady gaze, at irregular times */
function swjWave(j, t) {
  var slot = 0.95, k = Math.floor(t / slot), r = lcg(k * 7919 + 13); r(); r(); var use = r() < 0.75, at = 0.1 + r() * 0.45, dir = r() < 0.5 ? -1 : 1, u = t - k * slot - at;
  if (!use || u < 0 || u > 0.27) return 0;
  return dir * j.amp * (u < 0.03 ? mj(u / 0.03) : u > 0.24 ? 1 - mj((u - 0.24) / 0.03) : 1);
}
function ruleFor(les, eye, g) { return g > 0 ? les[eye].left : g < 0 ? les[eye].right : NORMAL; }
/* steady position of one eye (version only, before convergence) for a held gaze command g */
function restPos(les, eye, g) {
  var r0 = les[eye].rest || 0;
  if (!g) return r0;
  var full = sgn(g) * ruleFor(les, eye, g).gain * RANGE;
  return r0 + (Math.abs(g) / RANGE) * (full - r0);
}
function sacDur(a) { a = Math.abs(a); return a < 0.05 ? 0 : 0.024 + 0.0022 * a; }   /* 30 degrees: 90 ms */
function nystK(g) { return clamp((Math.abs(g) - 8) / (RANGE - 8), 0, 1); }
/* jerk nystagmus: slow drift toward the centre (0 to a), then a quick beat back out */
function nystWave(tau, a) {
  var N = CFG.nystagmus, ph = (tau * N.hz) % 1, q = N.quick;
  if (ph < 1 - q) { var x = ph / (1 - q); return a * (1 - Math.exp(-2.2 * x)) / (1 - Math.exp(-2.2)); }
  return a * (1 - mj((ph - (1 - q)) / q));
}

function makeSeg(les, t0, cur, tg, how, st) {
  var N = CFG.nystagmus;
  var seg = { t0: t0, how: how, rt: st.rt != null ? !!st.rt : how === "ramp" };
  if (how === "jump") {
    var amp = Math.hypot(tg.h - cur.h, tg.v - cur.v), D = sacDur(amp), ts = t0 + LATENCY, plans = {};
    ["R", "L"].forEach(function (e) {
      var p0 = cur[e], p1 = restPos(les, e, tg.h), rule = ruleFor(les, e, tg.h);
      var into = (p1 - p0) * sgn(tg.h) > 0.05;                 /* moving further into that half of the field */
      var p = { p0: p0, p1: p1, type: "norm", D: D > 0 ? D : sacDur(p1 - p0) };
      if (rule.vel < 1 && into) {
        p.type = "slow";
        p.pe = p0 + (p1 - p0) * (rule.pulse / rule.gain);
        p.D = Math.max(D, Math.abs(p.pe - p0) / Math.max(amp, 1) * D / rule.vel);
        p.creep = 0.8;
      } else if (rule.nyst && nystK(tg.h) > 0) {
        p.type = "nyst"; p.k = nystK(tg.h); p.s = sgn(tg.h); p.os = 0.5 * N.peak * p.k;
        if (p.D <= 0) p.D = 0.03;
      }
      plans[e] = p;
    });
    var Dv = D / (les.vvel || 1);
    seg.settle = LATENCY + Math.max(plans.R.D + (plans.R.creep || 0), plans.L.D + (plans.L.creep || 0), Math.abs(tg.v - cur.V) > 0.05 ? Dv : D) + 0.15;
    seg.ev = function (t, still) {
      var tau = t - ts, o = { h: tg.h, v: tg.v, n: tg.n };
      ["R", "L"].forEach(function (e) {
        var p = plans[e], x;
        if (tau <= 0) x = p.p0;
        else if (p.type === "slow") x = tau < p.D ? p.p0 + (p.pe - p.p0) * mj(tau / p.D) : p.pe + (p.p1 - p.pe) * easeOut((tau - p.D) / p.creep);
        else if (p.type === "nyst") {
          if (tau < p.D) x = p.p0 + (p.p1 + p.s * p.os - p.p0) * mj(tau / p.D);
          else if (still) x = p.p1;
          else { var tn = tau - p.D; x = p.p1 + p.s * (p.os * Math.exp(-tn / 0.6) - nystWave(tn, p.k * (N.steady + (N.peak - N.steady) * Math.exp(-tn / N.decay)))); }
        }
        else x = p.D > 0 && tau < p.D ? p.p0 + (p.p1 - p.p0) * mj(tau / p.D) : p.p1;
        o[e] = x;
      });
      o.V = tau <= 0 ? cur.V : (Dv > 0 && tau < Dv ? cur.V + (tg.v - cur.V) * mj(tau / Dv) : tg.v);
      o.nv = tg.n + (cur.nv - tg.n) * Math.exp(-Math.max(0, tau) / 0.22);
      return o;
    };
  } else if (how === "hold") {
    seg.settle = 0;
    seg.ev = function () { return { h: cur.h, v: cur.v, n: cur.n, R: cur.R, L: cur.L, V: cur.V, nv: cur.nv }; };
  } else {                                                       /* ramp: the target glides and the eyes pursue */
    var dur = st.dur != null ? st.dur : (st.d != null ? st.d : 1);
    var r0 = { R: restPos(les, "R", cur.h), L: restPos(les, "L", cur.h) };
    seg.settle = dur + 0.1;
    seg.ev = function (t, still) {
      var u = easeIO((t - t0) / dur), o = { h: lerp(cur.h, tg.h, u), v: lerp(cur.v, tg.v, u), n: lerp(cur.n, tg.n, u) };
      var dec = Math.exp(-Math.max(0, t - t0) / 0.07);
      ["R", "L"].forEach(function (e) {
        var x = restPos(les, e, o.h) + (cur[e] - r0[e]) * dec, k = ruleFor(les, e, o.h).nyst ? nystK(o.h) : 0;
        if (k > 0 && !still) x -= sgn(o.h) * nystWave(t, k * N.steady) * (1 - dec);
        o[e] = x;
      });
      o.V = o.v + (cur.V - cur.v) * dec;
      o.nv = o.n + (cur.nv - cur.n) * dec;
      return o;
    };
  }
  return seg;
}

function compile(code, man, from) {
  var les = lesionOf(code);
  var cur = from ? { h: from.h, v: from.v, n: from.n, R: from.R, L: from.L, V: from.V, nv: from.nv }
                 : { h: 0, v: 0, n: 0, R: restPos(les, "R", 0), L: restPos(les, "L", 0), V: 0, nv: 0 };
  var segs = [], t = 0;
  function add(st) {
    var tg = { h: st.h != null ? st.h : cur.h, v: st.v != null ? st.v : cur.v, n: st.near != null ? st.near : cur.n };
    var same = Math.abs(tg.h - cur.h) < 1e-6 && Math.abs(tg.v - cur.v) < 1e-6 && Math.abs(tg.n - cur.n) < 1e-6;
    var seg;
    if (same) {
      if (!segs.length) segs.push(makeSeg(les, t, cur, tg, "hold", st));
      seg = segs[segs.length - 1];
      t += st.d != null ? st.d : 0;
    } else {
      seg = makeSeg(les, t, cur, tg, st.how || (Math.abs(tg.n - cur.n) > 1e-6 ? "ramp" : "jump"), st);
      segs.push(seg);
      t += st.d != null ? st.d : seg.settle;
    }
    cur = seg.ev(t);
  }
  /* come back to primary gaze first, at real speed, when the maneuver expects to start there */
  if (from && man.home !== false && (Math.abs(cur.h) > 0.5 || Math.abs(cur.v) > 0.5 || cur.n > 0.02 || cur.nv > 0.02)) {
    var wasNear = cur.n > 0.02 || cur.nv > 0.02;
    add({ h: 0, v: 0, near: 0, how: wasNear ? "ramp" : "jump", rt: true, d: wasNear ? 0.85 : LATENCY + sacDur(Math.hypot(cur.h, cur.v)) + 0.22 });
  }
  var loopStart = t;
  man.steps.forEach(add);
  if (!segs.length) segs.push(makeSeg(les, 0, cur, cur, "hold", {}));
  var tl = { segs: segs, end: t, loop: !!man.loop, loopStart: loopStart, pose: man.pose, lesion: code };
  tl.at = function (time, still) {
    if (tl.loop && time >= tl.end && tl.end > tl.loopStart) time = tl.loopStart + (time - tl.loopStart) % (tl.end - tl.loopStart);
    var i = segs.length - 1;
    while (i > 0 && time < segs[i].t0) i--;
    var raw = segs[i].ev(time, still), nv = clamp(raw.nv, 0, 1), add = 0, tor = 0;
    if (!still && les.vest) { var w = vestWave(les.vest, time, raw.h); add += w.h; tor = w.tor; }
    if (!still && les.swj) add += swjWave(les.swj, time);
    return {
      t: time,
      rightDeg: raw.R * (1 - nv) + CONV * nv + add, leftDeg: raw.L * (1 - nv) - CONV * nv + add,
      rightV: vert(les.R, raw.V), leftV: vert(les.L, raw.V), torsion: tor,
      lidR: les.R.lid || 0, lidL: les.L.lid || 0, pupilR: les.R.pupil || 1, pupilL: les.L.pupil || 1,
      targetDeg: raw.h, targetV: raw.v, near: raw.n,
      pupil: 1 - (1 - PUPIL_NEAR) * nv,
      seg: i, realTime: segs[i].rt, done: !tl.loop && time >= tl.end, raw: raw
    };
  };
  return tl;
}

function rep(steps, n) { var out = []; for (var i = 0; i < n; i++) out = out.concat(steps); return out; }
var HOLD = 0.75;   /* seconds of held gaze in the looping demonstrations (3 s in slow motion) */
var MANEUVERS = {
  primary:  { label: "Straight ahead", steps: [{ h: 0, v: 0, near: 0 }], home: false },
  right:    { label: "Look right", steps: [{ h: -RANGE }] },
  left:     { label: "Look left", steps: [{ h: RANGE }] },
  updown:   { label: "Up and down", steps: [{ v: VRANGE, d: 0.85 }, { v: -VRANGE, d: 0.95 }, { v: 0 }] },
  saccades: { label: "Fast looks", steps: rep([{ h: RANGE, d: 0.74 }, { h: 0, d: 0.5 }], 3) },
  near:     { label: "Near target", steps: [{ near: 1, how: "ramp", dur: 1.1 }] },
  /* loops */
  saccadesLoop: { steps: [{ h: 0, d: 0.3 }, { h: RANGE, d: 0.74 }, { h: 0, d: 0.3 }], loop: true, pose: 0.9 },
  leftLoop:  { steps: [{ h: 0, d: 0.3 }, { h: RANGE, d: LATENCY + 0.09 + HOLD }, { h: 0, d: LATENCY + 0.09 + 0.2 }], loop: true, pose: 1.2 },
  rightLoop: { steps: [{ h: 0, d: 0.3 }, { h: -RANGE, d: LATENCY + 0.09 + HOLD }, { h: 0, d: LATENCY + 0.09 + 0.2 }], loop: true, pose: 1.2 },
  upLoop:   { steps: [{ v: 0, d: 0.3 }, { v: VRANGE, d: LATENCY + 0.6 + HOLD }, { v: 0, d: LATENCY + 0.6 }], loop: true, pose: 1.4 },
  downLoop: { steps: [{ v: 0, d: 0.3 }, { v: -VRANGE, d: LATENCY + 0.6 + HOLD }, { v: 0, d: LATENCY + 0.6 }], loop: true, pose: 1.4 },
  updownLoop: { steps: [{ v: 0, d: 0.3 }, { v: VRANGE, d: LATENCY + 0.6 + HOLD }, { v: -VRANGE, d: LATENCY + 0.7 + HOLD }, { v: 0, d: LATENCY + 0.6 }], loop: true, pose: 1.4 },
  sidesLoop: { steps: [{ h: 0, d: 0.6 }, { h: -RANGE, d: LATENCY + 0.09 + 1.7 }, { h: 0, d: 0.6 }, { h: RANGE, d: LATENCY + 0.09 + 1.7 }], loop: true, pose: 1.6 },
  still:    { steps: [{ h: 0, v: 0, near: 0, d: 6 }], home: false },
  pursuitLeft: { steps: [{ h: RANGE, how: "ramp", dur: 1.5 }] },
  pursuitH: { steps: [
      { h: 0, v: 0, d: 0.7 },
      { h: RANGE, how: "ramp", d: 1.6 }, { v: 17, how: "ramp", d: 1.0 }, { v: -17, how: "ramp", d: 1.6 }, { v: 0, how: "ramp", d: 1.0 },
      { h: -RANGE, how: "ramp", d: 2.8 }, { v: 17, how: "ramp", d: 1.0 }, { v: -17, how: "ramp", d: 1.6 }, { v: 0, how: "ramp", d: 1.0 },
      { h: 0, how: "ramp", d: 1.6 }
    ], loop: true, pose: 2.2 },
  nearLoop: { steps: [{ near: 0, d: 0.9 }, { near: 1, how: "ramp", dur: 1.1, d: 4.4 }, { near: 0, how: "ramp", dur: 0.9, d: 1.0 }], loop: true, pose: 3.5 }
};

var tlCache = {};
function timeline(lesion, maneuver, from) {
  if (maneuver && maneuver.segs) return maneuver;
  var man = typeof maneuver === "string" ? MANEUVERS[maneuver] : Array.isArray(maneuver) ? { steps: maneuver } : maneuver;
  if (!man || !man.steps) throw new Error("EyeKit: unknown maneuver " + maneuver);
  if (!from && typeof maneuver === "string" && typeof lesion === "string") {
    var key = lesion + "|" + maneuver;
    return tlCache[key] || (tlCache[key] = compile(lesion, man));
  }
  return compile(lesion, man, from && from.raw ? from.raw : from);
}
function simulate(lesion, maneuver, t, from) { return timeline(lesion, maneuver, from).at(t); }
function restPosition(lesion, gazeDeg, near) {
  var les = lesionOf(lesion), n = clamp(near || 0, 0, 1);
  return { rightDeg: restPos(les, "R", gazeDeg) * (1 - n) + CONV * n, leftDeg: restPos(les, "L", gazeDeg) * (1 - n) - CONV * n };
}

/* ==========================================================================
   2. THE ILLUSTRATION (EyePair)
   Face units: the globe has radius 100; the eyes sit at x = -260 (the right
   eye, screen left) and x = +260 (the left eye), y = 0.
   ========================================================================== */
var RG = 100, IR = 49, PU = 18.5, EX = 260;
/* ---------- how the person looks: { tone: 0 (deep brown) to 1 (very light), iris, hair, age }.
   The drawing is painted in the deep tone; other tones are mixed from it, shadows less than lights, so the modelling stays. */
var IRIS = {   /* inner ring, inner, middle, outer, edge, limbus, light fibres, dark fibres, collarette */
  brown: ["#6B4428", "#7C512E", "#5B3920", "#38220F", "#21130A", "#1C1009", "#B58048", "#1C0F08", "#A06E3E"],
  hazel: ["#7E5A30", "#9A7440", "#74592F", "#43391C", "#28220F", "#201A0C", "#CDA860", "#2F2610", "#B98A48"],
  green: ["#8A9166", "#93A070", "#6C7E50", "#3F4F30", "#26331D", "#1D2716", "#C9CFA2", "#2F3B22", "#B9A15C"],
  blue:  ["#7F97A8", "#8FB0C6", "#5F86A3", "#34536B", "#1E3445", "#182A38", "#C9DCE8", "#2A4357", "#D9C9A0"],
  grey:  ["#8C949A", "#9BA5AC", "#737E87", "#47515A", "#2A3239", "#20272D", "#D5DCE1", "#39434B", "#C2B690"]
};
var HAIR = { black: "#1E1411", brown: "#4A342A", light: "#8F6E4C", grey: "#85807B", white: "#C9C4BD" };
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(clamp(v, 0, 255)).toString(16)).slice(-2); }).join(""); }
function mix(a, b, k) { var x = rgb(a), y = rgb(b); return hex(x.map(function (v, i) { return lerp(v, y[i], k); })); }
function lum(h) { var c = rgb(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
function paint(look) {
  var l = look || {}, tone = clamp(l.tone == null ? 0 : +l.tone, 0, 1), age = +l.age || 0, hair = HAIR[l.hair] || (/^#[0-9a-f]{6}$/i.test(l.hair || "") ? l.hair : age >= 70 ? HAIR.grey : HAIR.black);
  return {
    s: function (h) { return tone ? mix(h, "#FFE2CF", tone * (0.46 + 0.38 * clamp(lum(h) / 0.42, 0, 1))) : h; },          /* skin */
    l: function (h) { return tone ? mix(h, "#C98F75", tone * 0.55) : h; },                                              /* lines on the skin */
    iris: IRIS[l.iris] || IRIS.brown, hair: hair, lash: hair === HAIR.black ? "#1A0F0B" : mix(hair, "#1A0F0B", 0.55), tone: tone, age: age
  };
}
var Q = paint();                                                   /* palette of the pair being drawn */

var C = {
  skinLt: "#9C6545", skin: "#8A5A3C", skinDk: "#6F4429", shade: "#5A3521", deep: "#4A2A19",
  hi: "#B27E5B", hi2: "#AD7551", blush: "#B0563F",
  brow: "#1E1411", lash: "#1A0F0B", crease: "#4E2C1A", noseLine: "#6B4029",
  sclera: "#F4EEE7", scleraSh: "#CDBBAB", caruncle: "#B4725F",
  iris: "#5B3920", irisIn: "#7C512E", irisOut: "#38220F", limbus: "#1C1009", pupil: "#0B0605",
  navy: "var(--nv-navy,#0F2B4C)", ink: "var(--nv-ink,#1A1A1A)", muted: "var(--nv-muted,#525C68)",
  hair: "var(--nv-hair,#C8C2B4)", paper: "var(--nv-cream,#F5F2EB)"
};
/* lid curves in "medial positive" eye coordinates (u toward the nose, y down): two cubics each, medial to lateral */
var LID_U = [[119, 17], [102, -1], [63, -39], [13, -39], [-38, -39], [-87, -27], [-113, -5]];
var LID_L = [[119, 17], [84, 35], [26, 47], [-20, 46], [-62, 45], [-99, 22], [-113, -5]];
var LID_C = [[112, -6], [88, -40], [54, -66], [6, -67], [-48, -68], [-104, -52], [-137, -19]];
var W_MID = [0, 0.45, 1, 1, 1, 0.55, 0];

function cubicAt(p0, p1, p2, p3, t) {
  var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]),
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
  ];
}
/* sample a 7-point chain: returns [x, y, tx, ty, nx, ny, s] with unit tangent (medial to lateral) and the normal that points up */
function sampleChain(P, n) {
  var out = [];
  for (var k = 0; k < 2; k++) for (var i = k ? 1 : 0; i <= n; i++) {
    var q = cubicAt(P[3 * k], P[3 * k + 1], P[3 * k + 2], P[3 * k + 3], i / n), L = Math.hypot(q[2], q[3]) || 1;
    var tx = q[2] / L, ty = q[3] / L, nx = ty, ny = -tx;
    if (ny > 0) { nx = -nx; ny = -ny; }
    out.push([q[0], q[1], tx, ty, nx, ny, (k + i / n) / 2]);
  }
  return out;
}
function pt(p) { return f1(p[0]) + "," + f1(p[1]); }
function chainD(P) { return "M" + pt(P[0]) + "C" + pt(P[1]) + " " + pt(P[2]) + " " + pt(P[3]) + "C" + pt(P[4]) + " " + pt(P[5]) + " " + pt(P[6]); }
function chainBack(P) { return "C" + pt(P[5]) + " " + pt(P[4]) + " " + pt(P[3]) + "C" + pt(P[2]) + " " + pt(P[1]) + " " + pt(P[0]); }
function tab(xs, ys, x) {                                           /* piecewise-linear table */
  if (x <= xs[0]) return ys[0];
  for (var i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1]));
  return ys[ys.length - 1];
}

function buildDefs(defs, pid) {
  function grad(tag, id, at, stops) {
    var g = mk(tag, Object.assign({ id: pid + id }, at), defs);
    stops.forEach(function (s) { mk("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g); });
  }
  grad("radialGradient", "skin", { gradientUnits: "userSpaceOnUse", cx: 0, cy: -40, r: 600 }, [[0, Q.s("#A06949")], [0.5, Q.s("#8D5C3E")], [1, Q.s("#77492F")]]);
  grad("radialGradient", "fade", {}, [[0, "#fff"], [0.8, "#fff"], [0.86, "#fff", 0.8], [0.92, "#fff", 0.42], [0.97, "#fff", 0.12], [1, "#fff", 0]]);
  grad("radialGradient", "scl", { gradientUnits: "userSpaceOnUse", cx: 0, cy: 4, r: 122 }, [[0, "#F7F2EB"], [0.5, "#F1E9DF"], [0.85, "#DED1C3"], [1, C.scleraSh]]);
  grad("radialGradient", "iris", {}, [[0, Q.iris[0]], [0.38, Q.iris[1]], [0.6, Q.iris[2]], [0.82, Q.iris[3]], [0.93, Q.iris[4]], [1, Q.iris[5]]]);
  grad("radialGradient", "car", {}, [[0, "#C08372"], [0.7, C.caruncle], [1, "#93574A"]]);
  grad("radialGradient", "glint", {}, [[0, "#fff", 0.98], [0.55, "#fff", 0.9], [1, "#fff", 0]]);
  grad("linearGradient", "lid", { gradientUnits: "userSpaceOnUse", x1: 0, y1: -70, x2: 0, y2: 46 }, [[0, Q.s("#70462E")], [0.22, Q.s("#86573A")], [0.55, Q.s("#945F3F")], [1, Q.s("#7C4E33")]]);
  var m = mk("mask", { id: pid + "mask", maskUnits: "userSpaceOnUse", x: -640, y: -300, width: 1280, height: 520 }, defs);
  mk("ellipse", { cx: 0, cy: -30, rx: 540, ry: 173, fill: "url(#" + pid + "fade)" }, m);
  mk("ellipse", { cx: -EX - 15, cy: -30, rx: 292, ry: 173, fill: "url(#" + pid + "fade)" }, m);
  mk("ellipse", { cx: EX + 15, cy: -30, rx: 292, ry: 173, fill: "url(#" + pid + "fade)" }, m);
}

/* the still part: skin, modelling, nose bridge, brows */
function drawFace(g, defs, pid) {
  var grads = {};
  function soft(col) {
    if (!grads[col]) {
      var id = pid + "b" + Object.keys(grads).length, rg = mk("radialGradient", { id: id }, defs);
      [[0, 1], [0.38, 0.74], [0.72, 0.24], [1, 0]].forEach(function (s) { mk("stop", { offset: s[0], "stop-color": Q.s(col), "stop-opacity": s[1] }, rg); });
      grads[col] = "url(#" + id + ")";
    }
    return grads[col];
  }
  function blob(cx, cy, rx, ry, col, op, rot) {
    return mk("ellipse", { cx: f1(cx), cy: f1(cy), rx: rx, ry: ry, fill: soft(col), opacity: op, transform: rot ? "rotate(" + rot + " " + f1(cx) + " " + f1(cy) + ")" : null }, g);
  }
  mk("rect", { x: -640, y: -300, width: 1280, height: 520, fill: "url(#" + pid + "skin)" }, g);
  /* forehead and the bridge of the nose catch the light */
  blob(0, -168, 230, 60, C.hi, 0.34);
  blob(0, 18, 30, 132, C.hi, 0.52);
  blob(0, -78, 54, 40, C.hi, 0.22);
  [-1, 1].forEach(function (sd) {
    var m = -sd;                                                  /* +1 for the right eye (nose is to the right of it) */
    var ex = sd * EX, X = function (u) { return ex + m * u; };
    blob(sd * 545, -20, 130, 230, C.shade, 0.42);                  /* temple turns away */
    blob(sd * 60, 44, 30, 112, C.shade, sd < 0 ? 0.42 : 0.34, sd * 5);   /* flank of the nose */
    blob(X(150), -44, 56, 52, C.deep, 0.46);                       /* hollow between the nose and the inner corner */
    blob(X(26), -86, 140, 30, C.shade, 0.34);                      /* fold above the upper lid */
    blob(X(-78), -104, 74, 17, C.hi, 0.30, m * 8);                 /* brow bone */
    blob(X(-4), 66, 104, 13, C.hi2, 0.34);                         /* roll of the lower lid */
    blob(X(52), 84, 84, 13, C.shade, 0.24, m * -15);               /* shadow that runs down from the inner corner */
    blob(X(-40), 132, 160, 46, C.hi2, 0.42);                       /* cheekbone */
    blob(X(-70), 126, 112, 38, C.blush, 0.12);
    blob(X(-150), 10, 46, 60, C.shade, 0.22);                      /* outer corner */
    /* delicate outlines */
    mk("path", { d: "M" + f1(sd * 31) + ",-64 C" + f1(sd * 23) + ",-14 " + f1(sd * 25) + ",52 " + f1(sd * 42) + ",132", fill: "none", stroke: Q.l(C.noseLine), "stroke-width": 2.2, "stroke-linecap": "round", opacity: sd < 0 ? 0.36 : 0.22 }, g);
    mk("path", { d: "M" + f1(X(92)) + ",43 C" + f1(X(52)) + ",70 " + f1(X(-30)) + ",80 " + f1(X(-98)) + ",50", fill: "none", stroke: Q.l(C.crease), "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.3 }, g);
    if (Q.age >= 55) {                                             /* a few lines: outer corner, lower lid, between the brows */
      var k = clamp((Q.age - 45) / 30, 0.3, 1), ln = function (d, w, o) { mk("path", { d: d, fill: "none", stroke: Q.l(C.crease), "stroke-width": w, "stroke-linecap": "round", opacity: f2(o * k) }, g); };
      ln("M" + f1(X(-132)) + ",-20 Q" + f1(X(-156)) + ",-30 " + f1(X(-184)) + ",-50", 1.6, 0.42);
      ln("M" + f1(X(-134)) + ",-4 Q" + f1(X(-162)) + ",-4 " + f1(X(-192)) + ",-12", 1.6, 0.42);
      ln("M" + f1(X(-130)) + ",12 Q" + f1(X(-156)) + ",24 " + f1(X(-182)) + ",32", 1.5, 0.36);
      ln("M" + f1(X(104)) + ",62 C" + f1(X(62)) + ",96 " + f1(X(-28)) + ",104 " + f1(X(-92)) + ",72", 1.8, 0.4);
      ln("M" + f1(X(70)) + ",98 C" + f1(X(30)) + ",118 " + f1(X(-20)) + ",120 " + f1(X(-60)) + ",106", 1.4, 0.24);
      ln("M" + f1(sd * 17) + ",-150 Q" + f1(sd * 13) + ",-126 " + f1(sd * 19) + ",-104", 1.7, 0.4);
    }
    drawBrow(g, ex, m);
  });
}
function drawBrow(g, ex, m) {
  var X = function (u) { return f1(ex + m * u); };
  var d = "M" + X(127) + ",-101C" + X(132) + ",-113 " + X(126) + ",-127 " + X(111) + ",-132" +
    "C" + X(62) + ",-151 " + X(2) + ",-166 " + X(-54) + ",-165" +
    "C" + X(-101) + ",-163 " + X(-141) + ",-141 " + X(-171) + ",-116" +
    "C" + X(-139) + ",-131 " + X(-101) + ",-141 " + X(-59) + ",-141" +
    "C" + X(-12) + ",-139 " + X(58) + ",-121 " + X(103) + ",-99" +
    "C" + X(113) + ",-94 " + X(123) + ",-94 " + X(127) + ",-101Z";
  mk("path", { d: d, fill: Q.hair, opacity: 0.9 }, g);
  /* fine hairs soften the edge: upright at the head of the brow, lying outward toward the tail */
  var top = [[111, -132], [62, -151], [2, -166], [-54, -165], [-101, -163], [-141, -141], [-171, -116]];
  var bot = [[103, -99], [58, -121], [-12, -139], [-59, -141], [-101, -141], [-139, -131], [-171, -116]];
  var T = sampleChain(top, 14), B = sampleChain(bot, 14), rnd = lcg(m > 0 ? 11 : 29), hairs = "";
  for (var i = 0; i < 64; i++) {
    var s = Math.pow(rnd(), 0.9) * 0.93, idx = Math.min(T.length - 1, Math.round(s * (T.length - 1))), f = 0.1 + rnd() * 0.95;
    var bx = lerp(B[idx][0], T[idx][0], f), by = lerp(B[idx][1], T[idx][1], f);
    var ang = lerp(-78, -8, Math.pow(s, 0.6)) + (rnd() - 0.5) * 22, len = lerp(17, 10, s) * (0.7 + rnd() * 0.5);
    var dx = -Math.cos(ang * DEG) * len, dy = Math.sin(ang * DEG) * len;      /* -x is lateral in medial-positive coordinates */
    hairs += "M" + X(bx) + "," + f1(by) + "q" + f1(m * dx * 0.35) + "," + f1(dy * 0.6) + " " + f1(m * dx) + "," + f1(dy);
  }
  mk("path", { d: hairs, fill: "none", stroke: Q.hair, "stroke-width": 1.3, "stroke-linecap": "round", opacity: 0.55 }, g);
}

function drawIris(g, pid) {
  mk("circle", { r: IR + 1.3, fill: Q.iris[5], opacity: 0.32 }, g);
  mk("circle", { r: IR, fill: "url(#" + pid + "iris)" }, g);
  var lt = "", dk = "", rnd = lcg(7);
  for (var i = 0; i < 72; i++) {
    var a = (i + rnd() * 0.8) / 72 * 2 * Math.PI, r1 = 20.5 + rnd() * 5, r2 = 33 + rnd() * 12, a2 = a + (rnd() - 0.5) * 0.07;
    var sg = "M" + f1(Math.cos(a) * r1) + "," + f1(Math.sin(a) * r1) + "L" + f1(Math.cos(a2) * r2) + "," + f1(Math.sin(a2) * r2);
    if (i % 2) lt += sg; else dk += sg;
  }
  mk("path", { d: lt, fill: "none", stroke: Q.iris[6], "stroke-width": 1.3, "stroke-linecap": "round", opacity: 0.3 }, g);
  mk("path", { d: dk, fill: "none", stroke: Q.iris[7], "stroke-width": 1.5, "stroke-linecap": "round", opacity: 0.3 }, g);
  mk("circle", { r: 25, fill: "none", stroke: Q.iris[8], "stroke-width": 2.4, opacity: 0.24 }, g);
  return mk("circle", { r: PU, fill: C.pupil }, g);
}

/* one eye: everything that moves */
function makeEye(g, pid, ex, m) {
  var U0 = LID_U.map(function (p) { return [m * p[0], p[1]]; });
  var L0 = LID_L.map(function (p) { return [m * p[0], p[1]]; });
  var C0 = LID_C.map(function (p) { return [m * p[0], p[1]]; });
  var eg = mk("g", { transform: "translate(" + ex + ",0)" }, g);
  var clip = mk("path", {}, mk("clipPath", { id: pid + "clip" + (m > 0 ? "R" : "L") }, eg));
  var globe = mk("g", { "clip-path": "url(#" + pid + "clip" + (m > 0 ? "R" : "L") + ")" }, eg);
  mk("rect", { x: -130, y: -80, width: 260, height: 150, fill: "url(#" + pid + "scl)" }, globe);
  mk("ellipse", { cx: m * 90, cy: 14, rx: 26, ry: 18, fill: "#C79684", opacity: 0.35 }, globe);
  mk("path", { d: "M" + m * 91 + ",1Q" + m * 84 + ",14 " + m * 90 + ",28", fill: "none", stroke: "#B99C8A", "stroke-width": 2, opacity: 0.5, "stroke-linecap": "round" }, globe);
  mk("ellipse", { cx: m * 104, cy: 15.5, rx: 12.5, ry: 7.5, fill: "url(#" + pid + "car)", transform: "rotate(" + m * -14 + " " + m * 104 + " 15.5)" }, globe);
  var iris = mk("g", {}, globe), pupil = drawIris(iris, pid);
  var glint = mk("ellipse", { rx: 6, ry: 6.6, fill: "url(#" + pid + "glint)" }, globe);
  var sh = [[34, 0.07], [21, 0.1], [10, 0.15]].map(function (w) { return mk("path", { fill: "none", stroke: "#2B1A11", "stroke-width": w[0], opacity: w[1] }, globe); });
  var water = mk("path", { fill: Q.s("#B88669") }, globe);
  var band = mk("path", { fill: "url(#" + pid + "lid)" }, eg);
  var creaseSoft = mk("path", { fill: "none", stroke: Q.l(C.shade), "stroke-width": 7, opacity: 0.22, "stroke-linecap": "round" }, eg);
  var crease = mk("path", { fill: "none", stroke: Q.l(C.crease), "stroke-width": 2.3, opacity: 0.8, "stroke-linecap": "round" }, eg);
  var lower = mk("path", { fill: "none", stroke: Q.l("#3F2416"), "stroke-width": 1.7, opacity: 0.6, "stroke-linecap": "round" }, eg);
  var lashLine = mk("path", { fill: Q.lash }, eg);
  var lashes = mk("path", { fill: "none", stroke: Q.lash, "stroke-width": 1.5, "stroke-linecap": "round", opacity: 0.92 }, eg);
  var kGaze = "", kLid = "", kPup = "", pos = { x: 0, y: 0 };

  function lids(phi, c) {
    var sv = Math.sin(phi) * RG;                                     /* how far the iris has moved up (+) */
    var dU = -sv * (sv >= 0 ? 0.62 : 0.8), dL = -sv * (sv >= 0 ? 0.1 : 0.26), dC = dU * (sv >= 0 ? 0.45 : 0.3) + c * 5;
    var Lw = L0.map(function (p, i) { return [p[0], p[1] + W_MID[i] * dL]; });
    var Up = U0.map(function (p, i) { var y = p[1] + W_MID[i] * dU; return [lerp(p[0], Lw[i][0], c), lerp(y, Lw[i][1] - 1.2, c)]; });
    var Cr = C0.map(function (p, i) { return [p[0], p[1] + (i === 0 || i === 6 ? 0.3 : 1) * dC]; });
    var dUp = chainD(Up);
    clip.setAttribute("d", dUp + chainBack(Lw) + "Z");
    sh.forEach(function (e) { e.setAttribute("d", dUp); });
    band.setAttribute("d", chainD(Cr) + "L" + pt(Up[6]) + chainBack(Up) + "Z");
    var dCr = chainD(Cr); crease.setAttribute("d", dCr); creaseSoft.setAttribute("d", dCr);
    lower.setAttribute("d", chainD(Lw));
    /* upper lash line: a tapered dark edge, heavier toward the outer third */
    var S = sampleChain(Up, 12), o = "", inn = "", n = S.length, i, q, w;
    for (i = 0; i < n; i++) {
      q = S[i]; w = tab([0, 0.12, 0.45, 0.78, 0.94, 1], [0.9, 1.9, 4.2, 5.6, 4.2, 2.6], q[6]);
      o += (i ? "L" : "M") + f1(q[0] + q[4] * w * 0.35) + "," + f1(q[1] + q[5] * w * 0.35);
      inn = "L" + f1(q[0] - q[4] * w * 0.65) + "," + f1(q[1] - q[5] * w * 0.65) + inn;
    }
    q = S[n - 1];
    lashLine.setAttribute("d", o + "L" + f1(q[0] + q[2] * 9) + "," + f1(q[1] + q[3] * 9 - 1) + inn + "Z");
    /* a few short lashes on the outer two thirds */
    var ld = "";
    [7, 9, 11, 13, 15, 17, 19, 21, 22, 23].forEach(function (ix) {
      var p = S[ix], s = p[6], len = 6.5 + 7.5 * Math.sin(Math.PI * clamp((s - 0.2) / 0.82, 0, 1)), b = (10 + 42 * s + c * 100) * DEG, b2 = b * 0.45;
      var bx = p[0] + p[4] * 1.2, by = p[1] + p[5] * 1.2;
      ld += "M" + f1(bx) + "," + f1(by) + "Q" + f1(bx + (p[4] * Math.cos(b2) + p[2] * Math.sin(b2)) * len * 0.55) + "," + f1(by + (p[5] * Math.cos(b2) + p[3] * Math.sin(b2)) * len * 0.55) +
        " " + f1(bx + (p[4] * Math.cos(b) + p[2] * Math.sin(b)) * len) + "," + f1(by + (p[5] * Math.cos(b) + p[3] * Math.sin(b)) * len);
    });
    lashes.setAttribute("d", ld);
    /* wet edge of the lower lid */
    var W = sampleChain(Lw, 10), a = "", bk = "";
    for (i = 1; i < W.length - 1; i++) {
      q = W[i]; w = 3.6 * Math.sin(Math.PI * q[6]);
      a += (a ? "L" : "M") + f1(q[0]) + "," + f1(q[1] + 0.6);
      bk = "L" + f1(q[0] + q[4] * w) + "," + f1(q[1] + q[5] * w) + bk;
    }
    water.setAttribute("d", a + bk + "Z");
  }

  return {
    update: function (thDeg, phDeg, pup, c, tor) {
      var th = clamp(thDeg || 0, -45, 45) * DEG, ph = clamp(phDeg || 0, -30, 30) * DEG;
      var dx = RG * Math.sin(th) * Math.cos(ph), dy = -RG * Math.sin(ph), dz = Math.cos(th) * Math.cos(ph);
      var kg = f2(dx) + "," + f2(dy), kk = kg + "|" + f1(tor || 0);
      if (kk !== kGaze) {
        kGaze = kk; pos.x = dx; pos.y = dy;
        var a = Math.atan2(dy, dx) / DEG;
        iris.setAttribute("transform", "translate(" + kg + ") rotate(" + f1(a) + ") scale(" + f3(dz) + ",1) rotate(" + f1(-a + (tor || 0)) + ")");
        glint.setAttribute("transform", "translate(" + f2(dx * 0.5) + "," + f2(dy * 0.5) + ")");   /* the reflex moves half as far as the iris */
      }
      var kp = f2(PU * (pup == null ? 1 : pup));
      if (kp !== kPup) { kPup = kp; pupil.setAttribute("r", kp); }
      var kl = f1(phDeg || 0) + "|" + f2(c);
      if (kl !== kLid) { kLid = kl; lids(ph, c); }
    },
    pos: pos
  };
}

/* texts about the person: {her} {Her} = possessive, {obj} = object form; from the option "who", otherwise from the open case */
var WHO = { her: ["her", "her"], his: ["his", "him"], their: ["their", "them"] };
function openCase() { return (window.CONSULT && window.CONSULT.pack) || {}; }
function whoOf(o) { var w = o && o.who, p = openCase().pro; return WHO[w] || (p ? [p.pos, p.obj] : WHO.their); }
function say(t, w) { return t.replace(/\{her\}/g, w[0]).replace(/\{Her\}/g, w[0].charAt(0).toUpperCase() + w[0].slice(1)).replace(/\{obj\}/g, w[1]); }
function lookOf(o) { return (o && o.look) || (openCase().patient || {}).look || null; }
var DEFAULT_ARIA = "Both eyes, brows and the bridge of the nose, seen from in front. {Her} right eye is on the left of the picture.";

function createPair(parent, opts) {
  var o = Object.assign({ width: 1100, target: true, labels: true, sideWords: true, blink: true, extra: 0, x: 0, y: 0, fontSize: 20 }, opts || {});
  var W = o.width, k = W / 1100, s = o.scale || 0.96 * k, fs = o.fontSize;
  var trackY = o.target ? Math.round(16 + 24 * k) : 0;
  var eyeY = Math.round((o.target ? trackY + 14 : 4) + 203 * s);
  var labelY = Math.round(eyeY + 143 * s + fs + 6);
  var H = o.height || ((o.labels ? labelY + 12 : Math.round(eyeY + 148 * s)) + o.extra);
  var pid = "ea" + (++uid) + "-", who = whoOf(o), lidMin = o.lids || {}, pupMul = o.pupils || {}; Q = paint(lookOf(o));
  var inSvg = parent.namespaceURI === NS;
  var node = inSvg ? mk("g", { transform: "translate(" + o.x + "," + o.y + ")" }, parent)
                   : mk("svg", { viewBox: "0 0 " + W + " " + H, "class": "ea-fig", role: "img", "aria-label": say(o.ariaLabel || DEFAULT_ARIA, who) }, parent);
  if (inSvg && o.ariaLabel) { node.setAttribute("role", "img"); node.setAttribute("aria-label", say(o.ariaLabel, who)); }
  var defs = mk("defs", {}, node);
  buildDefs(defs, pid);

  /* target track (under everything) */
  var TX = 0.365 * W, TY = 22 * (0.6 + 0.4 * k), tr = W > 900 ? 10 : 8.5, tgt = null, tgtDisc = null, tgtLabel = null;
  if (o.target) {
    var tk = mk("g", { style: "stroke:" + C.hair, "stroke-width": 1.5, fill: "none", "stroke-linecap": "round" }, node);
    mk("path", { d: "M" + f1(W / 2 - TX) + "," + trackY + "H" + f1(W / 2 + TX) + "M" + f1(W / 2) + "," + (trackY - 5) + "v10M" + f1(W / 2 - TX) + "," + (trackY - 5) + "v10M" + f1(W / 2 + TX) + "," + (trackY - 5) + "v10" }, tk);
  }
  var face = mk("g", { transform: "translate(" + f1(W / 2) + "," + eyeY + ") scale(" + f3(s) + ")" }, node);
  drawFace(mk("g", { mask: "url(#" + pid + "mask)" }, face), defs, pid);
  var eyes = { R: makeEye(face, pid, -EX, 1), L: makeEye(face, pid, EX, -1) };
  var centre = { R: { x: W / 2 - EX * s, y: eyeY }, L: { x: W / 2 + EX * s, y: eyeY } };

  var noteEl = null;
  if (o.labels) {
    var lg = mk("g", { "font-family": FONT, "text-anchor": "middle" }, node);
    [["R", who[0] + " right eye", centre.R.x], ["L", who[0] + " left eye", centre.L.x]].forEach(function (d) {
      var t = mk("text", { x: f1(d[2]), y: labelY, "font-size": fs + 2 }, lg);
      mk("tspan", { "font-weight": 700, style: "fill:" + C.navy }, t).textContent = d[0];
      if (o.sideWords) mk("tspan", { dx: 9, "font-size": fs, style: "fill:" + C.muted }, t).textContent = d[1];
    });
    noteEl = mk("text", { x: f1(W / 2), y: labelY, "font-size": fs, "font-style": "italic", style: "fill:" + C.muted }, lg);
  }
  if (o.target) {
    tgt = mk("g", {}, node);
    tgtDisc = mk("circle", { r: tr + 3.5, style: "fill:" + C.paper, "fill-opacity": 0 }, tgt);
    mk("circle", { r: tr, fill: "none", style: "stroke:" + C.navy, "stroke-width": 2.6 }, tgt);
    mk("circle", { r: tr * 0.34, style: "fill:" + C.navy }, tgt);
    tgtLabel = mk("text", { x: tr + 9, y: fs * 0.34, "font-family": FONT, "font-size": fs, style: "fill:" + C.muted + ";stroke:" + C.paper, "stroke-width": 6, "stroke-linejoin": "round", "paint-order": "stroke" }, tgt);
    tgtLabel.textContent = "target";
  }
  var overlay = mk("g", { "font-family": FONT }, node);

  /* blinks: 150 ms, every 4 to 7 s, never in the 2.5 s after a gaze shift */
  var canBlink = o.blink && !reducedMotion(), nextBlink = performance.now() + 2500 + Math.random() * 3000, blinkAt = -1, kT = "";
  function lidClosure(now) {
    if (!canBlink || !CFG.blink) return 0;
    if (blinkAt < 0 && now >= nextBlink) blinkAt = now;
    if (blinkAt < 0) return 0;
    var e = now - blinkAt;
    if (e >= 150) { blinkAt = -1; nextBlink = now + 4000 + Math.random() * 3000; return 0; }
    return e < 55 ? Math.pow(e / 55, 2) : 1 - easeOut((e - 55) / 95);
  }
  var api = {
    node: node, svg: inSvg ? (parent.ownerSVGElement || parent) : node, width: W, height: H, unit: s, eyes: centre, labelY: labelY, overlay: overlay,
    set: function (st) {
      var c = lidClosure(performance.now());
      var p = st.pupil == null ? 1 : st.pupil;
      eyes.R.update(st.rightDeg, st.rightV, p * (st.pupilR || 1) * (pupMul.R || 1), Math.max(c, st.lidR || 0, lidMin.R || 0), st.torsion);
      eyes.L.update(st.leftDeg, st.leftV, p * (st.pupilL || 1) * (pupMul.L || 1), Math.max(c, st.lidL || 0, lidMin.L || 0), st.torsion);
      if (tgt) {
        var n = clamp(st.near || 0, 0, 1);
        var x = lerp(W / 2 + (st.targetDeg || 0) / RANGE * TX, W / 2, n), y = lerp(trackY - (st.targetV || 0) / VRANGE * TY, eyeY + 34 * s, n);
        var key = f1(x) + "," + f1(y) + "," + f2(n);
        if (key !== kT) {
          kT = key;
          tgt.setAttribute("transform", "translate(" + f1(x) + "," + f1(y) + ") scale(" + f3(1 + 0.4 * n) + ")");
          tgtDisc.setAttribute("fill-opacity", f2(0.92 * clamp(n * 3, 0, 1)));
          tgtLabel.setAttribute("opacity", f2(1 - clamp(n * 4, 0, 1)));
        }
      }
    },
    irisCenter: function (side) { var e = eyes[side], c0 = centre[side]; return { x: c0.x + e.pos.x * s, y: c0.y + e.pos.y * s }; },
    note: function (text) { if (noteEl) noteEl.textContent = text || ""; },
    blink: function () { if (blinkAt < 0) blinkAt = performance.now(); },
    holdBlinks: function (ms) { nextBlink = Math.max(nextBlink, performance.now() + ms); },
    destroy: function () { if (node.parentNode) node.parentNode.removeChild(node); }
  };
  api.set({ rightDeg: 0, leftDeg: 0, rightV: 0, leftV: 0, pupil: 1, targetDeg: 0, targetV: 0, near: 0 });
  return api;
}

/* ==========================================================================
   3. PLAYER (one requestAnimationFrame loop per widget)
   ========================================================================== */
function player(o) {
  o = o || {};
  var lesion = okLesion(o.lesion) ? o.lesion : "none", speed = o.speed == null ? CFG.slow : o.speed;
  var el = o.el || (o.pair && o.pair.node), still = reducedMotion();
  var tl = timeline(lesion, "primary"), t = 0, state = tl.at(0), raf = 0, last = 0, alive = true, seen = false, miss = 0;
  var onEnd = null, ended = true, lastSeg = -1, sync = false, tick = 0, visible = true;
  function draw() { if (o.pair) o.pair.set(state); if (o.onFrame) o.onFrame(state); }
  function frame(now) {
    raf = 0;
    if (!alive) return;
    if (el) {
      if (el.isConnected) seen = true;
      else if (seen || ++miss > 180) { alive = false; return; }
    }
    if (el && (tick++ % 20) === 0) visible = !el.getClientRects || el.getClientRects().length > 0;
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (visible) {
      if (sync && tl.loop) t = tl.loopStart + ((now / 1000) * speed) % (tl.end - tl.loopStart);
      else t += dt * (state.realTime ? 1 : speed);
      state = tl.at(t);
      if (state.seg !== lastSeg) { lastSeg = state.seg; if (o.pair) o.pair.holdBlinks(2500); }
      draw();
      if (!ended && !tl.loop && t >= tl.end) { ended = true; if (onEnd) onEnd(state); }
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (alive && !raf && !still) raf = requestAnimationFrame(frame); }
  draw(); start();
  return {
    play: function (maneuver, opt) {
      opt = opt || {};
      if (opt.speed != null) speed = opt.speed;
      var man = typeof maneuver === "string" ? MANEUVERS[maneuver] : Array.isArray(maneuver) ? { steps: maneuver } : maneuver;
      if (opt.loop != null) man = Object.assign({}, man, { loop: !!opt.loop });
      sync = !!opt.sync;
      tl = compile(lesion, man, sync ? null : state.raw);
      t = 0; lastSeg = -1; ended = false; onEnd = opt.onEnd || null;
      if (still) {                                                 /* reduced motion: show the end state, no loop */
        state = tl.at(tl.loop ? tl.loopStart + (tl.pose != null ? tl.pose : 0) : tl.end + 6, true);
        draw(); ended = true;
        if (onEnd && !tl.loop) onEnd(state);
        return;
      }
      state = tl.at(0);
      start();
    },
    setSpeed: function (x) { speed = x; },
    setLesion: function (code) { lesion = okLesion(code) ? code : "none"; },
    state: function () { return state; },
    stop: function () { alive = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  };
}
function run(o) {
  var p = player(o);
  p.play(o.maneuver || "primary", { loop: o.loop, onEnd: o.onEnd, sync: o.sync });
  return p;
}

/* ==========================================================================
   4. WIDGETS
   ========================================================================== */
var CSS = [
  ".ea-w{display:block;position:relative;font-family:Arial,Helvetica,sans-serif;line-height:1.3;color:var(--nv-ink,#1A1A1A);text-align:left}",
  ".ea-w *{box-sizing:border-box}",
  ".ea-w .ea-fig{display:block;width:100%;height:auto;max-width:none;background:none}",
  ".ea-w .ea-caption{margin:.2em 0 .5em;padding:0;font-size:1.09em;line-height:1.3;min-height:1.3em;color:var(--nv-ink,#1A1A1A)}",
  ".ea-w .ea-caption b{font-weight:700;color:var(--nv-navy,#0F2B4C)}",
  ".ea-w.ea-primer .ea-caption{font-size:1em}",
  ".ea-w .ea-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.3em;margin:0;padding:0}",
  ".ea-w .ea-seg{display:inline-flex;margin-left:auto}",
  ".ea-w .ea-seg .ea-btn+.ea-btn{margin-left:-1.5px}",
  ".ea-w .ea-btn{-webkit-appearance:none;appearance:none;font-family:inherit;font-size:.84em;font-weight:400;line-height:1.2;letter-spacing:0;text-transform:none;margin:0;padding:.44em .56em;min-height:0;width:auto;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);box-shadow:none;cursor:pointer;white-space:nowrap}",
  ".ea-w .ea-btn:hover{border-color:var(--nv-navy,#0F2B4C)}",
  ".ea-w .ea-btn:focus-visible{outline:3px solid var(--nv-blue,#0072B2);outline-offset:2px;position:relative;z-index:1}",
  ".ea-w .ea-btn[aria-pressed=\"true\"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}",
  ".ea-w .ea-lab{opacity:0;transition:opacity .4s ease}",
  ".ea-w .ea-lab.ea-on{opacity:1}",
  ".ea-w .ea-lab.ea-on.ea-late{transition-delay:1.1s}",
  "@media (prefers-reduced-motion:reduce){.ea-w .ea-lab,.ea-w .ea-lab.ea-on.ea-late{transition:none}}"
].join("\n");
function injectCSS() {
  if (document.getElementById("ea-style")) return;
  var st = document.createElement("style"); st.id = "ea-style"; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
}
function button(parent, label, attr, val) {
  var b = h("button", "ea-btn", parent, label);
  b.type = "button"; b.setAttribute("aria-pressed", "false");
  if (attr) b.setAttribute(attr, val);
  return b;
}
function onBar(bar, fn) {
  bar.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!b || !bar.contains(b)) return;
    e.stopPropagation();
    fn(b);
    if (e.detail) b.blur();          /* after a mouse click, give the keyboard back to the slide system */
  });
}
function teardown(el, pl, cls) {
  return function () {
    pl.stop();
    while (el.firstChild) el.removeChild(el.firstChild);
    cls.forEach(function (c) { el.classList.remove(c); });
    delete el.__api;
  };
}

/* ---- a. exam: eye movements, no diagnosis shown ---- */
var EXAM_TESTS = [
  { key: "primary", label: "Straight ahead", cap: "Looking straight ahead" },
  { key: "right", label: "Look right", cap: "Looking to {her} right" },
  { key: "left", label: "Look left", cap: "Looking to {her} left" },
  { key: "updown", label: "Up and down", cap: "Looking up, then down", finite: true },
  { key: "saccades", label: "Fast looks", cap: "Fast looks to {her} left and back, three times", finite: true },
  { key: "near", label: "Near target", cap: "Looking at a near target" }
];
var EXAM_AUTO = [
  { key: "primary" }, { key: "right" }, { key: "left" },
  { key: "saccadesLoop", press: "saccades", cap: "Fast looks to {her} left and back, in slow motion", slow: true },
  { key: "near" }, { key: "primary" }
];
function mountExam(el, opts) {
  var lesion = okLesion(opts.lesion) ? opts.lesion : "none", auto = !!opts.auto, who = whoOf(opts);
  el.classList.add("ea-w", "ea-exam");
  var pair = createPair(el, { width: 1100, who: opts.who, look: opts.look, lids: opts.lids, pupils: opts.pupils, ariaLabel: "{Her} eyes, seen from in front, while {her} eye movements are tested. {Her} right eye is on the left of the picture." });
  var cap = h("div", "ea-caption", el); cap.setAttribute("aria-live", "polite");
  var bar = h("div", "ea-bar", el); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Eye movement tests");
  var btn = {}, byKey = {};
  EXAM_TESTS.forEach(function (t) { byKey[t.key] = t; btn[t.key] = button(bar, t.label, "data-ea-test", t.key); });
  var seg = h("div", "ea-seg", bar); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Playback speed");
  var bSlow = button(seg, "Slow motion"), bReal = button(seg, "Real speed");
  var pl = player({ pair: pair, lesion: lesion, el: el, speed: CFG.slow }), step = -1;
  function mark(key, text) { for (var k in btn) btn[k].setAttribute("aria-pressed", String(k === key)); cap.textContent = say(text, who); }
  function setSlow(v) { bSlow.setAttribute("aria-pressed", String(v)); bReal.setAttribute("aria-pressed", String(!v)); pl.setSpeed(v ? CFG.slow : 1); }
  function go(key, a) {
    a = a || {};
    var t = byKey[a.press || key];
    mark(t.key, a.cap || t.cap);
    pl.play(key, { onEnd: t.finite && !MANEUVERS[key].loop ? function () { mark("primary", byKey.primary.cap); } : null });
  }
  onBar(bar, function (b) {
    if (b === bSlow) setSlow(true);
    else if (b === bReal) setSlow(false);
    else { step = -1; go(b.getAttribute("data-ea-test")); }
  });
  setSlow(true); mark("primary", byKey.primary.cap);
  el.__api = {
    steps: auto ? 5 : 0,
    setStep: function (n) {
      if (!auto) return;
      n = clamp(Math.round(n) || 0, 0, 5);
      if (n === step) return;
      step = n;
      if (EXAM_AUTO[n].slow) setSlow(true);
      go(EXAM_AUTO[n].key, EXAM_AUTO[n]);
    },
    destroy: teardown(el, pl, ["ea-w", "ea-exam"])
  };
}

/* ---- c. eyes: compact looping pair, no controls ---- */
var GAZE = { left: ["leftLoop", "looking to {her} left"], right: ["rightLoop", "looking to {her} right"], up: ["upLoop", "looking up"], down: ["downLoop", "looking down"], updown: ["updownLoop", "looking up and down"], sides: ["sidesLoop", "looking right, then left"], near: ["nearLoop", "looking at a near target"], still: ["still", "looking straight ahead"] };
function mountEyes(el, opts) {
  var lesion = okLesion(opts.lesion) ? opts.lesion : "none", G = GAZE[opts.gaze] || GAZE.left, L = lesionOf(lesion);
  var speed = typeof opts.speed === "number" && opts.speed > 0 ? opts.speed : CFG.slow;
  el.classList.add("ea-w", "ea-eyes");
  var pair = createPair(el, { width: opts.width || 680, target: opts.target !== false, who: opts.who, look: opts.look, lids: opts.lids, pupils: opts.pupils, ariaLabel: "Eye movements, " + G[1] + (speed < 1 ? ", in slow motion. " : ". ") + L.desc + " Seen from in front: {her} right eye is on the left of the picture." });
  if (speed < 1) pair.note("slow motion");
  var pl = player({ pair: pair, lesion: lesion, el: el, speed: speed });
  pl.play(G[0], { sync: true });
  el.__api = { steps: 0, setStep: function () {}, destroy: teardown(el, pl, ["ea-w", "ea-eyes"]) };
}

/* ---- b. primer: how to examine eye movements ---- */
var PRIMER = [
  { btn: "At rest", man: "primary", cap: "<b>At rest:</b> a light held in front of {obj} reflects from the same spot in both eyes." },
  { btn: "Turning in and out", man: "pursuitLeft", speed: 1, cap: "<b>Looking to {her} left:</b> {her} right eye turns in and {her} left eye turns out." },
  { btn: "Pursuit", man: "pursuitH", speed: 1, cap: "<b>Pursuit:</b> follow my finger. Shows how far each eye can go." },
  { btn: "Saccades", man: "saccadesLoop", speed: null, note: "slow motion", cap: "<b>Saccades:</b> look at my nose, now at my finger. Watch the speed and whether both eyes arrive together." },
  { btn: "Convergence", man: "nearLoop", speed: 1, cap: "<b>Convergence:</b> both eyes turn in for a near target. It uses a different pathway." }
];
function textBlock(g, x, y, lh, size, lines) {
  /* lines: arrays of [text, bold?, muted?] runs */
  lines.forEach(function (runs, i) {
    var t = mk("text", { x: f1(x), y: f1(y + i * lh), "font-size": size, "text-anchor": "middle" }, g);
    runs.forEach(function (r) { mk("tspan", { "font-weight": r[1] ? 700 : 400, style: "fill:" + (r[2] ? C.muted : C.ink) }, t).textContent = r[0]; });
  });
}
function mountPrimer(el, opts) {
  opts = opts || {}; var who = whoOf(opts);
  el.classList.add("ea-w", "ea-primer");
  var pair = createPair(el, { width: 1100, extra: 64, who: opts.who, look: opts.look, ariaLabel: "Normal eyes, seen from in front, shown at rest, looking to the side, following a target, jumping between targets and converging. {Her} right eye is on the left of the picture." });
  var cap = h("div", "ea-caption", el); cap.setAttribute("aria-live", "polite");
  var bar = h("div", "ea-bar", el); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Parts of the eye movement examination");
  var btns = PRIMER.map(function (p, i) { return button(bar, p.btn, "data-ea-step", i); });
  var W = pair.width, yB = pair.labelY + 36, lh = 27, R = pair.eyes.R, L = pair.eyes.L;
  /* step 0: one label, two leaders to the corneal reflexes */
  var lab0 = mk("g", { "class": "ea-lab" }, pair.overlay);
  [[R, W / 2 - 128], [L, W / 2 + 128]].forEach(function (d) {
    var x1 = d[1], y1 = yB - 23, x2 = d[0].x, y2 = d[0].y, len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    var path = "M" + f1(x1) + "," + f1(y1) + "L" + f1(x2 - ux * 9) + "," + f1(y2 - uy * 9);
    mk("path", { d: path, fill: "none", style: "stroke:" + C.paper, "stroke-width": 4.5, "stroke-linecap": "round", opacity: 0.85 }, lab0);
    mk("path", { d: path, fill: "none", style: "stroke:" + C.navy, "stroke-width": 1.5, "stroke-linecap": "round" }, lab0);
    mk("circle", { cx: f1(x2), cy: f1(y2), r: 9, fill: "none", style: "stroke:" + C.paper, "stroke-width": 1.6 }, lab0);
  });
  textBlock(lab0, W / 2, yB, lh, 22, [[["Corneal light reflex", 1], [" in the centre of each pupil:"]], [["the eyes are aligned"]]]);
  /* step 1: name the two movements */
  var lab1 = mk("g", { "class": "ea-lab ea-late" }, pair.overlay);
  textBlock(lab1, R.x, yB, lh, 22, [[["Adduction:", 1], [" turns in, toward the nose"]], [["(medial rectus, third nerve)", 0, 1]]]);
  textBlock(lab1, L.x, yB, lh, 22, [[["Abduction:", 1], [" turns out, toward the ear"]], [["(lateral rectus, sixth nerve)", 0, 1]]]);
  var pl = player({ pair: pair, lesion: "none", el: el, speed: CFG.slow }), step = -1;
  function show(n) {
    n = clamp(Math.round(n) || 0, 0, PRIMER.length - 1);
    if (n === step) return;
    step = n;
    var p = PRIMER[n];
    btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === n)); });
    cap.innerHTML = say(p.cap, who);
    lab0.setAttribute("class", "ea-lab" + (n === 0 ? " ea-on" : ""));
    lab1.setAttribute("class", "ea-lab ea-late" + (n === 1 ? " ea-on" : ""));
    pair.note(p.note || "");
    pl.play(p.man, { speed: p.speed == null ? CFG.slow : p.speed });
  }
  onBar(bar, function (b) { show(+b.getAttribute("data-ea-step")); });
  show(0);
  el.__api = { steps: PRIMER.length - 1, setStep: show, destroy: teardown(el, pl, ["ea-w", "ea-primer"]) };
}

/* ---------- registration ---------- */
var KINDS = { "exam": mountExam, "primer": mountPrimer, "eyes": mountEyes };
function mountAll(root) {
  root = root || document;
  if (!root.querySelectorAll) return;
  injectCSS();
  var list = Array.prototype.slice.call(root.querySelectorAll("[data-anim]"));
  if (root.matches && root.matches("[data-anim]")) list.unshift(root);
  list.forEach(function (el) {
    var fn = KINDS[el.getAttribute("data-anim")];
    if (!fn || el.__api) return;
    var opts = {};
    if (el.dataset && el.dataset.opts) { try { opts = JSON.parse(el.dataset.opts) || {}; } catch (e) { opts = {}; } }
    fn(el, opts);
  });
}

window.EyeKit = {
  __eaLoaded: true,
  LESIONS: LESIONS, MANEUVERS: MANEUVERS, RANGE: RANGE, VRANGE: VRANGE, CONVERGENCE: CONV, config: CFG,
  simulate: simulate, timeline: timeline, restPosition: restPosition,
  createPair: createPair, player: player, run: run, mountAll: mountAll
};
window.WIDGETS = window.WIDGETS || [];
window.WIDGETS.push(mountAll);
})();
