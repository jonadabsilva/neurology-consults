/* viewer.js: the radiology viewer. One file, no libraries, no network calls, works from file://.
   What a case author can set, the API and the keys: docs/VIEWER.md
   1 small tools · 2 color ramps · 3 background worker · 4 volume store · 5 geometry · 6 pixels · 7 rotating projection
   8 masks and volumes · 9 scene and panes · 10 the full viewer · 11 inline viewer · 12 styles */
(function () {
"use strict";
if (window.ConsultViewer) return;
const SRC = (document.currentScript && document.currentScript.src) || "";
const API = window.ConsultViewer = { base: /engine\/[^/]*$/.test(SRC) ? SRC.replace(/engine\/[^/]*$/, "") : "", cap: (navigator.deviceMemory || 8) <= 4 || (window.matchMedia && matchMedia("(pointer: coarse)").matches) ? 5e8 : 1.2e9 };   // cap: bytes of unpacked images kept

/* ==================== 1. small tools ==================== */
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const now = () => performance.now();
const pause = () => new Promise(ok => setTimeout(ok, 0));
const mod = (a, n) => ((a % n) + n) % n;
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const minus = s => String(s).replace(/-/g, "\u2212");
function h(tag, at, ...kids) {
  const e = document.createElement(tag);
  for (const k in at || {}) {
    const v = at[k]; if (v == null || v === false) continue;
    if (k === "cls") e.className = v; else if (k === "html") e.innerHTML = v; else if (k === "on") for (const n in v) e.addEventListener(n, v[n]);
    else e.setAttribute(k, v === true ? "" : v);
  }
  kids.forEach(k => { if (k != null && k !== false) e.append(k); }); return e;
}
const say = (e, s) => { if (e.__s !== s) { e.__s = s; e.textContent = s; } };       // write text only when it changes

/* ==================== 2. color ramps (project palette, lightness rises steadily from dark to light) ==================== */
const COL = { crimson: "#B81D24", crimsonD: "#961720", navy: "#0F2B4C", blue: "#0072B2", sky: "#4BA1D4", slate: "#3B5B7C", lav: "#AE7EB8", g1: "#DCE2E8", g2: "#B9C3CE", g3: "#8A99A8", cream: "#F5F2EB", hair: "#C8C2B4" };
const LABELS = [null, COL.crimson, COL.sky, COL.lav, COL.slate, COL.g2];
const rgb = x => [1, 3, 5].map(i => parseInt(x.substr(i, 2), 16));
function toLab(x) {
  const [r, g, b] = rgb(x).map(c => (c /= 255) <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4)), f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const X = f((.4124 * r + .3576 * g + .1805 * b) / .95047), Y = f(.2126 * r + .7152 * g + .0722 * b), Z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
}
function fromLab(l) {
  const y = (l[0] + 16) / 116, g = t => t > .2069 ? t * t * t : (t - 16 / 116) / 7.787, X = .95047 * g(y + l[1] / 500), Y = g(y), Z = 1.08883 * g(y - l[2] / 200);
  return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z].map(c => clamp(Math.round(255 * (c <= .0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - .055)), 0, 255));
}
/* stops: position 0..1 and color. fade [from, to]: laid over anatomy, values below "from" are clear and the map is full from "to" on (high = delayed or active);
   without fade every value is painted. tmax: at its usual window of 0 to 12 s, 6 s is the crimson itself, less is dark, more runs to light */
const RAMPS = {
  cbf: { stops: [[0, "#000000"], [.18, COL.navy], [.48, COL.blue], [.66, COL.sky], [1, COL.cream]] },
  cbv: { stops: [[0, "#000000"], [.62, COL.lav], [1, COL.cream]] },
  tmax: { stops: [[0, "#000000"], [.4, COL.crimsonD], [.5, COL.crimson], [1, COL.cream]], fade: [.2, .5] },
  suv: { stops: [[0, "#000000"], [.18, COL.navy], [.4, COL.slate], [.64, COL.g3], [.82, COL.hair], [1, COL.cream]], fade: [0, .2] },
  dat: { stops: [[0, "#000000"], [.3, COL.navy], [.56, COL.blue], [.75, COL.sky], [1, COL.cream]], fade: [0, .35] },
  mask: { stops: [[0, "#000000"], [1, COL.crimson]] },
  grey: { stops: null } };
const LUTS = {};
function lut(name, inv) {                                                            // 256 colors packed for an Int32 view of the pixel buffer
  const id = name + (inv ? "-" : ""); if (LUTS[id]) return LUTS[id];
  const st = (RAMPS[name] || RAMPS.grey).stops, L = st && st.map(s => toLab(s[1])), out = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    const t = (inv ? 255 - i : i) / 255; let c = [t * 255 | 0, t * 255 | 0, t * 255 | 0];
    if (st) { let k = 1; while (k < st.length - 1 && t > st[k][0]) k++; const f = clamp((t - st[k - 1][0]) / (st[k][0] - st[k - 1][0]), 0, 1); c = fromLab(L[k - 1].map((a, j) => a + (L[k][j] - a) * f)); }
    out[i] = 255 << 24 | c[2] << 16 | c[1] << 8 | c[0];
  }
  return LUTS[id] = out;
}
const BLACK = 255 << 24, cssOf = u => `rgb(${u & 255},${u >> 8 & 255},${u >> 16 & 255})`;

/* ==================== 3. background worker: unpacks volumes and computes the rotating projection ==================== */
/* This function is turned into the source text of a worker, so it must not use anything outside itself. */
function crew(self) {
  let chain = Promise.resolve(); const J = {};
  self.onmessage = e => { const m = e.data; chain = chain.then(() => run(m)).then(r => self.postMessage(Object.assign({ q: m.q }, r), r.buf ? [r.buf] : []), x => { delete J[m.id]; self.postMessage({ q: m.q, err: String(x && x.message || x) }); }); };
  async function run(m) {
    if (m.cmd === "feed") return feed(m);
    if (m.cmd === "rot") return rot(m);
    if (m.cmd === "drop") { delete J[m.id]; return {}; }
    return modern();
  }
  function modern() { if (typeof DecompressionStream === "undefined") throw new Error("old-browser"); return {}; }
  function bytes(s) {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
    const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u;
  }
  /* One layer: the bytes are kept. Several layers (CT): one 16-bit volume in steps of the finest layer; where the fine layer is saturated the next one fills in. */
  async function feed(m) {
    modern(); const j = J[m.id] || (J[m.id] = { out: m.layers > 1 ? new Int16Array(m.n) : new Uint8Array(m.n), cl: 0, ch: 255 });
    if (m.first) {
      const ds = new DecompressionStream("gzip"), rd = ds.readable.getReader(); j.w = ds.writable.getWriter(); j.pos = 0; j.t = new Int16Array(256);
      for (let u = 0; u < 256; u++) j.t[u] = Math.round(m.a + m.b * u);
      j.pump = (async () => { for (;;) { const r = await rd.read(); if (r.done) return; put(j, m, r.value); } })(); j.pump.catch(() => {});
    }
    await j.w.write(bytes(m.s)); m.s = null;
    if (m.last) { await j.w.close(); await j.pump; if (j.pos !== m.n) throw new Error("size"); j.cl = Math.min(j.cl, m.a); j.ch = Math.max(j.ch, m.a + 255 * m.b); }
    if (!m.end) return { pos: j.pos };
    delete J[m.id]; return { buf: j.out.buffer, box: boxOf(j.out, m.dims, m.thr) };
  }
  function put(j, m, u) {
    const out = j.out, n = u.length; let q = j.pos;
    if (m.layers === 1) out.set(u, q);
    else if (m.li === 0) for (let i = 0; i < n; i++) out[q + i] = u[i];
    else { const t = j.t, cl = j.cl, ch = j.ch; for (let i = 0; i < n; i++, q++) { const v = out[q]; if (v >= ch) { const x = t[u[i]]; if (x > ch) out[q] = x; } else if (v <= cl) { const x = t[u[i]]; if (x < cl) out[q] = x; } } }
    j.pos += n;
  }
  function boxOf(d, N, t) {                                                          // where the body is: used to fit the picture to the pane
    const c = N.map(n => new Int32Array(n)), s = 3, nx = N[0], xy = N[0] * N[1];
    for (let k = 0; k < N[2]; k += s) for (let y = 0; y < N[1]; y += s) for (let x = 0, q = k * xy + y * nx; x < nx; x += s, q += s) if (d[q] > t) { c[0][x]++; c[1][y]++; c[2][k]++; }
    return c.map((a, n) => { const need = .004 * N[(n + 1) % 3] * N[(n + 2) % 3] / 9; let lo = 0, hi = a.length - 1; while (lo < hi && a[lo] <= need) lo++; while (hi > lo && a[hi] <= need) hi--; return hi - lo < a.length * .15 ? [0, a.length - 1] : [Math.max(0, lo - s), Math.min(a.length - 1, hi + s)]; });
  }
  /* Rotating maximum projection, slice by slice: every angle of one axial slice gives one row of every frame. Rays sample each voxel row once with linear interpolation. */
  function runs(P, w, n) {                                                           // [row, first, last] of every stretch of visible voxels
    const r = []; for (let y = 0; y < n; y++) { let a = -1, z = 0; for (let x = 0, o = y * w; x < w; x++) if (P[o + x]) { if (a < 0) a = x; z = x; } else if (a >= 0 && x - z > 2) { r.push(y, a, z); a = -1; } if (a >= 0) r.push(y, a, z); } return r;
  }
  function sweep(P, w, R, acc, U, B, D) {                                            // B, D: bin and depth weight as c0 + c1 * x + c2 * y
    const di = 1 / B[1];
    for (let n = 0; n < R.length; n += 3) {
      const y = R[n], o = y * w, by = B[0] + B[2] * y, dy = D[0] + D[2] * y, e0 = by + B[1] * (R[n + 1] - .999), e1 = by + B[1] * (R[n + 2] + .999);
      const lo = Math.max(0, Math.ceil(e0 < e1 ? e0 : e1)), hi = Math.min(U - 1, Math.floor(e0 < e1 ? e1 : e0));
      for (let b = lo; b <= hi; b++) { const x = (b - by) * di, i = x | 0, v = P[o + i], g = (v + (P[o + i + 1] - v) * (x - i)) * (dy + D[1] * x); if (g > acc[b]) acc[b] = g; }
    }
  }
  function rot(m) {
    const { w, h, ns, na, U, du, sx, sy, X0, Y0, deep, dim } = m, src = new Uint8Array(m.src), out = new Uint8Array(ns * na * U), acc = new Float32Array(U), tp = new Uint8Array(w * h);
    for (let s = 0; s < ns; s++) {
      const P = src.subarray(s * w * h, (s + 1) * w * h), ra = runs(P, w, h); if (!ra.length) continue;
      for (let y = 0; y < h; y++) for (let x = 0, o = y * w; x < w; x++) tp[x * h + y] = P[o + x];
      const rb = runs(tp, h, w);
      for (let a = 0; a < na; a++) {
        const f = a / na * 2 * Math.PI, ux = -Math.cos(f), uy = Math.sin(f), dx = -uy, dy = ux, k = -dim / (2 * deep), b0 = (ux * X0 + uy * Y0) / du + U / 2 - .5, d0 = 1 + k * (dx * X0 + dy * Y0 + deep);
        acc.fill(0);
        if (Math.abs(ux) >= Math.abs(uy)) sweep(P, w, ra, acc, U, [b0, ux * sx / du, uy * sy / du], [d0, k * dx * sx, k * dy * sy]);
        else sweep(tp, h, rb, acc, U, [b0, uy * sy / du, ux * sx / du], [d0, k * dy * sy, k * dx * sx]);
        for (let b = 0, o = (s * na + a) * U; b < U; b++) out[o + b] = acc[b] > 254.5 ? 255 : acc[b] + .5;
      }
    }
    return { buf: out.buffer };
  }
}
let seq = 0; const pend = {}, staff = [];
function hire() {
  const got = e => { const m = e.data, f = pend[m.q]; if (!f) return; delete pend[m.q]; if (m.err) f.no(new Error(m.err)); else f.ok(m); };
  const w = { busy: 0 }; let real = null;
  const here = () => { const s = { postMessage: m => got({ data: m }) }; crew(s); w.send = m => setTimeout(() => s.onmessage({ data: m }), 0); w.here = true; };
  try { real = new Worker(URL.createObjectURL(new Blob(["(" + crew + ")(self)"], { type: "text/javascript" }))); real.onmessage = got; w.send = (m, t) => real.postMessage(m, t || []); w.end = () => real.terminate(); }
  catch (e) { here(); }
  /* a page policy can block workers without throwing: ask for a sign of life, otherwise do the work on this thread */
  w.ready = !real ? Promise.resolve(true) : Promise.race([ask(w, { cmd: "ping" }).then(() => true, e => { if (e.message === "old-browser") throw e; }), new Promise(ok => { real.onerror = () => ok(false); setTimeout(() => ok(false), 4000); })]).then(ok => { if (!ok) return here(); if (real) real.onerror = () => { for (const q in pend) if (pend[q].w === w) { pend[q].no(new Error("out of memory")); delete pend[q]; } }; });
  w.ready.catch(() => {}); staff.push(w); return w;
}
function ask(w, m, t) { w.busy++; return new Promise((ok, no) => { m.q = ++seq; pend[m.q] = { ok, no, w }; w.send(m, t); }).finally(() => { w.busy--; }); }
function worker(max) { const free = staff.find(w => !w.busy); return free || (staff.length < max ? hire() : staff.reduce((a, b) => (b.busy < a.busy ? b : a))); }
const HANDS = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));

/* ==================== 4. volume store: script tags in, typed arrays out, oldest out first ==================== */
const vols = new Map(), jobs = {}, early = {}, hear = new Set(), scenes = new Set();   // early: data that arrived before anyone asked (single-file builds)
window.__vol = (key, d) => { if (jobs[key]) jobs[key].d = d; else (early[key] = early[key] || { parts: {} }).d = d; };
window.__volpart = (key, l, p, s) => { const j = jobs[key] || (early[key] = early[key] || { parts: {} }), k = l + "." + p; if (j.wait && j.wait[k]) { j.wait[k](s); delete j.wait[k]; } else j.parts[k] = s; };
const tell = r => hear.forEach(f => f(r));
const fileOf = key => { const i = key.indexOf("/"), pk = key.slice(0, i); return (pk === "shared" ? "shared/vols/" : (window.CONSULT_SCANS || {})[pk] || "cases/" + pk + "/vols/") + key.slice(i + 1); };      // CONSULT_SCANS (scans.js): another folder for the scans of a case
const missing = f => { const e = new Error("missing"); e.file = f; return e; };
function script(rel) {
  return new Promise((ok, no) => { const s = document.createElement("script"); s.async = true; s.src = API.base + rel; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); no(missing(rel)); }; document.head.appendChild(s); });
}
function load(key) {
  let r = vols.get(key); if (r && r.state !== "error") { r.last = now(); return r.prom; }
  r = { key, state: "loading", p: 0, last: now(), V: null, bytes: 0 }; vols.set(key, r);
  r.prom = fetchVol(r).then(V => { r.V = V; r.state = "ready"; r.p = 1; r.bytes = V.data.byteLength; delete jobs[key]; tell(r); trim(); return V; }, e => { r.state = "error"; r.err = e; delete jobs[key]; tell(r); throw e; });
  r.prom.catch(() => {}); return r.prom;
}
async function fetchVol(r) {
  const key = r.key, file = fileOf(key), j = jobs[key] = early[key] || { parts: {} }; j.wait = {}; delete early[key];
  if (!j.d) { await script(file + ".js"); if (!j.d) throw missing(file + ".js"); }
  const d = j.d, nf = d.files || 0, n = d.dims[0] * d.dims[1] * d.dims[2], order = d.layers.map((L, i) => i).sort((a, b) => (d.layers[a].hi - d.layers[a].lo) - (d.layers[b].hi - d.layers[b].lo)), f0 = d.layers[order[0]], step = (f0.hi - f0.lo) / 255;
  let files = 1, fed = 0, next = 1, bad = false, halt; const lost = new Promise((ok, no) => { halt = no; }), show = () => { r.p = .5 * files / (nf + 1) + .5 * fed; r.files = [files, nf + 1]; tell(r); };
  lost.catch(() => {}); const part = (l, p) => { const k = l + "." + p; return j.parts[k] != null ? j.parts[k] : new Promise(ok => { j.wait[k] = ok; }); };
  const lane = async () => { while (next <= nf && !bad && !r.gone) { const f = file + ".p" + next++ + ".js"; try { await script(f); } catch (e) { bad = true; halt(e); } files++; show(); } };
  if (Object.keys(j.parts).length < nf) for (let i = 0; i < 3; i++) lane(); else files = nf + 1;
  show();
  const w = worker(2), id = "v" + ++seq; w.busy++;
  try {
    await w.ready; let out = null; const total = d.layers.reduce((a, L) => a + L.parts.length, 0); let c = 0;
    for (let o = 0; o < order.length; o++) {
      const L = d.layers[order[o]], np = L.parts.length;
      for (let p = 0; p < np; p++) {
        const k = order[o] + "." + p, s = L.parts[p] != null ? L.parts[p] : await Promise.race([part(order[o], p), lost]); L.parts[p] = null; delete j.parts[k];
        if (r.gone) throw new Error("released");
        out = await Promise.race([lost, ask(w, { cmd: "feed", id, n, dims: d.dims, layers: order.length, li: o, s, first: !p, last: p === np - 1, end: p === np - 1 && o === order.length - 1, a: (L.lo - f0.lo) / step, b: (L.hi - L.lo) / 255 / step, thr: d.kind === "ct" || d.kind === "cta" ? (-300 - f0.lo) / step : d.cmap ? 0 : 14 })]);
        fed = ++c / total; show();
      }
    }
    return volume(key, d, order.length > 1 ? new Int16Array(out.buf) : new Uint8Array(out.buf), out.box, f0.lo, step);
  } catch (e) { ask(w, { cmd: "drop", id }).catch(() => {}); throw e; } finally { w.busy--; }
}
function volume(key, d, data, box, inter, slope) {
  const A = d.affine, N = d.dims;
  return { key, N, st: [1, N[0], N[0] * N[1]], A, inv: inv3(A), sp: [0, 1, 2].map(j => Math.hypot(A[0][j], A[1][j], A[2][j])), data, a: slope, b: inter, lo: Math.min(...d.layers.map(L => L.lo)), hi: Math.max(...d.layers.map(L => L.hi)), one: d.layers.length === 1, kind: d.kind, unit: d.unit || (d.kind === "ct" || d.kind === "cta" ? "HU" : ""), win: d.win, cmap: d.cmap, box, rots: {} };
}
const weight = r => r.bytes + (r.V ? Object.values(r.V.rots).reduce((a, x) => a + (x.R ? x.R.data.byteLength : 0), 0) : 0);
function used() {
  const s = new Set(); scenes.forEach(c => { if (c.root && c.seen && !c.root.isConnected) c.kill(); });                 // an inline viewer whose slide was thrown away
  scenes.forEach(c => c.g.forEach(g => { [g.V, g.U, g.O, g.RV].forEach(v => v && s.add(v.key)); if (g.next) s.add(g.next); })); return s;
}
function trim() {                                                                    // keep the total under API.cap, never touch what is on screen
  let sum = 0; vols.forEach(r => { sum += weight(r); }); if (sum <= API.cap) return;
  const keep = used(); [...vols.values()].filter(r => r.state === "ready" && !keep.has(r.key)).sort((a, b) => a.last - b.last).forEach(r => { if (sum > API.cap) { sum -= weight(r); drop(r); } });
}
function drop(r) { r.gone = true; if (r.V) { if (r.V.pics) r.V.pics.forEach(b => b && b.close && b.close()); r.V.data = null; r.V = null; } vols.delete(r.key); }
/* a case closes: forget its volumes (all cases when no id is given), and the workers when nothing is left */
API.release = function (id) {
  const keep = used(); vols.forEach(r => { if ((!id || r.key.split("/")[0] === id) && !keep.has(r.key)) drop(r); });
  if (!vols.size) { staff.splice(0).forEach(w => w.end && w.end()); }
};

/* ==================== 5. geometry. World: mm, +x patient right, +y anterior, +z superior ==================== */
/* A slice picture has column 0 at the patient's right (axial, coronal) or front (sagittal) and row 0 at the front (axial) or top. */
const PL = {
  ax: { u: 0, v: 1, n: 2, L: ["R", "L", "A", "P"], name: "Axial" }, cor: { u: 0, v: 2, n: 1, L: ["R", "L", "S", "I"], name: "Coronal" },
  sag: { u: 1, v: 2, n: 0, L: ["A", "P", "S", "I"], name: "Sagittal" }, rot: { u: 0, v: 1, n: 2, L: ["", "", "S", "I"], name: "Rotating MIP" }, st: { u: 0, v: 1, n: 2, L: ["", "", "", ""], name: "" } };
function inv3(m) {
  const [a, b, c] = m[0], [d, e, f] = m[1], [g, k, i] = m[2], P = e * i - f * k, Q = f * g - d * i, R = d * k - e * g, t = a * P + b * Q + c * R;
  return [[P / t, (c * k - b * i) / t, (b * f - c * e) / t], [Q / t, (a * i - c * g) / t, (c * d - a * f) / t], [R / t, (b * g - a * k) / t, (a * e - b * d) / t]];
}
const v2w = (V, v) => [0, 1, 2].map(r => V.A[r][0] * v[0] + V.A[r][1] * v[1] + V.A[r][2] * v[2] + V.A[r][3]);
const w2v = (V, w) => { const d = [0, 1, 2].map(r => w[r] - V.A[r][3]); return [0, 1, 2].map(r => V.inv[r][0] * d[0] + V.inv[r][1] * d[1] + V.inv[r][2] * d[2]); };
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const dirOf = (V, ax) => [0, 1, 2].map(r => V.A[r][ax] / V.sp[ax]);                    // unit vector of a voxel axis in the world

/* ==================== 6. pixels ==================== */
const cubic = x => { x = Math.abs(x); return x < 1 ? (1.5 * x - 2.5) * x * x + 1 : x < 2 ? ((-.5 * x + 2.5) * x - 4) * x + 2 : 0; };   // Catmull-Rom: passes through every voxel value
/* one voxel row into a projection; across = 1 when the row runs along the picture, 0 when it runs through it */
function top(d, q, n, acc, o, across) { if (across) for (let x = 0; x < n; x++) { const v = d[q + x]; if (v > acc[o + x]) acc[o + x] = v; } else { let m = acc[o]; for (let x = 0; x < n; x++) { const v = d[q + x]; if (v > m) m = v; } acc[o] = m; } }
function low(d, q, n, acc, o, across) { if (across) for (let x = 0; x < n; x++) { const v = d[q + x]; if (v < acc[o + x]) acc[o + x] = v; } else { let m = acc[o]; for (let x = 0; x < n; x++) { const v = d[q + x]; if (v < m) m = v; } acc[o] = m; } }
function sum(d, q, n, acc, o, across) { if (across) for (let x = 0; x < n; x++) acc[o + x] += d[q + x]; else { let m = 0; for (let x = 0; x < n; x++) m += d[q + x]; acc[o] += m; } }
/* one slice, or a slab projected over ns slices, as real values in display orientation */
function slice(V, plane, idx, mode, ns, S) {
  const P = PL[plane], N = V.N, w = N[P.u], hh = N[P.v], d = V.data, a = V.a, b = V.b, st = V.st, n = w * hh;
  if (!S || S.length !== n) S = new Float32Array(n);
  if (V.flat) { for (let i = 0, q = idx * n; i < n; i++, q++) S[i] = d[q] * a + b; return S; }              // rotating frames are stored as pictures
  const su = st[P.u], sv = st[P.v], sn = st[P.n];
  if (mode === "off" || ns < 2) { for (let r = 0, o = 0; r < hh; r++) for (let c = 0, q = idx * sn + (hh - 1 - r) * sv + (w - 1) * su; c < w; c++, q -= su) S[o++] = d[q] * a + b; return S; }
  const lo = clamp(idx - (ns - 1 >> 1), 0, N[P.n] - 1), hi = clamp(lo + ns - 1, lo, N[P.n] - 1), R = [[0, N[0] - 1], [0, N[1] - 1], [0, N[2] - 1]], s = [0, 0, 0], acc = mode === "avg" ? new Int32Array(n) : new Int16Array(n).fill(mode === "mip" ? -32768 : 32767), f = mode === "mip" ? top : mode === "minip" ? low : sum;
  R[P.n] = [lo, hi]; s[P.u] = 1; s[P.v] = w; const x0 = R[0][0], len = R[0][1] - x0 + 1;
  for (let k = R[2][0]; k <= R[2][1]; k++) for (let y = R[1][0]; y <= R[1][1]; y++) f(d, k * st[2] + y * st[1] + x0, len, acc, k * s[2] + y * s[1], s[0]);
  const g = mode === "avg" ? a / (hi - lo + 1) : a; for (let i = 0; i < n; i++) S[n - 1 - i] = acc[i] * g + b;   // both picture axes run against the voxel axes
  return S;
}
const flat = (V, plane, idx, mode, ns, S) => ({ S: slice(V, plane, idx, mode, ns, S), w: V.N[PL[plane].u], h: V.N[PL[plane].v] });
/* Scans of one patient are often tilted against each other (gantry, head holder). Parallel grids are read slice by slice; a tilted volume U is
   interpolated (trilinear, at its own finest voxel size) in the plane of the slice shown from V. */
function parallel(U, V) { const k = V.key; U.par = U.par || {}; if (U.par[k] == null) U.par[k] = [0, 1, 2].every(a => { const p = dirOf(U, a), q = dirOf(V, a); return p[0] * q[0] + p[1] * q[1] + p[2] * q[2] > .99997; }); return U.par[k]; }
function extent(U, V, plane) {                                                       // what U covers in that plane, in mm from voxel 0 of V along the two picture axes
  const k = V.key + plane; U.ext = U.ext || {}; if (U.ext[k]) return U.ext[k]; const P = PL[plane], e = [dirOf(V, P.u), dirOf(V, P.v)], o = v2w(V, [0, 0, 0]), step = Math.min(...U.sp), lo = [1e9, 1e9], hi = [-1e9, -1e9];
  for (let c = 0; c < 8; c++) { const d = sub(v2w(U, [0, 1, 2].map(a => (c >> a & 1 ? U.N[a] - 1 : 0))), o); e.forEach((x, i) => { const v = d[0] * x[0] + d[1] * x[1] + d[2] * x[2]; lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); }); }
  return U.ext[k] = { step, a: hi[0], b: hi[1], w: Math.ceil((hi[0] - lo[0]) / step) + 1, h: Math.ceil((hi[1] - lo[1]) / step) + 1 };
}
function across(U, V, plane, idx, S) {
  const P = PL[plane], q = extent(U, V, plane), { w, h: hh, step } = q, n = w * hh, d = U.data, [nx, ny, nz] = U.N, xy = nx * ny, turn_ = e => [0, 1, 2].map(r => (U.inv[r][0] * e[0] + U.inv[r][1] * e[1] + U.inv[r][2] * e[2])), du = turn_(dirOf(V, P.u)), dv = turn_(dirOf(V, P.v)), o = [0, 0, 0]; o[P.n] = idx; const q0 = w2v(U, v2w(V, o));
  if (!S || S.length !== n) S = new Float32Array(n);
  for (let r = 0, i = 0; r < hh; r++) {
    const b = q.b - r * step; let x = q0[0] + q.a * du[0] + b * dv[0], y = q0[1] + q.a * du[1] + b * dv[1], z = q0[2] + q.a * du[2] + b * dv[2];
    for (let c = 0; c < w; c++, i++, x -= step * du[0], y -= step * du[1], z -= step * du[2]) {
      if (x < -.5 || y < -.5 || z < -.5 || x > nx - .5 || y > ny - .5 || z > nz - .5) { S[i] = U.lo; continue; }
      const X = x < 0 ? 0 : x > nx - 1 ? nx - 1 : x, Y = y < 0 ? 0 : y > ny - 1 ? ny - 1 : y, Z = z < 0 ? 0 : z > nz - 1 ? nz - 1 : z, x0 = X | 0, y0 = Y | 0, z0 = Z | 0, fx = X - x0, fy = Y - y0, fz = Z - z0, k = z0 * xy + y0 * nx + x0, ix = x0 < nx - 1 ? 1 : 0, iy = y0 < ny - 1 ? nx : 0, iz = z0 < nz - 1 ? xy : 0;
      const p0 = d[k] + (d[k + ix] - d[k]) * fx, p1 = d[k + iy] + (d[k + iy + ix] - d[k + iy]) * fx, p2 = d[k + iz] + (d[k + iz + ix] - d[k + iz]) * fx, p3 = d[k + iz + iy] + (d[k + iz + iy + ix] - d[k + iz + iy]) * fx, e = p0 + (p1 - p0) * fy, f = p2 + (p3 - p2) * fy; S[i] = (e + (f - e) * fz) * U.a + U.b;
    }
  }
  return { S, w, h: hh };
}
/* weights that turn n slice pixels into W output pixels; output pixel X looks at slice position c0 + X * dc. Widened when shrinking, so nothing flickers */
function axis(n, W, c0, dc) {
  const k = Math.max(1, dc), T = 2 * Math.ceil(2 * k), a = clamp(Math.ceil((-.5 - c0) / dc), 0, W), e = clamp(Math.floor((n - .5 - c0) / dc) + 1, a, W), m = e - a, ix = new Int32Array(m * T), w = new Float32Array(m * T); let lo = n - 1, hi = 0;
  for (let x = 0; x < m; x++) {
    const c = c0 + (x + a) * dc, f = Math.floor(c) - T / 2 + 1, o = x * T; let s = 0;
    for (let t = 0; t < T; t++) { const g = cubic((f + t - c) / k); w[o + t] = g; s += g; ix[o + t] = clamp(f + t, 0, n - 1); }
    for (let t = 0; t < T; t++) w[o + t] /= s; if (ix[o] < lo) lo = ix[o]; if (ix[o + T - 1] > hi) hi = ix[o + T - 1];
  }
  return { a, m, T, ix, w, lo, hi };
}
const room = (b, n) => (b && b.length >= n ? b : new Float32Array(Math.ceil(n * 1.1)));
/* across first (rows), then down (cols). s.X, s.Y: weights; s.F: the finished picture, X.m * Y.m real values */
function rows(s, S, sw) {
  const { X, Y } = s, m = X.m, n = Y.hi - Y.lo + 1, T = X.T, ix = X.ix, w = X.w; s.full = false; s.once = false; if (!m || !Y.m) return; const H = s.H = room(s.H, n * m);
  for (let r = 0; r < n; r++) {
    const so = (r + Y.lo) * sw; let o = r * m;
    if (T === 4) for (let i = 0, e = m * 4; i < e; i += 4) H[o++] = S[so + ix[i]] * w[i] + S[so + ix[i + 1]] * w[i + 1] + S[so + ix[i + 2]] * w[i + 2] + S[so + ix[i + 3]] * w[i + 3];
    else for (let x = 0, i = 0; x < m; x++) { let v = 0; for (let t = 0; t < T; t++, i++) v += S[so + ix[i]] * w[i]; H[o++] = v; }
  }
}
function cols(s) {
  if (s.full) return; s.full = true; const { X, Y, H } = s, m = X.m; if (!m || !Y.m) return; const F = s.F = room(s.F, m * Y.m);
  for (let y = 0; y < Y.m; y++) {
    const i = y * Y.T, o = y * m;
    if (Y.T === 4) { const p0 = (Y.ix[i] - Y.lo) * m, p1 = (Y.ix[i + 1] - Y.lo) * m, p2 = (Y.ix[i + 2] - Y.lo) * m, p3 = (Y.ix[i + 3] - Y.lo) * m, w0 = Y.w[i], w1 = Y.w[i + 1], w2 = Y.w[i + 2], w3 = Y.w[i + 3]; for (let x = 0; x < m; x++) F[o + x] = H[p0 + x] * w0 + H[p1 + x] * w1 + H[p2 + x] * w2 + H[p3 + x] * w3; }
    else { for (let x = 0; x < m; x++) F[o + x] = 0; for (let t = 0; t < Y.T; t++) { const q = (Y.ix[i + t] - Y.lo) * m, g = Y.w[i + t]; if (g) for (let x = 0; x < m; x++) F[o + x] += H[q + x] * g; } }
  }
}
/* window, then grey or color. A new slice goes straight to pixels in one pass; from the second window on, the finished picture is kept and only this step repeats */
function tone(px, W, s, lo, hi, L) {
  const { X, Y } = s, m = X.m, k = 255.99 / Math.max(1e-6, hi - lo), b = -lo * k; if (!m || !Y.m) return;
  if (!s.full && !s.once && Y.T === 4) {
    const H = s.H; s.once = true;
    for (let y = 0; y < Y.m; y++) {
      const i = y * 4, p0 = (Y.ix[i] - Y.lo) * m, p1 = (Y.ix[i + 1] - Y.lo) * m, p2 = (Y.ix[i + 2] - Y.lo) * m, p3 = (Y.ix[i + 3] - Y.lo) * m, w0 = Y.w[i] * k, w1 = Y.w[i + 1] * k, w2 = Y.w[i + 2] * k, w3 = Y.w[i + 3] * k, o = (y + Y.a) * W + X.a;
      for (let x = 0; x < m; x++) { const v = H[p0 + x] * w0 + H[p1 + x] * w1 + H[p2 + x] * w2 + H[p3 + x] * w3 + b; px[o + x] = L[(v < 0 ? 0 : v > 255 ? 255 : v) | 0]; }
    } return;
  }
  cols(s); const F = s.F;
  for (let y = 0; y < Y.m; y++) { const o = (y + Y.a) * W + X.a, i = y * m; for (let x = 0; x < m; x++) { const v = F[i + x] * k + b; px[o + x] = L[(v < 0 ? 0 : v > 255 ? 255 : v) | 0]; } }
}
function lay(px, W, s, v0, z, lo, hi, L, op, fade) {                                  // a color map over what is already there. s.F: value - v0 times validity, z.F: validity
  cols(s); cols(z); const m = s.X.m, F = s.F, M = z.F, k = 255.99 / Math.max(1e-6, hi - lo), edge = Math.max(1, 1 / s.X.dc), f0 = fade ? fade[0] * 255 : 0, fk = fade ? 1 / (255 * (fade[1] - fade[0])) : 0;
  for (let y = 0; y < s.Y.m; y++) for (let o = (y + s.Y.a) * W + s.X.a, i = y * m, e = i + m; i < e; i++, o++) {
    let a = (M[i] - .5) * edge + .5; if (a <= 0) continue; if (a > 1) a = 1; const f = M[i] < .3 ? .3 : M[i]; let v = (F[i] / f + v0 - lo) * k; v = v < 0 ? 0 : v > 255 ? 255 : v;
    a *= op; if (fk) { const q = (v - f0) * fk; if (q <= 0) continue; if (q < 1) a *= q; } const c = L[v | 0], p = px[o], b = 1 - a;
    px[o] = 255 << 24 | ((p >> 16 & 255) * b + (c >> 16 & 255) * a) << 16 | ((p >> 8 & 255) * b + (c >> 8 & 255) * a) << 8 | (p & 255) * b + (c & 255) * a;
  }
}
/* Values far outside the window are cut before interpolation. Otherwise the ringing of bone (1000 HU) draws a black line on the brain beside it, just where a thin subdural lies. */
function cut(slot, V, lo, hi) {
  const w = hi - lo, m = .15 * w, c = slot.cut; if (lo - m <= V.lo && hi + m >= V.hi) return slot.cut = null;
  return c && c[0] <= lo - .05 * w && c[0] >= lo - .5 * w && c[1] >= hi + .05 * w && c[1] <= hi + .5 * w ? c : slot.cut = [lo - m, hi + m];   // kept while it still fits, so dragging the window stays fast
}
/* Slice and resampled picture kept in a slot, so that a window change only repeats the last step. sk names the slice, get(old array) returns { S, w, h } */
function sample(slot, sk, get, G, range) {
  const ck = sk + (range ? "|" + range[0] + "|" + range[1] : ""), gk = [G.W, G.H, G.c0, G.dc, G.r0, G.dr].join("|");
  if (slot.sk !== sk) { Object.assign(slot, get(slot.S)); slot.sk = sk; slot.ck = ""; }
  if (slot.ck !== ck) { slot.ck = ck; slot.gk = ""; if (range) { const S = slot.S, n = S.length, C = slot.C && slot.C.length === n ? slot.C : slot.C = new Float32Array(n), a = range[0], b = range[1]; for (let i = 0; i < n; i++) { const v = S[i]; C[i] = v < a ? a : v > b ? b : v; } } }
  if (slot.gk !== gk) { slot.gk = gk; slot.X = axis(slot.w, G.W, G.c0, G.dc); slot.X.dc = G.dc; slot.Y = axis(slot.h, G.H, G.r0, G.dr); rows(slot, range ? slot.C : slot.S, slot.w); }
  return slot;
}

/* ==================== 7. rotating projection ==================== */
/* frame 0 looks from the front; turning to the right brings the patient's right side to the front. Nearer vessels are brighter (depth cue). */
const DIM = .5;                                                                      // how much darker the far side is
function spin(V, win, deg, prog) {
  const id = win.join() + "|" + deg; if (V.rots[id]) return V.rots[id];
  const job = V.rots[id] = { p: 0, R: null };
  job.prom = (async () => {
    const [nx, ny, nz] = V.N, d = V.data, lo = win[0] - win[1] / 2, t = (lo - V.b) / V.a, g = 255 * V.a / win[1], [sx, sy, sz] = V.sp, xy = nx * ny; let i0 = nx, i1 = 0, j0 = ny, j1 = 0, mark = now();
    const breathe = async () => { if (now() - mark > 7) { await pause(); mark = now(); } };
    for (let k = 0; k < nz; k += 2) { for (let y = 0; y < ny; y += 2) for (let x = 0, q = k * xy + y * nx; x < nx; x += 2, q += 2) if (d[q] > t) { if (x < i0) i0 = x; if (x > i1) i1 = x; if (y < j0) j0 = y; if (y > j1) j1 = y; } await breathe(); }
    if (i1 <= i0) { i0 = 0; i1 = nx - 1; j0 = 0; j1 = ny - 1; }
    i0 = Math.max(0, i0 - 2); i1 = Math.min(nx - 1, i1 + 2); j0 = Math.max(0, j0 - 2); j1 = Math.min(ny - 1, j1 + 2);
    const cx = (i0 + i1) / 2, cy = (j0 + j1) / 2, du = Math.min(sx, sy), rad = Math.hypot((i1 - i0) * sx, (j1 - j0) * sy) / 2 + du, deep = Math.max((i1 - i0) * sx, (j1 - j0) * sy) / 2 + du, U = 2 * Math.ceil(rad / du) + 2, na = Math.round(360 / deg), out = new Uint8Array(na * U * nz), w = i1 - i0 + 3, hh = j1 - j0 + 3, ns = 6;
    let k = 0, done = 0;
    const lane = async () => {
      const wk = worker(HANDS); wk.busy++;
      try {
        await wk.ready;
        while (k < nz) {
          const ka = k, m = Math.min(ns, nz - k), src = new Uint8Array(m * w * hh); k += m; if (!V.data) return;
          for (let s = 0; s < m; s++) for (let y = j0; y <= j1; y++) for (let x = i0, q = (ka + s) * xy + y * nx + i0, o = (s * hh + y - j0 + 1) * w + 1; x <= i1; x++, q++, o++) { const v = (d[q] - t) * g; if (v > 0) src[o] = v > 255 ? 255 : v; }
          const r = await ask(wk, { cmd: "rot", src: src.buffer, w, h: hh, ns: m, na, U, du, sx, sy, X0: (i0 - 1 - cx) * sx, Y0: (j0 - 1 - cy) * sy, deep, dim: DIM }, [src.buffer]), b = new Uint8Array(r.buf);
          for (let s = 0; s < m; s++) for (let a = 0; a < na; a++) out.set(b.subarray((s * na + a) * U, (s * na + a + 1) * U), (a * nz + nz - 1 - ka - s) * U);
          done += m; job.p = done / nz; if (prog) prog(job.p); await breathe();
        }
      } finally { wk.busy--; }
    };
    await Promise.all(Array.from({ length: HANDS }, lane));
    const c = v2w(V, [cx, cy, nz - 1]);
    job.R = { key: V.key + "#" + id, flat: true, N: [U, nz, na], sp: [du, sz, 1], data: out, a: win[1] / 255, b: lo, lo, hi: lo + win[1], cx: c[0], cy: c[1], zt: c[2], rad, deep, na, deg, src: V, unit: V.unit }; trim(); return job.R;
  })();
  job.prom.catch(() => { delete V.rots[id]; }); return job;
}
const turn = a => { const f = a * Math.PI / 180; return { u: [-Math.cos(f), Math.sin(f)], d: [-Math.sin(f), -Math.cos(f)] }; };   // screen-right and viewing direction in the axial plane

/* ==================== 8. masks, thresholds, volumes ==================== */
/* closed outlines of a 0..1 picture at level 0.5 as one smooth path in slice pixels (pixel centers at whole numbers) */
function outline(f, w, hh) {
  const W = w + 1, n = W * (hh + 1), next = new Int32Array(2 * n).fill(-1), at = (x, y) => (x < 0 || y < 0 || x >= w || y >= hh ? 0 : f[y * w + x]); let any = false;
  const E = [(x, y) => 2 * (y * W + x), (x, y) => 2 * (y * W + x + 1) + 1, (x, y) => 2 * ((y + 1) * W + x), (x, y) => 2 * (y * W + x) + 1];   // top, right, bottom, left edge of a cell
  const seg = [[], [3, 2], [2, 1], [3, 1], [1, 0], [3, 0, 1, 2], [2, 0], [3, 0], [0, 3], [0, 2], [0, 1, 2, 3], [0, 1], [1, 3], [1, 2], [2, 3], []];
  const row = new Uint8Array(hh + 2); for (let y = 0; y < hh; y++) for (let x = 0, o = y * w; x < w; x++) if (f[o + x] > .5) { row[y + 1] = 1; break; }     // most of a lesion mask is empty
  for (let y = -1; y < hh; y++) if (row[y + 1] || row[y + 2]) for (let x = -1; x < w; x++) {
    const c = (at(x, y) > .5 ? 8 : 0) | (at(x + 1, y) > .5 ? 4 : 0) | (at(x + 1, y + 1) > .5 ? 2 : 0) | (at(x, y + 1) > .5 ? 1 : 0); if (!c || c === 15) continue; any = true;
    const s = seg[c]; for (let i = 0; i < s.length; i += 2) next[E[s[i]](x + 1, y + 1)] = E[s[i + 1]](x + 1, y + 1);
  }
  const path = new Path2D(); if (!any) return null;
  const pt = e => { const o = e >> 1, x = o % W - 1, y = (o / W | 0) - 1, a = at(x, y); if (e & 1) { const b = at(x, y + 1); return [x, y + (.5 - a) / (b - a)]; } const b = at(x + 1, y); return [x + (.5 - a) / (b - a), y]; };
  for (let i = 0; i < 2 * n; i++) {
    if (next[i] < 0) continue; const q = []; let e = i; while (next[e] >= 0) { const t = next[e]; next[e] = -1; q.push(pt(e)); e = t; }
    if (q.length < 3) continue; const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let m = mid(q[q.length - 1], q[0]); path.moveTo(m[0], m[1]);
    q.forEach((p, k) => { m = mid(p, q[(k + 1) % q.length]); path.quadraticCurveTo(p[0], p[1], m[0], m[1]); }); path.closePath();
  }
  return path;
}
const voxML = V => Math.abs(V.sp[0] * V.sp[1] * V.sp[2]) / 1000;
function hemi(V) {                                                                   // mean of the better hemisphere of a color map: the reference for "percent of normal"
  if (V.ref != null) return V.ref; const s = [0, 0], c = [0, 0], [nx, ny, nz] = V.N; let m = 0, n = 0;
  for (let q = 0, k = 0; k < nz; k++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++, q++) if (V.data[q]) { m += x; n++; } m /= n || 1;
  for (let q = 0, k = 0; k < nz; k++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++, q++) if (V.data[q]) { const h1 = x > m ? 1 : 0; s[h1] += V.data[q]; c[h1]++; }
  return V.ref = Math.max(s[0] / (c[0] || 1), s[1] / (c[1] || 1)) * V.a + V.b;
}
/* count voxels with lo < value < hi. seed: only the connected region under the crosshair; min: drop clusters below that many mL. Returns {n, mL, bits, leak} */
async function region(V, lo, hi, o, alive) {
  const d = V.data, n = d.length, a = (lo - V.b) / V.a, b = (hi - V.b) / V.a, color = !!V.cmap, [nx, ny, nz] = V.N, xy = nx * ny, mL = voxML(V), ok = q => { const v = d[q]; return v > a && v < b && !(color && v === 0); };
  if (!o.seed && !o.min) { let c = 0, t = now(); for (let q = 0; q < n;) { const e = Math.min(n, q + 4e6); for (; q < e; q++) { const v = d[q]; if (v > a && v < b && !(color && v === 0)) c++; } if (now() - t > 9) { await pause(); t = now(); if (!alive()) return null; } } return { n: c, mL: c * mL, bits: null }; }
  const bits = new Uint8Array((n >> 3) + 1), keep = o.min ? new Uint8Array((n >> 3) + 1) : null, stack = []; let total = 0, leak = false;
  const grow = q0 => {
    const list = keep ? [q0] : null; let c = 1; stack.push(q0); bits[q0 >> 3] |= 1 << (q0 & 7);
    while (stack.length) {
      const q = stack.pop(), x = q % nx, y = (q / nx | 0) % ny, k = q / xy | 0;
      const go = r => { if (!(bits[r >> 3] & 1 << (r & 7)) && ok(r)) { bits[r >> 3] |= 1 << (r & 7); stack.push(r); c++; if (list) list.push(r); } };
      if (x) go(q - 1); if (x < nx - 1) go(q + 1); if (y) go(q - nx); if (y < ny - 1) go(q + nx); if (k) go(q - xy); if (k < nz - 1) go(q + xy);
      if (o.seed && c * mL > 600) { leak = true; stack.length = 0; }
    }
    if (!keep) total += c; else if (c * mL >= o.min) { total += c; for (const r of list) keep[r >> 3] |= 1 << (r & 7); }
  };
  if (o.seed) { const v = w2v(V, o.seed).map(Math.round); if (v.every((x, i) => x >= 0 && x < V.N[i])) { const q = v[2] * xy + v[1] * nx + v[0]; if (ok(q)) grow(q); } }
  else for (let q = 0; q < n; q++) if (!(bits[q >> 3] & 1 << (q & 7)) && ok(q)) grow(q);
  return { n: total, mL: total * mL, bits: keep || bits, leak };
}

/* picture stacks (catheter runs, ultrasound): every frame decoded up front, so cine never stutters */
function frames(pack, ser, id) {
  const key = pack.id + "/#" + id; let r = vols.get(key); if (r && r.state !== "error") { r.last = now(); return r.prom; }
  r = { key, state: "loading", p: 0, last: now(), V: null, bytes: 0 }; vols.set(key, r);
  const n = ser.frames ? ser.frames.length : ser.n, from = ser.from == null ? 1 : ser.from, dir = "cases/" + pack.id + "/", rel = i => (ser.frames ? ser.frames[i] : ser.src.replace("{n}", String(i + from).padStart(ser.pad || 1, "0"))), url = s => (/^(data:|blob:|https?:|\/)/.test(s) ? s : API.base + dir + s);
  r.prom = (async () => {
    const pics = new Array(n); let next = 0, done = 0, w = 0, hh = 0;
    await Promise.all([0, 1, 2, 3].map(async () => {
      while (next < n && !r.gone) {
        const i = next++, im = new Image(); im.src = url(rel(i)); try { await im.decode(); } catch (e) { throw missing(dir + rel(i)); }
        w = im.naturalWidth; hh = im.naturalHeight; pics[i] = window.createImageBitmap && w * hh * 4 * n < 6e8 ? await createImageBitmap(im).catch(() => im) : im; r.p = ++done / n; r.files = [done, n]; tell(r);
      }
    }));
    const mm = ser.mm || 1, A = [[mm, 0, 0, -(w - 1) / 2 * mm], [0, mm, 0, -(hh - 1) / 2 * mm], [0, 0, 1, 0], [0, 0, 0, 1]];
    return { key, N: [w, hh, n], st: [1, w, w * hh], A, inv: inv3(A), sp: [mm, mm, 1], data: { byteLength: w * hh * 4 * n }, pics, a: 1, b: 0, lo: 0, hi: 255, unit: "", win: [128, 256], box: null, rots: {} };
  })().then(V => { r.V = V; r.state = "ready"; r.p = 1; r.bytes = V.data.byteLength; tell(r); trim(); return V; }, e => { r.state = "error"; r.err = e; tell(r); throw e; });
  r.prom.catch(() => {}); return r.prom;
}
const studyOf = (pack, id) => (pack.studies || {})[id.split("/")[0]];
const seriesOf = (pack, id) => { const s = studyOf(pack, id || ""); return s && (s.series || []).find(x => x.k === id.slice(id.indexOf("/") + 1)); };
const nameOf = (pack, id) => { const s = seriesOf(pack, id), S = studyOf(pack, id); return !s ? "" : s.sub && S.series.filter(x => x.label === s.label).length > 1 ? s.label + ", " + s.sub : s.label; };   // two series may share a label
const isStack = s => !!s && s.kind === "stack", isPic = s => isStack(s) && !s.vol, volKey = (pack, id, s) => (isPic(s) ? pack.id + "/#" + id : s.vol);
const HU = V => V.kind === "ct" || V.kind === "cta";
const CTP = [["Brain", 40, 80], ["Stroke", 40, 40], ["Subdural", 75, 200], ["Bone", 600, 2800], ["Angio", 200, 600], ["Lung", -600, 1500], ["Mediastinum", 50, 350]];   // name, centre, width
const digits = V => (V.a >= .5 ? 0 : V.a >= .04 ? 1 : 2);
const num = (v, n) => minus(v.toFixed(n)).replace(/^\u2212(0(\.0+)?)$/, "$1");
const radiusOf = f => { if (f.r) return f.r; const s = String(f.s || "") + " " + String(f.t || ""); let m = s.match(/(\d+(?:\.\d+)?)\s*mm\b/); if (m) return clamp(m[1] / 2, 2, 40); m = s.match(/(\d+(?:\.\d+)?)\s*cm\b/); if (m) return clamp(m[1] * 5, 2, 60); m = s.match(/(\d+(?:\.\d+)?)\s*mL\b/i); return m ? clamp(10 * Math.cbrt(m[1] * .2387), 3, 50) : 5; };

const isNormal = f => f.normal || /\bnormal\b/i.test(f.s || "");                       // a landmark, not something to find

/* ==================== 9. scene (what is shown) and panes (where it is shown) ==================== */
/* world point W is the crosshair; group i shows one series at W + off[i]; views hold centre and zoom per plane and are shared by all groups, so side-by-side panes stay linked */
function Scene(pack, o) {
  const sc = { pack, o, g: [0, 1, 2, 3].map(i => ({ i, id: "", nid: "", next: "", ser: null, V: null, U: null, O: null, RV: null, off: [0, 0, 0], fr: 0, err: null })), W: null, link: true, views: {}, wins: {}, base: {}, op: {}, slab: { mode: "off", mm: 10 }, ang: 0, cross: true, lev: true, out: false, inv: false, tool: "scroll", meas: [], sel: null, hit: null, find: null, seg: null, thr: {}, panes: [], ap: null, play: null, stir: 0, raf: 0, u: 1 /* size of type and line art, 1 = 13 px text */ };
  scenes.add(sc); sc.usePack = q => { pack = sc.pack = q; };
  const ui = o.changed || (() => {}), G0 = sc.g[0];
  const study = g => studyOf(pack, g.id) || {};
  const mid = V => v2w(V, V.N.map(n => (n - 1) / 2));
  const kRange = (g, V) => {                                                          // slices of the spine region on show; "W" = everything that was ordered
    const s = study(g).segments, all = s && Object.keys(s).filter(k => !sc.segs || !sc.segs.length || sc.segs.indexOf(k) >= 0).map(k => s[k]), n = V.N[2] - 1, r = !s ? null : s[sc.seg] || (all.length && all.length < Object.keys(s).length ? [Math.max(...all.map(x => Math.max(...x))), Math.min(...all.map(x => Math.min(...x)))] : null);
    if (!r) return [0, n]; const k = r.map(z => clamp(Math.round(w2v(V, [0, 0, z])[2]), 0, n)); return [Math.min(...k), Math.max(...k)];
  };
  sc.zr = kRange;
  const boxOf = (g, V) => { const b = V.box && V.cmap !== "mask" ? V.box.map(x => x.slice()) : V.N.map(n => [0, n - 1]), k = kRange(g, V); if (k[0] > 0 || k[1] < V.N[2] - 1) b[2] = k; return b; };
  const body = (g, V) => (g.U && g.U.data ? g.U : V);                                // a color map is framed like the anatomy under it, so switching series does not jump
  const bodyMid = (g, V) => v2w(V, boxOf(g, V).map(b => Math.round((b[0] + b[1]) / 2)));
  const spinWin = V => sc.rotWin || [V.lo + .42 * (V.hi - V.lo), .84 * (V.hi - V.lo)];
  sc.volOf = p => (p.plane === "rot" ? sc.g[p.gi].RV : sc.g[p.gi].V);
  sc.study = study;

  /* ---- series ---- */
  sc.set = async (gi, id) => {
    const g = sc.g[gi], ser = seriesOf(pack, id); if (!ser) return false;
    const tok = g.tok = {}; g.nid = id; g.next = volKey(pack, id, ser); g.err = null; ui(); sc.draw(); let V;
    try { V = await (isPic(ser) ? frames(pack, ser, id) : load(ser.vol)); }
    catch (e) { if (g.tok === tok && !sc.dead) { g.err = e; g.next = ""; ui(); sc.draw(); } return false; }
    if (g.tok !== tok || sc.dead) return false;
    if (ser.range && V.one && !V.ranged) { const k = (ser.range[1] - ser.range[0]) / (V.hi - V.lo), lo = V.lo; if (V.win) V.win = [ser.range[0] + (V.win[0] - lo) * k, V.win[1] * k]; V.a = (ser.range[1] - ser.range[0]) / 255; V.b = V.lo = ser.range[0]; V.hi = ser.range[1]; V.ranged = true; }
    if (ser.cmap) V.cmap = ser.cmap;
    g.id = id; g.nid = g.next = ""; g.ser = ser; g.V = V; g.U = g.O = g.RV = g.rotErr = null;
    if (isStack(ser)) { g.fr = clamp(g.fr || ser.hold || 0, 0, V.N[2] - 1); }
    else {
      if (!sc.W) sc.W = ser.start || (Array.isArray(study(g).start) ? study(g).start : bodyMid(g, V));
      if (gi === 0) { const v = w2v(V, sc.W), c = v.map((x, i) => clamp(x, 0, V.N[i] - 1)); if (v.some((x, i) => Math.abs(x - c[i]) > 1e-3)) sc.W = v2w(V, c); }
      if (!sc.slab.user && (ser.slab || gi === 0)) sc.slab = ser.slab ? { mode: ser.slab.mode || "mip", mm: ser.slab.mm || 10 } : { mode: "off", mm: sc.slab.mm };   // a series without its own slab opens as single slices
      sc.under(g); sc.lesion(g);
    }
    trim(); ui(); sc.draw(); return true;
  };
  sc.under = g => {                                                                  // anatomy under a color map
    const id = sc.base[g.id] !== undefined ? sc.base[g.id] : g.ser.cmap && g.ser.over; g.U = null; if (!id || !g.ser.cmap) return sc.draw();
    const uid = id.indexOf("/") > 0 ? id : g.id.split("/")[0] + "/" + id, us = seriesOf(pack, uid), was = g.id; if (!us || !us.vol) return; g.uid = uid;
    load(us.vol).then(U => { if (g.id === was && g.uid === uid && !sc.dead) { g.U = U; ui(); sc.draw(); } }, () => {});
  };
  sc.lesion = g => { const S = study(g), k = S.outline || (S.lesKey && S.lesKey.indexOf("/") > 0 ? S.lesKey : null), was = g.id; if (!k || !sc.out || !sc.o.showFindings || isStack(g.ser)) return; load(k).then(O => { if (g.id === was && !sc.dead) { g.O = O; ui(); sc.draw(); } }, () => {}); };
  sc.spin = g => {                                                                   // rotating projection of this series, computed once
    const r = g.ser && g.ser.rot; if (!r || g.RV || g.spin || g.rotErr) return; const was = g.id; g.spin = { p: 0 };
    (async () => { const V = r.vol && r.vol !== g.V.key ? await load(r.vol) : g.V, w = r.win || (V.win && !HU(V) ? V.win : V.win || [250, 400]), job = spin(V, w, r.step || 3, x => { if (g.spin) g.spin.p = x; sc.draw(); }); const R = await job.prom; if (g.id === was && !sc.dead) { g.RV = R; } })().catch(e => { if (g.id === was) g.rotErr = e; }).then(() => { g.spin = null; ui(); sc.draw(); });
  };
  sc.win = g => { if (!g.ser) return [128, 256]; if (!sc.wins[g.id]) sc.wins[g.id] = (g.ser.win || g.V.win || [(g.V.lo + g.V.hi) / 2, g.V.hi - g.V.lo]).slice(); return sc.wins[g.id]; };
  sc.setWin = (g, c, w) => {
    const V = g.V; w = clamp(w, 4 * V.a, 2 * (V.hi - V.lo)); c = clamp(c, V.lo - w / 2, V.hi + w / 2); sc.wins[g.id] = [c, w];
    if (sc.link && HU(V)) sc.g.forEach(k => { if (k !== g && k.V && HU(k.V) && !isStack(k.ser)) sc.wins[k.id] = [c, w]; });     // two CTs are always read at the same window
  };

  /* ---- positions ---- */
  sc.view = pl => sc.views[pl] || (sc.views[pl] = { c: null, z: 1 });
  const centre = (p, g, V) => {
    const v = sc.view(p.plane); if (p.plane === "st") return add(mid(V), v.c || [0, 0, 0]); if (p.plane === "rot") { const c = v.c || [0, 0, 0]; return [c[0], 0, V.zt - (V.N[1] - 1) / 2 * V.sp[1] + c[2]]; }
    if (!v.c) { const q = G0.V && !isStack(G0.ser) ? G0 : g; v.c = bodyMid(q, body(q, q === G0 ? G0.V : V)); } return add(v.c, g.off);
  };
  const fit = (p, g, V) => {
    const P = PL[p.plane], fov = study(g).fov, own = p.plane === "st" || p.plane === "rot" || !G0.V || isStack(G0.ser), T = own ? V : body(G0, G0.V), b = own ? V.N.map(n => [0, n - 1]) : boxOf(G0, T), pad = p.plane === "rot" ? 0 : 3;
    if (fov && fov[p.plane]) return Math.min(p.w, p.h) / fov[p.plane];
    if (p.plane === "ax" && (study(g).segments || study(g).levels)) return Math.min(p.w, p.h) / 90;                                                   // a cord is small: axial spine views open close up
    return Math.min(p.w / ((b[P.u][1] - b[P.u][0] + 1 + pad) * T.sp[P.u]), p.h / ((b[P.v][1] - b[P.v][0] + 1 + pad) * T.sp[P.v])) * .985;
  };
  /* slice pixel (c, r) of volume V lands at x = ox + (c + .5) * sx, y = oy + (r + .5) * sy, in CSS px of the pane */
  const geom = (p, g, V) => {
    const P = PL[p.plane], C = centre(p, g, V), sx = p.s * V.sp[P.u], sy = p.s * V.sp[P.v]; let cc, rc;
    if (V.flat) { cc = V.N[0] / 2 - .5 + C[0] / V.sp[0]; rc = (V.zt - C[2]) / V.sp[1]; } else { const v = w2v(V, C); cc = V.N[P.u] - 1 - v[P.u]; rc = V.N[P.v] - 1 - v[P.v]; }
    return { sx, sy, ox: p.w / 2 - (cc + .5) * sx, oy: p.h / 2 - (rc + .5) * sy };
  };
  sc.toScreen = (p, w) => {
    const g = sc.g[p.gi], V = sc.volOf(p), G = p.G, P = PL[p.plane];
    if (V.flat) { const t = turn(sc.ang), u = t.u[0] * (w[0] + g.off[0] - V.cx) + t.u[1] * (w[1] + g.off[1] - V.cy); return [G.ox + (u / V.sp[0] + V.N[0] / 2) * G.sx, G.oy + ((V.zt - w[2] - g.off[2]) / V.sp[1] + .5) * G.sy]; }
    const v = w2v(V, p.plane === "st" ? w : add(w, g.off)); return [G.ox + (V.N[P.u] - .5 - v[P.u]) * G.sx, G.oy + (V.N[P.v] - .5 - v[P.v]) * G.sy];
  };
  sc.toWorld = (p, x, y) => { const g = sc.g[p.gi], V = sc.volOf(p), G = p.G, P = PL[p.plane], v = [0, 0, 0]; v[P.u] = V.N[P.u] - .5 - (x - G.ox) / G.sx; v[P.v] = V.N[P.v] - .5 - (y - G.oy) / G.sy; v[P.n] = p.idx; const w = v2w(V, v); return p.plane === "st" ? w : sub(w, g.off); };
  const at = (p, V) => { const g = sc.g[p.gi]; if (p.plane === "rot") return mod(Math.round(sc.ang / V.deg), V.na); if (p.plane === "st") return clamp(Math.round(g.fr), 0, V.N[2] - 1); const n = PL[p.plane].n, x = w2v(V, add(sc.W, g.off))[n], r = n === 2 ? kRange(g, V) : [0, V.N[n] - 1]; p.far = x < r[0] - 1.01 || x > r[1] + 1.01; return clamp(Math.round(x), r[0], r[1]); };
  /* image number as radiologists count: 1 = top, front or patient right */
  sc.count = p => { const g = sc.g[p.gi], V = sc.volOf(p); if (!V) return [1, 1]; if (p.plane === "rot") return [p.idx + 1, V.na]; if (p.plane === "st") return [p.idx + 1, V.N[2]]; const n = PL[p.plane].n, r = n === 2 ? kRange(g, V) : [0, V.N[n] - 1]; return [r[1] - p.idx + 1, r[1] - r[0] + 1]; };
  sc.scroll = (p, d, wrap) => {
    const g = sc.g[p.gi], V = sc.volOf(p); if (!V || !d) return;
    if (p.plane === "rot") { sc.ang = mod(sc.ang + d * V.deg, 360); return sc.stirUp(); }
    if (p.plane === "st") { const n = V.N[2], f = wrap ? mod(g.fr + d, n) : clamp(g.fr + d, 0, n - 1), dd = f - g.fr; (sc.link ? sc.g : [g]).forEach(k => { if (k.V && isStack(k.ser)) k.fr = k === g ? f : clamp(k.fr + dd, 0, k.V.N[2] - 1); }); return sc.stirUp(); }
    const n = PL[p.plane].n, f = w2v(V, add(sc.W, g.off))[n], r = n === 2 ? kRange(g, V) : [0, V.N[n] - 1], i = clamp(Math.round(f), r[0], r[1]) - d, k = wrap && (i < r[0] || i > r[1]) ? (i < r[0] ? r[1] : r[0]) : clamp(i, r[0], r[1]), s = [0, 1, 2].map(a => V.A[a][n] * (k - f));
    if (sc.link || p.gi === 0) { sc.W = add(sc.W, s); if (!sc.link) sc.g.forEach(q => { if (q !== g) q.off = sub(q.off, s); }); } else g.off = add(g.off, s);
    sc.hit = null; sc.stirUp();
  };
  sc.go = (w, center) => {                                                            // move the crosshair; panes that would lose it follow
    sc.W = w.slice(); sc.panes.forEach(p => {
      if (p.plane === "st" || p.plane === "rot" || !p.G || !p.w || !sc.volOf(p)) return; const v = sc.view(p.plane); if (!v.c) return; if (center) { v.c = w.slice(); return; }
      if (v.z <= 1.02 || p === sc.ap) return; const P = PL[p.plane], V = sc.volOf(p), [x, y] = sc.toScreen(p, w), mx = p.w * .1, my = p.h * .1, ex = x < mx ? x - mx : x > p.w - mx ? x - p.w + mx : 0, ey = y < my ? y - my : y > p.h - my ? y - p.h + my : 0;
      if (ex || ey) v.c = v.c.map((c, a) => c - dirOf(V, P.u)[a] * ex / p.s - dirOf(V, P.v)[a] * ey / p.s);
    }); sc.stirUp();
  };
  sc.pan = (p, dx, dy) => {
    const v = sc.view(p.plane), g = sc.g[p.gi], V = sc.volOf(p), P = PL[p.plane]; if (!V) return;
    if (p.plane === "rot") { const c = v.c || [0, 0, 0]; v.c = [clamp(c[0] - dx / p.s, -V.rad, V.rad), 0, clamp(c[2] + dy / p.s, -V.N[1] * V.sp[1] / 2, V.N[1] * V.sp[1] / 2)]; }
    else {
      const st = p.plane === "st", c = v.c || (st ? [0, 0, 0] : bodyMid(g, V)), n = c.map((x, a) => x + dirOf(V, P.u)[a] * dx / p.s + dirOf(V, P.v)[a] * dy / p.s), q = w2v(V, st ? add(mid(V), n) : add(n, g.off)); let ok = true;
      [P.u, P.v].forEach(a => { if (q[a] < 0 || q[a] > V.N[a] - 1) ok = false; }); if (ok) v.c = n; else { q.forEach((x, a) => { q[a] = clamp(x, 0, V.N[a] - 1); }); const w = v2w(V, q); v.c = st ? sub(w, mid(V)) : sub(w, g.off); }
    }
    sc.stirUp();
  };
  sc.zoom = (p, f, x, y) => {                                                         // the point under the pointer stays put
    const v = sc.view(p.plane), z = clamp(v.z * f, .5, 16), k = z / v.z; if (k === 1) return; if (x == null) { x = p.w / 2; y = p.h / 2; }
    const dx = (x - p.w / 2) * (1 - 1 / k), dy = (y - p.h / 2) * (1 - 1 / k); sc.pan(p, -dx, -dy); v.z = z; sc.stirUp();
  };
  sc.stirUp = () => { sc.stir = now(); sc.draw(); };
  sc.ns = p => { const V = sc.volOf(p); return sc.slab.mode === "off" || !V || p.plane === "rot" || p.plane === "st" || sc.g[p.gi].ser.cmap ? 1 : Math.max(1, Math.round(sc.slab.mm / V.sp[PL[p.plane].n])); };

  /* ---- drawing ---- */
  /* another volume in the plane of a pane that shows V: how to read it, and where it lands */
  const behind = (p, g, V, U) => {
    const P = PL[p.plane], n = P.n, G = p.G, s = p.s;
    if (parallel(U, V)) { const x = w2v(U, add(sc.W, g.off))[n], i = clamp(Math.round(x), 0, U.N[n] - 1); return x <= -1 || x >= U.N[n] ? null : { key: [U.key, p.plane, i].join("|"), get: S => flat(U, p.plane, i, "off", 1, S), E: geom(p, g, U) }; }
    const q = extent(U, V, p.plane), k = q.step * s; return { key: [U.key, V.key, p.plane, p.idx].join("|"), get: S => across(U, V, p.plane, p.idx, S), E: { sx: k, sy: k, ox: G.ox + (V.N[P.u] - .5) * G.sx - q.a * s - k / 2, oy: G.oy + (V.N[P.v] - .5) * G.sy - q.b * s - k / 2 } };
  };
  function paint(p, q) {
    const g = sc.g[p.gi], cw = p.box.clientWidth, ch = p.box.clientHeight; p.w = cw; p.h = ch; if (!cw || !ch) return;
    const scale = p.box.getBoundingClientRect().width / cw || 1, kd = p.kd = clamp((window.devicePixelRatio || 1) * scale, .5, 3), W = Math.round(cw * kd), H = Math.round(ch * kd), V = sc.volOf(p); p.scale = scale;
    [p.ci, p.co].forEach(c => { if (c.width !== W || c.height !== H) { c.width = W; c.height = H; p.key = ""; } });
    if (!V || !V.data) { if (p.key !== "none") { p.ic.clearRect(0, 0, W, H); p.key = "none"; } p.G = null; return; }
    p.s = fit(p, g, V) * sc.view(p.plane).z; const G = p.G = geom(p, g, V); p.idx = at(p, V);
    const [c, w] = p.plane === "rot" ? spinWin(V) : sc.win(g), ns = sc.ns(p), op = sc.op[g.id] != null ? sc.op[g.id] : g.ser.alpha != null ? g.ser.alpha : .65, U = g.ser.cmap && p.plane !== "st" ? g.U : null;
    const key = [V.key, p.idx, p.far, ns, sc.slab.mode, G.ox, G.oy, G.sx, G.sy, q, c, w, sc.inv, op, U && U.key, U && sc.wins[g.uid]].join("|"); if (key === p.key) return; p.key = key; p.q = q;
    if (V.pics) {
      const x = p.ic; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; const f = V.pics[p.idx]; if (f) x.drawImage(f, G.ox * kd, G.oy * kd, V.N[0] * G.sx * kd, V.N[1] * G.sy * kd);
      const lo = Math.max(c - w / 2, -w * .49), k = 1 + 2 * lo / w; p.ci.style.filter = (Math.abs(c - 128) < 1 && Math.abs(w - 256) < 1 ? "" : `brightness(${(256 / (w * k)).toFixed(4)}) contrast(${k.toFixed(4)})`) + (sc.inv ? " invert(1)" : ""); return;
    }
    if (p.ci.style.filter) p.ci.style.filter = "";
    const t0 = now(), k = kd * q, gw = Math.round(cw * k), gh = Math.round(ch * k), grid = E => ({ W: gw, H: gh, c0: (.5 / k - E.ox) / E.sx - .5, dc: 1 / (k * E.sx), r0: (.5 / k - E.oy) / E.sy - .5, dr: 1 / (k * E.sy) });
    let im = p.im[q]; if (!im || im.width !== gw || im.height !== gh) { im = p.im[q] = p.ic.createImageData(gw, gh); im.px = new Int32Array(im.data.buffer); } const px = im.px; px.fill(BLACK);
    const lo = c - w / 2, hi = c + w / 2, cm = g.ser.cmap, pl = p.plane;
    if (!p.far) {
const id = [V.key, pl, p.idx].join("|"), md = ns > 1 ? sc.slab.mode : "off";
      if (!cm || pl === "rot") tone(px, gw, sample(p.s1, id + md + ns, S => flat(V, pl, p.idx, md, ns, S), grid(G), cut(p.s1, V, lo, hi)), lo, hi, lut("grey", sc.inv));
      else {
        if (U && U.data) { const uw = sc.wins[g.uid] || (sc.wins[g.uid] = (seriesOf(pack, g.uid).win || U.win).slice()), ul = uw[0] - uw[1] / 2, uh = uw[0] + uw[1] / 2, B = behind(p, g, V, U); if (B) tone(px, gw, sample(p.s2, B.key, B.get, grid(B.E), cut(p.s2, U, ul, uh)), ul, uh, lut("grey")); }
        if (cm !== "mask") {
          const E = grid(G), raw = S => flat(V, pl, p.idx, "off", 1, S), F = sample(p.s1, id + "map", S => { const f = raw(S), s = f.S; for (let i = 0; i < s.length; i++) s[i] -= V.b; return f; }, E), M = sample(p.s3, id + "valid", S => { const f = raw(S), s = f.S, e = V.b + V.a / 2; for (let i = 0; i < s.length; i++) s[i] = s[i] > e ? 1 : 0; return f; }, E);
          lay(px, gw, F, V.b, M, lo, hi, lut(cm, sc.inv), U ? op : 1, U ? (RAMPS[cm] || {}).fade : 0);
        }
      }
    }
    if (q === 1) p.ic.putImageData(im, 0, 0);
    else { const t = p.tmp || (p.tmp = document.createElement("canvas")); t.width = gw; t.height = gh; t.getContext("2d").putImageData(im, 0, 0); p.ic.imageSmoothingEnabled = true; p.ic.imageSmoothingQuality = "medium"; p.ic.drawImage(t, 0, 0, W, H); }
    const ms = now() - t0; if (q === 1 && p.warm) p.ms = p.ms ? Math.min(ms, p.ms * .6 + ms * .4) : ms; p.warm = true;
  }
  function frame() {
    sc.raf = 0; if (sc.dead) return; if (sc.root) sc.seen = sc.seen || sc.root.isConnected; const t = now(), hot = t - sc.stir < 130; let rough = false;
    if (sc.play && t - sc.play.t >= 1000 / sc.play.fps - 4) { sc.play.t = t; const p = sc.play.p; if (sc.panes.indexOf(p) < 0 || !p.el.isConnected) sc.play = null; else { const k = sc.stir; sc.scroll(p, 1, true); sc.stir = hot ? k : t; } }
    const f0 = now(); sc.panes.forEach(p => { const q = hot && p.ms > 26 ? .5 : 1; if (q < 1) rough = true; if (p.plane === "rot" && sc.g[p.gi].V && !sc.g[p.gi].RV) sc.spin(sc.g[p.gi]); paint(p, q); over(p); label(p); }); sc.frameMs = now() - f0;
    if (rough) { clearTimeout(sc.fine); sc.fine = setTimeout(sc.draw, 150); } if (o.painted) o.painted(); if (sc.play) sc.draw();
  }
  sc.draw = () => { if (!sc.raf && !sc.dead) sc.raf = requestAnimationFrame(frame); };

  /* line art on top of the picture, in CSS px */
  const text = (x, s, X, Y, al, size, bold) => { x.font = (bold ? "bold " : "") + (size || 12) + "px Arial, Helvetica, sans-serif"; x.textAlign = al || "left"; x.textBaseline = "middle"; x.lineJoin = "round"; x.strokeStyle = "rgba(0,0,0,.75)"; x.lineWidth = 3; x.strokeText(s, X, Y); x.fillText(s, X, Y); };
  const lineOf = (x, a) => { x.beginPath(); a.forEach((p, i) => (i % 2 ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke(); };
  const dark = (x, f) => { const c = x.strokeStyle, w = x.lineWidth; x.strokeStyle = "rgba(0,0,0,.55)"; x.lineWidth = w + 2; f(); x.strokeStyle = c; x.lineWidth = w; f(); };   // a thin dark edge keeps white lines readable on white matter
  const place = (path, G) => { const q = new Path2D(); q.addPath(path, new DOMMatrix([G.sx, 0, 0, G.sy, G.ox + G.sx / 2, G.oy + G.sy / 2])); return q; };
  const maskOf = (p, name, key, get) => { const m = p.masks[name]; if (m && m.key === key) return m.path; const q = get(); p.masks[name] = { key, path: outline(q.S, q.w, q.h) }; return p.masks[name].path; };   // traced once per slice
  const pickOf = (p, V, test) => () => { const P = PL[p.plane], w = V.N[P.u], hh = V.N[P.v], S = new Float32Array(w * hh), su = V.st[P.u], sv = V.st[P.v]; for (let r = 0, i = 0; r < hh; r++) for (let c = 0, q = p.idx * V.st[P.n] + (hh - 1 - r) * sv + (w - 1) * su; c < w; c++, q -= su) S[i++] = test(q) ? 1 : 0; return { S, w, h: hh }; };
  sc.thrOf = g => sc.thr[g.id];
  /* the same pane measured in units of sc.u CSS px, so that labels, arrows and gaps grow together on slides and big screens */
  const unit = p => { const u = sc.u, G = p.G; return u === 1 || !G ? p : Object.assign(Object.create(p), { w: p.w / u, h: p.h / u, s: p.s / u, G: { ox: G.ox / u, oy: G.oy / u, sx: G.sx / u, sy: G.sy / u } }); };
  function over(p) {
    const x = p.oc, g = sc.g[p.gi], V = sc.volOf(p), pl = p.plane, k0 = (p.kd || 1) * sc.u; x.setTransform(k0, 0, 0, k0, 0, 0); p = unit(p); x.clearRect(0, 0, p.w, p.h); if (!V || !V.data || !p.G || p.far) return;
    const still = pl === "st" || pl === "rot", here = [V.key, pl, p.idx].join("|"), G = p.G, big = p.w > 380 && p.h > 300;
    /* labels, threshold, lesion outline */
    if (g.ser.cmap === "mask" && !still) { const top = Math.min(5, g.labels ? g.labels.length : (g.ser.labels || [1, 2, 3, 4]).length), op = sc.op[g.id] != null ? sc.op[g.id] : g.ser.alpha != null ? g.ser.alpha : .5; for (let n = 1; n <= top; n++) { const m = maskOf(p, "label" + n, here, pickOf(p, V, q => Math.round(V.data[q] * V.a + V.b) === n)); if (m) { const s = place(m, G); x.fillStyle = LABELS[n]; x.globalAlpha = op; x.fill(s); x.globalAlpha = 1; x.strokeStyle = LABELS[n]; x.lineWidth = 1.5; x.stroke(s); } } }
    const T = sc.thr[g.id]; if (T && T.on && !still) { const a = (T.lo - V.b) / V.a, b = (T.hi - V.b) / V.a, d = V.data, B = T.bits, color = !!V.cmap, m = maskOf(p, "thr", here + "|" + T.rev, pickOf(p, V, q => { const v = d[q]; return v > a && v < b && !(color && v === 0) && (!B || B[q >> 3] & 1 << (q & 7)); })); if (m) { const s = place(m, G); x.fillStyle = COL.crimson; x.globalAlpha = g.ser.cmap ? .3 : .38; x.fill(s); x.globalAlpha = 1; x.strokeStyle = g.ser.cmap === "tmax" ? COL.cream : COL.crimson; x.lineWidth = 1.5; x.stroke(s); } }
    if (g.O && g.O.data && sc.out && sc.o.showFindings && !still) { const O = g.O, B = behind(p, g, V, O), m = B && maskOf(p, "les", B.key, () => { const q = B.get(null), k = 1 / (O.hi - O.lo); for (let i = 0; i < q.S.length; i++) q.S[i] = (q.S[i] - O.lo) * k; return q; }); if (m) { x.strokeStyle = COL.crimson; x.lineWidth = 1.75; x.stroke(place(m, B.E)); } }
    /* crosshair */
    const hit = sc.hit && !sc.hit.off ? sc.hit : null;
    if (sc.cross && pl !== "st" && sc.W && !(hit && arrowOn(p, V, hit))) {
      const [X, Y] = sc.toScreen(p, sc.W), k = pl === "rot" ? 9 : 14; x.strokeStyle = COL.sky; x.lineWidth = 1; x.globalAlpha = .8;
      if (pl === "rot") lineOf(x, [[X - k, Y], [X - 3, Y], [X + 3, Y], [X + k, Y], [X, Y - k], [X, Y - 3], [X, Y + 3], [X, Y + k]]);
      else { const x0 = Math.max(27, G.ox), x1 = Math.min(p.w - 27, G.ox + V.N[PL[pl].u] * G.sx), y0 = Math.max(27, G.oy), y1 = Math.min(p.h - 26, G.oy + V.N[PL[pl].v] * G.sy), q = v => Math.round(v) + .5; lineOf(x, [[x0, q(Y)], [Math.max(x0, X - k), q(Y)], [Math.min(x1, X + k), q(Y)], [x1, q(Y)], [q(X), y0], [q(X), Math.max(y0, Y - k)], [q(X), Math.min(y1, Y + k)], [q(X), y1]]); }
      x.globalAlpha = 1;
    }
    /* vertebral levels */
    const S = study(g); if (S.levels && sc.lev && (pl === "cor" || pl === "sag")) { x.fillStyle = COL.g1; let last = -99; S.levels.slice().sort((a, b) => b.z - a.z).forEach(L => { const Y = sc.toScreen(p, sub([sc.W[0], sc.W[1], L.z], [0, 0, g.off[2]]))[1], X = Math.max(29, G.ox + 5); if (Y < 24 || Y > p.h - 20 || Y - last < 13) return; last = Y; x.fillStyle = COL.g1; text(x, L.l, X, Y, "left", 12); x.strokeStyle = COL.g3; x.lineWidth = 1; lineOf(x, [[X + 26, Y], [X + 34, Y]]); }); }
    if (hit && arrowOn(p, V, hit)) arrow(p, x, hit);
    if (sc.find) sc.find.marks.forEach(m => mark(p, x, V, m));
    sc.meas.forEach(m => measure(p, x, V, m));
    /* scale bar */
    if (p.w > 230 && !(V.pics && !g.ser.mm)) { const L = [2, 5, 10, 20, 50, 100, 200].filter(a => a * p.s < Math.min(170, p.w / 2 - (p.big ? 150 : 40))).pop(); if (L) { const n = L * p.s, X = Math.round(p.w / 2 + 20) + .5, Y = p.h - 13.5; x.strokeStyle = COL.g1; x.lineWidth = 1.5; dark(x, () => lineOf(x, [[X, Y], [X + n, Y], [X, Y - 4], [X, Y + 4], [X + n, Y - 4], [X + n, Y + 4]])); x.fillStyle = COL.g1; text(x, L >= 10 ? L / 10 + " cm" : L + " mm", X + n / 2, Y - 11, "center", 12); } }
    if (g.ser.cmap && g.ser.cmap !== "mask" && big && !still) bar(p, x, g, V);
  }
  function bar(p, x, g, V) {
    const [c, w] = sc.win(g), L = lut(g.ser.cmap, sc.inv), X = p.w - 48, n = Math.round(Math.min(240, p.h * .42)), Y = Math.round((p.h - n) / 2), u = g.ser.unit || V.unit, dg = w > 20 ? 0 : 1;
    for (let i = 0; i < n; i++) { x.fillStyle = cssOf(L[Math.round(255 * (1 - i / (n - 1)))]); x.fillRect(X, Y + i, 11, 1.5); } x.strokeStyle = COL.g3; x.lineWidth = 1; x.strokeRect(X - .5, Y - .5, 12, n + 1);
    x.fillStyle = COL.g1; for (let i = 0; i <= 4; i++) { const v = c + w / 2 - w * i / 4, y = Y + n * i / 4; x.strokeStyle = COL.g1; lineOf(x, [[X - 4, y], [X, y]]); x.fillStyle = COL.g1; text(x, num(v, dg), X - 8, y, "right", 12); }
    text(x, g.ser.label + (u ? ", " + u : ""), X + 12, Y - 18, "right", 12, true);
    const T = sc.thr[g.id]; if (T && T.on) [T.lo, T.hi].forEach(v => { if (v > c - w / 2 && v < c + w / 2) { const y = Y + n * (c + w / 2 - v) / w; x.strokeStyle = COL.cream; x.lineWidth = 2; lineOf(x, [[X - 3, y], [X + 14, y]]); } });
  }
  const arrowOn = (p, V, f) => { if (p.plane === "st") return f.xy && Math.abs((f.frame || 0) - p.idx) < 1.5 && f.id === sc.g[p.gi].id; if (!f.w || p.plane === "rot") return !!f.w && p.plane === "rot"; const n = PL[p.plane].n, d = Math.abs(w2v(V, add(f.w, sc.g[p.gi].off))[n] - p.idx) * V.sp[n]; return d <= Math.max(V.sp[n] * .75, radiusOf(f)); };
  function arrow(p, x, f) {                                                           // thin white arrow, tip just outside the lesion
    const V = sc.volOf(p), [X, Y] = p.plane === "st" ? [p.G.ox + f.xy[0] * p.G.sx, p.G.oy + f.xy[1] * p.G.sy] : sc.toScreen(p, f.w), R = clamp((p.plane === "st" ? (f.r || 8) * V.sp[0] : radiusOf(f)) * p.s, 4, Math.min(p.w, p.h) * .3) + 5, big = p.w > 380, len = big ? 46 : 28;
    const dirs = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1], tl: [-.71, -.71], tr: [.71, -.71], bl: [-.71, .71], br: [.71, .71] }; let v = p.big && f.from && dirs[f.from];
    if (!v) { const ex = X - p.w / 2, ey = Y - p.h / 2, e = Math.hypot(ex, ey) || 1; let best = -9; Object.values(dirs).forEach(d => { const tx = X + d[0] * (R + len), ty = Y + d[1] * (R + len), out = tx < 14 || ty < 40 || tx > p.w - 14 || ty > p.h - 34, s = (e > 24 ? (d[0] * ex + d[1] * ey) / e : d[0] * -.7 + d[1] * -.7) + (d[0] && d[1] ? .06 : 0) - (out ? 3 : 0); if (s > best) { best = s; v = d; } }); }
    const tip = [X + v[0] * R, Y + v[1] * R], tail = [X + v[0] * (R + len), Y + v[1] * (R + len)], n = [-v[1], v[0]], a = big ? 11 : 9, b = big ? 4 : 3.4;
    const draw = (c, w, k) => { x.strokeStyle = x.fillStyle = c; x.lineWidth = w; lineOf(x, [tail, [tip[0] + v[0] * a * .7, tip[1] + v[1] * a * .7]]); x.beginPath(); x.moveTo(tip[0] - v[0] * k, tip[1] - v[1] * k); x.lineTo(tip[0] + v[0] * (a + k) + n[0] * (b + k), tip[1] + v[1] * (a + k) + n[1] * (b + k)); x.lineTo(tip[0] + v[0] * (a + k) - n[0] * (b + k), tip[1] + v[1] * (a + k) - n[1] * (b + k)); x.closePath(); x.fill(); };
    x.globalAlpha = .8; draw("#000000", 4, 1.3); x.globalAlpha = 1; draw("#FFFFFF", 1.6, 0);
  }
  function mark(p, x, V, m) {                                                         // a guess in "Find it yourself"
    if (p.plane === "rot" || (p.plane === "st") !== !!m.id || (m.id && m.id !== sc.g[p.gi].id)) return; const n = PL[p.plane].n, q = m.id ? m.fr : w2v(V, add(m.w, sc.g[p.gi].off))[n]; if (Math.abs(q - p.idx) * (m.id ? 1 : V.sp[n]) > (m.id ? .6 : Math.max(V.sp[n] * .6, m.hit ? m.r : 0))) return;
    const [X, Y] = sc.toScreen(p, m.w), R = m.hit ? Math.max(9, m.r * p.s + 3) : 7; x.strokeStyle = m.hit ? COL.crimson : COL.g1; x.lineWidth = m.hit ? 2 : 1.5; dark(x, () => { x.beginPath(); x.arc(X, Y, R, 0, 7); x.stroke(); }); if (!m.hit) { x.fillStyle = COL.g1; text(x, m.d == null ? "cold" : Math.round(m.d) + " mm", X + 12, Y, "left", 13, true); }
  }

  /* ---- measurements: world points, so they show on every linked series ---- */
  const onSlice = (p, V, m) => { if (m.plane !== p.plane || (m.id && m.id !== sc.g[p.gi].id)) return false; if (p.plane === "st") return m.fr === p.idx; const n = PL[p.plane].n; return Math.abs(w2v(V, add(m.a, sc.g[p.gi].off))[n] - p.idx) <= Math.max(.51, (sc.ns(p) - 1) / 2 + .01); };
  function roi(p, V, a, b) {                                                          // voxels whose centre lies in the ellipse, on the picture shown
    if (V.pics || !p.s1.S || p.far) return null; const G = p.G, w = p.s1.w, hh = p.s1.h, S = p.s1.S, add0 = sc.g[p.gi].ser.cmap ? V.b : 0, cx = ((a[0] + b[0]) / 2 - G.ox) / G.sx - .5, cy = ((a[1] + b[1]) / 2 - G.oy) / G.sy - .5, rx = Math.abs(a[0] - b[0]) / 2 / G.sx, ry = Math.abs(a[1] - b[1]) / 2 / G.sy; let n = 0, s = 0, s2 = 0, lo = 1e9, hi = -1e9;
    for (let r = Math.max(0, Math.ceil(cy - ry)); r <= Math.min(hh - 1, cy + ry); r++) for (let c = Math.max(0, Math.ceil(cx - rx)); c <= Math.min(w - 1, cx + rx); c++) if (((c - cx) / rx) ** 2 + ((r - cy) / ry) ** 2 <= 1) { const v = S[r * w + c] + add0; n++; s += v; s2 += v * v; if (v < lo) lo = v; if (v > hi) hi = v; }
    return n ? { n, mean: s / n, sd: Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2) * (n > 1 ? n / (n - 1) : 1)), lo, hi } : null;
  }
  function measure(p, x, V, m) {
    if (!onSlice(p, V, m)) return; const a = sc.toScreen(p, m.a), b = sc.toScreen(p, m.b), on = sc.sel === m, mm = V.pics && !sc.g[p.gi].ser.mm ? null : 1, g = sc.g[p.gi]; let L, X, Y; x.strokeStyle = on ? "#FFFFFF" : COL.g1; x.lineWidth = on ? 1.75 : 1.5;
    if (m.type === "len") {
      const e = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / e * 5, (b[0] - a[0]) / e * 5]; dark(x, () => lineOf(x, [a, b, [a[0] - n[0], a[1] - n[1]], [a[0] + n[0], a[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]]]));
      const d = dist(m.a, m.b); L = [mm ? (d < 100 ? d.toFixed(1) : d.toFixed(0)) + " mm" : Math.round(d) + " px"]; const r = b[0] >= a[0] ? b : a; X = r[0] + 10; Y = r[1];
    } else {
      const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, rx = Math.abs(a[0] - b[0]) / 2, ry = Math.abs(a[1] - b[1]) / 2; dark(x, () => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.stroke(); });
      const s = roi(p, V, a, b), A = Math.PI * rx * ry / p.s / p.s, u = g.ser.unit || V.unit, dg = Math.min(2, digits(V) + 1); m.stat = s; L = []; if (s) { L.push("Mean " + num(s.mean, dg) + (u ? " " + u : "")); L.push("SD " + num(s.sd, dg)); } L.push(mm ? (A < 100 ? A.toFixed(1) + " mm\u00B2" : (A / 100).toFixed(2) + " cm\u00B2") : Math.round(A) + " px\u00B2"); X = cx + rx + 10; Y = cy - (L.length - 1) * 8;
    }
    x.font = "bold 13px Arial, Helvetica, sans-serif"; const wd = Math.max(...L.map(s => x.measureText(s).width)); if (X + wd + 22 > p.w) X = Math.max(4, Math.min(a[0], b[0]) - wd - 14 - (on ? 18 : 0));
    x.fillStyle = "#FFFFFF"; L.forEach((s, i) => text(x, s, X, Y + i * 16, "left", 13, !i)); m.box = m.box || {}; m.box[p.id] = null;
    if (on) { const bx = X + wd + 9, by = Y - 8; m.box[p.id] = [bx - 4, by - 4, 24, 24]; x.strokeStyle = "#FFFFFF"; x.lineWidth = 1.6; dark(x, () => lineOf(x, [[bx + 4, by + 4], [bx + 12, by + 12], [bx + 12, by + 4], [bx + 4, by + 12]])); [a, b].forEach(q => { x.fillStyle = "#FFFFFF"; x.fillRect(q[0] - 3, q[1] - 3, 6, 6); }); }
  }
  function grab(p, x, y) {                                                            // what a click on a measurement means: remove, an end, or the whole
    const V = sc.volOf(p); if (!V || !p.G) return null; p = unit(p); x /= sc.u; y /= sc.u; const seg = (q, a, b) => { const L = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = clamp(((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / L, 0, 1); return Math.hypot(q[0] - a[0] - t * (b[0] - a[0]), q[1] - a[1] - t * (b[1] - a[1])); };
    for (let i = sc.meas.length - 1; i >= 0; i--) {
      const m = sc.meas[i]; if (!onSlice(p, V, m)) continue; const k = m.box && m.box[p.id]; if (k && x > k[0] && y > k[1] && x < k[0] + k[2] && y < k[1] + k[3]) return { m, part: "x" };
      const a = sc.toScreen(p, m.a), b = sc.toScreen(p, m.b); if (Math.hypot(a[0] - x, a[1] - y) < 9) return { m, part: "a" }; if (Math.hypot(b[0] - x, b[1] - y) < 9) return { m, part: "b" };
      if (m.type === "len" ? seg([x, y], a, b) < 6 : (() => { const rx = Math.abs(a[0] - b[0]) / 2 || 1, ry = Math.abs(a[1] - b[1]) / 2 || 1, e = Math.hypot((x - (a[0] + b[0]) / 2) / rx, (y - (a[1] + b[1]) / 2) / ry); return Math.abs(e - 1) * Math.min(rx, ry) < 7; })()) return { m, part: "all" };
    } return null;
  }
  sc.unmeasure = m => { sc.meas = m ? sc.meas.filter(k => k !== m) : []; sc.sel = null; ui(); sc.draw(); };

  /* ---- text around the picture ---- */
  sc.readout = (p, x, y) => {                                                         // value and position under the pointer
    const g = sc.g[p.gi], V = sc.volOf(p); if (!V || !p.G || p.far || p.plane === "rot" || V.pics) return null; const w = sc.toWorld(p, x, y), v = w2v(V, p.plane === "st" ? w : add(w, g.off)).map(Math.round); if (v.some((q, i) => q < 0 || q >= V.N[i])) return null;
    const u = g.ser.unit || V.unit, one = (T, i, un) => num(T.data[i[2] * T.st[2] + i[1] * T.st[1] + i[0]] * T.a + T.b, digits(T)) + (un ? " " + un : ""), P = PL[p.plane]; let s;
    if (sc.ns(p) > 1 && p.s1.S) s = num(p.s1.S[(V.N[P.v] - 1 - v[P.v]) * V.N[P.u] + V.N[P.u] - 1 - v[P.u]], digits(V)) + (u ? " " + u : ""); else if (g.ser.cmap === "mask") { const n = Math.round(V.data[v[2] * V.st[2] + v[1] * V.st[1] + v[0]] * V.a + V.b); s = n ? (g.ser.labels || [])[n - 1] || "Label " + n : ""; } else if (g.ser.cmap && !V.data[v[2] * V.st[2] + v[1] * V.st[1] + v[0]]) s = ""; else s = one(V, v, u);
    if (g.U && g.U.data) { const i = w2v(g.U, add(w, g.off)).map(Math.round); if (i.every((q, k) => q >= 0 && q < g.U.N[k])) { const us = seriesOf(pack, g.uid); s += (s ? " \u00B7 " : "") + one(g.U, i, us.unit || g.U.unit); } }
    return { s, w: p.plane === "st" ? null : w };
  };
  function label(p) {
    const g = sc.g[p.gi], V = sc.volOf(p), pl = p.plane, rot = pl === "rot", rec = g.next ? vols.get(g.next) : null, L = isStack(g.ser) ? g.ser.letters || ["", "", "", ""] : PL[pl].L.slice();
    if (rot) { const t = turn(sc.ang).u, nm = u => (u[1] > .38 ? "A" : u[1] < -.38 ? "P" : "") + (u[0] > .38 ? "R" : u[0] < -.38 ? "L" : ""); L[0] = nm([-t[0], -t[1]]); L[1] = nm(t); }
    ["l", "r", "t", "b"].forEach((k, i) => say(p.or[k], V && !p.far ? L[i] : "")); let msg = "", bad = false;
    const err = g.err || (rot && g.rotErr);
    if (err) { bad = true; msg = err.message === "old-browser" ? "This browser cannot open the scans. Use a current version of Chrome, Edge, Safari 16.4 or Firefox 113." : err.file ? "Not found: " + err.file + ". Keep the folder \u201Ccases\u201D next to index.html." : "This series could not be opened (" + err.message + ")."; }
    else if (!g.V) msg = rec || g.next ? "Loading" + (rec && rec.files && rec.files[1] > 1 ? " " + rec.files[0] + " of " + rec.files[1] : "") : ""; else if (rot && !g.RV) msg = "Preparing the rotating view"; else if (p.far) msg = "This series does not cover this level";
    /* while the first volume of a pane is on its way: the key picture of the report, dim and blurred, so that the pane is not black and gives nothing away */
    if (!g.V && !err && !p.post && !rot){ const id = String(g.nid || g.id || o.study || "").split("/")[0], O = Object.values(pack.ORD || {}).find(x => x.result && [id, o.study].includes(x.result.viewer) && (x.result.images || []).length), k = O && O.result.images[0], src = k && pack.img ? pack.img(k.key || k) : ""; if (src) p.box.prepend(p.post = h("img", { cls: "cv-post", src, alt: "", "aria-hidden": "true" })); }
    else if (p.post && (g.V || err)) { p.post.remove(); p.post = null; }
    say(p.msg, msg); p.msgBox.hidden = !msg; p.retry.hidden = !g.err || !p.big && !o.inline; const pr = rot && g.spin ? g.spin.p : rec ? rec.p : null; p.prog.hidden = pr == null || bad; if (pr != null) p.progBar.style.transform = `scaleX(${pr.toFixed(3)})`;
    if (!g.ser || !V) { say(p.bl, ""); say(p.br, ""); if (p.tl) say(p.tl, nameOf(pack, g.nid)); return; }
    const [im, n] = sc.count(p), ns = sc.ns(p), [c, w] = rot ? spinWin(V) : sc.win(g), z = sc.view(pl).z, dg = w < 20 ? 1 : 0;
    if (p.tl) { say(p.tl, nameOf(pack, g.id)); say(p.tl2, isStack(g.ser) ? g.ser.sub || "" : PL[pl].name); }
    say(p.bl, rot ? Math.round(sc.ang) + "\u00B0" : (pl === "st" ? "Frame " : "Im ") + im + " / " + n + (ns > 1 ? " \u00B7 " + { mip: "MIP", minip: "MinIP", avg: "Average" }[sc.slab.mode] + " " + Math.round(sc.slab.mm) + " mm" : ""));
    say(p.br, (g.ser.cmap === "mask" ? "" : "W " + num(w, dg) + "  L " + num(c, dg)) + (Math.abs(z - 1) > .02 ? "  " + z.toFixed(1) + "\u00D7" : ""));
    if (p.range) { if (+p.range.max !== n) p.range.max = n; if (+p.range.value !== im) p.range.value = im; } if (p.playB) say(p.playB, sc.play && sc.play.p === p ? "Pause" : "Play");
  }

  /* ---- a pane and its pointer handling ---- */
  let pid = 0;
  sc.pane = (gi, plane, big, x) => {
    const p = { id: "p" + ++pid, gi, plane, big, im: {}, s1: {}, s2: {}, s3: {}, masks: {}, or: {}, key: "", w: 0, h: 0, ms: 0, idx: 0, kd: 1 };
    p.ci = h("canvas", { "aria-hidden": "true" }); p.co = h("canvas", { "aria-hidden": "true" }); p.ic = p.ci.getContext("2d"); p.oc = p.co.getContext("2d");
    p.box = h("div", { cls: "cv-box" }, p.ci, p.co); ["l", "r", "t", "b"].forEach(k => p.box.append(p.or[k] = h("span", { cls: "cv-let cv-o" + k })));
    if (!(x && x.bare)) p.box.append(h("div", { cls: "cv-tl" }, p.tl = h("b"), p.tl2 = h("span")));
    p.box.append(p.bl = h("div", { cls: "cv-bl" }), p.val = h("div", { cls: "cv-val" }), p.br = h("div", { cls: "cv-br" }), p.prog = h("div", { cls: "cv-prog", hidden: true }, p.progBar = h("i")));
    p.box.append(p.msgBox = h("div", { cls: "cv-msg", hidden: true }, p.msg = h("span"), p.retry = h("button", { type: "button", hidden: true, on: { click: () => sc.set(gi, sc.g[gi].nid || sc.g[gi].id) } }, "Try again")));
    p.range = h("input", { type: "range", min: 1, max: 2, step: 1, "aria-label": (PL[plane].name || "Frames") + (plane === "rot" ? ", angle" : ", image") }); p.range.addEventListener("input", () => { sc.play = null; sc.ap = p; sc.scroll(p, +p.range.value - sc.count(p)[0]); });
    p.bar = h("div", { cls: "cv-bar" }); if (x && x.bare ? x.play : big) p.bar.append(p.playB = h("button", { type: "button", title: "Play or pause (Space)", on: { click: () => sc.cine(p) } }, "Play"), p.range, h("select", { "aria-label": "Speed", title: "Speed", on: { change: e => { sc.fps = +e.target.value; if (sc.play) sc.play.fps = sc.fps; } } }, ...[2, 4, 6, 10, 15, 20, 30].map(f => h("option", { value: f, selected: f === (sc.fps || defFps(gi, plane)) }, f + " / s")))); else p.bar.append(p.range);
    p.el = h("div", { cls: "cv-pane" + (big ? " cv-big" : ""), tabindex: "0", role: "group", "aria-label": PL[plane].name || "Picture series" }, p.box, p.bar); bind(p); sc.panes.push(p); return p;
  };
  const defFps = (gi, plane) => { const s = sc.g[gi].ser || seriesOf(pack, sc.g[gi].nid); const f = plane === "st" && s && s.fps; return f ? [2, 4, 6, 10, 15, 20, 30].reduce((a, b) => (Math.abs(b - f) < Math.abs(a - f) ? b : a)) : plane === "rot" ? 15 : 10; };
  sc.cine = p => { p = p || sc.ap || sc.panes[0]; if (!p) return; sc.play = sc.play ? null : { p, fps: sc.fps || defFps(p.gi, p.plane), t: 0 }; ui(); sc.draw(); };
  sc.active = p => { if (sc.ap !== p) { sc.ap = p; sc.panes.forEach(q => q.el.classList.toggle("cv-on", q === p && sc.panes.length > 1)); ui(); } };
  function bind(p) {
    const box = p.box, pts = new Map(); let d = null, tap = null, acc = 0;
    const pos = e => { const r = box.getBoundingClientRect(), k = r.width / box.clientWidth || 1; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    const two = () => { const [a, b] = [...pts.values()]; return { m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1 }; };
    box.addEventListener("contextmenu", e => e.preventDefault()); box.addEventListener("mousedown", e => { if (e.button === 1) e.preventDefault(); });
    box.addEventListener("wheel", e => {
      if (o.inline && !p.live) return; e.preventDefault(); if (!sc.volOf(p)) return; sc.play = null; const [x, y] = pos(e); if (!o.inline) sc.active(p);
      if (e.ctrlKey || e.metaKey) return sc.zoom(p, Math.exp(-clamp(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .01), x, y);
      const v = (e.deltaY || e.deltaX) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 100 : 1); if (Math.abs(v) >= 90) { acc = 0; return sc.scroll(p, v > 0 ? 1 : -1); }      // a wheel notch is one image; a trackpad adds up
      acc += v; const n = Math.trunc(acc / 24); if (n) { acc -= n * 24; sc.scroll(p, n); }
    }, { passive: false });
    box.addEventListener("pointerdown", e => {
      if (e.target.closest("button,select,input,a")) return; const V = sc.volOf(p), [x, y] = pos(e); sc.play = null; try { box.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ } pts.set(e.pointerId, [x, y]); p.live = true; if (!o.inline) { sc.active(p); p.el.focus({ preventScroll: true }); } if (!V || !p.G) return;
      if (pts.size === 2) { d = { mode: "pinch", last: two() }; return; }
      const g = sc.g[p.gi], w = p.plane === "rot" ? null : sc.toWorld(p, x, y); let mode = e.button === 2 || e.shiftKey || e.ctrlKey ? "win" : e.button === 1 || e.altKey ? "pan" : sc.tool, h1 = e.button === 0 && mode === sc.tool ? grab(p, x, y) : null;
      if (h1) { if (h1.part === "x") { sc.unmeasure(h1.m); d = null; return; } sc.sel = h1.m; mode = "edit"; ui(); sc.draw(); } else if (e.button === 0 && sc.sel) { sc.sel = null; ui(); sc.draw(); }
      if (mode === "scroll" && p.plane === "rot") mode = "turn"; if ((mode === "len" || mode === "roi") && p.plane === "rot") mode = "turn"; if (mode === "scroll" && sc.cross && sc.W && p.plane !== "st") { const c = sc.toScreen(p, sc.W); if (Math.hypot(c[0] - x, c[1] - y) < 11) mode = "cross"; }
      d = { mode, x0: x, y0: y, x, y, w, win: (p.plane === "rot" ? spinWin(V) : sc.win(g)).slice(), step: 0, h: h1, m0: h1 && { a: h1.m.a, b: h1.m.b } };
      if (mode === "len" || mode === "roi") { d.m = { type: mode, plane: p.plane, a: w, b: w, id: p.plane === "st" ? g.id : "", fr: p.idx }; }
    });
    box.addEventListener("pointermove", e => {
      const [x, y] = pos(e); if (pts.has(e.pointerId)) pts.set(e.pointerId, [x, y]); if (!d) { hover(x, y); return; } const V = sc.volOf(p), g = sc.g[p.gi]; if (!V || !p.G) return;
      if (d.mode === "pinch") { if (pts.size < 2) return; const t = two(); sc.pan(p, t.m[0] - d.last.m[0], t.m[1] - d.last.m[1]); sc.zoom(p, t.r / d.last.r, t.m[0], t.m[1]); d.last = t; return; }
      if (!d.moved && Math.hypot(x - d.x0, y - d.y0) < 4) return; const dx = x - d.x, dy = y - d.y; d.moved = true; d.x = x; d.y = y;
      if (d.mode === "scroll") { const n = sc.count(p)[1], px = clamp(p.h * .8 / n, 2.5, 16), s = Math.trunc((y - d.y0) / px); if (s !== d.step) { sc.scroll(p, s - d.step); d.step = s; } }
      else if (d.mode === "turn") { sc.ang = mod(sc.ang + dx * .55, 360); sc.stirUp(); }
      else if (d.mode === "pan") sc.pan(p, dx, dy); else if (d.mode === "zoom") sc.zoom(p, Math.exp(-dy * .008), d.x0, d.y0);
      else if (d.mode === "win") { const f = HU(V) || !V.one ? clamp(d.win[1] / 260, .5, 6) : (V.hi - V.lo) / 300, w = d.win[1] + (x - d.x0) * f, c = d.win[0] - (y - d.y0) * f; if (p.plane === "rot") sc.rotWin = [c, Math.max(4 * V.a, w)]; else sc.setWin(g, c, w); ui(); sc.stirUp(); }
      else if (d.mode === "cross") { sc.hit = null; sc.go(sc.toWorld(p, clamp(x, 0, p.w), clamp(y, 0, p.h))); }
      else if (d.mode === "len" || d.mode === "roi") { if (sc.meas.indexOf(d.m) < 0) { sc.meas.push(d.m); sc.sel = d.m; } d.m.b = sc.toWorld(p, x, y); sc.draw(); }
      else if (d.mode === "edit") { const t = sub(sc.toWorld(p, x, y), d.w), m = d.h.m; if (d.h.part !== "b") m.a = add(d.m0.a, t); if (d.h.part !== "a") m.b = add(d.m0.b, t); sc.draw(); }
    });
    const up = e => {
      pts.delete(e.pointerId); const k = d; if (!k) return; if (k.mode === "pinch") { if (!pts.size) d = null; return; } d = null; if (e.type === "pointercancel") return;
      if (k.m && (dist(k.m.a, k.m.b) * (p.s || 1) < 6)) sc.unmeasure(k.m); else if (k.m) ui();
      if (k.moved || k.mode === "edit" || e.button > 0 || k.mode === "win") return; const t = now(), dbl = tap && t - tap.t < 330 && Math.hypot(tap.x - k.x0, tap.y - k.y0) < 14; tap = dbl ? null : { t, x: k.x0, y: k.y0 };
      if (dbl) { sc.pan(p, p.w / 2 - k.x0, p.h / 2 - k.y0); return; }                   // double-click: this point to the middle
      if (sc.tool === "find" && k.w) return sc.guess(p, k.w); if (p.plane === "rot") { const w = pick(p, k.x0, k.y0); if (w) sc.go(w); return; } if (k.w && p.plane !== "st" && k.mode !== "len" && k.mode !== "roi") { sc.hit = null; sc.go(k.w); }
    };
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
    box.addEventListener("pointerleave", () => { say(p.val, ""); if (!d) p.live = false; if (o.position) o.position(null); });
    function hover(x, y) { const r = sc.readout(p, x, y); say(p.val, r ? r.s : ""); if (o.position) o.position(r && r.w); const c = sc.tool === "scroll" && grab(p, x, y); box.style.cursor = c ? "move" : ""; }
  }
  function pick(p, x, y) {                                                            // the brightest point along the ray under the pointer of the rotating view
    const R = sc.volOf(p), V = R.src, G = p.G, t = turn(sc.ang), u = ((x - G.ox) / G.sx - R.N[0] / 2) * R.sp[0], z = R.zt - ((y - G.oy) / G.sy - .5) * R.sp[1], st = Math.min(V.sp[0], V.sp[1]) / 2; if (!V.data) return null; let best = R.lo + (R.hi - R.lo) * .15, hit = null;
    for (let s = -R.rad; s <= R.rad; s += st) { const w = [R.cx + t.u[0] * u + t.d[0] * s, R.cy + t.u[1] * u + t.d[1] * s, z], v = w2v(V, w).map(Math.round); if (v.some((a, i) => a < 0 || a >= V.N[i])) continue; const q = (V.data[v[2] * V.st[2] + v[1] * V.st[1] + v[0]] * V.a + V.b - R.lo) * (1 - DIM * (s + R.deep) / (2 * R.deep)) + R.lo; if (q > best) { best = q; hit = w; } }
    return hit && sub(hit, sc.g[p.gi].off);
  }

  /* ---- findings and "Find it yourself" ---- */
  sc.findings = (id, all) => (((pack.studies || {})[id] || {}).findings || []).filter(f => all || !f.normal);
  sc.show = async f => {                                                              // go to a finding and point at it
    const sid = f.study, S = pack.studies[sid], id = f.series ? sid + "/" + f.series : G0.id; sc.play = null; sc.hit = null; if (f.seg && S.segments) sc.seg = sc.seg === "W" || !sc.seg ? sc.seg : f.seg;
    if (id !== G0.id && !(await sc.set(0, id))) return; f = Object.assign({ id: G0.id }, f); if (f.win) sc.wins[G0.id] = f.win.slice(); if (f.slab) sc.slab = Object.assign({ user: true }, f.slab);
    if (f.xy) { G0.fr = f.frame || 0; const V = G0.V; sc.views.st = { c: null, z: sc.view("st").z }; if (sc.views.st.z > 1.02) sc.views.st.c = [-(f.xy[0] - V.N[0] / 2) * V.sp[0], -(f.xy[1] - V.N[1] / 2) * V.sp[1], 0]; }
    else { sc.W = f.w.slice(); const R = radiusOf(f); ["ax", "cor", "sag"].forEach(k => { sc.views[k] = { c: f.w.slice(), z: R > 24 || (k === "ax" && (S.segments || S.levels)) ? 1 : S.segments || S.levels ? 2.2 : 1.7 }; if (R > 24) sc.views[k].c = null; }); }
    sc.hit = f; ui(); sc.draw();
  };
  sc.guess = (p, w) => {
    const g = sc.g[p.gi], sid = g.id.split("/")[0], F = sc.find, st = p.plane === "st", V = g.V, px = st ? V.sp[0] : 1, rad = f => (st ? (f.r || 8) * px : radiusOf(f)), scale = st && !g.ser.mm ? 200 / V.N[0] : 1;      // pictures without a scale: count the frame as 20 cm
    const mine = sc.findings(sid).filter(f => !isNormal(f) && (st ? f.xy && f.series === g.ser.k : f.w)), left = mine.filter(f => F.got.indexOf(f) < 0), prev = F.last, far = f => (st ? Math.hypot(f.xy[0] - .5 - (V.N[0] - 1) / 2 + w[0] / px, f.xy[1] - .5 - (V.N[1] - 1) / 2 + w[1] / px) * px : dist(f.w, w)); let best = null, bd = 1e9;
    left.forEach(f => { const d = Math.max(0, far(f) - rad(f)) * scale; if (d < bd) { bd = d; best = f; } });
    const hit = best && bd <= 4, m = { w, d: bd > 60 ? null : bd, hit, r: 0, id: st ? g.id : "", fr: p.idx }; F.n++;
    if (hit) { F.got.push(best); m.r = rad(best); m.w = st ? [((V.N[0] - 1) / 2 - best.xy[0] + .5) * px, ((V.N[1] - 1) / 2 - best.xy[1] + .5) * px, 0] : best.w; F.last = null; F.say = left.length > 1 ? "Yes, that is one. " + (left.length - 1) + " more to find." : F.got.length > 1 ? "Yes. You found all " + F.got.length + "." : "Yes, that is the place."; F.end = left.length === 1; }
    else { F.say = bd > 60 ? "Cold. Nothing is marked within 60 mm." : (bd <= 12 ? "Hot. " : bd <= 30 ? "Warm. " : "Cool. ") + Math.round(bd) + " mm away" + (prev != null && bd < prev - 2 ? ", warmer than before." : prev != null && bd > prev + 2 ? ", colder than before." : "."); F.last = bd > 60 ? null : bd; }
    F.marks = F.marks.filter(k => k.hit).concat(m); ui(); sc.draw();
  };
  sc.resetView = () => { sc.views = {}; sc.rotWin = null; sc.ang = 0; sc.hit = null; };
  sc.kill = () => { sc.dead = true; scenes.delete(sc); clearTimeout(sc.fine); cancelAnimationFrame(sc.raf); };
  return sc;
}

/* ==================== 10. the full viewer ==================== */
let X = null, rest = 0; const kept = {}, thumbs = {};                                           // the open viewer; where each study was left; small pictures for the list
const PAIR = { dwi: "adc", adc: "dwi", t1: "t1post", t1post: "t1", flair: "t2", t2: "flair", cbf: "tmax", tmax: "cbf", cbv: "cbf", ct: "cta", cta: "ct", ap: "lat", lat: "ap" };
const glyph = d => `<svg width="20" height="15" viewBox="0 0 20 15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="${d}"/></svg>`;
const GL = { 1: "M1.5 1.5h17v12h-17z", 3: "M1.5 1.5h17v12h-17zM12.5 1.5v12M12.5 7.5h6", 4: "M1.5 1.5h17v12h-17zM10 1.5v12M1.5 7.5h17" };
const TOOLS = [["scroll", "Scroll", "Drag up and down to move through the images. Click: crosshair"], ["win", "Window", "Drag to change window and level (or right-drag with any tool)"], ["pan", "Pan", "Drag to move the picture (or middle-drag)"], ["zoom", "Zoom", "Drag up to enlarge (or Ctrl + wheel, or pinch)"], ["len", "Length", "Measure a distance in mm (L)"], ["roi", "Region", "Elliptical region: mean, SD, area (E)"]];

API.isOpen = () => !!X; API.debug = { get ui() { return X; }, vols };
API.close = () => { if (X) shut(); };
API.open = function (o) {
  if (X) shut(true); css(); const pack = o.pack, sid = o.study; if (!pack || !(pack.studies || {})[sid]) { console.warn("ConsultViewer: no study", sid); return false; }
  clearTimeout(rest); if (API.pack && API.pack !== pack.id) API.release(API.pack); API.pack = pack.id;
  const may = (k, s) => !o.allowed || (s === sid ? !!o.allowed(k, s) : o.allowed.length > 1 && !!o.allowed(k, s)), back = document.activeElement;
  const U = X = { o, pack, sid, back, tab: "series", lay: 3, main: "ax", panel: false, sig: {}, ahead: 0, close: o.onClose };
  U.list = s => ((pack.studies[s] || {}).series || []).filter(x => may(x.k, s)).map(x => s + "/" + x.k);
  U.studies = [sid].concat(Object.keys(pack.studies).filter(s => s !== sid && U.list(s).length));
  const S = pack.studies[sid], ids = U.list(sid), was = kept[pack.id + "/" + sid], sc = U.sc = Scene(pack, { showFindings: !!o.showFindings, changed: () => sync(U), position: w => say(U.pos, w ? "x " + num(w[0], 1) + "   y " + num(w[1], 1) + "   z " + num(w[2], 1) + " mm" : ""), painted: () => follow(U) });
  U.segs = S.segments ? Object.keys(S.segments).filter(k => !o.segments || !o.segments.length || o.segments.indexOf(k) >= 0) : []; sc.segs = U.segs;
  build(U); document.body.appendChild(U.root); document.body.classList.add("cv-lock"); U.ear = r => heard(U, r); hear.add(U.ear);
  if (!ids.length) { U.grid.append(h("div", { cls: "cv-none" }, "No images of this study are available yet.")); U.root.focus(); sync(U); return true; }
  const pick = k => (k && ids.indexOf(sid + "/" + k) >= 0 ? sid + "/" + k : null), first = pick(o.series) || (was && ids.indexOf(was.id) >= 0 && was.id) || pick(S.first) || ids[0], fs = seriesOf(pack, first);
  sc.seg = S.segments ? o.segment && S.segments[o.segment] ? o.segment : was && was.seg || (U.segs.length === 1 ? U.segs[0] : "W") : null;
  if (was && !o.segment) { Object.assign(sc, { W: was.W, views: was.views, wins: was.wins, ang: was.ang, out: was.out }); } if (o.world) { sc.W = o.world.slice(); sc.views = {}; }
  U.lay = was ? was.lay : +S.layout || (fs.rot ? 4 : 3); U.main = o.plane || (was && was.main) || fs.plane || S.main || "ax"; if (U.lay === 2) U.second = null;
  sc.set(0, first).then(ok => { if (ok && X === U && o.showFindings && o.finding != null) { const F = found(U), f = typeof o.finding === "number" ? F[o.finding] : F.find(x => x.t === o.finding); if (f) { U.tab = "find"; jump(U, f); } } });
  arrange(U); sync(U); U.root.focus({ preventScroll: true }); return true;
};
function shut(quiet) {
  const U = X; if (!U) return; X = null; const sc = U.sc, g = sc.g[0]; hear.delete(U.ear);
  if (g.id) kept[U.pack.id + "/" + g.id.split("/")[0]] = { id: g.id, W: sc.W, views: sc.views, wins: sc.wins, seg: sc.seg, ang: sc.ang, lay: U.lay === "c4" ? 2 : U.lay, main: U.main, out: sc.out };
  sc.kill(); U.ro.disconnect(); window.removeEventListener("resize", U.again); U.root.remove(); document.body.classList.remove("cv-lock"); trim(); rest = setTimeout(() => { if (!X) API.release(); }, 3e5); if (quiet) return;
  if (U.close) U.close(); else if (U.back && U.back.focus) U.back.focus({ preventScroll: true });
}
const btn = (s, tip, f, cls) => h("button", { type: "button", cls: cls || "cv-b", title: tip, html: s, on: { click: e => { f(e); e.currentTarget && e.currentTarget.blur && e.detail && e.currentTarget.blur(); } } });
const press = (b, on) => { b.setAttribute("aria-pressed", String(!!on)); };

function build(U) {
  const { o, pack } = U, sc = U.sc, P = pack.patient || {}, S = pack.studies[U.sid], b = U.b = {}, sep = () => h("i", { cls: "cv-sep" });
  TOOLS.forEach(t => { b[t[0]] = btn(t[1], t[2], () => tool(U, t[0])); });
  b.slab = btn("Slab", "Thick slab: maximum, minimum or average over several mm (M)", () => slabOn(U)); b.thr = btn("Threshold", "Highlight a range of values and measure its volume (T)", () => { U.panel = !U.panel; threshold(U, U.panel); }); b.find = btn("Find it yourself", "Click where you think the abnormality is (Q)", () => finder(U));
  [1, 3, 4].forEach(n => { b["l" + n] = btn(glyph(GL[n]), ["", "One large pane (F)", "", "One large and two small panes", "Four panes (G)"][n], () => layout(U, n)); b["l" + n].setAttribute("aria-label", ["", "One pane", "", "Three panes", "Four panes"][n]); }); b.cmp = btn("Compare", "Two series or two studies side by side (B)", () => compare(U));
  b.help = btn("Keys", "Mouse and keyboard (?)", () => help(U)); b.close = btn("Close", "Close (Esc)", () => shut());
  U.title = h("b", null, S.title || ""); U.strip = h("div", { cls: "cv-strip" }); U.side = h("aside", { cls: "cv-side", "aria-label": "Series and findings" }); U.grid = h("div", { cls: "cv-grid" }); U.map = h("aside", { cls: "cv-map", hidden: true, "aria-label": "Threshold and color map" }); U.pos = h("span", { cls: "cv-pos" });
  U.note = h("div", { cls: "cv-note" }); U.live = h("div", { cls: "cv-live", "aria-live": "polite" });
  U.root = h("div", { cls: "cv", role: "dialog", "aria-modal": "true", "aria-label": "Image viewer", tabindex: "-1" },
    h("header", { cls: "cv-top" }, h("div", { cls: "cv-title" }, U.title, U.who = h("span")), h("div", { cls: "cv-tools", role: "toolbar", "aria-label": "Tools" }, ...TOOLS.map(t => b[t[0]]), sep(), b.slab, b.thr, b.find, sep(), b.l1, b.l3, b.l4, b.cmp, sep(), b.help, b.close)),
    U.strip, h("div", { cls: "cv-body" }, U.side, U.grid, U.map), h("footer", { cls: "cv-foot" }, U.note, U.pos), U.live);
  U.ro = new ResizeObserver(() => { size(U); sc.draw(); }); U.ro.observe(U.root); U.ro.observe(U.grid); size(U); U.again = () => sc.draw(); window.addEventListener("resize", U.again);   // also fires when the window moves to a projector with another pixel density
  U.whoOf = s => [P.name, P.age, P.sex, (s === U.sid && o.when) || (pack.studies[s] || {}).when].filter(Boolean).join(" \u00B7 ");
  /* menus and sliders give the keyboard back once the mouse is done with them */
  U.root.addEventListener("change", e => { if (e.target.tagName === "SELECT") e.target.blur(); }); U.root.addEventListener("pointerup", e => { if (e.target.type === "range") setTimeout(() => e.target.blur(), 0); });
}
/* on a projector or a big monitor everything around the picture grows, at half the rate of the screen */
function size(U) { const u = clamp(1 + (Math.min(innerWidth / 1280, innerHeight / 720) - 1) * .5, 1, 1.7), v = Math.round(u * 20) / 20; if (U.sc.u !== v) { U.sc.u = v; U.root.style.setProperty('--u', v); } }
/* one refresh per frame, however many things changed */
function sync(U) { if (!U.root || U.due) return; U.due = true; requestAnimationFrame(() => { U.due = false; if (X === U) refresh(U); }); }
function refresh(U) {
  const { sc, b, pack } = U, g = sc.g[act(U)], g0 = sc.g[0], id = g0.id || g0.nid, st = isStack(seriesOf(pack, id)), S = studyOf(pack, id) || pack.studies[U.sid];
  TOOLS.forEach(t => press(b[t[0]], sc.tool === t[0])); press(b.slab, sc.slab.mode !== "off"); press(b.thr, U.panel); press(b.find, !!sc.find); [1, 3, 4].forEach(n => press(b["l" + n], st && U.lay < 5 && U.lay !== 2 ? n === 1 : U.lay === n)); press(b.cmp, U.lay === 2 || U.lay === "c4"); press(b.help, U.help);
  b.slab.disabled = b.thr.disabled = b.l3.disabled = b.l4.disabled = !g0.V || st; b.roi.title = g0.V && g0.V.pics ? "Elliptical region: area only (pictures carry no values)" : TOOLS[5][2]; say(U.title, S.title || ""); U.title.title = S.title || ""; say(U.who, U.whoOf((id || U.sid).split("/")[0]));
  const nt = (S.note ? esc(S.note) + "  " : "") + (S.credit || ""); if (U.sig.note !== nt) { U.sig.note = nt; U.note.innerHTML = nt; U.note.title = U.note.textContent; }
  say(U.live, (sc.find && sc.find.say) || ""); strip(U, g); side(U); panel(U, g); if (g0.V && U.planes !== planes(U).join()) arrange(U);
}
const act = U => (U.lay === 2 || U.lay === "c4" || (U.lay === 4 && U.sc.ap && U.sc.ap.gi) ? (U.sc.ap ? U.sc.ap.gi : 0) : 0);
const changed = (U, k, s) => { if (U.sig[k] === s) return false; U.sig[k] = s; return true; };

/* row under the toolbar: window presets, slab, switches */
function presets(V, ser) {
  const own = (ser.presets || []).map(p => [p.n, p.win[0], p.win[1]]); if (own.length) return own; if (HU(V)) return CTP;
  const w = ser.win || V.win || [128, 256]; return ser.cmap === "mask" ? [] : [["Default", w[0], w[1]], ["More contrast", w[0], w[1] * .6], ["Less contrast", w[0], w[1] * 1.7]];
}
function strip(U, g) {
  const sc = U.sc, V = g.V, w = V ? sc.win(g) : [0, 0], S = V ? sc.study(g) : {}, cmp = U.lay === 2 || U.lay === "c4";
  if (!changed(U, "strip", [g.id, w.join(), sc.slab.mode, sc.slab.mm, sc.cross, sc.lev, sc.out, sc.inv, sc.link, U.lay, sc.meas.length, sc.seg, !!g.O].join("|")) || U.strip.contains(document.activeElement) && document.activeElement.type === "range") return;
  const kids = [], P = V ? presets(V, g.ser) : [];
  if (P.length) { kids.push(h("span", { cls: "cv-k" }, "Window")); P.forEach((p, i) => { const x = btn((i < 9 ? `<small>${i + 1}</small>` : "") + esc(p[0]), "Window " + num(p[2], p[2] < 20 ? 1 : 0) + ", level " + num(p[1], p[2] < 20 ? 1 : 0), () => { sc.setWin(sc.g[act(U)], p[1], p[2]); sync(U); sc.draw(); }); press(x, Math.abs(w[0] - p[1]) < .01 && Math.abs(w[1] - p[2]) < .01); kids.push(x); }); }
  if (S.segments) { kids.push(h("i", { cls: "cv-sep" }), h("span", { cls: "cv-k" }, "Region")); ["C", "T", "L", "W"].filter(k => k === "W" ? U.segs.length > 1 : S.segments[k]).forEach(k => { const x = btn({ C: "Cervical", T: "Thoracic", L: "Lumbar", W: U.segs.length === Object.keys(S.segments).length ? "Whole spine" : "All" }[k], "", () => region_(U, k)); x.disabled = k !== "W" && U.segs.indexOf(k) < 0; press(x, sc.seg === k); kids.push(x); }); }
  if (sc.slab.mode !== "off" && V && !V.pics) {
    const r = h("input", { type: "range", min: 1, max: 40, step: 1, value: sc.slab.mm, "aria-label": "Slab thickness in mm" }), t = h("output", null, Math.round(sc.slab.mm) + " mm"); r.addEventListener("input", () => { sc.slab.mm = +r.value; t.textContent = r.value + " mm"; sc.stirUp(); });
    kids.push(h("i", { cls: "cv-sep" }), h("span", { cls: "cv-k" }, "Slab")); [["mip", "MIP", "Brightest value in the slab: vessels, contrast, blood"], ["minip", "MinIP", "Darkest value in the slab: air, veins on SWI"], ["avg", "Average", "Mean of the slab: less noise"]].forEach(m => { const x = btn(m[1], m[2], () => { sc.slab = { mode: m[0], mm: sc.slab.mm, user: true }; sync(U); sc.draw(); }); press(x, sc.slab.mode === m[0]); kids.push(x); }); kids.push(r, t);
  }
  const right = h("div", { cls: "cv-right" }), tog = (s, tip, k, f) => { const x = btn(s, tip, () => { sc[k] = !sc[k]; if (f) f(); sync(U); sc.draw(); }); press(x, sc[k]); right.append(x); };
  if (sc.meas.length) right.append(btn("Clear marks", "Remove all measurements", () => sc.unmeasure())); if (cmp) { [2, "c4"].forEach(n => { const x = btn(n === 2 ? "Two" : "Four", n === 2 ? "Two series" : "Four series", () => layout(U, n)); press(x, U.lay === n); right.append(x); }); tog("Linked", "Scroll, zoom and pan together. Unlink, line the scans up, then link again", "link"); }
  if (V && !isStack(g.ser)) tog("Crosshair", "Show or hide the crosshair (X)", "cross"); if (S.levels) tog("Levels", "Vertebral levels", "lev"); if (U.o.showFindings && S.outline) tog("Outline", "Lesion outlines (O)", "out", () => sc.lesion(g)); if (V) tog("Invert", "Swap black and white (I)", "inv"); right.append(btn("Reset", "Window, zoom and position back to the start (R)", () => reset(U)));
  U.strip.replaceChildren(...kids, right);
}
/* left column: series with small pictures, or findings */
function side(U) {
  const { sc, pack } = U, gs = sc.g.slice(0, U.lay === "c4" ? 4 : U.lay === 2 || (U.lay === 4 && U.second) ? 2 : 1), F = found(U), hit = sc.hit ? sc.hit.t : "", f = sc.find;
  if (!changed(U, "side", [U.tab, gs.map(g => (g.nid || g.id) + !!g.err).join(), U.lay, U.studies.map(s => U.list(s).map(id => { const r = vols.get(volKey(pack, id, seriesOf(pack, id))); return r ? r.state + (r.state === "loading" ? Math.round(r.p * 12) : "") : ""; }).join()).join(), U.tab === "find" && [hit, !!f, f && f.n, f && f.say].join()].join("|"))) return;
  const top = U.side.scrollTop, had = document.activeElement && U.side.contains(document.activeElement) ? document.activeElement.dataset.k : null, tabs = h("div", { cls: "cv-tabs", role: "tablist" }), names = [["series", "Series"], ["find", "Findings"]];
  names.forEach(n => { const x = btn(n[1], "", () => { U.tab = n[0]; sync(U); }); x.setAttribute("role", "tab"); x.setAttribute("aria-selected", String(U.tab === n[0])); x.dataset.k = "tab" + n[0]; tabs.append(x); }); const kids = [tabs];
  if (U.tab === "series") U.studies.forEach(s => {
    const S = pack.studies[s]; if (U.studies.length > 1) kids.push(h("div", { cls: "cv-h" }, (S.short || S.title || s), S.when ? h("span", null, S.when) : null));
    U.list(s).forEach(id => {
      const ser = seriesOf(pack, id), r = vols.get(volKey(pack, id, ser)), at = gs.findIndex(g => (g.nid || g.id) === id), t = thumbs[pack.id + ":" + id] || (ser.thumb && (thumbs[pack.id + ":" + id] = h("img", { src: API.base + "cases/" + pack.id + "/" + ser.thumb, alt: "" })));
      const row = btn("", "", () => choose(U, id), "cv-row"); row.dataset.k = id; row.setAttribute("aria-current", String(at >= 0)); row.append(h("span", { cls: "cv-th" }, t || null), h("span", { cls: "cv-rt" }, h("b", null, ser.label), ser.sub ? h("span", null, ser.sub) : null, r && r.state === "error" ? h("em", null, "File missing") : null));
      if (gs.length > 1 && at >= 0) row.append(h("span", { cls: "cv-at" }, U.lay === 2 ? ["left", "right"][at] : String(at + 1))); if (r && r.state === "loading") row.append(h("i", { cls: "cv-ld", style: `transform:scaleX(${r.p.toFixed(2)})` })); kids.push(row);
    });
  });
  else {
    if (U.o.showFindings) { if (F.length) F.forEach((x, i) => { const row = btn("", "", () => jump(U, x), "cv-row cv-fd"); row.dataset.k = "f" + i; row.setAttribute("aria-current", String(hit === x.t)); row.append(h("span", { cls: "cv-n" }, String(i + 1)), h("span", { cls: "cv-rt" }, h("b", null, x.t), x.s ? h("span", null, x.s) : null)); kids.push(row); }); else kids.push(h("p", { cls: "cv-p" }, "No abnormality is marked on this study.")); }
    else kids.push(h("p", { cls: "cv-p" }, "The findings are listed here once the report has been read."));
    kids.push(h("div", { cls: "cv-h" }, "Find it yourself"), h("p", { cls: "cv-p" }, f ? "Click where you see something abnormal. You can change series, window and plane." : "Click where you think the abnormality is. The answer is a distance, warm or cold, not the name."));
    if (f && f.say) kids.push(h("p", { cls: "cv-say" }, f.say)); const x = btn(f ? "Stop" : "Start", "", () => finder(U), "cv-b cv-line"); x.dataset.k = "go"; kids.push(h("div", { cls: "cv-acts" }, x, f && !f.end ? btn("I think it is normal", "", () => normal(U), "cv-b cv-line") : null));
  }
  U.side.replaceChildren(...kids); U.side.scrollTop = top; if (had) { const e = [...U.side.querySelectorAll("[data-k]")].find(q => q.dataset.k === had); if (e) e.focus({ preventScroll: true }); }
}
const found = U => { const s = (U.sc.g[0].id || U.sc.g[0].nid || U.sid + "/").split("/")[0], ok = U.list(s); return U.sc.findings(s, true).filter(f => (!f.series || ok.indexOf(s + "/" + f.series) >= 0) && (!f.seg || !U.segs.length || U.segs.indexOf(f.seg) >= 0)).map(f => Object.assign({ study: s }, f)); };
function heard(U, r) { if (r.state === "ready") { U.studies.forEach(s => U.list(s).forEach(id => { const ser = seriesOf(U.pack, id); if (volKey(U.pack, id, ser) === r.key && !thumbs[U.pack.id + ":" + id]) thumb(U.pack, id, ser, r.V); })); clearTimeout(U.later); U.later = setTimeout(() => ahead(U), 250); } if (r.state !== "ready" || X === U) { U.sc.draw(); sync(U); } }
/* load what will probably be wanted next, one at a time, while there is room. From a disk that is everything in the study, from the web the next two */
function ahead(U) {
  if (X !== U) return; const { sc, pack } = U, id = sc.g[0].id; if (!id || [...vols.values()].some(r => r.state === "loading")) return; let sum = 0; vols.forEach(r => { sum += weight(r); }); if (sum > API.cap * .6) return;
  const s = id.split("/")[0], L = U.list(s), i = L.indexOf(id), S = pack.studies[s], want = [partner(U, id)].concat(L.slice(i + 1), L.slice(0, i), S.prior ? U.list(S.prior).slice(0, 1) : []), seen = {};
  if (location.protocol !== "file:" && U.ahead >= 2) return; const n = want.find(k => { if (!k || seen[k]) return false; seen[k] = 1; const r = vols.get(volKey(pack, k, seriesOf(pack, k))); return !r; }); if (!n) return;
  U.ahead++; const ser = seriesOf(pack, n); (isPic(ser) ? frames(pack, ser, n) : load(ser.vol)).catch(() => {});
}
function thumb(pack, id, ser, V) {
  const S = studyOf(pack, id), n = 112, c = h("canvas", { width: n, height: n, "aria-hidden": "true" }), x = c.getContext("2d"); thumbs[pack.id + ":" + id] = c;
  if (V.pics) { const f = V.pics[Math.floor(V.N[2] / 2)], k = Math.max(n / V.N[0], n / V.N[1]); x.imageSmoothingQuality = "high"; x.drawImage(f, (n - V.N[0] * k) / 2, (n - V.N[1] * k) / 2, V.N[0] * k, V.N[1] * k); return; }
  const pl = isStack(ser) ? "st" : ser.plane && PL[ser.plane] && ser.plane !== "rot" ? ser.plane : S.main === "cor" || S.main === "sag" ? S.main : "ax", P = PL[pl], b = V.box && pl !== "st" ? V.box : V.N.map(k => [0, k - 1]), idx = Math.round((b[P.n][0] + b[P.n][1]) / 2), bw = (b[P.u][1] - b[P.u][0] + 1) * V.sp[P.u], bh = (b[P.v][1] - b[P.v][0] + 1) * V.sp[P.v], s = n / Math.min(bw, bh) * (Math.max(bw, bh) / Math.min(bw, bh) > 1.6 ? .8 : .97);
  const cc = V.N[P.u] - 1 - (b[P.u][0] + b[P.u][1]) / 2, rc = V.N[P.v] - 1 - (b[P.v][0] + b[P.v][1]) / 2, dc = 1 / (s * V.sp[P.u]), dr = 1 / (s * V.sp[P.v]), G = { W: n, H: n, c0: cc + (.5 - n / 2) * dc, dc, r0: rc + (.5 - n / 2) * dr, dr }, im = x.createImageData(n, n), px = new Int32Array(im.data.buffer), w = ser.win || V.win, cm = ser.cmap || V.cmap; px.fill(BLACK);
  const pic = sample({}, "thumb", () => flat(V, pl, idx, "off", 1, null), G);
  if (cm === "mask") tone(px, n, pic, 0, 2, lut("mask")); else tone(px, n, pic, w[0] - w[1] / 2, w[0] + w[1] / 2, lut(cm || "grey")); x.putImageData(im, 0, 0);
}

/* ---- panes ---- */
function planes(U) {                                                                  // [group, plane, large] for every pane of the present layout
  const sc = U.sc, g = sc.g[0], ser = g.ser || seriesOf(U.pack, g.nid) || {}, of = i => (isStack(sc.g[i].ser || seriesOf(U.pack, sc.g[i].nid)) ? "st" : U.main === "rot" ? "ax" : U.main);
  if (U.lay === 2) return [[0, of(0), 1], [1, of(1), 1]]; if (U.lay === "c4") return [0, 1, 2, 3].map(i => [i, of(i), 1]); if (isStack(ser)) return [[0, "st", 1]];
  const all = ["ax", "cor", "sag"].concat(ser.rot ? ["rot"] : []), m = all.indexOf(U.main) >= 0 ? U.main : "ax"; if (U.lay === 1) return [[0, m, 1]];
  if (U.lay === 4) return [[0, "ax", 1], [0, "cor", 1], [0, "sag", 1], ser.rot ? [0, "rot", 1] : [1, m === "rot" ? "ax" : m, 1]];
  return [[0, m, 1]].concat(all.filter(p => p !== m && p !== "rot").slice(0, 2).map(p => [0, p, 0]));
}
function arrange(U) {
  const sc = U.sc, L = planes(U), key = L.join(); if (U.planes === key && sc.panes.length) return; const act0 = sc.ap && [sc.ap.gi, sc.ap.plane].join(); U.planes = key; sc.play = null; sc.panes = []; U.grid.replaceChildren(); U.second = L.some(p => p[0] === 1);
  U.grid.className = "cv-grid cv-l" + (L.length === 1 ? 1 : U.lay) + ((U.pack.studies[U.sid] || {}).segments ? " cv-tall" : "");
  if (U.lay === 2 || U.lay === "c4" || U.second) fill(U);
  L.forEach(d => {
    const p = sc.pane(d[0], d[1], !!d[2]), many = U.lay === 2 || U.lay === "c4" || (U.lay === 4 && d[0] === 1), w = h("div", { cls: "cv-pb" }); U.grid.append(p.el);
    if (many) { const sel = p.sel = h("select", { cls: "cv-sel", "aria-label": "Series in this pane", on: { change: e => sc.set(d[0], e.target.value) } }); U.studies.forEach(s => { const G = h("optgroup", { label: (U.pack.studies[s].short || U.pack.studies[s].title || s) + (U.pack.studies[s].when ? " \u00B7 " + U.pack.studies[s].when : "") }); U.list(s).forEach(id => G.append(h("option", { value: id }, (U.studies.length > 1 ? (U.pack.studies[s].short || s) + ": " : "") + nameOf(U.pack, id)))); sel.append(G); }); sel.value = sc.g[d[0]].nid || sc.g[d[0]].id; p.tl.replaceWith(sel); }
    else if (L.length > 1 && !d[2]) w.append(btn("Enlarge", "Make this the large pane (double-click centers)", () => { U.main = d[1]; arrange(U); sync(U); }));
    else if (L.length > 1) w.append(btn("Full", "Only this pane (F)", () => { U.main = d[1]; U.from = U.lay; layout(U, 1); })); else if (U.from && U.from !== 1) w.append(btn("Back", "Back to the panes (F)", () => layout(U, U.from)));
    if (w.children.length) p.box.append(w);
  });
  const k = sc.panes.find(p => [p.gi, p.plane].join() === act0) || sc.panes[0]; sc.ap = null; if (k) sc.active(k); sc.draw();
}
function follow(U) { U.sc.panes.forEach(p => { if (p.sel) { const g = U.sc.g[p.gi], v = g.nid || g.id; if (p.sel.value !== v) p.sel.value = v; } }); reseed(U); }
function partner(U, id) {
  const ser = seriesOf(U.pack, id), s = id.split("/")[0], S = U.pack.studies[s], ok = [].concat(...U.studies.map(U.list)), k = id.slice(s.length + 1), L = U.list(s), has = q => (q && ok.indexOf(q) >= 0 ? q : null);
  return has(ser.pair && (ser.pair.indexOf("/") > 0 ? ser.pair : s + "/" + ser.pair)) || has(S.prior && S.prior + "/" + k) || (S.prior && U.list(S.prior)[0]) || has(s + "/" + PAIR[k]) || L[(L.indexOf(id) + 1) % L.length] || ok.find(q => q !== id) || id;
}
function fill(U) {                                                                    // give the other groups a series
  const sc = U.sc, id = sc.g[0].id || sc.g[0].nid, n = U.lay === "c4" ? 4 : 2, L = U.list(id.split("/")[0]), taken = [id];
  for (let i = 1; i < n; i++) { const g = sc.g[i], cur = g.nid || g.id; if (cur && taken.indexOf(cur) < 0 && isStack(seriesOf(U.pack, cur)) === isStack(seriesOf(U.pack, id))) { taken.push(cur); continue; } let q = i === 1 ? partner(U, id) : L.find(k => taken.indexOf(k) < 0) || id; if (taken.indexOf(q) >= 0) q = L.find(k => taken.indexOf(k) < 0) || q; taken.push(q); g.off = [0, 0, 0]; sc.set(i, q); }
}
function layout(U, n) { if (n !== 1) U.from = null; else if (!U.from && U.lay !== 1) U.from = U.lay; U.lay = n; if (n === 1 || n === 3) U.sc.ap = null; arrange(U); sync(U); }
const compare = U => { if (U.lay === 2 || U.lay === "c4") layout(U, U.prev || 3); else { U.prev = U.lay; layout(U, 2); } };
function choose(U, id) { const i = act(U); U.ahead = 0; if (i === 0 && !(U.lay === 2 || U.lay === "c4")) { const p = seriesOf(U.pack, id).plane, s0 = U.sc.g[0].id.split("/")[0], s1 = id.split("/")[0]; if (s0 !== s1 && s0) { U.main = p || U.pack.studies[s1].main || U.main; U.sc.hit = null; } else if (p) U.main = p; } U.sc.set(i, id); }
function step(U, d) { const g = U.sc.g[act(U)], cur = g.nid || g.id, L = [].concat(...U.studies.map(U.list)), s = cur.split("/")[0], A = U.list(s); choose(U, A.length > 1 ? A[mod(A.indexOf(cur) + d, A.length)] : L[mod(L.indexOf(cur) + d, L.length)]); }
function jump(U, f) { const p = f.plane && f.plane !== "rot" ? f.plane : null; if (U.lay === 2 || U.lay === "c4") { if (p) U.main = p; } else U.main = f.xy ? U.main : p || U.pack.studies[f.study].main || "ax"; if (U.sc.find) finder(U, true); U.tab = "find"; arrange(U); U.sc.show(f); }
function tool(U, t) { const sc = U.sc; if (sc.find && t !== "find") finder(U, true); sc.tool = t; U.root.dataset.tool = t; sync(U); }
function finder(U, off) { const sc = U.sc; if (sc.find || off) { sc.find = null; if (sc.tool === "find") sc.tool = "scroll"; } else { sc.find = { marks: [], got: [], n: 0, last: null, say: "", end: false }; sc.tool = "find"; sc.hit = null; sc.out = false; U.tab = "find"; } U.root.dataset.tool = sc.tool; sync(U); sc.draw(); }
function normal(U) { const sc = U.sc, F = sc.find, s = sc.g[0].id.split("/")[0], n = sc.findings(s).filter(f => !isNormal(f)).length; F.n++; if (n) F.say = F.got.length ? "Not quite: there is more to find." : "Look again. Something on this study is abnormal."; else { F.say = "Yes. No abnormality is marked on this study."; F.end = true; } sync(U); }
function slabOn(U) { const sc = U.sc; sc.slab = { mode: sc.slab.mode === "off" ? sc.lastSlab || "mip" : "off", mm: sc.slab.mm, user: true }; sync(U); sc.stirUp(); }
function region_(U, k) { const sc = U.sc; sc.seg = k; sc.views = {}; sc.hit = null; const g = sc.g[0], V = g.V, r = V && sc.zr(g, V); if (r) { const v = w2v(V, sc.W); if (v[2] < r[0] || v[2] > r[1]) { v[2] = Math.round((r[0] + r[1]) / 2); sc.W = v2w(V, v); } } sync(U); sc.draw(); }
function reset(U) { const sc = U.sc; sc.resetView(); sc.wins = {}; sc.inv = false; sc.link = true; sc.slab = { mode: "off", mm: sc.slab.mm }; sc.g.forEach(g => { g.off = [0, 0, 0]; }); sync(U); sc.draw(); }
function help(U) {
  if (U.help) { U.help.remove(); U.help = null; sync(U); return; }
  const row = r => `<dt>${r[0].split(" ").map(k => (k === "or" || k === "to" || k === "+" ? k : `<kbd>${k}</kbd>`)).join(" ")}</dt><dd>${r[1]}</dd>`, col = (t, r) => `<section><h3>${t}</h3><dl>${r.map(row).join("")}</dl></section>`, M = r => r.map(a => `<dt>${a[0]}</dt><dd>${a[1]}</dd>`).join("");
  U.help = h("div", { cls: "cv-help", role: "region", "aria-label": "Mouse and keyboard", html: `<div><section><h3>Mouse and touch</h3><dl>${M([["Wheel, or drag up and down", "move through the images"], ["Click", "crosshair; every plane follows"], ["Double-click", "this point to the middle"], ["Right-drag, or Shift and drag", "window and level"], ["Middle-drag, Alt and drag, two fingers", "move the picture"], ["Ctrl + wheel, or pinch", "zoom"], ["Drag the rotating view", "turn it; click a vessel to go there"]])}</dl></section>` +
    col("Images", [["\u2191 \u2193", "one image; with Shift ten"], ["Home End", "first, last image"], ["Space", "play or pause"], ["1 to 9", "window presets"], ["+ \u2212".replace("+", "＋"), "zoom"], ["0", "fit to the pane"], ["R", "reset everything"], ["N P", "next, previous series"]]) +
    col("Panes and tools", [["A C S", "axial, coronal, sagittal large"], ["V", "rotating view large"], ["F", "one pane, and back"], ["G", "four panes"], ["B", "side by side"], ["M", "slab on or off"], ["[ ]", "thinner, thicker"], ["L E", "length, region"], ["Del", "remove the measurement"], ["T", "threshold"], ["Q", "find it yourself"], ["X O I", "crosshair, outline, invert"], ["Esc", "back out, then close"]]) + "</div>" }); U.help.append(btn("Close", "", () => help(U), "cv-b cv-line")); U.root.append(U.help); sync(U);
}

/* ---- right column: color map and threshold ---- */
const thrText = (T, ser, u) => { const un = T.pct ? "%" : u ? " " + u : "", n = v => minus(+v.toFixed(T.pct ? 0 : T.dg)); return ser.label + " " + (T.op === "in" ? n(T.v) + " to " + n(T.v2) + un : (T.op === ">" ? "> " : "< ") + n(T.v) + un); };
function thrOf(U, g) {
  const sc = U.sc, V = g.V, ser = g.ser; if (sc.thr[g.id]) return sc.thr[g.id]; const cm = ser.cmap, list = (ser.thr || []).concat(ser.thr ? [] : cm === "tmax" ? [{ op: ">", v: 6 }] : cm === "cbf" ? [{ op: "<", v: 30, pct: true }] : HU(V) ? [{ op: "in", v: 50, v2: 90, conn: true, label: "Blood" }] : cm ? [{ op: ">", v: (V.lo + V.hi) / 2 }] : [{ op: ">", v: +Math.max(V.lo + (V.hi - V.lo) * .1, .8 * (API.valueAt(V, sc.W) || 0)).toFixed(digits(V)), conn: true }]);   // plain MRI: what is as bright as the point under the crosshair
  const T = sc.thr[g.id] = { on: false, rev: 0, list, dg: digits(V), mL: null }; apply(U, g, T, list[0], true); return T;
}
function apply(U, g, T, p, quiet) { Object.assign(T, { op: p.op, v: p.v, v2: p.v2 != null ? p.v2 : p.v + (T.pct ? 20 : (g.V.hi - g.V.lo) / 10), pct: !!p.pct, refv: p.ref, conn: !!p.conn, min: p.min || 0 }); if (!quiet) { T.on = true; count(U, g, T); } }
function count(U, g, T) {
  const V = g.V, sc = U.sc, k = T.pct ? (T.ref = T.refv != null ? T.refv : hemi(V)) / 100 : 1; T.lo = T.op === "<" ? (V.cmap ? V.b - 1e-6 : -1e9) : T.v * k; T.hi = T.op === ">" ? 1e9 : (T.op === "in" ? Math.max(T.v2, T.v) : T.v) * k; if (T.op === "in") { T.lo -= V.a / 2; T.hi += V.a / 2; }
  const tok = T.tok = {}; T.seed = T.conn ? sc.W.slice() : null; T.rev++; if (!T.conn && !T.min) T.bits = null; sc.draw();
  region(V, T.lo, T.hi, { seed: T.seed, min: T.min }, () => T.tok === tok && X === U).then(r => { if (!r || T.tok !== tok) return; T.bits = r.bits; T.mL = r.mL; T.leak = r.leak; T.rev++; sync(U); sc.draw(); });
}
function reseed(U) { const sc = U.sc, g = sc.g[act(U)], T = g.id && sc.thr[g.id]; if (T && T.on && T.conn && T.seed && sc.W && dist(T.seed, sc.W) > .2) { T.seed = sc.W.slice(); clearTimeout(U.sd); U.sd = setTimeout(() => { if (X === U) count(U, g, T); }, 60); } }
function threshold(U, on) { const g = U.sc.g[act(U)]; if (g.V && !g.V.pics && g.ser.cmap !== "mask") { const T = thrOf(U, g); T.on = on; if (on) count(U, g, T); } sync(U); U.sc.draw(); }
const mlText = v => (v == null ? "\u2026" : (v < 10 ? v.toFixed(1) : v.toFixed(0)) + " mL");
function panel(U, g) {
  const sc = U.sc, V = g.V, ser = g.ser, cm = ser && ser.cmap, show = V && !V.pics && !isStack(ser) && (cm || U.panel); U.map.hidden = !show; if (!show) { U.sig.panel = ""; return; }
  const T = cm === "mask" ? null : thrOf(U, g), u = ser.unit || V.unit, rows = Object.keys(sc.thr).filter(k => sc.thr[k].on && sc.thr[k].mL != null);
  if (U.map.contains(document.activeElement) && document.activeElement.type === "range" && U.sig.pid === g.id && T && T.op === U.sig.op) { nums(); return; }
  if (!changed(U, "panel", [g.id, g.uid, !!g.U, sc.op[g.id], T && [T.on, T.op, T.v, T.v2, T.pct, T.conn, T.mL, T.leak].join(), rows.length, cm === "mask" && (V.lab || []).join()].join("|"))) return; U.sig.pid = g.id; U.sig.op = T && T.op;
  const kids = [h("div", { cls: "cv-h1" }, ser.label, u ? h("span", null, "Values in " + u) : null)], slider = (lab, min, max, st, val, f, fmt) => { const r = h("input", { type: "range", min, max, step: st, value: val, "aria-label": lab }), t = h("output", null, fmt(val)); r.addEventListener("input", () => { t.textContent = fmt(+r.value); f(+r.value); }); return h("label", { cls: "cv-sl" }, h("span", null, lab), t, r); };
  if (cm) {
    const s = g.id.split("/")[0], bases = U.list(s).filter(k => { const q = seriesOf(U.pack, k); return q.vol && !q.cmap && !isStack(q); }), cur = sc.base[g.id] !== undefined ? sc.base[g.id] : ser.over && (ser.over.indexOf("/") > 0 ? ser.over : s + "/" + ser.over);
    if (cur && bases.indexOf(cur) < 0 && seriesOf(U.pack, cur)) bases.push(cur);
    if (bases.length) { const sel = h("select", { on: { change: e => { sc.base[g.id] = e.target.value; sc.under(g); } } }, h("option", { value: "" }, "Nothing"), ...bases.map(k => h("option", { value: k }, nameOf(U.pack, k)))); sel.value = cur || ""; kids.push(h("label", { cls: "cv-sl" }, h("span", null, "Laid over"), sel)); }
    if (cur) kids.push(slider("Opacity", 0, 100, 1, Math.round(100 * (sc.op[g.id] != null ? sc.op[g.id] : ser.alpha != null ? ser.alpha : cm === "mask" ? .5 : .65)), v => { sc.op[g.id] = v / 100; sc.stirUp(); }, v => v + "%"));
  }
  if (cm === "mask") {
    if (!V.lab) { V.lab = []; const seen = new Set(); for (let q = 0; q < V.data.length; q++) seen.add(V.data[q]); const L = [...seen].map(v => Math.round(v * V.a + V.b)).filter(v => v > 0).sort((a, b) => a - b); g.labels = L; L.forEach(n => region(V, n - .5, n + .5, {}, () => true).then(r => { V.lab[n] = r.mL; sync(U); })); }
    kids.push(h("table", { cls: "cv-tb" }, ...Object.keys(V.lab).map(n => h("tr", null, h("td", null, h("i", { cls: "cv-sw", style: "background:" + LABELS[n] }), (ser.labels || [])[n - 1] || "Label " + n), h("td", null, mlText(V.lab[n]))))));
  }
  if (T) {
    const sw = btn(T.on ? "On" : "Off", "", () => { T.on = !T.on; if (T.on) count(U, g, T); sync(U); sc.draw(); }, "cv-b cv-line"); press(sw, T.on); kids.push(h("div", { cls: "cv-h" }, "Threshold", sw)); U.big = h("div", { cls: "cv-big-n" }); U.why = h("p", { cls: "cv-p" }); U.tab2 = h("table", { cls: "cv-tb" }); kids.push(U.big, U.why, U.tab2);
    if (T.list.length > 1 || ser.thr) kids.push(h("div", { cls: "cv-acts" }, ...T.list.map(p => { const q = Object.assign({ dg: T.dg }, p), x = btn(esc(p.label || thrText(q, ser, u)), "", () => { apply(U, g, T, p); sync(U); }, "cv-b cv-line"); press(x, T.on && T.op === p.op && T.v === p.v && T.pct === !!p.pct); return x; })));
    kids.push(h("div", { cls: "cv-seg" }, ...[[">", "Above"], ["<", "Below"], ["in", "Between"]].map(q => { const x = btn(q[1], "", () => { T.op = q[0]; if (q[0] === "in" && T.v2 <= T.v) T.v2 = T.v + (T.pct ? 20 : (V.hi - V.lo) / 20); T.on = true; count(U, g, T); sync(U); }); press(x, T.op === q[0]); return x; })));
    const R = T.pct ? [0, 100, 1] : HU(V) ? [-150, 400, 1] : [V.lo, V.hi, Math.max(V.a / 2, Math.pow(10, -T.dg) / 2)], fm = v => num(v, T.pct ? 0 : T.dg) + (T.pct ? "%" : u ? " " + u : ""), go = () => { T.on = true; count(U, g, T); };
    kids.push(slider(T.op === "in" ? "From" : "Value", R[0], R[1], R[2], T.v, v => { T.v = v; go(); }, fm)); if (T.op === "in") kids.push(slider("To", R[0], R[1], R[2], T.v2, v => { T.v2 = v; go(); }, fm));
    const ck = (s, k, f) => { const c = h("input", { type: "checkbox" }); c.checked = T[k]; c.addEventListener("change", () => { T[k] = c.checked; if (f) f(); go(); sync(U); }); return h("label", { cls: "cv-ck" }, c, s); };
    if (cm === "cbf" || cm === "cbv" || T.pct) kids.push(ck("Percent of the healthy side" + (T.pct && T.ref ? " (" + num(T.ref, 0) + (u ? " " + u : "") + ")" : ""), "pct", () => { const f = hemi(V) / 100; T.v = T.pct ? clamp(Math.round(T.v / f), 0, 100) : T.v * f; T.v2 = T.pct ? clamp(Math.round(T.v2 / f), 0, 100) : T.v2 * f; }));
    kids.push(ck("Only the part under the crosshair", "conn"));
  }
  U.map.replaceChildren(...kids); nums();
  function nums() {
    if (!T) return; say(U.big, T.on ? mlText(T.mL) : ""); U.big.hidden = !T.on; U.why.hidden = !T.on; say(U.why, !T.on ? "" : T.leak ? "The region runs into its surroundings. Narrow the range." : T.conn && !T.mL ? "Click inside the abnormality to measure it." : thrText(T, ser, u));
    const L = Object.keys(sc.thr).filter(k => sc.thr[k].on && sc.thr[k].mL != null), out = L.length > 1 ? L.map(k => h("tr", null, h("td", null, thrText(sc.thr[k], seriesOf(U.pack, k), seriesOf(U.pack, k).unit)), h("td", null, mlText(sc.thr[k].mL)))) : [], by = c => L.map(k => [seriesOf(U.pack, k).cmap, sc.thr[k]]).find(q => q[0] === c), a = by("tmax"), c = by("cbf");
    if (a && c && a[1].op === ">" && c[1].op === "<") out.push(h("tr", { cls: "cv-sum" }, h("td", null, "Mismatch" + (c[1].mL > 0 ? ", ratio " + (a[1].mL / c[1].mL).toFixed(1) : "")), h("td", null, mlText(Math.max(0, a[1].mL - c[1].mL))))); const s = out.map(e => e.textContent).join(); if (U.tab2.__s !== s) { U.tab2.__s = s; U.tab2.replaceChildren(...out); }
  }
}

/* ---- keys: the app hands them over; true = used here ---- */
API.key = function (e) {
  const U = X; if (!U || e.ctrlKey || e.metaKey || e.altKey) return false; const sc = U.sc, k = e.key, l = k.length === 1 ? k.toLowerCase() : k, t = e.target, inp = t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName), p = sc.ap || sc.panes[0], g = sc.g[act(U)];
  if (k === "PageDown" || k === "PageUp") { shut(); return false; }                   // the clicker: the talk goes on
  if (k === "Tab") { const f = [...U.root.querySelectorAll("button,select,input,a[href],[tabindex='0']")].filter(x => !x.disabled && x.offsetParent), a = document.activeElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { f[e.shiftKey ? f.length - 1 : 0].focus(); return true; } return false; }
  if (k === "Escape") { if (U.help) help(U); else if (sc.play) sc.cine(); else if (sc.sel) { sc.sel = null; sc.draw(); } else if (sc.find) finder(U, true); else if (sc.tool !== "scroll") tool(U, "scroll"); else shut(); return true; }
  if (inp && (/^(Arrow|Home|End| )/.test(k) || t.tagName === "SELECT")) return false; if (t && t.tagName === "BUTTON" && (k === " " || k === "Enter")) return false;
  if (k === "?") return help(U), true; if (!g.V || !p) return true; const n = sc.count(p), stk = isStack(sc.g[0].ser), pl = x => { if (stk) return; U.main = x; if (U.lay === 4) U.lay = 3; arrange(U); sync(U); };
  const go = d => { sc.play = null; sc.scroll(p, d); }, D = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[k]; if (D) return go(D * (e.shiftKey ? 10 : 1)), true;
  if (/^[1-9]$/.test(k)) { const q = presets(g.V, g.ser)[+k - 1]; if (q) { sc.setWin(g, q[1], q[2]); sync(U); sc.draw(); } return true; }
  const act_ = {
    Home: () => go(1 - n[0]), End: () => go(n[1] - n[0]), " ": () => sc.cine(p), a: () => pl("ax"), c: () => pl("cor"), s: () => pl("sag"), v: () => sc.g[0].ser.rot && pl("rot"), f: () => (U.lay === 1 ? layout(U, U.from || 3) : (U.main = p.plane === "st" ? U.main : p.plane, layout(U, 1))), g: () => stk || layout(U, U.lay === 4 ? 3 : 4), b: () => compare(U),
    n: () => step(U, 1), p: () => step(U, -1), m: () => stk || slabOn(U), "[": () => thick(-1), "]": () => thick(1), l: () => tool(U, sc.tool === "len" ? "scroll" : "len"), e: () => tool(U, sc.tool === "roi" ? "scroll" : "roi"), Delete: rm, Backspace: rm, t: () => { if (!stk) { U.panel = !U.panel; threshold(U, U.panel); } }, q: () => finder(U),
    x: () => { sc.cross = !sc.cross; }, o: () => { if (U.o.showFindings) { sc.out = !sc.out; sc.lesion(g); } }, i: () => { sc.inv = !sc.inv; }, "+": () => sc.zoom(p, 1.25), "=": () => sc.zoom(p, 1.25), "-": () => sc.zoom(p, .8), "0": () => { sc.views = {}; }, r: () => reset(U) }[l];
  function rm() { sc.unmeasure(sc.sel || sc.meas[sc.meas.length - 1]); } function thick(d) { if (stk) return; if (sc.slab.mode === "off") slabOn(U); sc.slab.mm = clamp(Math.round(sc.slab.mm) + d * (sc.slab.mm >= 10 ? 2 : 1), 1, 40); sc.stirUp(); }
  if (act_) { act_(); sync(U); sc.draw(); } return true;
};

/* ==================== 11. inline viewer: one pane inside a slide or a chart page ==================== */
API.mountInline = function (el, o) {
  css(); const a = Object.assign({}, o), calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = h("div", { cls: "cv cv-inl", style: "height:" + (typeof a.height === "number" ? a.height + "px" : a.height || "100%") }); el.append(root); const u = clamp((parseFloat(getComputedStyle(el).fontSize) || 15) / 15, .85, 2.4); root.style.setProperty("--u", u);
  let pack = a.pack || {}, p = null, dead = false, tok = null, move = 0; const sc = Scene(pack, { inline: true, showFindings: true, changed: () => {}, painted: () => { if (a.onmove && sc.W) a.onmove(sc.W.slice()); } }); sc.root = root; sc.u = u; sc.out = !!a.outline; sc.cross = !!a.crosshair; sc.lev = a.levels !== false;
  /* series: a key of the study, or a volume of its own: "shared/ct", { vol, cmap, win … } */
  const idOf = () => { const S = (pack.studies || {})[a.study], k = a.series; if (S && typeof k !== "object") { const s = (S.series || []).find(x => x.k === k) || (!k && (S.series.find(x => x.k === S.first) || S.series[0])); if (s) return a.study + "/" + s.k; } const s = typeof k === "object" ? k : { vol: k }; sc.usePack(pack = { id: pack.id, studies: Object.assign({}, pack.studies, { _own: { series: [Object.assign({ k: "v", label: "" }, s)] } }) }); return "_own/v"; };
  const pane = () => { const s = seriesOf(pack, sc.g[0].id || sc.g[0].nid) || {}, S = (pack.studies || {})[a.study] || {}, pl = isStack(s) ? "st" : a.plane || s.plane || S.main || "ax"; if (p && p.plane === pl) return; sc.panes = []; p = sc.pane(0, pl, false, { bare: true, play: pl === "st" || pl === "rot" }); sc.ap = p; root.replaceChildren(p.el); p.el.classList.toggle("cv-info", !!a.info); eye.disconnect(); eye.observe(p.box); };
  const eye = new ResizeObserver(() => sc.draw()), again = () => sc.draw(); window.addEventListener("resize", again);
  const ear = r => { if (r.state !== "ready") sc.draw(); }; hear.add(ear);
  function glide(w) {                                                                 // the crosshair travels, so the eye can follow the slices
    cancelAnimationFrame(move); const from = sc.W && sc.W.slice(), n = dist(from || w, w); if (!from || calm || n < 1 || !p || !p.w) { sc.go(w, a.zoom > 1); return; } const t0 = now(), T = clamp(n * 9, 260, 700);
    const go = () => { if (dead) return; const f = clamp((now() - t0) / T, 0, 1), e = f < .5 ? 2 * f * f : 1 - (2 - 2 * f) ** 2 / 2; sc.go(from.map((x, i) => x + (w[i] - x) * e), a.zoom > 1); if (f < 1) move = requestAnimationFrame(go); }; go();
  }
  async function set(b, first) {
    Object.assign(a, b); if (b.pack) sc.usePack(pack = b.pack); const my = tok = {}, S = (pack.studies || {})[a.study] || {}; if ("crosshair" in b) sc.cross = !!b.crosshair; if ("outline" in b) { sc.out = !!b.outline; }
    if (S.segments) sc.seg = a.segment || "W"; if (first || "series" in b || "study" in b) { const id = idOf(); if (id !== (sc.g[0].nid || sc.g[0].id) || id === "_own/v") { if (first && a.world) sc.W = a.world.slice(); sc.g[0].fr = a.frame || 0; const wait = sc.set(0, id); pane(); await wait; if (dead || my !== tok) return; } }
    pane(); const g = sc.g[0]; if (!g.V) return; if (g.O === null) sc.lesion(g); if ("win" in b && b.win) sc.setWin(g, b.win[0], b.win[1]); if ("slab" in b) sc.slab = b.slab ? { mode: b.slab.mode || "mip", mm: b.slab.mm || 10, user: true } : { mode: "off", mm: 10 };
    if ("angle" in b) sc.ang = b.angle; if ("alpha" in b) sc.op[g.id] = b.alpha; if ("frame" in b) g.fr = b.frame; if ("zoom" in b || (first && a.zoom)) sc.views = a.zoom && a.world ? { [p.plane]: { c: a.world.slice(), z: a.zoom } } : {};
    if (b.world && !first) glide(b.world); const w = a.arrow === true ? a.world : a.arrow; sc.hit = w ? Object.assign({ id: g.id, r: 4 }, Array.isArray(w) ? { w } : w) : null; if (sc.hit && !sc.hit.w && !sc.hit.xy) sc.hit.w = a.world; sc.stirUp();
  }
  set(a, true);
  return { set: b => set(b), setSeries: k => set({ series: k }), setWorld: w => set({ world: w }), setWin: w => set({ win: w }), setPlane: k => set({ plane: k }), get world() { return sc.W && sc.W.slice(); },
    destroy() { if (dead) return; dead = true; cancelAnimationFrame(move); hear.delete(ear); window.removeEventListener("resize", again); eye.disconnect(); sc.kill(); root.remove(); } };
};
/* for custom widgets that need the numbers behind a scan (thresholds, ASPECTS maps …) */
API.load = key => load(key);
API.valueAt = (V, w) => { const v = w2v(V, w).map(Math.round); return v.some((x, i) => x < 0 || x >= V.N[i]) ? null : V.data[v[2] * V.st[2] + v[1] * V.st[1] + v[0]] * V.a + V.b; };
API.ramp = (name, t) => { const L = lut(name); return t == null ? Array.from(L, cssOf) : cssOf(L[clamp(Math.round(t * 255), 0, 255)]); };
API.volume = (V, lo, hi, opt) => region(V, lo, hi, opt || {}, () => true).then(r => ({ mL: r.mL, n: r.n, leak: !!r.leak }));

/* ==================== 12. styles ==================== */
function css() {
  if (document.getElementById("cv-css")) return; const s = h("style", { id: "cv-css" });
  s.textContent = CSS.split("\n").map(l => (/^@media|text-shadow/.test(l) ? l : l.replace(/(-?\d+(?:\.\d+)?)px/g, (m, n) => (Math.abs(n) > 3 ? `calc(${n}px*var(--u,1))` : m)))).join("\n"); document.head.append(s);   // --u enlarges type and spacing on big screens and slides
}
const CSS = `
.cv{--bg:#0D1217;--pn:#141A21;--st:#1E2731;--hl:#2C3743;--tx:#DCE2E8;--mu:#93A1AF;--sky:var(--nv-sky,#4BA1D4);--navy:var(--nv-navy,#0F2B4C);--cr:var(--nv-crimson,#B81D24);font:13px/1.35 Arial,Helvetica,sans-serif;font-variant-numeric:tabular-nums;color:var(--tx);background:var(--bg);text-align:left;letter-spacing:0;color-scheme:dark;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.cv *,.cv *::before{box-sizing:border-box}
.cv [hidden]{display:none!important}
.cv button,.cv select,.cv input{font:inherit;color:inherit;margin:0}
.cv button{background:none;border:0;cursor:pointer;text-align:left}
.cv button:disabled{opacity:.38;cursor:default}
.cv :focus-visible,.cv:focus-visible{outline:2px solid var(--sky);outline-offset:-2px}
.cv p,.cv h3,.cv dl,.cv dd{margin:0}
.cv-lock{overflow:hidden!important}
.cv[role=dialog]{position:fixed;inset:0;z-index:900;display:flex;flex-direction:column;outline:none}
.cv-top{display:flex;align-items:center;gap:8px 14px;padding:0 6px 0 14px;min-height:48px;border-bottom:1px solid var(--hl)}
.cv-title{flex:1 1 0;min-width:180px;line-height:1.25;overflow:hidden}
.cv-title b,.cv-title span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cv-title b{font:bold 15px/1.3 Georgia,"Times New Roman",serif;color:#FFF}
.cv-title span{font-size:12px;color:var(--mu)}
.cv-tools{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:8px 0}
.cv-b{display:inline-flex;align-items:center;min-height:32px;padding:0 8px;border-radius:2px;white-space:nowrap}
.cv-b:hover:not(:disabled){background:var(--st);color:#FFF}
.cv-b[aria-pressed=true]{background:var(--navy);color:#FFF;box-shadow:inset 0 -2px 0 var(--sky)}
.cv-b small{font-size:11px;color:var(--mu);margin-right:5px}
.cv-b[aria-pressed=true] small{color:var(--nv-g2,#B9C3CE)}
.cv .cv-line{border:1px solid #46535F}
.cv-sep{width:1px;height:18px;background:var(--hl);margin:0 5px;flex:none}
.cv-strip{display:flex;flex-wrap:wrap;align-items:center;gap:2px;min-height:36px;padding:1px 8px 1px 14px;border-bottom:1px solid var(--hl);background:var(--pn)}
.cv-strip .cv-b{padding:0 8px;min-height:30px}
.cv-k{color:var(--mu);margin-right:6px}
.cv-strip input[type=range]{width:132px;margin:0 8px 0 10px}
.cv-strip output{min-width:42px}
.cv-right{margin-left:auto;display:flex;flex-wrap:wrap;gap:2px}
.cv-body{flex:1 1 0;display:flex;min-height:0}
.cv-side{flex:none;width:214px;overflow-y:auto;border-right:1px solid var(--hl);background:var(--pn);scrollbar-width:thin;scrollbar-color:var(--hl) transparent}
.cv-tabs{display:flex;position:sticky;top:0;z-index:2;background:var(--pn);border-bottom:1px solid var(--hl)}
.cv-tabs .cv-b{flex:1;justify-content:center;border-radius:0}
.cv-tabs [aria-selected=true]{color:#FFF;box-shadow:inset 0 -2px 0 var(--sky)}
.cv-tabs [aria-selected=false]{color:var(--mu)}
.cv-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 12px 6px;font-weight:bold}
.cv-h span{font-weight:normal;font-size:12px;color:var(--mu)}
.cv-row{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-height:60px;padding:6px 10px 6px 12px;border-bottom:1px solid var(--hl)!important}
.cv-row:hover{background:var(--st)}
.cv-row[aria-current=true]{background:var(--st);box-shadow:inset 3px 0 0 var(--sky)}
.cv-th{flex:none;width:48px;height:48px;background:var(--st);overflow:hidden}
.cv-th canvas,.cv-th img{display:block;width:100%;height:100%;object-fit:cover}
.cv-rt{min-width:0;flex:1}
.cv-rt b{display:block;font-weight:bold;line-height:1.25;overflow-wrap:anywhere}
.cv-rt span{display:block;font-size:12px;color:var(--mu);line-height:1.3;margin-top:2px}
.cv-rt em{display:block;font-style:normal;font-size:12px;color:#E9A3A6;margin-top:2px}
.cv-at{align-self:flex-start;font-size:12px;color:var(--sky)}
.cv-ld{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--sky);transform-origin:0 0}
.cv-fd{align-items:flex-start;min-height:0;padding:9px 10px 9px 12px}
.cv-n{flex:none;width:16px;font:bold 14px/1.2 Georgia,"Times New Roman",serif;color:var(--mu)}
.cv-p{padding:8px 12px;color:var(--mu);line-height:1.45}
.cv-h+.cv-p{padding-top:0}
.cv-say{padding:4px 12px 10px;font-size:15px;line-height:1.4;color:#FFF}
.cv-acts{display:flex;flex-wrap:wrap;gap:6px;padding:4px 12px 12px}
.cv-grid{flex:1 1 0;min-width:0;display:grid;gap:3px;grid-template:minmax(0,1fr) / minmax(0,1fr);background:var(--hl)}
.cv-l3{grid-template:minmax(0,1fr) minmax(0,1fr) / minmax(0,2fr) minmax(0,1fr)}
.cv-l3.cv-tall{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.cv-l3 .cv-big{grid-row:1 / span 2}
.cv-l2{grid-template:minmax(0,1fr) / minmax(0,1fr) minmax(0,1fr)}
.cv-l4,.cv-lc4{grid-template:minmax(0,1fr) minmax(0,1fr) / minmax(0,1fr) minmax(0,1fr)}
.cv-none{display:flex;align-items:center;justify-content:center;background:var(--bg);color:var(--mu);font-size:15px}
.cv-pane{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;background:#000;outline:none}
.cv .cv-pane:focus-visible{outline:none}
.cv-pane.cv-on::after,.cv-pane:focus-visible::after{content:"";position:absolute;inset:0;border:1px solid var(--sky);pointer-events:none}
.cv-pane:focus-visible::after{border-width:2px}
.cv-box{position:relative;flex:1 1 0;min-height:0;overflow:hidden;touch-action:none;cursor:crosshair}
.cv[data-tool=pan] .cv-box{cursor:grab}.cv[data-tool=win] .cv-box,.cv[data-tool=scroll] .cv-box{cursor:default}.cv[data-tool=zoom] .cv-box{cursor:ns-resize}
.cv-box canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.cv-box canvas+canvas{pointer-events:none}
.cv-let,.cv-tl,.cv-bl,.cv-br,.cv-val{position:absolute;pointer-events:none;text-shadow:1px 0 #000,-1px 0 #000,0 1px #000,0 -1px #000,1px 1px 1px #000,-1px -1px 1px #000,1px -1px 1px #000,-1px 1px 1px #000}
.cv-let{font-size:15px;font-weight:bold;line-height:1}
.cv-ol{left:9px;top:50%;transform:translateY(-50%)}.cv-or{right:9px;top:50%;transform:translateY(-50%)}.cv-ot{top:9px;left:50%;transform:translateX(-50%)}.cv-ob{bottom:7px;left:50%;transform:translateX(-50%)}
.cv-tl{left:10px;top:8px;line-height:1.35;max-width:62%}
.cv-tl b,.cv-tl span{display:block}.cv-tl span{color:var(--nv-g2,#B9C3CE)}
.cv-sel{pointer-events:auto;max-width:100%;font-weight:bold!important}
.cv select{background:var(--pn);border:1px solid var(--hl);border-radius:2px;padding:4px 5px;text-overflow:ellipsis}
.cv-bl{left:10px;bottom:7px}.cv-val{left:10px;bottom:25px;font-weight:bold}.cv-br{right:10px;bottom:7px;white-space:pre}
.cv-pane:not(.cv-big) .cv-br{display:none}
.cv-pb{position:absolute;right:5px;top:4px}
.cv-pb .cv-b{min-height:28px;color:var(--tx);text-shadow:1px 0 #000,-1px 0 #000,0 1px #000,0 -1px #000,1px 1px 1px #000,-1px -1px 1px #000}
.cv-prog{position:absolute;left:0;right:0;top:0;height:2px;background:var(--hl)}
.cv-prog i{display:block;height:100%;background:var(--sky);transform-origin:0 0;transition:transform .2s ease-out}
.cv-msg{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:var(--nv-g2,#B9C3CE);pointer-events:none;line-height:1.5;text-shadow:0 0 3px #000}
.cv-msg span{max-width:34em}
.cv-post{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:.3;filter:blur(7px);pointer-events:none}
.cv-msg button{pointer-events:auto;border:1px solid var(--hl);border-radius:2px;padding:7px 12px;background:var(--pn)}
.cv-bar{flex:none;display:flex;align-items:center;gap:8px;height:26px;padding:0 10px;background:var(--bg)}
.cv-bar input{flex:1;min-width:0}
.cv-bar button{min-width:40px;padding:3px 0}
.cv-bar button:hover{color:#FFF}
.cv-bar select{border:0;background:var(--bg);padding:1px 0;font-size:12px;color:var(--mu)}
.cv input[type=range]{-webkit-appearance:none;appearance:none;height:20px;background:none;cursor:pointer;border-radius:0}
.cv input[type=range]::-webkit-slider-runnable-track{height:2px;background:#46535F}
.cv input[type=range]::-moz-range-track{height:2px;background:#46535F}
.cv input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:8px;height:16px;margin-top:-7px;border:0;border-radius:1px;background:var(--nv-g2,#B9C3CE)}
.cv input[type=range]::-moz-range-thumb{width:8px;height:16px;border:0;border-radius:1px;background:var(--nv-g2,#B9C3CE)}
.cv input[type=range]:hover::-webkit-slider-thumb{background:#FFF}
.cv-map{flex:none;width:232px;overflow-y:auto;border-left:1px solid var(--hl);background:var(--pn);padding-bottom:16px;scrollbar-width:thin;scrollbar-color:var(--hl) transparent}
.cv-h1{padding:12px 12px 6px;font:bold 16px/1.3 Georgia,"Times New Roman",serif;color:#FFF}
.cv-h1 span{display:block;font:12px/1.4 Arial,Helvetica,sans-serif;color:var(--mu)}
.cv-sl{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:0 8px;padding:5px 12px}
.cv-sl>span{color:var(--mu)}.cv-sl output{text-align:right}.cv-sl input,.cv-sl select{grid-column:1 / -1;width:100%}.cv-sl select{margin-top:4px}
.cv-seg{display:flex;margin:4px 12px 8px;border:1px solid var(--hl);border-radius:2px}
.cv-seg .cv-b{flex:1;justify-content:center;padding:0 4px;border-radius:0}
.cv-ck{display:flex;align-items:flex-start;gap:8px;padding:5px 12px;cursor:pointer;line-height:1.4}
.cv-ck input{margin:2px 0 0;accent-color:var(--sky)}
.cv-big-n{padding:4px 12px 0;font:bold 32px/1.1 Georgia,"Times New Roman",serif;color:#FFF}
.cv-big-n+.cv-p{padding-top:4px}
.cv-tb{width:calc(100% - 24px);margin:6px 12px 0;border-collapse:collapse}
.cv-tb td{padding:6px 0;border-top:1px solid var(--hl);vertical-align:top}.cv-tb td+td{text-align:right;white-space:nowrap;padding-left:10px}
.cv-sum td{font-weight:bold;color:#FFF}
.cv-sw{display:inline-block;width:11px;height:11px;margin-right:8px;vertical-align:-1px}
.cv-foot{display:flex;gap:16px;align-items:center;min-height:26px;padding:3px 14px;border-top:1px solid var(--hl);font-size:12px;color:var(--mu)}
.cv-note{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cv-foot:hover .cv-note,.cv-foot:focus-within .cv-note{white-space:normal}
.cv-note a{color:#8CC3E8}.cv-note b{font-weight:bold}
.cv-pos{flex:none;white-space:pre}
.cv-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.cv-help{position:absolute;right:8px;top:90px;z-index:5;max-width:calc(100% - 16px);max-height:calc(100% - 130px);overflow:auto;padding:18px 22px 16px;background:var(--pn);border:1px solid #46535F}
.cv-help>div{display:flex;flex-wrap:wrap;gap:20px 36px;margin-bottom:16px}
.cv-help h3{font:bold 15px/1.3 Georgia,"Times New Roman",serif;color:#FFF;margin-bottom:8px}
.cv-help dl{display:grid;grid-template-columns:auto auto;gap:5px 16px;justify-content:start}
.cv-help dd{color:var(--nv-g2,#B9C3CE)}
.cv-help kbd{display:inline-block;min-width:20px;padding:1px 5px;text-align:center;font:12px/1.4 Arial,Helvetica,sans-serif;border:1px solid #46535F;border-radius:2px}
.cv-inl{position:relative;width:100%;min-height:200px;background:#000;overflow:hidden}
.cv-inl .cv-pane{position:absolute;inset:0}
.cv-inl .cv-pane:not(.cv-info) .cv-bl,.cv-inl .cv-pane:not(.cv-info) .cv-val{display:none}
@media (pointer:coarse){.cv .cv-b{min-height:40px}.cv-bar{height:36px}.cv input[type=range]::-webkit-slider-thumb{width:14px;height:24px;margin-top:-11px}}
@media (max-width:1120px){.cv-side{width:172px}.cv-map{width:204px}.cv-th{width:40px;height:40px}.cv-b{padding:0 7px}.cv-title{min-width:120px}}
@media (max-width:900px){.cv-title{flex-basis:100%}.cv-top{flex-wrap:wrap;padding-top:6px}.cv-tools{padding:0 0 6px}}
@media (max-width:760px),(orientation:portrait) and (max-width:1100px){
.cv-body{flex-direction:column}
.cv-side{width:auto;display:flex;flex:none;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid var(--hl);max-height:42vh}
.cv-side .cv-tabs{flex-direction:column;position:static;border-bottom:0}.cv-side .cv-row{width:190px;flex:none;border-bottom:0!important;border-left:1px solid var(--hl)!important}.cv-side .cv-h,.cv-side .cv-p,.cv-side .cv-say,.cv-side .cv-acts{flex:none;max-width:230px}
.cv-map{width:auto;max-height:34vh;border-left:0;border-top:1px solid var(--hl)}
.cv-l3,.cv-l3.cv-tall{grid-template:minmax(0,1.7fr) minmax(0,1fr) / minmax(0,1fr) minmax(0,1fr)}.cv-l3 .cv-big{grid-row:auto;grid-column:1 / span 2}
.cv-l2{grid-template:minmax(0,1fr) minmax(0,1fr) / minmax(0,1fr)}
.cv-strip{flex-wrap:nowrap;overflow-x:auto}.cv-right{flex-wrap:nowrap}
}
@media (prefers-reduced-motion:reduce){.cv-prog i{transition:none}}
`;
})();
