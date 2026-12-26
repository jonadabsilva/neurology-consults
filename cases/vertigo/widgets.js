/* Animated figures of case vertigo, "The room won't stop spinning" (Daniel Park, 61 y).
   Kinds, in the order of the lesson:
     1 vertigo-map      timing and triggers: the room places five people on a map of dizziness            (predict, then test)
     2 vertigo-shake    everybody shakes the head: the reflex that holds a picture still                  (do it yourself)
     3 vertigo-hints    the lab: three patients, three tests at once, ear or brain                        (predict, then test)
     4 vertigo-misses   his scans of one place, and how many strokes each test finds                      (predict, then test)
     5 vertigo-danger   how long do we watch? the days on which a cerebellar infarct swells               (predict, then test)
     6 vertigo-watch    the second day in intensive care, check by check, beside the card on his monitor  (say "now")
     7 vertigo-box      the tight box: his hours 11 to 70, and three ways to make room                    (predict, then test)
   Head impulse, nystagmus, cover test, sitting, the arc, the artery and the swelling are drawn by the kits, with options in teach.js.
   Built on window.AnatomyKit (docs/ANATOMY.md: steps, captions, buttons, reduced motion), window.RigKit and window.EyeKit (faces, bodies, eyes) and engine/brain3d.js.
   Sides: the patient's RIGHT is on the LEFT of every picture. Numbers: dossiers/vertigo.facts.md, dossiers/vertigo.md, the measurements of the imaging notes.
   Contract: DESIGN.md section 8. The captions carry the sources. Sources of this file: work/vertigo/fig/src, built by build.sh: do not edit the built file. */
(function () {
  'use strict';
  /* four papers these figures quote and refs.js does not hold (fields from PubMed, 24 Dec 2026) */
  if (window.CASEPACK) window.CASEPACK({ id: 'vertigo', refs: {
    Shah2023b: { pmid: '35876220', doi: '10.1111/acem.14561', au: ['Shah VP', 'Oliveira J E Silva L', 'Farah W'], n: 10, title: 'Diagnostic accuracy of neuroimaging in emergency department patients with acute vertigo or dizziness: A systematic review and meta-analysis for the guidelines for reasonable and appropriate care in the emergency department', j: 'Acad Emerg Med', y: 2023, v: '30', i: '5', p: '517-530' },
    Collewijn2000: { pmid: '10899212', doi: '10.1152/jn.2000.84.1.376', au: ['Collewijn H', 'Smeets JB'], n: 2, title: 'Early components of the human vestibulo-ocular response to head rotation: latency and gain', j: 'J Neurophysiol', y: 2000, v: '84', i: '1', p: '376-89' },
    Carl1987: { pmid: '3585475', doi: '10.1152/jn.1987.57.5.1446', au: ['Carl JR', 'Gellman RS'], n: 2, title: 'Human smooth pursuit: stimulus-dependent responses', j: 'J Neurophysiol', y: 1987, v: '57', i: '5', p: '1446-63' },
    Sadeghi2007: { pmid: '17122313', doi: '10.1152/jn.00829.2006', au: ['Sadeghi SG', 'Minor LB', 'Cullen KE'], n: 3, title: 'Response of vestibular-nerve afferents to active and passive rotations under normal conditions and after unilateral labyrinthectomy', j: 'J Neurophysiol', y: 2007, v: '97', i: '2', p: '1503-14' }
  } });
  var K = window.AnatomyKit;
  if (!K || !K.define) return;                                               /* the figures need engine/anatomy.js */
  var C = K.C, S = K.S, H = K.H, mix = K.mix, r1 = K.r1, r2 = K.r2, clamp = K.clamp, lerp = K.lerp, wrap = K.wrap;
  /* his scans, as measured by the imaging agents (work/img_mr, work/img_ct). One place for every volume and width in the figures */
  var SCAN = { v46: 28, v60: 37, fv0: '8', fv60: '1.5', tv0: '5', tv46: '6', tv60: '12', tv70: '7', hu: 21, huN: 31 };

  /* ---------------------------------------------------------------- helpers */
  function cite(s) { var T = window.CONSULT && window.CONSULT.H; return T ? T(s) : String(s).replace(/\s*\[@[^\]]*\]/g, ''); }   /* numbered by the app; dropped when a figure runs alone */
  function cap(s) { return function (p) { return cite(typeof s === 'function' ? s(p) : s); }; }
  function mj(t) { t = clamp(t, 0, 1); return t * t * t * (10 - 15 * t + 6 * t * t); }                                             /* minimum-jerk step, 0 to 1 */
  function ramp(t, a, d) { return mj((t - a) / d); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function txt(f, x, y, s, o) { o = o || {}; return S('text', { x: r1(x), y: r1(y), class: ['', o.b && 'ak-b', o.mid && 'ak-mid', o.end && 'ak-end', o.halo && 'ak-halo', o.num && 'ak-num', o.ser && 'ak-ser', o.cls].filter(Boolean).join(' '), style: 'font-size:' + (o.z || 20) + 'px;fill:' + (o.c || (o.s ? C.muted : C.ink)) + (o.st || ''), text: s }, o.p || f.ov); }
  function para(f, x, y, w, s, o) { o = o || {}; var g = S('g', { class: 'ak-fade' }, o.p || f.ov), z = o.z || 20; g.lines = wrap(s, w, z, o.b).map(function (q, i) { return txt(f, x, y + i * Math.round(z * 1.27), q, Object.assign({}, o, { p: g })); }); g.h = g.lines.length * Math.round(z * 1.27); return g; }
  function reword(f, g, x, y, w, s, o) { if (g.__s === s) return g; while (g.firstChild) g.removeChild(g.firstChild); g.__s = s; var z = o.z || 20; wrap(s || '', w, z, o.b).forEach(function (q, i) { if (q) txt(f, x, y + i * Math.round(z * 1.27), q, Object.assign({}, o, { p: g })); }); return g; }
  function on(e, v) { e.style.opacity = v === true ? 1 : v || 0; }
  function ln(p, x0, y0, x1, y1, c, w, dash) { return S('path', { d: 'M' + r1(x0) + ' ' + r1(y0) + 'L' + r1(x1) + ' ' + r1(y1), stroke: c || C.hair, 'stroke-width': w || 1.5, fill: 'none', 'stroke-dasharray': dash, 'stroke-linecap': dash ? 'butt' : 'round' }, p); }
  function tick(p, x, y, s, c) { return S('path', { d: 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(s * .36) + ' ' + r1(s * .4) + 'l' + r1(s * .62) + ' ' + r1(-s * .9), fill: 'none', stroke: c || C.blue, 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p); }
  function cross(p, x, y, s, c) { return S('path', { d: 'M' + r1(x) + ' ' + r1(y - s / 2) + 'l' + s + ' ' + s + 'm0 ' + -s + 'l' + -s + ' ' + s, fill: 'none', stroke: c || C.g3, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, p); }
  function arrow(p, pts, c, w, L) { var q = K.sampleSpline(pts), a = q[q.length - 4] || q[0], b = q[q.length - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), g = S('g', null, p), e = [b[0] - Math.cos(an) * (L || 13) * .7, b[1] - Math.sin(an) * (L || 13) * .7]; S('path', { d: K.poly(q.slice(0, -3).concat([e])), fill: 'none', stroke: c, 'stroke-width': w || 3, 'stroke-linecap': 'round' }, g); S('path', { d: K.head(b[0], b[1], an, L || 14, (L || 14) * .45), fill: c }, g); return g; }

  /* real buttons over the drawing: an HTML layer that scales with the picture */
  function css() {
    if (document.getElementById('vx-css')) return; var s = document.createElement('style'); s.id = 'vx-css';
    s.textContent = '.vx-ov{position:absolute;left:0;top:0;width:100%;pointer-events:none}.vx-ov>*{position:absolute}'
      + '.vx-b{-webkit-appearance:none;appearance:none;box-sizing:border-box;margin:0;padding:0 .5em;min-height:0;min-width:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);font:400 1em/1.12 Arial,Helvetica,sans-serif;letter-spacing:0;text-transform:none;text-align:center;box-shadow:none;cursor:pointer;pointer-events:auto;transition:opacity .4s cubic-bezier(.22,1,.36,1)}'
      + '.vx-b.l{text-align:left}.vx-b.t{border-color:transparent;background:transparent;padding:0;text-align:left;font-weight:700}.vx-b.t:hover{border-color:transparent;text-decoration:underline;text-underline-offset:.2em}.vx-b.t[aria-pressed="true"]{background:transparent;border-color:transparent;color:var(--nv-navy,#0F2B4C)}.vx-b:hover{border-color:var(--nv-navy,#0F2B4C)}.vx-b[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}.vx-b[disabled]{cursor:default}.vx-b.off{opacity:0;pointer-events:none;visibility:hidden}'
      + '.vx-b:focus-visible,.vx-ov input:focus-visible{outline:3px solid var(--nv-blue,#0072B2);outline-offset:2px}'
      + '.vx-r{-webkit-appearance:none;appearance:none;margin:0;background:transparent;cursor:pointer;pointer-events:auto}.vx-r.off{visibility:hidden;pointer-events:none}'
      + '.vx-r::-webkit-slider-runnable-track{height:100%;background:transparent}.vx-r::-moz-range-track{height:100%;background:transparent}'
      + '.vx-r::-webkit-slider-thumb{-webkit-appearance:none;width:.8em;height:1.9em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px;margin-top:0}.vx-r::-moz-range-thumb{width:.8em;height:1.9em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}'
      + '.vx-r.q::-webkit-slider-thumb{background:var(--nv-blue,#0072B2)}.vx-r.q::-moz-range-thumb{background:var(--nv-blue,#0072B2)}'
      + '@media (prefers-reduced-motion:reduce){.vx-b{transition:none}}';
    document.head.appendChild(s);
  }
  function layer(f) {
    if (f.vx) return f.vx; css(); var svg = f.root.ownerSVGElement, w = svg.parentNode, W = f.L.W, Ht = f.L.H; w.style.containerType = 'inline-size';
    var d = f.vx = H('div', { class: 'vx-ov', style: 'aspect-ratio:' + W + '/' + Ht + ';font-size:' + r2(2000 / W) + 'cqw' }); w.insertBefore(d, svg.nextSibling); return d;
  }
  function place(f, e, x, y, w, h) { e.style.left = r2(x / f.L.W * 100) + '%'; e.style.top = r2(y / f.L.H * 100) + '%'; e.style.width = r2(w / f.L.W * 100) + '%'; e.style.height = r2(h / f.L.H * 100) + '%'; return e; }
  /* z = type size in drawing units (20 = the layer's 1em) */
  function button(f, x, y, w, h, label, fn, o) {
    o = o || {}; var b = H('button', { type: 'button', class: 'vx-b' + (o.l ? ' l' : '') + (o.t ? ' t' : ''), text: label, 'aria-label': o.aria }, layer(f)); if (o.z) b.style.fontSize = o.z / 20 + 'em'; if (o.toggle !== false) b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function (e) { e.stopPropagation(); fn(b); if (e.detail) b.blur(); }); place(f, b, x, y, w, h);
    b.press = function (v) { b.setAttribute('aria-pressed', String(!!v)); }; b.show = function (v) { b.classList.toggle('off', !v); b.tabIndex = v ? 0 : -1; }; return b;
  }
  function range(f, x, y, w, h, lo, hi, step, label, fn, cls) {
    var i = H('input', { type: 'range', min: lo, max: hi, step: step, 'aria-label': label, class: 'vx-r' + (cls ? ' ' + cls : '') }, layer(f)); i.addEventListener('input', function (e) { e.stopPropagation(); fn(+i.value); }); ['click', 'pointerdown'].forEach(function (t) { i.addEventListener(t, function (e) { e.stopPropagation(); }); }); place(f, i, x, y, w, h);
    i.addEventListener('change', function () { i.blur(); }); i.show = function (v) { i.classList.toggle('off', !v); i.tabIndex = v ? 0 : -1; }; return i;
  }
  /* one running loop per figure */
  function run(f, cb, still) { if (f.lp) { f.lp.stop(); f.lp = null; } if (!cb) return; if (f.o.at != null) { cb(+f.o.at, true); return; } if (K.still()) { cb(still == null ? 1e3 : still, true); return; } f.lp = f.loop(function (t) { cb(t, false); }); }

  /* a face in a window with soft edges. k = px per head unit (0.12 mm), vy = height of the head shown in the middle */
  function face(f, parent, who, x, y, w, h, k, vy, o) {
    var id = K.uid('m'), E = S('defs', null, parent), m = function (n, at, a) { var g = S('linearGradient', Object.assign({ id: id + n + 'g', gradientUnits: 'userSpaceOnUse' }, at), E); [[0, 0], [a / 2, .5], [a, 1], [1 - a, 1], [1 - a / 2, .5], [1, 0]].forEach(function (s) { S('stop', { offset: r2(s[0]), 'stop-color': '#fff', 'stop-opacity': s[1] }, g); }); var q = S('mask', { id: id + n, maskUnits: 'userSpaceOnUse', x: x, y: y, width: w, height: h }, E); S('rect', { x: x, y: y, width: w, height: h, fill: 'url(#' + id + n + 'g)' }, q); return 'url(#' + id + n + ')'; };
    o = o || {}; var g = S('g', { mask: m('h', { x1: x, y1: 0, x2: x + w, y2: 0 }, (o.fx || 24) / w) }, parent), g2 = S('g', { mask: m('v', { x1: 0, y1: y, x2: 0, y2: y + h }, (o.fy || 24) / h) }, g), cam = S('g', { transform: 'translate(' + r1(x + w / 2) + ' ' + r1(y + h / 2 - vy * k) + ') scale(' + r2(k * 1e3) / 1e3 + ')' }, g2);
    var hd = window.RigKit.Head(cam, who, { mode: 'rig', glasses: false, body: !!o.body, wear: 'gown' }), last = '';
    /* st: yaw, eyes { rH, lH, rV, lV, tor } in degrees, + = toward the patient's left, up */
    return { cam: cam, head: hd, at: function (hx, hy) { return [x + w / 2 + hx * k, y + h / 2 + (hy - vy) * k]; }, set: function (st) { var e = st.eyes || {}, s = [st.yaw, e.rH, e.lH, e.rV, e.lV, e.tor, st.c].map(function (v) { return Math.round((v || 0) * 50); }).join(); if (s === last) return; last = s; hd.set({ yaw: st.yaw || 0, eyes: { rH: e.rH || 0, lH: e.lH || 0, rV: e.rV || 0, lV: e.lV || 0, tor: e.tor || 0 }, R: { c: st.c || 0, pup: .84 }, L: { c: st.c || 0, pup: .84 } }); } };
  }
  /* the people of these figures. B, C and the others are invented for comparison and belong to no other case */
  function people() {
    var R = window.RigKit; if (!R) return null; var Q = R.PEOPLE, mk = function (o) { return R.personOf({ person: o }); };
    return people.p || (people.p = { A: Q.vertigo,
      B: mk({ sex: 'f', age: 44, skin: Q.mg.skin, hair: Q.cvst.hair, iris: 'green', browCol: '#6A4A33', style: 'tied', wear: 'gown', face: { fw: .97, full: .25 }, eye: { type: 'std', tilt: 1, open: 1.02, size: 1.1 }, nose: { w: .92, l: 1 }, lines: { nl: .3, crow: .3, under: .3 } }),
      C: mk({ sex: 'm', age: 72, skin: Q.nmdar.skin, hair: Q.mg.hair, iris: 'brown', browCol: '#8E877E', style: 'crew', beard: 'stubble', wear: 'gown', face: { fw: 1.0, jw: 1.02, zy: .3 }, eye: { type: 'hood', open: 1, size: 1.08 }, brow: { th: 1.15 }, nose: { w: 1.1, l: 1.02, wing: 1.1 }, lines: { forehead: .7, crow: .8, nl: .8, under: .8 } }) });
  }
  /* one head impulse, degrees at time t (s) for a turn toward sd (-1 = the patient's right). gain: 1 = the reflex works */
  var HIT = { amp: 17, dur: .16, lat: .0086, sac: .24, T: .6 };
  function impulse(t, sd, gain) { var h = HIT.amp * mj(t / HIT.dur), e = -HIT.amp * gain * mj((t - HIT.lat) / HIT.dur), left = HIT.amp * (1 - gain), D = .03 + .0022 * left, s = left > 1.2 ? mj((t - HIT.sac) / D) : 0; e -= left * s; return { head: sd * h, eye: sd * e, gaze: sd * (h + e), sac: left > 1.2 && t >= HIT.sac && t <= HIT.sac + D }; }

  /* ==================================================================== 1. vertigo-map
     Five people who all say "dizzy". Left: how dizzy each one was over the last 24 hours, with a mark for what they did. Right: a map with two questions.
     The room places them (click a person, then a corner), then the steps put each line where it belongs. The lines are drawn, not measured. */
  (function () {
    var NOW = 18.6, bell = function (h, c, w) { return Math.exp(-Math.pow((h - c) / w, 2)); };
    /* t = clock time of the day, negative = yesterday evening */
    var WHO = [
      { k: 'A', p: 'a', cell: 0, t: 'Twenty seconds of spinning each time she rolls over in bed', m: [-1.2, 3.3, 6.4], f: function (t) { return .95 * Math.max(bell(t, -1.2, .1), bell(t, 3.3, .1), bell(t, 6.4, .1)); } },
      { k: 'B', p: 'b', cell: 0, t: 'Light-headed on standing up, well again after sitting down', m: [7.2, 9.6, 12.8, 16.4], f: function (t) { return .5 * Math.max(bell(t, 7.2, .22), bell(t, 9.6, .22), bell(t, 12.8, .22), bell(t, 16.4, .22)); } },
      { k: 'C', p: 'c', cell: 1, t: 'Three hours of spinning with a roaring ear, the fourth time this year', m: [], f: function (t) { return .85 * smooth((t - 10.6) / .5) * (1 - smooth((t - 13) / 1)); } },
      { k: 'D', p: 'd', cell: 2, t: 'Unsteady since a double dose of a seizure tablet last night', m: [-3.4], f: function (t) { return .5 * smooth((t + 3) / 4); } },
      { k: 'E', p: 'e', cell: 3, t: 'Daniel: spinning since 8:00. Every movement makes it worse', m: [13.8, 15.2, 17.25, 18.25], f: function (t) { return t < 8 ? 0 : .5 * smooth((t - 8) / .12) + .42 * Math.max(bell(t, 13.8, .28), bell(t, 15.2, .28), bell(t, 17.25, .28), bell(t, 18.25, .22)); } }];
    var CELL = [
      { t: 'Set off the spell yourself', s: 'Lay her down, head turned. Take the pressure standing.' },
      { t: 'The story, the hearing, the vessels', s: 'Migraine, Ménière disease, or a brief loss of blood flow.' },
      { t: 'A drug level, alcohol, an injury', s: '' },
      { t: 'The three eye tests, then sit him up', s: 'An ear that fell silent, or a stroke.' }];
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 1010 : 566);
      return nar ? { W: W, H: H, nar: nar, rx: 0, ry: 34, rh: 92, tx: 560, tw: 430, th: 52, wt: 480, mx: 190, my: 560, cw: 400, ch: 212 } : { W: W, H: H, rx: 0, ry: 36, rh: 106, tx: 330, tw: 290, th: 62, wt: 268, mx: 850, my: 44, cw: 296, ch: 252 };
    }
    function line(q, w, h) { var a = [], n = 340; for (var i = 0; i <= n; i++) { var t = NOW - 24 + 24 * i / n; a.push([i / n * w, h - q.f(t) * h]); } return a; }
    function trace(p, q, w, h) {
      var P = line(q, w, h), g = S('g', null, p); S('path', { d: K.poly(P) + 'L' + w + ' ' + h + 'L0 ' + h + 'Z', fill: C.sky, 'fill-opacity': .3 }, g); S('path', { d: 'M0 ' + h + 'H' + w, stroke: C.g3, 'stroke-width': 1.5 }, g);
      S('path', { d: K.poly(P), fill: 'none', stroke: C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); q.m.forEach(function (t) { var x = r1((t - NOW + 24) / 24 * w); S('path', { d: 'M' + x + ' ' + (h + 4) + 'l-6 11h12Z', fill: C.navy }, g); }); return g;
    }
    function build(f) {
      var L = f.L, g = f.layer('list'); f.user = { sel: null, put: {} };
      txt(f, L.tx, 20, 'the last 24 hours', { s: 1 }); txt(f, L.tx + L.tw, 20, 'now', { s: 1, end: 1 });
      f.bar = S('rect', { x: L.rx, width: 4, height: L.rh - 22, fill: C.navy, opacity: 0 }, g);
      f.row = WHO.map(function (q, i) {
        var y = L.ry + i * L.rh, w = S('g', null, g); if (i) ln(g, L.rx, y, L.tx + L.tw, y); txt(f, L.rx + 14, y + 42, q.k, { p: w, ser: 1, z: 30, c: C.navy }); para(f, L.rx + 48, y + 32, L.wt - 6, q.t, { p: w, z: 20 });
        trace(S('g', { transform: 'translate(' + L.tx + ' ' + (y + 18) + ')' }, w), q, L.tw, L.th);
        q.y = y; return w;
      });
      ln(g, L.rx, L.ry + 5 * L.rh, L.tx + L.tw, L.ry + 5 * L.rh);
      /* the map */
      var m = f.layer('map'), X = [L.mx, L.mx + L.cw + 14], Y = [L.my, L.my + L.ch + 14]; f.X = X; f.Y = Y;
      ['It comes in spells', 'It does not stop'].forEach(function (s, i) { txt(f, X[i] + 14, L.my - 16, s, { b: 1, c: C.navy, z: 24 }); });
      [['Something sets it off', 'a movement, standing up, a drug'], ['Nothing sets it off', '']].forEach(function (s, i) { var a = para(f, X[0] - 150, Y[i] + 34, 132, s[0], { b: 1, c: C.navy, z: 22 }); if (s[1]) para(f, X[0] - 150, Y[i] + 34 + a.lines.length * 28 + 4, 132, s[1], { s: 1 }); });
      ln(m, X[0] - 150, L.my, X[1] + L.cw, L.my, C.navy, 3); ln(m, X[0] - 150, Y[1] - 7, X[1] + L.cw, Y[1] - 7); ln(m, X[1] - 7, L.my, X[1] - 7, Y[1] + L.ch); ln(m, X[0] - 7, L.my, X[0] - 7, Y[1] + L.ch); ln(m, X[0] - 150, Y[1] + L.ch, X[1] + L.cw, Y[1] + L.ch, C.navy, 3);
      f.at = [[X[0], Y[0]], [X[0], Y[1]], [X[1], Y[0]], [X[1], Y[1]]];
      f.test = CELL.map(function (c, i) { var q = f.at[i], last = i === 3, g2 = S('g', { class: 'ak-fade' }, f.ov), y = q[1] + (i === 0 ? 150 : 96), a = para(f, q[0] + 14, y + 22, L.cw - 26, c.t, { p: g2, b: 1, z: 22, c: last ? C.blue : C.navy }); if (c.s) para(f, q[0] + 14, y + 22 + a.lines.length * 28, L.cw - 26, c.s, { p: g2, s: !last }); return g2; });
      f.chips = S('g', null, f.ov);
      /* the line that travels to its corner */
      var t = f.layer('move'), k = f.k = L.nar ? .66 : .84, used = [0, 0, 0, 0];
      f.go = WHO.map(function (q) { var c = f.at[q.cell], j = used[q.cell]++, g2 = S('g', null, t); q.to = [c[0] + 50, c[1] + 22 + j * 66]; trace(g2, q, L.tw, L.th); var w = S('g', null, g2); txt(f, -42, 44, q.k, { p: w, ser: 1, z: 34, c: C.navy }); g2.nm = w; if (q.k === 'E') { f.floor = S('path', { d: 'M' + r1((8.3 - NOW + 24) / 24 * L.tw) + ' ' + L.th * .5 + 'H' + L.tw, stroke: C.crimson, 'stroke-width': 4 }, g2); } return g2; });
      f.fl0 = S('path', { d: 'M' + r1(L.tx + (8.3 - NOW + 24) / 24 * L.tw) + ' ' + (WHO[4].y + 18 + L.th * .5) + 'H' + (L.tx + L.tw), stroke: C.crimson, 'stroke-width': 4, opacity: 0 }, f.layer('floor'));
      /* what the room can click */
      f.rb = WHO.map(function (q, i) { return button(f, L.rx, q.y + 4, L.tx + L.tw, L.rh - 8, '', function () { f.user.sel = f.user.sel === i ? null : i; draw(f, f.params); }, { t: 1, toggle: false, aria: 'Person ' + q.k + ': ' + q.t }); });
      f.cb = f.at.map(function (c, i) { return button(f, c[0], c[1], L.cw, L.ch, '', function () { if (f.user.sel == null) return; f.user.put[f.user.sel] = i; f.user.sel = null; draw(f, f.params); }, { t: 1, toggle: false, aria: ['Spells, set off by something', 'Spells, set off by nothing', 'Does not stop, set off by something', 'Does not stop, set off by nothing'][i] }); });
    }
    function draw(f, p) {
      var L = f.L, U = f.user;
      WHO.forEach(function (q, i) { var t = p[q.p], g = f.go[i], x = lerp(L.tx, q.to[0], t), y = lerp(q.y + 18, q.to[1], t), s = lerp(1, f.k, t); g.setAttribute('transform', 'translate(' + r1(x) + ' ' + r1(y) + ') scale(' + r2(s) + ')'); g.setAttribute('opacity', t > .01 ? 1 : 0); g.nm.setAttribute('opacity', r2(t)); f.row[i].setAttribute('opacity', r2(1 - .62 * t)); });
      f.floor.setAttribute('opacity', p.floor > .5 ? 1 : 0); f.fl0.setAttribute('opacity', p.floor > .5 ? 1 : 0);
      f.test.forEach(function (g) { on(g, p.test > .5); });
      f.bar.setAttribute('opacity', U.sel == null ? 0 : 1); if (U.sel != null) f.bar.setAttribute('y', WHO[U.sel].y + 11);
      while (f.chips.firstChild) f.chips.removeChild(f.chips.firstChild); var n = [0, 0, 0, 0];
      Object.keys(U.put).forEach(function (i) { var c = U.put[i], q = WHO[i], done = p[q.p] > .5; if (done && c === q.cell) return; var x = f.at[c][0] + L.cw - 30 - 38 * n[c]++, y = f.at[c][1] + L.ch - 16, g = S('g', { opacity: done ? .45 : 1 }, f.chips); S('rect', { x: x - 15, y: y - 24, width: 30, height: 32, fill: done ? 'none' : C.white, stroke: C.navy, 'stroke-width': 1.5 }, g); txt(f, x, y, q.k, { p: g, b: 1, mid: 1, z: 22, c: C.navy }); if (done) cross(g, x - 9, y - 8, 18, C.g3); });
    }
    K.define('vertigo-map', {
      ms: 850, narrow: [1000, 1010], lay: lay, fixLabels: false, params: { a: 0, b: 0, c: 0, d: 0, e: 0, floor: 0, test: 0 }, snap: ['floor', 'test'],
      aria: 'Five people with dizziness, each with a line for the last 24 hours. Beside them a map with four corners: spells or without a break, set off by something or by nothing.',
      build: build, draw: draw,
      story: function () {
        return [
          { cap: cap('Five people say the same word. The line shows how dizzy each one was, the marks show what they were doing. Click a person, then a corner of the map.') },
          { a: 1, b: 1, cap: cap('A and B: something starts every spell, and between the spells the line is at zero.') },
          { c: 1, cap: cap('C: at zero between the spells as well, but nothing starts them. A brief loss of blood flow to the back of the brain also looks like this.') },
          { d: 1, cap: cap('D: it does not stop, and there is a reason that came first. Ask for tablets, alcohol and a blow to the head.') },
          { e: 1, floor: 1, cap: cap('Daniel. Every movement makes it worse, but the line never comes back to zero. Worse with movement is not the same as set off by movement.') },
          { test: 1, cap: cap('Each corner has its own test. The three eye tests belong here only: dizzy at this moment, without a break, with nystagmus, the beating of the eyes [@Edlow2023].') }];
      }
    });
  })();

  /* ==================================================================== 2. vertigo-shake
     The reflex, felt by everybody in the room: read a line while the head shakes, then while the line shakes. Then the two times behind it. */
  (function () {
    var LINE = 'bean soup · rice · pickled cabbage · barley tea', HZ = 2.4;
    function lay(o) { var W = o.w || 1456, nar = W < 1200; return { W: W, H: o.h || (nar ? 470 : 500), nar: nar, z: nar ? 38 : 56, y: nar ? 128 : 133, dy: nar ? 110 : 128, amp: nar ? 62 : 108 }; }
    function build(f) {
      var L = f.L, cx = L.W / 2; f.g = S('g', null, f.layer('line')); f.ghost = [-1, -.6, .6, 1].map(function (k) { return txt(f, cx + k * L.amp, L.y, LINE, { p: f.g, ser: 1, mid: 1, z: L.z, c: C.navy }); }); f.t = txt(f, cx, L.y, LINE, { p: f.g, ser: 1, mid: 1, z: L.z, c: C.navy });
      f.how = [para(f, 0, 40, L.W, 'Read this line while you shake your head, about twice a second.', { b: 1, z: 26, c: C.navy }), para(f, 0, 40, L.W, 'Now keep your head still. The line shakes instead. Read it again.', { b: 1, z: 26, c: C.navy }), para(f, 0, 40, L.W, 'How long the eyes need to answer', { b: 1, z: 26, c: C.navy })];
      /* two bars on one scale of thousandths of a second */
      var g = f.bars = S('g', { class: 'ak-fade' }, f.ov), x0 = L.nar ? 300 : 430, x1 = L.W - 120, X = function (ms) { return x0 + ms / 110 * (x1 - x0); }, y = L.y + 128; f.X = X; f.b = [];
      [['The head moves', 'the balance organs drive the eyes', 8.6, C.blue, '9 ms'], ['The line moves', 'the eyes must see it first, then follow', 100, C.g3, '100 ms']].forEach(function (q, i) { var yy = y + i * 98; txt(f, x0 - 18, yy + 20, q[0], { p: g, b: 1, z: 24, c: C.navy, end: 1 }); para(f, 0, 0, 1, '', { p: g }); var s = wrap(q[1], x0 - 30, 20); s.forEach(function (t, k) { txt(f, x0 - 18, yy + 46 + k * 24, t, { p: g, s: 1, end: 1 }); }); var r = S('rect', { x: x0, y: yy, width: 0, height: 34, fill: q[3] }, g), t = txt(f, 0, yy + 25, q[4], { p: g, b: 1, z: 24, c: q[3] === C.blue ? C.blue : C.ink }); f.b.push({ r: r, t: t, v: q[2] }); });
      ln(g, x0, y - 14, x0, y + 150, C.slate, 2);
    }
    function draw(f, p) {
      var L = f.L; f.how.forEach(function (g, i) { on(g, p.s === i); }); on(f.bars, p.s === 2); f.b.forEach(function (q) { var w = (f.X(q.v) - f.X(0)) * p.bar; q.r.setAttribute('width', r1(w)); q.t.setAttribute('x', r1(f.X(0) + w + 12)); }); on(f.g, p.s === 2 ? .28 : 1); f.g.setAttribute('transform', 'translate(0 ' + r1(L.dy * (1 - p.bar)) + ')');
    }
    function play(f, s) {
      var L = f.L, put = function (dx, gh) { f.t.setAttribute('transform', 'translate(' + r1(dx) + ' 0)'); f.ghost.forEach(function (g) { g.setAttribute('opacity', gh || 0); }); };
      if (s !== 1) { run(f, null); put(0, 0); return; }
      run(f, function (t, still) { if (still) { put(0, .22); return; } put(L.amp * Math.sin(2 * Math.PI * HZ * t) * smooth(t / .6), 0); });
    }
    K.define('vertigo-shake', {
      ms: 900, narrow: [1000, 470], lay: lay, fixLabels: false, params: { s: 0, bar: 0 }, snap: ['s'],
      aria: 'A line of words to read while the head shakes, and then while the line shakes. Then two bars: how long the eyes take to answer each.',
      build: build, draw: draw, after: function (f, st) { play(f, (f.target || f.params).s); },
      story: function () {
        return [
          { cap: cap('You can still read it. Something keeps your eyes on the line while your head moves.') },
          { s: 1, cap: cap('The same speed, and the line is gone. Vision is too slow for this.') },
          { s: 2, bar: 1, cap: cap('The reflex from the ear answers after 9 thousandths of a second [@Collewijn2000]. Following with the eyes takes 100 [@Carl1987]. The head impulse test is a test of the fast one.') }];
      }
    });
  })();

  /* ==================================================================== 4. vertigo-hints
     Three people, three tests, all at the same time. The room reads each test, then says ear or brain.
     A = Daniel (left cerebellar infarct), B = left vestibular neuritis, C = stroke of the right side of the pons, where the nerve enters (abnormal head impulse, skew). */
  (function () {
    var WHO = [
      { k: 'A', n: 'Daniel Park, 61', gain: { R: 1, L: 1 }, les: 'gen', pd: 3 },
      { k: 'B', n: 'a woman of 44', gain: { R: .95, L: .3 }, les: 'vest-l', pd: 0 },
      { k: 'C', n: 'a man of 72', gain: { R: .3, L: .95 }, les: 'vest-r', pd: 4 }];
    var ROWS = [
      { n: 'Head impulse', q: 'Do the eyes stay on your nose?', num: ['finds 77% of central causes', '(64 to 86), specificity 89%'], sh: ['sensitivity 77%', 'specificity 89%'], pick: ['they stay', 'they jump'], ok: [0, 1, 1],
        see: [['The eyes stay, both sides', 'a brain sign', 1], ['They jump, turned to her left', 'an ear sign', 0], ['They jump, turned to his right', 'an ear sign', 0]],
        say: '“Keep your eyes on my nose.” One small, fast turn to each side.' },
      { n: 'Nystagmus', q: 'Does the quick beat change sides?', num: ['finds 51%', '(41 to 60), specificity 99%'], sh: ['sensitivity 51%', 'specificity 99%'], pick: ['one way', 'it changes'], ok: [1, 0, 0],
        see: [['Beats the way he looks', 'a brain sign', 1], ['Always beats to her right', 'an ear sign', 0], ['Always beats to his left', 'an ear sign', 0]],
        say: '“Look to your right. Straight ahead. To your left.” Three seconds each.' },
      { n: 'Test of skew', q: 'Does an eye move up or down?', num: ['finds 24%', '(15 to 35), specificity 98%'], sh: ['sensitivity 24%', 'specificity 98%'], pick: ['still', 'up or down'], ok: [1, 0, 1],
        see: [['Left eye down, right eye up', 'a brain sign', 1], ['Neither eye moves', 'no brain sign', 0], ['Left eye down, right eye up', 'a brain sign', 1]],
        say: 'Cover one eye, then the other. Watch the eye that has just been uncovered.' }];
    var CALL = { pick: ['ear', 'brain'], ok: [1, 0, 1], see: [['Brain', 'three signs'], ['Ear', 'no brain sign'], ['Brain', 'one sign is enough']] };
    var PER = 1.9;
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 626 : 568), lw = nar ? 218 : 352, gap = nar ? 14 : 22, cw = (W - lw - 3 * gap) / 3, fh = nar ? 190 : 188, y0 = nar ? 246 : 238, rh = nar ? 92 : 82;
      return { W: W, H: H, nar: nar, lw: lw, cw: cw, fy: 32, fh: fh, y0: y0, rh: rh, x: [0, 1, 2].map(function (i) { return lw + gap + i * (cw + gap); }) };
    }
    /* the line of sight against time, small: what the eye did, as a recording shows it */
    function spark(k, i) {
      var d = 'M0 0', x = 0, seg = function (t) { d += t; };
      if (k === 0) { var slip = function (on) { seg('l12 0'); if (on) seg('c8 0 10 -18 16 -18l8 0l3 18'); else seg('l27 0'); seg('l14 0'); }; slip(WHO[i].gain.R < .5); slip(WHO[i].gain.L < .5); }
      if (k === 1) [-1, 0, 1].forEach(function (z) { var q = WHO[i].les === 'gen' ? z * 9 : WHO[i].les === 'vest-l' ? -[10, 7, 4.5][z + 1] : [4.5, 7, 10][z + 1]; for (var j = 0; j < 3; j++) seg(q ? 'l10 ' + -q + 'l1.6 ' + q : 'l11.6 0'); seg('m6 0'); });
      if (k === 2) seg(WHO[i].pd ? 'l30 0m0 -13l14 0l3 13l26 0m0 13l14 0l3 -13l20 0' : 'l110 0'); return d;
    }
    function build(f, o) {
      var L = f.L, g = f.layer('faces'), P = people(); f.pick = [[], [], [], []]; f.slow = 8; f.user = null;
      if (!P) { txt(f, 0, 40, 'The faces need engine/rigs.js.'); return; }
      f.face = WHO.map(function (w, i) { txt(f, L.x[i] + 2, 24, w.k, { cls: 'ak-m', z: 24, c: C.navy, b: 1 }); txt(f, L.x[i] + 28, 24, w.n, { s: 1 }); return face(f, g, P[w.k], L.x[i], L.fy, L.cw, L.fh, L.cw / 1290, L.nar ? 60 : 78); });
      /* the cover paddle of each face */
      f.pad = f.face.map(function (q) { var p = S('g', { opacity: 0 }, q.cam); S('path', { d: 'M-24 190L-18 900H18L24 190Z', fill: mix(C.slate, C.navy, .6) }, p); S('ellipse', { rx: 206, ry: 198, fill: C.slate, stroke: C.navy, 'stroke-width': 8 }, p); return p; });
      ['R', 'L'].forEach(function (s, i) { txt(f, i ? L.x[0] + L.cw - 8 : L.x[0] + 8, L.fy + L.fh - 6, s, { b: 1, c: C.navy, z: 22, end: i, halo: 1 }); });
      /* left block: what is being done */
      f.say = S('g', { class: 'ak-fade' }, f.ov); f.live = txt(f, 0, L.fy + L.fh - 58, '', { b: 1, c: C.navy, z: 22 });
      f.sp = [[8, 'Slow, 1/8'], [1, 'Real speed']].map(function (q, i) { return button(f, i * (L.nar ? 104 : 136), L.fy + L.fh - 42, L.nar ? 98 : 128, 34, q[1], function () { f.slow = q[0]; tune(f); play(f); }, { z: L.nar ? 17 : 19 }); });
      /* the sheet */
      var t = f.layer('sheet'); ln(t, 0, L.y0, L.W, L.y0, C.navy, 3); f.cells = []; f.rowB = []; f.qs = []; f.mark = S('rect', { x: 0, width: 4, height: L.rh - 16, fill: C.navy, opacity: 0 }, t);
      ROWS.concat([CALL]).forEach(function (r, k) {
        var y = L.y0 + k * L.rh, last = k === 3; if (k) ln(t, 0, y, L.W, y, last ? C.navy : C.hair, last ? 1.8 : 1.5);
        if (last) txt(f, 14, y + 28, 'Your call', { b: 1, z: 22, c: C.navy }); else f.rowB.push(button(f, 14, y + 6, L.lw - 24, 30, r.n, function () { f.user = k + 1; tune(f); play(f); }, { t: 1, z: 22, toggle: false, aria: 'Show the test: ' + r.n }));
        f.qs.push(S('g', null, f.ov));
        f.cells.push(WHO.map(function (w, i) {
          var x = L.x[i], bw = (L.cw - 10) / 2, c = { b: r.pick.map(function (p, j) { return button(f, x + j * (bw + 10), y + (L.rh - 42) / 2, bw, 42, p, function () { f.pick[k][i] = f.pick[k][i] === j ? null : j; tune(f); }, { z: L.nar ? 18 : 20, aria: w.k + ': ' + p }); }), g: S('g', { class: 'ak-fade', opacity: 1 }, f.ov) }; on(c.g, 0);
          var s = r.see[i], z = last ? 28 : 21, brain = last ? r.ok[i] === 1 : s[2] === 1; S('rect', { x: x, y: y + 9, width: 4, height: L.rh - 18, fill: brain ? C.crimson : C.g2 }, c.g);
          var q = para(f, x + 14, y + (last ? 34 : 28), L.cw - 44, s[0], { p: c.g, b: 1, z: z, ser: last, c: brain ? C.crimsonD : C.navy }); txt(f, x + 14, y + (last ? 34 : 28) + q.h - (last ? 8 : 1), s[1], { p: c.g, s: 1 });
          if (!last && !L.nar) S('path', { d: spark(k, i), transform: 'translate(' + (x + L.cw - 136) + ' ' + (y + 58) + ')', fill: 'none', stroke: brain ? C.crimson : C.blue, 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, c.g);
          c.t = tick(c.g, x + L.cw - 26, y + 26, 20, C.blue); c.x = cross(c.g, x + L.cw - 22, y + 24, 15, C.g3); return c;
        }));
      });
      ln(t, 0, L.y0 + 4 * L.rh, L.W, L.y0 + 4 * L.rh, C.navy, 3);
    }
    /* what is shown: a pure function of the step (f.params) and of what the room has clicked */
    function tune(f) {
      if (!f.face) return; var p = f.target || f.params, L = f.L, row = f.user || p.row;
      f.cells.forEach(function (R, k) { var last = k === 3, seen = last ? p.call > 0 : k < p.seen, src = last ? CALL : ROWS[k], open = !seen && (last ? p.seen >= 3 || p.call >= 0 && p.row === 3 : k < Math.max(p.row, f.user || 0)); R.forEach(function (c, i) { var v = f.pick[k][i]; on(c.g, seen); c.t.style.display = v != null && v === src.ok[i] ? '' : 'none'; c.x.style.display = v != null && v !== src.ok[i] ? '' : 'none'; c.b.forEach(function (b, j) { b.show(open); b.press(v === j); }); }); });
      ROWS.forEach(function (r, k) { var y = L.y0 + k * L.rh; reword(f, f.qs[k], 14, y + 56, L.lw - 24, p.num ? (L.nar ? r.sh : r.num).join('\n') : r.q, { s: 1 }); f.qs[k].setAttribute('transform', 'translate(0 ' + (p.num ? -7 : -2) + ')'); f.rowB[k].press(row === k + 1); });
      var yc = L.y0 + 3 * L.rh; reword(f, f.qs[3], 14, yc + 54, L.lw - 20, p.num ? (L.nar ? 'together 95%\nspecificity 93%' : 'the three together find 95%\n(93 to 98), specificity 93%') : 'Ear, or brain?', { s: !p.num, b: p.num, c: p.num ? C.navy : null, z: 20 }); f.qs[3].setAttribute('transform', 'translate(0 ' + (p.num ? -5 : 0) + ')');
      f.mark.setAttribute('y', L.y0 + (Math.max(1, row) - 1) * L.rh + 8); f.mark.setAttribute('opacity', row ? 1 : 0);
      reword(f, f.say, 0, L.fy + 26, L.lw - 10, row ? ROWS[row - 1].say : 'All three: the room has been spinning for hours without a break. They vomit, they cannot walk straight, and each has nystagmus.', { z: 20 });
      f.sp.forEach(function (b, i) { b.show(row === 1); b.press(f.slow === [8, 1][i]); });
    }
    function eyesOf(tl, u) { var s = tl.at(u); return { rH: s.rightDeg, lH: s.leftDeg, rV: s.rightV, lV: s.leftV, tor: s.torsion }; }
    function live(f, s) { if (f.__lv !== s) { f.__lv = s; f.live.textContent = s; } }
    function play(f) {
      if (!f.face) return; var row = f.user || (f.target || f.params).row, E = window.EyeKit, zero = { rH: 0, lH: 0, rV: 0, lV: 0, tor: 0 }; f.pad.forEach(function (p) { p.setAttribute('opacity', 0); });
      if (!row) { var T0 = WHO.map(function (w) { return E.timeline(w.les, { steps: [{ h: 0, d: 8 }], loop: true, home: false }); }); live(f, ''); return run(f, function (t, still) { f.face.forEach(function (q, i) { q.set({ eyes: still ? zero : eyesOf(T0[i], .6 + t * .6) }); }); }, 1); }
      if (row === 1) return run(f, function (t, still) {
        var P = .8, D = HIT.T * f.slow, L = P + D + 1, u = t % (2 * L), sd = u < L ? -1 : 1, v = u % L, tt = clamp((v - P) / f.slow, 0, HIT.T), back = ramp(v, P + D + .4, .5); live(f, sd < 0 ? 'Turned to their right' : 'Turned to their left');
        f.face.forEach(function (q, i) { var m = impulse(tt, sd, WHO[i].gain[sd < 0 ? 'R' : 'L']); q.set({ yaw: m.head * (1 - back), eyes: { rH: m.eye * (1 - back), lH: m.eye * (1 - back), rV: 0, lV: 0, tor: 0 } }); });
      }, .8 + HIT.T * f.slow + 1 + .8 + .2 * f.slow);
      if (row === 2) { var T2 = WHO.map(function (w) { return E.timeline(w.les, { steps: [{ h: 0, d: .5 }, { h: -28, d: 3.2 }, { h: 0, d: 2.6 }, { h: 28, d: 3.2 }], loop: true, home: false }); }); return run(f, function (t) { var u = t * .5, c = u % 9.5; live(f, c < .5 ? 'Straight ahead' : c < 3.7 ? 'Looking to their right' : c < 6.3 ? 'Straight ahead' : 'Looking to their left'); f.face.forEach(function (q, i) { q.set({ eyes: eyesOf(T2[i], u) }); }); }, 5); }
      run(f, function (t) {
        var n = t < .8 ? -1 : Math.floor((t - .8) / PER), u = t < .8 ? 0 : (t - .8) - n * PER, side = n < 0 ? null : n % 2 ? 'L' : 'R', x = n < 1 ? -260 : lerp(n % 2 ? -260 : 260, n % 2 ? 260 : -260, mj(u / .22)), vis = ramp(t, .35, .4); live(f, side ? (side === 'R' ? 'Right eye covered' : 'Left eye covered') : 'Both eyes open');
        f.face.forEach(function (q, i) { var V = WHO[i].pd * .573 * 3, k = function (e) { if (n < 0) return e === 'R' ? 0 : 1; return side === e ? (n === 0 ? mj((u - .1) / .3) : mj((u - .12) / .3)) : 1 - mj((u - .34) / .05); }; q.set({ eyes: { rH: 0, lH: 0, rV: -V * (n < 0 ? 0 : k('R')), lV: V * (n < 0 ? 0 : k('L')), tor: 0 } }); f.pad[i].setAttribute('opacity', r2(vis)); f.pad[i].setAttribute('transform', 'translate(' + r1(x) + ' ' + r1((1 - vis) * 600) + ')'); });
      }, .8 + PER + .3);
    }
    K.define('vertigo-hints', {
      ms: 10, narrow: [1000, 626], lay: lay, fixLabels: false, params: { row: 0, seen: 0, call: 0, num: 0 }, snap: ['row', 'seen', 'call', 'num'],
      aria: 'Three faces side by side go through the same three eye tests: a quick turn of the head, looking to the sides, and covering one eye after the other. A table below takes the readings.',
      build: build, draw: tune, after: function (f, st) { if (st) f.user = null; tune(f); var k = (f.target || f.params).row; if (k !== f.pk || !f.lp) { f.pk = k; play(f); } },
      story: function () {
        return [
          { cap: cap('Three people, each dizzy for hours without a break, each with nystagmus. Do three tests on all of them, then call each one: ear or brain?') },
          { row: 1, cap: cap('Whose eyes stay on the target, and whose slip with the head and jump back? Watch both sides, then mark each one.') },
          { row: 1, seen: 1, cap: cap('B and C jump when the head turns to the side that has fallen silent. Daniel’s eyes never leave the target. In a person who is dizzy right now, that is the worrying answer [@Kattah2009].') },
          { row: 2, seen: 1, cap: cap('Does the quick beat keep its direction, or does it follow the gaze?') },
          { row: 2, seen: 2, cap: cap('A silent ear pushes the eyes one way, wherever they look. A beat that changes sides with the gaze comes from the brain [@Shah2023].') },
          { row: 3, seen: 2, cap: cap('Watch the eye that has just been uncovered: does it move up or down? The movement is drawn three times larger than life.') },
          { row: 3, seen: 3, cap: cap('A vertical jump means that the two eyes do not stand level: a skew. Only about one in four central cases has it, so a missing skew proves nothing [@Shah2023].') },
          { row: 3, seen: 3, call: 1, cap: cap('One brain sign is enough. C’s head impulse said ear. His cover test overrules it, as it did in two of three strokes of the outer pons in the first study [@Kattah2009].') },
          { row: 3, seen: 3, call: 1, num: 1, cap: cap('Each sign alone misses many strokes. All three together, in trained hands, miss about one in twenty [@Shah2023 @Tarnutzer2023].') }];
      }
    });
  })();

  /* ==================================================================== 5. vertigo-misses
     A hundred people with a stroke that makes them dizzy, three times: CT, MRI in the first two days, the three eye tests in trained hands. The room guesses first. */
  (function () {
    var T = [
      { n: 'CT', s: 'his, at hour 10', img: 'img/ct0_zoom_pf.webp', iw: 1679, ih: 1439, crop: [150, 330, 1390, 640], v: 28, ci: '14 to 49' },
      { n: 'MRI with diffusion', s: 'his, at hour 11', img: 'img/mri1_ax_dwi.webp', iw: 1600, ih: 1600, crop: [130, 740, 1340, 617], v: 85, ci: '79 to 91' },
      { n: 'The three eye tests', s: 'his, at hour 11', v: 95, ci: '93 to 98' }];
    function url(p) { var A = window.CONSULT; return A && A.url ? A.url(p) : p; }
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 620 : 572), gap = nar ? 26 : 56, cw = (W - 2 * gap) / 3, ph = nar ? 136 : 200, pt = nar ? 22 : 26;
      return { W: W, H: H, nar: nar, cw: cw, x: [0, 1, 2].map(function (i) { return i * (cw + gap); }), py: 62, ph: ph, gy: 62 + ph + 30, pt: pt, dr: nar ? 8 : 9.6 };
    }
    function build(f) {
      var L = f.L, g = f.layer('pic'), d = f.layer('dots'), P = people(); f.user = {};
      f.col = T.map(function (q, i) {
        var x = L.x[i]; txt(f, x, 24, q.n, { b: 1, z: 26, c: C.navy }); txt(f, x, 50, q.s, { s: 1 });
        if (q.img) { var s = S('svg', { x: x, y: L.py, width: L.cw, height: L.ph, viewBox: q.crop.join(' '), preserveAspectRatio: 'xMidYMid slice' }, g), im = S('image', { width: q.iw, height: q.ih }, s); im.setAttributeNS('http://www.w3.org/1999/xlink', 'href', url(q.img)); im.setAttribute('href', url(q.img)); }
        else if (P) { f.face = face(f, g, P.A, x, L.py - 4, L.cw, L.ph + 8, L.cw / 1240, L.nar ? 40 : 62); }
        var c = { dot: [], x: x }; for (var k = 0; k < 100; k++) c.dot.push(S('circle', { cx: r1(x + L.pt / 2 + (k % 10) * L.pt), cy: r1(L.gy + L.pt / 2 + Math.floor(k / 10) * L.pt), r: L.dr, 'stroke-width': 2 }, d));
        var tx = x + 10 * L.pt + 20, tw = L.cw - 10 * L.pt - 20; c.tx = tx; c.num = txt(f, tx, L.gy + 46, '', { ser: 1, z: L.nar ? 38 : 50, c: C.navy, num: 1 }); c.of = para(f, tx, L.gy + 74, tw, 'of 100 found', { z: 20 }); c.ci = para(f, tx, L.gy + 100, tw, '95% CI ' + q.ci, { s: 1 }); c.miss = txt(f, tx, L.gy + (L.nar ? 176 : 172), (100 - q.v) + ' missed', { b: 1, c: C.crimsonD, z: 22 }); c.g = txt(f, tx, L.gy + 10 * L.pt - 6, '', { s: 1 }); c.q = para(f, tx, L.gy + 24, tw, 'How many of 100? Click your guess.', { s: 1 });
        c.b = button(f, x, L.gy, 10 * L.pt, 10 * L.pt, '', function () { }, { t: 1, toggle: false, aria: q.n + ': click your guess, 1 to 100' });
        c.b.addEventListener('click', function (e) { var r = c.b.getBoundingClientRect(), a = Math.floor(clamp((e.clientX - r.left) / r.width, 0, .999) * 10), b = Math.floor(clamp((e.clientY - r.top) / r.height, 0, .999) * 10); f.user[i] = b * 10 + a + 1; draw(f, f.params); }); return c;
      });
    }
    function draw(f, p) {
      T.forEach(function (q, i) {
        var c = f.col[i], u = clamp((p.k - i) * 1, 0, 1), seen = u > .02, n = Math.round(q.v * Math.min(1, u * 1.6)), gs = f.user[i];
        c.dot.forEach(function (e, k) { var hit = seen && k < n, mis = seen && u > .62 && k >= q.v; e.setAttribute('fill', hit ? C.navy : mis ? C.crimson : gs && !seen && k < gs ? C.g2 : 'none'); e.setAttribute('stroke', hit ? C.navy : mis ? C.crimson : C.g3); });
        c.num.textContent = seen ? String(n) : ''; [c.of, c.ci].forEach(function (g) { on(g, seen ? ramp(u, .3, .5) : 0); }); on(c.miss, u > .62); on(c.q, !seen && !gs); c.g.textContent = gs ? 'your guess: ' + gs : '';
      });
    }
    function eyes(f) { if (!f.face || f.lp) return; var E = window.EyeKit; if (!E) return; var tl = E.timeline('gen', { steps: [{ h: 0, d: .6 }, { h: -28, d: 3 }, { h: 0, d: 1 }, { h: 28, d: 3 }], loop: true, home: false }); run(f, function (t) { var s = tl.at(t * .55); f.face.set({ eyes: { rH: s.rightDeg, lH: s.leftDeg, rV: s.rightV, lV: s.leftV, tor: 0 } }); }, 3.4); }
    K.define('vertigo-misses', {
      ms: 1300, narrow: [1000, 620], lay: lay, fixLabels: false, params: { k: 0 },
      aria: 'Three tests of the same evening: a CT, an MRI and his eyes. Under each one a field of a hundred dots that fills with the strokes the test finds.',
      build: build, draw: draw, after: function (f) { eyes(f); },
      story: function () {
        return [
          { k: 0, cap: cap('Take 100 people whose dizziness comes from a stroke. How many of them does each test find? Click your guess into the dots.') },
          { k: 1, cap: cap('CT finds about 28. It is made to find blood [@Shah2023b].') },
          { k: 2, cap: cap('MRI in the first two days finds 85 and misses 15 [@Tarnutzer2023]. In one study every stroke missed at first showed on a later scan [@NewmanToker2013].') },
          { k: 3, cap: cap('The three eye tests find 95, in trained hands [@Tarnutzer2023]. In a study where emergency physicians and neurologists examined together, they also called 56 of 100 harmless cases a stroke [@Ohle2020].') }];
      }
    });
  })();

  /* ==================================================================== 7. vertigo-box
     The back of the skull as a small closed box, run along his hours. Drag the hour, or follow the steps. Then three ways to make room. */
  (function () {
    /* his chart: [hour, value]. Facts sheet, section 6 */
    var SBP = [[7.3, 172], [10.6, 168], [14.2, 162], [24, 158], [36, 164], [46, 174], [54, 170], [59, 178], [60, 188], [70, 138]], DBP = [94, 90, 88, 86, 88, 90, 88, 90, 92, 72], HR = [[7.3, 84], [10.6, 78], [14.2, 76], [24, 74], [36, 72], [46, 64], [54, 62], [59, 58], [60, 54], [70, 76]];
    var SIGNS = [[10.6, 'Nystagmus, falls to his left', 'cerebellum'], [40.3, 'Vomits again, headache 5 of 10', 'swelling'], [46, 'Sleepy: GCS 14, headache 7 of 10', 'passage narrow'], [60, 'Hard to wake: GCS 13', 'fluid backs up'], [60, 'Left eye cannot turn out', 'sixth nerve'], [60, 'Both pupils slow', 'midbrain'], [60, 'Pressure 188/92, pulse 54', 'medulla']];
    var SCANS = [[0, 'Before any scan', '', '', ''], [10, 'CT, hour 10', 'none seen', SCAN.fv0 + ' mm', SCAN.tv0 + ' mm'], [11, 'MRI, hour 11', 'none seen', 'open', 'not enlarged'], [46.7, 'MRI, hour 47', SCAN.v46 + ' mL', 'narrower, open', 'not enlarged'], [60.3, 'CT, hour 60', SCAN.v60 + ' mL', SCAN.fv60 + ' mm, shut', SCAN.tv60 + ' mm'], [70, 'CT, hour 70', 'taken out', 'open again', SCAN.tv70 + ' mm']];
    var ASK = { why: { q: 'More water is coming. What gives way first?', a: ['The hole at the base: he stops breathing', 'The passage: he gets sleepy, fluid backs up', 'The artery: one side goes weak'], ok: 1 }, treat: { q: 'Hour 60. How do you make room?', a: ['A drain from above, alone', 'Bone off at the back, alone', 'Both: bone off, then open the drain'], ok: 2 } };
    var OUT = ['The ventricles empty. But the swelling below has lost its counterweight: the cerebellum can be pushed up through the gap in the membrane above it [@Kase1993]. Draining slowly, or taking the bone off soon after, lowers that risk [@Prabhakaran2026].',
      'The cerebellum has room and the passage can open again. Until it does, the fluid above still presses, and nobody can measure or drain it.',
      'His night: drain placed 21:52 and kept closed, bone off, dura open 23:35, dead tissue out, drain opened 23:40. Both problems in one operation.'];
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 812 : 566);
      return nar ? { W: W, H: H, nar: nar, s: 2.16, hx: 204, hy: 214, ax: 748, ay: 26, as: 1.72, mx: 560, my: 232, mw: 440, cx: 0, cy: 404, cw: 1000, sy: 690, sh: 122 } : { W: W, H: H, s: 2.42, hx: 226, hy: 239, ax: 706, ay: 24, as: 2.02, mx: 536, my: 262, mw: 376, cx: 950, cy: 0, cw: 506, sy: 446, sh: 120 };
    }
    var at = function (T, h) { if (h <= T[0][0]) return T[0][1]; for (var i = 1; i < T.length; i++) if (h <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (h - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
    function last(T, h) { var r = T[0]; T.forEach(function (q) { if (q[0] <= h + .01) r = q; }); return r; }
    function build(f) {
      var L = f.L, P = f.P = K.panel(f, f.layer('head'), L.hx, L.hy, L.s), M = f.M = K.midhead(f, P, {}), px = P.px, A = f.A = K.panel(f, f.layer('axial'), L.ax, L.ay, L.as), X = f.X = K.fossa(f, A, { side: 'L' }); f.user = {};
      X.E.plate.parentNode.appendChild(X.E.plate);
      /* the infarct in the midline cut: lower vermis and tonsil */
      var id = K.uid('c'), cp = S('clipPath', { id: id }, f.defs); f.c1 = S('path', null, cp); f.c2 = S('path', null, cp); f.ig = S('g', { opacity: 0, 'clip-path': 'url(#' + id + ')' }, M.lay.cbl);
      M.add('inf', f.ig, [K.sampleSpline([[44, 42], [51, 35], [62, 32.6], [74, 35], [84, 38], [82, 52], [66, 58], [50, 53]], true, 6)], 'vermis', { fill: C.crimson, 'fill-opacity': .5, stroke: C.crimsonD, 'stroke-width': px(1.6) }); M.lay.cbl.insertBefore(f.ig, M.E.folia);
      f.cav = S('path', { d: K.spline(K.ellipsePts(66, 43, 11.5, 6.4, 8, 14), true), fill: mix(C.sky, C.white, .7), stroke: mix(C.sky, C.navy, .42), 'stroke-width': px(1.6), opacity: 0 }, M.lay.cbl);
      f.cavX = S('path', { d: K.spline(X.infP.filter(function (z, i) { return i % 5 === 0; }).map(function (z) { return [27 + (z[0] - 27) * .72, 74 + (z[1] - 74) * .72]; }), true), fill: mix(C.sky, C.white, .7), stroke: mix(C.sky, C.navy, .42), 'stroke-width': A.px(1.6), opacity: 0 }, A.g);
      /* the way of the fluid: made above, out through the fourth ventricle */
      var way = [[8, -22], [-2, -14], [-4.4, -4], [6, -1.6], [19, -1], [26, 3.6], [32.6, 10], [37, 18], [42, 28], [45.6, 40], [47, 52]], st = function (pts) { return S('path', { class: 'ak-stream', d: K.spline(pts), fill: 'none', stroke: C.blue, 'stroke-width': px(3.4), 'stroke-linecap': 'round', 'stroke-dasharray': px(1) + ' ' + px(12), style: '--ak-d:' + -px(13) + 'px;animation-duration:.8s' }, M.lay.top); }; f.way = [st(way.slice(0, 7)), st(way.slice(6))];
      /* the drain, and the push upward */
      f.dr = S('g', { opacity: 0 }, M.lay.top); var dp = K.spline([[-80, -72], [-56, -50], [-38, -31], [-18, -11]]); [[C.navy, 7], [C.white, 3.4]].forEach(function (q) { S('path', { d: dp, fill: 'none', stroke: q[0], 'stroke-width': px(q[1]), 'stroke-linecap': 'round' }, f.dr); }); f.drf = S('path', { d: K.spline([[-18, -11], [-38, -31], [-56, -50], [-80, -72]]), fill: 'none', class: 'ak-stream', stroke: C.blue, 'stroke-width': px(2.4), 'stroke-dasharray': px(6) + ' ' + px(11), style: '--ak-d:' + -px(17) + 'px;animation-duration:.8s' }, f.dr);
      var arr = function (pts, w) { var g = S('g', { opacity: 0 }, M.lay.top); arrow(g, pts, C.white, px(9), px(24)); arrow(g, pts, C.crimson, px(w || 5), px(20)); return g; }; f.up = arr([[62, 24], [55, 6], [49, -14]]); f.dn = arr([[57, 50], [54.6, 62], [53, 76]]);
      /* names of the parts, first step only */
      var gl = f.nm = S('g', { class: 'ak-fade' }, f.ov), lab = function (t, s, p, x, y, end) { var q = P.xy(p); ln(gl, end ? x + 8 : x - 8, y - 7, q[0], q[1], C.muted, 1.5); txt(f, x, y, t, { p: gl, b: 1, c: C.navy, z: 22, end: end }); if (s) txt(f, x, y + 24, s, { p: gl, s: 1, end: end }); };
      lab('Brainstem', 'waking, breathing', [18, 34], L.nar ? 150 : 176, L.hy + 34 * L.s + (L.nar ? 34 : 40), 1); var xr = L.hx + 112 * L.s + 12; lab('Fourth ventricle', 'the only way out', [46, 31], L.nar ? L.mx - 90 : xr, L.my + 40); lab('Cerebellum', '', [80, 36], L.nar ? L.mx - 90 : xr, L.my + 106);
      txt(f, L.ax - 66 * L.as, L.ay + 10, 'R', { b: 1, c: C.navy, z: 22, mid: 1 }); txt(f, L.ax + 66 * L.as, L.ay + 10, 'L', { b: 1, c: C.navy, z: 22, mid: 1 });
      /* the last scan as numbers; the outcome text stands in the same place */
      f.scan = S('g', { class: 'ak-fade' }, f.ov); f.scT = txt(f, L.mx, L.my, '', { p: f.scan, b: 1, c: C.navy, z: 22 }); f.scV = ['Dead tissue', 'Fourth ventricle', 'Third ventricle'].map(function (n, i) { var y = L.my + 38 + i * 38; ln(f.scan, L.mx, y - 25, L.mx + L.mw, y - 25); txt(f, L.mx, y, n, { p: f.scan, s: 1 }); return txt(f, L.mx + L.mw, y, '', { p: f.scan, end: 1, b: 1, num: 1, z: 22 }); }); ln(f.scan, L.mx, L.my + 38 + 89, L.mx + L.mw, L.my + 38 + 89);
      f.out = S('g', { class: 'ak-fade' }, f.ov);
      /* his chart */
      var cx = L.cx, cw = L.cw; f.clk = txt(f, cx, L.cy + 34, '', { ser: 1, z: 36, c: C.navy, num: 1 }); f.wh = txt(f, cx, L.cy + 62, '', { s: 1 }); f.vt = ['GCS', 'Pressure', 'Pulse'].map(function (n, i) { var x = cx + cw - [0, 86, 236][2 - i]; txt(f, x, L.cy + 62, n, { s: 1, end: 1 }); return txt(f, x, L.cy + 34, '', { b: 1, z: 26, end: 1, num: 1 }); });
      var gs = f.layer('signs'), y0 = L.cy + 78; ln(gs, cx, y0, cx + cw, y0, C.navy, 3); f.sg = SIGNS.map(function (q, i) { var two = L.nar && i > 3, x = two ? cx + cw / 2 + 12 : cx, y = y0 + 25 + (two ? i - 4 : i) * 31, w = L.nar ? cw / 2 - 12 : cw, g = S('g', { class: 'ak-fade' }, f.ov); S('rect', { x: x, y: y - 14, width: 5, height: 15, fill: q[0] === 60 ? C.crimson : C.g2 }, g); txt(f, x + 14, y, q[1], { p: g, b: 1 }); txt(f, x + w, y, q[2], { p: g, s: 1, end: 1 }); return g; });
      var yb = f.yb = y0 + (L.nar ? 142 : 226); f.aq = txt(f, cx, yb + 21, '', { b: 1, c: C.navy, z: 22 }); f.ab = [0, 1, 2].map(function (i) { var b = button(f, L.nar ? cx + i * (cw + 10) / 3 : cx, yb + 32 + (L.nar ? 0 : i * 33), L.nar ? (cw - 20) / 3 : cw, L.nar ? 62 : 30, '', function () { var p = f.target || f.params; if (p.ask === 1) f.user.why = i; else if (p.ask === 2) f.user.opt = f.user.opt === i ? null : i; draw(f, f.params); }, { l: !L.nar, z: 20 }); return b; }); f.am = S('g', null, f.ov);
      f.done = para(f, cx, yb + 24, cw, 'Day 3, 10:00: he follows commands. Day 4: the tube is out. Day 12: rehabilitation. Day 90: back in his kitchen in the mornings.', { z: 21 });
      /* pressure and pulse against the hours, and the hand that moves the hour */
      var x0 = 134, x1 = L.W - 14, g2 = f.layer('strip'), HX = f.HX = function (h) { return x0 + h / 72 * (x1 - x0); }, ya = L.sy + 6, lane = function (T, lo, hi, y, c, n) { S('path', { d: K.poly(T.map(function (q) { return [HX(q[0]), y + 40 - (q[1] - lo) / (hi - lo) * 40]; })), fill: 'none', stroke: mix(c, C.cream, .62), 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g2); txt(f, 0, y + 27, n, { s: 1 }); return { y: y, lo: lo, hi: hi, T: T, p: S('path', { fill: 'none', stroke: c, 'stroke-width': 3.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g2) }; };
      f.ln = [lane(SBP, 134, 190, ya, C.navy, 'Systolic'), lane(HR, 52, 86, ya + 45, C.blue, 'Pulse')]; ln(g2, x0, ya + 90, x1, ya + 90, C.slate, 2); [0, 12, 24, 36, 48, 60, 72].forEach(function (h) { ln(g2, HX(h), ya + 90, HX(h), ya + 97, C.slate, 1.5); txt(f, HX(h), ya + 116, h ? String(h) : 'hour 0', { s: 1, num: 1, mid: h > 0 && h < 72, end: h === 72 }); });
      f.cur = S('path', { stroke: C.navy, 'stroke-width': 2, fill: 'none' }, g2); f.rg = range(f, x0 - 8, ya + 74, x1 - x0 + 16, 32, 0, 72, .5, 'Hour since the start', function (v) { f.user.h = v; if (f.jobs.set) f.jobs.set.stop(); draw(f, f.params); });
    }
    /* swelling and backed-up fluid at hour h, 0 to 1. Fixed by the scans at 11, 46 and 60; the course between them is drawn, not measured */
    function draw(f, p0) {
      var p = Object.assign({}, p0), U = f.user, tgt = f.target || p0; if (U.h != null) p.h = U.h; var h = p.h, opt = U.opt != null && tgt.ask === 2 ? U.opt : null, off = opt === 1 || opt === 2 ? 1 : p.off, dr = opt === 0 || opt === 2 ? 1 : p.drain, up = opt === 0 ? 1 : opt != null ? 0 : p.up, M = f.M, X = f.X, L = f.L;
      var sw0 = h <= 11 ? 0 : h < 46 ? .44 * smooth((h - 11) / 35) : h < 60 ? lerp(.44, 1, smooth((h - 46) / 14)) : 1, hy0 = h < 46 ? 0 : h < 60 ? .9 * Math.pow((h - 46) / 14, 1.6) : .9, sw = sw0 * (1 - .8 * off), hy = hy0 * (1 - .84 * dr) * (1 - .3 * off);
      M.warp(hy, sw, 0); X.warp(sw); f.c1.setAttribute('d', M.E.vermis.getAttribute('d')); f.c2.setAttribute('d', M.E.tonsil.getAttribute('d')); M.lay.cbl.setAttribute('transform', 'translate(' + r2(-2 * up) + ' ' + r2(-5.2 * up) + ')');
      var vis = h <= 11.2 ? 0 : clamp((h - 11) / 16, 0, 1); f.ig.setAttribute('opacity', r2(vis * (1 - off))); X.E.infG.setAttribute('opacity', r2(vis * (1 - off))); [M.E.plate, X.E.plate].forEach(function (e) { e.setAttribute('opacity', r2(1 - off)); }); f.cav.setAttribute('opacity', off); f.cavX.setAttribute('opacity', off);
      f.dr.setAttribute('opacity', dr); f.up.setAttribute('opacity', up); f.dn.setAttribute('opacity', sw > .85 && !dr && !off ? 1 : 0); f.way[1].setAttribute('opacity', sw > .72 ? 0 : 1); f.way[0].style.animationDuration = r2(.8 + 2.4 * hy) + 's'; f.way[0].setAttribute('opacity', hy > .5 ? .35 : 1);
      on(f.nm, h < 12 && !tgt.ask ? 1 : 0);
      var post = off && h >= 61, sc = last(SCANS, h), showOut = opt != null; f.scT.textContent = sc[1]; f.scV.forEach(function (t, i) { t.textContent = sc[2 + i] || '–'; t.style.fill = sc[0] === 60.3 ? C.crimsonD : C.ink; }); on(f.scan, (showOut || h < 12) && !(h < 12 && U.h != null) ? 0 : 1); reword(f, f.out, L.mx, L.my + 2, L.mw, showOut ? cite2(OUT[opt]) : '', { z: 20 });
      var d = Math.floor((h + 8) / 24), hh = (h + 8) % 24, mm = Math.round((hh % 1) * 60); f.clk.textContent = 'Hour ' + Math.round(h); f.wh.textContent = 'Day ' + d + ', ' + ('0' + Math.floor(hh)).slice(-2) + ':' + ('0' + mm).slice(-2);
      f.vt[0].textContent = post ? 'asleep' : h < 7.2 ? '–' : h < 46 ? '15' : h < 60 ? '14' : '13'; f.vt[0].style.fill = !post && h >= 60 ? C.crimsonD : C.ink; var j = SBP.indexOf(last(SBP, h)); f.vt[1].textContent = h < 7.2 ? '–' : SBP[j][1] + '/' + DBP[j]; f.vt[2].textContent = h < 7.2 ? '–' : String(HR[j][1]);
      SIGNS.forEach(function (q, i) { on(f.sg[i], post ? .3 : h + .01 >= q[0] ? 1 : .22); });
      var A = tgt.ask === 1 ? ASK.why : tgt.ask === 2 ? ASK.treat : null, res = tgt.told === 1 ? ASK.why : null, Q = A || res; f.aq.textContent = Q ? Q.q : ''; while (f.am.firstChild) f.am.removeChild(f.am.firstChild);
      f.ab.forEach(function (b, i) { b.show(!!Q); if (!Q) return; var pick = Q === ASK.why ? U.why : U.opt; b.textContent = Q.a[i]; b.press(res ? i === Q.ok : pick === i); if (res && pick != null && pick !== Q.ok && pick === i) cross(f.am, L.nar ? parseFloat(b.style.left) / 100 * L.W + 8 : L.cx + L.cw - 28, f.yb + 32 + (L.nar ? 12 : i * 33 + 15), 14, C.crimson); });
      on(f.done, post && !Q ? 1 : 0);
      f.ln.forEach(function (q) { var y = function (v) { return q.y + 40 - (v - q.lo) / (q.hi - q.lo) * 40; }, pts = q.T.filter(function (z) { return z[0] <= h; }).map(function (z) { return [f.HX(z[0]), y(z[1])]; }); if (pts.length) pts.push([f.HX(Math.min(h, 70)), y(at(q.T, h))]); q.p.setAttribute('d', pts.length > 1 ? K.poly(pts) : 'M0 0'); });
      f.cur.setAttribute('d', 'M' + r1(f.HX(h)) + ' ' + (L.sy + 2) + 'V' + (L.sy + 96)); if (document.activeElement !== f.rg || U.h == null) f.rg.value = h;
    }
    function cite2(s) { return String(s).replace(/\s*\[@[^\]]*\]/g, ''); }
    K.define('vertigo-box', {
      ms: 2600, narrow: [1000, 812], lay: lay, fixLabels: false, params: { h: 11, off: 0, drain: 0, up: 0, ask: 0, told: 0 }, snap: ['ask', 'told'],
      aria: 'The head cut down the middle and the back of the skull cut across, with the ventricles and the fluid. Beside them the hours since the start, the findings, and pressure and pulse as two lines. The hour can be dragged.',
      build: build, draw: draw, before: function (f) { f.user.h = null; }, after: function (f, st) { if (st) draw(f, f.params); },
      story: function (o) {
        if (o.part === 'night') return [                                            /* after the CT of hour 60: the morning first, then the evening, then the ways out */
          { h: 46.75, cap: cap('This morning: ' + SCAN.v46 + ' mL of dead tissue, and it takes up water. The passage for the fluid is narrower, but open.') },
          { h: 60.3, cap: cap('Tonight: ' + SCAN.v60 + ' mL. The passage is shut, fluid backs up above it, and the tonsil is pushed down. In people who needed an operation the lesion grew about 20 mL a day, against 8 in the others [@Wang2022].') },
          { h: 60.3, ask: 2, cap: cap('Three ways to make room. Pick one and watch what the box does.') },
          { h: 60.3, ask: 0, drain: 1, up: 1, cap: cap('A drain alone empties the ventricles and leaves the swelling. With less pressure above, the cerebellum can be pushed up through the gap in the membrane above it [@Kase1993 @Prabhakaran2026].') },
          { h: 70, drain: 1, up: 0, off: 1, cap: cap('His night: the drain in but closed, the bone off, the dead tissue out, then the drain opened. The passage is free again, the pressure falls and the pulse comes back up.') }];
        return [
          { h: 11, cap: cap('The back of the skull is a small closed box. The brainstem and the cerebellum fill it, and the fluid of the whole brain leaves through one narrow passage between them.') },
          { h: 46.75, cap: cap('Hour 47. ' + SCAN.v46 + ' mL of cerebellum has died and takes up water. The passage is narrower, but open. He is sleepy: the first warning, before any scan shows trouble.') },
          { h: 46.75, ask: 1, cap: cap('The box cannot stretch, and the swelling still grows. Commit first: which part fails next, and what will you see in him?') },
          { h: 60.3, told: 1, cap: cap('Hour 60: ' + SCAN.v60 + ' mL. The passage is shut, fluid backs up above it, the tonsil goes down. In these patients the infarct grew about 20 mL a day, against 8 in the others [@Wang2022].') },
          { h: 60.3, ask: 2, cap: cap('Three ways to make room. Pick one and watch what the box does.') },
          { h: 60.3, drain: 1, up: 1, cap: cap('A drain alone empties the ventricles and leaves the swelling. With less pressure above, the cerebellum can be pushed up through the gap in the membrane above it [@Kase1993 @Prabhakaran2026].') },
          { h: 70, drain: 1, off: 1, cap: cap('Bone off first, dead tissue out, then the drain. The passage is open again. Pressure falls and the pulse comes back up.') }];
      }
    });
  })();

  /* ==================================================================== 7b. vertigo-watch
     The second day, check by check. Left the card on his monitor, right what the nurse writes down. The room says "now". Values: flowsheet fs-icu, note n-hour60 */
  (function () {
    var T = ['08:30', '10:00', '12:00', '14:00', '16:00', '17:00', '18:00', '19:00', '20:00'], HR = [8.5, 10, 12, 14, 16, 17, 18, 19, 20], VOICE = [1, 1, 1, 1, 1, 1, 2, 2, 3], GCS = [14, 14, 14, 14, 14, 14, 14, 14, 13], EYE = [1, 1, 1, 1, 1, 1, 1, 1, .5], PUP = [0, 0, 0, 0, 0, 0, 0, 0, 1], SYS = [172, 170, 168, 170, 172, 174, 176, 178, 188], PUL = [64, 64, 62, 62, 62, 60, 60, 58, 54];
    var CARD = [['GCS 13 or less', '20:00'], ['A new sign in an eye, a pupil, the face or a limb', '20:00'], ['Fourth ventricle closed or ventricles enlarged on CT', ''], ['Pressure rising while the pulse falls, or irregular breathing', '20:00']];
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 760 : 560);
      return nar ? { W: W, H: H, nar: nar, cw: 1000, ch: 54, py: 300, lx: 0, x0: 250, x1: 900 } : { W: W, H: H, cw: 430, ch: 112, py: 0, lx: 500, x0: 700, x1: 1370 };
    }
    function build(f) {
      var L = f.L, c = f.layer('card'), g = f.layer('sheet'), y0 = 62; f.X = function (h) { return L.x0 + (h - 8.5) / 11.5 * (L.x1 - L.x0); };
      txt(f, 0, 26, 'Operate if any one is met', { b: 1, z: 26, c: C.navy }); ln(c, 0, y0 - 14, L.cw, y0 - 14, C.navy, 3);
      f.li = CARD.map(function (q, i) { var y = y0 + i * L.ch, bar = S('rect', { x: 0, y: y + 2, width: 4, height: L.ch - 30, fill: C.crimson, opacity: 0 }, c), n = txt(f, 16, y + 30, String(i + 1), { ser: 1, z: 30, c: C.navy }), t = para(f, 48, y + 24, L.cw - (L.nar ? 160 : 60), q[0], { z: 22 }), w = txt(f, L.nar ? L.cw : 48, y + (L.nar ? 24 : 24 + t.lines.length * 28), q[1], { b: 1, z: 22, c: C.crimsonD, end: L.nar }); ln(c, 0, y + L.ch - 14, L.cw, y + L.ch - 14, i === 3 ? C.navy : C.hair, i === 3 ? 3 : 1.5); return { bar: bar, n: n, t: t, w: w }; });
      /* the sheet: one column for each check */
      var P = L.py; f.now = S('rect', { width: 56, y: P + 2, height: 520 - (L.nar ? 60 : 0), fill: C.sky, 'fill-opacity': .22 }, g); f.early = S('rect', { x: f.X(18) - 28, width: 56, y: P + 34, height: 92, fill: 'none', stroke: C.crimson, 'stroke-width': 3, opacity: 0 }, g);
      var lab = function (y, a, b) { txt(f, L.x0 - 50, y, a, { b: 1, z: 22, c: C.navy, end: 1 }); if (b) txt(f, L.x0 - 50, y + 24, b, { s: 1, end: 1 }); };
      lab(P + 76, 'Voice it takes', 'to open his eyes'); lab(P + 166, 'GCS'); lab(P + 218, 'Left eye', 'turned outward'); lab(P + 286, 'Pupils'); lab(P + 356, 'Pressure', 'systolic'); lab(P + 446, 'Pulse');
      [132, 186, 252, 306].forEach(function (y) { ln(g, L.lx, P + y, L.x1 + 70, P + y); });
      f.col = T.map(function (t, i) {
        var x = f.X(HR[i]), w = S('g', { class: 'ak-fade' }, f.ov), hot = i === 8; txt(f, x, P + 20, t, { p: w, mid: 1, z: i < 4 || i > 4 ? 20 : 20, c: C.muted, num: 1 });
        for (var k = 0; k < 3; k++) S('path', { d: 'M' + r1(x - 9 - k * 6) + ' ' + (P + 104 - k * 17) + 'q' + (9 + k * 6) + ' ' + -(12 + k * 3) + ' ' + (18 + k * 12) + ' 0', fill: 'none', stroke: k < VOICE[i] ? (hot ? C.crimson : C.blue) : C.g1, 'stroke-width': 5, 'stroke-linecap': 'round' }, w);
        txt(f, x, P + 168, String(GCS[i]), { p: w, mid: 1, z: 24, b: 1, num: 1, c: hot ? C.crimsonD : C.ink });
        /* the left eye seen from the front: how far the iris gets */
        S('path', { d: K.spline([[x - 21, P + 220], [x - 8, P + 210], [x + 8, P + 210], [x + 21, P + 220], [x + 8, P + 230], [x - 8, P + 230]], true), fill: C.white, stroke: C.slate, 'stroke-width': 2 }, w); S('circle', { cx: x + (EYE[i] === 1 ? 13 : 3), cy: P + 220, r: 7.5, fill: hot ? C.crimson : C.navy }, w);
        if (i === 0 || i === 8) txt(f, x, P + 287, hot ? 'slow' : 'brisk', { p: w, mid: 1, z: 20, b: hot, c: hot ? C.crimsonD : C.ink }); else S('circle', { cx: x, cy: P + 281, r: 3.5, fill: C.g3 }, w); return w;
      });
      f.ys = function (v) { return P + 408 - (v - 166) / 24 * 80; }; f.yp = function (v) { return P + 500 - (v - 52) / 14 * 70; };
      f.sy = S('path', { fill: 'none', stroke: C.navy, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g); f.pu = S('path', { fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g); f.sv = txt(f, 0, 0, '', { b: 1, z: 24, num: 1, c: C.navy }); f.pv = txt(f, 0, 0, '', { b: 1, z: 24, num: 1, c: C.blue }); f.s0 = txt(f, 0, 0, '', { s: 1, num: 1, mid: 1 }); f.p0 = txt(f, 0, 0, '', { s: 1, num: 1, mid: 1 });
    }
    function draw(f, p) {
      var c = clamp(p.c, 0, 8), i = Math.floor(c + 1e-6), u = c - i, h = i < 8 ? lerp(HR[i], HR[i + 1], u) : 20, x = f.X(h), val = function (A) { return i < 8 ? lerp(A[i], A[i + 1], u) : A[8]; };
      f.col.forEach(function (g, k) { on(g, k <= c + .02 ? 1 : 0); }); f.now.setAttribute('x', r1(x - 28)); f.now.setAttribute('opacity', p.early > .5 ? 0 : 1); f.early.setAttribute('opacity', p.early > .5 ? 1 : 0);
      var path = function (A, y) { var P = []; for (var k = 0; k <= i; k++) P.push([f.X(HR[k]), y(A[k])]); P.push([x, y(val(A))]); return K.poly(P); }; f.sy.setAttribute('d', path(SYS, f.ys)); f.pu.setAttribute('d', path(PUL, f.yp));
      var put = function (t, y, v, a) { t.setAttribute('x', r1(x + 14)); t.setAttribute('y', r1(y + 8)); t.textContent = String(Math.round(v)); t.style.fill = a; }; put(f.sv, f.ys(val(SYS)), val(SYS), c > 7.98 ? C.crimsonD : C.navy); put(f.pv, f.yp(val(PUL)), val(PUL), c > 7.98 ? C.crimsonD : C.blue);
      f.li.forEach(function (q, k) { var hit = p.hit > .5 && CARD[k][1]; q.bar.setAttribute('opacity', hit ? 1 : 0); q.w.style.opacity = hit ? 1 : 0; });
    }
    K.define('vertigo-watch', {
      ms: 1100, narrow: [1000, 760], lay: lay, fixLabels: false, params: { c: 0, hit: 0, early: 0 }, snap: ['hit', 'early'],
      aria: 'A card with four reasons to operate, and beside it the checks of one day from 08:30 to 20:00: the voice it takes to wake him, GCS, left eye, pupils, pressure and pulse.',
      build: build, draw: draw,
      story: function () {
        return [
          { c: 0, cap: cap('Day 2, 08:30, intensive care. Four lines on a card taped to his monitor, and a nurse who wakes him every hour. Say “now” when you would call.') },
          { c: 5, cap: cap('17:00. Eight hours, and nothing on the card.') },
          { c: 6, cap: cap('18:00. He yawns, and it takes a louder voice than at four o’clock. Do you call?') },
          { c: 7, cap: cap('19:00. The voice stays loud, the signs are the same. The intensive care doctor examines him and moves the CT up from 21:00 to 20:15.') },
          { c: 8, cap: cap('20:00. Read down the column.') },
          { c: 8, hit: 1, cap: cap('Three of four lines in the same hour. One page goes to everybody at 20:02.') },
          { c: 8, hit: 1, early: 1, cap: cap('The first change was the voice, two hours earlier, and no line of the card named it. Which line would you add?') }];
      }
    });
  })();

  /* ==================================================================== 8. vertigo-danger
     How long do you keep waking him? 93 people with a large stroke in the cerebellum: 33 of them swell dangerously, and when. The room bets on an hour first.
     Baki 2025: all 33 on day 2 to 6 (hour 24 to 144), median on day 3 (hour 48 to 72), 13 after hour 72. Where a dot lies inside its bracket is not known. */
  (function () {
    var N = 93, HOT = 33, EARLY = 20, PLAN = [25, 144];
    function lay(o) {
      var W = o.w || 1456, nar = W < 1200, H = o.h || (nar ? 700 : 552);
      return nar ? { W: W, H: H, nar: nar, gx: 0, gy: 66, pt: 25, cols: 31, x0: 30, x1: 970, ax: 440, op: 520, tw: 1000 } : { W: W, H: H, gx: 0, gy: 128, pt: 27, cols: 10, x0: 400, x1: 1420, ax: 356, op: 436, tw: 290 };
    }
    function build(f) {
      var L = f.L, g = f.layer('axis'), d = f.layer('dots'); f.user = { day: null }; f.X = function (h) { return L.x0 + h / 168 * (L.x1 - L.x0); };
      para(f, 0, 26, L.tw, N + ' people with a large stroke in the cerebellum', { b: 1, z: 24, c: C.navy }); f.third = para(f, 0, L.nar ? 164 : L.gy + 10 * L.pt + 26, L.tw, HOT + ' became hard to wake from the swelling', { b: 1, z: 22, c: C.crimsonD });
      f.band = S('rect', { x: f.X(48), y: L.ax - 176, width: f.X(72) - f.X(48), height: 176, fill: C.sky, 'fill-opacity': .26, opacity: 0 }, g); f.bt = para(f, f.X(60) - 32, L.ax + 32, 180, 'median', { b: 1, z: 20, c: C.blue });
      ln(g, L.x0, L.ax, L.x1, L.ax, C.slate, 2.4); for (var h = 0; h <= 168; h += 24) { ln(g, f.X(h), L.ax, f.X(h), L.ax + 9, C.slate, 2); txt(f, f.X(h), L.ax + 32, String(h), { mid: 1, z: 20, num: 1, end: 0 }); } txt(f, L.x1, L.ax - 10 + 66, 'hours since the start', { s: 1, end: 1 });
      /* who and where: 33 of the dots travel to the axis */
      f.dot = []; for (var i = 0; i < N; i++) { var hot = i % 3 === 1 && i < 98 || i === 91 || i === 92 ? 1 : 0; f.dot.push({ e: S('circle', { r: L.nar ? 8.5 : 9.6, 'stroke-width': 2 }, d), x: L.gx + L.pt / 2 + (i % L.cols) * L.pt, y: L.gy + L.pt / 2 + Math.floor(i / L.cols) * L.pt, hot: hot }); }
      var n = 0; f.dot.forEach(function (q) { if (!q.hot || n >= HOT) { q.hot = 0; return; } var early = n < EARLY, k = early ? n : n - EARLY, per = early ? 10 : 7, a = f.X(early ? 48 : 108), dx = early ? Math.min(L.pt + 5, (f.X(72) - f.X(24)) / 10.2) : L.pt + 5; q.tx = a + ((k % per) - ((early ? 10 : (k < 7 ? 7 : 6)) - 1) / 2) * dx; q.ty = L.ax - 34 - Math.floor(k / per) * (L.pt + 5); q.n = n++; });
      f.br = S('g', { class: 'ak-fade' }, f.ov); [[24, 71, EARLY + ' people', 'up to hour 72'], [73, 144, HOT - EARLY + ' people', 'after hour 72']].forEach(function (q) { var y = L.ax - 96, a = f.X(q[0]), b = f.X(q[1]); S('path', { d: 'M' + r1(a) + ' ' + y + 'v-9H' + r1(b) + 'v9', fill: 'none', stroke: C.navy, 'stroke-width': 2 }, f.br); var tx = q[0] < 25 ? f.X(27) : a; txt(f, tx, y - 42, q[2], { p: f.br, b: 1, z: 24, c: C.navy }); txt(f, tx, y - 18, q[3], { p: f.br, s: 1 }); });
      /* Daniel, today */
      f.me = S('g', null, f.ov); ln(f.me, f.X(25), L.ax - (L.nar ? 190 : 250), f.X(25), L.ax + 9, C.navy, 3); txt(f, f.X(25) + 10, L.ax - (L.nar ? 176 : 236), 'Daniel, this morning', { p: f.me, b: 1, z: 22, c: C.navy });
      /* the bet */
      f.bet = []; f.flag = S('g', { opacity: 0 }, f.ov); f.fl = S('path', { stroke: C.g3, 'stroke-width': 3, 'stroke-dasharray': '8 7', fill: 'none' }, f.flag); f.ft = txt(f, 0, 0, '', { p: f.flag, b: 1, z: 20, c: C.muted });
      for (var k = 2; k <= 7; k++) (function (k) { f.bet.push(button(f, f.X(k * 24) - 34, L.ax - 74, 68, 40, String(k * 24), function () { f.user.day = f.user.day === k ? null : k; draw(f, f.params); }, { z: 20, aria: 'Stop after hour ' + k * 24 })); })(k);
      f.q = txt(f, f.X(25) + 12, L.ax - 92, 'After which hour do you let him sleep through the night?', { b: 1, z: 22, c: C.navy });
      /* what this team does with it */
      f.op = S('g', { class: 'ak-fade' }, f.ov); var py = L.op + 16; S('path', { d: 'M' + r1(f.X(PLAN[0])) + ' ' + py + 'H' + r1(f.X(PLAN[1])), stroke: C.navy, 'stroke-width': 8 }, f.op); S('path', { d: 'M' + r1(f.X(PLAN[1])) + ' ' + (py - 14) + 'v28', stroke: C.navy, 'stroke-width': 4 }, f.op);
      txt(f, f.X(PLAN[0]), py + 40, 'Daniel’s plan: woken every two hours until here', { p: f.op, b: 1, z: 22, c: C.navy });
    }
    function draw(f, p) {
      var L = f.L, d = f.user.day; f.dot.forEach(function (q) { var t = q.hot ? clamp(p.fly * 1.5 - q.n / HOT * .5, 0, 1) : 0, a = mj(t), on1 = q.hot && p.fly > .02; q.e.setAttribute('cx', r1(q.hot ? lerp(q.x, q.tx, a) : q.x)); q.e.setAttribute('cy', r1(q.hot ? lerp(q.y, q.ty, a) - 60 * Math.sin(Math.PI * a) : q.y)); q.e.setAttribute('fill', on1 ? C.crimson : p.fly > .02 ? 'none' : C.g1); q.e.setAttribute('stroke', on1 ? C.crimson : C.g3); });
      on(f.third, p.fly > .3); on(f.br, p.fly > .8 ? 1 : 0); f.band.setAttribute('opacity', p.fly > .8 ? 1 : 0); on(f.bt, p.fly > .8); f.bet.forEach(function (b, i) { b.show(p.fly < .05); b.press(d === i + 2); }); on(f.q, p.fly < .05); on(f.op, p.op > .5);
      f.flag.setAttribute('opacity', d && p.fly > .5 ? 1 : 0); if (d) { var x = f.X(d * 24); f.fl.setAttribute('d', 'M' + r1(x) + ' ' + (L.ax - 180) + 'V' + L.ax); f.ft.setAttribute('x', r1(x + (d > 5 ? -8 : 8))); f.ft.setAttribute('y', L.ax - 186); f.ft.setAttribute('class', d > 5 ? 'ak-b ak-end' : 'ak-b'); f.ft.textContent = d < 3 ? 'you stop: more than half still to come' : d === 3 ? 'you stop: 13 still to come' : d > 5 ? 'you stop: nobody after this' : 'you stop: some of the 13 still to come'; }
    }
    K.define('vertigo-danger', {
      ms: 1500, narrow: [1000, 700], lay: lay, fixLabels: false, params: { fly: 0, op: 0 }, snap: ['op'],
      aria: 'Ninety-three dots, one for each person, and an axis of hours since the start. Thirty-three of the dots travel to the time at which these people became hard to wake.',
      build: build, draw: draw,
      story: function () {
        return [
          { cap: cap('Waking a man every two hours costs him his sleep and the nurse her night. How long is it worth it? Bet on an hour.') },
          { fly: 1, cap: cap('33 of 93 swelled dangerously, every one of them on the second to the sixth day, 13 after hour 72 [@Baki2025]. Where a dot sits inside its bracket is not known.') },
          { op: 1, cap: cap('No trial has tested when it is safe to stop, and the guideline calls it an open question [@Prabhakaran2026]. This team wakes him for six days, longer if he is drowsy.') }];
      }
    });
  })();
})();
