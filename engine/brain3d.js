/* brain3d.js : real-time 3D anatomy of one real head (brain, nuclei, ventricles, arteries, veins, cranial nerves), driven by JSON.
   <div data-anim="brain3d" data-opts='{"show":["brain"],"camera":{"az":-35,"el":12},"steps":[{…},{…}]}'></div>
   What a case author can set, all names and ready recipes: docs/BRAIN3D.md. Models load on demand from shared/3d/<name>.js.
   Plain WebGL 2, no libraries. One hidden canvas renders for every figure on the page.
   World: mm, +x = patient's RIGHT, +y front, +z up. Azimuth 0 = camera in front of the patient: the patient's right is on screen LEFT. */
(function () {
'use strict';
if (window.Brain3D) return;
var W = window, D = document, NS = 'http://www.w3.org/2000/svg', D2R = Math.PI / 180;
var SRC = (D.currentScript && D.currentScript.src) || '';
var API = W.Brain3D = { version: 2, base: /engine\/[^\/]*$/.test(SRC) ? SRC.replace(/engine\/[^\/]*$/, '') : '' };
var CTR = [-2, -23, 28], SPAN = 198, ASPECT = 700 / 620;

/* ==================== 1. colours (DESIGN.md palette only: fill in light, fill in shade, ink) ==================== */
function hex(h) { var v = parseInt(h.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; }
var ROLE = {
  grey: ['#EEF1F4', '#8B99A8', '#3B5B7C', '#DCE2E8'], g1: ['#E4E9EE', '#96A4B3', '#3B5B7C', '#DCE2E8'], g2: ['#CDD5DD', '#7F8FA1', '#3B5B7C', '#B9C3CE'], g3: ['#A9B5C1', '#5E7186', '#2C4663', '#8A99A8'],
  slate: ['#7C94AE', '#2F4B69', '#0F2B4C', '#3B5B7C'], navy: ['#4A678C', '#0F2B4C', '#0A1F38', '#0F2B4C'], blue: ['#3F9BD1', '#00598C', '#0F2B4C', '#0072B2'], sky: ['#A6D3ED', '#3C8FC2', '#20618F', '#4BA1D4'],
  lav: ['#D0B4D7', '#8A5F99', '#5F3D6C', '#AE7EB8'], crimson: ['#CC3A41', '#8C151C', '#6E0F15', '#B81D24'], pale: ['#F0DCDC', '#C59DA0', '#961720', '#E0BFC1'], cream: ['#F5F2EB', '#C8C2B4', '#3B5B7C', '#ECE8DD']
};
function role(n) { var r = ROLE[n] || (/^#[0-9a-f]{6}$/i.test(n || '') ? [n, n, '#3B5B7C', n] : ROLE.grey); return { lit: hex(r[0]), shd: hex(r[1]), ink: hex(r[2]), mid: hex(r[3]) }; }

/* ==================== 2. models: id -> file, part, drawing order (inner first), default look ==================== */
var MODEL = {};
function def(id, file, o) { MODEL[id] = Object.assign({ id: id, file: file, part: null, order: 20, edge: .55, color: 'grey', ink: 1, gp: [.13, .82, 2.4, .3], k: [.46, .5, .5] }, o || {}); }
['l', 'r'].forEach(function (s) {
  def('hemi_' + s, 'hemi_' + s, { order: 50, edge: .75, brain: 1 });
  ['thalamus', 'caudate', 'putamen', 'pallidum', 'accumbens', 'hippocampus', 'amygdala', 'insula', 'pulvinar', 'mediodorsal', 'nigra', 'rednucleus', 'stn', 'gpi', 'lgn', 'capsule', 'claustrum', 'fornix'].forEach(function (n) { def(n + '_' + s, n, { part: s, order: n === 'insula' ? 24 : /pulv|medio|nigra|red|stn|gpi|lgn/.test(n) ? 16 : 20, color: 'g2', edge: .45, gp: [.4, .5, 1.7, .2] }); });
  def('eye_' + s, 'optic', { part: 'eye_' + s, order: 22, color: 'g1', edge: .5 });
});
def('cerebellum', 'cerebellum', { order: 46, edge: .6, brain: 1 });
def('brainstem', 'brainstem', { order: 40, edge: .6, brain: 1, morph: 1, k: [.3, .3, .55] });
['midbrain', 'pons', 'medulla'].forEach(function (n) { def(n, 'brainstem_parts', { part: n, order: 38, color: 'g1', edge: .55, morph: 1, gp: [.35, .55, 1.7, .2] }); });
def('ventricles', 'ventricles', { order: 30, color: 'sky', edge: .5, gp: [.55, .4, 1.6, .1], k: [.25, .1, .4] });
[['lateral_l', 'lateral_l'], ['lateral_r', 'lateral_r'], ['third', 'third'], ['fourth', 'fourth']].forEach(function (p) { def(p[0], 'ventricles', { part: p[1], order: 30, color: 'sky', edge: .5, gp: [.55, .4, 1.6, .1], k: [.25, .1, .4] }); });
def('callosum', 'callosum', { order: 34, color: 'g1', edge: .5, gp: [.35, .5, 1.7, .2] });
def('optic', 'optic', { part: 'optic', order: 26, color: 'g1', edge: .4 });
def('arteries', 'arteries', { order: 55, color: 'blue', edge: .12, tube: 1, ink: .85, k: [.2, .2, .35], gp: [.45, .5, 1.6, .1] });
def('veins', 'veins', { order: 56, color: 'slate', edge: .16, tube: 1, ink: .85, k: [.2, .2, .35], gp: [.45, .5, 1.6, .1] });
def('nerves', 'nerves', { order: 27, color: 'g1', edge: .12, tube: 1, ink: .85, k: [.2, .2, .35] });
def('head', 'head', { order: 70, color: 'g1', edge: .9, ink: .55, glass: 1, gp: [.03, .5, 3.2, 0], k: [.1, .1, .3] });
def('ino_lesions', 'ino', { order: 10, color: 'crimson', edge: .4 });
var ALIAS = { hemispheres: 'hemi_l hemi_r', brain: 'hemi_l hemi_r cerebellum brainstem', cerebrum: 'hemi_l hemi_r', stem: 'brainstem', striatum: 'caudate putamen accumbens', lentiform: 'putamen pallidum', basal_ganglia: 'caudate putamen pallidum accumbens',
  deep: 'thalamus caudate putamen pallidum accumbens hippocampus amygdala', limbic: 'hippocampus amygdala', eyes: 'eye_l eye_r', lateral: 'lateral_l lateral_r', midbrain_nuclei: 'nigra rednucleus stn' };
function expand(name) {                                                             // model name or alias, with or without _l / _r -> list of model ids
  if (MODEL[name]) return [name];
  var m = /^(.*)_([lr])$/.exec(name), out = [];
  if (ALIAS[name]) { ALIAS[name].split(' ').forEach(function (n) { out = out.concat(expand(n)); }); return out; }
  if (m && ALIAS[m[1]]) { ALIAS[m[1]].split(' ').forEach(function (n) { out = out.concat(expand(MODEL[n] ? n : n + '_' + m[2])); }); return out; }
  if (MODEL[name + '_l']) return [name + '_l', name + '_r'];
  return [];
}
/* regions of the label tables (per vertex) */
var GROUP = {
  frontal: 'superiorfrontal rostralmiddlefrontal caudalmiddlefrontal parsopercularis parstriangularis parsorbitalis lateralorbitofrontal medialorbitofrontal precentral paracentral frontalpole',
  parietal: 'postcentral superiorparietal inferiorparietal supramarginal precuneus', occipital: 'lateraloccipital lingual cuneus pericalcarine',
  temporal: 'superiortemporal middletemporal inferiortemporal bankssts fusiform transversetemporal entorhinal temporalpole parahippocampal', cingulate: 'rostralanteriorcingulate caudalanteriorcingulate posteriorcingulate isthmuscingulate',
  medial_temporal: 'entorhinal parahippocampal temporalpole', orbitofrontal: 'lateralorbitofrontal medialorbitofrontal parsorbitalis', temporoparietal: 'supramarginal inferiorparietal superiortemporal bankssts middletemporal', perirolandic: 'precentral postcentral paracentral',
  mca: 'mca_sup mca_inf mca_deep', mca_cortical: 'mca_sup mca_inf', aca_all: 'aca aca_deep', pca_all: 'pca pca_deep', watershed: 'ws_aca_mca ws_mca_pca ws_internal', vermis: 'vermis'
};
var LOBES = { frontal: 'blue', parietal: 'sky', temporal: 'lav', occipital: 'slate', insula: 'navy', cingulate: 'g3' };
var TERR = { aca: 'sky', aca_deep: 'sky', mca_sup: 'blue', mca_inf: 'blue', mca_deep: 'navy', pca: 'lav', pca_deep: 'lav', acha: 'slate', sca: 'slate', aica: 'g3', pica: 'navy', basilar: 'g2', va: 'g3' };
var ROWS = ['gyr', 'ter', 'ws', 'ven', 'part', 'sub'], LUTN = 12288;                 // paint table: 6 rows of 256 colours, then 6 rows that say solid or tinted glass
function regionSet(names) {                                                         // region names (any side form, groups) -> lookup of exact table names
  var set = {};
  (function add(list, sfx) { list.forEach(function (n) {
    var m = /^(.*)_([lr])$/.exec(n), b = m ? m[1] : n, s = m ? '_' + m[2] : sfx;
    if (GROUP[b]) GROUP[b].split(' ').forEach(function (g) { if (g !== b) add([g], s); });
    if (s) set[b + s] = 1; else { set[b] = 1; set[b + '_l'] = 1; set[b + '_r'] = 1; }
  }); })(arr(names), '');
  return set;
}

/* ==================== 3. small helpers ==================== */
function arr(x) { return x == null ? [] : Array.isArray(x) ? x : [x]; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function mix(a, b, t) { return a + (b - a) * t; }
function ease(u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function add(a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function unit(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
function svg(tag, attrs, parent) { var e = D.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function bytes(s) { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s); var b = atob(s), n = b.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = b.charCodeAt(i); return u; }
/* directions in words, for aneurysms: "posterior lateral down" on the vessel's own side */
function direction(d, side) {
  if (Array.isArray(d)) return unit(d); var v = [0, 0, 0], s = side === 'l' ? -1 : 1;
  String(d || 'up').toLowerCase().split(/[\s,-]+/).forEach(function (w) { var t = { anterior: [0, 1, 0], front: [0, 1, 0], posterior: [0, -1, 0], back: [0, -1, 0], superior: [0, 0, 1], up: [0, 0, 1], inferior: [0, 0, -1], down: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0], lateral: [s, 0, 0], out: [s, 0, 0], medial: [-s, 0, 0], 'in': [-s, 0, 0] }[w]; if (t) v = add(v, t); });
  return unit(v);
}

/* ==================== 4. mesh store: script tags in, typed arrays out ==================== */
var MESH = {}, WAIT = {}, ASKED = {};
W.__mesh = function (name, d) { MESH[name] = decode(name, d); var w = WAIT[name] || []; delete WAIT[name]; w.forEach(function (f) { f(MESH[name]); }); };
function need(name, cb) {
  if (MESH[name]) { cb(MESH[name]); return; }
  (WAIT[name] = WAIT[name] || []).push(cb); if (ASKED[name]) return; ASKED[name] = 1;
  var s = D.createElement('script'); s.async = true; s.src = API.base + 'shared/3d/' + name + '.js';
  s.onload = function () { s.remove(); }; s.onerror = function () { s.remove(); delete ASKED[name]; delete WAIT[name]; if (W.console) console.warn('brain3d: model file missing: ' + name); };
  D.head.appendChild(s);
}
function decode(name, d) {
  var m = { name: name, nv: d.nv || 0, nt: d.nt || 0, q: d.q, parts: d.parts || [], tab: d.tab || {}, segs: d.segs || null, extra: d.extra || {}, cen: d.cen || {}, plates: d.plates || {} };
  if (d.pos) {
    m.pos = new Uint16Array(bytes(d.pos).buffer); m.nrm = new Int8Array(bytes(d.nrm).buffer); m.ao = d.ao ? bytes(d.ao) : null;
    var ib = bytes(d.idx); m.idx = d.ib === 2 ? new Uint32Array(new Uint16Array(ib.buffer)) : new Uint32Array(ib.buffer);
    m.lod = d.lod ? new Uint32Array(bytes(d.lod).buffer) : null; m.lodParts = d.lodParts || null;
    m.lab = {}; for (var k in d.lab || {}) m.lab[k] = bytes(d.lab[k]);
    if (d.ax) { m.ax = new Uint16Array(bytes(d.ax).buffer); m.t = new Uint16Array(bytes(d.t).buffer); m.seg = bytes(d.seg); m.segh = d.segh ? bytes(d.segh) : null; }
  }
  if (m.segs) { m.byId = {}; m.segs.forEach(function (s, i) { s.i = i; s.kids = []; m.byId[s.id] = s; }); m.segs.forEach(function (s) { if (s.parent && m.byId[s.parent]) m.byId[s.parent].kids.push(s); }); }
  if (d.vol) m.vol = { data: bytes(d.vol), dims: d.dims, o: d.o, sp: d.sp };
  return m;
}
/* mesh made in the page (lesions, aneurysms): plain arrays in mm */
function makeMesh(name, P, N, I) {
  var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], i, k, n = P.length / 3;
  for (i = 0; i < P.length; i++) { k = i % 3; if (P[i] < lo[k]) lo[k] = P[i]; if (P[i] > hi[k]) hi[k] = P[i]; }
  var sz = [0, 1, 2].map(function (a) { return Math.max(hi[a] - lo[a], .01); }), p = new Uint16Array(P.length), q = new Int8Array(N.length);
  for (i = 0; i < P.length; i++) { k = i % 3; p[i] = Math.round((P[i] - lo[k]) / sz[k] * 65535); q[i] = Math.round(clamp(N[i], -1, 1) * 127); }
  return { name: name, nv: n, nt: I.length / 3, q: { min: lo, size: sz }, pos: p, nrm: q, ao: null, idx: new Uint32Array(I), lod: null, lab: {}, parts: [], tab: {}, extra: {}, cen: {} };
}
function world(m, i) { var q = m.q; return [q.min[0] + m.pos[i * 3] / 65535 * q.size[0], q.min[1] + m.pos[i * 3 + 1] / 65535 * q.size[1], q.min[2] + m.pos[i * 3 + 2] / 65535 * q.size[2]]; }
function partRange(m, id, lod) { var L = lod ? m.lodParts : m.parts; if (!id || !L) return null; for (var i = 0; i < L.length; i++) if (L[i].id === id) return [L[i].first, L[i].count]; return null; }
/* centre of a region: the vertex nearest to the mean of its outward-facing vertices */
function regionCentre(m, set) {
  if (m.__rc == null) m.__rc = {}; var key = Object.keys(set).join(); if (m.__rc[key] !== undefined) return m.__rc[key];
  var best = null; ROWS.some(function (r) {
    var T = m.tab[r], L = m.lab[r]; if (!T || !L) return false; var on = T.map(function (n) { return !!set[n]; }); if (!on.some(Boolean)) return false;
    var s = [0, 0, 0], n = 0, i, w, p; for (i = 0; i < m.nv; i++) if (on[L[i]]) { w = m.ao ? Math.pow(m.ao[i] / 255, 2) : 1; p = world(m, i); s = add(s, p, w); n += w; } if (!n) return false;
    s = [s[0] / n, s[1] / n, s[2] / n]; var bd = 1e9; for (i = 0; i < m.nv; i++) if (on[L[i]]) { p = world(m, i); w = Math.hypot(p[0] - s[0], p[1] - s[1], p[2] - s[2]) + (m.ao ? (1 - m.ao[i] / 255) * 6 : 0); if (w < bd) { bd = w; best = p; } }
    return true;
  });
  return m.__rc[key] = best;
}
function endsOf(m, s) {                                                             // segments that go on where this one ends
  if (s.ends) return s.ends; var L = s.line, k = L.length - 4, e = [L[k], L[k + 1], L[k + 2]], r = L[k + 3], out = s.kids.filter(function (c) { return c.at >= .96; });
  if (!out.length && r > .5) m.segs.forEach(function (q) { if (q === s || q.id === s.parent || q.parent === s.id) return; for (var i = 0; i < q.line.length; i += 4) if (Math.hypot(q.line[i] - e[0], q.line[i + 1] - e[1], q.line[i + 2] - e[2]) < 1.1 + q.line[i + 3]) { out.push(q); return; } }); return s.ends = out;
}
function segPoint(s, t) {                                                           // point, tangent and radius on a vessel segment, t = 0 … 1
  var L = s.line, n = L.length / 4; if (n < 2) return { p: [L[0], L[1], L[2]], d: [0, 0, 1], r: L[3] || 1 };
  var want = clamp(t == null ? .5 : t, 0, 1) * s.len, a = 0;
  for (var i = 1; i < n; i++) { var A = [L[i * 4 - 4], L[i * 4 - 3], L[i * 4 - 2]], B = [L[i * 4], L[i * 4 + 1], L[i * 4 + 2]], d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    if (a + d >= want || i === n - 1) { var u = d ? clamp((want - a) / d, 0, 1) : 0; return { p: [mix(A[0], B[0], u), mix(A[1], B[1], u), mix(A[2], B[2], u)], d: unit(sub(B, A)), r: mix(L[i * 4 - 1], L[i * 4 + 3], u) }; } a += d; }
}

/* ==================== 5. shaders ==================== */
var VS = [
'precision highp float; precision highp int; precision highp sampler2D;',
'layout(location=0) in vec3 aPos; layout(location=1) in vec2 aAP; layout(location=2) in vec3 aNrm; layout(location=3) in float aL0; layout(location=4) in vec4 aLab;',
'uniform mat4 uMVP; uniform mat3 uNV; uniform vec3 uQMin, uQSize, uCen, uScl; uniform float uInfl, uMorph; uniform vec4 uPush[4]; uniform vec4 uPushA[4]; uniform sampler2D uLut;',
'#ifdef TUBE',
'layout(location=5) in vec3 aAx; layout(location=6) in float aT; uniform sampler2D uSeg; uniform float uCore; out vec4 vSeg; out vec4 vSc;',
'#endif',
'#ifdef SPREAD',
'layout(location=7) in float aGeo; out float vGeo;',
'#endif',
'out vec3 vN; out float vAo; out vec3 vW; out vec4 vP; out vec2 vPA;',
'void main(){',
'  vec3 w = uQMin + aPos * uQSize, n = normalize(aNrm); vAo = aAP.x / 255.0;',
'#ifdef TUBE',
'  int g = int(aL0 + .5) + 256 * int(aLab.x + .5); vec4 a = texelFetch(uSeg, ivec2(g,0), 0), b = texelFetch(uSeg, ivec2(g,1), 0), c = texelFetch(uSeg, ivec2(g,2), 0), e = texelFetch(uSeg, ivec2(g,4), 0);',
'  float s = aT * e.y, rs = b.w; vec3 ax = uQMin + aAx * uQSize;',
'  float x = abs(s - c.x) / max(c.y, .01), k = c.z * (1.0 - smoothstep(.45, 1.0, x)); if (c.w > .01) k *= .55 + .45 * cos(s * c.w); rs *= 1.0 - k;',
'  float vis = uCore > .5 ? e.x * e.z : e.x;',
'  w = ax + (w - ax) * rs; float d = s - a.x; float gone = d >= 0.0 ? a.z * smoothstep(a.w - 8.0, a.w, d + a.y) : 0.0;',
'  float cl = b.z * smoothstep(b.x - .35, b.x + .35, s) * (1.0 - smoothstep(b.y - .35, b.y + .35, s)); vSeg = vec4(gone, cl, vis, 0.0); vSc = texelFetch(uSeg, ivec2(g,3), 0);',
'#endif',
'  if (uMorph > .001) { float up = smoothstep(19.0, 26.0, w.z + (w.y + 31.0) * .33), m = uMorph * up; vec3 o = w; w.y = mix(w.y, -33.5 + (w.y + 33.5) * .70, m); w.x = mix(w.x, -2.6 + (w.x + 2.6) * .90, m * .8); w.z -= uMorph * 5.2 * smoothstep(27.0, 36.0, o.z) * exp(-pow((o.y + 28.0) / 8.5, 2.0)); }',
'  w += n * uInfl; w = uCen + (w - uCen) * uScl;',
'  for (int i = 0; i < 4; i++) if (uPushA[i].w > .01) { vec3 v = w - uPush[i].xyz; float L = max(length(v), .001), q = L / uPush[i].w; vec3 dir = length(uPushA[i].xyz) > .5 ? uPushA[i].xyz : v / L; w += dir * uPushA[i].w * (length(uPushA[i].xyz) > .5 ? exp(-q * q) : q * exp(1.0 - q)); }',
'  vec4 pr = vec4(0.0); float am = 0.0, pp = 0.0;',
'  int L[6]; L[0] = int(aL0 + .5); L[1] = int(aLab.x + .5); L[2] = int(aLab.y + .5); L[3] = int(aLab.z + .5); L[4] = int(aAP.y + .5); L[5] = int(aLab.w + .5);',
'#ifdef TUBE',
'  L[0] = 0; L[1] = 0;',
'#endif',
'  for (int i = 0; i < 6; i++) { if (L[i] == 0) continue; vec4 t = texelFetch(uLut, ivec2(L[i], i), 0); if (t.a > .004) { pr = vec4(mix(pr.rgb, t.rgb, pr.a > 0.0 ? t.a : 1.0), 1.0); am = max(am, t.a); pp = texelFetch(uLut, ivec2(L[i], i + 6), 0).r; } }',
'  vP = pr; vPA = vec2(am, pp);',
'#ifdef SPREAD',
'  vGeo = aGeo;',
'#endif',
'  vW = w; vN = uNV * n; gl_Position = uMVP * vec4(w, 1.0);',
'}'].join('\n');
/* matte airbrushed surface: wrap light on a cool ramp, baked occlusion in the grooves, ink toward the rim, no gloss */
var FS = [
'precision highp float; precision highp int;',
'in vec3 vN; in float vAo; in vec3 vW; in vec4 vP; in vec2 vPA;',
'#ifdef TUBE',
'in vec4 vSeg; in vec4 vSc;',
'#endif',
'#ifdef SPREAD',
'in float vGeo; uniform vec4 uSpr; uniform vec3 uSprC;',
'#endif',
'layout(location=0) out vec4 oCol; layout(location=1) out vec4 oAux;',
'uniform vec3 uLit, uShd, uInk, uL, uGLit, uGShd, uCLit, uCShd; uniform vec2 uGA, uIE; uniform vec4 uGp; uniform vec3 uK; uniform float uPatch, uCoil; uniform vec4 uClip; uniform float uCap;',
'uniform mat4 uElM[6]; uniform vec4 uElC[6]; uniform int uElN;',
'void main(){',
'#ifdef CLIP',
'  float cd = dot(vW, uClip.xyz) - uClip.w; if (cd < 0.0) discard;',
'#endif',
'  vec3 n = normalize(vN), lit = uLit, shd = uShd; bool back = !gl_FrontFacing; float al = uGA.y, am = 0.0, pp = step(.5, vPA.y);',
'  if (vP.a > .02) { vec3 pc = vP.rgb / vP.a; am = vPA.x / vP.a * smoothstep(.34, .66, vP.a); lit = mix(lit, pc + (1.0 - pc) * .16, am); shd = mix(shd, pc * .62, am); }',
'#ifdef SPREAD',
'  { float r = uSpr.x - vGeo, wv = max(fwidth(vGeo), .02), on = uSpr.z * smoothstep(0.0, wv * 1.5, r); float core = exp(-pow(vGeo / max(uSpr.y, .1), 2.0)), rim = 1.0 - smoothstep(wv * 1.2, wv * 3.0 + .5, r); vec3 pc = mix(mix(uSprC, vec3(1.0), .42), uSprC, clamp(core + rim * .9, 0.0, 1.0)); lit = mix(lit, pc + (1.0 - pc) * .14, on); shd = mix(shd, pc * .62, on); am = max(am, on); pp = max(pp, step(.5, on)); }',
'#endif',
'  for (int i = 0; i < 6; i++) { if (i >= uElN) break; float r = length((uElM[i] * vec4(vW, 1.0)).xyz), wr = max(fwidth(r), 1e-4), m = smoothstep(0.0, wr * 1.5, 1.0 - r) * uElC[i].a; vec3 pc = uElC[i].rgb; lit = mix(lit, pc + (1.0 - pc) * .14, m); shd = mix(shd, pc * .6, m); float rm = (1.0 - smoothstep(wr * .8, wr * 2.6, abs(1.0 - r))) * uElC[i].a; lit = mix(lit, pc * .7, rm); shd = mix(shd, pc * .5, rm); am = max(am, m); }',
'#ifdef TUBE',
'  if (vSeg.z < .5) discard; lit = mix(lit, vSc.rgb + (1.0 - vSc.rgb) * .16, vSc.a); shd = mix(shd, vSc.rgb * .62, vSc.a); lit = mix(lit, uGLit, vSeg.x); shd = mix(shd, uGShd, vSeg.x);',
'  float ck = smoothstep(.4, .6, vSeg.y); lit = mix(lit, uCLit, ck); shd = mix(shd, uCShd, ck);',
'#endif',
'  if (uPatch > .5) { if (am < .03 || pp < .5) discard; if (back) n = -n; back = false; al = 1.0; }',
'  float nz = clamp(n.z, 0.0, 1.0), w = clamp((dot(n, uL) + .55) / 1.55, 0.0, 1.0), t = w * w * (3.0 - 2.0 * w);',
'  float cav = clamp((.5 - vAo) * 2.0, 0.0, 1.0), crown = clamp((vAo - .5) * 2.0, 0.0, 1.0); vec3 c = mix(shd, lit, t); c *= 1.0 - uK.x * cav;',
'  vec3 ink = mix(uInk, shd * .55, am); c = mix(c, ink, uK.y * smoothstep(.42, 1.0, cav)); c = mix(c, lit, .22 * crown * t); float f = 1.0 - nz; c = mix(c, ink, uK.z * smoothstep(.55, 1.0, f));',
'  if (uCoil > .5) { vec3 q = vW * 2.6; float s1 = abs(sin(q.x + 1.7 * sin(q.y * .9) + q.z * .6)), s2 = abs(sin(q.y * 1.1 - 1.4 * sin(q.z * .8) + q.x * .5)); c = mix(c, uInk, .55 * max(smoothstep(.82, .97, s1), smoothstep(.86, .98, s2))); }',
'  float ag = clamp(uGp.x + uGp.y * pow(f, uGp.z) + uGp.w * smoothstep(.25, 1.0, cav), 0.0, .97), a = mix(1.0, max(ag, am * (1.0 - pp) * (.42 + .3 * f)), uPatch > .5 ? 0.0 : uGA.x) * al; ',
'#ifdef CLIP',
'  if (back && uCap < .5) discard;',
'#endif',
'  oCol = vec4(c, a); oAux = vec4(n.xy * .5 + .5, uIE.x, uIE.y);',
'}'].join('\n');
/* the cut face of a closed body: drawn on the cutting plane where the stencil says the plane is inside the body */
var VS_CAP = ['precision highp float; uniform mat4 uMVP; uniform vec3 uO, uU, uV; uniform float uBias; void main(){ vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0; gl_Position = uMVP * vec4(uO + uU * q.x + uV * q.y, 1.0); gl_Position.z -= uBias; }'].join('\n');
var FS_CAP = 'precision highp float; uniform vec4 uC; uniform vec2 uIE; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oAux; void main(){ oCol = uC; oAux = vec4(.5, .5, uIE.x, uIE.y); }';
var VS_PLATE = ['precision highp float; uniform mat4 uMVP; uniform vec3 uO, uU, uV; out vec2 vUV;',
'void main(){ vUV = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)); gl_Position = uMVP * vec4(uO + uU * vUV.x + uV * vUV.y, 1.0); }'].join('\n');
/* a slice of a scan on the cut plane: full 0 = only the cut surface of the brain, 1 = the whole slice */
var FS_PLATE = ['precision highp float; in vec2 vUV; layout(location=0) out vec4 oCol; layout(location=1) out vec4 oAux; uniform sampler2D uTex; uniform float uFull, uAlpha; uniform vec3 uInk, uCrim; uniform vec4 uRing; uniform vec2 uRw; uniform vec2 uIE; uniform vec2 uMm;',
'void main(){ vec4 t = texture(uTex, vUV); float inside = smoothstep(.45, .53, t.a), a = mix(inside, 1.0, uFull); vec3 c = t.rgb;',
'  if (uRw.y > .01) { float d = length((vUV - uRing.xy) * uMm) , r = uRing.z; float k = (1.0 - smoothstep(uRw.x * .5, uRw.x * 1.1, abs(d - r))) * uRw.y; c = mix(c, uCrim, k); }',
'  if (a < .5) discard; oCol = vec4(c, uAlpha); oAux = vec4(.5, .5, uIE.x, uIE.y); }'].join('\n');
var VS_Q = 'precision highp float; void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }';
/* one layer of the picture: its colour, hidden where something solid is nearer, plus a constant-width ink line wherever depth breaks */
var FS_COMP = [
'precision highp float; precision highp int; precision highp sampler2D; uniform sampler2D uC, uX, uD, uOD, uInkT; uniform ivec2 uSz; uniform float uZ, uR, uThin; uniform float uLayer, uInkA, uInkI; out vec4 o;',
'float zz; vec4 xx; float zm; vec4 xm;',
'void get(ivec2 p){ if (p.x < 0 || p.y < 0 || p.x >= uSz.x || p.y >= uSz.y) { zz = 1e4; xx = vec4(0.0); return; } float d = texelFetch(uD, p, 0).r; zz = d >= .99999 ? 1e4 : d * uZ; xx = texelFetch(uX, p, 0); if (zz < zm) { zm = zz; xm = xx; } }',
'void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec4 c = texelFetch(uC, p, 0); zm = 1e5; xm = vec4(0.0); get(p); float z0 = zz; vec4 x0 = xx; float e1 = 0.0, e2 = 0.0, id0 = x0.z, dif = 0.0; bool bg = z0 > 9e3;',
'  for (int i = 0; i < 4; i++) { float a = float(i) * .7853982; vec2 v = vec2(cos(a), sin(a)); ivec2 q = ivec2(round(v * uThin));',
'    get(p + q); float za = zz, ia = xx.z; get(p - q); float zb = zz, ib = xx.z;',
'    if (!bg && za < 9e3 && zb < 9e3 && z0 > min(za, zb) + .3) e1 = max(e1, abs(za + zb - 2.0 * z0)); if (!bg && ((ia != id0 && za < 9e3 && za < z0) || (ib != id0 && zb < 9e3 && zb < z0))) dif = 1.0;',
'    q = ivec2(round(v * uR)); get(p + q); if (bg != (zz > 9e3)) e2 = 1.0; get(p - q); if (bg != (zz > 9e3)) e2 = 1.0; }',
'  float w = xm.w, th = mix(.5, 1.7, w), inner = max(clamp((e1 - th * .8) / (th * .9), 0.0, 1.0), dif * .8 * step(.02, w)) * uInkI, ink = max(inner, e2 * mix(.62, 1.0, smoothstep(.1, .4, w))); vec4 ic = texelFetch(uInkT, ivec2(int(xm.z * 255.0 + .5), 0), 0); ink *= ic.a * uInkA;',
'  float a = bg ? 0.0 : c.a; if (uLayer > .5) { float od = texelFetch(uOD, p, 0).r * uZ; if (z0 > od + .15) a = 0.0; else a *= .15 + .85 * smoothstep(0.0, 1.1, od - z0); if (zm > od + .15) ink = 0.0; else if (!bg) ink *= smoothstep(0.0, .12, c.a + .02); }',
'  vec3 r = c.rgb * a; o = vec4(mix(r, ic.rgb, ink), mix(a, 1.0, ink)); }'].join('\n');
var FS_COPY = 'precision highp float; uniform sampler2D uC; out vec4 o; void main(){ o = texelFetch(uC, ivec2(gl_FragCoord.xy), 0); }';

/* ==================== 6. the shared renderer ==================== */
var R = null, NOGL = false;
function renderer() {
  if (R || NOGL) return R;
  var cv = D.createElement('canvas'), gl = null; cv.width = cv.height = 16;
  try { gl = cv.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { gl = null; }
  if (!gl) { NOGL = true; return null; }
  R = { cv: cv, gl: gl, prog: {}, gpu: {}, W: 0, H: 0, half: !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')), gen: 1 };
  try { program('comp', VS_Q, FS_COMP); } catch (e) { if (W.console) console.warn(String(e)); NOGL = true; R = null; return null; }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); R = null; LIVE.forEach(function (v) { v.lost(); }); });
  gl.disable(gl.CULL_FACE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  R.empty = gl.createVertexArray(); R.inkT = tex2(gl.RGBA8, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, null); R.ink = new Uint8Array(1024);
  return R;
}
function program(key, vs, fs, defs) {
  if (R.prog[key]) return R.prog[key]; var gl = R.gl, head = '#version 300 es\n' + (defs || []).map(function (d) { return '#define ' + d + '\n'; }).join('');
  function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, head + src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('brain3d ' + key + ': ' + gl.getShaderInfoLog(s)); return s; }
  var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('brain3d ' + key + ': ' + gl.getProgramInfoLog(p));
  var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i); u[a.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, a.name); }
  return R.prog[key] = { p: p, u: u };
}
function tex2(ifmt, w, h, fmt, type, data) {
  var gl = R.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (f) { gl.texParameteri(gl.TEXTURE_2D, f, gl.NEAREST); }); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (f) { gl.texParameteri(gl.TEXTURE_2D, f, gl.CLAMP_TO_EDGE); }); return t;
}
function targets(w, h) {
  if (w <= R.W && h <= R.H) return; var gl = R.gl; w = Math.max(w, R.W); h = Math.max(h, R.H); R.W = w; R.H = h; R.cv.width = w; R.cv.height = h;
  function drop(f) { if (!f) return; f.tex.forEach(function (t) { gl.deleteTexture(t); }); gl.deleteFramebuffer(f.fb); }
  function make(fmts, depth) {
    var fb = gl.createFramebuffer(), tx = []; gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    fmts.forEach(function (f, i) { var t = f === 'f' ? tex2(gl.RGBA16F, w, h, gl.RGBA, gl.HALF_FLOAT, null) : tex2(gl.RGBA8, w, h, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); tx.push(t); });
    if (depth) { var d = tex2(gl.DEPTH32F_STENCIL8, w, h, gl.DEPTH_STENCIL, gl.FLOAT_32_UNSIGNED_INT_24_8_REV, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.TEXTURE_2D, d, 0); tx.push(d); }
    gl.drawBuffers(fmts.map(function (f, i) { return gl.COLOR_ATTACHMENT0 + i; })); return { fb: fb, tex: tx };
  }
  [R.O, R.G, R.S, R.A].forEach(drop); R.O = make(['c', 'c'], true); R.G = make(['c', 'c'], true); R.S = make(['c'], false); R.A = make([R.half ? 'f' : 'c'], false); gl.bindFramebuffer(gl.FRAMEBUFFER, null); R.gen++;
}
function gpu(m) {                                                                   // interleaved vertex buffer: 16 bytes, tubes 24
  var g = m.__gpu; if (g && g.r === R) return g; var gl = R.gl, tube = !!m.ax, st = tube ? 24 : 16, n = m.nv, b = new ArrayBuffer(n * st), u8 = new Uint8Array(b), i8 = new Int8Array(b), u16 = new Uint16Array(b), L = m.lab || {}, i, o;
  for (i = 0; i < n; i++) {
    o = i * st; u16[o / 2] = m.pos[i * 3]; u16[o / 2 + 1] = m.pos[i * 3 + 1]; u16[o / 2 + 2] = m.pos[i * 3 + 2]; u8[o + 6] = m.ao ? m.ao[i] : 128; u8[o + 7] = L.part ? L.part[i] : 0;
    i8[o + 8] = m.nrm[i * 3]; i8[o + 9] = m.nrm[i * 3 + 1]; i8[o + 10] = m.nrm[i * 3 + 2]; u8[o + 11] = tube ? m.seg[i] : L.gyr ? L.gyr[i] : 0; u8[o + 12] = L.ter ? L.ter[i] : m.segh ? m.segh[i] : 0; u8[o + 13] = L.ws ? L.ws[i] : 0; u8[o + 14] = L.ven ? L.ven[i] : 0; u8[o + 15] = L.sub ? L.sub[i] : 0;
    if (tube) { u16[o / 2 + 8] = m.ax[i * 3]; u16[o / 2 + 9] = m.ax[i * 3 + 1]; u16[o / 2 + 10] = m.ax[i * 3 + 2]; u16[o / 2 + 11] = m.t[i]; }
  }
  g = m.__gpu = { r: R, n: m.idx.length, vao: gl.createVertexArray(), lod: m.lod ? m.lod.length : 0 }; gl.bindVertexArray(g.vao); g.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, g.vb); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW);
  function at(loc, size, type, norm, off) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, norm, st, off); }
  at(0, 3, gl.UNSIGNED_SHORT, true, 0); at(1, 2, gl.UNSIGNED_BYTE, false, 6); at(2, 3, gl.BYTE, true, 8); at(3, 1, gl.UNSIGNED_BYTE, false, 11); at(4, 4, gl.UNSIGNED_BYTE, false, 12); if (tube) { at(5, 3, gl.UNSIGNED_SHORT, true, 16); at(6, 1, gl.UNSIGNED_SHORT, true, 22); }
  g.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, (m.idx.length + g.lod) * 4, gl.STATIC_DRAW); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, m.idx); if (g.lod) gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, m.idx.length * 4, m.lod);
  gl.bindVertexArray(null); return g;
}
function freeGpu(m) { var g = m.__gpu; if (g && g.r === R && R) { var gl = R.gl; gl.deleteVertexArray(g.vao); gl.deleteBuffer(g.vb); gl.deleteBuffer(g.ib); } m.__gpu = null; }

/* distance along the cortex from a point (seizure spread): Dijkstra over the mesh edges, once per mesh and start point */
function geodesic(m, p0) {
  m.__geo = m.__geo || {}; var key = p0.map(function (v) { return v.toFixed(1); }).join(); if (m.__geo[key]) return m.__geo[key];
  var n = m.nv, I = m.idx, deg = new Uint32Array(n + 1), i, k, a, b, q = m.q, kx = q.size[0] / 65535, ky = q.size[1] / 65535, kz = q.size[2] / 65535, P = m.pos;
  for (i = 0; i < I.length; i += 3) for (k = 0; k < 3; k++) { deg[I[i + k] + 1] += 2; }
  for (i = 0; i < n; i++) deg[i + 1] += deg[i]; var fill = deg.slice(), E = new Uint32Array(I.length * 2);
  for (i = 0; i < I.length; i += 3) for (k = 0; k < 3; k++) { a = I[i + k]; E[fill[a]++] = I[i + (k + 1) % 3]; E[fill[a]++] = I[i + (k + 2) % 3]; }
  var d = new Float32Array(n).fill(1e6), bd = 1e9, s = 0; for (i = 0; i < n; i++) { var w = world(m, i), z = Math.hypot(w[0] - p0[0], w[1] - p0[1], w[2] - p0[2]); if (z < bd) { bd = z; s = i; } }
  var heap = [s], pos = new Int32Array(n).fill(-1), len = 1; d[s] = 0; pos[s] = 0;
  function up(j) { var v = heap[j]; while (j > 0) { var g = (j - 1) >> 1; if (d[heap[g]] <= d[v]) break; heap[j] = heap[g]; pos[heap[j]] = j; j = g; } heap[j] = v; pos[v] = j; }
  function down(j) { var v = heap[j]; for (;;) { var c = 2 * j + 1; if (c >= len) break; if (c + 1 < len && d[heap[c + 1]] < d[heap[c]]) c++; if (d[heap[c]] >= d[v]) break; heap[j] = heap[c]; pos[heap[j]] = j; j = c; } heap[j] = v; pos[v] = j; }
  while (len) { a = heap[0]; len--; if (len) { heap[0] = heap[len]; pos[heap[0]] = 0; down(0); } pos[a] = -2; if (d[a] > 260) break;
    for (k = deg[a]; k < deg[a + 1]; k++) { b = E[k]; if (pos[b] === -2) continue; var x = (P[a * 3] - P[b * 3]) * kx, y = (P[a * 3 + 1] - P[b * 3 + 1]) * ky, c = (P[a * 3 + 2] - P[b * 3 + 2]) * kz, nd = d[a] + Math.sqrt(x * x + y * y + c * c) * (m.ao ? .28 + .72 * clamp((m.ao[b] - 62) / 60, 0, 1) : 1); if (nd < d[b]) { d[b] = nd; if (pos[b] < 0) { heap[len] = b; pos[b] = len; len++; } up(pos[b]); } } }
  return m.__geo[key] = d;
}

/* ==================== 7. meshes made in the page: lesions and aneurysms ==================== */
var BALL = null;
function ball() {
  if (BALL) return BALL; var t = (1 + Math.sqrt(5)) / 2, V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(unit), F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (var s = 0; s < 4; s++) { var mid = {}, G = []; var md = function (a, b) { var k = a < b ? a + '_' + b : b + '_' + a; if (mid[k] == null) { mid[k] = V.length; V.push(unit(add(V[a], V[b]))); } return mid[k]; }; F.forEach(function (f) { var a = md(f[0], f[1]), b = md(f[1], f[2]), c = md(f[2], f[0]); G.push([f[0], a, c], [f[1], b, a], [f[2], c, b], [a, b, c]); }); F = G; }
  return BALL = { V: V, I: [].concat.apply([], F) };
}
function rotM(r) { var a = (r ? r[0] : 0) * D2R, b = (r ? r[1] : 0) * D2R, c = (r ? r[2] : 0) * D2R, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c); return [[cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa], [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa], [-sb, cb * sa, cb * ca]]; }
function vecOf(r) { return Array.isArray(r) ? r : [r, r, r]; }
function lesionMesh(l) {                                                            // an ellipsoid with a gently uneven surface
  var B = ball(), r = vecOf(l.r || 6), M = rotM(l.rot), k = l.rough == null ? .09 : l.rough, sd = (l.at[0] * 1.3 + l.at[1] * .7 + l.at[2]) % 6.28, P = [], N = [], i;
  var Q = B.V.map(function (v) { var h = 1 + k * (Math.sin(v[0] * 3.1 + sd) * Math.cos(v[1] * 2.7 - sd) + .6 * Math.sin(v[2] * 4.3 + sd * 2 + v[0] * 2)); var e = [v[0] * r[0] * h, v[1] * r[1] * h, v[2] * r[2] * h]; return [dot(M[0], e) + l.at[0], dot(M[1], e) + l.at[1], dot(M[2], e) + l.at[2]]; });
  var nn = Q.map(function () { return [0, 0, 0]; }); for (i = 0; i < B.I.length; i += 3) { var a = B.I[i], b = B.I[i + 1], c = B.I[i + 2], f = cross(sub(Q[b], Q[a]), sub(Q[c], Q[a])); nn[a] = add(nn[a], f); nn[b] = add(nn[b], f); nn[c] = add(nn[c], f); }
  Q.forEach(function (q, j) { var n = unit(nn[j]); P.push(q[0], q[1], q[2]); N.push(n[0], n[1], n[2]); }); return makeMesh('lesion', P, N, B.I);
}
function sacMesh(a, c, rv, d) {                                                     // saccular aneurysm: neck flaring out of the vessel wall into a dome, with an optional daughter sac
  var RR = (a.size || 6) / 2, rn = (a.neck || Math.max(2, a.size * .45)) / 2, u0 = rv * .35, uc = rv * .85 + Math.sqrt(Math.max(RR * RR - rn * rn, 0)) + .25, uT = uc + RR, NU = 64, NV = 56, P = [], N = [], I = [], i, j;
  var e1 = unit(cross(d, Math.abs(d[2]) < .9 ? [0, 0, 1] : [1, 0, 0])), e2 = cross(d, e1), lob = a.lobes == null ? .5 : a.lobes, G = [];
  for (i = 0; i <= NU; i++) { var q = i / NU, u = u0 + (uT - u0) * (1 - Math.pow(1 - q, 1.6)), dome = Math.sqrt(Math.max(RR * RR - (u - uc) * (u - uc), 0)), neck = u < uc ? rn * (1 + .45 * Math.exp(-(u - rv * .8) / .5)) : 0; if (neck > rn * 1.8) neck = rn * 1.8; var r = Math.max(dome, neck);
    if (Math.abs(dome - neck) < .5 && u < uc) r += .06 * (1 - Math.abs(dome - neck) / .5);
    var row = []; for (j = 0; j < NV; j++) { var th = 2 * Math.PI * j / NV, h = u > rv ? 1 + lob * .10 * (Math.sin(2 * th + 1.1 + u * .5) + .5 * Math.sin(3 * th + u)) * clamp((u - rv) / RR, 0, 1) * (i < NU ? 1 : 0) : 1, uu = u; if (a.bleb !== false) { var bx = Math.exp(-(Math.pow((th - 2.2) / .55, 2) + Math.pow((u - uc - RR * .45) / (RR * .32), 2))); h += .28 * bx; uu += .22 * RR * bx; }
      row.push(add(add(add(c, d, uu), e1, Math.cos(th) * r * h), e2, Math.sin(th) * r * h)); } G.push(row); }
  for (i = 0; i <= NU; i++) for (j = 0; j < NV; j++) { var A = G[Math.min(i + 1, NU)][j], B = G[Math.max(i - 1, 0)][j], C1 = G[i][(j + 1) % NV], C2 = G[i][(j + NV - 1) % NV], n = i === NU ? d : unit(cross(sub(C1, C2), sub(A, B))), v = sub(G[i][j], add(c, d, uc)); if (i > 4 && dot(n, v) < 0) n = [-n[0], -n[1], -n[2]]; P.push(G[i][j][0], G[i][j][1], G[i][j][2]); N.push(n[0], n[1], n[2]); }
  for (i = 0; i < NU; i++) for (j = 0; j < NV; j++) { var x = i * NV + j, y = i * NV + (j + 1) % NV; I.push(x, y, x + NV, y, y + NV, x + NV); }
  var out = makeMesh('sac', P, N, I); out.lab = { part: new Uint8Array(P.length / 3) }; for (i = 0; i < P.length; i += 3) if (dot(sub([P[i], P[i + 1], P[i + 2]], c), d) < rv * 1.04) out.lab.part[i / 3] = 1; return out;
}

/* plain closed tubes along the centre lines. The joined surface has an opening where a neighbouring segment is hidden; the tube inside closes it */
function coreMesh(m) {
  if (m.core) return m.core; var P = [], N = [], X = [], T = [], G = [], I = [];
  m.segs.forEach(function (g, gi) {
    var L = g.line, n = L.length / 4, i, k, c = [], d = 0, prev = null; if (n < 2) return; var K = L[3] > 1 ? 26 : 14, rings = [];
    for (i = 0; i < n; i++) c.push([L[i * 4], L[i * 4 + 1], L[i * 4 + 2]]);
    for (i = 0; i < n; i++) { var t = unit(sub(c[Math.min(i + 1, n - 1)], c[Math.max(i - 1, 0)])), e = prev || (Math.abs(t[2]) < .9 ? [0, 0, 1] : [1, 0, 0]), u = unit(sub(e, [t[0] * dot(e, t), t[1] * dot(e, t), t[2] * dot(e, t)])), r = L[i * 4 + 3] * .985; prev = u; if (i) d += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1], c[i][2] - c[i - 1][2]); var q = { c: c[i], t: t, u: u, v: cross(t, u), r: r, s: d };
      if (i === 0) for (k = 5; k > 0; k--) rings.push([q, -Math.sin(k * Math.PI / 10), Math.cos(k * Math.PI / 10)]); rings.push([q, 0, 1]); if (i === n - 1) for (k = 1; k <= 5; k++) rings.push([q, Math.sin(k * Math.PI / 10), Math.cos(k * Math.PI / 10)]); }
    var b0 = P.length / 3; rings.forEach(function (w, j) { var q = w[0]; for (k = 0; k < K; k++) { var a = 2 * Math.PI * k / K, ca = Math.cos(a) * w[2], sa = Math.sin(a) * w[2], nx = [0, 1, 2].map(function (z) { return q.u[z] * ca + q.v[z] * sa + q.t[z] * w[1]; }); P.push(q.c[0] + nx[0] * q.r, q.c[1] + nx[1] * q.r, q.c[2] + nx[2] * q.r); N.push(nx[0], nx[1], nx[2]); X.push(q.c[0], q.c[1], q.c[2]); T.push(q.s / (g.len || 1)); G.push(gi); if (j) { var x = b0 + (j - 1) * K, y = (k + 1) % K; I.push(x + k, x + y, x + K + k, x + y, x + K + y, x + K + k); } } });
  });
  var o = makeMesh('core', P, N, I), q = o.q, z = P.length / 3, h; o.ax = new Uint16Array(z * 3); o.t = new Uint16Array(z); o.seg = new Uint8Array(z); o.segh = new Uint8Array(z); o.segs = m.segs;
  for (h = 0; h < z * 3; h++) o.ax[h] = clamp(Math.round((X[h] - q.min[h % 3]) / q.size[h % 3] * 65535), 0, 65535); for (h = 0; h < z; h++) { o.t[h] = clamp(Math.round(T[h] * 65535), 0, 65535); o.seg[h] = G[h] & 255; o.segh[h] = G[h] >> 8; } return m.core = o;
}

/* ==================== 8. plates: slices of scans on the cut plane ==================== */
/* the patients' own heads -> this head (affine from the centres of 90 labelled structures; work/3d/py/70_reg.py). Slices of their scans use it by themselves; "space":"rpd" lets a figure take points in that patient's scan coordinates */
var REG = API.reg = {
  cvst: [0.9728, -0.019, -0.033, -2.7083, 0.0228, 0.996, -0.1095, -9.3345, 0.0032, 0.0411, 1.1341, 40.9551],
  hsv: [0.9787, -0.0024, -0.0192, -2.4394, 0.048, 1.0486, -0.0497, -7.5127, 0.0071, 0.0147, 1.0759, 41.0007],
  mg: [0.8313, 0.0105, -0.0258, -1.8351, 0.0773, 1.0262, -0.0731, -7.8852, 0.0176, -0.0301, 1.069, 41.5428],
  nmdar: [0.9838, 0.0012, -0.0129, -1.8389, 0.0716, 0.9883, -0.1362, -8.4221, -0.0239, 0.0033, 1.0604, 40.3464],
  park: [0.8012, -0.0223, -0.0182, -2.5538, 0.035, 1.0122, 0.0432, -8.318, 0.0152, -0.1104, 1.0171, 42.6215],
  rpd: [0.8166, -0.0203, -0.0355, -2.4117, 0.0689, 1.0096, -0.0213, -7.9085, 0.0008, 0.0086, 1.0407, 41.569],
  status: [0.9623, 0.0012, -0.0064, -2.333, 0.0403, 1.0522, -0.1466, -5.8732, -0.0215, 0.074, 1.1479, 42.9146],
  vertigo: [0.8763, -0.0126, -0.0119, -2.5027, 0.0461, 0.9464, -0.078, -8.5878, -0.0042, 0.0115, 0.9825, 41.2525]
};
function toModel(space, p) { var r = REG[space]; return r && Array.isArray(p) && p.length === 3 ? [0, 1, 2].map(function (i) { return r[i * 4] * p[0] + r[i * 4 + 1] * p[1] + r[i * 4 + 2] * p[2] + r[i * 4 + 3]; }) : p; }
function volumeOf(key) {                                                            // the scan viewer's store when it is on the page, a small loader otherwise
  if (W.ConsultViewer && W.ConsultViewer.load) return W.ConsultViewer.load(key);
  var st = volumeOf.s = volumeOf.s || {}; if (st[key]) return st[key]; var i = key.indexOf('/'), pk = key.slice(0, i), f = (pk === 'shared' ? 'shared/vols/' : 'cases/' + pk + '/vols/') + key.slice(i + 1), got = null, parts = {};
  var pv = W.__vol, pp = W.__volpart; W.__vol = function (k, d) { if (k === key) got = d; else if (pv) pv(k, d); }; W.__volpart = function (k, l, p, s) { if (k === key) parts[l + '.' + p] = s; else if (pp) pp(k, l, p, s); };
  function script(rel) { return new Promise(function (ok, no) { var s = D.createElement('script'); s.src = API.base + rel; s.onload = function () { s.remove(); ok(); }; s.onerror = function () { s.remove(); no(new Error('missing ' + rel)); }; D.head.appendChild(s); }); }
  return st[key] = script(f + '.js').then(function () { var c = Promise.resolve(); for (var p = 1; p <= (got.files || 0); p++) (function (p) { c = c.then(function () { return script(f + '.p' + p + '.js'); }); })(p); return c; }).then(function () {
    var L = got.layers[0], s = L.parts.map(function (x, k) { return x != null ? x : parts['0.' + k]; }).join(''); return new Response(new Blob([bytes(s)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then(function (b) { var A = got.affine, k = (L.hi - L.lo) / 255; return { N: got.dims, st: [1, got.dims[0], got.dims[0] * got.dims[1]], A: A, data: new Uint8Array(b), a: k, b: L.lo, win: got.win, lo: L.lo, hi: L.hi, cmap: got.cmap }; });
  });
}
function invAff(A) { var a = A[0], b = A[1], c = A[2], P = b[1] * c[2] - b[2] * c[1], Q = b[2] * c[0] - b[0] * c[2], Z = b[0] * c[1] - b[1] * c[0], t = a[0] * P + a[1] * Q + a[2] * Z; var M = [[P / t, (a[2] * c[1] - a[1] * c[2]) / t, (a[1] * b[2] - a[2] * b[1]) / t], [Q / t, (a[0] * c[2] - a[2] * c[0]) / t, (a[2] * b[0] - a[0] * b[2]) / t], [Z / t, (a[1] * c[0] - a[0] * c[1]) / t, (a[0] * b[1] - a[1] * b[0]) / t]]; return M.map(function (r) { return [r[0], r[1], r[2], -(r[0] * a[3] + r[1] * b[3] + r[2] * c[3])]; }); }
function mulAff(A, B) { return [0, 1, 2].map(function (i) { return [0, 1, 2, 3].map(function (j) { return A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j] + (j === 3 ? A[i][3] : 0); }); }); }
var PLANE = { ax: { n: 2, keep: 'sup' }, cor: { n: 1, keep: 'post' }, sag: { n: 0, keep: 'left' } }, KEEP = { sup: [0, 0, 1], inf: [0, 0, -1], ant: [0, 1, 0], post: [0, -1, 0], right: [1, 0, 0], left: [-1, 0, 0] };
var BOX = { min: [-85, -131, -62], max: [80, 80, 126] };
function plateRect(pl, at, lo, hi) {                                                // corner, across, down: patient's right on the left, front up (axial) or top up
  if (pl === 'ax') return { o: [hi[0], hi[1], at], u: [lo[0] - hi[0], 0, 0], v: [0, lo[1] - hi[1], 0], w: hi[0] - lo[0], h: hi[1] - lo[1] };
  if (pl === 'cor') return { o: [hi[0], at, hi[2]], u: [lo[0] - hi[0], 0, 0], v: [0, 0, lo[2] - hi[2]], w: hi[0] - lo[0], h: hi[2] - lo[2] };
  return { o: [at, hi[1], hi[2]], u: [0, lo[1] - hi[1], 0], v: [0, 0, lo[2] - hi[2]], w: hi[1] - lo[1], h: hi[2] - lo[2] };
}
var PLATES = {};
function plate(sl, cb) {
  var key = JSON.stringify([sl.vol, sl.img, sl.plane, sl.at, sl.win, sl.cmap, sl.reg, sl.mask]); if (PLATES[key]) { if (PLATES[key].ready) cb(PLATES[key]); else PLATES[key].wait.push(cb); return; }
  var p = PLATES[key] = { ready: false, wait: [cb] }; function done(o) { Object.assign(p, o, { ready: true }); p.wait.forEach(function (f) { f(p); }); p.wait = []; }
  if (sl.img) { var q = sl.img.split(':'); need(q[0], function (m) { var d = m.plates[q[1]], a = new Image(), b = new Image(), n = 0; function go() { if (++n < 2) return; var c = D.createElement('canvas'); c.width = a.width; c.height = a.height; var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(a, 0, 0); var A = x.getImageData(0, 0, c.width, c.height); x.clearRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); var B = x.getImageData(0, 0, c.width, c.height); for (var i = 0; i < A.data.length; i += 4) A.data[i + 3] = B.data[i]; done({ rect: plateRect(d.plane || 'ax', d.at, d.lo, d.hi), px: new Uint8Array(A.data.buffer), W: c.width, H: c.height, at: d.at, plane: d.plane || 'ax' }); } a.onload = b.onload = go; a.src = d.src; b.src = d.mask; }); return; }
  volumeOf(sl.vol).then(function (V) { need('hull', function (H) {
    if (!sl.reg) sl = Object.assign({}, sl, { reg: REG[sl.vol.split('/')[0]] }); var reg = sl.reg && sl.reg.length >= 12 ? [sl.reg.slice(0, 4), sl.reg.slice(4, 8), sl.reg.slice(8, 12)] : null, A = reg ? mulAff(reg, V.A) : V.A, I = invAff(A), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], i, j, k;
    for (i = 0; i < 8; i++) { var c = [(i & 1) * (V.N[0] - 1), (i >> 1 & 1) * (V.N[1] - 1), (i >> 2) * (V.N[2] - 1)]; for (k = 0; k < 3; k++) { var w = A[k][0] * c[0] + A[k][1] * c[1] + A[k][2] * c[2] + A[k][3]; lo[k] = Math.min(lo[k], w); hi[k] = Math.max(hi[k], w); } }
    lo = lo.map(function (v, a) { return Math.max(v, BOX.min[a] - 15); }); hi = hi.map(function (v, a) { return Math.min(v, BOX.max[a] + 15); });
    var r = plateRect(sl.plane || 'ax', sl.at, lo, hi), mm = Math.max(.2, Math.max(r.w, r.h) / 1100), w2 = Math.round(r.w / mm), h2 = Math.round(r.h / mm), px = new Uint8Array(w2 * h2 * 4), win = sl.win || V.win || [(V.lo + V.hi) / 2, V.hi - V.lo], l = win[0] - win[1] / 2, g = 255 / win[1], N = V.N, d = V.data, sx = V.st[0], sy = V.st[1], sz = V.st[2], hv = H.vol, HN = hv.dims, cm = sl.cmap || V.cmap, ramp = null;
    if (cm && W.ConsultViewer && W.ConsultViewer.ramp) ramp = W.ConsultViewer.ramp(cm).map(function (s) { var m = /(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(s); return m ? [+m[1], +m[2], +m[3]] : hex(s).map(function (v) { return v * 255; }); });
    function cr(a, b, c, e, t) { return b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - e + t * (3 * (b - c) + e - a))); }
    var du = r.u.map(function (v) { return v / w2; }), dv = r.v.map(function (v) { return v / h2; });
    for (j = 0; j < h2; j++) for (i = 0; i < w2; i++) {
      var X = r.o[0] + du[0] * (i + .5) + dv[0] * (j + .5), Y = r.o[1] + du[1] * (i + .5) + dv[1] * (j + .5), Z = r.o[2] + du[2] * (i + .5) + dv[2] * (j + .5), x = I[0][0] * X + I[0][1] * Y + I[0][2] * Z + I[0][3], y = I[1][0] * X + I[1][1] * Y + I[1][2] * Z + I[1][3], z = I[2][0] * X + I[2][1] * Y + I[2][2] * Z + I[2][3], q = (j * w2 + i) * 4, v = null;
      if (x >= 0 && y >= 0 && z >= 0 && x <= N[0] - 1 && y <= N[1] - 1 && z <= N[2] - 1) {
        var x0 = Math.min(x | 0, N[0] - 2), y0 = Math.min(y | 0, N[1] - 2), z0 = Math.min(z | 0, N[2] - 2), fx = x - x0, fy = y - y0, fz = z - z0, e = [0, 0], zk;
        for (zk = 0; zk < 2; zk++) { var o = x0 * sx + y0 * sy + (z0 + zk) * sz, rr = [0, 0, 0, 0], b; for (b = -1; b < 3; b++) { var yy = y0 + b < 0 ? 0 : y0 + b >= N[1] ? N[1] - 1 - y0 : b, oo = y0 + b < 0 ? o - y0 * sy : o + yy * sy, xm = x0 > 0 ? -sx : 0, xp = x0 + 2 < N[0] ? 2 * sx : sx; rr[b + 1] = cr(d[oo + xm], d[oo], d[oo + sx], d[oo + xp], fx); } e[zk] = cr(rr[0], rr[1], rr[2], rr[3], fy); }
        v = (e[0] * (1 - fz) + e[1] * fz) * V.a + V.b;
      }
      var gr = v == null ? 0 : clamp((v - l) * g, 0, 255); if (ramp) { var cc = ramp[Math.round(gr)] || [0, 0, 0]; px[q] = cc[0]; px[q + 1] = cc[1]; px[q + 2] = cc[2]; } else px[q] = px[q + 1] = px[q + 2] = gr;
      if (sl.mask === false) { px[q + 3] = 255; continue; }
      var hx = (X - hv.o[0]) / hv.sp, hy = (Y - hv.o[1]) / hv.sp, hz = (Z - hv.o[2]) / hv.sp, hm = 0; if (hx >= 0 && hy >= 0 && hz >= 0 && hx < HN[0] - 1 && hy < HN[1] - 1 && hz < HN[2] - 1) { var a0 = hx | 0, b0 = hy | 0, c0 = hz | 0, p1 = hx - a0, p2 = hy - b0, p3 = hz - c0, B0 = a0 + HN[0] * (b0 + HN[1] * c0), B1 = B0 + HN[0], B2 = B0 + HN[0] * HN[1], B3 = B2 + HN[0], dd = hv.data; hm = ((dd[B0] * (1 - p1) + dd[B0 + 1] * p1) * (1 - p2) + (dd[B1] * (1 - p1) + dd[B1 + 1] * p1) * p2) * (1 - p3) + ((dd[B2] * (1 - p1) + dd[B2 + 1] * p1) * (1 - p2) + (dd[B3] * (1 - p1) + dd[B3 + 1] * p1) * p2) * p3; } px[q + 3] = hm;
    }
    done({ rect: r, px: px, W: w2, H: h2, at: sl.at, plane: sl.plane || 'ax' });
  }); }).catch(function (e) { delete PLATES[key]; if (W.console) console.warn('brain3d: slice not available: ' + sl.vol + ' (' + e.message + ')'); });
}
function plateTex(p) { if (p.tex && p.r === R) return p.tex; var gl = R.gl; p.tex = tex2(gl.RGBA8, p.W, p.H, gl.RGBA, gl.UNSIGNED_BYTE, p.px); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); p.r = R; return p.tex; }
/* ==================== 9. states: base options plus the first n steps -> what is on screen (a pure function of n) ==================== */
function copy(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
function merge(s, p) {
  for (var k in p) { var v = copy(p[k]);
    if (k === 'steps' || k === 'preset') continue;
    if (k.charAt(0) === '+') { k = k.slice(1); s[k] = arr(s[k]).concat(arr(v)); }
    else if (k === 'camera') s.camera = Object.assign({}, s.camera, v);
    else if (k === 'show' && v && !Array.isArray(v) && typeof v === 'object') { s.show = arr(s.show); for (var m in v) s.show.push(Object.assign({ m: m }, v[m] === false ? { a: 0 } : v[m] === true ? { a: 1 } : typeof v[m] === 'number' ? { a: v[m] } : typeof v[m] === 'string' ? { color: v[m] } : v[m])); }
    else if (k === 'slice' && v && s.slice && !v.vol && !v.img) s.slice = Object.assign({}, s.slice, v);
    else s[k] = v; }
  return s;
}
function inSpace(s) {                                                               // points given in a patient's scan coordinates -> model coordinates
  var S = s.space; if (!S || !REG[S]) return s; s = Object.assign({}, s); function m(o) { return o && Array.isArray(o.at) ? Object.assign({}, o, { at: toModel(S, o.at) }) : o; }
  ['lesions', 'labels', 'push'].forEach(function (k) { if (s[k]) s[k] = arr(s[k]).map(m); }); if (s.spread) s.spread = m(s.spread); if (s.camera) s.camera = m(s.camera);
  if (s.slice && typeof s.slice.at === 'number') { var k = { ax: 2, cor: 1, sag: 0 }[s.slice.plane || 'ax'], p = [0, -20, 15]; p[k] = s.slice.at; s.slice = Object.assign({}, s.slice, { at: toModel(S, p)[k] }); if (s.slice.ring) s.slice.ring = m(s.slice.ring); }
  return s;
}
function resolve(s) {
  s = inSpace(s);
  var r = { raw: s, models: {}, labels: arr(s.labels), lesions: [], cam: null, slice: s.slice || null, push: arr(s.push).slice(0, 4), spread: s.spread || null, vessel: arr(s.vessel), paint: arr(s.paint), colorBy: s.colorBy || s['color by'] || null, spin: s.spin === true ? 8.5 : +s.spin || 0, focus: s.focus || null, rl: s.rl !== false };
  arr(s.show == null ? 'brain' : s.show).forEach(function (it) { it = typeof it === 'string' ? { m: it } : it; var ids = expand(it.m || it.model || ''); if (!ids.length && W.console) console.warn('brain3d: unknown model "' + it.m + '"'); ids.forEach(function (id) { r.models[id] = Object.assign(r.models[id] || {}, it, { m: id }); if (it.a == null && it.opacity != null) r.models[id].a = it.opacity; }); });
  var nv = arr(s.nerves); if (nv.length) { var o = r.models.nerves = Object.assign({ m: 'nerves', only: [] }, r.models.nerves); o.only = nv.map(function (n) { return typeof n === 'string' ? n : n.n; }); o.tint = {}; nv.forEach(function (n) { if (n.color) o.tint[n.n] = n.color; }); }
  r.vessel.forEach(function (v) { var id = v.clot && !v.occlude ? 'veins' : 'arteries'; if (!r.models[id] && !(id === 'arteries' && r.models.veins && v.color)) r.models[id] = { m: id }; });
  for (var id in r.models) { var m = r.models[id], d = MODEL[id]; m.glass = m.glass != null ? +m.glass : d.brain && s.glass != null ? +s.glass : d.glass || 0; m.a = m.a == null ? 1 : +m.a; }
  arr(s.lesions).forEach(function (l, i) { l = Object.assign({}, l); if (!l.id) l.id = 'lesion' + (i + 1);
    if (l.mesh) { l.kind = 'mesh'; r.lesions.push(l); return; }
    if (l.region) { var ids = expand(l.region); if (ids.length && !(l.surface)) ids.forEach(function (q) { r.models[q] = Object.assign({ a: 1, glass: 0 }, r.models[q], { m: q, color: l.color || 'crimson' }); }); if (!ids.length || l.surface || /insula/.test(l.region)) r.paint.push({ r: l.region, color: l.color || 'crimson', a: l.a || .92 }); return; }
    l.kind = 'ball'; r.lesions.push(l); });
  r.vessel.forEach(function (v, i) { if (v.aneurysm) r.lesions.push(Object.assign({ id: 'aneurysm' }, v, { kind: 'sac', color: v.coiled ? 'g3' : v.color || 'crimson' })); });
  var c = Object.assign({ az: -35, el: 12, zoom: 1, pan: [0, 0] }, s.camera); if (typeof c.pan === 'number') c.pan = [c.pan, 0]; c.span = c.span || SPAN / (c.zoom || 1); r.cam = c;
  if (r.slice && !r.slice.keep) { var a = ((c.az % 360) + 540) % 360 - 180, pl = r.slice.plane || 'ax'; r.slice = Object.assign({}, r.slice, { keep: pl === 'ax' ? (c.el >= 0 ? 'inf' : 'sup') : pl === 'cor' ? (Math.abs(a) <= 90 ? 'post' : 'ant') : a >= 0 ? 'left' : 'right' }); }
  return r;
}
var PRESET = {}, INO_PV = { id: 'pv', text: 'Periventricular: next to the ventricles', at: 'lbody', side: 'right' }, INO_JC = { id: 'jc', text: 'Juxtacortical: touching the cortex', at: 'jc_rpar', side: 'left' }, INO_ML = { id: 'mlf', text: 'Right MLF, dorsal pons', at: 'mlf', side: 'left' };
function inoL(reg, only) { return [{ mesh: 'ino_lesions', reg: reg, only: only }]; }
PRESET.cover = { alt: 'Three-dimensional model of the patient\'s brain surface, turning slowly', show: ['brain'], camera: { az: -35, el: 12 }, spin: true, steps: [] };
PRESET.dis = { alt: 'Three-dimensional glass brain of the patient showing where her lesions are: next to the ventricles, touching the cortex, in the brainstem, and in the spinal cord below this view', show: ['brain'], camera: { az: -35, el: 12 }, spin: true, steps: [
  { glass: 1, show: { ventricles: { a: .82 } }, spin: false, camera: { az: 28, el: 13, span: 226, pan: [-.085, .01] }, lesions: inoL(['pv']), labels: [INO_PV] },
  { camera: { span: 236, pan: [0, .01] }, lesions: inoL(['pv', 'jc']), labels: [INO_PV, INO_JC] },
  { camera: { az: 150, el: -14, span: 214, pan: [-.07, 0] }, show: { brainstem: { glass: .72 } }, lesions: inoL(['pv', 'jc', 'it']), focus: 'mlf', dim: true, labels: [{ id: 'it', text: 'Infratentorial: right pons, at the MLF', at: 'mlf', side: 'right' }] },
  { camera: { az: 28, el: 11, span: 214, pan: [-.05, 0] }, dim: false, focus: null, lesions: inoL(['pv', 'jc', 'it', 'dw', 'cord']), spin: true, labels: [{ id: 'sc', text: 'Spinal cord: C3-C4 and T6, below this view', at: 'cord', side: 'right' }] }] };
PRESET.pons = { alt: 'Three-dimensional glass brain of the patient, cut at the level of the pons to show the lesion in the right medial longitudinal fasciculus on the axial MRI slice', show: ['brain'], camera: { az: -35, el: 12 }, steps: [
  { glass: 1, show: { brainstem: { glass: .72 } }, camera: { az: 125, el: -20, span: 214, pan: [.07, 0] }, lesions: inoL(null, ['mlf']), focus: 'mlf', labels: [INO_ML] },
  { camera: { az: 20, el: -50, span: 214, pan: [.03, .02] }, focus: null, slice: { img: 'ino:flair', plane: 'ax', at: 10.035, ring: { at: 'mlf', r: 6.2 } } },
  { camera: { az: 0, el: -90, fit: 'slice', pan: [0, 0] }, show: { brain: { a: 0 } }, lesions: [], slice: { full: 1 }, labels: [Object.assign({}, INO_ML, { theme: 'light', corner: [.035, .955] })] }] };
API.presets = PRESET;

/* ==================== 10. one figure ==================== */
var LIVE = [], BLANK = null, MAXDT = 1400;
function Tween(a) { this.v = Float32Array.from(a); this.a = Float32Array.from(a); this.b = Float32Array.from(a); this.t = 0; this.d = 0; }
Tween.prototype = {
  go: function (to, now, dur, delay) { this.a.set(this.v); this.b.set(to); if (dur <= 0) { this.v.set(to); this.d = 0; } else { this.t = now + (delay || 0); this.d = dur; } },
  step: function (now, lin) { if (!this.d) return false; var u = clamp((now - this.t) / this.d, 0, 1), e = lin ? u : ease(u), i, n = this.v.length; for (i = 0; i < n; i++) this.v[i] = this.a[i] + (this.b[i] - this.a[i]) * e; if (u >= 1) { this.v.set(this.b); this.d = 0; } return true; },
  jump: function (i, x) { this.v[i] = this.a[i] = this.b[i] = x; }
};
function css() {
  if (D.getElementById('b3-style')) return; var s = D.createElement('style'); s.id = 'b3-style';
  s.textContent = ['.b3-root{position:relative;width:100%;aspect-ratio:700/620;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);-webkit-user-select:none;user-select:none}',
    '.b3-cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab;outline:none}', '.b3-cv.b3-drag{cursor:grabbing}', '.b3-still{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}',
    '.b3-ov{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}', '.b3-ov text{font-family:Arial,Helvetica,sans-serif}', '.b3-lab{transition:opacity .35s ease}', '.b3-lab text{fill:var(--nv-ink,#1A1A1A);paint-order:stroke;stroke:var(--nv-cream,#F5F2EB);stroke-width:.26em;stroke-linejoin:round}',
    '.b3-lab path{stroke:var(--nv-muted,#525C68);stroke-width:1.5;fill:none;stroke-linecap:round;stroke-linejoin:round}', '.b3-lab.b3-light text{fill:#F5F2EB;stroke:none}', '.b3-lab.b3-light path{stroke:#F5F2EB}', '.b3-rl{font-weight:700}',
    '.s-navy .b3-lab text{fill:#F5F2EB;stroke:var(--nv-navy,#0F2B4C)}.s-navy .b3-lab path{stroke:#B9C3CE}', '.b3-dot{fill:var(--nv-crimson,#B81D24);stroke:var(--nv-crimson-d,#961720);stroke-width:1.5}',
    '.b3-ctl{position:absolute;left:0;bottom:0;display:flex;gap:.28em;align-items:center}', '.b3-btn{font:inherit;font-size:.91em;line-height:1;min-width:1.7em;height:1.7em;padding:0 .35em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:var(--nv-cream,#F5F2EB);color:var(--nv-navy,#0F2B4C);cursor:pointer}',
    '.b3-btn:hover{border-color:var(--nv-navy,#0F2B4C)}', '.b3-btn:focus-visible{outline:2.5px solid var(--nv-blue,#0072B2);outline-offset:2px}', '.b3-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}',
    '.b3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'].join('\n'); D.head.appendChild(s);
}
function mount(el) {
  css(); var opts = {}; try { if (el.dataset.opts) opts = JSON.parse(el.dataset.opts); } catch (e) { if (W.console) console.error('brain3d: data-opts is not valid JSON', e); }
  var pre = PRESET[opts.preset], base = merge(merge({}, pre || {}), opts), list = opts.steps ? arr(opts.steps) : pre ? arr(pre.steps) : [], steps = list.length;
  var reduce = opts.reduce === true || !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var states = []; for (var i = 0, acc = base; i <= steps; i++) { if (i) acc = merge(copy(acc), list[i - 1]); states.push(resolve(copy(acc))); }
  var root = D.createElement('div'); root.className = 'b3-root'; if (opts.aspect) root.style.aspectRatio = String(opts.aspect);
  var canvas = D.createElement('canvas'); canvas.className = 'b3-cv'; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', (opts.alt || base.alt || 'Three-dimensional anatomical model of the brain') + '. Drag to turn, double-click to reset the view.');
  var ov = svg('svg', { 'class': 'b3-ov', 'aria-hidden': 'true' }), gDots = svg('g', {}, ov), gLab = svg('g', {}, ov), gRL = svg('g', {}, ov), tRL = ['R', 'L'].map(function (t) { var e = svg('text', { 'class': 'b3-rl', 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 }, gRL); e.textContent = t; return e; }); var tSide = svg('text', { 'text-anchor': 'end', 'dominant-baseline': 'central', opacity: 0 }, gRL);
  var sr = D.createElement('div'); sr.className = 'b3-sr'; sr.setAttribute('aria-live', 'polite'); el.appendChild(root); root.appendChild(canvas); root.appendChild(ov); root.appendChild(sr);
  var ctx = null, fallback = false, dead = false, Wc = 0, Hc = 0, em = 22, dpr = 1, hostK = 1, cur = 0, st = states[0], now0 = performance.now();
  var MOD = {}, LES = {}, cam = { ex: [0, 0, 0], eu: [0, 0, 0], a: [0, 0, 0], s: 1, px: 0, py: 0, C: [0, 0, 0] };
  var c0 = st.cam, camT = new Tween([c0.az, c0.el, c0.span, c0.pan[0], c0.pan[1], CTR[0], CTR[1], CTR[2]]), pushT = new Tween(new Float32Array(32)), cutT = new Tween([0, 0, 0, 0, 0]), sprT = new Tween([0, 6, 0]), cut = null, plateNow = null, spr = null, ringP = null;
  var need_ = true, nAcc = 0, moving = true, spinHold = 0, drag = null, raf = 0, last = 0, focusT = -1e9, focusId = null, qMove = 1.6, slow = 0, lastRect = -1, lastChk = 0, onScreen = true, visible = true;

  /* ---------- models of this figure ---------- */
  function styleOf(s) { var r = role(s.color || MODEL[s.m].color), z = s.scale == null ? [1, 1, 1] : vecOf(s.scale); return [s.a, s.glass].concat(r.lit, r.shd, r.ink, z, [s.inflate || 0, s.morph || 0]); }
  function lutOf(o, s, r) {                                                         // paint table of one model in state r
    var m = o.mesh, T = new Float32Array(LUTN), any = false; if (!m) return null;
    function put(row, names, color, a, soft, tint) { var t = m.tab[row]; if (!t) return; var ri = ROWS.indexOf(row), c = role(color).mid; if (soft) c = c.map(function (x) { return x + (1 - x) * .24; }); t.forEach(function (n, i) { if (i && names[n]) { var k = (ri * 256 + i) * 4; T[k] = c[0]; T[k + 1] = c[1]; T[k + 2] = c[2]; T[k + 3] = a; k += 6144; T[k] = tint ? 0 : 1; T[k + 3] = 1; any = true; } }); }
    var cb = r.colorBy; if (typeof cb === 'string') cb = { by: cb };
    if (cb && (MODEL[o.id].brain || (cb.by === 'territory' && m.tab.ter && !s.color)) && (!cb.models || arr(cb.models).some(function (n) { return expand(n).indexOf(o.id) >= 0; }))) {
      var by = cb.by, tbl = by === 'lobe' ? LOBES : by === 'territory' ? TERR : null, a = cb.a == null ? .82 : cb.a, only = cb.only ? regionSet(cb.only) : null;
      if (tbl) for (var g in tbl) { var set = regionSet(g); if (only) for (var n in set) if (!only[n]) delete set[n]; put(by === 'lobe' ? 'gyr' : 'ter', set, (cb.colors && cb.colors[g]) || tbl[g], a, true, true); }
      else { var row = { gyrus: 'gyr', watershed: 'ws', venous: 'ven', part: 'part', area: 'sub', lobule: 'gyr' }[by] || by, pal = ['sky', 'slate', 'blue', 'lav', 'g3', 'navy', 'g2']; (m.tab[row] || []).forEach(function (n, i) { if (!i || !n || (only && !only[n])) return; var q = {}; q[n] = 1; var b = n.replace(/_[lr]$/, ''); put(row, q, (cb.colors && (cb.colors[n] || cb.colors[b])) || pal[i % 7], a, true, true); }); }
    }
    r.paint.forEach(function (p) { var q = regionSet(p.r); ROWS.forEach(function (w) { put(w, q, p.color || 'crimson', p.a == null ? .9 : p.a, false, !!p.glass); }); });
    var sh = segShade(r); for (var w in sh) sh[w].forEach(function (x) { put(w, regionSet(x.r), x.color, x.a, false, true); });
    return any ? T : null;
  }
  function segNames(m, list, one) {                                                      // segment or group names, with or without side -> segment ids
    var G = m.extra.groups || {}, out = {}; arr(list).forEach(function (n) { var sided = /_[lr]$/.test(n), hit = false; function put(x) { if (m.byId[x]) { out[x] = 1; hit = true; } } [n].concat(sided ? [] : [n + '_l', n + '_r']).forEach(function (k) { if (one && m.byId[k]) { put(k); return; } put(k); arr(G[k]).forEach(put); }); if (!hit && W.console) console.warn('brain3d: no vessel or nerve named "' + n + '"'); }); return Object.keys(out);
  }
  function segShade(r) {                                                            // territories shaded by an occlusion or a sinus clot
    var out = { ter: [], ven: [] }; r.vessel.forEach(function (v) { var open = v.open === true ? 1 : +v.open || 0, isV = !!v.clot && !v.occlude, id = isV ? 'veins' : 'arteries', m = MESH[id]; if ((!v.occlude && !isV) || v.shade === false || !m || !m.byId || open >= 1) return;
      var sd = v.shade && typeof v.shade === 'object' && !Array.isArray(v.shade) ? v.shade : { r: Array.isArray(v.shade) ? v.shade : null, color: typeof v.shade === 'string' ? v.shade : 'pale' }, names = sd.r || [].concat.apply([], segNames(m, v.occlude || v.clot, !!v.occlude).map(function (n) { return m.byId[n].terr || []; }));
      out[isV ? 'ven' : 'ter'].push({ r: names, color: sd.color || 'pale', a: (sd.a == null ? .92 : sd.a) * (1 - open) }); }); return out;
  }
  function segOf(o, s, r) {                                                         // five rows of four numbers per vessel segment, see the vertex shader
    var m = o.mesh, n = m.segs.length, T = new Float32Array(20 * n), vis = s.only && s.only.length ? segNames(m, s.only) : null, hid = s.hide ? segNames(m, s.hide) : [];
    function shown(g) { return !((vis && vis.indexOf(g.id) < 0) || hid.indexOf(g.id) >= 0); }
    function set(i, row, v) { for (var k = 0; k < v.length; k++) if (v[k] != null) T[(row * n + i) * 4 + k] = v[k]; }
    m.segs.forEach(function (g, i) { set(i, 0, [1e4, 0, 0, 0]); set(i, 1, [0, 0, 0, 1]); set(i, 2, [0, 1, 0, 0]); set(i, 4, [shown(g) ? 1 : 0, g.len, 0, 0]); }); o.core = false;
    if (vis || hid.length) m.segs.forEach(function (g, i) { if (!shown(g)) return; var P = g.parent && m.byId[g.parent]; if ((P && !shown(P)) || g.kids.some(function (k) { return !shown(k); }) || endsOf(m, g).some(function (k) { return !shown(k); })) { set(i, 4, [null, null, 1]); o.core = true; } });
    function tint(ids, c, a) { var q = role(c).mid; ids.forEach(function (x) { set(m.byId[x].i, 3, [q[0], q[1], q[2], a == null ? 1 : a]); }); }
    for (var t in s.tint || {}) tint(segNames(m, t), s.tint[t]);
    r.vessel.forEach(function (v) {
      if (v.occlude) segNames(m, v.occlude, 1).forEach(function (id) { var g = m.byId[id], L = g.len, open = v.open === true ? 1 : +v.open || 0, at = v.at == null ? .35 : v.at, h = (v.clot == null ? 8 : +v.clot || 0) / 2, a0 = Math.max(at * L - h, -1), a1 = Math.min(at * L + h, L + 2), spare = segNames(m, v.spare || []), fr = open ? 40 + 420 * open : 0;
        set(g.i, 0, [a1, 0, 1, fr]); if (h) set(g.i, 1, [a0, a1, open >= 1 ? 0 : 1 - open * .5]);
        (function walk(p, off, first) { p.kids.forEach(function (k) { if (spare.indexOf(k.id) >= 0) return; var o1 = (k.at || 0) * p.len; if (first) { if (o1 < a0 - .5) return; o1 = Math.max(0, o1 - a1); } set(k.i, 0, [0, off + o1, 1, fr]); walk(k, off + o1, false); }); })(g, 0, true); });
      if (v.clot && !v.occlude) { var ids = segNames(m, v.clot), cong = {}, op = v.open === true ? 1 : +v.open || 0; ids.forEach(function (id) { var g = m.byId[id], L = g.len; set(g.i, 1, [(v.from || 0) * L - 2, (v.to == null ? 1 : v.to) * L + 2, 1 - op, v.swell || 1.12]); (function up(p) { p.kids.forEach(function (k) { if (ids.indexOf(k.id) < 0) cong[k.id] = 1; up(k); }); })(g); });
        if (v.congest !== false && op < 1) { var q = Object.keys(cong); q.forEach(function (x) { set(m.byId[x].i, 1, [null, null, null, 1 + .35 * (1 - op)]); }); tint(q, v.congestColor || 'navy', .8 * (1 - op)); } }
      if (v.narrow) segNames(m, v.narrow, 1).forEach(function (id) { var g = m.byId[id], f = v.from || 0, t1 = v.to == null ? 1 : v.to; set(g.i, 2, [(f + t1) / 2 * g.len, Math.max((t1 - f) / 2 * g.len * 1.25, 1), v.by == null ? .55 : v.by, v.beads ? 2 * Math.PI / (v.beads === true ? 5 : v.beads) : 0]); });
      if (v.dilate) segNames(m, v.dilate, 1).forEach(function (id) { set(m.byId[id].i, 1, [null, null, null, v.by || 1.3]); });
      if (v.seg && v.color) tint(segNames(m, v.seg), v.color, v.a);
    });
    return T;
  }
  function model(id) {
    var o = MOD[id]; if (o) return o; var d = MODEL[id]; o = MOD[id] = { id: id, d: d, mesh: null, sty: new Tween(new Float32Array(16)), lut: null, seg: null, front: null, lutTex: null, segTex: null };
    o.sty.jump(11, 1); o.sty.jump(12, 1); o.sty.jump(13, 1);
    need(d.file, function (m) { if (dead) return; o.mesh = m; o.range = d.part ? partRange(m, d.part) : [0, m.idx.length]; o.rangeL = m.lod ? (d.part ? partRange(m, d.part, 1) : [0, m.lod.length]) : null; if (d.part && !o.range && W.console) console.warn('brain3d: part missing: ' + id); o.cen = d.part && m.cen[d.part] ? m.cen[d.part] : m.cen.all || null; fresh(id); for (var x in MOD) if (x !== id) fresh(x, true); labelsDirty(); wake(); });
    return o;
  }
  function fresh(id, soft) {                                                        // a model has just arrived: give it the look of the current state
    var o = MOD[id], s = st.models[id]; if (!o || !o.mesh) return; var t = performance.now();
    if (!soft && s) { var a = styleOf(s); o.sty.v.set(a); o.sty.a.set(a); o.sty.b.set(a); if (!reduce && last && t - now0 > 900) { o.sty.v[0] = o.sty.a[0] = 0; o.sty.t = t; o.sty.d = 350; } }
    paintTo(o, s, st, 0, t); if (!soft && st.spread) spreadTo(st, 0, t);
  }
  function paintTo(o, s, r, dur, t) {
    if (!o.mesh) return; var L = s ? lutOf(o, s, r) : null, i;
    if (L || o.lut) { if (!o.lut) o.lut = new Tween(new Float32Array(LUTN)); L = L || new Float32Array(LUTN); var v = o.lut.v; o.patch = false; for (i = 6144; i < LUTN; i += 4) if ((L[i] > .5 && L[i + 3] > .5) || (v[i] > .5 && v[i - 6144 + 3] > .01)) { o.patch = true; break; } for (i = 0; i < LUTN; i += 4) { if (v[i + 3] < .004) { v[i] = L[i]; v[i + 1] = L[i + 1]; v[i + 2] = L[i + 2]; } if (L[i + 3] < .004) { L[i] = v[i]; L[i + 1] = v[i + 1]; L[i + 2] = v[i + 2]; } } o.lut.go(L, t, dur); o.lutNew = true; }
    if (o.mesh.segs && o.mesh.ax && s) { var S = segOf(o, s, r), n = o.mesh.segs.length, F = new Float32Array(n), k; if (!o.seg) { o.seg = new Tween(S); o.front = new Tween(new Float32Array(n)); for (k = 0; k < n; k++) o.front.jump(k, S[k * 4 + 3]); }
      var V_ = o.seg.v; for (k = 0; k < n; k++) { var p = k * 4, p1 = (n + k) * 4, p2 = (2 * n + k) * 4, p3 = (3 * n + k) * 4; F[k] = S[p + 3];
        if (F[k] < o.front.v[k] - 1) { o.front.jump(k, F[k]); V_[p + 2] = 0; }                                    // flow stops: the whole tree behind the clot fades at once
        if (V_[p + 2] < .01) { V_[p] = S[p]; V_[p + 1] = S[p + 1]; if (S[p + 2] > 0) o.front.jump(k, F[k]); } if (S[p + 2] < .01) { S[p] = V_[p]; S[p + 1] = V_[p + 1]; F[k] = o.front.v[k]; }
        if (V_[p1 + 2] < .01) { V_[p1] = S[p1]; V_[p1 + 1] = S[p1 + 1]; } if (S[p1 + 2] < .01) { S[p1] = V_[p1]; S[p1 + 1] = V_[p1 + 1]; }
        if (V_[p2 + 2] < .01) { V_[p2] = S[p2]; V_[p2 + 1] = S[p2 + 1]; V_[p2 + 3] = S[p2 + 3]; } if (S[p2 + 2] < .01) { S[p2] = V_[p2]; S[p2 + 1] = V_[p2 + 1]; S[p2 + 3] = V_[p2 + 3]; }
        if (V_[p3 + 3] < .01) { V_[p3] = S[p3]; V_[p3 + 1] = S[p3 + 1]; V_[p3 + 2] = S[p3 + 2]; } if (S[p3 + 3] < .01) { S[p3] = V_[p3]; S[p3 + 1] = V_[p3 + 1]; S[p3 + 2] = V_[p3 + 2]; } }
      o.seg.go(S, t, dur ? 700 : 0); o.front.go(F, t, dur ? 2200 : 0, dur ? 250 : 0); o.segNew = true; }
  }

  /* ---------- lesions and aneurysms ---------- */
  function lesionKey(l) { return l.kind + '|' + (l.kind === 'mesh' ? '' : l.id + '|') + JSON.stringify([l.at, l.r, l.rot, l.rough, l.aneurysm, l.size, l.neck, l.dir, l.lobes, l.bleb, l.p]); }
  function buildLesion(l, done) {
    if (l.kind === 'ball') { var go = function (p) { l.at = p; done([{ id: l.id, mesh: lesionMesh(l), at: p }]); }; if (Array.isArray(l.at)) go(l.at); else anchorLater(l.at, go); return; }
    if (l.kind === 'sac') { need('arteries', function (m) { var id = segNames(m, l.aneurysm, 1)[0]; if (!id) { console.warn('brain3d: no vessel ' + l.aneurysm); return; } var g = m.byId[id], q = segPoint(g, l.at == null ? .03 : l.at), d = direction(l.dir || 'posterior lateral', id.slice(-1)); d = unit(add(d, q.d, -.55 * dot(d, q.d))); var dome = add(q.p, d, q.r * .85 + l.size * .55); done([{ id: l.id, mesh: sacMesh(l, q.p, q.r, d), at: dome, grow: q.p, tip: add(q.p, d, q.r * .85 + l.size) }]); }); return; }
    need(MODEL[l.mesh] ? MODEL[l.mesh].file : l.mesh, function (m) { done(m.parts.map(function (p) { return { id: p.id, mesh: m, range: [p.first, p.count], at: p.at, reg: p.reg }; })); });
  }
  function lesionsTo(r, dur, t) {
    var want = {}; r.lesions.forEach(function (l) { want[lesionKey(l)] = l; });
    for (var k in want) (function (k, l) {
      if (LES[k]) { LES[k].def = l; return; } var g = LES[k] = { def: l, items: null }; buildLesion(l, function (it) { if (dead) return; g.items = it.map(function (x) { x.t = new Tween([0, 0]); return x; }); lesTarget(g, cur === r.n ? st : null, dur, performance.now()); labelsDirty(); wake(); });
    })(k, want[k]);
    for (k in LES) { if (!want[k]) LES[k].def = null; if (LES[k].items) lesTarget(LES[k], r, dur, t); }
  }
  function lesTarget(g, r, dur, t) {
    g.items.forEach(function (x) { var l = g.def, on = l ? 1 : 0; if (l && l.kind === 'mesh') { if (l.only) on = l.only.indexOf(x.id) >= 0 ? 1 : 0; else if (l.reg) on = l.reg.indexOf(x.reg) >= 0 ? 1 : 0; }
      x.def = l || x.def; var f = r && r.focus, dim = f && r.raw.dim && f !== x.id ? 1 : 0; x.t.go([on * (l && l.a != null ? l.a : 1), dim], t, dur ? 500 : 0); });
  }
  function eachLesion(f) { for (var k in LES) if (LES[k].items) LES[k].items.forEach(function (x) { f(x); }); }

  /* ---------- anchors: lesion id, vessel or nerve segment ("mca_m1_l@0.4"), region, territory, model, or [x, y, z] ---------- */
  var SEEN = {};
  function anchor(ref) {
    if (Array.isArray(ref)) return ref; if (!ref) return null; var m = /^([^@]+)(?:@([\d.]+))?$/.exec(ref), n = m ? m[1] : ref, t = m && m[2] ? +m[2] : null, hit = null;
    eachLesion(function (x) { if (x.id === n) { hit = x.tip && t === 1 ? x.tip : x.at; SEEN[n] = x.at; } }); if (hit) return hit;
    if (SEEN[n]) return SEEN[n]; if (MESH.ino) MESH.ino.parts.forEach(function (p) { if (p.id === n && p.at) hit = p.at; }); if (hit) return hit;
    states.some(function (q) { return q.lesions.some(function (l) { if (l.id === n && l.kind === 'ball' && Array.isArray(l.at)) hit = l.at; return !!hit; }); }); if (hit) return hit;
    ['arteries', 'veins', 'nerves'].some(function (f) { var q = MESH[f]; if (q && q.byId && MOD[f]) { var s = q.byId[n] || q.byId[n + '_r'] && !q.byId[n + '_l'] && q.byId[n + '_r']; if (s) { hit = segPoint(s, t).p; return true; } } return false; }); if (hit) return hit;
    var ids = expand(n); if (ids.length && MOD[ids[0]] && MOD[ids[0]].mesh) { var o = MOD[ids[0]]; if (o.cen) return o.cen; }
    var set = regionSet(n); for (var id in MOD) if (MOD[id].d.brain && MOD[id].mesh && MOD[id].sty.b[0] > .01) { hit = regionCentre(MOD[id].mesh, set); if (hit) return hit; }
    if (ids.length) model(ids[0]); return null;
  }
  var later = [];
  function anchorLater(ref, go) { var p = anchor(ref); if (p) { go(p); return; } later.push({ ref: ref, go: go }); }
  function labelsDirty() { later = later.filter(function (l) { var p = anchor(l.ref); if (p) l.go(p); return !p; }); need_ = true; }

  /* ---------- apply state n ---------- */
  function apply(n, instant) {
    cur = n; st = states[n]; st.n = n; var t = performance.now(), dur = instant || reduce ? 0 : 500, id, r = st, c = r.cam;
    for (id in r.models) model(id);
    for (id in MOD) { var o = MOD[id], s = r.models[id]; if (s) { var a = styleOf(s); if (o.sty.v[0] < .004) { var z = o.sty.v[0]; o.sty.v.set(a); o.sty.v[0] = z; } o.sty.go(a, t, dur ? 650 : 0); paintTo(o, s, r, dur, t); } else { var b = Float32Array.from(o.sty.b); b[0] = 0; o.sty.go(b, t, dur); } }
    lesionsTo(r, dur, t);
    /* camera: the short way round; a big swing gets a little more time */
    var tgt = camTarget(r), az0 = camT.v[0], daz = ((tgt[0] - az0) % 360 + 540) % 360 - 180; tgt[0] = az0 + daz; var cd = dur ? 900 + 500 * clamp((Math.abs(daz) - 60) / 120, 0, 1) : 0; if (instant) tgt[0] = c.az; camT.go(tgt, t, cd);
    /* mass effect */
    var P = new Float32Array(32); r.push.forEach(function (p, i) { var q = anchor(p.at) || CTR, d = p.dir ? direction(p.dir, q[0] < -2.6 ? 'l' : 'r') : [0, 0, 0]; P.set([q[0], q[1], q[2], p.r || 25, d[0], d[1], d[2], p.mm || 4], i * 8); });
    for (var i = 0; i < 4; i++) { var k = i * 8, j; if (pushT.v[k + 7] < .02) for (j = 0; j < 7; j++) pushT.v[k + j] = P[k + j]; if (P[k + 7] < .02) for (j = 0; j < 7; j++) P[k + j] = pushT.v[k + j]; } pushT.go(P, t, dur ? 1400 : 0);
    sliceTo(r, dur, t, cd); spreadTo(r, dur, t);
    var f = r.focus; if (f && f !== focusId) focusT = t + (dur ? 450 : -1e9); if (!f) focusT = -1e9; focusId = f; spinHold = t + (r.spin ? cd + 300 : 0);
    setLabels(r.labels); for (var q = 0; q < btns.length; q++) btns[q].setAttribute('aria-pressed', q === n ? 'true' : 'false'); if (fallback) stillStep(); wake();
  }
  function camTarget(r) { var c = r.cam, C = c.at ? anchor(c.at) : null, span = c.span; if (c.at && !C) anchorLater(c.at, function () { if (st === r) { var t = camTarget(r); t[0] = camT.b[0]; camT.go(t, performance.now(), reduce ? 0 : 600); wake(); } }); C = C || CTR; if (c.fit === 'slice' && plateNow) { var q = plateNow.rect; C = [q.o[0] + (q.u[0] + q.v[0]) / 2, q.o[1] + (q.u[1] + q.v[1]) / 2, q.o[2] + (q.u[2] + q.v[2]) / 2]; span = Math.max(q.h, q.w / (Wc && Hc ? Wc / Hc : ASPECT)); if (c.zoom) span /= c.zoom; } return [c.az, c.el, span, c.pan[0], c.pan[1], C[0], C[1], C[2]]; }
  function far(n) { return Math.min(n[0] > 0 ? BOX.min[0] : n[0] < 0 ? -BOX.max[0] : 0, 0) * Math.abs(n[0]) + (n[1] > 0 ? BOX.min[1] : n[1] < 0 ? -BOX.max[1] : 0) + (n[2] > 0 ? BOX.min[2] : n[2] < 0 ? -BOX.max[2] : 0); }
  function sliceTo(r, dur, t, cd) {                                                 // cutT: on, position along the normal, plate opacity, full slice, ring
    var s = r.slice, v = cutT.v; if (!s) { if (cut) cutT.go([0, far(cut.n), 0, 0, 0], t, dur ? 700 : 0); return; }
    var pl = s.plane || 'ax', nn = KEEP[s.keep || PLANE[pl].keep], at = s.at || 0, d = nn[0] * at + nn[1] * at + nn[2] * at, same = cut && cut.n.join() === nn.join(); if (!same || v[0] < .01) { cutT.jump(0, 0); cutT.jump(1, far(nn)); cutT.jump(2, 0); } cut = { n: nn, s: s };
    var show = s.vol || s.img; if (show) plate(s, function (p) { if (dead || st.slice !== s && !(st.slice && st.slice.vol === s.vol && st.slice.img === s.img && st.slice.at === s.at)) return; plateNow = p; ringP = s.ring ? { at: anchor(s.ring.at), r: s.ring.r || 6 } : null; if (st.cam.fit === 'slice') { var q = camTarget(st); q[0] = camT.b[0]; camT.go(q, camT.t || performance.now(), camT.d || 0); if (!camT.d) camT.v.set(camT.b); } wake(); });
    cutT.go([1, d, show ? (s.a == null ? 1 : s.a) : 0, s.full ? 1 : 0, s.ring ? 1 : 0], t, dur ? Math.max(cd, 900) : 0);
  }
  function spreadTo(r, dur, t) {
    var s = r.spread; if (!s) { sprT.go([sprT.v[0], sprT.v[1], 0], t, dur); return; } var from = s.at; anchorLater(from, function (p) { if (st !== r) return; spr = { p: p, color: s.color || 'crimson', models: s.models ? [].concat.apply([], arr(s.models).map(expand)) : [p[0] < -2.6 ? 'hemi_l' : 'hemi_r'] }; if (sprT.v[2] < .01) sprT.v[0] = 0; sprT.go([s.r == null ? 25 : s.r, s.core || 7, 1], performance.now(), dur ? s.ms || 2600 : 0); wake(); });
  }

  /* ---------- camera ---------- */
  function updateCam() { var v = camT.v, az = v[0] * D2R, e = v[1] * D2R, ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(e), se = Math.sin(e); cam.a = [sa * ce, ca * ce, se]; cam.ex = [-ca, sa, 0]; cam.eu = [-se * sa, -se * ca, ce]; cam.s = Hc / v[2]; cam.px = v[3] * Wc; cam.py = v[4] * Hc; cam.C = [v[5], v[6], v[7]]; }
  function proj(p) { var d = sub(p, cam.C); return [Wc / 2 + dot(d, cam.ex) * cam.s + cam.px, Hc / 2 - (dot(d, cam.eu) * cam.s + cam.py), dot(d, cam.a)]; }
  var ZR = 460;                                                                     // depth range in mm
  function mvp(jx, jy) { var x = cam.ex, u = cam.eu, a = cam.a, C = cam.C, kx = 2 * cam.s / Wc, ky = 2 * cam.s / Hc, kz = 2 / ZR; return new Float32Array([x[0] * kx, u[0] * ky, -a[0] * kz, 0, x[1] * kx, u[1] * ky, -a[1] * kz, 0, x[2] * kx, u[2] * ky, -a[2] * kz, 0, -dot(C, x) * kx + cam.px * 2 / Wc + jx, -dot(C, u) * ky + cam.py * 2 / Hc + jy, dot(C, a) * kz, 1]); }

  /* ---------- drawing ---------- */
  var LIGHT = unit([-.46, .56, .69]), M_ = null, NV = null, LW = 2;
  function c3(l, c) { if (l !== undefined) R.gl.uniform3f(l, c[0], c[1], c[2]); }
  function upLut(o) { var gl = R.gl; if (!o.lut) return BLANK; if (!o.lutTex || o.lutR !== R) { o.lutTex = tex2(gl.RGBA8, 256, 12, gl.RGBA, gl.UNSIGNED_BYTE, null); o.lutR = R; o.lutNew = true; } if (o.lutNew) { var u = new Uint8Array(LUTN), v = o.lut.v; for (var i = 0; i < LUTN; i++) u[i] = clamp(Math.round(v[i] * 255), 0, 255); gl.bindTexture(gl.TEXTURE_2D, o.lutTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 12, gl.RGBA, gl.UNSIGNED_BYTE, u); o.lutNew = false; } return o.lutTex; }
  function neckLut(c) { var k = c.map(function (v) { return Math.round(v * 255); }), gl = R.gl; if (R.neck && R.neck.k === k.join()) return R.neck.t; if (R.neck) gl.deleteTexture(R.neck.t); var u = new Uint8Array(LUTN), i = (4 * 256 + 1) * 4; u.set([k[0], k[1], k[2], 255], i); R.neck = { k: k.join(), t: tex2(gl.RGBA8, 256, 12, gl.RGBA, gl.UNSIGNED_BYTE, u) }; return R.neck.t; }
  function upSeg(o) { var gl = R.gl, n = o.mesh.segs.length; if (!o.segTex || o.segR !== R) { o.segTex = tex2(gl.RGBA32F, n, 5, gl.RGBA, gl.FLOAT, null); o.segR = R; o.segNew = true; } if (o.segNew) { var v = Float32Array.from(o.seg.v); for (var i = 0; i < n; i++) v[i * 4 + 3] = o.front.v[i]; gl.bindTexture(gl.TEXTURE_2D, o.segTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, n, 5, gl.RGBA, gl.FLOAT, v); o.segNew = false; } return o.segTex; }
  function drawItem(it, patch, lod) {
    var gl = R.gl, m = it.mesh, g = gpu(m), tube = !!m.ax, clip = cutT.v[0] > .001 && cut && !it.uncut, sp = it.o && spr && sprT.v[2] > .004 && spr.models.indexOf(it.o.id) >= 0, key = 'g' + (tube ? 'T' : '') + (clip ? 'C' : '') + (sp ? 'S' : ''), defs = []; if (tube) defs.push('TUBE'); if (clip) defs.push('CLIP'); if (sp) defs.push('SPREAD');
    var pr = program(key, VS, FS, defs), u = pr.u, q = m.q, s = it.s, d = it.d, i; gl.useProgram(pr.p); gl.bindVertexArray(g.vao);
    gl.uniformMatrix4fv(u.uMVP, false, M_); gl.uniformMatrix3fv(u.uNV, false, NV); gl.uniform3f(u.uQMin, q.min[0], q.min[1], q.min[2]); gl.uniform3f(u.uQSize, q.size[0], q.size[1], q.size[2]); c3(u.uL, LIGHT); c3(u.uCen, it.cen || CTR); gl.uniform3f(u.uScl, s[11], s[12], s[13]); gl.uniform1f(u.uInfl, s[14]); gl.uniform1f(u.uMorph, s[15]);
    gl.uniform3f(u.uLit, s[2], s[3], s[4]); gl.uniform3f(u.uShd, s[5], s[6], s[7]); gl.uniform3f(u.uInk, s[8], s[9], s[10]); gl.uniform2f(u.uGA, patch ? 0 : it.glass, it.alpha); gl.uniform4f(u.uGp, d.gp[0], d.gp[1], d.gp[2], d.gp[3]); gl.uniform3f(u.uK, d.k[0], d.k[1], d.k[2]); gl.uniform2f(u.uIE, it.num / 255, d.edge); gl.uniform1f(u.uPatch, patch ? 1 : 0); gl.uniform1f(u.uCoil, it.coil ? 1 : 0);
    var pv = new Float32Array(16), pa = new Float32Array(16); for (i = 0; i < 4; i++) { pv.set(pushT.v.subarray(i * 8, i * 8 + 4), i * 4); pa.set(pushT.v.subarray(i * 8 + 4, i * 8 + 8), i * 4); } gl.uniform4fv(u.uPush, pv); gl.uniform4fv(u.uPushA, pa);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, it.o ? upLut(it.o) : it.neck ? neckLut(it.neck) : BLANK); gl.uniform1i(u.uLut, 0);
    if (tube) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, upSeg(it.o)); gl.uniform1i(u.uSeg, 1); gl.uniform1f(u.uCore, it.core ? 1 : 0); var gr = role('g2'), cr = role('crimson'); c3(u.uGLit, gr.lit); c3(u.uGShd, gr.shd); c3(u.uCLit, cr.lit); c3(u.uCShd, cr.shd); }
    if (clip) { gl.uniform4f(u.uClip, cut.n[0], cut.n[1], cut.n[2], cutT.v[1]); gl.uniform1f(u.uCap, 0); }
    if (sp) { gl.uniform4f(u.uSpr, sprT.v[0], sprT.v[1], sprT.v[2], 0); c3(u.uSprC, role(spr.color).mid); geoBuf(m, spr.p, g); }
    var E = it.paint ? ELL : null; gl.uniform1i(u.uElN, E ? E.n : 0); if (E && E.n) { gl.uniformMatrix4fv(u.uElM, false, E.m); gl.uniform4fv(u.uElC, E.c); }
    var L = lod && it.rangeL, cnt = (L || it.range)[1], off = (L ? m.idx.length + it.rangeL[0] : it.range[0]) * 4; gl.drawElements(gl.TRIANGLES, cnt, gl.UNSIGNED_INT, off);
    var pl = clip && cut.s && (cut.s.vol || cut.s.img); if (clip && !patch && !(tube && m.name === 'nerves') && (!pl || (it.glass < .02 && cutT.v[2] < .985))) {
      gl.uniform1f(u.uCap, 1); gl.enable(gl.STENCIL_TEST); gl.colorMask(false, false, false, false); gl.depthMask(false); gl.depthFunc(gl.ALWAYS); gl.stencilFunc(gl.ALWAYS, 0, 255); gl.stencilOpSeparate(gl.FRONT, gl.KEEP, gl.KEEP, gl.DECR_WRAP); gl.stencilOpSeparate(gl.BACK, gl.KEEP, gl.KEEP, gl.INCR_WRAP); gl.drawElements(gl.TRIANGLES, cnt, gl.UNSIGNED_INT, off);
      gl.colorMask(true, true, true, true); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.stencilFunc(gl.NOTEQUAL, 0, 255); gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO); var pc = program('cap', VS_CAP, FS_CAP), w = pc.u, n = cut.n, e1 = Math.abs(n[2]) > .5 ? [160, 0, 0] : [0, 0, 160], e2 = Math.abs(n[0]) > .5 || Math.abs(n[2]) > .5 ? [0, 160, 0] : [160, 0, 0], o0 = [n[0] ? n[0] * cutT.v[1] : CTR[0], n[1] ? n[1] * cutT.v[1] : CTR[1], n[2] ? n[2] * cutT.v[1] : CTR[2]];
      gl.useProgram(pc.p); gl.bindVertexArray(R.empty); gl.uniformMatrix4fv(w.uMVP, false, M_); c3(w.uO, o0); c3(w.uU, e1); c3(w.uV, e2); gl.uniform1f(w.uBias, (100 - (d.order || 5)) * 2.4e-5); gl.uniform4f(w.uC, mix(s[2], s[5], .1), mix(s[3], s[6], .1), mix(s[4], s[7], .1), mix(1, .62, it.glass) * it.alpha); gl.uniform2f(w.uIE, it.num / 255, d.edge); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.STENCIL_TEST);
    } gl.bindVertexArray(null);
  }
  function geoBuf(m, p, g) { var gl = R.gl, k = p.map(function (v) { return v.toFixed(1); }).join(); gl.bindBuffer(gl.ARRAY_BUFFER, g.geo || (g.geo = gl.createBuffer())); if (g.geoKey !== k) { gl.bufferData(gl.ARRAY_BUFFER, geodesic(m, p), gl.STATIC_DRAW); g.geoKey = k; } gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, 1, gl.FLOAT, false, 0, 0); }
  var ELL = { n: 0, m: new Float32Array(96), c: new Float32Array(24) };
  function items(now) {                                                             // everything visible now, split into solid things and see-through layers
    var solid = [], layers = {}, num = 1, id; ELL.n = 0; R.ink.fill(0);
    function ink(n, c, a) { R.ink[n * 4] = c[0] * 255; R.ink[n * 4 + 1] = c[1] * 255; R.ink[n * 4 + 2] = c[2] * 255; R.ink[n * 4 + 3] = a * 255; }
    eachLesion(function (x) {
      var a = x.t.v[0]; if (a < .004 || !x.def) return; var c = role(x.def.color || 'crimson'), p = role('pale'), dm = x.t.v[1] * .8, pulse = 0, sc = .6 + .4 * a, k; if (focusId === x.id && !reduce) { var u = (now - focusT) / 700; if (u > 0 && u < 2) { pulse = Math.pow(Math.sin(Math.PI * u), 2); need_ = true; } else if (u <= 0) need_ = true; }
      sc *= 1 + .32 * pulse; if (x.grow) sc = Math.max(.02, a) * (1 + .08 * pulse); var s = [1, 0]; [c.lit, c.shd, c.ink].forEach(function (v, i) { var w = [p.lit, p.shd, p.lit.map(function (y) { return y * .8; })][i]; for (k = 0; k < 3; k++) s.push(mix(v[k], w[k], dm)); }); s.push(sc, sc, sc, 0, 0);
      if (x.def.kind === 'ball' && x.def.paint !== false && ELL.n < 6) { var r = vecOf(x.def.r || 6), Mr = rotM(x.def.rot), e = ELL.n++, f = 1.02 * sc; for (k = 0; k < 3; k++) { for (var i = 0; i < 3; i++) ELL.m[e * 16 + i * 4 + k] = Mr[i][k] / (r[k] * f); ELL.m[e * 16 + 12 + k] = -(Mr[0][k] * x.at[0] + Mr[1][k] * x.at[1] + Mr[2][k] * x.at[2]) / (r[k] * f); } ELL.m[e * 16 + 3] = ELL.m[e * 16 + 7] = ELL.m[e * 16 + 11] = 0; ELL.m[e * 16 + 15] = 1; ELL.c.set([].concat(c.mid, [Math.min(1, a * 1.2) * .9]), e * 4); }
      var it = { mesh: x.mesh, range: x.range || [0, x.mesh.idx.length], s: s, d: { gp: [.13, .82, 2.4, .3], k: [.2, .25, .45], edge: .4 }, glass: 0, alpha: Math.min(1, a * 1.4), num: num, cen: x.grow || x.at, coil: x.def.coiled, uncut: x.def.kind === 'sac', neck: x.def.kind === 'sac' && MOD.arteries ? [0, 1, 2].map(function (q) { return mix(MOD.arteries.sty.v[2 + q], MOD.arteries.sty.v[5 + q], .35); }) : null };
      ink(num++, [s[8], s[9], s[10]], 1); if (x.def.glass) { it.glass = x.def.glass; (layers['12:les'] = layers['12:les'] || { o: 12, it: [] }).it.push(it); } else solid.push(it);
    });
    for (id in MOD) {
      var o = MOD[id], v = o.sty.v; if (!o.mesh || !o.range || v[0] < .004) continue; var d = o.d, unc = st.slice && st.slice.uncut && [].concat.apply([], arr(st.slice.uncut).map(expand)).indexOf(id) >= 0;
      var it2 = { o: o, mesh: o.mesh, range: o.range, rangeL: o.rangeL, s: v, d: d, glass: v[1], alpha: v[0], num: num, cen: o.cen, uncut: unc, paint: d.brain }; ink(num++, [v[8], v[9], v[10]], d.ink * (d.order < 60 ? 1 : v[0]));
      var co = o.core && o.mesh.ax ? Object.assign({}, it2, { mesh: coreMesh(o.mesh), rangeL: null, core: 1 }) : null; if (co) co.range = [0, co.mesh.idx.length];
      if (v[1] < .02 && v[0] > .985) { solid.push(it2); if (co) solid.push(co); }
      else { var key = v[1] < .02 ? '58:fade' : d.brain && id.indexOf('hemi') === 0 ? d.order + ':h' + Math.round(v[1] * 20) + '_' + Math.round(v[0] * 20) : d.order + ':' + d.file, L = layers[key] = layers[key] || { o: v[1] < .02 ? 54 : d.order, it: [], z: -1e9 }; L.it.push(it2); if (co) L.it.push(co); if (o.cen) L.z = Math.max(L.z, dot(o.cen, cam.a));
        if (v[1] >= .02 && ((o.lut && o.patch) || (spr && sprT.v[2] > .01 && spr.models.indexOf(id) >= 0))) solid.push(Object.assign({ patch: true }, it2)); }
    }
    return { solid: solid, layers: Object.keys(layers).map(function (k) { return layers[k]; }).sort(function (a, b) { return a.o - b.o || a.z - b.z; }) };
  }
  function clearT(fb, w, h) { var gl = R.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, fb.fb); gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h); gl.disable(gl.BLEND); gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); if (fb.tex.length > 2) { gl.clearBufferfv(gl.COLOR, 1, [0, 0, 0, 0]); gl.depthMask(true); gl.stencilMask(255); gl.clearBufferfi(gl.DEPTH_STENCIL, 0, 1, 0); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); } else gl.disable(gl.DEPTH_TEST); }
  function comp(src, layer, w, h, line) {
    var gl = R.gl, pr = program('comp', VS_Q, FS_COMP), u = pr.u; gl.bindFramebuffer(gl.FRAMEBUFFER, R.S.fb); gl.viewport(0, 0, w, h); gl.scissor(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(pr.p); gl.bindVertexArray(R.empty);
    [src.tex[0], src.tex[1], src.tex[2], R.O.tex[2], R.inkT].forEach(function (t, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1i(u.uC, 0); gl.uniform1i(u.uX, 1); gl.uniform1i(u.uD, 2); gl.uniform1i(u.uOD, 3); gl.uniform1i(u.uInkT, 4);
    gl.uniform2i(u.uSz, w, h); gl.uniform1f(u.uZ, ZR); gl.uniform1f(u.uR, Math.max(line, 1)); gl.uniform1f(u.uThin, Math.max(line * 1.15, 1)); gl.uniform1f(u.uLayer, layer ? 1 : 0); gl.uniform1f(u.uInkA, 1); gl.uniform1f(u.uInkI, layer ? layer.inner || .62 : .92); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
  }
  function scene(w, h, jx, jy, now, lod) {
    var gl = R.gl; if (!BLANK || BLANK.r !== R) { BLANK = tex2(gl.RGBA8, 256, 12, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(LUTN)); BLANK.r = R; }
    M_ = mvp(jx * 2 / w, jy * 2 / h); NV = new Float32Array([cam.ex[0], cam.eu[0], cam.a[0], cam.ex[1], cam.eu[1], cam.a[1], cam.ex[2], cam.eu[2], cam.a[2]]);
    var I = items(now), line = LW * (h / Hc) / 2, i; gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, R.inkT);
    var plateOn = plateNow && cut && (cut.s.vol || cut.s.img) && cutT.v[2] > .01, pn = 254; if (plateOn) { var sk = role('grey').ink; R.ink.set([sk[0] * 255, sk[1] * 255, sk[2] * 255, 255], pn * 4); }
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, R.ink);
    clearT(R.O, w, h); I.solid.forEach(function (it) { drawItem(it, it.patch, lod); });
    if (plateOn && cutT.v[2] > .985) drawPlate(pn, 1);
    clearT(R.S, w, h); comp(R.O, 0, w, h, line);
    if (plateOn && cutT.v[2] <= .985) { clearT(R.G, w, h); drawPlate(pn, cutT.v[2]); comp(R.G, {}, w, h, line); }
    I.layers.forEach(function (L) { clearT(R.G, w, h); L.it.forEach(function (it) { drawItem(it, false, lod); }); comp(R.G, L, w, h, line); });
  }
  function drawPlate(num, a) {
    var gl = R.gl, p = plateNow, pr = program('plate', VS_PLATE, FS_PLATE), u = pr.u, q = p.rect, k = cut.n, off = cutT.v[1] - (k[0] + k[1] + k[2]) * p.at; gl.useProgram(pr.p); gl.bindVertexArray(R.empty); gl.uniformMatrix4fv(u.uMVP, false, M_); c3(u.uO, add(q.o, k, off)); c3(u.uU, q.u); c3(u.uV, q.v); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, plateTex(p)); gl.uniform1i(u.uTex, 0);
    gl.uniform1f(u.uFull, cutT.v[3]); gl.uniform1f(u.uAlpha, a); c3(u.uInk, role('grey').ink); c3(u.uCrim, role('crimson').mid); gl.uniform2f(u.uIE, num / 255, .3); gl.uniform2f(u.uMm, q.w, q.h);
    if (ringP && ringP.at) { var d = sub(ringP.at, q.o); gl.uniform4f(u.uRing, dot(d, q.u) / (q.w * q.w), dot(d, q.v) / (q.h * q.h), ringP.r, 0); gl.uniform2f(u.uRw, 2.4 / cam.s, cutT.v[4]); } else gl.uniform2f(u.uRw, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  }
  function halton(i, b) { var f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
  var SAMPLES = opts.samples || 16;
  function present(tex, w, h) {
    var gl = R.gl, pr = program('copy', VS_Q, FS_COPY); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.scissor(0, 0, w, h); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(pr.p); gl.bindVertexArray(R.empty); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(pr.u.uC, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
    ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.imageSmoothingEnabled = w !== canvas.width; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(R.cv, 0, R.cv.height - h, w, h, 0, 0, canvas.width, canvas.height);
  }
  function draw(now, move) {
    var cw = canvas.width, ch = canvas.height; if (!renderer()) { lost(); return; }
    if (move) { var q = Math.min(qMove, 2400 / Math.max(cw, ch)), w = Math.max(2, Math.round(cw * q)), h = Math.max(2, Math.round(ch * q)); targets(w, h); scene(w, h, 0, 0, now, slow > 3); present(R.S.tex[0], w, h); nAcc = 0; return; }
    targets(cw, ch); var gl = R.gl, n = nAcc, jx = halton(n + 1, 2) - .5, jy = halton(n + 1, 3) - .5; scene(cw, ch, jx, jy, now, false);
    gl.bindFramebuffer(gl.FRAMEBUFFER, accum.fb); gl.viewport(0, 0, cw, ch); gl.scissor(0, 0, cw, ch); var pr = program('copy', VS_Q, FS_COPY); gl.useProgram(pr.p); gl.bindVertexArray(R.empty); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.S.tex[0]); gl.uniform1i(pr.u.uC, 0); gl.disable(gl.DEPTH_TEST);
    if (n) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, 1 / (n + 1)); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } else gl.disable(gl.BLEND); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); nAcc = n + 1; present(accum.tex, cw, ch);
  }
  var accum = null;
  function ownAccum() {                                                             // each figure keeps its own sum of samples, so two figures on one page do not disturb each other
    if (!renderer()) return false; var gl = R.gl; if (accum && accum.r === R && accum.w === canvas.width && accum.h === canvas.height) return true; if (accum && accum.r === R) { gl.deleteTexture(accum.tex); gl.deleteFramebuffer(accum.fb); }
    var t = R.half ? tex2(gl.RGBA16F, canvas.width, canvas.height, gl.RGBA, gl.HALF_FLOAT, null) : tex2(gl.RGBA8, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, null), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); accum = { r: R, tex: t, fb: fb, w: canvas.width, h: canvas.height }; nAcc = 0; return true;
  }

  /* ---------- labels: SVG over the picture, hairline leaders that follow the camera ---------- */
  var labels = {}, meas = D.createElement('canvas').getContext('2d'), sil = null;
  function textW(s, b) { meas.font = (b ? 'bold ' : '') + em + 'px Arial, Helvetica, sans-serif'; return meas.measureText(s).width; }
  function wrap(d) {
    var out = [], text = d.text, ci = text.indexOf(': '), rest = text, maxW = (d.width || 8.6) * em; if (ci > 0) { out.push({ t: text.slice(0, ci), b: true }); rest = text.slice(ci + 2); }
    rest.split('\n').forEach(function (part) { var line = ''; part.split(/,\s+/).map(function (p, i, a) { return p + (i < a.length - 1 ? ',' : ''); }).forEach(function (seg) { var tryAll = line ? line + ' ' + seg : seg; if (textW(tryAll) <= maxW) { line = tryAll; return; } if (line) { out.push({ t: line }); line = ''; } seg.split(' ').forEach(function (w) { var t = line ? line + ' ' + w : w; if (line && textW(t) > maxW) { out.push({ t: line }); line = w; } else line = t; }); }); if (line) out.push({ t: line }); });
    if (ci <= 0 && d.bold) out.forEach(function (l) { l.b = true; }); return out;
  }
  function buildLabel(L) {
    var ls = wrap(L.def), w = 0; while (L.text.firstChild) L.text.removeChild(L.text.firstChild);
    ls.forEach(function (l, i) { var t = svg('tspan', { x: 0, dy: i ? (1.18 * em).toFixed(1) : 0 }, L.text); t.textContent = l.t; if (l.b) t.setAttribute('font-weight', '700'); w = Math.max(w, textW(l.t, l.b)); }); L.text.setAttribute('font-size', em); L.w = w; L.h = ls.length * 1.18 * em; L.em = em;
  }
  function setLabels(list) {
    var keep = {}; list.forEach(function (d, i) { var id = d.id || 'l' + i + ':' + d.text; keep[id] = 1; var L = labels[id]; if (!L) { var g = svg('g', { 'class': 'b3-lab', opacity: 1 }, gLab); g.style.opacity = '0'; L = labels[id] = { g: g, path: svg('path', {}, g), text: svg('text', {}, g) }; void g.getBoundingClientRect; } var j = JSON.stringify(d); if (L.j !== j) { L.def = d; L.j = j; L.side = d.side || null; buildLabel(L); } L.g.setAttribute('class', 'b3-lab' + (d.theme === 'light' ? ' b3-light' : '')); L.alive = true; });
    for (var k in labels) if (!keep[k]) { labels[k].alive = false; labels[k].g.style.opacity = '0'; } sr.textContent = list.map(function (d) { return d.text; }).join('. ');
  }
  function silhouette() {                                                           // screen outline of what is shown, so labels sit beside the model
    var P = []; for (var id in MOD) { var o = MOD[id]; if (!o.mesh || !o.range || o.sty.b[0] < .2 || (o.d.order === 70)) continue; var m = o.mesh; if (!m.__sil) m.__sil = {}; var s = m.__sil[id]; if (!s) { s = []; var n = o.range[1], st_ = Math.max(1, Math.floor(n / 1400)); for (var i = 0; i < n; i += st_) { var p = world(m, m.idx[o.range[0] + i]); s.push(p[0], p[1], p[2]); } m.__sil[id] = s = new Float32Array(s); } P.push(s); }
    var tot = P.reduce(function (a, s) { return a + s.length; }, 0) / 3, out = new Float32Array(tot * 2), k = 0, lo = 1e9, hi = -1e9, on = cutT.v[0] > .5 && cut;
    P.forEach(function (s) { for (var i = 0; i < s.length; i += 3) { if (on && s[i] * cut.n[0] + s[i + 1] * cut.n[1] + s[i + 2] * cut.n[2] < cutT.v[1]) continue; var dx = s[i] - cam.C[0], dy = s[i + 1] - cam.C[1], dz = s[i + 2] - cam.C[2], x = Wc / 2 + cam.px + (dx * cam.ex[0] + dy * cam.ex[1] + dz * cam.ex[2]) * cam.s, y = Hc / 2 - cam.py - (dx * cam.eu[0] + dy * cam.eu[1] + dz * cam.eu[2]) * cam.s; out[k++] = x; out[k++] = y; if (x < lo) lo = x; if (x > hi) hi = x; } });
    sil = out.subarray(0, k); return [lo, hi];
  }
  function band(y0, y1) { var lo = 1e9, hi = -1e9; for (var i = 0; i < sil.length; i += 2) if (sil[i + 1] >= y0 && sil[i + 1] <= y1) { if (sil[i] < lo) lo = sil[i]; if (sil[i] > hi) hi = sil[i]; } return [lo, hi]; }
  function layout() {
    ov.setAttribute('viewBox', '0 0 ' + Wc + ' ' + Hc); var id, L, any = false, pad = 4, gap = .62 * em, ext = null, side = { left: [], right: [] };
    for (id in labels) { any = true; if (labels[id].em !== em) buildLabel(labels[id]); } if (any && !fallback) ext = silhouette();
    for (id in labels) { L = labels[id]; var w3 = anchor(L.def.at || L.def.world); L.p = w3 ? proj(w3) : null; if (L.alive) L.g.style.opacity = L.p || L.def.xy ? '1' : '0'; if (!L.p || L.def.corner) continue; if (!L.side) L.side = L.p[0] > (ext ? (ext[0] + ext[1]) / 2 : Wc / 2) ? 'right' : 'left'; L.ty = clamp(L.p[1] + (L.def.dy || 0) * em, pad + L.h / 2, Hc - pad - L.h / 2); if (L.alive) side[L.side].push(L); }
    ['left', 'right'].forEach(function (s) { var a = side[s].sort(function (x, y) { return x.ty - y.ty; }); for (var it = 0; it < 6; it++) for (var i = 1; i < a.length; i++) { var nd = (a[i - 1].h + a[i].h) / 2 + .5 * em, d = a[i].ty - a[i - 1].ty; if (d < nd) { var sh = (nd - d) / 2; a[i - 1].ty = Math.max(pad + a[i - 1].h / 2, a[i - 1].ty - sh); a[i].ty = Math.min(Hc - pad - a[i].h / 2, a[i - 1].ty + nd); if (a[i].ty - a[i - 1].ty < nd) a[i - 1].ty = Math.max(pad + a[i - 1].h / 2, a[i].ty - nd); } } });
    for (id in labels) { L = labels[id]; if (!L.p) continue; var p = L.p, tx, ty, an, x0, y0, d_;
      if (L.def.corner) { var K0 = [0, 0], K1 = [Wc, Hc]; if (cutT.v[3] > .5 && plateNow) { var qa = proj(plateNow.rect.o), qb = proj(add(add(plateNow.rect.o, plateNow.rect.u), plateNow.rect.v)); K0 = [Math.max(0, Math.min(qa[0], qb[0])), Math.max(0, Math.min(qa[1], qb[1]))]; K1 = [Math.min(Wc, Math.max(qa[0], qb[0])), Math.min(Hc, Math.max(qa[1], qb[1]))]; } tx = Math.min(K0[0] + L.def.corner[0] * (K1[0] - K0[0]), K1[0] - L.w - pad); ty = K0[1] + L.def.corner[1] * (K1[1] - K0[1]); ty = L.def.corner[1] > .5 ? ty - L.h / 2 : ty + L.h / 2; an = 'start'; x0 = tx + Math.min(L.w * .5, 4.2 * em); y0 = p[1] < ty ? ty - L.h / 2 - .3 * em : ty + L.h / 2 + .3 * em; d_ = 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + x0.toFixed(1) + ' ' + y0.toFixed(1); }
      else { var b = ext && sil.length ? band(L.ty - L.h / 2 - .3 * em, L.ty + L.h / 2 + .3 * em) : [p[0], p[0]]; if (b[0] > b[1]) b = [p[0] - 1.2 * em, p[0] + 1.2 * em]; ty = L.ty;
        if (L.side === 'left') { tx = Math.max(pad + L.w, Math.min(b[0], p[0] - 1.2 * em) - gap); an = 'end'; x0 = tx + .3 * em; } else { tx = Math.min(Wc - pad - L.w, Math.max(b[1], p[0] + 1.2 * em) + gap); an = 'start'; x0 = tx - .3 * em; }
        y0 = ty - L.h / 2 + .59 * em; var kx = x0 + (L.side === 'left' ? .55 : -.55) * em; d_ = 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + kx.toFixed(1) + ' ' + y0.toFixed(1) + 'L' + x0.toFixed(1) + ' ' + y0.toFixed(1); }
      L.bx = [an === 'end' ? tx - L.w : tx, ty - L.h / 2, an === 'end' ? tx : tx + L.w, ty + L.h / 2]; L.path.setAttribute('d', d_); L.text.setAttribute('text-anchor', an); L.text.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + (ty - L.h / 2 + .81 * em).toFixed(1) + ')'); }
    /* R and L: the patient's sides. Whole head: they turn with the model. Close up: in the lower corners. From the side: words instead of letters */
    var full = cutT.v[3], light = full > .5, wide = camT.v[2] > 150, zc = -34, e = .91 * em, ink = light || el.closest('.s-navy') ? '#F5F2EB' : 'var(--nv-muted,#525C68)', dx = cam.ex[0], dy = -cam.eu[0], dl = Math.hypot(dx, dy), k = clamp((dl - .3) / .16, 0, 1), low = Hc - 1.1 * e - (ctl ? 2 * em : 0);
    [[tRL[0], 1], [tRL[1], -1]].forEach(function (a) {
      var q, o, x, y, op = k; if (light && plateNow) { q = proj([a[1] > 0 ? plateNow.rect.o[0] - 6 : plateNow.rect.o[0] - plateNow.rect.w + 6, (plateNow.rect.o[1] + plateNow.rect.o[1] - plateNow.rect.h) / 2, plateNow.at]); x = q[0]; y = q[1]; }
      else if (wide) { q = proj([CTR[0] + a[1] * 74, CTR[1], zc]); o = proj([CTR[0] - a[1] * 74, CTR[1], zc]); x = q[0]; y = q[1]; if (Math.abs(q[0] - o[0]) < 2.4 * em && q[2] < 0) op = 0; else if (q[2] < -8) op *= .5; }
      else if (Math.abs(dx) >= Math.abs(dy)) { x = dx * a[1] > 0 ? Wc - e : e; y = low; } else { x = e; y = dy * a[1] > 0 ? low : e; }
      x = clamp(x, e, Wc - e); y = clamp(y, e, low);
      for (var lk in labels) { var Q = labels[lk]; if (Q.alive && Q.bx && x > Q.bx[0] - e && x < Q.bx[2] + e && y > Q.bx[1] - e * .8 && y < Q.bx[3] + e * .8) y = Math.min(low, Q.bx[3] + e * 1.1); }
      a[0].setAttribute('x', x.toFixed(1)); a[0].setAttribute('y', y.toFixed(1)); a[0].setAttribute('font-size', e.toFixed(1)); a[0].setAttribute('fill', ink); a[0].setAttribute('opacity', st.rl ? op.toFixed(2) : 0); });
    var ws = cam.a[0] > 0 ? 'Right side' : 'Left side'; if (tSide.textContent !== ws) tSide.textContent = ws; tSide.setAttribute('x', (Wc - .5 * e).toFixed(1)); tSide.setAttribute('y', low.toFixed(1)); tSide.setAttribute('font-size', (.86 * em).toFixed(1)); tSide.setAttribute('fill', ink); tSide.setAttribute('opacity', st.rl && !light ? (1 - k).toFixed(2) : 0);
  }

  /* ---------- still picture when WebGL 2 is missing ---------- */
  var still = null;
  function lost() { if (fallback || dead) return; fallback = true; canvas.style.display = 'none'; still = D.createElement('img'); still.className = 'b3-still'; still.alt = opts.alt || base.alt || 'Anatomical model of the brain, still picture'; var nm = opts.preset && PRESET[opts.preset] ? opts.preset : 'brain'; still.src = opts.still || API.base + 'shared/3d/still_' + nm + '.webp'; still.onerror = function () { still.onerror = null; still.src = API.base + 'shared/3d/still_brain.webp'; }; root.insertBefore(still, ov); stillStep(); }
  function stillStep() { [[-35, 12, SPAN, 0, 0, CTR[0], CTR[1], CTR[2]]].forEach(function (v) { camT.v.set(v); camT.b.set(v); camT.d = 0; }); updateCam(); while (gDots.firstChild) gDots.removeChild(gDots.firstChild); st.lesions.forEach(function (l) { if (l.kind === 'ball' && Array.isArray(l.at)) { var p = proj(l.at); svg('circle', { 'class': 'b3-dot', cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: Math.max(3, vecOf(l.r || 6)[0] * cam.s).toFixed(1) }, gDots); } }); need_ = true; }

  /* ---------- buttons, size, loop, mouse ---------- */
  var ctl = null, btns = [];
  if (steps && opts.controls !== false) { ctl = D.createElement('div'); ctl.className = 'b3-ctl'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Steps of this figure'); for (var bi = 0; bi <= steps; bi++) (function (n) { var b = D.createElement('button'); b.type = 'button'; b.className = 'b3-btn'; b.textContent = String(n + 1); b.setAttribute('aria-label', 'Step ' + (n + 1) + ' of ' + (steps + 1)); b.addEventListener('click', function (e) { e.stopPropagation(); apply(n, false); }); ctl.appendChild(b); btns.push(b); })(bi); root.appendChild(ctl); if (el.closest && el.closest('.slide')) ctl.style.display = opts.controls === true ? '' : 'none'; if (ctl.style.display === 'none') { ctl.remove(); ctl = null; btns = []; } }
  function resize() {
    var w = root.clientWidth, h = root.clientHeight; if (!h && w) { h = Math.round(w / ASPECT); root.style.height = h + 'px'; } var f = parseFloat(getComputedStyle(root).fontSize) || 22, rc = root.getBoundingClientRect(); hostK = w > 0 && rc.width > 0 ? rc.width / w : 1; dpr = Math.min(W.devicePixelRatio || 1, 2) * hostK;
    var k = Math.min(1, 2400 / Math.max(w * dpr, h * dpr, 1)), bw = Math.max(2, Math.round(w * dpr * k)), bh = Math.max(2, Math.round(h * dpr * k)), ch = w !== Wc || h !== Hc || f !== em; Wc = w; Hc = h; em = f; lastRect = rc.width;
    if (!fallback && (canvas.width !== bw || canvas.height !== bh)) { canvas.width = bw; canvas.height = bh; ch = true; } if (ch) { if (st.cam.fit === 'slice' && plateNow && !camT.d) camT.v.set(camTarget(st)); if (fallback) stillStep(); need_ = true; }
  }
  function check(now) { if (now - lastChk < 400) return; lastChk = now; var r = root.getBoundingClientRect(); if (Math.abs(r.width - lastRect) > .5 || root.clientWidth !== Wc || root.clientHeight !== Hc) resize(); var v = r.width > 1 && r.height > 1 && !D.hidden && onScreen && getComputedStyle(root).visibility !== 'hidden'; if (v && !visible) need_ = true; visible = v; }
  function frame(now) {
    raf = 0; if (!el.isConnected) { destroy(); return; } var dt = Math.min(100, now - last); check(now); var mv = camT.step(now), k, o; if (mv) moving = true;
    [pushT, cutT].forEach(function (t) { if (t.step(now)) mv = true; }); if (sprT.step(now, true)) mv = true;
    for (k in MOD) { o = MOD[k]; if (o.sty.step(now)) mv = true; if (o.lut && o.lut.step(now)) { mv = true; o.lutNew = true; } if (o.seg) { if (o.seg.step(now)) { mv = true; o.segNew = true; } if (o.front.step(now, true)) { mv = true; o.segNew = true; } } }
    for (k in LES) if (LES[k].items) { var live = !!LES[k].def; LES[k].items.forEach(function (x) { if (x.t.step(now)) mv = true; if (x.t.v[0] > .004) live = true; }); if (!live) { if (LES[k].items[0] && LES[k].items[0].grow == null && LES[k].items[0].range == null) LES[k].items.forEach(function (x) { if (R) freeGpu(x.mesh); }); delete LES[k]; } }
    if (st.spin && !reduce && !drag && now > spinHold && visible && !fallback) { camT.jump(0, camT.v[0] + dt * st.spin / 1000); mv = true; }
    if (visible && Wc > 1) {
      if (mv || need_ || drag) { need_ = false; updateCam(); if (!fallback) { if (!ctx) ctx = canvas.getContext('2d'); if (mv || drag) draw(now, true); else { nAcc = 0; if (ownAccum()) draw(now, false); } } layout();
        /* keep the motion smooth: fewer pixels when frames come late, more when there is room */
        if (mv && last && !fallback) { if (dt > 24) { slow = Math.min(slow + 1, 8); if (slow > 2 && qMove > .7) { qMove = Math.max(.7, qMove * .86); } } else { slow = Math.max(0, slow - .25); if (dt < 17.5 && slow === 0 && qMove < 1.6) qMove = Math.min(1.6, qMove * 1.01); } } }
      else if (!fallback && nAcc > 0 && nAcc < SAMPLES && ownAccum()) { updateCam(); draw(now, false); }
      else if (!fallback && nAcc === 0) need_ = true;
    }
    last = now; if (!raf && (mv || need_ || drag || st.spin || nAcc < SAMPLES || !visible)) raf = requestAnimationFrame(frame); else if (!raf) idle = setTimeout(function () { idle = 0; if (!raf) raf = requestAnimationFrame(frame); }, 420);
  }
  var idle = 0;
  function wake() { need_ = true; if (idle) { clearTimeout(idle); idle = 0; } if (!raf && el.isConnected && !dead) { raf = requestAnimationFrame(frame); } }
  function down(e) { if (e.button) return; drag = { x: e.clientX, y: e.clientY, d: 0 }; canvas.classList.add('b3-drag'); try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* older browsers */ } camT.a.set(camT.v); camT.b.set(camT.v); camT.d = 0; wake(); }
  function move(e) { if (!drag) return; var k = 1 / (hostK || 1), dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k; drag.x = e.clientX; drag.y = e.clientY; drag.d += Math.abs(dx) + Math.abs(dy); camT.jump(0, camT.v[0] + dx * .42); camT.jump(1, clamp(camT.v[1] + dy * .42, -90, 90)); wake(); }
  function upp(e) { if (!drag) return; var click = drag.d < 4 && e.type === 'pointerup'; drag = null; canvas.classList.remove('b3-drag'); spinHold = performance.now() + 4000; need_ = true; wake(); if (click && opts.pick) pick(e); }
  function dbl(e) { e.preventDefault(); e.stopPropagation(); apply(cur, false); }
  function pick(e) {                                                                // name of the surface under the pointer: event "b3pick" and a label
    var rc = root.getBoundingClientRect(), x = (e.clientX - rc.left) / hostK, y = (e.clientY - rc.top) / hostK, best = null, bz = -1e9; updateCam();
    for (var id in MOD) { var o = MOD[id]; if (!o.mesh || !o.range || o.sty.v[0] < .5 || o.d.order === 70) continue; var m = o.mesh; for (var i = o.range[0]; i < o.range[0] + o.range[1]; i += 3) { var v = m.idx[i], p = proj(world(m, v)); if (p[2] > bz + 1 && Math.abs(p[0] - x) < 5 && Math.abs(p[1] - y) < 5) { bz = p[2]; best = { model: id, v: v, world: world(m, v), mesh: m }; } } }
    if (!best) return; var info = { model: best.model, world: best.world, region: {} }; ROWS.forEach(function (r) { var t = best.mesh.tab[r], l = best.mesh.lab[r]; if (t && l && t[l[best.v]]) info.region[r] = t[l[best.v]]; }); el.dispatchEvent(new CustomEvent('b3pick', { detail: info, bubbles: true }));
    if (opts.pick === 'label') { var nm = (info.region.gyr || info.region.part || info.model).replace(/_([lr])$/, function (a, s) { return s === 'l' ? ', left' : ', right'; }); setLabels(st.labels.concat([{ id: 'pick', text: API.nice(nm), at: best.world }])); wake(); }
  }
  function winSize() { if (!el.isConnected) { W.removeEventListener('resize', winSize); return; } resize(); wake(); }
  var ro = null, io = null, self = { lost: function () { accum = null; lost(); wake(); } };
  function destroy() {
    if (dead) return; dead = true; if (raf) cancelAnimationFrame(raf); raf = 0; if (idle) clearTimeout(idle); if (ro) ro.disconnect(); if (io) io.disconnect(); W.removeEventListener('resize', winSize); LIVE.splice(LIVE.indexOf(self), 1);
    if (R) { var gl = R.gl; for (var k in MOD) { if (MOD[k].lutTex && MOD[k].lutR === R) gl.deleteTexture(MOD[k].lutTex); if (MOD[k].segTex && MOD[k].segR === R) gl.deleteTexture(MOD[k].segTex); } eachLesion(function (x) { if (!x.range) freeGpu(x.mesh); }); if (accum && accum.r === R) { gl.deleteTexture(accum.tex); gl.deleteFramebuffer(accum.fb); } }
    MOD = {}; LES = {}; if (root.parentNode) root.parentNode.removeChild(root); delete el.__api; delete el.__b3; if (!LIVE.length) rest();
  }
  LIVE.push(self); if (opts.fallback === true || !renderer()) lost();
  resize(); if (!fallback) { canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', upp); canvas.addEventListener('pointercancel', upp); canvas.addEventListener('dblclick', dbl); canvas.addEventListener('click', function (e) { e.stopPropagation(); }); }
  if (W.ResizeObserver) { ro = new ResizeObserver(function () { resize(); wake(); }); ro.observe(root); } if (W.IntersectionObserver) { io = new IntersectionObserver(function (n) { onScreen = n[n.length - 1].isIntersecting; lastChk = 0; wake(); }); io.observe(root); } W.addEventListener('resize', winSize);
  apply(0, true); states.forEach(function (s, i) { if (i) for (var id in s.models) if (!fallback) setTimeout(function () { if (!dead) need(MODEL[id].file, function () {}); }, 300 + 60 * i); if (i && s.lesions.some(function (l) { return l.kind === 'mesh'; })) need('ino', function () {}); if (i && s.slice && (s.slice.vol || s.slice.img) && !fallback) setTimeout(function () { if (!dead) plate(s.slice, function () {}); }, 900); });
  el.__api = { steps: steps, setStep: function (n) { n = clamp(Math.round(+n) || 0, 0, steps); if (n === cur) { wake(); return; } apply(n, false); }, destroy: destroy };
  el.__b3 = {                                                                       // for tests and still pictures
    wake: wake, view: function (o) { var K = ['az', 'el', 'span', 'panx', 'pany', 'cx', 'cy', 'cz']; K.forEach(function (k, i) { if (o[k] != null) camT.jump(i, o[k]); }); camT.d = 0; wake(); }, hold: function (ms) { spinHold = performance.now() + ms; },
    state: function () { return { step: cur, fallback: fallback, az: camT.v[0], el: camT.v[1], span: camT.v[2], samples: nAcc, q: qMove, moving: !!camT.d, waiting: Object.keys(MOD).filter(function (k) { return !MOD[k].mesh; }), later: later.map(function (l) { return l.ref; }) }; },
    settled: function () { return fallback || (nAcc >= SAMPLES && !need_ && !camT.d && Object.keys(MOD).every(function (k) { return MOD[k].mesh; })); }, project: function (p) { updateCam(); return proj(p); }, anchor: anchor, canvas: canvas
  };
}
/* nothing on screen for a minute: give the graphics memory back */
var restT = 0; function rest() { clearTimeout(restT); restT = setTimeout(function () { if (LIVE.length || !R) return; var x = R.gl.getExtension('WEBGL_lose_context'); R = null; BLANK = null; if (x) x.loseContext(); }, 60000); }

API.nice = function (n) { return n.replace(/_/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }); };
API.models = MODEL; API.groups = GROUP; API.roles = ROLE; API.meshes = MESH; API.preload = function (names) { arr(names).forEach(function (n) { expand(n).forEach(function (id) { need(MODEL[id].file, function () {}); }); }); };
W.WIDGETS = W.WIDGETS || [];
W.WIDGETS.push(function mountAll(root) { var e = (root || D).querySelectorAll('[data-anim="brain3d"]'); for (var i = 0; i < e.length; i++) { if (e[i].__api) { if (e[i].__b3) e[i].__b3.wake(); continue; } try { mount(e[i]); } catch (x) { if (W.console) console.error('brain3d', x); } } });
})();
