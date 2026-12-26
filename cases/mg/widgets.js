/* Animated figures of the case mg (kinds mg-day, mg-eyes, mg-places, mg-orders, mg-three, mg-drugs). Built by work/mg/fig/build.sh from work/mg/fig/src; guide: work/mg/FIGURES.md.
   The patient's RIGHT is on the LEFT of every picture. Nothing here is a measurement unless its caption says so. */
/* ------------------------------------------------------------ shared by the figures of this file
   MgFig.define(kind, spec) registers one figure. spec.build(ctx) draws it once and returns { step(n, anim), destroy() };
   step(n) sets the whole state of the figure from n alone, so that jumping and going back work. */
(function () {
"use strict";
if (window.MgFig) return;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif", seq = 0;
var C = { crim: "#B81D24", crimd: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", muted: "#525C68", hair: "#C8C2B4", cream: "#F5F2EB", band: "#ECE8DD", white: "#FFFFFF" };
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, lerp = function (a, b, t) { return a + (b - a) * t; }, r1 = function (n) { return Math.round(n * 10) / 10; };
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, t) { var x = hex(a), y = hex(b); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], t)).toString(16)).slice(-2); }).join(""); }
function uid(p) { seq += 1; return "mf-" + (p || "id") + "-" + seq + "-" + Math.random().toString(36).slice(2, 7); }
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
  if (document.getElementById("mf-css")) return; var s = document.createElement("style"); s.id = "mf-css";
  s.textContent = [
    ".mf{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);position:relative}", ".mf-fig{position:relative;container-type:inline-size}", ".mf svg{display:block;width:100%;height:auto;overflow:visible}", ".mf button.mf-on{position:absolute;white-space:nowrap;line-height:1.2;padding:.32em .6em}", ".mf button.mf-on.wrap{white-space:normal;text-align:left}", ".mf button.hid{visibility:hidden}", ".mf svg text{user-select:none;-webkit-user-select:none}",
    ".mf-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.45em}", ".mf .mf-cap{margin:0;font-size:1.09em;line-height:1.34;min-height:2.68em;max-width:58em}", ".mf .mf-cap sup{font-size:.6em}",
    ".mf-ctl{display:flex;gap:.3em .35em;flex-wrap:wrap;align-items:center;margin:.35em 0 .1em}", ".mf-ctl .mf-lab{font-size:.86em;color:var(--nv-muted,#525C68);margin:0 .25em 0 .9em}", ".mf-ctl .mf-lab:first-child{margin-left:0}",
    ".mf button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.86em;line-height:1.2;padding:.36em .68em;border-radius:2px;cursor:pointer;white-space:nowrap}", ".mf button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}", ".mf button:disabled{color:var(--nv-g3,#8A99A8);cursor:default}", ".mf button:focus-visible,.mf [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}",
    ".mf-btns{display:flex;gap:.25em;flex:0 0 auto}", ".mf-g{transition:opacity .5s cubic-bezier(.22,1,.36,1)}", ".mf-g.dim{opacity:.4}", ".mf-g.off{opacity:0;pointer-events:none}", ".mf-grab{cursor:grab}", ".mf-grab:active{cursor:grabbing}", ".mf-hit{cursor:pointer}",
    "@media (prefers-reduced-motion: reduce){.mf-g{transition:none}}"
  ].join("\n"); document.head.appendChild(s);
}


/* ---------------------------------------------------------------- extra helpers for this case */
/* a plain chart frame: axes(parent, { x0, x1, y0, y1 (pixels; y0 = bottom), xd, yd (data ranges), xt, yt (ticks: value or [value, text]),
   xlab, ylab, grid }) -> { X(v), Y(v), g } */
function axes(parent, o) {
  var g = S("g", null, parent), x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, xd = o.xd, yd = o.yd;
  var X = function (v) { return x0 + (x1 - x0) * (v - xd[0]) / (xd[1] - xd[0]); }, Y = function (v) { return y0 + (y1 - y0) * (v - yd[0]) / (yd[1] - yd[0]); };
  (o.yt || []).forEach(function (t) { var v = Array.isArray(t) ? t[0] : t, s = Array.isArray(t) ? t[1] : String(v), y = Y(v);
    if (o.grid !== false) S("line", { x1: x0, y1: r1(y), x2: x1, y2: r1(y), stroke: C.hair, "stroke-width": 1.2 }, g);
    if (s) T(g, x0 - 10, y + 7, s, { size: o.ts || 20, fill: C.muted, anchor: "end", tab: true }); });
  (o.xt || []).forEach(function (t) { var v = Array.isArray(t) ? t[0] : t, s = Array.isArray(t) ? t[1] : String(v), x = X(v);
    S("line", { x1: r1(x), y1: y0, x2: r1(x), y2: y0 + 7, stroke: C.muted, "stroke-width": 1.2 }, g);
    if (s) T(g, x, y0 + 30, s, { size: o.ts || 20, fill: C.muted, anchor: "middle", tab: true }); });
  S("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: C.ink, "stroke-width": 1.8 }, g);
  if (o.ylab) T(g, x0, y1 - 30, o.ylab, { size: o.ts || 20, fill: C.muted });
  if (o.xlab) T(g, (x0 + x1) / 2, y0 + 58, o.xlab, { size: o.ts || 20, fill: C.muted, anchor: "middle" });
  return { g: g, X: X, Y: Y, x0: x0, x1: x1, y0: y0, y1: y1 };
}
/* mount a figure of another kit (rig, trace, inlineviewer) inside this one: returns the host element, its api is host.__api */
function mountKit(parent, kind, opts, style) {
  var d = document.createElement("div"); d.setAttribute("data-anim", kind); d.setAttribute("data-opts", JSON.stringify(opts || {}));
  if (style) d.setAttribute("style", style); parent.appendChild(d);
  var box = document.createElement("div"); /* the kits look for [data-anim] inside the root they are given */
  (window.WIDGETS || []).forEach(function (f) { if (f.name !== "mountMg") { try { f(parent); } catch (e) { console.error("mountKit " + kind + ": " + (e && e.message || e)); } } });
  return d;
}
/* a grid of dots: n of total, the first k in crimson (or blue) */
function dotGrid(parent, x, y, cols, rows, r, gap) {
  var g = S("g", null, parent), out = [];
  for (var i = 0; i < cols * rows; i++) out.push(S("circle", { cx: r1(x + (i % cols) * gap), cy: r1(y + Math.floor(i / cols) * gap), r: r, fill: C.g2 }, g));
  return { g: g, d: out, set: function (k, col) { out.forEach(function (c, i) { c.setAttribute("fill", i < k ? (col || C.blue) : C.g1); }); } };
}

var DEFS = {};
function define(kind, spec) { DEFS[kind] = spec; }
function mount(el, kind) {
  var spec = DEFS[kind], o = {}; try { o = JSON.parse(el.getAttribute("data-opts") || "{}"); } catch (e) { console.warn(kind + ": data-opts is not valid JSON"); }
  css(); el.innerHTML = ""; var root = H("div", "mf", el), cw = o.w || el.clientWidth || 1456, narrow = cw < 1120, size = (spec.size && spec.size(o)) || (narrow && spec.narrow) || spec, W = size.W, Hh = size.H, move = new Mover(root), cur = -1, dead = false;
  var fg = H("div", "mf-fig", root), svg = S("svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": o.aria || spec.aria, "font-family": FONT }, fg), defs = S("defs", null, svg);
  var ctl = H("div", "mf-ctl", root); ctl.style.display = "none"; var row = H("div", "mf-row", root), cap = H("p", "mf-cap", row), btns = null;
  var ctx = { el: el, root: root, svg: svg, defs: defs, fig: fg, W: W, H: Hh, narrow: narrow, o: o, move: move, uid: uid, ctl: ctl, emit: function (type, d) { el.dispatchEvent(new CustomEvent("cordfig", { bubbles: true, detail: Object.assign({ kind: kind, type: type }, d) })); },
    cap: function (s) { cap.innerHTML = cite(s); }, controls: function (list) { return controls(ctl, list); },
    /* a real button on the drawing, at x, y in design px (o.anchor: start, middle, end); it scales with the picture */
    button: function (x, y, text, fn, o) { o = o || {}; var b = H("button", "mf-on" + (o.cls ? " " + o.cls : ""), fg, text); b.type = "button"; b.style.left = x / W * 100 + "%"; b.style.top = y / Hh * 100 + "%"; b.style.fontSize = "calc(100cqw * " + (o.size || 20) / W + ")"; b.style.transform = "translate(" + (o.anchor === "middle" ? "-50%" : o.anchor === "end" ? "-100%" : "0") + ",-50%)"; if (o.w) b.style.width = o.w / W * 100 + "%"; if (o.label) b.setAttribute("aria-label", o.label); b.addEventListener("click", fn); return b; }, g: function (parent, at) { return S("g", Object.assign({ "class": "mf-g" }, at), parent || svg); }, clip: function (d) { var id = uid("c"); S("path", { d: d }, S("clipPath", { id: id }, defs)); return "url(#" + id + ")"; }, step: function () { return cur; } };
  /* data-opts "from" and "to" cut a part out of the story (state numbers of the figure, from 0) */
  if (o.caption === false) row.style.display = "none"; if (o.fit && !narrow) { root.style.maxWidth = W * Math.min(1, (o.fit - (o.caption === false ? 0 : 84)) / Hh) + "px"; } /* fit: height in px that the slide leaves for the figure */ if (spec.capLines) cap.style.minHeight = 1.34 * spec.capLines + "em";
  var fig = spec.build(ctx), all = typeof spec.steps === "function" ? spec.steps(o) : spec.steps, from = clamp(o.from || 0, 0, all), n = clamp(o.to == null ? all : o.to, from, all) - from;
  var api = { steps: n, setStep: function (k) { if (dead) return; k = clamp(Math.round(+k || 0), 0, n); var anim = k === cur + 1 && cur >= 0; move.clear(); cur = k; fig.step(k + from, anim); if (btns) btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === k)); }); }, getStep: function () { return cur; }, destroy: function () { dead = true; move.destroy(); if (fig.destroy) fig.destroy(); root.remove(); if (el.__api === api) el.__api = null; } };
  if (o.stepButtons !== false && o.caption !== false && n) { var bx = H("div", "mf-btns step-ctl", row); btns = []; for (var i = 0; i <= n; i++) (function (i) { var b = H("button", "", bx, String(i + 1)); b.type = "button"; b.setAttribute("aria-label", "Step " + (i + 1)); b.addEventListener("click", function () { api.setStep(i); }); btns.push(b); })(i); }
  ctx.api = api; el.__api = api; api.setStep(o.step || 0); return api;
}
/* rows of buttons: { label, items: [[value, text]], get(), set(v) }; returns a function that repaints them */
function controls(host, list) {
  host.style.display = ""; host.innerHTML = ""; var all = [];
  list.forEach(function (c) { if (c.label) H("span", "mf-lab", host, c.label); c.items.forEach(function (it) { var b = H("button", "", host, it[1]); b.type = "button"; b.addEventListener("click", function () { c.set(it[0]); paint(); }); all.push([b, c, it[0]]); }); });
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
window.MgFig = { axes: axes, mountKit: mountKit, dotGrid: dotGrid, shade: shade, fade: fade, table: table, C: C, S: S, H: H, T: T, setText: setText, label: label, textW: textW, wrap: wrap, mix: mix, clamp: clamp, lerp: lerp, r1: r1, uid: uid, spline: spline, poly: poly, Track: Track, arrow: arrow, EASE: EASE, still: still, cite: cite, define: define, drag: drag, defs: DEFS };
(window.WIDGETS = window.WIDGETS || []).push(function mountMg(root) { root.querySelectorAll('[data-anim^="mg-"]').forEach(function (el) { var k = el.getAttribute("data-anim"); if (!el.__api && DEFS[k]) { try { mount(el, k); } catch (e) { console.error(k + ": " + (e && e.stack || e)); } } }); });
})();
/* ------------------------------------------------------------ art shared by the figures of this case: the junction, antibodies, cells, muscle responses
   F.art.junction(parent, x, y, scale, { state }) : a nerve ending on a muscle, 320 x 240 units; state: healthy, ab (receptors lost), gate (calcium gates blocked), lock (packets cannot open) */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, r1 = F.r1, mix = F.mix;
var FLESH = "#E4D6CE", FLESH2 = "#D6C3B9", BULB = "#E7EDF3";

/* an antibody; (x, y) = where the two arms meet, arms point down when dir = 1 and up when dir = -1 */
function antibody(p, x, y, o) {
  o = o || {}; var s = o.s || 1, d = o.dir || 1, c = o.color || C.crim, g = S("g", { transform: "translate(" + r1(x) + " " + r1(y) + ") rotate(" + (o.rot || 0) + ") scale(" + s + ")", opacity: o.op || null }, p);
  S("path", { d: "M0 " + (-13 * d) + "V0M0 0L-8.5 " + 9.5 * d + "M0 0L8.5 " + 9.5 * d, stroke: c, "stroke-width": 4.6, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, g); return g;
}
function vesicle(p, x, y, r) {
  var g = S("g", { transform: "translate(" + x + " " + y + ")" }, p); S("circle", { r: r || 9.5, fill: "#DCEBF6", stroke: C.blue, "stroke-width": 1.8 }, g);
  S("circle", { r: 1.7, fill: C.blue }, g); for (var k = 0, a0 = (x * 7 + y * 3) % 6; k < 6; k++) S("circle", { cx: r1(Math.cos(a0 + k * 1.047) * 5), cy: r1(Math.sin(a0 + k * 1.047) * 5), r: 1.7, fill: C.blue }, g); return g;
}
var REC = [18, 34, 50, 104, 120, 136, 188, 204, 220, 272, 288, 304], LEFT = { 1: 1, 4: 1, 6: 1, 8: 1, 10: 1 };
function junction(parent, x, y, s, o) {
  o = o || {}; var g = S("g", { transform: "translate(" + r1(x) + " " + r1(y) + ") scale(" + s + ")" }, parent), st = o.state || "healthy", defs = o.defs;
  /* muscle */
  var top = "M4 166L62 166C71 166 70 208 78 210C86 208 85 166 94 166L146 166C155 166 154 208 162 210C170 208 169 166 178 166L230 166C239 166 238 208 246 210C254 208 253 166 262 166L316 166";
  var body = top + "L316 240L4 240Z"; S("path", { d: body, fill: FLESH }, g);
  for (var i = 0; i < 20; i++) S("rect", { x: 6 + i * 15.6, y: 222, width: 9, height: 11, fill: FLESH2 }, g);
  S("path", { d: "M4 219.5H316M4 235.5H316", stroke: mix(FLESH2, C.slate, .35), "stroke-width": 1.2, fill: "none" }, g);
  if (defs) F.shade(defs, g, body, C.slate, 14, .05, 3);
  S("path", { d: top, fill: "none", stroke: C.slate, "stroke-width": 2.6, "stroke-linejoin": "round" }, g);
  /* nerve ending */
  var term = "M140 -6V20C140 50 62 48 34 86C17 109 20 136 44 138H276C300 136 303 109 286 86C258 48 180 50 180 20V-6"; S("path", { d: term, fill: BULB }, g);
  if (defs) F.shade(defs, g, term + "Z", C.slate, 20, .06, 4);
  S("path", { d: term, fill: "none", stroke: C.slate, "stroke-width": 2.6, "stroke-linejoin": "round" }, g);
  [[122, -6], [180, -6]].forEach(function (q) { S("path", { d: "M" + q[0] + " " + q[1] + "h18v16c0 7 -18 7 -18 0Z", fill: C.g2, stroke: C.slate, "stroke-width": 1.8 }, g); });
  [[88, 86], [117, 76], [148, 72], [178, 74], [208, 80], [236, 90], [74, 108], [105, 104], [137, 100], [169, 100], [200, 106], [230, 112], [258, 108]].forEach(function (q) { vesicle(g, q[0], q[1]); });
  /* packets at the edge, and the messenger in the gap */
  var dock = S("g", null, g); [70, 160, 250].forEach(function (q) { if (st === "lock") { vesicle(dock, q, 125); S("path", { d: "M" + (q - 12) + " 138.5H" + (q + 12), stroke: C.crim, "stroke-width": 6, "stroke-linecap": "round" }, dock); } else S("path", { d: "M" + (q - 12) + " 138C" + (q - 13) + " 122 " + (q + 13) + " 122 " + (q + 12) + " 138", fill: C.cream, stroke: C.blue, "stroke-width": 1.8 }, dock); });
  var n = st === "lock" ? 3 : st === "gate" ? 6 : 24, dots = S("g", null, g), rnd = 7; function R() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }
  for (i = 0; i < n; i++) { var bx = [70, 160, 250][i % 3]; S("circle", { cx: r1(bx + (R() - .5) * 74), cy: r1(144 + R() * 16), r: 2.7, fill: C.blue }, dots); }
  /* calcium gates */
  var gates = S("g", null, g); [100, 126, 194, 220].forEach(function (q) { var bad = st === "gate"; [-4.4, 1].forEach(function (d) { S("rect", { x: q + d, y: 129, width: 4.6, height: 17, rx: 2.2, fill: bad ? C.crim : C.sky, stroke: bad ? C.crimd : C.blue, "stroke-width": 1 }, gates); }); });
  if (st === "gate") [113, 207].forEach(function (q) { antibody(gates, q, 158, { dir: -1, s: .78 }); });
  /* receptors */
  var rec = REC.map(function (q, k) { var gone = st === "ab" && !LEFT[k], e = S("g", null, g); [-5, 1].forEach(function (d) { S("rect", { x: q + d, y: 152, width: 5, height: 19, rx: 2.4, fill: gone ? C.cream : C.slate, stroke: gone ? C.g3 : C.navy, "stroke-width": gone ? 1.2 : .9, "stroke-dasharray": gone ? "2.6 2" : null }, e); }); return e; });
  if (st === "ab") [34, 120, 220, 288].forEach(function (q) { antibody(g, q, 143, { s: .8 }); });
  /* complement: holes in the membrane, only when asked */
  if (o.pores) [50, 136, 188].forEach(function (q) { S("ellipse", { cx: q, cy: 168, rx: 9, ry: 5, fill: C.cream, stroke: C.crim, "stroke-width": 2.6 }, g); });
  return { g: g, dots: dots, gates: gates, dock: dock, rec: rec };
}
function bcell(p, x, y, r, o) {
  o = o || {}; var g = S("g", { transform: "translate(" + x + " " + y + ")" }, p);
  for (var a = 0; a < 8; a++) antibody(g, Math.cos(a * Math.PI / 4 + .3) * (r + 9), Math.sin(a * Math.PI / 4 + .3) * (r + 9), { rot: a * 45 + 17.2 - 90 + 180, s: .42, dir: -1, color: C.slate });
  S("circle", { r: r, fill: BULB, stroke: C.slate, "stroke-width": 2.4 }, g); S("circle", { r: r * .64, cx: -1, cy: 1, fill: C.g2, stroke: C.slate, "stroke-width": 1.6 }, g);
  [[-.2, -.2], [.18, .1], [-.05, .3], [.25, -.25]].forEach(function (q) { S("circle", { cx: r1(q[0] * r), cy: r1(q[1] * r), r: r1(r * .1), fill: C.g3 }, g); }); return g;
}
function plasma(p, x, y, r) {
  var g = S("g", { transform: "translate(" + x + " " + y + ")" }, p); S("ellipse", { rx: r * 1.25, ry: r, fill: BULB, stroke: C.slate, "stroke-width": 2.4 }, g);
  S("circle", { cx: -r * .52, cy: 0, r: r * .5, fill: C.g2, stroke: C.slate, "stroke-width": 1.6 }, g); for (var a = 0; a < 6; a++) S("circle", { cx: r1(-r * .52 + Math.cos(a * 1.05) * r * .32), cy: r1(Math.sin(a * 1.05) * r * .32), r: r1(r * .08), fill: C.g3 }, g);
  [.12, .4, .68].forEach(function (q) { S("path", { d: "M" + r1(r * (q + .05)) + " " + r1(-r * (.72 - q * .4)) + "Q" + r1(r * (q + .24)) + " 0 " + r1(r * (q + .05)) + " " + r1(r * (.72 - q * .4)), fill: "none", stroke: C.g3, "stroke-width": 2 }, g); }); return g;
}
/* one muscle response; amp in px */
function cmap(p, x, y, amp, w, color, sw) { var P = [[0, 0], [.1, 0], [.2, .3], [.34, 1], [.5, .1], [.6, -.34], [.76, -.12], [1, 0]].map(function (q) { return [x + q[0] * w, y - q[1] * amp]; }); return S("path", { d: F.spline(P), fill: "none", stroke: color || C.ink, "stroke-width": sw || 2.4, "stroke-linejoin": "round", "stroke-linecap": "round" }, p); }
F.art = { antibody: antibody, vesicle: vesicle, junction: junction, bcell: bcell, plasma: plasma, cmap: cmap, FLESH: FLESH, FLESH2: FLESH2, BULB: BULB };
})();
/* =============================================================== mg-day
   Three shapes of weakness over 24 hours (an illustration), then his own numbers on the same clock: the stroke scale as the nurses scored it, and the hour his double vision began, from his notebook.
   The upper chart fills the frame while the shapes are built and makes room when his numbers arrive. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T, r1 = F.r1, spline = F.spline, poly = F.poly, lerp = F.lerp;
var X0 = 34, X1 = 1000, Y1 = 48, CX = 1062, X = function (h) { return X0 + (X1 - X0) * (h - 6) / 24; };
var LINE = [
  { k: "A", n: "A sudden spell", s: "an artery blocks and opens again", c: C.slate, p: [[6, 10], [19.1, 10], [19.2, 3], [19.95, 3], [20.05, 10], [30, 10]], corner: 1, at: [14, 10], lab: 34 },
  { k: "B", n: "A stroke", s: "sudden, and still there at breakfast", c: C.slate, p: [[6, 10], [9.4, 10], [9.5, 5], [30, 5]], corner: 1, dash: "11 7", at: [11, 5], lab: 34 },
  { k: "C", n: "Weakness from use", s: "builds with use, gone after sleep", c: C.blue, p: [[6, 9.4], [9, 8.7], [12, 7.6], [15, 6.1], [18, 4.4], [20.4, 3], [22, 2.4], [23.4, 3.1], [25.5, 5.8], [27.6, 8.1], [30, 9.4]], at: [25.6, 4.2], lab: 14 }
];
var SCALE = [[7.58, 2], [10, 1], [12.83, 2], [14.08, 2], [15.5, 0], [16.25, 2]];
var HOUR = [[20.67, "12 weeks ago", "20:40"], [18.5, "a month ago", "18:30"], [15, "last week", "15:00"], [6.25, "today", "on waking"]];
var CAP = [
  "<b>A.</b> A spell from a blocked artery. Strength drops in seconds, stays away for minutes to hours, and comes back whole.",
  "<b>B.</b> A stroke. The strength is lost in seconds, and the next morning it is still lost.",
  "<b>C.</b> Weakness that comes from use. Best on waking, less with every hour of talking and chewing, and repaired by a night of sleep.",
  "<b>Which line is Harold?</b> Choose A, B or C before you go on.",
  "His Sunday, scored by the nurses. After an hour of sleep the stroke scale said 0. After twenty minutes on the telephone it said 2.",
  "And the hour has moved. Twelve weeks ago the double vision began at 20:40, last week at 15:00. This morning it was there when he woke."
];
var REPLY = { A: "<b>A</b> is what the team thinks, and it is a fair guess. But an artery does not wait for the evening, and it does not open because you slept.", B: "<b>B</b> would still be there at midnight. After both visits he was normal by midnight or soon after.", C: "<b>C.</b> Then his own numbers should follow the same line. Go on and look." };
F.define("mg-day", {
  W: 1456, H: 552, steps: 5, capLines: 2, aria: "Three shapes of weakness through a day and a night, and the patient's own numbers on the same clock",
  build: function (Q) {
    var svg = Q.svg, mv = Q.move, base = S("g", null, svg), K = 0, Y0 = 0, Y = function (v) { return Y0 + (Y1 - Y0) * v / 10; };
    var night = S("rect", { x: r1(X(22)), y: Y1 - 14, width: r1(X(30) - X(22)), fill: C.band }, base), l0 = S("line", { x1: X0, x2: X1, stroke: C.ink, "stroke-width": 1.8 }, base); S("line", { x1: X0, x2: X1, y1: Y1, y2: Y1, stroke: C.hair, "stroke-width": 1.4 }, base);
    T(base, X0, Y1 - 22, "full strength", { size: 20, fill: C.muted }); var tn = T(base, X0 + 6, 0, "none", { size: 20, fill: C.muted }), ta = T(base, X(26), 0, "asleep", { size: 20, fill: C.muted, anchor: "middle" });
    var axis = S("g", null, base); [[6, "06:00"], [9, "09:00"], [12, "12:00"], [15, "15:00"], [18, "18:00"], [21, "21:00"], [24, "24:00"], [27, "03:00"], [30, "06:00"]].forEach(function (t, i) { S("line", { x1: r1(X(t[0])), x2: r1(X(t[0])), y1: 0, y2: 7, stroke: C.muted, "stroke-width": 1.3 }, axis); T(axis, X(t[0]), 29, t[1], { size: 20, fill: C.muted, anchor: i ? i === 8 ? "end" : "middle" : "start", tab: true }); });
    var G = LINE.map(function (L) { var g = Q.g(svg); g.classList.add("off"); return { L: L, g: g, path: S("path", { fill: "none", stroke: L.c, "stroke-width": L.k === "C" ? 5.4 : 3.8, "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-dasharray": L.dash || null }, g), t: T(g, X(L.at[0]), 0, L.k, { size: 30, bold: true, fill: L.c, anchor: "middle", halo: L.k === "C" ? C.band : true }) }; });
    var side = LINE.map(function (L, i) { var g = Q.g(svg), q = S("g", null, g); g.classList.add("off"); if (i) S("line", { x1: CX, x2: 1456, y1: -34, y2: -34, stroke: C.hair, "stroke-width": 1.5 }, q); T(q, CX, 0, L.k, { size: 26, bold: true, fill: L.c }); T(q, CX + 40, 0, L.n, { size: 24, bold: true, fill: C.navy }); T(q, CX + 40, 29, L.s, { size: 20, fill: C.muted }); return { g: g, q: q }; });
    function lay(k) { K = k; Y0 = lerp(478, 246, k); night.setAttribute("height", r1(Y0 - Y1 + 14)); l0.setAttribute("y1", r1(Y0)); l0.setAttribute("y2", r1(Y0)); tn.setAttribute("y", r1(Y0 - 10)); ta.setAttribute("y", r1(Y0 - 10)); axis.setAttribute("transform", "translate(0 " + r1(Y0) + ")");
      G.forEach(function (q) { var p = q.L.p.map(function (z) { return [X(z[0]), Y(z[1])]; }); q.path.setAttribute("d", q.L.corner ? poly(p) : spline(p)); q.t.setAttribute("y", r1(Y(q.L.at[1]) + q.L.lab)); }); side.forEach(function (s, i) { s.q.setAttribute("transform", "translate(0 " + r1(lerp(74, 58, k) + i * lerp(112, 90, k)) + ")"); }); }
    var vote = Q.g(svg); vote.classList.add("off"); S("line", { x1: CX, x2: 1456, y1: 368, y2: 368, stroke: C.navy, "stroke-width": 2.6 }, vote); T(vote, CX, 408, "Which line is Harold?", { size: 25, bold: true, fill: C.navy });
    var picked = null, btn = ["A", "B", "C"].map(function (k, i) { var b = Q.button(CX + i * 104, 454, k, function () { if (Q.step() !== 3) return; picked = k; paint(); Q.cap(REPLY[k]); }, { size: 28, w: 88, label: "Line " + k }); b.classList.add("hid"); return b; });
    function paint() { btn.forEach(function (b, i) { b.setAttribute("aria-pressed", String(picked === "ABC"[i])); }); }
    /* his Sunday */
    var sun = Q.g(svg); sun.classList.add("off"); var SY = function (v) { return 340 + v * 22; };
    T(sun, X0, 316, "His stroke scale today, scored by the nurses (0 is normal)", { size: 20, bold: true, fill: C.navy }); S("line", { x1: X0, x2: X1, y1: SY(0), y2: SY(0), stroke: C.hair, "stroke-width": 1.4 }, sun);
    S("rect", { x: r1(X(14.17)), y: 328, width: r1(X(15.33) - X(14.17)), height: 88, fill: C.band }, sun); T(sun, X(18.1), SY(0) + 28, "14:10 to 15:20: asleep", { size: 20, fill: C.muted }); T(sun, X(18.1), SY(0) + 55, "15:45 to 16:05: on the telephone", { size: 20, fill: C.muted });
    S("path", { d: poly(SCALE.map(function (q) { return [X(q[0]), SY(q[1])]; })), fill: "none", stroke: C.ink, "stroke-width": 2.4, "stroke-linejoin": "round" }, sun);
    var dots = SCALE.map(function (q) { var g = S("g", null, sun); S("circle", { cx: r1(X(q[0])), cy: r1(SY(q[1])), r: 14, fill: q[1] === 0 ? C.blue : C.navy, stroke: C.cream, "stroke-width": 2.5 }, g); T(g, X(q[0]), SY(q[1]) + 7, String(q[1]), { size: 20, bold: true, fill: C.white, anchor: "middle" }); return g; });
    /* the hour it began */
    var cr = Q.g(svg); cr.classList.add("off"); T(cr, X0, 448, "When the double vision began, from his notebook", { size: 20, bold: true, fill: C.navy });
    var bars = HOUR.map(function (h, i) { var y = 462 + i * 23, last = i === 3, g = S("g", null, cr), r = S("rect", { x: r1(X(h[0])), y: y, width: r1(X(22) - X(h[0])), height: 15, fill: last ? C.crim : C.sky }, g); T(g, X(22) + 12, y + 14, h[1], { size: 20, bold: last, fill: last ? C.crimd : C.ink }); if (i < 3) T(g, X(h[0]) - 10, y + 14, h[2], { size: 20, fill: C.muted, anchor: "end", tab: true }); return { r: r, x: X(h[0]), w: X(22) - X(h[0]) }; });
    var tx = [Q.g(svg), Q.g(svg)]; T(tx[0], CX, 340, "Sleep takes it away. Talking brings it back, twice on the same day.", { size: 22, w: 390, lh: 30 }); T(tx[1], CX, 474, "The evening has become the whole day.", { size: 22, w: 390, lh: 30, bold: true, fill: C.crimd });
    lay(0);
    return { step: function (n, anim) {
      G.forEach(function (q, i) { q.g.classList.toggle("off", n < i); q.g.classList.toggle("dim", n >= 4 && i < 2); q.path.setAttribute("stroke-dasharray", q.L.dash || "none"); q.path.removeAttribute("stroke-dashoffset"); });
      side.forEach(function (s, i) { s.g.classList.toggle("off", n < i); s.g.classList.toggle("dim", n >= 4 && i < 2); });
      var k1 = n >= 4 ? 1 : 0, k0 = K; if (anim && k1 !== k0) mv.tween(700, function (t) { lay(lerp(k0, k1, t)); }); else lay(k1);
      vote.classList.toggle("off", n !== 3); btn.forEach(function (b) { b.classList.toggle("hid", n !== 3); }); if (n < 3) picked = null; paint();
      sun.classList.toggle("off", n < 4); sun.classList.toggle("dim", n > 4); cr.classList.toggle("off", n < 5); tx[0].classList.toggle("off", n < 4); tx[0].classList.toggle("dim", n > 4); tx[1].classList.toggle("off", n < 5);
      Q.cap(n === 3 && picked ? REPLY[picked] : CAP[n]);
      if (anim && n < 3 && !G[n].L.dash) { var p = G[n].path, len = p.getTotalLength(); p.setAttribute("stroke-dasharray", r1(len)); mv.tween(1100, function (t) { p.setAttribute("stroke-dashoffset", r1(len * (1 - t))); }, { done: function () { p.setAttribute("stroke-dasharray", "none"); } }); }
      dots.forEach(function (g) { g.setAttribute("opacity", 1); }); if (anim && n === 4) dots.forEach(function (g, i) { g.setAttribute("opacity", 0); mv.tween(260, function (t) { g.setAttribute("opacity", t.toFixed(2)); }, { delay: 700 + 180 * i, ease: "out" }); });
      bars.forEach(function (b) { b.r.setAttribute("width", r1(b.w)); b.r.setAttribute("x", r1(b.x)); }); if (anim && n === 5) bars.forEach(function (b, i) { b.r.setAttribute("width", 0); mv.tween(600, function (t) { b.r.setAttribute("width", r1(b.w * t)); b.r.setAttribute("x", r1(b.x + b.w * (1 - t))); }, { delay: 220 * i, ease: "out" }); });
    } };
  }
});
})();
/* =============================================================== mg-eyes
   Two examinations of his eye movements, 45 minutes apart: which eye stops short, and where. Values: facts, section 7 (17:05 and 17:50). Eyes drawn by EyeKit. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T, r1 = F.r1;
var FULL = { gain: 1, vel: 1 };
var LES = [
  { R: { left: FULL, right: FULL, rest: 0, up: .55, down: 1, lid: .1 }, L: { left: FULL, right: { gain: .55, vel: .95, pulse: .6 }, rest: 3, up: 1, down: 1, lid: .3 } },
  { R: { left: FULL, right: { gain: .78, vel: .95, pulse: .8 }, rest: 0, up: 1, down: 1, lid: .28 }, L: { left: FULL, right: { gain: .8, vel: .95, pulse: .8 }, rest: 1.5, up: 1, down: 1, lid: .45 } }
];
var GAZE = [{ n: "Looking to his right", m: [{ h: -28, how: "jump" }] }, { n: "Looking up", m: [{ v: 20, how: "jump" }] }, { n: "Looking to his left", m: [{ h: 28, how: "jump" }] }];
var ROW = [
  { t: "17:05", s: "first examination", c: [["L", "his left eye turns in only halfway"], ["R", "his right eye stops short"], [null, "both eyes arrive"]] },
  { t: "17:50", s: "after a rest, 45 minutes later", c: [["LR", "the left is better, and now the right lags"], [null, "both eyes arrive"], [null, "both eyes arrive"]] }
];
var CAP = [
  "17:05. He looks to his right, up, and to his left. <b>In each picture, which eye does not arrive?</b>",
  "Two directions fail, in two different eyes. Remember the pattern, and think of a nerve that would do it.",
  "17:50, after a rest. The right eye goes up again, and a new weakness has appeared on the other side of the same eye.",
  "Two patterns in 45 minutes. The optometrist measured the same thing with prisms: 4, then 8, then 2 diopters within twenty minutes."
];
F.define("mg-eyes", {
  W: 1456, H: 548, steps: 3, capLines: 2, aria: "His eyes looking right, up and left, at 17:05 and again at 17:50",
  build: function (Q) {
    var svg = Q.svg, mv = Q.move, K = window.EyeKit, CW = 485, rows = [];
    ROW.forEach(function (R, j) {
      var y = j * 278, g = Q.g(svg), notes = Q.g(svg), pairs = [];
      T(g, 0, y + 22, R.t, { size: 24, bold: true, fill: C.navy, tab: true }); T(g, 74, y + 22, R.s, { size: 20, fill: C.muted });
      S("line", { x1: 0, x2: 1456, y1: y + 34, y2: y + 34, stroke: C.hair, "stroke-width": 1.5 }, g);
      GAZE.forEach(function (Z, i) {
        var x = i * CW, h = S("g", null, g), p = K && K.createPair(h, { x: x, y: y + 34, width: CW - 14, scale: .43, target: false, labels: false, blink: false });
        if (p) { p.set(K.simulate(LES[j], Z.m, 4)); pairs.push([p, Z.m]); }
        T(g, x + 18, y + 132, "R", { size: 20, bold: true, fill: C.navy }); T(g, x + CW - 32, y + 132, "L", { size: 20, bold: true, fill: C.navy, anchor: "end" });
        T(g, x + (CW - 14) / 2, y + 212, Z.n, { size: 22, bold: true, fill: C.navy, anchor: "middle" });
        var c = R.c[i], bad = !!c[0]; T(notes, x + (CW - 14) / 2, y + 240, c[1], { size: 22, fill: bad ? C.crimd : C.muted, bold: bad, anchor: "middle" });
        if (bad && p) ["R", "L"].forEach(function (sd) { if (c[0].indexOf(sd) < 0) return; var e = p.eyes[sd], ex = x + e.x, ey = y + 34 + e.y; F.arrow(notes, ex, ey + 70, ex, ey + 38, { color: C.crim, w: 2.6, head: 12 }); });
      });
      rows.push({ g: g, notes: notes, pairs: pairs, les: LES[j] });
    });
    return { step: function (n, anim) {
      rows[1].g.classList.toggle("off", n < 2); rows[0].notes.classList.toggle("off", n < 1); rows[1].notes.classList.toggle("off", n < 2); rows[0].g.classList.toggle("dim", n === 2); rows[0].notes.classList.toggle("dim", n === 2);
      Q.cap(CAP[n]); if (!K) return;
      rows.forEach(function (r) { r.pairs.forEach(function (q) { q[0].set(K.simulate(r.les, q[1], 4)); }); });
      if (anim && n === 2) rows[1].pairs.forEach(function (q, i) { q[0].set(K.simulate(LES[1], q[1], 0)); mv.tween(900, function (t) { q[0].set(K.simulate(LES[1], q[1], t * .9)); if (t === 1) q[0].set(K.simulate(LES[1], q[1], 4)); }, { delay: 300 + 250 * i, ease: "lin" }); });
    }, destroy: function () { rows.forEach(function (r) { r.pairs.forEach(function (q) { if (q[0].destroy) q[0].destroy(); }); }); } };
  }
});
})();
/* =============================================================== mg-places
   The four places an order to a muscle can fail, and the signs around the weakness that tell them apart. His findings: facts, section 7. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T, r1 = F.r1, A = F.art;
var COL = [{ n: "Brain", s: "writes the order", x: 172 }, { n: "Nerve", s: "carries it", x: 424 }, { n: "Junction", s: "hands it over", x: 676 }, { n: "Muscle", s: "does the work", x: 928 }], CW = 236, HX = 1200;
var ROWS = [
  { n: "Reflexes", c: ["often brisk", "weak or gone", "normal", "normal"], h: "normal, also after effort" },
  { n: "Feeling", c: ["often lost", "often lost", "normal", "normal"], h: "normal" },
  { n: "Pupils", c: ["can change", "can widen", "normal", "normal"], h: "normal, 3 to 2 mm" },
  { n: "After use", c: ["the same", "the same", "weaker", "the same"], h: "shoulders 5 to 4−" },
  { n: "After rest or ice", c: ["the same", "the same", "stronger", "the same"], h: "lid 4 to 8 mm" }
];
var CAP = [
  "An order to lift a lid passes four places. Weakness looks alike from all of them. The signs around it do not.",
  "Brain and nerve carry more than orders. When they are hurt, reflexes, feeling or pupils usually change with them.",
  "Then ask a second question, and answer it with a watch: what does use do, and what does rest do?",
  "Now his column. <b>In which of the four places does Harold’s order get lost?</b>",
  "<b>The junction</b>, where nerve hands over to muscle. The wire is healthy and the engine is healthy. Only the handover tires. (Two rare diseases of the junction break this pattern. They come later.)"
];
F.define("mg-places", {
  W: 1456, H: 548, steps: 4, capLines: 2, aria: "Brain, nerve, junction and muscle, with the signs that a failure in each of them leaves",
  build: function (Q) {
    var svg = Q.svg, defs = Q.defs, url = function (u) { return window.CONSULT && window.CONSULT.url ? window.CONSULT.url(u) : u; }, AH = 176, col = [];
    var band = S("rect", { x: COL[2].x - 14, y: 0, width: CW + 18, height: 540, fill: C.band, opacity: 0, "class": "mf-g" }, svg);
    COL.forEach(function (c, i) {
      var g = Q.g(svg), x = c.x;
      if (i === 0) { var clip = Q.clip("M" + x + " 4H" + (x + CW - 20) + "V" + AH + "H" + x + "Z"); S("image", { href: url("img/mri_sag_t1.webp"), x: x - 4, y: -8, width: 224, height: 224, preserveAspectRatio: "xMidYMid slice", "clip-path": clip }, g); }
      if (i === 1) {
        [[34, 0], [84, 14], [134, -4]].forEach(function (q, k) {
          var pts = [], j; for (j = 0; j <= 40; j++) { var u = j / 40; pts.push([x + u * (CW - 20), q[0] + q[1] * Math.sin(u * 3.1) + 8 * Math.sin(u * 5 + k)]); }
          var tr = new F.Track(pts); S("path", { d: F.poly(pts), stroke: C.slate, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, g); S("path", { d: F.poly(pts), stroke: "#C9D5E1", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, g);
          var sl = tr.len / 4; for (j = 0; j < 4; j++) { var a = [], m; for (m = 0; m <= 10; m++) a.push(tr.at(j * sl + 6 + (sl - 12) * m / 10)); S("path", { d: F.spline(a), stroke: C.slate, "stroke-width": 31, fill: "none", "stroke-linecap": "round" }, g); S("path", { d: F.spline(a), stroke: A.BULB, "stroke-width": 26.4, fill: "none", "stroke-linecap": "round" }, g); S("path", { d: F.spline(a), stroke: "#FFFFFF", "stroke-opacity": .7, "stroke-width": 6, fill: "none", "stroke-linecap": "round", transform: "translate(0 -6)" }, g); S("path", { d: F.spline(a), stroke: C.g2, "stroke-width": 2, fill: "none", "stroke-linecap": "round", transform: "translate(0 7)" }, g); }
        });
      }
      if (i === 2) A.junction(g, x - 4, 8, .7, { defs: defs });
      if (i === 3) {
        [[20, 0], [72, 1], [124, 2]].forEach(function (q) {
          var y = q[0], w = CW - 20, d = "M" + x + " " + y + "C" + (x + w * .3) + " " + (y - 9) + " " + (x + w * .7) + " " + (y + 7) + " " + (x + w) + " " + (y - 3) + "V" + (y + 41) + "C" + (x + w * .7) + " " + (y + 51) + " " + (x + w * .3) + " " + (y + 35) + " " + x + " " + (y + 44) + "Z", cp = Q.clip(d);
          S("path", { d: d, fill: A.FLESH }, g); var st = S("g", { "clip-path": cp }, g); for (var j = 0; j < 22; j++) S("path", { d: "M" + r1(x + 4 + j * 10.2) + " " + (y - 12) + "q4 34 0 68", stroke: A.FLESH2, "stroke-width": 4.4, fill: "none" }, st);
          F.shade(defs, g, d, C.slate, 12, .06, 3); S("path", { d: d, fill: "none", stroke: C.slate, "stroke-width": 2.2, "stroke-linejoin": "round" }, g); S("ellipse", { cx: x + 50 + q[1] * 52, cy: y + 7, rx: 13, ry: 4.4, fill: C.lav, "fill-opacity": .7, stroke: C.slate, "stroke-width": 1.2 }, g);
        });
      }
      T(g, x, AH + 34, c.n, { size: 26, bold: true, fill: C.navy }); T(g, x, AH + 61, c.s, { size: 20, fill: C.muted });
      if (i < 3) F.arrow(g, x + CW - 14, AH / 2, x + CW + 10, AH / 2, { color: C.g3, w: 2, head: 9 }); col.push([g]);
    });
    var y0 = 262, rh = 56, rows = ROWS.map(function (R, i) {
      var g = Q.g(svg), y = y0 + i * rh; S("line", { x1: 0, x2: 1456, y1: y, y2: y, stroke: i ? C.hair : C.navy, "stroke-width": i ? 1.5 : 2.6 }, g); T(g, 0, y + 36, R.n, { size: 20, bold: true, fill: C.navy, w: 160 });
      R.c.forEach(function (t, k) { var cg = Q.g(g); T(cg, COL[k].x, y + 36, t, { size: 22, fill: t === "normal" || t === "the same" ? C.muted : C.ink, bold: t !== "normal" && t !== "the same" }); col[k].push(cg); }); return g;
    });
    var him = Q.g(svg); S("line", { x1: HX - 24, x2: HX - 24, y1: AH + 12, y2: 540, stroke: C.hair, "stroke-width": 1.5 }, him); T(him, HX, AH + 34, "Harold", { size: 26, bold: true, fill: C.crimd }); T(him, HX, AH + 61, "17:00 to 18:00", { size: 20, fill: C.muted, tab: true });
    ROWS.forEach(function (R, i) { T(him, HX, y0 + i * rh + 36, R.h, { size: 22, bold: i > 2, fill: i > 2 ? C.crimd : C.ink }); });
    return { step: function (n) {
      rows.forEach(function (g, i) { g.classList.toggle("off", n < (i < 3 ? 1 : 2)); }); him.classList.toggle("off", n < 3);
      col.forEach(function (a, k) { a.forEach(function (g) { g.classList.toggle("dim", n === 4 && k !== 2); }); }); band.setAttribute("opacity", n === 4 ? 1 : 0); Q.cap(CAP[n]);
    } };
  }
});
})();
/* =============================================================== mg-three
   One junction, three places to break it: receptors (his disease), calcium gates (Lambert-Eaton), release (botulism). Responses are typical patterns, drawn, not measured;
   sources: Titulaer 2011 (Lambert-Eaton, lung cancer in half), Kongsaengdao 2009 (botulism), Alvarez-Velasco 2021 (thymoma 15.4%). Reflexes and pupils: clinical description. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T, r1 = F.r1, A = F.art;
var LX = 0, CX = [176, 612, 1048], CW = 400;
var D = [
  { n: "Myasthenia gravis", p: "the muscle side: the receptors", st: "ab", tr: [1, .9, .81, .76, .78], ef: .98, efl: "no rise", c: ["normal", "normal", "normal", "a tumor of the thymus: 15%"] },
  { n: "Lambert-Eaton", p: "the nerve side: the calcium gates", st: "gate", tr: [.2, .175, .16, .155, .15], ef: .56, efl: "more than doubled", c: ["small", "absent, back after effort", "dry mouth", "lung cancer: about half"] },
  { n: "Botulism", p: "the nerve side: the packets stay shut", st: "lock", tr: [.24, .22, .205, .2, .2], ef: .36, efl: "a little higher", c: ["small", "weak", "wide pupils, dry mouth", "food, a wound, an injection"] }
];
var ROW = ["First response", "Reflexes", "Pupils, mouth", "Look for"];
var CAP = [
  "The handover can break in three places. <b>In which of them is the first response still normal, and only the later ones fade?</b>",
  "Receptors lost on the muscle side. The nerve sends enough, so the first response is normal. The fourth is not.",
  "Calcium gates blocked on the nerve side. Little is released, so even the first response is small. Ten seconds of effort push calcium in, and it more than doubles.",
  "A toxin keeps the packets shut. The first response is small, and the nerves to pupils and glands fail as well [@Kongsaengdao2009].",
  "Harold’s first response was normal, 7.8 mV, and his pupils were brisk. Ask three things of any junction: the first response, the pupils, the reflex after effort."
];
F.define("mg-three", {
  W: 1456, H: 552, steps: 4, capLines: 2, aria: "Three diseases of the junction side by side: where each one breaks it and what it leaves behind",
  build: function (Q) {
    var svg = Q.svg, defs = Q.defs, AY = 66, TY = 372, cols = D.map(function (d, i) {
      var x = CX[i], well = Q.g(svg), g = Q.g(svg);
      A.junction(well, x, AY, .92, { defs: defs }); var ly = AY + [148, 126, 114][i], lx = x + [284, 208, 236][i]; S("line", { x1: lx, y1: ly, x2: x + 318, y2: ly, stroke: C.muted, "stroke-width": 1.6 }, well); T(well, x + 326, ly + 11, String(i + 1), { size: 32, bold: true, fill: C.navy });
      T(g, x, 24, d.n, { size: 26, bold: true, fill: C.navy }); T(g, x, 52, d.p, { size: 20, fill: C.muted }); A.junction(g, x, AY, .92, { state: d.st, defs: defs });
      var bx = x + 4, hh = 64; S("line", { x1: bx, x2: bx + 392, y1: TY, y2: TY, stroke: C.g2, "stroke-width": 1.2 }, g);
      d.tr.forEach(function (a, k) { A.cmap(g, bx + k * 42, TY, a * hh, 40, k === 3 && i === 0 ? C.crim : C.ink, k === 3 && i === 0 ? 3.4 : 2.4); }); A.cmap(g, bx + 258, TY, d.ef * hh, 40, i ? C.blue : C.ink, i ? 3.4 : 2.4);
      T(g, bx + 304, TY - 16, d.efl, { size: 20, fill: i ? C.blue : C.muted, bold: !!i, w: 110, lh: 22 }); if (!i) T(g, bx + 126, TY - 58, "−24%", { size: 20, bold: true, fill: C.crimd });
      var cells = d.c.map(function (t, k) { var y = 424 + k * 35; return T(g, x, y + 24, t, { size: 21, fill: C.ink }); }); return { well: well, g: g, cells: cells };
    });
    var lab = Q.g(svg); T(lab, LX, TY - 24, ["Three per second,", "then after effort"], { size: 20, bold: true, fill: C.navy, lh: 24 });
    ROW.forEach(function (t, k) { var y = 424 + k * 35; S("line", { x1: 0, x2: 1456, y1: y, y2: y, stroke: k ? C.hair : C.navy, "stroke-width": k ? 1.4 : 2.6 }, lab); T(lab, LX, y + 24, t, { size: 20, bold: true, fill: C.navy }); });
    return { step: function (n) {
      cols.forEach(function (c, i) { c.well.classList.toggle("off", n > i); c.g.classList.toggle("off", n <= i); c.g.classList.toggle("dim", n < 4 && n - 1 > i); c.cells.forEach(function (t, k) { var key = n === 4 && (k === 0 || k === 2); t.setAttribute("font-weight", key ? 700 : 400); t.setAttribute("fill", key && i === 0 ? C.crimd : C.ink); }); });
      Q.cap(CAP[n]);
    } };
  }
});
})();
/* =============================================================== mg-orders
   The twelve orders that stood at 17:00 (admission note and medication record). The room marks the four that can stop his breathing before morning. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T;
var O = [
  ["Aspirin 81 mg", "daily", "keep", "Keep: one antiplatelet drug, and he is about to lie still for days."],
  ["Clopidogrel 75 mg", "daily", "cancel", "A second blood thinner, for strokes he did not have."],
  ["Azithromycin 250 mg", "daily, day 3 of 5", "stop", "Weakens the handover, and nobody chose two antibiotics."],
  ["Levofloxacin 750 mg", "in the vein, daily", "stop", "Its label carries a boxed warning for weakness of this kind."],
  ["Magnesium 2 g in the vein", "by protocol, goal above 2.0", "stop", "1.7 is normal. Magnesium holds the messenger back."],
  ["Metoprolol 50 mg", "daily", "weigh", "Weak evidence against it. Never stop it from one day to the next."],
  ["Atorvastatin 40 mg", "at night", "keep", "Weakness from it is a rarity, known from single reports."],
  ["Enoxaparin 40 mg", "daily", "keep", "He will lie still for days."],
  ["Cardiac diet, thin liquids", "passed the screen at 08:05", "stop", "At 12:45 he coughed on two mouthfuls of water."],
  ["Echo through the gullet", "tomorrow at 10:00", "cancel", "Needs a sedative, and a probe in a throat that fails him."],
  ["Loop recorder", "to be discussed", "cancel", "It listens for a heart rhythm. The heart is not the question."],
  ["Thrombophilia panel", "to be discussed", "cancel", "A search for clots. He has none."]
];
var V = { stop: ["stop", C.crim, 1], cancel: ["cancel", C.slate, 2], weigh: ["weigh", C.navy, 3], keep: ["keep", C.navy, 3] };
var CAP = [
  "Twelve orders stand at 17:00, each written by a careful person for a good reason. <b>Four of them can stop his breathing before morning. Mark them.</b>",
  "<b>These four.</b> Three weaken the handover from nerve to muscle. The fourth sends water down the wrong way.",
  "Four more answer a question nobody is asking any longer. The echo would also have brought a sedative.",
  "The rest may stay for tonight. Read the list again at midnight: the order that is written then, for a restless man, belongs on it too."
];
F.define("mg-orders", {
  W: 1456, H: 550, steps: 3, capLines: 2, aria: "Twelve orders in force at 17:00, with a verdict on each",
  build: function (Q) {
    var svg = Q.svg, rh = 44.6, y0 = 14, mark = {}, rows = O.map(function (o, i) {
      var y = y0 + i * rh, g = Q.g(svg), v = V[o[2]]; S("line", { x1: 0, x2: 1456, y1: y, y2: y, stroke: i ? C.hair : C.navy, "stroke-width": i ? 1.4 : 2.6 }, svg);
      T(g, 138, y + 30, o[0], { size: 23, bold: true }); T(g, 138 + F.textW(o[0], 23, true) + 14, y + 30, o[1], { size: 20, fill: C.muted });
      var w = Q.g(svg); T(w, 0, y + 30, v[0], { size: 23, bold: true, fill: v[1] }); T(w, 760, y + 30, o[3], { size: 21, fill: o[2] === "stop" ? C.ink : C.muted });
      var b = Q.button(0, y + rh / 2, "stop?", function () { mark[i] = !mark[i]; b.setAttribute("aria-pressed", String(!!mark[i])); }, { size: 20, w: 96, label: "Mark " + o[0] }); b.setAttribute("aria-pressed", "false"); return { g: g, w: w, b: b, at: v[2], stop: o[2] === "stop" };
    });
    S("line", { x1: 0, x2: 1456, y1: y0 + 12 * rh, y2: y0 + 12 * rh, stroke: C.navy, "stroke-width": 2.6 }, svg);
    return { step: function (n) {
      rows.forEach(function (r) { r.b.classList.toggle("hid", n > 0); r.w.classList.toggle("off", n < r.at); r.w.classList.toggle("dim", n > r.at && !r.stop); r.g.classList.toggle("dim", n >= 1 && (n < 3 ? n !== r.at && !(r.stop) : false)); });
      var hit = Object.keys(mark).filter(function (k) { return mark[k]; }), ok = hit.filter(function (k) { return O[k][2] === "stop"; }).length; Q.cap(CAP[n] + (n === 1 && hit.length ? " You found " + ok + " of 4" + (hit.length > ok ? ", and marked " + (hit.length - ok) + " more" : "") + "." : ""));
    } };
  }
});
})();
/* =============================================================== mg-drugs
   Where the treatments act, along the life of one antibody: the cells that make it, the blood it floats in, the vessel wall that recycles it (FcRn), complement at the muscle, and the handover itself.
   Sources: Barth 2011, Gilhus 2024 (IgG falls by 60 to 70%, pyridostigmine), Berthele 2026 (vaccination), approvals: FDA records and the dossier, section 12. */
(function () {
"use strict";
var F = window.MgFig, C = F.C, S = F.S, T = F.T, r1 = F.r1, A = F.art;
var COLS = [
  { k: "cells", x: 0, w: 262, t: "The cells", d: [["Inebilizumab", "approved December 2025"], ["Rituximab", "also against B cells"], ["Prednisone, azathioprine", "all of the immune system", 1]] },
  { k: "ab", x: 300, w: 262, t: "The antibody", d: [["Immune globulin", "floods it", 1], ["Plasma exchange", "washes it out"]] },
  { k: "rec", x: 590, w: 270, t: "The rescue", d: [["Efgartigimod", ""], ["Rozanolixizumab", ""], ["Nipocalimab", "approved April 2025"]] },
  { k: "c5", x: 892, w: 270, t: "The attack", d: [["Eculizumab, ravulizumab", ""], ["Zilucoplan", ""], ["Gefurulimab", "approved November 2026"], ["Cemdisiran", "approved November 2026"]] },
  { k: "gap", x: 1194, w: 262, t: "The handover", d: [["Pyridostigmine", "relief, not a cure", 1]] }
];
var CAP = [
  "The life of one antibody, from the cell that makes it to the hole it helps to make in the muscle. <b>If you had one night, where would you act?</b>",
  "<b>On the antibody itself.</b> Immune globulin floods it, exchange washes it out. Both act within days: 69% and 65% improved in a randomized trial of 84 people [@Barth2011], and a later meta-analysis leans slightly to exchange [@Gilhus2024].",
  "<b>On its rescue.</b> The vessel wall takes antibodies in and sends them back to the blood. Block that, and all antibodies of this class fall by 60 to 70% [@Gilhus2024].",
  "<b>On the attack.</b> The antibody calls complement, and complement breaks the muscle membrane. Before the first dose: vaccinate against meningococci [@Berthele2026].",
  "<b>On the cells.</b> Fewer cells, less antibody. It takes weeks to months, and it is what most people live on.",
  "<b>On the handover.</b> Pyridostigmine does nothing to the antibody. It keeps the messenger in the gap for longer, for a few hours per tablet [@Gilhus2024].",
  "Harold: immune globulin in the first week, prednisone and azathioprine for the years, pyridostigmine for the day. No trial has compared the new drugs with each other [@Gilhus2024]."
];
F.define("mg-drugs", {
  W: 1456, H: 552, steps: 6, capLines: 2, aria: "The life of an antibody from cell to muscle, with the drugs that act at each point",
  build: function (Q) {
    var svg = Q.svg, defs = Q.defs, G = {}, ROWS = {}; COLS.forEach(function (c) { G[c.k] = { art: Q.g(svg), txt: Q.g(svg) }; });
    /* cells */
    var g = G.cells.art; A.bcell(g, 58, 96, 40); T(g, 58, 178, "B cell", { size: 20, fill: C.muted, anchor: "middle" }); F.arrow(g, 110, 96, 136, 96, { color: C.g3, w: 2.2, head: 10 }); A.plasma(g, 192, 96, 40); T(g, 192, 178, "plasma cell", { size: 20, fill: C.muted, anchor: "middle" });
    [[254, 58, 30], [268, 96, 80], [252, 134, 130]].forEach(function (q) { A.antibody(g, q[0], q[1], { rot: q[2], s: .95 }); });
    /* the vessel */
    var v = G.ab.art, X0 = 306, X1 = 852, TOP = 44, BOT = 150; S("path", { d: "M" + X0 + " " + TOP + "H" + X1 + "V" + BOT + "H" + X0 + "Z", fill: "#EFF3F7" }, v);
    function tiles(p, y, from, to, skip) { for (var x = from; x < to - 20; x += 68) { if (skip && x + 34 > skip[0] && x + 34 < skip[1]) continue; var w = Math.min(68, to - x); S("path", { d: "M" + (x + 1) + " " + y + "h" + (w - 2) + "q4 9 0 18h-" + (w - 2) + "q-4 -9 0 -18Z", fill: A.BULB, stroke: C.slate, "stroke-width": 1.6 }, p); S("ellipse", { cx: x + w / 2, cy: y + 9, rx: 12, ry: 4.6, fill: C.g2, stroke: C.slate, "stroke-width": 1 }, p); } }
    tiles(v, TOP - 18, X0, X1); tiles(v, BOT, X0, X1, [590, 830]); T(v, X0, 16, "in the blood", { size: 20, fill: C.muted });
    var HIS = [[346, 78, 20], [430, 118, 160], [520, 72, 80], [588, 124, 210], [742, 84, 120], [816, 122, 30]], OTH = [[384, 128, 70], [470, 84, 300], [556, 104, 10], [640, 70, 140], [690, 118, 250], [782, 66, 200], [836, 78, 90], [352, 118, 330]];
    var oth = OTH.map(function (q) { return A.antibody(v, q[0], q[1], { rot: q[2], s: .8, color: C.g3 }); }), his = HIS.map(function (q) { return A.antibody(v, q[0], q[1], { rot: q[2], s: .95 }); });
    /* one cell of the wall, enlarged: FcRn sends antibodies back */
    var e = G.rec.art, cell = "M584 150H836C850 168 846 236 800 244C730 256 640 252 612 240C576 226 574 172 584 150Z"; S("path", { d: cell, fill: A.BULB }, e); F.shade(defs, e, cell, C.slate, 20, .06, 4); S("path", { d: cell, fill: "none", stroke: C.slate, "stroke-width": 2.4 }, e);
    S("circle", { cx: 668, cy: 202, r: 33, fill: C.cream, stroke: C.blue, "stroke-width": 2.4 }, e); A.antibody(e, 660, 206, { rot: 100, s: 1 }); S("path", { d: "M640 188q14 4 10 20q-3 10 -14 10", fill: "none", stroke: C.blue, "stroke-width": 6, "stroke-linecap": "round" }, e);
    var up = S("g", null, e), down = S("g", null, e), block = S("g", { opacity: 0 }, e); F.arrow(up, 668, 164, 668, 112, { color: C.blue, w: 4, head: 14 }); F.arrow(down, 706, 206, 752, 206, { color: C.g3, w: 3, head: 12 });
    S("circle", { cx: 786, cy: 206, r: 26, fill: C.cream, stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "5 4" }, e); [[778, 198, 20], [794, 204, 110], [782, 216, 70], [798, 218, 10]].forEach(function (q) { S("path", { d: "M-6 0H6", stroke: C.crim, "stroke-width": 3.6, "stroke-linecap": "round", transform: "translate(" + q[0] + " " + q[1] + ") rotate(" + q[2] + ")" }, e); });
    S("path", { d: "M654 190l22 26M676 190l-22 26", stroke: C.navy, "stroke-width": 5, "stroke-linecap": "round", transform: "translate(-22 0)" }, block);
    T(e, 566, 206, ["sent back", "by FcRn"], { size: 20, fill: C.muted, anchor: "end", lh: 24 }); S("line", { x1: 570, y1: 210, x2: 632, y2: 206, stroke: C.muted, "stroke-width": 1.4 }, e); T(e, 852, 224, ["or broken", "down"], { size: 20, fill: C.muted, lh: 24 });
    /* the junction: the attack on the left half, the handover in the gap */
    var j = G.c5.art, JX = 1060; [[916, 70, 60], [962, 112, 20], [1010, 66, 100]].forEach(function (q) { A.antibody(j, q[0], q[1], { rot: q[2], s: .95 }); }); F.arrow(j, 896, 92, 1042, 92, { color: C.g3, w: 2, head: 10, g: { opacity: .7 } });
    var J = A.junction(j, JX, 6, .98, { state: "ab", defs: defs }), pores = S("g", { transform: "translate(" + JX + " 6) scale(.98)" }, j); [50, 136, 188, 272].forEach(function (q) { S("ellipse", { cx: q, cy: 168, rx: 10, ry: 5.6, fill: C.cream, stroke: C.crim, "stroke-width": 3 }, pores); });
    T(j, JX - 14, 178, "holes", { size: 20, fill: C.crimd, anchor: "end" }); S("line", { x1: JX - 10, y1: 172, x2: JX + 38, y2: 171, stroke: C.muted, "stroke-width": 1.4 }, j);
    var more = S("g", { transform: "translate(" + JX + " 6) scale(.98)", opacity: 0 }, G.gap.art), rnd = 11; function R() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; } for (var i = 0; i < 46; i++) S("circle", { cx: r1(22 + R() * 280), cy: r1(144 + R() * 15), r: 2.9, fill: C.blue }, more);
    /* the drugs */
    COLS.forEach(function (c) {
      var t = G[c.k].txt, y = 288; S("line", { x1: c.x, x2: c.x + c.w, y1: y - 26, y2: y - 26, stroke: C.navy, "stroke-width": 2.4 }, t); T(t, c.x, y + 4, c.t, { size: 23, bold: true, fill: C.navy }); ROWS[c.k] = [];
      y += 40; c.d.forEach(function (d) { var r = Q.g(t); T(r, c.x, y, d[0], { size: 22, bold: true }); if (d[1]) T(r, c.x, y + 25, d[1], { size: 20, fill: C.muted }); y += d[1] ? 58 : 34; ROWS[c.k].push({ g: r, his: !!d[2] }); });
    });
    var ORDER = [null, "ab", "rec", "c5", "cells", "gap"];
    return { step: function (n) {
      COLS.forEach(function (c) { var at = ORDER.indexOf(c.k), on = n === 0 || n === 6 || at === n; G[c.k].art.classList.toggle("dim", !on && !(c.k === "c5" && n === 5) && !(c.k === "ab" && n === 2)); G[c.k].txt.classList.toggle("dim", !on); ROWS[c.k].forEach(function (r) { r.g.classList.toggle("off", n < at); r.g.classList.toggle("dim", n === 6 && !r.his); }); });
      var b = n === 2; up.setAttribute("opacity", b ? .15 : 1); down.firstChild.setAttribute("stroke", b ? C.crim : C.g3); block.setAttribute("opacity", b ? 1 : 0); his.forEach(function (q, k) { q.setAttribute("opacity", b && k % 3 ? .12 : 1); }); oth.forEach(function (q, k) { q.setAttribute("opacity", b && k % 3 ? .15 : 1); });
      pores.setAttribute("opacity", n === 3 ? .12 : 1); more.setAttribute("opacity", n === 5 ? 1 : 0); Q.cap(CAP[n]);
    } };
  }
});
})();
