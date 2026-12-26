/* widgets.js: the figures made for the case "cvst" (Sofia Marchetti). Kinds, options, steps, captions and sources: work/cvst/FIGURES.md.
   Built from work/cvst/fig/src by work/cvst/fig/build.sh: edit the sources, not this file.
   Contract: DESIGN.md section 8. Every picture of a head or body is the examiner's view: the patient's RIGHT is on the LEFT.
   Options every kind understands: "from", "to" (show only this part of the story), "step", "caption": false, "layout": "wide" | "narrow". */

/* ================================================================ core: drawing helpers, motion, and the frame every figure sits in */
(function () {
'use strict';
const G = typeof window !== 'undefined' ? window : globalThis;
if (G.CVST_FIG) return;
const NS = 'http://www.w3.org/2000/svg', KINDS = {};
/* house palette: C for attributes (follows the page's tokens), HX for mixing */
const HX = { crim: '#B81D24', crimD: '#961720', navy: '#0F2B4C', blue: '#0072B2', sky: '#4BA1D4', slate: '#3B5B7C', lav: '#AE7EB8', g1: '#DCE2E8', g2: '#B9C3CE', g3: '#8A99A8', ink: '#1A1A1A', muted: '#525C68', hair: '#C8C2B4', cream: '#F5F2EB', band: '#ECE8DD', white: '#FFFFFF' };
const TOK = { crim: 'crimson', crimD: 'crimson-d' }, C = {};
Object.keys(HX).forEach(k => { C[k] = k === 'white' ? '#fff' : 'var(--nv-' + (TOK[k] || k) + ',' + HX[k] + ')'; });
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, r1 = n => Math.round(n * 10) / 10, r2 = n => Math.round(n * 100) / 100;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const mix = (a, b, t) => { const x = hex(HX[a] || a), y = hex(HX[b] || b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], clamp(t, 0, 1))).toString(16).padStart(2, '0')).join(''); };
const still = () => !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches);
const EASE = { out: t => 1 - Math.pow(1 - t, 3.4), io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t };
const rng = seed => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
/* text with citations: the open case numbers them, a test page drops them */
const cite = s => { const c = G.CONSULT; return c && c.H ? c.H(s) : String(s).replace(/\s*\[@[^\]]+\]/g, ''); };

/* ---------- elements ---------- */
const S = (tag, at, up) => { const e = document.createElementNS(NS, tag); if (at) for (const k in at) { const v = at[k]; if (v == null) continue; if (k === 'text') e.textContent = v; else e.setAttribute(k, v); } if (up) up.appendChild(e); return e; };
const H = (tag, at, up) => { const e = document.createElement(tag); if (at) for (const k in at) { const v = at[k]; if (v == null) continue; if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v); } if (up) up.appendChild(e); return e; };
const set = (e, at) => { for (const k in at) e.setAttribute(k, at[k]); return e; };
/* words in a figure: lines may hold [text, class] pairs; the first line is the name, the rest explain it */
function text(up, x, y, lines, o) {
  o = o || {}; const g = S('g', { 'data-on': o.on, 'data-dim': o.dim, class: o.cls }, up), lh = o.lh || 26;
  (Array.isArray(lines) ? lines : [lines]).forEach((l, i) => { const t = Array.isArray(l) ? l : [l, i ? 'cvx-s' : 'cvx-t']; S('text', { x, y: r1(y + i * lh), 'text-anchor': o.a || 'start', class: t[1], style: t[2] ? 'fill:' + t[2] : null, text: t[0] }, g); });
  return g;
}
/* straight hairline from the art to its words */
const lead = (up, x1, y1, x2, y2, on, dim) => S('path', { d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), class: 'cvx-lead', 'data-on': on, 'data-dim': dim }, up);
const head = (x, y, a, L, w) => { L = L || 13; w = w || 5.6; const c = Math.cos(a), s = Math.sin(a), q = (u, v) => r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); return 'M' + q(0, 0) + 'L' + q(-L, w) + 'L' + q(-L * .72, 0) + 'L' + q(-L, -w) + 'Z'; };
/* smooth curve through points; [x, y, 1] is a corner */
function spline(p, closed, k) {
  const n = p.length; if (n < 2) return ''; k = (k == null ? 1 : k) / 6; const at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; let d = 'M' + r1(p[0][0]) + ' ' + r1(p[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), u = b[2] ? 0 : k, v = c[2] ? 0 : k; d += 'C' + r1(b[0] + (c[0] - a[0]) * u) + ' ' + r1(b[1] + (c[1] - a[1]) * u) + ' ' + r1(c[0] - (e[0] - b[0]) * v) + ' ' + r1(c[1] - (e[1] - b[1]) * v) + ' ' + r1(c[0]) + ' ' + r1(c[1]); }
  return d + (closed ? 'Z' : '');
}
function sample(p, closed, m) {
  const n = p.length, o = []; m = m || 12; const at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), u1 = b[2] ? 0 : 1 / 6, u2 = c[2] ? 0 : 1 / 6, x1 = b[0] + (c[0] - a[0]) * u1, y1 = b[1] + (c[1] - a[1]) * u1, x2 = c[0] - (e[0] - b[0]) * u2, y2 = c[1] - (e[1] - b[1]) * u2;
    for (let j = 0; j < m; j++) { const t = j / m, u = 1 - t, q = u * u * u, r = 3 * u * u * t, s = 3 * u * t * t, v = t * t * t; o.push([q * b[0] + r * x1 + s * x2 + v * c[0], q * b[1] + r * y1 + s * y2 + v * c[1]]); } }
  if (!closed) o.push([p[n - 1][0], p[n - 1][1]]); return o;
}
const poly = (p, closed) => 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + (closed ? 'Z' : '');
/* relative integer paths of the anatomy files -> points; soft() redraws them as smooth curves */
const parse = d => d.split('M').filter(Boolean).map(s => { const m = s.replace('z', '').split('l'), a = m[0].match(/-?\d+/g).map(Number), n = ((m[1] || '').match(/-?\d+/g) || []).map(Number), q = [[a[0], a[1]]]; for (let i = 0; i + 1 < n.length; i += 2) { const z = q[q.length - 1]; q.push([z[0] + n[i], z[1] + n[i + 1]]); } return q; });
const soft = d => parse(d).map(r => spline(r, true)).join('');
/* a polyline with arc length: position and direction at any distance */
class Track {
  constructor(p) { this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++) this.l.push(this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.len = this.l[p.length - 1]; }
  at(s) { const l = this.l, p = this.p; s = clamp(s, 0, this.len); let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (l[m] <= s) a = m; else b = m; } const t = (s - l[a]) / ((l[b] - l[a]) || 1); return [lerp(p[a][0], p[b][0], t), lerp(p[a][1], p[b][1], t), Math.atan2(p[b][1] - p[a][1], p[b][0] - p[a][0])]; }
  part(s0, s1) { const o = [this.at(s0).slice(0, 2)]; this.l.forEach((v, i) => { if (v > s0 && v < s1) o.push(this.p[i]); }); o.push(this.at(s1).slice(0, 2)); return o; }
}

/* ---------- motion: named numbers that glide to a target; a step is a pure list of targets ---------- */
function Motion(el, draw) {
  const v = {}, jobs = {}; let raf = 0, dead = false;
  function tick(now) { raf = 0; if (dead) return; if (!el.isConnected) { for (const k in jobs) { v[k] = jobs[k].b; delete jobs[k]; } return; } let busy = false; for (const k in jobs) { const j = jobs[k]; if (!j.t0) j.t0 = now; const t = (now - j.t0 - j.w) / j.ms; if (t >= 1) { v[k] = j.b; delete jobs[k]; } else { busy = true; if (t > 0) v[k] = j.a + (j.b - j.a) * j.e(t); } } draw(v); if (busy) raf = requestAnimationFrame(tick); }
  return {
    v,
    to(t, o) { o = o || {}; const hold = still() || o.now; for (const k in t) { const b = +t[k]; if (hold || v[k] == null) { v[k] = b; delete jobs[k]; continue; } if (Math.abs(v[k] - b) < 1e-6) { delete jobs[k]; continue; } if (jobs[k] && jobs[k].b === b) continue; const pick = (q, d) => q == null ? d : typeof q === 'object' ? (q[k] == null ? (q._ == null ? d : q._) : q[k]) : q; jobs[k] = { a: v[k], b, ms: Math.max(1, pick(o.ms, 800)), w: pick(o.wait, 0), e: EASE[o.ease || 'io'], t0: 0 }; } if (hold) draw(v); else if (!raf) raf = requestAnimationFrame(tick); },
    stop() { dead = true; if (raf) cancelAnimationFrame(raf); }
  };
}
/* a loop for real biology (flow, a beating vessel): runs only while the figure is on the page, on screen and wanted */
function Loop(el, fn) {
  let raf = 0, last = 0, on = false, dead = false, seen = true, io = null;
  if (G.IntersectionObserver) { io = new IntersectionObserver(n => { seen = n[n.length - 1].isIntersecting; if (seen) kick(); }); io.observe(el); }
  function tick(now) { raf = 0; if (dead || !on || !el.isConnected) { last = 0; return; } const dt = last ? Math.min(60, now - last) : 16; last = now; fn(dt / 1000, now / 1000); if (seen) raf = requestAnimationFrame(tick); else last = 0; }
  function kick() { if (!raf && on && !dead) raf = requestAnimationFrame(tick); }
  return { start() { if (still()) { on = false; fn(0, 0); return; } on = true; kick(); }, stop() { on = false; }, kill() { dead = true; if (raf) cancelAnimationFrame(raf); if (io) io.disconnect(); }, get on() { return on; } };
}

/* ---------- style ---------- */
const CSS = `
.cvx{display:block;position:relative;width:100%;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);line-height:1.3;text-align:left}
.cvx *{box-sizing:border-box}
.cvx svg{display:block;width:100%;height:auto;overflow:visible}
:where(.cvx svg) text{font-family:Arial,Helvetica,sans-serif;font-size:20px;fill:var(--nv-ink,#1A1A1A);font-variant-numeric:tabular-nums}
.cvx text.cvx-t{font-size:22px;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.cvx text.cvx-T{font-size:24px;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.cvx text.cvx-s{fill:var(--nv-muted,#525C68)}
.cvx text.cvx-b{font-weight:700}
.cvx text.cvx-c{fill:var(--nv-crimson-d,#961720);font-weight:700}
.cvx text.cvx-bl{fill:var(--nv-blue,#0072B2);font-weight:700}
.cvx text.cvx-nv{fill:var(--nv-navy,#0F2B4C);font-weight:700}
.cvx text.cvx-big{font-size:34px;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.cvx text.cvx-side{font-size:24px;font-weight:700;fill:var(--nv-muted,#525C68)}
.cvx text.cvx-let{font-size:24px;font-weight:700;fill:var(--nv-ink,#1A1A1A)}
.cvx-lead{fill:none;stroke:var(--nv-muted,#525C68);stroke-width:1.5;stroke-linecap:round}
.cvx-ax{fill:none;stroke:var(--nv-ink,#1A1A1A);stroke-width:1.5}
.cvx-gr{fill:none;stroke:var(--nv-hair,#C8C2B4);stroke-width:1.5}
.cvx [data-on],.cvx [data-dim]{transition:opacity .45s cubic-bezier(.22,1,.36,1)}
.cvx [data-on]{opacity:0;pointer-events:none}
.cvx [data-on].on{opacity:1;pointer-events:auto}
.cvx [data-dim].dim{opacity:.4}
.cvx [data-on].cvx-late.on{transition-delay:.45s}
.cvx.cvx-first [data-on],.cvx.cvx-first [data-dim]{transition:none!important}
.cvx-row{display:flex;gap:1.3em;align-items:flex-start}
.cvx-row>*{min-width:0}
.cvx.nar .cvx-row{flex-direction:column;gap:.9em}
.cvx.nar .cvx-row>*{width:100%!important;flex:0 0 auto!important}
.cvx-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:.5em 1.5em;border-top:1.5px solid var(--nv-hair,#C8C2B4);margin-top:.4em;padding-top:.42em}
.cvx.nar .cvx-foot{flex-direction:column;align-items:stretch}
.cvx.nar .cvx-cap{flex:0 0 auto}
.cvx-ctl{display:flex;flex-direction:column;align-items:flex-end;gap:.36em;flex:0 0 auto;max-width:36em;padding-top:.06em}
.cvx.nar .cvx-ctl{align-items:flex-start;max-width:none}
.cvx-cap{margin:0!important;flex:1 1 0;font-size:1.05em;line-height:1.32;min-height:2.64em;max-width:60em;color:var(--nv-ink,#1A1A1A);transition:opacity .2s ease}
.cvx-cap.swap{opacity:0}
.cvx-cap sup,.cvx-cap .ref{font-size:.72em}
.cvx-tools{display:flex;flex-wrap:wrap;gap:.3em .34em;align-items:center;justify-content:flex-end}
.cvx-tools:empty{display:none}
.cvx.nar .cvx-tools{justify-content:flex-start}
.cvx-tools .lb{font-size:.86em;color:var(--nv-muted,#525C68);margin:0 .3em 0 .5em}
.cvx-btn{font:inherit;font-size:.84em;line-height:1.15;min-width:2em;padding:.4em .62em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);cursor:pointer}
.cvx-btn:hover{border-color:var(--nv-navy,#0F2B4C)}
.cvx-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.cvx-btn:disabled{opacity:.45;cursor:default}
.cvx-btn:focus-visible,.cvx input:focus-visible,.cvx [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.cvx-steps{display:flex;gap:.3em}
.cvx-rng{display:flex;align-items:center;gap:.5em;font-size:.86em;color:var(--nv-muted,#525C68)}
.cvx-rng b{color:var(--nv-ink,#1A1A1A);min-width:3.4em;font-variant-numeric:tabular-nums}
.cvx input[type=range]{-webkit-appearance:none;appearance:none;width:9em;height:1.5em;background:transparent;margin:0;cursor:pointer}
.cvx input[type=range]::-webkit-slider-runnable-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.cvx input[type=range]::-moz-range-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.cvx input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:1.15em;height:1.15em;margin-top:-.52em;border:0;border-radius:50%;background:var(--nv-navy,#0F2B4C)}
.cvx input[type=range]::-moz-range-thumb{width:1.15em;height:1.15em;border:0;border-radius:50%;background:var(--nv-navy,#0F2B4C)}
@media (prefers-reduced-motion: reduce){.cvx [data-on],.cvx [data-dim],.cvx-cap{transition:none!important}}`;
function css() { if (document.getElementById('cvx-style')) return; H('style', { id: 'cvx-style', text: CSS }, document.head); }
/* "2", "1-3", "2-", "0,4-" */
const inRange = (spec, n) => String(spec).split(',').some(s => { const m = /^\s*(\d+)(-)?(\d+)?\s*$/.exec(s); return !!m && n >= +m[1] && n <= (m[2] ? (m[3] != null ? +m[3] : 1e9) : +m[1]); });

/* ---------- the frame: stage, caption, room's choices, step buttons, el.__api ---------- */
function frame(el, cfg) {
  css(); let o = {}; try { o = JSON.parse(el.dataset.opts || '{}') || {}; } catch (e) { o = {}; }
  const last = cfg.caps.length - 1, from = clamp(Math.round(+o.from || 0), 0, last), to = clamp(o.to == null ? last : Math.round(+o.to), from, last);
  const root = H('div', { class: 'cvx cvx-first cvx-' + cfg.kind }, el), stage = H('div', { class: 'cvx-stage' }, root), foot = H('div', { class: 'cvx-foot' }, root);
  const cap = H('p', { class: 'cvx-cap', 'aria-live': 'polite' }, foot), ctl = H('div', { class: 'cvx-ctl' }, foot), tools = H('div', { class: 'cvx-tools' }, ctl); if (o.caption === false) cap.style.display = 'none';
  let cur = -1, fig = null, dead = false, nar = null, tm = 0, ro = null; const btns = [];
  if (to > from && o.controls !== false) { const box = H('div', { class: 'cvx-steps step-ctl', role: 'group', 'aria-label': 'Steps of this figure' }, ctl); for (let i = from; i <= to; i++) { const b = H('button', { type: 'button', class: 'cvx-btn', text: String(i - from + 1), 'aria-label': 'Step ' + (i - from + 1) + ' of ' + (to - from + 1) }, box); b.addEventListener('click', ev => { show(i); if (ev.detail > 0) b.blur(); }); btns.push(b); } }
  const ctx = {
    el, root, stage, opts: o, get step() { return cur; }, get narrow() { return !!nar; },
    /* one drawing; w is its share of a row when several stand side by side */
    svg(vw, vh, label, host, w) { const s = S('svg', { viewBox: '0 0 ' + vw + ' ' + vh, role: 'img', 'aria-label': label || cfg.aria }, null); const box = H('div', w ? { style: 'flex:' + w + ' 1 0' } : null, host || stage); box.appendChild(s); return s; },
    row() { return H('div', { class: 'cvx-row' }, stage); },
    /* what the room can choose: labels, buttons, a slider */
    label(t) { return H('span', { class: 'lb', text: t }, tools); },
    button(t, fn, at) { const b = H('button', Object.assign({ type: 'button', class: 'cvx-btn', text: t }, at || {}), tools); b.addEventListener('click', ev => { fn(ev); if (ev.detail > 0) b.blur(); }); return b; },
    range(t, a, fn) { const w = H('label', { class: 'cvx-rng' }, tools); H('span', { text: t }, w); const i = H('input', { type: 'range', min: a.min, max: a.max, step: a.step || 1, value: a.value }, w), b = H('b', { text: a.fmt ? a.fmt(a.value) : a.value }, w); i.addEventListener('input', () => { b.textContent = a.fmt ? a.fmt(+i.value) : i.value; fn(+i.value); }); return { el: w, set(v) { i.value = v; b.textContent = a.fmt ? a.fmt(+v) : v; }, get value() { return +i.value; } }; },
    clearTools() { tools.textContent = ''; }, tools,
    say(html) { cap.innerHTML = cite(html); },
    refresh() { mark(cur); }, go: show
  };
  function mark(n) { root.querySelectorAll('[data-on]').forEach(e => e.classList.toggle('on', inRange(e.getAttribute('data-on'), n))); root.querySelectorAll('[data-dim]').forEach(e => e.classList.toggle('dim', inRange(e.getAttribute('data-dim'), n))); }
  function caption(n, now) { const h = cite(typeof cfg.caps[n] === 'function' ? cfg.caps[n](fig) : cfg.caps[n]); clearTimeout(tm); if (now || still()) { cap.innerHTML = h; cap.classList.remove('swap'); return; } cap.classList.add('swap'); tm = setTimeout(() => { if (!dead) { cap.innerHTML = h; cap.classList.remove('swap'); } }, 190); }
  function show(n, now) { if (dead) return; n = clamp(Math.round(+n) || 0, from, to); if (n === cur && !now) return; const prev = cur; cur = n; root.classList.toggle('cvx-first', !!now); mark(n); btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i + from === n))); caption(n, now); fig.go(n, !!now, prev); if (now) requestAnimationFrame(() => root.classList.remove('cvx-first')); }
  function isNarrow() { if (o.layout) return o.layout === 'narrow'; const w = root.clientWidth, f = parseFloat(getComputedStyle(root).fontSize) || 22; return w > 0 && w * 22 / f < (cfg.wide || 1180); }
  function build() { if (fig && fig.stop) fig.stop(); stage.textContent = ''; tools.textContent = ''; root.classList.toggle('nar', nar); fig = cfg.build(ctx) || {}; const n = cur < 0 ? clamp(from + Math.round(+o.step || 0), from, to) : cur; cur = -1; show(n, true); }
  nar = isNarrow(); build();
  if (G.ResizeObserver) { ro = new ResizeObserver(() => { if (dead || !el.isConnected || !root.clientWidth) return; const q = isNarrow(); if (q !== nar) { nar = q; build(); } }); ro.observe(root); }
  el.__api = { steps: to - from, setStep(n) { show(from + (Math.round(+n) || 0)); }, destroy() { if (dead) return; dead = true; clearTimeout(tm); if (ro) ro.disconnect(); if (fig && fig.stop) fig.stop(); root.remove(); el.__api = null; } };
}
const define = (kind, cfg) => { cfg.kind = kind; KINDS[kind] = cfg; };
(G.WIDGETS = G.WIDGETS || []).push(function mountAll(root) { root = root || document; Object.keys(KINDS).forEach(k => { root.querySelectorAll('[data-anim="' + k + '"]').forEach(el => { if (!el.__api) { try { frame(el, KINDS[k]); } catch (e) { if (G.console) console.error(k, e); } } }); }); });
G.CVST_FIG = { C, HX, S, H, set, text, lead, head, spline, sample, poly, parse, soft, Track, Motion, Loop, define, cite, clamp, lerp, smooth, mix, r1, r2, rng, still, EASE, KINDS };
/* sources the figures need beyond refs.js (all read in PubMed), and the credit line of the drawings */
if (G.CASEPACK) G.CASEPACK({ id: 'cvst', credits: [
  '<b>Figures of this case.</b> Drawn by code for this presentation; no scan or photo of a patient. Brain outlines, slices and veins come from one healthy reference head (OpenNeuro <a href="https://doi.org/10.18112/openneuro.ds000221.v1.0.0" target="_blank" rel="noopener">ds000221</a>, CC0), arteries from a 7 T angiogram (OpenNeuro ds003563, CC0), arterial territories from Schirmer et al. (<a href="https://doi.org/10.5281/zenodo.3379848" target="_blank" rel="noopener">Zenodo 3379848</a>, CC BY 4.0, warped to this head), the body profile from MakeHuman (CC0). Intervals around counts were calculated for this case (Wilson; Poisson).'
], refs: {
  ICHD2018: { pmid: '29368949', doi: '10.1177/0333102417738202', au: ['Headache Classification Committee of the International Headache Society'], n: 1, title: 'The International Classification of Headache Disorders, 3rd edition', j: 'Cephalalgia', y: 2018, v: '38', i: '1', p: '1-211' },
  Srinivasan1983: { pmid: '6638609', doi: '10.1177/000331978303401107', au: ['Srinivasan K'], n: 1, title: 'Cerebral venous and arterial thrombosis in pregnancy and puerperium. A study of 135 patients', j: 'Angiology', y: 1983, v: '34', i: '11', p: '731-46' },
  Kumar2021: { pmid: '33552237', pmc: 'PMC7844450', doi: '10.1177/1756286420985237', au: ['Kumar A', 'McCullough L'], n: 2, title: 'Cerebrovascular disease in women', j: 'Ther Adv Neurol Disord', y: 2021, v: '14', p: '1756286420985237' },
  Petersen2016: { pmid: '26468260', doi: '10.1152/ajpregu.00302.2015', au: ['Petersen LG', 'Petersen JC', 'Andresen M'], n: 5, title: 'Postural influence on intracranial and cerebral perfusion pressure in ambulatory neurosurgical patients', j: 'Am J Physiol Regul Integr Comp Physiol', y: 2016, v: '310', i: '1', p: 'R100-4' },
  Holmlund2017: { pmid: '28623925', pmc: 'PMC5473973', doi: '10.1186/s12987-017-0065-2', au: ['Holmlund P', 'Johansson E', 'Qvarlander S'], n: 8, title: 'Human jugular vein collapse in the upright posture: implications for postural intracranial pressure regulation', j: 'Fluids Barriers CNS', y: 2017, v: '14', i: '1', p: '17' },
  Tsai1995: { pmid: '7639123', pmc: 'PMC8337800', au: ['Tsai FY', 'Wang AM', 'Matovich VB'], n: 7, title: 'MR staging of acute dural sinus thrombosis: correlation with venous pressure measurements and implications for treatment and prognosis', j: 'AJNR Am J Neuroradiol', y: 1995, v: '16', i: '5', p: '1021-9' },
  Lee2021: { pmid: '33674395', doi: '10.1136/neurintsurg-2020-017161', au: ['Lee K', 'Kittel C', 'Aldridge JB'], n: 6, title: 'Correlation between intracranial pressure and venous sinus pressures in patients undergoing cerebral venography and manometry', j: 'J Neurointerv Surg', y: 2021, v: '13', i: '12', p: '1162-1166' },
  Boukobza2020: { pmid: '32281029', doi: '10.1007/s00234-020-02396-x', au: ['Boukobza M', 'Crassard I', 'Bousser MG'], n: 4, title: 'Labbé vein thrombosis', j: 'Neuroradiology', y: 2020, v: '62', i: '8', p: '935-945' },
  Fries1990: { pmid: '2089903', doi: '10.1007/978-3-7091-9115-6_77', au: ['Fries G', 'Wallenfang T', 'Kempski O'], n: 6, title: 'Brain oedema and intracranial pressure in superior sagittal sinus balloon occlusion. An experimental study in pigs', j: 'Acta Neurochir Suppl (Wien)', y: 1990, v: '51', p: '231-2' },
  Arnoux2017: { pmid: '29146874', doi: '10.1161/STROKEAHA.117.017937', au: ['Arnoux A', 'Triquenot-Bagan A', 'Andriuta D'], n: 10, title: 'Imaging Characteristics of Venous Parenchymal Abnormalities', j: 'Stroke', y: 2017, v: '48', i: '12', p: '3258-3265' },
  Corbett1988: { pmid: '3344783', doi: '10.1016/0002-9394(88)90007-4', au: ['Corbett JJ', 'Jacobson DM', 'Mauer RC'], n: 4, title: 'Enlargement of the blind spot caused by papilledema', j: 'Am J Ophthalmol', y: 1988, v: '105', i: '3', p: '261-5' },
  Scott2010: { pmid: '20547947', doi: '10.1001/archophthalmol.2010.94', au: ['Scott CJ', 'Kardon RH', 'Lee AG'], n: 5, title: 'Diagnosis and grading of papilledema in patients with raised intracranial pressure using optical coherence tomography vs clinical expert assessment using a clinical staging scale', j: 'Arch Ophthalmol', y: 2010, v: '128', i: '6', p: '705-11' },
  Mangla2011: { pmid: '21918038', doi: '10.1148/rg.315105014', au: ['Mangla R', 'Kolar B', 'Almast J'], n: 4, title: 'Border zone infarcts: pathophysiologic and imaging characteristics', j: 'Radiographics', y: 2011, v: '31', i: '5', p: '1201-14' },
  Black2011: { pmid: '21566009', pmc: 'PMC7966032', doi: '10.3174/ajnr.A2504', au: ['Black DF', 'Rad AE', 'Gray LA'], n: 5, title: 'Cerebral venous sinus density on noncontrast CT correlates with hematocrit', j: 'AJNR Am J Neuroradiol', y: 2011, v: '32', i: '7', p: '1354-7' }
} });
})();

/* ================================================================ cvst-diary: one headache or two? (predict, then test)
   Her own diary, 0 to 10, upright and lying flat (fact sheet section 3). Inside, x = days after the birth; every label shows the case day (x - 12):
   tonight is Day 0, the birth was Day -12. */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, set, text, Motion, lerp, clamp, r1, define } = F;
/* [day after the birth, sitting up, lying flat] */
const D = [[3, 7, 1], [4, 7, 1], [4.42, 0, 0], [5, 0, 0], [6, 3, 5], [7, 3, 6], [8, 4, 6], [9, 4, 7], [10, 5, 7], [11, 5, 8]];
/* the case day of a day after the birth */
const cd = d => d < 12 ? '−' + (12 - d) : String(d - 12);
const COMPANY = [[8, 'whoosh in both ears, with the pulse'], [9, 'vision goes gray when she stands'], [10, 'vomits on waking, sees double'], [10, 'left foot buzzes for a minute'], [11, 'left slipper falls off'], [12, 'seizure, left foot first']];
/* when each cause usually starts, days after the birth; the needle was half a day before it */
const LANES = [
  { t: 'Dural puncture', s: 'within 5 days of the needle', b: 'worse sitting up', bands: [[-.5, 4.5, 1]] },
  { t: 'Preeclampsia, eclampsia', s: 'mostly 2 days, up to 6 weeks', b: 'position does not matter', bands: [[-1, 2, 1], [2, 21, .42]], more: 1 },
  { t: 'Narrowed arteries (RCVS)', s: 'mostly the first 2 weeks', b: 'sudden as thunder, repeated', bands: [[0, 14, 1], [14, 21, .42]] },
  { t: 'Migraine, tension', s: 'any day', b: 'eases lying in the dark', bands: [[-1, 21, .7]], more: 1 },
  { t: 'Clot in the brain’s veins', s: 'mostly 2 weeks, up to 6', b: 'worse lying flat', bands: [[0, 14, 1], [14, 21, .42]], more: 1, vein: 1 }
];
define('cvst-diary', {
  aria: 'Pain diary by day, from 0 to 10, with the scores for sitting up and lying flat.',
  caps: [
    'Her worst pain each day, as the phone line heard it. One headache or two? If two, pick the day on which the second one starts.',
    'Ask one more question: sitting up or lying flat? Her diary has a number for both, and one line becomes two.',
    '<b>The first headache.</b> 7 sitting up, 1 lying flat. The epidural needle had gone through the dura and fluid leaked out. The blood patch ended it.',
    '<b>The second headache.</b> It wakes her at 4 a.m. on Day −6 (six days after the birth), and from then on lying flat is worse, every day. This is not the old headache coming back.',
    'The second one brings company, a little more each day. None of this reached the page.',
    f => 'What can start when.[@ICHD2018 @Cagino2023 @AlSafi2011 @Kumar2021 @Srinivasan1983 @SaposnikMS2024] By Day −6 the window for a dural puncture headache has closed. The other four are open' + (f && f.early ? '. The fifth gets its name when a scan shows it.' : ': the date alone does not decide.'),
    'Position does. Worse lying flat, on waking and with a cough means high pressure in the head: look at the veins.'
  ],
  build(ctx) {
    const nar = ctx.narrow, W = nar ? 900 : 1456, HH = nar ? 770 : 534, A0 = nar ? [104, 57, 13] : [156, 85, 13], A1 = nar ? A0 : [176, 66, 13], B = nar ? [306, 26.4, 21] : [356, 50, 21], svg = ctx.svg(W, HH);
    const gL = S('g', {}, svg), gD = S('g', {}, svg), full = nar ? [660, 84] : [430, 70], side = nar ? [420, 84] : full, half = nar ? [500, 352] : [452, 284], LX = nar ? 60 : 1068;
    let guess = null, X0 = A0[0], DX = A0[1], END = A0[2]; const x = d => X0 + DX * d, at = (e, X, Y) => e.setAttribute('transform', 'translate(' + r1(X) + ' ' + r1(Y) + ')');
    const line = (c, w, up) => S('path', { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, up || gD);
    /* ---- diary ---- */
    const grid = [0, 5, 10].map(p => ({ p, l: S('path', { class: p ? 'cvx-gr' : 'cvx-ax', 'stroke-dasharray': p ? '2 6' : null }, gD), t: S('text', { 'text-anchor': 'end', class: 'cvx-s', text: p }, gD) }));
    const yl = text(gD, 0, 0, [['Pain, 0 to 10', 'cvx-t']], { on: '0-4' });
    const areaU = S('path', { fill: C.sky }, gD), areaF = S('path', { fill: C.crim }, gD);
    const cross = S('g', { 'data-on': '3-4' }, gD), crossL = S('path', { stroke: C.crim, 'stroke-width': 2, fill: 'none' }, cross), crossT = text(cross, 0, 0, [['4 a.m., Day −6', 'cvx-c']], { a: 'end' });
    const gw = S('g', { opacity: 0 }, gD), gwl = S('path', { stroke: C.navy, 'stroke-width': 2, 'stroke-dasharray': '7 6', fill: 'none' }, gw), gwt = S('text', { 'text-anchor': 'middle', class: 'cvx-nv' }, gw);
    const lnW = line(C.g3, 4), lnU = line(C.blue, 4), lnF = line(C.navy, 4), dot = (c, q) => S('circle', { r: 6.5, fill: c, stroke: C.cream, 'stroke-width': 2 }, gD);
    const dots = D.map(q => ({ u: dot(C.blue), f: dot(C.navy), w: dot(C.g3) }));
    /* ---- axis ---- */
    const gA = S('g', {}, gD), ax = S('path', { class: 'cvx-ax' }, gA), tick = [];
    for (let d = 0; d <= 21; d++) tick.push({ d, m: S('path', { class: 'cvx-ax' }, gA), t: S('text', { 'text-anchor': 'middle', class: d === 0 || d === 12 ? 'cvx-nv' : 'cvx-s', text: d === 0 ? 'birth' : d === 12 ? 'tonight' : cd(d) }, gA) });
    const axT = S('text', { 'text-anchor': 'end', class: 'cvx-s', text: 'day: tonight is 0, the birth was −12' }, gA);
    const mk = [[-.5, 'needle through the dura', 5.4, 'start', -14], [4.23, 'blood patch', 8.7, 'start', -12]].map(m => { const g = S('g', { 'data-on': '2' }, gD); return { m, p: S('path', { fill: C.navy }, g), l: S('path', { class: 'cvx-lead' }, g), t: S('text', { 'text-anchor': m[3], class: 'cvx-nv', text: m[1] }, g) }; });
    const good = S('g', { 'data-on': '2' }, gD), goodL = S('path', { class: 'cvx-lead' }, good), goodT = S('text', { 'text-anchor': 'middle', class: 'cvx-s', text: 'two good days' }, good);
    /* ---- words beside the lines ---- */
    const wW = text(gD, 0, 0, ['Worst pain of the day', ['Phone note, Day −5: “Recurrent', 'cvx-s'], ['positional headache, patch', 'cvx-s'], ['wearing off.”', 'cvx-s']], { on: '0' });
    const wF = text(gD, 0, 0, ['Lying flat'], { on: '1-' }), wU = text(gD, 0, 0, [['Sitting up', 'cvx-bl']], { on: '1-' });
    const n1 = text(gD, 0, 0, ['First headache'], { on: '2-4', dim: '3-4', a: 'end' }), n2 = text(gD, 0, 0, [['Second headache', 'cvx-c']], { on: '3-4', a: 'middle' });
    /* ---- company ---- */
    const gC = S('g', { 'data-on': '4', class: 'cvx-late' }, gD), cy0 = nar ? 566 : 128, ch = nar ? 34 : 45, comp = COMPANY.map((c, i) => { const yy = cy0 + i * ch, first = !i || COMPANY[i - 1][0] !== c[0], last = c[0] === 12; if (first) S('text', { x: LX + 24, y: yy, 'text-anchor': 'end', class: last ? 'cvx-c' : 'cvx-nv', text: cd(c[0]) }, gC); S('text', { x: LX + 40, y: yy, class: last ? 'cvx-c' : null, text: c[1] }, gC); return { d: c[0], e: first ? S('rect', { width: 11, height: 11, fill: last ? C.crim : C.navy }, gC) : null }; });
    S('text', { x: LX - 12, y: cy0 - ch, class: 'cvx-s', text: 'Day' }, gC);
    /* ---- lanes ---- */
    const LY = nar ? 44 : 40, LH = nar ? 58 : 49, bn = [], gN = S('g', { 'data-on': '5-' }, gL), gB = S('g', { 'data-on': '5-' }, gL);
    LANES.forEach((l, i) => {
      const y = LY + i * LH, dim = l.vein ? null : '6', lx = B[0] - 1.2 * B[1] - 10, g = S('g', { 'data-dim': dim }, gN), b = S('g', { 'data-dim': dim }, gB);
      S('text', { x: lx, y: y + 4, 'text-anchor': 'end', class: l.vein && ctx.opts.early ? 'cvx-c' : 'cvx-b', text: l.vein && ctx.opts.early ? 'Number five, named later' : l.t }, g); S('text', { x: lx, y: y + 27, 'text-anchor': 'end', class: 'cvx-s', text: l.s, 'data-on': '5' }, g); S('text', { x: lx, y: y + 27, 'text-anchor': 'end', class: l.vein ? 'cvx-c' : 'cvx-s', text: l.b, 'data-on': '6' }, g);
      l.bands.forEach(q => { const e = [C.g3].concat(l.vein ? [C.blue] : []).map(c => S('rect', { y: y - 4, height: 22, fill: c }, b)); bn.push({ q, e }); });
      if (l.more) l.arrow = S('path', { fill: 'none', stroke: C.g3, 'stroke-width': 2, 'stroke-linejoin': 'round' }, b);
    });
    const on2 = S('g', { 'data-on': '5-' }, gL), l1 = line(C.navy, 2, on2), l2 = line(C.crim, 2, on2), t1 = S('text', { 'text-anchor': 'end', class: 'cvx-nv', text: 'first' }, on2), t2 = S('text', { class: 'cvx-c', text: 'second starts' }, on2);

    function draw(p) {
      const z = p.z, q3 = i => lerp(lerp(A0[i], A1[i], p.w), B[i], z); X0 = q3(0); DX = q3(1); END = q3(2);
      const y0 = lerp(lerp(full[0], side[0], p.w), half[0], z), y1 = lerp(full[1], half[1], z), y = q => y0 - (y0 - y1) * q / 10, xe = x(END) + 14, sk = nar ? 3 : 1;
      grid.forEach(g => { g.l.setAttribute('d', 'M' + r1(x(-1.2)) + ' ' + r1(y(g.p)) + 'H' + r1(g.p ? x(12) : xe)); set(g.t, { x: r1(x(-1.2) - 12), y: r1(y(g.p) + 7) }); });
      at(yl, 0, y1 - 38);
      const wst = D.map(q => Math.max(q[1], q[2])), U = D.map((q, i) => lerp(wst[i], q[1], p.k)), L = D.map((q, i) => lerp(wst[i], q[2], p.k)), pt = a => D.map((q, i) => [x(q[0]), y(a[i])]), pu = pt(U), pf = pt(L), pw = pt(wst);
      const n = clamp(p.a, 0, 1), t = n * (D.length - 1), k = Math.floor(t), pc = pw.slice(0, k + 1); if (k < D.length - 1) pc.push([lerp(pw[k][0], pw[k + 1][0], t - k), lerp(pw[k][1], pw[k + 1][1], t - k)]);
      const op = clamp(p.k * 8, 0, 1); lnW.setAttribute('d', F.poly(pc)); lnW.setAttribute('opacity', 1 - op); lnU.setAttribute('d', F.poly(pu)); lnF.setAttribute('d', F.poly(pf)); lnU.setAttribute('opacity', op); lnF.setAttribute('opacity', op);
      dots.forEach((d, i) => { set(d.u, { cx: r1(pu[i][0]), cy: r1(pu[i][1]), opacity: op }); set(d.f, { cx: r1(pf[i][0]), cy: r1(pf[i][1]), opacity: op }); set(d.w, { cx: r1(pw[i][0]), cy: r1(pw[i][1]), opacity: op > .5 ? 0 : i <= t + .02 ? 1 : 0 }); });
      const ar = (i, j) => F.poly(pu.slice(i, j + 1).concat(pf.slice(i, j + 1).reverse()), true); areaU.setAttribute('d', ar(0, 2)); areaF.setAttribute('d', ar(3, 9)); areaU.setAttribute('fill-opacity', (.26 * p.k * lerp(1, .45, p.f2)).toFixed(3)); areaF.setAttribute('fill-opacity', (.17 * p.k * lerp(1, .35, p.f1)).toFixed(3));
      ax.setAttribute('d', 'M' + r1(x(-1.2)) + ' ' + r1(y0) + 'H' + r1(xe));
      tick.forEach(q => { const s = q.d <= END + .05 && (!nar || z < .5 || q.d % sk === 0) ? 1 : 0; q.m.setAttribute('d', 'M' + r1(x(q.d)) + ' ' + r1(y0) + 'v7'); set(q.t, { x: r1(x(q.d)), y: r1(y0 + 29), opacity: s, visibility: s ? 'visible' : 'hidden' }); q.m.setAttribute('opacity', q.d <= END + .05 ? 1 : 0); }); set(axT, { x: r1(xe), y: r1(y0 + 60) });
      const cx = x(5.67); crossL.setAttribute('d', 'M' + r1(cx) + ' ' + r1(y0) + 'V' + r1(y1 - 16)); at(crossT, cx - 10, y1 - 2);
      if (typeof guess === 'number') { gwl.setAttribute('d', 'M' + r1(x(guess)) + ' ' + r1(y0) + 'V' + r1(y1 - 16)); set(gwt, { x: r1(x(guess) + 10), y: r1(y1 - 2), 'text-anchor': 'start' }); }
      mk.forEach(q => { const X = x(q.m[0]), Y = y(q.m[2]); q.p.setAttribute('d', 'M' + r1(X) + ' ' + r1(y0 - 2) + 'l-7 -13h14z'); q.l.setAttribute('d', 'M' + r1(X) + ' ' + r1(y0 - 18) + 'V' + r1(Y)); set(q.t, { x: r1(X + q.m[4]), y: r1(Y - 10) }); });
      goodL.setAttribute('d', 'M' + r1(x(4.35)) + ' ' + r1(y0 + 42) + 'v8H' + r1(x(5.6)) + 'v-8'); set(goodT, { x: r1(x(4.98)), y: r1(y0 + 74) });
      const ex = x(11) + 18; if (nar) at(wW, x(6.6), y(2.9)); else at(wW, ex, y(8) + 8); at(wF, ex, y(L[9]) + 7 - z * 4); at(wU, ex, y(U[9]) + 7 + z * 4);
      at(n1, x(4.1), y(7) - 20); at(n2, x(8.7), y(8.55));
      comp.forEach(c => { if (c.e) set(c.e, { x: r1(x(c.d) - 5.5), y: r1(y0 - 5.5) }); });
      bn.forEach(b => { const w = Math.max(0, (Math.min(b.q[1], END) - b.q[0]) * DX * p.l); b.e.forEach((e, i) => set(e, { x: r1(x(b.q[0])), width: r1(w), 'fill-opacity': (b.q[2] * (i ? p.b : .8 * (b.e.length > 1 ? 1 - p.b : 1))).toFixed(3) })); });
      LANES.forEach((l, i) => { if (l.arrow) { set(l.arrow, { d: 'M' + r1(x(21) + 6) + ' ' + (LY + i * LH) + 'l8 7l-8 7', opacity: p.l > .98 ? 1 : 0, stroke: l.vein && p.b > .5 ? C.blue : C.g3 }); } });
      l1.setAttribute('d', 'M' + r1(x(3)) + ' ' + (LY - 14) + 'V' + r1(y(7) - 8)); l2.setAttribute('d', 'M' + r1(x(6)) + ' ' + (LY - 14) + 'V' + r1(y(5) - 8)); set(t1, { x: r1(x(3) + 4), y: LY - 22 }); set(t2, { x: r1(x(6) - 4), y: LY - 22 });
    }
    const M = Motion(ctx.el, draw);
    /* ---- the room's answer ---- */
    const hit = S('rect', { fill: 'transparent', style: 'cursor:pointer', x: r1(A0[0] + A0[1] * 2.6), y: full[1] - 20, width: r1(A0[1] * 8.9), height: full[0] - full[1] + 52 }, gD);
    const bt = []; ctx.label('The second starts on day'); [4, 5, 6, 7, 8, 9, 10].forEach(d => bt.push([d, ctx.button(cd(d), () => pick(d), { 'aria-label': 'The second headache starts on Day ' + cd(d) })])); bt.push(['one', ctx.button('It is one', () => pick('one'))]);
    hit.addEventListener('click', ev => { const r = svg.getBoundingClientRect(); pick(clamp(Math.round(((ev.clientX - r.left) * W / r.width - X0) / DX), 4, 10)); });
    function pick(d) { guess = guess === d ? null : d; paint(); }
    function paint() { bt.forEach(b => b[1].setAttribute('aria-pressed', String(guess === b[0]))); gw.setAttribute('opacity', typeof guess === 'number' && ctx.step < 4 ? 1 : 0); gwt.textContent = typeof guess === 'number' ? 'your Day ' + cd(guess) : ''; hit.style.display = ctx.step < 3 ? '' : 'none'; ctx.tools.style.display = ctx.step < 4 ? '' : 'none'; draw(M.v); }
    const P = [{}, { k: 1 }, { k: 1, f1: 1 }, { k: 1, f2: 1 }, { k: 1, f2: 1, w: 1 }, { k: 1, z: 1, l: 1, w: 1 }, { k: 1, z: 1, l: 1, b: 1, w: 1 }], Z = { a: 1, k: 0, z: 0, w: 0, f1: 0, f2: 0, l: 0, b: 0 };
    return {
      early: !!ctx.opts.early,
      go(n, now) { const t = Object.assign({}, Z, P[n]); if (now && n === 0 && !F.still()) { M.to(Object.assign({}, t, { a: 0 }), { now: true }); M.to(t, { ms: 1300 }); } else M.to(t, { now, ms: { k: 900, z: 900, w: 700, l: 800, _: 600 }, wait: { l: 500 } }); paint(); },
      stop() { M.stop(); }
    };
  }
});
})();

/* ================================================================ cvst-weeks: how high, for how long? (draw the first bar, then see it)
   Kamel 2014, NEJM: 1,687,930 women in California, events in four six-week blocks after a birth and in the same weeks one year later.
   Intervals of the bars: exact Poisson intervals from the published counts. Ratios and their intervals: as published. */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, H, set, text, Motion, clamp, r1, define } = F;
const B = [ // rate after the birth, its interval; rate a year later, its interval; ratio
  { a: 24.35, ai: [22.05, 26.82], b: 2.25, bi: [1.59, 3.09], r: '10.8 times', ri: '7.8 to 15.1' },
  { a: 5.63, ai: [4.55, 6.88], b: 2.61, bi: [1.89, 3.5], r: '2.2 times', ri: '1.5 to 3.1' },
  { a: 3.26, ai: [2.45, 4.24], b: 2.31, bi: [1.64, 3.16], r: '1.4 times', ri: '0.9 to 2.1' },
  { a: 3.08, ai: [2.3, 4.04], b: 3.14, bi: [2.35, 4.11], r: '1.0 times', ri: '0.7 to 1.4' }
];
const NAMES = ['weeks 1 to 6', '7 to 12', '13 to 18', '19 to 24'], ONE = 4107;
define('cvst-weeks', {
  aria: 'Bar chart: women per 100,000 with a new clot in each six-week block after a birth, and in the same weeks one year later.', wide: 1000,
  caps: [
    'One year after a birth, two or three women in 100,000 have a new clot in any six weeks. How many in the first six weeks after the birth? Drag the first bar, or pick a multiple.',
    'Eleven times as many: 24 in 100,000.[@Kamel2014] Same women, same six weeks of the calendar, one year apart.',
    'Then it falls. Twice the usual until week 12, and after that no longer different.',
    f => 'On Day 0 she stood inside the tall bar. Clots in the brain’s veins were counted in this study’s wider list, which has the same shape: 133.5 against 5.9 in 100,000.[@Kamel2014]',
    'Eleven times a small number is still a small number: one woman in about 4,100. Most headaches after a birth are something else, so we look for the one that behaves differently.',
    'What the tall bar decides for her: a blood thinner for six months now, a preventive dose until week 6 after the next birth, and no estrogen again, although the discharge paper says “resume at week 6”.'
  ],
  build(ctx) {
    const row = ctx.row(), nar = ctx.narrow, s1 = ctx.svg(880, 520, null, row, nar ? null : '880'), s2 = ctx.svg(536, 520, 'The same risk as one woman among many', row, nar ? null : '536');
    const X0 = 64, BW = 200, x = w => X0 + BW / 6 * w, move = []; let guess = null, Y0 = 444, K = 12.4; const y = v => Y0 - v * K, on = f => { move.push(f); f(); };
    [0, 10, 20, 30].forEach(v => { const l = S('path', { class: v ? 'cvx-gr' : 'cvx-ax', 'stroke-dasharray': v ? '2 6' : null }, s1), t = S('text', { x: X0 - 12, 'text-anchor': 'end', class: 'cvx-s', text: v }, s1); on(() => { l.setAttribute('d', 'M' + X0 + ' ' + r1(y(v)) + 'H' + (X0 + 4 * BW)); t.setAttribute('y', r1(y(v) + 7)); }); });
    text(s1, 0, 26, [['Women with a new clot, per 100,000 births', 'cvx-t']]);
    /* bars */
    const ww = 74, bars = B.map((b, i) => {
      const cx = X0 + BW * (i + .5), g = S('g', {}, s1), a = S('rect', { x: cx - ww - 3, width: ww, fill: C.blue }, g), o = S('rect', { x: cx + 3, width: ww, fill: C.g2 }, g), wh = (X, c) => S('path', { stroke: c, 'stroke-width': 2, fill: 'none', opacity: 0 }, g), ia = wh(0, C.navy), ib = wh(0, C.g3);
      const rt = S('g', { opacity: 0 }, g); const rx = i ? cx - ww - 3 : cx + 10; S('text', { x: rx, class: i ? 'cvx-nv' : 'cvx-big', text: b.r }, rt); S('text', { x: rx, class: 'cvx-s', text: i ? b.ri : '95% interval ' + b.ri }, rt);
      const nm = S('text', { x: cx, 'text-anchor': 'middle', class: 'cvx-s', text: NAMES[i] }, g); on(() => nm.setAttribute('y', r1(Y0 + 56))); return { b, cx, a, o, ia, ib, rt, i };
    });
    for (let i = 0; i <= 4; i++) { const t = S('path', { class: 'cvx-ax' }, s1); on(() => t.setAttribute('d', 'M' + (X0 + i * BW) + ' ' + r1(Y0) + 'v10')); }
    /* first words sit on the bars themselves */
    const k0 = text(s1, X0 + BW * 1.02 + 6, y(8.5), [['the same women, the same weeks,', 'cvx-s'], ['one year later', 'cvx-s']], { on: '0' }), kl = S('path', { d: 'M' + r1(bars[0].cx + ww - 16) + ' ' + r1(y(2.7)) + 'L' + r1(X0 + BW + 4) + ' ' + r1(y(7.6)), class: 'cvx-lead', 'data-on': '0' }, s1); void k0; void kl;
    const lg = S('g', { 'data-on': '1-' }, s1); [[C.blue, 'after the birth'], [C.g2, 'one year later']].forEach((q, i) => { S('rect', { x: 560, y: 62 + i * 30, width: 16, height: 16, fill: q[0] }, lg); S('text', { x: 586, y: 77 + i * 30, text: q[1] }, lg); });
    /* the room's guess */
    const gg = S('g', {}, s1), gr = S('rect', { x: bars[0].cx - ww - 3, width: ww, fill: C.navy, 'fill-opacity': .12, stroke: C.navy, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, gg), gh = S('path', { stroke: C.navy, 'stroke-width': 4, 'stroke-linecap': 'round' }, gg), gd = S('circle', { r: 9, cx: bars[0].cx - ww / 2 - 3, fill: C.navy, stroke: C.cream, 'stroke-width': 2 }, gg), gt = S('text', { x: bars[0].cx + 12, class: 'cvx-nv' }, gg);
    const hit = S('rect', { x: X0, y: r1(y(33)), width: BW, height: r1(33 * K + 8), fill: 'transparent', style: 'cursor:ns-resize;touch-action:none' }, s1); let down = false;
    const at = ev => { const r = s1.getBoundingClientRect(); return clamp((Y0 - (ev.clientY - r.top) * 880 / r.width) / K, 1, 33); };
    hit.addEventListener('pointerdown', ev => { down = true; try { hit.setPointerCapture(ev.pointerId); } catch (e) { /* older browsers */ } guess = at(ev); paint(); }); hit.addEventListener('pointermove', ev => { if (down) { guess = at(ev); paint(); } }); ['pointerup', 'pointercancel'].forEach(t => hit.addEventListener(t, () => { down = false; }));
    /* tonight */
    const tn = S('g', { 'data-on': '3-' }, s1), xt = x(12 / 7); const tp = S('path', { fill: C.crim }, tn), tt = S('text', { x: r1(xt + 14), class: 'cvx-c', text: 'Sofia, Day 0' }, tn); on(() => { tp.setAttribute('d', 'M' + r1(xt) + ' ' + r1(Y0 + 3) + 'l7 14h-14z'); tt.setAttribute('y', r1(Y0 + 26)); });
    const wide = text(s1, 372, 168, [['With clots in the brain’s veins counted too:', null], ['22.8 times', 'cvx-nv'], ['95% interval 18.6 to 27.8', 'cvx-s']], { on: '3' }); void wide;
    /* consequences on the same axis */
    const gc = S('g', { 'data-on': '5', class: 'cvx-late' }, s1), lane = (n, w0, w1, c, t, more) => { const yy = 420 + n * 40; S('text', { x: X0, y: yy, text: t }, gc); S('rect', { x: r1(x(w0)), y: yy + 8, width: r1(x(w1) - x(w0)), height: 9, fill: c }, gc); if (more) S('path', { d: 'M' + r1(x(w1) + 6) + ' ' + (yy + 6) + 'l7 6.5l-7 6.5', fill: 'none', stroke: c, 'stroke-width': 2 }, gc); };
    lane(0, 12 / 7, 24, C.navy, 'This time: a blood thinner until month 6', 1); lane(1, 0, 6, C.blue, 'After the next birth: enoxaparin until week 6'); lane(2, 0, 24, C.g3, 'No estrogen. The discharge paper says “resume at week 6”', 1); S('path', { d: 'M' + r1(x(6) - 8) + ' ' + '505l16 15m0 -15l-16 15', stroke: C.navy, 'stroke-width': 3, 'stroke-linecap': 'round' }, gc);
    /* right: how many women is that */
    text(s2, 0, 26, ['Who was counted', ['1,687,930 women after a birth in California.', null], ['A clot in a leg or lung, a heart attack or an', 'cvx-s'], ['ischemic stroke, in blocks of six weeks,', 'cvx-s'], ['compared with the same woman one year later.', 'cvx-s']], { on: '0-3', dim: '1-3', lh: 29 });
    text(s2, 0, 214, ['How to read the numbers', ['“10.8 times (7.8 to 15.1)” is the odds ratio', null], ['with its 95% confidence interval.', null], ['An interval that includes 1 means no', 'cvx-s'], ['difference was shown.', 'cvx-s']], { on: '1-3', lh: 29 });
    const NX = 79, NY = 52, P = 6.72, field = S('g', { opacity: 0 }, s2); text(field, 0, 26, ['One in about 4,100', ['women with a clot in the first six weeks', 'cvx-s']]);
    let d = ''; const pick = 23 * NX + 47; for (let i = 0; i < ONE; i++) if (i !== pick) d += 'M' + r1(4 + (i % NX) * P) + ' ' + r1(76 + Math.floor(i / NX) * P) + 'h.01'; S('path', { d, stroke: C.g3, 'stroke-width': 4.1, 'stroke-linecap': 'round', fill: 'none' }, field);
    const one = S('circle', { cx: r1(4 + (pick % NX) * P), cy: r1(76 + Math.floor(pick / NX) * P), r: 5, fill: C.crim }, field); void one; void NY;

    function draw(v) {
      Y0 = 444 - 122 * v.z; K = 12.4 - 3.7 * v.z; move.forEach(f => f());
      bars.forEach((q, i) => { const g = v['b' + i], hA = q.b.a * g, hB = q.b.b * v.o; set(q.a, { y: r1(y(hA)), height: r1(hA * K) }); set(q.o, { y: r1(y(hB)), height: r1(hB * K) }); const xa = q.cx - ww / 2 - 3, xb = q.cx + ww / 2 + 3, w = clamp((g - .9) * 10, 0, 1); q.ia.setAttribute('d', 'M' + r1(xa) + ' ' + r1(y(q.b.ai[0])) + 'V' + r1(y(q.b.ai[1]))); q.ia.setAttribute('opacity', w); q.ib.setAttribute('d', 'M' + r1(xb) + ' ' + r1(y(q.b.bi[0])) + 'V' + r1(y(q.b.bi[1]))); q.ib.setAttribute('opacity', w); q.rt.setAttribute('opacity', w); const ty = i ? y(q.b.ai[1]) - 38 : y(28.6); q.rt.children[0].setAttribute('y', r1(ty)); q.rt.children[1].setAttribute('y', r1(ty + 27)); });
      field.setAttribute('opacity', r1(v.f * 100) / 100);
      gg.setAttribute('opacity', v.g);
    }
    const M = Motion(ctx.el, draw); let bt = [];
    function paint() {
      const g = guess == null ? B[0].b : guess, yy = y(g), n = ctx.step; set(gr, { y: r1(yy), height: r1(g * K) }); gh.setAttribute('d', 'M' + r1(bars[0].cx - ww - 3) + ' ' + r1(yy) + 'h' + (ww + 10)); gd.setAttribute('cy', r1(yy)); gd.setAttribute('opacity', n === 0 ? 1 : 0); set(gt, { x: guess == null ? bars[0].cx - ww / 2 - 3 : bars[0].cx + 14, 'text-anchor': guess == null ? 'middle' : 'start', y: r1(guess == null ? yy - 20 : Math.max(yy + 7, n ? y(23.6) : 0)) }); gt.textContent = guess == null ? 'drag' : 'your ' + (g / B[0].b < 9.5 ? r1(g / B[0].b) : Math.round(g / B[0].b)) + ' times';
      hit.style.display = n === 0 ? '' : 'none'; bt.forEach(b => b[1].setAttribute('aria-pressed', String(guess != null && Math.abs(guess - b[0] * B[0].b) < .3)));
    }
    return {
      go(n, now) {
        ctx.clearTools(); bt = []; if (n === 0) { ctx.label('Times the usual'); [2, 5, 11, 14].forEach(k => bt.push([k, ctx.button(String(k), () => { guess = k * B[0].b; paint(); }, { 'aria-label': k + ' times the usual' })])); }
        const t = { o: 1, b0: n >= 1 ? 1 : 0, b1: n >= 2 ? 1 : 0, b2: n >= 2 ? 1 : 0, b3: n >= 2 ? 1 : 0, f: n >= 4 ? 1 : 0, g: n === 0 || (n === 1 && guess != null) ? 1 : 0, z: n === 5 ? 1 : 0 };
        if (now && n === 0 && !F.still()) M.to(Object.assign({}, t, { o: 0 }), { now: true }); M.to(t, { now: now && n !== 0, ms: { b0: 1100, _: 800, f: 600, z: 800 }, wait: { b2: 160, b3: 320 }, ease: 'out' }); paint();
      },
      stop() { M.stop(); }
    };
  }
});
})();

/* ================================================================ cvst-heparin: forty people with a bleed (guess first), two small trials, and her own scans
   Einhaeupl 1991 (series: 27 with, 13 without heparin after the bleed; trial 10 against 10), de Bruijn 1999 (30 against 29), Cochrane 2011.
   Intervals of the shares: Wilson, from the published counts. Pooled ratios and their intervals: as published. Her volumes: fact sheet section 8. */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, set, text, Motion, lerp, clamp, r1, define } = F;
const GR = [{ k: 'A', t: 'Heparin', n: 27, died: 4, left: 9, well: 14, pct: '15%', ci: '95% CI 6 to 33%', cols: 9, x: 30 }, { k: 'B', t: 'No heparin', n: 13, died: 9, left: 1, well: 3, pct: '69%', ci: '95% CI 42 to 87%', cols: 5, x: 556 }];
const MAN = 'M-9.5 17v-15a9.5 9.5 0 0 1 19 0v15z';
define('cvst-heparin', {
  aria: 'Forty people drawn one by one in two groups, and a chart with intervals beside them.',
  caps: [
    'Forty people with clotted brain veins and a bleed.[@Einhaupl1991] After it, 27 got heparin and 13 did not. How many died in each group?',
    'With heparin, 4 of 27 died, and 14 recovered completely.',
    'Without it, 9 of 13 died. The people on the blood thinner did not die more often. They died less often.',
    'But nobody drew lots here: doctors chose, and the sickest may have gone without. Two trials did draw lots.[@Einhaupl1991 @deBruijn1999] Both point the same way. Both are small.',
    'Pooled, the risk of death was a third, but the interval reaches past 1.[@Coutinho2011] The firmest finding is safety: no new symptomatic brain bleed in 79 patients.',
    'Now Sofia. On Day 1 she is drowsy and confused, and the bleed has grown from 24 to 29 mL. The next dose is due. Stop, or go on?',
    f => 'They went on, after the scan, at 20:00. The next morning: 29 mL. Of 174 patients with this clot 35% had bled on arrival; a bleed grew in 7%, and anticoagulants were not associated with it (P = 0.62).[@Shakibajahromi2019]' + (f ? f.verdict() : '')
  ],
  build(ctx) {
    const row = ctx.row(), nar = ctx.narrow, s1 = ctx.svg(820, 500, null, row, nar ? null : '820'), s2 = ctx.svg(596, 500, 'Chart with intervals', row, nar ? null : '596'), guess = [null, null]; let stop = null;
    text(s1, 0, 26, ['One figure is one person']);
    const key = S('g', { 'data-on': '1-4' }, s1); [[C.crim, 'died'], [C.g3, 'recovered in part'], [C.blue, 'recovered completely']].forEach((q, i) => { const X = [20, 114, 322][i]; S('rect', { x: X, y: 478, width: 16, height: 16, fill: q[0] }, key); S('text', { x: X + 24, y: 493, text: q[1] }, key); });
    const groups = GR.map((g, gi) => {
      const G = S('g', { transform: 'translate(' + g.x + ' 0)', 'data-dim': '5-' }, s1); S('text', { x: -10, y: 82, class: 'cvx-t', text: g.t }, G); S('text', { x: -10, y: 108, class: 'cvx-s', text: g.n + ' people' }, G);
      const men = []; for (let i = 0; i < g.n; i++) { const m = S('g', { transform: 'translate(' + (10 + (i % g.cols) * 52) + ' ' + (166 + Math.floor(i / g.cols) * 76) + ') scale(1.3)', style: 'cursor:pointer' }, G); const ring = S('rect', { x: -19, y: -29, width: 38, height: 52, fill: C.navy, 'fill-opacity': .1, stroke: C.navy, 'stroke-width': 1.5, 'stroke-dasharray': '4 4', opacity: 0 }, m), hd = S('circle', { cy: -14, r: 7.5 }, m), bd = S('path', { d: MAN }, m); S('rect', { x: -19, y: -29, width: 38, height: 56, fill: 'transparent' }, m); m.addEventListener('click', () => { if (ctx.step === 0) { guess[gi] = guess[gi] === i + 1 ? i : i + 1; paint(); } }); men.push({ m, ring, hd, bd }); }
      const gt = S('text', { x: -10, y: 384, class: 'cvx-nv', opacity: 0 }, G), res = S('g', { opacity: 0 }, G); S('text', { x: -10, y: 426, class: 'cvx-big', text: g.pct }, res); S('text', { x: 72, y: 416, class: 'cvx-b', text: g.died + ' of ' + g.n + ' died' }, res); S('text', { x: 72, y: 442, class: 'cvx-s', text: g.ci }, res);
      return { g, men, gt, res };
    });
    /* right: before the trials, a promise of what is coming */
    text(s2, 0, 26, ['The worry', ['“So you are thinning the blood', null], ['of someone who is bleeding.”', null], ['Marco, 06:18', 'cvx-s']], { on: '0-2', lh: 30 });
    const why = S('g', { 'data-on': '1-2' }, s2); S('text', { x: 0, y: 198, class: 'cvx-t', text: 'Why it can still help' }, why); [['a clot closes the vein', C.crim], ['pressure rises behind it', C.g3], ['fluid leaks out', C.g3], ['blood follows', C.g3]].forEach((q, i) => { const yy = 244 + i * 62; S('rect', { x: 2, y: yy - 14, width: 16, height: 16, fill: q[1] }, why); S('text', { x: 34, y: yy, class: i ? null : 'cvx-b', text: q[0] }, why); if (i < 3) { S('path', { d: 'M10 ' + (yy + 10) + 'v24', stroke: C.g3, 'stroke-width': 2, fill: 'none' }, why); S('path', { d: F.head(10, yy + 42, Math.PI / 2, 11, 4.6), fill: C.g3 }, why); } }); S('path', { d: 'M356 238H262', stroke: C.blue, 'stroke-width': 2, fill: 'none' }, why); S('path', { d: F.head(252, 238, Math.PI, 13, 5), fill: C.blue }, why); S('text', { x: 366, y: 245, class: 'cvx-bl', text: 'heparin acts here' }, why); S('text', { x: 366, y: 272, class: 'cvx-s', text: 'the clot stops growing' }, why);
    /* trials on one percent axis */
    const T = S('g', { 'data-on': '3-4' }, s2), AX = 236, AW = 262, px = v => AX + AW * v / 70; text(T, 0, 26, ['Trials: drawn by lot']);
    [0, 20, 40, 60].forEach(v => { S('path', { d: 'M' + r1(px(v)) + ' 58V262', class: v ? 'cvx-gr' : 'cvx-ax', 'stroke-dasharray': v ? '2 6' : null }, T); S('text', { x: r1(px(v)), y: 288, 'text-anchor': 'middle', class: 'cvx-s', text: v + '%' }, T); });
    const dumb = []; [{ y: 92, t: ['1991, 20 patients', 'died'], h: [0, 0, 27.8], p: [30, 10.8, 60.3] }, { y: 192, t: ['1999, 59 patients', 'died or dependent'], h: [13.3, 5.3, 29.7], p: [20.7, 9.8, 38.4] }].forEach(r => { S('text', { x: 0, y: r.y + 6, class: 'cvx-b', text: r.t[0] }, T); S('text', { x: 0, y: r.y + 32, class: 'cvx-s', text: r.t[1] }, T); [[r.h, C.blue, 0, 'heparin'], [r.p, C.g3, 40, 'placebo']].forEach(q => { const yy = r.y + q[2], l = S('path', { stroke: q[1], 'stroke-width': 4, fill: 'none' }, T), d = S('circle', { cx: r1(px(q[0][0])), cy: yy, r: 9, fill: q[1], stroke: C.cream, 'stroke-width': 2 }, T), t = S('text', { x: r1(px(q[0][2]) + 10), y: yy + 7, class: q[2] ? 'cvx-s' : 'cvx-bl', text: q[3] + ' ' + Math.round(q[0][0]) + '%' }, T); dumb.push({ q: q[0], yy, l, d, t }); }); });
    /* pooled ratio */
    const P = S('g', { 'data-on': '4' }, s2), lx = v => AX + AW * (Math.log(v) - Math.log(.06)) / (Math.log(2) - Math.log(.06)); text(P, 0, 344, [['Both together, 79 patients', 'cvx-t']]); S('path', { d: 'M' + r1(lx(1)) + ' 374V462', class: 'cvx-ax' }, P); [[.1, '0.1'], [.3, '0.3'], [1, '1']].forEach(q => { S('text', { x: r1(lx(q[0])), y: 490, 'text-anchor': 'middle', class: 'cvx-s', text: q[1] }, P); S('path', { d: 'M' + r1(lx(q[0])) + ' 462v6', class: 'cvx-ax' }, P); }); S('path', { d: 'M' + AX + ' 462H' + (AX + AW), class: 'cvx-ax' }, P);
    const pool = [[.33, .08, 1.21, 'death', 398, '0.33 (0.08 to 1.21)'], [.46, .16, 1.31, 'death or dependence', 440, '0.46 (0.16 to 1.31)']].map(q => { S('text', { x: 0, y: q[4] + 7, class: 'cvx-b', text: q[3] }, P); S('text', { x: 596, y: q[4] + 7, 'text-anchor': 'end', class: 'cvx-s', text: q[5].split(' ')[0] }, P); const l = S('path', { stroke: C.navy, 'stroke-width': 4, fill: 'none' }, P), d = S('path', { fill: C.navy }, P); return { q, l, d }; }); S('text', { x: r1(lx(1)), y: 366, 'text-anchor': 'middle', class: 'cvx-s', text: 'no difference' }, P);
    /* her scans */
    const V = S('g', { 'data-on': '5-' }, s2), hx = h => 60 + h * 9.6, vy = m => 420 - (m - 0) * 10.2; text(V, 0, 26, ['Sofia’s bleed, mL', ['hours after the first scan', 'cvx-s']]);
    [0, 10, 20, 30].forEach(v => { S('path', { d: 'M60 ' + r1(vy(v)) + 'H588', class: v ? 'cvx-gr' : 'cvx-ax', 'stroke-dasharray': v ? '2 6' : null }, V); S('text', { x: 48, y: r1(vy(v) + 7), 'text-anchor': 'end', class: 'cvx-s', text: v }, V); }); [0, 12, 24, 36, 48].forEach(h => { S('path', { d: 'M' + r1(hx(h)) + ' 420v7', class: 'cvx-ax' }, V); S('text', { x: r1(hx(h)), y: 449, 'text-anchor': 'middle', class: 'cvx-s', text: h }, V); });
    const PT = [[0, 24, 'day 0, 04:10'], [38.2, 29, 'day 1, 18:20'], [52.3, 29, 'day 2']], vl = S('path', { stroke: C.crim, 'stroke-width': 4, fill: 'none', 'stroke-linejoin': 'round' }, V), vd = PT.map(p => S('circle', { cx: r1(hx(p[0])), cy: r1(vy(p[1])), r: 8, fill: C.crim, stroke: C.cream, 'stroke-width': 2 }, V)); [[0, 24, 12, 'start', '24'], [38.2, 29, 0, 'middle', '29'], [52.3, 29, 0, 'middle', '29']].forEach((q, i) => S('text', { x: r1(hx(q[0]) + q[2]), y: r1(vy(q[1]) - 18), 'text-anchor': q[3], class: 'cvx-c', text: q[4], 'data-on': i === 2 ? '6' : null }, V));
    /* every dose, 12 hours apart: 06:25, 18:25, 06:25, then 20:00 after the scan, 08:00 */
    const dose = [2.25, 14.25, 26.25, 39.8, 51.8].map((h, i) => { const g = S('g', { 'data-on': i > 2 ? '6' : null }, V); S('path', { d: 'M' + r1(hx(h)) + ' 416l-7 -14h14z', fill: C.blue }, g); return g; }); void dose; S('path', { d: 'M' + r1(hx(38.25) - 7) + ' 402h14l-7 14z', fill: 'none', stroke: C.blue, 'stroke-width': 2, 'data-on': '5' }, V); S('text', { x: 60, y: 485, class: 'cvx-bl', text: 'enoxaparin, 70 mg each' }, V); S('path', { d: 'M46 486l-7 -14h14z', fill: C.blue }, V); text(V, hx(38.25), 392, [['due now', 'cvx-bl']], { on: '5', a: 'middle' }); [[0, 'GCS 15', 14, 'start', null], [38.2, 'GCS 13', 0, 'middle', null], [52.3, 'GCS 15', 34, 'end', '6']].forEach((q, i) => S('text', { x: r1(hx(q[0]) + q[2]), y: r1(vy(i ? 29 : 24) + 32), 'text-anchor': q[3], class: 'cvx-s', text: q[1], 'data-on': q[4] }, V));

    const pal = [C.crim, C.g3, C.blue];
    function paint() { groups.forEach((G, i) => { const n = guess[i], show = ctx.step <= 2 && n != null; G.men.forEach((m, j) => m.ring.setAttribute('opacity', show && j < n ? 1 : 0)); G.gt.textContent = n == null ? '' : 'your guess: ' + n + ' died'; G.gt.setAttribute('opacity', show ? 1 : 0); }); }
    function draw(v) {
      groups.forEach((G, i) => { const g = G.g, r = v['r' + i] * (g.n + 3); G.men.forEach((m, j) => { const on = r > j + 1, c = on ? (j < g.died ? pal[0] : j < g.died + g.left ? pal[1] : pal[2]) : C.g2; m.hd.setAttribute('fill', c); m.bd.setAttribute('fill', c); }); G.res.setAttribute('opacity', clamp((v['r' + i] - .85) * 7, 0, 1)); });
      const t = v.t; dumb.forEach(d => { const a = lerp(d.q[0], d.q[1], t), b = lerp(d.q[0], d.q[2], t); d.l.setAttribute('d', 'M' + r1(px(a)) + ' ' + d.yy + 'H' + r1(px(b))); d.t.setAttribute('opacity', clamp((t - .7) * 4, 0, 1)); });
      pool.forEach(p => { const q = p.q, X = lx(q[0]); p.l.setAttribute('d', 'M' + r1(lx(Math.exp(lerp(Math.log(q[0]), Math.log(q[1]), v.p)))) + ' ' + q[4] + 'H' + r1(lx(Math.exp(lerp(Math.log(q[0]), Math.log(q[2]), v.p))))); p.d.setAttribute('d', 'M' + r1(X - 13) + ' ' + q[4] + 'l13 -10l13 10l-13 10z'); });
      const s = v.s, pts = [[hx(0), vy(24)]]; if (s > 0) pts.push([hx(lerp(0, 38.2, clamp(s, 0, 1))), vy(lerp(24, 29, clamp(s, 0, 1)))]); if (s > 1) pts.push([hx(lerp(38.2, 52.3, s - 1)), vy(29)]); vl.setAttribute('d', F.poly(pts)); vd[1].setAttribute('opacity', s >= .98 ? 1 : 0); vd[2].setAttribute('opacity', s >= 1.98 ? 1 : 0);
    }
    const M = Motion(ctx.el, draw);
    function tools(n) {
      ctx.clearTools();
      if (n === 0) GR.forEach((g, i) => { ctx.range(i ? 'without' : 'Died with heparin', { min: 0, max: g.n, value: guess[i] == null ? 0 : guess[i], fmt: v => String(v) }, v => { guess[i] = v; paint(); }); });
      if (n === 5) [['stop', 'Stop it'], ['go', 'Go on']].forEach(q => { const b = ctx.button(q[1], () => { stop = q[0]; tools(5); }); b.setAttribute('aria-pressed', String(stop === q[0])); });
    }
    return {
      go(n, now) { M.to({ r0: n >= 1 ? 1 : 0, r1: n >= 2 ? 1 : 0, t: n >= 3 ? 1 : 0, p: n >= 4 ? 1 : 0, s: n >= 6 ? 2 : n >= 5 ? 1 : 0 }, { now, ms: { r0: 1400, r1: 1000, s: 1000, _: 900 }, ease: 'lin' }); tools(n); paint(); },
      verdict() { return stop === 'go' ? ' As you did.' : stop === 'stop' ? ' Stopping would have left the block in place.' : ''; },
      stop() { M.stop(); }
    };
  }
});
})();

/* ================================================================ cvst-disc: the swollen disc (grade it), why the blind spot grows, and what each visit checks
   Drawn as a red-free photograph of the right eye, zoomed on the disc: temporal side on the left, nose on the right.
   Grades after the modified Frisen scale (Frisen 1982, Scott 2010). Her values: fact sheet section 6. */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, H, set, text, lead, Motion, lerp, clamp, smooth, mix, r1, define } = F, PI = Math.PI;
const COL = { ret: '#98A5B2', rim: '#75859A', fib: '#C6CFD8', halo: '#E7ECF0', disc: '#F3EFE6', cup: '#FFFFFF', vein: '#132C4B', art: '#3F5F82' };
/* vessels of the right disc, from the middle of the disc outward; w = width; at = grade at which it is lost at the edge; on = lost on the disc */
const VES = [
  { v: 1, w: 9, at: 2.75, on: 4.5, p: [[10, -2], [11, -34], [0, -72], [-28, -124], [-70, -176], [-118, -226]] }, { v: 0, w: 6.5, at: 4.4, on: 4.7, p: [[4, -4], [-3, -30], [-20, -62], [-56, -106], [-108, -150], [-172, -196]] },
  { v: 1, w: 9, at: 4.3, on: 4.6, p: [[10, 4], [8, 38], [-8, 74], [-42, 122], [-92, 168], [-150, 214]] }, { v: 0, w: 6.5, at: 3.5, on: 3.45, p: [[4, 5], [-6, 30], [-28, 62], [-68, 100], [-124, 134], [-196, 166]] },
  { v: 1, w: 8, at: 4.5, on: 4.7, p: [[13, 0], [30, -22], [56, -48], [98, -80], [152, -108], [220, -134]] }, { v: 0, w: 5.5, at: 4.2, on: 4.7, p: [[9, -4], [20, -30], [36, -62], [66, -104], [108, -146], [158, -188]] },
  { v: 1, w: 8, at: 4.5, on: 4.7, p: [[13, 3], [32, 22], [60, 44], [104, 70], [160, 92], [226, 110]] }, { v: 0, w: 5.5, at: 2.85, on: 4.6, p: [[9, 5], [22, 32], [40, 64], [72, 106], [112, 148], [160, 194]] }
];
const TWIG = [[[-28, -124], [-22, -168], [-30, -226]], [[-56, -106], [-100, -112], [-154, -104], [-214, -82]], [[-68, 100], [-112, 102], [-164, 90], [-220, 66]], [[98, -80], [128, -120], [150, -176]], [[104, 70], [136, 112], [158, 160]], [[-58, -8], [-104, -14], [-156, -8], [-214, -18]], [[58, 6], [100, 4], [156, -8], [220, -12]]];
const FLAME = { R: [[-38, 1.24, 1], [128, 1.2, .86]], L: [[-52, 1.22, .95], [34, 1.26, .8], [146, 1.2, .9]] };
const R0 = 60;
/* one fundus; returns set(grade, hemorrhage 0..1) */
function fundus(up, o) {
  const id = 'cvf' + Math.random().toString(36).slice(2, 8), g = S('g', { transform: (o.at ? 'translate(' + o.at + ') ' : '') + 'scale(' + (o.k || 1) + ')' }, up), df = S('defs', {}, g), RV = 214, rnd = F.rng(9), mini = !!o.mini;
  const rg = S('radialGradient', { id: id + 'r', cx: '48%', cy: '50%', r: '56%' }, df); [[0, '#A9B5C0'], [.55, COL.ret], [1, COL.rim]].forEach(q => S('stop', { offset: q[0], 'stop-color': q[1] }, rg));
  const bl = (n, s) => { const f = S('filter', { id: id + n, x: '-30%', y: '-30%', width: '160%', height: '160%' }, df); S('feGaussianBlur', { stdDeviation: s }, f); return 'url(#' + id + n + ')'; }, B1 = bl('a', 6), B2 = bl('b', 2.6);
  const cp = S('clipPath', { id: id + 'c' }, df); S('circle', { r: RV }, cp); const w = S('g', { 'clip-path': 'url(#' + id + 'c)' }, g), eye = S('g', { transform: o.eye === 'L' ? 'scale(-1 1)' : null }, w);
  S('circle', { r: RV + 2, fill: 'url(#' + id + 'r)' }, eye);
  /* nerve fiber striations: straight on the nasal side, arching above and below the fovea on the temporal side */
  if (!mini) { let d = ''; for (let i = 0; i < 150; i++) { const a = i / 150 * 2 * PI + (rnd() - .5) * .03, c = Math.cos(a), s = Math.sin(a), r0 = R0 * (1.02 + rnd() * .1), r2 = R0 * (1.7 + rnd() * 1.7), bend = c < 0 ? -.55 * c * Math.sign(s) : 0, p = [r0 * c, r0 * s], m = [lerp(r0, r2, .5) * Math.cos(a + bend * .22 * (c < 0 ? 1 : 0)), lerp(r0, r2, .5) * Math.sin(a + bend * .22)], q = [r2 * Math.cos(a + bend * .5), r2 * Math.sin(a + bend * .5)]; d += 'M' + r1(p[0]) + ' ' + r1(p[1]) + 'Q' + r1(m[0]) + ' ' + r1(m[1]) + ' ' + r1(q[0]) + ' ' + r1(q[1]); } S('path', { d, stroke: COL.fib, 'stroke-width': 1.3, opacity: .5, fill: 'none' }, eye); }
  const shade = S('path', { fill: '#5F7187', opacity: 0, filter: B1 }, eye), disc = S('ellipse', { rx: R0 * .94, ry: R0, fill: COL.disc }, eye), cup = S('ellipse', { cx: -3, rx: R0 * .36, ry: R0 * .4, fill: COL.cup }, eye);
  const arc = (a0, a1) => { const p = []; for (let i = 0; i <= 24; i++) { const a = (a0 + (a1 - a0) * i / 24) * PI / 180; p.push([R0 * .94 * Math.cos(a), R0 * Math.sin(a)]); } return S('path', { d: F.poly(p), stroke: '#4B627C', 'stroke-width': mini ? 4 : 2.2, fill: 'none', 'stroke-linecap': 'round' }, eye); }, eT = arc(140, 220), eN = arc(-140, 140);
  const halo = S('path', { fill: COL.halo, filter: B1 }, eye), vg = S('g', {}, eye), line = (p, c, wd, u) => S('path', { d: F.spline(p), stroke: c, 'stroke-width': wd, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, u || vg);
  if (!mini) TWIG.forEach((p, i) => line(p, i % 2 ? COL.art : COL.vein, 3)); const ve = VES.map(v => { const tr = new F.Track(F.sample(v.p, false, 14)); let sE = 0, sO = 0; for (let s = 0; s < tr.len; s += 2) { const q = tr.at(s), r = Math.hypot(q[0] / .94, q[1]); if (r < R0 * .97) sE = s; if (r < R0 * 1.62) sO = s; } return { v, tr, sE, sO, e: line(v.p, v.v ? COL.vein : COL.art, v.w), hi: v.v || mini ? null : line(v.p, '#8FA6BD', 1.6) }; });
  /* fog over the vessels: at the edge, then on the disc */
  const fog = S('g', { filter: B2 }, eye); ve.forEach(q => { const wd = q.v.w + 13; q.f1 = S('path', { d: F.poly(q.tr.part(q.sE - 5, q.sO)), stroke: COL.halo, 'stroke-width': wd, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, fog); q.f2 = S('path', { d: F.poly(q.tr.part(q.sE * .22, q.sE)), stroke: '#EEF0EF', 'stroke-width': wd, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, fog); });
  const dome = S('ellipse', { rx: R0 * 1.12, ry: R0 * 1.16, fill: COL.halo, filter: B1, opacity: 0 }, eye);
  const fr = []; if (!mini) { const fg = S('g', { stroke: '#F4F6F7', 'stroke-width': 2, 'stroke-linecap': 'round', fill: 'none' }, eye); for (let i = 0; i < 96; i++) fr.push({ a: i / 96 * 2 * PI + (rnd() - .5) * .05, k: .55 + rnd() * .6, e: S('path', {}, fg) }); }
  const hem = S('g', { fill: C.crim, stroke: C.crimD, 'stroke-width': 1 }, eye); (FLAME[o.eye || 'R']).forEach(h => { const a = h[0] * PI / 180, q = S('g', { transform: 'rotate(' + h[0] + ') translate(' + r1(R0 * h[1]) + ' 0) scale(' + h[2] * (mini ? 1.4 : 1) + ')' }, hem); void a; S('path', { d: 'M-14 0C-6 -9 10 -10 34 -7C22 -4 26 -2 40 1C26 3 24 4 32 9C12 9 -6 9 -14 0Z' }, q); });
  S('circle', { r: RV, fill: 'none', stroke: C.slate, 'stroke-width': (o.k || 1) < .6 ? 4 : 2 }, g);
  const tab = (a, x) => { const i = clamp(Math.floor(x), 0, 4), t = x - i; return lerp(a[i], a[i + 1], t); }, wob = []; for (let i = 0; i < 72; i++) wob.push(.5 * Math.sin(i * .9) + .3 * Math.sin(i * 2.3 + 1) + .5 * (rnd() - .5));
  return { g, node: hem, set(x, hm) {
    const ext = tab([.0, .30, .46, .70, .84, 1.0], x), op = tab([0, .72, .84, .92, .96, 1], x), gap = 1 - smooth(1.05, 1.9, x), fringe = tab([0, .02, .05, .17, .17, .15], x), pts = [], sh = [];
    const out = a => { const t = Math.cos(a), c = 1 - gap * smooth(.62, .93, -t), i = Math.round(((a + 4 * PI) % (2 * PI)) / (2 * PI) * 72) % 72; return R0 * (1 + ext * c + fringe * wob[i] * c) * (c < .02 ? .9 : 1); };
    for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI, r = out(a); pts.push([r * Math.cos(a), r * Math.sin(a)]); sh.push([(r + 12) * Math.cos(a) + 5, (r + 12) * Math.sin(a) + 7]); }
    halo.setAttribute('d', F.spline(pts, true)); halo.setAttribute('opacity', r1(op * 100) / 100); shade.setAttribute('d', F.spline(sh, true)); shade.setAttribute('opacity', (.55 * smooth(1.4, 4, x)).toFixed(2));
    eN.setAttribute('opacity', (1 - smooth(.25, .95, x)).toFixed(2)); eT.setAttribute('opacity', (1 - smooth(1.2, 1.95, x)).toFixed(2)); const k = 1 + .16 * smooth(1.5, 5, x); set(disc, { rx: r1(R0 * .94 * k), ry: r1(R0 * k), opacity: (1 - .45 * smooth(2.6, 4.6, x)).toFixed(2) }); cup.setAttribute('opacity', (1 - smooth(2.9, 4, x)).toFixed(2)); dome.setAttribute('opacity', smooth(4.15, 4.95, x).toFixed(2));
    ve.forEach(q => { const w2 = q.v.v ? q.v.w * (1 + .34 * smooth(1, 4, x)) : q.v.w; q.e.setAttribute('stroke-width', r1(w2)); q.f1.setAttribute('opacity', smooth(q.v.at - .45, q.v.at + .1, x).toFixed(2)); q.f2.setAttribute('opacity', smooth(q.v.on - .4, q.v.on + .15, x).toFixed(2)); });
    fr.forEach(f => { const r = out(f.a), a = f.a, r0 = R0 * lerp(1.0, .9, smooth(2, 5, x)), rr = lerp(r0, r, f.k * 1.08); f.e.setAttribute('d', 'M' + r1(r0 * Math.cos(a)) + ' ' + r1(r0 * Math.sin(a)) + 'L' + r1(rr * Math.cos(a)) + ' ' + r1(rr * Math.sin(a))); f.e.setAttribute('opacity', r - r0 < 4 ? 0 : (.75 * smooth(.3, 1.2, x)).toFixed(2)); });
    hem.setAttribute('opacity', hm == null ? 0 : hm);
  } };
}
/* the nerve head cut lengthwise: s = swelling 0..1. Box 500 x 430, middle of the nerve at x = 250. Fibers from the edge of the retina lie deep and leave at the rim of the nerve */
function section(up) {
  const g = S('g', {}, up), CX = 250, P = (f, o) => S('path', Object.assign({ fill: f, 'stroke-linejoin': 'round' }, o || {}), g), two = f => [0, 1].map(f), line = (c, w) => P('none', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' });
  const csf = two(() => P(mix('sky', 'white', .45))), dura = two(() => line(C.slate, 4)), scl = two(() => P(mix('g1', 'white', .35), { stroke: C.g3, 'stroke-width': 1.5 })), cho = two(() => P(C.g2)), ner = P(mix('g1', 'cream', .3)), nrl = two(() => line(C.slate, 2)), ret = P(mix('g1', 'white', .3)), ax = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) ax.push({ k, i, e: line(mix('g3', 'cream', .2), 2.4) });
  const rpe = two(() => line(C.navy, 6)), top = line(C.slate, 2.2), lam = line(C.slate, 3), dots = ax.map(() => [0, 1, 2, 3, 4, 5].map(() => S('circle', { r: 3.6, fill: C.blue }, g))), arr = two(() => P(C.crim, { opacity: 0, stroke: C.crim, 'stroke-width': 3 })); let tr = [], sw = 0, ph = 0;
  const api = { g, gap: 48, top: 150, set(s) {
    sw = s; const surf = d => { d = Math.abs(d); return 152 - 88 * s * Math.exp(-Math.pow(d / (66 + 22 * s), 2)) - 9 * (1 - s) * Math.exp(-Math.pow((d - 58) / 26, 2)) + 40 * Math.max(0, 1 - 1.5 * s) * (1 - smooth(8, 46, d)); };
    const gap = 48 + 40 * s, lift = d => 26 * s * Math.exp(-Math.pow((d - gap) / 34, 2)), base = d => 204 - lift(d), sg = 13 + 20 * s, yl = 226 - 10 * s, X = (k, d) => CX + (k ? d : -d), tp = []; api.gap = gap; api.top = surf(0);
    for (let x = 0; x <= 500; x += 5) tp.push([x, surf(x - CX)]); top.setAttribute('d', F.poly(tp)); const bt = k => { const o = []; for (let d = 250; d > gap; d -= 8) o.push([X(k, d), base(d)]); o.push([X(k, gap), base(gap)]); return o; }; ret.setAttribute('d', F.poly(tp.concat(bt(1), [[X(1, 50), yl]], [[X(0, 50), yl]], bt(0).reverse()), true));
    two((_, k) => {
      rpe[k].setAttribute('d', F.poly(bt(k))); cho[k].setAttribute('d', F.poly([[X(k, 250), 207], [X(k, 50), 207], [X(k, 52), 221], [X(k, 250), 221]], true)); scl[k].setAttribute('d', F.poly([[X(k, 250), 221], [X(k, 52), 221], [X(k, 58), 246], [X(k, 62 + sg), 262], [X(k, 250), 266]], true));
      csf[k].setAttribute('d', F.spline([[X(k, 57), 246, 1], [X(k, 60 + sg * .7), 262], [X(k, 62 + sg), 296], [X(k, 62 + sg), 430, 1], [X(k, 56), 430, 1], [X(k, 56), 300]], true)); dura[k].setAttribute('d', F.spline([[X(k, 60), 252, 1], [X(k, 62 + sg * .8), 268], [X(k, 64 + sg), 300], [X(k, 64 + sg), 428]])); nrl[k].setAttribute('d', 'M' + X(k, 50) + ' ' + r1(yl) + 'C' + X(k, 52) + ' 262 ' + X(k, 56) + ' 280 ' + X(k, 56) + ' 304V430');
      const ax_ = X(k, 60 + sg / 2); arr[k].setAttribute('d', 'M' + r1(ax_) + ' 372V312' + F.head(ax_, 298, -PI / 2, 18, 7)); arr[k].setAttribute('opacity', smooth(.05, .3, s).toFixed(2));
    });
    ner.setAttribute('d', 'M' + X(0, 50) + ' ' + r1(yl) + 'C' + X(0, 52) + ' 262 ' + X(0, 56) + ' 280 ' + X(0, 56) + ' 304V430H' + X(1, 56) + 'V304C' + X(1, 56) + ' 280 ' + X(1, 52) + ' 262 ' + X(1, 50) + ' ' + r1(yl) + 'Z');
    const q = (dy, b) => 'M' + X(0, 50) + ' ' + r1(yl + dy) + 'Q' + CX + ' ' + r1(yl + dy + 11 - 26 * s) + ' ' + X(1, 50) + ' ' + r1(yl + dy); lam.setAttribute('d', q(3) + q(15));
    tr = ax.map(a => { const k = a.k, i = a.i, xi = 7 + i * 10, dp = 8 + i * (5.5 + 3 * s), at = d => [X(k, d), surf(d) + dp], tn = xi + 20 + 14 * s, p = [at(248), at(190), at(140), at(108), at(Math.max(tn + 16, 84 - i * 2)), at(tn), [X(k, xi + 5), lerp(surf(tn) + dp, yl, .62)], [X(k, xi), yl + 12], [X(k, xi + 1), 310], [X(k, xi + 2), 428]]; a.e.setAttribute('d', F.spline(p)); a.e.setAttribute('stroke-width', r1(2.4 + 1.8 * s)); return new F.Track(F.sample(p, false, 8)); }); api.tick(0);
  }, tick(dt) { ph = (ph + dt * .11) % 1; tr.forEach((t, j) => dots[j].forEach((c, n) => { const u = ((n + (j * .37)) / 6 + ph) % 1, stall = .6, q = lerp(u, u < .8 ? stall * Math.pow(u / .8, .62) : stall + (u - .8) / .2 * (1 - stall), sw), p = t.at(q * t.len); set(c, { cx: r1(p[0]), cy: r1(p[1]) }); })); } };
  return api;
}
const SCALE = [['0', 'sharp edge'], ['1', 'a C of haze,', 'temple side clear'], ['2', 'haze all round,', 'vessels all seen'], ['3', 'a vessel lost', 'at the edge'], ['4', 'a vessel lost', 'on the disc'], ['5', 'every vessel', 'lost']];
const VIS = { t: ['Day 0', 'Day 3', 'Day 9', 'Week 6', 'Month 3', 'Month 6'], g: [3, 3, 2, 1, 0, 0], h: [1, 1, .45, 0, 0, 0], rows: [['Fiber layer, µm', '', '238 / 256', '192 / 208', '121 / 127', '97 / 98', '95 / 96'], ['Visual field, dB', '', '−3.2 / −4.1', '−2.6 / −3.3', '−1.4 / −1.9', '−0.8 / −1.1', '−0.6 / −0.9'], ['Acuity', '20/25 both', '20/25 both', '20/20, 20/25', '20/20 both', '20/20 both', '20/20 both'], ['Abduction', '−1 / −2', '0 / −1', '0 / −1', 'full', 'full', 'full']] };
define('cvst-disc', {
  aria: 'The optic disc of a right eye as in a red-free photograph, and drawings that explain it.',
  caps: [
    'A normal right eye. The edge of the disc is sharp, and every vessel can be followed across it. In the cut, the nerve leaves the eye inside a sleeve of brain fluid.',
    'Pressure in the head is pressure in the sleeve. At the sieve behind the eye the traffic inside the nerve fibers stalls,[@Frisen1982] and they swell: the disc rises and its edge blurs.',
    'The scale runs from 0 to 5.[@Frisen1982 @Scott2010] Read the edge first, then follow the vessels. Pick a grade to see it large.',
    'Her right eye at 05:15. Which grade is it?',
    f => '<b>Grade 3.</b> Haze all round, and two vessels vanish as they cross the edge. On the disc itself each one can still be followed, so it is not a 4. Two small flame-shaped bleeds.' + (f ? f.verdict() : ''),
    'The disc has no light receptors. Swollen, it pushes the retina aside and out of focus, so the blind spot grows. Part of the loss is only blur: a plus lens shrank it in five of six patients.[@Corbett1988]',
    'What each visit checks, right eye and left. By month 3 the discs are flat. A flat disc can mean healing or dead fibers: the visual field tells which, and hers came back.'
  ],
  build(ctx) {
    const row = ctx.row(), nar = ctx.narrow, s1 = ctx.svg(440, 500, 'Optic disc of a right eye', row, nar ? null : '440'), s2 = ctx.svg(980, 500, 'Explanation of the disc', row, nar ? null : '980'); if (nar) s1.parentNode.style.maxWidth = '30em';
    const big = fundus(s1, { at: '220 238', eye: 'R' }), n1 = text(s1, 220, 484, [['', 'cvx-nv']], { a: 'middle' }).firstChild; S('text', { x: 6, y: 484, class: 'cvx-s', text: 'temple' }, s1); S('text', { x: 434, y: 484, 'text-anchor': 'end', class: 'cvx-s', text: 'nose' }, s1);
    const arrow = (x, y, a, on) => { const g = S('g', { 'data-on': on }, s1), c = Math.cos(a), n = Math.sin(a), d = 'M' + r1(x + c * 74) + ' ' + r1(y + n * 74) + 'L' + r1(x + c * 14) + ' ' + r1(y + n * 14); S('path', { d, stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, g); S('path', { d: F.head(x + c * 2, y + n * 2, a + PI, 24, 11), fill: '#fff' }, g); S('path', { d, stroke: C.navy, 'stroke-width': 3.5, fill: 'none' }, g); S('path', { d: F.head(x + c * 6, y + n * 6, a + PI, 17, 7), fill: C.navy }, g); }; arrow(220 - 6, 238 - 86, -PI * .27, '4'); arrow(220 + 50, 238 + 80, PI * .36, '4');
    /* cut through the nerve head, its words, the field */
    const gc = S('g', { 'data-on': '0-1,5', transform: 'translate(20 36)' }, s2), cut = section(gc); text(s2, 20, 26, ['The nerve head, cut lengthwise'], { on: '0-1,5' });
    const wd = S('g', { 'data-on': '0-1' }, s2); [[196, 505, 'Retina', 'a sheet of nerve fibers on top'], [241, 512, 'Light receptors', 'they stop at the edge of the disc'], [266, 318, 'The sieve', 'where fibers leave the eye'], [372, 356, 'Sleeve of brain fluid', 'one space with the fluid of the head'], [440, 300, 'Optic nerve', 'to the brain']].forEach((q, i) => { const y = 92 + i * 82; lead(wd, q[1], q[0], 566, y - 6); text(wd, 576, y, [q[2], [q[3], 'cvx-s']]); });
    const gf = S('g', { 'data-on': '5' }, s2), fx = 770, fy = 256, fr = 176, dg = fr / 30; text(s2, 580, 26, ['What the right eye sees'], { on: '5' }); S('circle', { cx: fx, cy: fy, r: fr, fill: mix('g1', 'white', .45), stroke: C.slate, 'stroke-width': 2 }, gf); [10, 20].forEach(d => S('circle', { cx: fx, cy: fy, r: d * dg, fill: 'none', stroke: C.g2, 'stroke-width': 1.5 }, gf)); S('path', { d: 'M' + (fx - fr) + ' ' + fy + 'h' + 2 * fr + 'M' + fx + ' ' + (fy - fr) + 'v' + 2 * fr, stroke: C.g2, 'stroke-width': 1.5 }, gf); S('path', { d: 'M' + (fx - 9) + ' ' + fy + 'h18m-9 -9v18', stroke: C.ink, 'stroke-width': 3 }, gf);
    const bs = S('ellipse', { cx: fx + 15.5 * dg, cy: fy + 1.5 * dg, fill: C.navy }, gf); S('ellipse', { cx: fx + 15.5 * dg, cy: fy + 1.5 * dg, rx: 2.75 * dg, ry: 3.75 * dg, fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, gf); [[10, '10°'], [20, '20°']].forEach(q => S('text', { x: fx - q[0] * dg + 4, y: fy - 6, class: 'cvx-s', text: q[1] }, gf)); S('text', { x: fx + 15.5 * dg, y: fy + 74, 'text-anchor': 'middle', class: 'cvx-nv', text: 'blind spot' }, gf); S('text', { x: fx - fr, y: 470, class: 'cvx-s', text: 'nose' }, gf); S('text', { x: fx + fr, y: 470, 'text-anchor': 'end', class: 'cvx-s', text: 'temple' }, gf); S('text', { x: fx, y: 470, 'text-anchor': 'middle', class: 'cvx-s', text: 'dashed: normal size' }, gf);
    const br = S('path', { stroke: C.crim, 'stroke-width': 3, fill: 'none', 'data-on': '5' }, s2), brT = S('text', { 'text-anchor': 'middle', class: 'cvx-c', text: 'no receptors in place', 'data-on': '5' }, s2);
    /* the scale */
    const gs = S('g', { 'data-on': '2-4' }, s2), th = SCALE.map((q, i) => { const X = 86 + i * 163, g = S('g', { style: 'cursor:pointer;transition:opacity .4s ease' }, gs), f = fundus(g, { at: X + ' 160', k: .335, mini: true, eye: 'R' }); f.set(i, 0); const nm = S('text', { x: X, y: 72, 'text-anchor': 'middle', class: 'cvx-big', text: q[0] }, g); q.slice(1).forEach((t, j) => S('text', { x: X, y: 262 + j * 27, 'text-anchor': 'middle', text: t }, g)); const bar = S('path', { d: 'M' + (X - 66) + ' 320h132', stroke: C.navy, 'stroke-width': 3, opacity: 0 }, g); g.addEventListener('click', () => pick(i)); return { g, bar, nm }; }); text(gs, 14, 26, ['Modified Frisén scale']);
    text(gs, 14, 380, ['How to read it', ['First the edge: is there haze, and does it go all the way round?', null], ['Then each large vessel: can you follow it out over the edge, and in to the middle?', null]], { lh: 30 });
    /* the visits */
    const gv = S('g', { 'data-on': '6' }, s2), cx = i => 262 + i * 130, band = S('rect', { y: 10, width: 126, height: 438, fill: C.band }, gv), bt2 = S('path', { stroke: C.navy, 'stroke-width': 3 }, gv); S('path', { d: 'M14 8H976M14 450H976', stroke: C.navy, 'stroke-width': 3 }, gv); VIS.t.forEach((t, i) => { S('text', { x: cx(i), y: 40, 'text-anchor': 'middle', class: 'cvx-nv', text: t }, gv); const f = fundus(gv, { at: cx(i) + ' 104', k: .225, mini: true, eye: 'R' }); f.set(VIS.g[i], VIS.h[i]); S('text', { x: cx(i), y: 182, 'text-anchor': 'middle', class: 'cvx-b', text: String(VIS.g[i]) }, gv); const hz = S('rect', { x: cx(i) - 63, y: 10, width: 126, height: 438, fill: 'transparent', style: 'cursor:pointer' }, gv); hz.addEventListener('click', () => visit(i)); });
    S('text', { x: 14, y: 182, class: 'cvx-b', text: 'Disc, grade' }, gv); VIS.rows.forEach((r, j) => { const y = 238 + j * 62; S('path', { d: 'M14 ' + (y - 38) + 'H976', class: 'cvx-gr' }, gv); r.forEach((t, i) => S('text', { x: i ? cx(i - 1) : 14, y, 'text-anchor': i ? 'middle' : 'start', class: i ? null : 'cvx-b', style: 'pointer-events:none', text: t || '–' }, gv)); });

    let want = null, seen = 2.6, day = 5;
    const at = v => { const i = clamp(Math.floor(v), 0, 4), t = v - i; return [lerp(VIS.g[i], VIS.g[i + 1], t), lerp(VIS.h[i], VIS.h[i + 1], t)]; };
    function draw(v) {
      const six = ctx.step === 6, q = six ? at(v.day) : [v.g, v.h]; big.set(q[0], q[1]); const s = [0, .16, .38, .64, .85, 1], i = clamp(Math.floor(v.g), 0, 4); cut.set(lerp(s[i], s[i + 1], v.g - i) * v.sw); const e = 1 + .34 * v.g * v.sw; set(bs, { rx: r1(2.75 * dg * e), ry: r1(3.75 * dg * e) });
      const x0 = 20 + 250 - cut.gap, x1 = 20 + 250 + cut.gap, y = 36 + cut.top - 30; br.setAttribute('d', 'M' + r1(x0) + ' ' + r1(y + 12) + 'v-12H' + r1(x1) + 'v12'); set(brT, { x: 270, y: r1(y - 12) }); const bx = cx(v.day) - 63; band.setAttribute('x', r1(bx)); bt2.setAttribute('d', 'M' + r1(bx) + ' 9h126');
    }
    const M = Motion(ctx.el, draw), L = F.Loop(ctx.el, dt => cut.tick(dt));
    function pick(i) { if (ctx.step === 3) { want = want === i ? null : i; tools(3); } else if (ctx.step === 2) { seen = i; n1.textContent = 'grade ' + i; M.to({ g: i, h: 0 }, { ms: 700 }); tools(2); } }
    function visit(i) { day = i; M.to({ day: i }, { ms: 700 }); tools(6); }
    function tools(n) {
      ctx.clearTools(); const seg = (lab, items, on, fn) => { if (lab) ctx.label(lab); items.forEach((t, i) => { const b = ctx.button(t, () => fn(i)); b.setAttribute('aria-pressed', String(on(i))); }); };
      if (n === 2) seg('Grade', ['0', '1', '2', '3', '4', '5'], i => seen === i, pick); if (n === 3) seg('It is grade', ['0', '1', '2', '3', '4', '5'], i => want === i, pick); if (n === 6) seg('', VIS.t, i => day === i, visit);
      if (n === 1) { const r = ctx.range('Pressure', { min: 0, max: 100, value: Math.round((M.v.g == null ? 2.6 : 2.6) * 20), fmt: v => (v < 8 ? 'normal' : v < 55 ? 'raised' : 'high') }, v => M.to({ g: v / 20, sw: 1 }, { now: true })); void r; }
      th.forEach((t, i) => { t.g.style.opacity = n === 4 && i !== 3 ? .4 : 1; t.bar.setAttribute('opacity', (n === 4 && i === 3) || (n === 3 && want === i) || (n === 2 && seen === i) ? 1 : 0); });
    }
    return {
      go(n, now) {
        const G = [0, 2.6, 2, 3, 3, 3, 0][n], t = { g: G, h: n >= 3 && n < 6 ? 1 : 0, sw: 1, day: n === 6 ? 5 : 0 }; if (n === 2) seen = 2; day = 5; if (n === 6 && !now) M.to({ day: 0 }, { now: true });
        M.to(t, { now, ms: { day: 3200, g: 1300, _: 700 }, ease: n === 6 ? 'lin' : 'io' }); if (n === 0 || n === 1 || n === 5) L.start(); else L.stop(); tools(n); n1.textContent = ['normal', 'pressure raised', 'grade ' + seen, 'her right eye', 'her right eye', 'her right eye', 'her right eye'][n];
      },
      verdict() { return want == null ? '' : want === 3 ? ' You had it.' : ' You said ' + want + '.'; },
      stop() { M.stop(); L.kill(); }
    };
  }
});
F.fundus = fundus;
/* the two discs for the chart: options grade (0 to 5, one number or {R, L}), hem (true draws her flame hemorrhages: right 2, left 3), eyes ["R","L"], names false */
F.define('cvst-fundus', {
  aria: 'The optic discs as the ophthalmoscope shows them.', wide: 100,
  caps: ['Look at the edge of the disc first. Then follow each vessel across it.'],
  build(ctx) {
    const o = ctx.opts, eyes = o.eyes || ['R', 'L'], gr = e => o.grade == null ? 3 : typeof o.grade === 'object' ? o.grade[e] : +o.grade, w = 470, s = ctx.svg(w * eyes.length - 30, o.names === false ? 440 : 476, 'Optic discs');
    eyes.forEach((e, i) => { fundus(s, { at: (220 + i * w) + ' 220', eye: e }).set(gr(e), o.hem === false ? 0 : 1); if (o.names !== false) F.text(s, 220 + i * w, 468, [[e === 'R' ? 'Right eye' : 'Left eye', 'cvx-nv']], { a: 'middle' }); });
    return { go() { }, stop() { } };
  }
});
})();

/* ================================================================ cvst-blind: find your own blind spot, then see how large hers is (everyone does this with one eye)
   The dot runs down a line 8 degrees below the horizontal, which passes through the middle of the blind spot of a right eye from any seat.
   Place of the spot: 14.3 degrees out, 2.1 degrees down (Wang 2017, 11,449 fields). Its size (5.5 by 7.5 degrees) is a teaching value. */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, set, text, lead, Motion, lerp, clamp, r1, define } = F, RAD = Math.PI / 180, OUT = Math.tan(14.33 * RAD), DOWN = Math.tan(2.06 * RAD), RX = Math.tan(2.75 * RAD), RY = Math.tan(3.75 * RAD), SLOPE = DOWN / OUT;
define('cvst-blind', {
  aria: 'A small cross on the left and a dot that moves away from it to the right. Later an oval marks where the dot cannot be seen.',
  caps: [
    '<b>Cover your left eye.</b> Look at the cross with your right eye and do not let go of it. A dot will move to the right. When it is gone, raise your hand. When it is back, lower it.',
    'Keep looking at the cross. Gone: hand up. Back: hand down.',
    f => '<b>There is a hole in your sight.</b> The nerve leaves the eye there, through the disc, and a disc has no receptors for light. The hole lies about 14 degrees beside the point you look at.[@Wang2017]' + (f && f.own ? ' Drawn here from your own two marks.' : ''),
    '<b>A swollen disc makes a larger hole.</b> Mapped with a red pin, hers is about twice as wide as the examiner’s, in each eye. She had not noticed, because one eye covers for the other. Somebody has to look for it.'
  ],
  build(ctx) {
    const W = 1456, HH = 500, s = ctx.svg(W, HH), X = 54, Y = 168, A = 150, B = 1400, uid = 'cvb' + Math.random().toString(36).slice(2, 8); let pos = 0, run = false, gone = null, back = null;
    const cp = S('clipPath', { id: uid }, s); S('rect', { x: 0, y: 0, width: W, height: HH }, cp); const g = S('g', { 'clip-path': 'url(#' + uid + ')' }, s);
    const xy = u => { const x = lerp(A, B, u); return [x, Y + (x - X) * SLOPE]; }, e = xy(1);
    const way = S('path', { d: 'M' + A + ' ' + r1(xy(0)[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]), stroke: C.hair, 'stroke-width': 1.5, 'stroke-dasharray': '3 9' }, g);
    const big = S('ellipse', { fill: C.navy, opacity: 0 }, g), small = S('ellipse', { fill: 'none', 'stroke-width': 2.5, 'stroke-dasharray': '9 7', opacity: 0 }, g);
    S('path', { d: 'M' + (X - 22) + ' ' + Y + 'h44M' + X + ' ' + (Y - 22) + 'v44', stroke: C.crim, 'stroke-width': 7 }, g); const dot = S('circle', { r: 15, fill: C.navy }, g);
    const t1 = text(s, 0, 0, [['Your blind spot', 'cvx-T'], ['for a seat in the middle', 'cvx-s'], ['of the room', 'cvx-s']], { on: '2' }), t2 = text(s, 0, 0, [['Hers, right eye', 'cvx-T'], ['dashed: the usual size', 'cvx-s']], { on: '3' }), how = text(s, 260, 360, [['Right eye only. Eyes on the cross.', 'cvx-T']], { on: '0-1', dim: '1' });
    /* the disc behind the hole: normal, then hers. It fills the right side only when the test is over */
    const dg = S('g', { opacity: 0 }, s), eye = F.fundus ? F.fundus(dg, { at: '1216 226', eye: 'R' }) : null, d1 = text(dg, 1216, 470, [['The disc: a healthy right eye', 'cvx-nv']], { on: '2', a: 'middle' }), d2 = text(dg, 1216, 470, [['The disc: her right eye', 'cvx-nv']], { on: '3', a: 'middle' }); void d1; void d2; if (eye) eye.set(0, 0);
    function geo() { const own = gone != null && back != null && Math.abs(back - gone) > .012, mid = own ? (xy(gone)[0] + xy(back)[0]) / 2 : X + 1720 * OUT, D = (mid - X) / OUT; return { own, D, cx: mid, cy: Y + (mid - X) * SLOPE, rx: own ? clamp(Math.abs(xy(back)[0] - xy(gone)[0]) / 2 + 12, 30, 170) : RX * D, ry: RY * D }; }
    function place() { const p = xy(pos); set(dot, { cx: r1(p[0]), cy: r1(p[1]) }); }
    function draw(v) { const q = geo(), k = lerp(1, 1.95, v.h); set(big, { cx: r1(q.cx), cy: r1(q.cy), rx: r1(q.rx * k), ry: r1(q.ry * k), opacity: r1(v.o * 100) / 100 }); set(small, { cx: r1(q.cx), cy: r1(q.cy), rx: r1(q.rx), ry: r1(q.ry), stroke: '#fff', opacity: v.h }); const x = q.cx + q.rx * k + 34, y = clamp(q.cy, 60, 420); t1.setAttribute('transform', 'translate(' + r1(x) + ' ' + r1(y) + ')'); t2.setAttribute('transform', 'translate(' + r1(x) + ' ' + r1(y) + ')'); dot.setAttribute('opacity', 1 - v.o); way.setAttribute('opacity', 1 - v.o); dg.setAttribute('opacity', r1(v.o * 100) / 100); if (eye) eye.set(3 * v.h, v.h); const L2 = t1.querySelectorAll('text'); L2[1].textContent = q.own ? 'from your own two marks' : 'for a seat in the middle'; L2[2].textContent = q.own ? '' : 'of the room'; }
    const M = Motion(ctx.el, draw), L = F.Loop(ctx.el, dt => { if (!run) return; pos = Math.min(1, pos + dt / 17); if (pos >= 1) run = false; place(); });
    function start() { pos = 0; gone = back = null; run = !F.still(); place(); if (run) L.start(); tools(1); }
    function tools(n) {
      ctx.clearTools(); if (n === 0) { ctx.button('Start the dot', () => ctx.go(1)); return; } if (n !== 1) return;
      const b = [ctx.button('Gone', () => { gone = pos; back = null; b[0].setAttribute('aria-pressed', 'true'); b[1].setAttribute('aria-pressed', 'false'); }), ctx.button('Back', () => { if (gone != null) { back = pos; b[1].setAttribute('aria-pressed', 'true'); } })]; ctx.button('Again', start);
      if (F.still()) ctx.range('Dot', { min: 0, max: 100, value: 0, fmt: v => v + '%' }, v => { pos = v / 100; place(); });
    }
    place();
    return {
      get own() { return geo().own; },
      go(n, now) { if (n === 1) start(); else { run = false; if (n === 0) { pos = 0; place(); } tools(n); } M.to({ o: n >= 2 ? 1 : 0, h: n === 3 ? 1 : 0 }, { now, ms: 900 }); },
      stop() { M.stop(); L.kill(); }
    };
  }
});
})();

/* ================================================================ cvst-wipe: picture b wipes over picture a (same size and position).
   Options: a, b (keys of pack.images), la, lb (words in the corners), sides (R and L at the edges), alt. Two steps: half, then all of b.
   The shared kind "compare" of misc.js cannot be used: anatomy.js answers to the same name (its table of rows and columns). */
(function () {
'use strict';
const G = typeof window !== 'undefined' ? window : globalThis, F = G.CVST_FIG; if (!F) return;
const { H, clamp } = F, CSS = `.cvw{position:relative;width:100%;font-family:Arial,Helvetica,sans-serif}.cvw-f{position:relative;width:100%;background:#000;overflow:hidden}.cvw-f img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}.cvw-b{position:absolute;inset:0}.cvw-bar{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff}.cvw-f span{position:absolute;color:#fff;font-size:20px;line-height:1.25;font-weight:700;transition:opacity .25s ease}.cvw-la{left:14px;bottom:10px}.cvw-lb{right:14px;bottom:10px;text-align:right}.cvw-f .cvw-s{font-size:22px;top:46%}.cvw input{display:block;width:100%;margin:12px 0 0;accent-color:var(--nv-navy,#0F2B4C)}`;
function mount(el) {
  let o = {}; try { o = JSON.parse(el.dataset.opts || '{}'); } catch (e) { o = {}; } const c = G.CONSULT || {}, M = (c.pack && c.pack.images) || {}, src = k => c.img ? c.img(k) : k, m = (M[o.a] || {}).px || (M[o.b] || {}).px;
  if (!document.getElementById('cvw-style')) H('style', { id: 'cvw-style', text: CSS }, document.head);
  const root = H('div', { class: 'cvw' }, el), f = H('div', { class: 'cvw-f', style: 'aspect-ratio:' + (o.ratio || (m ? m.w / m.h : 1)) }, root); H('img', { src: src(o.a), alt: o.la || 'First picture' }, f); const b = H('div', { class: 'cvw-b' }, f); H('img', { src: src(o.b), alt: o.lb || 'Second picture' }, b);
  const bar = H('div', { class: 'cvw-bar' }, f), la = H('span', { class: 'cvw-la', text: o.la || '' }, f), lb = H('span', { class: 'cvw-lb', text: o.lb || '' }, f); if (o.sides) { H('span', { class: 'cvw-s', style: 'left:12px', text: 'R' }, f); H('span', { class: 'cvw-s', style: 'right:12px', text: 'L' }, f); }
  const r = H('input', { type: 'range', min: 0, max: 100, value: 100, 'aria-label': 'Move the line between the two pictures' }, root); let v = 100, raf = 0;
  const put = x => { v = x; b.style.clipPath = 'inset(0 0 0 ' + x + '%)'; bar.style.left = x + '%'; bar.style.opacity = x > 0 && x < 100 ? 1 : 0; r.value = x; la.style.opacity = x > 30 ? 1 : 0; lb.style.opacity = x < 70 ? 1 : 0; };
  const to = x => { cancelAnimationFrame(raf); if (F.still()) { put(x); return; } const a = v, t0 = performance.now(), g = t => { const k = Math.min(1, (t - t0) / 800); put(a + (x - a) * F.EASE.io(k)); if (k < 1 && el.isConnected) raf = requestAnimationFrame(g); }; raf = requestAnimationFrame(g); };
  r.addEventListener('input', () => { cancelAnimationFrame(raf); put(+r.value); }); put(100);
  el.__api = { steps: 2, setStep(n) { to([100, 50, 0][clamp(Math.round(+n) || 0, 0, 2)]); }, destroy() { cancelAnimationFrame(raf); root.remove(); el.__api = null; } };
}
(G.WIDGETS = G.WIDGETS || []).push(function mountAll(root) { (root || document).querySelectorAll('[data-anim="cvst-wipe"]').forEach(el => { if (!el.__api) mount(el); }); });
})();

/* ================================================================ cvst-five: why her, why now? One cause is known from the slide before, four are guessed and shown.
   Odds ratios with 95% intervals as published: Kamel 2014 (any clot, weeks 1 to 6 after a birth against the same weeks a year later), Guglielminotti 2019
   (clot in the brain's veins or bleed under the dura, with against without a headache after the puncture), Coutinho 2015 (anemia, women), Li 2018 (factor V Leiden).
   No study gives a ratio for dehydration: Khan 2023 gives how often it was found. The days are case days (birth = Day -12). */
(function () {
'use strict';
const F = (typeof window !== 'undefined' ? window : globalThis).CVST_FIG; if (!F) return;
const { C, S, set, text, Motion, Loop, clamp, lerp, rng, r1, define } = F;
const ROWS = [
  { k: 'gene', b: 'The gene', w: 'all her life', t: 'One copy of factor V Leiden', s: 'gene test, back on Day 5', v: [2.7, 2.16, 3.38], n: '2.7', ci: '2.2 to 3.4', at: 4, so: 'Treatment stays six months. No estrogen' },
  { k: 'needle', b: 'The needle', w: 'Day −13', t: 'The needle through the dura', s: 'a leak, and the first headache', v: [19, 11.2, 32.1], n: '19', ci: '11 to 32', at: 1, so: 'Healed by the patch' },
  { k: 'birth', b: 'The birth', w: 'Day −12', t: 'The birth', s: 'the first six weeks after it', v: [10.8, 7.8, 15.1], n: '10.8', ci: '7.8 to 15.1', at: 0, so: 'Over after 12 weeks. Next time: heparin' },
  { k: 'iron', b: 'The iron', w: 'since Day −12', t: 'Blood loss, empty iron stores', s: 'hemoglobin 9.8, ferritin 9', v: [3.6, 2.1, 6], n: '3.6', ci: '2.1 to 6.0', at: 2, so: 'Iron, every other day' },
  { k: 'water', b: 'The water', w: 'since Day −10', t: 'Too little to drink', s: 'half a bottle of water a day', at: 3, so: 'A full jug at the bed' }
];
/* what each of them does to the vein: words under the small picture */
const DOES = [['The birth', 'sets the blood to clot,', 'so that the mother does not bleed'], ['The leak', 'widens the vein,', 'and blood flows half as fast'], ['Low iron', 'goes with more platelets:', 'hers are 412'], ['Little water', 'thickens the blood', ''], ['The gene', 'weakens the brake on clotting', '']];
define('cvst-five', {
  aria: 'Five things that favor a clot, with the odds ratio and its interval for four of them.',
  caps: [
    'You know one number: after a birth 10.8 times as many clots.[@Kamel2014] Four more things came together. Does one of them weigh more than the birth itself? Pick one.',
    f => (f ? f.verdict() : '') + '<b>The needle.</b> Fluid leaks out, the veins of the head widen to fill the space, and the blood in them slows: by 47% in 13 people after a lumbar puncture.[@Canhao2005] With a headache from such a leak the odds of a clot in the brain’s veins, or a bleed under the dura, were 19 times as high.[@Guglielminotti2019]',
    '<b>The iron.</b> She lost 900 mL of blood and stopped the tablets after two days. Women with anemia had 3.6 times the odds of this clot.[@Coutinho2015]',
    '<b>The water.</b> Of 553 women with this clot in pregnancy or after a birth, 23% were dry.[@Khan2023] Nobody has measured how much it adds.',
    '<b>The gene.</b> One copy of factor V Leiden makes a clotting factor harder to switch off: 2.7 times the odds.[@Li2018] About 1 in 20 people without a clot carries it.',
    '<b>None of them is enough alone.</b> Of 320 women with a headache after such a puncture, 319 had neither a clot nor a bleed.[@Guglielminotti2019] Together they are the best answer there is, and each has its own consequence.'
  ],
  build(ctx) {
    const nar = ctx.narrow, W = nar ? 900 : 1456, H0 = nar ? 34 : 34, RH = nar ? 112 : 80, HH = H0 + 5 * RH + 62, svg = ctx.svg(W, HH), XW = 0, XT = nar ? 0 : 172, A = nar ? 400 : 610, B = nar ? 880 : 990, XE = 1078, XS = nar ? 0 : 1150;
    const lx = v => A + (B - A) * Math.log(v) / Math.log(40), yb = H0 + 5 * RH; let guess = null;
    if (!nar) S('text', { x: XW, y: 20, class: 'cvx-s', text: 'When' }, svg); S('text', { x: A, y: 20, class: 'cvx-s', text: 'How many times the odds of a clot' }, svg);
    if (!nar) S('text', { x: XS, y: 20, class: 'cvx-s', text: 'What follows', 'data-on': '5' }, svg);
    [1, 2, 5, 10, 20, 40].forEach(v => { S('path', { d: 'M' + r1(lx(v)) + ' ' + H0 + 'V' + yb, class: v === 1 ? 'cvx-ax' : 'cvx-gr', 'stroke-dasharray': v === 1 ? null : '2 6' }, svg); S('text', { x: r1(lx(v)), y: yb + 26, 'text-anchor': 'middle', class: 'cvx-s', text: v === 1 ? '1 (equal)' : v }, svg); });
    S('text', { x: A, y: yb + 54, class: 'cvx-s', text: 'Odds ratios with 95% intervals, from four studies' }, svg);
    const rows = ROWS.map((q, i) => {
      const y = H0 + i * RH, g = S('g', {}, svg); S('path', { d: 'M0 ' + (y + RH) + 'H' + (nar ? W : XE), class: 'cvx-gr' }, g); if (!nar) S('path', { d: 'M' + XS + ' ' + (y + RH) + 'H' + W, class: 'cvx-gr', 'data-on': '5' }, g);
      const mark = S('rect', { x: nar ? -12 : -14, y: y + 10, width: 4, height: RH - 20, fill: C.navy, opacity: 0 }, g), yt = y + (nar ? 58 : 34);
      if (nar) S('text', { x: 0, y: y + 30, class: 'cvx-s', text: q.w }, g); else S('text', { x: XW, y: yt, class: 'cvx-s', text: q.w }, g);
      text(g, XT, yt, [q.t, q.s], { lh: 27 });
      const m = y + (nar ? 44 : 40), ask = S('text', { x: r1(lx(1) + 18), y: m + 8, class: 'cvx-big', style: 'fill:' + C.g3, text: '?' }, g); let l = null, d = null, v = null;
      if (q.v) { l = S('path', { stroke: C.navy, 'stroke-width': 4, fill: 'none' }, g); d = S('circle', { cy: m, r: 10, fill: C.navy, stroke: C.cream, 'stroke-width': 2 }, g); v = S('g', { opacity: 0 }, g); const tx = nar ? r1(lx(q.v[1])) : r1(lx(q.v[2]) + 16); S('text', { x: tx, y: nar ? m + 38 : m + 1, class: 'cvx-nv', style: 'font-size:24px', text: q.n }, v); S('text', { x: nar ? tx + 62 : tx, y: nar ? m + 38 : m + 26, class: 'cvx-s', text: q.ci }, v); }
      else v = text(g, r1(lx(1) + 18), m - 4, [['No study gives a number', 'cvx-b'], ['23% of 553 women with this clot were dry', 'cvx-s']], { lh: 27 });
      if (!nar) S('text', { x: XS, y: yt, 'data-on': '5', text: q.so.split('. ')[0] + (q.so.includes('. ') ? '.' : '') }, g); if (!nar && q.so.includes('. ')) S('text', { x: XS, y: yt + 27, 'data-on': '5', text: q.so.split('. ')[1] }, g);
      const hit = S('rect', { x: 0, y, width: W, height: RH, fill: 'transparent', style: 'cursor:pointer' }, g); hit.addEventListener('click', () => { if (ctx.step === 0 && q.k !== 'birth') pick(q.k); });
      return { q, g, m, mark, ask, l, d, v, hit };
    });
    /* the vein, cut lengthwise: width, speed, crowding, platelets, clot */
    let vein = null, loop = null;
    if (!nar) {
      const g = S('g', { 'data-on': '0-4' }, svg), x0 = XS, x1 = W, cy = 152, id = 'cvf' + Math.random().toString(36).slice(2, 8), cp = S('path', {}, S('clipPath', { id }, S('defs', {}, g))), wall = S('path', { fill: C.g1, stroke: C.slate, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g), lum = S('path', { fill: C.sky, 'fill-opacity': .3 }, g), inn = S('g', { 'clip-path': 'url(#' + id + ')' }, g), ink = S('path', { fill: 'none', stroke: C.slate, 'stroke-width': 1.5 }, g), R = rng(7);
      const cells = Array.from({ length: 44 }, (_, i) => ({ x: x0 + R() * (x1 - x0), u: R() * 1.72 - .86, k: i / 44, a: R() * 6, e: S('ellipse', { rx: 8.5, ry: 5.4, fill: C.blue, stroke: C.navy, 'stroke-width': 1.2 }, inn) })), pl = Array.from({ length: 34 }, (_, i) => ({ x: x0 + R() * (x1 - x0), u: R() * 1.8 - .9, k: i / 34, e: S('circle', { r: 2.8, fill: C.navy }, inn) })), clot = S('path', { fill: C.crim, stroke: C.crimD, 'stroke-width': 2, 'stroke-linejoin': 'round' }, inn), ts = S('g', {}, g);
      S('text', { x: x0, y: 58, class: 'cvx-s', text: 'What it does to a vein' }, g); const tt = [S('text', { x: x0, y: 268, class: 'cvx-t' }, ts), S('text', { x: x0, y: 297 }, ts), S('text', { x: x0, y: 324 }, ts)];
      const edge = (h, s) => { const p = []; for (let i = 0; i <= 8; i++) p.push([x0 + (x1 - x0) * i / 8, cy + s * (h + 3 * Math.sin(i * 1.3 + (s > 0 ? 1 : 0)))]); return p; };
      vein = { cur: { w: 44, sp: 70, n: .5, pl: .3, c: 0 }, place() { const v = this.cur, up = edge(v.w, -1), dn = edge(v.w, 1), L = F.spline(up) + 'L' + F.spline(dn.slice().reverse()).slice(1) + 'Z'; lum.setAttribute('d', L); cp.setAttribute('d', L); ink.setAttribute('d', F.spline(up) + F.spline(dn)); wall.setAttribute('d', F.spline(edge(v.w + 11, -1)) + 'L' + F.spline(edge(v.w + 11, 1).reverse()).slice(1) + 'Z'); cells.forEach(q => set(q.e, { transform: 'translate(' + r1(q.x) + ' ' + r1(cy + q.u * (v.w - 6)) + ') rotate(' + r1(12 * Math.sin(q.a + q.x / 50)) + ')', opacity: clamp((v.n - q.k) * 12, 0, 1) })); pl.forEach(q => set(q.e, { cx: r1(q.x), cy: r1(cy + q.u * (v.w - 4)), opacity: clamp((v.pl - q.k) * 12, 0, 1) })); const h = v.c * 1.15 * v.w, X = lerp(x0, x1, .62), Y = cy + v.w + 6, w = 74 * v.c; clot.setAttribute('d', v.c > .02 ? F.spline([[X - w, Y, 1], [X - w * .8, Y - h * .42], [X - w * .35, Y - h * .86], [X + w * .12, Y - h], [X + w * .55, Y - h * .7], [X + w * .82, Y - h * .34], [X + w, Y, 1]]) + 'Z' : ''); },
        move(dt) { const v = this.cur; [cells, pl].forEach(a => a.forEach(q => { q.x += v.sp * dt * (1 - .55 * q.u * q.u); if (q.x > x1 + 10) q.x = x0 - 10; })); this.place(); }, say(n) { DOES[Math.min(n, 4)].forEach((t, i) => { tt[i].textContent = t; }); } };
      loop = Loop(ctx.el, dt => vein.move(dt));
    }
    const V = [{ w: 44, sp: 70, n: .5, pl: .3, c: 0 }, { w: 62, sp: 37, n: .5, pl: .3, c: 0 }, { w: 62, sp: 37, n: .5, pl: 1, c: 0 }, { w: 60, sp: 30, n: 1, pl: 1, c: 0 }, { w: 60, sp: 20, n: 1, pl: 1, c: .78 }];
    function draw(p) { if (vein) { ['w', 'sp', 'n', 'pl', 'c'].forEach(k => { vein.cur[k] = p[k]; }); vein.place(); } rows.forEach(r => { const t = p[r.q.k]; r.ask.setAttribute('opacity', r1(Math.max(0, 1 - 4 * t))); if (!r.q.v) { r.v.setAttribute('opacity', t); return; } const e = x => lx(Math.exp(Math.log(x) * t)); r.l.setAttribute('d', 'M' + r1(e(r.q.v[1])) + ' ' + r.m + 'H' + r1(e(r.q.v[2]))); set(r.d, { cx: r1(e(r.q.v[0])), opacity: t > .02 ? 1 : 0 }); r.l.setAttribute('opacity', t > .02 ? 1 : 0); r.v.setAttribute('opacity', r1(Math.max(0, t * 5 - 4) * 10) / 10); }); }
    const M = Motion(ctx.el, draw); let bt = [];
    function pick(k) { guess = guess === k ? null : k; paint(); }
    function paint() {
      const n = ctx.step; bt.forEach(b => b[1].setAttribute('aria-pressed', String(guess === b[0])));
      rows.forEach(r => { const now = n > 0 && n < 5 && r.q.at === n, c = now ? C.crim : C.navy; r.mark.setAttribute('opacity', (n === 0 && guess === r.q.k) || now ? 1 : 0); r.mark.setAttribute('fill', c); if (r.d) { r.d.setAttribute('fill', c); r.l.setAttribute('stroke', c); } r.hit.style.display = n === 0 && r.q.k !== 'birth' ? '' : 'none'; });
    }
    return {
      go(n, now) {
        ctx.clearTools(); bt = []; if (n === 0) { ctx.label('More than the birth?'); ROWS.filter(q => q.k !== 'birth').forEach(q => bt.push([q.k, ctx.button(q.b, () => pick(q.k))])); bt.push(['none', ctx.button('None', () => pick('none'))]); }
        const t = Object.assign({}, V[Math.min(n, 4)]); ROWS.forEach(q => { t[q.k] = n >= q.at ? 1 : 0; }); M.to(t, { now, ms: 900, ease: 'out' }); if (vein) { vein.say(n); if (n < 5) loop.start(); else loop.stop(); } paint();
      },
      verdict() { return guess == null ? '' : guess === 'needle' ? 'Yes. ' : guess === 'none' ? 'One does. ' : 'Not that one. '; },
      stop() { M.stop(); if (loop) loop.kill(); }
    };
  }
});
})();

