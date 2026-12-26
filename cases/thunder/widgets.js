/* widgets.js of case thunder. Built from work/thunder/fig/src by work/thunder/fig/build.sh */
/* ------------------------------------------------------------ shared by the figures of this case
   ThunderFig.define(kind, spec) registers one figure.
     spec = { W, H, nW, nH, aria, steps: [{ cap, show, p, ms, ease }], build(f) }
     steps[n].show   names of the layers that are on in state n; "~name" = dimmed to 40 %. All others are off.
     steps[n].p      numbers the drawing moves to in state n; they add up from state 0, so every state depends on n alone.
     build(f)        draws once and returns { draw(P), step(n, f), destroy() }; draw() is called whenever a number moves.
   Sides: the patient's RIGHT is on the LEFT of every picture. */
(function () {
"use strict";
if (window.ThunderFig) return;
var NS = "http://www.w3.org/2000/svg", FONT = "Arial,Helvetica,sans-serif", seq = 0;
var C = { crim: "#B81D24", crimd: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g0: "#EDF0F3", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", ink: "#1A1A1A", muted: "#525C68", hair: "#C8C2B4", cream: "#F5F2EB", band: "#ECE8DD", white: "#FFFFFF", yel: "#E2D08A", yeld: "#A89350" };
var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, lerp = function (a, b, t) { return a + (b - a) * t; }, sm = function (x, a, b) { x = clamp((x - a) / ((b - a) || 1e-9), 0, 1); return x * x * (3 - 2 * x); }, r1 = function (n) { return Math.round(n * 10) / 10; }, r2 = function (n) { return Math.round(n * 100) / 100; };
function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
function mix(a, b, t) { var x = hex(a), y = hex(b); t = clamp(t, 0, 1); return "#" + x.map(function (v, i) { return ("0" + Math.round(lerp(v, y[i], t)).toString(16)).slice(-2); }).join(""); }
function uid(p) { seq += 1; return "tf-" + (p || "id") + "-" + seq + "-" + Math.random().toString(36).slice(2, 7); }
function rng(s) { s = s >>> 0 || 1; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function S(tag, at, parent) { var e = document.createElementNS(NS, tag); if (at) for (var k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
function A(e, at) { for (var k in at) e.setAttribute(k, at[k]); return e; }
function H(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function still() { return !!((window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || (window.CONSULT && window.CONSULT.reduced && window.CONSULT.reduced())); }
/* citations: numbered by the app when the slide cites the paper too, otherwise left out */
function cite(s) { return String(s == null ? "" : s).replace(/\s*\[@([^\]]+)\]/g, function (m) { if (!(window.CONSULT && window.CONSULT.H)) return ""; var h = String(window.CONSULT.H(m.trim())); return /class="ref missing"/.test(h) || h.indexOf("[@") >= 0 ? "" : h; }); }

/* ---- text. *word* is bold. Lines are wrapped by measuring ---- */
var cv = null;
function textW(s, size, bold) { if (!cv) cv = document.createElement("canvas").getContext("2d"); cv.font = (bold ? "700 " : "400 ") + size + "px Arial, Helvetica, sans-serif"; return cv.measureText(String(s).replace(/\*/g, "")).width; }
function wrap(s, w, size, bold) { var out = [], line = ""; String(s).split(/ +/).forEach(function (word) { var t = line ? line + " " + word : word; if (line && textW(t, size, bold) > w) { out.push(line); line = word; } else line = t; }); if (line) out.push(line); return out; }
/* o: size, bold, fill, anchor, w (wrap), lh, halo, italic */
function T(parent, x, y, s, o) {
  o = o || {}; var size = o.size || 22, t = S("text", { x: r1(x), y: r1(y), "font-family": FONT, "font-size": size, "font-weight": o.bold ? 700 : 400, fill: o.fill || C.ink, "text-anchor": o.anchor || "start", "font-style": o.italic ? "italic" : null }, parent);
  if (o.halo) A(t, { stroke: o.halo === true ? C.cream : o.halo, "stroke-width": o.hw || 6, "stroke-linejoin": "round", "paint-order": "stroke" });
  if (o.tab !== false) t.style.fontVariantNumeric = "tabular-nums";
  t.__o = o; t.__lh = o.lh || size * 1.24; setT(t, s); return t;
}
function setT(t, s) {
  var o = t.__o || {}, size = o.size || 22, lines = Array.isArray(s) ? s : String(s).split("\n"); if (o.w) lines = lines.reduce(function (a, l) { return a.concat(wrap(l, o.w, size, o.bold)); }, []);
  if (t.__s === lines.join("\n")) return t; t.__s = lines.join("\n"); t.__n = lines.length; t.textContent = ""; var bold = false;
  if (lines.length === 1 && lines[0].indexOf("*") < 0) { t.textContent = lines[0]; return t; }
  lines.forEach(function (l, i) { var runs = l.split("*"), first = true; runs.forEach(function (r, k) { if (k) bold = !bold; if (r === "") return; var a = { "font-weight": bold ? 700 : null }; if (first) { a.x = t.getAttribute("x"); a.dy = i ? r1(t.__lh) : 0; first = false; } S("tspan", a, t).textContent = r; }); });
  return t;
}
/* a label: bold name, quiet second line, hairline to the thing it names */
function label(parent, x, y, name, sub, o) {
  o = o || {}; var g = S("g", null, parent), sz = o.size || 22, an = o.anchor || "start", lh = sz * 1.2, a = o.w ? wrap(name, o.w, sz, true) : String(name).split("\n");
  if (o.to) S("path", { d: "M" + r1(o.from ? o.from[0] : x + (an === "end" ? 9 : an === "middle" ? 0 : -9)) + " " + r1(o.from ? o.from[1] : y - sz * .34) + (o.via ? "L" + r1(o.via[0]) + " " + r1(o.via[1]) : "") + "L" + r1(o.to[0]) + " " + r1(o.to[1]), stroke: o.line || C.muted, "stroke-width": 1.5, fill: "none", "stroke-linecap": "round" }, g);
  if (name) T(g, x, y, a, { size: sz, bold: true, fill: o.fill || C.navy, anchor: an, halo: o.halo, lh: lh });
  if (sub) T(g, x, y + (name ? a.length * lh : 0), sub, { size: o.ssize || 20, fill: o.sfill || C.muted, anchor: an, w: o.w, halo: o.halo, lh: (o.ssize || 20) * 1.2 });
  return g;
}

/* ---- shapes ---- */
function poly(p, closed) { return "M" + p.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join("L") + (closed ? "Z" : ""); }
function spline(p, closed, k) { var n = p.length, d = "M" + r1(p[0][0]) + " " + r1(p[0][1]), i, m = closed ? n : n - 1; k = (k == null ? 1 : k) / 6; for (i = 0; i < m; i++) { var a = p[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], e = p[closed ? (i + 2) % n : Math.min(n - 1, i + 2)]; d += "C" + r1(b[0] + (c[0] - a[0]) * k) + " " + r1(b[1] + (c[1] - a[1]) * k) + " " + r1(c[0] - (e[0] - b[0]) * k) + " " + r1(c[1] - (e[1] - b[1]) * k) + " " + r1(c[0]) + " " + r1(c[1]); } return d + (closed ? "Z" : ""); }
/* points of the same spline, as many as wanted; each point may carry more numbers (a radius) */
function dense(p, per, closed) { var n = p.length, out = [], m = closed ? n : n - 1, i, j, q; for (i = 0; i < m; i++) { var a = p[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], e = p[closed ? (i + 2) % n : Math.min(n - 1, i + 2)]; for (j = 0; j < per; j++) { var t = j / per, t2 = t * t, t3 = t2 * t; q = b.map(function (v, k) { return .5 * (2 * v + (c[k] - a[k]) * t + (2 * a[k] - 5 * v + 4 * c[k] - e[k]) * t2 + (3 * v - a[k] - 3 * c[k] + e[k]) * t3); }); out.push(q); } } if (!closed) out.push(p[n - 1].slice()); return out; }
/* a vessel: outline of a centerline [[x, y, r], …]. off shifts and k scales the width (for shading) */
function tube(p, o) { o = o || {}; var L = [], R = [], n = p.length, k = o.k == null ? 1 : o.k; for (var i = 0; i < n; i++) { var a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r = p[i][2] * k, s = (o.off || 0) * p[i][2]; L.push([p[i][0] + nx * (r + s), p[i][1] + ny * (r + s)]); R.push([p[i][0] - nx * (r - s), p[i][1] - ny * (r - s)]); } return poly(L.concat(R.reverse()), true); }
/* length along a polyline */
function Track(p) { var l = [0], i; for (i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.p = p; this.l = l; this.len = l[l.length - 1]; }
Track.prototype.at = function (s) { var p = this.p, l = this.l; s = clamp(s, 0, this.len); var a = 0, b = l.length - 1; while (b - a > 1) { var m = (a + b) >> 1; if (l[m] <= s) a = m; else b = m; } var t = (s - l[a]) / ((l[b] - l[a]) || 1); return p[a].map(function (v, i) { return lerp(v, p[b][i], t); }); };
Track.prototype.cut = function (s0, s1) { var o = [this.at(s0)], me = this; this.p.forEach(function (q, i) { if (me.l[i] > s0 && me.l[i] < s1) o.push(q); }); o.push(this.at(s1)); return o; };
function arrow(parent, x1, y1, x2, y2, o) { o = o || {}; var g = S("g", null, parent), a = Math.atan2(y2 - y1, x2 - x1), h = o.head || 9, c = o.color || C.ink; if (o.bend) { var mx = (x1 + x2) / 2 - Math.sin(a) * o.bend, my = (y1 + y2) / 2 + Math.cos(a) * o.bend; a = Math.atan2(y2 - my, x2 - mx); S("path", { d: "M" + r1(x1) + " " + r1(y1) + "Q" + r1(mx) + " " + r1(my) + " " + r1(x2 - Math.cos(a) * h * .6) + " " + r1(y2 - Math.sin(a) * h * .6), stroke: c, "stroke-width": o.w || 2, fill: "none", "stroke-linecap": "round" }, g); } else S("path", { d: "M" + r1(x1) + " " + r1(y1) + "L" + r1(x2 - Math.cos(a) * h * .6) + " " + r1(y2 - Math.sin(a) * h * .6), stroke: c, "stroke-width": o.w || 2, fill: "none", "stroke-linecap": "round" }, g); S("path", { d: poly([[x2, y2], [x2 - Math.cos(a - .42) * h, y2 - Math.sin(a - .42) * h], [x2 - Math.cos(a + .42) * h, y2 - Math.sin(a + .42) * h]], true), fill: c }, g); return g; }
/* soft matte shading: a few wide, faint strokes along the edge, clipped to the shape */
function shade(defs, parent, d, color, w, op, n) { var id = uid("sh"), g; S("path", { d: d }, S("clipPath", { id: id }, defs)); g = S("g", { "clip-path": "url(#" + id + ")", "pointer-events": "none" }, parent); n = n || 4; for (var i = 0; i < n; i++) S("path", { d: d, fill: "none", stroke: color || C.slate, "stroke-width": w * 2 * (n - i) / n, "stroke-opacity": op || .07, "stroke-linejoin": "round" }, g); return g; }
/* smooth value from a table of [x, y] (monotone cubic) */
function table(p) { var n = p.length, d = [], m = [], i; for (i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0])); m[0] = d[0]; m[n - 1] = d[n - 2]; for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]); return function (x) { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; var k = 0; while (x > p[k + 1][0]) k++; var h = p[k + 1][0] - p[k][0], t = (x - p[k][0]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p[k][1] + (t3 - 2 * t2 + t) * h * m[k] + (-2 * t3 + 3 * t2) * p[k + 1][1] + (t3 - t2) * h * m[k + 1]; }; }

function css() {
  if (document.getElementById("tf-css")) return; var s = document.createElement("style"); s.id = "tf-css";
  s.textContent = [
    ".tf{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);position:relative}", ".tf-sc{overflow-x:auto;overflow-y:hidden}", ".tf-fig{position:relative;container-type:inline-size;min-width:560px}", ".tf-fig>svg{display:block;width:100%;height:auto;overflow:hidden}", ".tf svg text{user-select:none;-webkit-user-select:none}",
    ".tf-g{transition:opacity .5s cubic-bezier(.22,1,.36,1)}", ".tf-g.dim{opacity:.38}", ".tf-g.off{opacity:0;pointer-events:none}", ".tf-hit{cursor:pointer}", ".tf-grab{cursor:grab;touch-action:none}", ".tf-grab:active{cursor:grabbing}",
    ".tf-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.45em}", ".tf .tf-cap{margin:0;font-size:1.09em;line-height:1.34;min-height:2.68em;max-width:58em}", ".tf .tf-cap sup{font-size:.6em}", ".tf-btns{display:flex;gap:.25em;flex:0 0 auto;flex-wrap:wrap;max-width:50%;justify-content:flex-end}",
    ".tf button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.86em;line-height:1.2;padding:.36em .68em;border-radius:2px;cursor:pointer;white-space:nowrap}", ".tf button.tf-on{position:absolute;margin:0;text-align:left}", ".tf button.tf-on.wrap{white-space:normal}", ".tf button.hid{display:none}",
    ".tf button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}", ".tf button.ok{border-color:var(--nv-blue,#0072B2);color:var(--nv-blue,#0072B2);background:#fff;font-weight:700}", ".tf button.no{border-color:var(--nv-crimson,#B81D24);color:var(--nv-crimson,#B81D24);background:#fff}", ".tf button:disabled{color:var(--nv-g3,#8A99A8);cursor:default}", ".tf button:focus-visible{outline:3px solid var(--nv-blue,#0072B2);outline-offset:2px}", ".tf button:hover:not(:disabled):not([aria-pressed=true]){border-color:var(--nv-g3,#8A99A8)}",
    ".tf .step-ctl button{padding:.3em .6em}", "@media (prefers-reduced-motion: reduce){.tf-g{transition:none}}"
  ].join("\n"); document.head.appendChild(s);
}

var DEFS = {}, EASE = { io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, out: function (t) { return 1 - Math.pow(1 - t, 3); }, lin: function (t) { return t; } };
function define(kind, spec) { DEFS[kind] = spec; }

function mount(el, kind) {
  var spec = DEFS[kind], o = {}; try { o = JSON.parse(el.getAttribute("data-opts") || "{}"); } catch (e) { console.warn(kind + ": data-opts is not valid JSON"); }
  css(); el.innerHTML = "";
  var root = H("div", "tf", el), cw = o.w || el.clientWidth || 1456, narrow = o.narrow != null ? !!o.narrow : cw < 1000 && !!spec.nH, W = narrow ? spec.nW || 900 : spec.W || 1456, Hh = narrow ? spec.nH : spec.H;
  var fig = H("div", "tf-fig", H("div", "tf-sc", root)), svg = S("svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": o.aria || spec.aria, "font-family": FONT }, fig), defs = S("defs", null, svg);
  var row = H("div", "tf-row", root), capEl = H("p", "tf-cap", row), stepB = null;
  var steps = typeof spec.steps === "function" ? spec.steps(o, narrow) : spec.steps, all = steps.length - 1, from = clamp(o.from || 0, 0, all), n = clamp(o.to == null ? all : o.to, from, all) - from;
  var layers = {}, btns = [], P = {}, tw = null, loops = [], raf = 0, last = 0, dead = false, cur = -1, st = still(), timers = [], out = null;

  var f = { el: el, root: root, svg: svg, defs: defs, W: W, H: Hh, narrow: narrow, o: o, P: P, C: C, still: st, state: 0 };
  /* layers */
  f.g = function (name, parent, at) { var g = S("g", at || null, parent || svg); g.setAttribute("class", "tf-g off"); (layers[name] = layers[name] || []).push(g); return g; };
  f.show = function (list) {
    var on = {}; String(list || "").split(/\s+/).forEach(function (k) { if (k) on[k.replace(/^~/, "")] = k[0] === "~" ? 1 : 2; });
    Object.keys(on).forEach(function (k) { if (!layers[k] && !btns.some(function (b) { return b.layer === k; })) console.warn(kind + ": no layer " + k); });
    Object.keys(layers).forEach(function (k) { layers[k].forEach(function (g) { g.classList.toggle("off", !on[k]); g.classList.toggle("dim", on[k] === 1); }); });
    btns.forEach(function (b) { if (b.layer) b.el.classList.toggle("hid", on[b.layer] !== 2); });
    f.on = on;
  };
  /* numbers that move. go(targets, ms) animates to them, set(targets) jumps */
  f.set = function (t) { Object.assign(P, t); if (out && out.draw) out.draw(P, f); };
  f.go = function (t, ms, ease) {
    if (st || !(ms > 0)) { tw = null; f.set(t); return; }
    var a = {}, k, any = false; for (k in t) { if (P[k] == null) P[k] = t[k]; a[k] = P[k]; if (a[k] !== t[k]) any = true; } if (!any) { f.set(t); return; }
    var keep = tw && tw.b ? tw : null, b = Object.assign({}, keep ? keep.b : null, t); for (k in b) if (a[k] == null) a[k] = P[k];
    tw = { a: a, b: b, t0: null, ms: ms, e: EASE[ease || "io"] }; kick();
  };
  f.loop = function (fn) { if (st) return { off: true }; var l = { fn: fn }; loops.push(l); kick(); return l; };
  f.after = function (ms, fn) { if (st) { fn(); return; } timers.push(setTimeout(function () { if (!dead) fn(); }, ms)); };
  function kick() { if (!raf && !dead) { last = 0; raf = requestAnimationFrame(frame); } }
  function frame(now) {
    raf = 0; if (dead) return; if (!root.isConnected) { tw = null; return; }
    var dt = last ? Math.min(64, now - last) : 16; last = now;
    if (tw) { if (tw.t0 == null) tw.t0 = now; var k = clamp((now - tw.t0) / tw.ms, 0, 1), e = tw.e(k), q = tw; for (var i in q.b) P[i] = k >= 1 ? q.b[i] : lerp(q.a[i], q.b[i], e); if (k >= 1) tw = null; if (out && out.draw) out.draw(P, f); }
    loops = loops.filter(function (l) { return !l.off; }); loops.forEach(function (l) { if (!l.when || l.when()) l.fn(dt, now); });
    if (tw || loops.length) raf = requestAnimationFrame(frame);
  }
  f.cap = function (s) { capEl.innerHTML = cite(s); };
  /* a real button on the drawing, at x, y in design px; it scales with the picture. b: { layer, x, y, w, text, size, anchor, on, pressed, cls } */
  f.btn = function (b) {
    var e = H("button", "tf-on" + (b.cls ? " " + b.cls : "") + (b.w ? " wrap" : ""), fig, b.text), q = { el: e, layer: b.layer, b: b }; e.type = "button"; b.size = b.size || 20;
    A(e, { style: "left:" + r2(b.x / W * 100) + "%;top:" + r2(b.y / Hh * 100) + "%;font-size:calc(100cqw * " + r2(b.size) + " / " + W + ");transform:translate(" + (b.anchor === "middle" ? "-50%" : b.anchor === "end" ? "-100%" : "0") + ",-50%)" + (b.w ? ";width:" + r2(b.w / W * 100) + "%" : "") });
    if (b.aria) e.setAttribute("aria-label", b.aria); e.__b = b; e.addEventListener("click", function () { if (b.on) b.on(q); f.paint(); }); btns.push(q); return q;
  };
  f.paint = function () { btns.forEach(function (q) { var b = q.b; if (b.pressed) q.el.setAttribute("aria-pressed", String(!!b.pressed())); if (b.mark) { var m = b.mark(); q.el.classList.toggle("ok", m === "ok"); q.el.classList.toggle("no", m === "no"); } }); };
  f.setBtn = function (q, text) { q.el.textContent = text; q.b.text = text; };
  /* drag: fn(x, y, phase) in design px */
  f.drag = function (target, fn) {
    function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(m.inverse()); }
    target.classList.add("tf-grab");
    target.addEventListener("pointerdown", function (e) {
      if (e.button) return; e.preventDefault(); var p = pt(e); try { target.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ } fn(p.x, p.y, "start");
      function mv(q) { var a = pt(q); fn(a.x, a.y, "move"); } function up(q) { target.removeEventListener("pointermove", mv); target.removeEventListener("pointerup", up); target.removeEventListener("pointercancel", up); var a = pt(q); fn(a.x, a.y, "end"); }
      target.addEventListener("pointermove", mv); target.addEventListener("pointerup", up); target.addEventListener("pointercancel", up);
    });
  };
  f.emit = function (type, d) { el.dispatchEvent(new CustomEvent("thunderfig", { bubbles: true, detail: Object.assign({ kind: kind, type: type }, d) })); };

  if (o.caption === false) row.style.display = "none";
  if (o.fit && !narrow) root.style.maxWidth = Math.round(W * Math.min(1, (o.fit - (o.caption === false ? 0 : 84)) / Hh)) + "px";
  function target(k) { var t = {}; for (var i = 0; i <= k; i++) Object.assign(t, steps[i].p || {}); return t; }
  Object.assign(P, target(from)); out = spec.build(f) || {};

  function setStep(k) {
    if (dead) return; k = clamp(Math.round(+k || 0), 0, n); var s = steps[k + from], first = cur < 0; timers.forEach(clearTimeout); timers = []; tw = null; cur = k; f.state = k + from; f.prev = first ? null : f.state;
    f.show(typeof s.show === "function" ? s.show(f) : s.show); if (out.step) out.step(k + from, f); if (s.cap) f.cap(typeof s.cap === "function" ? s.cap(f) : s.cap); f.paint();
    if (first) f.set(target(k + from)); else f.go(target(k + from), s.ms || 800, s.ease);
    if (stepB) stepB.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === k)); });
  }
  f.recap = function () { var s = steps[f.state]; f.cap(typeof s.cap === "function" ? s.cap(f) : s.cap); };
  var api = { steps: n, setStep: setStep, getStep: function () { return cur; }, fig: f, destroy: function () { if (dead) return; dead = true; if (raf) cancelAnimationFrame(raf); raf = 0; timers.forEach(clearTimeout); loops = []; tw = null; if (out.destroy) out.destroy(); root.remove(); delete el.__api; } };
  if (o.stepButtons !== false && o.caption !== false && n) { var bx = H("div", "tf-btns step-ctl", row); stepB = []; for (var i = 0; i <= n; i++) (function (i) { var b = H("button", "", bx, String(i + 1)); b.type = "button"; b.setAttribute("aria-label", "Step " + (i + 1)); b.addEventListener("click", function () { setStep(i); }); stepB.push(b); })(i); }
  el.__api = api; setStep(o.step || 0); return api;
}

window.ThunderFig = { C: C, S: S, A: A, H: H, T: T, setT: setT, label: label, textW: textW, wrap: wrap, mix: mix, clamp: clamp, lerp: lerp, sm: sm, r1: r1, r2: r2, uid: uid, rng: rng, spline: spline, dense: dense, tube: tube, poly: poly, Track: Track, arrow: arrow, shade: shade, table: table, still: still, cite: cite, define: define, defs: DEFS };
(window.WIDGETS = window.WIDGETS || []).push(function mountThunder(root) { Array.prototype.forEach.call((root || document).querySelectorAll('[data-anim^="thunder-"]'), function (el) { var k = el.getAttribute("data-anim"); if (!el.__api && DEFS[k]) { try { mount(el, k); } catch (e) { console.error(k + ": " + (e && e.stack || e)); } } }); });
})();
/* ------------------------------------------------------------ her eyes, cut out of the shared portrait (engine/rigs.js), with pupils in millimeters
   F.face(f, parent, { x, y, w, h, k, person }) -> { set({ R: { mm, drop, h, v }, L: {…}, light }), px(mm), eye: { R: [x, y], L: [x, y] } }
   mm = pupil size, drop = lid lower than normal in mm, h > 0 = turned toward the patient's left, v > 0 = up (degrees). light 0 dark, .5 room, 1 bright. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, C = F.C, r1 = F.r1, clamp = F.clamp;
F.face = function (f, parent, o) {
  var g = S("g", null, parent), id = F.uid("fc"), x = o.x, y = o.y, w = o.w, h = o.h, k = o.k || 1, cx = x + w / 2 + (o.dx || 0), cy = y + h / 2 + (o.dy || 0), pair = null, head = null;
  S("rect", { x: x, y: y, width: w, height: h, rx: 2 }, S("clipPath", { id: id }, f.defs)); var win = S("g", { "clip-path": "url(#" + id + ")" }, g), cam = S("g", { transform: "translate(" + r1(cx) + "," + r1(cy) + ") scale(" + k + ")" }, win);
  S("rect", { x: -900, y: -900, width: 1800, height: 1800, fill: C.g2 }, cam);
  if (window.RigKit && window.RigKit.Head) head = window.RigKit.Head(cam, Object.assign({}, window.RigKit.PEOPLE[o.person || "thunder"], o.look || {}), { mode: "rig", wear: "gown", body: false });
  else if (window.EyeKit) pair = window.EyeKit.createPair(cam, { x: -550, y: -200, width: 1100, target: false, labels: false, blink: false });
  var night = S("rect", { x: x, y: y, width: w, height: h, fill: "#0B1624", opacity: 0 }, win), day = S("rect", { x: x, y: y, width: w, height: h, fill: "#FFFFFF", opacity: 0 }, win);
  S("rect", { x: x, y: y, width: w, height: h, rx: 2, fill: "none", stroke: C.g3, "stroke-width": 1.5 }, g);
  var q = function (e) { return Object.assign({ mm: 3, drop: 0, h: 0, v: 0 }, e); };
  return {
    node: g, eye: { R: [cx - 260 * k, cy], L: [cx + 260 * k, cy] }, px: function (mm) { return mm / .12 * k; },
    set: function (s) {
      var R = q(s.R), L = q(s.L), l = s.light == null ? .5 : s.light;
      if (head) head.set({ R: { c: R.drop / 10.3, pup: R.mm / 4.44, brow: s.brow || 0 }, L: { c: L.drop / 10.3, pup: L.mm / 4.44, brow: s.brow || 0 }, eyes: { rH: R.h, lH: L.h, rV: R.v, lV: L.v, tor: 0 } });
      else if (pair) pair.set({ rightDeg: R.h, leftDeg: L.h, rightV: R.v, leftV: L.v, pupil: 1, pupilR: R.mm / 4.44, pupilL: L.mm / 4.44, lidR: R.drop / 10.3, lidL: L.drop / 10.3 });
      A(night, { opacity: F.r2(clamp((.5 - l) * 1.05, 0, .56)) }); A(day, { opacity: F.r2(clamp((l - .5) * .34, 0, .17)) });
    }
  };
};
})();
/* ------------------------------------------------------------ thunder-tempo : how fast did it start?
   Pain against time. The room knows two points of her headache and has to say how it began; then the first three minutes. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
var H48 = Math.log10(2880), H4 = Math.log10(240), M3 = Math.log10(3);
/* pain (0 to 10) t minutes after the start. Shapes are schematic; hers passes through what the chart holds */
var MIG = F.table([[0, 0], [15, .55], [30, 1.9], [45, 3.6], [60, 5.1], [80, 6.5], [102, 7.2], [132, 7.4], [240, 6.6], [420, 3.4], [600, 1], [780, 0], [2880, 0]]);
var TTH = F.table([[0, 0], [60, .8], [150, 2.1], [270, 3.3], [420, 3.6], [840, 3], [1300, 1.4], [1700, 0], [2880, 0]]);
var HERS = F.table([[0, 0], [.12, 1.6], [.6, 9.7], [.75, 10], [600, 9.7], [1500, 9], [2330, 8], [2430, 7.6], [2490, 4], [2880, 4]]);

F.define("thunder-tempo", {
  W: 1456, H: 556, nW: 900, nH: 940,
  aria: "Pain from none to worst drawn against time since the headache began, for a migraine, a tension-type headache and hers",
  steps: [
    { cap: "The page says how long: two days. Triage wrote how bad: 8 out of 10, then 4 after metoclopramide. Nobody wrote how fast it came.", show: "ax t48 pts gap chart", p: { L: H48, mig: 0, tth: 0, her: 0, ask: 0, dim: 0 } },
    { cap: "Zoom in on the first hours. Her own migraine, about once a year, builds up over one to two hours. She feels it coming.", show: "ax t4 mig migR", p: { L: H4, mig: 1 }, ms: 1300 },
    { cap: "A tension-type headache creeps in over hours, and it rarely gets this bad.", show: "ax t4 mig tth ~migR tthR", p: { tth: 1 }, ms: 1100 },
    { cap: "<b>Which line is this headache?</b> Choose, or drag the circle to the moment you think it was at its worst.", show: "ax t4 ~mig ~tth ask vote", p: { ask: 1 }, ms: 500 },
    { cap: "Asked for the minute, she says: “There was no build-up. It was like being hit with a bat.” Full force at 18:50, and it stayed.", show: "ax t4 ~mig ~tth ~ask her quote", p: { her: 1, ask: 1 }, ms: 1300 },
    { cap: "The first three minutes. A migraine has not begun to hurt; hers is already at its worst. Worst within one minute: a <b>thunderclap headache</b> [@Schwedt2006].", show: "ax t3 mig tth her one def", p: { L: M3, ask: 0 }, ms: 1700 },
    { cap: "One question moves the risk: bleeding around the brain was found in 36 of 1,000 people with a thunderclap headache and in 3 of 1,000 without [@Roberts2022].", show: "~ax ~t3 ~mig ~tth ~her ~one risk", p: {}, ms: 300 }
  ],
  build: function (f) {
    var N = f.narrow, x0 = 86, x1 = N ? 852 : 912, y0 = 46, y1 = 462, svg = f.svg, P = f.P, guess = null, gp = 60;
    var X = function (t) { return x0 + t / Math.pow(10, P.L) * (x1 - x0); }, Y = function (v) { return y1 - v / 10 * (y1 - y0); };
    /* ---- axes ---- */
    var ax = f.g("ax"), id = F.uid("c"); S("rect", { x: x0 - 1, y: 0, width: x1 - x0 + 14, height: y1 + 2 }, S("clipPath", { id: id }, f.defs));
    [0, 5, 10].forEach(function (v) { S("path", { d: "M" + x0 + " " + r1(Y(v)) + "H" + x1, stroke: v ? C.hair : C.ink, "stroke-width": v ? 1.5 : 2, "stroke-dasharray": v ? "2 6" : null, fill: "none", "stroke-linecap": "round" }, ax); T(ax, x0 - 14, Y(v) + 8, String(v), { anchor: "end", fill: C.muted }); });
    T(ax, x0, 24, "Pain, 0 to 10", { bold: true, fill: C.navy }); T(ax, x1, y1 + 76, "since it began", { anchor: "end", fill: C.muted });
    var sets = [["t48", H48, [0, 720, 1440, 2160, 2880], function (m) { return m ? m / 60 + " h" : "0"; }], ["t4", H4, [0, 60, 120, 180, 240], function (m) { return m ? m / 60 + " h" : "0"; }], ["t3", M3, [0, 1, 2, 3], function (m) { return m ? m + " min" : "0"; }]].map(function (s) {
      var g = f.g(s[0]); return { L: s[1], g: g, t: s[2].map(function (m) { return { m: m, l: S("path", { stroke: C.ink, "stroke-width": 2 }, g), t: T(g, 0, y1 + 38, s[3](m), { anchor: m ? "middle" : "start", fill: C.muted }) }; }) };
    });
    var plot = S("g", { "clip-path": "url(#" + id + ")" }, svg);
    /* ---- the lines ---- */
    function line(name, col, w, dash) { return S("path", { fill: "none", stroke: col, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-dasharray": dash || null }, f.g(name, plot)); }
    var pM = line("mig", C.blue, 5), pT = line("tth", C.slate, 5), pG = line("ask", C.navy, 3.5, "9 8"), pH = line("her", C.crim, 6);
    function curve(fn, k) { var w = Math.pow(10, P.L), d = [], i, n = 150; for (i = 0; i <= n; i++) { var u = i / n, t = w * k * u * u; d.push([X(t), Y(fn(t))]); } return F.poly(d); }
    var tM = T(f.g("mig"), 0, 0, "Her migraine", { bold: true, fill: C.blue, halo: true }), tT = T(f.g("tth"), 0, 0, "Tension-type", { bold: true, fill: C.slate, halo: true }), tH = T(f.g("her"), 0, 0, "This headache", { bold: true, fill: C.crimd, halo: true });
    T(f.g("mig"), x1, 24, "curves drawn by hand", { anchor: "end", fill: C.muted });
    /* ---- state 0: what the chart holds ---- */
    var pt = f.g("pts"), p8 = X(0); f.P.L = f.P.L || H48;
    var dots = [[2330, 8, "8 at triage", "end", -16, 7], [2490, 4, "4 after metoclopramide", "end", -18, 7]].map(function (q) { return { q: q, c: S("circle", { r: 8.5, fill: C.crim, stroke: C.crimd, "stroke-width": 2 }, pt), t: T(pt, 0, 0, q[2], { bold: true, fill: C.crimd, anchor: q[3], halo: true }) }; });
    var gap = f.g("gap"), gx = lerp(x0, x1, 2330 / 2880); S("path", { d: "M" + (x0 + 6) + " " + (Y(5) - 10) + "v20M" + (x0 + 6) + " " + Y(5) + "H" + r1(gx - 30) + "m0 -10v20", stroke: C.muted, "stroke-width": 1.5, fill: "none" }, gap); T(gap, (x0 + gx) / 2 - 10, Y(5) - 18, "38 hours that nobody asked about", { anchor: "middle", fill: C.ink, halo: true });
    /* ---- the circle to drag ---- */
    var ask = f.g("ask"), knob = S("circle", { r: 15, fill: C.cream, stroke: C.navy, "stroke-width": 3.5 }, ask), kt = T(ask, 0, 0, "", { fill: C.navy, halo: true, bold: true });
    f.drag(knob, function (x) { if (f.state !== 3) return; gp = clamp((x - x0) / (x1 - x0) * 240, .5, 236); guess = gp <= 2.5 ? "C" : gp > 150 ? "B" : "A"; f.set({}); f.paint(); });
    /* ---- one minute ---- */
    var one = f.g("one"), l1 = S("path", { stroke: C.navy, "stroke-width": 1.5, "stroke-dasharray": "5 6" }, one), t1 = T(one, 0, y1 - 18, "one minute", { fill: C.navy, halo: true });
    /* ---- side panel ---- */
    var R = S("g", { transform: N ? "translate(0,590)" : "translate(990,0)" }, svg), RW = N ? 900 : 466;
    function rows(name, list, y) { var g = f.g(name, R); list.forEach(function (r, i) { var yy = y + i * (N ? 58 : 66); if (i) S("path", { d: "M0 " + (yy - (N ? 35 : 38)) + "H" + RW, stroke: C.hair, "stroke-width": 1.5 }, g); T(g, 0, yy, r[0], { fill: C.muted }); T(g, 150, yy, r[1], { bold: true, fill: r[2] || C.ink, w: RW - 150 }); }); return g; }
    var ch = rows("chart", [["How long", "two days"], ["09:40", "8 out of 10"], ["10:20", "metoclopramide"], ["11:20", "4 out of 10"], ["How fast", "not written down", C.crimd]], N ? 80 : 92); T(ch, 0, 24, "What her chart says", { bold: true, fill: C.navy, size: 24 });
    function para(name, head, col, txt, y) { var g = f.g(name, R); S("path", { d: "M0 " + (y + 26) + "H" + RW, stroke: C.hair, "stroke-width": 1.5 }, g); T(g, 0, y + 4, head, { bold: true, fill: col, size: 24 }); T(g, 0, y + 62, txt, { w: RW - 6, lh: 30 }); return g; }
    para("migR", "Migraine, hers since 23", C.blue, "Left side, throbbing. Worst after one to two hours. Gone after ibuprofen and sleep.", 20);
    para("tthR", "Tension-type headache", C.slate, "A band around the head. Worst after several hours. People go on working.", N ? 190 : 236);
    var v = f.g("vote", R); T(v, 0, 24, "How long until it was at its worst?", { bold: true, fill: C.navy, size: 24 });
    [["A", "One to two hours", 90], ["B", "Several hours", 220], ["C", "Under a minute", .75]].forEach(function (b, i) {
      f.btn({ layer: "vote", x: (N ? 0 : 990), y: (N ? 590 : 0) + 84 + i * 62, text: b[0] + "   " + b[1], size: 24, pressed: function () { return guess === b[0]; }, on: function () { guess = b[0]; var a = gp, z = b[2]; f.go({ gk: (P.gk || 0) > .5 ? 0 : 1 }, 500); f.__ga = a; f.__gz = z; f.__gk = P.gk || 0; } });
    });
    var q = f.g("quote", R); T(q, 0, 44, "“There was no\nbuild-up. It was\nlike being hit\nwith a bat.”", { size: 40, lh: 50, bold: true, fill: C.navy }); T(q, 0, 262, "Priya, asked for the minute", { fill: C.muted });
    var d = f.g("def", R); T(d, 0, 24, "Thunderclap headache", { bold: true, size: 24, fill: C.crimd }); S("path", { d: "M0 46H" + RW, stroke: C.hair, "stroke-width": 1.5 }, d);
    T(d, 0, 84, "Severe from the start: at its worst within one minute. The speed is the alarm, more than the strength.", { w: RW - 6, lh: 30 }); T(d, 0, 236, "Ask it like this", { bold: true, fill: C.navy }); T(d, 0, 272, "“What were you doing when it began? How long until it was at its worst?”", { w: RW - 6, lh: 30, italic: true });
    /* ---- 1,000 people, twice ---- */
    var risk = f.g("risk", R); [["Thunderclap headache", 36, "36 of 1,000", "95% interval 24 to 53", C.crim, C.crimd, 0], ["Other headache", 3, "3 of 1,000", "95% interval 2 to 5", C.crim, C.crimd, 1]].forEach(function (a) {
      var gx_ = N ? a[6] * 460 : 0, gy = N ? 0 : a[6] * 282, cols = 50, pit = N ? 8.6 : 9.2, pick = {}, rnd = F.rng(11 + a[6]), n = 0, d0 = "", d1 = ""; while (n < a[1]) { var k = Math.floor(rnd() * 1000); if (!pick[k]) { pick[k] = 1; n++; } }
      for (var i = 0; i < 1000; i++) { var cx = gx_ + 3 + (i % cols) * pit, cy = gy + 78 + Math.floor(i / cols) * pit, r = pick[i] ? 4.1 : 2.5, s = "M" + r1(cx - r) + " " + r1(cy) + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0"; if (pick[i]) d1 += s; else d0 += s; }
      T(risk, gx_, gy + 24, a[0], { bold: true, fill: C.navy, size: 24 }); T(risk, gx_, gy + 56, a[2], { bold: true, size: 20 }); T(risk, gx_ + F.textW(a[2], 20, true) + 14, gy + 56, a[3], { fill: C.muted, size: 20 }); S("path", { d: d0, fill: C.g2 }, risk); S("path", { d: d1, fill: C.crim }, risk);
    });
    return {
      draw: function (P) {
        if (f.__gz != null) { var k = Math.abs((P.gk || 0) - (f.__gk || 0)); gp = Math.pow(10, lerp(Math.log10(f.__ga), Math.log10(f.__gz), clamp(k, 0, 1))); if (k >= 1) f.__gz = null; }
        sets.forEach(function (s) { var near = clamp(1 - Math.abs(P.L - s.L) * 1.6, 0, 1); s.g.style.opacity = near < 1 && f.on && f.on[["t48", "t4", "t3"][sets.indexOf(s)]] ? String(F.r2(near)) : ""; s.t.forEach(function (q) { var x = X(q.m); q.l.setAttribute("d", "M" + r1(x) + " " + y1 + "v8"); q.t.setAttribute("x", r1(clamp(x, -900, 3000))); }); });
        pM.setAttribute("d", curve(MIG, P.mig)); pT.setAttribute("d", curve(TTH, P.tth)); pH.setAttribute("d", P.her > .001 ? curve(HERS, P.her) : "M-9 -9");
        var w = Math.pow(10, P.L), wide = w > 1000, tiny = w < 20;
        A(tM, { x: r1(tiny ? x1 : X(clamp(w * .47, 0, 100))), y: r1(tiny ? Y(0) - 46 : Y(MIG(122)) - 18), "text-anchor": tiny ? "end" : "start" }); A(tT, { x: r1(x1), y: r1(tiny ? Y(0) - 16 : Y(TTH(210)) + 44), "text-anchor": "end" });
        A(tH, { x: r1(tiny ? X(1.35) : x0 + 22), y: r1(Y(10) + (tiny ? 36 : 36)) });
        dots.forEach(function (o) { var x = X(o.q[0]), y = Y(o.q[1]); A(o.c, { cx: r1(x), cy: r1(y) }); A(o.t, { x: r1(x + o.q[4]), y: r1(y + o.q[5]) }); });
        var gx1 = X(gp), g = []; for (var i = 0; i <= 40; i++) { var u = i / 40, t = gp * u; g.push([X(t), Y(10 * F.sm(u, 0, 1))]); } g.push([x1, Y(10)]); pG.setAttribute("d", F.poly(g)); A(knob, { cx: r1(gx1), cy: r1(Y(10)) });
        var none = f.state > 3 && !guess; if (none) pG.setAttribute("d", "M-9 -9"); knob.setAttribute("r", none ? 0 : 15); var s = none ? "" : f.state > 3 ? "your line" : gp < 2 ? "at once" : gp < 55 ? "after " + Math.round(gp / 5) * 5 + " min" : "after " + (Math.round(gp / 30) / 2) + " h"; F.setT(kt, s); var end = gx1 > x1 - 130; A(kt, { x: r1(gx1 + (end ? -24 : 24)), y: r1(Y(10) + 36), "text-anchor": end ? "end" : "start" });
        l1.setAttribute("d", "M" + r1(X(1)) + " " + y0 + "V" + y1); t1.setAttribute("x", r1(X(1) + 12));
      },
      step: function (n) { if (n < 4 && n !== 3) { guess = null; gp = 60; f.__gz = null; } if (n >= 3 && f.__gz != null) { gp = f.__gz; f.__gz = null; } }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-ct : what a normal CT is worth, hour by hour
   ------------------------------------------------------------ thunder-odds : what is left after a normal CT
   The slice is her own plain CT (img/ct_ax_supra.webp); the same slice with fresh blood is painted by geo/paint_blood.py. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1, sm = F.sm;
var CT = { brain: "#8E959C", fluid: "#262B31", blood: "#F2F4F5" };
/* how white the star is, by hour: schematic, for a small bleed */
var WHITE = F.table([[0, 0], [.4, .95], [6, .93], [12, .78], [24, .42], [40, .07], [60, .02]]);

F.define("thunder-ct", {
  W: 1456, H: 560,
  aria: "One slice of her plain CT through the base of the brain, beside two groups of 100 people, scanned early and scanned late",
  steps: [
    { cap: "This is her own scan, one slice at the level of the ears. Bone is white, brain is gray and fluid is black. The black star in the middle is fluid at the base of the brain, where the large arteries run.", show: "ct scale names", p: { h: 0, a: 0, b: 0, z: 1 } },
    { cap: "The same slice as it would look two hours after a bleed (painted in). Fresh blood is white, and it fills the star. Hardly anyone misses it.", show: "ct scale curve", p: { h: 2 }, ms: 1200 },
    { cap: "The fluid is renewed all day and the red cells break up. The white fades. By the second day a small bleed can look like plain fluid again.", show: "ct scale curve", p: { h: 40 }, ms: 3400, ease: "lin" },
    { cap: "Take 100 people who truly have bled, and scan them later than six hours after it began. <b>How many of these scans look normal?</b>", show: "ct gridB axis vote", p: { b: 0, z: 0 }, ms: 700 },
    { cap: "First the early scans. Within six hours CT found 121 of 121: none missed, and with 95% confidence no more than 3 in 100 [@Perry2011].", show: "ct gridA ~gridB axis resA early", p: { a: 1, h: 5 }, ms: 1500, ease: "lin" },
    { cap: "After six hours it missed 17 of 119: about 14 in 100, with a 95% interval of 9 to 22 [@Perry2011]. Later is worse, so repeating the scan does not help.", show: "ct ~gridA gridB axis ~resA resB late mine", p: { b: 1, h: 30 }, ms: 1700, ease: "lin" },
    { cap: "Priya was scanned at hour 40. Her normal scan belongs on the right.", show: "ct ~gridA gridB axis ~resA resB her", p: { h: 40 }, ms: 900 },
    { cap: "Other studies: the early scan holds up. For late scans they disagree: 90% in one; in another none was missed up to day 5 and one on day 6 [@Backes2012 @Dubosh2016 @Cortnum2010].", show: "~ct studies", p: {}, ms: 300 }
  ],
  build: function (f) {
    var svg = f.svg, ct = f.g("ct"), cam = S("g", null, ct), IW = 620, IH = 556, CX = 155, CY = 330, KS = 620 / 1160, SM = 352 / 620, guess = null, GX = 424, G = S("g", { transform: "translate(" + GX + ",0)" }, svg);
    var url = function (s) { return window.CONSULT && window.CONSULT.url ? window.CONSULT.url(s) : "site/cases/thunder/" + s; };
    var cid = F.uid("cl"); S("rect", { x: 0, y: 0, width: IW, height: IH }, S("clipPath", { id: cid }, f.defs)); S("rect", { x: 0, y: 0, width: IW, height: IH, fill: "#000" }, cam); var pics = S("g", { "clip-path": "url(#" + cid + ")" }, cam);
    [["img/ct_ax_supra.webp"], ["img/fig_ct_fresh.webp"]].forEach(function (q, i) { var e = S("image", { x: r1(-CX * KS), y: r1(-CY * KS), width: r1(1467 * KS), height: r1(1767 * KS), preserveAspectRatio: "none", opacity: i ? 0 : 1 }, pics); e.setAttribute("href", url(q[0])); e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", url(q[0])); if (i) cam.__b = e; });
    T(cam, 14, IH - 14, "R", { fill: "#fff", size: 38, bold: true }); T(cam, IW - 14, IH - 14, "L", { fill: "#fff", size: 38, bold: true, anchor: "end" });
    /* the scale of greys, and the way the star travels on it */
    var sc = f.g("scale"), nm = f.g("names"), gx = 858, y0 = 470, y1 = 44, Y = function (v) { return y0 - v * (y0 - y1); }, gid = F.uid("gr"), gr = S("linearGradient", { id: gid, x1: 0, y1: 1, x2: 0, y2: 0 }, f.defs); [[0, CT.fluid], [.51, CT.brain], [1, CT.blood]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": q[1] }, gr); });
    S("rect", { x: gx, y: y1, width: 28, height: y0 - y1, fill: "url(#" + gid + ")", stroke: C.g3, "stroke-width": 1.5 }, sc);
    [["Bone, fresh blood", 1, [1105, 470]], ["Brain", .51, [962, 688]], ["Fluid", 0, [748, 790]]].forEach(function (a) {
      var y = Y(a[1]) + (a[1] === 1 ? 10 : a[1] ? 8 : 0); T(sc, gx - 14, y, a[0], { bold: true, fill: C.navy, anchor: "end", size: 24 });
      var qx = (a[2][0] - CX) * KS, qy = (a[2][1] - CY) * KS, lx = gx - 24 - F.textW(a[0], 24, true), d = "M" + r1(lx) + " " + (y - 8) + "L" + r1(qx) + " " + r1(qy);
      S("path", { d: d, stroke: "#fff", "stroke-width": 4.5, "stroke-opacity": .85 }, nm); S("path", { d: d, stroke: C.navy, "stroke-width": 1.5 }, nm); S("circle", { cx: r1(qx), cy: r1(qy), r: 5, fill: C.navy, stroke: "#fff", "stroke-width": 2 }, nm);
    });
    T(nm, gx + 64, y1 + 22, "How to read it", { bold: true, fill: C.navy, size: 24 }); T(nm, gx + 64, y1 + 58, "You look up from her feet: her right side is on the left of the picture.", { size: 24, w: 480, lh: 32 }); T(nm, gx + 64, y1 + 152, "The two black lines that leave the star to the sides run between the lobes. Blood would fill them too.", { size: 24, w: 480, lh: 32 });
    var cu = f.g("curve"), cx0 = gx + 52, cx1 = 1430, X = function (h) { return cx0 + h / 48 * (cx1 - cx0); };
    S("path", { d: "M" + cx0 + " " + (y0 + 1) + "H" + cx1, stroke: C.ink, "stroke-width": 2 }, cu); S("path", { d: "M" + cx0 + " " + Y(.51) + "H" + cx1, stroke: C.hair, "stroke-width": 1.5, "stroke-dasharray": "2 6", "stroke-linecap": "round" }, cu);
    [[0, "0"], [6, "6"], [12, "12"], [24, "24"], [36, "36"], [48, "48 h"]].forEach(function (q) { S("path", { d: "M" + r1(X(q[0])) + " " + y0 + "v8", stroke: C.ink, "stroke-width": 2 }, cu); T(cu, X(q[0]), y0 + 36, q[1], { size: 22, fill: C.muted, anchor: q[0] === 48 ? "end" : "middle" }); });
    T(cu, cx1, y0 + 74, "hours since it began: drag the point", { size: 22, fill: C.muted, anchor: "end" });
    var cv = S("path", { fill: "none", stroke: C.crim, "stroke-width": 5, "stroke-linejoin": "round" }, cu), cd = S("circle", { r: 15, stroke: C.crimd, "stroke-width": 3.5 }, cu), hl = T(cu, 0, 0, "", { bold: true, fill: C.crimd, size: 26, halo: true });
    T(cu, cx1, y1 + 14, "How white the star looks", { bold: true, fill: C.navy, anchor: "end", size: 24 }); T(cu, cx1, y1 + 46, "schematic, for a small bleed", { size: 22, fill: C.muted, anchor: "end" });
    var hit = S("rect", { x: cx0 - 20, y: y1 + 70, width: cx1 - cx0 + 30, height: y0 - y1 - 40, fill: "transparent" }, cu); f.drag(hit, function (x) { if (f.on.curve !== 2) return; f.set({ h: clamp((x - cx0) / (cx1 - cx0) * 48, 0, 48) }); });
    /* two groups of 100 people */
    var pit = 30, miss = [23, 88, 7, 51, 64, 36, 95, 12, 79, 40, 57, 3, 69, 81], xA = 0, xB = 372, gy = 94;
    function grid(name, x, head, sub) { var g = f.g(name, G), d = []; T(g, x, 26, head, { bold: true, size: 26, fill: C.navy }); T(g, x, 58, sub, { fill: C.muted, size: 22 }); for (var i = 0; i < 100; i++) d.push(S("circle", { cx: x + 11 + (i % 10) * pit, cy: gy + Math.floor(i / 10) * pit, r: 10.8, fill: C.cream, stroke: C.g3, "stroke-width": 1.5 }, g)); return d; }
    var dA = grid("gridA", xA, "Within six hours", "100 people who bled"), dB = grid("gridB", xB, "After six hours", "100 people who bled");
    var axg = f.g("axis", G), ay = 436, aw = 296; S("path", { d: "M" + xA + " " + ay + "H" + (xA + aw) + "M" + xB + " " + ay + "H" + (xB + aw), stroke: C.ink, "stroke-width": 2 }, axg);
    [[xA, "0", "start"], [xA + aw, "6 h", "end"], [xB, "6 h", "start"], [xB + aw, "14 days", "end"]].forEach(function (q) { S("path", { d: "M" + q[0] + " " + ay + "v8", stroke: C.ink, "stroke-width": 2 }, axg); T(axg, q[0], ay + 34, q[1], { size: 22, fill: C.muted, anchor: q[2] }); });
    function res(name, x, big, small) { var g = f.g(name, G); T(g, x, 516, big, { bold: true, size: 34, fill: name === "resB" ? C.crimd : C.blue }); T(g, x, 548, small, { size: 22, fill: C.muted }); return g; }
    res("resA", xA, "0 missed", "95% interval 0 to 3"); res("resB", xB, "14 missed", "95% interval 9 to 22");
    var hr = f.g("her", G), hx = xB + 139; S("path", { d: "M" + hx + " " + (ay - 3) + "l-10 -15h20z", fill: C.crim }, hr); T(hr, hx, ay - 26, "Priya, hour 40", { bold: true, fill: C.crimd, anchor: "middle", size: 22, halo: true, hw: 9 });
    var sx = 736, sw = 296;
    T(hr, sx, 26, "What her scan can say", { bold: true, size: 26, fill: C.navy }); T(hr, sx, 66, "If she has bled, a scan at this hour looks normal in about one of seven.", { w: sw, lh: 32, size: 24 });
    function side(name, head, txt) { var g = f.g(name, G); T(g, sx, 26, head, { bold: true, size: 26, fill: C.navy, w: sw }); T(g, sx, 66, txt, { w: sw, lh: 32, size: 24 }); return g; }
    side("early", "Why it works early", "The blood is still thick, and still where it left the artery."); side("late", "Why it fails late", "Less blood is left, and it is spread thin. The reading is honest: there is little to see.");
    var vt = f.g("vote", G); T(vt, sx, 26, "How many of the 100 late scans look normal?", { bold: true, size: 26, fill: C.navy, w: sw, lh: 34 });
    ["1", "5", "14", "40"].forEach(function (b, i) { f.btn({ layer: "vote", x: GX + sx + i * 74, y: 168, text: b, size: 28, pressed: function () { return guess === b; }, on: function () { guess = b; } }); });
    var mine = f.g("mine", G), mt = T(mine, sx, 290, "", { fill: C.navy, bold: true, size: 24 });
    /* the studies */
    var st = f.g("studies", G), Lx = 312, Rx = 1010, XS = function (v) { return Lx + (v - 70) / 30 * (Rx - Lx); }; T(st, 0, 26, "Bleeds that CT found, percent", { bold: true, size: 26, fill: C.navy });
    [70, 80, 90, 100].forEach(function (v) { S("path", { d: "M" + r1(XS(v)) + " 60V452", stroke: v === 100 ? C.g3 : C.hair, "stroke-width": 1.5, "stroke-dasharray": v === 100 ? null : "2 6", "stroke-linecap": "round" }, st); T(st, XS(v), 484, String(v), { size: 22, fill: C.muted, anchor: "middle" }); });
    [["h", "Within six hours"], ["Perry 2011", 100, 97, 100], ["Backes 2012", 98.5, 92.1, 100], ["Five studies pooled, 2016", 98.7, 97.1, 99.4], ["h", "Later"], ["Perry 2011, after 6 h", 85.7, 78.3, 90.9], ["Backes 2012, after 6 h", 90, 76.3, 97.2], ["Cortnum 2010, days 1 to 5", 100, null, null]].forEach(function (q, i) {
      var y = 78 + i * 49; if (q[0] === "h") { T(st, 0, y + 7, q[1], { bold: true, size: 22, fill: C.muted }); return; } T(st, 0, y + 7, q[0], { size: 22 }); var col = q[1] === 85.7 ? C.crim : i > 4 ? C.navy : C.blue; if (q[2]) S("path", { d: "M" + r1(XS(q[2])) + " " + y + "H" + r1(XS(q[3])) + "M" + r1(XS(q[2])) + " " + (y - 7) + "v14M" + r1(XS(q[3])) + " " + (y - 7) + "v14", stroke: col, "stroke-width": 2.5, fill: "none" }, st); S("circle", { cx: r1(XS(q[1])), cy: y, r: 8, fill: col }, st);
    });
    T(st, 0, 530, "The axis starts at 70. Lines are 95% intervals; the 2010 paper gives none for days 1 to 5.", { size: 22, fill: C.muted, w: 1030 });
    return {
      draw: function (P) {
        var h = P.h, w = WHITE(h), z = P.z, k = lerp(SM, 1, z), i, d = [];
        A(cam, { transform: "translate(0," + r1(lerp(18, 0, z)) + ") scale(" + F.r2(k * 1000) / 1000 + ")" }); cam.__b.setAttribute("opacity", F.r2(clamp(w / .95, 0, 1)));
        for (i = 0; i <= 70; i++) { var t = h * Math.pow(i / 70, 1.8); d.push([X(t), Y(WHITE(t))]); } cv.setAttribute("d", F.poly(d)); A(cd, { cx: r1(X(h)), cy: r1(Y(w)), fill: F.mix(CT.fluid, CT.blood, w) });
        F.setT(hl, "hour " + Math.round(h)); var e = X(h) > cx1 - 140; A(hl, { x: r1(X(h) + (e ? 0 : 26)), y: r1(Y(w) + (e ? -30 : w > .8 ? 52 : -22)), "text-anchor": e ? "middle" : "start" });
        dA.forEach(function (c, i) { var on = P.a * 100 > i; A(c, { fill: on ? C.blue : C.cream, stroke: on ? C.blue : C.g3 }); });
        dB.forEach(function (c, i) { var on = P.b * 100 > i, m = miss.indexOf(i) >= 0; A(c, { fill: on ? (m ? C.crim : C.blue) : C.cream, stroke: on ? (m ? C.crimd : C.blue) : C.g3, r: on && m ? 12 : 10.8 }); });
      },
      step: function (n) { if (n < 3) guess = null; F.setT(mt, guess ? "You said " + guess + "." : ""); }
    };
  }
});

F.define("thunder-odds", {
  W: 1456, H: 556, nW: 900, nH: 1010,
  aria: "One thousand people with the same story as dots, before and after a normal CT scan",
  steps: [
    { cap: "1,000 people come with a thunderclap headache. In the studies 36 of them have a bleed around the brain [@Roberts2022]. All 1,000 are scanned after hour six.", show: "dots pre", p: { p: 36, s: 0, sens: .857 } },
    { cap: "The scan finds 31 of the 36 (blue). They are no longer the question. <b>Everybody else has a normal scan. How many of them still have a bleed?</b>", show: "dots pre vote key", p: { s: .5 }, ms: 1200 },
    { cap: "Five. Five among 969 normal scans is about 1 in 190. The scan missed 14 in 100 bleeds; that is a different number from the chance that she has one.", show: "dots ~pre post sl key", p: { s: 1 }, ms: 1000 },
    { cap: "Now a more worrying story: sudden, with a stiff neck, while lifting. Say 100 of 1,000 bled. After the same normal scan 14 are left: 1 in 64.", show: "dots ~pre post sl key", p: { p: 100 }, ms: 1500 },
    { cap: "Had the scan been done in the first six hours, at most 3 of these 100 would be left. The hour on the scan matters as much as its result.", show: "dots ~pre post sl key", p: { sens: .97 }, ms: 1500 },
    { cap: "The calculation is only as good as the first number. For someone with a large, slow pupil nobody has that number: she was never one of these 1,000 people.", show: "dots ~pre ~post sl key her", p: { sens: .857 }, ms: 900 }
  ],
  build: function (f) {
    var N = f.narrow, cols = 50, pit = N ? 17.6 : 18, x0 = 9, y0 = 48, i, rnd = F.rng(5), order = [], g = f.g("dots"), D = [], guess = null, svg = f.svg;
    for (i = 0; i < 1000; i++) { order.push([rnd(), i]); D.push(S("circle", { cx: r1(x0 + (i % cols) * pit), cy: r1(y0 + Math.floor(i / cols) * pit), r: 4 }, g)); } order.sort(function (a, b) { return a[0] - b[0]; }); var rank = []; order.forEach(function (o, k) { rank[o[1]] = k; });
    T(g, 0, 22, "1,000 people, same story", { bold: true, size: 24, fill: C.navy }); var ky = y0 + 20 * pit + 22, key = f.g("key"); [[C.crim, "bled, scan normal", 6], [C.blue, "bled, scan positive", 6], [C.g2, "did not bleed", 4]].forEach(function (q, j) { var x = [0, 232, 476][j]; S("circle", { cx: x + 7, cy: ky - 7, r: q[2], fill: q[0] }, key); T(key, x + 24, ky, q[1], { size: 20, fill: C.muted }); });
    /* slider: how likely before the scan */
    var sl = f.g("sl"), sx = 6, sw = N ? 870 : 884, sy = ky + 76, V = function (p) { return Math.log(p / 10) / Math.log(50); }, U = function (u) { return 10 * Math.pow(50, u); }; T(sl, 0, sy - 28, "How many bled before the scan? Drag.", { fill: C.navy, bold: true }); S("path", { d: "M" + sx + " " + sy + "H" + (sx + sw), stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, sl);
    [10, 36, 100, 200, 500].forEach(function (p) { var x = sx + V(p) * sw; S("path", { d: "M" + r1(x) + " " + (sy + 9) + "v8", stroke: C.muted, "stroke-width": 1.5 }, sl); T(sl, x, sy + 38, String(p), { size: 20, fill: C.muted, anchor: p === 10 ? "start" : p === 500 ? "end" : "middle" }); });
    var kb = S("circle", { r: 13, cy: sy, fill: C.cream, stroke: C.navy, "stroke-width": 3.5 }, sl), hit = S("rect", { x: 0, y: sy - 22, width: sw + 12, height: 44, fill: "transparent" }, sl); f.drag(hit, function (x) { f.set({ p: Math.round(U(clamp((x - sx) / sw, 0, 1))) }); });
    /* right side */
    var R = S("g", { transform: N ? "translate(0,590)" : "translate(990,0)" }, svg), RX = N ? 0 : 990, RY = N ? 590 : 0, RW = N ? 880 : 460;
    function big(name, y, head) { var q = f.g(name, R); T(q, 0, y, head, { bold: true, size: 24, fill: C.navy }); S("path", { d: "M0 " + (y + 14) + "H" + RW, stroke: C.hair, "stroke-width": 1.5 }, q); return { a: T(q, 0, y + 72, "", { bold: true, size: 48, fill: C.navy }), b: T(q, 0, y + 106, "", { fill: C.muted }) }; }
    var pr = big("pre", 22, "Before the scan"), po = big("post", N ? 172 : 190, "After a normal scan"); po.a.setAttribute("fill", C.crimd);
    var vt = f.g("vote", R); T(vt, 0, N ? 172 : 190, "Bleeds left among the normal scans", { bold: true, size: 24, fill: C.navy }); [["0", 0], ["5", 5], ["31", 31], ["140", 140]].forEach(function (b, j) { f.btn({ layer: "vote", x: RX + j * 104, y: RY + (N ? 222 : 244), text: b[0], size: 26, pressed: function () { return guess === b[0]; }, on: function () { guess = b[0]; } }); });
    ["After hour six", "Within six hours"].forEach(function (t, j) { f.btn({ layer: "sl", x: RX + j * 196, y: RY + (N ? 340 : 372), text: t, size: 22, pressed: function () { return j ? f.P.sens > .9 : f.P.sens <= .9; }, on: function () { f.go({ sens: j ? .97 : .857 }, 700); f.P.sens = j ? .97 : .857; } }); });
    var note = f.g("sl", R); T(note, 0, N ? 398 : 430, "After hour six CT finds 85.7%, within six hours at least 97% of bleeds.", { size: 20, fill: C.muted, w: RW });
    var hr = f.g("her", R); S("path", { d: "M0 " + (N ? 456 : 478) + "v60", stroke: C.crim, "stroke-width": 4 }, hr); T(hr, 20, N ? 480 : 502, "Priya is not one of these dots.\nLook at her eyes first.", { bold: true, fill: C.crimd });
    return {
      draw: function (P) {
        var p = P.p, found = p * P.sens, left = p - found; D.forEach(function (c, i) { var k = rank[i], b = k < p - .001, m = k < left - .5 + .001 || (k < left && left < 1), sh = P.s; var hid = m ? sm(sh, 0, .45) - sm(sh, .55, .95) : 0, col = !b ? C.g2 : m ? F.mix(C.crim, C.g2, hid) : F.mix(C.crim, C.blue, sm(sh, 0, .5)); A(c, { fill: col, r: r1(b ? lerp(6, 3.6, hid) : 3.6), opacity: b && !m ? r1(lerp(1, .55, sm(sh, .5, 1)) * 100) / 100 : 1 }); });
        F.setT(pr.a, Math.round(p) + " of 1,000"); F.setT(pr.b, "have a bleed: 1 in " + Math.round(1000 / p)); var n0 = 1000 - p + left; F.setT(po.a, (left < 1 ? "1" : Math.round(left)) + " of " + Math.round(n0)); F.setT(po.b, (P.sens > .9 ? "at most " : "") + "1 in " + (n0 / left > 95 ? Math.round(n0 / left / 10) * 10 : Math.round(n0 / left)) + " still has a bleed"); kb.setAttribute("cx", r1(sx + V(clamp(p, 10, 500)) * sw)); f.paint();
      },
      step: function (n) { if (n < 1) guess = null; }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-pupils : which pupil is wrong?
   Two pupils, one lamp. The difference is measured in three lights; the light in which it is widest names the sick side. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1;
/* millimeters in the dark, in room light, in bright light: healthy = her left eye; hers from the examination, day 2, 11:46; the third set is a drawn example */
var EYE = { well: F.table([[0, 5], [.5, 3], [1, 2]]), sick: F.table([[0, 6], [.5, 5], [1, 4.5]]), horner: F.table([[0, 3.5], [.5, 2.5], [1, 1.8]]) };
var WHO = { well: ["well", "well"], her: ["sick", "well"], horner: ["horner", "well"] };

F.define("thunder-pupils", {
  W: 1456, H: 560, nW: 900, nH: 1010,
  aria: "Two eyes in dim, room and bright light, with the size of each pupil in millimeters",
  steps: [
    { cap: "Healthy eyes. Turn the light up and both pupils get small; turn it down and both get large. They move together, so the difference stays near zero.", show: "face dial plot lines who", p: { light: .5 } },
    { cap: "Priya in room light: right 5 mm, left 3 mm. The emergency note says the pupils are equal. <b>Which pupil is the sick one?</b>", show: "face dial q1", p: { light: .5 }, ms: 500 },
    { cap: "From one light nobody can tell: either the large one cannot close or the small one cannot open. So change the light. <b>In bright light, will the difference grow or shrink?</b>", show: "face dial plot pRoom q2", p: { light: .5 }, ms: 300 },
    { cap: "Bright light. The left pupil snaps down to 2 mm. The right one takes about two seconds to reach 4.5. The difference has grown to 2.5 mm.", show: "face dial plot lines pRoom pBright", p: { light: 1 }, ms: 700 },
    { cap: "Lights off. Both open, 6 and 5 mm, and the difference shrinks to 1 mm.", show: "face dial plot lines pRoom pBright pDark", p: { light: 0 }, ms: 700 },
    { cap: "The difference is widest in <b>bright</b> light. So the pupil that cannot get small is the sick one: the right.", show: "face dial plot lines pRoom pBright pDark rule", p: { light: 1 }, ms: 900 },
    { cap: "The opposite pattern in another patient: a small pupil that cannot open. The difference is widest in the <b>dark</b>. That is Horner syndrome; with sudden neck pain, think of a torn carotid artery.", show: "face dial plot lines rule2 who", p: { light: 0 }, ms: 900 },
    { cap: "Why it was missed: she was examined with the lights off because light hurt. One millimeter between two dark brown eyes, half closed. Look twice, once in bright light.", show: "face dial plot lines pDark why", p: { light: 0 }, ms: 900 },
    { cap: "And look at the lid on the same side: 1.5 mm lower. One nerve lifts the lid and closes the pupil. Two signs, one nerve.", show: "face dial lid plot ~lines ~pRoom ~pBright ~pDark", p: { light: 1 }, ms: 900 }
  ],
  build: function (f) {
    var N = f.narrow, svg = f.svg, P = f.P, who = "her", fw = N ? 900 : 880, face = F.face(f, f.g("face"), { x: 0, y: 0, w: fw, h: 318, k: 1.0, dy: 6 }), cur = { R: 3, L: 3 }, lp = null, g1 = null, g2 = null;
    var fg = f.g("face"); T(fg, 16, 36, "R", { bold: true, size: 26, fill: "#fff" }); T(fg, fw - 16, 36, "L", { bold: true, size: 26, fill: "#fff", anchor: "end" });
    /* size of each pupil under the picture, to scale */
    var ms = {}; ["R", "L"].forEach(function (s) { var x = face.eye[s][0]; ms[s] = { x: x, bar: S("path", { fill: "none", stroke: C.navy, "stroke-width": 3 }, fg), t: T(fg, x, 384, "", { bold: true, size: 32, fill: C.navy, anchor: "middle" }) }; }); var dif = T(fg, fw / 2, 384, "", { fill: C.muted, anchor: "middle" });
    /* the lamp */
    var dl = f.g("dial"), dx0 = 90, dx1 = fw - 90, dy = 462, DX = function (l) { return dx0 + l * (dx1 - dx0); }; S("path", { d: "M" + dx0 + " " + dy + "H" + dx1, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, dl); T(dl, 0, 428, "Light", { bold: true, fill: C.navy });
    [[0, "lights off"], [.5, "room light"], [1, "bright light"]].forEach(function (q) { S("path", { d: "M" + DX(q[0]) + " " + (dy + 14) + "v9", stroke: C.muted, "stroke-width": 1.5 }, dl); T(dl, DX(q[0]), dy + 60, q[1], { fill: C.muted, anchor: "middle" }); });
    var rays = S("path", { stroke: C.navy, "stroke-width": 2.5, "stroke-linecap": "round", fill: "none" }, dl), knob = S("circle", { r: 15, cy: dy, stroke: C.navy, "stroke-width": 3.5 }, dl), hit = S("rect", { x: dx0 - 40, y: dy - 34, width: dx1 - dx0 + 80, height: 64, fill: "transparent" }, dl); f.drag(hit, function (x) { f.set({ light: clamp((x - dx0) / (dx1 - dx0), 0, 1) }); });
    /* the plot: size against light */
    var Q = S("g", { transform: N ? "translate(0,560)" : "translate(960,0)" }, svg), QX = N ? 0 : 960, QY = N ? 560 : 0, pw = N ? 560 : 496, X = function (l) { return 40 + l * (pw - 60); }, Y = function (m) { return 372 - m * 47; }, pl = f.g("plot", Q);
    T(pl, 0, 24, "Pupil size, mm", { bold: true, fill: C.navy }); [0, 2, 4, 6].forEach(function (m) { S("path", { d: "M34 " + Y(m) + "H" + (pw - 6), stroke: m ? C.hair : C.ink, "stroke-width": m ? 1.5 : 2, "stroke-dasharray": m ? "2 6" : null, "stroke-linecap": "round" }, pl); T(pl, 22, Y(m) + 7, String(m), { size: 20, fill: C.muted, anchor: "end" }); });
    [[0, "off", "start"], [.5, "room", "middle"], [1, "bright", "end"]].forEach(function (q) { S("path", { d: "M" + X(q[0]) + " " + Y(0) + "v8", stroke: C.ink, "stroke-width": 2 }, pl); T(pl, X(q[0]) + (q[2] === "end" ? 14 : q[2] === "start" ? -14 : 0), Y(0) + 34, q[1], { size: 20, fill: C.muted, anchor: q[2] }); });
    var ln = f.g("lines", Q), lR = S("path", { fill: "none", "stroke-width": 5, "stroke-linecap": "round" }, ln), lL = S("path", { fill: "none", stroke: C.blue, "stroke-width": 5, "stroke-linecap": "round" }, ln), tR = T(ln, 0, 0, "right", { bold: true, halo: true }), tL = T(ln, 0, 0, "left", { bold: true, fill: C.blue, halo: true });
    var cR = S("circle", { r: 9, "stroke-width": 2 }, ln), cL = S("circle", { r: 9, fill: C.blue, stroke: C.navy, "stroke-width": 2 }, ln);
    function gap(name, l, txt, dx) { var g = f.g(name, Q), a = EYE.sick(l), b = EYE.well(l), x = X(l) + dx; S("path", { d: "M" + (x - 6) + " " + r1(Y(a) + 4) + "h12M" + x + " " + r1(Y(a) + 4) + "V" + r1(Y(b) - 4) + "M" + (x - 6) + " " + r1(Y(b) - 4) + "h12", stroke: C.ink, "stroke-width": 2, fill: "none" }, g); T(g, x + 12, (Y(a) + Y(b)) / 2 + 8, txt, { bold: true, halo: true, size: 24 }); [["sick", a, C.crim, C.crimd], ["well", b, C.blue, C.navy]].forEach(function (q) { S("circle", { cx: X(l), cy: r1(Y(q[1])), r: 7, fill: q[2], stroke: q[3], "stroke-width": 1.5 }, g); }); }
    gap("pDark", 0, "1.0", 0); gap("pRoom", .5, "2.0", 0); gap("pBright", 1, "2.5", -66);
    /* words under the plot */
    var ty = N ? 470 : 460; function word(name, txt, col) { var g = f.g(name, Q); S("path", { d: "M2 " + (ty - 20) + "v" + (N ? 58 : 84), stroke: col, "stroke-width": 4 }, g); T(g, 18, ty, txt, { w: N ? 860 : 474, lh: 29, bold: true, fill: C.navy }); }
    word("rule", "Widest in bright light: the large pupil is sick. Widest in the dark: the small pupil is sick.", C.navy); word("rule2", "Widest in the dark: here the small pupil is sick.", C.navy);
    word("why", "The emergency examination: lights off, eyes half closed, 1 mm apart.", C.crim);
    var nw = f.g("who", fg); T(nw, fw / 2, 36, "", { bold: true, fill: "#fff", anchor: "middle", size: 24 }); var nwT = nw.lastChild || nw.children[0];
    /* the lid, with a ruler */
    var ld = f.g("lid"), k = 1 / .12, eyR = face.eye.R, eyL = face.eye.L; [[eyR, 8.5, "8.5 mm", C.crim, -1], [eyL, 10, "10 mm", C.blue, 1]].forEach(function (q) { var x = q[0][0] + q[4] * 146, b = q[0][1] + 46, t = b - q[1] * k; S("path", { d: "M" + (x - 9) + " " + r1(t) + "h18M" + x + " " + r1(t) + "V" + b + "M" + (x - 9) + " " + b + "h18", stroke: "#fff", "stroke-width": 6, fill: "none" }, ld); S("path", { d: "M" + (x - 9) + " " + r1(t) + "h18M" + x + " " + r1(t) + "V" + b + "M" + (x - 9) + " " + b + "h18", stroke: q[3] === C.crim ? C.crimd : C.navy, "stroke-width": 3, fill: "none" }, ld); T(ld, x + q[4] * -22, b + 40, q[2], { bold: true, fill: "#fff", anchor: q[4] < 0 ? "middle" : "middle", size: 26 }); });
    /* the two questions */
    function ask(layer, y, list, get, set) { list.forEach(function (b, i) { f.btn({ layer: layer, x: QX, y: QY + y + i * 62, text: b[1], size: 24, pressed: function () { return get() === b[0]; }, on: function () { set(b[0]); } }); }); }
    var q1 = f.g("q1", Q); T(q1, 0, 24, "Which pupil is the sick one?", { bold: true, size: 24, fill: C.navy }); ask("q1", 84, [["R", "The right: too large"], ["L", "The left: too small"], ["N", "One light cannot tell"]], function () { return g1; }, function (v) { g1 = v; });
    f.g("q2", Q); [["grow", "Grow"], ["same", "Stay"], ["shrink", "Shrink"]].forEach(function (b, i) { f.btn({ layer: "q2", x: QX + [0, 104, 200][i], y: QY + 482, text: b[1], size: 24, pressed: function () { return g2 === b[0]; }, on: function () { g2 = b[0]; } }); });
    function sizes(l) { var w = WHO[who]; return { R: EYE[w[0]](l), L: EYE[w[1]](l) }; }
    function paint() {
      var l = P.light, sickR = who === "her" && f.state >= 5, s = { R: { mm: cur.R, drop: who === "her" ? 1.5 : 0, h: who === "her" ? -3.4 : 0, v: who === "her" ? -1.1 : 0 }, L: { mm: cur.L }, light: l }; face.set(s);
      ["R", "L"].forEach(function (q) { var m = ms[q], w = face.px(cur[q]) / 2, bad = q === "R" && sickR; m.bar.setAttribute("d", "M" + r1(m.x - w) + " 328v14h" + r1(2 * w) + "v-14"); m.bar.setAttribute("stroke", bad ? C.crim : C.navy); m.t.setAttribute("fill", bad ? C.crimd : C.navy); F.setT(m.t, cur[q].toFixed(1) + " mm"); }); F.setT(dif, "difference " + Math.abs(cur.R - cur.L).toFixed(1) + " mm");
      var kx = DX(l), n = 8, d = "", i, r0 = 21, L = 3 + 12 * l; if (l > .06) for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2; d += "M" + r1(kx + Math.cos(a) * r0) + " " + r1(dy + Math.sin(a) * r0) + "L" + r1(kx + Math.cos(a) * (r0 + L)) + " " + r1(dy + Math.sin(a) * (r0 + L)); } A(rays, { d: d || "M0 0", opacity: l > .06 ? 1 : 0 }); A(knob, { cx: r1(kx), fill: F.mix(C.navy, "#FFFFFF", clamp(l * 1.5, 0, 1)) });
      var w = WHO[who], pr = [], pL = []; for (i = 0; i <= 40; i++) { var u = i / 40; pr.push([X(u), Y(EYE[w[0]](u))]); pL.push([X(u), Y(EYE[w[1]](u)) + (who === "well" ? 3 : 0)]); } lR.setAttribute("d", F.poly(pr)); lL.setAttribute("d", F.poly(pL)); var colR = who === "her" ? C.crim : who === "horner" ? C.crim : C.slate; lR.setAttribute("stroke", colR); A(cR, { fill: colR, stroke: who === "well" ? C.navy : C.crimd, cx: r1(X(l)), cy: r1(Y(cur.R)) }); A(cL, { cx: r1(X(l)), cy: r1(Y(cur.L)) });
      tR.setAttribute("fill", who === "well" ? C.slate : C.crimd); A(tR, { x: r1(X(.22)), y: r1(Y(EYE[w[0]](.22)) + (who === "horner" ? 32 : -16)) }); A(tL, { x: r1(X(.22)), y: r1(Y(EYE[w[1]](.22)) + (who === "horner" ? -16 : 34)) });
      F.setT(nwT, who === "well" ? "Healthy eyes" : who === "horner" ? "Another patient" : "");
    }
    function aim() { var t = sizes(P.light); if (f.still || !f.root.isConnected) { cur = t; paint(); return; } if (!lp || lp.off) lp = f.loop(function (dt) { var t = sizes(P.light); cur.L += (t.L - cur.L) * (1 - Math.exp(-dt / 170)); var up = t.R > cur.R, lag = who === "her" ? !up : who === "horner" && up;      /* third nerve: slow to close, opens at once. Horner: slow to open */ cur.R += (t.R - cur.R) * (1 - Math.exp(-dt / (lag ? 620 : 170))); if (Math.abs(cur.L - t.L) + Math.abs(cur.R - t.R) < .01) { cur = t; lp.off = true; } paint(); }); }
    var first = true;
    return { draw: function () { if (first) { cur = sizes(P.light); first = false; } aim(); paint(); }, step: function (n) { who = n === 0 ? "well" : n === 6 ? "horner" : "her"; if (n < 1) g1 = null; if (n < 2) g2 = null; if (f.prev == null) cur = sizes(P.light); } };
  }
});
})();
/* ------------------------------------------------------------ thunder-nerve : a nerve with its pupil fibers on the outside
   A cable cut across, beside the eye it serves. Press from outside, or close the tiny artery inside, and watch which fibers fail.
   Drawn, not measured: about 160 fibers stand for some 24,000; the pupil fibers lie on the upper surface. Her numbers: examination, day 2. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1, sm = F.sm;
var CX = 520, CY = 350, RX = 170, RY = 180, PR = 80, DX = 22;
/* the eye in each state: pupil mm, lid lower by mm, turned (degrees), and the words beside it */
var EYE = [
  { mm: 3, drop: 0, h: 0, v: 0, who: "A healthy right eye", w: ["3 mm, closes in light", "held up", "turns in, up and down"] },
  { mm: 5, drop: 1.5, h: -3.4, v: -1.1, who: "Priya", w: ["5 mm, slow", "1.5 mm low", "short, turning in and up"] },
  { mm: 7, drop: 4.2, h: -20, v: -9, who: "The whole nerve fails", w: ["wide, does not move", "closed (drawn half open)", "rolled out and down"] },
  { mm: 3, drop: 4.2, h: -20, v: -9, who: "Another person, with diabetes", w: ["3 mm, closes in light", "closed (drawn half open)", "rolled out and down"] }
];
F.define("thunder-nerve", {
  W: 1456, H: 560,
  aria: "A nerve drawn as a cable and cut across, with thin blue fibers on its upper surface and thicker dark fibers inside, beside the right eye that it serves",
  steps: [
    { cap: "The right third nerve does three jobs for one eye. It closes the pupil, it lifts the lid, and it turns the eye in, up and down.", show: "cable eye rows", p: { fib: .12, press: 0, core: 0, e: 0 } },
    { cap: "Cut it across. The fibers for the pupil are thin and lie on the surface, on top. The fibers for the lid and the muscles fill the inside.", show: "cable eye rows lab1", p: { fib: 1 }, ms: 900 },
    { cap: "Now something presses on it from outside. <b>What fails first?</b>", show: "cable ball eye ask arrow", p: { press: .04 }, ms: 600 },
    { cap: "The surface feels it first. The pupil no longer closes; the lid sinks a little, and the eye begins to lag. This is Priya’s right eye.", show: "cable ball eye rows lab2 mine", p: { press: .45, e: 1 }, ms: 1700 },
    { cap: "Press harder and the whole nerve fails: the lid closes, the eye rolls out and down, and the pupil stays wide.", show: "cable ball eye rows", p: { press: 1, e: 2 }, ms: 1700 },
    { cap: "The opposite case. Diabetes closes a tiny artery in the middle. Lid and muscles fail, but the rim is fed from the surface and survives. In most people the pupil still works [@Jacobson1998].", show: "cable eye rows lab3", p: { press: 0, core: 1, e: 3 }, ms: 1700 }
  ],
  build: function (f) {
    var P = f.P, svg = f.svg, rnd = F.rng(7), guess = null, fib = [], i, x, y;
    /* ---- the fibers: two rows for the pupil under the upper rim, a grid inside ---- */
    [[.91, 17], [.80, 13]].forEach(function (r, k) { for (var i = 0; i < r[1]; i++) { var a = lerp(-64, 64, (i + (k ? .5 : 0)) / (r[1] - (k ? 0 : 1))) * Math.PI / 180; fib.push({ x: Math.sin(a) * RX * r[0], y: -Math.cos(a) * RY * r[0], r: 7, pupil: true }); } });
    var row = 0, pit = 27; for (y = -RY + 14; y < RY; y += pit * .866, row++) for (x = -RX + (row % 2 ? pit / 2 : 0); x < RX; x += pit) { var px = x + (rnd() - .5) * 6, py = y + (rnd() - .5) * 6, rn = Math.hypot(px / RX, py / RY), an = Math.abs(Math.atan2(px / RX, -py / RY)) * 180 / Math.PI; if (rn > .91 || (rn > .7 && an < 72) || Math.hypot(px, py) < 26) continue; fib.push({ x: px, y: py, r: 8.6 + rnd() * 2.2 }); }
    /* ---- how far the surface gives way under the ball ---- */
    var N = 60, need = [];
    function setPress(p) { var top = CY - RY, yb = top - 10 + p * 156, yc = yb - PR, raw = [], j; f.ball = { x: CX + DX, y: yc };
      for (j = 0; j <= N; j++) { var x = lerp(-RX, RX, j / N), yt = -RY * Math.sqrt(Math.max(0, 1 - x * x / RX / RX)), q = x - DX, d = 0; if (Math.abs(q) < PR) d = Math.max(0, yc + Math.sqrt(PR * PR - q * q) + 5 - CY - yt); raw.push(d); }
      need = raw.map(function (v, j) { var s = 0, w = 0; for (var k = -5; k <= 5; k++) if (raw[j + k] != null) { var g = Math.exp(-k * k / 9); s += raw[j + k] * g; w += g; } return Math.max(v, s / w); }); f.dmax = Math.max.apply(null, need); }
    function D(x) { var t = clamp((x + RX) / (2 * RX), 0, 1) * N, k = Math.min(N - 1, Math.floor(t)); return lerp(need[k], need[k + 1], t - k); }
    function def(x, y) { var b = RY * Math.sqrt(Math.max(.0001, 1 - x * x / RX / RX)), w = Math.pow(clamp((b - y) / (2 * b), 0, 1), 1.5), g = .11 * Math.min(1, f.dmax / 130); return [CX + x * (1 + g * (1 - Math.abs(y) / RY * .5)), CY + y + D(x) * w]; }
    /* ---- the cable ---- */
    var cg = f.g("cable"), body = S("path", { fill: C.g1, stroke: C.slate, "stroke-width": 2.4, "stroke-linejoin": "round" }, cg), bid = F.uid("bd"), bcl = S("path", {}, S("clipPath", { id: bid }, f.defs)), bsh = S("g", { "clip-path": "url(#" + bid + ")" }, cg), sh = [0, 1, 2, 3].map(function (k) { return S("path", { fill: "none", stroke: C.slate, "stroke-opacity": .06, "stroke-width": 120 - k * 28 }, bsh); }), hi = S("path", { fill: "none", stroke: "#fff", "stroke-opacity": .5, "stroke-width": 34, "stroke-linecap": "round" }, bsh);
    var wires = [-.78, -.52, -.24, .06, .36].map(function (u) { return { u: u, p: S("path", { fill: "none", "stroke-width": 5, "stroke-linecap": "round" }, bsh) }; });
    var ball = f.g("ball"); var bg = S("g", null, ball), gid = F.uid("bg"), gr = S("radialGradient", { id: gid, cx: .42, cy: .36, r: .72 }, f.defs); [[0, "#C9383E"], [.62, C.crim], [1, C.crimd]].forEach(function (q) { S("stop", { offset: q[0], "stop-color": q[1] }, gr); }); S("circle", { r: PR, fill: "url(#" + gid + ")", stroke: C.crimd, "stroke-width": 2.4 }, bg);
    var fg = f.g("cable"), face = S("path", { fill: "#F9FAFB", stroke: C.slate, "stroke-width": 7, "stroke-linejoin": "round" }, fg), face2 = S("path", { fill: "none", stroke: C.g1, "stroke-width": 2.5 }, fg), inf = S("path", { fill: C.crim, opacity: 0 }, fg);
    fib.forEach(function (q) { q.o = S("circle", { r: r1(q.r), "stroke-width": 1.6 }, fg); q.i = S("circle", { r: r1(q.r * .56) }, fg); });
    var art = S("g", null, fg); S("circle", { r: 15, fill: C.cream, stroke: C.slate, "stroke-width": 4 }, art); var lum = S("circle", { r: 9, fill: C.sky }, art), plug = S("circle", { r: 11, fill: C.crimd, opacity: 0 }, art);
    /* ---- labels ---- */
    var l1 = f.g("lab1"); F.label(l1, 0, 40, "Pupil fibers", "thin, on the surface", { size: 26, ssize: 22, fill: C.blue, from: [168, 34], to: [CX - 96, CY - RY * .86 + 6] }); F.label(l1, 0, 548, "Fibers for the lid and the muscles", null, { size: 24, from: [394, 536], to: [CX - 76, CY + 104] });
    var l1b = f.g("lab1"); T(l1b, CX + 158, CY + RY - 4, "a tiny artery\nin the middle", { size: 22, fill: C.muted }); S("path", { d: "M" + (CX + 150) + " " + (CY + RY - 12) + "L" + (CX + 14) + " " + (CY + 12), stroke: C.muted, "stroke-width": 1.5 }, l1b);
    var l2 = f.g("lab2"); T(l2, CX + 128, 40, "pressure\nfrom outside", { size: 24, bold: true, fill: C.crimd }); T(l2, 0, 40, "Gray: fibers that no longer carry orders", { size: 22, fill: C.muted, w: 300 });
    var l3 = f.g("lab3"); T(l3, 0, 40, "The rim is fed\nfrom the surface", { size: 24, bold: true, fill: C.blue }); S("path", { d: "M196 44L" + (CX - 102) + " " + r1(CY - RY * .84), stroke: C.muted, "stroke-width": 1.5 }, l3); T(l3, CX + 158, CY + RY - 4, "the artery inside\nis closed", { size: 24, bold: true, fill: C.crimd }); S("path", { d: "M" + (CX + 150) + " " + (CY + RY - 12) + "L" + (CX + 14) + " " + (CY + 12), stroke: C.crimd, "stroke-width": 1.5 }, l3);
    var ar = f.g("arrow"); F.arrow(ar, CX + DX + 128, 20, CX + DX + 128, 112, { color: C.crimd, w: 3, head: 15 }); T(ar, CX + DX + 146, 76, "pressing", { size: 24, bold: true, fill: C.crimd });
    /* ---- the eye ---- */
    var EX = 880, EW = 576, EH = 330, eg = f.g("eye"), fc = F.face(f, eg, { x: EX, y: 0, w: EW, h: EH, k: 1.62, dx: 260 * 1.62, dy: -8 }), who = T(eg, EX + 18, EH - 18, "", { size: 26, bold: true, fill: "#fff" });
    var rg = f.g("rows"), rt = ["Pupil", "Lid", "Eye"].map(function (n, i) { var y = 386 + i * 56; if (i) S("path", { d: "M" + EX + " " + (y - 36) + "H" + (EX + EW), stroke: C.hair, "stroke-width": 1.5 }, rg); T(rg, EX, y, n, { size: 24, fill: C.muted }); return T(rg, EX + 108, y, "", { size: 26, bold: true, fill: C.navy }); });
    f.g("ask"); [["p", "The pupil"], ["m", "The lid and the movements"], ["a", "Everything together"]].forEach(function (b, i) { f.btn({ layer: "ask", x: EX, y: 382 + i * 64, text: b[1], size: 26, pressed: function () { return guess === b[0]; }, on: function () { guess = b[0]; } }); });
    var mg = f.g("mine"), mt = T(mg, EX, 548, "", { size: 22, fill: C.muted });
    function outline(k) { var p = [], j; for (j = 0; j < 96; j++) { var a = j / 96 * Math.PI * 2; p.push(def(Math.cos(a) * RX * k, Math.sin(a) * RY * k)); } return F.poly(p, true); }
    return {
      draw: function (P) {
        setPress(P.press); var p = P.press, lim = p <= .45 ? 74 * p / .45 : lerp(74, 470, (p - .45) / .55), d, j;
        var tp = [], bt = [], dent = D(0) * .94; for (j = 0; j <= 30; j++) { var t = j / 30, X = lerp(CX, -30, t); tp.push([X, lerp(CY - RY, 178, sm(t, 0, 1)) + dent * Math.exp(-Math.pow(t * 4.2, 2))]); bt.push([X, lerp(CY + RY, 474, sm(t, 0, 1))]); }
        d = F.poly(tp.concat(bt.slice().reverse()), true); body.setAttribute("d", d); bcl.setAttribute("d", d); sh.forEach(function (s) { s.setAttribute("d", F.poly(bt)); }); hi.setAttribute("d", F.poly(tp.map(function (q) { return [q[0], q[1] + 62]; })));
        wires.forEach(function (w) { var off = 16 + (1 - Math.abs(w.u)) * 0 + Math.abs(w.u) * 74, q = tp.map(function (z) { return [z[0] + w.u * 40, z[1] + off]; }), hit = p > .2 && Math.abs(w.u * RX - DX) < 60 + p * 90; w.p.setAttribute("d", F.poly(q)); A(w.p, { stroke: hit ? C.g3 : C.blue, "stroke-opacity": r1(.42 * (hit ? .8 : 1) * 100 * clamp(P.fib, .25, 1)) / 100 }); });
        face.setAttribute("d", outline(1)); face2.setAttribute("d", outline(.965)); A(bg, { transform: "translate(" + r1(f.ball.x) + "," + r1(f.ball.y) + ")" });
        inf.setAttribute("d", outline(.72)); inf.setAttribute("opacity", F.r2(.17 * P.core));
        fib.forEach(function (q) { var z = def(q.x, q.y), g = Math.hypot(z[0] - f.ball.x, z[1] - f.ball.y) - PR, rn = Math.hypot(q.x / RX, q.y / RY), dead = (p > .08 && g < lim) || (!q.pupil && rn < .76 * P.core), on = q.pupil ? C.blue : C.slate; A(q.o, { cx: r1(z[0]), cy: r1(z[1]), fill: dead ? C.g0 : "#fff", stroke: dead ? C.g2 : on, opacity: F.r2(P.fib) }); A(q.i, { cx: r1(z[0]), cy: r1(z[1]), fill: dead ? C.g2 : q.pupil ? C.blue : C.navy, opacity: F.r2(P.fib) }); });
        var c0 = def(0, 0); A(art, { transform: "translate(" + r1(c0[0]) + "," + r1(c0[1]) + ")", opacity: F.r2(P.fib) }); lum.setAttribute("opacity", F.r2(1 - P.core)); plug.setAttribute("opacity", F.r2(P.core));
        var k = clamp(P.e, 0, 3), a = EYE[Math.floor(k)], b = EYE[Math.ceil(k)], m = k - Math.floor(k); if (f.state === 5 || (f.prevE === 5 && m)) { a = EYE[2]; b = EYE[3]; }
        fc.set({ R: { mm: lerp(a.mm, b.mm, m), drop: lerp(a.drop, b.drop, m), h: lerp(a.h, b.h, m), v: lerp(a.v, b.v, m) }, L: {}, light: .56 });
      },
      step: function (n) { if (n < 2) guess = null; var e = EYE[[0, 0, 0, 1, 2, 3][n]]; F.setT(who, e.who); rt.forEach(function (t, i) { F.setT(t, e.w[i]); t.setAttribute("fill", (n === 3 || n === 4) && (i === 0) ? C.crimd : C.navy); }); F.setT(mt, guess ? "You said: " + { p: "the pupil", m: "the lid and the movements", a: "everything together" }[guess] + "." : ""); }
    };
  }
});
})();
/* ------------------------------------------------------------ thunder-window : why spinal fluid turns yellow, and which normal result counts at which hour
   One clock for everything: the spun tube, a drop under the lens, three tests. Numbers: Vermeulen 1989 (yellow), Perry 2011 (CT), Westerlaan 2011 and McCormack 2010 (angiogram), Perry 2006 and 2015 (the eye, the counts).
   The speed at which single cells burst is drawn, not measured. The yellow is the finding, so here it is a color of its own. */
(function () {
"use strict";
var F = window.ThunderFig, S = F.S, A = F.A, T = F.T, C = F.C, clamp = F.clamp, lerp = F.lerp, r1 = F.r1, sm = F.sm;
var LG = Math.log10(672), STOPS = [[1, "#EAF1F5"], [3, "#F4DDD8"], [6, "#EFC4BB"], [10, "#EBC79C"], [14, "#E8CB74"], [40, "#E4C24A"], [168, "#E7CB64"], [336, "#ECD88F"], [672, "#F1E8C6"]];
function tint(h) { var i = 0; h = clamp(h, 1, 672); while (i < STOPS.length - 2 && h > STOPS[i + 1][0]) i++; var a = STOPS[i], b = STOPS[i + 1]; return F.mix(a[1], b[1], clamp((Math.log(h) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0])), 0, 1)); }
function name(h) { return h < 47.5 ? "Hour " + Math.round(h) : h < 160 ? "Day " + Math.round(h / 24) : "Week " + Math.max(1, Math.round(h / 168)); }
var RED = "#A93A36", REDL = "#C9605A";

F.define("thunder-window", {
  W: 1456, H: 560,
  aria: "A tube of spinal fluid after spinning, a magnified drop of it, and three tests drawn against the hours and weeks after a bleed",
  steps: [
    { cap: "Marta’s spinal fluid, had it been taken one hour after a bleed. Spin the tube: the red cells sink, and the fluid on top is clear. After a needle that hit a vein it looks the same.", show: "tube lens how", p: { h: 1 } },
    { cap: "Within hours the cells burst and spill hemoglobin, the red dye of the blood. The fluid on top turns pink.", show: "tube lens how", p: { h: 7 }, ms: 2600, ease: "lin" },
    { cap: "Then cells of the lining turn hemoglobin into bilirubin, and the fluid turns <b>yellow</b> [@Cruickshank2001]. This takes about 12 hours. Blood from a needle is minutes old and leaves the fluid clear.", show: "tube lens needle", p: { h: 40 }, ms: 2800, ease: "lin" },
    { cap: "Marta is at hour 40. <b>Which of these, if it comes back normal, lets her go home?</b> There may be more than one.", show: "tube lens axis cur names pick", p: { h: 40 }, ms: 300 },
    { cap: "Not the plain CT. Clear fluid does, between hour 12 and week 2: fewer than 2,000 red cells in the last tube and no yellow [@Perry2015]. After a normal CT, a clean angiogram does as well: 99.4% in a model [@McCormack2010].", show: "tube lens axis cur names bars pick", p: { h: 40, bar: 1 }, ms: 1500 },
    { cap: "The eye is a poor judge. If you see yellow, believe it: of people who had not bled, 97% had none [@Perry2006]. If you see none, ask for the absorbance scan: the eye saw yellow in 7 of 15 bleeds [@Perry2015].", show: "~tube ~lens eye", p: {}, ms: 300 }
  ],
  build: function (f) {
    var svg = f.svg, P = f.P, rnd = F.rng(21), pick = {}, i;
    /* ---- the tube after spinning ---- */
    function tube(g, cx, w, top, bot) {
      var id = F.uid("tb"), r = w / 2, d = "M" + (cx - r) + " " + top + "V" + (bot - r) + "A" + r + " " + r + " 0 0 0 " + (cx + r) + " " + (bot - r) + "V" + top + "Z"; S("path", { d: d }, S("clipPath", { id: id }, f.defs)); var inn = S("g", { "clip-path": "url(#" + id + ")" }, g), y0 = top + 66;
      S("rect", { x: cx - r, y: top, width: w, height: bot - top, fill: "#FCFCFB" }, inn); var fl = S("rect", { x: cx - r, y: y0, width: w, height: bot - y0 }, inn), pl = S("path", { fill: RED }, inn), sh = S("rect", { x: cx - r + 7, y: top, width: 9, height: bot - top, fill: "#fff", opacity: .55 }, inn), ln = S("path", { d: "M" + (cx - r) + " " + y0 + "H" + (cx + r), stroke: C.g3, "stroke-width": 2 }, inn);
      S("path", { d: d, fill: "none", stroke: C.slate, "stroke-width": 2.6, "stroke-linejoin": "round" }, g); S("rect", { x: cx - r - 6, y: top - 22, width: w + 12, height: 24, rx: 3, fill: C.g1, stroke: C.slate, "stroke-width": 2.2 }, g);
      return { set: function (col, ph) { fl.setAttribute("fill", col); pl.setAttribute("d", "M" + (cx - r) + " " + r1(bot - ph) + "Q" + cx + " " + r1(bot - ph + 7) + " " + (cx + r) + " " + r1(bot - ph) + "V" + bot + "H" + (cx - r) + "Z"); } };
    }
    var tg = f.g("tube"), nm = T(tg, 0, 34, "", { size: 34, bold: true, fill: C.navy }); T(tg, 0, 66, "after the bleed", { size: 22, fill: C.muted });
    var t1 = tube(tg, 84, 116, 118, 530);
    /* ---- one drop under the lens ---- */
    var lg = f.g("lens"), LX = 372, LY = 300, LR = 158, lid = F.uid("ln"); S("path", { d: "M84 250L" + (LX - 92) + " " + (LY - 128) + "M84 276L" + (LX - 92) + " " + (LY + 128), stroke: C.g3, "stroke-width": 1.5, fill: "none" }, lg); S("circle", { cx: 84, cy: 263, r: 13, fill: "none", stroke: C.g3, "stroke-width": 2 }, lg);
    S("circle", { cx: LX, cy: LY, r: LR }, S("clipPath", { id: lid }, f.defs)); var bg = S("circle", { cx: LX, cy: LY, r: LR }, lg), lin = S("g", { "clip-path": "url(#" + lid + ")" }, lg); S("circle", { cx: LX, cy: LY, r: LR, fill: "none", stroke: C.slate, "stroke-width": 3 }, lg);
    var cells = [], guard = 0; while (cells.length < 27 && guard++ < 6000) { var a = rnd() * 6.283, q = Math.sqrt(rnd()) * (LR - 8), x = LX + Math.cos(a) * q, y = LY + Math.sin(a) * q; if (cells.every(function (c) { return Math.hypot(c.x - x, c.y - y) > 44; })) cells.push({ x: x, y: y }); }
    cells.forEach(function (c, k) { c.tb = Math.pow(10, lerp(.42, 2.35, ((k * 7) % cells.length) / (cells.length - 1))); var rot = Math.round(rnd() * 180); c.d = []; for (var j = 0; j < 7; j++) { var b = rnd() * 6.283, e = 9 + rnd() * 30; c.d.push(S("circle", { cx: r1(c.x + Math.cos(b) * e), cy: r1(c.y + Math.sin(b) * e), r: 3.4 }, lin)); }
      c.g = S("ellipse", { cx: r1(c.x), cy: r1(c.y), rx: 19, ry: 17, transform: "rotate(" + rot + " " + r1(c.x) + " " + r1(c.y) + ")", fill: "none", stroke: "#C98F8A", "stroke-width": 2, "stroke-dasharray": "7 5" }, lin); c.c = S("g", { transform: "rotate(" + rot + " " + r1(c.x) + " " + r1(c.y) + ")" }, lin); S("ellipse", { cx: r1(c.x), cy: r1(c.y), rx: 20, ry: 18, fill: REDL, stroke: RED, "stroke-width": 2 }, c.c); S("ellipse", { cx: r1(c.x), cy: r1(c.y), rx: 9, ry: 7.5, fill: "#DE8F88" }, c.c); });
    var lt = T(lg, LX, 500, "", { size: 24, bold: true, anchor: "middle", fill: C.navy }); T(lg, LX, 532, "one drop of the fluid on top", { size: 22, anchor: "middle", fill: C.muted }); 
    /* ---- how to look; the needle ---- */
    var hw = f.g("how"), HX = 660; T(hw, HX, 34, "How the laboratory looks at it", { size: 26, bold: true, fill: C.navy });
    [["1", "Spin the last tube. The cells sink to the bottom."], ["2", "Hold it against white paper, beside a tube of water."], ["3", "Look at the fluid on top. Forget the red below."]].forEach(function (r, k) { var y = 96 + k * 82; S("path", { d: "M" + HX + " " + (y - 40) + "H1440", stroke: C.hair, "stroke-width": 1.5 }, hw); T(hw, HX, y + 8, r[0], { size: 32, bold: true, fill: C.crim }); T(hw, HX + 48, y + 7, r[1], { size: 26, w: 720 }); }); S("path", { d: "M" + (HX + 2) + " 366V462", stroke: C.navy, "stroke-width": 4 }, hw); T(hw, HX + 26, 398, "In the first hours this test cannot tell a bleed\nfrom a needle injury. Wait until hour 12.", { size: 30, bold: true, fill: C.navy, lh: 44 });
    var ng = f.g("needle"); T(ng, HX, 34, "Two tubes, spun at the same minute", { size: 26, bold: true, fill: C.navy }); var ta = tube(ng, HX + 70, 104, 100, 430), tb = tube(ng, HX + 420, 104, 100, 430); ta.set(tint(40), 40); tb.set("#EAF1F5", 40);
    T(ng, HX + 144, 236, "Marta", { size: 28, bold: true, fill: C.navy }); T(ng, HX + 144, 272, "The blood has been\nthere for 40 hours.", { size: 24, lh: 31 }); T(ng, HX + 494, 236, "A needle in a vein", { size: 28, bold: true, fill: C.navy }); T(ng, HX + 494, 272, "The blood came\nin a minute ago.", { size: 24, lh: 31 }); T(ng, HX, 490, "The red is the same in both. Only the color on top tells them apart.", { size: 24, fill: C.ink });
    /* ---- three tests on one clock ---- */
    var x0 = 640, x1 = 1440, X = function (h) { return x0 + Math.log10(clamp(h, 1, 672)) / LG * (x1 - x0); }, ay = 486, ax = f.g("axis"); S("path", { d: "M" + x0 + " " + ay + "H" + x1, stroke: C.ink, "stroke-width": 2 }, ax);
    [[1, "1 h", "start"], [6, "6 h", "middle"], [12, "12 h", "middle"], [24, "1 day", "middle"], [168, "1 week", "middle"], [336, "2", "middle"], [672, "4", "end"]].forEach(function (q) { S("path", { d: "M" + r1(X(q[0])) + " " + ay + "v8", stroke: C.ink, "stroke-width": 2 }, ax); T(ax, X(q[0]), ay + 34, q[1], { size: 22, fill: C.muted, anchor: q[2] }); });
    var LN = [["Plain CT", 62], ["Spinal fluid", 206], ["CT angiogram, after a normal CT", 350]], ng2 = f.g("names"), br = f.g("bars"), bid = F.uid("br"), clip = S("rect", { x: x0, y: 0, height: 480, width: 0 }, S("clipPath", { id: bid }, f.defs)), bb = S("g", { "clip-path": "url(#" + bid + ")" }, br);
    LN.forEach(function (l) { T(ng2, x0, l[1] - 18, l[0], { size: 26, bold: true, fill: C.navy }); S("rect", { x: x0, y: l[1], width: x1 - x0, height: 44, fill: "none", stroke: C.g2, "stroke-width": 1.5 }, ng2); });
    function seg(a, b, y, fill, op) { S("rect", { x: r1(X(a)), y: y, width: r1(X(b) - X(a)), height: 44, fill: fill, opacity: op || 1 }, bb); }
    seg(1, 6, 62, C.navy); T(bb, X(1) + 14, 92, "121 of 121 found", { size: 22, bold: true, fill: "#fff" }); seg(6, 336, 62, C.g2); T(bb, X(6) + 14, 92, "102 of 119: one bleed in seven missed", { size: 22, bold: true, fill: C.ink });
    seg(1, 12, 206, C.band); T(bb, X(1) + 14, 236, "too early for yellow", { size: 22, fill: C.muted }); seg(12, 336, 206, "#E4C24A"); T(bb, X(12) + 14, 236, "yellow in everyone who had bled", { size: 22, bold: true, fill: C.ink }); seg(336, 504, 206, "#E4C24A", .8); seg(504, 672, 206, "#E4C24A", .5); T(bb, x1, 276, "20 of 22 in week 3, 10 of 14 in week 4", { size: 20, fill: C.muted, anchor: "end" });
    seg(1, 672, 350, C.blue); T(bb, X(1) + 14, 380, "98% at any hour: it shows the weak spot, not the blood", { size: 22, bold: true, fill: "#fff" });
    var cg = f.g("cur"), cl = S("path", { stroke: C.crim, "stroke-width": 2.5, "stroke-dasharray": "6 5" }, cg), ck = S("circle", { r: 12, cy: ay, fill: C.cream, stroke: C.crim, "stroke-width": 3.5 }, cg), ct = T(cg, 0, 22, "", { size: 22, bold: true, fill: C.crimd, anchor: "middle", halo: true }), hit = S("rect", { x: x0 - 12, y: ay - 24, width: x1 - x0 + 24, height: 66, fill: "transparent" }, cg); f.drag(hit, function (x) { if (f.on.cur !== 2) return; f.set({ h: Math.pow(10, clamp((x - x0) / (x1 - x0), 0, 1) * LG) }); });
    var ctb = null; [["ct", 62, false], ["csf", 206, true], ["cta", 350, true]].forEach(function (b) { var q = f.btn({ layer: "pick", x: x1, y: b[1] - 26, anchor: "end", text: "Home, if normal", size: 22, pressed: function () { return !!pick[b[0]] && f.state === 3; }, mark: function () { return f.state === 4 ? (b[2] ? "ok" : "no") : null; }, on: function () { if (f.state === 3) pick[b[0]] = !pick[b[0]]; } }); if (b[0] === "ct") ctb = q; });
    /* ---- the eye against the laboratory ---- */
    var eg = f.g("eye"); T(eg, 640, 34, "Fifteen people who had bled. The eye saw yellow in seven.", { size: 26, bold: true, fill: C.navy });
    for (i = 0; i < 15; i++) { var ex = 640 + (i % 8) * 98, ey = 70 + Math.floor(i / 8) * 176, y = i < 7, td = "M" + ex + " " + ey + "v88a26 26 0 0 0 52 0v-88z"; S("path", { d: td, fill: "#FCFCFB" }, eg); S("path", { d: "M" + ex + " " + (ey + 24) + "v64a26 26 0 0 0 52 0v-64z", fill: y ? "#E4C24A" : "#F3EBCB" }, eg); S("path", { d: "M" + (ex + 5) + " " + (ey + 100) + "a26 26 0 0 0 42 0z", fill: RED }, eg); S("path", { d: td, fill: "none", stroke: y ? "#8A7220" : C.g3, "stroke-width": 2.2, "stroke-linejoin": "round" }, eg); T(eg, ex + 26, ey + 142, y ? "seen" : "missed", { size: 20, bold: !y, anchor: "middle", fill: y ? C.muted : C.crimd }); }
    T(eg, 640, 458, "95% interval 22 to 73%. The absorbance scan sees what the eye cannot, but it also calls many healthy fluids yellow. Read it together with the count of red cells.", { size: 24, w: 800, lh: 33 });
    return {
      draw: function (P) {
        var h = clamp(P.h, 1, 672), col = tint(h), n = 0; F.setT(nm, name(h)); cells.forEach(function (c) { var on = h < c.tb, old = h > c.tb * 1.25 + 7; if (!on) n++; c.c.setAttribute("opacity", on ? 1 : 0); c.g.setAttribute("opacity", on ? 0 : F.r2(clamp(1.1 - Math.log10(h / c.tb) * .5, .15, 1))); c.d.forEach(function (d) { A(d, { opacity: on ? 0 : F.r2(clamp(1.15 - Math.log10(h / c.tb) * .45, .15, 1)), fill: old ? "#B8901C" : "#C9605A" }); }); });
        t1.set(col, lerp(70, 18, n / cells.length)); bg.setAttribute("fill", F.mix(col, "#FFFFFF", .35)); F.setT(lt, n === 0 ? "red cells, whole" : h < 12 ? "cells burst: hemoglobin" : "bilirubin: yellow");
        A(cl, { d: "M" + r1(X(h)) + " 32V" + ay }); ck.setAttribute("cx", r1(X(h))); F.setT(ct, name(h).toLowerCase()); ct.setAttribute("x", r1(X(h))); clip.setAttribute("width", r1((x1 - x0) * (P.bar || 0)));
      },
      step: function (n) { if (n < 3) pick = {}; f.setBtn(ctb, n === 4 ? "Not by itself" : "Home, if normal"); }
    };
  }
});
})();
