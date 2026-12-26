/* Animated figures of the cord case (kinds "cord-…"). Built by work/cord/fig/build.sh from work/cord/fig/src; how to use them: work/cord/FIGURES.md.
   The patient's RIGHT is on the LEFT of every picture. */
/* ------------------------------------------------------------ shared by the figures of this file
   CordFig.define(kind, spec) registers one figure. spec.build(ctx) draws it once and returns { step(n, anim), destroy() };
   step(n) sets the whole state of the figure from n alone, so that jumping and going back work. */
(function () {
"use strict";
if (window.CordFig) return;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif", seq = 0;
var C = { crim: "#B81D24", crimd: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", muted: "#525C68", hair: "#C8C2B4", cream: "#F5F2EB", band: "#ECE8DD", white: "#FFFFFF" };
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, lerp = function (a, b, t) { return a + (b - a) * t; }, r1 = function (n) { return Math.round(n * 10) / 10; };
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, t) { var x = hex(a), y = hex(b); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], t)).toString(16)).slice(-2); }).join(""); }
function uid(p) { seq += 1; return "cf-" + (p || "id") + "-" + seq + "-" + Math.random().toString(36).slice(2, 7); }
function S(tag, at, parent) { var e = document.createElementNS(NS, tag); if (at) for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
function H(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function still() { return !!((window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || (window.CONSULT && window.CONSULT.reduced && window.CONSULT.reduced())); }
/* citations: numbered by the app when the slide cites the paper too, otherwise left out */
function cite(s) { return String(s == null ? "" : s).replace(/\s*\[@([^\]]+)\]/g, function (m) { if (!(window.CONSULT && window.CONSULT.H)) return ""; var h = window.CONSULT.H(m.trim()); return /class="ref missing"/.test(h) || h.indexOf("[@") >= 0 ? "" : h; }); }

/* width of a text in design px, and lines that fit a width */
var cv = null;
function textW(s, size, bold) { if (!cv) cv = document.createElement("canvas").getContext("2d"); cv.font = (bold ? "700 " : "400 ") + size + "px Arial, Helvetica, sans-serif"; return cv.measureText(s).width; }
function wrap(s, w, size, bold) { var out = [], line = ""; String(s).split(/\s+/).forEach(function (word) { var t = line ? line + " " + word : word; if (line && textW(t, size, bold) > w) { out.push(line); line = word; } else line = t; }); if (line) out.push(line); return out; }
/* text; s = a string, "\n" for a new line, or a list of lines. o: size, bold, fill, anchor, w (wrap), lh, halo, italic, tab */
function T(parent, x, y, s, o) {
  o = o || {}; var size = o.size || 22, lh = o.lh || size * 1.22, lines = Array.isArray(s) ? s : String(s).split("\n"); if (o.w) lines = lines.reduce(function (a, l) { return a.concat(wrap(l, o.w, size, o.bold)); }, []);
  var t = S("text", { x: r1(x), y: r1(y), "font-family": FONT, "font-size": size, "font-weight": o.bold ? 700 : 400, fill: o.fill || C.ink, "text-anchor": o.anchor || "start", "font-style": o.italic ? "italic" : null, style: o.tab ? "font-variant-numeric:tabular-nums" : null }, parent);
  if (o.halo) { t.setAttribute("stroke", o.halo === true ? C.cream : o.halo); t.setAttribute("stroke-width", o.hw || 6); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); }
  setText(t, lines, lh); t.__lh = lh; return t;
}
function setText(t, lines, lh) { lines = Array.isArray(lines) ? lines : String(lines).split("\n"); lh = lh || t.__lh || 26; if (lines.length === 1) { t.textContent = lines[0]; return; } t.textContent = ""; lines.forEach(function (l, i) { var s = S("tspan", { x: t.getAttribute("x"), dy: i ? r1(lh) : 0 }, t); s.textContent = l; }); }
/* a label: bold name, quiet second line, hairline to the thing it names */
function label(parent, x, y, name, sub, o) {
  o = o || {}; var g = S("g", null, parent), sz = o.size || 22, w = o.w, an = o.anchor || "start";
  if (o.to) S("line", { x1: r1(o.from ? o.from[0] : x + (an === "end" ? 10 : an === "middle" ? 0 : -10)), y1: r1(o.from ? o.from[1] : y - sz * .33), x2: r1(o.to[0]), y2: r1(o.to[1]), stroke: o.line || C.muted, "stroke-width": 1.5 }, g);
  var a = w ? wrap(name, w, sz, true) : String(name).split("\n"); T(g, x, y, a, { size: sz, bold: true, fill: o.fill || C.navy, anchor: an, halo: o.halo });
  if (sub) T(g, x, y + a.length * sz * 1.22 - (o.tight ? 2 : 0), sub, { size: o.ssize || 20, fill: o.sfill || C.muted, anchor: an, w: w, halo: o.halo });
  return g;
}
/* smooth path through points (Catmull-Rom), polyline, and a point list along a path */
function spline(p, closed) { var n = p.length, d = "M" + r1(p[0][0]) + " " + r1(p[0][1]), i, m = closed ? n : n - 1; for (i = 0; i < m; i++) { var a = p[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], e = p[closed ? (i + 2) % n : Math.min(n - 1, i + 2)]; d += "C" + r1(b[0] + (c[0] - a[0]) / 6) + " " + r1(b[1] + (c[1] - a[1]) / 6) + " " + r1(c[0] - (e[0] - b[0]) / 6) + " " + r1(c[1] - (e[1] - b[1]) / 6) + " " + r1(c[0]) + " " + r1(c[1]); } return d + (closed ? "Z" : ""); }
function poly(p, closed) { return "M" + p.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join("L") + (closed ? "Z" : ""); }
/* length-parametrized polyline */
function Track(p) { var l = [0], i; for (i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.p = p; this.l = l; this.len = l[l.length - 1]; }
Track.prototype.at = function (s) { var p = this.p, l = this.l; s = clamp(s, 0, this.len); var a = 0, b = l.length - 1; while (b - a > 1) { var m = (a + b) >> 1; if (l[m] <= s) a = m; else b = m; } var t = (s - l[a]) / ((l[b] - l[a]) || 1); return [lerp(p[a][0], p[b][0], t), lerp(p[a][1], p[b][1], t)]; };
function arrow(parent, x1, y1, x2, y2, o) { o = o || {}; var g = S("g", o.g || null, parent), a = Math.atan2(y2 - y1, x2 - x1), h = o.head || 9, c = o.color || C.ink; S("path", { d: "M" + r1(x1) + " " + r1(y1) + "L" + r1(x2 - Math.cos(a) * h * .6) + " " + r1(y2 - Math.sin(a) * h * .6), stroke: c, "stroke-width": o.w || 2, fill: "none", "stroke-linecap": "round" }, g); S("path", { d: poly([[x2, y2], [x2 - Math.cos(a - .42) * h, y2 - Math.sin(a - .42) * h], [x2 - Math.cos(a + .42) * h, y2 - Math.sin(a + .42) * h]], true), fill: c }, g); return g; }

var EASE = { out: function (t) { return 1 - Math.pow(1 - t, 3); }, io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, lin: function (t) { return t; } };
/* everything that moves. tween and after are cancelled by the next step; loops run until destroy or until the figure leaves the page */
function Mover(el) { this.el = el; this.tw = []; this.lp = []; this.tm = []; this.on = false; this.last = 0; this.still = still(); var me = this; this.f = function (now) { me.frame(now); }; }
Mover.prototype = {
  kick: function () { if (!this.on && !this.dead) { this.on = true; this.last = 0; requestAnimationFrame(this.f); } },
  frame: function (now) {
    if (this.dead) return; if (!this.el.isConnected) { this.on = false; this.tw = []; return; }
    var dt = this.last ? Math.min(64, now - this.last) : 16, me = this; this.last = now;
    this.tw.slice().forEach(function (w) { if (w.off) return; if (w.t0 == null) w.t0 = now; var k = (now - w.t0 - w.delay) / w.ms; if (k < 0) return; if (k >= 1) { w.off = true; w.fn(1); if (w.done) w.done(); } else w.fn(w.ease(k)); });
    this.tw = this.tw.filter(function (w) { return !w.off; }); this.lp.forEach(function (l) { if (!l.off) l.fn(dt, now); }); this.lp = this.lp.filter(function (l) { return !l.off; });
    if (this.tw.length || this.lp.length) requestAnimationFrame(this.f); else this.on = false;
  },
  tween: function (ms, fn, o) { o = o || {}; if (this.still || ms <= 0) { fn(1); if (o.done) o.done(); return { off: true }; } var w = { ms: ms, fn: fn, delay: o.delay || 0, ease: EASE[o.ease || "io"], done: o.done, t0: null }; this.tw.push(w); this.kick(); return w; },
  after: function (ms, fn) { if (this.still) { fn(); return; } this.tm.push(setTimeout(fn, ms)); },
  loop: function (fn) { if (this.still) return { off: true }; var l = { fn: fn }; this.lp.push(l); this.kick(); return l; },
  clear: function () { this.tw.forEach(function (w) { w.off = true; }); this.tw = []; this.tm.forEach(clearTimeout); this.tm = []; },
  destroy: function () { this.clear(); this.lp = []; this.dead = true; }
};

function css() {
  if (document.getElementById("cf-css")) return; var s = document.createElement("style"); s.id = "cf-css";
  s.textContent = [
    ".cf{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);position:relative}", ".cf-fig{position:relative;container-type:inline-size}", ".cf svg{display:block;width:100%;height:auto;overflow:visible}", ".cf button.cf-on{position:absolute;white-space:nowrap;line-height:1.2;padding:.32em .6em}", ".cf button.cf-on.wrap{white-space:normal;text-align:left}", ".cf button.hid{visibility:hidden}", ".cf svg text{user-select:none;-webkit-user-select:none}",
    ".cf-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.45em}", ".cf .cf-cap{margin:0;font-size:1.09em;line-height:1.34;min-height:2.68em;max-width:58em}", ".cf .cf-cap sup{font-size:.6em}",
    ".cf-ctl{display:flex;gap:.3em .35em;flex-wrap:wrap;align-items:center;margin:.35em 0 .1em}", ".cf-ctl .cf-lab{font-size:.86em;color:var(--nv-muted,#525C68);margin:0 .25em 0 .9em}", ".cf-ctl .cf-lab:first-child{margin-left:0}",
    ".cf button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.86em;line-height:1.2;padding:.36em .68em;border-radius:2px;cursor:pointer;white-space:nowrap}", ".cf button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}", ".cf button:disabled{color:var(--nv-g3,#8A99A8);cursor:default}", ".cf button:focus-visible,.cf [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}",
    ".cf-btns{display:flex;gap:.25em;flex:0 0 auto}", ".cf-g{transition:opacity .5s cubic-bezier(.22,1,.36,1)}", ".cf-g.dim{opacity:.4}", ".cf-g.off{opacity:0;pointer-events:none}", ".cf-grab{cursor:grab}", ".cf-grab:active{cursor:grabbing}", ".cf-hit{cursor:pointer}",
    "@media (prefers-reduced-motion: reduce){.cf-g{transition:none}}"
  ].join("\n"); document.head.appendChild(s);
}

var DEFS = {};
function define(kind, spec) { DEFS[kind] = spec; }
function mount(el, kind) {
  var spec = DEFS[kind], o = {}; try { o = JSON.parse(el.getAttribute("data-opts") || "{}"); } catch (e) { console.warn(kind + ": data-opts is not valid JSON"); }
  css(); el.innerHTML = ""; var root = H("div", "cf", el), cw = o.w || el.clientWidth || 1456, narrow = cw < 1120, size = (spec.size && spec.size(o)) || (narrow && spec.narrow) || spec, W = size.W, Hh = size.H, move = new Mover(root), cur = -1, dead = false;
  var fg = H("div", "cf-fig", root), svg = S("svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": o.aria || spec.aria, "font-family": FONT }, fg), defs = S("defs", null, svg);
  var ctl = H("div", "cf-ctl", root); ctl.style.display = "none"; var row = H("div", "cf-row", root), cap = H("p", "cf-cap", row), btns = null;
  var ctx = { el: el, root: root, svg: svg, defs: defs, W: W, H: Hh, narrow: narrow, o: o, move: move, uid: uid, ctl: ctl, emit: function (type, d) { el.dispatchEvent(new CustomEvent("cordfig", { bubbles: true, detail: Object.assign({ kind: kind, type: type }, d) })); },
    cap: function (s) { cap.innerHTML = cite(s); }, controls: function (list) { return controls(ctl, list); },
    /* a real button on the drawing, at x, y in design px (o.anchor: start, middle, end); it scales with the picture */
    button: function (x, y, text, fn, o) { o = o || {}; var b = H("button", "cf-on" + (o.cls ? " " + o.cls : ""), fg, text); b.type = "button"; b.style.left = x / W * 100 + "%"; b.style.top = y / Hh * 100 + "%"; b.style.fontSize = "calc(100cqw * " + (o.size || 20) / W + ")"; b.style.transform = "translate(" + (o.anchor === "middle" ? "-50%" : o.anchor === "end" ? "-100%" : "0") + ",-50%)"; if (o.w) b.style.width = o.w / W * 100 + "%"; if (o.label) b.setAttribute("aria-label", o.label); b.addEventListener("click", fn); return b; }, g: function (parent, at) { return S("g", Object.assign({ "class": "cf-g" }, at), parent || svg); }, clip: function (d) { var id = uid("c"); S("path", { d: d }, S("clipPath", { id: id }, defs)); return "url(#" + id + ")"; }, step: function () { return cur; } };
  /* data-opts "from" and "to" cut a part out of the story (state numbers of the figure, from 0) */
  if (o.caption === false) row.style.display = "none"; if (o.fit && !narrow) { root.style.maxWidth = W * Math.min(1, (o.fit - (o.caption === false ? 0 : 84)) / Hh) + "px"; } /* fit: height in px that the slide leaves for the figure */ if (spec.capLines) cap.style.minHeight = 1.34 * spec.capLines + "em";
  var fig = spec.build(ctx), all = typeof spec.steps === "function" ? spec.steps(o) : spec.steps, from = clamp(o.from || 0, 0, all), n = clamp(o.to == null ? all : o.to, from, all) - from;
  var api = { steps: n, setStep: function (k) { if (dead) return; k = clamp(Math.round(+k || 0), 0, n); var anim = k === cur + 1 && cur >= 0; move.clear(); cur = k; fig.step(k + from, anim); if (btns) btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === k)); }); }, getStep: function () { return cur; }, destroy: function () { dead = true; move.destroy(); if (fig.destroy) fig.destroy(); root.remove(); if (el.__api === api) el.__api = null; } };
  if (o.stepButtons !== false && o.caption !== false && n) { var bx = H("div", "cf-btns step-ctl", row); btns = []; for (var i = 0; i <= n; i++) (function (i) { var b = H("button", "", bx, String(i + 1)); b.type = "button"; b.setAttribute("aria-label", "Step " + (i + 1)); b.addEventListener("click", function () { api.setStep(i); }); btns.push(b); })(i); }
  ctx.api = api; el.__api = api; api.setStep(o.step || 0); return api;
}
/* rows of buttons: { label, items: [[value, text]], get(), set(v) }; returns a function that repaints them */
function controls(host, list) {
  host.style.display = ""; host.innerHTML = ""; var all = [];
  list.forEach(function (c) { if (c.label) H("span", "cf-lab", host, c.label); c.items.forEach(function (it) { var b = H("button", "", host, it[1]); b.type = "button"; b.addEventListener("click", function () { c.set(it[0]); paint(); }); all.push([b, c, it[0]]); }); });
  function paint() { all.forEach(function (a) { if (a[1].get) a[0].setAttribute("aria-pressed", String(a[1].get() === a[2])); if (a[1].off) a[0].disabled = !!a[1].off(a[2]); }); } paint(); return paint;
}
/* drag along x (or freely): fn(x, y, phase) in design px */
function drag(svg, target, fn) {
  function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return p; }
  function down(e) { if (e.button) return; e.preventDefault(); var p = pt(e); try { target.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ } fn(p.x, p.y, "start"); function mv(q) { var a = pt(q); fn(a.x, a.y, "move"); } function up(q) { target.removeEventListener("pointermove", mv); target.removeEventListener("pointerup", up); target.removeEventListener("pointercancel", up); var a = pt(q); fn(a.x, a.y, "end"); } target.addEventListener("pointermove", mv); target.addEventListener("pointerup", up); target.addEventListener("pointercancel", up); }
  target.addEventListener("pointerdown", down); target.style.touchAction = "none";
}
/* soft matte shading: a few wide, faint strokes along the edge, clipped to the shape */
function shade(defs, parent, d, color, w, op, n) { var id = uid("sh"), g; S("path", { d: d }, S("clipPath", { id: id }, defs)); g = S("g", { "clip-path": "url(#" + id + ")", "pointer-events": "none" }, parent); n = n || 4; for (var i = 0; i < n; i++) S("path", { d: d, fill: "none", stroke: color || C.slate, "stroke-width": w * 2 * (n - i) / n, "stroke-opacity": op || .07, "stroke-linejoin": "round" }, g); return g; }
/* a mask that fades a group in between two points */
function fade(defs, x1, y1, x2, y2, box) { var m = uid("m"), g = uid("g"), lg = S("linearGradient", { id: g, gradientUnits: "userSpaceOnUse", x1: x1, y1: y1, x2: x2, y2: y2 }, defs); S("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": 0 }, lg); S("stop", { offset: 1, "stop-color": "#fff", "stop-opacity": 1 }, lg); var mk = S("mask", { id: m, maskUnits: "userSpaceOnUse", x: box[0], y: box[1], width: box[2], height: box[3] }, defs); S("rect", { x: box[0], y: box[1], width: box[2], height: box[3], fill: "url(#" + g + ")" }, mk); return "url(#" + m + ")"; }
/* smooth value from a table of [x, y] (monotone cubic) */
function table(p) { var n = p.length, d = [], m = [], i; for (i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0])); m[0] = d[0]; m[n - 1] = d[n - 2]; for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]); return function (x) { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; var k = 0; while (x > p[k + 1][0]) k++; var h = p[k + 1][0] - p[k][0], t = (x - p[k][0]) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * p[k][1] + (b - 2 * a + t) * h * m[k] + (-2 * b + 3 * a) * p[k + 1][1] + (b - a) * h * m[k + 1]; }; }
window.CordFig = { shade: shade, fade: fade, table: table, C: C, S: S, H: H, T: T, setText: setText, label: label, textW: textW, wrap: wrap, mix: mix, clamp: clamp, lerp: lerp, r1: r1, uid: uid, spline: spline, poly: poly, Track: Track, arrow: arrow, EASE: EASE, still: still, cite: cite, define: define, drag: drag, defs: DEFS };
(window.WIDGETS = window.WIDGETS || []).push(function mountCord(root) { root.querySelectorAll('[data-anim^="cord-"]').forEach(function (el) { var k = el.getAttribute("data-anim"); if (!el.__api && DEFS[k]) { try { mount(el, k); } catch (e) { console.error(k + ": " + (e && e.stack || e)); } } }); });
})();
/* ============================================================ cord-tempo
   Time writes the diagnosis. Seven causes on one log axis (first symptom to worst point), and his own history: where you start the clock decides which hill he stands on.
   Shares: Barreras 2018 (457 patients sent as "transverse myelitis"): infarct 89% under 6 h, inflammation 55% in 2 to 21 days, vessels 83%, spondylosis 86%, other causes 61% over 21 days.
   The hills are lognormal curves with the same area, fitted to these shares; vessels to the registry (median 9 months, IQR 4 to 18, El-Hajj 2026) with the 17% faster ones as a shoulder. Bleeding, tumor, deficiency: teaching estimates. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, clamp = F.clamp, lerp = F.lerp;
var MIN = 60, HR = 3600, DAY = 86400, MO = 30.44 * DAY, YR = 365.25 * DAY, L10 = function (x) { return Math.log(x) / Math.LN10; }, TOP = L10(5 * YR);
var ROWS = [
  { k: "inf", n: "Infarct", s: "artery closes", h: [[1, .95 * HR, .65]], win: [0, 6 * HR], t: "89% at their worst within 6 hours", side: 1, st: 1 },
  { k: "hem", n: "Bleeding", s: "in the cord", h: [[1, .5 * HR, .7]], t: "minutes to hours", side: 1, st: 1 },
  { k: "myel", n: "Inflammation", s: "myelitis", h: [[1, 5 * DAY, .66]], win: [2 * DAY, 21 * DAY], t: "55% take 2 to 21 days", side: -1, st: 2 },
  { k: "comp", n: "Compression", s: "disc, bone", h: [[1, 200 * DAY, .9]], win: [21 * DAY, 1e12], t: "86% take more than 21 days", side: -1, st: 3 },
  { k: "ves", n: "Abnormal vessels", s: "", h: [[.83, 9 * MO, .484], [.17, 4 * DAY, .6]], win: [21 * DAY, 1e12], t: "83% take more than 21 days", side: -1, st: 3 },
  { k: "tum", n: "Tumor in the cord", s: "", h: [[1, 10 * MO, .5]], win: [21 * DAY, 1e12], t: "61% of all other causes", side: -1, st: 3 },
  { k: "def", n: "Lack of B12 or copper", s: "", h: [[1, 8 * MO, .44]], win: [21 * DAY, 1e12], t: "take more than 21 days", side: -1, st: 3 }
];
var TICKS = [[1, "1 second"], [MIN, "1 minute"], [HR, "1 hour"], [DAY, "1 day"], [7 * DAY, "1 week"], [MO, "1 month"], [YR, "1 year"], [5 * YR, "5 years"]];
var KNOWN = [[1, "a heartbeat"], [5 * MIN, "a cup of coffee"], [8 * HR, "a night’s sleep"], [14 * DAY, "a vacation"], [9 * MO, "a pregnancy"]];
var END = -3, EV = [{ d: -274, t: "Legs heavy on the stairs", s: "9 months ago" }, { d: -182, t: "Soles numb", s: "6 months ago" }, { d: -63, t: "Needs a cane", s: "9 weeks ago" }, { d: -14, t: "Lifts a breaker panel", s: "14 days ago" }];
function dens(r, x) { var y = 0; r.h.forEach(function (q) { var z = (x - L10(q[1])) / q[2]; y += q[0] * Math.exp(-z * z / 2) / q[2]; }); return y; }
function span(d) { return d < 1.5 ? "1 day" : d < 25 ? Math.round(d) + " days" : d < 95 ? Math.round(d / 7) + " weeks" : Math.round(d / 30.44) + " months"; }
var CAP = [
  "Seven things that can hurt a spinal cord. How long does each take from the first symptom to the worst point? The axis runs from one heartbeat to five years.",
  "When an artery closes or a vessel bleeds, the cord fails within minutes to hours.",
  "Inflammation needs cells, and cells need time: most reach the worst point between 2 and 21 days [@Barreras2018].",
  "Whatever presses, grows or slowly starves the cord takes weeks to years.",
  "Now Raymond. <b>When did it start?</b> Choose his first symptom, then look which hill he stands on.",
  "The team starts the clock at the breaker panel: 11 days to the worst point. He stands on the hill of inflammation.",
  "He starts it at the stairs: 9 months. Now he stands on every hill except inflammation, infarct and bleeding.",
  "One illness was filed as two: nine months as lumbar stenosis, the last two weeks as myelitis."
];
F.define("cord-tempo", {
  W: 1456, H: 556, narrow: { W: 980, H: 600 }, steps: 7, aria: "Seven causes of spinal cord disease on a logarithmic time axis from one second to five years, and the patient's own history",
  build: function (X) {
    var W = X.W, nar = X.narrow, svg = X.svg, mv = X.move, x0 = nar ? 236 : 276, x1 = W - (nar ? 40 : 50), px = function (sec) { return lerp(x0, x1, L10(sec) / TOP); }, pl = function (lg) { return lerp(x0, x1, lg / TOP); };
    var b0 = nar ? 100 : 92, gap = nar ? 50 : 48, ax = b0 + gap * 6 + 10, mx = 0; ROWS.forEach(function (r) { r.pk = 0; for (var i = 0; i <= 200; i++) r.pk = Math.max(r.pk, dens(r, TOP * i / 200)); mx = Math.max(mx, r.pk); }); var A = (nar ? 60 : 62) / mx;
    /* axis */
    var axis = S("g", null, svg); S("line", { x1: x0, y1: ax, x2: x1, y2: ax, stroke: C.navy, "stroke-width": 2 }, axis);
    TICKS.forEach(function (t, i) { var x = px(t[0]); S("line", { x1: x, y1: ax, x2: x, y2: ax + 8, stroke: C.navy, "stroke-width": 1.5 }, axis); if (nar && (i === 0 || i === 4)) return; T(axis, x, ax + 30, nar ? t[1].replace("minute", "min").replace("month", "mo").replace("1 second", "1 s").replace("5 years", "5 y").replace("1 year", "1 y") : t[1], { size: 20, anchor: i === 0 ? "start" : "middle", fill: C.muted }); });
    T(axis, 0, ax + 30, nar ? "Time to the worst" : "First symptom to worst", { size: 20, fill: C.muted });
    /* hills, back to front */
    var rows = ROWS.map(function (r, i) {
      var y = b0 + gap * i, g = X.g(), pts = [], k, N = 180; for (k = 0; k <= N; k++) { var u = TOP * k / N; pts.push([pl(u), y - dens(r, u) * A]); }
      var area = "M" + F.r1(x0) + " " + y + "L" + pts.map(function (q) { return F.r1(q[0]) + " " + F.r1(q[1]); }).join("L") + "L" + F.r1(x1) + " " + y + "Z", clip = X.uid("c"), cr = S("rect", { x: x0, y: y - 90, width: 0, height: 96 }, S("clipPath", { id: clip }, X.defs));
      S("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: C.hair, "stroke-width": 1.5 }, g); var hg = S("g", { "clip-path": "url(#" + clip + ")" }, g), a = S("path", { d: area, fill: C.g1 }, hg), w = null;
      if (r.win) { var wc = X.clip("M" + F.r1(r.win[0] ? px(r.win[0]) : x0) + " 0H" + F.r1(Math.min(x1, px(Math.min(r.win[1], 5 * YR)))) + "V" + ax + "H" + F.r1(r.win[0] ? px(r.win[0]) : x0) + "Z"); w = S("path", { d: area, fill: C.g2, "clip-path": wc }, hg); }
      S("path", { d: F.poly(pts.filter(function (q) { return y - q[1] > .6; })), fill: "none", stroke: C.slate, "stroke-width": 2, "stroke-linejoin": "round" }, hg);
      var lab = S("g", null, g), t1 = T(lab, 0, y - 6, r.n, { size: nar ? 20 : 22, bold: true, fill: C.navy }); if (!nar && r.s) T(lab, F.textW(r.n, 22, true) + 10, y - 6, r.s, { size: 20, fill: C.muted });
      var sh = X.g(g), shi = S("g", null, sh); if (!nar || r.win) T(shi, r.side > 0 ? px(1.7 * DAY) : px(4.2 * HR), y - 9, r.t, { size: 20, fill: C.muted, anchor: r.side > 0 ? "start" : "end" });
      return { r: r, g: g, a: a, w: w, lab: lab, sh: sh, shi: shi, clip: cr, t1: t1, y: y };
    });
    /* the marker */
    var mk = X.g(), ln = S("line", { y1: 26, y2: ax, stroke: C.crim, "stroke-width": 3 }, mk), tri = S("path", { fill: C.crim }, mk), mt = T(mk, 0, 18, "", { size: 24, bold: true, fill: C.crimd, anchor: "middle", halo: true });
    /* what everybody knows, then his own nine months, in the same place */
    var kn = X.g(), ky = ax + 74; KNOWN.forEach(function (q, i) { var x = px(q[0]), an = i === 0 ? "start" : i === 4 ? "end" : "middle"; S("line", { x1: x, y1: ax + 42, x2: x, y2: ky - 18, stroke: C.g3, "stroke-width": 1.5 }, kn); T(kn, i === 4 ? x1 + 40 : x, ky + 4, q[1], { size: 20, italic: true, fill: C.slate, anchor: an }); });
    var st = X.g(), sy = ax + (nar ? 122 : 116), dx = function (d) { return lerp(x0 + 4, x1 - 6, (d + 282) / 282); };
    T(st, 0, sy - 24, "His history", { size: 22, bold: true, fill: C.navy }); if (!nar) T(st, 0, sy + 3, "drag the start", { size: 20, fill: C.muted }); S("line", { x1: x0, y1: sy, x2: x1, y2: sy, stroke: C.g3, "stroke-width": 2 }, st);
    var bar = S("line", { y1: sy, y2: sy, x2: dx(END), stroke: C.crim, "stroke-width": 7 }, st), old = S("line", { y1: sy, y2: sy, x1: dx(-274), x2: dx(-14), stroke: C.g3, "stroke-width": 7, opacity: 0 }, st);
    var filed = X.g(st); T(filed, (dx(-274) + dx(-14)) / 2, sy + 28, nar ? "filed as lumbar stenosis" : "nine months, filed as lumbar stenosis", { size: 20, anchor: "middle", fill: C.muted }); T(filed, x1 + 6, sy + 28, "myelitis", { size: 20, anchor: "end", bold: true, fill: C.crimd });
    var endT = S("g", null, st); S("circle", { cx: dx(END), cy: sy, r: 7, fill: C.crim, stroke: C.crimd, "stroke-width": 2 }, endT); var endL = X.g(endT); T(endL, x1 + 6, sy + 28, "cannot stand", { size: 20, anchor: "end", bold: true, fill: C.crimd });
    var knob = S("g", { "class": "cf-grab", tabindex: -1 }, st); S("circle", { r: 22, fill: C.white, "fill-opacity": 0 }, knob); S("circle", { r: 11, fill: C.cream, stroke: C.crimd, "stroke-width": 3 }, knob);
    var bs = EV.map(function (e, i) { S("line", { x1: dx(e.d), y1: sy - 18, x2: dx(e.d), y2: sy - 8, stroke: C.g3, "stroke-width": 1.5 }, st); var b = X.button(i === 0 ? x0 : i === 3 ? x1 + 40 : i === 2 ? x1 + 40 - (nar ? 74 : 214) : dx(e.d), sy - 36, nar ? ["Heavy legs", "Numb soles", "Cane", "Panel"][i] : e.t, function () { go(e.d, true); }, { anchor: i === 0 ? "start" : i >= 2 ? "end" : "middle", label: e.t + ", " + e.s }); return b; });

    var start = null, cur = { x: null };
    function put(d, cut) {                                             /* first symptom on day d; null = no clock yet */
      cur.x = d; var on = d != null; mk.classList.toggle("off", !on); bar.setAttribute("opacity", on ? 1 : 0); knob.setAttribute("transform", "translate(" + F.r1(dx(on ? d : -140)) + " " + sy + ")"); knob.style.display = on ? "" : "none";
      if (!on) { paint(null); return; } var days = END - d, x = px(days * DAY); bar.setAttribute("x1", F.r1(dx(cut == null ? d : cut))); ln.setAttribute("x1", F.r1(x)); ln.setAttribute("x2", F.r1(x)); tri.setAttribute("d", F.poly([[x - 9, ax + 13], [x + 9, ax + 13], [x, ax]], true)); mt.setAttribute("x", F.r1(clamp(x, x0 + 40, x1 - 46))); F.setText(mt, span(days)); paint(L10(days * DAY));
    }
    function paint(lg) { rows.forEach(function (q) { var v = lg == null ? null : clamp(dens(q.r, lg) / q.r.pk, 0, 1), e = v == null ? 0 : Math.pow(v, .8); q.a.setAttribute("fill", mix(C.g1, C.sky, e * .55)); if (q.w) q.w.setAttribute("fill", mix(C.g2, C.blue, e * .8)); q.lab.style.opacity = v == null ? 1 : v > .3 ? 1 : .4; q.shi.style.opacity = v == null ? 1 : v > .3 ? 1 : .35; }); bs.forEach(function (b, i) { b.setAttribute("aria-pressed", String(cur.x != null && Math.abs(EV[i].d - cur.x) < 1)); }); }
    function go(d, anim) { filed.classList.add("off"); endL.classList.remove("off"); old.setAttribute("opacity", 0); var a = cur.x == null ? d : cur.x; start = d; if (!anim) { put(d); return; } mv.tween(900, function (t) { put(lerp(a, d, t)); }); X.emit("start", { day: d }); }
    F.drag(svg, knob, function (x, y, ph) { var d = clamp((x - x0 - 4) / (x1 - 6 - x0 - 4) * 282 - 282, -278, END - 1); if (ph === "end") EV.forEach(function (e) { if (Math.abs(e.d - d) < 7) d = e.d; }); mv.clear(); go(d, false); });
    return { step: function (n, anim) {
      rows.forEach(function (q) { var on = n >= q.r.st, now = anim && n === q.r.st; q.sh.classList.toggle("off", !on); q.g.classList.toggle("dim", n > 0 && n < 4 && n !== q.r.st); if (now) { q.clip.setAttribute("width", 0); mv.tween(1100, function (t) { q.clip.setAttribute("width", F.r1((x1 - x0 + 4) * t)); }, { ease: "io" }); } else q.clip.setAttribute("width", on ? x1 - x0 + 4 : 0); });
      kn.classList.toggle("off", n >= 4); kn.classList.toggle("dim", n > 0 && n < 4); st.classList.toggle("off", n < 4); bs.forEach(function (b) { b.classList.toggle("hid", n < 4); });
      filed.classList.toggle("off", n !== 7); endL.classList.toggle("off", n === 7); old.setAttribute("opacity", n === 7 ? 1 : 0);
      if (n < 5) put(null); else if (n === 5) { cur.x = anim ? null : cur.x; go(-14, false); } else { if (anim && n === 6) { put(-14); mv.tween(1500, function (t) { put(lerp(-14, -274, t)); }, { delay: 250 }); } else go(-274, false); if (n === 7) { put(-274, -14); filed.classList.remove("off"); endL.classList.add("off"); old.setAttribute("opacity", 1); } }
      X.cap(CAP[n]);
    } };
  }
});
})();
/* ============================================================ cord-reflex
   One hammer, two answers. A leg from the side, the two reflex loops (knee L3 and L4, ankle S1) and the fibers from the brain that hold them back.
   Cut the fibers above: 3+. Damage the loop: 0. Raymond has both. The patient looks to the right, so the back of the cord is on its left side. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, clamp = F.clamp, lerp = F.lerp;
var SKIN = mix(C.g1, C.white, .45), SKINL = C.slate, MUS = mix(C.g2, C.white, .25), WM = mix(C.g1, C.white, .35), GM = mix(C.g2, C.g3, .15), NERVE = mix(C.hair, C.white, .25), NERVEL = mix(C.hair, C.slate, .55);
var K = [712, 246], A = [724, 466];                                  /* knee and ankle joint */
var CX = 262, YK = 268, YA = 404;                                    /* the cord; height of the knee loop and of the ankle loop */
var half = F.table([[-20, 36], [90, 36], [170, 38], [250, 47], [310, 50], [370, 45], [420, 34], [468, 20], [500, 8], [512, 1]]), gray = F.table([[0, .42], [170, .43], [270, .57], [420, .6], [500, .62]]);
var BONE = mix(C.hair, C.white, .68), BONEL = mix(C.hair, C.slate, .5);
var CAP = [
  "Tap the tendon below the kneecap and the leg kicks. You have seen this before.",
  "The kick does not ask the brain. The stretch signal runs to the cord and straight back to the muscle: at L3 and L4 for the knee, at S1 for the ankle.",
  "Fibers from the brain hold the loops back, like a foot resting on the brake.",
  "Cut those fibers anywhere above the loop and nothing holds it back: a brisk kick, 3+.",
  "Damage the loop itself and nothing comes back: 0.",
  "Raymond, both legs, the same hammer: knees 3+, ankles 0. <b>Where is the damage?</b>",
  "Both at once: the fibers are cut above L3, and the loop at S1 is gone. That is one long lesion down to the tip of the cord, the conus.",
  "The last segments, S2 to S4, run the bladder, the anus and the skin of the saddle. His are silent too: 640 mL stayed behind after he passed 90."
];
F.define("cord-reflex", {
  W: 1456, H: 556, narrow: { W: 1040, H: 760 }, size: function (o) { return o.exam ? { W: 1056, H: 540 } : null; }, steps: function (o) { return o.exam ? 0 : 7; }, aria: "A leg tapped with a reflex hammer, the reflex loops through the lower spinal cord, and the size of each kick",
  build: function (X) {
    var ex = !!X.o.exam, sx = ex ? 400 : 0, svg = S("g", ex ? { transform: "translate(-400 0)" } : null, X.svg), mv = X.move, nar = X.narrow && !ex, art = S("g", null, svg);
    /* ---- cord */
    var cord = X.g(art), L = [], R = [], y; for (y = -12; y <= 512; y += 8) { L.push([CX - half(y), y]); R.push([CX + half(y), y]); }
    var cc = X.clip("M-40 0H1500V550H-40Z"), cg = S("g", { "clip-path": cc }, cord), outline = L.concat(R.slice().reverse()), dO = F.poly(outline, true), inC = X.clip(dO);
    for (var i = -3; i <= 3; i++) S("path", { d: F.spline([[CX + i * 3, 486], [CX + i * 8, 530], [CX + i * 12, 572]]), fill: "none", stroke: NERVEL, "stroke-width": 1.5, opacity: .7 }, cg);
    S("path", { d: dO, fill: WM }, cg); F.shade(X.defs, cg, dO, C.slate, 13, .06); S("path", { d: dO, fill: "none", stroke: C.slate, "stroke-width": 2.4, "stroke-linejoin": "round" }, cg);
    var gL = [], gR = []; for (y = -12; y <= 498; y += 8) { var w = half(y) * gray(y); gL.push([CX - w, y]); gR.push([CX + w, y]); } S("path", { d: F.poly(gL.concat(gR.reverse()), true), fill: GM, stroke: mix(C.g3, C.slate, .3), "stroke-width": 1.5 }, cg);
    /* long lesion and single lesions, clipped to the cord */
    var les = S("g", { "clip-path": inC }, cg), hot = function (d, o) { return S("path", Object.assign({ d: d, fill: C.crim, stroke: C.crimd, "stroke-width": 2, "stroke-linejoin": "round" }, o), X.g(les, { "class": "cf-g off" })).parentNode; };
    var cut = hot(F.spline([[CX - 42, 142], [CX - 18, 130], [CX + 8, 138], [CX + 42, 128], [CX + 46, 158], [CX + 14, 168], [CX - 14, 162], [CX - 44, 172]], true)), s1 = hot(F.spline([[CX - 24, 386], [CX + 4, 380], [CX + 26, 390], [CX + 24, 420], [CX + 2, 430], [CX - 26, 420]], true));
    var id = X.uid("lg"), lg = S("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: 0, y1: 60, x2: 0, y2: 500 }, X.defs); [[0, 0], [.08, .92], [.3, .82], [.42, .3], [.6, .3], [.72, .95], [1, 1]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": C.crim, "stop-opacity": q[1] }, lg); });
    var lp = []; for (y = 60; y <= 506; y += 10) lp.push([CX - half(y) * .82 + 2 * Math.sin(y / 11), y]); for (y = 506; y >= 60; y -= 10) lp.push([CX + half(y) * .82 + 2 * Math.sin(y / 9 + 1), y]);
    var long = hot(F.poly(lp, true), { fill: "url(#" + id + ")", stroke: "none" });
    /* ---- fibers from the brain: the brake */
    var brake = X.g(cg), bx = CX - half(100) * .72, tr = function (y0, y1, dash) { var p = []; for (var q = y0; q <= y1; q += 8) p.push([CX - half(q) * .74, q]); p.push([CX - half(y1) * .74, y1]); return S("path", { d: F.poly(p), fill: "none", stroke: C.navy, "stroke-width": 4, "stroke-dasharray": dash || null }, brake); };
    var upper = tr(-12, 134), lower = tr(134, YA - 14), arms = [YK, YA].map(function (yy) { var g = S("g", null, brake), x = CX - half(yy) * .74; S("path", { d: "M" + F.r1(x) + " " + (yy - 26) + "C" + F.r1(x) + " " + (yy - 8) + " " + (CX - 22) + " " + (yy - 10) + " " + (CX - 9) + " " + (yy - 8), fill: "none", stroke: C.navy, "stroke-width": 4, "stroke-linecap": "round" }, g); S("path", { d: "M" + (CX - 7) + " " + (yy - 17) + "V" + (yy + 1), stroke: C.navy, "stroke-width": 5, "stroke-linecap": "round" }, g); return g; });
    /* ---- the leg: shin and foot turn, the thigh lies on top of the joint */
    var bench = S("g", { mask: F.fade(X.defs, 424, 0, 500, 0, [400, 300, 300, 80]) }, art); S("path", { d: "M424 330H658C668 330 670 334 670 340V356H424Z", fill: C.band, stroke: C.hair, "stroke-width": 2 }, bench);
    var ghost = X.g(art), leg = S("g", null, art), shin = S("g", null, leg), foot = S("g", null, shin), th = S("g", { mask: F.fade(X.defs, 420, 0, 500, 0, [400, 130, 420, 230]) }, leg);
    var FOOT = "M693 440C691 456 684 468 682 484C678 500 683 513 698 514C730 515 766 515 800 516C838 518 870 520 874 509C876 499 862 493 840 487C808 477 780 466 766 446Z", SHIN = "M760 226C771 250 772 268 768 288C774 312 771 344 767 378C764 408 763 430 765 450C756 463 704 463 693 446C691 424 681 402 667 370C655 340 656 310 672 278C680 262 684 244 688 226Z";
    S("path", { d: FOOT, fill: SKIN }, foot); F.shade(X.defs, foot, FOOT, C.slate, 9, .06); S("path", { d: "M700 480C704 470 724 468 736 474C744 482 740 494 730 498C716 504 700 504 696 496C694 490 698 486 700 480ZM742 474C768 482 800 492 838 501C846 503 846 508 838 508C806 508 770 506 744 500C738 494 738 480 742 474Z", fill: BONE, stroke: BONEL, "stroke-width": 1.5 }, foot); S("path", { d: FOOT, fill: "none", stroke: SKINL, "stroke-width": 2.4, "stroke-linejoin": "round" }, foot); S("path", { d: "M842 501C850 499 860 501 866 505", fill: "none", stroke: C.g3, "stroke-width": 1.5, "stroke-linecap": "round" }, foot);
    S("path", { d: SHIN, fill: SKIN }, shin); F.shade(X.defs, shin, SHIN, C.slate, 11, .06);
    S("path", { d: "M704 306C702 350 708 400 712 452", fill: "none", stroke: BONEL, "stroke-width": 7, "stroke-linecap": "round" }, shin); S("path", { d: "M704 306C702 350 708 400 712 452", fill: "none", stroke: BONE, "stroke-width": 4, "stroke-linecap": "round" }, shin);
    S("path", { d: "M698 294C712 286 742 284 758 292C764 302 757 314 752 328C746 366 743 412 748 456C742 466 724 466 720 456C723 412 722 362 715 334C709 318 694 308 698 294Z", fill: BONE, stroke: BONEL, "stroke-width": 1.8, "stroke-linejoin": "round" }, shin);
    var calf = S("path", { d: "M684 286C667 312 662 340 673 370C683 394 692 410 697 432C704 410 707 380 706 350C704 324 697 300 684 286Z", fill: MUS, stroke: C.g3, "stroke-width": 1.5 }, shin); 
    S("path", { d: SHIN, fill: "none", stroke: SKINL, "stroke-width": 2.4, "stroke-linejoin": "round" }, shin); S("path", { d: "M696 440C708 452 750 454 763 442L765 456C750 470 706 468 693 455Z", fill: mix(SKIN, C.g1, .25) }, shin); S("path", { d: "M697 426C698 446 694 464 692 484", fill: "none", stroke: C.slate, "stroke-width": 5, "stroke-linecap": "round" }, shin);
    var TH = "M420 158C500 156 590 168 656 182C700 189 744 190 765 213C777 230 774 256 764 272C742 300 690 306 664 312C600 326 500 332 420 330Z"; S("path", { d: TH, fill: SKIN }, th); F.shade(X.defs, th, TH, C.slate, 11, .055);
    S("path", { d: "M420 284C500 292 600 290 662 280C690 276 700 286 690 296C660 312 540 326 420 320Z", fill: mix(MUS, C.white, .35), stroke: C.g3, "stroke-width": 1.2 }, th);
    S("path", { d: "M420 244C520 242 600 238 652 230C680 224 706 218 726 226C744 235 744 264 731 277C716 290 690 286 672 275C640 268 540 270 420 272Z", fill: BONE, stroke: BONEL, "stroke-width": 1.8 }, th);
    var quad = S("path", { d: "M420 168C500 166 590 178 650 190C686 197 716 198 734 206C704 222 650 228 600 230C540 233 480 236 420 236Z", fill: MUS, stroke: C.g3, "stroke-width": 1.5 }, th);
    S("path", { d: "M420 158C500 156 590 168 656 182C700 189 744 190 765 213C775 228 774 244 769 260M678 307C606 326 500 332 420 330", fill: "none", stroke: SKINL, "stroke-width": 2.4, "stroke-linecap": "round" }, th);
    S("path", { d: F.spline([[740, 203], [757, 208], [766, 224], [760, 240], [746, 238], [737, 220]], true), fill: BONE, stroke: BONEL, "stroke-width": 1.8 }, leg); S("path", { d: "M759 238C765 256 764 276 758 298", fill: "none", stroke: C.slate, "stroke-width": 5, "stroke-linecap": "round" }, leg);
    /* where the leg goes: a dotted outline, so that a still picture tells it too */
    var gK = S("path", { d: "M764 246C771 260 772 272 768 288C774 312 771 344 767 378C764 408 763 430 766 446C780 466 808 477 840 487C862 493 876 499 874 509C870 520 838 518 800 516C766 515 730 515 698 514C683 513 678 500 682 484C684 468 691 456 693 446C691 424 681 402 667 370C655 340 656 310 672 282", fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, ghost), gA = S("path", { d: "M766 446C780 466 808 477 840 487C862 493 876 499 874 509C870 520 838 518 800 516C766 515 730 515 698 514C683 513 678 500 682 484", fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, ghost);
    /* ---- nerves: in through the back of the cord, out through the front */
    var nk = X.g(art), na = X.g(art), pin = function (g, p) { var d = F.spline(p); S("path", { d: d, fill: "none", stroke: NERVEL, "stroke-width": 7, "stroke-linecap": "round" }, g); var e = S("path", { d: d, fill: "none", stroke: NERVE, "stroke-width": 4, "stroke-linecap": "round" }, g); return e; };
    var dot = function (g, x, yy, r, f) { return S("circle", { cx: x, cy: yy, r: r, fill: f, stroke: C.navy, "stroke-width": 2 }, g); };
    var inK = pin(nk, [[592, 208], [540, 238], [470, 250], [410, 238], [352, 214], [300, 206], [236, 212], [198, 232], [212, 254], [CX - 10, YK - 2]]), outK = pin(nk, [[CX + 14, YK + 4], [312, 278], [360, 270], [420, 262], [480, 270], [548, 254], [614, 214]]), dK = dot(nk, 330, 208, 9, NERVE), mK = dot(nk, CX + 6, YK, 9, C.navy);
    var inA = pin(na, [[686, 356], [692, 300], [650, 290], [560, 300], [470, 312], [400, 346], [340, 372], [290, 352], [236, 356], [200, 374], [222, 396], [CX - 10, YA - 2]]), outA = pin(na, [[CX + 14, YA + 5], [312, 414], [360, 402], [416, 366], [480, 330], [566, 316], [656, 306], [700, 314], [694, 372]]), dA = dot(na, 320, 364, 9, NERVE), mA = dot(na, CX + 6, YA, 9, C.navy);
    art.insertBefore(nk, cord.nextSibling); art.insertBefore(na, nk); art.appendChild(cord); [nk, na].forEach(function (g) { art.insertBefore(g, null); }); cg.appendChild(brake);
    var pulse = S("g", null, art), pA = S("circle", { r: 9, fill: C.blue, stroke: C.white, "stroke-width": 2, opacity: 0 }, pulse);
    /* ---- hammer: 0 = raised, 1 = on the tendon */
    var ham = S("g", null, art), hh = S("g", null, ham); S("path", { d: "M16 0H190", stroke: C.slate, "stroke-width": 9, "stroke-linecap": "round" }, hh); S("path", { d: "M20 0H186", stroke: C.g2, "stroke-width": 4, "stroke-linecap": "round" }, hh); S("path", { d: "M-2 -8C-2 -12 0 -13 4 -14L26 -28C32 -30 36 -28 36 -20V20C36 28 32 30 26 28L4 14C0 13 -2 12 -2 8Z", fill: C.navy, stroke: C.ink, "stroke-width": 1.5, "stroke-linejoin": "round" }, hh);
    var HAM = { knee: { x: 774, y: 262, a: 0, r: 36, px: 170 }, ankle: { x: 684, y: 470, a: 180, r: -30, px: 170 } };
    function hammer(at, t) { var h = HAM[at]; ham.setAttribute("transform", "translate(" + h.x + " " + h.y + ") rotate(" + h.a + ")"); hh.setAttribute("transform", "rotate(" + F.r1(h.r * (1 - t)) + " " + h.px + " 0)"); }
    /* ---- the mystery */
    var veil = X.g(art); S("path", { d: dO, fill: mix(C.g3, C.slate, .5), stroke: C.slate, "stroke-width": 2.4, "clip-path": cc }, veil); T(veil, CX, 190, "?", { size: 64, bold: true, fill: C.white, anchor: "middle" });
    /* ---- labels */
    var lb = { brain: X.g(art), loops: X.g(art), cut: X.g(art), s1: X.g(art), long: X.g(art), sac: X.g(art), seg: X.g(art) };
    T(lb.seg, CX + 48, 34, "front", { size: 20, fill: C.muted }); F.label(lb.brain, 0, 40, "Fibers from\nthe brain", "the brake", { to: [CX - 30, 34], from: [138, 34] }); F.label(lb.seg, 0, YK - 6, "L3, L4", "knee loop", { to: [CX - half(YK) - 6, YK - 12], from: [96, YK - 12] }); F.label(lb.seg, 0, YA - 2, "S1", "ankle loop", { to: [CX - half(YA) - 14, YA - 8], from: [104, YA - 8] });
    F.label(lb.cut, 0, 156, "Cut here", null, { to: [CX - 40, 149], from: [104, 149], fill: C.crimd, line: C.crim }); F.label(lb.s1, 0, YA - 2, "S1 damaged", null, { to: [CX - 28, YA - 8], from: [134, YA - 8], fill: C.crimd, line: C.crim });
    F.label(lb.long, 0, 156, "Fibers cut", "above L3", { to: [CX - 34, 149], from: [122, 149], fill: C.crimd, line: C.crim }); F.label(lb.long, 0, YA - 2, "Loop lost", "at S1", { to: [CX - 30, YA - 8], from: [110, YA - 8], fill: C.crimd, line: C.crim }); F.label(lb.sac, 0, 478, "S2 to S4 lost", "bladder, anus,\nsaddle", { to: [CX - 16, 471], from: [152, 471], fill: C.crimd, line: C.crim });
    /* ---- the two recordings */
    var px0 = nar ? 20 : 1040, py = nar ? [590, 590] : [52, 322], pw = nar ? 380 : 300, ph = nar ? 120 : 150, plots = ["Knee jerk", "Ankle jerk"].map(function (n, i) {
      var g = X.g(svg), ox = px0 + (nar ? i * 520 : 0), oy = py[i]; T(g, ox, oy - 18, n, { size: 22, bold: true, fill: C.navy }); S("path", { d: "M" + ox + " " + oy + "V" + (oy + ph) + "H" + (ox + pw), fill: "none", stroke: C.g3, "stroke-width": 1.5 }, g);
      T(g, ox + pw, oy + ph + 24, "time", { size: 20, fill: C.muted, anchor: "end" }); T(g, ox + 10, oy + 14, i ? "foot down" : "kick", { size: 20, fill: C.muted });
      var N = i ? 11 : 16, max = i ? 26 : 44, crv = function (amp, m) { var p = [], q; for (q = 0; q <= 90; q++) p.push([ox + pw * q / 90 * (m == null ? 1 : m), oy + ph - swing(q / 90 * 2.6 * (m == null ? 1 : m), amp) / max * (ph - 10)]); return F.poly(p); };
      S("path", { d: crv(N), fill: "none", stroke: C.g3, "stroke-width": 3, "stroke-dasharray": "2 6", "stroke-linecap": "round" }, g); var nl = T(g, ox + pw * .34, oy + ph - (N / max) * (ph - 10) - 2, "normal", { size: 20, fill: C.muted });
      var cv = S("path", { fill: "none", stroke: C.blue, "stroke-width": 4, "stroke-linejoin": "round" }, g), big = T(g, ox + pw + 26, oy + ph * .55, "", { size: 58, bold: true, fill: C.navy }), sm = T(g, ox + pw + 26, oy + ph * .55 + 30, "", { size: 20, fill: C.muted }); big.setAttribute("font-family", "Georgia,serif");
      return { g: g, crv: crv, cv: cv, big: big, sm: sm, nl: nl };
    });
    function swing(t, amp) { if (t < .22) return 0; var u = t - .22; return amp * Math.max(0, u < .26 ? Math.sin(u / .26 * Math.PI / 2) : Math.exp(-(u - .26) * 2.2) * (Math.cos((u - .26) * 4.6) * .62 + .38)); }
    var AMP = { knee: { "2+": 16, "3+": 40, "0": 0 }, ankle: { "2+": 11, "3+": 22, "0": 0 } }, WORD = { "2+": "normal", "3+": "brisk", "0": "nothing" }, G = { knee: "2+", ankle: "2+" }, seen = { knee: false, ankle: false };
    function pose(k, a) { shin.setAttribute("transform", "rotate(" + F.r1(-k) + " " + K[0] + " " + K[1] + ")"); foot.setAttribute("transform", "rotate(" + F.r1(a) + " " + A[0] + " " + A[1] + ")"); }
    function show(w, on, m) { var q = plots[w === "knee" ? 0 : 1], g = G[w]; seen[w] = on; q.cv.setAttribute("d", on ? q.crv(AMP[w][g], m) : "M0 0"); q.cv.setAttribute("stroke", g === "2+" ? C.blue : C.crim); F.setText(q.big, on ? g : ""); q.big.setAttribute("fill", g === "2+" ? C.navy : C.crimd); F.setText(q.sm, on ? WORD[g] : ""); q.nl.setAttribute("opacity", on && g === "2+" ? 0 : 1); }
    var tkI = new F.Track(sample(inK)), tkO = new F.Track(sample(outK)), taI = new F.Track(sample(inA)), taO = new F.Track(sample(outA));
    function sample(p) { var n = p.getTotalLength(), a = []; for (var q = 0; q <= 60; q++) { var z = p.getPointAtLength(n * q / 60); a.push([z.x, z.y]); } return a; }
    function run(tk, ms, delay, stop, done) { mv.tween(ms, function (t) { var z = tk.at(tk.len * t * (stop || 1)); pA.setAttribute("cx", z[0]); pA.setAttribute("cy", z[1]); pA.setAttribute("opacity", t >= 1 ? 0 : 1); }, { delay: delay, ease: "lin", done: done }); }
    /* one tap, in slow motion: hammer, stretch signal in, answer out, movement */
    function tap(w, wire, delay, done) {
      var g = G[w], amp = AMP[w][g], inn = w === "knee" ? tkI : taI, out = w === "knee" ? tkO : taO, mus = w === "knee" ? quad : calf, lead = wire ? 1500 : 60, fast = real; delay = delay || 0; if (mv.still) { hammer(w, 1); show(w, true); if (done) done(); return; }
      mv.after(delay, function () { hammer(w, 0); show(w, false); mv.tween(fast ? 130 : 260, function (t) { hammer(w, t); }, { ease: "io" }); if (wire) run(inn, fast ? 16 : 700, fast ? 130 : 260, 1, function () { if (amp) run(out, fast ? 16 : 700, fast ? 0 : 60, 1); }); mv.after(fast ? 165 : 260 + (wire && !amp ? 760 : lead), function () {
        if (amp) mus.setAttribute("fill", mix(C.sky, C.white, .45)); mv.tween(fast ? 950 : 2100, function (t) { var a = swing(t * 2.6, amp); pose(w === "knee" ? a : 0, w === "knee" ? 0 : a); show(w, true, Math.max(.02, t)); hammer(w, 1 - Math.min(1, t * 3)); }, { ease: "lin", done: function () { mus.setAttribute("fill", MUS); pose(0, 0); show(w, true); if (done) done(); } });
      }); });
    }
    function ghosts() { var k = AMP.knee[G.knee], a = cur >= 1 ? AMP.ankle[G.ankle] : 0; gK.setAttribute("transform", "rotate(" + -k + " " + K[0] + " " + K[1] + ")"); gK.setAttribute("opacity", k ? 1 : 0); gA.setAttribute("transform", "rotate(" + a + " " + A[0] + " " + A[1] + ")"); gA.setAttribute("opacity", a ? 1 : 0); }
    function rest(w) { hammer(w, 0); pose(0, 0); pA.setAttribute("opacity", 0); quad.setAttribute("fill", MUS); calf.setAttribute("fill", MUS); }
    var b1 = X.button(862 - sx, 118, "Tap the knee", function () { mv.clear(); rest("knee"); tap("knee", cur > 0); }, {}), b2 = X.button(446 - sx, 516, "Tap the ankle", function () { mv.clear(); rest("ankle"); tap("ankle", cur > 0); }, {}), cur = 0, real = false, b3 = X.button(892 - sx, 522, "Real speed", function () { real = !real; b3.setAttribute("aria-pressed", String(real)); }, {}); b3.setAttribute("aria-pressed", "false");
    /* the learner's own guess at the question step */
    var qT = X.g(art), fb = T(qT, 440, 108, "", { size: 22, fill: C.ink }), qs = [["top", "Only above the loops", "Then the ankle jerk would be 3+ as well."], ["s1", "Only at S1", "Then the knee jerk would be a normal 2+."], ["both", "Both", "Yes. Look at the cord."]], qb = [], qx = 440; T(qT, 440, 28, "Your guess", { size: 20, fill: C.muted });
    qs.forEach(function (q) { qb.push(X.button(qx, 60, q[1], function () { guess(q[0], true); }, {})); qx += F.textW(q[1], 20) + 40; });
    function guess(v, on) { qT.classList.toggle("off", !on); qb.forEach(function (b, i) { b.classList.toggle("hid", !on); b.setAttribute("aria-pressed", String(qs[i][0] === v)); if (qs[i][0] === v) { F.setText(fb, qs[i][2]); X.emit("guess", { value: v, right: v === "both" }); } }); if (!v) F.setText(fb, ""); if (on) { veil.classList.toggle("off", v === "both"); long.classList.toggle("off", v !== "both"); } }
    function set(g, on) { lb[g].classList.toggle("off", !on); }
    if (X.o.exam) { G.knee = "3+"; G.ankle = "0"; return { step: function () { cur = 0; rest("knee"); [cord, nk, na, brake, veil].concat(Object.keys(lb).map(function (k) { return lb[k]; })).forEach(function (g) { g.classList.add("off"); }); ghost.classList.add("off"); b2.classList.remove("hid"); plots[1].g.classList.remove("off"); show("knee", false); show("ankle", false); plots.forEach(function (q) { q.nl.setAttribute("opacity", 1); }); guess(null, false); X.cap("Press a button to tap the tendon. Dotted: the normal answer."); } }; }
    return { step: function (n, anim) {
      cur = n; rest("knee"); var c = n >= 1, cutOn = n === 3, dmg = n === 4, his = n >= 5, ans = n >= 6;
      cord.classList.toggle("off", !c); nk.classList.toggle("off", !c); na.classList.toggle("off", !c); brake.classList.toggle("off", n < 2 || n === 5); veil.classList.toggle("off", n !== 5); cut.classList.toggle("off", !cutOn); s1.classList.toggle("off", !dmg); long.classList.toggle("off", !ans);
      var lost = cutOn || ans; lower.setAttribute("stroke", lost ? C.g3 : C.navy); lower.setAttribute("stroke-dasharray", lost ? "3 9" : ""); arms.forEach(function (g, i) { g.style.opacity = lost ? .35 : 1; g.style.display = i && (dmg || ans) ? "none" : ""; }); mA.setAttribute("fill", dmg || ans ? C.crimd : C.navy);
      set("brain", n >= 2 && n !== 5); set("seg", true); set("cut", cutOn); set("s1", dmg); set("long", ans); set("sac", n >= 7); set("seg", c && !ans); lb.seg.lastChild.style.display = dmg ? "none" : ""; plots[1].g.classList.toggle("off", !c); b2.classList.toggle("hid", !c);
      G.knee = cutOn || his ? "3+" : "2+"; G.ankle = dmg || his ? "0" : cutOn ? "3+" : "2+"; ghosts(); ghost.classList.remove("off"); show("knee", true); show("ankle", c); guess(null, n === 5);
      if (anim && n === 0) tap("knee", false, 500); if (anim && n === 1) { show("knee", false); show("ankle", false); tap("knee", true, 300, function () { tap("ankle", true, 200); }); } if (anim && n === 3) { show("ankle", true); show("knee", false); tap("knee", true, 500); } if (anim && n === 4) { show("ankle", false); tap("ankle", true, 500); } if (anim && n === 5) { show("knee", false); show("ankle", false); tap("knee", false, 400, function () { tap("ankle", false, 200); }); }
      X.cap(CAP[n]);
    } };
  }
});
})();
/* ============================================================ cord-levels
   Bones and cord segments do not share numbers. Spine from the side, T7 to S1, front on the left as on a sagittal scan; his cord ends at the middle of L1.
   Segment borders: 16 cadavers (Canbay 2014): with the cord ending at L1 to L2 the lumbar segments begin at the upper third of T11 and the sacral ones at the upper third of L1.
   His cord ends half a bone higher, so both borders are drawn half a bone higher. Thoracic segments: even lengths above them. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, r1 = F.r1;
var LV = ["T7", "T8", "T9", "T10", "T11", "T12", "L1", "L2", "L3", "L4", "L5", "S1"];
var ROW = [["Skin at the navel", "T10", "T8"], ["Knee jerk", "L3, L4", "T11 to T12"], ["Ankle jerk", "S1", "T12 to L1"], ["Bladder, saddle", "S2 to S4", "L1"]];
var CAP = [
  "An MRI report counts <b>bones</b>. This is the spine from the side, with his front on the left. The cord ends at the first lumbar bone; below it hang only nerve roots.",
  "A reflex hammer counts <b>segments</b>, the slices of cord that each send out one pair of nerves. The cord is shorter than the spine, so a segment lies higher than the bone with the same name.",
  "The ankle jerk needs segment S1. <b>Behind which bone do you look for it?</b>",
  "All sacral segments sit in the tip of the cord, behind T12 and L1 [@Canbay2014]. In the lower chest add two: behind the bone T8 lies segment T10.",
  "At L4 to L5, where his canal is narrow, there is no cord. Squeezed roots can take an ankle jerk away. They cannot make a knee jerk brisk."
];
var ANS = { S1: "The bone S1 lies far below the end of the cord. Only roots pass there.", L5: "His narrow canal is there, but no cord. The root S1 passes by; its nerve cells lie higher.", L1: "<b>Yes.</b> The nerve cells for the ankle jerk sit in the tip of the cord, behind T12 and L1.", T8: "Behind the bone T8 lies segment T10. It serves the skin at the navel." };
F.define("cord-levels", {
  W: 1456, H: 556, narrow: { W: 1040, H: 1000 }, steps: 4, aria: "A spine from the side with the bones named on the left and the segments of the cord on the right",
  build: function (X) {
    var svg = X.svg, nar = X.narrow, K = 1.13, tx = nar ? -330 : -372, ty = -62, P = function (x, y) { return [x * K + tx, y * K + ty]; };
    var sp = S("g", { transform: "translate(" + tx + " " + ty + ") scale(" + K + ")" }, svg), y0 = 14, dy = 37.6, ox = F.table([[0, 8], [110, 14], [230, 12], [330, 0], [430, -8], [500, -2], [556, 16]]), at = function (y) { return 512 + ox(y); }, yv = function (i) { return y0 + dy * (i + 2.5); };
    var BONE = mix(C.hair, C.white, .62), BL = mix(C.hair, C.slate, .5), top = y0 + dy * 2 - 2, bot = 542, y, i;
    var sg = S("g", { "clip-path": X.clip("M" + r1(P(400, 0)[0]) + " " + r1(P(0, top)[1]) + "H" + r1(P(700, 0)[0]) + "V" + r1(P(0, bot)[1]) + "H" + r1(P(400, 0)[0]) + "Z") }, svg); sg.appendChild(sp);
    var cv = [], cb = []; for (y = 40; y <= 556; y += 10) { cv.push([at(y) + 36, y]); cb.push([at(y) + 84, y]); }
    S("path", { d: F.poly(cv.concat(cb.slice().reverse()), true), fill: mix(C.sky, C.white, .84) }, sp);
    LV.forEach(function (n, i) {
      var c = yv(i), x = at(c), h = dy * .5 - 4, w = 31 + i * .5, last = i === 11, xd = at(c - dy / 2), yd = c - dy / 2;
      S("path", { d: last ? "M" + r1(x - w) + " " + r1(c - h) + "H" + r1(x + 30) + "L" + r1(x + 62) + " 600H" + r1(x + 10) + "Z" : "M" + r1(x - w) + " " + r1(c - h) + "Q" + r1(x - w + 7) + " " + c + " " + r1(x - w) + " " + r1(c + h) + "H" + r1(x + 30) + "Q" + r1(x + 26) + " " + c + " " + r1(x + 30) + " " + r1(c - h) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.6, "stroke-linejoin": "round" }, sp);
      if (i) S("path", { d: "M" + r1(xd - w + 3) + " " + r1(yd - 3) + "H" + r1(xd + (i === 10 ? 40 : 29)) + "Q" + r1(xd + (i === 10 ? 47 : 33)) + " " + yd + " " + r1(xd + (i === 10 ? 40 : 29)) + " " + r1(yd + 3) + "H" + r1(xd - w + 3) + "Z", fill: mix(C.g2, C.white, .2), stroke: C.g3, "stroke-width": 1 }, sp);
      if (!last) S("path", { d: "M" + r1(x + 88) + " " + r1(c - 9) + "L" + r1(x + 128) + " " + r1(c + (i < 7 ? 8 : -3)) + "Q" + r1(x + 136) + " " + r1(c + (i < 7 ? 14 : 3)) + " " + r1(x + 126) + " " + r1(c + (i < 7 ? 17 : 10)) + "L" + r1(x + 88) + " " + r1(c + 7) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.6, "stroke-linejoin": "round" }, sp);
    });
    S("path", { d: F.poly(cv), fill: "none", stroke: C.slate, "stroke-width": 1.5 }, sp); S("path", { d: F.poly(cb), fill: "none", stroke: C.slate, "stroke-width": 1.5 }, sp);
    var tip = yv(6) + 2, sq = yv(9) + dy / 2, wd = F.table([[0, 11], [yv(2), 11], [yv(4), 14], [yv(5), 13], [yv(5) + 16, 9.5], [tip - 6, 4], [tip, .6]]);
    var rt = X.g(sp); for (var k = 0; k < 5; k++) S("path", { d: F.spline([[at(tip - 30) + 58 + k, tip - 34], [at(370) + 50 + k * 5, 370], [at(sq) + 55 + k * 2.6, sq], [at(510) + 50 + k * 6, 510], [at(556) + 52 + k * 7, 560]]), fill: "none", stroke: mix(C.hair, C.slate, .55), "stroke-width": 1.5 }, rt);
    var L = [], R = []; for (y = 40; y <= tip; y += 4) { L.push([at(y) + 61 - wd(y), y]); R.push([at(y) + 61 + wd(y), y]); } L.push([at(tip) + 60.4, tip]); R.push([at(tip) + 61.6, tip]); var dC = F.poly(L.concat(R.slice().reverse()), true);
    S("path", { d: dC, fill: mix(C.g1, C.white, .15) }, sp);
    /* segments */
    var sl = yv(4) - .83 * dy, ss = yv(6) - .83 * dy, B = [], th = .93 * dy, lu = (ss - sl) / 5, sa = (tip - ss) / 5.4;
    for (i = 0; i < 5; i++) B.push(["T" + (12 - i), sl - th * (i + 1), sl - th * i]); for (i = 0; i < 5; i++) B.push(["L" + (i + 1), sl + lu * i, sl + lu * (i + 1)]); for (i = 0; i < 5; i++) B.push(["S" + (i + 1), ss + sa * i, i === 4 ? tip + 2 : ss + sa * (i + 1)]);
    var col = { T: C.g3, L: C.sky, S: C.navy }, segs = X.g(sp), clp = X.clip(dC), pos = {}; var inn = S("g", { "clip-path": clp }, segs);
    B.forEach(function (b) { var n = +b[0].slice(1), c = col[b[0][0]]; pos[b[0]] = [(b[1] + b[2]) / 2, b[1], b[2]]; S("rect", { x: 440, y: r1(b[1]), width: 200, height: r1(b[2] - b[1]), fill: mix(c, C.white, n % 2 ? .3 : .5) }, inn); S("line", { x1: 440, x2: 640, y1: r1(b[1]), y2: r1(b[1]), stroke: C.white, "stroke-width": 1.2 }, inn); });
    S("path", { d: dC, fill: "none", stroke: C.slate, "stroke-width": 1.7, "stroke-linejoin": "round" }, sp);
    /* the narrow canal, last step */
    var nr = X.g(sp); S("path", { d: F.spline([[at(sq) + 45, sq - 13], [at(sq) + 61, sq - 17], [at(sq) + 76, sq - 12], [at(sq) + 76, sq + 12], [at(sq) + 60, sq + 17], [at(sq) + 45, sq + 12]], true), fill: "none", stroke: C.crim, "stroke-width": 2.4 }, nr);
    /* names of the bones */
    var hb = T(svg, P(452, 0)[0] + 4, 20, "Bones", { size: 22, bold: true, fill: C.navy, anchor: "end" }), nm = {}; LV.forEach(function (n, i) { nm[n] = T(svg, P(464, 0)[0], P(0, yv(i))[1] + 7, n, { size: 21, fill: C.muted, anchor: "end" }); });
    /* names of the segments: group brackets, then the four signs */
    var gx = P(668, 0)[0], grp = X.g(), hs = T(grp, gx + 4, 20, "Cord segments", { size: 22, bold: true, fill: C.navy });
    [["T", "T8", "T12", "chest, belly", C.muted], ["L", "L1", "L5", "hips, knees", C.blue], ["S", "S1", "S5", "ankles, bladder, saddle", C.navy]].forEach(function (g) { var a = Math.max(pos[g[1]][1], top + 2), b = Math.min(pos[g[2]][2], tip), ya = P(0, a)[1] + 3, yb = P(0, b)[1] - 3, ym = (ya + yb) / 2; S("path", { d: "M" + r1(gx - 10) + " " + r1(ya) + "H" + r1(gx) + "V" + r1(yb) + "H" + r1(gx - 10), fill: "none", stroke: g[4], "stroke-width": 2.5 }, grp); T(grp, gx + 14, ym - (g[0] === "S" ? 2 : 4), g[1] === "T8" ? "T8 to T12" : g[1] + " to " + g[2], { size: 22, bold: true, fill: g[4] === C.muted ? C.ink : g[4] }); T(grp, gx + 14, ym + (g[0] === "S" ? 23 : 22), g[3], { size: 20, fill: C.muted }); });
    /* prediction: four bones to choose from */
    var pick = null, Q = {}, qs = X.g(); [["T8", 1], ["L1", 6], ["L5", 10], ["S1", 11]].forEach(function (q) { var p = P(464, yv(q[1])); Q[q[0]] = X.button(p[0] + 8, p[1], q[0], function () { pick = q[0]; paint(); X.cap(ANS[q[0]]); X.emit("predict", { bone: q[0] }); }, { anchor: "end", size: 21, label: "Bone " + q[0] }); });
    /* table */
    var x0 = nar ? 20 : 800, tw = nar ? 1000 : 656, y1 = nar ? 640 : 56, rh = nar ? 62 : 72, c1 = x0 + (nar ? 420 : 270), c2 = x0 + (nar ? 720 : 460), tb = X.g();
    T(tb, x0, y1, "Sign", { size: 22, bold: true, fill: C.navy }); T(tb, c1, y1, "Segment", { size: 22, bold: true, fill: C.navy }); T(tb, c2, y1, "Behind bone", { size: 22, bold: true, fill: C.navy }); S("line", { x1: x0, y1: y1 + 14, x2: x0 + tw, y2: y1 + 14, stroke: C.navy, "stroke-width": 3 }, tb);
    var cells = ROW.map(function (r, i) { var yy = y1 + 14 + rh * (i + .5) + 8; if (i) S("line", { x1: x0, y1: y1 + 14 + rh * i, x2: x0 + tw, y2: y1 + 14 + rh * i, stroke: C.hair, "stroke-width": 1.5 }, tb); T(tb, x0, yy, r[0], { size: 24 }); T(tb, c1, yy, r[1], { size: 24, bold: true, fill: i === 0 ? C.ink : i === 1 ? C.blue : C.navy }); return T(tb, c2, yy, "?", { size: 24, bold: true, tab: true }); });
    S("line", { x1: x0, y1: y1 + 14 + rh * 4, x2: x0 + tw, y2: y1 + 14 + rh * 4, stroke: C.navy, "stroke-width": 3 }, tb);
    var note = X.g(); T(note, x0, y1 + 14 + rh * 4 + 46, "L4 to L5: roots, no cord", { size: 24, bold: true, fill: C.crimd }); T(note, x0, y1 + 14 + rh * 4 + 76, "where his canal is narrow", { size: 20, fill: C.muted });
    var ln = X.g(), pn = P(at(sq) + 80, sq); S("line", { x1: r1(pn[0]), y1: r1(pn[1]), x2: nar ? 760 : x0 - 14, y2: r1(nar ? pn[1] : y1 + 14 + rh * 4 + 39), stroke: C.crim, "stroke-width": 1.5 }, ln); if (nar) ln.style.display = "none";
    function paint() { var n = X.step() + (X.o.from || 0); Object.keys(Q).forEach(function (q) { Q[q].classList.toggle("hid", n !== 2); Q[q].setAttribute("aria-pressed", String(pick === q)); nm[q].setAttribute("opacity", n === 2 ? 0 : 1); }); }
    return { step: function (n, anim) {
      pick = null; segs.classList.toggle("off", n < 1); grp.classList.toggle("off", n < 1); tb.classList.toggle("off", n < 2); nr.classList.toggle("off", n < 4); note.classList.toggle("off", n < 4); ln.classList.toggle("off", n < 4); rt.classList.remove("dim");
      cells.forEach(function (c, i) { F.setText(c, n < 3 ? "?" : ROW[i][2]); c.setAttribute("fill", n < 3 ? C.muted : C.ink); if (n === 3 && anim) { c.setAttribute("opacity", 0); X.move.after(200 + 220 * i, function () { c.setAttribute("opacity", 1); }); } else c.setAttribute("opacity", 1); });
      Object.keys(nm).forEach(function (k) { var hot = n === 3 && /^(T8|T11|T12|L1)$/.test(k); nm[k].setAttribute("font-weight", hot ? 700 : 400); nm[k].setAttribute("fill", hot ? C.navy : C.muted); }); paint(); X.cap(CAP[n]);
    } };
  }
});
})();
/* ============================================================ cord-localize
   Eight findings from his examination against what a lesion at one place would do. Roots at L4 to L5 (the stenosis), one spot in the thoracic cord, the tip of the cord.
   Two places together give all eight: his chart reads them as two diseases, the scan shows one long lesion (T6 to the tip at L1, 175 mm).
   Side view of the spine, front on the left as on a sagittal scan. Body map: AnatomyKit. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix;
var ROW = [["Hip strength", "2 of 5"], ["Ankle strength", "1 of 5"], ["Knee jerks", "3+"], ["Ankle jerks", "0"], ["Right big toe", "up"], ["Pin lost from", "T10"], ["Anal reflex", "0"], ["Bladder", "640 mL left"]];
var PRED = {
  root: ["normal", "weak", "2+", "0", "no answer", "L5", "0", "stays full"],
  tho: ["weak", "weak", "3+", "3+", "up", "T10", "present", "stays full"],
  con: ["normal", "weak", "2+", "0", "no answer", "S2", "0", "stays full"],
  two: ["weak", "weak", "3+", "0", "up", "T10", "0", "stays full"]
};
var OK = { root: [0, 1, 0, 1, 0, 0, 1, 1], tho: [1, 1, 1, 0, 1, 1, 0, 1], con: [0, 1, 0, 1, 0, 0, 1, 1], two: [1, 1, 1, 1, 1, 1, 1, 1] };
var ALL = function (h, t, l, f, g) { return { "hip-R": h, "hip-L": h, "thigh-R": t, "thigh-L": t, "leg-R": l, "leg-L": l, "foot-R": f, "foot-L": g == null ? f : g }; };
var MAP = {
  none: { weak: {}, pain: [], reflex: { knee: [2, 2], ankle: [2, 2], plantar: ["down", "down"] }, level: [] },
  root: { weak: { "leg-R@b": 2, "leg-L@b": 2, "foot-R": 1, "foot-L": 1 }, pain: ["L5-S4-5"], reflex: { knee: [2, 2], ankle: [0, 0] }, level: [] },
  tho: { weak: ALL(2, 2, 2, 2), pain: ["T10-S4-5"], reflex: { knee: [3, 3], ankle: [3, 3], plantar: ["up", "up"] }, level: ["T10"] },
  con: { weak: { "leg-R@b": 2, "leg-L@b": 2, "foot-R": 1, "foot-L": 1 }, pain: ["S2-S4-5"], reflex: { knee: [2, 2], ankle: [0, 0] }, level: [] },
  two: { weak: ALL(2, 2.7, 1, 1, .5), pain: ["T10-S4-5"], reflex: { knee: [3, 3], ankle: [0, 0], plantar: ["up", null] }, level: ["T10"] }
};
var CAP = [
  "Eight findings from his examination. Which spot on the way from the chest to the feet explains them?",
  "The roots at L4 to L5, where his MRI shows a narrow canal? They cannot make a knee jerk brisk. Four of eight.",
  "One spot in the thoracic cord, as in a myelitis? Then the ankle jerks would be brisk too, and the anal reflex present. Six of eight.",
  "Only the tip of the cord, the conus? Then hips, knees and trunk would be fine. Four of eight.",
  "No single spot does it. <b>Which two do?</b>",
  "His chart has an answer: a myelitis in the thoracic cord plus a narrow lumbar canal. All eight fit, but he needs two diseases.",
  "His scan has a shorter answer: one lesion without a gap, from T6 to the tip at L1. The narrow canal at L4 to L5 is a bystander."
];
var LV = ["T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12", "L1", "L2", "L3", "L4", "L5"];
F.define("cord-localize", {
  W: 1456, H: 556, narrow: { W: 1040, H: 1010 }, steps: 6, aria: "Eight findings from the examination, a spine from the side with three places that can be hurt, and a body map of the signs",
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, on = { root: false, tho: false, con: false }, shown = false, scan = false, free = false;
    /* ---- body map */
    var bx = { x: 0, y: 34, w: 396, h: 452 }, head = T(svg, 4, 20, "", { size: 22, bold: true, fill: C.navy }), body = null;
    /* the kit centres the reflex grades; "3+" at the ankles is wide and would touch the leg: move it out a little */
    function setBody(m, anim) { body.set(m, anim); var q = Array.from(svg.querySelectorAll(".ak-num")).filter(function (t) { return t.textContent === "3+"; }), y = q.reduce(function (a, t) { return Math.max(a, +t.getAttribute("y")); }, 0); q = m.reflex.ankle[0] === 3 ? q.filter(function (t) { return +t.getAttribute("y") === y; }) : []; var mid = q.reduce(function (a, t) { return a + +t.getAttribute("x") / q.length; }, 0); q.forEach(function (t) { t.setAttribute("transform", "translate(" + (+t.getAttribute("x") < mid ? -5 : 5) + " 0)"); }); }
    if (window.AnatomyKit && window.AnatomyKit.bodymap) body = window.AnatomyKit.bodymap(S("g", null, svg), { box: bx, legend: false, cols: {} });
    var lg = S("g", null, svg); S("rect", { x: 40, y: 514, width: 26, height: 18, fill: mix(C.crim, C.white, .45), stroke: C.slate, "stroke-width": 1.5 }, lg); T(lg, 74, 530, "weak", { size: 20, fill: C.muted }); var hp = X.uid("ht"), pt = S("pattern", { id: hp, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, X.defs); S("rect", { width: 7, height: 7, fill: C.white }, pt); S("rect", { width: 3, height: 7, fill: C.blue }, pt); S("rect", { x: 150, y: 514, width: 26, height: 18, fill: "url(#" + hp + ")", stroke: C.slate, "stroke-width": 1.5 }, lg); T(lg, 184, 530, "pin lost", { size: 20, fill: C.muted }); T(lg, 284, 530, "0, 3+ reflexes", { size: 20, fill: C.muted });
    /* ---- spine from the side */
    var sp = S("g", nar ? { transform: "translate(30 0)" } : null, svg), y0 = 14, dy = 37.6, ox = F.table([[0, 8], [110, 14], [230, 12], [330, 0], [430, -8], [500, -2], [556, 16]]), at = function (y) { return 512 + ox(y); };
    var BONE = mix(C.hair, C.white, .62), BL = mix(C.hair, C.slate, .5), yv = function (i) { return y0 + dy * (i + .5); };
    var cv = [], cb = []; for (var y = -6; y <= 556; y += 10) { cv.push([at(y) + 36, y]); cb.push([at(y) + 84, y]); }
    var cut = X.clip("M430 0H760V552H430Z"), sg = S("g", { "clip-path": cut }, sp); S("path", { d: F.poly(cv.concat(cb.slice().reverse()), true), fill: mix(C.sky, C.white, .84) }, sg);
    LV.concat(["S1"]).forEach(function (n, i) {
      var c = yv(i), x = at(c), h = dy * .5 - 4, w = 30 + i * .5; if (i < 13) { S("path", { d: "M" + F.r1(x - w) + " " + F.r1(c - h) + "Q" + F.r1(x - w + 7) + " " + c + " " + F.r1(x - w) + " " + F.r1(c + h) + "H" + F.r1(x + 30) + "Q" + F.r1(x + 26) + " " + c + " " + F.r1(x + 30) + " " + F.r1(c - h) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.8, "stroke-linejoin": "round" }, sg); }
      else S("path", { d: "M" + F.r1(x - w) + " " + F.r1(c - h) + "H" + F.r1(x + 30) + "L" + F.r1(x + 62) + " 600H" + F.r1(x + 10) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.8 }, sg);
      var yd = c - dy / 2, xd = at(yd); if (i) S("path", { d: "M" + F.r1(xd - w + 3) + " " + F.r1(yd - 3) + "H" + F.r1(xd + (i === 12 ? 40 : 29)) + "Q" + F.r1(xd + (i === 12 ? 47 : 33)) + " " + yd + " " + F.r1(xd + (i === 12 ? 40 : 29)) + " " + F.r1(yd + 3) + "H" + F.r1(xd - w + 3) + "Z", fill: mix(C.g2, C.white, .2), stroke: C.g3, "stroke-width": 1.2 }, sg);
      if (i < 13) S("path", { d: "M" + F.r1(x + 88) + " " + F.r1(c - 9) + "L" + F.r1(x + 128) + " " + F.r1(c + (i < 9 ? 8 : -3)) + "Q" + F.r1(x + 136) + " " + F.r1(c + (i < 9 ? 14 : 3)) + " " + F.r1(x + 126) + " " + F.r1(c + (i < 9 ? 17 : 10)) + "L" + F.r1(x + 88) + " " + F.r1(c + 7) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.8, "stroke-linejoin": "round" }, sg);
      if (i < 13) T(sp, 452, c + 7, n, { size: 20, fill: C.muted, anchor: "end" });
    });
    S("path", { d: F.spline([[at(434) + 90, 412], [at(446) + 74, 440], [at(446) + 74, 452], [at(460) + 90, 478]]), fill: mix(C.g2, C.white, .2), stroke: C.g3, "stroke-width": 1.2 }, sg);
    S("path", { d: F.poly(cv), fill: "none", stroke: C.slate, "stroke-width": 1.8 }, sg); S("path", { d: F.poly(cb), fill: "none", stroke: C.slate, "stroke-width": 1.8 }, sg);
    /* roots below the cord, squeezed at L4 to L5 */
    var tip = yv(8) + 2, sq = yv(11) + dy / 2; for (var k = 0; k < 5; k++) S("path", { d: F.spline([[at(tip - 30) + 58 + k, tip - 34], [at(370) + 50 + k * 5, 370], [at(sq) + 55 + k * 2.6, sq], [at(510) + 50 + k * 6, 510], [at(556) + 52 + k * 7, 560]]), fill: "none", stroke: mix(C.hair, C.slate, .55), "stroke-width": 1.8 }, sg);
    var wd = F.table([[0, 11], [yv(4), 11], [yv(6), 14], [yv(7), 13], [yv(7) + 16, 9], [tip - 6, 4], [tip, .6]]), L = [], R = []; for (y = -8; y <= tip; y += 6) { L.push([at(y) + 61 - wd(y), y]); R.push([at(y) + 61 + wd(y), y]); }
    var dC = F.poly(L.concat(R.slice().reverse()), true); S("path", { d: dC, fill: mix(C.g1, C.white, .15) }, sg); F.shade(X.defs, sg, dC, C.slate, 5, .07); var les = S("g", { "clip-path": X.clip(dC) }, sg);
    var M = { tho: X.g(les), con: X.g(les), root: X.g(sg), scan: X.g(les) };
    S("path", { d: F.spline([[at(yv(3)) + 44, yv(3) - 13], [at(yv(3)) + 62, yv(3) - 17], [at(yv(3)) + 80, yv(3) - 12], [at(yv(3)) + 80, yv(3) + 13], [at(yv(3)) + 60, yv(3) + 17], [at(yv(3)) + 44, yv(3) + 12]], true), fill: C.crim }, M.tho);
    S("path", { d: "M480 " + F.r1(yv(7) - 4) + "Q560 " + F.r1(yv(7) + 6) + " 640 " + F.r1(yv(7) - 4) + "V" + F.r1(tip + 6) + "H480Z", fill: C.crim }, M.con);
    S("path", { d: F.spline([[at(sq) + 49, sq - 13], [at(sq) + 61, sq - 16], [at(sq) + 72, sq - 12], [at(sq) + 72, sq + 12], [at(sq) + 60, sq + 16], [at(sq) + 48, sq + 12]], true), fill: C.crim, stroke: C.crimd, "stroke-width": 1.5 }, M.root);
    var sL = [], sR = []; for (y = yv(1) - 4; y <= tip - 3; y += 5) { var e = Math.min(1, (y - yv(1) + 6) / 26), q = wd(y) * .74 * e; sL.push([at(y) + 61 - q, y]); sR.push([at(y) + 61 + q, y]); } S("path", { d: F.poly(sL.concat(sR.reverse()), true), fill: C.crim }, M.scan);
    S("path", { d: F.poly(L.concat(R.slice().reverse()), true), fill: "none", stroke: C.slate, "stroke-width": 2, "stroke-linejoin": "round" }, sg);
    /* ---- the three places as buttons */
    var bxs = nar ? 742 : 712, pl = [["tho", yv(3), "Thoracic cord", "one spot"], ["con", yv(7) + 20, "Tip of the cord", "the conus"], ["root", sq, "Roots at L4 to L5", "the stenosis"]], B = {};
    pl.forEach(function (p) { var yy = p[1]; S("line", { x1: at(yy) + (p[0] === "root" ? 78 : 82) + (nar ? 30 : 0), y1: yy, x2: bxs - 6, y2: yy, stroke: C.muted, "stroke-width": 1.5 }, svg); B[p[0]] = X.button(bxs, yy, p[2], function () { free = true; on[p[0]] = !on[p[0]]; scan = false; shown = false; paint(true); X.cap("Say the eight signs first, then press <b>Test it</b>."); }, { size: 22 }); T(svg, bxs + 2, yy + 40, p[3], { size: 20, fill: C.muted }); });
    var scT = X.g(); F.label(scT, bxs, yv(5) + 8, "On his scan", "T6 to L1, 175 mm", { fill: C.crimd, to: [at(yv(5)) + 72 + (nar ? 30 : 0), yv(5)], from: [bxs - 6, yv(5)], line: C.crim });
    /* ---- the table */
    var tx = nar ? 20 : 950, tw = nar ? 1000 : 506, ty = nar ? 604 : 40, rh = nar ? 40 : 50, c1 = tx + (nar ? 380 : 176), c2 = tx + (nar ? 640 : 322), c3 = tx + tw - 14, tb = S("g", null, svg);
    T(tb, tx, ty, "Finding", { size: 20, bold: true, fill: C.navy }); T(tb, c1, ty, "Raymond", { size: 20, bold: true, fill: C.navy }); var hd = T(tb, c2, ty, "", { size: 20, bold: true, fill: C.navy }); S("line", { x1: tx, y1: ty + 14, x2: tx + tw, y2: ty + 14, stroke: C.navy, "stroke-width": 3 }, tb);
    var rows = ROW.map(function (r, i) { var yy = ty + 14 + rh * (i + .5) + 7; if (i) S("line", { x1: tx, y1: ty + 14 + rh * i, x2: tx + tw, y2: ty + 14 + rh * i, stroke: C.hair, "stroke-width": 1.5 }, tb); T(tb, tx, yy, r[0], { size: 22 }); T(tb, c1, yy, r[1], { size: 22, bold: true }); var g = X.g(tb), t = T(g, c2, yy, "", { size: 22 }), m = S("path", { fill: "none", "stroke-width": 3.4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); return { g: g, t: t, m: m, y: yy - 7 }; });
    S("line", { x1: tx, y1: ty + 14 + rh * 8, x2: tx + tw, y2: ty + 14 + rh * 8, stroke: C.navy, "stroke-width": 3 }, tb);
    var sum = X.g(tb), sn = T(sum, tx + tw, ty + 14 + rh * 8 + 44, "", { size: 34, bold: true, fill: C.navy, anchor: "end" }); sn.setAttribute("font-family", "Georgia,serif"); var st = T(sum, tx, ty + 14 + rh * 8 + 40, "Findings explained", { size: 22, fill: C.ink });
    var test = X.button(tx + tw, ty + 14 + rh * 8 + 34, "Test it", function () { shown = true; paint(true); var k = key(); X.cap(k === "none" ? "Nothing is hurt, so nothing is explained." : n8() + " of 8 findings explained." + (k === "two" ? on.tho && on.root && on.con ? " Fewer places would do." : on.root ? " Two diseases: that is how his chart reads it." : " Now look at the scan." : "")); X.emit("test", { score: n8(), sites: Object.keys(on).filter(function (s) { return on[s]; }) }); }, { anchor: "end", size: 22 });
    function key() { return on.tho && (on.con || on.root) ? "two" : on.tho ? "tho" : on.con ? "con" : on.root ? "root" : "none"; }
    function n8() { var k = key(); return k === "none" ? 0 : OK[k].reduce(function (a, b) { return a + b; }, 0); }
    function paint(anim) {
      var k = key(), any = k !== "none"; Object.keys(B).forEach(function (b) { B[b].setAttribute("aria-pressed", String(!!on[b])); M[b].classList.toggle("off", !on[b] || scan); }); M.scan.classList.toggle("off", !scan); scT.classList.toggle("off", !scan);
      if (body) setBody(!any && !free ? MAP.two : shown || !any ? MAP[k] : MAP.none, !!anim);
      F.setText(head, !any && !free ? "Raymond, examined" : !any ? "Nothing hurt" : shown ? "What this damage would do" : "What will be lost?"); F.setText(hd, any ? "Predicted" : "");
      rows.forEach(function (r, i) { F.setText(r.t, shown && any ? PRED[k][i] : "?"); var ok = any && OK[k][i]; r.t.setAttribute("fill", shown && any && !ok ? C.crimd : C.ink); r.m.setAttribute("d", !shown || !any ? "M0 0" : ok ? "M" + (c3 - 10) + " " + (r.y + 1) + "l6 7l12 -15" : "M" + (c3 - 8) + " " + (r.y - 7) + "l14 14m0 -14l-14 14"); r.m.setAttribute("stroke", ok ? C.navy : C.crim); r.g.classList.toggle("off", !any); });
      sum.classList.toggle("off", !(any && shown)); F.setText(sn, n8() + " of 8"); test.classList.toggle("hid", !(free && any && !shown)); st.setAttribute("opacity", 1);
    }
    return { step: function (n, anim) {
      free = false; scan = n === 6; on.root = n === 1 || n === 5; on.tho = n === 2 || n === 5 || n === 6; on.con = n === 3 || n === 6; var any = key() !== "none"; shown = any && !anim; paint(anim); if (n === 4) { free = true; paint(anim); free = false; F.setText(head, "Raymond, examined"); if (body) setBody(MAP.two, !!anim); }
      if (any && anim) { mv.after(1100, function () { shown = true; paint(true); rows.forEach(function (r, i) { r.g.classList.add("off"); mv.after(120 * i, function () { r.g.classList.remove("off"); }); }); }); }
      X.cap(CAP[n]);
    }, destroy: function () { if (body && body.stop) body.stop(); } };
  }
});
})();
/* ============================================================ cord-plumbing
   One pipe, nine months. The scene is AnatomyKit.spinefistula (one root sleeve, seen from behind). States 0 to 2: beside it the kit's view of the lower cord from the side and his own two pressures.
   From state 3 on the side view makes room for what happened to his legs each time.
   Measured: his blood pressure (148/86, mean 107; in the chair on day 3 96/58, mean 71) and the ratio of 74% between vein and artery in nine operations (Hassler 1989), so about 79 mm Hg.
   The outlined parts of the bars on stairs, when straining and after steroids are a drawing of the direction, not numbers. Why steroids hurt is suspected, not proven (Palermo 2026). */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, lerp = F.lerp;
var ST = [
  { p: { shunt: 0, swell: 0 }, lab: ["aorta", "segmental", "dural-art", "out", "coronal", "cord", "root"], a: 107, v: 10, gap: 1, side: 1 },
  { p: { shunt: 1, swell: .15 }, lab: ["shunt", "segmental", "coronal"], a: 107, v: 46, vt: "rising", side: 1, note: "The hole is in the sleeve of the T8 root (red mark in the side view)." },
  { p: { shunt: 1, swell: .6 }, lab: ["coronal", "edema"], a: 107, v: 79, gap: 1, side: 1, note: "The hole is at T8. The water collects in the tip of the cord and climbs from there." },
  { p: { shunt: 1, swell: .6 }, lab: [], a: 107, v: 79, row: 0, ask: 1 },
  { p: { shunt: 1, swell: .68, strain: .5 }, lab: [["coronal", "The vein fills", "it follows the artery"]], a: 107, v: 79, da: 18, dv: 14, row: 0 },
  { p: { shunt: 1, swell: .78, strain: 1 }, lab: [["coronal", "The vein is full", "its way out is closed"]], a: 107, v: 79, da: 14, dv: 26, row: 1 },
  { p: { shunt: 1, swell: 1, steroid: true, fluid: true }, lab: [["edema", "More fluid", "than ever before"]], a: 107, v: 79, da: 4, dv: 16, row: 2, sus: 1 },
  { p: { shunt: 1, swell: .4, treated: true }, lab: ["clip", ["coronal", "The vein is slack", "and blue again"]], a: 107, v: 10, row: 3 },
  { p: { shunt: 1, swell: .4, treated: true }, lab: [["coronal", "The vein is slack", "and blue again"]], a: 71, v: 10, row: 4, gap: 1 }
];
var ROWS = [
  ["Stairs, ladders", "follows the artery up", "heavy after two flights, fine after 5 minutes’ rest"],
  ["Lifting, straining", "cannot empty", "a 41 kg panel: much weaker within two days"],
  ["Steroids", "fuller still; not proven", "injected twice: 7, then 10 days worse; 1 g by vein: cannot stand after 27 h"],
  ["The clip, day 2", "no longer fed by an artery", "day 5: the first gain"],
  ["In the chair, day 3", "slack; the artery is low, 96/58", "hips from 2 to 1; lying flat, back to 2"]
];
var CAP = [
  "Blood reaches the cord through arteries and leaves by a vein on its back, out along a nerve root. The pressure in that vein is low.",
  "In the sleeve of the left T8 root an artery has opened straight into that vein. The blood turns around and runs into the cord.",
  "In nine operations the pressure in this vein was 74% of the arterial pressure [@Hassler1989]. For Raymond, 148/86, that is about 79 of 107 mm Hg. The cord cannot drain and swells.",
  "Now replay his nine months. <b>He climbs two flights of stairs. What happens in the vein, and in his legs?</b>",
  "Effort raises the arterial pressure, and the vein follows. Rest lowers both.",
  "He strains: the pressure in chest and belly rises, the veins back up, and the cord cannot empty. At the bedside ten seconds of straining made both legs tingle.",
  "Three times steroids, three times worse. Salt and water may fill the vein further; this is suspected, not proven [@Palermo2026].",
  "The clip cuts the vein off from the artery. The pressure is gone at once; the cord needs months.",
  "The day after, he sits up and the arterial pressure falls. A cord that has been starved for months feels that too. Lying flat brings it back."
];
F.define("cord-plumbing", {
  W: 1456, H: 556, narrow: { W: 980, H: 1090 }, steps: 8, aria: "The arteries and veins of the cord at one nerve root, two pressure bars, and a list of what happened to the patient's legs",
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, kit = null, host = S("g", null, svg), side = [];
    if (window.AnatomyKit && window.AnatomyKit.spinefistula) { try { kit = window.AnatomyKit.spinefistula(host, nar ? { w: 850, h: 540, plot: false, labelW: 168 } : { w: 1456, h: 540, plot: false }); if (!nar) { side = Array.prototype.slice.call(host.querySelectorAll("text")); if (kit.layers && kit.layers.side) side.push(kit.layers.side); side.forEach(function (e) { e.style.transition = "opacity .5s"; }); } } catch (e) { console.warn("cord-plumbing: " + e.message); } }
    T(svg, 664, 508, "Seen from behind:\nhis left is on the left", { size: 20, fill: C.muted });
    var ox = nar ? 20 : 884, oy = nar ? 560 : 0, wd = nar ? 940 : 572, R = S("g", { transform: "translate(" + ox + " " + oy + ")" }, svg), B = S("g", null, svg), BX = nar ? 20 : 1104, BW = nar ? 940 : 352;
    /* ---- two pressures */
    var bx = nar ? 118 : 84, bars = [["Artery", 8, mix(C.navy, C.white, .16)], ["Vein", 54, C.crim]].map(function (b) { T(B, 0, b[1] + 26, b[0], { size: 22, bold: true, fill: C.navy }); return { y: b[1], c: b[2], r: S("rect", { x: bx, y: b[1], height: 36, fill: b[2] }, B), o: S("rect", { y: b[1] + 1, height: 34, fill: "none", stroke: C.slate, "stroke-width": 2, "stroke-dasharray": "5 5" }, B), t: T(B, 0, b[1] + 26, "", { size: 22, bold: true, tab: true }) }; });
    S("path", { d: "M" + bx + " 0V98", stroke: C.navy, "stroke-width": 2 }, B); T(B, 0, 122, "mm Hg", { size: 20, fill: C.muted });
    var nt = X.g(B), ntT = T(nt, 0, 214, "", { size: 22, lh: 28 }), gp = X.g(B), gl = S("path", { fill: "none", stroke: C.navy, "stroke-width": 1.5 }, gp), gt = T(gp, 0, 130, "", { size: 20, fill: C.navy, anchor: "middle" });
    /* ---- his story, row by row */
    var c1 = nar ? 260 : 192, c2 = nar ? 560 : 330, y0 = 180, hd = X.g(R), HH = [64, 62, 90, 64, 84]; [["", 0], ["The vein", c1], ["His legs", c2]].forEach(function (h) { T(hd, h[1], y0 - 12, h[0], { size: 20, bold: true, fill: C.navy }); }); S("line", { x1: 0, y1: y0, x2: wd, y2: y0, stroke: C.navy, "stroke-width": 3 }, hd);
    var yy = y0, rows = ROWS.map(function (r, i) { var g = X.g(R), y = yy; if (i) S("line", { x1: 0, y1: y, x2: wd, y2: y, stroke: C.hair, "stroke-width": 1.5 }, g); T(g, 0, y + 27, r[0], { size: 20, bold: true, fill: C.navy }); var a = S("g", null, g); T(a, c1, y + 27, F.wrap(r[1], c2 - c1 - 14, 20), { size: 20, lh: 23 }); T(a, c2, y + 27, F.wrap(r[2], wd - c2, 20), { size: 20, lh: 23 }); var q = T(g, c1, y + 27, "?", { size: 20, bold: true, fill: C.crimd }), hit = S("rect", { x: -4, y: y, width: wd + 8, height: HH[i], fill: C.white, "fill-opacity": 0, "class": "cf-hit" }, g); hit.addEventListener("click", function () { mv.clear(); scene(ST[i + 4], true); X.cap(CAP[i + 4]); }); yy += HH[i]; return { g: g, a: a, q: q, y: y }; });
    var cur = { a: 107, v: 10, da: 0, dv: 0, x: BX, w: BW };
    function bar(s) {
      var wd = s.w, sc = (wd - bx - 12) / 140; B.setAttribute("transform", "translate(" + F.r1(s.x) + " " + oy + ")");
      var L = [[s.a, s.da], [s.v, s.dv]]; bars.forEach(function (b, i) { var w = L[i][0] * sc, d = L[i][1] * sc; b.r.setAttribute("width", F.r1(Math.max(0, w))); b.o.setAttribute("x", F.r1(bx + w)); b.o.setAttribute("width", F.r1(Math.max(0, d - 1))); b.o.setAttribute("opacity", d > 2 ? 1 : 0); b.t.setAttribute("x", F.r1(bx + w + (w > 90 ? -10 : 10))); b.t.setAttribute("text-anchor", w > 90 ? "end" : "start"); b.t.setAttribute("fill", w > 90 ? C.white : C.navy); });
      var hot = Math.min(1, Math.max(0, (s.v - 10) / 40)); bars[1].r.setAttribute("fill", mix(C.sky, C.crim, hot)); var xa = bx + s.a * sc, xv = bx + s.v * sc; gl.setAttribute("d", "M" + F.r1(xv) + " 98V106H" + F.r1(xa) + "V98"); if (gt.textContent) { var ln = gt.querySelectorAll("tspan"), w = Math.max.apply(null, (ln.length ? Array.prototype.map.call(ln, function (e) { return e.textContent; }) : [gt.textContent]).map(function (q) { return F.textW(q, 20); })) / 2, gx = F.r1(F.clamp((xa + xv) / 2, w + 70, wd - w)); gt.setAttribute("x", gx); ln.forEach(function (e) { e.setAttribute("x", gx); }); }
    }
    function scene(s, anim) {
      var t = { a: s.a, v: s.v, da: s.da || 0, dv: s.dv || 0, x: s.side && !nar ? BX : ox, w: s.side && !nar ? BW : wd }, f = Object.assign({}, cur); if (anim) mv.tween(900, function (k) { ["a", "v", "da", "dv", "x", "w"].forEach(function (n) { cur[n] = lerp(f[n], t[n], k); }); bar(cur); }); else { cur = t; bar(cur); }
      F.setText(bars[0].t, String(s.a)); F.setText(bars[1].t, s.vt || (s.v < 20 ? "low" : "about " + s.v)); gp.classList.toggle("off", !s.gap); side.forEach(function (e) { e.style.opacity = s.side ? 1 : 0; }); nt.classList.toggle("off", !s.note || nar); if (s.note) F.setText(ntT, F.wrap(s.note, BW, 22)); F.setText(gt, F.wrap(!s.gap ? "" : s.v > 20 ? s.a - s.v + " left to push blood through the cord" : s.a > 100 ? "plenty left to push blood through the cord" : "less left than when he lies flat", t.w - 90, 20)); bar(cur);
      if (kit) { kit.unlabel(); kit.set(Object.assign({ shunt: 0, strain: 0, swell: 0, treated: false, steroid: false, fluid: false }, s.p), !!anim); s.lab.forEach(function (l) { if (Array.isArray(l)) kit.label(l[0], l[1], undefined, { s: l[2] }); else kit.label(l); }); }
      rows.forEach(function (r, i) { r.g.classList.toggle("dim", s.row != null && i !== s.row); });
    }
    return { step: function (n, anim) {
      var s = ST[n]; hd.classList.toggle("off", n < 3); rows.forEach(function (r, i) { r.g.classList.toggle("off", n < 3 || i > s.row); r.a.style.opacity = s.ask && i === s.row ? 0 : 1; r.a.style.transition = "opacity .5s"; r.q.style.opacity = s.ask && i === s.row ? 1 : 0; }); scene(s, anim); X.cap(CAP[n]);
    }, destroy: function () { if (kit && kit.stop) kit.stop(); } };
  }
});
})();
/* ============================================================ cord-look
   Look again. His own scan (pictures s_whole_t2, s_t2_sag, s_t1post_sag, s_ax_t2_T5, s_ax_t2_T10 of the imaging agent) beside the outside report, word for word.
   A loupe runs down the back of the cord in thirty seconds; the room clicks what does not belong; then the 32 vessel cuts are ringed one by one (positions from img/manifest_sp.json). */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, clamp = F.clamp, lerp = F.lerp;
var V = [[928,623],[915,722],[965,912],[952,983],[960,1153],[958,1233],[969,1256],[962,1288],[988,1320],[989,1412],[966,1510],[967,1574],[978,1642],[968,1723],[964,1802],[960,1912],[962,1944],[955,1969],[960,2017],[965,2052],[962,2086],[954,2165],[949,2167],[951,2204],[953,2229],[948,2279],[973,2328],[946,2383],[956,2483],[887,2704],[889,2708],[847,2828]];
var LEV = [["T5", 301], ["T6", 602], ["T7", 907], ["T8", 1231], ["T9", 1548], ["T10", 1893], ["T11", 2247], ["T12", 2653], ["L1", 3076]];
var REP = [["Outside report, day −12", 1], ["Abnormal increased T2 signal in the spinal cord from T6 to the conus medullaris with mild expansion. Patchy intramedullary enhancement. Cervical cord normal. No epidural collection or cord compression. Moderate L4-L5 central canal stenosis.", 0], ["Impression: longitudinally extensive transverse myelitis, T6 to conus. Correlate with AQP4 and MOG antibodies. Moderate L4-L5 stenosis.", 0]];
var FILM = [["Bright center of the cord, T6 to its tip at L1", "in the report"], ["Dark winding vessels behind the cord, T7 to T12", "not in the report"], ["One segment at T9 that does not enhance, 19 mm", "not in the report"]];
var CAP = [
  "The report came with the transfer. The film stayed in Diane’s handbag. Read the report first.",
  "Now the film. You have thirty seconds: follow the back of the cord from top to bottom and <b>click on anything that does not belong.</b>",
  "This is what the report saw: water in the middle of the cord, from T6 down to its tip.",
  "And this is what it did not mention: black dots in the white fluid behind the cord. Blood that moves gives no signal, so a vessel looks black. A winding vessel is cut again and again.",
  "Side by side: at T5 the fluid behind the cord is clean. At T10 it is full of dots.",
  "The same two levels cut across, front at the top: a clean white ring at T5, a bright cord with dark dots behind it at T10.",
  "After contrast the swollen cord lights up in patches, and one segment at T9 stays dark. This missing piece was seen in 19 of 44 enhancing cords with such vessels and in none of 144 others [@Zalewski2018a].",
  "Both findings were on the first film, twelve days before anyone looked for them."
];
F.define("cord-look", {
  W: 1456, H: 556, narrow: { W: 980, H: 960 }, steps: 7, aria: "MRI of the patient's whole spine from the side, a magnified view that can be moved, and the outside report", capLines: 2,
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, url = function (f) { return window.CONSULT && window.CONSULT.url ? window.CONSULT.url("img/" + f) : "img/" + f; }, Ht = 556;
    var win = function (parent, x, y, w, h, vb) { var s = S("svg", { x: x, y: y, width: w, height: h, viewBox: vb, preserveAspectRatio: "xMidYMid slice", style: "overflow:hidden" }, parent); S("rect", { x: -4000, y: -4000, width: 12000, height: 12000, fill: "#000" }, s); return s; }, pic = function (s, f, w, h) { return S("image", { href: url(f), x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none" }, s); };
    /* ---- the whole spine, with the field of the loupe */
    var ww = Ht * 1140 / 3480, whole = win(svg, 0, 0, ww, Ht, "0 0 1140 3480"); pic(whole, "s_whole_t2.webp", 1140, 3480); var tow = function (u, v) { return [(68 - 6 + .0714 * u) / .16667, (110 + 96 + .0714 * v) / .16667]; };
    var marks = V.map(function (p) { var q = tow(p[0], p[1]); return S("circle", { cx: q[0], cy: q[1], r: 17, fill: "none", stroke: C.crim, "stroke-width": 9, opacity: 0 }, whole); }), sigB = X.g(whole); S("path", { d: "M640 1470H610V2450H640", fill: "none", stroke: "#fff", "stroke-width": 10 }, sigB);
    var fr = S("rect", { fill: "#000", "fill-opacity": 0, stroke: "#fff", "stroke-width": 9, "class": "cf-grab" }, whole);
    /* ---- the loupe */
    var lx = 206, lw = nar ? 774 : 620, Z = 1.28, VW = lw * Z, VH = Ht * Z, U0 = 470, lp = X.g(), lo = win(lp, lx, 0, lw, Ht, "0 0 794 712"), t2 = pic(lo, "s_t2_sag.webp", 1456, 3500), t1 = pic(lo, "s_t1post_sag.webp", 1456, 3500); t1.style.transition = "opacity .6s"; t1.style.opacity = 0;
    var lvG = S("g", null, lo); var lvT = LEV.map(function (l) { return [T(lvG, 496, l[1] + 9, l[0], { size: 28, bold: true, fill: "#fff", halo: "#000", hw: 5 }), l[1]]; });
    var rings = V.map(function (p) { return S("circle", { cx: p[0], cy: p[1], r: 19, fill: "none", stroke: C.crim, "stroke-width": 4.5, opacity: 0 }, lo); }), mine = S("g", null, lo), sigL = X.g(lo), miss = X.g(lo); [1440, 1560, 1680].forEach(function (v) { F.arrow(sigL, 742, v + 26, 812, v, { color: "#fff", w: 3.5, head: 17 }); }); T(sigL, 730, 1594, "bright\ncenter", { size: 28, bold: true, fill: "#fff", anchor: "end", halo: "#000", hw: 5 });
    S("path", { d: "M1012 1412H1032V1684H1012", fill: "none", stroke: "#fff", "stroke-width": 4 }, miss); T(miss, 1044, 1540, "does not\nenhance", { size: 28, bold: true, fill: "#fff", halo: "#000", hw: 6 });
    var hit = S("rect", { x: 0, y: 0, width: 1456, height: 3500, fill: "#000", "fill-opacity": 0, "class": "cf-grab" }, lo), v0 = 40;
    function pan(v) { v0 = clamp(v, 0, 3500 - VH); lvT.forEach(function (l) { l[0].style.display = l[1] > v0 - 20 && l[1] < v0 + VH + 10 ? "" : "none"; }); lo.setAttribute("viewBox", U0 + " " + F.r1(v0) + " " + F.r1(VW) + " " + F.r1(VH)); var a = tow(U0, v0), b = tow(U0 + VW, v0 + VH); fr.setAttribute("x", F.r1(a[0])); fr.setAttribute("y", F.r1(a[1])); fr.setAttribute("width", F.r1(b[0] - a[0])); fr.setAttribute("height", F.r1(b[1] - a[1])); }
    /* ---- two pictures side by side */
    var pair = function (f, w, h, A, B, la, lb) { var g = X.g(); [[A, la], [B, lb]].forEach(function (q, i) { var pw = (lw - 12) / 2, x = lx + i * (pw + 12), s = win(g, x, 0, pw, i || 1 ? Ht - 74 : Ht, q[0].join(" ")); pic(s, f[i] || f[0], w, h); (q[2] || []).forEach(function () {}); T(g, x, Ht - 44, i ? "b" : "a", { size: 24, bold: true, fill: C.navy }); T(g, x + 24, Ht - 44, q[1], { size: 22, fill: C.ink }); }); return g; };
    var sagP = pair(["s_t2_sag.webp"], 1456, 3500, [700, 40, 330, 523], [720, 1660, 330, 523], "T5: clean fluid", "T10: black dots"), axP = pair(["s_ax_t2_T5.webp", "s_ax_t2_T10.webp"], 1440, 1440, [450, 250, 540, 856], [450, 250, 540, 856], "T5, cut across", "T10, cut across");
    [[lx + 6, "R"], [lx + lw / 2 - 30, "L"], [lx + lw / 2 + 12, "R"], [lx + lw - 24, "L"]].forEach(function (q) { T(axP, q[0], 28, q[1], { size: 22, bold: true, fill: "#fff" }); });
    /* ---- report and film */
    var rx = nar ? 0 : 862, ry = nar ? 596 : 24, rw = nar ? 960 : 590, y = ry, R = S("g", null, svg); REP.forEach(function (p) { var l = F.wrap(p[0], rw, 21, !!p[1]); T(R, rx, y, l, { size: p[1] ? 22 : 21, bold: !!p[1], fill: p[1] ? C.navy : C.ink, lh: 27 }); y += l.length * 27 + (p[1] ? 4 : 10); });
    var fy = nar ? y + 18 : 346, fg = X.g(R); T(fg, rx, fy, "On the film", { size: 22, bold: true, fill: C.navy }); S("line", { x1: rx, y1: fy + 13, x2: rx + rw, y2: fy + 13, stroke: C.navy, "stroke-width": 3 }, fg);
    var items = FILM.map(function (f, i) { var g = X.g(R), yy = fy + 43 + i * 60; if (i) S("line", { x1: rx, y1: yy - 26, x2: rx + rw, y2: yy - 26, stroke: C.hair, "stroke-width": 1.5 }, g); T(g, rx, yy, f[0], { size: 21, bold: i > 0, fill: i ? C.crimd : C.ink }); T(g, rx, yy + 23, f[1], { size: 20, fill: C.muted }); return g; });
    /* ---- the thirty seconds */
    var tg = X.g(R), num = T(tg, rx, fy + 74, "30", { size: 84, bold: true, fill: C.navy, tab: true }); num.setAttribute("font-family", "Georgia,serif"); T(tg, rx + 116, fy + 46, "seconds", { size: 22, fill: C.muted }); var fnd = T(tg, rx + 116, fy + 74, "", { size: 22, fill: C.ink }), tb = S("rect", { x: rx, y: fy + 104, height: 5, width: rw, fill: C.navy }, tg), got = {}, nGot = 0, run = null, state = 0;
    function count() { F.setText(fnd, nGot ? nGot + (nGot === 1 ? " vessel marked" : " vessels marked") : "nothing marked yet"); }
    function stopRun() { if (run) run.off = true; run = null; }
    function click(u, v) { if (state !== 1 && state !== 0) return; var best = -1, bd = 30; V.forEach(function (p, i) { var d = Math.hypot(p[0] - u, p[1] - v); if (d < bd) { bd = d; best = i; } }); if (best >= 0) { if (!got[best]) { got[best] = 1; nGot++; rings[best].setAttribute("opacity", 1); } } else { var x = S("path", { d: "M" + (u - 8) + " " + (v - 8) + "l16 16m0 -16l-16 16", stroke: "#fff", "stroke-width": 2.5, opacity: .8 }, mine); setTimeout(function () { x.remove(); }, 900); } count(); X.emit("mark", { hit: best >= 0, marked: nGot }); }
    var d0 = null; F.drag(svg, hit, function (x, y2, ph) { if (ph === "start") { d0 = { y: y2, v: v0, x: x, m: 0 }; return; } if (!d0) return; d0.m = Math.max(d0.m, Math.hypot(x - d0.x, y2 - d0.y)); if (d0.m > 6) { stopRun(); pan(d0.v - (y2 - d0.y) * Z); } if (ph === "end") { if (d0.m <= 6) click(U0 + (x - lx) * Z, v0 + y2 * Z); d0 = null; } });
    F.drag(svg, fr, function (x, y2) { stopRun(); var z = y2 / Ht * 3480; pan((z * .16667 - 206) / .0714 - VH / 2); });
    return { step: function (n, anim) {
      state = n; stopRun(); mine.innerHTML = ""; var two = n === 4 || n === 5; lp.classList.toggle("off", two); sagP.classList.toggle("off", n !== 4); axP.classList.toggle("off", n !== 5); fr.style.display = two ? "none" : ""; t1.style.opacity = n === 6 ? 1 : 0; miss.classList.toggle("off", n !== 6);
      if (n < 2) { got = {}; nGot = 0; } fg.classList.toggle("off", n < 2); items.forEach(function (g, i) { var on = i === 0 ? n >= 2 : i === 1 ? n >= 3 : n >= 6; g.classList.toggle("off", !on); g.classList.toggle("dim", on && n < 7 && !((i === 0 && n === 2) || (i === 1 && n >= 3 && n <= 5) || (i === 2 && n === 6))); }); tg.classList.toggle("off", n !== 1); sigB.classList.toggle("off", n !== 2); sigL.classList.toggle("off", n !== 2);
      var all = n >= 3; rings.forEach(function (r, i) { r.setAttribute("opacity", (all && n !== 6) || got[i] ? 1 : 0); }); marks.forEach(function (r) { r.setAttribute("opacity", all ? 1 : 0); });
      if (n === 0) pan(40); if (n === 2) { if (anim) { var a = v0; mv.tween(1100, function (t) { pan(lerp(a, 1200, t)); }); } else pan(1200); } if (n === 6) pan(1200); if (n === 7) pan(1560);
      if (n === 1) { count(); F.setText(num, "30"); tb.setAttribute("width", rw); if (mv.still) pan(1200); else { pan(40); run = mv.tween(30000, function (t) { if (!d0) pan(lerp(40, 2400, t)); F.setText(num, String(Math.max(0, Math.ceil(30 * (1 - t))))); tb.setAttribute("width", F.r1(rw * (1 - t))); }, { ease: "lin", done: function () { run = null; X.cap("Time. <b>What did you see?</b> " + (nGot ? "You marked " + nGot + (nGot === 1 ? " vessel." : " vessels.") : "Drag the picture and look again, if you like.")); } }); } }
      if (n === 3) { if (!anim) pan(1560); else { rings.concat(marks).forEach(function (r) { r.setAttribute("opacity", 0); }); var b = v0; mv.tween(700, function (t) { pan(lerp(b, 500, t)); }); V.forEach(function (p, i) { mv.after(820 + (p[1] - 620) * 2.05, function () { rings[i].setAttribute("opacity", 1); marks[i].setAttribute("opacity", 1); }); }); mv.tween(4300, function (t) { pan(lerp(500, 2300, t)); }, { delay: 900, ease: "lin", done: function () { mv.tween(900, function (t) { pan(lerp(2300, 1560, t)); }); } }); } }
      X.cap(CAP[n]);
    } };
  }
});
})();
/* ============================================================ cord-four
   Four long cord lesions side by side, drawn from the side and cut across: aquaporin-4 disease (NMOSD), MOG antibody disease, Raymond, sarcoidosis.
   Blue = water (bright on T2), crimson = leak of contrast, black = moving blood. The cord is drawn about 2.5 times wider than life in the side view.
   Sources: Dubey 2019 (length, gray matter only, no enhancement, conus), Zalewski 2017 (ring in 50 of 156 attacks), Flanagan 2016 and Zalewski 2016 (dorsal subpial enhancement, trident), Lindenholz 2014 (conus in 41 of 48), Zalewski 2018 (missing piece in 19 of 44). */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix;
var NAMES = ["C2", "C3", "C4", "C5", "C6", "C7", "T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12", "L1", "L2"], IX = {}; NAMES.forEach(function (n, i) { IX[n] = i; });
var CAUSE = [
  { k: "nmo", n: "NMOSD", s: "aquaporin-4 antibody", lv: "cervical", at: "C6", facts: ["Contrast makes a ring in 32%", "of attacks.", "Test: AQP4 antibody"], no: "Not a. The water sits high in the neck, it has a ring of contrast, and the fluid behind the cord is clean." },
  { k: "mog", n: "MOG disease", s: "MOG antibody", lv: "thoracic", at: "T11", facts: ["Gray matter only; contrast is", "usually absent.", "Test: MOG antibody"], no: "Not b. A thin line in the gray matter, twice, and no contrast at all." },
  { k: "him", n: "Raymond", s: "abnormal vessels", lv: "thoracic", at: "T10", facts: ["Reaches the tip in 85%. Contrast", "with a missing piece in 43%.", "Test: spinal angiogram"], yes: "Yes, c. Water down to the tip of the cord, black dots behind it, and patchy contrast with one piece missing." },
  { k: "sar", n: "Sarcoidosis", s: "", lv: "thoracic", at: "T2", facts: ["Contrast under the back surface,", "over 2 or more vertebrae.", "Test: chest CT, biopsy"], no: "Not d. The contrast lines the back surface of the cord, and the lowest cord is spared." }
];
var CAP = [
  "Four patients. In each the cord holds water over three or more vertebrae, and each could be called longitudinally extensive transverse myelitis.",
  "Cut the cord across. Where does the water sit: in the whole center, in the gray matter only, close to the back?",
  "After contrast: a ring, nothing, patches with a gap, a line along the back.",
  "<b>One of these four is Raymond. Which one?</b> Think of his film.",
  "Water down to the tip of the cord, black dots behind it, and contrast with one piece missing.",
  "Length alone does not name the cause. The place of the water, the contrast and the back of the cord do [@Dubey2019 @Flanagan2016 @Zalewski2017 @Lindenholz2014 @Zalewski2018a].",
  "The same drawing in the grays of a scan. On T2 water is white and moving blood black; on T1 only the contrast is white."
];
F.define("cord-four", {
  W: 1456, H: 556, narrow: { W: 1020, H: 1100 }, steps: 6, aria: "Four spinal cords drawn from the side and in cross-section, each with a long lesion, lettered a to d",
  build: function (X) {
    var svg = X.svg, nar = X.narrow, st = 0, bl = function (sd) { var id = X.uid("f"), f = S("filter", { id: id, filterUnits: "userSpaceOnUse", x: -400, y: -300, width: 1000, height: 1100 }, X.defs); S("feGaussianBlur", { stdDeviation: sd }, f); return "url(#" + id + ")"; }, B3 = bl(1.6), B8 = bl(9), B5 = bl(5);
    /* outlines of the cord come from the anatomy kit */
    var SH = {}, tmp = S("svg", { width: 10, height: 10, style: "position:absolute;visibility:hidden" }); svg.parentNode.appendChild(tmp); ["cervical", "thoracic"].forEach(function (l) { var o = null; if (window.AnatomyKit) { try { var f = window.AnatomyKit.cordsection(S("g", null, tmp), { level: l, surround: "none", box: { x: 0, y: 0, w: 300, h: 200 }, cols: {} }); o = { wm: f.parts.wm.els[0].e || f.parts.wm.els[0], gm: f.parts.gm.els[0].e || f.parts.gm.els[0] }; o = { wm: o.wm.getAttribute("d"), gm: o.gm.getAttribute("d") }; f.stop(); } catch (e) { o = null; } } SH[l] = o || { wm: "M-170 0A170 122 0 1 0 170 0A170 122 0 1 0 -170 0Z", gm: "M-90 -60C-40 -80 -40 -10 0 -10C40 -10 40 -80 90 -60C70 0 60 80 40 90C20 60 -20 60 -40 90C-60 80 -70 0 -90 -60Z" }; }); tmp.remove();
    var BONE = mix(C.hair, C.white, .62), BL = mix(C.hair, C.slate, .5), WAT = mix(C.sky, C.blue, .12), CSF = mix(C.sky, C.white, .84);
    var cols = CAUSE.map(function (c, i) {
      var ox = nar ? 50 + (i % 2) * 505 : 46 + i * 354, oy = nar ? Math.floor(i / 2) * 548 : 0, g = S("g", { transform: "translate(" + ox + " " + oy + ")" }, svg), q = { g: g, c: c };
      T(g, 0, 22, "abcd"[i], { size: 26, bold: true, fill: C.navy }); q.name = X.g(g); T(q.name, 26, 22, c.n, { size: 24, bold: true, fill: c.k === "him" ? C.crimd : C.navy }); T(q.name, 32 + F.textW(c.n, 24, true), 22, c.s, { size: 20, fill: C.muted });
      /* ---- side view, front on the left */
      var y0 = 40, dy = 20, sg = S("g", { "data-p": "w" }, g), off = F.table([[0, 0], [70, -7], [150, 7], [260, 15], [340, 6], [400, -5]]), cx = function (y) { return 70 + off(y - y0); }, yv = function (n) { return y0 + dy * (IX[n] + .5); }, yb = y0 + dy * 20, tip = yv("L1") + 2, CW = 25;
      var a = [], b = [], l = [], r = [], y, swl = c.k === "nmo" ? [yv("C4"), yv("T2"), 3.2] : c.k === "him" ? [yv("T8"), yv("T12"), 2.6] : c.k === "sar" ? [yv("C7"), yv("T4"), 2.6] : [0, 0, 0], hw = function (y) { var e = swl[2] ? swl[2] * Math.max(0, 1 - Math.pow((y - (swl[0] + swl[1]) / 2) / ((swl[1] - swl[0]) * .8), 2)) : 0; return (y < tip - 36 ? 13.4 : y < tip ? 13.4 * Math.pow((tip - y) / 36, .7) : 0) + e; };
      for (y = y0 - 4; y <= yb; y += 4) { a.push([cx(y) - CW, y]); b.push([cx(y) + CW, y]); } for (y = y0 - 4; y <= tip; y += 3) { l.push([cx(y) - hw(y), y]); r.push([cx(y) + hw(y), y]); }
      S("rect", { x: 2, y: 34, width: nar ? 162 : 141, height: 412, fill: "#0B0D10", "data-r": "bg", opacity: 0 }, sg); S("path", { d: F.poly(a.concat(b.slice().reverse()), true), fill: CSF, "data-r": "csf" }, sg);
      NAMES.forEach(function (n, k) { var m = y0 + dy * (k + .5), h = dy / 2 - 2, x = cx(m) - CW, w = 25 + k * .75; S("path", { d: "M" + F.r1(x - w) + " " + F.r1(m - h) + "Q" + F.r1(x - w + 5) + " " + F.r1(m) + " " + F.r1(x - w) + " " + F.r1(m + h) + "H" + F.r1(x - 2) + "Q" + F.r1(x - 5) + " " + F.r1(m) + " " + F.r1(x - 2) + " " + F.r1(m - h) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.4, "stroke-linejoin": "round", "data-r": "bone" }, sg); S("path", { d: "M" + F.r1(x + CW * 2 + 3) + " " + F.r1(m - 5) + "L" + F.r1(x + CW * 2 + 27) + " " + F.r1(m + 2) + "Q" + F.r1(x + CW * 2 + 31) + " " + F.r1(m + 6) + " " + F.r1(x + CW * 2 + 25) + " " + F.r1(m + 8) + "L" + F.r1(x + CW * 2 + 3) + " " + F.r1(m + 4) + "Z", fill: BONE, stroke: BL, "stroke-width": 1.4, "stroke-linejoin": "round", "data-r": "bone" }, sg); });
      if (nar ? i % 2 === 0 : i === 0) ["C2", "T1", "T6", "T12"].forEach(function (n) { T(g, -8, yv(n) + 7, n, { size: 20, fill: C.muted, anchor: "end" }); });
      for (var k = 0; k < 5; k++) S("path", { d: F.spline([[cx(tip - 14) - 4 + k * 2, tip - 14], [cx(tip + 16) - 10 + k * 5, tip + 14], [cx(yb) - 14 + k * 7, yb]]), fill: "none", stroke: mix(C.hair, C.slate, .5), "stroke-width": 1.3, "data-r": "root" }, sg);
      var d = F.poly(l.concat(r.slice().reverse()), true); S("path", { d: d, fill: mix(C.g1, C.white, .1), "data-r": "wm" }, sg); F.shade(X.defs, sg, d, C.slate, 5, .05).setAttribute("data-r", "line"); var clip = X.clip(d), wat = S("g", { "clip-path": clip }, sg), leak = S("g", null, X.g(sg)), lk = S("g", { "clip-path": clip }, leak); q.leakS = leak.parentNode; q.leakI = leak;
      var strip = function (from, to, w, dx, col, par, fl) { var p1 = [], p2 = []; for (var y = from; y <= to; y += 3) { var e = Math.min(1, (y - from + 3) / 16, (to - y + 3) / 16), z = Math.min(hw(y) + 1, w) * Math.sqrt(e); p1.push([cx(y) + dx - z, y]); p2.push([cx(y) + dx + z, y]); } return S("path", { d: F.poly(p1.concat(p2.reverse()), true), fill: col, filter: fl || B3, "data-r": col === WAT ? "water" : "leak" }, par); };
      if (c.k === "nmo") { strip(yv("C2") + 4, yv("T4"), 12.4, 0, WAT, wat); S("path", { d: F.spline([[cx(yv("C5")), yv("C5") - 12], [cx(yv("C6")) + 8.5, yv("C6")], [cx(yv("T1")) + 8, yv("T1") - 6], [cx(yv("T1")), yv("T1") + 10], [cx(yv("C7")) - 8.5, yv("C7")], [cx(yv("C6")) - 8, yv("C6") - 6]], true), fill: "none", stroke: C.crim, "stroke-width": 4 }, lk); }
      if (c.k === "mog") { strip(yv("C4"), yv("C6") + 6, 3.6, 0, WAT, wat); strip(yv("T9"), tip - 6, 3.8, 0, WAT, wat); }
      if (c.k === "sar") { strip(yv("C6"), yv("T6"), 10.4, 0, WAT, wat); var sp = []; for (y = yv("C7"); y <= yv("T4"); y += 4) sp.push([cx(y) + hw(y) - 2, y]); S("path", { d: F.poly(sp), fill: "none", stroke: C.crim, "stroke-width": 6.5, "stroke-linecap": "round" }, lk); S("path", { d: "M" + F.r1(cx(yv("T1"))) + " " + yv("T1") + "V" + yv("T3"), stroke: C.crim, "stroke-width": 2.6, "stroke-linecap": "round" }, lk); }
      if (c.k === "him") { strip(yv("T6") - 4, tip - 3, 9.6, 0, WAT, wat); strip(yv("T7") - 4, yv("T8") + 8, 7.2, 0, C.crim, lk); strip(yv("T10") - 8, yv("T11") + 8, 7.2, 0, C.crim, lk); }
      S("path", { d: d, fill: "none", stroke: C.slate, "stroke-width": 1.8, "stroke-linejoin": "round", "data-r": "line" }, sg); S("path", { d: F.poly(a) + F.poly(b), fill: "none", stroke: C.slate, "stroke-width": 1.4, "data-r": "line" }, sg);
      if (c.k === "him") for (k = 0; k < 14; k++) { y = yv("T7") - 6 + k * 8.3; S("circle", { cx: F.r1(cx(y) + hw(y) + 5 + (k % 3 === 1 ? 1.6 : 0)), cy: F.r1(y), r: k % 4 === 2 ? 3.4 : 2.7, fill: C.ink, "data-r": "ves" }, sg); }
      /* the level of the cross-section */
      q.cutL = X.g(sg); var yc = yv(c.at); S("path", { d: "M" + F.r1(cx(yc) + CW + 6) + " " + F.r1(yc) + "H" + F.r1(cx(yc) + CW + 38), stroke: C.navy, "stroke-width": 2, "data-r": "mark" }, q.cutL); S("path", { d: F.poly([[cx(yc) + CW - 4, yc], [cx(yc) + CW + 8, yc - 5.5], [cx(yc) + CW + 8, yc + 5.5]], true), fill: C.navy, "data-r": "markf" }, q.cutL);
      /* ---- cut across: water above, contrast below */
      var sh = SH[c.lv], sc = c.lv === "cervical" ? .315 : .47, axx = nar ? 312 : 244, dur = c.lv === "cervical" ? [314, 238] : [210, 168];
      ["w", "k"].forEach(function (m, j) {
        var h = q["ax" + m] = X.g(g), z = S("g", { "data-p": m, transform: "translate(" + axx + " " + (j ? 324 : 128) + ") scale(" + sc + ")" }, h), id = X.uid("c"); S("path", { d: sh.wm }, S("clipPath", { id: id }, X.defs)); S("rect", { x: -98 / sc, y: -84 / sc, width: 198 / sc, height: 178 / sc, fill: "#0B0D10", "data-r": "bg", opacity: 0 }, z); S("ellipse", { cx: 0, cy: c.lv === "cervical" ? 18 : 14, rx: dur[0], ry: dur[1], fill: CSF, stroke: C.slate, "stroke-width": 1.8 / sc, "data-r": "csf" }, z);
        S("path", { d: sh.wm, fill: mix(C.g1, C.white, .15), "data-r": "wm" }, z); S("path", { d: sh.gm, fill: mix(C.g2, C.g1, .2), "data-r": "gm" }, z); S("path", { d: "M0 " + (c.lv === "cervical" ? -126 : -108) + "V-34", stroke: C.slate, "stroke-width": 1.6 / sc, "stroke-opacity": .7, "data-r": "line" }, z); S("circle", { cx: 0, cy: c.lv === "cervical" ? -158 : -136, r: 4.6 / sc, fill: C.white, stroke: C.slate, "stroke-width": 1.8 / sc, "data-r": "ves" }, z); var in_ = S("g", { "clip-path": "url(#" + id + ")" }, z);
        if (!j) { if (c.k === "mog") S("path", { d: sh.gm, fill: WAT, filter: B5, "data-r": "water" }, in_); else S("ellipse", { cx: 0, cy: c.k === "sar" ? 14 : 2, rx: c.k === "nmo" ? 190 : c.k === "him" ? 116 : 118, ry: c.k === "nmo" ? 104 : c.k === "him" ? 84 : 88, fill: WAT, filter: B8, "data-r": "water" }, in_); }
        else if (c.k === "nmo") S("ellipse", { cx: 0, cy: 2, rx: 126, ry: 66, fill: "none", stroke: C.crim, "stroke-width": 24, filter: B5, "data-r": "leakl" }, in_);
        else if (c.k === "him") { S("path", { d: F.spline([[-88, -28], [-40, -62], [-8, -40], [-24, -4], [-60, 14], [-92, 6]], true), fill: C.crim, filter: B5, "data-r": "leak" }, in_); S("path", { d: F.spline([[14, 10], [50, -22], [92, -10], [84, 36], [40, 62], [8, 44]], true), fill: C.crim, filter: B5, "data-r": "leak" }, in_); }
        else if (c.k === "sar") { S("path", { d: "M-118 80C-66 134 66 134 118 80", fill: "none", stroke: C.crim, "stroke-width": 38, filter: B5, "data-r": "leakl" }, in_); S("path", { d: "M0 118V-2", stroke: C.crim, "stroke-width": 17, "stroke-linecap": "round", filter: B5, "data-r": "leakl" }, in_); }
        S("path", { d: sh.wm, fill: "none", stroke: C.slate, "stroke-width": 1.8 / sc, "data-r": "line" }, z); if (c.k === "him") [[-74, 134], [-34, 156], [8, 148], [46, 158], [92, 130], [138, 104], [-122, 108]].forEach(function (p, n) { S("circle", { cx: p[0], cy: p[1], r: n % 2 ? 13 : 10, fill: C.ink, "data-r": "ves" }, z); });
        T(h, axx, j ? 434 : 238, j ? (c.k === "mog" ? "no contrast" : "after contrast") : "water", { size: 20, fill: C.muted, anchor: "middle" }); if (!i && !j) { [[-86, "R"], [88, "L"]].forEach(function (t) { T(h, axx + t[0], 62, t[1], { size: 20, bold: true, fill: C.navy, anchor: "middle" }).setAttribute("data-r", "markf"); }); }
      });
      /* ---- what to remember */
      q.f = X.g(g); S("line", { x1: 0, y1: 460, x2: nar ? 440 : 326, y2: 460, stroke: c.k === "him" ? C.crim : C.navy, "stroke-width": 3 }, q.f); T(q.f, 0, 487, c.facts, { size: 21, lh: 26 }); q.f.lastChild.lastChild.setAttribute("font-weight", 700);
      q.fr = S("path", { d: "M-8 462H" + (nar ? 448 : 334), stroke: C.crim, "stroke-width": 3, opacity: 0 }, g); q.hit = S("rect", { x: -10, y: 0, width: nar ? 470 : 346, height: 548, fill: "#fff", "fill-opacity": 0 }, g); q.hit.addEventListener("click", function () { if (st !== 3) return; cols.forEach(function (z) { z.fr.setAttribute("opacity", z === q ? 1 : 0); z.g.style.opacity = z === q ? 1 : .4; }); X.cap(c.yes || c.no); X.emit("vote", { value: "abcd"[i], right: !!c.yes }); });
      g.style.transition = "opacity .4s"; return q;
    });
    /* the same drawing in the grays of a scan: T2 for the side view and the upper row, T1 after contrast for the lower row */
    var GRAY = { w: { csf: "#F1F3F4", wm: "#767C83", gm: "#868C93", water: "#D8DCDF", ves: "#08090B", bone: "#3B4046" }, k: { csf: "#14171B", wm: "#868C93", gm: "#7C828A", leak: "#FAFBFB", leakl: "#FAFBFB", ves: "#F2F3F4", bone: "#9AA0A6" } }, scan = false, B1 = bl(1), all = Array.prototype.slice.call(svg.querySelectorAll("[data-r]")).map(function (e) { var p = e.closest("[data-p]"); return { e: e, r: e.getAttribute("data-r"), p: p ? p.getAttribute("data-p") : "w", f: e.getAttribute("fill"), s: e.getAttribute("stroke"), o: e.getAttribute("opacity") }; });
    all.forEach(function (q) { q.e.style.transition = "fill .5s, stroke .5s, opacity .5s"; });
    function look(v) {
      scan = v; bt.setAttribute("aria-pressed", String(v)); all.forEach(function (q) { var G = GRAY[q.p], e = q.e; if (q.r === "bg") e.setAttribute("opacity", v ? 1 : 0); else if (q.r === "line" || q.r === "root") e.setAttribute("opacity", v ? (q.r === "root" ? .5 : 0) : q.o == null ? 1 : q.o); else if (q.r === "mark") e.setAttribute("stroke", v ? "#fff" : q.s); else if (q.r === "markf") e.setAttribute("fill", v ? "#fff" : q.f); else if (q.r === "leakl") e.setAttribute("stroke", v ? G.leakl : q.s); else { e.setAttribute("fill", v ? G[q.r] || q.f : q.f); if (q.s) e.setAttribute("stroke", v ? (q.r === "bone" ? "#15181C" : "none") : q.s); } });
      cols.forEach(function (q) { q.leakI.style.display = v ? "none" : ""; q.g.querySelectorAll("[data-p]").forEach(function (z) { if (v) z.setAttribute("filter", B1); else z.removeAttribute("filter"); }); });
    }
    var bt = X.button(X.W, 14, "As on a scan", function () { look(!scan); }, { anchor: "end" }); look(false);
    return { step: function (n) {
      st = n; look(n === 6); cols.forEach(function (q) { q.axw.classList.toggle("off", n < 1); q.cutL.classList.toggle("off", n < 1); q.axk.classList.toggle("off", n < 2); q.leakS.classList.toggle("off", n < 2); q.name.classList.toggle("off", n < 4); q.f.classList.toggle("off", n < 5); q.fr.setAttribute("opacity", n === 4 && q.c.yes ? 1 : 0); q.g.style.opacity = n === 4 && !q.c.yes ? .4 : 1; q.hit.setAttribute("class", n === 3 ? "cf-hit" : ""); });
      X.cap(CAP[n]);
    } };
  }
});
})();
/* ============================================================ cord-angio
   The angiogram as a film. Three injections: left T8 (the shunt), left T10 (artery of Adamkiewicz), left T8 again on day 7 after the clip.
   Seen from the front, his left on the right. The veins are the centre lines of the vessels built into his MRI (work/img_sp/src/cord_veins.py); arteries, bones and the timing of the contrast are drawn (times are illustrative). */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, clamp = F.clamp, lerp = F.lerp;
var VEIN = /*VEINS*/{"main":[[3.8,-134.2,0.51],[3.7,-135.3,0.51],[3.3,-136.2,0.51],[0.1,-140.0,0.47],[-0.7,-142.0,0.48],[-1.0,-144.7,0.48],[-0.4,-146.8,0.44],[1.0,-148.6,0.39],[4.8,-151.3,0.35],[5.3,-152.1,0.37],[6.3,-159.2,0.79],[5.6,-159.8,0.82],[4.3,-160.3,0.83],[-1.5,-161.6,0.76],[-3.0,-162.1,0.73],[-4.1,-162.9,0.7],[-4.6,-164.1,0.68],[-4.0,-170.4,0.65],[-2.9,-175.5,0.77],[-2.0,-177.1,0.84],[-0.8,-177.8,0.89],[2.0,-178.5,0.97],[5.4,-178.9,1.04],[6.8,-179.4,1.06],[7.0,-179.7,1.07],[7.1,-181.4,1.04],[7.1,-185.9,0.9],[6.9,-186.2,0.87],[4.4,-185.7,0.84],[0.8,-183.9,0.85],[-0.6,-183.6,0.86],[-1.8,-183.6,0.88],[-2.6,-184.2,0.89],[-3.0,-185.1,0.9],[-2.9,-186.2,0.9],[-2.2,-187.0,0.89],[-1.1,-187.6,0.88],[3.3,-188.4,0.86],[4.5,-188.9,0.87],[5.4,-189.7,0.89],[6.1,-191.1,0.93],[5.9,-192.4,0.98],[4.9,-193.8,1.04],[2.6,-195.5,1.1],[2.0,-196.4,1.09],[2.0,-197.3,1.08],[2.4,-198.2,1.05],[3.1,-198.8,1.02],[5.6,-200.0,0.91],[6.6,-200.9,0.87],[6.9,-201.9,0.84],[6.6,-203.0,0.83],[5.8,-203.8,0.84],[4.6,-204.1,0.88],[0.9,-203.9,1.01],[-1.0,-204.0,1.09],[-2.4,-204.8,1.15],[-3.0,-205.9,1.18],[-2.6,-206.9,1.17],[-1.6,-207.7,1.15],[-0.0,-208.2,1.09],[4.7,-209.1,0.87],[5.8,-209.6,0.82],[6.5,-210.2,0.79],[6.8,-211.0,0.79],[7.0,-214.1,0.92],[6.8,-214.5,0.97],[5.9,-214.7,1.04],[4.7,-214.5,1.12],[-0.3,-212.9,1.37],[-2.1,-212.6,1.39],[-3.5,-212.9,1.39],[-4.0,-213.6,1.33],[-3.8,-216.0,1.11],[-4.0,-218.0,0.95],[-3.5,-218.8,0.88],[-2.2,-219.2,0.85],[2.1,-218.9,0.88],[4.9,-219.0,0.95],[5.9,-219.4,0.98],[6.6,-220.1,1.01],[6.7,-221.8,1.06],[6.6,-222.5,1.07],[5.7,-223.5,1.07],[4.0,-224.1,1.06],[-0.5,-225.1,1.02],[-3.0,-226.2,1.03],[-4.5,-227.4,1.06],[-5.1,-228.7,1.1],[-4.9,-230.3,1.15],[-3.4,-231.6,1.15],[-1.3,-232.3,1.1],[1.0,-232.7,0.99],[2.5,-233.4,0.88],[3.0,-234.5,0.79],[2.4,-235.6,0.72],[0.8,-236.5,0.67],[-0.8,-236.9,0.65],[-2.2,-237.5,0.67],[-3.2,-238.2,0.7],[-3.6,-239.1,0.74],[-3.5,-239.9,0.78],[-3.1,-240.6,0.83],[0.1,-242.7,0.99],[0.5,-243.6,1.03],[0.4,-244.5,1.05],[-0.8,-245.5,1.07],[-2.3,-246.1,1.08],[-4.3,-246.5,1.09],[-5.6,-247.1,1.1],[-6.1,-250.1,1.17],[-5.9,-250.8,1.21],[-4.7,-250.9,1.25],[-1.2,-250.6,1.36],[0.1,-250.7,1.4],[1.3,-251.1,1.44],[2.0,-251.7,1.47],[2.0,-252.6,1.47],[0.9,-253.3,1.47],[-0.8,-253.4,1.47],[-4.6,-252.7,1.43],[-5.4,-253.0,1.37],[-6.0,-253.5,1.31],[-6.2,-254.8,1.17],[-5.4,-255.5,1.07],[-4.0,-255.7,0.98],[-0.2,-255.1,0.84],[1.8,-255.0,0.79],[3.4,-255.2,0.77],[4.6,-256.1,0.78],[4.9,-257.2,0.82],[4.8,-257.9,0.85],[4.5,-258.4,0.88],[3.3,-259.0,0.94],[1.6,-259.1,1.0],[-0.5,-258.8,1.06],[-4.0,-258.8,1.15],[-5.2,-259.5,1.17],[-5.8,-260.6,1.18],[-6.0,-261.6,1.17],[-5.8,-262.5,1.15],[-5.1,-263.4,1.13],[-2.5,-265.1,1.1],[-1.2,-266.2,1.1],[-0.1,-267.6,1.1],[0.7,-269.2,1.09],[0.9,-270.4,1.06],[0.7,-271.4,1.03],[-0.1,-272.4,0.99],[-1.4,-273.3,0.94],[-5.4,-275.5,0.85],[-6.6,-276.8,0.83],[-7.1,-278.2,0.84],[-6.9,-279.8,0.87],[-5.4,-283.2,0.9],[-4.2,-287.0,0.81],[-3.0,-288.7,0.76],[-1.1,-290.7,0.7],[-0.5,-291.9,0.67],[-0.1,-293.3,0.62],[0.1,-296.1,0.51],[-0.1,-299.8,0.41],[0.5,-303.7,0.44],[0.6,-305.5,0.46],[0.4,-307.3,0.46],[-0.4,-308.8,0.45],[-4.3,-312.8,0.41],[-4.6,-313.8,0.41],[-4.7,-317.8,0.5]],"second":[[4.8,-162.2,0.35],[3.3,-164.1,0.39],[1.1,-165.8,0.41],[-0.6,-167.6,0.41],[-1.6,-169.8,0.39],[-1.9,-179.4,0.42],[-1.8,-181.8,0.48],[-1.5,-182.9,0.5],[-0.9,-183.8,0.52],[2.1,-186.6,0.54],[2.6,-188.1,0.55],[2.1,-189.3,0.56],[-0.5,-192.5,0.63],[-0.8,-194.1,0.66],[0.0,-195.8,0.68],[2.2,-197.6,0.67],[3.3,-198.8,0.65],[3.9,-200.2,0.65],[4.0,-201.6,0.65],[2.3,-214.1,0.82],[2.3,-215.9,0.87],[2.7,-217.2,0.9],[3.3,-218.1,0.91],[6.2,-220.1,0.88],[6.9,-220.8,0.85],[7.4,-221.9,0.82],[7.6,-223.8,0.84],[7.6,-225.5,0.9],[7.3,-226.1,0.94],[6.7,-226.4,0.97],[3.9,-226.9,0.98],[2.7,-227.7,0.98],[2.5,-228.6,0.98],[3.1,-229.4,0.97],[4.2,-229.8,0.92],[7.0,-229.9,0.69],[7.3,-230.8,0.54],[7.0,-232.8,0.4],[6.3,-233.8,0.37],[5.1,-234.4,0.37],[-2.0,-235.1,0.48],[-3.4,-235.7,0.55],[-3.8,-240.1,0.8],[0.6,-240.1,0.7],[2.1,-240.4,0.65],[3.4,-240.9,0.61],[4.3,-241.8,0.59],[4.8,-243.0,0.59],[4.9,-244.4,0.64],[4.7,-245.9,0.7],[4.0,-247.4,0.76],[3.1,-248.7,0.8],[0.3,-250.5,0.81],[-3.5,-251.8,0.81],[-4.4,-252.5,0.84],[-5.2,-257.7,0.85],[-5.9,-260.4,0.71],[-5.6,-261.0,0.67],[-4.3,-261.5,0.65],[1.0,-262.7,0.61],[3.4,-263.5,0.6],[4.5,-264.0,0.59],[5.1,-264.7,0.59],[5.4,-265.6,0.58],[5.3,-266.7,0.58],[4.7,-267.7,0.59],[2.8,-269.5,0.63],[1.8,-270.9,0.67],[1.2,-272.3,0.7],[1.3,-273.5,0.71],[1.7,-274.5,0.71],[5.0,-277.3,0.67],[5.9,-278.5,0.66],[6.0,-280.0,0.65],[5.4,-285.2,0.65],[4.4,-286.5,0.66],[3.3,-287.1,0.67],[-2.3,-289.1,0.61],[-3.9,-290.2,0.57],[-4.7,-291.8,0.55],[-4.6,-294.1,0.56],[-4.0,-296.1,0.57],[-1.3,-299.9,0.51]],"ventral":[[3.3,-206.2,0.47],[4.2,-208.2,0.45],[4.2,-209.8,0.43],[3.3,-211.5,0.41],[1.7,-213.6,0.38],[1.1,-214.7,0.37],[0.9,-216.0,0.37],[1.2,-218.0,0.39],[2.5,-221.3,0.49],[2.5,-222.7,0.53],[2.1,-223.5,0.55],[1.3,-224.2,0.57],[-1.8,-225.5,0.56],[-2.3,-226.2,0.54],[-2.5,-226.9,0.52],[-2.3,-227.7,0.51],[-1.8,-228.4,0.49],[0.9,-230.4,0.45],[1.5,-231.1,0.45],[1.7,-232.0,0.45],[1.2,-233.7,0.48],[-1.6,-237.2,0.57],[-1.9,-238.3,0.58],[-1.8,-239.4,0.59],[-1.4,-240.3,0.59],[2.1,-243.0,0.6],[2.6,-243.7,0.61],[2.7,-244.5,0.62],[2.2,-245.3,0.63],[1.1,-245.9,0.64],[-2.2,-246.5,0.65],[-3.0,-247.0,0.65],[-3.3,-247.6,0.64],[-3.0,-248.3,0.63],[-2.3,-248.8,0.62],[1.0,-249.3,0.59],[1.8,-249.8,0.58],[1.9,-250.6,0.58],[1.6,-251.2,0.57],[0.8,-251.7,0.57],[-2.3,-252.9,0.57],[-3.6,-253.9,0.57],[-3.8,-254.7,0.57],[-3.5,-255.5,0.57],[-1.0,-258.0,0.53],[-0.6,-258.7,0.51],[-0.6,-259.4,0.5],[-1.0,-260.1,0.48],[-1.7,-260.7,0.46],[-4.5,-261.8,0.42],[-5.3,-262.4,0.42],[-5.5,-263.2,0.41],[-5.4,-263.7,0.41],[-4.9,-264.3,0.41],[-2.8,-265.5,0.41],[-2.0,-266.6,0.41],[-2.5,-267.7,0.41],[-4.6,-268.9,0.41],[-5.2,-269.9,0.42],[-5.0,-270.9,0.43],[-2.9,-272.6,0.46],[-2.3,-273.6,0.48],[-2.5,-274.6,0.5],[-4.0,-276.2,0.51],[-4.0,-277.1,0.51],[-3.5,-277.7,0.51],[-2.4,-278.2,0.5],[1.1,-278.7,0.48],[3.0,-279.6,0.45],[3.2,-280.7,0.43],[1.9,-282.6,0.39],[1.9,-283.5,0.37],[2.6,-284.6,0.36],[4.2,-286.0,0.38],[4.6,-287.0,0.4],[4.4,-287.6,0.42],[3.8,-288.2,0.44],[-2.3,-290.0,0.52],[-3.4,-290.6,0.53],[-4.0,-291.5,0.53],[-4.1,-292.2,0.52],[-3.8,-292.8,0.51],[-1.7,-295.2,0.46],[-1.4,-296.8,0.44],[-1.9,-298.1,0.43],[-3.6,-300.6,0.41],[-4.2,-302.4,0.38],[-4.0,-304.3,0.33],[-3.3,-306.7,0.25],[-3.1,-308.4,0.23],[-3.5,-310.2,0.24],[-4.6,-311.8,0.27]],"radicular":[[-7.9,-193.6,0.85],[-5.8,-192.6,0.85],[-4.2,-190.9,0.85],[-3.2,-188.6,0.85],[-1.3,-181.8,0.85],[-0.3,-179.9,0.85],[1.0,-178.4,0.85]]};
var LEV = [["T6", -139], ["T7", -160.8], ["T8", -183.9], ["T9", -206.6], ["T10", -231.2], ["T11", -256.5], ["T12", -285.5], ["L1", -315.7]], DISC = [-129.8, -150.8, -172.6, -194.9, -217.7, -242.1, -268.4, -298.4, -328.6];
var FW = 300, FH = 556, ZT = -131, MM = FH / 191;                      /* one frame: 104 mm wide, 191 mm high */
var px = function (x, z) { return [FW / 2 - x * MM, (ZT - z) * MM]; };
function dens(pts, m) { var o = [], i, k; for (i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / m)); for (k = 0; k < n; k++) o.push(a.map(function (q, j) { return lerp(q, b[j], k / n); })); } o.push(pts[pts.length - 1]); return o; }
function smooth(p) { var o = [], n = p.length; for (var i = 0; i < n - 1; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n - 1, i + 2)]; for (var k = 0; k < 8; k++) { var t = k / 8, t2 = t * t, t3 = t2 * t; o.push(b.map(function (q, j) { return .5 * (2 * q + (c[j] - a[j]) * t + (2 * a[j] - 5 * q + 4 * c[j] - d[j]) * t2 + (3 * q - a[j] - 3 * c[j] + d[j]) * t3); })); } } o.push(p[n - 1]); return o; }
/* a vessel: points [x, z, r]; t0 = arrival at its start, v = speed in mm/s; kind a = artery, v = vein */
function vessel(list, pts, t0, v, kind, k) { var p = dens(pts, .6), s = 0; for (var i = 1; i < p.length; i++) { var a = p[i - 1], b = p[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); list.push({ a: px(a[0], a[1]), b: px(b[0], b[1]), w: (a[2] + b[2]) * MM, t: t0 + s / v, k: kind, m: k || 1 }); s += d; } return t0 + s / v; }
var CATH = { t8: smooth([[-6, -336], [-7, -300], [-9.5, -258], [-10, -224], [-8, -205], [-10.5, -198], [-16, -196.4]]), t10: smooth([[-6, -336], [-7, -300], [-8.5, -272], [-7, -253], [-9.5, -246], [-15, -244.4]]) };
function runs() {
  var A = [], B = [], D = [];
  [A, D].forEach(function (L) {
    vessel(L, smooth([[-16, -196.4, 1.25], [-21.5, -193.4, 1.25], [-27, -189.6, 1.2], [-31, -188.2, 1.1]]), .35, 130, "a"); vessel(L, smooth([[-31, -188.2, 1.05], [-37, -190, 1], [-46, -195.6, .95], [-58, -204, .85]]), .5, 110, "a"); vessel(L, smooth([[-31, -188.2, .5], [-33.4, -179, .45], [-32.4, -168, .38], [-34, -160, .3]]), .7, 60, "a", .7); vessel(L, smooth([[-26.4, -190, .5], [-29.4, -197, .45], [-27.6, -206, .35], [-29, -214, .26]]), .7, 50, "a", .7);
    vessel(L, smooth([[-28, -189.2, .8], [-25, -186.4, .75], [-20.6, -187.4, .7], [-16, -190.4, .62], [-12.4, -192.6, .55]]), .55, 55, "a"); vessel(L, smooth([[-25, -186.4, .45], [-25.6, -180.4, .4], [-22.6, -174.6, .32], [-23.4, -168, .24]]), .9, 45, "a", .7);
  });
  vessel(D, smooth([[-12.4, -192.6, .4], [-10.8, -190.6, .28], [-11, -188, .2]]), 1.3, 20, "a", .6); vessel(D, smooth([[-12.4, -192.6, .4], [-11, -194.6, .28], [-11.6, -197, .2]]), 1.3, 20, "a", .6);
  /* the shunt: a small knot in the sleeve, then the vein */
  var kn = []; for (var i = 0; i <= 40; i++) { var u = i / 40, an = u * 15; kn.push([-12.4 + 4.4 * u + 1.5 * Math.cos(an) * Math.sin(u * 3.1), -192.8 - .8 * u + 1.6 * Math.sin(an * 1.3) * Math.sin(u * 3.1), .5 + .1 * Math.sin(an)]); } var ts = vessel(A, kn, 1.5, 34, "s"); var tj = vessel(A, smooth(VEIN.radicular || [[-8, -193], [1, -178, .8]]), ts, 14, "v");
  var M = VEIN.main || [], j = 0; M.forEach(function (p, n) { if (Math.abs(p[1] + 178) < Math.abs(M[j][1] + 178)) j = n; }); vessel(A, M.slice(0, j + 1).reverse(), tj, 9.5, "v"); vessel(A, M.slice(j), tj, 19, "v");
  var N = VEIN.second || [], q = 0; N.forEach(function (p, n) { if (Math.abs(p[1] + 190) < Math.abs(N[q][1] + 190)) q = n; }); vessel(A, N.slice(0, q + 1).reverse(), tj + 1.4, 8, "v", .8); vessel(A, N.slice(q), tj + 1.4, 17, "v", .8); vessel(A, VEIN.ventral || [], tj + 4.5, 15, "v", .6);
  /* left T10: segmental artery, then up along the root to the front of the cord, a hairpin, and down */
  vessel(B, smooth([[-15, -244.4, 1.25], [-21, -241.6, 1.25], [-27, -237.8, 1.2], [-32, -236.4, 1.1]]), .35, 130, "a"); vessel(B, smooth([[-32, -236.4, 1.05], [-39, -238.4, 1], [-48, -244.6, .95], [-59, -253, .85]]), .5, 110, "a"); vessel(B, smooth([[-26.8, -238.2, .5], [-29.6, -245.4, .42], [-28, -254, .32]]), .7, 50, "a", .7);
  var te = vessel(B, smooth([[-28, -237.4, .75], [-24.6, -235, .7], [-19.6, -236.2, .64], [-13.6, -238, .6], [-9.6, -236, .58], [-6.4, -227, .56], [-3.4, -214, .55], [-1.6, -206.6, .55], [.2, -204.6, .56], [1.2, -207.6, .58]]), .6, 42, "a"); vessel(B, smooth([[1.2, -207.6, .58], [.4, -222, .58], [-.4, -240, .56], [-.2, -262, .52], [-1.6, -286, .46], [-3.4, -309, .34]]), te, 40, "a"); vessel(B, smooth([[.2, -204.6, .34], [.6, -194, .3], [.2, -178, .24], [.6, -160, .18]]), te, 24, "a", .7);
  return { a: A, b: B, c: D };
}
var ss = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function level(s, t) { var d = t - s.t; if (d <= 0) return 0; return s.m * (s.k === "a" ? ss(d / .3) * (1 - ss((d - 3.1) / 1.4)) * .95 : s.k === "s" ? ss(d / .3) * (1 - .55 * ss((d - 6) / 9)) : ss(d / .9) * .88 * Math.exp(-Math.max(0, d - 9) / 17)); }
var BG = 214;
function bones(g, k) {                                                 /* shadows of the spine; k = strength */
  g.save(); var sh = function (v) { return "rgba(28,34,42," + v * k + ")"; };
  LEV.concat([["T5", -117.5], ["L2", -346.4]]).forEach(function (l) { var i = LEV.indexOf(l), z = l[1], top = DISC.filter(function (d) { return d > z; }).pop(), bot = DISC.filter(function (d) { return d < z; })[0]; if (top == null) top = z + 11; if (bot == null) bot = z - 13; top -= 1.6; bot += 1.6; var w = lerp(15, 21, clamp((-z - 130) / 190, 0, 1)), a = px(w, top), b = px(-w, bot);
    g.fillStyle = sh(.16); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], a[1]); g.quadraticCurveTo(b[0] - 7, (a[1] + b[1]) / 2, b[0], b[1]); g.lineTo(a[0], b[1]); g.quadraticCurveTo(a[0] + 7, (a[1] + b[1]) / 2, a[0], a[1]); g.fill(); g.strokeStyle = sh(.34); g.lineWidth = 2; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], a[1]); g.moveTo(a[0], b[1]); g.lineTo(b[0], b[1]); g.stroke();
    [-1, 1].forEach(function (s) { var p = px(s * (w - 5), lerp(z, top, .45)); g.fillStyle = sh(.2); g.strokeStyle = sh(.42); g.beginPath(); g.ellipse(p[0], p[1], 8, 12.5, 0, 0, 7); g.fill(); g.stroke(); if (z > -300) { g.strokeStyle = sh(.2); g.lineWidth = 15; g.lineCap = "round"; g.beginPath(); var r0 = px(s * w, top - 2), r1 = px(s * (w + 24), top - 4), r2 = px(s * 60, top - 24); g.moveTo(r0[0], r0[1]); g.quadraticCurveTo(r1[0], r1[1], r2[0], r2[1]); g.stroke(); g.lineWidth = 2; } });
    var sp = px(0, z - 5); g.fillStyle = sh(.2); g.beginPath(); g.ellipse(sp[0], sp[1], 5, 17, 0, 0, 7); g.fill(); }); g.restore();
}
function grain(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d"), im = g.createImageData(w, h), s = 7; for (var i = 0; i < w * h; i++) { s = (s * 16807) % 2147483647; var v = s / 2147483647, u = (s * 48271 % 2147483647) / 2147483647, n = Math.sqrt(-2 * Math.log(v + 1e-9)) * Math.cos(6.283 * u); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = n > 0 ? 255 : 0; im.data[i * 4 + 3] = Math.min(26, Math.abs(n) * 7); } g.putImageData(im, 0, 0); return c; }
/* the empty picture (bones almost gone) and the scout (bones there); made once and shared */
var BACK = null;
function back(Q) {
  if (BACK && BACK.Q === Q) return BACK; var gr = grain(FW, FH), mk = function (k, vig) { var b = document.createElement("canvas"); b.width = FW * Q; b.height = FH * Q; var h = b.getContext("2d"); h.scale(Q, Q); bones(h, k); var c = document.createElement("canvas"); c.width = b.width; c.height = b.height; var g = c.getContext("2d"); g.fillStyle = "rgb(" + BG + "," + BG + "," + (BG + 2) + ")"; g.fillRect(0, 0, c.width, c.height); if (vig) { var v = g.createRadialGradient(c.width / 2, c.height / 2, 120 * Q, c.width / 2, c.height / 2, 340 * Q); v.addColorStop(0, "rgba(255,255,255,.16)"); v.addColorStop(1, "rgba(40,48,58,.12)"); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height); } g.filter = "blur(" + 1.6 * Q + "px)"; g.drawImage(b, 0, 0); g.filter = "none"; g.drawImage(gr, 0, 0, c.width, c.height); return c; };
  BACK = { Q: Q, base: mk(.16, true), scout: mk(1.5, false) }; return BACK;
}
var CAP = [
  "A thin catheter from the groin sits in the artery of the left T8 level. Contrast goes in; bones are taken off the picture. <b>What should turn black, and what should not?</b>",
  "Two seconds: the artery along the rib, small branches to the muscle, one to the sleeve of the nerve root. So far everything is normal.",
  "A knot turns black at the root sleeve and, before 3 seconds are over, the vein behind it. No vein should be black this early. This is the fistula.",
  "The contrast climbs to the back of the cord, then creeps up and down, T6 to L1. After 18 seconds it is still there: blood that cannot leave.",
  "Two levels lower a different artery: up along the root, a hairpin, and down the front of the cord. This is the artery of Adamkiewicz, and it does not share its stem with the fistula.",
  "Day 7, after the clip. The same artery, the same amount of contrast. <b>What will you see?</b>",
  "The artery, its branches, and nothing else. The vein stays empty."
];
var RUN = [["a", "Left T8, day 1", 18, [["artery", .4, 4.8, 0], ["vein", 2.2, 20, 1]]], ["b", "Left T10, day 1", 7, [["artery", .4, 5.6, 0], ["vein", 0, 0, 1]]], ["c", "Left T8, day 7", 7, [["artery", .4, 4.8, 0], ["vein", 0, 0, 1]]]];
F.define("cord-angio", {
  W: 1456, H: 556, narrow: { W: 980, H: 916 }, steps: 6, aria: "Three runs of a catheter angiogram of the spine, seen from the front, with a time bar", capLines: 2,
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, R = runs(), Q = (window.devicePixelRatio || 1) > 1.4 ? 3 : 2, BK = back(Q), xs = [0, 316, 632], fr = {}, live = null, tm = { a: 0, b: 0, c: 0 }, vis = {}, real = false, playing = null, onRun = "a", fig = svg.parentNode; fig.style.isolation = "isolate";
    RUN.forEach(function (r, i) {
      var c = document.createElement("canvas"); c.width = FW * Q; c.height = FH * Q; c.style.cssText = "position:absolute;z-index:-1;left:" + xs[i] / X.W * 100 + "%;top:0;width:" + FW / X.W * 100 + "%;height:" + FH / X.H * 100 + "%;transition:opacity .5s"; c.setAttribute("aria-hidden", "true"); fig.insertBefore(c, svg);
      var hit = S("rect", { x: xs[i], y: 0, width: FW, height: FH, fill: "#fff", "fill-opacity": 0, "class": "cf-hit" }, svg); hit.addEventListener("click", function () { if (vis[r[0]]) start(r[0], 0, r[2]); });
      fr[r[0]] = { c: c, base: BK.base, scout: BK.scout, g: c.getContext("2d"), x: xs[i], r: r, o: X.g() }; var o = fr[r[0]].o; T(o, xs[i] + 10, 30, r[0], { size: 24, bold: true }); T(o, xs[i] + 10, FH - 12, "R", { size: 22, bold: true }); T(o, xs[i] + FW - 10, FH - 12, "L", { size: 22, bold: true, anchor: "end" }); T(o, xs[i] + 34, 29, r[1].split(", ").join(",\n"), { size: 20, lh: 23 });
      if (!i) LEV.slice(1, 7).forEach(function (l) { T(o, xs[i] + 10, px(0, l[1])[1] + 7, l[0], { size: 20, fill: C.slate }); });
    });
    /* a closer look at the sleeve, T7 to T9, in step with run a */
    var ZF = 2.6, DW = 616, dc = document.createElement("canvas"); dc.width = DW * Q; dc.height = FH * Q; dc.style.cssText = "position:absolute;z-index:-1;left:" + xs[1] / X.W * 100 + "%;top:0;width:" + DW / X.W * 100 + "%;height:" + FH / X.H * 100 + "%;transition:opacity .5s"; dc.setAttribute("aria-hidden", "true"); fig.insertBefore(dc, svg); var dg = dc.getContext("2d"), dO = px(30, -156.6), dOn = true, zp = function (x, z) { var q = px(x, z); return [xs[1] + (q[0] - dO[0]) * ZF, (q[1] - dO[1]) * ZF]; };
    var dl = X.g(); S("rect", { x: dO[0], y: dO[1], width: Math.min(DW / ZF, FW - dO[0]), height: FH / ZF, fill: "none", stroke: C.white, "stroke-width": 2.5 }, dl); T(dl, xs[1] + DW - 14, FH - 14, "the same run, closer", { size: 20, anchor: "end" });
    function strokes(g, k, t, kz) {
      g.globalCompositeOperation = "darken"; g.lineCap = "round"; var cth = k === "b" ? CATH.t10 : CATH.t8; g.strokeStyle = t < 0 ? "rgb(40,46,54)" : "rgb(150,154,160)"; g.lineWidth = 4.2; g.beginPath(); cth.forEach(function (p, i) { var q = px(p[0], p[1]); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
      if (k === "c") { var cp = px(-4.4, -187.2); g.save(); g.translate(cp[0], cp[1]); g.rotate(-.9); g.fillStyle = "rgb(26,30,36)"; g.fillRect(-9, -2.2, 18, 4.4); g.restore(); }
      if (t > 0) R[k].forEach(function (s) { var d = level(s, t); if (d < .03) return; var v = Math.round(BG - d * (BG - 22)); g.strokeStyle = "rgb(" + v + "," + v + "," + (v + 2) + ")"; g.lineWidth = Math.max(kz ? .6 : 1.1, s.w); g.beginPath(); g.moveTo(s.a[0], s.a[1]); g.lineTo(s.b[0], s.b[1]); g.stroke(); });
    }
    function paint(k) {
      var f = fr[k], g = f.g, t = tm[k]; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.filter = "none"; g.drawImage(t < 0 ? f.scout : f.base, 0, 0); g.scale(Q, Q);
      strokes(g, k, t);
      if (k === "a" && dOn) { dg.setTransform(1, 0, 0, 1, 0, 0); dg.globalCompositeOperation = "source-over"; dg.fillStyle = "rgb(" + BG + "," + BG + "," + (BG + 2) + ")"; dg.fillRect(0, 0, dc.width, dc.height); dg.setTransform(Q * ZF, 0, 0, Q * ZF, -dO[0] * Q * ZF, -dO[1] * Q * ZF); dg.drawImage(t < 0 ? f.scout : f.base, 0, 0, FW, FH); strokes(dg, "a", t, 1); }
      if (onRun === k) { F.setText(big, t < 0 ? "0.0" : t.toFixed(1)); grow(k, t); cur.setAttribute("transform", "translate(" + F.r1(tx(Math.max(0, t))) + " 0)"); }
    }
    /* ---- time: one bar chart for the three runs; its cursor can be dragged */
    var ox = nar ? 20 : 976, oy = nar ? 590 : 0, wd = nar ? 940 : 480, P = S("g", { transform: "translate(" + ox + " " + oy + ")" }, svg), big = T(P, 0, 58, "0.0", { size: 64, bold: true, fill: C.navy, tab: true }); big.setAttribute("font-family", "Georgia,serif"); T(P, 128, 58, "seconds after the injection", { size: 20, fill: C.muted });
    var x0 = nar ? 78 : 172, tx = function (t) { return x0 + (wd - x0 - 8) * t / 20; }, y0 = 108, rh = nar ? 58 : 106, ax = y0 + rh * 3 + 6; [0, 5, 10, 15, 20].forEach(function (t) { S("line", { x1: tx(t), y1: y0 - 6, x2: tx(t), y2: ax, stroke: C.hair, "stroke-width": 1.5 }, P); T(P, tx(t) + (t === 20 ? 8 : 0), ax + 24, t === 20 ? "20 s" : String(t), { size: 20, fill: C.muted, anchor: t === 20 ? "end" : "middle" }); });
    var bars = {}, rc = []; RUN.forEach(function (r, i) { var g = X.g(P), y = y0 + i * rh, st = nar ? 0 : 26; if (!nar) { T(g, 24, y + 17, r[1], { size: 20, bold: true, fill: C.navy }); T(g, 0, y + 17, r[0], { size: 24, bold: true, fill: C.navy }); } else T(g, 40, y + 17, r[0], { size: 20, bold: true, fill: C.navy, anchor: "end" }); r[3].forEach(function (b, j) { var yy = y + st + 4 + j * 28; if (!nar) T(g, 24, yy + 15, b[0], { size: 20, fill: C.muted }); if (b[2]) rc.push({ k: r[0], a: b[1], b: b[2], e: S("rect", { x: tx(b[1]), y: yy, width: tx(b[2]) - tx(b[1]), height: 18, fill: b[3] ? C.crim : F.mix(C.navy, C.white, .2) }, g) }); else T(g, tx(.3), yy + 16, "none", { size: 20, bold: true, fill: C.navy }); }); bars[r[0]] = g; });
    if (nar) [["artery", 404, F.mix(C.navy, C.white, .2)], ["vein", 520, C.crim]].forEach(function (l) { S("rect", { x: l[1], y: 42, width: 20, height: 16, fill: l[2] }, P); T(P, l[1] + 28, 57, l[0], { size: 20, fill: C.muted }); });
    function grow(k, t) { rc.forEach(function (b) { if (b.k === k) b.e.setAttribute("width", F.r1(Math.max(0, tx(Math.min(b.b, Math.max(t, b.a))) - tx(b.a)))); }); }
    var cur = S("g", null, P); S("path", { d: "M0 " + (y0 - 14) + "V" + ax, stroke: C.ink, "stroke-width": 2.5 }, cur); S("path", { d: "M-8 " + (y0 - 24) + "H8L0 " + (y0 - 10) + "Z", fill: C.ink }, cur);
    var scr = S("rect", { x: x0 - 10, y: y0 - 30, width: wd - x0 + 20, height: ax - y0 + 40, fill: "#fff", "fill-opacity": 0, "class": "cf-grab" }, P); F.drag(svg, scr, function (x) { stop(); tm[onRun] = clamp((x - ox - x0) / (wd - x0 - 8) * 20, 0, 20); paint(onRun); });
    var bP = X.button(ox + (nar ? 690 : 0), oy + (nar ? 24 : 502), "Play again", function () { start(onRun, 0, RUN.filter(function (r) { return r[0] === onRun; })[0][2]); }), bS = X.button(ox + (nar ? 820 : 130), oy + (nar ? 24 : 502), "Real speed", function () { real = !real; bS.setAttribute("aria-pressed", String(real)); }, {}); bS.setAttribute("aria-pressed", "false");
    /* ---- labels on the pictures */
    var L = {}; function lab(k, run, x, y, t, at, col) { var g = L[k] = X.g(), f = fr[run]; F.label(g, f.x + x, y, t, null, { size: 20, fill: col || C.ink, to: at ? [f.x + px(at[0], at[1])[0], px(at[0], at[1])[1]] : null, from: at ? [f.x + x + F.textW(t.split("\n").pop(), 20, true) + 6, y - 7 + (t.split("\n").length - 1) * 24] : null, line: col || C.muted }); }
    lab("cath", "a", 56, 372, "catheter", [-9.8, -240]); lab("slow", "a", 56, 470, "still full\nat 18 s", [2.6, -296], C.crimd); lab("aka", "b", 12, 196, "hairpin", [-.4, -205.4]); lab("asa", "b", 12, 372, "front of\nthe cord", [.2, -258]); lab("clip", "c", 44, 140, "clip", [-3.6, -186.6]); lab("none", "c", 26, 330, "no vein", null);
    function labD(k, x, y, t, sub, at, col, from) { var g = L[k] = X.g(), q = at && zp(at[0], at[1]), n = F.textW(t, 22, true); F.label(g, x, y, t, sub, { size: 22, fill: col || C.ink, sfill: C.ink, to: q || null, from: from || (q ? [q[0] > x + n / 2 ? x + n + 8 : x - 8, y - 7] : null), line: col || C.muted }); }
    labD("rib", 786, 372, "Artery along", "the rib", [-43, -194.4], null, [852, 350]); labD("sleeve", 350, 132, "Branch to the sleeve", "of the nerve root", [-16.4, -190]); labD("shunt", 420, 400, "Fistula", "in the sleeve", [-9.6, -194.6], C.crimd); labD("vein", 340, 262, "Vein, already black", null, [-2.4, -186.4], C.crimd); labD("shunt3", 790, 300, "Fistula", null, [-9.6, -193.4], C.crimd); labD("full", 642, 462, "Vein behind the cord", "seen through it", [-4, -217], C.crimd);
    function show(list) { Object.keys(L).forEach(function (k) { L[k].classList.toggle("off", list.indexOf(k) < 0); }); }
    function stop() { if (playing) playing.off = true; playing = null; }
    function start(k, from, to, done) { stop(); onRun = k; tm[k] = from; paint(k); if (mv.still) { tm[k] = to; paint(k); if (done) done(); return; } var sp = real ? 1 : to - from > 8 ? 3 : 1.4; playing = mv.tween((to - from) / sp * 1000, function (t) { tm[k] = lerp(from, to, t); paint(k); }, { ease: "lin", done: function () { playing = null; if (done) done(); } }); }
    return { step: function (n, anim) {
      stop(); dOn = n < 4; dc.style.opacity = dOn ? 1 : 0; dl.classList.toggle("off", !dOn); var on = { a: true, b: n >= 4, c: n >= 5 }; onRun = n < 4 ? "a" : n === 4 ? "b" : "c"; Object.keys(fr).forEach(function (k) { vis[k] = on[k]; fr[k].c.style.opacity = on[k] ? (k === onRun || n === 6 ? 1 : .55) : 0; fr[k].o.classList.toggle("off", !on[k]); bars[k].classList.toggle("off", k === "a" ? n < 1 : k === "b" ? n < 4 : n < 6); });
      var S0 = [[["cath"], -1], [["rib", "sleeve"], 2], [["shunt", "vein"], 4.4], [["shunt3", "full", "slow"], 18], [["aka", "asa"], 3.6], [[], 0], [["slow", "aka", "asa", "clip", "none"], 3.6]][n]; tm.a = n < 4 ? S0[1] : 18; tm.b = n >= 4 ? 3.6 : 0; tm.c = n === 6 ? 3.6 : n === 5 ? -1 : 0; bP.classList.toggle("hid", n === 0 || n === 5); bS.classList.toggle("hid", n === 0 || n === 5);
      if (anim && !mv.still && n !== 0 && n !== 5) { show(n === 6 ? ["slow", "aka", "asa", "clip"] : []); var f = [0, 0, 1.4, 4.4, 0, 0, 0][n], e = n === 6 ? 7 : S0[1]; Object.keys(fr).forEach(function (k) { if (k !== onRun) paint(k); }); start(onRun, f, e, function () { if (n === 6) { tm.c = 3.6; paint("c"); } show(S0[0]); }); }
      else { show(S0[0]); Object.keys(fr).forEach(paint); }
      Object.keys(fr).forEach(function (k) { if (k !== onRun) grow(k, 20); });
      X.cap(CAP[n]);
    }, destroy: function () { stop(); Object.keys(fr).forEach(function (k) { fr[k].c.width = 1; }); dc.width = 1; } };
  }
});
})();
/* ============================================================ cord-film
   The angiograms of the case as a film: the frames of studies "mra" and "dsa" (img/mra, img/dsa), two views at a time, with a clock and a time track.
   run: "mra" (day 0, front and side), "dsa" (day 1, left T8, then left T10) or "after" (left T8 on day 1 and on day 7, side by side).
   Seconds per frame and positions in frame pixels: work/img_sp/src/cord_dsa.py, cord_mra.py and img/manifest_sp.json. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, clamp = F.clamp, lerp = F.lerp;
var TD = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20], TM = [0, 7, 8.5, 10, 11, 12, 13, 14, 15, 16, 17.5, 19, 21, 23, 25.5, 28, 31, 35, 40, 46];
var LZ = { T6: -139, T7: -161, T8: -183.9, T9: -206.6, T10: -231.2, T11: -256.5, T12: -285.5, L1: -315.7 };
function lev(y0, k) { return Object.keys(LZ).map(function (n) { return [n, y0 + (-193 - LZ[n]) * k]; }); }
var DSA = { t: TD, size: 2048, crop: [0, 0, 2048, 2048], lev: lev(743.5, 9.524), ink: C.ink, lv: C.slate }, MRA = { t: TM, size: 1148, crop: [0, 300, 1148, 1300], lev: lev(724, 6.667), ink: "#FFFFFF", lv: C.g2 };
function pane(src, base, name, side) { return Object.assign({}, base, { src: src, name: name, ends: side ? ["front", "back"] : ["R", "L"] }); }
var PANES = {
  l8ap: pane("dsa/l8_ap_", DSA, "Left T8, from the front"), l8lat: pane("dsa/l8_lat_", DSA, "Left T8, from the side", 1), l10ap: pane("dsa/l10_ap_", DSA, "Left T10, from the front"), l10lat: pane("dsa/l10_lat_", DSA, "Left T10, from the side", 1),
  d1: pane("dsa/l8_ap_", DSA, "Day 1"), d7: pane("dsa/m8_ap_", DSA, "Day 7, after the clip"), cor: pane("mra/cor_", MRA, "From the front"), sag: pane("mra/sag_", Object.assign({}, MRA, { crop: [0, 300, 906, 1300] }), "From the side", 1)
};
var N = mixNavy(); function mixNavy() { return F.mix(C.navy, C.white, .16); }
var RUNS = {
  mra: { max: 26, ticks: [0, 5, 10, 15, 20, 25], panes: ["cor", "sag"], cap: 2,
    states: [
      { t: 0, cap: "Contrast goes into an arm vein, and a new picture is taken every one to two seconds. <b>Which vessels should fill first, and which last?</b>" },
      { t: 11, from: 7, ms: 3200, rows: [["Arteries", 10, N]], cap: "Eleven seconds: the aorta, then the arteries along the ribs. They come first, as they should." },
      { t: 12.4, ms: 2600, zoom: { 0: [380, 500, 520, 589], 1: [352, 500, 410, 589] }, rows: [["Arteries", 10, N], ["Vessel at left T8", 12, C.crim]], marks: [[0, 526, 664, -76, 56, "a"], [1, 497, 641, 92, 0, "a"]], notes: [["a", "A thin vessel inside the canal, at the sleeve of the left T8 root"]], cap: "Twelve seconds: a thin vessel inside the canal fills <b>together with the arteries.</b> It runs to the back of the cord." },
      { t: 23, ms: 5200, rows: [["Arteries", 10, N], ["Vessel at left T8", 12, C.crim], ["Vena cava, a normal vein", 19, C.blue]], marks: [[0, 500, 900, -86, 0, "b"], [0, 612, 1180, 76, 44, "c"], [1, 470, 1180, 86, 0, "c"]], notes: [["b", "The vena cava: a normal vein, 19 seconds"], ["c", "The chain behind the cord, now bright from T6 to L1"]], cap: "A normal vein, the vena cava, needs 19 seconds. The vessel at T8 was seven seconds ahead of it. This suggests left T8, give or take one level." }
    ] },
  dsa: { max: 5, ticks: [0, 1, 2, 3, 4, 5], panes: ["l8ap", "l8lat"], cap: 2,
    states: [
      { t: 0, cap: "A thin catheter from the groin sits in the artery of the left T8 level. Contrast goes in; the bones are taken off the picture. <b>What should turn black in the first three seconds, and what should not?</b>" },
      { t: 1.25, from: 0, ms: 3600, rows: [["Artery", .5, N]], marks: [[0, 1530, 690, 40, -84, "a"], [1, 1130, 960, -90, -10, "a"]], notes: [["a", "The artery along the rib"]], cap: "One second: the artery along the rib and its branches to muscle and bone. So far every black vessel is an artery." },
      { t: 3, ms: 4200, zoom: { 0: [560, 330, 900, 900], 1: [860, 330, 900, 900] }, rows: [["Artery", .5, N], ["Vein", 2, C.crim]], marks: [[0, 1016, 764, 70, 96, "b"], [0, 893, 566, -96, -10, "c"], [1, 1352, 640, 110, 10, "c"]], notes: [["b", "The hole, in the sleeve of the left T8 root"], ["c", "The vein, on the back of the cord"]], cap: "Before three seconds are over, a small artery has filled a vein. No vein should be black this early. <b>An artery that opens straight into a vein is a fistula.</b>" },
      { t: 20, ms: 6800, max: 20, ticks: [0, 5, 10, 15, 20], rows: [["Artery", .5, N, 4.8], ["Vein", 2, C.crim]], marks: [[0, 975, 236, -96, 0, "T6"], [0, 1000, 1880, -96, 0, "L1"], [1, 1352, 1300, 110, 0, "c"]], notes: [["c", "The veins of the cord, still full after 20 seconds"]], cap: "The contrast creeps up to T6 and down to L1. After 20 seconds it is still there: blood that cannot leave the cord." },
      { t: 2.7, from: 0, ms: 4600, panes: ["l10ap", "l10lat"], rows: [["Artery", .5, N]], none: "No early vein", marks: [[0, 934, 952, -86, -40, "d"], [0, 990, 1560, -96, 10, "e"], [1, 1262, 1560, -100, 10, "e"]], notes: [["d", "Hairpin turn: the artery of Adamkiewicz"], ["e", "It runs down the front of the cord"]], cap: "Left T10, two levels lower: this artery makes a hairpin turn and feeds the lower cord. It has a stem of its own, so a clip at T8 does not touch it." }
    ] },
  after: { max: 15, ticks: [0, 5, 10, 15], panes: ["d1", "d7"], cap: 2,
    states: [
      { t: 0, cap: "Day 7, five days after the clip. The same artery and the same contrast, on the left as it was, on the right as it is now. <b>What will you see on the right?</b>" },
      { t: 3, from: 0, ms: 5200, zoom: { 0: [560, 330, 900, 900], 1: [560, 330, 900, 900] }, rows: [["Day 1: vein", 2, C.crim]], marks: [[0, 893, 566, -96, -10, "a"], [1, 990, 742, -80, 60, "b"]], notes: [["a", "Day 1: the vein is black"], ["b", "Day 7: the clip, and no vein"]], cap: "Three seconds. The artery and its branches look the same on both days. The vein fills on day 1 only." },
      { t: 12, ms: 5200, rows: [["Day 1: vein", 2, C.crim]], none: "Day 7: no vein", marks: [[0, 1000, 1180, 110, 0, "a"]], notes: [["a", "Day 1: full from T6 down"]], cap: "Twelve seconds. On day 1 the veins of the cord stand full. On day 7 the picture is empty: the fistula is closed." }
    ] }
};
F.define("cord-film", {
  W: 1456, H: 556, narrow: { W: 980, H: 860 }, capLines: 2, steps: function (o) { return (RUNS[o.run] || RUNS.dsa).states.length - 1; }, aria: "Two views of an angiogram that plays as a film, with a clock and a time track",
  build: function (X) {
    var R = RUNS[X.o.run] || RUNS.dsa, svg = X.svg, nar = X.narrow, mv = X.move, fig = svg.parentNode, first = PANES[R.panes[0]], PH = nar ? 484 : 556, PWS = R.panes.map(function (k) { var c = PANES[k].crop; return Math.round(PH * c[2] / c[3]); });
    svg.style.position = "relative"; svg.style.zIndex = 1; var url = function (f) { return window.CONSULT && window.CONSULT.url ? window.CONSULT.url("img/" + f) : "img/" + f; };
    /* ---- frames: loaded once per view, drawn with a cross-fade */
    var reels = {}, dead = false;
    function reel(k) { if (reels[k]) return reels[k]; var d = PANES[k], r = reels[k] = { d: d, im: [], n: 0 }; d.t.forEach(function (t, i) { var m = new Image(); m.decoding = "async"; m.onload = function () { r.n++; if (!dead) loaded(); }; m.src = url(d.src + ("0" + (i + 1)).slice(-2) + ".webp"); r.im.push(m); }); return r; }
    var box = [0, 1].map(function (i) {
      var PW = PWS[i], x = i * (PWS[0] + 12), cv = document.createElement("canvas"); cv.width = Math.round(PW * 2); cv.height = Math.round(PH * 2); cv.setAttribute("aria-hidden", "true"); cv.style.cssText = "position:absolute;z-index:0;top:0;left:" + x / X.W * 100 + "%;width:" + PW / X.W * 100 + "%;height:" + PH / X.H * 100 + "%"; fig.insertBefore(cv, svg);
      var g = S("g", null, svg), clip = X.clip("M" + x + " 0H" + (x + PW) + "V" + PH + "H" + x + "Z"), lv = S("g", { "clip-path": clip }, g), nm = T(g, x + 12, 30, "", { size: 22, bold: true }), e0 = T(g, x + 12, PH - 14, "", { size: 22, bold: true }), e1 = T(g, x + PW - 12, PH - 14, "", { size: 22, bold: true, anchor: "end" });
      return { x: x, w: PW, cv: cv, c: cv.getContext("2d"), lv: lv, nm: nm, e0: e0, e1: e1, mk: X.g(svg, { "clip-path": clip }), r: null, v: null };
    });
    function head(b) { var d = b.r.d; [b.nm, b.e0, b.e1].forEach(function (t, i) { F.setText(t, [d.name, d.ends[0], d.ends[1]][i]); t.setAttribute("fill", d.ink); if (d.ink !== C.ink) { t.setAttribute("stroke", "#000"); t.setAttribute("stroke-width", 5); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); } }); b.lv.innerHTML = ""; b.lt = d.lev.map(function (l) { return [T(b.lv, b.x + 12, 0, l[0], { size: 20, fill: d.lv, halo: d.ink !== C.ink ? "#000" : null, hw: 4 }), l[1]]; }); }
    function paint(b, t) {
      var r = b.r, d = r.d, v = b.v, c = b.c, W = b.cv.width, Hh = b.cv.height, i = 0, k, ok = function (m) { return m && m.complete && m.naturalWidth; }; while (i < d.t.length - 1 && d.t[i + 1] <= t) i++;
      var f = i < d.t.length - 1 ? (t - d.t[i]) / (d.t[i + 1] - d.t[i]) : 0; c.globalAlpha = 1; for (k = i; k >= 0 && !ok(r.im[k]); k--) { /* the last picture that is there */ }
      if (k < 0) { c.fillStyle = d === PANES.cor || d === PANES.sag ? "#111" : "#C9C9C9"; c.fillRect(0, 0, W, Hh); return; }
      c.imageSmoothingQuality = "high"; c.drawImage(r.im[k], v[0], v[1], v[2], v[3], 0, 0, W, Hh); if (k === i && f > .02 && ok(r.im[i + 1])) { c.globalAlpha = f; c.drawImage(r.im[i + 1], v[0], v[1], v[2], v[3], 0, 0, W, Hh); c.globalAlpha = 1; }
      b.lt.forEach(function (l) { var y = (l[1] - v[1]) / v[3] * PH; l[0].setAttribute("y", F.r1(y + 7)); l[0].style.display = y < 48 || y > PH - 44 ? "none" : ""; });
    }
    /* ---- beside the film: seconds, time track, what the letters mean */
    var cx = nar ? 0 : PWS[0] + PWS[1] + 46, cy = nar ? PH + 24 : 0, cw = nar ? 460 : 1456 - cx, num = T(svg, cx, cy + 58, "0.0", { size: 72, bold: true, fill: C.navy, tab: true }); num.setAttribute("font-family", "Georgia,serif"); T(svg, cx + 160, cy + 34, "seconds after\nthe injection", { size: 20, fill: C.muted });
    cw = Math.min(cw, 430); var tr = S("g", null, svg), ty = cy + 104, th = 3 * 52, mx = R.max, X0 = function (t) { return cx + 6 + (cw - 40) * Math.min(t, mx) / mx; }, axis = S("g", null, tr);
    function ruler(s) { mx = s.max || R.max; axis.innerHTML = ""; (s.ticks || R.ticks).forEach(function (t, i, all) { S("path", { d: "M" + F.r1(X0(t)) + " " + ty + "V" + (ty + th), stroke: C.hair, "stroke-width": 1.5 }, axis); T(axis, X0(t), ty + th + 24, t + (i === all.length - 1 ? " s" : ""), { size: 20, fill: C.muted, anchor: "middle" }); }); }
    var cur = S("path", { stroke: C.ink, "stroke-width": 2 }, tr), bars = S("g", null, tr), grab = S("rect", { x: cx - 4, y: ty - 6, width: cw, height: th + 36, fill: "#fff", "fill-opacity": 0, "class": "cf-grab" }, tr), notes = X.g(), nx = nar ? 500 : cx, ny = nar ? cy + 24 : ty + th + 66;
    var now = 0, st = 0, shown = [], real = false, film = null, wait = null;
    function track(rows, none) { bars.innerHTML = ""; shown = (rows || []).map(function (r, i) { var y = ty + 4 + i * 52; T(bars, cx + 6, y + 16, r[0], { size: 20, bold: true, fill: r[2] === C.crim ? C.crimd : C.navy, halo: C.cream }); return { r: r, e: S("rect", { x: F.r1(X0(r[1])), y: y + 24, height: 16, fill: r[2] }, bars) }; }); if (none) T(bars, cx + 6, ty + 20 + (rows || []).length * 52, none, { size: 20, bold: true, fill: C.navy, halo: C.cream }); }
    function time(t) { now = t; F.setText(num, t.toFixed(1)); cur.setAttribute("d", "M" + F.r1(X0(t)) + " " + (ty - 6) + "V" + (ty + th)); shown.forEach(function (s) { s.e.setAttribute("width", F.r1(Math.max(0, X0(Math.min(t, s.r[3] || 999)) - X0(s.r[1])))); }); box.forEach(function (b) { paint(b, t); }); }
    function marks(s) {
      box.forEach(function (b) { b.mk.innerHTML = ""; }); (s.marks || []).forEach(function (m) { var b = box[m[0]], v = b.v, x = b.x + (m[1] - v[0]) / v[2] * b.w, y = (m[2] - v[1]) / v[3] * PH, L = Math.hypot(m[3], m[4]), ux = m[3] / L, uy = m[4] / L, ink = b.r.d.ink; F.arrow(b.mk, x + m[3], y + m[4], x + ux * 9, y + uy * 9, { color: ink, w: 2, head: 11 }); T(b.mk, x + m[3] + ux * 16, y + m[4] + uy * 16 + 8, m[5], { size: 24, bold: true, fill: ink, anchor: Math.abs(ux) < .5 ? "middle" : ux > 0 ? "start" : "end" }); });
      notes.innerHTML = ""; var y = ny; (s.notes || []).forEach(function (n) { var l = F.wrap(n[1], (nar ? 460 : cw) - 30, 20); T(notes, nx, y, n[0], { size: 22, bold: true, fill: C.navy }); T(notes, nx + 28, y, l, { size: 20, lh: 25 }); y += l.length * 25 + 12; });
    }
    function show(on) { box.forEach(function (b) { b.mk.classList.toggle("off", !on); }); notes.classList.toggle("off", !on); }
    function need(s, a) { return box.every(function (b) { return b.r.d.t.every(function (t, i) { return t > s.t + 1.1 || t < a - 1 || (b.r.im[i].complete && b.r.im[i].naturalWidth); }); }); }
    function loaded() { if (wait) wait(); else if (!film) time(now); }
    function view(s) { return box.map(function (b, i) { return ((s.zoom || {})[i] || b.r.d.crop).slice(); }); }
    function set(s) { (s.panes || R.panes).forEach(function (k, i) { var r = reel(k); if (box[i].r !== r) { box[i].r = r; box[i].v = r.d.crop.slice(); head(box[i]); } }); }
    function run(s, a, fade) {
      show(false); X.cap(s.cap.replace(/<b>.*?<\/b>/g, "").length > 20 && !fade ? s.cap : "&nbsp;"); var go = function () { wait = null; if (dead) return; var v0 = box.map(function (b) { return b.v.slice(); }), v1 = view(s), ms = real ? Math.max(300, (s.t - a) * 1000) : s.ms; X.cap(s.cap); film = mv.tween(ms, function (k) { box.forEach(function (b, i) { var e = F.EASE.io(clamp(k * 1.6, 0, 1)); b.v = v0[i].map(function (q, j) { return lerp(q, v1[i][j], e); }); }); time(lerp(a, s.t, k)); }, { ease: "lin", done: function () { film = null; marks(s); show(true); } }); };
      if (need(s, a)) go(); else { X.cap("Loading the film."); wait = function () { if (need(s, a)) go(); }; }
    }
    { var by = nar ? cy + 300 : 538, b1 = X.button(cx, by, "Play again", function () { var s = R.states[st]; if (!s.ms) return; mv.clear(); set(s); box.forEach(function (b) { b.v = b.r.d.crop.slice(); }); track(s.rows, s.none); run(s, s.from != null ? s.from : 0); }), b2 = X.button(cx + 122, by, "Real speed", function () { real = !real; b2.setAttribute("aria-pressed", String(real)); b1.click(); }); b2.setAttribute("aria-pressed", "false"); b1.style.zIndex = b2.style.zIndex = 2; }
    F.drag(svg, grab, function (x) { mv.clear(); film = null; wait = null; show(false); time(clamp((x - cx - 6) / (cw - 40) * mx, 0, mx)); });
    return { step: function (n, anim) {
      var s = R.states[n], was = now; st = n; film = null; wait = null; set(s); ruler(s); track(s.rows, s.none); b1.classList.toggle("hid", !s.ms); b2.classList.toggle("hid", !s.ms);
      if (anim && s.ms && !mv.still) run(s, s.from != null ? s.from : was); else { X.cap(s.cap); var v = view(s); box.forEach(function (b, i) { b.v = v[i]; }); time(s.t); marks(s); show(true); }
    }, destroy: function () { dead = true; Object.keys(reels).forEach(function (k) { reels[k].im.forEach(function (m) { m.onload = null; m.src = ""; }); }); } };
  }
});
})();
/* ============================================================ cord-clip
   The operation through the microscope: his left on the left, head up. Veins red and tense, dye, test clip, blue and slack within a minute, unchanged legs on waking.
   Facts: operative note, Day 2 (facts section 9 and note n-op). Drawn; the course of the vessels is schematic. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, r1 = F.r1;
var CAP = [
  "T8 is open, and so is the dura. The veins on the back of the cord are red, thick and pulsating. A healthy vein is blue and still. <b>Which vessel do you close?</b>",
  "A dye that glows in infrared light. The vein from the sleeve of the left T8 root lights up with the arteries, before any normal vein.",
  "A test clip on the first centimeter of that vein. The small artery in the dura can stay.",
  "Within one minute the veins turn blue and go slack: the cord can drain again. After ten minutes without a change in the nerve signals the clip stays, and the vein is cut.",
  "He wakes up exactly as weak as in the morning. <b>Has it failed?</b> No. The pressure is gone at once, and the cord needs months."
];
var ROW = [["Color of the veins", "red", "blue"], ["Pulse in the veins", "yes", "none"], ["Nerve signals from the legs", "small, late", "the same"], ["Power: hips, knees, ankles", "2, 3−, 1", "2, 3−, 1"]];
F.define("cord-clip", {
  W: 1456, H: 556, narrow: { W: 940, H: 980 }, steps: 4, aria: "The open spinal canal seen through the operating microscope, with the cord, the veins on its back and one vein that enters from the left",
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, x0 = 222, x1 = 900, y1 = 548, mid = 572, st = 0, BONE = mix(C.hair, C.white, .5), fld = S("g", { "clip-path": X.clip("M" + x0 + " 0H" + x1 + "V" + y1 + "H" + x0 + "Z") }, svg);
    S("rect", { x: x0, y: 0, width: x1 - x0, height: y1, fill: BONE }, fld);
    /* bone edge with its spongy inside, then the opening */
    var rnd = function (i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }, i, y; for (i = 0; i < 150; i++) { var bx = i % 2 ? x0 + 6 + rnd(i) * 52 : x1 - 58 + rnd(i) * 52; S("ellipse", { cx: r1(bx), cy: r1(rnd(i + 300) * y1), rx: r1(2 + rnd(i + 600) * 4), ry: r1(1.5 + rnd(i + 900) * 3), fill: mix(C.hair, C.slate, .28), opacity: .5 }, fld); }
    var open = F.spline([[300, -30], [290, 90], [296, 210], [286, 330], [298, 450], [292, 590], [848, 590], [842, 440], [852, 320], [840, 200], [850, 80], [842, -30]].map(function (p) { return p; }), true); S("path", { d: open, fill: mix(C.sky, C.white, .8), stroke: mix(C.hair, C.slate, .5), "stroke-width": 2 }, fld);
    /* the dura, held open by threads */
    var dur = function (sd) { var a = [], n = 9; for (var k = 0; k <= n; k++) { var yy = -20 + k * 66, pull = k % 2 ? 14 : 0; a.push([mid + sd * (172 + pull + (k === 5 && sd < 0 ? 6 : 0)), yy]); } var o = [[mid + sd * 290, 600], [mid + sd * 290, -40]]; return { d: F.spline(a) + "L" + o.map(function (p) { return r1(p[0]) + " " + r1(p[1]); }).join("L") + "Z", e: F.spline(a), p: a }; }, DL = dur(-1), DR = dur(1), cp = X.clip(open), dg = S("g", { "clip-path": cp }, fld);
    [DL, DR].forEach(function (D, s) { S("path", { d: D.d, fill: mix(C.g1, C.white, .35) }, dg); F.shade(X.defs, dg, D.d, C.slate, 10, .05); S("path", { d: D.e, fill: "none", stroke: C.slate, "stroke-width": 2.4 }, dg); D.p.forEach(function (p, k) { if (k % 2 && k < 9) { var sx = s ? 1 : -1; S("path", { d: "M" + r1(p[0]) + " " + r1(p[1]) + "L" + r1(p[0] + sx * 150) + " " + r1(p[1] - 6), stroke: C.navy, "stroke-width": 1.4, fill: "none" }, fld); S("circle", { cx: r1(p[0] + sx * 5), cy: r1(p[1]), r: 3, fill: C.navy }, fld); } }); });
    /* the cord with its groove and the fine roots */
    var cl = [], cr = []; for (y = -20; y <= 580; y += 30) { var b = Math.sin(y / 170) * 6; cl.push([mid - 122 + b, y]); cr.push([mid + 122 + b, y]); } var cd = F.spline(cl) + "L" + F.spline(cr.slice().reverse()).slice(1) + "Z", CORD = mix(C.cream, C.hair, .28);
    [-1, 1].forEach(function (s) { [40, 104, 168, 300, 364, 428].forEach(function (q, k) { for (var j = 0; j < 3; j++) S("path", { d: F.spline([[mid + s * 92, q + j * 13], [mid + s * 128, q + 16 + j * 13], [mid + s * 188, q + 62 + j * 7]]), fill: "none", stroke: mix(C.hair, C.slate, .35), "stroke-width": 3 }, fld); }); });
    S("path", { d: cd, fill: CORD }, fld); F.shade(X.defs, fld, cd, mix(C.slate, C.hair, .4), 34, .06, 6); S("path", { d: cd, fill: "none", stroke: mix(C.hair, C.slate, .6), "stroke-width": 2 }, fld); S("path", { d: F.spline(cl.map(function (p) { return [p[0] + 122, p[1]]; })), fill: "none", stroke: mix(C.hair, C.slate, .5), "stroke-width": 1.4, opacity: .7 }, fld);
    /* the sleeve of the left T8 root: a hole in the dura with the root and the vein */
    S("ellipse", { cx: 388, cy: 366, rx: 25, ry: 17, transform: "rotate(-24 388 366)", fill: mix(C.slate, C.white, .35), stroke: C.slate, "stroke-width": 2 }, fld); for (i = 0; i < 4; i++) S("path", { d: F.spline([[mid - 96, 268 + i * 11], [mid - 134, 304 + i * 9], [390, 368 + i * 3]]), fill: "none", stroke: mix(C.hair, C.slate, .35), "stroke-width": 3.4 }, fld);
    /* vessels: from the sleeve to the back of the cord, then up and down */
    var J = [mid + 4, 226], up = [J], dn = [J]; for (i = 1; i <= 6; i++) up.push([mid + (i % 2 ? 30 : -26) + (rnd(i) - .5) * 14, J[1] - i * 44]); for (i = 1; i <= 8; i++) dn.push([mid + (i % 2 ? -32 : 28) + (rnd(i + 40) - .5) * 14, J[1] + i * 44]);
    var SL = [[384, 366], [412, 340], [438, 322], [462, 286], [500, 262], [536, 254], J], V = [{ p: SL, w0: 19, w1: 9 }, { p: up, w0: 25, w1: 12 }, { p: dn, w0: 25, w1: 12 }];
    [[up, 2, -1], [up, 3, 1], [up, 5, 1], [dn, 2, 1], [dn, 4, 1], [dn, 5, -1], [dn, 6, 1]].forEach(function (a, k) { var q = a[0][a[1]], s = a[2]; V.push({ p: [q, [q[0] + s * 34, q[1] + 16], [q[0] + s * 58, q[1] + 6], [q[0] + s * 86, q[1] + 30 + rnd(k) * 14]], w0: 9, w1: 5, sm: 1 }); });
    var red = X.g(fld), blu = X.g(fld), ord = V.slice().sort(function (a, b) { return (b.sm || 0) - (a.sm || 0); });
    function vessel(g, v, c, dk) { var d = F.spline(v.p), o = S("path", { d: d, fill: "none", stroke: dk, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), f = S("path", { d: d, fill: "none", stroke: c, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), h = S("path", { d: d, fill: "none", stroke: mix(c, C.white, .5), "stroke-linecap": "round", opacity: .55, transform: "translate(-2 -2)" }, g); return { o: o, f: f, h: h, len: f.getTotalLength ? f.getTotalLength() : 900 }; }
    ord.forEach(function (v) { v.r = vessel(red, v, C.crim, C.crimd); }); ord.forEach(function (v) { v.b = vessel(blu, v, C.blue, mix(C.blue, C.navy, .55)); });
    function width(g, w) { g.o.setAttribute("stroke-width", r1(w + 4)); g.f.setAttribute("stroke-width", r1(w)); g.h.setAttribute("stroke-width", r1(w * .22)); }
    /* k = 0 red and tense, 1 blue and slack; the change runs from the clip up and down the cord */
    function vein(k, pulse) { V.forEach(function (v, i) { var w = F.lerp(v.w0, v.w1, k) * (1 + (pulse || 0)); width(v.r, w); width(v.b, w); var t = F.clamp(i === 0 ? k * 4 : v.sm ? k * 1.6 - .5 : k * 1.35 - .15, 0, 1); ["o", "f", "h"].forEach(function (q) { v.b[q].setAttribute("stroke-dasharray", v.b.len + 40); v.b[q].setAttribute("stroke-dashoffset", r1((v.b.len + 40) * (1 - t))); v.b[q].style.opacity = t > 0 ? q === "h" ? .55 : 1 : 0; }); }); red.classList.toggle("off", k >= 1); }
    /* what stays red: the few millimeters between the hole and the clip */
    var stump = X.g(fld), SP = { p: [[384, 366], [402, 349], [414, 339]] }, sv = vessel(stump, SP, C.crim, C.crimd); width(sv, 17);
    /* the clip across the vein, close to the dura */
    var cg = X.g(fld), ci = S("g", { transform: "translate(424 331) rotate(52)" }, cg); [-6, 6].forEach(function (o) { S("rect", { x: -24, y: o - 4, width: 58, height: 8, rx: 2, fill: C.g2, stroke: C.ink, "stroke-width": 1.8 }, ci); }); S("path", { d: "M34 -10C52 -16 66 -8 66 0C66 8 52 16 34 10", fill: "none", stroke: C.ink, "stroke-width": 6.5 }, ci); S("path", { d: "M34 -10C52 -16 66 -8 66 0C66 8 52 16 34 10", fill: "none", stroke: C.g2, "stroke-width": 3 }, ci);
    /* the dye */
    var dye = X.g(fld), fl = X.uid("gl"), ff = S("filter", { id: fl, filterUnits: "userSpaceOnUse", x: x0, y: -40, width: 700, height: 640 }, X.defs); S("feGaussianBlur", { stdDeviation: 7 }, ff); S("rect", { x: x0, y: 0, width: x1 - x0, height: y1, fill: "#0b1420", opacity: .9 }, dye); S("path", { d: cd, fill: "none", stroke: C.g3, "stroke-width": 1.5, opacity: .35 }, dye); S("path", { d: DL.e, fill: "none", stroke: C.g3, "stroke-width": 1.5, opacity: .35 }, dye); S("path", { d: DR.e, fill: "none", stroke: C.g3, "stroke-width": 1.5, opacity: .35 }, dye);
    var gl = ord.map(function (v) { var d = F.spline(v.p), a = S("path", { d: d, fill: "none", stroke: C.white, "stroke-width": v.w0 + 6, "stroke-linecap": "round", filter: "url(#" + fl + ")", opacity: .5 }, dye), b = S("path", { d: d, fill: "none", stroke: C.white, "stroke-width": v.w0 * .8, "stroke-linecap": "round" }, dye); return { v: v, e: [a, b] }; });
    function glow(k) { gl.forEach(function (g) { var i = V.indexOf(g.v), t = F.clamp(i === 0 ? k * 3 : g.v.sm ? k * 2 - 1 : k * 1.5 - .5, 0, 1), L = g.v.b.len + 40; g.e.forEach(function (e, q) { e.setAttribute("stroke-dasharray", L); e.setAttribute("stroke-dashoffset", r1(L * (1 - t))); e.style.opacity = t > 0 ? q ? 1 : .5 : 0; }); }); }
    S("path", { d: "M" + x0 + " 0H" + x1 + "V" + y1 + "H" + x0 + "Z", fill: "none", stroke: C.g3, "stroke-width": 1.5 }, svg);
    /* names, on the left */
    F.label(svg, 0, 62, "Dura", "held open by threads", { w: 200, to: [352, 56], from: [62, 56] }); F.label(svg, 0, 176, "Veins", "on the back of the cord", { w: 200, to: [mid - 34, 170], from: [68, 170] });
    F.label(svg, 0, 300, "Vein from\nthe sleeve", "of the left T8 root", { w: 200, to: [408, 344], from: [120, 318] }); var ct = X.g(); F.label(ct, 0, 440, "Clip", "on its first centimeter", { w: 200, to: [447, 385], from: [52, 432] }); T(svg, 0, 520, "His left is on the left,\nhis head is up.", { size: 18, fill: C.muted });
    /* right side: clock and table */
    var px = nar ? 20 : 960, pw = nar ? 900 : 496, py = nar ? 620 : 0, ck = X.g(), num = T(ck, px, py + 58, "0 s", { size: 60, bold: true, fill: C.navy, tab: true }); num.setAttribute("font-family", "Georgia,serif"); T(ck, px + 150, py + 34, "after\nthe test clip", { size: 21, fill: C.muted });
    var ty = py + 122, rh = nar ? 54 : 70, c1 = px + pw - (nar ? 330 : 250), c2 = px + pw - (nar ? 120 : 104), hd = S("g", null, svg); T(hd, c1, ty, "Before", { size: 21, bold: true, fill: C.navy }); var ha = X.g(hd); T(ha, c2, ty, "After", { size: 21, bold: true, fill: C.navy }); S("line", { x1: px, y1: ty + 14, x2: px + pw, y2: ty + 14, stroke: C.navy, "stroke-width": 3 }, hd);
    var rows = ROW.map(function (r, i) { var g = X.g(), yy = ty + 14 + rh * (i + .5) + 7, q = F.wrap(r[0], c1 - px - 14, 21, false); T(g, px, yy - (q.length - 1) * 13, q, { size: 21, lh: 26 }); T(g, c1, yy, r[1], { size: 21, bold: true, fill: i === 0 ? C.crimd : C.ink }); var a = X.g(g); T(a, c2, yy, r[2], { size: 21, bold: true, fill: i === 0 ? C.blue : C.ink }); S("line", { x1: px, y1: ty + 14 + rh * (i + 1), x2: px + pw, y2: ty + 14 + rh * (i + 1), stroke: C.hair, "stroke-width": 1.5 }, g); return { g: g, a: a }; });
    var ph = 0, lp = mv.loop(function (dt) { if (st > 2) return; ph += dt / 1000; var s = Math.sin(ph * 7.5); vein(0, .055 * (s > 0 ? s : s * .4)); });
    return { step: function (n, anim) {
      st = n; dye.classList.toggle("off", n !== 1); cg.classList.toggle("off", n < 2); stump.classList.toggle("off", n < 2); ct.classList.toggle("off", n < 2); ck.classList.toggle("off", n < 2 || n > 3); ha.classList.toggle("off", n < 3);
      rows.forEach(function (r, i) { r.g.classList.toggle("off", i === 3 && n < 4); r.a.classList.toggle("off", n < 3); });
      if (n < 3) { vein(0, 0); F.setText(num, "0 s"); }
      if (n === 1) { if (anim) { glow(0); mv.tween(2600, glow, { ease: "lin", delay: 350 }); } else glow(1); }
      if (n === 3 && anim) { vein(0, 0); ha.classList.add("off"); rows.forEach(function (r) { r.a.classList.add("off"); }); mv.tween(5200, function (t) { vein(t, 0); F.setText(num, Math.round(60 * t) + " s"); }, { ease: "lin", done: function () { ha.classList.remove("off"); rows.forEach(function (r) { r.a.classList.remove("off"); }); } }); }
      else if (n >= 3) { vein(1, 0); F.setText(num, "60 s"); }
      X.cap(CAP[n]);
    }, destroy: function () { lp.off = true; } };
  }
});
})();
/* ============================================================ cord-waiting
   What waiting costs. The Aminoff-Logue gait scale against the months since the first symptom.
   40 consecutive patients (Takai 2019): right diagnosis first, n = 9, treated after 4 months (median), gait 2.1 (SD 1.5) and 1.1 (1.5) after treatment; wrong diagnosis first, n = 31, 11 months, 3.6 (1.4) and 3.0 (1.6).
   Registry of 1,916 (El-Hajj 2026): median 9 months, IQR 4 to 18. 106 published patients who could not stand (Prieto 2009): gait better in 73%, grade 1 in fewer than 6%, normal in none.
   Raymond: walker 4, cane 3 and wheelchair 5 as charted; grades 1 and 2 before the cane are read from his stair counts. */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, clamp = F.clamp, lerp = F.lerp;
/* people as short lines between joints: [hip, shoulder, head, arm, arm, leg, leg], feet on y = 0, 74 high */
var POSE = [
  { h: [0, -37], s: [2, -60], d: [5, -71], a: [[[2, -58], [-7, -48], [-9, -36]], [[2, -58], [10, -47], [17, -40]]], l: [[[0, -37], [9, -20], [14, -3], [20, -1]], [[0, -37], [-4, -19], [-14, -5], [-10, -1]]] },
  { h: [0, -36], s: [4, -58], d: [8, -69], a: [[[4, -56], [-3, -46], [-3, -34]], [[4, -56], [10, -45], [13, -35]]], l: [[[0, -36], [7, -19], [7, -3], [13, -1]], [[0, -36], [-2, -18], [-9, -4], [-4, -1]]] },
  { h: [-2, -35], s: [7, -55], d: [13, -65], a: [[[7, -53], [3, -41], [7, -30]], [[7, -53], [13, -42], [10, -29]]], l: [[[-2, -35], [6, -20], [4, -3], [10, -1]], [[-2, -35], [-2, -18], [-7, -3], [-1, -1]]] },
  { h: [-2, -36], s: [5, -57], d: [10, -68], a: [[[5, -55], [0, -44], [2, -32]], [[5, -55], [13, -46], [20, -37]]], l: [[[-2, -36], [6, -20], [5, -3], [11, -1]], [[-2, -36], [-3, -18], [-9, -4], [-4, -1]]], x: "M20 -38L23 0M16 -38H23" },
  { h: [-8, -35], s: [4, -54], d: [11, -63], a: [[[4, -52], [8, -40], [20, -35]], [[4, -52], [11, -41], [22, -35]]], l: [[[-8, -35], [1, -20], [-2, -3], [4, -1]], [[-8, -35], [-7, -18], [-14, -4], [-9, -1]]], x: "M12 -35H28M14 -35L10 0M27 -35L31 0M13 -18H29" },
  { h: [-6, -24], s: [-7, -47], d: [-3, -58], a: [[[-7, -45], [-3, -34], [6, -29]]], l: [[[-6, -24], [11, -25], [14, -8], [21, -7]]], x: "M-16 -46V-24M-12 -21H8M8 -21L14 -5H22M-19 -45H-15", w: [[-9, -13, 13], [13, -4, 4]] }
];
function person(g, x, y, p, col, k) {
  var o = S("g", { transform: "translate(" + x + " " + y + ") scale(" + k + ")", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g), ln = function (q, w, c) { S("path", { d: F.spline(q), stroke: c || col, "stroke-width": w }, o); }, li = mix(col, C.white, .35);
  ln(p.a[0], 4.6, li); if (p.l[1]) ln(p.l[1], 7, li); S("path", { d: "M" + p.h.join(" ") + "L" + p.s.join(" "), stroke: col, "stroke-width": 13 }, o); ln(p.l[0], 7, col); if (p.a[1]) ln(p.a[1], 4.6, col); S("circle", { cx: p.d[0], cy: p.d[1], r: 7, fill: col, stroke: "none" }, o); if (p.x) S("path", { d: p.x, stroke: C.navy, "stroke-width": 2.6 }, o); (p.w || []).forEach(function (w) { S("circle", { cx: w[0], cy: w[1], r: w[2], stroke: C.navy, "stroke-width": 2.6 }, o); }); return o;
}
var NAME = [["0", "normal"], ["1", "weak, does everything"], ["2", "does less, no support"], ["3", "one cane"], ["4", "walker or two canes"], ["5", "wheelchair"]];
var RAY = [[0, 1], [3, 1], [3.1, 2], [7, 2], [7.1, 3], [8.6, 3], [8.65, 4], [8.95, 4], [9, 5], [9.1, 5]];
var CAP = [
  "Six ways to get through the day: the Aminoff-Logue gait scale, from normal at the top to a wheelchair at the bottom. Below, the months since the first symptom.",
  "Nine patients whose first diagnosis was right. Treated after 4 months, they had lost two grades and got one back [@Takai2019].",
  "Thirty-one of the same forty were first told lumbar stenosis or something else. Treated after 11 months, worse to begin with (p = 0.013) and worse in the end (p = 0.006) [@Takai2019].",
  "This is no exception: in 1,916 patients half had waited more than 9 months, and one in four more than 18 [@ElHajj2026].",
  "Raymond on the day of surgery: month nine, and he cannot stand. <b>Where will he be in six months?</b> Choose a row.",
  "Of 106 published patients who could not stand, 73% walked better after treatment, fewer than 6% nearly normally, nobody normally [@Prieto2009].",
  "Six months later he walks with one cane and sleeps upstairs: a good result for a man who could not stand. Recognized in month three, he might never have needed the cane."
];
F.define("cord-waiting", {
  W: 1456, H: 556, narrow: { W: 1040, H: 800 }, steps: 6, aria: "Gait disability on a scale from 0 to 5 against the time from the first symptom to treatment, for two groups of patients and for this patient", capLines: 2,
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, st = 0, y0 = 46, rh = 88, Y = function (g) { return y0 + g * rh; }, x0 = 356, mo = nar ? 34 : 54, Xm = function (m) { return x0 + 30 + m * mo; }, xa = Xm(12) + (nar ? 92 : 106), xr = xa + (nar ? 46 : 52), yb = Y(5) + 34;
    /* ---- the scale: people and words */
    NAME.forEach(function (n, i) { person(svg, 34, Y(i) + 38, POSE[i], C.slate, .98); T(svg, 80, Y(i) + 8, n[0], { size: 30, bold: true, fill: C.navy }).setAttribute("font-family", "Georgia,serif"); T(svg, 108, Y(i) + 7, n[1], { size: 20 }); S("line", { x1: x0, y1: Y(i), x2: xr, y2: Y(i), stroke: C.hair, "stroke-width": 1.5 }, svg); });
    /* ---- the axis */
    var ax = S("g", null, svg); S("path", { d: "M" + x0 + " " + yb + "H" + (Xm(12) + 14) + "M" + (Xm(12) + 24) + " " + (yb - 7) + "l-8 14M" + (Xm(12) + 32) + " " + (yb - 7) + "l-8 14M" + (Xm(12) + 28) + " " + yb + "H" + xr, fill: "none", stroke: C.navy, "stroke-width": 2 }, ax); [0, 3, 6, 9, 12].forEach(function (m) { S("line", { x1: Xm(m), y1: yb, x2: Xm(m), y2: yb + 7, stroke: C.navy, "stroke-width": 1.5 }, ax); T(ax, Xm(m), yb + 28, m === 0 ? "0" : String(m), { size: 20, fill: C.muted, anchor: "middle" }); }); T(ax, Xm(12) + 18, yb + 28, "months", { size: 20, fill: C.muted }); T(ax, xr, y0 - 26, "after treatment", { size: 20, bold: true, fill: C.navy, anchor: "end" }); T(ax, Xm(0) - 24, y0 - 26, "since the first symptom", { size: 20, bold: true, fill: C.navy });
    /* ---- registry: median and quartiles, and an arrow for the part beyond the axis */
    var reg = X.g(); S("rect", { x: Xm(4), y: Y(0) - 14, width: Xm(12) + 14 - Xm(4), height: yb - Y(0) + 14, fill: C.g1, opacity: .6 }, reg); S("line", { x1: Xm(9), y1: Y(0) - 14, x2: Xm(9), y2: yb, stroke: C.navy, "stroke-width": 2, "stroke-dasharray": "3 6" }, reg); T(reg, Xm(4) + 8, yb - 34, ["median 9 months, middle", "half 4 to 18, n = 1,916"], { size: 20, fill: C.navy, halo: true }); svg.insertBefore(reg, ax);
    /* ---- a group: from no symptom to treatment, then what is left */
    function group(m, a, sa, b, sb, col, name, n, ly, side) {
      var g = X.g(), o = { g: g }, up = S("path", { fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g), dn = S("path", { fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "1 10" }, g), wh = function (x, v, s) { var z = S("g", null, g); S("path", { d: "M" + x + " " + Y(Math.max(0, v - s)) + "V" + Y(Math.min(5, v + s)) + "M" + (x - 7) + " " + Y(Math.max(0, v - s)) + "h14M" + (x - 7) + " " + Y(Math.min(5, v + s)) + "h14", stroke: col, "stroke-width": 1.8, fill: "none" }, z); S("circle", { cx: x, cy: Y(v), r: 9, fill: col, stroke: C.cream, "stroke-width": 2.5 }, z); return z; }, w1 = wh(Xm(m), a, sa), w2 = wh(xa + (side || 0), b, sb), t = S("g", null, g);
      T(t, Xm(m) - 14, Y(a) + ly[0], a.toFixed(1), { size: 26, bold: true, fill: col, anchor: "end", halo: true }); T(t, xa + (side || 0) + (side > 0 ? 16 : -16), Y(b) + ly[1], b.toFixed(1), { size: 26, bold: true, fill: col, anchor: side > 0 ? "start" : "end", halo: true }); T(t, ly[2], ly[3], [name, n], { size: 20, bold: true, fill: col, halo: true });
      var P = []; for (var i = 0; i <= 40; i++) { var u = i / 40; P.push([Xm(m * u), Y(a * Math.pow(u, 1.25))]); } o.set = function (k) { var c = clamp(k * 1.5, 0, 1), d = clamp((k - .66) * 3, 0, 1), q = P.slice(0, Math.max(2, Math.round(c * 40) + 1)); up.setAttribute("d", F.poly(q)); w1.style.opacity = c >= 1 ? 1 : 0; dn.setAttribute("d", d > 0 ? "M" + Xm(m) + " " + Y(a) + "L" + F.r1(lerp(Xm(m), xa + (side || 0), d)) + " " + F.r1(lerp(Y(a), Y(b), d)) : "M0 0"); w2.style.opacity = d >= 1 ? 1 : 0; t.style.opacity = k >= 1 ? 1 : 0; }; t.style.transition = w1.style.transition = w2.style.transition = "opacity .4s"; return o;
    }
    var early = group(4, 2.1, 1.5, 1.1, 1.5, C.blue, "right diagnosis first", "n = 9, treated after 4 months", [30, -14, nar ? Xm(4) + 60 : Xm(5.2), Y(.42)], -16), late = group(11, 3.6, 1.4, 3, 1.6, C.navy, "wrong diagnosis first", "n = 31, treated after 11 months", [30, -14, Xm(0) - 6, Y(4.38)], 16);
    /* ---- Raymond */
    var ray = X.g(), rp = S("path", { fill: "none", stroke: C.crim, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, ray), rd = S("path", { fill: "none", stroke: C.crim, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "1 10" }, ray), rc = S("circle", { r: 10, fill: C.crim, stroke: C.cream, "stroke-width": 2.5 }, ray), re = S("circle", { r: 10, fill: C.crim, stroke: C.cream, "stroke-width": 2.5 }, ray), rt = T(ray, Xm(0), Y(1) - 16, "Raymond", { size: 22, bold: true, fill: C.crimd, halo: true }), RP = RAY.map(function (p) { return [Xm(p[0]), Y(p[1])]; }), RT = new F.Track(RP);
    function rset(k, e) { var q = [RP[0]], L = RT.len * k; RT.l.forEach(function (l, i) { if (i && l < L) q.push(RP[i]); }); var z = RT.at(L); q.push(z); rp.setAttribute("d", F.poly(q)); rc.setAttribute("cx", z[0]); rc.setAttribute("cy", z[1]); var a = RP[RP.length - 1], b = [xa, Y(3)]; rd.setAttribute("d", e > 0 ? "M" + F.r1(a[0]) + " " + F.r1(a[1]) + "L" + F.r1(lerp(a[0], b[0], e)) + " " + F.r1(lerp(a[1], b[1], e)) : "M0 0"); re.setAttribute("cx", b[0]); re.setAttribute("cy", b[1]); re.setAttribute("opacity", e >= 1 ? 1 : 0); }
    /* ---- the guess */
    var gs = X.g(), pick = null; T(gs, xr + 24, y0 - 26, nar ? "guess" : "your guess", { size: 20, bold: true, fill: C.navy }); var bs = NAME.map(function (n, i) { return X.button(xr + 44, Y(i), n[0], function () { pick = i; bs.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); }); X.cap("You said grade " + i + ", " + n[1] + ". " + (i === 0 ? "Nobody in the literature got there from a wheelchair." : i === 1 ? "Fewer than 6 in 100 get there." : i === 5 ? "About one in four stays there." : "Go on and see.")); X.emit("guess", { grade: i }); }, { anchor: "middle", size: 22, label: "Grade " + i + ", " + n[1] }); }); 
    /* ---- the 106 */
    var dx = nar ? 380 : xr + 24, dy = nar ? 600 : 78, dots = X.g(), D = []; for (var i = 0; i < 100; i++) { var c = i % 10, r = Math.floor(i / 10), kind = i < 5 ? 0 : i < 73 ? 1 : 2; D.push(S("circle", { cx: dx + 12 + c * (nar ? 30 : 23.4), cy: dy + 12 + r * (nar ? 17 : 23.4), r: nar ? 7 : 8.6, fill: kind === 0 ? C.blue : kind === 1 ? mix(C.sky, C.white, .3) : C.g2, stroke: kind === 2 ? C.g3 : C.blue, "stroke-width": 1.5 }, dots)); }
    var tx = nar ? dx - 360 : dx, ty = nar ? dy + 16 : dy + 272; T(dots, nar ? tx : dx, nar ? dy + 8 : 26, ["Of 100 who could", "not stand"], { size: 20, bold: true, fill: C.navy }); [["fewer than 6", "walk nearly normally", C.blue], ["73 in all", "walk better", C.blue], ["27", "do not", C.muted]].forEach(function (q, i) { var yy = ty + (nar ? 56 : 0) + i * (nar ? 34 : 54); T(dots, nar ? tx : dx, yy, q[0], { size: 22, bold: true, fill: q[2] }); T(dots, nar ? tx + 140 : dx, nar ? yy : yy + 24, q[1], { size: 20 }); });
    return { step: function (n, anim) {
      st = n; void st; early.g.classList.toggle("off", n < 1); early.g.classList.toggle("dim", n >= 4); late.g.classList.toggle("off", n < 2); late.g.classList.toggle("dim", n >= 4); reg.classList.toggle("off", n !== 3); ray.classList.toggle("off", n < 4); gs.classList.toggle("off", n !== 4); dots.classList.toggle("off", n < 5); bs.forEach(function (b) { b.classList.toggle("hid", n !== 4); b.setAttribute("aria-pressed", "false"); });
      early.set(1); late.set(1); rset(1, n >= 6 ? 1 : 0);
      if (anim && n === 1) { early.set(0); mv.tween(1900, early.set, { ease: "lin" }); } if (anim && n === 2) { late.set(0); mv.tween(2100, late.set, { ease: "lin" }); } if (anim && n === 4) { rset(0, 0); mv.tween(2400, function (t) { rset(t, 0); }, { ease: "lin" }); } if (anim && n === 5) D.forEach(function (d, i) { d.setAttribute("opacity", 0); mv.after(150 + i * 9, function () { d.setAttribute("opacity", 1); }); }); else D.forEach(function (d) { d.setAttribute("opacity", 1); }); if (anim && n === 6) mv.tween(1200, function (t) { rset(1, t); });
      X.cap(CAP[n]);
    } };
  }
});
/* papers cited only by these figures (fields from PubMed); the case may repeat them in refs.js */
if (window.CASEPACK) window.CASEPACK({ id: "cord", refs: {
  Takai2019: { pmid: "31420211", doi: "10.1016/j.jos.2019.07.014", au: ["Takai K", "Taniguchi M"], n: 2, title: "Clinical and neuroimaging findings of spinal dural arteriovenous fistulas: How to avoid misdiagnosis of this disease", j: "J Orthop Sci", y: 2019, v: "24", i: "6", p: "1027-1032" },
  Prieto2009: { pmid: "19618103", doi: "10.1007/s00701-009-0439-6", au: ["Prieto R", "Pascual JM", "Gutiérrez R"], n: 4, title: "Recovery from paraplegia after the treatment of spinal dural arteriovenous fistula: case report and review of the literature", j: "Acta Neurochir (Wien)", y: 2009, v: "151", i: "11", p: "1385-97" },
  Flanagan2016: { pmid: "26677112", doi: "10.1002/ana.24582", au: ["Flanagan EP", "Kaufmann TJ", "Krecke KN"], n: 8, title: "Discriminating long myelitis of neuromyelitis optica from sarcoidosis", j: "Ann Neurol", y: 2016, v: "79", i: "3", p: "437-47" },
  Zalewski2017: { pmid: "27913626", doi: "10.1136/jnnp-2016-314738", au: ["Zalewski NL", "Morris PP", "Weinshenker BG"], n: 11, title: "Ring-enhancing spinal cord lesions in neuromyelitis optica spectrum disorders", j: "J Neurol Neurosurg Psychiatry", y: 2017, v: "88", i: "3", p: "218-225" }
} });
})();
/* ============================================================ cord-steroids
   Three times the same experiment. a: stairs without a stop over nine months, with the two epidural injections (methylprednisolone 80 mg). b: the four days of 1 g by vein, meters with a walker.
   c: what others report. Palermo 2026 (161 patients in case series, 86 in case reports), Yang 2026 (516 patients), epidural injections: single reports without a denominator (Sharma 2016, Annaswamy 2017, Slimp 2022, Dunay 2025). */
(function () {
"use strict";
var F = window.CordFig, C = F.C, S = F.S, T = F.T, mix = F.mix, lerp = F.lerp;
var P1 = [[-274, 28], [-243, 28], [-213, 22], [-182, 20]], D1 = [[-182, 20], [-181.4, 0], [-175, 0]], R1 = [[-175, 0], [-168, 9], [-152, 16], [-122, 14], [-91, 15], [-63, 10]], D2 = [[-63, 10], [-62.4, 0], [-53, 0]], R2 = [[-53, 0], [-48, 4], [-42, 6], [-21, 5], [-14, 4], [-12, 0], [0, 0]];
var IV = [[-10, 10], [-1.8, 10], [16, 5], [27, 0], [40, 0], [76, 0]], DOSE = [0, 23.6, 47.9, 71.3];
var CAP = [
  "How many stairs can he climb without a stop? Diane’s kitchen calendar has the answer for nine months. His bedroom is 14 steps up.",
  "Month −6: a steroid injection for “stenosis”. The same evening his legs are rubber. Seven days on the couch, then 80% comes back.",
  "Four months later he gets the same injection at the same level. <b>What happens?</b>",
  "The same again: worse the same evening, ten days this time, and he needs a cane from then on.",
  "Then 1 gram by vein for “myelitis”. After 16 hours he walks half as far, after 27 hours he cannot stand. Three exposures, three steps down.",
  "Others have seen this. After steroids 55% got worse in case series and 81% in single case reports, which are written about the bad ones [@Palermo2026].",
  "It may last, too: after steroids the odds of later improvement were about half, 0.56 (95% CI 0.40 to 0.78; 516 patients) [@Yang2026]. Worse within days of steroids: stop, and look for vessels."
];
F.define("cord-steroids", {
  W: 1456, H: 556, narrow: { W: 1040, H: 1010 }, steps: 6, aria: "Stairs the patient could climb over nine months with two steroid injections, his walking during four days of steroids, and published numbers", capLines: 2,
  build: function (X) {
    var svg = X.svg, nar = X.narrow, mv = X.move, x0 = 54, x1 = nar ? 660 : 620, y0 = 92, y1 = 452, XD = function (d) { return lerp(x0, x1, (d + 280) / 280); }, YS = function (n) { return lerp(y1, y0, n / 30); };
    var bx0 = nar ? 760 : 716, bx1 = nar ? 1024 : 930, XH = function (h) { return lerp(bx0, bx1, (h + 10) / 86); }, YM = function (m) { return lerp(y1, y0, m / 11); };
    /* ---- a: stairs. The panel is wide while it stands alone and makes room when the others come */
    var wide = nar ? x1 : 1330, U = [], A = S("g", null, svg), at = function (e, f) { U.push(function () { var o = f(); for (var k in o) e.setAttribute(k, o[k]); }); return e; }; T(A, 0, 26, "a", { size: 24, bold: true, fill: C.navy }); T(A, 26, 25, "Stairs without a stop", { size: 22, bold: true, fill: C.navy });
    [0, 14, 28].forEach(function (n) { at(S("line", { x1: x0, y1: YS(n), y2: YS(n), stroke: n === 14 ? C.slate : n ? C.hair : C.navy, "stroke-width": n ? 1.5 : 2, "stroke-dasharray": n === 14 ? "3 7" : null }, A), function () { return { x2: F.r1(x1) }; }); T(A, x0 - 12, YS(n) + 7, String(n), { size: 20, fill: C.muted, anchor: "end" }); }); T(A, x0 + 8, YS(14) - 10, "up to his bedroom", { size: 20, fill: C.slate });
    [[-274, "−9"], [-182, "−6"], [-91, "−3"], [0, "today"]].forEach(function (t) { at(S("line", { y1: y1, y2: y1 + 7, stroke: C.navy, "stroke-width": 1.5 }, A), function () { return { x1: F.r1(XD(t[0])), x2: F.r1(XD(t[0])) }; }); at(T(A, 0, y1 + 30, t[1], { size: 20, fill: C.muted, anchor: t[0] ? "middle" : "end" }), function () { return { x: F.r1(XD(t[0])) }; }); }); T(A, x0, y1 + 58, "months", { size: 20, fill: C.muted });
    var map = function (p, fx, fy) { return p.map(function (q) { return [fx(q[0]), fy(q[1])]; }); }, seg = function (parent, get, col, w) { var e = S("path", { fill: "none", stroke: col, "stroke-width": w || 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, parent), o = { e: e, k: 0, set: function (k) { o.k = k; if (k <= 0) { e.setAttribute("d", "M0 0"); return; } var pts = get(), tr = new F.Track(pts), L = tr.len * k, q = [pts[0]]; tr.l.forEach(function (l, i) { if (i && l < L) q.push(pts[i]); }); q.push(tr.at(L)); e.setAttribute("d", F.poly(q)); } }; return o; };
    var hits = [-182, -63].map(function (d, i) { var g = X.g(A), z = S("g", null, g); at(z, function () { return { transform: "translate(" + F.r1(XD(d)) + " 0)" }; }); S("line", { x1: 0, y1: y0 - 14, x2: 0, y2: y1, stroke: C.crim, "stroke-width": 2, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, z); S("path", { d: F.poly([[-8, y0 - 26], [8, y0 - 26], [0, y0 - 12]], true), fill: C.crim }, z); T(z, 0, y0 - 38, i ? "injection 2" : "injection 1", { size: 20, bold: true, fill: C.crimd, anchor: "middle" }); return g; });
    var s = [[P1, C.navy], [R1, C.navy], [R2, C.navy], [D1, C.crim, 6], [D2, C.crim, 6]].map(function (q) { return seg(A, function () { return map(q[0], XD, YS); }, q[1], q[2]); }), n1 = X.g(A), n2 = X.g(A); at(T(n1, 0, y1 - 14, "7 days", { size: 20, bold: true, fill: C.crimd, anchor: "end" }), function () { return { x: F.r1(XD(-182) - 11) }; }); at(T(n2, 0, y1 - 14, "10 days", { size: 20, bold: true, fill: C.crimd, anchor: "end" }), function () { return { x: F.r1(XD(-63) - 11) }; });
    function relay(x) { x1 = x; U.forEach(function (f) { f(); }); s.forEach(function (q) { q.set(q.k); }); }
    /* ---- b: four days, hour by hour */
    var B = X.g(); T(B, bx0 - 54, 26, "b", { size: 24, bold: true, fill: C.navy }); T(B, bx0 - 28, 25, nar ? "Meters, with a walker" : "Meters, with a walker", { size: 22, bold: true, fill: C.navy }); [0, 5, 10].forEach(function (n) { S("line", { x1: bx0, y1: YM(n), x2: bx1, y2: YM(n), stroke: n ? C.hair : C.navy, "stroke-width": n ? 1.5 : 2 }, B); T(B, bx0 - 12, YM(n) + 7, String(n), { size: 20, fill: C.muted, anchor: "end" }); });
    [0, 24, 48, 72].forEach(function (h) { S("line", { x1: XH(h), y1: y1, x2: XH(h), y2: y1 + 7, stroke: C.navy, "stroke-width": 1.5 }, B); T(B, XH(h), y1 + 30, String(h), { size: 20, fill: C.muted, anchor: "middle" }); }); T(B, bx0, y1 + 58, "hours after the first gram", { size: 20, fill: C.muted }); DOSE.forEach(function (h) { S("path", { d: F.poly([[XH(h) - 8, y0 - 26], [XH(h) + 8, y0 - 26], [XH(h), y0 - 12]], true), fill: C.crim }, B); }); T(B, XH(-6), y0 - 38, "1 g by vein, four times", { size: 20, bold: true, fill: C.crimd }); S("line", { x1: XH(0), y1: y0 - 12, x2: XH(0), y2: y1, stroke: C.crim, "stroke-width": 2, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, B);
    var b0 = seg(B, function () { return map(IV.slice(0, 2), XH, YM); }, C.navy), b1 = seg(B, function () { return map(IV.slice(1), XH, YM); }, C.crim, 6), nb = X.g(B); T(nb, XH(31), YM(5) + 27, "27 h: cannot\nstand", { size: 20, bold: true, fill: C.crimd, halo: true });
    /* ---- the guess */
    var opt = [["none", "Nothing", "Then the first time was a coincidence. Look."], ["better", "He gets better", "That is why he got it. Look."], ["same", "The same again", "Look."]], bs = opt.map(function (o, i) { return X.button(lerp(x0, wide, 217 / 280) + 22, YS(27) + i * 48, o[1], function () { bs.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); }); X.cap("Your guess: <b>" + o[1].toLowerCase() + "</b>. " + o[2]); X.emit("guess", { value: o[0], right: o[0] === "same" }); }, {}); });
    /* ---- c: other patients */
    var cx = nar ? 54 : 992, cy = nar ? 560 : 0, G = X.g(), gd = []; T(G, cx - (nar ? 54 : 26), cy + 26, "c", { size: 24, bold: true, fill: C.navy }); T(G, cx - (nar ? 28 : 0), cy + 25, "Others who got worse on steroids", { size: 22, bold: true, fill: C.navy });
    [[55, "case series", "161 patients"], [81, "case reports", "86 patients"]].forEach(function (w, j) { var ox = cx + j * (nar ? 300 : 240), oy = cy + 64; for (var i = 0; i < 100; i++) { var bad = i < w[0], d = S("circle", { cx: ox + 10 + (i % 10) * 21, cy: oy + 10 + Math.floor(i / 10) * 21, r: 7.8, fill: bad ? C.crim : C.g1, stroke: bad ? C.crimd : C.g3, "stroke-width": 1.4 }, G); if (bad) gd.push(d); } var big = T(G, ox, oy + 262, w[0] + "%", { size: 40, bold: true, fill: C.crimd }); big.setAttribute("font-family", "Georgia,serif"); T(G, ox + 92, oy + 244, w[1], { size: 20, bold: true }); T(G, ox + 92, oy + 268, w[2], { size: 20, fill: C.muted }); });
    T(G, cx, cy + 372, nar ? "After epidural injections: single reports, no rate known" : "Epidural injections: single reports, no rate", { size: 20, fill: C.ink });
    var O = X.g(), oy = cy + (nar ? 390 : 396); if (nar) { O.setAttribute("transform", "translate(600 " + (-330) + ")"); } S("line", { x1: cx, y1: oy, x2: cx + (nar ? 380 : 456), y2: oy, stroke: C.navy, "stroke-width": 3 }, O); T(O, cx, oy + 27, "Later improvement, 516 patients", { size: 20, bold: true, fill: C.navy }); var XO = function (v) { return cx + 10 + (nar ? 340 : 400) * Math.log(v / .3) / Math.log(1.25 / .3); }, yy = oy + 71; S("line", { x1: XO(1), y1: yy - 20, x2: XO(1), y2: yy + 24, stroke: C.navy, "stroke-width": 2 }, O); S("line", { x1: XO(.401), y1: yy, x2: XO(.778), y2: yy, stroke: C.crim, "stroke-width": 4 }, O); S("rect", { x: XO(.559) - 8, y: yy - 8, width: 16, height: 16, fill: C.crim }, O); S("line", { x1: cx, y1: yy + 24, x2: XO(1.25), y2: yy + 24, stroke: C.g3, "stroke-width": 1.5 }, O); [.4, .6, 1].forEach(function (v) { T(O, XO(v), yy + 46, String(v), { size: 20, fill: C.muted, anchor: "middle" }); }); T(O, XO(.62), yy - 14, "0.56", { size: 20, bold: true, fill: C.crimd }); T(O, cx, yy + 73, nar ? "odds ratio: steroids before" : "odds ratio, steroids before treatment against none", { size: 20, fill: C.muted });
    return { step: function (n, anim) {
      var goal = n < 4 ? wide : nar ? wide : 620; if (anim && n === 4 && !nar) { var w0 = x1; mv.tween(700, function (t) { relay(lerp(w0, goal, t)); }); } else relay(goal);
      var on = [1, n >= 1, n >= 3, n >= 1, n >= 3]; s.forEach(function (q, i) { q.set(on[i] ? 1 : 0); q.e.style.opacity = n === 2 && i === 0 ? .9 : 1; }); hits[0].classList.toggle("off", n < 1); hits[1].classList.toggle("off", n < 2); n1.classList.toggle("off", n < 1); n2.classList.toggle("off", n < 3); B.classList.toggle("off", n < 4); nb.classList.toggle("off", n < 4); b0.set(n >= 4 ? 1 : 0); b1.set(n >= 4 ? 1 : 0); G.classList.toggle("off", n < 5); O.classList.toggle("off", n < 6); bs.forEach(function (b) { b.classList.toggle("hid", n !== 2); b.setAttribute("aria-pressed", "false"); });
      gd.forEach(function (d) { d.setAttribute("opacity", 1); });
      if (anim) {
        if (n === 1) { s[3].set(0); s[1].set(0); n1.classList.add("off"); mv.tween(900, s[3].set, { delay: 450, done: function () { n1.classList.remove("off"); } }); mv.tween(1500, s[1].set, { delay: 1500, ease: "lin" }); }
        if (n === 3) { s[4].set(0); s[2].set(0); n2.classList.add("off"); mv.tween(800, s[4].set, { delay: 250, done: function () { n2.classList.remove("off"); } }); mv.tween(1300, s[2].set, { delay: 1200, ease: "lin" }); }
        if (n === 4) { b0.set(0); b1.set(0); nb.classList.add("off"); B.classList.add("off"); mv.after(550, function () { B.classList.remove("off"); }); mv.tween(500, b0.set, { delay: 900 }); mv.tween(1700, b1.set, { delay: 1450, ease: "lin", done: function () { nb.classList.remove("off"); } }); }
        if (n === 5) gd.forEach(function (d, i) { d.setAttribute("opacity", 0); mv.after(250 + (i % 100) * 8, function () { d.setAttribute("opacity", 1); }); });
      }
      X.cap(CAP[n]);
    } };
  }
});
})();
