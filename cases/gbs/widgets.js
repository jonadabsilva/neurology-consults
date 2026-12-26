/* Figures made for the case "Legs like rubber" (gbs). Built from work/gbs/fig/src/*.js by work/gbs/fig/build.sh: edit the sources, not this file.
   Every kind is <div data-anim="gbs-<name>" data-opts='{…}'></div> and follows the widget contract of docs/DESIGN.md section 8.
   Steps, options, captions and sources: work/gbs/FIGURES.md. Values of the patient: dossiers/gbs.facts.md. The patient's RIGHT is on the LEFT of every picture. */
(function () {
  'use strict';
  if (window.GBSFIG) return;
  const G = window.GBSFIG = { defs: {} };
  const NS = 'http://www.w3.org/2000/svg', FONT = 'Arial, Helvetica, sans-serif';
  const C = G.C = { crimson: '#B81D24', crimsonD: '#961720', navy: '#0F2B4C', blue: '#0072B2', sky: '#4BA1D4', slate: '#3B5B7C', lav: '#AE7EB8', g0: '#EDF0F3', g1: '#DCE2E8', g2: '#B9C3CE', g3: '#8A99A8', ink: '#1A1A1A', muted: '#525C68', hair: '#C8C2B4', cream: '#F5F2EB', band: '#ECE8DD', white: '#FFFFFF' };
  let seq = 0;
  const uid = G.uid = p => 'gb' + (++seq) + p + Math.random().toString(36).slice(2, 6);
  const r1 = G.r1 = n => Math.round(n * 10) / 10, clamp = G.clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = G.lerp = (a, b, t) => a + (b - a) * t;
  const hex = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16));
  const mix = G.mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  G.rng = seed => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const still = G.still = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const E = G.ease = { out: t => 1 - Math.pow(1 - t, 4), io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t };

  /* ---- DOM */
  const S = G.S = (tag, at, parent) => { const e = document.createElementNS(NS, tag); if (at) for (const k in at) { const v = at[k]; if (v == null) continue; if (k === 'text') e.textContent = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v); } if (parent) parent.appendChild(e); return e; };
  const H = G.H = (tag, at, parent) => { const e = document.createElement(tag); if (at) for (const k in at) { const v = at[k]; if (v == null) continue; if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v); } if (parent) parent.appendChild(e); return e; };
  let ctx2 = null;
  const textW = G.textW = (s, size, bold) => { if (!ctx2) ctx2 = document.createElement('canvas').getContext('2d'); ctx2.font = (bold ? '700 ' : '') + size + 'px ' + FONT; return ctx2.measureText(s).width; };
  const wrap = G.wrap = (s, w, size, bold) => { const out = []; String(s).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(x => { const t = line ? line + ' ' + x : x; if (line && textW(t, size, bold) > w) { out.push(line); line = x; } else line = t; }); out.push(line); }); return out; };
  /* text: class m = 24 bold navy, s = 20 muted, default 20 ink; o.w wraps, o.a anchor, o.lh line height */
  const text = G.text = (p, x, y, str, o) => {
    o = o || {}; const size = o.size || (/\bm\b/.test(o.c || '') ? 24 : 20), bold = /\bm\b|\bb\b/.test(o.c || ''), L = o.w ? wrap(str, o.w, size, bold) : String(str).split('\n'), lh = o.lh || Math.round(size * 1.24);
    const t = S('text', { x: r1(x), y: r1(y), class: 'gb-t ' + (o.c || '').split(' ').filter(Boolean).map(c => 'gb-' + c).join(' '), 'text-anchor': o.a, style: (o.size ? 'font-size:' + o.size + 'px;' : '') + (o.fill ? 'fill:' + o.fill + ';' : '') + (o.style || '') }, p);
    if (L.length === 1) t.textContent = L[0]; else L.forEach((q, i) => S('tspan', { x: r1(x), dy: i ? lh : 0, text: q }, t));
    t.__n = L.length; return t;
  };
  G.lead = (p, x1, y1, x2, y2, c) => S('path', { d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), class: 'gb-lead', style: c ? 'stroke:' + c : null }, p);

  /* ---- geometry */
  const spline = G.spline = (p, closed, k) => {
    const n = p.length; if (n < 2) return ''; k = (k == null ? 1 : k) / 6; const at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; let d = 'M' + r1(p[0][0]) + ' ' + r1(p[0][1]);
    for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), t1 = b.c ? 0 : k, t2 = c.c ? 0 : k; d += 'C' + r1(b[0] + (c[0] - a[0]) * t1) + ' ' + r1(b[1] + (c[1] - a[1]) * t1) + ' ' + r1(c[0] - (e[0] - b[0]) * t2) + ' ' + r1(c[1] - (e[1] - b[1]) * t2) + ' ' + r1(c[0]) + ' ' + r1(c[1]); }
    return d + (closed ? 'Z' : '');
  };
  const sample = G.sample = (p, m, closed) => { const n = p.length, out = [], at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; m = m || 12; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), x1 = b[0] + (c[0] - a[0]) / 6, y1 = b[1] + (c[1] - a[1]) / 6, x2 = c[0] - (e[0] - b[0]) / 6, y2 = c[1] - (e[1] - b[1]) / 6; for (let j = 0; j < m; j++) { const t = j / m, u = 1 - t, q = u * u * u, r = 3 * u * u * t, s = 3 * u * t * t, v = t * t * t; out.push([q * b[0] + r * x1 + s * x2 + v * c[0], q * b[1] + r * y1 + s * y2 + v * c[1]]); } } if (!closed) out.push([p[n - 1][0], p[n - 1][1]]); return out; };
  G.poly = (p, closed) => p.length ? 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + (closed ? 'Z' : '') : '';
  class Track {
    constructor(p) { this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++) this.l.push(this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.len = this.l[p.length - 1]; }
    at(s) { const l = this.l, p = this.p; s = clamp(s, 0, this.len); let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (l[m] <= s) a = m; else b = m; } const t = (s - l[a]) / ((l[b] - l[a]) || 1); return { x: lerp(p[a][0], p[b][0], t), y: lerp(p[a][1], p[b][1], t), a: Math.atan2(p[b][1] - p[a][1], p[b][0] - p[a][0]) }; }
    near(x, y) { let m = 1e9, s = 0; this.p.forEach((q, i) => { const d = Math.hypot(q[0] - x, q[1] - y); if (d < m) { m = d; s = this.l[i]; } }); return s; }
    slice(s0, s1) { const o = [], a = this.at(s0), b = this.at(s1); o.push([a.x, a.y]); this.l.forEach((l, i) => { if (l > s0 && l < s1) o.push(this.p[i]); }); o.push([b.x, b.y]); return o; }
  }
  G.Track = Track;
  /* outline of a tube around a centre line; r = number or function of 0..1 */
  G.tube = (pts, r, o) => {
    o = o || {}; const p = o.raw ? pts : sample(pts, o.m || 10), n = p.length, T = new Track(p), R = typeof r === 'function' ? r : () => r, A = [], B = [];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = R(T.l[i] / (T.len || 1)); A.push([p[i][0] + nx * w, p[i][1] + ny * w]); B.push([p[i][0] - nx * w, p[i][1] - ny * w]); }
    return { d: G.poly(A.concat(B.reverse()), true), track: T, mid: p };
  };
  /* arrowhead, tip at x, y, direction a (radians) */
  G.head = (x, y, a, L, W) => { L = L || 13; W = W || 6; const c = Math.cos(a), s = Math.sin(a), q = (u, v) => r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); return 'M' + q(0, 0) + 'L' + q(-L, W) + 'L' + q(-L * .72, 0) + 'L' + q(-L, -W) + 'Z'; };

  /* ---- citations: [@Key] in a caption gets its number from the case; without a case it is left out */
  const cite = G.cite = h => { const Q = window.CONSULT; h = String(h == null ? '' : h); if (Q && typeof Q.H === 'function') { try { return Q.H(h).replace(/\s*<sup class="ref missing"[^>]*>\?<\/sup>/g, ''); } catch (e) { /* fall through */ } } return h.replace(/\s*\[@[^\]]+\]/g, ''); };

  /* ---- style */
  const CSS = `
.gb{display:block;position:relative;width:100%;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);line-height:1.3;text-align:left;font-variant-numeric:tabular-nums}
.gb *{box-sizing:border-box}
.gb-box{position:relative}
.gb svg{display:block;width:100%;height:auto;overflow:visible}
.gb svg text.gb-t{font-family:Arial,Helvetica,sans-serif;font-size:20px;fill:var(--nv-ink,#1A1A1A)}
.gb svg text.gb-m{font-size:24px;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.gb svg text.gb-s{fill:var(--nv-muted,#525C68)}
.gb svg text.gb-b{font-weight:700}
.gb svg text.gb-x{fill:var(--nv-crimson-d,#961720)}
.gb svg text.gb-bl{fill:var(--nv-blue,#0072B2)}
.gb svg text.gb-big{font-family:Georgia,"Times New Roman",serif;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.gb svg text.gb-halo{paint-order:stroke;stroke:var(--nv-cream,#F5F2EB);stroke-width:7px;stroke-linejoin:round}
.gb-lead{fill:none;stroke:var(--nv-muted,#525C68);stroke-width:1.5;stroke-linecap:round}
.gb-f{transition:opacity .45s cubic-bezier(.22,1,.36,1)}
.gb-c{transition:fill .4s cubic-bezier(.4,0,.2,1),stroke .4s cubic-bezier(.4,0,.2,1),opacity .4s cubic-bezier(.22,1,.36,1)}
.gb-jump .gb-f,.gb-jump .gb-c,.gb-jump .gb-cell{transition:none !important}
.gb-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:1.4em;border-top:1.5px solid var(--nv-hair,#C8C2B4);margin-top:.4em;padding-top:.42em}
.gb-cap{margin:0;flex:1 1 auto;font-size:1.09em;line-height:1.3;min-height:2.6em;max-width:60em;color:var(--nv-ink,#1A1A1A);transition:opacity .18s ease}
.gb-cap.gb-swap{opacity:0}
.gb-cap b.x{color:var(--nv-crimson-d,#961720)}
.gb-ctl{display:flex;flex-wrap:wrap;gap:.35em 1.5em;align-items:center;padding:.4em 0 .1em}
.gb-seg{display:flex;flex-wrap:wrap;gap:.28em;align-items:center}
.gb-seg>span{font-size:.91em;color:var(--nv-muted,#525C68);margin-right:.35em}
.gb-btn{font:inherit;font-size:.91em;line-height:1.15;min-width:2em;padding:.4em .66em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);cursor:pointer}
.gb-btn:hover{border-color:var(--nv-navy,#0F2B4C)}
.gb-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.gb-btn.go{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff;font-weight:700}
.gb-btn.ok{border-color:var(--nv-blue,#0072B2);color:var(--nv-blue,#0072B2);font-weight:700;background:#fff}
.gb-btn.no{color:var(--nv-g3,#8A99A8);text-decoration:line-through;background:transparent}
.gb-btn[disabled]{opacity:1;color:var(--nv-g3,#8A99A8);cursor:default;border-color:var(--nv-hair,#C8C2B4)}
.gb-btn.ok[disabled]{color:var(--nv-blue,#0072B2);border-color:var(--nv-blue,#0072B2)}
.gb-btn:focus-visible,.gb-rng input:focus-visible,.gb [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.gb-rng{display:flex;align-items:center;gap:.5em;font-size:.91em}
.gb-rng input{-webkit-appearance:none;appearance:none;width:11em;height:1.5em;background:transparent;margin:0;cursor:pointer}
.gb-rng input::-webkit-slider-runnable-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.gb-rng input::-moz-range-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.gb-rng input::-webkit-slider-thumb{-webkit-appearance:none;width:.85em;height:1.3em;margin-top:-.6em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.gb-rng input::-moz-range-thumb{width:.85em;height:1.3em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.gb-off{opacity:0 !important;pointer-events:none}
.gb-hit{cursor:pointer}
@media (prefers-reduced-motion: reduce){.gb .gb-f,.gb .gb-c,.gb-cap{transition:none !important}}`;
  const css = () => { if (document.getElementById('gb-css')) return; H('style', { id: 'gb-css', text: CSS }, document.head); };

  /* ---- one mounted figure: drawing surface, clock, caption, steps
     def: { wide: [W, H], tall: [W, H], aria, steps (number or function(x)), build(x), run(x, n, how), caption: false }
     run(x, n, how) draws step n completely; how = 1 one step forward (may play), 0 = jump, back or first paint (goes to the end state at once) */
  const mount = el => {
    const kind = el.getAttribute('data-anim'), def = G.defs[kind]; if (!def || el.__api) return;
    let o = {}; const raw = el.getAttribute('data-opts'); if (raw) { try { o = JSON.parse(raw); } catch (e) { console.warn(kind + ': data-opts is not valid JSON (' + e.message + ')'); } }
    css();
    const cw = el.clientWidth, tall = o.layout ? o.layout === 'tall' : cw > 0 && cw < (def.breakAt || 1040), F = (tall && def.tall) || def.wide, W = F[0], Hh = o.h || F[1], slide = !!el.closest('.slide');
    const w = H('div', { class: 'gb gb-jump gb-' + kind.slice(4) }, el);
    const x = { el, o, w, W, H: Hh, tall: !!(tall && def.tall), slide, C, kind, n: -1, jobs: [], fast: true };
    x.box = H('div', { class: 'gb-box' }, w);
    x.svg = def.svg === false ? null : S('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': o.aria || (typeof def.aria === 'function' ? def.aria(x) : def.aria) || 'Figure' }, x.box);
    x.defs = x.svg && S('defs', null, x.svg);
    const alive = () => el.isConnected && !x.dead;
    /* time: everything started in a step ends with it */
    x.clear = () => { x.jobs.forEach(j => j.stop()); x.jobs = []; };
    x.tween = (ms, fn, q) => { q = q || {}; const ez = q.ease || E.io; if (x.fast || still() || ms <= 0) { fn(1); if (q.done) q.done(); return { stop() {} }; } let id = 0, t0 = null, dead = false; const j = { stop() { dead = true; cancelAnimationFrame(id); } }; const f = ts => { if (dead || !alive()) return; if (t0 == null) { t0 = ts + (q.delay || 0); if (q.from0 !== false) fn(0); } const t = clamp((ts - t0) / ms, 0, 1); if (ts >= t0) fn(ez(t)); if (t < 1) id = requestAnimationFrame(f); else { dead = true; if (q.done) q.done(); } }; id = requestAnimationFrame(f); x.jobs.push(j); return j; };
    x.later = (ms, fn) => { if (x.fast || still() || ms <= 0) { fn(); return { stop() {} }; } const id = setTimeout(() => { if (alive()) fn(); }, ms), j = { stop() { clearTimeout(id); } }; x.jobs.push(j); return j; };
    x.loop = fn => { if (still()) { fn(0, 0); return { stop() {} }; } let id = 0, t0 = null, last = null, dead = false; const j = { stop() { dead = true; cancelAnimationFrame(id); } }; const f = ts => { if (dead || !alive()) return; if (t0 == null) t0 = last = ts; fn((ts - t0) / 1000, Math.min(.1, (ts - last) / 1000)); last = ts; id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); x.jobs.push(j); return j; };
    x.show = (e, on, op) => { (Array.isArray(e) ? e : [e]).forEach(q => { if (!q) return; q.style.opacity = on === false ? 0 : op == null ? '' : op; q.style.pointerEvents = on === false ? 'none' : ''; q.setAttribute('aria-hidden', on === false ? 'true' : 'false'); }); };
    x.g = (p, at) => S('g', Object.assign({ class: 'gb-f' }, at), p || x.svg);
    /* caption and step buttons */
    let cap = null, timer = 0; const btns = [];
    x.cap = h => { if (!cap) return; h = cite(h); if (cap.__h === h) return; cap.__h = h; clearTimeout(timer); if (x.fast || still()) { cap.classList.remove('gb-swap'); cap.innerHTML = h; return; } cap.classList.add('gb-swap'); timer = setTimeout(() => { if (cap) { cap.innerHTML = h; cap.classList.remove('gb-swap'); } }, 180); };
    const N = () => { const s = typeof def.steps === 'function' ? def.steps(x) : def.steps; return o.until != null ? Math.min(s, o.until) : s; };   /* until: the slide stops at this step */
    x.seg = (parent, label, items, act, at) => { const g = H('div', Object.assign({ class: 'gb-seg', role: 'group', 'aria-label': label }, at), parent); if (label) H('span', { text: label }, g); const b = {}; items.forEach(q => { const k = q[0], e = H('button', { type: 'button', class: 'gb-btn', html: q[1], 'data-k': k }, g); e.addEventListener('click', ev => { act(k, e); if (ev.detail > 0) e.blur(); }); b[k] = e; }); g.btn = b; g.press = k => Object.keys(b).forEach(q => b[q].setAttribute('aria-pressed', String(q === String(k)))); return g; };
    x.live = fn => { x.fast = false; w.classList.remove('gb-jump'); fn(); };                 /* a change made by the mouse */
    def.build(x);
    if (o.caption !== false || (!slide && N() > 0 && o.stepButtons !== false)) {
      const foot = H('div', { class: 'gb-foot' }, w);
      if (o.caption !== false) cap = H('p', { class: 'gb-cap', 'aria-live': 'polite' }, foot);
      if (!slide && N() > 0 && o.stepButtons !== false) { const g = H('div', { class: 'gb-seg step-ctl', role: 'group', 'aria-label': 'Steps of this figure', style: 'flex:0 0 auto;max-width:14em;justify-content:flex-end' }, foot); for (let i = 0; i <= N(); i++) { const b = H('button', { type: 'button', class: 'gb-btn', text: String(i + 1), 'aria-label': 'Step ' + (i + 1) + ' of ' + (N() + 1) }, g); b.addEventListener('click', e => { api.setStep(i, true); if (e.detail > 0) b.blur(); }); btns.push(b); } }
    }
    const api = {
      get steps() { return N(); }, getStep: () => x.n,
      setStep(n, force) {
        n = Math.round(Number(n)); if (!isFinite(n)) n = 0; n = clamp(n, 0, N()); const how = x.n >= 0 && n === x.n + 1 ? 1 : 0; if (n === x.n && !(force === true && x.dirty)) return;
        x.clear(); x.dirty = false; x.fast = !how; x.w.classList.toggle('gb-jump', !how); x.n = n; def.run(x, n, how);
        btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
        if (!how) { w.getBoundingClientRect(); requestAnimationFrame(() => { x.fast = false; w.classList.remove('gb-jump'); }); }
      },
      destroy() { x.dead = true; x.clear(); clearTimeout(timer); if (def.destroy) def.destroy(x); w.remove(); delete el.__api; }
    };
    x.api = api; el.__api = api; api.setStep(o.step || 0);
  };
  G.define = (name, def) => { G.defs['gbs-' + name] = def; };
  (window.WIDGETS = window.WIDGETS || []).push(function mountAll(root) { (root || document).querySelectorAll('[data-anim^="gbs-"]').forEach(el => { if (!el.__api && G.defs[el.getAttribute('data-anim')]) { try { mount(el); } catch (e) { console.error(el.getAttribute('data-anim'), e); } } }); });
})();
/* ================================================================ gbs-places
   Four places that make a leg weak: cord, roots and nerves, junction, muscle. Hurt one, predict, then push, tap the tendon, or hold a tuning fork to the toe.
   What was seen is written into the table; at the end his own findings pick the column. */
(function () {
  'use strict';
  const G = window.GBSFIG, S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp; if (!G || G.defs['gbs-places']) return;
  const P = ['cord', 'root', 'nmj', 'muscle'], NAME = { none: 'Nothing', cord: 'Cord', root: 'Roots and nerves', nmj: 'Junction', muscle: 'Muscle' };
  const ROW = ['tap', 'feel', 'where', 'also'], RNAME = { tap: 'Tendon tap', feel: 'Feeling', where: 'Weak where', also: 'Look for' };
  const CELL = {
    tap: { cord: 'too strong*', root: 'gone', nmj: 'kept', muscle: 'kept' },
    feel: { cord: 'lost below a line', root: 'toes first, no line', nmj: 'normal', muscle: 'normal' },
    where: { cord: 'all below the damage', root: 'legs, arms, face, breath', nmj: 'lids, eyes, throat first', muscle: 'hips and shoulders' },
    also: { cord: 'bladder fails early', root: 'back pain, stretch hurts', nmj: 'botulism: wide pupils', muscle: 'CK high' }
  };
  const HIM = { tap: 'Ankles 0, knees 0', feel: '3 s at the toes, no line', where: 'Legs 2–3, arms 4, face 4', also: 'Leg raise hurts at 45°' };
  /* what the leg does: test × place. deg = foot movement, n = beats, felt = 0 to 1, stop = where the signal ends */
  const OUT = {
    push: { none: { deg: [20], ok: 'full' }, cord: { deg: [7], ok: 'weak' }, root: { deg: [7], ok: 'weak' }, nmj: { deg: [18, 12, 6], ok: 'weak' }, muscle: { deg: [7], ok: 'weak' } },
    tap: { none: { deg: [10], ok: 'usual' }, cord: { deg: [20, 14, 9], ok: 'more' }, root: { deg: [0], ok: 'gone' }, nmj: { deg: [10], ok: 'usual' }, muscle: { deg: [9], ok: 'usual' } },
    feel: { none: { ok: 'yes' }, cord: { ok: 'line' }, root: { ok: 'less' }, nmj: { ok: 'yes' }, muscle: { ok: 'yes' } }
  };
  const ASK = {
    push: ['How strong is the push?', [['full', 'Full'], ['weak', 'Weak']]],
    tap: ['What does the foot do?', [['more', 'Jumps too much'], ['usual', 'Jumps as usual'], ['gone', 'Nothing']]],
    feel: ['What is felt?', [['yes', 'All of it'], ['less', 'Less at the toes'], ['line', 'Nothing below a line']]]
  };
  const SAY = {
    push: {
      none: 'The order leaves the brain, changes cells in the cord, runs down root and nerve, crosses the junction, and the calf pulls.',
      cord: '<b>Weak.</b> The order stops in the cord, above the cells that move this foot.', root: '<b>Weak.</b> The order leaves the cord and is lost in the damaged roots.',
      nmj: '<b>Weak, and weaker each time.</b> The order arrives, but fewer receptors answer it.', muscle: '<b>Weak.</b> The order arrives in full. The muscle cannot use it.'
    },
    tap: {
      none: 'The tap stretches the calf. The message runs up to the cord and straight back down: a loop that never asks the brain.',
      cord: '<b>Too strong.</b> The loop lies below the damage and has lost its brake. *In the first days it can be silent, so also look for a line on the trunk and test the bladder [@Leonhard2019].',
      root: '<b>Nothing.</b> The loop runs through the damaged roots twice, and a reflex needs all its impulses to arrive at the same moment. A few late ones can still push weakly; they cannot make the foot jump.',
      nmj: '<b>It still jumps.</b> One single impulse gets through even when many tire.', muscle: '<b>It still jumps</b>, smaller, until the muscle is almost gone. The loop itself is whole.'
    },
    feel: {
      none: 'Vibration climbs a sensory fiber, passes the root and goes up the back of the cord.',
      cord: '<b>Nothing below a line.</b> Every fiber from below is cut at one level, so numbness ends at a line on the trunk.',
      root: '<b>Less at the toes, and no line.</b> The longest fibers cross the most damage. Tingling comes first.',
      nmj: '<b>Normal.</b> Junctions carry orders, not feelings.', muscle: '<b>Normal.</b> The sensory fibers are not touched.'
    }
  };
  /* leg from the side, ankle at 0,0: x, y, and how much the point turns with the foot */
  const LEG = [[36, -236, 0], [39, -190, 0], [34, -130, 0], [27, -70, 0], [23, -30, .12], [31, -5, .55], [54, 12, 1], [86, 26, 1], [113, 37, 1], [131, 46, 1], [136, 55, 1], [127, 62, 1], [100, 61, 1], [70, 56, 1], [40, 56, 1], [10, 62, 1], [-14, 64, 1], [-32, 58, 1], [-39, 44, 1], [-36, 27, .92], [-27, 6, .5], [-23, -20, .15], [-24, -52, 0], [-36, -92, 0], [-52, -132, 0], [-58, -172, 0], [-52, -210, 0], [-44, -236, 0]];
  const CALF = [[-40, -232, 0], [-51, -206, 0], [-55, -172, 0], [-49, -132, 0], [-34, -96, 0], [-26, -70, 0], [-22, -92, 0], [-14, -128, 0], [-10, -170, 0], [-14, -206, 0], [-20, -232, 0]];
  const TEND = [[-28, -82, 0], [-25, -50, .02], [-24, -20, .15], [-28, 6, .5], [-35, 30, .95], [-35, 42, 1]];

  const BONES = [[[25, -240, 0], [16, -160, 0], [12, -80, 0], [16, -26, 0], [12, -11, .1], [-6, -9, .1], [-8, -26, 0], [-2, -80, 0], [-2, -160, 0], [1, -240, 0]],
    [[-9, -2, .9], [5, -5, .9], [19, 4, 1], [22, 14, 1], [8, 17, 1], [-8, 13, 1]], [[-10, 17, 1], [6, 21, 1], [17, 29, 1], [10, 41, 1], [-12, 50, 1], [-29, 49, 1], [-33, 37, 1], [-26, 25, 1]],
    [[25, 11, 1], [41, 18, 1], [53, 27, 1], [50, 41, 1], [36, 42, 1], [22, 28, 1]], [[57, 28, 1], [74, 35, 1], [97, 42, 1], [101, 50, 1], [92, 53, 1], [70, 47, 1], [55, 41, 1]], [[105, 46, 1], [120, 49, 1], [129, 54, 1], [122, 58, 1], [106, 56, 1]]];
  G.define('places', {
    wide: [1456, 300], tall: [1048, 300], steps: 8, breakAt: 1100,
    aria: 'The route of an order from the spinal cord through root, nerve and junction to the calf muscle, with buttons to damage one place and test the leg.',
    build(x) {
      const st = x.st = { hurt: 'none', test: null, seen: {}, him: false, pick: null, solved: false };
      const L = x.tall ? { hx: 0, c0: 0, cw: 262, him: 0 } : { hx: 0, c0: 150, cw: 262, him: 1212 };
      const cx = i => L.c0 + L.cw * (i + .5), art = S('g', null, x.svg), D = x.D = {};
      if (x.tall) x.svg.style.marginBottom = '.2em';
      const ox = L.c0;                                               /* the art is drawn for a chain that starts at 0 */
      const g = S('g', { transform: 'translate(' + ox + ' 0)' }, art);
      const paper = C.cream, pale = mix(C.g1, C.white, .35), nerve = '#E6DFCF', nerveD = mix(C.hair, C.slate, .45);

      /* ---- cord: seen from the front and a little below, cut across; front at the top of the cut */
      const X = 124, Y = 212, RX = 92, RY = 54, gc = S('g', null, g), rim = [];
      for (let i = 0; i <= 40; i++) { const a = Math.PI + Math.PI * i / 40; rim.push([X + RX * Math.cos(a), Y + RY * Math.sin(a)]); }
      const colPts = [[X - 82, 6], [X - 86, 70], [X - 90, 150], [X - RX, Y]].concat(rim.slice(1, -1)).concat([[X + RX, Y], [X + 90, 150], [X + 86, 70], [X + 82, 6]]);
      const colD = 'M' + r1(X - 82) + ' 6L' + r1(X - RX) + ' ' + Y + G.poly(rim).replace('M', 'L') + 'L' + r1(X + 82) + ' 6Z', cid = G.uid('c');
      S('path', { d: colD }, S('clipPath', { id: cid }, x.defs));
      const grd = S('linearGradient', { id: cid + 'g', x1: 0, y1: 0, x2: 1, y2: 0 }, x.defs); [[0, mix(C.g2, C.white, .15)], [.22, mix(C.g1, C.white, .2)], [.5, mix(C.g1, C.white, .62)], [.78, mix(C.g1, C.white, .2)], [1, mix(C.g2, C.white, .1)]].forEach(q => S('stop', { offset: q[0], 'stop-color': q[1] }, grd));
      S('path', { d: colD, fill: 'url(#' + cid + 'g)' }, gc);
      const inCol = S('g', { 'clip-path': 'url(#' + cid + ')' }, gc);
      S('path', { d: 'M' + X + ' 0V' + (Y - RY + 6), stroke: mix(C.slate, C.g2, .35), 'stroke-width': 2, fill: 'none' }, inCol);      /* groove at the front */
      S('path', { d: 'M' + (X + 60) + ' 0L' + (X + 62) + ' 140V' + (Y - 10) + 'M' + (X + 11) + ' 0L' + (X + 13) + ' 150V' + (Y - 40), stroke: C.g3, 'stroke-width': 1.8, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round', fill: 'none' }, inCol);
      D.down0 = [[X + 60, -10], [X + 61, 60], [X + 62, 140], [X + 62, Y + 6]]; D.up0 = [[X + 13, Y + 34], [X + 13, 150], [X + 12, 60], [X + 11, -10]];
      S('path', { d: 'M' + (X - 82) + ' 6L' + (X - RX) + ' ' + Y + 'M' + (X + 82) + ' 6L' + (X + RX) + ' ' + Y, stroke: C.slate, 'stroke-width': 2.4, 'stroke-linecap': 'round', fill: 'none' }, gc);
      const face = S('g', null, gc);
      S('ellipse', { cx: X, cy: Y, rx: RX, ry: RY, fill: mix(C.g1, C.white, .7), stroke: C.slate, 'stroke-width': 2.4 }, face);
      const HG = [[0, -.13], [.1, -.17], [.15, -.36], [.24, -.56], [.4, -.63], [.55, -.5], [.56, -.24], [.42, -.03], [.35, .16], [.42, .42], [.5, .66], [.42, .74], [.3, .6], [.2, .32], [.11, .14], [0, .1]], gm = HG.concat(HG.slice(1, -1).reverse().map(q => [-q[0], q[1]])).map(q => [X + q[0] * RX, Y + q[1] * RY]);
      const gmD = G.spline(gm, true), gid = G.uid('g'); S('path', { d: gmD }, S('clipPath', { id: gid }, x.defs));
      S('path', { d: gmD, fill: mix(C.g2, C.white, .12), stroke: mix(C.slate, C.g3, .3), 'stroke-width': 1.6 }, face);
      const sh = S('g', { 'clip-path': 'url(#' + gid + ')' }, face); [9, 6, 3].forEach(w => S('path', { d: gmD, fill: 'none', stroke: C.g3, 'stroke-width': w, 'stroke-opacity': .16 }, sh));
      S('path', { d: 'M' + X + ' ' + (Y - RY) + 'V' + (Y - 12), stroke: mix(C.slate, C.g2, .2), 'stroke-width': 1.8 }, face); S('path', { d: 'M' + X + ' ' + (Y + 10) + 'V' + (Y + RY), stroke: mix(C.slate, C.g2, .5), 'stroke-width': 1.3 }, face);
      S('ellipse', { cx: X, cy: Y - 1, rx: 4, ry: 2.6, fill: C.white, stroke: C.slate, 'stroke-width': 1.2 }, face);
      const MN = [X + .43 * RX, Y - .38 * RY];

      /* ---- roots, ganglion, nerve */
      const U = [330, 176], gn = S('g', null, g), VR = [[X + 80, Y - 27], [X + 118, Y - 40], [X + 164, Y - 36], [U[0], U[1] + 1]], DR = [[X + 72, Y + 32], [X + 112, Y + 30], [X + 160, Y - 2], [U[0] - 14, U[1] + 6]], TR = [[U[0] - 34, U[1] + 2], [400, 146], [520, 86], [640, 46], [760, 26], [846, 32], [884, 56], [900, 96]];
      const gE = S('g', null, gn), gF = S('g', null, gn), tubeOf = (pts, r) => { const t = G.tube(pts, r); S('path', { d: t.d, fill: nerveD, stroke: nerveD, 'stroke-width': 3.6, 'stroke-linejoin': 'round' }, gE); S('path', { d: t.d, fill: nerve }, gF); return t; };
      const tap = t => clamp(t / .22, .32, 1);
      tubeOf(DR, t => 8.5 * tap(t) + 10 * Math.exp(-Math.pow((t - .6) / .15, 2))); tubeOf(VR, t => 8.5 * tap(t)); tubeOf(TR, t => 16 - 4 * t);
      /* two fibers with their coat; motor above, sensory below */
      const off = (p, d) => G.sample(p, 10).map((q, i, a) => { const u = a[Math.max(0, i - 1)], v = a[Math.min(a.length - 1, i + 1)], l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [q[0] + (v[1] - u[1]) / l * d, q[1] - (v[0] - u[0]) / l * d]; });
      const mTr = off(TR, 6).slice(4), sTr = off(TR, -6).slice(4);
      const LX = 890, LY = 222, leg = q => [LX + q[0], LY + q[1]];
      D.motor = [MN].concat(G.sample([[X + .56 * RX, Y - .55 * RY], [X + 118, Y - 41], [X + 164, Y - 37], [mTr[0][0], mTr[0][1]]], 10)).concat(mTr.slice(1));
      const sEnd = sTr[sTr.length - 1];
      D.ia = G.sample([leg([-34, -150]), leg([-30, -186]), [sEnd[0], sEnd[1]]], 8).slice(0, -1).concat(sTr.slice().reverse()).concat(G.sample([[U[0] - 30, U[1] + 10], [X + 160, Y - 2], [X + 112, Y + 30], [X + 66, Y + 34], [X + .43 * RX, Y + .5 * RY], [X + .36 * RX, Y + .1 * RY], [MN[0] - 3, MN[1] + 9]], 10));
      D.toe = pose => G.sample([[116, 44, 1], [80, 40, 1], [40, 44, 1], [4, 34, 1], [-14, 8, .5], [-10, -40, .05], [-6, -100, 0], [-14, -170, 0]].map(q => leg(turn(q, pose))).concat([[sEnd[0], sEnd[1]]]), 8);
      D.feel = G.sample([[U[0] - 30, U[1] + 10], [X + 160, Y - 2], [X + 112, Y + 30], [X + 66, Y + 34], [X + 13, Y + 34]], 10).concat(G.sample(D.up0, 10));
      const beads = (pts, from, to) => { const T = new G.Track(pts), n = Math.max(1, Math.round((to - from) / 25)), l = (to - from) / n, a = []; for (let i = 0; i < n; i++) { const q = T.slice(from + i * l + 2.6, from + (i + 1) * l - 2.6); a.push(S('path', { d: G.poly(q), fill: 'none', stroke: mix(C.slate, C.g3, .1), 'stroke-width': 8.4, 'stroke-linecap': 'round' }, gn)); a.push(S('path', { d: G.poly(q), fill: 'none', stroke: C.white, 'stroke-width': 5.4, 'stroke-linecap': 'round', class: 'gb-c' }, gn)); } return a; };
      const Tm = new G.Track(D.motor), sAll = sTr.slice().reverse(), sPath = sAll.concat(G.sample([[U[0] - 30, U[1] + 10], [X + 160, Y - 2], [X + 112, Y + 30], [X + 74, Y + 34]], 10)), Ts = new G.Track(sPath);
      S('path', { d: G.poly(D.motor), fill: 'none', stroke: C.slate, 'stroke-width': 2 }, gn); S('path', { d: G.poly(sPath), fill: 'none', stroke: C.slate, 'stroke-width': 2 }, gn);
      const mb = beads(D.motor, 62, Tm.len - 6), sb = beads(sPath, 6, Ts.len - 8);
      D.rootBeads = mb.filter((e, i) => i % 2 && i < 18).concat(sb.filter((e, i) => i % 2 && i > sb.length - 18));
      S('ellipse', { cx: X + 176, cy: Y - 10, rx: 9, ry: 8, fill: mix(C.sky, C.white, .45), stroke: C.slate, 'stroke-width': 1.8 }, gn);   /* its cell, in the ganglion */

      /* ---- leg */
      const gl = S('g', null, g), lid = G.uid('l');
      D.skin = S('path', { fill: pale }, gl); const lc = S('path', null, S('clipPath', { id: lid }, x.defs)); D.skinClip = lc;
      const inner = S('g', { 'clip-path': 'url(#' + lid + ')' }, gl); D.shade = [16, 10, 5].map(w => S('path', { fill: 'none', stroke: C.g3, 'stroke-opacity': .13, 'stroke-width': w * 2 }, inner));
      D.bone = S('path', { fill: mix(C.band, C.white, .45), stroke: mix(C.hair, C.slate, .3), 'stroke-width': 1.3 }, inner);
      D.tend = S('path', { fill: 'none', stroke: mix(C.band, C.hair, .35), 'stroke-width': 9, 'stroke-linecap': 'round' }, inner); D.tend2 = S('path', { fill: 'none', stroke: mix(C.hair, C.slate, .5), 'stroke-width': 1.2 }, inner);
      D.calf = S('path', { fill: '#D9B7B4', stroke: '#8E5A5C', 'stroke-width': 1.8, class: 'gb-c' }, inner); D.grain = S('path', { fill: 'none', stroke: '#8E5A5C', 'stroke-opacity': .5, 'stroke-width': 1.2 }, inner);
      D.line = S('path', { fill: 'none', stroke: C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gl); D.ink = S('path', { fill: 'none', stroke: C.slate, 'stroke-width': 1.4, 'stroke-linecap': 'round' }, gl);
      D.toeLine = S('path', { fill: 'none', stroke: mix(C.slate, C.g3, .4), 'stroke-width': 2 }, inner);
      function turn(q, p) { const a = p * q[2] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [q[0] * c - q[1] * s, q[0] * s + q[1] * c]; }
      D.pose = (deg, pull) => {                                      /* deg: toes go down; pull 0 to 1: the calf shortens and thickens */
        const pts = LEG.map(q => leg(turn([q[0] - (q[0] < -40 && q[1] < -100 ? 5 * pull : 0), q[1], q[2]], deg))), all = G.sample(pts, 8, true), d = G.poly(all, true), n = all.length, open = all.slice(0, n - 8);
        D.skin.setAttribute('d', d); lc.setAttribute('d', d); D.shade.forEach(e => e.setAttribute('d', d)); D.line.setAttribute('d', G.poly(open));
        const cf = CALF.map(q => leg([q[0] - (q[0] < -30 ? 5 : -3) * pull, -232 + (q[1] + 232) * (1 - .07 * pull)])); D.calf.setAttribute('d', G.spline(cf, true));
        D.grain.setAttribute('d', [.25, .5, .75].map(u => G.spline([0, 1, 2, 3, 4].map(i => { const a = cf[i], b = cf[10 - i]; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; }))).join(''));
        const td = TEND.map((q, i) => { const z = turn(q, deg); return leg([z[0], z[1] - (i ? 0 : 9 * pull)]); }); D.tend.setAttribute('d', G.spline(td)); D.tend2.setAttribute('d', G.spline(td.map(q => [q[0] + 4, q[1]])));
        D.bone.setAttribute('d', BONES.map(b => G.spline(b.map(q => leg(turn(q, deg))), true)).join(''));
        D.toeLine.setAttribute('d', G.poly(D.toe(deg)));
        const w = (a) => G.spline(a.map(q => leg(turn(q, deg)))); D.ink.setAttribute('d', w([[112, 47, 1], [122, 52, 1], [134, 53, 1]]) + w([[-4, -8, .3], [4, 2, .5], [2, 12, .8]]));
        D.cur = [deg, pull];
      };
      D.entry = leg([-34, -128]);

      /* ---- junction in a lens */
      const Jx = 655, Jy = 206, JR = 84, gj = S('g', null, g), en = D.entry; D.lens = gj;
      const dx = en[0] - Jx, dy = en[1] - Jy, dd = Math.hypot(dx, dy), base = Math.atan2(dy, dx), t1 = Math.acos((JR - 9) / dd);
      [1, -1].forEach(k => S('path', { d: 'M' + r1(Jx + JR * Math.cos(base + k * t1)) + ' ' + r1(Jy + JR * Math.sin(base + k * t1)) + 'L' + r1(en[0] + 9 * Math.cos(base + k * t1)) + ' ' + r1(en[1] + 9 * Math.sin(base + k * t1)), class: 'gb-lead' }, gj));
      S('circle', { cx: r1(en[0]), cy: r1(en[1]), r: 9, fill: 'none', stroke: C.navy, 'stroke-width': 1.8 }, gj);
      const jid = G.uid('j'); S('circle', { cx: Jx, cy: Jy, r: JR }, S('clipPath', { id: jid }, x.defs));
      S('circle', { cx: Jx, cy: Jy, r: JR, fill: mix(C.cream, C.white, .5) }, gj); const jj = S('g', { 'clip-path': 'url(#' + jid + ')' }, gj);
      const mus = [[Jx - 100, Jy + 24], [Jx - 62, Jy + 22], [Jx - 48, Jy + 24, ], [Jx - 43, Jy + 50], [Jx - 34, Jy + 50], [Jx - 29, Jy + 24], [Jx - 12, Jy + 21], [Jx - 6, Jy + 50], [Jx + 5, Jy + 50], [Jx + 11, Jy + 21], [Jx + 28, Jy + 24], [Jx + 33, Jy + 50], [Jx + 43, Jy + 50], [Jx + 48, Jy + 24], [Jx + 62, Jy + 22], [Jx + 100, Jy + 24]];
      D.jm = S('path', { d: G.spline(mus, false, .8) + 'L' + (Jx + 100) + ' ' + (Jy + 100) + 'L' + (Jx - 100) + ' ' + (Jy + 100) + 'Z', fill: '#E4CBC8', stroke: '#8E5A5C', 'stroke-width': 2 }, jj);
      const bou = [[Jx - 13, Jy - 100], [Jx - 14, Jy - 66], [Jx - 30, Jy - 48], [Jx - 60, Jy - 28], [Jx - 66, Jy - 2], [Jx - 52, Jy + 9], [Jx, Jy + 7], [Jx + 52, Jy + 9], [Jx + 66, Jy - 2], [Jx + 60, Jy - 28], [Jx + 30, Jy - 48], [Jx + 14, Jy - 66], [Jx + 13, Jy - 100]];
      D.bou = S('path', { d: G.spline(bou), fill: mix(C.g1, C.white, .45), stroke: C.slate, 'stroke-width': 2.2, class: 'gb-c' }, jj);
      const VS = [[-42, -10], [-26, -18], [-9, -11], [9, -18], [26, -11], [42, -16], [-32, -30], [-12, -34], [12, -36], [32, -30]];
      D.ves = VS.map((q, i) => S('circle', { cx: Jx + q[0], cy: Jy + q[1], r: 6.4, fill: mix(C.sky, C.white, .55), stroke: C.blue, 'stroke-width': 1.5 }, jj));
      D.rec = [-56, -22, -17, 16, 21, 55, -52, -26, 25, 52].map((q, i) => S('path', { d: 'M' + (Jx + q - 2) + ' ' + (Jy + 17 + (i > 5 ? 6 : 0)) + 'v11M' + (Jx + q + 2) + ' ' + (Jy + 17 + (i > 5 ? 6 : 0)) + 'v11', stroke: C.navy, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none', class: 'gb-c' }, jj));
      D.ach = S('g', null, jj);
      S('circle', { cx: Jx, cy: Jy, r: JR, fill: 'none', stroke: C.navy, 'stroke-width': 2 }, gj);

      /* ---- lesions */
      const les = S('g', null, g); D.les = {};
      const mk = k => D.les[k] = S('g', { class: 'gb-f gb-off' }, les), crim = { fill: C.crimson, 'fill-opacity': .86, stroke: C.crimsonD, 'stroke-width': 2, 'stroke-linejoin': 'round' };
      S('path', Object.assign({ d: G.spline([[X - 70, 78], [X - 34, 68], [X + 6, 74], [X + 40, 66], [X + 72, 76], [X + 77, 92], [X + 66, 106], [X + 26, 102], [X - 10, 110], [X - 46, 103], [X - 76, 96]], true) }, crim), mk('cord'));
      mk('root'); mk('nmj'); mk('muscle');
      D.setHurt = (p, both) => {
        Object.keys(D.les).forEach(k => D.les[k].classList.toggle('gb-off', k !== p));
        D.rootBeads.forEach((e, i) => { const on = p === 'root'; e.style.stroke = on ? C.crimson : C.white; e.style.strokeWidth = on ? (i % 3 === 1 ? 2.2 : 3.6) : ''; });
        D.rec.forEach((e, i) => { const on = p === 'nmj' && i % 3 !== 0; e.style.stroke = on ? C.crimson : C.navy; e.style.strokeDasharray = on ? '3 4' : ''; e.style.opacity = on ? .8 : 1; });
        const m = p === 'muscle' || both; D.calf.style.fill = m ? mix(C.crimson, C.white, .18) : ''; D.calf.style.stroke = m ? C.crimsonD : '';
      };
      D.over = S('g', null, g); D.move = S('g', null, g);

      /* ---- hammer and tuning fork */
      const tool = S('g', { class: 'gb-f' }, g), hm = D.hammer = S('g', { class: 'gb-f gb-off' }, tool), fk = D.fork = S('g', { class: 'gb-f gb-off' }, tool);
      D.hm = S('g', null, hm); S('path', { d: 'M-22 -3L-92 34L-89 41L-18 6Z', fill: mix(C.g2, C.white, .3), stroke: C.slate, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, D.hm); S('path', { d: 'M0 0L-24 -22Q-32 -24 -34 -15L-22 17Q-18 23 -12 18Z', fill: C.slate, stroke: C.navy, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, D.hm);
      D.hamAt = a => D.hm.setAttribute('transform', 'translate(' + (LX - 27) + ' ' + (LY - 12) + ') rotate(' + r1(a) + ' -92 38)'); D.hamAt(-24);
      D.fk = S('g', { transform: 'translate(' + (LX + 118) + ' ' + (LY + 36) + ')' }, fk);
      D.tines = S('path', { d: '', fill: 'none', stroke: C.slate, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, D.fk); D.tine = k => D.tines.setAttribute('d', 'M0 0V-30M' + r1(-8 - k) + ' -84L-8 -44Q-8 -31 0 -31Q8 -31 8 -44L' + r1(8 + k) + ' -84'); D.tine(0);

      /* ---- his body, seen at the end */
      if (!x.tall) {
        D.him = S('g', { class: 'gb-f gb-off' }, x.svg);
        if (window.AnatomyKit && window.AnatomyKit.bodymap) { try { window.AnatomyKit.bodymap(D.him, { view: 'front', box: { x: L.him + 6, y: 2, w: 176, h: 298 }, legend: false, names: false, story: false, cols: {} }).set({ weak: { arm: 4, hip: 3, thigh: 3, leg: 2, foot: 2, neck: 4, face: 4 } }, false); } catch (e) { console.warn(e); } }
      }

      /* ---- words on the art */
      const tx = S('g', null, g); D.w1 = S('g', { class: 'gb-f' }, tx); G.text(D.w1, X + 104, 26, 'orders from the brain', { c: 's' }); S('path', { d: 'M' + (X + 98) + ' 19H' + (X + 66), class: 'gb-lead' }, D.w1);
      D.say = S('g', { class: 'gb-f' }, tx); D.felt = G.text(D.say, X + 104, 54, '', { c: 'b' });

      /* ---- pulses. stop < 1: the signal ends there; weak: a thin remainder gets through */
      const run = (pts, ms, stop, color, q) => {
        q = q || {}; const T = new G.Track(pts), go = (end, thin, delay, done) => {
          const tr = S('path', { fill: 'none', stroke: color, 'stroke-width': thin ? 2.4 : 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': thin ? .75 : .9 }, D.over), dot = S('circle', { cx: r1(pts[0][0]), cy: r1(pts[0][1]), r: thin ? 4 : 7, fill: color, stroke: C.white, 'stroke-width': thin ? 1.4 : 2 }, D.over);
          x.tween(ms * end, k => { const s = T.len * end * k, a = T.at(s); dot.setAttribute('cx', r1(a.x)); dot.setAttribute('cy', r1(a.y)); tr.setAttribute('d', G.poly(T.slice(0, Math.max(.5, s)))); }, { ease: G.ease.lin, delay, done: () => { if (end < 1) { dot.setAttribute('fill', C.g3); tr.setAttribute('stroke-opacity', .45); } else dot.remove(); if (done) done(); } });
        };
        if (stop < 1 && q.weak) { go(stop, false, 0); go(1, true, 160, q.done); } else go(stop, !!q.thin, 0, q.done);
      };
      /* how far the toes went: a thin arc that stays when the foot is back */
      D.arc = a => { while (D.move.firstChild) D.move.removeChild(D.move.firstChild); if (!a) return; const R = 156, a1 = 27 * Math.PI / 180, a0 = a1 - a * Math.PI / 180 * 1.6, pt = q => [LX + R * Math.cos(q), LY + R * Math.sin(q)], m = []; for (let i = 0; i <= 10; i++) m.push(pt(lerp(a0, a1, i / 10))); S('path', { d: G.poly(m), fill: 'none', stroke: C.navy, 'stroke-width': 2, 'stroke-linecap': 'round' }, D.move); const e = pt(a1); S('path', { d: G.head(e[0], e[1], a1 + Math.PI / 2 - .06, 12, 5.4), fill: C.navy }, D.move); };
      /* the kick: up, back, and the arc is left behind */
      const kick = (degs, slow, done) => {
        const top = Math.max.apply(0, degs); if (top <= 0) { if (done) done(); return; } if (x.fast || G.still()) { D.pose(0, 0); D.arc(top); if (done) done(); return; }
        let i = 0; const one = () => { const a = degs[i], pull = clamp(a / 20, .2, 1); x.tween(slow ? 380 : 140, k => D.pose(a * k, pull * k), { ease: G.ease.out, done: () => { if (i === 0) D.arc(top); x.later(slow ? 340 : 50, () => x.tween(slow ? 420 : 230, k => D.pose(a * (1 - k), pull * (1 - k)), { done: () => { if (++i >= degs.length) { if (done) done(); } else x.later(slow ? 160 : 20, one); } })); } }); }; one();
      };
      const ves = on => { while (D.ach.firstChild) D.ach.removeChild(D.ach.firstChild); if (on) for (let i = 0; i < 16; i++) S('circle', { cx: Jx - 48 + i * 6.4, cy: Jy + 11 + (i % 3) * 3, r: 2.3, fill: C.blue }, D.ach); };
      const wipe = () => { while (D.over.firstChild) D.over.removeChild(D.over.firstChild); };
      D.clear = () => { wipe(); ves(false); D.arc(0); D.pose(0, 0); D.hamAt(-24); D.tine(0); };
      D.tool = t => { D.hammer.classList.toggle('gb-off', t !== 'tap'); D.fork.classList.toggle('gb-off', t !== 'feel'); };
      /* play one test on the present damage */
      D.play = (test, p, done) => {
        D.clear(); D.tool(test); const o = OUT[test][p], fin = () => { if (done) done(); };
        if (test === 'push') {
          const beat = i => { ves(false); run(D.down0, 520, p === 'cord' ? .5 : 1, C.blue, { weak: true, done: () => run(D.motor, 900, p === 'root' ? .2 : 1, C.blue, { weak: true, thin: p === 'cord', done: () => { ves(true); kick([o.deg[i]], true, () => { if (i + 1 < o.deg.length && !x.fast) { wipe(); beat(i + 1); } else fin(); }); } }) }); };
          beat(0);
        } else if (test === 'tap') {
          x.tween(260, k => D.hamAt(-24 + 24 * k), { ease: t => t * t, done: () => { x.tween(420, k => D.hamAt(-24 * k)); run(D.ia, 900, p === 'root' ? .74 : 1, C.sky, { done: () => { if (p === 'root') { fin(); return; } run(D.motor, 800, 1, C.blue, { done: () => { ves(true); kick(o.deg, false, fin); } }); } }); } });
        } else {
          x.loop(t => D.tine(3 * Math.sin(t * 40) * Math.exp(-t / 2.4)));
          run(D.toe(0), 620, 1, C.sky, { done: () => run(sAll, 620, 1, C.sky, { done: () => run(D.feel, 900, p === 'root' ? .2 : p === 'cord' ? .8 : 1, C.sky, { weak: p === 'root', done: fin }) }) });
        }
      };
      D.pose(0, 0);

      /* ---- the table: columns stand under the drawing */
      const tb = x.table = H('div', { class: 'gb-pt' + (x.tall ? ' tall' : ''), role: 'table', 'aria-label': 'What each kind of damage does' }, x.w); x.cell = {}; x.head = {};
      const rowEl = c => H('div', { class: 'gb-pr' + (c || ''), role: 'row' }, tb), hd = rowEl(' hd');
      if (!x.tall) H('span', { role: 'columnheader', class: 'gb-prh', text: 'Hurt one' }, hd);
      x.hurtWord = hd.firstChild;
      P.forEach((p, i) => { const c = H('span', { role: 'columnheader', class: 'gb-ph', 'data-p': p }, hd); x.head[p] = H('button', { type: 'button', class: 'gb-phb', html: '<i>' + (i + 1) + '</i>' + NAME[p] }, c); x.head[p].addEventListener('click', e => { x.headClick(p); if (e.detail > 0) x.head[p].blur(); }); });
      x.himHead = H('span', { role: 'columnheader', class: 'gb-him gb-f', text: 'Kenji, 13:40' }, hd);
      ROW.forEach(r => { const q = rowEl(); H('span', { role: 'rowheader', class: 'gb-prh', text: RNAME[r] }, q); P.forEach(p => { const c = H('span', { role: 'cell', class: 'gb-cell', 'data-p': p }, q); x.cell[r + p] = c; }); x.cell[r + 'him'] = H('span', { role: 'cell', class: 'gb-cell gb-him' }, q); });

      /* ---- buttons */
      const ct = H('div', { class: 'gb-ctl gb-pctl' }, x.w); x.ctl = ct; x.w.classList.toggle('gb-tallw', x.tall);
      x.bTest = x.seg(ct, 'Test', [['push', 'Push down'], ['tap', 'Tap the tendon'], ['feel', 'Tuning fork']], t => x.live(() => x.ask(t)));
      x.bAns = H('div', { class: 'gb-seg gb-ans' }, ct);
      x.bFix = x.seg(ct, '', [['none', 'Repair']], () => x.live(() => x.hurt('none')));

      x.paint = () => {
        ROW.forEach(r => P.forEach(p => { const c = x.cell[r + p], on = st.seen[r + p]; c.textContent = on ? CELL[r][p] : '?'; c.classList.toggle('q', !on); }));
        ROW.forEach(r => { const c = x.cell[r + 'him']; c.textContent = st.him ? HIM[r] : ''; }); x.himHead.classList.toggle('gb-off', !st.him); if (!x.tall) x.hurtWord.style.visibility = st.him ? 'hidden' : ''; if (D.him) D.him.classList.toggle('gb-off', !st.him);
        const pick = st.solved ? 'root' : st.pick; P.forEach(p => { x.table.querySelectorAll('[data-p="' + p + '"]').forEach(e => { e.classList.toggle('on', !!pick && pick === p); e.classList.toggle('fade', st.solved && p !== 'root'); }); x.head[p].setAttribute('aria-pressed', String(st.him ? pick === p : st.hurt === p || (st.both && p === 'muscle'))); });
        x.bTest.press(st.test); x.ctl.style.visibility = st.him ? 'hidden' : ''; x.bFix.style.visibility = st.hurt === 'none' ? 'hidden' : '';
      };
      x.setHurt = (p, both) => { st.hurt = p; st.both = !!both; D.setHurt(p, both); D.clear(); D.tool(null); };
      x.answers = (test, sel) => {
        x.bAns.innerHTML = ''; x.bAns.style.display = test ? '' : 'none'; if (!test) return; H('span', { text: ASK[test][0] }, x.bAns); const ok = OUT[test][st.hurt].ok;
        ASK[test][1].forEach(a => { const b = H('button', { type: 'button', class: 'gb-btn' + (sel != null ? a[0] === ok ? ' ok' : sel === a[0] ? ' no' : '' : ''), text: a[1] }, x.bAns); if (sel != null) b.disabled = true; else b.addEventListener('click', () => x.live(() => x.test(test, a[0]))); });
      };
      /* mouse: choose the damage, ask, answer, watch */
      x.hurt = p => { x.clear(); x.dirty = true; if (st.him) { st.him = false; st.solved = false; st.pick = null; } x.setHurt(p); st.test = null; x.answers(null); x.paint(); x.cap(p === 'none' ? 'Everything works. Test the leg, then hurt one place.' : '<b>' + NAME[p] + '</b> ' + (p === 'root' ? 'are' : 'is') + ' damaged. Choose a test and say what will happen before you look.'); };
      x.ask = t => { x.clear(); x.dirty = true; D.clear(); st.test = t; if (st.hurt === 'none') { x.test(t, null); return; } x.answers(t); x.paint(); D.tool(t); x.cap('Damage: <b>' + NAME[st.hurt].toLowerCase() + '</b>. Predict first.'); };
      x.test = (t, sel) => { x.clear(); x.dirty = true; st.test = t; if (st.hurt !== 'none') x.answers(t, sel || ''); D.play(t, st.hurt); const shown = () => { if (t !== 'push' && st.hurt !== 'none') { st.seen[t + st.hurt] = 1; st.seen['where' + st.hurt] = 1; st.seen['also' + st.hurt] = 1; } x.paint(); x.cap(SAY[t][st.hurt]); }; if (sel == null) { x.paint(); x.cap(SAY[t][st.hurt]); } else x.later(t === 'push' ? 1500 : 2100, shown); };
      x.headClick = p => { if (!st.him) { x.live(() => x.hurt(p)); return; } x.live(() => { x.clear(); x.dirty = true; if (p === 'root') { st.solved = true; st.pick = p; x.cap(FINAL); x.setHurt('root'); } else { st.pick = p; x.cap(NOT[p]); } x.paint(); }); };
    },
    run(x, n, how) {
      const st = x.st, D = x.D, col = p => ROW.forEach(r => { st.seen[r + p] = 1; });
      st.seen = {}; st.him = false; st.solved = false; st.pick = null; st.test = null; x.answers(null);
      if (n >= 3) { st.seen.tapcord = st.seen.feelcord = st.seen.wherecord = st.seen.alsocord = 1; } if (n >= 5) col('root'); if (n >= 6) { col('nmj'); col('muscle'); }
      const hurt = n <= 1 ? 'none' : n <= 3 ? 'cord' : n <= 5 ? 'root' : n === 6 ? 'nmj' : n === 7 ? 'none' : 'root'; x.setHurt(hurt, n === 6);
      if (n === 0) { st.test = 'push'; x.cap('To push the foot down, an order must pass four places: <b>cord, root and nerve, junction, muscle</b>. Damage in any one of them makes the leg weak.'); if (how || x.o.play !== false) x.D.play('push', 'none'); }
      if (n === 1) { st.test = 'tap'; x.cap(SAY.tap.none.replace('a loop', '<b>a loop</b>')); D.play('tap', 'none'); }
      if (n === 2) { x.answers('tap'); st.test = 'tap'; D.tool('tap'); x.cap('Damage in the <b>cord</b>, higher up. He cannot push the foot down. <b>Now tap the tendon: what does the foot do?</b>'); }
      if (n === 3) { st.test = 'tap'; x.answers('tap', ''); D.play('tap', 'cord'); x.cap(SAY.tap.cord); }
      if (n === 4) { x.answers('tap'); st.test = 'tap'; D.tool('tap'); x.cap('Now the <b>roots and nerves</b>. The push is weak again, exactly as before. <b>What does the tap do this time?</b>'); }
      if (n === 5) { st.test = 'tap'; x.answers('tap', ''); D.play('tap', 'root'); x.cap(SAY.tap.root); }
      if (n === 6) { st.test = 'tap'; D.play('tap', 'nmj'); x.cap('Damage in the <b>junction</b> or the <b>muscle</b>: weak too, but the loop is whole. The foot still jumps, and feeling is normal.'); }
      if (n >= 7) st.him = true;
      if (n === 7) x.cap('These are <b>his</b> findings. Go down the rows. <b>Which column is he in?</b>');
      if (n === 8) { st.solved = true; x.cap(FINAL); }
      x.paint();
    }
  });
  const FINAL = '<b>Roots and nerves, all of them at once.</b> Reflexes gone, toes numb without a line, face and arms weak as well: no single spot in the cord, no junction and no muscle does all of this.';
  const NOT = {
    cord: '<b>Not the cord.</b> A cord lesion cannot weaken the face, and it leaves a line on the trunk. He has a weak face and no line.',
    nmj: '<b>Not the junction.</b> The knee would still jump, and his toes would feel the fork.',
    muscle: '<b>Not the muscle.</b> The knee would still jump, the toes would feel the fork, and the weakest part would be the hips, not the feet. His CK is 240 (40 to 300).'
  };
  const css = document.createElement('style'); css.id = 'gb-css-places'; css.textContent = `
.gb-pt{border-top:3px solid var(--nv-navy,#0F2B4C);border-bottom:3px solid var(--nv-navy,#0F2B4C);margin-top:.1em}
.gb-pr{display:grid;grid-template-columns:10.302% repeat(4,17.995%) 16.758%;align-items:center;border-top:1.5px solid var(--nv-hair,#C8C2B4);min-height:1.72em}
.gb-pr.hd{border-top:0;border-bottom:1.5px solid var(--nv-navy,#0F2B4C)}.gb-pr.hd+.gb-pr{border-top:0}
.gb-pr>span{font-size:.93em;line-height:1.18;padding:.16em .5em}
.gb-pr>span:first-child{padding-left:0}
.gb-prh{color:var(--nv-muted,#525C68)}
.gb-ph{text-align:center;transition:opacity .4s ease}.gb-phb{font:inherit;font-weight:700;color:var(--nv-navy,#0F2B4C);background:none;border:0;border-bottom:3px solid transparent;border-radius:0;padding:.22em .3em .1em;cursor:pointer}
.gb-phb i{font:700 1.05em/1 Georgia,serif;color:var(--nv-g3,#8A99A8);margin-right:.4em}
.gb-phb:hover{border-bottom-color:var(--nv-hair,#C8C2B4)}.gb-phb[aria-pressed="true"]{border-bottom-color:var(--nv-crimson,#B81D24)}
.gb-phb:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:1px}
.gb-cell{text-align:center;transition:color .4s ease,opacity .4s ease,background-color .4s ease}
.gb-cell.q{color:var(--nv-g3,#8A99A8)}.gb-cell.on{color:var(--nv-navy,#0F2B4C);font-weight:700;background:var(--nv-band,#ECE8DD)}.gb-cell.fade,.gb-ph.fade{opacity:.4}
@media screen{.gb-pctl{min-height:2.45em}}.gb-pctl{flex-wrap:nowrap;justify-content:flex-start}.gb-pctl .gb-ans{flex:1 1 auto}.gb-tallw .gb-pctl{flex-wrap:wrap}
.gb-him{color:var(--nv-crimson-d,#961720)}.gb-pr>.gb-him{text-align:left;padding-left:.8em;padding-right:0}.gb-pr.hd>.gb-him{font-weight:700}
.gb-pt.tall .gb-pr{grid-template-columns:repeat(4,25%)}.gb-pt.tall .gb-prh{grid-column:1/3;grid-row:1;font-weight:700;padding-left:0;color:var(--nv-navy,#0F2B4C)}.gb-pt.tall .gb-pr:not(.hd)>.gb-him{grid-column:3/5;grid-row:1;text-align:right}.gb-pt.tall .gb-pr.hd>.gb-him{display:none}`;
  if (!document.getElementById(css.id)) document.head.appendChild(css);
})();
/* ================================================================ gbs-days
   Body against time. Left the body, right one row for each part of it from face to ankles, one column for each time he was examined: the darker, the weaker.
   The first sign in each row makes a staircase from the toes to the breath. range "year" goes on to one year, where the stairs are climbed the other way.
   Grades: dossiers/gbs.facts.md section 6. The three columns before the hospital are teaching estimates from his story and are marked as such. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-days']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, clamp = G.clamp;
  const ROWS = [['F', 'Face'], ['N', 'Neck'], ['SA', 'Shoulders'], ['V', 'Breath, L'], ['EF', 'Elbows'], ['WE', 'Wrists'], ['HF', 'Hips'], ['KE', 'Knees'], ['DF', 'Ankles']];
  const col = (a, b, g, n, f, v, sum, x) => Object.assign({ a, b, g: { SA: g[0], EF: g[1], WE: g[2], HF: g[3], KE: g[4], DF: g[5], N: n, F: f, V: v }, sum }, x);
  const ACUTE = [
    col('Mon', 'Day −4', [5, 5, 5, 5, 5, 5], 5, 5, null, 60, { te: 1, rx: null, tag: 'tingling' }), col('Wed', 'Day −2', [5, 5, 5, 4, 4, 3], 5, 5, null, 52, { te: 1, rx: { knee: [1, 1], ankle: [0, 0] } }), col('Thu', 'Day −1', [5, 5, 4, 3, 3, 3], 5, 4, null, 46, { te: 1, rx: { knee: [1, 1], ankle: [0, 0] } }),
    col('Fri', '13:40', [4, 4, 4, 3, 3, 2], 4, 4, 2.5, 40), col('Fri', '20:00', [4, 4, 4, 2, 2, 2], 4, 4, 2.1, 36), col('Sat', '06:00', [3, 4, 3, 2, 2, 1], 3, 3, 1.5, 30), col('Sat', '11:00', [3, 3, 3, 1, 1, 1], 3, 3, 1.1, 24), col('Mon', 'Day 3', [2, 2, 2, 1, 1, 0], 2, 3, 'tube', 16), col('Wed', 'Day 5', [2, 2, 1, 1, 0, 0], 2, 3, .4, 12)];
  const LATE = [
    col('Day', '10', [2, 2, 1, 1, 0, 0], 2, 3, .5, 12), col('', '15', [2, 2, 2, 1, 0, 0], 2, 3, .7, 14), col('', '19', [3, 3, 2, 1, 0, 0], 3, 3, 1, 18), col('', '22', [3, 3, 3, 1, 1, 0], 3, 4, 1.2, 22), col('', '26', [3, 4, 3, 2, 1, 1], 4, 4, 1.5, 28),
    col('', '40', [4, 4, 4, 3, 3, 2], 5, 4, 2.6, 40), col('', '75', [5, 5, 4, 4, 4, 3], 5, 5, null, 50), col('', '120', [5, 5, 5, 4, 4, 4], 5, 5, 4.1, 54), col('1', 'year', [5, 5, 5, 5, 5, 4], 5, 5, 4.7, 58)];
  const D0 = [
    '<b>Monday.</b> Tingling toes in both feet and a deep ache between the shoulder blades. Nothing is weak yet. (The first three columns are estimated from his story.)',
    '<b>Wednesday, the first weakness.</b> He needs the rail on the stairs, and his knees buckle with a stockpot in his hands. Urgent care cannot find his ankle reflexes.',
    '<b>Thursday.</b> His knees give way on the second landing. He goes up the last flight sitting, backward. Air leaks from his lips.',
    '<b>Friday, 13:40.</b> He cannot rise from a chair. No reflex at ankle or knee. Arms, neck and face are 4 of 5: easy to miss, because both sides are equal. <b>Which row would you have watched that night?</b>',
    '<b>The breath.</b> 2.5 L on Friday at 14:00, 1.1 L on Saturday at 11:00. The neck fell with it: a weak neck and a weak face come before the ventilator [@Lawn2001 @Luijten2023].',
    '<b>Wednesday, Day 5: the lowest point</b>, seven days after the first weak step. A shrug, a flicker in hips and fingers. Eyes and pupils are untouched: up is yes, down is no.',
    '<b>It climbed.</b> Tingling toes on Monday. Then the black bars, the first weakness in each row: legs, hands and lips, then arms, neck and breath. Eight in ten people reach the bottom within two weeks [@Fokke2014].'];
  const D1 = [
    'Five days down. <b>Which row will come back first?</b> And which one last?',
    '<b>Day 10.</b> Nothing has moved since Day 5. About four in ten people do not improve in the first four weeks after treatment [@Leonhard2019].',
    '<b>Day 15. The first gain: his wrists.</b> His wife had been told that she would see it in his hands first.',
    '<b>Day 19 to 26.</b> Neck, shoulders and breath return. Day 19, a speaking valve, first words: “Did she ride it?” Day 26, the last night on the ventilator.',
    '<b>Day 40.</b> The same sum as on the first afternoon, 40 of 60, going the other way. Now he leaves for rehabilitation.',
    '<b>Day 75, home. Day 120, a cane outdoors.</b> Arms and hands are full strength. Hips, knees and ankles are not.',
    '<b>One year.</b> He works, and runs slowly beside Emi’s bicycle with tired legs. <b>What went first came back last</b>: black bars, first weakness; blue bars, first gain.'];
  const shade = g => mix(C.cream, C.crimson, g >= 5 ? .02 : .14 + .66 * (5 - g) / 5), lvl = (k, v) => k === 'V' ? (typeof v === 'number' ? clamp(v, 0, 5) : v === 'tube' ? .3 : null) : v;

  G.define('days', {
    wide: [1456, 512], tall: [900, 560], breakAt: 1100, steps: 6,
    aria: 'A body seen from the front beside a chart with one row for each part of the body and one column for each examination; darker cells are weaker.',
    build(x) {
      const yr = x.o.range === 'year', cols = x.cols = yr ? ACUTE.filter((c, i) => i !== 4 && i !== 5).concat(LATE) : ACUTE, L0 = x.L0 = yr ? 7 : 99, D = x.D = {}, svg = x.svg, st = x.st = { n: 0, sel: 0 };
      const bw = x.tall ? 200 : 330, lx = x.tall ? 214 : 372, gx = x.tall ? 330 : 510, gy = 62, W1 = x.W, cw = (W1 - gx) / cols.length, ch = (x.H - gy - 48) / 9; D.cw = cw;
      /* ---- body */
      D.b = S('g', null, svg); let B = null; const bb = { x: 0, y: x.tall ? 70 : 6, w: bw, h: x.tall ? 420 : 500 };
      if (window.AnatomyKit && window.AnatomyKit.bodymap) { try { B = window.AnatomyKit.bodymap(D.b, { view: 'front', box: bb, legend: false, names: false, story: false, cols: {} }); } catch (e) { console.warn(e); } } D.body = B;
      const at = { F: [40, -440], N: [30, -368], SA: [118, -310], V: [40, -196], EF: [128, -166], WE: [147, -34], HF: [96, 40], KE: [92, 215], DF: [82, 430] };
      const lab = S('g', null, svg); ROWS.forEach((q, i) => { const y = gy + ch * (i + .5), p = B ? B.xy(at[q[0]]) : [bw, y]; if (!x.tall) { S('path', { d: 'M' + r1(p[0]) + ' ' + r1(p[1]) + 'L' + (lx - 8) + ' ' + r1(y), class: 'gb-lead' }, lab); S('circle', { cx: r1(p[0]), cy: r1(p[1]), r: 2.6, fill: C.muted }, lab); } G.text(lab, lx, y + 7, x.tall && q[0] === 'V' ? 'Breath, L' : q[1], { c: 'b', fill: q[0] === 'V' ? C.blue : C.navy }); });
      G.text(lab, lx, gy + ch * 9 + 34, 'Sum of 60', { c: 's' });
      /* ---- chart */
      S('path', { d: 'M' + lx + ' ' + (gy - 6) + 'H' + W1, stroke: C.navy, 'stroke-width': 2 }, svg); S('path', { d: 'M' + lx + ' ' + r1(gy + ch * 9 + 6) + 'H' + W1, stroke: C.navy, 'stroke-width': 2 }, svg);
      D.sel = S('rect', { x: 0, y: gy - 58, width: r1(cw), height: r1(x.H - gy + 58), fill: C.band }, svg); svg.insertBefore(D.sel, svg.firstChild.nextSibling);
      const small = cw < 72, tiny = cw < 46, DN = yr ? ['−4', '−2', '−1', '0', '1', '3', '5', '10', '15', '19', '22', '26', '40', '75', '120', '365'] : null; if (tiny) G.text(lab, lx, 46, 'Day', { c: 's' }); D.col = cols.map((c, i) => {
        const g = x.g(svg), X = gx + cw * i, cx = X + cw / 2; if (c.a && !tiny) G.text(g, cx, 22, c.a, { c: c.te ? 's' : 'b', a: 'middle', fill: c.te ? null : C.navy }); G.text(g, cx, tiny && i > 13 && i % 2 ? 24 : 46, tiny ? DN[i] : small ? c.b.replace('Day ', '') : c.b, { c: 's', a: 'middle', size: 20 });
        ROWS.forEach((q, j) => {
          const v = c.g[q[0]], l = lvl(q[0], v), y = gy + ch * j, dark = l != null && l < 2.6 && !c.te;
          S('rect', { x: r1(X + 1.5), y: r1(y + 1.5), width: r1(cw - 3), height: r1(ch - 3), fill: l == null ? 'none' : shade(l), 'fill-opacity': c.te ? .62 : 1, stroke: c.te && l != null && l < 5 ? mix(C.crimson, C.cream, .45) : 'none', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, g);
          if (v == null) { if (tiny) G.text(g, cx, y + ch / 2 + 7, '–', { c: 's', a: 'middle' }); else if (i === 1) G.text(g, cx, y + ch / 2 + 7, 'not measured', { c: 's', a: 'middle' }); } else if (c.tag && q[0] === 'DF' && cw > 90) G.text(g, cx, y + ch / 2 + 7, c.tag, { a: 'middle', fill: C.crimsonD }); else G.text(g, cx, y + ch / 2 + 7, typeof v === 'number' && q[0] === 'V' ? v.toFixed(1) : tiny && v === 'tube' ? '–' : v, { a: 'middle', c: l < 5 ? 'b' : '', fill: dark ? C.white : l >= 5 && q[0] !== 'V' ? C.g3 : C.ink });
        });
        G.text(g, cx, gy + ch * 9 + 34, c.sum, { c: 'b', a: 'middle', fill: C.navy, size: 22 });
        const hit = S('rect', { x: r1(X), y: 0, width: r1(cw), height: x.H, fill: 'transparent', class: 'gb-hit' }, g); hit.addEventListener('click', () => x.live(() => { x.dirty = true; x.pick(i); })); hit.addEventListener('pointerenter', () => { if (i <= st.max) x.live(() => { x.dirty = true; x.pick(i, true); }); });
        return g;
      });
      /* ---- first sign and first gain in each row */
      D.first = x.g(svg); D.gain = x.g(svg); const vals = k => cols.map(c => lvl(k, c.g[k]));
      ROWS.forEach((q, j) => { const v = vals(q[0]), i = v.findIndex(z => z != null && z < 5), y = gy + ch * j; if (i >= 0) S('path', { d: 'M' + r1(gx + cw * i + 1) + ' ' + r1(y - (j ? 1 : 0)) + 'v' + r1(ch + 2), stroke: C.navy, 'stroke-width': 6 }, D.first);
        if (yr) { const low = Math.min.apply(0, v.filter((z, k) => z != null && k >= 3 && k <= L0)); let k = L0 + 1; while (k < v.length && !(v[k] != null && v[k] > low + (q[0] === 'V' ? .25 : .5))) k++; if (k < v.length) S('path', { d: 'M' + r1(gx + cw * k + 1) + ' ' + r1(y - (j ? 1 : 0)) + 'v' + r1(ch + 2), stroke: C.blue, 'stroke-width': 6 }, D.gain); }
      });
      D.same = x.g(svg); if (yr) [3, L0 + 5].forEach(i => S('rect', { x: r1(gx + cw * i + 2), y: r1(gy + ch * 9 + 11), width: r1(cw - 4), height: 32, fill: 'none', stroke: C.crimson, 'stroke-width': 2.4 }, D.same));
      D.ask = x.g(svg); if (!yr) { const y = gy, X = gx + cw * 4; S('path', { d: 'M' + r1(X + 6) + ' ' + y + 'H' + W1 + 'V' + r1(gy + ch * 9) + 'H' + r1(X + 6) + 'Z', fill: 'none', stroke: C.g3, 'stroke-width': 1.6, 'stroke-dasharray': '6 7' }, D.ask); G.text(D.ask, (X + W1) / 2, y + ch * 4.5 + 14, 'and then?', { c: 'big', a: 'middle', size: 44, fill: C.g3 }); }
      x.pick = (i, soft) => {
        if (i > st.max && !soft) { st.max = i; D.col.forEach((g, k) => x.show(g, k <= i)); x.show(D.ask, false); }
        st.sel = i; D.sel.setAttribute('x', r1(gx + cw * i)); const c = cols[i]; if (x.rng) { x.rng.value = i; x.out.textContent = c.sum + ' of 60'; }
        if (B) { const g = c.g, v = lvl('V', g.V); try { B.set({ weak: { shoulder: g.SA, upperarm: g.EF, forearm: g.WE, hand: g.WE, hip: g.HF, thigh: g.KE, leg: g.DF, foot: g.DF, neck: g.N, face: g.F, diaphragm: v == null ? 5 : v }, reflex: c.rx !== undefined ? c.rx : i >= 3 && i < L0 + 5 ? { knee: [0, 0], ankle: [0, 0] } : null, vib: yr && i > cols.length - 3 ? [] : ['foot'] }, false); } catch (e) { console.warn(e); } }
      };
      x.upto = (a, b, how) => { st.max = b; D.col.forEach((g, k) => { if (k <= a) x.show(g, true); else if (k > b) x.show(g, false); }); if (how && b > a) { for (let k = a + 1; k <= b; k++) { x.show(D.col[k], false); x.later((k - a - 1) * 850 + 150, () => { x.show(D.col[k], true); x.pick(k); }); } } else { D.col.forEach((g, k) => x.show(g, k <= b)); x.pick(b); } };
      /* ---- a slider, for a learner alone */
      if (!x.slide || x.o.controls) { const ct = H('div', { class: 'gb-ctl' }, x.w), l = H('label', { class: 'gb-rng', style: 'flex:1 1 auto' }, ct); H('span', { text: 'Move through the days', style: 'color:var(--nv-muted,#525C68)' }, l); x.rng = H('input', { type: 'range', min: 0, max: cols.length - 1, step: 1, 'aria-label': 'Day', style: 'flex:1 1 auto;width:auto' }, l); x.out = H('output', { style: 'min-width:5em' }, l); x.rng.addEventListener('input', () => x.live(() => { x.clear(); x.dirty = true; x.pick(+x.rng.value); })); }
    },
    run(x, n, how) {
      const D = x.D, yr = x.o.range === 'year', l = x.L0, seq = yr ? [l - 1, l, l + 1, l + 4, l + 5, l + 7, l + 8] : [0, 1, 2, 3, 6, 8, 8], b = seq[n], a = n ? seq[n - 1] : how ? -1 : b;
      x.show(D.ask, !yr && n === 3); x.show(D.first, yr ? true : n === 6); x.show(D.gain, yr && n === 6); x.show(D.same, yr && n === 4); x.upto(a, b, how); x.cap((yr ? D1 : D0)[n]);
    }
  });
})();
/* ================================================================ gbs-wire
   The right fibular nerve from the cord to a small foot muscle, as six wires with their coat, and three recordings under it: a shock at the ankle, a shock below the knee,
   and the echo that goes up to the cord and back (F wave). Strip the coat somewhere, predict which recording changes, then shock.
   Model: 60 fibers. Each response is the sum of 60 equal unit waves at their arrival times. The spread of the delays and the share of blocked fibers were fitted
   (work/gbs/fig/fit.mjs) so that all damage together gives his numbers of Day 3: 8.1 ms, 2.6 mV, 8.2 ms at the ankle; 17.7 ms, 1.1 mV, 11.4 ms below the knee, 34 m/s.
   Normal values and limits are those of the trace kit (engine/neurophys.js, fibular nerve). */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-wire']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const N = 60, perm = seed => { const r = G.rng(seed), a = []; for (let i = 0; i < N; i++) a.push(i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a.map(v => (v + .5) / N); };
  const U = perm(3), V = perm(11), W = perm(29), B1 = perm(41), B2 = perm(57), LOST = perm(73), PICK = [10, 23, 42, 13, 28, 39];
  const TN = 4.75, unit = t => t <= 0 ? 0 : t < TN ? Math.sin(Math.PI * t / TN) : t < TN + 6 ? -.35 * Math.sin(Math.PI * (t - TN) / 6) : 0;
  /* time of each fiber in the last stretch and in the leg, in ms; blocked fibers get null */
  const fibers = q => { const o = []; for (let i = 0; i < N; i++) { const last = 4.9 + U[i] * 1.55 + (q.last ? 3.2 + V[i] * 5.2 : 0), leg = 330 / (47 - 5 * W[i]) + (q.leg ? 2.6 + Math.pow(W[i * 7 % N], .6) * 4.7 : 0); o.push({ i, last, leg, bLast: q.last && B1[i] < .2333, bLeg: q.leg && B2[i] < .5333, gone: q.axon && LOST[i] < .72 }); } return o; };
  const sum = (F, site, q) => {
    const ok = F.filter(f => !f.gone && !f.bLast && (site === 'ankle' || !f.bLeg)), tgt = (q.last ? 8.1 : 4.9) + (site === 'knee' ? (q.leg ? 9.6 : 7) : 0), raw = f => f.last + (site === 'knee' ? f.leg : 0), mn = Math.min.apply(0, ok.map(raw)), sh = tgt - mn, at = f => raw(f) + sh;
    const y = []; let pk = 0; for (let k = 0; k <= 800; k++) { let s = 0; const t = k * .05; ok.forEach(f => { s += unit(t - at(f)); }); y.push(s / K0 || 0); } y.forEach(v => { if (v > pk) pk = v; });
    return { y, at, sh, n: ok.length, lat: tgt, amp: pk };
  };
  let K0 = 1; K0 = Math.max.apply(0, sum(fibers({}), 'ankle', {}).y) / 5.6;
  const LIM = { lat: 6.5, cv: 38 }, f1 = v => v.toFixed(1);
  const ZN = { root: 'Roots', leg: 'Knee to ankle', last: 'Last stretch', axon: 'Cut wires' }, SITE = { ankle: 'Shock at the ankle', knee: 'Shock below the knee', echo: 'Echo from the cord' };

  G.define('wire', {
    wide: [1456, 484], tall: [900, 690], steps: 7, breakAt: 1100,
    aria: 'A nerve drawn as six coated wires from the spinal cord to a muscle of the foot, with the muscle response to a shock at the ankle, below the knee, and the late echo from the cord.',
    build(x) {
      const st = x.st = { d: {}, shown: {}, test: null }, D = x.D = {}, svg = x.svg, tall = x.tall;
      /* ---- leg, lying on its back, seen from the side; the drawing is stretched: zones are not to scale */
      const sc = tall ? .635 : 1, dy = tall ? 6 : 8, art = S('g', { transform: 'translate(0 ' + dy + ') scale(' + sc + ')' }, svg), px = n => n / sc, ax = u => u * sc, ay = v => dy + v * sc;
      const skinP = [[-40, 26], [100, 24], [214, 34], [320, 20], [430, 20], [520, 38], [580, 48], [616, 38], [654, 46], [684, 62], [770, 68], [880, 76], [1000, 88], [1056, 88], [1104, 74], [1180, 50], [1256, 26], [1322, 8], [1368, -3], [1390, 4], [1388, 20], [1362, 36], [1312, 56], [1256, 86], [1206, 122], [1180, 156], [1160, 184], [1130, 194], [1102, 184], [1088, 160], [1040, 156], [960, 176], [870, 196], [780, 194], [706, 170], [640, 162], [560, 184], [450, 214], [320, 236], [190, 238], [70, 224], [-40, 214]];
      const skin = G.spline(skinP), pale = mix(C.g1, C.white, .55); S('path', { d: skin + 'Z', fill: pale }, art); const cid = G.uid('w'); S('path', { d: skin + 'Z' }, S('clipPath', { id: cid }, x.defs)); const sh = S('g', { 'clip-path': 'url(#' + cid + ')' }, art); [24, 15, 7].forEach(w => S('path', { d: skin, fill: 'none', stroke: C.g3, 'stroke-opacity': .1, 'stroke-width': w * 2 }, sh)); S('path', { d: skin, fill: 'none', stroke: mix(C.slate, C.g3, .15), 'stroke-width': px(2.2), 'stroke-linecap': 'round' }, art);
      S('path', { d: G.spline([[1374, 14], [1360, 12], [1346, 17]]) + G.spline([[1092, 100], [1106, 108], [1108, 124]]) + G.spline([[596, 60], [600, 78], [620, 88]]), fill: 'none', stroke: mix(C.slate, C.g3, .3), 'stroke-width': px(1.4), 'stroke-linecap': 'round' }, art);
      /* ---- the cord with six motor cells, the nerve, the muscle. Positions are lengths along the middle line of the nerve */
      const Y0 = 120, line = G.sample([[-40, Y0], [200, Y0], [500, Y0], [800, Y0], [980, Y0], [1050, Y0 - 3], [1110, Y0 - 20], [1170, Y0 - 44], [1240, Y0 - 70], [1330, Y0 - 100]], 24), T0 = new G.Track(line), X = { cord: 114, r0: 160, r1: 376, k: 704, a: 1104, m: 1236 }, GP = 11; D.X = X;
      const off = (i, u) => (i - 2.5) * (u < X.r0 ? 10 : GP + (u < X.r1 ? 6 * Math.sin(Math.PI * (u - X.r0) / (X.r1 - X.r0)) : 0)), P = (i, u) => { const q = T0.at(u), o = off(i, u); return [q.x - Math.sin(q.a) * o, q.y + Math.cos(q.a) * o]; };
      const nv = '#E6DFCF', nvD = mix(C.hair, C.slate, .45); S('path', { d: G.tube(T0.slice(X.r1 - 60, X.m + 8), t => t < .07 ? lerp(6, 39, t / .07) : t > .95 ? lerp(39, 31, (t - .95) / .05) : 39, { raw: true }).d, fill: nv, stroke: nvD, 'stroke-width': px(1.6) }, art);
      S('path', { d: 'M-40 ' + (Y0 - 42) + 'H76Q118 ' + (Y0 - 40) + ' 124 ' + Y0 + 'Q118 ' + (Y0 + 40) + ' 76 ' + (Y0 + 42) + 'H-40', fill: mix(C.g2, C.white, .4), stroke: C.slate, 'stroke-width': px(2.2) }, art);
      const e0 = T0.at(X.m), ma = e0.a * 180 / Math.PI, mg = S('g', { transform: 'translate(' + r1(e0.x) + ' ' + r1(e0.y) + ') rotate(' + r1(ma) + ')' }, art);
      S('path', { d: G.spline([[-6, -30], [34, -34], [80, -25], [118, -2], [80, 25], [34, 34], [-6, 30]], true, .9), fill: '#E4CBC8', stroke: '#8E5A5C', 'stroke-width': px(2) }, mg);
      D.fib = []; D.mu = []; const PT = 32, node0 = i => (i * 13) % PT, Z = { root: [X.r0, X.r1], thigh: [X.r1, X.k], leg: [X.k, X.a], last: [X.a, X.m] }; D.Z = Z;
      const strand = (g, i, a, b, w, col, coat) => { const p = [], n = Math.ceil((b - a) / 10); for (let k = 0; k <= n; k++) p.push(P(i, a + (b - a) * k / n)); return S('path', { d: G.poly(p), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': coat ? (PT - 5) + ' 5' : null, 'stroke-dashoffset': coat ? r1(((a - node0(i) - 2.5) % PT + PT) % PT) : null, class: 'gb-c' }, g); };
      for (let i = 0; i < 6; i++) {
        const g = S('g', null, art), f = { g, z: {} }, c0 = P(i, X.cord); strand(g, i, X.cord, X.m + 6, 2, C.slate); S('circle', { cx: r1(c0[0]), cy: r1(c0[1]), r: 5, fill: C.slate }, g);
        D.mu.push(S('path', { d: 'M8 ' + r1((i - 2.5) * 9.4) + 'H' + (92 - Math.abs(i - 2.5) * 11), stroke: '#8E5A5C', 'stroke-width': 5, 'stroke-opacity': .4, 'stroke-linecap': 'round', class: 'gb-c' }, mg));
        Object.keys(Z).forEach(k => { f.z[k] = [strand(g, i, Z[k][0], Z[k][1], 8.6, mix(C.slate, C.g3, .1), 1), strand(g, i, Z[k][0], Z[k][1], 5.8, C.white, 1)]; });
        D.fib.push(f);
      }
      /* names of the zones; a click on a zone strips it */
      const lab = S('g', null, svg); D.zl = {}; G.text(lab, ax(10), ay(Y0) + 7, 'cord', { c: 's' });
      [['root', 'roots', 230, 204], ['leg', 'knee to ankle', 868, 222], ['last', 'last stretch', 1262, 124]].forEach(q => { const z = Z[q[0]], r = S('path', { d: G.poly(T0.slice(z[0], z[1])), fill: 'none', stroke: 'transparent', 'stroke-width': 84, class: 'gb-hit', 'pointer-events': 'stroke' }, art); r.addEventListener('click', () => x.live(() => x.strip(q[0]))); D.zl[q[0]] = G.text(lab, ax(q[2]), ay(q[3]) + (tall ? 5 : 0), q[1], { c: 's c', a: q[0] === 'last' ? 'start' : 'middle' }); });
      /* electrodes */
      D.el = {}; [['ankle', X.a, 76], ['knee', X.k, 50]].forEach(q => { const u = T0.at(q[1]).x, g = S('g', { class: 'gb-c', style: 'opacity:.45' }, art), y = q[2]; S('path', { d: 'M' + r1(u - 8) + ' ' + (y + 5) + 'V' + (y - 14) + 'M' + r1(u + 8) + ' ' + (y + 5) + 'V' + (y - 14), stroke: C.navy, 'stroke-width': 4 }, g); S('path', { d: 'M' + r1(u - 17) + ' ' + (y - 34) + 'h34v21h-34z', fill: mix(C.g1, C.white, .2), stroke: C.navy, 'stroke-width': px(1.8), 'stroke-linejoin': 'round' }, g); D.el[q[0]] = g; });
      S('path', { d: 'M44 -34V-46', stroke: C.navy, 'stroke-width': 3 }, mg); S('circle', { cx: 44, cy: -52, r: 8, fill: C.white, stroke: C.navy, 'stroke-width': px(2) }, mg); if (!tall) G.text(lab, ax(1190), ay(8), 'recorded here', { c: 's', a: 'end' });
      D.run = S('g', null, art);

      /* ---- three recordings, each under the place it tests */
      const PW = tall ? 410 : 424, pos = tall ? { ankle: [474, 216], knee: [0, 216], echo: [0, 462] } : { echo: [0, 264], knee: [516, 264], ankle: [1032, 264] }; D.p = {};
      Object.keys(pos).forEach(k => {
        const o = pos[k], g = S('g', { transform: 'translate(' + o[0] + ' ' + o[1] + ')' }, svg), e = k === 'echo', T = e ? 70 : 40, X1 = t => PW * t / T, yb = 158, Y1 = v => yb - v * 13.6, q = D.p[k] = { g, X1, Y1, yb, T };
        S('path', { d: 'M0 0H' + PW, stroke: C.navy, 'stroke-width': 2 }, g); G.text(g, 0, 29, SITE[k], { c: 'b', fill: C.navy, size: 22 });
        q.n1 = G.text(g, PW, 29, '', { c: 'b', a: 'end' }); q.n2 = G.text(g, PW, 54, '', { c: 'b', a: 'end' });
        S('path', { d: 'M0 ' + (yb + 34) + 'H' + PW, stroke: C.g3, 'stroke-width': 1.5 }, g); (e ? [0, 20, 40, 60] : [0, 10, 20, 30]).forEach(t => { S('path', { d: 'M' + r1(X1(t)) + ' ' + (yb + 34) + 'v6', stroke: C.g3, 'stroke-width': 1.5 }, g); G.text(g, X1(t), yb + 58, t + (t ? '' : ' ms'), { c: 's', a: t ? 'middle' : 'start' }); });
        q.gh = S('path', { fill: 'none', stroke: C.g2, 'stroke-width': 2.4, class: 'gb-f' }, g); q.ln = S('path', { fill: 'none', stroke: C.navy, 'stroke-width': 3.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g); q.tk = S('g', null, g); q.cur = S('path', { d: 'M0 62V' + (yb + 34), stroke: C.blue, 'stroke-width': 1.5, style: 'opacity:0' }, g);
        q.hold = G.text(g, PW / 2, 118, '?', { c: 'big', a: 'middle', size: 54, fill: C.g2 });
        q.note = x.g(g); if (e) { G.text(q.note, X1(20), Y1(3.9), 'direct answer,\ncut off here', { c: 's' }); q.fw = G.text(q.note, X1(53), Y1(4.6), 'F wave', { c: 'b', a: 'middle', fill: C.blue }); } else if (k === 'ankle') G.text(q.note, PW, yb + 25, '1 tick = 1 wire', { c: 's', a: 'end' });
      });
      const base = { ankle: sum(fibers({}), 'ankle', {}), knee: sum(fibers({}), 'knee', {}) }, Pt = (q, y, t1) => { let d = '', pen = false; for (let k = 0; k < y.length; k += 2) { const t = k * .05; if (t > t1 || t > q.T) break; if (y[k] > 6.1) { pen = false; continue; } d += (pen ? 'L' : 'M') + r1(q.X1(t)) + ' ' + r1(q.Y1(y[k])); pen = true; } return d; };
      ['ankle', 'knee'].forEach(k => D.p[k].gh.setAttribute('d', (Pt(D.p[k], base[k].y, 40))));
      /* the echo: first the direct response, cut off at this gain, then the F wave, drawn twenty times larger */
      const echo = d => { const F = !d.root && !(d.axon), t = 49.8 + (d.leg ? 5.2 : 0) + (d.last ? 3.2 : 0), h = d.root ? 0 : (d.leg ? .55 : 1) * (d.last ? .6 : 1) * (d.axon ? .45 : 1), wd = (d.leg ? 1.5 : 1) * (d.last ? 1.25 : 1); return { t, h, w: wd, F }; };
      const echoY = (e, d) => { const y = [], l = d.last ? 8.1 : 4.9; for (let k = 0; k <= 1400; k++) { const t = k * .05; let v = t > l && t < l + 13 ? 40 * Math.sin(Math.PI * Math.min(1, (t - l) / 5.6)) * (t < l + 5.6 ? 1 : 0) - (t >= l + 5.6 ? 2 * Math.sin(Math.PI * (t - l - 5.6) / 7.4) : 0) : 0; const u = (t - e.t) / e.w; if (e.h && u > 0 && u < 8) v += e.h * 3.4 * Math.sin(Math.PI * u / 8 * 2.4) * Math.sin(Math.PI * u / 8); y.push(v); } return y; };
      const eBase = echo({}); D.p.echo.gh.setAttribute('d', (Pt(D.p.echo, echoY(eBase, {}), 70)));

      /* ---- draw a finished recording */
      D.rec = (k, on, upTo) => {
        const q = D.p[k], d = st.d; x.show(q.note, !!on && (upTo == null || upTo > 40)); while (q.tk.firstChild) q.tk.removeChild(q.tk.firstChild); q.hold.style.display = on ? 'none' : ''; x.show(q.gh, !!on && Object.keys(d).some(z => d[z])); if (!on) { q.ln.setAttribute('d', ''); q.n1.textContent = q.n2.textContent = ''; return; }
        const T1 = upTo == null ? 99 : upTo, num = (e, t, bad) => { e.textContent = t; e.style.fill = bad ? C.crimsonD : C.blue; };
        if (k === 'echo') { const e = echo(d); q.ln.setAttribute('d', (Pt(q, echoY(e, d), T1))); if (T1 > 60) { num(q.n1, e.h ? 'back at ' + Math.round(e.t) + ' ms' : 'no echo', !e.h || e.t > 61.2); num(q.n2, '', false); q.fw.textContent = e.h ? 'F wave' : 'nothing'; q.fw.style.fill = e.h ? C.blue : C.crimsonD; } else q.n1.textContent = ''; return; }
        const F = fibers(d), s = sum(F, k, d); q.ln.setAttribute('d', (Pt(q, s.y, T1)));
        PICK.forEach(i => { const f = F[i]; if (f.gone || f.bLast || (k === 'knee' && f.bLeg)) return; const t = s.at(f); if (t <= T1) S('path', { d: 'M' + r1(q.X1(t)) + ' ' + (q.yb + 14) + 'v13', stroke: C.blue, 'stroke-width': 3, 'stroke-linecap': 'round' }, q.tk); });
        if (T1 > 36) { const cv = d.leg ? 34 : 47; if (k === 'ankle') { num(q.n1, 'starts at ' + f1(s.lat) + ' ms', s.lat > LIM.lat); num(q.n2, f1(s.amp) + ' mV', s.amp < 3.5); } else { num(q.n1, cv + ' m/s', cv < LIM.cv); num(q.n2, f1(s.amp) + ' mV', s.amp < 3.5); } } else q.n1.textContent = q.n2.textContent = '';
      };
      /* ---- impulses: from node to node with a coat, creeping without it */
      const hop = (i, u) => { const v = (u - node0(i)) / PT, k = Math.floor(v), e = clamp((v - k - .45) / .55, 0, 1); return node0(i) + PT * (k + e * e * (3 - 2 * e)); };
      const along = (i, a, b, q, bare) => { const u = lerp(a, b, clamp(q, 0, 1)); return bare ? u : clamp(hop(i, u), Math.min(a, b), Math.max(a, b)); };
      D.shock = (site, done) => {
        while (D.run.firstChild) D.run.removeChild(D.run.firstChild); D.mu.forEach(m => { m.style.stroke = ''; m.style.strokeOpacity = ''; }); Object.keys(D.el).forEach(k => { D.el[k].style.opacity = k === (site === 'knee' ? 'knee' : 'ankle') ? 1 : .35; });
        const d = st.d, q = D.p[site], F = fibers(d), s = site === 'echo' ? sum(F, 'ankle', d) : sum(F, site, d), echoT = echo(d), dots = PICK.map((i, j) => { const f = F[i]; return { f, j, el: f.gone ? null : S('circle', { r: 6.5, fill: C.blue, stroke: C.white, 'stroke-width': 1.8 }, D.run) }; });
        x.show(q.cur, true); q.hold.style.display = 'none'; st.shown[site] = 1;
        const end = site === 'echo' ? 66 : 36, ms = site === 'echo' ? 5200 : 4200, half = 22.4 + (d.leg ? 2.6 : 0);
        x.tween(ms, k => {
          const t = end * k; q.cur.setAttribute('transform', 'translate(' + r1(q.X1(t)) + ' 0)'); D.rec(site, true, k >= 1 ? null : t);
          dots.forEach(o => {
            if (!o.el) return; const f = o.f; let u = X.a, dead = false, hit = false;
            const j = o.j, stopR = .4 + .12 * (j % 3), stopL = .3 + .12 * (j % 4);
            if (site === 'echo') {                                   /* up to the cord, a short turn in a few cells, back down */
              const up = (t - .2) / half;
              if (d.leg && f.bLeg) { u = along(j, X.a, lerp(X.a, X.k, stopL), up / (.32 * stopL), true); dead = up > .32 * stopL; }
              else if (up <= 1) { u = up < .32 ? along(j, X.a, X.k, up / .32, d.leg) : up < .7 ? along(j, X.k, X.r1, (up - .32) / .38) : d.root ? along(j, X.r1, lerp(X.r1, X.r0, stopR), (up - .7) / (.3 * stopR), true) : along(j, X.r1, X.cord, (up - .7) / .3); dead = d.root && up > .7 + .3 * stopR; }
              else if (d.root) { u = lerp(X.r1, X.r0, stopR); dead = true; }
              else if (j % 3 !== 1) { u = X.cord; dead = true; }                              /* only a few cells answer */
              else { const dn = clamp((t - half - 1) / (echoT.t - half - 1), 0, 1); u = dn < .28 ? along(j, X.cord, X.r1, dn / .28) : dn < .62 ? along(j, X.r1, X.k, (dn - .28) / .34) : dn < .9 ? along(j, X.k, X.a, (dn - .62) / .28, d.leg) : along(j, X.a, X.m + 6, (dn - .9) / .1, d.last); hit = dn >= 1; }
            } else {
              const t1 = s.at(f), t0 = site === 'knee' ? f.leg + s.sh * .5 : 0;
              if (site === 'knee' && f.bLeg) { const q0 = t / t0; u = along(j, X.k, lerp(X.k, X.a, stopL), q0 / stopL, true); dead = q0 > stopL; }
              else if (t < t0) u = along(j, X.k, X.a, t / t0, d.leg);
              else { let q0 = clamp((t - t0) / (t1 - t0), 0, 1); if (f.bLast && q0 > .5) { q0 = .5; dead = true; } u = along(j, X.a, X.m + 6, q0, d.last || q0 >= 1); hit = q0 >= 1 && !f.bLast; }
            }
            const xy = P(o.j, u); o.el.setAttribute('cx', r1(xy[0])); o.el.setAttribute('cy', r1(xy[1])); o.el.setAttribute('fill', dead ? C.g3 : C.blue); o.el.style.opacity = hit ? 0 : 1; if (hit && D.mu[o.j].style.stroke !== C.blue) { D.mu[o.j].style.stroke = C.blue; D.mu[o.j].style.strokeOpacity = 1; }
          });
        }, { ease: G.ease.lin, done: () => { x.show(q.cur, false); if (done) done(); } });
      };
      /* ---- what is stripped */
      D.paint = () => {
        const d = st.d; D.fib.forEach((f, j) => { const lost = d.axon && LOST[PICK[j]] < .72; f.g.style.opacity = lost ? .16 : 1; ['root', 'leg', 'last'].forEach(z => { const on = !!d[z]; f.z[z][0].style.strokeWidth = on ? 4.2 : ''; f.z[z][0].style.stroke = on ? C.crimsonD : ''; f.z[z][1].style.strokeWidth = on ? (j % 2 ? 1.2 : 2.2) : ''; f.z[z][1].style.stroke = on ? '#EBC4C2' : ''; }); });
        Object.keys(D.zl).forEach(z => { D.zl[z].style.fill = d[z] ? C.crimsonD : ''; D.zl[z].style.fontWeight = d[z] ? 700 : ''; });
        ['root', 'leg', 'last', 'axon'].forEach(z => x.bZ.btn[z].setAttribute('aria-pressed', String(!!d[z])));
        Object.keys(D.p).forEach(k => D.rec(k, st.shown[k]));
      };
      /* ---- buttons */
      const ct = H('div', { class: 'gb-ctl', style: 'min-height:2.45em' }, x.w); x.ct = ct;
      x.bZ = x.seg(ct, 'Strip the coat', [['root', 'Roots'], ['leg', 'Knee to ankle'], ['last', 'Last stretch']], z => x.live(() => x.strip(z)));
      const cut = H('button', { type: 'button', class: 'gb-btn', text: 'or cut wires', 'data-k': 'axon' }, x.bZ); x.bZ.btn.axon = cut; cut.addEventListener('click', e => { x.live(() => x.strip('axon')); if (e.detail > 0) cut.blur(); });
      x.bS = x.seg(ct, 'Then', [['ankle', 'Shock the ankle'], ['knee', 'Shock the knee'], ['echo', 'Wait for the echo']], s => x.live(() => x.go(s)));
      x.bA = H('div', { class: 'gb-seg' }, ct);
      x.ask = (items, sel, ok) => { x.bA.innerHTML = ''; const q = !!items; x.bA.style.display = q ? '' : 'none'; x.bZ.style.display = x.bS.style.display = q ? 'none' : ''; if (!q) return; H('span', { text: items[0] }, x.bA); items[1].forEach((t, i) => { const b = H('button', { type: 'button', class: 'gb-btn' + (sel != null ? i === ok ? ' ok' : sel === i ? ' no' : '' : ''), text: t }, x.bA); if (sel != null) b.disabled = true; else b.addEventListener('click', () => { x.live(() => { x.said = i; x.api.setStep(x.n + 1); }); }); }); };
      x.strip = z => { x.clear(); x.dirty = true; x.ask(null); if (z === 'axon') { const on = !st.d.axon; st.d = on ? { axon: 1 } : {}; } else { delete st.d.axon; if (st.d[z]) delete st.d[z]; else st.d[z] = 1; } st.shown = {}; while (D.run.firstChild) D.run.removeChild(D.run.firstChild); D.mu.forEach(m => { m.style.stroke = ''; m.style.strokeOpacity = ''; }); D.paint(); const n = Object.keys(st.d).filter(k => st.d[k]); x.cap(n.length ? 'Damage: <b>' + n.map(k => ZN[k].toLowerCase()).join(', ') + '</b>. Predict first: which of the three recordings will change?' : 'A healthy nerve. Strip the coat somewhere, or shock it.'); };
      x.go = s => { x.clear(); x.dirty = true; D.paint(); x.bS.press(s); x.cap(TELL(s, st.d)); D.shock(s); };
    },
    run(x, n, how) {
      const st = x.st, D = x.D; while (D.run.firstChild) D.run.removeChild(D.run.firstChild); D.mu.forEach(m => { m.style.stroke = ''; m.style.strokeOpacity = ''; }); Object.keys(D.p).forEach(k => x.show(D.p[k].cur, false)); x.bS.press(null);
      const said = x.said; x.said = null; x.ask(null);
      const set = (d, shown) => { st.d = d; st.shown = {}; shown.forEach(k => { st.shown[k] = 1; }); D.paint(); };
      const play = s => { D.p[s].hold.style.display = 'none'; if (how) { st.shown[s] = 0; D.rec(s, false); D.shock(s); } else D.shock(s); };
      if (n === 0) { set({}, []); x.cap('A nerve is a bundle of wires with a coat. The signal <b>jumps from gap to gap</b>, so all wires deliver at the same moment and the muscle answers with one tall, narrow wave.'); x.fast = false; D.shock('ankle'); }
      if (n === 1) { set({}, ['ankle']); x.cap('A second shock, below the knee, gives the same wave 7 ms later. The distance is 330 mm, so the signal runs at <b>47 meters a second</b>.'); play('knee'); }
      if (n === 2) { set({}, ['ankle', 'knee']); x.cap('A shock also runs the other way, up to the cord. A few cells fire back, and after 50 ms the muscle twitches once more: an <b>echo</b>, the F wave. It is the only one of the three that crosses the <b>roots</b>.'); play('echo'); }
      if (n === 3) { set({ leg: 1 }, []); x.ask(['The wave after a shock at the knee will be', ['later, same shape', 'later, wide and small', 'unchanged']]); x.cap('Now the coat is stripped between <b>knee and ankle</b>. The wires inside are alive. <b>What will the wave from the knee look like?</b>'); }
      if (n === 4) { set({ leg: 1 }, ['ankle']); x.ask(['The wave after a shock at the knee is', ['later, same shape', 'later, wide and small', 'unchanged']], said == null ? 1 : said, 1); x.cap('<b>Late</b>, because the signal creeps where the coat is gone. <b>Wide</b>, because each wire is late by a different amount. <b>Small</b>, because in some it stops: that is conduction block.'); play('knee'); }
      if (n === 5) { set({ root: 1 }, []); x.ask(['Which recording changes?', ['ankle', 'knee', 'echo', 'all three']]); x.cap('Now only the <b>roots</b> are stripped, close to the cord, as in the first days. No electrode reaches them. <b>Which of the three recordings will change?</b>'); }
      if (n === 6) { set({ root: 1 }, ['ankle', 'knee']); x.ask(['Which recording changes?', ['ankle', 'knee', 'echo', 'all three']], said == null ? 2 : said, 2); x.cap('<b>Only the echo.</b> The other two shocks never meet the damage. That is why a study on the first days can look almost normal, and why it is repeated [@Gordon2001 @Arends2026].'); play('echo'); }
      if (n === 7) { set({ root: 1, leg: 1, last: 1 }, ['ankle', 'knee', 'echo']); x.cap('<b>His right leg on Day 3.</b> Late at the ankle (8.1 ms, limit 6.5), slow from the knee (34 m/s, limit 38), more than half of the wave lost on the way (2.6 to 1.1 mV), and no echo: roots, nerve and last stretch are all stripped.'); if (how) { st.shown = {}; D.paint(); D.shock('ankle', () => D.shock('knee', () => D.shock('echo'))); } }
    }
  });
  const TELL = (s, d) => {
    if (d.axon) return s === 'echo' ? '<b>Cut wires.</b> Few wires are left to carry the echo, so it is faint or missing. The other two recordings tell you why.' : '<b>Small, but on time.</b> Seven of ten wires are gone. The rest still have their coat, so speed and start are normal. This is loss of axons, not of coat.';
    if (s === 'ankle') return d.last ? '<b>Late, wide and small from the start.</b> The damage lies in the last stretch, between the ankle and the muscle.' : d.leg || d.root ? '<b>Normal.</b> This shock starts below the damage and never meets it.' : 'All wires deliver at the same moment: one tall, narrow wave.';
    if (s === 'knee') return d.leg ? '<b>Late, wide and small.</b> Half of the wires stop on the way: conduction block. The axons inside are alive, so this can recover.' : d.last ? 'Late, but no later than from the ankle: between knee and ankle the speed is <b>normal</b>.' : d.root ? '<b>Normal.</b> The roots are above this shock.' : 'The same wave, 7 ms later: 47 meters a second.';
    return d.root ? '<b>No echo.</b> The way up and the way back both cross the roots.' : d.leg || d.last ? 'The echo comes back, but late: it crosses the damage as well.' : 'The echo returns after about 50 ms: up to the cord and back.';
  };
})();
/* ================================================================ gbs-board
   One night, measured. The saturation line stays flat while vital capacity, muscle pressures and breath count fall. The room stops the clock:
   when would you put in the tube? Then the lines to know, what his team did, and why the saturation is silent.
   Values: dossiers/gbs.facts.md section 5, hours from Day 0, 14:00. Between two measurements nothing is shown but a straight line: the value printed is the last one measured. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-board']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const T = [0, 2.75, 6, 10, 14, 16, 19, 21], END = 21.4, SPAN = 24;
  const L = [2.5, 2.3, 2.1, 1.9, 1.7, 1.5, 1.3, 1.1], NECK = ['4', '4', '4', '4', '4−', '3', '3', '3'], RR = [24, 24, 24, 24, 24, 28, 28, 32];
  /* one row can hold two lines; cross = index of the first measurement past the line */
  const ROWS = [
    { t: 'Oxygen saturation', u: '%, axis 80 to 100', lo: 80, hi: 100, s: [{ k: 'spo2', v: [98, 98, 98, 98, 98, 98, 98, 97], lim: 92, lt: 'the alarm would sound at 92', at: 'in' }] },
    { t: 'Deepest breath', u: 'vital capacity,\nmL/kg', lo: 0, hi: 37, s: [{ k: 'vc', v: [35, 32, 29, 26, 24, 21, 18, 15], lim: 20, lt: '20', cross: 6 }] },
    { t: 'Muscle force', u: 'cm H₂O', lo: 0, hi: 66, s: [{ k: 'mep', n: 'push', v: [62, 56, 52, 47, 43, 41, 37, 33], lim: 40, lt: 'push 40', cross: 6 }, { k: 'mip', n: 'pull', v: [48, 44, 40, 38, 36, 34, 31, 28], lim: 30, lt: 'pull 30', cross: 7 }] },
    { t: 'Counting', u: 'in one breath', lo: 0, hi: 21, s: [{ k: 'sbc', v: [19, 18, 17, 16, 15, 14, 11, 9], lim: 19, lt: '19', lx: 14, cross: 0 }] }
  ];
  const clock = h => { if (Math.abs(h - END) < .02) return '11:24'; const m = Math.round((14 * 60 + h * 60) / 5) * 5; return String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const last = h => { let i = 0; while (i < T.length - 1 && T[i + 1] <= h + 1e-6) i++; return i; };
  const VERDICT = [
    [2.75, '<b>Too early.</b> He moves 35 mL/kg, talks, and has decisions to make. What this hour needs is a bed where somebody measures him every three hours.'],
    [10, '<b>Early.</b> Only the breath count is past its line. The useful move now is a call to the intensivist and an airway cart in the room. His team did that at 20:00.'],
    [14, '<b>Not yet, but close.</b> He has lost a quarter of his breath since 14:00. Measure again in two hours and tell the airway team.'],
    [18.99, '<b>A good hour.</b> A third of his breath is gone, and there is time to do it awake, by plan, with his wife in the room. His team wrote later: next time we book the room for 08:00.'],
    [21.4, '<b>With his team.</b> They decided at 09:10, below 20 mL/kg, and the tube was in at 11:24. They wrote that two hours was the outer limit.'],
    [99, '<b>Nobody stopped the clock.</b> At 11:00 he moves 1.1 L, breathes 32 times a minute, and the monitor still says 97%. What comes next on this line is an emergency.']
  ];

  G.define('board', {
    wide: [1456, 532], tall: [900, 860], steps: 5, breakAt: 1200,
    aria: 'Five bedside measurements of breathing on one time line from 14:00 to 11:00 the next day, beside a clock and a drawing of the chest.',
    build(x) {
      const st = x.st = { h: 0, rows: 1, lim: false, stop: null, team: false, why: false, run: false };
      const svg = x.svg, D = x.D = {}, px0 = 200, px1 = x.tall ? 790 : 924, top = 4, vx = px1 + 98;
      const hs = [80, 136, 150, 104], gap = 8, X = h => px0 + (px1 - px0) * h / SPAN; D.X = X;
      let y = top; const rows = D.rows = [], ser = D.ser = {};
      const yb = top + hs.reduce((a, b) => a + b + gap, 0) - gap; D.yb = yb;
      S('rect', { x: r1(X(7)), y: top, width: r1(X(16) - X(7)), height: yb - top, fill: C.band, 'fill-opacity': .8 }, svg);
      const ax = S('g', null, svg); S('path', { d: 'M' + px0 + ' ' + yb + 'H' + px1, stroke: C.slate, 'stroke-width': 2, fill: 'none' }, ax);
      [0, 4, 8, 12, 16, 20, 24].forEach(h => { S('path', { d: 'M' + r1(X(h)) + ' ' + yb + 'v7', stroke: C.slate, 'stroke-width': 1.5 }, ax); G.text(ax, X(h), yb + 28, clock(h), { c: 's', a: 'middle' }); }); G.text(ax, X(10), yb + 28, 'night', { c: 's', a: 'middle' });
      G.text(ax, px0 - 38, yb + 28, 'Friday', { c: 's', a: 'end' });
      ROWS.forEach((R, i) => {
        const y0 = y, y1 = y + hs[i]; y = y1 + gap; const Y = v => y1 - (i ? 0 : 8) - (clamp(v, R.lo, R.hi) - R.lo) / (R.hi - R.lo) * (hs[i] - (i ? 10 : 16));
        const g = x.g(svg), q = { R, g, y0, y1, s: [] }; rows.push(q);
        if (i) S('path', { d: 'M0 ' + (y0 - gap / 2) + 'H' + vx, stroke: C.hair, 'stroke-width': 1.5 }, g);
        G.text(g, 0, y0 + 28, R.t, { c: 'b', fill: C.navy }); G.text(g, 0, y0 + 53, R.u, { c: 's' });
        if (R.s.length > 1) G.text(g, 0, y0 + 118, 'push: MEP\npull: MIP', { c: 's' });
        q.lim = x.g(g); q.cross = x.g(g);
        R.s.forEach((r, j) => {
          const z = { r, Y, q }; ser[r.k] = z; q.s.push(z);
          z.area = i ? S('path', { fill: mix(C.g1, C.sky, .18), 'fill-opacity': R.s.length > 1 ? .42 : .75 }, g) : null;
          S('path', { d: 'M' + px0 + ' ' + r1(Y(r.lim)) + 'H' + px1, stroke: C.navy, 'stroke-width': 1.6, 'stroke-dasharray': '7 6', fill: 'none' }, q.lim);
          if (r.at) G.text(q.lim, px0 + 12, Y(r.lim) + 23, r.lt, { c: 's' }); else G.text(q.lim, px0 - 8 - (r.lx || 0), Y(r.lim) + 7, r.lt, { a: 'end', c: 'b halo', fill: C.navy });
          z.line = S('path', { fill: 'none', stroke: i ? C.navy : C.blue, 'stroke-width': 3.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
          z.bad = S('path', { fill: 'none', stroke: C.crimson, 'stroke-width': 4.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
          z.dots = T.map((t, k) => S('circle', { cx: r1(X(t)), cy: r1(Y(r.v[k])), r: 5, fill: i ? C.navy : C.blue, stroke: C.cream, 'stroke-width': 2 }, g));
          const n = R.s.length, vy = n > 1 ? y0 + hs[i] / 2 + (j ? 46 : -8) : y0 + hs[i] / 2 + 13; z.val = G.text(g, vx, vy, '', { c: 'big', a: 'end', size: 38 });
          if (r.n) G.text(g, vx - 50, vy - 3, r.n, { c: 's', a: 'end' });
        });
        g.appendChild(q.lim); g.appendChild(q.cross);
      });
      /* the order in which the lines are crossed */
      const cr = (k, h, i, t, dx, dy, a) => { const z = ser[k]; S('circle', { cx: r1(X(h)), cy: r1(z.Y(z.r.v[i])), r: 10, fill: 'none', stroke: C.crimson, 'stroke-width': 2.4 }, z.q.cross); G.text(z.q.cross, X(h) + dx, z.Y(z.r.v[i]) + dy, t, { c: 'b x halo', a: a || 'middle' }); };
      cr('sbc', 0, 0, 'from the start', 18, 28, 'start'); cr('vc', 14, 4, '04:00, down 30%', 0, -18); cr('vc', 19, 6, '09:00', -2, -18, 'end'); cr('mep', 19, 6, '09:00', -2, -18, 'end'); cr('mip', 21, 7, '11:00', -14, 33);
      /* playhead and marks on the time line */
      D.head = S('g', null, svg); S('path', { d: 'M0 ' + top + 'V' + (yb + 4), stroke: C.navy, 'stroke-width': 2, fill: 'none' }, D.head);
      D.you = x.g(svg); D.youL = S('path', { stroke: C.blue, 'stroke-width': 3, fill: 'none' }, D.you); D.youT = G.text(D.you, 0, 0, '', { c: 'b halo', fill: C.blue });
      D.team = x.g(svg); S('rect', { x: r1(X(21.4)), y: top, width: r1(px1 - X(21.4)), height: yb - top, fill: mix(C.g1, C.sky, .25), 'fill-opacity': .55 }, D.team); [[19.17, 'decided 09:10'], [21.4, 'tube 11:24']].forEach((q, i) => { const X0 = X(q[0]); S('path', { d: 'M' + r1(X0) + ' ' + top + 'V' + yb, stroke: C.navy, 'stroke-width': i ? 3 : 2, 'stroke-dasharray': i ? null : '3 5', fill: 'none' }, D.team); G.text(D.team, X0 + (i ? 7 : -8), i ? 252 : 68, i ? 'tube\n11:24' : q[1], { c: 'b halo', fill: C.navy, a: i ? 'start' : 'end' }); });

      /* ---- right side: the clock and the chest */
      const ox = x.tall ? 0 : 1080, oy = x.tall ? yb + 50 : 0, P = S('g', { transform: 'translate(' + ox + ' ' + oy + ')' }, svg);
      D.side = x.g(P); D.clock = G.text(D.side, 0, 58, '14:00', { c: 'big', size: 64 }); D.day = G.text(D.side, 2, 88, 'Friday', { c: 's' });
      D.mon = x.g(P); G.text(D.mon, 0, 24, 'On the monitor all night', { c: 's' }); G.text(D.mon, -4, 150, '98%', { c: 'big', size: 128, fill: C.blue }); G.text(D.mon, 0, 192, 'at 11:00 it says 97%', { c: 's' });
      D.chest = x.g(D.side); const cg = S('g', { transform: x.tall ? 'translate(440 46)' : 'translate(188 144)' }, D.chest), pale = mix(C.g1, C.white, .4);
      const mir = p => p.map(q => [-q[0], q[1]]).reverse();
      const half = [[20, -34], [24, -14], [52, 0], [104, 12], [140, 38], [146, 76], [128, 100], [121, 150], [116, 214]], torso = G.spline(half) + G.spline(mir(half)).replace('M', 'L');
      S('path', { d: torso, fill: pale }, cg); [1, -1].forEach(k => S('path', { d: G.spline(half), transform: 'scale(' + k + ' 1)', fill: 'none', stroke: C.slate, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, cg));
      const lung = (e, w) => {                                        /* e: how far the diaphragm has come down, w: width */
        const d = 112 + e, R = [[-46, 10], [-24, 22], [-15, 52], [-15, 92], [-17, d - 14], [-40, d - 30], [-68, d - 22], [-92, d + 2], [-103 * w, d + 20], [-104 * w, 104], [-95 * w, 62], [-74, 24]];
        const Lf = [[46, 10], [24, 22], [15, 48], [22, 78], [44, 98], [47, d - 12], [66, d - 22], [88, d - 2], [103 * w, d + 20], [104 * w, 104], [95 * w, 62], [74, 24]];
        return G.spline(R, true) + G.spline(Lf, true);
      };
      const FULL = 84, wOf = l => 1 + .055 * l / 5; D.lungAt = l => lung(FULL * l / 5, wOf(l));
      D.max = S('path', { fill: mix(C.sky, C.white, .5), stroke: C.blue, 'stroke-width': 2, 'stroke-linejoin': 'round' }, cg);
      S('path', { d: D.lungAt(0), fill: mix(C.g2, C.white, .25), stroke: C.slate, 'stroke-width': 1.8 }, cg);
      S('path', { d: D.lungAt(5), fill: 'none', stroke: C.slate, 'stroke-width': 1.8, 'stroke-dasharray': '5 6' }, cg);
      S('path', { d: 'M-5 -14V26Q-5 34 -16 40M5 -14V26Q5 34 16 40', fill: 'none', stroke: C.slate, 'stroke-width': 1.8 }, cg);
      const tx = x.tall ? 620 : 0, ty = x.tall ? 96 : 396; D.cap1 = G.text(D.chest, tx, ty, '', { c: 'm', fill: C.blue, size: x.tall ? 22 : 24 }); D.cap2 = G.text(D.chest, tx, ty + 30, '', { c: 's' }); G.text(D.chest, tx, ty + 72, x.tall ? 'Dashed: the deepest breath\nof a healthy man his size,\nabout 5 L.' : 'Dashed: the deepest breath of\na healthy man his size, about 5 L.', { c: 's' });

      /* ---- right side, last step: the oxygen curve and the carbon dioxide */
      D.why = x.g(P); const w0 = 52, w1 = x.tall ? 420 : 372, h0 = x.tall ? 214 : 246, h1 = 36, PX = p => w0 + (w1 - w0) * p / 110, SY = s => h0 - (h0 - h1) * s / 100, sev = p => 100 / (1 + 23400 / (p * p * p + 150 * p));
      G.text(D.why, 0, 18, 'Saturation, %', { c: 'b', fill: C.navy });
      S('path', { d: 'M' + w0 + ' ' + h1 + 'V' + h0 + 'H' + w1, stroke: C.slate, 'stroke-width': 2, fill: 'none' }, D.why);
      [50, 100].forEach(v => { S('path', { d: 'M' + (w0 - 7) + ' ' + r1(SY(v)) + 'h7', stroke: C.slate, 'stroke-width': 1.5 }, D.why); G.text(D.why, w0 - 12, SY(v) + 7, v, { c: 's', a: 'end' }); });
      [30, 60, 90].forEach(v => { S('path', { d: 'M' + r1(PX(v)) + ' ' + h0 + 'v7', stroke: C.slate, 'stroke-width': 1.5 }, D.why); G.text(D.why, PX(v), h0 + 27, v, { c: 's', a: 'middle' }); });
      const cv = []; for (let p = 1; p <= 110; p += 1) cv.push([PX(p), SY(sev(p))]); S('path', { d: G.poly(cv), fill: 'none', stroke: C.g3, 'stroke-width': 3 }, D.why);
      const seg = []; for (let p = 86; p <= 96; p += 1) seg.push([PX(p), SY(sev(p))]); S('path', { d: G.poly(seg), fill: 'none', stroke: C.blue, 'stroke-width': 6, 'stroke-linecap': 'round' }, D.why);
      [96, 94, 91, 86].forEach(p => S('circle', { cx: r1(PX(p)), cy: r1(SY(sev(p))), r: 5, fill: C.blue, stroke: C.cream, 'stroke-width': 1.6 }, D.why));
      G.text(D.why, PX(67), SY(66), 'his night:\npO₂ 96 to 86', { c: 'b', fill: C.blue }); G.lead(D.why, PX(82), SY(76), PX(90), SY(94)); S('path', { d: 'M' + r1(PX(60)) + ' ' + r1(SY(sev(60))) + 'V' + h0, stroke: C.g3, 'stroke-width': 1.6, 'stroke-dasharray': '4 5', fill: 'none' }, D.why); G.text(D.why, PX(63), SY(14), 'it falls fast\nonly below 60', { c: 's', lh: 23 }).setAttribute('y', r1(SY(14) - 12));
      G.text(D.why, w1, h0 + 50, 'pO₂, oxygen in the blood, mm Hg', { c: 's', a: 'end' });
      const qy = x.tall ? 0 : 326, qx = x.tall ? 500 : 0, CY = v => qy + 146 - (v - 30) / 18 * 96, CX = h => qx + 34 + (x.tall ? 330 : 318) * h / 21; const co = S('g', null, D.why);
      G.text(co, qx, qy + 18, 'Carbon dioxide, mm Hg', { c: 'b', fill: C.navy });
      const cp = [[0, 33, '24'], [6, 36, '24'], [16, 40, '28'], [21, 44, '32']]; S('path', { d: G.poly(cp.map(q => [CX(q[0]), CY(q[1])])), fill: 'none', stroke: C.crimson, 'stroke-width': 3.2 }, co);
      cp.forEach((q, i) => { S('circle', { cx: r1(CX(q[0])), cy: r1(CY(q[1])), r: 5.5, fill: C.crimson, stroke: C.cream, 'stroke-width': 2 }, co); G.text(co, CX(q[0]), CY(q[1]) - 13, q[1], { c: 'b', a: 'middle' }); G.text(co, CX(q[0]), CY(30) + 26, q[2], { c: 's', a: 'middle' }); });
      G.text(co, qx, CY(30) + 52, 'and his breaths per minute', { c: 's' });

      D.say2 = i => { D.cap2.textContent = (x.tall ? '' : 'neck ' + NECK[i] + ' of 5, ') + RR[i] + ' breaths a minute'; };
      /* ---- drawing at hour h */
      D.at = (h, breathe) => {
        st.h = h; const i = last(h); D.head.setAttribute('transform', 'translate(' + r1(X(Math.min(h, SPAN))) + ' 0)'); D.clock.textContent = clock(h); D.day.textContent = h < 10 ? 'Friday, Day 0' : 'Saturday, Day 1';
        Object.keys(ser).forEach(k => {
          const z = ser[k], r = z.r, p = []; for (let j = 0; j <= i; j++) p.push([X(T[j]), z.Y(r.v[j])]); if (i < T.length - 1 && h > T[i]) { const u = (h - T[i]) / (T[i + 1] - T[i]); p.push([lerp(X(T[i]), X(T[i + 1]), u), z.Y(lerp(r.v[i], r.v[i + 1], u))]); }
          z.line.setAttribute('d', G.poly(p)); if (z.area) z.area.setAttribute('d', G.poly(p.concat([[p[p.length - 1][0], z.q.y1], [p[0][0], z.q.y1]]), true));
          z.dots.forEach((d, j) => { d.style.opacity = j <= i ? 1 : 0; d.setAttribute('fill', st.lim && r.cross != null && j >= r.cross ? C.crimson : k === 'spo2' ? C.blue : C.navy); });
          z.bad.setAttribute('d', st.lim && r.cross != null && i > r.cross ? G.poly(r.v.slice(r.cross, i + 1).map((v, j) => [X(T[r.cross + j]), z.Y(v)])) : '');
          z.val.textContent = r.v[i]; z.val.style.fill = st.lim && r.cross != null && i >= r.cross ? C.crimsonD : k === 'spo2' ? C.blue : '';
        });
        if (D.i !== i || !breathe) { D.i = i; const l = L[i]; if (breathe && !x.fast) { if (D.br) D.br.stop(); D.br = x.tween(420, k => D.max.setAttribute('d', D.lungAt(l * k)), { ease: G.ease.out }); } else D.max.setAttribute('d', D.lungAt(l)); D.cap1.textContent = 'His deepest breath: ' + l.toFixed(1) + ' L'; D.say2(i); }
      };
      x.paint = () => {
        rows.forEach((q, i) => { x.show(q.g, i < st.rows, st.why && i ? .42 : null); x.show(q.lim, st.lim || i === 0); x.show(q.cross, st.lim && st.h >= 21); });
        x.show(D.team, st.team); x.show(D.side, !st.why && st.rows > 1); x.show(D.mon, st.rows === 1); x.show(D.why, st.why); x.show(D.head, st.rows > 1 && !st.full);
        x.show(D.you, st.stop != null); if (st.stop != null) { const X0 = X(Math.min(st.stop, SPAN)), left = X0 > px1 - 200; D.youL.setAttribute('d', 'M' + r1(X0) + ' ' + top + 'V' + yb); D.youT.setAttribute('x', r1(X0 + (left ? -9 : 9))); D.youT.setAttribute('y', 68); D.youT.setAttribute('text-anchor', left ? 'end' : 'start'); D.youT.textContent = 'you: ' + clock(st.stop); }
        D.at(st.h); if (x.btn) { x.btn.textContent = st.run ? 'Stop: tube now' : st.full || st.stop != null || st.h >= END ? 'Run it again' : st.h > 0 ? 'Go on' : 'Start the clock'; x.btn.style.visibility = st.rows > 1 && !st.why ? '' : 'hidden'; }
      };
      /* the clock runs: 21 hours in about 15 seconds */
      x.go = () => {
        x.clear(); st.run = true; st.stop = null; if (st.h >= END - .01) st.h = 0; x.paint(); x.cap('The clock runs. <b>Say “now” when you would put in the tube.</b>'); const h0 = st.h;
        if (G.still()) { st.run = false; st.h = END; x.paint(); return; }
        x.loop(t => { if (!st.run) return; const h = h0 + t * 1.45; if (h >= END) { x.halt(true); return; } D.at(h, true); });
      };
      x.halt = none => { st.run = false; x.clear(); if (none) { st.h = END; st.stop = null; } else st.stop = st.h; x.paint(); x.cap(VERDICT.find(q => (none ? 98 : st.h) <= q[0])[1]); };
      /* reading the lines with the mouse */
      const hit = S('rect', { x: px0, y: top, width: px1 - px0, height: yb - top, fill: 'transparent', class: 'gb-hit' }, svg);
      const move = e => { if (st.run || st.rows < 2 || st.why) return; const b = svg.getBoundingClientRect(), h = clamp(((e.clientX - b.left) / b.width * x.W - px0) / (px1 - px0) * SPAN, 0, END); x.dirty = true; const i = last(h); x.show(D.head, true); D.i = -1; const keep = st.h; D.at(st.full ? END : Math.max(keep, 0)); Object.keys(ser).forEach(k => { ser[k].val.textContent = ser[k].r.v[i]; }); D.head.setAttribute('transform', 'translate(' + r1(X(h)) + ' 0)'); D.clock.textContent = clock(h); D.max.setAttribute('d', D.lungAt(L[i])); D.cap1.textContent = 'His deepest breath: ' + L[i].toFixed(1) + ' L'; D.say2(i); };
      hit.addEventListener('pointermove', e => { if (st.full) move(e); }); hit.addEventListener('pointerleave', () => { if (!st.run && st.full) x.paint(); });
      const ct = H('div', { class: 'gb-ctl', style: 'position:absolute;padding:0;' + (x.tall ? 'left:0;top:' + r1((oy + 116) / x.H * 100) + '%' : 'right:0;top:2.6%') }, x.box); x.btn = H('button', { type: 'button', class: 'gb-btn go', text: 'Start the clock' }, ct);
      x.btn.addEventListener('click', e => { x.live(() => { x.dirty = true; if (st.run) x.halt(false); else { st.lim = false; st.team = false; st.full = false; if (st.stop != null) st.h = 0; x.go(); } }); if (e.detail > 0) x.btn.blur(); });
    },
    run(x, n, how) {
      const st = x.st; st.run = false; st.why = n === 5; st.team = n === 4; st.lim = n >= 3; st.rows = n === 0 ? 1 : 5; st.full = n === 0 || n >= 3; if (n < 2) st.stop = null; st.h = n === 0 || n >= 3 ? END : 0;
      x.paint();
      if (n === 0) x.cap('What the monitor showed, from Friday 14:00 to Saturday 11:00: <b>98, 98, 98, 97 percent</b>. Was it a quiet night?');
      if (n === 1) x.cap('The same man, measured at 14:00. The deepest breath he can take is <b>2.5 L</b>, half of what a man his size should move. He counts to 19 in one breath.');
      if (n === 2) { x.cap('Now the clock runs. <b>Say “now” when you would put in the tube.</b>'); if (how) x.later(700, () => x.go()); }
      if (n === 3) x.cap('<b>The lines to know:</b> 20 mL/kg, a pull of 30, a push of 40, or a fall of 30% in any of them [@Lawn2001]; a breath count of 19 or fewer, and under 15 it is urgent [@Leonhard2019]. He crossed them one after another. The monitor crossed nothing.');
      if (n === 4) x.cap('His team decided at 09:10 and had the tube in at 11:24: awake until the end, his wife there, a call to his daughter first. <b>Planned, not rescued</b> [@Wijdicks2003].');
      if (n === 5) x.cap('<b>Why the monitor stays silent.</b> Healthy lungs fill the blood with oxygen even when breaths are small: the curve is flat there. Carbon dioxide rises instead, and 44 looks normal until you count his breaths [@Orlikowski2004].');
    }
  });
})();
/* ================================================================ gbs-protein
   Why the first tap is normal. Guess first: of 100 people tapped on the first day of weakness, how many have a raised protein? Then the days, then his two tubes
   (one dot = 1 mg/dL of protein, one ring = 1 white cell per microliter), then the usual explanation, then what the first tap was for.
   Sources: Fokke 2014 (474 people: 49% on the first day, 88% after two weeks, nobody above 50 cells), Leonhard 2019 (raised in 50 to 70% in week 1, 70 to 90% in week 2),
   Lu 2026 (48.1% on days 0 to 1, 2,966 people). His values: dossiers/gbs.facts.md section 7. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-protein']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const B0 = D => D.b.parentNode, X1 = (D, n) => D.b1x[n > 2 ? 1 : 0];                 /* the label 49 steps aside for the line of the first tap */
  const MAN = 'M-7.5 13V2Q-7.5 -3 -2.5 -3H2.5Q7.5 -3 7.5 2V13ZM0 -14.2a4.9 4.9 0 1 0 .01 0Z';

  G.define('protein', {
    wide: [1456, 486], tall: [900, 960], steps: x => x.o.first ? 5 : 6, breakAt: 1100,
    aria: 'One hundred small figures of people, a chart of how often the spinal fluid protein is raised by day, and two tubes with his own fluid.',
    build(x) {
      const st = x.st = { guess: 0, said: false }, D = x.D = {}, svg = x.svg, tall = x.tall;
      /* ---- a: one hundred people */
      const A = S('g', { transform: 'translate(0 0)' }, svg); D.a = x.g(A); D.aT = G.text(D.a, 0, 26, '100 people with this illness', { c: 'm' }); D.aS = G.text(D.a, 0, 54, 'tapped on the first day of weakness', { c: 's' });
      const gx = i => 16 + (i % 10) * 30, gy = i => 96 + Math.floor(i / 10) * 37; D.man = [];
      for (let i = 0; i < 100; i++) D.man.push(S('path', { d: MAN, transform: 'translate(' + gx(i) + ' ' + gy(i) + ')', fill: C.g1, stroke: C.g3, 'stroke-width': 1.5, 'stroke-linejoin': 'round', class: 'gb-c' }, D.a));
      D.num = G.text(D.a, 326, 236, '', { c: 'big', size: 84, fill: C.blue }); D.numS = G.text(D.a, 330, 268, '', { c: 's' });
      D.gl = S('path', { fill: 'none', stroke: C.navy, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' }, D.a); D.gT = G.text(D.a, 330, 330, '', { c: 'b', fill: C.navy });
      /* the picture area doubles as a target for the guess */
      const hit = S('rect', { x: 0, y: 72, width: 312, height: 380, fill: 'transparent', class: 'gb-hit' }, D.a);
      hit.addEventListener('click', e => { if (x.n !== 0) return; const b = svg.getBoundingClientRect(), u = (e.clientX - b.left) / b.width * x.W, v = (e.clientY - b.top) / b.height * x.H, r = clamp(Math.floor((v - 78) / 37), 0, 9), c = clamp(Math.round((u - 1) / 30), 0, 10); x.live(() => x.guess(r * 10 + c)); });

      /* ---- b: by day */
      const bx = tall ? 470 : 560, by = 0, B = S('g', { class: 'gb-f', transform: 'translate(' + bx + ' ' + by + ')' }, svg), x0 = 46, x1 = tall ? 420 : 416, y0 = 406, y1 = 92, X = d => x0 + (x1 - x0) * d / 21, Y = p => y0 - (y0 - y1) * p / 100; D.b = x.g(B);
      G.text(D.b, 0, 26, 'Protein raised', { c: 'm' }); G.text(D.b, 0, 54, '% of people, by day of weakness', { c: 's' });
      S('path', { d: 'M' + x0 + ' ' + (y1 - 8) + 'V' + y0 + 'H' + x1, stroke: C.slate, 'stroke-width': 2, fill: 'none' }, D.b); [0, 50, 100].forEach(v => { S('path', { d: 'M' + (x0 - 7) + ' ' + r1(Y(v)) + 'h7', stroke: C.slate, 'stroke-width': 1.5 }, D.b); G.text(D.b, x0 - 12, Y(v) + 7, v, { c: 's', a: 'end' }); });
      [[1, '1'], [7, '7'], [14, '14'], [21, '21']].forEach(q => { S('path', { d: 'M' + r1(X(q[0])) + ' ' + y0 + 'v7', stroke: C.slate, 'stroke-width': 1.5 }, D.b); G.text(D.b, X(q[0]), y0 + 28, q[1], { c: 's', a: 'middle' }); }); G.text(D.b, x1, y0 + 56, 'days since the weakness began', { c: 's', a: 'end' });
      D.b1 = x.g(B); S('circle', { cx: r1(X(1)), cy: r1(Y(49)), r: 8, fill: C.blue }, D.b1); D.b1t = G.text(D.b1, X(1) - 9, Y(49) + 36, '49', { c: 'b', fill: C.blue, size: 24 }); D.b1x = [X(1) - 9, X(1) + 26];
      D.bq = x.g(B); D.bqc = S('circle', { cx: r1(X(1)), cy: r1(Y(0)), r: 9, fill: 'none', stroke: C.navy, 'stroke-width': 2.4 }, D.bq); D.bqt = G.text(D.bq, X(1) + 18, Y(0) + 7, '', { c: 'b', fill: C.navy });
      D.b2 = x.g(B); const band = (g, a, b, lo, hi, t, u, v) => { S('rect', { x: r1(X(a)), y: r1(Y(hi)), width: r1(X(b) - X(a)), height: r1(Y(lo) - Y(hi)), fill: mix(C.sky, C.white, .45), stroke: C.blue, 'stroke-width': 1.6 }, g); G.text(g, X(u), Y(v), t, { a: 'middle', c: 'b', fill: C.blue }); };
      band(D.b2, 1.8, 7, 50, 70, '50 to 70', 4.5, 57.5); band(D.b2, 7, 14, 70, 90, '70 to 90', 14, 62); S('path', { d: 'M' + r1(X(14)) + ' ' + r1(Y(88)) + 'H' + r1(X(21)), stroke: C.blue, 'stroke-width': 6 }, D.b2); G.text(D.b2, X(17.5), Y(88) + 32, '88', { a: 'middle', c: 'b', fill: C.blue, size: 24 });
      D.tap = [[2, 'first tap', 78], [11, 'second tap', 78]].map((q, i) => { const g = x.g(B); S('path', { d: 'M' + r1(X(q[0])) + ' ' + (y1 - 2) + 'V' + y0, stroke: C.crimson, 'stroke-width': 2.4, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' }, g); G.text(g, X(q[0]) + (i ? 0 : -6), q[2], q[1], { c: 'b x', a: i ? 'middle' : 'start' }); return g; });

      /* ---- c: his tubes */
      const cx = tall ? 0 : 1040, cy = tall ? 500 : 0, K = S('g', { transform: 'translate(' + cx + ' ' + cy + ')' }, svg); D.c = x.g(K); G.text(D.c, 0, 26, 'His fluid', { c: 'm' }); G.text(D.c, 0, 54, 'one dot: 1 mg/dL of protein (limit 45)\none ring: 1 white cell per µL', { c: 's' });
      const tube = (px, dots, cells, seed, l1, l2, l3, parent) => {
        const g = x.g(parent || K), w = 132, top = 118, bot = 372, R = G.rng(seed), P = [], inT = (u, v, m) => { if (u < m || u > w - m || v < top + 26 + m) return false; if (v < bot - w / 2) return true; return Math.hypot(u - w / 2, v - (bot - w / 2)) < w / 2 - m; };
        S('path', { d: 'M' + px + ' ' + (top + 18) + 'V' + (bot - w / 2) + 'A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + (px + w) + ' ' + (bot - w / 2) + 'V' + (top + 18) + 'Z', fill: '#E4F1F9' }, g); S('path', { d: 'M' + (px + 3) + ' ' + (top + 19) + 'Q' + (px + w / 2) + ' ' + (top + 26) + ' ' + (px + w - 3) + ' ' + (top + 19), fill: 'none', stroke: C.sky, 'stroke-width': 1.6 }, g);
        const cg = S('g', null, g); let n = 0, t = 0; while (n < cells && t++ < 9000) { const u = R() * w, v = top + R() * (bot - top); if (!inT(u, v, 13) || P.some(q => Math.hypot(q[0] - u, q[1] - v) < q[2] + 11)) continue; P.push([u, v, 9]); n++; S('circle', { cx: r1(px + u), cy: r1(v), r: 8.5, fill: mix(C.lav, C.white, .55), stroke: '#7D5688', 'stroke-width': 2 }, cg); S('circle', { cx: r1(px + u + 1), cy: r1(v), r: 3.8, fill: '#7D5688' }, cg); }
        const dg = S('g', null, g), el = []; n = 0; t = 0; let gap = Math.min(13, Math.sqrt(26000 / Math.max(1, dots)) * .78); while (n < dots && t++ < 40000) { if (t % 6000 === 0) gap *= .85; const u = R() * w, v = top + R() * (bot - top); if (!inT(u, v, 5) || P.some(q => Math.hypot(q[0] - u, q[1] - v) < (q[2] > 5 ? q[2] + 4 : gap))) continue; P.push([u, v, 3]); n++; el.push(S('circle', { cx: r1(px + u), cy: r1(v), r: 3.2, fill: C.blue }, dg)); }
        S('path', { d: 'M' + px + ' ' + top + 'V' + (bot - w / 2) + 'A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + (px + w) + ' ' + (bot - w / 2) + 'V' + top, fill: 'none', stroke: C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g); S('path', { d: 'M' + (px - 7) + ' ' + (top - 20) + 'h' + (w + 14) + 'v22h-' + (w + 14) + 'z', fill: mix(C.g1, C.white, .2), stroke: C.slate, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
        G.text(g, px + w / 2, bot + 34, l1, { c: 'b', a: 'middle', fill: C.navy, size: 24 }); G.text(g, px + w / 2, bot + 62, l2, { c: 's', a: 'middle' }); G.text(g, px + w / 2, bot + 88, l3, { c: 's', a: 'middle' }); g.dots = el; return g;
      };
      D.t1 = tube(24, 38, 2, 5, '38 mg/dL', '2 cells', 'Friday'); D.t2 = tube(240, 168, 3, 9, '168 mg/dL', '3 cells', 'nine days later');
      G.text(D.t2, 0, 0, '', {});
      /* ---- a again: the tube that would change the diagnosis */
      D.x = x.g(A); G.text(D.x, 0, 26, 'What the first tap is for', { c: 'm' }); G.text(D.x, 0, 54, 'a tube like this would send you elsewhere', { c: 's' }); D.t3 = tube(60, 60, 62, 21, '62 cells', 'infection, lymphoma,', 'inflammation of the cord', D.x);
      G.text(D.x, 226, 200, 'Among 474 people\nwith his illness,\nnobody had more\nthan 50 cells.', { c: '', lh: 27 });

      /* ---- a again: the usual explanation, a root in its sleeve */
      D.w = x.g(A); G.text(D.w, 0, 26, 'The usual explanation', { c: 'm' }); D.wS = G.text(D.w, 0, 54, 'inflamed roots leak protein into the fluid', { c: 's' });
      const wy = 78, sac = 'M0 ' + wy + 'H430V' + (wy + 86) + 'C380 ' + (wy + 96) + ' 372 ' + (wy + 118) + ' 430 ' + (wy + 128) + 'V' + (wy + 236) + 'C372 ' + (wy + 246) + ' 380 ' + (wy + 268) + ' 430 ' + (wy + 278) + 'V' + (wy + 356) + 'H0Z', wid = G.uid('s'); S('path', { d: sac }, S('clipPath', { id: wid }, x.defs));
      S('path', { d: sac, fill: '#E4F1F9' }, D.w); const wg = S('g', { 'clip-path': 'url(#' + wid + ')' }, D.w); S('path', { d: 'M430 ' + wy + 'V' + (wy + 86) + 'C380 ' + (wy + 96) + ' 372 ' + (wy + 118) + ' 430 ' + (wy + 128) + 'M430 ' + (wy + 236) + 'C372 ' + (wy + 246) + ' 380 ' + (wy + 268) + ' 430 ' + (wy + 278) + 'V' + (wy + 356), fill: 'none', stroke: C.slate, 'stroke-width': 2.4 }, D.w);
      const rt = [[-20, wy + 178], [100, wy + 176], [230, wy + 180], [340, wy + 182], [450, wy + 182]], tb = G.tube(rt, t => 57 + 4 * Math.sin(Math.PI * t)); S('path', { d: tb.d, fill: '#EAD9CF', stroke: '#8E5A5C', 'stroke-width': 2.2 }, wg);
      [-35, 35].forEach(o => { const p = rt.map(q => [q[0], q[1] + o]); S('path', { d: G.spline(p), fill: 'none', stroke: mix(C.slate, C.g3, .2), 'stroke-width': 9, 'stroke-dasharray': '27 5' }, wg); S('path', { d: G.spline(p), fill: 'none', stroke: C.white, 'stroke-width': 6, 'stroke-dasharray': '27 5' }, wg); S('path', { d: G.spline(p.slice(1, 4)), fill: 'none', stroke: C.crimson, 'stroke-width': 3, 'stroke-dasharray': '18 14' }, wg); });
      S('path', { d: G.tube(rt, 14).d, fill: mix(C.g2, C.white, .5), stroke: C.slate, 'stroke-width': 1.6 }, wg); G.text(wg, 14, wy + 185, 'vessel', { c: 's' }); G.text(D.w, 440, wy + 187, 'root', { c: 's' }); G.text(D.w, 440, wy + 50, 'fluid', { c: 's' }); [96, 170, 235, 330].forEach((u, i) => { S('circle', { cx: u + 8, cy: wy + (i % 2 ? 156 : 204), r: 7.5, fill: mix(C.lav, C.white, .5), stroke: '#7D5688', 'stroke-width': 1.8 }, wg); S('circle', { cx: u + 9, cy: wy + (i % 2 ? 156 : 204), r: 3.4, fill: '#7D5688' }, wg); });
      const R2 = G.rng(31); D.leak = []; for (let i = 0; i < 128; i++) { const up = i % 2, fx = 14 + R2() * 396, fy = up ? wy + 10 + R2() * 100 : wy + 250 + R2() * 98, sx = 40 + R2() * 330; if (fx > 372 && (Math.abs(fy - wy - 107) < 26 || Math.abs(fy - wy - 257) < 26)) continue; if (fx < 110 && fy < wy + 48) continue; D.leak.push({ s: [sx, wy + 179 + (up ? -4 : 4)], f: [fx, fy], t: R2(), el: S('circle', { cx: r1(fx), cy: r1(fy), r: 3.2, fill: C.blue }, wg) }); }
      D.wD = G.text(D.w, 14, wy + 34, '', { c: 'm halo', fill: C.blue }); [['protein leaves the vessel', 190, wy + 384], ['cells stay in the root', 190, wy + 384]].slice(0, 0);
      G.text(D.w, 0, wy + 384, 'Protein gets out. The cells stay in the root.', { c: '' });
      D.day = d => { D.wD.textContent = 'day ' + Math.round(d); D.leak.forEach(q => { const born = 1 + q.t * 11, k = clamp((d - born) / 1.6 + .35, 0, 1); q.el.style.opacity = d >= born ? 1 : 0; q.el.setAttribute('cx', r1(lerp(q.s[0], q.f[0], k))); q.el.setAttribute('cy', r1(lerp(q.s[1], q.f[1], k))); }); };

      D.fill = (n, him, guessOnly) => D.man.forEach((e, i) => { const on = i < n; e.setAttribute('fill', on ? (guessOnly ? mix(C.g2, C.white, .1) : C.blue) : C.g1); e.setAttribute('stroke', i === him ? C.crimson : on ? (guessOnly ? C.navy : mix(C.blue, C.navy, .4)) : C.g3); e.setAttribute('stroke-width', i === him ? 3.2 : 1.5); });
      D.line = n => { if (!n) { D.gl.setAttribute('d', ''); D.gT.textContent = ''; return; } const r = Math.floor(n / 10), c = n % 10, yT = q => 77 + q * 37; D.gl.setAttribute('d', c ? 'M0 ' + yT(r + 1) + 'H' + (1 + c * 30) + 'V' + yT(r) + 'H302' : 'M0 ' + yT(r) + 'H302'); D.gT.textContent = 'your guess: ' + n; };
      D.mark = n => { D.bqc.setAttribute('cy', r1(Y(n))); D.bqc.style.opacity = n ? 1 : 0; D.bqt.setAttribute('x', r1(X(1) + (n ? 18 : -8))); D.bqt.setAttribute('y', r1(n ? Y(n) + 7 : Y(50) + 16)); D.bqt.style.fontSize = n ? '' : '46px'; D.bqt.textContent = x.n === 0 ? (n ? n + ' ?' : '?') : ''; };
      x.guess = n => { st.guess = n; x.dirty = true; if (x.rng) { x.rng.value = n; x.out.textContent = n + ' of 100'; } if (x.n === 0) { D.fill(n, -1, true); D.line(n); D.mark(n); } };
      const ct = H('div', { class: 'gb-ctl', style: 'min-height:2.3em' }, x.w), l = H('label', { class: 'gb-rng' }, ct); x.ct = ct; H('span', { text: 'How many have a raised protein?', style: 'color:var(--nv-muted,#525C68)' }, l); x.rng = H('input', { type: 'range', min: 0, max: 100, step: 1, value: 0, 'aria-label': 'Your guess, of 100 people', style: 'width:18em' }, l); x.out = H('output', { text: '0 of 100', style: 'min-width:5em' }, l); x.rng.addEventListener('input', () => x.live(() => x.guess(+x.rng.value)));
      const go = H('button', { type: 'button', class: 'gb-btn go', text: 'Show the answer' }, ct); go.addEventListener('click', () => x.api.setStep(1));
    },
    run(x, m, how) {
      const n = x.o.first && m > 3 ? m + 1 : m;                                            /* first: the figure stops at the first tap; the second belongs to Day 9 */
      const D = x.D, st = x.st, a = n <= 4; x.show(D.a, a, n === 4 ? .4 : null); x.show(D.w, n === 5); x.show(D.x, n === 6); x.show(B0(D), true, n > 4 ? .4 : null); x.show(D.bq, n === 0 || (n === 1 && st.guess > 0)); D.mark(st.guess); x.show(D.b1, n > 0); D.b1t.setAttribute('x', r1(X1(D, n))); x.show(D.b2, n > 1); x.show(D.tap[0], n > 2); x.show(D.tap[1], n > 3 && !x.o.first); x.show(D.c, n > 2); x.show(D.t1, n > 2); x.show(D.t2, n > 3 && !x.o.first); x.ct.style.visibility = n === 0 ? '' : 'hidden';
      D.line(n <= 1 ? st.guess : 0); D.aS.textContent = n === 2 || n === 4 ? 'tapped after two weeks' : 'tapped on the first day of weakness'; D.numS.textContent = n ? 'raised' : '';
      const to = n === 0 ? st.guess : n === 2 || n === 4 ? 88 : 49, him = n === 3 ? 63 : -1; if (n === 0) { D.fill(to, -1, true); D.num.textContent = ''; } else if (how && (n === 1 || n === 2)) { const from = n === 1 ? 0 : 49; x.tween(900, k => { const v = Math.round(lerp(from, to, k)); D.fill(v, -1); D.num.textContent = v; }); } else { D.fill(to, him); D.num.textContent = to; }
      if (n === 4 && how) x.tween(900, k => D.t2.dots.forEach((e, i) => { e.style.opacity = i < 168 * k ? 1 : 0; })); else D.t2.dots.forEach(e => { e.style.opacity = 1; });
      if (n === 5) { if (how) { D.day(1); x.later(300, () => x.tween(5200, k => D.day(1 + 10 * k), { ease: G.ease.lin })); } else D.day(11); }
      x.cap(['A lumbar puncture on the <b>first day</b> of weakness, in 100 people who all have his illness. The book says: protein raised, cells normal. <b>In how many is the protein really raised?</b>',
        '<b>49 of 100</b> [@Fokke2014]. A pooled analysis gives 48 for the first two days, and about 80 over all days [@Lu2026]. On day one this test is a coin toss.',
        'It needs time: raised in 50 to 70% in the first week, 70 to 90% in the second [@Leonhard2019], and <b>88 of 100 after two weeks</b> [@Fokke2014].',
        '<b>His first tap, the second day of weakness:</b> 38 mg/dL and 2 cells. Normal. He is one of the 51 whose fluid has not changed yet. It takes nothing away from the weak face and the lost reflexes.',
        '<b>Nine days later:</b> 168 mg/dL, still 3 cells. Much protein, few cells: now the fluid looks like the book.',
        'Inflamed roots are thought to let protein seep into the fluid around them, a little more every day, while the inflammatory cells stay inside the root. Early on there is little to find.',
        '<b>So why tap on the first day? To look for cells.</b> More than 50 cells point to infection, lymphoma or an inflamed cord [@Leonhard2019]. His 2 cells answered that question. The protein could wait.'][n]);
    }
  });
})();
/* ================================================================ gbs-mimic
   The sugar tip of the germ and the sugar tip on the nerve. Three chains on human cells: which one does the antibody grip?
   Shapes follow the usual glycan symbols (circle hexose, square N-acetylhexosamine, diamond sialic acid); the colors are ours.
   The shared tip Gal-GalNAc-(NeuAc)-Gal: Yuki 2004, PMID 15277677. GQ1b and Miller Fisher syndrome: van Doorn 2023. 30.4 per 100,000: McCarthy 2001. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-mimic']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const CO = { gal: [mix(C.sky, C.white, .35), C.blue], nac: [mix(C.slate, C.white, .22), C.navy], sia: [mix(C.lav, C.white, .2), '#7D5688'], glc: [C.g1, C.g3], core: [mix(C.band, C.hair, .25), mix(C.hair, C.slate, .45)] };
  const sugar = (g, k, x, y, r) => { const c = CO[k], at = { fill: c[0], stroke: c[1], 'stroke-width': 2.4, 'stroke-linejoin': 'round' }; r = r || 16;
    if (k === 'nac') return S('rect', Object.assign({ x: r1(x - r + 1), y: r1(y - r + 1), width: 2 * r - 2, height: 2 * r - 2 }, at), g);
    if (k === 'sia') return S('path', Object.assign({ d: 'M' + r1(x) + ' ' + r1(y - r - 3) + 'L' + r1(x + r + 3) + ' ' + r1(y) + 'L' + r1(x) + ' ' + r1(y + r + 3) + 'L' + r1(x - r - 3) + ' ' + r1(y) + 'Z' }, at), g);
    if (k === 'core') return S('path', Object.assign({ d: [0, 1, 2, 3, 4, 5].map(i => (i ? 'L' : 'M') + r1(x + (r - 3) * Math.cos(Math.PI / 6 + i * Math.PI / 3)) + ' ' + r1(y + (r - 3) * Math.sin(Math.PI / 6 + i * Math.PI / 3))).join('') + 'Z' }, at), g);
    return S('circle', Object.assign({ cx: r1(x), cy: r1(y), r: r }, at), g); };
  const link = (g, a, b) => S('path', { d: 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'L' + r1(b[0]) + ' ' + r1(b[1]), stroke: C.slate, 'stroke-width': 3 }, g);
  const UP = 48;
  /* the shared tip, first galactose at 0,0 */
  const TIP = [['gal', 0, 0], ['nac', 0, -UP], ['gal', 0, -2 * UP], ['sia', 50, 0]];
  const chain = (g, x, y, kind) => {
    const q = S('g', null, g), low = kind === 'los' ? [['core', 0, -22], ['core', 0, -52], ['core', 0, -82]] : [['glc', 0, -44]], y0 = kind === 'los' ? -126 : -44 - UP, n = low.map(z => [z[0], x + z[1], y + z[2]]);
    link(q, [x, y - 4], [x, y + y0]); if (kind !== 'lac') { link(q, [x, y + y0], [x, y + y0 - 2 * UP]); link(q, [x, y + y0], [x + 50, y + y0]); } if (kind === 'gq1') { link(q, [x + 50, y + y0], [x + 92, y + y0]); link(q, [x, y + y0 - 2 * UP], [x + 92, y + y0 - 2 * UP]); }
    n.forEach(z => sugar(q, z[0], z[1], z[2])); (kind === 'lac' ? TIP.slice(0, 1) : TIP).forEach(z => sugar(q, z[0], x + z[1], y + y0 + z[2])); if (kind === 'gq1') [[92, 0], [50, -2 * UP], [92, -2 * UP]].forEach(z => sugar(q, 'sia', x + z[0], y + y0 + z[1]));
    return { g: q, x, y: y + y0 };
  };
  const membrane = (g, x0, x1, y, germ) => { const h = [germ ? mix(C.hair, C.white, .3) : mix(C.g2, C.white, .15), germ ? mix(C.hair, C.slate, .5) : C.slate], m = S('g', null, g); let t = ''; for (let x = x0 + 6; x <= x1 - 4; x += 13) t += 'M' + (x - 2) + ' ' + (y + 6) + 'v17M' + (x + 2) + ' ' + (y + 6) + 'v17M' + (x - 2) + ' ' + (y + 28) + 'v17M' + (x + 2) + ' ' + (y + 28) + 'v17'; S('path', { d: t, stroke: h[1], 'stroke-width': 1.4, 'stroke-opacity': .55, fill: 'none' }, m); for (let x = x0 + 6; x <= x1 - 4; x += 13) [y, y + 51].forEach(v => S('circle', { cx: x, cy: v, r: 5.6, fill: h[0], stroke: h[1], 'stroke-width': 1.5 }, m)); return m; };
  /* an antibody: hinge at 0,0; the two arms end in cups that hold the outermost sugar. sp = half the distance of the cups */
  const antibody = (g, sp, dy) => {
    const a = S('g', null, g), ink = C.crimsonD, fill = mix(C.crimson, C.white, .1), L = Math.hypot(sp, dy), arm = k => { const ux = k * sp / L, uy = dy / L, e = [k * sp - ux * 24, dy - uy * 24], s = [k * 5, 3], nx = -uy, ny = ux, cup = [], R = 24; for (let i = -9; i <= 9; i++) { const th = Math.atan2(-uy, -ux) + i / 9 * 1.55; cup.push([k * sp + R * Math.cos(th), dy + R * Math.sin(th)]); } return { bar: 'M' + r1(s[0]) + ' ' + r1(s[1]) + 'L' + r1(e[0] - ux * 5) + ' ' + r1(e[1] - uy * 5), cup: G.poly(cup) }; };
    const A = [arm(-1), arm(1)], body = 'M-5 0V-74M5 0V-74' + A.map(q => q.bar).join('') + A.map(q => q.cup).join('');
    S('path', { d: 'M-6 0V-72M6 0V-72', stroke: ink, 'stroke-width': 13, 'stroke-linecap': 'round', fill: 'none' }, a); A.forEach(q => { S('path', { d: q.bar, stroke: ink, 'stroke-width': 21, 'stroke-linecap': 'round' }, a); S('path', { d: q.cup, stroke: ink, 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, a); });
    S('path', { d: 'M-6 0V-72M6 0V-72', stroke: fill, 'stroke-width': 8.6, 'stroke-linecap': 'round', fill: 'none' }, a); A.forEach(q => { S('path', { d: q.bar, stroke: fill, 'stroke-width': 16.6, 'stroke-linecap': 'round' }, a); S('path', { d: q.cup, stroke: fill, 'stroke-width': 8.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, a); });
    return a;
  };

  G.define('mimic', {
    wide: [1456, 506], tall: [900, 1000], steps: 6, breakAt: 1100,
    aria: 'The sugar chains on the coat of a bacterium beside three sugar chains on human cells, and an antibody that fits one of them.',
    build(x) {
      const st = x.st = { pick: null }, D = x.D = {}, svg = x.svg, tall = x.tall, BY = 396;
      /* ---- the germ and its coat */
      D.germ = x.g(svg); const gg = D.gg = S('g', null, D.germ); D.gAt = k => gg.setAttribute('transform', 'translate(' + r1(lerp(tall ? 60 : 56, 8, k)) + ' ' + r1(lerp(110, 62, k)) + ') scale(' + r1(lerp(tall ? 2 : 1.9, 1, k) * 100) / 100 + ')'); G.text(D.germ, 0, 26, 'The germ', { c: 'm' }); G.text(D.germ, 0, 54, 'Campylobacter jejuni', { c: 's' });
      const spine = [[20, 128], [46, 86], [92, 78], [128, 108], [168, 126], [208, 96], [226, 58]], fl = (p, s) => { const o = []; for (let i = 0; i <= 26; i++) { const t = i / 26; o.push([p[0] + s[0] * t * 74 + s[1] * Math.sin(t * 13) * 7, p[1] + s[1] * t * 74 - s[0] * Math.sin(t * 13) * 7]); } return G.poly(o); };
      S('path', { d: fl([20, 128], [-.42, .9]) + fl([226, 58], [.3, -.95]), fill: 'none', stroke: mix(C.hair, C.slate, .55), 'stroke-width': 2, 'stroke-linejoin': 'round' }, gg);
      const gt = G.tube(spine, t => 19 * Math.pow(Math.sin(Math.PI * clamp(t, .015, .985)), .32), { m: 14 }); S('path', { d: gt.d, fill: mix(C.band, C.hair, .45), stroke: mix(C.hair, C.slate, .7), 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, gg); S('path', { d: G.tube(spine.map(q => [q[0] - 2, q[1] - 5]), t => 6 * Math.sin(Math.PI * t), { m: 10 }).d, fill: C.white, 'fill-opacity': .35 }, gg);
      const hair = gt.mid.filter((q, i) => i % 5 === 2 && i > 5 && i < gt.mid.length - 6).map((q, i, a) => q); let hd = ''; gt.mid.forEach((q, i, a) => { if (i % 3 || i < 5 || i > a.length - 6) return; const b = a[i + 1], l = Math.hypot(b[0] - q[0], b[1] - q[1]), nx = -(b[1] - q[1]) / l, ny = (b[0] - q[0]) / l; [1, -1].forEach(k => { hd += 'M' + r1(q[0] + k * nx * 19) + ' ' + r1(q[1] + k * ny * 19) + 'l' + r1(k * nx * 8) + ' ' + r1(k * ny * 8); }); }); S('path', { d: hd, stroke: C.blue, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gg);
      D.coat = x.g(svg); const cx = tall ? 296 : 306; membrane(D.coat, cx - 56, cx + 176, BY, true); D.l1 = chain(D.coat, cx, BY, 'los'); D.l2 = chain(D.coat, cx + 112, BY, 'los'); G.text(D.coat, cx + 60, BY + 82, 'its coat', { c: 'm', a: 'middle' });
      S('path', { d: 'M206 188L' + (cx - 40) + ' ' + (BY - 236) + 'M176 212L' + (cx - 56) + ' ' + (BY + 50), class: 'gb-lead' }, D.coat); S('circle', { cx: 190, cy: 198, r: 19, fill: 'none', stroke: C.navy, 'stroke-width': 2 }, D.coat);
      D.names = x.g(svg); const nx = cx + 210; [['galactose', D.l2.y - 2 * UP, 20], ['N-acetyl-\ngalactosamine', D.l2.y - UP, 22], ['sialic acid', D.l2.y + 2, 74], ['galactose', D.l2.y + 44, 16]].forEach((q, i) => { const y = q[1]; G.text(D.names, nx, y + (i === 1 ? -5 : 7), q[0], { c: 's', lh: 23 }); S('path', { d: i === 3 ? 'M' + (nx - 8) + ' ' + y + 'L' + (cx + 124) + ' ' + (D.l2.y + 13) : 'M' + (nx - 8) + ' ' + y + 'H' + (cx + 112 + q[2]), class: 'gb-lead' }, D.names); });
      /* ---- his two weeks */
      D.time = x.g(svg); const tx = tall ? 0 : 640, ty = tall ? 640 : 250, TX = d => tx + 20 + (tall ? 840 : 770) * (d + 14) / 14; S('path', { d: 'M' + TX(-14) + ' ' + ty + 'H' + TX(0), stroke: C.slate, 'stroke-width': 2.4 }, D.time); S('rect', { x: r1(TX(-12)), y: ty - 7, width: r1(TX(-9.6) - TX(-12)), height: 14, fill: C.slate }, D.time); S('rect', { x: r1(TX(-4)), y: ty - 7, width: r1(TX(0) - TX(-4)), height: 14, fill: C.crimson }, D.time);
      [[-14, 'Day −14', 'pink\nchicken', 'start'], [-10.8, 'Days −12 to −10', 'fever and\ndiarrhea', 'middle'], [-7, '', 'five quiet days', 'middle'], [-4, 'Day −4', 'tingling\ntoes', 'middle'], [-2, 'Day −2', 'weak\nlegs', 'middle'], [0, 'Friday', 'the page', 'end']].forEach((q, i) => { const X = TX(q[0]); if (q[1]) G.text(D.time, X + (i === 0 ? -8 : i === 5 ? 8 : 0), ty - 22, q[1], { c: 'b', a: q[3], fill: C.navy }); G.text(D.time, X + (i === 0 ? -8 : i === 5 ? 8 : 0), ty + (q[1] ? 36 : -18), q[2], { c: 's', a: q[3] }); if (q[1]) S('circle', { cx: r1(X), cy: ty, r: 6, fill: C.white, stroke: i > 2 ? C.crimson : C.slate, 'stroke-width': 2.4 }, D.time); });
      /* ---- three chains on human cells */
      const px = tall ? [40, 330, 600] : [706, 936, 1216], base = tall ? 856 : BY; D.c = {}; [['A', 'lac', 'many cells', ''], ['B', 'gm1', 'motor nerves', 'GM1'], ['C', 'gq1', 'nerves of the eye muscles', 'GQ1b']].forEach((q, i) => {
        const g = x.g(svg), X = px[i], w = i === 2 ? 230 : i ? 210 : 130, off = i === 2 ? 46 : i ? 60 : 20; membrane(g, X - 30, X - 30 + w, base, false); const a = chain(g, X, base, q[1]), b = i === 1 ? chain(g, X + 112, base, 'gm1') : null, mid = X - 30 + w / 2;
        G.text(g, mid, base + 82, q[0], { c: 'big', a: 'middle', size: 30 }); D.c[q[0]] = { g, a, b, mid, base, lab: x.g(g), t: q };
        G.text(D.c[q[0]].lab, mid, base + 108, (q[3] ? q[3] + ', ' : '') + ['many cells', 'motor nerves', 'eye-muscle nerves'][i], { c: 's', a: 'middle' });
        const hit = S('rect', { x: X - 40, y: base - 290, width: w + 20, height: 390, fill: 'transparent', class: 'gb-hit' }, g); hit.addEventListener('click', () => { if (x.n === 3) x.live(() => x.choose(q[0])); });
      });
      /* ---- antibodies */
      const abAt = (a, b) => { const g = x.g(svg), q = S('g', null, g); antibody(q, 56, 74); const e = { g, q, to: (x0, y0) => q.setAttribute('transform', 'translate(' + r1(x0) + ' ' + r1(y0) + ')') }; e.home = [(a.x + b.x) / 2, a.y - 2 * UP - 74]; e.to(e.home[0], e.home[1]); return e; };
      D.ab1 = abAt(D.l1, D.l2); D.ab2 = abAt(D.c.B.a, D.c.B.b); D.free = x.g(svg); D.fr = [[tall ? 150 : 700, tall ? 560 : 110, -14, .52], [tall ? 460 : 1120, tall ? 540 : 84, 12, .52], [tall ? 760 : 1400, tall ? 570 : 120, -8, .52]].map(q => { const g = S('g', { transform: 'translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ') scale(' + q[3] + ')' }, D.free); antibody(g, 56, 74); return g; });
      /* ---- what happens at the gap, from the anatomy kit */
      D.node = x.g(svg); const nb = tall ? { x: 0, y: 560, w: 900, h: 334 } : { x: 548, y: 44, w: 908, h: 337 }; if (window.AnatomyKit && window.AnatomyKit.axon) { try { D.nf = window.AnatomyKit.axon(D.node, { view: 'node', box: nb, cols: {} }, x.el); } catch (e) { console.warn(e); } }
      G.text(D.node, nb.x, nb.y - 18, 'The gap between two coats, on a motor nerve', { c: 'b', fill: C.navy }); D.nl = S('g', null, D.node);
      const part = (k, fx, fy) => { try { const f = D.nf, q = f.parts[k] && (f.parts[k].at || f.anchorOf({ p: k })); if (q) return f.xy(q); } catch (e) { /* the kit may change */ } return [nb.x + nb.w * fx, nb.y + nb.h * fy]; };
      [['antibody', 'antibody', .5, .66], ['pore', 'pore, opened by complement', .55, .62], ['na', 'sodium channel', .52, .6]].map(q => ({ t: q[1], na: q[0] === 'na', a: part(q[0], q[2], q[3]) })).sort((u, v) => u.a[0] - v.a[0])
        .forEach((q, i, L) => { const w = L.map(z => G.textW(z.t, 20, true)), gap = 34, all = w.reduce((s, z) => s + z, 0) + 2 * gap, X = nb.x + nb.w / 2 - all / 2 + w.slice(0, i).reduce((s, z) => s + z + gap, 0) + w[i] / 2, y = nb.y + nb.h + (tall ? 20 : 8); G.lead(D.nl, q.a[0], q.a[1] + 4, X, y - 20); G.text(D.nl, X, y, q.t, { c: 'b', a: 'middle', fill: q.na ? C.navy : C.crimsonD }); });
      /* ---- how often */
      D.rare = x.g(svg); const cols = tall ? 60 : 94, rows = Math.ceil(3290 / cols), sx = (x.W - 12) / cols, sy = tall ? 15 : 11.4; let d = ''; const one = tall ? 60 * 23 + 38 : 94 * 14 + 61; for (let i = 0; i < 3290; i++) if (i !== one) d += 'M' + r1(6 + (i % cols + .5) * sx) + ' ' + r1(84 + (Math.floor(i / cols) + .5) * sy) + 'h0'; S('path', { d, stroke: C.g3, 'stroke-width': 5.4, 'stroke-linecap': 'round' }, D.rare); const ox = 6 + (one % cols + .5) * sx, oy = 84 + (Math.floor(one / cols) + .5) * sy; S('circle', { cx: r1(ox), cy: r1(oy), r: 15, fill: C.cream }, D.rare); S('circle', { cx: r1(ox), cy: r1(oy), r: 8, fill: C.crimson }, D.rare);
      G.text(D.rare, 0, 26, '3,290 people who catch this germ', { c: 'm' }); G.text(D.rare, 0, 56, 'one of them loses the strength in the legs', { c: 's', fill: C.crimsonD });
      /* ---- buttons for the vote */
      const ct = H('div', { class: 'gb-ctl', style: 'min-height:2.3em' }, x.w); x.ct = ct; x.bC = x.seg(ct, 'The antibody grips', [['A', 'A'], ['B', 'B'], ['C', 'C']], k => x.live(() => x.choose(k)));
      x.choose = k => { x.dirty = true; if (k === 'B') { x.api.setStep(4); return; } x.bC.press(k); Object.keys(D.c).forEach(z => x.show(D.c[z].g, true, z === k ? null : .45)); x.cap(k === 'A' ? '<b>A is too short.</b> It has one of the four sugars and none of the rest. The antibody slides past. Look again.' : '<b>C is close, but not it.</b> It carries three sialic acids too many. An antibody that fits C exists: it weakens the eye muscles and the balance, in Miller Fisher syndrome [@vanDoorn2023]. Look again.'); };
      D.set = q => { if (D.nf) { try { D.nf.set(q, !x.fast); if (D.nf.def && D.nf.def.after) D.nf.def.after(D.nf, null, false); } catch (e) { /* the kit may change */ } } };
    },
    run(x, n, how) {
      const D = x.D; x.bC.press(null); x.ct.style.visibility = n === 3 ? '' : 'hidden';
      x.show(D.germ, n < 6, n === 5 ? .4 : null); if (how && n === 1) { x.show(D.coat, false); x.show(D.names, false); x.tween(800, t => D.gAt(t)); x.later(650, () => { x.show(D.coat, true); x.show(D.names, true); }); } else D.gAt(n ? 1 : 0); if (!(how && n === 1)) { x.show(D.coat, n > 0 && n < 6, n === 5 ? .4 : null); x.show(D.names, n > 0 && n < 5, n > 2 ? .4 : null); } x.show(D.time, n === 0); x.show(D.free, n === 3); x.show(D.node, n === 5); x.show(D.rare, n === 6);
      ['A', 'B', 'C'].forEach(k => { x.show(D.c[k].g, n === 3 || n === 4, n === 4 && k !== 'B' ? .4 : null); x.show(D.c[k].lab, n === 4); });
      x.show(D.ab1.g, n >= 2 && n < 6, n === 5 ? .4 : null); x.show(D.ab2.g, n === 4); const h = D.ab1.home, k = D.ab2.home; D.ab1.to(h[0], h[1]); D.ab2.to(k[0], k[1]);
      if (how && n === 2) x.tween(1100, t => D.ab1.to(h[0], h[1] - 60 * (1 - t)), { ease: G.ease.io });
      if (how && n === 4) x.tween(1500, t => D.ab2.to(lerp(h[0], k[0], t), lerp(h[1], k[1], t) - 40 * Math.sin(Math.PI * t)), { ease: G.ease.io });
      if (n === 5) { if (how) { D.set({ ab: 0, pore: 0, na: 1 }); x.later(700, () => D.set({ ab: 1, pore: 0, na: 1 })); x.later(2400, () => D.set({ ab: 1, pore: 1, na: 0 })); } else D.set({ ab: 1, pore: 1, na: 0 }); }
      x.cap(['Two weeks before the page he tasted chicken all evening. Three days of fever and diarrhea, <b>five quiet days</b>, then tingling toes. What was his body doing in the quiet days?',
        'The germ wears a coat of sugar chains. In some strains the four outermost sugars stand in exactly this order [@vanDoorn2008 @Yuki2004]. <b>This tip is what the immune system sees.</b>',
        'In one to two weeks the body builds <b>antibodies whose grip fits these four sugars</b>. They fight the germ, and they stay in the blood after it has gone.',
        'Now the antibody travels through the whole body. Here are three sugar chains on human cells. <b>Which one will it grip?</b> Compare the tips.',
        '<b>B: the same four sugars in the same order</b>, on his motor nerves. The antibody cannot tell the nerve from the germ. It is in his blood: anti-GM1 IgG 62, limit 29. It explains the illness and does not change the treatment [@vanDoorn2023].',
        'GM1 lies bare at the gaps between the coats. The antibody calls in complement, the channels scatter, the coat lets go at its edge, and the signal stops. Rabbits sensitized with this sugar chain made the same antibody and became weak in the same way [@Yuki2004].',
        '<b>It is rare: about 1 in 3,300</b> people who catch this germ (30.4 in 100,000) [@McCarthy2001]. The right coat has to meet the right immune system. By now the germ has done its part, and an antibiotic would not undo it.'][n]);
    }
  });
})();
/* ================================================================ gbs-storm
   The arterial line, with the trigger of every swing. The room first meets one swing without its cause and picks what to do; then the cause, then all eight.
   Beats are drawn from the pressure, not recorded. Episodes, times, triggers and what was done: dossiers/gbs.facts.md section 4 and the flowsheet "Arterial line" in case.js (notes.js, fs-line).
   Rule of the unit and of the reviews: treat the trigger first, short-acting drugs only, because the pressure swings both ways (expert opinion) [@Zaeem2019]. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-storm']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  /* s/d/hr: the values of the swing; b: the quiet minute before it; tr: the trigger in a few words, for the list; why: for the caption */
  const EVE = { s: 158, d: 92, hr: 116 }, VENT = { s: 148, d: 84, hr: 104 };
  const EP = [
    { t: 'Day 0 · 19:20', b: EVE, s: 172, d: 102, hr: 124, tr: 'turned in bed', why: 'Turned while the arterial line went in', did: 'Nothing. 158/92 after 5 minutes' },
    { t: 'Day 0 · 22:15', b: EVE, s: 186, d: 104, hr: 128, tr: 'bladder, 380 mL', why: 'A bladder that held 380 mL', did: 'Catheter. 138/82 after 10 minutes' },
    { t: 'Day 1 · 11:26', b: { s: 166, d: 100, hr: 128 }, s: 92, d: 54, hr: 96, tr: 'drugs for the tube', why: 'The drugs for the breathing tube', did: 'Phenylephrine 100 µg, once', low: true },
    { t: 'Day 2 · 03:10', b: VENT, s: 188, d: 108, hr: 132, tr: 'calf pain', why: 'Calf pain; still high after fentanyl', did: 'Fentanyl 25 µg, then clevidipine 1 to 2 mg/h for 35 minutes. 148/84' },
    { t: 'Day 2 · 14:20', b: VENT, s: 190, d: 110, hr: 136, tr: 'suction', why: 'Suction in the windpipe, second pass', did: 'Suction stopped, oxygen, legs up, 250 mL of fluid. 120/70 after 3 minutes', pause: true },
    { t: 'Day 3 · 16:05', b: VENT, s: 168, d: 98, hr: 118, tr: 'flat in the scanner', why: 'Lying flat in the scanner', did: 'Nothing' },
    { t: 'Day 4 · 10:15', b: { s: 128, d: 76, hr: 104 }, s: 88, d: 52, hr: 104, tr: 'turned, belly full', why: 'Turned onto his left side with a distended belly', did: 'Turned back slowly, 250 mL of fluid', low: true },
    { t: 'Day 6 · 11:00', b: { s: 140, d: 84, hr: 110 }, s: 96, d: 58, hr: 110, tr: 'sat up', why: 'Sat on the edge of the bed for the first time', did: 'Laid back after 2 minutes. In the afternoon again: 118/70', low: true }
  ];
  const ACT = [['trigger', 'Look for a trigger'], ['short', 'Short-acting drug'], ['long', 'Labetalol'], ['beta', 'Slow the pulse'], ['nothing', 'Wait an hour']];
  const SAY = {
    trigger: ['<b>Yes.</b> Bladder, pain, a turn, secretions, a blocked gut: go through them at the bedside. It takes two minutes. Press on to see what it was.', 1],
    short: ['The second step. It is right when the pressure stays above 180 for more than ten minutes and no trigger is found, and only with a drug that is gone in minutes. <b>First, look.</b>', 1],
    long: ['<b>No.</b> The next swing may go the other way. A drug that works for hours is still there when the pressure falls, and nobody can take it back (expert opinion) [@Zaeem2019].', 0],
    beta: ['<b>No.</b> The fast pulse comes from the same illness. Block it, and the heart cannot answer the next fall.', 0],
    nothing: ['An hour is too long: above 180 for more than ten minutes, somebody has to act. Three hours ago he was only turned in bed, and it settled within five minutes.', 0]
  };

  G.define('storm', {
    wide: [1456, 544], tall: [900, 790], steps: 5, breakAt: 1100,
    aria: 'An arterial pressure trace of one minute with the pulse rate below it, a list of what set off each swing, and buttons to choose what to do.',
    build(x) {
      const st = x.st = { ep: null, act: null }, D = x.D = {}, svg = x.svg, tall = x.tall;
      const px0 = 86, px1 = tall ? 880 : 1004, y0 = 54, y1 = 250, Y = v => y1 - (clamp(v, 40, 220) - 40) / 180 * (y1 - y0), T = 60, X = t => px0 + (px1 - px0) * t / T;
      G.text(svg, 0, 24, 'Pressure in the artery, mm Hg, every beat', { c: 'b', fill: C.navy });
      S('path', { d: 'M' + px0 + ' ' + y0 + 'V' + y1 + 'H' + px1, stroke: C.slate, 'stroke-width': 2, fill: 'none' }, svg);
      [40, 100, 160, 220].forEach(v => { S('path', { d: 'M' + (px0 - 7) + ' ' + r1(Y(v)) + 'h7', stroke: C.slate, 'stroke-width': 1.5 }, svg); G.text(svg, px0 - 12, Y(v) + 7, v, { c: 's', a: 'end' }); });
      D.lim = x.g(svg); [180, 90].forEach(q => S('path', { d: 'M' + px0 + ' ' + r1(Y(q)) + 'H' + px1, stroke: C.navy, 'stroke-width': 1.6, 'stroke-dasharray': '7 6', fill: 'none' }, D.lim)); G.text(D.lim, px1, 300, 'dashed lines: act after ten minutes above 180 or below 90', { c: 's', a: 'end' });
      D.wave = S('path', { fill: 'none', stroke: C.navy, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, svg);
      D.mean = S('path', { fill: 'none', stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, svg);
      /* pulse row */
      const hy0 = 318, hy1 = 392, HY = v => hy1 - clamp(v, 0, 150) / 150 * (hy1 - hy0);
      G.text(svg, 0, hy0 - 18, 'Pulse, beats a minute', { c: 'b', fill: C.navy });
      S('path', { d: 'M' + px0 + ' ' + hy0 + 'V' + hy1 + 'H' + px1, stroke: C.slate, 'stroke-width': 2, fill: 'none' }, svg); [0, 60, 120].forEach(v => { S('path', { d: 'M' + (px0 - 7) + ' ' + r1(HY(v)) + 'h7', stroke: C.slate, 'stroke-width': 1.5 }, svg); G.text(svg, px0 - 12, HY(v) + 7, v, { c: 's', a: 'end' }); });
      D.hr = S('path', { fill: 'none', stroke: C.navy, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, svg);
      [15, 30, 45].forEach(t => G.text(svg, X(t), hy1 + 28, t + ' s', { c: 's', a: 'middle' })); G.text(svg, px0, hy1 + 28, 'one minute', { c: 's' });
      D.now = G.text(svg, px1, 24, '', { c: 'b', a: 'end', fill: C.crimsonD, size: 24 });
      D.pm = x.g(svg); D.pmT = G.text(D.pm, 0, 0, '', { c: 'b x halo' });
      /* the triggers, as a table */
      const cx = tall ? 0 : 1056, cy = tall ? 432 : 0, CW = tall ? x.W : 400, R = S('g', { transform: 'translate(' + cx + ' ' + cy + ')' }, svg); D.list = x.g(R);
      G.text(D.list, 0, 16, 'Every swing had a trigger', { c: 'b', fill: C.navy }); S('path', { d: 'M0 28H' + CW, stroke: C.navy, 'stroke-width': 2 }, D.list);
      let yy = 28; D.row = EP.map((e, i) => {
        const g = S('g', { class: 'gb-c' }, D.list), h = tall ? 34 : 39, y = yy; yy += h;
        if (i) S('path', { d: 'M0 ' + y + 'H' + CW, stroke: C.hair, 'stroke-width': 1.5 }, g);
        const t1 = G.text(g, 0, y + 26, e.t.replace('Day ', 'D').replace(' · ', ' '), { c: 's' }), t2 = G.text(g, 104, y + 26, tall ? e.why : e.tr, { c: 'b' }), v = G.text(g, CW, y + 26, e.s + '/' + e.d, { c: 'b', a: 'end', fill: e.low ? C.blue : C.navy });
        const hit = S('rect', { x: -6, y: y + 2, width: CW + 12, height: h - 2, fill: 'transparent', class: 'gb-hit' }, g); hit.addEventListener('click', () => x.live(() => x.pick(i)));
        return { g, t1, t2, v, e };
      });
      S('path', { d: 'M0 ' + yy + 'H' + CW, stroke: C.navy, 'stroke-width': 2 }, D.list);
      const setT = (el, str, w) => { while (el.firstChild) el.removeChild(el.firstChild); G.wrap(str, w, 20).forEach((t, i) => S('tspan', { x: el.getAttribute('x'), dy: i ? 26 : 0, text: t }, el)); };
      D.yy = yy; D.did = x.g(R); G.text(D.did, 0, yy + 32, 'What was done', { c: 's' }); D.didT = G.text(D.did, 0, yy + 60, '', {}); D.setDid = t => setT(D.didT, t, CW);
      D.pause = x.g(R); G.text(D.pause, 0, yy + 32, 'From now on', { c: 's' }); D.pauseT = G.text(D.pause, 0, yy + 60, '', {}); D.setPause = t => setT(D.pauseT, t, CW);
      /* buttons */
      const ct = H('div', { class: 'gb-ctl', style: 'min-height:2.3em' }, x.w); x.ct = ct; x.bA = x.seg(ct, 'Your first step', ACT, k => x.live(() => x.act(k)));
      /* ---- the beats */
      const beat = (t, p) => { const u = t % 1, s = p.s, d = p.d, up = clamp(u / .11, 0, 1), e = 1 - Math.pow(1 - up, 3); let v; if (u < .11) v = d + (s - d) * e; else if (u < .28) v = s - (s - d) * .74 * Math.pow((u - .11) / .17, .8); else if (u < .34) v = d + (s - d) * (.26 + .07 * Math.sin((u - .28) / .06 * Math.PI)); else v = d + (s - d) * .26 * Math.exp(-(u - .34) / .42); return v; };
      D.draw = (p, t1, pause) => {
        const dt = T / 2400, pts = [], hr = []; let ph = 0;
        for (let t = 0; t <= Math.min(T, t1); t += dt) {
          const q = p(t); ph += q.hr / 60 * dt; let v; if (q.gap) { v = q.d - 6 + 3 * Math.sin(t * 2); ph = 0; } else v = beat(ph, q);
          pts.push([X(t), Y(v)]); hr.push([X(t), HY(q.hr)]);
        }
        D.wave.setAttribute('d', G.poly(pts)); D.hr.setAttribute('d', G.poly(hr));
        const m = []; for (let t = 0; t <= Math.min(T, t1); t += 1) { const q = p(t); m.push([X(t), Y((q.s + 2 * q.d) / 3)]); } D.mean.setAttribute('d', G.poly(m));
      };
      D.prof = (e, on) => t => { const b = e ? e.b : EVE, w = e && on ? clamp((t - 12) / 4, 0, 1) : 0, gap = e && e.pause && t > 30 && t < 36, after = e && e.pause && t >= 36;
        if (after) return { s: 84, d: 50, hr: 62, gap: false };
        return { s: lerp(b.s, e ? e.s : b.s, w), d: lerp(b.d, e ? e.d : b.d, w), hr: gap ? 0 : lerp(b.hr, e ? e.hr : b.hr, w), gap: gap }; };
      D.pm2 = (e, t1) => { const on = e && e.pause && t1 > 36; x.show(D.pm, on); if (on) { D.pmT.setAttribute('x', r1(X(36) + 12)); D.pmT.setAttribute('y', r1(Y(150))); D.pmT.textContent = 'no beat for 6.0 s'; S('path', { d: 'M' + r1(X(30)) + ' ' + r1(Y(42)) + 'V' + r1(Y(214)) + 'M' + r1(X(36)) + ' ' + r1(Y(42)) + 'V' + r1(Y(214)), stroke: C.crimson, 'stroke-width': 1.6, 'stroke-dasharray': '4 5', fill: 'none' }, D.pm); } };
      x.pick = (i, keep) => { x.clear(); x.dirty = true; const e = EP[i]; st.ep = i; D.row.forEach((r, k) => { r.g.style.opacity = k === i ? 1 : .42; r.v.style.fontWeight = k === i ? 700 : ''; });
        while (D.pm.childNodes.length > 1) D.pm.removeChild(D.pm.lastChild);
        D.now.textContent = e.t + ' · ' + e.s + '/' + e.d + ', pulse ' + e.hr; D.setDid(e.did + '.'); x.show(D.did, true); x.show(D.pause, false);
        if (x.fast) { D.draw(D.prof(e, 1), T); D.pm2(e, T); } else { D.draw(D.prof(e, 1), 0); x.tween(2600, k => { const t = T * k; D.draw(D.prof(e, 1), t); D.pm2(e, t); }, { ease: G.ease.lin }); }
        if (!keep) x.cap('<b>' + e.t + '.</b> ' + e.why + '. ' + (e.pause ? 'The pressure rose, then the heart stopped for six seconds, then 84/50. He was awake for all of it.' : e.low ? 'The pressure fell.' : 'The pressure rose.')); };
      x.act = k => { x.dirty = true; st.act = k; const q = SAY[k]; x.bA.press(k); Object.keys(x.bA.btn).forEach(z => x.bA.btn[z].classList.toggle('no', z === k && !SAY[z][1])); x.cap(q[0]); };
    },
    run(x, n, how) {
      const D = x.D, st = x.st; st.act = null; x.bA.press(null); Object.keys(x.bA.btn).forEach(z => x.bA.btn[z].classList.remove('no'));
      x.ct.style.visibility = n === 1 ? '' : 'hidden'; x.show(D.list, n >= 3); x.show(D.lim, n === 1 || n === 5); while (D.pm.childNodes.length > 1) D.pm.removeChild(D.pm.lastChild); x.show(D.pm, false);
      D.row.forEach(r => { r.g.style.opacity = 1; r.v.style.fontWeight = ''; });
      if (n === 0) { D.now.textContent = 'Day 0 · 20:00'; D.draw(D.prof(null, 0), x.fast ? 60 : 0); if (!x.fast) x.tween(2200, k => D.draw(D.prof(null, 0), 60 * k), { ease: G.ease.lin }); }
      if (n === 1) x.pick(1, true); if (n === 2) { const f = x.fast; x.fast = true; x.pick(1, true); x.fast = f; } if (n === 3) x.pick(3, true); if (n >= 4) x.pick(4, true);
      x.show(D.did, n === 2 || n === 3 || n === 4); x.show(D.pause, n === 5); D.did.setAttribute('transform', n === 2 && !x.tall ? 'translate(0 ' + (-D.yy) + ')' : 'translate(0 0)');
      if (n === 5) D.setPause('Before every suction: oxygen first, one pass, under ten seconds, eyes on the monitor. Atropine at the bedside.');
      x.cap(['A thin tube in the artery of his wrist shows every beat. One quiet minute on Friday evening: <b>158/92, pulse 116</b>. The nerves that steady pressure and pulse are inflamed with the rest.',
        '<b>22:15.</b> The pressure climbs to <b>186/104</b> and the pulse to 128. He is awake, and he feels nothing that would explain it. <b>What do you do first?</b>',
        '<b>His bladder holds 380 mL, and he does not feel it.</b> A catheter goes in, and ten minutes later he is at 138/82. No drug would have found that.',
        '<b>Eight swings in six days</b>, up and down. Read the middle column: a turn, a bladder, a drug, pain, a suction tube. Only once was a drug to lower the pressure needed.',
        '<b>Day 2, 14:20: suction, second pass.</b> 190/110, pulse 136. Then the heart stops for <b>six seconds</b> and comes back at 62 with 84/50. No pacemaker: the heart is healthy, and the cause is expected to heal.',
        '<b>Treat the trigger first.</b> If a drug is needed, take one that is gone in minutes. No beta-blocker and nothing long-acting, because the next swing goes the other way (expert opinion) [@Zaeem2019].'][n]);
    }
  });
})();
/* ================================================================ gbs-helps
   What helps, as one chart with two panels, because the trials did not measure the same thing. Nothing is pooled across panels.
   Every row: the comparison, what was measured, the effect with its 95% interval, the number of people, and the source. Click a row for the design behind it.
   Values: dossiers/gbs.md section 11. Tanruprubart is known from conference reports only, and its trial had no immunoglobulin arm. */
(function () {
  'use strict';
  const G = window.GBSFIG; if (!G || G.defs['gbs-helps']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const R = [
    { p: 1, n: 'Plasma exchange', v: 'against supportive care only', m: 'one grade better at 4 weeks', e: 1.64, lo: 1.37, hi: 1.96, k: 623, u: 'risk ratio', c: '[@Chevret2017]', hl: 1, d: 'Six trials pooled in a Cochrane review, people unable to walk unaided, treated within 4 weeks. The one comparison that shows this illness can be treated at all. Relapses were more frequent (RR 2.89, 1.05 to 7.93).' },
    { p: 0, n: 'Immunoglobulin', v: 'against plasma exchange', m: 'grades better at 4 weeks', e: .02, lo: -.20, hi: .25, k: 536, u: 'grades', c: '[@Hughes2014]', hl: 1, d: 'Five trials, pooled. The interval excludes half a grade either way: as far as these trials can see, the two are the same. Immunoglobulin is easier to give and is finished more often, which is why he got it.' },
    { p: 0, n: 'Plasma exchange, then immunoglobulin', v: 'against plasma exchange alone', m: 'grades better at 4 weeks', e: .20, lo: -.14, hi: .54, k: 249, u: 'grades', c: '[@Hughes2014]', d: 'One large trial in the same review. The two treatments one after the other did no better than plasma exchange alone, at twice the price and twice the burden. The guideline advises against it.' },
    { p: 0, n: 'Steroids, by mouth or by vein', v: 'against control', m: 'grades better at 4 weeks', e: -.36, lo: -.88, hi: .16, k: 587, u: 'grades', c: '[@Hughes2016]', d: 'Six trials. No benefit from steroids given alone, with the point estimate on the wrong side.' },
    { p: 0, n: 'Steroids by mouth', v: 'against control', m: 'grades better at 4 weeks', e: -.82, lo: -1.47, hi: -.17, k: 120, u: 'grades', c: '[@Hughes2016]', bad: 1, d: 'Four small trials, 120 people, very low certainty. Slower recovery than control: the interval stays on the wrong side of nothing.' },
    { p: 1, n: 'Methylprednisolone with immunoglobulin', v: 'against immunoglobulin alone', m: 'one grade better at 4 weeks', e: 1.68, lo: .97, hi: 2.88, k: 225, u: 'odds ratio', c: '[@VanKoningsveld2004]', d: 'The one steroid question still open. The unadjusted result crosses 1; corrected for age and severity it does not (1.89, 1.07 to 3.35). Guidelines did not adopt it.' },
    { p: 1, n: 'Eculizumab, blocks complement at C5', v: 'added to immunoglobulin', m: 'time to run again', e: .9, lo: .45, hi: 1.97, k: 57, u: 'hazard ratio', c: '[@Kuwabara2024]', d: 'Phase 3 in Japan, 57 people. The primary endpoint was not met. A good idea on paper that did not show itself in this trial.' },
    { p: 1, n: 'Tanruprubart, blocks complement at C1q', v: 'against placebo, nothing else', m: 'disability at week 8', e: 2.4, lo: 1.29, hi: 4.50, k: 242, u: 'odds ratio', c: '[@Kroon2026]', nw: 1, d: 'Phase 3, positive on its endpoint, and reported at conferences only in the sources read here. Placebo, not immunoglobulin, was the comparison, so it does not tell you which is better. Decisions in Europe and the United States were expected in 2027 [@Annexon2026].' }
  ];
  const PAN = [{ t: 'Difference in grades of improvement', s: '0 = no difference, right is better', lo: -1.6, hi: .7, ref: 0, log: 0, tk: [-1.5, -1, -.5, 0, .5] },
    { t: 'Ratio, as each trial reported it: risk, odds or hazard', s: '1 = no difference, right is better', lo: .38, hi: 5.2, ref: 1, log: 1, tk: [.5, 1, 2, 4] }];

  const mn = v => String(v).replace('-', '\u2212');                                   /* a real minus sign */

  G.define('helps', {
    wide: [1456, 581], tall: [900, 902], steps: 5, breakAt: 1100,
    aria: 'A forest-style chart in two panels: differences in disability grades, and ratios, each with its 95% confidence interval.',
    build(x) {
      const st = x.st = { sel: null }, D = x.D = {}, svg = x.svg, tall = x.tall, LW = tall ? 430 : 620, px0 = LW + 24, px1 = x.W - (tall ? 234 : 262);
      const ORD = [0, 1, 5, 2, 3, 4, 6, 7], rh = tall ? 76 : 46;
      let y = 36; D.pan = []; [1, 0].forEach(pi => { const P = PAN[pi];
        const g = x.g(svg), list = R.filter(q => q.p === pi), y0 = y; G.text(g, 0, y0 - 16, P.t, { c: 'b', fill: C.navy }); G.text(g, px1 + (tall ? 190 : 0), y0 - 16, P.s, { c: 's', a: 'end' });
        const X = v => px0 + (px1 - px0) * ((P.log ? Math.log(clamp(v, P.lo, P.hi)) : clamp(v, P.lo, P.hi)) - (P.log ? Math.log(P.lo) : P.lo)) / ((P.log ? Math.log(P.hi) - Math.log(P.lo) : P.hi - P.lo));
        const h = list.length * rh, yb = y0 + 16 + h; S('path', { d: 'M' + r1(X(P.ref)) + ' ' + (y0 + 12) + 'V' + r1(yb), stroke: C.navy, 'stroke-width': 2 }, g);
        P.tk.forEach(v => { S('path', { d: 'M' + r1(X(v)) + ' ' + r1(yb) + 'v7', stroke: C.slate, 'stroke-width': 1.5 }, g); G.text(g, X(v), yb + 24, mn(v), { c: 's', a: 'middle' }); });
        S('path', { d: 'M' + px0 + ' ' + r1(yb) + 'H' + px1, stroke: C.slate, 'stroke-width': 2 }, g);
        list.forEach((q, i) => { q.y = y0 + 16 + i * rh + rh / 2; q.X = X; });
        y = yb + (tall ? 72 : 68); D.pan[pi] = { g, P, X, y0, h };
      });
      D.rows = ORD.map((k, i) => {
        const q = R[k], g = x.g(D.pan[q.p].g), col = q.bad ? C.crimsonD : q.hl ? C.navy : C.slate, yy = q.y;
        S('path', { d: 'M0 ' + r1(yy - rh / 2) + 'H' + px1, stroke: C.hair, 'stroke-width': 1.5 }, g);
        const ty = yy - 5 - (tall ? 12 : 0), nm = G.text(g, 0, ty, q.n, { c: 'b', fill: col, w: LW }); G.text(g, 0, ty + (nm.__n - 1) * 22 + (tall ? 22 : 20), q.v + ' · ' + q.m, { c: 's', w: LW });
        const a = q.X(q.lo), b = q.X(q.hi), m = q.X(q.e), cl = q.lo <= (q.p ? 1 : 0) && q.hi >= (q.p ? 1 : 0);
        S('path', { d: 'M' + r1(a) + ' ' + r1(yy) + 'H' + r1(b) + 'M' + r1(a) + ' ' + r1(yy - 7) + 'v14M' + r1(b) + ' ' + r1(yy - 7) + 'v14', stroke: cl ? C.g3 : col, 'stroke-width': 2.4 }, g);
        S('rect', { x: r1(m - 7), y: r1(yy - 7), width: 14, height: 14, fill: cl ? C.g3 : col, stroke: C.cream, 'stroke-width': 1.4 }, g);
        G.text(g, px1 + 14, yy - 5, (q.p ? '' : q.e > 0 ? '+' : '') + mn(q.e.toFixed(2)) + ' (' + mn(q.lo.toFixed(2)) + ' to ' + mn(q.hi.toFixed(2)) + ')', { c: 'b', fill: cl ? C.muted : col });
        G.text(g, px1 + 14, yy + 15, 'n = ' + q.k + (q.nw ? ', conference' : ''), { c: 's' });
        const hit = S('rect', { x: -6, y: r1(yy - rh / 2 + 2), width: x.W, height: rh - 4, fill: 'transparent', class: 'gb-hit' }, g); hit.addEventListener('click', () => x.live(() => x.pick(i)));
        return { q, g };
      });
      D.note = x.g(svg); G.text(D.note, 0, x.H - 14, 'Each panel has its own measure: the two are not compared with each other, and nothing here is pooled across panels.', { c: 's' });
      D.det = x.g(svg); D.detT = G.text(D.det, 0, x.H - 14, '', { c: '' }); D.detS = null;
      D.setDet = q => { while (D.detT.firstChild) D.detT.removeChild(D.detT.firstChild); const L = G.wrap(q.d.replace(/\s*\[@[^\]]+\]/g, ''), x.W, 20); D.detT.setAttribute('y', r1(x.H - 14 - (L.length - 1) * 26)); L.forEach((t, i) => S('tspan', { x: 0, dy: i ? 26 : 0, text: t }, D.detT)); };
      x.pick = k => { x.dirty = true; st.sel = k; const q = D.rows[k].q; D.rows.forEach((z, i) => { z.g.style.opacity = i === k ? 1 : .32; }); x.show(D.det, true); x.show(D.note, false); D.setDet(q); x.cap('<b>' + q.n + '</b> ' + q.v + ': ' + (q.p ? '' : q.e > 0 ? '+' : '') + mn(q.e.toFixed(2)) + ' (95% CI ' + mn(q.lo.toFixed(2)) + ' to ' + mn(q.hi.toFixed(2)) + '), ' + q.m + ', n = ' + q.k + G.cite(q.c) + '.'); };
      D.upto = n => { const to = [0, 1, 2, 5, 7, 7][n]; D.rows.forEach((z, i) => { x.show(z.g, ORD[i] <= to, n === 5 && i > 1 ? .32 : null); }); x.show(D.pan[0].g, to >= 1); };
    },
    run(x, n, how) { const D = x.D; x.show(D.det, false); x.show(D.note, n > 0); D.upto(n); x.st.sel = null;
      x.cap(['<b>One treatment has been shown to change the course.</b> With plasma exchange, 1.64 times as many people gained at least one disability grade in four weeks as with supportive care alone [@Chevret2017].',
        '<b>Immunoglobulin matches it.</b> Over five trials the difference is 0.02 grades, and the interval excludes half a grade either way [@Hughes2014]. Easier to give, finished more often: he got 0.4 g/kg a day for five days, 144 g in all.',
        '<b>Two are not better than one.</b> Plasma exchange followed by immunoglobulin did no better than plasma exchange alone: +0.20 of a grade (95% CI −0.14 to 0.54) in 249 people [@Hughes2014].',
        '<b>Steroids do not work here</b>, and by mouth they are worse than nothing [@Hughes2016]. The one open question is methylprednisolone added to immunoglobulin, where the unadjusted result still crosses 1 [@VanKoningsveld2004].',
        '<b>Complement, the new target.</b> Eculizumab (at C5) missed its endpoint in 57 people [@Kuwabara2024]. Tanruprubart (at C1q) met its endpoint in 242, but against placebo and in conference reports only [@Kroon2026 @Annexon2026]. <b>Click any row for the trial behind it.</b>',
        '<b>The decision in the first hours: immunoglobulin or plasma exchange, whichever can start today</b>, in someone who cannot walk unaided and is within two weeks of the first weakness [@vanDoorn2023].'][n]);
    }
  });
})();

/* The second sample ("repeat", "call again") is a hidden order: the lists do not show it before somebody asks for it. The engine of Dec 25 refuses to put a hidden order
   on the list (work/review/ENGINE_REQUESTS.md: cvst round 2 point 5, gbs round 2). Until that is fixed, the order is visible for the one moment of the click.
   Without effect once the engine does it itself; this file can go then. */
(function () {
  'use strict';
  if (window.GBSAGAIN) return; window.GBSAGAIN = true;
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-repeat]'), c = window.ConsultApp && ConsultApp.current && ConsultApp.current(), P = c && c.pack; if (!b || !P || P.id !== 'gbs' || !P.ORD) return;
    const r = (P.ORD[b.dataset.repeat] || {}).repeat, L = (r && typeof r === 'object' ? Object.values(r) : [r]).map(k => P.ORD[k]).filter(x => x && x.hidden);
    L.forEach(x => { x.hidden = false; }); setTimeout(() => L.forEach(x => { x.hidden = true; }), 0);
  }, true);
})();
