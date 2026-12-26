/* Animated figures and tools of the INO case.
   1  circuit, lab   the horizontal-gaze circuit step by step (5 steps) and the lesion lab (6 steps)
   2  tracts         one lesion or two: the long tracts cross in the medulla (3 steps)
   3  mcdonald       McDonald criteria 2017 and 2024, side by side
   4  ino-more       questions 11 to 15, for self-study
   5  ino-tempo      how fast four illnesses reach their worst (3 steps)
   The patient's own 3D brain is in brain3d.js (kind "brain3d-ino").
   Eyes and eye kinematics come from window.EyeKit (engine/eyes.js). The patient's RIGHT is on the LEFT of every picture. */

/* ================================================================ 1. gaze circuit and lesion lab */
/* anim_circuit.js : the horizontal-gaze circuit, built step by step ("circuit", 5 steps), and the lesion lab ("lab", 6 steps).
   Eyes and eye kinematics come from window.EyeKit (anim_eyes.js). Frontal schematic: the patient's RIGHT is on the LEFT of the
   picture, as when facing her. Class prefix "gc-". Contract: el.__api = { steps, setStep(n), destroy() }. */
(function(){
"use strict";
if (window.__gcLoaded) return; window.__gcLoaded = true;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif";
var C = { navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", crim: "#B81D24", crimd: "#961720", g0: "#E6EBF0", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", muted: "#525C68", hair: "#C8C2B4", paper: "#F5F2EB" };
function mk(tag, at, parent){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
function still(){ return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
function css(){
  if (document.getElementById("gc-css")) return;
  var s = document.createElement("style"); s.id = "gc-css";
  s.textContent = [
  ".gc{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A)}",
  ".gc svg{display:block;width:100%;height:auto;overflow:visible}",
  ".gc-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1em;margin-top:.3em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.5em}",
  ".gc-cap{margin:0;font-size:1.09em;line-height:1.35;min-height:2.7em;max-width:52em}",
  ".gc-btns{display:flex;gap:.25em;flex-wrap:wrap;align-items:center}",
  ".gc-btns button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.82em;line-height:1.2;padding:.32em .62em;border-radius:2px;cursor:pointer;white-space:nowrap}",
  ".gc-btns button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}",
  ".gc-btns button:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}",
  ".gc-btns .gc-lbl{font-size:.82em;font-weight:700;color:var(--nv-muted,#525C68);margin-right:.4em;min-width:5em}",
  ".gc-lab{display:grid;grid-template-columns:minmax(0,41fr) minmax(0,59fr);gap:0 1.6em;align-items:start}",
  ".gc-right{border-left:1.5px solid var(--nv-hair,#C8C2B4);padding-left:1.6em;display:flex;flex-direction:column;gap:.35em}",
  ".gc-eyes{max-width:27em;margin:0 auto;width:100%}",
  ".gc-read{margin:.1em 0 0;border-left:3px solid var(--nv-navy,#0F2B4C);padding:.05em 0 .05em .7em;font-size:1em;line-height:1.35;min-height:2.7em}",
  ".gc-read.q{border-left-color:var(--nv-crimson,#B81D24)}",
  ".gc [data-g]{transition:opacity .5s ease}",
  ".gc [data-g].off{opacity:0}",
  "@media (prefers-reduced-motion: reduce){.gc [data-g]{transition:none}}"
  ].join("\n");
  document.head.appendChild(s);
}

/* ---------- the drawing: eyes, four muscles, brainstem, nuclei, nerves, the two MLFs ---------- */
function buildCircuit(svg, x0, W, withLabels){
  var K = window.EyeKit, cx = x0 + W / 2;
  var pair = K.createPair(svg, { x: x0 + 30, y: 2, width: W - 60, target: false, labels: false, blink: true });
  var ex = { R: x0 + 30 + pair.eyes.R.x, L: x0 + 30 + pair.eyes.L.x }, ty = 2 + pair.height + 6, TW = 60, TH = 13, off = Math.min(54, (ex.L - ex.R) / 2 - TW / 2 - 6);
  var tabX = { R_LR: ex.R - off, R_MR: ex.R + off, L_MR: ex.L - off, L_LR: ex.L + off };
  var art = mk("g", {}, svg);
  /* brainstem: midbrain above, pons below */
  var Y0 = ty + 44, yIII = Y0 + 56, yVI = Y0 + 206, yEnd = Y0 + 326;
  var d = "M" + (cx - 104) + "," + Y0 + " C" + (cx - 96) + "," + (Y0 + 36) + " " + (cx - 92) + "," + (Y0 + 64) + " " + (cx - 100) + "," + (Y0 + 92) +
          " C" + (cx - 152) + "," + (Y0 + 114) + " " + (cx - 160) + "," + (Y0 + 232) + " " + (cx - 112) + "," + (Y0 + 268) +
          " C" + (cx - 96) + "," + (Y0 + 284) + " " + (cx - 88) + "," + (Y0 + 304) + " " + (cx - 84) + "," + yEnd +
          " L" + (cx + 84) + "," + yEnd + " C" + (cx + 88) + "," + (Y0 + 304) + " " + (cx + 96) + "," + (Y0 + 284) + " " + (cx + 112) + "," + (Y0 + 268) +
          " C" + (cx + 160) + "," + (Y0 + 232) + " " + (cx + 152) + "," + (Y0 + 114) + " " + (cx + 100) + "," + (Y0 + 92) +
          " C" + (cx + 92) + "," + (Y0 + 64) + " " + (cx + 96) + "," + (Y0 + 36) + " " + (cx + 104) + "," + Y0 + " Q" + cx + "," + (Y0 + 16) + " " + (cx - 104) + "," + Y0 + " Z";
  mk("path", { d: d, fill: C.g0, stroke: C.slate, "stroke-width": 2, "stroke-linejoin": "round" }, art);
  mk("path", { d: "M" + (cx - 100) + "," + (Y0 + 92) + " Q" + cx + "," + (Y0 + 106) + " " + (cx + 100) + "," + (Y0 + 92), fill: "none", stroke: C.g2, "stroke-width": 1.5 }, art);
  mk("path", { d: "M" + cx + "," + (Y0 + 12) + " V" + (yEnd - 6), fill: "none", stroke: C.g3, "stroke-width": 1.5, "stroke-dasharray": "3 6" }, art);
  var P = {}, N = {}, T = {}, groups = {};
  function grp(name){ return groups[name] || (groups[name] = mk("g", { "data-g": name }, art)); }
  function path(key, g, dd, dashed){
    var base = mk("path", { d: dd, fill: "none", stroke: C.g2, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, grp(g));
    if (dashed) base.setAttribute("stroke-dasharray", "2 9");
    var hot = mk("path", { d: dd, fill: "none", stroke: C.blue, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, grp(g));
    var len = base.getTotalLength(); hot.setAttribute("stroke-dasharray", len + " " + len); hot.setAttribute("stroke-dashoffset", len);
    P[key] = { base: base, hot: hot, len: len, g: g };
  }
  var sgn = { R: -1, L: 1 }, nuc = [];
  ["L", "R"].forEach(function(S){
    var s = sgn[S], O = S === "L" ? "R" : "L";                                     /* S = side of the sixth nucleus that commands gaze to side S */
    var nx = cx + s * 56, ox = cx - s * 16, tx3 = cx - s * 40;
    var gA = S === "L" ? "vi" : "mirror", gB = S === "L" ? "mlf" : "mirror", gC = S === "L" ? "iii" : "mirror";
    /* sixth nerve: out of the pons on its own side, up to the lateral rectus of the same eye */
    path("n6" + S, gA, "M" + nx + "," + yVI + " C" + (cx + s * 150) + "," + yVI + " " + (cx + s * 204) + "," + (yVI - 56) + " " + (cx + s * 200) + "," + (yVI - 130) +
      " C" + (cx + s * 196) + "," + (Y0 - 4) + " " + tabX[S + "_LR"] + "," + (Y0 + 6) + " " + tabX[S + "_LR"] + "," + (ty + TH));
    /* interneurons: cross at once and climb in the opposite MLF to the opposite third nucleus */
    path("mlf" + O, gB, "M" + nx + "," + yVI + " C" + (cx + s * 30) + "," + yVI + " " + (cx + s * 4) + "," + (yVI - 2) + " " + (cx - s * 8) + "," + (yVI - 12) +
      " C" + (cx - s * 14) + "," + (yVI - 18) + " " + ox + "," + (yVI - 24) + " " + ox + "," + (yVI - 34) + " L" + ox + "," + (yIII + 26) +
      " C" + ox + "," + (yIII + 12) + " " + (cx - s * 26) + "," + (yIII + 4) + " " + tx3 + "," + yIII);
    /* third nerve of the opposite side: to the medial rectus of that eye */
    path("n3" + O, gC, "M" + tx3 + "," + yIII + " C" + (cx - s * 52) + "," + (yIII - 30) + " " + tabX[O + "_MR"] + "," + (Y0 - 6) + " " + tabX[O + "_MR"] + "," + (ty + TH));
    /* convergence input to that third nucleus */
    path("cv" + O, "conv", "M" + (cx - s * 6) + "," + (Y0 + 22) + " L" + (cx - s * 30) + "," + (yIII - 12), true);
    nuc.push(["VI" + S, nx, yVI, gA], ["III" + O, tx3, yIII, gC]);
  });
  nuc.forEach(function(n){ N[n[0]] = mk("circle", { cx: n[1], cy: n[2], r: 12, fill: C.g2, stroke: C.slate, "stroke-width": 2 }, mk("g", { "data-g": n[3] }, art)); });
  /* muscles: one bar at the outer and one at the inner side of each eye */
  Object.keys(tabX).forEach(function(k){
    T[k] = mk("rect", { x: tabX[k] - TW / 2, y: ty, width: TW, height: TH, rx: 2, fill: C.g2, stroke: C.slate, "stroke-width": 1.5 }, art);
    var t = mk("text", { x: tabX[k], y: ty - 7, "text-anchor": "middle", "font-family": FONT, "font-size": 18, "font-weight": 700, fill: C.muted }, art);
    t.textContent = k.slice(2);
  });
  [["R", x0 + 14, "start"], ["L", x0 + W - 14, "end"]].forEach(function(a){
    var t = mk("text", { x: a[1], y: 34, "text-anchor": a[2], "font-family": FONT, "font-size": 26, "font-weight": 700, fill: C.navy }, art); t.textContent = a[0];
  });
  /* lesion marks */
  var les = mk("g", {}, svg), M = {};
  function mark(key, el){ el.setAttribute("fill", C.crim); el.setAttribute("stroke", C.crimd); el.setAttribute("stroke-width", 2); el.setAttribute("opacity", 0); el.style.transition = "opacity .4s ease"; M[key] = el; }
  mark("mlfR", mk("ellipse", { cx: cx - 16, cy: (yVI + yIII) / 2 - 4, rx: 15, ry: 9 }, les));
  mark("mlfL", mk("ellipse", { cx: cx + 16, cy: (yVI + yIII) / 2 - 4, rx: 15, ry: 9 }, les));
  var p6 = P.n6L.base.getPointAtLength(P.n6L.len * 0.5);
  mark("n6L", mk("ellipse", { cx: p6.x, cy: p6.y, rx: 15, ry: 9 }, les));
  mark("nucL", mk("circle", { cx: cx + 56, cy: yVI, r: 21 }, les));
  mark("oahL", mk("ellipse", { cx: cx + 36, cy: yVI - 8, rx: 44, ry: 25, transform: "rotate(-14 " + (cx + 36) + " " + (yVI - 8) + ")" }, les));
  var dot = mk("g", {}, svg);
  /* how far a signal gets along a path before a given lesion mark */
  function stopAt(pk, mk_){ var m = M[mk_], b = m.getBBox(), mx = b.x + b.width / 2, my = b.y + b.height / 2, p = P[pk], best = 1, bd = 1e9;
    for (var i = 0; i <= 60; i++){ var q = p.base.getPointAtLength(p.len * i / 60), dd = Math.hypot(q.x - mx, q.y - my); if (dd < bd){ bd = dd; best = i / 60; } } return Math.max(0.05, best - 0.04); }
  return { pair: pair, cx: cx, ty: ty, TH: TH, Y0: Y0, yIII: yIII, yVI: yVI, yEnd: yEnd, tabX: tabX, P: P, N: N, T: T, M: M, groups: groups, dot: dot, stopAt: stopAt };
}

/* ---------- signals: which paths carry the command, and where a lesion stops it ---------- */
var LESION = {
  "none":   { name: "None", marks: [] },
  "ino-r":  { name: "Right MLF", marks: ["mlfR"], block: { mlfR: "mlfR" } },
  "ino-l":  { name: "Left MLF", marks: ["mlfL"], block: { mlfL: "mlfL" } },
  "ino-bi": { name: "Both MLF", marks: ["mlfR", "mlfL"], block: { mlfR: "mlfR", mlfL: "mlfL" } },
  "cn6-l":  { name: "Left sixth nerve", marks: ["n6L"], block: { n6L: "n6L" } },
  "nuc6-l": { name: "Left sixth nucleus", marks: ["nucL"], dead: "L" },
  "oah-l":  { name: "One-and-a-half (left pons)", marks: ["oahL"], dead: "L", block: { mlfL: "oahL" } }
};
function Signals(D){
  var tw = [], timers = [];
  function tween(ms, fn, done){ if (still() || ms <= 0){ fn(1); if (done) done(); return; } var t0 = 0, o = { live: true };
    function f(now){ if (!o.live) return; if (!t0) t0 = now; var k = Math.min(1, (now - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(f); else if (done) done(); }
    tw.push(o); requestAnimationFrame(f); }
  function later(ms, fn){ timers.push(setTimeout(fn, still() ? 0 : ms)); }
  function clear(){ tw.forEach(function(o){ o.live = false; }); tw = []; timers.forEach(clearTimeout); timers = [];
    Object.keys(D.P).forEach(function(k){ D.P[k].hot.setAttribute("stroke-dashoffset", D.P[k].len); });
    Object.keys(D.N).forEach(function(k){ D.N[k].setAttribute("fill", C.g2); });
    Object.keys(D.T).forEach(function(k){ D.T[k].setAttribute("fill", C.g2); });
    while (D.dot.firstChild) D.dot.removeChild(D.dot.firstChild); }
  function run(pk, ms, frac, done){
    var p = D.P[pk], c = mk("circle", { r: 6.5, fill: C.blue, stroke: "#fff", "stroke-width": 2 }, D.dot);
    tween(ms * frac, function(k){ var L = p.len * frac * k, q = p.base.getPointAtLength(L); p.hot.setAttribute("stroke-dashoffset", p.len - L); c.setAttribute("cx", q.x); c.setAttribute("cy", q.y); },
      function(){ if (frac >= 1){ if (c.parentNode) c.parentNode.removeChild(c); if (done) done(); } else { c.setAttribute("fill", C.g3); } });
  }
  function gaze(side, lesion, only){                                  /* side: "L" = look to her left; only: "a" nerve path only */
    var L = LESION[lesion] || LESION.none, O = side === "L" ? "R" : "L", blk = L.block || {};
    if (L.dead === side) return;
    D.N["VI" + side].setAttribute("fill", C.blue);
    var a = "n6" + side, b = "mlf" + O;
    run(a, 800, blk[a] ? D.stopAt(a, blk[a]) : 1, function(){ D.T[side + "_LR"].setAttribute("fill", C.blue); });
    if (only === "a") return;
    run(b, 620, blk[b] ? D.stopAt(b, blk[b]) : 1, function(){ D.N["III" + O].setAttribute("fill", C.blue);
      run("n3" + O, 260, 1, function(){ D.T[O + "_MR"].setAttribute("fill", C.blue); }); });
  }
  function near(){ ["R", "L"].forEach(function(S){ run("cv" + S, 380, 1, function(){ D.N["III" + S].setAttribute("fill", C.blue); run("n3" + S, 300, 1, function(){ D.T[S + "_MR"].setAttribute("fill", C.blue); }); }); }); }
  function marks(lesion){ var on = (LESION[lesion] || LESION.none).marks; Object.keys(D.M).forEach(function(k){ D.M[k].setAttribute("opacity", on.indexOf(k) >= 0 ? 0.92 : 0); }); }
  return { clear: clear, gaze: gaze, near: near, marks: marks, later: later };
}
function stepButtons(n, onPick){
  var box = document.createElement("div"); box.className = "gc-btns step-ctl"; box.style.flexWrap = "nowrap";
  for (var i = 0; i <= n; i++){ var b = document.createElement("button"); b.type = "button"; b.textContent = String(i + 1); b.dataset.s = i; b.setAttribute("aria-label", "Step " + (i + 1)); box.appendChild(b); }
  box.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) onPick(+b.dataset.s); });
  return box;
}

/* ---------- widget 1: build the circuit ---------- */
var CAP = [
  "To look left, two different muscles in two different eyes must contract at the same moment: the <b>left lateral rectus</b> and the <b>right medial rectus</b>.",
  "The <b>left abducens (sixth nerve) nucleus</b>, in the pons, drives the left lateral rectus. The right eye has not been told yet.",
  "The right medial rectus is driven by the <b>right oculomotor (third nerve) nucleus</b>, higher up in the midbrain. How does it learn that it is time to move?",
  "A second set of neurons in the same abducens nucleus crosses the midline and climbs to the opposite third-nerve nucleus. That cable is the <b>medial longitudinal fasciculus (MLF)</b>.",
  "A mirror-image circuit looks right: right sixth nucleus, left MLF, left third nucleus.",
  "Convergence reaches both third-nerve nuclei by another route. It does not use the MLF."
];
function mountCircuit(el){
  css(); el.classList.add("gc");
  var W = 1456, H = 0, svg = mk("svg", { role: "img", "aria-label": "Diagram of the brainstem circuit for horizontal gaze, seen from in front: the patient's right is on the left. The sixth-nerve nucleus on one side drives the lateral rectus of that eye and, through the medial longitudinal fasciculus on the other side, the medial rectus of the other eye." }, el);
  var D = buildCircuit(svg, 428, 600), S = Signals(D), cx = D.cx, K = window.EyeKit;
  H = D.yEnd + 8; svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  var lab = mk("g", { "font-family": FONT, "font-size": 22, fill: C.ink }, svg);
  function label(g, x1, y1, x2, y2, lines, anchor){
    var gg = mk("g", { "data-g": g }, lab);
    mk("path", { d: "M" + x1 + "," + y1 + " L" + x2 + "," + y2, stroke: C.muted, "stroke-width": 1.5, fill: "none" }, gg);
    lines.forEach(function(t, i){ var tx = mk("text", { x: x2 + (anchor === "end" ? -8 : 8), y: y2 + 7 + i * 27, "text-anchor": anchor || "start" }, gg); if (i === 0) tx.setAttribute("font-weight", 700); else tx.setAttribute("fill", C.muted); tx.textContent = t; });
  }
  /* always on: side words and the two muscle names */
  var lg = mk("g", {}, lab);
  [["R, L", "the patient’s right and left", -118], ["LR", "lateral rectus: turns the eye out", 0], ["MR", "medial rectus: turns the eye in", 30]].forEach(function(a){
    var t = mk("text", { x: 40, y: D.ty + 4 + a[2] }, lg); mk("tspan", { "font-weight": 700, fill: C.navy }, t).textContent = a[0]; mk("tspan", { dx: 10, fill: C.muted }, t).textContent = a[1]; });
  label("vi", cx + 68, D.yVI, cx + 300, D.yVI, ["Left sixth-nerve nucleus", "abducens, in the pons"]);
  label("vi", cx + 203, D.yVI - 120, cx + 300, D.yVI - 120, ["Left sixth nerve", "to the left lateral rectus"]);
  label("iii", cx - 52, D.yIII, cx - 300, D.yIII, ["Right third-nerve nucleus", "oculomotor, in the midbrain"], "end");
  label("mlf", cx - 18, (D.yVI + D.yIII) / 2 + 22, cx - 300, (D.yVI + D.yIII) / 2 + 22, ["Right MLF", "medial longitudinal fasciculus"], "end");
  label("conv", cx + 8, D.Y0 + 24, cx + 300, D.Y0 + 24, ["Convergence input", "does not travel in the MLF"]);
  var row = document.createElement("div"); row.className = "gc-row"; el.appendChild(row);
  var cap = document.createElement("p"); cap.className = "gc-cap"; row.appendChild(cap);
  var btns = stepButtons(5, function(n){ set(n); }); row.appendChild(btns);
  var pl = K.player({ pair: D.pair, lesion: "none", el: el, speed: 0.3 }), cur = -1, rep = 0;
  var VIS = [[], ["vi"], ["vi", "iii"], ["vi", "iii", "mlf"], ["vi", "iii", "mlf", "mirror"], ["vi", "iii", "mlf", "mirror", "conv"]];
  function showAll(n){ var on = VIS[n]; Array.prototype.forEach.call(svg.querySelectorAll("[data-g]"), function(g){ g.classList.toggle("off", on.indexOf(g.dataset.g) < 0); }); }
  function act(n){
    S.clear();
    if (n === 0 || n === 2){ pl.play("primary"); return; }
    if (n === 1){ S.gaze("L", "none", "a"); pl.play([{ h: 0, d: 0.2 }]); S.later(700, function(){ soloLeft(); }); return; }
    if (n === 3){ pl.play("primary"); S.later(650, function(){ S.clear(); S.gaze("L", "none"); pl.play("left"); }); return; }
    if (n === 4){ pl.play("primary"); S.later(650, function(){ S.clear(); S.gaze("R", "none"); pl.play("right"); }); return; }
    if (n === 5){ pl.play("primary"); S.later(650, function(){ S.clear(); S.near(); pl.play("near"); }); }
  }
  /* step 1 only: the left eye turns out alone (the right eye has no instruction yet) */
  var solo = null;
  function soloLeft(){ pl.stop(); var t0 = 0, o = { live: true }; solo = o;
    (function f(now){ if (!o.live || !el.isConnected) return; if (!t0) t0 = now; var k = still() ? 1 : Math.min(1, (now - t0) / 900), e = k * k * (3 - 2 * k);
      D.pair.set({ rightDeg: 0, leftDeg: 30 * e, rightV: 0, leftV: 0, pupil: 1, targetDeg: 0, targetV: 0, near: 0 }); if (k < 1) requestAnimationFrame(f); })(performance.now()); }
  function set(n){
    n = Math.max(0, Math.min(5, n | 0));
    if (n === cur) return; cur = n;
    if (solo){ solo.live = false; solo = null; pl = K.player({ pair: D.pair, lesion: "none", el: el, speed: 0.3 }); }
    showAll(n); cap.innerHTML = CAP[n];
    Array.prototype.forEach.call(btns.children, function(b){ b.setAttribute("aria-pressed", String(+b.dataset.s === n)); });
    clearInterval(rep); act(n);
    if (n >= 3 && !still()) rep = setInterval(function(){ if (!el.isConnected){ clearInterval(rep); return; } act(n); }, 5200);
  }
  el.__api = { steps: 5, setStep: set, destroy: function(){ clearInterval(rep); S.clear(); if (solo) solo.live = false; pl.stop(); } };
  set(0);
}

/* ---------- widget 2: the lesion lab ---------- */
var READ = {
  "none":   { left: "Both eyes arrive together.", right: "Both eyes arrive together.", near: "Both eyes turn in." },
  "ino-r":  { left: "<b>Right eye:</b> slow and incomplete turning in. <b>Left eye:</b> fully out, then nystagmus. A right INO, named for the eye that fails to turn in.", right: "Normal. Looking right uses the left MLF.", near: "Both eyes turn in. The right medial rectus, its nerve and its nucleus work: the fault is the cable." },
  "ino-l":  { left: "Normal. Looking left uses the right MLF.", right: "<b>Left eye:</b> slow and incomplete turning in. <b>Right eye:</b> fully out, then nystagmus. A left INO.", near: "Both eyes turn in." },
  "ino-bi": { left: "The eye turning in is slow and stops short; the eye turning out shows nystagmus.", right: "The same in the other direction: a bilateral INO, common in multiple sclerosis.", near: "Both eyes still turn in." },
  "cn6-l":  { left: "Left sixth nerve palsy, what the emergency department suspected: the left eye cannot turn out; the right eye turns in normally. Not what she has.", right: "Normal.", near: "Both eyes turn in." },
  "nuc6-l": { left: "Neither eye passes the midline to the left: a gaze palsy, not a nerve palsy.", right: "Normal.", near: "Both eyes turn in." },
  "oah-l":  { left: "Left pons, sixth nucleus plus MLF: neither eye looks left.", right: "The left eye cannot turn in. Only the right eye still moves, outward: one and a half movements lost.", near: "Both eyes turn in." }
};
var ORDER = ["none", "ino-r", "ino-l", "ino-bi", "cn6-l", "nuc6-l", "oah-l"];
function mountLab(el){
  css(); el.classList.add("gc");
  var K = window.EyeKit;
  el.innerHTML = '<div class="gc-lab"><div class="gc-left"></div><div class="gc-right"><div class="gc-eyes"></div><div class="gc-trace"></div>' +
    '<div class="gc-btns" data-row="les"><span class="gc-lbl">Lesion</span>' + ORDER.map(function(k){ return '<button type="button" data-les="' + k + '">' + LESION[k].name + '</button>'; }).join("") + '</div>' +
    '<div class="gc-btns" data-row="ask"><span class="gc-lbl">Ask her to</span><button type="button" data-gz="left">Look left</button><button type="button" data-gz="right">Look right</button><button type="button" data-gz="near">Look at a near target</button><button type="button" data-rev="1">Show what happened</button></div>' +
    '<p class="gc-read q"></p></div></div>';
  var left = el.querySelector(".gc-left"), read = el.querySelector(".gc-read");
  var svg = mk("svg", { role: "img", "aria-label": "The horizontal-gaze circuit with a lesion that can be moved; the patient's right is on the left." }, left);
  var D = buildCircuit(svg, 0, 600), S = Signals(D);
  svg.setAttribute("viewBox", "0 0 600 " + (D.yEnd + 8));
  var big = K.createPair(el.querySelector(".gc-eyes"), { width: 640, ariaLabel: "Her eyes, seen from in front, responding to the chosen lesion. Her right eye is on the left of the picture." });
  /* eye-position trace */
  var TW = 816, TH = 148, X0 = 96, X1 = 664, YM = 74, YS = 1.72, TMAX = 2.4;
  var tr = mk("svg", { viewBox: "0 0 " + TW + " " + TH, role: "img", "aria-label": "Horizontal position of each eye against time for the last movement." }, el.querySelector(".gc-trace"));
  var ax = mk("g", { "font-family": FONT, "font-size": 20, fill: C.muted }, tr);
  mk("path", { d: "M" + X0 + ",10 V" + (TH - 10), stroke: C.ink, "stroke-width": 1.5, fill: "none" }, ax);
  [-30, 0, 30].forEach(function(v){ mk("path", { d: "M" + X0 + "," + (YM - v * YS) + " H" + X1, stroke: C.g2, "stroke-width": 1.2, "stroke-dasharray": "2 5", fill: "none" }, ax); });
  [["to her left", YM - 30 * YS + 7], ["straight", YM + 7], ["to her right", YM + 30 * YS + 7]].forEach(function(a){ var t = mk("text", { x: X0 - 8, y: a[1], "text-anchor": "end", "font-size": 17 }, ax); t.textContent = a[0]; });
  for (var q = 1; q <= 4; q++){ var xx = X0 + (X1 - X0) * (q * 0.5) / TMAX; mk("path", { d: "M" + xx + "," + (TH - 12) + " v6", stroke: C.ink, "stroke-width": 1.2 }, ax); if (q % 2 === 0){ var tt = mk("text", { x: xx, y: TH - 16, "text-anchor": "middle", "font-size": 16 }, ax); tt.textContent = (q * 0.5) + " s"; } }
  var lnT = mk("path", { fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "6 5" }, tr);
  var lnL = mk("path", { fill: "none", stroke: C.sky, "stroke-width": 3, "stroke-linejoin": "round" }, tr);
  var lnR = mk("path", { fill: "none", stroke: C.navy, "stroke-width": 3, "stroke-linejoin": "round" }, tr);
  var tg = mk("g", { "font-family": FONT, "font-size": 19, "font-weight": 700 }, tr);
  var tR = mk("text", { x: X1 + 10, fill: C.navy }, tg), tL = mk("text", { x: X1 + 10, fill: C.sky }, tg), tT = mk("text", { x: X1 + 10, fill: C.g3, "font-weight": 400 }, tg);
  tR.textContent = "Right eye"; tL.textContent = "Left eye"; tT.textContent = "Target";
  var rec = null;
  function place(){ if (!rec || !rec.n){ [tR, tL, tT].forEach(function(t){ t.setAttribute("opacity", 0); }); return; }
    var L3 = [{ el: tR, y: YM - rec.r * YS + 6 }, { el: tL, y: YM - rec.l * YS + 6 }, { el: tT, y: YM - rec.t * YS + 6 - 3 }].sort(function(p, q){ return p.y - q.y; });
    L3[1].y = Math.max(L3[1].y, L3[0].y + 21); L3[2].y = Math.max(L3[2].y, L3[1].y + 21);
    var overB = L3[2].y - (TH - 8); if (overB > 0) L3.forEach(function(o){ o.y -= overB; });
    L3.forEach(function(o){ o.el.setAttribute("y", o.y.toFixed(1)); o.el.setAttribute("opacity", 1); }); }
  function _unused(){ var yr = 0, yl = 0, yt = 0;
    tR.setAttribute("y", yr); tL.setAttribute("y", yl); tT.setAttribute("y", yt); [tR, tL, tT].forEach(function(t){ t.setAttribute("opacity", 1); }); }
  function onFrame(st){
    D.pair.set(st);
    if (!rec || rec.done) return;
    var t = st.t - rec.t0; if (t < 0) return; if (t > TMAX){ rec.done = true; return; }
    var x = (X0 + (X1 - X0) * t / TMAX).toFixed(1), c = rec.n ? " L" : "M"; rec.n++;
    rec.dR += c + x + "," + (YM - st.rightDeg * YS).toFixed(1); rec.dL += c + x + "," + (YM - st.leftDeg * YS).toFixed(1); rec.dT += c + x + "," + (YM - (st.near ? 0 : st.targetDeg) * YS).toFixed(1);
    rec.r = st.rightDeg; rec.l = st.leftDeg; rec.t = st.near ? 0 : st.targetDeg;
    lnR.setAttribute("d", rec.dR); lnL.setAttribute("d", rec.dL); lnT.setAttribute("d", rec.dT); place();
  }
  var pl = K.player({ pair: big, lesion: "none", el: el, speed: 0.3, onFrame: onFrame });
  var lesion = "none", gz = null, shown = false, home = true, homeAt = 0;
  function ui(){
    Array.prototype.forEach.call(el.querySelectorAll("[data-les]"), function(b){ b.setAttribute("aria-pressed", String(b.dataset.les === lesion)); });
    Array.prototype.forEach.call(el.querySelectorAll("[data-gz]"), function(b){ b.setAttribute("aria-pressed", String(b.dataset.gz === gz)); });
    var rv = el.querySelector("[data-rev]"); rv.disabled = !gz; rv.style.opacity = gz ? 1 : 0.45;
    if (shown && gz){ read.className = "gc-read"; read.innerHTML = READ[lesion][gz]; }
    else { read.className = "gc-read q"; read.innerHTML = lesion === "none" ? (gz ? "Watch both eyes." : "Normal circuit. Ask her to look left.") : "A lesion: <b>" + LESION[lesion].name.toLowerCase().replace("mlf", "MLF") + "</b>. Predict first: what will each eye do?"; }
  }
  function clearTrace(){ rec = null; lnR.setAttribute("d", ""); lnL.setAttribute("d", ""); lnT.setAttribute("d", ""); place(); }
  function setLesion(code, quiet){ lesion = LESION[code] ? code : "none"; pl.setLesion(lesion); S.clear(); S.marks(lesion); gz = null; shown = false; clearTrace(); if (!home){ pl.play("primary"); homeAt = performance.now() + 1100; } home = true; if (!quiet) ui(); }
  function trial(g, reveal){
    gz = g; shown = !!reveal; ui(); S.clear(); clearTrace();
    var go = function(){ S.clear(); rec = { t0: 0, n: 0, dR: "", dL: "", dT: "", r: 0, l: 0, t: 0, done: false };
      if (g === "near"){ S.near(); pl.play("near"); } else { S.later(380, function(){ S.gaze(g === "left" ? "L" : "R", lesion); }); pl.play(g); }
      home = false; };
    if (!home){ pl.play("primary"); homeAt = performance.now() + 1100; }
    var wait = Math.max(0, homeAt - performance.now());
    if (wait > 0) S.later(wait, go); else go();
  }
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.les) setLesion(b.dataset.les);
    else if (b.dataset.gz) trial(b.dataset.gz, false);
    else if (b.dataset.rev && gz){ shown = true; ui(); }
  });
  var cur = -1;
  function set(n){
    n = Math.max(0, Math.min(6, n | 0)); if (n === cur) return; cur = n;
    if (n === 0){ setLesion("none"); return; }
    if (n === 1){ setLesion("none", true); trial("left", true); return; }
    if (n === 2){ setLesion("ino-r"); return; }
    if (n === 3){ if (lesion !== "ino-r") setLesion("ino-r", true); trial("left", true); return; }
    if (n === 4){ if (lesion !== "ino-r") setLesion("ino-r", true); trial("near", true); return; }
    if (n === 5){ setLesion("cn6-l", true); trial("left", true); return; }
    setLesion("oah-l", true); trial("left", true);
    S.later(5200, function(){ if (cur === 6 && lesion === "oah-l") trial("right", true); });
  }
  el.__api = { steps: 6, setStep: set, destroy: function(){ S.clear(); pl.stop(); } };
  set(0);
}

window.WIDGETS = window.WIDGETS || [];
window.WIDGETS.push(function mountAll(root){
  if (!window.EyeKit) return;
  Array.prototype.forEach.call(root.querySelectorAll('[data-anim="circuit"]'), function(el){ if (!el.__api) mountCircuit(el); });
  Array.prototype.forEach.call(root.querySelectorAll('[data-anim="lab"]'), function(el){ if (!el.__api) mountLab(el); });
});
})();

/* ================================================================ 2. long tracts */
/* diagrams.js: three teaching diagrams for the "Double Vision Consult" deck.
   Kinds (data-anim): "tracts"  One lesion or two? Long tracts cross in the medulla (steps 3)
                      "disdit"  Space and time checklist (steps 6)
                      "cvsprl"  Central vein sign and paramagnetic rim, schematic (steps 2)
   Contract: registers a mountAll in window.WIDGETS; each mount sets el.__api = { steps, setStep(n), destroy() }.
   Options (data-opts JSON): { "step": n }      start at step n
                             { "controls": false } hide the step buttons
                             { "caption": false }  hide the caption line (tracts only)
   Sidedness: every picture is drawn facing the patient, so the patient's RIGHT is on the LEFT of the screen.
   Plain ES2019, no dependencies. Class prefix: dg-. */
(function () {
  'use strict';

  var W = window.WIDGETS = window.WIDGETS || [];
  var seq = 0;
  function uid(p) { seq += 1; return 'dg-' + p + '-' + seq + '-' + Math.random().toString(36).slice(2, 7); }
  function r1(n) { return Math.round(n * 10) / 10; }

  /* ------------------------------------------------------------------ CSS */
  var CSS = [
    '.dg-root{display:block;position:relative;width:100%;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);line-height:1.3;text-align:left}',
    '.dg-root *{box-sizing:border-box}',
    '.dg-svg{display:block;width:100%;height:auto;overflow:visible}',
    '.dg-svg text{font-family:Arial,Helvetica,sans-serif;fill:var(--nv-ink,#1A1A1A);font-size:22px}',
    '.dg-svg .dg-b{font-weight:700}',
    '.dg-svg .dg-mut{fill:var(--nv-muted,#525C68)}',
    '.dg-svg .dg-t20{font-size:20px}',
    '.dg-svg .dg-t21{font-size:21px}',
    '.dg-svg .dg-t24{font-size:24px}',
    '.dg-svg .dg-end{text-anchor:end}',
    '.dg-svg .dg-mid{text-anchor:middle}',
    '.dg-svg .dg-navy{fill:var(--nv-navy,#0F2B4C)}',
    '.dg-svg .dg-blue{fill:var(--nv-blue,#0072B2)}',
    '.dg-svg .dg-crim{fill:var(--nv-crimson-d,#961720)}',
    '.dg-svg .dg-lead{fill:none;stroke:var(--nv-muted,#525C68);stroke-width:1.5;stroke-linecap:round}',
    '.dg-svg .dg-lead-c{fill:none;stroke:var(--nv-crimson-d,#961720);stroke-width:1.5;stroke-linecap:round}',
    /* step visibility: an element with data-on is shown only on the steps it names */
    '.dg-root [data-on]{opacity:0;transition:opacity .5s cubic-bezier(.4,0,.2,1)}',
    '.dg-root [data-on].dg-on{opacity:1}',
    '.dg-root [data-on].dg-late.dg-on{transition-delay:.55s}',
    /* lines that draw themselves in (pathLength = 1) */
    '.dg-root .dg-draw{stroke-dasharray:1 2;stroke-dashoffset:1;transition:stroke-dashoffset .8s cubic-bezier(.45,0,.2,1),opacity .5s cubic-bezier(.4,0,.2,1)}',
    '.dg-root .dg-draw.dg-drawn{stroke-dashoffset:0}',
    /* tracts */
    '.dg-bs-out{fill:none;stroke:var(--nv-slate,#3B5B7C);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}',
    '.dg-bs-det{fill:none;stroke:var(--nv-slate,#3B5B7C);stroke-width:1.5;stroke-linecap:round;opacity:.3}',
    '.dg-bs-mid{fill:none;stroke:var(--nv-slate,#3B5B7C);stroke-width:1.5;stroke-dasharray:2 7;stroke-linecap:round;opacity:.55}',
    '.dg-tr{fill:none;stroke-linecap:butt;stroke-linejoin:round}',
    '.dg-tr-m{stroke:var(--nv-navy,#0F2B4C);stroke-width:6}',
    '.dg-tr-v{stroke:var(--nv-blue,#0072B2);stroke-width:5.5}',
    '.dg-tr-hi{stroke:var(--nv-crimson,#B81D24);stroke-width:7}',
    '.dg-tr-gh{stroke:var(--nv-crimson,#B81D24);stroke-width:4.6;stroke-dasharray:8 6.5}',
    '.dg-ah-m{fill:var(--nv-navy,#0F2B4C)}',
    '.dg-ah-v{fill:var(--nv-blue,#0072B2)}',
    '.dg-ah-hi{fill:var(--nv-crimson,#B81D24)}',
    '.dg-les{stroke:var(--nv-crimson-d,#961720);stroke-width:1.8}',
    '.dg-les-g{transform-box:fill-box;transform-origin:center;transform:scale(.4);transition:transform .5s cubic-bezier(.3,1.3,.5,1),opacity .35s ease}',
    '.dg-les-g.dg-on{transform:scale(1)}',
    '.dg-bd-st{fill:none;stroke:var(--nv-slate,#3B5B7C);stroke-width:4.4;stroke-linejoin:round;stroke-linecap:round}',
    '.dg-bd-fl{fill:#E9EDF1;stroke:none}',
    '.dg-bd-gh{fill:none;stroke:var(--nv-crimson,#B81D24);stroke-width:5.4;stroke-dasharray:6.5 5;stroke-linecap:butt;stroke-linejoin:round}',
    /* caption and step buttons (HTML, em units) */
    '.dg-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:1.4em;border-top:1.5px solid var(--nv-hair,#C8C2B4);margin-top:.3em;padding-top:.42em}',
    '.dg-cap{margin:0;flex:1 1 auto;font-size:1.14em;line-height:1.26;min-height:2.52em;color:var(--nv-ink,#1A1A1A);transition:opacity .25s ease}',
    '.dg-cap.dg-swap{opacity:0}',
    '.dg-cap b{font-weight:700}',
    '.dg-ctl{display:flex;gap:.32em;flex:0 0 auto;padding-top:.12em}',
    '.dg-btn{font-family:Arial,Helvetica,sans-serif;font-size:.91em;line-height:1;min-width:2em;height:1.9em;padding:0 .5em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);cursor:pointer}',
    '.dg-btn:hover{border-color:var(--nv-navy,#0F2B4C)}',
    '.dg-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}',
    '.dg-btn:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}',
    '.dg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}',
    '@media (prefers-reduced-motion: reduce){.dg-root [data-on],.dg-root .dg-draw,.dg-root .dg-les-g,.dg-root .dg-cap{transition:none !important}}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('dg-style')) return;
    var s = document.createElement('style');
    s.id = 'dg-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------ helpers */
  /* "2" = only step 2, "1-3" = steps 1 to 3, "2-" = step 2 and later */
  function inRange(spec, n) {
    var parts = String(spec).split(',');
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i].trim();
      var m = /^(\d+)(-)?(\d+)?$/.exec(s);
      if (!m) continue;
      var a = +m[1];
      var b = m[2] ? (m[3] != null ? +m[3] : Infinity) : a;
      if (n >= a && n <= b) return true;
    }
    return false;
  }

  /* Shared mount scaffold: builds the wrapper, the step buttons and the api. */
  function scaffold(el, opts, cfg) {
    var wrap = document.createElement('div');
    wrap.className = 'dg-root dg-' + cfg.kind;
    wrap.innerHTML = cfg.html;
    var cur = 0;
    var timer = 0;
    var btns = [];
    var cap = null;

    if (cfg.captions || opts.controls !== false) {
      var foot = document.createElement('div');
      foot.className = 'dg-foot' + (cfg.captions ? '' : ' dg-foot-bare');
      if (cfg.captions && opts.caption !== false) {
        cap = document.createElement('p');
        cap.className = 'dg-cap';
        cap.setAttribute('aria-live', 'polite');
        foot.appendChild(cap);
      } else {
        foot.appendChild(document.createElement('span'));
      }
      if (opts.controls !== false) {
        var ctl = document.createElement('div');
        ctl.className = 'dg-ctl step-ctl';
        ctl.setAttribute('role', 'group');
        ctl.setAttribute('aria-label', 'Steps of this figure');
        for (var i = 0; i <= cfg.steps; i++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'dg-btn';
          b.textContent = String(i + 1);
          b.setAttribute('aria-label', 'Step ' + (i + 1) + ' of ' + (cfg.steps + 1) + (cfg.stepNames && cfg.stepNames[i] ? ': ' + cfg.stepNames[i] : ''));
          b.title = cfg.stepNames && cfg.stepNames[i] ? cfg.stepNames[i] : 'Step ' + (i + 1);
          b.addEventListener('click', (function (n) {
            return function (ev) {
              setStep(n);
              /* a mouse click must not leave focus on the button, or the presenter's space bar would press it again */
              if (ev.detail > 0) ev.currentTarget.blur();
            };
          })(i));
          ctl.appendChild(b);
          btns.push(b);
        }
        foot.appendChild(ctl);
      }
      if (cap || btns.length) wrap.appendChild(foot);
    }

    el.appendChild(wrap);
    var stepped = wrap.querySelectorAll('[data-on]');
    var drawn = wrap.querySelectorAll('[data-draw]');

    function render(n, first) {
      var i;
      wrap.setAttribute('data-step', String(n));
      for (i = 0; i < stepped.length; i++) stepped[i].classList.toggle('dg-on', inRange(stepped[i].getAttribute('data-on'), n));
      for (i = 0; i < drawn.length; i++) drawn[i].classList.toggle('dg-drawn', inRange(drawn[i].getAttribute('data-draw'), n));
      for (i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', i === n ? 'true' : 'false');
      if (cap) {
        var html = cfg.captions[n] || '';
        window.clearTimeout(timer);
        if (first || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          cap.innerHTML = html;
          cap.classList.remove('dg-swap');
        } else if (cap.innerHTML !== html) {
          cap.classList.add('dg-swap');
          timer = window.setTimeout(function () {
            if (!el.isConnected) return;
            cap.innerHTML = html;
            cap.classList.remove('dg-swap');
          }, 220);
        }
      }
      if (cfg.onStep) cfg.onStep(n, wrap);
    }

    function setStep(n) {
      n = Math.round(Number(n));
      if (!isFinite(n)) n = 0;
      n = Math.max(0, Math.min(cfg.steps, n));
      cur = n;
      render(n, false);
    }

    el.__api = {
      steps: cfg.steps,
      setStep: setStep,
      getStep: function () { return cur; },
      destroy: function () {
        window.clearTimeout(timer);
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        delete el.__api;
      }
    };

    var start = Math.round(Number(opts.step));
    cur = isFinite(start) ? Math.max(0, Math.min(cfg.steps, start)) : 0;
    render(cur, true);
    return wrap;
  }

  /* contour = [[x0,y0],[c1x,c1y,c2x,c2y,x,y],...] with x measured from a midline; sx = 1 or -1 mirrors it */
  function fwd(c, sx, ox, cmd) {
    var d = cmd + r1(ox + sx * c[0][0]) + ' ' + r1(c[0][1]);
    for (var i = 1; i < c.length; i++) {
      var s = c[i];
      d += 'C' + r1(ox + sx * s[0]) + ' ' + r1(s[1]) + ' ' + r1(ox + sx * s[2]) + ' ' + r1(s[3]) + ' ' + r1(ox + sx * s[4]) + ' ' + r1(s[5]);
    }
    return d;
  }
  function rev(c, sx, ox) {
    var d = '';
    for (var i = c.length - 1; i >= 1; i--) {
      var s = c[i];
      var p = i === 1 ? c[0] : [c[i - 1][4], c[i - 1][5]];
      d += 'C' + r1(ox + sx * s[2]) + ' ' + r1(s[3]) + ' ' + r1(ox + sx * s[0]) + ' ' + r1(s[1]) + ' ' + r1(ox + sx * p[0]) + ' ' + r1(p[1]);
    }
    return d;
  }
  /* slim solid arrowhead with its tip at (x,y), pointing along (dx,dy) */
  function arrow(x, y, dx, dy, cls, extra) {
    var l = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= l; dy /= l;
    var px = -dy, py = dx;
    var L = 15, H = 7.2, N = 11;
    var pts = [
      [x, y],
      [x - dx * L + px * H, y - dy * L + py * H],
      [x - dx * N, y - dy * N],
      [x - dx * L - px * H, y - dy * L - py * H]
    ].map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ');
    return '<polygon class="' + cls + '" points="' + pts + '"' + (extra || '') + '/>';
  }

  /* ================================================================== 1. TRACTS */
  function tractsSvg() {
    var XC = 440;                 /* midline of the brainstem */
    var BX = 1250;                /* midline of the body figure */
    var id = { grad: uid('bsg'), mask: uid('vm'), les: uid('lg'), armG: uid('ag'), legG: uid('eg') };

    /* brainstem and upper cord, right half of the outline from the notch between the cerebral peduncles down to the cut end of the cord */
    var BS = [
      [0, 76],
      [10, 63, 22, 49, 36, 41],
      [62, 35, 104, 35, 131, 43],
      [126, 60, 114, 80, 106, 94],
      [130, 98, 152, 115, 158, 146],
      [164, 180, 156, 210, 114, 228],
      [120, 244, 121, 266, 113, 290],
      [104, 314, 88, 338, 78, 364],
      [75, 396, 73, 440, 72, 484]
    ];
    var bsD = fwd(BS, 1, XC, 'M') + 'C' + (XC + 48) + ' 493 ' + (XC - 48) + ' 493 ' + (XC - 72) + ' 484' + rev(BS, -1, XC) + 'Z';

    /* lateral positions of the tracts, measured from the midline */
    var MT = 72, MC = 50;         /* motor: brainstem, cord */
    var VT = 32, VC = 28;         /* vibration: brainstem, cord */
    var MX0 = 322, MX1 = 408;     /* motor crossing, top and bottom */
    var VX0 = 266, VX1 = 322;     /* vibration crossing, top and bottom */
    var YB = 498;                 /* lower end of the tract lines */

    function sCurve(x0, y0, x1, y1) {
      var k = 0.35 * (y1 - y0);
      return 'C' + r1(x0) + ' ' + r1(y0 + k) + ' ' + r1(x1) + ' ' + r1(y1 - k) + ' ' + r1(x1) + ' ' + r1(y1);
    }
    /* motor tract that enters on side s (-1 = screen left = patient's right) and leaves on the other side */
    function motorD(s, yFrom) {
      var d = yFrom == null
        ? 'M' + (XC + s * 94) + ' 5C' + (XC + s * 90) + ' 40 ' + (XC + s * MT) + ' 62 ' + (XC + s * MT) + ' 100'
        : 'M' + (XC + s * MT) + ' ' + yFrom;
      return d + 'L' + (XC + s * MT) + ' ' + MX0 + sCurve(XC + s * MT, MX0, XC - s * MC, MX1) + 'L' + (XC - s * MC) + ' ' + YB;
    }
    /* vibration pathway whose upper end is on side s; drawn from the top down when yFrom is given, bottom up otherwise */
    function vibDownD(s, yFrom) {
      return 'M' + (XC + s * VT) + ' ' + yFrom + 'L' + (XC + s * VT) + ' ' + VX0 + sCurve(XC + s * VT, VX0, XC - s * VC, VX1) + 'L' + (XC - s * VC) + ' ' + (YB + 14);
    }
    function vibUpD(s, yTo) {
      var k = 0.35 * (VX1 - VX0);
      var d = 'M' + (XC - s * VC) + ' ' + (YB + 14) + 'L' + (XC - s * VC) + ' ' + VX1 +
        'C' + (XC - s * VC) + ' ' + r1(VX1 - k) + ' ' + (XC + s * VT) + ' ' + r1(VX0 + k) + ' ' + (XC + s * VT) + ' ' + VX0;
      if (yTo != null) return d + 'L' + (XC + s * VT) + ' ' + yTo;
      return d + 'L' + (XC + s * VT) + ' 108C' + (XC + s * VT) + ' 80 ' + (XC + s * 45) + ' 54 ' + (XC + s * 50.5) + ' 26';
    }

    var PL = { cx: XC - 52, cy: 162, rx: 39, ry: 21 };    /* lesion, right pons */
    var CL = { cx: XC - 40, cy: 440, rx: 28, ry: 16 };    /* lesion, right half of the cervical cord */
    var yP = PL.cy + PL.ry - 6;                           /* where the highlighted fibers leave the pontine lesion */
    var yC = CL.cy + CL.ry - 5;

    var o = [];
    o.push('<svg class="dg-svg" viewBox="0 0 1456 540" role="img" aria-label="Frontal diagram of the brainstem and upper spinal cord. The motor pathway and the vibration pathway both cross the midline in the medulla. A lesion in the right pons would give signs on the left side of the body; her signs are on the right, so there is a second lesion in the right half of the cervical cord. The patient\'s right is on the left of the picture.">');
    o.push('<defs>');
    o.push('<linearGradient id="' + id.grad + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9D1DB"/><stop offset=".28" stop-color="#DEE3E9"/><stop offset=".5" stop-color="#E6EAEF"/><stop offset=".72" stop-color="#DEE3E9"/><stop offset="1" stop-color="#C9D1DB"/></linearGradient>');
    o.push('<radialGradient id="' + id.les + '" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#CF3B40"/><stop offset=".65" stop-color="#B81D24"/><stop offset="1" stop-color="#A51A21"/></radialGradient>');
    /* the vibration pathway runs behind (dorsal to) the motor tract: leave a small gap where the motor tract passes in front */
    o.push('<mask id="' + id.mask + '" maskUnits="userSpaceOnUse" x="0" y="0" width="1456" height="540"><rect x="0" y="0" width="1456" height="540" fill="#fff"/>' +
      '<path d="' + motorD(-1) + '" fill="none" stroke="#000" stroke-width="12.5"/><path d="' + motorD(1) + '" fill="none" stroke="#000" stroke-width="12.5"/></mask>');
    o.push('</defs>');

    /* ---- brainstem */
    o.push('<path d="' + bsD + '" fill="url(#' + id.grad + ')"/>');
    /* borders of the pons and a hint of its transverse fibers */
    o.push('<path class="dg-bs-det" d="M' + (XC - 106) + ' 94Q' + XC + ' 109 ' + (XC + 106) + ' 94"/>');
    o.push('<path class="dg-bs-det" d="M' + (XC - 114) + ' 228Q' + XC + ' 242 ' + (XC + 114) + ' 228"/>');
    o.push('<path class="dg-bs-det" style="opacity:.16" d="M' + (XC - 146) + ' 126Q' + XC + ' 140 ' + (XC + 146) + ' 126M' + (XC - 156) + ' 160Q' + XC + ' 174 ' + (XC + 156) + ' 160M' + (XC - 146) + ' 194Q' + XC + ' 208 ' + (XC + 146) + ' 194"/>');
    o.push('<path class="dg-bs-mid" d="M' + XC + ' 82V486"/>');
    o.push('<path class="dg-bs-out" d="' + bsD + '"/>');

    /* ---- vibration pathways (behind) */
    o.push('<g mask="url(#' + id.mask + ')">');
    /* the one that climbs on the patient\'s left and ends on the right of the brainstem (screen left): split at the pontine lesion */
    o.push('<path class="dg-tr dg-tr-v" d="M' + (XC - VT) + ' ' + (PL.cy) + 'L' + (XC - VT) + ' 108C' + (XC - VT) + ' 80 ' + (XC - 45) + ' 54 ' + (XC - 50.5) + ' 26"/>');
    o.push('<path class="dg-tr dg-tr-v" data-on="0-1" d="' + vibDownD(-1, PL.cy) + '"/>');
    o.push('<path class="dg-tr dg-tr-hi dg-draw" pathLength="1" data-on="0-1" data-draw="1-" d="' + vibDownD(-1, yP) + '"/>');
    o.push('<path class="dg-tr dg-tr-gh" data-on="2-" d="' + vibDownD(-1, yP) + '"/>');
    /* the one that climbs on the patient\'s right (screen left) and ends on the left of the brainstem: split at the cord lesion */
    o.push('<path class="dg-tr dg-tr-v" d="' + vibUpD(1) + '"/>');
    o.push('<path class="dg-tr dg-tr-hi dg-draw" pathLength="1" data-draw="3-" d="M' + (XC - VC) + ' ' + yC + 'V' + (YB + 14) + '"/>');
    o.push('</g>');
    o.push(arrow(XC - 53.4, 11, -5.5, -28, 'dg-ah-v'));
    o.push(arrow(XC + 53.4, 11, 5.5, -28, 'dg-ah-v'));

    /* ---- motor tracts (in front) */
    /* enters on screen left (patient\'s right half of the brain), split at the pontine lesion */
    o.push('<path class="dg-tr dg-tr-m" d="M' + (XC - 94) + ' 5C' + (XC - 90) + ' 40 ' + (XC - MT) + ' 62 ' + (XC - MT) + ' 100V' + PL.cy + '"/>');
    o.push('<path class="dg-tr dg-tr-m" data-on="0-1" d="' + motorD(-1, PL.cy) + '"/>');
    o.push(arrow(XC + MC, YB + 13, 0, 1, 'dg-ah-m', ' data-on="0-1"'));
    o.push('<path class="dg-tr dg-tr-hi dg-draw" pathLength="1" data-on="0-1" data-draw="1-" d="' + motorD(-1, yP) + '"/>');
    o.push(arrow(XC + MC, YB + 13.5, 0, 1, 'dg-ah-hi dg-late', ' data-on="1"'));
    o.push('<path class="dg-tr dg-tr-gh" data-on="2-" d="' + motorD(-1, yP) + '"/>');
    o.push(arrow(XC + MC, YB + 13, 0, 1, 'dg-ah-hi', ' data-on="2-" style="fill-opacity:.8"'));
    /* enters on screen right, ends in the patient\'s right half of the cord, split at the cord lesion */
    o.push('<path class="dg-tr dg-tr-m" d="' + motorD(1) + '"/>');
    o.push(arrow(XC - MC, YB + 13, 0, 1, 'dg-ah-m'));
    o.push('<path class="dg-tr dg-tr-hi dg-draw" pathLength="1" data-draw="3-" d="M' + (XC - MC) + ' ' + yC + 'V' + YB + '"/>');
    o.push(arrow(XC - MC, YB + 13.5, 0, 1, 'dg-ah-hi dg-late', ' data-on="3-"'));

    /* ---- lesions */
    o.push('<g class="dg-les-g" data-on="1-"><ellipse class="dg-les" cx="' + PL.cx + '" cy="' + PL.cy + '" rx="' + PL.rx + '" ry="' + PL.ry + '" fill="url(#' + id.les + ')" transform="rotate(-6 ' + PL.cx + ' ' + PL.cy + ')"/></g>');
    o.push('<g class="dg-les-g" data-on="3-"><ellipse class="dg-les" cx="' + CL.cx + '" cy="' + CL.cy + '" rx="' + CL.rx + '" ry="' + CL.ry + '" fill="url(#' + id.les + ')" transform="rotate(5 ' + CL.cx + ' ' + CL.cy + ')"/></g>');

    /* ---- labels, left column: sides, levels, lesions */
    var LX = XC - 190;
    o.push('<text class="dg-b dg-t24 dg-navy dg-end" x="' + (XC - 150) + '" y="38">R</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" x="' + (XC - 178) + '" y="37">patient’s right</text>');
    o.push('<text class="dg-b dg-t24 dg-navy" x="' + (XC + 150) + '" y="38">L</text>');
    o.push('<text class="dg-t20 dg-mut" x="' + (XC + 178) + '" y="37">patient’s left</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" x="' + (XC - 130) + '" y="80">Midbrain</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" x="' + (XC - 172) + '" y="128">Pons</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" x="' + (XC - 130) + '" y="300">Medulla</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" x="' + (XC - 90) + '" y="402">Cervical cord</text>');
    o.push('<g data-on="1-"><path class="dg-lead-c" d="M' + (LX + 8) + ' ' + (PL.cy + 12) + 'H' + (PL.cx - PL.rx - 3) + '"/>' +
      '<text class="dg-b dg-t24 dg-crim dg-end" x="' + LX + '" y="' + (PL.cy + 20) + '">lesion: right pons</text></g>');
    o.push('<g data-on="3-"><path class="dg-lead-c" d="M' + (LX + 8) + ' ' + (CL.cy + 4) + 'H' + (CL.cx - CL.rx - 3) + '"/>' +
      '<text class="dg-b dg-t24 dg-crim dg-end" x="' + LX + '" y="' + (CL.cy + 12) + '">second lesion:</text>' +
      '<text class="dg-b dg-t24 dg-crim dg-end" x="' + LX + '" y="' + (CL.cy + 41) + '">right cervical cord</text></g>');

    /* ---- labels, right column: the two pathways and the two crossings */
    var RX = XC + 186;
    o.push('<path class="dg-lead" d="M' + (XC + 77) + ' 88H' + (RX - 8) + '"/>');
    o.push('<text class="dg-b dg-navy" x="' + RX + '" y="95">Motor pathway</text>');
    o.push('<text class="dg-t20 dg-mut" x="' + RX + '" y="120">corticospinal tract, runs down</text>');
    o.push('<path class="dg-lead" d="M' + XC + ' 294H' + (RX - 8) + '"/>');
    o.push('<text x="' + RX + '" y="301">vibration fibers cross here</text>');
    o.push('<path class="dg-lead" d="M' + XC + ' 371H' + (RX - 8) + '"/>');
    o.push('<text x="' + RX + '" y="378">motor fibers cross here</text>');
    o.push('<path class="dg-lead" d="M' + (XC + VC + 4) + ' 452H' + (RX - 8) + '"/>');
    o.push('<text class="dg-b dg-blue" x="' + RX + '" y="459">Vibration pathway</text>');
    o.push('<text class="dg-t20 dg-mut" x="' + RX + '" y="484">dorsal columns, runs up</text>');
    o.push('<text class="dg-t20 dg-mut dg-end" data-on="0-2" x="' + (XC - 12) + '" y="536">to right arm and leg</text>');
    o.push('<text class="dg-t20 dg-crim dg-b dg-end" data-on="3-" x="' + (XC - 12) + '" y="536">to right arm and leg</text>');
    o.push('<text class="dg-t20 dg-mut" data-on="0,2-" x="' + (XC + 12) + '" y="536">to left arm and leg</text>');
    o.push('<text class="dg-t20 dg-crim dg-b" data-on="1" x="' + (XC + 12) + '" y="536">to left arm and leg</text>');

    /* ---- body figure, seen from the front (x measured from her midline; positive = screen right = her left) */
    var TRUNK = [
      [13, 82],
      [13.5, 92, 14, 97, 22, 101],
      [32, 105.5, 43, 107.5, 50, 112],
      [57, 122, 54, 138, 42.5, 147],
      [41.5, 168, 34, 188, 33.5, 208],
      [33, 230, 45, 242, 46, 262],
      [46, 278, 26, 284, 0, 284]
    ];
    var trunkD = 'M0 82' + fwd(TRUNK, 1, 0, 'L') + rev(TRUNK, -1, 0) + 'Z';
    /* limb outlines run from the trunk, around the hand or foot, and back to the trunk */
    var ARM_OUT = 'M50 112C55.5 115.5 59.5 121 61 129C63.5 146 68 170 71.5 186C73.5 196 75.5 203 77 210C80 222 85 240 89 256C91.5 266 94 276 96.2 285.8' +
      'C97.6 288 98.8 290.2 100.1 291.9C103 295 106.2 296.6 109 298.7C111.5 300.6 113.6 302.8 114.6 305.3C115.6 307.8 114.8 309.8 113.2 309.4' +
      'C111.6 309.2 110.4 308.8 109.2 308C107.4 306.6 106 304.6 104.6 303.1C106 307 107.2 311.4 107.9 315.7C108.6 319.6 109.4 323.2 109.1 326.8' +
      'C108.8 330.6 108.2 334.6 105.4 335.3C102.6 336.2 100 337 98.3 335.9C95 333.6 92.6 330.4 90.9 327.1C88.2 321.6 86.2 316 84.8 310.2' +
      'C83.8 306.2 82.9 302.3 82.2 298.4C81.8 295.7 81.7 292.9 81.8 290.2C78 276 73 264 69 252C64.5 238 59 226 56 214C52.5 200 49 180 46 164C44.5 157 43.5 152 42.5 147';
    var ARM = ARM_OUT + 'C39 136 41 118 50 112Z';
    var LEG_OUT = 'M46 262C47 286 43 318 40 340C37.5 356 35 368 34.5 380C34 392 35.5 402 35 414C34.5 430 29 446 27 458C26 464 25.5 468 26 472' +
      'C27 480 32 488 35.5 495C37.5 499.5 36 504 31 504L11 504C5.5 504 3.5 499.5 5 494C6.5 488 7.5 480 7.5 472' +
      'C7.5 462 6 452 5.5 440C4.5 426 3 414 4 400C4.6 392 5.5 386 5.5 378C5.5 356 4 318 2 281';
    var LEG = LEG_OUT + 'C14 270 34 262 46 262Z';

    o.push('<defs>');
    o.push('<linearGradient id="' + id.armG + '" gradientUnits="userSpaceOnUse" x1="46" y1="142" x2="52.5" y2="175"><stop offset="0" stop-color="#B81D24" stop-opacity="0"/><stop offset="1" stop-color="#B81D24" stop-opacity=".56"/></linearGradient>');
    o.push('<linearGradient id="' + id.legG + '" gradientUnits="userSpaceOnUse" x1="20" y1="285" x2="20" y2="322"><stop offset="0" stop-color="#B81D24" stop-opacity="0"/><stop offset="1" stop-color="#B81D24" stop-opacity=".56"/></linearGradient>');
    o.push('</defs>');

    var RIGHT = 'translate(' + BX + ' 0) scale(-1 1)';   /* her right side, on screen left */
    var LEFT = 'translate(' + BX + ' 0)';                /* her left side, on screen right */
    /* outline first, fills on top: the outline then follows the whole silhouette without seams.
       From step 2 the outline of her left arm and leg turns into a dashed crimson line: the prediction that was not found. */
    o.push('<g class="dg-bd-st">' +
      '<ellipse cx="' + BX + '" cy="56" rx="22.5" ry="31"/>' +
      '<path transform="' + LEFT + '" d="' + trunkD + '"/>' +
      '<path transform="' + RIGHT + '" d="' + ARM + '"/><path transform="' + RIGHT + '" d="' + LEG + '"/></g>');
    o.push('<g class="dg-bd-st" data-on="0-1"><path transform="' + LEFT + '" d="' + ARM + '"/><path transform="' + LEFT + '" d="' + LEG + '"/></g>');
    o.push('<g class="dg-bd-gh" data-on="2-"><path transform="' + LEFT + '" d="' + ARM + '"/><path transform="' + LEFT + '" d="' + LEG + '"/></g>');
    o.push('<g class="dg-bd-fl">' +
      '<ellipse cx="' + BX + '" cy="56" rx="22.5" ry="31"/>' +
      '<path transform="' + LEFT + '" d="' + trunkD + '"/>' +
      '<path transform="' + LEFT + '" d="' + ARM + '"/><path transform="' + LEFT + '" d="' + LEG + '"/>' +
      '<path transform="' + RIGHT + '" d="' + ARM + '"/><path transform="' + RIGHT + '" d="' + LEG + '"/></g>');
    /* soft crimson shading of the limbs */
    o.push('<g transform="' + LEFT + '" data-on="1"><path d="' + ARM + '" fill="url(#' + id.armG + ')"/><path d="' + LEG + '" fill="url(#' + id.legG + ')"/></g>');
    o.push('<g transform="' + RIGHT + '" data-on="2-"><path d="' + ARM + '" fill="url(#' + id.armG + ')"/><path d="' + LEG + '" fill="url(#' + id.legG + ')"/></g>');

    o.push('<text class="dg-b dg-t24 dg-navy dg-end" x="' + (BX - 60) + '" y="66">R</text>');
    o.push('<text class="dg-b dg-t24 dg-navy" x="' + (BX + 60) + '" y="66">L</text>');

    /* her findings, on her right (screen left) */
    var SX = 940;
    o.push('<g data-on="2-">' +
      '<text class="dg-b dg-t24 dg-crim" x="' + SX + '" y="196">Her signs</text>' +
      '<text x="' + SX + '" y="229">right brisk reflexes</text>' +
      '<text x="' + SX + '" y="258">right Hoffmann</text>' +
      '<text x="' + SX + '" y="287">less vibration at</text>' +
      '<text x="' + SX + '" y="314">the right toe</text>' +
      '<path class="dg-lead-c" d="M' + (SX + 120) + ' 188H' + (BX - 80) + '"/></g>');
    /* the prediction from the pons, on her left (screen right) */
    var QX = BX + 64;
    o.push('<path class="dg-lead" data-on="1-" d="M' + (QX - 8) + ' 404H' + (BX + 42) + '"/>');
    o.push('<g data-on="1"><text class="dg-t21 dg-crim" x="' + QX + '" y="398">predicted from</text><text class="dg-t21 dg-crim" x="' + QX + '" y="424">the pons</text></g>');
    o.push('<g data-on="2-"><text class="dg-t21 dg-mut" x="' + QX + '" y="398">predicted from</text><text class="dg-t21 dg-mut" x="' + QX + '" y="424">the pons:</text><text class="dg-t21 dg-b" x="' + QX + '" y="450">not found</text></g>');

    o.push('</svg>');
    return o.join('');
  }

  function mountTracts(el, opts) {
    scaffold(el, opts, {
      kind: 'tracts',
      steps: 3,
      html: tractsSvg(),
      stepNames: ['the two pathways', 'a right pontine lesion', 'her signs', 'the second lesion'],
      captions: [
        'Motor and vibration pathways both cross in the medulla.',
        'A right pontine lesion sits above the crossing: it would give signs on the <b>LEFT</b> side of the body.',
        'Her signs are on the <b>RIGHT</b>. One lesion does not explain them.',
        'Two lesions in two places: dissemination in space, found at the bedside.'
      ]
    });
  }

  /* ================================================================== registry */
  var KINDS = { tracts: mountTracts };

  W.push(function mountAll(root) {
    root = root || document;
    injectCss();
    Object.keys(KINDS).forEach(function (kind) {
      var sel = '[data-anim="' + kind + '"]';
      var list = Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll(sel) : []);
      if (root.matches && root.matches(sel)) list.unshift(root);
      list.forEach(function (el) {
        if (el.__api) return;
        var opts = {};
        if (el.dataset && el.dataset.opts) {
          try { opts = JSON.parse(el.dataset.opts) || {}; } catch (e) { opts = {}; }
        }
        KINDS[kind](el, opts);
      });
    });
  });
})();


/* ================================================================ 3. McDonald criteria, 2017 and 2024 side by side (a teaching simplification) */
(function(){
"use strict";
const CSS = `
.mc{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:0 2em;font-size:.95em;line-height:1.35;color:var(--nv-ink,#1A1A1A)}
.mc button,.mc select{font:inherit;font-size:.86em;border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);border-radius:2px;padding:.28em .6em;cursor:pointer}
.mc button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.mc button:focus-visible,.mc select:focus-visible,.mc input:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.mc .mc-pre{display:flex;flex-wrap:wrap;gap:.35em;margin:0 0 .8em}
.mc fieldset{border:0;border-top:1.5px solid var(--nv-hair,#C8C2B4);margin:0;padding:.5em 0 .65em;min-width:0}
.mc legend{font-weight:700;font-size:.86em;color:var(--nv-muted,#525C68);padding:0 .6em 0 0}
.mc label{display:inline-flex;align-items:center;gap:.4em;margin:.16em .9em .16em 0;cursor:pointer}
.mc input{width:1em;height:1em;accent-color:var(--nv-navy,#0F2B4C)}
.mc .mc-out{border-left:1.5px solid var(--nv-hair,#C8C2B4);padding-left:2em}
.mc .mc-res{border-left:3px solid var(--nv-g3,#8A99A8);padding:0 0 0 .8em;margin:0 0 1.2em}
.mc .mc-res.yes{border-left-color:var(--nv-navy,#0F2B4C)}.mc .mc-res.hold{border-left-color:var(--nv-crimson,#B81D24)}
.mc .mc-res h4{font-size:.9em;color:var(--nv-muted,#525C68);margin:0}
.mc .mc-res .v{font:700 1.35em/1.25 Georgia,"Times New Roman",serif;color:var(--nv-navy,#0F2B4C)}
.mc .mc-res p{margin:.25em 0 0;font-size:.95em}
.mc ul{margin:0 0 .8em;padding-left:1.1em;font-size:.9em}
.mc .mc-foot{font-size:.82em;color:var(--nv-muted,#525C68);margin:0}
.cordfig{width:100%;max-height:230px}
.cordfig .wm{fill:#E6EBF0}.cordfig .gmf{fill:#B9C3CE}.cordfig .les{fill:#B81D24;fill-opacity:.72}
.cordfig .cordo{fill:none;stroke:#3B5B7C;stroke-width:2}
.cordfig .t{font:17px Arial,Helvetica,sans-serif;fill:#525C68;text-anchor:middle}
.cordfig .t.b{font-weight:700;fill:#1A1A1A;font-size:20px}`;
function css(){ if (document.getElementById("mc-css")) return; const s = document.createElement("style"); s.id = "mc-css"; s.textContent = CSS; document.head.appendChild(s); }
const PRE = {
  ours: ["Our patient", { pres: "typical", risk: true, on: false, jc: true, pv: true, it: true, sc: true, dit: true, csf: true, cvs: true, prl: true, mog: "neg", aqp4: "neg" }],
  brainonly: ["Brain MRI without SWI, no LP", { pres: "typical", risk: true, on: false, jc: true, pv: true, it: true, sc: false, dit: true, csf: false, cvs: false, prl: false, mog: "nt", aqp4: "neg" }],
  nogd: ["No gadolinium, CVS", { pres: "typical", risk: false, on: false, jc: true, pv: true, it: true, sc: false, dit: false, csf: false, cvs: true, prl: true, mog: "nt", aqp4: "neg" }],
  on_oct: ["ON + OCT asymmetry", { pres: "typical", risk: false, on: true, jc: false, pv: true, it: false, sc: false, dit: false, csf: false, cvs: false, prl: false, mog: "neg", aqp4: "neg" }],
  older: ["Age 58, hypertension", { pres: "typical", risk: true, on: false, jc: true, pv: true, it: false, sc: false, dit: true, csf: false, cvs: false, prl: false, mog: "nt", aqp4: "neg" }],
  ris: ["RIS", { pres: "ris", risk: false, on: false, jc: true, pv: true, it: false, sc: false, dit: false, csf: true, cvs: false, prl: false, mog: "nt", aqp4: "nt" }]
};
function judge(S){
  const n17 = ["jc", "pv", "it", "sc"].filter(k => S[k]).length, n24 = n17 + (S.on ? 1 : 0), warns = [];
  let r17, r24, p17 = "", p24 = "";
  if (S.aqp4 === "pos") warns.push("AQP4-IgG positive → NMOSD, not MS.");
  if (S.mog === "pos") warns.push("MOG-IgG positive → evaluate for MOGAD first; MS needs “no better explanation”.");
  if (S.pres === "ris"){
    r17 = "no"; p17 = "RIS is not MS under 2017 criteria.";
    const ok = n24 >= 2 && (S.dit || S.csf || S.cvs); r24 = ok ? "yes" : "no";
    p24 = ok ? `RIS with DIS (${n24} locations) + ${S.dit ? "DIT" : S.csf ? "positive CSF" : "CVS"} = MS.` : "RIS: needs DIS plus DIT, positive CSF, or CVS.";
  } else {
    const dis17 = n17 >= 2, dit17 = S.dit || S.csf; r17 = dis17 && dit17 ? "yes" : "no";
    p17 = dis17 ? (dit17 ? `DIS (${n17}/4) + ${S.dit ? "DIT" : "OCB substituting for DIT"}.` : `DIS met (${n17}/4) but no DIT or OCB → CIS.`) : `DIS not met (${n17}/4 locations).`;
    const dis24 = n24 >= 2, paths = [];
    if (dis24 && S.dit) paths.push("DIS + DIT"); if (dis24 && S.csf) paths.push("DIS + positive CSF"); if (dis24 && S.cvs) paths.push("DIS + CVS"); if (n24 >= 4) paths.push("≥ 4 locations");
    if (n24 === 1 && (S.cvs || S.prl) && (S.dit || S.csf)) paths.push(`1 location + ${S.cvs ? "CVS" : "PRL"} + ${S.dit ? "DIT" : "positive CSF"}`);
    r24 = paths.length ? "yes" : "no";
    p24 = paths.length ? `Met by: ${paths.join(" · ")} (${n24}/5 locations).` : (dis24 ? `DIS met (${n24}/5) but no DIT, positive CSF, or CVS.` : `DIS not met (${n24}/5 locations).`);
    if (r24 === "yes" && S.risk && !(S.sc || S.csf || S.cvs)){ r24 = "hold"; p24 = p24.replace("Met by:", "Would be met by:") + " With age ≥ 50, vascular risk factors or migraine, add a spinal cord lesion, positive CSF or the central vein sign."; }
    if (S.risk && r24 === "yes") warns.push("Age ≥ 50, vascular risk factors or migraine: supporting evidence present (" + [S.sc ? "cord lesion" : "", S.csf ? "positive CSF" : "", S.cvs ? "CVS" : ""].filter(Boolean).join(", ") + ").");
    if (S.prl && n24 >= 2 && !S.dit && !S.csf && !S.cvs && n24 < 4) warns.push("A PRL adds specificity but does not replace DIT or CSF when DIS is met.");
  }
  if (S.aqp4 === "pos" || S.mog === "pos"){ if (r17 === "yes") r17 = "na"; if (r24 === "yes") r24 = "na"; }
  return { r17, r24, p17, p24, warns };
}
function mountCalc(el){
  css(); let S = Object.assign({}, PRE.ours[1]), cur = "ours", id = "mc" + Math.random().toString(36).slice(2, 7);
  const LAB = { yes: "Meets criteria for MS", no: "Not (yet) MS", hold: "Needs supporting evidence", na: "Criteria not applicable" };
  function draw(){
    const cb = (k, l) => `<label><input type="checkbox" data-k="${k}" ${S[k] ? "checked" : ""}>${l}</label>`, rd = (v, l) => `<label><input type="radio" name="${id}" data-r="${v}" ${S.pres === v ? "checked" : ""}>${l}</label>`;
    const sel = (k, l) => `<label>${l} <select data-s="${k}">${[["nt", "not tested"], ["neg", "negative"], ["pos", "positive"]].map(([v, t]) => `<option value="${v}" ${S[k] === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
    const R = judge(S);
    el.innerHTML = `<div class="mc"><div><div class="mc-pre">${Object.entries(PRE).map(([k, [l]]) => `<button type="button" data-pre="${k}" aria-pressed="${k === cur}">${l}</button>`).join("")}</div>
      <fieldset><legend>Presentation, context, antibodies (cell-based)</legend>${rd("typical", "Typical attack (CIS)")}${rd("ris", "RIS (no symptoms)")}${cb("risk", "Age ≥ 50, vascular risk factors or migraine")}<br>${sel("mog", "MOG-IgG")}${sel("aqp4", "AQP4-IgG")}</fieldset>
      <fieldset><legend>Typical lesions (DIS)</legend>${cb("pv", "Periventricular")}${cb("jc", "Cortical / juxtacortical")}${cb("it", "Infratentorial")}${cb("sc", "Spinal cord")}${cb("on", "Optic nerve (MRI, VEP or OCT)")}</fieldset>
      <fieldset><legend>Supporting evidence</legend>${cb("dit", "DIT (Gd+ and non-Gd lesions, new lesion, or 2nd attack)")}${cb("csf", "Positive CSF (≥ 2 OCB or κFLC index ≥ 6.1)")}${cb("cvs", "CVS Select-6 (≥ 6 CVS+ lesions; if < 10 lesions, CVS+ outnumber CVS−)")}${cb("prl", "≥ 1 paramagnetic rim lesion")}</fieldset></div>
      <div class="mc-out"><div class="mc-res ${R.r17}"><h4>McDonald 2017</h4><div class="v">${LAB[R.r17]}</div><p>${R.p17}</p></div><div class="mc-res ${R.r24}"><h4>McDonald 2024</h4><div class="v">${LAB[R.r24]}</div><p>${R.p24}</p></div>
      ${R.warns.length ? `<ul>${R.warns.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}<p class="mc-foot">Teaching simplification of the published criteria; every pathway also requires a typical presentation and no better explanation.</p></div></div>`;
  }
  const change = e => { const t = e.target, d = t.dataset; if (d.k) S[d.k] = t.checked; if (d.r) S.pres = d.r; if (d.s) S[d.s] = t.value; if (d.k || d.r || d.s){ cur = ""; draw(); } };
  const click = e => { const b = e.target.closest("[data-pre]"); if (b){ e.stopPropagation(); cur = b.dataset.pre; S = Object.assign({}, PRE[cur][1]); draw(); } };
  el.addEventListener("change", change); el.addEventListener("click", click); draw();
  el.__api = { steps: 0, setStep(){}, destroy(){ el.removeEventListener("change", change); el.removeEventListener("click", click); el.innerHTML = ""; } };
}
(window.WIDGETS = window.WIDGETS || []).push(function mountAll(root){
  if (root.querySelector(".cordfig")) css();
  root.querySelectorAll('[data-anim="mcdonald"]').forEach(el => { if (!el.__api) mountCalc(el); });
});
})();

/* ================================================================ 4. five more questions for self-study */
/* ino-more: questions 11 to 15 of pack.quiz in the shared quiz figure. The team quiz of the main line shows the first ten. */
(function(){
"use strict";
var W = window.WIDGETS = window.WIDGETS || [];
W.push(function mountAll(root){
  root.querySelectorAll('[data-anim="ino-more"]').forEach(function(el){
    if (el.__api) return;
    var P = (window.CONSULT || {}).pack, all = P && P.quiz, box = document.createElement("div"), inner = box.appendChild(document.createElement("div"));
    el.__api = { steps: 0, setStep: function(){}, destroy: function(){ el.innerHTML = ""; } };
    if (!all) return;
    inner.setAttribute("data-anim", "quiz"); P.quiz = all.slice(10);
    try { W.forEach(function(f){ f(box); }); } finally { P.quiz = all; }
    el.appendChild(box); if (inner.__api) el.__api = inner.__api;
  });
});
})();

/* ================================================================ 5. four clocks: how fast an illness gets to its worst */
/* ino-tempo (3 steps): lanes on one logarithmic time axis; the curve is how bad the double vision is. Drawn for teaching. */
(function(){
"use strict";
var W = window.WIDGETS = window.WIDGETS || [], NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif";
var C = { navy: "#0F2B4C", blue: "#0072B2", crim: "#B81D24", grey: "#8A99A8", muted: "#525C68", hair: "#C8C2B4", ink: "#1A1A1A", paper: "#F5F2EB" };
var L = 262, R = 964, U = 7.75, LH = 112, TOP = 16;
function X(u){ return L + u / U * (R - L); }
function ease(a, b, u){ var k = Math.max(0, Math.min(1, (u - a) / (b - a))); return k * k * (3 - 2 * k); }
var LANES = [
  { name: "Infarct", sub: "worst within seconds", at: 1, col: C.crim, f: function(u){ return ease(0.1, 0.5, u) * (1 - 0.8 * ease(5.5, 7.1, u)); }, dot: [1.78, "he, after one minute"] },
  { name: "Inflammation", sub: "worst within days", at: 2, col: C.blue, f: function(u){ return ease(4.2, 5.24, u) * (1 - 0.9 * ease(5.95, 7, u)); }, dot: [5.24, "Maya, after two days"] },
  { name: "Myasthenia", sub: "comes and goes", at: 3, col: C.grey, f: function(u){ return ease(3.3, 3.7, u) * (0.45 - 0.45 * Math.cos((u - 3.4) * 14)); } },
  { name: "Tumor", sub: "grows for months", at: 3, col: C.grey, f: function(u){ return 0.95 * ease(5.6, 7.75, u); } }
];
var TICKS = [[0, "1 s"], [1.778, "1 min"], [3.556, "1 h"], [4.937, "1 day"], [6.42, "1 month"], [7.5, "1 year"]];
function mk(t, a, p, s){ var e = document.createElementNS(NS, t), k; for (k in a) e.setAttribute(k, a[k]); if (s != null) e.textContent = s; if (p) p.appendChild(e); return e; }
function css(){
  if (document.getElementById("it-css")) return;
  var s = document.createElement("style"); s.id = "it-css";
  s.textContent = ".it svg{display:block;width:100%;height:auto}.it .c{stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s cubic-bezier(.45,0,.3,1)}.it .on .c{stroke-dashoffset:0}.it .d{opacity:0;transition:opacity .4s ease .7s}.it .on .d{opacity:1}@media (prefers-reduced-motion:reduce){.it .c,.it .d{transition:none}}";
  document.head.appendChild(s);
}
function mount(el){
  css(); el.classList.add("it"); el.innerHTML = "";
  var H = TOP + LANES.length * LH + 44, svg = mk("svg", { viewBox: "0 0 980 " + H, role: "img", "font-family": FONT, "aria-label": "How fast four illnesses reach their worst, on a logarithmic time axis. Infarct: within seconds. Inflammation: within days. Myasthenia comes and goes. A tumor grows for months." }, el), base = TOP + LANES.length * LH, gs = [];
  TICKS.forEach(function(t){ mk("path", { d: "M" + X(t[0]) + " " + TOP + "V" + (base + 6), stroke: C.hair, "stroke-width": 1.5, fill: "none", "stroke-dasharray": "3 5" }, svg); mk("text", { x: X(t[0]), y: base + 32, "font-size": 20, fill: C.muted, "text-anchor": "middle" }, svg, t[1]); });
  LANES.forEach(function(q, i){
    var y0 = TOP + (i + 1) * LH - 10, h = LH - 40, g = mk("g", {}, svg), d = "", u, x, y;
    mk("path", { d: "M" + L + " " + y0 + "H" + R, stroke: C.grey, "stroke-width": 1.5, fill: "none" }, g);
    mk("text", { x: L - 22, y: y0 - 34, "font-size": 24, "font-weight": 700, fill: C.ink, "text-anchor": "end" }, g, q.name);
    mk("text", { x: L - 22, y: y0 - 8, "font-size": 20, fill: C.muted, "text-anchor": "end" }, g, q.sub);
    for (u = 0; u <= U + 0.001; u += 0.025) d += (d ? "L" : "M") + X(u).toFixed(1) + " " + (y0 - q.f(u) * h).toFixed(1);
    mk("path", { d: d, "class": "c", pathLength: 1, stroke: q.col, "stroke-width": 4, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    if (q.dot){ x = X(q.dot[0]); y = y0 - q.f(q.dot[0]) * h; var o = mk("g", { "class": "d" }, g), end = q.dot[0] > 4; mk("circle", { cx: x, cy: y, r: 8, fill: q.col, stroke: C.paper, "stroke-width": 2.5 }, o); mk("text", { x: end ? X(4.2) - 4 : x + 2, y: y + 32, "font-size": 20, "font-weight": 700, fill: q.col, "text-anchor": end ? "end" : "start" }, o, q.dot[1]); }
    gs.push(g);
  });
  function set(n){ n = Math.max(0, Math.min(3, n | 0)); gs.forEach(function(g, i){ g.setAttribute("class", n >= LANES[i].at ? "on" : ""); }); }
  set(0); el.__api = { steps: 3, setStep: set, destroy: function(){ el.innerHTML = ""; } };
}
W.push(function mountAll(root){ root.querySelectorAll('[data-anim="ino-tempo"]').forEach(function(el){ if (!el.__api) mount(el); }); });
})();
