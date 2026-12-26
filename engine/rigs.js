/* ==========================================================================
   rigs.js : the bedside examination kit. Widget kind "rig" (class prefix rg-) and window.RigKit. Needs eyes.js. Built from work/rigs/src by work/rigs/build.sh.
     <div data-anim="rig" data-opts='{"scene":"face", ...}'></div>      scenes: face, hints, body, hand, breath, nihss
   Every picture is the examiner's view: the patient's RIGHT is on the LEFT of the screen. Options, examples and one recipe per case: docs/RIGS.md.
   ========================================================================== */
(function () {
"use strict";
/* ==========================================================================
   0. SMALL HELPERS
   ========================================================================== */
var NS = "http://www.w3.org/2000/svg", DEG = Math.PI / 180, FONT = "Arial, Helvetica, sans-serif", UID = 0;
function mk(tag, at, parent) { var e = document.createElementNS(NS, tag); if (at) for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
function h(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
function put(e, k, v) { if (e["__" + k] !== v) { e["__" + k] = v; e.setAttribute(k, v); } }
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function lerp(a, b, t) { return a + (b - a) * t; }
function sgn(x) { return x > 0 ? 1 : x < 0 ? -1 : 0; }
function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
function mj(t) { t = clamp(t, 0, 1); return t * t * t * (10 - 15 * t + 6 * t * t); }                 /* minimum-jerk step: how limbs start and stop */
function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function step(t, t0, d) { return mj((t - t0) / d); }
function bump(t, t0, up, hold, down) { return step(t, t0, up) - step(t, t0 + up + hold, down); }        /* rises, holds, falls */
function f1(x) { return String(Math.round(x * 10) / 10); }
function f2(x) { return String(Math.round(x * 100) / 100); }
function f3(x) { return String(Math.round(x * 1000) / 1000); }
function RNG(seed) { var s = (seed >>> 0) || 1; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
function tab(xs, ys, x) { if (x <= xs[0]) return ys[0]; for (var i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; }
function reduced() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
function rgb(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(clamp(v, 0, 255)).toString(16)).slice(-2); }).join(""); }
function mix(a, b, k) { var x = rgb(a), y = rgb(b); return hex(x.map(function (v, i) { return lerp(v, y[i], k); })); }
function assign() { return Object.assign.apply(Object, arguments); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }

/* smooth curve through points. A point is [x, y] or [x, y, 1] for a corner. Catmull-Rom, written as cubic Beziers. */
function spl(P, closed, k) {
  var n = P.length, out = "M" + f1(P[0][0]) + "," + f1(P[0][1]), m = closed ? n : n - 1; k = k == null ? 1 / 6 : k;
  for (var i = 0; i < m; i++) {
    var a = P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = P[i], c = P[(i + 1) % n], d = P[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
    var l1 = Math.hypot(c[0] - b[0], c[1] - b[1]), la = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ld = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1;
    var ka = k * Math.min(1, 2 * l1 / (la + l1)) * 1.12, kd = k * Math.min(1, 2 * l1 / (ld + l1)) * 1.12;                  /* no overshoot after a long neighbour */
    var x1 = b[2] ? b[0] + (c[0] - b[0]) * 0.33 : b[0] + (c[0] - a[0]) * ka, y1 = b[2] ? b[1] + (c[1] - b[1]) * 0.33 : b[1] + (c[1] - a[1]) * ka;
    var x2 = c[2] ? c[0] - (c[0] - b[0]) * 0.33 : c[0] - (d[0] - b[0]) * kd, y2 = c[2] ? c[1] - (c[1] - b[1]) * 0.33 : c[1] - (d[1] - b[1]) * kd;
    out += "C" + f1(x1) + "," + f1(y1) + " " + f1(x2) + "," + f1(y2) + " " + f1(c[0]) + "," + f1(c[1]);
  }
  return out + (closed ? "Z" : "");
}
function poly(P, closed) { return "M" + P.map(function (p) { return f1(p[0]) + "," + f1(p[1]); }).join("L") + (closed ? "Z" : ""); }
/* cubic Bezier: point at t */
function bz(p, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]]; }
/* interpolate between guide curves (each 4 points): s from 0 to 1 across the list */
function guide(G, s) { var x = clamp(s, 0, 1) * (G.length - 1), i = Math.min(G.length - 2, Math.floor(x)), f = x - i; return G[i].map(function (p, j) { return [lerp(p[0], G[i + 1][j][0], f), lerp(p[1], G[i + 1][j][1], f)]; }); }
/* ==========================================================================
   1. PEOPLE: drawing presets, chosen by the id of the open case or by the option "person".
   skin: k0 (deep shadow) to k5 (highlight); ln = line colour on the skin; red = blush; lip, lip2 = upper and lower lip.
   face: fw width, jw jaw, cw chin, fl length of the lower face, full = cheek fullness, fh = forehead height.
   ========================================================================== */
var SKIN = {
  deep:   { k0: "#331E14", k1: "#4E3022", k2: "#6A4530", k3: "#835840", k4: "#9C6D50", k5: "#B98A69", ln: "#3A2116", red: "#8A3F33", lip: "#6E3A34", lip2: "#8E524A" },
  brown:  { k0: "#3F2618", k1: "#5C3825", k2: "#7B4F35", k3: "#966446", k4: "#AE7B59", k5: "#CB9C78", ln: "#4A2A1A", red: "#A34F3E", lip: "#7E433B", lip2: "#A15F54" },
  tawny:  { k0: "#5B3826", k1: "#815338", k2: "#9F6E4F", k3: "#BA8865", k4: "#CD9F7B", k5: "#E2BC98", ln: "#653B28", red: "#B25A46", lip: "#96534A", lip2: "#B47063" },
  olive:  { k0: "#653F2D", k1: "#8E5F45", k2: "#AF7F61", k3: "#C99A7A", k4: "#DAB08F", k5: "#ECCAAB", ln: "#6F4433", red: "#BC6450", lip: "#A35F52", lip2: "#BF7C6D" },
  sand:   { k0: "#73492F", k1: "#9B6E4F", k2: "#BC8F6D", k3: "#D8AE8A", k4: "#E6C2A0", k5: "#F3D8BB", ln: "#7A4E38", red: "#C46F59", lip: "#B0695C", lip2: "#C98879" },
  light:  { k0: "#7A4C3C", k1: "#A87761", k2: "#CB9B82", k3: "#E4B9A0", k4: "#EFCBB5", k5: "#F9DFCE", ln: "#84523F", red: "#CB6F5D", lip: "#B66A60", lip2: "#CF8A7D" },
  fair:   { k0: "#80544A", k1: "#AF8071", k2: "#D1A493", k3: "#E9C2B0", k4: "#F3D3C4", k5: "#FBE6DB", ln: "#8B5A4C", red: "#D07667", lip: "#B87068", lip2: "#CF9085" }
};
var HAIRS = {
  black: { d: "#0E0A0A", b: "#1E1717", l: "#3A302F", h: "#645855" },
  coal:  { d: "#110F0F", b: "#252020", l: "#4A4341", h: "#A59E98" },
  dark:  { d: "#1D120D", b: "#33221A", l: "#553B2C", h: "#87644B" },
  brown: { d: "#2F1E15", b: "#533726", l: "#7C573C", h: "#AD855F" },
  salt:  { d: "#3A3837", b: "#63605E", l: "#9A9693", h: "#D2CFCB" },
  grey:  { d: "#65615D", b: "#938E89", l: "#BDB8B3", h: "#E6E3DF" },
  white: { d: "#A19C95", b: "#CBC6BF", l: "#E6E2DC", h: "#FAF8F5" }
};
var BASE_M = { sex: "m", face: { fw: 1, jw: 1, cw: 1, fl: 1, full: 0, fh: 1 }, eye: { type: "std", tilt: 0, open: 1, gap: 1 }, brow: { th: 1, y: 0, arch: 1 }, nose: { w: 1, l: 1, br: 1 }, mouth: { w: 1, ul: 1, ll: 1, curve: 0.12 }, neck: 1, lines: {} };
var BASE_F = { sex: "f", face: { fw: 0.955, jw: 0.9, cw: 0.84, fl: 0.945, full: 0, fh: 0.98 }, eye: { type: "std", tilt: 2, open: 1.03, gap: 0.98 }, brow: { th: 0.62, y: -4, arch: 1.15 }, nose: { w: 0.87, l: 0.95, br: 0.85 }, mouth: { w: 0.94, ul: 1.12, ll: 1.12, curve: 0.16 }, neck: 0.8, lines: {} };
function P_(base, o) { var p = assign({}, base, o); ["face", "eye", "brow", "nose", "mouth", "lines"].forEach(function (k) { p[k] = assign({}, base[k], o[k]); }); return p; }
var PEOPLE = {
  /* retired bus driver: broad, warm, grey moustache */
  stroke: P_(BASE_M, { age: 67, skin: SKIN.tawny, iris: "brown", hair: HAIRS.grey, browCol: "#6F6A66", style: "receding", beard: "moustache", wear: "shirt-check",
    face: { fw: 1.03, jw: 1.06, cw: 1.08, fl: 0.98, full: 0.6, ang: 0.5, zy: 0.2 }, eye: { type: "hood", open: 0.96, gap: 0.98, size: 1.1 }, brow: { th: 1.25, y: 4, sl: 0.4 }, nose: { w: 1.10, l: 1.03, wing: 1.12, tip: 1.22, hump: 0.45, open: 0.8 }, mouth: { w: 1.02, ul: 0.85, ll: 0.95, curve: 0.3 }, neck: 1.08, lines: { forehead: 0.55, crow: 0.8, nl: 0.7, under: 0.8, glab: 0.4, neck: 0.6 } }),
  /* restaurant owner: neat, thin metal glasses */
  vertigo: P_(BASE_M, { age: 61, skin: SKIN.sand, iris: "brown", hair: HAIRS.salt, browCol: "#38302D", style: "short", part: 1, beard: null, glasses: "metal", wear: "apron",
    face: { fw: 1.01, jw: 0.98, cw: 0.98, fl: 0.96, full: 0.3, zy: 0.7, ang: -0.1 }, eye: { type: "mono", tilt: 4, open: 0.88, gap: 1.02, size: 1.1 }, brow: { th: 0.95, y: -6, arch: 0.7 }, nose: { w: 1.0, l: 0.95, br: 0.7, wing: 1.12, tip: 1.08, open: 0.9 }, mouth: { w: 0.98, ul: 0.85, ll: 0.95, bow: 0.6, curve: 0.2 }, lines: { forehead: 0.4, crow: 0.55, nl: 0.6, under: 0.6, glab: 0.2, neck: 0.35 } }),
  /* accountant: long dark hair, first grey strands */
  thunder: P_(BASE_F, { age: 46, skin: SKIN.tawny, iris: "brown", hair: HAIRS.black, browCol: "#231916", style: "long", part: -1, wear: "blazer", ear: "stud",
    face: { fw: 0.955, jw: 0.9, cw: 0.86, fl: 0.95, full: 0.15, zy: 0.2, ang: -0.3 }, eye: { type: "std", tilt: 2, open: 1.1, gap: 0.97, size: 1.16 }, brow: { th: 0.98, y: 4, arch: 1.05 }, nose: { w: 0.88, l: 1.06, br: 1.05, wing: 1.04, tip: 0.96, hump: 0.4, dip: 0.3, open: 0.8 }, mouth: { w: 0.95, ul: 1.18, ll: 1.3, bow: 1.3, curve: 0.14 }, lines: { nl: 0.28, under: 0.45, crow: 0.12 } }),
  /* cafeteria manager: round face, hair tied back */
  status: P_(BASE_F, { age: 52, skin: SKIN.olive, iris: "brown", hair: HAIRS.dark, browCol: "#2C1D15", style: "tied", part: 1, wear: "tunic", ear: "hoop",
    face: { fw: 0.985, jw: 1.0, cw: 0.95, fl: 0.92, full: 1.0, ang: 0.5, zy: 0.3 }, eye: { type: "std", tilt: 1, open: 1.04, gap: 0.98, size: 1.12 }, brow: { th: 0.75, y: -2, arch: 1.2, sl: 0.2 }, nose: { w: 0.94, l: 0.9, br: 0.8, wing: 1.16, tip: 1.22, open: 0.95 }, mouth: { w: 1.0, ul: 0.95, ll: 1.15, bow: 0.7, curve: 0.42 }, neck: 0.88, lines: { nl: 0.5, under: 0.4, crow: 0.4, forehead: 0.12, neck: 0.4 } }),
  /* line cook: short beard, chef's jacket */
  gbs: P_(BASE_M, { age: 41, skin: SKIN.sand, iris: "brown", hair: HAIRS.black, browCol: "#1B1513", style: "textured", part: -1, beard: "short", wear: "chef",
    face: { fw: 0.985, jw: 0.98, cw: 0.98, fl: 0.98, full: -0.1, ang: 0.6, zy: 0.3 }, eye: { type: "mono", tilt: 5, open: 0.92, gap: 1.0, size: 1.12 }, brow: { th: 1.15, y: -2, arch: 0.8 }, nose: { w: 0.96, l: 0.99, br: 0.85, wing: 1.06, tip: 1.0, hump: 0.15, open: 0.8 }, mouth: { w: 0.96, ul: 0.95, ll: 1.05, curve: 0.1 }, lines: { nl: 0.12, under: 0.3 } }),
  /* nursing student: braids, scrubs */
  nmdar: P_(BASE_F, { age: 23, skin: SKIN.brown, iris: "brown", hair: HAIRS.black, browCol: "#17100E", style: "braids", wear: "scrubs", ear: "stud",
    face: { fw: 0.945, jw: 0.9, cw: 0.84, fl: 0.92, full: 0.4, fh: 0.99, zy: 0.4, ang: -0.3 }, eye: { type: "std", tilt: 3, open: 1.14, gap: 1.0, size: 1.2 }, brow: { th: 0.8, y: -2, arch: 1.1 }, nose: { w: 1.02, l: 0.9, br: 0.75, wing: 1.18, tip: 1.12, open: 0.9 }, mouth: { w: 1.0, ul: 1.5, ll: 1.45, bow: 1.1, curve: 0.34 }, lines: {} }),
  /* retired machinist: long face, white hair, blue eyes */
  mg: P_(BASE_M, { age: 71, skin: SKIN.fair, iris: "blue", hair: HAIRS.white, browCol: "#B9B2A8", style: "thin", part: -1, wear: "workshirt",
    face: { fw: 0.98, jw: 0.98, cw: 1.02, fl: 1.05, full: -0.45, ang: -0.2, tem: -0.4 }, eye: { type: "hood", open: 0.98, gap: 0.96, size: 1.08 }, brow: { th: 1.15, y: 6, arch: 0.9, sl: 0.3 }, nose: { w: 0.98, l: 1.13, br: 1.15, wing: 0.98, tip: 1.02, hump: 0.8, dip: 0.8, open: 0.7 }, mouth: { w: 1.02, ul: 0.7, ll: 0.8, curve: 0.18 }, lines: { forehead: 0.75, crow: 1, nl: 0.85, under: 0.95, glab: 0.5, neck: 1, marion: 0.5 } }),
  /* electrician: broad, weathered, crew cut, glasses pushed up */
  cord: P_(BASE_M, { age: 64, skin: SKIN.light, iris: "blue", hair: HAIRS.grey, browCol: "#877E75", style: "crew", beard: "stubble", glasses: "up", wear: "jacket",
    face: { fw: 1.06, jw: 1.12, cw: 1.15, fl: 1.0, full: 0.3, ang: 0.9, zy: -0.2 }, eye: { type: "hood", open: 0.92, gap: 0.98, size: 1.06 }, brow: { th: 1.3, y: 8, arch: 0.75 }, nose: { w: 1.16, l: 1.04, br: 1.2, wing: 1.06, tip: 1.18, hump: 0.7, open: 0.75 }, mouth: { w: 1.06, ul: 0.72, ll: 0.85, curve: 0.08 }, neck: 1.18, lines: { forehead: 0.8, crow: 0.85, nl: 0.75, under: 0.7, glab: 0.7, neck: 0.7 } }),
  /* school librarian: bob with grey streaks, cardigan */
  hsv: P_(BASE_F, { age: 59, skin: SKIN.sand, iris: "brown", hair: HAIRS.coal, grey: 0.3, browCol: "#3A302C", style: "bob", part: 1, wear: "cardigan", ear: "pearl",
    face: { fw: 0.95, jw: 0.9, cw: 0.86, fl: 0.92, full: 0.3, zy: 0.5, ang: -0.3 }, eye: { type: "mono", tilt: 4, open: 0.92, gap: 1.02, size: 1.1 }, brow: { th: 0.55, y: -6, arch: 1 }, nose: { w: 0.9, l: 0.9, br: 0.6, wing: 1.1, tip: 1.05, open: 0.85 }, mouth: { w: 0.92, ul: 0.9, ll: 1.05, bow: 0.7, curve: 0.34 }, lines: { nl: 0.55, under: 0.55, crow: 0.45, forehead: 0.1, neck: 0.4 } }),
  /* pastry chef, new mother: loose bun, tired but bright */
  cvst: P_(BASE_F, { age: 31, skin: SKIN.light, iris: "brown", hair: HAIRS.brown, browCol: "#4A3122", style: "bun", wear: "henley", freckles: 0.4,
    face: { fw: 0.935, jw: 0.87, cw: 0.82, fl: 0.95, full: 0.2, zy: 0.2, ang: -0.4 }, eye: { type: "std", tilt: 2, open: 1.08, gap: 0.99, size: 1.16 }, brow: { th: 0.8, y: 0, arch: 1.05 }, nose: { w: 0.86, l: 1.04, br: 1.0, wing: 0.98, tip: 0.94, hump: 0.45, dip: 0.2, open: 0.75 }, mouth: { w: 0.95, ul: 1.05, ll: 1.3, bow: 1.2, curve: 0.2 }, lines: { under: 0.5 } }),
  /* architect: lean, round dark glasses, grey hair combed back */
  rpd: P_(BASE_M, { age: 66, skin: SKIN.light, iris: "blue", hair: HAIRS.grey, browCol: "#7D756D", style: "swept", glasses: "round", wear: "blazer-m",
    face: { fw: 0.965, jw: 0.93, cw: 0.92, fl: 1.03, full: -0.4, ang: -0.3, zy: 0.2, tem: -0.2 }, eye: { type: "hood", open: 1.0, gap: 0.98, size: 1.06 }, brow: { th: 0.95, y: 0 }, nose: { w: 0.9, l: 1.09, br: 1.2, wing: 0.96, tip: 0.96, hump: 0.6, dip: 0.5, open: 0.65 }, mouth: { w: 0.98, ul: 0.75, ll: 0.85, curve: 0.2 }, neck: 0.95, lines: { forehead: 0.6, crow: 0.7, nl: 0.75, under: 0.7, glab: 0.3, neck: 0.6 } }),
  /* retired mathematics teacher: tall, thin, pressed shirt and navy tie */
  park: P_(BASE_M, { age: 68, skin: SKIN.deep, iris: "brown", hair: HAIRS.salt, browCol: "#3E3734", style: "cap", wear: "tie",
    face: { fw: 0.965, jw: 0.96, cw: 0.96, fl: 1.03, full: -0.25, fh: 1.03, zy: 0.5, ang: 0.1 }, eye: { type: "hood", open: 1.02, gap: 1.02, size: 1.1 }, brow: { th: 1.05, y: -2, sl: 0.3 }, nose: { w: 1.14, l: 1.02, br: 0.95, wing: 1.14, tip: 1.2, open: 0.85 }, mouth: { w: 1.06, ul: 1.3, ll: 1.3, curve: 0.14 }, neck: 0.92, lines: { forehead: 0.45, crow: 0.5, nl: 0.7, under: 0.6, neck: 0.5 } }),
  ino: P_(BASE_F, { age: 28, skin: SKIN.brown, iris: "brown", hair: HAIRS.black, browCol: "#1E1411", style: "long", part: 1, wear: "gown",
    face: { fw: 0.955, jw: 0.93, cw: 0.9, fl: 0.93, full: 0.2 }, nose: { w: 0.98, l: 0.95 }, mouth: { w: 0.95, ul: 1.25, ll: 1.3, curve: 0.12 }, lines: {} })
};
/* anybody else: from { tone, iris, hair, age, sex } */
function personOf(o) {
  o = o || {};
  if (o.person && typeof o.person === "object") return P_(o.person.sex === "f" ? BASE_F : BASE_M, assign({ skin: SKIN.olive, hair: HAIRS.dark, browCol: "#33221A", style: o.person.sex === "f" ? "tied" : "short", wear: "gown", age: 50, iris: "brown" }, o.person));
  var c = window.CONSULT || {}, id = o.person || c.id;
  if (PEOPLE[id]) return PEOPLE[id];
  var p = (c.pack || {}).patient || {}, l = o.look || p.look || {}, f = (o.sex || p.sex || "M").toString().charAt(0).toUpperCase() === "F", t = l.tone == null ? 0.6 : l.tone;
  var sk = t < 0.1 ? SKIN.deep : t < 0.3 ? SKIN.brown : t < 0.48 ? SKIN.tawny : t < 0.62 ? SKIN.olive : t < 0.78 ? SKIN.sand : t < 0.9 ? SKIN.light : SKIN.fair, hr = HAIRS[{ light: "brown" }[l.hair] || l.hair] || HAIRS.dark;
  return P_(f ? BASE_F : BASE_M, { age: l.age || 50, skin: sk, hair: hr, browCol: mix(hr.b, "#2A1C15", 0.4), iris: l.iris || "brown", style: f ? "tied" : "short", wear: "gown", lines: (l.age || 50) > 58 ? { crow: 0.6, nl: 0.6, under: 0.6, forehead: 0.4, neck: 0.4 } : { nl: 0.15 } });
}
/* ==========================================================================
   2. THE HEAD. Units as in EyeKit: 1 unit = 0.12 mm, the eyes sit at x = -260 (the RIGHT eye, screen left) and +260, y = 0, y down.
   Everything is drawn once, with a depth for every point, so the head can turn (yaw > 0 = toward the patient's LEFT, pitch > 0 = chin up).
   ========================================================================== */
var MM = 1 / 0.12, EYEX = 260, YC = 150;                                   /* units per mm; height of the axis the head turns around */
var ZM_Y = [-960, -820, -700, -560, -400, -200, -100, -20, 100, 300, 450, 565, 640, 710, 830, 940, 1000], ZM = [120, 480, 640, 745, 795, 808, 800, 772, 795, 812, 830, 836, 815, 780, 790, 735, 620];
var ZW_Y = [-960, -820, -700, -560, -400, -150, 60, 300, 480, 600, 750, 880, 940], ZW = [180, 420, 520, 590, 615, 625, 610, 580, 530, 480, 385, 260, 180];
function noseZ(x, y) { var a = Math.abs(x), w = tab([-60, 60, 200, 330, 400], [46, 62, 100, 158, 120], y), k = tab([-60, 0, 80, 180, 260, 322, 362, 392], [0, 18, 75, 130, 188, 222, 170, 0], y); return a < w ? k * Math.pow(1 - (a / w) * (a / w), 0.8) : 0; }
function surfZ(x, y) { var w = tab(ZW_Y, ZW, y), r = Math.min(1, Math.abs(x) / w), e = Math.exp(-(Math.pow((Math.abs(x) - 262) / 130, 2) + Math.pow((y + 4) / 74, 2))); return tab(ZM_Y, ZM, y) * Math.pow(1 - Math.pow(r, 2.4), 0.55) + noseZ(x, y) - 58 * e; }
function hairZ(x, y) { var q = 1 - Math.pow(x / 690, 2) - Math.pow((y + 260) / 790, 2); var a = 830 * Math.sqrt(Math.max(0, y > 100 ? 1 - Math.pow(x / 690, 2) - 0.2 : q)); return y > 100 ? lerp(a, 110, smooth((y - 100) / 320)) : a; }

/* ---- pose-able art: every item keeps its points and is written again only when the pose or the expression changes ---- */
function Art(defs, pid) {
  var items = [], grads = 0, gid = {}, P = { yaw: 0, pitch: 0, cy: 1, sy: 0, cp: 1, sp: 0, rim: 1 }, field = null, A = {};
  A.pr = function (x, y, z, hz) {
    if (z === "r") { return [x * P.rim, y]; }
    if (hz === true && y < 100) {                                                  /* hair that has turned out of sight lies on the outline */
      var q = Math.sqrt(Math.max(0.02, 1 - Math.pow((y + 260) / 790, 2))), Wy = 690 * q, Dy = 830 * q; if (z * P.cy / (Dy * Dy) - x * P.sy / (Wy * Wy) < 0) return [sgn(x) * Math.min(Math.abs(x) * P.rim * 1.01, Wy * P.rim), YC + (y - YC) * (1 - 0.1 * Math.abs(P.sp))];
    }
    if (z === "s") { var far = x * P.sy > 0, X = Math.abs(x) * P.cy; if (far) X = Math.hypot(X, (0.80 + 0.14 * smooth((Math.abs(P.sy) - 0.28) / 0.2)) * tab(ZM_Y, ZM, y) * P.sy); return [sgn(x) * X, YC + (y - YC) * P.cp - 130 * P.sp]; }
    var x1 = x * P.cy + z * P.sy, z1 = z * P.cy - x * P.sy;
    if (hz === true && A.rimW && Math.abs(P.sy) > 0.03) { var lm = A.rimW(y); if (lm != null) { lm = lm * P.rim + 3; if (Math.abs(x1) > lm) x1 = sgn(x1) * (lm - Math.min(46, (Math.abs(x1) - lm) * 0.45)); } }          /* hair that would leave the outline of the turned head wraps around it */
    if (hz === 2 && A.faceW && x1 * P.sy > 0 && Math.abs(P.sy) > 0.03 && y > -60) { var fq = A.faceW(y), as = Math.abs(P.sy); if (fq) { var fl_ = (fq[1] == null ? Math.hypot(fq[0] * P.cy, (0.80 + 0.14 * smooth((as - 0.28) / 0.2)) * tab(ZM_Y, ZM, y) * as) : fq[0] * P.cy + fq[1] * as) + 4; if (Math.abs(x1) > fl_) x1 = sgn(x1) * (fl_ - Math.min(60, (Math.abs(x1) - fl_) * 0.8)); } }          /* the same for a beard on the far cheek */
    return [x1, YC + (y - YC) * P.cp - z1 * P.sp];
  };
  function at(p, it) { var x = p[0], y = p[1]; if (it.e && field) { var d = field(x, y); x += d[0]; y += d[1]; } return A.pr(x, y, p[3] == null ? it.zf(p[0], p[1]) : p[3], it.zf === hairZ ? true : p[3] == null && it.fc ? 2 : false); }
  function away(p) { return p[1] < 100 && hairZ(p[0], p[1]) * P.cy / 689000 - p[0] * P.sy / 476000 < 0; }
  function write(it) {
    if (it.t === "c") { it.fn(P); return; }
    if (it.t === "p" && it.zf === hairZ && Math.abs(P.sy) > 0.12) { var na = 0; it.pts.forEach(function (p) { if (away(p)) na++; }); if (na > 0.75 * it.pts.length) { it.nodes.forEach(function (n) { n.setAttribute("d", "M0,0"); }); return; } }
    if (it.t === "p") { var q = it.pts.map(function (p) { var r = at(p, it); if (p[2]) r[2] = 1; return r; }), d = it.poly ? poly(q, it.closed) : spl(q, it.closed, it.k); it.nodes.forEach(function (n) { n.setAttribute("d", d); }); }
    else if (it.t === "b") {
      var c = at([it.cx, it.cy], it), c2 = at([it.cx + 1, it.cy], it), kx = clamp(Math.abs(c2[0] - c[0]), 0.25, 1.4), ky = clamp(P.cp, 0.6, 1);
      it.node.setAttribute("transform", "translate(" + f1(c[0]) + "," + f1(c[1]) + ")" + (kx !== 1 || ky !== 1 ? " scale(" + f3(kx) + "," + f3(ky) + ")" : "") + (it.rot ? " rotate(" + it.rot + ")" : ""));
    } else {
      var s = "", hz = it.zf === hairZ && Math.abs(P.sy) > 0.12, hid = away; it.segs.forEach(function (g) { if (hz && hid(g[0]) && hid(g[3])) return; var a = at(g[0], it), b = at(g[1], it), c = at(g[2], it), e = at(g[3], it); s += "M" + f1(a[0]) + "," + f1(a[1]) + "C" + f1(b[0]) + "," + f1(b[1]) + " " + f1(c[0]) + "," + f1(c[1]) + " " + f1(e[0]) + "," + f1(e[1]); });
      it.node.setAttribute("d", s);
    }
  }
  function add(it, o) { it.e = !!o.e; it.fc = !!o.face; it.zf = typeof o.z === "function" ? o.z : o.z != null ? function () { return o.z; } : function (x, y) { return surfZ(x, y) + (o.dz || 0); }; items.push(it); write(it); return it; }
  A.path = function (g, pts, attrs, o) { o = o || {}; var n = mk("path", assign({ fill: "none" }, attrs), g); add({ t: "p", pts: pts, closed: o.closed, k: o.k, poly: o.poly, nodes: [n].concat(o.also || []) }, o); return n; };
  A.soft = function (col) { if (!gid[col]) { var id = pid + "s" + (grads++), rg = mk("radialGradient", { id: id }, defs); [[0, 1], [0.2, 0.92], [0.42, 0.68], [0.64, 0.36], [0.82, 0.12], [1, 0]].forEach(function (s) { mk("stop", { offset: s[0], "stop-color": col, "stop-opacity": s[1] }, rg); }); gid[col] = "url(#" + id + ")"; } return gid[col]; };
  A.blob = function (g, cx, cy, rx, ry, col, op, rot, o) { o = o || {}; var n = mk("ellipse", { cx: 0, cy: 0, rx: rx, ry: ry, fill: A.soft(col), opacity: op }, g); add({ t: "b", cx: cx, cy: cy, rot: rot || 0, node: n }, o); return n; };
  A.strands = function (g, segs, attrs, o) { var n = mk("path", assign({ fill: "none", "stroke-linecap": "round" }, attrs), g); add({ t: "s", segs: segs, node: n }, o || {}); return n; };
  A.custom = function (fn, o) { return add({ t: "c", fn: fn }, o || {}); };
  A.pose = function (yaw, pitch) { P = { yaw: yaw, pitch: pitch, cy: Math.cos(yaw * DEG), sy: Math.sin(yaw * DEG), cp: Math.cos(pitch * DEG), sp: Math.sin(pitch * DEG) }; P.rim = Math.hypot(P.cy, 1.2 * P.sy); };
  A.field = function (f) { field = f; };
  A.redraw = function (all) { items.forEach(function (it) { if (all || it.e) write(it); }); };
  A.state = function () { return P; };
  return A;
}

/* ---- geometry of the lids, from EyeKit, with other eye shapes. Medial-positive coordinates, medial to lateral. ---- */
var LIDS = {
  std:  { U: [[119, 17], [102, -1], [63, -39], [13, -39], [-38, -39], [-87, -27], [-113, -5]], L: [[119, 17], [84, 35], [26, 47], [-20, 46], [-62, 45], [-99, 22], [-113, -5]], C: [[112, -6], [88, -40], [54, -66], [6, -67], [-48, -68], [-104, -52], [-137, -19]], co: 0.8 },
  mono: { U: [[108, 21], [92, 3], [60, -34], [11, -36], [-40, -37], [-90, -27], [-117, -8]], L: [[108, 21], [80, 36], [24, 45], [-20, 44], [-62, 42], [-99, 21], [-117, -8]], C: [[102, 4], [84, -20], [54, -50], [7, -53], [-46, -55], [-102, -45], [-138, -22]], co: 0.5, epi: 1 },
  hood: { U: [[119, 17], [102, -1], [63, -38], [13, -38], [-38, -37], [-87, -23], [-113, -3]], L: [[119, 17], [84, 35], [26, 47], [-20, 47], [-62, 46], [-99, 24], [-113, -3]], C: [[112, -6], [88, -38], [54, -60], [6, -61], [-48, -61], [-106, -38], [-140, 2]], co: 0.85, hood: 1 }
};
var W_MID = [0, 0.45, 1, 1, 1, 0.55, 0];
function cubicAt(p0, p1, p2, p3, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1], 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]), 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])]; }
function sampleChain(P, n) {
  var out = [];
  for (var k = 0; k < 2; k++) for (var i = k ? 1 : 0; i <= n; i++) {
    var q = cubicAt(P[3 * k], P[3 * k + 1], P[3 * k + 2], P[3 * k + 3], i / n), L = Math.hypot(q[2], q[3]) || 1, tx = q[2] / L, ty = q[3] / L, nx = ty, ny = -tx;
    if (ny > 0) { nx = -nx; ny = -ny; }
    out.push([q[0], q[1], tx, ty, nx, ny, (k + i / n) / 2]);
  }
  return out;
}
function pt(p) { return f1(p[0]) + "," + f1(p[1]); }
function chainD(P) { return "M" + pt(P[0]) + "C" + pt(P[1]) + " " + pt(P[2]) + " " + pt(P[3]) + "C" + pt(P[4]) + " " + pt(P[5]) + " " + pt(P[6]); }
function chainBack(P) { return "C" + pt(P[5]) + " " + pt(P[4]) + " " + pt(P[3]) + "C" + pt(P[2]) + " " + pt(P[1]) + " " + pt(P[0]); }

/* The eyes: EyeKit draws globe, iris, pupil and reflex; the lids are set here, because a face also needs wide, squeezed and sagging lids. */
function makeEyes(g, P, hi) {
  var EK = window.EyeKit, K = P.skin, lum = (0.299 * rgb(K.k3)[0] + 0.587 * rgb(K.k3)[1] + 0.114 * rgb(K.k3)[2]) / 255;
  var pair = EK.createPair(g, { width: 1100, scale: 1, target: false, labels: false, blink: false, look: { tone: clamp((lum - 0.36) * 1.9, 0, 1), iris: P.iris, hair: "black", age: 30 } });
  var patch = pair.node.querySelector("g[mask]"), face = patch.parentNode; face.removeChild(patch); face.removeAttribute("transform");
  Array.prototype.forEach.call(pair.node.querySelectorAll("linearGradient"), function (lg) { if (/lid$/.test(lg.id)) [K.k2, mix(K.k2, K.k3, 0.65), mix(K.k3, K.k4, 0.45), mix(K.k2, K.k3, 0.5)].forEach(function (c, i) { if (lg.children[i]) lg.children[i].setAttribute("stop-color", c); }); });
  var gs = Array.prototype.filter.call(face.children, function (n) { return n.tagName === "g"; }), S = LIDS[P.eye.type] || LIDS.std, op = P.eye.open || 1, lash = P.sex === "f" ? 1.25 : 0.72, lashCol = mix(P.browCol, "#140C09", P.sex === "f" ? 0.85 : 0.6);
  function side(eg, m) {
    var gl = eg.children[1], ch = gl.children, x = { eg: eg, clip: eg.children[0].firstChild, iris: ch[4], glint: ch[5], sh: [ch[6], ch[7], ch[8]], water: ch[9], band: eg.children[2], cs: eg.children[3], cr: eg.children[4], lo: eg.children[5], ll: eg.children[6], la: eg.children[7], key: "" };
    x.water.setAttribute("fill", mix(K.red, K.k5, 0.45)); x.cs.setAttribute("stroke", K.k1); x.cr.setAttribute("stroke", K.ln); x.lo.setAttribute("stroke", mix(K.ln, K.k1, 0.3)); x.cr.setAttribute("opacity", S.co); x.ll.setAttribute("fill", lashCol); x.la.setAttribute("stroke", lashCol); x.la.setAttribute("stroke-width", hi ? 1.7 : 1.5);
    x.fold = mk("path", { fill: "none", stroke: K.ln, "stroke-width": 2, "stroke-linecap": "round", opacity: 0.55 }, eg); x.foldS = mk("path", { fill: "none", stroke: K.k1, "stroke-width": 13, "stroke-linecap": "round", opacity: 0.16 }, eg); x.sq = mk("path", { fill: "none", stroke: K.ln, "stroke-width": 2.1, "stroke-linecap": "round", opacity: 0 }, eg); x.m = m;
    if (hi) x.glint2 = mk("ellipse", { rx: 4, ry: 5, fill: "#fff", opacity: 0.4 }, gl);
    return x;
  }
  var E = { R: side(gs[0], 1), L: side(gs[1], -1) };
  function lids(x, ph, c, lo, sq) {
    var key = f1(ph) + "|" + f3(c) + "|" + f3(lo) + "|" + f2(sq); if (key === x.key) return; x.key = key;
    var m = x.m, M = function (A) { return A.map(function (p) { return [m * p[0], p[1]]; }); }, U0 = M(S.U), L0 = M(S.L), C0 = M(S.C), sv = Math.sin(ph * DEG) * 100;
    var dU = -sv * (sv >= 0 ? 0.62 : 0.8), dL = -sv * (sv >= 0 ? 0.1 : 0.26) - lo * 26, dC = dU * (sv >= 0 ? 0.45 : 0.3) + Math.max(0, c) * 5 + Math.min(0, c) * 40 + sq * 26;
    var Lw = L0.map(function (p, i) { return [p[0], p[1] + W_MID[i] * dL]; });
    var Up = U0.map(function (p, i) { var y = p[1] * (W_MID[i] ? lerp(1, op, W_MID[i]) : 1) + W_MID[i] * dU; return [lerp(p[0], Lw[i][0], clamp(c, 0, 1)), lerp(y, Lw[i][1] - 1.2, c * (c < 0 ? W_MID[i] : 1))]; });
    var Cr = C0.map(function (p, i) { return [p[0], p[1] + (i === 0 || i === 6 ? 0.3 : 1) * dC]; });
    var dUp = chainD(Up); x.clip.setAttribute("d", dUp + chainBack(Lw) + "Z"); x.sh.forEach(function (e) { e.setAttribute("d", dUp); });
    x.band.setAttribute("d", chainD(Cr) + "L" + pt(Up[6]) + chainBack(Up) + "Z"); var dCr = chainD(Cr); x.cr.setAttribute("d", dCr); x.cs.setAttribute("d", dCr); x.lo.setAttribute("d", chainD(Lw));
    if (S.hood) { var fd = "M" + pt([m * 20, Cr[3][1] - 15]) + "C" + pt([m * -52, Cr[4][1] - 17]) + " " + pt([m * -112, Cr[5][1] - 8]) + " " + pt([m * -146, 14 + dC * 0.2]); x.fold.setAttribute("d", fd); x.foldS.setAttribute("d", fd); }
    if (S.epi) x.fold.setAttribute("d", "M" + pt([m * 92, Cr[1][1] + 6]) + "C" + pt([m * 106, 0]) + " " + pt([m * 116, 14]) + " " + pt([m * 107, 31]));
    var A = sampleChain(Up, 12), o = "", inn = "", n = A.length, i, q, w;
    for (i = 0; i < n; i++) { q = A[i]; w = tab([0, 0.12, 0.45, 0.78, 0.94, 1], [0.9, 1.9, 4.2, 5.6, 4.2, 2.6], q[6]) * (P.sex === "f" ? 1.1 : 0.85); o += (i ? "L" : "M") + f1(q[0] + q[4] * w * 0.35) + "," + f1(q[1] + q[5] * w * 0.35); inn = "L" + f1(q[0] - q[4] * w * 0.65) + "," + f1(q[1] - q[5] * w * 0.65) + inn; }
    q = A[n - 1]; x.ll.setAttribute("d", o + "L" + f1(q[0] + q[2] * 9) + "," + f1(q[1] + q[3] * 9 - 1) + inn + "Z");
    var ld = "", nl = hi ? 30 : 11, cc = clamp(c, 0, 1);
    for (i = 0; i < nl; i++) {
      var s = 0.2 + 0.79 * i / (nl - 1), p = A[Math.round(s * (n - 1))], a2 = A[Math.min(n - 1, Math.round(s * (n - 1)) + 1)], fr = s * (n - 1) - Math.round(s * (n - 1)), jit = 1 + 0.25 * Math.sin(i * 12.9898), len = lash * (6.5 + 9 * Math.sin(Math.PI * clamp((s - 0.2) / 0.82, 0, 1))) * jit * (1 - 0.8 * sq), b = (10 + 42 * s + cc * 100) * DEG, b2 = b * 0.45;
      var bx = p[0] + (a2[0] - p[0]) * Math.max(0, fr) + p[4] * 1.2, by = p[1] + (a2[1] - p[1]) * Math.max(0, fr) + p[5] * 1.2;
      ld += "M" + f1(bx) + "," + f1(by) + "Q" + f1(bx + (p[4] * Math.cos(b2) + p[2] * Math.sin(b2)) * len * 0.55) + "," + f1(by + (p[5] * Math.cos(b2) + p[3] * Math.sin(b2)) * len * 0.55) + " " + f1(bx + (p[4] * Math.cos(b) + p[2] * Math.sin(b)) * len) + "," + f1(by + (p[5] * Math.cos(b) + p[3] * Math.sin(b)) * len);
    }
    x.la.setAttribute("d", ld);
    var W = sampleChain(Lw, 10), a = "", bk = ""; for (i = 1; i < W.length - 1; i++) { q = W[i]; w = 3.6 * Math.sin(Math.PI * q[6]); a += (a ? "L" : "M") + f1(q[0]) + "," + f1(q[1] + 0.6); bk = "L" + f1(q[0] + q[4] * w) + "," + f1(q[1] + q[5] * w) + bk; } x.water.setAttribute("d", a + bk + "Z");
    /* squeezed shut: short folds that fan out from the outer corner */
    var ex = m * -118, d = ""; [[-26, -34], [-34, -14], [-36, 8], [-28, 28]].forEach(function (v, j) { d += "M" + f1(ex + m * 2) + "," + f1(j * 5 - 8) + "q" + f1(m * v[0] * 0.8) + "," + f1(v[1] * 0.3) + " " + f1(m * v[0] * 1.9) + "," + f1(v[1] * 1.2); }); x.sq.setAttribute("d", d); x.sq.setAttribute("opacity", f2(0.6 * sq));
  }
  return {
    pair: pair, E: E,
    /* s: { rH, rV, lH, lV (deg, eye in head), tor, R: {c, lo, sq, pup}, L: {...} }, pose: function giving the place of each eye */
    set: function (s, art) {
      pair.set({ rightDeg: s.rH, leftDeg: s.lH, rightV: s.rV, leftV: s.lV, torsion: s.tor || 0, pupil: 1, pupilR: s.R.pup, pupilL: s.L.pup, lidR: 0, lidL: 0 });
      var Z = art.state();
      ["R", "L"].forEach(function (k) {
        var x = E[k], q = s[k], sd = k === "R" ? -1 : 1, X0 = sd * EYEX * (P.eye.gap || 1), c = art.pr(X0, 0, 690), lat = 15 * DEG * sd, z_ = hi ? (P.eye.size || 1.1) : 1, sx = z_ * clamp(Math.cos(Z.yaw * DEG + lat) / Math.cos(lat), 0.4, 1.06), sy = z_ * clamp(Z.cp, 0.7, 1);
        lids(x, k === "R" ? s.rV : s.lV, q.c || 0, q.lo || 0, q.sq || 0);
        put(x.eg, "transform", "translate(" + f2(c[0]) + "," + f2(c[1]) + ") scale(" + f3(sx) + "," + f3(sy) + ")" + (P.eye.tilt ? " rotate(" + (k === "R" ? P.eye.tilt : -P.eye.tilt) + ")" : ""));
        if (s.catch) { var h_ = (k === "R" ? s.rH : s.lH) * DEG, v_ = (k === "R" ? s.rV : s.lV) * DEG; x.glint.setAttribute("transform", "translate(" + f1(100 * Math.sin(h_) - 13) + "," + f1(-100 * Math.sin(v_) - 14) + ") scale(1.25)"); if (x.glint2) x.glint2.setAttribute("transform", "translate(" + f1(100 * Math.sin(h_) + 17) + "," + f1(-100 * Math.sin(v_) + 19) + ")"); }
      });
    }
  };
}
/* ---- hair: strands between guide curves ---- */
function subBz(p, t0, t1) {                                               /* part of a cubic between t0 and t1 */
  function sp(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  function cut(q, t) { var a = sp(q[0], q[1], t), b = sp(q[1], q[2], t), c = sp(q[2], q[3], t), d = sp(a, b, t), e = sp(b, c, t), m = sp(d, e, t); return [[q[0], a, d, m], [m, e, c, q[3]]]; }
  var r = cut(p, t1)[0]; return cut(r, t0 / t1)[1];
}
/* G: guide curves (4 points each) from one edge of the lock to the other. o: n, c (colour set), w (width), seed, band [t0, t1] of the shine, fill, op, jit, z */
function panel(art, g, G, o) {
  var r = RNG(o.seed || 7), C = o.c, i, S = { d: [], b: [], l: [], h: [] }, zf = o.z || hairZ, jit = o.jit == null ? 9 : o.jit, n = Math.round(o.n), t0m = o.t0 == null ? 0.22 : o.t0, t1m = o.t1 == null ? 0.62 : o.t1, band = o.band || [0.3, 0.62];
  if (o.fill !== false) {
    var A = [], B = [], L = [], R = []; for (i = 0; i <= 14; i++) { var q = guide(G, i / 14); A.push(q[0]); B.push(q[3]); }
    for (i = 1; i < 9; i++) { L.push(bz(G[0], i / 9)); R.push(bz(G[G.length - 1], i / 9)); }
    var P = A.concat(R, B.reverse(), L.reverse()).map(function (p) { return [p[0], p[1]]; });
    art.path(g, P, { fill: o.base || C.b, opacity: o.op, filter: o.soft }, { closed: true, poly: true, z: zf, e: o.e });
  }
  if (o.clump) {                                                         /* locks: tapered ribbons of slightly different tone give the hair its middle scale */
    var CL = { d: [], l: [], b: [] }; for (i = 0; i < o.clump; i++) {
      var s0 = r(), wd = (0.35 + r() * 0.9) * 1.6 / o.clump * 3, g0 = guide(G, clamp(s0 - wd / 2, 0, 1)), g1 = guide(G, clamp(s0 + wd / 2, 0, 1)), gm = guide(G, clamp(s0 + (r() - 0.5) * wd, 0, 1)), kt = i % 3 === 0 ? "l" : i % 3 === 1 ? "d" : "b", a0 = r() * 0.15, a1 = 0.75 + r() * 0.25;
      g0 = subBz(g0, a0, a1); g1 = subBz(g1, a0, a1); gm = subBz(gm, a0, a1); var rib = []; for (var j = 0; j <= 8; j++) { var tt = j / 8, m0 = bz(gm, tt), e0 = bz(g0, tt), tp = Math.pow(1 - tt, 0.6); rib.push([lerp(m0[0], e0[0], tp), lerp(m0[1], e0[1], tp)]); } for (j = 7; j >= 0; j--) { tt = j / 8; m0 = bz(gm, tt); e0 = bz(g1, tt); tp = Math.pow(1 - tt, 0.6); rib.push([lerp(m0[0], e0[0], tp), lerp(m0[1], e0[1], tp)]); }
      CL[kt].push(rib);
    }
    ["d", "b", "l"].forEach(function (kt) { CL[kt].forEach(function (rib) { art.path(g, rib, { fill: C[kt], opacity: kt === "d" ? 0.30 : 0.26 }, { closed: true, z: zf, e: o.e }); }); });
  }
  for (i = 0; i < n; i++) {
    var s = r(), k = guide(G, s), dx = (r() - 0.5) * jit, dy = (r() - 0.5) * jit, u = r(), t0 = r() * t0m, t1 = t1m + r() * (1.02 - t1m), mx_ = bz(k, 0.5), li = 0.5 - 0.42 * mx_[0] / 650 - 0.16 * (mx_[1] + 620) / 500, key; u = clamp(u + (li - 0.5) * 0.62, 0, 1); key = u < 0.42 ? "d" : u < 0.72 ? "b" : "l";
    if (o.grey && r() < o.grey) key = r() < 0.5 ? "h" : "l";
    if (r() < (o.shine == null ? 0.2 : o.shine) * clamp(0.25 + li * 1.3, 0.2, 1.3)) { key = "h"; t0 = band[0] + r() * 0.12; t1 = band[1] - r() * 0.12; }
    k = k.map(function (p, j) { return [p[0] + dx * (0.4 + j * 0.35) + (r() - 0.5) * jit * 0.5, p[1] + dy * (0.4 + j * 0.35) + (r() - 0.5) * jit * 0.5]; });
    S[key].push(t1 > t0 + 0.05 ? subBz(k, t0, Math.min(1, t1)) : k);
  }
  if (o.ends) for (i = 0; i < n * o.ends; i++) { s = r(); k = guide(G, s).map(function (p) { return [p[0] + (r() - 0.5) * jit, p[1] + (r() - 0.5) * jit]; }); t0 = 0.5 + r() * 0.3; S[r() < 0.5 ? "d" : r() < 0.6 ? "b" : "l"].push(subBz(k, t0, 0.96 + r() * 0.035)); }
  if (o.fringe) for (i = 0; i < o.fringe; i++) { s = r(); k = guide(G, s); if (Math.abs(k[0][0]) > 545) continue; var vx = k[1][0] - k[0][0], vy = k[1][1] - k[0][1], vl = Math.hypot(vx, vy) || 1, b_ = 2 + 22 * Math.pow(r(), 1.7), f_ = 26 + r() * 46, bx_ = k[0][0] - vx / vl * b_ + (r() - 0.5) * 12, by_ = k[0][1] - vy / vl * b_, sw = (r() - 0.5) * 24; vx /= vl; vy /= vl; S[r() < 0.45 ? "b" : r() < 0.5 ? "d" : "l"].push([[bx_, by_], [bx_ + vx * f_ * 0.33 + sw * 0.1, by_ + vy * f_ * 0.33], [bx_ + vx * f_ * 0.66 + sw * 0.5, by_ + vy * f_ * 0.66], [bx_ + vx * f_ + sw, by_ + vy * f_]]); }
  var w = o.w || 3.2, OP = o.ops || { d: 0.55, b: 0.6, l: 0.42, h: 0.34 };
  ["d", "b", "l", "h"].forEach(function (key) { if (S[key].length) art.strands(g, S[key], { stroke: C[key], "stroke-width": f1(key === "h" ? w * 0.85 : w), opacity: OP[key] }, { z: zf, e: o.e }); });
}

/* ==========================================================================
   Head(parent, person, options): draws the head and returns { node, set(state), art, groups }
   ========================================================================== */
function Head(parent, P, o) {
  o = assign({ mode: "rig", glasses: false, wear: P.wear, body: true }, o);
  var pid = "rh" + (++UID) + "-", hi = o.mode === "portrait", node = mk("g", {}, parent), defs = mk("defs", {}, node), art = Art(defs, pid), K = P.skin, F = P.face, L = P.lines || {}, r = RNG(41);
  var mini = o.mode === "mini", rough = hi ? 1 : mini ? 0.07 : 0.34;                                              /* share of the strands drawn in the moving figure */
  var G = {}; ["back", "neck", "wear", "ears", "skin", "feat", "eyes", "brow", "hair", "glass", "top"].forEach(function (k) { G[k] = mk("g", {}, node); });
  function grad(tag, id, at, st) { var g = mk(tag, assign({ id: pid + id, gradientUnits: "userSpaceOnUse" }, at), defs); st.forEach(function (s) { mk("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g); }); return "url(#" + pid + id + ")"; }
  if (hi) [6, 12, 22, 40, 70].forEach(function (b) { mk("feGaussianBlur", { stdDeviation: b }, mk("filter", { id: pid + "f" + b, x: "-60%", y: "-60%", width: "220%", height: "220%" }, defs)); });
  function blur(b) { return hi ? "url(#" + pid + "f" + b + ")" : null; }
  /* from the template (an average man) to this person */
  function wl(y) { return y < 200 ? F.fw : y < 700 ? lerp(F.fw, F.jw, smooth((y - 200) / 330)) : lerp(F.jw, F.cw, smooth((y - 700) / 220)); }
  function Y(y) { return y > 0 ? y * F.fl : y < -150 ? -150 + (y + 150) * (F.fh || 1) : y; }
  /* cheekbones (zy), angle of the jaw (ang), temples (tem): small personal differences, -1 to 1 */
  function shape(y) { return 1 + 0.05 * (F.zy || 0) * Math.exp(-Math.pow((y - 200) / 150, 2)) + 0.07 * (F.ang || 0) * Math.exp(-Math.pow((y - 660) / 125, 2)) + 0.04 * (F.tem || 0) * Math.exp(-Math.pow((y + 330) / 210, 2)); }
  function X(x, y) { return x * wl(y) * shape(y) + sgn(x) * 24 * (F.full || 0) * Math.exp(-Math.pow((y - 360) / 190, 2)) * smooth(Math.abs(x) / 400); }
  function T(a) { return a.map(function (p) { return [X(p[0], p[1]), Y(p[1]), p[2], p[3]]; }); }
  var FM = P.sex === "f", NW = P.nose.w, NL = P.nose.l, NB = P.nose.br, My = 568 * F.fl, Mw = 212 * P.mouth.w, HU = 50 * P.mouth.ul, HL = 74 * P.mouth.ll, NY = 385 * F.fl * NL;
  var NS = assign({ wing: 1, tip: 1, hump: 0, dip: 0, open: 1 }, P.nose);
  function NX(x, y) { return x * NW * (1 + (NS.wing - 1) * smooth(((y || 0) - 190) / 90)); } function NYy(y) { return y > 0 ? y * F.fl * NL : y; }
  function N(a) { return a.map(function (p) { return [NX(p[0], p[1]), NYy(p[1] + (p[1] > 340 ? NS.dip * 24 * Math.exp(-Math.pow(p[0] / 46, 2)) : 0)), p[2], p[3]]; }); }
  var S = null;                                                          /* expression, set by set() */

  /* how the skin moves with the expression */
  function field(x, y) {
    var dx = 0, dy = 0, wL = smooth((x + 70) / 140), wR = 1 - wL, a = Math.abs(x), i, w, s, sd, q;
    for (i = 0; i < 2; i++) {
      w = i ? wL : wR; if (w < 0.001) continue; s = i ? S.L : S.R; sd = i ? 1 : -1;
      q = Math.exp(-(Math.pow((a - Mw) / 160, 2) + Math.pow((y - My) / 150, 2)) / 2); dx += w * q * sd * (72 * s.smile - 7 * s.droop); dy += w * q * (-54 * s.smile + 44 * s.droop);
      q = Math.exp(-(Math.pow((a - 335) / 135, 2) + Math.pow((y - 290) / 130, 2)) / 2); dx += w * q * sd * 12 * s.smile; dy += w * q * (-36 * s.smile - 24 * s.sq + 20 * s.droop);
      q = Math.exp(-(Math.pow((a - 400) / 170, 2) + Math.pow((y - 545) / 130, 2)) / 2); dx += w * q * sd * 58 * s.puff;
      q = Math.exp(-(Math.pow((a - 330) / 180, 2) + Math.pow((y + 260) / 120, 2)) / 2); dy += w * q * (-34 * s.brow);
    }
    q = Math.exp(-(Math.pow(x / 170, 2) + Math.pow((y - My) / 150, 2)) / 2); dx += q * S.mx - x * q * 0.28 * S.puck;
    dy += S.jaw * 205 * smooth((y - My + 30) / 250) * (1 - 0.55 * smooth((a - 330) / 170));
    return [dx, dy];
  }
  art.field(field);
  S = { R: { smile: 0, droop: 0, sq: 0, puff: 0, brow: 0, raise: 0 }, L: { smile: 0, droop: 0, sq: 0, puff: 0, brow: 0, raise: 0 }, mx: 0, jaw: 0, puck: 0 };

  /* ---- the underside of the jaw, seen when the chin goes up ---- */
  var under = mk("path", { fill: mix(K.k2, K.k1, 0.45), opacity: 0 }, G.ears), underS = mk("path", { fill: K.k1, opacity: 0 }, G.ears);
  art.custom(function (Z) {
    var v = clamp((Z.sp - 0.05) * 6, 0, 1); put(under, "opacity", f2(v)); put(underS, "opacity", f2(0.5 * v)); if (v < 0.01) return; var J = right.slice(-5), nk = 374 * P.neck, A = J.map(function (p) { return art.pr(p[0], p[1], p[3] === "s" ? 100 : p[3]); }), B = J.map(function (p) { return art.pr(-p[0], p[1], p[3] === "s" ? 100 : p[3]); }), c = art.pr(0, chin[1], 740), up_ = function (a) { return a.map(function (p) { return [p[0], p[1] - 40]; }); };
    under.setAttribute("d", spl(up_(A).concat([[c[0], c[1] - 40]], up_(B).reverse(), [[-nk, A[0][1] + 190], [-nk * 0.5, A[0][1] + 330], [0, A[0][1] + 372], [nk * 0.5, A[0][1] + 330], [nk, A[0][1] + 190]]), true)); underS.setAttribute("d", spl([[-nk * 0.8, A[0][1] + 60], [0, c[1] + 30], [nk * 0.8, A[0][1] + 60], [nk * 0.5, A[0][1] + 210], [0, A[0][1] + 250], [-nk * 0.5, A[0][1] + 210]], true));
  }, { e: 1 });
  /* ---- outline of the face ---- */
  var skull = [[232, -938, 0, "r"], [428, -850, 0, "r"], [554, -694, 0, "r"], [614, -512, 0, "r"], [628, -350, 0, "r"], [612, -190, 0, "r"]];
  var half = skull.concat([[596, -60], [588, 90], [574, 230], [552, 370], [520, 497], [474, 612, 0, 180], [398, 734, 0, 430], [288, 843, 0, 640], [152, 918, 0, 720]]);
  if (FM) half = skull.concat([[590, -60], [580, 90], [560, 230], [526, 370], [478, 500], [416, 616, 0, 180], [334, 733, 0, 430], [232, 838, 0, 640], [122, 908, 0, 720]]);
  var right = T(half.map(function (p) { return [p[0], p[1], 0, p[3] == null ? "s" : p[3]]; })), left = right.slice().reverse().map(function (p) { return [-p[0], p[1], 0, p[3]]; });
  art.faceW = function (y) { for (var i = 6; i < right.length; i++) if (y <= right[i][1]) { var p = right[i - 1], q = right[i], u = clamp((y - p[1]) / (q[1] - p[1] || 1), 0, 1), zp = p[3] === "s" ? null : p[3], zq = q[3] === "s" ? null : q[3]; return [lerp(p[0], q[0], u), zp == null && zq == null ? null : zp == null ? (u < 0.5 ? null : zq) : lerp(zp, zq == null ? zp : zq, u)]; } return null; };
  var chin = [0, Y(FM ? 926 : 940), 0, 740], outline = [[0, Y(-964), 0, "r"]].concat(right, [chin], left);
  var clip = mk("path", {}, mk("clipPath", { id: pid + "face" }, defs));
  var skinFill = grad("radialGradient", "skin", { cx: -70, cy: -110, r: 1130 }, [[0, mix(K.k3, K.k4, 0.8)], [0.42, K.k3], [0.8, mix(K.k3, K.k2, 0.55)], [1, K.k2]]);
  art.path(G.skin, outline, { fill: skinFill }, { closed: true, e: true, also: [clip] });
  var Sk = mk("g", { "clip-path": "url(#" + pid + "face)" }, G.skin);
  function blob(cx, cy, rx, ry, col, op, rot, opt) { return art.blob(Sk, X(cx, cy), Y(cy), rx * F.fw, ry, col, op, rot, opt); }
  function soft(pts, col, op, b, opt) { return hi ? art.path(Sk, T(pts), { fill: col, opacity: op, filter: blur(b) }, assign({ closed: true }, opt)) : null; }

  /* ---- modelling. Light from the upper left of the picture ---- */
  blob(-70, -380, 330, 150, K.k5, 0.40);
  if (!/^(thin|cap|receding|crew)$/.test(P.style)) blob(0, -620, 560, 120, K.k1, 0.42);                                     /* under the hair */
  /* planes of the head: the side away from the light, painted with a brush */
  soft([[640, -500], [470, -390], [452, -120], [470, 90], [430, 300], [372, 520], [268, 735], [130, 885], [170, 970], [520, 860], [690, 400]], K.k1, 0.42, 40, { e: 1 });
  soft([[-640, -460], [-520, -320], [-512, -60], [-530, 180], [-480, 420], [-400, 620], [-270, 800], [-150, 910], [-330, 960], [-640, 640], [-700, 100]], K.k1, 0.24, 40, { e: 1 });
  soft([[452, 150], [420, 330], [300, 520], [282, 640], [360, 690], [500, 520], [560, 250]], K.k1, 0.18 + 0.16 * clamp(0.3 - (F.full || 0), 0, 1), 22, { e: 1 });
  soft([[-480, 210], [-440, 360], [-310, 540], [-300, 620], [-360, 640], [-500, 480], [-560, 260]], K.k1, 0.08 + 0.12 * clamp(0.3 - (F.full || 0), 0, 1), 22, { e: 1 });
  soft([[-330, -520], [-60, -560], [150, -520], [130, -330], [-40, -270], [-330, -300]], K.k5, 0.24, 70);
  soft([[-420, 130], [-300, 110], [-180, 190], [-230, 290], [-380, 280], [-450, 210]], K.k5, 0.30, 40, { e: 1 });
  soft([[-110, 790], [20, 770], [90, 830], [10, 880], [-110, 870]], K.k5, 0.26, 40, { e: 1 });
  blob(-548, -210, 120, 260, K.k1, 0.36); blob(556, -210, 150, 290, K.k1, 0.56);
  blob(-560, 250, 100, 330, K.k1, 0.30); blob(560, 260, 165, 380, K.k1, 0.56);
  blob(-400, 640, 190, 170, K.k1, 0.24, -38, { e: 1 }); blob(405, 640, 250, 200, K.k1, 0.48, 40, { e: 1 });
  blob(0, 945, 330, 74, K.k1, 0.44, 0, { e: 1 });
  blob(-385, 455, 100, 170, K.k1, 0.10 + 0.14 * clamp(-F.full + 0.3, 0, 1), 16, { e: 1 }); blob(385, 455, 110, 180, K.k1, 0.16 + 0.16 * clamp(-F.full + 0.3, 0, 1), -16, { e: 1 });
  [-1, 1].forEach(function (sd) {
    var ex = sd * EYEX * (P.eye.gap || 1), m = -sd, U = function (u) { return ex + m * u; }, b = function (cx, cy, rx, ry, c, op, rot, opt) { return art.blob(Sk, cx, cy, rx, ry, c, op, rot, opt); }, deepSet = P.eye.type === "mono" ? 0.5 : 1, lit = sd < 0 ? 1 : 0.7;
    b(U(148), -36, 66, 82, K.k1, 0.42 * NB * lerp(0.7, 1, deepSet));                    /* hollow beside the nose */
    b(U(26), -86, 142, 32, K.k1, 0.36 * deepSet);                                  /* fold above the lid */
    b(U(-84), -104, 80, 19, K.k5, 0.32 * lit, m * 8);                                /* brow bone */
    b(U(-4), 68, 106, 15, K.k5, 0.30 * lit);                                       /* roll of the lower lid */
    b(U(48), 88, 92, 16, K.k1, 0.20 + 0.16 * (L.under || 0), m * -15);              /* shadow that runs down from the inner corner */
    b(U(-150), 12, 48, 64, K.k1, 0.22);
    b(sd * 338, 190, 190, 88, K.k5, 0.46 * lit, sd * 14, { e: 1 });                           /* cheekbone */
    b(sd * 350, 235, 165, 110, K.red, 0.20, sd * 10, { e: 1 });
    if (F.full > 0.3) b(sd * 330, 330, 150, 120, K.k5, 0.2 * lit * F.full, 0, { e: 1 });
  });
  /* ---- nose ---- */
  var Nz = function (g, cx, cy, rx, ry, c, op, rot, opt) { return art.blob(g, NX(cx, cy), NYy(cy), rx * NW, ry * NL, c, op, rot, opt); };
  function nsoft(pts, col, op, b) { if (hi) art.path(Sk, N(pts), { fill: col, opacity: op, filter: blur(b) }, { closed: true }); }
  Nz(Sk, -60, 40, 34, 128, K.k1, 0.24 * NB, -5); Nz(Sk, 62, 44, 34, 132, K.k1, 0.46 * NB, 5);
  Nz(Sk, -92, 210, 40, 120, K.k1, 0.22, 9); Nz(Sk, 92, 206, 50, 134, K.k1, 0.50, -9);
  nsoft([[36, -30], [58, 60], [66, 190], [84, 290], [150, 330], [140, 230], [108, 90], [78, -30]], K.k1, 0.42, 12);
  nsoft([[-40, 10], [-54, 120], [-66, 230], [-96, 290], [-124, 250], [-96, 110], [-70, 0]], K.k1, 0.20, 12);
  Nz(Sk, 0, 296, 104, 84, K.red, 0.16);
  Nz(Sk, -5, 70, 23, 190, K.k5, 0.52 * (0.6 + 0.4 * NB)); Nz(Sk, -13, 292, 50 * NS.tip, 44 * NS.tip, K.k5, 0.62);
  if (NS.hump) { Nz(Sk, -3, 104, 34, 48, K.k5, 0.42 * NS.hump); Nz(Sk, 6, 176, 34, 30, K.k1, 0.20 * NS.hump); Nz(Sk, 40, 110, 22, 60, K.k1, 0.24 * NS.hump); }
  Nz(Sk, -116, 316, 34, 40, K.k4, 0.55); Nz(Sk, 114, 318, 34, 40, K.k4, 0.22);
  Nz(Sk, -176, 336, 34, 58, K.k1, 0.26, 12); Nz(Sk, 180, 336, 42, 62, K.k1, 0.38, -12);
  nsoft([[-120, 392], [0, 400], [130, 388], [150, 420], [90, 456], [0, 448], [-80, 440]], K.k1, 0.42, 12);
  Nz(Sk, 10, 410, 140, 30, K.k1, 0.46); Nz(Sk, 0, 368, 60, 20, K.k1, 0.36);
  var ln = function (g, pts, w, op, opt, col) { return art.path(g, pts, { stroke: col || K.ln, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }, opt); };
  [-1, 1].forEach(function (sd) {
    var q = sd < 0 ? 0.55 : 0.72, wing = N([[sd * 124, 272], [sd * 143, 296], [sd * 150, 328], [sd * 140, 358], [sd * 110, 374]]), crease = N([[sd * 92, 268], [sd * 82, 300], [sd * 78, 330], [sd * 66, 350]]);
    ln(Sk, wing, 15, 0.16, null, K.k1); ln(Sk, wing, 7, 0.22, null, K.k1); ln(Sk, wing.slice(1), 3.6, q);
    ln(Sk, crease, 16, 0.12, null, K.k1); ln(Sk, crease.slice(1), 4, 0.14);
    if (NS.tip > 1.04 || NS.dip > 0.3) { var tb_ = N([[sd * 44 * NS.tip, 250], [sd * 64 * NS.tip, 286], [sd * 60 * NS.tip, 322], [sd * 40 * NS.tip, 348]]); ln(Sk, tb_, 18, 0.20 * Math.min(1, 4 * (NS.tip - 1) + NS.dip * 0.5), null, K.k1); ln(Sk, tb_.slice(1), 3, 0.16 * (sd < 0 ? 0.7 : 1)); }
    var nos = N([[sd * 100, 360], [sd * 76, 349], [sd * 46, 354], [sd * 33, 368], [sd * 50, 380], [sd * 86, 377]].map(function (p) { return [p[0], 367 + (p[1] - 367) * NS.open]; })); art.path(Sk, nos, { fill: K.k1, opacity: 0.5, stroke: K.k1, "stroke-width": 7, "stroke-linejoin": "round" }, { closed: true }); art.path(Sk, nos, { fill: K.k0, opacity: 0.84 }, { closed: true });
    ln(Sk, [[sd * 33, -58], [sd * 25, -8], [sd * 27, 48], [NX(sd * 40), 116]], 2.2, (sd < 0 ? 0.14 : 0.26) * NB);
  });
  ln(Sk, N([[-36, 378], [-18, 390], [0, 393], [18, 390], [36, 378]]), 3.4, 0.45);
  /* ---- between nose and mouth, chin ---- */
  art.blob(Sk, 0, lerp(NY, My, 0.45), 22, 56, K.k1, 0.30, 0, { e: 1 }); art.blob(Sk, -36, lerp(NY, My, 0.48), 15, 60, K.k5, 0.30, 4, { e: 1 }); art.blob(Sk, 38, lerp(NY, My, 0.48), 15, 60, K.k5, 0.18, -4, { e: 1 });
  art.blob(Sk, 0, My + HL + 58, 132, 30, K.k1, 0.50, 0, { e: 1 }); art.blob(Sk, -18, My + HL + 158, 128, 74, K.k5, 0.38, 0, { e: 1 });
  art.blob(Sk, 0, My + HL + 170, 150, 90, K.red, 0.08, 0, { e: 1 });
  if (!FM && P.beard !== "short") art.blob(Sk, 0, My + 70, 430, 260, mix(K.k1, "#5B6470", 0.35), P.skin === SKIN.deep ? 0.1 : 0.14, 0, { e: 1 });      /* shaved skin */
  /* ---- lines of age ---- */
  var LN = { R: {}, L: {} };
  [-1, 1].forEach(function (sd) {
    var k = sd < 0 ? "R" : "L", ex = sd * EYEX * (P.eye.gap || 1), m = -sd, U = function (u) { return ex + m * u; }, q = LN[k];
    var nl = [[sd * 152 * NW, 330 * F.fl * NL], [sd * 214, 432 * F.fl], [sd * 268, 540 * F.fl], [sd * 284, 636 * F.fl]];
    q.nlS = art.path(Sk, nl, { stroke: K.k1, "stroke-width": 34, "stroke-linecap": "round", opacity: 0.2, filter: blur(12) }, { e: 1 }); q.nl = ln(Sk, nl, 4, 0.5, { e: 1 });
    q.dim = ln(Sk, [[sd * 340, 452 * F.fl], [sd * 366, 540 * F.fl], [sd * 350, 628 * F.fl]], 3.4, 0, { e: 1 });                                    /* cheek line of a broad smile */
    if (L.marion || L.nl > 0.6) ln(Sk, [[sd * (Mw + 16), My + 26], [sd * (Mw + 34), My + 84], [sd * (Mw + 26), My + 140]], 3.2, 0.34 * Math.max(L.marion || 0, 0.7 * L.nl), { e: 1 });
    q.und = ln(Sk, [[U(100), 56], [U(48), 82], [U(-28), 88], [U(-94), 60]], 2.1, 0.20 + 0.34 * (L.under || 0));
    if (L.under > 0.45) { ln(Sk, [[U(104), 66], [U(58), 108], [U(-26), 118], [U(-96), 80]], 2.2, 0.36 * L.under); art.blob(Sk, U(6), 90, 92, 20, K.k5, 0.16 * L.under); art.blob(Sk, U(6), 122, 100, 15, K.k1, 0.20 * L.under); }
    q.crow = mk("g", { opacity: 0.6 * (L.crow || 0) }, Sk);
    [[-24, -48, -150], [-2, -36, -160], [16, -14, -166], [32, 14, -154], [46, 40, -140]].forEach(function (c, i) { ln(q.crow, [[U(-134), c[0]], [U(-160), lerp(c[0], c[1], 0.45)], [U(c[2] - 44 + i * 4), c[1]]], 2.2, 0.75 - i * 0.08); });
    q.fore = mk("g", { opacity: 0 }, Sk);
    [[-246, 340], [-312, 372], [-378, 380], [-446, 352]].forEach(function (c, i) { var y = c[0], x = c[1]; ln(q.fore, [[0, y + 3], [sd * 84, y + 1], [sd * 190, y - 12], [sd * (x - 60), y - 6], [sd * x, y + 14]], 3.1, 0.62 - i * 0.05, { e: 1 }); });
    if (L.glab) { ln(Sk, [[sd * 28, -178], [sd * 22, -146], [sd * 30, -112]], 2.6, 0.5 * L.glab); }
    q.frown = ln(Sk, [[sd * 34, -186], [sd * 25, -150], [sd * 34, -108]], 3, 0);
  });
  if (P.freckles && hi) { var fr = ""; for (var i = 0; i < 70; i++) { var fx = (r() - 0.5) * 820, fy = 90 + r() * 260; if (Math.abs(fx) < 60 && r() < 0.5) continue; fr += "M" + f1(fx) + "," + f1(fy) + "h0.1"; } mk("path", { d: fr, stroke: K.k1, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.18 * P.freckles * 2 }, Sk); }
  if (P.age > 60 && hi) for (i = 0; i < 9; i++) art.blob(Sk, (r() < 0.5 ? -1 : 1) * (330 + r() * 190), -480 + r() * 760, 9 + r() * 13, 7 + r() * 9, K.k1, 0.26);

  /* ---- ears ---- */
  var earY = [-128, 372], EAR = { R: null, L: null };
  [-1, 1].forEach(function (sd) {
    var k = sd < 0 ? "R" : "L", g = mk("g", {}, G.ears), lit = sd < 0;
    var base = mix(K.k3, K.k2, lit ? 0.25 : 0.7), eg = mk("g", {}, g);
    /* u across (0 = where it joins the head, 1 = rim), y down; mirrored for the other side */
    var rim = [[-0.4, 20], [-0.02, -66], [0.36, -122], [0.78, -122], [1, -62], [1, 24], [0.88, 116], [0.72, 196], [0.70, 262], [0.58, 318], [0.30, 336], [0.02, 296], [-0.4, 200]], sc = function (a) { return spl(a.map(function (p) { return [sd * p[0] * 100, p[1] * F.fl]; }), false); };
    mk("path", { d: sc(rim) + "Z", fill: base }, eg);
    mk("ellipse", { cx: sd * 46, cy: 70, rx: 44, ry: 150, fill: art.soft(K.k1), opacity: 0.6 }, eg);
    mk("ellipse", { cx: sd * 36, cy: 268, rx: 38, ry: 50, fill: art.soft(K.k4), opacity: lit ? 0.6 : 0.3 }, eg);
    mk("path", { d: sc([[0.14, -52], [0.42, -90], [0.70, -84], [0.82, -30], [0.78, 40], [0.66, 122], [0.52, 186]]), fill: "none", stroke: K.ln, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.55 }, eg);
    mk("path", { d: sc([[0.50, -36], [0.58, 20], [0.48, 90], [0.30, 140], [0.16, 176]]), fill: "none", stroke: K.ln, "stroke-width": 3.4, "stroke-linecap": "round", opacity: 0.4 }, eg);
    mk("path", { d: sc(rim), fill: "none", stroke: K.ln, "stroke-width": 3.2, opacity: 0.55 }, eg);
    if (P.ear === "stud" || P.ear === "pearl") { mk("circle", { cx: sd * 34, cy: 300 * F.fl, r: P.ear === "pearl" ? 19 : 12, fill: P.ear === "pearl" ? "#EFE9DF" : "#D9B469" }, eg); mk("circle", { cx: sd * 34 - 5, cy: 300 * F.fl - 5, r: P.ear === "pearl" ? 6 : 4, fill: "#fff", opacity: 0.9 }, eg); }
    if (P.ear === "hoop") mk("circle", { cx: sd * 32, cy: 352 * F.fl, r: 44, fill: "none", stroke: "#CFA24E", "stroke-width": 8 }, eg);
    EAR[k] = eg;
  });

  /* ---- brows ---- */
  var BR = {};
  [-1, 1].forEach(function (sd) {
    var k = sd < 0 ? "R" : "L", m = -sd, ex = sd * EYEX * (P.eye.gap || 1), B = P.brow, g = mk("g", {}, G.brow), rb = RNG(sd < 0 ? 11 : 29);
    var top = [[111, -132], [62, -151], [2, -166], [-54, -165], [-101, -163], [-141, -141], [-171, -116]], bot = [[103, -99], [58, -121], [-12, -139], [-59, -141], [-101, -141], [-139, -131], [-171, -116]];
    var TT = sampleChain(top, 14), BB = sampleChain(bot, 14), th = B.th, mid = TT.map(function (p, i) { return [(p[0] + BB[i][0]) / 2, (p[1] + BB[i][1]) / 2, (BB[i][1] - p[1]) / 2 * th]; });
    var body = mk("path", { fill: P.browCol, opacity: hi ? 0.42 : 0.62 }, g), h1 = mk("path", { fill: "none", stroke: P.browCol, "stroke-width": hi ? 2.6 : 2.4, "stroke-linecap": "round", opacity: 0.72 }, g), h2 = mk("path", { fill: "none", stroke: mix(P.browCol, "#FFFFFF", 0.28), "stroke-width": 1.9, "stroke-linecap": "round", opacity: 0.5 }, g), H = [], n = hi ? 210 : 84;
    for (var i = 0; i < n; i++) { var s = Math.pow(rb(), 0.92) * 0.97; H.push([s, -0.95 + rb() * 1.9, (rb() - 0.5) * 24, (0.7 + rb() * 0.6) * lerp(1, th, 0.4), rb() < 0.24]); }
    BR[k] = function (raise, frown) {
      var Z = art.state(), pos = function (i) { var p = mid[i], a = clamp((p[0] + 171) / 282, 0, 1); return [ex + m * (p[0] + frown * 16 * a), -118 + (p[1] + 118) * (B.arch || 1) + (B.y || 0) + (B.sl || 0) * 22 * (0.5 - a) - raise * lerp(58, 46, a) + frown * lerp(2, 24, a)]; };
      var q = mid.map(function (p, i) { var c = pos(i); return [c[0], c[1], p[2] * tab([0, 1, 2, 4], [0.30, 0.66, 0.88, 1], i)]; });
      var up = q.map(function (c) { return art.pr(c[0], c[1] - c[2] * 0.92, surfZ(c[0], c[1]) + 14); }), dn = q.map(function (c) { return art.pr(c[0], c[1] + c[2] * 0.92, surfZ(c[0], c[1]) + 14); });
      body.setAttribute("d", poly(up.concat(dn.reverse()), true));
      var a1 = "", a2 = "", kx = Math.cos(Z.yaw * DEG);
      H.forEach(function (e) {
        var i = Math.min(q.length - 1, Math.round(e[0] * (q.length - 1))), c = q[i], b = art.pr(c[0], c[1] - c[2] * e[1], surfZ(c[0], c[1]) + 14), ang = (lerp(-80, -6, Math.pow(e[0], 0.6)) + e[2]) * DEG, len = lerp(20, 13, e[0]) * e[3], x = -Math.cos(ang) * len * m * kx, y = Math.sin(ang) * len;
        var s = "M" + f1(b[0] - x * 0.3) + "," + f1(b[1] - y * 0.3) + "q" + f1(x * 0.35) + "," + f1(y * 0.6) + " " + f1(x) + "," + f1(y); if (e[4]) a2 += s; else a1 += s;
      });
      h1.setAttribute("d", a1); h2.setAttribute("d", a2);
    };
  });

  /* ---- mouth: every part is computed from the two corners ---- */
  var M = {}, mg = mk("g", {}, G.feat), clipM = mk("path", {}, mk("clipPath", { id: pid + "mouth" }, defs));
  M.sh = mk("path", { fill: "none", stroke: K.k1, "stroke-width": 26, "stroke-linecap": "round", opacity: 0.16 }, mg);
  M.dark = mk("path", { fill: "#2A1311" }, mg); var ing = mk("g", { "clip-path": "url(#" + pid + "mouth)" }, mg);
  M.throat = mk("ellipse", { fill: art.soft("#8E3F3A"), opacity: 0.75 }, ing); M.palS = mk("path", { fill: "none", stroke: "#1A0807", "stroke-width": 20, opacity: 0.4, "stroke-linejoin": "round" }, ing); M.palate = mk("path", { fill: "#A9544D" }, ing); M.palH = mk("path", { fill: "none", stroke: "#D98E84", "stroke-width": 6, opacity: 0.55, "stroke-linecap": "round" }, ing); M.uvS = mk("path", { fill: "#1A0807", opacity: 0.35 }, ing); M.uv = mk("path", { fill: "#C06A62" }, ing); M.tong = mk("path", { fill: "#B0615B" }, ing); M.tongL = mk("path", { fill: "none", stroke: "#8A413E", "stroke-width": 4, opacity: 0.6, "stroke-linecap": "round" }, ing); M.low = mk("path", { fill: "#E6DED0" }, ing); M.up = mk("path", { fill: "#F2ECE0" }, ing); M.gap = mk("path", { fill: "none", stroke: "#B5A894", "stroke-width": 2.2, opacity: 0.75 }, ing); M.tsh = mk("path", { fill: "none", stroke: "#2A1311", "stroke-width": 26, opacity: 0.28 }, ing);
  var upG = grad("linearGradient", "lipu", { x1: 0, y1: My - HU - 8, x2: 0, y2: My + 6 }, [[0, mix(K.lip, K.k3, 0.38)], [0.5, K.lip], [1, mix(K.lip, K.k0, 0.35)]]), loG = grad("linearGradient", "lipl", { x1: 0, y1: My - 4, x2: 0, y2: My + HL + 6 }, [[0, mix(K.lip2, K.k0, 0.22)], [0.35, K.lip2], [0.8, mix(K.lip2, K.lip, 0.45)], [1, mix(K.lip, K.k3, 0.35)]]);
  M.lo = mk("path", { fill: loG }, mg); M.loH = mk("ellipse", { rx: 74, ry: 16, fill: art.soft(mix(K.lip2, "#FFFFFF", 0.6)), opacity: 0.55 }, mg); M.uf = mk("path", { fill: upG }, mg); M.ufE = mk("path", { fill: "none", stroke: mix(K.lip, K.k5, 0.55), "stroke-width": 2.4, opacity: 0.45, "stroke-linejoin": "round" }, mg);
  M.wr = mk("path", { fill: "none", stroke: mix(K.lip, K.k0, 0.4), "stroke-width": 1.5, opacity: hi ? 0.28 : 0.18, "stroke-linecap": "round" }, mg);
  M.line = mk("path", { fill: "none", stroke: mix(K.lip, "#1A0908", 0.62), "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, mg); M.cR = mk("path", { fill: "none", stroke: K.ln, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.6 }, mg); M.cL = mk("path", { fill: "none", stroke: K.ln, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.6 }, mg);
  M.out = mk("g", {}, mg); M.tOut = mk("path", { fill: "#BE6E67" }, M.out); M.tOutS = mk("path", { fill: "none", stroke: "#8A413E", "stroke-width": 5, opacity: 0.6, "stroke-linecap": "round" }, M.out); M.tOutE = mk("path", { fill: "none", stroke: "#8E4642", "stroke-width": 3, opacity: 0.7 }, M.out);
  var TS = [-1, -0.88, -0.72, -0.54, -0.38, -0.25, -0.13, 0, 0.13, 0.25, 0.38, 0.54, 0.72, 0.88, 1];
  var BW = P.mouth.bow == null ? 1 : P.mouth.bow; function shU(a) { return tab([0, 0.13, 0.25, 0.38, 0.54, 0.72, 0.88, 1], [0.92 - 0.12 * BW, 0.98 - 0.04 * BW, 1, 0.90, 0.72, 0.46, 0.20, 0], a); }
  function shL(a) { return tab([0, 0.13, 0.25, 0.38, 0.54, 0.72, 0.88, 1], [1, 0.995, 0.96, 0.89, 0.74, 0.50, 0.22, 0], a); }
  function mouth(s) {
    var Rr = s.R, Ll = s.L, jw = s.jaw * 205, puck = s.puck || 0, curve = P.mouth.curve * 26, open = Math.max(0, s.jaw), res = {};
    function corner(sd, q) { return [sd * (Mw + 72 * q.smile - 7 * q.droop - 78 * puck - 10 * open), My - curve - 54 * q.smile + 44 * q.droop + jw * 0.34 - 6 * puck]; }
    var cR = corner(-1, Rr), cL = corner(1, Ll), show = Math.max(Rr.teeth, Ll.teeth, 0), xs, ui = [], li = [], uo = [], lo = [];
    TS.forEach(function (t) {
      var a = Math.abs(t), q = t < 0 ? Rr : Ll, c = t < 0 ? cR : cL, o_ = t < 0 ? Ll : Rr, wgt = smooth((a + 0.25) / 0.5), sm = lerp(o_.smile, q.smile, wgt), te = lerp(o_.teeth, q.teeth, wgt), pf = q.puff;
      var x = s.mx * (1 - a * a) + c[0] * a, arc = 1 - Math.pow(a, 1.9), wave = 5 * Math.cos(a * Math.PI * 2.4) * (1 - a) * (1 - open);
      var yb = lerp(My + (c[1] - My) * 0.0, c[1], Math.pow(a, 1.55)), hu = HU * shU(a) * (1 - 0.34 * sm + 0.35 * puck) * (1 - 0.12 * pf), hl = HL * shL(a) * (1 - 0.26 * sm + 0.3 * puck);
      var yu = yb + wave - arc * (26 * te + 8 * open + q.raise * 16), yl = yb + wave + arc * (54 * te + jw * 0.86 + 6 * puck);
      if (te < 0.02 && open < 0.02) yl = yu;
      ui.push([x, yu]); li.push([x, yl]); uo.push([x * (1 - 0.0 * a), yu - hu]); lo.push([x, yl + hl]);
    });
    var pr = function (p) { return art.pr(p[0], p[1], surfZ(p[0] * 0.92, My) + 10); }, PU = ui.map(pr), PL = li.map(pr), QU = uo.map(pr), QL = lo.map(pr), rv = function (a) { return a.slice().reverse(); };
    QU[0] = PU[0]; QU[14] = PU[14]; QL[0] = PL[0]; QL[14] = PL[14]; PL[0] = PU[0]; PL[14] = PU[14];
    var dU = spl(PU), dL = spl(PL), dQ = spl(QU), dR = spl(QL), back = function (a) { return spl(rv(a)).replace(/^M/, "L"); };
    var hole = dU + back(PL) + "Z"; clipM.setAttribute("d", hole); M.dark.setAttribute("d", hole);
    M.uf.setAttribute("d", dQ + back(PU) + "Z"); M.lo.setAttribute("d", dL + back(QL) + "Z"); M.ufE.setAttribute("d", dQ); M.sh.setAttribute("d", dR); M.line.setAttribute("d", show > 0.05 || open > 0.03 ? dU : dU); put(M.line, "stroke-width", show > 0.05 || open > 0.03 ? 3.4 : 5);
    var w = ""; [3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(function (i) { [0.18, 0.62].forEach(function (f, j) { var a = PL[i], b = QL[i], x = lerp(a[0], b[0], 0.2), dx = (i - 7) * 1.6; w += "M" + f1(x + j * 9) + "," + f1(lerp(a[1], b[1], 0.16 + j * 0.1)) + "l" + f1(dx) + "," + f1((b[1] - a[1]) * 0.34); }); }); M.wr.setAttribute("d", w);
    var mid = QL[7], midi = PL[7]; M.loH.setAttribute("transform", "translate(" + f1(mid[0] - 12) + "," + f1(lerp(midi[1], mid[1], 0.45)) + ")");
    [["cR", 0, -1, Rr], ["cL", 14, 1, Ll]].forEach(function (c) { var p = PU[c[1]]; M[c[0]].setAttribute("d", "M" + f1(p[0] - c[2] * 6) + "," + f1(p[1] - 1) + "q" + f1(c[2] * 10) + "," + f1(2 + c[3].droop * 8 - c[3].smile * 4) + " " + f1(c[2] * 17) + "," + f1(-6 + 22 * c[3].droop - 10 * c[3].smile)); });
    /* teeth, tongue and palate sit in the jaws, not in the lips */
    var Zs = art.state(), zf = 800, c0 = art.pr(0, My - 34, zf), kx = Zs.cy, vis = show > 0.02 || open > 0.02; ing.style.display = vis ? "" : "none";
    if (vis) {
      var W = [36, 27, 31, 30, 31, 34], X_ = [[], []], gp = "", x0, ytop = c0[1] - 44, tb = "", tl = "";
      var arcx = function (d) { return 178 * Math.sin(Math.min(1.45, d / 190)); }, dip = function (d) { return -10 * Math.pow(d / 190, 2); }, cum = 0, up = [], loW = [24, 27, 30, 30, 32, 34];
      [1, -1].forEach(function (sg) { cum = 0; W.forEach(function (ww, i) { var a = cum, b = cum + ww * 2 * (i ? 1 : 1) * 0.92; if (!i) b = ww * 2 * 0.92; var xa = c0[0] + sg * arcx(a) * kx, xb = c0[0] + sg * arcx(b) * kx, yb = c0[1] + [44, 38, 42, 34, 30, 28][i] + dip(b); tb += "M" + f1(xa) + "," + f1(ytop) + "L" + f1(xa) + "," + f1(yb - 9) + "Q" + f1(xa) + "," + f1(yb) + " " + f1(lerp(xa, xb, 0.2)) + "," + f1(yb) + "L" + f1(lerp(xa, xb, 0.8)) + "," + f1(yb) + "Q" + f1(xb) + "," + f1(yb) + " " + f1(xb) + "," + f1(yb - 9) + "L" + f1(xb) + "," + f1(ytop) + "Z"; if (i || sg > 0) gp += "M" + f1(xa) + "," + f1(ytop) + "V" + f1(yb - 6); cum = b; }); });
      M.up.setAttribute("d", tb); var jy = art.pr(0, My + 20 + jw * 0.86 + 40 * show, zf)[1]; cum = 0;
      [1, -1].forEach(function (sg) { cum = 0; loW.forEach(function (ww, i) { var a = cum, b = cum + ww * 1.62, xa = c0[0] + sg * arcx(a) * kx * 0.92, xb = c0[0] + sg * arcx(b) * kx * 0.92, y = jy + [6, 7, 5, 8, 10, 12][i] - dip(b) * 0.6; tl += "M" + f1(xa) + "," + f1(y + 90) + "V" + f1(y + 8) + "Q" + f1(xa) + "," + f1(y) + " " + f1(lerp(xa, xb, 0.25)) + "," + f1(y) + "H" + f1(lerp(xa, xb, 0.75)) + "Q" + f1(xb) + "," + f1(y) + " " + f1(xb) + "," + f1(y + 8) + "V" + f1(y + 90) + "Z"; gp += "M" + f1(xa) + "," + f1(y + 6) + "V" + f1(y + 80); cum = b; }); });
      M.low.setAttribute("d", tl); M.low.style.display = show > 0.4 || open > 0.25 ? "" : "none"; M.gap.setAttribute("d", gp); M.tsh.setAttribute("d", dU);
      var pal = s.palate || { R: 0.2, L: 0.2 }, y0 = c0[1] + 34, uvx = c0[0] + (pal.L - pal.R) * 30, mo = Math.min(1, open), rR = 50 * pal.R * mo, rL = 50 * pal.L * mo, rm = (rR + rL) / 2, bt = y0 + jw * 0.86 + 40;
      M.throat.setAttribute("cx", f1(c0[0])); M.throat.setAttribute("cy", f1(y0 + 120 + jw * 0.12)); M.throat.setAttribute("rx", 150); M.throat.setAttribute("ry", f1(60 + jw * 0.4));
      var archR = "C" + f1(uvx - 60) + "," + f1(y0 + 66 - rR * 1.05) + " " + f1(c0[0] - 112) + "," + f1(y0 + 104 - rR) + " " + f1(c0[0] - 136) + "," + f1(y0 + 168 - rR * 0.4) + "C" + f1(c0[0] - 146) + "," + f1(y0 + 200) + " " + f1(c0[0] - 150) + "," + f1(bt - 30) + " " + f1(c0[0] - 150) + "," + f1(bt), archL = "M" + f1(c0[0] + 150) + "," + f1(bt) + "C" + f1(c0[0] + 150) + "," + f1(bt - 30) + " " + f1(c0[0] + 146) + "," + f1(y0 + 200) + " " + f1(c0[0] + 136) + "," + f1(y0 + 168 - rL * 0.4) + "C" + f1(c0[0] + 112) + "," + f1(y0 + 104 - rL) + " " + f1(uvx + 60) + "," + f1(y0 + 66 - rL * 1.05) + " " + f1(uvx + 15) + "," + f1(y0 + 74 - rm);
      var arch = archL + "H" + f1(uvx - 15) + archR; M.palate.setAttribute("d", arch + "H" + f1(c0[0] - 260) + "V" + f1(ytop - 40) + "H" + f1(c0[0] + 260) + "V" + f1(bt) + "Z"); M.palS.setAttribute("d", arch); M.palH.setAttribute("d", arch);
      var uy = y0 + 70 - rm, ul = function (d, e) { return "M" + f1(uvx - 15 + d) + "," + f1(uy) + "C" + f1(uvx - 15 + d) + "," + f1(uy + 32) + " " + f1(uvx - 13 + d) + "," + f1(uy + 56 + e) + " " + f1(uvx + d) + "," + f1(uy + 58 + e) + "C" + f1(uvx + 13 + d) + "," + f1(uy + 56 + e) + " " + f1(uvx + 15 + d) + "," + f1(uy + 32) + " " + f1(uvx + 15 + d) + "," + f1(uy) + "Z"; }; M.uv.setAttribute("d", ul(0, 0)); M.uvS.setAttribute("d", ul(7, 8));
      var ty = jy + 4 + 26 * (1 - open) - (s.tongue && s.tongue.out ? 20 : 0); M.tong.setAttribute("d", "M" + f1(c0[0] - 175) + "," + f1(ty + 190) + "C" + f1(c0[0] - 160) + "," + f1(ty + 6) + " " + f1(c0[0] - 80) + "," + f1(ty - 34) + " " + f1(c0[0]) + "," + f1(ty - 26) + "C" + f1(c0[0] + 80) + "," + f1(ty - 34) + " " + f1(c0[0] + 160) + "," + f1(ty + 6) + " " + f1(c0[0] + 175) + "," + f1(ty + 190) + "Z"); M.tongL.setAttribute("d", "M" + f1(c0[0]) + "," + f1(ty - 2) + "V" + f1(ty + 90)); M.tong.style.display = M.tongL.style.display = open > 0.12 ? "" : "none";
    }
    /* tongue put out: a ribbon that bends toward the weak side */
    var tg = s.tongue, out = tg ? tg.out || 0 : 0; M.out.style.display = out > 0.02 ? "" : "none";
    if (out > 0.02) {
      var bx = lerp(PU[7][0], PL[7][0], 0.5), by = lerp(PU[7][1], PL[7][1], 0.55), len = 300 * out, dv = (tg.dev || 0), l = [], rr = [], cc = [], n = 9;
      for (var i = 0; i <= n; i++) { var f = i / n, ang = dv * 52 * DEG * Math.pow(f, 1.2) * out, xx = bx + Math.sin(ang) * len * f, yy = by + Math.cos(ang * 0.8) * len * f, ww = (118 - 14 * f) * Math.sqrt(Math.max(0, 1 - Math.pow(f, 6))) * lerp(0.82, 1, Math.min(1, f * 3)); l.push([xx - Math.cos(ang) * ww, yy + Math.sin(ang) * ww]); rr.push([xx + Math.cos(ang) * ww, yy - Math.sin(ang) * ww]); if (f < 0.86) cc.push([xx, yy + 6]); }
      l.pop(); rr.pop(); var tip = [bx + Math.sin(dv * 52 * DEG * out) * len, by + Math.cos(dv * 40 * DEG * out) * len + 4], dT = spl(l.concat([tip], rr.reverse())); M.tOut.setAttribute("d", dT + "Z"); M.tOutE.setAttribute("d", dT); M.tOutS.setAttribute("d", spl(cc));
    }
    res.R = PU[0]; res.L = PU[14]; return res;
  }

  /* ---- neck, clothes, hair, beard, glasses ---- */
  var ctx = { P: P, K: K, F: F, L: L, G: G, art: art, defs: defs, pid: pid, hi: hi, rough: rough, T: T, X: X, Y: Y, N: N, My: My, Mw: Mw, NY: NY, NW: NW, FM: FM, blur: blur, grad: grad, r: r, o: o, HU: HU, ln: ln };
  if (o.body) drawNeck(ctx);
  if (o.body && o.wear) drawWear(ctx, o.wear);
  drawHair(ctx); if (P.beard) drawBeard(ctx);
  var gl = o.glasses ? (typeof o.glasses === "string" ? o.glasses : P.glasses) : null; if (gl) drawGlasses(ctx, gl);
  var eyes = makeEyes(G.eyes, P, hi), last = "", lastP = "";

  function side(q) { q = q || {}; return { smile: q.smile || 0, teeth: q.teeth || 0, droop: q.droop || 0, sq: q.sq || 0, puff: q.puff || 0, brow: q.brow || 0, raise: q.raise || 0, fold: q.fold == null ? 1 : q.fold, fore: q.fore == null ? 1 : q.fore }; }
  /* state: yaw, pitch, roll; eyes { rH, lH, rV, lV, tor }; R and L { c, lo, sq, pup, brow, frown, smile, teeth, droop, puff, raise, fold, fore }; jaw, puck, mx, tongue { out, dev }, palate { R, L } */
  function set(s) {
    s = s || {}; var R = assign({ c: 0, lo: 0, pup: 1, frown: 0 }, s.R), Lf = assign({ c: 0, lo: 0, pup: 1, frown: 0 }, s.L), yaw = s.yaw || 0, pitch = s.pitch || 0;
    S = { R: side(R), L: side(Lf), jaw: s.jaw || 0, puck: s.puck || 0 };
    S.mx = s.mx != null ? s.mx : 30 * (S.L.smile - S.R.smile) + 13 * (S.R.droop - S.L.droop);
    var kp = f2(yaw) + "|" + f2(pitch), ke = JSON.stringify([S, s.tongue, s.palate, R.frown, Lf.frown]);
    if (kp !== lastP || ke !== last) {
      art.pose(yaw, pitch); art.redraw(kp !== lastP); if (kp !== lastP) ears(); last = ke; lastP = kp;
      mouth({ R: S.R, L: S.L, jaw: S.jaw, puck: S.puck, mx: S.mx, tongue: s.tongue, palate: s.palate });
      BR.R(S.R.brow, R.frown); BR.L(S.L.brow, Lf.frown);
      ["R", "L"].forEach(function (k) {
        var q = S[k], l = LN[k], fr = k === "R" ? R.frown : Lf.frown, b = 0.10 + 0.5 * (L.nl || 0);
        put(l.nl, "opacity", f2((hi ? 0.55 : 1) * clamp((b + 0.42 * q.smile) * q.fold * (1 - 0.88 * q.droop), 0, 0.85))); put(l.nlS, "opacity", f2((hi ? 1.5 : 1) * clamp((0.10 + 0.16 * (L.nl || 0) + 0.22 * q.smile) * q.fold * (1 - 0.88 * q.droop), 0, 0.5)));
        put(l.dim, "opacity", f2(0.34 * clamp(q.smile - 0.45, 0, 1) * (0.5 + (L.nl || 0)))); put(l.crow, "opacity", f2(clamp(0.6 * (L.crow || 0) + (0.25 + 0.4 * (L.crow || 0)) * Math.max(q.sq, 0.6 * q.smile), 0, 0.95)));
        put(l.fore, "opacity", f2(clamp(((L.forehead || 0) * 0.62 + clamp(q.brow, 0, 1) * 0.75) * q.fore, 0, 0.92))); put(l.frown, "opacity", f2(0.6 * fr));
      });
    }
    var e = s.eyes || {}; eyes.set({ rH: e.rH || 0, lH: e.lH || 0, rV: e.rV || 0, lV: e.lV || 0, tor: e.tor || 0, R: { c: R.c, lo: R.lo, sq: S.R.sq, pup: R.pup }, L: { c: Lf.c, lo: Lf.lo, sq: S.L.sq, pup: Lf.pup }, catch: hi || s.catch }, art);
    put(node, "transform", s.roll ? "rotate(" + f2(s.roll) + " 0 700)" : "");
  }
  function ears() {
    var Z = art.state(); ["R", "L"].forEach(function (k) {
      var sd = k === "R" ? -1 : 1, a = 20 * DEG - sd * Z.yaw * DEG, w = Math.max(0, 2.9 * Math.sin(a)), p = art.pr(X(sd * 588, 0), 0, -10);
      put(EAR[k], "transform", "translate(" + f1(p[0]) + "," + f1(p[1] + 10) + ") scale(" + f3(w) + ",1)"); EAR[k].style.display = w > 0.05 && !/^(long|bob)$/.test(P.style) ? "" : "none";
    });
  }
  ears(); set({});
  return { node: node, art: art, G: G, set: set, eyes: eyes, defs: defs, pid: pid, My: My, person: P, point: function (x, y, z) { return art.pr(x, y, z == null ? surfZ(x, y) : z); }, corner: function () { return mouth; } };
}
/* ==========================================================================
   Hair, beard, glasses. Coordinates of the template head; c.T() fits them to the person.
   ========================================================================== */
function mirG(G, s) { return s < 0 ? G.map(function (g) { return g.map(function (p) { return [-p[0], p[1], p[2], p[3]]; }); }) : G; }
function mirP(a, s) { return s < 0 ? a.map(function (p) { return [-p[0], p[1], p[2], p[3]]; }) : a; }
function sym(a) { return a.concat(a.slice().reverse().filter(function (p) { return Math.abs(p[0]) > 1; }).map(function (p) { return [-p[0], p[1], p[2], p[3]]; })); }
var RIM_DOWN = [[584, -6], [634, -150], [658, -330], [642, -520], [576, -716], [442, -884], [236, -986], [0, -1016]];
function drawHair(c) { drawHair_(c); if (/^(tied|bun|braids)$/.test(c.P.style)) nape(c); if (c.sideHair) sideHair(c, c.P.hair, c.P.style === "cap" ? mix(mix(c.P.hair.d, c.K.k0, 0.3), c.K.k2, 0.3) : /^(braids|long|bob)$/.test(c.P.style) ? c.P.hair.d : "url(#" + c.pid + "hairg)"); }
/* hair behind the ear, on its way to the bun or the braids */
function nape(c) {
  var C = c.P.hair, z = function () { return -250; }, A = [[560, -330], [652, -270], [676, -120], [668, 60], [628, 230], [560, 380], [470, 490], [360, 520], [340, 200], [430, -100]], up = c.P.style === "bun", dark = c.P.style === "braids";
  [-1, 1].forEach(function (m) {
    c.art.path(c.G.back, c.T(mirP(A, m)), { fill: dark ? C.d : m > 0 ? mix(C.b, C.d, 0.55) : mix(C.b, C.d, 0.25) }, { closed: true, z: z }); if (dark || !c.hi && c.rough < 0.1) return;
    panel(c.art, c.G.back, mirG([[[600, -300], [670, -160], [664, 60], [560, 370]], [[560, -260], [620, -120], [616, 90], [510, 420]], [[500, -200], [560, -60], [560, 140], [440, 450]]], m).map(function (g) { g = c.T(g); return up ? g.reverse() : g; }), { n: 220 * c.rough, c: C, fill: false, w: c.hi ? 3.2 : 4.6, seed: 301 + m, jit: 12, shine: 0.08, z: z });
  });
}
var RIM_UP = [[548, 60], [610, -80], [642, -220]].concat(RIM_DOWN.slice(2));                /* hair swept over the ear and back */
function drawHair_(c) {
  var P = c.P, RIM = /^(tied|bun|braids)$/.test(c.P.style) ? RIM_UP : RIM_DOWN, C = P.hair, G = c.G, T = c.T, art = c.art, s = P.part || 1, k = c.rough, st = P.style, K = c.K, i;
  function TG(g, m) { return mirG(g, m == null ? 1 : m).map(function (q) { return T(q); }); }
  function rim(scale, up, dn, fill, g, op) { var a = RIM.map(function (p) { return [p[0] * scale, p[1] < -200 ? p[1] * (1 + (up || 0)) : p[1] + (dn || 0), 0, "r"]; }); if (!g && !/^(long|bob)$/.test(st)) { var Q_ = T(a); art.rimW = function (y) { if (y > Q_[0][1]) return Q_[0][0]; for (var i = 1; i < Q_.length; i++) if (y >= Q_[i][1]) return lerp(Q_[i - 1][0], Q_[i][0], (y - Q_[i - 1][1]) / (Q_[i][1] - Q_[i - 1][1])); return null; }; } return art.path(g || G.back, T(sym(a)), { fill: fill, opacity: op }, { closed: true }); }
  var hg = c.grad("linearGradient", "hairg", { x1: -640, y1: -900, x2: 660, y2: -300 }, [[0, mix(C.b, C.l, 0.35)], [0.45, C.b], [1, mix(C.b, C.d, 0.75)]]);
  function pan(g, gs, o) {
    panel(art, g, gs, assign({ c: C, grey: P.grey, ends: c.hi && o.fill !== false ? 0.35 : 0, fringe: c.hi && o.fill !== false && o.n > 700 && !/^(long|bob)$/.test(st) ? 420 : 0, base: hg, soft: c.hi && o.fill !== false && !o.hard ? c.blur(6) : null, clump: o.fill === false ? 0 : Math.round(o.n / 14) }, o, { n: o.n * k, w: (o.w || 3.2) * (c.hi ? 1 : c.rough < 0.1 ? 4 : 1.45), jit: (o.jit == null ? 9 : o.jit) * (c.rough < 0.1 ? 0.5 : 1) }));
  }
  /* loose hairs over the outline and along the hairline */
  function fly(g, pts, n, len, seed, z) { if (!c.hi) n = Math.round(n * 0.4); var rr = RNG(seed || 3), q = T(pts), S1 = [], S2 = []; for (var i = 0; i < n; i++) { var u = rr() * (q.length - 1), a = Math.floor(u), f = u - a, p = q[a], e = q[Math.min(q.length - 1, a + 1)], x = lerp(p[0], e[0], f), y = lerp(p[1], e[1], f), tx = e[0] - p[0], ty = e[1] - p[1], l = Math.hypot(tx, ty) || 1, nx = ty / l, ny = -tx / l, L = len * (0.5 + rr()), sl = (rr() - 0.3) * 1.4; (rr() < 0.5 ? S1 : S2).push([[x - nx * L * 0.5, y - ny * L * 0.5], [x, y], [x + nx * L * 0.35 + tx / l * L * sl * 0.4, y + ny * L * 0.35 + ty / l * L * sl * 0.4], [x + nx * L * 0.45 + tx / l * L * sl, y + ny * L * 0.45 + ty / l * L * sl]]); } art.strands(g, S1, { stroke: C.b, "stroke-width": c.hi ? 2 : 3, opacity: 0.55 }, { z: z || hairZ }); art.strands(g, S2, { stroke: C.l, "stroke-width": c.hi ? 1.8 : 2.8, opacity: 0.5 }, { z: z || hairZ }); }
  function soft(g, pts, col, op, b) { if (c.hi) art.path(g, T(pts), { fill: col, opacity: op, filter: c.blur(b) }, { closed: true, z: hairZ }); }
  function shade(g, x, y, rx, ry, col, op, rot) { if (g === G.hair) { if (!Hs.parentNode) { G.hair.appendChild(Hs); art.path(G.hair, T(sym(RIM.map(function (p) { return [p[0] * 0.985, p[1] * (p[1] < -200 ? 0.99 : 1), 0, "r"]; }))), { fill: "none" }, { closed: true, also: [hcp] }); } g = Hs; } art.blob(g, c.X(x, y), c.Y(y), rx, ry, col, op, rot, { z: hairZ }); }
  function scalp() {}
  var hc = mk("clipPath", { id: c.pid + "hc" }, c.defs), hcp = mk("path", {}, hc), Hs = mk("g", { "clip-path": "url(#" + c.pid + "hc)" });
  /* one sheet of hair from ear to ear: side guides, top guides, side guides */
  var SIDE = [[[-568, -96], [-588, -80], [-606, -62], [-630, -30]], [[-560, -200], [-592, -204], [-624, -190], [-654, -150]], [[-546, -310], [-592, -330], [-632, -330], [-664, -300]]];
  function sheet(top, m, side) { var L_ = (side || SIDE), R_ = mirG(L_, -1).reverse(), t = m < 0 ? mirG(top, -1).reverse() : top; return TG(L_.concat(t, R_)); }
  if (/^(short|receding|textured|crew|cap|thin|swept|tied|bun|braids|long|bob)$/.test(st)) c.sideHair = true;
  /* hair in front of the ear: on the far side it goes out of sight when the head turns away */
  function sideG(m) { var g = mk("g", {}, G.hair); art.custom(function (P_) { put(g, "opacity", f2(1 - smooth((m * P_.sy - 0.27) / 0.12))); }); return g; }
  function burns(op, n) { [-1, 1].forEach(function (m) { pan(sideG(m), TG([[[-562, -170], [-560, -90], [-556, -20], [-560, 44]], [[-592, -170], [-590, -90], [-586, -20], [-584, 60]], [[-602, -170], [-600, -110], [-594, -60], [-582, 0]]], m < 0 ? 1 : -1), { n: n || 90, t0: 0.3, t1: 0.6, seed: 27 + m, op: op, jit: 12, shine: 0.05 }); }); }
  if (st === "short" || st === "receding" || st === "textured") {
    var up = st === "textured" ? 0.045 : 0; rim(1, up, 0, hg);
    var top = st === "receding"
      ? [[[-532, -404], [-610, -470], [-652, -520], [-650, -500]], [[-498, -520], [-590, -620], [-622, -690], [-590, -720]], [[-372, -664], [-450, -770], [-500, -850], [-440, -888]], [[-210, -660], [-310, -790], [-350, -910], [-270, -978]], [[-40, -640], [-120, -780], [-160, -930], [-80, -1014]], [[120, -650], [80, -780], [60, -920], [110, -1010]], [[250, -690], [260, -790], [260, -900], [270, -976]], [[380, -668], [440, -770], [470, -840], [440, -888]], [[498, -520], [586, -620], [618, -690], [590, -720]], [[532, -404], [610, -470], [650, -520], [650, -500]]]
      : [[[-530, -392], [-612, -470], [-656, -530], [-654, -500]], [[-486, -480], [-590, -600], [-630, -690], [-588, -730]], [[-360, -580], [-480, -710], [-530, -830], [-452, -884]], [[-190, -624], [-310, -770], [-350, -910], [-260, -984]], [[0, -636], [-100, -780], [-140, -940], [-50, -1022]], [[150, -632], [100, -770], [70, -930], [120, -1014]], [[262, -616], [290, -740], [300, -870], [290, -970]], [[390, -566], [480, -680], [510, -790], [460, -876]], [[490, -476], [592, -590], [628, -680], [590, -726]], [[530, -392], [612, -470], [654, -530], [654, -500]]];
    if (st === "textured") top = [[[-530, -392], [-606, -500], [-664, -620], [-664, -640]], [[-470, -500], [-570, -640], [-640, -780], [-570, -870]], [[-330, -590], [-430, -720], [-520, -900], [-410, -1000]], [[-160, -622], [-220, -760], [-330, -960], [-200, -1070]], [[20, -628], [40, -780], [-70, -980], [40, -1090]], [[190, -616], [260, -760], [210, -960], [260, -1056]], [[340, -580], [440, -700], [460, -870], [440, -960]], [[466, -500], [570, -620], [630, -750], [570, -830]], [[530, -392], [612, -500], [664, -610], [664, -640]]];
    var tx = st === "textured"; pan(G.hair, sheet(top, s), { n: tx ? 1300 : 1500, w: tx ? 3.8 : 3.1, seed: 5, jit: tx ? 30 : 13, band: [0.34, 0.68], shine: 0.24, t1: 0.7, clump: tx ? 80 : 110 }); burns(0.4);
    if (st === "short") pan(G.hair, TG([[[262, -616], [240, -720], [160, -850], [60, -930]], [[150, -632], [60, -730], [-60, -830], [-180, -880]], [[20, -636], [-90, -720], [-230, -790], [-360, -800]], [[-150, -628], [-270, -680], [-400, -720], [-500, -690]]], s), { n: 340, fill: false, seed: 9, shine: 0.34, band: [0.2, 0.8], jit: 18 });
    fly(G.hair, [[-656, -300], [-640, -500], [-572, -700], [-436, -880], [-230, -984], [0, -1014], [236, -984], [440, -880], [574, -700], [640, -500], [656, -300]], 110, tx ? 60 : 44, 12);
    if (tx) pan(G.hair, TG([[[-420, -560], [-340, -760], [-180, -920], [-60, -900]], [[-160, -640], [-60, -820], [60, -960], [160, -930]], [[90, -640], [190, -800], [300, -900], [380, -840]], [[300, -600], [420, -720], [500, -760], [560, -690]]], s), { n: 260, fill: false, seed: 9, shine: 0.3, jit: 40, w: 4.2 });
    shade(G.hair, -210, -880, 230, 90, C.h, 0.22, -14);
  } else if (st === "crew") {
    rim(0.992, -0.03, 0, hg); pan(G.hair, TG(SIDE.concat([[[-520, -430], [-590, -480], [-636, -500], [-660, -460]]])), { n: 300, op: 0.6, t1: 0.5, seed: 18 }); pan(G.hair, TG(SIDE.concat([[[-520, -430], [-590, -480], [-636, -500], [-660, -460]]]), -1), { n: 300, op: 0.75, t1: 0.5, seed: 19 }); burns(0.3);
    var hl = [[-520, -430], [-430, -590], [-300, -668], [-170, -640], [0, -632], [170, -640], [300, -668], [430, -590], [520, -430]], B = [];
    hl.forEach(function (p, j) { var a = (j / 8 - 0.5) * 2, e = [a * 640, -1000 + 480 * Math.pow(Math.abs(a), 2.6)]; B.push([[p[0], p[1]], [lerp(p[0], e[0], 0.35), lerp(p[1], e[1], 0.34)], [lerp(p[0], e[0], 0.7), lerp(p[1], e[1], 0.68)], e]); });
    var g2 = TG(B), rr = RNG(8), seg = { d: [], b: [], l: [], h: [] };
    art.path(G.hair, T([[-548, -392]].concat(hl, [[548, -392], [640, -400], [648, -520], [576, -700], [440, -862], [240, -960], [0, -990], [-240, -960], [-440, -862], [-576, -700], [-648, -520], [-640, -400]])), { fill: hg, opacity: 0.6, filter: c.blur(6) }, { closed: true, z: hairZ });
    for (i = 0; i < 2600 * k; i++) { var q = guide(g2, rr()), t = Math.pow(rr(), 0.9), a = bz(q, t), b = bz(q, Math.min(1.05, t + 0.08 + rr() * 0.07)), u = rr(), key = u < 0.34 ? "d" : u < 0.6 ? "b" : u < 0.86 ? "l" : "h", jx = (rr() - 0.5) * 26; seg[key].push([a, [lerp(a[0], b[0], 0.33) + jx * 0.2, lerp(a[1], b[1], 0.33)], [lerp(a[0], b[0], 0.66) + jx * 0.6, lerp(a[1], b[1], 0.66)], [b[0] + jx, b[1]]]); }
    ["d", "b", "l", "h"].forEach(function (key) { art.strands(G.hair, seg[key], { stroke: C[key], "stroke-width": c.hi ? 4 : 6, opacity: { d: 0.5, b: 0.6, l: 0.6, h: 0.5 }[key] }, { z: hairZ }); });
    
  } else if (st === "cap") {
    rim(0.99, -0.03, 0, mix(mix(C.d, K.k0, 0.3), K.k2, 0.3));
    var r2 = RNG(21), cur = { d: "", b: "", l: "", h: "" }, hlY = function (x) { var a = Math.abs(x); return tab([0, 140, 290, 400, 480, 530, 560], [-664, -672, -724, -690, -560, -400, -120], a); }, segs = { d: [], b: [], l: [], h: [] };
    art.path(G.hair, T([[-566, -120], [-532, -400], [-480, -560], [-400, -690], [-290, -724], [-140, -672], [0, -664], [140, -672], [290, -724], [400, -690], [480, -560], [532, -400], [566, -120], [606, -160], [622, -340], [606, -520], [546, -690], [420, -846], [224, -936], [0, -966], [-224, -936], [-420, -846], [-546, -690], [-606, -520], [-622, -340], [-606, -160]]), { fill: mix(C.d, K.k0, 0.3), opacity: 0.62 }, { closed: true, z: hairZ });
    for (i = 0; i < (c.hi ? 5200 : c.rough < 0.1 ? 260 : 2300); i++) {
      var ang = -Math.PI * (0.02 + 0.96 * r2()), rad = Math.pow(r2(), 0.5), x = 632 * Math.cos(ang) * rad, y = -120 + 860 * Math.sin(ang) * rad; if (y > hlY(x) + (r2() - 0.5) * 34 || Math.abs(x) > 648) { if (!(Math.abs(x) > 545 && y > -420 && y < -60)) continue; }
      var R = (c.hi ? 4.6 : 6) + r2() * (c.hi ? 5 : 6), a0 = r2() * 6.28, u2 = r2(), ky = u2 < 0.4 ? "d" : u2 < 0.62 ? "b" : u2 < 0.86 ? "l" : "h", p0 = [x, y], p3 = [x + Math.cos(a0) * R * 1.5, y + Math.sin(a0) * R * 1.5], nx = -Math.sin(a0) * R * 1.7, ny = Math.cos(a0) * R * 1.7;
      segs[ky].push([p0, [p0[0] + nx, p0[1] + ny], [p3[0] + nx, p3[1] + ny], p3].map(function (p) { return T([p])[0]; }));
    }
    ["d", "b", "l", "h"].forEach(function (key) { art.strands(G.hair, segs[key], { stroke: C[key], "stroke-width": c.hi ? 3.6 : c.rough < 0.1 ? 9 : 4.2, opacity: { d: 0.75, b: 0.7, l: c.hi ? 0.56 : 0.5, h: c.hi ? 0.36 : 0.36 }[key] }, { z: hairZ }); });
    
  } else if (st === "thin") {
    [-1, 1].forEach(function (m) { art.path(G.back, T(mirP([[560, -120], [610, -60], [660, -150], [682, -330], [668, -500], [610, -660], [540, -700], [500, -500]], m).map(function (p) { return [p[0], p[1], 0, "r"]; })), { fill: hg, filter: c.blur(6) }, { closed: true }); });
    var TH = SIDE.concat([[[-530, -424], [-610, -490], [-660, -540], [-662, -500]], [[-506, -560], [-590, -640], [-624, -710], [-580, -770]]]); burns(0.5);
    [1, -1].forEach(function (m) { pan(G.hair, TG(TH, m), { n: 520, seed: 31 + m, op: 0.92, t1: 0.7 }); pan(G.hair, TG([[[-506, -560], [-590, -640], [-624, -710], [-580, -770]], [[-452, -650], [-530, -740], [-540, -820], [-470, -870]]], m), { n: 90, seed: 33 + m, fill: false, t1: 0.7 }); });
    fly(G.hair, [[-664, -160], [-680, -330], [-664, -500], [-600, -680]], 60, 40, 14); fly(G.hair, [[600, -680], [664, -500], [680, -330], [664, -160]], 60, 40, 15); fly(G.hair, [[-420, -870], [-200, -950], [60, -966], [300, -920]], 34, 40, 16);
    pan(G.hair, TG([[[440, -690], [300, -820], [60, -900], [-300, -900]], [[430, -740], [280, -890], [20, -960], [-380, -880]], [[400, -800], [240, -950], [0, -1010], [-300, -960]]], s), { n: 170, seed: 35, op: 0.34, w: 3, jit: 26, shine: 0.3, t0: 0.12, t1: 0.75 });
    pan(G.hair, TG([[[380, -720], [220, -790], [40, -806], [-190, -790]], [[430, -700], [240, -830], [20, -860], [-260, -840]]], s), { n: 46, seed: 36, fill: false, w: 2.6, jit: 34, t0: 0.2, t1: 0.6 });
      } else if (st === "swept") {
    rim(1.02, 0.045, 30, hg);
    [-1, 1].forEach(function (m) { pan(G.back, TG([[[-600, -300], [-676, -200], [-690, -110], [-640, -30]], [[-600, -240], [-650, -150], [-650, -70], [-610, -20]], [[-590, -180], [-610, -120], [-606, -60], [-580, -14]]], m < 0 ? 1 : -1), { n: 140, seed: 41 + m, t1: 0.75, jit: 16 }); });
    pan(G.hair, sheet([[[-500, -480], [-610, -640], [-660, -730], [-610, -790]], [[-410, -600], [-520, -760], [-560, -880], [-480, -950]], [[-250, -690], [-350, -850], [-390, -990], [-290, -1040]], [[-80, -690], [-150, -860], [-190, -1020], [-90, -1064]], [[90, -684], [80, -860], [60, -1010], [110, -1058]], [[260, -690], [310, -850], [320, -970], [300, -1024]], [[420, -596], [520, -750], [550, -850], [490, -920]], [[502, -480], [612, -630], [654, -720], [622, -760]]], 1, [[[-566, -120], [-624, -150], [-664, -140], [-690, -90]], [[-556, -220], [-626, -280], [-680, -280], [-700, -200]], [[-540, -350], [-630, -450], [-694, -440], [-700, -340]]]), { n: 1500, seed: 47, jit: 14, w: 3.3, t1: 0.72, shine: 0.3, band: [0.28, 0.7], clump: 110 }); burns(0.4);
    fly(G.hair, [[-690, -300], [-660, -540], [-590, -740], [-440, -920], [-230, -1030], [0, -1060], [236, -1030], [440, -920], [590, -740], [660, -540], [690, -300]], 120, 50, 12);
    shade(G.hair, -190, -900, 260, 110, C.h, 0.32, -10);
  } else if (st === "long" || st === "bob") {
    var len = st === "long", yB = len ? 1240 : 640, bx = len ? 1 : 1.03;
    art.path(G.back, T(sym([[640, -160], [700, 60], [742, 360], [748, len ? 760 : 520], [700, yB], [480, yB + (len ? 90 : 30)], [240, yB + (len ? 60 : -40)], [0, yB]].map(function (p) { return [p[0] * bx, p[1], 0, "r"]; }))), { fill: C.d }, { closed: false }); rim(1.045, 0.05, 40, C.d);
    pan(G.back, TG([[[-690, -60], [-760, 300], [-760, yB * 0.6], [-690, yB]], [[-300, 200], [-330, 420], [-330, yB * 0.7], [-300, yB + 40]], [[300, 200], [330, 420], [330, yB * 0.7], [300, yB + 40]], [[690, -60], [760, 300], [760, yB * 0.6], [690, yB]]]), { n: 420, seed: 51, fill: false, w: 3.6, shine: 0.06 });
    /* strands run from the parting to the tips. Parting on the side of "part" */
    var far = len ? [[[150, -1044], [-760, -1190], [-806, -80], [-716, 1220]], [[144, -920], [-700, -1080], [-770, 0], [-640, 1250]], [[136, -800], [-640, -900], [-720, 60], [-560, 1260]], [[122, -664], [-560, -650], [-650, 100], [-470, 1190]]] : [[[150, -1044], [-800, -1200], [-800, -260], [-726, 640]], [[144, -920], [-740, -1080], [-770, -200], [-700, 668]], [[136, -800], [-680, -900], [-720, -140], [-640, 660]], [[122, -664], [-600, -640], [-640, -100], [-560, 610]]];
    var near = len ? [[[150, -1044], [640, -1110], [800, -160], [716, 1220]], [[144, -920], [600, -980], [766, -80], [640, 1250]], [[136, -800], [560, -820], [716, 0], [560, 1260]], [[122, -664], [470, -640], [640, 60], [476, 1190]]] : [[[150, -1044], [660, -1110], [800, -330], [726, 640]], [[144, -920], [620, -980], [770, -260], [700, 668]], [[136, -800], [580, -820], [716, -200], [640, 660]], [[122, -664], [500, -640], [640, -140], [566, 610]]];
    pan(G.hair, TG(far, s), { n: 1100, seed: 53, w: 3.3, shine: 0.3, band: [0.18, 0.52], t0: 0.3, t1: 0.75, clump: 60, jit: len ? 20 : 12 }); pan(G.hair, TG(near, s), { n: 900, seed: 54, w: 3.3, shine: 0.16, band: [0.16, 0.5], t0: 0.3, t1: 0.75, clump: 50, jit: len ? 20 : 12 });
    if (!len) pan(G.hair, TG([[[130, -770], [-110, -850], [-460, -660], [-610, -230]], [[124, -700], [-90, -740], [-400, -540], [-572, -170]], [[120, -652], [-40, -650], [-290, -470], [-486, -214]]], s), { n: 300, seed: 57, w: 3.3, shine: 0.28, band: [0.3, 0.75], clump: 14 });
    fly(G.hair, [[-590, -716], [-440, -920], [-230, -1026], [0, -1056], [236, -1026], [440, -920], [590, -716]], 60, 34, 12);
    art.path(G.hair, T(mirP([[150, -1044], [141, -900], [131, -770], [121, -664]], s)), { stroke: mix(K.k2, C.d, 0.35), "stroke-width": 5, opacity: 0.6, "stroke-linecap": "round" }, { z: hairZ });
    shade(G.hair, -330 * s, -800, 270, 110, C.h, 0.26, -30 * s);
  } else if (st === "tied" || st === "bun") {
    var loose = st === "bun", up2 = loose ? 0.05 : 0.015; rim(loose ? 1.03 : 0.99, up2, -10, hg);
    if (loose) {
      art.path(G.back, T([[-190, -1010], [-262, -1130], [-226, -1262], [-90, -1340], [80, -1336], [222, -1260], [266, -1130], [200, -1006]].map(function (p) { return [p[0], p[1], 0, 420]; })), { fill: C.b }, { closed: true });
      var z4 = function () { return 420; }, bc = mk("clipPath", { id: c.pid + "bun" }, c.defs), bg_ = mk("g", { "clip-path": "url(#" + c.pid + "bun)" }, G.back); art.path(G.back, T([[-190, -1010], [-262, -1130], [-226, -1262], [-90, -1340], [80, -1336], [222, -1260], [266, -1130], [200, -1006]].map(function (p) { return [p[0], p[1], 0, 420]; })), { fill: "none" }, { closed: true, also: [mk("path", {}, bc)] });
      [[[[-250, -1060], [-230, -1330], [90, -1400], [262, -1160]], [[-190, -1050], [-160, -1270], [70, -1330], [206, -1130]], [[-110, -1050], [-90, -1190], [50, -1240], [130, -1110]]], [[[264, -1100], [250, -1300], [40, -1370], [-170, -1290]], [[196, -1060], [190, -1200], [40, -1290], [-120, -1230]], [[120, -1040], [110, -1130], [20, -1190], [-60, -1160]]], [[[-160, -1016], [-40, -1090], [110, -1090], [220, -1030]], [[-120, -1000], [-20, -1050], [90, -1050], [180, -1000]]]].forEach(function (g_, j) { pan(bg_, TG(g_), { n: [330, 240, 130][j], seed: 61 + j, jit: 20, w: 3.6, fill: false, shine: [0.4, 0.26, 0.1][j], z: z4 }); });
      art.blob(bg_, 90, -1060, 230, 84, C.d, 0.55, 0, { z: 420 }); art.blob(bg_, 190, -1190, 90, 150, C.d, 0.4, 0, { z: 420 });
    } else { art.path(G.back, T(mirP([[250, 560], [400, 520], [545, 600], [590, 740], [520, 880], [380, 920], [260, 840]], 1).map(function (p) { return [p[0], p[1], 0, -200]; })), { fill: C.b }, { closed: true }); pan(G.back, TG([[[300, 560], [470, 480], [640, 660], [540, 860]], [[290, 640], [430, 580], [540, 700], [460, 850]], [[290, 730], [380, 690], [450, 760], [390, 860]]]), { n: 110, seed: 63, jit: 18, w: 3.8, fill: false, shine: 0.2, z: function () { return -200; } }); }
    var e1 = loose ? -1070 : -1030; pan(G.hair, sheet([[[-530, -410], [-616, -540], [-656, -630], [-630, -680]], [[-430, -540], [-540, -690], [-570, -800], [-496, -870]], [[-270, -612], [-370, -780], [-400, -920], [-310, -980]], [[-60, -636], [-130, -800], [-170, -960], [-60, e1]], [[140, -648], [130, -800], [120, -950], [110, e1 + 4]], [[300, -606], [380, -760], [410, -880], [330, -972]], [[446, -536], [550, -680], [576, -780], [508, -860]], [[534, -410], [618, -530], [656, -620], [630, -680]]], s, [[[-558, -244], [-584, -206], [-614, -164], [-644, -112]], [[-554, -290], [-598, -272], [-632, -240], [-658, -196]], [[-545, -346], [-604, -398], [-650, -402], [-665, -350]]]), { n: 1300, seed: 67, shine: 0.32, band: [0.3, 0.7], jit: loose ? 22 : 9, t1: 0.75, clump: loose ? 100 : 70 });
    fly(G.hair, [[-660, -200], [-650, -480], [-572, -720], [-436, -900], [-230, -1000], [0, loose ? -1064 : -1024], [236, -1000], [440, -900], [574, -720], [650, -480], [660, -200]], loose ? 130 : 60, loose ? 74 : 36, 12);
    [-1, 1].forEach(function (m) { pan(sideG(m), TG([[[-560, -214], [-572, -150], [-566, -90], [-556, -34]], [[-592, -216], [-600, -160], [-592, -110], [-572, -56]]], m < 0 ? 1 : -1), { n: 26, seed: 81 + m, fill: false, w: 2.4, jit: 20, t0: 0.1, t1: 0.6, ops: { d: 0.4, b: 0.42, l: 0.3, h: 0.16 } }); });
    if (loose) [[[-520, -430], [-640, -260], [-540, -20], [-618, 330]], [[-548, -330], [-600, -120], [-560, 120], [-590, 420]], [[524, -420], [640, -250], [560, 0], [628, 300]], [[-500, -470], [-430, -380], [-560, -200], [-586, -20]]].forEach(function (L_, j) { var q = L_.map(function (p, i2) { return [p[0] + (i2 === 3 ? 26 : 12), p[1] - 8]; }); pan(sideG(L_[0][0] < 0 ? -1 : 1), TG([L_, q]), { n: 16, seed: 70 + j, w: 3.4, jit: 15, fill: false, t0: 0.05, t1: 0.7, shine: 0.3 }); });
    else pan(G.hair, TG([[[-520, -420], [-500, -360], [-536, -300], [-560, -250]], [[-470, -500], [-450, -470], [-500, -400], [-540, -360]]]), { n: 14, seed: 77, fill: false, w: 2.4, jit: 20, ops: { d: 0.4, b: 0.4, l: 0.3, h: 0.2 } });
    shade(G.hair, -210, -850, 270, 100, C.h, 0.28, -14);
  } else if (st === "braids") {
    var rope = function (g, q, w, n, z, dim, thin) {
      var A = [], B_ = [], H_ = []; for (var i = 0; i < n; i++) { var t = (i + 0.5) / n, a = bz(q, t), b = bz(q, Math.min(1, t + 0.02)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, sd = i % 2 ? 1 : -1, ww = w * (thin ? lerp(0.42, 1, Math.min(1, t * 2.4)) : 1); var p = [a[0] - ty * sd * ww * 0.36 - tx * ww * 0.34, a[1] + tx * sd * ww * 0.36 - ty * ww * 0.34], e = [a[0] + ty * sd * ww * 0.16 + tx * ww * 0.42, a[1] - tx * sd * ww * 0.16 + ty * ww * 0.42], mid = [lerp(p[0], e[0], 0.5) - ty * sd * ww * 0.12, lerp(p[1], e[1], 0.5) + tx * sd * ww * 0.12]; (sd > 0 ? A : B_).push([p, mid, mid, e]); H_.push([[lerp(p[0], e[0], 0.15) - 2, lerp(p[1], e[1], 0.15) - 2], mid, mid, [lerp(p[0], e[0], 0.62), lerp(p[1], e[1], 0.62)]]); }
      art.strands(g, [q], { stroke: C.d, "stroke-width": f1(w * (thin ? 0.8 : 1.12)) }, { z: z }); art.strands(g, A, { stroke: mix(C.b, C.l, dim ? 0.05 : 0.2), "stroke-width": f1(w * 0.48) }, { z: z }); art.strands(g, B_, { stroke: mix(C.b, C.l, dim ? 0 : 0.08), "stroke-width": f1(w * 0.48) }, { z: z }); art.strands(g, H_, { stroke: C.h, "stroke-width": f1(w * 0.09), opacity: dim ? 0.16 : 0.42 }, { z: z });
    };
    rim(1.0, 0.0, -20, C.d); var nb = c.hi ? 1 : 0.7, w0 = 44;
    /* hanging behind the shoulders, then in front of them */
    [-1, 1].forEach(function (m) { for (var j = 0; j < 7; j++) { var x0 = m * (600 - j * 46), xe = m * (720 - j * 62), jt = Math.sin(j * 5.3 + m) * 26; rope(G.back, T([[x0 * 0.90, -230 + j * 14], [m * (735 - j * 30) + jt, 300], [m * (742 - j * 52) - jt, 820], [xe, 1420 + Math.sin(j * 2.1) * 60]]), w0, Math.round(44 * nb), function (x, y) { return y > 120 ? -60 : hairZ(x, y); }, j > 2 || m > 0); } });
    /* rows over the scalp: from the hairline to the crown */
    var hx = [-560, -548, -512, -452, -372, -282, -186, -88, 12, 112, 210, 304, 392, 468, 522, 552, 562], hy = [-150, -270, -386, -480, -552, -600, -628, -642, -645, -640, -624, -594, -546, -474, -380, -266, -150], N_ = hx.length;
    art.path(G.hair, T([[-568, -50]].concat(hx.map(function (x, j) { return [x, hy[j] - 10]; }), [[568, -50], [612, -80], [640, -200], [650, -330], [634, -520], [570, -712], [440, -876], [236, -974], [0, -1002], [-236, -974], [-440, -876], [-570, -712], [-634, -520], [-650, -330], [-640, -200], [-612, -80]])), { fill: C.d }, { closed: true, z: hairZ });
    for (var j = 1; j < N_ - 1; j++) { var a_ = (j / (N_ - 1) - 0.5) * 2, ex_ = a_ * 640, ey_ = -1000 + 760 * Math.pow(Math.abs(a_), 2.7); rope(G.hair, T([[hx[j], hy[j]], [lerp(hx[j], ex_, 0.42) + a_ * 40, lerp(hy[j], ey_, 0.36) - 20], [lerp(hx[j], ex_, 0.8) + a_ * 26, lerp(hy[j], ey_, 0.72) - 16], [ex_, ey_]]), 58 - 10 * Math.abs(a_), Math.round(17 * nb), hairZ, a_ > 0.5, 1); }
    shade(G.hair, -220, -850, 260, 100, C.h, 0.2, -14);
  }
}

/* the side and back of the head: seen only when the head is turned */
function sideHair(c, C, hg, before) {
  var art = c.art, Y = c.Y, st = c.P.style, g = mk("g", {}, c.G.hair), upw = /^(tied|bun|braids)$/.test(st), coil = st === "cap", rope = st === "braids", top = st === "thin" ? [[], []] : [[[-330, -880], [-450, -780]], [[-340, -930], [-490, -830]]];
  var IN = top[0].concat([[-540, -650], [-600, -520], [-606, -400], [-604, -280]], upw ? [[-598, -204], [-622, -140]] : [[-598, -190], [-592, -92]]); if (rope) IN = [[-300, -884], [-396, -786], [-478, -650], [-548, -486], [-578, -340], [-576, -220], [-566, -110]]; if (coil) IN = [[-90, -900], [-290, -840], [-450, -680], [-530, -530], [-556, -390], [-566, -270], [-570, -160], [-568, -70]]; var OUT = top[1].concat([[-600, -700], [-648, -540], [-664, -400], [-662, -280]], upw ? [[-656, -180], [-646, -84]] : [[-658, -180], [-650, -80]]); if (rope) OUT = [[-300, -950], [-470, -850], [-592, -700], [-648, -540], [-664, -380], [-660, -220], [-644, -60]]; if (coil) OUT = [[-120, -996], [-330, -930], [-490, -830], [-600, -700], [-648, -540], [-664, -400], [-662, -280], [-640, -60]]; if (rope) c.G.hair.appendChild(g); else c.G.hair.insertBefore(g, before || c.G.hair.firstChild);
  var KEYS = ["d", "b", "l", "h"], N_ = rope ? 0 : coil ? (c.hi ? 1700 : c.rough < 0.1 ? 40 : 420) : c.hi ? 620 : c.rough < 0.1 ? 24 : 130;
  [-1, 1].forEach(function (m) {
    var fill = mk("path", { fill: hg, filter: coil || rope ? null : c.blur(6) }, g), st_ = {}, r = RNG(m > 0 ? 5 : 6), S = []; KEYS.forEach(function (k) { st_[k] = mk("path", { fill: "none", stroke: C[k], "stroke-width": coil ? (c.hi ? 3.4 : 4.4) : (c.hi ? 2.9 : 4), opacity: { d: 0.6, b: 0.6, l: 0.5, h: 0.4 }[k], "stroke-linecap": "round" }, g); });
    for (var i = 0; i < N_; i++) { var u = r(), dark = m > 0 ? 0.52 : 0.34; S.push([r(), coil ? r() : r() * 0.62, 0.3 + r() * 0.5, u < dark ? "d" : u < dark + 0.24 ? "b" : u < 0.94 ? "l" : "h", r() * 6.28, r()]); }
    var RP = []; if (rope) for (i = 0; i < 9; i++) RP.push([["d", 50, 1], [mix(C.b, C.l, 0.16), 21, 1], [mix(C.b, C.l, 0.05), 21, 1], [C.h, 4, 0.36]].map(function (q, j) { return mk("path", { fill: "none", stroke: j ? q[0] : C.d, "stroke-width": q[1], "stroke-linecap": "round", opacity: q[2] }, g); }));
    art.custom(function (P) {
      var near = -m * P.sy > 0.03, on = near ? "" : "none"; g.style.display = Math.abs(P.sy) > 0.03 ? "" : "none"; fill.style.display = on; KEYS.forEach(function (k) { st_[k].style.display = on; }); RP.forEach(function (q) { q.forEach(function (e) { e.style.display = on; }); }); if (!near) return;
      var a = IN.map(function (p) { var x = -m * p[0]; return art.pr(x, Y(p[1]), hairZ(x, p[1]) * 0.9); }), b = OUT.map(function (p) { return art.pr(-m * p[0], Y(p[1]), "r"); }); fill.setAttribute("d", spl(a.map(function (p, i) { return i === a.length - 1 ? [p[0], p[1], 1] : p; }).concat(b.slice().reverse().map(function (p, i) { return i ? p : [p[0], p[1], 1]; })), true));
      function at(v, u) { v = clamp(v, 0, 1); var x = v * (a.length - 1), i = Math.min(a.length - 2, Math.floor(x)), f = x - i; return [lerp(lerp(a[i][0], a[i + 1][0], f), lerp(b[i][0], b[i + 1][0], f), u), lerp(lerp(a[i][1], a[i + 1][1], f), lerp(b[i][1], b[i + 1][1], f), u)]; }
      var D = { d: "", b: "", l: "", h: "" }; S.forEach(function (q) {
        if (coil) { var p = at(q[0], q[1]), R = 5 + 6 * q[2], ca = Math.cos(q[4]) * R, sa = Math.sin(q[4]) * R; D[q[3]] += "M" + pt(p) + "q" + f1(-sa) + "," + f1(ca) + " " + f1(ca * 1.3) + "," + f1(sa * 1.3); return; }
        var p0 = at(q[0], q[1]), p1 = at(q[0] + 0.03 + 0.05 * q[5], Math.min(1.01, q[1] + q[2])); D[q[3]] += "M" + pt(p0) + "Q" + f1((p0[0] + p1[0]) / 2) + "," + f1((p0[1] + p1[1]) / 2 - 7) + " " + pt(p1); });
      KEYS.forEach(function (k) { st_[k].setAttribute("d", D[k] || "M0,0"); });
      RP.forEach(function (q, i) {
        var v = 0.05 + 0.90 * i / 8, G_ = [at(v, 0), at(v - 0.03, 0.34), at(v, 0.7), at(v + 0.05, 1)], n = 11, A = "", B_ = "", H_ = "", w = 44; q[0].setAttribute("d", "M" + pt(G_[0]) + "C" + pt(G_[1]) + " " + pt(G_[2]) + " " + pt(G_[3]));
        for (var j = 0; j < n; j++) { var t = (j + 0.5) / n, e = bz(G_, t), f = bz(G_, Math.min(1, t + 0.02)), l = Math.hypot(f[0] - e[0], f[1] - e[1]) || 1, tx = (f[0] - e[0]) / l, ty = (f[1] - e[1]) / l, sd = j % 2 ? 1 : -1, sc = Math.hypot(G_[3][0] - G_[0][0], G_[3][1] - G_[0][1]) / n / 17, s0 = [e[0] - ty * sd * w * 0.34 - tx * w * 0.3 * sc, e[1] + tx * sd * w * 0.34 - ty * w * 0.3 * sc], s1 = [e[0] + ty * sd * w * 0.14 + tx * w * 0.36 * sc, e[1] - tx * sd * w * 0.14 + ty * w * 0.36 * sc], d_ = "M" + pt(s0) + "L" + pt(s1); if (sd > 0) A += d_; else B_ += d_; H_ += "M" + f1(lerp(s0[0], s1[0], 0.2) - 2) + "," + f1(lerp(s0[1], s1[1], 0.2) - 3) + "L" + f1(lerp(s0[0], s1[0], 0.6) - 2) + "," + f1(lerp(s0[1], s1[1], 0.6) - 3); }
        q[1].setAttribute("d", A); q[2].setAttribute("d", B_); q[3].setAttribute("d", H_);
      });
    });
  });
}
function drawBeard(c) {
  var P = c.P, C = P.hair, G = c.G, art = c.art, k = c.rough, F = c.F, My = c.My, Mw = c.Mw, NY = c.NY, HL = 74 * P.mouth.ll, g = mk("g", {}, G.feat), r = RNG(91), i, zb = function (x, y) { return surfZ(x, y) + 16; };
  if (P.beard === "moustache") {
    [-1, 1].forEach(function (m) {
      var g1 = [[[-14, NY + 30], [110, NY + 22], [214, My - 66], [284, My + 18]], [[-16, NY + 60], [96, NY + 62], [196, My - 40], [268, My + 40]], [[-18, My - 34], [80, My - 30], [168, My - 14], [232, My + 48]]];
      panel(art, g, mirG(g1, m), { n: 420 * k, c: C, w: c.hi ? 4.2 : 6, seed: 92 + m, jit: 15, op: 0.92, t0: 0.5, t1: 0.5, shine: 0.22, e: 1, z: zb });
      panel(art, g, mirG([[[10, NY + 34], [40, NY + 60], [58, My - 40], [66, My - 16]], [[90, NY + 30], [130, NY + 56], [150, My - 40], [162, My - 6]], [[160, NY + 44], [206, NY + 80], [230, My - 20], [240, My + 26]]], m), { n: 150 * k, c: C, w: c.hi ? 3.6 : 5, seed: 94 + m, jit: 16, fill: false, t0: 0.5, t1: 0.6, shine: 0.3, e: 1, z: zb });
    });
    art.blob(g, 110, My - 20, 160, 30, C.d, 0.4, 0, { e: 1 });
    return;
  }
  var short = P.beard === "short", top = function (a) { return tab([0, 60, 130, Mw - 30, Mw + 34, 330, 430, 500, 545, 590], [My + HL + 44, My + HL + 36, My + HL + 30, My + HL + 6, My + 8, 455 * F.fl, 380 * F.fl, 260, 120, -60], a); }, seg = { d: [], b: [], l: [] }, n = (short ? 8200 : 2600) * (c.hi ? 1 : c.rough < 0.1 ? 0.05 : 0.34);
  var jaw = function (a) { return tab([0, 116, 222, 330, 410, 474, 524, 560, 590], [946, 924, 860, 752, 640, 520, 392, 240, 60], a / 1) * F.fl; };
  if (short) {
    var g0 = mk("g", { "clip-path": "url(#" + c.pid + "face)" }), bt = c.hi ? 1 : 1.45, gr = mix(C.b, c.K.k1, 0.34); g.insertBefore(g0, g.firstChild);
    if (c.hi) {
      var XS = [590, 560, 520, 470, 400, 320, 250, 200, 130, 60, 0], up_ = XS.map(function (a) { return [a * F.jw, top(a) + 34]; }), dn_ = XS.map(function (a) { return [a * F.jw, jaw(a) - 6]; }), P1 = up_.concat(up_.slice(0, -1).reverse().map(function (p) { return [-p[0], p[1]]; })), P2 = dn_.concat(dn_.slice(0, -1).reverse().map(function (p) { return [-p[0], p[1]]; }));
      art.path(g0, P1.concat(P2.reverse()), { fill: gr, opacity: 0.62, filter: c.blur(22) }, { closed: true, e: 1, face: 1 });
      art.path(g0, [[-Mw - 26, My - 6], [-150, NY + 62], [-60, NY + 44], [0, NY + 58], [60, NY + 44], [150, NY + 62], [Mw + 26, My - 6], [130, My - 44], [0, My - 34], [-130, My - 44]], { fill: gr, opacity: 0.55, filter: c.blur(12) }, { closed: true, e: 1 });
    } else { art.blob(g0, 0, My + 240, 270, 150, C.b, 0.46 * bt, 0, { e: 1 }); [-1, 1].forEach(function (m) { art.blob(g0, m * 330, My + 90, 110, 210, C.b, 0.34 * bt, m * 34, { e: 1 }); art.blob(g0, m * 490, 330, 50, 240, C.b, 0.26 * bt, m * 14, { e: 1 }); art.blob(g0, m * 110, lerp(NY, My, 0.55), 120, 26, C.b, 0.3 * bt, m * 10, { e: 1 }); }); }
  }
  for (i = 0; i < n; i++) {
    var x = (r() * 2 - 1) * 590 * F.jw, a = Math.abs(x), y0 = top(a), y1 = jaw(a / F.jw) - 8, y; if (y1 <= y0) continue; y = y0 - (short ? 12 : 0) + r() * (y1 - y0 + (short ? 12 : 0)); var fr_ = short ? lerp(54, 150, smooth((a - 240) / 200)) : 46, edge = clamp((y - y0 + 12) / fr_, 0, 1); if (r() > (short ? 0.10 + 0.90 * Math.pow(edge, 0.8) : 0.18 + 0.82 * edge)) continue;
    var L = short ? (9 + r() * 15) * lerp(0.7, 1.15, edge) : 7 + r() * 8, an = (x / 590) * 0.75 + (r() - 0.5) * 0.7, u = r(), key = short ? (u < 0.44 ? "d" : u < 0.8 ? "b" : "l") : (u < 0.35 ? "d" : u < 0.6 ? "b" : "l"), dx = Math.sin(an) * L, dy = Math.cos(an) * L;
    seg[key].push([[x, y], [x + dx * 0.3, y + dy * 0.3], [x + dx * 0.7 + 1, y + dy * 0.7], [x + dx, y + dy]]);
  }
  /* moustache: from the middle outward and down, thin over the groove and at the ends */
  for (i = 0; i < n * (short ? 0.24 : 0.16); i++) { x = (r() * 2 - 1) * (Mw + 24); a = Math.abs(x) / (Mw + 24); var yu = lerp(NY + 40, My - 34, Math.pow(a, 1.5)), yd = lerp(My - 46 * P.mouth.ul, My + 8, Math.pow(a, 2.2)), v_ = r(); y = lerp(yu, yd, v_); if (r() > (0.35 + 0.65 * smooth(Math.abs(x) / 34)) * (0.3 + 0.7 * smooth(v_ / 0.35)) * (1 - 0.6 * smooth((a - 0.82) / 0.18))) continue; an = (x > 0 ? 1 : -1) * (0.22 + 0.85 * a) + (r() - 0.5) * 0.36; L = short ? 13 + r() * 16 : 8 + r() * 7; dx = Math.sin(an) * L; dy = Math.cos(an) * L; u = r(); seg[u < 0.46 ? "d" : u < 0.84 ? "b" : "l"].push([[x, y], [x + dx * 0.3, y + dy * 0.3], [x + dx * 0.7, y + dy * 0.7], [x + dx, y + dy]]); }
  ["d", "b", "l"].forEach(function (key) { art.strands(g, seg[key], { stroke: C[key], "stroke-width": short ? (c.hi ? 2.5 : 3.6) : (c.hi ? 3 : 4.4), opacity: short ? { d: 0.6, b: 0.6, l: 0.5 }[key] : { d: 0.42, b: 0.4, l: 0.55 }[key] }, { e: 1, z: zb, face: 1 }); });
}

function drawGlasses(c, kind) {
  var art = c.art, G = c.G.glass, up = kind === "up", round = kind === "round", col = round ? "#2B2523" : up ? "#3C4148" : "#7B8087", w = round ? 20 : up ? 13 : 8, i;
  [-1, 1].forEach(function (sd) {
    var cx = sd * (round ? 262 : 268), cy = up ? -742 : 20, rx = round ? 186 : 204, ry = up ? 92 : round ? 178 : 146, P = [], z = up ? 660 : 850, n = 24, e = round ? 2 : 2.9;
    for (i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a); P.push([cx + rx * sgn(ca) * Math.pow(Math.abs(ca), 2 / e), cy + ry * sgn(sa) * Math.pow(Math.abs(sa), 2 / e) + (up ? 0 : sgn(sa) > 0 ? 8 : 0), 0, z - 90 * Math.pow(Math.max(0, ca * sd), 2)]); }
    art.path(G, P, { fill: "#DDE8F0", "fill-opacity": up ? 0.26 : 0.07 }, { closed: true });
    if (!up) art.path(G, [[cx - rx * 0.52, cy - ry * 0.66, 0, z], [cx - rx * 0.16, cy - ry * 0.72, 0, z], [cx - rx * 0.56, cy + ry * 0.36, 0, z], [cx - rx * 0.72, cy + ry * 0.06, 0, z]], { fill: "#fff", "fill-opacity": 0.09 }, { closed: true });
    if (c.hi && !up) art.path(G, P.map(function (p) { return [p[0] + 5, p[1] + 15, 0, p[3]]; }), { stroke: c.K.k0, "stroke-width": w, opacity: 0.2, filter: c.blur(6) }, { closed: true });
    art.path(G, P, { stroke: col, "stroke-width": w }, { closed: true }); art.path(G, P.slice(12, 20), { stroke: "#fff", "stroke-width": w * 0.24, opacity: round ? 0.34 : 0.7, "stroke-linecap": "round" }, {});
    var X0 = cx + sd * rx * 0.985; art.path(G, up ? [[X0, cy, 0, 560], [X0 + sd * 60, cy + 40, 0, 380], [sd * 640, cy + 210, 0, 60]] : [[X0, cy - 32, 0, 760], [X0 + sd * 40, cy - 34, 0, 560], [sd * 592, cy - 26, 0, 30]], { stroke: col, "stroke-width": w * 0.95, "stroke-linecap": "round" }, {});
  });
  var y = up ? -768 : round ? -22 : -24, bx = round ? 78 : 66; art.path(G, [[-bx, y + 10, 0, up ? 690 : 900], [0, y - 14, 0, up ? 700 : 930], [bx, y + 10, 0, up ? 690 : 900]], { stroke: col, "stroke-width": w * 0.95, "stroke-linecap": "round" }, {});
}
/* ==========================================================================
   Neck and clothes. They do not turn with the head.
   ========================================================================== */
function drawNeck(c) {
  var G = c.G.neck, K = c.K, P = c.P, F = c.F, nk = P.neck, FM = c.FM, art = c.art, L = c.L, dy = (FM ? -46 : 0) + (F.fl - 1) * 700, a;
  function q(p) { return p.map(function (v) { var x = v[0], y = v[1]; return [y < 1130 ? x * nk : sgn(x) * (Math.abs(x) * (FM ? 0.9 : 1) + (nk - 1) * 120), y + (y > 640 ? dy : 0), v[2]]; }); }
  c.neckPts = q;
  var half = [[374, 520], [376, 760], [374, 960], [398, 1090], [486, 1204], [700, 1330], [900, 1460], [1000, 1700], [1000, 2400]];
  var fill = c.grad("linearGradient", "neck", { x1: -500, y1: 0, x2: 560, y2: 0 }, [[0, mix(K.k3, K.k2, 0.45)], [0.3, K.k3], [0.62, mix(K.k3, K.k2, 0.6)], [1, mix(K.k2, K.k1, 0.45)]]);
  var d = spl(q(half.slice().reverse().map(function (p) { return [-p[0], p[1]]; }).concat(half)), false) + "Z", cl = mk("clipPath", { id: c.pid + "nkc" }, c.defs); mk("path", { d: d }, cl); mk("path", { d: d, fill: fill }, G);
  var g = mk("g", { "clip-path": "url(#" + c.pid + "nkc)" }, G);
  function B(cx, cy, rx, ry, col, op, rot) { mk("ellipse", { cx: cx * nk, cy: cy + dy, rx: rx, ry: ry, fill: art.soft(col), opacity: op, transform: rot ? "rotate(" + rot + " " + f1(cx * nk) + " " + f1(cy + dy) + ")" : null }, g); }
  /* the jaw throws a shadow on the neck */
  if (c.hi) mk("path", { d: spl(q([[-520, 560], [-430, 800], [-330, 960], [-170, 1064], [20, 1096], [230, 1078], [400, 990], [480, 820], [560, 560]])) + "Z", fill: K.k1, opacity: 0.62, filter: c.blur(22) }, g); else { B(0, 900, 560, 210, K.k1, 0.9); B(40, 960, 420, 150, K.k1, 0.45); }
  B(420, 1040, 150, 330, K.k1, 0.5); B(-420, 1040, 110, 300, K.k1, 0.3);
  B(-120, 1130, 110, 180, K.k4, 0.28, 14);
  function ln(p, w, op, col) { mk("path", { d: spl(q(p)), fill: "none", stroke: col || K.ln, "stroke-width": w, "stroke-linecap": "round", opacity: op, filter: null }, g); }
  ln([[-330, 940], [-240, 1090], [-120, 1226], [-60, 1272]], 26, 0.10, K.k1); ln([[330, 940], [250, 1090], [130, 1226], [66, 1272]], 34, 0.18, K.k1); ln([[338, 950], [256, 1096], [134, 1230], [70, 1276]], 4, 0.28);
  ln([[-338, 960], [-250, 1100], [-126, 1232], [-66, 1276]], 3.4, 0.2);
  ln([[-52, 1262], [-24, 1300], [24, 1300], [52, 1262]], 5, 0.3); B(0, 1284, 62, 34, K.k1, 0.42);
  ln([[-90, 1312], [-300, 1330], [-620, 1322], [-860, 1350]], 5, 0.22); ln([[90, 1312], [300, 1330], [620, 1322], [860, 1350]], 5, 0.3); B(-400, 1296, 280, 30, K.k5, 0.22, 2); B(400, 1296, 280, 30, K.k5, 0.12, -2);
  if (!FM) { B(-10, 1052, 56, 58, K.k4, 0.4); B(46, 1070, 40, 66, K.k1, 0.3); }
  a = L.neck || 0; if (a > 0.2) { ln([[-300, 1010], [-150, 1044], [20, 1052], [200, 1036], [330, 1004]], 4, 0.4 * a); ln([[-340, 1112], [-180, 1150], [10, 1158], [210, 1140], [350, 1106]], 4, 0.34 * a); if (a > 0.6) { ln([[-100, 930], [-88, 1060], [-66, 1180]], 5, 0.28 * a); ln([[110, 930], [98, 1060], [74, 1180]], 6, 0.36 * a); } }
}

function drawWear(c, kind) {
  var G = c.G.wear, P = c.P, FM = c.FM, hi = c.hi, nk = P.neck, q = c.neckPts, D = c.defs, pid = c.pid, art = c.art, r = RNG(123), i;
  function sh(p, closed) { return spl(q(p), closed); }
  function path(p, at, closed, g) { return mk("path", assign({ d: sh(p, closed), fill: "none" }, at), g || G); }
  function mir(p) { return p.map(function (v) { return [-v[0], v[1], v[2]]; }); }
  function lin(id, st, at) { return c.grad("linearGradient", id, at || { x1: -1500, y1: 1200, x2: 1500, y2: 1900 }, st); }
  function tones(id, col) { return lin(id, [[0, mix(col, "#FFFFFF", 0.13)], [0.42, col], [1, mix(col, "#0E1620", 0.22)]]); }
  function seam(p, col, w, op, dash, g) { path(p, { stroke: col, "stroke-width": w || 4, opacity: op == null ? 0.6 : op, "stroke-linecap": "round", "stroke-dasharray": dash || null }, false, g); }
  function fold(p, col, w, op, g) { if (hi) mk("path", { d: sh(p), fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", opacity: op, filter: "url(#" + pid + "f12)" }, g || G); else mk("path", { d: sh(p), fill: "none", stroke: col, "stroke-width": w * 0.7, "stroke-linecap": "round", opacity: op * 0.45 }, g || G); }
  function button(x, y, R, col) { var g = mk("g", { transform: "translate(" + x + "," + y + ")" }, G); mk("circle", { cx: 3, cy: 6, r: R, fill: "#0E1620", opacity: 0.18 }, g); mk("circle", { r: R, fill: col, stroke: mix(col, "#0E1620", 0.35), "stroke-width": 2.5 }, g); mk("circle", { r: R * 0.62, fill: "none", stroke: mix(col, "#0E1620", 0.25), "stroke-width": 1.6 }, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) { mk("circle", { cx: p[0] * R * 0.22, cy: p[1] * R * 0.22, r: R * 0.09, fill: mix(col, "#0E1620", 0.65) }, g); }); }
  /* body: from the neck over the shoulder. ny: how far out the neckline starts */
  function body(col, id, inner) {
    var o = [[1950, 2500], [1880, 2050], [1770, 1760], [1560, 1566], [1230, 1436], [880, 1336], [600, 1240], [inner[0], inner[1]]], left = o.map(function (p) { return [-p[0], p[1]]; }), nl = inner[2];
    var pts = left.concat(nl, o.slice().reverse()), d = sh(pts) + "Z", cl = mk("clipPath", { id: pid + "w" + id }, D); mk("path", { d: d }, cl);
    if (hi) mk("path", { d: d, fill: "#000", opacity: 0.16, transform: "translate(0,-10)", filter: "url(#" + pid + "f12)", "clip-path": "url(#" + pid + "nkc)" }, G);
    mk("path", { d: d, fill: col }, G); var g = mk("g", { "clip-path": "url(#" + pid + "w" + id + ")" }, G);
    return g;
  }
  var rs = RNG(P.age * 77 + P.neck * 1000 + kind.length * 31);
  function wedge(g, p, w, col, op) {                                             /* a fold: widest in the first third, thin at the end */
    var q_ = q(p), A = [], C_ = []; for (var i = 0; i <= 14; i++) { var t = i / 14, e = bz(q_, t), f = bz(q_, Math.min(1, t + 0.02)), l = Math.hypot(f[0] - e[0], f[1] - e[1]) || 1, ww = w * 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + 0.92 * Math.pow(t, 0.7))), 0.9), nx = -(f[1] - e[1]) / l * ww, ny = (f[0] - e[0]) / l * ww; A.push([e[0] + nx, e[1] + ny]); C_.push([e[0] - nx, e[1] - ny]); }
    mk("path", { d: poly(A.concat(C_.reverse()), true), fill: col, opacity: hi ? op : op * 0.6, filter: hi ? "url(#" + pid + "f12)" : null }, g || G);
  }
  function drape(g, dk, lt) {
    [[-1, 0.7], [1, 1]].forEach(function (v) {
      var m = v[0], a = v[1] * (0.85 + rs() * 0.4), jx = (rs() - 0.5) * 120, jy = (rs() - 0.5) * 70, X = function (p) { return p.map(function (w, i) { return [m * (w[0] + jx * (i / 3)), w[1] + jy * (i / 3)]; }); }, sm = [[m * 1216, 1430], [m * 1150, 1560], [m * 1104, 1720], [m * 1090, 1960], [m * 1100, 2300]];
      wedge(g, [[m * 1290, 1450], [m * 1200, 1640], [m * 1150, 1860], [m * 1150, 2300]], 150, dk, 0.20 * a); seam(sm, dk, 3.6, 0.42 * v[1], null, g);
      wedge(g, X([[1090, 1900], [960, 1800], [820, 1730], [640, 1700]]), 58, dk, 0.26 * a); wedge(g, X([[1080, 1850], [950, 1752], [810, 1690], [650, 1668]]), 34, lt, 0.12);
      wedge(g, X([[1100, 1760], [1010, 1640], [930, 1560], [800, 1480]]), 40, dk, 0.20 * a);
      wedge(g, X([[1240, 1560], [1380, 1640], [1500, 1760], [1590, 1960]]), 62, dk, 0.24 * a); wedge(g, X([[1190, 1700], [1330, 1800], [1420, 1950], [1470, 2160]]), 56, dk, 0.22 * a); wedge(g, X([[1262, 1532], [1400, 1604], [1520, 1716], [1620, 1900]]), 36, lt, 0.13);
      wedge(g, X([[640, 1300], [720, 1400], [742, 1520], [720, 1700]]), 40, dk, 0.13 * a);
    });
    mk("ellipse", { cx: 1300, cy: 2000, rx: 900, ry: 800, fill: art.soft(dk), opacity: 0.34 }, g); mk("ellipse", { cx: -900, cy: 1540, rx: 640, ry: 260, fill: art.soft(lt), opacity: 0.26 }, g); mk("ellipse", { cx: 60, cy: 1330, rx: 620, ry: 190, fill: art.soft(dk), opacity: 0.22 }, g);
  }
  function weave(g, col, kind_) {                                                /* fabric: fine twill or knit, only in the portrait */
    if (!hi) return; var id = pid + "wv" + (UID++), pa = mk("pattern", { id: id, patternUnits: "userSpaceOnUse", width: kind_ === "knit" ? 26 : 12, height: kind_ === "knit" ? 22 : 12, patternTransform: kind_ === "knit" ? "rotate(-3)" : "rotate(12)" }, D);
    if (kind_ === "knit") mk("path", { d: "M3,2 L13,14 L23,2 M3,13 L13,25 L23,13", fill: "none", stroke: col, "stroke-width": 3.4, opacity: 0.34, "stroke-linejoin": "round" }, pa); else mk("path", { d: "M0,12 L12,0", stroke: col, "stroke-width": 2, opacity: 0.28 }, pa);
    mk("rect", { x: -2100, y: 900, width: 4200, height: 1800, fill: "url(#" + id + ")" }, g);
  }
  function tee(col, y) { var g = body(tones("tee", col), "tee", [410, 1140, [[-300, y - 90], [-150, y - 14], [0, y], [150, y - 14], [300, y - 90]]]); seam([[-404, 1150], [-300, y - 88], [-150, y - 12], [0, y + 2], [150, y - 12], [300, y - 88], [404, 1150]], mix(col, "#0E1620", 0.3), 4, 0.6); seam([[-430, 1166], [-316, y - 48], [-156, y + 30], [0, y + 44], [156, y + 30], [316, y - 48], [430, 1166]], mix(col, "#0E1620", 0.25), 3, 0.5); return g; }
  function collar(col, open, dk) {                                               /* shirt collar: open or closed around a tie */
    var A = open ? [[-398, 1078, 1], [-478, 1176], [-566, 1262], [-470, 1440], [-336, 1606, 1], [-214, 1500], [-146, 1408, 1], [-250, 1290], [-350, 1170]] : [[-386, 1070, 1], [-470, 1166], [-540, 1250], [-440, 1430], [-306, 1586, 1], [-176, 1470], [-44, 1352, 1], [-190, 1268], [-330, 1160]];
    [1, -1].forEach(function (m) {
      var p = A.map(function (v) { return [v[0] * m, v[1], v[2]]; }), f = m > 0 ? mix(col, "#FFFFFF", 0.35) : mix(col, "#0E1620", 0.06);
      if (hi) path(p.map(function (v) { return [v[0] + 8, v[1] + 20, v[2]]; }), { fill: "#0E1620", opacity: 0.28, filter: "url(#" + pid + "f12)" }, true);
      path(p, { fill: f, stroke: dk, "stroke-width": 3.4, "stroke-linejoin": "round" }, true);
      seam(p.slice(2, 7).map(function (v, j) { return [v[0] + m * [24, 24, 6, -14, -24][j], v[1] + [-6, -14, -34, -26, -14][j]]; }), dk, 2.2, 0.55, hi ? "9 7" : null);
    });
  }
  var ink = "#0E1620";
  if (kind === "gown") {
    var cg = "#CFDDE7", g = body(tones("gn", cg), "gn", [450, 1150, [[-370, 1300], [-210, 1420], [0, 1462], [210, 1420], [370, 1300]]]);
    var id = pid + "gd", pa = mk("pattern", { id: id, patternUnits: "userSpaceOnUse", width: 120, height: 120, patternTransform: "rotate(8)" }, D); mk("path", { d: "M30,30 l12,-12 l12,12 l-12,12 Z M90,90 l12,-12 l12,12 l-12,12 Z", fill: "#7F9FB8", opacity: 0.55 }, pa); mk("rect", { x: -2100, y: 900, width: 4200, height: 1800, fill: "url(#" + id + ")" }, g); drape(g, "#54708A", "#FFFFFF");
    seam([[-450, 1150], [-370, 1300], [-210, 1420], [0, 1462], [210, 1420], [370, 1300], [450, 1150]], "#7F9FB8", 30, 0.55); seam([[-450, 1150], [-370, 1300], [-210, 1420], [0, 1462], [210, 1420], [370, 1300], [450, 1150]], "#54708A", 4, 0.8);
  } else if (kind === "shirt-check" || kind === "workshirt" || kind === "tie") {
    var chk = kind === "shirt-check", tie = kind === "tie", col = chk ? "#C7D4DE" : tie ? "#EFF0EE" : "#64757C", dk = chk ? "#6E879C" : tie ? "#9FA9B2" : "#33434B";
    if (!tie) { var tg = tee("#EDEDEA", 1356); drape(tg, "#8A99A8", "#FFFFFF"); }
    var gb = body(tones("sh", col), "sh", tie ? [420, 1130, [[-200, 1300], [0, 1340], [200, 1300]]] : [440, 1140, [[-350, 1230], [-150, 1420], [-10, 1690, 1], [150, 1420], [350, 1230]]]);
    if (chk) { var ic = pid + "ck", pc = mk("pattern", { id: ic, patternUnits: "userSpaceOnUse", width: 168, height: 168, patternTransform: "rotate(3)" }, D); [["M42,0V168", 26, "#7F99AE", 0.55], ["M0,42H168", 26, "#7F99AE", 0.45], ["M112,0V168", 8, "#3B5B7C", 0.6], ["M0,112H168", 8, "#3B5B7C", 0.5], ["M140,0V168", 6, "#FFFFFF", 0.7], ["M0,140H168", 6, "#FFFFFF", 0.7]].forEach(function (v) { mk("path", { d: v[0], stroke: v[2], "stroke-width": v[1], opacity: v[3] }, pc); }); mk("rect", { x: -2100, y: 900, width: 4200, height: 1800, fill: "url(#" + ic + ")" }, gb); } else weave(gb, dk);
    drape(gb, mix(col, ink, 0.6), "#FFFFFF");
    if (!tie) { seam([[-6, 1690], [0, 2000], [0, 2400]], dk, 4, 0.8, null, gb); seam([[72, 1600], [78, 2000], [78, 2400]], dk, 2.6, 0.6, hi ? "10 8" : null, gb); button(38, 1800, 21, chk ? "#F4F2EC" : "#3E4C52"); button(40, 2060, 21, chk ? "#F4F2EC" : "#3E4C52"); }
    if (tie) {
      var vest = "#566B80", gv = mk("g", {}, G), dV = "M" + sh([[-1190, 1440], [-1290, 1700], [-1250, 2050], [-1280, 2500]]).slice(1), p2 = [[-1180, 1418], [-900, 1336], [-640, 1262], [-420, 1500], [-190, 1790], [0, 2010, 1], [190, 1790], [420, 1500], [640, 1262], [900, 1336], [1180, 1418], [1300, 1700], [1290, 2100], [1330, 2500], [-1330, 2500], [-1290, 2100], [-1300, 1700]];
      var tc = "#1D3557"; path([[-62, 1400, 1], [62, 1400, 1], [120, 1700], [150, 2100], [150, 2500, 1], [-150, 2500, 1], [-150, 2100], [-118, 1700]], { fill: tones("ti", tc), stroke: "#0F2036", "stroke-width": 3 }, true);
      if (hi) for (i = 0; i < 9; i++) seam([[-150, 1540 + i * 120], [150, 1450 + i * 120]], "#4B6A8F", 9, 0.5);
      fold([[20, 1430], [44, 1600], [40, 1800]], "#0A1524", 26, 0.5);
      var gc = mk("clipPath", { id: pid + "vsc" }, D); mk("path", { d: sh(p2, true) }, gc); mk("path", { d: sh(p2, true), fill: tones("vs", vest) }, G); var vg = mk("g", { "clip-path": "url(#" + pid + "vsc)" }, G); weave(vg, "#33475B", "knit"); drape(vg, "#22303F", "#C9D6E2");
      seam([[-640, 1262], [-420, 1500], [-190, 1790], [0, 2010], [190, 1790], [420, 1500], [640, 1262]], "#3E5267", 40, 0.9); seam([[-640, 1262], [-420, 1500], [-190, 1790], [0, 2010], [190, 1790], [420, 1500], [640, 1262]], "#22303F", 4, 0.7); seam([[-1186, 1420], [-1290, 1700], [-1262, 2050], [-1290, 2500]], "#3E5267", 40, 0.9); seam([[1186, 1420], [1290, 1700], [1262, 2050], [1290, 2500]], "#3E5267", 40, 0.9);
      path([[-92, 1318, 1], [92, 1318, 1], [58, 1440, 1], [-58, 1440, 1]], { fill: "#23406A", stroke: "#0F2036", "stroke-width": 3, "stroke-linejoin": "round" }, true); seam([[-70, 1330], [-20, 1400], [-34, 1432]], "#4B6A8F", 6, 0.6);
    }
    collar(col, !tie, dk);
    if (chk) { [1, -1].forEach(function (m) { seam([[-m * 520, 1262], [-m * 430, 1410], [-m * 330, 1540]], "#7F99AE", 24, 0.4); seam([[-m * 430, 1200], [-m * 330, 1330], [-m * 240, 1450]], "#3B5B7C", 7, 0.5); }); }
    if (kind === "workshirt") { [-1, 1].forEach(function (m) { seam([[m * 560, 1840], [m * 1010, 1810]], dk, 4, 0.7); seam([[m * 560, 1860], [m * 580, 2060], [m * 800, 2100], [m * 1010, 2030], [m * 1012, 1826]], dk, 3, 0.55, hi ? "10 8" : null); }); }
  } else if (kind === "apron") {
    var ga = body(tones("po", "#55616C"), "po", [430, 1140, [[-300, 1290], [-120, 1390], [0, 1560, 1], [120, 1390], [300, 1290]]]); weave(ga, "#2C3640"); drape(ga, "#1E2730", "#C9D3DC"); collar("#5B6772", true, "#2C3640");
    [-1, 1].forEach(function (m) { path([[m * 470, 1180], [m * 540, 1220], [m * 620, 1470], [m * 660, 1700, 1], [m * 570, 1712, 1], [m * 530, 1490], [m * 440, 1230]], { fill: m < 0 ? "#2A3E5A" : "#1D2E47", stroke: "#101D30", "stroke-width": 3 }, true); });
    var ap = [[-800, 2500], [-770, 2000], [-720, 1700, 1], [0, 1722], [720, 1700, 1], [770, 2000], [800, 2500]]; path(ap, { fill: tones("ap", "#24364F"), stroke: "#101D30", "stroke-width": 3.4 }, true); seam([[-706, 1738], [0, 1760], [706, 1738]], "#8FA3B8", 3, 0.7, hi ? "12 9" : null); fold([[-300, 1760], [-330, 2000], [-300, 2400]], "#0C1626", 40, 0.45); fold([[260, 1760], [300, 2000], [280, 2400]], "#0C1626", 50, 0.5);
  } else if (kind === "blazer" || kind === "blazer-m") {
    var man = kind === "blazer-m", jc = man ? "#4B535D" : "#3F566E";
    if (man) { var gs_ = body(tones("bs", "#E4E9ED"), "bs", [440, 1140, [[-350, 1230], [-150, 1420], [-10, 1660, 1], [150, 1420], [350, 1230]]]); drape(gs_, "#7F8E9C", "#FFFFFF"); seam([[-6, 1660], [0, 2000], [0, 2400]], "#8A99A8", 4, 0.8, null, gs_); collar("#EDF1F4", true, "#8A99A8"); }
    var gw = man ? null : body(tones("bl", "#F0EBE1"), "bl", [450, 1160, [[-390, 1262], [-260, 1400], [-90, 1560], [0, 1650, 1], [90, 1560], [260, 1400], [390, 1262]]]); if (!man) { drape(gw, "#9B9180", "#FFFFFF"); fold([[-120, 1600], [-90, 1900], [-140, 2200]], "#9B9180", 30, 0.5); fold([[90, 1600], [110, 1900], [70, 2200]], "#9B9180", 34, 0.5); seam([[-450, 1160], [-390, 1262], [-260, 1400], [-90, 1560], [0, 1650], [90, 1560], [260, 1400], [390, 1262], [450, 1160]], "#C9BFAE", 5, 0.9); }
    [1, -1].forEach(function (m) {
      var cj = jc, p = [[-m * 540, 1196], [-m * 900, 1336], [-m * 1250, 1436], [-m * 1580, 1570], [-m * 1790, 1770], [-m * 1900, 2060], [-m * 1960, 2500, 1], [-m * 30, 2500, 1], [-m * 130, 2180], [-m * 330, 1720], [-m * 500, 1400]], d = sh(p, true), cl = mk("clipPath", { id: pid + "bz" + (m > 0 ? 1 : 2) }, D); mk("path", { d: d }, cl); mk("path", { d: d, fill: tones("bj" + (m > 0 ? 1 : 2), m > 0 ? cj : mix(cj, ink, 0.12)) }, G); var gj = mk("g", { "clip-path": "url(#" + pid + "bz" + (m > 0 ? 1 : 2) + ")" }, G); weave(gj, "#22303F"); drape(gj, "#16202C", "#B9C9D8");
      if (hi) path([[-m * 500, 1190], [-m * 780, 1500], [-m * 640, 1760], [-m * 120, 2290], [-m * 330, 1720], [-m * 480, 1420]], { fill: ink, opacity: 0.3, filter: "url(#" + pid + "f12)" }, true);
      path([[-m * 486, 1150, 1], [-m * 640, 1270], [-m * 800, 1420], [-m * 880, 1590, 1], [-m * 700, 1586, 1], [-m * 760, 1740, 1], [-m * 470, 2050], [-m * 60, 2420, 1], [-m * 190, 2060], [-m * 360, 1700], [-m * 470, 1400]], { fill: m > 0 ? mix(cj, "#FFFFFF", 0.1) : mix(cj, ink, 0.05), stroke: "#1D2A38", "stroke-width": 3.4, "stroke-linejoin": "round" }, true); seam([[-m * 520, 1500], [-m * 700, 1586]], "#1D2A38", 3.4, 0.7);
    });
  } else if (kind === "tunic" || kind === "scrubs") {
    var scr = kind === "scrubs", ct = scr ? "#7C9FC0" : "#5C84A8", dt = mix(ct, ink, 0.45); if (scr) { var tw = tee("#F4F4F1", 1400); drape(tw, "#9AA7B4", "#FFFFFF"); }
    var gt = body(tones("tu", ct), "tu", [540, 1196, [[-430, 1360], [-230, 1560], [0, 1764, 1], [230, 1560], [430, 1360]]]); weave(gt, dt); drape(gt, mix(ct, ink, 0.6), "#E6F0F8");
    var vn = [[-540, 1196], [-430, 1360], [-230, 1560], [0, 1764, 1], [230, 1560], [430, 1360], [540, 1196]]; seam(scr ? vn : vn.slice(1, 6), scr ? mix(ct, ink, 0.08) : "#F3F1EA", scr ? 84 : 40, 1, null, gt); seam(scr ? vn : vn.slice(1, 6), dt, 3.4, 0.7); if (scr) seam(vn.map(function (p) { return [p[0] * 1.06, p[1] + 34, p[2]]; }), dt, 2.6, 0.6, hi ? "10 8" : null); else seam(vn.map(function (p) { return [p[0] * 1.03, p[1] + 20, p[2]]; }), dt, 3, 0.6);
    if (!scr) { [-1, 1].forEach(function (m) { var lf = [[m * 404, 1086, 1], [m * 500, 1180], [m * 610, 1270], [m * 560, 1440], [m * 452, 1590, 1], [m * 330, 1520], [m * 214, 1600, 1], [m * 300, 1390], [m * 366, 1200]]; if (hi) path(lf.map(function (v) { return [v[0] + 6, v[1] + 18, v[2]]; }), { fill: ink, opacity: 0.3, filter: "url(#" + pid + "f12)" }, true); path(lf, { fill: m < 0 ? mix(ct, "#FFFFFF", 0.2) : mix(ct, ink, 0.04), stroke: dt, "stroke-width": 3, "stroke-linejoin": "round" }, true); seam(lf.slice(2, 7).map(function (v, j) { return [v[0] - m * [20, 20, 8, -4, -4][j], v[1] - [4, 10, 28, 24, 26][j]]; }), "#F3F1EA", 7, 0.95); }); seam([[0, 1764], [2, 2000], [0, 2400]], dt, 4, 0.7, null, gt); button(40, 1900, 20, "#F3F1EA"); button(40, 2120, 20, "#F3F1EA"); }
    if (scr) { path([[560, 1880, 1], [760, 1872, 1], [764, 2140, 1], [566, 2150, 1]], { fill: "#F7F6F2", stroke: "#8A99A8", "stroke-width": 3 }, true); path([[590, 1910, 1], [664, 1907, 1], [668, 2004, 1], [594, 2008, 1]], { fill: "#C9B9A6" }, true); seam([[690, 1930], [740, 1928]], "#8A99A8", 9, 0.8); seam([[690, 1968], [740, 1966]], "#B9C3CE", 9, 0.8); seam([[660, 1874], [662, 1820]], "#525C68", 14, 1); mk("circle", { cx: 662 * 0.98, cy: 1806 - 46, r: 26, fill: "#3B5B7C" }, G); }
  } else if (kind === "chef") {
    var cc = "#E9E8E3", gk = body(tones("ch", cc), "ch", [430, 1130, [[-220, 1280], [0, 1330], [220, 1280]]]); weave(gk, "#A9ACA8"); drape(gk, "#6F7A86", "#FFFFFF");
    fold([[250, 1330], [420, 1600], [470, 1900], [480, 2400]], "#5F6A76", 30, 0.6); seam([[96, 1310], [330, 1520], [440, 1780], [470, 2100], [474, 2400]], "#7B8691", 4.4, 0.95); seam([[70, 1330], [298, 1540], [406, 1790], [436, 2100], [440, 2400]], "#9AA4AE", 2.6, 0.7, hi ? "10 8" : null);
    path([[-398, 1056, 1], [-420, 1130], [-404, 1216], [-250, 1310], [-60, 1372], [70, 1372, 1], [84, 1262, 1], [-60, 1250], [-230, 1200], [-350, 1130]], { fill: "#F4F3EF", stroke: "#8A949E", "stroke-width": 3.4, "stroke-linejoin": "round" }, true); path([[398, 1056, 1], [420, 1130], [404, 1216], [280, 1300], [110, 1378, 1], [40, 1300, 1], [220, 1200], [350, 1130]], { fill: "#DDDCD6", stroke: "#8A949E", "stroke-width": 3.4, "stroke-linejoin": "round" }, true);
    [[-250, 1560], [-262, 1800], [-266, 2050], [300, 1590], [330, 1820], [346, 2060]].forEach(function (p) { button(p[0], p[1], 27, "#2F3A46"); });
  } else if (kind === "jacket") {
    var gn = tee("#2E3D52", 1392); drape(gn, "#0E1620", "#93A6BC");
    [1, -1].forEach(function (m) {
      var cd = "#9A7F5C", p = [[-m * 500, 1180], [-m * 900, 1326], [-m * 1250, 1426], [-m * 1590, 1560], [-m * 1810, 1770], [-m * 1930, 2060], [-m * 1990, 2500, 1], [-m * 300, 2500, 1], [-m * 330, 2080], [-m * 400, 1700], [-m * 500, 1400]], d = sh(p, true), k_ = m > 0 ? 1 : 2, cl = mk("clipPath", { id: pid + "jk" + k_ }, D); mk("path", { d: d }, cl); if (hi) mk("path", { d: d, fill: ink, opacity: 0.35, transform: "translate(" + m * 14 + ",10)", filter: "url(#" + pid + "f12)" }, G); mk("path", { d: d, fill: tones("jt" + k_, m > 0 ? cd : mix(cd, ink, 0.12)) }, G); var gj = mk("g", { "clip-path": "url(#" + pid + "jk" + k_ + ")" }, G); weave(gj, "#5B4632"); drape(gj, "#3A2B1C", "#E9D8BE");
      seam(p.slice(7).concat([]).map(function (v) { return [v[0], v[1]]; }), "#4A4F55", 24, 0.9, hi ? "9 9" : null); seam(p.slice(7).map(function (v) { return [v[0] - m * 46, v[1]]; }), "#5B4632", 3, 0.8, hi ? "11 8" : null);
      var ck = [[-m * 392, 1052, 1], [-m * 490, 1140], [-m * 640, 1252], [-m * 760, 1400], [-m * 690, 1600, 1], [-m * 540, 1560], [-m * 420, 1640, 1], [-m * 410, 1430], [-m * 404, 1230]], cc_ = mk("clipPath", { id: pid + "cc" + k_ }, D); mk("path", { d: sh(ck, true) }, cc_); if (hi) mk("path", { d: sh(ck, true), fill: ink, opacity: 0.4, transform: "translate(0,18)", filter: "url(#" + pid + "f12)" }, G); mk("path", { d: sh(ck, true), fill: m > 0 ? "#6A513A" : "#57422F", stroke: "#33261A", "stroke-width": 3.4, "stroke-linejoin": "round" }, G); if (hi) { var cg_ = mk("g", { "clip-path": "url(#" + pid + "cc" + k_ + ")", opacity: 0.4 }, G); for (i = 0; i < 34; i++) mk("path", { d: "M" + f1(-m * (400 + i * 12)) + ",1040 l" + -m * 60 + ",680", stroke: "#33261A", "stroke-width": 4, fill: "none" }, cg_); }
    });
  } else if (kind === "cardigan") {
    var gb2 = tee("#F1ECE2", 1410); drape(gb2, "#B5A991", "#FFFFFF"); if (hi) fold([[0, 1440], [-20, 1700], [10, 2000]], "#A89C86", 26, 0.4);
    [1, -1].forEach(function (m) {
      var ck2 = "#7A8B7E", p = [[-m * 520, 1186], [-m * 900, 1336], [-m * 1240, 1436], [-m * 1560, 1570], [-m * 1770, 1770], [-m * 1880, 2060], [-m * 1950, 2500, 1], [-m * 60, 2500, 1], [-m * 110, 2140], [-m * 260, 1760], [-m * 440, 1440]], k_ = m > 0 ? 1 : 2, d = sh(p, true), cl = mk("clipPath", { id: pid + "cd" + k_ }, D); mk("path", { d: d }, cl); if (hi) mk("path", { d: d, fill: ink, opacity: 0.28, transform: "translate(" + m * 12 + ",8)", filter: "url(#" + pid + "f12)" }, G); mk("path", { d: d, fill: tones("cg" + k_, m > 0 ? ck2 : mix(ck2, ink, 0.1)) }, G); var gj = mk("g", { "clip-path": "url(#" + pid + "cd" + k_ + ")" }, G); weave(gj, "#45534A", "knit"); drape(gj, "#2B362F", "#DDE6DD");
      var ed = p.slice(7).concat([[-m * 520, 1186]]); seam(ed, mix(ck2, ink, 0.12), 66, 1, null, gj); if (hi) seam(ed.map(function (v) { return [v[0] - m * 16, v[1]]; }), "#45534A", 34, 0.5, "4 9", gj); seam(ed.map(function (v) { return [v[0] - m * 34, v[1]]; }), "#45534A", 3, 0.7, null, gj);
    }); button(-104, 2150, 25, "#5A4A3A"); button(-250, 1846, 25, "#5A4A3A");
  } else if (kind === "henley") {
    var ch2 = "#D9CDBA", gh = body(tones("he", ch2), "he", [500, 1176, [[-400, 1290], [-220, 1400], [0, 1440], [220, 1400], [400, 1290]]]); weave(gh, "#A2927A", "knit"); drape(gh, "#7C6B53", "#FFFFFF"); var nk2 = [[-500, 1176], [-400, 1290], [-220, 1400], [0, 1440], [220, 1400], [400, 1290], [500, 1176]]; seam(nk2, mix(ch2, "#7C6B53", 0.22), 92, 1, null, gh); seam(nk2, "#7C6B53", 3.4, 0.7); if (hi) seam(nk2, "#7C6B53", 84, 0.22, "3 9", gh); seam(nk2.map(function (p) { return [p[0] * 1.07, p[1] + 46]; }), "#7C6B53", 3, 0.6, null, gh);
    seam([[-58, 1462], [-60, 1700], [-60, 1890], [64, 1892], [64, 1700], [62, 1462]], "#8F7F66", 3.6, 0.8); button(4, 1540, 20, "#8A7658"); button(4, 1680, 20, "#8A7658"); button(4, 1820, 20, "#8A7658");
  } else if (kind === "rollneck") {
    var cr = "#3D434B", gr = body(tones("ro", cr), "ro", [430, 1160, [[-240, 1260], [0, 1290], [240, 1260]]]); weave(gr, "#1C2128", "knit"); drape(gr, "#0B0F14", "#8C98A6");
    var rn = [[-398, 930, 1], [-430, 1040], [-440, 1170], [-400, 1262], [-210, 1336], [0, 1356], [210, 1336], [400, 1262], [440, 1170], [430, 1040], [398, 930, 1], [210, 1010], [0, 1040], [-210, 1010]], cl2 = mk("clipPath", { id: pid + "rn" }, D); mk("path", { d: sh(rn, true) }, cl2); if (hi) mk("path", { d: sh(rn, true), fill: "#000", opacity: 0.4, transform: "translate(0,22)", filter: "url(#" + pid + "f12)" }, G); mk("path", { d: sh(rn, true), fill: tones("rk", "#474E57"), stroke: "#1C2128", "stroke-width": 3 }, G); var gq = mk("g", { "clip-path": "url(#" + pid + "rn)" }, G); for (i = -21; i <= 21; i++) seam([[i * 20, 920 + 60 * (1 - Math.pow(i / 21, 2))], [i * 21.4, 1120 + 60 * (1 - Math.pow(i / 21, 2))], [i * 20.6, 1370]], "#1C2128", hi ? 5 : 7, 0.4, null, gq); mk("ellipse", { cx: 330, cy: 1160, rx: 210, ry: 260, fill: art.soft("#0B0F14"), opacity: 0.7 }, gq); mk("ellipse", { cx: -190, cy: 1190, rx: 170, ry: 120, fill: art.soft("#9AA6B4"), opacity: 0.32 }, gq); mk("ellipse", { cx: 0, cy: 1010, rx: 420, ry: 90, fill: art.soft("#0B0F14"), opacity: 0.6 }, gq);
  }
}
/* ==========================================================================
   3. STAGE: paper, camera, labels, traces, clock, buttons. Shared by all scenes.
   ========================================================================== */
var CSS = [
  ".rg-w{display:block;position:relative;font-family:Arial,Helvetica,sans-serif;line-height:1.32;color:var(--nv-ink,#1A1A1A);text-align:left}",
  ".rg-w *{box-sizing:border-box}",
  ".rg-w svg.rg-fig{display:block;width:100%;height:auto;max-width:none;background:none;overflow:visible}",
  ".rg-w .rg-row{display:flex;flex-wrap:wrap;align-items:flex-start;gap:.35em 1em;margin:.25em 0 .5em}",
  ".rg-w .rg-cap{flex:1 1 17em;min-width:0;margin:0;padding:0;font-size:1.05em;line-height:1.32;min-height:1.32em;color:var(--nv-ink,#1A1A1A)}",
  ".rg-w .rg-side{flex:none;display:flex;gap:.3em}",
  ".rg-w .rg-side:empty{display:none}",
  ".rg-w .rg-cap.two{min-height:2.64em}",
  ".rg-w .rg-cap b{color:var(--nv-navy,#0F2B4C)}",
  ".rg-w .rg-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.3em;margin:0;padding:0}",
  ".rg-w .rg-bar+.rg-bar{margin-top:.35em}",
  ".rg-w .rg-seg{display:inline-flex;margin-left:auto}",
  ".rg-w .rg-seg .rg-btn+.rg-btn{margin-left:-1.5px}",
  ".rg-w .rg-lab{font-size:.84em;color:var(--nv-muted,#525C68);margin:0 .3em 0 0}",
  ".rg-w .rg-btn{-webkit-appearance:none;appearance:none;font-family:inherit;font-size:.84em;font-weight:400;line-height:1.2;letter-spacing:0;text-transform:none;margin:0;padding:.44em .62em;min-height:0;width:auto;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);cursor:pointer;box-shadow:none}",
  ".rg-w .rg-btn:hover{border-color:var(--nv-navy,#0F2B4C)}",
  ".rg-w .rg-btn:focus-visible{outline:3px solid var(--nv-blue,#0072B2);outline-offset:2px;position:relative;z-index:1}",
  ".rg-w .rg-btn[aria-pressed=\"true\"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}",
  ".rg-w .rg-btn[disabled]{opacity:.45;cursor:default}",
  ".rg-w .rg-in{animation:rg-in .45s cubic-bezier(.22,1,.36,1) both}",
  "@keyframes rg-in{from{opacity:0}to{opacity:1}}",
  ".rg-w .rg-fade{transition:opacity .4s ease}",
  ".rg-w input[type=range]{accent-color:var(--nv-navy,#0F2B4C);vertical-align:middle}",
  "@media (prefers-reduced-motion:reduce){.rg-w .rg-in{animation:none}.rg-w .rg-fade{transition:none}}"
].join("\n");
function injectCSS() { if (document.getElementById("rg-style")) return; var st = document.createElement("style"); st.id = "rg-style"; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
var INK = "var(--nv-ink,#1A1A1A)", MUT = "var(--nv-muted,#525C68)", NAVY = "var(--nv-navy,#0F2B4C)", BLUE = "var(--nv-blue,#0072B2)", CRIM = "var(--nv-crimson,#B81D24)", HAIR = "var(--nv-hair,#C8C2B4)", GR1 = "var(--nv-g1,#DCE2E8)", GR2 = "var(--nv-g2,#B9C3CE)", GR3 = "var(--nv-g3,#8A99A8)", SLATE = "var(--nv-slate,#3B5B7C)";

function button(parent, label, fn, cls) {
  var b = h("button", "rg-btn" + (cls ? " " + cls : ""), parent, label); b.type = "button"; b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", function (e) { e.stopPropagation(); fn(b); if (e.detail) b.blur(); });
  return b;
}
function text(parent, x, y, s, o) {
  o = o || {}; var t = mk("text", { x: f1(x), y: f1(y), "font-family": FONT, "font-size": o.size || 23, "font-weight": o.bold ? 700 : null, "font-style": o.it ? "italic" : null, "text-anchor": o.a || "start", style: "fill:" + (o.col || INK) + (o.halo ? ";stroke:var(--nv-cream,#F5F2EB);stroke-width:6;stroke-linejoin:round;paint-order:stroke" : "") + (o.tab ? ";font-variant-numeric:tabular-nums" : "") }, parent);
  if (Array.isArray(s)) s.forEach(function (r) { mk("tspan", { "font-weight": r[1] ? 700 : null, style: r[2] ? "fill:" + r[2] : null }, t).textContent = r[0]; }); else t.textContent = s; return t;
}
function setText(t, s) { if (t.__s !== s) { t.__s = s; t.textContent = s; } }

/* one animation loop per widget; it stops when the element leaves the page, and rests while it is hidden */
function Loop(el, draw) {
  var raf = 0, last = 0, t = 0, alive = true, seen = false, miss = 0, tick = 0, vis = true, speed = 1, still = reduced(), run = true;
  function frame(now) {
    raf = 0; if (!alive) return;
    if (el.isConnected) seen = true; else if (seen || ++miss > 180) { alive = false; return; }
    if ((tick++ % 20) === 0) vis = el.getClientRects().length > 0;
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    if (vis && run) { var sp = typeof speed === "function" ? speed(t) : speed; t += dt * sp; draw(t, dt); }
    raf = requestAnimationFrame(frame);
  }
  return {
    start: function (pose) { t = 0; last = 0; run = true; if (still) { draw(pose == null ? 1e3 : pose, 0, true); return; } draw(0, 0); if (!raf) raf = requestAnimationFrame(frame); },
    speed: function (v) { speed = v; }, time: function () { return t; }, seek: function (v) { t = v; draw(t, 0, still); }, pause: function () { run = false; }, resume: function () { run = true; }, still: still,
    stop: function () { alive = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  };
}

/* the figure: an SVG with a soft-edged window, inside it a camera that frames the head or the body */
function Figure(el, W, H, aria) {
  var svg = mk("svg", { viewBox: "0 0 " + W + " " + H, "class": "rg-fig", role: "img", "aria-label": aria || "" }, el), defs = mk("defs", {}, svg), pid = "rf" + (++UID) + "-";
  return { svg: svg, defs: defs, pid: pid, W: W, H: H,
    /* window with feathered edges: l, t, r, b in units */
    window: function (x, y, w, h_, f) {
      function mask(id, at, a, b, vert) { var g = mk("linearGradient", assign({ id: pid + id + "g", gradientUnits: "userSpaceOnUse" }, at), defs); [[0, 0], [a * 0.5, 0.5], [a, 1], [1 - b, 1], [1 - b * 0.5, 0.5], [1, 0]].forEach(function (s) { mk("stop", { offset: f3(s[0]), "stop-color": "#fff", "stop-opacity": s[1] }, g); }); var m = mk("mask", { id: pid + id, maskUnits: "userSpaceOnUse", x: x, y: y, width: w, height: h_ }, defs); mk("rect", { x: x, y: y, width: w, height: h_, fill: "url(#" + pid + id + "g)" }, m); return "url(#" + pid + id + ")"; }
      var ci = pid + "wc" + (++UID); mk("rect", { x: x + 2, y: y + 2, width: w - 4, height: h_ - 4 }, mk("clipPath", { id: ci }, defs)); var ot = mk("g", { "clip-path": "url(#" + ci + ")" }, svg), a = mk("g", { mask: mask("mh" + UID, { x1: x, y1: 0, x2: x + w, y2: 0 }, f.l / w + 0.0001, f.r / w + 0.0001) }, ot), b = mk("g", { mask: mask("mv" + UID, { x1: 0, y1: y, x2: 0, y2: y + h_ }, f.t / h_ + 0.0001, f.b / h_ + 0.0001) }, a), cam = mk("g", {}, b);
      return { outer: ot, cam: cam };
    }
  };
}
/* camera: moves between framings { x, y (point of the head shown at the centre), k (scale) } */
function Camera(node, cx, cy) {
  var cur = null, from = null, to = null, t0 = 0, D = 0.7;
  function put_(c) { cur = c; node.setAttribute("transform", "translate(" + f2(cx - c.x * c.k) + "," + f2(cy - c.y * c.k) + ") scale(" + f3(c.k) + ")"); }
  return { go: function (c, now, jump) { if (!cur || jump || reduced()) { to = null; put_(c); return; } if (cur.x === c.x && cur.y === c.y && cur.k === c.k) return; from = cur; to = c; t0 = now; }, tick: function (now) { if (!to) return; var u = clamp((now - t0) / 1000 / D, 0, 1), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; put_({ x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e), k: Math.exp(lerp(Math.log(from.k), Math.log(to.k), e)) }); if (u >= 1) to = null; }, at: function (x, y) { return [cx + (x - cur.x) * cur.k, cy + (y - cur.y) * cur.k]; }, k: function () { return cur.k; } };
}
/* a trace: position against time. series: [{ f(t), col, w, dash }]; drawn once, uncovered by a clip that follows the time */
function Trace(parent, defs, o) {
  o = assign({ x: 0, y: 0, w: 400, h: 200, t0: 0, t1: 4, y0: -10, y1: 10, n: 400, size: 21 }, o);
  var id = "rt" + (++UID), g = mk("g", { transform: "translate(" + o.x + "," + o.y + ")" }, parent), X = function (t) { return (t - o.t0) / (o.t1 - o.t0) * o.w; }, Y = function (v) { return o.h - (v - o.y0) / (o.y1 - o.y0) * o.h; };
  (o.bands || []).forEach(function (b) { mk("rect", { x: f1(X(b[0])), y: 0, width: f1(X(b[1]) - X(b[0])), height: o.h, style: "fill:" + (b[2] || GR1), opacity: b[3] || 0.55 }, g); });
  mk("path", { d: "M0,0V" + o.h + "H" + o.w, fill: "none", style: "stroke:" + HAIR, "stroke-width": 1.5 }, g);
  (o.yt || []).forEach(function (v) { mk("path", { d: "M-6," + f1(Y(v[0])) + "H0", style: "stroke:" + HAIR, "stroke-width": 1.5 }, g); if (v[1] != null) text(g, -11, Y(v[0]) + o.size * 0.35, v[1], { a: "end", size: o.size, col: MUT, tab: 1 }); if (v[2]) mk("path", { d: "M0," + f1(Y(v[0])) + "H" + o.w, style: "stroke:" + HAIR, "stroke-width": 1.5, "stroke-dasharray": v[2] === 1 ? "2 7" : v[2] }, g); });
  (o.xt || []).forEach(function (v) { mk("path", { d: "M" + f1(X(v[0])) + "," + o.h + "v6", style: "stroke:" + HAIR, "stroke-width": 1.5 }, g); text(g, X(v[0]), o.h + 6 + o.size, v[1], { a: v[2] || "middle", size: o.size, col: MUT, tab: 1 }); });
  if (o.ylab) text(g, 0, -12, o.ylab, { size: o.size, col: MUT }); if (o.xlab) text(g, o.w, o.h + 6 + o.size, o.xlab, { size: o.size, col: MUT, a: "end" });
  var clip = mk("rect", { x: 0, y: -40, width: 0, height: o.h + 80 }, mk("clipPath", { id: id }, defs)), pg = mk("g", { "clip-path": "url(#" + id + ")" }, g), cur = mk("path", { d: "M0,0V" + o.h, style: "stroke:" + GR3, "stroke-width": 1.5, opacity: 0 }, g);
  function build(series) {
    while (pg.firstChild) pg.removeChild(pg.firstChild);
    series.forEach(function (s) {
      var parts = { a: "", b: "" }, prev = null, pk = null; for (var i = 0; i <= o.n; i++) { var t = lerp(o.t0, o.t1, i / o.n), v = s.f(t); if (v == null) { prev = null; continue; } var k = s.hot && s.hot(t) ? "b" : "a", p = f1(X(t)) + "," + f1(clamp(Y(v), -30, o.h + 30)); if (!prev) parts[k] += "M" + p; else if (k !== pk) parts[k] += "M" + prev + "L" + p; else parts[k] += "L" + p; prev = p; pk = k; }
      mk("path", { d: parts.a || "M0,0", fill: "none", style: "stroke:" + s.col, "stroke-width": s.w || 3, "stroke-dasharray": s.dash || null, "stroke-linejoin": "round", "stroke-linecap": "round" }, pg); if (parts.b) mk("path", { d: parts.b, fill: "none", style: "stroke:" + (s.hotCol || CRIM), "stroke-width": (s.w || 3) + 0.6, "stroke-linejoin": "round", "stroke-linecap": "round" }, pg);
    });
  }
  if (o.series) build(o.series);
  return { node: g, X: X, Y: Y, build: build, upto: function (t, line) { clip.setAttribute("width", f1(clamp(X(t), 0, o.w) + 2)); cur.setAttribute("transform", "translate(" + f1(clamp(X(t), 0, o.w)) + ",0)"); cur.setAttribute("opacity", line && t < o.t1 && t > o.t0 ? 1 : 0); }, all: function () { clip.setAttribute("width", o.w + 8); cur.setAttribute("opacity", 0); }, o: o };
}
/* words about the person */
var WHO = { her: ["her", "her", "she", "Her", "She"], his: ["his", "him", "he", "His", "He"], their: ["their", "them", "they", "Their", "They"] };
function whoOf(o, P) { var p = ((window.CONSULT || {}).pack || {}).pro; if (WHO[o.who]) return WHO[o.who]; if (p && p.pos) return WHO[p.pos] || WHO.their; if (P && P.sex) return P.sex === "f" ? WHO.her : WHO.his; return WHO.their; }
function say(t, w) { return String(t == null ? "" : t).replace(/\{her\}/g, w[0]).replace(/\{obj\}/g, w[1]).replace(/\{she\}/g, w[2]).replace(/\{Her\}/g, w[3]).replace(/\{She\}/g, w[4]); }
function caption(el, html, w) { var s = say(html, w); if (el.__h !== s) { el.__h = s; el.innerHTML = s; } }
/* the plain part of every scene: root element, caption, bars, clean-up */
function shell(el, cls) {
  injectCSS(); el.classList.add("rg-w"); if (cls) el.classList.add(cls);
  return { bar: function (label) { var b = h("div", "rg-bar", el); b.setAttribute("role", "group"); if (label) b.setAttribute("aria-label", label); return b; }, cap: function (two) { var r = h("div", "rg-row", el), c = h("div", "rg-cap" + (two ? " two" : ""), r); c.setAttribute("aria-live", "polite"); c.side = h("div", "rg-side", r); return c; }, end: function (stop) { return function () { stop.forEach(function (f) { f(); }); while (el.firstChild) el.removeChild(el.firstChild); el.classList.remove("rg-w"); if (cls) el.classList.remove(cls); delete el.__api; }; } };
}
/* ==========================================================================
   4. SIGNS: what the illness does to the face. All functions of time are pure: the same t gives the same picture.
   ========================================================================== */
var MMU = 1 / 10.3;                                                        /* 1 mm of lid = this much closure */
var PUP = 2 * 18.5 / MM;                                                   /* mm of the EyeKit pupil at scale 1: 4.44 */
function strengths(f) {                                                    /* { R: { up, lo }, L: {...} } from the option "face" */
  var S = { R: { up: 1, lo: 1 }, L: { up: 1, lo: 1 } }; if (!f) return S;
  if (typeof f === "string") { var m = /^(central|peripheral)-(r|l|bi)$/.exec(f); f = m ? { type: m[1], side: m[2] === "bi" ? "both" : m[2].toUpperCase(), grade: 0.85 } : {}; }
  ["R", "L"].forEach(function (k) { if (f[k]) S[k] = assign(S[k], f[k]); else if (f.side === k || f.side === "both") { var g = f.grade == null ? 0.85 : f.grade; S[k] = { lo: 1 - g, up: f.type === "peripheral" ? 1 - g : 1 - 0.08 * g }; } });
  return S;
}
/* blinks: about 150 ms, at irregular times, "rate" per minute */
function Blinks(rate, seed) {
  var T = [], r = RNG(seed || 5), t = 1.2 + r() * 1.5, mean = 60 / Math.max(rate, 0.5); while (T.length < 400 && t < 600) { T.push(t); t += mean * (0.55 + r() * 0.9); }
  return function (x) { x = x % 600; var i = 0; while (i < T.length && T[i] + 0.3 < x) i++; if (i >= T.length) return 0; var e = (x - T[i]) * 1000; return e < 0 || e > 230 ? 0 : e < 75 ? mj(e / 75) : e < 95 ? 1 : 1 - mj((e - 95) / 135); };
}
/* rhythmic jerk: fast up, slower down */
function jerk(ph, up, dn) { return ph < up ? mj(ph / up) : ph < up + dn ? 1 - mj((ph - up) / dn) : 0; }
/* continuous mouth movements of orofacial dyskinesia: chewing, smacking, tongue thrusts, a grimace now to one side and now to the other. rate per minute */
function dysk(t, o) {
  var T = 60 / (o.rate || 40), k = Math.floor(t / T), out = { jaw: 0, puck: 0, tongue: 0, R: 0, L: 0 }, a = o.amp == null ? 1 : o.amp;
  for (var j = k - 1; j <= k; j++) { var r = RNG(j * 7919 + 77); r(); r(); var u = (t - j * T) / T, ty = r(), sp = 0.9 + r() * 0.5, p = clamp(u / sp, 0, 1), e = Math.sin(Math.PI * p); e = e > 0 ? Math.pow(e, 1.2) * (0.7 + r() * 0.5) * a : 0;
    if (ty < 0.42) { out.jaw += 0.22 * e * (0.7 + 0.5 * Math.sin(p * 6.28)); out.puck += 0.18 * e; } else if (ty < 0.62) { out.puck += 0.85 * e; out.jaw += 0.05 * e; } else if (ty < 0.8) { out.tongue += 0.42 * e; out.jaw += 0.22 * e; } else if (ty < 0.9) out.R += 0.55 * e; else out.L += 0.55 * e; }
  return out;
}
/* light and pupils: diameters in mm, first-order kinetics with a latency; constriction is faster than redilation */
function Pupils(o) {
  var D = { dark: 6, room: 4, bright: 2.5, slow: 1 }, p = o || {}, R = assign({}, D, p.all, p.R), L = assign({}, D, p.all, p.L), af = { R: p.rapd === "R" ? 1 - (p.depth || 0.75) : 1, L: p.rapd === "L" ? 1 - (p.depth || 0.75) : 1 };
  function target(q, drive) { return drive < 0.5 ? lerp(q.dark, q.room, drive * 2) : lerp(q.room, q.bright, (drive - 0.5) * 2); }
  return {
    R: R, L: L, af: af,
    /* light(t) returns { R, L }: light on each eye, 0 dark, 0.5 room, 1 bright. Returns f(t) = { R, L } in mm */
    run: function (light, T) {
      var dt = 0.02, n = Math.ceil(T / dt) + 2, A = [], l0 = light(-1), dr = function (l) { return Math.max(l.R * af.R, l.L * af.L); }, r = target(R, dr(l0)), l = target(L, dr(l0));
      for (var i = 0; i < n; i++) { var t = i * dt, d = dr(light(t - 0.23)), tr = target(R, d), tl = target(L, d); r += (tr - r) * dt / ((tr < r ? 0.28 : 1.3) * (R.slow || 1)); l += (tl - l) * dt / ((tl < l ? 0.28 : 1.3) * (L.slow || 1)); A.push([r, l]); }
      return function (t) { var x = clamp(t / dt, 0, n - 1.001), i = Math.floor(x), f = x - i; return { R: lerp(A[i][0], A[i + 1][0], f), L: lerp(A[i][1], A[i + 1][1], f) }; };
    }
  };
}
/* nystagmus that EyeKit does not have: vertical and purely torsional jerk nystagmus. dir > 0: fast phase up (or top of the eye toward the patient's left) */
function vnyst(t, hz, amp, dir) { var q = 0.14, ph = ((t * hz) % 1 + 1) % 1, x = ph < 1 - q ? ph / (1 - q) : 1 - mj((ph - (1 - q)) / q); return -dir * amp * (x - 0.5); }
/* the eye pattern for EyeKit from the option "eyes": a code, an object, or { nyst: "right" | "left" | "changing" | "up" | "down" | "tor-r" | "tor-l" } */
function eyePattern(o) {
  var e = o.eyes || "none", n = o.nyst, L = e;
  if (n === "right") L = "vest-l"; else if (n === "left") L = "vest-r"; else if (n === "changing") L = "gen";
  return L;
}
function extraNyst(o, t) { var n = o.nyst, r = { v: 0, tor: 0 }; if (n === "up") r.v = vnyst(t, 2.2, 3.2, 1); if (n === "down") r.v = vnyst(t, 2.2, 3.2, -1); if (n === "tor-r") r.tor = vnyst(t, 2.2, 9, -1); if (n === "tor-l") r.tor = vnyst(t, 2.2, 9, 1); return r; }
/* ==========================================================================
   5. SCENE "face"
   ========================================================================== */
var VIEWS = {
  talk: function (w, h_) { var k = Math.min(h_ / 2240, w * 0.62 / 1500); return { x: 0.19 * w / k, y: 70, k: k }; },
  face: function (w, h_) { return { x: 0, y: 70, k: Math.min(h_ / 2240, w / 1700) }; },
  half: function (w, h_) { return { x: 0, y: 250, k: Math.min(h_ / 1560, w / 1360) }; },
  eyes: function (w, h_) { return { x: 0, y: -8, k: Math.min(w / 1180, h_ / 470) }; },
  lower: function (w, h_) { return { x: 0, y: 470, k: Math.min(h_ / 1120, w / 1300) }; },
  mouth: function (w, h_) { return { x: 0, y: 690, k: Math.min(h_ / 720, w / 900) }; }
};
/* one face in a window: head, camera and the marks laid over it (ruler, light, ice, finger, cover) */
function FaceView(fig, R, P, o) {
  var win = fig.window(R.x, R.y, R.w, R.h, assign({ l: 40, r: 40, t: 14, b: 70 }, R.f)), head = Head(win.cam, P, { mode: "rig", glasses: o.glasses || false, wear: o.wear || (o.gown === false ? P.wear : "gown") }), cam = Camera(win.cam, R.x + R.w / 2, R.y + R.h / 2), over = mk("g", {}, fig.svg), V = {}, str = strengths(o.face), blink = Blinks(o.blink == null ? 14 : o.blink, 5 + (P.age || 0)), pt_ = o.ptosis || {}, inside = mk("g", {}, win.cam), pid = fig.pid + "v" + (++UID);
  V.head = head; V.cam = cam; V.R = R; V.P = P; V.o = o; V.str = str; V.over = over;
  V.view = function (name, now, jump) { V.v = name; cam.go(VIEWS[name](R.w, R.h), now, jump); };
  function g(id, stops, at) { var e = mk("radialGradient", assign({ id: pid + id }, at), fig.defs); stops.forEach(function (s) { mk("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] }, e); }); return "url(#" + pid + id + ")"; }
  /* light */
  var night = mk("rect", { x: -2600, y: -1600, width: 5200, height: 4400, fill: "#0B1624", opacity: 0 }, inside), beam = { R: mk("ellipse", { cx: -EYEX, cy: 0, rx: 300, ry: 240, fill: g("bm", [[0, "#FFFBEF", 0.20], [0.2, "#FFFBEF", 0.30], [0.5, "#FFF6DC", 0.30], [1, "#FFF6DC", 0]]), opacity: 0 }, inside), L: mk("ellipse", { cx: EYEX, cy: 0, rx: 300, ry: 240, fill: "url(#" + pid + "bm)", opacity: 0 }, inside) }, day = mk("rect", { x: -2600, y: -1600, width: 5200, height: 4400, fill: "#FFF9E6", opacity: 0 }, inside);
  V.light = function (l) { put(night, "opacity", f2(clamp((0.5 - Math.max(l.amb, 0)) * 1.02, 0, 0.55))); put(day, "opacity", f2(clamp((l.amb - 0.5) * 0.3, 0, 0.15))); put(beam.R, "opacity", f2(l.R || 0)); put(beam.L, "opacity", f2(l.L || 0)); };
  /* ice in a glove, a finger that holds the lid, the cover */
  var ice = mk("g", { opacity: 0 }, inside), fing = mk("g", { opacity: 0 }, inside), cov = mk("g", { opacity: 0 }, inside);
  (function () {
    var body = spl([[-190, -120], [-60, -168], [90, -160], [196, -92], [214, 24], [150, 122], [10, 150], [-132, 128], [-214, 28]], true); mk("path", { d: body, fill: "#C9DDEB", opacity: 0.9 }, ice);
    var r = RNG(12); for (var i = 0; i < 26; i++) { var a = r() * 6.28, q = Math.sqrt(r()), x = 160 * q * Math.cos(a), y = -8 + 110 * q * Math.sin(a), s = 34 + r() * 26, t = r() * 90; mk("path", { d: "M" + f1(-s / 2) + "," + f1(-s / 2.4) + "L" + f1(s / 2.2) + "," + f1(-s / 2) + "L" + f1(s / 2) + "," + f1(s / 2.4) + "L" + f1(-s / 2.3) + "," + f1(s / 2) + "Z", transform: "translate(" + f1(x) + "," + f1(y) + ") rotate(" + f1(t) + ")", fill: i % 3 ? "#EAF4FA" : "#FFFFFF", stroke: "#8FB6CE", "stroke-width": 3, opacity: 0.78, "stroke-linejoin": "round" }, ice); }
    mk("path", { d: body, fill: "none", stroke: "#4F86A8", "stroke-width": 6 }, ice); mk("path", { d: spl([[-130, -112], [-40, -140], [60, -138]], false), fill: "none", stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round", opacity: 0.8 }, ice);
    /* a gloved fingertip, pointing down onto the lid */
    var f = spl([[-74, -760], [-78, -420], [-76, -160], [-64, -60], [-34, -10], [0, 0], [34, -10], [64, -60], [76, -160], [78, -420], [74, -760]], false), fg = mk("linearGradient", { id: pid + "fg", x1: 0, y1: 0, x2: 1, y2: 0 }, fig.defs); [[0, "#B9C9D6"], [0.35, "#DDE7EE"], [1, "#93A9BB"]].forEach(function (s) { mk("stop", { offset: s[0], "stop-color": s[1] }, fg); });
    mk("path", { d: f, fill: "url(#" + pid + "fg)", stroke: "#5F7D95", "stroke-width": 5, "stroke-linejoin": "round" }, fing); mk("path", { d: spl([[-44, -120], [-40, -46], [0, -26], [40, -46], [44, -120]], false), fill: "none", stroke: "#7E98AC", "stroke-width": 4, "stroke-linecap": "round" }, fing); [-300, -330, -520].forEach(function (y) { mk("path", { d: "M-60," + y + "q60,14 120,0", fill: "none", stroke: "#7E98AC", "stroke-width": 4, "stroke-linecap": "round", opacity: 0.7 }, fing); });
    /* cover paddle */
    mk("path", { d: "M-22,190 L-16,900 L16,900 L22,190 Z", fill: "#3B4654" }, cov); mk("ellipse", { rx: 208, ry: 200, fill: "#4A5767", stroke: "#2A3440", "stroke-width": 7 }, cov); mk("ellipse", { cx: -50, cy: -60, rx: 110, ry: 90, fill: "#5F6E80", opacity: 0.6 }, cov);
  })();
  var pal = mk("g", { opacity: 0 }, inside); (function () { var c = shadesOf("#C3CCD5"); [[-150, -250, -196], [-52, -300, -84], [48, -300, 26], [140, -250, 132]].forEach(function (f) { mk("path", { d: hull([[f[0] * 0.75, -20, 54], [f[2], f[1] - 60, 44]]), fill: c[2], stroke: "#6B7B8B", "stroke-width": 7 }, pal); }); mk("path", { d: hull([[-190, 120, 52], [-300, -10, 42]]), fill: c[2], stroke: "#6B7B8B", "stroke-width": 7 }, pal); mk("path", { d: spl([[-190, 0], [-170, -70], [0, -96], [170, -70], [186, 40], [150, 230], [120, 420], [-110, 420], [-160, 230]], true), fill: c[1], stroke: "#6B7B8B", "stroke-width": 7 }, pal); mk("path", { d: "M-120,60C-40,20 60,30 140,70M-90,130C0,90 60,110 120,160", fill: "none", stroke: "#6B7B8B", "stroke-width": 5, opacity: 0.5, "stroke-linecap": "round" }, pal); })();
  V.palm = function (side, q, on) { put(pal, "opacity", f2(on)); if (on > 0) { var s = side === "R" ? -1 : 1; put(pal, "transform", "translate(" + f1(s * lerp(1250, 700, q)) + "," + f1(lerp(260, 80, q)) + ") rotate(" + s * 8 + ") scale(" + f3(-s * lerp(0.8, 1.05, q)) + "," + f3(lerp(0.8, 1.05, q)) + ")"); } };
  V.ice = function (side, k) { put(ice, "opacity", f2(clamp(k * 3, 0, 1))); if (k > 0) put(ice, "transform", "translate(" + f1((side === "R" ? -1 : 1) * (EYEX + (1 - k) * 420)) + "," + f1(-10 - (1 - k) * 260) + ")"); };
  V.finger = function (side, k, y) { put(fing, "opacity", f2(clamp(k * 3, 0, 1))); if (k > 0) put(fing, "transform", "translate(" + f1((side === "R" ? -1 : 1) * (EYEX + 26)) + "," + f1(lerp(-420, y, k)) + ") rotate(" + (side === "R" ? -9 : 9) + ")"); };
  V.cover = function (x, k) { put(cov, "opacity", f2(clamp(k * 3, 0, 1))); if (k > 0) put(cov, "transform", "translate(" + f1(x) + "," + f1((1 - k) * 700) + ")"); };
  /* the ruler beside each eye: opening between the lids in mm */
  var rul = mk("g", { "class": "rg-fade", opacity: 0 }, over), RU = {};
  ["R", "L"].forEach(function (k) {
    var g1 = mk("g", {}, rul), bar = mk("path", { style: "stroke:" + NAVY, "stroke-width": 3.4, fill: "none", "stroke-linecap": "round" }, g1), tk = mk("path", { style: "stroke:" + MUT, "stroke-width": 1.4, fill: "none" }, g1), tx = text(g1, 0, 0, "", { size: 25, bold: 1, col: NAVY, a: "middle", halo: 1, tab: 1 }); RU[k] = { bar: bar, tk: tk, tx: tx };
  });
  V.ruler = function (on, mmR, mmL) {
    put(rul, "opacity", on ? 1 : 0); if (!on) return; var k = cam.k();
    [["R", mmR, -1], ["L", mmL, 1]].forEach(function (d) {
      var u = RU[d[0]], sd = d[2], x = cam.at(sd * (EYEX + 196), 0), y1 = cam.at(0, 46)[1], y0 = y1 - d[1] * MM * k, s = "", i; for (i = 0; i <= 12; i++) s += "M" + f1(x[0]) + "," + f1(y1 - i * MM * k) + "h" + sd * (i % 5 ? 8 : 15);
      u.tk.setAttribute("d", "M" + f1(x[0]) + "," + f1(y1) + "V" + f1(y1 - 12 * MM * k) + s); u.bar.setAttribute("d", "M" + f1(x[0] - sd * 9) + "," + f1(y0) + "h" + sd * 5 + "M" + f1(x[0] - sd * 6) + "," + f1(y0) + "V" + f1(y1) + "M" + f1(x[0] - sd * 9) + "," + f1(y1) + "h" + sd * 5); u.tx.setAttribute("x", f1(x[0] + sd * 8)); u.tx.setAttribute("y", f1(y1 + 34)); setText(u.tx, (Math.round(d[1] * 2) / 2) + " mm");
    });
  };
  /* the model: from what the examiner asks for (m) to the state of the head at time t */
  V.state = function (t, m) {
    m = m || {}; var z = { yaw: m.yaw == null ? o.yaw || 0 : m.yaw, pitch: m.pitch || 0, roll: (o.tilt || 0) + (m.roll || 0) }, e = m.eyes || V.restEyes || { rightDeg: 0, leftDeg: 0, rightV: 0, leftV: 0, torsion: 0, pupil: 1 }, xn = extraNyst(o, t), tw = 0, dk = o.dysk ? dysk(t, o.dysk === true ? {} : o.dysk) : null, front = ((pt_.R || 0) + (pt_.L || 0)) > 1.5 ? 0.32 : 0;
    if (o.twitch) { var tq = o.twitch, per = (tq.on || 45) + (tq.off || 40), u = (t + (tq.from || 0)) % per, ph = (u * (tq.hz || 3)) % 1; if (u < (tq.on || 45)) tw = jerk(ph, 0.16, 0.34) * (tq.amp == null ? 1 : tq.amp) * (0.85 + 0.3 * Math.abs(Math.sin(Math.floor(u * (tq.hz || 3)) * 2.4))); }
    z.eyes = { rH: e.rightDeg, lH: e.leftDeg, rV: (e.rightV || 0) + xn.v, lV: (e.leftV || 0) + xn.v, tor: (e.torsion || 0) + xn.tor };
    ["R", "L"].forEach(function (k) {
      var s = str[k], up = s.up, lo = s.lo, sd = k === "R" ? "R" : "L", dropmm = m.drop ? m.drop[k] : (pt_[k] || 0), les = k === "R" ? e.lidR : e.lidL, close = m.close || 0, b = m.noblink ? 0 : blink(t), shut = o.closed && !m.lift ? 1 : 0, eff = close * (up > 0.97 ? 1 : 0.42 + 0.58 * up), q = {}, c = dropmm * MMU + (les || 0) - 0.05 * (1 - up) + (m.wide || 0) * -0.12 + (o.stare ? -0.09 : 0);
      if (m.lift) c = Math.max(c, 0.02);
      c = lerp(c, 1, Math.max(eff, shut, b * (0.3 + 0.7 * up))); if (o.twitch && o.twitch.side === k) { if (shut) q.sq = 0.55 * tw; else c = Math.min(1, c + 0.34 * tw); }
      q.c = c; q.sq = Math.max(q.sq || 0, close * up * (up > 0.6 ? 1 : up / 0.6)); q.lo = q.sq * 0.7 - 0.42 * (1 - up) * (1 - close * 0.5) + 0.35 * (m.smile || 0) * lo; if (o.twitch && o.twitch.side === k) q.lo += 0.5 * tw;
      if (close > 0.02 && up < 0.9) { z.eyes[k === "R" ? "rV" : "lV"] += 20 * close * (1 - up); }                       /* Bell's phenomenon shows when the lid cannot cover the eye */
      q.brow = (m.brow || 0) * up - 0.34 * (1 - up) * (1 - (m.brow || 0) * 0.2) + front + (o.surprise ? 0.42 : 0) - 0.35 * close * up; q.fore = 0.12 + 0.88 * up; q.frown = 0.5 * close * up + (m.frown || 0) * up;
      q.smile = (m.smile || 0) * lo * (o.snarl ? 0.28 : 1) + (o.face || o.mask ? 0 : 0.06); q.teeth = (m.teeth || 0) * (0.16 + 0.84 * lo); q.raise = (m.teeth || 0) * lo * (o.snarl ? 1.5 : 0.5); q.droop = 0.82 * (1 - lo) * (1 - 0.2 * (m.smile || 0)); q.fold = 0.12 + 0.88 * lo; q.puff = (m.puff || 0) * (0.35 + 0.65 * lo);
      if (m.leak && lo < 0.6) q.puff *= 0.75 + 0.25 * Math.sin(t * 38);
      if (o.twitch && o.twitch.side === k) { q.smile += 0.2 * tw; q.raise += 0.25 * tw; } if (dk) { q.smile += dk[k] * 0.8; q.teeth += dk[k] * 0.6; q.raise += dk[k] * 0.6; }
      var pm = m.pup ? m.pup[k] : (o.pupils && o.pupils[k] && o.pupils[k].room) || (o.pupils && o.pupils.all && o.pupils.all.room) || 3.6; q.pup = pm / PUP * (m.pup || o.pupils ? 1 : (k === "R" ? e.pupilR || 1 : e.pupilL || 1) * (e.pupil || 1));
      z[k] = q;
    });
    z.jaw = (m.jaw || 0) + (dk ? dk.jaw : 0); z.puck = (m.puck || 0) + (dk ? dk.puck : 0); var tg = o.tongue || {}; z.tongue = { out: (m.tongue || 0) + (dk ? dk.tongue : 0), dev: tg.dev ? (tg.dev === "R" ? -1 : 1) * (tg.k || 0.6) : 0 };
    if (m.ah != null) { var pl = o.palate || {}, A = function (k) { var v = pl[k]; return v == null ? 1 : v; }, ft = o.fatigue && o.fatigue.palate ? clamp(1 - m.rep * 0.09, 0.1, 1) : 1; z.palate = { R: 0.15 + m.ah * A("R") * ft, L: 0.15 + m.ah * A("L") * ft }; }
    return z;
  };
  V.set = function (z) { head.set(z); };
  /* marks: [[place, side, words, true = the focus]] : straight hairline from the word to the place */
  var PL = { forehead: [210, -330], brow: [300, -170], lid: [270, -44], eye: [250, 6], pupil: [262, 0], cheek: [330, 260], fold: [236, 470], corner: [212, 575], jaw: [360, 700], ear: [600, 80], neck: [240, 1040], tongue: [20, 760], palate: [90, 690], nose: [0, 320] }, mg_ = mk("g", { "class": "rg-fade", opacity: 0 }, over);
  V.marks = function (list) {
    while (mg_.firstChild) mg_.removeChild(mg_.firstChild); put(mg_, "opacity", list && list.length ? 1 : 0); if (!list) return; var used = { R: [], L: [] };
    list.map(function (m) { var q = PL[m[0]] || PL.cheek; return { m: m, p: cam.at((m[1] === "R" ? -1 : 1) * q[0], q[1]) }; }).sort(function (a, b) { return a.p[1] - b.p[1]; }).forEach(function (e) {
      var left = e.m[1] === "R", U = used[left ? "R" : "L"], y = Math.max(e.p[1], U.length ? U[U.length - 1] + 58 : 30), edge = cam.at((left ? -1 : 1) * 760, 0)[0], x = left ? Math.max(edge, R.x + 150) : Math.min(edge, R.x + R.w - 150), words = String(e.m[2]).split("|"); y = clamp(y, 30, R.y + R.h - 60); U.push(y + (words.length - 1) * 26);
      mk("path", { d: "M" + f1(x + (left ? 8 : -8)) + "," + f1(y) + "L" + f1(e.p[0]) + "," + f1(e.p[1]), fill: "none", style: "stroke:" + (e.m[3] ? CRIM : NAVY), "stroke-width": 1.5 }, mg_); mk("circle", { cx: f1(e.p[0]), cy: f1(e.p[1]), r: 3.6, style: "fill:" + (e.m[3] ? CRIM : NAVY) }, mg_);
      words.forEach(function (s, i) { text(mg_, x, y + 8 + i * 26, s, { a: left ? "end" : "start", size: 23, col: e.m[3] ? CRIM : INK }); });
    });
  };
  V.lab = function (txt) { ["R", "L"].forEach(function (k, i) { var x = i ? R.x + R.w - 26 : R.x + 26; text(over, x, R.y + R.h - 14, i ? [[txt[1] ? txt[1] + "  " : "", 0, MUT], ["L", 1, NAVY]] : [["R", 1, NAVY], [txt[0] ? "  " + txt[0] : "", 0, MUT]], { a: i ? "end" : "start", size: 23 }); }); };
  return V;
}

/* a head that is moved by the examiner while the eyes hold a target: eye in head = -head * gain */
function counter(yaw, pitch, g) { return { rightDeg: -yaw * g, leftDeg: -yaw * g, rightV: -pitch * g, leftV: -pitch * g, torsion: 0, pupil: 1 }; }

/* ---- the tests of the face scene. make(V, ctx) returns { cap, view, frame(t) -> { m, light, ruler, ... }, dur, pose, speed } ---- */
var FACE_TESTS = (function () {
  function eff(t) { return step(t, 0.45, 0.5); }
  function hold(label, cap, view, f) { return { label: label, make: function () { return { cap: cap, view: view, pose: 3, frame: function (t) { return { m: f(eff(t), t) }; } }; } }; }
  function gaze(label, cap, steps, o) {
    o = o || {}; return { label: label, eyes: 1, make: function (V, c) { var tl = window.EyeKit.timeline(eyePattern(V.o), { steps: steps, loop: !!o.loop, home: false }); return { cap: cap, view: o.view || "eyes", pose: o.pose == null ? 2 : o.pose, speed: function (t) { return c.slow && !tl.at(t).realTime ? 0.25 : 1; }, frame: function (t) { var s = tl.at(t, c.still); return { m: { eyes: s, noblink: 1 }, target: { h: s.targetDeg, v: s.targetV } }; } }; } };
  }
  function drops(p, a) { return { R: p.R == null ? a.R || 0 : 10 - p.R, L: p.L == null ? a.L || 0 : 10 - p.L }; }           /* openings in mm to drops */
  var T = {
    rest: hold("At rest", "At rest. Compare the two sides: folds, eye openings, corners of the mouth.", "face", function () { return {}; }),
    brows: hold("Raise the brows", "“Raise your eyebrows.”", "face", function (e) { return { brow: e, wide: e * 0.6 }; }),
    close: hold("Close the eyes", "“Squeeze your eyes shut.”", "face", function (e) { return { close: e, smile: 0.12 * e }; }),
    teeth: hold("Show the teeth", "“Show me your teeth.”", "face", function (e) { return { smile: e, teeth: e }; }),
    puff: hold("Puff the cheeks", "“Puff out your cheeks and hold the air.”", "face", function (e) { return { puff: e, puck: 0.22 * e, leak: 1 }; }),
    tongue: hold("Tongue out", "“Put out your tongue.”", "half", function (e) { return { jaw: 0.42 * e, tongue: e }; }),
    ah: { label: "Say ah", make: function () { return { cap: "“Open wide and say ah.” Watch both arches and the uvula.", view: "mouth", pose: 2.2, frame: function (t) { var u = t % 2.6, k = Math.floor(t / 2.6), a = bump(u, 0.7, 0.35, 0.8, 0.4); return { m: { jaw: 1.45 * eff(t), ah: a, rep: k } }; } }; } },
    right: gaze("Look right", "“Look to your right.” {Her} right is on the left of the picture.", [{ h: 0, d: 0.35 }, { h: -30 }]),
    left: gaze("Look left", "“Look to your left.”", [{ h: 0, d: 0.35 }, { h: 30 }]),
    up: gaze("Look up", "“Look up.”", [{ v: 0, d: 0.35 }, { v: 20 }]),
    down: gaze("Look down", "“Look down.”", [{ v: 0, d: 0.35 }, { v: -20 }]),
    ahead: gaze("Straight ahead", "“Look at my nose.” Watch the eyes for ten seconds.", [{ h: 0, v: 0, d: 6 }], { pose: 1 }),
    horizontal: gaze("Fast looks, side to side", "“My left hand. My right hand.” Watch the speed and the landing.", [{ h: 0, d: 0.4 }, { h: 25, d: 1.0 }, { h: -25, d: 1.1 }, { h: 25, d: 1.1 }, { h: -25, d: 1.1 }, { h: 0, d: 0.7 }], { loop: true, pose: 0.9 }),
    vertical: gaze("Fast looks, up and down", "“Up. Down.” Watch the eyes travel.", [{ v: 0, d: 0.5 }, { v: 20, d: 1.4 }, { v: -20, d: 1.7 }, { v: 0, d: 1.0 }], { loop: true, pose: 1.5 }),
    sides: gaze("Hold to each side", "Hold the look to each side. Watch for a drift and a quick jump back.", [{ h: 0, d: 1.4 }, { h: -28, d: 3.2 }, { h: 0, d: 1.4 }, { h: 28, d: 3.2 }], { loop: true, pose: 2.6 }),
    follow: gaze("Follow the finger", "“Follow my finger, head still.”", [{ h: 0, v: 0, d: 0.5 }, { h: 28, how: "ramp", d: 1.7 }, { h: -28, how: "ramp", d: 3 }, { h: 0, how: "ramp", d: 1.6 }, { v: 18, how: "ramp", d: 1.3 }, { v: -18, how: "ramp", d: 2.4 }, { v: 0, how: "ramp", d: 1.3 }], { loop: true, pose: 2.2 }),
    /* the examiner moves the head, the eyes stay on the examiner */
    dollv: { label: "Head tipped, eyes on target", eyes: 1, make: function (V) { var g = V.o.vor == null ? 1 : V.o.vor; return { cap: "{She} keeps {her} eyes on your nose while you tip the head slowly back. The eyes roll down in their sockets by reflex.", view: "face", pose: 2.6, frame: function (t) { var u = t % 7, p = 21 * (bump(u, 0.8, 1.5, 0.9, 1.4)) - 12 * bump(u, 4.8, 0.8, 0.3, 0.8); return { m: { pitch: p, eyes: counter(0, p, g), noblink: 1 } }; } }; } },
    dollh: { label: "Head turned, eyes on target", eyes: 1, make: function (V) { var g = V.o.vor == null ? 1 : V.o.vor; return { cap: "Turn the head to each side. The eyes swing the other way if the brainstem works.", view: "face", pose: 1.9, frame: function (t) { var u = t % 7.2, y = 24 * (bump(u, 0.6, 1, 0.8, 1.1) - bump(u, 4.0, 1, 0.8, 1.1)); return { m: { yaw: y, eyes: counter(y, 0, g), noblink: 1, lift: 1 } }; } }; } },
    /* lids */
    lids: { label: "Measure the lids", make: function (V) { var p = V.o.ptosis || {}; return { cap: "Look straight ahead. Measure the opening between the lids.", view: "eyes", pose: 2, frame: function () { return { m: { noblink: 1 }, ruler: [10 - (p.R || 0), 10 - (p.L || 0)] }; } }; } },
    upgaze: { label: "Look up for 60 seconds", make: function (V) {
      var p = V.o.ptosis || {}, f = p.after60 || {}, a = drops({}, p), b = drops(f, p), dl = p.delay || { R: 6, L: 3 };
      return { cap: "“Keep looking up.” One minute without a rest, shown six times faster.", view: "eyes", pose: 13.5, clock: function (t) { return clamp((t - 1) * 6, 0, 60); }, unit: 60, frame: function (t) {
        var s = clamp((t - 1) * 6, 0, 60), up = 22 * (step(t, 0.7, 0.3) - step(t, 11.4, 0.3)), d = {}; ["R", "L"].forEach(function (k) { var x = clamp((s - dl[k]) / (60 - dl[k]), 0, 1); d[k] = lerp(a[k], b[k], (1 - Math.exp(-2.6 * x)) / (1 - Math.exp(-2.6))); });
        return { m: { drop: d, eyes: { rightDeg: 0, leftDeg: 0, rightV: up, leftV: up, torsion: 0, pupil: 1 }, noblink: 1, brow: 0.5 * (step(t, 2, 4)) }, ruler: t < 0.6 || t > 11.9 ? [10 - d.R, 10 - d.L] : null }; } }; } },
    curtain: { label: "Hold up one lid", make: function (V) {
      var p = V.o.ptosis || {}, c = p.curtain || {}, s = c.lift || ((p.L || 0) >= (p.R || 0) ? "L" : "R"), other = s === "L" ? "R" : "L", a = p[other] || 0, b = c.other == null ? a + 3 : 10 - c.other;
      return { cap: "Hold up the lower lid with a finger and watch the other eye.", view: "eyes", pose: 4, frame: function (t) { var k = bump(t, 0.7, 0.6, 3.6, 0.5), kk = bump(t, 1.4, 1.2, 2.9, 0.8), d = {}; d[s] = lerp(p[s] || 0, -0.4, step(k, 0.5, 0.5)); d[other] = lerp(a, b, kk); return { m: { drop: d, noblink: 1 }, finger: [s, k, -34 + (d[s] || 0) * MM], ruler: [10 - d.R, 10 - d.L] }; } }; } },
    twitch: { label: "Down, then straight ahead", make: function (V) {
      var p = V.o.ptosis || {}, s = p.cogan || "L"; return { cap: "Look down for fifteen seconds, then quickly straight ahead. Watch the lid.", view: "eyes", pose: 3.05, frame: function (t) { var v = -20 * (step(t, 0.5, 0.12) - step(t, 2.8, 0.12)), u = t - 2.9, d = { R: p.R || 0, L: p.L || 0 }; if (u > 0) d[s] += (-2.1 * Math.exp(-Math.pow((u - 0.12) / 0.16, 2)) - (u > 0.12 ? 1.4 * Math.exp(-(u - 0.12) / 0.3) : 0)); else if (t > 0.6) d[s] -= 0.6; return { m: { drop: d, eyes: { rightDeg: 0, leftDeg: 0, rightV: v, leftV: v, torsion: 0, pupil: 1 }, noblink: 1 } }; } }; } },
    ice: { label: "Ice test", make: function (V) {
      var p = V.o.ptosis || {}, i = p.ice || {}, s = i.side || "L", a = drops(i.before || {}, p), b = drops(i.after || {}, { R: Math.max(0, (p.R || 0) - 2), L: Math.max(0, (p.L || 0) - 4) });
      return { cap: "Ice in a glove on the closed lid for two minutes. Measure before and at once after.", view: "eyes", pose: 11, clock: function (t) { return clamp((t - 3.2) * 24, 0, 120); }, unit: 120, frame: function (t) { var k = bump(t, 2.3, 0.7, 5.6, 0.6), cl = bump(t, 1.9, 0.4, 6.2, 0.4), d = {}; ["R", "L"].forEach(function (q) { d[q] = t < 5 ? a[q] : b[q]; }); return { m: { drop: d, close: 0, shut: cl, noblink: 1 }, shut: cl, ice: [s, k], ruler: t < 1.8 || t > 9.1 ? [10 - d.R, 10 - d.L] : null }; } }; } },
    /* pupils */
    room: { label: "Room light", make: function (V, c) { return pupil(V, c, "Room light. Measure both pupils.", function () { return { R: 0.5, L: 0.5, amb: 0.5 }; }); } },
    dark: { label: "Lights off", make: function (V, c) { return pupil(V, c, "Lights off, eyes on a far corner, a dim light from below.", function (t) { var a = 0.5 - 0.5 * step(t, 0.6, 0.35); return { R: a, L: a, amb: a }; }); } },
    bright: { label: "Bright light", make: function (V, c) { return pupil(V, c, "Bright light on both eyes.", function (t) { var a = 0.5 + 0.5 * step(t, 0.6, 0.25); return { R: a, L: a, amb: a }; }); } },
    swing: { label: "Swinging flashlight", make: function (V, c) { return pupil(V, c, "Swinging flashlight: two and a half seconds on each eye. Watch the pupil that has just been lit.", function (t) { if (t < 0.8) return { R: 0.12, L: 0.12, amb: 0.16 }; var u = ((t - 0.8) % 5) / 2.5, k = u < 1 ? step(u, 0, 0.06) * 1 - 0 : 1 - step(u - 1, 0, 0.06), a = { R: 0.12 + 0.88 * k, L: 0.12 + 0.88 * (1 - k), amb: 0.16 }; a.bR = k; a.bL = 1 - k; return a; }, 1); } },
    near: { label: "Near target", eyes: 1, make: function (V, c) { return pupil(V, c, "“Look at my finger near your nose.” Both eyes turn in and both pupils narrow.", function () { return { R: 0.5, L: 0.5, amb: 0.5 }; }, 0, 1); } },
    /* alternate cover */
    cover: { label: "Alternate cover", eyes: 1, make: function (V) { return coverTest(V); } },
    /* a hand moved quickly toward the eyes from each side. o.field = "R" or "L": that half is lost */
    threat: { label: "Hand toward the eyes", make: function (V) { var lost = V.o.field; return { cap: "Bring a hand quickly toward the eyes from each side, without touching or making wind. Does {she} blink?", view: "face", pose: 1.75, frame: function (t) { var u = t % 6.4, k = u < 3.2 ? "R" : "L", a = u % 3.2, q = step(a, 1.1, 0.35) * (1 - step(a, 1.9, 0.6)), bl = lost === k || lost === "both" ? 0 : bump(a, 1.42, 0.07, 0.05, 0.14); return { m: { close: 0, noblink: 1 }, shut: bl, palm: [k, q, step(a, 0.2, 0.4) * (1 - step(a, 2.5, 0.4))] }; } }; } },
    /* a pinch on each side: the frown comes at once, or late and weak. o.numb = "R" or "L" */
    pinch: { label: "Pinch on each side", make: function (V) { var nb = V.o.numb; return { cap: "A pinch on the forearm, right and then left. Watch how soon and how strongly {she} frowns.", view: "face", pose: 5.4, clock2: 1, frame: function (t) { var u = t % 8, k = u < 4 ? "R" : "L", a = u % 4, weak = nb === k, g = weak ? 0.42 * bump(a, 2.0, 0.4, 0.4, 0.7) : bump(a, 1.25, 0.16, 0.6, 0.6); return { m: { frown: g, close: 0.45 * g, smile: 0.28 * g, teeth: 0.22 * g, brow: -0.3 * g, noblink: 1 }, word: a > 0.9 && a < 3.4 ? "pinch on {her} " + (k === "R" ? "right" : "left") : "", wordSide: k }; } }; } },
    /* speech: o.say = [["question", "answer"], ...] */
    speak: { label: "Listen", make: function (V) { var L_ = V.o.say || [["“What month is it?”", "“…”"]], per = 4.6; return { cap: V.o.sayCap || "Listen to the words and to the sounds.", view: "talk", pose: per * L_.length - 0.6, frame: function (t) { var n = L_.length, i = Math.min(n - 1, Math.floor(t / per)), a = t - i * per, s = String(L_[i][1] || ""), sy = Math.max(1, Math.min(9, Math.round(s.replace(/[^a-z]/gi, "").length / 2.6))), dur = sy * 0.24, talk = a > 1.9 && a < 1.9 + dur && /[a-z]/i.test(s) ? 1 : 0, p = (a - 1.9) / 0.24; return { m: { jaw: talk * (0.10 + 0.26 * Math.abs(Math.sin(Math.PI * p))), puck: talk * 0.3 * Math.abs(Math.sin(Math.PI * p * 0.5 + 1)) }, talk: [i, a] }; } }; } },
    commands: { label: "Two commands", make: function (V) { var c = V.o.commands || [1, 1]; return { cap: "Two commands: “Close your eyes, open them.” “Squeeze my hand, let go.” Show {obj} once if {she} does not start.", view: "talk", pose: 2.6, frame: function (t) { var u = t % 9, e = c[0] ? bump(u, 1.6, 0.25, 1.1, 0.25) : 0; return { m: { noblink: u < 4 }, shut: e, orders: [u, c] }; } }; } },
    blinks: { label: "Count the blinks", make: function (V) { var b = Blinks(V.o.blink == null ? 14 : V.o.blink, 5 + (V.P.age || 0)); return { cap: "Count the blinks in one minute, shown four times faster.", view: "half", pose: 15, clock: function (t) { return clamp(t * 4, 0, 60); }, unit: 60, frame: function (t) { return { m: { t: Math.min(t * 4, 60) }, tt: Math.min(t * 4, 60) }; }, count: function (t) { var n = 0, s = Math.min(t * 4, 60), q = 0, last = 0; for (q = 0; q < s; q += 0.05) { var v = b(q); if (v > 0.5 && last <= 0.5) n++; last = v; } return n + (n === 1 ? " blink" : " blinks"); } }; } }
  };
  function pupil(V, c, cap, light, fast, near) {
    var P = Pupils(V.o.pupils), T = 30, f = P.run(function (t) { var l = light(Math.max(0, t)); return { R: l.R, L: l.L }; }, T), tl = near ? window.EyeKit.timeline(eyePattern(V.o), { steps: [{ near: 0, d: 0.7 }, { near: 1, how: "ramp", dur: 1.1 }], home: false }) : null;
    return { cap: cap, view: "eyes", pose: fast ? 2.6 : 5, frame: function (t) { var l = light(t), p = f(Math.min(t, T - 1)); if (tl) { var s = tl.at(t), n = 1 - 0.32 * step(t, 0.9, 1); return { m: { eyes: s, pup: { R: lerp(P.R.room, P.R.bright, (1 - n) * 3), L: lerp(P.L.room, P.L.bright, (1 - n) * 3) }, noblink: 1 }, light: { amb: 0.5 }, mm: 1, near: s.near }; } return { m: { pup: p, noblink: 1, eyes: V.restEyes }, light: { amb: l.amb, R: l.bR ? 0.95 * l.bR : 0, L: l.bL ? 0.95 * l.bL : 0 }, pmm: p }; } };
  }
  return T;
})();
/* alternate cover test. o.skew { high: "R"|"L", pd } or o.cover { h: pd (out > 0), v: pd, high } ; 1 prism diopter = 0.57 degrees */
function coverModel(o) {
  var s = o.skew || {}, c = o.cover || {}, v = (s.pd == null ? (s.high ? 5 : 0) : s.pd) || c.v || 0, high = s.high || c.high || "L", hz = c.h || 0, gain = o.exaggerate == null ? 3 : o.exaggerate, V = v * 0.573, H = hz * 0.573, period = 1.9;
  /* eye on cover: it takes up its deviation; uncovered: it comes back to the target after 0.2 s with a saccade */
  function dev(eye, t) { var out = eye === "R" ? -1 : 1, d = { h: out * H, v: (eye === high ? 1 : -1) * V }; return d; }
  function cov(t) { if (t < 0.8) return null; return Math.floor((t - 0.8) / period) % 2 ? "L" : "R"; }
  function k(eye, t) { /* 0 on target, 1 at its deviation */
    if (t < 0.8) return eye === (V && high === "R" ? "R" : "L") ? (V || H ? 1 : 0) : 0; var n = Math.floor((t - 0.8) / period), u = (t - 0.8) - n * period, c0 = n % 2 ? "L" : "R";
    if (c0 === eye) return n === 0 && eye !== (V && high === "R" ? "R" : "L") ? mj((u - 0.12) / 0.3) : mj((u - 0.12) / 0.3); return 1 - mj((u - 0.32) / 0.045); }
  return { period: period, covered: cov, V: V, H: H, gain: gain, high: high, at: function (t) { var r = {}; ["R", "L"].forEach(function (e) { var d = dev(e, t), q = k(e, t); r[e] = { h: d.h * q, v: d.v * q }; }); return r; } };
}
function coverTest(V) {
  var M = coverModel(V.o); return { cap: "Alternate cover test. Cover one eye, then the other. Watch the eye that has just been uncovered." + (M.V && M.gain !== 1 ? " Movement drawn " + ({ 2: "twice", 3: "three times" }[M.gain] || M.gain + " times") + " larger than life." : ""), view: "eyes", pose: 0.8 + M.period * 1.15, model: M,
    frame: function (t) { var a = M.at(t), g = M.gain, n = t < 0.8 ? -1 : Math.floor((t - 0.8) / M.period), u = t < 0.8 ? 0 : (t - 0.8) - n * M.period, side = n % 2 ? 1 : -1, x = n < 0 ? -EYEX : n === 0 ? -EYEX : lerp(-side * EYEX, side * EYEX, mj(u / 0.22)); return { m: { eyes: { rightDeg: a.R.h * g, leftDeg: a.L.h * g, rightV: a.R.v * g, leftV: a.L.v * g, torsion: 0, pupil: 1 }, noblink: 1 }, cover: [x, step(t, 0.35, 0.45)] }; } };
}

function mountFace(el, o) {
  var two = Array.isArray(o.faces) && o.faces.length > 1, list = two ? o.faces.slice(0, 2).map(function (f) { return assign({}, o, { faces: null }, f); }) : [o], P0 = personOf(list[0]), w = whoOf(o, P0), sh = shell(el, "rg-face"), W = o.w || 1100, H = o.h || (two ? 560 : o.strip ? 515 : 580);
  var fig = Figure(el, W, H, say(o.aria || "{Her} face, seen from in front, while {she} is examined. {Her} right side is on the left of the picture.", w));
  var views = list.map(function (q, i) { var P = personOf(q), R = two ? { x: i * (W / 2) + 8, y: 0, w: W / 2 - 16, h: H - 44 } : { x: 0, y: 0, w: W, h: H - 6 }; return FaceView(fig, R, P, q); });
  views.forEach(function (V, i) { if (two) text(V.over, V.R.x + V.R.w / 2, H - 10, V.o.label || "", { a: "middle", size: 25, bold: 1, col: NAVY }); else V.lab(["{her} right", "{her} left"].map(function (s) { return say(s, w); })); V.restEyes = eyePattern(V.o) === "none" ? null : window.EyeKit.timeline(eyePattern(V.o), { steps: [{ h: 0, v: 0, d: 6 }], home: false }).at(0, true); });
  /* second layer: target, clock, pupil sizes */
  var top = mk("g", {}, fig.svg), tgt = mk("g", { opacity: 0 }, top), clock = mk("g", { "class": "rg-fade", opacity: 0 }, top), ck = text(clock, W - 30, 44, "", { size: 34, bold: 1, col: NAVY, a: "end", tab: 1 }), ck2 = text(clock, W - 30, 74, "", { size: 21, col: MUT, a: "end" }), mmg = mk("g", { "class": "rg-fade", opacity: 0 }, top), mmT = ["R", "L"].map(function () { return text(mmg, 0, 0, "", { size: 27, bold: 1, col: NAVY, a: "middle", halo: 1, tab: 1 }); });
  mk("circle", { r: 10, fill: "none", style: "stroke:" + NAVY, "stroke-width": 2.6 }, tgt); mk("circle", { r: 3.4, style: "fill:" + NAVY }, tgt);
  var strip = null; if (o.strip) { var sy = H; H += 120; fig.svg.setAttribute("viewBox", "0 0 " + W + " " + H); strip = Strip(fig, 90, sy + 18, W - 120, 84, o); }
  var cap = sh.cap(o.captions === "two"), ctx = { slow: !o.real, still: reduced() }, cur = null, curKey = "", loop;
  var keys = o.tests || autoTests(o), steps = o.steps || (o.auto ? keys.map(function (k) { return { test: k }; }) : null), idx = -1, btns = {};
  function draw(t, dt, still) {
    var now = performance.now(); if (!cur) return; ctx.still = !!still;
    views.forEach(function (V, i) {
      var c = cur[i], f = c.frame(t), z = V.state(f.tt == null ? t : f.tt, f.m); if (f.shut) { ["R", "L"].forEach(function (k) { z[k].c = lerp(z[k].c, 1, f.shut); }); } V.cam.tick(now); V.set(z);
      V.light(f.light || { amb: 0.5 }); V.ice(f.ice ? f.ice[0] : "L", f.ice ? f.ice[1] : 0); V.finger(f.finger ? f.finger[0] : "L", f.finger ? f.finger[1] : 0, f.finger ? f.finger[2] : 0); V.cover(f.cover ? f.cover[0] : 0, f.cover ? f.cover[1] : 0); V.ruler(!!f.ruler && V.v === "eyes", f.ruler ? f.ruler[0] : 0, f.ruler ? f.ruler[1] : 0); V.palm(f.palm ? f.palm[0] : "R", f.palm ? f.palm[1] : 0, f.palm ? f.palm[2] : 0);
      if (!i) {
        words(f);
        if (f.target && !two && o.target !== false) { put(tgt, "opacity", 1); put(tgt, "transform", "translate(" + f1(W / 2 + f.target.h / 30 * 400) + "," + f1(H * 0.10 - f.target.v / 20 * 30) + ")"); } else put(tgt, "opacity", 0);
        if (c.clock) { var s = c.clock(t); put(clock, "opacity", 1); setText(ck, Math.floor(s / 60) + ":" + ("0" + Math.floor(s % 60)).slice(-2)); setText(ck2, c.count ? c.count(t) : c.unit === 120 ? "ice on the lid" : "without a rest"); } else put(clock, "opacity", 0);
        if (f.pmm && !two && o.mm !== false) { put(mmg, "opacity", 1); [["R", -1], ["L", 1]].forEach(function (d, j) { var q = V.cam.at(d[1] * EYEX, 118); mmT[j].setAttribute("x", f1(q[0])); mmT[j].setAttribute("y", f1(q[1] + 14)); setText(mmT[j], f.pmm[d[0]].toFixed(1) + " mm"); }); } else put(mmg, "opacity", 0);
      }
    });
    if (strip) strip.at(t);
  }
  /* words beside the face: a pinch, a question and its answer, two commands */
  var wg = mk("g", {}, top), wk = ""; function words(f) {
    var L_ = null, k = ""; if (f.word) { k = f.word; L_ = [[f.word, 0, INK]]; } else if (f.talk) { var S = views[0].o.say || [], i = f.talk[0], a = f.talk[1]; k = "t" + i + (a > 0.3 ? 1 : 0) + (a > 1.8 ? 1 : 0); L_ = []; for (var j = 0; j <= i; j++) { if (j < i || a > 0.3) L_.push([S[j][0], 0, MUT]); if (j < i || a > 1.8) L_.push([S[j][1], 1, NAVY]); } } else if (f.orders) { var u = f.orders[0], c = f.orders[1]; k = "o" + (u > 0.4 ? 1 : 0) + (u > 2.6 ? 1 : 0) + (u > 4.2 ? 1 : 0) + (u > 6.2 ? 1 : 0); L_ = []; if (u > 0.4) L_.push(["“Close your eyes, open them.”", 0, MUT]); if (u > 2.6) L_.push([c[0] ? "does it" : "does not", 1, c[0] ? NAVY : CRIM]); if (u > 4.2) L_.push(["“Squeeze my hand, let go.”", 0, MUT]); if (u > 6.2) L_.push([c[1] ? "does it" : "does not", 1, c[1] ? NAVY : CRIM]); }
    if (k === wk) return; wk = k; while (wg.firstChild) wg.removeChild(wg.firstChild); if (!L_) return; var left = f.word && f.wordSide === "R", x = left ? 24 : f.word ? W * 0.72 : W * 0.585, y = f.word ? H * 0.5 : 96; L_.forEach(function (l, i) { text(wg, x, y + i * 40, say(l[0], w), { size: 25, bold: l[1], col: l[2] }); });
  }
  function go(key, st, jump) {
    wk = "-"; var T = FACE_TESTS[key] || FACE_TESTS.rest; curKey = key; cur = views.map(function (V) { return T.make(V, ctx); }); var now = performance.now(), v = (st && st.view) || o.view || cur[0].view; if (two && !(st && st.view) && !o.view) v = cur[0].view === "half" ? "face" : cur[0].view; views.forEach(function (V) { V.view(v, now, jump); });
    var mks = (st && st.marks) || (o.marks && o.marks[key]) || null; views.forEach(function (V, i) { V.marks(null); if (mks && (!two || i === (st && st.on || 0))) setTimeout(function () { if (curKey === key && el.isConnected) V.marks(mks); }, reduced() || jump ? 0 : 1100); });
    for (var k in btns) btns[k].setAttribute("aria-pressed", String(k === key)); caption(cap, (st && st.cap) || (o.caps && o.caps[key]) || cur[0].cap, w); loop.speed(cur[0].speed || 1); loop.start(cur[0].pose);
  }
  loop = Loop(el, draw);
  if (o.controls !== false && keys.length > 1) { var bar = sh.bar("Parts of the examination"); keys.forEach(function (k) { if (FACE_TESTS[k]) btns[k] = button(bar, (o.labels && o.labels[k]) || FACE_TESTS[k].label, function () { idx = -1; go(k); }, steps ? "step-ctl" : ""); }); if (keys.some(function (k) { return FACE_TESTS[k] && FACE_TESTS[k].eyes && !/doll|cover|near/.test(k); }) && o.speed !== false) { var sg = h("div", "rg-seg", cap.side), a = button(sg, "Slow motion", function () { spd(true); }), b = button(sg, "Real speed", function () { spd(false); }); var spd = function (v) { ctx.slow = v; a.setAttribute("aria-pressed", String(v)); b.setAttribute("aria-pressed", String(!v)); }; spd(ctx.slow); } }
  go(o.start || (steps && steps.length ? "rest" : keys[0]), o.start || !steps ? null : { view: o.view || (FACE_TESTS[steps[0].test] && /eyes/.test(FACE_TESTS[steps[0].test].make(views[0], ctx).view) ? "eyes" : "face"), cap: o.cap }, true);
  el.__api = { steps: steps ? steps.length : 0, setStep: function (n) { if (!steps) return; n = clamp(Math.round(n) || 0, 0, steps.length); if (n === idx) return; idx = n; if (!n) go("rest", { view: o.view || "face", cap: o.cap }); else go(steps[n - 1].test, steps[n - 1]); }, destroy: sh.end([loop.stop]), test: function (k) { go(k); }, seek: function (t) { loop.pause(); views.forEach(function (V) { V.view(V.v, 0, true); }); loop.seek(t); } };
}
function autoTests(o) {
  if (o.pupils) return ["room", "dark", "bright", "swing"]; if (o.ptosis) return ["lids", "upgaze", "curtain", "ice"]; if (o.skew || o.cover) return ["ahead", "cover"]; if (o.face) return ["rest", "brows", "close", "teeth", "puff"];
  if (o.eyes || o.nyst) return ["ahead", "horizontal", "vertical", "follow"]; if (o.twitch || o.dysk) return ["rest"]; return ["rest", "brows", "close", "teeth", "tongue"];
}
/* a strip of EEG under the face, time-locked to the twitch of the option "twitch". A drawing of the relation, not a recording */
function Strip(fig, x, y, w, h_, o) {
  var q = o.twitch || { hz: 3, on: 45, off: 40 }, T = 8, g = mk("g", { transform: "translate(" + x + "," + y + ")" }, fig.svg), rows = [["Left side", 1], ["Right side", 0]].map(function (r, i) { text(g, -8, 24 + i * 44, i ? "R" : "L", { a: "end", size: 22, bold: 1, col: NAVY }); return { p: mk("path", { fill: "none", style: "stroke:" + (i ? GR3 : INK), "stroke-width": 2, "stroke-linejoin": "round" }, g), k: r[1], y: 18 + i * 44 }; });
  text(g, w, h_ + 18, "EEG over the two halves of the brain, 8 seconds", { a: "end", size: 20, col: MUT }); if (q.side === "L") rows.reverse().forEach(function (r, i) { r.k = i ? 0 : 1; });
  function noise(t, s) { return 2.2 * Math.sin(t * 57 + s) + 1.8 * Math.sin(t * 38.3 + s * 2.1) + 2.4 * Math.sin(t * 13.7 + s) + 1.6 * Math.sin(t * 81 + s * 3.3); }
  function sig(t, k) { var per = (q.on || 45) + (q.off || 40), tt = t + (q.from || 0) + 0.03, u = ((tt % per) + per) % per, v = noise(t, k * 3 + 1); if (k && u < (q.on || 45)) { var p = (u * (q.hz || 3)) % 1; v = v * 0.5 - 15 * Math.exp(-Math.pow((p - 0.1) / 0.035, 2)) + 8 * Math.exp(-Math.pow((p - 0.2) / 0.05, 2)) - 4 * Math.exp(-Math.pow((p - 0.45) / 0.14, 2)) + 3 * Math.sin(t * 95) * Math.exp(-Math.pow((p - 0.3) / 0.2, 2)); } else if (k) v = v * 0.7 + 6 * Math.sin(t * 9.4) + 3 * Math.sin(t * 5.1); return v; }
  return { at: function (t) { var t1 = Math.max(t, T); rows.forEach(function (r) { var d = "", n = 560; for (var i = 0; i <= n; i++) { var tt = t1 - T + T * i / n; if (tt > t) break; d += (i ? "L" : "M") + f1(w * i / n) + "," + f1(r.y + sig(tt, r.k)); } r.p.setAttribute("d", d || "M0,0"); }); } };
}
/* ==========================================================================
   6. SCENE "hints": head impulse, nystagmus in three gazes, alternate cover. Predict first, then see.
   Head impulse: 15 degrees in 0.16 s (peak near 180 degrees per second), shown about 16 times slower.
   Gain of the reflex 1 (normal) or 0.3 toward the lost side; the eyes then ride with the head and jump back with one saccade
   that starts 0.22 s after the head began to move, that is after it has stopped, so the examiner can see it.
   ========================================================================== */
var HINT_PATTERNS = {
  "normal": { hit: { R: 1, L: 1 }, nyst: "none", skew: null },
  "neuritis-r": { hit: { R: 0.3, L: 0.92 }, nyst: "left", skew: null }, "neuritis-l": { hit: { R: 0.92, L: 0.3 }, nyst: "right", skew: null },
  "central": { hit: { R: 1, L: 1 }, nyst: "changing", skew: { high: "L", pd: 3 } }, "central-r": { hit: { R: 1, L: 1 }, nyst: "changing", skew: { high: "R", pd: 3 } }, "central-l": { hit: { R: 1, L: 1 }, nyst: "changing", skew: { high: "L", pd: 3 } },
  "aica-l": { hit: { R: 0.92, L: 0.3 }, nyst: "changing", skew: { high: "R", pd: 4 } }, "aica-r": { hit: { R: 0.3, L: 0.92 }, nyst: "changing", skew: { high: "L", pd: 4 } }
};
var HIT = { amp: 15, dur: 0.16, lat: 0.008, sac: 0.24, T: 0.62, slow: 1 / 14 };
/* one impulse at time t (s) toward side sd (-1 right, +1 left): head, eye in head and gaze in space, degrees */
function impulse(t, sd, gain) {
  var head = HIT.amp * mj(t / HIT.dur), eye = -HIT.amp * gain * mj((t - HIT.lat) / HIT.dur), left = HIT.amp * (1 - gain), D = 0.03 + 0.0022 * left, s = left > 1.2 ? mj((t - HIT.sac) / D) : 0; eye -= left * s; return { head: sd * head, eye: sd * eye, gaze: sd * (head + eye), sac: left > 1.2 && t >= HIT.sac && t <= HIT.sac + D };
}
function mountHints(el, o) {
  o = assign({}, HINT_PATTERNS[o.pattern] || HINT_PATTERNS.normal, o); var g = function (v) { return v === "normal" || v == null ? 1 : v === "lost" ? 0.3 : +v; }, hit = { R: g((o.hit || {}).R), L: g((o.hit || {}).L) }, P = personOf(o), w = whoOf(o, P), sh = shell(el, "rg-hints"), W = o.w || 1100, H = o.h || 560, X0 = 610, TW = W - X0 - 30;
  var fig = Figure(el, W, H, say(o.aria || "{Her} head and eyes, seen from in front, during three bedside eye tests, with a trace of the movement beside it.", w)), V = FaceView(fig, { x: 0, y: 0, w: 560, h: H - 6, f: { l: 30, r: 30 } }, P, assign({}, o, { eyes: null, nyst: null, ptosis: null, face: null })), SK = coverModel(o); V.lab([say("{her} right", w), say("{her} left", w)]);
  var side = mk("g", {}, fig.svg), cap = sh.cap(), bar = sh.bar("Bedside eye tests"), cur = null, idx = -1, tests = o.only ? [].concat(o.only) : ["hit", "nyst", "skew"], sideSel = "R", loop, btn = {}, showTrace = false, legend = null, trace = [], ans = {};
  var nyLes = eyePattern({ nyst: o.nyst, eyes: o.eyes }), NTL = window.EyeKit.timeline(nyLes, { steps: [{ h: 0, d: 0.5 }, { h: -28, d: 3.5 }, { h: 0, d: 3.5 }, { h: 28, d: 3.5 }], loop: true, home: false }), NS_ = [{ k: "R", h: -28, t0: 1.1 }, { k: "C", h: 0, t0: 4.6 }, { k: "L", h: 28, t0: 8.1 }];
  function eyeAt(t) { var s = NTL.at(t), x = extraNyst(o, t); return { h: (s.rightDeg + s.leftDeg) / 2, v: x.v, s: s, x: x }; }
  /* which part of the beat is fast: compare with a moment earlier */
  function fast(t, vert) { var a = eyeAt(t - 0.008), b = eyeAt(t + 0.008), d = Math.abs(vert ? b.v - a.v : b.h - a.h) / 0.016; return d > 16; }
  var vertical = o.nyst === "up" || o.nyst === "down";
  var TESTS = {
    hit: { label: "Head impulse", q: "“Keep your eyes on my nose.” One small, quick turn. Will the eyes stay on the target?", ask: ["They stay", "They slip and jump back"],
      dur: 1.35, view: "half", draw: function (t) {
        var n = Math.floor(t / 11.2), u = t - n * 11.2, sd = sideSel === "R" ? -1 : 1, k = hit[sideSel], tt = (u - 1.0) * HIT.slow, f = impulse(clamp(tt, 0, HIT.T), sd, k), back = step(u, 9.6, 1.0); return { m: { yaw: f.head * (1 - back), eyes: { rightDeg: f.eye * (1 - back), leftDeg: f.eye * (1 - back), rightV: 0, leftV: 0, torsion: 0, pupil: 1 }, noblink: 1 }, ms: tt };
      }, trace: function () {
        var sd = sideSel === "R" ? -1 : 1, k = hit[sideSel], TR = Trace(side, fig.defs, { x: X0 + 40, y: 96, w: TW - 50, h: 290, t0: 0, t1: 0.6, y0: -4, y1: 18, yt: [[0, "0°", 1], [15, "15°"]], xt: [[0, "0"], [0.2, "200"], [0.4, "400"], [0.6, "600 ms", "end"]], ylab: "Turned toward {her} ".replace("{her}", w[0]) + (sideSel === "R" ? "right" : "left"), series: [{ f: function (t) { return Math.abs(impulse(t, sd, k).head); }, col: GR3, w: 4 }, { f: function (t) { return impulse(t, sd, k).gaze * sd; }, col: BLUE, w: 4, hot: function (t) { return impulse(t, sd, k).sac; } }] });
        text(side, X0 + 40 + TR.X(0.56), 96 + TR.Y(15) - 14, "head", { a: "end", col: MUT, size: 22 }); var a = 15 * (1 - k); text(side, X0 + 40 + TR.X(0.56), 96 + TR.Y(0) - 14, "line of sight", { a: "end", col: BLUE, size: 22 }); if (a > 1.2) text(side, X0 + 40 + TR.X(HIT.sac) + 34, 96 + TR.Y(a * 0.55) + 6, "catch-up jump", { col: CRIM, size: 22 }); return [TR];
      }, clock: function (t) { return (((t % 11.2) - 1.0) * HIT.slow); }, verdict: function () { return hit[sideSel] > 0.8 ? "The eyes stay on the target. The reflex to {her} " + (sideSel === "R" ? "right" : "left") + " works." : "The eyes ride with the head, then jump back. The reflex to {her} " + (sideSel === "R" ? "right" : "left") + " is lost."; } },
    nyst: { label: "Nystagmus", q: "“Look to your right, straight ahead, to your left.” Does the quick beat change its direction?", ask: ["Same direction", "It changes", "No nystagmus"], view: "eyes", draw: function (t) { var u = t * 0.45, s = NTL.at(u), x = extraNyst(o, u); s = assign({}, s, { rightV: s.rightV + x.v, leftV: s.leftV + x.v, torsion: s.torsion + x.tor }); return { m: { eyes: s, noblink: 1 }, tm: u, target: { h: s.targetDeg } }; },
      trace: function () {
        var gp = 22, wd = (TW - 2 * gp) / 3, amp = 4.2; return NS_.map(function (q, i) { var x = X0 + 16 + i * (wd + gp), mid = 0, n = 0; for (var t = q.t0; t < q.t0 + 2; t += 0.02) { mid += vertical ? eyeAt(t).v : eyeAt(t).h; n++; } mid /= n; text(side, x + wd / 2, 74, ["looking right", "ahead", "looking left"][i], { a: "middle", size: 21, col: INK });
          var TR = Trace(side, fig.defs, { x: x, y: 96, w: wd, h: 230, t0: 0, t1: 2, y0: -amp, y1: amp, n: 700, series: [{ f: function (t) { return (vertical ? eyeAt(q.t0 + t).v : eyeAt(q.t0 + t).h) - mid; }, col: BLUE, w: 3.4, hot: function (t) { return fast(q.t0 + t, vertical); } }] }); TR.seg = q; return TR; });
      }, foot: function () { text(side, X0 + 16, 362, [[vertical ? "Up on the trace = eyes up." : "Up on the trace = eyes to " + w[0] + " left.", 0, MUT]], { size: 21 }); text(side, X0 + 16, 392, [["slow drift", 0, BLUE], ["   "], ["quick beat", 0, CRIM], ["   2 seconds each", 0, MUT]], { size: 21 }); },
      verdict: function () { return { none: "No nystagmus in any direction of gaze.", changing: "The beat goes right when {she} looks right and left when {she} looks left: it changes direction. A sign from the brain.", right: "The beat goes to {her} right in every direction of gaze, strongest looking right. The left side is the weak one.", left: "The beat goes to {her} left in every direction of gaze, strongest looking left. The right side is the weak one.", up: "The beat goes up. Vertical nystagmus comes from the brain.", down: "The beat goes down. Vertical nystagmus comes from the brain.", "tor-r": "The top of both eyes beats toward {her} right shoulder. Pure twisting comes from the brain.", "tor-l": "The top of both eyes beats toward {her} left shoulder. Pure twisting comes from the brain." }[o.nyst || "none"]; } },
    skew: { label: "Alternate cover", q: "Cover one eye, then the other. Does the uncovered eye move up or down?", ask: ["It stays still", "It moves up or down"], view: "eyes", draw: function (t) { var u = t % (0.8 + SK.period * 6), T_ = coverTest({ o: assign({}, o) }), f = T_.frame(u); return { m: f.m, cover: f.cover, ts: u }; },
      trace: function () { var T = 0.8 + SK.period * 4, lim = Math.max(3, SK.V * 1.5); return ["R", "L"].map(function (k, i) { var y = 86 + i * 158, B = []; for (var n = 0; n < 4; n++) if ((n % 2 ? "L" : "R") === k) B.push([0.8 + n * SK.period, Math.min(T, 0.8 + (n + 1) * SK.period), GR2, 0.5]); var TR = Trace(side, fig.defs, { x: X0 + 40, y: y, w: TW - 50, h: 118, t0: 0, t1: T, y0: -lim, y1: lim, bands: B, yt: [[0, null, 1]], series: [{ f: function (t) { return SK.at(t)[k].v; }, col: BLUE, w: 3.6, hot: function (t) { if (t < 0.8) return false; var u = (t - 0.8) % SK.period; return SK.V > 0 && SK.covered(t) !== k && u > 0.31 && u < 0.38; } }] }); text(side, X0 + 28, y + 66, k, { a: "end", bold: 1, col: NAVY, size: 24 }); return TR; }); },
      foot: function () { text(side, X0 + 40, 412, [["Grey = covered. Up on the trace = eye higher.", 0, MUT]], { size: 21 }); }, verdict: function () { var k = SK.high, l = k === "L" ? "left" : "right", r = k === "L" ? "right" : "left"; return SK.V < 0.4 ? "Neither eye moves up or down: no skew." : "The " + l + " eye comes down, the " + r + " eye comes up: skew, with the " + l + " eye higher. A sign from the brain."; } }
  };
  function draw(t) {
    var T = TESTS[cur], f = T.draw(t); V.cam.tick(performance.now()); var z = V.state(t, f.m); V.set(z); V.light({ amb: 0.5 }); V.cover(f.cover ? f.cover[0] : 0, f.cover ? f.cover[1] : 0); V.ice("L", 0); V.finger("L", 0, 0); V.ruler(false);
    trace.forEach(function (TR) { if (cur === "hit") { var m = T.clock(t); TR.upto(showTrace && m > 0 ? m : -1, 1); if (m >= HIT.T) TR.all(); } else if (cur === "nyst") { var u = f.tm % 11, a = u - TR.seg.t0; if (f.tm > 11 || a > 2) TR.all(); else TR.upto(a, 1); } else { if (t > 0.8 + SK.period * 6) TR.all(); else TR.upto(f.ts, 1); } });
  }
  function clearSide() { while (side.firstChild) side.removeChild(side.firstChild); Array.prototype.slice.call(fig.defs.querySelectorAll('clipPath[id^="rt"]')).forEach(function (c) { c.parentNode.removeChild(c); }); trace = []; }
  /* phase 0: question; 1: watch; 2: trace and verdict */
  function go(key, phase, jump) {
    var ch = key !== cur; cur = key; showTrace = phase > 1; clearSide(); var T = TESTS[key]; V.view(key === "hit" ? "face" : "eyes", performance.now(), jump);
    text(side, X0, 34, T.label + (key === "hit" ? ", to " + w[0] + " " + (sideSel === "R" ? "right" : "left") : ""), { bold: 1, size: 27, col: NAVY });
    if (phase < 2) { var g_ = mk("g", { "class": "rg-in" }, side); T.ask.forEach(function (a, i) { var y = 110 + i * 62, on = ans[key] === i, r = mk("g", { style: "cursor:pointer", role: "button", tabindex: "0", "aria-pressed": String(on) }, g_); mk("rect", { x: X0, y: y - 30, width: TW, height: 50, fill: on ? "var(--nv-band,#ECE8DD)" : "transparent" }, r); text(r, X0 + 12, y + 3, [["ABC"[i], 1, NAVY], ["   " + a]], { size: 25 }); mk("path", { d: "M" + X0 + "," + (y + 21) + "h" + TW, style: "stroke:" + HAIR, "stroke-width": 1.5 }, r); r.addEventListener("click", function (e) { e.stopPropagation(); ans[key] = i; go(key, Math.max(1, phase), true); }); }); text(g_, X0, 100 + T.ask.length * 62 + 26, phase ? "In slow motion. Answer first, then the trace." : "What do you expect?", { size: 21, col: MUT, it: 1 }); }
    else { trace = T.trace(); if (T.foot) T.foot(); }
    caption(cap, phase > 1 ? (typeof T.verdict === "function" ? T.verdict() : "") : T.q, w); for (var k in btn) if (TESTS[k]) btn[k].setAttribute("aria-pressed", String(k === key)); if (btn.see) { btn.see.textContent = phase > 1 ? "Hide the trace" : "Show the trace"; btn.see.setAttribute("aria-pressed", String(phase > 1)); } if (btn.sR) { btn.sR.style.display = btn.sL.style.display = key === "hit" ? "" : "none"; btn.sR.setAttribute("aria-pressed", String(sideSel === "R")); btn.sL.setAttribute("aria-pressed", String(sideSel === "L")); }
    cur_ph = phase; loop.start(key === "hit" ? (phase > 1 ? 9.4 : 5.2) : key === "nyst" ? 30 : 40);
  }
  var cur_ph = 0; loop = Loop(el, draw);
  tests.forEach(function (k) { if (tests.length > 1) btn[k] = button(bar, TESTS[k].label, function () { idx = -1; go(k, 1); }, "step-ctl"); }); var seg = h("div", "rg-seg", bar); btn.sR = button(seg, "To the right", function () { sideSel = "R"; go("hit", cur_ph); }, "step-ctl"); btn.sL = button(seg, "To the left", function () { sideSel = "L"; go("hit", cur_ph); }, "step-ctl"); btn.see = button(bar, "Show the trace", function () { go(cur, cur_ph > 1 ? 1 : 2); }, "step-ctl"); button(cap.side, "Again", function () { go(cur, cur_ph); });
  /* presenter steps: hit right (watch, trace), hit left (watch, trace), nystagmus (watch, trace), cover (watch, trace) */
  var S = []; tests.forEach(function (k) { if (k === "hit") { (o.sides || ["R", "L"]).forEach(function (s) { S.push([k, 1, s], [k, 2, s]); }); } else S.push([k, 1], [k, 2]); });
  sideSel = (o.sides || ["R"])[0]; go(tests[0], 0, true);
  el.__api = { steps: S.length, setStep: function (n) { n = clamp(Math.round(n) || 0, 0, S.length); if (n === idx) return; idx = n; if (!n) { sideSel = (o.sides || ["R"])[0]; go(tests[0], 0); return; } var s = S[n - 1]; if (s[2]) sideSel = s[2]; go(s[0], s[1]); }, destroy: sh.end([loop.stop]), seek: function (t) { loop.pause(); V.view(V.v, 0, true); loop.seek(t); } };
}
/* ==========================================================================
   7. THE FIGURE. A jointed skeleton in centimeters (x to the patient's left, y up, z forward; body segments after Drillis and Contini),
   projected to the front or to the side and drawn as hulls of spheres in four soft tones.
   ========================================================================== */
function vadd(a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
function vmix(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function vcross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vdot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vrot(v, k, deg) { var c = Math.cos(deg * DEG), s = Math.sin(deg * DEG), x = vcross(k, v), d = vdot(k, v) * (1 - c); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; }
/* axes of a segment: yaw to the patient's left, pitch forward, roll to the patient's left */
function axes(y, p, r, base) {
  var X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1]; Y = vrot(Y, X, p); Z = vrot(Z, X, p); X = vrot(X, [0, 0, 1], -r); Y = vrot(Y, [0, 0, 1], -r); Z = vrot(Z, [0, 0, 1], -r); X = vrot(X, [0, 1, 0], y); Y = vrot(Y, [0, 1, 0], y); Z = vrot(Z, [0, 1, 0], y);
  if (base) { var f = function (v) { return [v[0] * base.x[0] + v[1] * base.y[0] + v[2] * base.z[0], v[0] * base.x[1] + v[1] * base.y[1] + v[2] * base.z[1], v[0] * base.x[2] + v[1] * base.y[2] + v[2] * base.z[2]]; }; X = f(X); Y = f(Y); Z = f(Z); }
  return { x: X, y: Y, z: Z };
}
function loc(o, A, x, y, z) { return [o[0] + A.x[0] * x + A.y[0] * y + A.z[0] * z, o[1] + A.x[1] * x + A.y[1] * y + A.z[1] * z, o[2] + A.x[2] * x + A.y[2] * y + A.z[2] * z]; }

/* outline of the convex hull of circles [x, y, r] */
function hull(C) {
  if (C.length === 2) {
    var a = C[0], b = C[1], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= Math.abs(a[2] - b[2]) + 1e-6) { var c = a[2] > b[2] ? a : b; return "M" + f1(c[0] - c[2]) + "," + f1(c[1]) + "a" + f1(c[2]) + "," + f1(c[2]) + " 0 1 0 " + f1(2 * c[2]) + ",0a" + f1(c[2]) + "," + f1(c[2]) + " 0 1 0 " + f1(-2 * c[2]) + ",0Z"; }
    var th = Math.atan2(b[1] - a[1], b[0] - a[0]), al = Math.acos(clamp((a[2] - b[2]) / d, -1, 1)), p = function (q, s) { return f1(q[0] + q[2] * Math.cos(th + s * al)) + "," + f1(q[1] + q[2] * Math.sin(th + s * al)); };
    return "M" + p(a, 1) + "A" + f1(a[2]) + "," + f1(a[2]) + " 0 " + (al < Math.PI / 2 ? 1 : 0) + " 1 " + p(a, -1) + "L" + p(b, -1) + "A" + f1(b[2]) + "," + f1(b[2]) + " 0 " + (al < Math.PI / 2 ? 0 : 1) + " 1 " + p(b, 1) + "Z";
  }
  var P = [], n = 26; C.forEach(function (c) { for (var i = 0; i < n; i++) { var t = i / n * 2 * Math.PI; P.push([c[0] + c[2] * Math.cos(t), c[1] + c[2] * Math.sin(t)]); } }); P.sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; });
  function half(Q) { var H = []; Q.forEach(function (q) { while (H.length > 1) { var u = H[H.length - 2], v = H[H.length - 1]; if ((v[0] - u[0]) * (q[1] - u[1]) - (v[1] - u[1]) * (q[0] - u[0]) <= 0) H.pop(); else break; } H.push(q); }); H.pop(); return H; }
  return poly(half(P).concat(half(P.reverse())), true);
}

var REST = { root: null, pel: [0, 0, 0], tr: [0, 0, 0], up: 0, neck: [0, 0, 0],                                 /* triples: yaw, pitch, roll */
  armR: { f: 2, a: 6, r: 8, e: 10, p: 80, w: 0, g: 0.35 }, armL: { f: 2, a: 6, r: 8, e: 10, p: 80, w: 0, g: 0.35 }, legR: { f: 0, a: 1.5, r: 6, k: 0, d: 0, t: 0 }, legL: { f: 0, a: 1.5, r: 6, k: 0, d: 0, t: 0 }, shR: 0, shL: 0 };
function posed(o) { var p = assign({}, REST, o); ["armR", "armL", "legR", "legL"].forEach(function (k) { p[k] = assign({}, REST[k], o[k]); }); return p; }
function mixPose(a, b, t) {                                                 /* between two poses */
  if (typeof a === "number") return lerp(a, b, t); if (Array.isArray(a)) return a.map(function (v, i) { return lerp(v, b[i], t); }); if (a == null || b == null) return t < 0.5 ? a : b; if (typeof a === "object") { var o = {}; for (var k in a) o[k] = mixPose(a[k], b[k] === undefined ? a[k] : b[k], t); return o; } return t < 0.5 ? a : b;
}
/* middle joint of a two-link limb from a to b with a hint for the direction of the bend */
function reach(a, b, l1, l2, pole) {
  var d = vadd(b, a, -1), D = Math.hypot(d[0], d[1], d[2]) || 1e-6, m = (l1 + l2) * 0.9995, u, k, x, y; if (D > m) { d = [d[0] * m / D, d[1] * m / D, d[2] * m / D]; D = m; } u = [d[0] / D, d[1] / D, d[2] / D]; x = (l1 * l1 - l2 * l2 + D * D) / (2 * D); y = Math.sqrt(Math.max(0, l1 * l1 - x * x)); k = vadd(pole, u, -vdot(pole, u)); var K = Math.hypot(k[0], k[1], k[2]) || 1; k = [k[0] / K, k[1] / K, k[2] / K]; return { mid: vadd(vadd(a, u, x), k, y), end: vadd(a, d) };
}
function unit(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
/* skeleton: joints from a pose. Ht stature in cm. A limb may have "ik": the place of its wrist or ankle, and "pole": where the elbow or knee points */
function skeleton(p, Ht) {
  var L = { foot: 0.039 * Ht, sh: 0.246 * Ht, th: 0.245 * Ht, hip: 0.05 * Ht, tr: 0.297 * Ht, ua: 0.186 * Ht, fa: 0.146 * Ht, ha: 0.108 * Ht, sw: 0.1 * Ht }, J = { L: L }, R0 = p.root || [0, 0.53 * Ht, 0], Pe = axes(p.pel[0], p.pel[1], p.pel[2]), Tr = axes(p.tr[0], p.tr[1], p.tr[2]), Up = axes(p.tr[0], p.tr[1] + (p.up || 0), p.tr[2]);
  J.P = R0; J.Pe = Pe; J.Tr = Tr; J.Up = Up; J.waist = loc(R0, Tr, 0, L.tr * 0.36, 0); J.chest = loc(J.waist, axes(p.tr[0], p.tr[1] + (p.up || 0) * 0.5, p.tr[2]), 0, L.tr * 0.34, 0.6); J.C7 = loc(J.chest, Up, 0, L.tr * 0.30, -1.4);
  var Nk = axes(p.neck[0], p.neck[1], p.neck[2]); J.Nk = Nk; J.head = loc(loc(vadd(J.C7, Up.y, -1.2), axes(p.tr[0] + p.neck[0] * 0.3, lerp(p.tr[1] + (p.up || 0), p.neck[1], 0.6) + 8, lerp(p.tr[2], p.neck[2], 0.5)), 0, 0.068 * Ht, 1.2), Nk, 0, 0.032 * Ht, 0);
  ["R", "L"].forEach(function (k) {
    var sd = k === "R" ? -1 : 1, a = p["arm" + k], g = p["leg" + k], S = loc(J.C7, Up, sd * (L.sw - 0.6 - 0.25 * Math.max(0, p["sh" + k])), -0.022 * Ht + (p["sh" + k] || 0), 1.2), u = [0, -1, 0], w = [0, 0, 1], q;
    u = vrot(u, [1, 0, 0], -a.f); w = vrot(w, [1, 0, 0], -a.f); u = vrot(u, [0, 0, 1], sd * a.a); w = vrot(w, [0, 0, 1], sd * a.a); w = vrot(w, u, sd * a.r);
    var g3 = function (v) { return [v[0] * Up.x[0] + v[1] * Up.y[0] + v[2] * Up.z[0], v[0] * Up.x[1] + v[1] * Up.y[1] + v[2] * Up.z[1], v[0] * Up.x[2] + v[1] * Up.y[2] + v[2] * Up.z[2]]; }; u = g3(u); w = g3(w);
    var El, ax, v, w2, Wr; if (a.ik) { var q1 = reach(S, a.ik, L.ua, L.fa, a.pole || [sd * 0.6, -0.4, -0.7]); El = q1.mid; Wr = q1.end; u = unit(vadd(El, S, -1)); v = unit(vadd(Wr, El, -1)); ax = unit(vcross(u, v)); if (Math.abs(vdot(u, v)) > 0.9995) ax = unit(vcross(u, [0, 1, 0.3])); w2 = unit(vcross(ax, v)); } else { El = vadd(S, u, L.ua); ax = vcross(u, w); v = vrot(u, ax, a.e); w2 = vrot(w, ax, a.e); Wr = vadd(El, v, L.fa); } var n = vrot(w2, v, -sd * (a.p || 0)), lat = vcross(v, n), hd = vrot(v, lat, -(a.w || 0)), n2 = vrot(n, lat, -(a.w || 0));
    J["S" + k] = S; J["E" + k] = El; J["W" + k] = Wr; J["hd" + k] = hd; J["hn" + k] = n2; J["hl" + k] = lat; J["ud" + k] = u; J["fd" + k] = v;
    var H = loc(R0, Pe, sd * L.hip, 0, 0); u = [0, -1, 0]; w = [0, 0, 1]; u = vrot(u, [1, 0, 0], -g.f); w = vrot(w, [1, 0, 0], -g.f); u = vrot(u, [0, 0, 1], sd * g.a); w = vrot(w, [0, 0, 1], sd * g.a); w = vrot(w, u, -sd * g.r);
    q = function (v_) { return [v_[0] * Pe.x[0] + v_[1] * Pe.y[0] + v_[2] * Pe.z[0], v_[0] * Pe.x[1] + v_[1] * Pe.y[1] + v_[2] * Pe.z[1], v_[0] * Pe.x[2] + v_[1] * Pe.y[2] + v_[2] * Pe.z[2]]; }; u = q(u); w = q(w);
    var Kn, ax2, s, An, fd, up_; if (g.ik) { var q2 = reach(H, g.ik, L.th, L.sh, g.pole || [sd * 0.08, 0.1, 1]), ya = (p.pel[0] + sd * g.r) * DEG; Kn = q2.mid; An = q2.end; s = unit(vadd(An, Kn, -1)); fd = vrot([Math.sin(ya), 0, Math.cos(ya)], [Math.cos(ya), 0, -Math.sin(ya)], -(g.tip || 0)); up_ = vrot([0, 1, 0], [Math.cos(ya), 0, -Math.sin(ya)], -(g.tip || 0)); ax2 = vcross(fd, up_); ax2 = [-ax2[0], -ax2[1], -ax2[2]]; }
    else { Kn = vadd(H, u, L.th); ax2 = vcross(u, w); s = vrot(u, ax2, -g.k); var ws = vrot(w, ax2, -g.k); An = vadd(Kn, s, L.sh); fd = vrot(ws, ax2, g.d); up_ = vrot([-s[0], -s[1], -s[2]], ax2, g.d); }
    J["H" + k] = H; J["K" + k] = Kn; J["A" + k] = An; J["foot" + k] = fd; J["fu" + k] = up_; J["fl" + k] = ax2; J["heel" + k] = vadd(vadd(An, up_, -L.foot + 2.6), fd, -3.4); J["ball" + k] = vadd(vadd(An, up_, -L.foot + 1.7), fd, 11.5); var td = vrot(fd, ax2, g.t || 0); J["toe" + k] = vadd(J["ball" + k], td, 6.4); J["td" + k] = td;
  });
  return J;
}
/* lowest point of a foot above the floor */
function footLow(J, k) { return Math.min(J["heel" + k][1] - 2.6, J["ball" + k][1] - 1.7, J["toe" + k][1] - 1.5); }

/* ---- the drawing. View: { az: 0 front, 90 seen from the patient's right (faces right), -90 seen from the left (faces left), S px per cm, x, y: screen place of the origin on the floor } ---- */
function Man(parent, P, o) {
  o = assign({ az: 0, S: 3.1, x: 400, y: 560, ht: P.sex === "f" ? 165 : 176, cloth: "day", D: 460 }, o); var pid = "rm" + (++UID) + "-", node = mk("g", {}, parent), K = P.skin, gray = o.gray, ink = "#22303F", fem = P.sex === "f" ? 0.92 : 1, B = P.build || 1;
  var ca = Math.cos(o.az * DEG), sa = Math.sin(o.az * DEG), ox = 0;
  var ce = Math.cos((o.el == null ? 6 : o.el) * DEG), se = Math.sin((o.el == null ? 6 : o.el) * DEG);
  function pj(p, r) { var pz = p[2] - ox, dx = p[0] * ca + pz * sa, dz = pz * ca - p[0] * sa, s = o.D / (o.D - dz) * o.S; return [o.x + dx * s, o.y - (p[1] * ce - dz * se) * s, (r || 0) * s, dz * ce + p[1] * se * 0.2]; }
  function shades(c, deep) { return [mix(c, ink, deep || 0.24), mix(c, ink, 0.13), mix(c, ink, 0.05), mix(c, "#FFFFFF", 0.07)]; }
  var COL = gray ? { skin: shades("#C3CCD5"), shirt: shades("#B9C3CE"), pants: shades("#A3AFBB"), shoe: shades("#8A99A8"), line: "#6B7B8B", under: shades("#B9C3CE") } : { skin: [K.k2, mix(K.k2, K.k3, 0.6), K.k3, mix(K.k3, K.k4, 0.75)], shirt: shades(o.shirt || (o.cloth === "gown" ? "#CFDDE7" : "#8FA9BF")), pants: shades(o.pants || (o.cloth === "gown" ? "#CFDDE7" : "#4A5E75")), shoe: shades(o.bare ? K.k3 : "#39434F"), line: "#2B3A4A", under: null };
  var skL = gray ? "#6B7B8B" : K.ln, parts = {}, order = "";
  function part(id, col, line, lw) { var g = mk("g", {}, node), a = [mk("path", { fill: line, opacity: 0.85 }, g)]; for (var i = 0; i < 4; i++) a.push(mk("path", { fill: col[i] }, g)); parts[id] = { g: g, p: a, lw: lw || 1.5, x: mk("path", { fill: "none", stroke: line, "stroke-width": 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.55 }, g) }; return parts[id]; }
  /* links: lists of spheres [point, radius]; every link is a hull */
  function draw(id, links, depth, extra) {
    var q = parts[id], L_ = links.map(function (l) { return l.map(function (s) { return pj(s[0], s[1]); }); }), T = [[1, 0], [0.91, 0.09], [0.79, 0.21], [0.62, 0.36]], z = 0, n = 0; L_.forEach(function (l) { l.forEach(function (c) { z += c[3]; n++; }); }); q.z = z / n + (depth || 0);
    q.p[0].setAttribute("d", L_.map(function (l) { return hull(l.map(function (c) { return [c[0], c[1], c[2] + q.lw]; })); }).join(""));
    T.forEach(function (t, i) { q.p[i + 1].setAttribute("d", L_.map(function (l) { return hull(l.map(function (c) { return [c[0] - c[2] * t[1] * 0.86, c[1] - c[2] * t[1] * 0.5, c[2] * t[0]]; })); }).join("")); }); q.x.setAttribute("d", extra || "M0,0");
  }
  function ln(pts) { return spl(pts.map(function (p) { return pj(p); }), false); }
  var gown = o.cloth === "gown";
  ["R", "L"].forEach(function (k) { part("leg" + k, gown ? COL.skin : COL.pants, gown ? skL : COL.line); part("foot" + k, COL.shoe, o.bare ? skL : "#1C242D"); part("arm" + k, COL.skin, skL); part("slv" + k, COL.shirt, COL.line); part("hand" + k, COL.skin, skL, 1.2); });
  part("neck", COL.skin, skL); part("hips", gown ? COL.shirt : COL.pants, COL.line); part("torso", COL.shirt, COL.line); part("collar", COL.skin, gray ? COL.line : mix(COL.shirt[0], ink, 0.35), 2.4); parts.collar.p[0].setAttribute("opacity", 0.9);
  /* a level of the trunk: a rounded box, a = half width, b = half depth, r = corner, z = how far forward */
  function sec(c, A, a, b, r, z) { var out = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { out.push([loc(c, A, q[0] * Math.max(0, a - r), 0, (z || 0) + q[1] * Math.max(0, b - r)), r]); }); return out; }
  var hg = mk("g", {}, node), head = null, prof = null, hs = 0.012; parts.head = { g: hg, z: 0 };
  if (gray) { mk("ellipse", { cx: 0, cy: 0, rx: 9.0, ry: 12.0, fill: COL.line }, hg); mk("ellipse", { cx: 0, cy: 0, rx: 8.6, ry: 11.6, fill: COL.skin[2] }, hg); mk("ellipse", { cx: -1.6, cy: -2, rx: 6, ry: 8.4, fill: COL.skin[3], opacity: 0.7 }, hg); }
  else if (Math.abs(o.az) < 45) head = Head(hg, P, { mode: "mini", body: false }); else prof = Profile(hg, P);
  function hand(J, k, g) { g = g || 0;                                                    /* palm and five fingers; g: 0 open flat, 1 fist */
    var W = J["W" + k], d = J["hd" + k], n = J["hn" + k], l = J["hl" + k], sd = k === "R" ? 1 : -1, s = J.L.ha / 19 * fem, at = function (a, b, c) { return vadd(vadd(vadd(W, d, a * s), l, sd * b * s), n, c * s); }, out = [[[W, 2.7 * fem], [at(8.6, 3.0, 0), 1.35], [at(8.4, -3.0, 0), 1.35], [at(3, 0, 0), 2.4]]];
    [2.9, 1.0, -0.9, -2.7].forEach(function (b, i) { var ln_ = [4.3, 4.8, 4.5, 3.5][i], c1 = g * 70 * DEG, c2 = g * 150 * DEG, p0 = at(8.6, b, 0), dd = function (c) { return [d[0] * Math.cos(c) + n[0] * Math.sin(c), d[1] * Math.cos(c) + n[1] * Math.sin(c), d[2] * Math.cos(c) + n[2] * Math.sin(c)]; }, p1 = vadd(p0, dd(c1), ln_ * s), p2 = vadd(p1, dd(c2), ln_ * 0.86 * s); out.push([[p0, 1.02], [p1, 0.94]], [[p1, 0.94], [p2, 0.8]]); });
    var t0 = at(2.2, 3.0, 0.5), t1 = at(5.2, 5.4 - 1.6 * g, 1.2 + 1.8 * g), t2 = at(8.4, 6.0 - 3.6 * g, 1.6 + 3 * g); out.push([[t0, 1.6], [t1, 1.15]], [[t1, 1.15], [t2, 0.95]]); return out;
  }
  function set(p, face) {
    var J = skeleton(p, o.ht); ox = o.follow ? J.P[2] : (o.z0 || 0); var L = J.L, f = fem * B;
    ["R", "L"].forEach(function (k) {
      var sd = k === "R" ? -1 : 1, S = J["S" + k], E = J["E" + k], W = J["W" + k], H = J["H" + k], Kn = J["K" + k], A = J["A" + k], dn = o.az > 45 ? (k === "R" ? 9 : -9) : o.az < -45 ? (k === "L" ? 9 : -9) : 0;
      var bend = vmix(vmix(S, E, 0.93), vmix(E, W, 0.07), 0.5);
      draw("arm" + k, [[[vmix(S, E, 0.35), 4.3 * f], [bend, 3.8 * f]], [[bend, 3.8 * f], [vmix(E, W, 0.22), 4.0 * f]], [[vmix(E, W, 0.22), 4.0 * f], [vmix(E, W, 0.62), 3.2 * f]], [[vmix(E, W, 0.62), 3.2 * f], [W, 2.6 * f]]], dn);
      draw("slv" + k, [[[vadd(S, J.Up.y, 0.3), 6.0 * f], [vmix(S, E, 0.3), 5.6 * f]], [[vmix(S, E, 0.3), 5.6 * f], [vmix(S, E, 0.60), 5.5 * f]]], dn + 0.6);
      draw("hand" + k, hand(J, k, p["arm" + k].g), dn + 0.8);
      var r = gown ? 0.9 : 1.06, kb = vmix(vmix(H, Kn, 0.95), vmix(Kn, A, 0.05), 0.5);
      draw("leg" + k, [[[H, 9.2 * f * r], [vmix(H, Kn, 0.4), 8.0 * f * r]], [[vmix(H, Kn, 0.4), 8.0 * f * r], [kb, 6.1 * f * r]], [[kb, 6.1 * f * r], [vmix(Kn, A, 0.28), 6.1 * f * r]], [[vmix(Kn, A, 0.28), 6.1 * f * r], [vmix(Kn, A, gown ? 1 : 0.93), (gown ? 3.9 : 5.4) * f]]], o.az < 45 && o.az > -45 && p["leg" + k].f < 50 && !p["leg" + k].ik ? -9 : dn * 0.7);
      var fl = J["fl" + k], hl = J["heel" + k], bl = J["ball" + k], to = J["toe" + k], am = vadd(A, J["fu" + k], -1); draw("foot" + k, [[[A, 3.7 * f], [hl, 3.0]], [[A, 3.6 * f], [vadd(bl, fl, 1.6), 2.0], [vadd(bl, fl, -1.6), 2.0], [hl, 2.7]], [[vadd(bl, fl, 1.7), 2.0], [vadd(bl, fl, -1.7), 2.0], [vadd(to, fl, 1.1), 1.55], [vadd(to, fl, -1.1), 1.55]]], dn * 0.7 + (o.az ? -0.5 : 3));
    });
    var wa = J.waist, ch = J.chest, c7 = J.C7, XU = J.Up.x, bel = (P.belly || 0), front = Math.abs(o.az) < 45, w_ = P.sex === "f" ? [0.97, 0.86, 0.89] : [1, 1, 1], pl = function (y) { return loc(J.P, J.Pe, 0, y, 0); }, tl = function (y) { return loc(J.P, J.Tr, 0, y, 0); };
    var hp = [sec(pl(9), J.Pe, 15.4 * w_[1], 10.4, 7, -0.6).concat(sec(pl(-1), J.Pe, 17.2 * w_[0], 12.0, 8, -1.2)), sec(pl(-1), J.Pe, 17.2 * w_[0], 12.0, 8, -1.2).concat([[J.HR, 9.2 * f], [J.HL, 9.2 * f]])];
    if (gown) { var ux = vadd(vmix(J.HR, J.KR, 0.74), J.Pe.x, -1.5), uy = vadd(vmix(J.HL, J.KL, 0.74), J.Pe.x, 1.5); hp.push([[vadd(J.HR, J.Pe.x, -1), 10.4 * f], [vadd(J.HL, J.Pe.x, 1), 10.4 * f], [vadd(ux, J.Pe.x, -7.5), 2.6], [vadd(uy, J.Pe.x, 7.5), 2.6], [vadd(ux, J.Pe.z, 7), 2.6], [vadd(uy, J.Pe.z, 7), 2.6], [vadd(ux, J.Pe.z, -7.5), 2.6], [vadd(uy, J.Pe.z, -7.5), 2.6]]); }
    draw("hips", hp, gown ? 7 : front ? -0.6 : -0.4);
    var s0 = sec(tl(0.5), J.Tr, 17.4 * w_[0], 12.0, 3.4, -0.8), s1 = sec(tl(9), J.Tr, 16.6 * w_[0], 11.7, 8, -0.8), s2 = sec(wa, J.Tr, 14.7 * w_[1], 10.3 + bel * 0.5, 7.6, 0.2 + bel * 0.5), s3 = sec(ch, J.Up, 16.4 * w_[2], 11.2, 8.4, 1.2), s4 = [[vadd(J.SR, XU, 1.2), 5.4 * f], [vadd(J.SL, XU, -1.2), 5.4 * f]], s5 = [[loc(c7, J.Up, -5.4, -1.6, 0.6), 4.0 * f], [loc(c7, J.Up, 5.4, -1.6, 0.6), 4.0 * f], [loc(c7, J.Up, 0, -6, 6), 3.6 * f]];
    var T_ = gown ? [s1.concat(s2)] : [s0.concat(s1), s1.concat(s2)]; T_.push(s2.concat(s3), s3.concat(s4), s4.concat(s5)); var pitL = "";
    if (front && !gray) { ["R", "L"].forEach(function (k) { var sd = k === "R" ? -1 : 1, S = J["S" + k], E = J["E" + k], a_ = p["arm" + k]; if (a_.a < 50 && Math.abs(a_.f) < 50) { T_.push([[vadd(S, J.Up.y, 0.3), 6.0 * f], [vmix(S, E, 0.3), 5.6 * f]], [[vmix(S, E, 0.3), 5.6 * f], [vmix(S, E, 0.60), 5.5 * f]]); parts["slv" + k].g.style.display = "none"; pitL += ln([loc(vmix(S, E, 0.58), J.Up, -sd * 5.0, 0, 5), loc(vmix(S, E, 0.34), J.Up, -sd * 4.7, 0, 5), loc(vmix(S, E, 0.16), J.Up, -sd * 3.6, 0, 5)]); } else parts["slv" + k].g.style.display = ""; }); }
    if (!gown) pitL += ln([loc(tl(2.6), J.Tr, front ? -14 : 0, 0, front ? 10 : 11), loc(tl(1.6), J.Tr, 0, 0, front ? 12 : 0), loc(tl(2.6), J.Tr, front ? 14 : 0, 0, front ? 10 : -12)]);
    draw("torso", T_, 0.4, pitL);
    draw("neck", [[[vadd(c7, J.Up.y, -2.4), 5.9 * f], [loc(J.head, J.Nk, 0, -7, front ? 0 : -1.5), 5.5 * f]]], front ? -0.8 : -0.4);
    if (front) draw("collar", [[[loc(c7, J.Up, -3.3, -0.6, 5), 3.0 * f], [loc(c7, J.Up, 3.3, -0.6, 5), 3.0 * f], [loc(c7, J.Up, 0, gown ? -6.4 : -5.2, 7), 2.6 * f], [loc(J.head, J.Nk, 0, -10, 0), 4.6 * f]]], 1.4); else parts.collar.g.style.display = "none";
    var hc = pj(J.head), sc = o.D / (o.D - hc[3]) * o.S * 1.09; parts.head.z = hc[3] + (Math.abs(o.az) < 45 ? 9 : 0.5);
    if (gray) hg.setAttribute("transform", "translate(" + f1(hc[0]) + "," + f1(hc[1]) + ") rotate(" + f1(Math.abs(o.az) < 45 ? p.neck[2] : p.neck[1] * sgn(o.az)) + ") scale(" + f3(sc * o.ht / 176) + ")");
    else if (head) { hg.setAttribute("transform", "translate(" + f1(hc[0]) + "," + f1(hc[1]) + ") rotate(" + f1(p.neck[2]) + ") scale(" + f3(sc * hs) + ") translate(0,-60)"); head.set(assign({ yaw: clamp(p.neck[0], -34, 34), pitch: clamp(-p.neck[1], -26, 26) }, face)); }
    else { hg.setAttribute("transform", "translate(" + f1(hc[0]) + "," + f1(hc[1]) + ") scale(" + (o.az < 0 ? -1 : 1) + ",1) rotate(" + f1(p.neck[1]) + ") scale(" + f3(sc * hs) + ") translate(0,-60)"); if (prof) prof.set(face); }
    if (front) ["R", "L"].forEach(function (k) { var g_ = p["leg" + k]; if (g_.ik ? Math.hypot(J["K" + k][2] - J["H" + k][2], J["K" + k][0] - J["H" + k][0]) < 24 : g_.f < 50) parts["leg" + k].z = Math.min(parts["leg" + k].z, parts.torso.z - 0.5, parts.hips.z + (gown ? -0.2 : 0.2)); });
    var ids = Object.keys(parts).sort(function (a, b) { return parts[a].z - parts[b].z; }), key = ids.join(); if (key !== order) { order = key; ids.forEach(function (i) { node.appendChild(parts[i].g); }); }
    return J;
  }
  return { node: node, set: set, pj: pj, o: o, parts: parts };
}

/* the head seen from the side, looking to the right of the picture. Units as in Head; x is forward from the ear, y down from the eyes */
function Profile(parent, P) {
  var K = P.skin, C = P.hair, st = P.style, F = P.face, g = mk("g", {}, parent), fl = F.fl, nl = P.nose.l * (P.nose.br > 0.9 ? 1.04 : 0.94), Y = function (y) { return y > 0 ? y * fl : y; }, pid = "pr" + (++UID) + "-", defs = mk("defs", {}, g), M = {};
  function G(id, a) { var e = mk("radialGradient", { id: pid + id }, defs); [[0, 1], [0.45, 0.6], [1, 0]].forEach(function (s) { mk("stop", { offset: s[0], "stop-color": a, "stop-opacity": s[1] }, e); }); return "url(#" + pid + id + ")"; }
  var hx = P.sex === "f" ? 0.965 : 1, q = function (a) { return a.map(function (p) { return [p[0] * hx, Y(p[1]), p[2]]; }); }, chin = P.sex === "f" ? -34 : 0, up = P.mouth.ul > 1.2 ? 16 : 0;
  var face = [[-300, 520], [-560, 380], [-770, 120], [-850, -240], [-790, -560], [-560, -820], [-220, -946], [140, -950], [470, -850], [690, -650], [790, -430], [822, -240], [836, -130], [800, -60], [782, -24], [822, 60], [880, 160], [(960 + 40 * (nl - 1) * 10) * 1, 280], [996, 322], [972, 356], [890, 380], [858, 396], [868, 440], [900 + up, 502], [884 + up, 542], [846, 562], [886 + up, 604], [872 + up, 646], [816, 706], [840 + chin, 800], [808 + chin, 896], [716 + chin, 944], [540, 900], [330, 806], [150, 690], [90, 560], [60, 700], [-60, 860], [-200, 700]];
  mk("path", { d: spl(q(face), true), fill: K.k3, stroke: K.ln, "stroke-width": 16, "stroke-linejoin": "round" }, g);
  mk("ellipse", { cx: 560, cy: 180, rx: 330, ry: 260, fill: G("a", K.k5), opacity: 0.5 }, g); mk("ellipse", { cx: 300, cy: 700, rx: 420, ry: 260, fill: G("b", K.k1), opacity: 0.5 }, g); mk("ellipse", { cx: 690, cy: -20, rx: 130, ry: 100, fill: G("c", K.k1), opacity: 0.5 }, g); mk("ellipse", { cx: 520, cy: 240, rx: 170, ry: 110, fill: G("d", K.red), opacity: 0.3 }, g);
  if (P.beard === "short") mk("path", { d: spl(q([[250, 60], [280, 300], [430, 500], [640, 470], [700, 420], [850, 410], [870, 470], [760, 560], [830, 690], [856, 800], [800, 915], [700, 956], [520, 910], [310, 815], [130, 690], [110, 420], [170, 120]]), true), fill: C.b, opacity: 0.86 }, g);
  mk("path", { d: spl(q([[880, 372], [840, 330], [806, 300]]), false), fill: "none", stroke: K.ln, "stroke-width": 14, "stroke-linecap": "round", opacity: 0.6 }, g);
  M.eye = mk("g", {}, g); mk("path", { d: "M600,4 C640,-46 700,-50 744,-22 C748,10 738,34 716,42 C676,40 634,30 600,4Z", fill: "#F3EDE5" }, M.eye); mk("ellipse", { cx: 716, cy: 0, rx: 20, ry: 42, fill: ({ blue: "#4F7690", green: "#5F7046", grey: "#5F6972", hazel: "#6E552C" })[P.iris] || "#3B2316" }, M.eye); mk("path", { d: "M590,8 C636,-52 700,-58 754,-26", fill: "none", stroke: "#21150F", "stroke-width": 19, "stroke-linecap": "round" }, M.eye); M.lid = mk("path", { d: "M592,8 C634,34 690,46 730,36", fill: "none", stroke: "#21150F", "stroke-width": 19, "stroke-linecap": "round", opacity: 0 }, g);
  mk("path", { d: "M560,-96 C640,-172 730,-176 806,-138", fill: "none", stroke: P.browCol, "stroke-width": 34 * P.brow.th, "stroke-linecap": "round", opacity: 0.85 }, g);
  M.lip = mk("path", { fill: P.skin.lip2, d: spl(q([[846, 562], [890 + up, 520], [872, 486], [800, 540], [742, 566], [800, 590], [866, 650], [884 + up, 606]]), true), opacity: 0.9 }, g); M.mouth = mk("path", { d: spl(q([[850, 562], [800, 560], [738, 568]]), false), fill: "none", stroke: K.k0, "stroke-width": 16, "stroke-linecap": "round" }, g);
  if (P.beard === "moustache") mk("path", { d: spl(q([[870, 398], [900, 450], [890, 516], [800, 560], [700, 600], [690, 560], [770, 440]]), true), fill: C.l, stroke: C.d, "stroke-width": 10 }, g);
  /* hair: the area behind the hairline */
  var hl = { thin: [[330, -860], [250, -700], [300, -480], [330, -300], [262, -160]], cap: [[610, -780], [560, -690], [600, -560], [420, -480], [350, -260], [268, -120]], receding: [[600, -790], [500, -690], [590, -600], [430, -480], [350, -260], [268, -120]], crew: [[640, -740], [560, -640], [600, -560], [430, -470], [350, -260], [268, -120]] }[st] || [[700, -650], [650, -580], [560, -470], [410, -390], [350, -240], [268, -120]];
  var vol = { thin: 6, cap: 20, crew: 26, long: 60, bob: 66, bun: 56, textured: 70, swept: 60, braids: 40 }[st] || 40, back = [[-60, -958 - vol], [-330, -930 - vol], [-620, -800 - vol * 0.7], [-836 - vol * 0.5, -560], [-896 - vol * 0.5, -240], [-850, 90], [-660, 330], [-480, 470]], top = st === "thin" ? [[180, -940]] : [[460, -876 - vol], [220, -950 - vol]], sb = [[250, 60], [196, 60], [180, -80], [60, -170], [-90, -120], [-140, 60], [-200, 260], [-340, 440]];
  if (st === "long") mk("path", { d: spl([[-200, -700], [-800, -600], [-960, -100], [-980, 700], [-900, 1300], [-500, 1420], [-140, 1300], [-60, 700], [80, 200], [200, -100]], true), fill: C.b, stroke: C.d, "stroke-width": 12 }, g);
  if (st === "braids") { for (var i = 0; i < 6; i++) mk("path", { d: "M" + (-120 - i * 110) + ",40 C" + (-160 - i * 130) + ",500 " + (-220 - i * 110) + ",900 " + (-240 - i * 96) + ",1360", fill: "none", stroke: i % 2 ? C.b : C.d, "stroke-width": 64, "stroke-dasharray": "46 7" }, g); }
  mk("path", { d: spl(q(hl.slice().reverse().concat(top, back)).concat(q(sb.slice().reverse())), true), fill: C.b, stroke: C.d, "stroke-width": 12, "stroke-linejoin": "round" }, g);
  var r = RNG(7), s1 = "", s2 = ""; if (st !== "cap") for (i = 0; i < 46; i++) { var a = -0.12 - r() * 2.7, R1 = 600 + r() * 250, x = -20 + R1 * Math.cos(a), y = -260 + (R1 - 60) * Math.sin(a); if (x > 300 && y > -560 || st === "thin" && x > 160 && y < -700) continue; var l = 130 + r() * 150, tx = Math.sin(a) * l, ty = -Math.cos(a) * l; var d = "M" + f1(x) + "," + f1(y) + "q" + f1(tx * 0.5) + "," + f1(ty * 0.5 + 16) + " " + f1(tx) + "," + f1(ty + 40); if (r() < 0.5) s1 += d; else s2 += d; }
  mk("path", { d: s1, fill: "none", stroke: C.l, "stroke-width": 14, opacity: 0.6, "stroke-linecap": "round" }, g); mk("path", { d: s2, fill: "none", stroke: C.d, "stroke-width": 14, opacity: 0.5, "stroke-linecap": "round" }, g);
  if (st === "bun") { mk("circle", { cx: -300, cy: -1130, r: 230, fill: C.b, stroke: C.d, "stroke-width": 14 }, g); mk("path", { d: "M-470,-1120 C-420,-1290 -180,-1290 -130,-1130 M-420,-1040 C-330,-1180 -240,-1180 -180,-1060", fill: "none", stroke: C.l, "stroke-width": 16, opacity: 0.6 }, g); }
  if (st === "tied") { mk("circle", { cx: -790, cy: 330, r: 200, fill: C.b, stroke: C.d, "stroke-width": 14 }, g); mk("path", { d: "M-930,330 C-900,200 -700,190 -650,330", fill: "none", stroke: C.l, "stroke-width": 16, opacity: 0.6 }, g); }
  if (st === "bob") mk("path", { d: spl([[430, -420], [330, -200], [330, 200], [360, 600], [60, 680], [-420, 660], [-760, 560], [-900, 100], [-700, -300], [-100, -560]], true), fill: C.b, stroke: C.d, "stroke-width": 12 }, g);
  if (st !== "bob" && st !== "long") { mk("path", { d: spl(q([[120, -30], [60, -120], [-70, -130], [-140, -30], [-120, 130], [-40, 280], [30, 350], [90, 300], [100, 150]]), true), fill: mix(K.k3, K.k2, 0.2), stroke: K.ln, "stroke-width": 14 }, g); mk("path", { d: spl(q([[70, -40], [-20, -70], [-80, 0], [-60, 130], [10, 220]]), false), fill: "none", stroke: K.ln, "stroke-width": 13, opacity: 0.6, "stroke-linecap": "round" }, g); }
  return { node: g, set: function (s) { var shut = s && s.R && s.R.c > 0.7; put(M.eye, "opacity", shut ? 0 : 1); put(M.lid, "opacity", shut ? 1 : 0); } };
}
/* ==========================================================================
   8. MOVEMENT. Joint curves of one walking cycle (0 = the heel lands), degrees: hip and knee flexion, ankle up (+).
   Typical adult curves; the pelvis height and the forward speed follow from the foot that carries the weight, so the feet do not slide.
   ========================================================================== */
var GC = {
  x: [0, 5, 12, 20, 30, 40, 50, 55, 60, 66, 72, 78, 85, 92, 96, 100],
  hip: [30, 28, 24, 17, 7, -3, -10, -9, -2, 11, 23, 30, 33, 32, 30.5, 30], knee: [5, 10, 18, 16, 9, 4, 9, 20, 38, 55, 62, 57, 36, 11, 4, 5], ank: [0, -6, -1, 4, 7, 9.5, 6, -4, -17, -14, -4, 1, 2, 1, 0, 0]
};
function curve(ys, ph) {                                                    /* periodic, smooth */
  ph = ((ph % 1) + 1) % 1 * 100; var X = GC.x, i = 1; while (X[i] < ph) i++; var n = X.length - 1, x0 = X[i - 1], x1 = X[i], u = (ph - x0) / (x1 - x0), ym = i > 1 ? ys[i - 2] : ys[n - 1], y0 = ys[i - 1], y1 = ys[i], y2 = i < n ? ys[i + 1] : ys[1], xm = i > 1 ? X[i - 2] : X[n - 1] - 100, x2 = i < n ? X[i + 1] : X[1] + 100, m0 = (y1 - ym) / (x1 - xm) * (x1 - x0), m1 = (y2 - y0) / (x2 - x0) * (x1 - x0), u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * y1 + (u3 - u2) * m1;
}
function swingK(ph) { ph = ((ph % 1) + 1) % 1; return ph > 0.58 ? Math.sin(Math.PI * clamp((ph - 0.58) / 0.42, 0, 1)) : 0; }       /* 0 in stance, 1 in mid-swing */
/* ways of walking. Each gives cadence (steps per minute) and a pose for the phase ph of the right leg */
var GAITS = {
  normal: { cad: 110, name: "Normal walking" },
  parkinson: { cad: 106, hip: 0.5, hipO: 13, knee: 0.52, kneeO: 14, ank: 0.55, trunk: 15, up: 17, neck: 16, arm: 0.16, armF: 14, elbow: 62, armR: 26, wide: 0, name: "Small steps, bent forward, little arm swing" },
  festinating: { cad: 112, hip: 0.46, hipO: 14, knee: 0.5, kneeO: 14, ank: 0.5, trunk: 19, up: 17, neck: 15, arm: 0.12, armF: 15, elbow: 64, armR: 26, fest: 1, name: "Steps get shorter and faster" },
  hemi: { cad: 72, name: "One stiff leg swings out, the arm stays bent" },
  ataxic: { cad: 88, wide: 8, toeOut: 12, irr: 1, sway: 5, arm: 0.5, armA: 20, elbow: 28, name: "Wide base, uneven steps, swaying trunk" },
  spastic: { cad: 74, hip: 0.56, hipO: 6, knee: 0.30, kneeO: 10, ank: 0.4, ankO: -9, wide: -4.2, toeOut: -6, sway: 6, trunk: 7, up: 5, arm: 0.45, armA: 12, elbow: 34, name: "Stiff knees that brush past each other" },
  steppage: { cad: 90, drop: 1, name: "Knees lifted high, feet slap down" },
  waddling: { cad: 96, hip: 0.8, knee: 0.8, wide: 4, waddle: 1, trunk: -5, arm: 0.6, armA: 14, name: "The trunk rocks from side to side" },
  psp: { cad: 100, hip: 0.62, hipO: 3, knee: 0.52, kneeO: 4, ank: 0.7, wide: 5.5, toeOut: 8, irr: 0.75, sway: 3.6, trunk: -4, up: -3, neck: -9, arm: 0.2, armA: 17, elbow: 26, name: "Upright, wide, uneven steps" },
  nph: { cad: 88, hip: 0.42, hipO: 9, knee: 0.34, kneeO: 9, ank: 0.4, wide: 6.5, toeOut: 16, trunk: 6, up: 5, arm: 0.95, name: "Wide base, feet turned out and hardly lifted, arms still swing" }
};
function gaitPose(G, ph, t, side, rnd) {
  var g = function (k, d) { return G[k] == null ? d : G[k]; }, p = posed({}), st = Math.floor(ph * 2), amp = G.fest ? lerp(1, 0.42, smooth(t / 5)) : 1;
  ["R", "L"].forEach(function (k) {
    var q = k === "R" ? ph : ph + 0.5, sw = swingK(q), n = rnd(k, Math.floor(q)), hipS = g("hip", 1) * amp * (1 + 0.32 * (G.irr || 0) * n.a), f = curve(GC.hip, q) * hipS + g("hipO", 0), kn = curve(GC.knee, q) * g("knee", 1) * (1 + 0.18 * (G.irr || 0) * n.b) + g("kneeO", 0), an = curve(GC.ank, q) * g("ank", 1) + g("ankO", 0), ab = 1.6 + g("wide", 0) * (1 + 0.45 * (G.irr || 0) * n.c), L_ = p["leg" + k];
    if (G.drop) { var z = ((q % 1) + 1) % 1, hi = Math.exp(-Math.pow((z - 0.74) / 0.12, 2)); f += 24 * hi; kn += 30 * hi; an = z > 0.56 ? lerp(an, -26, smooth((z - 0.56) / 0.08)) : z < 0.05 ? lerp(-24, -4, z / 0.05) : an; if (G.snap && z > 0.12 && z < 0.5) kn -= 11 * Math.sin(Math.PI * (z - 0.12) / 0.38); }
    if (G === GAITS.hemi || G.hemi) { if (k === side) { f = curve(GC.hip, q) * 0.5 + 3; var kz = curve(GC.knee, q); kn = 2 + kz * 0.36; an = -13 + curve(GC.ank, q) * 0.25; ab = 2 + 13 * sw; L_.r = 14; } else { f = curve(GC.hip, q) * 0.72 + 2; kn *= 0.85; } }
    L_.f = f; L_.k = kn; L_.d = an; L_.a = ab; if (L_.r === 6 || G.toeOut != null) L_.r = 6 + g("toeOut", 0);
    var A = p["arm" + k], s = Math.cos(2 * Math.PI * (q - 0.02)); A.f = -3 - 17 * s * g("arm", 1) + g("armF", 0); A.e = g("elbow", 14 + 9 * (1 - s) * 0.5 * g("arm", 1)); A.a = g("armA", 6); A.r = g("armR", 10); A.p = 84;
    if (G.armSide === k) { A.f = g("armF", 0) + 8; A.e = Math.max(A.e, 55); }
    if ((G === GAITS.hemi || G.hemi) && k === side) { A.f = 10; A.a = 9; A.r = 62; A.e = 88; A.p = 128; A.w = 34; A.g = 0.95; }
  });
  var w = Math.cos(2 * Math.PI * (ph - 0.12)), sl = Math.cos(2 * Math.PI * (ph - 0.27)), sway = g("sway", 0);                           /* + : weight on the right leg */
  p.pel = [5 * Math.cos(2 * Math.PI * ph) * g("hip", 1), 0, 3.2 * w * g("hip", 1)]; p.tr = [-5 * Math.cos(2 * Math.PI * ph) * g("arm", 1), 2 + g("trunk", 0), -1.2 * w - sway * sl]; p.up = 4 + g("up", 0); p.neck = [0, g("neck", 0) + (G.look === "down" ? 24 : 0), 0];
  if (G.waddle) { p.pel[2] = 9 * w; p.tr[2] = -11 * w; }
  if (G.irr) { var n2 = rnd("T", st); p.tr[2] += 4.5 * G.irr * n2.s; p.tr[1] += 3 * G.irr * n2.s2; p.armR.a += 8 * n2.s; p.armL.a -= 8 * n2.s; }
  if (G === GAITS.hemi || G.hemi) { var qs = side === "R" ? ph : ph + 0.5, hk = swingK(qs), sg = side === "R" ? 1 : -1; p.pel[2] = sg * 8.5 * hk; p.tr[2] = sg * 6 * hk; p.tr[1] = 5; }
  if (G.fest) { p.tr[1] += 9 * smooth(t / 5); }
  return p;
}
/* one loop of walking: poses on a time grid, with the pelvis carried by the standing foot */
function Walk(kind, o) {
  var G = typeof kind === "object" ? assign({}, GAITS[kind.base] || GAITS.normal, kind, kind.base === "hemi" ? { hemi: 1 } : null) : GAITS[kind] || GAITS.normal, side = o.side || "R", ht = o.ht || 176, dt = 1 / 60, K = G.irr ? 5 : 1, T = G.fest ? 7.2 : K * 120 / G.cad, n = Math.round(T / dt), P = [], y = [], z = [0], x = [], J, Jp = null, ph = 0, prints = [], seed = RNG(o.seed || 9), tabl = {}, phs = [];
  function rnd(k, i) { var j = ((i % K) + K) % K, key = k + j; if (!tabl[key]) { var u = function () { return seed() * 2 - 1; }; tabl[key] = { a: u(), b: u(), c: u(), s: u(), s2: u() }; } var c = tabl[key]; if (k !== "T") return c; var key2 = k + ((j + 1) % (K * 2)); return c; }
  for (var i = 0; i <= n; i++) {
    var t = i * dt, cad = G.fest ? lerp(108, 205, smooth(t / 5)) : G.cad; phs.push(ph); var p = gaitPose(G, ph, t, side, rnd); if (G.fest && t > 5.4) { var hs = step(t, 5.4, 0.5); p = mixPose(p, posed({ tr: [0, 22, 0], up: 18, neck: [0, 14, 0], armR: { f: 20, e: 60, r: 26, a: 8 }, armL: { f: 20, e: 60, r: 26, a: 8 }, legR: { f: 22, k: 20, d: 6 }, legL: { f: 18, k: 22, d: 8 } }), hs); }
    p.root = [0, 0, 0]; J = skeleton(p, ht);
    /* which foot carries the weight, and over which part of the sole: from the phase */
    var wt = {}, low = 0, wS = 0; ["R", "L"].forEach(function (k) { var z_ = (((k === "R" ? ph : ph + 0.5) % 1) + 1) % 1; wt[k] = clamp(Math.min((z_ < 0.8 ? z_ : z_ - 1) / 0.07 + 0.35, (0.63 - z_) / 0.09), 0, 1); if (G.fest && t > 5.6) wt[k] = 1; J.ph = J.ph || {}; J.ph[k] = z_; });
    var lo = Infinity; ["R", "L"].forEach(function (k) { if (wt[k] > 0.4) lo = Math.min(lo, footLow(J, k)); }); if (lo === Infinity) lo = Math.min(footLow(J, "R"), footLow(J, "L")); y.push(-lo);
    /* a swinging foot that would touch the floor is lifted at the knee */
    ["R", "L"].forEach(function (k) { if (wt[k] > 0.4) return; for (var c = 0; c < 14 && footLow(J, k) - lo < 0.5; c++) { p["leg" + k].k += 2.2; p["leg" + k].f += 1.1; J = assign(skeleton(p, ht), { ph: J.ph }); } });
    if (Jp) { var W = 1e-6, V = 0; ["R", "L"].forEach(function (k) { var z_ = J.ph[k], a_ = z_ > 0.8 ? 1 : clamp(1 - z_ / 0.2, 0, 1), c_ = clamp((z_ - 0.38) / 0.14, 0, 1) * (z_ < 0.8 ? 1 : 0), b_ = Math.max(0, 1 - a_ - c_), v = a_ * (J["heel" + k][2] - Jp["heel" + k][2]) + b_ * 0.5 * (J["heel" + k][2] - Jp["heel" + k][2] + J["ball" + k][2] - Jp["ball" + k][2]) + c_ * (J["ball" + k][2] - Jp["ball" + k][2]); W += wt[k]; V += wt[k] * v; }); z.push(z[i - 1] - V / W); }
    P.push(p); Jp = J; ph += cad / 120 * dt * (G.fest && t > 5.4 ? 1 - step(t, 5.4, 0.35) : 1);
  }
  /* smooth the height a little: the body has springs */
  var ys = y.map(function (v, i) { var s = 0, c = 0; for (var j = -3; j <= 3; j++) { var q = G.fest ? clamp(i + j, 0, n) : (i + j + n) % n; s += y[q]; c++; } return s / c; });
  var adv = z[n];
  /* foot prints: where each foot stands in the middle of its stance */
  ["R", "L"].forEach(function (k) { for (var c = 0; c < 60; c++) { var target = (k === "R" ? 0.3 : -0.2) + c, i = 0; if (target < 0) continue; while (i <= n && phs[i] < target) i++; if (i > n) break; var J_ = skeleton(assign({}, P[i], { root: [0, 0, 0] }), ht); prints.push({ k: k, x: (J_["heel" + k][0] + J_["ball" + k][0]) / 2, z: z[i] + (J_["heel" + k][2] + J_["ball" + k][2]) / 2, a: Math.atan2(J_["foot" + k][0], J_["foot" + k][2]) / DEG, t: i * dt }); } });
  prints.sort(function (a, b) { return a.z - b.z; });
  return { T: n * dt, adv: adv, prints: prints, G: G, stepLen: adv / Math.max(1, prints.length), at: function (t) { var c = Math.floor(t / (n * dt)), u = (t - c * n * dt) / dt, i = Math.min(n - 1, Math.floor(u)), f = u - i, p = mixPose(P[i], P[i + 1], f); p.root = [0, lerp(ys[i], ys[i + 1], f), c * adv + lerp(z[i], z[i + 1], f)]; return p; } };
}
/* set the pelvis so that the lower foot stands on the floor */
function grounded(p, ht) { p = posed(p); p.root = [p.root ? p.root[0] : 0, 0, p.root ? p.root[2] : 0]; var J = skeleton(p, ht); p.root[1] = -Math.min(footLow(J, "R"), footLow(J, "L")); return p; }
/* ==========================================================================
   9. SCENE "body"
   ========================================================================== */
/* furniture in the same projection as the figure */
function Props(parent, view) {
  var o = assign({ az: 0, S: 3, x: 400, y: 540, D: 460, el: 6, z0: 0 }, view), ca = Math.cos(o.az * DEG), sa = Math.sin(o.az * DEG), ce = Math.cos(o.el * DEG), se = Math.sin(o.el * DEG), g = mk("g", {}, parent);
  function pj(p) { var pz = p[2] - o.z0, dx = p[0] * ca + pz * sa, dz = pz * ca - p[0] * sa, s = o.D / (o.D - dz) * o.S; return [o.x + dx * s, o.y - (p[1] * ce - dz * se) * s]; }
  function face(P, fill, par, st) { return mk("path", { d: poly(P.map(pj), true), fill: fill, stroke: st || "#8A99A8", "stroke-width": 1.5, "stroke-linejoin": "round" }, par || g); }
  function box(X, Y, Z, c, par) {
    var c1 = c || "#DCE2E8", top = mix(c1, "#FFFFFF", 0.45), sd = mix(c1, "#22303F", 0.08), G = mk("g", {}, par || g);
    face([[X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]], top, G);
    if (Math.abs(o.az) < 45) face([[X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]], c1, G); else { [Z[0], Z[1]].forEach(function (z) { face([[X[0], Y[0], z], [X[1], Y[0], z], [X[1], Y[1], z], [X[0], Y[1], z]], mix(c1, "#22303F", 0.14), G); }); var x = o.az > 0 ? X[0] : X[1]; face([[x, Y[0], Z[0]], [x, Y[0], Z[1]], [x, Y[1], Z[1]], [x, Y[1], Z[0]]], sd, G); } return G;
  }
  return { g: g, pj: pj, box: box, face: face, o: o,
    floor: function (x0, x1) { mk("path", { d: "M" + x0 + "," + f1(o.y) + "H" + x1, style: "stroke:" + HAIR, "stroke-width": 1.5 }, g); },
    chair: function (arms) {
      var z1 = -14, z0 = -60; [-22, 22].forEach(function (x) { box([x - 1.6, x + 1.6], [0, 40], [z0, z0 + 3], "#B9C3CE"); box([x - 1.6, x + 1.6], [0, 40], [z1 - 3, z1], "#B9C3CE"); }); box([-24, 24], [40, 45], [z0, z1], "#C9D3DC"); box([-24, 24], [52, 92], [z0 - 3, z0], "#C9D3DC"); if (arms) [-26, 26].forEach(function (x) { box([x - 2, x + 2], [64, 67], [z0, z1 + 2], "#B9C3CE"); box([x - 1.4, x + 1.4], [40, 64], [z1 - 2, z1 + 1], "#B9C3CE"); });
    },
    stool: function () { box([-30, 30], [40, 47], [-46, -6], "#C9D3DC"); [-24, 24].forEach(function (x) { box([x - 2, x + 2], [0, 40], [-12, -8], "#B9C3CE"); }); },
    /* the edge of a bed, seen from the front */
    edge: function () { box([-95, 95], [20, 34], [-70, -4], "#B9C3CE"); box([-98, 98], [34, 47], [-70, -2], "#E6EBEF"); (Math.abs(o.az) < 45 ? [[-80, -10], [80, -10]] : [[-60, -66], [-60, -12]]).forEach(function (q) { box([q[0] - 3, q[0] + 3], [0, 20], [q[1], q[1] + 5], "#A3AFBB"); }); },
    /* a hospital bed from the side; rise = angle of the head end */
    bed: function (rise) {
      var r = (rise || 0) * DEG, z0 = -22; box([-42, 42], [22, 30], [-104, 100], "#B9C3CE"); [-90, 86].forEach(function (z) { box([-40, 40], [6, 22], [z - 3, z + 3], "#A3AFBB"); var c = pj([o.az > 0 ? -42 : 42, 4, z]); mk("circle", { cx: f1(c[0]), cy: f1(c[1]), r: 3.6 * o.S, fill: "#6B7B8B", stroke: "#3B5B7C", "stroke-width": 1.5 }, g); }); box([-44, 44], [30, 44], [z0, 102], "#E6EBEF");
      var x = o.az > 0 ? -44 : 44, q = function (l, h_) { return [x, 30 + Math.sin(r) * l + Math.cos(r) * h_, z0 - Math.cos(r) * l + Math.sin(r) * h_]; }; face([q(0, 0), q(82, 0), q(82, 14), q(0, 14)], "#DCE2E8"); var pl = [q(56, 14), q(60, 23), q(80, 23), q(84, 14)]; mk("path", { d: spl(pl.map(pj), true), fill: "#F4F6F8", stroke: "#8A99A8", "stroke-width": 1.5 }, g);
      return { lie: 44, z0: z0, r: rise || 0 };
    }
  };
}
/* a figure on its back in the bed; rise = angle of the head end */
function supine(rise, o) { return posed(assign({ root: [0, 55, -14], pel: [0, -90 + rise * 0.25, 0], tr: [0, -90 + rise, 0], up: 3, neck: [0, -78 + rise, 0], legR: { f: rise * 0.25 + 2, k: 4, a: 3, r: 12, d: -18 }, legL: { f: rise * 0.25 + 2, k: 4, a: 3, r: 12, d: -18 }, armR: { f: 8, a: 13, e: 22, r: 20, p: 120 }, armL: { f: 8, a: 13, e: 22, r: 20, p: 120 } }, o)); }
function sitting(o) { var q = assign({}, o); ["armR", "armL"].forEach(function (k) { if (q[k] === null) delete q[k]; }); o = q; return posed(assign({ root: [0, 56.5, -40], tr: [0, 3, 0], up: 5, legR: { ik: [-11, 6.9, -1], r: 7 }, legL: { ik: [11, 6.9, -1], r: 7 }, armR: { f: 26, a: 8, e: 48, r: 24, p: 150 }, armL: { f: 26, a: 8, e: 48, r: 24, p: 150 } }, o)); }
function standing(o) { return posed(assign({ root: [0, 92.4, 0], tr: [0, 1, 0], up: 4, legR: { ik: [-10, 6.9, -2], r: 8 }, legL: { ik: [10, 6.9, -2], r: 8 } }, o)); }

/* ---- arms and legs held up for a count: height of the limb at time t, 0 to 1 ----  hold | drift | falls (some effort) | none (drops at once) | pronate | weak (sinks slowly) */
var DRIFT = {
  hold: function (t) { return { y: 1 - 0.006 * Math.sin(t * 2.1), p: 0 }; },
  drift: function (t) { return { y: 1 - 0.42 * smooth((t - 1.6) / 7), p: smooth((t - 1) / 4) }; },
  pronate: function (t) { return { y: 1 - 0.05 * smooth((t - 3) / 7), p: smooth((t - 1.5) / 6) }; },
  weak: function (t) { return { y: 1 - 0.28 * smooth((t - 1) / 11), p: 0 }; },
  falls: function (t) { return { y: 1 - smooth((t - 0.5) / 2.3) + 0.10 * Math.exp(-Math.pow((t - 1.4) / 0.35, 2)), p: smooth((t - 0.4) / 1.5) }; },
  drops: function (t) { return { y: 1 - Math.pow(clamp((t - 0.1) / 0.42, 0, 1), 2), p: 1 }; },
  none: function () { return { y: 0, p: 1 }; }, rest: function () { return { y: 0, p: 1 }; }
};
var LIMB_WORDS = { hold: "stays up", drift: "sinks", pronate: "turns inward", weak: "sinks slowly", falls: "comes down to the bed", drops: "falls at once", none: "does not move", rest: "" };

var BODY_ACTIONS = {
  /* ---- walking ---- */
  walk: { label: "Walk", make: function (B, o) {
    var F = o.figures || [{ person: o.person, gait: o.gait || "normal", side: o.side }], n = F.length, both = n === 1 && (o.view || "both") === "both", W = B.W, H = B.H, foot = o.footprints !== false && n === 1, base = foot ? H - 150 : F.some(function (f) { return f.name; }) ? H - 84 : H - 54, S = n > 2 ? 2.35 : (foot ? 2.45 : 2.75), cols = both ? 2 : n, cw = both ? [W * 0.62, W * 0.38] : F.map(function () { return W / n; }), x0 = 0, list = [];
    F.forEach(function (f, i) {
      var P = personOf(f.person ? { person: f.person } : o), ht = P.sex === "f" ? 165 : 176, Wk = Walk(f.gait || "normal", { side: f.side || o.side || "R", ht: ht, seed: 9 + i * 7 }), vs = both ? ["side", "front"] : [f.view || o.view || "side"];
      vs.forEach(function (v, j) {
        var w = both ? cw[j] : cw[i], cx = x0 + w / 2; x0 += w; var clip = B.column(cx - w / 2 + 6, w - 12, H - 30), face = (f.side || o.side) === "L" && v === "side" ? -1 : 1, view = { az: v === "side" ? 90 * face : 0, S: S, x: cx, y: base, follow: true, el: v === "side" ? 5 : 9 }, fl = mk("g", {}, clip), hp = f.helper || o.helper ? Man(clip, P, assign({ gray: true }, view)) : null, m = Man(clip, P, assign({ cloth: o.cloth || "day" }, view)), cane = f.cane || o.cane ? mk("path", { fill: "none", stroke: "#5F4A35", "stroke-width": 2.6 * S / 1.6, "stroke-linecap": "round", "stroke-linejoin": "round" }, clip) : null; list.push({ v: v, view: view, m: m, hp: hp, W: Wk, fl: fl, cx: cx, w: w, sg: face, cane: cane, ck: f.cane || o.cane, f: f });
        if (v === "side" && foot) mk("path", { d: "M" + f1(cx - w / 2 + 10) + "," + f1(H - 76) + "h" + f1(w - 20), style: "stroke:" + HAIR, "stroke-width": 1.5, "stroke-dasharray": "2 7" }, clip);
        if (n > 1 || f.label) B.label(cx, H - 14, f.label || "ABC"[i], f.name && B.shown ? f.name : null, w - 14);
      });
    });
    if (both && foot) ["Foot prints from above;", "marks every half meter"].forEach(function (q, i) { text(B.layer, W * 0.655, H - 82 + i * 28, q, { size: 22, col: MUT }); });
    var real = o.speed == null ? 1 : o.speed;
    return { cap: o.cap || "Watch the base, the length and height of the steps, the arms, the trunk and the turn of the feet.", pose: 0.4, speed: real, frame: function (t) {
      list.forEach(function (e) {
        var p = e.W.at(t), z = p.root[2]; if (e.hp) { var q = Walk.helper || (Walk.helper = Walk("normal", { ht: 176 })), hq = e.W.at(t), u = posed({ root: [0, 93, z], legR: hq.legR, legL: hq.legL, tr: [0, 8, 0], up: 6, neck: [0, 12, 0] }); u = grounded(u, 176); u.root[0] = e.view.az >= 0 ? 34 : -34; u.root[2] = z - 12; u.legR = assign({}, u.legR, { a: 2 }); u.legL = assign({}, u.legL, { a: 2 }); var hk = e.view.az >= 0 ? "R" : "L", hs = hk === "R" ? 1 : -1; u["arm" + hk] = { ik: [hs * 3, 104, z - 11], pole: [0, -0.6, -0.8], p: 90, g: 0.3 }; u["arm" + (hk === "R" ? "L" : "R")] = { ik: [hs * 24, 112, z + 22], pole: [0, -1, 0], p: 90, g: 0.2 }; e.hp.set(u); if (e.v === "front") e.hp.node.style.opacity = 1; }
        if (e.ck) { var kk = e.ck, sd = kk === "R" ? -1 : 1, ph = t / e.W.T; p["arm" + kk] = assign({}, p["arm" + kk], { f: 10 + 10 * Math.cos(2 * Math.PI * (ph + (kk === "R" ? 0.5 : 0))), e: 28, a: 8, r: 10, p: 90, g: 0.9 }); }
        var J = e.m.set(p); if (e.cane) { var wr = vadd(J["W" + e.ck], J["hd" + e.ck], 7), tip = [wr[0] + (e.ck === "R" ? -3 : 3), 0, wr[2] + 6], a = e.m.pj(wr), b = e.m.pj(tip), c = e.m.pj(vadd(wr, [0, 1.5, -9])), d = e.m.pj(vadd(wr, [0, 1.5, 3])); e.cane.setAttribute("d", "M" + f1(c[0]) + "," + f1(c[1]) + "L" + f1(d[0]) + "," + f1(d[1]) + "L" + f1(b[0]) + "," + f1(b[1])); }
        /* floor marks every half meter and the foot prints */
        while (e.fl.firstChild) e.fl.removeChild(e.fl.firstChild); var S_ = e.view.S, d_ = "";
        if (e.v === "side") {
          var half = e.w / 2 / S_ + 30; for (var q0 = Math.ceil((z - half) / 50) * 50; q0 < z + half; q0 += 50) { var xx = e.cx + (q0 - z) * S_ * e.sg; d_ += "M" + f1(xx) + "," + f1(base + 3) + "v9"; } mk("path", { d: "M" + f1(e.cx - e.w / 2 + 6) + "," + f1(base + 3) + "h" + f1(e.w - 12) + d_, fill: "none", style: "stroke:" + HAIR, "stroke-width": 1.5 }, e.fl);
          var sc = pj_(e, [0, 0, z]); mk("ellipse", { cx: f1(e.cx), cy: f1(base + 2), rx: 34 * S_ * 0.9, ry: 6, fill: "#22303F", opacity: 0.10 }, e.fl);
          if (foot) { var c0 = Math.floor((z - half) / e.W.adv) - 1, now = t; for (var c = c0; c <= Math.ceil((z + half) / e.W.adv); c++) e.W.prints.forEach(function (pr) { var zz = pr.z + c * e.W.adv, tt = pr.t + c * e.W.T; if (zz < z - half || zz > z + half || tt > now + 0.02 || tt < -0.01) return; Print(e.fl, e.cx + (zz - z) * S_ * e.sg, H - 76 - pr.x * S_ * 0.86 * e.sg, S_ * 0.92, pr.k, (e.sg > 0 ? 90 : -90) + pr.a * (e.sg > 0 ? 1 : 1)); }); }
        } else { mk("ellipse", { cx: f1(e.cx), cy: f1(base + 4), rx: 30 * S_, ry: 9, fill: "#22303F", opacity: 0.10 }, e.fl); mk("path", { d: "M" + f1(e.cx - 46 * S_) + "," + f1(base + 14) + "h" + f1(92 * S_), style: "stroke:" + HAIR, "stroke-width": 1.5 }, e.fl); }
      });
    }, note: foot && !both ? "Foot prints from above; marks every half meter" : null, noteX: 24, noteY: H - 6 };
  } },

  /* ---- getting up from a chair ---- */
  chair: { label: "Stand up from a chair", make: function (B, o) {
    var kind = o.rise || "normal", view = { az: o.side === "L" ? -90 : 90, S: 2.75, x: B.W * 0.5, y: B.H - 46, el: 5, z0: -14 }, pr = Props(B.layer, view); pr.floor(view.x - 330, view.x + 330); pr.chair(kind === "arms" || kind === "rocket"); var m = Man(B.layer, B.P, assign({ cloth: o.cloth || "day" }, view));
    var ank = kind === "rocket" ? 12 : 0, cross = kind !== "arms" && kind !== "rocket", LG = function () { return { legR: { ik: [-10, 6.9, ank], r: 7 }, legL: { ik: [10, 6.9, ank], r: 7 } }; }, XA = { armR: { ik: [9, 118, -20], pole: [-1, -0.7, 0.1], p: 60, g: 0.3 }, armL: { ik: [-9, 114, -18], pole: [1, -0.7, 0.1], p: 60, g: 0.3 } };
    function pose(u, lean, stoop) {                                        /* u: 0 on the seat, 1 standing */
      var e = smooth(u), y = lerp(54.5, 92.4, e), z = lerp(-41, -2, smooth(Math.min(1, u * 1.15))), p = assign({ root: [0, y, z], pel: [0, lean * 0.55, 0], tr: [0, lean, 0], up: 4 + (stoop || 0), neck: [0, lean * 0.35 + (stoop || 0) * 0.4, 0] }, LG()), J, d;
      if (cross) { p.armR = { f: 34, a: 4, r: 78, e: 118, p: 100, g: 0.2 }; p.armL = { f: 28, a: 4, r: 78, e: 116, p: 100, g: 0.2 }; }
      else { var k = 1 - smooth((u - 0.45) / 0.3), A = function (sd) { return { ik: [sd * 26, 68, -26], pole: [sd * 0.5, -0.1, -1], p: 170, g: 0.3 }; }; if (k > 0.5) { p.armR = A(-1); p.armL = A(1); } else { p.armR = { f: 8, a: 8, e: 18, p: 90 }; p.armL = { f: 8, a: 8, e: 18, p: 90 }; } }
      return posed(p);
    }
    var S = { normal: function (t) { var a = t - 0.8, u = step(a, 0.55, 1.05); return pose(u, 38 * bump(a, 0, 0.62, 0.12, 0.95)); },
      arms: function (t) { var a = t - 0.8, u = step(a, 0.9, 1.9); return pose(u, 44 * bump(a, 0, 0.9, 0.3, 1.5)); },
      fails: function (t) { var c = Math.min(2, Math.floor((t - 0.6) / 2.3)), a = t - 0.6 - c * 2.3, h_ = [0.16, 0.20, 0.13][Math.max(0, c)]; if (t < 0.6) return pose(0, 0); return pose(h_ * bump(a, 0.62, 0.3, 0.12, 0.28), 46 * bump(a, 0, 0.75, 0.3, 0.8) + 2); },
      rocket: function (t) { var per = 3.1, c = Math.min(2, Math.floor((t - 0.7) / per)), a = t - 0.7 - c * per; if (t < 0.7) return pose(0, -2); return pose(0.80 * (step(a, 0.12, 0.42) - step(a, 0.68, 0.5)), 12 * bump(a, 0, 0.3, 0.2, 0.3) - 10 * bump(a, 0.6, 0.3, 0.3, 0.7) - 2); },
      pd: function (t) { var a = t - 0.6; if (a < 0) return pose(0, 8, 14); var r1 = bump(a, 0, 0.6, 0.1, 0.6), r2 = bump(a, 1.5, 0.6, 0.1, 0.6), g_ = step(a, 3.6, 2.4); return pose(g_ + 0.06 * r1 + 0.1 * r2, 8 + 24 * r1 + 28 * r2 + 34 * bump(a, 2.9, 0.8, 0.5, 2) + 10 * g_, 14); } }[kind] || null;
    return { cap: o.cap || (kind === "arms" ? "“Stand up. You may push on the armrests.”" : "“Stand up with your arms crossed.” Stand close."), pose: kind === "normal" ? 2.6 : 3, dur: { normal: 3.6, arms: 5, fails: 8, rocket: 10.2, pd: 7.6 }[kind], frame: function (t) { m.set(S(t)); } };
  } },

  /* ---- pull test ---- */
  pull: { label: "Pull test", make: function (B, o) {
    var kind = o.pull || "normal", view = { az: o.side === "L" ? -90 : 90, S: 2.72, x: B.W * 0.56, y: B.H - 46, el: 5, z0: 0 }, pr = Props(B.layer, view); pr.floor(60, B.W - 60); var ex = Man(B.layer, B.P, assign({ gray: true, ht: 178 }, view)), m = Man(B.layer, B.P, assign({ cloth: o.cloth || "day" }, view)), near = view.az > 0 ? "R" : "L", ov = Man(B.layer, B.P, assign({ gray: true, ht: 178 }, view)); ["head", "neck", "hips", "torso", "collar", "legR", "legL", "footR", "footL", "arm" + (near === "R" ? "L" : "R"), "slv" + (near === "R" ? "L" : "R"), "hand" + (near === "R" ? "L" : "R")].forEach(function (q) { ov.parts[q].g.style.display = "none"; });
    /* steps back: list of [foot, start, from z, to z] ; the pelvis follows the feet */
    var ST = { normal: [["R", 0.34, -2, -27], ["L", 0.86, -2, -26]], steps: [["R", 0.42, -2, -15], ["L", 0.72, -2, -26], ["R", 1.0, -15, -38], ["L", 1.28, -26, -50], ["R", 1.55, -38, -60], ["L", 1.8, -50, -62]], log: [] }[kind], T0 = 1.6;
    function foot(k, a) { var z = -2, y = 6.9; ST.forEach(function (s) { if (s[0] !== k) return; var d = kind === "normal" ? 0.42 : 0.26, u = clamp((a - s[1]) / d, 0, 1); if (a >= s[1]) { z = lerp(s[2], s[3], mj(u)); if (u < 1) y += (kind === "normal" ? 7 : 2.6) * Math.sin(Math.PI * u); } }); return [z, y]; }
    function patient(t) {
      var a = t - T0; if (kind === "log") { var th = a <= 0 ? 0 : 26 * Math.min(1, Math.pow(a / 1.05, 2)), hy = 2, hz = -5.5, c = Math.cos(th * DEG), s = Math.sin(th * DEG), R = function (y, z) { return [0, hy + (y - hy) * c + (z - hz) * s, hz + (z - hz) * c - (y - hy) * s]; }, r = R(92.4, -2); return { p: posed({ root: r, pel: [0, -th, 0], tr: [0, 1 - th, 0], up: 4, neck: [0, -th - 4, 0], legR: { f: 0, k: 0, a: 1.6, r: 8, d: 0 }, legL: { f: 0, k: 0, a: 1.6, r: 8, d: 0 }, armR: { f: 4, a: 7, e: 12 }, armL: { f: 4, a: 7, e: 12 } }), z: r[2], th: th }; }
      var fR = foot("R", a), fL = foot("L", a), mean = (fR[0] + fL[0]) / 2, lead = a < 0 ? 0 : kind === "normal" ? -9 * bump(a, 0.02, 0.3, 0.05, 0.5) : -11 * bump(a, 0.02, 0.35, 1.3, 0.5), lean = kind === "normal" ? -9 * bump(a, 0.02, 0.22, 0.1, 0.5) + 10 * bump(a, 0.5, 0.35, 0.1, 0.6) : -11 * bump(a, 0.02, 0.3, 1.3, 0.5) + (kind === "steps" ? 13 : 0), st = kind === "steps" ? 12 : 0, up_ = kind === "normal" ? bump(a, 0.12, 0.25, 0.3, 0.7) : 0.2 * bump(a, 0.3, 0.3, 1, 0.6), z = mean + lead;
      return { p: posed({ root: [0, 91.2 - (kind === "steps" ? 3.5 : 0) - 1.2 * Math.abs(fR[0] - fL[0]) / 12, z], pel: [0, lean * 0.4, 0], tr: [0, lean, 0], up: 4 + st, neck: [0, lean * 0.2 + st * 0.6, 0], legR: { ik: [-10, fR[1], fR[0]], r: 8 }, legL: { ik: [10, fL[1], fL[0]], r: 8 }, armR: { f: 4 + 34 * up_, a: 7 + 26 * up_, e: 14 + 26 * up_ + st * 2 }, armL: { f: 4 + 34 * up_, a: 7 + 26 * up_, e: 14 + 26 * up_ + st * 2 } }), z: z, th: 0 };
    }
    return { cap: o.cap || "Pull test. Stand behind, explain it, be ready to catch. A quick, firm pull at the shoulders.", pose: kind === "log" ? T0 + 1.05 : T0 + 0.9, dur: kind === "log" ? 4.4 : 4.6, speed: function (t) { return kind !== "log" && t > T0 - 0.2 && t < T0 + 2 ? 0.6 : 1; }, frame: function (t) {
      var a = t - T0, q = patient(t), J = m.set(q.p), hold = bump(t, 0.5, 0.6, T0 - 1.1 + 0.16, 0.25), cat = kind === "log" ? step(a, 0.35, 0.5) : 0.35 * step(a, 0.6, 0.6), back = -62 + (kind === "log" ? -6 * step(a, 0.2, 0.5) : (Math.min(0, q.z + 30)) * 0.9), zS = J.SR[2] - 1, yS = J.SR[1] + 3;
      function arm(sd, k) { var rest_ = [sd * 20, 98, back + 26], sh_ = [sd * 15, yS, zS - 1 - 4 * bump(a, 0, 0.12, 0.05, 0.3)], un = [sd * 15, J["S" + k][1] - 19, J["S" + k][2] - 5], h1 = vmix(rest_, sh_, hold), h2 = vmix(h1, un, cat); return { ik: h2, pole: [sd * 0.8, -0.8, -0.2], p: 90, g: 0.25 }; }
      var E = posed({ root: [0, 92 - 8 * cat, back], pel: [0, 6 + 6 * cat, 0], tr: [0, 6 + 8 * cat, 0], up: 6, neck: [0, 8, 0], legR: { ik: [-13, 7, back - 14 * cat - 6], r: 10 }, legL: { ik: [13, 7, back + 12 + 4 * cat], r: 10 }, armR: arm(-1, "R"), armL: arm(1, "L") }); ex.set(E); ov.set(E);
    } };
  } },

  /* ---- arms out ---- */
  arms: { label: "Arms out", make: function (B, o) {
    var A = assign({ R: "hold", L: "hold" }, o.arms), T = o.hold || 10, palms = o.palms || "up", tr_ = o.trace !== false, V = { az: 0, S: 4.1, x: B.W * (tr_ ? 0.31 : 0.5), y: B.H + 118, el: 12, z0: -30 }, lay = B.window(0, 0, B.W * (tr_ ? 0.62 : 1), B.H - 8, { l: 10, r: 10, t: 4, b: 60 }), pr = Props(lay, V); pr.edge(); var m = Man(lay, B.P, assign({ cloth: o.cloth || "gown" }, V)), TR = Trace(tr_ ? B.layer : mk("g"), B.fig.defs, { x: B.W * 0.66, y: 96, w: B.W * 0.31, h: 250, t0: 0, t1: T, y0: -0.05, y1: 1.12, yt: [[1, "level", 1], [0, "bed", 1]], xt: [[0, "0"], [T / 2, String(T / 2)], [T, T + " s", "end"]], ylab: "Height of the hand", series: [["L", GR3, 0], ["R", BLUE, 0.012]].filter(function (q) { return A[q[0]] !== "rest"; }).map(function (q) { return { f: function (t) { return DRIFT[A[q[0]]](t).y - q[2]; }, col: q[1], w: 4 }; }) }), t0 = 1.6;
    var lg = mk("g", {}, tr_ ? B.layer : null), ly = 410; [["R", BLUE, "right"], ["L", GR3, "left"]].forEach(function (q) { if (A[q[0]] === "rest") return; text(lg, B.W * 0.66, ly, [[q[0], 1, q[1]], ["  " + B.w[0] + " " + q[2] + " hand", 0, INK]], { size: 23 }); ly += 32; });
    function arm(k, q, up) { var f = lerp(18, palms === "up" ? 86 : 84, q.y * up), pr_ = palms === "up" ? lerp(4, 96, q.p) : 176 - 0 * q.p; return { f: f, a: lerp(10, 7, up), r: 6, e: 3 + (1 - q.y) * 24 + 10 * q.p * (palms === "up" ? 1 : 0), p: lerp(120, pr_, up), w: (1 - q.y) * 10, g: 0.04 + 0.4 * (1 - q.y) * up }; }
    return { cap: o.cap || (palms === "up" ? "“Arms out, palms up, eyes closed.” Count to ten." : "“Hold both arms out.” Count to ten."), pose: t0 + T * 0.75, dur: t0 + T, clock: function (t) { return clamp(t - t0, 0, T); }, frame: function (t) {
      var u = clamp(t - t0, 0, T), up = step(t, 0.3, 0.9), R = DRIFT[A.R](u), L = DRIFT[A.L](u); if (A.R === "none") R = { y: 0, p: 1 }; m.set(sitting({ root: [0, 56.5, -36], armR: A.R === "rest" ? null : arm("R", R, A.R === "none" ? 0.15 * up : up), armL: A.L === "rest" ? null : arm("L", L, A.L === "none" ? 0.15 * up : up) }), { R: { c: palms === "up" ? step(t, 1.0, 0.25) : 0 }, L: { c: palms === "up" ? step(t, 1.0, 0.25) : 0 } }); TR.upto(u, 1); if (t >= t0 + T) TR.all();
    } };
  } },
  /* ---- one leg up from the bed ---- */
  legs: { label: "Leg up from the bed", make: function (B, o) {
    var A = assign({ R: "hold", L: "hold" }, o.legs), T = o.hold || 5, order_ = o.only ? [o.only] : ["L", "R"], az = o.side === "L" ? -90 : 90, V = { az: az, S: 3.55 * Math.min(1, B.W / 1060), x: B.W * 0.5, y: B.H - 60, el: 7, z0: 0 }, pr = Props(B.layer, V); pr.floor(60, B.W - 60); pr.bed(24); var m = Man(B.layer, B.P, assign({ cloth: o.cloth || "gown", bare: true }, V)), per = T + 3.2, tag = text(B.layer, B.W * 0.5, 40, "", { a: "middle", size: 26, bold: 1, col: NAVY });
    function leg(q, up) { return { f: 8 + 30 * q.y * up, k: 3 + 10 * (1 - q.y) * up, a: 3, r: 12 + 14 * (1 - q.y) * up, d: -16 }; }
    return { cap: o.cap || "Lift one leg 30 degrees off the bed and count to five. Then the other.", pose: 1.2 + T * 0.7, dur: per * order_.length, clock: function (t) { var i = Math.min(order_.length - 1, Math.floor(t / per)), a = t - i * per; return clamp(a - 1.3, 0, T); }, frame: function (t) {
      var i = Math.min(order_.length - 1, Math.floor(t / per)), a = t - i * per, k = order_[i], u = clamp(a - 1.3, 0, T), q = DRIFT[A[k]](u * (A[k] === "falls" ? 1.05 : 1)), up = (A[k] === "none" ? 0 : step(a, 0.3, 0.8)) * (1 - step(a, 1.3 + T + 0.2, 0.7)), p = supine(24); p["leg" + k] = leg(q, up); m.set(p); setText(tag, say(k === "R" ? "{Her} right leg" : "{Her} left leg", B.w));
    } };
  } },
  /* ---- sitting on the edge of the bed ---- */
  sit: { label: "Sit on the edge of the bed", make: function (B, o) {
    if (o.sit === "back") return sitBack(B, o);
    var kind = o.sit || "steady", sd = o.side === "R" ? -1 : 1, fwd = 0, V = { az: 0, S: 3.05, x: B.W * 0.5, y: B.H - 34, el: 9, z0: -20 }, pr = Props(B.layer, V); pr.edge(); var hl = Man(B.layer, B.P, assign({ gray: true, ht: 172 }, V)), m = Man(B.layer, B.P, assign({ cloth: o.cloth || "gown" }, V)), ov = Man(B.layer, B.P, assign({ gray: true, ht: 172 }, V)), hk = sd > 0 ? "R" : "L"; Object.keys(ov.parts).forEach(function (q) { if (q !== "hand" + hk && q !== "arm" + hk) ov.parts[q].g.style.display = "none"; });
    function roll(t) { if (kind === "steady") return 0.6 * Math.sin(t * 1.3); if (kind === "sways" && o.side) { var c_ = Math.floor(t / 2.7), v_ = bump(t - c_ * 2.7, 0.3, 0.95, 0.12, 0.6) * [1, 0.6, 1.25, 0.8][c_ % 4]; fwd = 10 * v_; return sd * (9 * v_ + 0.8 * Math.sin(t * 5)); } if (kind === "sways") return 5.5 * Math.sin(t * 1.9) + 3 * Math.sin(t * 3.1 + 1); if (kind === "lean") return sd * (9 * smooth((t - 1) / 2.4) + 1.2 * Math.sin(t * 2)); var per = 5.4, a = t % per; return sd * (34 * Math.pow(clamp((a - 1.4) / 1.25, 0, 1), 2) * (1 - step(a, 3.4, 1.2)) + 0.6 * Math.sin(t * 5) * (a < 1.4 ? 1 : 0)); }
    return { cap: o.cap || (o.hands ? "Sitting on the edge of the bed, hands on the mattress." : "Sitting on the edge of the bed, arms crossed, a helper beside {obj}."), pose: kind === "falls" ? 2.65 : 1.2, frame: function (t) {
      var r = roll(t), big = Math.abs(r), p = sitting({ root: [sgn(r) * big * 0.10, 56.5 + big * 0.02, -36], pel: [0, fwd * 0.3, r * 0.45], tr: [0, 3 + fwd, r], neck: [0, 2 + fwd * 0.4, r * (kind === "falls" ? 1 : 0.3)] }); if (o.hands) { p.armR = { ik: [-30, 48, -30], pole: [-1, -0.2, -0.3], p: 170, g: 0 }; p.armL = { ik: [30, 48, -30], pole: [1, -0.2, -0.3], p: 170, g: 0 }; } else { p.armR = { f: 34, a: 4, r: 78, e: 118, p: 100, g: 0.2 }; p.armL = { f: 28, a: 4, r: 78, e: 116, p: 100, g: 0.2 }; }
      p = posed(p); var J = m.set(p), S = J["S" + (sd > 0 ? "L" : "R")], T_ = [S[0] + sd * 3, S[1] - 12, S[2] + 5], h0 = [sd * 42, 104, -4], near = kind === "falls" ? smooth((big - 8) / 18) : 0, hand = vmix(h0, T_, near), hx = sd * 86, q = posed({ root: [hx, 92, -26], pel: [-sd * 60, 0, 0], tr: [-sd * 55, 7, -sd * 4], up: 5, neck: [-sd * 40, 6, 0], legR: { ik: [hx - 11, 7, -22], r: 0 }, legL: { ik: [hx + 11, 7, -30], r: 0 } }); q["arm" + hk] = { ik: hand, pole: [0, -1, 0.3], p: 90, g: 0.15 }; q["arm" + (hk === "R" ? "L" : "R")] = { ik: [hand[0] + sd * 8, hand[1] - 14, hand[2] - 14], pole: [0, -1, 0], p: 90, g: 0.15 }; hl.set(q); ov.set(q);
    } };
  } },
  /* ---- standing still ---- steady | romberg (steady with the eyes open, not with the eyes closed) | falls (to one side, two helpers) | back (drifts backward) ---- */
  stand: { label: "Stand still", make: function (B, o) {
    var kind = o.stand || "steady", sd = o.side === "R" ? -1 : 1, bk = kind === "back", V = { az: bk ? 90 : 0, S: 2.72, x: B.W * (bk ? 0.55 : 0.5), y: B.H - 46, el: bk ? 5 : 9, z0: 0 }, pr = Props(B.layer, V), hx = kind === "falls" ? 12 : 6; pr.floor(60, B.W - 60);
    var who = kind === "falls" ? [1, -1] : [bk ? 0 : sd], G = who.map(function (s) { var near = bk ? "R" : s > 0 ? "L" : "R"; return { s: s, near: near, a: Man(B.layer, B.P, assign({ gray: true, ht: 176 }, V)) }; }), m = Man(B.layer, B.P, assign({ cloth: o.cloth || (kind === "falls" ? "gown" : "day") }, V)); G.forEach(function (g) { g.b = Man(B.layer, B.P, assign({ gray: true, ht: 176 }, V)); Object.keys(g.b.parts).forEach(function (q) { if (q !== "arm" + g.near && q !== "hand" + g.near && q !== "slv" + g.near) g.b.parts[q].g.style.display = "none"; }); });
    var tag = kind === "steady" || kind === "romberg" ? text(B.layer, B.W * 0.24, 120, "", { size: 28, bold: 1, col: NAVY, a: "middle" }) : null, per = { steady: 9.5, romberg: 9.5, falls: 6.2, back: 6 }[kind];
    function lean(t) { var q = 0.5 * Math.sin(t * 1.7) + 0.3 * Math.sin(t * 2.9 + 1); if (kind === "steady") return q * (t > 3 ? 1.5 : 1); if (kind === "romberg") { var c = smooth((t - 3) / 1.6) * (1 - smooth((t - 6.7) / 0.8)); return sd * (q + c * (4.4 * Math.sin((t - 3) * 2.6) + 10 * bump(t, 5.2, 0.8, 0.4, 0.8))); } if (kind === "falls") return sd * 17 * Math.pow(clamp((t - 1.7) / 1.05, 0, 1), 2) * (1 - step(t, 3.6, 1.3)); return 11 * Math.pow(clamp((t - 0.8) / 2.1, 0, 1), 1.6) * (1 - step(t, 3.7, 1.2)); }
    return { cap: o.cap || { steady: "“Feet together. Now close your eyes.” Stand close.", romberg: "“Feet together. Now close your eyes.” Stand close.", falls: "Feet apart, a helper on each side. Then one of them loosens the grip.", back: "“Feet together, look ahead.” Stand behind {obj}." }[kind], pose: { steady: 6, romberg: 5.9, falls: 2.75, back: 2.9 }[kind], dur: per, loop: true, frame: function (t) {
      var th = lean(t), shut = tag ? step(t, 3, 0.2) * (1 - step(t, 6.7, 0.2)) : 0, p, z0 = -2; if (tag) setText(tag, shut > 0.5 ? "eyes closed" : "eyes open");
      if (bk) { var c = Math.cos(th * DEG), s_ = Math.sin(th * DEG), y = 85.5; p = { root: [0, 6.9 + y * c, z0 - y * s_], pel: [0, -th, 0], tr: [0, 1 - th, 0], up: 3, neck: [0, -th * 0.6 - 2, 0], legR: { ik: [-hx, 6.9 + 0.12 * th, z0], tip: 0.7 * th, r: 8 }, legL: { ik: [hx, 6.9 + 0.12 * th, z0], tip: 0.7 * th, r: 8 }, armR: { f: 4 + 0.6 * th, a: 7, e: 12 }, armL: { f: 4 + 0.6 * th, a: 7, e: 12 } }; }
      else { var s = sgn(th) || 1, a = Math.abs(th) * DEG, lift = 26 * Math.sin(a) * smooth((Math.abs(th) - 6) / 8), up = kind === "falls" ? 0 : smooth((Math.abs(th) - 2.5) / 7); p = { root: [s * (hx - hx * Math.cos(a) + 85.5 * Math.sin(a)), 6.9 + 85.5 * Math.cos(a), z0], pel: [0, 0, th], tr: [0, 1, th * (kind === "falls" ? 1 : 0.7)], up: 4, neck: [0, 2, th * (kind === "falls" ? 0.8 : 0.1)], legR: { ik: [-hx, 6.9 + (s > 0 ? lift : 0), z0], r: 8 }, legL: { ik: [hx, 6.9 + (s < 0 ? lift : 0), z0], r: 8 }, armR: { f: 3 + 14 * up, a: 7 + 34 * up, e: 12 + 14 * up }, armL: { f: 3 + 14 * up, a: 7 + 34 * up, e: 12 + 14 * up } }; }
      p = posed(p); var J = m.set(p, { R: { c: shut }, L: { c: shut } });
      G.forEach(function (g) {
        var q, s = g.s; if (bk) { var hold = smooth((th - 5) / 4), back = -50, tgt = function (x, k) { return vmix([x, 112, back + 24], [x, J["S" + k][1] - 9, J["S" + k][2] - 9], hold); }; q = posed({ root: [0, 92 - 2 * hold, back], tr: [0, 6 + 3 * hold, 0], pel: [0, 5, 0], up: 6, neck: [0, 8, 0], legR: { ik: [-12, 7, back - 14], r: 10 }, legL: { ik: [12, 7, back + 10], r: 10 }, armR: { ik: tgt(-14, "R"), pole: [-0.8, -0.8, -0.2], p: 90, g: 0.25 }, armL: { ik: tgt(14, "L"), pole: [0.8, -0.8, -0.2], p: 90, g: 0.25 } }); }
        else {
          var k = s > 0 ? "L" : "R", far = g.near === "L" ? "R" : "L", on = kind === "falls" ? (s === sd ? 1 : 1 - step(t, 1.5, 0.3) + step(t, 4.4, 0.5)) : smooth((Math.abs(th) - 5) / 4), U = vmix(J["S" + k], J["E" + k], 0.62), hold1 = [U[0] + s * 4.5, U[1], U[2] + 4], bck = [J.P[0] + s * 6, J["S" + k][1] - 22, J.P[2] - 11], bx = s * (kind === "falls" ? 56 : 66) + (s === sd ? 0.35 : 0) * J.P[0];
          q = posed({ root: [bx, 92, -20], pel: [-s * 64, 0, 0], tr: [-s * 60, 5, -s * 2], up: 5, neck: [-s * 52, 4, 0], legR: { ik: [bx - 9, 7, -20], r: 0 }, legL: { ik: [bx + 9, 7, -26], r: 0 } }); q["arm" + g.near] = { ik: vmix([s * 34, 106, 6], hold1, on), pole: [s * 0.4, -1, 0.3], p: 90, g: 0.2 }; q["arm" + far] = { ik: vmix([s * 30, 104, -16], bck, on), pole: [s * 0.4, -1, -0.3], p: 90, g: 0.15 };
        }
        g.a.set(q); g.b.set(q);
      });
    } };
  } },
  /* ---- an arm is lifted and let go ---- stays (posture kept for minutes) | drops ---- */
  posture: { label: "Lift one arm and let go", make: function (B, o) {
    var kind = o.posture || "stays", sd = o.side === "L" ? 1 : -1, k = sd < 0 ? "R" : "L", V = { az: 0, S: 3.3, x: B.W * 0.5, y: B.H - 22, el: 9, z0: -20 }, pr = Props(B.layer, V); pr.edge(); var hl = Man(B.layer, B.P, assign({ gray: true, ht: 172 }, V)), m = Man(B.layer, B.P, assign({ cloth: o.cloth || "gown" }, V)), ov = Man(B.layer, B.P, assign({ gray: true, ht: 172 }, V)), hk = sd < 0 ? "L" : "R", secs = o.secs || 250, T = kind === "stays" ? 11 : 6; Object.keys(ov.parts).forEach(function (q) { if (q !== "hand" + hk && q !== "arm" + hk) ov.parts[q].g.style.display = "none"; });
    var A0 = [sd * 15, 64, -4], A1 = [sd * 43, 119, 8], pole = [sd * 0.7, -0.8, -0.25];
    return { cap: o.cap || "Lift one arm, let go and start your watch." + (kind === "stays" ? " Here the minutes run fast." : ""), pose: 7, dur: T, clock: kind === "stays" ? function (t) { var s = Math.round(secs * clamp((t - 3) / 7.4, 0, 1)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2) + " min"; } : null, frame: function (t) {
      var up = step(t, 0.9, 1.5), fall = kind === "drops" ? Math.pow(clamp((t - 2.75) / 0.42, 0, 1), 2) : 0, h_ = vmix(vadd(A0, [sd * 14 * Math.sin(Math.PI * up), 0, 12 * Math.sin(Math.PI * up)]), A1, up); h_ = vmix(h_, [sd * 30, 50, -24], fall); var p = { root: [0, 56.5, -36], tr: [0, 3, 0], neck: [0, 2, 0] }; p["arm" + k] = { ik: h_, pole: pole, p: lerp(150, 96, up), w: lerp(0, 24, up), g: lerp(0.35, 0.28, up) };
      var J = m.set(sitting(p), kind === "stays" ? { R: { c: -0.06 }, L: { c: -0.06 } } : null), wr = J["W" + k], hold = bump(t, 0.15, 0.6, 1.75, 0.5), off = [sd * 62, 96, 10], hx = sd * 92, g_ = vadd(vmix(off, vadd(wr, [sd * 3, -2, 5]), hold), [0, 0, 0]), q = posed({ root: [hx, 92, -22], pel: [-sd * 60, 0, 0], tr: [-sd * 55, 6, -sd * 3], up: 5, neck: [-sd * 46, 6, 0], legR: { ik: [hx - 11, 7, -22], r: 0 }, legL: { ik: [hx + 11, 7, -30], r: 0 } });
      q["arm" + hk] = { ik: g_, pole: [sd * 0.3, -1, 0.3], p: 90, g: 0.35 }; q["arm" + (hk === "R" ? "L" : "R")] = { ik: [hx - sd * 26, 90, -8], pole: [0, -1, 0], p: 90, g: 0.3 }; hl.set(q); ov.set(q);
    } };
  } },
  /* ---- a sudden noise ---- */
  startle: { label: "Clap once behind the head", make: function (B, o) {
    var V = { az: 0, S: 3.05, x: B.W * 0.34, y: B.H - 34, el: 9, z0: -20 }, pr = Props(B.layer, V); pr.edge(); var m = Man(B.layer, B.P, assign({ cloth: o.cloth || "gown" }, V)), per = 2.6, amp = o.amp == null ? 1 : o.amp, claps = [1.2, 3.8, 6.4, 9.0, 11.6], TT = 13.5, wv = mk("g", { opacity: 0 }, B.layer), hc = [V.x, 64];
    [38, 58, 78].forEach(function (r, i) { [-1, 1].forEach(function (s) { mk("path", { d: "M" + f1(hc[0] + s * (74 + r * 0.6)) + "," + f1(hc[1] - r * 0.5) + "q" + f1(s * r * 0.34) + "," + f1(r * 0.5) + " 0," + r, fill: "none", style: "stroke:" + NAVY, "stroke-width": 3, "stroke-linecap": "round" }, wv); }); });
    function j(t) { var v = 0; claps.forEach(function (c, i) { var a = t - c - 0.07; if (a > 0) v += (a < 0.07 ? mj(a / 0.07) : Math.exp(-(a - 0.07) / 0.16)) * (o.habituates ? Math.pow(0.55, i) : 1); }); return v * amp; } var rn = RNG(17), small = []; for (var i = 0; i < 9; i++) small.push([rn() * TT, rn()]);
    function s(t) { var v = 0; small.forEach(function (c) { var a = t - c[0]; if (a > 0) v += (a < 0.05 ? mj(a / 0.05) : Math.exp(-(a - 0.05) / 0.07)) * (0.6 + c[1] * 0.6); }); return o.spontaneous === false ? 0 : v; }
    var TR = Trace(B.layer, B.fig.defs, { x: B.W * 0.66, y: 150, w: B.W * 0.31, h: 190, t0: 0, t1: TT, y0: -0.15, y1: 1.2, n: 1400, ylab: "Movement of the arms", xt: [[0, "0"], [TT, "13 s", "end"]], bands: claps.map(function (c) { return [c - 0.03, c + 0.03, NAVY, 0.9]; }), series: [{ f: function (t) { return Math.max(j(t), s(t) * 0.28); }, col: BLUE, w: 3 }] }); text(B.layer, B.W * 0.66, 392, "Dark lines: five claps.", { size: 22, col: MUT }); var wd = text(B.layer, B.W * 0.66, 428, o.habituates ? "The jerk fades from clap to clap." : "The jerk does not fade.", { size: 24, col: INK }); put(wd, "opacity", 0);
    return { cap: o.cap || "Clap once behind {her} head without warning. Repeat it five times.", pose: TT, dur: TT, frame: function (t) {
      var v = j(t), q = s(t); m.set(sitting({ root: [0, 56.5 + v * 0.8, -36], tr: [0, 3 + 13 * v, 0], up: 5 + 8 * v, neck: [0, 4 + 12 * v, 0], shR: 3.6 * v + 0.8 * q, shL: 3.6 * v + 1.6 * q, armR: { f: 26 + 16 * v, a: 8 + 17 * v, e: 48 + 34 * v, r: 24, p: 150, g: 0.35 + 0.4 * v }, armL: { f: 26 + 16 * v + 3 * q, a: 8 + 17 * v + 2 * q, e: 48 + 34 * v + 9 * q, r: 24, p: 150, w: 22 * q, g: 0.35 + 0.4 * v } }), { R: { c: clamp(v * 1.1, 0, 1), sq: 0.4 * v }, L: { c: clamp(v * 1.1, 0, 1), sq: 0.4 * v } });
      var near = 0; claps.forEach(function (c) { var a = t - c; if (a > -0.02 && a < 0.5) near = Math.max(near, 1 - a / 0.5); }); put(wv, "opacity", f2(near)); put(wd, "opacity", f2(step(t, claps[4] + 0.6, 0.4))); TR.upto(t, 1); if (t >= TT) TR.all();
    } };
  } },
  /* ---- a convulsion, drawn with restraint: under a blanket, small, with a time line ---- */
  convulsion: { label: "The convulsion, shortened", make: function (B, o) {
    var az = o.side === "L" ? -90 : 90, V = { az: az, S: 3.4, x: B.W * 0.5, y: B.H - 150, el: 7, z0: 0 }, pr = Props(B.layer, V); pr.floor(60, B.W - 60); pr.bed(12); var m = Man(B.layer, B.P, assign({ cloth: "gown", bare: true }, V)), bl = mk("path", { fill: "#E3E9EE", stroke: "#8A99A8", "stroke-width": 1.5, "stroke-linejoin": "round" }, B.layer), bl2 = mk("path", { fill: "none", stroke: "#B9C3CE", "stroke-width": 2, "stroke-linecap": "round" }, B.layer), T = 22, X0 = 120, Wd = B.W - 240;
    /* jerks of constant length (0.2 s) with pauses that grow exponentially, as recorded from the deltoid muscle (Conradsen 2013) */
    var ON = [], on_ = 5.7, sp = 0.03; while (on_ < 17.4) { ON.push(on_); on_ += 0.2 + sp; sp *= 1.15; }
    function st(t) { var ton = step(t, 1, 0.8) * (1 - 0.86 * smooth((t - 5.6) / 1.6)), q = -1; ON.forEach(function (o_) { if (t >= o_) q = t - o_; }); var amp = lerp(0.2, 1, smooth((t - 6) / 8)) * smooth((t - 5.6) / 1), j = q < 0 || q > 0.26 ? 0 : amp * (q < 0.08 ? mj(q / 0.08) : 1 - mj((q - 0.08) / 0.18)); return { ton: ton, j: j }; }
    var TR = Trace(B.layer, B.fig.defs, { x: X0, y: B.H - 96, w: Wd, h: 44, t0: 0, t1: T, y0: -0.05, y1: 1.05, n: 1600, series: [{ f: function (t) { var s = st(t); return Math.max(s.ton * 0.8, s.j); }, col: BLUE, w: 2.6 }] }); [[1, 5.6, "stiff"], [5.6, 9.5, "fast, small jerks"], [9.5, 17.6, "slower, larger, then they stop"], [17.6, T, "limp"]].forEach(function (s) { text(B.layer, X0 + TR.X((s[0] + s[1]) / 2), B.H - 18, s[2], { a: "middle", size: 21, col: MUT }); });
    return { cap: o.cap || "A tonic-clonic seizure, shortened to twenty seconds; most last about one minute. Time it, turn {obj} on {her} side when the jerks stop.", pose: 9, dur: T, frame: function (t) {
      var s = st(t), v = s.ton, j = s.j, p = supine(12, { armR: { f: 8 + 14 * v + 12 * j, a: 13 + 4 * v, e: 22 + 46 * v + 26 * j, r: 40, p: 120, g: 0.4 + 0.55 * v + 0.4 * j }, armL: { f: 8 + 14 * v + 12 * j, a: 13 + 4 * v, e: 22 + 46 * v + 26 * j, r: 40, p: 120, g: 0.4 + 0.55 * v + 0.4 * j }, legR: { f: 5 + 6 * j, k: 5 + 9 * j, a: 3, r: 12, d: -18 - 14 * v }, legL: { f: 5 + 6 * j, k: 5 + 9 * j, a: 3, r: 12, d: -18 - 14 * v } }); p.neck[1] -= 9 * v; p.up = 3 - 5 * v; m.set(posed(p), { R: { c: t < 1 ? 0 : 0.85 }, L: { c: t < 1 ? 0 : 0.85 } }); B.blanket(bl, bl2, pr, az, 2.2 * j + 1.2 * v); TR.upto(t, 1); if (t >= T) TR.all();
    } };
  } },
  /* ---- lying still, with the small sign to be found ---- */
  bed: { label: "Lying in bed", make: function (B, o) {
    var az = (o.near || o.side) === "L" ? -90 : 90, V = { az: az, S: 3.7, x: B.W * 0.5, y: B.H - 48, el: 7, z0: 4 }, pr = Props(B.layer, V); pr.floor(60, B.W - 60); pr.bed(o.head == null ? 30 : o.head); var m = Man(B.layer, B.P, assign({ cloth: "gown", bare: true }, V)), bl = mk("path", { fill: "#E3E9EE", stroke: "#8A99A8", "stroke-width": 1.5, "stroke-linejoin": "round" }, B.layer), bl2 = mk("path", { fill: "none", stroke: "#B9C3CE", "stroke-width": 2, "stroke-linecap": "round" }, B.layer), tw = o.twitch, weak = o.weak;
    return { cap: o.cap || "Stand at the foot of the bed and look, hands off.", pose: 1, frame: function (t) {
      var p = supine(o.head == null ? 30 : o.head), br = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / 3.4); p.up += 1.2 * br; if (weak) { p["arm" + weak] = { f: 2, a: 22, e: 8, r: 0, p: 20, g: 0.5 }; p["leg" + weak] = assign({}, p["leg" + weak], { r: 46, k: 8 }); } if (tw) { var j = jerk((t * (tw.hz || 3)) % 1, 0.16, 0.34) * (((t + (tw.from || 0)) % ((tw.on || 45) + (tw.off || 40))) < (tw.on || 45) ? 1 : 0); p["arm" + tw.side] = assign({}, p["arm" + tw.side], { w: 9 * j, g: 0.35 + 0.35 * j }); } if (o.free) { var q = bump(t % 9, 3, 0.8, 0.8, 1); p["arm" + o.free] = assign({}, p["arm" + o.free], { e: 22 + 34 * q, f: 8 + 6 * q }); } m.set(posed(p), { R: { c: o.asleep ? 1 : 0 }, L: { c: o.asleep ? 1 : 0 } }); if (o.blanket !== false) B.blanket(bl, bl2, pr, az, 0); else { bl.setAttribute("d", "M0,0"); bl2.setAttribute("d", "M0,0"); }
    } };
  } }
};
/* sitting, seen from the side: steady on the hands, then the hands come up and the trunk tips backward */
function sitBack(B, o) {
  var V = { az: 90, S: 3.05, x: B.W * 0.5, y: B.H - 48, el: 6, z0: -20 }, pr = Props(B.layer, V); pr.edge(); var hl = Man(B.layer, B.P, assign({ gray: true, ht: 172 }, V)), m = Man(B.layer, B.P, assign({ cloth: o.cloth || "gown" }, V)), T = 7.6;
  return { cap: o.cap || "Hands on the mattress, then hands up. A helper beside {obj}.", pose: 3.6, dur: T, loop: true, frame: function (t) {
    var up = bump(t, 1.3, 0.6, 3.2, 0.9), th = 25 * Math.pow(clamp((t - 1.9) / 1.35, 0, 1), 1.8) * (1 - step(t, 4.2, 1.2)), w = 0.8 * Math.sin(t * 2.3), p = { root: [0, 56.5, -36], pel: [0, -th * 0.35, 0], tr: [0, 5 - th - w, 0], up: 6, neck: [0, 4 - th * 0.35, 0], shR: 0, shL: 0 };
    ["R", "L"].forEach(function (k) { var s = k === "R" ? -1 : 1, H = [s * 28, 49, -40]; p["arm" + k] = up < 0.02 ? { ik: H, pole: [s, -0.2, -0.4], p: 170, g: 0 } : { f: lerp(-6, 46 + th * 0.5, up), a: lerp(12, 8, up), e: lerp(14, 34, up), r: 10, p: 90, g: 0.12 }; });
    var J = m.set(sitting(p)), on = smooth((th - 6) / 12), hx = 44, b = vadd(vmix(J.SR, J.SL, 0.65), [0, -13, -8 - 2 * on]), q = posed({ root: [hx, 92, 6], pel: [-112, 0, 0], tr: [-112, 9 + 5 * on, 0], up: 5, neck: [-104, 12, 0], legR: { ik: [hx - 4, 7, 16], r: 0 }, legL: { ik: [hx + 4, 7, -2], r: 0 } });
    q.armR = { ik: vmix([hx - 20, 104, -34], b, on), pole: [0.2, -1, 0], p: 90, g: 0.12 }; q.armL = { ik: vmix([hx - 26, 100, 6], vadd(J.SL, [6, -10, 6]), 0.35 + 0.5 * on), pole: [0.2, -1, 0.2], p: 90, g: 0.15 }; hl.set(q);
  } };
}
function pj_(e, p) { return e.m.pj(p); }
/* the print of a shoe, seen from above */
function Print(parent, x, y, S, k, rot) { var m = k === "R" ? 1 : -1; mk("path", { d: "M" + f1(-3.4 * S) + "," + f1(10 * S) + "C" + f1(-4.6 * S * (m > 0 ? 1 : 0.9)) + "," + f1(2 * S) + " " + f1(-4.9 * S) + "," + f1(-6 * S) + " " + f1((m > 0 ? -1.4 : 0.6) * S) + "," + f1(-13 * S) + "C" + f1(3.4 * S) + "," + f1(-14 * S) + " " + f1(5 * S) + "," + f1(-6 * S) + " " + f1(4.2 * S) + "," + f1(1 * S) + "C" + f1(3.8 * S) + "," + f1(6 * S) + " " + f1(4 * S) + "," + f1(9 * S) + " " + f1(3 * S) + "," + f1(12 * S) + "C" + f1(1 * S) + "," + f1(14.5 * S) + " " + f1(-2.4 * S) + "," + f1(14 * S) + " " + f1(-3.4 * S) + "," + f1(10 * S) + "Z", transform: "translate(" + f1(x) + "," + f1(y) + ") rotate(" + f1(rot) + ") scale(0.92)", fill: k === "R" ? "#3B5B7C" : "#8A99A8", opacity: 0.85 }, parent); }

function mountBody(el, o) {
  var P = personOf(o), w = whoOf(o, P), sh = shell(el, "rg-body"), W = o.w || 1100, H = o.h || 600, list = (o.actions || [{ action: o.action || "walk" }]).map(function (a) { return typeof a === "string" ? { action: a } : a; }), fig = Figure(el, W, H, say(o.aria || "{Her} whole body during the examination, drawn as a figure.", w)), root = mk("g", {}, fig.svg), cur = null, loop, B, idx = -1, btns = [], top = mk("g", {}, fig.svg), ck = text(top, W - 28, 44, "", { size: 34, bold: 1, col: NAVY, a: "end", tab: 1 }), nt = text(top, 24, H - 6, "", { size: 21, col: MUT });
  function stage(q) {
    while (root.firstChild) root.removeChild(root.firstChild); Array.prototype.slice.call(fig.defs.childNodes).forEach(function (n) { fig.defs.removeChild(n); });
    var b = { W: W, H: H, P: personOf(q.person ? { person: q.person } : o), w: w, fig: fig, layer: root, shown: q.shown, column: function (x, wd, h_) { var id = fig.pid + "c" + (++UID), m = mk("clipPath", { id: id }, fig.defs); mk("rect", { x: x, y: -20, width: wd, height: h_ + 60 }, m); return mk("g", { "clip-path": "url(#" + id + ")" }, root); }, window: function (x, y, w_, h_, f) { var v = fig.window(x, y, w_, h_, f); root.appendChild(v.outer); return v.cam; }, label: function (x, y, a, c, wd) {                             /* letter and name; a long name goes on two lines */
        var n = String(c || ""), cut = -1; if (c && wd && (a + "  " + n).length * 12.6 > wd) { var mid = n.length / 2; n.split("").forEach(function (ch, i) { if (ch === " " && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i; }); }
        if (cut < 0) { text(root, x, y, c ? [[a + "  ", 1, NAVY], [n, 0, INK]] : [[a, 1, NAVY]], { a: "middle", size: 25 }); return; }
        text(root, x, y - 28, [[a + "  ", 1, NAVY], [n.slice(0, cut), 0, INK]], { a: "middle", size: 25 }); text(root, x, y, [[n.slice(cut + 1), 0, INK]], { a: "middle", size: 25 }); },
      blanket: function (p1, p2, pr, az, bump_) { var x = az > 0 ? -48 : 48, up = [[-4, 70], [14, 73 + bump_], [40, 68 + bump_], [66, 64 + bump_ * 1.4], [86, 70 + bump_], [96, 66], [104, 47]], a = up.map(function (v) { return pr.pj([x * 0.4, v[1], v[0]]); }), b_ = [[104, 38], [60, 35], [10, 36], [-10, 40]].map(function (v) { return pr.pj([x, v[1], v[0]]); }); p1.setAttribute("d", spl(a.concat(b_), true)); var q_ = [[[20, 66], [26, 52], [22, 40]], [[52, 62], [56, 50], [52, 39]], [[80, 62], [82, 52], [80, 41]]].map(function (l) { return spl(l.map(function (v) { return pr.pj([x * 0.8, v[1] + bump_ * 0.6, v[0]]); }), false); }).join(""); p2.setAttribute("d", q_); } };
    return b;
  }
  var cap = sh.cap();
  function draw(t) { if (!cur) return; if (cur.dur && t > cur.dur) t = cur.loop ? t % cur.dur : cur.dur; cur.frame(t); if (cur.clock) { put(ck, "opacity", 1); var c_ = cur.clock(t); setText(ck, typeof c_ === "string" ? c_ : Math.floor(c_) + " s"); } else put(ck, "opacity", 0); }
  function go(i, st) {
    var q = assign({}, o, list[i], st); B = stage(q); var A = BODY_ACTIONS[q.action] || BODY_ACTIONS.walk; cur = A.make(B, q); setText(nt, cur.note || ""); if (cur.noteX) { nt.setAttribute("x", cur.noteX); nt.setAttribute("y", cur.noteY); }
    btns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); }); caption(cap, q.cap || cur.cap, w); loop.speed(cur.speed || 1); loop.start(cur.pose);
  }
  loop = Loop(el, draw); if (list.length > 1 && o.controls !== false) { var bar = sh.bar("Parts of the examination"); list.forEach(function (q, i) { btns.push(button(bar, q.label || BODY_ACTIONS[q.action].label, function () { idx = -1; go(i); }, o.auto ? "step-ctl" : "")); }); }
  var steps = o.steps || (o.auto && list.length > 1 ? list.slice(1).map(function (q, i) { return { i: i + 1 }; }) : null); go(0);
  if (list.length === 1 && o.replay !== false && cur.dur) button(cap.side, "Again", function () { go(0); });
  el.__api = { steps: steps ? steps.length : 0, setStep: function (n) { if (!steps) return; n = clamp(Math.round(n) || 0, 0, steps.length); if (n === idx) return; idx = n; var s = n ? steps[n - 1] : {}; go(s.i || 0, s); }, destroy: sh.end([loop.stop]), seek: function (t) { loop.pause(); loop.seek(t); }, show: go };
}
/* ---- Hoover sign: the hand under the weak heel feels what the leg does when the other one is lifted ---- */
BODY_ACTIONS.hoover = { label: "Hoover sign", make: function (B, o) {
  var sd = o.side || "R", ot = sd === "R" ? "L" : "R", az = sd === "R" ? 90 : -90, kind = o.hoover || "organic", F = { organic: [0.10, 0.12], functional: [0.14, 0.92], normal: [0.9, 0.9] }[kind], sg0 = az > 0 ? 1 : -1, V = { az: az, S: 4.3, x: sg0 > 0 ? B.W * 0.19 : B.W * 0.81, y: B.H - 30, el: 7, z0: 0 }, lay = B.window(sg0 > 0 ? 0 : B.W * 0.36, 0, B.W * 0.64, B.H, sg0 > 0 ? { l: 90, r: 4, t: 4, b: 4 } : { l: 4, r: 90, t: 4, b: 4 }), pr = Props(lay, V); pr.bed(24); var hb = mk("g", {}, lay), m = Man(lay, B.P, assign({ cloth: "gown", bare: true }, V)), arrow = mk("path", { fill: "none", style: "stroke:" + BLUE, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, lay), sg = sg0;
  /* the examiner's hand, palm up */
  function hand(g) { var c = shadesOf("#C3CCD5"); mk("path", { d: spl([[-62, -4], [-30, -16], [30, -16], [70, -10], [150, 8], [240, 40], [240, 96], [140, 66], [60, 40], [-20, 26], [-58, 14]].map(function (p) { return [p[0] * sg, p[1]]; }), true), fill: c[1], stroke: "#6B7B8B", "stroke-width": 1.8, "stroke-linejoin": "round" }, g); [[-60, -2, 4], [-64, 6, 12], [-56, 13, 20]].forEach(function (q) { mk("path", { d: "M" + 6 * sg + "," + q[2] + "L" + q[0] * sg + "," + q[1], stroke: "#6B7B8B", "stroke-width": 1.6, fill: "none", opacity: 0.6 }, g); }); }
  hand(hb); var X = sg > 0 ? B.W * 0.66 : 40, W_ = B.W * 0.30, bars = ["“Press your " + (sd === "R" ? "right" : "left") + " heel down.”", "“Lift your " + (ot === "R" ? "right" : "left") + " leg.”"].map(function (s, i) { var y = 78 + i * 92, g = mk("g", { opacity: 0.35 }, B.layer); text(g, X, y, s, { size: 23 }); mk("path", { d: "M" + X + "," + (y + 14) + "h" + W_, style: "stroke:" + HAIR, "stroke-width": 1.5 }, g); return { g: g, r: mk("rect", { x: X, y: y + 18, width: 0, height: 22, style: "fill:" + (i ? BLUE : GR3) }, g) }; });
  text(B.layer, X, 262, "Bars: how hard the " + (sd === "R" ? "right" : "left") + " heel", { size: 21, col: MUT }); text(B.layer, X, 290, "presses into your hand", { size: 21, col: MUT });
  return { cap: o.cap || "Hoover sign. Your hand lies under the weak heel. First ask {obj} to press it down, then to lift the other leg.", pose: 6.6, dur: 9, frame: function (t) {
    var a = bump(t, 0.8, 0.5, 1.7, 0.4), b = bump(t, 4.4, 0.6, 3.0, 0.6), f = F[0] * a + F[1] * b, p = supine(24); p["leg" + ot] = assign({}, p["leg" + ot], { f: 8 + 27 * b, k: 3 }); p["leg" + sd] = assign({}, p["leg" + sd], { f: 9 - 1.6 * f, k: 3, d: -12 - 8 * f }); var J = m.set(posed(p)), h_ = m.pj(vadd(J["heel" + sd], [0, -2.4, 0])); hb.setAttribute("transform", "translate(" + f1(h_[0]) + "," + f1(h_[1] + 14) + ")");
    var L = 70 * f; arrow.setAttribute("d", f > 0.03 ? "M" + f1(h_[0]) + "," + f1(h_[1] + 58) + "v" + f1(L) + (L > 14 ? "m-9,-11l9,11l9,-11" : "") : "M0,0"); put(bars[0].g, "opacity", t > 0.7 ? 1 : 0.35); put(bars[1].g, "opacity", t > 4.2 ? 1 : 0.35); bars[0].r.setAttribute("width", f1(W_ * F[0] * (t < 2.4 ? a : step(t, 0.8, 0.5)))); bars[1].r.setAttribute("width", f1(W_ * F[1] * step(t, 4.4, 0.6)));
  } };
} };
function shadesOf(c) { return [mix(c, "#22303F", 0.24), mix(c, "#22303F", 0.1), c, mix(c, "#FFFFFF", 0.1)]; }

/* ---- tendon reflexes: tap, watch, write the grade on the stick figure ---- */
var REFLEX = { biceps: ["Biceps", [0, 3, 10, 22, 30]], triceps: ["Triceps", [0, 3, 9, 20, 27]], br: ["Brachioradialis", [0, 3, 9, 20, 27]], knee: ["Knee", [0, 5, 17, 36, 46]], ankle: ["Ankle", [0, 4, 11, 21, 22]] };
/* where the hammer strikes: u = into the tendon, h = from the head to the hand, f = from the hand along the forearm of the examiner; for a patient who faces the right of the screen */
var TAPS_AT = { knee: { u: -90 + 12, f: 68, off: [78, 58] }, ankle: { u: 90 - 26, f: -84, flip: 1 }, biceps: { u: 8, f: 62, up: 1 }, br: { u: 4, f: 62, up: 1 }, triceps: { u: 132, f: 40, flip: 1 } };
/* a hammer in the hand of the examiner */
function Grip(parent, fig) {
  var L = 116, id = fig.pid + "gr" + (++UID), gd = mk("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: 20, y1: 0, x2: 150, y2: 0 }, fig.defs), lg = mk("linearGradient", { id: id + "l", gradientUnits: "userSpaceOnUse", x1: 20, y1: 0, x2: 150, y2: 0 }, fig.defs), C = shadesOf("#C3CCD5"); [[0, 1], [0.45, 1], [1, 0]].forEach(function (q) { mk("stop", { offset: q[0], "stop-color": C[1], "stop-opacity": q[1] }, gd); mk("stop", { offset: q[0], "stop-color": "#6B7B8B", "stop-opacity": q[1] }, lg); });
  var fa = mk("g", {}, parent), ham = mk("g", {}, parent), fi = mk("g", {}, parent);
  mk("path", { d: "M8,-13 C50,-17 110,-22 156,-26 L156,26 C110,23 50,17 8,13Z", fill: "url(#" + id + ")", stroke: "url(#" + id + "l)", "stroke-width": 1.8, "stroke-linejoin": "round" }, fa);
  mk("path", { d: "M0,0L0," + (L - 6), stroke: "#8A99A8", "stroke-width": 6.5, "stroke-linecap": "round" }, ham); mk("path", { d: "M0," + (L - 30) + "L0," + (L + 30), stroke: "#39434F", "stroke-width": 10.5, "stroke-linecap": "round" }, ham); mk("path", { d: "M-20,-8 L16,-12 C22,-11 22,11 16,12 L-20,8 C-24,6 -24,-6 -20,-8Z", fill: "#3B5B7C", stroke: "#22303F", "stroke-width": 1.6, "stroke-linejoin": "round" }, ham);
  mk("path", { d: spl([[-17, -13], [-10, -20], [4, -20], [16, -14], [20, 0], [16, 14], [4, 19], [-10, 19], [-18, 11], [-20, 0]], true), fill: C[2], stroke: "#6B7B8B", "stroke-width": 1.8 }, fi); mk("path", { d: "M-19,-7L-3,-8 M-20,2L-3,1 M-18,11L-3,10 M4,-20C-2,-15 -5,-12 -12,-12", fill: "none", stroke: "#6B7B8B", "stroke-width": 1.5, "stroke-linecap": "round", opacity: 0.75 }, fi);
  function M(g, x, y, o) { g.setAttribute("transform", "matrix(" + [x[0], x[1], y[0], y[1], o[0], o[1]].map(f3).join(",") + ")"); }
  return { at: function (c, H, sg, deg, away) {                                    /* angles: 0 = down the screen, positive = toward the front of the patient */
    var q = function (a) { return [Math.sin(a * DEG) * sg, Math.cos(a * DEG)]; }, u = q(H.u), h = H.up || H.flip ? q(H.u + (H.up ? 90 : -90)) : q(H.u + 90), th = deg * DEG, o = [c[0] - u[0] * 20, c[1] - u[1] * 20], P = [o[0] + h[0] * L + (H.off ? H.off[0] * sg * away : 0), o[1] + h[1] * L + (H.off ? H.off[1] * away : 0)], h2 = [h[0] * Math.cos(th) + u[0] * Math.sin(th), h[1] * Math.cos(th) + u[1] * Math.sin(th)], u2 = [u[0] * Math.cos(th) - h[0] * Math.sin(th), u[1] * Math.cos(th) - h[1] * Math.sin(th)], F = q(H.f), n = [-F[1] * sg, F[0] * sg];
    M(ham, u2, h2, [P[0] - h2[0] * L, P[1] - h2[1] * L]); M(fa, F, n, P); M(fi, F, n, P);
  } };
}
BODY_ACTIONS.reflex = { label: "Reflexes", make: function (B, o) {
  var gr = assign({ biceps: [2, 2], br: [2, 2], triceps: [2, 2], knee: [2, 2], ankle: [2, 2] }, o.grades), seq = (o.tap ? [].concat(o.tap) : ["knee-R", "knee-L", "ankle-R", "ankle-L"]), cur = 0, t1 = 0, done = {}, lay = mk("g", {}, B.layer), m, V, ex, pr, last = -1, per = 2.8, all = o.showAll;
  function setup(k) { while (lay.firstChild) lay.removeChild(lay.firstChild); V = { az: k === "R" ? 90 : -90, S: 3.5, x: B.W * (k === "R" ? 0.30 : 0.40), y: B.H - 6, el: 5, z0: -14 }; pr = Props(lay, V); [[-30, 30]].forEach(function (x) { pr.box(x, [62, 74], [-66, -10], "#E6EBEF"); pr.box([-26, 26], [0, 62], [-60, -20], "#C9D3DC"); }); m = Man(lay, B.P, assign({ cloth: "gown", bare: true }, V)); ex = Grip(lay, B.fig); }
  /* the stick figure for the chart */
  var X = B.W * 0.80, g = mk("g", {}, B.layer); mk("path", { d: "M0,-196 m-24,0 a24,28 0 1 0 48,0 a24,28 0 1 0 -48,0 M0,-168 V20 M-86,-60 L-46,-140 L46,-140 L86,-60 M-86,-60 L-96,26 M86,-60 L96,26 M0,20 L-40,110 L-46,226 L-74,238 M0,20 L40,110 L46,226 L74,238", transform: "translate(" + X + ",276)", fill: "none", style: "stroke:" + GR3, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  text(g, X - 150, 74, "R", { bold: 1, col: NAVY, size: 25, a: "middle" }); text(g, X + 150, 74, "L", { bold: 1, col: NAVY, size: 25, a: "middle" });
  var PT = { biceps: [66, -106], triceps: [100, -76], br: [104, -14], knee: [52, 104], ankle: [62, 214] }, LB = {};
  Object.keys(PT).forEach(function (r) { ["R", "L"].forEach(function (k, i) { var x = X + (i ? 1 : -1) * (PT[r][0] + 14), y = 276 + PT[r][1], q = mk("g", { style: "cursor:pointer", role: "button", tabindex: "0", "aria-label": REFLEX[r][0] + ", " + (i ? "left" : "right") }, g); mk("circle", { cx: x + (i ? 12 : -12), cy: y - 8, r: 24, fill: "transparent" }, q); LB[r + "-" + k] = text(q, x, y, "○", { a: i ? "start" : "end", size: 22, col: GR3 }); q.addEventListener("click", function (e) { e.stopPropagation(); play(r + "-" + k); }); }); }); text(g, X, B.H - 26, "0 absent   2+ usual   3+ brisk   4+ clonus", { a: "middle", size: 20, col: MUT });
  function show(key) { var a = key.split("-"), v = gr[a[0]][a[1] === "R" ? 0 : 1], T = LB[key], odd = v !== 2; setText(T, v === 0 ? "0" : v + "+"); T.setAttribute("font-size", 29); T.setAttribute("font-weight", 700); T.setAttribute("style", "fill:" + (odd ? CRIM : NAVY)); }
  if (all) Object.keys(LB).forEach(show);
  var list = seq.slice(), i0 = 0, off = 0; function play(key) { list = [key]; off = now_; last = -1; } var now_ = 0;
  function resp(v, r, a) { if (v <= 0 || a < 0) return 0; var A = REFLEX[r][1][v], up = v > 2 ? 0.09 : 0.13, dn = v > 2 ? 0.26 : 0.34, y = a < up ? mj(a / up) : Math.exp(-Math.pow((a - up) / dn, 2) * 1.6); if (v === 4) { y = Math.max(y * 0.9, 0); var f = 6, c = a - up; if (c > 0 && c < 1.7) y = Math.max(0, 0.55 + 0.45 * Math.cos(2 * Math.PI * f * c)) * (1 - 0.2 * c); } return A * y; }
  return { cap: o.cap || "Tap the tendon, watch the muscle, then compare the two sides.", pose: 1.5, frame: function (t) {
    now_ = t; var u = t - off, i = Math.min(list.length - 1, Math.floor(u / per)), a = u - i * per, key = list[i].split("-"), r = key[0], k = key[1], idx = i + "|" + list[i]; if (idx !== last) { last = idx; setup(k); } var v = gr[r][k === "R" ? 0 : 1], tap = 1.0, y = resp(v, r, a - tap - 0.03), low = v < 2 ? 0 : 0;
    var arm = { f: 22, a: 9, e: 66, r: 22, p: 110, g: 0.35 }, p = posed({ root: [0, 84.5, -44], tr: [0, 4, 0], up: 6, neck: [0, 8, 0], legR: { f: 84, k: 78, a: 6, r: 6, d: -14 }, legL: { f: 84, k: 78, a: 6, r: 6, d: -14 }, armR: assign({}, arm), armL: assign({}, arm) }), A = p["arm" + k], L = p["leg" + k];
    if (r === "biceps") A.e += y; if (r === "br") { A.e += y; A.p += y; } if (r === "triceps") { A.f = 42; A.e = 84 - y; A.a = 30; } if (r === "knee") { L.k -= y; if (v >= 3 && o.spread) { var q = p["leg" + (k === "R" ? "L" : "R")]; q.a -= y * 0.12; } } if (r === "ankle") { L.k = 70; L.d = 4 - y; }
    var J = m.set(p), T = { biceps: vadd(vmix(J["E" + k], J["S" + k], 0.10), J.Tr.z, 4), triceps: vadd(vmix(J["E" + k], J["S" + k], 0.12), J.Tr.z, -5), br: vadd(vmix(J["W" + k], J["E" + k], 0.25), [0, 1, 0], 3), knee: vadd(vmix(J["K" + k], J["A" + k], 0.10), [0, 0, 1], 5.6), ankle: vadd(vadd(J["A" + k], J["foot" + k], -5.4), [0, 1, 0], 2) }[r], c = m.pj(T), sg = V.az > 0 ? 1 : -1, sw = a < tap ? 1 - Math.pow(clamp((a - 0.45) / (tap - 0.45), 0, 1), 2) : 0.55 * smooth((a - tap - 0.02) / 0.35);
    ex.at(c, TAPS_AT[r], sg, 46 * sw, smooth((a - tap) / 0.15) * (1 - smooth((a - 2.1) / 0.6))); if (a > tap + 0.1) { done[list[i]] = 1; show(list[i]); }
  } };
} };

/* ---- the soles, as the examiner sees them from the foot of the bed ---- up | down | mute ---- */
BODY_ACTIONS.plantar = { label: "Plantar responses", make: function (B, o) {
  var R = assign({ R: "down", L: "down" }, o.plantar), K = B.P.skin, soft = Art(B.fig.defs, B.fig.pid + "pl"), cyc = ["R", "L"], S = 1, feet = {}, per = 5.2, y0 = 78;
  cyc.forEach(function (k, i) {
    var g = mk("g", { transform: "translate(" + (B.W / 2 + (i ? 190 : -190)) + "," + y0 + ") scale(" + (i ? 1 : -1) + ",1)" }, B.layer), f = { g: g, toes: [] }; feet[k] = f;                 /* drawn for the left foot: big toe toward the middle (x < 0) */
    mk("path", { d: spl([[-66, 96], [-92, 128], [-88, 186], [-54, 246], [-44, 306], [-62, 372], [-60, 420], [-22, 452], [30, 446], [58, 404], [66, 330], [86, 250], [104, 168], [96, 118], [56, 90], [0, 80]], true), fill: mix(K.k4, K.k5, 0.4), stroke: K.ln, "stroke-width": 2.4 }, g);
    mk("ellipse", { cx: -34, cy: 152, rx: 58, ry: 46, fill: soft.soft(K.red), opacity: 0.35 }, g); mk("ellipse", { cx: 6, cy: 398, rx: 56, ry: 46, fill: soft.soft(K.red), opacity: 0.32 }, g); mk("ellipse", { cx: -30, cy: 286, rx: 46, ry: 70, fill: soft.soft(K.k2), opacity: 0.5 }, g); mk("path", { d: "M-78,190 C-40,206 10,196 64,176", fill: "none", stroke: K.ln, "stroke-width": 2, opacity: 0.4 }, g);
    [[78, 74, 15, 40], [54, 56, 16.5, 50], [24, 42, 18, 60], [-10, 34, 19.5, 66], [-62, 40, 32, 78]].forEach(function (q, j) { var tg = mk("g", {}, g), body = mk("path", { fill: mix(K.k4, K.k5, 0.55), stroke: K.ln, "stroke-width": 2.2 }, tg), pad = mk("ellipse", { fill: soft.soft(K.red), opacity: 0.4 }, tg), cr = mk("path", { fill: "none", stroke: K.ln, "stroke-width": 2, opacity: 0.55, "stroke-linecap": "round" }, tg), nail = mk("path", { fill: mix(K.k5, "#FFFFFF", 0.4), stroke: K.ln, "stroke-width": 1.4, opacity: 0 }, tg); f.toes.push({ g: tg, b: body, p: pad, c: cr, n: nail, q: q, big: j === 4, j: j }); });
    f.line = mk("path", { d: spl([[14, 440], [54, 392], [62, 320], [78, 246], [88, 176], [60, 132], [4, 120], [-40, 134]], false), fill: "none", style: "stroke:" + BLUE, "stroke-width": 4, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 }, g); f.tool = mk("g", { opacity: 0 }, g); mk("path", { d: "M0,0L54,92", stroke: "#39434F", "stroke-width": 9, "stroke-linecap": "round" }, f.tool); mk("path", { d: "M0,0L16,27", stroke: "#B9C3CE", "stroke-width": 7, "stroke-linecap": "round" }, f.tool); f.len = f.line.getTotalLength ? f.line : null;
    f.ar = text(B.layer, B.W / 2 + (i ? 360 : -360), 190, "", { a: i ? "start" : "end", size: 26, bold: 1, col: NAVY }); text(B.layer, B.W / 2 + (i ? 360 : -360), 226, k + "  " + say("{her} " + (i ? "left" : "right") + " foot", B.w), { a: i ? "start" : "end", size: 22, col: MUT });
  });
  function toe(T, r) {                                                       /* r: +1 extended and spread, -1 curled */
    var q = T.q, up = Math.max(0, r), dn = Math.max(0, -r), len = q[3] * (1 - (T.big ? 0.26 : 0.10) * up - 0.34 * dn), w = q[2] * (1 + 0.05 * up), fan = up * (T.big ? -7 : [17, 11, 6, 1][T.j]), y = q[1] + 50 - (T.big ? 20 : 5) * up + 16 * dn, x = q[0] + up * (T.big ? -6 : [12, 8, 4, 0][T.j]);
    T.g.setAttribute("transform", "translate(" + f1(x) + "," + f1(y) + ") rotate(" + f1(fan) + ")"); T.b.setAttribute("d", spl([[-w, 14], [-w * 1.02, -len * 0.45], [-w * 0.72, -len * 0.92], [0, -len], [w * 0.72, -len * 0.92], [w * 1.02, -len * 0.45], [w, 14], [0, 26]], true)); T.p.setAttribute("cx", 0); T.p.setAttribute("cy", f1(-len * 0.52)); T.p.setAttribute("rx", f1(w * 0.9)); T.p.setAttribute("ry", f1(len * 0.42)); T.c.setAttribute("d", "M" + f1(-w * 0.8) + "," + f1(2 - 10 * dn) + "Q0," + f1(12 + 6 * up - 4 * dn) + " " + f1(w * 0.8) + "," + f1(2 - 10 * dn)); T.c.setAttribute("opacity", f2(0.35 + 0.5 * Math.max(up, dn)));
    T.n.setAttribute("d", "M" + f1(-w * 0.55) + "," + f1(-len * 0.93) + "Q0," + f1(-len - 13 * up) + " " + f1(w * 0.55) + "," + f1(-len * 0.93) + "Z"); T.n.setAttribute("opacity", f2(up * (T.big ? 0.9 : 0.4)));
  }
  return { cap: o.cap || "Stroke the outer sole from the heel to the little toe, then across. Watch the first movement of the big toe.", pose: 9, dur: per * 2, frame: function (t) {
    cyc.forEach(function (k, i) { var a = t - i * per, s = clamp((a - 0.7) / 1.9, 0, 1), on = a > 0.4 && a < 3.3, res = R[k], r = (res === "up" ? 1 : res === "down" ? -0.85 : 0) * step(a, 1.35, 0.55) * (o.hold === false ? 1 - step(a, 3.6, 0.7) : 1), f = feet[k]; f.toes.forEach(function (T) { toe(T, r + (res === "mute" ? 0 : 0)); }); f.line.setAttribute("stroke-dashoffset", f3(1 - s)); put(f.tool, "opacity", on ? 1 : 0); if (on && f.line.getPointAtLength) { var p = f.line.getPointAtLength(f.line.getTotalLength() * s); f.tool.setAttribute("transform", "translate(" + f1(p.x) + "," + f1(p.y) + ")"); }
      var word = a > 2.1 ? { up: "big toe goes up", down: "toes go down", mute: "no movement" }[res] : ""; setText(f.ar, word); f.ar.setAttribute("style", "fill:" + (res === "up" ? CRIM : NAVY)); });
  } };
} };

/* ---- pin and touch on the body, with a map ---- sense: { kind: "level" | "hemi" | "stocking" | "glove", level: "T10", side, low: 5, high: 10 } */
var LEVEL_Y = { C4: 0.815, T2: 0.79, T4: 0.735, T6: 0.685, T8: 0.645, T10: 0.602, T12: 0.555, L1: 0.53 }, LEVEL_AT = { T4: "nipples", T6: "lower end of the breastbone", T10: "navel", L1: "groin", T12: "just above the groin" };
BODY_ACTIONS.sense = { label: "Pin, from the feet up", make: function (B, o) {
  var q = assign({ kind: "level", level: "T10", low: 5, high: 10 }, o.sense), H = 176, S = 2.95, views = [{ x: B.W * 0.27, az: 0, n: "front" }, { x: B.W * 0.53, az: 180, n: "back" }], ty = (LEVEL_Y[q.level] || 0.602) * H, P0 = assign({}, B.P), figs = [];
  views.forEach(function (v) {
    var V = { az: v.az, S: S, x: v.x, y: B.H - 52, el: 0, D: 4000, gray: true, ht: H }, a = Man(B.layer, P0, V), id = B.fig.pid + "sn" + (++UID), cp = mk("clipPath", { id: id }, B.fig.defs), rc = mk("rect", { x: 0, y: 0, width: 0, height: 0 }, cp), g = mk("g", { "clip-path": "url(#" + id + ")", opacity: 0.62 }, B.layer), b = Man(g, P0, assign({}, V, { gray: true })), pose = standing({ armR: { f: 0, a: 24, e: 4, p: 20, g: 0.05 }, armL: { f: 0, a: 24, e: 4, p: 20, g: 0.05 }, up: 0, tr: [0, 0, 0] });
    Object.keys(b.parts).forEach(function (n) { var part = b.parts[n]; if (part.p) part.p.forEach(function (e, i) { e.setAttribute("fill", "#4BA1D4"); if (!i) e.setAttribute("opacity", 0); }); else Array.prototype.forEach.call(part.g.childNodes, function (e) { e.setAttribute("fill", "#4BA1D4"); }); if (part.x) part.x.style.display = "none"; if ((q.kind === "level" && /arm|slv|hand|head|neck|collar/.test(n)) || (q.kind === "stocking" && !/leg|foot/.test(n)) || (q.kind === "glove" && !/arm|hand/.test(n))) part.g.style.display = "none"; });
    a.set(pose); b.set(pose); figs.push({ v: v, V: V, a: a, rc: rc }); text(B.layer, v.x, B.H - 14, v.n, { a: "middle", size: 22, col: MUT });
    [["R", -1], ["L", 1]].forEach(function (d) { text(B.layer, v.x + d[1] * (v.az ? -1 : 1) * 118, 60, d[0], { a: "middle", size: 24, bold: 1, col: NAVY }); });
  });
  var pin = mk("g", {}, B.layer), rd = mk("g", {}, B.layer), X = B.W * 0.70, big = text(rd, X, 230, "", { size: 54, bold: 1, col: NAVY, tab: 1 }), sub = text(rd, X, 268, "how sharp, out of 10", { size: 22, col: MUT }), lv = text(rd, X, 330, "", { size: 25, bold: 1, col: CRIM }), lv2 = text(rd, X, 362, "", { size: 22, col: INK }), line = mk("path", { fill: "none", style: "stroke:" + CRIM, "stroke-width": 3, opacity: 0 }, B.layer), trail = mk("g", {}, B.layer); mk("path", { d: "M0,0L46,-46", stroke: "#39434F", "stroke-width": 3.4, "stroke-linecap": "round" }, pin); mk("circle", { cx: 48, cy: -48, r: 8, fill: "#3B5B7C" }, pin); mk("circle", { r: 4, style: "fill:" + INK }, pin);
  var hemi = q.kind === "hemi", stock = q.kind === "stocking" || q.kind === "glove", T = 7.5, sideS = q.side === "L" ? 1 : -1, yTop = stock ? (q.to === "knee" ? 0.29 : q.to === "shin" ? 0.17 : 0.075) * H : ty, dots = [];
  for (var i = 0; i < 11; i++) dots.push(lerp(4, q.kind === "level" ? ty + 26 : hemi ? 158 : yTop + 40, i / 10));
  return { cap: o.cap || (hemi ? "A pin on the same place, right and left. Ask for a number: ten is normally sharp." : "A pin from the feet upward. Ask for a number: ten is normally sharp. Mark where it changes."), pose: T + 1.5, dur: T + 2.5, frame: function (t) {
    var k = clamp((t - 0.6) / T, 0, 1), n = Math.min(10, Math.floor(k * 11)), y = dots[n], f = figs[0], x = hemi ? (n % 2 ? sideS : -sideS) * (y < 80 ? 10 : y < 112 ? 9 : 12) : (y < 85 ? -10 : -6), hot = hemi ? (n % 2 === 1) : y < yTop, c = f.a.pj([x, y, 14]), dip = Math.abs(Math.sin(k * 11 * Math.PI)) * 10; pin.setAttribute("transform", "translate(" + f1(c[0] + dip) + "," + f1(c[1] - dip) + ")"); put(pin, "opacity", k >= 1 ? 0 : 1); setText(big, String(hot ? q.low : q.high)); big.setAttribute("style", "fill:" + (hot ? CRIM : NAVY));
    while (trail.childNodes.length > n + 1) trail.removeChild(trail.lastChild); while (trail.childNodes.length < n + 1) { var j = trail.childNodes.length, yy = dots[j], xx = hemi ? (j % 2 ? sideS : -sideS) * (yy < 80 ? 10 : yy < 112 ? 9 : 12) : (yy < 85 ? -10 : -6), hh = hemi ? j % 2 === 1 : yy < yTop, cc = f.a.pj([xx, yy, 14]); mk("circle", { cx: f1(cc[0]), cy: f1(cc[1]), r: 5, style: hh ? "fill:none;stroke:" + CRIM : "fill:" + NAVY, "stroke-width": 2.4 }, trail); }
    var on = hemi ? 0 : y >= yTop, yy2 = f.a.pj([0, yTop, 0])[1], top_ = f.a.pj([0, Math.min(y, yTop), 0])[1]; figs.forEach(function (g) { var x0 = g.v.x - 260, w = 520; if (hemi) { var left = (sideS < 0) !== !!g.v.az; x0 = left ? g.v.x - 260 : g.v.x; w = 260; g.rc.setAttribute("y", k >= 1 ? 0 : f1(g.a.pj([0, y + 2, 0])[1])); } else g.rc.setAttribute("y", f1(top_)); g.rc.setAttribute("x", f1(x0)); g.rc.setAttribute("width", w); g.rc.setAttribute("height", 900); });
    put(line, "opacity", on ? 1 : 0); if (on) line.setAttribute("d", figs.map(function (g) { return "M" + f1(g.v.x - (stock ? 60 : 84)) + "," + f1(yy2) + "h" + (stock ? 120 : 168); }).join("")); setText(lv, on ? (stock ? "" : "Level " + q.level) : hemi && k >= 1 ? (sideS < 0 ? "Less on the right" : "Less on the left") : ""); setText(lv2, on && LEVEL_AT[q.level] && !stock ? "at the " + LEVEL_AT[q.level] + ", front and back" : on && stock ? "Dull up to the " + ({ knee: "knees", shin: "middle of the shins" }[q.to] || "ankles") + ", both sides" : "");
  } };
} };
/* ==========================================================================
   SCENE "hand": one hand close up, with a trace of the movement.
   Drawn as a LEFT hand seen from the thumb side, fingers up, palm to the right of the screen (millimeters, y up); the RIGHT hand is its mirror image.
   ========================================================================== */
var FIN = { index: { b: [-2, 92], l: [45, 26, 21], r: [11.4, 9.3, 8.0, 6.7] }, middle: { b: [-7, 95], l: [49, 30, 22], r: [11.4, 9.4, 8.1, 6.8] }, ring: { b: [-11, 90], l: [45, 28, 22], r: [10.8, 8.9, 7.7, 6.5] }, little: { b: [-14, 82], l: [35, 21, 19], r: [9.4, 7.7, 6.7, 5.7] } }, THB = { b: [13, 20], l: [45, 34, 25], r: [15, 12.4, 10.6, 8.4] };
function chain(b, l, ang) { var P = [b.slice()], a = 0, D = []; l.forEach(function (q, i) { a += ang[i]; D.push(a); var p = P[P.length - 1]; P.push([p[0] + q * Math.sin(a * DEG), p[1] + q * Math.cos(a * DEG)]); }); return { P: P, D: D }; }
/* opening between thumb and index: u = 0 touching, 1 wide open */
function pinch(u) { return { index: [lerp(33, -6, u), lerp(52, 16, u), lerp(26, 8, u)], thumb: [lerp(33, 47, u), lerp(6, 6, u), lerp(-10, -2, u)] }; }
function tipsApart(u) { var p = pinch(u), a = chain(FIN.index.b, FIN.index.l, p.index).P[3], b = chain(THB.b, THB.l, p.thumb).P[3]; return Math.max(0, Math.hypot(a[0] - b[0], a[1] - b[1]) - 14.2) / 10; }
var OPEN = (function () { var T = [], z = tipsApart(0); for (var i = 0; i <= 60; i++) T.push([tipsApart(i / 60) - z, i / 60]); return function (cm) { for (var i = 1; i < T.length; i++) if (cm <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (cm - T[i - 1][0]) / (T[i][0] - T[i - 1][0] || 1)); return 1 + (cm - T[60][0]) / 14; }; })();
function HandFig(parent, P, o) {
  var g = mk("g", {}, parent), K = P.skin, base = [K.k2, mix(K.k2, K.k3, 0.55), mix(K.k3, K.k4, 0.25), mix(K.k3, K.k4, 0.95)], dim = base.map(function (c) { return mix(c, K.k1, 0.24); }), S = o.S || 2.6, X = function (p) { return [p[0] * S, -p[1] * S]; }, parts = [];
  function limb(col) { var e = mk("g", {}, g), a = [mk("path", { fill: K.ln, opacity: 0.8 }, e)]; for (var i = 0; i < 4; i++) a.push(mk("path", { fill: col[i] }, e)); return { g: e, a: a, x: mk("path", { fill: "none", stroke: K.ln, "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.5 }, e), n: mk("path", { fill: mix(K.k5, "#FFFFFF", 0.35), stroke: K.ln, "stroke-width": 1.4, opacity: 0.9 }, e) }; }
  function draw(L, links, R) {                                                 /* links of [x, y, r] in mm */
    var T = [[1, 0], [0.90, 0.1], [0.77, 0.23], [0.58, 0.42]], C = links.map(function (l) { return l.map(function (c) { var q = X(c); return [q[0], q[1], c[2] * S]; }); }), rot = (R || 0) * DEG, lx = -0.86 * Math.cos(rot) - 0.5 * Math.sin(rot), ly = 0.86 * Math.sin(rot) - 0.5 * Math.cos(rot); if (o.flip) lx = -lx;
    L.a[0].setAttribute("d", C.map(function (l) { return hull(l.map(function (c) { return [c[0], c[1], c[2] + 2]; })); }).join("")); T.forEach(function (t, i) { L.a[i + 1].setAttribute("d", C.map(function (l) { return hull(l.map(function (c) { return [c[0] + c[2] * t[1] * lx, c[1] + c[2] * t[1] * ly, c[2] * t[0]]; })); }).join("")); });
  }
  var F = { little: limb(dim), ring: limb(dim), middle: limb(base.map(function (c) { return mix(c, K.k1, 0.10); })), body: limb(base), index: limb(base), thumb: limb(base) }, arm = mk("path", { stroke: "#54708A", "stroke-width": 2.2, fill: o.cloth || "#CFDDE7", "stroke-linejoin": "round" }), arm2 = mk("path", { fill: "none", stroke: "#54708A", "stroke-width": 2, opacity: 0.6, "stroke-linecap": "round" });
  F.body.g.insertBefore(mk("g"), null); g.appendChild(arm); g.appendChild(arm2);
  function finger(L, f, c) {
    var P_ = c.P, r = f.r; draw(L, [[[P_[0][0], P_[0][1], r[0]], [P_[1][0], P_[1][1], r[1]]], [[P_[1][0], P_[1][1], r[1]], [P_[2][0], P_[2][1], r[2]]], [[P_[2][0], P_[2][1], r[2]], [P_[3][0], P_[3][1], r[3]]]], o.rot);
    var d = ""; [1, 2].forEach(function (i) { var a = (c.D[i - 1] + c.D[i]) / 2 * DEG, n = [Math.cos(a), -Math.sin(a)], p = P_[i], q0 = X([p[0] + n[0] * r[i] * 0.98, p[1] + n[1] * r[i] * 0.98]), q1 = X([p[0] + n[0] * r[i] * 0.2, p[1] + n[1] * r[i] * 0.2]); d += "M" + pt(q0) + "L" + pt(q1); var b0 = X([p[0] - n[0] * r[i] * 0.9 + 1.6 * Math.sin(a), p[1] - n[1] * r[i] * 0.9 + 1.6 * Math.cos(a)]), b1 = X([p[0] - n[0] * r[i] * 0.45 + 1.6 * Math.sin(a), p[1] - n[1] * r[i] * 0.45 + 1.6 * Math.cos(a)]); d += "M" + pt(b0) + "L" + pt(b1); }); L.x.setAttribute("d", d);
    var a3 = c.D[2] * DEG, n3 = [Math.cos(a3), -Math.sin(a3)], t3 = [Math.sin(a3), Math.cos(a3)], tp = P_[3], at = function (u, v) { return X([tp[0] + t3[0] * u - n3[0] * v, tp[1] + t3[1] * u - n3[1] * v]); }, rr = r[3]; L.n.setAttribute("d", spl([at(-9, rr * 1.02), at(-2, rr * 1.12), at(rr * 0.75, rr * 0.92), at(rr * 0.55, rr * 0.52), at(-3, rr * 0.62), at(-9, rr * 0.72)], true));
  }
  return { node: g, X: X, set: function (p) {
    var w = p.wrist || 0, tr = "translate(" + f1((p.x || 0)) + "," + f1((p.y || 0)) + ") scale(" + (o.flip ? -1 : 1) + ",1) rotate(" + f2((o.rot || 0) + (p.tilt || 0)) + ")"; g.setAttribute("transform", tr);
    /* the forearm stays, the hand turns at the wrist */
    var H = "rotate(" + f2(w) + ")"; ["little", "ring", "middle", "body", "index", "thumb"].forEach(function (k) { F[k].g.setAttribute("transform", H); });
    var oth = p.others || [6, 14, 6], ang = { little: p.little || [oth[0] - 6, oth[1] + 8, oth[2] + 2], ring: p.ring || [oth[0] - 1, oth[1] + 3, oth[2]], middle: p.middle || oth }; ["little", "ring", "middle"].forEach(function (k) { finger(F[k], FIN[k], chain(FIN[k].b, FIN[k].l, ang[k])); });
    var th = chain(THB.b, THB.l, p.thumb), ix = chain(FIN.index.b, FIN.index.l, p.index);
    draw(F.body, [[[-1, -8, 15.5], [0, 8, 17], [-4, 48, 16.5], [4, 40, 18]], [[-4, 48, 16.5], [4, 44, 17], [-5, 88, 12.5], [4, 84, 12.5]]], o.rot); F.body.x.setAttribute("d", spl([[23, 78], [17, 62], [19, 40], [28, 22]].map(X), false)); F.body.n.setAttribute("d", "M0,0");
    draw(F.thumb, [[[THB.b[0] - 2, THB.b[1] - 6, 12], [THB.b[0], THB.b[1], THB.r[0]], [th.P[1][0], th.P[1][1], THB.r[1]]], [[th.P[1][0], th.P[1][1], THB.r[1]], [th.P[2][0], th.P[2][1], THB.r[2]]], [[th.P[2][0], th.P[2][1], THB.r[2]], [th.P[3][0], th.P[3][1], THB.r[3]]]], o.rot); finger2(F.thumb, th); finger(F.index, FIN.index, ix);
    arm.setAttribute("d", spl([[-20, -8, 1], [-24, -60], [-27, -150], [-28, -220, 1], [28, -220, 1], [27, -150], [23, -60], [19, -8, 1], [0, -12]].map(function (q) { var v = X(q); v[2] = q[2]; return v; }), true)); arm2.setAttribute("d", spl([[-21, -20], [0, -25], [20, -20]].map(X), false) + spl([[-8, -60], [-12, -110], [-10, -170]].map(X), false));
    return { index: ix, thumb: th };
  } };
  function finger2(L, c) { var r = THB.r, d = "", p = c.P[2], a = (c.D[1] + c.D[2]) / 2 * DEG, n = [Math.cos(a), -Math.sin(a)], q0 = X([p[0] - n[0] * r[2] * 0.95, p[1] - n[1] * r[2] * 0.95]), q1 = X([p[0] - n[0] * r[2] * 0.2, p[1] - n[1] * r[2] * 0.2]); d = "M" + pt(q0) + "L" + pt(q1); L.x.setAttribute("d", d); var a3 = c.D[2] * DEG, n3 = [Math.cos(a3), -Math.sin(a3)], t3 = [Math.sin(a3), Math.cos(a3)], tp = c.P[3], rr = r[3], at = function (u, v) { return X([tp[0] + t3[0] * u + n3[0] * v, tp[1] + t3[1] * u + n3[1] * v]); }; L.n.setAttribute("d", spl([at(-11, rr * 0.98), at(-2, rr * 1.08), at(rr * 0.8, rr * 0.86), at(rr * 0.6, rr * 0.42), at(-4, rr * 0.5), at(-11, rr * 0.62)], true)); }
}
/* ---- finger taps: amplitude in cm, rate per second; both may change over the 15 seconds ---- */
var TAPS = {
  normal: { rate: 4.2, amp: 9, irr: 0.04, name: "Usual taps", say: "Wide, fast and even to the end." },
  parkinson: { rate: 3.6, rate2: 2.3, amp: 8, amp2: 2.6, irr: 0.10, halts: [6.2, 10.6], name: "Parkinson disease", say: "Each tap is a little smaller and slower than the last, with halts." },
  psp: { rate: 4, amp: 2.5, irr: 0.05, name: "Progressive supranuclear palsy", say: "Small from the first tap and just as small at the end: no fading." },
  cerebellar: { rate: 2.7, amp: 8, irr: 0.42, name: "Cerebellar disease", say: "Size and rhythm change from tap to tap." },
  weak: { rate: 3, amp: 6, irr: 0.05, name: "Weakness from the brain or cord", say: "Slower and a little smaller, but even." },
  functional: { rate: 1.3, amp: 6.5, irr: 0.3, halts: [4, 7.4, 11.5], name: "Functional slowness", say: "Very slow and uneven, without steady fading; it changes when attention moves away." }
};
function tapSim(k, seed) {
  var q = typeof k === "object" ? assign({}, TAPS[k.base] || TAPS.normal, k) : TAPS[k] || TAPS.normal, T = 15, r = RNG(seed || 5), out = [], t = 0.3, g = function (a, b) { return 0.5 * (r() + r()) * (b - a) + a; }; r(); r();
  while (t < T) { var u = t / T, rate = lerp(q.rate, q.rate2 || q.rate, u), amp = lerp(q.amp, q.amp2 == null ? q.amp : q.amp2, Math.pow(u, 0.8)), d = 1 / rate * (1 + g(-1, 1) * q.irr * 1.2), a = Math.max(0.3, amp * (1 + g(-1, 1) * q.irr * 1.4)); (q.halts || []).forEach(function (h_) { if (t <= h_ && t + d > h_) d += 0.55 + r() * 0.5; }); out.push([t, d, a]); t += d; }
  return { q: q, taps: out, at: function (x) { for (var i = 0; i < out.length; i++) { var o = out[i]; if (x >= o[0] && x < o[0] + o[1]) { var base = 1 / q.rate * 1.15, hold = Math.max(0, o[1] - base), p = clamp((x - o[0] - hold) / (o[1] - hold), 0, 1); return o[2] * Math.pow(Math.sin(Math.PI * p), 1.25); } } return 0; } };
}
var HAND_ACTS = {
  taps: { label: "Finger taps", make: function (o) { var s = tapSim(o.pattern || "normal", o.seed); return { T: 15, ylab: "Opening, cm", y1: 10, yt: [[0, "0", 1], [5, "5"], [10, "10"]], f: s.at, rot: 0, cap: "“Tap your thumb with your index finger, as wide and as fast as you can.” Fifteen seconds.", say: s.q.say, name: s.q.name, pose: function (t) { var a = s.at(t), u = OPEN(a), p = pinch(u); return { index: p.index, thumb: p.thumb, others: [4 + 5 * (1 - u), 18 + 8 * (1 - u), 8], tilt: -2 + 2 * u }; } }; } },
  rest: { label: "Hand at rest", make: function (o) { var hz = o.hz || 4.8, A = o.amp == null ? 1 : o.amp, f = function (t) { return A * (1 + 0.22 * Math.sin(t * 0.9)) * Math.sin(2 * Math.PI * hz * t); }; return { T: 4, ylab: "Movement of the thumb, cm", y0: -2, y1: 2, yt: [[-1, "−1"], [0, "0", 1], [1, "1"]], f: f, rot: 90, lift: 70, cap: "Hand resting, muscles loose. Give {obj} a sum to do and watch.", say: A ? "About " + Math.round(hz) + " beats a second, at rest: the thumb rolls against the fingers." : "Still.", pose: function (t) { var v = f(t); return { index: [34 + 7 * v, 40 + 6 * v, 20], thumb: [26 - 6 * v, 8 - 5 * v, 6 - 6 * v], others: [32 + 5 * v, 38 + 4 * v, 18], wrist: 6 + 2.4 * v }; } }; } },
  posture: { label: "Arms held out", make: function (o) { var hz = o.hz || 7, A = o.amp == null ? 0.8 : o.amp, f = function (t) { return A * (1 + 0.2 * Math.sin(t * 1.1)) * Math.sin(2 * Math.PI * hz * t); }; return { T: 4, ylab: "Movement of the fingertip, cm", y0: -2, y1: 2, yt: [[-1, "−1"], [0, "0", 1], [1, "1"]], f: f, rot: 90, lift: 40, cap: "Arms held straight out, palms down, twenty seconds.", say: A ? "About " + Math.round(hz) + " beats a second while the arm is held up." : "Steady.", pose: function (t) { var v = f(t); return { index: [1, 4, 3], thumb: [16, 4, 0], others: [2, 5, 3], wrist: -3 * v }; } }; } },
  myoclonus: { label: "Jerks", make: function (o) { var r = RNG(o.seed || 31), J = [], t = 0.7; while (t < 12) { J.push([t, 0.35 + r() * 0.65, r()]); t += 0.35 + r() * r() * 3.2; } var one = function (a) { return a < 0 ? 0 : a < 0.04 ? mj(a / 0.04) : Math.exp(-(a - 0.04) / 0.055); }, f = function (t) { var v = 0; J.forEach(function (q) { v += q[1] * one(t - q[0]); }); return v * 3; }; return { T: 12, ylab: "Movement of the fingers, cm", y0: -0.3, y1: 4, yt: [[0, "0", 1], [3, "3"]], f: f, rot: 90, lift: 60, cap: "Hands in the lap. Watch for two minutes and count.", say: "Single, sudden, shorter than a blink, without a rhythm.", pose: function (t) { var a = 0, b = 0; J.forEach(function (q) { var v = q[1] * one(t - q[0]); if (q[2] < 0.6) a += v; else b += v; }); return { index: [18 + 26 * a, 26 + 20 * a, 14], thumb: [28 - 8 * b, 6 - 10 * b, 4], others: [18 + 20 * a + 26 * b, 26 + 14 * a, 12], wrist: 4 + 12 * b }; } }; } },
  /* slow, flowing, each finger by itself, never twice the same */
  athetosis: { label: "Hands in the lap", make: function (o) {
    var T = 16, A = o.amp == null ? 1 : o.amp, W = ["thumb", "index", "middle", "ring", "little", "wrist"].map(function (n, i) { var r = RNG((o.seed || 7) + i * 13), K = [[0, r() * 0.5]], t = 0.2 + i * 0.22; r(); while (t < T + 2) { var d = 0.7 + r() * 1.1, v = clamp(K[K.length - 1][1] + (r() < 0.5 ? -1 : 1) * (0.35 + 0.5 * r()), 0, 1); if (Math.abs(v - K[K.length - 1][1]) < 0.2) v = K[K.length - 1][1] > 0.5 ? 0.08 : 0.9; K.push([t + d, v]); t += d + (r() < 0.3 ? 0.35 : 0.02); } return function (x) { for (var j = 1; j < K.length; j++) if (x < K[j][0]) { var a = K[j - 1], b = K[j], s = Math.max(a[0], b[0] - 1.7); return A * lerp(a[1], b[1], x < s ? 0 : mj((x - s) / (b[0] - s))); } return 0; }; });
    var F = function (v) { return [lerp(-6, 46, v), lerp(4, 64, v), lerp(2, 34, v)]; };
    return { T: T, ylab: "Bend of each finger", y0: 0, y1: 5, yt: [[4, "thumb"], [3, "index"], [2, "middle"], [1, "ring"], [0, "little"]], f: W[1], series: [0, 1, 2, 3, 4].map(function (i) { return { f: function (t) { return 4 - i + 0.86 * W[i](t); }, col: i === 1 ? BLUE : SLATE, w: 3 }; }), rot: 90, lift: 60, cap: "Hands in the lap. Watch the fingers for a minute, then talk to {obj} and watch again.", say: A ? "The fingers stretch and curl one after another, flowing, never twice in the same order." : "Still.",
      pose: function (t) { var h_ = W[0](t); return { index: F(W[1](t)), middle: F(W[2](t)), ring: F(W[3](t)), little: F(W[4](t)), thumb: [lerp(40, 16, h_), lerp(8, -16, h_), lerp(2, -22, h_)], wrist: 4 + 16 * (W[5](t) - 0.4) }; } };
  } },
  asterixis: { label: "Wrists bent back", make: function (o) { var r = RNG(12), J = [], t = 1; if (o.amp !== 0) while (t < 10) { J.push([t, 0.7 + r() * 0.3]); t += 0.5 + r() * 1.3; } var f = function (t) { var v = 0; J.forEach(function (q) { var a = t - q[0]; if (a > 0 && a < 0.4) v = Math.max(v, q[1] * (a < 0.09 ? mj(a / 0.09) : 1 - mj((a - 0.16) / 0.2))); }); return v; }; return { T: 10, ylab: "Drop of the hand, degrees", y0: -5, y1: 45, yt: [[0, "0", 1], [30, "30"]], f: function (t) { return 34 * f(t); }, rot: 90, low: 0.7, cap: "“Stop the traffic.” Wrists bent back, fingers spread, thirty seconds.", say: J.length ? "The hand drops and comes back: the muscles let go for a moment." : "No flap.", pose: function (t) { var v = f(t); return { index: [-2 + 8 * v, 6, 4], thumb: [24, 2, 0], others: [0 + 8 * v, 8, 4], wrist: -44 + 34 * v }; } }; } },
  hoffmann: { label: "Hoffmann sign", make: function (o) { var pos = o.hoffmann !== "absent", per = 3.2, tap = 1.5, f = function (t) { var a = (t % per) - tap - 0.05; return pos && a > 0 ? 24 * (a < 0.10 ? mj(a / 0.10) : Math.exp(-Math.pow((a - 0.10) / 0.42, 2))) : 0; }; return { T: 9.6, ylab: "Bend of the thumb, degrees", y0: -3, y1: 32, yt: [[0, "0", 1], [20, "20"]], f: f, bands: [0, 1, 2].map(function (i) { return [i * per + tap - 0.03, i * per + tap + 0.03, NAVY, 0.9]; }), rot: 90, lift: 70, cap: "Hold the middle finger, flick its nail downward and let go. Watch the thumb and the index finger.", say: pos ? "Thumb and index finger bend at each flick: present." : "Thumb and index finger stay still: absent.", foot: "Dark lines: three flicks", hold: true, pose: function (t) { var v = f(t) / 24, a = (t % per) - tap, k = a < -0.5 ? 0 : a < 0 ? mj((a + 0.5) / 0.4) : a < 0.05 ? 1 - mj(a / 0.05) : 0; return { index: [26 + 12 * v, 28 + 26 * v, 14 + 18 * v], middle: [-4, 6, 6 + 40 * k], thumb: [30 - 10 * v, 4 - 22 * v, 4 - 30 * v], others: [22, 30, 14], wrist: -8, k: k }; } }; } }
};
/* words broken into lines of at most n letters */
function lines(g, x, y, n, size, s) { while (g.firstChild) g.removeChild(g.firstChild); var L_ = [""]; String(s || "").split(" ").forEach(function (q) { if ((L_[L_.length - 1] + " " + q).length > n) L_.push(q); else L_[L_.length - 1] += (L_[L_.length - 1] ? " " : "") + q; }); L_.forEach(function (l, i) { text(g, x, y + i * size * 1.26, l, { size: size }); }); }
function mountHand(el, o) {
  var P0 = personOf(o), w = whoOf(o, P0), sh = shell(el, "rg-hand"), many = Array.isArray(o.hands) && o.hands.length > 1, list = many ? o.hands : [o], W = o.w || 1100, H = o.h || (many ? 560 : 540), fig = Figure(el, W, H, say(o.aria || "{Her} hand seen close up during the examination, with a trace of the movement.", w)), root = mk("g", {}, fig.svg), cap = sh.cap(), cur = [], loop, idx = -1, acts = o.actions || null, btns = [], revealed = false, wPh = 0;
  function build(act) {
    while (root.firstChild) root.removeChild(root.firstChild); Array.prototype.slice.call(fig.defs.childNodes).forEach(function (n) { fig.defs.removeChild(n); }); cur = [];
    list.forEach(function (q, i) {
      var c = assign({}, o, q, { hands: null }), a = HAND_ACTS[act || c.action || "taps"].make(c), P = personOf(c), side = c.side || "R", flip = side === "R", cw = W / list.length, x0 = many ? i * cw : 0, vw = many ? cw - 14 : W * 0.46, vh = many ? H - 196 : H - 6, S = a.rot ? vw / 290 : (vh - (many ? 60 : 110)) / 208, hx, hy;
      if (a.rot) { hx = x0 + (flip ? vw * 0.76 : vw * 0.24); hy = (many ? vh : H) * (a.low || 0.44); } else { hy = vh - (many ? 58 : 96); hx = x0 + vw * 0.5 + (flip ? 1 : -1) * 14 * S; }
      var win = fig.window(x0, 0, vw, vh, a.rot ? { l: flip ? 4 : 80, r: flip ? 80 : 4, t: 4, b: 4 } : { l: 4, r: 4, t: 4, b: many ? 40 : 70 }); root.appendChild(win.outer); var lay = win.cam, hf = HandFig(lay, P, { S: S, flip: flip, rot: a.rot }), ex = a.hold ? grip(lay, S, flip) : null;
      var TR = many ? Trace(root, fig.defs, { x: x0 + 52, y: H - 176, w: cw - 80, h: 104, t0: 0, t1: a.T, y0: a.y0 == null ? -0.3 : a.y0, y1: a.y1, n: 1500, yt: i ? a.yt.map(function (v) { return [v[0], null, v[2]]; }) : a.yt, xt: [[0, "0"], [a.T, a.T + " s", "end"]], series: [{ f: a.f, col: BLUE, w: 2.4 }] }) : Trace(root, fig.defs, { x: W * 0.50, y: 96, w: W * 0.47, h: 250, t0: 0, t1: a.T, y0: a.y0 == null ? -0.3 : a.y0, y1: a.y1, n: 1800, ylab: a.ylab, yt: a.yt, xt: [[0, "0"], [a.T / 2, String(a.T / 2)], [a.T, a.T + " s", "end"]], bands: a.bands, series: a.series || [{ f: a.f, col: BLUE, w: 3 }] });
      if (a.foot && !many) text(root, W * 0.50, 412, a.foot, { size: 21, col: MUT }); text(root, many ? x0 + 16 : 16, 34, [[side, 1, NAVY], ["  " + (many && c.label ? c.label : say("{her} " + (flip ? "right" : "left") + " hand", w)), many && c.label ? 1 : 0, many && c.label ? NAVY : MUT]].slice(many && c.label ? 1 : 0), { size: 24 });
      var nm = mk("g", {}, root); nm.at = [many ? x0 + 16 : W * 0.50, many ? H - 14 : 446, many ? 21 : 24]; cur.push({ a: a, hf: hf, hx: hx, hy: hy, TR: TR, nm: nm, ex: ex, c: c, S: S, flip: flip });
    });
    caption(cap, o.cap || cur[0].a.cap, w); btns.forEach(function (b) { b.b.setAttribute("aria-pressed", String(b.k === act)); }); loop.start(cur[0].a.T); reveal(revealed);
  }
  function reveal(v) { revealed = v; cur.forEach(function (e) { lines(e.nm, e.nm.at[0], e.nm.at[1], many ? 60 : 44, e.nm.at[2], v ? say(many ? (e.c.name || e.a.name || e.a.say) : (o.named !== false && e.a.name && o.name ? e.a.name + ". " : "") + e.a.say, w) : ""); }); }
  loop = Loop(el, function (t) { cur.forEach(function (e) { var u = Math.min(t, e.a.T), p = e.a.pose(u); e.hf.set(assign({ x: e.hx, y: e.hy }, p)); if (e.ex) e.ex(p, e.hx, e.hy); e.TR.upto(u, 1); if (t >= e.a.T) e.TR.all(); }); });
  /* the examiner's fingers around the middle finger */
  function grip(lay, S, flip) { var g = mk("g", {}, lay), c = shadesOf("#C3CCD5"), up = mk("path", { fill: c[1], stroke: "#6B7B8B", "stroke-width": 2, "stroke-linejoin": "round" }, g), th = mk("path", { fill: c[2], stroke: "#6B7B8B", "stroke-width": 2, "stroke-linejoin": "round" }, g); g.parentNode.insertBefore(g, g.parentNode.firstChild); lay.appendChild(th); return function (p, x, y) { var s = flip ? -1 : 1, ch = chain(FIN.middle.b, FIN.middle.l, p.middle), M = function (q) { var a = (p.wrist || 0) * DEG, xx = q[0] * Math.cos(a) + q[1] * Math.sin(a) * 1, yy = q[1] * Math.cos(a) - q[0] * Math.sin(a), X = yy * S, Y = xx * S; return [x + s * X, y + Y]; }, mid = M(ch.P[2]), tip = M(ch.P[3]); var a1 = [mid[0] - s * 14, mid[1] + 12]; up.setAttribute("d", spl([[a1[0] - s * 22, a1[1] + 4], [a1[0] + s * 6, a1[1] - 4], [a1[0] + s * 60, a1[1] + 8], [a1[0] + s * 190, a1[1] + 30], [a1[0] + s * 190, a1[1] + 74], [a1[0] + s * 60, a1[1] + 44], [a1[0] - s * 6, a1[1] + 32]], true)); var k = p.k || 0, t0 = [tip[0] + s * 2, tip[1] - 14 - 6 * (1 - k)]; th.setAttribute("d", spl([[t0[0] - s * 20, t0[1] - 6], [t0[0] - s * 2, t0[1] + 8], [t0[0] + s * 24, t0[1] - 2], [t0[0] + s * 150, t0[1] - 54], [t0[0] + s * 150, t0[1] - 104], [t0[0] + s * 30, t0[1] - 44], [t0[0] - s * 8, t0[1] - 30]], true)); }; }
  var bar = sh.bar("Parts of the examination"); if (acts) acts.forEach(function (k) { btns.push({ k: k, b: button(bar, HAND_ACTS[k].label, function () { idx = -1; build(k); }) }); }); button(cap.side, "Again", function () { build(curAct); }); var rb = button(cap.side, "Name it", function () { reveal(!revealed); rb.setAttribute("aria-pressed", String(revealed)); }, "step-ctl"); var curAct = acts ? acts[0] : null, b0 = build; build = function (k) { curAct = k; b0(k); };
  build(curAct);
  /* steps: 1 = words under the trace */
  el.__api = { steps: 1, setStep: function (n) { n = clamp(Math.round(n) || 0, 0, 1); reveal(n > 0); rb.setAttribute("aria-pressed", String(n > 0)); if (n === 0 && idx > 0) build(curAct); idx = n; }, destroy: sh.end([loop.stop]), seek: function (t) { loop.pause(); loop.seek(t); } };
}
/* ==========================================================================
   SCENE "breath": the single-breath count, breathing lying flat, neck flexion, with a read-out of the vital capacity
   ========================================================================== */
/* chest and belly from the side, lying at an angle. Belly and rib cage move apart or against each other. */
var BREATH_ACTS = {
  /* count aloud in one breath: two numbers a second; the voice fades near the end */
  count: { label: "Count in one breath", make: function (B, o) {
    var N = o.count || 45, V = FaceView(B.fig, { x: 0, y: 0, w: B.W * 0.46, h: B.H - 4, f: { l: 30, r: 30 } }, B.P, assign({}, o.signs || {}, { gown: o.gown })); B.layer.appendChild(V.over); var outer = B.fig.svg.lastChild, T0 = 2.4, rate = 2, T = T0 + N / rate, X = B.W * 0.52, big = text(B.layer, X, 190, "", { size: 130, bold: 1, col: NAVY, tab: 1 }), sub = text(B.layer, X, 236, "", { size: 23, col: MUT }), Y = 330, w_ = B.W * 0.44, sc = function (n) { return X + n / 50 * w_; };
    mk("path", { d: "M" + X + "," + Y + "h" + f1(w_), style: "stroke:" + HAIR, "stroke-width": 1.5 }, B.layer); [0, 10, 20, 30, 40, 50].forEach(function (n) { mk("path", { d: "M" + f1(sc(n)) + "," + (Y - 5) + "v10", style: "stroke:" + HAIR, "stroke-width": 1.5 }, B.layer); text(B.layer, sc(n), Y + 32, String(n), { a: "middle", size: 21, col: MUT, tab: 1 }); }); mk("rect", { x: f1(sc(25)), y: Y - 26, width: f1(sc(50) - sc(25)), height: 20, style: "fill:" + GR1 }, B.layer); text(B.layer, sc(25) + 6, Y - 34, "25 or more: usual", { size: 21, col: MUT }); var bar = mk("rect", { x: X, y: Y - 26, width: 0, height: 20, style: "fill:" + (N < 20 ? CRIM : BLUE) }, B.layer), vc = mk("g", { "class": "rg-fade", opacity: 0 }, B.layer);
    if (o.vc) { text(vc, X, Y + 92, [[Number(o.vc).toFixed(1) + " L", 1, NAVY], ["   vital capacity, measured", 0, MUT]], { size: 25 }); if (o.kg) text(vc, X, Y + 124, [[Math.round(o.vc * 1000 / o.kg) + " mL per kg", 1, o.vc * 1000 / o.kg < 20 ? CRIM : NAVY], ["   of body weight", 0, MUT]], { size: 25 }); }
    V.view("half", 0, true); return { cap: o.cap || "A full breath in, then count aloud, two numbers a second, until the next breath.", pose: T + 1.5, dur: T + 2.5, view: V, frame: function (t) {
      var inh = step(t, 0.7, 1.4), c = clamp((t - T0) * rate, 0, N), n = Math.floor(c), talk = t > T0 && t < T, fr = N ? c / N : 0, loud = talk ? (1 - 0.72 * Math.pow(fr, 3)) : 0, ph = (c % 1), m = { jaw: talk ? loud * (0.10 + 0.20 * Math.abs(Math.sin(Math.PI * ph * 2))) : 0.12 * bump(t, 0.7, 0.4, 0.8, 0.4) + 0.2 * step(t, T, 0.3) * (1 - step(t, T + 0.6, 0.8)), puck: talk ? 0.25 * loud * Math.abs(Math.sin(Math.PI * ph + 1)) : 0, noblink: 0 }, z = V.state(t, m); z.R.brow += 0.25 * fr * (N < 30 ? 1 : 0.2); z.L.brow += 0.25 * fr * (N < 30 ? 1 : 0.2); V.cam.tick(performance.now()); V.set(z); V.light({ amb: 0.5 }); V.ice("L", 0); V.finger("L", 0, 0); V.cover(0, 0); V.ruler(false);
      setText(big, t < T0 ? "" : String(Math.max(1, Math.min(N, n + (talk ? 1 : 0))))); big.setAttribute("opacity", f2(talk ? 0.35 + 0.65 * loud : 1)); setText(sub, t < 0.7 ? "" : t < T0 ? "a full breath in" : talk ? (fr > 0.75 && N < 30 ? "the voice fades" : "one breath") : "next breath"); bar.setAttribute("width", f1(Math.max(0, sc(Math.min(N, c)) - X))); put(vc, "opacity", t > T + 0.6 ? 1 : 0);
    } };
  } },
  /* lying flat: does the belly go out or in with each breath? */
  flat: { label: "Lying flat", make: function (B, o) {
    var para = o.paradox == null ? 0 : (o.paradox === true ? 1 : +o.paradox), rate = o.rate || 16, onset = o.onset || 0, V = { az: 90, S: 5.0, x: B.W * 0.60, y: B.H - 92, el: 5, z0: 0 }, win = B.fig.window(0, 0, B.W * 0.60, B.H, { l: 4, r: 90, t: 4, b: 4 }), pr; B.layer.appendChild(win.outer); pr = Props(win.cam, V); pr.bed(4); var m = Man(win.cam, B.P, assign({ cloth: "gown", bare: true }, V)), bel = mk("path", { fill: "#C6D6E2", stroke: "#54708A", "stroke-width": 2, "stroke-linejoin": "round" }, win.cam), arr = [0, 1].map(function () { return mk("path", { fill: "none", "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, win.cam); });
    var per = 60 / rate, T = Math.max(24, onset ? onset + 14 : 0), warp = onset ? 3 : 1, pa = function (t) { return para * (onset ? smooth((t * warp - onset + 6) / 10) : 1); }, wv = function (t) { var u = (t % per) / per; return u < 0.42 ? mj(u / 0.42) : 1 - mj((u - 0.42) / 0.5); }, chest = function (t) { return wv(t) * (1 + 0.35 * pa(t)); }, belly = function (t) { return wv(t) * lerp(1, -0.85, pa(t)); }, X = B.W * 0.66, wd = B.W * 0.32, D = per * 4, TT = Math.max(D, onset ? (onset + 14) / warp : D);
    var mkT = function (y, lab, f, col) { text(B.layer, X, y - 14, lab, { size: 23, col: col }); return Trace(B.layer, B.fig.defs, { x: X, y: y, w: wd, h: 104, t0: 0, t1: TT, y0: -1.2, y1: 1.6, yt: [[0, null, 1]], n: 700, series: [{ f: f, col: col, w: 3.4 }] }); }, T1 = mkT(96, "Rib cage: up = out", chest, NAVY), T2 = mkT(280, "Belly: up = out", belly, BLUE);
    return { cap: o.cap || "Lay {obj} flat for up to one minute, a hand on the belly. When {she} breathes in, does the belly go out or in? Stop if {she} struggles.", pose: per * (onset ? 5.2 : 1.3), clock: onset ? function (t) { return Math.min(60, t * warp); } : null, frame: function (t) {
      var u = t % TT, c = chest(u), b = belly(u), p = supine(4, { armR: { f: -4, a: 16, e: 10, r: 10, p: 100 }, armL: { f: -4, a: 16, e: 10, r: 10, p: 100 } }); p.up = 3 + 5 * c; p.neck[1] -= 5 * pa(u) * wv(u); var J = m.set(posed(p)), a = J.chest, w = J.waist, P0 = J.P, k = V.S;
      /* the front of the trunk, drawn over the figure so that it can swell and sink */
      var top = function (z, h_) { return pr.pj([-6, h_, z]); }, zc = a[2], zw = w[2], zp = P0[2], yc = a[1] + 12.2, yw = w[1] + 10.8, yp = P0[1] + 10.4, L_ = [[zc - 15, yc - 3.2 + 1.2 * c], [zc - 5, yc + 1.0 + 2.8 * c], [zc + 6, yc + 0.4 + 2.2 * c], [zw + 1, yw + 0.8 + 3.4 * b], [zw + 11, yw + 0.6 + 4.6 * b], [zp - 3, yp + 0.2 + 1.8 * b], [zp + 8, yp - 0.8]].map(function (q) { return top(q[0], q[1]); }), lo = [[zp + 8, yp - 12], [zw, yw - 12], [zc - 15, yc - 13]].map(function (q) { return top(q[0], q[1]); }); bel.setAttribute("d", spl(L_.concat(lo), true));
      var A = [[L_[1], (c - 0.0) * 1, NAVY], [L_[4], b, BLUE]]; A.forEach(function (q, i) { var v = q[1], n = 46 * Math.abs(v), up = v > 0; arr[i].setAttribute("style", "stroke:" + q[2]); arr[i].setAttribute("d", n < 9 ? "M0,0" : up ? "M" + f1(q[0][0]) + "," + f1(q[0][1] - 14) + "v" + f1(-n) + "m-9,11l9,-11l9,11" : "M" + f1(q[0][0]) + "," + f1(q[0][1] - 16 - n) + "v" + f1(n) + "m-9,-11l9,11l9,-11"); });
      T1.upto(u, 1); T2.upto(u, 1);
    } };
  } },
  /* neck flexion: lift the head off the pillow and hold it, or push the chin down against a hand */
  neck: { label: "Lift the head", make: function (B, o) {
    var hold = o.hold == null ? 30 : o.hold, V = { az: 90, S: 4.9, x: B.W * 0.655, y: B.H + 72, el: 5, z0: 0 }, win = B.fig.window(0, 0, B.W * 0.60, B.H, { l: 4, r: 90, t: 4, b: 40 }), pr; B.layer.appendChild(win.outer); pr = Props(win.cam, V); pr.bed(14); var m = Man(win.cam, B.P, assign({ cloth: "gown", bare: true }, V)), X = B.W * 0.66, lim = Math.min(hold, 30), sp = hold > 14 ? 3 : 1, T0 = 1.2, T = T0 + 0.7 + lim / sp, big = text(B.layer, X, 170, "", { size: 96, bold: 1, col: NAVY, tab: 1 }); text(B.layer, X, 212, "seconds off the pillow", { size: 23, col: MUT }); var gr = mk("g", { "class": "rg-fade", opacity: 0 }, B.layer); if (o.mrc != null) text(gr, X, 290, [[String(o.mrc) + " of 5", 1, +String(o.mrc).charAt(0) < 5 ? CRIM : NAVY], ["   neck flexion", 0, MUT]], { size: 27 }); if (o.vc) { text(gr, X, 336, [[Number(o.vc).toFixed(1) + " L", 1, NAVY], ["   vital capacity", 0, MUT]], { size: 27 }); if (o.kg) text(gr, X, 378, [[Math.round(o.vc * 1000 / o.kg) + " mL per kg", 1, o.vc * 1000 / o.kg < 20 ? CRIM : NAVY]], { size: 27 }); } text(gr, X, 430, "The neck and the diaphragm often", { size: 21, col: MUT }); text(gr, X, 457, "weaken together.", { size: 21, col: MUT });
    return { cap: o.cap || "“Lift your head off the pillow and hold it.”" + (sp > 1 ? " Shown three times faster." : ""), pose: T + 2, dur: T + 2.2, frame: function (t) {
      var up = step(t, T0, 0.7), sec = clamp((t - T0 - 0.7) * sp, 0, lim), weak = hold < 25, fall = weak ? step(t, T - 0.05, 0.55) : 0, sag = weak ? 0.45 * smooth(sec / lim) : 0.06 * smooth(sec / lim), shake = weak && sec > lim * 0.4 && fall < 0.2 ? 1.2 * Math.sin(t * 43) * (sec / lim) : 0, k = up * (1 - sag) * (1 - fall), p = supine(14); p.neck = [0, -64 + 42 * k + shake, 0]; p.up = 3 + 5 * k; m.set(posed(p), { R: { c: 0, sq: 0.1 * up }, L: { c: 0, sq: 0.1 * up } }); setText(big, t < T0 + 0.7 ? "0" : String(Math.floor(sec)) + (hold >= 30 && sec >= 30 ? "+" : "")); put(gr, "opacity", t > T + 0.4 ? 1 : 0);
    } };
  } }
};
function mountBreath(el, o) {
  var P = personOf(o), w = whoOf(o, P), sh = shell(el, "rg-breath"), W = o.w || 1100, H = o.h || 540, fig = Figure(el, W, H, say(o.aria || "{Her} breathing and neck strength at the bedside.", w)), root = mk("g", {}, fig.svg), cap = sh.cap(), list = o.actions || [o.action || "count"], cur, loop, idx = -1, btns = {}, key = "", ck = text(mk("g", {}, fig.svg), W - 28, 40, "", { size: 32, bold: 1, col: NAVY, a: "end", tab: 1 });
  function go(k) {
    key = k; while (root.firstChild) root.removeChild(root.firstChild); Array.prototype.slice.call(fig.defs.childNodes).forEach(function (n) { fig.defs.removeChild(n); }); Array.prototype.slice.call(fig.svg.childNodes).forEach(function (n) { if (n !== fig.defs && n !== root && n !== ck.parentNode) fig.svg.removeChild(n); });
    cur = BREATH_ACTS[k].make({ W: W, H: H, P: P, fig: fig, layer: root, w: w }, assign({}, o, o[k])); fig.svg.appendChild(ck.parentNode); for (var b in btns) btns[b].setAttribute("aria-pressed", String(b === k)); caption(cap, cur.cap, w); loop.start(cur.pose);
  }
  loop = Loop(el, function (t) { if (cur.dur && t > cur.dur) t = cur.dur; cur.frame(t); setText(ck, cur.clock ? Math.floor(cur.clock(t)) + " s" : ""); });
  var bar = sh.bar("Breathing tests"); if (list.length > 1) list.forEach(function (k) { btns[k] = button(bar, BREATH_ACTS[k].label, function () { idx = -1; go(k); }, o.auto ? "step-ctl" : ""); }); button(cap.side, "Again", function () { go(key); }); go(list[0]);
  el.__api = { steps: o.auto === false ? 0 : list.length - 1, setStep: function (n) { n = clamp(Math.round(n) || 0, 0, list.length - 1); if (n === idx) return; idx = n; go(list[n]); }, destroy: sh.end([loop.stop]), seek: function (t) { loop.pause(); loop.seek(t); }, show: go };
}
/* ==========================================================================
   SCENE "nihss": the stroke scale beside the patient. The room gives each item a score, then sees the reference.
   options: scores { "1a": 0, "1b": 2, ... } (reference), found { "1a": "Awake", ... } (what the patient did), side (weak side), say {...}
   ========================================================================== */
var NI = [
  ["1a", "Awake", ["Alert", "Wakes when touched lightly", "Wakes only with strong stimulation", "Reflexes only, or nothing"]], ["1b", "Two questions", ["Both right", "One right", "None right"]], ["1c", "Two commands", ["Does both", "Does one", "Does neither"]],
  ["2", "Gaze", ["Normal", "Turned to one side, can be overcome", "Turned to one side, cannot be overcome"]], ["3", "Visual fields", ["Full", "Part of one half lost", "One half lost", "Both halves lost"]], ["4", "Face", ["Even", "Flattened fold, uneven smile", "Lower face hardly moves", "Upper and lower face do not move"]],
  ["5a", "Left arm", ["Holds for 10 seconds", "Sinks, but not to the bed", "Some effort, falls to the bed", "No effort against gravity", "No movement"]], ["5b", "Right arm", ["Holds for 10 seconds", "Sinks, but not to the bed", "Some effort, falls to the bed", "No effort against gravity", "No movement"]],
  ["6a", "Left leg", ["Holds for 5 seconds", "Sinks, but not to the bed", "Some effort, falls to the bed", "No effort against gravity", "No movement"]], ["6b", "Right leg", ["Holds for 5 seconds", "Sinks, but not to the bed", "Some effort, falls to the bed", "No effort against gravity", "No movement"]],
  ["7", "Coordination", ["No ataxia", "In one limb", "In two limbs"]], ["8", "Sensation", ["Normal", "Less on one side", "Lost on one side"]], ["9", "Language", ["Normal", "Mild to moderate aphasia", "Severe aphasia", "Mute, no understanding"]], ["10", "Articulation", ["Normal", "Slurred, can be understood", "Cannot be understood"]], ["11", "Neglect", ["None", "One sense", "More than one sense"]]
];
var NI_CSS = [
  ".rg-n .rg-nw{display:grid;grid-template-columns:minmax(0,1.42fr) minmax(0,1fr);gap:0 1.4em;align-items:start}", ".rg-n .rg-nf{position:relative;min-width:0}", ".rg-n .rg-nw.rg-narrow{grid-template-columns:minmax(0,1fr)}",
  ".rg-n table{width:100%;border-collapse:collapse;border-top:3px solid var(--nv-navy,#0F2B4C);border-bottom:3px solid var(--nv-navy,#0F2B4C);font-size:.8em;line-height:1.2;margin:0}", ".rg-n td{padding:.24em .35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);vertical-align:baseline;color:var(--nv-ink,#1A1A1A)}", ".rg-n tr:first-child td{border-top:0}", ".rg-n td.rg-c{width:2em;color:var(--nv-muted,#525C68)}", ".rg-n td.rg-s,.rg-n td.rg-r{width:2.6em;text-align:right;font-variant-numeric:tabular-nums}", ".rg-n td.rg-r{font-weight:700;color:var(--nv-navy,#0F2B4C)}", ".rg-n tr.rg-x td.rg-r{color:var(--nv-crimson,#B81D24)}", ".rg-n tr.rg-it{cursor:pointer}", ".rg-n tr.rg-on td{background:var(--nv-band,#ECE8DD);font-weight:700}", ".rg-n tr.rg-ch td{padding:.1em .35em .4em;background:var(--nv-band,#ECE8DD);border-top:0}", ".rg-n tr.rg-tot td{border-top:3px solid var(--nv-navy,#0F2B4C);font-weight:700}", ".rg-n thead td{font-weight:400;color:var(--nv-muted,#525C68);font-size:.92em;border-top:0}",
  ".rg-n .rg-op{display:block;width:100%;text-align:left;border:0;background:none;font:inherit;font-weight:400;color:var(--nv-ink,#1A1A1A);padding:.12em .3em;cursor:pointer;border-radius:2px}", ".rg-n .rg-op b{display:inline-block;width:1.3em;color:var(--nv-navy,#0F2B4C)}", ".rg-n .rg-op:hover{background:#fff}", ".rg-n .rg-op:focus-visible{outline:2px solid var(--nv-blue,#0072B2)}", ".rg-n .rg-op[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);color:#fff}", ".rg-n .rg-op[aria-pressed=true] b{color:#fff}", ".rg-n .rg-op.rg-ok{box-shadow:inset 3px 0 0 var(--nv-crimson,#B81D24)}",
  ".slide .rg-n td{padding:.15em .35em}", ".slide .rg-n tr.rg-ch td{padding:0 .35em .2em}", ".slide .rg-n .rg-op{padding:.03em .3em;line-height:1.18}"
].join("\n");
function mountNihss(el, o) {
  injectCSS(); if (!document.getElementById("rg-nstyle")) { var st = document.createElement("style"); st.id = "rg-nstyle"; st.textContent = NI_CSS; document.head.appendChild(st); }
  var P = personOf(o), w = whoOf(o, P), sh = shell(el, "rg-n"), ref = o.scores || {}, found = o.found || {}, sd = o.side || "R", ot = sd === "R" ? "L" : "R", wrap = h("div", "rg-nw", el), left = h("div", "rg-nf", wrap), right = h("div", "", wrap), sub = null, cur = -1, room = {}, open = {}, idx = -1, A = ["hold", "drift", "falls", "drops", "none"], sayQ = o.say || {};
  var base = { person: o.person, look: o.look, who: o.who, w: 780, h: 600, controls: false, yaw: o.yaw || 0, eyes: o.eyes || (ref["2"] ? (sd === "R" ? "dev-l" : "dev-r") : "none"), face: o.face || (ref["4"] ? { side: sd, type: ref["4"] === 3 ? "peripheral" : "central", grade: [0, 0.4, 0.88, 1][ref["4"]] } : null), gown: true };
  function demo(k) {
    var v = ref[k] || 0, f = function (x) { return assign({ scene: "face" }, base, x); }, b = function (x) { return assign({ scene: "body", w: 780, h: 600, trace: false, person: o.person, look: o.look, controls: false, replay: false, cloth: "gown" }, x); };
    if (o.demos && o.demos[k]) return assign({}, base, o.demos[k]);
    if (k === "1a") return f({ start: "rest", cap: "Say {her} name, then touch {her} arm.", closed: v > 1 }); if (k === "1b") return f({ start: "speak", say: sayQ["1b"] || [["“What month is it?”", v ? "“…”" : "“December.”"], ["“How old are you?”", v ? "“…”" : "“" + P.age + ".”"]], sayCap: "Two questions, asked once. The first answer counts." });
    if (k === "1c") return f({ start: "commands", commands: o.commands || [v < 2 ? 1 : 0, v < 1 ? 1 : 0] }); if (k === "2") return f({ start: "sides", cap: "The eyes at rest, then following a face from side to side." }); if (k === "3") return f({ start: "threat", field: o.field || (v ? sd : null) }); if (k === "4") return f({ start: "teeth", cap: "“Show me your teeth.” Then the brows, then the eyes shut." });
    if (k === "5a" || k === "5b") { var q = k === "5a" ? "L" : "R", a = { R: "hold", L: "hold" }; a[q] = A[v]; var hide = q === "L" ? "R" : "L"; return b({ action: "arms", palms: "down", arms: assign(a, (function () { var z = {}; z[hide] = "rest"; return z; })()), cap: "Lift the " + (q === "L" ? "left" : "right") + " arm to shoulder height, palm down, and let go. Ten seconds." }); }
    if (k === "6a" || k === "6b") { q = k === "6a" ? "L" : "R"; a = {}; a[q] = A[v]; return b({ action: "legs", legs: a, only: q, side: q, cap: "Lift the " + (q === "L" ? "left" : "right") + " leg 30 degrees and let go. Five seconds." }); }
    if (k === "7") return f({ start: "rest", cap: found[k] || "Finger to nose and heel to shin, both sides. Score it only if it is out of proportion to the weakness." }); if (k === "8") return f({ start: "pinch", numb: v ? sd : null }); if (k === "9") return f({ start: "speak", say: sayQ["9"] || [["“What do you see in this picture?”", v ? "“…”" : "“A kitchen. The sink is running over.”"], ["“What is this?” (a key)", v ? "“…”" : "“A key.”"]], sayCap: "The picture, the objects, the sentences on the card." }); if (k === "10") return f({ start: "speak", say: sayQ["10"] || [["“Say after me: tip-top.”", v ? "slurred" : "“Tip-top.”"]], sayCap: "Listen to the sounds, not to the words." }); if (k === "11") return f({ start: "rest", cap: found[k] || "Touch the right side, the left side, then both together." }); return f({});
  }
  function show(i) {
    if (sub && sub.__api) sub.__api.destroy(); while (left.firstChild) left.removeChild(left.firstChild); sub = h("div", "", left); var d = demo(NI[i][0]); (d.scene === "body" ? mountBody : mountFace)(sub, d);
  }
  function table() {
    while (right.firstChild) right.removeChild(right.firstChild); var T = h("table", "", right), H_ = h("thead", "", T), tr = h("tr", "", H_), sumR = 0, sumF = 0, nR = 0, all = true; h("td", "rg-c", tr, ""); h("td", "", tr, "Item"); h("td", "rg-s", tr, "Room"); h("td", "rg-r", tr, "Chart"); var body = h("tbody", "", T);
    NI.forEach(function (n, i) {
      var k = n[0], v = ref[k] || 0, on = i === cur, r = h("tr", "rg-it" + (on ? " rg-on" : "") + (open[k] && v ? " rg-x" : ""), body); h("td", "rg-c", r, k); h("td", "", r, n[1]); h("td", "rg-s", r, room[k] == null ? "" : String(room[k])); h("td", "rg-r", r, open[k] ? String(v) : ""); r.addEventListener("click", function (e) { e.stopPropagation(); idx = -1; pick(i); }); if (room[k] != null) { sumR += room[k]; nR++; } if (open[k]) sumF += v; else all = false;
      if (on) { var c = h("tr", "rg-ch", body), td = h("td", "", c); td.colSpan = 4; if (open[k] && found[k]) { var p = h("div", "", td); p.style.cssText = "padding:.1em .3em .3em;color:var(--nv-muted,#525C68)"; p.innerHTML = say(found[k], w); } n[2].forEach(function (s, j) { var b = h("button", "rg-op" + (open[k] && j === v ? " rg-ok" : ""), td); b.type = "button"; b.setAttribute("aria-pressed", String(room[k] === j)); h("b", "", b, String(j)); b.appendChild(document.createTextNode(s)); b.addEventListener("click", function (e) { e.stopPropagation(); room[k] = j; open[k] = true; table(); }); }); }
    });
    var tt = h("tr", "rg-tot", body); h("td", "rg-c", tt, ""); h("td", "", tt, all ? "Total of 42" : "So far"); h("td", "rg-s", tt, nR ? String(sumR) : ""); h("td", "rg-r", tt, String(sumF));
  }
  function pick(i) { cur = clamp(i, 0, NI.length - 1); show(cur); table(); }
  function fit() { wrap.classList.toggle("rg-narrow", el.clientWidth > 0 && el.clientWidth < 34 * parseFloat(getComputedStyle(el).fontSize)); } fit(); window.addEventListener("resize", fit);
  pick(0);
  el.__api = { steps: NI.length, setStep: function (n) { n = clamp(Math.round(n) || 0, 0, NI.length); if (n === idx) return; idx = n; open = {}; for (var i = 0; i < n; i++) open[NI[i][0]] = true; pick(Math.min(n, NI.length - 1)); }, destroy: function () { window.removeEventListener("resize", fit); if (sub && sub.__api) sub.__api.destroy(); sh.end([])(); }, seek: function (t) { if (sub && sub.__api && sub.__api.seek) sub.__api.seek(t); } };
}
/* ==========================================================================
   10. REGISTRATION
   ========================================================================== */
var SCENES = { face: mountFace };
if (typeof mountHints === "function") SCENES.hints = mountHints; if (typeof mountBody === "function") SCENES.body = mountBody; if (typeof mountHand === "function") SCENES.hand = mountHand; if (typeof mountBreath === "function") SCENES.breath = mountBreath; if (typeof mountNihss === "function") SCENES.nihss = mountNihss;
function mountAll(root) {
  root = root || document; if (!root.querySelectorAll) return;
  var list = Array.prototype.slice.call(root.querySelectorAll('[data-anim="rig"]')); if (root.matches && root.matches('[data-anim="rig"]')) list.unshift(root);
  list.forEach(function (el) { if (el.__api) return; var o = {}; try { o = JSON.parse(el.dataset.opts || "{}") || {}; } catch (e) { o = {}; } var f = SCENES[o.scene] || SCENES.face; f(el, o); });
}
window.WIDGETS = window.WIDGETS || []; window.WIDGETS.push(mountAll);
window.RigKit = { PEOPLE: PEOPLE, Head: Head, personOf: personOf, mk: mk, SCENES: SCENES, mountAll: mountAll, Man: Man, posed: posed, skeleton: skeleton, Profile: Profile, Walk: Walk, GAITS: GAITS };
})();
