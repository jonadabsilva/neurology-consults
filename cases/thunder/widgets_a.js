/* widgets_a.js of case thunder: the two weeks after, salt and water, the arm, the family. Needs widgets.js. Built by work/thunder/fig/build.sh */
/* ------------------------------------------------------------ thunder-weeks : five troubles, each in its own days
   One line per trouble against the days after the bleed. Heights are schematic; sizes and days are published. The room guesses first (one pin per line).
   from 7: her own events on the same lines, for the look back. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
var ROWS = [
  { k: "bleed", n: "A second bleed", s: "until the sac is closed", h: [[0, 1], [.25, .97], [.6, .72], [1, .5], [2, .29], [4, .18], [8, .11], [14, .07], [22, .04]], z: "9 to 17%", zs: "in the first 24 hours", pin: [2, "closed"] },
  { k: "heart", n: "A stunned heart", s: "weak, then recovers", h: [[0, .86], [1, 1], [2.5, .8], [5, .4], [8, .15], [12, .03], [16, 0], [22, 0]], z: "15%", zs: "ejection fraction low", pin: [2, "ejection fraction 45%"] },
  { k: "fluid", n: "Trapped fluid", s: "the ventricles swell", h: [[0, .45], [1, .95], [2, 1], [3.5, .72], [5, .36], [8, .1], [13, .02], [16, 0], [22, 0]], z: "20%", zs: "within 3 days", pin: [4, "drowsy: a drain"] },
  { k: "salt", n: "Low sodium", s: "salt and water are lost", h: [[0, 0], [2, .13], [4, .54], [6.5, 1], [9, .7], [12, .22], [15, .04], [18, 0], [22, 0]], z: "34%", zs: "day 2 to day 10", pin: [7, "sodium 128"] },
  { k: "narrow", n: "Narrowed arteries", s: "brain runs short of blood", h: [[0, 0], [3, .05], [4, .2], [6, .7], [8, 1], [10, .88], [12, .5], [14, .2], [17, .04], [21, 0], [22, 0]], z: "about 30%", zs: "days 4 to 14", pin: [9, "left arm weak"] }
];
F.define("thunder-weeks", {
  W: 1456, H: 566,
  aria: "Five complications drawn as hills on a line of twenty-two days, each with its own peak",
  steps: [
    { cap: "Friday morning, day 3. The sac is closed and she is awake. Five troubles can follow a bleed, each in its own days. <b>Where would you put each one?</b> Click on the lines.", show: "ax names lines pins ask", p: { r: 0, nim: 0 } },
    { cap: "A second bleed is the early danger: as many as 9 to 17% in the first 24 hours, most of them within six [@Starke2011]. With the sac closed, this line ends for her on day 2.", show: "ax names lines pins z0", p: { r: 1 }, ms: 900 },
    { cap: "The heart takes the surge of adrenaline. The ejection fraction was below 50% in 15% of 173 people, more often in the first two days, and two in three recovered [@Banki2006].", show: "ax names lines pins z0 z1", p: { r: 2 }, ms: 900 },
    { cap: "Fluid backs up behind old blood: 34 of 174 people within three days, and 30 of the 34 were drowsy [@vanGijn1985].", show: "ax names lines pins z0 z1 z2", p: { r: 3 }, ms: 900 },
    { cap: "The kidneys let salt go, and water follows. The sodium fell in 70 of 208 people [@Hasan1990], in another series between day 2 and day 10 [@Wijdicks1985].", show: "ax names lines pins z0 z1 z2 z3", p: { r: 4 }, ms: 900 },
    { cap: "Then the arteries near the old blood tighten, and brain can run short: about 30%, mostly between days 4 and 14 [@Hoh2023]. That is why she stays, even when she feels well.", show: "ax names lines pins z0 z1 z2 z3 z4", p: { r: 5 }, ms: 900 },
    { cap: "Two things run through all of it. Nimodipine by mouth for 21 days: an infarct in 22% against 33% on placebo [@Pickard1989]. And somebody who looks at her every hour.", show: "ax names lines z0 z1 z2 z3 z4 nim", p: { r: 5, nim: 1 }, ms: 1300 },
    { cap: "Her own course on the same lines. Four of the five came, each in the days when it is expected.", show: "ax names lines nim her", p: { r: 5, nim: 1, her: 1 }, ms: 1200 }
  ],
  build: function (f) {
    var svg = f.svg, P = f.P, x0 = 330, x1 = 1196, X = function (d) { return x0 + d / 22 * (x1 - x0); }, base = function (i) { return 78 + i * 80; }, HH = 64, ay = 474, guess = {};
    var ax = f.g("ax"); S("path", { d: "M" + x0 + " " + ay + "H" + x1, stroke: C.ink, "stroke-width": 2 }, ax); [0, 2, 4, 7, 10, 14, 18, 22].forEach(function (d) { S("path", { d: "M" + r1(X(d)) + " " + ay + "v8", stroke: C.ink, "stroke-width": 2 }, ax); T(ax, X(d), ay + 34, String(d), { size: 22, fill: C.muted, anchor: "middle" }); }); T(ax, x1, ay + 68, "days after the bleed", { size: 22, fill: C.muted, anchor: "end" }); T(f.g("z0"), 0, ay + 68, "Heights are drawn by hand and mean nothing. Days and percentages are published.", { size: 20, fill: C.muted }); T(f.g("her"), 0, ay + 68, "Heights are drawn by hand and mean nothing.", { size: 20, fill: C.muted });
    var nm = f.g("names"), ln = f.g("lines"), cl = [], fill = [], edge = [];
    ROWS.forEach(function (r, i) {
      var y = base(i), fn = F.table(r.h), up = [], j; r.f = fn; T(nm, 0, y - 24, r.n, { size: 26, bold: true, fill: C.navy }); T(nm, 0, y + 4, r.s, { size: 22, fill: C.muted }); S("path", { d: "M" + x0 + " " + y + "H" + x1, stroke: C.g2, "stroke-width": 1.5 }, ln);
      for (j = 0; j <= 160; j++) { var d = 22 * Math.pow(j / 160, 1.5); up.push([X(d), y - fn(d) * HH]); }
      var id = F.uid("cl"); cl.push(S("rect", { x: x0 - 2, y: y - HH - 6, width: 0, height: HH + 8 }, S("clipPath", { id: id }, f.defs))); var g = S("g", { "clip-path": "url(#" + id + ")" }, ln);
      fill.push(S("path", { d: F.poly([[x0, y]].concat(up, [[x1, y]]), true) }, g)); edge.push(S("path", { d: F.poly(up), fill: "none", "stroke-width": 3, "stroke-linejoin": "round" }, g));
      var z = f.g("z" + i); T(z, x1 + 22, y - 22, r.z, { size: 28, bold: true, fill: C.navy }); T(z, x1 + 22, y + 6, r.zs, { size: 20, fill: C.muted });
    });
    /* the sac is closed on day 2: what would follow without it stays as a dashed line */
    var shut = S("g", null, ln), y = base(0); S("rect", { x: r1(X(2)), y: y - HH - 6, width: r1(x1 - X(2)) + 2, height: HH + 5, fill: C.cream }, shut); var ds = []; for (var j = 0; j <= 80; j++) { var d = 2 + 20 * j / 80; ds.push([X(d), y - ROWS[0].f(d) * HH]); } S("path", { d: F.poly(ds), fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "3 7", "stroke-linecap": "round" }, shut); S("path", { d: "M" + r1(X(2)) + " " + (y - 40) + "V" + y, stroke: C.navy, "stroke-width": 3 }, shut); T(shut, X(2) + 10, y - 34, "closed on day 2", { size: 20, fill: C.navy, bold: true });
    /* the guesses of the room */
    var pg = f.g("pins"), pin = ROWS.map(function (r, i) { var g = S("g", { opacity: 0 }, pg), y = base(i); S("path", { d: "M0 " + (y - 1) + "l-9 -17h18z", fill: C.lav }, g); T(g, 0, y - 24, "you", { size: 20, bold: true, fill: "#7E4F88", anchor: "middle", halo: true }); return g; });
    var ag = f.g("ask"); ROWS.forEach(function (r, i) { var y = base(i), h = S("rect", { x: x0, y: y - 62, width: x1 - x0, height: 74, fill: "transparent" }, ag); h.setAttribute("class", "tf-hit"); f.drag(h, function (x) { if (f.state !== 0) return; guess[r.k] = clamp((x - x0) / (x1 - x0) * 22, 0, 22); place(); }); h.classList.remove("tf-grab"); });
    function place() { pin.forEach(function (g, i) { var v = guess[ROWS[i].k]; A(g, { opacity: v == null ? 0 : 1, transform: "translate(" + r1(X(v || 0)) + ",0)" }); }); }
    /* nimodipine */
    var ng = f.g("nim"), nb = S("rect", { x: r1(X(2)), y: 428, width: 0, height: 24, fill: C.blue }, ng); T(ng, 0, 448, "Nimodipine by mouth", { size: 26, bold: true, fill: C.blue }); T(ng, x1 + 22, 448, "day 2 to 22", { size: 24, bold: true, fill: C.blue });
    /* her events */
    var hg = f.g("her"); ROWS.forEach(function (r, i) { if (!i) return; var y = base(i), x = X(r.pin[0]), top = y - r.f(r.pin[0]) * HH; S("path", { d: "M" + r1(x) + " " + r1(y) + "V" + r1(top - 8), stroke: C.crimd, "stroke-width": 3 }, hg); S("circle", { cx: r1(x), cy: r1(top - 8), r: 8, fill: C.crim, stroke: C.cream, "stroke-width": 2 }, hg); T(hg, x1 + 22, y - 22, "Day " + r.pin[0], { size: 28, bold: true, fill: C.crimd }); T(hg, x1 + 22, y + 6, r.pin[1], { size: 22, fill: C.ink }); }); T(hg, x1 + 22, base(0) - 22, "Day 2", { size: 28, bold: true, fill: C.navy }); T(hg, x1 + 22, base(0) + 6, "coils, no second bleed", { size: 20, fill: C.ink });
    return {
      draw: function (P) { ROWS.forEach(function (r, i) { var u = clamp(P.r - i, 0, 1), now = P.r > i && P.r <= i + 1.001 && f.state <= 5; cl[i].setAttribute("width", r1((x1 - x0 + 4) * u)); fill[i].setAttribute("fill", now ? C.sky : C.g1); fill[i].setAttribute("opacity", now ? .55 : .95); edge[i].setAttribute("stroke", now ? C.blue : C.slate); }); shut.setAttribute("opacity", F.r2(clamp(P.r * 1.6 - .6, 0, 1))); nb.setAttribute("width", r1((X(22) - X(2)) * (P.nim || 0))); },
      step: function () { place(); }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-salt : one sodium, two tanks
   Sodium is a concentration: grains of salt in a volume of water. 128 by too much water (SIADH) or by lost salt and water (salt wasting). Levels are drawn larger than life.
   Her numbers: day 7, 06:00, and the days before (dossiers/thunder.facts.md, sections 4, 6, 7). */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
var TW = 286, X1 = 0, X2 = 356, TOP = 118, BOT = 486, FULL = 236, NG = 44;
F.define("thunder-salt", {
  W: 1456, H: 560,
  aria: "Two tanks of salt water with the same concentration: one too full, one half empty, beside the measurements of day 7",
  steps: [
    { cap: "The sodium in the blood is a concentration: so many grains of salt in so much water. It says nothing about how full the tank is.", show: "tanks norm eq", p: { l1: 1, g1: 1, l2: 1, g2: 1, d1: .3, d2: .3 } },
    { cap: "One way to 128. The body holds on to water, and the same salt is spread thinner. This is SIADH, the usual cause on most wards.", show: "tanks n1 eq", p: { l1: 1.3, d1: 0 }, ms: 1500 },
    { cap: "Another way to 128. The kidneys let salt go, and water follows it. Less salt, and less water: the tank runs low.", show: "tanks n1 n2 eq", p: { l2: .62, g2: .48, d2: 1 }, ms: 1700 },
    { cap: "The laboratory sheet is the same for both. <b>Which tank is Priya?</b> Click on it, and say what you would look at to be sure.", show: "tanks n1 n2 lab", p: {}, ms: 300 },
    { cap: "Go to the bedside. She has lost three kilograms, the pulse is up, the pressure is down, and the blood is thicker. Her tank is running empty.", show: "tanks ~n1 n2 bed pick", p: {}, ms: 300 },
    { cap: "At 06:40 water is restricted to one liter, the right order for the left tank. On the right the level would fall further, in the days when her arteries narrow. It was stopped at 07:05.", show: "tanks n1 n2 less", p: { l1: 1, l2: .42, g2: .42 }, ms: 1900 },
    { cap: "She needs both back: a liter of saline, then 3% saline, salt tablets, and as much fluid as she loses. The sodium rose by 5 in 24 hours. More than 10 in a day would be too fast.", show: "tanks ~n1 n2 more", p: { l2: 1, g2: 1, d2: .3 }, ms: 1900 }
  ],
  build: function (f) {
    var svg = f.svg, P = f.P, rnd = F.rng(5), pick = null, tg = f.g("tanks"), K = [];
    [X1, X2].forEach(function (x, k) {
      var id = F.uid("tk"), d = "M" + (x + 4) + " " + TOP + "V" + (BOT - 26) + "Q" + (x + 4) + " " + BOT + " " + (x + 30) + " " + BOT + "H" + (x + TW - 30) + "Q" + (x + TW - 4) + " " + BOT + " " + (x + TW - 4) + " " + (BOT - 26) + "V" + TOP; S("path", { d: d + "Z" }, S("clipPath", { id: id }, f.defs)); var inn = S("g", { "clip-path": "url(#" + id + ")" }, tg);
      S("rect", { x: x, y: TOP, width: TW, height: BOT - TOP, fill: "#FBFBF9" }, inn); var wt = S("rect", { x: x, width: TW, fill: "#BFDDF0" }, inn), wl = S("path", { stroke: C.sky, "stroke-width": 3, fill: "none" }, inn), gr = [];
      for (var i = 0; i < NG; i++) { var col = i % 9, row = Math.floor(i / 9), g = S("rect", { x: -6.5, y: -6.5, width: 13, height: 13, rx: 1.5, fill: "#fff", stroke: C.slate, "stroke-width": 1.8 }, inn); gr.push({ g: g, u: (col + .5) / 9 + (rnd() - .5) * .07, v: (row + .5) / 5 + (rnd() - .5) * .12, a: Math.round(rnd() * 90), n: (i * 17) % NG }); }
      S("path", { d: d, fill: "none", stroke: C.slate, "stroke-width": 3.4, "stroke-linecap": "round", "stroke-linejoin": "round" }, tg); S("path", { d: "M" + (x + 10) + " " + (BOT - FULL) + "H" + (x + TW - 10), stroke: C.navy, "stroke-width": 1.8, "stroke-dasharray": "7 6" }, tg);
      var hit = S("rect", { x: x, y: TOP, width: TW, height: BOT - TOP, fill: "transparent" }, tg); hit.addEventListener("click", function () { if (f.state !== 3) return; pick = k; f.set({}); }); var ring = S("path", { d: d, fill: "none", stroke: C.lav, "stroke-width": 9, "stroke-opacity": .6, opacity: 0 }, tg); var na = T(tg, x + TW / 2, BOT + 50, "", { size: 40, bold: true, fill: C.navy, anchor: "middle" });
      K.push({ x: x, w: wt, l: wl, gr: gr, hit: hit, ring: ring, na: na });
    });
    /* the kidneys: a drain at the foot of each tank */
    var drain = [X1, X2].map(function (x) { var a = x + TW - 6, y = BOT - 64, g = S("g", null, tg), st = S("path", { d: "M" + (a + 34) + " " + (y + 8) + "V" + (BOT + 4), stroke: "#9CCBE8", "stroke-linecap": "round", fill: "none" }, g), sg = [0, 1, 2].map(function (i) { return S("rect", { x: a + 28, y: y + 14 + i * 18, width: 11, height: 11, rx: 1.5, fill: "#fff", stroke: C.slate, "stroke-width": 1.6, transform: "rotate(" + (18 + i * 31) + " " + (a + 34) + " " + (y + 20 + i * 18) + ")" }, g); }); S("path", { d: "M" + a + " " + y + "H" + (a + 34) + "V" + (y + 10), stroke: C.slate, "stroke-width": 17, fill: "none", "stroke-linejoin": "round" }, g); S("path", { d: "M" + (a - 1) + " " + y + "H" + (a + 34) + "V" + (y + 11), stroke: C.g1, "stroke-width": 11, fill: "none", "stroke-linejoin": "round" }, g); var h = S("path", { d: "M-15 0H15", stroke: C.navy, "stroke-width": 7, "stroke-linecap": "round" }, g); return { st: st, sg: sg, h: h, x: a + 17, y: y }; });
    /* sodium as a fraction */
    var eq = f.g("eq"), eT = T(eq, 740, 176, "", { size: 40, bold: true, fill: C.blue }), eB = T(eq, 740, 248, "", { size: 40, bold: true, fill: C.navy }), eR = T(eq, 1130, 212, "", { size: 64, bold: true, fill: C.navy }), eS = T(eq, 740, 330, "", { size: 26, w: 690, lh: 36 }); S("path", { d: "M740 196H1080", stroke: C.navy, "stroke-width": 4 }, eq); T(eq, 740, 118, "Sodium in the blood", { size: 26, fill: C.muted });
    var nn = f.g("norm"); T(nn, X1, 40, "Her usual level", { size: 26, bold: true, fill: C.navy }); T(nn, X1, 74, "the dashed line in both tanks", { size: 22, fill: C.muted });
    var n1 = f.g("n1"); T(n1, X1, 40, "Too much water", { size: 28, bold: true, fill: C.navy }); T(n1, X1, 74, "SIADH", { size: 24, fill: C.muted }); 
    var n2 = f.g("n2"); T(n2, X2, 40, "Too little of both", { size: 28, bold: true, fill: C.navy }); T(n2, X2, 74, "cerebral salt wasting", { size: 24, fill: C.muted });
    /* the panel on the right */
    var RX = 740, RW = 716;
    function rows(name, head, list, cols) { var g = f.g(name); T(g, RX, 40, head, { size: 28, bold: true, fill: C.navy }); cols.forEach(function (c) { T(g, c[0], 86, c[1], { size: 22, fill: C.muted, anchor: "end" }); }); S("path", { d: "M" + RX + " 102H" + (RX + RW), stroke: C.navy, "stroke-width": 3 }, g); list.forEach(function (r, i) { var y = 142 + i * 54; if (i) S("path", { d: "M" + RX + " " + (y - 34) + "H" + (RX + RW), stroke: C.hair, "stroke-width": 1.5 }, g); T(g, RX, y, r[0], { size: 24 }); cols.forEach(function (c, k) { T(g, c[0], y, r[k + 1], { size: 24, bold: true, fill: k && name === "bed" ? C.crimd : C.navy, anchor: "end" }); }); }); S("path", { d: "M" + RX + " " + (142 + list.length * 54 - 34) + "H" + (RX + RW), stroke: C.navy, "stroke-width": 3 }, g); return g; }
    rows("lab", "Day 7, 06:00: the laboratory", [["Sodium in the blood", "128", "128"], ["Osmolality of the blood", "268, low", "low"], ["Sodium in the urine", "142, high", "high"], ["Osmolality of the urine", "598, high", "high"]], [[RX + 470, "Priya"], [RX + RW, "either tank"]]);
    T(f.g("lab"), RX, 408, "Sodium in mmol/L, osmolality in mOsm/kg. The urine is full of salt in both,\nso the laboratory cannot tell you which tank it is.", { size: 22, fill: C.muted, lh: 30 });
    rows("bed", "The same morning: the bedside", [["Weight", "64.4 kg", "61.3 kg"], ["Pulse", "80", "104"], ["Blood pressure, mm Hg", "134/74", "112/66"], ["Hematocrit", "35.1%", "38.4%"], ["Fluid in, urine out", "3.0, 2.6 L", "3.2, 4.3 L"]], [[RX + 470, "days 3 to 5"], [RX + RW, "day 7"]]);
    var pk = f.g("pick"), pt = T(pk, RX, 456, "", { size: 24, bold: true, fill: C.navy });
    function para(name, head, col, lines) { var g = f.g(name); S("path", { d: "M" + (RX + 2) + " 16V" + (74 + lines.length * 40), stroke: col, "stroke-width": 4 }, g); T(g, RX + 26, 44, head, { size: 34, bold: true, fill: col }); lines.forEach(function (l, i) { T(g, RX + 26, 98 + i * 40, l, { size: 26 }); }); return g; }
    para("less", "Water restriction", C.crimd, ["Left: the level comes down to normal. That is the treatment.", "Right: less water for a tank that is already low."]); var lg = f.g("less"); S("path", { d: "M" + (X2 + TW + 8) + " " + (BOT - FULL * .62) + "V" + (BOT - FULL * .42 - 4), stroke: C.crimd, "stroke-width": 3 }, lg); F.arrow(lg, X2 + TW + 8, BOT - FULL * .62, X2 + TW + 8, BOT - FULL * .42, { color: C.crimd, w: 3, head: 13 });
    para("more", "Salt and water, both back", C.blue, ["07:20  0.9% saline, 1 liter in 2 hours; then match the urine", "09:00  3% saline, 250 mL in 30 minutes, once", "Salt tablets, 2 g three times a day", "Fludrocortisone, so that the kidney keeps more salt"]); T(f.g("more"), RX + 26, 296, "128 → 130 at noon → 133 the next morning", { size: 30, bold: true, fill: C.navy });
    return {
      draw: function (P) { [[P.l1, P.g1], [P.l2, P.g2]].forEach(function (q, k) { var t = K[k], h = FULL * q[0], y = BOT - h, n = Math.round(NG * q[1]); A(t.w, { y: r1(y), height: r1(h) }); t.l.setAttribute("d", "M" + t.x + " " + r1(y) + "H" + (t.x + TW)); t.gr.forEach(function (g) { var on = g.n < n; A(g.g, { transform: "translate(" + r1(t.x + 18 + g.u * (TW - 36)) + "," + r1(y + 16 + g.v * (h - 30)) + ") rotate(" + g.a + ")", opacity: on ? 1 : 0 }); }); F.setT(t.na, Math.round(140 * Math.min(1, q[1] / q[0] / (Math.abs(q[1] / q[0] - 1) < .02 ? 1 : (q[1] / q[0]) / (128 / 140)))) + ""); t.na.setAttribute("fill", Math.abs(q[1] / q[0] - 1) < .02 ? C.navy : C.crimd); var dr = drain[k], q2 = k ? P.d2 : P.d1; A(dr.st, { "stroke-width": r1(3 + 9 * q2), opacity: q2 > .02 ? 1 : 0 }); dr.sg.forEach(function (s) { s.setAttribute("opacity", q2 > .6 ? 1 : 0); }); A(dr.h, { transform: "translate(" + dr.x + "," + dr.y + ") rotate(" + r1(90 * (1 - clamp(q2 * 3, 0, 1))) + ")" }); A(t.ring, { opacity: pick === k && f.state >= 3 ? 1 : 0 }); t.hit.setAttribute("class", f.state === 3 ? "tf-hit" : ""); }); },
      step: function (n) { if (n < 3) pick = null; var e = [["salt", "water", "= 140", "Two people can have the same number, one with a full tank and one with an empty one."], ["the same salt", "more water", "= 128", "The kidneys have shut the drain: a hormone tells them to keep water, although nobody needs it."], ["less salt", "less water", "= 128", "The drain is wide open: the kidneys lose salt, and water goes with it."]][Math.min(n, 2)]; F.setT(eT, e[0]); F.setT(eB, e[1]); F.setT(eR, e[2]); eR.setAttribute("fill", n ? C.crimd : C.navy); F.setT(eS, e[3]); F.setT(pt, pick == null ? "The right tank: salt wasting." : pick === 1 ? "You chose the right tank. Yes: salt wasting." : "You chose the left tank. The scale says the right one: salt wasting."); }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-arm : the arm hangs on the blood pressure
   Day 9, hour by hour: mean pressure on the right, her outstretched arms on the left. Person drawn by engine/rigs.js. Numbers: flowsheet fs-map; day 12: neuro checks and vital signs. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
/* time in hours, mean pressure, height of the left hand (1 = level, 0 = bed), NIHSS */
var PT = [{ t: 5.667, m: 89, y: .62, n: 5, h: "05:40" }, { t: 7.167, m: 112, y: 1, n: 3, h: "07:10" }, { t: 8.083, m: 97, y: 0, n: 8, h: "08:05" }, { t: 8.333, m: 110, y: .9, n: 4, h: "08:20" }, { t: 10.75, m: 108, y: 1, n: 3, h: "10:45" }, { t: 12.4, m: 90, y: 1, n: 2, h: "Day 12" }];
var LINE = [[5.4, 88], [5.667, 89], [6.083, 90], [6.667, 102], [7.167, 112], [7.85, 111], [8.02, 97], [8.09, 97], [8.2, 106], [8.333, 110], [8.8, 109], [9.4, 104], [10.75, 108]];
F.define("thunder-arm", {
  W: 1456, H: 560,
  aria: "A woman sitting up in bed with both arms held out, beside a line of her mean blood pressure through the morning of day 9",
  steps: [
    { cap: "Day 9, 05:40. Her left arm turns in and sinks. She did not greet the nurse who stood on her left. An hour ago all this was normal.", show: "body chart d0", p: { k: 0, u: .06 } },
    { cap: "06:05, before any scan: norepinephrine, to raise the pressure by about 20. At 07:10 the mean pressure is 112, and the arm is up.", show: "body chart d0 d1 goal", p: { k: 1, u: .355 }, ms: 2200, ease: "lin" },
    { cap: "08:05. The infusion line is changed, and the pressure falls for four minutes. <b>What does the arm do?</b>", show: "body chart d0 d1 goal ask", p: {}, ms: 300 },
    { cap: "It falls to the bed, and the leg drifts with it. This is worse than at 05:40, at a <b>higher</b> pressure than then. The artery is still closing.", show: "body chart d0 d1 d2 goal", p: { k: 2, u: .535 }, ms: 1500 },
    { cap: "Four minutes later the pressure is back, and so is the arm. Her brain lives on the pressure we give it. That is a reason to open the artery now.", show: "body chart d0 d1 d2 d3 goal", p: { k: 3, u: .585 }, ms: 1500 },
    { cap: "After the balloon: no drift at 10:45. On day 12 the drug is off, the mean pressure is back at 90, and the arm stays up.", show: "body chart d0 d1 d2 d3 d4 d5 goal", p: { k: 5, u: 1 }, ms: 2200, ease: "lin" }
  ],
  build: function (f) {
    var svg = f.svg, P = f.P, bg = f.g("body"), guess = null, BW = 600, BH = 512, id = F.uid("bc"); S("rect", { x: 0, y: 0, width: BW, height: BH }, S("clipPath", { id: id }, f.defs)); var win = S("g", { "clip-path": "url(#" + id + ")" }, bg), RK = window.RigKit, man = null, cur = PT[0].y, lp = null;
    if (RK && RK.Man) man = RK.Man(win, RK.PEOPLE.thunder, { cloth: "gown", az: 0, S: 5.7, x: BW / 2, y: BH + 322, el: 10, z0: -30 });
    T(bg, 0, 30, "R", { size: 26, bold: true, fill: C.navy }); T(bg, BW - 4, 30, "L", { size: 26, bold: true, fill: C.navy, anchor: "end" });
    var hour = T(bg, 0, BH + 34, "", { size: 34, bold: true, fill: C.navy }), nih = T(bg, BW - 4, BH + 34, "", { size: 26, fill: C.ink, anchor: "end" });
    function arm(y, p) { return { f: lerp(16, 80, y), a: lerp(24, 40, y), r: 6, e: 3 + (1 - y) * 22, p: lerp(4, 96, p), w: (1 - y) * 10, g: .04 + .4 * (1 - y) }; }
    function pose(y) { if (!man) return; var pr = clamp((1 - y) * 2.2, 0, 1), c = f.state >= 0 ? 1 : 0; man.set(RK.posed({ root: [0, 56.5, -36], tr: [0, 3, 0], up: 5, legR: { ik: [-11, 6.9, -1], r: 7 }, legL: { ik: [11, 6.9, -1], r: 7 }, armR: arm(1, 0), armL: arm(y, pr) }), { R: { c: c * .9 }, L: { c: c * .9 } }); }
    /* ---- the line ---- */
    var x0 = 700, x1 = 1330, XD = 1420, yT = 60, yB = 440, X = function (t) { return x0 + (t - 5.4) / (11 - 5.4) * (x1 - x0); }, Y = function (m) { return yB - (m - 80) / 40 * (yB - yT); };
    var gg = f.g("goal"); S("rect", { x: x0, y: r1(Y(115)), width: x1 - x0, height: r1(Y(105) - Y(115)), fill: C.band }, gg); T(gg, x1 - 10, Y(115) - 10, "goal: 105 to 115", { size: 22, fill: C.muted, anchor: "end" });
    var ch = f.g("chart"); T(ch, x0 - 62, 26, "Mean arterial pressure, mm Hg", { size: 26, bold: true, fill: C.navy }); [80, 90, 100, 110, 120].forEach(function (m) { S("path", { d: "M" + x0 + " " + r1(Y(m)) + "H" + x1, stroke: m === 80 ? C.ink : C.hair, "stroke-width": m === 80 ? 2 : 1.5, "stroke-dasharray": m === 80 ? null : "2 7", "stroke-linecap": "round" }, ch); T(ch, x0 - 14, Y(m) + 8, String(m), { size: 22, fill: C.muted, anchor: "end" }); });
    [[6, "06:00"], [7, "07:00"], [8, "08:00"], [9, "09:00"], [10, "10:00"], [11, "11:00"]].forEach(function (q) { S("path", { d: "M" + r1(X(q[0])) + " " + yB + "v8", stroke: C.ink, "stroke-width": 2 }, ch); T(ch, X(q[0]), yB + 34, q[1], { size: 20, fill: C.muted, anchor: "middle" }); });
    S("path", { d: "M" + r1(X(8.833)) + " " + (yB + 58) + "H" + r1(X(10.25)), stroke: C.navy, "stroke-width": 9 }, f.g("d4")); T(f.g("d4"), X(9.54), yB + 92, "in the angiography suite", { size: 22, fill: C.navy, anchor: "middle" });
    var pl = S("path", { fill: "none", stroke: C.navy, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, ch), tr = null; var pts = LINE.map(function (q) { return [X(q[0]), Y(q[1])]; }); tr = new F.Track(F.dense(pts, 10, false));
    PT.forEach(function (q, i) { var g = f.g("d" + i), x = i === 5 ? XD : X(q.t), y = Y(q.m), bad = i === 2; if (i === 5) { S("path", { d: "M" + (XD - 42) + " " + yB + "H" + (XD + 26), stroke: C.ink, "stroke-width": 2 }, g); T(g, XD, yB + 34, "day 12", { size: 20, fill: C.muted, anchor: "middle" }); } S("circle", { cx: r1(x), cy: r1(y), r: bad ? 12 : 9, fill: bad ? C.crim : C.navy, stroke: C.cream, "stroke-width": 2.5 }, g); var dy = [44, -22, 48, -22, 44, 44][i], an = i === 3 ? "start" : "middle", dx = i === 3 ? 14 : i === 0 ? 16 : 0; T(g, x + dx, y + dy, String(q.m), { size: 28, bold: true, fill: bad ? C.crimd : C.navy, anchor: an, halo: true }); });
    [["n", "Nothing: she is better now"], ["d", "It sinks a little"], ["f", "It falls to the bed"]].forEach(function (b, i) { f.btn({ layer: "ask", x: 1034, y: 236 + i * 64, text: b[1], size: 26, pressed: function () { return guess === b[0]; }, on: function () { guess = b[0]; } }); }); f.g("ask");
    function aim() { var k = clamp(P.k, 0, 5), a = PT[Math.floor(k)], b = PT[Math.ceil(k)]; return f.state === 5 ? 1 : f.state === 1 ? lerp(PT[0].y, 1, clamp((P.u - .06) / .295, 0, 1)) : lerp(a.y, b.y, k - Math.floor(k)); }
    return {
      draw: function (P) { pl.setAttribute("d", F.poly(tr.cut(0, Math.max(1, tr.len * clamp(P.u, 0, 1))))); pose(aim()); },
      step: function (n) { if (n < 2) guess = null; var q = PT[[0, 1, 1, 2, 3, 5][n]]; F.setT(hour, n === 2 ? "08:04" : q.h); F.setT(nih, "stroke scale " + q.n); nih.setAttribute("fill", n === 3 ? C.crimd : C.ink); }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-family : who should have a scan?
   Family tree (square = man, circle = woman). The room marks people first; then the paper about the mother arrives and the count of affected first-degree relatives decides.
   Bor 2008 (odds), Hoh 2023 and Bor 2010 (who, how often), Brown 2008 (yield). */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
var R = 40, PPL = {
  dad: { x: 330, y: 86, m: 1, n: "Father, 78", a: "Chennai", c: 1, side: "l" }, mom: { x: 530, y: 86, n: "Mother", a: "died at 52", dead: 1, side: "r" },
  vik: { x: 116, y: 288, m: 1, n: "Vikram, 50", c: 2 }, priya: { x: 430, y: 288, n: "Priya, 46" }, anand: { x: 606, y: 288, m: 1, n: "Anand, 48", c: 0 }, div: { x: 800, y: 288, n: "Divya, 43", c: 2 },
  ani: { x: 436, y: 466, n: "Anika, 16", c: 1 }, roh: { x: 600, y: 466, m: 1, n: "Rohan, 13", c: 1 }
};
F.define("thunder-family", {
  W: 1456, H: 566,
  aria: "A family tree over three generations with the patient in the middle",
  steps: [
    { cap: "Priya’s family. Her mother died at 52, within hours, of “a brain bleed”. No paper at hand says what kind. <b>Who should have a scan of the brain arteries?</b> Click everyone you would scan.", show: "tree ask", p: { mom: 0, odds: 0 } },
    { cap: "In June the hospital paper from Chennai arrives: “Subarachnoid haemorrhage, CT brain, died day 1.” The mother had the same illness. Now count, for each person, the parents, brothers, sisters and children who had it.", show: "tree paper", p: { mom: 1 }, ms: 900 },
    { cap: "Her brother and sister have two: mother and Priya. Her children have one, and so has her father. Her husband is not related by blood.", show: "tree count paper", p: {}, ms: 300 },
    { cap: "One affected relative doubles the odds of a bleed. Two raise them about fifty times; the interval is wide, because such families are rare [@Bor2008].", show: "tree count odds", p: { odds: 1 }, ms: 1500 },
    { cap: "So Divya and Vikram are offered an MR angiogram, and again every 5 to 7 years [@Hoh2023]. Anika and Rohan are not: no cigarettes, and their blood pressure checked as adults.", show: "tree ~count scan plan", p: {}, ms: 300 }
  ],
  build: function (f) {
    var svg = f.svg, tr = f.g("tree"), sel = {}, ring = {}, k; 
    function L(d) { S("path", { d: d, stroke: C.slate, "stroke-width": 2.6, fill: "none", "stroke-linejoin": "round" }, tr); }
    L("M330 86H530M430 86V190M116 190H800M116 190V248M430 190V248M800 190V248M430 288H606M518 288V388M436 388H600M436 388V426M600 388V426");
    Object.keys(PPL).forEach(function (k) {
      var p = PPL[k], g = S("g", { transform: "translate(" + p.x + "," + p.y + ")" }, tr), sh = function (at) { return p.m ? S("rect", Object.assign({ x: -R + 3, y: -R + 3, width: 2 * R - 6, height: 2 * R - 6 }, at), g) : S("circle", Object.assign({ r: R }, at), g); };
      ring[k] = p.m ? S("rect", { x: -R - 9, y: -R - 9, width: 2 * R + 18, height: 2 * R + 18, rx: 3, fill: "none", stroke: C.lav, "stroke-width": 7, opacity: 0 }, g) : S("circle", { r: R + 11, fill: "none", stroke: C.lav, "stroke-width": 7, opacity: 0 }, g);
      sh({ fill: "#FBFBF9", stroke: C.slate, "stroke-width": 3 }); if (k === "priya") sh({ fill: C.crim, stroke: C.crimd, "stroke-width": 3 }); if (k === "mom") { p.fill = sh({ fill: C.crim, stroke: C.crimd, "stroke-width": 3, opacity: 0 }); p.q = T(g, 0, 14, "?", { size: 40, bold: true, fill: C.crimd, anchor: "middle" }); S("path", { d: "M-52 52L52 -52", stroke: C.ink, "stroke-width": 3 }, g); }
      if (p.side) { T(g, p.side === "l" ? -58 : 66, -2, p.n, { size: 26, bold: true, fill: C.navy, anchor: p.side === "l" ? "end" : "start" }); T(g, p.side === "l" ? -58 : 66, 28, p.a, { size: 22, fill: C.muted, anchor: p.side === "l" ? "end" : "start" }); } else { T(g, 0, R + 30, p.n, { size: 26, bold: true, fill: C.navy, anchor: "middle", halo: true }); }
      if (k !== "mom" && k !== "priya") { var h = S("rect", { x: -R - 12, y: -R - 12, width: 2 * R + 24, height: 2 * R + 24, fill: "transparent" }, g); h.setAttribute("class", "tf-hit"); h.addEventListener("click", function () { if (f.state > 0) return; sel[k] = !sel[k]; paint(); }); }
      if (p.c != null) { var cg = f.g("count"); T(cg, p.x, p.y + 15, String(p.c), { size: 44, bold: true, fill: p.c === 2 ? C.crimd : p.c ? C.navy : C.g3, anchor: "middle" }); }
      if (k === "vik" || k === "div") { var sg = f.g("scan"); S("path", { d: "M" + (p.x + R + 14) + " " + (p.y + 3) + "l13 14l25 -30", stroke: C.blue, "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, sg); }
    });
    /* on the right */
    var RX = 1000, RW = 456, ag = f.g("ask"); T(ag, RX, 40, "Square: man. Circle: woman.", { size: 24, fill: C.muted }); T(ag, RX, 74, "Crimson: had a bleed.", { size: 24, fill: C.muted }); T(ag, RX, 108, "Line across: has died.", { size: 24, fill: C.muted }); var cnt = T(ag, RX, 190, "", { size: 28, bold: true, fill: C.navy, w: RW });
    var pp = f.g("paper"); S("path", { d: "M" + (RX + 2) + " 30V196", stroke: C.crim, "stroke-width": 4 }, pp); T(pp, RX + 26, 62, "“Subarachnoid\nhaemorrhage, CT brain,\ndied day 1.”", { size: 32, bold: true, fill: C.navy, lh: 44 }); T(pp, RX + 26, 190, "Hospital record, Chennai", { size: 22, fill: C.muted });
    var og = f.g("odds"), X = function (v) { return RX + 6 + Math.log10(v) / 3.2 * (RW - 16); }, oy = 330; T(og, RX, 40, "Odds of a bleed, against people", { size: 26, bold: true, fill: C.navy }); T(og, RX, 74, "without an affected relative", { size: 26, bold: true, fill: C.navy });
    [1, 10, 100, 1000].forEach(function (v) { S("path", { d: "M" + r1(X(v)) + " 104V" + oy, stroke: v === 1 ? C.ink : C.hair, "stroke-width": v === 1 ? 2 : 1.5, "stroke-dasharray": v === 1 ? null : "2 7", "stroke-linecap": "round" }, og); T(og, X(v), oy + 32, v === 1000 ? "1,000" : String(v), { size: 22, fill: C.muted, anchor: v === 1 ? "start" : "middle" }); });
    var od = [["One relative", 2.15, 1.77, 2.59, 158, C.navy, "2.15 (1.77 to 2.59)"], ["Two relatives", 51, 8.56, 1117, 262, C.crim, "51.0 (8.56 to 1,117)"]].map(function (q) { T(og, X(1) + 14, q[4] - 24, q[0], { size: 24, bold: true, fill: q[5] === C.crim ? C.crimd : C.navy, halo: true }); var l = S("path", { stroke: q[5], "stroke-width": 4, fill: "none" }, og), c = S("circle", { r: 10, cy: q[4], fill: q[5] }, og); T(og, RX + RW, q[4] + 38, q[6], { size: 22, anchor: "end", halo: true }); return { q: q, l: l, c: c }; });
    T(og, RX, 412, "Odds ratio with 95% interval, log scale: 5,282 people with a bleed, 26,402 without.", { size: 20, fill: C.muted, w: RW, lh: 27 });
    var pl = f.g("plan"); T(pl, RX, 40, "When they are scanned", { size: 26, bold: true, fill: C.navy }); [["Divya, 43", "normal; again in 5 to 7 years"], ["Vikram, 50", "appointment made"], ["Anika, Rohan", "no scan"]].forEach(function (q, i) { var y = 98 + i * 54; S("path", { d: "M" + RX + " " + (y - 36) + "H" + (RX + RW), stroke: i ? C.hair : C.navy, "stroke-width": i ? 1.5 : 3 }, pl); T(pl, RX, y, q[0], { size: 24, bold: true }); T(pl, RX + RW, y, q[1], { size: 22, anchor: "end" }); });
    S("path", { d: "M" + RX + " 224H" + (RX + RW), stroke: C.navy, "stroke-width": 3 }, pl); T(pl, RX, 292, "58 of 303", { size: 44, bold: true, fill: C.navy }); T(pl, RX, 334, "relatives had an aneurysm on their first scan. All were over 30, and smoked or had high blood pressure.", { size: 24, w: RW, lh: 32 }); var bref = T(pl, RX, 462, "Familial Intracranial Aneurysm study, 2008", { size: 20, fill: C.muted });
    function paint() { var n = 0; Object.keys(ring).forEach(function (k) { var on = !!sel[k]; if (on) n++; ring[k].setAttribute("opacity", on ? 1 : 0); }); F.setT(cnt, n ? n + (n === 1 ? " person marked" : " people marked") : "Nobody marked yet"); }
    return { draw: function (P) { PPL.mom.fill.setAttribute("opacity", F.r2(P.mom)); PPL.mom.q.setAttribute("opacity", F.r2(1 - P.mom)); od.forEach(function (o) { var q = o.q, u = P.odds, m = X(Math.pow(q[1], u)), a = lerp(m, X(q[2]), u), b = lerp(m, X(q[3]), u); o.l.setAttribute("d", "M" + r1(a) + " " + q[4] + "H" + r1(b) + "M" + r1(a) + " " + (q[4] - 9) + "v18M" + r1(b) + " " + (q[4] - 9) + "v18"); o.c.setAttribute("cx", r1(m)); }); }, step: function () { paint(); } };
  }
});
})();
