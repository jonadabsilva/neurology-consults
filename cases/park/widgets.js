/* Animated figures of the case "park" (kinds "park-…"). Built by work/park/fig/build.sh from work/park/fig/src/*.js: edit the sources, never this file.
   What each figure shows, step by step: work/park/FIGURES.md. Contract: DESIGN.md section 8. */
/* ------------------------------------------------------------ shared by the figures of this file
   ParkFig.define(kind, spec) registers one figure. spec.build(ctx) draws it once and returns { step(n, anim), destroy() };
   step(n) sets the whole state of the figure from n alone, so that jumping and going back work. */
(function () {
"use strict";
if (window.ParkFig) return;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif", seq = 0;
var C = { crim: "#B81D24", crimd: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", muted: "#525C68", hair: "#C8C2B4", cream: "#F5F2EB", band: "#ECE8DD", white: "#FFFFFF" };
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, lerp = function (a, b, t) { return a + (b - a) * t; }, r1 = function (n) { return Math.round(n * 10) / 10; };
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, t) { var x = hex(a), y = hex(b); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], t)).toString(16)).slice(-2); }).join(""); }
function uid(p) { seq += 1; return "pf-" + (p || "id") + "-" + seq + "-" + Math.random().toString(36).slice(2, 7); }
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
  if (document.getElementById("pf-css")) return; var s = document.createElement("style"); s.id = "pf-css";
  s.textContent = [
    ".pf-root{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);position:relative}", ".pf-fig{position:relative;container-type:inline-size}", ".pf-root svg{display:block;width:100%;height:auto;overflow:visible}", ".pf-root button.pf-on{position:absolute;white-space:nowrap;line-height:1.2;padding:.32em .6em}", ".pf-root button.pf-on.wrap{white-space:normal;text-align:left}", ".pf-root button.hid{visibility:hidden}", ".pf-root svg text{user-select:none;-webkit-user-select:none}",
    ".pf-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.45em}", ".pf-root .pf-cap{margin:0;font-size:1.09em;line-height:1.34;min-height:2.68em;max-width:58em}", ".pf-root .pf-cap sup{font-size:.6em}",
    ".pf-ctl{display:flex;gap:.3em .35em;flex-wrap:wrap;align-items:center;margin:.35em 0 .1em}", ".pf-ctl .pf-lab{font-size:.86em;color:var(--nv-muted,#525C68);margin:0 .25em 0 .9em}", ".pf-ctl .pf-lab:first-child{margin-left:0}",
    ".pf-root button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.86em;line-height:1.2;padding:.36em .68em;border-radius:2px;cursor:pointer;white-space:nowrap}", ".pf-root button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}", ".pf-root button:disabled{color:var(--nv-g3,#8A99A8);cursor:default}", ".pf-root button:focus-visible,.pf-root [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}",
    ".pf-btns{display:flex;gap:.25em;flex:0 0 auto}", ".pf-g{transition:opacity .5s cubic-bezier(.22,1,.36,1)}", ".pf-g.dim{opacity:.4}", ".pf-g.off{opacity:0;pointer-events:none}", ".pf-grab{cursor:grab}", ".pf-grab:active{cursor:grabbing}", ".pf-hit{cursor:pointer}",
    "@media (prefers-reduced-motion: reduce){.pf-g{transition:none}}"
  ].join("\n"); document.head.appendChild(s);
}

var DEFS = {};
function define(kind, spec) { DEFS[kind] = spec; }
function mount(el, kind) {
  var spec = DEFS[kind], o = {}; try { o = JSON.parse(el.getAttribute("data-opts") || "{}"); } catch (e) { console.warn(kind + ": data-opts is not valid JSON"); }
  css(); el.innerHTML = ""; var root = H("div", "pf-root", el), cw = o.w || el.clientWidth || 1456, narrow = cw < 1120, size = (spec.size && spec.size(o)) || (narrow && spec.narrow) || spec, W = size.W, Hh = size.H, move = new Mover(root), cur = -1, dead = false;
  var fg = H("div", "pf-fig", root), svg = S("svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": o.aria || spec.aria, "font-family": FONT }, fg), defs = S("defs", null, svg);
  var ctl = H("div", "pf-ctl", root); ctl.style.display = "none"; var row = H("div", "pf-row", root), cap = H("p", "pf-cap", row), btns = null;
  var ctx = { el: el, root: root, svg: svg, defs: defs, W: W, H: Hh, narrow: narrow, o: o, move: move, uid: uid, ctl: ctl, emit: function (type, d) { el.dispatchEvent(new CustomEvent("parkfig", { bubbles: true, detail: Object.assign({ kind: kind, type: type }, d) })); },
    cap: function (s) { cap.innerHTML = cite(s); }, controls: function (list) { return controls(ctl, list); },
    /* a real button on the drawing, at x, y in design px (o.anchor: start, middle, end); it scales with the picture */
    button: function (x, y, text, fn, o) { o = o || {}; var b = H("button", "pf-on" + (o.cls ? " " + o.cls : ""), fg, text); b.type = "button"; b.style.left = x / W * 100 + "%"; b.style.top = y / Hh * 100 + "%"; b.style.fontSize = "calc(100cqw * " + (o.size || 20) / W + ")"; b.style.transform = "translate(" + (o.anchor === "middle" ? "-50%" : o.anchor === "end" ? "-100%" : "0") + ",-50%)"; if (o.w) b.style.width = o.w / W * 100 + "%"; if (o.label) b.setAttribute("aria-label", o.label); b.addEventListener("click", fn); return b; }, g: function (parent, at) { return S("g", Object.assign({ "class": "pf-g" }, at), parent || svg); }, clip: function (d) { var id = uid("c"); S("path", { d: d }, S("clipPath", { id: id }, defs)); return "url(#" + id + ")"; }, step: function () { return cur; } };
  /* data-opts "from" and "to" cut a part out of the story (state numbers of the figure, from 0) */
  if (o.caption === false) row.style.display = "none"; if (o.fit && !narrow) { root.style.maxWidth = W * Math.min(1, (o.fit - (o.caption === false ? 0 : 84)) / Hh) + "px"; } /* fit: height in px that the slide leaves for the figure */ if (spec.capLines) cap.style.minHeight = 1.34 * spec.capLines + "em";
  var fig = spec.build(ctx), all = typeof spec.steps === "function" ? spec.steps(o) : spec.steps, from = clamp(o.from || 0, 0, all), n = clamp(o.to == null ? all : o.to, from, all) - from;
  var api = { steps: n, setStep: function (k) { if (dead) return; k = clamp(Math.round(+k || 0), 0, n); var anim = k === cur + 1 && cur >= 0; move.clear(); cur = k; fig.step(k + from, anim); if (btns) btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === k)); }); }, getStep: function () { return cur; }, destroy: function () { dead = true; move.destroy(); if (fig.destroy) fig.destroy(); root.remove(); if (el.__api === api) el.__api = null; } };
  if (o.stepButtons !== false && o.caption !== false && n) { var bx = H("div", "pf-btns step-ctl", row); btns = []; for (var i = 0; i <= n; i++) (function (i) { var b = H("button", "", bx, String(i + 1)); b.type = "button"; b.setAttribute("aria-label", "Step " + (i + 1)); b.addEventListener("click", function () { api.setStep(i); }); btns.push(b); })(i); }
  ctx.api = api; el.__api = api; api.setStep(o.step || 0); return api;
}
/* rows of buttons: { label, items: [[value, text]], get(), set(v) }; returns a function that repaints them */
function controls(host, list) {
  host.style.display = ""; host.innerHTML = ""; var all = [];
  list.forEach(function (c) { if (c.label) H("span", "pf-lab", host, c.label); c.items.forEach(function (it) { var b = H("button", "", host, it[1]); b.type = "button"; b.addEventListener("click", function () { c.set(it[0]); paint(); }); all.push([b, c, it[0]]); }); });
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
window.ParkFig = { shade: shade, fade: fade, table: table, C: C, S: S, H: H, T: T, setText: setText, label: label, textW: textW, wrap: wrap, mix: mix, clamp: clamp, lerp: lerp, r1: r1, uid: uid, spline: spline, poly: poly, Track: Track, arrow: arrow, EASE: EASE, still: still, cite: cite, define: define, drag: drag, defs: DEFS };
(window.WIDGETS = window.WIDGETS || []).push(function mountPark(root) { root.querySelectorAll('[data-anim^="park-"]').forEach(function (el) { var k = el.getAttribute("data-anim"); if (!el.__api && DEFS[k]) { try { mount(el, k); } catch (e) { console.error(k + ": " + (e && e.stack || e)); } } }); });
})();

/* ------------------------------------------------------------ more shared parts: pictures of the case, a film clock, small people, votes */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.film) return;
var S = F.S, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
var BASE = window.__PARKBASE || ((typeof document !== "undefined" && document.currentScript && document.currentScript.src) || "").replace(/[?#].*$/, "").replace(/[^\/]*$/, "");
/* address of a picture of this case: from the app when it is there, else from the folder of this file */
function url(p) { var c = window.CONSULT; if (c && c.url && (!c.id || c.id === "park")) { try { return c.url(p); } catch (e) { /* fall through */ } } return BASE + p; }
function pic(parent, p, x, y, w, h, o) { var e = S("image", Object.assign({ x: r1(x), y: r1(y), width: r1(w), height: r1(h), preserveAspectRatio: "none", href: url(p) }, o), parent); return e; }
/* minimum-jerk step and a bump, as limbs and eyes move */
function mj(t) { t = clamp(t, 0, 1); return t * t * t * (10 - 15 * t + 6 * t * t); }
function ramp(t, t0, d) { return mj((t - t0) / d); }
function bump(t, t0, up, hold, down) { return ramp(t, t0, up) - ramp(t, t0 + up + hold, down); }
function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
/* a clock for one scene: fn(t) draws the moment t (seconds). play() runs it, hold() shows one moment. Without motion play() shows its last moment (or o.pose) */
function film(move, fn) {
  var f = { t: 0, on: false, job: null,
    hold: function (t) { f.stop(); f.t = t; fn(t); },
    stop: function () { if (f.job) f.job.off = true; f.job = null; f.on = false; },
    play: function (a, b, o) {
      o = o || {}; f.stop(); f.t = a; if (move.still) { f.t = o.pose == null ? b : o.pose; fn(f.t); if (o.done) o.done(); return; }
      fn(a); f.on = true; var speed = typeof o.speed === "function" ? o.speed : function () { return o.speed || 1; };
      f.job = move.loop(function (dt) { if (!f.on) return; f.t += dt / 1000 * speed(f.t); if (f.t >= b) { if (o.loop) { f.t = a + (f.t - b) % (b - a); } else { f.t = b; fn(b); f.stop(); if (o.done) o.done(); return; } } fn(f.t); });
    } };
  return f;
}
/* the people of the figures. Arthur is the person "park" of the rig kit; the others are drawn for these figures only */
function people() {
  var K = window.RigKit, P = K && K.PEOPLE; if (!P) return null; if (people.c) return people.c;
  var man = function (o) { return K.personOf({ person: o }); };
  people.c = { him: P.park,
    a: man({ sex: "m", age: 66, skin: P.thunder.skin, iris: "brown", hair: P.stroke.hair, browCol: "#5F5A56", style: "short", part: 1, wear: "shirt", face: { fw: 1.0, jw: 1.0, cw: 1.0, fl: 1.0, full: 0.2 }, eye: { type: "hood", open: 0.94, size: 1.08 }, lines: { forehead: 0.5, crow: 0.5, nl: 0.7, under: 0.6, neck: 0.5 } }),
    c: man({ sex: "m", age: 74, skin: P.mg.skin, iris: "grey", hair: P.mg.hair, browCol: "#A8A198", style: "receding", wear: "shirt", face: { fw: 1.02, jw: 1.0, cw: 0.98, fl: 1.0, full: 0.4 }, eye: { type: "hood", open: 0.96, size: 1.06 }, lines: { forehead: 0.6, crow: 0.7, nl: 0.8, under: 0.7, neck: 0.6 } }) };
  return people.c;
}
/* a vertical list of answers beside a figure; the room picks one, show(i) marks the right one */
function choices(ctx, x, y, w, items, o) {
  o = o || {}; var picked = -1, bs = items.map(function (s, i) { return ctx.button(x, y + i * (o.gap || 48), s, function () { picked = picked === i ? -1 : i; paint(); if (o.pick) o.pick(picked); }, { w: w, size: o.size || 21, cls: "pf-ans" }); }), right = -1;
  function paint() { bs.forEach(function (b, i) { b.setAttribute("aria-pressed", String(picked === i)); b.classList.toggle("ok", right >= 0 && i === right); b.classList.toggle("no", right >= 0 && picked === i && i !== right); }); }
  paint(); return { show: function (i) { right = i == null ? -1 : i; paint(); }, hide: function (h) { bs.forEach(function (b) { b.classList.toggle("hid", !!h); }); }, clear: function () { picked = -1; paint(); }, picked: function () { return picked; }, buttons: bs };
}
(function () { if (document.getElementById("pf-css2")) return; var s = document.createElement("style"); s.id = "pf-css2"; s.textContent = [
  ".pf-root button.pf-ans{text-align:left;padding:.42em .7em}", ".pf-root button.pf-ans.ok{box-shadow:inset 4px 0 0 var(--nv-blue,#0072B2);border-color:var(--nv-blue,#0072B2)}", ".pf-root button.pf-ans.ok[aria-pressed=true]{background:var(--nv-blue,#0072B2);color:#fff}", ".pf-root button.pf-ans.no{background:#fff;color:var(--nv-muted,#525C68);border-color:var(--nv-g3,#8A99A8);text-decoration:line-through}",
  ".pf-root button.pf-quiet{background:none;border-color:transparent;color:var(--nv-blue,#0072B2);padding-left:.2em;padding-right:.2em;text-decoration:underline;text-underline-offset:.18em}", ".pf-root svg.pf-draw{touch-action:none}"].join("\n"); document.head.appendChild(s); })();
Object.assign(F, { url: url, pic: pic, mj: mj, ramp: ramp, bump: bump, smooth: smooth, film: film, people: people, choices: choices });
})();

/* ------------------------------------------------------------ poses for the rig kit's jointed man (window.RigKit.Man), centimeters and degrees */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.body) return;
var DEG = Math.PI / 180, lerp = F.lerp, clamp = F.clamp, ramp = F.ramp, bump = F.bump, smooth = F.smooth;
function K() { return window.RigKit; }
function mix(a, b, t) {
  if (typeof a === "number") return typeof b === "number" ? lerp(a, b, t) : a; if (Array.isArray(a)) return Array.isArray(b) ? a.map(function (v, i) { return lerp(v, b[i], t); }) : a;
  if (a && typeof a === "object") { var o = {}, k; for (k in a) o[k] = b && b[k] !== undefined ? mix(a[k], b[k], t) : a[k]; return o; } return t < .5 ? a : b;
}
function posed(o) { return K().posed(o); }
function stand(o) { return posed(Object.assign({ root: [0, 92.4, 0], tr: [0, 1, 0], up: 4, legR: { ik: [-9, 6.9, -2], r: 8 }, legL: { ik: [9, 6.9, -2], r: 8 }, armR: { f: 4, a: 7, e: 12 }, armL: { f: 4, a: 7, e: 12 } }, o)); }
/* stiff as a plank, turned backward about the heels by th degrees; at 90 he lies on his back */
function plank(th) {
  var hy = 2, hz = -5.5, c = Math.cos(th * DEG), s = Math.sin(th * DEG), lift = 10 * Math.pow(Math.max(0, s), 3), r = [0, hy + 90.4 * c + (-2 - hz) * s + lift, hz + (-2 - hz) * c - 90.4 * s];
  return posed({ root: r, pel: [0, -th, 0], tr: [0, 1 - th, 0], up: 4, neck: [0, -th - 4 + 10 * s, 0], legR: { f: 0, k: 0, a: 1.6, r: 8, d: 0 }, legL: { f: 0, k: 0, a: 1.6, r: 8, d: 0 }, armR: { f: 4, a: 7, e: 12 }, armL: { f: 4, a: 7, e: 12 } });
}
/* on the floor after an ordinary fall: sitting back on the hands */
function down() { return posed({ root: [0, 12.5, 0], pel: [0, -28, 0], tr: [0, -30, 0], up: 10, neck: [0, 6, 0], legR: { f: 62, k: 44, a: 5, r: 10, d: 0 }, legL: { f: 54, k: 14, a: 7, r: 12, d: -4 }, armR: { f: -34, a: 16, e: 14, r: 10 }, armL: { f: -30, a: 18, e: 18, r: 10 } }); }
/* a small man for charts: walk(phase seconds), fall, at x */
function mini(parent, who, o) {
  if (!K()) return null; var m = K().Man(parent, who, Object.assign({ az: 90, S: .42, x: 0, y: 0, el: 5, follow: true, cloth: "day" }, o)), lw = Math.max(.35, m.o.S * .6), W = {};
  Object.keys(m.parts).forEach(function (k) { var q = m.parts[k]; if (q.lw != null) q.lw = q.lw * lw; if (q.x) q.x.setAttribute("stroke-width", 1.5 * lw); });
  m.at = function (x, y) { m.node.setAttribute("transform", "translate(" + F.r1(x) + "," + F.r1(y || 0) + ")"); };
  m.walk = function (gait, t) { var w = W[gait] || (W[gait] = K().Walk(gait, { ht: m.o.ht })); m.set(w.at(t)); };
  return m;
}
Object.assign(F, { body: { mix: mix, posed: posed, stand: stand, plank: plank, down: down, mini: mini } });
})();

/* ================================================================ 1. park-falls: when do people start to fall?
   One footprint is one month without a fall. Williams 2006: median 108, 47, 42 and 12 months; his own first fall is month 0, then his graph. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-falls"]) return; var S = F.S, T = F.T, C = F.C, B = F.body;
var LANES = [
  { m: 108, name: "Parkinson disease", sub: "474 people", gait: "parkinson", real: "Parkinson disease" },
  { m: 47, name: "Look-alike A", sub: "", gait: "parkinson", real: "PSP, Parkinson type" },
  { m: 42, name: "Look-alike B", sub: "", gait: "normal", real: "Multiple system atrophy" },
  { m: 12, name: "Look-alike C", sub: "", gait: "psp", real: "PSP, Richardson type" }];
var HIS = [1, 1, 0, 1, 1, 2, 3, 3, 4, 6, 7, 9];
function build(ctx) {
  var n_ = ctx.narrow, svg = ctx.svg, mv = ctx.move, names = !!ctx.o.names, x0 = n_ ? 246 : 292, u = n_ ? 5.35 : 9.95, last = 114, X = function (m) { return x0 + m * u; }, G0 = n_ ? 112 : 102, dy = n_ ? 100 : 95, HY = G0 + dy * 4 + (n_ ? 26 : 18), AX = HY + 20, P = F.people(), sc = n_ ? .44 : .47, guess = null, cur = 0;
  /* years */
  var grid = ctx.g(), ax = ctx.g(); for (var y = 0; y <= 9; y++) { S("line", { x1: X(y * 12), x2: X(y * 12), y1: 34, y2: AX, stroke: C.hair, "stroke-width": 1, opacity: y ? .7 : 1 }, grid); S("line", { x1: X(y * 12), x2: X(y * 12), y1: AX, y2: AX + 8, stroke: C.navy, "stroke-width": 1.5 }, ax); T(ax, X(y * 12), AX + 31, String(y), { anchor: "middle", size: 22, tab: 1 }); }
  S("line", { x1: X(0), x2: X(last), y1: AX, y2: AX, stroke: C.navy, "stroke-width": 1.5 }, ax); T(ax, 0, AX + 31, n_ ? "Years since" : "Years since the first symptom", { size: n_ ? 20 : 20, fill: C.muted }); if (n_) T(ax, 0, AX + 55, "the first symptom", { size: 20, fill: C.muted });
  /* the first year, shown last */
  var band = ctx.g(); S("rect", { x: X(0), y: 34, width: 12 * u, height: AX - 34, fill: C.crim, opacity: .09 }, band); S("line", { x1: X(12), x2: X(12), y1: 34, y2: AX, stroke: C.crim, "stroke-width": 1.5 }, band); T(band, X(0) + 6, 26, "the first year", { size: 20, fill: C.crimd, bold: true });
  /* one lane: ground, prints, a man, the number */
  function lane(L, i, y, who, gray) {
    var g = ctx.g(), o = { g: g, L: L, y: y, X: X }, id = ctx.uid("p"), d = ""; o.lab = T(g, 0, y - (n_ ? 20 : 18), names && L.real ? L.real : L.name, { size: 22, bold: true, fill: C.navy, w: n_ ? 200 : null }); if (L.sub) T(g, 0, y + (n_ ? 8 : 9), L.sub, { size: 20, fill: C.muted });
    S("line", { x1: X(0) - (gray ? 0 : 0), x2: X(last), y1: y, y2: y, stroke: C.g2, "stroke-width": 1.5 }, g);
    var k = u / 9.95, a = Math.max(.72, k); for (var m = 0; m < L.m; m++) { var cx = X(m + .5), cy = y + 11 + (m % 2 ? 2.6 : -2.6) * a; d += "M" + F.r1(cx - 1 * a) + " " + F.r1(cy) + "a" + 2.9 * a + " " + 1.9 * a + " 0 1 0 " + 5.8 * a * .86 + " 0a" + 2.9 * a + " " + 1.9 * a + " 0 1 0 " + -5.8 * a * .86 + " 0ZM" + F.r1(cx - 4.4 * a) + " " + F.r1(cy) + "a" + 1.4 * a + " " + 1.4 * a + " 0 1 0 " + 2.8 * a + " 0a" + 1.4 * a + " " + 1.4 * a + " 0 1 0 " + -2.8 * a + " 0Z"; }
    var cp = S("clipPath", { id: id }, ctx.defs), rc = S("rect", { x: X(0) - 2, y: y + 1, width: 0, height: 22 }, cp); if (L.m) S("path", { d: d, fill: C.slate, "clip-path": "url(#" + id + ")" }, g);
    o.man = B.mini(g, who, { S: sc, gray: gray }); o.num = S("g", { opacity: 0 }, g); if (L.m === 108) { T(o.num, X(L.m) - 14, y - 40, "108 months", { size: 24, bold: true, fill: C.navy, anchor: "end", halo: true }); T(o.num, X(L.m) - 14, y - 13, "nine years", { size: 20, fill: C.muted, anchor: "end", halo: true }); } else T(o.num, X(L.m) + (n_ ? 78 : 92), y - 22, L.m + " months", { size: 24, bold: true, fill: C.navy, halo: true });
    var st = B.stand(), dn = B.down(), rate = 34;
    o.dur = L.m / rate + .9;
    o.set = function (t) {
      var m = Math.min(L.m, t * rate), f = (t - L.m / rate) / .7; rc.setAttribute("width", F.r1(Math.ceil(m) * u + 2)); if (!o.man) return;
      if (t <= 0) { o.man.set(st); o.man.at(X(0), y); } else if (f <= 0) { o.man.walk(L.gait, t * 1.5); o.man.at(X(m), y); } else { var q = Math.pow(F.clamp(f, 0, 1), 1.6), p = B.mix(B.posed({ root: [0, 93, 0], tr: [0, 6, 0], up: 8 }), dn, q); p.root[1] = F.lerp(92, 12.5, q); o.man.set(p); o.man.at(X(m) + 16 * q * (n_ ? .8 : 1), y); }
      o.num.setAttribute("opacity", F.clamp((f - .55) * 2.2, 0, 1));
    };
    o.film = F.film(mv, o.set); o.set(0); return o;
  }
  var L = LANES.map(function (l, i) { return lane(l, i, G0 + dy * i, P && P.a, true); });
  /* his lane: the curb, the fall, the graph he drew */
  var hg = ctx.g(), him, bars = ctx.g(), quote = ctx.g(), unit = n_ ? 8.4 : 9; S("line", { x1: X(0), x2: X(last), y1: HY, y2: HY, stroke: C.g2, "stroke-width": 1.5 }, hg); S("path", { d: "M" + (X(0) - 88) + " " + (HY + 6) + "H" + (X(0) - 4) + "V" + HY + "H" + X(0), fill: "none", stroke: C.g2, "stroke-width": 1.5 }, hg);
  T(hg, 0, HY - 68, "Arthur", { size: 22, bold: true, fill: C.crimd }); var sub = T(hg, 0, HY - 42, "first symptom: a fall", { size: 20, fill: C.muted, w: n_ ? 150 : null });
  if (P) him = B.mini(hg, P.him, { S: sc, follow: false }); var fallG = B.plank;
  function hisSet(t) { if (!him) return; var a = t - .5, th = a <= 0 ? 0 : 90 * Math.min(1, Math.pow(a / .8, 2)); him.set(fallG(th)); him.at(X(0) - 3, HY + 6 * Math.min(1, th / 30)); }
  var hf = F.film(mv, hisSet); T(quote, X(0) + 20, HY - 44, ["“I stepped back off the curb to let a woman with a stroller pass,", "and then I was looking at the sky.”"], { size: n_ ? 20 : 22, italic: true, fill: C.ink, w: n_ ? 600 : null });
  var bar = HIS.map(function (v, i) { var x = X(i * 3) + 2, w = 3 * u - 4, g = S("g", null, bars); return { r: S("rect", { x: F.r1(x), width: F.r1(w), y: HY, height: 0, fill: C.crim }, g), t: v ? T(g, x + w / 2, HY - v * unit - 7, String(v), { size: 20, anchor: "middle", fill: C.crimd, bold: true, tab: 1, halo: true, hw: 4 }) : T(g, x + w / 2, HY - 7, "0", { size: 20, anchor: "middle", fill: C.g3, tab: 1 }), v: v }; });
  var tot = ctx.g(bars); T(tot, X(36) + 18, HY - 52, "38 falls in three years", { size: 24, bold: true, fill: C.crimd }); T(tot, X(36) + 18, HY - 24, "3, then 9, then 26. He counted them for each quarter on graph paper.", { size: 20, fill: C.muted, w: n_ ? ctx.W - X(36) - 24 : null });
  function barsAt(k) { bar.forEach(function (b, i) { var q = F.smooth(F.clamp(k * 1.8 - i * .07, 0, 1)); b.r.setAttribute("y", F.r1(HY - b.v * unit * q)); b.r.setAttribute("height", F.r1(b.v * unit * q)); b.t.setAttribute("opacity", q > .9 ? 1 : 0); }); tot.style.opacity = k > .8 ? 1 : 0; }
  /* a guess: click or drag on the first lane or on the axis */
  var fl = ctx.g(), pole = S("line", { y1: G0 - 62, y2: G0, stroke: C.blue, "stroke-width": 2 }, fl), flag = S("path", { fill: C.blue }, fl), ft = T(fl, 0, G0 - 47, "", { size: 20, fill: C.blue, bold: true, halo: true }), hit = S("rect", { x: X(0), y: 30, width: last * u, height: G0 - 6, fill: "#fff", "fill-opacity": 0, "class": "pf-hit" }, svg);
  function setGuess(m) { guess = m == null ? null : F.clamp(Math.round(m / 6) * 6, 0, last - 6); fl.classList.toggle("off", guess == null); if (guess == null) return; var x = X(guess), right = guess < 90; pole.setAttribute("x1", x); pole.setAttribute("x2", x); flag.setAttribute("d", "M" + F.r1(x) + " " + (G0 - 62) + "l" + (right ? 13 : -13) + " 7l" + (right ? -13 : 13) + " 7z"); ft.setAttribute("x", F.r1(x + (right ? 18 : -18))); ft.setAttribute("text-anchor", right ? "start" : "end"); var yv = guess / 12; F.setText(ft, "your guess: " + (yv === 1 ? "1 year" : (yv % 1 ? yv.toFixed(1) : yv) + " years")); }
  F.drag(svg, hit, function (x) { if (cur > 1) return; setGuess((x - x0) / u); }); setGuess(null);
  var third = names ? "progressive supranuclear palsy" : "look-alike C";
  var CAP = ["Five men, each on the day of his first symptom. One footprint will be one month. <b>In Parkinson disease, when does the first fall come?</b> Click on the top line to place your guess.",
    "Late. In 782 people whose diagnosis was proven after death, the first fall in Parkinson disease came after a median of 108 months: nine years. [@Williams2006]",
    names ? "The diseases that look like it make people fall sooner, after a median of 47, 42 and 12 months. [@Williams2006]" : "Three diseases look like it, and there people fall sooner: after a median of 47, 42 and 12 months. We will name them later. [@Williams2006]",
    "Now Arthur. His first symptom of any kind <b>was</b> a fall: backward, off a curb. No trip, no dizziness, no blackout.",
    "His own count, one bar for each quarter of a year: 38 falls in 36 months, 35 of them backward. The first line has its first fall at month 108.",
    "Three of them came in the first year. In 77 people diagnosed after death, repeated falls in year one predicted " + third + " in 68% of the patients. [@Wenning1999]"];
  function step(n, anim) {
    cur = n; L.forEach(function (o, i) { var on = i ? 2 : 1; o.g.classList.toggle("dim", n === 1 ? i > 0 : n > 2 && !(n === 5 && i === 3)); if (n < on) o.film.hold(0); else if (n === on && anim) o.film.play(0, o.dur); else o.film.hold(o.dur); });
    hg.classList.toggle("dim", n === 1 || n === 2); quote.classList.toggle("off", n !== 3); bars.classList.toggle("off", n < 4); band.classList.toggle("off", n < 5); F.setText(sub, n === 3 ? (n_ ? ["first symptom:", "a fall"] : "first symptom: a fall") : n > 3 ? "" : "68 years old"); fl.style.opacity = guess != null && n > 2 ? .4 : ""; hit.style.pointerEvents = n > 1 ? "none" : "";
    if (n === 3 && anim) hf.play(0, 1.6); else hf.hold(n < 3 ? 0 : 2); if (n === 4 && anim) { barsAt(0); mv.tween(1100, barsAt, { delay: 200, ease: "lin" }); } else barsAt(n >= 4 ? 1 : 0); if (him) him.node.style.opacity = n > 3 ? .4 : 1; ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-falls", { W: 1456, H: 554, narrow: { W: 900, H: 636 }, steps: 5, build: build, aria: "Five lanes on a time axis in years. In each lane a man walks from the first symptom to his first fall." });
})();

/* ================================================================ 2. park-three: one of three gray men is Arthur. Find him by the way he moves
   Movement from joint angles (rig kit) and scripted steps. Turn in hydrocephalus: 8.6 (SD 3.1) steps for 180 degrees (Bovonsunthonchai 2018); the rest is drawn from the descriptions in the dossier. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-three"]) return; var S = F.S, T = F.T, C = F.C, B = F.body, r1 = F.r1, ramp = F.ramp, bump = F.bump, clamp = F.clamp, lerp = F.lerp, DEG = Math.PI / 180;
/* ---- poses ---- */
var XA = { armR: { f: 34, a: 4, r: 78, e: 118, p: 100, g: .2 }, armL: { f: 28, a: 4, r: 78, e: 116, p: 100, g: .2 } };
function rise(u, lean, stoop, wide) {                       /* u: 0 on the seat, 1 standing; arms crossed */
  var e = F.smooth(u), w = wide || 10, r = wide ? 18 : 7; return B.posed(Object.assign({ root: [0, lerp(54.5, 92.4 - (stoop ? 2 : 0), e), lerp(-41, -2, F.smooth(Math.min(1, u * 1.15)))], pel: [0, lean * .55, 0], tr: [0, lean, 0], up: 4 + (stoop || 0), neck: [0, lean * .35 + (stoop || 0) * .4, 0], legR: { ik: [-w, 6.9, 0], r: r }, legL: { ik: [w, 6.9, 0], r: r } }, XA));
}
var CHAIR = {
  pd: function (t) { var a = t - .5; if (a < 0) return rise(0, 8, 13); var q = ramp(a, 3.2, 2.2); return rise(q + .06 * bump(a, 0, .55, .1, .55) + .11 * bump(a, 1.45, .55, .1, .6), 8 + 24 * bump(a, 0, .55, .1, .55) + 28 * bump(a, 1.45, .55, .1, .6) + 32 * bump(a, 2.6, .7, .5, 1.6) + 9 * q, 13); },
  him: function (t) { var per = 2.15, c = Math.min(2, Math.floor((t - .5) / per)), a = t - .5 - c * per; if (t < .5) return rise(0, -2); return rise(.86 * (ramp(a, .1, .36) - ramp(a, .56, .42)), 12 * bump(a, 0, .26, .16, .26) - 11 * bump(a, .5, .28, .3, .6) - 2); },
  nph: function (t) { var a = t - .5; if (a < 0) return rise(0, 2, 2, 17); var q = ramp(a, 2.3, 2.6); return rise(q + .09 * bump(a, .2, .7, .1, .7), 2 + 26 * bump(a, .2, .7, .1, .7) + 34 * bump(a, 1.8, .7, .5, 1.7), 3, 17); }
};
/* a list of steps: [foot, start, duration, x, z, yaw, lift]; feet() gives both feet at time t */
function feet(list, start, t) { var o = {}; ["R", "L"].forEach(function (k) { var p = start[k].slice(), y = 0; list.forEach(function (s) { if (s[0] !== k || t < s[1]) return; var u = clamp((t - s[1]) / s[2], 0, 1), e = F.mj(u); p = [lerp(p[0], s[3], e), lerp(p[1], s[4], e), lerp(p[2], s[5], e)]; if (u < 1) y = s[6] * Math.sin(Math.PI * u); }); o[k] = { x: p[0], z: p[1], a: p[2], y: 6.9 + y }; }); return o; }
/* half turn to the left on an arc of radius R in n steps; Arthur spins on his left foot */
function arc(n, R, t0, dt, dur, half, lift, out) { var list = [], k = "L"; for (var i = 1; i <= n + 1; i++) { var th = Math.min(180, 180 * i / n), s = k === "R" ? -1 : 1, a = th * DEG, cx = R - R * Math.cos(a), cz = R * Math.sin(a); list.push([k, t0 + (i - 1) * dt, dur, cx + s * half * Math.cos(a), cz - s * half * Math.sin(a), th - 0 * s * out, lift]); k = k === "R" ? "L" : "R"; } return list; }
var TURN = {
  pd: { list: arc(5, 24, .5, .62, .48, 7.5, 2.2, 4), start: { R: [-7.5, 0, 0], L: [7.5, 0, 0] }, end: 4.6, stoop: 15, block: 1, n: 6 },
  him: { list: [["L", .5, .78, 13, 0, 180, .4], ["R", .5, .78, 40, 3, 170, 7], ["R", 1.55, .36, 35, -4, 184, 4]], start: { R: [-13, 0, 0], L: [13, 0, 0] }, end: 2.1, stoop: 0, block: 0, n: 2, spin: 1 },
  nph: { list: arc(8, 24, .5, .68, .54, 13, 1, 16), start: { R: [-14, 0, 0], L: [14, 0, 0] }, end: 7, stoop: 4, block: .6, out: 16, n: 9 }
};
function turning(kind, t) {
  var d = TURN[kind], f = feet(d.list, d.start, t), py = (f.R.a + f.L.a) / 2, spin = d.spin ? bump(t, .4, .5, .25, .8) : 0, x = (f.R.x + f.L.x) / 2, z = (f.R.z + f.L.z) / 2, lead = d.spin ? 0 : 0, yaw = py + lead, leg = function (k) { var s = k === "R" ? -1 : 1, a = f[k].a + s * (d.out || 6); return { ik: [f[k].x, f[k].y, f[k].z], r: s * (a - yaw), pole: [Math.sin(a * DEG), .1, Math.cos(a * DEG)] }; };
  if (d.spin) { x = lerp(x, f.L.x, .6 * bump(t, .4, .3, .5, .4)); z = lerp(z, f.L.z, .6 * bump(t, .4, .3, .5, .4)); }
  var lean = d.stoop, arms = kind === "pd" ? { f: 13, a: 6, e: 60, r: 26, p: 84 } : kind === "him" ? { f: 2, a: 16 + 16 * spin, e: 26, r: 12, p: 84 } : { f: 3, a: 9, e: 16, r: 10, p: 84 };
  return B.posed({ root: [x, 91.4 - (d.stoop ? 1.8 : 0) - .03 * Math.abs(f.R.a - f.L.a), z], pel: [yaw, 0, 0], tr: [yaw, lean - 4 * spin, kind === "him" ? -7 * spin : 0], up: 4 + lean * .9, neck: [yaw, lean * .8 + (kind === "him" ? -8 : 0), 0], legR: leg("R"), legL: leg("L"), armR: arms, armL: Object.assign({}, arms) });
}
/* the pull: T0 = the moment of the pull */
var T0 = 1.4, BACK = { pd: [["R", .34, .28, -7.5, -19, 0, 3], ["L", .68, .28, 7.5, -32, 0, 3], ["R", 1.02, .3, -7.5, -31, 0, 3]], nph: [["L", .66, .26, 14, -10, 0, 1.2], ["R", .98, .26, -14, -17, 0, 1.2], ["L", 1.3, .26, 14, -25, 0, 1.2], ["R", 1.6, .26, -14, -31, 0, 1.2], ["L", 1.9, .28, 14, -34, 0, 1.2]] };
function pulled(kind, t) {
  var a = t - T0; if (kind === "him") { var th = a <= 0 ? 0 : 27 * Math.min(1, Math.pow(a / 1.05, 2)), p = B.plank(th); p.legR.a = p.legL.a = 5; return { p: p, z: p.root[2], th: th }; }
  var w = kind === "pd" ? 7.5 : 14, f = feet(BACK[kind], { R: [-w, -2, 0], L: [w, -2, 0] }, a), z = (f.R.z + f.L.z) / 2, late = kind === "nph" ? .4 : 0, st = kind === "pd" ? 14 : 3, ld = -10 * bump(a, .02, .34, .3 + late * 2, .7), le = -10 * bump(a, .02, .3, .3 + late * 2.4, .7) + st, up = kind === "pd" ? .35 * bump(a, .2, .3, .4, .6) : .15 * bump(a, .5, .3, .4, .6), arm = kind === "pd" ? { f: 13 + 20 * up, a: 6 + 20 * up, e: 56, r: 24 } : { f: 4 + 26 * up, a: 8 + 20 * up, e: 16 };
  return { p: B.posed({ root: [0, 91 - (kind === "pd" ? 1.6 : 0) - .9 * Math.abs(f.R.z - f.L.z) / 12, z + ld], pel: [0, le * .4, 0], tr: [0, le, 0], up: 4 + st * .9, neck: [0, le * .2 + st * .5, 0], legR: { ik: [f.R.x, f.R.y, f.R.z], r: kind === "nph" ? 17 : 8 }, legL: { ik: [f.L.x, f.L.y, f.L.z], r: kind === "nph" ? 17 : 8 }, armR: arm, armL: Object.assign({}, arm) }), z: z + ld, th: 0 };
}
function helper(t, q, J, kind) {
  var a = t - T0, hold = bump(t, .4, .5, T0 - .9 + .16, .25), cat = kind === "him" ? ramp(a, .35, .5) : kind === "nph" ? .5 * ramp(a, .7, .5) : 0, back = -62 + (kind === "him" ? -6 * ramp(a, .2, .5) : Math.min(0, q.z + 8) * .95), zS = J.SR[2] - 1, yS = J.SR[1] + 3;
  function arm(sd, k) { var rest = [sd * 20, 98, back + 26], sh = [sd * 15, yS, zS - 1 - 4 * bump(a, 0, .12, .05, .3)], un = [sd * 15, J["S" + k][1] - 19, J["S" + k][2] - 5], m = function (u, v, w) { return u.map(function (x, i) { return lerp(x, v[i], w); }); }; return { ik: m(m(rest, sh, hold), un, cat), pole: [sd * .8, -.8, -.2], p: 90, g: .25 }; }
  return B.posed({ root: [0, 92 - 8 * cat, back], pel: [0, 6 + 6 * cat, 0], tr: [0, 6 + 8 * cat, 0], up: 6, neck: [0, 8, 0], legR: { ik: [-13, 7, back - 14 * cat - 6], r: 10 }, legL: { ik: [13, 7, back + 12 + 4 * cat], r: 10 }, armR: arm(-1, "R"), armL: arm(1, "L") });
}
F.pull = { at: pulled, helper: helper, T0: T0, feet: feet };                /* used again by park-signs */
var GAIT = { pd: "parkinson", him: { base: "psp", cad: 112 }, nph: "nph" }, STANCE = {
  pd: function () { return B.posed({ root: [0, 90.2, -4], tr: [0, 16, 0], up: 18, neck: [0, 14, 0], legR: { ik: [-8, 6.9, -4], r: 8 }, legL: { ik: [8, 6.9, -2], r: 8 }, armR: { f: 13, a: 6, e: 62, r: 26, p: 84 }, armL: { f: 13, a: 6, e: 62, r: 26, p: 84 } }); },
  him: function () { return B.posed({ root: [0, 92, -2], tr: [0, -3, 0], up: 1, neck: [0, -9, 0], legR: { ik: [-13, 6.9, -3], r: 12 }, legL: { ik: [13, 6.9, 0], r: 12 }, armR: { f: 3, a: 15, e: 24, r: 12, p: 84 }, armL: { f: 3, a: 15, e: 24, r: 12, p: 84 } }); },
  nph: function () { return B.posed({ root: [0, 91.4, -3], tr: [0, 3, 0], up: 6, neck: [0, 6, 0], legR: { ik: [-14, 6.9, -5], r: 20 }, legL: { ik: [14, 6.9, 1], r: 20 }, armR: { f: 3, a: 8, e: 16, r: 10, p: 84 }, armL: { f: 3, a: 8, e: 16, r: 10, p: 84 } }); } };
/* sole of a shoe seen from above, heel at the back; length 27 cm */
function sole(parent, x, y, k, s, deg, at) { var m = k === "R" ? 1 : -1; return S("path", Object.assign({ d: "M-12.5 0C-12.5 -3.6 -9 -4 -5 -3.4C-1 -2.8 2 -3.9 6 " + -4.6 + "C10.5 -5 13.6 -3 14 .2C14.2 3.4 11 4.6 7 4.3C2 3.9 -1 2.8 -5 3.3C-9 3.8 -12.5 3.6 -12.5 0Z", transform: "translate(" + r1(x) + "," + r1(y) + ") rotate(" + r1(deg) + ") scale(" + s + "," + r1(s * m * 100) / 100 + ")" }, at), parent); }

var MEN = [{ k: "pd", l: "A", who: "a", name: "Parkinson disease", t: ["Rocks, then rises slowly", "Bent forward, small steps, still arms", "Turns in one block, many steps", "Pulled: quick steps, saves himself"] },
  { k: "him", l: "B", who: "him", name: "Arthur", t: ["Jumps up and drops back", "Upright and wide, uneven steps", "Spins on one foot", "Pulled: no step, no arms, over like a plank"] },
  { k: "nph", l: "C", who: "c", name: "Normal pressure hydrocephalus", t: ["Heaves himself up", "Wide base, feet turned out, hardly lifted", "8 or 9 small steps to turn around", "Pulled: late, very small steps"] }];
function build(ctx) {
  var n_ = ctx.narrow, svg = ctx.svg, mv = ctx.move, P = F.people(), W = ctx.W, cw = W / 3, sc = n_ ? 1.32 : 1.68, FL = n_ ? 306 : 358, SY = n_ ? 382 : 436, ps = n_ ? .82 : 1.16, pick = -1, slow = false, cur = 0, task = "", names = !!ctx.o.names, H = ctx.H;
  if (!P) { T(svg, 20, 60, "The rig kit is missing.", { size: 24 }); return { step: function () {} }; }
  var cols = MEN.map(function (d, i) {
    var x0 = cw * i, cx = x0 + cw * .5, g = ctx.g(), o = { d: d, x0: x0, cx: cx, g: g };
    if (i) S("line", { x1: x0, x2: x0, y1: 8, y2: SY + 58, stroke: C.hair, "stroke-width": 1.5 }, svg);
    o.letter = T(svg, x0 + (i ? 18 : 0), 32, d.l, { size: 28, bold: true, fill: C.navy });
    var id = ctx.uid("c"), cp = S("clipPath", { id: id }, ctx.defs); S("rect", { x: x0 + 3, y: 0, width: cw - 6, height: H }, cp); var st = S("g", { "clip-path": "url(#" + id + ")" }, g); o.floor = S("path", { fill: "none", stroke: C.g3, "stroke-width": 1.5 }, st); o.shadow = S("ellipse", { cy: FL + 2, rx: 30 * sc, ry: 5, fill: "#22303F", opacity: .1 }, st);
    o.chair = S("g", null, st); (function (c) { var X = function (z) { return r1(z * sc); }, Y = function (y) { return r1(FL - y * sc); }, R = function (a, b, y0, y1, f) { S("rect", { x: X(a), y: Y(y1), width: r1((b - a) * sc), height: r1((y1 - y0) * sc), fill: f, stroke: C.g3, "stroke-width": 1.5 }, c); }; R(-60, -57, 0, 40, C.g2); R(-17, -14, 0, 40, C.g2); R(-63, -59.5, 45, 90, C.g1); R(-62, -13, 40, 45, C.g1); })(o.chair);
    var mo = { az: 90, S: sc, x: cx, y: FL, el: 4, gray: true }; o.ex = window.RigKit.Man(st, P.a, Object.assign({}, mo, { ht: 178 })); o.ex.node.setAttribute("opacity", .42); o.man = window.RigKit.Man(st, P[d.who], mo); o.ov = window.RigKit.Man(st, P.a, Object.assign({}, mo, { ht: 178 })); o.ov.node.setAttribute("opacity", .55); Object.keys(o.ov.parts).forEach(function (q) { if (!/^(arm|slv|hand)R$/.test(q)) o.ov.parts[q].g.style.display = "none"; });
    o.col = window.RigKit.Man(st, P[d.who], Object.assign({}, mo, { gray: false, shirt: d.k === "him" ? "#E3E7EB" : d.k === "pd" ? "#9FB3C4" : "#B7BEC2", pants: d.k === "him" ? "#2C3A4B" : "#5B6672" })); o.col.set(STANCE[d.k]()); o.ov.node.parentNode.appendChild(o.ov.node);
    var sid = ctx.uid("s"), sp = S("clipPath", { id: sid }, ctx.defs); S("rect", { x: x0 + 6, y: FL + 14, width: cw - 12, height: 130 }, sp); o.strip = S("g", { "clip-path": "url(#" + sid + ")" }, g); o.W = window.RigKit.Walk(GAIT[d.k], { ht: 176, seed: 9 + i * 7 });
    o.btn = ctx.button(x0 + (i ? 52 : 34), 23, "This is Arthur", function () { pick = pick === i ? -1 : i; paint(); }, { size: 20 });
    o.txt = ctx.g(); T(o.txt, x0 + (i ? 18 : 0), FL + (n_ ? 36 : 35), d.k === "him" && names ? "Arthur: progressive supranuclear palsy" : d.name, { size: n_ ? 21 : 24, bold: true, fill: d.k === "him" ? C.crimd : C.navy, w: cw - 26 }); o.txt.__n = d.k === "him" && names ? "Arthur: progressive supranuclear palsy" : d.name;
    var yy = FL + (n_ ? 36 : 35) + (n_ ? 25 : 28) * F.wrap(o.txt.__n, cw - 26, n_ ? 21 : 24, true).length; d.t.forEach(function (s) { var l = F.wrap(s, cw - 26, 20); T(o.txt, x0 + (i ? 18 : 0), yy, l, { size: 20, fill: C.ink }); yy += l.length * 24.4 + (n_ ? 5 : 1.5); });
    return o;
  });
  function paint() { cols.forEach(function (o, i) { o.btn.setAttribute("aria-pressed", String(pick === i)); o.btn.classList.toggle("hid", cur === 5 && pick !== i); if (cur === 5 && pick === i) { o.btn.textContent = o.d.k === "him" ? "Your choice: right" : "Your choice"; } else o.btn.textContent = "This is Arthur"; }); }
  function floor(o, z, full) { var x = o.x0 + 14, w = cw - 28, d = "M" + r1(x) + " " + FL + "h" + r1(w); if (full) for (var q = Math.ceil((z - 200) / 50) * 50; q < z + 200; q += 50) { var xx = o.man.o.x + (q - z) * sc; if (xx > x && xx < x + w) d += "M" + r1(xx) + " " + FL + "v8"; } o.floor.setAttribute("d", d); }
  function empty(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  var FN = {
    chair: function (o, t) { o.man.o.x = o.cx + 22 * sc; o.man.o.follow = false; o.chair.setAttribute("transform", "translate(" + r1(o.man.o.x) + ",0)"); o.man.set(CHAIR[o.d.k](t)); floor(o, 0); o.shadow.setAttribute("cx", r1(o.man.o.x - 24 * sc)); },
    walk: function (o, t) { var p = o.W.at(t), z = p.root[2]; o.man.o.x = o.x0 + cw * .66; o.man.o.follow = true; o.man.set(p); floor(o, z, true); o.shadow.setAttribute("cx", r1(o.man.o.x)); empty(o.strip); var half = cw / ps, c0 = Math.floor((z - half) / o.W.adv) - 1; for (var c = c0; c <= Math.ceil((z + 40) / o.W.adv); c++) o.W.prints.forEach(function (q) { var zz = q.z + c * o.W.adv, tt = q.t + c * o.W.T; if (zz < z - half || tt > t + .02 || tt < -.01) return; sole(o.strip, o.man.o.x + (zz - z) * ps, SY - q.x * ps, q.k, ps, -q.a, { fill: C.slate }); }); },
    turn: function (o, t) { var d = TURN[o.d.k], p = turning(o.d.k, t), mx = o.d.k === "him" ? 13 : 24; o.man.o.x = o.cx - 10; o.man.o.follow = false; o.man.set(p); floor(o, 0); o.shadow.setAttribute("cx", r1(o.cx - 10 + p.root[2] * sc)); empty(o.strip); var sx = o.cx - 20, q = ps * 1.12, put = function (k, x, z, a, op) { var s = k === "R" ? -1 : 1; sole(o.strip, sx + z * q * 1.15, SY - (x - mx) * q, k, q * .8, -(a + s * (d.out || 5)), { fill: op, stroke: C.cream, "stroke-width": 1 }); };
      ["R", "L"].forEach(function (k) { put(k, d.start[k][0], d.start[k][1], d.start[k][2], C.g2); }); var n = 0; d.list.forEach(function (s, i) { if (t < s[1] + s[2] * .8 || (d.spin && i === 0 && t < 1.2)) return; n++; put(s[0], s[3], s[4], s[5], C.slate); }); if (o.d.k === "him") n = Math.min(2, n); if (n) T(o.strip, sx + (n_ ? 66 : 112), SY + 8, n + (n === 1 ? " step" : " steps"), { size: n_ ? 21 : 24, bold: true, fill: C.navy }); },
    pull: function (o, t) { var q = pulled(o.d.k, t), J; o.man.o.x = o.cx + 34 * sc; o.man.o.follow = false; o.ex.o.x = o.ov.o.x = o.man.o.x; J = o.man.set(q.p); var E = helper(t, q, J, o.d.k); o.ex.set(E); o.ov.set(E); floor(o, 0); o.shadow.setAttribute("cx", r1(o.man.o.x + q.z * sc * .5)); empty(o.strip); }
  };
  var DUR = { chair: 7, walk: 8.6, turn: 7.2, pull: 4.4 }, STILL = { chair: 6.95, walk: 4.32, turn: 7.2, pull: 4.4 };
  function show(tk) { task = tk; cols.forEach(function (o) { o.chair.style.display = tk === "chair" ? "" : "none"; o.ex.node.style.display = o.ov.node.style.display = tk === "pull" ? "" : "none"; empty(o.strip); }); }
  var fm = F.film(mv, function (t) { cols.forEach(function (o) { FN[task](o, t); }); });
  function run(tk) { show(tk); fm.play(0, DUR[tk], { pose: STILL[tk], speed: function (t) { return (slow ? .35 : 1) * (tk === "pull" && t > T0 - .1 && t < T0 + 1.7 ? .62 : 1); } }); }
  var ORD = ["chair", "walk", "turn", "pull"], rep = ctx.controls([{ label: "See it again", items: [["chair", "Stand up"], ["walk", "Walk"], ["turn", "Turn"], ["pull", "Pull"]], get: function () { return cur === 5 ? "" : cur ? task : ""; }, set: function (v) { reveal(false); run(v); } }, { label: "Speed", items: [[false, "Real"], [true, "Slow"]], get: function () { return slow; }, set: function (v) { slow = v; } }]);
  function reveal(on) { cols.forEach(function (o) { o.col.node.style.display = on ? "" : "none"; o.man.node.style.display = on ? "none" : ""; o.txt.classList.toggle("off", !on); if (on) {                 /* the end of the pull, in color: what each man did with it */
      var t = DUR.pull, q = pulled(o.d.k, t), J, E; o.chair.style.display = "none"; empty(o.strip); o.col.o.x = o.ex.o.x = o.ov.o.x = o.cx + 34 * sc; o.col.o.follow = false; J = o.col.set(q.p); E = helper(t, q, J, o.d.k); o.ex.set(E); o.ov.set(E); o.ex.node.style.display = o.ov.node.style.display = ""; floor(o, 0); o.shadow.setAttribute("cx", r1(o.col.o.x + q.z * sc * .5)); } }); }
  var CAP = ["Three men with the same referral. Two have other illnesses, one is Arthur. <b>Find him by the way he moves.</b> You know that he falls backward, “gets up like a rocket” and “charges”.",
    "“Stand up with your arms crossed.” Watch how each one leaves the chair, and whether he stays up.",
    "“Walk for me.” Look at the trunk, the arms, the length of the steps and the distance between the feet. Under each man: his footprints from above.",
    "“Now turn around.” Count the steps it takes each of them. The gray prints are where he started.",
    "The pull test. The examiner stands behind, pulls once at the shoulders and is ready to catch. <b>Now choose: which one is Arthur?</b>",
    names ? "<b>B is Arthur.</b> A is Parkinson disease: slow, small, but he saves himself. C is normal pressure hydrocephalus: feet that hardly leave the floor. [@Bovonsunthonchai2018]" : "<b>B is Arthur, and he moves like neither of the other two.</b> A has Parkinson disease: slow and small, but he saves himself. C has too much fluid in the brain: his feet hardly leave the floor. [@Bovonsunthonchai2018]"];
  function step(n, anim) {
    cur = n; fm.stop(); reveal(n === 5); if (n === 0) { show("chair"); fm.hold(0); } else if (n < 5) { if (anim) run(ORD[n - 1]); else { show(ORD[n - 1]); fm.hold(STILL[ORD[n - 1]]); } }
    paint(); rep(); ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-three", { W: 1456, H: 508, narrow: { W: 900, H: 590 }, steps: 5, build: build, aria: "Three men, marked A, B and C, stand up from a chair, walk, turn and are pulled backward by an examiner." });
})();

/* ================================================================ 3a. park-looks: fast looks sideways and down, his eyes beside those of a man with Parkinson disease
   Course of a jump of a degrees with peak speed v: minimum-jerk, lasts 1.875 a / v. His curves follow the eye recording in the chart (402, 395, 165, 96 degrees a second; first step 13 degrees); the slide shows seconds only, because nobody has measured speeds on the first day. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-looks"]) return; var S = F.S, T = F.T, C = F.C, r1 = F.r1, clamp = F.clamp;
function jumps(l) { return function (t) { return l.reduce(function (y, j) { return y + j[1] * F.mj((t - j[0]) / (1875 * j[1] / j[2])); }, 0); }; }
/* target, the other man, Arthur: position in degrees at t ms. D = degrees of the axis, T = length in ms */
var TEST = {
  side: { T: 1200, D: 20, axis: "h", target: function (t) { return t < 100 ? 0 : 20; }, pd: jumps([[310, 16.8, 410], [520, 2.8, 150]]), him: jumps([[330, 18.4, 402], [540, 1.6, 90]]) },
  down: { T: 1200, D: 20, axis: "v", sg: -1, target: function (t) { return t < 100 ? 0 : 20; }, pd: jumps([[310, 16.4, 390], [530, 3.1, 150]]), him: jumps([[340, 13, 96], [760, 3.4, 62], [1010, 1.4, 40]]) },
  up: { T: 1200, D: 20, axis: "v", sg: 1, target: function (t) { return t < 100 ? 0 : 20; }, pd: jumps([[310, 16, 380], [530, 3, 150]]), him: jumps([[340, 14.5, 165], [720, 3, 70]]) },
  follow: { T: 4000, D: 40, axis: "v", sg: -1, target: function (t) { return 40 * clamp((t - 200) / 3000, 0, 1); }, pd: function (t) { var u = 40 * clamp((t - 330) / 3000, 0, 1); return u + .5 * Math.sin(t / 130) * (u > 1 && u < 39.5 ? 1 : 0); }, him: function (t) { var u = 40 * clamp((t - 360) / 3080, 0, 1); u = Math.floor(u / 3.4) * 3.4 + 3.4 * F.smooth((u / 3.4 % 1) * 1.15); return Math.min(28, u); } }
};
function face(ctx, parent, who, x, y, w, h, o) {
  var K = window.RigKit, k = h / 610, g = S("g", null, parent); if (!K) return { set: function () {} };
  var id = ctx.uid("m"), gx = ctx.uid("gx"), gy = ctx.uid("gy"), lg = function (gid, a) { var e = S("linearGradient", Object.assign({ id: gid, gradientUnits: "userSpaceOnUse" }, a), ctx.defs); [[0, 0], [.1, 1], [.9, 1], [1, 0]].forEach(function (s) { S("stop", { offset: s[0], "stop-color": "#fff", "stop-opacity": s[1] }, e); }); };
  lg(gy, { x1: 0, x2: 0, y1: y, y2: y + h }); var mk = S("mask", { id: id, maskUnits: "userSpaceOnUse", x: x, y: y, width: w, height: h }, ctx.defs); S("rect", { x: x, y: y, width: w, height: h, fill: "url(#" + gy + ")" }, mk);
  var m = S("g", { mask: "url(#" + id + ")" }, g), hg = S("g", { transform: "translate(" + r1(x + w / 2) + "," + r1(y + 340 * k) + ") scale(" + k + ")" }, m), head = K.Head(hg, who, { mode: "rig", body: false }), last = "";
  return { g: g, k: k, cx: x + w / 2, cy: y + 340 * k, set: function (H, V, blink) {
    var key = r1(H * 4) + "," + r1(V * 4) + "," + Math.round((blink || 0) * 20); if (key === last) return; last = key; var q = { c: (o.stare ? -.09 : .03) + (1.02 - (o.stare ? -.09 : .03)) * (blink || 0), sq: 0, lo: 0, brow: o.stare ? .5 : 0, fore: 1, frown: 0, smile: .05, teeth: 0, raise: 0, droop: 0, fold: 1, puff: 0, pup: 1 };
    head.set({ yaw: 0, pitch: 0, roll: 0, eyes: { rH: H, lH: H, rV: V, lV: V, tor: 0 }, R: q, L: Object.assign({}, q), jaw: 0, puck: 0, tongue: { out: 0, dev: 0 } });
  } };
}
function build(ctx) {
  var n_ = ctx.narrow, svg = ctx.svg, mv = ctx.move, P = F.people(), W = ctx.W, cur = 0, test = "side", slow = 4;
  var fw = n_ ? 430 : 640, fh = n_ ? 190 : 226, xA = 0, xB = n_ ? 470 : 816, fy = 36;
  T(svg, xA, 24, n_ ? "Man with Parkinson disease" : "Another man, with Parkinson disease", { size: 22, bold: true, fill: C.blue }); T(svg, xB, 24, "Arthur", { size: 22, bold: true, fill: C.crimd });
  var A = P && face(ctx, svg, P.a, xA, fy, fw, fh, {}), B = P && face(ctx, svg, P.him, xB, fy, fw, fh, { stare: true });
  /* position against time */
  var gx = 74, gy = fy + fh + 48, gw = n_ ? 730 : 566, gh = n_ ? 190 : 160, G = ctx.g(), plot = S("g", null, G), X, Y; T(G, 0, gy - 18, "Where the eyes point", { size: 20, bold: true });
  var axis = S("g", null, plot), tl = S("path", { fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "6 6" }, plot), la = S("path", { fill: "none", stroke: C.blue, "stroke-width": 3.5, "stroke-linejoin": "round" }, plot), lb = S("path", { fill: "none", stroke: C.crim, "stroke-width": 3.5, "stroke-linejoin": "round" }, plot), da = S("circle", { r: 6.5, fill: C.blue, stroke: C.cream, "stroke-width": 2 }, plot), db = S("circle", { r: 6.5, fill: C.crim, stroke: C.cream, "stroke-width": 2 }, plot), tags = S("g", null, plot);
  function axes() {
    var q = TEST[test], i; X = function (t) { return gx + t / q.T * gw; }; Y = function (d) { return gy + d / q.D * gh; }; while (axis.firstChild) axis.removeChild(axis.firstChild); while (tags.firstChild) tags.removeChild(tags.firstChild);
    [0, .5, 1].forEach(function (f) { S("line", { x1: gx, x2: gx + gw, y1: gy + f * gh, y2: gy + f * gh, stroke: C.hair, "stroke-width": 1 }, axis); T(axis, gx - 10, gy + f * gh + 7, q.D * f + "°", { size: 20, anchor: "end", fill: C.muted, tab: 1 }); });
    var st = q.T > 2000 ? 1000 : 400; for (i = 0; i <= q.T; i += st) T(axis, X(i), gy + gh + 28, i === q.T ? i / 1000 + " s" : String(i / 1000), { size: 20, anchor: i ? i === q.T ? "end" : "middle" : "start", fill: C.muted, tab: 1 });
    T(axis, gx + gw + 12, gy + gh + 7, test === "follow" ? "finger" : "target", { size: 20, fill: C.muted });
  }
  function line(f, t) { var q = TEST[test], d = "", s = q.T / 200; for (var i = 0; i <= t; i += s) d += (d ? "L" : "M") + r1(X(i)) + " " + r1(Y(f(i))); return d || "M" + X(0) + " " + Y(0); }
  function draw(ms) {
    var q = TEST[test], a = q.pd(ms), b = q.him(ms), H = q.axis === "h", sg = q.sg || 1, k = q.D > 20 ? .62 : 1, bow = H || !b ? 0 : 5 * Math.sin(Math.PI * clamp(b / (q.D > 20 ? 28 : 17.8), 0, 1)), bl = 0;
    if (A) A.set(H ? a : 0, H ? 0 : sg * a * k, bl); if (B) B.set(H ? b : bow, H ? 0 : sg * b * k, 0);
    tl.setAttribute("d", line(q.target, ms)); la.setAttribute("d", line(q.pd, ms)); lb.setAttribute("d", line(q.him, ms)); da.setAttribute("cx", r1(X(ms))); da.setAttribute("cy", r1(Y(a))); db.setAttribute("cx", r1(X(ms))); db.setAttribute("cy", r1(Y(b)));
  }
  var fm = F.film(mv, function (t) { draw(t * 1000); });
  function run(tk, anim) { test = tk; axes(); var q = TEST[tk], end = q.T / 1000; if (anim) fm.play(0, end, { speed: tk === "follow" ? 1 : 1 / slow }); else fm.hold(end); }
  /* how long each look takes, from the first movement to the last, read off the curves above */
  var sx = n_ ? 0 : 816, sy = n_ ? gy + gh + 74 : gy, sw = n_ ? 860 : 640, SP = ctx.g(), rows = [["to the side", "other man", .24, C.blue], ["", "Arthur", .24, C.crim], ["down", "other man", .26, C.blue], ["", "Arthur", .74, C.crim]], bx = sx + 246, bw = sw - 320, br = [];
  T(SP, sx, sy - 18, "Time until the eyes have arrived", { size: 20, bold: true });
  rows.forEach(function (r, i) { var g = S("g", { "class": "pf-g" }, SP), y = sy + i * 38 + (i > 1 ? 14 : 0), w = r[2] / .8 * bw; if (r[0]) T(g, sx, y + 20, r[0], { size: 22, bold: true }); T(g, sx + 126, y + 20, r[1], { size: 20, fill: C.muted }); var b = S("rect", { x: bx, y: y, width: 0, height: 26, fill: r[3] }, g), t = T(g, bx + w + 10, y + 21, r[2].toFixed(1) + " s", { size: 22, bold: true, fill: i === 3 ? C.crimd : C.ink, tab: 1 }); br.push({ g: g, b: b, w: w, t: t }); });
  function speeds(n, k) { br.forEach(function (b, i) { var on = i < n, q = i < n - 2 ? 1 : k; b.g.classList.toggle("off", !on); b.b.setAttribute("width", r1(b.w * (on ? q : 0))); b.t.setAttribute("opacity", q > .95 ? 1 : 0); }); }
  /* the way of the look */
  var PT = ctx.g(), pw = n_ ? 420 : 300; T(PT, sx, sy - 18, "The path of the look, seen from the front", { size: 20, bold: true });
  [["other man", C.blue, 0], ["Arthur", C.crim, 1]].forEach(function (q) { var x0 = sx + 110 + q[2] * pw, s = gh / 20, d = "", i; S("circle", { cx: x0, cy: sy, r: 6, fill: "none", stroke: C.g3, "stroke-width": 2 }, PT); S("circle", { cx: x0, cy: sy + gh, r: 6, fill: "none", stroke: C.g3, "stroke-width": 2 }, PT); for (i = 0; i <= 40; i++) { var v = (q[2] ? 17.8 : 19.5) * i / 40, hh = q[2] ? 5 * Math.sin(Math.PI * i / 40) : 0; d += (i ? "L" : "M") + r1(x0 + hh * s * 1.5) + " " + r1(sy + v * s); } S("path", { d: d, fill: "none", stroke: q[1], "stroke-width": 3.5, "stroke-linecap": "round" }, PT); T(PT, x0 + (q[2] ? 86 : 22), sy + gh * .5 + 2, q[2] ? ["around,", "not straight"] : "straight down", { size: 22, fill: q[2] ? C.crimd : C.blue, bold: true }); });
  T(PT, sx, sy + 7, "start", { size: 20, fill: C.muted }); T(PT, sx, sy + gh + 7, "target", { size: 20, fill: C.muted });
  var ans = F.choices(ctx, sx, sy + 26, n_ ? 560 : 470, ["Jump, just as they do sideways", "Glide, so slowly that you see them travel", "Not move at all"], { gap: 54 });
  var note = ctx.g(); T(note, sx, sy + 6, ["The first neurologist’s note, 22 months ago:"], { size: 20, fill: C.muted }); T(note, sx, sy + 46, "“EOMI, follows finger.”", { size: 28, italic: true, fill: C.navy }); T(note, sx, sy + 88, ["EOMI: the eye movements are intact. A slowly moving", "finger hides a slow eye. A jump shows it."], { size: 22, w: n_ ? 800 : 640 });
  var rep = ctx.controls([{ label: "Ask both men to", items: [["side", "Look to the side"], ["down", "Look down"], ["up", "Look up"], ["follow", "Follow a finger down"]], get: function () { return cur ? test : ""; }, set: function (v) { ans.hide(true); if (cur === 2 || cur < 2 && v !== "side") { SP.classList.toggle("off", false); speeds(4, 1); } run(v, true); } }, { label: "Speed", items: [[1, "Real"], [4, "4 times slower"]], get: function () { return slow; }, set: function (v) { slow = v; } }]);
  var CAP = ["Two men look at the examiner’s nose. The examiner holds up a finger to the side and says “<b>quick, look here</b>”. Watch four times slower than life.",
    "To the side both men’s eyes jump. You see where they land, and never the way there.",
    "Now the finger is below. “Quick, look down.” The other man’s eyes jump again. <b>What will Arthur’s eyes do?</b>",
    "They glide, in three pieces, and need three times as long. The rule at the bedside: <b>if you can see the eye travel, it is slow</b>.",
    "The path is odd too. His look swings around in a curve instead of dropping straight down.",
    "Following a slow finger, his curve and the other man’s look alike until he stops short, at about 70% of the way. <b>So ask for fast looks, up and down.</b>"];
  function step(n, anim) {
    cur = n; fm.stop(); ans.hide(n !== 2); if (n < 2) ans.clear(); SP.classList.toggle("off", !(n === 1 || n === 3)); PT.classList.toggle("off", n !== 4); note.classList.toggle("off", n !== 5); lb.setAttribute("opacity", 1); speeds(n === 3 ? 4 : 2, 1); if (anim && (n === 1 || n === 3)) { speeds(n === 3 ? 4 : 2, 0); mv.tween(700, function (k) { speeds(n === 3 ? 4 : 2, k); }, { delay: n === 1 ? 2200 : 3000, ease: "out" }); }
    if (n === 0) { test = "side"; axes(); fm.hold(0); } else if (n === 1) run("side", anim); else if (n === 2) { test = "down"; axes(); fm.hold(0); } else if (n === 5) run("follow", anim); else run("down", anim || false);
    rep(); ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-looks", { W: 1456, H: 506, narrow: { W: 900, H: 780 }, steps: 5, build: build, aria: "Two pairs of eyes make the same fast looks, with the position of the eyes against time below them." });
})();

/* ================================================================ 3b. park-doll: two ways to move the same eye
   The command from the cortex and the reflex from the balance organ meet in the eye nuclei of the midbrain. A break above the nuclei stops the first and spares the second.
   Head in profile, opened: outlines from the template of the anatomy kit (midsagittal), his face from the rig kit. Front on the left. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-doll"]) return; var S = F.S, T = F.T, C = F.C, B = F.body, r1 = F.r1, clamp = F.clamp, lerp = F.lerp, DEG = Math.PI / 180;
/* brain millimeters (x = back, y = down) to the units of the rig kit's profile, mirrored so that he faces left */
function mm(x, y) { return [-(x * 8.05 - 150), (y - 34) * 7.35]; }
var PT = { fef: [-4, -57], turn: [8, -30], gen: [15, 1], nuc: [27, 10], exit: [9, 17], can: [58, 47], vest: [40, 38] };
function build(ctx) {
  var n_ = ctx.narrow, svg = ctx.svg, mv = ctx.move, P = F.people(), KA = window.AnatomyKit, cur = 0, les = "none", test = "cmd", names = !!ctx.o.names, W = ctx.W, H = ctx.H;
  if (!P || !KA || !KA.midGet) { T(svg, 20, 60, "The rig kit or the anatomy kit is missing.", { size: 24 }); return { step: function () {} }; }
  var SC = n_ ? 14.6 : 15.4, HX = n_ ? 420 : 474, HY = n_ ? 262 : 272, stage = S("g", null, svg), cid = ctx.uid("c"), cp = S("clipPath", { id: cid }, ctx.defs); S("rect", { x: 0, y: 0, width: n_ ? W : 960, height: n_ ? 506 : H }, cp);
  var box = S("g", { "clip-path": "url(#" + cid + ")" }, stage);
  /* the examiner's nose: what he looks at */
  var tgX = 30, tgY = 271, ray = S("g", null, box);
  var man = window.RigKit.Man(box, P.him, { az: -90, S: SC, x: HX, y: HY + 1.62 * 100 * SC, el: 0, ht: 176, shirt: "#E3E7EB", D: 4000 }), hg = man.parts.head.g;
  Object.keys(man.parts).forEach(function (k) { if (man.parts[k].lw) man.parts[k].lw = 1.6; });
  /* the opened head: bone, fluid, brain, all inside the head of the figure so that they tilt with it */
  var ig = S("g", null, hg), get = function (k) { return KA.midGet("sag", k).map(function (p) { return p.map(function (q) { return mm(q[0], q[1]); }); }); }, D = function (ps) { return ps.map(function (p) { return F.poly(p, true); }).join(""); };
  var U = 1 / (SC * 1.09 * .012), lw = function (px) { return r1(px * U); };           /* U: units per px */
  function shape(k, fill, stroke, w) { return S("path", { d: D(get(k)), fill: fill, stroke: stroke, "stroke-width": lw(w || 1.5), "stroke-linejoin": "round" }, ig); }
  shape("inner", "#F7F5F0", C.g3, 2); shape("cer", C.g1, C.g2, 1.5); (function () { var e = shape("sul", "none", C.g2, 1.2); e.setAttribute("d", KA.midGet("sag", "sul").map(function (p) { return F.poly(p.map(function (q) { return mm(q[0], q[1]); })); }).join("")); })(); shape("cc", "#F1F3F5", C.g3, 1.2); shape("thal", C.g2, C.g3, 1.2); shape("vermis", C.g1, C.g3, 1.2); shape("tonsil", C.g1, C.g3, 1.2);
  shape("stem", "#F1F3F5", C.slate, 2); shape("tect", "#F1F3F5", C.slate, 1.6); shape("v4", "#E3EEF6", C.g3, 1);
  /* the eye in section, larger than life */
  var EX = 640, EY = 6, ER = 128, eg = S("g", null, ig); S("circle", { cx: EX, cy: EY, r: ER * 1.16, fill: P.him.skin.k2, stroke: P.him.skin.ln, "stroke-width": lw(1.5) }, eg);
  var globe = S("g", null, eg); S("circle", { cx: EX, cy: EY, r: ER, fill: "#FBFAF7", stroke: C.slate, "stroke-width": lw(2) }, globe); S("path", { d: "M" + (EX + ER * .8) + " " + (EY - ER * .6) + "Q" + (EX + ER * 1.42) + " " + EY + " " + (EX + ER * .8) + " " + (EY + ER * .6), fill: "#DCEAF3", stroke: C.slate, "stroke-width": lw(2) }, globe); S("path", { d: "M" + (EX + ER * .78) + " " + (EY - ER * .6) + "L" + (EX + ER * .84) + " " + (EY - ER * .2) + "M" + (EX + ER * .78) + " " + (EY + ER * .6) + "L" + (EX + ER * .84) + " " + (EY + ER * .2), stroke: "#4A2A1A", "stroke-width": lw(5), "stroke-linecap": "round" }, globe); S("ellipse", { cx: EX + ER * .66, cy: EY, rx: ER * .17, ry: ER * .4, fill: "#E3EEF6", stroke: C.g3, "stroke-width": lw(1.2) }, globe);
  /* the muscle that turns the eye down */
  var mus = S("path", { fill: "none", "stroke-width": lw(8), "stroke-linecap": "round", stroke: C.g3 }, eg);
  /* the two ways */
  function P_(k) { return mm(PT[k][0], PT[k][1]); }
  var g0 = P_("gen"), n0 = P_("nuc"), f0 = P_("fef"), t0 = P_("turn"), e0 = P_("exit"), v0 = P_("vest"), c0 = P_("can"), m0 = [EX - 40, EY + ER * 1.03];
  function curve(p) { var tr = [], i, j; for (i = 0; i < p.length - 1; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (j = 0; j < 14; j++) { var t = j / 14, t2 = t * t, t3 = t2 * t; tr.push([0, 1].map(function (q) { return .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); })); } } tr.push(p[p.length - 1]); return new F.Track(tr); }
  var WAY = { cmd: curve([f0, t0, g0]), last: curve([g0, n0]), nerve: curve([n0, [e0[0] - 30, e0[1] - 6], [e0[0] + 90, e0[1] + 60], [380, 150], [EX - 190, EY + ER * 1.1], m0]), vor: curve([c0, [v0[0] - 60, v0[1] + 40], v0]), mlf: curve([v0, [(v0[0] + n0[0]) / 2 - 8, (v0[1] + n0[1]) / 2], n0]) }, line = {}, hot = {};
  Object.keys(WAY).forEach(function (k) { var d = F.poly(WAY[k].p); line[k] = S("path", { d: d, fill: "none", stroke: C.g3, "stroke-width": lw(4), "stroke-linecap": "round", "stroke-linejoin": "round" }, ig); hot[k] = S("path", { d: d, fill: "none", stroke: C.blue, "stroke-width": lw(5), "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": r1(WAY[k].len) + " " + r1(WAY[k].len + 50), "stroke-dashoffset": r1(WAY[k].len) }, ig); });
  /* balance organ: three small rings beside the brainstem */
  var ear = S("g", { transform: "translate(" + r1(c0[0]) + "," + r1(c0[1]) + ")", fill: "none", "stroke-width": lw(3.4) }, ig); [[-34, -46, 44, 30, -35], [30, -34, 40, 26, 40], [-6, 6, 48, 18, 0]].forEach(function (q) { S("ellipse", { cx: q[0], cy: q[1], rx: q[2], ry: q[3], transform: "rotate(" + q[4] + " " + q[0] + " " + q[1] + ")", stroke: C.slate }, ear); });
  var node = {}; [["fef", f0, 46], ["gen", g0, 40], ["nuc", n0, 40], ["vest", v0, 36]].forEach(function (q) { node[q[0]] = S("circle", { cx: r1(q[1][0]), cy: r1(q[1][1]), r: q[2], fill: C.g2, stroke: C.slate, "stroke-width": lw(2) }, ig); });
  var mid = curve([g0, n0]).at(curve([g0, n0]).len * .36), brk = { above: [g0[0] + 4, g0[1] - 4], nucleus: n0, nerve: WAY.nerve.at(WAY.nerve.len * .52) }, cut = S("ellipse", { rx: 62, ry: 48, fill: C.crim, stroke: C.crimd, "stroke-width": lw(2), opacity: 0 }, ig), dot = S("circle", { r: lw(7), fill: C.blue, stroke: "#fff", "stroke-width": lw(2), opacity: 0 }, ig);
  /* labels and gaze in screen space */
  var L = ctx.g(), rg = S("g", null, box), base = S("path", { fill: "none", stroke: C.g3, "stroke-width": 1.5, "stroke-dasharray": "5 6" }, rg), wedge = S("path", { fill: C.sky, "fill-opacity": .2 }, rg), full = S("path", { fill: "none", stroke: C.navy, "stroke-width": 1.5 }, rg), look = S("path", { fill: "none", stroke: C.navy, "stroke-width": 3 }, rg), nose = S("g", null, box);
  S("circle", { cx: tgX, cy: tgY, r: 9, fill: "#fff", stroke: C.navy, "stroke-width": 3 }, nose); S("circle", { cx: tgX, cy: tgY, r: 2.6, fill: C.navy }, nose); T(nose, 4, tgY + 36, ["your", "nose"], { size: 20, fill: C.muted });
  var baseT = T(rg, 0, 0, "straight ahead", { size: 20, fill: C.muted, halo: true }), fullT = T(rg, 0, 0, "fully down", { size: 20, fill: C.muted, halo: true });
  var J = null, tilt = 0, down = 0, FULL = 34, TILT = 26;               /* degrees of a full look down in this drawing */
  function toScreen(p) { var m = hg.getAttribute("transform"), q = /translate\(([-\d.]+),([-\d.]+)\) scale\((-?1),1\) rotate\(([-\d.]+)\) scale\(([\d.]+)\)/.exec(m); if (!q) return p; var s = +q[5], a = +q[4] * DEG, x = p[0] * s, y = (p[1] - 60) * s, X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [+q[1] + X * +q[3], +q[2] + Y]; }
  var LN = [];
  function place(tl, dn) {                                   /* tl: head tipped back, degrees; dn: eye down in the head, degrees, or a function of the eye's place on the screen */
    if (typeof turnA !== "undefined" && turnA) turnA.classList.toggle("off", tl < 6);
    J = man.set(B.posed({ root: [0, 93, 0], tr: [0, 1 - tl * .06, 0], up: 4, neck: [0, -tl, 0] })); hg.appendChild(ig); var c = toScreen([EX, EY]); if (typeof dn === "function") dn = dn(c); tilt = tl; down = dn;
    globe.setAttribute("transform", "rotate(" + r1(dn) + " " + EX + " " + EY + ")"); mus.setAttribute("d", "M" + r1(EX - 235) + " " + r1(EY + 60) + "Q" + r1(EX - 90) + " " + r1(EY + ER * 1.25) + " " + r1(EX + ER * .62 * Math.cos((62 + dn * .9) * DEG) + 6) + " " + r1(EY + ER * 1.01 * Math.sin((62 + dn * .9) * DEG) + 8));
    var a0 = -tl * DEG, e = function (g, r) { var a = g * DEG + a0; return [c[0] - Math.cos(a) * r, c[1] + Math.sin(a) * r]; }, l1 = n_ ? 176 : 196, b1 = e(0, l1), f1 = e(FULL, l1), lo = clamp(dn, 0, FULL), w1 = e(0, l1 * .68), w2 = e(lo, l1 * .68), d0 = 44;
    base.setAttribute("d", "M" + r1(e(0, d0)[0]) + " " + r1(e(0, d0)[1]) + "L" + r1(b1[0]) + " " + r1(b1[1])); full.setAttribute("d", "M" + r1(e(FULL, d0)[0]) + " " + r1(e(FULL, d0)[1]) + "L" + r1(f1[0]) + " " + r1(f1[1])); wedge.setAttribute("d", "M" + r1(c[0]) + " " + r1(c[1]) + "L" + r1(w1[0]) + " " + r1(w1[1]) + "A" + r1(l1 * .68) + " " + r1(l1 * .68) + " 0 0 0 " + r1(w2[0]) + " " + r1(w2[1]) + "Z");
    var on = test === "tilt" && Math.abs(tl + Math.atan2(tgY - c[1], c[0] - tgX) / DEG - dn) < 1.5, g1 = on ? [tgX + 12, tgY - 1] : e(dn, l1 + (test === "tilt" ? 60 : 24)); look.setAttribute("d", "M" + r1(e(dn, 30)[0]) + " " + r1(e(dn, 30)[1]) + "L" + r1(g1[0]) + " " + r1(g1[1]));
    baseT.setAttribute("x", r1(Math.max(4, b1[0] - 64))); baseT.setAttribute("y", r1(b1[1] - (tl < 4 ? 22 : 12))); fullT.setAttribute("x", r1(Math.max(4, f1[0] - 60))); fullT.setAttribute("y", r1(f1[1] + 24)); fullT.setAttribute("opacity", tl > 8 && on ? 0 : 1); full.setAttribute("opacity", tl > 8 && on ? 0 : 1);
    LN.forEach(function (l) { var q = toScreen(l.p), dx = l.x - q[0], dy = l.y - q[1], h = Math.hypot(dx, dy) || 1; l.e.setAttribute("x1", r1(q[0] + dx / h * l.r)); l.e.setAttribute("y1", r1(q[1] + dy / h * l.r)); });
    return c;
  }
  /* what each break lets through: share of a full look down */
  var OUT = { none: { cmd: 1, tilt: 1 }, above: { cmd: .7, tilt: 1 }, nucleus: { cmd: .25, tilt: .25 }, nerve: { cmd: .25, tilt: .25 } };
  function clearWays() { Object.keys(hot).forEach(function (k) { hot[k].setAttribute("stroke-dashoffset", r1(WAY[k].len)); }); dot.setAttribute("opacity", 0); Object.keys(node).forEach(function (k) { node[k].setAttribute("fill", C.g2); }); mus.setAttribute("stroke", C.g3); }
  function fill(k, f) { hot[k].setAttribute("stroke-dashoffset", r1(WAY[k].len * (1 - f))); }
  /* one run: signal, then movement. t in seconds */
  function frame(t) {
    var c = test === "cmd", o = OUT[les][test], seq = c ? ["cmd", "last", "nerve"] : ["vor", "mlf", "nerve"], stop = les === "above" ? (c ? 1 : 9) : les === "nucleus" ? 2 : les === "nerve" ? 2 : 9, tot = 0, sp = 700, lens = seq.map(function (k) { return WAY[k].len; }), s = Math.max(0, t - .35) * sp * 1.15, slow = c && les === "above"; clearWays();
    ear.setAttribute("stroke", ""); node[c ? "fef" : "vest"].setAttribute("fill", t > (c ? .2 : .75) ? C.blue : C.g2); var reach = 0, lastP = null;
    seq.forEach(function (k, i) { var end = i < stop ? 1 : i === stop && les === "nerve" ? .5 : i === stop && les === "nucleus" ? 0 : i === stop ? 0 : 0, u = clamp((s - tot) / lens[i], 0, 1); tot += lens[i]; if (end <= 0 && !(slow && t > 1.6)) return; if (slow && i >= 1) u *= t > 1.2 ? 1 : 0; var q = Math.min(u, slow ? 1 : end); if (q > 0) { fill(k, q); lastP = WAY[k].at(WAY[k].len * q); reach = i + q; } if (slow && i >= 1) hot[k].setAttribute("stroke-width", lw(2.4)); else hot[k].setAttribute("stroke-width", lw(5)); });
    if (reach > 1) node[c ? "gen" : "nuc"].setAttribute("fill", C.blue); if (reach > 2) node.nuc.setAttribute("fill", C.blue); if (reach > 2.95) mus.setAttribute("stroke", C.blue); if (lastP && reach < 2.97) { dot.setAttribute("cx", r1(lastP[0])); dot.setAttribute("cy", r1(lastP[1])); dot.setAttribute("opacity", 1); }
    var t1 = 1.5, m = c ? F.mj((t - t1) / (les === "above" ? 1.9 : les === "none" ? .32 : .9)) : F.mj((t - .5) / 2.2); if (c) place(0, FULL * o * m); else place(TILT * m, function (q) { return Math.min(TILT * m + Math.atan2(tgY - q[1], q[0] - tgX) / DEG, FULL * o); });
    bars(c ? { cmd: o * m } : { tilt: Math.min(m, o) });
  }
  var fm = F.film(mv, frame);
  /* right panel: the two tests, how far the eye goes */
  var RX = n_ ? 0 : 986, RY = n_ ? 560 : 40, RW = n_ ? 860 : 470, R = ctx.g(), bar = {}, val = { cmd: null, tilt: null };
  T(R, RX, RY - 14, "How far down does the eye go?", { size: 22, bold: true, fill: C.navy });
  [["cmd", "“Look down.”", 0], ["tilt", "Head tipped back, eyes held on the nose", 1]].forEach(function (q) { var x = n_ ? RX + q[2] * 450 : RX, y = n_ ? RY + 26 : RY + 24 + q[2] * 96, w = n_ ? 370 : RW - 60; T(R, x, y, q[1], { size: 20, w: n_ ? 400 : null }); y += 14 + (n_ && q[2] ? 0 : 0); S("rect", { x: x, y: y, width: w, height: 24, fill: "none", stroke: C.g3, "stroke-width": 1.5 }, R); var b = S("rect", { x: x, y: y, width: 0, height: 24, fill: C.blue }, R), t = T(R, x + w + 8, y + 19, "", { size: 20, bold: true, tab: 1 }), mk = S("path", { d: "M" + r1(x + w * (q[0] === "cmd" ? .7 : 1)) + " " + (y - 5) + "v34", stroke: C.crim, "stroke-width": 3, opacity: 0 }, R), mt = T(R, x + w * (q[0] === "cmd" ? .7 : 1), y + 50, "Arthur", { size: 20, bold: true, fill: C.crimd, anchor: q[0] === "cmd" ? "middle" : "end" }); mt.setAttribute("opacity", 0); var hw = T(R, x + w * .25 + 10, y + 19, "hardly", { size: 20, bold: true }); hw.setAttribute("opacity", 0); bar[q[0]] = { b: b, t: t, w: w, mk: mk, mt: mt, h: hw }; });
  function bars(v) { ["cmd", "tilt"].forEach(function (k) { if (v && v[k] != null) val[k] = v[k]; var q = val[k]; bar[k].b.setAttribute("width", r1(bar[k].w * (q || 0))); F.setText(bar[k].t, q == null || q < .02 ? "" : (les === "nerve" || les === "nucleus") ? "" : Math.round(q * 100) + "%"); bar[k].h.setAttribute("opacity", q != null && q > .24 && (les === "nerve" || les === "nucleus") ? 1 : 0); }); }
  function marks(on) { ["cmd", "tilt"].forEach(function (k) { bar[k].mk.setAttribute("opacity", on ? 1 : 0); bar[k].mt.setAttribute("opacity", on ? 1 : 0); }); }
  var ans = F.choices(ctx, RX, RY + (n_ ? 128 : 256), n_ ? 560 : 440, ["In the nerve to the eye muscle", "In the nucleus, where the nerve begins", "Above the nucleus"], { gap: 50, size: 21, pick: function (i) { if (i < 0) { cutAt("none"); rep(); return; } setLes(["nerve", "nucleus", "above"][i], true); } });
  function cutAt(k) { les = k; var on = k !== "none", p = brk[k]; cut.setAttribute("opacity", on ? 1 : 0); if (on) { cut.setAttribute("cx", r1(p[0])); cut.setAttribute("cy", r1(p[1])); } }
  function setLes(k, both) { cutAt(k); val = { cmd: null, tilt: null }; test = "cmd"; rep(); fm.play(0, 4.2, { done: function () { if (both) { test = "tilt"; rep(); fm.play(0, 4.2); } } }); }
  function run(tk) { test = tk; fm.play(0, 4.2); rep(); }
  var rep = ctx.controls([{ label: "Do it", items: [["cmd", "“Look down”"], ["tilt", "Tip the head back"]], get: function () { return cur ? test : ""; }, set: run }, { label: "Break", items: [["none", "None"], ["nerve", "Nerve"], ["nucleus", "Nucleus"], ["above", "Above the nucleus"]], get: function () { return cur >= 1 ? les : ""; }, set: function (v) { cutAt(v); val = { cmd: null, tilt: null }; run(test); } }]);
  /* names of the places; positions follow the upright head */
  var LB = {}; (n_ ? [["fef", "Cortex: “look down”", f0, HX + 30, 26, "start"], ["gen", "Generator of fast up and down looks", g0, W - 4, 156, "end"], ["nuc", "Eye nuclei (third and fourth nerve)", n0, W - 4, 236, "end"], ["vest", "Balance organ and its nucleus", c0, W - 4, 420, "end"]] : [["fef", "Cortex", f0, 792, 40, "start", "gives the order"], ["gen", "Generator", g0, 792, 150, "start", ["of fast looks", "up and down"]], ["nuc", "Eye nuclei", n0, 792, 270, "start", ["third and", "fourth nerve"]], ["vest", "Balance organ", c0, 792, 390, "start", ["feels the head", "tip back"]]]).forEach(function (q) { LB[q[0]] = ctx.g(L); var x2 = q[3] + (q[5] === "end" ? -F.textW(q[1], 20, true) - 8 : -8), y2 = q[4] - 7; LN.push({ p: q[2], x: x2, y: y2, r: q[0] === "vest" ? 12 : 9, e: S("line", { x2: x2, y2: y2, stroke: C.muted, "stroke-width": 1.5 }, LB[q[0]]) }); T(LB[q[0]], q[3], q[4], q[1], { size: n_ ? 20 : 22, bold: true, fill: C.navy, anchor: q[5], halo: true }); if (q[6]) T(LB[q[0]], q[3], q[4] + 25, q[6], { size: 20, fill: C.muted, halo: true }); });
  place(0, 0); for (var tl_ = 18; tl_ < 34; tl_ += .5) { place(tl_, 0); var c_ = toScreen([EX, EY]); if (tl_ + Math.atan2(tgY - c_[1], c_[0] - tgX) / DEG >= FULL) { TILT = tl_; break; } } place(0, 0);
  var turnA = ctx.g(box), ta = toScreen([-40, 700]), R0 = n_ ? 352 : 372; (function () { var a1 = -104 * DEG, a2 = -82 * DEG, x1 = ta[0] + Math.cos(a1) * R0, y1 = ta[1] + Math.sin(a1) * R0, x2 = ta[0] + Math.cos(a2) * R0, y2 = ta[1] + Math.sin(a2) * R0; S("path", { d: "M" + r1(x1) + " " + r1(y1) + "A" + R0 + " " + R0 + " 0 0 1 " + r1(x2) + " " + r1(y2), fill: "none", stroke: C.navy, "stroke-width": 2 }, turnA); S("path", { d: "M" + r1(x2 + 4) + " " + r1(y2 + 1) + "l-12 -7l1 12z", fill: C.navy }, turnA); T(turnA, x1 - 10, y1 + 8, "tipped back", { size: 20, fill: C.navy, anchor: "end" }); })(); turnA.classList.add("off");
  var CAP = ["On command Arthur’s eyes stop at 70% of the way down. Is the nerve broken, its nucleus, or something above the nucleus? One eye can be moved in two ways, and that gives the answer.",
    "First way, the <b>order</b>. The cortex calls a small generator in the midbrain, the generator fires the eye nuclei, and their nerves pull the eye down. A healthy eye jumps.",
    "Second way, the <b>reflex</b>. Tip the head back while he looks at your nose: the balance organ feels it and drives the same nuclei. The eye ends fully down in its socket, although the look never left your nose.",
    "Now Arthur (red marks): 70% on command, 100% when the head is tipped. <b>Where is the break?</b> Choose, and see whether both marks are reached.",
    "Break the nerve or the nucleus and both ways fail, because both end there. Only a break <b>above the nucleus</b> spares the reflex. That fits Arthur." + (names ? " “Supranuclear” means just this." : "")];
  function step(n, anim) {
    cur = n; fm.stop(); mv.clear(); ans.hide(n !== 3 && n !== 4); if (n < 3) ans.clear(); ans.show(n === 4 ? 2 : null); marks(n >= 3); val = { cmd: null, tilt: null }; bars(); cutAt(n === 4 ? "above" : "none"); clearWays();
    LB.fef.classList.toggle("off", n < 1); LB.gen.classList.toggle("off", n < 1); LB.nuc.classList.toggle("off", n < 1); LB.vest.classList.toggle("off", n < 2); L.classList.toggle("dim", false);
    if (n === 0) { test = "cmd"; place(0, 0); } else if (n === 1) { test = "cmd"; if (anim) fm.play(0, 4); else fm.hold(4.2); } else if (n === 2) { val.cmd = 1; test = "tilt"; if (anim) fm.play(0, 4.2); else fm.hold(4.2); } else if (n === 3) { test = "cmd"; place(0, 0); } else { val.cmd = .7; test = "tilt"; if (anim) { val.cmd = null; test = "cmd"; fm.play(0, 4, { done: function () { test = "tilt"; rep(); fm.play(0, 4.2); } }); } else fm.hold(4.2); }
    rep(); ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-doll", { W: 1456, H: 506, narrow: { W: 900, H: 790 }, steps: 4, build: build, aria: "A head from the side, opened to show the brain, with two routes that can move the eye downward." });
})();

/* ================================================================ 5. park-ruler: the room measures the midbrain and the pons on his real midline slice
   Pictures and outlines: site/cases/park/img (manifest_mr.json), 1600 px at 0.0425 mm a pixel. Published means: Oba 2005 (21, 25, 23 and 31 people). Front on the left. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-ruler"]) return; var S = F.S, T = F.T, C = F.C, r1 = F.r1, clamp = F.clamp;
var HIM = { mid: [[541,471],[541,475],[547,482],[567,496],[592,518],[618,548],[647,576],[667,616],[715,662],[868,596],[880,589],[892,576],[892,572],[878,548],[859,529],[816,508],[791,504],[772,494],[748,500],[699,502],[673,492],[642,487],[621,475],[586,463],[567,464],[553,460],[541,471]], pons: [[536,784],[534,798],[540,833],[536,864],[546,887],[557,932],[577,979],[582,1002],[583,1028],[591,1043],[605,1059],[610,1071],[607,1104],[632,1129],[641,1153],[652,1162],[676,1172],[687,1188],[695,1207],[732,1233],[762,1244],[793,1269],[835,1276],[1104,1157],[1119,1144],[1120,1134],[1106,1101],[1096,1066],[1094,1045],[1067,967],[1061,929],[1028,849],[1021,805],[1004,767],[1003,741],[972,673],[955,654],[920,597],[906,583],[896,583],[734,656],[720,667],[704,687],[671,684],[569,730],[553,746],[536,784]], up: [[690,676],[981,545]], inf: [843,1274] },
  MAN = { mid: [[519,449],[521,456],[531,466],[572,496],[591,514],[604,539],[632,562],[636,574],[637,593],[649,619],[678,646],[693,668],[706,680],[913,591],[927,576],[916,532],[908,519],[838,451],[811,438],[781,414],[722,411],[696,415],[666,409],[626,415],[586,416],[569,420],[551,431],[534,433],[519,449]], pons: [[517,807],[526,840],[520,873],[532,899],[543,936],[565,981],[570,1000],[575,1038],[600,1073],[602,1085],[598,1111],[624,1134],[631,1153],[642,1166],[671,1181],[680,1195],[685,1209],[698,1224],[729,1243],[760,1254],[784,1275],[793,1279],[826,1283],[842,1278],[1108,1162],[1125,1146],[1125,1139],[1110,1099],[1099,1040],[1073,967],[1066,932],[1033,852],[1028,814],[1012,767],[1010,741],[997,711],[989,675],[960,631],[948,600],[934,585],[925,585],[732,670],[714,685],[706,699],[699,706],[675,698],[668,699],[548,751],[532,767],[522,788],[517,807]], up: [[682,692],[1026,541]], inf: [838,1280] };
var MM = .0425, X0 = 385, Y0 = 395, CUT = 920;                     /* the part of the picture that is shown, in its own pixels */
function area(p) { var s = 0, n = p.length; for (var i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
function len(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += Math.hypot(a[0] - b[0], a[1] - b[1]); } return s; }
function build(ctx) {
  var svg = ctx.svg, mv = ctx.move, names = !!ctx.o.names, Q = 524, k = Q / CUT, cur = 0, XB = 916, XM = 572;
  function scan(x, file, o) {                                     /* one square picture; at() maps picture pixels to the drawing */
    var g = ctx.g(), id = ctx.clip("M" + x + " 0h" + Q + "v" + Q + "h-" + Q + "z"), z = S("g", { "clip-path": id }, g); S("rect", { x: x, y: 0, width: Q, height: Q, fill: "#000" }, z);
    if (o && o.all) F.pic(z, "img/" + file, x, 0, Q, Q); else F.pic(z, "img/" + file, x - X0 * k, -Y0 * k, 1600 * k, 1600 * k); return { g: g, z: z, at: function (p) { return [x + (p[0] - X0) * k, (p[1] - Y0) * k]; } };
  }
  var A = scan(0, "mri_sagzoom_t1.webp"), O = scan(XB, "mri_sag_t1.webp", { all: 1 }), B = scan(XB, "normal_sagzoom_t1.webp");
  /* where the enlarged part lies in the whole slice */
  var q0 = Q / 1600, bx = XB + 721 * q0, by = 855 * q0, bs = 319 * q0; S("rect", { x: bx, y: by, width: bs, height: bs, fill: "none", stroke: "#fff", "stroke-width": 2.5 }, O.z); var ZL = S("path", { "class": "pf-g", d: "M" + r1(bx) + " " + r1(by) + "L" + Q + " 0M" + r1(bx) + " " + r1(by + bs) + "L" + Q + " " + Q, stroke: C.g3, "stroke-width": 1.5, fill: "none" }, O.g);
  T(O.z, XB + 16, Q - 16, "front", { size: 20, fill: "#fff" }); T(A.z, 16, Q - 16, "front", { size: 20, fill: "#fff" });
  var bar = 10 / MM * k; S("path", { d: "M" + r1(Q - 18 - bar) + " " + (Q - 20) + "v-10m0 5h" + r1(bar) + "m0 -5v10", stroke: "#fff", "stroke-width": 2, fill: "none" }, A.z); T(A.z, Q - 18 - bar / 2, Q - 34, "10 mm", { size: 20, fill: "#fff", anchor: "middle" });
  function outline(s, p, col, w) { var q = p.map(s.at), d = F.spline(q, true), L = len(q) * 1.03, e = S("path", { d: d, fill: col, "fill-opacity": 0, stroke: col, "stroke-width": w || 3, "stroke-linejoin": "round", "stroke-dasharray": r1(L) + " " + r1(L), "stroke-dashoffset": r1(L) }, s.z); return { e: e, L: L, show: function (t) { e.setAttribute("stroke-dashoffset", r1(L * (1 - t))); e.setAttribute("stroke-opacity", t > 0 ? 1 : 0); e.setAttribute("fill-opacity", t >= 1 ? .22 : 0); } }; }
  function borders(s, o, g) { var a = s.at(o.up[0]), b = s.at(o.up[1]), c = s.at(o.inf), dx = b[0] - a[0], dy = b[1] - a[1]; S("path", { d: "M" + r1(a[0] - dx * .55) + " " + r1(a[1] - dy * .55) + "L" + r1(b[0] + dx * .45) + " " + r1(b[1] + dy * .45) + "M" + r1(c[0] - dx * .75) + " " + r1(c[1] - dy * .75) + "L" + r1(c[0] + dx * 1.35) + " " + r1(c[1] + dy * 1.35), stroke: "#fff", "stroke-width": 2, "stroke-dasharray": "9 7", fill: "none" }, g); }
  var LA = S("g", { "class": "pf-g" }, A.z), LB = S("g", { "class": "pf-g" }, B.z); borders(A, HIM, LA); borders(B, MAN, LB);
  var pA = outline(A, HIM.pons, "#FFFFFF", 2.5), mA = outline(A, HIM.mid, "#E0474D", 3.5), pB = outline(B, MAN.pons, "#FFFFFF", 2.5), mB = outline(B, MAN.mid, "#8CC4E8", 3.5);
  /* the upper edge, once more, thick */
  function edge(s, p, a, b, col) { var q = p.slice(a, b).map(s.at); return S("path", { d: F.spline(q), fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "class": "pf-g off" }, s.z); }
  var eA = edge(A, HIM.mid, 14, 27, "#E0474D"), eB = edge(B, MAN.mid, 13, 29, "#8CC4E8");
  /* names beside the picture */
  var NM = ctx.g(); [["Midbrain", 58, [742, 556], 0, 0], ["Pons", 250, [800, 960], 0, 0]].forEach(function (n) { var p = A.at([n[2][0] + n[3], n[2][1] + n[4]]), y = n[1] - 7; S("line", { x1: r1(p[0]), y1: r1(p[1]), x2: Q, y2: r1(p[1] + (y - p[1]) * (Q - p[0]) / (XM - 10 - p[0])), stroke: "#fff", "stroke-width": 1.8 }, NM); S("line", { x1: Q, y1: r1(p[1] + (y - p[1]) * (Q - p[0]) / (XM - 10 - p[0])), x2: XM - 10, y2: y, stroke: C.muted, "stroke-width": 1.5 }, NM); T(NM, XM, n[1], n[0], { size: 24, bold: true, fill: C.navy }); });
  /* the room's own outline */
  var pen = null, pts = [], mine = { mid: null, pons: null }, on = "mid", tr = { mid: S("path", { fill: "#fff", "fill-opacity": .12, stroke: "#fff", "stroke-width": 2.5, "stroke-linejoin": "round" }, A.z), pons: S("path", { fill: "#fff", "fill-opacity": .08, stroke: "#fff", "stroke-width": 2.5, "stroke-dasharray": "3 5", "stroke-linejoin": "round" }, A.z) };
  var pad = S("rect", { x: 0, y: 0, width: Q, height: Q, fill: "#fff", "fill-opacity": 0, style: "cursor:crosshair" }, A.g);
  F.drag(svg, pad, function (x, y, ph) { if (cur < 2) return; x = clamp(x, 0, Q); y = clamp(y, 0, Q); if (ph === "start") { pts = [[x, y]]; pen = on; mine[on] = null; } else if (pen) { var l = pts[pts.length - 1]; if (Math.hypot(x - l[0], y - l[1]) > 3) pts.push([x, y]); } if (!pen) return; tr[pen].setAttribute("d", pts.length > 1 ? F.poly(pts, ph === "end") : ""); if (ph === "end") { if (pts.length > 6) mine[pen] = area(pts) * Math.pow(MM / k, 2); else tr[pen].setAttribute("d", ""); pen = null; table(); ctl(); } });
  /* numbers */
  var TB = ctx.g(), cx = [XM, XM + 190, XM + 312], ty = 336, cells = {}, head = [T(TB, cx[1], ty - 34, "Arthur", { size: 20, bold: true, fill: C.crimd, anchor: "end" }), T(TB, cx[2], ty - 34, "healthy", { size: 20, bold: true, fill: C.blue, anchor: "end" })];
  S("path", { d: "M" + XM + " " + (ty - 22) + "h312", stroke: C.navy, "stroke-width": 3 }, TB); [["mid", "Midbrain"], ["pons", "Pons"], ["ratio", "Ratio"]].forEach(function (r, i) { var y = ty + 14 + i * 48; T(TB, cx[0], y, r[1], { size: 22 }); if (i) S("path", { d: "M" + XM + " " + (y - 32) + "h312", stroke: C.hair, "stroke-width": 1.5 }, TB); cells[r[0]] = [T(TB, cx[1], y, "", { size: 24, bold: true, anchor: "end", fill: C.crimd, tab: 1 }), T(TB, cx[2], y, "", { size: 24, bold: true, anchor: "end", fill: C.blue, tab: 1 })]; }); S("path", { d: "M" + XM + " " + (ty + 126) + "h312", stroke: C.navy, "stroke-width": 3 }, TB); T(TB, XM, ty + 156, "Areas in mm²", { size: 20, fill: C.muted });
  var you = T(ctx.g(), XM, 196, "", { size: 22, fill: C.ink });
  function table() {
    var s = cur >= 3 ? { mid: 62, pons: 490, ratio: "0.13" } : { mid: mine.mid ? Math.round(mine.mid) : "?", pons: mine.pons ? Math.round(mine.pons) : "?", ratio: mine.mid && mine.pons ? (mine.mid / mine.pons).toFixed(2) : "?" }, h = { mid: 119, pons: 507, ratio: "0.23" };
    ["mid", "pons", "ratio"].forEach(function (r) { cells[r][0].textContent = s[r]; cells[r][1].textContent = cur >= 4 ? h[r] : ""; }); head[1].setAttribute("opacity", cur >= 4 ? 1 : 0); F.setText(you, cur === 3 && mine.mid ? ["Your outline: " + Math.round(mine.mid) + " mm²"] : [""]);
  }
  /* published means */
  var SC = ctx.g(), ax = function (v) { return XB + 238 + v / 130 * 244; }, ROW = [["Healthy people", 117.7, 31, C.slate], ["Parkinson disease", 103, 23, C.slate], ["Multiple system atrophy", 97.2, 25, C.slate], [names ? ["Progressive", "supranuclear palsy"] : "Look-alike C", 56, 21, C.slate], [["Arthur,", "22 months ago"], 66, 0, C.crim], ["Arthur, now", 62, 0, C.crim]];
  T(SC, XB, 26, "Area of the midbrain on this slice, mm²", { size: 22, bold: true, fill: C.navy }); [0, 40, 80, 120].forEach(function (v) { S("line", { x1: ax(v), x2: ax(v), y1: 48, y2: 494, stroke: v ? C.hair : C.navy, "stroke-width": v ? 1 : 2 }, SC); T(SC, ax(v), 520, v, { size: 20, fill: C.muted, anchor: "middle", tab: 1 }); });
  var dots = ROW.map(function (r, i) { var y = 86 + i * 74, g = S("g", { "class": "pf-g" }, SC), two = Array.isArray(r[0]); T(g, XB, y + (two ? -5 : r[2] ? -5 : 8), r[0], { size: 20, bold: !r[2], fill: r[2] ? C.ink : C.crimd, lh: 24 }); if (r[2]) T(g, XB, y + (two ? 43 : 19), r[2] + " people", { size: 20, fill: C.muted }); S("line", { x1: ax(0), x2: ax(r[1]), y1: y, y2: y, stroke: r[3], "stroke-width": 2 }, g); S("circle", { cx: ax(r[1]), cy: y, r: 9, fill: r[3] }, g); T(g, ax(r[1]) + 16, y + 8, r[1] === 103 ? "103" : r[1] === 56 ? "56" : r[1], { size: 22, bold: true, fill: r[2] ? C.ink : C.crimd, tab: 1, halo: true }); return g; });
  var ctl = ctx.controls([{ label: "Draw around the", items: [["mid", "Midbrain"], ["pons", "Pons"]], get: function () { return cur >= 2 ? on : ""; }, off: function () { return cur < 2; }, set: function (v) { on = v; } }, { label: "", items: [["x", "Clear"]], off: function () { return !(mine.mid || mine.pons); }, set: function () { mine = { mid: null, pons: null }; tr.mid.setAttribute("d", ""); tr.pons.setAttribute("d", ""); table(); } }]);
  var CAP = ["Arthur’s MRI, cut down the middle, with the front of the head on the left. The box is enlarged. The brainstem has a short stalk at its top, the midbrain, and a round belly below it, the pons. <b>Point to both.</b>",
    "The pons is the egg. The midbrain sits above it. Two parallel lines are the borders: one from the notch above the pons to the back edge of the midbrain, one through the notch below the pons.",
    "In healthy people the midbrain measures about 118 mm² on this slice" + (names ? "[@Oba2005]" : "") + ". <b>Draw around Arthur’s with the mouse, or write down a guess.</b>",
    "The neuroradiologist’s outline: midbrain 62 mm², pons 490 mm². The midbrain is about an eighth of the pons.",
    "On the right, a healthy man of his age. The pons is the same. Now follow the upper edge of the midbrain: a hill in the healthy man, a hollow in Arthur.",
    "Averages of 100 people" + (names ? "[@Oba2005]" : "") + ". In Parkinson disease the midbrain nearly keeps its size. Arthur’s was already small 22 months ago. <b>Nobody had put a ruler on it.</b>"];
  function step(n, anim) {
    cur = n; O.g.classList.toggle("off", n > 3); B.g.classList.toggle("off", n !== 4); SC.classList.toggle("off", n < 5); NM.classList.toggle("off", n < 1); ZL.classList.toggle("off", n > 0); LA.classList.toggle("off", n < 1 || n > 3); LB.classList.toggle("off", true); TB.classList.toggle("off", n < 2); pad.style.pointerEvents = n >= 2 ? "" : "none";
    var show = n < 3; tr.mid.setAttribute("opacity", show ? 1 : .0); tr.pons.setAttribute("opacity", show ? 1 : 0); pA.show(n >= 3 ? 1 : 0); mA.show(n >= 3 ? 1 : 0); pB.show(n >= 4 ? 1 : 0); mB.show(n >= 4 ? 1 : 0); eA.classList.toggle("off", n !== 4); eB.classList.toggle("off", n !== 4);
    if (anim && n === 3) { mA.show(0); pA.show(0); mv.tween(1100, function (t) { mA.show(t); }); mv.tween(1300, function (t) { pA.show(t); }, { delay: 900 }); } if (anim && n === 4) { mB.show(0); pB.show(0); eA.classList.add("off"); eB.classList.add("off"); mv.tween(900, function (t) { mB.show(t); }, { delay: 400 }); mv.tween(1000, function (t) { pB.show(t); }, { delay: 900 }); mv.after(2300, function () { eA.classList.remove("off"); eB.classList.remove("off"); }); }
    dots.forEach(function (d, i) { d.classList.toggle("off", false); }); if (anim && n === 5) { dots.forEach(function (d) { d.classList.add("off"); }); dots.forEach(function (d, i) { mv.after(200 + i * 260 + (i > 3 ? 500 : 0), function () { d.classList.remove("off"); }); }); }
    table(); ctl(); ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-ruler", { W: 1456, H: 526, steps: 5, build: build, aria: "The middle slice of an MRI of the head with the midbrain and the pons to be outlined, and a table of areas." });
})();

/* ================================================================ 6. park-signs: hand, eye and trunk in four look-alikes and in Arthur
   Rows: 15 s of finger taps (opening in cm), one fast look down (degrees), one pull from behind. The shapes are drawn from the sources named in the captions, they are not recordings. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-signs"]) return; var S = F.S, T = F.T, C = F.C, B = F.body, r1 = F.r1, clamp = F.clamp, lerp = F.lerp, ramp = F.ramp, bump = F.bump;
var MEN = [
  { k: "pd", who: "a", name: ["Parkinson", "disease"], hand: "wide, then fades", eye: "jumps", trunk: "steps, saves himself" },
  { k: "msa", who: "c", name: ["Multiple system", "atrophy"], hand: "fades faster", eye: "jumps, lands short", trunk: "unsteady by year 3" },
  { k: "cbs", who: "a", name: ["Corticobasal", "syndrome"], hand: "one clumsy hand", eye: "late, then jumps", trunk: "unsteady by year 3" },
  { k: "nph", who: "c", name: ["Normal pressure", "hydrocephalus"], hand: "slow in about half", eye: "jumps", trunk: "late, tiny steps" },
  { k: "him", who: "him", name: ["Arthur", ""], hand: "small, never fades", eye: "glides, stops short", trunk: "no step: a plank" }];
/* ---- 15 seconds of taps: opening in cm at time s */
function noise(i, q) { var x = Math.sin(i * 12.9898 + q * 78.233) * 43758.5453; return x - Math.floor(x); }
function taps(k) {
  var out = [], t = 0, i = 0, P = { pd: [8.2, 3.9, 3.9, 3.2, .06], msa: [7.6, 1.9, 3.7, 2.7, .1], cbs: [3.6, 3, 1.9, 1.7, .55], nph: [6.6, 6.2, 2.2, 2.1, .1], him: [2.5, 2.5, 4, 4, .05] }[k];
  while (t < 15) { var u = t / 15, a = lerp(P[0], P[1], k === "msa" ? 1 - Math.pow(1 - u, 1.7) : u) * (1 + P[4] * 1.6 * (noise(i, 1) - .5)), f = lerp(P[2], P[3], u) * (1 + P[4] * (noise(i, 2) - .5)), d = 1 / f; out.push([t, 0], [t + d * .5, Math.max(.2, a)]); t += d; i++; if (k === "pd" && (i === 21 || i === 38) || k === "msa" && i === 30 || k === "cbs" && (i === 7 || i === 15 || i === 21)) { out.push([t, 0]); t += k === "cbs" ? 1 : .6; } }
  out.push([15, 0]); return out;
}
/* ---- one look down: degrees at t ms */
function jumps(l) { return function (t) { return l.reduce(function (y, j) { return y + j[1] * F.mj((t - j[0]) / (1875 * j[1] / j[2])); }, 0); }; }
var LOOK = { pd: jumps([[300, 16.8, 390], [520, 2.6, 150]]), msa: jumps([[310, 13.6, 360], [540, 3.8, 200], [760, 1.8, 120]]), cbs: jumps([[640, 17.4, 390], [860, 2, 150]]), nph: jumps([[300, 18.4, 400], [520, 1.2, 100]]), him: jumps([[340, 10.2, 84], [740, 2.6, 56], [990, 1.2, 40]]) };
/* ---- the pull, for the two men the other figure does not have: hurried steps that come too late */
var EX = { msa: { w: 10, fall: 11, s: [["R", .52, .28, -10, -15, 0, 3], ["L", .96, .3, 10, -26, 0, 3], ["R", 1.42, .3, -10, -36, 0, 3]] }, cbs: { w: 9, fall: 10, s: [["L", .5, .3, 9, -16, 0, 3], ["R", 1, .32, -9, -28, 0, 3]] } };
function pose(k, t) {
  if (!EX[k]) return F.pull.at(k, t); var e = EX[k], a = t - F.pull.T0, f = F.pull.feet(e.s, { R: [-e.w, -2, 0], L: [e.w, -2, 0] }, a), z = (f.R.z + f.L.z) / 2, fl = e.fall * ramp(a, .7, 1.1), le = 3 - 9 * bump(a, .02, .3, .5, .7) - fl, zz = z - 9 * bump(a, .02, .34, .6, .7) - fl * .55, up = .6 * bump(a, .3, .4, .8, .7);
  return { p: B.posed({ root: [0, 90.6 - .9 * Math.abs(f.R.z - f.L.z) / 12, zz], pel: [0, le * .4, 0], tr: [0, le, 0], up: 5, neck: [0, le * .3 + 4, 0], legR: { ik: [f.R.x, f.R.y, f.R.z], r: 8 }, legL: { ik: [f.L.x, f.L.y, f.L.z], r: 8 }, armR: k === "cbs" ? { f: 16, a: 10, e: 104, r: 62, p: 60 } : { f: 5 + 28 * up, a: 8 + 22 * up, e: 20 }, armL: { f: 5 + 28 * up, a: 8 + 22 * up, e: 20 } }), z: zz, th: 0 };
}
function build(ctx) {
  var svg = ctx.svg, mv = ctx.move, P = F.people(), names = !!ctx.o.names, X0 = 176, CW = 256, IN = 238, Y = [58, 186, 312], cur = 0;
  if (!P || !F.pull) { T(svg, 20, 60, "The rig kit is missing.", { size: 24 }); return { step: function () {} }; }
  var row = [ctx.g(), ctx.g(), ctx.g()];
  [["Hand", ["15 s of taps,", "opening in cm"]], ["Eye", ["“Down, quick.”", "slowed 3 times"]], ["Trunk", ["one pull", "from behind"]]].forEach(function (r, i) { var y = Y[i]; S("path", { d: "M0 " + (y - 2) + "H1456", stroke: i ? C.hair : C.navy, "stroke-width": i ? 1.5 : 3 }, svg); T(svg, 0, y + 34, r[0], { size: 26, bold: true, fill: C.navy }); T(svg, 0, y + 62, r[1], { size: 20, fill: C.muted }); });
  S("path", { d: "M0 486H1456", stroke: C.navy, "stroke-width": 3 }, svg);
  var ask = Y.map(function (y, r) { var g = ctx.g(); MEN.forEach(function (d, i) { T(g, X0 + i * CW + 2, y + (r === 2 ? 98 : 76), "?", { size: 46, bold: true, fill: C.g2 }); }); return g; });
  var cols = MEN.map(function (d, i) {
    var x = X0 + i * CW, him = d.k === "him", col = him ? C.crim : C.blue, o = { d: d, x: x, heads: ctx.g(), cells: [] }, nm = him && names ? ["Progressive", "supranuclear palsy"] : him ? ["", "Arthur"] : d.name; T(o.heads, x, 22, nm, { size: 22, bold: true, fill: him ? C.crimd : C.navy, lh: 26 });
    /* hand */
    var h = ctx.g(row[0]), hy = Y[0] + 92, q = taps(d.k), sx = IN / 15, sy = 78 / 9; S("path", { d: "M" + x + " " + hy + "h" + IN, stroke: C.g3, "stroke-width": 1.5 }, h); var cid = ctx.uid("c"), cr = S("rect", { x: x - 3, y: Y[0], width: 0, height: 100 }, S("clipPath", { id: cid }, ctx.defs)); S("path", { d: F.poly(q.map(function (p) { return [x + p[0] * sx, hy - p[1] * sy]; })), fill: "none", stroke: col, "stroke-width": 2, "stroke-linejoin": "round", "clip-path": "url(#" + cid + ")" }, h); o.ht = T(ctx.g(h), x, hy + 28, d.hand, { size: 20, fill: him ? C.crimd : C.ink, bold: him }); o.hr = cr;
    /* eye */
    var e = ctx.g(row[1]), ex = x, ey = Y[1] + 20, al = "M0 34C22 6 78 2 104 32C80 62 26 66 0 34Z", ec = ctx.uid("c"); S("path", { d: al, transform: "translate(" + ex + "," + ey + ")" }, S("clipPath", { id: ec }, ctx.defs)); var eg = S("g", { transform: "translate(" + ex + "," + ey + ")" }, e); S("path", { d: al, fill: "#FBFAF7" }, eg); var ig = S("g", { "clip-path": "url(#" + ec + ")" }, e), ir = S("g", null, ig), iris = him ? "#4A2C1B" : i === 1 || i === 3 ? "#7C8B97" : "#6B4A30"; S("circle", { r: 21, fill: iris, stroke: F.mix(iris, "#000000", .35), "stroke-width": 2 }, ir); S("circle", { r: 9, fill: "#14181C" }, ir); S("circle", { cx: 7, cy: -7, r: 3.4, fill: "#fff" }, ir); var skin = him ? "#7A4B33" : "#C9A48E", lid = S("path", { fill: skin }, eg); S("path", { d: al, fill: "none", stroke: C.slate, "stroke-width": 2 }, eg); var lash = S("path", { fill: "none", stroke: "#2B2622", "stroke-width": 3.4, "stroke-linecap": "round" }, eg);
    o.eye = function (v) { var dy = v / 20 * 19, ly = v / 20 * 22; ir.setAttribute("transform", "translate(" + (ex + 52) + "," + r1(ey + 31 + dy) + ")"); lid.setAttribute("d", "M0 34C22 6 78 2 104 32C80 " + r1(2 + ly * 1.35) + " 24 " + r1(6 + ly * 1.35) + " 0 34Z"); lash.setAttribute("d", "M0 34C24 " + r1(6 + ly * 1.35) + " 80 " + r1(2 + ly * 1.35) + " 104 32"); };
    var gx = x + 124, gw = IN - 124, gy = Y[1] + 16, gh = 72, X = function (t) { return gx + t / 1200 * gw; }, Yv = function (v) { return gy + v / 20 * gh; }; S("path", { d: "M" + X(0) + " " + gy + "H" + r1(X(100)) + "V" + (gy + gh) + "H" + X(1200), fill: "none", stroke: C.g3, "stroke-width": 1.5, "stroke-dasharray": "5 5" }, e); var tr = S("path", { fill: "none", stroke: col, "stroke-width": 3.2, "stroke-linejoin": "round" }, e), dt = S("circle", { r: 5.5, fill: col }, e);
    o.look = function (ms) { var a = "", s; for (s = 0; s <= ms; s += 12) a += (a ? "L" : "M") + r1(X(s)) + " " + r1(Yv(LOOK[d.k](s))); tr.setAttribute("d", a || "M0 0"); dt.setAttribute("cx", r1(X(ms))); dt.setAttribute("cy", r1(Yv(LOOK[d.k](ms)))); o.eye(LOOK[d.k](ms)); }; o.et = T(ctx.g(e), x, Y[1] + 116, d.eye, { size: 20, fill: him ? C.crimd : C.ink, bold: him });
    /* trunk */
    var t = ctx.g(row[2]), fl = Y[2] + 140, sc = .74, tx = x + 132, tc = ctx.clip("M" + (x - 4) + " " + (Y[2]) + "h" + (IN + 8) + "v146h-" + (IN + 8) + "z"), tg = S("g", { "clip-path": tc }, t); S("path", { d: "M" + x + " " + fl + "h" + IN, stroke: C.g3, "stroke-width": 1.5 }, t);
    var mo = { S: sc, el: 4, follow: false }; o.ex = B.mini(tg, P.a, Object.assign({ gray: true, ht: 178 }, mo)); o.ex.node.setAttribute("opacity", .4); o.man = B.mini(tg, P[d.who], Object.assign({ gray: !him, shirt: "#E3E7EB", pants: "#2C3A4B" }, mo)); o.man.at(tx, fl); o.ex.at(tx, fl);
    o.pull = function (s) { var q2 = pose(d.k, s), J = o.man.set(q2.p); o.ex.set(F.pull.helper(s, q2, J, EX[d.k] ? "nph" : d.k)); }; o.tt = T(ctx.g(t), x, Y[2] + 167, d.trunk, { size: 20, fill: him ? C.crimd : C.ink, bold: him });
    o.g = [h, e, t]; return o;
  });
  var fm = [F.film(mv, function (t) { cols.forEach(function (o) { o.hr.setAttribute("width", r1((IN + 6) * clamp(t / 3.6, 0, 1))); }); }), F.film(mv, function (t) { cols.forEach(function (o) { o.look(t * 1000); }); }), F.film(mv, function (t) { cols.forEach(function (o) { o.pull(t); }); })], END = [3.6, 1.2, 4], SPEED = [1, 1 / 3, 1];
  function play(r) { cols.forEach(function (o) { [o.ht, o.et, o.tt][r].setAttribute("opacity", 0); }); fm[r].play(0, END[r], { speed: SPEED[r], done: function () { cols.forEach(function (o) { [o.ht, o.et, o.tt][r].setAttribute("opacity", 1); }); } }); }
  var rep = ctx.controls([{ label: "See it again", items: [[0, "Hand"], [1, "Eye"], [2, "Trunk"]], get: function () { return -1; }, off: function (v) { return cur < v + 1; }, set: function (v) { play(v); } }]);
  var CAP = ["Four diseases that can look alike, and Arthur. We watch the same three things in all five. <b>First the hand: whose taps will fade?</b>",
    "Parkinson disease starts wide and fades. Multiple system atrophy fades faster[@DjuricJovicic2016]. Arthur’s taps are small from the first and do not fade" + (names ? "[@Ling2012]" : "") + ". <b>Now the eye: whose will glide?</b>",
    "A fast look is a jump. It may land short in multiple system atrophy[@Anderson2008] and start late in corticobasal syndrome[@Armstrong2016" + (names ? " @RivaudPechoux2000" : "") + "]. Only Arthur’s eye glides. <b>Last, the trunk: who will not step?</b>",
    "Parkinson disease: a few quick steps. Hydrocephalus: late and tiny ones[@Hanson2024]. The two in the middle are often unsteady by the third year[@Wenning2022 @Wenning1998]. Arthur does not step at all.",
    names ? "Hand, eye and trunk: three times the opposite of Parkinson disease. <b>This column now has a name.</b>" : "Compare the first column with the last. Hand, eye and trunk: three times Arthur does the opposite of Parkinson disease."];
  function step(n, anim) {
    cur = n; fm.forEach(function (f) { f.stop(); }); [0, 1, 2].forEach(function (r) { ask[r].classList.toggle("off", n !== r); row[r].classList.toggle("off", n < r + 1); row[r].classList.toggle("dim", n < 4 && n > r + 1); cols.forEach(function (o) { [o.ht, o.et, o.tt][r].setAttribute("opacity", 1); }); if (n >= r + 1) { if (anim && n === r + 1) play(r); else fm[r].hold(END[r]); } });
    cols.forEach(function (o, i) { var mid = n === 4 && i > 0 && i < 4; o.heads.classList.toggle("dim", mid); o.g.forEach(function (g) { g.classList.toggle("dim", mid); }); }); rep(); ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-signs", { W: 1456, H: 490, steps: 4, build: build, aria: "A table of five men and three tests: finger taps, one fast look down and one pull from behind." });
})();

/* ================================================================ 7. park-number: a prognosis for a mathematics teacher, the number and the error on the number
   Marchand 2024: 205 people, median survival from the first symptom 6.4 years, middle half 4.8 to 8.6. Only these three points are known, so a hundred people are drawn as four groups of 25. */
(function () {
"use strict";
var F = window.ParkFig; if (!F || F.defs["park-number"]) return; var S = F.S, T = F.T, C = F.C, r1 = F.r1, clamp = F.clamp;
function build(ctx) {
  var svg = ctx.svg, mv = ctx.move, cur = 0, guess = null, X0 = 60, PY = 104, X = function (y) { return X0 + y * PY; }, AY = 332, NOW = 3.25;
  /* axis */
  S("path", { d: "M" + X(0) + " " + AY + "H" + X(13), stroke: C.navy, "stroke-width": 3 }, svg); for (var y = 0; y <= 13; y++) { S("path", { d: "M" + X(y) + " " + AY + "v9", stroke: C.navy, "stroke-width": 2 }, svg); T(svg, X(y), AY + 34, y, { size: 20, anchor: "middle", fill: C.muted, tab: 1 }); } T(svg, X0 - 60, AY + 70, "Years since the first symptom", { size: 20, fill: C.muted });
  /* four groups of 25; at step 0 all hundred stand together at their first symptom */
  var G = [[0, 4.8], [4.8, 6.4], [6.4, 8.6], [8.6, 13]], gr = G.map(function (q, i) {
    var g = ctx.g(), cx = i === 0 ? X(1.95) : i === 3 ? X(10.2) : (X(q[0]) + X(q[1])) / 2, dots = []; for (var a = 0; a < 25; a++) { var c = a % 5, r = Math.floor(a / 5), m = S("g", null, g); S("circle", { cy: -8, r: 5.2 }, m); S("path", { d: "M-7.5 14C-8 3 -5 -1 0 -1C5 -1 8 3 7.5 14Z" }, m); dots.push({ m: m, to: [cx + (c - 2) * 28, AY - 40 - r * 32], from: [X(0) + 14 + (i % 2 * 5 + c) * 19, AY - 24 - (Math.floor(i / 2) * 5 + r) * 22] }); } return { g: g, dots: dots };
  });
  function spread(f) { gr.forEach(function (o, i) { var t = F.EASE.io(clamp(f * 1.6 - i * .2, 0, 1)); o.dots.forEach(function (d) { d.m.setAttribute("transform", "translate(" + r1(F.lerp(d.from[0], d.to[0], t)) + "," + r1(F.lerp(d.from[1], d.to[1], t)) + ") scale(" + F.lerp(.68, 1, t).toFixed(2) + ")"); }); }); }
  function paint(f) { gr.forEach(function (o, i) { o.g.setAttribute("fill", f(i)); }); }
  var START = ctx.g(); T(START, X(0) + 214, AY - 150, ["100 people,", "on the day of", "their first symptom"], { size: 22, fill: C.ink });
  /* the middle, the half around it */
  var MD = ctx.g(), HF = ctx.g(); S("path", { d: "M" + X(6.4) + " 82V" + AY, stroke: C.crim, "stroke-width": 3 }, MD); T(MD, X(6.4), 38, "6.4 years", { size: 34, bold: true, fill: C.crimd, anchor: "middle" }); T(MD, X(6.4), 66, "half of the people have died, half are alive", { size: 20, anchor: "middle" });
  S("path", { d: "M" + X(4.8) + " " + (AY + 74) + "v-12H" + X(8.6) + "v12", fill: "none", stroke: C.blue, "stroke-width": 3 }, HF); [[4.8, "4.8"], [8.6, "8.6"]].forEach(function (q) { S("path", { d: "M" + X(q[0]) + " " + (AY - 190) + "V" + AY, stroke: C.blue, "stroke-width": 2, "stroke-dasharray": "7 6" }, HF); }); T(HF, X(6.7), AY + 104, "the middle half: 4.8 to 8.6 years", { size: 24, bold: true, fill: C.blue, anchor: "middle" });
  /* where he stands */
  var ME = ctx.g(), L1 = ctx.g(); S("path", { d: "M" + X(NOW) + " 96V" + AY, stroke: C.ink, "stroke-width": 3 }, ME); S("path", { d: "M" + X(NOW) + " " + AY + "l-9 16h18z", fill: C.ink }, ME); T(ME, X(NOW) - 12, 112, "Arthur today", { size: 24, bold: true, anchor: "end" }); T(ME, X(NOW) - 12, 138, "3 years and 3 months", { size: 20, anchor: "end", fill: C.muted });
  F.arrow(L1, X(NOW) + 6, 120, X(6.4) - 6, 120, { color: C.navy, w: 2.5, head: 12 }); T(L1, (X(NOW) + X(6.4)) / 2 + 4, 110, "about 3 more years", { size: 22, bold: true, fill: C.navy, anchor: "middle", halo: true });
  /* two corrections */
  var C2 = ctx.g(), cy = 482; S("path", { d: "M0 " + (cy - 34) + "H1456", stroke: C.hair, "stroke-width": 1.5 }, C2); F.arrow(C2, 62, cy + 6, 14, cy + 6, { color: C.crim, w: 3, head: 13 }); T(C2, 84, cy + 2, "Shorter for him", { size: 22, bold: true, fill: C.crimd }); T(C2, 84, cy + 29, "He fell in the first year: hazard ratio 3.28 (95% CI 1.17 to 9.13).", { size: 20 }); F.arrow(C2, 770, cy + 6, 818, cy + 6, { color: C.blue, w: 3, head: 13 }); T(C2, 840, cy + 2, "Longer, and he saw it himself", { size: 22, bold: true, fill: C.blue }); T(C2, 840, cy + 29, "He is alive at 3¼ years. The count includes those who are not.", { size: 20 });
  /* the room's guess */
  var hit = S("rect", { x: X0 - 10, y: 110, width: 13 * PY + 20, height: AY - 70, fill: "#fff", "fill-opacity": 0, "class": "pf-hit" }, svg), GS = ctx.g(); var gl = S("path", { stroke: C.g3, "stroke-width": 3, "stroke-dasharray": "3 6" }, GS), gt = T(GS, 0, 0, "", { size: 20, bold: true, fill: C.muted, anchor: "middle", halo: true });
  F.drag(svg, hit, function (x) { if (cur > 0) return; guess = clamp((x - X0) / PY, 0, 13); showGuess(); });
  function showGuess() { GS.classList.toggle("off", guess == null || cur > 1); if (guess == null) return; var x = X(guess); gl.setAttribute("d", "M" + r1(x) + " 128V" + AY); gt.setAttribute("x", r1(clamp(x, 100, 1356))); gt.setAttribute("y", 118); gt.textContent = cur ? "your guess" : "your guess: " + guess.toFixed(1); if (cur) gt.setAttribute("y", Math.abs(guess - 6.4) < 2.2 ? 124 : 118); }
  var CAP = ["A hundred people with this disease set out together. <b>After how many years has half of them died? Click on the line.</b>",
    "“Give me the number.” Half were alive 6.4 years after the first symptom, in 205 people followed in one French hospital[@Marchand2024].",
    "“And then give me the error on the number.” A quarter died before 4.8 years, and a quarter lived longer than 8.6. The honest answer has both ends.",
    "He has lived three years and three months with it. For the middle half that leaves between one and a half and five and a half years.",
    "Two things move the number. Early falls, speech and swallowing trouble pull it down[@Nath2003]. He pointed out the other one: whoever has already lived three years has left part of the risk behind."];
  function step(n, anim) {
    cur = n; hit.style.pointerEvents = n ? "none" : ""; MD.classList.toggle("off", n < 1); HF.classList.toggle("off", n < 2); ME.classList.toggle("off", n < 3); L1.classList.toggle("off", n !== 3); C2.classList.toggle("off", n < 4); MD.classList.toggle("dim", false);
    paint(function (i) { return n === 0 ? C.g3 : n === 1 ? (i < 2 ? C.g2 : C.slate) : i === 0 ? C.g2 : i === 3 ? C.g3 : C.slate; }); showGuess();
    START.classList.toggle("off", n > 0); spread(n ? 1 : 0); if (anim && n === 1) { MD.classList.add("off"); paint(function () { return C.slate; }); mv.tween(2400, spread, { ease: "lin", done: function () { MD.classList.remove("off"); paint(function (i) { return i < 2 ? C.g2 : C.slate; }); } }); }
    ctx.cap(CAP[n]);
  }
  return { step: step };
}
F.define("park-number", { W: 1456, H: 518, steps: 4, build: build, aria: "A hundred people on a time axis in years since the first symptom, in four groups of twenty-five." });
})();

