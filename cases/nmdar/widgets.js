/* Figures made for the case "She isn't herself" (nmdar, Aaliyah Brooks, 23).
   Built from work/nmdar/fig/src/*.js by work/nmdar/fig/build.sh: edit the sources, not this file. The caps of a figure describe it step by step.
   Kinds: nmdar-weeks, nmdar-note, nmdar-mouth, nmdar-breath (widgets.js) · nmdar-night, nmdar-hundred, nmdar-tumor, nmdar-storm (widgets_a.js) · nmdar-recovery, nmdar-kinds (widgets_b.js).
   Contract: DESIGN.md section 8. Built on window.AnatomyKit (frame, captions, buttons), window.RigKit (her face), window.NEUROPHYS (EEG).
   The patient's RIGHT is on the LEFT of every picture. Values: dossiers/nmdar.facts.md; published numbers: dossiers/nmdar.md and the paper named beside them. */

/* ==================================================================== core
   N.define(kind, def) registers a figure. def = { wide: [w, h], narrow: [w, h], cut, steps, caps, aria, build(f), state(n, f), draw(f, P), time, controls(f) }.
   state(n) gives the complete set of numbers of step n, draw paints any set of numbers, also one between two steps: so every moment is a clean picture,
   and jumping or going back always ends in the same place. */
(function () {
  'use strict';
  const K = window.AnatomyKit;
  if (window.NMDARFIG) return;
  if (!K || !K.host || !K.controls) { if (window.console) console.warn('nmdar widgets: engine/anatomy.js is missing, the figures of this case will not draw'); return; }
  const N = window.NMDARFIG = { defs: {} }, C = K.C, S = K.S, H = K.H, mix = K.mix, r1 = K.r1, clamp = K.clamp, lerp = K.lerp, textW = K.textW;
  N.INK = '#1A1A1A'; const isN = v => typeof v === 'number' && isFinite(v);
  /* 0 to 1 while x goes from a to b, soft at both ends */
  N.ramp = (x, a, b) => { const t = clamp((x - a) / ((b - a) || 1e-9), 0, 1); return t * t * (3 - 2 * t); };
  N.lin = (x, a, b) => clamp((x - a) / ((b - a) || 1e-9), 0, 1);
  N.rng = K.rng;

  /* ---------- citations: numbered by the app when the case has the paper, otherwise left out */
  N.cite = s => String(s == null ? '' : s).replace(/\s*\[(@[^\]]+)\]/g, (m, k) => { const A = window.CONSULT; if (!A || !A.H) return ''; let h = ''; try { h = A.H('[' + k + ']'); } catch (e) { return ''; } return /missing/.test(h) || h.indexOf('[@') >= 0 ? '' : h; });

  /* ---------- drawing helpers */
  N.g = (parent, at) => S('g', at, parent);
  N.path = (parent, d, at) => S('path', Object.assign({ d, fill: 'none', stroke: C.slate, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, at), parent);
  N.line = (parent, x1, y1, x2, y2, at) => N.path(parent, 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), Object.assign({ 'stroke-width': 1.5, 'stroke-linecap': 'butt' }, at));
  N.op = (e, v) => { e.setAttribute('opacity', v <= 0.004 ? 0 : v >= 0.996 ? 1 : Math.round(v * 1000) / 1000); e.style.pointerEvents = v < .05 ? 'none' : ''; return e; };
  N.move = (e, x, y, k, rot) => { e.setAttribute('transform', 'translate(' + r1(x) + ' ' + r1(y) + ')' + (rot ? ' rotate(' + r1(rot) + ')' : '') + (k != null && k !== 1 ? ' scale(' + Math.round(k * 1000) / 1000 + ')' : '')); return e; };
  /* one line of text. o: { s: size, b: bold, a: 'middle' | 'end', c: color, num: tabular } */
  N.text = (parent, x, y, str, o) => { o = o || {}; return S('text', { x: r1(x), y: r1(y), text: str, style: 'font-size:' + (o.s || 20) + 'px;font-weight:' + (o.b ? 700 : 400) + ';fill:' + (o.c || C.ink) + (o.num ? ';font-variant-numeric:tabular-nums' : '') + (o.i ? ';font-style:italic' : ''), 'text-anchor': o.a, class: o.halo ? 'ak-halo' : null }, parent); };
  /* wrapped text with **bold** words. Returns the group; .h is the height, .lines the number of lines */
  N.para = (parent, x, y, w, str, o) => {
    o = o || {}; const s = o.s || 20, lh = o.lh || Math.round(s * 1.27), g = S('g', null, parent), words = []; let bold = !!o.b;
    String(str).split('\n').forEach((par, pi) => { if (pi) words.push(null); par.split(/(\*\*)/).forEach(t => { if (t === '**') { bold = !bold; return; } t.split(/(\s+)/).forEach(q => { if (q === '') return; if (/^\s+$/.test(q)) { words.push({ sp: 1 }); return; } words.push({ t: q, b: bold }); }); }); });
    let line = [], lw = 0, n = 0, gap = false; const spw = textW(' ', s, false);
    const flush = () => { if (line.length) { const xx = o.a === 'middle' ? x - lw / 2 : o.a === 'end' ? x - lw : x, e = S('text', { x: r1(xx), y: r1(y + n * lh), style: 'font-size:' + s + 'px;fill:' + (o.c || C.ink) }, g); let cur = null, node = null; line.forEach((q, i) => { const t = (i && q.gap ? (cur !== q.b ? '\u00a0' : ' ') : '') + q.t; if (cur !== q.b) { node = S('tspan', { style: 'font-weight:' + (q.b ? 700 : 400) + (q.b && o.bc ? ';fill:' + o.bc : '') }, e); node.textContent = ''; cur = q.b; } node.textContent += t; }); } n++; line = []; lw = 0; gap = false; };
    words.forEach(q => { if (q === null) { flush(); return; } if (q.sp) { gap = true; return; } const ww = textW(q.t, s, q.b), add = line.length && gap ? spw : 0; if (line.length && gap && lw + add + ww > w) { flush(); line.push({ t: q.t, b: q.b, gap: false }); lw = ww; gap = false; return; } line.push({ t: q.t, b: q.b, gap: gap && !!line.length }); lw += add + ww; gap = false; });
    flush(); g.h = n * lh; g.lines = n; return g;
  };
  /* leader line: straight, no head */
  N.lead = (parent, x1, y1, x2, y2, c) => S('path', { class: 'ak-lead', d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), style: c ? 'stroke:' + c : null }, parent);
  N.bracket = (parent, x, y0, y1, w, at) => N.path(parent, 'M' + r1(x) + ' ' + r1(y0) + 'h' + w + 'V' + r1(y1) + 'h' + (-w), Object.assign({ stroke: C.navy, 'stroke-width': 2, 'stroke-linejoin': 'miter', 'stroke-linecap': 'butt' }, at));
  N.grad = (f, stops, at) => { const id = K.uid('n'), g = S(at && at.r != null ? 'radialGradient' : 'linearGradient', Object.assign({ id }, at || { x1: 0, y1: 0, x2: 0, y2: 1 }), f.defs); stops.forEach(q => S('stop', { offset: q[0], 'stop-color': q[1], 'stop-opacity': q[2] }, g)); return 'url(#' + id + ')'; };
  N.clip = (f, d) => { const id = K.uid('c'), c = S('clipPath', { id }, f.defs); S('path', { d }, c); return 'url(#' + id + ')'; };
  N.clipBox = (f, x, y, w, h) => { const id = K.uid('c'), c = S('clipPath', { id }, f.defs), r = S('rect', { x, y, width: w, height: h }, c); return { url: 'url(#' + id + ')', r }; };
  /* soft matte shade along the inner edge of a shape (nested strokes, stays vector) */
  N.shade = (f, d, parent, color, w, a) => { const g = S('g', { 'clip-path': N.clip(f, d), 'pointer-events': 'none' }, parent), n = 5; for (let i = n; i > 0; i--) S('path', { d, fill: 'none', stroke: color || C.slate, 'stroke-width': r1(w * 2 * i / n), 'stroke-opacity': (a || .2) / n * 1.4, 'stroke-linejoin': 'round' }, g); return g; };
  /* an antibody: tips at (±w, 0), stem up (dir -1) or down (1). Same shape as in the kit's synapse */
  N.antibody = (parent, w, dir, col, k) => { const g = S('g', null, parent), u = k || 1, d = 'M' + r1(-w) + ' 0L' + r1(-2.6 * u) + ' ' + r1(dir * w * 1.15) + 'V' + r1(dir * (w * 1.15 + 24 * u)) + 'M' + r1(w) + ' 0L' + r1(2.6 * u) + ' ' + r1(dir * w * 1.15) + 'V' + r1(dir * (w * 1.15 + 24 * u)); col = col || C.crimson; N.path(g, d, { stroke: mix(col, C.ink, .3), 'stroke-width': 8.4 * u }); N.path(g, d, { stroke: col, 'stroke-width': 5.2 * u }); return g; };

  /* ---------- one mounted figure */
  class Fig {
    constructor(el, kind, def, o) {
      const cw = el.clientWidth || 1456; this.el = el; this.kind = kind; this.def = def; this.o = o; this.user = {}; this.P = null; this.loops = []; this.timers = []; this.dead = false;
      this.nar = !!def.narrow && (o.layout ? o.layout === 'narrow' : cw < (def.cut || 1120)); const z = this.nar ? def.narrow : def.wide; this.W = z[0]; this.H = z[1]; this.n = 0; this.steps = typeof def.steps === 'function' ? def.steps(this) : def.steps;
    }
    seen() { const e = this.el; return !e.isConnected || this.dead ? -1 : e.getClientRects().length ? 1 : 0; }
    after(ms, fn) { const id = setTimeout(() => { if (this.seen() >= 0) fn(); }, K.still() ? 0 : ms); this.timers.push(id); return id; }
    clearTimers() { this.timers.forEach(clearTimeout); this.timers = []; }
    /* cb(t in seconds, dt) on every frame while the figure is on screen; one still picture with reduced motion */
    loop(cb) {
      const f = this, q = { dead: false, stop() { q.dead = true; f.loops = f.loops.filter(z => z !== q); } }; f.loops.push(q); if (K.still()) { cb(f.def.still == null ? 0 : f.def.still, 0); return q; }
      let t = 0, last = null; const run = ts => { if (q.dead) return; const v = f.seen(); if (v < 0) { q.dead = true; return; } if (!v) { last = null; setTimeout(() => { if (!q.dead) requestAnimationFrame(run); }, 350); return; } const dt = last == null ? 0 : Math.min(.05, (ts - last) / 1000); last = ts; t += dt; cb(t, dt); requestAnimationFrame(run); }; requestAnimationFrame(run); return q;
    }
    /* move from the numbers on screen to a target. anim: true = forward (with delays), 'quick' = back or a click, false = at once */
    go(T, anim) {
      const f = this, d = f.def; if (!f.P) f.P = {}; if (f.job) { f.job.dead = true; f.job = null; if (anim === true && f.T) Object.assign(f.P, f.T); } f.T = T; const from = Object.assign({}, f.P), keys = Object.keys(T).filter(k => isN(T[k]) && isN(from[k]) && T[k] !== from[k]);
      Object.keys(T).forEach(k => { if (!isN(T[k]) || !isN(from[k])) f.P[k] = T[k]; });
      if (!anim || K.still() || !keys.length) { Object.assign(f.P, T); d.draw(f, f.P); return; }
      const tm = (typeof d.time === 'function' ? d.time(f, from, T) : d.time) || {}, quick = anim === 'quick', L = keys.map(k => { const q = tm[k] || []; return { k, a: from[k], b: T[k], d: quick ? 0 : q[0] || 0, ms: quick ? Math.min(q[1] || 420, 420) : q[1] || 650, e: K.ease[q[2] || 'io'] || K.ease.io }; }), end = L.reduce((m, q) => Math.max(m, q.d + q.ms), 0), job = f.job = { dead: false }; let t0 = null;
      const run = ts => { if (job.dead || f.seen() < 0) return; if (t0 == null) t0 = ts; const t = ts - t0; L.forEach(q => { f.P[q.k] = t <= q.d ? q.a : t >= q.d + q.ms ? q.b : lerp(q.a, q.b, q.e((t - q.d) / q.ms)); }); d.draw(f, f.P); if (t < end) requestAnimationFrame(run); else { job.dead = true; f.job = null; } }; requestAnimationFrame(run);
    }
    refresh(anim) { const c = this.show(this.n, anim == null ? 'quick' : anim); this.h.setCap(N.cite(c)); if (this.upd) this.upd(); }
    show(n, anim) { const d = this.def, back = n < this.n; this.n = n; if (d.before) d.before(this, n, anim, back); const T = d.state(n, this); this.go(T, anim); if (d.after) d.after(this, n, anim); if (this.upd) this.upd(); return (d.caption ? d.caption(this, n) : (d.caps || [])[n]) || ''; }
    /* a clickable group: pointer, and no text selection */
    tap(e, fn) { e.style.cursor = 'pointer'; e.addEventListener('click', ev => { ev.stopPropagation(); fn(ev); }); return e; }
    /* position of a mouse event in design px */
    at(ev) { const r = this.svg.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * this.W, (ev.clientY - r.top) / r.height * this.H]; }
    /* press and drag on an element: fn([x, y], 'down' | 'move' | 'up') */
    drag(e, fn) { const f = this; let on = false; e.style.cursor = 'pointer'; e.style.touchAction = 'none'; e.addEventListener('pointerdown', ev => { on = true; if (e.setPointerCapture) try { e.setPointerCapture(ev.pointerId); } catch (x) { /* synthetic event */ } fn(f.at(ev), 'down'); ev.preventDefault(); }); e.addEventListener('pointermove', ev => { if (on) fn(f.at(ev), 'move'); }); const up = ev => { if (on) { on = false; fn(f.at(ev), 'up'); } }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); return e; }
    destroy() { this.dead = true; if (this.job) this.job.dead = true; this.loops.forEach(q => { q.dead = true; }); this.loops = []; this.clearTimers(); if (this.def.destroy) this.def.destroy(this); }
  }
  N.define = (kind, def) => { N.defs[kind] = def; };
  const mount = (el, kind) => {
    let o = {}; const raw = el.getAttribute('data-opts'); if (raw) try { o = JSON.parse(raw); } catch (e) { console.warn(kind + ': data-opts is not valid JSON (' + e.message + ')'); }
    el.__api = { steps: 0, setStep() {}, destroy() {} };
    const def = N.defs[kind], f = new Fig(el, kind, def, Object.assign({}, def.defaults, o)); o = f.o;
    const h = f.h = K.host(el, o, { W: f.W, H: f.H, aria: typeof def.aria === 'function' ? def.aria(f) : def.aria, caption: true, steps: () => f.steps, run: (n, anim) => N.cite(f.show(n, anim)), destroy: () => f.destroy() });
    f.svg = h.svg; f.defs = S('defs', null, h.svg); f.root = S('g', { class: 'nf-root' }, h.svg); f.svg.style.userSelect = 'none'; def.build(f);
    const ctl = def.controls && o.controls !== false ? def.controls(f) : null; if (ctl && ctl.length) f.upd = K.controls(h.w, ctl, k => f.user[k], (k, v, dragging) => { f.user[k] = v; if (def.input) def.input(f, k, v, dragging); f.refresh(dragging ? false : 'quick'); });
    h.mkFoot(); h.api.setStep(o.step || 0); return h.api;
  };
  const W = window.WIDGETS = window.WIDGETS || [];
  W.push(function mountNmdar(root) { (root || document).querySelectorAll('[data-anim^="nmdar-"]').forEach(el => { const k = el.getAttribute('data-anim'); if (!el.__api && N.defs[k]) try { el.__api = mount(el, k); } catch (e) { delete el.__api; console.error(k, e); } }); });
})();
/* ==================================================================== 1. nmdar-weeks : two weeks on one page
   The team's story, then their three labels tested against time. Day 0 = the day of the page; t in days, 0 = midnight at the start of Day 0. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, lerp = K.lerp, ramp = N.ramp, T = N.text;
  const DOSE1 = -5.118, LAST = -1.417, NOW = .4375, ADM = -5.153;                 /* olanzapine 21:10 on Day −6, last haloperidol 14:00 on Day −2, the page 10:30 on Day 0, arrival on the unit 20:20 on Day −6 */
  const LANES = [['Sleep', 'hours a night'], ['Thought'], ['Speech'], ['Stiffness', 'CK, U/L'], ['Temperature'], ['Pulse', 'daily swing'], ['Seizures'], ['Mouth, hands'], ['Breathing']];
  const HR = [[-5.5, 72, 118], [-4.5, 76, 124], [-3.5, 70, 108], [-2.5, 68, 116], [-1.5, 64, 132], [-.5, 56, 128], [.22, 62, 138]];
  const SLEEP = [[-9.5, 0], [-8.5, 0], [-7.5, 0], [-5.5, 1], [-4.5, 2], [-3.5, 3], [-2.5, 4], [-1.5, 0], [-.5, 3], [.22, 1]];
  const DOSES = [-4.556, -4.3, -4.08, -3.67, -3.42, -3.08, -2.67, -2.42, -2.08, -1.67, LAST];
  /* what happened. a..b = band, a alone = one moment. on = page (what the page says), early (before the first dose), unit (seen on the unit, not on the page), after (after the last dose) */
  const EV = [
    { l: 4, a: -15, b: -10.3, on: 'early', t: 'headache, aches, 38.1 °C', n: 'headache, 38.1 °C', d: '**Day −15 to −11, Hannah:** “She had the flu, or something like it. Headache, everything ached, 100.6 on our thermometer.” That is 38.1 °C.' },
    { l: 0, a: -10, b: -7, on: 'early', d: '**Three nights without sleep, Priya:** “She was vacuuming at four in the morning. She wasn’t even tired.”' },
    { l: 1, a: -10, b: ADM, on: 'early', t: 'wall writing, “poisoned” food', n: '“poisoned” food', d: '**From Day −10, Hannah:** “She was writing on her bedroom wall. Then it was our names with times next to them, like she was charting us.”' },
    { l: 2, a: -8.4, on: 'early', t: 'repeats herself', n: 'asks again', d: '**Day −9, her mother:** “She asked me what day my birthday dinner was. Twenty minutes later she called and asked me again. Four times.”' },
    { l: 6, a: -7.2, on: 'early', t: 'stares, left hand jerks, 30 s', n: 'left hand jerks', left: 1, d: '**Day −8, Hannah:** “Her left hand started jumping, the one with the mug in it. She was staring at the steam. I haven’t told anyone, nobody asked.”' },
    { l: 7, a: -6.25, b: NOW, on: 'early', t: 'chews with an empty mouth', n: 'chews, mouth empty', left: 1, d: '**Day −7, a 20-second video on Priya’s phone:** “I asked her if it was gum, and she opened wide and showed me. Nothing.”' },
    { l: 2, a: -5.28, on: 'early', t: 'repeats your words', n: 'echoes', d: '**Day −6, 17:09, paramedic:** “Now and then gives my question back to me instead of an answer.”' },
    { l: 5, a: -5.88, on: 'early', t: '118, then 72 an hour later', n: '118, then 72', left: 1, bar: 1, d: '**Day −6, before any drug:** pulse 118 at 17:50, 72 at 18:50, lying quietly. The admission note says “agitation”.' },
    { l: 1, a: ADM, b: -1.6, on: 'page', t: 'psychosis', d: '**On the page:** “First-break psychosis, day 6 of admission.”' },
    { l: 3, a: -3, b: NOW, on: 'page', t: 'stiff', d: '**Day −3, charge nurse:** “Her arms were stiff when we changed her gown.” Two doses of benztropine changed nothing.' },
    { l: 4, a: -1.4, on: 'page', t: '38.4 °C', d: '**Day −2, 14:20:** 38.4 °C, once. The definition of neuroleptic malignant syndrome asks for more than 38.0 °C twice [@Gurrera2011].' },
    { l: 6, a: .32, on: 'page', t: 'seizure', t2: 'left arm first', left: 1, d: '**Day 0, 07:40, technician:** “First? Her left arm. I told the doctor that, but I think they wrote ‘generalized.’”' },
    { l: 2, a: -2, b: NOW, on: 'after', t: 'silent', d: '**Day −2 to 0, night nurse:** “On Saturday she still said ‘no’ and ‘water.’ Since Sunday evening she only gives you back your own words.”' },
    { l: 8, a: .125, on: 'after', t: 'pauses, 12 s', left: 1, d: '**Day 0, 03:00, night nurse:** “I counted twelve seconds, and then she just starts again. I wrote ‘apnea?’ on the board. The board gets wiped at seven.”' }
  ];
  /* the three labels, and what each one says at step 1, 3 and 4 */
  const LAB = [
    { a: 0, b: 2, t: '“Psychosis”', s: ['explains sleep, thought and speech', 'brings no fever and no jerking hand', 'brings no pauses in breathing'] },
    { a: 3, b: 5, t: '“NMS”', s: ['neuroleptic malignant syndrome: stiff, hot, fast pulse after an antipsychotic', 'the pulse swung before the first dose', 'the muscle enzyme CK falls, yet she gets worse'] },
    { a: 6, b: 6, t: '“Lowered threshold”', s: ['haloperidol makes a seizure easier', 'first spell: two days before the first dose', 'first spell: two days before the first dose'] }
  ];
  N.define('nmdar-weeks', {
    wide: [1456, 578], narrow: [900, 762], steps: 5, aria: 'Two weeks of one patient on a time line: nine lanes for sleep, thought, speech, stiffness, temperature, pulse, seizures, mouth and breathing, with the days on which drugs were given.',
    caps: [
      'What the page says: six days in hospital, psychosis, haloperidol, then stiffness and fever, then a seizure.',
      'The team’s three labels. Each one fits its lanes. Two of them blame the drug: stiffness, fever and the seizure came after it.',
      'So test it with time. If the drug did this, what should you find to the left of the first dose? **Say it before you look.**',
      'Her roommates, her mother, the paramedic and the admission note fill it in. **Seven of nine lanes had started before the first dose.**',
      'And the other end. NMS can take a week or two to settle, so 45 hours alone prove nothing. But CK falls while speech goes, the pulse swings wider and breathing starts to pause.',
      'Three labels explain three pieces. One illness of the brain explains all nine lanes and the order in which they came. That is a reason for spinal fluid, EEG and MRI today.'
    ].map(s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')),
    time: (f, a, b) => ({ early: [100, 1700, 'lin'], lab: [0, 600], after: [100, 900], one: [350, 700], q: [200, 500], first: [0, 500], s1: [b.early > a.early ? 1500 : 0, 350], s2: [b.s2 ? 1750 : 0, 450], s3: [500, 500] }),
    state: n => ({ lab: n >= 1 && n < 5 ? 1 : 0, s1: n < 3 ? 1 : 0, s2: n === 3 ? 1 : 0, s3: n >= 4 ? 1 : 0, q: n === 2 ? 1 : 0, first: n >= 2 ? 1 : 0, early: n >= 3 ? 1 : 0, after: n >= 4 ? 1 : 0, dimE: n === 4 ? 1 : 0, one: n >= 5 ? 1 : 0 }),
    build(f) {
      const nar = f.nar, W = f.W, Hh = f.H, g = f.root, x0 = nar ? 150 : 190, x1 = nar ? 888 : 1166, top = 42, rh = nar ? 58 : 49, q = f.q = { ev: [], lab: [] }, X = q.X = t => x0 + (t + 15) / 16 * (x1 - x0), Yc = i => top + rh * (i + .5), yB = top + rh * 9, dr = yB + 24, ax = yB + 60;
      /* home and hospital, days */
      const hd = N.g(g); [[-15, ADM, 'at home'], [ADM, 1, nar ? 'psychiatry unit' : 'on the psychiatry unit']].forEach((z, i) => { const a = X(z[0]) + (i ? 4 : 0), b = X(z[1]); N.line(hd, a, 27, b, 27, { stroke: i ? C.navy : C.g3, 'stroke-width': 3 }); T(hd, a, 17, z[2], { c: C.muted }); });
      for (let i = 0; i <= 9; i++) N.line(g, 0, top + rh * i, x1, top + rh * i, { stroke: C.hair, 'stroke-width': i && i < 9 ? 1 : 1.5 });
      LANES.forEach((l, i) => { T(g, 0, Yc(i) + (l[1] ? (nar ? -4 : -2) : 7), l[0], { s: nar ? 20 : 21, b: 1, c: C.navy }); if (l[1]) T(g, 0, Yc(i) + (nar ? 19 : 18), l[1], { c: C.muted }); });
      /* the side nobody asked about */
      q.cur = N.g(g); S('rect', { x: X(-15), y: top + 1, width: X(ADM) - X(-15) - 2, height: rh * 9 - 2, fill: C.band }, q.cur); q.curT = N.para(q.cur, (X(-15) + X(ADM)) / 2, top + rh * 4.2, X(ADM) - X(-15) - 60, 'Before admission: not on the page', { a: 'middle', s: 22, c: C.muted }); q.curQ = S('text', { x: r1((X(-15) + X(ADM)) / 2), y: r1(top + rh * 5.1), 'text-anchor': 'middle', class: 'ak-ser', style: 'font-size:' + (nar ? 120 : 150) + 'px;fill:' + C.navy, text: '?' }, g);
      /* after the last dose */
      q.aft = N.g(g); S('rect', { x: X(LAST), y: top + 1, width: X(NOW) - X(LAST), height: rh * 9 - 2, fill: mix(C.sky, C.cream, .72) }, q.aft);
      const lay = N.g(g);
      /* numbers of the chart */
      q.sleep = SLEEP.map(z => { const e = T(lay, X(z[0]), Yc(0) + 7, String(z[1]), { a: 'middle', num: 1, b: z[1] === 0 }); return { e, t: z[0] }; });
      q.ck = [[-1.5, '1,240'], [-.5, '985'], [.24, '610']].map(z => T(lay, X(z[0]) + (nar ? (z[0] > 0 ? 8 : z[0] < -1 ? -8 : 0) : 0), Yc(3) + (nar ? 21 : 19), z[1], { a: 'middle', num: 1 }));
      const HY = v => Yc(5) + rh * .38 - (v - 50) / 92 * rh * .76; q.hr = HR.map((z, i) => { const gg = N.g(lay), xx = X(z[0]) - (nar ? 13 : 17) - (i ? 0 : nar ? 12 : 15); S('rect', { x: r1(xx), y: r1(HY(z[2])), width: nar ? 8 : 12, height: r1(HY(z[1]) - HY(z[2])), fill: i ? C.slate : C.crimson }, gg); T(gg, xx + (nar ? 11 : 18), Yc(5) + 7, String(z[2] - z[1]), { num: 1, b: i > 3 }); return { t: z[0], g: gg }; });
      /* events */
      EV.forEach((e, i) => {
        const y = Yc(e.l), band = e.b != null, a = X(e.a), b = band ? X(e.b) : a, gg = N.g(lay), z = { d: e, g: gg, i }, two = nar && e.l !== 1 && e.l !== 4 && e.l !== 3 || e.l === 3, col = e.on === 'early' ? C.crimson : C.navy; z.y = y;
        const words = nar && e.n ? e.n : e.t, yt = e.l === 3 ? y - 5 : y + 7;
        if (e.l === 0) z.m = N.path(gg, 'M' + r1(a + 6) + ' ' + r1(y + 14) + 'H' + r1(b - 4), { stroke: col, 'stroke-width': 3, 'stroke-linecap': 'butt' });
        else if (band && e.l !== 7) { const hh = e.l === 3 ? (nar ? 24 : 21) : nar ? 32 : 28; z.m = S('rect', { x: r1(a + 1), y: r1(e.l === 3 ? y - hh + 3 : y - hh / 2), width: r1(b - a - 2), height: hh, fill: mix(col, C.cream, e.on === 'early' ? .8 : .84) }, gg); z.edge = S('rect', { x: r1(a + 1), y: r1(e.l === 3 ? y - hh + 3 : y - hh / 2), width: 4, height: hh, fill: col }, gg); if (words) z.t = T(gg, a + 13, yt, words, { c: C.ink }); }
        else if (band) { z.m = N.path(gg, 'M' + r1(a) + ' ' + r1(y) + 'H' + r1(b), { stroke: col, 'stroke-width': 4, 'stroke-linecap': 'butt' }); S('circle', { cx: r1(a), cy: r1(y), r: 8, fill: col, stroke: C.cream, 'stroke-width': 2 }, gg); z.t = T(gg, a - 16, y + 7, words, { a: 'end' }); }
        else { if (!e.bar) z.m = S('circle', { cx: r1(a), cy: r1(y), r: 8, fill: col, stroke: C.cream, 'stroke-width': 2 }, gg); z.t = T(gg, e.left ? a - (e.bar ? 17 : 16) : a + 15, y + 7, words, { a: e.left ? 'end' : null }); if (e.t2) z.t2 = T(gg, a - 16, y + 7, e.t2, { a: 'end' }); }
        S('rect', { x: r1(Math.min(a, e.left ? a - 250 : a) - 8), y: r1(y - rh / 2 + 2), width: r1(Math.max(b - a, 120) + 16), height: rh - 4, fill: '#fff', 'fill-opacity': 0 }, gg); f.tap(gg, () => { f.user.pick = f.user.pick === i ? null : i; f.refresh('quick'); }); q.ev.push(z);
      });
      /* drugs */
      q.dr = N.g(g); T(q.dr, 0, dr + 7, nar ? 'Drugs' : 'Antipsychotic', { s: nar ? 20 : 21, b: 1, c: C.navy }); const pill = (t, c) => S('rect', { x: r1(X(t) - 2.5), y: dr - 11, width: 5, height: 22, fill: c }, q.dr); pill(DOSE1, C.blue); DOSES.forEach(t => pill(t, C.blue));
      q.d1 = [T(q.dr, X(DOSE1) - 12, dr + 7, 'olanzapine', { c: C.blue, b: 1, a: 'end' }), T(q.dr, X(DOSE1) - 12, dr + 7, 'first dose: olanzapine, 21:10', { c: C.blue, b: 1, a: 'end' })]; q.d2 = [T(q.dr, nar ? X(1) : X(LAST) + 12, dr + 7, nar ? '× 11' : 'haloperidol × 11', { c: C.blue, b: 1, a: nar ? 'end' : null }), T(q.dr, nar ? X(1) : X(LAST) + 12, dr + 7, nar ? '45 h' : 'last dose 45 h ago', { c: C.blue, b: 1, a: nar ? 'end' : null })];
      N.line(g, x0, ax - 14, x1, ax - 14, { stroke: C.slate, 'stroke-width': 2 }); (nar ? [-15, -10, -6, -2, 0] : [-15, -12, -10, -8, -6, -4, -2, 0]).forEach(d => { N.line(g, X(d + .5), ax - 14, X(d + .5), ax - 7, { stroke: C.slate, 'stroke-width': 2 }); T(g, X(d + .5), ax + 12, d ? 'Day −' + (-d) : 'Day 0', { a: 'middle', c: C.muted, num: 1 }); });
      /* first dose, last dose */
      q.first = N.g(g); N.path(q.first, 'M' + r1(X(DOSE1)) + ' ' + (top - 8) + 'V' + (dr - 11), { stroke: C.blue, 'stroke-width': 3, 'stroke-linecap': 'butt' }); 
      q.now = N.g(g); N.path(q.now, 'M' + r1(X(NOW)) + ' ' + top + 'V' + r1(top + rh * 9), { stroke: C.navy, 'stroke-width': 1.5, 'stroke-dasharray': '3 5' });
      /* the labels of the team, on the right or, in the narrow layout, below */
      const lx = nar ? 0 : x1 + 14, ly0 = ax + 48; q.lab = N.g(g);
      q.labs = LAB.map((l, i) => {
        const gg = N.g(q.lab), y0 = top + rh * l.a + 5, y1 = top + rh * (l.b + 1) - 5, z = { g: gg }, px = nar ? i * 306 : lx + 22, w = nar ? 288 : W - lx - 22, one = l.a === l.b, ty = nar ? ly0 : one ? y0 + 16 : (y0 + y1) / 2 - 26;
        if (nar) N.path(gg, 'M' + px + ' ' + (ly0 - 24) + 'H' + (px + w), { 'stroke-width': 3, stroke: C.navy, 'stroke-linecap': 'butt' }); else N.bracket(gg, lx, y0, y1, 9);
        T(gg, px, ty, l.t, { s: 22, b: 1, c: C.navy }); z.s = l.s.map((s, k) => N.para(gg, px, ty + 26, w, s, { c: k ? C.ink : C.muted, lh: 24 })); return z;
      });
      /* one illness */
      q.one = N.g(g); if (!nar) { N.path(q.one, 'M' + lx + ' ' + (top + 4) + 'h9V' + (top + rh * 9 - 4) + 'h-9', { stroke: C.crimson, 'stroke-width': 3, 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter' }); N.para(q.one, lx + 22, top + rh * 3.6, W - lx - 22, '**One illness\nof the brain**', { s: 28, lh: 33, bc: C.crimsonD }); N.para(q.one, lx + 22, top + rh * 3.6 + 72, W - lx - 22, 'Seven of nine lanes began before the first dose.', { lh: 25 }); }
      else { N.path(q.one, 'M0 ' + (ly0 - 24) + 'H900', { stroke: C.crimson, 'stroke-width': 3, 'stroke-linecap': 'butt' }); N.para(q.one, 0, ly0 + 6, W, '**One illness of the brain**', { s: 26, bc: C.crimsonD }); T(q.one, 0, ly0 + 38, 'Seven of nine lanes began before the first dose.'); }
    },
    draw(f, P) {
      const q = f.q, u = P.early; N.op(q.cur, 1 - ramp(u, 0, .12)); N.op(q.curT, 1 - P.q); N.op(q.curQ, P.q * (1 - ramp(u, 0, .1))); N.op(q.first, P.first); N.op(q.aft, P.after); N.op(q.lab, P.lab); N.op(q.one, P.one);
      const T0 = -15, T1 = -5.2, ap = t => ramp(u, .08 + .8 * (t - T0) / (T1 - T0), .2 + .8 * (t - T0) / (T1 - T0)), pick = f.user.pick, de = 1 - .5 * P.dimE;
      q.ev.forEach((z, i) => { const e = z.d; let v = e.on === 'page' ? 1 : e.on === 'early' ? ap(e.a) * de : P.after; if (e.on === 'page' && e.l !== 3) v *= 1 - .3 * P.dimE; if (pick != null) v = pick === i ? Math.max(v, e.on === 'after' ? P.after : e.on === 'early' ? u : 1) : v * .4; N.op(z.g, v); if (z.t2) { N.op(z.t, 1 - ramp(u, .85, 1)); N.op(z.t2, ramp(u, .85, 1)); } });
      const pk = pick == null ? 1 : .4; q.sleep.forEach(z => N.op(z.e, (z.t < ADM ? ap(z.t) * de : ramp(u, .85, 1)) * pk)); q.hr.forEach((h, i) => N.op(h.g, (i ? P.after : Math.max(ap(-5.5) * de, P.after)) * pk)); q.ck.forEach((e, i) => N.op(e, (i ? P.after : 1) * (pick == null ? 1 : .5)));
      N.op(q.d1[0], 1 - P.first); N.op(q.d1[1], P.first * (1 - .4 * P.dimE)); N.op(q.d2[0], 1 - P.after); N.op(q.d2[1], P.after); q.labs.forEach(z => { N.op(z.s[0], P.s1); N.op(z.s[1], P.s2); N.op(z.s[2], P.s3); });
    },
    before(f, n) { f.user.pick = null; },
    caption(f, n) { const p = f.user.pick; return p != null ? EV[p].d.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') : f.def.caps[n]; }
  });
})();
/* ==================================================================== 2. nmdar-note : the red-flag check
   Her psychiatry admission note, word for word where it matters. The room marks the lines that do not fit a primary psychosis; then each is shown with the excuse that hid it. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, ramp = N.ramp, T = N.text, tw = K.textW;
  /* [paragraph heading, [sentences]]; f = flag number, x = the words that explain the finding away; y = what a wrong mark is answered with */
  const NOTE = [
    ['History', [
      { t: 'Four or five days of little or no sleep, writing on her bedroom wall.', y: 'Fits: mania and psychosis both take sleep away.' },
      { t: 'Believes that her roommates are poisoning her food; eats only sealed yogurt.', y: 'Fits: a persecutory delusion.' },
      { t: 'Says that the refrigerator is “charting” her and that someone is singing.', y: 'Fits: hearing things others do not hear.' },
      { t: '“Flu” last week with headache and a temperature of 38.1, resolved.', f: 1, x: 'resolved' },
      { t: 'Denies wanting to die or to hurt anyone.', y: 'A safety question, not a sign.' }]],
    ['Mental status', [
      { t: 'Disheveled, alert, guarded, then suddenly friendly. Speech pressured.', y: 'Fits: manic features.' },
      { t: 'At times stops mid-sentence or repeats my last words.', f: 2 },
      { t: 'Mood “fine,” affect labile. Persecutory delusions.', y: 'Fits a first psychosis.' },
      { t: 'Oriented to person and place, not to date. Could not say the months backward: poor effort.', f: 3, x: 'poor effort' },
      { t: 'No insight.', y: 'Fits a first psychosis.' }]],
    ['Physical', [
      { t: 'T 37.4.', y: 'Normal that evening.' },
      { t: 'HR 118 and BP 148/94 on arrival, 72 and 108/62 an hour later at rest: agitation.', f: 4, x: 'agitation' },
      { t: 'Heart and lungs normal. Scraped soles.', y: 'She walked barefoot to a bus stop.' },
      { t: 'Chews and licks her lips through the interview: dry mouth, anxiety.', f: 5, x: 'dry mouth, anxiety' },
      { t: 'Neurological: grossly nonfocal, walks normally.', y: 'Not a finding: nobody did a neurological examination.' }]],
    ['Data', [
      { t: 'CBC, BMP and TSH normal. Drug screen and hCG negative.', y: 'Normal, and that is all that “cleared” means here.' },
      { t: 'Medically cleared by the ED at 19:40.', y: 'It fits nothing: it is a conclusion, not a finding.' }]]
  ];
  const FLAG = [null,
    ['A fever came first', 'Headache and fever in the two weeks before. “Resolved” is not the same as “unrelated”.'],
    ['She echoes', 'Repeating the examiner’s words is echolalia, a sign of catatonia.'],
    ['Attention fails', 'A primary psychosis usually spares the date and the months backward. A failed test is a finding.'],
    ['The pulse swings', '118 to 72 within an hour, at rest, with no drug given: autonomic instability.'],
    ['The mouth moves by itself', 'And no antipsychotic yet: the first tablet comes 30 minutes after this note.']];
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  N.define('nmdar-note', {
    wide: [1456, 578], narrow: [900, 758], steps: 7, aria: 'A psychiatry admission note. The reader marks the lines that do not fit a primary psychosis.',
    caps: ['The evening she was admitted. **Click the lines that do not fit a primary psychosis.** There are five.', '**One.** A viral-like illness in the days before. It belongs to the story until something else explains it.', '**Two.** Speech itself breaks. She stops in the middle of a sentence, and she echoes.', '**Three.** She is awake and she cannot hold her attention. Call it delirium until you know better.', '**Four.** The same patient, lying quietly, one hour apart.', '**Five.** The paramedic had already looked twice: nothing in her mouth.', 'Four of the five came with an excuse written next to them. **Each excuse is reasonable. Four in one note are not.**', 'Read together, the five lines describe one sick brain. In 100 people who turned out to have a brain inflammation, acting on red flags such as these would have shortened the way to the diagnosis by 58% [@Herken2017].'].map(b),
    time: { all: [0, 600], ex: [250, 900] },
    state: n => ({ f1: +(n >= 1), f2: +(n >= 2), f3: +(n >= 3), f4: +(n >= 4), f5: +(n >= 5), cur: Math.min(n, 5), ex: +(n >= 6), sum: +(n >= 7) }),
    build(f) {
      const nar = f.nar, g = f.root, q = f.q = { s: [], m: {} }; f.user.marks = {};
      const PW = nar ? 900 : 936, x0 = 52, w = PW - x0 - 34, fs = 22, lh = 31.5, Hh = nar ? 596 : f.H - 2;
      /* the sheet */
      S('rect', { x: 1, y: 1, width: PW - 2, height: Hh, fill: '#fff', stroke: C.hair, 'stroke-width': 1.5 }, g);
      T(g, x0, 34, 'Psychiatry admission history and physical', { s: 22, b: 1, c: C.navy }); T(g, PW - 34, 34, 'Day −6 · 20:40', { s: 22, c: C.muted, a: 'end' }); N.line(g, x0, 48, PW - 34, 48, { stroke: C.hair });
      let y = 79; q.hl = N.g(g); q.pen = N.g(g); const txt = N.g(g), spw = tw(' ', fs); let id = 0;
      NOTE.forEach(sec => {
        let x = x0; const head = sec[0] + ':', hw = tw(head, fs, true); T(txt, x, y, head, { s: fs, b: 1, c: C.navy }); x += hw + spw + 2;
        sec[1].forEach(it => {
          const z = { it, id: id++, fr: [], g: N.g(txt), y0: y }; let line = null; const exw = it.x ? it.x.split(' ') : []; const words = it.t.split(' ');
          const start = () => { line = { x, y, w: 0, words: [] }; z.fr.push(line); };
          start(); words.forEach((wd, i) => { const ww = tw(wd, fs); if (x + ww > x0 + w) { if (!line.words.length) z.fr.pop(); y += lh; x = x0; start(); } line.words.push(wd); line.w = x + ww - line.x; if (exw.length && i === words.length - exw.length) { z.ex = { x, y }; } x += ww + spw; });
          if (z.ex) { const e = it.t.slice(it.t.length - it.x.length); const same = z.fr[z.fr.length - 1]; z.ex = { y: same.y, x1: same.x + same.w - (/\.$/.test(it.t) ? tw('.', fs) : 0) }; z.ex.x0 = z.ex.x1 - tw(it.x, fs); void e; }
          z.fr.forEach(l => { T(z.g, l.x, l.y, l.words.join(' '), { s: fs }); }); z.fr.forEach(l => S('rect', { x: r1(l.x - 3), y: r1(l.y - 21), width: r1(l.w + 6), height: lh, fill: '#fff', 'fill-opacity': 0 }, z.g));
          z.at = [z.fr[0].x, z.fr[0].y]; q.s.push(z); x += 4;
          f.tap(z.g, () => { if (f.n >= 1 && it.f && f.n >= it.f) return; f.user.marks[z.id] = !f.user.marks[z.id]; f.user.last = f.user.marks[z.id] ? z.id : null; f.refresh('quick'); });
        });
        y += lh + 9;
      });
      /* what the room draws: a pencil line under the sentence, slightly uneven */
      const rnd = N.rng(11), pen = (l, p, at) => { let d = ''; const n = Math.max(2, Math.round(l.w / 60)); for (let i = 0; i <= n; i++) d += (i ? 'L' : 'M') + r1(l.x + l.w * i / n) + ' ' + r1(l.y + 6 + (rnd() - .5) * 2.2); return N.path(p, d, at); };
      q.s.forEach(z => { z.mk = N.g(q.pen); z.fr.forEach(l => pen(l, z.mk, { stroke: C.blue, 'stroke-width': 3 })); if (z.it.f) { const k = z.it.f, gg = q.m[k] = { z, hl: N.g(q.hl) }; z.fr.forEach(l => S('rect', { x: r1(l.x - 4), y: r1(l.y - 19), width: r1(l.w + 8), height: 27, fill: mix(C.crimson, C.white, .8) }, gg.hl)); } });
      /* the margin */
      const mx = nar ? 0 : PW + 34, mw = nar ? 900 : f.W - mx, my = nar ? Hh + 30 : 0; q.intro = N.g(g); N.para(q.intro, mx, my + 26, mw - 10, '**What they concluded**', { s: 22, bc: C.navy }); const cq = N.para(q.intro, mx, my + 58, mw - 10, '“First episode of psychosis with manic features in a young woman under academic strain, after a week of lost sleep.”', { s: 22, lh: 30 }); q.cnt = T(q.intro, mx, my + 74 + cq.h, '', { s: 22, b: 1, c: C.blue }); q.why = N.g(g);
      [1, 2, 3, 4, 5].forEach(k => {
        const m = q.m[k], l = m.z.fr[0], gg = m.g = N.g(g), F = FLAG[k], yy = nar ? my : 6 + (k - 1) * 115; T(m.hl, 20, l.y, String(k), { s: 24, b: 1, c: C.crimsonD });
        const cx = nar ? 0 : mx; T(gg, cx, yy + 20, String(k), { s: 24, b: 1, c: C.crimsonD }); T(gg, cx + 30, yy + 20, F[0], { s: 24, b: 1, c: C.navy }); N.para(gg, cx + 30, yy + 47, mw - 30, F[1], { lh: 25 });
      });
      /* the excuses */
      q.ex = N.g(g); q.s.forEach(z => { if (!z.ex) return; const e = z.ex, W1 = e.x1 - e.x0; z.exl = N.path(q.ex, 'M' + r1(e.x0 - 2) + ' ' + r1(e.y - 6) + 'H' + r1(e.x1 + 2), { stroke: C.navy, 'stroke-width': 3, 'stroke-linecap': 'butt', 'stroke-dasharray': r1(W1 + 4) }); z.exw = W1 + 4; });
      q.exT = N.g(g); if (!nar) { N.para(q.exT, mx, 34, mw, '**The excuses**', { s: 22, bc: C.navy }); [['resolved', 'the fever'], ['poor effort', 'the failed test of attention'], ['agitation', 'the pulse and the pressure'], ['dry mouth, anxiety', 'the movements of the mouth']].forEach((r, i) => { const yy = 86 + i * 78; N.line(q.exT, mx, yy - 30, f.W, yy - 30, { stroke: C.hair }); T(q.exT, mx, yy, '“' + r[0] + '”', { s: 24, b: 1, c: C.navy }); T(q.exT, mx, yy + 28, 'explained away ' + r[1], { c: C.muted }); }); N.line(q.exT, mx, 86 + 4 * 78 - 30, f.W, 86 + 4 * 78 - 30, { stroke: C.hair }); }
      else { N.para(q.exT, 0, my + 20, 900, '**The excuses:** “resolved” for the fever, “poor effort” for the failed test of attention, “agitation” for the pulse, “dry mouth, anxiety” for the mouth.', { s: 21, bc: C.navy }); }
      q.sum = N.g(g); if (!nar) N.para(q.sum, mx, 446, mw, '**Five lines, one page, six days before we were called.**', { s: 24, lh: 30, bc: C.crimsonD }); else N.para(q.sum, 0, my + 110, 900, '**Five lines, one page, six days before we were called.**', { s: 24, bc: C.crimsonD });
    },
    draw(f, P) {
      const q = f.q, nar = f.nar, M = f.user.marks, any = P.f1 > .02;
      N.op(q.intro, 1 - P.f1); const n = Object.values(M).filter(Boolean).length; q.cnt.textContent = n ? n + (n === 1 ? ' line marked' : ' lines marked') : '';
      q.s.forEach(z => { const k = z.it.f, sh = k ? P['f' + k] : 0; N.op(z.mk, M[z.id] ? 1 : 0); N.op(z.g, any && !(k && sh > .5) ? (M[z.id] ? .75 : .55) : 1); z.g.style.pointerEvents = ''; });
      [1, 2, 3, 4, 5].forEach(k => { const m = q.m[k], v = P['f' + k], last = Math.abs(P.cur - k) < .5; N.op(m.hl, v); N.op(m.g, (nar ? (last ? v : 0) : v * (P.cur > k + .5 ? .62 : 1)) * (1 - ramp(P.ex, 0, .3))); });
      N.op(q.ex, P.ex > 0 ? 1 : 0); q.s.forEach(z => { if (z.exl) z.exl.setAttribute('stroke-dashoffset', r1(z.exw * (1 - ramp(P.ex, .15, .8)))); }); N.op(q.exT, ramp(P.ex, .3, .8)); N.op(q.sum, P.sum);
    },
    before(f, n) { f.user.last = null; },
    caption(f, n) {
      const M = f.user.marks, ids = Object.keys(M).filter(k => M[k]), got = ids.filter(k => f.q.s[k].it.f).length, wrong = ids.length - got, l = f.user.last;
      if (n === 0) return ids.length ? (l != null && !f.q.s[l].it.f && ids.length > 5 ? 'More than five. ' : '') + 'You marked ' + ids.length + '. There are five. Go on when you are ready to check.' : f.def.caps[0];
      if (n === 1 && ids.length) return 'You found <b>' + got + ' of 5</b>' + (wrong ? ', and marked ' + wrong + (wrong === 1 ? ' line that fits' : ' lines that fit') + ' a primary psychosis' : '') + '. ' + f.def.caps[1]; if (l != null && n > 0) { const it = f.q.s[l].it; return it.f ? f.def.caps[n] : '“' + it.t + '” <b>' + it.y + '</b>'; } return f.def.caps[n];
    }
  });
})();
/* ==================================================================== 3. nmdar-mouth : one mouth, four explanations
   Her face once (window.RigKit), two minutes of her movements as a strip, and beside it what each explanation of the ward would look like.
   Three tests with eyes, hands and one question leave one line. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), bump = u => u <= 0 || u >= 1 ? 0 : Math.pow(Math.sin(Math.PI * u), 1.25), h1 = i => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
  /* her mouth; t in seconds. jaw 0..1.4, puck = lips forward, tg = tongue out, R L = corner of the mouth pulled (her right, her left), mx = jaw to the side */
  const mouth = t => { const o = { jaw: 0, puck: 0, tg: 0, R: 0, L: 0, mx: 0 }, P = 1.5, k = Math.floor(t / P); for (let j = k - 1; j <= k; j++) { const r = h1(j * 3 + 1), e = bump((t - j * P) / (P * (.85 + .5 * h1(j * 3 + 2)))) * (.75 + .45 * h1(j * 3 + 3)); if (r < .4) { o.jaw += .38 * e; o.mx += (h1(j + 90) < .5 ? -26 : 26) * e; } else if (r < .6) { o.puck += .8 * e; o.jaw += .06 * e; } else if (r < .74) { o.tg += .4 * e; o.jaw += .26 * e; } else if (r < .87) { o.R += .6 * e; o.jaw += .1 * e; } else { o.L += .6 * e; o.jaw += .1 * e; } } return o; };
  /* two minutes as marks: [second, size 0..1] */
  const STRIP = { hers: () => Array.from({ length: 80 }, (_, i) => [i * 1.5 + .5 * h1(i + 5), .3 + .7 * h1(i * 7 + 1)]), illness: () => Array.from({ length: 80 }, (_, i) => [i * 1.5 + .5 * h1(i + 55), .3 + .7 * h1(i * 7 + 71)]), busy: () => Array.from({ length: 50 }, (_, i) => [i * 1.6 + .2 * h1(i), .4 + .12 * h1(i + 31)]).filter(q => q[0] < 77), seizure: () => Array.from({ length: 118 }, (_, i) => [i / 1.7, .62 + .1 * h1(i)]), drug: () => Array.from({ length: 104 }, (_, i) => [i * 1.15, i % 3 === 1 ? .75 : .5]) };
  const ROWS = [
    { k: 'drug', name: 'The antipsychotic', src: 'psychiatry, this morning', out: 'when', why: 'Cannot begin before the first dose.' },
    { k: 'illness', name: 'An illness of the brain', src: 'but which one?', out: null, why: 'Goes on, keeps no rhythm, was there first.' },
    { k: 'busy', name: 'Dry mouth, nerves', src: 'admission note, Day −6', out: 'clap', why: 'Pauses when she is busy with something else.' },
    { k: 'seizure', name: 'A seizure that goes on', src: 'she had one at 07:40', out: 'watch', why: 'Ends by itself, mostly within two minutes.' }], REST = 24;
  const TESTS = ['watch', 'clap', 'when'];
  N.define('nmdar-mouth', {
    wide: [1456, 560], steps: 4, still: 1.1, aria: 'Her face, a strip with the movements of her mouth over two minutes, and four possible explanations beside it.',
    caps: ['**She hears you. Say her name, and tell her why you are looking at her mouth.** Four explanations: which one do you believe? Click a line to vote.', '**Watch for two minutes.** A seizure with chewing ends by itself, mostly within two minutes. Hers has gone on for hours.', '**Clap, say her name, let her repeat words.** What a person does on purpose stops for a moment. Hers does not even slow down.', '**Ask when it began.** Priya filmed it on the evening of Day −7. The first antipsychotic came a day later. Drug-induced movement of this kind almost never appears within three months [@Waln2013].', '**B.** About 40 movements a minute, on both sides, without a rhythm: orofacial dyskinesia, movement of face and mouth that the brain makes by itself. Then look inside for bites.'].map(b),
    time: { watch: [200, 4200, 'lin'], clap: [150, 900], when: [150, 700], end: [0, 700] },
    state: n => ({ watch: +(n >= 1), clap: +(n >= 2), when: +(n >= 3), end: +(n >= 4) }),
    build(f) {
      const R = window.RigKit, g = f.root, q = f.q = { rows: [] }, FW = 468, FH = 396; f.user.pick = null;
      /* her face */
      const fg = N.g(g), win = N.clipBox(f, 0, 0, FW, FH), inn = N.g(N.g(fg, { 'clip-path': win.url })), k = FH / 1400;
      S('rect', { x: 0, y: 0, width: FW, height: FH, fill: mix(C.g1, C.white, .35) }, inn.parentNode); inn.parentNode.insertBefore(inn.parentNode.lastChild, inn); inn.setAttribute('transform', 'translate(' + FW / 2 + ' ' + FH / 2 + ') scale(' + Math.round(k * 1e4) / 1e4 + ') translate(0 -330)');
      if (R && R.Head) { try { q.head = R.Head(inn, R.personOf({ person: 'nmdar' }), { mode: 'rig', glasses: false, wear: 'gown' }); } catch (e) { console.warn('nmdar-mouth: ' + e.message); } }
      const strip = (parent, x, w, y, h, marks, col, sw) => { const X = s => x + s / 120 * w; N.line(parent, x, y, x + w, y, { stroke: C.g2 }); const c = N.clipBox(f, x - 2, y - h - 4, 0, 2 * h + 8); let d = ''; marks.forEach(m => { d += 'M' + r1(X(m[0]) + 1) + ' ' + r1(y - m[1] * h) + 'V' + r1(y + m[1] * h); }); N.path(N.g(parent, { 'clip-path': c.url }), d, { stroke: col, 'stroke-width': sw, 'stroke-linecap': 'butt' }); return { X, r: c.r, w }; };
      T(g, 0, 432, 'Her mouth, two minutes', { s: 20, b: 1, c: C.navy }); q.own = strip(g, 0, FW, 484, 32, STRIP.hers(), C.crimson, 2.4);
      q.ax = N.g(g); [[0, '0'], [60, '1 min'], [120, '2 min']].forEach((a, j) => { N.line(q.ax, q.own.X(a[0]), 520, q.own.X(a[0]), 527, { stroke: C.g3 }); T(q.ax, q.own.X(a[0]), 550, a[1], { a: j === 1 ? 'middle' : j ? 'end' : null, c: C.muted, num: 1 }); });
      q.clap = N.g(g); N.path(q.clap, 'M' + r1(q.own.X(78)) + ' 446V522', { stroke: C.navy, 'stroke-width': 2.5, 'stroke-linecap': 'butt' }); T(q.clap, q.own.X(78) + 8, 448, 'clap', { c: C.navy, b: 1 });
      /* four explanations */
      const RX = 536, NX = 582, SX = 934, SW = 286, VX = 1250, rh = 131, y0 = 34; T(g, RX, 18, 'What it could be', { c: C.muted }); q.head2 = T(g, SX, 18, 'If so, two minutes look like this', { c: C.muted });
      ROWS.forEach((r, i) => {
        const y = y0 + i * rh, z = { r, g: N.g(g) }; N.line(z.g, RX, y, 1456, y, { stroke: C.hair }); z.bar = S('rect', { x: RX - 18, y: y + 14, width: 5, height: rh - 28, fill: C.navy }, z.g); z.in = N.g(z.g);
        T(z.in, RX, y + 58, 'ABCD'[i], { s: 26, b: 1, c: C.navy }); T(z.in, NX, y + 56, r.name, { s: 23, b: 1, c: C.navy }); T(z.in, NX, y + 87, r.src, { c: C.muted }); z.st = N.g(z.in); z.s = strip(z.st, SX, SW, y + 65, 27, STRIP[r.k](), C.slate, 1.7);
        z.cl = N.g(z.st); N.path(z.cl, 'M' + r1(z.s.X(78)) + ' ' + (y + 32) + 'v66', { stroke: C.navy, 'stroke-width': 2, 'stroke-linecap': 'butt' });
        z.no = N.path(z.g, 'M' + (NX - 4) + ' ' + (y + 49) + 'H' + r1(NX + K.textW(r.name, 23, true) + 6), { stroke: C.navy, 'stroke-width': 2.4 }); z.len = K.textW(r.name, 23, true) + 10; z.no.setAttribute('stroke-dasharray', r1(z.len)); z.why = N.para(z.g, VX, y + 46, 206, r.why, { s: 20, lh: 26 });
        S('rect', { x: RX - 18, y, width: 938, height: rh, fill: '#fff', 'fill-opacity': 0 }, z.g); f.tap(z.g, () => { f.user.pick = f.user.pick === i ? null : i; f.refresh('quick'); }); q.rows.push(z);
      });
      N.line(g, RX, y0 + 4 * rh, 1456, y0 + 4 * rh, { stroke: C.hair });
      q.t = 0; q.until = REST; q.rest = T(fg, FW - 12, FH - 14, 'click to see it move', { a: 'end', c: C.muted }); f.tap(fg, () => { q.until = q.t + REST; }); const pose = q.pose = () => { if (!q.head) return; const t = q.t, m = mouth(t), on = K.still() ? 1 : 1 - ramp(t, q.until, q.until + 1.6); Object.keys(m).forEach(z => { m[z] *= on; }); N.op(q.rest, 1 - on); const u = (t + 3) % 10, bl = u < .09 ? u / .09 : u < .22 ? 1 - (u - .09) / .13 : 0, h = 2 + 1.5 * Math.sin(t * .35), side = v => ({ c: bl, smile: .04 + v, raise: v * .7, teeth: v * .5, brow: .1 * (m.R + m.L), pup: 1, fold: 1 }); q.head.set({ yaw: 0, pitch: 0, eyes: { rH: h, lH: h, rV: 0, lV: 0 }, R: side(m.R), L: side(m.L), jaw: m.jaw, puck: m.puck, mx: m.mx + 26 * (m.L - m.R), tongue: { out: m.tg, dev: 0 } }); };
      f.loop(t => { q.t = t; pose(); });
    },
    /* she is a patient: her face moves while a test is being made, and then it rests */
    before(f, n) { f.q.until = (f.q.t || 0) + (n >= 4 ? 8 : REST); },
    draw(f, P) {
      const q = f.q; q.own.r.setAttribute('width', r1(4 + q.own.w * P.watch)); N.op(q.ax, ramp(P.watch, 0, .08)); N.op(q.head2, ramp(P.watch, 0, .1)); N.op(q.clap, ramp(P.clap, 0, .4));
      q.rows.forEach((z, i) => { const o = z.r.out ? ramp(P[z.r.out], z.r.out === 'watch' ? .78 : .35, 1) : 0; z.s.r.setAttribute('width', r1(4 + z.s.w * P.watch)); N.op(z.st, ramp(P.watch, 0, .05)); N.op(z.cl, ramp(P.clap, 0, .4)); N.op(z.bar, f.user.pick === i ? 1 : 0); N.op(z.in, 1 - .6 * o); z.no.setAttribute('stroke-dashoffset', r1(z.len * (1 - o))); N.op(z.no, o ? .8 : 0); N.op(z.why, z.r.out ? o : P.end); });
      if (K.still() && q.pose) q.pose();
    },
    caption(f, n) { const p = f.user.pick; if (n === 0 && p != null) return b('Your vote: **' + 'ABCD'[p] + '**. Now test it with your eyes, your hands and one question.'); if (n === 4 && p != null) return (p === 1 ? 'You were right. ' : 'You had voted for ' + 'ABCD'[p] + '. ') + f.def.caps[4]; return f.def.caps[n]; }
  });
})();
/* ==================================================================== 4. nmdar-breath : the room breathes with her
   Fifty seconds in real time with her two pauses of 8 and 11 s (bedside, 11:15 to 11:20). Then: which kind of pause it is, and why the finger probe did not see it. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), LEN = 3.7, B = [.8, 4.9, 9, 13.1, 24.8, 28.9, 43.6, 47.7], END = 52, GAP = [[16.8, 24.8, 8], [32.6, 43.6, 11]], X = t => 104 + t / END * 1340, lerp = K.lerp;
  const wave = u => u <= 0 || u >= 1 ? 0 : u < .4 ? .5 - .5 * Math.cos(Math.PI * u / .4) : .5 + .5 * Math.cos(Math.PI * (u - .4) / .6), chest = t => { let v = 0; B.forEach((s, i) => { v += wave((t - s) / LEN) * [.9, 1, .94, .86, 1.06, .92, 1.1, .96][i]; }); return v; };
  const trace = (fn, a, z, st, x, y) => { let d = ''; for (let t = a; t <= z + 1e-6; t += st) d += (d ? 'L' : 'M') + r1(x(t)) + ' ' + r1(y(fn(t))); return d; };
  N.define('nmdar-breath', {
    wide: [1456, 540], steps: 3, still: 0, aria: 'A line that rises and falls with her breathing in real time, with two pauses that are counted in seconds.',
    caps: ['Up is a breath in, down is a breath out. **Breathe with the dot. When it stops, hold your breath until it moves again.**', 'Nobody touches her, nobody speaks. Count the seconds.', 'Two pauses, 8 and 11 seconds. Chest and belly lie still, and there is no snort at the end. **Her throat is open. The drive to breathe fails.**', 'The finger probe reads 96% to the end: oxygen falls late. And if you touch her, she breathes. **So count for two minutes with your hands off, and write down the longest pause.**'].map(b),
    time: (f, from) => ({ big: [0, 800], t: [250, f.n === 1 ? Math.max(200, (END - from.t) * 1000) : 500, 'lin'], lab: [200, 600], two: [300, 900], ox: [200, 1500, 'lin'] }),
    state: n => ({ big: +(n < 2), t: n ? END : 9.3, lab: +(n >= 2), two: +(n === 2), ox: +(n >= 3) }),
    build(f) {
      const g = f.root, q = f.q = {};
      const Y0 = 232; q.in = T(g, 0, 0, 'in', { s: 22, c: C.muted }); q.out = T(g, 0, 0, 'out', { s: 22, c: C.muted }); q.base = N.path(g, '', { stroke: C.g2, 'stroke-width': 1.5 });
      q.gap = GAP.map(p => { const e = { g: N.g(g) }; e.r = S('rect', { x: X(p[0]), y: 40, width: 0, height: 10, fill: C.band }, e.g); e.n = S('text', { x: r1((X(p[0]) + X(p[1])) / 2), y: 160, 'text-anchor': 'middle', style: 'font-family:Georgia,serif;font-weight:700;font-size:92px;fill:' + C.navy + ';font-variant-numeric:tabular-nums' }, e.g); e.u = T(e.g, (X(p[0]) + X(p[1])) / 2, 200, 'seconds', { s: 22, a: 'middle', c: C.muted }); e.tk = N.g(e.g); for (let i = 1; i <= p[2]; i++) N.line(e.tk, X(p[0] + i), 0, X(p[0] + i), 11, { stroke: C.g3, 'stroke-width': 2 }); return e; });
      const c = N.clipBox(f, 90, 0, 0, 540); q.clip = c.r; q.line = N.path(N.g(g, { 'clip-path': c.url }), '', { stroke: C.blue, 'stroke-width': 5 }); q.dot = S('circle', { r: 12, fill: C.blue, stroke: C.cream, 'stroke-width': 3 }, g);
      q.lab = N.g(g); GAP.forEach(p => { T(q.lab, (X(p[0]) + X(p[1])) / 2, Y0 + 38, 'chest still', { s: 20, a: 'middle', c: C.navy, b: 1 }); }); [24.8, 43.6].forEach(s => { N.lead(q.lab, X(s) + 6, Y0 - 6, X(s) + 34, Y0 + 24, C.slate); T(q.lab, X(s) + 38, Y0 + 40, 'no snort', { s: 20 }); });
      /* two kinds of pause: air (blue) and chest (slate) */
      q.two = N.g(g); const pane = (x, t, sub, blocked, hers) => {
        const p = N.g(q.two), w = 500, x0 = x + 150, XX = s => x0 + s / 24 * w, on = s => [0, 3.8, 18.2, 21.6].reduce((v, a) => v + wave((s - a) / 3.4) * (blocked && a > 18 ? 1.35 : 1), 0), pull = s => blocked && s > 7.4 && s < 18 ? .5 * Math.pow(Math.sin(Math.PI * (s - 7.4) / 2.12), 2) * (.55 + .06 * (s - 7.4)) : on(s);
        N.line(p, x, 306, x + 690, 306, { stroke: C.hair }); T(p, x, 340, t, { s: 22, b: 1, c: C.navy }); T(p, x, 392, 'air', { c: C.blue, b: 1 }); T(p, x, 452, 'chest', { c: C.slate, b: 1 });
        N.path(p, trace(on, 0, 24, .06, XX, v => 396 - 32 * v), { stroke: C.blue, 'stroke-width': 3 }); N.path(p, trace(pull, 0, 24, .06, XX, v => 456 - 32 * v), { stroke: C.slate, 'stroke-width': 3 }); T(p, x, 500, sub, { s: 20 }); if (hers) S('rect', { x, y: 303, width: 690, height: 5, fill: C.navy }, p); if (blocked) T(p, XX(18.4), 352, 'snort', { c: C.ink, a: 'middle' });
      };
      pane(0, 'The drive stops', 'No air, and the chest does not try. This is hers.', false, true); pane(766, 'The throat closes', 'No air, but the chest keeps pulling.', true, false);
      /* the finger probe */
      q.ox = N.g(g); N.line(q.ox, 0, 306, 1456, 306, { stroke: C.hair }); T(q.ox, 0, 372, 'oxygen', { s: 22, b: 1, c: C.navy }); T(q.ox, 0, 400, 'at the finger', { c: C.muted }); const oc = N.clipBox(f, 150, 330, 0, 90); q.oc = oc.r; N.path(N.g(q.ox, { 'clip-path': oc.url }), trace(t => t < 20 ? 97 : t < 23 ? 97 - (t - 20) / 3 : 96, 5, END, .5, X, v => 380 - (v - 96.5) * 22), { stroke: C.slate, 'stroke-width': 4 }); T(q.ox, X(6), 350, '97%', { s: 26, b: 1, c: C.navy, num: 1 }); T(q.ox, X(END), 370, '96%', { s: 26, b: 1, c: C.navy, a: 'end', num: 1 });
      N.line(q.ox, 0, 432, 1456, 432, { stroke: C.hair }); T(q.ox, 0, 474, 'longest pause', { s: 22, b: 1, c: C.navy }); [['last night, 03:00', '12 s', 'the night nurse, with her watch'], ['Day 0, 11:20', '11 s', 'you']].forEach((z, i) => { const x = 240 + i * 640; T(q.ox, x, 482, z[1], { s: 40, b: 1, c: C.crimsonD, num: 1 }); T(q.ox, x + 100, 462, z[0], { c: C.muted }); T(q.ox, x + 100, 490, z[2], {}); });
    },
    draw(f, P) {
      const q = f.q, t = P.t, Y0 = lerp(232, 432, P.big), A = lerp(118, 300, P.big), top = lerp(40, 60, P.big); if (q.key !== Y0) { q.key = Y0; q.line.setAttribute('d', trace(chest, 0, END, .05, X, v => Y0 - A * v)); q.base.setAttribute('d', 'M' + r1(X(0)) + ' ' + r1(Y0) + 'H' + r1(X(END))); q.in.setAttribute('y', r1(Y0 - A + 6)); q.out.setAttribute('y', r1(Y0 + 6)); q.gap.forEach(e => { e.r.setAttribute('y', r1(top)); e.r.setAttribute('height', r1(Y0 - top)); const m = (Y0 + top) / 2, s = lerp(92, 190, P.big); e.n.style.fontSize = r1(s) + 'px'; e.n.setAttribute('y', r1(m + s * .14)); e.u.setAttribute('y', r1(m + s * .14 + lerp(46, 68, P.big))); e.tk.setAttribute('transform', 'translate(0 ' + r1(Y0) + ')'); }); }
      q.clip.setAttribute('width', r1(Math.max(0, X(t) - 90))); q.dot.setAttribute('cx', r1(X(t))); q.dot.setAttribute('cy', r1(Y0 - A * chest(t))); N.op(q.dot, 1 - P.lab);
      q.gap.forEach((e, i) => { const p = GAP[i], u = clamp(t - p[0], 0, p[2]), on = t > p[0] + .02; N.op(e.g, on ? 1 : 0); if (!on) return; e.r.setAttribute('width', r1(X(p[0] + u) - X(p[0]))); e.n.textContent = String(Math.min(p[2], Math.max(1, Math.floor(u + 1e-6) + (u >= p[2] ? 0 : 1)))); [].forEach.call(e.tk.childNodes, (l, j) => N.op(l, j + 1 <= u + .01 ? 1 : 0)); });
      N.op(q.lab, P.lab); N.op(q.two, P.two); N.op(q.ox, ramp(P.ox, 0, .2)); q.oc.setAttribute('width', r1(1306 * P.ox));
    }
  });
})();
