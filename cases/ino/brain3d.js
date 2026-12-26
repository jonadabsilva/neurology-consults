/* brain3d.js : real-time 3D "glass brain" of the patient, built from her own MRI masks.
   Plain WebGL 1, no libraries. Placeholder: <div data-anim="brain3d" data-opts='{"preset":"dis"}'></div>
   Presets: "cover" (0 steps), "dis" (4 steps), "pons" (3 steps). Needs window.INO_BRAIN3D (brain3d_data.js).
   Sidedness: azimuth 0 = the camera in front of the patient, so the patient's RIGHT is on screen LEFT. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var ASPECT = 700 / 620;
  var CTR = [-2, -23, 28];                 // pivot: centre of the brain's bounding box (world mm)
  var D2R = Math.PI / 180;

  /* ------------------------------------------------------------------ presets */
  var L_PV = { id: 'pv', text: 'Periventricular: next to the ventricles', at: 'lbody', side: 'right' };
  var L_JC = { id: 'jc', text: 'Juxtacortical: touching the cortex', at: 'jc_rpar', side: 'left' };
  var L_IT = { id: 'it', text: 'Infratentorial: right pons, at the MLF', at: 'mlf', side: 'right' };
  var L_SC = { id: 'sc', text: 'Spinal cord: C3-C4 and T6, below this view', at: 'cord', side: 'right' };
  var L_MLF = { id: 'mlf', text: 'Right MLF, dorsal pons', at: 'mlf', side: 'left' };
  var L_MLF_AX = { id: 'mlf', text: 'Right MLF, dorsal pons', at: 'mlf', side: 'left', theme: 'light', corner: [0.035, 0.955] };
  var PRESETS = {
    cover: { label: 'Three-dimensional model of the patient\'s brain surface, turning slowly', states: [
      { az: -35, el: 12, span: 198, spin: true }
    ] },
    dis: { label: 'Three-dimensional glass brain of the patient showing where her lesions are: next to the ventricles, touching the cortex, in the brainstem, and in the spinal cord below this view', states: [
      { az: -35, el: 12, span: 198, spin: true },
      { az: 28, el: 13, span: 226, pan: [-0.085, 0.01], glass: 1, vent: 1, reg: { pv: 1 }, labels: [L_PV] },
      { az: 28, el: 13, span: 236, pan: [0, 0.01], glass: 1, vent: 1, reg: { pv: 1, jc: 1 }, labels: [L_PV, L_JC] },
      { az: 150, el: -14, span: 214, pan: [-0.07, 0], glass: 1, vent: 1, stem: 1, reg: { pv: 1, jc: 1, it: 1 }, focus: 'mlf', labels: [L_IT] },
      { az: 28, el: 11, span: 214, pan: [-0.05, 0], glass: 1, vent: 1, stem: 1, reg: { pv: 1, jc: 1, it: 1, dw: 1 }, marker: 1, spin: true, labels: [L_SC] }
    ] },
    pons: { label: 'Three-dimensional glass brain of the patient, cut at the level of the pons to show the lesion in the right medial longitudinal fasciculus on the axial MRI slice', states: [
      { az: -35, el: 12, span: 198 },
      { az: 125, el: -20, span: 214, pan: [0.07, 0], glass: 1, stem: 1, only: ['mlf'], focus: 'mlf', labels: [L_MLF] },
      { az: 20, el: -50, span: 214, pan: [0.03, 0.02], glass: 1, stem: 1, only: ['mlf'], cut: 1, ring: 1, labels: [L_MLF] },
      { az: 0, el: -90, span: 'slice', ctr: 'slice', glass: 1, brain: 0, stem: 0, only: [], cut: 1, full: 1, ring: 1, labels: [L_MLF_AX] }
    ] }
  };
  var STILL = { az: -35, el: 12, span: 198, pan: [0, 0], ctr: CTR };     // camera of the fallback still image
  var DEF = { az: 0, el: 10, span: 198, pan: [0, 0], ctr: null, spin: false, glass: 0, brain: 1, stem: 0, vent: 0, reg: {}, only: null,
    focus: null, labels: [], cut: 0, full: 0, ring: 0, marker: 0 };

  /* ------------------------------------------------------------------ style */
  function injectCSS() {
    if (document.getElementById('b3-style')) return;
    var s = document.createElement('style'); s.id = 'b3-style';
    s.textContent = [
      '.b3-root{position:relative;width:100%;aspect-ratio:700/620;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);-webkit-user-select:none;user-select:none}',
      '.b3-cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab;outline:none}',
      '.b3-cv.b3-drag{cursor:grabbing}',
      '.b3-still{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}',
      '.b3-mri{position:absolute;display:block;pointer-events:none;opacity:0;transition:opacity .5s ease}',
      '.b3-clip{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none}',
      '.b3-ov{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}',
      '.b3-ov text{font-family:Arial,Helvetica,sans-serif}',
      '.b3-lab{transition:opacity .35s ease}',
      '.b3-lab text{fill:var(--nv-ink,#1A1A1A)}',
      '.b3-lab path{stroke:var(--nv-muted,#525C68);stroke-width:1.5;fill:none;stroke-linecap:round;stroke-linejoin:round}',
      '.b3-lab.b3-light text{fill:#F5F2EB}',
      '.b3-lab.b3-light path{stroke:#F5F2EB}',
      '.b3-rl{font-weight:700}',
      '.b3-dot{fill:var(--nv-crimson,#B81D24);stroke:var(--nv-crimson-d,#961720);stroke-width:1.5;transition:opacity .4s ease}',
      '.b3-ring{fill:none;stroke:var(--nv-crimson,#B81D24);stroke-width:2;transition:opacity .4s ease}',
      '.b3-ctl{position:absolute;left:0;bottom:0;display:flex;gap:.28em;align-items:center}',
      '.b3-btn{font:inherit;font-size:.91em;line-height:1;min-width:1.7em;height:1.7em;padding:0 .35em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:var(--nv-cream,#F5F2EB);color:var(--nv-navy,#0F2B4C);cursor:pointer}',
      '.b3-btn:hover{border-color:var(--nv-navy,#0F2B4C)}',
      '.b3-btn:focus-visible{outline:2.5px solid var(--nv-blue,#0072B2);outline-offset:2px}',
      '.b3-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}',
      '.b3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ data (decoded once, shared by all instances) */
  var DEC = null;
  function bytes(s) { var b = atob(s), n = b.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = b.charCodeAt(i); return u; }
  function decodeMesh(m, hasAo) {
    var out = [];
    var list = m.chunks || [m];
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      out.push({ nv: c.nv, nt: c.nt, pos: new Uint16Array(bytes(c.pos).buffer), nrm: new Int8Array(bytes(c.nrm).buffer),
        ao: (hasAo && c.ao) ? bytes(c.ao) : null, idx: new Uint16Array(bytes(c.idx).buffer) });
    }
    return out;
  }
  function getData() {
    if (DEC) return DEC;
    var D = window.INO_BRAIN3D; if (!D) return null;
    var d = { raw: D, q: D.q, lesions: D.lesions, slice: D.slice, cord: D.cord, byId: {} };
    d.brain = decodeMesh(D.brain, true);
    d.vent = decodeMesh(D.vent, false);
    d.stem = D.stem ? decodeMesh(D.stem, true) : null;
    d.les = decodeMesh(D.les, false)[0]; d.ranges = D.les.ranges;
    for (var i = 0; i < D.lesions.length; i++) d.byId[D.lesions[i].id] = i;
    // sample points of the brain surface (world mm) for the silhouette used by the label layout
    var pts = [], q = D.q;
    for (var c = 0; c < d.brain.length; c++) {
      var p = d.brain[c].pos, n = d.brain[c].nv;
      for (var k = 0; k < n; k += 23) pts.push(q.min[0] + p[k * 3] / 65535 * q.size[0], q.min[1] + p[k * 3 + 1] / 65535 * q.size[1], q.min[2] + p[k * 3 + 2] / 65535 * q.size[2]);
    }
    d.sil = new Float32Array(pts);
    // a small sphere (unit, quantised later per use) for the cord marker
    DEC = d; return d;
  }

  /* ------------------------------------------------------------------ small helpers */
  function hexRGB(h, fb) {
    h = (h || '').trim(); var m = /^#([0-9a-f]{6})$/i.exec(h); if (!m) return fb;
    var v = parseInt(m[1], 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255];
  }
  function ease(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function svg(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  /* ------------------------------------------------------------------ shaders */
  var VS_SURF = [
    'attribute vec3 aPos; attribute vec3 aNrm; attribute float aAo;',
    'uniform mat4 uMVP; uniform mat3 uNV; uniform vec3 uQMin; uniform vec3 uQSize; uniform float uPush; uniform vec3 uCen; uniform float uScale;',
    'varying vec3 vN; varying float vAo; varying float vWz;',
    'void main(){',
    '  vec3 w = uQMin + aPos * uQSize; vec3 n = normalize(aNrm);',
    '  w = uCen + (w - uCen) * uScale + n * uPush;',
    '  vWz = w.z; vAo = aAo; vN = uNV * n;',
    '  gl_Position = uMVP * vec4(w, 1.0);',
    '}'].join('\n');
  // matte airbrushed surface: wrap lighting on a cool-grey ramp, baked occlusion in the sulci, ink toward the rim, no specular
  var FS_SURF = [
    'precision mediump float;',
    'varying vec3 vN; varying float vAo; varying float vWz;',
    'uniform vec3 uLit; uniform vec3 uShd; uniform vec3 uInk; uniform vec3 uL; uniform float uGlass; uniform float uAlpha; uniform float uCutZ; uniform vec4 uGp; uniform vec3 uK;',
    'void main(){',
    '  if (vWz < uCutZ) discard;',
    '  vec3 n = normalize(vN);',
    '  float nz = clamp(n.z, 0.0, 1.0);',
    '  float w = clamp((dot(n, uL) + 0.55) / 1.55, 0.0, 1.0);',
    '  float t = w * w * (3.0 - 2.0 * w);',
    '  float cav = clamp((0.5 - vAo) * 2.0, 0.0, 1.0);',
    '  float crown = clamp((vAo - 0.5) * 2.0, 0.0, 1.0);',
    '  vec3 c = mix(uShd, uLit, t);',
    '  c *= 1.0 - uK.x * cav;',
    '  c = mix(c, uInk, uK.y * smoothstep(0.42, 1.0, cav));',
    '  c = mix(c, uLit, 0.22 * crown * t);',
    '  float f = 1.0 - nz;',
    '  c = mix(c, uInk, uK.z * smoothstep(0.55, 1.0, f));',
    '  float ag = clamp(uGp.x + uGp.y * pow(f, uGp.z) + uGp.w * smoothstep(0.25, 1.0, cav), 0.0, 0.97);',
    '  float a = mix(1.0, ag, uGlass) * uAlpha;',
    '  gl_FragColor = vec4(c * a, a);',
    '}'].join('\n');
  // inverted hull: the surface pushed out along its normals, only the parts that face away from the camera, in ink
  var FS_HULL = [
    'precision mediump float;',
    'varying vec3 vN; varying float vAo; varying float vWz;',
    'uniform vec3 uInk; uniform float uAlpha; uniform float uCutZ;',
    'void main(){',
    '  if (vWz < uCutZ) discard;',
    '  if (normalize(vN).z > 0.0) discard;',
    '  gl_FragColor = vec4(uInk * uAlpha, uAlpha);',
    '}'].join('\n');
  // lesions, ventricles, markers: one flat matte colour with a darker edge
  var FS_BLOB = [
    'precision mediump float;',
    'varying vec3 vN; varying float vAo; varying float vWz;',
    'uniform vec3 uCol; uniform vec3 uEdge; uniform vec3 uL; uniform float uAlpha; uniform float uCutZ; uniform float uRim;',
    'void main(){',
    '  if (vWz < uCutZ) discard;',
    '  vec3 n = normalize(vN);',
    '  float nz = clamp(abs(n.z), 0.0, 1.0);',
    '  float w = clamp((dot(n, uL) + 0.7) / 1.7, 0.0, 1.0);',
    '  vec3 c = mix(uEdge, uCol, 0.45 + 0.55 * w);',
    '  c = mix(c, uEdge, uRim * smoothstep(0.45, 0.95, 1.0 - nz));',
    '  gl_FragColor = vec4(c * uAlpha, uAlpha);',
    '}'].join('\n');
  var VS_PLATE = [
    'attribute vec2 aUV; uniform mat4 uMVP; uniform vec4 uRect; uniform float uZ; varying vec2 vUV;',
    'void main(){ vUV = aUV; gl_Position = uMVP * vec4(uRect.y - aUV.x * (uRect.y - uRect.x), uRect.w - aUV.y * (uRect.w - uRect.z), uZ, 1.0); }'].join('\n');
  // the FLAIR slice on the cut plane; uFull 0 = only the cut surface of the brain, 1 = the whole slice
  var FS_PLATE = [
    'precision mediump float;',
    'varying vec2 vUV; uniform sampler2D uTex; uniform sampler2D uMask; uniform float uFull; uniform float uAlpha; uniform vec3 uInk; uniform vec3 uCrim;',
    'uniform vec2 uRc; uniform vec2 uRr; uniform float uRw; uniform float uRa;',
    'void main(){',
    '  float g = texture2D(uTex, vUV).r; float m = texture2D(uMask, vUV).r;',
    '  float inside = smoothstep(0.44, 0.52, m);',
    '  float band = smoothstep(0.24, 0.32, m) * (1.0 - inside);',
    '  vec3 c = mix(vec3(g), uInk, band * (1.0 - uFull));',
    '  float a = mix(max(inside, band), 1.0, uFull);',
    '  float d = length((vUV - uRc) / uRr);',
    '  float ring = (1.0 - smoothstep(uRw * 0.5, uRw * 0.5 + uRw * 0.6, abs(d - 1.0))) * uRa;',
    '  c = mix(c, uCrim, ring);',
    '  a *= uAlpha;',
    '  if (a < 0.01) discard;',
    '  gl_FragColor = vec4(c * a, a);',
    '}'].join('\n');

  function program(gl, vs, fs, attribs) {
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('brain3d shader: ' + gl.getShaderInfoLog(s));
      return s;
    }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    for (var i = 0; i < attribs.length; i++) gl.bindAttribLocation(p, i, attribs[i]);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('brain3d link: ' + gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var k = 0; k < n; k++) { var info = gl.getActiveUniform(p, k); u[info.name] = gl.getUniformLocation(p, info.name); }
    return { p: p, u: u };
  }

  /* ------------------------------------------------------------------ one mounted widget */
  function mount(el) {
    injectCSS();
    var opts = {};
    try { if (el.dataset.opts) opts = JSON.parse(el.dataset.opts); } catch (e) { opts = {}; }
    var presetName = PRESETS[opts.preset] ? opts.preset : 'cover';
    var preset = PRESETS[presetName];
    var steps = preset.states.length - 1;
    var data = getData();
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || opts.reduce === true;
    var uid = 'b3' + Math.random().toString(36).slice(2, 8);

    var root = document.createElement('div'); root.className = 'b3-root';
    if (opts.aspect) root.style.aspectRatio = String(opts.aspect);
    var canvas = document.createElement('canvas'); canvas.className = 'b3-cv';
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', preset.label + '. Drag to turn, double click to reset the view.');
    var ov = svg('svg', { 'class': 'b3-ov', 'aria-hidden': 'true' });
    var gRing = svg('g', {}, ov), gDots = svg('g', {}, ov), gLab = svg('g', {}, ov), gRL = svg('g', {}, ov);
    var tR = svg('text', { 'class': 'b3-rl', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gRL); tR.textContent = 'R';
    var tL = svg('text', { 'class': 'b3-rl', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, gRL); tL.textContent = 'L';
    var sr = document.createElement('div'); sr.className = 'b3-sr'; sr.setAttribute('aria-live', 'polite');
    el.appendChild(root);

    var colors = {};
    function readColors() {
      var cs = getComputedStyle(el);
      function v(name, fb) { return hexRGB(cs.getPropertyValue(name), hexRGB(fb)); }
      colors.lit = hexRGB('#EEF1F4'); colors.shd = hexRGB('#8B99A8');
      colors.ink = v('--nv-slate', '#3B5B7C'); colors.sky = v('--nv-sky', '#4BA1D4'); colors.skyD = hexRGB('#2C7CB0');
      colors.crim = v('--nv-crimson', '#B81D24'); colors.crimD = v('--nv-crimson-d', '#961720');
      colors.stemLit = hexRGB('#D5DCE4'); colors.stemShd = hexRGB('#7F8FA1');
      colors.pale = hexRGB('#DDBFC0'); colors.paleD = hexRGB('#C9A3A5');
      colors.muted = cs.getPropertyValue('--nv-muted').trim() || '#525C68';
    }
    readColors();

    /* ---------- state: tweened scalars */
    var P = {};            // name -> {v, from, to, t0, dur}
    function tw(name, v) { P[name] = { v: v, from: v, to: v, t0: 0, dur: 0 }; }
    function go(name, to, dur, now) {
      var t = P[name];
      if (reduce || dur <= 0 || Math.abs(to - t.v) < 1e-7) { t.v = t.from = t.to = to; t.dur = 0; return; }
      t.from = t.v; t.to = to; t.t0 = now; t.dur = dur;
    }
    function advance(now) {
      var moving = false;
      for (var k in P) {
        var t = P[k]; if (t.dur <= 0) continue;
        var u = (now - t.t0) / t.dur;
        if (u >= 1) { t.v = t.to; t.dur = 0; } else { t.v = t.from + (t.to - t.from) * ease(Math.max(0, u)); }
        moving = true;
      }
      return moving;
    }
    var nLes = data ? data.lesions.length : 0;
    function sliceSpan() { return data ? (data.slice.x1 - data.slice.x0) / aspectNow() : 145; }
    function aspectNow() { return (Wc > 0 && Hc > 0) ? Wc / Hc : ASPECT; }
    function resolve(n) {
      var s = {}, src = preset.states[n], k;
      for (k in DEF) s[k] = DEF[k];
      for (k in src) s[k] = src[k];
      if (s.span === 'slice') s.span = sliceSpan();
      if (s.ctr === 'slice') s.ctr = data ? [(data.slice.x0 + data.slice.x1) / 2, -33, data.slice.z] : CTR;
      if (!s.ctr) s.ctr = CTR;
      return s;
    }
    var Wc = 0, Hc = 0, em = 22;
    var cur = 0, st = resolve(0);
    ['az', 'el', 'span', 'panx', 'pany', 'cx', 'cy', 'cz', 'glass', 'brain', 'stem', 'vent', 'cut', 'full', 'ring', 'marker'].forEach(function (k) { tw(k, 0); });
    P.az.v = st.az; P.el.v = st.el; P.span.v = st.span; P.panx.v = st.pan[0]; P.pany.v = st.pan[1]; P.cx.v = st.ctr[0]; P.cy.v = st.ctr[1]; P.cz.v = st.ctr[2];
    P.brain.v = 1;
    for (var i0 = 0; i0 < nLes; i0++) { tw('v' + i0, 0); tw('d' + i0, 0); }
    var focusT0 = -1e9, focusIdx = -1;
    var spinHold = 0;          // time until which the auto-spin is paused
    var lastNow = 0, needDraw = true, running = false, rafId = 0, dragging = false;

    function lesionVis(s, i) {
      var l = data.lesions[i];
      if (s.only) return s.only.indexOf(l.id) >= 0 ? 1 : 0;
      return s.reg[l.region] ? 1 : 0;
    }
    function apply(n, instant) {
      var now = performance.now(); cur = n; st = resolve(n);
      var camDur = instant ? 0 : 900, fade = instant ? 0 : 500;
      // azimuth: shortest way round; a big swing gets a little more time
      var az0 = P.az.v, daz = ((st.az - az0) % 360 + 540) % 360 - 180;
      if (st.spin && !instant && !reduce && cur === n && false) daz = 0;
      if (!instant) camDur = 900 + 500 * clamp((Math.abs(daz) - 60) / 120, 0, 1);
      P.az.v = az0; go('az', az0 + daz, camDur, now);
      go('el', st.el, camDur, now); go('span', st.span, camDur, now); go('panx', st.pan[0], camDur, now); go('pany', st.pan[1], camDur, now);
      go('cx', st.ctr[0], camDur, now); go('cy', st.ctr[1], camDur, now); go('cz', st.ctr[2], camDur, now);
      go('glass', st.glass, fade + 200, now); go('brain', st.brain, fade + 200, now); go('stem', st.stem, fade + 100, now); go('vent', st.vent, fade, now);
      go('cut', st.cut, fade, now); go('full', st.full, camDur, now); go('ring', st.ring, fade, now); go('marker', st.marker, fade, now);
      var fi = st.focus && data ? data.byId[st.focus] : -1;
      for (var i = 0; i < nLes; i++) {
        go('v' + i, lesionVis(st, i), fade, now);
        go('d' + i, (fi >= 0 && i !== fi) ? 1 : 0, fade, now);
      }
      if (fi >= 0 && fi !== focusIdx) focusT0 = now + (instant ? -1e9 : 350);
      if (fi < 0) focusT0 = -1e9;
      focusIdx = fi;
      spinHold = now + (st.spin ? camDur + 300 : 0);
      setLabels(st.labels);
      updateButtons();
      if (fallback) fallbackStep();
      wake();
    }

    /* ---------- camera */
    var cam = { ex: [0, 0, 0], eu: [0, 0, 0], a: [0, 0, 0], s: 1, px: 0, py: 0, C: [0, 0, 0] };
    function updateCam() {
      var az = P.az.v * D2R, el = P.el.v * D2R, ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
      cam.a = [sa * ce, ca * ce, se]; cam.ex = [-ca, sa, 0]; cam.eu = [-se * sa, -se * ca, ce];
      cam.s = Hc / P.span.v; cam.px = P.panx.v * Wc; cam.py = P.pany.v * Hc; cam.C = [P.cx.v, P.cy.v, P.cz.v];
    }
    function proj(p) {
      var dx = p[0] - cam.C[0], dy = p[1] - cam.C[1], dz = p[2] - cam.C[2];
      return [Wc / 2 + (dx * cam.ex[0] + dy * cam.ex[1] + dz * cam.ex[2]) * cam.s + cam.px,
        Hc / 2 - ((dx * cam.eu[0] + dy * cam.eu[1] + dz * cam.eu[2]) * cam.s + cam.py),
        dx * cam.a[0] + dy * cam.a[1] + dz * cam.a[2]];
    }
    function mvp() {
      var ex = cam.ex, eu = cam.eu, a = cam.a, C = cam.C, kx = 2 * cam.s / Wc, ky = 2 * cam.s / Hc, kz = 1 / 420;
      var tx = (-(C[0] * ex[0] + C[1] * ex[1] + C[2] * ex[2]) * cam.s + cam.px) * 2 / Wc;
      var ty = (-(C[0] * eu[0] + C[1] * eu[1] + C[2] * eu[2]) * cam.s + cam.py) * 2 / Hc;
      var tz = (C[0] * a[0] + C[1] * a[1] + C[2] * a[2]) * kz;
      return new Float32Array([ex[0] * kx, eu[0] * ky, -a[0] * kz, 0, ex[1] * kx, eu[1] * ky, -a[1] * kz, 0, ex[2] * kx, eu[2] * ky, -a[2] * kz, 0, tx, ty, tz, 1]);
    }

    /* ---------- WebGL */
    var gl = null, G = null, fallback = false;
    function initGL() {
      if (!data || opts.fallback === true) return false;
      var attrs = { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, stencil: false, preserveDrawingBuffer: opts.preserve === true };
      try { gl = canvas.getContext('webgl', attrs) || canvas.getContext('experimental-webgl', attrs); } catch (e) { gl = null; }
      if (!gl) return false;
      try {
        G = { surf: program(gl, VS_SURF, FS_SURF, ['aPos', 'aNrm', 'aAo']), hull: program(gl, VS_SURF, FS_HULL, ['aPos', 'aNrm', 'aAo']),
          blob: program(gl, VS_SURF, FS_BLOB, ['aPos', 'aNrm', 'aAo']), plate: program(gl, VS_PLATE, FS_PLATE, ['aUV']) };
      } catch (e) { if (window.console) console.warn(String(e)); gl = null; return false; }
      function buf(target, arr) { var b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, arr, gl.STATIC_DRAW); return b; }
      function up(chunks) {
        return chunks.map(function (c) {
          return { n: c.nt * 3, pos: buf(gl.ARRAY_BUFFER, c.pos), nrm: buf(gl.ARRAY_BUFFER, c.nrm), ao: c.ao ? buf(gl.ARRAY_BUFFER, c.ao) : null, idx: buf(gl.ELEMENT_ARRAY_BUFFER, c.idx) };
        });
      }
      G.brain = up(data.brain); G.vent = up(data.vent); G.stem = data.stem ? up(data.stem) : null; G.les = up([data.les])[0];
      // cord marker: a small sphere at the lower cut end of the cord, quantised on the same grid
      var q = data.q, ce = data.cord.end, R = 4.2, pos = [], nrm = [], idx = [], NA = 14, NB = 20, a, b;
      for (a = 0; a <= NA; a++) for (b = 0; b <= NB; b++) {
        var th = Math.PI * a / NA, ph = 2 * Math.PI * b / NB, nx = Math.sin(th) * Math.cos(ph), ny = Math.sin(th) * Math.sin(ph), nz = Math.cos(th);
        pos.push(Math.round((ce[0] + nx * R - q.min[0]) / q.size[0] * 65535), Math.round((ce[1] + ny * R - q.min[1]) / q.size[1] * 65535), Math.round((ce[2] + nz * R - q.min[2]) / q.size[2] * 65535));
        nrm.push(Math.round(nx * 127), Math.round(ny * 127), Math.round(nz * 127));
      }
      for (a = 0; a < NA; a++) for (b = 0; b < NB; b++) { var i = a * (NB + 1) + b; idx.push(i, i + NB + 1, i + 1, i + 1, i + NB + 1, i + NB + 2); }
      G.marker = { n: idx.length, pos: buf(gl.ARRAY_BUFFER, new Uint16Array(pos)), nrm: buf(gl.ARRAY_BUFFER, new Int8Array(nrm)), ao: null, idx: buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx)) };
      G.quad = buf(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]));
      G.tex = null; G.mask = null;
      function tex(src, slot) {
        var t = gl.createTexture(), im = new Image();
        im.onload = function () {
          if (!gl) return;
          gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, im);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          G[slot] = t; needDraw = true; wake();
        };
        im.src = src;
      }
      tex(data.slice.img, 'tex'); tex(data.slice.mask, 'mask');
      gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      return true;
    }
    function bindMesh(m) {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.pos); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.nrm); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 0, 0);
      if (m.ao) { gl.bindBuffer(gl.ARRAY_BUFFER, m.ao); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, true, 0, 0); }
      else { gl.disableVertexAttribArray(2); gl.vertexAttrib1f(2, 0.5); }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.idx);
    }
    function drawMesh(m, first, count) { bindMesh(m); gl.drawElements(gl.TRIANGLES, count === undefined ? m.n : count, gl.UNSIGNED_SHORT, (first || 0) * 2); }
    function drawAll(list) { for (var i = 0; i < list.length; i++) drawMesh(list[i]); }
    var LIGHT = (function () { var v = [-0.46, 0.56, 0.69], l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();
    function useProg(pr, M, NV, cutZ) {
      gl.useProgram(pr.p); var u = pr.u, q = data.q;
      gl.uniformMatrix4fv(u.uMVP, false, M);
      if (u.uNV) gl.uniformMatrix3fv(u.uNV, false, NV);
      if (u.uQMin) gl.uniform3f(u.uQMin, q.min[0], q.min[1], q.min[2]);
      if (u.uQSize) gl.uniform3f(u.uQSize, q.size[0], q.size[1], q.size[2]);
      if (u.uL) gl.uniform3f(u.uL, LIGHT[0], LIGHT[1], LIGHT[2]);
      if (u.uCutZ) gl.uniform1f(u.uCutZ, cutZ);
      if (u.uPush) gl.uniform1f(u.uPush, 0);
      if (u.uCen) gl.uniform3f(u.uCen, 0, 0, 0);
      if (u.uScale) gl.uniform1f(u.uScale, 1);
      return u;
    }
    function c3(loc, c) { gl.uniform3f(loc, c[0], c[1], c[2]); }
    // one translucent "glass" layer: depth first, then the colour of the nearest surface only, then its ink outline
    function glassLayer(list, M, NV, cutZ, o) {
      var u = useProg(G.surf, M, NV, cutZ);
      c3(u.uLit, o.lit); c3(u.uShd, o.shd); c3(u.uInk, colors.ink);
      gl.uniform1f(u.uGlass, o.glass); gl.uniform1f(u.uAlpha, o.alpha); gl.uniform4f(u.uGp, o.gp[0], o.gp[1], o.gp[2], o.gp[3]); gl.uniform3f(u.uK, o.k[0], o.k[1], o.k[2]);
      gl.disable(gl.BLEND); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.colorMask(false, false, false, false);
      drawAll(list);
      gl.colorMask(true, true, true, true); gl.enable(gl.BLEND); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
      drawAll(list);
      gl.depthMask(true);
      if (o.outline > 0) {
        u = useProg(G.hull, M, NV, cutZ);
        c3(u.uInk, colors.ink); gl.uniform1f(u.uAlpha, o.alpha * o.inkAlpha); gl.uniform1f(u.uPush, o.outline / cam.s);
        drawAll(list);
      }
      gl.depthFunc(gl.LESS);
    }
    function draw(now) {
      var dpw = canvas.width, dph = canvas.height;
      gl.viewport(0, 0, dpw, dph);
      gl.colorMask(true, true, true, true); gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (Wc < 2 || Hc < 2) return;
      var M = mvp(), NV = new Float32Array([cam.ex[0], cam.eu[0], cam.a[0], cam.ex[1], cam.eu[1], cam.a[1], cam.ex[2], cam.eu[2], cam.a[2]]);
      var cutA = P.cut.v, cutZ = cutA > 0.02 ? data.slice.z : -1e4;
      var glass = P.glass.v, bA = P.brain.v, u, i;
      gl.enable(gl.BLEND); gl.depthFunc(gl.LESS);
      // 1. lesions and the cord marker (inside the glass)
      if (glass > 0.01) {
        u = useProg(G.blob, M, NV, cutZ);
        var pulse = 0;
        if (focusIdx >= 0 && !reduce) { var pt = (now - focusT0) / 700; if (pt > 0 && pt < 2) { pulse = Math.pow(Math.sin(Math.PI * pt), 2); needDraw = true; } else if (pt <= 0) needDraw = true; }
        for (i = 0; i < nLes; i++) {
          var vis = P['v' + i].v; if (vis < 0.01) continue;
          var dim = P['d' + i].v, l = data.lesions[i], rg = data.ranges[i];
          gl.uniform3f(u.uCol, mix(colors.crim[0], colors.pale[0], dim * 0.8), mix(colors.crim[1], colors.pale[1], dim * 0.8), mix(colors.crim[2], colors.pale[2], dim * 0.8));
          gl.uniform3f(u.uEdge, mix(colors.crimD[0], colors.paleD[0], dim * 0.8), mix(colors.crimD[1], colors.paleD[1], dim * 0.8), mix(colors.crimD[2], colors.paleD[2], dim * 0.8));
          gl.uniform1f(u.uAlpha, vis * Math.min(1, glass * 1.5)); gl.uniform1f(u.uRim, 0.9);
          gl.uniform3f(u.uCen, l.centroid[0], l.centroid[1], l.centroid[2]);
          gl.uniform1f(u.uScale, (0.6 + 0.4 * vis) * (1 + (i === focusIdx ? 0.38 * pulse : 0)));
          drawMesh(G.les, rg[0], rg[1]);
        }
        if (P.marker.v > 0.01) {
          c3(u.uCol, colors.crim); c3(u.uEdge, colors.crimD); gl.uniform1f(u.uAlpha, P.marker.v); gl.uniform1f(u.uRim, 0.9);
          gl.uniform3f(u.uCen, data.cord.end[0], data.cord.end[1], data.cord.end[2]); gl.uniform1f(u.uScale, 0.5 + 0.5 * P.marker.v);
          drawMesh(G.marker);
        }
        // 2. ventricles: slightly translucent, nearest layer only
        var vA = P.vent.v * Math.min(1, glass * 1.5);
        if (vA > 0.01) {
          u = useProg(G.blob, M, NV, cutZ);
          c3(u.uCol, colors.sky); c3(u.uEdge, colors.skyD); gl.uniform1f(u.uAlpha, 0.82 * vA); gl.uniform1f(u.uRim, 0.75);
          gl.colorMask(false, false, false, false); drawAll(G.vent);
          gl.colorMask(true, true, true, true); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); drawAll(G.vent);
          gl.depthMask(true); gl.depthFunc(gl.LESS);
        }
        // 3. brainstem as a second glass layer inside the brain
        var sA = P.stem.v * Math.min(1, glass * 1.5) * bA;
        if (G.stem && sA > 0.01) {
          glassLayer(G.stem, M, NV, cutZ, { lit: colors.stemLit, shd: colors.stemShd, glass: 1, alpha: sA, gp: [0.5, 0.45, 1.6, 0.2], k: [0.3, 0.3, 0.6], outline: 1.4, inkAlpha: 0.9 });
          gl.enable(gl.BLEND);
        }
      }
      // 4. the FLAIR slice on the cut plane
      if (cutA > 0.02 && G.tex && G.mask) {
        var sl = data.slice;
        gl.useProgram(G.plate.p); u = G.plate.u;
        gl.uniformMatrix4fv(u.uMVP, false, M); gl.uniform4f(u.uRect, sl.x0, sl.x1, sl.y0, sl.y1); gl.uniform1f(u.uZ, sl.z);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.tex); gl.uniform1i(u.uTex, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.mask); gl.uniform1i(u.uMask, 1);
        gl.uniform1f(u.uFull, P.full.v); gl.uniform1f(u.uAlpha, cutA); c3(u.uInk, colors.ink); c3(u.uCrim, colors.crim);
        var lc = data.lesions[data.byId.mlf].centroid, rr = 6.2, wmm = 2.0 / cam.s;
        gl.uniform2f(u.uRc, (sl.x1 - lc[0]) / (sl.x1 - sl.x0), (sl.y1 - lc[1]) / (sl.y1 - sl.y0));
        gl.uniform2f(u.uRr, rr / (sl.x1 - sl.x0), rr / (sl.y1 - sl.y0)); gl.uniform1f(u.uRw, wmm / rr); gl.uniform1f(u.uRa, P.ring.v);
        gl.bindBuffer(gl.ARRAY_BUFFER, G.quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      // 5. the brain surface: solid, or glass with the outline and a hint of the gyri
      if (bA > 0.01) {
        glassLayer(G.brain, M, NV, cutZ, { lit: colors.lit, shd: colors.shd, glass: glass, alpha: bA, gp: [0.13, 0.82, 2.4, 0.3], k: [0.46, 0.5, 0.5], outline: 2.0, inkAlpha: 1 });
      }
    }

    /* ---------- labels (SVG overlay, follows the camera) */
    var labels = {};         // id -> {def, g, path, text, lines, w, h, side, alive}
    var meas = document.createElement('canvas').getContext('2d');
    function textW(s, bold) { meas.font = (bold ? 'bold ' : '') + em + 'px Arial, Helvetica, sans-serif'; return meas.measureText(s).width; }
    function wrapLabel(text) {
      var lines = [], head = null, rest = text, ci = text.indexOf(': ');
      if (ci > 0) { head = text.slice(0, ci); rest = text.slice(ci + 2); lines.push({ t: head, b: true }); }
      var maxW = 8.6 * em, parts = rest.split(/,\s+/), segs = [];
      for (var i = 0; i < parts.length; i++) segs.push(parts[i] + (i < parts.length - 1 ? ',' : ''));
      segs.forEach(function (seg) {
        var words = seg.split(' '), line = '';
        words.forEach(function (wd) {
          var tryL = line ? line + ' ' + wd : wd;
          if (line && textW(tryL, false) > maxW) { lines.push({ t: line, b: false }); line = wd; } else line = tryL;
        });
        if (line) {
          var prev = lines[lines.length - 1];
          if (prev && !prev.b && prev.joinable && textW(prev.t + ' ' + line, false) <= maxW) { prev.t += ' ' + line; }
          else lines.push({ t: line, b: false, joinable: true });
        }
      });
      if (!head && lines.length) lines[0].b = false;
      return lines;
    }
    function buildLabel(L) {
      var lines = wrapLabel(L.def.text), w = 0;
      while (L.text.firstChild) L.text.removeChild(L.text.firstChild);
      lines.forEach(function (ln, i) {
        var ts = svg('tspan', { x: 0, dy: i === 0 ? 0 : (1.18 * em).toFixed(1) }, L.text);
        ts.textContent = ln.t; if (ln.b) ts.setAttribute('font-weight', '700');
        w = Math.max(w, textW(ln.t, ln.b));
      });
      L.text.setAttribute('font-size', em);
      L.w = w; L.nl = lines.length; L.h = lines.length * 1.18 * em; L.em = em;
    }
    function setLabels(list) {
      var keep = {};
      (list || []).forEach(function (def) {
        keep[def.id] = true;
        var L = labels[def.id];
        if (!L) {
          var g = svg('g', { 'class': 'b3-lab', opacity: 0 }, gLab);
          L = labels[def.id] = { g: g, path: svg('path', {}, g), text: svg('text', {}, g), side: null, y: null };
        }
        if (L.def !== def) { L.def = def; L.side = def.side || null; L.y = null; buildLabel(L); }
        L.g.setAttribute('class', 'b3-lab' + (def.theme === 'light' ? ' b3-light' : ''));
        L.alive = true;
        L.g.style.opacity = '1';
      });
      for (var id in labels) if (!keep[id]) { labels[id].alive = false; labels[id].g.style.opacity = '0'; }
      sr.textContent = (list || []).map(function (d) { return d.text; }).join('. ');
    }
    function anchorOf(def) {
      if (def.world) return def.world;
      if (def.at === 'cord') return [data.cord.end[0], data.cord.end[1], data.cord.end[2] + 1.5];
      return data.lesions[data.byId[def.at]].centroid;
    }
    var silXY = null;
    function projectSil() {
      var s = data.sil, n = s.length / 3; if (!silXY || silXY.length !== n * 2) silXY = new Float32Array(n * 2);
      var ex = cam.ex, eu = cam.eu, C = cam.C, k = cam.s, ox = Wc / 2 + cam.px, oy = Hc / 2 - cam.py, cz = (P.cut.v > 0.5 && data) ? data.slice.z : -1e4;
      var minX = 1e9, maxX = -1e9;
      for (var i = 0; i < n; i++) {
        var dx = s[i * 3] - C[0], dy = s[i * 3 + 1] - C[1], dz = s[i * 3 + 2] - C[2];
        if (s[i * 3 + 2] < cz) { silXY[i * 2] = NaN; silXY[i * 2 + 1] = NaN; continue; }
        var x = ox + (dx * ex[0] + dy * ex[1] + dz * ex[2]) * k, y = oy - (dx * eu[0] + dy * eu[1] + dz * eu[2]) * k;
        silXY[i * 2] = x; silXY[i * 2 + 1] = y; if (x < minX) minX = x; if (x > maxX) maxX = x;
      }
      return [minX, maxX];
    }
    function bandExtent(y0, y1) {
      var lo = 1e9, hi = -1e9, n = silXY.length / 2;
      for (var i = 0; i < n; i++) { var y = silXY[i * 2 + 1]; if (y >= y0 && y <= y1) { var x = silXY[i * 2]; if (x < lo) lo = x; if (x > hi) hi = x; } }
      return [lo, hi];
    }
    function layoutOverlay() {
      ov.setAttribute('viewBox', '0 0 ' + Wc + ' ' + Hc);
      var id, L, any = false, pad = 4, gap = 0.62 * em;
      for (id in labels) { any = true; if (labels[id].em !== em) buildLabel(labels[id]); }
      var ext = null;
      if (any && data && !fallbackFlat()) ext = projectSil();
      var sides = { left: [], right: [] };
      for (id in labels) {
        L = labels[id];
        var p = proj(anchorOf(L.def)); L.p = p;
        if (L.def.corner) continue;
        if (!L.side) L.side = (ext && p[0] > (ext[0] + ext[1]) / 2) ? 'right' : 'left';
        var y = clamp(p[1], pad + L.h / 2, Hc - pad - L.h / 2);
        L.ty = y; if (L.alive) sides[L.side].push(L);
      }
      // keep labels on the same side from touching
      ['left', 'right'].forEach(function (sd) {
        var arr = sides[sd].sort(function (a, b) { return a.ty - b.ty; });
        for (var it = 0; it < 4; it++) for (var i = 1; i < arr.length; i++) {
          var need = (arr[i - 1].h + arr[i].h) / 2 + 0.5 * em, d = arr[i].ty - arr[i - 1].ty;
          if (d < need) { var sh = (need - d) / 2; arr[i - 1].ty = Math.max(pad + arr[i - 1].h / 2, arr[i - 1].ty - sh); arr[i].ty = Math.min(Hc - pad - arr[i].h / 2, arr[i - 1].ty + need); }
        }
      });
      for (id in labels) {
        L = labels[id]; var pp = L.p, tx, ty, anchor, ex0, ey0, d;
        var asc = 0.72 * em;                               // cap height offset of the first baseline
        if (L.def.corner) {
          tx = L.def.corner[0] * Wc; ty = L.def.corner[1] * Hc - L.h / 2; anchor = 'start';
          ex0 = tx + Math.min(L.w, 4.2 * em); ey0 = ty - L.h / 2 - 0.35 * em;
          d = 'M' + pp[0].toFixed(1) + ' ' + pp[1].toFixed(1) + 'L' + ex0.toFixed(1) + ' ' + ey0.toFixed(1);
        } else {
          var be = (ext && silXY) ? bandExtent(L.ty - L.h / 2 - 0.3 * em, L.ty + L.h / 2 + 0.3 * em) : [pp[0], pp[0]];
          if (be[0] > be[1]) be = [pp[0] - 1.2 * em, pp[0] + 1.2 * em];
          ty = L.ty;
          if (L.side === 'left') { tx = Math.max(pad + L.w, Math.min(be[0], pp[0] - 1.2 * em) - gap); anchor = 'end'; ex0 = tx + 0.3 * em; }
          else { tx = Math.min(Wc - pad - L.w, Math.max(be[1], pp[0] + 1.2 * em) + gap); anchor = 'start'; ex0 = tx - 0.3 * em; }
          ey0 = ty - L.h / 2 + 0.59 * em;                  // leader meets the middle of the first line
          var kx = ex0 + (L.side === 'left' ? 0.55 : -0.55) * em;
          d = 'M' + pp[0].toFixed(1) + ' ' + pp[1].toFixed(1) + 'L' + kx.toFixed(1) + ' ' + ey0.toFixed(1) + 'L' + ex0.toFixed(1) + ' ' + ey0.toFixed(1);
        }
        L.path.setAttribute('d', d);
        L.text.setAttribute('text-anchor', anchor);
        L.box = L.alive ? [anchor === 'end' ? tx - L.w : tx, ty - L.h / 2, anchor === 'end' ? tx : tx + L.w, ty + L.h / 2] : null;
        L.text.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + (ty - L.h / 2 + asc + 0.09 * em).toFixed(1) + ')');
      }
      // R and L: the patient's sides, turning with the model
      var full = P.full.v, zc = mix(-34, data ? data.slice.z : 0, full), yc = mix(cam.C[1], 6, full);
      var pr = proj([mix(CTR[0] + 74, 73, full), mix(CTR[1], 6, full), zc]), pl = proj([mix(CTR[0] - 74, -77, full), mix(CTR[1], 6, full), zc]);
      var fs = (0.91 * em).toFixed(1), colRL = full > 0.5 ? '#F5F2EB' : colors.muted;
      [[tR, pr], [tL, pl]].forEach(function (a) {
        a[0].setAttribute('x', a[1][0].toFixed(1)); a[0].setAttribute('y', a[1][1].toFixed(1)); a[0].setAttribute('font-size', fs);
        var hid = false, q; for (q in labels) { var B = labels[q].box; if (B && a[1][0] > B[0] - 0.7 * em && a[1][0] < B[2] + 0.7 * em && a[1][1] > B[1] - 0.5 * em && a[1][1] < B[3] + 0.5 * em) hid = true; }   // never on top of a label
        a[0].setAttribute('fill', colRL); a[0].setAttribute('opacity', hid ? 0 : (a[1][2] < -8 && full < 0.5) ? 0.5 : 1);
      });
    }

    /* ---------- fallback: a still image with the same labels, when WebGL is not available */
    var stillImg = null, mriImg = null, mriClip = null, dots = [], ringEl = null;
    function fallbackFlat() { return fallback; }
    function initFallback() {
      fallback = true; canvas.style.display = 'none';
      stillImg = document.createElement('img'); stillImg.className = 'b3-still'; stillImg.alt = preset.label;
      stillImg.src = opts.still || (window.CONSULT && window.CONSULT.url ? window.CONSULT.url('img/b3d_still.webp') : 'img/b3d_still.webp');
      root.insertBefore(stillImg, ov);
      if (data) {
        mriClip = document.createElement('div'); mriClip.className = 'b3-clip';
        mriImg = document.createElement('img'); mriImg.className = 'b3-mri'; mriImg.alt = ''; mriImg.src = data.slice.img; mriClip.appendChild(mriImg); root.insertBefore(mriClip, ov);
        for (var i = 0; i < nLes; i++) dots.push(svg('circle', { 'class': 'b3-dot', opacity: 0 }, gDots));
        ringEl = svg('circle', { 'class': 'b3-ring', opacity: 0 }, gRing);
      }
    }
    function fallbackStep() {
      // camera: the still's own view, except for the pure axial slice
      var ax = st.full > 0.5;
      P.az.v = ax ? 0 : STILL.az; P.el.v = ax ? -90 : STILL.el; P.span.v = ax ? st.span : STILL.span; P.panx.v = 0; P.pany.v = 0;
      P.cx.v = ax ? st.ctr[0] : CTR[0]; P.cy.v = ax ? st.ctr[1] : CTR[1]; P.cz.v = ax ? st.ctr[2] : CTR[2];
      ['az', 'el', 'span', 'panx', 'pany', 'cx', 'cy', 'cz', 'full'].forEach(function (k) { P[k].dur = 0; }); P.full.v = st.full;
      needDraw = true;
    }
    function drawFallback() {
      if (!data) return;
      var ax = st.full > 0.5, sl = data.slice;
      stillImg.style.opacity = ax ? '0' : '1';
      var a = proj([sl.x1, sl.y1, sl.z]), b = proj([sl.x0, sl.y0, sl.z]);
      mriImg.style.left = a[0] + 'px'; mriImg.style.top = a[1] + 'px'; mriImg.style.width = (b[0] - a[0]) + 'px'; mriImg.style.height = (b[1] - a[1]) + 'px';
      mriImg.style.opacity = ax ? '1' : '0';
      for (var i = 0; i < nLes; i++) {
        var l = data.lesions[i], p = proj(l.centroid), vis = ax ? 0 : lesionVis(st, i), dim = (st.focus && l.id !== st.focus) ? 0.35 : 1;
        dots[i].setAttribute('cx', p[0].toFixed(1)); dots[i].setAttribute('cy', p[1].toFixed(1)); dots[i].setAttribute('r', Math.max(3, l.r * cam.s).toFixed(1));
        dots[i].style.opacity = String(vis * dim);
      }
      var lc = proj(data.lesions[data.byId.mlf].centroid);
      ringEl.setAttribute('cx', lc[0].toFixed(1)); ringEl.setAttribute('cy', lc[1].toFixed(1)); ringEl.setAttribute('r', (6.2 * cam.s).toFixed(1));
      ringEl.style.opacity = ax ? '1' : '0';
    }

    /* ---------- step buttons (mouse use) */
    var ctl = null, btns = [];
    function updateButtons() { for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', i === cur ? 'true' : 'false'); }
    function buildControls() {
      if (steps < 1 || opts.controls === false) return;
      ctl = document.createElement('div'); ctl.className = 'b3-ctl'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Steps of this figure');
      for (var i = 0; i <= steps; i++) (function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'b3-btn'; b.textContent = String(n + 1);
        b.setAttribute('aria-label', 'Step ' + (n + 1) + ' of ' + (steps + 1));
        b.addEventListener('click', function (e) { e.stopPropagation(); apply(n, false); });
        ctl.appendChild(b); btns.push(b);
      })(i);
      root.appendChild(ctl);
    }

    /* ---------- size, loop, interaction */
    var lastRectW = -1, lastCheck = 0, visible = true, io = null, ro = null;
    function resize() {
      var w = root.clientWidth, h = root.clientHeight;
      if (!h && w) { h = Math.round(w / ASPECT); root.style.height = h + 'px'; }
      var fsz = parseFloat(getComputedStyle(root).fontSize) || 22;
      var rect = root.getBoundingClientRect(), scale = w > 0 ? rect.width / w : 1;
      var dpr = Math.min(window.devicePixelRatio || 1, 2) * (scale > 0 ? scale : 1);
      var bw = Math.max(2, Math.min(2400, Math.round(w * dpr))), bh = Math.max(2, Math.min(2400, Math.round(h * dpr)));
      var changed = (w !== Wc || h !== Hc || fsz !== em);
      Wc = w; Hc = h; em = fsz; lastRectW = rect.width;
      if (!fallback && (canvas.width !== bw || canvas.height !== bh)) { canvas.width = bw; canvas.height = bh; changed = true; }
      if (changed) {
        if (preset.states[cur].span === 'slice') { st = resolve(cur); P.span.v = P.span.to = st.span; }
        needDraw = true;
      }
    }
    function checkVisible(now) {
      if (now - lastCheck < 400) return; lastCheck = now;
      var rect = root.getBoundingClientRect();
      if (Math.abs(rect.width - lastRectW) > 0.5 || root.clientWidth !== Wc || root.clientHeight !== Hc) resize();
      var vis = rect.width > 1 && rect.height > 1 && !document.hidden && onScreen;
      if (vis) { var cs = getComputedStyle(root); if (cs.visibility === 'hidden') vis = false; }
      if (vis && !visible) needDraw = true;
      visible = vis;
    }
    var onScreen = true;
    function frame(now) {
      rafId = 0;
      if (!el.isConnected) { running = false; return; }
      var dt = Math.min(100, now - lastNow); lastNow = now;
      checkVisible(now);
      var moving = advance(now);
      if (st.spin && !reduce && !dragging && now > spinHold && visible && !fallback) { P.az.v += dt * 0.0085; P.az.from = P.az.to = P.az.v; moving = true; }
      if ((moving || needDraw) && visible && Wc > 1) {
        needDraw = false;
        updateCam();
        if (fallback) drawFallback(); else draw(now);
        layoutOverlay();
      }
      rafId = requestAnimationFrame(frame);
    }
    function wake() { needDraw = true; if (!rafId && el.isConnected) { running = true; lastNow = performance.now(); rafId = requestAnimationFrame(frame); } }

    var drag = null;
    function onDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; dragging = true; canvas.classList.add('b3-drag');
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
      ['az', 'el'].forEach(function (k) { P[k].dur = 0; P[k].from = P[k].to = P[k].v; });
      wake();
    }
    function onMove(e) {
      if (!drag) return;
      var rect = root.getBoundingClientRect(), k = (rect.width > 0 && Wc > 0) ? Wc / rect.width : 1;
      var dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k; drag.x = e.clientX; drag.y = e.clientY;
      P.az.v += dx * 0.42; P.az.from = P.az.to = P.az.v;
      P.el.v = clamp(P.el.v + dy * 0.42, -89, 89); P.el.from = P.el.to = P.el.v;
      needDraw = true;
    }
    function onUp() {
      if (!drag) return; drag = null; dragging = false; canvas.classList.remove('b3-drag');
      spinHold = performance.now() + 4000;
    }
    function onDbl(e) { e.preventDefault(); e.stopPropagation(); apply(cur, false); }
    function stop(e) { e.stopPropagation(); }

    root.appendChild(canvas); root.appendChild(ov); root.appendChild(sr);
    if (!initGL()) initFallback();
    buildControls();
    resize();
    if (!fallback) {
      canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp);
      canvas.addEventListener('dblclick', onDbl); canvas.addEventListener('click', stop);
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; initFallback(); fallbackStep(); wake(); });
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { resize(); wake(); }); ro.observe(root); }
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (en) { onScreen = en[en.length - 1].isIntersecting; lastCheck = 0; wake(); }); io.observe(root); }
    window.addEventListener('resize', onWinResize);
    function onWinResize() { if (!el.isConnected) { window.removeEventListener('resize', onWinResize); return; } resize(); wake(); }
    apply(0, true);
    wake();

    el.__api = {
      steps: steps,
      setStep: function (n) { n = Math.round(+n) || 0; n = clamp(n, 0, steps); if (n === cur && !opts.always) { wake(); return; } apply(n, false); },
      destroy: function () {
        if (rafId) cancelAnimationFrame(rafId); rafId = 0; running = false;
        if (ro) ro.disconnect(); if (io) io.disconnect(); window.removeEventListener('resize', onWinResize);
        if (gl) { var lc = gl.getExtension('WEBGL_lose_context'); if (lc) lc.loseContext(); gl = null; }
        if (root.parentNode) root.parentNode.removeChild(root);
        delete el.__api; delete el.__b3;
      }
    };
    // for tests and for the still image: direct access to the view
    el.__b3 = {
      wake: wake,
      view: function (o) { for (var k in o) if (P[k]) { P[k].v = P[k].from = P[k].to = o[k]; P[k].dur = 0; } needDraw = true; wake(); },
      state: function () { var o = { step: cur, fallback: fallback }; for (var k in P) o[k] = P[k].v; return o; },
      project: function (p) { updateCam(); return proj(p); },
      hold: function (ms) { spinHold = performance.now() + ms; }
    };
  }

  window.WIDGETS = window.WIDGETS || [];
  window.WIDGETS.push(function mountAll(root) {
    var els = (root || document).querySelectorAll('[data-anim="brain3d-ino"]');
    for (var i = 0; i < els.length; i++) {
      if (els[i].__api) { if (els[i].__b3) els[i].__b3.wake(); continue; }
      mount(els[i]);
    }
  });
})();
