/* Animated figures of the status case (kinds "status-…"). Built by work/status/fig/build.sh from work/status/fig/src; how to use them: work/status/FIGURES.md.
   The patient's RIGHT is on the LEFT of every picture. Contract: docs/DESIGN.md section 8. */
/* ------------------------------------------------------------ shared by the figures of this case
   StatusFig.define(kind, spec): spec.size(narrow, o) -> [W, H]; spec.steps; spec.caps[n]; spec.build(x) draws once and returns { step(n, anim), destroy() }.
   Options of every kind: from, to (show only these steps), caption, caps (own captions), w, h.
   step(n) sets the whole state of the figure from n alone, so jumping and going back work. */
(function () {
"use strict";
if (window.StatusFig) return;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif", seq = 0, KINDS = {};
var C = { crim: "#B81D24", crimd: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g0: "#EDF0F3", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", mut: "#525C68", hair: "#C8C2B4", cream: "#F5F2EB", band: "#ECE8DD", white: "#FFFFFF" };
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, lerp = function (a, b, t) { return a + (b - a) * t; }, r1 = function (n) { return Math.round(n * 10) / 10; }, r2 = function (n) { return Math.round(n * 100) / 100; };
var smooth = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, t) { var x = hex(a), y = hex(b); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], t)).toString(16)).slice(-2); }).join(""); }
function uid(p) { seq += 1; return "stf-" + (p || "id") + "-" + seq + "-" + Math.random().toString(36).slice(2, 7); }
function S(tag, at, parent) { var e = document.createElementNS(NS, tag); if (at) for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
function H(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function G(parent, cls) { return S("g", { "class": cls === undefined ? "stf-f" : cls }, parent); }
function still() { return !!((window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || (window.CONSULT && window.CONSULT.reduced && window.CONSULT.reduced())); }
/* citations: numbered by the app when the slides cite the paper too, otherwise left out */
function cite(s) { return String(s == null ? "" : s).replace(/\s*\[@([^\]]+)\]/g, function (m) { if (!(window.CONSULT && window.CONSULT.H)) return ""; var h = window.CONSULT.H(m.trim()); return /class="ref missing"/.test(h) || h.indexOf("[@") >= 0 ? "" : h; }); }
/* seeded numbers and smooth noise: same picture every time */
function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }
function vnoise(t, k) { var i = Math.floor(t), f = t - i, a = hash(i - 1, k), b = hash(i, k), c = hash(i + 1, k), d = hash(i + 2, k); return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); }

/* text in design px */
var cv = null;
function textW(s, size, bold, serif) { if (!cv) cv = document.createElement("canvas").getContext("2d"); cv.font = (bold ? "700 " : "400 ") + size + "px " + (serif ? "Georgia, serif" : "Arial, Helvetica, sans-serif"); return cv.measureText(s).width; }
function wrap(s, w, size, bold) { var out = []; String(s).split("\n").forEach(function (par) { var line = ""; par.split(/ +/).forEach(function (word) { var t = line ? line + " " + word : word; if (line && textW(t, size, bold) > w) { out.push(line); line = word; } else line = t; }); out.push(line); }); return out; }
/* T(parent, x, y, "text\nsecond line", { size, bold, fill, a: "end|middle", w: wrap width, lh, halo, it, tab, ser }) */
function T(parent, x, y, s, o) {
  o = o || {}; var size = o.size || 20, lh = o.lh || size * 1.24, lines = o.w ? wrap(s, o.w, size, o.bold) : String(s).split("\n");
  var t = S("text", { x: r1(x), y: r1(y), "font-family": o.ser ? "Georgia,'Times New Roman',serif" : FONT, "font-size": size, "font-weight": o.bold || o.ser ? 700 : 400, fill: o.fill || C.ink, "text-anchor": o.a || null, "font-style": o.it ? "italic" : null, style: o.tab || o.ser ? "font-variant-numeric:tabular-nums" : null }, parent);
  if (o.halo) { t.setAttribute("stroke", o.halo === true ? C.cream : o.halo); t.setAttribute("stroke-width", o.hw || 6); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); }
  t.__lh = lh; say(t, lines); return t;
}
function say(t, lines) { lines = Array.isArray(lines) ? lines : String(lines).split("\n"); if (lines.length === 1) { if (t.textContent !== lines[0] || t.firstElementChild) t.textContent = lines[0]; return; } t.textContent = ""; lines.forEach(function (l, i) { var s = S("tspan", { x: t.getAttribute("x"), dy: i ? r1(t.__lh) : 0 }, t); s.textContent = l; }); }
function line(p, x1, y1, x2, y2, c, w, dash) { return S("path", { d: "M" + r1(x1) + " " + r1(y1) + "L" + r1(x2) + " " + r1(y2), fill: "none", stroke: c || C.g3, "stroke-width": w || 1.5, "stroke-dasharray": dash || null, "stroke-linecap": dash ? null : "round" }, p); }
function rect(p, x, y, w, h, f, st, sw) { return S("rect", { x: r1(x), y: r1(y), width: r1(Math.max(0, w)), height: r1(Math.max(0, h)), fill: f || "none", stroke: st || null, "stroke-width": st ? sw || 1.5 : null }, p); }
/* leader line from a label to the thing it names */
function lead(p, x1, y1, x2, y2, c) { return line(p, x1, y1, x2, y2, c || C.mut, 1.5); }
function poly(p, z) { var d = "M"; for (var i = 0; i < p.length; i++) d += (i ? "L" : "") + r1(p[i][0]) + " " + r1(p[i][1]); return d + (z ? "Z" : ""); }
function spline(p, z) { var n = p.length, d = "M" + r1(p[0][0]) + " " + r1(p[0][1]), i, m = z ? n : n - 1; for (i = 0; i < m; i++) { var a = p[z ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], e = p[z ? (i + 2) % n : Math.min(n - 1, i + 2)]; d += "C" + r1(b[0] + (c[0] - a[0]) / 6) + " " + r1(b[1] + (c[1] - a[1]) / 6) + " " + r1(c[0] - (e[0] - b[0]) / 6) + " " + r1(c[1] - (e[1] - b[1]) / 6) + " " + r1(c[0]) + " " + r1(c[1]); } return d + (z ? "Z" : ""); }
/* thin curved arrow with a small head */
function arrow(p, d, x, y, ang, c, w) { var g = S("g", null, p); S("path", { d: d, fill: "none", stroke: c, "stroke-width": w || 2, "stroke-linecap": "round" }, g); var L = 11, q = function (u, v) { return r1(x + u * Math.cos(ang) - v * Math.sin(ang)) + " " + r1(y + u * Math.sin(ang) + v * Math.cos(ang)); }; S("path", { d: "M" + q(0, 0) + "L" + q(-L, 5) + "L" + q(-L * .7, 0) + "L" + q(-L, -5) + "Z", fill: c }, g); return g; }

/* everything that moves. Tweens end with the next step; loops run while the figure is on the page */
var EASE = { out: function (t) { return 1 - Math.pow(1 - t, 4); }, io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, lin: function (t) { return t; } };
function Mover(el) { this.el = el; this.tw = []; this.lp = []; this.tm = []; this.on = false; this.last = 0; this.still = still(); var me = this; this.f = function (now) { me.frame(now); }; }
Mover.prototype = {
  kick: function () { if (!this.on && !this.dead) { this.on = true; this.last = 0; requestAnimationFrame(this.f); } },
  frame: function (now) {
    if (this.dead) return; if (!this.el.isConnected) { this.on = false; this.tw = []; this.lp = []; return; }
    var dt = this.last ? Math.min(100, now - this.last) : 16, vis = this.el.getClientRects().length; this.last = now;
    this.tw.slice().forEach(function (w) { if (w.off) return; if (w.t0 == null) w.t0 = now; var k = (now - w.t0 - w.delay) / w.ms; if (k < 0) return; if (k >= 1) { w.off = true; w.fn(1); if (w.done) w.done(); } else w.fn(w.ease(k)); });
    this.tw = this.tw.filter(function (w) { return !w.off; }); if (vis) this.lp.forEach(function (l) { if (!l.off) l.fn(dt / 1000); }); this.lp = this.lp.filter(function (l) { return !l.off; });
    if (this.tw.length || this.lp.length) requestAnimationFrame(this.f); else this.on = false;
  },
  tween: function (ms, fn, o) { o = o || {}; if (this.still || ms <= 0) { fn(1); if (o.done) o.done(); return { off: true }; } var w = { ms: ms, fn: fn, delay: o.delay || 0, ease: EASE[o.ease || "io"], done: o.done, t0: null }; this.tw.push(w); this.kick(); return w; },
  after: function (ms, fn) { if (this.still) { fn(); return; } var me = this; this.tm.push(setTimeout(function () { if (!me.dead && me.el.isConnected) fn(); }, ms)); },
  loop: function (fn) { var l = { fn: fn }; if (this.still) { l.off = true; return l; } this.lp.push(l); this.kick(); return l; },
  clear: function () { this.tw.forEach(function (w) { w.off = true; }); this.tw = []; this.tm.forEach(clearTimeout); this.tm = []; },
  destroy: function () { this.clear(); this.lp = []; this.dead = true; }
};
/* numbers that travel to their value: par.to({ a: 1 }, 900) draws every frame with par.v */
function Par(mv, v, draw) { this.mv = mv; this.v = Object.assign({}, v); this.goal = Object.assign({}, v); this.draw = draw; this.job = null; }
Par.prototype = {
  set: function (p) { if (this.job) this.job.off = true; Object.assign(this.goal, p); Object.assign(this.v, this.goal); this.draw(this.v); },
  to: function (p, ms, o) { if (this.job) this.job.off = true; Object.assign(this.goal, p); var a = Object.assign({}, this.v), g = Object.assign({}, this.goal), me = this; if (!ms) { this.set({}); return; } this.job = this.mv.tween(ms, function (t) { for (var k in g) me.v[k] = lerp(a[k], g[k], t); me.draw(me.v); }, o); }
};

/* ------------------------------------------------ her seizure, second by second (fact sheet section 8: 60 to 80 s each, then about 20 s of slowing; 2 to 3.5 Hz;
   left temporal first, left frontocentral after about 20 s, which is when the right face starts; right-sided leads after about 40 s). One cycle = 90 s. */
var Z = (function () {
  var CY = 90, END = 70, N = 9000, PH = new Float32Array(N + 1), i;
  function hz(u) { return u < 3 ? lerp(2.6, 3, u / 3) : u < 46 ? 3 : u < 54 ? lerp(3, 3.5, (u - 46) / 8) : u < 60 ? 3.5 : lerp(3.5, 2, clamp((u - 60) / 10, 0, 1)); }
  for (i = 1; i <= N; i++) PH[i] = PH[i - 1] + hz(i / 100) / 100;
  function mod(t) { return ((t % CY) + CY) % CY; }
  function phase(u) { var x = clamp(u, 0, CY - .02) * 100, k = Math.floor(x); return lerp(PH[k], PH[k + 1], x - k); }
  function ramp(u, a, b) { return smooth((u - a) / (b - a)); }
  var A = { T: function (u) { return ramp(u, 0, 5) * (.72 + .28 * ramp(u, 14, 34)) * (1 - ramp(u, END - 1.2, END)); }, F: function (u) { return ramp(u, 18.5, 23) * (.66 + .34 * ramp(u, 26, 44)) * (1 - ramp(u, END - 1.2, END)); }, R: function (u) { return ramp(u, 38, 45) * (1 - ramp(u, END - 1.5, END)); } };
  function slow(u) { return ramp(u, END - .4, END + 1.6) * (1 - ramp(u, CY - 2.5, CY)); }
  /* one sharply contoured wave a cycle; negative is up on the page, so up = plus here */
  function wave(p) { var q = p - Math.floor(p), k = 2.4, a = 2 * Math.PI * (q - .3) + .28 * Math.sin(2 * Math.PI * (q - .3)); return (Math.exp(k * Math.cos(a)) - Math.exp(-k)) / (Math.exp(k) - Math.exp(-k)) - .36 - .16 * Math.exp(-Math.pow((q - .62) / .13, 2)); }
  function bg(t, k) { return .17 * vnoise(t * 2.1, k) + .13 * vnoise(t * 5.3, k + 1) + .11 * vnoise(t * 11, k + 2) + .06 * vnoise(t * 23, k + 3); }
  var CH = { T: { a: A.T, k: 11, lag: 0, amp: 1.25, sl: 1 }, F: { a: A.F, k: 31, lag: .02, amp: 1.0, sl: .7 }, R: { a: A.R, k: 51, lag: .04, amp: .5, sl: 0 } };
  /* channel value in units of about one lane height: T left temporal, F left frontal, R right side */
  function ch(n, t) { var c = CH[n], u = mod(t - c.lag), a = c.a(u), j = Math.floor(phase(u)), cy = Math.floor(t / CY), v = 1 + .16 * hash(j + cy * 300, c.k); return a * c.amp * v * wave(phase(u)) + bg(t, c.k) * (1 - .35 * a) + c.sl * slow(u) * (.62 * vnoise(t * 1.5, c.k + 7) + .2 * vnoise(t * 3.1, c.k + 8)); }
  /* the jerk of the right face: 45 ms after the discharge has reached the left frontal cortex */
  function jerk(t) { var u = mod(t - .045), a = A.F(u); if (a < .22) return 0; var p = phase(u), j = Math.floor(p), q = p - j - .3; if (q < 0) q += 1; var up = .16, dn = .34, s = q < up ? smooth(q / up) : q < up + dn ? 1 - smooth((q - up) / dn) : 0; return s * clamp((a - .1) * 1.5, 0, 1) * (.85 + .25 * Math.abs(hash(j, 5))); }
  function emg(t) { var u = mod(t - .045), a = A.F(u); if (a < .22) return .035 * vnoise(t * 90, 71); var p = phase(u), q = p - Math.floor(p) - .3; if (q < -.5) q += 1; if (q > .5) q -= 1; return .035 * vnoise(t * 90, 71) + clamp((a - .1) * 1.4, 0, 1) * Math.exp(-Math.pow((q - .07) / .085, 2)) * (.75 * vnoise(t * 135, 72) + .45 * vnoise(t * 210, 73)); }
  /* times of the discharges between a and b (peak of the wave) */
  function beats(a, b) { var o = [], c; for (c = Math.floor(a / CY); c <= Math.floor(b / CY); c++) { var last = -1; for (var k = 0; k < END * 100; k++) { var p = PH[k] - .3, j = Math.floor(p); if (j > last && p >= 0) { last = j; var t = c * CY + k / 100; if (t >= a && t <= b) o.push(t); } } } return o; }
  return { CY: CY, END: END, FACE0: 20, hz: hz, mod: mod, phase: phase, A: A, ch: ch, jerk: jerk, emg: emg, beats: beats, slow: slow, bg: bg, wave: wave };
})();

/* --------------------------------------------------------------- the widget */
function css() {
  if (document.getElementById("stf-css")) return; var s = document.createElement("style"); s.id = "stf-css";
  s.textContent = [
    ".stf{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);position:relative;text-align:left;line-height:1.3}", ".stf *{box-sizing:border-box}",
    ".stf-fig{position:relative;container-type:inline-size}", ".stf-fig>svg.stf-svg{display:block;width:100%;height:auto;overflow:visible}",
    ".stf-f{transition:opacity .5s cubic-bezier(.22,1,.36,1)}", ".stf.first .stf-f,.stf.first .stf-d{transition:none!important}", ".stf-d{transition:stroke-dashoffset .8s cubic-bezier(.4,0,.2,1)}",
    ".stf .stf-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.4em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.45em}", ".stf .stf-cap{margin:0;flex:1 1 auto;font-size:1.09em;line-height:1.32;min-height:2.64em;max-width:62em;transition:opacity .2s ease;color:var(--nv-ink,#1A1A1A)}", ".stf .stf-cap.sw{opacity:0}", ".stf .stf-cap sup{font-size:.6em}",
    ".stf-steps{display:flex;gap:.25em;flex:0 0 auto}", ".stf-ctl{display:flex;gap:.35em .5em;flex-wrap:wrap;align-items:center;margin:.4em 0 .1em}", ".stf-ctl .stf-lab{font-size:.86em;color:var(--nv-muted,#525C68);margin:0 .2em 0 .8em}", ".stf-ctl .stf-lab:first-child{margin-left:0}",
    ".stf button.stf-b{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.86em;line-height:1.2;padding:.36em .68em;margin:0;border-radius:2px;cursor:pointer;white-space:nowrap}", ".stf button.stf-b:hover{border-color:var(--nv-navy,#0F2B4C)}", ".stf button.stf-b[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}", ".stf button.stf-b:disabled{color:var(--nv-g3,#8A99A8);cursor:default;border-color:var(--nv-hair,#C8C2B4)}", ".stf button:focus-visible,.stf input:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}",
    ".stf button.stf-on{position:absolute;transition:opacity .4s ease}", ".stf button.stf-hot{position:absolute;background:transparent;border:0;padding:0;margin:0;cursor:pointer;border-radius:2px}", ".stf .stf-hid{visibility:hidden}",
    ".stf input[type=range]{-webkit-appearance:none;appearance:none;background:transparent;height:1.6em;margin:0;cursor:pointer}", ".stf input[type=range]::-webkit-slider-runnable-track{height:3px;background:var(--nv-g2,#B9C3CE)}", ".stf input[type=range]::-moz-range-track{height:3px;background:var(--nv-g2,#B9C3CE)}", ".stf input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:.8em;height:1.3em;margin-top:-.6em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}", ".stf input[type=range]::-moz-range-thumb{width:.8em;height:1.3em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}", ".stf input.stf-ghost{position:absolute;height:auto;opacity:.001;cursor:ew-resize}", ".stf input.stf-ghost:focus-visible{opacity:1;outline:2px solid var(--nv-blue,#0072B2)}", ".stf input.stf-ghost:focus-visible::-webkit-slider-runnable-track{background:transparent}", ".stf input.stf-ghost:focus-visible::-webkit-slider-thumb{background:transparent}", ".stf-rng{display:flex;align-items:center;gap:.6em;font-size:.95em}", ".stf-rng output{font-weight:700;color:var(--nv-navy,#0F2B4C);font-variant-numeric:tabular-nums;min-width:4em}",
    ".stf-hit{cursor:pointer}", ".stf-grab{cursor:grab}", ".stf-grab:active{cursor:grabbing}", "@media (prefers-reduced-motion:reduce){.stf-f,.stf-d,.stf .stf-cap{transition:none!important}}"
  ].join("\n"); document.head.appendChild(s);
}
function mount(el, spec, o) {
  css(); var cw = el.clientWidth || 1456, onSlide = !!(el.closest && el.closest(".slide")), N = o.w ? o.w < 1200 : cw < 1000, sz = spec.size(N, o), W = sz[0], Ht = sz[1], all = typeof spec.steps === "function" ? spec.steps(o) : spec.steps, off = clamp(o.from || 0, 0, all), nst = (o.to == null ? all : clamp(o.to, off, all)) - off, mv = new Mover(el);
  var root = H("div", "stf first", el), fig = H("div", "stf-fig", root), svg = S("svg", { viewBox: "0 0 " + W + " " + Ht, "class": "stf-svg", role: "img", "aria-label": o.aria || spec.aria || "Figure" }, fig), ctl = null, cap = null, foot = null, btns = [], timer = 0, dead = false, cur = -1, api;
  var x = {
    el: el, o: o, N: N, W: W, H: Ht, svg: svg, fig: fig, root: root, mv: mv, still: mv.still, onSlide: onSlide, defs: S("defs", null, svg), k: function () { return fig.clientWidth / W; },
    show: function (n, v) { (Array.isArray(n) ? n : [n]).forEach(function (e) { if (!e) return; v = v === true ? 1 : v === false ? 0 : v; e.style.opacity = v; e.style.pointerEvents = v < .05 ? "none" : ""; }); },
    drawOn: function (p, on) { if (!p.__d) { p.__d = 1; p.setAttribute("pathLength", 1); p.classList.add("stf-d"); p.style.strokeDasharray = "1 1"; } p.style.strokeDashoffset = on ? 0 : 1; },
    ctl: function () { if (!ctl) { ctl = H("div", "stf-ctl"); root.insertBefore(ctl, foot); } return ctl; },
    /* a real button. In the row of controls, or laid over the drawing at viewBox coordinates (type then scales with the drawing) */
    btn: function (parent, label, fn, cls) { var b = H("button", "stf-b" + (cls ? " " + cls : ""), parent, label); b.type = "button"; b.addEventListener("click", function (e) { fn(e, b); if (e.detail > 0) b.blur(); }); return b; },
    over: function (px, py, w, h, label, fn, hot, size) { var b = H("button", hot ? "stf-hot" : "stf-b stf-on", fig, label); b.type = "button"; b.style.left = r2(px / W * 100) + "%"; b.style.top = r2(py / Ht * 100) + "%"; if (w) b.style.width = r2(w / W * 100) + "%"; if (h) b.style.height = r2(h / Ht * 100) + "%"; if (!hot) { b.style.fontSize = r2((size || 20) / W * 100) + "cqw"; } b.addEventListener("click", function (e) { fn(e, b); if (e.detail > 0) b.blur(); }); return b; },
    range: function (parent, label, min, max, step, val, fmt, fn) { var l = H("label", "stf-rng", parent), s = H("span", "", l, label), i = H("input", "", l), out = H("output", "", l); i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = val; i.setAttribute("aria-label", label); out.textContent = fmt(val); i.addEventListener("input", function () { out.textContent = fmt(+i.value); fn(+i.value); }); return { el: l, input: i, set: function (v) { i.value = v; out.textContent = fmt(v); } }; },
    ghost: function (px, py, w, h, min, max, step, val, label, fn) { var i = H("input", "stf-ghost", fig); i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = val; i.setAttribute("aria-label", label); i.place = function (a, b, c, d) { i.style.left = r2(a / W * 100) + "%"; i.style.top = r2(b / Ht * 100) + "%"; i.style.width = r2(c / W * 100) + "%"; i.style.height = r2(d / Ht * 100) + "%"; }; i.place(px, py, w, h); i.addEventListener("input", function () { fn(+i.value); }); return i; },
    /* pointer position in viewBox units */
    pt: function (e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * Ht]; },
    drag: function (node, fn, end) { node.addEventListener("pointerdown", function (e) { if (e.button) return; e.preventDefault(); try { node.setPointerCapture(e.pointerId); } catch (err) { /* old browser */ } fn(x.pt(e), "down"); var mvh = function (q) { fn(x.pt(q), "move"); }, up = function () { node.removeEventListener("pointermove", mvh); node.removeEventListener("pointerup", up); node.removeEventListener("pointercancel", up); if (end) end(); }; node.addEventListener("pointermove", mvh); node.addEventListener("pointerup", up); node.addEventListener("pointercancel", up); }); },
    cap: function (h, now) { if (!cap) return; h = cite(h || ""); if (cap.dataset.h === h) return; cap.dataset.h = h; clearTimeout(timer); if (now || mv.still) { cap.classList.remove("sw"); cap.innerHTML = h; return; } cap.classList.add("sw"); timer = setTimeout(function () { if (dead) return; cap.innerHTML = h; cap.classList.remove("sw"); }, 200); },
    step: function () { return cur + off; }, go: function (n) { api.setStep(n); }
  };
  foot = H("div", "stf-foot", root); if (o.caption !== false) cap = H("p", "stf-cap", foot); if (cap) cap.setAttribute("aria-live", "polite");
  var f = spec.build(x);
  if (o.stepButtons !== false && nst > 0) { var sb = H("div", "stf-steps step-ctl", foot); sb.setAttribute("role", "group"); sb.setAttribute("aria-label", "Steps of this figure"); for (var i = 0; i <= nst; i++) (function (i) { var b = x.btn(sb, String(i + 1), function () { api.setStep(i); }); b.setAttribute("aria-label", "Step " + (i + 1) + " of " + (nst + 1)); btns.push(b); })(i); }
  if (!cap && (onSlide || !btns.length)) foot.style.display = "none";
  api = el.__api = {
    steps: nst, getStep: function () { return cur; },
    setStep: function (n) { if (dead) return; n = clamp(Math.round(Number(n)) || 0, 0, nst); if (n === cur) return; var first = cur < 0, prev = cur, m = n + off; cur = n; mv.clear(); f.step(m, !first && !mv.still, first ? -1 : prev + off); var c = typeof spec.caps === "function" ? spec.caps(m, x) : (spec.caps || [])[m]; x.cap((o.caps && o.caps[n]) || c, first); btns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === n)); }); if (first) { root.getBoundingClientRect(); requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove("first"); }); }); } },
    destroy: function () { if (dead) return; dead = true; clearTimeout(timer); mv.destroy(); if (f.destroy) f.destroy(); root.remove(); if (el.__api === api) delete el.__api; }
  };
  api.setStep(o.step || 0); return api;
}
function mountAll(root) {
  root = root || document; var L = Array.prototype.slice.call(root.querySelectorAll('[data-anim^="status-"]')); if (root.matches && root.matches('[data-anim^="status-"]')) L.unshift(root);
  L.forEach(function (el) { if (el.__api) return; var k = KINDS[el.getAttribute("data-anim")], o = {}; if (!k) return; try { o = JSON.parse(el.getAttribute("data-opts") || "{}") || {}; } catch (e) { console.error(el.getAttribute("data-anim") + ": data-opts is not valid JSON"); } try { mount(el, k, o); } catch (e) { console.error(el.getAttribute("data-anim"), e); el.innerHTML = ""; } });
}
window.StatusFig = { KINDS: KINDS, define: function (k, s) { KINDS[k] = s; }, C: C, S: S, H: H, G: G, T: T, say: say, textW: textW, wrap: wrap, line: line, rect: rect, lead: lead, poly: poly, spline: spline, arrow: arrow, mix: mix, clamp: clamp, lerp: lerp, smooth: smooth, r1: r1, r2: r2, uid: uid, rng: rng, hash: hash, vnoise: vnoise, Par: Par, EASE: EASE, Z: Z, still: still, cite: cite };
window.WIDGETS = window.WIDGETS || []; window.WIDGETS.push(mountAll);
})();

/* Ink drawings of the brain in one frame (0.1 mm, origin at MNI (0, -18, 5), y down). front: seen from the front, the patient's right on the left; side: the left hemisphere from outside, front on the left,
   both traced from the MNI152NLin2009c template with the tools of the anatomy kit (work/status/fig/py_brain2d.py). scar: the outline of the real old infarct on the MRI of this case. */
window.StatusFig.BRAIN = {"front":{"out":"M32 771l-11 2-12 0-12 0-12-1-12-3-12-3-10-6-9-8-7-10-5-10-8-9-12-2-12 2-12 1-12-2-11-4-11-5-11-5-10-7-9-7-11-6-11-4-12-1-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12-1-12-3-11-2-12-2-12-4-11-3-11-4-11-5-11-5-10-7-10-7-9-7-10-8-8-8-9-9-8-8-8-10-6-10-7-10-5-11-4-11-6-11-6-9-8-10-7-9-10-8-9-7-8-9-7-10-7-10-7-9-8-10-8-9-8-8-8-9-8-9-7-10-6-10-6-11-4-11-6-10-7-10-8-9-7-9-7-11-4-11-5-11-4-11-4-11-3-12-2-12-2-11-3-12-4-12-3-11-1-12-1-12-1-12-3-12-1-12 0-12 0-12 0-12 0-12 0-12 0-12 1-12 1-11 3-12 0-12-1-12-2-12-1-12 2-12 2-11 1-12 0-12 2-12 2-12 2-12 2-12 3-11 2-12 2-12-1-12-2-12 0-12 0-12 2-12 2-11 2-12 0-12 0-12 0-12 0-12 2-12 2-12 3-12 3-11 3-12 3-11 3-12 3-12 4-11 3-11 4-12 4-11 5-11 5-11 6-10 7-10 7-10 6-10 8-9 8-9 9-9 9-8 9-7 10-7 8-8 9-9 8-8 9-9 8-8 8-9 7-10 8-9 10-7 9-7 10-8 10-6 10-7 11-6 10-6 10-6 11-6 10-5 11-5 11-6 10-5 11-6 10-7 10-6 11-5 11-5 11-5 11-5 11-4 11-4 12-4 11-5 11-4 12-3 11-3 11-5 10-7 10-6 10-6 12-5 11-4 11-3 12-2 12-1 12 1 12 2 11 4 11 5 11 5 10 7 9 8 8 8 9 9 8 9 8 9 10 5 11-4 9-8 7-10 9-8 10-7 9-7 11-6 11-5 11-3 12-2 12-1 12 0 12 1 12 0 12 1 12 2 11 5 11 5 10 6 10 6 11 6 11 4 12 2 12 2 11 3 12 3 11 4 11 5 11 5 11 5 11 6 10 5 11 5 11 6 11 4 11 4 11 6 11 5 10 5 11 6 10 7 10 6 10 7 10 7 10 6 10 7 8 8 9 9 8 8 8 9 7 10 7 10 6 11 5 10 8 10 9 8 9 7 10 7 9 8 8 8 9 9 7 9 7 10 6 10 6 11 5 11 6 10 5 11 5 11 5 11 5 11 4 11 3 12 4 11 3 12 2 11 3 12 2 12 2 12 1 12 0 12 0 12 0 12 0 12 0 12 0 12-1 12 0 12 0 12 1 12 0 12 2 11 2 12 2 12 2 12 2 12 2 11 3 12 2 12-1 12-2 12-2 12 0 12-1 12 1 12 3 11 3 12 2 12 2 12-2 11-1 12-1 12-1 12 0 12 1 12 0 12 0 12 0 12 0 12-1 12-1 12-3 12-3 11-3 12-4 11-5 11-6 11-5 10-6 11-5 11-4 11-4 11-4 12-5 11-6 10-6 10-8 10-8 9-8 8-7 10-7 10-6 10-7 10-7 10-7 9-9 9-9 8-9 7-10 7-8 8-4 12-2 11-4 12-5 11-6 10-7 10-7 10-8 9-8 8-9 9-8 8-9 8-10 7-10 6-11 6-10 6-11 5-11 4-12 4-11 4-12 3-11 2-12 2-12 2-12 1-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12 1-11 4-11 6-10 5-11 5-12 2-12 1-12 0-12-1-12-2-12 1-7 9-3 11-2 12-4 11-8 10-9 7-12 3z","sul":"M-566 56l-1-11 5-11 7-10 7-9 6-10 7-10 5-10 4-12 2-11 0-12 2-12 2-12-2-11-5-11-4-11-4-11-2-12-3-11-2-12-1-12-4-11-5-11-6-10-6-10-7-10-7-9M76 -688l12 0 13 1 12 3 11 4 12 3 12 1 12-3 12-4 12-4 12-1M-398 92l-11 3-10 5-9 7-9 8-6 10-5 11-3 11-1 11M16 -448l4-12-2-12-6-11-5-12-3-13-1-12-5-12M-398 -202l-9 9-8 8-9 9-8 9-8 10-7 10-8 10-6 10-7 11-8 9-9 8-11 7-11 4-11 6M-68 -118l-12 0-12-1-12-3-12-1-12 3-12 2-11 2-11 5-10 7-11 7-11 3M4 -292l10-6 6-10 3-11 1-12-2-11-4-11-2-12-1-11 1-12M-644 -292l-1 12-3 12-2 12-2 12-3 12-3 12-3 12-1 12-1 13-5 11M154 320l9-9 9-9 9-8 10-7 12-5 11-6 10-7 10-7 10-8M-350 272l11-4 11-2 12 0 11 0 12-1 11 0 11 3 10 6 8 8 6 10 3 11 2 11 0 12M-290 -460l0 12 0 12 0 12 2 12 2 12 2 12M178 548l12 2 11 4 11 4 11 5 11 5 10 6 11 5 11 4 12 4 11 3 12 3 11 2 12 1 12 0 12-1 12-2 12-2 11-2 12-3 12-2 12 0 12 0 12 0 12-1 11-4 10-7 9-7 9-9 8-8M340 -322l12-2 11-3 12-3 12-3 11-5 10-6 9-8 7-9 6-10 6-11M412 -508l6 10 7 9 8 8 8 8 8 8 8 8 9 7 9 7 9 7M256 -436l8-8 9-9 9-7 10-6 11-4 12-2 12 0 11 1 12 3 11 3 11 5 10 7 8 8 9 8 8 8 8 10 7 9 7 9 8 9 8 8 9 8 10 7 10 6 10 6 10 6 11 5 11 5 10 5 12 2M-392 -490l-10 6-9 8-8 8-8 10-7 10-6 10-7 10-5 10-4 11-7 10-10 7-11 4-11 5-10 6-11 4-11 4-11 5-10 7-9 8-6 10-3 12-3 11-2 12-1 12-1 12-3 11-2 12 0 12-2 12-6 10-9 8-7 10-4 11-3 11-3 12-3 11-3 12-2 12-3 11-2 12-1 12 0 12 0 12 0 12 1 12 3 11 2 12M568 -232l-5 11-2 11-3 12-5 10-5 11-3 12-1 11 0 12-1 12-3 11-4 11-6 11-5 10-3 11 1 12 6 10 8 9 8 8 7 9 7 10 5 10 5 11 4 11 1 12M-80 -436l-12 2-11 3-11 3-10 6-9 8-8 9-8 8-8 9-8 9-6 10-5 11-3 11-2 12-1 12 0 11 0 12 3 12 6 9 10 8 11 3M532 -514l-11-4-11-5-10-7-9-8-9-8-9-7-11-6-11-4-11-5-10-7-9-7-10-7-9-7-9-8-10-7-10-7-10-7-9-7-11-5-12-3-12 0-11-3-10-8-6-10-6-10-7-10-9-7-11-6-11-5-11-4-11-3-12-1-12 1M688 104l-9 7-10 7-10 8-7 9-7 10-7 10-6 11-6 10-5 11-5 11-6 11-5 10-6 11-5 11-5 11-4 11-5 12-4 11-5 11-5 11-7 9-7 10-6 11-7 10-6 10-8 10-7 9-8 9-7 10-8 9-9 9-8 8-9 8-10 8-8 8-10 7-11 5M136 380l-12 0-12 0-12 3-11 4-11 4-12 4-11 2-12 1-12 0-12 0-12 2-12 2-12 2-12 0-12-2-11-4-11-4-11-4-12-3-12-1-12 0-12 0M136 380l7 10 5 10 5 12 3 11 3 12 3 11 3 12 1 12 0 12 0 12-2 12-4 11-4 11-8 10-9 7-11 5-12 1-12 2-12 2-11 3-12 4-11 3-12 1-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12-1-12-3-11-4-12-3-12-2-12-2-12-1-12 0-12 2-11 3-11 5-11 5-11 4-11 5-11 5-11 5-11 5-11 4-12 4-11 3-12 2-12 0-12 0-12 0-12 0-12-1-12-3-12-2-11-2-12-3-12-1-12 0-12 0-12-1-11-4-11-6-10-7-10-6M100 -418l12 3 10 5 10 7 9 8 8 8 8 9 7 10 5 11 3 11 0 12 0 12 0 12M-278 662l11-1 11 0 11 1 12 0 11 0 11 0 11 0M-20 -640l0 12 0 11 3 12 5 10 5 11 3 11 1 12 0 12-4 11-5 10-4 11 0 12 1 12-2 11-3 11-3 12 3 11M64 698l8-8 9-8 9-8 8-8 6-10 5-11 2-11 1-12 2-11 2-12 2-11 0-12 2-11 4-11M-296 -640l4-11 5-11 7-10 8-9 10-7 9-7 10-7 7-10M-686 -82l-3 11-2 12 2 12 7 10 8 9 9 8 9 6 11 5 10 7 7 10 5 10 4 11 5 12 4 11 5 11 4 11 4 11 3 12 3 11 4 11 4 12 4 11 5 11 4 11 4 11 4 11 5 11 5 11 6 10 6 11 7 9 8 9 8 8 9 9 9 8 10 6 10 6 12 4 11 2 12 3 12 2 11 1 12 0 12 0 12-1 12-2 12 1 10 5 10 7 9 8 10 7 10 5 11 4 12 2 12 0 12 0 12 1 12 2 11 3 11 5 11 5 10 6 10 7 9 7 10 7 11 5M-2 338l5-11 1-12 0-11 0-12 0-12 0-12 0-12 0-12 0-12 0-11 0-12-1-12-3-11-5-11-1-12 4-11M4 74l5-10 5-10 5-10 2-11 0-12-4-10-7-9M-290 20l12 2 12 3 12 3 11 4 12 3 12 2 12 1 12 0 12 0 13 0 12 0 12-2 12-3 12-1 12 0M292 -202l8-9 6-10 5-11 4-11 1-12 0-12 0-11 2-12 4-11 5-11 1-12 0-12-2-12-4-11-6-10-8-8-9-9-9-7-10-6-10-6-11-6-9-7M-140 356l5 11 4 11 0 12-1 12-2 11-4 12-4 11-3 11-1 12 0 12 0 12 0 12 0 11 0 12 0 12 0 12M-2 -610l0-13 0-12 0-13-1-12-4-12-7-11-6-11M358 290l-4 11-5 11-7 9-10 7-10 4-12 4-11 1-12 1-12 0-12 0-11 1-12 3-11 4-11 5-10 5M202 362l0 11 0 12 1 11 2 11 4 11 5 10M-344 536l13 0 12-3 12-4 11-5 12-5 12-1M-290 -484l0-12 2-12 3-12 2-13-2-12-4-11-6-11-4-12-3-12 0-12 0-13 0-12M178 -370l11-5 11-5 10-5 11-6 9-8 7-9 7-10M544 -514l4 12 5 11 7 10 8 10 8 10 8 10 6 10 6 11 5 12 3 12M514 -46l-7 11-5 11-2 12 1 12 2 12 2 13 2 12 1 12 0 13 1 12 2 12 2 12 2 13 5 11M664 -118l-1-12-3-12-2-12 0-12 0-13 0-12-1-12-3-12-2-12-3-12-2-12-3-12-3-12-3-11-3-12-2-12-3-12-2-12-2-12-4-12M-224 -640l11 3 11-2 11-1 12 0 11-2 10-4M-62 -526l-12 2-12 3-12 3-12 4-12 4-12 2M-2 -214l-12-4-7-9 1-12 4-12 3-12 5-11M-158 -214l1-12 3-11 4-11 5-10 8-9 9-8 9-8 10-6 11-3M-2 -130l-7-10-4-11-1-13 0-12 3-12 9-8M-134 -634l12-3 12-3 12-2 12-2 12 2 12 2 12 0M-356 -292l7-10 7-9 8-9 8-8 9-9 8-8 8-9 8-9 9-8 10-7 11-3 12-3 11-2 12-2 12 2 11 3 11 5 12 2M262 -646l10 6 9 7 8 9 6 10 3 11 0 12 0 11 0 12M664 50l-3 11-3 11-3 11-2 11 1 12 4 10M-338 -94l4 11 5 11 6 11 5 10 5 11 5 11 3 12 3 11 2 12 0 12-1 12-1 12 0 12 1 11 3 12 4 11 5 11 7 10 7 9 9 9 10 7 10 6 10 6 10 7 10 6 10 7 10 6 10 6 11 6 10 5 12 4 11 5 11 5 10 5 11 5 11 6 10 5 11 6 10 6M-548 -370l1-12 3-12 4-11 5-11 6-11 6-11 7-10 6-10 6-10 6-11 4-12 4-11 5-11 5-11 6-11 10-7 10-6 11-7 9-7 9-9 9-8 9-8 9-8 10-7 10-7 11-5 11-5 10-7 10-8 11-4 12-1 12 2 12 1 12-2 12-4 11-4M406 -328l7 10 7 10 7 9 8 10 7 9 9 9 8 8 9 8 10 7 10 7 9 8 10 7 9 8 8 8 10 8 10 6M112 218l6-10 5-11 6-11 9-7 12-4 11-3 11-4 12-5 11-5 11-4 11-5 10-6 10-7 9-8 10-7 9-8 9-8 9-7 9-9 6-10 5-11 1-12 0-12 0-12 3-12 5-11 6-10 6-10 7-10 5-11 3-11 1-12 0-12-1-12-2-12-3-12-3-11-5-11-5-11-6-11-5-10-5-11-5-11-7-10-9-8-11-5-11-4-12-2-12 0-12 0-12 0-12 0-12 0M-2 86l-13 2-9 9 4 12 9 10 9 9M622 -22l-5-11-1-12 0-12 0-12 0-13 0-12 0-12 0-12 0-12 0-12 0-12 0-13-1-12-3-11-4-12-4-11-6-11-9-8-8-10-5-11-2-12 0-12-2-12-2-12-3-11-2-12-3-12-1-12 0-12-1-12-4-12-5-11-6-11-6-10-8-9-7-10-7-10-5-11-5-11-5-11-2-12-1-12 3-12M196 56l-11 4-11 2-11 0-12 0-11 0-12-1-11-3-11-2M628 2l-6 11-5 11-5 10-5 12-3 11-4 12-4 11-4 12-4 11-4 11-4 12-4 11-2 12-2 12-3 12-3 11-4 12-6 10-6 11-5 11-6 10-7 10-9 8-9 9-10 7-10 5-11 6-11 4-12 3-12 0-12 0-12 2-12 3-12-1-11-3-12-5-11-4-11-5-11-5-11-5-12-2-11-5M-140 -508l-5-11-3-11-2-12 0-12 3-11 3-12 3-11 1-12 0-12-2-12-3-11-3-12-1-11 3-12 4-11 6-10 8-9M-698 74l1 12 3 12 5 11 7 10 8 9 8 9 7 10 8 9 7 10 8 9 7 10 9 8 8 9 8 9 7 10 5 11 5 11 5 11 5 11 5 11 6 11 6 10 6 11 7 10 6 10 7 10 8 9 8 9 9 9 8 8 9 9 8 8 9 9 9 8 9 8 9 9 6 10 6 10 6 11 8 9M376 524l-12 0-12-1-12-3-12-2-12-1-12-3-12-2M-14 -358l-6 11-7 11-3 13 5 12 8 10 9 9M-566 -502l11-6 11-6 12 3 13 0 12-2 13-1M-38 -700l-9-8-10-7-11-6-11-5-12-3-12-1-13 0-12-1-12-3-12-2-12 0M214 662l13 0 13 0 13 0 12 0 13 0 13 0 13 0M-362 -100l12-2 9-7 9-8 8-9 8-9 6-10 4-11 2-11 0-12-2-12-2-12-1-11-4-12-6-10-8-9-8-8-9-9-8-8-8-9-9-7-11-5-12-1-12-2-10-5-9-8-5-11-6-10M-296 -406l-12 0-11-2-12-3-12-1-11 2-11 4-10 6-10 7-9 7-8 9-8 9-8 9-8 8-7 9-8 9-9 7-11 5-10 6-10 6-10 7-9 7-9 7-9 8M-2 -460l0 12 0 12 0 12 0 12 0 12 0 12 0 12M-542 122l9-8 10-8 8-9 4-12 3-11 4-12 6-11 7-10 7-10 7-10 9-9 9-7 10-7 11-7 11-5 12-3 11-5M-116 554l0 12 0 13 0 12 1 12 2 12 3 12 3 12 3 12 4 12 4 12 7 10 9 8 9 9 9 8M286 -550l-12-2-11-3-12-3-11-3-12-1-12 2-12 2-12 1-11-2-12-1-12-1-10-6-9-8-10-6-11-4-12-2-11-3-12-2-12 0M406 -196l12 1 11 6 9 7 9 9 8 8 9 9 8 9 8 9 7 10 7 9 7 10 9 8 10 7M-536 -178l12-4 11-6 10-6 10-7 10-8 9-9 6-10 7-11 8-9 8-10 7-10 9-8 10-8 9-8M88 -514l10 6 11 5 11 4 10 6 9 7 10 7 10 5 11 4 12 3 11 3 11 4 11 5 10 5 10 7 9 7M-224 -484l12 0 12-2 12-3 12-1 12 0 12 0M-608 -394l4-11 5-10 5-11 6-10 6-9 7-10 7-9 7-10 7-9 8-8 8-9 8-8M292 266l-4 10-2 11-2 12-2 11-2 11 0 11M640 -4l11-4 9-7 7-8 6-10 5-11 4-10 4-11 2-11M406 44l11 6 9 8 9 9 9 8 10 7 11 3 13 1 12 0 12 0M136 -586l4-10 3-12 2-11 2-11 1-11 0-12 0-11M454 188l-8 8-8 8-9 9-8 8-8 8-8 9-7 9-7 10-5 10-4 11"},"side":{"out":"M296 771l-11 2-12 0-12-1-12-2-12-4-10-5-9-8-8-9-7-10-7-10-6-10-6-11-6-10-7-10-6-10-6-10-6-11-6-10-5-11-6-10-5-12-4-10-6-11-5-11-7-10-10-7-11-4-11-4-11-5-11-5-10-6-9-8-9-8-9-9-8-8-7-10-7-9-10-7-11 4-7 10-6 10-6 10-7 10-8 9-9 8-10 7-10 6-11 5-11 4-12 2-12 1-12 2-11 3-12 1-12 0-12-1-12-2-12-3-11-2-12-3-11-5-11-5-10-7-10-6-10-7-11-5-11-4-12-3-11-3-12-4-11-4-11-5-10-6-9-8-9-8-7-10-7-10-6-10-4-11-3-12-3-11-2-12 0-12 0-12-1-12-5-11-11-3-12 1-12 3-11 3-12 4-11 2-12 2-12 3-12 1-12 0-12 0-12-1-12-1-11-3-12-1-12-2-12-3-11-3-12-3-12-2-12-2-11-2-12-2-12-2-12-2-12-2-12-2-11-4-11-4-10-7-10-6-10-8-8-8-7-10-6-10-6-11-5-10-7-10-7-10-8-9-7-10-6-10-5-11-5-11-4-11-4-11-3-12-3-12-3-11-3-12-1-12 0-12 0-12 1-12 2-12-3-11-4-11-4-12-2-12 2-11 3-12 2-12 2-12 1-12 0-12 1-12 3-11 3-12 4-11 5-11 5-11 3-11 2-12 4-12 4-11 5-11 7-10 7-10 6-10 4-11 4-11 4-12 4-11 5-11 5-11 6-10 7-10 8-9 8-9 6-10 6-10 6-11 6-10 8-9 7-10 7-9 9-9 9-8 9-7 9-8 8-9 7-10 8-8 9-9 8-8 9-9 9-8 9-7 11-6 10-5 11-6 10-7 9-7 9-8 9-9 8-8 10-8 10-6 11-5 11-4 11-5 11-4 11-4 12-4 11-5 10-5 10-7 10-7 9-7 9-9 9-7 10-7 10-6 11-6 11-5 11-5 11-4 11-4 12-2 12-3 11-3 12-3 12-3 11-3 12-3 11-3 12-4 10-5 11-7 10-6 11-4 12-3 11-3 12-2 12-4 11-3 12-2 12-2 12-2 11-2 12-1 12 0 12 0 12 0 12-2 12-3 11-4 12-3 11-4 12-3 11-3 12-1 12 0 12 1 12 3 11 3 12 4 11 2 12-3 11-5 11-4 12-2 12 0 12-1 12 0 12 1 12 0 11 2 12 3 11 4 12 4 11 3 11 5 12 3 11 3 12 4 11 5 11 5 10 5 10 7 9 8 9 8 8 8 10 8 10 6 11 5 11 4 12 4 11 3 11 5 11 5 10 6 9 8 8 9 8 9 8 8 8 10 8 8 9 9 9 8 9 7 10 7 9 7 10 8 7 9 7 10 4 11 4 12 3 11 5 11 8 9 9 8 8 9 7 10 6 10 7 10 8 9 7 10 7 9 9 8 10 7 8 9 6 10 5 11 5 11 4 11 4 12 3 11 5 11 7 10 7 10 6 10 7 10 8 8 8 10 7 10 5 10 5 11 6 11 5 10 6 11 4 11 4 11 4 12 4 11 5 11 4 11 5 11 4 11 4 12 4 11 3 12 2 12 2 11 0 12 0 12 2 12 2 12 2 12 0 12-2 12-2 12-2 11-3 12-2 12-2 12-3 11-2 12-3 12-5 11-5 11-5 10-6 11-6 10-7 10-7 9-8 9-10 8-10 7-10 5-11 5-12 3-12 1-12 0-12 1-10 5-1 11 6 10 5 11 4 11 4 12 3 11 3 12 4 11 2 12 0 12-2 12-3 11-4 12-4 11-4 11-4 12-5 10-6 11-7 10-7 10-6 10-7 10-7 10-7 9-8 9-8 9-8 9-8 9-7 9-8 9-9 9-9 7-10 7-9 8-10 7-10 6-10 7-11 5-10 6-10 6-11 6-11 5-11 4-11 5-12 3-11 2-12 3-12 2-12 1-11 4-11 4-12 4-11 4-11 4-12 2-12 2-11 3-6 11-1 12-3 11-6 11-9 7-11 5z","sul":"M-746 -46l12 0 12 0 11 3 11 6 10 5 10 7 9 7 9 8M-440 -538l-6 10-8 10-8 9-8 9-5 11-2 12 0 12 1 12 0 12 0 12 0 12 1 12 4 12 5 11 7 10 8 9 10 7 10 7 10 6 12 3 12 3 12 2 11 3 12 4M-806 -250l-2 12-3 12-4 12-5 11-8 10-8 9M-284 62l-5-11-1-12 0-12 0-11-2-12-2-12-2-12 0-12 0-11 0-12 0-12 0-12 0-12 0-12-1-12-2-11-2-12-2-12-3-11-2-12-1-12-3-12-2-11 0-12-1-12-2-12-2-11 0-12 1-12 4-11 5-11 6-10 7-10 6-10 7-9 8-9 9-9 8-8 9-8 10-7 10-5 12-2 12 0 12 3 11 3M-350 98l12-2 11-4 11-4 10-6 10-8 9-7 11-4 11-4 11-4 12-5 10-4 11-6 10-7 9-7 9-8 9-8 9-8 11-4 11-2 12-2 12-3 11-2 12-2 12-2 12-2 11-4 10-6 10-6 10-7 9-7 9-8 9-9 8-8 9-7 10-8 9-7 10-7 10-6 11-5 11-4 12-2 11-2 12-4 11-3 12-3 11-3 11-4 11-5 10-6 9-8 9-8 9-8 9-7 10-7 10-7 8-9 8-9 7-9M-248 -388l0-12-1-12-3-12-3-12-2-12 0-12 2-12 2-12 3-12 4-12 5-11 6-11 7-10 7-9 10-7 11-6M652 -418l8 10 6 10 7 11 7 10 7 10 7 10 7 10 7 11 7 10 6 11 5 11 4 12M28 -196l-2 12-3 12 0 12 1 13 3 12 2 12 5 11M-62 374l-11 6-10 6-9 9-7 9-9 9-8 9-9 9-10 7-9 8-10 8-8 9-8 10-7 9-8 9-9 9M-350 452l-4-11 2-12 3-11 4-12 3-12 3-11 2-12 4-11 4-11 5-11 6-11 7-9 8-9 9-9 8-8 8-9 7-10 6-10 7-10 8-9 8-9 7-9 7-10 8-9 7-9 8-10 8-9 8-8 9-8 10-7 10-7 10-6 10-7 10-6 11-5 12-2 12-1 12-1 11-2 12-2 12-1 12-1 12-3 11-3 12-3 11-3 12-4 10-5 11-6 10-7 9-7 10-7 10-7 10-6 10-6 11-6 10-5 11-5 11-5 12-4 11-2 12-2 12-4 11-3 11-3 12-4 11-4 11-5 10-6 11-6 10-7 10-6 10-6 10-6 10-7 10-7 10-7 9-7 11-6 10-6 10-6 11-6 11-5 11-5 10-5 11-4 11-6 7-9 4-11 4-12 4-11 4-11 5-11 5-11 6-10 7-10 7-9 7-10 5-11 4-11 3-12 3-12 1-12 2-11 3-12 3-12 3-11 2-12 3-11 2-12 0-12 0-12 0-12 1-12 2-12 5-11 4-11M178 -364l0 12 0 12-2 12-3 12-1 12 2 12 3 12 1 12M-584 -502l-5 12-6 11-5 12-2 12 1 13 5 12M616 -472l-10-7-9-7-11-5-11-5-11-5-11-4-12-4-11-4-11-4-11-5-11-5-11-4-11-5-11-6-10-6-11-5-12-2-12-1-12 0-12 0-12 0-12 2-11 3-12 3-11 4-12 4-11 2-12 0-12 0-12-2-12-2-12-3-11-4-12-1-11 3-11 6-11 6-11 4-11 5-11 5-10 5-11 6-10 7-10 6-9 8-6 10-4 12-3 11-6 11-7 9-6 11-7 10-8 9-9 7-10 7-10 7-9 7-10 7-10 7M-884 -16l0-11 1-12 3-11 5-10 5-10 6-10 4-10 2-11 4-11M-386 -124l3 11 3 12 0 12 0 12 0 12 2 12 3 11 1 12 0 12 2 12 2 12 2 11 0 12 0 12 2 12 3 12 3 11 3 12 0 12-2 11-4 12-5 10-5 11-3 12-3 11-3 12-4 11-5 11-6 10-6 10-8 10-7 9-6 10-6 11-4 11M-620 158l-3-11-5-11-5-11-5-11-5-11-4-11-3-11-3-12-2-11-1-12 0-12 0-12 1-12 3-11 6-10 7-10 8-8 9-8 10-7 10-6 12-2M160 542l4 11 5 11 4 12 4 11 5 12 5 10 7 11 7 9 8 10 8 8 10 8 10 6 11 6 9 8 6 10 7 10 9 9 10 6 10 7 9 8 8 9M-146 -532l0-12 0-12 0-13 0-12 3-12 3-12 5-11 7-10 8-9 9-8 9-9 6-10 5-11 4-12 6-10 10-8 10-7 11-5 12-3 12 0M-62 -436l-7 10-7 10-9 9-7 9-7 10-6 11-5 11-6 11-6 10-6 11-6 10-6 11-6 11-6 10-5 11-4 12-2 12-1 12 0 12 0 12 0 12 0 12 0 13 1 12 3 12 2 12 0 12 2 12 3 12 1 12 0 12M-860 188l-5-11 0-12 2-12 3-12 2-12 5-11 5-11 4-11 2-12 0-12 0-12 0-12 1-12 2-12 5-11 5-11 5-11 4-12 4-11 5-11 4-11 3-12 3-12 3-12 2-11 2-12 1-12 2-12 3-12 2-12 3-12 3-11 6-11 8-8 10-8 9-8 9-8 8-9 7-10 7-9 8-10 8-9 8-9 9-8 9-7 10-8 10-6 11-6 11-5 11-3 12-3 12-3 12-3 11-3 11-6 9-8M724 386l-9 8-10 7-10 8-9 7-10 7-11 6-11 5-11 6-11 5-10 6-11 5-11 5-12 4-11 4-12 4-12 4-11 4-12 3-11 4-12 3-12 3-12 3-11 3-12 4-12 2M124 146l9 9 8 8 9 9 8 8 9 9 8 8 9 9M772 38l0-12 0-12 2-12 6-10 9-8 9-8 9-8 9-8 10-6M88 -712l-2 12-3 12-1 12 0 12-4 11-8 9-10 7-10 7-10 7-10 7-10 6-10 6-10 7-10 8-9 8-9 8-9 7-9 9-7 9-5 11-3 12-1 12 0 12 0 12 0 12 0 12 1 12 5 11 7 10 8 9 6 10 5 12 5 10 8 10 9 8 7 9 4 12 1 12 0 12 0 12 2 12 4 11 4 12 5 11 6 10 5 11 5 11 1 12-2 12M748 -286l1 12 3 12 3 12 3 11 2 12 0 12 0 12 0 12 0 13 0 12 0 12 0 12 0 12 0 12M-440 284l-6 11-6 10-10 6-11 2-12-1-12-3-11-5-11-4-12-3-12-1-11-2-12-3-12-1-12 0-12 0-12-1-12-3-11-3-12-2-12-3-12-2-11-4-11-5-11-4-12-2-12-1-12-1-12-2-12-3-11-3-11-6-9-7-9-8M232 -556l2-12 3-12 0-13-3-12-3-12-3-12-2-12 0-12-1-12-4-12-7-10-8-10-8-9-8-9-12-3M-140 -526l12 0 12 0 12 0 12 0 12 0 12 0M4 -730l12 0 13 0 12 1 12 3 12 3 12 1 12 0 12-3 11-5M22 488l5-11 4-11 5-11 7-10 8-9 9-9 9-7 11-5 12-4 11-3 11-5 9-7 10-8 10-6 12-4 11-3 12-1 12 0 12-1 12-3 12-2M196 344l12 1 11 5 10 6 12 4 12 0 11-2 12-2 12-2 12-2 12-2 12-2 11-3 11-5 10-6 11-6 10-6 10-6 11-6 11-5 11-5 10-6 11-5 11-5 11-6 10-5 12-4 11-2 12-1 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 1 12 3 12 2 12 0 12 2 11 4 11 6 9 6 11 6M-482 -478l-11 5-12 1-12 1-11 3-11 5-11 6-10 6-10 6-10 7-10 6-10 7-7 10-4 11-2 12-2 11-3 12-3 12-3 11-2 12M628 -172l0 12 0 11-8 9-10 5-10 6-10 7-8 8-9 9-8 8-8 9-7 9-9 8-9 7M226 -682l11-5 11-4 12-4 12-3 12-2 12 0 12 2 12 3 12 2 11 2 12 4 11 5 11 6 11 5 12 1M-458 50l-10-7-9-7-9-8-10-7-9-7-10-8-9-8-9-7-9-8-9-8-8-9-9-8-7-10-6-10-6-10-6-10-8-10-8-9-8-9-7-9-6-10-6-11-5-11-5-10-6-11-6-10-10-6-12-2M118 404l5 11 4 12 3 12 1 12 0 12-1 13 0 12 3 12 5 11 8 10 8 9M-380 -496l3 11 3 12 4 11 5 10 5 11 4 11M262 668l11-5 12-1 11 2 12 4 11 4 11 3 11 3 12 2 12 3 11 3M232 374l-1 11-2 11-2 11-1 12 1 11 3 11 2 11M568 -508l4-12-2-12-4-12-6-11-9-9-9-8-10-8M424 -298l-1-12-3-11-2-12-3-11-2-12-1-12-2-11-2-12-2-12 0-12 0-11-1-12-2-12-2-11-1-12-1-12-2-12-3-11M-524 134l12 1 12 3 12 2 12 0 12 0 12 0 12-1 12-3 12-2 12-1 12-3 12-2M292 482l-10-6-10-7-10-6-11-3-12 1-11 4-11 5-10 5-10 7-6 10-6 11-7 9M88 350l11-5 12-4 12-3 13 0 12 2 12 4M-800 -268l8-9 8-8 8-9 9-7 10-6 9-7 7-10 7-9 6-10 7-9 8-9 9-8 8-8 10-7 10-5 11-5 11-4 11-4 11-3 12-1M-428 -550l11-3 12-4 11-3 11-5 11-5 11-6 10-5 11-6 11-5 10-5 11-6 11-5 11-5 10-5 12-4 11-4 12-2 12 0 12 0 12 0 12 0 12 0 11 2 12 3 12 1M-326 -262l-11 3-12 3-11 4-11 5-10 6-9 8-9 8-9 8-9 7-10 6-11 5-11 4-11 5-10 5-10 7-9 8-8 8-8 9-7 10-7 9-7 10-8 9-8 8-10 7-9 8-9 8-8 8M502 260l4-12 4-11 5-11 5-11 5-11 6-11 4-11 3-12 2-12 3-11 2-12 3-12 4-12 5-11 5-11 5-11 5-11 3-12 3-11 2-12 0-12-2-12-4-12-4-11-4-12-5-11-6-10-5-11-6-11M106 -496l-11-5-9-7-10-6-10-6-11-5-11-4-11-4-11-5M-590 -286l6 10 5 11 8 9 8 8 10 7 11 3","scar":"M-177 337l-22-6-20-8-22-2-22-3-20-7-17-14-22 0-21 6-21 8-21 5-22-3-7-18 9-20 9-20 12-19 10-20 12-18 10-19 2-22 16-14 21-8 19-10 21-6 21-8 18-13 17-14 19-10 22-4 21-8 19-11 15-15 13-18 14-17 17-14 19-12 14-17 7-20-2-22-3-22-2-22-12-18-12-19-6-21 15-14 17-14 6-21 5-21-2-22-12-19-15-15-8-20 13-18 18-11 20-10 17-15 14-17 9-19-10-19-14-17-1-22 0-22-5-21-4-21 17-13 20-9 22-4 21-6 20-10 21-6 22-5 21 1 14 16-9 20-5 21 6 21 5 22 11 17 22 1 22-3 22 1 19 10 14 17 20 7 21-7 20-10 20-9 21-4 22 2 18 13 20 8 22-1 22-1 21 5 16 15 14 17 16 16 16 15 17 13 12 18 3 22 3 22 4 22-2 21-9 20-5 22 5 21-1 22-8 20-4 22-3 22-7 21-10 19-15 16-19 11-11 19-8 20-17 13-21 8-19 10-17 14-3 20 10 20-1 21-12 18-19 12-20 10-17 13-19 11-21 6-22 3-22-2-21 6-13 17-19 12-20 9-18 13-20 10-21 2-22-1-22 1-18-12-12-18-20-9-22-1-22 2-19 10-18 13-20 8-21 8-20 9-21 8-21 7-21 6-14 15-4 22 1 22z"}};

/* ================================================================ her EEG, 08:50 to 10:05
   Sources in a head model (NEUROPHYS.EEG, engine/neurophys.js), seen through real electrode pairs. The seizures stand at the times of the chart (orders.js, eeg-ext):
   75 % of the record before lorazepam, 70 % from 09:02, 40 % from 09:10, 30 % from 09:25, 15 % from 09:39, none after 09:52. Fact sheet section 8. */
(function () {
"use strict";
var F = window.StatusFig, clamp = F.clamp, lerp = F.lerp, smooth = F.smooth;
/* [start, end, how much the right face shows it, character] in seconds after 08:50:00.
   Character: a height, f speed, k sharpness, F and R how far it reaches the left front and the right side, A and B seconds before the end at which it speeds up and slows down.
   After lorazepam lower, after levetiracetam it stays more on the left, after fosphenytoin slower, rounder and only behind the ear. */
var SZ = [[0, 66, 1, { a: .94, A: 27 }], [91.8, 160.8, 1, { a: 1, A: 32, B: 12 }], [184.8, 249, 1, { a: .88, k: .85, A: 22, B: 9 }], [271.8, 345, 1, { a: 1.04, R: 1.15, A: 30, B: 13 }], [363, 450, 1, { a: .98, A: 40, B: 30 }],
  [720, 816, 1, { a: .82, f: .96, R: .55, A: 34, B: 14 }], [842, 924, 1, { a: .94, f: .98, R: .85, A: 26 }], [950, 1032, 1, { a: .84, f: .97, k: .9, R: .7, A: 36, B: 9 }], [1058, 1140, 1, { a: .88, f: .96, R: .6, A: 24, B: 15 }],
  [1238, 1308, 1, { a: .78, f: .94, k: .9, R: .35 }], [1418, 1488, 0, { a: .74, f: .93, F: .42, R: .12, A: 30, B: 8 }], [1610, 1680, 1, { a: .8, f: .93, R: .3, A: 20 }], [1790, 1860, 0, { a: .76, f: .92, k: .85, F: .36, R: .08, A: 28, B: 13 }], [1970, 2040, 0, { a: .7, f: .9, F: .34, R: .06, B: 9 }],
  [2192, 2274, .5, { a: .74, f: .86, k: .75, F: .8, R: .12, A: 34 }], [2438, 2520, .5, { a: .66, f: .8, k: .6, F: .75, R: .06, A: 26, B: 14 }], [2690, 2772, 0, { a: .58, f: .76, k: .5, F: .28, R: 0 }], [3182, 3240, 0, { a: .52, f: .72, k: .42, F: .2, R: 0, A: 20, B: 14 }], [3662, 3720, 0, { a: .46, f: .68, k: .34, F: .14, R: 0, A: 16, B: 16 }]];
var FRAG = [450, 718], END = 3720, DUR = 4500, T0 = 8 * 3600 + 50 * 60;
/* what lorazepam leaves of the rhythm, 08:57:30 to 09:02: [start, number of waves, waves a second, height]. The pieces get shorter and rarer, then longer until they run together */
var PIECES = [[452, 9, 1.95, .5], [459.5, 6, 1.8, .42], [466, 7, 1.75, .36], [474, 4, 1.65, .33], [481, 5, 1.6, .3], [490, 3, 1.55, .3], [499.5, 2, 1.5, .27], [508, 3, 1.55, .24], [519, 2, 1.5, .26], [529.5, 2, 1.5, .22], [541, 3, 1.55, .25], [552.2, 3, 1.6, .3], [558.6, 2, 1.5, .24],
  [568, 3, 1.6, .28], [579, 3, 1.65, .27], [589.5, 4, 1.7, .3], [600, 5, 1.75, .32], [611, 5, 1.8, .34], [621, 7, 1.85, .36], [632, 8, 1.95, .38], [643, 10, 2, .42], [654.5, 11, 2.1, .44], [666, 13, 2.2, .46], [677.5, 14, 2.3, .5], [688.5, 14, 2.4, .5], [698.5, 14, 2.5, .54], [708.2, 11, 2.6, .56], [714.4, 7, 2.6, .52]];
function K() { return window.NEUROPHYS && window.NEUROPHYS.EEG; }
function ramp(u, a, b) { return smooth((u - a) / (b - a)); }
/* speed of the rhythm u seconds into a seizure of length L: 3 a second, up to 3.5, then down to 2 at the end */
function hz(u, L, o) { o = o || {}; var v = L - u, A = o.A || 24, B = o.B || 11, m = B + (A - B) * .4; return (o.f || 1) * (u < 3 ? lerp(2.6, 3, u / 3) : v > A ? 3 : v > m ? lerp(3.5, 3, (v - m) / (A - m)) : v > B ? 3.5 : lerp(2, 3.5, clamp(v / B, 0, 1))); }
function front(u, L) { return ramp(u, 18.5, 23) * (.62 + .38 * ramp(u, 26, 44)) * (1 - ramp(u, L - 1.1, L)); }
function amps(u, L, o) { o = o || {}; var off = 1 - ramp(u, L - .7, L), a = o.a || 1; return { T: ramp(u, -.4, 5) * (.4 + .6 * ramp(u, 6, 32)) * off * a, F: front(u, L) * (o.F == null ? 1 : o.F) * a, R: ramp(u, 38, 45) * off * (o.R == null ? 1 : o.R) * a }; }
SZ.forEach(function (s, k) { var L = s[1] - s[0], n = Math.ceil(L * 64) + 2, p = new Float32Array(n), i; for (i = 1; i < n; i++) p[i] = p[i - 1] + hz(i / 64, L, s[3]) * (1 + .1 * F.vnoise(i / 64 * 1.3, 40 + k) + .05 * F.vnoise(i / 64 * .22, 140 + k)) / 64; s.ph = p; s.L = L; s.k = k; });
function phase(s, u) { var x = clamp(u * 64, 0, s.ph.length - 1.01), i = Math.floor(x); return lerp(s.ph[i], s.ph[i + 1], x - i); }
function at(t) { for (var i = 0; i < SZ.length; i++) if (t >= SZ[i][0] && t < SZ[i][1]) return SZ[i]; return null; }
function pk(x, c, l, r, p) { return Math.exp(-Math.pow(Math.abs(x - c) / (x < c ? l : r), p || 2)); }
/* a plain sharp wave a cycle, for the drawn example in status-lines */
function wave(q, k) { q = 2 * Math.PI * q; q += .22 * Math.sin(q); return -(Math.exp(k * Math.cos(q)) - Math.exp(-k)) / (Math.exp(k) - Math.exp(-k)) + .5 * Math.exp(-.35 * k); }
/* one discharge, x seconds from its point (negative, so up on the page). sh 0 round to 1 sharp, sl the slow wave behind it, d the length of the cycle, n a second small point */
function disch(x, sh, sl, d, n) { return -pk(x, 0, lerp(.088, .026, sh), lerp(.105, .046, sh), lerp(2, 1.4, sh)) + .26 * sh * pk(x, .1, .03, .04) - sl * pk(x, .52 * d + .02, .17 * d, .2 * d, 2.2) - n * pk(x, .075, .016, .024, 1.4); }
function face(t) { var s = at(t); return s && s[2] ? clamp(front(t - s[0], s.L) * 1.6 - .5, 0, 1) * s[2] : 0; }
/* pull of the right face at a moment, 0 to 1: 45 ms after each wave */
function jerk(t) { var a = face(t - .045), s, p, q; if (!a) return 0; s = at(t - .045); p = phase(s, t - .045 - s[0]); q = p - Math.floor(p); return a * (q < .16 ? smooth(q / .16) : q < .5 ? 1 - smooth((q - .16) / .34) : 0) * (.8 + .2 * Math.abs(F.hash(Math.floor(p), 5 + s.k))); }
function bestDiff(E, L) { return Math.max.apply(null, E.LB.map(function (c) { return Math.abs(L[c[0]] - L[c[1]]); })); }
function slowWaves(E, R, key, where, side, amp, gate) {
  var a = R.noise(key + "a", 1.15, .9), b = R.noise(key + "b", 2.3, 1.4), L = E.lead(where, side, { ecc: .82, ext: 16 }), k = amp / 3.1 / bestDiff(E, L), x = new Float32Array(R.n), i; for (i = 0; i < R.n; i++) x[i] = (a[i] + .6 * b[i]) * k; R.gate(x, gate); R.mix(L, x);
}
/* how much of the ordinary activity is left: it drops for some seconds when a seizure ends, and again under lorazepam */
function rest(t) { var g = 1 - .42 * ramp(t, 446, 476) * (1 - ramp(t, 672, 716)), i, e; for (i = 0; i < SZ.length; i++) { e = SZ[i][1]; if (t >= e - .5 && t < e + 8) g = Math.min(g, 1 - .5 * ramp(t, e - .5, e + .4) * (1 - ramp(t, e + 1.8, e + 8))); } return g; }
function layer(R) {
  var E = K(), n = R.n, i, t, u, em = new Float32Array(n), hiss = window.NEUROPHYS.DSP.hiss(R.rng.fork("jk"), R.fs, n, 25, 110), rip = R.noise("rip", 16, 5), rx = new Float32Array(n), H = F.hash;
  function src(at, side, ecc, ext, uv) { var L = E.lead(at, side, { ecc: ecc, ext: ext }); return { L: L, k: uv / bestDiff(E, L) / 1.2 }; }
  var T1 = src("temporoparietal", "L", .83, 12, 100), T2 = src("temporoparietal", "L", .73, 28, 30), P1 = src("posterior-temporal", "L", .8, 15, 7), F1 = src("frontocentral", "L", .8, 20, 62), R1 = src("posterior-temporal", "R", .8, 18, 44);
  function one(q, t0, a, sh, sl, d, nt) { if (a > .02) R.put(q.L, function (x) { return disch(x, sh, sl, d, nt); }, t0, -.24, .62, a * q.k); }
  SZ.forEach(function (s) {
    if (s[1] < R.off - 3 || s[0] > R.end + 2) return; var L = s.L, o = s[3], k = s.k, j, x = 0, J = s.ph[s.ph.length - 1];
    for (j = 1; j < J; j++) {
      while (x < s.ph.length - 1 && s.ph[x] < j) x++; u = x / 64; t = s[0] + u; if (t < R.off - 3 || t > R.end + 1) continue;
      var A = amps(u, L, o), d = 1 / hz(u, L, o), left = L - u, v = (1 + .2 * H(j, 3 + 17 * k)) * (1 + .16 * F.vnoise(u * .23, 90 + k)), sk = o.k || 1, sh = clamp((.08 + .9 * ramp(u, 4, 28) - .4 * ramp(u, L - 9, L)) * sk + .12 * H(j, 5 + 17 * k), 0, 1), sl = clamp(.12 + .42 * ramp(u, 12, 42) * sk + .14 * H(j, 7 + 17 * k), .04, .8), nt = left < 15 && H(j, 9 + 17 * k) > -.1 ? .4 * (1 - left / 15) + .12 : H(j, 11 + 17 * k) > .82 ? .22 : 0;
      if (left < 7 && H(j, 13 + 17 * k) > .3) v *= .5; var q = .008 * H(j, 15 + 17 * k);
      one(T1, t, A.T * v, sh, sl, d, nt); one(T2, t + .01 + q, A.T * (.6 * v + .4 * (1 + .2 * H(j, 19 + 17 * k))), sh * .45, sl * 1.15, d, 0); one(P1, t + .022 - q, A.T * (1 + .4 * H(j, 21 + 17 * k)), sh * .7, sl * .8, d, nt * .5);
      one(F1, t + .02 + 1.5 * q, A.F * (.55 * v + .45 * (1 + .3 * H(j, 23 + 17 * k))), clamp(sh * .9, 0, 1), sl * .8, d, nt * .7); one(R1, t + .036 + 2 * q, A.R * (1 + .3 * H(j, 25 + 17 * k)), sh * .4, sl, d, 0);
    }
  });
  PIECES.forEach(function (p, m) { if (p[0] > R.end + 1 || p[0] + p[1] / p[2] < R.off - 3) return; for (var j = 0; j < p[1]; j++) { var e = p[1] < 3 ? 1 : Math.sin(Math.PI * (j + .8) / (p[1] + .6)) * .55 + .5, d = 1 / p[2], tt = p[0] + j * d * (1 + .05 * H(m, 31)) + .05 * H(j, 33 + m), v = p[3] * e * (1 + .25 * H(j, 35 + m)); one(T1, tt, v, .35 + .15 * H(j, 37 + m), .4, d, H(j, 39 + m) > .4 ? .25 : 0); one(T2, tt + .012, v, .15, .5, d, 0); one(P1, tt + .03, v * (1 + .4 * H(j, 41 + m)), .3, .4, d, 0); one(F1, tt + .025, v * .3, .2, .3, d, 0); } });
  for (i = 0; i < n; i++) { t = R.ti(i); var z = at(t); em[i] = hiss[i] * 5; if (z) rx[i] = rip[i] * amps(t - z[0], z.L, z[3]).T * 5; u = jerk(t); if (u > .02) em[i] += hiss[i] * 190 * Math.pow(u, .8); }
  R.mix(T1.L, rx, 1);
  slowWaves(E, R, "post", "temporoparietal", "L", 58, function (t) { if (t > END) return ramp(t, END + 1.5, END + 9) * (.8 + .2 * (1 - ramp(t, END, END + 200))); if (at(t)) return 0; if (t > FRAG[0] && t < FRAG[1]) return .2; for (var i = 0; i < SZ.length; i++) if (t >= SZ[i][1] && t < SZ[i][1] + 9) return ramp(t, SZ[i][1] + 1.5, SZ[i][1] + 9) * .95; return .85 + .2 * F.vnoise(t * .06, 8); });
  if (R.end > END + 4) { var r = R.rng.fork("shp"); for (t = Math.max(END + 7, R.off + 2.2); t < R.end - 1; t += r.u(4.5, 8)) E.ADD.sharp(R, { t: t, at: "posterior-temporal", side: "L", amp: 84 * r.u(.85, 1.15) }); }
  R.emg = em; R.emgName = "Right face";
}
function scene() {
  var E = K(), c = E.place("temporoparietal", "L"), nz = function (t) { return ramp(t, 440, 500) * (1 - .4 * ramp(t, 1500, 3600)); };
  return { long: DUR, pink: 6.2, theta: 4.6, thetaF: 5.2, delta: 3.6, beta: function (t) { return (1.3 + 5.6 * nz(t)) / (.45 + .55 * rest(t)); }, betaF: 19, emg: .7, alpha: { f: 8, amp: 20, L: .2, gate: function (t) { return .3 + .35 * ramp(t, END, END + 300); } }, ecgScalp: 1.4, rate: 108, gain: function (p, t) { return (1 - .45 * Math.exp(-(1 - E.dot(p, c)) / .45)) * (t == null ? 1 : 1 - (1 - rest(t)) * clamp(.75 + .4 * E.dot(p, c), .5, 1.1)); }, layers: [layer] };
}
var CH = { L: [["F7", "T7"], ["T7", "P7"], ["P7", "O1"], ["F3", "C3"], ["C3", "P3"]], R: [["F8", "T8"], ["T8", "P8"], ["P8", "O2"], ["F4", "C4"], ["C4", "P4"]] }, FLT = { lf: 1, hf: 45, notch: false };
function rec(off, len) { var E = K(); if (!E) return null; if (!E.PAT["status-her"]) E.PAT["status-her"] = scene; return E.record({ pattern: "status-her", seed: "delgado" }, off, len); }
function chan(R, c) { R.__c = R.__c || {}; var k = c === "emg" ? "emg" : c.join("-"); return R.__c[k] || (R.__c[k] = c === "emg" ? R.emg : K().derive(R, c[0], c[1], FLT)); }
function clock(t) { var s = Math.round(T0 + t), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; s %= 60; return ("0" + h).slice(-2) + ":" + ("0" + m).slice(-2) + ":" + ("0" + s).slice(-2); }

/* a page of paper: canvas under the drawing, labels and marks in the drawing. box = [x, y, w, h] in design px */
function Page(x, parent, box, o) {
  o = o || {}; var P = this, cv = document.createElement("canvas"); cv.style.position = "absolute"; cv.style.pointerEvents = "none"; x.fig.insertBefore(cv, x.svg); x.svg.style.position = "relative"; this.x = x; this.cv = cv; this.box = box; this.len = o.len || 10; this.uv = o.uv || .31; this.t0 = 0; this.R = null; this.hot = []; this.dim = 1;
  var G = F.G(parent), C = F.C, bx = box[0], by = box[1], bw = box[2], bh = box[3], gap = .55, y = .1, rows = []; this.g = G;
  [["Left", CH.L], ["Right", CH.R]].forEach(function (q, i) { if (i) y += gap; var y0 = y; q[1].forEach(function (c) { rows.push({ c: c, u: y + .5, side: q[0] }); y += 1; }); q.y = [y0, y]; }); if (o.face !== false) { y += gap; rows.push({ c: "emg", u: y + .5 }); y += 1; }
  var rh = this.rh = bh / (y + .1); rows.forEach(function (r) { r.y = by + r.u * rh; F.T(G, bx - 10, r.y + 7, r.c === "emg" ? "Right face" : r.c.join("–"), { size: 20, a: "end", fill: r.c === "emg" ? C.crimd : C.ink }); });
  [["Left", 0], ["Right", 5]].forEach(function (q) { var a = rows[q[1]].y - rh * .5, b = rows[q[1] + 4].y + rh * .5, gx = bx - 108; F.line(G, gx + 9, a + 3, gx + 9, b - 3, C.g2, 1.5); var t = F.T(G, 0, 0, q[0], { size: 20, bold: true, fill: C.navy, a: "middle" }); t.setAttribute("transform", "translate(" + (gx) + " " + F.r1((a + b) / 2) + ") rotate(-90)"); });
  this.rows = rows; this.marks = F.G(parent, ""); this.place();
}
Page.prototype = {
  place: function () { var b = this.box, x = this.x; this.cv.style.left = b[0] / x.W * 100 + "%"; this.cv.style.top = "0"; this.cv.style.width = b[2] / x.W * 100 + "%"; },
  /* the canvas is as sharp as the screen: size of the drawing on the screen times the pixel ratio */
  fit: function () { var x = this.x, r = x.svg.getBoundingClientRect(), css = x.svg.clientWidth || x.fig.clientWidth || x.W, k = clamp((r.width || css) / x.W * (window.devicePixelRatio || 1), 1, 3), b = this.box, w = Math.round(b[2] * k), h = Math.round((b[3] + 24) * k); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } var u = css / x.W; this.cv.style.height = (b[3] + 24) * u + "px"; this.cv.style.top = (b[1] - 12) * u + "px"; this.k = k; },
  X: function (t) { return this.box[0] + (t - this.t0) / this.len * this.box[2]; },
  row: function (n) { return this.rows.filter(function (r) { return (r.c === "emg" ? "emg" : r.c.join("-")) === n; })[0]; },
  need: function (t0) { var R = this.R; if (!R || t0 < R.off - 2 || t0 + this.len > R.end + .8) this.R = rec(this.win ? this.win[0] : Math.floor(t0 / 10) * 10 - 2, this.win ? this.win[1] : this.len + 14); return this.R; },
  /* hot: [[channel, from, to]] drawn in crimson; upto: the pen has come this far */
  draw: function (t0, o) {
    o = o || {}; this.t0 = t0; var R = this.need(t0); if (!R) return; this.fit(); var c = this.cv.getContext("2d"), k = this.k, b = this.box, C = F.C, me = this, L = this.len, i; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, b[2], b[3] + 24); c.translate(0, 12);
    for (i = Math.ceil(t0); i <= t0 + L; i++) { var gx = (i - t0) / L * b[2]; c.strokeStyle = i % 5 ? C.g1 : C.g2; c.lineWidth = 1; c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, b[3]); c.stroke(); }
    c.save(); c.beginPath(); c.rect(0, -12, b[2], b[3] + 24); c.clip(); c.lineJoin = "round"; c.lineCap = "round"; var i0 = Math.max(0, R.it(t0) - 1), i1 = Math.min(R.n - 1, R.it(Math.min(t0 + L, o.upto == null ? 1e9 : o.upto)) + 1);
    this.rows.forEach(function (r) {
      var d = chan(R, r.c), em = r.c === "emg", a = em ? me.rh / 470 : me.uv, y = r.y - b[1], name = em ? "emg" : r.c.join("-");
      function pen(a0, a1, col, w) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (var j = Math.max(i0, a0); j <= Math.min(i1, a1); j++) { var px = (R.ti(j) - t0) / L * b[2], py = y + (em ? -1 : 1) * d[j] * a; if (j === Math.max(i0, a0)) c.moveTo(px, py); else c.lineTo(px, py); } c.stroke(); }
      c.globalAlpha = o.hot ? .42 : 1; pen(i0, i1, em ? C.crimd : C.ink, 1.35); c.globalAlpha = 1; (o.hot || []).forEach(function (h) { if (h[0] === name) pen(R.it(h[1]), R.it(h[2]), h[3] || C.crim, 1.9); });
    }); c.restore();
  },
  /* highest point of a channel near a time, in design px */
  tip: function (name, t, win, up) { var R = this.R, r = this.row(name), d = chan(R, r.c), i, b = R.it(t - win), s = up ? 1 : -1; for (i = b; i <= R.it(t + win); i++) if (s * d[i] < s * d[b]) b = i; return [this.X(R.ti(b)), r.y + d[b] * this.uv]; }
};
F.EEG = { SZ: SZ, FRAG: FRAG, PIECES: PIECES, END: END, DUR: DUR, at: at, phase: phase, amps: amps, face: face, jerk: jerk, hz: hz, wave: wave, rec: rec, chan: chan, clock: clock, Page: Page, K: K };
})();

/* ================================================================ status-clock: two seizures on one time line, the body and the brain
   part "body" : what the ambulance, the nurse and the page knew. The room marks the minute that makes it an emergency.
   part "both" : the same morning with the EEG put in, and the doses under it. Fact sheet sections 4 and 8. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, lerp = F.lerp, clamp = F.clamp, mix = F.mix, r1 = F.r1;
var BODY = [
  "She falls at 06:55. The ambulance is with her at minute 9. <b>From which minute on would you say: this will not stop by itself, treat now?</b> Drag the marker.",
  "<b>Five minutes.</b> A convulsion that has lasted that long is treated as status epilepticus. After thirty, lasting injury to the brain becomes likely [@Trinka2015].",
  "First drug at minute 11, a second at 27, a third at 34. The limbs go still at minute 36: already past the second line.",
  "Then nobody sees her wake. Glasgow 6, 7, 8, and 8 again. The page comes 44 minutes after the last jerk. <b>What was the brain doing in that time? Nobody had measured it.</b>"
];
var BOTH = [
  "What everybody believed at 08:15: one seizure, 36 minutes, over at 07:31. Four doses, each of them a part of a full one.",
  "What the EEG showed from 08:50 on: one seizure after another, until 09:52.",
  "And between 07:31 and 08:50? Nobody recorded it, the pale line is an assumption. But the nurse wrote down the eyelid at 07:50 and at 08:05. <b>It was on paper before anybody read it.</b>",
  "The body: 36 minutes. The brain, from the first sign to the last seizure: 177 minutes, <b>2 hours and 57 minutes</b>. For 79 of them we have small signs and no recording. The first full dose went in at minute 121."
];
var DOSE = [{ m: 11, n: "Midazolam", d: "5 mg", p: 50 }, { m: 27, n: "Lorazepam", d: "1 mg", p: 25 }, { m: 34, n: "", d: "1 mg", p: 25 }, { m: 45, n: "Levetiracetam", d: "500 mg", p: 11 }, { m: 121, n: "Lorazepam", d: "4 mg", p: 100 }, { m: 128, n: "Levetiracetam", d: "4,440 mg", p: 100 }, { m: 150, n: "Fosphenytoin", d: "1,480 mg PE", p: 100 }];
F.define("status-clock", {
  size: function (N, o) { return N ? [1000, 600] : [1456, 536]; }, steps: 3,
  aria: "Time line of the morning from 06:55, with one row for the movements of the body and one for the activity of the brain",
  caps: function (n, x) { return (x.o.part === "both" ? BOTH : BODY)[n]; },
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, both = x.o.part === "both", MAX = both ? 190 : 95, L = N ? 118 : 196, R = W - (N ? 14 : 24), X = function (m) { return L + m / MAX * (R - L); }, cur = 0, guess = null;
    var yT = 30, yB = N ? 160 : 146, yN = N ? (both ? 300 : 360) : (both ? 288 : 358), yD = N ? 452 : 424, base = G(svg, ""), step = both ? 30 : 10;
    /* clock above, minutes below */
    var y1 = both ? yD + (N ? 88 : 72) : N ? 470 : 470;
    for (var m = 0; m <= MAX; m += step) { var c = 6 * 60 + 55 + m, tx = X(m); F.line(base, tx, 52, tx, y1, mix(C.cream, C.g2, .55), 1.5); T(base, tx, yT, ("0" + Math.floor(c / 60)).slice(-2) + ":" + ("0" + c % 60).slice(-2), { size: 20, fill: C.navy, bold: !m, a: m ? "middle" : "start", tab: true }); T(base, tx, y1 + 26, m ? String(m) : "0", { size: 20, fill: C.mut, a: "middle", tab: true }); }
    T(base, 0, y1 + 26, "Minute", { size: 20, fill: C.mut }); T(base, 0, yT, "Clock", { size: 20, fill: C.mut });
    function name(y, a, b) { T(base, 0, y - 2, a, { size: 24, bold: true, fill: C.navy }); T(base, 0, y + 22, b, { size: 20, fill: C.mut }); }
    name(yB, "The body", N ? "" : "what one could see"); name(yN, "The brain", N ? "" : "what the EEG shows");
    F.line(base, L, yB, R, yB, C.g2, 1.5); F.line(base, L, yN, R, yN, C.g2, 1.5);
    /* the body: a ragged band, high while all limbs jerk, lower when only the right arm and face are left */
    function shake(parent, a, b, y, amp, col, seed, w, dens) { var d = "", x0 = X(a), n = Math.round((X(b) - x0) / (dens || 2.6)), i; for (i = 0; i <= n; i++) { var mm = a + (b - a) * i / n, A = typeof amp === "function" ? amp(mm) : amp; d += (i ? "L" : "M") + r1(x0 + (X(b) - x0) * i / n) + " " + r1(y + (i % 2 ? -1 : 1) * A * (.62 + .38 * Math.abs(F.hash(i, seed)))); } return S("path", { d: d, fill: "none", stroke: col, "stroke-width": w || 1.6, "stroke-linejoin": "round" }, parent); }
    var cv = G(svg), amp = function (m) { return m < 21 ? 52 : lerp(30, 17, (m - 21) / 15); }, cid = F.uid("ck"), cr = S("rect", { x: L - 3, y: yB - 70, width: 0, height: 140 }, S("clipPath", { id: cid }, x.defs)), cvI = S("g", { "clip-path": "url(#" + cid + ")" }, cv); shake(cvI, 0, 36, yB, amp, C.crim, 5, 1.8);
    var lb1 = G(svg), lb2 = G(svg); T(lb1, X(both ? 1 : 1), yB - 62, both ? "36 minutes" : "all four limbs", { size: 20, bold: true, fill: C.crimd }); if (!both) { F.lead(lb2, X(21), yB - 34, X(21), yB - 54, C.crimd); T(lb2, X(21) + 8, yB - 50, "right arm and face", { size: 20, bold: true, fill: C.crimd }); }
    var stopG = G(svg); F.line(stopG, X(36), yB - 66, X(36), yB + 40, C.navy, 2.4); T(stopG, X(36) + 9, yB - 62 + (both ? 0 : 0), both ? "07:31, limbs still" : "07:31, minute 36: limbs still", { size: 20, bold: true, fill: C.navy });

    /* ------------------------------------------------ part "body" */
    if (!both) {
      var yb = yB + 78, t1 = G(svg), P;
      [[5, "minute 5", N ? "treat now" : "treat as status epilepticus"], [30, "minute 30", N ? "lasting harm" : "lasting harm becomes likely"]].forEach(function (q, i) { F.line(t1, X(q[0]), yB - 54, X(q[0]), y1, C.blue, 3); T(t1, X(q[0]) + 9, yb - 8, q[1], { size: 24, bold: true, fill: C.blue, halo: true }); T(t1, X(q[0]) + 9, yb + 18, q[2], { size: 20, fill: C.blue, halo: true }); });
      var t2 = G(svg); [[5, N ? "treat" : "minute 5: treat"], [30, N ? "harm" : "minute 30: harm"]].forEach(function (q) { T(t2, X(q[0]) + 8, yN - 52, q[1], { size: 20, fill: C.blue, halo: true }); });
      var ems = G(svg); F.line(ems, X(9), yB + 6, X(9), yB + 40, C.navy, 2); T(ems, X(9) - 6 + 14, yB + 40, N ? "ambulance" : "ambulance at her side", { size: 20, fill: C.navy, halo: true });
      var dg = G(svg), DY = yb + (N ? 66 : 62); [[11, "midazolam 5 mg", 0], [27, "lorazepam 1 mg", 0], [34, "lorazepam 1 mg", 1], [45, "levetiracetam 500 mg", 0]].forEach(function (q) { S("path", { d: "M" + r1(X(q[0])) + " " + (yB + 44) + "V" + (yB + 58), stroke: C.navy, "stroke-width": 2 }, dg); S("path", { d: "M" + r1(X(q[0])) + " " + (yB + 42) + "l-7 13h14Z", fill: C.navy }, dg); T(dg, X(q[0]) - 7, yB + 80 + q[2] * 26, q[1], { size: 20, fill: C.navy, halo: true, tab: true }); });
      var gc = G(svg); [[40, 6], [55, 7], [70, 8], [87, 8]].forEach(function (q) { T(gc, X(q[0]), yB - 12, String(q[1]), { size: 34, ser: true, fill: C.navy, a: "middle" }); }); T(gc, X(40) - 14, yB + 34, "Glasgow Coma Scale (3 to 15)", { size: 20, fill: C.mut }); F.line(gc, X(80), yB - 40, X(80), yN + 40, C.crim, 2.4); T(gc, X(80) + 8, yB - 46, "08:15, the page", { size: 20, bold: true, fill: C.crimd, a: N ? "end" : "start" });
      var qn = G(svg); S("rect", { x: r1(X(0)), y: yN - 36, width: r1(X(MAX) - X(0)), height: 72, fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "7 7" }, qn); T(qn, (X(0) + X(MAX)) / 2, yN + 14, "?", { size: 44, ser: true, fill: C.crimd, a: "middle" });
      var qh = G(svg); S("rect", { x: r1(X(0)), y: yN - 36, width: r1(X(MAX) - X(0)), height: 72, fill: "none", stroke: C.g2, "stroke-width": 1.5, "stroke-dasharray": "7 7" }, qh); T(qh, (X(0) + X(MAX)) / 2, yN + 7, "not recorded", { size: 20, fill: C.mut, a: "middle", halo: true, hw: 12 });
      var mk = G(svg), mp = S("path", { fill: C.navy }, mk), ml = F.line(mk, 0, 0, 0, 0, C.navy, 2.6), mt = T(mk, 0, 0, "", { size: 22, bold: true, fill: C.navy, a: "middle", halo: true }), inp = x.ghost(X(0), yB - 72, X(60) - X(0), 150, 0, 60, 1, 45, "Minute from which you would treat", function (v) { guess = v; mark(); });
      var mark = function () { var g = guess == null ? 45 : guess, gx = X(g); ml.setAttribute("d", "M" + r1(gx) + " " + (yB - 58) + "V" + (yB + 60)); mp.setAttribute("d", "M" + r1(gx) + " " + (yB + 58) + "l-9 16h18Z"); mt.setAttribute("x", r1(Math.max(gx, L + 62))); mt.setAttribute("y", yB + 98); F.say(mt, guess == null ? "drag me" : "you: minute " + g); };
      P = new F.Par(x.mv, { m: 0 }, function (v) { cr.setAttribute("width", r1(Math.max(0, X(v.m) - L + 3))); });
      return { step: function (n, anim) {
        cur = n; mark(); x.show(mk, n === 0 ? 1 : n === 1 && guess != null ? 1 : 0); inp.classList.toggle("stf-hid", n !== 0); x.show(t1, n === 0 ? 0 : n === 1 ? 1 : .45); x.show(ems, n < 2); x.show(t2, n >= 2); x.show(dg, n >= 2 ? (n === 2 ? 1 : .55) : 0); x.show(lb1, n < 1 || n >= 2 ? 1 : 1); x.show(lb2, n >= 2); x.show(stopG, n >= 2); x.show(gc, n >= 3); x.show(qn, n >= 3); x.show(qh, n < 3);
        t1.querySelectorAll("text").forEach(function (t) { t.style.opacity = n >= 2 ? 0 : 1; }); var to = n < 2 ? 9.6 : 36; if (anim) P.to({ m: to }, n === 2 ? 1600 : 500, { ease: "lin" }); else P.set({ m: to });
      } };
    }
    /* ------------------------------------------------ part "both" */
    var E = F.EEG, br0 = G(svg), br1 = G(svg), gap = G(svg), dz = G(svg), sum = G(svg), eye = G(svg), Pb;
    shake(br0, 0, 36, yN, function (m) { return m < 21 ? 40 : 34; }, C.crim, 8, 1.6);
    var cid2 = F.uid("cb"), cr2 = S("rect", { x: r1(X(115) - 2), y: yN - 60, width: 0, height: 120 }, S("clipPath", { id: cid2 }, x.defs)), bi = S("g", { "clip-path": "url(#" + cid2 + ")" }, br1); E.SZ.forEach(function (z, i) { shake(bi, 115 + z[0] / 60, 115 + z[1] / 60, yN, 36, C.crim, 20 + i, 1.6, 1.9); }); F.line(br1, X(115), yN - 54, X(115), yN + 48, C.navy, 2.4); T(br1, X(115) - 8, yN - 40, "08:50, EEG on", { size: 20, bold: true, fill: C.navy, a: "end" }); var e2 = G(br1); F.line(e2, X(177), yN - 54, X(177), yN + 48, C.navy, 2.4); T(e2, X(177) - 6, yN - 62, "09:52, last seizure ends", { size: 20, bold: true, fill: C.navy, a: "end" });
    var ask = G(svg); S("rect", { x: r1(X(36) + 3), y: yN - 34, width: r1(X(115) - X(36) - 6), height: 68, fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "7 7" }, ask); T(ask, (X(36) + X(115)) / 2, yN + 7, "not recorded", { size: 20, fill: C.mut, a: "middle" });
    var pre = G(svg); S("rect", { x: r1(X(36) + 3), y: yN - 34, width: r1(X(188) - X(36) - 6), height: 68, fill: "none", stroke: C.g3, "stroke-width": 2, "stroke-dasharray": "7 7" }, pre); T(pre, (X(36) + X(188)) / 2, yN + 7, "“post-ictal and sedated”", { size: 22, it: true, fill: C.mut, a: "middle" });
    var gg = shake(gap, 37, 114, yN, 24, mix(C.crim, C.cream, .55), 31, 1.4); gg.setAttribute("stroke-dasharray", "10 5"); T(gap, X(36) + 10, yN - 36, N ? "not recorded: assumed" : "not recorded: this part is assumed", { size: 20, bold: true, fill: C.crimd, halo: true });
    [[55, "07:50"], [70, "08:05"], [91, "08:26"]].forEach(function (q, i) { var xx = X(q[0]); shake(eye, q[0] - .8, q[0] + .8, yB, 13, C.crimd, 50 + i, 2, 1.8); F.lead(eye, xx, yB - 18, xx, yB - 32, C.crimd); T(eye, xx, yB - 38, q[1], { size: 20, bold: true, fill: C.crimd, a: "middle", tab: true }); }); T(eye, X(55) - 6, yB + 36, N ? "right eyelid flutters, seen three times" : "right eyelid flutters: nurse, nurse, neurology", { size: 20, fill: C.crimd });
    /* doses: a column as high as the full dose, filled as far as was given */
    T(base, 0, yD - 2, "The drugs", { size: 24, bold: true, fill: C.navy }); T(base, 0, yD + 22, N ? "" : "part of a full dose", { size: 20, fill: C.mut });
    base.lastChild.style.opacity = base.lastChild.previousSibling.style.opacity = 0; var dl = [base.lastChild, base.lastChild.previousSibling];
    var dz0 = G(dz), dz1 = G(dz); DOSE.forEach(function (q, i) { var P0 = i < 4 ? dz0 : dz1, bx = X(q.m) - (N ? 7 : 9), bw = N ? 14 : 18, h = 56, y = yD + 26, full = q.p === 100; F.rect(P0, bx, y - h, bw, h, C.white, C.slate, 1.8); F.rect(P0, bx + 1, y - h * q.p / 100, bw - 2, h * q.p / 100 - 1, full ? C.blue : C.crim); T(P0, X(q.m), y + 24, q.p + "%", { size: 20, bold: true, fill: full ? C.blue : C.crimd, a: i === 4 ? "end" : i === 5 ? "start" : "middle", tab: true, halo: true }); });
    [[11, 11, "Midazolam 5 mg", "middle"], [30, 34, "Lorazepam 1 + 1 mg", "middle"], [50, 45, "Levetiracetam 500 mg", "start"], [117, 121, "Lorazepam 4 mg", "end"], [133, 128, "Levetiracetam 4,440 mg", "start"], [156, 150, "", "start"]].forEach(function () { });
    var nm = [[X(11), "Midazolam", "middle"], [X(30.5), "Lorazepam", "middle"], [X(45) + 14, "Levetiracetam", "start"], [X(121) + 6, "Lorazepam", "end"], [X(128) - 8, "Levetiracetam", "start"], [X(150) + 20, "Fosphenytoin", "start"]]; nm.forEach(function (q, i) { if (N && i !== 0 && i !== 3) return; T(i < 3 ? dz0 : dz1, q[0], yD - 42, i === 4 ? "" : q[1], { size: 20, fill: C.ink, a: q[2], halo: true }); }); if (!N) T(dz1, X(131) + 4, yD - 42, "Levetiracetam", { size: 20, fill: C.ink, halo: true });
    function brace(p, a, b, y, txt, col) { F.line(p, X(a), y, X(b), y, col, 3); F.line(p, X(a), y - 7, X(a), y + 7, col, 3); F.line(p, X(b), y - 7, X(b), y + 7, col, 3); T(p, (X(a) + X(b)) / 2, y - 12, txt, { size: 24, bold: true, fill: col, a: "middle", halo: true }); }
    brace(sum, 0, 177, yN + 62, "177 minutes", C.crimd);
    Pb = new F.Par(x.mv, { m: 115 }, function (v) { cr2.setAttribute("width", r1(Math.max(0, X(v.m) - X(115) + 4))); });
    cr.setAttribute("width", 4000);
    return { step: function (n, anim) {
      cur = n; x.show(pre, n === 0); x.show(br0, 1); x.show(br1, n >= 1); x.show(ask, n === 1 ? 1 : 0); x.show(gap, n >= 2); ask.lastChild.style.opacity = n >= 2 ? 0 : 1; x.show(eye, n >= 2); x.show(sum, n >= 3); x.show(dz1, n >= 1); dl.forEach(function (e) { e.style.opacity = 1; });
      var to = n >= 1 ? 189 : 115; if (anim && n === 1) Pb.to({ m: to }, 2200, { ease: "lin" }); else Pb.set({ m: to }); x.show(e2, n >= 1);
    } };
  }
});
})();

/* ================================================================ status-face: twenty seconds on her face, then the same face with the EEG
   Face: RigKit.Head (engine/rigs.js), person "status". Signals: StatusFig.Z, her seizure second by second. The patient's right is on the left. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, Z = F.Z, lerp = F.lerp, clamp = F.clamp, mix = F.mix, r1 = F.r1;
var LANE = [["T", "Left temporal", "T7–P7"], ["F", "Left frontal", "F3–C3"], ["R", "Right side", "F4–C4"], ["E", "Right face", "muscle"]];
F.define("status-face", {
  size: function (N) { return N ? [1000, 536] : [1456, 520]; }, steps: 4,
  aria: "Close view of the patient's face with closed eyes, and below or beside it recordings that run in time with it",
  caps: [
    "08:26. Good light, hands off. <b>Watch her face for twenty seconds.</b> Click where you see something.",
    "The right eyelid and the right corner of the mouth, together. <b>Tap the table with each twitch</b> for ten seconds, and count.",
    "The same face with the EEG. Each wave over the left side of the brain is followed, a moment later, by one beat of the right face.",
    "Now the seizure at six times the speed. It runs for 20 seconds before it reaches the face. <b>A still face does not mean a quiet brain.</b>",
    "Left brain, right face. The seizure starts behind the ear, around the old scar, and reaches the face area of the left motor strip. From there the path crosses in the brainstem."
  ],
  build: function (x) {
    var N = x.N, W = x.W, Ht = x.H, svg = x.svg, id = F.uid("m"), RK = window.RigKit, cur = 0, t = 14.2, speed = 1, slow = true, marks = [];
    /* the face, in a soft window */
    var gr = S("linearGradient", { id: id + "g", x1: 0, y1: 0, x2: 0, y2: 1 }, x.defs); [[0, 1], [.86, 1], [1, 0]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": "#fff", "stop-opacity": q[1] }, gr); });
    var ms = S("mask", { id: id, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: W, height: Ht }, x.defs); S("rect", { x: 0, y: 0, width: W, height: Ht, fill: "url(#" + id + "g)" }, ms); var cp = S("clipPath", { id: id + "c" }, x.defs); S("rect", { x: 0, y: 0, width: W, height: Ht }, cp);
    var win = S("g", { mask: "url(#" + id + ")", "clip-path": "url(#" + id + "c)" }, svg), cam = S("g", {}, win), fg = S("g", { "class": "stf-f" }, cam), head = RK && RK.Head ? RK.Head(fg, RK.personOf({ person: "status" }), { mode: "rig", glasses: false, wear: "gown" }) : null;
    if (!head) S("ellipse", { cx: 0, cy: 0, rx: 600, ry: 850, fill: C.g1, stroke: C.slate, "stroke-width": 8 }, fg);
    var brain = G(cam); brain.style.opacity = 0;
    /* the places to look at, in head units */
    var LID = [-262, 40], MOU = [-196, 545], P;
    function at(q) { var v = P.v; return [v.x + q[0] * v.k, v.y + q[1] * v.k]; }
    function pose(j) { if (!head) return; function s(tw) { return { c: 1, sq: .62 * tw, lo: .6 * tw, brow: -.05, fore: 1, smile: .05 + .36 * tw, raise: .34 * tw, fold: 1 }; } head.set({ yaw: 0, pitch: 0, R: s(j), L: s(0) }); }

    /* step 0: the twenty seconds */
    var watch = G(svg), wl = N ? 360 : 420, wx = (W - wl) / 2, wy = Ht - 34; F.line(watch, wx, wy, wx + wl, wy, C.g2, 3); [0, 5, 10, 15, 20].forEach(function (q) { F.line(watch, wx + wl * q / 20, wy - 7, wx + wl * q / 20, wy + 7, C.g3, 1.5); T(watch, wx + wl * q / 20, wy + 30, q ? String(q) : "0", { size: 20, fill: C.mut, a: "middle", tab: true }); }); T(watch, wx + wl + 34, wy + 30, "s", { size: 20, fill: C.mut });
    var wbar = F.line(watch, wx, wy, wx, wy, C.navy, 5), wt = 0, you = G(svg);
    T(watch, wx - 24, wy + 7, "R", { size: 24, bold: true, fill: C.navy, a: "end" }); T(watch, wx + wl + 24, wy + 7, "L", { size: 24, bold: true, fill: C.navy });
    var hot = x.over(W / 2 - 230, 0, 460, Ht - 60, "", function (e) { if (!e.detail) return; var p = x.pt(e), v = P.v; marks.push([(p[0] - v.x) / v.k, (p[1] - v.y) / v.k]); if (marks.length > 3) marks.shift(); drawMarks(); }, true); hot.setAttribute("aria-label", "Mark the place where you see something"); hot.tabIndex = -1; hot.style.cursor = "crosshair";
    function drawMarks() { while (you.firstChild) you.removeChild(you.firstChild); marks.forEach(function (m, i) { var p = at(m); S("circle", { cx: r1(p[0]), cy: r1(p[1]), r: 20, fill: "none", stroke: C.white, "stroke-width": 5 }, you); S("circle", { cx: r1(p[0]), cy: r1(p[1]), r: 20, fill: "none", stroke: C.navy, "stroke-width": 2.6 }, you); if (i === marks.length - 1) T(you, p[0], p[1] - 28, "you", { size: 20, bold: true, fill: C.navy, a: "middle", halo: true }); }); }

    /* step 1: named, and counted */
    var nm = G(svg), l1 = F.lead(nm, 0, 0, 0, 0, C.crim), d1 = S("circle", { r: 4.2, fill: C.crim }, nm), l2 = F.lead(nm, 0, 0, 0, 0, C.crim), d2 = S("circle", { r: 4.2, fill: C.crim }, nm), nx = N ? 0 : 60, n1 = T(nm, nx, 0, "Right eyelid", { size: 24, bold: true, fill: C.crimd }), n2 = T(nm, nx, 0, N ? "Right corner\nof the mouth" : "Right corner\nof the mouth", { size: 24, bold: true, fill: C.crimd });
    var cnt = G(svg), qx = N ? 660 : 900, qw = N ? 330 : 480, big = T(cnt, qx, 204, "0", { size: 120, ser: true, fill: C.navy }), bs = T(cnt, qx, 262, "twitches in 0 seconds", { size: 24, fill: C.ink, tab: true }), ticks = [], res = G(cnt); for (var i = 0; i < 30; i++) ticks.push(F.line(cnt, qx + 3 + i * qw / 30, 300, qx + 3 + i * qw / 30, 340, C.g2, 4)); [0, 5, 10].forEach(function (q) { T(cnt, qx + qw * q / 10, 372, q + (q === 10 ? " s" : ""), { size: 20, fill: C.mut, a: q ? q === 10 ? "end" : "middle" : "start", tab: true }); }); T(res, qx, 432, "3 per second, even", { size: 28, bold: true, fill: C.crimd }); T(res, qx, 464, "Holding the cheek does not stop it.", { size: 20, fill: C.mut, w: qw });
    var c0 = 0;

    /* step 2: four pens */
    var str = G(svg), sx = N ? 470 : 660, sw = W - sx - 16, TW = 4, rows = LANE.map(function (q, i) { var y = (N ? 88 : 72) + i * (N ? 138 : 122); T(str, sx, y - 34, q[1], { size: 22, bold: true, fill: i === 3 ? C.crimd : i < 2 ? C.navy : C.mut }); T(str, sx + F.textW(q[1], 22, true) + 10, y - 34, q[2], { size: 20, fill: C.mut }); return { k: q[0], y: y + 20, now: S("path", { fill: "none", stroke: i === 3 ? C.crim : C.ink, "stroke-width": 2.2, "stroke-linejoin": "round" }, str), old: S("path", { fill: "none", stroke: i === 3 ? C.crim : C.ink, "stroke-width": 2.2, "stroke-linejoin": "round", opacity: .3 }, str) }; }), ties = S("path", { fill: "none", stroke: C.blue, "stroke-width": 1.5, "stroke-dasharray": "2 5" }, str), pen = F.line(str, 0, 0, 0, 0, C.navy, 2); var sec = F.line(str, sx + sw - sw / TW, Ht - 20, sx + sw, Ht - 20, C.navy, 3); T(str, sx + sw - sw / TW - 12, Ht - 13, "1 second", { size: 20, fill: C.mut, a: "end" });
    var ctl = x.ctl(), bs1 = x.btn(ctl, "Slow motion", function () { slow = true; spd(); }), bs2 = x.btn(ctl, "Real speed", function () { slow = false; spd(); }), again = x.btn(ctl, "Watch again", function () { t = 14.2; wt = 0; marks = []; drawMarks(); });
    function spd() { speed = cur === 2 && slow ? .25 : 1; bs1.setAttribute("aria-pressed", String(slow)); bs2.setAttribute("aria-pressed", String(!slow)); }
    function val(k, u) { return k === "E" ? Z.emg(u) * 1.35 : Z.ch(k, u); }
    function pens() {
      var a = Math.floor(t / TW) * TW, f = (t - a) / TW, n = 340, d, i, u, tie = ""; rows.forEach(function (r) { d = ""; for (i = 0; i <= n * f; i++) { u = a + TW * i / n; d += (i ? "L" : "M") + r1(sx + sw * i / n) + " " + r1(r.y - 42 * val(r.k, u)); } r.now.setAttribute("d", d || "M0 0"); d = ""; for (i = Math.ceil(n * f + n * .03); i <= n; i++) { u = a - TW + TW * i / n; d += (d ? "L" : "M") + r1(sx + sw * i / n) + " " + r1(r.y - 42 * val(r.k, u)); } r.old.setAttribute("d", d || "M0 0"); });
      Z.beats(a, t).forEach(function (b) { var bx = r1(sx + sw * (b + .02 - a) / TW); tie += "M" + bx + " " + (rows[1].y - 46) + "V" + (rows[3].y - 30); }); ties.setAttribute("d", tie || "M0 0"); var px = r1(sx + sw * f); pen.setAttribute("d", "M" + px + " " + (rows[0].y - 50) + "V" + (rows[3].y + 46));
    }
    /* step 3: three minutes at once */
    var lg = G(svg), lx = N ? 330 : 470, lw = W - lx - 14, LT = 180, LX = function (s) { return lx + lw * s / LT; }, ly = N ? [110, 220, 330, 428] : [104, 206, 308, 402];
    (function () {
      [["Left temporal", "T"], ["Left frontal", "F"], ["Right face", "E"]].forEach(function (q, i) { T(lg, lx, ly[i] - 38, q[0], { size: 22, bold: true, fill: i === 2 ? C.crimd : C.navy }); var d = "", n = 2100; for (var k = 0; k <= n; k++) { var u = LT * k / n, v = q[1] === "E" ? (Z.A.F(Z.mod(u)) > .22 ? F.hash(k, 9) * clamp(Z.A.F(Z.mod(u)) * 1.1, 0, 1) * .9 : F.hash(k, 9) * .04) : Z.ch(q[1], u) * .95; d += (k ? "L" : "M") + r1(lx + lw * k / n) + " " + r1(ly[i] + 8 - 30 * v); } S("path", { d: d, fill: "none", stroke: i === 2 ? C.crim : C.slate, "stroke-width": 1.3, "stroke-linejoin": "round" }, lg); });
      T(lg, lx, ly[3] - 30, "Heart rate", { size: 22, bold: true, fill: C.navy }); var d = "", k, u, h; for (k = 0; k <= 360; k++) { u = Z.mod(LT * k / 360); h = 108 + 10 * F.smooth((u - 20) / 14) * (1 - F.smooth((u - 70) / 14)) + 1.1 * F.vnoise(k * .5, 5); d += (k ? "L" : "M") + r1(lx + lw * k / 360) + " " + r1(ly[3] + 34 - (h - 104) * 2.4); } S("path", { d: d, fill: "none", stroke: C.navy, "stroke-width": 2.2 }, lg); T(lg, LX(6), ly[3] + 54, "108", { size: 20, fill: C.mut, tab: true }); T(lg, LX(46), ly[3] - 8, "118", { size: 20, fill: C.mut, tab: true, a: "middle" });
      var yb = Ht - 42; F.line(lg, lx, yb, lx + lw, yb, C.navy, 2); [0, 30, 60, 90, 120, 150, 180].forEach(function (q) { F.line(lg, LX(q), yb, LX(q), yb + 7, C.navy, 1.5); T(lg, LX(q), yb + 28, q + (q === 180 ? " s" : ""), { size: 20, fill: C.mut, a: q === 180 ? "end" : q ? "middle" : "start", tab: true }); });
      [0, 90].forEach(function (c, i) { S("rect", { x: r1(LX(c)), y: ly[0] - 66, width: r1(LX(c + 20) - LX(c)), height: ly[2] + 44 - ly[0] + 66, fill: C.crim, "fill-opacity": .09 }, lg); if (i) T(lg, LX(c + 10), 22, "seizure on, face still: 20 s", { size: 20, bold: true, fill: C.crimd, a: "middle" }); }); T(lg, LX(45), ly[2] + 62, "", { size: 20 }); 
    })();
    var lp = F.line(lg, 0, 0, 0, 0, C.navy, 2.4), ln = T(lg, 0, 0, "", { size: 20 });
    /* step 4: the brain behind the forehead. 0.1 mm template units to head units: 0.725, eyes 43 mm below the origin */
    var B = F.BRAIN && F.BRAIN.front, way = G(svg), wayP;
    if (B) { var bg = S("g", { transform: "translate(0 -312) scale(.725)" }, brain), fill = S("path", { d: B.out, fill: C.g1, "fill-opacity": .93, stroke: C.slate, "stroke-width": 11, "stroke-linejoin": "round" }, bg), bc = F.uid("bc"); S("path", { d: B.out }, S("clipPath", { id: bc }, x.defs)); var lit = S("g", { "clip-path": "url(#" + bc + ")" }, bg); S("path", { d: "M560 -330C480 -350 400 -260 420 -150C436 -40 470 60 560 120C640 160 760 100 760 -120C760 -280 660 -330 560 -330Z", fill: C.crim, "fill-opacity": .82 }, lit); S("path", { d: B.sul, fill: "none", stroke: C.slate, "stroke-width": 7.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, bg); }
    /* left face area, inner capsule, pons, crossing, right facial nerve, then the lid and the corner of the mouth */
    var tr = [[392, -452], [300, -400], [168, -290], [78, -150], [40, -70], [-20, -26], [-74, -4], [-190, 40], [-330, 96]], b1 = [[-330, 96], [-352, 60], [-330, 24], [-272, 30]], b2 = [[-330, 96], [-330, 260], [-280, 440], [-206, 540]];
    wayP = [tr, b1, b2].map(function () { return S("path", { fill: "none", stroke: C.crim, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, way); }); var halo = null, wl4 = [[[470, -330], "Seizure in the left\nhemisphere", 0], [[-6, -40], "Crosses in the brainstem", 1], [[-262, 40], "Right eyelid", 2], [[-196, 545], "Right corner of the mouth", 3]].map(function (q, i) { var g = G(way, ""); return { q: q, l: F.lead(g, 0, 0, 0, 0), t: T(g, 0, 0, q[1], { size: 24, bold: true, fill: i === 0 ? C.crimd : C.navy }) }; }), pulse = [0, 1, 2].map(function () { return S("circle", { r: 7, fill: C.white, stroke: C.crim, "stroke-width": 3 }, way); }), RL = G(svg), rR = T(RL, 0, 0, "R", { size: 24, bold: true, fill: C.navy, a: "middle" }), rL = T(RL, 0, 0, "L", { size: 24, bold: true, fill: C.navy, a: "middle" });
    function curve(p, s) { var n = p.length - 1, q = clamp(s, 0, 1) * n, i = Math.min(n - 1, Math.floor(q)), u = q - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)]; return [0, 1].map(function (k) { return .5 * ((2 * b[k]) + (-a[k] + c[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * u * u * u); }); }

    function place(v) {
      cam.setAttribute("transform", "translate(" + r1(v.x) + " " + r1(v.y) + ") scale(" + v.k.toFixed(4) + ")"); if (marks.length) drawMarks();
      var a = at(LID), b = at(MOU), ya = N ? 200 : 214, yb = N ? 430 : 420; n1.setAttribute("y", ya + 8); n2.setAttribute("y", yb); n2.querySelectorAll("tspan").forEach(function (q) { q.setAttribute("x", nx); }); l1.setAttribute("d", "M" + (nx + F.textW("Right eyelid", 24, true) + 10) + " " + ya + "L" + r1(a[0]) + " " + r1(a[1])); d1.setAttribute("cx", r1(a[0])); d1.setAttribute("cy", r1(a[1])); l2.setAttribute("d", "M" + (nx + F.textW("Right corner", 24, true) + 10) + " " + (yb - 8) + "L" + r1(b[0]) + " " + r1(b[1])); d2.setAttribute("cx", r1(b[0])); d2.setAttribute("cy", r1(b[1]));
      [tr, b1, b2].forEach(function (p, i) { wayP[i].setAttribute("d", F.spline(p.map(at))); });
      var yy = N ? [70, 250, 330, 500] : [96, 236, 330, 474], xr = N ? 560 : 860, xl = N ? 0 : 60; wl4.forEach(function (q, i) { var p = at(q.q[0]), right = i < 2, tx = right ? xr : xl, w = Math.max.apply(0, q.q[1].split("\n").map(function (s) { return F.textW(s, 24, true); })); q.t.setAttribute("x", tx); q.t.querySelectorAll("tspan").forEach(function (e) { e.setAttribute("x", tx); }); q.t.setAttribute("y", yy[i] + 8); q.l.setAttribute("d", "M" + r1(right ? tx - 10 : tx + w + 10) + " " + yy[i] + "L" + r1(p[0]) + " " + r1(p[1])); });
      rR.setAttribute("x", r1(v.x - 800 * v.k)); rL.setAttribute("x", r1(v.x + 800 * v.k)); rR.setAttribute("y", 30); rL.setAttribute("y", 30);
    }
    P = new F.Par(x.mv, { x: W / 2, y: 250, k: .27 }, place);
    var CAM = N ? [{ x: 500, y: 250, k: .262 }, { x: 420, y: 205, k: .3 }, { x: 225, y: 250, k: .25 }, { x: 152, y: 260, k: .19 }, { x: 330, y: 300, k: .28 }] : [{ x: 728, y: 214, k: .27 }, { x: 560, y: 196, k: .33 }, { x: 320, y: 238, k: .29 }, { x: 218, y: 250, k: .255 }, { x: 560, y: 268, k: .272 }];
    function frame(dt) {
      if (cur === 3) { t += dt; var g = (F3 += dt * 6) % LT, u = Z.mod(g), on = Z.A.F(u) > .3; lp.setAttribute("d", "M" + r1(LX(g)) + " " + (ly[0] - 66) + "V" + (Ht - 42)); pose(on ? Z.jerk(30 + (t % 12)) : 0); return; }
      if (cur === 0) { t += dt; if (t > 66) t = 26; wt = Math.min(20, wt + dt); wbar.setAttribute("d", "M" + wx + " " + wy + "H" + r1(wx + wl * wt / 20)); pose(Z.jerk(t)); return; }
      t += dt * speed; if (Z.mod(t) > 58) t = t - Z.mod(t) + 26 + (Z.mod(t) - 58);
      pose(Z.jerk(t));
      if (cur === 1) { c0 += dt; var n = Math.min(30, Math.floor(c0 * 3)), s = Math.min(10, Math.floor(c0)); if (c0 < 10.05) F.say(bs, "twitches in " + Math.min(10, c0).toFixed(1) + " seconds"); if (n !== frame.n) { frame.n = n; F.say(big, String(n)); F.say(bs, "twitches in " + c0.toFixed(1) + " seconds"); ticks.forEach(function (q, i) { q.setAttribute("stroke", i < n ? C.crim : C.g2); }); x.show(res, n >= 30); } }
      if (cur === 2) pens();
      if (cur === 4) { var q = (t * 1.0) % 1.6 / 1.0, a = clamp(q / .8, 0, 1), b = clamp((q - .8) / .45, 0, 1), p0 = at(curve(tr, a)), p1 = at(curve(b1, b)), p2 = at(curve(b2, b)); [[p0, q < .8], [p1, q >= .8 && q < 1.25], [p2, q >= .8 && q < 1.25]].forEach(function (z, i) { pulse[i].setAttribute("cx", r1(z[0][0])); pulse[i].setAttribute("cy", r1(z[0][1])); pulse[i].setAttribute("opacity", z[1] ? 1 : 0); }); }
    }
    var F3 = 0; x.mv.loop(frame);
    return { step: function (n, anim) {
      cur = n; spd(); if (anim) P.to(CAM[n], 900); else P.set(CAM[n]);
      x.show(watch, n === 0); hot.classList.toggle("stf-hid", n !== 0); x.show(you, n === 0 ? 1 : n === 1 ? .8 : 0); x.show(nm, n === 1); x.show(cnt, n === 1); x.show(str, n === 2); x.show(lg, n === 3); x.show(way, n === 4); x.show(RL, n >= 1 && n !== 3 ? 1 : 0); brain.style.opacity = n === 4 ? 1 : 0; fg.style.opacity = n === 4 ? .5 : 1;
      if (n === 0) { t = 14.2; wt = 0; } if (n === 1) { c0 = 0; frame.n = -1; t = Z.beats(26, 28)[0] - .02; res.style.opacity = 0; } if (n === 2) t = 28; if (n === 3) F3 = 0; if (n === 4) t = 27;
      [bs1, bs2].forEach(function (b) { b.classList.toggle("stf-hid", n !== 2); }); again.classList.toggle("stf-hid", n !== 0);
      if (x.still) { t = 30.1; pose(n === 3 ? 0 : 1); wt = 20; wbar.setAttribute("d", "M" + wx + " " + wy + "H" + (wx + wl)); c0 = 10.1; if (n === 1) { F.say(big, "30"); F.say(bs, "twitches in 10 seconds"); ticks.forEach(function (q) { q.setAttribute("stroke", C.crim); }); x.show(res, 1); } if (n === 2) { t = 31.7; pens(); } if (n === 3) lp.setAttribute("d", "M" + r1(LX(100)) + " " + (ly[0] - 66) + "V" + (Ht - 42)); }
    } };
  }
});
})();

/* ================================================================ status-gaze: which way do the eyes go?
   Left: the brain from above, front up, the patient's right on the left, as on a scan. Right: her eyes as the examiner sees them, lids held open. The room predicts twice. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, lerp = F.lerp, mix = F.mix, r1 = F.r1;
F.define("status-gaze", {
  size: function (N) { return N ? [1000, 700] : [1456, 560]; }, steps: 6,
  aria: "The brain from above with an arrow from each half, and the eyes of the patient seen by the examiner",
  caps: [
    "Each half of the brain pushes <b>both</b> eyes to the other side. At rest the two pushes are equal, and the eyes look straight ahead.",
    "A stroke silences the left half. <b>Where do the eyes go?</b> Point with your hand, then choose.",
    "To her left. The healthy right half pushes alone. <b>After a stroke the eyes look toward the damage</b>, and the arm on the other side hangs limp.",
    "Now nothing has died. The left half is in a seizure and fires too much. <b>Where do the eyes go?</b>",
    "To her right, in small jerks. <b>In a seizure the eyes are driven away from it.</b> The arm on that side is stiff, and the face may twitch.",
    "A stroke in the pons, the middle of the brainstem, also turns the eyes toward the weak arm. But there they stay: turn the head, and they do not cross the middle. <b>Which of the three patterns is Ruth Ann’s?</b>",
    "<b>The third.</b> Her eyes cross the middle when you turn her head, and her face beats. Neither stroke does that. This is a strong suspicion; the proof is an EEG."
  ],
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, K = window.AnatomyKit, RK = window.RigKit, cur = 0, id = F.uid("g"), pick = {}, bx = N ? 240 : 306, by = N ? 330 : 332, sc = N ? .195 : .222;
    /* ---- the brain */
    var A = K && K.data && K.data.cuts ? K.data.cuts.ax : null, br = S("g", { transform: "translate(" + bx + " " + by + ") scale(" + sc + ")" }, svg), lit = S("g", null, br);
    if (A) { S("path", { d: A.brain, fill: C.g1, stroke: C.slate, "stroke-width": 9, "stroke-linejoin": "round" }, lit); var cl = S("clipPath", { id: id + "b" }, x.defs); S("path", { d: A.brain }, cl); var half = S("g", { "clip-path": "url(#" + id + "b)" }, lit); var hL = S("rect", { x: 0, y: -930, width: 740, height: 1850, fill: C.g3, opacity: 0 }, half); hL.style.transition = "opacity .5s"; var hS = S("rect", { x: 0, y: -930, width: 740, height: 1850, fill: C.crim, opacity: 0 }, half); hS.style.transition = "opacity .5s"; S("path", { d: A.sul, fill: "none", stroke: C.slate, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, lit); }
    var tL = N ? 24 : 24; T(svg, bx - 760 * sc - 14, by - 40, "R", { size: tL, bold: true, fill: C.navy, a: "end" }); T(svg, bx + 760 * sc + 14, by - 40, "L", { size: tL, bold: true, fill: C.navy });
    /* two globes in front, seen from above */
    var ey = by - 940 * sc - 34, globes = [-1, 1].map(function (s) { var g = S("g", { transform: "translate(" + r1(bx + s * 62) + " " + ey + ")" }, svg), q = S("g", null, g); S("circle", { r: 25, fill: C.white, stroke: C.slate, "stroke-width": 2.2 }, q); S("path", { d: "M-13 -21.4A25 25 0 0 1 13 -21.4L9 -14Q0 -18 -9 -14Z", fill: "#6B4A32", stroke: C.ink, "stroke-width": 1.4 }, q); S("path", { d: "M-5 -24.4A25 25 0 0 1 5 -24.4L3.6 -17Q0 -18 -3.6 -17Z", fill: C.ink }, q); S("path", { d: "M0 25V38", stroke: C.g3, "stroke-width": 6, "stroke-linecap": "round" }, g).parentNode.insertBefore(g.lastChild, q); return q; });
    /* the two pushes: from the frontal eye area across the midline */
    var FE = [[-370, -170], [370, -170]], src = FE.map(function (p, i) { return { c: S("circle", { cx: r1(bx + p[0] * sc), cy: r1(by + p[1] * sc), r: 13, fill: C.blue, stroke: C.white, "stroke-width": 2.4 }, svg), i: i }; });
    var push = [0, 1].map(function (i) { var s = i ? 1 : -1, g = G(svg), x0 = bx + s * 370 * sc, y0 = by - 170 * sc - 16, x1 = bx - s * 118, y1 = ey + 40, d = "M" + r1(x0) + " " + r1(y0) + "C" + r1(x0) + " " + r1(y0 - 74) + " " + r1(bx + s * 30) + " " + r1(y1 + 10) + " " + r1(x1) + " " + r1(y1 + (i ? 0 : 0)); return { g: g, p: S("path", { d: d, fill: "none", stroke: C.blue, "stroke-width": 8, "stroke-linecap": "butt" }, g), h: S("path", { fill: C.blue }, g), x1: x1, y1: y1, s: s }; });
    var lab = G(svg, ""), l1 = F.lead(lab, 0, 0, 0, 0), l1t = T(lab, 0, 0, "Eye area of the\nright half", { size: 20, fill: C.ink }), l2 = F.lead(lab, 0, 0, 0, 0), l2t = T(lab, 0, 0, "Eye area of the\nleft half", { size: 20, fill: C.ink });
    (function () { var a = [bx - 370 * sc, by - 170 * sc], b = [bx + 370 * sc, by - 170 * sc], w = 740 * sc + 44, ly = by + (N ? 108 : 120); l1t.setAttribute("x", 0); l1t.setAttribute("text-anchor", "start"); l1t.setAttribute("y", ly); l1t.querySelectorAll("tspan").forEach(function (q) { q.setAttribute("x", 0); }); l1.setAttribute("d", "M" + (N ? 30 : 60) + " " + (ly - 22) + "L" + r1(a[0] - 11) + " " + r1(a[1] + 8)); var rx = bx + w; l2t.setAttribute("x", r1(rx)); l2t.setAttribute("y", ly); l2t.querySelectorAll("tspan").forEach(function (q) { q.setAttribute("x", r1(rx)); }); l2.setAttribute("d", "M" + r1(rx + 40) + " " + (ly - 22) + "L" + r1(b[0] + 11) + " " + r1(b[1] + 8)); })();
    var word = G(svg), wt = T(word, bx + 390 * sc * .92, by + 150 * sc + (N ? 0 : 0), "", { size: 22, bold: true, fill: C.white, a: "middle" });

    /* ---- the face */
    var FX = N ? 740 : 1050, FY = N ? 200 : 168, FK = N ? .52 : .66, FW = N ? 500 : 780, FH = N ? 250 : 330, x0 = FX - FW / 2, y0 = FY - FH / 2, fl = S("filter", { id: id + "f", x: "-5%", y: "-5%", width: "110%", height: "110%" }, x.defs); S("feGaussianBlur", { stdDeviation: 14 }, fl); var mk = S("mask", { id: id + "m", maskUnits: "userSpaceOnUse", x: x0 - 40, y: y0 - 40, width: FW + 80, height: FH + 80 }, x.defs); S("rect", { x: x0 + 42, y: y0 + 42, width: FW - 84, height: FH - 84, fill: "#fff", filter: "url(#" + id + "f)" }, mk);
    var head = RK && RK.Head ? RK.Head(S("g", { transform: "translate(" + FX + " " + (FY + 6) + ") scale(" + FK + ")" }, S("g", { mask: "url(#" + id + "m)" }, svg)), RK.personOf({ person: "status" }), { mode: "rig", glasses: false, wear: "gown" }) : null;
    T(svg, x0 + 22, y0 + FH + 6, "her right", { size: 20, bold: true, fill: C.navy }); T(svg, x0 + FW - 22, y0 + FH + 6, "her left", { size: 20, bold: true, fill: C.navy, a: "end" });
    function look(h, tw) { if (!head) return; function s(t) { return { c: .02, sq: .1 * t, lo: .3 * t, brow: 0, fore: 0, smile: .03 + .3 * t, raise: .3 * t, fold: t > 0 ? 1 : .4 }; } head.set({ yaw: 0, pitch: 0, R: s(tw || 0), L: s(0), eyes: { rH: h, lH: h, rV: 0, lV: 0 } }); globes.forEach(function (g) { g.setAttribute("transform", "rotate(" + r1(h * 1.5) + ")"); }); }
    /* ---- choice and verdict */
    var BY = N ? 410 : 382, opt = [["to her right", -1], ["straight ahead", 0], ["to her left", 1]], ow = N ? 150 : 176, bt = opt.map(function (q, i) { return x.over(FX - ow * 1.5 - 12 + i * (ow + 12), BY, ow, 48, q[0], function () { pick[cur] = q[1]; show(); }, false, 20); });
    var ver = G(svg), vx = N ? x0 + 22 : x0 + 40, v1 = T(ver, vx, BY + 34, "", { size: 28, bold: true, fill: C.navy }), v2 = T(ver, vx, BY + 68, "", { size: 22, fill: C.ink }), v3 = T(ver, vx, BY + 104, "", { size: 20, fill: C.mut });
    /* three patterns and her own row. "Head turned": do the eyes cross the middle when the head is turned to her right? */
    var tab = G(svg), tx = N ? 330 : 676, tw = N ? 670 : 780, ty = N ? 420 : 392, fx = tw / 780, cx = [0, 186, 330, 478, 602].map(function (q) { return tx + q * fx; }), hi = S("rect", { x: tx - 12, y: ty + 3 * 36 - 25, width: tw + 12, height: 72, fill: C.crim, "fill-opacity": .1 }, tab); hi.style.transition = "opacity .4s";
    [["", "Eyes", "Head turned", "Right arm", "Face"], ["Stroke, left half", "to her left", "they cross", "limp", "right side droops"], ["Stroke, left pons", "to her right", "they stay", "limp", "left may droop"], ["Seizure, left half", "to her right", "they cross", "stiff", "right side twitches"], ["Ruth Ann, 08:26", "to her right", "they cross", "stiff, weak", "right side twitches"]].forEach(function (r, i) { var y = ty + i * 36; r.forEach(function (c, j) { T(tab, cx[j], y, c, { size: N ? 18 : 20, bold: i === 0 || j === 0 || i === 4, fill: i === 0 ? C.mut : i === 4 ? C.crimd : C.ink }); }); F.line(tab, tx, y + 11, tx + tw, y + 11, i === 0 ? C.navy : C.hair, i === 0 ? 2 : 1.5); });
    function show() { bt.forEach(function (b, i) { b.setAttribute("aria-pressed", String(pick[cur] === opt[i][1])); }); }
    var P = new F.Par(x.mv, { l: 1, r: 1, h: 0 }, function (v) {
      [[push[0], v.r], [push[1], v.l]].forEach(function (q) { var o = q[0], a = q[1], w = 4 + 8 * a, dir = -o.s; o.p.setAttribute("stroke-width", r1(w)); o.g.style.opacity = a < .06 ? 0 : 1; var hh = 9 + 7 * a; o.h.setAttribute("d", "M" + r1(o.x1 + dir * (12 + 8 * a)) + " " + r1(o.y1) + "l" + r1(-dir * (14 + 9 * a)) + " " + r1(-hh) + "v" + r1(2 * hh) + "Z"); var col = a > 1.2 ? C.crim : C.blue; o.p.setAttribute("stroke", col); o.h.setAttribute("fill", col); });
      src[0].c.setAttribute("r", r1(9 + 5 * v.r)); src[1].c.setAttribute("r", r1(v.l < .06 ? 10 : 9 + 5 * v.l)); src[1].c.setAttribute("fill", v.l < .06 ? C.g3 : v.l > 1.2 ? C.crim : C.blue);
      if (cur < 4) look(v.h, 0);
    }), tt = 0;
    /* right-beating jerks: slow drift back toward the middle, quick pull to her right, two or three a second */
    x.mv.loop(function (dt) { if (cur < 4) return; tt += dt; var u = (tt * 2.6) % 1, j = u < .14 ? F.smooth(u / .14) : 1 - (u - .14) / .86, h = P.v.h + 3.2 - 5.2 * j, q = (tt * 3) % 1; look(h, q < .16 ? F.smooth(q / .16) : q < .5 ? 1 - F.smooth((q - .16) / .34) : 0); });
    var ST = [{ l: 1, r: 1, h: 0 }, { l: 0, r: 1, h: 0 }, { l: 0, r: 1, h: 16 }, { l: 1.9, r: 1, h: 0 }, { l: 1.9, r: 1, h: -15 }, { l: 1.9, r: 1, h: -15 }, { l: 1.9, r: 1, h: -15 }];
    return { step: function (n, anim) {
      cur = n; show(); var ask = n === 1 || n === 3; bt.forEach(function (b) { b.classList.toggle("stf-hid", !ask); }); x.show(ver, n === 2 || n === 4); x.show(tab, n >= 5); hi.style.opacity = n === 6 ? 1 : 0; x.show(lab, n === 0 ? 1 : .55); if (A) { hL.style.opacity = n === 1 || n === 2 ? .85 : 0; hS.style.opacity = n >= 3 ? .34 : 0; } x.show(word, n > 0); F.say(wt, n === 1 || n === 2 ? "silent" : n >= 3 ? "seizing" : ""); wt.setAttribute("fill", n >= 3 ? C.crimd : C.white); wt.setAttribute("stroke", n >= 3 ? "#D2A2A9" : "#97A4B3"); wt.setAttribute("stroke-width", 7); wt.setAttribute("stroke-linejoin", "round"); wt.setAttribute("paint-order", "stroke");
      if (n === 2 || n === 4) { var p = pick[n - 1], good = n === 2 ? 1 : -1; F.say(v1, n === 2 ? "Toward the stroke" : "Away from the seizure"); F.say(v2, n === 2 ? "her left, with a limp right arm" : "her right, with a stiff right arm"); F.say(v3, p == null ? "" : p === good ? "as you said" : "you chose: " + opt[p + 1][0]); }
      if (anim) P.to(ST[n], 800); else P.set(ST[n]); if (x.still && n >= 4) look(-15, 1);
    } };
  }
});
})();

/* ================================================================ status-lines: how to read an EEG page in two minutes
   One chain of electrodes behind the left temple, four lines. A spark under one electrode, and the lines turn toward it. Then the three questions for every page. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, clamp = F.clamp, r1 = F.r1, mix = F.mix;
var EL = ["Fp1", "F7", "T7", "P7", "O1"], ANG = [-73, -36, 0, 36, 73];
F.define("status-lines", {
  size: function (N) { return N ? [1000, 640] : [1456, 560]; }, steps: 4,
  aria: "A head seen from above with five electrodes over the left side, and the four lines they make on the page",
  caps: [
    "Five electrodes, front to back, over the left temple and ear. <b>Every line on the page is the difference between two neighbors.</b> Left is drawn above right.",
    "A discharge under T7 makes that electrode negative, and in EEG <b>negative points up</b>. Which way will the two lines that share T7 point? Choose.",
    "Toward each other. This is a <b>phase reversal</b>, and the source lies under the electrode they share. Drag the spark along the head and watch.",
    "Then look at time. Slow and irregular: a brain that is tired, drugged or hurt. The same wave at the same pace: a sick brain, not yet a seizure.",
    "<b>A rhythm that changes in speed, height or place: that is a seizure.</b> So, three questions for every page. Where? Is it rhythmic? Does it change?"
  ],
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, HX = N ? 190 : 230, HY = N ? 270 : 288, HR = N ? 150 : 186, cur = 0, pick = null, t = 0;
    /* the head from above, front up, the patient's right on the left */
    var hd = G(svg, ""); S("path", { d: "M" + (HX - 20) + " " + (HY - HR + 3) + "Q" + (HX - 6) + " " + (HY - HR - 24) + " " + HX + " " + (HY - HR - 24) + "Q" + (HX + 6) + " " + (HY - HR - 24) + " " + (HX + 20) + " " + (HY - HR + 3), fill: C.cream, stroke: C.slate, "stroke-width": 2.4, "stroke-linejoin": "round" }, hd); [-1, 1].forEach(function (s) { S("path", { d: "M" + (HX + s * (HR - 3)) + " " + (HY - 26) + "q" + s * 22 + " -8 " + s * 20 + " 22q-1 26 " + -s * 18 + " 26", fill: C.cream, stroke: C.slate, "stroke-width": 2.4, "stroke-linejoin": "round" }, hd); }); S("circle", { cx: HX, cy: HY, r: HR, fill: C.g0, stroke: C.slate, "stroke-width": 2.4 }, hd);
    var fieldId = F.uid("fd"), rg = S("radialGradient", { id: fieldId }, x.defs); [[0, .75], [.4, .42], [1, 0]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": C.crim, "stop-opacity": q[1] }, rg); }); var hc = F.uid("hc"); S("circle", { cx: HX, cy: HY, r: HR - 1 }, S("clipPath", { id: hc }, x.defs)); var fld = S("circle", { r: HR * .55, fill: "url(#" + fieldId + ")" }, S("g", { "clip-path": "url(#" + hc + ")" }, G(svg))), fldG = fld.parentNode.parentNode;
    function pos(s) { var a = (s <= 0 ? ANG[0] : s >= 4 ? ANG[4] : ANG[Math.floor(s)] + (ANG[Math.min(4, Math.floor(s) + 1)] - ANG[Math.floor(s)]) * (s - Math.floor(s))) * Math.PI / 180, r = HR * .86; return [HX + Math.cos(a) * r, HY + Math.sin(a) * r]; }
    [[-73, "Fp2"], [-36, "F8"], [0, "T8"], [36, "P8"], [73, "O2"]].forEach(function (q) { var a = q[0] * Math.PI / 180; S("circle", { cx: r1(HX - Math.cos(a) * HR * .86), cy: r1(HY + Math.sin(a) * HR * .86), r: 6, fill: C.white, stroke: C.g3, "stroke-width": 2 }, hd); });
    T(hd, HX - HR * .5, HY + 7, "right", { size: 20, fill: C.mut, a: "middle" }); T(hd, HX, HY - HR - 34, "front", { size: 20, fill: C.mut, a: "middle" });
    /* the four lines */
    var LX = N ? 470 : 600, LW = N ? 500 : 470, LY = N ? [150, 230, 310, 390] : [120, 222, 324, 426], lin = G(svg), rows = [0, 1, 2, 3].map(function (i) { var g = S("g", null, lin), a = pos(i), b = pos(i + 1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], o = [HX + (m[0] - HX) * 1.24, HY + (m[1] - HY) * 1.24]; var br = S("path", { d: "M" + r1(a[0]) + " " + r1(a[1]) + "Q" + r1(HX + (m[0] - HX) * 1.32) + " " + r1(HY + (m[1] - HY) * 1.32) + " " + r1(b[0]) + " " + r1(b[1]), fill: "none", stroke: C.blue, "stroke-width": 2.6 }, g); var ld = F.line(g, HX + (m[0] - HX) * 1.18, HY + (m[1] - HY) * 1.18, LX - 104, LY[i], C.g3, 1.5); return { g: g, br: br, ld: ld, t: T(g, LX - 14, LY[i] + 8, EL[i] + "–" + EL[i + 1], { size: 24, bold: true, fill: C.navy, a: "end" }), p: S("path", { fill: "none", stroke: C.ink, "stroke-width": 2.2, "stroke-linejoin": "round" }, g), y: LY[i] }; });
    EL.forEach(function (n, i) { var p = pos(i), a = ANG[i] * Math.PI / 180; S("circle", { cx: r1(p[0]), cy: r1(p[1]), r: 9, fill: C.white, stroke: C.navy, "stroke-width": 2.8 }, svg); T(svg, HX + Math.cos(a) * HR * .62, HY + Math.sin(a) * HR * .62 + 7, n, { size: 20, bold: true, fill: C.navy, a: "middle" }); });
    /* the spark */
    var sp = G(svg), spk = S("path", { d: "M0 -15L4.6 -4.6L15 0L4.6 4.6L0 15L-4.6 4.6L-15 0L-4.6 -4.6Z", fill: C.crim, stroke: C.white, "stroke-width": 2 }, sp), P, inp = S("circle", { r: 34, fill: "transparent" }, sp); inp.setAttribute("class", "stf-grab");
    x.drag(inp, function (p) { if (cur !== 2) return; var a = Math.atan2(p[1] - HY, Math.max(1, p[0] - HX)) * 180 / Math.PI, s = 0, i; for (i = 0; i < 4; i++) if (a >= ANG[i]) s = i + clamp((a - ANG[i]) / (ANG[i + 1] - ANG[i]), 0, 1); if (a < ANG[0]) s = 0; P.set({ s: clamp(s, .4, 3.6) }); });
    var ptr = G(svg), ptT = T(ptr, 0, 0, "", { size: 22, bold: true, fill: C.crimd, halo: true }), ell = S("ellipse", { rx: 34, ry: 60, fill: "none", stroke: C.crimd, "stroke-width": 2.6 }, ptr);
    function V(i, s) { return -Math.exp(-Math.pow((i - s) / .82, 2)); }                      /* voltage at electrode i, negative */
    function wv(u) { return Math.exp(-Math.pow(u / .055, 2)) - .34 * Math.exp(-Math.pow((u - .17) / .1, 2)); }
    function draw(v) {
      var p = pos(v.s); fld.setAttribute("cx", r1(p[0])); fld.setAttribute("cy", r1(p[1])); sp.setAttribute("transform", "translate(" + r1(p[0] + (p[0] - HX) * .0) + " " + r1(p[1]) + ")");
      rows.forEach(function (r, i) { var a = V(i, v.s) - V(i + 1, v.s), d = "", n = 460; for (var k = 0; k <= n; k++) { var u = k / n * 4, al = i === 3 ? 9 * Math.sin(2 * Math.PI * 9.6 * u + .8 * F.vnoise(u * 2, 4)) * (.7 + .5 * F.vnoise(u * 1.3, 8)) * (1 - .55 * v.a) : 0, q = 0; [.72, 1.9, 3.08].forEach(function (c) { q += wv(u - c); }); d += (k ? "L" : "M") + r1(LX + LW * k / n) + " " + r1(r.y + a * 74 * v.a * q + al + 5 * F.vnoise(u * 9, 20 + i) + 3 * F.vnoise(u * 23, 30 + i)); } r.p.setAttribute("d", d); });
      var lo = clamp(Math.round(v.s), 1, 3); F.say(ptT, "source under " + EL[lo]); ptT.setAttribute("x", LX + LW * .72 / 4 + 48); ptT.setAttribute("y", (LY[lo - 1] + LY[lo]) / 2 + 8); ell.setAttribute("cx", r1(LX + LW * .72 / 4)); ell.setAttribute("cy", (LY[lo - 1] + LY[lo]) / 2);
    }
    P = new F.Par(x.mv, { s: 2, a: 0 }, draw);
    /* choice */
    var CX = N ? 470 : 1140, CY = N ? 470 : 200, opts = ["both up", "both down", "toward each other"], bt = opts.map(function (q, i) { return x.over(N ? CX + i * 172 : CX, N ? CY : CY + i * 62, N ? 162 : 250, 48, q, function () { pick = i; bt.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); }); }, false, 20); });
    var ans = G(svg); [["F7–T7", "takes T7 away: it points down"], ["T7–P7", "starts from T7: it points up"]].forEach(function (q, i) { T(ans, N ? 470 : CX, (N ? 470 : 236) + i * (N ? 34 : 84), q[0], { size: 24, bold: true, fill: C.crimd }); T(ans, N ? 560 : CX, (N ? 470 : 264) + i * (N ? 34 : 84), q[1], { size: 20, w: N ? 420 : 300 }); });
    /* three kinds of page */
    var pat = G(svg), px = N ? 400 : 520, pw = N ? 580 : 560, py = N ? [110, 280, 450] : [104, 272, 440], NM = [["Slow, irregular", "a brain that is tired, drugged or hurt"], ["Same wave, same pace", "a sick brain; not yet a seizure"], ["It changes", "speed, height and place: a seizure"]], pg = py.map(function (y, i) { var g = G(pat); T(g, N ? px : px + pw + 40, N ? y - 54 : y - 2, NM[i][0], { size: 24, bold: true, fill: i === 2 ? C.crimd : C.navy }); T(g, N ? px + F.textW(NM[i][0], 24, true) + 14 : px + pw + 40, N ? y - 54 : y + 26, NM[i][1], { size: 20, w: N ? 400 : 330 }); return g; });
    (function () {
      function strip(g, y, fn, col) { var d = "", n = 1500; for (var k = 0; k <= n; k++) { var u = k / n * 15; d += (k ? "L" : "M") + r1(px + pw * k / n) + " " + r1(y - fn(u)); } S("path", { d: d, fill: "none", stroke: col, "stroke-width": 1.7, "stroke-linejoin": "round" }, g); }
      strip(pg[0], py[0], function (u) { return 30 * F.vnoise(u * 1.5, 3) + 12 * F.vnoise(u * 3.2, 9) + 4 * F.vnoise(u * 11, 5); }, C.ink); strip(pg[1], py[1], function (u) { var q = u % 1; return 44 * Math.exp(-Math.pow((q - .3) / .05, 2)) - 22 * Math.exp(-Math.pow((q - .52) / .12, 2)) + 5 * F.vnoise(u * 5, 13); }, C.ink);
      var ph = 0, last = 0, tb = []; for (var k = 0; k <= 1500; k++) { var u = k / 100, f = u < 1.5 ? 0 : F.lerp(6, 1.8, Math.pow(Math.min(1, (u - 1.5) / 11.6), .7)); ph += f / 100; tb.push(ph); } strip(pg[2], py[2], function (u) { var a = u < 1.5 || u > 13.2 ? 0 : F.smooth((u - 1.5) / 1.4) * F.lerp(10, 52, clamp((u - 1.5) / 9.5, 0, 1)) * (1 - F.smooth((u - 12.9) / .3)); return a * F.EEG.wave(tb[Math.round(u * 100)] || 0, 2) * -1 + (u > 13.2 ? 10 : 4) * F.vnoise(u * (u > 13.2 ? 2 : 7), 17); }, C.crim);
      py.forEach(function (y, i) { F.line(pg[i], px, y + 62, px + pw, y + 62, C.g2, 1.5); }); [1, 2].forEach(function (i) { T(pg[i], px + pw, py[i] + 88, "15 seconds", { size: 20, fill: C.mut, a: "end" }); });
    })();
    return { step: function (n, anim) {
      cur = n; x.show(lin, n < 3); rows.forEach(function (r, i) { x.show(r.g, n === 0 || n >= 3 ? 1 : i === 1 || i === 2 || n === 2 ? 1 : .35); r.p.setAttribute("stroke", (n === 2) ? C.ink : C.ink); r.br.setAttribute("stroke", n === 1 && (i === 1 || i === 2) ? C.crim : C.blue); });
      x.show(fldG, n === 1 || n === 2); x.show(sp, n === 1 || n === 2); x.show(ptr, n === 2); x.show(ans, n === 2); x.show(pat, n >= 3); pg.forEach(function (g, i) { x.show(g, i < 2 ? (n === 4 ? .4 : 1) : n === 4 ? 1 : 0); }); bt.forEach(function (b) { b.classList.toggle("stf-hid", n !== 1); });
      var to = { s: 2, a: n === 2 ? 1 : 0 }; if (anim) P.to(to, 700); else P.set(to);
    } };
  }
});
})();

/* ================================================================ status-hour: her recording, read by the room
   part "read"  : one seizure from quiet to quiet. The room says "now", then the marks appear.
   part "drugs" : 08:50 to 10:05. What each drug did, on the page and on the strip of the whole recording. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, E = F.EEG, lerp = F.lerp, clamp = F.clamp, r1 = F.r1;
var READ = [
  "Her recording, 08:51 to 08:53, four times faster than life. <b>Say “now” when it starts, and “now” when it is over.</b>",
  "<b>It starts here.</b> Behind the left ear the lines fall into step, 3 waves a second. The points turn toward each other at P7: the source lies under it.",
  "<b>Twenty seconds later</b> the left front joins in. Only now does the right face begin to twitch, one beat for each wave.",
  "<b>After forty seconds</b> the right side sees it too. On the left the waves are taller and faster than at the start.",
  "<b>It slows down, stumbles and stops.</b> 69 seconds. What is left is flat, then slow, on the left side. Most people wake up from here. She does not.",
  "Speed, shape and place changed: a rhythm that <b>evolves</b> is a seizure. Four of them fill 75% of these six minutes. The EEG rule for status asks for 20% of an hour, or 10 minutes on end [@Hirsch2021]."
];
var DRUG = [
  "08:55. Seizures fill 75% of the record. Lorazepam 4 mg is drawn up, a full dose for 74 kg. <b>What do you expect to see, on the page and in the bed?</b>",
  "<b>Lorazepam, 08:56.</b> From 08:58 the rhythm slows and breaks into pieces; the small fast waves over the front are the drug. Glasgow 7. <b>The page looks better, the patient does not.</b>",
  "<b>09:02. The pieces run together again</b>, in the same place, six minutes after the dose. The next drug is already running: nobody waited to see whether the first would hold.",
  "<b>Levetiracetam, 09:00 to 09:10.</b> Shorter seizures, further apart: 70% becomes 40%. This one stays on the left and never reaches the face. Look at her, then at the page.",
  "<b>Fosphenytoin, from 09:25.</b> The waves are slower and lower, 30% of the record. The price at 09:31: pressure 96/54, sinus rhythm 92. <b>What do you do with the drug?</b>",
  "Half the rate and 250 mL of fluid: 112/66 at 09:40, all of the dose in. <b>09:52, the last seizure ends</b>, 2 hours 57 minutes after the first sign in the kitchen, eight minutes before the limit for the tube.",
  "10:02. Slow waves over the left temple, a sharp wave now and then, no rhythm. In the first hour seizures took <b>37%</b>. The electrodes stay on for 24 hours."
];
/* page, readings and end of the strip in each state of the second part */
var D = [
  { t: 303, now: 345, gcs: "8", o2: "98%", co: "39", bp: "150/84", sh: "75%" }, { t: 551, now: 700, gcs: "7", o2: "96%", co: "44", bp: "140/78", sh: "broken up" }, { t: 721, now: 1140, gcs: "7", o2: "96%", co: "44", bp: "138/78", sh: "70%" },
  { t: 1826, now: 2060, gcs: "8", o2: "97%", co: "43", bp: "134/76", sh: "40%" }, { t: 2478, now: 3240, gcs: "8", o2: "97%", co: "44", bp: "96/54", sh: "30%", low: 1 }, { t: 3713, now: 3760, gcs: "8", o2: "98%", co: "42", bp: "116/70", sh: "15%" }, { t: 4318, now: 4500, gcs: "8", o2: "98%", co: "42", bp: "118/70", sh: "none" }
];
var TX = [{ a: 360, b: 480, n: "Lorazepam", d: "4 mg", s: 1 }, { a: 600, b: 1200, n: "Levetiracetam", d: "4,440 mg", s: 2 }, { a: 2100, b: 2940, n: "Fosphenytoin", d: "1,480 mg PE", s: 4 }];
F.define("status-hour", {
  size: function (N, o) { return N ? [1000, 760] : [1456, o && o.part === "drugs" ? 572 : 560]; }, steps: function (o) { return o.part === "drugs" ? 6 : 5; },
  aria: "EEG page with ten channels and the muscle of the right face, and a strip of the whole recording below it",
  caps: function (n, x) { return (x.o.part === "drugs" ? DRUG : READ)[n]; },
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, part = x.o.part === "drugs" ? 1 : 0, cur = 0, id = F.uid("h"), RK = window.RigKit;
    var PX = 136, PW = N ? W - PX - 8 : 910, PY = 14, PH = N ? 366 : part ? 372 : 352, pg = new E.Page(x, svg, [PX, PY, PW, PH], { len: 10, uv: .31 });
    if (!E.K()) { T(svg, PX, 80, "The recording needs engine/neurophys.js.", { size: 22 }); return { step: function () {} }; }
    if (!part) pg.win = [74, 100];
    /* the time under the page */
    var tm = G(svg, ""), tx0 = T(tm, PX, PY + PH + 26, "", { size: 20, fill: C.mut, tab: true }), tx1 = T(tm, PX + PW, PY + PH + 26, "", { size: 20, fill: C.mut, a: "end", tab: true }); T(tm, PX + PW / 2, PY + PH + 26, "10 seconds of a simulated recording", { size: 20, fill: C.mut, a: "middle" });
    /* her face, beating with the page */
    var fx = N ? 170 : 1258, fy = N ? 520 : 118, fk = N ? .15 : .172, gr = S("linearGradient", { id: id + "g", x1: 0, y1: 0, x2: 0, y2: 1 }, x.defs); [[0, 1], [.82, 1], [1, 0]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": "#fff", "stop-opacity": q[1] }, gr); });
    var fh = N ? 210 : 262, fyt = N ? fy - 118 : 0, ms = S("mask", { id: id, maskUnits: "userSpaceOnUse", x: 0, y: fyt, width: W, height: fh }, x.defs); S("rect", { x: 0, y: fyt, width: W, height: fh, fill: "url(#" + id + "g)" }, ms);
    var head = RK && RK.Head ? RK.Head(S("g", { transform: "translate(" + fx + " " + (fy + 6) + ") scale(" + fk + ")" }, S("g", { mask: "url(#" + id + ")" }, svg)), RK.personOf({ person: "status" }), { mode: "rig", glasses: false, wear: "gown" }) : null, last = -1;
    function pose(j) { if (!head || Math.abs(j - last) < .004) return; last = j; function s(q) { return { c: 1, sq: .62 * q, lo: .6 * q, brow: -.05, fore: 1, smile: .05 + .36 * q, raise: .34 * q, fold: 1 }; } head.set({ yaw: 0, pitch: 0, R: s(j), L: s(0) }); }
    T(svg, fx - (N ? 128 : 150), fyt + 24, "R", { size: 20, bold: true, fill: C.navy, a: "middle" }); T(svg, fx + (N ? 128 : 150), fyt + 24, "L", { size: 20, bold: true, fill: C.navy, a: "middle" });
    var clk = T(svg, N ? 330 : fx, N ? 470 : 296, "", { size: 40, ser: true, fill: C.navy, a: N ? null : "middle", tab: true }), sub = T(svg, N ? 330 : fx, N ? 500 : 324, "", { size: 20, fill: C.mut, a: N ? null : "middle" });

    /* ---------- the strip */
    var SX = PX, SW = W - PX - 16, SY = N ? 652 : part ? 482 : 432, strip = G(svg, "");
    /* ---------- part "read" */
    if (!part) {
      var A = 80, B = 172, X = function (t) { return SX + (t - A) / (B - A) * SW; }, lanes = [["Left temple", ["T7", "P7"], C.ink], ["Left front", ["F3", "C3"], C.ink], ["Right side", ["T8", "P8"], C.ink], ["Right face", "emg", C.crimd]], LH = N ? 24 : 25, y0 = SY;
      var paths = [], cp = S("clipPath", { id: id + "p" }, x.defs), cr = S("rect", { x: SX - 2, y: y0 - 6, width: 0, height: 120 }, cp), inkG = S("g", { "clip-path": "url(#" + id + "p)" }, strip);
      lanes.forEach(function (q, i) { var y = y0 + LH * (i + .5); T(strip, SX - 10, y + 7, q[0], { size: 20, a: "end", fill: q[2] }); paths.push(S("path", { fill: "none", stroke: q[2], "stroke-width": 1.2, "stroke-linejoin": "round" }, inkG)); });
      F.line(strip, SX, y0 + LH * 4 + 4, SX + SW, y0 + LH * 4 + 4, C.g3, 1.5);
      var env = function () { pg.need(80); var R = pg.R; if (!R) return; lanes.forEach(function (q, i) { var d = E.chan(R, q[1]), y = y0 + LH * (i + .5), n = Math.round(SW / 1.6), s = "", k = q[1] === "emg" ? LH * .5 / 260 : LH * .5 / (i < 2 ? 78 : 46); for (var j = 0; j < n; j++) { var a = R.it(A + (B - A) * j / n), b = R.it(A + (B - A) * (j + 1) / n), lo = 1e9, hi = -1e9; for (var m = a; m < b; m++) { if (d[m] < lo) lo = d[m]; if (d[m] > hi) hi = d[m]; } lo = clamp(lo * k, -LH * .48, LH * .48); hi = clamp(hi * k, -LH * .48, LH * .48); s += (j ? "L" : "M") + r1(SX + SW * j / n) + " " + r1(y + (j % 2 ? hi : lo)); } paths[i].setAttribute("d", s); }); };
      var win = F.rect(strip, 0, y0 - 6, 10, LH * 4 + 10, "none", C.navy, 2.4), said = G(svg), mk = G(svg), SG = E.SZ[1], K1 = [[SG[0], "starts"], [SG[0] + 20, "20 s"], [SG[0] + 40, "40 s"], [SG[1], "stops"]], kt = K1.map(function (q) { var g = G(mk); F.line(g, X(q[0]), y0 - 8, X(q[0]), y0 + LH * 4 + 4, C.crim, 2.4); T(g, X(q[0]), y0 - 14, q[1], { size: 20, bold: true, fill: C.crimd, a: "middle", halo: true }); return g; }), calls = [];
      var six = G(svg), six0 = 0, six1 = 360, X6 = function (t) { return SX + t / 360 * SW; }; [0, 1, 2, 3].forEach(function (i) { var z = E.SZ[i]; F.rect(six, X6(z[0]), y0 + 8, X6(z[1]) - X6(z[0]), 48, C.crim); T(six, (X6(z[0]) + X6(z[1])) / 2, y0 + 40, Math.round(z[1] - z[0]) + " s", { size: 22, bold: true, fill: C.white, a: "middle", tab: true }); }); F.line(six, SX, y0 + 58, SX + SW, y0 + 58, C.navy, 2); [0, 1, 2, 3, 4, 5, 6].forEach(function (m) { T(six, X6(m * 60), y0 + 84, "08:" + (50 + m), { size: 20, fill: C.mut, a: m ? m === 6 ? "end" : "middle" : "start", tab: true }); }); T(six, SX - 10, y0 + 40, "Seizures", { size: 20, bold: true, fill: C.crimd, a: "end" });
      var BX = N ? 560 : 1096, BY = N ? 446 : 344, bs = x.over(BX, BY, 158, 40, "It starts", function () { calls[0] = tNow; drawCalls(); }), be = x.over(BX + 170, BY, 158, 40, "It is over", function () { calls[1] = tNow; drawCalls(); }), play = x.over(BX, BY + 48, 328, 36, "Run it again", function () { calls = []; drawCalls(); go(84); });
      var tNow = 90, running = false;
      var drawCalls = function () { while (said.firstChild) said.removeChild(said.firstChild); calls.forEach(function (t, i) { if (t == null) return; S("path", { d: "M" + r1(X(t)) + " " + (y0 + LH * 4 + 6) + "l-7 12h14Z", fill: C.navy }, said); T(said, X(t) + 14, y0 + LH * 4 + 22, i ? "you: over" : "you: starts", { size: 20, bold: true, fill: C.navy, halo: true }); }); };
      var showAt = function (t0, o) { pg.draw(t0, o); tx0.textContent = E.clock(t0); tx1.textContent = E.clock(t0 + 10); win.setAttribute("x", r1(X(t0))); win.setAttribute("width", r1(X(t0 + 10) - X(t0))); };
      var go = function (t) { tNow = t; running = true; };
      x.mv.loop(function (dt) { if (!running) { if (cur > 0 && cur < 5) { live += dt; var u = P0[cur] + 2 + (live % 7); pose(E.jerk(u)); } return; } tNow = Math.min(172, tNow + dt * 4); cr.setAttribute("width", r1(Math.max(0, X(tNow) - SX + 2))); showAt(tNow - 10); clk.textContent = E.clock(tNow); pose(E.jerk(tNow)); if (tNow >= 172) running = false; });
      var live = 0, P0 = [0, 88.5, 107.5, 127.5, 153, 153], marks = G(svg);
      svg.addEventListener("click", function (e) { if (!running) return; var p = x.pt(e); if (p[1] < y0 - 10) { calls[calls[0] == null ? 0 : 1] = tNow; drawCalls(); } });
      var MK = function (n) {
        while (marks.firstChild) marks.removeChild(marks.firstChild); if (n < 1 || n > 4) return; var a = E.SZ[1][0], g = marks;
        if (n === 1) { var p = pg.tip("T7-P7", a + 5.2, .17, false), q = pg.tip("P7-O1", a + 5.2, .17, true), cx = (p[0] + q[0]) / 2, cy = (pg.row("T7-P7").y + pg.row("P7-O1").y) / 2; S("ellipse", { cx: r1(cx), cy: r1(cy), rx: 21, ry: 40, fill: "none", stroke: C.crimd, "stroke-width": 2.6 }, g); T(g, Math.min(cx + 60, PX + PW - 6), pg.row("C3-P3").y + 8, "points toward each other at P7", { size: 22, bold: true, fill: C.crimd, halo: true, a: "end" }); F.line(g, pg.X(a), PY + 2, pg.X(a), PY + PH - 4, C.crim, 2, "6 5"); }
        if (n === 2) { F.line(g, pg.X(a + 20), PY + 2, pg.X(a + 20), PY + PH - 4, C.crim, 2, "6 5"); T(g, pg.X(a + 20) + 8, pg.row("emg").y - 26, "the face joins in", { size: 22, bold: true, fill: C.crimd, halo: true }); }
        if (n === 3) F.line(g, pg.X(a + 40), PY + 2, pg.X(a + 40), PY + PH - 4, C.crim, 2, "6 5");
        if (n === 4) { F.line(g, pg.X(E.SZ[1][1]), PY + 2, pg.X(E.SZ[1][1]), PY + PH - 4, C.crim, 2, "6 5"); }
      };
      var HOT = function (n) { var a = E.SZ[1][0], b = E.SZ[1][1], o = []; if (n === 1) [["F7", "T7"], ["T7", "P7"], ["P7", "O1"]].forEach(function (c) { o.push([c.join("-"), a, 200]); }); if (n === 2) { ["F3-C3", "C3-P3"].forEach(function (c) { o.push([c, a + 19, 200]); }); o.push(["emg", a + 19, 200]); } if (n === 3) ["T8-P8", "P8-O2", "F8-T8"].forEach(function (c) { o.push([c, a + 39, 200]); }); if (n === 4) ["F7-T7", "T7-P7", "P7-O1", "F3-C3", "C3-P3"].forEach(function (c) { o.push([c, 0, b]); }); return o; };
      setTimeout(function () { env(); if (cur === 0 && !x.still) go(84); }, 30);
      return { step: function (n, anim) {
        cur = n; running = false; live = 0; x.show(said, n < 5); kt.forEach(function (g, i) { x.show(g, n > i && n < 5); }); x.show(mk, n > 0 && n < 5); x.show(strip, n < 5); x.show(six, n === 5); [play, bs, be].forEach(function (b) { b.classList.toggle("stf-hid", n !== 0); });
        if (n === 0) { cr.setAttribute("width", 0); MK(0); showAt(74); clk.textContent = E.clock(84); F.say(sub, "four times life"); if (x.still) { cr.setAttribute("width", SW + 4); showAt(120); } else if (anim) go(84); return; }
        cr.setAttribute("width", SW + 4); var k = Math.min(n, 4), t0 = P0[k], from = pg.t0, end = function () { showAt(t0, { hot: n < 5 ? HOT(k) : [] }); MK(n); x.show(marks, 1); };
        clk.textContent = E.clock(t0 + (n === 1 ? 3.3 : n === 4 ? 7.8 : 4.3)); F.say(sub, ["", "start", "20 s later", "40 s after the start", "the end", "the end"][n]); x.show(marks, 0);
        if (anim && Math.abs(from - t0) < 60) x.mv.tween(700, function (q) { if (q < 1) showAt(lerp(from, t0, q)); else end(); }); else end();
      } };
    }
    /* ---------- part "drugs" */
    var XS = function (t) { return SX + t / E.DUR * SW; }, yb = SY + 44, st = strip, blocks = [], faces = [], cover;
    [0, 600, 1200, 1800, 2400, 3000, 3600, 4200].forEach(function (t, i) { F.line(st, XS(t), yb, XS(t), yb + 6, C.navy, 1.5); T(st, XS(t), yb + 27, E.clock(t).slice(0, 5), { size: 20, fill: C.mut, a: i ? "middle" : "start", tab: true }); }); F.line(st, SX, yb, SX + SW, yb, C.navy, 2);
    T(st, SX - 10, yb - 14, "Seizures", { size: 20, bold: true, fill: C.crimd, a: "end" }); T(st, SX - 10, yb - 50 + (N ? 0 : 2), "Face", { size: 20, fill: C.mut, a: "end" });
    E.SZ.forEach(function (z) { var g = G(st), f = G(st); F.rect(g, XS(z[0]), yb - 34, Math.max(4, XS(z[1]) - XS(z[0])), 33, C.crim); if (z[2]) for (var t = z[0] + 22; t < z[1]; t += 10) F.line(f, XS(t), yb - 48, XS(t), yb - 48 - 10 * z[2], C.crimd, 2); blocks.push([z, g]); faces.push([z, f]); });
    var fr = G(st); for (var t = E.FRAG[0] + 14; t < E.FRAG[1]; t += 34) F.rect(fr, XS(t), yb - 12, 3, 11, C.crim);
    var tx = TX.map(function (q) { var g = G(st), y = yb - 66; F.rect(g, XS(q.a), y - 9, Math.max(6, XS(q.b) - XS(q.a)), 9, C.blue); T(g, q.s === 1 ? XS(q.b) + 2 : XS(q.a), y - 17, q.n + " " + q.d, { size: 20, bold: true, fill: C.blue, halo: true, tab: true, a: q.s === 1 ? "end" : null }); return g; }), frT = T(G(st), XS(E.FRAG[1]) + 6, yb - 10, "broken up", { size: 20, fill: C.crimd });
    var cursor = S("path", { fill: C.navy }, svg), rows = [["Glasgow", "gcs"], ["Pressure", "bp"], ["Saturation", "o2"], ["End-tidal CO₂", "co"]], vals = {}, RX = N ? 560 : 1096, RY = N ? 446 : 344, RW = N ? 420 : 344;
    rows.forEach(function (q, i) { var rx = N ? RX : RX, y = RY + i * (N ? 34 : 0), cx = N ? 0 : i % 2 * 176, cy = N ? 0 : Math.floor(i / 2) * 30; if (N) { T(svg, rx, y, q[0], { size: 20, fill: C.mut }); vals[q[1]] = T(svg, rx + RW, y, "", { size: 22, bold: true, fill: C.navy, a: "end", tab: true }); } });
    if (!N) { [["GCS", "gcs", 0, 0], ["BP", "bp", 1, 0]].forEach(function (q) { var xx = RX + q[2] * 150; T(svg, xx, RY + 22, q[0], { size: 20, fill: C.mut }); vals[q[1]] = T(svg, xx + 52 - q[2] * 12, RY + 22, "", { size: 22, bold: true, fill: C.navy, tab: true }); }); vals.o2 = vals.co = null; T(svg, RX, RY + 54, "SpO₂", { size: 20, fill: C.mut }); vals.o2 = T(svg, RX + 60, RY + 54, "", { size: 22, bold: true, fill: C.navy, tab: true }); T(svg, RX + 150, RY + 54, "EtCO₂", { size: 20, fill: C.mut }); vals.co = T(svg, RX + 218, RY + 54, "", { size: 22, bold: true, fill: C.navy, tab: true }); }
    F.say(sub, ""); var P = new F.Par(x.mv, { s: 0 }, function (v) { blocks.forEach(function (q) { x.show(q[1], q[0][0] < v.s ? 1 : 0); }); faces.forEach(function (q) { x.show(q[1], q[0][0] + 20 < v.s ? 1 : 0); }); x.show(fr, v.s > 560 ? 1 : 0); }), t0 = 0, tick = 0;
    function page(t, live) { pg.draw(t, live == null ? null : { upto: t + live }); tx0.textContent = E.clock(t); tx1.textContent = E.clock(t + 10); cursor.setAttribute("d", "M" + r1(XS(t + 5)) + " " + (yb + 1) + "l-7 -12h14Z"); }
    svg.addEventListener("click", function (e) { var p = x.pt(e); if (p[1] > yb - 60 && p[0] > SX) { var t = clamp((p[0] - SX) / SW * E.DUR, 0, P.v.s); t0 = clamp(Math.floor(t / 5) * 5, 0, E.DUR - 12); page(t0); clk.textContent = E.clock(t0 + 5); tick = 0; } }); strip.style.cursor = "pointer";
    x.mv.loop(function (dt) { tick += dt; var u = t0 + (tick % 10); pose(E.jerk(u)); });
    return { step: function (n, anim, prev) {
      cur = n; var d = D[n], a = prev >= 0 && prev < n ? D[prev] : null; tx.forEach(function (g, i) { x.show(g, TX[i].s <= n ? 1 : 0); }); x.show(frT.parentNode, n === 1);
      function fin() { t0 = d.t; tick = 0; page(d.t); clk.textContent = E.clock(d.t + 5).slice(0, 5); F.say(vals.gcs, d.gcs); F.say(vals.bp, d.bp); F.say(vals.o2, d.o2); F.say(vals.co, d.co); vals.bp.setAttribute("fill", d.low ? C.crimd : C.navy); F.say(sub, d.sh === "none" ? "no seizure" : d.sh === "broken up" ? "rhythm broken up" : "seizures: " + d.sh); }
      if (anim && a) { var k = 0, m = 7; P.to({ s: d.now }, 1300); for (k = 1; k < m; k++) (function (k) { x.mv.after(k * 170, function () { t0 = lerp(a.t, d.t, k / m); page(Math.round(t0)); clk.textContent = E.clock(t0).slice(0, 5); }); })(k); x.mv.after(m * 170, fin); }
      else { P.set({ s: d.now }); fin(); }
    } };
  }
});
})();

/* ================================================================ status-doses: seven syringes, drawn to one scale
   Every barrel has its full first dose for this weight at the same place, so a short column of fluid is a short dose. Fact sheet section 4, dossier section 11 C. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, lerp = F.lerp, mix = F.mix, r1 = F.r1;
/* full first dose for a weight in kg, and the rule in words */
var FULL = {
  mdz: function (w) { return w > 40 ? 10 : 5; }, lzp: function (w) { return Math.min(4, Math.round(w) / 10); }, lev: function (w) { return Math.min(4500, 60 * w); }, fos: function (w) { return Math.min(1500, 20 * w); }
};
var RULE = { mdz: "10 mg above 40 kg", lzp: "0.1 mg/kg, at most 4 mg", lev: "60 mg/kg, at most 4,500 mg", fos: "20 mg/kg, at most 1,500 mg" };
var D = [
  { t: "07:06", m: 11, k: "mdz", n: "Midazolam", r: "into the muscle", g: 5 }, { t: "07:22", m: 27, k: "lzp", n: "Lorazepam", r: "into the vein", g: 1 }, { t: "07:29", m: 34, k: "lzp", n: "Lorazepam", r: "into the vein", g: 1 }, { t: "07:40", m: 45, k: "lev", n: "Levetiracetam", r: "into the vein", g: 500 },
  { t: "08:56", m: 121, k: "lzp", n: "Lorazepam", r: "into the vein", g: 4 }, { t: "09:00", m: 125, k: "lev", n: "Levetiracetam", r: "into the vein", g: 4440 }, { t: "09:25", m: 150, k: "fos", n: "Fosphenytoin", r: "into the vein", g: 1480 }
];
function mg(v, k) { var u = k === "fos" ? " mg PE" : " mg"; return (v >= 1000 ? Math.floor(v / 1000) + "," + ("00" + Math.round(v % 1000)).slice(-3) : String(Math.round(v * 10) / 10)) + u; }
function nice(max) { var e = [.5, 1, 2, 5, 500, 1000, 2000], i; for (i = 0; i < e.length; i++) if (max / e[i] <= 4.01) return e[i]; return 2000; }

F.define("status-doses", {
  size: function (N) { return N ? [1000, 620] : [1456, 516]; }, steps: 5,
  aria: "Syringes drawn to one scale: the doses of seizure medicine, the clock time of each, and the full first dose for the patient's weight",
  caps: [
    "She weighs 74 kg and she is still convulsing. <b>Draw up a full first dose of each drug:</b> drag the plungers.",
    "The full first doses. Lorazepam may be repeated once after a few minutes [@Glauser2016]. Levetiracetam goes by weight, up to a ceiling [@Vossler2020]. <b>Try another weight.</b>",
    "What she was given in the first 45 minutes: a half, a quarter, a quarter and a ninth of a full dose [@Sathe2021 @Glauser2016 @Vossler2020].",
    "She is no exception. Among 460 patients whose seizures outlasted the first drug, about four in five first doses were below the guideline [@Sathe2021].",
    "People hold back because of the breathing. In the ambulance trial it went the other way: the seizure harms breathing more than the drug does [@Alldredge2001].",
    "The first full dose came at minute 121, after the EEG. Then three in half an hour, each by the weight on the bed scale."
  ],
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, wt = 74, guess = [0, 0, 0, 0], X0 = N ? 330 : 372, FL = N ? 236 : 330, LB = FL * 4 / 3, ROD = LB + 20, RX = N ? 0 : 1168, cur = 0;
    var top = G(svg), rows = [], full = G(svg), P;
    /* header words */
    T(top, 0, 24, "Clock", { size: 20, fill: C.mut }); T(top, 100, 24, "Drug", { size: 20, fill: C.mut });
    var hFull = T(full, X0 + FL, 24, "a full first dose for 74 kg", { size: 20, bold: true, fill: C.blue, a: "middle" }), fl = F.line(full, X0 + FL, 34, X0 + FL, x.H - 30, C.blue, 2.4);
    function syringe(g) {
      var q = { needle: S("path", { fill: "none", stroke: C.g3, "stroke-width": 2.6, "stroke-linecap": "round" }, g), hub: S("path", { fill: C.g1, stroke: C.slate, "stroke-width": 2, "stroke-linejoin": "round" }, g), back: S("path", { fill: mix(C.white, C.g1, .25) }, g), fluid: S("path", {}, g), glint: S("path", { fill: C.white, "fill-opacity": .32 }, g), rod: S("path", { fill: mix(C.g1, C.white, .35), stroke: C.slate, "stroke-width": 1.8, "stroke-linejoin": "round" }, g), rib: S("path", { fill: "none", stroke: C.g3, "stroke-width": 1.5 }, g), stop: S("path", { fill: C.slate, stroke: C.navy, "stroke-width": 1.8, "stroke-linejoin": "round" }, g), barrel: S("path", { fill: "none", stroke: C.slate, "stroke-width": 2.4, "stroke-linejoin": "round" }, g), flange: S("path", { fill: C.g1, stroke: C.slate, "stroke-width": 2, "stroke-linejoin": "round" }, g), tick: S("path", { fill: "none", stroke: C.slate, "stroke-width": 1.5 }, g), tl: [0, 1, 2, 3].map(function () { return T(g, 0, 0, "", { size: 20, fill: C.mut, a: "middle", tab: true }); }) };
      return q;
    }
    D.forEach(function (d, i) {
      var g = G(svg), r = { g: g, d: d, i: i }; rows.push(r); r.y = 0; r.v = 0;
      r.clock = T(g, 0, -4, d.t, { size: 24, bold: true, fill: C.navy, tab: true }); r.min = T(g, 0, 22, "minute " + d.m, { size: 20, fill: C.mut, tab: true }); T(g, 100, -4, d.n, { size: 24, bold: true, fill: C.navy }); T(g, 100, 22, d.r, { size: 20, fill: C.mut });
      r.s = syringe(g); r.ask = G(g); r.askT = T(r.ask, N ? X0 : RX, N ? -30 : 8, "", { size: 24, bold: true, fill: C.navy, tab: true });
      r.rule = G(g); r.ruleT = T(r.rule, N ? X0 + LB + 26 : RX, N ? -30 : -4, "", { size: 24, bold: true, fill: C.blue, tab: true }); r.ruleS = T(r.rule, N ? X0 + LB + 26 : RX, N ? -30 : 22, "", { size: 20, fill: C.mut });
      r.got = G(g); r.gotT = T(r.got, N ? X0 : RX, N ? -30 : -4, "", { size: 24, bold: true, fill: C.crimd, tab: true }); r.gotS = T(r.got, N ? X0 : RX, N ? -30 : 22, "", { size: 20, fill: C.mut, tab: true });
      r.you = S("path", { fill: C.navy, stroke: "none" }, G(g)); r.youG = r.you.parentNode;
      if (i < 4) r.inp = x.ghost(0, 0, 10, 10, 0, 100, 1, 0, "Dose of " + d.n.toLowerCase() + " at " + d.t, function (v) { guess[i] = v / 100 * FULL[d.k](wt) * 4 / 3; if (d.k !== "lev" && d.k !== "fos") guess[i] = Math.round(guess[i] * 2) / 2; else guess[i] = Math.round(guess[i] / 50) * 50; r.v = guess[i]; paint(P.v); });
    });
    /* side panels of steps 3 and 4 */
    var side = G(svg), sideX = N ? 640 : 1168, s3 = G(side), s4 = G(side);
    (function () {
      [["Lorazepam", 81], ["Midazolam", 76]].forEach(function (q, k) {
        var x0 = sideX + (N ? k * 176 : k * 150), y0 = N ? 400 : 120, c = N ? 14 : 12.4; T(s3, x0, y0 - 16, q[0], { size: 20, bold: true, fill: C.navy });
        for (var i = 0; i < 100; i++) F.rect(s3, x0 + (i % 10) * c, y0 + Math.floor(i / 10) * c, c - 2.6, c - 2.6, i < q[1] ? C.crim : C.g1);
        T(s3, x0, y0 + c * 10 + 34, q[1] + "%", { size: 34, fill: C.crimd, ser: true });
      });
      T(s3, sideX, N ? 342 : 62, "First dose below the guideline", { size: 20, bold: true, w: 300, fill: C.ink }); T(s3, sideX, N ? 624 : 330, "460 patients in the ESETT trial", { size: 20, fill: C.mut, w: 290 });
      var bx = sideX, by = N ? 400 : 128, bw = N ? 250 : 210; T(s4, bx, N ? 342 : 62, "Trouble with breathing or circulation", { size: 20, bold: true, w: 290 });
      [["Lorazepam", 10.6, C.blue], ["Diazepam", 10.3, C.sky], ["Placebo", 22.5, C.g3]].forEach(function (q, k) { var y = by + k * (N ? 58 : 74); T(s4, bx, y, q[0], { size: 20 }); F.rect(s4, bx, y + 9, bw * q[1] / 22.5, 20, q[2]); T(s4, bx + bw * q[1] / 22.5 + 10, y + 26, q[1].toFixed(1) + "%", { size: 20, bold: true, tab: true }); });
      T(s4, bx, N ? 590 : 364, "205 adults, p = 0.08", { size: 20, fill: C.mut, w: 290 });
    })();
    var later = G(svg), cut = F.line(later, 0, 0, W, 0, C.hair, 1.5), cutT = T(later, 0, 0, "", { size: 20, fill: C.mut });

    function paint(v) {
      var h4 = N ? 142 : 112, h7 = N ? 82 : 70;
      rows.forEach(function (r, i) {
        var d = r.d, y = i < 4 ? lerp(90 + h4 * i, 62 + h7 * i, v.k) : 62 + h7 * i + (N ? 28 : 26), h = lerp(N ? 21 : 23, 16, v.k), f = FULL[d.k](wt), mx = f * 4 / 3, val = r.v, xs = X0 + 3 + F.clamp(val / mx, 0, 1) * (LB - 18), q = r.s, xe = xs + ROD, kk = i < 4 ? 1 : v.b; r.y = y;
        var sh = v.tight; r.g.setAttribute("transform", "translate(0 " + r1(y) + ")");
        q.needle.setAttribute("d", "M" + (X0 - 58) + " 0H" + (X0 - 24)); q.hub.setAttribute("d", "M" + (X0 - 25) + " -5L" + (X0 - 10) + " -8V-5H" + X0 + "V5H" + (X0 - 10) + "V8L" + (X0 - 25) + " 5Z");
        var bar = "M" + (X0 + 5) + " " + r1(-h) + "H" + r1(X0 + LB) + "V" + r1(h) + "H" + (X0 + 5) + "Q" + X0 + " " + r1(h) + " " + X0 + " " + r1(h - 5) + "V" + r1(-h + 5) + "Q" + X0 + " " + r1(-h) + " " + (X0 + 5) + " " + r1(-h) + "Z";
        q.back.setAttribute("d", bar); q.barrel.setAttribute("d", bar); q.flange.setAttribute("d", "M" + r1(X0 + LB - 1) + " " + r1(-h - 8) + "h8V" + r1(h + 8) + "h-8Z");
        q.fluid.setAttribute("d", "M" + (X0 + 1) + " " + r1(-h + 1.4) + "H" + r1(xs) + "V" + r1(h - 1.4) + "H" + (X0 + 1) + "Z"); q.fluid.setAttribute("fill", mix(cur < 2 ? C.sky : i < 4 ? C.crim : C.blue, C.white, cur < 2 ? .4 : .18)); q.glint.setAttribute("d", "M" + (X0 + 4) + " " + r1(-h + 4) + "H" + r1(Math.max(X0 + 4, xs)) + "v5H" + (X0 + 4) + "Z");
        q.stop.setAttribute("d", "M" + r1(xs) + " " + r1(-h + 1.4) + "l13 0V" + r1(h - 1.4) + "h-13Z"); q.rod.setAttribute("d", "M" + r1(xs + 13) + " " + r1(-h * .28) + "H" + r1(xe) + "V" + r1(-h * .74) + "h7V" + r1(h * .74) + "h-7V" + r1(h * .28) + "H" + r1(xs + 13) + "Z"); q.rib.setAttribute("d", "M" + r1(xs + 18) + " 0H" + r1(xe - 3));
        var st = nice(mx), dd = "", k, n = 0; for (k = 0; k <= mx + 1e-6; k += st / 2) { var tx = X0 + 3 + k / mx * (LB - 18), mj = Math.abs(k / st - Math.round(k / st)) < 1e-6; dd += "M" + r1(tx) + " " + r1(h) + "v" + (mj ? -12 : -7); if (mj && n < 4) { var e = q.tl[n++]; e.setAttribute("x", r1(tx)); e.setAttribute("y", r1(h + 21)); F.say(e, k >= 1000 ? (k / 1000) + ",000" : String(k)); } } for (; n < 4; n++) F.say(q.tl[n], ""); q.tick.setAttribute("d", dd);
        q.tl.forEach(function (e) { e.style.opacity = i < 4 ? 1 - v.k : 0; });
        if (r.inp) r.inp.place(X0 - 6, y - h - 6, LB + 12, 2 * h + 12);
        F.say(r.askT, val > 0 ? "you: " + mg(val, d.k) : "drag the plunger"); r.askT.setAttribute("fill", val > 0 ? C.navy : C.g3);
        F.say(r.ruleT, mg(f, d.k)); F.say(r.ruleS, N ? "" : RULE[d.k]); F.say(r.gotT, mg(d.g, d.k)); F.say(r.gotS, "of " + mg(f, d.k) + ", " + Math.round(d.g / f * 100) + "%"); r.gotT.setAttribute("fill", d.g < f * .9 ? C.crimd : C.blue);
        if (N) { r.gotS.setAttribute("x", X0 + F.textW(r.gotT.textContent, 24, true) + 10); r.gotS.setAttribute("y", r1(-h - 9)); [r.gotT, r.askT, r.ruleT].forEach(function (e) { e.setAttribute("y", r1(-h - 9)); }); r.ruleT.setAttribute("x", X0 + FL + 12); }
        var gx = i < 4 && guess[i] > 0 ? X0 + 3 + F.clamp(guess[i] / mx, 0, 1) * (LB - 18) : null; r.you.setAttribute("d", gx == null ? "M0 0" : "M" + r1(gx) + " " + r1(-h - 3) + "l-6 -11h12Z");
      });
      hFull.setAttribute("x", X0 + 3 + .75 * (LB - 18)); F.say(hFull, N ? "full first dose, " + wt + " kg" : "a full first dose for " + wt + " kg"); var fx = r1(X0 + 3 + .75 * (LB - 18)), y1 = rows[cur === 5 ? 6 : 3].y + 26; var ye = lerp(rows[3].y + 30, rows[6].y + 24, v.k), dl = "", a0 = 34, k0; if (v.k < .5) for (k0 = 0; k0 < 4; k0++) { dl += "M" + fx + " " + r1(a0) + "V" + r1(rows[k0].y + 27); a0 = rows[k0].y + 49; } if (a0 < ye) dl += "M" + fx + " " + r1(a0) + "V" + r1(ye); fl.setAttribute("d", dl);
      var cy = 62 + h7 * 3.5 + (N ? 14 : 13); cut.setAttribute("d", "M0 " + r1(cy - (N ? 6 : 4)) + "H" + (N ? W : W)); 
    }
    P = new F.Par(x.mv, { k: 0, b: 1 }, paint);
    var wr = x.range(x.ctl(), "Another weight", 30, 130, 1, 74, function (v) { return v + " kg"; }, function (v) { wt = v; paint(P.v); }), rs = x.btn(x.ctl(), "Back to 74 kg", function () { wt = 74; wr.set(74); paint(P.v); });
    function move(to, ms) { var a = rows.map(function (r) { return r.v; }); x.mv.tween(ms, function (t) { rows.forEach(function (r, i) { r.v = lerp(a[i], to[i], t); }); paint(P.v); }); }
    return { step: function (n, anim) {
      cur = n; if (wt !== 74) { wt = 74; wr.set(74); }
      x.show(full, n >= 1); rows.forEach(function (r, i) { x.show(r.g, i < 4 ? 1 : n === 5); x.show(r.ask, n === 0 && i < 4); x.show(r.rule, n === 1 && i < 4); x.show(r.got, n === 2 || n === 5 || (N && n >= 2)); x.show(r.youG, n === 1); if (r.inp) { r.inp.style.display = n === 0 ? "" : "none"; r.inp.value = Math.round(guess[i] / (FULL[r.d.k](74) * 4 / 3) * 100); } });
      x.show(side, n === 3 || n === 4); x.show(s3, n === 3); x.show(s4, n === 4); x.show(later, n === 5); [wr.el, rs].forEach(function (e) { e.classList.toggle("stf-hid", n === 0 || n === 3 || n === 4); });
      var to = rows.map(function (r, i) { return i < 4 ? (n === 0 ? guess[i] : n === 1 ? FULL[r.d.k](74) : r.d.g) : n === 5 ? r.d.g : 0; });
      if (anim) { P.to({ k: n === 5 ? 1 : 0 }, 700); move(to, 900); } else { rows.forEach(function (r, i) { r.v = to[i]; }); P.set({ k: n === 5 ? 1 : 0 }); }
    } };
  }
});
})();

/* ================================================================ status-secondline: the trial cannot choose, the patient can
   ESETT, stopped and more alert at 60 minutes: 47 % (39 to 55), 45 % (36 to 54), 46 % (38 to 55); 145, 118 and 121 patients (dossier section 11 D). */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, mix = F.mix, r1 = F.r1;
var DR = [
  { k: "lev", n: "Levetiracetam", d: "60 mg/kg", v: 47, lo: 39, hi: 55, c: 145, her: "4,440 mg over 10 minutes" },
  { k: "fos", n: "Fosphenytoin", d: "20 mg PE/kg", v: 45, lo: 36, hi: 54, c: 118, her: "1,480 mg PE, at most 150 a minute" },
  { k: "vpa", n: "Valproate", d: "40 mg/kg", v: 46, lo: 38, hi: 55, c: 121, her: "2,960 mg, not for her" }
];
/* what speaks against which drug: 2 = leave it, 1 = take care */
var Q = [
  { k: "nh3", n: "High ammonia or liver disease", her: 1, on: { vpa: [2, "raises ammonia further"] } },
  { k: "preg", n: "Could become pregnant", her: 1, on: { vpa: [2, "harms a pregnancy"] } },
  { k: "mood", n: "Irritable on levetiracetam", her: 1, on: { lev: [1, "watch the mood in the first weeks"] } },
  { k: "av", n: "Heart block on the ECG", her: 0, on: { fos: [2, "slows conduction in the heart"] } },
  { k: "bp", n: "Low blood pressure", her: 0, on: { fos: [2, "lowers the pressure: 11 of 28 people"] } },
  { k: "gfr", n: "Kidney failure", her: 0, on: { lev: [1, "full load, then smaller daily doses"] } }
];
F.define("status-secondline", {
  size: function (N) { return N ? [1000, 700] : [1456, 520]; }, steps: 4,
  aria: "Three second-line drugs for status epilepticus compared, and features of the patient that speak for or against each",
  caps: [
    "What goes in behind the benzodiazepine? In one large trial, ESETT, 384 people got one of these three, and nobody knew which. <b>Which one stopped the most seizures?</b> Choose.",
    "None of them. Each stopped the seizure and woke the patient within an hour in <b>a little under half</b>. The intervals lie on top of each other [@Kapur2019].",
    "So look at the patient. Ammonia 68: valproate would raise it. Periods not over: valproate harms an unborn child. A bad temper on levetiracetam once: a price she can pay today.",
    "In milligrams for the weight on the bed scale. <b>Levetiracetam goes in right behind the lorazepam.</b> It needs ten minutes, no interaction check and no ECG.",
    "Now a different patient. Clear the list, tick what he has, and name the first drug before you look left."
  ],
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, pick = null, tick = {}, cur = 0, BX = N ? 250 : 262, K = N ? 6.2 : 5.5, Y = N ? [104, 214, 324] : [116, 252, 388], VX = N ? 700 : 700, TX = N ? 0 : 1122;
    var ax = G(svg), yB = Y[2] + (N ? 56 : 58), P;
    [0, 20, 40, 60].forEach(function (v) { F.line(ax, BX + v * K, Y[0] - 46, BX + v * K, yB, v ? C.hair : C.navy, v ? 1.5 : 2); T(ax, BX + v * K, yB + 26, v + (v === 60 ? "%" : ""), { size: 20, fill: C.mut, a: "middle", tab: true }); });
    T(svg, BX, 30, "Seizure stopped and more alert, 60 minutes after the start", { size: 20, bold: true, fill: C.navy });
    var note = G(svg); T(note, BX + 62 * K, yB + 26, "", { size: 20 });
    var rows = DR.map(function (d, i) {
      var g = G(svg, ""), y = Y[i], r = { d: d, g: g }; r.name = T(g, 0, y - 2, d.n, { size: 26, bold: true, fill: C.navy }); r.sub = T(g, 0, y + 24, d.d + " · n = " + d.c, { size: 20, fill: C.mut, tab: true });
      r.bar = F.rect(g, BX, y - 21, 0, 42, C.blue); r.ci = S("path", { fill: "none", stroke: C.navy, "stroke-width": 2.4, "stroke-linecap": "round" }, G(g)); r.cig = r.ci.parentNode; var a = BX + d.lo * K, b = BX + d.hi * K; r.ci.setAttribute("d", "M" + r1(a) + " " + y + "H" + r1(b) + "M" + r1(a) + " " + (y - 9) + "v18M" + r1(b) + " " + (y - 9) + "v18");
      r.num = T(g, BX + 14, y + 9, "", { size: 26, fill: C.white, ser: true }); r.int = T(r.cig, b + 14, y + 7, d.lo + " to " + d.hi, { size: 20, fill: C.mut, tab: true });
      r.you = G(g); S("path", { d: "M" + (BX - 6) + " " + (y - 21) + "v42", stroke: C.navy, "stroke-width": 6 }, r.you); T(r.you, BX + 14, y + 7, "your choice", { size: 20, bold: true, fill: C.navy, halo: true });
      r.ver = G(svg); r.v1 = T(r.ver, VX, y - 8, "", { size: 24, bold: true }); r.v2 = T(r.ver, VX, y + 18, "", { size: 20, fill: C.mut }); r.dose = G(svg); r.dt = T(r.dose, VX, y + 44, d.her, { size: 20, bold: true, fill: C.navy, tab: true });
      r.x = S("path", { d: "M-4 " + (y - 11) + "H" + (F.textW(d.n, 26, true) + 6), stroke: C.crim, "stroke-width": 2.6, fill: "none" }, G(g)); r.xg = r.x.parentNode;
      r.b = x.over(BX + 8, y - 23, N ? 190 : 200, 46, "This one", function () { pick = d.k; look(); }, false, 20); return r;
    });
    /* the switches: what the patient brings */
    var head = G(svg), hx = N ? 0 : TX, hy = N ? 470 : 54; T(head, hx, hy, "This patient", { size: 24, bold: true, fill: C.navy }); var sep = N ? F.line(head, 0, 436, W, 436, C.hair, 1.5) : F.line(head, TX - 32, 40, TX - 32, 470, C.hair, 1.5);
    var box = Q.map(function (q, i) {
      var bx = N ? (i % 2) * 500 : TX, by = N ? 492 + Math.floor(i / 2) * 58 : 74 + i * 62, g = G(svg), b = F.rect(g, bx, by + 6, 24, 24, C.white, C.slate, 2), t = S("path", { d: "M" + (bx + 5) + " " + (by + 18) + "l5.5 6.5L" + (bx + 20) + " " + (by + 11), fill: "none", stroke: C.white, "stroke-width": 3.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), w = T(g, bx + 38, by + 25, q.n, { size: 20 });
      if (!N) F.line(g, bx, by + 50, W, by + 50, C.hair, 1.5);
      var h = x.over(bx - 4, by - 2, N ? 470 : W - bx + 4, 40, "", function () { tick[q.k] = !tick[q.k]; look(); }, true); h.setAttribute("aria-label", q.n); return { q: q, g: g, b: b, t: t, w: w, h: h };
    });
    var ctl = x.ctl(), clr = x.btn(ctl, "Clear the list", function () { tick = {}; look(); }), hers = x.btn(ctl, "Her list", function () { tick = {}; Q.forEach(function (q) { if (q.her) tick[q.k] = true; }); look(); });
    function verdict() {
      var o = {}; DR.forEach(function (d) { var a = 0, s = 0, w = []; Q.forEach(function (q) { var e = tick[q.k] && q.on[d.k]; if (e) { a = Math.max(a, e[0]); s += e[0]; w.push(e[1]); } }); o[d.k] = { a: a, s: s, w: w }; });
      var L = DR.slice().filter(function (d) { return o[d.k].a < 2; }).sort(function (p, q) { return (o[p.k].s - o[q.k].s) * 0 + DR.indexOf(p) - DR.indexOf(q); }); L.forEach(function (d, i) { o[d.k].rank = i; }); return o;
    }
    function look() {
      var n = cur, v = verdict(), any = Q.some(function (q) { return tick[q.k]; });
      rows.forEach(function (r) { var d = r.d, o = v[d.k], bad = n >= 2 && o.a === 2; x.show(r.you, pick === d.k && n === 0); r.b.classList.toggle("stf-hid", n !== 0 || pick === d.k); x.show(r.ver, n >= 2); x.show(r.xg, bad); x.show(r.g, bad ? .5 : 1); r.v1.setAttribute("fill", o.a === 2 ? C.crimd : o.rank === 0 ? C.blue : C.navy);
        F.say(r.v1, o.a === 2 ? "Not for this patient" : o.rank === 0 ? "First" : "Next, if the first fails"); var W2 = F.wrap(o.w.length ? o.w.join("; ") : d.k === "fos" ? "with blood pressure and ECG on a monitor" : d.k === "lev" ? "no interactions, no monitor needed" : "nothing speaks against it", N ? 296 : 376, 20); F.say(r.v2, W2); r.dt.setAttribute("y", Y[DR.indexOf(d)] + 18 + 25 * W2.length); });
      box.forEach(function (b) { var on = !!tick[b.q.k]; b.b.setAttribute("fill", on ? C.navy : C.white); b.b.setAttribute("stroke", on ? C.navy : C.slate); b.w.setAttribute("font-weight", on ? 700 : 400); x.show(b.g, n < 2 ? 0 : 1); b.h.classList.toggle("stf-hid", n < 2); b.h.setAttribute("aria-pressed", String(on)); });
      clr.disabled = !any;
    }
    P = new F.Par(x.mv, { g: 0 }, function (v) { rows.forEach(function (r) { r.bar.setAttribute("width", r1(Math.max(0, r.d.v * K * v.g))); F.say(r.num, v.g > .3 ? Math.round(r.d.v * v.g) + "%" : ""); }); });
    return { step: function (n, anim) {
      cur = n; tick = {}; if (n === 2 || n === 3) Q.forEach(function (q) { if (q.her) tick[q.k] = true; });
      rows.forEach(function (r) { x.show(r.cig, n >= 1); x.show(r.dose, n === 3); r.bar.setAttribute("fill", n >= 2 ? mix(C.blue, C.white, .45) : C.blue); r.num.setAttribute("fill", C.white); }); x.show(head, n >= 2); [clr, hers].forEach(function (b) { b.classList.toggle("stf-hid", n < 2 || n === 3); });
      look(); if (anim) P.to({ g: n >= 1 ? 1 : 0 }, 800, { ease: "out" }); else P.set({ g: n >= 1 ? 1 : 0 });
    } };
  }
});
})();

/* ================================================================ status-refill: where the refill got lost
   Fact sheet section 3. The drug level is a one-compartment model: 1,000 mg twice a day, half-life 8 h, 0.5 L/kg (the ends of the ranges in Patsalos 2004), 74 kg.
   It gives lows of 13 to 17 mg/L, and 19 to 26 on 1,500 mg: her measured low at week 6 was 24. */
(function () {
"use strict";
var F = window.StatusFig, C = F.C, S = F.S, T = F.T, G = F.G, mix = F.mix, r1 = F.r1, clamp = F.clamp;
var KE = Math.LN2 / 8, RISE = 1000 / 37, AM = 5.75, PM = 20, DAYS = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];   /* day -8 … day 0 */
var LAST = 4 * 24 + AM, STOP = 8 * 24 + 6.92, DRAW = 8 * 24 + 7.37;                              /* hours after midnight of day -8: last tablet, convulsion, blood sample */
function doses(to) { var o = [], d; for (d = -6; d < 9; d++) [AM, PM].forEach(function (h) { var t = d * 24 + h; if (t <= LAST + .01 && t <= to) o.push(t); }); return o; }
function level(t) { return doses(t).reduce(function (s, a) { var u = t - a; return s + RISE * Math.exp(-KE * u) * (1 - Math.exp(-u * 4)); }, 0); }
F.define("status-refill", {
  size: function (N) { return N ? [1000, 700] : [1456, 560]; }, steps: 5,
  aria: "Nine days before the seizure: the tablets taken and missed, the drug level in the blood, and the path of the refill request",
  caps: [
    "Nine days, two tablets a day. She asked for the refill on Thursday, <b>four days early</b>. The claim came back: new insurance plan, prior authorization needed.",
    "The pharmacy faxed the clinic. The fax waited. On Monday morning she took tablet 60 of 60, called, and heard: “waiting for the doctor.” <b>When is the drug gone from her blood?</b> Click a day.",
    "By Tuesday evening: half of it leaves every 6 to 8 hours [@Patsalos2004]. The curve is calculated; the only sample was drawn on Friday. Eight doses missed, 97 hours without the drug.",
    "Wednesday evening at the sink she stopped mid-sentence and the right corner of her mouth pulled, for 10 to 15 seconds. That was the warning. Friday at 06:55 she fell.",
    "Four places where one sentence or one click would have stopped this. Nobody was careless; <b>nobody owned the gap</b>.",
    "The same days with tablets in the house. What changed: 90 days at a time, automatic refill, a pharmacist who calls, a spray in the bag, and a daughter who knows the plan."
  ],
  build: function (x) {
    var N = x.N, svg = x.svg, W = x.W, L = N ? 150 : 206, R = W - (N ? 16 : 26), DW = (R - L) / 9, X = function (h) { return L + h / 24 * DW; }, guess = null, cur = 0;
    var yT = N ? 74 : 72, y0 = N ? 330 : 296, y1 = N ? 138 : 122, Y = function (c) { return y0 - (y0 - y1) * clamp(c, 0, 48) / 48; }, yL = N ? [404, 466, 528, 590] : [362, 414, 466, 518], P;
    /* days */
    var base = G(svg, ""); DAYS.forEach(function (d, i) { var cx = X(i * 24 + 12); if (i % 2) F.rect(base, X(i * 24), 40, DW, x.H - 48, mix(C.cream, C.band, .7)); T(base, cx, 28, d, { size: 22, bold: i === 4 || i === 8, a: "middle", fill: C.navy }); });
    T(base, 0, yT + 7, "Tablets", { size: 22, bold: true, fill: C.navy }); T(base, 0, Y(38), "Drug in", { size: 22, bold: true, fill: C.navy }); T(base, 0, Y(38) + 26, "the blood", { size: 22, bold: true, fill: C.navy }); T(base, 0, Y(38) + 54, "mg/L", { size: 20, fill: C.mut }); T(base, 0, Y(38) + 84, N ? "calculated" : "calculated with a\nhalf-life of 8 h", { size: 20, it: true, fill: C.mut, lh: 24 });
    F.line(base, L, y0, R, y0, C.navy, 2); [0, 20, 40].forEach(function (v) { T(base, L - 10, Y(v) + 7, String(v), { size: 20, fill: C.mut, a: "end", tab: true }); });
    var band = G(svg, ""); F.rect(band, L, Y(40), R - L, Y(10) - Y(40), mix(C.sky, C.cream, .82)); T(band, R, Y(40) - 8, "usual range 10 to 40", { size: 20, fill: mix(C.blue, C.navy, .3), a: "end" });
    /* the tablets */
    var tab = G(svg, ""), miss = G(svg); for (var d = 0; d < 9; d++) [AM, PM].forEach(function (h) { var t = d * 24 + h; if (t > 8 * 24 + AM + .1) return; var cx = X(d * 24 + (h < 12 ? 7 : 17)), on = t <= LAST + .01, g = on ? tab : miss, w = N ? 11 : 15, q = S("path", { d: "M" + r1(cx - w + 9) + " " + (yT - 9) + "h" + (2 * w - 18) + "a9 9 0 0 1 0 18h" + (18 - 2 * w) + "a9 9 0 0 1 0 -18Z", fill: on ? mix(C.blue, C.white, .18) : "none", stroke: on ? C.navy : C.crim, "stroke-width": on ? 1.8 : 2.2, "stroke-dasharray": on ? null : "5 4" }, g); if (on) F.line(g, cx, yT - 7, cx, yT + 7, C.navy, 1.4); });
    var last = G(svg); T(last, X(LAST) + 2, yT - 18, "", { size: 20 }); F.lead(last, X(4 * 24 + 7), yT + 14, X(4 * 24 + 7), yT + 26, C.navy); T(last, X(4 * 24 + 7), yT + 44, "tablet 60 of 60", { size: 20, bold: true, fill: C.navy, a: "middle", halo: true });
    var mt = G(svg); T(mt, X(6 * 24 + 14), yT + 44, "8 doses missed", { size: 20, bold: true, fill: C.crimd, a: "middle" });
    /* the curve */
    var pts = [], h; for (h = 0; h <= DRAW; h += .5) pts.push([h, level(h)]); var past = S("path", { fill: "none", stroke: C.blue, "stroke-width": 3.4, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg), dot = S("circle", { r: 7, fill: C.blue, stroke: C.cream, "stroke-width": 2.4 }, svg);
    var gone = G(svg), tg = LAST + Math.log(level(LAST + 1.2) * Math.exp(KE * 1.2) / 2) / KE; F.lead(gone, X(tg), y0 - 6, X(tg) + 26, y0 - 66, C.navy); T(gone, X(tg) + 30, y0 - 74, "below 2 mg/L:", { size: 20, bold: true, fill: C.navy, halo: true }); T(gone, X(tg) + 30, y0 - 50, "Tuesday evening", { size: 20, fill: C.navy, halo: true });
    var lab = G(svg); F.lead(lab, X(DRAW), y0 - 4, X(DRAW), y0 - 34, C.navy); T(lab, X(DRAW) + 8, y0 - 42, "measured: under 2", { size: 20, fill: C.navy, a: N ? "end" : "middle", halo: true });
    var you = G(svg), yp = S("path", { fill: C.navy }, you), yt = T(you, 0, y0 - 18, "you", { size: 20, bold: true, fill: C.navy, a: "middle", halo: true });
    /* the request: who has it, when */
    var lanes = ["Ruth Ann", "Pharmacy", "Insurance", "Clinic"], lg = G(svg, ""); lanes.forEach(function (n, i) { T(lg, 0, yL[i] + 7, n, { size: 20, fill: C.ink, bold: i === 0 }); F.line(lg, L, yL[i], R, yL[i], C.g2, 1.5); });
    function hop(g, h, a, b, c, dx) { var xx = X(h) + (dx || 0), s = b > a ? 1 : -1; F.arrow(g, "M" + r1(xx) + " " + yL[a] + "V" + (yL[b] - s * 10), xx, yL[b] - s * 2, s > 0 ? Math.PI / 2 : -Math.PI / 2, c || C.navy, 2.2); S("circle", { cx: r1(xx), cy: yL[a], r: 4.5, fill: c || C.navy }, g); }
    var r0 = G(svg), r1_ = G(svg), r3 = G(svg), fax = G(svg), wait = F.rect(fax, X(15), yL[3] - 7, X(7 * 24 + 16.67) - X(15), 14, C.g2); T(fax, X(44), yL[3] + 30, N ? "fax waits 7 days" : "the fax waits, unopened, for seven days", { size: 20, fill: C.mut, halo: true });
    hop(r0, 9, 0, 1); hop(r0, 10.5, 1, 2, C.navy, 10); hop(r0, 12, 2, 1, C.crim, 24); T(r0, X(15) + (N ? 26 : 38) + 12, (yL[1] + yL[2]) / 2 + 7, "claim rejected", { size: 20, bold: true, fill: C.crimd, halo: true }); hop(fax, 15, 1, 3, C.navy, N ? 26 : 38);
    hop(r1_, 4 * 24 + 9, 0, 1); T(r1_, X(4 * 24 + 9) + 12, (yL[0] + yL[1]) / 2 + 7, N ? "“waiting for the doctor”" : "“waiting for the doctor”", { size: 20, it: true, fill: C.ink, halo: true }); hop(r3, 6 * 24 + 11, 1, 3); T(r3, X(6 * 24 + 11) + 10, yL[2] - 14, "second fax", { size: 20, fill: C.ink, halo: true }); var op = X(7 * 24 + 16.67); F.line(r3, op, yL[3] - 13, op, yL[3] + 13, C.navy, 3); T(r3, op + (N ? -6 : 8), yL[3] - 18, N ? "opened Thu 16:40" : "opened, Thu 16:40", { size: 20, a: "middle", fill: C.ink, halo: true });
    /* what happened to her */
    var ev = G(svg), ev2 = G(svg); [[6 * 24 + 19.5, 6, "10 to 15 s", "at the sink"], [STOP, 11, "06:55", "convulsion"]].forEach(function (e, i) { var g = i ? ev2 : ev, xx = X(e[0]); S("circle", { cx: r1(xx), cy: yL[0], r: e[1], fill: C.crim, stroke: C.crimd, "stroke-width": 2 }, g); T(g, xx + (i ? (N ? 0 : 6) : 0), yL[0] - 40 + (N ? 0 : 4), e[2], { size: 20, bold: true, fill: C.crimd, a: i && N ? "end" : "middle", halo: true, tab: true }); T(g, xx + (i ? (N ? 0 : 6) : 0), yL[0] - 18 + (N ? 0 : 4), e[3], { size: 20, fill: C.crimd, a: i && N ? "end" : "middle", halo: true }); });
    /* four gates */
    var gates = G(svg), GP = [[13, 1, "1", "Pay cash for a few days", N ? 40 : 60], [40, 3, "2", "Open the fax the same day", 0], [4 * 24 + 9, 0, "3", "“I took my last one today”", 0], [6 * 24 + 11, 1, "4", "Emergency supply", 0]];
    GP.forEach(function (q) { var xx = X(q[0]) + q[4], yy = yL[q[1]], w = F.textW(q[3], 20, true); S("rect", { x: r1(xx - 15), y: yy - 15, width: 30, height: 30, fill: C.blue }, gates); T(gates, xx, yy + 8, q[2], { size: 22, fill: C.white, a: "middle", ser: true }); T(gates, xx + 24, yy + 7, q[3], { size: 20, bold: true, fill: C.blue, halo: true, hw: 8 }); });
    /* what the same days look like with tablets in the house */
    var fix = G(svg), fd = ""; (function () { var h, first = true; for (h = LAST; h <= 9 * 24; h += .5) { var s = 0, d; for (d = -6; d < 9; d++) [AM, PM].forEach(function (q) { var a = d * 24 + q; if (a <= h) s += RISE * Math.exp(-KE * (h - a)) * (1 - Math.exp(-(h - a) * 4)); }); fd += (first ? "M" : "L") + r1(X(h)) + " " + r1(Y(s)); first = false; } })(); S("path", { d: fd, fill: "none", stroke: C.blue, "stroke-width": 3, "stroke-dasharray": "9 6", "stroke-linejoin": "round" }, fix); for (var d2 = 4; d2 < 9; d2++) [AM, PM].forEach(function (h) { var t = d2 * 24 + h; if (t <= LAST + .01 || t > 8 * 24 + AM + .1) return; var cx = X(d2 * 24 + (h < 12 ? 7 : 17)), w = N ? 11 : 15; S("path", { d: "M" + r1(cx - w + 9) + " " + (yT - 9) + "h" + (2 * w - 18) + "a9 9 0 0 1 0 18h" + (18 - 2 * w) + "a9 9 0 0 1 0 -18Z", fill: mix(C.blue, C.white, .18), stroke: C.navy, "stroke-width": 1.8 }, fix); F.line(fix, cx, yT - 7, cx, yT + 7, C.navy, 1.4); });
    var hit = x.over(L, 40, R - L, y0 - 40, "", function (e) { var p = x.pt(e); if (!e.detail) p[0] = X(6 * 24); guess = clamp((p[0] - L) / DW * 24, 0, 215); draw(P.v); }, true); hit.setAttribute("aria-label", "Click the day on which the drug is gone");
    function draw(v) {
      var q = pts.filter(function (p) { return p[0] <= v.t; }); if (q.length) { past.setAttribute("d", F.poly(q.map(function (p) { return [X(p[0]), Y(p[1])]; }))); var e = q[q.length - 1]; dot.setAttribute("cx", r1(X(e[0]))); dot.setAttribute("cy", r1(Y(e[1]))); }
      if (guess != null) { var gx = X(guess); yp.setAttribute("d", "M" + r1(gx) + " " + (y0 + 2) + "l-8 13h16Z"); yt.setAttribute("x", r1(gx)); yt.setAttribute("y", y0 + 34); }
    }
    P = new F.Par(x.mv, { t: 40 }, draw);
    return { step: function (n, anim) {
      cur = n; x.show(miss, n >= 2 && n < 5); x.show(fix, n === 5); past.style.opacity = n === 5 ? .3 : 1; dot.style.opacity = n === 5 ? 0 : 1; x.show(last, n >= 1 && n < 3 ? 1 : 0); x.show(mt, n >= 2 && n < 5); x.show(r0, n === 0 ? 1 : n < 4 ? .4 : .25); x.show(r1_, n === 0 ? 0 : n === 1 ? 1 : n < 4 ? .4 : .25); x.show(r3, n < 3 ? 0 : n === 3 ? 1 : .25); x.show(fax, n === 0 ? 0 : n < 4 ? 1 : .35); x.show(gone, n === 2 ? 1 : 0); x.show(lab, n === 3 || n === 4 ? 1 : 0); x.show(ev, n >= 3 ? n === 5 ? .2 : 1 : 0); x.show(ev2, n >= 3 ? n === 5 ? .2 : 1 : 0); x.show(gates, n >= 4); x.show(you, (n === 1 || n === 2) && guess != null);
      hit.classList.toggle("stf-hid", n !== 1); var t = [40, LAST + 1.5, tg + 6, DRAW, DRAW, DRAW][n]; if (anim) P.to({ t: t }, n === 2 ? 1800 : 1100, { ease: n === 2 ? "lin" : "io" }); else P.set({ t: t });
    } };
  }
});
})();

