/* Figures made for the case "Fever, and the wrong words" (hsv). Built from work/hsv/fig/src/*.js by work/hsv/fig/build.sh: edit the sources, not this file.
   Every kind is <div data-anim="hsv-<name>" data-opts='{…}'></div> and follows the widget contract of docs/DESIGN.md section 8.
   Steps, options, captions and sources: work/hsv/FIGURES.md. Values of the patient: dossiers/hsv.facts.md. The patient's RIGHT is on the LEFT of every picture. */
(function () {
  'use strict';
  if (window.HSVFIG) return;
  const G = window.HSVFIG = { defs: {} };
  const NS = 'http://www.w3.org/2000/svg', FONT = 'Arial, Helvetica, sans-serif';
  const C = G.C = { crimson: '#B81D24', crimsonD: '#961720', navy: '#0F2B4C', blue: '#0072B2', sky: '#4BA1D4', slate: '#3B5B7C', lav: '#AE7EB8', g0: '#EDF0F3', g1: '#DCE2E8', g2: '#B9C3CE', g3: '#8A99A8', ink: '#1A1A1A', muted: '#525C68', hair: '#C8C2B4', cream: '#F5F2EB', band: '#ECE8DD', white: '#FFFFFF' };
  let seq = 0;
  const uid = G.uid = p => 'hs' + (++seq) + p + Math.random().toString(36).slice(2, 6);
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
    const t = S('text', { x: r1(x), y: r1(y), class: 'hs-t ' + (o.c || '').split(' ').filter(Boolean).map(c => 'hs-' + c).join(' '), 'text-anchor': o.a, style: (o.size ? 'font-size:' + o.size + 'px;' : '') + (o.fill ? 'fill:' + o.fill + ';' : '') + (o.style || '') }, p);
    if (L.length === 1) t.textContent = L[0]; else L.forEach((q, i) => S('tspan', { x: r1(x), dy: i ? lh : 0, text: q }, t));
    t.__n = L.length; return t;
  };
  G.lead = (p, x1, y1, x2, y2, c) => S('path', { d: 'M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x2) + ' ' + r1(y2), class: 'hs-lead', style: c ? 'stroke:' + c : null }, p);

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
.hs{display:block;position:relative;width:100%;font-family:Arial,Helvetica,sans-serif;color:var(--nv-ink,#1A1A1A);line-height:1.3;text-align:left;font-variant-numeric:tabular-nums}
.hs *{box-sizing:border-box}
.hs-box{position:relative}
.hs svg{display:block;width:100%;height:auto;overflow:visible}
.hs svg text.hs-t{font-family:Arial,Helvetica,sans-serif;font-size:20px;fill:var(--nv-ink,#1A1A1A)}
.hs svg text.hs-m{font-size:24px;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.hs svg text.hs-s{fill:var(--nv-muted,#525C68)}
.hs svg text.hs-b{font-weight:700}
.hs svg text.hs-x{fill:var(--nv-crimson-d,#961720)}
.hs svg text.hs-bl{fill:var(--nv-blue,#0072B2)}
.hs svg text.hs-big{font-family:Georgia,"Times New Roman",serif;font-weight:700;fill:var(--nv-navy,#0F2B4C)}
.hs svg text.hs-halo{paint-order:stroke;stroke:var(--nv-cream,#F5F2EB);stroke-width:7px;stroke-linejoin:round}
.hs-lead{fill:none;stroke:var(--nv-muted,#525C68);stroke-width:1.5;stroke-linecap:round}
.hs-f{transition:opacity .45s cubic-bezier(.22,1,.36,1)}
.hs-c{transition:fill .4s cubic-bezier(.4,0,.2,1),stroke .4s cubic-bezier(.4,0,.2,1),opacity .4s cubic-bezier(.22,1,.36,1)}
.hs-jump .hs-f,.hs-jump .hs-c,.hs-jump .hs-cell{transition:none !important}
.hs-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:1.4em;border-top:1.5px solid var(--nv-hair,#C8C2B4);margin-top:.4em;padding-top:.42em}
.hs-cap{margin:0;flex:1 1 auto;font-size:1.09em;line-height:1.3;min-height:2.6em;max-width:60em;color:var(--nv-ink,#1A1A1A);transition:opacity .18s ease}
.hs-cap.hs-swap{opacity:0}
.hs-cap b.x{color:var(--nv-crimson-d,#961720)}
.hs-ctl{display:flex;flex-wrap:wrap;gap:.35em 1.5em;align-items:center;padding:.4em 0 .1em}
.hs-seg{display:flex;flex-wrap:wrap;gap:.28em;align-items:center}
.hs-seg>span{font-size:.91em;color:var(--nv-muted,#525C68);margin-right:.35em}
.hs-btn{font:inherit;font-size:.91em;line-height:1.15;min-width:2em;padding:.4em .66em;margin:0;border:1.5px solid var(--nv-hair,#C8C2B4);border-radius:2px;background:#fff;color:var(--nv-navy,#0F2B4C);cursor:pointer}
.hs-ov .hs-btn{text-align:center;display:flex;align-items:center;justify-content:center}
.hs-btn:hover{border-color:var(--nv-navy,#0F2B4C)}
.hs-btn[aria-pressed="true"]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.hs-btn.go{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff;font-weight:700}
.hs-btn.ok{border-color:var(--nv-blue,#0072B2);color:var(--nv-blue,#0072B2);font-weight:700;background:#fff}
.hs-btn.no{color:var(--nv-g3,#8A99A8);text-decoration:line-through;background:transparent}
.hs-btn[disabled]{opacity:1;color:var(--nv-g3,#8A99A8);cursor:default;border-color:var(--nv-hair,#C8C2B4)}
.hs-btn.ok[disabled]{color:var(--nv-blue,#0072B2);border-color:var(--nv-blue,#0072B2)}
.hs-btn:focus-visible,.hs-rng input:focus-visible,.hs [tabindex]:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.hs-rng{display:flex;align-items:center;gap:.5em;font-size:.91em}
.hs-rng input{-webkit-appearance:none;appearance:none;width:11em;height:1.5em;background:transparent;margin:0;cursor:pointer}
.hs-rng input::-webkit-slider-runnable-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.hs-rng input::-moz-range-track{height:3px;background:var(--nv-g2,#B9C3CE)}
.hs-rng input::-webkit-slider-thumb{-webkit-appearance:none;width:.85em;height:1.3em;margin-top:-.6em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.hs-rng input::-moz-range-thumb{width:.85em;height:1.3em;background:var(--nv-navy,#0F2B4C);border:0;border-radius:2px}
.hs-off{opacity:0 !important;pointer-events:none}
.hs-hit{cursor:pointer}
@media (prefers-reduced-motion: reduce){.hs .hs-f,.hs .hs-c,.hs-cap{transition:none !important}}`;
  const css = () => { if (document.getElementById('hs-css')) return; H('style', { id: 'hs-css', text: CSS }, document.head); };

  /* ---- one mounted figure: drawing surface, clock, caption, steps
     def: { wide: [W, H], tall: [W, H], aria, steps (number or function(x)), build(x), run(x, n, how), caption: false }
     run(x, n, how) draws step n completely; how = 1 one step forward (may play), 0 = jump, back or first paint (goes to the end state at once) */
  const mount = el => {
    const kind = el.getAttribute('data-anim'), def = G.defs[kind]; if (!def || el.__api) return;
    let o = {}; const raw = el.getAttribute('data-opts'); if (raw) { try { o = JSON.parse(raw); } catch (e) { console.warn(kind + ': data-opts is not valid JSON (' + e.message + ')'); } }
    css();
    const cw = el.clientWidth, tall = o.layout ? o.layout === 'tall' : cw > 0 && cw < (def.breakAt || 1040), F = (tall && def.tall) || def.wide, W = F[0], Hh = o.h || F[1], slide = !!el.closest('.slide');
    const w = H('div', { class: 'hs hs-jump hs-' + kind.slice(4) }, el);
    const x = { el, o, w, W, H: Hh, tall: !!(tall && def.tall), slide, C, kind, n: -1, jobs: [], fast: true };
    x.box = H('div', { class: 'hs-box' }, w);
    x.svg = def.svg === false ? null : S('svg', { viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': o.aria || (typeof def.aria === 'function' ? def.aria(x) : def.aria) || 'Figure' }, x.box);
    x.defs = x.svg && S('defs', null, x.svg);
    const alive = () => el.isConnected && !x.dead;
    /* time: everything started in a step ends with it */
    x.clear = () => { x.jobs.forEach(j => j.stop()); x.jobs = []; };
    x.tween = (ms, fn, q) => { q = q || {}; const ez = q.ease || E.io; if (x.fast || still() || ms <= 0) { fn(1); if (q.done) q.done(); return { stop() {} }; } let id = 0, t0 = null, dead = false; const j = { stop() { dead = true; cancelAnimationFrame(id); } }; const f = ts => { if (dead || !alive()) return; if (t0 == null) { t0 = ts + (q.delay || 0); if (q.from0 !== false) fn(0); } const t = clamp((ts - t0) / ms, 0, 1); if (ts >= t0) fn(ez(t)); if (t < 1) id = requestAnimationFrame(f); else { dead = true; if (q.done) q.done(); } }; id = requestAnimationFrame(f); x.jobs.push(j); return j; };
    x.later = (ms, fn) => { if (x.fast || still() || ms <= 0) { fn(); return { stop() {} }; } const id = setTimeout(() => { if (alive()) fn(); }, ms), j = { stop() { clearTimeout(id); } }; x.jobs.push(j); return j; };
    x.loop = fn => { if (still()) { fn(0, 0); return { stop() {} }; } let id = 0, t0 = null, last = null, dead = false; const j = { stop() { dead = true; cancelAnimationFrame(id); } }; const f = ts => { if (dead || !alive()) return; if (t0 == null) t0 = last = ts; fn((ts - t0) / 1000, Math.min(.1, (ts - last) / 1000)); last = ts; id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); x.jobs.push(j); return j; };
    x.show = (e, on, op) => { (Array.isArray(e) ? e : [e]).forEach(q => { if (!q) return; q.style.opacity = on === false ? 0 : op == null ? '' : op; q.style.pointerEvents = on === false ? 'none' : ''; q.setAttribute('aria-hidden', on === false ? 'true' : 'false'); }); };
    x.g = (p, at) => S('g', Object.assign({ class: 'hs-f' }, at), p || x.svg);
    /* caption and step buttons */
    let cap = null, timer = 0; const btns = [];
    x.cap = h => { if (!cap) return; h = cite(h); if (cap.__h === h) return; cap.__h = h; clearTimeout(timer); if (x.fast || still()) { cap.classList.remove('hs-swap'); cap.innerHTML = h; return; } cap.classList.add('hs-swap'); timer = setTimeout(() => { if (cap) { cap.innerHTML = h; cap.classList.remove('hs-swap'); } }, 180); };
    const N = () => typeof def.steps === 'function' ? def.steps(x) : def.steps;
    x.seg = (parent, label, items, act, at) => { const g = H('div', Object.assign({ class: 'hs-seg', role: 'group', 'aria-label': label }, at), parent); if (label) H('span', { text: label }, g); const b = {}; items.forEach(q => { const k = q[0], e = H('button', { type: 'button', class: 'hs-btn', html: q[1], 'data-k': k }, g); e.addEventListener('click', ev => { act(k, e); if (ev.detail > 0) e.blur(); }); b[k] = e; }); g.btn = b; g.press = k => Object.keys(b).forEach(q => b[q].setAttribute('aria-pressed', String(q === String(k)))); return g; };
    x.live = fn => { x.fast = false; w.classList.remove('hs-jump'); fn(); };                 /* a change made by the mouse */
    def.build(x);
    if (o.caption !== false || (!slide && N() > 0 && o.stepButtons !== false)) {
      const foot = H('div', { class: 'hs-foot' }, w);
      if (o.caption !== false) cap = H('p', { class: 'hs-cap', 'aria-live': 'polite' }, foot);
      if (!slide && N() > 0 && o.stepButtons !== false) { const g = H('div', { class: 'hs-seg step-ctl', role: 'group', 'aria-label': 'Steps of this figure', style: 'flex:0 0 auto;max-width:14em;justify-content:flex-end' }, foot); for (let i = 0; i <= N(); i++) { const b = H('button', { type: 'button', class: 'hs-btn', text: String(i + 1), 'aria-label': 'Step ' + (i + 1) + ' of ' + (N() + 1) }, g); b.addEventListener('click', e => { api.setStep(i, true); if (e.detail > 0) b.blur(); }); btns.push(b); } }
    }
    const api = {
      get steps() { return N(); }, getStep: () => x.n,
      setStep(n, force) {
        n = Math.round(Number(n)); if (!isFinite(n)) n = 0; n = clamp(n, 0, N()); const how = x.n >= 0 && n === x.n + 1 ? 1 : 0; if (n === x.n && !(force === true && x.dirty)) return;
        x.clear(); x.dirty = false; x.fast = !how; x.w.classList.toggle('hs-jump', !how); x.n = n; def.run(x, n, how);
        btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
        if (!how) { w.getBoundingClientRect(); requestAnimationFrame(() => { x.fast = false; w.classList.remove('hs-jump'); }); }
      },
      destroy() { x.dead = true; x.clear(); clearTimeout(timer); if (def.destroy) def.destroy(x); w.remove(); delete el.__api; }
    };
    x.api = api; el.__api = api; api.setStep(o.step || 0);
  };
  G.define = (name, def) => { G.defs['hsv-' + name] = def; };
  (window.WIDGETS = window.WIDGETS || []).push(function mountAll(root) { (root || document).querySelectorAll('[data-anim^="hsv-"]').forEach(el => { if (!el.__api && G.defs[el.getAttribute('data-anim')]) { try { mount(el); } catch (e) { console.error(el.getAttribute('data-anim'), e); } } }); });
})();
/* ================================================================ shared by the figures of this case: buttons on the drawing, faces, eight objects, small marks */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.face) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1;
  /* a real button at design coordinates of the drawing */
  G.at = (x, px, py, w, h, label, fn, cls) => {
    if (!x.ov) { x.ov = H('div', { class: 'hs-ov', style: 'position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none' }, x.box); }
    const b = H('button', { type: 'button', class: 'hs-btn ' + (cls || ''), html: label, style: 'position:absolute;pointer-events:auto;padding:0 .3em;min-width:0;white-space:nowrap;left:' + r1(px / x.W * 1000) / 10 + '%;top:' + r1(py / x.H * 1000) / 10 + '%;width:' + r1(w / x.W * 1000) / 10 + '%;height:' + r1(h / x.H * 1000) / 10 + '%' }, x.ov);
    b.addEventListener('click', ev => { fn(b); if (ev.detail > 0) b.blur(); }); return b;
  };
  G.url = p => { const Q = window.CONSULT; return Q && Q.url ? Q.url(p) : '../../../site/cases/hsv/' + p; };
  G.vis = (b, on) => { b.style.visibility = on ? '' : 'hidden'; };
  G.tick = (p, x, y, s, c) => S('path', { d: 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(s * .36) + ' ' + r1(s * .4) + 'l' + r1(s * .64) + ' ' + r1(-s * .92), fill: 'none', stroke: c || C.blue, 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  G.cross = (p, x, y, s, c) => S('path', { d: 'M' + r1(x) + ' ' + r1(y - s * .5) + 'l' + s + ' ' + s + 'm0 ' + -s + 'l' + -s + ' ' + s, fill: 'none', stroke: c || C.g3, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, p);

  /* ---- two people. Linda is the patient of the portrait; the man of 78 is invented for comparison */
  const MAN = () => ({ sex: 'm', age: 78, skin: window.RigKit.PEOPLE.mg.skin, iris: 'grey', hair: window.RigKit.PEOPLE.mg.hair, browCol: '#C9C3BA', style: 'receding', wear: 'gown', face: { fw: 1, jw: 1.02, cw: 1, fl: 1.02, full: -.2, ang: .2, zy: .1, tem: -.3 }, eye: { type: 'hood', open: .9, gap: 1, size: 1.02 }, brow: { th: 1.2, y: 6, arch: .8 }, nose: { w: 1.1, l: 1.08, br: 1.1, wing: 1.08, tip: 1.15, hump: .4, open: .7 }, mouth: { w: 1, ul: .7, ll: .8, curve: 0 }, lines: { forehead: .9, crow: 1, nl: 1, under: .95, glab: .6, neck: .9 } });
  const REST = { yaw: 0, pitch: 0, roll: 0, eyes: { rH: 0, lH: 0, rV: 0, lV: 0, tor: 0 }, R: {}, L: {}, jaw: 0, puck: 0, mx: 0 };
  /* head and shoulders around 0,0; k = size (a head is about 2000 units high). who: linda | man | none */
  G.face = (parent, who, k, pose) => {
    const g = S('g', { transform: 'scale(' + k + ')' }, parent), R = window.RigKit;
    if (who !== 'none' && R && R.Head) { try { const h = R.Head(g, who === 'linda' ? R.PEOPLE.hsv : R.personOf({ person: MAN() }), { body: true, wear: who === 'linda' ? 'cardigan' : 'gown', glasses: false }); h.set(Object.assign({}, REST, pose || {})); g.__head = h; return g; } catch (e) { console.warn('hsv face', e); g.innerHTML = ''; } }
    S('path', { d: 'M-1250 2000C-1220 1420 -900 1180 -400 1060C-320 1035 -280 980 -280 880V600H280V880C280 980 320 1035 400 1060C900 1180 1220 1420 1250 2000Z', fill: C.g2, stroke: C.g3, 'stroke-width': 26 }, g);
    S('path', { d: 'M0 -900C390 -900 575 -640 562 -250C552 160 350 740 0 740C-350 740 -552 160 -562 -250C-575 -640 -390 -900 0 -900Z', fill: mix(C.g2, C.white, .18), stroke: C.g3, 'stroke-width': 26 }, g); return g;
  };
  /* a picture tile with square corners: pale ground, face cut at the edge */
  G.tile = (x, parent, px, py, w, h, node) => {
    const id = G.uid('c'), g = S('g', { transform: 'translate(' + px + ' ' + py + ')' }, parent), cp = S('clipPath', { id }, x.defs); S('rect', { x: 0, y: 0, width: w, height: h }, cp);
    S('rect', { x: 0, y: 0, width: w, height: h, fill: mix(C.g1, C.white, .25) }, g); const c = S('g', { 'clip-path': 'url(#' + id + ')' }, g); if (node) node(c); return { g, c };
  };

  /* ---- eight objects of the naming test, drawn in a box from -50 to 50 */
  const ink = { stroke: C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, thin = { fill: 'none', stroke: C.slate, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, pale = mix(C.g1, C.white, .35), mid = mix(C.g2, C.white, .25), dark = mix(C.slate, C.navy, .35);
  const P = (g, d, at) => S('path', Object.assign({ d }, ink, at), g);
  G.OBJ = {
    pen: g => { const q = S('g', { transform: 'rotate(45)' }, g); P(q, 'M-7 -48C-7 -52 7 -52 7 -48V28H-7Z', { fill: dark }); P(q, 'M-7 28H7L2 45H-2Z', { fill: mid }); P(q, 'M-1.4 45L0 52L1.4 45Z', { fill: C.navy }); P(q, 'M-8.5 -14H8.5V-6H-8.5Z', { fill: mid }); P(q, 'M7 -44H12.5V-18', { fill: 'none', 'stroke-width': 3.4, stroke: mid }); P(q, 'M7 -44H12.5V-18', thin); P(q, 'M-3.4 -40V-20', { fill: 'none', stroke: C.white, 'stroke-width': 2.2, opacity: .45 }); },
    key: g => { const q = S('g', { transform: 'rotate(-38)' }, g); P(q, 'M-9 -6H46V6H38V15H31V6H24V12H17V6H-9Z', { fill: mid }); P(q, 'M-28 -23A23 23 0 1 0 -28 23A23 23 0 1 0 -28 -23ZM-34 -8.5A8.5 8.5 0 1 1 -34 8.5A8.5 8.5 0 1 1 -34 -8.5Z', { fill: mid, 'fill-rule': 'evenodd' }); P(q, 'M-4 0H40', thin); P(q, 'M-44 -10C-42 -15 -37 -18.5 -31 -18.5', { fill: 'none', stroke: C.white, 'stroke-width': 3, opacity: .7 }); },
    watch: g => { P(g, 'M-14 -24L-11 -52H11L14 -24ZM-14 24L-11 52H11L14 24Z', { fill: dark }); P(g, 'M-7 -40H7M-7 40H7', { stroke: mix(C.slate, C.white, .35), 'stroke-width': 1.6, fill: 'none' }); S('circle', Object.assign({ cx: 0, cy: 0, r: 30, fill: mid }, ink), g); S('circle', { cx: 0, cy: 0, r: 23.5, fill: C.white, stroke: C.slate, 'stroke-width': 1.6 }, g); P(g, 'M30 -4H35V4H30Z', { fill: mid }); let t = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, u = Math.sin(a), v = -Math.cos(a); t += 'M' + r1(u * 20.5) + ' ' + r1(v * 20.5) + 'L' + r1(u * (i % 3 ? 18.4 : 16)) + ' ' + r1(v * (i % 3 ? 18.4 : 16)); } P(g, t, thin); P(g, 'M0 0L-8.4 -5.6M0 0L10.2 -12', { fill: 'none', stroke: C.navy, 'stroke-width': 2.8 }); S('circle', { cx: 0, cy: 0, r: 2.2, fill: C.navy }, g); },
    glasses: g => { P(g, 'M-47 -8C-50 -22 -46 -30 -34 -33M47 -8C50 -22 46 -30 34 -33', { fill: 'none', 'stroke-width': 4 }); P(g, 'M-46 -7C-45 -15 -11 -15 -8 -7C-6 8 -14 20 -27 20C-41 20 -47 8 -46 -7ZM46 -7C45 -15 11 -15 8 -7C6 8 14 20 27 20C41 20 47 8 46 -7Z', { fill: mix(C.sky, C.white, .82), 'stroke-width': 4 }); P(g, 'M-8 -6C-4 -11 4 -11 8 -6', { fill: 'none', 'stroke-width': 4 }); P(g, 'M-38 4L-28 -7M-32 8L-21 -5M16 4L26 -7', { fill: 'none', stroke: C.white, 'stroke-width': 3 }); },
    button: g => { S('circle', Object.assign({ cx: 0, cy: 0, r: 40, fill: mid }, ink), g); S('circle', { cx: 0, cy: 0, r: 29, fill: pale, stroke: C.slate, 'stroke-width': 1.6 }, g); [[-9, -9], [9, -9], [-9, 9], [9, 9]].forEach(q => S('circle', { cx: q[0], cy: q[1], r: 5.2, fill: dark, stroke: C.slate, 'stroke-width': 1.4 }, g)); P(g, 'M-9 -9L9 9M9 -9L-9 9', { fill: 'none', stroke: C.white, 'stroke-width': 3.4 }); P(g, 'M-9 -9L9 9M9 -9L-9 9', { fill: 'none', stroke: C.g3, 'stroke-width': 1 }); P(g, 'M-33 -12C-29 -24 -20 -32 -8 -35', { fill: 'none', stroke: C.white, 'stroke-width': 3, opacity: .7 }); },
    steth: g => { P(g, 'M-26 -46C-34 -22 -22 -4 -6 -2C10 -4 22 -22 14 -46', { fill: 'none', 'stroke-width': 7, stroke: dark }); P(g, 'M-6 -2V14C-6 40 30 44 32 16', { fill: 'none', 'stroke-width': 7, stroke: dark }); P(g, 'M-26 -46L-31 -50M14 -46L19 -50', { fill: 'none', 'stroke-width': 6, stroke: mid }); P(g, 'M-26 -46C-34 -22 -22 -4 -6 -2C10 -4 22 -22 14 -46', { fill: 'none', 'stroke-width': 1.4, stroke: mix(C.slate, C.white, .5) }); S('circle', Object.assign({ cx: 32, cy: 6, r: 14.5, fill: mid }, ink), g); S('circle', { cx: 32, cy: 6, r: 8.4, fill: C.white, stroke: C.slate, 'stroke-width': 1.6 }, g); },
    cup: g => { P(g, 'M22 -18C44 -24 48 14 18 18', { fill: 'none', 'stroke-width': 9, stroke: C.slate }); P(g, 'M22 -18C44 -24 48 14 18 18', { fill: 'none', 'stroke-width': 4.6, stroke: pale }); P(g, 'M-34 -30H26L20 34C19.6 38 -27.600 38 -28 34Z', { fill: pale }); S('ellipse', Object.assign({ cx: -4, cy: -30, rx: 30, ry: 7.6, fill: mix(C.slate, C.navy, .2) }, ink), g); P(g, 'M-27 -18L-22.500 26', { fill: 'none', stroke: C.white, 'stroke-width': 4, opacity: .8 }); P(g, 'M-14 -44C-18 -50 -10 -52 -13 -58M4 -44C0 -50 8 -52 5 -58', { fill: 'none', stroke: C.g3, 'stroke-width': 2 }); },
    phone: g => { S('rect', Object.assign({ x: -26, y: -48, width: 52, height: 96, rx: 7, fill: dark }, ink), g); S('rect', { x: -21, y: -37, width: 42, height: 70, fill: mix(C.sky, C.white, .72) }, g); P(g, 'M-7 -42.500H7', { stroke: C.g2, 'stroke-width': 2.4, fill: 'none' }); S('circle', { cx: 0, cy: 40.500, r: 3.4, fill: C.g2 }, g); P(g, 'M-11.500 -11C-14 -7 -8 5 2 11C9 15 13 12 13 8L7 2.500L3 5C-1.500 2.500 -5 -1.500 -6.500 -5.500L-3 -9L-7 -15C-9 -15 -10.500 -13.500 -11.500 -11Z', { fill: C.navy, stroke: 'none' }); P(g, 'M6 -16C11 -14 14 -10 15 -5M7 -23C15 -20 19 -14 20 -7', { fill: 'none', stroke: C.navy, 'stroke-width': 2.2 }); }
  };
  /* six tasks of the first hours, same box */
  G.TASK = {
    cult: g => { [[-24, 0], [22, 0]].forEach((q, i) => { const b = S('g', { transform: 'translate(' + q[0] + ' 0)' }, g); P(b, 'M-9 -46H9V-30C9 -22 18 -20 18 -8V44H-18V-8C-18 -20 -9 -22 -9 -30Z', { fill: pale }); P(b, 'M-17 6H17V43H-17Z', { fill: mix(C.crimson, C.white, i ? .3 : .38), stroke: 'none' }); P(b, 'M-9 -46H9V-30C9 -22 18 -20 18 -8V44H-18V-8C-18 -20 -9 -22 -9 -30Z', { fill: 'none' }); P(b, 'M-11 -52H11V-42H-11Z', { fill: i ? dark : mid }); P(b, 'M-12 12H12V30H-12Z', { fill: C.white, 'stroke-width': 1.4 }); P(b, 'M-8 18H8M-8 24H4', thin); }); },
    acv: g => { P(g, 'M-24 -46H24C30 -46 32 -42 32 -36V10C32 24 16 26 10 34H-10C-16 26 -32 24 -32 10V-36C-32 -42 -30 -46 -24 -46Z', { fill: pale }); P(g, 'M-31 -14C-18 -18 -6 -10 8 -14C18 -17 26 -14 31 -12V10C31 23 16 25 10 33H-10C-16 25 -31 23 -31 10Z', { fill: mix(C.blue, C.white, .42), stroke: 'none' }); P(g, 'M-24 -46H24C30 -46 32 -42 32 -36V10C32 24 16 26 10 34H-10C-16 26 -32 24 -32 10V-36C-32 -42 -30 -46 -24 -46Z', { fill: 'none' }); P(g, 'M-8 -40H8', { fill: 'none', 'stroke-width': 4 }); P(g, 'M-6 34H6V42H-6Z', { fill: mid }); P(g, 'M0 42V54', { fill: 'none', 'stroke-width': 3 }); P(g, 'M-20 -26H-8M-20 -4H-12M-20 10H-8', thin); },
    abx: g => { P(g, 'M-34 -30H-6V-18C-6 -12 0 -10 0 0V44H-40V0C-40 -10 -34 -12 -34 -18Z', { fill: pale }); P(g, 'M-39 14H-1V43H-39Z', { fill: mix(C.hair, C.white, .25), stroke: 'none' }); P(g, 'M-34 -30H-6V-18C-6 -12 0 -10 0 0V44H-40V0C-40 -10 -34 -12 -34 -18Z', { fill: 'none' }); P(g, 'M-37 -40H-3V-28H-37Z', { fill: dark }); P(g, 'M-34 18H-6V34H-34Z', { fill: C.white, 'stroke-width': 1.4 }); const q = S('g', { transform: 'translate(28 4)' }, g); P(q, 'M-9 -30H9V24H-9Z', { fill: C.white }); P(q, 'M-8 -4H8V23H-8Z', { fill: mix(C.hair, C.white, .25), stroke: 'none' }); P(q, 'M-9 -30H9V24H-9Z', { fill: 'none' }); P(q, 'M0 -4V-46M-8 -46H8M-13 -30H13M-3 24V32H3V24M0 32V50', { fill: 'none' }); P(q, 'M9 -20H4M9 -12H4M9 6H4M9 14H4', thin); },
    ct: g => { P(g, 'M-44 -34H44V42H-44Z', { fill: pale }); S('circle', Object.assign({ cx: 0, cy: 0, r: 30, fill: mid }, ink), g); S('circle', Object.assign({ cx: 0, cy: 0, r: 21, fill: dark }, ink), g); P(g, 'M-15 10H15V18H-15Z', { fill: C.white }); P(g, 'M-10 18V46M10 18V46', { fill: 'none', 'stroke-width': 3 }); S('ellipse', { cx: 0, cy: 4, rx: 8, ry: 7, fill: mix(C.hair, C.white, .4), stroke: C.slate, 'stroke-width': 1.6 }, g); P(g, 'M28 -28H38M28 -22H34', thin); },
    lp: g => { const q = S('g', { transform: 'translate(-16 0) rotate(38)' }, g); P(q, 'M-1.600 -6H1.600V48L-1.600 52Z', { fill: C.white, 'stroke-width': 1.6 }); P(q, 'M-7 -20H7V-6H-7Z', { fill: mix(C.sky, C.white, .4) }); P(q, 'M-10 -30H10V-20H-10Z', { fill: mid }); P(q, 'M0 -30V-44', { fill: 'none', 'stroke-width': 5 }); const t = S('g', { transform: 'translate(24 6)' }, g); P(t, 'M-11 -34V30C-11 45 11 45 11 30V-34Z', { fill: C.white }); P(t, 'M-10 -6V30C-10 43 10 43 10 30V-6Z', { fill: mix(C.sky, C.white, .55), stroke: 'none' }); P(t, 'M-11 -34V30C-11 45 11 45 11 30V-34Z', { fill: 'none' }); P(t, 'M-14 -46H14V-34H-14Z', { fill: dark }); P(t, 'M0 -24C-5 -18 -5 -14 0 -13C5 -14 5 -18 0 -24Z', { fill: mix(C.sky, C.white, .3), 'stroke-width': 1.4 }); },
    mri: g => { P(g, 'M-46 44V-8C-46 -34 -26 -46 0 -46C26 -46 46 -34 46 -8V44Z', { fill: pale }); S('circle', Object.assign({ cx: 0, cy: 0, r: 25, fill: dark }, ink), g); S('circle', { cx: 0, cy: 0, r: 17, fill: mix(C.navy, C.ink, .3), stroke: mix(C.slate, C.white, .3), 'stroke-width': 1.6 }, g); P(g, 'M-14 9H14V16H-14Z', { fill: C.white }); P(g, 'M-20 16H20L26 44H-26Z', { fill: mid }); P(g, 'M-36 -14C-34 -26 -24 -35 -10 -37', { fill: 'none', stroke: C.white, 'stroke-width': 3, opacity: .8 }); }
  };
  G.obj = (parent, name, x, y, k) => { const g = S('g', { transform: 'translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (k || 1) + ')' }, parent); (G.OBJ[name] || G.TASK[name])(g); return g; };
})();
/* ================================================================ hsv-words
   Six moments from two bedsides, both charted as delirious. The room decides for each: did the words fail, or the attention? Then they are sorted, then the faces appear: all three wrong words are hers.
   Her sentences: dossiers/hsv.facts.md sections 6 and 7 and flowsheet fs-floor. The man of 78 is invented for comparison. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-words']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp;
  const CLIPS = [
    { k: 'w', q: 'How bad is the headache, 0 to 10?', a: '“Seven o’clock.”', t: 'the number comes out as a time' },
    { k: 'a', q: 'Say the months backward.', a: '“December… November… is it raining?”', t: 'starts well, then drifts away' },
    { k: 'w', q: 'What is this? (a watch)', a: '“The time-ring.”', t: 'a new word, made from real ones' },
    { k: 'a', q: 'Where are we?', a: '“On the… sorry. What did you ask me?”', t: 'the question is already lost' },
    { k: 'w', q: 'What do you need?', a: '“The moon for the bed.”', t: 'she means the call light' },
    { k: 'a', q: 'The nurse’s note', a: 'Hard to wake at eleven. Pulls at his drip at four.', t: 'different from hour to hour' }
  ], CW = 490, X = i => (i % 3) * CW, Y = i => i < 3 ? 40 : 278, HOME = [0, 3, 1, 4, 2, 5];
  G.define('words', {
    wide: [1456, 476], steps: 2,
    aria: 'Six short moments from two bedsides in speech bubbles, to be sorted by what failed: the words or the attention.',
    build(x) {
      const D = x.D = { c: [] }, svg = x.svg; x.pick = CLIPS.map(() => null);
      D.h = [['The words fail', 24, 'Linda Cheng, 59, every time', 208], ['The attention fails', 262, 'a man of 78, two days after a hip operation', 264]].map(q => { const g = x.g(svg); G.text(g, 0, q[1], q[0], { c: 'm' }); const s = G.text(x.g(g), q[3], q[1], q[2], { c: 's', size: 22 }); return { g, s: s.parentNode }; });
      const face = {}; ['linda', 'man', 'none'].forEach(k => { const id = G.uid('f'), g = S('g', { id }, x.defs); G.face(g, k, .055); face[k] = '#' + id; });
      CLIPS.forEach((c, i) => {
        const g = S('g', null, svg), tl = G.tile(x, g, 0, 14, 118, 142, q => { S('use', { href: face.none, x: 59, y: 76 }, q); }), who = x.g(tl.c); S('rect', { x: 0, y: 0, width: 118, height: 142, fill: mix(C.g1, C.white, .25) }, who); S('use', { href: face[c.k === 'w' ? 'linda' : 'man'], x: 59, y: 76 }, who);
        G.text(g, 142, 22, c.q, { c: 's' });
        S('path', { d: 'M150 36H452C462 36 466 40 466 50V130C466 140 462 144 452 144H150C140 144 136 140 136 130V112C132 110 126 106 121 98C128 99 133 97 136 94V50C136 40 140 36 150 36Z', fill: C.white, stroke: C.slate, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
        const L = G.wrap(c.a, 296, 27, true), t = G.text(g, 154, 90 + 9 - (L.length - 1) * 16, L.join('\n'), { c: 'm', size: 27, lh: 32 }); void t;
        const tell = x.g(g), mk = S('g', null, tell), tt = G.text(tell, 142, 178, c.t, {});
        const b = [['w', 'the words', 0, 124], ['a', 'the attention', 134, 152]].map(q => { const e = G.at(x, 0, 0, q[3], 36, q[1], () => { x.pick[i] = x.pick[i] === q[0] ? null : q[0]; paint(); }); e.__k = q[0]; e.__dx = 142 + q[2]; return e; });
        const paint = () => b.forEach(e => e.setAttribute('aria-pressed', String(x.pick[i] === e.__k)));
        D.c.push({ g, who, tell, mk, tt, b, paint, i, c });
      });
      D.place = k => D.c.forEach(q => { const h = HOME[q.i], a = [X(q.i), Y(q.i)], b = [X(h), Y(h)], px = lerp(a[0], b[0], k), py = lerp(a[1], b[1], k); q.g.setAttribute('transform', 'translate(' + r1(px) + ' ' + r1(py) + ')'); if (k === 0) q.b.forEach(e => { e.style.left = r1((a[0] + e.__dx) / x.W * 1000) / 10 + '%'; e.style.top = r1((a[1] + 154) / x.H * 1000) / 10 + '%'; }); });
    },
    run(x, n, how) {
      const D = x.D; D.c.forEach(q => {
        q.paint(); q.b.forEach(e => G.vis(e, n === 0)); x.show(q.tell, n > 0); x.show(q.who, n > 1); q.mk.innerHTML = '';
        if (n > 0 && x.pick[q.i]) { (x.pick[q.i] === q.c.k ? G.tick : G.cross)(q.mk, 142, 171, 17); } q.tt.setAttribute('x', n > 0 && x.pick[q.i] ? 172 : 142);
      });
      D.h.forEach(q => { x.show(q.g, n > 0); x.show(q.s, n > 1); });
      if (how && n === 1) x.tween(1000, k => D.place(k)); else D.place(n ? 1 : 0);
      const right = x.pick.filter((p, i) => p === CLIPS[i].k).length, said = x.pick.filter(Boolean).length;
      x.cap(['<b>Two patients on this floor are charted as delirious.</b> Here are six moments from their bedsides. In each one, what failed: the words, or the attention?',
        (said === 6 ? '<b>' + right + ' of 6.</b> ' : '') + 'In the first row the answer fits the question and only the words are wrong. In the second the thread is lost, and he changes from hour to hour. <b>How many patients are in each row?</b>',
        '<b>One patient in each row.</b> The same word stands in both charts, and two different things have failed. Which word would be the right one for each?'][n]);
    }
  });
})();

/* ================================================================ hsv-months
   Everybody says the months backward. Then her run (all twelve, 52 seconds) and the run of the man of 78, who never gets past October.
   Reaching September: sensitivity 0.90, specificity 0.89 in older patients in the emergency department (Hasemann 2019). The seconds of the single months are drawn; only the total of 52 is recorded. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-months']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const HER = [1.5, 5, 9, 13.5, 18, 22.5, 27, 31.5, 36.5, 41.5, 46.5, 52].map((t, i) => [t, 11 - i, '“' + LONG[11 - i] + '”']);
  const HIS = [[2, 11, '“December”'], [4.5, 10, '“November”'], [9, -1, '“Is it raining?”'], [15, 11, '“December”'], [17.5, 10, '“November”'], [21, 9, '“October”'], [27, -1, '“There was a man here.”'], [34, -1, '“What did you ask me?”']];
  const CX = [238, 728, 1218], CY = 217, R1 = 196, R0 = 134;
  const wedge = (cx, i, a, b) => { const g = .022, s = i * Math.PI / 6 + g, e = (i + 1) * Math.PI / 6 - g, q = (r, t) => r1(cx + r * Math.sin(t)) + ' ' + r1(CY - r * Math.cos(t)); return 'M' + q(a, s) + 'A' + a + ' ' + a + ' 0 0 1 ' + q(a, e) + 'L' + q(b, e) + 'A' + b + ' ' + b + ' 0 0 0 ' + q(b, s) + 'Z'; };
  G.define('months', {
    wide: [1456, 504], steps: 3,
    aria: 'Three rings of the twelve months, run backward: yours, hers and that of a man with delirium.',
    build(x) {
      const D = x.D = {}, svg = x.svg; x.fastRun = true;
      D.r = ['You and a neighbor', 'Linda, 59', 'The man of 78'].map((name, k) => {
        const g = x.g(svg), cx = CX[k], seg = M.map((m, i) => { const p = S('path', { d: wedge(cx, i, R1, R0), fill: mix(C.g1, C.white, .2), stroke: C.g3, 'stroke-width': 1.5, 'stroke-linejoin': 'round', class: 'hs-c' }, g), a = (i + .5) * Math.PI / 6, r = (R1 + R0) / 2, t = G.text(g, cx + r * Math.sin(a), CY - r * Math.cos(a) + 7, m, { a: 'middle', c: 's' }); t.classList.add('hs-c'); return { p, t }; });
        const Q = t => [cx + (R1 + 13) * Math.sin(t), CY - (R1 + 13) * Math.cos(t)], bow = (p, e) => { const a = Q(2 * Math.PI - .02), b = Q(e), c = Q(e + .05); S('path', { d: 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'A' + (R1 + 13) + ' ' + (R1 + 13) + ' 0 0 0 ' + r1(c[0]) + ' ' + r1(c[1]), fill: 'none', stroke: C.navy, 'stroke-width': 4 }, p); S('path', { d: G.head(b[0], b[1], Math.atan2(-Math.sin(e), -Math.cos(e)), 17, 8.5), fill: C.navy }, p); }, go = x.g(g); bow(go, 2 * Math.PI - .44);
        const num = G.text(g, cx, CY + 16, '0', { a: 'middle', c: 'big', size: 62 }), un = G.text(g, cx, CY + 46, 'seconds', { a: 'middle', c: 's' }), say = G.text(g, cx, CY - 52, '', { a: 'middle', size: 22 });
        G.text(g, cx, 452, name, { a: 'middle', c: 'm' }); const res = G.text(g, cx, 481, '', { a: 'middle', c: 's' });
        /* the stretch from December to September */
        const arc = x.g(g); bow(arc, 8 * Math.PI / 6);
        return { g, seg, num, un, say, res, arc, go };
      });
      D.set = (k, i, on, lost) => { const s = D.r[k].seg[i]; s.p.style.fill = on ? (k === 2 ? C.slate : C.blue) : lost ? 'transparent' : ''; s.p.style.stroke = on ? (k === 2 ? C.navy : mix(C.blue, C.navy, .5)) : ''; s.t.style.fill = on ? C.white : ''; };
      D.clear = k => { for (let i = 0; i < 12; i++) D.set(k, i, false); D.r[k].num.textContent = '0'; D.r[k].say.textContent = ''; };
      D.end = (k, L, T, res) => { D.clear(k); const got = {}; L.forEach(q => { if (q[1] >= 0) got[q[1]] = 1; }); Object.keys(got).forEach(i => D.set(k, +i, true)); D.r[k].num.textContent = String(T); D.r[k].say.textContent = ''; D.r[k].res.textContent = res; };
      D.play = (k, L, T, res) => { D.clear(k); D.r[k].res.textContent = ''; let j = 0, t = 0, over = false; x.loop((a, dt) => { if (over) return; t = Math.min(T, t + dt * (x.fastRun ? 4 : 1)); while (j < L.length && L[j][0] <= t) { const q = L[j++]; if (k === 2 && q[1] === 11 && j > 1) for (let i = 0; i < 12; i++) D.set(k, i, false); if (q[1] >= 0) D.set(k, q[1], true); D.r[k].say.textContent = q[2]; } D.r[k].num.textContent = String(Math.floor(t)); if (t >= T) { over = true; D.end(k, L, T, res); if (k === 2) D.r[k].say.textContent = ''; } }); };
      D.b = G.at(x, CX[0] - 84, 464, 168, 38, 'Start', () => { x.live(() => { if (x.on) { x.on = false; D.stop(); } else { x.on = true; x.clear(); D.clear(0); D.r[0].res.textContent = ''; D.b.textContent = 'Stop at January'; const t0 = performance.now(); x.loop(() => { if (x.on) { x.you = Math.floor((performance.now() - t0) / 1000); D.r[0].num.textContent = String(x.you); } }); } }); }, 'go');
      D.stop = () => { x.clear(); D.b.textContent = 'Again'; for (let i = 0; i < 12; i++) D.set(0, i, true); };
      const ct = G.H('div', { class: 'hs-ctl', style: 'min-height:2.2em;justify-content:flex-end' }, x.w); x.sp = x.seg(ct, 'Speed', [['1', 'four times faster'], ['0', 'as it was']], k => { x.fastRun = k === '1'; x.sp.press(k); if (x.n === 1 || x.n === 2) { x.n -= 1; x.api.setStep(x.n + 1); } }); x.sp.press('1');
    },
    run(x, n, how) {
      const D = x.D; if (n !== 0 && x.on) { x.on = false; D.stop(); } if (n === 0 && !x.you) D.clear(0);
      const H1 = [HER, 52, 'all twelve, in order'], H2 = [HIS, 34, 'three starts, never past October'];
      x.show(D.r[1].g, true, n >= 1 ? null : .4); x.show(D.r[2].g, true, n >= 2 ? null : .4); x.show(D.r[0].g, true, n === 0 || x.you ? null : .4); G.vis(D.b, n === 0); if (n > 0) D.r[0].res.textContent = x.you ? 'timed by the room' : '';
      if (n < 1) { D.clear(1); D.r[1].res.textContent = ''; } else if (n === 1 && how) D.play(1, ...H1); else D.end(1, ...H1);
      if (n < 2) { D.clear(2); D.r[2].res.textContent = ''; } else if (n === 2 && how) D.play(2, ...H2); else D.end(2, ...H2);
      D.r.forEach(q => { x.show(q.arc, n === 3); x.show(q.go, n < 3); }); x.sp.style.visibility = n === 1 || n === 2 ? '' : 'hidden';
      x.cap(['<b>In pairs, half a minute.</b> One of you says the months of the year backward, aloud, from December. The other counts the seconds. It takes attention: you have to hold on to where you are.',
        '<b>Linda, at 14:35.</b> All twelve in the right order, in 52 seconds. Slow, and she never loses the thread.',
        'The man of 78 knows the months as well as you do. He cannot hold on to the task: he starts three times and gets no farther than October.',
        '<b>How far is far enough?</b> To September. In older people in an emergency department this told those with delirium from those without, with a sensitivity of 0.90 and a specificity of 0.89 [@Hasemann2019].'][n]);
    }
  });
})();

/* ================================================================ hsv-rings (still): the same test on Day 0 and on Day 35, small, for the question of week 5. Facts sections 7 and 11. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-rings']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1, M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  G.define('rings', {
    wide: [706, 408], steps: 0, aria: 'Two rings of the twelve months, said backward: all twelve on the first day, three of them five weeks later.',
    build(x) {
      [[172, 'Day 0', 'all twelve', 12, C.blue], [534, 'Day 35', 'stops at October', 3, C.crimson]].forEach(q => {
        const cx = q[0], CY = 166, a = 160, b = 106; M.forEach((m, i) => { const g = .024, s = i * Math.PI / 6 + g, e = (i + 1) * Math.PI / 6 - g, z = (r, t) => r1(cx + r * Math.sin(t)) + ' ' + r1(CY - r * Math.cos(t)), on = 11 - i < q[3], t = (i + .5) * Math.PI / 6; S('path', { d: 'M' + z(a, s) + 'A' + a + ' ' + a + ' 0 0 1 ' + z(a, e) + 'L' + z(b, e) + 'A' + b + ' ' + b + ' 0 0 0 ' + z(b, s) + 'Z', fill: on ? q[4] : mix(C.g1, C.white, .2), stroke: on ? mix(q[4], C.navy, .5) : C.g3, 'stroke-width': 1.5 }, x.svg); G.text(x.svg, cx + 133 * Math.sin(t), CY - 133 * Math.cos(t) + 7, m, { a: 'middle', c: 's', fill: on ? C.white : null }); });
        G.text(x.svg, cx, CY + 14, String(q[3]), { a: 'middle', c: 'big', size: 56 }); G.text(x.svg, cx, 366, q[1], { a: 'middle', c: 'm' }); G.text(x.svg, cx, 396, q[2], { a: 'middle', c: 's' });
      });
    }, run() {}
  });
})();

/* ================================================================ hsv-objects
   The naming test, drawn: eight objects, her words, what kind of mistake each is, and the same score in Cantonese (table "naming" in case.js; facts section 7). */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-objects']) return;
  const S = G.S, C = G.C, mix = G.mix;
  const O = [['pen', 'pen', '“Pen”', 1, 'right'], ['key', 'key', '“Key”', 1, 'right'], ['watch', 'watch', '“The time-ring”', 0, 'describes it'], ['glasses', 'glasses', '“The seeing tabbles”', 0, 'invents a word'], ['button', 'button', '“Budden”', 0, 'wrong sounds'], ['steth', 'stethoscope', '“The doctor’s necklace”', 0, 'a related word'], ['cup', 'cup', '“The school thing”', 0, 'her word for the kettle, again'], ['phone', 'phone', '“The ringer”', 0, 'a related word']];
  G.define('objects', {
    wide: [1456, 452], steps: 3,
    aria: 'Eight everyday objects as in the naming test, with the words the patient used for them.',
    build(x) {
      const D = x.D = {}, svg = x.svg, X = i => 91 + 182 * i;
      D.o = O.map((q, i) => { const g = x.g(svg), m = S('g', null, g); G.obj(m, q[0], 0, 0, 1); const n = x.g(svg), nt = G.text(n, 0, 0, q[1], { a: 'middle', c: 's' }); const w = x.g(svg); G.text(w, X(i), 226, q[2], { a: 'middle', c: q[3] ? 'b' : 'b', size: 25, lh: 30, w: 172, fill: q[3] ? C.navy : C.crimsonD }); const k = x.g(svg); if (q[3]) G.tick(k, X(i) - 10, 296, 20); else G.text(k, X(i), 302, q[4], { a: 'middle', c: 's', w: 168 }); return { g, m, n, nt, w, k }; });
      D.at = t => D.o.forEach((q, i) => { const gx = 182 + 364 * (i % 4), gy = 100 + 230 * Math.floor(i / 4), px = G.lerp(gx, X(i), t), py = G.lerp(gy, 82, t), k = G.lerp(1.6, 1.32, t); q.m.setAttribute('transform', 'translate(' + G.r1(px) + ' ' + G.r1(py) + ') scale(' + Math.round(k * 100) / 100 + ')'); q.nt.setAttribute('x', G.r1(px)); q.nt.setAttribute('y', G.r1(G.lerp(gy + 108, 186, t))); });
      D.r = x.g(svg); S('path', { d: 'M0 352H1456', stroke: C.navy, 'stroke-width': 3 }, D.r); G.text(D.r, 0, 418, '2 of 8', { c: 'big', size: 52 }); G.text(D.r, 178, 398, 'in English', { c: 'm' }); G.text(D.r, 178, 426, 'fluent, wrong words, and she does not notice', { c: 's' });
      D.c = x.g(svg); G.text(D.c, 728, 418, '2 of 8', { c: 'big', size: 52 }); G.text(D.c, 906, 398, 'in Cantonese', { c: 'm' }); G.text(D.c, 906, 426, 'with an interpreter; invented words here too', { c: 's' }); void mix;
    },
    run(x, n, how) {
      const D = x.D; if (how && n === 1) x.tween(700, t => D.at(t)); else D.at(n ? 1 : 0); D.o.forEach((q, i) => { x.show(q.n, true, n ? .75 : null); x.show(q.w, n >= 1); x.show(q.k, n >= 2); x.show(q.g, true, n >= 1 && O[i][3] ? .55 : null); if (how && n === 1) { x.show(q.w, false); x.later(900 + i * 420, () => x.show(q.w, true)); } });
      x.show(D.r, n >= 1); if (how && n === 1) { x.show(D.r, false); x.later(900 + 8 * 420, () => x.show(D.r, true)); } x.show(D.c, n >= 3);
      x.cap(['<b>Eight things from your pockets and the bedside table.</b> Name each one in your head before you see what she called it.',
        'These are her words. Watch her face while she says them: she is content with every one. Two of eight are right.',
        'The mistakes are not random. She knows what each thing is for, and the word that comes is a neighbor, a description or an invention. <b>This is aphasia</b>, the loss of language.',
        'Could it be her English? The same test in Cantonese, with a professional interpreter: the same score and the same kind of mistakes. <b>The trouble is in the language system, on the left side of the brain.</b>'][n]);
    }
  });
})();
/* ================================================================ hsv-csf
   The spinal fluid as an instrument: four tubes, one microliter of it under the lens with the true number of cells, the sugar beside the blood sugar, the protein, and the family it reads as.
   Three typical fluids, then her tube (dossiers/hsv.facts.md section 9): 118 white cells, 90% lymphocytes, red cells 240 then 226, sugar 61 against 108, protein 96.
   The typical fluids are teaching examples. Low ratio or high lactate points to bacteria, a fungus or tumor in the meninges: Deisenhammer 2006. 6 of 23 with fewer than 5 cells: Saraya 2016. 1 white per 1,000 red cells: Kannarkat 2022. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-csf']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const SET = [
    { c: 2, l: 100, r: .62, p: 30, b: 0, k: 1 }, { c: 2400, l: 8, r: .22, p: 240, b: 0, k: 1 }, { c: 280, l: 80, r: .28, p: 180, b: 0, k: 1 }, { c: 210, l: 85, r: .62, p: 55, b: 0, k: 1 },
    { c: 118, l: 90, r: .565, p: 96, b: 240, k: 0 }, { c: 118, l: 90, r: .565, p: 96, b: 240, k: 0 }, { c: 3, l: 100, r: .6, p: 52, b: 0, k: 1 }
  ];
  const FAM = [['n', 'Normal', 0], ['b', 'Bacteria', 210], ['t', 'Tuberculosis or a fungus', 430], ['v', 'A virus, or the immune system', 850]];
  const fam = q => q.c < 5 && q.r > .5 ? 'n' : q.r <= .5 ? (q.l < 50 ? 'b' : 't') : q.l < 50 ? 'b' : 'v';
  const LX = 568, LY = 224, R = 190, BLOOD = 108, N = 5000;
  const dots = (P, i0, i1, r, out) => { let d = ''; for (let i = i0; i < i1; i++) { const q = P[i % N]; if (q) d += 'M' + q[0] + ' ' + q[1] + 'm' + -r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0'; } void out; return d; };
  G.define('csf', {
    wide: [1456, 500], steps: 6,
    aria: 'Four tubes of spinal fluid, one microliter of it under a lens with its cells, the sugar beside the blood sugar, the protein, and four families the pattern can belong to.',
    build(x) {
      const D = x.D = {}, svg = x.svg; x.q = Object.assign({}, SET[0]);
      /* positions of cells in the drop: an even scatter over the disc */
      const rnd = G.rng(5), one = () => { const r = (R - 9) * Math.sqrt(rnd()), t = 2 * Math.PI * rnd(); return [LX + r * Math.cos(t), LY + r * Math.sin(t)]; }; D.P = []; for (let i = 0; i < N; i++) { let b = one(); if (i < 620) { let m = -1; for (let k = 0; k < 9; k++) { const c = k ? one() : b; let d = 1e9; for (let j = 0; j < i; j++) { const q = D.P[j], z = (q[0] - c[0]) * (q[0] - c[0]) + (q[1] - c[1]) * (q[1] - c[1]); if (z < d) d = z; } if (d > m) { m = d; b = c; } } } D.P.push([r1(b[0]), r1(b[1])]); }
      /* ---- the rack */
      G.text(svg, 0, 24, 'Four tubes', { c: 'm' }); D.look = G.text(svg, 0, 52, '', { c: 's' });
      const rack = S('g', null, svg); S('path', { d: 'M4 196H296V214H4ZM4 374H296V398H4ZM10 214V374M290 214V374', fill: mix(C.band, C.hair, .4), stroke: mix(C.hair, C.slate, .45), 'stroke-width': 2, 'stroke-linejoin': 'round' }, rack);
      D.t = [0, 1, 2, 3].map(i => {
        const cx = 46 + i * 69, g = S('g', { transform: 'translate(' + cx + ' 0)' }, svg), id = G.uid('t'), cp = S('clipPath', { id }, x.defs); S('path', { d: 'M-21 96V346C-21 374 21 374 21 346V96Z' }, cp);
        S('path', { d: 'M-22 90V346C-22 376 22 376 22 346V90Z', fill: C.white, 'fill-opacity': .65 }, g); const c = S('g', { 'clip-path': 'url(#' + id + ')' }, g), f = S('rect', { x: -22, y: 150, width: 44, height: 230 }, c), h = S('rect', { x: -22, y: 150, width: 44, height: 230 }, c), b = S('rect', { x: -22, y: 150, width: 44, height: 230, fill: C.crimson }, c), m = S('ellipse', { cx: 0, cy: 150, rx: 21, ry: 5, fill: C.white, 'fill-opacity': .7, stroke: mix(C.sky, C.slate, .4), 'stroke-width': 1.4 }, c);
        S('path', { d: 'M-13 112V338', stroke: C.white, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .75 }, g); S('path', { d: 'M-22 90V346C-22 376 22 376 22 346V90', fill: 'none', stroke: C.slate, 'stroke-width': 2.4 }, g); S('path', { d: 'M-26 66H26V90H-26Z', fill: mix(C.slate, C.navy, .3), stroke: C.navy, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); S('path', { d: 'M-16 72V84M-6 72V84M4 72V84M14 72V84', stroke: mix(C.slate, C.white, .45), 'stroke-width': 1.5 }, g);
        S('path', { d: 'M-24 196H24V214H-24Z', fill: mix(C.band, C.hair, .4), stroke: 'none' }, g); S('path', { d: 'M-24 196H24M-24 214H24', stroke: mix(C.hair, C.slate, .45), 'stroke-width': 2 }, g); void m;
        G.text(g, 0, 393, String(i + 1), { a: 'middle', c: 'b', size: 20, fill: C.navy }); return { f, h, b };
      });
      D.rb = [0, 3].map(i => G.text(svg, 46 + i * 69, 424, '', { a: 'middle', c: 'b' })); D.rl = G.text(svg, 0, 450, '', { c: 's' });
      /* ---- one microliter */
      S('path', { d: 'M' + (253 + 23) + ' 300L' + (LX - 130) + ' ' + (LY - 139) + 'M' + (253 + 23) + ' 330L' + (LX - 116) + ' ' + (LY + 151), class: 'hs-lead' }, svg);
      G.text(svg, 352, 24, 'In one microliter', { c: 'm' });
      S('circle', { cx: LX, cy: LY, r: R, fill: mix(C.sky, C.white, .84), stroke: C.slate, 'stroke-width': 2.4 }, svg); S('path', { d: 'M' + (LX - 150) + ' ' + (LY - 78) + 'C' + (LX - 132) + ' ' + (LY - 118) + ' ' + (LX - 100) + ' ' + (LY - 146) + ' ' + (LX - 62) + ' ' + (LY - 160), fill: 'none', stroke: C.white, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .8 }, svg);
      const L = S('g', null, svg); D.rbc = S('path', { fill: mix(C.crimson, C.white, .42), stroke: mix(C.crimson, C.white, .1), 'stroke-width': .8 }, L); D.neu = S('path', { fill: mix(C.lav, C.white, .5), stroke: mix(C.lav, C.navy, .45), 'stroke-width': 1 }, L); D.neN = S('path', { fill: mix(C.lav, C.navy, .72) }, L); D.lym = S('path', { fill: mix(C.sky, C.white, .35), stroke: C.blue, 'stroke-width': .8 }, L); D.lyN = S('path', { fill: C.navy }, L);
      /* the three cells, large, with their counts */
      const big = (y, kind, name) => { const g = S('g', null, svg), X = 806; if (kind === 'l') { S('circle', { cx: X, cy: y, r: 21, fill: mix(C.sky, C.white, .35), stroke: C.blue, 'stroke-width': 2 }, g); S('circle', { cx: X + 1.5, cy: y - 1, r: 15.5, fill: C.navy }, g); S('path', { d: 'M' + (X - 8) + ' ' + (y - 7) + 'c4 -4 9 -4 12 -1', stroke: mix(C.navy, C.white, .35), 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, g); }
        if (kind === 'n') { S('circle', { cx: X, cy: y, r: 23, fill: mix(C.lav, C.white, .5), stroke: mix(C.lav, C.navy, .45), 'stroke-width': 2 }, g); S('path', { d: 'M' + (X - 10) + ' ' + (y + 5) + 'C' + (X - 12) + ' ' + (y - 12) + ' ' + (X + 2) + ' ' + (y - 14) + ' ' + (X + 3) + ' ' + (y - 3) + 'C' + (X + 5) + ' ' + (y + 8) + ' ' + (X + 14) + ' ' + (y + 6) + ' ' + (X + 11) + ' ' + (y - 6), fill: 'none', stroke: mix(C.lav, C.navy, .72), 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); }
        if (kind === 'r') { S('circle', { cx: X, cy: y, r: 18, fill: mix(C.crimson, C.white, .42), stroke: mix(C.crimson, C.white, .1), 'stroke-width': 2 }, g); S('circle', { cx: X, cy: y, r: 8, fill: mix(C.crimson, C.white, .68) }, g); }
        const n = G.text(g, 846, y + 3, '', { c: 'big', size: 34 }), t = G.text(g, 846, y + 28, name, { c: 's' }); return { g, n, t }; };
      D.kl = big(96, 'l', 'lymphocytes'); D.kn = big(196, 'n', 'neutrophils'); D.kr = big(296, 'r', 'red cells');
      D.tot = G.text(svg, LX, 446, '', { a: 'middle', c: 'b' });
      /* ---- the sugar */
      const SX = 1052, B0 = 396, HH = 290; D.sy = v => B0 - v / BLOOD * HH; G.text(svg, SX, 24, 'Sugar', { c: 'm' }); S('path', { d: 'M' + SX + ' ' + B0 + 'H' + (SX + 176), stroke: C.slate, 'stroke-width': 2 }, svg);
      S('rect', { x: SX + 10, y: D.sy(BLOOD), width: 58, height: HH, fill: mix(C.crimson, C.white, .72), stroke: mix(C.crimson, C.white, .3), 'stroke-width': 2 }, svg); G.text(svg, SX + 39, D.sy(BLOOD) - 10, '108', { a: 'middle', c: 'b' }); G.text(svg, SX + 39, 424, 'blood', { a: 'middle', c: 's' });
      D.sg = S('rect', { x: SX + 98, width: 58, fill: mix(C.sky, C.white, .4), stroke: C.blue, 'stroke-width': 2 }, svg); D.sgT = G.text(svg, SX + 127, 0, '', { a: 'middle', c: 'b' }); G.text(svg, SX + 127, 424, 'fluid', { a: 'middle', c: 's' });
      S('path', { d: 'M' + SX + ' ' + r1(D.sy(BLOOD / 2)) + 'H' + (SX + 176), stroke: C.navy, 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, svg); G.text(svg, SX + 182, D.sy(BLOOD / 2) + 7, 'half', { c: 's' }); D.ra = G.text(svg, SX, 52, '', { c: 's' });
      /* ---- the protein */
      const PX = 1334; D.py = v => B0 - Math.min(v, 250) / 250 * HH; G.text(svg, PX, 24, 'Protein', { c: 'm' }); G.text(svg, PX, 52, 'mg/dL', { c: 's' }); S('path', { d: 'M' + PX + ' ' + B0 + 'H' + (PX + 122), stroke: C.slate, 'stroke-width': 2 }, svg); S('rect', { x: PX, y: D.py(45), width: 122, height: D.py(15) - D.py(45), fill: C.g1 }, svg); G.text(svg, PX + 122, D.py(45) - 8, 'usual', { a: 'end', c: 's' });
      D.pr = S('rect', { x: PX + 10, width: 50, fill: mix(C.g2, C.white, .15), stroke: C.slate, 'stroke-width': 2 }, svg); D.prT = G.text(svg, PX + 35, 0, '', { a: 'middle', c: 'b' });
      /* ---- reads as */
      S('path', { d: 'M0 466H1456', stroke: C.hair, 'stroke-width': 1.5 }, svg); G.text(svg, 0, 495, 'Reads as', { c: 's' });
      D.f = FAM.map(q => { const g = S('g', { class: 'hs-hit' }, svg), X = 140 + q[2] * .93, t = G.text(g, X, 495, q[1], { size: 24 }), w = G.textW(q[1], 24, true); t.classList.add('hs-c'); const u = S('path', { d: 'M' + X + ' 466h' + r1(w), stroke: C.navy, 'stroke-width': 5, class: 'hs-f' }, g); S('rect', { x: X - 10, y: 468, width: w + 20, height: 38, fill: 'transparent' }, g); g.addEventListener('click', () => { if (x.n === 4) x.live(() => x.choose(q[0])); }); return { k: q[0], t, u }; });
      /* ---- dials */
      const ct = H('div', { class: 'hs-ctl', style: 'min-height:2.3em;gap:.3em 1.3em;justify-content:space-between' }, x.w), rng = (k, label, a, b, s, get, put, f, w) => { const l = H('label', { class: 'hs-rng' }, ct); H('span', { text: label }, l); const i = H('input', { type: 'range', min: a, max: b, step: s, style: 'width:' + (w || 6.6) + 'em', 'aria-label': label }, l), v = H('span', { style: 'min-width:2.6em' }, l); i.addEventListener('input', () => { x.clear(); put(+i.value); x.mine = true; x.dirty = true; paint(); }); return () => { i.value = get(); v.textContent = f(); }; };
      D.dial = [rng('c', 'White cells', 0, 3.7, .01, () => Math.log10(x.q.c + 1), v => { x.q.c = Math.round(Math.pow(10, v) - 1); }, () => Math.round(x.q.c).toLocaleString('en-US'), 8.4), rng('l', 'Lymphocytes', 0, 100, 1, () => x.q.l, v => { x.q.l = v; }, () => Math.round(x.q.l) + '%'), rng('r', 'Sugar ratio', 15, 90, 1, () => Math.round(x.q.r * 100), v => { x.q.r = v / 100; }, () => x.q.r.toFixed(2)), rng('p', 'Protein', 10, 250, 1, () => x.q.p, v => { x.q.p = v; }, () => String(Math.round(x.q.p)))];
      const paint = x.paint = () => {
        const q = x.q, n = Math.round(q.c), l = Math.round(n * q.l / 100), e = n - l, b = Math.round(q.b), P = D.P;
        D.lym.setAttribute('d', dots(P, 0, l, 5.4)); D.lyN.setAttribute('d', dots(P, 0, l, 3.7)); D.neu.setAttribute('d', dots(P, l, n, 5.8)); let nd = ''; for (let i = l; i < n; i++) { const z = P[i % N], a = i * 1.7; for (let j = 0; j < 3; j++) { const X = r1(z[0] + 2.4 * Math.cos(a + j * 2.1)), Y = r1(z[1] + 2.4 * Math.sin(a + j * 2.1)); nd += 'M' + X + ' ' + Y + 'm-1.7 0a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0'; } } D.neN.setAttribute('d', nd); D.rbc.setAttribute('d', dots(P, n + 40, n + 40 + b, 3.8));
        D.kl.n.textContent = l.toLocaleString('en-US'); D.kn.n.textContent = e.toLocaleString('en-US'); D.kr.n.textContent = b.toLocaleString('en-US'); x.show(D.kl.g, true, l ? null : .4); x.show(D.kn.g, true, e ? null : .4); x.show(D.kr.g, true, b ? null : .4); D.kl.t.textContent = l === 1 ? 'lymphocyte' : 'lymphocytes';
        D.tot.textContent = n.toLocaleString('en-US') + ' white cell' + (n === 1 ? '' : 's') + ' (usual: under 5)';
        const cl = clamp(Math.log10(n + 1) / 3.4, 0, 1), tu = clamp((n - 150) / 1200, 0, 1); D.t.forEach((t, i) => { t.f.setAttribute('fill', mix(mix(C.sky, C.white, .78), mix(C.hair, C.white, .35), tu)); t.h.setAttribute('fill', mix(C.hair, C.white, .4)); t.h.setAttribute('opacity', r1(tu * 9) / 10); const v = b * (q.k ? [1, .5, .22, .08][i] : [1, .98, .96, .942][i]); t.b.setAttribute('opacity', Math.round(clamp((v - 400) / 4000, 0, .5) * 100) / 100); }); void cl;
        D.look.textContent = tu > .5 ? 'cloudy' : n > 150 ? 'faintly cloudy' : 'clear and colorless'; D.rb[0].textContent = b ? String(b) : ''; D.rb[1].textContent = b ? String(Math.round(b * (q.k ? .08 : .942))) : ''; D.rl.textContent = b ? 'red cells: they ' + (q.k ? 'clear' : 'stay') : '';
        const s = q.r * BLOOD, y = D.sy(s), low = q.r < .5; D.sg.setAttribute('y', r1(y)); D.sg.setAttribute('height', r1(396 - y)); D.sg.setAttribute('fill', low ? mix(C.sky, C.white, .1) : mix(C.sky, C.white, .45)); D.sgT.setAttribute('y', r1(y - 10)); D.sgT.textContent = String(Math.round(s)); D.ra.textContent = 'ratio ' + q.r.toFixed(2);
        const z = D.py(q.p); D.pr.setAttribute('y', r1(z)); D.pr.setAttribute('height', r1(396 - z)); D.prT.setAttribute('y', r1(z - 10)); D.prT.textContent = String(Math.round(q.p)); D.dial.forEach(f => f()); if (!x.ask) mark(fam(q)); };
      const mark = x.mark = k => D.f.forEach(f => { const on = f.k === k; f.u.style.opacity = on ? 1 : 0; f.t.style.fontWeight = on ? 700 : 400; f.t.style.fill = on ? C.navy : k ? C.g3 : C.ink; });
      x.choose = k => { x.ask = false; mark(k); x.dirty = true; x.cap({ n: '<b>Not normal.</b> A microliter of healthy fluid holds fewer than five white cells. Look at the lens again.', b: '<b>Not bacteria alone.</b> They bring neutrophils and eat the sugar. Hers are lymphocytes, and the fluid holds more than half the sugar of the blood. Look again.', t: '<b>The cells would fit, the sugar does not.</b> Tuberculosis and fungi pull it below half. Hers is 0.56. Look again.', v: 'Yes. Press on for what this does and does not allow you to do.' }[k]); };
    },
    run(x, n, how) {
      const D = x.D, T = SET[n], A = Object.assign({}, x.q); x.mine = false; x.ask = n === 4; if (x.ask) x.mark(null);
      const go = t => { ['l', 'r', 'p', 'b'].forEach(k => { x.q[k] = lerp(A[k], T[k], t); }); x.q.c = Math.pow(10, lerp(Math.log10(A.c + 1), Math.log10(T.c + 1), t)) - 1; x.q.k = T.k; if (t >= 1) Object.assign(x.q, T); x.paint(); };
      if (how && n !== 5) x.tween(1300, go); else go(1); x.svg.style.cursor = n === 4 ? 'pointer' : ''; void D;
      x.cap(['Spinal fluid should look like water. One microliter holds hardly a cell, and more than half the sugar of the blood. <b>Every dot in the lens is one cell.</b> Move the dials and watch where the fluid lands.',
        '<b>Bacteria</b> (a typical fluid). Thousands of neutrophils cloud the tube, and the sugar is on the floor, because cells and germs burn it. Antibiotics now.',
        '<b>Tuberculosis or a fungus</b> (a typical fluid). Hundreds of cells, mostly lymphocytes, and the sugar is still low. It comes over weeks.',
        '<b>A virus</b> (a typical fluid). Hundreds of lymphocytes, and the sugar stays: a virus lives inside cells and does not eat it.',
        '<b>Her tube, 16:10.</b> 118 white cells, 90% lymphocytes. Sugar 61 against 108 in the blood. Protein 96. Red cells 240 in the first tube and 226 in the last. <b>Which family?</b> Click one.',
        '<b>A virus, or the immune system.</b> Her red cells do not clear from tube to tube, so they were there before the needle. The pattern does not name the germ, and two days of ceftriaxone can make a bacterial fluid look milder [@Nigrovic2008].',
        '<b>A quiet fluid would not have let you stop.</b> Of 23 people with a proven virus infection of the kind we fear here, 6 had fewer than 5 cells at the first tap [@Saraya2016].'][n]);
    }
  });
})();
/* ================================================================ hsv-firsthour
   Six tasks, put in order by the room; then the afternoon as it was, lane by lane, with the clock running; then what waiting for each result would have cost; then the wait that did happen.
   Times: dossiers/hsv.facts.md section 5. Guideline: as soon as suspected, ideally within 6 hours of reaching the hospital (Granerod 2026). CT before the tap with focal signs: Hasbun 2001, Granerod 2026. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-firsthour']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1, clamp = G.clamp;
  /* minutes after 14:00 */
  const T = [
    { k: 'cult', n: 'Blood cultures', s: 'before the first antibiotic', a: 35, b: 40, w: '14:35' },
    { k: 'acv', n: 'Acyclovir', s: '570 mg over one hour', a: 52, b: 112, w: '14:52', hero: 1 },
    { k: 'abx', n: 'Antibiotics', s: 'at the dose for meningitis', a: 62, b: 92, w: '15:02', more: [[100, 112, '15:40'], [170, 200, '16:50']] },
    { k: 'ct', n: 'CT of the head', s: 'focal signs: before the tap', a: 80, b: 92, w: '15:20' },
    { k: 'lp', n: 'Spinal tap', s: 'with one tube to spare', a: 130, b: 150, w: '16:10' },
    { k: 'mri', n: 'MRI', s: 'the better picture, tonight', a: 218, b: 236, w: '21:00', off: 1 }
  ], MIX = [5, 4, 1, 3, 0, 2], RH = 70, Y0 = 62, X0 = 400, PX = 4.42, tx = m => X0 + (m - 0) * PX, HX = h => X0 + h * 21.6;
  const WAIT = [['the CT to be read', '15:45', 53 / 60, '53 min'], ['the cells in the spinal fluid', '17:05', 133 / 60, '2 h 13 min'], ['the PCR panel', '19:30', 278 / 60, '4 h 38 min'], ['the MRI to be read', '22:10', 438 / 60, '7 h 18 min'], ['the slower, better PCR', 'Thursday 10:40', 43.8, '43 h 48 min']];
  G.define('firsthour', {
    wide: [1456, 494], steps: 4,
    aria: 'Six tasks of the first hours on lanes against the clock, then bars for the time that waiting for each result would have cost.',
    build(x) {
      const D = x.D = {}, svg = x.svg; x.order = [];
      /* ---- the clock */
      D.ax = x.g(svg); for (let m = 0; m <= 180; m += 30) { const X = tx(m), h = 14 + Math.floor(m / 60); S('path', { d: 'M' + r1(X) + ' 44V480', stroke: C.hair, 'stroke-width': m % 60 ? 1 : 1.8 }, D.ax); G.text(D.ax, X, 30, h + ':' + (m % 60 ? '30' : '00'), { a: 'middle', c: 's' }); }
      G.text(D.ax, tx(222), 30, '21:00', { a: 'middle', c: 's' }); S('path', { d: 'M' + (tx(200) + 6) + ' 44l8 14M' + (tx(200) + 16) + ' 44l8 14', stroke: C.g3, 'stroke-width': 1.8 }, D.ax);
      D.band = x.g(svg); S('rect', { x: tx(52), y: 44, width: 60 * PX, height: 436, fill: mix(C.blue, C.white, .86) }, D.band); svg.insertBefore(D.band, D.ax);
      D.pg = x.g(svg); [[5, 'paged'], [30, 'bedside']].forEach((q, i) => { S('path', { d: 'M' + r1(tx(q[0])) + ' 44V480', stroke: C.navy, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, D.pg); G.text(D.pg, tx(q[0]) + 7, 474, q[1], { c: 's', fill: C.navy }); void i; });
      /* ---- the lanes */
      D.t = T.map((q, i) => {
        const g = S('g', { class: 'hs-hit' }, svg), z = { q, i, g }; S('rect', { x: 0, y: 0, width: 380, height: RH - 4, fill: 'transparent' }, g); S('path', { d: 'M0 ' + (RH - 2) + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, g);
        z.num = G.text(g, 0, 44, '', { c: 'big', size: 34 }); const ic = S('g', { transform: 'translate(62 33) scale(.52)' }, g); G.obj(ic, q.k, 0, 0, 1); G.text(g, 104, 31, q.n, { c: 'm' }); z.sub = x.g(g); G.text(z.sub, 104, 56, q.s, { c: 's' });
        z.mk = S('g', null, g); z.bar = x.g(g); const bar = (a, b, w, main) => { const X = tx(a), W2 = Math.max(8, (b - a) * PX), e = S('rect', { x: r1(X), y: 14, width: r1(W2), height: 30, fill: q.hero ? C.blue : main ? C.slate : mix(C.slate, C.white, .45), stroke: q.hero ? mix(C.blue, C.navy, .5) : C.navy, 'stroke-width': 1.6 }, z.bar); const lt = G.text(z.bar, X, 63, w, { c: main ? 'b' : 's' }); return { e, X, W2, lt }; };
        z.b = bar(q.a, q.b, q.w, true); z.m = (q.more || []).map(m => bar(m[0], m[1], m[2], false)); if (q.hero) { z.dots = []; for (let k = 0; k < 7; k++) z.dots.push(S('circle', { cx: r1(z.b.X + 22 + k * 37), cy: 29, r: 3.4, fill: C.white }, z.bar)); }
        return z;
      });
      /* ---- first the six as large pictures */
      D.pic = T.map((q, i) => { const g = x.g(svg, { class: 'hs-f hs-hit' }), k = MIX.indexOf(i), px = (k % 3) * 490, py = 8 + Math.floor(k / 3) * 244; S('rect', { x: px, y: py, width: 476, height: 226, fill: 'transparent' }, g); G.obj(g, q.k, px + 130, py + 112, 1.62); G.text(g, px + 246, py + 106, q.n, { c: 'm', size: 28, w: 226, lh: 34 }); const num = G.text(g, px + 246, py + 186, '', { c: 'big', size: 52 }), box = S('rect', { x: px + 246, y: py + 150, width: 40, height: 40, rx: 2, fill: C.white, stroke: C.g3, 'stroke-width': 2 }, g);
        g.addEventListener('click', () => { if (x.n !== 0) return; const o = x.order.indexOf(i); if (o >= 0) x.order.splice(o, 1); else x.order.push(i); D.nums(); }); return { g, num, box, i }; });
      D.nums = () => D.pic.forEach(z => { const k = x.order.indexOf(z.i), on = k >= 0; z.num.textContent = on ? String(k + 1) : ''; z.box.style.opacity = on ? 0 : 1; });
      D.cur = x.g(svg); S('path', { d: 'M0 44V480', stroke: C.crimson, 'stroke-width': 2.4 }, D.cur); D.curT = G.text(D.cur, 0, 22, '', { a: 'middle', c: 'b x', size: 24 }); S('rect', { x: -40, y: 0, width: 80, height: 32, fill: C.cream }, D.cur); D.cur.appendChild(D.curT);
      D.row = (z, y) => { z.g.setAttribute('transform', 'translate(0 ' + r1(y) + ')'); };
      D.time = m => { D.t.forEach(z => { const g = (b, a, e) => { b.e.setAttribute('width', r1(clamp((m - a) / (e - a), 0, 1) * b.W2)); b.lt.style.opacity = m >= a ? 1 : 0; }; g(z.b, z.q.a, z.q.b); if (z.dots) { const w = clamp((m - z.q.a) / (z.q.b - z.q.a), 0, 1) * z.b.W2; z.dots.forEach((c, k) => { c.style.opacity = 22 + k * 37 < w - 4 ? .75 : 0; }); } z.m.forEach((b, i) => g(b, z.q.more[i][0], z.q.more[i][1])); }); const X = tx(Math.min(m, 236)); D.cur.setAttribute('transform', 'translate(' + r1(X) + ' 0)'); const t = 14 * 60 + Math.round(m); D.curT.textContent = m > 205 ? '21:00' : Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
      /* ---- what waiting would have cost */
      D.w = x.g(svg); G.text(D.w, 0, 30, 'If the first dose had waited for', { c: 'm' }); for (let h = 0; h <= 48; h += 12) { S('path', { d: 'M' + r1(HX(h)) + ' 44V480', stroke: C.hair, 'stroke-width': h ? 1.4 : 2.4 }, D.w); G.text(D.w, HX(h), 30, h ? h + ' h' : 'no wait', { a: h ? 'middle' : 'start', c: 's' }); }
      D.wr = WAIT.map((q, i) => { const g = x.g(D.w), y = Y0 + i * 62; S('path', { d: 'M0 ' + (y + 58) + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, g); G.text(g, 0, y + 28, q[0], { c: 'b', size: 22 }); G.text(g, 0, y + 52, q[1], { c: 's' }); const e = S('rect', { x: X0, y: y + 14, width: r1(q[2] * 21.6), height: 30, fill: mix(C.slate, C.white, .25), stroke: C.navy, 'stroke-width': 1.6 }, g), t = G.text(g, X0 + q[2] * 21.6 + 12, y + 37, '+ ' + q[3], { c: 'b' }); if (i === 4) { t.setAttribute('x', X0 + q[2] * 21.6 - 12); t.setAttribute('text-anchor', 'end'); t.style.fill = C.white; } return { g, e, t, w: q[2] * 21.6 }; });
      D.real = x.g(svg); { const y = Y0 + 5 * 62 + 14; G.text(D.real, 0, y + 28, 'The wait that did happen', { c: 'm', fill: C.crimsonD }); G.text(D.real, 0, y + 56, 'Sunday 17:40 to Tuesday 14:52', { c: 's' }); D.re = S('rect', { x: X0, y: y + 12, width: r1(45.2 * 21.6), height: 40, fill: C.crimson, stroke: C.crimsonD, 'stroke-width': 1.6 }, D.real); D.rt = x.g(D.real); G.text(D.rt, X0 + 45.2 * 21.6 - 14, y + 40, '45 h 12 min from the door to the drug', { a: 'end', c: 'b', size: 24, fill: C.white }); S('path', { d: 'M' + r1(HX(6)) + ' ' + (y + 2) + 'V' + (y + 62), stroke: C.navy, 'stroke-width': 3 }, D.real); G.text(D.real, HX(6) + 10, y + 78, 'the guideline’s aim: 6 hours from the door', { c: 's', fill: C.navy }); }
    },
    run(x, n, how) {
      const D = x.D, lanes = n < 3; D.nums();
      D.t.forEach(z => { x.show(z.g, lanes && n > 0); z.mk.innerHTML = ''; const k = x.order.indexOf(z.i); z.num.textContent = String(z.i + 1); if (x.order.length === 6 && n < 3) (k === z.i ? G.tick : G.cross)(z.mk, 362, 34, 16); }); D.pic.forEach(z => x.show(z.g, n === 0));
      x.show(D.ax, lanes && n > 0); x.show(D.pg, n === 1 || n === 2); x.show(D.band, n === 2); x.show(D.w, n >= 3); x.show(D.real, n === 4); x.show(D.cur, n === 1);
      D.t.forEach(z => D.row(z, Y0 + z.i * RH));
      if (how && n === 1) { D.time(0); x.show(D.cur, false); x.later(500, () => { x.show(D.cur, true); x.tween(6500, t => D.time(t * 236), { ease: G.ease.lin, done: () => { D.time(999); x.show(D.cur, false); } }); }); } else { D.time(n ? 999 : 0); if (n === 1) x.show(D.cur, false); }
      if (n >= 3) D.wr.forEach((q, i) => { const s = t => { q.e.setAttribute('width', r1(q.w * t)); q.t.style.opacity = t > .96 ? 1 : 0; }; if (how && n === 3) x.tween(700, s, { delay: 150 + i * 260 }); else s(1); x.show(q.g, true, n === 4 ? .45 : null); });
      x.show(D.rt, true); if (how && n === 4) { x.show(D.rt, false); x.tween(1400, t => D.re.setAttribute('width', r1(45.2 * 21.6 * t))); x.later(1300, () => x.show(D.rt, true)); } else D.re.setAttribute('width', r1(45.2 * 21.6));
      const ok = x.order.length === 6 ? x.order.filter((q, i) => q === i).length : null;
      x.cap(['It is 14:30 and you are at her bedside. <b>Put these six in order.</b> Click them one after another; click again to take one back.',
        (ok == null ? '' : '<b>' + ok + ' of 6 in the place they had.</b> ') + 'Blood cultures take a minute, so they come first. Then the drug, <b>47 minutes after the page</b>, before any scan and before the tap.',
        '<b>Nothing waits for anything else.</b> The drip runs while she lies in the scanner. The CT comes before the tap because her signs are focal [@Granerod2026a]. The MRI is the better picture, and it is not needed to start.',
        '<b>Which result would you have waited for?</b> This is what each would have cost. The drug can be stopped tomorrow. The hours cannot be given back.',
        'And here is the wait that did happen. <b>The clock started on Sunday at the emergency department’s door.</b> The guideline says as soon as you suspect it, ideally within 6 hours of arrival [@Granerod2026a]. No study shows that one hour is better than six.'][n]);
    }
  });
})();

/* ================================================================ hsv-tempo, hsv-pieces and hsv-creat: three small time pictures for half a slide
   tempo: Linda's five days as a line across five kinds of illness. The room places them first; press 1 shows how fast each reaches its height and which brings a fever (teaching estimate, dossiers/hsv.md section 4), press 2 the answer.
   pieces: when each piece of the evidence arrived against the doses of acyclovir (facts section 5; MAR in notes.js: every 8 hours from 14:52). */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-tempo']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  const COL = ['minutes', 'hours', 'days', 'weeks', 'months', 'years'], EDGE = [1 / 1440, 1 / 24, 1, 7, 30, 365, 3650], X0 = 226, CW = 80, TX = d => { for (let i = 0; i < 6; i++) if (d <= EDGE[i + 1]) return X0 + CW * (i + Math.max(0, Math.log(d / EDGE[i]) / Math.log(EDGE[i + 1] / EDGE[i]))); return X0 + 6 * CW; };
  const ROW = [['A blocked artery', 'no fever', 0, EDGE[0], 10 / 1440], ['An infection', 'fever', 1, .5, 14], ['An immune attack', 'rarely fever', .22, 7, 92], ['A tumor', 'no fever', 0, 30, 730], ['A dementia', 'no fever', 0, 365, 3650]];
  /* a clinical thermometer, 46 high; k = filled part */
  const thermo = (p, x, y, k) => { const c = mix(C.slate, C.navy, .3); S('path', { d: 'M' + (x - 5) + ' ' + (y + 5) + 'a5 5 0 0 1 10 0V' + (y + 30) + 'a9.500 9.500 0 1 1 -10 0Z', fill: C.white, stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, p); S('circle', { cx: x, cy: y + 37.4, r: 5.6, fill: k ? C.navy : C.g2 }, p); if (k) S('path', { d: 'M' + x + ' ' + (y + 36) + 'V' + r1(y + 32 - 24 * k), stroke: C.navy, 'stroke-width': 4.4, 'stroke-linecap': 'round' }, p); };
  G.define('tempo', {
    wide: [706, 470], steps: 2,
    aria: 'Five kinds of illness on a scale from minutes to years, and a line at five days. The first press shows how fast each illness reaches its height; the line runs through the infection only.',
    build(x) {
      const D = x.D = {}, svg = x.svg; COL.forEach((c, i) => { const cx = X0 + CW * i; S('path', { d: 'M' + cx + ' 40V424', stroke: C.g1, 'stroke-width': 1.6 }, svg); G.text(svg, cx + CW / 2, 26, c, { a: 'middle', c: 's' }); }); S('path', { d: 'M706 40V424', stroke: C.g1, 'stroke-width': 1.6 }, svg);
      D.cur = x.g(svg); D.r = ROW.map((q, i) => { const y = 40 + i * 77, g = x.g(svg); S('path', { d: 'M0 ' + y + 'H706', stroke: i ? C.hair : C.navy, 'stroke-width': i ? 1.5 : 3 }, svg); G.text(g, 0, y + 34, q[0], { c: 'm', size: 22 }); const s = x.g(g); G.text(s, 0, y + 61, q[1], { c: q[2] === 1 ? 'b' : 's' }); thermo(s, 205, y + 16, q[2]); const b = S('rect', { x: r1(TX(q[3])), y: y + 23, width: r1(TX(q[4]) - TX(q[3])), height: 32, rx: 2, class: 'hs-c', 'stroke-width': 1.8 }, s); return { g, b, s }; });
      S('path', { d: 'M0 425H706', stroke: C.navy, 'stroke-width': 3 }, svg); const lx = r1(TX(5)); D.line = S('path', { d: 'M' + lx + ' 40V440', stroke: C.crimson, 'stroke-width': 4 }, D.cur); svg.appendChild(D.cur); D.lt = G.text(D.cur, lx, 463, 'Linda: five days, 38.8 °C', { a: 'middle', c: 'b x', size: 24 }); D.lx = lx;
    },
    run(x, n, how) {
      const D = x.D; D.r.forEach((r, i) => { const hit = n === 2 && i === 1, off = n === 2 && i !== 1; r.b.setAttribute('fill', hit ? C.blue : off ? C.g1 : mix(C.slate, C.white, .42)); r.b.setAttribute('stroke', hit ? mix(C.blue, C.navy, .5) : off ? C.g2 : C.slate); x.show(r.g, true, off ? .5 : null); const go = () => x.show(r.s, n >= 1); if (how && n === 1) { x.show(r.s, false); x.later(140 * i + 60, go); } else go(); });
      x.show(D.cur, true); x.show(D.lt, true);
    }
  });

  const HX = h => 176 + (h - 12) * 10.6, DOSE = [14.87, 22.83, 30.83, 38.83, 46.83, 54.83];
  const PC = [['Her bedside', 14.5, '14:30', 0], ['Spinal fluid', 17.08, '17:05', 0], ['MRI', 22.17, '22:10', 0], ['PCR, one virus', 58.67, 'Thursday 10:40', 1]];
  G.define('pieces', {
    wide: [706, 404], steps: 0,
    aria: 'Four pieces of evidence between Tuesday and Thursday against six doses of acyclovir. Only the bedside examination came before the first dose; the name of the virus came after the sixth.',
    build(x) {
      const svg = x.svg, a = HX(DOSE[0]); S('rect', { x: r1(a), y: 0, width: r1(706 - a), height: 352, fill: mix(C.sky, C.cream, .82) }, svg);
      G.text(svg, 0, 36, 'Acyclovir', { c: 'b', fill: C.blue, size: 22 }); G.text(svg, 0, 63, 'six doses', { c: 's' }); DOSE.forEach((h, i) => { const X = r1(HX(h)); S('path', { d: 'M' + X + ' 24V56', stroke: C.blue, 'stroke-width': 7 }, svg); if (!i) S('path', { d: 'M' + X + ' 56V352', stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, svg); }); G.text(svg, HX(16.5), 46, '14:52', { c: 'b', fill: C.blue });
      PC.forEach((q, i) => { const y = 80 + i * 68, X = r1(HX(q[1])); S('path', { d: 'M0 ' + y + 'H706', stroke: C.hair, 'stroke-width': 1.5 }, svg); G.text(svg, 0, y + 42, q[0], { c: 'b', fill: q[3] ? C.crimsonD : C.navy, size: 22 }); S('circle', { cx: X, cy: y + 34, r: 10, fill: q[3] ? C.crimson : C.navy, stroke: C.white, 'stroke-width': 2.5 }, svg); G.text(svg, X + (q[3] ? -20 : 20), y + 41, q[2], { a: q[3] ? 'end' : null, c: q[3] ? 'b x' : 's' }); });
      S('path', { d: 'M176 352H706', stroke: C.navy, 'stroke-width': 3 }, svg); [[12, 'Tuesday noon'], [24, ''], [36, 'Wednesday'], [48, ''], [60, 'Thursday']].forEach((q, i, A) => { const X = r1(HX(q[0])); S('path', { d: 'M' + X + ' 352v' + (q[1] ? 11 : 7), stroke: C.navy, 'stroke-width': 2.4 }, svg); if (q[1]) G.text(svg, X, 386, q[1], { a: i ? (i === A.length - 1 ? 'end' : 'middle') : 'start', c: 's' }); });
    }, run() {}
  });

  /* creatinine of Day 0 to Day 4 for question 6: the values, then the two moments that were missed (facts sections 5, 8 and 11; flowsheet fs-io) */
  const V = [0.7, 0.7, 0.8, 1.2, 1.9], cx = i => 62 + i * 146, cy = v => 356 - v * 148;
  G.define('creat', {
    wide: [706, 424], steps: 1,
    aria: 'Creatinine from Day 0 to Day 4: 0.7, 0.7, 0.8, 1.2, 1.9 milligrams per deciliter. The drip was stopped on Day 2 and the value of Day 3 was not opened.',
    build(x) {
      const D = x.D = {}, svg = x.svg; G.text(svg, 0, 22, 'Her creatinine, mg/dL', { c: 'm' });
      S('rect', { x: 34, y: r1(cy(1)), width: 672, height: r1(cy(.5) - cy(1)), fill: mix(C.sky, C.cream, .8) }, svg); G.text(svg, 46, cy(.5) + 25, 'usual, 0.5 to 1.0', { c: 's' });
      S('path', { d: 'M34 356H706', stroke: C.navy, 'stroke-width': 3 }, svg); V.forEach((v, i) => { S('path', { d: 'M' + cx(i) + ' 356v8', stroke: C.navy, 'stroke-width': 2.4 }, svg); G.text(svg, cx(i), 390, 'Day ' + i, { a: 'middle', c: 's' }); });
      D.m = x.g(svg); S('path', { d: 'M' + cx(2) + ' 134V' + r1(cy(.8) - 42), stroke: C.navy, 'stroke-width': 1.8 }, D.m); G.text(D.m, cx(2), 122, 'The drip is stopped', { a: 'middle', c: 'b', fill: C.navy }); S('path', { d: 'M' + (cx(3) + 6) + ' ' + r1(cy(1.2) + 10) + 'L' + (cx(3) + 20) + ' ' + r1(cy(1.2) + 34), stroke: C.navy, 'stroke-width': 1.8 }, D.m); G.text(D.m, cx(3) + 24, cy(1.2) + 48, 'nobody opens it', { c: 'b', fill: C.navy });
      S('path', { d: V.map((v, i) => (i ? 'L' : 'M') + cx(i) + ' ' + r1(cy(v))).join(''), fill: 'none', stroke: C.crimson, 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, svg);
      V.forEach((v, i) => { S('circle', { cx: cx(i), cy: r1(cy(v)), r: 7.5, fill: C.crimson, stroke: C.white, 'stroke-width': 2.5 }, svg); G.text(svg, cx(i) + (i > 2 ? -16 : 0), cy(v) + (i > 2 ? 4 : -16), v.toFixed(1), { a: i > 2 ? 'end' : 'middle', c: i === 4 ? 'b x' : 'b', size: i === 4 ? 34 : 22 }); });
    },
    run(x, n) { x.show(x.D.m, n === 1); }
  });
})();
/* ================================================================ hsv-lobe and hsv-route: figures on the glass head of engine/brain3d.js
   A drawing layer (svg) lies on the 3D picture; its points are world millimeters that the camera of the 3D figure projects, so lines and moving points stay in place when the head is turned.
   World: +x patient's right, +y front, +z up. Head outline: midline profile of the same head (work/hsv/fig/mesh.py) down to the nose; lips, chin and neck are drawn, because the scan was cut below the nose for privacy. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.stage3d) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1;
  /* x.box holds: [3D picture | list]. opts: { w: width of the picture in design px, h: height, b3: options of brain3d } */
  G.stage3d = (x, q) => {
    const box = H('div', { style: 'position:absolute;left:' + r1((q.x || 0) / x.W * 1000) / 10 + '%;top:' + r1((q.y || 0) / x.H * 1000) / 10 + '%;width:' + r1(q.w / x.W * 1000) / 10 + '%;height:' + r1(q.h / x.H * 1000) / 10 + '%' }, x.box);
    const el = H('div', { 'data-anim': 'brain3d' }, box); el.setAttribute('data-opts', JSON.stringify(Object.assign({ aspect: q.w / q.h, controls: false }, q.b3)));
    const lay = first => { const e = S('svg', { viewBox: '0 0 ' + q.w + ' ' + q.h, 'aria-hidden': 'true', style: 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:' + (q.crop ? 'hidden' : 'visible') }); if (first) box.insertBefore(e, el); else box.appendChild(e); return e; }, un = lay(true), ov = lay(false); el.style.position = 'relative';
    (window.WIDGETS || []).forEach(f => { try { if (!el.__api) f(box); } catch (e) { console.error(e); } });
    el.removeAttribute('data-anim'); el.setAttribute('data-b3', '');          /* the slide must not step the inner picture by itself: this figure does */
    const st = { el, box, ov, un, layers: [], step: n => { if (el.__api) el.__api.setStep(n); } };
    st.p = P => { if (!el.__b3) return null; const a = el.__b3.project(P), c = el.__b3.canvas, k = c && c.clientWidth ? q.w / c.clientWidth : 1; return a ? [(a[0] == null ? a.x : a[0]) * k, (a[1] == null ? a.y : a[1]) * k] : null; };
    st.path = (P, closed) => { const L = P.map(st.p).filter(Boolean); return L.length ? G.poly(L, closed) : ''; };
    st.add = fn => { st.layers.push(fn); return fn; }; st.draw = (t, dt) => st.layers.forEach(f => f(t || 0, dt || 0));
    st.destroy = () => { if (el.__api) el.__api.destroy(); };
    return st;
  };
  /* dense curve through 3D points */
  G.curve3 = (P, m) => { m = m || 14; const out = [], n = P.length, at = i => P[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i < n - 1; i++) for (let j = 0; j < m; j++) { const t = j / m, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); out.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } out.push(P[n - 1]); return out; };

  /* ================================================================ hsv-lobe: her five signs, one lobe
     Meyer's loop runs 24 to 28 mm behind the tip of the temporal lobe: Barton 2005. Smell attacks: Chen 2003. Insula abnormal in all survivors with amnesia, front and lower gyri worse than back and upper: Kapur 1994. */
  const SIGN = [
    { t: 'The names are gone', d: '2 of 8 objects', w: 'middle and lower temporal gyri' },
    { t: 'Sentences get lost', d: 'three-step commands 0 of 3', w: 'upper temporal gyrus' },
    { t: 'Nothing new stays', d: '0 of 3 words after two minutes', w: 'hippocampus' },
    { t: 'Smells have no name', d: 'left nostril 0 of 3', w: 'amygdala and uncus' },
    { t: 'The upper right field', d: 'lost in both eyes', w: 'the visual fibers of Meyer’s loop' }
  ];
  const dim = { hemi_l: { glass: 1 }, hemi_r: { a: .1, glass: 1 }, cerebellum: { a: .35, glass: 1 }, brainstem: { a: .35, glass: 1 } };
  const B1 = { show: { hemi_l: {}, hemi_r: { a: .22 }, cerebellum: { a: .7 }, brainstem: { a: .7 } }, camera: { az: -90, el: 4, zoom: 1.12, pan: [0, 0] }, rl: false, alt: 'The left side of a brain, on which the parts behind five bedside findings light up one after another',
    steps: [
      { paint: [{ r: 'middletemporal_l', color: 'blue' }, { r: 'inferiortemporal_l', color: 'blue' }, { r: 'temporalpole_l', color: 'blue' }] },
      { paint: [{ r: 'superiortemporal_l', color: 'blue' }, { r: 'bankssts_l', color: 'blue' }, { r: 'middletemporal_l', color: 'pale' }, { r: 'inferiortemporal_l', color: 'pale' }, { r: 'temporalpole_l', color: 'pale' }] },
      { paint: [{ r: 'parahippocampal_l', color: 'blue', a: .5 }], show: Object.assign({ hippocampus_l: { glass: 0, color: 'blue' } }, dim), camera: { az: -78, el: -4, zoom: 1.14 } },
      { paint: [{ r: 'entorhinal_l', color: 'blue' }], show: Object.assign({ amygdala_l: { glass: 0, color: 'blue' }, hippocampus_l: { glass: 0, color: 'g2' } }, dim), camera: { az: -78, el: -4, zoom: 1.14 } },
      { paint: [{ r: 'pericalcarine_l', color: 'blue', a: .55 }], show: Object.assign({ hippocampus_l: { glass: 0, color: 'g2' }, amygdala_l: { glass: 0, color: 'g2' }, optic: { glass: 0, color: 'g2' } }, dim), camera: { az: -78, el: 6, zoom: 1.14 } },
      { show: Object.assign({ optic: { a: 0 }, hippocampus_l: { a: 0 }, amygdala_l: { a: 0 } }, dim), lesions: [{ region: 'hippocampus_l' }, { region: 'amygdala_l' }], paint: [{ r: 'superiortemporal_l', color: 'crimson', a: .55 }, { r: 'bankssts_l', color: 'crimson', a: .55 }, { r: 'middletemporal_l', color: 'crimson', a: .7 }, { r: 'inferiortemporal_l', color: 'crimson', a: .8 }, { r: 'medial_temporal_l', color: 'crimson' }, { r: 'temporalpole_l', color: 'crimson' }], camera: { az: -84, el: 2, zoom: 1.12 } }
    ] };
  /* Meyer's loop, left: from the relay in the thalamus forward around the tip of the ventricle's horn, back to the visual cortex */
  const LOOP = [0, 1, 2, 3].map(i => G.curve3([[-25, -24, 35 + i], [-31, -12 + i, 27 - i * 1.2], [-37 - i * .6, -5 + i * 1.6, 19 - i * 1.6], [-42 - i * .8, -14 + i * .8, 15 - i * 1.6], [-41 - i * .5, -34, 20 - i * 1.6], [-33, -60, 27 - i * 1.4], [-20, -82, 31 - i * 1.5], [-10, -93, 33 - i * 1.3]]));
  G.define('lobe', {
    wide: [1456, 540], steps: 6,
    aria: 'The left side of a three-dimensional brain beside a list of five bedside findings; each finding lights the part of the temporal lobe it comes from.',
    build(x) {
      const D = x.D = {}, W = 840, st = D.s = G.stage3d(x, { x: 0, y: 0, w: W, h: 540, b3: B1 });
      D.loop = LOOP.map(() => S('path', { fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'hs-f' }, st.ov)); D.dot = S('circle', { r: 7, fill: C.blue, stroke: C.white, 'stroke-width': 2 }, st.ov);
      st.add(t => { const on = x.n === 5; D.loop.forEach((p, i) => { p.style.opacity = on ? 1 - i * .16 : 0; if (on) p.setAttribute('d', st.path(LOOP[i])); }); D.dot.style.opacity = on ? 1 : 0; if (on) { const L = LOOP[1], k = Math.floor((t * .32 % 1) * (L.length - 1)), a = st.p(L[k]); if (a) { D.dot.setAttribute('cx', r1(a[0])); D.dot.setAttribute('cy', r1(a[1])); } } });
      /* the list */
      const svg = x.svg, X = 884; G.text(svg, X, 26, 'What she cannot do, and where it lives', { c: 'm' }); D.r = SIGN.map((q, i) => { const y = 50 + i * 82, g = S('g', { class: 'hs-hit hs-f' }, svg); S('path', { d: 'M' + X + ' ' + y + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, g); const bar = S('rect', { x: X, y: y, width: 5, height: 80, fill: C.blue, class: 'hs-f' }, g); S('rect', { x: X, y, width: 572, height: 80, fill: 'transparent' }, g); const t = G.text(g, X + 20, y + 34, q.t, { c: 'm' }), d = G.text(g, 1456, y + 34, q.d, { a: 'end', c: 's' }), w = G.text(g, X + 20, y + 64, q.w, { c: 'bl' }); w.classList.add('hs-f'); g.addEventListener('click', () => x.api.setStep(i + 1)); return { g, bar, t, d, w }; });
      D.all = x.g(svg); S('path', { d: 'M' + X + ' 460H1456', stroke: C.navy, 'stroke-width': 3 }, D.all); G.text(D.all, X, 502, 'One lobe explains all five', { c: 'm', size: 30, fill: C.crimsonD }); G.text(D.all, X, 532, 'the left temporal lobe, its front and inner part', { c: 's' });
      /* the lost corner, as she sees it */
      D.f = x.g(svg); [0, 92].forEach((dx, i) => { const cx = X + 60 + dx, cy = 502, r = 35; S('circle', { cx, cy, r, fill: C.white, stroke: C.slate, 'stroke-width': 2.2 }, D.f); S('path', { d: 'M' + cx + ' ' + cy + 'V' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + 'Z', fill: C.slate }, D.f); S('path', { d: 'M' + cx + ' ' + (cy - r) + 'V' + (cy + r) + 'M' + (cx - r) + ' ' + cy + 'H' + (cx + r), stroke: C.g3, 'stroke-width': 1.4 }, D.f); void i; }); G.text(D.f, X + 214, 496, 'what the left and the right eye see:', { c: 's' }); G.text(D.f, X + 214, 522, 'the upper right quarter is gone', { c: 'b' });
      x.keep = () => x.loop((t, dt) => st.draw(t, dt));
    },
    run(x, n) {
      const D = x.D; D.s.step(n); D.r.forEach((q, i) => { const on = n === i + 1; q.bar.style.opacity = on ? 1 : 0; q.g.style.opacity = n === 0 || on || n === 6 ? 1 : .5; q.w.style.opacity = n > i ? 1 : 0; }); x.show(D.all, n === 6); x.show(D.f, n === 5); D.s.draw(0); x.keep();
      x.cap(['Five findings, no scan. Each of them has an address in the brain. <b>Point to the place before you press on.</b>',
        '<b>Names</b> are looked up along the lower side of the left temporal lobe. She knows what a watch is for, and the word does not come.',
        '<b>Sentences</b> are taken apart in the gyrus above. One step gets through, three do not.',
        '<b>New memories</b> need the hippocampus, rolled up on the inner side of the lobe. Her old memories live elsewhere: she knows David, and which cat is older.',
        '<b>Smell</b> arrives in front of the hippocampus, on its own side: the right nostril knew the coffee. A seizure there smells of something burning; 5.5% of people with temporal lobe epilepsy in one series had such attacks [@Chen2003].',
        '<b>The visual fibers for the upper field take a detour</b> through the temporal lobe, 24 to 28 mm behind its tip [@Barton2005]. Cut them on the left, and the upper right quarter goes dark in both eyes.',
        'The slight drift of the right hand comes from the tissue next door. <b>A urinary infection explains none of the five.</b>'][n]);
    },
    destroy(x) { if (x.D && x.D.s) x.D.s.destroy(); }
  });

  /* ================================================================ hsv-route: from the face to the limbic system
     Half of adults carry the virus: Bradley 2014. Spread along cranial nerves: Zhang 2007. Autopsies (29): antigen in medial and lower temporal lobes, hippocampus, amygdala, olfactory cortex, insula, cingulate; in the olfactory tracts, not along the trigeminal path: Esiri 1982. */
  const HEAD = [[17, 79.9], [28, 79.6], [40, 78.3], [52, 77.2], [64, 74.5], [76, 69.9], [88, 63.3], [100, 53.3], [112, 37.9], [122, 18], [130, -4], [133, -24], [130, -56], [120, -84], [106, -98.7], [88, -110.1], [64, -119.9], [40, -124], [16, -123.9], [-4, -121.2], [-24, -117], [-48, -104], [-72, -95], [-100, -91], [-128, -92], [-150, -97]].map(q => [-2.6, q[1], q[0]]).reverse()
    .concat([[-2.6, 77.9, 6], [-2.6, 79.6, -2], [-2.6, 84.5, -9], [-2.6, 90.5, -17], [-2.6, 94.6, -25], [-2.6, 95, -31], [-2.6, 90.5, -35.500], [-2.6, 83, -37], [-2.6, 81.8, -42], [-2.6, 84.5, -48], [-2.6, 88, -53], [-2.6, 87, -57], [-2.6, 82, -59.500], [-2.6, 85.5, -63], [-2.6, 86, -68], [-2.6, 80, -73], [-2.6, 78.5, -79], [-2.6, 80.5, -87], [-2.6, 78, -95], [-2.6, 68, -102], [-2.6, 50, -103], [-2.6, 30, -101], [-2.6, 22, -108], [-2.6, 20, -128], [-2.6, 22, -150]]);
  const HC = G.curve3(HEAD, 6);
  const NOSE = G.curve3([[-6, 86, -36], [-6, 78, -24], [-6, 66, -10], [-6, 54, 0], [-6, 46, 8]], 12), BULB = G.curve3([[-6, 46, 8], [-6.5, 38, 13], [-8, 24, 14.5], [-10, 10, 16], [-13, -2, 18], [-19, -9, 20]], 12), LIP = G.curve3([[-14, 83, -58], [-24, 66, -46], [-30, 42, -28], [-28, 18, -10], [-24, -6, 3], [-22, -14, 6]], 14), SKULL = G.curve3([[-22, -14, 6], [-28, -4, 7], [-32, 8, 8], [-34, 16, 11]], 12);
  const LIMB = [{ paint: [{ r: 'entorhinal_l', color: 'crimson' }], lesions: [{ region: 'amygdala_l' }] }, { paint: [{ r: 'entorhinal_l', color: 'crimson' }, { r: 'parahippocampal_l', color: 'crimson' }], lesions: [{ region: 'amygdala_l' }, { region: 'hippocampus_l' }] }, { paint: [{ r: 'entorhinal_l', color: 'crimson' }, { r: 'parahippocampal_l', color: 'crimson' }, { r: 'temporalpole_l', color: 'crimson' }, { r: 'inferiortemporal_l', color: 'crimson', a: .75 }], lesions: [{ region: 'amygdala_l' }, { region: 'hippocampus_l' }] }, { paint: [{ r: 'entorhinal_l', color: 'crimson' }, { r: 'parahippocampal_l', color: 'crimson' }, { r: 'temporalpole_l', color: 'crimson' }, { r: 'inferiortemporal_l', color: 'crimson', a: .75 }, { r: 'orbitofrontal_l', color: 'crimson', a: .75 }], lesions: [{ region: 'amygdala_l' }, { region: 'hippocampus_l' }, { region: 'insula_l' }] }, { paint: [{ r: 'entorhinal_l', color: 'crimson' }, { r: 'parahippocampal_l', color: 'crimson' }, { r: 'temporalpole_l', color: 'crimson' }, { r: 'inferiortemporal_l', color: 'crimson', a: .75 }, { r: 'orbitofrontal_l', color: 'crimson', a: .75 }, { r: 'rostralanteriorcingulate_l', color: 'crimson', a: .85 }, { r: 'caudalanteriorcingulate_l', color: 'crimson', a: .85 }], lesions: [{ region: 'amygdala_l' }, { region: 'hippocampus_l' }, { region: 'insula_l' }] }];
  const CORE = { hemi_l: { glass: 1 }, hemi_r: { glass: 1, a: .12 }, cerebellum: { glass: 1, a: .5 }, brainstem: { glass: 1, a: .7 } };
  const B2 = { show: CORE, camera: { az: -84, el: 3, zoom: .78, pan: [-.045, .02] }, rl: false, alt: 'A glass head seen from its left side with two dotted paths from the face to the brain', steps: LIMB.concat([Object.assign({ show: Object.assign({ putamen: { glass: 0, color: 'navy' }, caudate: { glass: 0, color: 'navy' } }, CORE), camera: { az: -22, el: 6, zoom: 1.12, pan: [0, 0] }, rl: true }, {})]) };
  const NAMES = [['amygdala and\nolfactory cortex', [-21, -11, 20], 492], ['hippocampus', [-23, -32, 28], 408], ['temporal tip\nand lower gyri', [-46, -22, 8], 316], ['insula and orbital\nfrontal cortex', [-38, 2, 38], 164], ['cingulate cortex', [-5, 24, 54], 78]];
  G.define('route', {
    wide: [1456, 560], steps: 4, clip: true,
    aria: 'A glass head seen from its left side. Two dotted paths lead from the face to the brain, then parts of the brain light up one after another.',
    build(x) {
      const D = x.D = {}, W = 900, st = D.s = G.stage3d(x, { x: 0, y: 0, w: W, h: 560, b3: B2, crop: true }), ov = st.ov; D.k = 0;
      D.head = S('g', { class: 'hs-f' }, ov); D.under = S('g', { class: 'hs-f' }, st.un); D.fill = S('path', { fill: mix(C.g1, C.white, .45) }, D.under); D.ear = S('path', { fill: 'none', stroke: mix(C.g3, C.white, .25), 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, D.under); D.hd = S('path', { fill: 'none', stroke: C.slate, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, D.head); D.eye = S('g', null, D.head); S('path', { d: 'M-13 1C-8 -8 4 -9 15 -3M-13 1C-8 7 0 8 9 5M-11 -6C-14 -3 -14 4 -11 7', fill: 'none', stroke: C.slate, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, D.eye); S('ellipse', { cx: -9, cy: 0, rx: 2.6, ry: 4.8, fill: C.slate }, D.eye); S('path', { d: 'M-17 -24C-7 -32 10 -32 23 -24', fill: 'none', stroke: C.g3, 'stroke-width': 4, 'stroke-linecap': 'round' }, D.eye);
      const road = (a, b, c) => { const e = S('path', { fill: 'none', stroke: c, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-dasharray': '1 9' }, ov), pts = a.concat(b), dots = [0, 1, 2, 3].map(() => S('circle', { r: 7.5, fill: C.crimson, stroke: C.white, 'stroke-width': 2 }, ov)); return { e, pts, dots, c }; };
      D.r1 = road(NOSE, BULB, C.crimsonD); D.r2 = road(LIP, SKULL, C.crimsonD);
      D.gang = S('ellipse', { rx: 13, ry: 9, fill: mix(C.lav, C.white, .15), stroke: mix(C.lav, C.navy, .5), 'stroke-width': 2.4 }, ov);
      D.lb = {}; const lab = (k, P, X, Y, s, a, c) => { const g = S('g', { class: 'hs-f' }, ov), l = S('path', { class: 'hs-lead' }, g), t = G.text(g, X, Y, s, { c: c || 'b', a, lh: 25 }); D.lb[k] = { g, l, P, X, Y, a, t }; };
      lab('lip', [-14, 83, -58], 4, 470, 'the lip:\na cold sore', 'start'); lab('nose', [-6, 60, -5], 4, 300, 'lining of the nose', 'start'); lab('gang', [-22, -14, 6], 672, 452, 'trigeminal ganglion:\nbetween cold sores the\nvirus sleeps here', 'start'); lab('bulb', [-7, 36, 13], 4, 232, 'olfactory tract', 'start');
      D.nm = NAMES.map((q, i) => { const g = S('g', { class: 'hs-f' }, ov); const l = S('path', { class: 'hs-lead', style: 'stroke:' + C.crimsonD }, g), Y = q[2], t = G.text(g, 700, Y, q[0], { c: 'b', fill: C.crimsonD, lh: 24 }); void i; return { g, l, P: q[1], X: 692, Y, t }; });
      st.add(t => {
        const n = x.n, d = st.path(HC); D.hd.setAttribute('d', d); D.fill.setAttribute('d', d ? d + 'Z' : ''); const q = (P, e) => { const a = st.path(P); if (a) e.setAttribute('d', a); }; q(G.curve3([[-2.6, -14, -6], [-2.6, -12, 6], [-2.6, -18, 18], [-2.6, -30, 21], [-2.6, -40, 12], [-2.6, -40, -4], [-2.6, -33, -18], [-2.6, -25, -30], [-2.6, -17, -34], [-2.6, -12, -28], [-2.6, -13, -16]], 8).concat(G.curve3([[-2.6, -13, -16], [-2.6, -20, -14], [-2.6, -22, -6], [-2.6, -30, -2], [-2.6, -33, 8], [-2.6, -26, 13], [-2.6, -19, 9]], 6)), D.ear); { const e = st.p([-2.6, 66, -1]); if (e) D.eye.setAttribute('transform', 'translate(' + r1(e[0]) + ' ' + r1(e[1]) + ')'); }
        const g = st.p([-22, -14, 6]); if (g) { D.gang.setAttribute('cx', r1(g[0])); D.gang.setAttribute('cy', r1(g[1])); }
        [[D.r1, n >= 1, n >= 2 && n < 4], [D.r2, n >= 1, false]].forEach((z, k) => { const R = z[0], op = !z[1] || n === 4 ? 0 : k === 1 && n >= 2 ? .22 : 1; R.e.style.opacity = op; if (z[1]) R.e.setAttribute('d', st.path(R.pts)); R.dots.forEach((c, i) => { const run = z[1] && (n === 1 || (n === 2 && k === 0) || (n === 3 && k === 0)); c.style.opacity = run ? 1 : 0; if (!run) return; const f = ((t * .13 + i / 4) % 1), L = R.pts, a = st.p(L[Math.floor(f * (L.length - 1))]); if (a) { c.setAttribute('cx', r1(a[0])); c.setAttribute('cy', r1(a[1])); } }); });
        Object.keys(D.lb).forEach(k => { const l = D.lb[k], a = st.p(l.P); if (a) l.l.setAttribute('d', 'M' + r1(k === 'gang' ? l.X - 8 : l.X + (k === 'lip' ? 112 : G.textW(l.t.textContent, 20, true) + 8)) + ' ' + (l.Y - 7) + 'L' + r1(a[0]) + ' ' + r1(a[1])); });
        D.nm.forEach(l => { const a = st.p(l.P); if (a) l.l.setAttribute('d', 'M' + r1(l.X) + ' ' + (l.Y - 7) + 'L' + r1(a[0]) + ' ' + r1(a[1])); });
      });
      /* the words */
      const svg = x.svg, X = 944; D.t = [['Half of us carry it', '47.8% of people aged 14 to 49 in the United States had antibodies against this virus in 2015 and 2016 [@McQuillan2018]. The pale scar on her lip says nothing about her brain.'], ['Two roads have been proposed', 'Up the nerves of smell, through the sieve at the roof of the nose. Or back along the trigeminal nerve to the floor of the skull.'], ['What the autopsies showed', 'In 29 people who died, the virus was in the olfactory tracts and was not found along the trigeminal path [@Esiri1982].'], ['The basal ganglia stay dark', 'Navy: putamen and caudate, a few millimeters from the insula. Nobody knows why they are spared.']].map((q, i) => { const d = H('div', { class: 'hs-f', style: 'position:absolute;left:' + r1(X / 14.56 * 10) / 10 + '%;width:' + r1(512 / 14.56 * 10) / 10 + '%;top:' + r1((12 + i * 138) / 5.6 * 10) / 10 + '%;border-top:1.5px solid ' + C.hair + ';padding-top:.5em', html: '<p style="margin:0 0 .25em;font-weight:700;font-size:1.1em;color:' + C.navy + '">' + q[0] + '</p><p style="margin:0;font-size:.95em;line-height:1.32">' + G.cite(q[1]) + '</p>' }, x.box); return d; }); void svg;
      x.keep = () => x.loop((t, dt) => st.draw(t, dt));
    },
    run(x, n, how) {
      const D = x.D, st = D.s, B = [0, 0, 0, 5, 6]; void B; ['lip', 'gang'].forEach(k => { D.lb[k].g.style.opacity = n <= 1 ? 1 : n === 2 ? .35 : 0; }); ['nose', 'bulb'].forEach(k => { D.lb[k].g.style.opacity = n === 1 || n === 2 ? 1 : 0; }); D.gang.style.opacity = n < 2 ? 1 : n === 4 ? 0 : .35;
      D.t.forEach((d, i) => { d.style.opacity = n >= i ? (n === i || (n === 3 && i === 2) ? 1 : .4) : 0; if (n === 3 && i === 3) d.style.opacity = 0; }); D.t[2].style.opacity = n === 2 || n === 3 ? 1 : n > 3 ? .4 : 0; D.t[3].style.opacity = n === 4 ? 1 : 0;
      D.nm.forEach(l => { l.g.style.opacity = n === 3 ? 1 : 0; }); D.head.style.opacity = D.under.style.opacity = n === 4 ? 0 : 1;
      if (n < 3) st.step(0); else if (n === 3) { if (how) { D.nm.forEach(l => { l.g.style.opacity = 0; }); [1, 2, 3, 4, 5].forEach((k, i) => x.later(200 + i * 1100, () => { st.step(k); D.nm[i].g.style.opacity = 1; })); } else st.step(5); } else st.step(6);
      st.draw(0); x.keep();
      x.cap(['This virus is the one behind cold sores. Most of its carriers never have more than that. <b>How does it get from a lip into the brain?</b>',
        'Both roads end at the floor of the skull, under the frontal and temporal lobes. <b>Which one did it take?</b>',
        'An autopsy shows where the virus is, and not which way it came. Still, the nerves of smell fit better.',
        '<b>From there it spreads through one connected system</b>, the limbic system, more on one side than on the other. These are the places her examination pointed to, and the places her MRI showed.',
        '<b>That border is a clue you can use.</b> A blocked middle cerebral artery takes the insula and the putamen together. This virus stops at the line between them.'][n]);
    },
    destroy(x) { if (x.D && x.D.s) x.D.s.destroy(); }
  });
})();
/* ================================================================ hsv-window
   The CT of Sunday and the CT of Tuesday at the same height, first in the usual window, then in a narrow one; the CT numbers behind the grays; the two requests.
   Pictures: work/hsv/r1/ct_pics2.py (img/ctm2_temp*.webp, img/ct_temp*.webp, one frame). CT numbers measured in the cortex of the changed area: healthy 41, Day −2 38, Day 0 35 (work/hsv/r1/ct/ct_days.log). */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-window']) return;
  const S = G.S, C = G.C, r1 = G.r1, lerp = G.lerp;
  const PW = 430, PH = 520, PY = 36, XB = 462, XR = 944, WR = 512, HU = [['healthy cortex', 41], ['hers, Sunday', 38], ['hers, Tuesday', 35]], TIP = [282, 230];
  const gray = (v, w) => { const g = Math.round(255 * G.clamp((v - (w[0] - w[1] / 2)) / w[1], 0, 1)); return 'rgb(' + g + ',' + g + ',' + g + ')'; };
  G.define('window', {
    wide: [1456, 560], steps: 3,
    aria: 'Two CT scans of the same level, from Sunday and from Tuesday, first in the usual window and then in a narrow one, beside a scale that shows which grays the window spends on brain tissue.',
    build(x) {
      const D = x.D = { im: [], ar: [] }, svg = x.svg;
      [['Sunday, 19:20', 'read as normal', 0, 'img/ctm2_temp'], ['Tuesday, 15:20', '', XB, 'img/ct_temp']].forEach(q => {
        G.text(svg, q[2], 24, q[0], { c: 'm' }); if (q[1]) G.text(svg, q[2] + PW, 24, q[1], { c: 's', a: 'end' });
        S('rect', { x: q[2], y: PY, width: PW, height: PH, fill: '#000' }, svg);
        const im = (f, on) => { const e = S('image', { x: q[2], y: PY, width: PW, height: PH, preserveAspectRatio: 'xMidYMid slice', class: 'hs-f' }, svg); e.setAttribute('href', G.url(f + '.webp')); e.style.opacity = on; return e; };
        D.im.push([im(q[3], 1), im(q[3] + '_narrow', 0)]);
        const g = x.g(svg), tx = q[2] + TIP[0], ty = PY + TIP[1], a = Math.atan2(-74, -92), sx = tx + 98, sy = ty + 79; [['#000', 9], ['#FFF', 4.6]].forEach(k => { S('path', { d: 'M' + r1(sx) + ' ' + r1(sy) + 'L' + r1(tx + 16) + ' ' + r1(ty + 13), stroke: k[0], 'stroke-width': k[1], 'stroke-linecap': 'round' }, g); }); S('path', { d: G.head(tx + 4, ty + 3, a, 26, 10), fill: '#FFF', stroke: '#000', 'stroke-width': 2, 'paint-order': 'stroke' }, g); D.ar.push(g);
        G.text(svg, q[2] + 12, PY + PH - 14, 'R', { c: 'b', fill: '#FFFFFF' }); G.text(svg, q[2] + PW - 12, PY + PH - 14, 'L', { c: 'b', fill: '#FFFFFF', a: 'end' });
      });
      /* the scale: CT numbers 0 to 80 */
      const X = v => XR + v / 80 * WR; D.t = G.text(svg, XR, 24, 'The usual window', { c: 'm' }); G.text(svg, XR, 62, 'CT number, in Hounsfield units', { c: 's' });
      const gid = G.uid('w'), lg = S('linearGradient', { id: gid }, x.defs); D.st = [0, 1].map(i => S('stop', { offset: i, 'stop-color': i ? '#FFF' : '#000' }, lg));
      S('rect', { x: XR, y: 78, width: WR, height: 34, fill: 'url(#' + gid + ')', stroke: C.g3, 'stroke-width': 1.5 }, svg); [0, 20, 40, 60, 80].forEach(v => { S('path', { d: 'M' + r1(X(v)) + ' 112v8', stroke: C.navy, 'stroke-width': 2 }, svg); G.text(svg, X(v), 142, String(v), { a: v ? v === 80 ? 'end' : 'middle' : null, c: 's' }); });
      D.sw = HU.map((q, i) => { const px = XR + i * 176, r = S('rect', { x: px, y: 176, width: 160, height: 92, fill: gray(q[1], [40, 80]), class: 'hs-c' }, svg); G.text(svg, px, 296, q[0], {}); G.text(svg, px, 324, String(q[1]), { c: 'b' }); return { r, v: q[1] }; });
      D.set = k => { const lo = lerp(0, 17.5, k), hi = lerp(80, 52.5, k); D.st[0].setAttribute('offset', r1(lo / 80 * 1000) / 1000); D.st[1].setAttribute('offset', r1(hi / 80 * 1000) / 1000); D.sw.forEach(q => q.r.setAttribute('fill', gray(q.v, [(lo + hi) / 2, hi - lo]))); };
      /* the two requests */
      D.rq = x.g(svg); G.text(D.rq, XR, 384, 'What the reader was asked', { c: 'm' }); G.text(D.rq, XR, 418, 'Sunday', { c: 's' }); G.text(D.rq, XR + 96, 418, '“Altered mental status, UTI.”', {});
      S('path', { d: 'M' + XR + ' 434H1456', stroke: C.hair, 'stroke-width': 1.5 }, D.rq); G.text(D.rq, XR, 464, 'Tuesday', { c: 's' }); G.text(D.rq, XR + 96, 464, '“Fluent aphasia, memory loss, right upper field loss, right drift. Left temporal lesion?”', { w: 416, lh: 28 });
    },
    run(x, n, how) {
      const D = x.D; D.im.forEach(q => { q[1].style.opacity = n > 0 ? 1 : 0; }); D.t.textContent = n ? 'A narrow window' : 'The usual window'; D.ar.forEach(g => x.show(g, n > 1)); x.show(D.rq, n > 2);
      if (how && n === 1) x.tween(900, D.set); else D.set(n ? 1 : 0);
      x.cap(['<b>Two days apart, the same height, the window that everybody uses.</b> Her left is on the right of the screen. Is one temporal lobe darker than the other?',
        '<b>The screen now spends all its grays on 35 units in place of 80.</b> The two scans have not changed. Tissue that differs by a few units now looks different.',
        '<b>The left temporal lobe is too dark, on Tuesday and already on Sunday.</b> A swollen cortex holds more water: 41 units when healthy, 38 on Sunday, 35 on Tuesday.',
        '<b>The better scan began with a better request.</b> A radiologist looks where you point. Send a side, a lobe, and what the patient can no longer do.'][n]);
    }
  });
})();
/* ================================================================ hsv-acyclovir, two parts
   part "cell" (default): the drug meets two cells; the enzyme of the virus puts on the first phosphate; the cell adds two more; the chain of viral DNA takes the drug for a letter and stops.
   part "kidney": one tubule on her Days 1 to 9; the flow falls, the drug comes out of solution, the flow returns.
   Elion 1982: only the enzyme of the virus does the first step, 40 to 100 times more active drug in infected cells, the polymerase is stopped. Label: 2.5 mg/mL dissolves at 37 °C, one hour, water.
   Her numbers: flowsheet fs-io in case.js. The strength in the tubule is arithmetic for teaching: at the peak about 100 mg an hour leave through the kidneys, divided by the urine of that hour. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-acyclovir']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp, clamp = G.clamp;
  const BL = mix(C.blue, C.white, .18), BLd = mix(C.blue, C.navy, .55), LV = mix(C.lav, C.white, .25), LVd = mix(C.lav, C.navy, .5);
  /* the drug: the double ring of the letter G in blue, an open tail where the sugar ring should be; n phosphates on the tail. About 46 units wide */
  const hexa = 'M-20 -6.500L-11 -11.700L-2 -6.500V3.900L-11 9.100L-20 3.900Z', penta = 'M-2 -6.500L8.100 -9.300L14 -1.300L8.100 6.700L-2 3.900Z';
  const base = (g, letter) => { S('path', { d: hexa + penta, fill: letter ? mix(C.g2, C.white, .1) : BL, stroke: letter ? C.slate : BLd, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); S('path', { d: 'M-16.500 -4.500V2M-11 5.600L-5.500 2.300', stroke: letter ? C.slate : C.white, 'stroke-width': 1.5, fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, g); };
  const phos = (g, x, y, r) => { const q = S('g', { class: 'hs-c' }, g); S('circle', { cx: x, cy: y, r: r || 6.4, fill: LV, stroke: LVd, 'stroke-width': 1.7 }, q); return q; };
  const drug = (parent, x, y, k, n) => { const g = S('g', { transform: 'translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (k || 1) + ')' }, parent); S('path', { d: 'M8.100 6.700L11 14.500L19.500 16.500L23 24', stroke: BLd, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); base(g); const P = [0, 1, 2].map(i => { const q = phos(g, 29 + i * 12.6, 29 + i * 1.500); q.style.opacity = i < n ? 1 : 0; return q; }); return { g, P, to: (a, b, r) => g.setAttribute('transform', 'translate(' + r1(a) + ' ' + r1(b) + ') scale(' + (k || 1) + ')' + (r ? ' rotate(' + r1(r) + ')' : '')), set: m => P.forEach((q, i) => { q.style.opacity = i < m ? 1 : 0; }) }; };
  G.drug = drug;
  const shade = (x, c0, c1) => { const id = G.uid('g'), g = S('radialGradient', { id, cx: .44, cy: .4, r: .72 }, x.defs); S('stop', { offset: 0, 'stop-color': c0 }, g); S('stop', { offset: 1, 'stop-color': c1 }, g); return 'url(#' + id + ')'; };
  /* a nerve cell: body with short arms, cut at the edge of the frame */
  const CELL = [[18, 170], [70, 178], [118, 128], [136, 66], [196, 40], [228, -6], [262, 34], [360, 26], [470, 30], [520, -4], [548, 42], [606, 84], [634, 150], [690, 176], [640, 208], [628, 280], [676, 338], [604, 342], [560, 392], [480, 420], [462, 470], [424, 430], [330, 440], [236, 428], [196, 474], [184, 418], [120, 372], [92, 304], [22, 316], [66, 258], [66, 220]];
  const cell = (x, parent, ox, oy, ill) => {
    const g = S('g', { transform: 'translate(' + ox + ' ' + oy + ')' }, parent), d = G.spline(CELL, true, .92), f = shade(x, mix(C.g1, C.white, .62), mix(C.g1, C.g2, .28));
    S('path', { d, fill: f, stroke: C.slate, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); S('path', { d, fill: 'none', stroke: C.white, 'stroke-width': 5, opacity: .55, transform: 'translate(6 5) scale(.982 .980)' }, g);
    /* folded membranes, power plants */
    [[118, 250, 0], [560, 230, 1], [300, 388, 2]].forEach(q => { let e = ''; for (let i = 0; i < 3; i++) e += 'M' + (q[0] + i * 12) + ' ' + (q[1] - 34 + i * 4) + 'c10 12 -8 22 2 34c10 12 -8 22 2 34'; S('path', { d: e, fill: 'none', stroke: mix(C.g3, C.white, .25), 'stroke-width': 3, 'stroke-linecap': 'round' }, g); });
    [[178, 108, -24], [548, 128, 30], [150, 340, 34], [524, 356, -22]].forEach(q => { const m = S('g', { transform: 'translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')' }, g); S('path', { d: 'M-26 0C-26 -16 26 -16 26 0C26 16 -26 16 -26 0Z', fill: mix(C.band, C.hair, .3), stroke: mix(C.hair, C.slate, .6), 'stroke-width': 2 }, m); S('path', { d: 'M-18 -6C-14 6 -10 6 -8 -8C-4 8 0 8 3 -9C7 8 11 7 14 -7', fill: 'none', stroke: mix(C.hair, C.slate, .5), 'stroke-width': 1.7, 'stroke-linecap': 'round' }, m); });
    const nf = shade(x, ill ? mix(C.crimson, C.white, .86) : mix(C.sky, C.white, .72), ill ? mix(C.crimson, C.white, .74) : mix(C.sky, C.g2, .5)); S('path', { d: G.spline([[250, 214], [272, 150], [336, 124], [402, 142], [434, 204], [420, 276], [360, 312], [290, 296]], true), fill: nf, stroke: ill ? mix(C.crimsonD, C.slate, .35) : C.slate, 'stroke-width': 2.4 }, g);
    if (!ill) S('path', { d: 'M286 214c18 -34 34 30 52 -4s36 26 58 -6M300 258c14 -20 30 18 46 -2s30 14 44 -4M306 172c12 -14 26 12 40 -2s26 10 36 0', fill: 'none', stroke: mix(C.slate, C.white, .15), 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    else [[296, 184], [342, 162], [390, 190], [312, 236], [362, 218], [404, 244], [340, 278]].forEach((q, i) => virus(g, q[0], q[1], i % 3 ? 15 : 17));
    return g;
  };
  const virus = (g, x, y, r) => { const q = S('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + r / 17 + ')' }, g), h = [0, 1, 2, 3, 4, 5].map(i => [17 * Math.sin(i * Math.PI / 3), -17 * Math.cos(i * Math.PI / 3)]); S('path', { d: G.poly(h, true), fill: mix(C.crimson, C.white, .45), stroke: C.crimsonD, 'stroke-width': 2, 'stroke-linejoin': 'round' }, q); S('path', { d: 'M0 -9L7.800 4.500H-7.800ZM0 -17V-9M14.700 8.500L7.800 4.500M-14.700 8.500L-7.800 4.500M14.700 -8.500L0 -9M-14.700 -8.500L0 -9M0 17L7.800 4.500M0 17L-7.800 4.500M14.700 -8.500L7.800 4.500M-14.700 -8.500L-7.800 4.500', stroke: C.crimsonD, 'stroke-width': 1.1, fill: 'none', opacity: .75 }, q); return q; };
  /* an enzyme: a rounded body with a notch at its left that holds the tail */
  const enzyme = (parent, x, y, k, fill, ink, txt) => { const g = S('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + k + ')' }, parent); S('path', { d: G.spline([[-34, -30], [-10, -48], [28, -46], [52, -20], [52, 18], [30, 44], [-8, 48], [-36, 32], [-30, 14], [-8, 8], [-6, -6], [-28, -12]], true, .85), fill, stroke: ink, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g); S('path', { d: 'M4 -36C20 -38 34 -28 40 -14', fill: 'none', stroke: C.white, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .45 }, g); void txt; return g; };

  /* ---------------------------------------------------------------- the two cells and the chain */
  const cellPart = {
    H: 510, steps: 5,
    build(x) {
      const D = x.D = {}, svg = x.svg, OY = 34; D.two = x.g(svg); D.c0 = cell(x, D.two, 0, OY, false); D.c1 = cell(x, D.two, 752, OY, true);
      G.text(D.two, 0, 26, 'A healthy cell', { c: 'm' }); G.text(D.two, 752, 26, 'A cell with the virus in it', { c: 'm', fill: C.crimsonD });
      /* the drug, explained */
      const LEAD = (g, a, b) => S('path', { d: 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], class: 'hs-lead' }, g);
      /* free drug in both cells: positions relative to the cell */
      const FREE = [[108, 196], [214, 90], [196, 372], [470, 118], [500, 290], [420, 356], [330, 74], [96, 296], [560, 176]]; D.f0 = FREE.map((q, i) => drug(D.two, q[0], q[1] + OY, 1.12, 0)); D.f1 = FREE.map((q, i) => drug(D.two, 752 + q[0], q[1] + OY, 1.12, 0));
      /* gatekeeper */
      D.tk = x.g(D.two); enzyme(D.tk, 752 + 196, OY + 236, 1.12, mix(C.crimson, C.white, .5), C.crimsonD); LEAD(D.tk, [752 + 186, OY + 292], [752 + 118, OY + 424]); G.text(D.tk, 752, OY + 446, 'the virus’s own\nenzyme takes it', { c: 'b x' });
      D.hk = x.g(D.two); enzyme(D.hk, 196, OY + 236, 1.12, mix(C.g2, C.white, .2), C.slate); LEAD(D.hk, [186, OY + 292], [118, OY + 424]); G.text(D.hk, 0, OY + 446, 'her own enzyme\nlets it pass', { c: 'b', fill: C.slate });
      D.k2 = x.g(D.two); enzyme(D.k2, 752 + 540, OY + 232, .82, mix(C.g2, C.white, .2), C.slate); enzyme(D.k2, 752 + 400, OY + 376, .82, mix(C.g2, C.white, .2), C.slate); 
      /* the active form piling up */
      const r = G.rng(12), poly = G.sample(CELL, 6, true), inside = (X, Y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const p = poly[i], q = poly[j]; if ((p[1] > Y) !== (q[1] > Y) && X < (q[0] - p[0]) * (Y - p[1]) / (q[1] - p[1]) + p[0]) c = !c; } return c; }, far = (X, Y, L) => L.every(q => Math.hypot(q[0] - X, (q[1] - Y) * (q[3] || 1)) > q[2]); D.act = []; const AP = [], NO = [[342, 218, 112], [196, 232, 74], [540, 232, 62], [400, 376, 62], [196 - 48, 218, 60]];
      for (let t = 0; t < 4000 && AP.length < 24; t++) { const X = 60 + r() * 580, Y = 30 + r() * 410; if (inside(X - 26, Y - 14) && inside(X + 62, Y + 40) && inside(X + 62, Y - 6) && inside(X - 20, Y + 34) && far(X + 18, Y + 14, NO) && far(X, Y, AP)) AP.push([X, Y, 62, 1.7]); } AP.forEach(q => D.act.push(drug(D.two, 752 + q[0], OY + q[1], .96, 3)));
      D.n = x.g(D.two); G.text(D.n, 752 + 704, 26, '40 to 100 times as much', { a: 'end', c: 'm', fill: C.navy }); D.n0 = x.g(D.two); G.text(D.n0, 690, 26, 'hardly any', { a: 'end', c: 'm', fill: C.slate });
      D.key = x.g(D.two); D.kd = drug(D.key, 706, 92, 2.5, 0); G.text(D.key, 716, 54, 'acyclovir', { a: 'middle', c: 'b', fill: BLd });
      /* ---- the chain, large */
      D.ch = x.g(svg); const Y0 = 168, Y1 = 300, SX = i => 150 + i * 158, T = 'TACGACTC', N_ = 'ATGCTGAG'; D.SX = SX; G.text(D.ch, 0, 28, 'The virus copies its DNA', { c: 'm' });
      const drop = (g, X, y, l, up, c) => { S('path', { d: up ? 'M' + (X - 30) + ' ' + y + 'V' + (y - 44) + 'H' + (X - 12) + 'L' + X + ' ' + (y - 58) + 'L' + (X + 12) + ' ' + (y - 44) + 'H' + (X + 30) + 'V' + y + 'Z' : 'M' + (X - 30) + ' ' + y + 'V' + (y + 58) + 'H' + (X - 12) + 'L' + X + ' ' + (y + 44) + 'L' + (X + 12) + ' ' + (y + 58) + 'H' + (X + 30) + 'V' + y + 'Z', fill: c || mix(C.g2, C.white, .35), stroke: C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g); G.text(g, X, up ? y - 14 : y + 34, l, { a: 'middle', c: 'b', size: 28, fill: C.navy }); };
      S('path', { d: 'M40 ' + (Y0 - 34) + 'H1416', stroke: mix(C.slate, C.white, .2), 'stroke-width': 16, 'stroke-linecap': 'round' }, D.ch); S('path', { d: 'M40 ' + (Y0 - 34) + 'H1416', stroke: mix(C.g2, C.white, .35), 'stroke-width': 11, 'stroke-linecap': 'round' }, D.ch); D.pol = S('g', null, D.ch); T.split('').forEach((l, i) => { S('path', { d: 'M' + SX(i) + ' ' + (Y0 - 28) + 'V' + (Y0 + 2), stroke: C.slate, 'stroke-width': 4 }, D.ch); drop(D.ch, SX(i), Y0, l, false); });
      G.text(D.ch, 1456, 104, 'the old strand', { a: 'end', c: 's' }); D.nw = G.text(D.ch, 1456, Y1 + 10, 'the new strand', { a: 'end', c: 's' });
      /* the enzyme that copies */
      S('path', { d: G.spline([[-150, -70], [-120, -170], [-20, -196], [90, -176], [140, -96], [146, 20], [120, 122], [30, 158], [-90, 144], [-146, 70]], true), fill: mix(C.lav, C.white, .55), 'fill-opacity': .5, stroke: LVd, 'stroke-width': 2.4 }, D.pol); D.polT = G.text(D.ch, 0, 0, 'the copying enzyme', { a: 'middle', c: 'b', fill: LVd });
      /* a letter with its hook: sugar ring and hook to the right, eye to the left */
      const unit = (l, own) => { const g = x.g(D.ch), m = S('g', null, g), hook = S('g', { class: 'hs-c' }, m); S('path', { d: 'M0 -10V-34', stroke: C.slate, 'stroke-width': 4 }, m); const fill = own ? BL : mix(C.g2, C.white, .35); S('path', { d: 'M-30 -34V-78H-12L0 -92L12 -78H30V-34Z', fill, stroke: own ? BLd : C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, m); S('text', { x: 0, y: -48, 'text-anchor': 'middle', class: 'hs-t hs-b', style: 'font-size:28px;fill:' + (own ? C.white : C.navy), text: l }, m);
        if (own) S('path', { d: 'M0 -10L-16 4L-10 20L-26 30', stroke: BLd, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, m); else { S('path', { d: 'M0 -14L23 3L14 30H-14L-23 3Z', fill: C.white, stroke: C.slate, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, m); }
        phos(m, -44, 32, 12); S('path', { d: own ? 'M-33 32L-26 30' : 'M-33 30L-15 22', stroke: C.slate, 'stroke-width': 3.4 }, m); if (!own) S('path', { d: 'M15 24C34 26 60 22 68 36C74 50 60 60 50 52', fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round' }, hook); return { g, m, hook, to: (X, Y, a) => m.setAttribute('transform', 'translate(' + r1(X) + ' ' + r1(Y) + ')' + (a ? ' rotate(' + r1(a) + ')' : '')) }; };
      D.u = N_.split('').slice(0, 7).map((l, i) => unit(i === 5 ? 'G' : l, i === 5)); D.Yc = Y1 + 34; D.u.forEach((u, i) => u.to(SX(i), D.Yc));
      D.mark = x.g(D.ch); { const X = SX(5); S('path', { d: 'M' + (X + 30) + ' ' + (D.Yc + 38) + 'L' + (X + 74) + ' ' + (D.Yc + 92), class: 'hs-lead', style: 'stroke:' + C.crimsonD }, D.mark); G.text(D.mark, X + 80, D.Yc + 112, 'no hook here', { c: 'm', fill: C.crimsonD }); G.text(D.mark, X + 80, D.Yc + 140, 'the chain ends', { c: 's', fill: C.crimsonD }); }
      D.hint = x.g(D.ch); { const X = SX(1); S('path', { d: 'M' + (X + 56) + ' ' + (D.Yc + 60) + 'L' + (X + 30) + ' ' + (D.Yc + 92), class: 'hs-lead' }, D.hint); G.text(D.hint, X + 40, D.Yc + 114, 'a hook for the next letter', { a: 'end', c: 'b', fill: C.navy }); }
      D.lab5 = x.g(D.ch); G.text(D.lab5, SX(5) - 24, D.Yc + 112, 'acyclovir', { a: 'end', c: 'm', fill: BLd }); G.text(D.lab5, SX(5) - 24, D.Yc + 140, 'in the place of a G', { a: 'end', c: 's' });
      D.home = q => [[108, 196], [214, 90], [196, 372], [470, 118], [500, 290], [420, 356], [330, 74], [96, 296], [560, 176]][q];
      D.polAt = X => { D.pol.setAttribute('transform', 'translate(' + r1(X) + ' ' + (Y1 - 36) + ')'); D.polT.setAttribute('x', r1(X)); D.polT.setAttribute('y', 52); };
      D.OY = OY;
    },
    run(x, n, how) {
      const D = x.D, OY = D.OY, cells = n <= 2, S0 = 752; x.show(D.two, cells); x.show(D.ch, !cells); x.show(D.tk, n >= 1); x.show(D.hk, n >= 1); x.show(D.k2, n === 2); x.show(D.n, n === 2); x.show(D.n0, n === 2);
      const rest = () => { D.f0.forEach((f, i) => { const h = D.home(i); f.set(0); f.g.style.opacity = 1; f.to(h[0], h[1] + OY); }); D.f1.forEach((f, i) => { const h = D.home(i); f.set(n === 1 && i < 4 ? 1 : 0); f.to(S0 + h[0], h[1] + OY); f.g.style.opacity = n === 2 ? 0 : 1; }); }; rest(); D.act.forEach(a => { a.g.style.opacity = n === 2 ? 1 : 0; });
      /* the drug whose tail sits in the notch */
      const N0 = [196 - 72, OY + 206], a = D.f0[0], b = D.f1[0];
      if (n === 1) { if (how) { const h = D.home(0); D.f1.forEach(f => f.set(0)); x.tween(900, t => { a.to(lerp(h[0], N0[0], t), lerp(h[1] + OY, N0[1], t)); b.to(S0 + lerp(h[0], N0[0], t), lerp(h[1] + OY, N0[1], t)); }); x.later(1250, () => b.set(1)); x.later(1300, () => x.tween(800, t => { a.to(lerp(N0[0], 96, t), lerp(N0[1], OY + 132, t), -30 * t); })); [1, 2, 3].forEach((k, i) => x.later(1900 + i * 420, () => D.f1[k].set(1))); } else { a.to(96, OY + 132, -30); b.to(S0 + N0[0], N0[1]); b.set(1); } }
      if (n === 2) { if (how) { D.act.forEach((q, i) => { q.g.style.opacity = 0; x.later(300 + i * 130, () => { q.g.style.opacity = 1; }); }); D.f1.forEach((f, i) => { f.g.style.opacity = 1; f.set(1); x.later(250 + i * 90, () => { f.set(3); }); x.later(500 + i * 130, () => { f.g.style.opacity = 0; }); }); } b.to(S0 + N0[0], N0[1]); a.to(96, OY + 132, -30); }
      if (cells) { D.kd.set(how ? (n ? (n === 1 ? 0 : 1) : 0) : [0, 1, 3][n]); if (how && n === 1) x.later(1250, () => D.kd.set(1)); if (how && n === 2) { x.later(600, () => D.kd.set(2)); x.later(1300, () => D.kd.set(3)); } }
      /* the chain */
      const last = n === 3 ? 4 : n === 4 ? 5 : 5; D.u.forEach((u, i) => { u.g.style.opacity = !cells && i <= last ? 1 : 0; u.to(D.SX(i), D.Yc); u.hook.style.opacity = 1; }); x.show(D.mark, n >= 4); x.show(D.lab5, n >= 4); x.show(D.hint, n === 3); D.polAt(D.SX(cells ? 0 : last));
      if (n === 5) { const u = D.u[6]; u.g.style.opacity = 1; u.to(D.SX(6) + 146, D.Yc + 44, 26); }
      if (how && n === 3) { D.u.forEach((u, i) => { u.g.style.opacity = i < 1 ? 1 : 0; }); D.polAt(D.SX(0)); [1, 2, 3, 4].forEach((k, i) => x.later(500 + i * 950, () => { const u = D.u[k]; u.g.style.opacity = 1; x.tween(800, t => { u.to(D.SX(k) + 60 * (1 - t), D.Yc + 150 * (1 - t), 18 * (1 - t)); D.polAt(lerp(D.SX(k - 1), D.SX(k), t)); }); })); }
      if (how && n === 4) { const u = D.u[5]; x.show(D.mark, false); x.show(D.lab5, false); D.polAt(D.SX(4)); x.tween(1100, t => { u.to(D.SX(5) + 60 * (1 - t), D.Yc + 150 * (1 - t), 18 * (1 - t)); D.polAt(lerp(D.SX(4), D.SX(5), t)); }); x.later(1300, () => { x.show(D.lab5, true); x.show(D.mark, true); }); }
      if (how && n === 5) { const u = D.u[6]; u.g.style.opacity = 1; x.tween(900, t => u.to(D.SX(6) + 60 - 52 * t, D.Yc + 150 - 130 * t, 14 - 12 * t), { done: () => x.tween(900, t => u.to(D.SX(6) + 8 + 138 * t, D.Yc + 20 + 24 * t, 2 + 24 * t)) }); }
      x.cap(['The drug, in blue, looks like G, one of the four letters of DNA. It reaches every cell of the body, and as it is, it does nothing. <b>In which of these two cells will it be switched on, and by whom?</b>',
        '<b>By the virus itself.</b> It brings an enzyme that hangs a phosphate (violet) on the drug’s tail. Her own enzymes hardly touch it [@Elion1982]. The virus opens the gate for the drug that will stop it.',
        'With the first phosphate on, her own enzymes add two more. Now the drug is active: <b>40 to 100 times as much in an infected cell</b> as in a healthy one [@Elion1982]. That is why it spares the rest of her.',
        'To multiply, the virus copies its DNA letter by letter. Every letter carries <b>a hook for the next one</b>.',
        'The copying enzyme takes the drug for a G and builds it in. Where the hook should be, <b>there is only an open tail</b>.',
        '<b>The next letter finds nothing to hold on to.</b> The chain ends here, and the enzyme stays stuck on it [@Elion1982]. The virus stops multiplying. What it has already destroyed does not come back.'][n]);
    }
  };

  /* ---------------------------------------------------------------- one tubule, nine days */
  const DAY = [{ d: 'Day 1', f: '4,100 mL by vein', u: 3500, cr: .7 }, { d: 'Day 2, 18:00', f: 'IV fluids stopped', u: 3000, cr: .8 }, { d: 'Day 3', f: '300 mL by vein, 650 by mouth', u: 900, cr: 1.2 }, { d: 'Day 4', f: 'creatinine 06:10, saline 09:20', u: 900, cr: 1.9 }, { d: 'Day 6', f: '3,200 mL by vein, 900 by mouth', u: 3300, cr: 1.6 }, { d: 'Day 9', f: '2,000 mL in', u: 1900, cr: 1.0 }];
  const CR = [.7, .7, .8, 1.2, 1.9, 2, 1.6, 1.3, 1.1, 1], conc = u => 100 / (u / 24);
  const kidneyPart = {
    H: 486, steps: 4,
    build(x) {
      const D = x.D = {}, svg = x.svg, ty = 74, th = 176, TX = 250, TW = 1206; x.u = 3500;
      /* a kidney, cut open */
      const k = S('g', { transform: 'translate(96 178) scale(1.02)' }, svg); S('path', { d: G.spline([[-20, -128], [40, -118], [70, -66], [44, -22], [36, 14], [58, 66], [30, 116], [-28, 126], [-78, 82], [-92, 0], [-74, -84]], true), fill: shade(x, mix(C.crimson, C.white, .70), mix(C.crimson, C.white, .48)), stroke: mix(C.crimsonD, C.slate, .45), 'stroke-width': 2.8 }, k);
      [[-46, -74, 38], [-64, -26, 12], [-62, 28, -14], [-42, 78, -40]].forEach(q => S('path', { d: 'M-22 -20C-8 -24 8 -24 22 -20C16 0 8 14 0 30C-8 14 -16 0 -22 -20Z', transform: 'translate(' + q[0] + ' ' + q[1] + ') rotate(' + (q[2] - 90) + ')', fill: mix(C.crimson, C.white, .34), stroke: mix(C.crimsonD, C.white, .2), 'stroke-width': 1.6 }, k)); { const TR = ['M-24 -57C-12 -50 0 -34 12 -14', 'M-36 -20C-22 -18 -4 -12 14 -4', 'M-34 21C-22 18 -4 12 14 4', 'M-21 59C-10 48 2 30 14 12', 'M10 -2C26 -4 40 -6 54 6C72 24 74 66 70 104C68 122 70 132 72 146']; [[15, mix(C.hair, C.slate, .6)], [10.4, mix(C.hair, C.white, .62)]].forEach(q => TR.concat([]).forEach((d, i) => S('path', { d, fill: 'none', stroke: q[1], 'stroke-width': i === 4 ? q[0] - 2 : q[0], 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, k))); S('path', { d: 'M4 -22C20 -20 32 -12 44 -4C34 6 20 18 4 20C12 8 12 -10 4 -22Z', fill: mix(C.hair, C.white, .62) }, k); }
      S('circle', { cx: -58, cy: 30, r: 13, fill: 'none', stroke: C.navy, 'stroke-width': 2.4 }, k); S('path', { d: 'M46 198L' + TX + ' ' + ty + 'M44 221L' + TX + ' ' + (ty + th), class: 'hs-lead' }, svg); G.text(svg, 0, 28, 'Her kidney', { c: 'm' });
      /* the tubule: two rows of cells, a lumen */
      const wob = X => 7 * Math.sin((X - TX) / 170), id = G.uid('k'), cp = S('clipPath', { id }, x.defs); S('rect', { x: TX, y: ty - 26, width: TW, height: th + 52 }, cp); const T = S('g', { 'clip-path': 'url(#' + id + ')' }, svg), row = (y, up) => { const p = []; for (let X = TX - 20; X <= TX + TW + 20; X += 30) p.push([X, y + wob(X)]); return p; };
      const topI = row(ty + 40), botI = row(ty + th - 40); S('path', { d: G.spline(topI) + 'L' + botI.slice().reverse().map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', fill: mix(C.sky, C.white, .8) }, T); D.dark = S('path', { d: G.spline(topI) + 'L' + botI.slice().reverse().map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', fill: mix(C.blue, C.white, .35), opacity: 0 }, T);
      const cf = shade(x, mix(C.crimson, C.white, .86), mix(C.crimson, C.white, .70)); for (let i = -1; i < 17; i++) [0, 1].forEach(b => { const X = TX + i * 74 + (b ? 30 : 0), a = b ? ty + th - 40 : ty + 40, o = b ? 1 : -1, y0 = a + wob(X), y1 = a + wob(X + 74), h = 52; S('path', { d: 'M' + r1(X + 2) + ' ' + r1(y0) + 'C' + r1(X + 24) + ' ' + r1(y0 - o * 5) + ' ' + r1(X + 50) + ' ' + r1(y1 - o * 5) + ' ' + r1(X + 72) + ' ' + r1(y1) + 'V' + r1(y1 + o * h) + 'H' + r1(X + 2) + 'Z', fill: cf, stroke: mix(C.crimsonD, C.slate, .5), 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, T); S('ellipse', { cx: r1(X + 38), cy: r1((y0 + y1) / 2 + o * 28), rx: 13, ry: 9, fill: mix(C.crimson, C.white, .5), stroke: mix(C.crimsonD, C.slate, .4), 'stroke-width': 1.5 }, T); let v = ''; for (let j = 0; j < 9; j++) v += 'M' + r1(X + 8 + j * 7.3) + ' ' + r1(lerp(y0, y1, j / 9) - o * 3) + 'v' + -o * 6; S('path', { d: v, stroke: mix(C.crimsonD, C.white, .35), 'stroke-width': 1.5 }, T); });
      S('path', { d: 'M' + TX + ' ' + (ty - 26) + 'V' + (ty + th + 26), stroke: C.slate, 'stroke-width': 2 }, svg);
      /* drug in solution, and needles */
      const r = G.rng(8); D.dr = []; for (let i = 0; i < 34; i++) { const g = S('g', null, T), y = ty + 58 + r() * (th - 116); drug(g, 0, 0, .62, 0); D.dr.push({ g, x0: r() * TW, y, v: .8 + .4 * r(), a: r() * 360 }); }
      D.nd = []; for (let i = 0; i < 15; i++) { const X = TX + 70 + i * 78 + r() * 24, y = ty + th / 2 + (r() - .5) * 44, g = S('g', { transform: 'translate(' + r1(X) + ' ' + r1(y + wob(X)) + ')' }, T), q = S('g', null, g); let d = ''; const m = 7 + Math.floor(r() * 4), a0 = r() * 180; for (let j = 0; j < m; j++) { const a = (a0 + (j - m / 2) * (12 + r() * 8)) * Math.PI / 180, L = 16 + r() * 18; d += 'M' + r1(-L * Math.cos(a)) + ' ' + r1(-L * Math.sin(a)) + 'L' + r1(L * Math.cos(a)) + ' ' + r1(L * Math.sin(a)); } S('path', { d, stroke: C.crimsonD, 'stroke-width': 5.4, 'stroke-linecap': 'round' }, q); S('path', { d, stroke: mix(C.crimson, C.white, .4), 'stroke-width': 2.4, 'stroke-linecap': 'round' }, q); D.nd.push({ q, t: i / 15, o: r() }); }
      D.wob = wob; D.TX = TX; D.TW = TW; D.ty = ty; D.th = th;
      D.fl = G.text(svg, 1456, 28, '', { a: 'end', c: 'm' }); D.dy = G.text(svg, TX, 28, '', { c: 'm' });
      /* strength against what dissolves */
      const GX = 250, GW = 560, GY = 372, gx = v => GX + Math.min(v, 3.5) / 3.5 * GW; D.gx = gx; G.text(svg, 0, GY + 16, 'Drug in the urine', { c: 'b' }); G.text(svg, 0, GY + 42, 'mg per mL, at the peak', { c: 's' }); S('rect', { x: GX, y: GY - 8, width: GW, height: 34, fill: mix(C.g1, C.white, .3) }, svg); D.bar = S('rect', { x: GX, y: GY - 8, height: 34, 'stroke-width': 1.8 }, svg); S('path', { d: 'M' + GX + ' ' + (GY - 14) + 'v46', stroke: C.slate, 'stroke-width': 2.4 }, svg); S('path', { d: 'M' + r1(gx(2.5)) + ' ' + (GY - 26) + 'v66', stroke: C.navy, 'stroke-width': 3 }, svg); G.text(svg, gx(2.5), GY + 64, '2.5: no more dissolves', { a: 'middle', c: 'b', fill: C.navy }); D.cv = G.text(svg, 0, GY + 17, '', { c: 'b', size: 24 });
      /* her creatinine */
      const QX = 900, QW = 520, qx = d => QX + d / 9 * QW, qy = v => 462 - (v - .4) / 1.8 * 128; G.text(svg, QX - 16, 316, 'Her creatinine, mg/dL', { c: 'b' }); S('path', { d: 'M' + (QX - 16) + ' ' + r1(qy(1)) + 'H' + (QX + QW + 14), stroke: C.g3, 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, svg); G.text(svg, QX + QW + 36, qy(1) - 8, 'limit 1.0', { a: 'end', c: 's' }); D.cl = S('path', { fill: 'none', stroke: C.crimson, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg); D.cd = CR.map((v, i) => { const g = x.g(svg); S('circle', { cx: r1(qx(i)), cy: r1(qy(v)), r: 5.6, fill: C.crimson, stroke: C.cream, 'stroke-width': 2 }, g); if ([0, 3, 4, 5, 9].indexOf(i) >= 0) G.text(g, qx(i) + (i === 5 ? 6 : i === 3 || i === 0 ? -13 : i === 4 ? -8 : 0), qy(v) + (i === 9 ? 30 : i === 0 ? 7 : i === 3 ? -4 : -13), v.toFixed(1), { a: i === 3 || i === 0 ? 'end' : 'middle', c: 'b' }); return g; }); D.qx = qx; D.qy = qy; [0, 3, 6, 9].forEach(d => G.text(svg, qx(d), 484, 'Day ' + d, { a: 'middle', c: 's' }));
      /* the dial */
      const ct = H('div', { class: 'hs-ctl', style: 'min-height:2.2em' }, x.w), l = H('label', { class: 'hs-rng' }, ct); H('span', { text: 'Try it: urine in a day' }, l); const i = H('input', { type: 'range', min: 600, max: 4000, step: 50, style: 'width:22em', 'aria-label': 'Urine in a day, in milliliters' }, l), v = H('span', { style: 'min-width:6em' }, l); i.addEventListener('input', () => { x.u = +i.value; x.dirty = true; x.paint(true); }); D.dial = () => { i.value = x.u; v.textContent = Math.round(x.u).toLocaleString('en-US') + ' mL'; };
      x.cryst = 0; x.phase = 0;
      x.paint = own => { const c = conc(x.u), over = c > 2.5; D.dial(); D.bar.setAttribute('width', r1(gx(c) - GX)); D.bar.setAttribute('fill', over ? mix(C.crimson, C.white, .3) : mix(C.blue, C.white, .35)); D.bar.setAttribute('stroke', over ? C.crimsonD : BLd); D.cv.setAttribute('x', r1(gx(c) + 12)); D.cv.textContent = c.toFixed(1); D.cv.style.fill = over ? C.crimsonD : C.navy; D.dark.setAttribute('opacity', r1(clamp((c - .6) / 2.6, 0, .75) * 100) / 100); D.fl.textContent = Math.round(x.u / 24) + ' mL of urine an hour'; if (own) { x.want = over ? 1 : 0; D.dy.textContent = 'Your setting'; } };
      x.needles = k => D.nd.forEach(q => { const s = clamp(k * 1.6 - q.t * .6, 0, 1); q.q.setAttribute('transform', 'scale(' + Math.round(s * 100) / 100 + ')'); q.q.style.opacity = s > .02 ? 1 : 0; });
      x.flow = dt => { const sp = x.u / 3500 * 150, c = conc(x.u), many = clamp(.35 + c * .22, .3, 1); x.phase += dt * sp; x.cryst += clamp((x.want || 0) - x.cryst, -dt * .7, dt * .5); x.needles(x.cryst); D.dr.forEach((q, i) => { const X = TX + ((q.x0 + x.phase * q.v) % (TW + 60)) - 30, blk = x.cryst > .5 && i % 3 === 0; q.g.setAttribute('transform', 'translate(' + r1(X) + ' ' + r1(q.y + wob(X)) + ') rotate(' + r1(q.a) + ')'); q.g.style.opacity = i / D.dr.length < many && !blk ? 1 : 0; }); };
    },
    run(x, n, how) {
      const D = x.D, q = [DAY[0], DAY[1], DAY[2], DAY[3], DAY[4]][n], upto = [1, 2, 3, 4, 9][n]; D.dy.textContent = q.d + ': ' + q.f; x.want = n === 2 || n === 3 ? 1 : 0; const from = x.u, to = [3500, 3000, 900, 900, 3300][n];
      const line = m => { D.cl.setAttribute('d', G.poly(CR.slice(0, m + 1).map((v, i) => [D.qx(i), D.qy(v)]))); D.cd.forEach((g, i) => x.show(g, i <= m)); }; line(upto);
      if (how) x.tween(1200, t => { x.u = lerp(from, to, t); x.paint(); }); else { x.u = to; x.paint(); x.cryst = x.want; x.phase = 300; }
      if (G.still()) { x.cryst = x.want; x.flow(0); } else x.loop((a, dt) => x.flow(dt)); x.flow(0);
      x.cap(['<b>Day 1.</b> The kidneys wash the drug out unchanged. Four liters run in, 146 mL of urine leave every hour, and the drug stays dissolved.',
        '<b>Day 2, 18:00.</b> She has passed the swallow test and is eating, so the IV fluid is stopped. The drug goes on, every eight hours. <b>What will happen in this tubule tomorrow?</b>',
        '<b>Day 3.</b> 38 mL an hour. The same drug in a quarter of the water is stronger than what dissolves, 2.5 mg/mL [@AcycloLabel], and <b>needles grow</b>. The creatinine of 1.2 is in the chart. Nobody has opened it.',
        '<b>Day 4: 1.9.</b> Under polarized light the urine is full of shining needles. Kidney injury followed IV acyclovir in 13% of 269 courses [@Ryan2018] and 10.5% of 276 [@Richelsen2018].',
        '<b>Saline, the same dose every 12 hours, and a glass of water into her hand every hour.</b> She will not ask for it: she has lost the word. The needles wash out, and on Day 9 the creatinine is 1.0. In a Danish series all 29 injured kidneys recovered [@Richelsen2018].'][n]);
    }
  };
  const part = x => (x.o.part === 'kidney' ? kidneyPart : cellPart);
  G.define('acyclovir', { get wide() { return [1456, 510]; }, steps: x => part(x).steps, aria: x => x.o.part === 'kidney' ? 'A tubule of the kidney with the drug in the urine, a scale of how much dissolves, and the creatinine day by day.' : 'Two cells, one of them infected, the drug that enters both, and a strand of DNA that is copied letter by letter.', build(x) { if (x.o.part === 'kidney') x.svg.setAttribute('viewBox', '0 0 1456 ' + kidneyPart.H); part(x).build(x); }, run(x, n, how) { part(x).run(x, n, how); } });
})();
/* ================================================================ hsv-witness
   Question 5: what the panel says, and what has not changed since. Fourteen wells stay empty; below them the CT, the cells and the lost corner of the field.
   Values: dossiers/hsv.facts.md sections 7, 9 and 10. Two bars of text only, so that the vote beside it stays the loudest thing on the slide. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-witness']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  G.define('witness', {
    wide: [700, 560], steps: 0, caption: false,
    aria: 'Fourteen empty wells of the rapid panel, and below them three findings that have not changed: a dark left temporal lobe on CT, many lymphocytes in the spinal fluid, and a lost upper right corner of the visual field.',
    build(x) {
      const D = x.D = { w: [] }, svg = x.svg;
      G.text(svg, 0, 24, 'The panel, 19:30', { c: 'm' }); G.text(svg, 700, 24, 'one light for each germ it finds', { c: 's', a: 'end' });
      for (let i = 0; i < 14; i++) { const cx = 21 + i * 50.6, g = S('g', null, svg); S('circle', { cx: r1(cx), cy: 72, r: 20, fill: C.white, stroke: C.slate, 'stroke-width': 2.4 }, g); D.w.push(S('circle', { cx: r1(cx), cy: 72, r: 14, fill: mix(C.g1, C.white, .3) }, g)); }
      G.text(svg, 0, 146, '0', { c: 'big', size: 54, fill: C.navy }); G.text(svg, 44, 143, 'of 14 germs found', { c: 'b', size: 24 });
      S('path', { d: 'M0 178H700', stroke: C.navy, 'stroke-width': 2.4 }, svg); G.text(svg, 0, 216, 'What is the same as at 19:29', { c: 'm' });
      const Y = 236, W = 220, HH = 212;
      /* a: both temporal lobes on the CT, narrow window */
      const id = G.uid('c'), cp = S('clipPath', { id }, x.defs); S('rect', { x: 0, y: Y, width: W, height: HH }, cp); S('rect', { x: 0, y: Y, width: W, height: HH, fill: '#000' }, svg);
      const im = S('image', { x: -25, y: Y - 38, width: 270, height: 326.5, 'clip-path': 'url(#' + id + ')', preserveAspectRatio: 'xMidYMid slice' }, svg); im.setAttribute('href', G.url('img/ct_temp_narrow.webp'));
      /* b: one microliter of her fluid: 106 lymphocytes, 9 monocytes, 3 neutrophils */
      const cx = 350, cy = Y + 106, R = 104, rnd = G.rng(118), P = []; S('circle', { cx, cy, r: R, fill: mix(C.sky, C.white, .88), stroke: C.slate, 'stroke-width': 2.4 }, svg); let guard = 0;
      while (P.length < 118 && guard++ < 9000) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * (R - 10), px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d; if (P.every(q => Math.hypot(q[0] - px, q[1] - py) > 13.4)) P.push([px, py]); }
      P.forEach((q, i) => { S('circle', { cx: r1(q[0]), cy: r1(q[1]), r: i < 106 ? 5.6 : 6.4, fill: i < 106 ? C.crimson : mix(C.g2, C.white, .1), stroke: i < 106 ? 'none' : C.g3, 'stroke-width': 1.2 }, svg); }); D.n = P.length;
      /* c: the field of each eye, as she sees it */
      [532, 648].forEach(px => { const py = Y + 106, r = 50; S('circle', { cx: px, cy: py, r, fill: C.white, stroke: C.slate, 'stroke-width': 2.4 }, svg); S('path', { d: 'M' + px + ' ' + py + 'V' + (py - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (px + r) + ' ' + py + 'Z', fill: C.slate }, svg); S('path', { d: 'M' + px + ' ' + (py - r) + 'V' + (py + r) + 'M' + (px - r) + ' ' + py + 'H' + (px + r), stroke: C.g3, 'stroke-width': 1.4 }, svg); });
      [[0, 'Her left temporal lobe', 'dark on both CTs'], [246, '118 white cells', 'fewer than 5 is normal'], [482, 'Words, memory, field', 'and still 38 °C']].forEach(q => { G.text(svg, q[0], Y + HH + 34, q[1], { c: 'b' }); G.text(svg, q[0], Y + HH + 62, q[2], { c: 's' }); });
    },
    run(x, n, how) {
      const D = x.D, base = mix(C.g1, C.white, .3); D.w.forEach(c => c.setAttribute('fill', base));
      x.tween(2600, t => { D.w.forEach((c, i) => { const d = Math.abs(t * 16 - 1 - i); c.setAttribute('fill', d < 1 ? mix(C.sky, base, d) : base); }); });
    }
  });
})();
/* ================================================================ hsv-bayes
   One hundred people like her, before and after one negative test. Those with a positive result step aside; who is left?
   Panel: finds the virus in 84.3% (95% credible interval 72.3 to 93.0), specificity 99.8% (Vaugon 2022). Single-target PCR: 53 of 54 (Lakeman 1995). Stopping rule: Granerod 2026. People are whole, so 14 of 24 stands for 58.6%. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-bayes']) return;
  const S = G.S, H = G.H, C = G.C, mix = G.mix, r1 = G.r1, lerp = G.lerp;
  const MAN = 'M-6.600 -33.4C-6.600 -35.2 -4.8 -35.6 -3 -35.6H3C4.8 -35.6 6.6 -35.2 6.6 -33.4L7.6 -19.4C7.7 -17.4 5.2 -17.2 5 -19.2L4.3 -28.6L4.5 -1.8C4.5 .6 .9 .6 .8 -1.8L.2 -16.6H-.2L-.8 -1.8C-.9 .6 -4.5 .6 -4.5 -1.8L-4.3 -28.6L-5 -19.2C-5.2 -17.2 -7.7 -17.4 -7.6 -19.4Z',
    WOMAN = 'M-5.400 -33.6C-5.400 -35.2 -4.2 -35.6 -2.800 -35.6H2.8C4.2 -35.6 5.4 -35.2 5.6 -33.6L8.2 -20.4C8.500 -18.4 6.1 -17.9 5.600 -19.800L3.900 -27.6L7 -12.4H3.700L3.500 -1.7C3.500 .5 .5 .5 .45 -1.7L.2 -12.4H-.2L-.45 -1.7C-.5 .5 -3.500 .5 -3.500 -1.7L-3.700 -12.4H-7L-3.900 -27.6L-5.600 -19.800C-6.100 -17.900 -8.500 -18.400 -8.200 -20.400Z';
  /* one small person, feet at 0, 46 high */
  G.person = (g, f) => { S('circle', { cx: 0, cy: -41.4, r: 4.9 }, g); if (f) S('path', { d: 'M-5.3 -41C-6.400 -48.500 6.400 -48.500 5.300 -41L5.8 -37H3.700C4.600 -40 4.200 -43.500 0 -44C-4.200 -43.500 -4.600 -40 -3.700 -37H-5.800Z' }, g); S('path', { d: f ? WOMAN : MAN }, g); };
  const TEST = { panel: { s: .843, name: 'the panel', full: 'Panel for 14 germs' }, one: { s: 53 / 54, name: 'the PCR for one virus', full: 'PCR for one virus' } };
  const HER = 88;                                                /* one of the people whose panel is negative, in every setting of the dial */
  G.define('bayes', {
    wide: [1456, 476], steps: 5,
    aria: 'One hundred small figures of people. Those with a positive test step to the left; the figure shows how many of the rest are ill.',
    build(x) {
      const D = x.D = {}, svg = x.svg; x.prior = 90; x.test = 'panel';
      D.hd = [G.text(svg, 0, 28, '', { c: 'm' }), G.text(svg, 0, 56, '', { c: 's' }), G.text(svg, 800, 28, '', { c: 'm' }), G.text(svg, 800, 56, '', { c: 's' })];
      D.p = []; for (let i = 0; i < 100; i++) { const g = S('g', { class: 'hs-c' }, svg), f = (i * 7) % 3 !== 0; G.person(g, f); D.p.push({ g, x: 0, y: 0, s: 1, i }); }
      D.div = x.g(svg); S('path', { d: 'M764 8V466', stroke: C.hair, 'stroke-width': 1.5 }, D.div);
      D.big = x.g(svg); D.bn = G.text(D.big, 1238, 452, '', { c: 'big', size: 62, a: 'end' }); D.bt = G.text(D.big, 1254, 430, '', { c: 'b' }); D.bs = G.text(D.big, 1254, 456, '', { c: 's' });
      D.lin = x.g(svg); D.ll = S('path', { class: 'hs-lead', d: '' }, D.lin); D.lt = G.text(D.lin, 0, 0, 'Linda', { c: 'b', fill: C.navy });
      /* ---- the rule */
      D.rule = x.g(svg); G.text(D.rule, 0, 28, 'Low suspicion, and all three true: you may stop the drug', { c: 'm' }); [['A PCR that looks for this one virus is negative', 'on fluid taken more than 72 hours after the first symptom', 'not back yet', 0], ['Fewer than 5 white cells in the fluid', 'a normal count', 'hers: 118', 1], ['An MRI with no change in the temporal lobe', 'inflammation there speaks for the virus', 'tonight at 21:00', 0]].forEach((q, i) => { const y = 66 + i * 132; S('path', { d: 'M0 ' + y + 'H1456', stroke: i ? C.hair : C.navy, 'stroke-width': i ? 1.5 : 3 }, D.rule); G.text(D.rule, 0, y + 66, '0' + (i + 1), { c: 'big', size: 34 }); G.text(D.rule, 90, y + 58, q[0], { c: 'b', size: 28 }); G.text(D.rule, 90, y + 90, q[1], { c: 's' }); G.text(D.rule, 1456, y + 72, q[2], { a: 'end', c: 'b', size: 30, fill: q[3] ? C.crimsonD : C.navy }); }); S('path', { d: 'M0 462H1456', stroke: C.navy, 'stroke-width': 3 }, D.rule);
      /* ---- dials */
      const ct = x.ct = H('div', { class: 'hs-ctl', style: 'min-height:2.3em' }, x.w); x.bP = x.seg(ct, 'Before the test, of 100', [['50', '50 have it'], ['70', '70'], ['90', '90']], k => x.live(() => { x.prior = +k; x.dirty = true; x.put(700); x.say(); })); x.bT = x.seg(ct, 'Test', [['panel', 'the panel'], ['one', 'a PCR for one virus']], k => x.live(() => { x.test = k; x.dirty = true; x.put(900); x.say(); }));
      x.sum = () => { const sick = x.prior, tp = Math.round(sick * TEST[x.test].s), fn = sick - tp; return { sick, tp, fn, well: 100 - sick, left: 100 - tp }; };
      /* who is ill: a scattered order, so that the ill ones do not stand in a block */
      const ord = []; for (let i = 0; i < 100; i++) ord.push((i * 37 + 11) % 100); const rank = []; ord.forEach((p, i) => { rank[p] = i; }); D.rank = rank; void HER;
      x.put = ms => {
        const n = x.n, q = x.sum(), split = n === 3 || n === 4, show = n >= 1, from = D.p.map(p => [p.x, p.y, p.s]), to = [];
        /* order of roles: 0..tp-1 positive; then the ill with a negative test; then the well */
        D.p.forEach(p => { const r = rank[p.i], ill = r < q.sick, pos = r < q.tp; p.ill = ill; p.pos = pos; p.r = r;
          if (!split) to[p.i] = [36 + (p.i % 20) * 72.8, 156 + Math.floor(p.i / 20) * 78, 1.52]; else if (pos) { const k = r, cols = 19; to[p.i] = [16 + (k % cols) * 38.4, 140 + Math.floor(k / cols) * 74, 1.18]; }
          else { const k = r - q.tp, big = q.left <= 32, cols = big ? 8 : 12, sx = big ? 80 : 54, sy = big ? 106 : 72; to[p.i] = [830 + (k % cols) * sx, (big ? 158 : 132) + Math.floor(k / cols) * sy, big ? 1.95 : 1.28]; }
          const c = !show ? C.g3 : ill ? C.crimson : mix(C.slate, C.g3, .3); p.g.setAttribute('fill', c); p.g.style.opacity = n >= 5 ? 0 : split && pos ? .34 : 1; });
        const lab = () => { let k = Math.min(3, q.left - 1); while (k > 0 && (rank.indexOf(q.tp + k) * 7) % 3 === 0) k--; const a = D.p[rank.indexOf(q.tp + k)]; if (a) { const y = a.y - 47 * a.s; D.ll.setAttribute('d', 'M' + r1(a.x) + ' ' + r1(y - 4) + 'V' + r1(y - 20)); D.lt.setAttribute('x', r1(a.x)); D.lt.setAttribute('text-anchor', 'middle'); D.lt.setAttribute('y', r1(y - 25)); } };
        const step = t => { D.p.forEach((p, i) => { const d = .3 * (p.r / 100), e = G.ease.io(G.clamp((t - d) / .7, 0, 1)); p.x = lerp(from[i][0], to[i][0], e); p.y = lerp(from[i][1], to[i][1], e); p.s = lerp(from[i][2], to[i][2], e); p.g.setAttribute('transform', 'translate(' + r1(p.x) + ' ' + r1(p.y) + ') scale(' + Math.round(p.s * 100) / 100 + ')'); }); lab(); };
        if (ms) x.tween(ms, step, { ease: G.ease.lin }); else step(1);
        const T = TEST[x.test]; const hd = n >= 5 ? ['', '', '', ''] : split ? x.test === 'panel' ? [q.tp + ' test positive', 'they are found, and she is not one of them', q.left + ' test negative', 'she is one of these'] : [q.tp + ' would test positive', 'they would be found', q.left + ' would test negative', 'her result is not back'] : show ? ['One hundred people like her', q.sick + ' have the infection we treat for, ' + q.well + ' do not', '', ''] : ['One hundred people like her', 'fever, wrong words, a lost quadrant, 118 lymphocytes', '', '']; hd.forEach((h, i) => { D.hd[i].textContent = h; }); D.bn.textContent = q.fn + ' of ' + q.left; D.bt.textContent = 'still have it'; D.bs.textContent = 'after a negative ' + (x.test === 'panel' ? 'panel' : 'PCR'); void T;
        x.bP.press(String(x.prior)); x.bT.press(x.test); x.show(D.lin, split && x.test === 'panel');
      };
      x.say = () => { const q = x.sum(), pc = Math.round(100 * (q.sick / 100) * (1 - TEST[x.test].s) / ((q.sick / 100) * (1 - TEST[x.test].s) + (1 - q.sick / 100) * (x.test === 'panel' ? .998 : 1))); x.cap('With ' + q.sick + ' of 100 before the test and ' + TEST[x.test].name + ' negative: <b>' + q.fn + ' of ' + q.left + '</b> still have it, about ' + pc + '%. The less certain you were before, the more a negative test tells you.'); };
    },
    run(x, n, how) {
      const D = x.D; if (n <= 3) { x.test = 'panel'; } if (n === 4) x.test = 'one'; if (!how || n < 3) x.prior = 90;
      x.show(D.rule, n === 5); x.show(D.div, n === 3 || n === 4); x.show(D.big, n === 3 || n === 4); x.show(D.lin, n === 3 || n === 4); D.p.forEach(p => { p.g.style.pointerEvents = 'none'; }); x.put(how && n > 2 ? 1700 : how ? 500 : 0); x.ct.style.visibility = n === 3 || n === 4 ? '' : 'hidden'; if (how && n === 3) { x.show(D.big, false); x.show(D.lin, false); x.later(1700, () => { x.show(D.big, true); x.show(D.lin, true); }); }
      x.cap(['<b>One hundred people like her</b>, before the panel came back. How many of them have the infection that acyclovir is for? Say a number.',
        'Suppose you had said <b>90</b>. You would have good reasons: the fever, the words, the lost quadrant, the cells. Now all one hundred have the panel.',
        'The panel finds this virus in 84 of 100 people who have it (95% credible interval 72 to 93) [@Vaugon2022]. Hers is negative. <b>Among the people with a negative panel, how many are ill?</b>',
        '<b>14 of 24, more than half.</b> The panel misses about one in six. “Too early” is not the reason either: the first burnt smell came four days before the tap.',
        'The better test looks for one virus only. It found it in 53 of 54 people proven by biopsy [@Lakeman1995]. If that one were negative: 2 of 12. Her extra tube went out for it at 17:20.',
        '<b>One negative panel is not a reason to stop.</b> The European guideline asks for a low suspicion and these three things, and says that a panel must not replace the test for the one virus [@Granerod2026a @Granerod2026b].'][n]);
    }
  });
})();
/* ================================================================ hsv-mimics
   Five coronal FLAIR pictures of the same head (work/hsv/mimics.py): four illnesses that live in the same corner, and her own scan. Healthy head: OpenNeuro ds000221, CC0; every abnormality is drawn for teaching.
   LGI1: van Sonderen 2016 (hippocampal signal in 74%, usually no fever). Sites in this infection: Singh 2016. Biopsy found something else in many: Whitley 1989. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-mimics']) return;
  const S = G.S, C = G.C;
  const Q = [
    { f: 'mm_stroke', n: 'A blocked branch', r: ['within a minute', 'no', 'one artery’s area, with a straight border', 'a picture of the arteries'] },
    { f: 'mm_lgi1', n: 'LGI1 antibodies', r: ['weeks', 'no', 'both hippocampi, little else', 'the antibody, in blood'] },
    { f: 'mm_her', n: 'Linda, tonight', r: ['days', '39 °C', 'crosses artery borders, stops at the putamen', 'a PCR for one virus'], her: 1 },
    { f: 'mm_glioma', n: 'A glioma, a tumor', r: ['months', 'no', 'one swollen lobe that pushes', 'a biopsy'] },
    { f: 'mm_status', n: 'Endless seizures', r: ['hours, on and off', 'rarely', 'a ribbon of cortex that fades after treatment', 'the EEG'] }
  ], ROW = ['How fast', 'Fever', 'On the scan', 'Settled by'], RY = [336, 376, 416, 484], SEQ = [2, 0, 1, 3, 4];
  G.define('mimics', {
    wide: [1456, 502], steps: 5,
    aria: 'Five brain scans cut from ear to ear, each with a different bright change around the left temporal lobe, above a table of what tells them apart.',
    build(x) {
      const D = x.D = {}, svg = x.svg, all = S('g', null, svg); D.all = all; const W = 252, GAP = 14, X = i => 142 + i * (W + GAP), IH = 242;
      D.c = Q.map((q, i) => { const o = S('g', null, all); S('rect', { x: X(i), y: 0, width: W, height: IH, fill: '#0B0D10' }, o); const g = x.g(o); S('image', { href: G.url('img/' + q.f + '.webp'), x: X(i), y: 0, width: W, height: IH, preserveAspectRatio: 'xMidYMin slice' }, g); G.text(g, X(i) + 10, 26, 'abcde'[i], { c: 'b', size: 24, fill: C.white }); if (!i) { G.text(g, X(i) + 10, 232, 'R', { c: 'b', fill: C.white }); G.text(g, X(i) + W - 10, 232, 'L', { a: 'end', c: 'b', fill: C.white }); }
        const t = x.g(svg); G.text(t, X(i), 280, q.n, { c: 'm', fill: q.her ? C.crimsonD : null }); q.r.forEach((s, k) => G.text(t, X(i), RY[k], s, { w: W - 4, lh: 25, fill: null })); return { g, t }; });
      D.h = x.g(svg); S('path', { d: 'M0 300H1456', stroke: C.navy, 'stroke-width': 3 }, D.h); S('path', { d: 'M0 348H1456M0 388H1456M0 456H1456', stroke: C.hair, 'stroke-width': 1.5 }, D.h); S('path', { d: 'M0 500H1456', stroke: C.navy, 'stroke-width': 3 }, D.h); ROW.forEach((r, k) => G.text(D.h, 0, RY[k], r, { c: 'b', fill: C.navy, w: 130, lh: 25 }));
    },
    run(x, n, how) {
      const D = x.D, at = t => D.all.setAttribute('transform', 'translate(' + G.r1(G.lerp(-157.3, 0, t)) + ' ' + G.r1(G.lerp(96, 0, t)) + ') scale(' + Math.round(G.lerp(1.108, 1, t) * 1000) / 1000 + ')'); if (how && n === 1) x.tween(700, at); else at(n ? 1 : 0); const up = SEQ.slice(1).concat(SEQ[0]).slice(0, n), cur = up[n - 1]; x.show(D.h, n > 0); D.c.forEach((c, i) => { const on = up.indexOf(i) >= 0; x.show(c.t, on, n === 5 && i !== 2 ? .5 : n < 5 && i !== cur ? .5 : null); x.show(c.g, true, n && n < 5 && i !== cur ? .5 : n === 5 && i !== 2 ? .5 : null); });
      x.cap(['The same cut through five people, all with trouble in the left temporal lobe. One of them is Linda. <b>Which one is the stroke? Look for the border.</b>',
        '<b>a, a blocked branch of the middle cerebral artery.</b> Everything that artery feeds is bright, cortex and white matter alike, and the border is straight. It would have come within a minute, without fever.',
        '<b>b, an immune illness</b> with antibodies against LGI1, a protein at the synapse. Both hippocampi, little else. Over weeks, without fever, often with a low sodium and brief jerks of face and arm [@vanSonderen2016].',
        '<b>d, a glioma, a brain tumor.</b> One lobe grows over months and pushes on its neighbors.',
        '<b>e, seizures that do not stop.</b> The cortex swells along the firing ribbon and settles after treatment. Only the EEG can tell, so she gets one tonight.',
        '<b>c is Linda.</b> Hippocampus, insula and cingulate cortex belong to one system, the limbic system, and to three different arteries. The bright insula stops at the putamen beside it. In 40 people with this illness the temporal lobe was involved in 88%, the insula in 70% [@Singh2016].'][n]);
    }
  });
})();
/* ================================================================ hsv-week5
   Six months on one line: what she can name, what she can keep, the virus and the antibody in her fluid, and the treatments. The room votes on Day 35.
   Values: dossiers/hsv.facts.md sections 5, 9 and 11, flowsheet fs-lang. Autoimmune encephalitis after this infection: 14 of 51 (Armangue 2018), 9 of 154 (Duerlund 2026). Virus relapse: PCR negative in all 13 relapse samples (Skoldenberg 2006). */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-week5']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  const X = d => d > 61 ? 1396 : 306 + d * 16.3, NAME = [[0, 2], [3, 3], [13, 5], [28, 6], [35, 4], [48, 7], [180, 8]], UP = [28, 35, 39, 59, 180];
  G.define('week5', {
    wide: [1456, 522], steps: 4,
    aria: 'Six months of tests: objects named, words kept, the virus and an antibody in the spinal fluid, and the treatments.',
    build(x) {
      const D = x.D = {}, svg = x.svg; x.pick = null;
      const lab = (y, a, b) => { G.text(svg, 0, y, a, { c: 'm' }); G.text(svg, 0, y + 28, b, { c: 's' }); };
      lab(98, 'Things she can name', 'of 8'); lab(232, 'New words she keeps', 'of 3, after two minutes'); lab(306, 'The virus', 'PCR in the spinal fluid'); lab(446, 'Treatment', ''); D.ab = x.g(svg); G.text(D.ab, 0, 376, 'An antibody', { c: 'm' }); G.text(D.ab, 0, 404, 'against the NMDA receptor', { c: 's' }); D.q = x.g(svg); G.text(D.q, 0, 384, 'one more row, after the vote', { c: 's' });
      [184, 270, 342, 412].forEach(y => S('path', { d: 'M0 ' + y + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, svg)); S('path', { d: 'M286 488H1318M1362 488H1456', stroke: C.navy, 'stroke-width': 2.4 }, svg); S('path', { d: 'M1322 498l12 -20M1346 498l12 -20', stroke: C.navy, 'stroke-width': 2 }, svg);
      [0, 7, 14, 21, 28, 35, 42, 49, 56].forEach(d => { S('path', { d: 'M' + r1(X(d)) + ' 488v8', stroke: C.navy, 'stroke-width': 2 }, svg); G.text(svg, X(d), 517, d ? String(d) : 'Day 0', { a: 'middle', c: 's' }); }); G.text(svg, X(180), 517, 'month 6', { a: 'middle', c: 's' });
      D.now = x.g(svg); D.band = S('rect', { x: r1(X(33)), y: 0, width: r1(X(40) - X(33)), height: 488, fill: mix(C.crimson, C.cream, .9) }, D.now); svg.insertBefore(D.now, svg.firstChild);
      D.it = []; const put = (d, fn) => { const g = x.g(svg); fn(g); D.it.push({ g, d }); };
      NAME.forEach(q => put(q[0], g => { const cx = X(q[0]) + (q[0] === 0 ? 4 : 0); for (let i = 0; i < 8; i++) S('rect', { x: r1(cx - 17), y: r1(158 - i * 15.4), width: 34, height: 12, fill: i < q[1] ? (q[0] === 35 ? C.crimson : C.navy) : 'transparent', stroke: i < q[1] ? 'none' : C.g2, 'stroke-width': 1.6 }, g); G.text(g, cx, 38, String(q[1]), { a: 'middle', c: 'big', size: 32, fill: q[0] === 35 ? C.crimsonD : null }); for (let i = 0; i < 3; i++) S('rect', { x: r1(cx - 17), y: 246 - i * 15.4, width: 34, height: 12, fill: 'transparent', stroke: C.g3, 'stroke-width': 1.6 }, g); }));
            const dot = (d, y, on, s, a) => put(d, g => { const cx = X(d); S('circle', { cx, cy: y, r: 9, fill: on ? C.crimson : C.cream, stroke: on ? C.crimsonD : C.slate, 'stroke-width': 2.4 }, g); G.text(g, cx + (a === 'end' ? -18 : 18), y + 7, s, { c: on ? 'b x' : 's', a }); });
      dot(0, 306, true, 'found, 9,800 copies per mL'); dot(37, 306, false, 'not found, Day 37'); dot(38.9, 376, true, 'found, in fluid and blood, Day 39'); put(38.9, g => { S('circle', { cx: X(0), cy: 376, r: 9, fill: C.cream, stroke: C.slate, 'stroke-width': 2.4 }, g); G.text(g, X(0) + 18, 383, 'none, in the fluid of Day 0', { c: 's' }); });
      const bar = (d, a, b, s, c, dy) => put(d, g => { S('rect', { x: r1(X(a)), y: 432, width: Math.max(7, r1(X(b) - X(a))), height: 22, fill: c }, g); if (s) G.text(g, X(a) + (dy ? 0 : 10), dy ? 470 : 449, s, { c: dy ? 's' : 'b', fill: dy ? null : C.white }); });
      bar(0, 0, 21, 'acyclovir, 21 days', C.blue); bar(35, 35, 37, '', C.blue); bar(38, 37.2, 40.4, '', C.slate); put(38, g => G.text(g, X(37.2), 475, 'steroids, IVIG', { c: 's' })); [45, 59].forEach(d => put(d, g => { S('rect', { x: r1(X(d)) - 5, y: 432, width: 10, height: 22, fill: C.navy }, g); })); put(59, g => G.text(g, X(45) + 14, 450, 'rituximab, twice', { c: 's' }));
      [[28, 'home', 0], [33, '', 0]].forEach(q => { if (q[1]) put(q[0], g => { S('path', { d: 'M' + r1(X(q[0])) + ' 412V488', stroke: C.g3, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, g); G.text(g, X(q[0]) - 8, 476, q[1], { c: 's', a: 'end' }); }); });
      D.say = x.g(svg); [['Day 33: she stops sleeping', 40], ['Day 34: David is “a man', 74], ['wearing David”', 99], ['Day 35: the months', 133], ['stop at October', 158]].forEach(q => G.text(D.say, X(40.6), q[1], q[0], { c: q[1] === 40 ? 'b' : '' }));
      D.b = [['v', 'The virus is back', 974, 196], ['n', 'Something new', 1182, 176]].map(q => { const b = G.at(x, q[2], 206, q[3], 42, q[1], () => { x.pick = q[0]; D.b.forEach(e => e.setAttribute('aria-pressed', String(e.__k === x.pick))); }); b.__k = q[0]; return b; });
    },
    run(x, n, how) {
      const D = x.D, up = UP[n], from = n ? UP[n - 1] : -1; D.it.forEach(q => { const on = q.d <= up; x.show(q.g, on, null); if (how && on && q.d > from) { x.show(q.g, false); x.later(150 + Math.min(900, (q.d - from) * 60), () => x.show(q.g, true)); } });
      x.show(D.now, n >= 1 && n <= 2); x.show(D.say, n === 1); x.show(D.ab, n >= 2); x.show(D.q, n < 2); D.b.forEach(b => G.vis(b, n === 1));
      x.cap(['Three weeks of acyclovir, then rehabilitation. The names come back, and on Day 28 she goes home with 6 of 8. <b>Look at the second row.</b>',
        '<b>Week 5.</b> No fever. The words are going again, and this time the attention fails with them. The virus, or something new? Vote.',
        (x.pick ? (x.pick === 'n' ? '<b>Something new, as you said.</b> ' : '<b>Not the virus.</b> ') : '<b>Something new.</b> ') + 'The virus is gone, and an antibody has appeared that was not there on Day 0. The infection broke nerve cells open, and that is thought to have shown the immune system one of their receptors.',
        '<b>It can be treated.</b> Steroids and immunoglobulin, started before the antibody result was back, then rituximab. This second illness followed in 14 of 51 people in Spain [@Armangue2018] and in 9 of 154 in Denmark [@Duerlund2026]. How it is treated comes next.',
        '<b>Month 6.</b> She names all eight and talks almost as she used to. New words still do not stay. She keeps her life in a notebook.'][n]);
    }
  });
})();
/* ================================================================ hsv-second
   How the second illness is treated, in the order in which the team did it: samples, cover the virus, treat the immune system, sleep, second line.
   Values: dossiers/hsv.facts.md sections 5 and 11. Doses and order: Abboud 2021 (methylprednisolone 1 g a day for 3 to 7 days, immunoglobulin 2 g/kg over 2 to 5 days, second line after 2 to 4 weeks), Abboud 2021b (quetiapine), Cleaver 2025 (rituximab, 225 collected cases). */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-second']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  const X = d => d <= 41 ? 604 + (d - 35) * 86 : 1120 + (d - 41) * 15.2, LY = i => 42 + i * 95;
  const LANE = [['Samples first, all on one evening', 'tap, MRI, EEG; blood for antibodies and for\nhepatitis B, HIV and tuberculosis'], ['Against the virus, until it is ruled out', 'acyclovir 570 mg every 8 hours, with water'], ['Against the immune system, next morning', 'methylprednisolone 1,000 mg a day and\nimmunoglobulin 0.4 g/kg a day, five days'], ['Let her sleep', 'quetiapine 25 mg at night, no haloperidol;\nlevetiracetam goes on'], ['Better, and not well: the second line', 'rituximab 1,000 mg, twice, two weeks apart;\ncyclophosphamide is the reserve']], ASK = ['before anything else', 'tonight', 'tomorrow morning', 'every night', 'in two to four weeks'];
  G.define('second', {
    wide: [1456, 578], steps: 5,
    aria: 'Five rows on a line of days from Day 35 to Day 62: samples, acyclovir until the PCR is negative, steroid and immunoglobulin from the next morning, quetiapine at night, and rituximab on Day 45 and Day 59.',
    build(x) {
      const D = x.D = { l: [] }, svg = x.svg;
      S('path', { d: 'M0 ' + LY(0) + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, svg); G.text(svg, X(35), 24, 'Day 35 is the day she came in', { c: 's' });
      LANE.forEach((q, i) => {
        const y = LY(i), g = S('g', { class: 'hs-hit hs-f' }, svg); S('path', { d: 'M0 ' + (y + 95) + 'H1456', stroke: C.hair, 'stroke-width': 1.5 }, g); S('rect', { x: 0, y, width: 1456, height: 95, fill: 'transparent' }, g);
        G.text(g, 0, y + 35, String(i + 1), { c: 'big', size: 30 }); const k = x.g(g); G.text(k, 40, y + 33, ASK[i], { c: 's', size: 24 }); const h = x.g(g); G.text(h, 40, y + 33, q[0], { c: 'm' }); G.text(h, 40, y + 59, q[1], { c: 's', lh: 25 }); g.addEventListener('click', () => x.api.setStep(i + 1)); D.l.push({ g, h, k, b: x.g(g) });
      });
      /* 1 samples */
      const A = D.l[0].b, y0 = LY(0) + 48; [['lp', 0], ['mri', 1], ['cult', 2]].forEach(q => G.obj(A, q[0], X(35) + 34 + q[1] * 78, y0, .62)); G.text(A, X(35) + 250, y0 - 8, 'before the first bottle: afterwards her blood', { c: '' }); G.text(A, X(35) + 250, y0 + 18, 'also carries the antibodies of the donors', { c: '' });
      /* 2 acyclovir */
      const V = D.l[1].b, y1 = LY(1) + 32; S('rect', { x: r1(X(35.3)), y: y1, width: r1(X(37.43) - X(35.3)), height: 30, fill: C.blue }, V); G.text(V, X(35.3) + 12, y1 + 22, 'acyclovir', { c: 'b', fill: C.white }); S('path', { d: 'M' + r1(X(37.43)) + ' ' + (y1 - 9) + 'V' + (y1 + 39), stroke: C.navy, 'stroke-width': 4 }, V); G.text(V, X(37.43) + 14, y1 + 22, 'Day 37: the PCR finds no virus. Stop.', {});
      /* 3 steroid and immunoglobulin, five days each; the antibody result */
      const M = D.l[2].b, y2 = LY(2); for (let d = 36; d <= 40; d++) { S('rect', { x: r1(X(d)), y: y2 + 15, width: 62, height: 28, fill: C.blue }, M); S('rect', { x: r1(X(d)), y: y2 + 51, width: 62, height: 28, fill: C.sky }, M); }
      G.text(M, X(36) - 12, y2 + 36, '1 g', { a: 'end', c: 'b' }); G.text(M, X(36) - 12, y2 + 72, '25 g', { a: 'end', c: 'b' }); G.text(M, X(41) + 14, y2 + 36, 'steroid', {}); G.text(M, X(41) + 14, y2 + 72, 'immunoglobulin', {});
      D.ab = x.g(svg); S('path', { d: 'M' + r1(X(39.86)) + ' ' + (LY(1) + 74) + 'V' + (LY(3)), stroke: C.crimson, 'stroke-width': 3.4, 'stroke-dasharray': '7 5' }, D.ab); G.text(D.ab, X(39.86) + 12, LY(1) + 86, 'Day 39: antibody found', { c: 'b x' });
      /* 4 sleep */
      const Q = D.l[3].b, y3 = LY(3) + 32; S('rect', { x: r1(X(35.6)), y: y3, width: r1(1440 - X(35.6)), height: 30, fill: mix(C.blue, C.white, .62) }, Q); G.text(Q, X(35.6) + 12, y3 + 22, 'quetiapine, every night to Day 62; somebody she knows stays with her', {});
      /* 5 second line */
      const R = D.l[4].b, y4 = LY(4) + 32; [45, 59].forEach(d => { S('rect', { x: r1(X(d)), y: y4, width: 16, height: 30, fill: C.blue }, R); G.text(R, X(d) - 10, y4 + 22, 'Day ' + d, { c: 'b', a: 'end' }); }); G.text(R, X(35.05), y4 + 22, 'decide within two to four weeks', {}); S('path', { d: 'M' + r1(X(48)) + ' ' + (y4 + 40) + 'v22', stroke: C.navy, 'stroke-width': 2 }, R);
      G.text(R, X(48), y4 - 10, 'home, Day 48', { a: 'middle', c: 's' }); S('path', { d: 'M' + r1(X(48)) + ' ' + (y4 - 4) + 'v44', stroke: C.g3, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, R);
      /* axis */
      const ya = LY(5) + 14; S('path', { d: 'M' + X(35) + ' ' + ya + 'H1456', stroke: C.navy, 'stroke-width': 2.4 }, svg); S('path', { d: 'M' + r1(X(42.6)) + ' ' + (ya + 9) + 'l10 -18m6 18l10 -18', stroke: C.navy, 'stroke-width': 2, fill: 'none' }, svg); [35, 36, 37, 38, 39, 40, 45, 52, 59].forEach(d => { S('path', { d: 'M' + r1(X(d)) + ' ' + ya + 'v8', stroke: C.navy, 'stroke-width': 2 }, svg); G.text(svg, X(d) + (d < 41 ? 43 : 0), ya + 32, d === 35 ? 'Day 35' : String(d), { a: 'middle', c: 's' }); });
    },
    run(x, n) {
      const D = x.D; D.l.forEach((q, i) => { x.show(q.h, n > i, null); x.show(q.b, n > i, null); x.show(q.k, n <= i, null); q.g.style.opacity = n === 0 || n === i + 1 || n > 5 ? 1 : .62; }); x.show(D.ab, n >= 3);
      x.cap(['<b>Day 35, evening. Two illnesses are possible, and both can be treated.</b> What do you draw tonight, what do you give tonight, and what starts tomorrow?',
        '<b>The samples come first, because the treatment spoils them.</b> Cells, PCR and antibodies from the fluid; antibodies from the blood as well. Rituximab, if she needs it, asks for a hepatitis B result.',
        '<b>Tonight: the virus.</b> Only a PCR can rule it out, and that takes a day or two. Until then acyclovir runs again, with water and a creatinine every morning.',
        '<b>Tomorrow: the immune system.</b> A steroid and immunoglobulin together [@Abboud2021]. The antibody result came three days later, and nobody waited for it. Plasma exchange would take the place of immunoglobulin; given after it, it washes it out.',
        '<b>Every night: sleep.</b> She has not slept for two nights. Quetiapine is the usual choice; haloperidol can make a seizure more likely [@Abboud2021b].',
        '<b>Day 45: she sleeps, knows David, and is still suspicious.</b> Rituximab removes B cells, from which antibody makers grow. In 225 collected cases, mostly children, fewer did badly with it (odds ratio 0.44, 95% CI 0.19 to 0.98) [@Cleaver2025].'][n]);
    }
  });
})();

/* ================================================================ hsv-lives
   One hundred people after this infection: how many look after their own affairs, on leaving the hospital and 6 to 12 months later. Singh 2016: 16 of 45 and 27 of 41 (modified Rankin 0 to 2); intervals (Wilson) from work/hsv/charts.mjs. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-lives']) return;
  const S = G.S, C = G.C, mix = G.mix, r1 = G.r1;
  const T = [{ n: 36, a: 'on leaving the hospital', b: '16 of 45 people followed, 95% interval 23 to 50' }, { n: 66, a: 'six to twelve months later', b: '27 of 41 people followed, 95% interval 51 to 78' }];
  G.define('lives', {
    wide: [706, 432], steps: 1,
    aria: 'One hundred small people: 36 manage their own lives when they leave the hospital, 66 six to twelve months later.',
    build(x) {
      const D = x.D = {}, svg = x.svg; D.n = G.text(svg, 0, 60, '', { c: 'big', size: 76 }); D.a = G.text(svg, 104, 30, '', { c: 'm' }); D.b = G.text(svg, 104, 59, '', { c: 's' });
      D.p = []; for (let i = 0; i < 100; i++) { const g = S('g', { class: 'hs-c', transform: 'translate(' + r1(17 + (i % 20) * 35.3) + ' ' + (146 + Math.floor(i / 20) * 70) + ') scale(1.3)' }, svg); G.person(g, (i * 7) % 3 !== 0); D.p.push(g); }
      D.put = k => { D.p.forEach((g, i) => g.setAttribute('fill', i < Math.min(k, 36) ? C.navy : i < k ? C.blue : C.g2)); D.n.textContent = String(Math.round(k)); }; void mix;
    },
    run(x, n, how) { const D = x.D, q = T[n]; D.a.textContent = 'of 100, ' + q.a; D.b.textContent = q.b; if (how && n === 1) x.tween(1500, t => D.put(36 + 30 * t), { ease: G.ease.lin }); else D.put(q.n); }
  });
})();
/* ================================================================ hsv-trials
   Deaths in the three randomized trials and in France today, as columns. Counts: Whitley 1977 (7 of 10, 5 of 18), Skoldenberg 1984 (12 of 24, 5 of 27), Whitley 1986 (20 of 37, 9 of 32), Sauvage 2024 (235 of 1,425). Lines: Wilson 95% intervals. Blue = acyclovir. */
(function () {
  'use strict';
  const G = window.HSVFIG; if (!G || G.defs['hsv-trials']) return;
  const S = G.S, C = G.C, r1 = G.r1;
  const ci = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [100 * p, 100 * (c - h) / d, 100 * (c + h) / d]; };
  const T = [['1977', [['placebo', 7, 10], ['vidarabine', 5, 18]]], ['1984, Sweden', [['vidarabine', 12, 24], ['acyclovir', 5, 27, 1]]], ['1986', [['vidarabine', 20, 37], ['acyclovir', 9, 32, 1]]], ['France today', [['acyclovir', 235, 1425, 1]]]];
  const W = 82, IN = 14, GAP = 40, Y0 = 452, Y = v => Y0 - v * 3.82;
  G.define('trials', {
    wide: [815, 530], steps: 0, caption: false,
    aria: 'Deaths by treatment: 70 percent with placebo in 1977, about half with vidarabine in 1984 and 1986, 19 and 28 percent with acyclovir, and 16.5 percent in France today.',
    build(x) {
      const D = x.D = { b: [] }, svg = x.svg; G.text(svg, 0, 20, 'Died, percent', { c: 's' });
      [0, 25, 50, 75, 100].forEach(v => { S('path', { d: 'M52 ' + r1(Y(v)) + 'H815', stroke: v ? C.hair : C.navy, 'stroke-width': v ? 1.4 : 2.4 }, svg); G.text(svg, 42, Y(v) + 7, String(v), { a: 'end', c: 's' }); });
      let px = 72; T.forEach(q => {
        const x0 = px; q[1].forEach((b, i) => {
          const e = ci(b[1], b[2]), cx = px + W / 2, r = S('rect', { x: px, y: r1(Y(e[0])), width: W, height: r1(Y0 - Y(e[0])), fill: b[3] ? C.blue : C.g2 }, svg), g = x.g(svg);
          S('path', { d: 'M' + cx + ' ' + r1(Y(e[1])) + 'V' + r1(Y(e[2])) + 'M' + (cx - 9) + ' ' + r1(Y(e[1])) + 'h18M' + (cx - 9) + ' ' + r1(Y(e[2])) + 'h18', stroke: C.navy, 'stroke-width': 2.2, fill: 'none' }, g);
          G.text(g, cx, Y(e[2]) - 34, b[2] > 999 ? '16.5%' : Math.round(e[0]) + '%', { a: 'middle', c: 'm halo' }); G.text(g, cx, Y(e[2]) - 11, b[1] + ' of ' + b[2].toLocaleString('en-US'), { a: 'middle', c: 's halo' });
          G.text(svg, cx, Y0 + 28, b[0], { a: 'middle', c: b[3] ? 'b' : '', fill: b[3] ? C.blue : null }); D.b.push({ r, g, y: Y(e[0]) }); px += W + (i < q[1].length - 1 ? IN : 0);
        });
        S('path', { d: 'M' + x0 + ' ' + (Y0 + 42) + 'H' + px, stroke: C.navy, 'stroke-width': 2 }, svg); G.text(svg, (x0 + px) / 2, Y0 + 70, q[0], { a: 'middle', c: 'b' }); px += GAP;
      });
    },
    run(x) { const D = x.D; D.b.forEach(q => x.show(q.g, false)); x.tween(900, k => D.b.forEach(q => { q.r.setAttribute('y', r1(Y0 - (Y0 - q.y) * k)); q.r.setAttribute('height', r1((Y0 - q.y) * k)); }), { done: () => D.b.forEach(q => x.show(q.g, true)) }); }
  });
})();
