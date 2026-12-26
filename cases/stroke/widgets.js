/* Custom figures of the stroke case. Built from work/stroke/fig/src by work/stroke/fig/build.sh: edit there, never here.
   Kinds, steps, captions and sources: work/stroke/FIGURES.md. Every picture is the examiner's view: the patient's RIGHT is on the LEFT.
   Contract (DESIGN.md section 8): el.__api = { steps, setStep(n), destroy() }; setStep is a pure function of n. Class prefix "sf-". */
(function () {
  'use strict';
  if (window.StrokeFig) return;
  const F = window.StrokeFig = { kinds: {} }, NS = 'http://www.w3.org/2000/svg';
  const C = F.C = { crim: '#B81D24', crimD: '#961720', navy: '#0F2B4C', blue: '#0072B2', sky: '#4BA1D4', slate: '#3B5B7C', lav: '#AE7EB8', g0: '#EDF0F3', g1: '#DCE2E8', g2: '#B9C3CE', g3: '#8A99A8', ink: '#1A1A1A', muted: '#525C68', hair: '#C8C2B4', cream: '#F5F2EB', band: '#ECE8DD', white: '#FFFFFF' };
  let seq = 0;

  /* ---------- numbers and colors */
  const clamp = F.clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = F.lerp = (a, b, t) => a + (b - a) * t;
  const r1 = F.r1 = n => Math.round(n * 10) / 10, r2 = F.r2 = n => Math.round(n * 100) / 100;
  const hex = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16));
  F.mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
  F.ease = { io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out: t => 1 - Math.pow(1 - t, 4), lin: t => t, inn: t => t * t };
  F.still = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  F.rng = seed => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  F.minus = s => String(s).replace(/-/g, '\u2212');
  F.hm = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min'; };

  /* ---------- elements */
  const S = F.S = (tag, at, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in at) if (at[k] != null) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const H = F.H = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
  F.at = (e, k, v) => { const c = e.__a || (e.__a = {}); v = String(v); if (c[k] !== v) { c[k] = v; e.setAttribute(k, v); } };      // write an attribute only when it changes
  F.op = (e, v) => { v = v < .004 ? 0 : v > .996 ? 1 : Math.round(v * 1000) / 1000; F.at(e, 'opacity', v); F.at(e, 'visibility', v ? 'inherit' : 'hidden'); };
  F.say = (e, s) => { if (e.__s !== s) { e.__s = s; e.textContent = s; } };
  F.html = (e, s) => { if (e.__h !== s) { e.__h = s; e.innerHTML = s; } };
  /* text: s is a string or a list of lines; "**bold** rest" makes a bold part */
  const rich = (t, s) => { String(s).split(/(\*\*[^*]+\*\*)/).filter(Boolean).forEach(p => { const b = /^\*\*/.test(p); S('tspan', { 'font-weight': b ? 700 : null }, t, b ? p.slice(2, -2) : p); }); };
  F.text = (parent, x, y, s, o) => {
    o = o || {}; const t = S('text', { x: r1(x), y: r1(y), 'font-size': o.size || 24, 'font-weight': o.bold ? 700 : null, fill: o.fill || C.ink, 'text-anchor': o.anchor === 'end' ? 'end' : o.anchor === 'mid' ? 'middle' : null, 'font-family': 'Arial,Helvetica,sans-serif', 'pointer-events': 'none', class: o.num ? 'sf-num' : null }, parent);
    [].concat(s).forEach((l, i) => { if (Array.isArray(s)) { const g = S('tspan', { x: r1(x), dy: i ? (o.lh || Math.round((o.size || 24) * 1.22)) : 0, fill: i && o.sub ? o.sub : null, 'font-weight': i === 0 && o.head ? 700 : null }, t); rich(g, l); } else rich(t, l); });
    return t;
  };
  /* label with a straight hairline: from the point (x1, y1) to the text at (x2, y2) */
  F.label = (parent, x1, y1, x2, y2, lines, o) => {
    o = o || {}; const g = S('g', null, parent), end = o.anchor === 'end', mid = o.anchor === 'mid', px = mid ? x2 : x2 + (end ? 8 : -8);
    S('path', { d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(px) + ' ' + r1(y2), stroke: o.line || C.muted, 'stroke-width': 1.5, fill: 'none' }, g);
    F.text(g, x2, y2 + (o.dy == null ? 8 : o.dy), [].concat(lines), { size: o.size || 24, head: true, sub: C.muted, anchor: o.anchor, fill: o.fill });
    return g;
  };

  /* ---------- curves */
  const poly = F.poly = (p, close) => 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + (close ? 'Z' : '');
  F.spline = (p, close) => { const n = p.length; let d = 'M' + r1(p[0][0]) + ' ' + r1(p[0][1]); for (let i = 0; i < (close ? n : n - 1); i++) { const a = p[close ? (i - 1 + n) % n : Math.max(0, i - 1)], b = p[i], c = p[(i + 1) % n], e = p[close ? (i + 2) % n : Math.min(n - 1, i + 2)]; d += 'C' + r1(b[0] + (c[0] - a[0]) / 6) + ' ' + r1(b[1] + (c[1] - a[1]) / 6) + ' ' + r1(c[0] - (e[0] - b[0]) / 6) + ' ' + r1(c[1] - (e[1] - b[1]) / 6) + ' ' + r1(c[0]) + ' ' + r1(c[1]); } return d + (close ? 'Z' : ''); };
  F.dense = (p, m) => { m = m || 12; const o = [], n = p.length; for (let i = 0; i < n - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(n - 1, i + 2)]; for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t3))); } } o.push(p[n - 1].slice(0, 2)); return o; };
  /* a line that knows its length: at(distance) -> { x, y, a } */
  F.Track = function (p) { this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++) this.l.push(this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.len = this.l[p.length - 1]; };
  F.Track.prototype.at = function (d) { const l = this.l, p = this.p; d = clamp(d, 0, this.len); let a = 0, b = l.length - 1; while (b - a > 1) { const m = a + b >> 1; if (l[m] > d) b = m; else a = m; } const t = (d - l[a]) / ((l[b] - l[a]) || 1); return { x: lerp(p[a][0], p[b][0], t), y: lerp(p[a][1], p[b][1], t), a: Math.atan2(p[b][1] - p[a][1], p[b][0] - p[a][0]) }; };
  F.Track.prototype.part = function (a, b, step) { const o = [], n = Math.max(2, Math.ceil(Math.abs(b - a) / (step || 4)) + 1); for (let i = 0; i < n; i++) { const q = this.at(lerp(a, b, i / (n - 1))); o.push([q.x, q.y]); } return o; };
  /* outline of a tube: r is a number or a function of 0..1 along the line */
  F.tube = (p, r, o) => {
    o = o || {}; const R = typeof r === 'function' ? r : () => r, T = new F.Track(p), n = p.length, A = [], B = [];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = R(T.l[i] / (T.len || 1)); A.push([p[i][0] + nx * w, p[i][1] + ny * w]); B.push([p[i][0] - nx * w, p[i][1] - ny * w]); }
    const cap = (c, q, w) => { const a0 = Math.atan2(q[1] - c[1], q[0] - c[0]), z = []; for (let k = 1; k < 8; k++) { const a = a0 - Math.PI * k / 8; z.push([c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w]); } return z; };
    const e = n - 1, out = A.concat(o.cap1 ? cap(p[e], A[e], R(1)) : [], B.slice().reverse(), o.cap0 ? cap(p[0], B[0], R(0)) : []);
    return { d: poly(out, true), A, B, track: T };
  };
  F.unpack = s => s.split('M').filter(Boolean).map(x => { const n = x.replace('Z', '').split(' ').map(Number), o = [[n[0], n[1]]]; for (let i = 2; i + 1 < n.length; i += 2) { const q = o[o.length - 1]; o.push([q[0] + n[i], q[1] + n[i + 1]]); } return o; });   // "Mx y dx dy …Z", as written by py/outline.py

  /* closed lines of a field at one level, by marching squares. Inside = smaller than the level */
  F.iso = (g, nx, ny, lv) => {
    const at = (i, j) => i < 0 || j < 0 || i >= nx || j >= ny ? 1e9 : g[j * nx + i], seg = new Map(), P = {}, key = (i, j, h) => ((j + 1) * (nx + 2) + i + 1) * 2 + h;
    const pt = (i, j, h) => { const k = key(i, j, h); if (!P[k]) { const a = at(i, j), b = h ? at(i, j + 1) : at(i + 1, j), t = clamp((lv - a) / ((b - a) || 1e-9), 0, 1); P[k] = h ? [i, j + t] : [i + t, j]; } return k; }, add = (a, b) => seg.set(a, b);
    for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) {
      const c = (at(i, j) < lv ? 1 : 0) | (at(i + 1, j) < lv ? 2 : 0) | (at(i + 1, j + 1) < lv ? 4 : 0) | (at(i, j + 1) < lv ? 8 : 0); if (!c || c === 15) continue;
      const t = () => pt(i, j, 0), r = () => pt(i + 1, j, 1), b = () => pt(i, j + 1, 0), l = () => pt(i, j, 1);
      if (c === 1) add(l(), t()); else if (c === 2) add(t(), r()); else if (c === 3) add(l(), r()); else if (c === 4) add(r(), b()); else if (c === 5) { add(l(), t()); add(r(), b()); } else if (c === 6) add(t(), b()); else if (c === 7) add(l(), b()); else if (c === 8) add(b(), l()); else if (c === 9) add(b(), t()); else if (c === 10) { add(t(), r()); add(b(), l()); } else if (c === 11) add(b(), r()); else if (c === 12) add(r(), l()); else if (c === 13) add(r(), t()); else if (c === 14) add(t(), l());
    }
    const out = []; while (seg.size) { const s = seg.keys().next().value, o = []; let k = s; while (seg.has(k)) { o.push(P[k]); const n = seg.get(k); seg.delete(k); k = n; } if (o.length > 5) out.push(o); } return out;
  };

  /* ---------- style */
  function css() {
    if (document.getElementById('sf-css')) return; const s = document.createElement('style'); s.id = 'sf-css';
    s.textContent = `
.sf{font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);text-align:left;line-height:1.35;container-type:inline-size;-webkit-tap-highlight-color:transparent}
.sf *{box-sizing:border-box}
.sf svg.sf-s{display:block;width:100%;height:auto;overflow:visible}
.sf .sf-num,.sf-val{font-variant-numeric:tabular-nums}
.sf p{margin:0}
.sf-row{display:flex;align-items:flex-start;justify-content:space-between;gap:1em;margin-top:.35em;border-top:1.5px solid var(--nv-hair,#C8C2B4);padding-top:.5em}
.sf-cap{margin:0;font-size:1.09em;line-height:1.35;min-height:2.7em;max-width:54em;transition:opacity .2s ease}
.sf-cap.out{opacity:0}
.sf-btns{display:flex;gap:.25em;flex-wrap:wrap;align-items:center}
.sf button{border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);font:inherit;font-size:.82em;line-height:1.2;padding:.36em .66em;border-radius:2px;cursor:pointer;white-space:nowrap;margin:0}
.sf button:hover{border-color:var(--nv-navy,#0F2B4C)}
.sf button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.sf button.go{border-color:var(--nv-navy,#0F2B4C);font-weight:700}
.sf button:disabled{opacity:.42;cursor:default;border-color:var(--nv-hair,#C8C2B4)}
.sf button:focus-visible,.sf input:focus-visible,.sf [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.sf-lbl{font-size:.82em;font-weight:700;color:var(--nv-muted,#525C68);margin-right:.4em}
.sf-ctl{display:flex;flex-direction:column;gap:.45em}
.sf-line{display:flex;align-items:center;gap:.6em;flex-wrap:wrap}
.sf-line .sf-lbl{min-width:7.2em;margin:0}
.sf-read{border-left:3px solid var(--nv-navy,#0F2B4C);padding:.05em 0 .05em .7em;font-size:1em;line-height:1.35}
.sf-read.q{border-left-color:var(--nv-crimson,#B81D24)}
.sf input[type=range]{-webkit-appearance:none;appearance:none;flex:1 1 9em;min-width:7em;height:1.5em;background:none;margin:0;cursor:pointer;border-radius:2px}
.sf input[type=range]::-webkit-slider-runnable-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.sf input[type=range]::-moz-range-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.sf input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:.72em;height:1.3em;margin-top:calc(1.5px - .65em);background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.sf input[type=range]::-moz-range-thumb{width:.72em;height:1.3em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.sf-val{font-size:.95em;font-weight:700;min-width:5em;white-space:nowrap}
.sf label.sf-line{flex-wrap:nowrap}
.sf-hit{cursor:pointer}
@media (prefers-reduced-motion: reduce){.sf *{transition:none!important}}`;
    document.head.appendChild(s);
  }

  /* ---------- one mounted figure: loops, timers and listeners that end with it */
  function Ctx(el, o) {
    const x = { el, o, dead: false, seq: 0 }, tws = new Set(), tms = new Set(), offs = [], loops = [];
    x.uid = p => 'sf' + (++seq) + p;
    x.tween = (ms, fn, ease, done) => { if (F.still() || ms <= 0) { fn(1); if (done) done(); return { stop() {} }; } let t0 = 0; const w = { on: true, stop() { w.on = false; tws.delete(w); } }; tws.add(w); const f = now => { if (!w.on || x.dead || !el.isConnected) return; if (!t0) t0 = now; const k = clamp((now - t0) / ms, 0, 1); fn((ease || F.ease.io)(k), k); if (k < 1) requestAnimationFrame(f); else { tws.delete(w); if (done) done(); } }; requestAnimationFrame(f); return w; };
    x.later = (ms, fn) => { const t = setTimeout(() => { tms.delete(t); if (!x.dead && el.isConnected) fn(); }, F.still() ? 0 : ms); tms.add(t); return t; };
    x.on = (e, n, f, op) => { e.addEventListener(n, f, op); offs.push(() => e.removeEventListener(n, f, op)); };
    x.calm = () => { tws.forEach(w => { w.on = false; }); tws.clear(); tms.forEach(clearTimeout); tms.clear(); };
    /* continuous movement (blood, heart): fn(seconds, dt). fps limits the work; it rests while off screen */
    let seen = true, raf = 0, last = 0, clock = 0; const eye = window.IntersectionObserver ? new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; if (seen) wake(); }) : null; if (eye) eye.observe(el);
    const run = now => { raf = 0; if (x.dead || !seen || !loops.length) { last = 0; return; } if (!el.isConnected) { if (last) { x.kill(); } return; } const dt = last ? Math.min(.1, (now - last) / 1000) : 0; if (!last || now - last >= 1000 / 40) { last = now; clock += dt; loops.forEach(f => f(clock, dt)); } raf = requestAnimationFrame(run); };
    const wake = () => { if (!raf && !x.dead && loops.length && !F.still()) raf = requestAnimationFrame(run); };
    x.loop = fn => { loops.push(fn); if (F.still()) fn(0, 0); wake(); return () => { const i = loops.indexOf(fn); if (i >= 0) loops.splice(i, 1); }; };
    x.kill = () => { if (x.dead) return; x.dead = true; x.calm(); if (raf) cancelAnimationFrame(raf); if (eye) eye.disconnect(); offs.splice(0).forEach(f => f()); loops.length = 0; };
    return x;
  }

  /* ---------- steps: def.states is a list of patches, merged one onto the other. Numbers glide, everything else switches.
     In a patch: ms = duration, w = { key: [from, to] } the part of that time in which a number moves, e = easing name */
  /* option "only": [2,3,4] keeps some of the steps, so that one figure can serve two slides */
  const pickSteps = (o, n) => { const l = Array.isArray(o.only) ? o.only.filter(i => i >= 0 && i < n) : []; return l.length ? l : Array.from({ length: n }, (_, i) => i); };
  function stepper(x, def) {
    const full = []; def.states.forEach((s, i) => { const a = Object.assign({}, i ? full[i - 1] : {}, s); a.ms = s.ms; a.w = s.w || {}; a.e = s.e; full.push(a); });
    const M = pickSteps(x.o, full.length), N = M.length - 1, p = {}; let cur = -1, tw = null, tc = 0, goal = {}; const skip = { ms: 1, w: 1, e: 1 };
    const caps = def.caps || [];
    const go = (to, ms, w, e) => {
      if (tw) tw.stop(); const from = {}, num = []; for (const k in to) if (!skip[k]) { if (typeof to[k] === 'number' && typeof p[k] === 'number') { if (to[k] !== p[k]) { from[k] = p[k]; num.push(k); } } else p[k] = to[k]; }
      if (!num.length || ms <= 0 || F.still()) { num.forEach(k => { p[k] = to[k]; }); def.draw(p, 1); return; }
      const E = F.ease[e] || F.ease.io;
      tw = x.tween(ms, (_, t) => { num.forEach(k => { const a = (w && w[k]) || [0, 1]; p[k] = lerp(from[k], to[k], E(clamp((t - a[0]) / (a[1] - a[0] || 1e-6), 0, 1))); }); def.draw(p, t); }, F.ease.lin, () => { tw = null; });
    };
    const cap = (n, first) => { if (!x.cap) return; const s = caps[n] || ''; clearTimeout(tc); if (first || F.still()) { x.cap.classList.remove('out'); F.html(x.cap, s); } else if (x.cap.__h !== s) { x.cap.classList.add('out'); tc = setTimeout(() => { F.html(x.cap, s); x.cap.classList.remove('out'); }, 180); } };
    const set = n => {
      n = clamp(Math.round(Number(n)) || 0, 0, N); if (n === cur) return; const was = cur < 0 ? -1 : M[cur], first = cur < 0, m = M[n], s = full[m]; cur = n; x.cur = n; x.step = m; goal = Object.assign({}, s); if (def.leave) def.leave(m, was);
      if (first) { for (const k in s) if (!skip[k]) p[k] = s[k]; def.draw(p, 1); } else if (m === was + 1) go(s, s.ms == null ? 900 : s.ms, s.w, s.e); else go(s, 450);
      cap(m, first); if (x.btns) Array.prototype.forEach.call(x.btns.children, (b, i) => b.setAttribute('aria-pressed', String(i === n))); if (def.enter) def.enter(m, was);
    };
    x.p = p; x.go = (patch, ms, e) => { Object.assign(goal, patch); go(goal, ms == null ? 600 : ms, null, e); }; x.setStep = set; x.steps = N; x.say = h => { if (x.cap) { clearTimeout(tc); x.cap.classList.remove('out'); F.html(x.cap, h); } };
    return x;
  }
  /* figure frame: an SVG stage, the caption and the step buttons under it */
  F.stage = (x, W, H_, aria, parent) => S('svg', { class: 'sf-s', viewBox: '0 0 ' + W + ' ' + H_, role: 'img', 'aria-label': aria }, parent || x.root);
  F.foot = (x, n, parent) => {
    if (x.o.caption === false && x.o.stepButtons === false) return; n = pickSteps(x.o, n + 1).length - 1; const row = H('div', 'sf-row', parent || x.root);
    if (x.o.caption !== false) { x.cap = H('p', 'sf-cap', row); x.cap.setAttribute('aria-live', 'polite'); } else H('span', '', row);
    if (x.o.stepButtons !== false) { x.btns = H('div', 'sf-btns step-ctl', row); x.btns.style.flexWrap = 'nowrap'; for (let i = 0; i <= n; i++) { const b = H('button', '', x.btns, String(i + 1)); b.type = 'button'; b.setAttribute('aria-label', 'Step ' + (i + 1)); x.on(b, 'click', ev => { x.setStep(i); if (ev.detail) b.blur(); }); } }
  };
  /* controls */
  F.seg = (x, parent, label, items, pick) => { const l = H('div', 'sf-line', parent); if (label) H('span', 'sf-lbl', l, label); const g = H('div', 'sf-btns', l), bs = items.map(it => { const b = H('button', '', g, it[1]); b.type = 'button'; x.on(b, 'click', () => pick(it[0])); return b; }); g.show = v => bs.forEach((b, i) => b.setAttribute('aria-pressed', String(items[i][0] === v))); g.line = l; g.bs = bs; return g; };
  F.range = (x, parent, label, min, max, step, fmt, input) => { const l = H('label', 'sf-line', parent); H('span', 'sf-lbl', l, label); const r = H('input', '', l); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.setAttribute('aria-label', label); const v = H('span', 'sf-val', l); r.show = n => { r.value = n; F.say(v, fmt(+n)); }; x.on(r, 'input', () => { F.say(v, fmt(+r.value)); input(+r.value); }); r.line = l; return r; };
  F.button = (x, parent, text, fn, cls) => { const b = H('button', cls || '', parent, text); b.type = 'button'; x.on(b, 'click', ev => { fn(ev); if (ev.detail) b.blur(); }); return b; };

  /* a shared figure inside this one (the 3D brain): take its interface away, so that the slide does not step it as a second figure */
  F.adopt = (x, el) => { let api = null, want = 0; const take = () => { if (api) return true; if (!el.__api) return false; api = el.__api; delete el.__api; el.removeAttribute('data-anim'); return true; }, wait = () => { if (take()) api.setStep(want); else x.later(80, wait); }; wait(); return { setStep(n) { want = n; if (take()) api.setStep(n); }, destroy() { if (take()) api.destroy(); } }; };
  F.stepper = stepper;
  F.define = (name, build) => { F.kinds['stroke-' + name] = build; };
  function mount(el, kind) {
    let o = {}; try { o = JSON.parse(el.getAttribute('data-opts') || '{}') || {}; } catch (e) { console.warn(kind + ': data-opts is not JSON'); }
    css(); const x = Ctx(el, o); el.textContent = ''; x.root = H('div', 'sf ' + kind.replace('stroke-', 'sf-'), el);
    F.kinds[kind](x, o); x.setStep(o.step || 0);
    el.__api = { steps: x.steps, setStep: x.setStep, getStep: () => x.cur, destroy() { x.kill(); if (x.gone) x.gone(); x.root.remove(); delete el.__api; } }; el.__sf = x;
  }
  window.WIDGETS = window.WIDGETS || [];
  window.WIDGETS.push(function mountStroke(root) {
    for (const k in F.kinds) { const l = Array.from((root || document).querySelectorAll('[data-anim="' + k + '"]')); if (root && root.matches && root.matches('[data-anim="' + k + '"]')) l.unshift(root); l.forEach(el => { if (el.__api) return; try { mount(el, k); } catch (e) { console.error(k, e); } }); }
  });
})();

/* ================================================================ night: last known well, and what the clock decides
   Four things that happened in one night, a flag the room can plant, then the windows measured from two starting points. */
(function () {
  'use strict';
  const F = window.StrokeFig; if (!F || F.kinds['stroke-night']) return;
  const { C, S, H, mix, r1, lerp, clamp } = F, W = 1456, HH = 552, AY = 334, L0 = 36, R0 = 1420;
  const hhmm = h => { const m = Math.round((h + 22) * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };      // h = hours since 22:00
  const EV = { txt: 41 / 60, talk: 1, step: 5 + 58 / 60, found: 8 + 10 / 60, now: 9 + 40 / 60 }, MID = 4 + 35 / 60;
  const CAP = [
    'Four things happened in that night. Carmen tells them in this order.',
    '<b>Predict:</b> when was he last known well? Plant the flag on the line.',
    '<b>23:00.</b> The last moment someone saw him, or heard him speak, and he was normal. Steps in the dark do not count: they hint that he could still walk at four, and no more.',
    'The stroke began somewhere in these <b>7 hours and 10 minutes</b>. Trials count from one of two points: last known well, or the middle of the sleep, 02:35.',
    'The usual window for a clot-dissolving drug, 4.5 hours, closed at <b>03:30</b>, before anyone knew. This is what “out of the window” means.',
    '<b>07:40.</b> Two doors are still open, one until 11:35 and one until 23:00 tonight. The scan decides whether he may go through them.'
  ];
  F.define('night', (x, o) => {
    const svg = F.stage(x, W, HH, 'A time line from ten in the evening to the next evening with what the patient’s wife saw and heard.'), G = S('g', null, svg);
    const night = S('rect', { y: AY - 9, height: 18, fill: C.navy }, G), day = S('rect', { y: AY - 9, height: 18, fill: C.band }, G), axis = S('g', null, G), ticks = []; S('path', { d: 'M' + L0 + ' ' + (AY + 9) + 'H' + R0, stroke: C.navy, 'stroke-width': 1.5 }, G);
    for (let h = 0; h <= 26; h++) { const g = S('g', null, axis); S('path', { d: 'M0 ' + (AY + 9) + 'v8', stroke: C.navy, 'stroke-width': 1.5 }, g); ticks.push({ g, h, t: F.text(g, 0, AY + 40, hhmm(h), { size: 20, anchor: 'mid', num: true, fill: C.muted }) }); }
    /* the four things */
    const ink = { fill: 'none', stroke: C.slate, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, V = {}, vg = S('g', null, G);
    const vig = (k, x0, y0, t1, t2) => { const g = S('g', null, vg), a = S('g', { transform: 'translate(' + x0 + ' ' + y0 + ')' }, g), l = S('path', Object.assign({}, ink, { stroke: C.muted, 'stroke-width': 1.5 }), g), d = S('circle', { cy: AY, r: 7, fill: C.white, stroke: C.navy, 'stroke-width': 2.4 }, g); F.text(g, x0, 218, t1, { bold: true }); F.text(g, x0, 246, t2, { size: 20, fill: C.muted }); return V[k] = { g, a, l, d, x0 }; };
    let a = vig('txt', 36, 40, '22:41', 'He writes to his daughter').a; S('path', { d: 'M0 8H214V88H34L16 108V88H0Z', fill: C.white, stroke: C.slate, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, a); F.text(a, 16, 42, ['OK Sunday.', 'Bring the radio.'], { size: 22, lh: 28 });
    a = vig('talk', 330, 40, '23:00', 'They talk with the light off').a; S('path', Object.assign({}, ink, { d: 'M2 34V146M206 92V146' }), a); S('path', { d: 'M4 104H206V126H4Z', fill: C.white, stroke: C.slate, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, a);
    S('path', { d: 'M8 103C6 88 14 82 30 82H58C70 82 74 92 72 103Z', fill: C.g0, stroke: C.slate, 'stroke-width': 2 }, a); S('circle', { cx: 54, cy: 62, r: 14, fill: '#D9C3B0', stroke: C.slate, 'stroke-width': 2 }, a); S('path', { d: 'M40.5 60C40 48 48 46 56 47C52 52 46 55 40.5 60Z', fill: C.slate }, a); S('circle', { cx: 34, cy: 74, r: 14.5, fill: '#C9A98C', stroke: C.slate, 'stroke-width': 2 }, a); S('path', { d: 'M19.6 73C18 61 27 58 36 59.500C31 65 25 68 19.6 73Z', fill: C.g2, stroke: C.slate, 'stroke-width': 1.5 }, a);
    S('path', { d: 'M52 103C50 84 66 74 92 74C140 72 184 78 202 96V104Z', fill: C.g1, stroke: C.slate, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, a); S('path', Object.assign({}, ink, { d: 'M92 74C84 82 82 92 84 103M126 74C122 84 122 94 124 103', 'stroke-width': 1.5, stroke: C.g3 }), a); S('path', Object.assign({}, ink, { d: 'M64 38C69 33 69 26 64 21M73 44C82 35 82 23 73 14', stroke: C.blue }), a);
    a = vig('step', 730, 40, '03:58', 'She hears his slippers').a; [[0, 96, 0], [44, 70, 1], [88, 96, 0], [132, 70, 1]].forEach((q, i) => { const g = S('g', { transform: 'translate(' + (q[0] + 10) + ' ' + q[1] + ') rotate(90)', opacity: [.35, .55, .78, 1][i] }, a); S('path', { d: 'M-9 -14C-9 -26 9 -26 9 -14C9 -4 7 2 7.5 10C8 20 -8 20 -7.5 10C-7 2 -9 -4 -9 -14Z', fill: C.white, stroke: C.slate, 'stroke-width': 2 }, g); S('path', { d: 'M-9.2 -13C-4 -8 4 -8 9.2 -13C9.4 -28 -9.4 -28 -9.2 -13Z', fill: C.g2, stroke: C.slate, 'stroke-width': 2 }, g); }); S('path', Object.assign({}, ink, { d: 'M176 100C183 93 183 78 176 71M187 109C199 97 199 74 187 62', stroke: C.blue }), a);
    a = vig('found', 1060, 40, '06:10', 'She finds him, silent').a; S('path', Object.assign({}, ink, { d: 'M206 34V146M4 92V146' }), a); S('path', { d: 'M4 104H206V126H4Z', fill: C.white, stroke: C.slate, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, a); S('path', { d: 'M112 103C116 88 140 84 170 86C190 87 200 92 204 103Z', fill: C.g1, stroke: C.slate, 'stroke-width': 2.2 }, a);
    const man = S('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a); S('path', { d: 'M76 55L79 95', stroke: C.navy, 'stroke-width': 22 }, man); S('path', { d: 'M77 100L50 102L47 138', stroke: C.navy, 'stroke-width': 11.5 }, man); S('path', { d: 'M40 141.500H50', stroke: C.g3, 'stroke-width': 8 }, man); S('path', { d: 'M71 56L64 82L63 106', stroke: C.navy, 'stroke-width': 8.6 }, man); S('path', { d: 'M71 56L64 82L63 104', stroke: '#fff', 'stroke-width': 1.4, opacity: .5 }, man); S('circle', { cx: 62.8, cy: 113, r: 4.6, fill: '#C9A98C', stroke: C.slate, 'stroke-width': 1.5 }, man); S('circle', { cx: 71, cy: 27, r: 14.5, fill: '#C9A98C', stroke: C.slate, 'stroke-width': 2 }, a); S('path', { d: 'M61 17C66 9 84 10 86 24C86 30 85 33 83 36C80 30 80 26 78 21C73 22 66 21 61 17Z', fill: C.g2, stroke: C.slate, 'stroke-width': 1.5 }, a);
    /* the flag */
    const flag = S('g', { class: 'sf-hit' }, svg); S('path', { d: 'M0 ' + (AY - 16) + 'V' + (AY + 98), stroke: C.crim, 'stroke-width': 3 }, flag); S('path', { d: 'M0 ' + (AY + 60) + 'H218V' + (AY + 98) + 'H0Z', fill: C.crim }, flag); F.text(flag, 12, AY + 87, 'last known well', { size: 22, bold: true, fill: C.white }); const ft = F.text(flag, 230, AY + 87, '', { size: 24, bold: true, num: true, fill: C.crimD });
    let guess = 3.5, drag = false; const at = ev => { const r = svg.getBoundingClientRect(); return clamp(((ev.clientX - r.left) / r.width * W - L0) / 122, 0, 9); }; x.on(svg, 'pointerdown', ev => { if (x.step === 1) { drag = true; svg.setPointerCapture(ev.pointerId); guess = at(ev); draw(x.p); } }); x.on(svg, 'pointermove', ev => { if (drag) { guess = at(ev); draw(x.p); } }); ['pointerup', 'pointercancel'].forEach(n => x.on(svg, n, () => { drag = false; }));
    /* the unknown beginning and the windows */
    const un = S('g', null, G), ur = S('path', { fill: 'none', stroke: C.crim, 'stroke-width': 3 }, un), ut = F.text(un, 0, AY - 42, 'it began somewhere here', { size: 22, bold: true, fill: C.crimD, anchor: 'mid' }), mg = S('g', null, un); S('path', { d: 'M0 ' + (AY - 26) + 'V' + (AY + 98), stroke: C.navy, 'stroke-width': 2.4, 'stroke-dasharray': '6 5' }, mg); const mt = F.text(mg, 10, AY + 87, '02:35 middle of the sleep', { size: 22, bold: true, fill: C.navy });
    const bar = (y, from, len, c, t, s, end) => { const g = S('g', null, G), r = S('rect', { y, height: 40, fill: c }, g), a1 = F.text(g, 0, y + 28, t, { size: 24, bold: true }), a2 = F.text(g, 0, y + 64, s, { size: 20, fill: C.muted }), e = F.text(g, 0, y + 28, end, { size: 24, bold: true, num: true }); const l = S('path', { stroke: C.muted, 'stroke-width': 1.5 }, g); return { g, r, a1, a2, e, from, len, l, y }; };
    const B = [bar(400, 1, 4.5, C.g3, 'Lysis, the usual window', 'up to 4.5 h after last known well', 'closed 03:30'), bar(500, MID, 9, C.sky, 'Lysis, chosen by a scan', 'up to 9 h after the middle of the sleep', 'open until 11:35'), bar(600, 1, 24, C.blue, 'Thrombectomy, chosen by a scan', 'up to 24 h after last known well', 'until 23:00')];
    const nw = S('g', null, G); S('path', { d: 'M0 ' + (AY - 52) + 'V680', stroke: C.ink, 'stroke-width': 2 }, nw); F.text(nw, 0, AY - 62, 'now, 07:40', { size: 24, bold: true, anchor: 'mid' });
    function draw(p) {
      F.at(G, 'transform', 'translate(0 ' + r1(-p.z * 182) + ')'); const z = p.z, X = h => lerp(L0 + h * 122, L0 + h * 53, z), dawn = 8.6; F.at(night, 'x', L0); F.at(night, 'width', r1(Math.min(X(dawn), R0) - L0)); F.at(day, 'x', r1(X(dawn))); F.at(day, 'width', r1(Math.max(0, R0 - X(dawn))));
      ticks.forEach(t => { const u = X(t.h), on = u <= R0 + 2 ? 1 : 0; F.at(t.g, 'transform', 'translate(' + r1(u) + ' 0)'); F.op(t.g, on); F.op(t.t, on * (t.h % 2 && z > .02 ? 1 - z : 1) * (1 - p.lab * (t.h % 4 === 2 && z > .5 ? 0 : 0))); });
      ['txt', 'talk', 'step', 'found'].forEach(k => { const v = V[k], u = X(EV[k]); F.at(v.l, 'd', 'M' + (v.x0 + 60) + ' 254C' + (v.x0 + 60) + ' 278 ' + r1(u) + ' 270 ' + r1(u) + ' ' + (AY - 9)); F.at(v.d, 'cx', r1(u)); const dim = p.pick > 0 && k !== 'talk' ? 1 - p.pick * .62 : 1; F.op(v.a, dim * (1 - z)); F.op(v.l, dim * (1 - z)); Array.from(v.g.children).forEach(c => { if (c.tagName === 'text') F.op(c, dim * (1 - z)); }); F.op(v.d, 1); F.at(v.d, 'fill', p.pick > .5 && k === 'talk' ? C.crim : C.white); });
      const fh = lerp(guess, 1, p.lkw), fx = X(fh); F.op(flag, p.flag * (1 - z)); F.at(flag, 'transform', 'translate(' + r1(fx) + ' 0)'); F.say(ft, hhmm(fh)); svg.style.cursor = x.step === 1 ? 'ew-resize' : 'default';
      const u0 = X(1), u1 = X(EV.found); F.op(un, p.un); F.at(ur, 'd', 'M' + r1(u0) + ' ' + (AY - 14) + 'v-14H' + r1(u1) + 'v14'); F.at(ut, 'x', r1((u0 + u1) / 2)); F.at(mg, 'transform', 'translate(' + r1(X(MID)) + ' 0)'); F.op(mg, clamp(p.un * 2 - 1, 0, 1)); F.op(mt, 1 - z);
      B.forEach((b, i) => { const k = p['b' + i], s = X(b.from), e = X(b.from + b.len * k); F.op(b.g, k > .01 ? Math.min(1, k * 4) : 0); F.at(b.r, 'x', r1(s)); F.at(b.r, 'width', r1(e - s)); const tx = i === 0 ? Math.max(e + 14, X(EV.now) + 18) : e + 16, inside = i === 2; F.at(b.l, 'd', inside ? 'M0 0' : 'M' + r1(e + 2) + ' ' + (b.y + 20) + 'H' + r1(tx - 8)); F.at(b.a1, 'x', r1(inside ? s + 14 : tx)); F.at(b.a1, 'fill', inside ? C.white : C.ink); F.at(b.a2, 'x', r1(inside ? s + 14 : tx)); F.at(b.e, 'x', r1(inside ? e - 14 : tx + (i ? 292 : 282))); F.at(b.e, 'text-anchor', inside ? 'end' : 'start'); F.at(b.e, 'fill', inside ? C.white : i ? C.blue : C.crimD); });
      F.op(nw, p.now); F.at(nw, 'transform', 'translate(' + r1(X(EV.now)) + ' 0)');
    }
    F.foot(x, 5);
    F.stepper(x, { draw, caps: CAP, enter: (n, was) => { if (n === 0 && was > 0) { guess = 3.5; draw(x.p); } }, states: [{ z: 0, flag: 0, lkw: 0, pick: 0, un: 0, b0: 0, b1: 0, b2: 0, now: 0, lab: 0 }, { flag: 1, ms: 500 }, { lkw: 1, pick: 1, ms: 1100 }, { un: 1, ms: 900 }, { z: 1, b0: 1, ms: 1900, w: { z: [0, .55], b0: [.55, 1] } }, { b1: 1, b2: 1, now: 1, ms: 1800, w: { b1: [0, .45], b2: [.3, .85], now: [.75, 1] } }] });
  });
})();

/* coronal section through the left M1 (y = -6 mm) of the reference brain (ds000221, CC0; labels by SynthSeg, territories after Schirmer 2019, CC BY 4.0). u = mm toward the patient's left, v = mm downward.
   D: order in which the left middle cerebral territory dies. Made by work/stroke/fig/py/coronal2.py */
(function () { const F = window.StrokeFig; if (F && !F.cor) F.cor = {"hl":"M34.9 2.6 -2.3 -.3 -2.2 .2 -1.8 -.9 -.5 -.5 -.7 -1.8 -1.5 -1.9 -.8 -.4 -2 -.5 -1 -.5 -.7 -.6 -1 -1.4 -2.4 -1.2 -1.6 -1.6 -.6 -.9 -.8 -3 -.4 -2.5 -3 -1.8 -.5 -.7 -.2 -1.5 .1 -1.7 .4 -.6 2.2 -2 3 -1.9 5.8 -.5 1.2 -1 0 -.5 -.3 -.5 -.9 -.4 -2 -.2 -4 .5 -1.8 -.2 -1.7 .1 -2.8 -.9 -3.2 0 -2 .8 -.2 .5 .1 1.5 -.4 .3 -.8 .1 -.5 -.1 -.4 -.5 -1.3 -3.5 -.6 -4.3 -.4 -1.5 .2 -1.5 -1.3 -3 -.4 -2.2 .9 -3 .1 -14.3 .9 -2.7 -.1 -1 -.7 -2.3 0 -2 .1 -.5 .8 -1.2 0 -8.5 .5 -.9 1.1 -.9 .3 -.7 -.1 -.8 -.7 -1.7 .3 -4.3 .5 -1 1.3 -1.5 1.7 -1.2 -.6 -2 0 -1 .4 -.9 1.3 -1.4 -.2 -1 -1.6 -1.9 -.6 -1.1 -.3 -1 -.1 -1.5 .1 -2 .3 -.7 .9 -1.2 1.2 -1 4 -.1 1 .2 2.5 2.1 2 2.7 2 1.5 .5 0 3.3 -1.1 2 0 1 .2 1 .7 1.9 2 1.2 1.7 .5 2.5 -.5 3 .2 1 .4 .2 3.5 -.6 1.5 .1 3.3 2.2 2.8 1.4 .9 1 1 1.5 .8 3 .5 .8 .6 .4 2.9 .8 1.9 2 .5 1.5 -.1 1.7 -1.1 2.1 -1 1.2 2.5 .4 1 .5 .8 .7 2.2 4.1 .9 3 .8 3.5 -.1 6.3 -1.3 2.7 -1.8 1.8 -.7 1.1 -.3 .9 -.2 2 -1.2 3.2 .1 .5 .3 .6 1.8 .4 .5 .3 .6 1 .3 1.2 -.2 3 -1.5 1.5 -.5 1.3 .5 2.2 0 4 -.5 1.1 -1.2 1.4 -.2 .5 1.8 6.5 -.2 2 -.8 1.3 -1.1 1.2 -2.5 1.2 -1.4 .3 -.7 .5 -.8 2.5 -1.6 2.3 -1 3.1 -1.3 2 -1.7 1.2 -1.8 .4 -1.5 .7ZM37.2 -23.2 .8 -.7 1.1 -2.4 2 -1.6 .4 -.5 1.3 -3.5 .1 -4 1.8 -2.3 -2.8 -1.3 -.5 .3 -.4 2.5 -2.6 3.5 -.5 1.4 -2.9 2.9 -.5 1 -.1 1.7 1 2.6 .7 .5ZM42.7 -59.4 1.7 -1.2 .2 -.6 -.1 -.5 -.6 -.2 -.8 .1 -.7 .4 -.8 .7 -.2 .8 .7 .5ZM48.2 -50.7 .2 -.5 0 -1.2 -.5 -.8 -.8 -.5 -.2 .1 -.2 .7 .2 1.4 .5 .9Z","hr":"M-30.9 3.6 -4.2 0 -1.3 -.3 -2 -1.5 -1.2 -.4 -1 -.7 -5 -2.7 -2 -.8 -1.3 -.9 -1.2 -1.5 -.2 -1 .5 -1.7 -.1 -.5 -.5 -.7 -1.2 -1.1 -1.5 -2 -.9 -2.5 -1.8 -3.2 -.5 -2.5 -1 -3.5 0 -.8 .6 -1.5 2.5 -4.7 0 -.8 -1.1 -2.5 -1.6 -2.5 -.2 -1.5 .4 -2.7 .1 -1.8 .9 -1.2 1.2 -1 .4 -.8 -.4 -.5 -1.1 -.4 -1.7 -1.3 -.7 -1 0 -7 .7 -1.3 .5 -1.7 2.5 -3.3 .5 -5.2 0 -4.3 1 -2.2 2.9 -4.1 3.3 -3.9 2.3 -2 .9 -.4 1.5 0 .8 .1 1.7 1 .6 0 .4 -.2 -.1 -1.5 -.6 -2.8 0 -1.2 .3 -.8 1.9 -2.2 3.5 -2.8 1.8 -.8 1.7 -.4 2 -.7 1.5 -1 1.8 -.2 2.2 .7 .5 0 .2 -.8 -.4 -2.3 .1 -2.2 .6 -1.4 1.5 -1.3 1 -.2 1.8 .4 1.5 0 .5 -.3 1.7 -1.9 2.3 -1.5 1 -.3 2 -.1 3.5 .4 1.5 1.2 1.2 1.5 0 2.5 -.3 2.2 -1.3 2.5 -.2 1.3 .4 1 1.9 2.4 1.4 3.1 .1 3 -.5 2.5 .4 1 1 1.2 .1 .8 -.1 1.5 -.9 1.8 -.5 .5 -1.2 .6 -.3 .6 .1 .5 1.4 1.5 .4 1 .1 2.5 -1 2.2 0 .5 1.1 1.5 .1 2 .8 3 -.1 1.3 -.7 1.2 -.1 .8 -.1 14 -.1 1 -.8 1.7 .1 1.8 -.6 3.7 .3 1.3 -.3 6.2 -.6 2 -.5 .9 -.7 .3 -2.3 .1 -.7 -.1 -.6 -.4 -.5 -1.3 -.7 -.6 -3.7 -1 -4 -.5 -2.3 -.1 -2.5 .6 -.6 .4 -.4 .7 0 .8 .1 .5 .5 .5 3.7 1.1 3 .2 1 .5 1 1.2 1.3 2 .5 1.5 -.1 1 -.5 1 -.7 .9 -.8 .6 -1.2 .5 -.6 .7 -1.2 3.5 -.4 2.5 -1.2 2.8 -1.8 2 -.7 2 -.6 .4 -3 1.1 -1.5 1.2 -1.1 1.5 -3.9 2ZM-37.5 -29.7 .3 -.7 0 -1.3 -.6 -1.5 -.5 -4.2 -.4 -1 -.7 -.7 -1 -.3 -3.7 .3 -.3 .4 -.9 2.8 -.1 .5 .4 .7 2 2.3 1.6 .8 1.7 1.4 1.6 .8ZM-47.5 -22.9 .3 -.5 -.4 -.8 -1.5 -1.4 -.8 0 -.2 .7 1 1.5 .7 .5Z","wl":"M3.4 -28.1 -.5 0 -.5 -.3 -.8 -1.4 -.2 -1.4 .3 -2.2 -.4 -2.3 0 -1.7 -1.6 -2.3 -.6 -2.2 .1 -1 .6 -1.8 .2 -1 .1 -13.7 .8 -3 -.1 -1 -.6 -2.3 0 -1.2 .2 -.9 .5 -.5 3.7 -.3 1.1 -.6 0 -.5 -.3 -.4 -1.5 -.6 -.5 -.7 .7 -3 .4 -.8 .9 -.1 2 1.4 1.2 .3 .8 -.1 .7 -.4 .8 -1.1 .1 -2 -.3 -1.2 -1.8 -2.6 -1.7 -1.4 -.3 -.8 .1 -.5 .4 -.5 2.7 -.7 1.3 -1 .7 -1.5 .7 -3 .1 -1.5 -.4 -4.5 -1.5 -4.5 -1.4 -2 .1 -.5 .7 -.3 1.1 .8 1.9 3 2.1 2.7 1.1 1 1 .3 1 -.1 2.5 -1.8 1.3 -.5 1 .1 .8 .8 .1 .7 -.3 1 -.9 1 -2.2 1.8 -.5 1.2 .1 1.8 1.2 1.7 .3 1 -.2 1.5 -1.2 3.8 -.2 1.5 .2 1.7 .8 1.2 1.2 .7 1.3 .2 1.2 -.2 1 -.6 1.7 -2.5 1.8 -5 .8 -.9 1 -.5 .5 .2 .2 .9 -.2 3.5 -.4 2.5 .4 .8 .5 .5 6.2 2.3 3 .1 2.1 -.9 .9 -.2 .8 .3 .2 .6 -.7 .9 -7.5 2.8 -2.3 1.4 -5.7 1.6 -1.1 .8 -.7 1 -.1 .8 .1 1 1 1.6 4.3 3.5 3.5 1.9 1 .8 4.7 4.9 .4 .8 .3 1.5 0 2.7 -.2 .5 -.2 .1 -.8 -.6 -1.3 -1.7 -1.9 -1.8 -4.5 -2.4 -1.8 -.5 -1.7 0 -2 .7 -1 .8 -.4 1.4 .3 1.5 2.4 4.5 .8 2.3 1.9 2.7 .5 1 0 4.3 -.3 1.5 -.6 1 -1.6 1.4 -.8 .4 -.7 -.1 -2 -.7 -1.3 -.1 -4 .9 -5 .5 -1.2 -.1 -2.3 -.6 -1.2 0 -3.5 .8 -3.3 .9ZM34.6 -2.6 -1.5 -.2 -.4 -.6 .3 -.8 1.5 -2 .5 -1.2 0 -2.5 -.8 -1.5 -1.8 -1.7 -1 -.3 -1 0 -1.3 .4 -2.2 1.8 -.8 .3 -.5 -.1 -.5 -.4 -.8 -1.5 -.5 -2.5 0 -.8 .3 -.5 .5 -.3 2.5 -.4 1.8 -.8 .6 -1 .6 -2.7 .5 -.7 .5 -.2 .8 .3 1.7 2 1.5 .8 2.3 .4 .7 -.1 .8 -.5 1.5 -1.6 1.7 -2.8 2.3 -2.4 .9 -1.2 .7 -2 .4 -3.3 .9 -1.7 .9 -.3 .3 .3 .2 .5 -.8 2 -.1 3.2 -.4 2 -.4 .8 -2.2 2.2 -.6 1.3 -.3 1 .4 2 1.1 2 1.2 1.5 .3 .7 -.3 .4 -.5 0 -2.2 -1.8 -1.5 -.6 -1.8 0 -1 .5 -.5 1 -.3 1.5 .2 1 .9 1.8 .1 .7 -.4 .5 -1.7 .9 -1.7 1.9 -.4 1 .1 3.5 -.4 .5Z","wr":"M-36.6 -4.7 -1.8 -.1 -3.2 .1 -1.4 -.5 -1.3 -.7 -.1 -.4 .3 -.4 3 -1.3 2.7 -2.7 .9 -1.5 0 -1.7 -.9 -1.3 -.7 -.3 -1.3 0 -1.7 .3 -4.5 2 -.8 -.1 -.4 -.4 -.2 -1 .3 -1.5 0 -1.5 .3 -.5 .8 -.2 3.2 -.2 1.8 -.6 .7 -.5 .5 -.7 .2 -1.5 -.4 -1 -.5 -.7 -2.3 -2 -4.9 -5.1 -1.9 -3.2 -1.7 -2.2 -.8 -1.8 -.1 -1 .4 -.7 .6 -.3 .7 0 .9 .5 .6 1 -.2 3 .6 1.2 3.8 4.1 3.8 3 1.5 2.2 1 .9 .7 .5 1 .2 1 0 .8 -.2 .7 -.8 .7 -1.4 .3 -2.5 .8 -2.2 .2 -2.8 .9 -2.5 -.1 -3.5 -.3 -1 -.9 -1.5 0 -1 2.8 -3.2 3.2 -5.5 .8 -1.8 .1 -1.5 -.8 -1.5 -1.1 -1.2 -.7 -.5 -1.4 -.2 -2 .7 -5.2 3.2 -1 .8 -2.9 4.2 -.9 2.2 -.7 .6 -.8 -.1 -1 -.5 -3.2 -3.4 -1.5 -.9 -.5 0 -2 1.4 -.8 .1 -.5 -.1 -.4 -.5 -.1 -.8 .1 -4.7 .5 -1 3.1 -3.5 .9 -2 .7 -2.8 -.1 -1.7 -1.2 -2.8 .2 -1.7 .5 -1 .8 -.6 1.3 -.4 1.2 .1 1.3 1 1.5 2.4 1.2 1.4 1 .6 1.5 .3 1.3 -.1 2.5 -1 3 -2.1 2.6 -2.6 .7 -1.3 .1 -1 -.1 -1 -1.2 -2.2 -.4 -1.3 -.1 -3.7 2.4 -6.5 1.2 -1.6 1 -.6 .9 .2 .2 .7 -.7 2 -.2 2.3 -.8 1.7 0 1.3 .2 1.2 1 3 .9 1.5 .5 .4 .8 .2 1.2 -.3 .8 -1.3 .8 -3.5 1.5 -3.2 .9 -.9 3 -.6 .7 -.8 .3 -.7 0 -2.5 -.9 -3 -.6 -1.1 -2.2 -2.9 -.3 -.8 0 -.5 .5 -.2 .8 .2 2.7 2.3 .8 .1 .7 -.1 .7 -.5 .7 -1 2.1 -4.4 1.1 -.9 1.2 0 1.2 .8 .2 1 -.5 1 -2.4 3 -.8 1.7 -.4 2 -.8 2.3 -.2 2.5 -1.1 5.2 0 1.8 .5 1.7 .5 .6 .8 .4 1.2 0 2.1 -.7 1.4 -.3 1 .1 .7 .4 -.2 .8 -2 2.3 -.4 1.2 .5 1.2 2.3 2.3 .2 1 -.6 .7 -2.3 .5 -.2 .3 0 .5 .5 .5 2.3 1.1 2.5 .4 .7 .3 .4 .7 .3 2 .5 2 .1 1.5 -.9 2.7 0 13.5 -.9 3 0 2.3 -.5 3 .2 1.7 -.2 5 -.4 2 -.5 1.3 -.6 .5 -.7 .1 -1 -.1 -1 -.6 -1.8 -1.8 -2.7 -2.3 -1.3 -.6 -1.5 -.3 -1.5 .1 -2.2 .8 -8.8 .4 -1.5 .5 -1.2 1.5 -.8 2 -.1 2.8 .5 3 .5 1 2.3 2 1.6 2.2 2.6 2.8 .6 1 0 .7 -.7 .9 -1.3 .2 -.8 -.3 -2.7 -1.7 -1 -.2 -1 .2 -.7 .5 -.7 .9 -.1 .8 .1 1.5 -.3 .7 -.8 .2 -2 -.9 -1.2 .1 -.9 .9 -.9 2.7ZM-48.9 -51.9 5 -.8 1.2 -.7 2.4 -4.3 .2 -2.5 -.5 -1 -.8 -.2 -1.2 .5 -2.9 2.2 -3.4 1.9 -1.3 1.1 -.7 1.3 .2 1.5 .3 .7 .5 .4Z","putl":"M19.4 -30.7 -3 .1 -.8 -.3 -.3 -.5 0 -.8 .2 -.7 2.3 -3.5 .5 -1 .2 -.8 -.2 -1 -1 -3 -1 -2.2 -.2 -1.3 .7 -1.5 .6 -1.7 1.8 -2.3 2.1 -2 .6 -.2 .7 0 1 .5 1 1.2 2.1 5.5 2.2 3.4 .7 1.9 .5 2.5 0 1 -.2 1 -.5 .6 -1.8 .6 -3 1.7 -2.7 2.3 -.8 .2Z","putr":"M-19.6 -32.1 -1.5 .2 -1.5 -.4 -1 -.5 -1.8 -1.6 -1.2 -.8 -2.8 -.6 -.5 -.6 -.6 -2.5 .3 -2 1.2 -3 2.5 -4 1.9 -4.1 1.1 -1.4 .6 -.4 .8 -.2 .7 .1 .8 .4 2.4 2.3 .9 1.3 .9 2 .2 .7 -.2 1.3 -1.7 2.5 -.8 1.7 -.3 2.3 0 1 .3 1.5 .8 2 .1 1 -.1 .5 -.3 .5Z","pall":"M15.9 -34.2 -1.3 .2 -2 -.4 -2.2 -.3 -.5 -.3 -.5 -.6 -.4 -1.3 .1 -2.3 .3 -.7 .6 -1 2.9 -2.5 1.5 -.8 1 -.3 .7 .4 .9 1.2 1.2 3.5 .3 1 -.2 1 -.6 1.2 -1.1 1.5Z","palr":"M-15.1 -34.7 -1.8 0 -1.1 -.7 -.9 -1.5 -.3 -2 .3 -2.5 .4 -1.3 1.1 -1.7 .8 -1.1 .7 -.6 .5 -.2 .8 .2 1.7 .8 1.4 1.1 1.3 2.3 1 2.5 .2 1.2 -.2 1.5 -.2 .6 -.5 .5 -.7 .3Z","caul":"M5.9 -40.3 -.5 .1 -.5 -.3 -.3 -.4 -.1 -.8 1.5 -3.5 .1 -5.7 1.1 -3.8 1.1 -2 .6 -.7 3.5 -2.8 1.7 -1.7 .5 -.2 .5 .1 1.3 .8 .5 1 .1 2.5 -.3 1.5 -1.9 2.5 -1.2 2 -1.8 1.8 -1.2 1.5 -2.9 4.2 -.9 2 -.4 1.3Z","caur":"M-6.6 -46.6 -.5 -.1 -.5 -.5 -1.5 -2.5 -1 -1.4 -2.8 -2.3 -1.1 -1.8 -.8 -2 -.9 -1.5 -.2 -1 .1 -1.2 1 -2 .7 -.6 .5 -.1 .7 .1 1 .6 3.4 3.5 1.2 2.2 .2 .8 1 6.5 -.1 2.5 -.2 .6Z","lvl":"M3.9 -41.9 -.5 .1 -.6 -.6 -1.6 -6.5 -1.1 -2.9 -.1 -6.9 .2 -1.5 .4 -.5 .8 -.5 3.2 -1.1 2.5 -.4 4.8 -1.6 .7 0 .5 .1 .6 .5 .2 .8 0 .7 -.4 .8 -1.1 1.2 -3.8 3 -1.4 2.5 -1.1 3.8 -.2 5.7 -1.2 2.5Z","lvr":"M-3.1 -42.9 -.5 0 -.5 -.3 -1.1 -1.5 -.4 -.7 -.3 -1.8 -.2 -3 -1 -6.5 -1.4 -2.7 -3.1 -3.5 -.2 -1 .4 -.5 .3 -.2 .7 -.1 1.2 .3 2.1 .9 3.2 1.2 3 1.4 .5 .5 .3 .5 .1 1.5 -.1 6.5 -.3 1 -1 1.5 -.2 .7 -.3 1.8 -.2 3 -.4 .7Z","v3":"M-.1 -25.7 -.8 0 -.5 -.5 -.2 -1.5 .1 -1.5 .7 -2.7 .2 -.5 .5 -.3 .5 .4 .3 .9 .5 3.7 -.4 1.3 -.4 .5Z","amyl":"M19.4 -15.7 -3.8 0 -1.7 -.3 -.8 -.3 -1.1 -.9 -.5 -.5 -.3 -.7 -.1 -1.8 .2 -.7 .3 -.5 2.5 -2.3 2.5 -1.3 2.3 -.2 1.7 .4 1 .4 .6 1 .1 4.2 -.2 1.3 -.5 .9 -.7 .8 -.8 .4Z","amyr":"M-19.4 -13.9 -1.2 .2 -1 -.2 -1 -.8 -1.5 -1.6 -1.8 -3.9 0 -1 .4 -1 2.1 -3.2 .5 -.4 .8 -.3 2.5 -.1 2.2 .6 2.8 .1 1 .3 1.3 1.3 1.4 2.2 .4 1.5 -.3 1.3 -1.1 1.3 -1.9 1.2 -1.3 1.3 -.5 .2 -1.5 .1Z","D":{"u0":-2.492440795898432,"v0":-107.03533935546875,"nx":65,"ny":118,"b":"//////////Pw////////3LOpqKioqKioqKioqKinpaSkpKSkpKSkpKSkpKSkpKKajomIiIiFgn9/f39/f39+fnz/////////////////////2LKpqKioqKioqKioqKelpKSkpKSkpKSkpKSkpKSinJGKiIiIhoJ/f39/f39/fn58fP//////////////////////1LCoqKioqKioqKiop6WkpKSkpKSkpKSkpKSkopySi4iIiIiFgH9/f39/f35+fHx8////////////////////////waqoqKioqKmoqKinpaSkpKSkpKSkpKSkpKKck4uJiIiIhYJ/f39/f39+fnx8fHz////////////////////////VsamoqayytLKvqqelpKSkpKSkpKSkpKSinZOMiYiIiIaCf39/f39/fn58fHx8fP////////////////////////vLsK22v83PycCxqaWkpKSkpKSkpKSkop2TjYqIiIiIhYB/f39/f35+fHx8fHx8//////////////////////////PMxtfd3dfPxbmtpqSkpKSkpKSkpKKdlI6LiYiIiIWCf39/f39+fnx8fHx8fHv///////////////////////////bt7efe1cvCua+npKSkpKSkpKSinZSOjIqIiIiGgn9/f39/fn58fHx8fHx7e//////////t09nu//////////////vx593Tyb+1rKakpKSkpKSkop2UjoyLiYiIiIWAf39/f35+fHx8fHx8e3p3/////////+Gwrbfh/////////////PHn3dPJvrSsp6alpaWlpaOdlI6Mi4qIiIiFgn9/f39+fnx8fHx8fHt6dW7/////////4q6rrLjn///////////88ufd08m/tq6qqampqaimn5SOjIyLiYiIhoJ/f39/fn58fHx8fHx7enVtaP/////////ir6urrtL///////////3z6d/Vy8K5s66sq6urqqOXj4yMi4qIiIiFgH9/f35+fHx8fHx8e3p1bWhn/////////+Kvra2uyf///////////vXr4djPxr21sK2srKulmpGNjIyLiYiIhYJ/f39+fnx8fHx8fHt6dW1oZ2b/////////47nNzLa/+P//////////+O7l29LIvrawrayrpp2Uj42Mi4qIiIaCf39/fn58fHx8fHt7enVtaGdmZv/////////kyP37xsz////////////78efd08m+trCsqqegmJOPjYyLiYiIhYB/f35+fHx8fHt7e3l1bWhnZmZm/////////+S5zcy40/////////////zx593Tyb+1r6uoo5yXk4+Ni4qIiIaCf39+fnx8fHt7e3p4c2xoZ2ZmZmX/////////57Sxr7DW/////////////PLn3dPJv7awq6ehnJeTj42LiYiHg4B/fn58fHx7e3p5d3JsaGdmZmZlZP//////////49W8ve3////////////98uje1cvCurOtp6Kcl5OQjYqIh4SBf35+fHx7e3p5d3Zxa2hnZmZmZWRk//////////////n0//////////////706uDXzsW9ta2noZyXk4+MiYeFg4B+fnx8e3p5eHZ1cWtoZ2ZmZmVkZGT//////////////////////////////vTq4NfOxb21raehm5aSjouIhoOBf358e3p5eHZ1c3BraGdmZmZlZGRkZP/////////////////////////////98uje1cvCurOspqCalZGNioeEgoB9fHt6eHd2dXJtamdnZmZmZWRkZGRk//////////////////////////////zy593Tyb+2r6mjnpiTjoqHhIKAfnt6eXd2dXVybWhnZ2ZmZmVkZGRkZGT//////////////////////////////PHn3dPJv7WvqKKclpCLh4SBf317eXd2dXV0cm1pZ2ZmZmZlZGRkZGRjY//////////////////////////////78efd08i+tq+ooZqUjomEgX58enh2dXR0c3FtamhnZmZmZWRkZGRjY2Ji//////////////////////////////ju5dvRxb22r6mhmpONh4J/fHp4dnV0c3JwbWpoZ2ZmZmVkZGRjY2JiYWH////////////////////////////+9evh2My/urWvqKCZkoyGgX57eHZ1c3JycG1qaWhnZmZlZGRjY2JiYWFgYP////////////////////////////zy6N/Vyr+4s62nn5iRioWAfHl3dXRycnFvbGppZ2ZmZWRjY2JiYWFgYGBg////////////////////////////+/Hn3dPJv7awqaOclY6Ig356eHZ0c3JxcG5raWhmZmRkY2JiYWFgYGBgYGD////////////////////////////47uXc0si+ta6noJmSi4WAe3h2dXNycXBubGpoZmVkY2NiYWFgYGBgYGBgYP///////////////////////////vXr4djPxr21raaelo+Jg355d3V0c3Nyb21raWdlY2JiYWFgYGBgYGBgYGBg///////////////////////////78ujf1cvCubKro5uTjIaBfHh1dHRzcnFvbWtoZWNhYGBgYGBgYGBgYGBfX1////////////////////////78+vbv593Tyb+2rqafl4+Ign15dXNzcnJxcG5saWZjYV9eXV1dXV1dXV1dXV1cW/////////////////////349fLx7unj29LIvrWspJuTi4R+enZzcnFwcG5ta2lnZGFfXVxbW1tbW1pbW1tbWlpa///////////////////69O/r6Ofl4d3Xz8a9tayjmZCIgXt3dHJwb25ta2poZmRiYF5cWlpaWlpZWVpaWlpaWlr/////////////////+vLs5uHf3dzY1NDKwrqzq6KYj4Z/eXVzcW9ubGpoZmRiYWBfXVtaWVlYWVlZWlpaWlpaWv////////////////ry6+Te2NXT0s/LyMS9tq+nnpWLg3x3c3BvbWxqaGViYF9eXl5cW1lYWFhZWVpaWlpaWlpa///////////////68uvk3dbQy8nIxsK/vbmzrKOakId/eHNwbmxramhlYl9dW1pbW1pZWFhYWVlaWlpaWlpaWlr//////////////fTs5N3WzsjCv769uba1s62mnZSKgXp0b2xraWloZmNgXltYVVRVVVZXWFlZWlpaWlpaWlpaWv/////////////47+be1s7HwLq2tbWyr66spp6VjIN7dG9raWdnZmVkYV9cWFVSUVJTVVdYWVpaWlpaWlpaWlpZ/////////////vXr4djQyMC6s66sraunpaOelo2EfHVuamdlZWRjYmFfXFlWU1JRUlNVVldYWVpaWlpaWlpZWVj////////////98+nf1cvCurOspqSko6CcmpWNhXx0bmllY2NiYF9eXVtZV1RTUVFRUlNVVldYWVpaWlpZWVhYWP////////////vx593Tyb+2raWfm5qZl5OQi4V9dW5oZGBfYF9cW1pYV1VUUlFRUVFRUlNUVldZWlpZWVhYWFhY////////////+O/l29DCuLCpoZqTkY+MiYaBfHZvaGJeW1paWldWVVNSUVBQUFBQUFBRUVNUVlhZWVlYWFhYWFj///////////jw5NHGuqumpKKclIyIhYJ/fHhzbWdhXFhVVFRSUVFPTk1MTE1OT09PUFBQUVNUVldYWFhYWFhXV/////////vk19C/n5KPj5SXl5ONhoB8eHVybmplX1pVUU9OTk1MTEtJSEhJSkxOT09PT1BQUVNUVVZWVlZWVlVV////////5qyTj4l+enyAhoqMiYV/eXNua2hkYFtWUU1KSEdISEhHRkVERUZIS01OTk9PT1BQUVJTVFVVVFRUVFT////////clHh2dXV3eXt+goOAfHdya2VhXlpWUkxHQ0FAQEFCQ0NCQUFCQ0RJS0xNTk9PT09QUVJTVFRUVFRUVP///////dmSdnR0dHV3eHp7e3dzb2pkXlhUUExHQj05Nzc4Ojw9Pj49PT08PkNGR0pMTU5OT1BQUVJTU1NTU1NT///////715J2dHR1dXZ2dnVzcGtnYl1WUEtGQj04MzAuLjE0Njc5OTk5OTk7QENERklLTE5PUFFRUlNTU1NTU1P///////rXkXZ0eIGEf3Zxb21pZWBbVU9JQz04NC4pJyYmKS0wMjM1NjY3ODk7PkFER0lLTU9QUVFSUlJSUlJSUv//////+9eSdnWDoaiae21qZ2NeWlVPSUM8NjArJSEfHh8iJiksLjAyMzU2Nzg6PkFER0pMTlBQUVFQUFBQUFBQ///////92ZJ2epO1u6mEbGViXllUT0pDPDYvKCIdGRgYGBwgIycqLC4wMjQ1Nzg7P0JFSEpMTk5PT09PT09PT0/////////bknWEr8TBtZlyYl5ZVVBLRT42LygiGxYSERESFRkeISUoKi0vMTM1Nzk7QENGSEpLS0xMTE1NTU1NTf///////96RcYa8zca9p31iWlVRTEZAOTEpIhsVDwsKCgsPFBgcICQnKiwuMTM1Nzk8QURFRkdISElKSkpKSkpK////////4I90lMbSy8G0lmpXUU1IQzw0LSQcFQ8KBgUFBgkOExgdISUnKiwvMTM1Nzk/QkJDRERFRkdISEhISEj////////jjoK62djPxryld1hOSUU/ODAoIBgQCgYDAwMDBQkOFBofIyYoKy0wMjQ1Njk9P0BBQUJDREZHR0dHR////////+WLhMrj3dTLwbSSYUtFQTs0LCQcFA0GAwMDAwMDBgsRFxwhJScqLC4xMzQ1Nzs8PT4/QUFCQ0VGR0dH////////6IqDzujh2M/GvKNwTUE8NzEpIRgQCQUDAgICAgMECA4UGyAjJikrLTAyNDU4OTs8PT4/QEFCQkNFRkf////////riYHQ7Obd1MvBs45XPzk0LicfFg4HAwMCAgICAgMGDBMZHyIlKCosLzI0NTg5Ojs8PT4/QEFBQkJDRf///////+2Gf9Px6uHYz8a8oWhCNjEsJR0VDQYDAgICAgICAwULEhkeIiUnKSwuMTQ2ODk5Ojw9PT4+P0BBQUJC////////74R+1vXv5t3Uy8Gyik81LikjHBQMBQMCAgEBAQICBQwTGR0iJScpLC8yNTc4OTk6Ozw9PT09PkBAQUH////////xgn3Z+fPq4djPxryfYTgrJR8ZEwwFAwIBAQEBAgIFDBQaHSIlKCosLzI1ODk5Ojs8PD09PT09PT5AQP////////WLlOX/+O/m3dTLwbGGRSghGxYRCgUCAgEBAQECAgUMFBoeIiYpLC4xNDY4OTo7PD09PT09PT09PT4+////////+qXQ///88+rh2M/GvJxZLB4YEw4IBAICAQEBAQICBQsTGR4iJysuMDM1Nzg5Ojs9PT09Pj4+Pj4+Pj//////////yfX////47+bd1MvBsII8HhcSDAcEAgIBAQEBAgIFCxMZHiImKy8yNDY3ODk6PD0+Pj8/QEFBQUJDRf////////////////zz6uHYz8a8m1QmGRMOCQQCAgEBAQECAgULEhgdISUoLjI0Njc4OTo8PT9BQUFCQ0NERkdH//////////////////jv5t3Uy8GwgDkcFhELBQICAQEBAQICBQsSGB0hJCcsMDQ2Nzg5Ozw+QEJCQ0NERkdISEj//////////////////PPq4djPxrqTRCAZFAwFAgIBAQEBAgIFCxIYHSEkJiovMzY3OTo7PT9BQ0NERkdISEhISP//////////////////+O7l3NLJvZ1XKhwVDQUDAgIBAQICAwUMExkeISQmKS4yNTc5Ojw/QUNERUdISEhISEhI///////////////////78uje1cvBsII9HxYNBgMCAgICAgIDBQwUGh4iJCYqMTU2ODk7PUBDRUdISEhISEhISEj///////////////////716+HYz8a7lUgjGA8HAwICAgICAgMHDhUbICMlJyw3Ozo6Ozw/QURGSEpKSkpKSkpKSv////////////////////ju5dzSyb2eXC4dEwsFAwICAgIDBQsRGB4iJigpLztAPj09PkBCRUdKS0xMTExMTExM////////////////////+/Lo3tXLwbGEQiQaEAgEAwICAwQHDxYcISUoKy01QERDQUFBQkRGSEpMTE1NTU1NTU3////////////////////+9evh2M/Gu5ZOKyAXDgcEAwMEBwwTGiAkKCosMkBJSkhGRkVFRkdJSktMTU1NTU1NTf/////////////////////47uXc0si9mlUyKB8XDggGBgcMExkeIycqKy01SFBQTkxLS0pJSUpKS0xMTU1NTU1N//////////////////////vx593Tyb6iZz8xKiIYEQ8ODxQZHiImKSwtMT1PVlVTUlFQT05NTUxMTU1NTU1NTU3//////////////////////PLo39XLwbKMVTw1LSUdGhkZHCAjJikrLC43TVpcWlhWVVVTUlFQUFFRUE5OTk1NTf//////////////9/Dz///78ujf1s3EuZtiSEE7MiomIyIkJikrLC0sMD9WX19eXFpZWFdVVFNTU1NTUlJRT09O///////////wnnx4d43G2dPNyMK7tK2kjmNRTklBODIuKywuLzAwLzA8UF1gYGBfXVxbWlhWVVVVVVVVVVRUU1L/////////tndTRkVFT2lzc3N2d3VycG5qZWFcWE9EPDc0NTY3NjQ0PU9bX19gYWBfXl1bWlhXVlZWVlZWVlZWVv////////+PXFpaWlpbX2VnaGpsbGtra3KDgG5mW09GQT09PT4+PT9PW15fX2BhYWBfXlxbWVhXV1dXV1dXV1dX/////////6iLlJWVlZWWmZmanaOkoqCenqGVgnRmWVBKRkVEREVHTFlfX19fYGFhYWBfXVtZWFhYWFhYWFhYWFj/////////zautrq6urq6urrPA0NDJwbqzq52NfnBkW1NOTEtLS01RXGBgX19gYWFiYWBeXFpZWFhYWFhYWFhYWP/////////asa+vr6+vr6+0xdvi3NLIvrWsoJOFeW5lXVdTUVFSU1dfYmFgYWFhYmJiYV9dXFpZWFhYWFhYWFhY/////////9uxrq6urq6wtcji7Ofd08m/tq6kmY6EeXBnX1pYV1haXmJjYmJiYmJiY2NiYV9eXFpZWFhYWFhYWFj/////////27Gurq6utMLQ6vby6N/Vy8K6s6uimI6EenBnYl9eXmBjZGVkY2NjY2NjZGRiYWBfXlxZWFhYWFhYWP/////////bsa6urq/C7f7//vXr4djQyMC6s6uimI2Cd29pZmVmZ2hoaGdmZWRkZGVlZmVkZGRjYl5cXFxcXFxc/////////9uxrq6ur8j/////+O/m3tbOx8C5sqmekod9dXBtbW1ubm1sa2lnZmVmZmdoZ2ZmZmZmZWRlZmZmZmb/////////27Gurq6wyf/////99Ozk3dXOxr20qp+TiYF6d3V1dXV1c3FvbGpoaGhoaWlpaGdnZ2hoaWpqampqav/////////csa6urrDJ///////68uvj29LIvrSqnpSLhYB+fX19fHt5dnNwbWtramtra2ppaGhoaWpqampqampq/////////92xrq6ur8T0///////48Obd08m+tKmelpCLiIaEhIOCgH57d3Nxb25tbW1tbGtqaWpqampqampqamr/////////3bGurq6utcTW8/////vx593Tyb+1q6KdmJSQjYuKiIaEgX56d3RxcG9vb29ubWxra2tra2tra2tra//////////esa6urq6ur7TB1fz//fPp39XLwrqyq6ehnZmVko+MiYeEgH16dnRycXBwcHBwbm1sbGxsbGxsbGxs/////////9+xrq6trayqqqzD9//+9evh2NDIwLq1saunoZ2YlI+MiIWCf3x4dXNxcXFycnJwb25ubm5ubm5ubm7/////////4LGtrayqqampqsH4///47+be1s7Iwr65tbGrpp+Yk46Kh4SBfnp3dHJycnN0c3NxcG9ubm5ubm5ubv/////////gr6uqqaioqKiqvO3///z07OTd1s/LxsK+ubSvpZyWkIyJhoN/fHh1c3Jzc3R0dHNxcG9ubm5ubm5u/////////92rp6enp6anp6ivzvz///jx6eLc19LOycXAu7OonpeSjYqHhIB8eHV0c3NzdHR1dHNxcG9ubm5ubm7/////////26mmpqampqampqi/9P//+PDp497Z1dDMx8O8s6ifmJKOi4iEgH15dnV0c3N0dHV1dHNxcG9ubm5ubv/////////bqaampqampqamp7jl+/ny6+Td2NPPysbBvbiwp5+Yk46Lh4SAfXp3dnV1dHN0dHV1dHNxcG9ubm5u/////////9qppqampqampqamrMLh7uvj3dbQy8bCvrm1saqjnJeSjoqGg4B8eXd2dnV1dHR0dXV1dHNxcG9ubm7/////////2qmmpqampqampqanrL7U2NTTzsjCvrm1sayppJ6ZlZGNiYWCf3x5eHd2dnV1dHR0dXV1dHNxcG9ubv/////////Zqaampqampqampqamq7O1usbHwLq1sayppaKfmpaSj4yIhYF+fHp5d3d2dnV1dHR1dXV1dHNxcG9u/////////9mppqampqampqampqamp6etu7y4squopKKfnZqWkpCNi4iFgn99e3p5eHd2dnV1dXV1dXV1dHNxcG//////////2ammpqampqampqampqampqisrq+qo6GenJqYlJGPjYuKiIWCgH59fHt6eHd2dnZ1dXV1dXV1dHNxcP/////////ZqaampqampqampqampqampqanqKWgnJmYlZOQjYuKiomHhYOBf35+fX18enh3dnZ1dXV1dXV1dHNx/////////9mppqampqampqampqampqampqaloZuYlZORj4yJiIiIiIaFg4GAf39/f359fHl4dnZ1dXV1dXV1dHP/////////2qmmpqampqampqampqampqampqOblZOSkI6MiYeGhoaGhYSCgYB/f39/f39+fXx5d3Z1dXV1dXV1dP/////////aqaampqampqampqampqampqakn5aRkI+OjIqHhYSEhISDgoGAf39/f39/f39/fn18eXd2dXV1dXV1/////////9uppqampqampqampqampqampJ+XkY+OjYyLiYaEg4KCgYGBgH9/fn9/f39/f39/f359fHl3dXV1dXX/////////26mmpqampqampqampqampqSflpGOjYyMi4qIhYOCgYCAgICAf39+fn5/f39/f39/f39+fXt4dXV1df/////////cqaampqampqampqampqWknpaPjYyMjIyKiYeFg4GAgICAgICAf35+fn5+f39/f39/f39/fnx4dnV1/////////92ppqampqampqampqakoZ2UjoyMjIyMi4mIh4WDgYCAf4CAgIB/f35+fn5+fn9/f39/f39/fnx4d3X/////////3qqmpqampqampqampJ6VkY6MjIyMjIyKiIeHhYOBgIB/gICAgIB/fn5+fn5+fn5/f39/f39/fn17eP/////////fqqampqampqampqSelI6MjIyMjIyMi4mIh4eFg4GAgH9/gICAgH9/fn5+fn5+fn5+f39/f39/f358/////////+CqpqampqampqWknpSOjIyMjIyMjIyKiIeHh4WDgYCAf3+AgICAgH9+fn5+fn5+fn5+fn9/f39/f37/////////4aqmpqampqakoZ2UjoyMjIyMjIyMi4mIh4eHhYOBgIB/f4CAgICAf39+fn5+fn5+fn5+fn5/f39/f//////////iqqampqampJ6VkY6MjIyMjIyMjIyKiIeHh4eFg4GAgH9/f4CAgICAf35+fn5+fn5+fn5+fn5+f39//////////+OqpqampqSelI6MjIyMjIyMjIyMi4mIh4eHh4WDgYCAf39/gICAgIB/f35+fn5+fn5+fn5+fn5+fn8=","lv":[0.0031,0.0114,0.0195,0.0577,0.1066,0.1464,0.1845,0.2176,0.2463,0.2762,0.3067,0.3305,0.3516,0.3792,0.4032,0.4295,0.4526,0.4696,0.4809,0.5018,0.5224,0.5476,0.5654,0.5784,0.5977,0.6179,0.6419,0.6612,0.678,0.6947,0.7214,0.7466,0.7672,0.7866,0.8102,0.8364,0.8676,0.9071,0.9511,0.9971,1.0348]}}; })();

/* ================================================================ penumbra: the clock and the collaterals
   Left: a real coronal section through the left M1, with its arteries. Right: what flow does to cells, then the volume of dead tissue against time.
   Predict, then test: the room guesses the core for poor and for good collaterals, then the clock runs, then his own numbers appear. */
(function () {
  'use strict';
  const F = window.StrokeFig; if (!F || F.kinds['stroke-penumbra']) return;
  const { C, S, H, mix, clamp, lerp, r1 } = F, K = 4.6, X0 = 290, Y0 = 16 + 108 * K, X = u => X0 + u * K, Y = v => Y0 + v * K, P = l => l.map(p => [X(p[0]), Y(p[1])]);
  /* the model: core = VM (1 - exp(-r t / VM)); r is tuned so that poor collaterals lose about 10 mL an hour, the average patient 54 mL in 10 h, and good collaterals 14 mL in 8 h 31 min */
  const TOT = 118, VM = 112, RATE = [18, 7.37, 1.757], HIM = 8 + 31 / 60, OPEN = 9 + 41 / 60, rate = q => q <= 1 ? lerp(RATE[0], RATE[1], clamp(q, 0, 1)) : lerp(RATE[1], RATE[2], clamp(q - 1, 0, 1)), core = (h, q) => VM * (1 - Math.exp(-rate(q) * h / VM));
  const NAMES = ['Poor', 'Average', 'Good'];
  const VES = {
    ica: { p: [[9.5, 7], [7.6, -4], [7.2, -14], [8.4, -21], [10.9, -25.6]], w: 17 }, a1: { p: [[10.9, -25.6], [7, -25.6], [3.6, -25], [1.2, -25.4]], w: 9 },
    m1a: { p: [[10.9, -25.6], [15, -27.4], [19, -28], [23, -28]], w: 13 }, m1b: { p: [[23, -28], [29, -28], [34.6, -27.6]], w: 13, off: 1 },
    m2s: { p: [[34.6, -27.6], [38, -32.2], [40.8, -38], [41.2, -45], [41.6, -52], [43, -59], [45.4, -61.4], [47.3, -57], [48.2, -50], [50, -44], [54, -41.5]], w: 7.5, off: 1 },
    m2i: { p: [[34.6, -27.6], [37.6, -27.4], [41.4, -31], [45.4, -35], [49.6, -37.6], [54, -38]], w: 7.5, off: 1 },
    m4s: { p: [[54, -41.5], [57.6, -46], [58.2, -55], [56.6, -64], [53, -71], [51.8, -79], [46.4, -84.5], [41, -91], [34, -93.6], [30.6, -96]], w: 6, off: 1, rev: 1 },
    m4i: { p: [[54, -38], [56.2, -32], [55.4, -23], [53, -14], [49.4, -6], [44.6, 0]], w: 6, off: 1, rev: 1 },
    aca: { p: [[1.4, -68], [1.2, -80], [2.4, -93], [4.4, -104], [8, -109.4], [13, -107.6], [18, -104.4], [23, -104.4]], w: 7 }, pca: { p: [[14, 5], [21, 7], [29, 6.4], [35, 5]], w: 6.5 },
    l1: { p: [[16.4, -28], [16, -33], [18, -40], [17, -50], [13.5, -59]], w: 2.6 }, l2: { p: [[20.4, -28.2], [21, -34], [23, -43], [21.4, -53], [17.4, -61]], w: 2.6 },
    l3: { p: [[26, -28.2], [28, -35], [29.6, -44], [27.8, -54], [23.6, -62]], w: 2.6, off: 1, deep: 1 }, l4: { p: [[30.4, -28], [33, -34], [34, -44], [32.6, -54], [28.8, -63]], w: 2.6, off: 1, deep: 1 },
    ks: { p: [[23, -104.4], [26.6, -103], [28.6, -99.6], [30.6, -96]], w: 4, coll: 1 }, ks2: { p: [[19, -104.4], [23, -100], [27, -98], [32, -94.6]], w: 3, coll: 1 }, ki: { p: [[35, 5], [39, 4.6], [42.4, 2.6], [44.6, 0]], w: 4, coll: 1 }, ki2: { p: [[31, 6], [36, 2.6], [41, 2], [46, -1.6]], w: 3, coll: 1 }
  };
  const iso = F.iso;
  const CAP = [
    'One artery, the <b>middle cerebral artery</b>, feeds the whole outer side of this hemisphere. On the left that means speech, the right face and the right arm.',
    'A clot closes it. Flow behind the clot falls, the cells stop working, and he cannot speak. <b>Silent is not dead.</b>',
    'Small arteries on the surface join the neighbors, and blood runs <b>backward</b> into the closed territory: these are the collaterals. The deep branches have no such bridge.',
    'So the deep tissue dies first and the edge last. <b>Core:</b> dead. <b>Penumbra:</b> silent, alive, waiting for blood.',
    'He was last seen well 8 hours and 31 minutes before the scan. <b>Predict:</b> how much is dead by then if the collaterals are poor? And if they are good?',
    '<b>Poor collaterals:</b> about 10 mL an hour. After 8 hours and 31 minutes more than 80 mL are dead, and little is left to save.',
    '<b>Average:</b> 54 mL in 10 hours. This is the famous <b>1.9 million neurons a minute</b>. It describes the average of many people, not the brain in front of you.',
    '<b>Good collaterals:</b> less than 2 mL an hour. The same clot, the same clock, and most of the tissue is alive.',
    '<b>His scan at 07:31:</b> 14 mL dead, 104 mL alive. He woke up with it, so it began somewhere on the gray bar. We do not need to know where: we have measured the tissue.',
    '<b>The artery is opened at 08:41.</b> The penumbra gets its blood back. The MRI of the next day shows an infarct of 18 mL: 100 of the 118 mL were saved.'
  ];
  F.define('penumbra', (x, o) => {
    x.root.innerHTML = '<div class="sf-pg"><div class="sf-pl"></div><div class="sf-pr"><div class="sf-pc"></div><div class="sf-ctl sf-pk"></div></div></div>';
    if (!document.getElementById('sf-pen-css')) { const st = H('style', '', document.head, '.sf-pg{display:grid;grid-template-columns:870fr 560fr;gap:0 1.2em;align-items:start}.sf-pk{margin-top:.5em;min-height:6.1em}.sf-pk .sf-lbl{min-width:9.4em}@container (max-width:640px){.sf-pg{grid-template-columns:1fr}}'); st.id = 'sf-pen-css'; }
    const D = F.cor, svg = F.stage(x, 870, 552, 'A cut through both hemispheres, seen from the front: the patient’s right is on the left. The left middle cerebral artery and the tissue it feeds; what is alive and what is dead changes with time.', x.root.querySelector('.sf-pl'));
    const rings = k => F.unpack(D[k]).map(r => F.poly(P(r), true)).join(''), brain = S('g', null, svg), defs = S('defs', null, svg), cid = x.uid('c');
    S('path', { d: rings('hl'), 'clip-rule': 'evenodd' }, S('clipPath', { id: cid }, defs));
    const GM = '#CFD7DF', WM = '#F4F6F8', NU = '#BAC5D0', INK = mix(C.slate, C.white, .12), LV = '#D9E7F1';
    const side = (s, a) => { const g = S('g', null, brain); S('path', { d: rings('h' + s), fill: mix(GM, C.white, a), 'fill-rule': 'evenodd' }, g); S('path', { d: rings('w' + s), fill: WM, 'fill-rule': 'evenodd', stroke: mix(C.g3, C.white, .35), 'stroke-width': 1.2 }, g); ['caul', 'putl', 'pall', 'amyl', 'lvl'].forEach(k => { const n = k.slice(0, -1) + s; S('path', { d: rings(n), fill: k === 'lvl' ? LV : mix(k === 'pall' ? mix(NU, C.white, .3) : NU, C.white, a * .6), stroke: mix(C.g3, C.white, .15), 'stroke-width': 1.3 }, g); }); return g; };
    side('r', .28); side('l', 0); S('path', { d: rings('v3'), fill: LV, stroke: C.g3, 'stroke-width': 1.2 }, brain);
    const cl = S('g', { 'clip-path': 'url(#' + cid + ')' }, brain), pen = S('path', { fill: C.sky, stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, cl), dead = S('path', { fill: C.crim, stroke: C.crimD, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, cl);
    ['hr', 'hl'].forEach(k => S('path', { d: rings(k), fill: 'none', stroke: INK, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, brain));
    /* the field: order of death */
    const raw = atob(D.D.b), G = new Float32Array(raw.length); for (let i = 0; i < G.length; i++) G[i] = raw.charCodeAt(i) / 255 * 1.5;
    const region = lv => iso(G, D.D.nx, D.D.ny, lv).filter(r => r.length > 16).map(r => { const q = []; for (let i = 0; i < r.length; i += 2) q.push([X(D.D.u0 + r[i][0]), Y(D.D.v0 + r[i][1])]); return F.spline(q, true); }).join(''), level = f => { const a = D.D.lv, k = clamp(f, 0, 1) * (a.length - 1), i = Math.min(a.length - 2, Math.floor(k)); return lerp(a[i], a[i + 1], k - i); };
    pen.setAttribute('d', region(1));
    /* arteries: ink edge, colour, moving blood */
    const gE = S('g', null, svg), gF = S('g', null, svg), gB = S('g', null, svg), V = {};
    Object.keys(VES).forEach(k => { const v = VES[k], d = F.spline(P(v.p)), cap = { fill: 'none', 'stroke-linecap': v.w < 3 ? 'round' : 'butt', 'stroke-linejoin': 'round' }; V[k] = { v, e: S('path', Object.assign({ d, stroke: C.navy, 'stroke-width': v.w + (v.w < 3 ? 1.6 : 3.4) }, cap), gE), f: S('path', Object.assign({ d, stroke: C.blue, 'stroke-width': v.w }, cap), gF), b: S('path', { d, fill: 'none', stroke: '#CFE6F4', 'stroke-width': Math.max(1.6, v.w * .34), 'stroke-linecap': 'round', 'stroke-dasharray': '1 ' + (v.w < 3 ? 17 : 25) }, gB) }; });
    const clot = S('path', { d: F.tube(F.dense(P([[23.2, -28], [27, -28.2], [31, -27.8], [34.2, -27.6]]), 10), t => 6.6 + Math.sin(t * 17) * .7, { cap0: true, cap1: true }).d, fill: C.crimD, stroke: '#6E0F15', 'stroke-width': 1.8 }, svg);
    const arrows = S('g', { fill: 'none', stroke: C.blue, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    [[[62.4, -74], [64.2, -66], [64, -57]], [[60.2, -12], [61.6, -20], [61.6, -29]]].forEach(a => { const p = P(a), e = p[2], q = p[1], an = Math.atan2(e[1] - q[1], e[0] - q[0]); S('path', { d: F.spline(p) }, arrows); S('path', { d: 'M' + r1(e[0] - 13 * Math.cos(an - .5)) + ' ' + r1(e[1] - 13 * Math.sin(an - .5)) + 'L' + r1(e[0]) + ' ' + r1(e[1]) + 'L' + r1(e[0] - 13 * Math.cos(an + .5)) + ' ' + r1(e[1] - 13 * Math.sin(an + .5)) }, arrows); });
    F.text(svg, 24, 500, 'R', { size: 26, bold: true, fill: C.navy }); F.text(svg, 556, 500, 'L', { size: 26, bold: true, fill: C.navy });
    const LX = 606, live = (u, v, y, t, c) => { const g = S('g', null, svg); S('path', { d: 'M' + r1(X(u)) + ' ' + r1(Y(v)) + 'L' + (LX - 8) + ' ' + y, stroke: C.muted, 'stroke-width': 1.5, fill: 'none' }, g); F.text(g, LX, y + 8, t, { bold: true }); g.n = F.text(g, LX, y + 48, '', { size: 36, bold: true, fill: c, num: true }); g.s = F.text(g, LX, y + 38, '', { fill: C.muted }); g.__y = y; return g; }, lab = (u, v, y, t) => F.label(svg, X(u), Y(v), LX, y, t), L = {
      m1: lab(18, -28, Y(-28) + 42, ['Middle cerebral', 'artery, first part (M1)']), sur: lab(58.4, -57, 226, ['Surface branches', 'to the cortex']), dee: lab(33.6, -42, 322, ['Deep branches', 'to the nuclei']),
      clo: lab(33, -28, Y(-28) + 8, ['Clot']), aca: lab(19, -105, 32, ['Anterior cerebral', 'artery']), pca: lab(31, 6.6, 534, ['Posterior cerebral artery']), bri: lab(29.6, -98.4, 106, ['Bridge', 'on the surface']), cor: live(33, -43, 300, 'Core', C.crimD), pen: live(41, -87, 150, 'Penumbra', C.blue)
    };
    /* right: flow and what the cells do; then volume against time */
    const sv = F.stage(x, 560, 366, 'Chart: volume of dead tissue against the hours since the artery closed.', x.root.querySelector('.sf-pc')), A = S('g', { transform: 'translate(0 56)' }, sv), B = S('g', null, sv);
    F.text(A, 0, 30, 'Blood flow, and what the cells do', { bold: true }); F.text(A, 0, 58, 'mL per 100 g of brain per minute', { size: 20, fill: C.muted });
    const fx = f => 14 + f / 60 * 520, zone = (a, b, c, t, s, y) => { S('rect', { x: fx(a), y: 206, width: fx(b) - fx(a), height: 26, fill: c }, A); };
    zone(0, 12, C.crim); zone(12, 23, C.sky); zone(23, 60, C.g1); [0, 12, 23, 50].forEach(t => { S('path', { d: 'M' + fx(t) + ' 232v8', stroke: C.slate, 'stroke-width': 1.5 }, A); F.text(A, fx(t), 262, String(t), { size: 20, anchor: 'mid', num: true }); });
    F.text(A, 0, 306, ['**Under 12:** dead within 2 to 3 hours', '**12 to 23:** silent, alive', '**Over 23:** working'], { size: 22, lh: 28 });
    const mark = (y, t) => { const g = S('g', null, A); S('path', { d: 'M0 ' + (y + 10) + 'V204', stroke: C.navy, 'stroke-width': 1.5 }, g); S('circle', { cx: 0, cy: 204, r: 6, fill: C.navy }, g); const tx = F.text(g, 0, y, t, { bold: true, size: 22 }); return { g, tx }; }, mD = mark(112, 'deep nuclei'), mC = mark(156, 'surface cortex');
    const cx = h => 52 + h / 24 * 492, cy = v => 300 - v / 120 * 236;
    F.text(B, 0, 24, 'Dead tissue, mL', { bold: true }); const riskT = F.text(B, 546, 24, 'all tissue at risk: 118 mL', { size: 20, fill: C.blue, anchor: 'end' });
    const aP = S('path', { fill: C.sky, 'fill-opacity': .3 }, B), aC = S('path', { fill: C.crim, 'fill-opacity': .2 }, B);
    S('path', { d: 'M52 ' + cy(TOT) + 'H544', stroke: C.blue, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, B); S('path', { d: 'M52 58V300H546', fill: 'none', stroke: C.slate, 'stroke-width': 2 }, B);
    [0, 40, 80, 120].forEach(v => { S('path', { d: 'M45 ' + cy(v) + 'h7', stroke: C.slate, 'stroke-width': 1.5 }, B); F.text(B, 40, cy(v) + 7, String(v), { size: 20, anchor: 'end', num: true }); }); [0, 6, 12, 18, 24].forEach(v => { S('path', { d: 'M' + cx(v) + ' 300v7', stroke: C.slate, 'stroke-width': 1.5 }, B); F.text(B, cx(v), 328, String(v), { size: 20, anchor: 'mid', num: true }); });
    F.text(B, 546, 356, 'hours since the artery closed', { size: 20, anchor: 'end', fill: C.muted });
    const line = q => { let d = ''; for (let h = 0; h <= 24.01; h += .5) d += (d ? 'L' : 'M') + r1(cx(h)) + ' ' + r1(cy(core(h, q))); return S('path', { d, fill: 'none', stroke: C.navy, 'stroke-width': 3, 'stroke-linejoin': 'round', pathLength: 100, 'stroke-dasharray': '100 200' }, B); };
    const LF = S('path', { fill: 'none', stroke: C.crim, 'stroke-width': 1.8, 'stroke-dasharray': '3 6', 'stroke-linecap': 'round' }, B), LN = [0, 1, 2].map(line), LT = [0, 1, 2].map(q => F.text(B, 540, cy(core(24, q)) + [27, 30, -11][q], NAMES[q].toLowerCase(), { size: 20, anchor: 'end', bold: true, fill: C.navy }));
    const now = S('g', null, B), nl = S('path', { d: 'M0 58V300', stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }, now), nd = S('circle', { r: 7, fill: C.crim, stroke: C.white, 'stroke-width': 2 }, now); void nl;
    const gs = [0, 1].map(i => { const g = S('g', null, B); S('path', { d: 'M-13 0H13', stroke: C.ink, 'stroke-width': 3 }, g); const t = F.text(g, 18, 7, '', { size: 20 }); return { g, t }; });
    const him = S('g', null, B); S('path', { d: 'M' + cx(HIM - 7.17) + ' ' + cy(14) + 'H' + cx(HIM), stroke: C.g3, 'stroke-width': 9 }, him); S('circle', { cx: cx(HIM), cy: cy(14), r: 8, fill: C.crim, stroke: C.white, 'stroke-width': 2.5 }, him); F.label(him, cx(HIM) + 6, cy(14) - 6, cx(10.6), cy(37), ['Ernesto at 07:31'], { size: 22, dy: 8 });
    /* controls */
    const box = x.root.querySelector('.sf-pk');
    const g1 = F.range(x, box, 'Guess: poor', 0, TOT, 1, v => v + ' mL', v => { guess[0] = v; draw(x.p); }), g2 = F.range(x, box, 'Guess: good', 0, TOT, 1, v => v + ' mL', v => { guess[1] = v; draw(x.p); }), guess = [59, 59]; g1.show(59); g2.show(59);
    const seg = F.seg(x, box, 'Collaterals', [[0, 'Poor'], [1, 'Average'], [2, 'Good']], q => { run(q); }), rng = F.range(x, box, 'Time', 0, 24, 1 / 60, v => F.hm(v), h => { x.go({ hrs: h, open: 0, him: 0, ['c' + Math.round(x.p.q)]: 1, dead: 1, num: 1, lab3: 1 }, 0); });
    const bl = H('div', 'sf-line', box), bRun = F.button(x, bl, 'Run the clock', () => run(x.p.ask ? 0 : Math.round(x.p.q)), 'go'), bOpen = F.button(x, bl, 'Open the artery', () => x.go({ open: x.p.open > .5 ? 0 : 1 }, 900));
    let own = null; function run(q) { if (own) own.stop(); const c = { c0: x.p.c0, c1: x.p.c1, c2: x.p.c2, num: 1, lab3: 1 }; c['c' + q] = 1; x.go(Object.assign({ q, hrs: 0, open: 0, him: 0, ask: 0, dead: 1, note: 1 }, c), 0); own = x.tween(2300, k => { x.go({ hrs: HIM * k }, 0); }, F.ease.lin); }
    const seen = {}; const hide = (e, v) => { if (seen[e.__k || (e.__k = Math.random())] !== v) { seen[e.__k] = v; e.style.display = v ? '' : 'none'; } };
    function draw(p) {
      const v = p.open > 0 ? lerp(core(p.hrs, p.q), 18, p.open) : core(p.hrs, p.q), alive = TOT - v, off = 1 - p.flow * (1 - p.open), fl = p.block * (1 - p.open);
      F.op(pen, p.hypo * .5 * (1 - p.open)); F.op(dead, p.dead); if (p.dead > 0) { const f = Math.round(v / TOT * 400) / 400; if (dead.__f !== f) { dead.__f = f; dead.setAttribute('d', f > .002 ? region(level(f)) : 'M0 0'); } } void off;
      Object.keys(V).forEach(k => { const e = V[k], s = e.v; if (s.coll) { const a = Math.max(p.coll * (1 - p.open * .6), 0); F.op(e.e, a); F.op(e.f, a); F.op(e.b, a * fl); return; } const c = s.off ? (s.deep ? mix(C.blue, C.g2, fl) : mix(mix(C.blue, C.g2, fl), C.sky, fl * p.coll * [.45, .6, .85][Math.round(p.q)])) : C.blue; F.at(e.f, 'stroke', c); F.at(e.e, 'stroke', s.off ? mix(C.navy, C.slate, fl * .8) : C.navy); F.op(e.b, s.off ? (s.deep || k === 'm1b' ? 1 - fl : Math.max(1 - fl, p.coll * .9)) : 1); });
      F.op(clot, p.clot * (1 - p.open)); F.op(arrows, p.coll * (1 - p.open) * p.lab2);
      F.op(L.m1, p.lab0); F.op(L.sur, p.lab0); F.op(L.dee, Math.max(p.lab0, p.lab2 * .999)); F.op(L.clo, p.lab1); F.op(L.aca, p.lab2); F.op(L.pca, p.lab2); F.op(L.bri, p.lab2); const lv = clamp(p.lab3, 0, 1), m = Math.round(v), num = p.num > .5; F.op(L.cor, lv); F.op(L.pen, lv * (p.open > .5 || alive > 6 ? 1 : .25)); [[L.cor, m, 'dead', 'dead'], [L.pen, TOT - m, p.open > .5 ? 'saved' : 'alive', 'silent, alive']].forEach(a => { F.say(a[0].n, num ? a[1] + ' mL' : ''); F.at(a[0].s, 'y', a[0].__y + (num ? 78 : 38)); F.say(a[0].s, num ? a[2] : a[3]); });
      F.op(A, p.panA); F.op(B, p.panB); F.at(mD.g, 'transform', 'translate(' + r1(fx(p.fD)) + ' 0)'); F.at(mC.g, 'transform', 'translate(' + r1(fx(p.fC)) + ' 0)'); [[mD, p.fD], [mC, p.fC]].forEach(a => F.at(a[0].tx, 'text-anchor', a[1] > 40 ? 'end' : 'start')); [mD, mC].forEach((m, i) => F.at(m.tx, 'x', (i ? p.fC : p.fD) > 40 ? -8 : 8));
      [0, 1, 2].forEach(q => { const on = p['c' + q], act = Math.round(p.q) === q, f = act && on < 1.01 && p.hrs < 23.9 ? Math.min(on, 1) * p.hrs / 24 : on; void f; const frac = on * (act && p.note ? Math.max(p.hrs, p['x' + q] || 0) / 24 : 1); LN[q].style.strokeDashoffset = 100 - curveLen(q, frac * 24) * 100; F.op(LN[q], on ? (act ? 1 : .55) : 0); F.at(LN[q], 'stroke', act ? C.crim : C.navy); F.op(LT[q], on * (act ? 1 : .7)); F.at(LT[q], 'fill', act ? C.crimD : C.navy); });
      const hx = cx(p.hrs), show = p.dead * p.panB; F.op(now, show * (p.open > .5 ? .4 : 1)); F.at(now, 'transform', 'translate(' + r1(hx) + ' 0)'); F.at(nd, 'cy', r1(cy(v)));
      const ask = p.ask; let d = ''; for (let i = 0; i <= 30; i++) d += (i ? 'L' : 'M') + r1(cx(p.hrs * i / 30)) + ' ' + r1(cy(core(p.hrs * i / 30, p.q))); aC.setAttribute('d', d + 'L' + r1(hx) + ' 300L52 300Z'); aP.setAttribute('d', d + 'L' + r1(hx) + ' ' + r1(cy(TOT)) + 'L52 ' + r1(cy(TOT)) + 'Z'); let e = ''; for (let i = 0; i <= 40; i++) { const h = lerp(p.hrs, 24, i / 40); e += (i ? 'L' : 'M') + r1(cx(h)) + ' ' + r1(cy(core(h, p.q))); } LF.setAttribute('d', e); F.op(LF, show * p.note * (1 - p.open)); F.op(aC, show); F.op(aP, show * (1 - p.open)); F.op(riskT, p.panB);
      gs.forEach((g, i) => { F.op(g.g, p.gs); F.at(g.g, 'transform', 'translate(' + cx(HIM) + ' ' + r1(cy(guess[i])) + ')'); F.say(g.t, (Math.abs(guess[0] - guess[1]) < 9 ? (i ? '' : 'your guesses') : i ? 'your guess, good' : 'your guess, poor')); });
      F.op(him, p.him);
      const on = p.panB > .5; hide(g1.line, on && ask > .5); hide(g2.line, on && ask > .5); hide(seg.line, on && ask < .5); hide(rng.line, on && ask < .5); hide(bl, on); hide(bOpen, ask < .5); seg.show(Math.round(p.q)); if (document.activeElement !== rng) rng.show(p.hrs); F.say(bOpen, p.open > .5 ? 'Close it again' : 'Open the artery');
    }
    /* share of a curve's length up to hour h (the chart is stretched, so measured once) */
    const CL = [0, 1, 2].map(q => { const a = [0]; for (let h = .5; h <= 24.01; h += .5) a.push(a[a.length - 1] + Math.hypot(cx(h) - cx(h - .5), cy(core(h, q)) - cy(core(h - .5, q)))); return a; }); function curveLen(q, h) { const a = CL[q], k = clamp(h / .5, 0, 48), i = Math.min(47, Math.floor(k)); return lerp(a[i], a[i + 1], k - i) / a[48]; }
    x.loop(t => { Object.keys(V).forEach(k => { const e = V[k], s = e.v, p = x.p; if (!p || e.b.__a && e.b.__a.opacity === '0') return; const back = s.rev || s.coll ? 1 : 0, closed = p.block * (1 - p.open) > .5, sp = s.off || s.coll ? (closed ? (s.coll ? 26 : 20) : 60) : 62; const dir = s.coll ? 1 : s.off && closed ? -1 : 1; void back; e.b.style.strokeDashoffset = String(r1(-dir * sp * t % 1000)); }); });
    F.foot(x, 9);
    const base = { flow: 1, block: 0, clot: 0, hypo: 0, coll: 0, dead: 0, hrs: 0, q: 1, open: 0, him: 0, ask: 0, gs: 0, note: 1, c0: 0, c1: 0, c2: 0, lab0: 1, lab1: 0, lab2: 0, lab3: 0, num: 0, panA: 1, panB: 0, fD: 50, fC: 50 };
    F.stepper(x, { draw, caps: CAP, states: [base,
      { block: 1, clot: 1, hypo: 1, lab0: 0, lab1: 1, fD: 6, fC: 9, ms: 1400, w: { clot: [0, .3], block: [.2, .5], hypo: [.4, .9], fD: [.4, 1], fC: [.4, 1], lab1: [.2, .5] } },
      { coll: 1, lab1: 0, lab2: 1, fC: 18, ms: 1500, w: { coll: [0, .5], lab2: [.2, .6], fC: [.4, 1] } },
      { lab2: 0, lab3: 1, dead: 1, hrs: 2.4, ms: 1500, w: { hrs: [.2, 1], lab2: [0, .2], lab3: [.4, .8] } },
      { lab3: 0, dead: 0, hrs: 0, ask: 1, gs: 1, panA: 0, panB: 1, ms: 700 },
      { ask: 0, dead: 1, q: 0, c0: 1, hrs: HIM, lab3: 1, num: 1, ms: 2600, e: 'lin', w: { q: [0, .001], c0: [0, .001], dead: [0, .02], num: [0, .001], lab3: [0, .12], hrs: [.04, 1] } },
      { q: 1, c1: 1, ms: 1000 }, { q: 2, c2: 1, ms: 1000 },
      { him: 1, gs: 0, ms: 700 }, { open: 1, hrs: OPEN, him: 0, ms: 1500 }] });
    x.gone = () => { if (own) own.stop(); };
  });
})();

/* ================================================================ hundred: one hundred people like him, three months later
   Each figure is one person in a hundred; posture and place show the modified Rankin scale. The same hundred are sorted without and with thrombectomy.
   Counts: DAWN and DEFUSE 3, day 90, rounded to whole people so that independence and deaths match the published percentages. */
(function () {
  'use strict';
  const F = window.StrokeFig; if (!F || F.kinds['stroke-hundred']) return;
  const { C, S, H, mix, r1, lerp, clamp } = F, W = 1456, HH = 512;
  /* mRS 0-1, 2, 3, 4, 5, 6 */
  const DATA = { dawn: { name: 'DAWN', n: '206 people, 6 to 24 hours', c: [9, 4, 16, 35, 18, 18], t: [32, 17, 13, 13, 6, 19], nnt: '2.8', sich: [3, 6] }, d3: { name: 'DEFUSE 3', n: '182 people, 6 to 16 hours', c: [12, 5, 15, 27, 15, 26], t: [26, 19, 15, 18, 8, 14], nnt: '3.6', sich: [4, 7] } };
  const COL = [{ x: 40, w: 7, t: ['No disability', 'usual life'] }, { x: 330, w: 4, t: ['Slight', 'manages alone'] }, { x: 520, w: 4, t: ['Moderate', 'needs some help'] }, { x: 710, w: 7, t: ['Cannot walk', 'without help'] }, { x: 1000, w: 2, bed: 1, t: ['Bedridden', 'constant care'] }, { x: 1200, w: 6, t: ['Dead', ''] }], DX = 35, DY = 59, Y0 = 186;
  const CAP = [
    'One hundred people like him: a large artery of the brain is blocked, they were last seen well 6 to 24 hours ago, and the scan shows tissue that can be saved.',
    '<b>Predict:</b> with medicines alone, how many of the hundred will live independently three months later?',
    '<b>Medicines alone: 13 of 100.</b> Another 53 cannot walk without help, and 18 are dead. This is what “out of the window” means if nothing is done.',
    '<b>Thrombectomy: 49 of 100.</b> The blue ones are the 36 more who live without help from others.',
    'For every <b>3 people treated</b>, one more lives independently. The price: brain bleeding with symptoms in 6 of 100 instead of 3. Deaths did not change: 19 and 18.',
    '<b>DEFUSE 3</b> chose people by the perfusion map. Its typical patient had 9 mL of core and 115 mL at risk; he has 14 and 118. <b>17 against 45</b> live independently, and fewer died: 14 instead of 26.',
    '<b>Ernesto on day 90:</b> modified Rankin 1. He walks the dog, reads slowly, and loses words when he is tired.'
  ];
  const slot = (cat, i, n) => { const c = COL[cat]; if (c.bed) { const r = i % 9; return [c.x + 32 + Math.floor(i / 9) * 72, Y0 + 26 + r * 32.4]; } const rows = 5, col = Math.floor(i / rows), r = i % rows; void n; return [c.x + 16 + col * DX, Y0 + 52 + r * DY]; };
  const sortOut = L => { const o = []; L.forEach((n, cat) => { for (let i = 0; i < n; i++) o.push([cat, i, n]); }); return o; }, block = i => [W / 2 - 9.5 * 70 + (i % 20) * 70, 82 + Math.floor(i / 20) * 98], BS = 1.62;
  F.define('hundred', (x, o) => {
    const svg = F.stage(x, W, HH, 'One hundred small figures of people, sorted by how they live three months after the stroke.'), defs = S('defs', null, svg), id = x.uid('p');
    const st = (d, w) => '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>', hd = (a, b, r) => '<circle cx="' + a + '" cy="' + b + '" r="' + (r || 4.9) + '" fill="currentColor"/>', body = 'M-6.6 -33.4C-6.6 -35.2 -4.8 -35.6 -3 -35.6H3C4.8 -35.6 6.6 -35.2 6.6 -33.4L7.6 -19.4C7.7 -17.4 5.2 -17.2 5 -19.2L4.3 -28.6L4.5 -1.8C4.5 .6 .9 .6 .8 -1.8L.2 -16.6H-.2L-.8 -1.8C-.9 .6 -4.5 .6 -4.5 -1.8L-4.3 -28.6L-5 -19.2C-5.2 -17.2 -7.7 -17.4 -7.6 -19.4Z';
    const HERO = 25, POSE = {
      walk: hd(1.6, -41) + st('M.6 -33L-.6 -19', 7.4) + st('M-.4 -18.5L4.8 -10.2L7.4 -1.2H10', 3.7) + st('M-.8 -18.5L-2.6 -9.6L-8.4 -2.4L-6.4 -.6', 3.7) + st('M1 -32.4L-4.4 -26.4L-5.6 -20.4', 2.9) + st('M1.6 -32.4L6.2 -26.6L10.4 -24', 2.9),
      stand: hd(0, -41.4) + '<path d="' + body + '" fill="currentColor"/>',
      cane: hd(4.4, -39.4) + st('M1.8 -32L-1 -18.6', 7.2) + st('M-.8 -18L1.4 -9.4L.6 -1.4H3', 3.6) + st('M-1.4 -18L-4.2 -9.4L-6 -1.4H-3.8', 3.6) + st('M2.4 -31L6.4 -24.8L10 -21.6', 2.8) + st('M10 -21.8L11.8 -.8', 1.7),
      chair: hd(-2.6, -38.4) + st('M-3.4 -31L-3.6 -18.4', 7) + st('M-2.8 -16.6H6.8L8.8 -5.4H11.4', 3.7) + st('M-2.6 -29.6L1.8 -23L6.4 -21.4', 2.7) + st('M-9.6 -29.4V-13.4', 1.7) + '<circle cx="-3" cy="-8.4" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9.4" cy="-2.2" r="2.1" fill="currentColor"/>',
      bed: hd(-22, -10.6, 4.7) + st('M-15 -8.6C-4 -13.4 10 -11.4 25 -7.4', 6.4) + st('M-30 -2.6H30', 2) + st('M-30 -14V2.4M30 -8V2.4', 1.7),
      gone: '<circle cx="0" cy="-41.4" r="4.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="' + body + '" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>'
    }, POSEOF = ['walk', 'stand', 'cane', 'chair', 'bed', 'gone'];
    Object.keys(POSE).forEach(k => { const g = S('g', { id: id + k }, defs); g.innerHTML = POSE[k]; });
    /* headings */
    const head = S('g', null, svg), num = COL.map((c, i) => { const cx = c.x + (c.bed ? 0 : 0); S('path', { d: 'M' + cx + ' ' + (Y0 - 4) + 'H' + (cx + (c.bed ? 134 : c.w * DX - 4)), stroke: C.navy, 'stroke-width': 3 }, head); F.text(head, cx, Y0 - 40, c.t[0], { bold: true, size: 22 }); F.text(head, cx, Y0 - 14, c.t[1], { size: 20, fill: C.muted }); return F.text(head, cx, HH - 6, '', { size: 30, bold: true, num: true, fill: i < 2 ? C.navy : C.ink }); });
    S('path', { d: 'M40 ' + (Y0 - 70) + 'v-10H466v10', fill: 'none', stroke: C.slate, 'stroke-width': 1.5 }, head); const ind = F.text(head, 40, 88, '', { bold: true }), big = S('text', { x: 40, y: 62, 'font-size': 60, 'font-weight': 700, 'font-family': 'Georgia,serif', fill: C.navy, class: 'sf-num' }, head); F.say(ind, '');
    const bigT = F.text(head, 128, 40, '', { bold: true }), bigS = F.text(head, 128, 66, '', { size: 20, fill: C.muted }), extra = F.text(head, 1416, 40, '', { bold: true, anchor: 'end' }), extraS = F.text(head, 1416, 66, '', { size: 20, fill: C.muted, anchor: 'end' });
    /* the hundred */
    const gp = S('g', null, svg), P = []; for (let i = 0; i < 100; i++) { const g = S('g', null, gp), u = S('use', { href: '#' + id + 'stand' }, g), b = block(i); P.push({ g, u, x: b[0], y: b[1], s: BS, pose: 'stand', c: C.g3 }); }
    const dog = S('g', { fill: C.blue, stroke: C.blue, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); S('path', { d: 'M22 -12.6L34 -12.2L36 -3M34 -12L32.6 -3M24 -12L24.6 -3M23 -11.6L21 -3', fill: 'none', 'stroke-width': 2.3 }, dog); S('path', { d: 'M22 -13.4H34', 'stroke-width': 5.4, fill: 'none' }, dog); S('path', { d: 'M35.6 -14.6L39.4 -18.4L44 -17', 'stroke-width': 4, fill: 'none' }, dog); S('path', { d: 'M21 -14.6L17.6 -19.4', 'stroke-width': 1.9, fill: 'none' }, dog); S('path', { d: 'M10.6 -23.8L36 -17.4', 'stroke-width': 1.1, fill: 'none' }, dog);
    const him = S('g', null, svg); F.text(him, 790, 66, 'Ernesto, day 90', { bold: true }); F.text(him, 790, 94, 'modified Rankin 1', { size: 20, fill: C.muted });
    const nn = S('g', null, svg), nf = [0, 1, 2, 3].map(i => S('use', { href: '#' + id + (i ? 'stand' : 'walk'), transform: 'translate(' + (600 + i * 38) + ' 104) scale(1.5)', color: i ? C.g3 : C.blue }, nn)), nt = F.text(nn, 0, 66, '', { bold: true }), ns = F.text(nn, 0, 94, '', { size: 20, fill: C.muted });
    const put = (q, i) => { const h = i === HERO ? hero : 0; F.at(q.g, 'transform', 'translate(' + r1(lerp(q.x, 660, h)) + ' ' + r1(lerp(q.y, 108, h)) + ') scale(' + r1(lerp(q.s, 2.1, h) * 100) / 100 + ')'); F.at(q.u, 'href', '#' + id + q.pose); F.at(q.g, 'color', q.c); };
    /* scenes: [trial, treated] or null for the block */
    let scene = null, tw = null, hero = 0; const key = s => s ? s.join() : 'block'; let guess = 40;
    const target = s => { if (!s) return P.map((q, i) => ({ x: block(i)[0], y: block(i)[1], s: BS, pose: 'stand', c: C.g3 })); const D = DATA[s[0]], L = sortOut(s[1] ? D.t : D.c), base = D.c[0] + D.c[1]; return L.map((l, i) => { const p = slot(l[0], l[1], l[2]), ok = l[0] < 2; return { x: p[0], y: p[1], s: 1, pose: POSEOF[l[0]], c: ok ? (s[1] && i >= base ? C.blue : C.navy) : l[0] === 5 ? C.g3 : l[0] === 2 ? C.slate : mix(C.g3, C.slate, .25) }; }); };
    function place(s, ms) {
      const T = target(s); scene = s; if (tw) tw.stop(); const from = P.map(q => [q.x, q.y, q.s]); const N = P.length, st2 = .28; paintNumbers(0);
      const step = k => { P.forEach((q, i) => { const t = clamp((k - st2 * i / N) / (1 - st2), 0, 1), e = F.ease.io(t); q.x = lerp(from[i][0], T[i].x, e); q.y = lerp(from[i][1], T[i].y, e); q.s = lerp(from[i][2], T[i].s, e); if (t > .5 || k >= 1) { q.pose = T[i].pose; q.c = T[i].c; } put(q, i); }); paintNumbers(k); };
      if (!ms) step(1); else tw = x.tween(ms, step, F.ease.lin, () => { tw = null; });
      ui();
    }
    function paintNumbers(k) {
      if (!scene) { num.forEach(t => F.say(t, '')); [big, bigT, bigS, extra, extraS].forEach(t => F.say(t, '')); return; } if (k < .55) return; const D = DATA[scene[0]], L = scene[1] ? D.t : D.c; L.forEach((n, i) => F.say(num[i], String(n))); F.say(big, String(L[0] + L[1])); F.say(bigT, 'of 100 live independently'); F.say(bigS, scene[1] ? 'with thrombectomy' : 'with medicines alone' + (asked ? '   (your guess: ' + guess + ')' : '')); F.say(extra, D.name); F.say(extraS, D.n);
    }
    let asked = false;
    /* controls */
    const ctl = H('div', 'sf-line', x.root); ctl.style.cssText = 'min-height:2.1em;gap:1.6em;margin-top:.1em'; const g1 = F.seg(x, ctl, '', [[0, 'Medicines alone'], [1, 'Thrombectomy']], v => { go([scene ? scene[0] : 'dawn', v]); }), g2 = F.seg(x, ctl, '', [['dawn', 'DAWN'], ['d3', 'DEFUSE 3']], v => { go([v, scene ? scene[1] : 0]); }), rg = F.range(x, ctl, 'My guess', 0, 100, 1, v => v + ' of 100', v => { guess = v; asked = true; }), sh = F.button(x, ctl, 'Show', () => { go(['dawn', 0]); }, 'go'); rg.show(guess); rg.line.style.flex = '0 1 30em';
    const go = s => { x.go({ head: 1, him: 0, ask: 0, nnt: s[1] }, 900); place(s, 1500); }; const vis = (e, v) => { e.style.display = v ? '' : 'none'; };
    function ui() { const a = x.p && x.p.ask > .5 && !scene; vis(rg.line, a); vis(sh, a); vis(g1.line, !!scene); vis(g2.line, !!scene); if (scene) { g1.show(scene[1]); g2.show(scene[0]); } }
    const SC = [null, null, ['dawn', 0], ['dawn', 1], ['dawn', 1], ['d3', 1], ['d3', 1]];
    function draw(p) {
      F.op(head, p.head); F.op(him, clamp(p.him * 3 - 2, 0, 1)); F.op(dog, clamp(p.him * 3 - 2, 0, 1)); hero = p.him; put(P[HERO], HERO); F.at(dog, 'transform', 'translate(660 108) scale(2.1)');
      const d3 = scene && scene[0] === 'd3', k3 = d3 ? 4 : 3; F.op(nn, p.nnt * (scene && scene[1] ? 1 : 0)); nf.forEach((u, i) => F.op(u, i < k3 ? 1 : 0)); [nt, ns].forEach(t => F.at(t, 'x', 600 + k3 * 38 - 6)); F.say(nt, 'one more for every ' + k3 + ' treated'); F.say(ns, 'number needed to treat ' + (d3 ? '3.6' : '2.8'));
      P.forEach((q, i) => { const o_ = i === HERO ? 1 : 1 - p.him * .55; F.at(q.g, 'opacity', r1(o_ * 10) / 10); }); ui();
    }
        F.foot(x, 6);
    F.stepper(x, { draw, caps: CAP, enter: (n, was) => { const s = SC[n]; if (key(s) !== key(scene) || was < 0) place(s, was < 0 ? 0 : 1700); else if (scene) paintNumbers(1); draw(x.p); }, states: [{ head: 0, him: 0, ask: 0, nnt: 0 }, { ask: 1, ms: 300 }, { head: 1, ask: 0, ms: 1500, w: { head: [.5, 1] } }, { ms: 300 }, { nnt: 1, ms: 600 }, { ms: 300 }, { him: 1, nnt: 0, ms: 1300, w: { nnt: [0, .25] } }] });
  });
})();

/* ================================================================ anticoag: which day to start
   A day line that the room can drag. Lanes: the old rule of thumb, ELAN (by size of the infarct), TIMING, OPTIMAS; then 1,000 people started early and 1,000 started late (CATALYST). */
(function () {
  'use strict';
  const F = window.StrokeFig; if (!F || !F.cor || F.kinds['stroke-anticoag']) return;
  const { C, S, H, mix, r1, lerp, clamp } = F, W = 1456, HH = 540, X0 = 394, DW = 47, X = d => X0 + d * DW, LY = { rule: 150, elan: 236, timing: 322, opt: 408 }, BH = 34;
  const SIZE = { minor: { f: .025, rule: 3, e: [0, 2], l: [3, 4], r: '2.7 / 3.0', ci: [-.33, -2.78, 2.12] }, moderate: { f: 18 / 118, rule: 6, e: [0, 2], l: [6, 7], r: '2.8 / 3.6', ci: [-.74, -3.23, 1.76] }, major: { f: .72, rule: 12, e: [6, 7], l: [12, 14], r: '3.7 / 7.0', ci: [-3.36, -7.49, .81] } };
  const CAP = [
    'Day 1. The monitor has shown atrial fibrillation, and the MRI an infarct of 18 mL without blood. He needs an anticoagulant. <b>Too early</b> and the infarct may bleed. <b>Too late</b> and the heart may throw the next clot.',
    '<b>Predict:</b> on which day do you give the first tablet? Drag it along the line.',
    'For years the rule of thumb was <b>1, 3, 6, 12</b>: transient attack (TIA), minor, moderate, major infarct. It was expert opinion. No trial stood behind it.',
    '<b>ELAN</b> tested the size of the infarct on the scan. With a moderate one like his: within 48 hours, or on day 6 or 7. In all 2,013 people together, events at 30 days: 2.9% early, 4.1% late.',
    '<b>TIMING</b> and <b>OPTIMAS</b> compared the first 4 days with later. Early was not worse in either trial.',
    '<b>All trials together, 5,441 people.</b> In the first month 17 of 1,000 who start within 4 days have another ischemic stroke, against 26 of 1,000 who start later. Brain bleeding: 4 and 4.',
    '<b>Ernesto: day 2, 09:00.</b> Apixaban 5 mg twice a day, 58 hours after he was last well: past the 48 hours of ELAN, inside the 4 days of the other two. Aspirin stops the same morning.'
  ];
  F.define('anticoag', (x, o) => {
    const svg = F.stage(x, W, HH, 'A line of days from 0 to 14 with the start windows of three trials and an old rule of thumb.');
    /* three brains, three infarcts */
    const D = F.cor, raw = atob(D.D.b), G = new Float32Array(raw.length); for (let i = 0; i < G.length; i++) G[i] = raw.charCodeAt(i) / 255 * 1.5;
    const K = 1.06, B = { minor: 128, moderate: 262, major: 396 }, gB = S('g', null, svg), defs = S('defs', null, svg), bt = {}; F.text(gB, 0, 24, 'Infarct on the scan', { bold: true });
    Object.keys(SIZE).forEach(k => { const g = S('g', { class: 'sf-hit', role: 'button', 'aria-label': k + ' infarct' }, gB), cx = 66, cy = B[k] + 44, PX = p => [cx + p[0] * K, cy + p[1] * K + 6], ring = q => F.unpack(D[q]).map(r => F.poly(r.map(PX), true)).join(''), c = x.uid('b'); S('path', { d: ring('hl'), 'clip-rule': 'evenodd' }, S('clipPath', { id: c }, defs));
      S('rect', { x: 0, y: B[k] - 78, width: 210, height: 130, fill: '#fff', 'fill-opacity': 0 }, g); ['hr', 'hl'].forEach(q => S('path', { d: ring(q), fill: '#D6DDE4', 'fill-rule': 'evenodd' }, g)); ['wr', 'wl'].forEach(q => S('path', { d: ring(q), fill: '#F4F6F8', 'fill-rule': 'evenodd' }, g));
      const lv = D.D.lv, t = SIZE[k].f * (lv.length - 1), i0 = Math.floor(t); S('path', { d: F.iso(G, D.D.nx, D.D.ny, lerp(lv[i0], lv[i0 + 1], t - i0)).map(r => F.spline(r.filter((_, i) => i % 2 === 0).map(q => PX([D.D.u0 + q[0], D.D.v0 + q[1]])), true)).join(''), fill: C.crim, 'clip-path': 'url(#' + c + ')' }, g); ['hr', 'hl'].forEach(q => S('path', { d: ring(q), fill: 'none', stroke: C.slate, 'stroke-width': 1.5, 'fill-rule': 'evenodd' }, g));
      const tx = F.text(g, 138, B[k] - 16, k, { size: 22, bold: true }); const s2 = k === 'moderate' ? F.text(g, 138, B[k] + 18, 'his: 18 mL', { size: 20, fill: C.muted }) : null; void s2; const ul = S('path', { d: 'M138 ' + (B[k] - 6) + 'h' + (k.length * 11.5), stroke: C.navy, 'stroke-width': 3 }, g); x.on(g, 'click', () => { size = k; draw(x.p); }); bt[k] = { g, tx, ul }; });
    let size = 'moderate', guess = 5;
    /* the day line */
    const gL = S('g', null, svg), ax = S('g', null, gL); F.text(ax, X(0), 24, 'Days since the stroke', { bold: true }); S('path', { d: 'M' + X(0) + ' 74H' + X(14), stroke: C.navy, 'stroke-width': 3 }, ax); for (let d = 0; d <= 14; d++) { S('path', { d: 'M' + X(d) + ' 74v8', stroke: C.navy, 'stroke-width': 1.5 }, ax); F.text(ax, X(d), 104, String(d), { size: 20, anchor: 'mid', num: true }); }
    const hz = S('g', null, gL); F.label(hz, X(1), 128, X(1), 250, ['Too early:', 'the infarct bleeds'], { anchor: 'mid', dy: 24, size: 24 }); F.label(hz, X(12.4), 128, X(12.4), 250, ['Too late:', 'the next clot'], { anchor: 'mid', dy: 24, size: 24 });
    const lane = (y, t, s) => { const g = S('g', null, gL); F.text(g, X(0) - 20, y + 15, t, { bold: true, anchor: 'end', size: 22 }); F.text(g, X(0) - 20, y + 40, s, { size: 20, fill: C.muted, anchor: 'end' }); S('path', { d: 'M' + X(0) + ' ' + (y + BH + 14) + 'H' + X(14), stroke: C.hair, 'stroke-width': 1.5 }, g); return g; }, band = (g, y, c, t, tc) => { const r = S('rect', { y, height: BH, fill: c }, g), q = F.text(g, 0, y + 24, t, { size: 20, anchor: 'mid', fill: tc, bold: true }); return { set(a, b) { F.at(r, 'x', r1(X(a))); F.at(r, 'width', r1(X(b) - X(a))); F.at(q, 'x', r1((X(a) + X(b)) / 2)); } }; };
    const LN = { rule: lane(LY.rule, 'Rule of thumb', 'opinion'), elan: lane(LY.elan, 'ELAN', '2,013 people'), timing: lane(LY.timing, 'TIMING', '888 people'), opt: lane(LY.opt, 'OPTIMAS', '3,621 people') };
    const rd = [[1, 'TIA'], [3, 'minor'], [6, 'moderate'], [12, 'major']].map(q => { const g = S('g', null, LN.rule), c = S('circle', { cx: X(q[0]), cy: LY.rule + 8, r: 9, fill: C.white, stroke: C.slate, 'stroke-width': 2 }, g); F.text(g, X(q[0]), LY.rule + 41, q[1], { size: 20, anchor: 'mid', fill: C.muted }); return { c, k: q[1] }; });
    const eE = band(LN.elan, LY.elan, C.blue, 'early', C.white), eL = band(LN.elan, LY.elan, C.g2, 'late', C.ink); band(LN.timing, LY.timing, C.blue, 'early', C.white).set(0, 4); band(LN.timing, LY.timing, C.g2, 'late', C.ink).set(5, 10); band(LN.opt, LY.opt, C.blue, 'early', C.white).set(0, 4); band(LN.opt, LY.opt, C.g2, 'late', C.ink).set(7, 14);
    /* results at the right */
    const RX = 1104, fx = v => 1326 + v * 13, gR = S('g', null, gL); F.text(gR, RX, 50, ['Events, %', 'early / late'], { size: 20, head: true, sub: C.muted }); F.text(gR, 1240, 50, ['Difference, points', '95% CI'], { size: 20, head: true, sub: C.muted }); S('path', { d: 'M' + fx(0) + ' ' + (LY.elan - 12) + 'V' + (LY.opt + BH + 22), stroke: C.slate, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, gR);
    F.text(gR, fx(0) - 10, LY.opt + BH + 44, 'early better', { size: 20, anchor: 'end', fill: C.muted }); F.text(gR, fx(0) + 10, LY.opt + BH + 44, 'late', { size: 20, fill: C.muted });
    const res = (g, y, s) => { const t = F.text(g, RX, y + 24, '', { size: 24, bold: true, num: true }), u = F.text(g, RX, y + 46, s, { size: 20, fill: C.muted }), l = S('path', { stroke: C.navy, 'stroke-width': 3 }, g), d = S('rect', { width: 13, height: 13, fill: C.navy }, g); void u; return (txt, ci) => { F.say(t, txt); F.at(l, 'd', 'M' + r1(fx(ci[1])) + ' ' + (y + 16) + 'H' + r1(fx(ci[2]))); F.at(d, 'x', r1(fx(ci[0]) - 6.5)); F.at(d, 'y', y + 9.5); }; };
    const rE = res(LN.elan, LY.elan, '30 days, this size'); res(LN.timing, LY.timing, '90 days')('6.9 / 8.7', [-1.79, -5.31, 1.74]); res(LN.opt, LY.opt, '90 days')('3.3 / 3.3', [0, -1.1, 1.2]);
    /* the tablet */
    const tab = S('g', { class: 'sf-hit' }, gL), line = S('path', { d: 'M0 86V458', stroke: C.ink, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }, tab); S('circle', { cy: 74, r: 24, fill: '#fff', 'fill-opacity': 0 }, tab); S('rect', { x: -19, y: 62, width: 38, height: 24, rx: 12, fill: C.white, stroke: C.navy, 'stroke-width': 2.4 }, tab); S('path', { d: 'M0 64V84', stroke: C.navy, 'stroke-width': 1.6 }, tab); const tt = F.text(tab, 0, 50, '', { size: 22, bold: true, anchor: 'mid' });
    const say = S('g', null, gL), sayT = F.text(say, X(0), 516, '', { size: 22 });
    let drag = false; const at = ev => { const r = svg.getBoundingClientRect(); return clamp(((ev.clientX - r.left) / r.width * W - X0) / DW, 0, 14); };
    x.on(svg, 'pointerdown', ev => { const r = svg.getBoundingClientRect(), y = (ev.clientY - r.top) / r.height * HH, d = ((ev.clientX - r.left) / r.width * W - X0) / DW; if (x.p.tab > .5 && x.p.dots < .5 && y > 34 && y < 112 && d > -.6 && d < 14.6) { drag = true; svg.setPointerCapture(ev.pointerId); guess = Math.round(at(ev) * 2) / 2; x.p.him = 0; x.go({ him: 0 }, 0); } }); x.on(svg, 'pointermove', ev => { if (drag) { guess = Math.round(at(ev) * 2) / 2; draw(x.p); } }); const up = () => { drag = false; }; x.on(svg, 'pointerup', up); x.on(svg, 'pointercancel', up);
    /* 1,000 and 1,000 */
    const gD = S('g', null, svg), dots = (x0, t, s, a, b) => { const g = S('g', null, gD), rnd = F.rng(x0), ix = Array.from({ length: 1000 }, (_, i) => i); for (let i = 999; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } const hit = new Map(); ix.slice(0, a).forEach(i => hit.set(i, 1)); ix.slice(a, a + b).forEach(i => hit.set(i, 2)); let d = '', e = '', f = ''; for (let i = 0; i < 1000; i++) { const px = x0 + (i % 50) * 10.6, py = 128 + Math.floor(i / 50) * 15, m = hit.get(i), R = m ? 5.4 : 3, c = 'M' + r1(px - R) + ' ' + py + 'a' + R + ' ' + R + ' 0 1 0 ' + 2 * R + ' 0a' + R + ' ' + R + ' 0 1 0 ' + -2 * R + ' 0'; if (m === 1) e += c; else if (m === 2) f += c; else d += c; }
      F.text(g, x0 - 3, 50, t, { bold: true }); F.text(g, x0 - 3, 80, s, { size: 20, fill: C.muted }); S('path', { d, fill: C.g2 }, g); S('path', { d: e, fill: C.blue }, g); S('path', { d: f, fill: C.crim }, g); const n1 = S('text', { x: x0 - 3, y: 484, 'font-size': 48, 'font-weight': 700, 'font-family': 'Georgia,serif', fill: C.blue, class: 'sf-num' }, g, String(a)); void n1; F.text(g, x0 + 58, 464, ['new ischemic', 'strokes'], { size: 22, lh: 25 }); S('text', { x: x0 + 260, y: 484, 'font-size': 48, 'font-weight': 700, 'font-family': 'Georgia,serif', fill: C.crimD, class: 'sf-num' }, g, String(b)); F.text(g, x0 + 296, 464, ['brain bleeds', 'with symptoms'], { size: 22, lh: 25 }); };
    dots(290, '1,000 people, started within 4 days', 'first 30 days', 17, 4); dots(910, '1,000 people, started on day 5 or later', 'first 30 days', 26, 4);
    function draw(p) {
      const z = SIZE[size]; Object.keys(bt).forEach(k => { const on = k === size; F.op(bt[k].ul, on ? 1 : 0); F.at(bt[k].g, 'opacity', on ? 1 : .5); F.at(bt[k].tx, 'fill', on ? C.navy : C.ink); });
      F.op(gL, 1 - p.dots); F.op(gD, p.dots); F.op(hz, p.hz); ['rule', 'elan', 'timing', 'opt'].forEach(k => F.op(LN[k], p[k])); F.op(gR, Math.max(p.elan, p.timing)); eE.set(z.e[0], z.e[1]); eL.set(z.l[0], z.l[1]); rE(z.r, z.ci);
      rd.forEach(q => { const on = q.k === size; F.at(q.c, 'fill', on ? C.navy : C.white); F.at(q.c, 'stroke', on ? C.navy : C.slate); });
      const d = lerp(guess, 58 / 24, p.him); F.op(tab, p.tab); F.at(tab, 'transform', 'translate(' + r1(X(d)) + ' 0)'); F.say(tt, p.him > .98 ? 'day 2, 09:00' : 'day ' + (Math.round(d * 2) / 2)); F.at(line, 'd', 'M0 86V' + (p.opt > .5 ? 458 : p.elan > .5 ? 286 : p.rule > .5 ? 200 : 118));
      const w = (e, l) => d <= e[1] && d >= e[0] ? 'early' : d >= l[0] && d <= l[1] ? 'late' : 'neither arm'; F.say(sayT, p.say > .5 && p.opt > .5 ? (p.him > .98 ? 'His day: ' : 'Your day: ') + ['ELAN ' + w(z.e, z.l), 'TIMING ' + w([0, 4], [5, 10]), 'OPTIMAS ' + w([0, 4], [7, 14])].join(', ') + '.' : ''); F.op(say, p.say);
      svg.style.cursor = 'default';
    }
    F.foot(x, 6);
    F.stepper(x, { draw, caps: CAP, enter: n => { if (n === 0) { guess = 5; size = 'moderate'; draw(x.p); } }, states: [{ hz: 1, rule: 0, elan: 0, timing: 0, opt: 0, dots: 0, tab: 0, him: 0, say: 0 }, { tab: 1, ms: 500 }, { hz: 0, rule: 1, ms: 700 }, { elan: 1, ms: 700 }, { timing: 1, opt: 1, say: 1, ms: 800, w: { opt: [.3, 1] } }, { dots: 1, ms: 700 }, { dots: 0, him: 1, ms: 1200, w: { dots: [0, .4], him: [.35, 1] } }] });
  });
})();

/* ================================================================ saved: what was short of blood, and what was lost the next morning
   Two axial slices of his own scans, twice and in register: plain CT with the perfusion result of 07:31, and the diffusion MRI of Day 1.
   Pictures img/fig_saved_*.webp are written by work/stroke/teach/saved.py. A line wipes from one day to the next; it can be dragged. */
(function () {
  'use strict';
  const F = window.StrokeFig; if (!F || F.kinds['stroke-saved']) return;
  const { C, S, r1, clamp } = F, W = 1456, HH = 519, PW = 440, GAP = 12, BX = 968, BW = 472, K = BW / 118;
  const CAP = [
    'Two slices of his head at 07:31. <b>Crimson:</b> counted as lost. <b>Blue:</b> the blood came late and the cells were silent. Together 118 mL were short of blood.',
    'The artery was opened at 08:41. <b>Predict:</b> how much of the 118 mL is lost the next morning?',
    'The same slices on the MRI of Day 1, where a fresh infarct is white: <b>18 mL</b>. The blue line is the border of the late area of the day before. Drag the white line to compare.',
    'Inside the blue line the cortex for speech, face and hand has its blood back: <b>100 mL are working again</b>. His stroke scale went from 17 to 4.'
  ];
  F.define('saved', (x, o) => {
    const svg = F.stage(x, W, HH, 'Two slices of the patient’s brain on two days: the area short of blood at 07:31, and the MRI of the next morning'), url = f => (window.CONSULT && window.CONSULT.url ? window.CONSULT.url(f) : (o.base || '') + f), defs = S('defs', null, svg), id = x.uid('w');
    const wt = (px, y, s, a) => { const t = F.text(svg, px, y, s, { size: 22, bold: true, fill: '#fff', anchor: a }); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke', '#000'); t.setAttribute('stroke-width', 3); return t; };
    const pan = [0, 1].map(i => { const px = i * (PW + GAP), im = n => ({ href: url('img/fig_saved_' + n + (i + 1) + '.webp'), x: px, y: 0, width: PW, height: HH, preserveAspectRatio: 'none' }); S('rect', { x: px, y: 0, width: PW, height: HH, fill: '#000' }, svg); S('image', im('a'), svg);
      const c = S('rect', { x: px, y: 0, width: 0, height: HH }, S('clipPath', { id: id + i }, defs)), g = S('g', { 'clip-path': 'url(#' + id + i + ')' }, svg); S('image', im('b'), g); const bar = S('path', { d: 'M0 0V' + HH, stroke: '#fff', 'stroke-width': 3 }, svg);
      wt(px + 14, 34, i ? 'b' : 'a'); wt(px + 14, HH - 16, 'R'); wt(px + PW - 14, HH - 16, 'L', 'end'); return { px, c, bar, d0: wt(px + PW - 14, 34, '07:31', 'end'), d1: wt(px + PW - 14, 34, 'Day 1, 09:20', 'end') }; });
    /* volumes as bars on one scale: 118 mL = the whole width */
    const num = (g, y, s, c) => S('text', { x: BX + BW, y, 'font-size': 56, 'font-weight': 700, 'font-family': 'Georgia,serif', 'text-anchor': 'end', fill: c, class: 'sf-num' }, g, s), box = (g, a, b, y, c) => S('rect', { x: r1(BX + a * K), y, width: r1((b - a) * K), height: 40, fill: c }, g);
    const g0 = S('g', null, svg); F.text(g0, BX, 34, 'Day 0, 07:31', { bold: true }); F.text(g0, BX, 62, 'short of blood', { size: 22, fill: C.muted }); num(g0, 62, '118 mL', C.navy); box(g0, 14, 118, 84, C.sky); box(g0, 0, 14, 84, C.crim); F.text(g0, BX, 154, '14 lost', { size: 22, bold: true, fill: C.crimD }); F.text(g0, BX + BW, 154, '104 late, alive', { size: 22, bold: true, fill: C.blue, anchor: 'end' });
    const g1 = S('g', null, svg); F.text(g1, BX, 254, 'Day 1, 09:20', { bold: true }); S('rect', { x: BX, y: 304, width: BW, height: 40, fill: 'none', stroke: C.g3, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, g1);
    const gs = S('g', null, svg), mk = S('path', { d: 'M0 296V352', stroke: C.ink, 'stroke-width': 4 }, gs), mt = F.text(gs, 0, 380, '', { size: 22, bold: true });
    const gl = S('g', null, svg); F.text(gl, BX, 282, 'lost', { size: 22, fill: C.muted }); num(gl, 282, '18 mL', C.crimD); const lost = box(gl, 0, 18, 304, C.crim);
    const gw = S('g', null, svg), work = box(gw, 18, 118, 304, C.blue); F.text(gw, BX + BW, 376, '100 working again', { size: 22, bold: true, fill: C.blue, anchor: 'end' }); F.text(gw, BX, 376, '18 lost', { size: 22, bold: true, fill: C.crimD });
    const gn = S('g', null, svg); S('path', { d: 'M' + BX + ' 424H' + (BX + BW), stroke: C.hair, 'stroke-width': 1.5 }, gn); F.text(gn, BX, 474, 'Stroke scale', { bold: true }); F.text(gn, BX, 502, '07:14 and 08:45 the next day', { size: 20, fill: C.muted }); num(gn, 492, '17 → 4', C.navy);
    let guess = null; const row = F.H('div', 'sf-line', x.root); row.style.cssText = 'min-height:2.1em;margin-top:.1em'; const rg = F.range(x, row, 'My guess', 0, 118, 1, v => v + ' mL', v => { guess = v; draw(x.p); }); rg.show(59); rg.line.style.flex = '0 1 34em'; rg.line.style.marginLeft = 'auto';
    function draw(p) {
      if (!p) return; pan.forEach(q => { const u = q.px + p.wipe * PW; F.at(q.c, 'x', r1(u)); F.at(q.c, 'width', r1((1 - p.wipe) * PW)); F.at(q.bar, 'transform', 'translate(' + r1(u) + ' 0)'); F.op(q.bar, p.wipe > .004 && p.wipe < .996 ? 1 : 0); F.op(q.d0, p.wipe > .5 ? 1 : 0); F.op(q.d1, p.wipe > .5 ? 0 : 1); });
      F.op(g1, p.next); F.op(gl, p.lost); F.at(lost, 'width', r1(18 * K * p.lost)); F.op(gw, clamp(p.work * 3 - 1, 0, 1)); F.at(work, 'width', r1(100 * K * p.work)); F.op(gn, p.work); F.op(gs, guess == null || p.work > .3 ? 0 : p.next); if (guess != null) { const u = BX + guess * K; F.at(mk, 'transform', 'translate(' + r1(u) + ' 0)'); F.at(mt, 'x', r1(clamp(u, BX + 70, BX + BW - 70))); F.at(mt, 'text-anchor', 'middle'); F.say(mt, 'your guess: ' + guess); }
      rg.line.style.visibility = x.step === 1 ? 'visible' : 'hidden'; svg.style.cursor = x.step >= 2 ? 'ew-resize' : '';
    }
    let drag = null; const at = ev => { const b = svg.getBoundingClientRect(), u = (ev.clientX - b.left) / b.width * W, v = (ev.clientY - b.top) / b.height * HH; return [u, v]; };
    x.on(svg, 'pointerdown', ev => { if (x.step < 2) return; const [u] = at(ev), q = pan.find(k => u >= k.px - 8 && u <= k.px + PW + 8); if (!q) return; drag = q; ev.preventDefault(); ev.stopPropagation(); try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* no capture, no harm */ } x.go({ wipe: clamp((u - q.px) / PW, 0, 1) }, 250); });
    x.on(svg, 'pointermove', ev => { if (drag) x.go({ wipe: clamp((at(ev)[0] - drag.px) / PW, 0, 1) }, 0); }); ['pointerup', 'pointercancel'].forEach(n => x.on(svg, n, () => { drag = null; }));
    x.on(svg, 'click', ev => { if (x.step >= 2) ev.stopPropagation(); });
    F.foot(x, 3); F.stepper(x, { draw, caps: CAP, enter: () => draw(x.p), states: [{ wipe: 1, next: 0, lost: 0, work: 0 }, { next: 1, ms: 500 }, { wipe: 0, lost: 1, ms: 2200, w: { wipe: [0, .75], lost: [.6, 1] } }, { work: 1, ms: 1100 }] });
  });
})();

