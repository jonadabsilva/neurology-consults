/* Figures made for the rpd case (George Whitfield). Every number comes from dossiers/rpd.facts.md or dossiers/rpd.md.
   Kinds, in the order of the lesson:
     rpd-speed      how fast a mind fails: MoCA against weeks, his two points, predict then test        (5 steps)
     rpd-drawings   the library stair in pencil: June, day -41, day 0; then clock, cube and writing     (5 steps)
     rpd-vision     what he sees: one object, one letter at a time, the hand that misses, the brain     (5 steps)
     rpd-board      the first 48 hours: twenty orders against treatable causes, the room picks ten      (5 steps)
     rpd-patterns   five causes of a bright cortex on diffusion: match them, then his scan, then ADC    (4 steps)
     rpd-fold       one protein, two shapes: fold, stack, break and double, and the test that copies it (3 steps)
     rpd-tests      how good each test is, and what a negative one still leaves                         (4 steps)
   Contract (DESIGN.md section 8): plain ES2019, el.__api = { steps, setStep(n), getStep(), destroy() }, setStep pure
   and clamped, no keyboard, no wheel, no network beyond the pictures in img/ next to this file.
   The patient's RIGHT is on the LEFT of every picture.
   Built from work/rpd/fig2/src/*.js by work/rpd/fig2/build.sh; pictures by work/rpd/fig2 (blend/, pencil/, dwi/, py/). */

/* ==================================================================== shared core */
(function () {
  'use strict';
  if (window.__RPDFIG) return;
  const NS = 'http://www.w3.org/2000/svg';
  const SRC = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || '';
  const C = {
    crim: 'var(--nv-crimson,#B81D24)', crimD: 'var(--nv-crimson-d,#961720)', navy: 'var(--nv-navy,#0F2B4C)',
    blue: 'var(--nv-blue,#0072B2)', sky: 'var(--nv-sky,#4BA1D4)', slate: 'var(--nv-slate,#3B5B7C)',
    lav: 'var(--nv-lav,#AE7EB8)', g1: 'var(--nv-g1,#DCE2E8)', g2: 'var(--nv-g2,#B9C3CE)', g3: 'var(--nv-g3,#8A99A8)',
    ink: 'var(--nv-ink,#1A1A1A)', muted: 'var(--nv-muted,#525C68)', hair: 'var(--nv-hair,#C8C2B4)',
    band: 'var(--nv-band,#ECE8DD)'
  };
  const F = window.__RPDFIG = { C: C, NS: NS, W: 1456 };
  const NIL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';   /* one clear pixel until the picture is needed */
  const EASE = 'cubic-bezier(.22,1,.36,1)';

  F.url = f => {
    const base = SRC.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
    if (base) return base + 'img/' + f;
    return window.CONSULT && window.CONSULT.url ? window.CONSULT.url('img/' + f) : 'img/' + f;
  };
  F.mk = (tag, at, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in at || {}) if (at[k] !== null && at[k] !== undefined) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  F.txt = (s, at, parent) => { const t = F.mk('text', at, parent); t.textContent = s; return t; };
  F.div = (cls, parent, html, tag) => {
    const d = document.createElement(tag || 'div');
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    if (parent) parent.appendChild(d);
    return d;
  };
  F.still = () => {
    if (window.CONSULT && typeof window.CONSULT.reduced === 'function') return !!window.CONSULT.reduced();
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  /* text with citation markers: numbered when a case is open, dropped on a bare test page */
  F.T = s => {
    /* the engine numbers only what the slides and the chart cite: a key it has not met is left out instead of shown as "?" */
    if (window.CONSULT && typeof window.CONSULT.T === 'function') return String(window.CONSULT.T(s)).replace(/\s*<sup class="ref missing"[^>]*>\?<\/sup>/g, '');
    return String(s).replace(/\s*\[@[^\]]+\]/g, '');
  };
  F.opts = el => { try { return JSON.parse(el.getAttribute('data-opts') || '{}') || {}; } catch (e) { return {}; } };

  function css() {
    if (document.getElementById('rpd-fig-css')) return;
    const s = document.createElement('style');
    s.id = 'rpd-fig-css';
    s.textContent = [
      '.rpdf{font-family:Arial,Helvetica,sans-serif;color:' + C.ink + ';line-height:1.38;text-align:left}',
      '.rpdf *{box-sizing:border-box}',
      '.rpdf-head{display:flex;align-items:baseline;gap:0 1em;flex-wrap:wrap;margin:0 0 .42em;line-height:1.3}',
      '.rpdf-head b{font-weight:700;color:' + C.navy + ';font-size:1.09em;white-space:nowrap}',
      '.rpdf-head span{font-size:.93em;color:' + C.muted + '}',
      '.rpdf-head i{font:italic 1.12em/1.25 Georgia,"Times New Roman",serif;color:' + C.navy + '}',
      '.rpdf-stage{position:relative;width:100%}',
      '.rpdf-stage.pic{overflow:hidden}',
      '.rpdf-stage>svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;overflow:visible}',
      '.rpdf svg text{font-family:Arial,Helvetica,sans-serif;font-variant-numeric:tabular-nums}',
      '.rpdf .lay{position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;pointer-events:none}',
      '.rpdf .lay img,.rpdf .lay canvas{position:absolute;display:block;max-width:none;user-select:none;-webkit-user-drag:none}',
      '.rpdf .full{left:0;top:0;width:100%;height:100%}',
      '.rpdf-foot{display:flex;align-items:flex-start;justify-content:space-between;gap:1.2em;margin-top:.5em}',
      '.rpdf-cap{margin:0;font-size:1em;line-height:1.38;flex:1 1 auto;max-width:66em}',
      '.slide .rpdf-cap{margin:0}',
      '.rpdf-ctl{display:flex;gap:.28em;flex-wrap:wrap;align-items:center;justify-content:flex-end;flex:0 0 auto;max-width:21em}',
      '.slide .rpdf-ctl:not(:has(button:not(.step-ctl))){display:none}',
      '.rpdf button{font-family:inherit}',
      '.rpdf-ctl button{border:1.5px solid ' + C.hair + ';background:#fff;color:' + C.navy + ';font-size:.91em;line-height:1.2;',
      'padding:.34em .66em;border-radius:2px;cursor:pointer;white-space:nowrap}',
      '.rpdf-ctl button[aria-pressed=true]{background:' + C.navy + ';border-color:' + C.navy + ';color:#fff}',
      '.rpdf button:focus-visible{outline:2px solid ' + C.blue + ';outline-offset:2px}',
      '.rpdf [data-fade]{transition:opacity .42s ' + EASE + '}',
      '@media (prefers-reduced-motion: reduce){.rpdf [data-fade]{transition:none!important}}'
    ].concat(F.moreCss || []).join('\n');
    document.head.appendChild(s);
  }
  F.css = rules => { F.moreCss = (F.moreCss || []).concat(rules); };

  /* head line + stage + caption + buttons. cfg: { w, h, pic, head, caps, aria } */
  F.scaffold = (el, cfg) => {
    css();
    el.textContent = '';
    el.classList.add('rpdf');
    const ui = { el: el, w: cfg.w, h: cfg.h };
    if (cfg.head !== false) ui.head = F.div('rpdf-head', el);
    ui.stage = F.div('rpdf-stage' + (cfg.pic ? ' pic' : ''), el);
    ui.stage.style.aspectRatio = cfg.w + ' / ' + cfg.h;
    if (cfg.svg !== false) ui.svg = F.mk('svg', { viewBox: '0 0 ' + cfg.w + ' ' + cfg.h, role: 'img', 'aria-label': cfg.aria || '' }, ui.stage);
    else { ui.stage.setAttribute('role', 'group'); ui.stage.setAttribute('aria-label', cfg.aria || ''); }
    const foot = F.div('rpdf-foot', el);
    ui.cap = F.div('rpdf-cap', foot, '', 'p');
    ui.ctl = F.div('rpdf-ctl', foot);
    /* the caption keeps the height of the longest one, so nothing jumps; on a slide the picture gives way if the title needs two lines */
    let last = '';
    ui.fit = () => {
      if (!el.isConnected || !el.clientWidth) return;
      el.classList.toggle('rpdf-n', el.clientWidth < 900);
      const key = el.clientWidth + '/' + getComputedStyle(el).fontSize, box = el.closest('.slide .content');
      if (key !== last) {
        last = key;
        const t = ui.cap.cloneNode(false);
        t.style.cssText = 'position:absolute;visibility:hidden;min-height:0;width:' + ui.cap.clientWidth + 'px';
        foot.appendChild(t);
        let m = 0;
        (cfg.caps || []).forEach(c => { t.innerHTML = c.replace(/\s*\[@[^\]]+\]/g, '<sup class="ref">12</sup>'); m = Math.max(m, t.offsetHeight); });
        t.remove();
        ui.cap.style.minHeight = m + 'px';
      }
      ui.stage.style.width = '';
      if (!box || cfg.flow) return;
      const r = box.getBoundingClientRect(), k = r.height / (box.clientHeight || 1) || 1;
      const top = (el.getBoundingClientRect().top - r.top) / k, over = top + el.offsetHeight - box.clientHeight;
      if (over > 1 && ui.stage.offsetHeight - over > 160) ui.stage.style.width = Math.floor((ui.stage.offsetHeight - over) * cfg.w / cfg.h) + 'px';
    };
    if (window.ResizeObserver) { ui.ro = new ResizeObserver(() => requestAnimationFrame(ui.fit)); ui.ro.observe(el.parentElement || el); }
    return ui;
  };
  F.steps = (ctl, n, onPick) => {
    const bs = [];
    for (let i = 0; i <= n; i += 1) {
      const b = F.div('step-ctl', ctl, String(i + 1), 'button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Step ' + (i + 1));
      b.addEventListener('click', () => onPick(i));
      bs.push(b);
    }
    return cur => bs.forEach((b, k) => b.setAttribute('aria-pressed', k === cur ? 'true' : 'false'));
  };
  F.button = (ctl, text, fn, slideToo) => {
    const b = F.div(slideToo ? '' : 'step-ctl', ctl, text, 'button');
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  };
  /* cfg: { steps, set(n, before), o, destroy } */
  F.api = (el, ui, cfg) => {
    let cur = -1;
    const mark = cfg.o.stepButtons === false ? null : F.steps(ui.ctl, cfg.steps, k => api.setStep(k));
    if (mark && cfg.extra) cfg.extra();
    const api = {
      steps: cfg.steps,
      setStep: n => {
        n = Math.max(0, Math.min(cfg.steps, Math.round(Number(n)) || 0));
        const was = cur;
        cur = n;
        F.stop(el);
        cfg.set(n, was);
        if (mark) mark(n);
        return n;
      },
      getStep: () => cur,
      destroy: () => {
        F.stop(el);
        if (ui.ro) ui.ro.disconnect();
        if (cfg.destroy) cfg.destroy();
        el.__api = null;
        el.textContent = '';
        el.classList.remove('rpdf');
      }
    };
    el.__api = api;
    api.setStep(cfg.o.step || 0);
    ui.fit();
    return api;
  };
  /* running tweens and timers of a figure: all of them stop on a step change, on destroy and when the figure leaves the page */
  F.run = (el, ms, fn, done, delay) => {
    const list = el.__rpdrun = el.__rpdrun || [];
    const job = { live: true };
    list.push(job);
    if (F.still() || ms <= 0) { fn(1); if (done) done(); return job; }
    let t0 = 0;
    const f = now => {
      if (!job.live || !el.isConnected) return;
      if (!t0) t0 = now + (delay || 0);
      const k = Math.max(0, Math.min(1, (now - t0) / ms));
      if (now >= t0) fn(k);
      if (k < 1) requestAnimationFrame(f); else if (done) done();
    };
    requestAnimationFrame(f);
    return job;
  };
  F.after = (el, ms, fn) => {
    const list = el.__rpdrun = el.__rpdrun || [], job = { live: true };
    list.push(job);
    job.t = setTimeout(() => { if (job.live && el.isConnected) fn(); }, ms);
    return job;
  };
  F.stop = el => { (el.__rpdrun || []).forEach(j => { j.live = false; clearTimeout(j.t); }); el.__rpdrun = []; };
  F.io = k => k * k * (3 - 2 * k);
  /* opacity with the house timing; ms = 0 at once, any other number sets the duration. A layer that is not shown catches no clicks */
  F.fade = (g, on, ms) => {
    const v = on === true ? 1 : (on === false ? 0 : Number(on));
    g.setAttribute('data-fade', '');
    g.style.transition = ms === undefined ? '' : (ms === 0 ? 'none' : 'opacity ' + ms + 'ms ' + (ms > 700 ? 'ease-in-out' : EASE));
    g.style.opacity = v;
    g.style.pointerEvents = v <= 0.02 ? 'none' : (g.classList && g.classList.contains('lay') ? '' : '');
  };
  /* a picture as a layer: box in design px of the stage; it is fetched when its step (or the one before) is on */
  F.pic = (parent, file, ui, box) => {
    const i = document.createElement('img');
    i.alt = '';
    i.decoding = 'async';
    i.draggable = false;
    i.dataset.f = file;
    i.src = NIL;
    if (box) i.style.cssText = 'left:' + box[0] / ui.w * 100 + '%;top:' + box[1] / ui.h * 100 + '%;width:' + box[2] / ui.w * 100 + '%;height:' + box[3] / ui.h * 100 + '%';
    else i.className = 'full';
    parent.appendChild(i);
    return i;
  };
  F.need = root => { root.querySelectorAll('img[data-f]').forEach(i => { i.src = F.url(i.dataset.f); i.removeAttribute('data-f'); }); };
  F.image = file => { const i = new Image(); i.decoding = 'async'; i.src = F.url(file); return i; };
  F.point = (ui, ev) => {
    const r = ui.stage.getBoundingClientRect();
    return [(ev.clientX - r.left) / r.width * ui.w, (ev.clientY - r.top) / r.height * ui.h];
  };
  F.drawOn = (el, path, ms, delay) => {
    const len = path.getTotalLength();
    path.setAttribute('stroke-dasharray', len + ' ' + len);
    path.setAttribute('stroke-dashoffset', len);
    return F.run(el, ms, k => path.setAttribute('stroke-dashoffset', len * (1 - F.io(k))), () => { path.removeAttribute('stroke-dasharray'); path.removeAttribute('stroke-dashoffset'); }, delay);
  };
  F.register = (kind, mount) => {
    (window.WIDGETS = window.WIDGETS || []).push(function mountAll(root) {
      (root || document).querySelectorAll('[data-anim="' + kind + '"]').forEach(el => { if (!el.__api) mount(el); });
    });
  };
}());


/* ==================================================================== 1. rpd-speed
   How fast a mind fails. MoCA against weeks: Alzheimer disease from the published slope, the other rapid causes as
   schematic shapes, his two measured points, and a prediction before the second one is shown.
   Numbers: MoCA 21 on day -28 and 7 on day 0 (facts 3); Alzheimer 2.39 points a year, SD 1.88, n = 100
   [@MiyakawaLiu2022]; ratio 76, computed; auditory-only items 19 of 22 then 6 of 22 (facts 3); mute about day 49. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C;
  const L = { x0: 74, x1: 1026, y0: 40, y1: 498 }, H = 576;
  const X = w => L.x0 + (w + 12) / 24 * (L.x1 - L.x0), Y = s => L.y1 - s / 30 * (L.y1 - L.y0);
  const poly = pts => 'M' + pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join('L');
  const CURVES = [
    { id: 'ad', name: 'Alzheimer disease', sub: '2.4 points a year', color: C.navy, dash: null,
      pts: [[-12, 21.5], [-4, 21], [4, 20.6], [12, 20.3]] },
    { id: 'rad', name: 'Rapid Alzheimer disease', sub: 'schematic: steeper, still steady', color: C.navy, dash: '9 7',
      pts: [[-12, 22.8], [-4, 21], [12, 17.4]] },
    { id: 'dlb', name: 'Lewy body dementia', sub: 'schematic: it swings', color: C.slate, dash: '9 7',
      pts: [[-12, 23], [-10, 20.4], [-8, 22.4], [-6, 19.6], [-4, 21], [-2, 18], [0, 19.6], [2, 16.2], [4, 18], [6, 14.8],
        [8, 16.4], [10, 13.4], [12, 15]] },
    { id: 'vasc', name: 'Vascular', sub: 'schematic: a step each stroke', color: C.g3, dash: '9 7',
      pts: [[-12, 24.2], [-7.5, 24], [-7.4, 21.2], [-0.2, 20.8], [0, 16.8], [5.6, 16.6], [5.8, 12.4], [12, 12.2]] },
    { id: 'ae', name: 'Autoimmune, treated', sub: 'schematic: it can turn', color: C.lav, dash: '9 7',
      pts: [[-12, 25.6], [-8, 24], [-4, 21], [-2, 15], [0, 11.2], [1.5, 12.4], [3, 16.6], [5, 20.4], [8, 22.6], [12, 23.6]] }
  ];
  const HIM = [[-4, 21], [0, 7]], HIM_ON = [[0, 7], [4, 3.4], [7, 1.2], [11, 0]];
  const CAPS = [
    'Four weeks ago a memory clinic scored his thinking: <b>21 of 30</b> on the MoCA, a 30-point bedside test. ' +
    'Alzheimer disease takes about <b>2.4 points a year</b> off that test (SD 1.9, n = 100) [@MiyakawaLiu2022]. ' +
    'Across the whole width of this chart, that is one point.',
    'He is in front of you today, 28 days later. <b>Where does his score land?</b> Click anywhere in the chart to put ' +
    'the room\u2019s answer on today\u2019s line, then show the answer.',
    'He scored <b>7 of 30</b>: 14 points in 28 days, about <b>75 times</b> the rate of Alzheimer disease ' +
    '[@MiyakawaLiu2022] (computed). A slope this steep is not a faster version of the common disease. It is a ' +
    'different list.',
    'The other causes of a mind failing in weeks have shapes of their own: a step with each stroke, swings from one ' +
    'day to the next, a fall that turns when treatment starts. None of them is a straight line down.',
    'An architect who cannot see a whole picture is punished twice by this test. Take the drawing and naming items ' +
    'away, score only what he hears: <b>19 of 22, then 6 of 22</b>. The fall is in the man, not in his eyes.',
    'Speed is the first sorting test. A dementia within a year of the first symptom counts as rapidly progressive. ' +
    'Such patients lost 14.4 points a year (SD 5.3) on an 18-point scale of thinking and daily life, against 4.3 ' +
    '(SD 4.3) in slower illness [@Satyadev2026].'
  ];

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, {
      w: F.W, h: H, head: false, caps: CAPS, aria: 'Line chart of a 30-point thinking score against weeks, with several courses of illness.'
    });
    const svg = ui.svg, Z = el.clientWidth && el.clientWidth < 900 ? 1.2 : 1;
    let guess = null, cur = 0;
    const T = (s, x, y, z, at, g) => F.txt(s, Object.assign({ x: x, y: y, 'font-size': z * Z, fill: C.ink }, at || {}), g || svg);

    /* frame */
    const ax = F.mk('g', {}, svg);
    F.mk('rect', { x: L.x0, y: Y(30), width: L.x1 - L.x0, height: Y(26) - Y(30), fill: C.g1, opacity: 0.55 }, ax);
    T('normal: 26 to 30', L.x0 + 16, Y(28) + 7, 20, { fill: C.muted }, ax);
    [0, 10, 20, 30].forEach(s => {
      if (s && s < 30) F.mk('line', { x1: L.x0, y1: Y(s), x2: L.x1, y2: Y(s), stroke: C.hair, 'stroke-width': 1, opacity: 0.8 }, ax);
      T(String(s), L.x0 - 14, Y(s) + 7, 20, { 'text-anchor': 'end', fill: C.muted }, ax);
    });
    T('MoCA score', L.x0 - 46, 20, 20, {}, ax);
    F.mk('path', { d: 'M' + L.x0 + ',' + L.y0 + 'V' + L.y1 + 'H' + L.x1, fill: 'none', stroke: C.navy, 'stroke-width': 3 }, ax);
    [-12, -8, -4, 0, 4, 8, 12].forEach(w => {
      F.mk('line', { x1: X(w), y1: L.y1, x2: X(w), y2: L.y1 + 8, stroke: C.navy, 'stroke-width': 1.5 }, ax);
      T(w === 0 ? '0' : (w > 0 ? '+' + w : '\u2212' + (-w)), X(w), L.y1 + 33, 20, { 'text-anchor': 'middle', fill: C.muted }, ax);
    });
    T('weeks before and after the consult', (L.x0 + L.x1) / 2, L.y1 + 66, 20, { 'text-anchor': 'middle' }, ax);
    const today = F.mk('line', { x1: X(0), y1: L.y0 - 14, x2: X(0), y2: L.y1, stroke: C.navy, 'stroke-width': 1.5, 'stroke-dasharray': '3 6' }, ax);
    T('today', X(0) + 10, 20, 20, { 'font-weight': 700, fill: C.navy }, ax);

    /* courses, named at their right end, pushed apart */
    const want = CURVES.map(c => Y(c.pts[c.pts.length - 1][1])), ord = CURVES.map((c, i) => i).sort((a, b) => want[a] - want[b]);
    const at = [], gap = 70 * (Z > 1 ? 1.08 : 1);
    ord.forEach((i, k) => { at[i] = 62 + k * gap; });
    const lines = {};
    CURVES.forEach((c, i) => {
      const g = F.mk('g', {}, svg), p = F.mk('path', { d: poly(c.pts), fill: 'none', stroke: c.color, 'stroke-width': c.dash ? 3 : 4, 'stroke-linejoin': 'round', 'stroke-linecap': c.dash ? 'butt' : 'round', 'stroke-dasharray': c.dash }, g);
      F.mk('path', { d: 'M' + (L.x1 + 6) + ',' + want[i].toFixed(1) + 'L' + (L.x1 + 40) + ',' + (at[i] - 7).toFixed(1), fill: 'none', stroke: C.g3, 'stroke-width': 1.5 }, g);
      T(c.name, L.x1 + 50, at[i], 22, { 'font-weight': 700, fill: c.id === 'vasc' ? C.muted : c.color }, g);
      T(c.sub, L.x1 + 50, at[i] + 25 * Z, 20, { fill: C.muted }, g);
      lines[c.id] = { g: g, p: p };
    });

    /* the room's answer */
    const gp = F.mk('g', { 'pointer-events': 'none' }, svg);
    const hit = F.mk('rect', { x: L.x0, y: L.y0, width: L.x1 - L.x0, height: L.y1 - L.y0, fill: 'transparent', style: 'cursor:crosshair' }, svg);
    const gl = F.mk('path', { fill: 'none', stroke: C.slate, 'stroke-width': 2.5, 'stroke-dasharray': '3 7' }, gp);
    const gd = F.mk('circle', { cx: X(0), r: 10, fill: '#fff', stroke: C.slate, 'stroke-width': 3.5 }, gp);
    const gt = T('', X(0) + 22, 0, 22, { fill: C.slate, 'font-weight': 700 }, gp);
    hit.addEventListener('click', ev => {
      guess = Math.max(0, Math.min(30, Math.round((L.y1 - F.point(ui, ev)[1]) / (L.y1 - L.y0) * 30)));
      gd.setAttribute('cy', Y(guess)); gl.setAttribute('d', poly([[-4, 21], [0, guess]]));
      gt.textContent = 'the room says ' + guess; gt.setAttribute('y', Y(guess) + 8);
      if (cur < 1) el.__api.setStep(1); else show(cur);
    });

    /* his two points */
    const gh = F.mk('g', {}, svg);
    const fut = F.mk('g', {}, gh);                     /* what came after today: option "future", for the end of the case */
    F.mk('path', { d: poly(HIM_ON), fill: 'none', stroke: C.crim, 'stroke-width': 3, 'stroke-dasharray': '7 7' }, fut);
    if (!o.future) fut.style.display = 'none';
    const hp = F.mk('path', { d: poly(HIM), fill: 'none', stroke: C.crim, 'stroke-width': 6, 'stroke-linecap': 'round' }, gh);
    F.mk('circle', { cx: X(-4), cy: Y(21), r: 11, fill: C.crim, stroke: '#fff', 'stroke-width': 2.5 }, svg);
    T('21 of 30', X(-4) - 4, Y(21) + 46, 26, { 'text-anchor': 'end', 'font-weight': 700, fill: C.crimD });
    T('memory clinic, day \u221228', X(-4) - 4, Y(21) + 46 + 25 * Z, 20, { 'text-anchor': 'end', fill: C.muted });
    const end = F.mk('g', {}, gh);
    F.mk('circle', { cx: X(0), cy: Y(7), r: 11, fill: C.crim, stroke: '#fff', 'stroke-width': 2.5 }, end);
    T('7 of 30', X(0) + 22, Y(7) + 4, 30, { 'font-weight': 700, fill: C.crimD }, end);
    const mute = F.mk('g', {}, fut);
    F.mk('line', { x1: X(7), y1: Y(1.8), x2: X(7), y2: Y(3.3), stroke: C.g3, 'stroke-width': 1.5 }, mute);
    T('week 7: he stops speaking', X(5.1), Y(3.3) - 9, 20, { fill: C.muted }, mute);
    const slope = F.mk('g', {}, svg);
    F.mk('path', { d: 'M' + X(-2.35).toFixed(1) + ',' + Y(13.3).toFixed(1) + 'L' + (X(-4) - 4) + ',' + (Y(10.7) - 8), fill: 'none', stroke: C.crimD, 'stroke-width': 1.5 }, slope);
    T('14 points in 28 days', X(-4) - 12, Y(10.7), 26, { 'text-anchor': 'end', 'font-weight': 700, fill: C.crimD }, slope);
    T('about 75 times', X(-4) - 12, Y(10.7) + 32 * Z, 20, { 'text-anchor': 'end' }, slope);
    T('the Alzheimer rate', X(-4) - 12, Y(10.7) + 57 * Z, 20, { 'text-anchor': 'end' }, slope);

    /* the question, the inset, the sentence to keep */
    const ask = F.txt('Where is he 28 days later?', { x: X(0) + 24, y: Y(13.4), 'font-size': 32 * (Z > 1 ? 1.05 : 1), fill: C.navy, style: 'font-family:Georgia,"Times New Roman",serif;font-weight:700' }, svg);
    const ins = F.mk('g', { transform: 'translate(' + (L.x0 + 22) + ',' + (Y(12.2)) + ')' }, svg), bars = [];
    T('Only the items he hears', 0, 0, 22, { 'font-weight': 700, fill: C.navy }, ins);
    [['day \u221228', 19], ['day 0', 6]].forEach((r, i) => {
      const y = 16 + i * 34;
      T(r[0], 0, y + 19, 20, { fill: C.muted }, ins);
      F.mk('rect', { x: 86 * Z, y: y, width: 190, height: 24, fill: C.g1 }, ins);
      bars.push([F.mk('rect', { x: 86 * Z, y: y, width: 190 * r[1] / 22, height: 24, fill: i ? C.crim : C.slate }, ins), 190 * r[1] / 22]);
      T(r[1] + ' of 22', 86 * Z + 202, y + 19, 20, { 'font-weight': 700, fill: i ? C.crimD : C.navy }, ins);
    });
    T('Six of the nine points he had lost by', 0, 116, 20, {}, ins);
    T('day \u221228 were drawing and naming.', 0, 116 + 25 * Z, 20, {}, ins);
    const keep = F.mk('g', {}, svg), ky = 62 + 4 * gap + 74;
    F.mk('rect', { x: L.x1 + 50, y: ky - 28, width: 3, height: 118, fill: C.crim }, keep);
    ['Weeks, not years:', 'a different list,', 'and a clock.'].forEach((s, i) => F.txt(s, { x: L.x1 + 68, y: ky + i * 40, 'font-size': 32, fill: C.navy, style: 'font-family:Georgia,"Times New Roman",serif;font-weight:700' }, keep));

    function show(n) {
      cur = n;
      ['rad', 'dlb', 'vasc', 'ae'].forEach(id => F.fade(lines[id].g, n < 3 ? 0 : (n === 3 ? 1 : 0.4)));
      F.fade(lines.ad.g, n === 4 || n === 5 ? 0.5 : 1);
      F.fade(gh, n >= 2);
      F.fade(mute, n >= 2 && n <= 3 ? 1 : 0.5);
      F.fade(slope, n === 2 || n === 3 ? (n === 2 ? 1 : 0.4) : 0);
      F.fade(ask, n === 1 && guess === null);
      F.fade(ins, n >= 4);
      F.fade(keep, n >= 5);
      F.fade(gp, guess !== null && n >= 1 ? (n > 2 ? 0 : (n === 2 ? 0.55 : 1)) : 0);
      today.setAttribute('stroke-width', n === 1 ? 3 : 1.5);
    }
    function set(n, was) {
      show(n);
      hp.removeAttribute('stroke-dasharray'); hp.removeAttribute('stroke-dashoffset');
      end.style.opacity = 1;
      if (n === 2 && was < 2) {
        end.style.opacity = 0;
        F.drawOn(el, hp, 760);
        F.after(el, F.still() ? 0 : 620, () => F.fade(end, 1, 300));
      }
      if (n === 3 && was === 2) ['rad', 'dlb', 'vasc', 'ae'].forEach((id, i) => { F.fade(lines[id].g, 0, 0); F.after(el, F.still() ? 0 : 60 + i * 260, () => F.fade(lines[id].g, 1)); });
      if (n === 4 && was < 4) F.run(el, 700, k => bars.forEach(b => b[0].setAttribute('width', b[1] * F.io(k)))); else bars.forEach(b => b[0].setAttribute('width', b[1]));
      ui.cap.innerHTML = F.T(CAPS[n]);
    }
    F.api(el, ui, { steps: 5, o: o, set: set, extra: () => F.button(ui.ctl, 'Show the answer', () => el.__api.setStep(2)) });
  }
  F.register('rpd-speed', mount);
}());


/* ==================================================================== 2. rpd-drawings
   The same stair, by the same hand, on the same sheet: June (he presented the library to the town board), day -41 (he
   cannot draw a stair in perspective) and day 0. Then the paper tests: the clock of day -28 (a ring of numbers beside
   the circle, no hands), clock and cube of day 0, and his writing of day 0, which piles up at the margin.
   Every drawing is ours, made for the case in his hand (facts 2, 3, 4; dossier 11, figure 2): a true perspective of a
   3D model, laid down stroke by stroke as pencil on paper (work/rpd/fig2/pencil). The scores are his: visuospatial
   and executive items 0 of 5 on day -28 and on day 0, orientation 6 of 6 on day -28. The words he writes are his own
   sentence at the bedside (facts 4). The picture and the strokes are separate: the strokes only uncover it. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C, W = 1456, H = 510;
  const STROKES = {"june":{"h":[[0,25,5,1],[1,33,6],[2,39,5],[3,74,5],[4,163,5],[7,1603,10],[5,805,9],[6,827,19],[8,750,21]],"d":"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"},"d41":{"h":[[0,6,8,1],[1,5,8],[2,11,8],[3,14,8],[4,21,8],[5,12,8],[9,7,8,1],[6,14,8],[7,35,8],[8,35,8]],"d":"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"},"d0":{"h":[[0,1,9],[1,1,9],[2,1,9],[3,1,9],[4,1,9],[5,1,9],[6,1,9],[7,1,9],[8,1,9]],"d":"xAHsAAQ3CBX+GQIj/L0BBwEGBAsCEf8LAQcBDv0PeALCAAT6KgEUBB8GGLICYAEEGvMN/RL1Fve5AmkBBQz6DPwQ+Ar9GfI2A/4AAy8HIQAr/aYDKAECMUYNGzECqQEGKvgLAAYCBAQCBf8iGgTOAAYJCwIFCAUECAQDAgM="},"clock28":{"h":[[0,1,9],[1,2,9],[2,1,9],[3,1,9],[4,1,9],[5,2,9],[6,1,9],[7,1,9],[8,1,9],[9,1,9],[10,1,9],[11,2,9],[12,2,9]],"d":"cwBnAB4h9xL+HQIbCRIMFBQVIwceAQ7+DfYc8xPtE+cQ8wXfB+cA4vnv+OPu7/H08fv2+fD77v/WBewJ7BzcB/tCAUkABAL+AwD/C/0QTgFOAAsA+gT9BwEDAwEF/gT2CPoIAQEK/QQBcwFVAAMC/QEG/xaZAY4ACf/9A/wF/wQCAQT9BfITC/0EAqcBygAKAf4E/ggDAQL5BwYJ/gT7BPsC/P+fAfwAA/IUEf0EAaABBQECAA38CnoBKQEM/v37APwF/QgBAwf/AgICBAAI/QT8Afr+SAE7AQv2Cv0IAQUDBAQBBP4B+/35+//+Af0FFAEoAQYKAAIAAgPyFP4FAgLsAAMBDf/9/P76A/8EBwgBBP4H/AL9/P/7AvwI+gL83QDHAAr//Pz9/AH9BAEGAwMJ+/gTAAQB/9gAkAAFBfwCAAAG+hUBA+4AigAJ+gr9CAIMBAUD/wP8BvH9+Pv7AQFmAAQE+wP/AAn9GBYBZAAFBPwCAgEH/RMBBA=="},"clock0":{"h":[[0,1,9],[1,1,9],[2,1,9],[3,1,9],[4,1,9],[5,1,9],[6,2,9],[7,1,9],[8,1,9],[9,1,9],[10,1,9]],"d":"UQCcABML7gXyBPkh5BXzH/cQ/xkDEwQeEQoJExkLGAcKBBQBEAQX8Sz6B+0ARQEK+gD1A+8A8wHx/O/+7fj7/Pj39ewPAaEACQMEAAX8EPoQAAUFDP8K9Q/tCeUAbQAEBfoEAAEL+xb2AIMACQD8A/4FAQMD+RL4C/8CDQADAQABmQANAf4F/wUCBAT/A/cJAgMJBQAE+wf5A/v//frwAJgABgAE+AwABAMBBgAJ/fMAoAACAQ36CAoBrAALAv4E/gYCBQb+A/UECQv+B/kD/P/+/gMBvAAN/v37/vsC/AT9BQAECgQCBP4L/gb9Afz/+/wSAc4AC/gG+wkBEAIDAwAF+QH7//76/vsC/wPeANwACAP7BP8HAgMD/QXwEQAEAwQ="},"cube0":{"h":[[0,1,9],[1,1,9],[2,1,9],[3,1,9],[4,1,9],[5,1,9],[6,1,9],[7,1,9]],"d":"lgDCAAf9DAAP/goADwIPAQ8EEJcAKwEDIgQ0/Qn+7QDXAAT/DQQY+hsBBsMAqgAFFf4PAA3+GwQdAzcBtgADBSz5GQAMBwFIAQQL+gf3Cvka5rIA+AACI/4UBgcBjQAECPwJ9Qv5C/Y="},"writing0":{"h":[[0,1,9],[1,1,9],[2,1,9],[3,1,9],[4,1,9],[5,1,9],[6,1,9],[7,1,9],[8,1,9],[9,1,9],[10,1,9],[11,1,9],[12,1,9],[13,1,9],[14,1,9],[15,1,9],[16,1,9],[17,1,9],[18,1,9],[19,1,9],[20,1,9],[21,1,9],[22,1,9],[23,1,9],[24,1,9],[25,1,9],[26,1,9],[27,1,9],[28,1,9],[29,1,9],[30,1,9],[31,1,9],[32,1,9],[33,1,9],[34,1,9],[35,1,9],[36,1,9],[37,1,9],[38,1,9],[39,1,9],[40,1,9],[41,1,9],[42,1,9],[43,1,9],[44,1,9],[45,1,9],[46,1,9]],"d":"NQC9AAj8+wD9BvoDAAMCAgQABfUmOwDOAAcQ5Af7BAADAwIE/wb1JVYAzgANB+8H9gf6AwAEAwIEAAX4H/8FAgMCAQT+B/l9ANEABwP9/QkABQIDBQAF/gn3lQDLAAjvKPoI/AL+/gH7BPoH+RvtywDXAA0H+wP8APz//v0A/AP9BAAFAgUEAgQABf4H+OYAzQAHA/39CAAFAgIFAQX9Cfj/AMgACOsr/QT9Af7/AfsE+Qb6G+wOAdQADQb7A/wA/f7+/QD8A/0EAAYCBQMCBQAF/gf5JgHLAAUG+wICAwv/BP4DKQHYAAMM/wb+B/p/AcEADvr9+AL6CAAEAgQEAgX/BP0I8v8NAQMCAAT+BviSAb8ABwT5BQECAv8NAQIG/gX4rQHCAAoH9v/7/gD7CAAGAQQDAQP/A/4F99sBrwACA/vwMeABqwAFBPsD/wICAQn6CtoBugADCP8E/Qb48wGpAAkI6AL1//78B/0O/RQBCAP+BPkGAqYAC/78/v/8Bf8IAwcCAAL+BPT/EAT+BPgRAqsABgH8/ggBBwIAAv0G9x0CnwAF9Cz8BgD6BvIR7DACkAACAAL//ygCpQAEAv3+EgP+BPkvAqMAAgP8/hIzAqwABAX3AQD/FQL3QQKjAAX+/f4E/ggACgP7QQKcAAP3OAPrCOVaApsAAQb0ZwJ2AAT2KwAGA/4D+WICjAABBf9mApcAAwH2/xEB728CcQACAf///2YChQADAfz/EAD1ZgJ9AAQB/PwVAQAE+2oChQAGCewB9v/9/gH8C/sgaQKRAAUF8wP+AgABBfwCawKNAAQECwIBAv4F+X0CgQADA/kDC/8IewKXAAMG/gP9A/eDAokABgIA/wn9DAHu/w8B/oIClwADA/kBBf4MhAKbAAYE9gT7AQIAEQT+BPqeApwAAgD8/xKaAqAABP72/fr/BQAOlgKdAAP+7f4TA/OWApIABwT3APr+AP0NAQYE/wP6pQKbAAIBAwH+"}};
  /* when each group of strokes of the June sheet is laid down, as parts of the whole time */
  const PLAN = { june: { ms: 7600, g: { 0: [0, 0.13], 1: [0.1, 0.25], 2: [0.2, 0.32], 3: [0.29, 0.41], 4: [0.35, 0.58], 7: [0.5, 0.82], 5: [0.56, 0.72], 6: [0.62, 0.93], 8: [0.74, 1] } },
    d41: { ms: 4200 }, d0: { ms: 3000 }, clock28: { ms: 1900 }, clock0: { ms: 1700 }, cube0: { ms: 1500 }, writing0: { ms: 4200 } };
  const SHEET = { clock28: [470, 400], clock0: [400, 400], cube0: [400, 400], writing0: [760, 300] };
  const CAPS = [
    'June. He drew this stair at the town board meeting while he talked, 40 minutes, no notes. Six treads, one ' +
    'vanishing point, a handrail that lands on the top step. This is the hand you are about to lose.',
    'Six weeks before the admission he tried the same drawing and stopped. The lines are still lines, but they no ' +
    'longer meet, and the treads point to no common place: the perspective is gone, not the pencil.',
    'The morning of the consult. Nine strokes, no closed shape, and he cannot say what is missing. The hand works: ' +
    'power is 5 of 5.',
    'The memory clinic saw the same thing on its own paper. Four weeks before admission: the numbers make a ring ' +
    'of their own beside the circle, no hands. Clock <b>0 of 3</b>, visuospatial and executive items <b>0 of 5</b>.',
    'On the same day he gave the date, the month and the year: orientation <b>6 of 6</b>. An architect who scores 0 ' +
    'of 5 for drawing and 6 of 6 for the date is not telling you about memory.',
    'Nothing here is forgetting. The words are right, and the letters are his own. He no longer finds the place where ' +
    'the next one belongs.'
  ];
  const WHEN = [['June', 'at the town board'], ['day \u221241', 'at home'], ['day \u221228', 'the memory clinic'], ['day 0', 'at the bedside']];
  const NOW = [[0], [1], [3], [2, 3], [2], [3]];
  const SAYS = ['He talked the board through it.', '\u201cThe lines will not go where I put them.\u201d', 'He asks whether the paper is the right way up.', '\u201cTen past eleven,\u201d they asked.', '', ''];

  /* strokes -> [{ t0, t1, w, p: [x, y, x, y ...] }] in the order of the hand */
  const cache = {};
  function strokes(name) {
    if (cache[name]) return cache[name];
    const src = STROKES[name], raw = atob(src.d), b = new Uint8Array(raw.length), plan = (PLAN[name] || {}).g, out = [];
    for (let i = 0; i < raw.length; i += 1) b[i] = raw.charCodeAt(i);
    const total = src.h.reduce((a, h) => a + h[1], 0), i8 = v => (v > 127 ? v - 256 : v), i16 = k => { const v = b[k] | (b[k + 1] << 8); return v > 32767 ? v - 65536 : v; };
    let k = 0, done = 0;
    src.h.forEach(h => {
      const span = plan && plan[h[0]] ? plan[h[0]] : [done / total, (done + h[1]) / total], len = (span[1] - span[0]) / h[1];
      for (let j = 0; j < h[1]; j += 1) {
        let x = i16(k), y = i16(k + 2);
        const n = b[k + 4], p = [x, y];
        k += 5;
        for (let q = 0; q < n; q += 1) { x += i8(b[k]); y += i8(b[k + 1]); p.push(x, y); k += 2; }
        const t0 = span[0] + len * j;
        out.push({ u: h[3] ? 1 : 0, t0: t0, t1: Math.min(span[1], t0 + Math.max(len * 0.94, 0.012)), w: h[2], p: p, at: 0 });
      }
      done += h[1];
    });
    out.sort((a, c) => a.t0 - c.t0);
    return (cache[name] = out);
  }
  /* uncover a picture along its strokes on a canvas; when all are down the canvas shows the picture itself */
  function player(el, cv, name, w, h, sheet) {
    const S = strokes(name), two = S.some(s => s.u), ctx = cv.getContext('2d'), pic = F.image('fig_draw_' + name + '.webp');
    /* two = the blue construction lines have a sheet of their own, so uncovering them shows nothing else */
    const base = sheet ? F.image('fig_draw_' + name + '_b.webp') : null;      /* the empty sheet: ruled lines, the printed cube */
    const low = two ? F.image('fig_draw_' + name + '_u.webp') : null, mk = () => document.createElement('canvas'), m = mk(), m0 = two ? mk() : null, tmp = two || sheet ? mk() : null;
    function size() {
      const r = cv.getBoundingClientRect(), k = Math.max(1, Math.min(2, r.width / w * (window.devicePixelRatio || 1)));
      cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      const c = [m, m0, tmp].map(x => {
        if (!x) return null;
        x.width = cv.width; x.height = cv.height;
        const c = x.getContext('2d');
        if (x !== tmp) { c.setTransform(k, 0, 0, k, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000'; }
        return c;
      });
      return c;
    }
    const cut = (g, mask, img) => { g.globalCompositeOperation = 'copy'; g.drawImage(mask, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(img, 0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; };
    const all = () => { size(); if (pic.naturalWidth) ctx.drawImage(pic, 0, 0, cv.width, cv.height); };
    return {
      pic: pic,
      clear: () => { size(); ctx.clearRect(0, 0, cv.width, cv.height); if (base) { const b = () => ctx.drawImage(base, 0, 0, cv.width, cv.height); if (base.complete && base.naturalWidth) b(); else base.onload = b; } },
      full: () => { if (pic.complete && pic.naturalWidth) all(); else pic.onload = all; },
      play: (ms, delay) => {
        const go = () => {
          const q3 = size();
          if (base && base.naturalWidth) ctx.drawImage(base, 0, 0, cv.width, cv.height);
          let i0 = 0;
          S.forEach(s => { s.at = 0; });
          F.run(el, ms, k => {
            for (let i = i0; i < S.length && S[i].t0 <= k; i += 1) {
              const s = S[i], c = s.u ? q3[1] : q3[0];
              if (s.at >= 1) { if (i === i0) i0 += 1; continue; }
              const to = Math.min(1, (k - s.t0) / Math.max(1e-6, s.t1 - s.t0)), n = s.p.length / 2 - 1;
              c.lineWidth = s.w; c.beginPath();
              const a = s.at * n, z = to * n, pt = v => { const j = Math.min(n - 1, Math.floor(v)), f = v - j; return [s.p[2 * j] + (s.p[2 * j + 2] - s.p[2 * j]) * f, s.p[2 * j + 1] + (s.p[2 * j + 3] - s.p[2 * j + 1]) * f]; };
              let q = pt(a); c.moveTo(q[0], q[1]);
              for (let j = Math.floor(a) + 1; j < z; j += 1) c.lineTo(s.p[2 * j], s.p[2 * j + 1]);
              q = pt(z); c.lineTo(q[0], q[1]); c.stroke();
              s.at = to;
            }
            if (two && low.naturalWidth) { cut(ctx, m0, low); cut(q3[2], m, pic); ctx.drawImage(tmp, 0, 0); } else if (base && base.naturalWidth) { cut(q3[2], m, pic); ctx.globalCompositeOperation = 'copy'; ctx.drawImage(base, 0, 0, cv.width, cv.height); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(tmp, 0, 0); } else cut(ctx, m, pic);
          }, all, delay);
        };
        if (pic.complete && pic.naturalWidth) go(); else { const step = el.__api ? el.__api.getStep() : 0; pic.onload = () => { if (el.isConnected && (!el.__api || el.__api.getStep() === step)) go(); }; }
      }
    };
  }

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, {
      w: W, h: H, pic: true, svg: false, caps: CAPS, aria: 'Drawings of the same library stair by one person over several months, then a clock, a cube and a line of handwriting.'
    });
    /* the time line above the sheet, and what was said */
    ui.head.className = 'rpdf-head rpdd-head';
    const line = F.div('rpdd-line', ui.head, undefined, 'span'), says = F.div('', ui.head, '', 'i');
    const ticks = WHEN.map(w => F.div('', line, '<b>' + w[0] + '</b> ' + w[1], 'span'));

    const sheet = F.div('lay', ui.stage), stair = {};
    F.pic(sheet, 'fig_draw_sheet.webp', ui);
    ['june', 'd41', 'd0'].forEach(k => { const l = F.div('lay', sheet), c = F.div('full', l, undefined, 'canvas'); stair[k] = { l: l, p: player(el, c, k, W, H) }; });

    /* the clinic's paper: three sheets side by side, then the clock with the two scores, then the writing */
    const paper = {};
    function put(k, x, y, w) {
      const s = SHEET[k], h = w * s[1] / s[0], q = paper[k];
      q.d.style.cssText = 'left:' + x / W * 100 + '%;top:' + y / H * 100 + '%;width:' + w / W * 100 + '%;height:' + h / H * 100 + '%';
    }
    [['clock28', 'Clock, day \u221228', '0 of 3'], ['clock0', 'Clock, day 0', '0 of 3'], ['cube0', 'Cube, day 0', '0 of 1'], ['writing0', 'His writing, day 0', 'one sentence, piling up at the margin']].forEach(p => {
      const d = F.div('rpdd-p', ui.stage);
      F.div('rpdd-t', d, '<b>' + p[1] + '</b> <span>' + p[2] + '</span>');
      const c = F.div('', d, undefined, 'canvas');
      paper[p[0]] = { d: d, t: d.firstChild, p: player(el, c, p[0], SHEET[p[0]][0], SHEET[p[0]][1], true) };
      d.style.opacity = 0;
    });
    const score = F.div('rpdd-s', ui.stage, '<div><b class="c">0 of 5</b><span>drawing: the clock, the cube, the trail</span></div><div><b>6 of 6</b><span>the date, the month, the year, the day, the place, the town</span></div>');
    const keep = F.div('rpdd-k', ui.stage, 'The words are right. Their places are lost.');

    function set(n, was) {
      const fwd = n > was, quick = was < 0;
      ticks.forEach((t, i) => { t.className = NOW[n].indexOf(i) >= 0 ? 'on' : ''; });
      says.textContent = SAYS[n];
      F.need(sheet);
      F.fade(sheet, n <= 2, quick ? 0 : 500);
      ['june', 'd41', 'd0'].forEach((k, i) => {
        const s = stair[k];
        if (i === n) {
          F.fade(s.l, 1, 0);
          if (fwd && !F.still()) { s.p.clear(); s.p.play(PLAN[k].ms, i ? 650 : 200); } else s.p.full();
        } else { if (i === was) s.p.full(); F.fade(s.l, 0, fwd && i === n - 1 ? 700 : 0); }
      });
      /* sheets: positions belong to the step */
      const at = n === 4 ? { clock28: [0, 34, 530] } : (n === 5 ? { writing0: [0, 34, 1086] } : { clock28: [0, 34, 508], clock0: [540, 34, 442], cube0: [1014, 34, 442] });
      Object.keys(paper).forEach((k, i) => {
        const q = paper[k], on = n >= 3 && !!at[k];
        if (on) { q.d.style.transition = was >= 3 && n >= 3 ? '' : 'none'; put(k, at[k][0], at[k][1], at[k][2]); }
        q.d.style.opacity = on ? 1 : 0;
        if (!on) return;
        const fresh = fwd && ((n === 3 && was < 3) || (n === 5 && k === 'writing0'));
        if (fresh && !F.still()) { q.p.clear(); q.p.play(PLAN[k].ms, 350 + (n === 3 ? i * 900 : 0)); } else q.p.full();
      });
      F.fade(score, n === 4);
      F.fade(keep, n === 5);
      ui.cap.innerHTML = F.T(CAPS[n]);
    }
    /* a canvas has to follow the size of the figure */
    let tm = 0;
    const redraw = () => { clearTimeout(tm); tm = setTimeout(() => { if (!el.__api || (el.__rpdrun || []).length) return; const n = el.__api.getStep(); if (n <= 2) stair[['june', 'd41', 'd0'][n]].p.full(); else Object.keys(paper).forEach(k => { if (paper[k].d.style.opacity === '1') paper[k].p.full(); }); }, 160); };
    window.addEventListener('resize', redraw);
    F.api(el, ui, {
      steps: 5, o: o, set: set, destroy: () => { window.removeEventListener('resize', redraw); clearTimeout(tm); },
      extra: () => F.button(ui.ctl, 'Draw it again', () => {
        const n = el.__api.getStep();
        F.stop(el);
        if (F.still()) return;
        if (n <= 2) { const k = ['june', 'd41', 'd0'][n]; stair[k].p.clear(); stair[k].p.play(PLAN[k].ms, 0); } else Object.keys(paper).forEach((k, i) => { if (paper[k].d.style.opacity === '1') { paper[k].p.clear(); paper[k].p.play(PLAN[k].ms, n === 3 ? i * 900 : 0); } });
      })
    });
  }
  F.css([
    '.rpdf .rpdd-head{justify-content:space-between;flex-wrap:nowrap}.rpdf .rpdd-line{display:flex;gap:0;font-size:.93em;color:' + F.C.muted + '}',
    '.rpdf .rpdd-line span{font-size:1em;padding:0 1.1em 0 0;margin-right:1.1em;border-right:1.5px solid ' + F.C.hair + ';white-space:nowrap;color:' + F.C.g3 + ';transition:color .3s ease}.rpdf .rpdd-line span:last-child{border:0;margin:0}',
    '.rpdf .rpdd-line b{font-size:1em;color:inherit}.rpdf .rpdd-line .on{color:' + F.C.muted + '}.rpdf .rpdd-line .on b{color:' + F.C.crimD + '}',
    '.rpdf .rpdd-head i{white-space:nowrap}.rpdf-n .rpdd-head i{display:none}',
    '.rpdf .rpdd-p{position:absolute;transition:left .7s cubic-bezier(.22,1,.36,1),top .7s cubic-bezier(.22,1,.36,1),width .7s cubic-bezier(.22,1,.36,1),height .7s cubic-bezier(.22,1,.36,1),opacity .42s ease;pointer-events:none}',
    '.rpdf .rpdd-p canvas{position:absolute;left:0;top:0;width:100%;height:100%;background:#FDFCF9}',
    '.rpdf .rpdd-t{position:absolute;left:0;bottom:calc(100% + .22em);white-space:nowrap;line-height:1.2;font-size:.95em;color:' + F.C.muted + '}.rpdf .rpdd-t b{color:' + F.C.navy + ';padding-right:.5em}',
    '.rpdf .rpdd-s{position:absolute;left:42%;right:0;top:9%;opacity:0}.rpdf .rpdd-s div{display:grid;grid-template-columns:4.1em minmax(0,1fr);align-items:baseline;border-top:1.5px solid ' + F.C.hair + ';padding:.7em 0 1.1em}.rpdf .rpdd-s div:first-child{border-top:3px solid ' + F.C.navy + '}',
    '.rpdf .rpdd-s div{grid-template-columns:minmax(0,1fr)}.rpdf .rpdd-s b{font:700 4.5em/1 Georgia,"Times New Roman",serif;color:' + F.C.navy + ';letter-spacing:-.01em}.rpdf .rpdd-s b.c{color:' + F.C.crimD + '}.rpdf .rpdd-s span{font-size:1.09em}',
    '.rpdf .rpdd-k{position:absolute;left:77.4%;right:0;top:6.6%;opacity:0;font:700 1.54em/1.22 Georgia,"Times New Roman",serif;color:' + F.C.navy + ';border-left:3px solid ' + F.C.crim + ';padding-left:.6em}'
  ]);
  F.register('rpd-drawings', mount);
}());


/* ==================================================================== 3. rpd-vision
   What he sees. His kitchen, first as the room sees it and then one object at a time (simultanagnosia); the door
   handle he cannot find until his hand is on it; the name of his own building, one letter at a time; the hand that
   lands beside the pen (optic ataxia, 6 to 10 cm, worse with the right hand); and the one place in the brain that does
   all three. Findings and numbers: facts section 4 and the timeline of day -29. Anatomy: dossier section 10, figure 3.
   Pictures: a 3D scene of our own (Blender, work/rpd/fig2/blend), every object rendered on its own layer; the people
   are the CC0 MakeHuman body, dressed and posed; the reach is true to scale (pens 30 cm to each side of the midline,
   grasp 10 cm beyond the right one and 6 cm beyond the left). The examiner is you: his right is on the left.
   Works by mouse on its own: move over the kitchen, the door and the word; click the reach to see it again. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C, W = 1456, H = 536;
  const ROOM = {"window":{"box":[239.0,14.5,356.0,221.5],"path":"M261,9L261,220L234,221L234,240L599,239L599,221L587,220L587,9Z"},"clock":{"box":[981.5,42.0,95.5,94.5],"path":"M1008,39L991,49L979,67L979,113L990,128L1010,140L1054,137L1079,111L1078,65L1068,50L1053,40Z"},"kettle":{"box":[185.5,296.5,272.5,239.5],"path":"M345,294L295,294L282,304L261,334L258,386L243,408L234,444L237,481L256,510L316,514L377,501L391,490L416,441L426,404L436,388L436,373L425,365L387,365L380,332L361,312L361,305Z"},"bowl":{"box":[770.0,371.5,327.5,164.5],"path":"M811,420L816,449L842,482L886,512L915,520L965,519L1006,499L1036,476L1052,448L1050,428L1029,416L997,409L994,391L986,382L958,375L922,375L922,365L910,365L899,374L899,389L890,400L832,408Z"},"chair":{"box":[926.0,251.5,422.0,284.5],"path":"M1098,245L1093,251L1079,461L1031,476L986,476L983,543L1010,543L1010,525L1052,528L1053,543L1274,543L1287,256L1281,251L1264,255L1260,296L1116,290L1115,250Z"},"door":{"box":[1179.5,0.0,250.5,497.0],"path":"M1174,-8L1174,500L1434,501L1435,-8Z"},"cup1":{"box":[531.0,446.5,143.5,89.5],"path":"M556,528L556,452L644,440L668,452L668,528L640,534L570,536Z"},"cup2":{"box":[670.0,417.0,133.5,109.0],"path":"M676,494L676,424L700,414L764,414L776,430L772,470L744,500L690,500Z"}}, DOOR = {"lever":[759.0,278.5,320.0,257.5],"to":[318,74],"grip":[782.0,326.5,427.0,209.5],"hand":[411.0,194.0,689.0,341.5]}, STONE = [[8.5,66.0,266.5,381.0],[186.0,66.0,199.5,381.0],[306.5,66.0,290.5,381.0],[518.0,66.0,294.0,381.0],[719.0,66.0,298.0,381.0],[932.0,66.0,294.0,381.0],[1137.0,66.0,310.0,381.0]], REACH = {"penR":[387.5,337.2],"penL":[1068.5,337.2],"mid":[728.0,337.2],"top":[733.0,7.6],"nose":[728.0,175.8],"handR":[273.7,333.1],"wristR":[184.1,358.5],"palmR":[170.2,356.1],"tip3R":[243.5,386.7],"tip5R":[207.6,431.2],"handL":[1136.8,333.1],"wristL":[1228.2,358.5],"palmL":[1240.1,356.1],"tip3L":[1166.0,386.7],"tip5L":[1202.5,431.2]};
  const SAY = { kettle: 'a kettle', clock: 'a clock', cup1: 'a cup', cup2: 'a cup, a blue one', window: 'a window', bowl: 'apples', chair: 'a chair', door: 'a door' };
  const TOUR = ['kettle', 'clock', 'cup1', 'window', 'bowl', 'door'];
  const FRAMES = 25;                         /* 0 rest, 1 to 11 the right hand goes, 12 it closes on nothing, 13 to 23 the left hand, 24 it closes */
  const HEAD = [
    ['Normal eyes, twice', 'Single letters 20/25 each eye, pressures 15 and 16, sharp discs. Two eye doctors, new lenses, no better.'],
    ['One object at a time', 'Of two pens 15 cm apart he sees one.'],
    ['The handle he cannot find', 'He stands in front of the door, hand on the wood, and looks for the handle until it touches his palm.'],
    ['One letter at a time', 'He reads single letters perfectly and loses the line in a sentence.'],
    ['The hand that misses', 'He looks at your nose. You hold a pen 30 cm to each side.'],
    ['The name for all of it', 'One object at a time, a hand that misses, eyes that do not find their target: Balint syndrome.']
  ];
  const CAPS = [
    'His kitchen: he designed it, and he has lived with it for twenty-two years. More than a dozen things in this room; you took them all ' +
    'in before you finished this sentence.',
    'Now his view. <b>Move the pointer over the scene.</b> One object is there at a time, whole, wherever it sits, while ' +
    'the rest of the scene is not there: simultanagnosia. He names a picture piece by piece and never says what is ' +
    'happening in it. It is not a hole in the field.',
    'This is the door of that kitchen, from 60 cm away. <b>Find the handle.</b> He stood here and could not, until ' +
    'his hand touched it.',
    'Reading goes the same way: one letter arrives, the rest of the word does not. <b>Sweep the pointer across the ' +
    'word.</b> That is why he loses the line in a book and why the eye doctor\u2019s chart, one letter at a time, ' +
    'was normal twice.',
    'Reach for something in the corner of the eye and the hand misses: <b>6 to 10 cm</b> past the pen, worse with ' +
    'the right hand, with normal power. Put the pen in his palm and he takes it. Seeing and reaching have come apart ' +
    '(optic ataxia).',
    'One place does all three: the cortex where the parietal and occipital lobes meet, on both sides, left worse ' +
    'than right. Hold that thought until the diffusion images come up.'
  ];
  const crim = (list, side, a) => list.map(r => ({ r: r + side, color: 'crimson', a: a }));
  const PO = ['inferiorparietal', 'superiorparietal', 'lateraloccipital', 'precuneus', 'cuneus'];
  const BRAIN = {
    show: ['brain'], aspect: 1.8, controls: false, camera: { az: 20, el: 10, zoom: 1.12 },
    alt: 'A brain seen from behind and a little above, the back of both hemispheres marked.',
    steps: [{
      camera: { az: 190, el: 30, zoom: 1.18 }, paint: crim(PO, '_l', 0.95).concat(crim(PO, '_r', 0.45)),
      labels: [{ text: 'Left: worse', at: 'inferiorparietal_l', side: 'left' }, { text: 'Right: the same place, less', at: 'inferiorparietal_r', side: 'right' },
        { text: 'The strip that moves the hand: grey here, and his power is normal', at: 'motor_hand_r', side: 'right', width: 11 }]
    }]
  };

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, {
      w: W, h: H, pic: true, svg: false, caps: CAPS, aria: 'A kitchen, a door, a carved word, a man reaching for two pens held to his sides, and a brain seen from behind.'
    });
    const title = F.div('', ui.head, '', 'b'), note = F.div('', ui.head, '', 'span'), said = F.div('rpdv-said', ui.head, '', 'i');
    const lay = () => F.div('lay', ui.stage), L = [lay(), lay(), lay(), lay(), lay()];           /* room (steps 0 and 1), door, word, reach, brain */
    let cur = -1, lit = '', words = [], again = null;
    ui.head.classList.add('rpdv-head');

    /* ---- the kitchen: fog below, one layer per object, the whole room on top */
    F.pic(L[0], 'fig_vis_fog.webp', ui);
    const obj = {};
    Object.keys(ROOM).forEach(k => { obj[k] = F.pic(L[0], 'fig_vis_' + k + '.webp', ui, ROOM[k].box); obj[k].style.opacity = 0; });
    const room = F.pic(L[0], 'fig_vis_room.webp', ui);
    const hot = F.mk('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', 'class': 'rpdv-hot' }, L[0]);
    ['door', 'window', 'clock', 'chair', 'kettle', 'bowl', 'cup2', 'cup1'].forEach(k => {
      const p = F.mk('path', { d: ROOM[k].path, fill: 'transparent' }, hot);
      const on = () => { if (cur !== 1) return; F.stop(el); light(k); };
      p.addEventListener('pointerenter', on); p.addEventListener('pointerdown', on);
    });
    function light(k) {
      if (k === lit) return;
      lit = k;
      Object.keys(obj).forEach(q => F.fade(obj[q], q === k, q === k ? 260 : 180));
      if (!k) return;
      words.push(SAY[k]);
      words = words.slice(-5);
      said.textContent = '\u201c' + words.join(' \u2026 ') + ' \u2026\u201d';
    }

    /* ---- the door: with the wood he sees no handle; with the handle there is no door */
    const wood = F.pic(L[1], 'fig_vis_wood.webp', ui), mist = F.pic(L[1], 'fig_vis_woodfog.webp', ui);
    const lever = F.pic(L[1], 'fig_vis_lever.webp', ui, DOOR.lever), hand = F.pic(L[1], 'fig_vis_hand.webp', ui, DOOR.hand), grip = F.pic(L[1], 'fig_vis_grip.webp', ui, DOOR.grip);
    const find = F.div('rpdv-find', L[1]);
    let found = false;
    const boxes = (d, b) => { d.style.left = b[0] / W * 100 + '%'; d.style.top = b[1] / H * 100 + '%'; d.style.width = b[2] / W * 100 + '%'; d.style.height = b[3] / H * 100 + '%'; };
    boxes(find, [DOOR.lever[0] + 76, DOOR.lever[1] + 34, DOOR.lever[2] - 130, DOOR.lever[3] * 0.62]);
    function door(state, ms) {                /* wood, lever (alone in the fog), grip (his hand on it) */
      F.fade(mist, state === 'wood' ? 0 : 1, ms); F.fade(lever, state === 'lever', ms); F.fade(grip, state === 'grip', ms);
    }
    const at = (x, y) => { hand.style.transform = 'translate(' + x / DOOR.hand[2] * 100 + '%,' + y / DOOR.hand[3] * 100 + '%)'; };
    find.addEventListener('pointerenter', () => { if (cur === 2 && !found) door('lever', 240); });
    find.addEventListener('pointerleave', () => { if (cur === 2 && !found) door('wood', 380); });

    /* ---- the word */
    F.pic(L[2], 'fig_vis_stone.webp', ui);
    const ghost = F.pic(L[2], 'fig_vis_ghost.webp', ui);      /* the whole word, faint: for the room, at the end */
    const letters = STONE.map((b, i) => F.pic(L[2], 'fig_vis_letter' + i + '.webp', ui, b));
    let one = -1;
    const letter = i => { if (i === one) return; one = i; letters.forEach((q, k) => F.fade(q, k === i, k === i ? 220 : 160)); };
    L[2].addEventListener('pointermove', ev => {
      if (cur !== 3) return;
      const x = F.point(ui, ev)[0];
      let best = 0, d = 1e9;
      STONE.forEach((b, i) => { const q = Math.abs(b[0] + b[2] / 2 - x); if (q < d) { d = q; best = i; } });
      F.stop(el);
      F.fade(ghost, 0, 300);
      letter(best);
    });

    /* ---- the reach: frames while the hands move, one large picture when they are still */
    const cv = F.div('full', L[3], undefined, 'canvas'), big = F.pic(L[3], 'fig_vis_reach.webp', ui), ctx = cv.getContext('2d');
    cv.width = W; cv.height = H;
    let frames = null, shown = -1;
    const load = () => { if (!frames) frames = Array.from({ length: FRAMES }, (v, i) => F.image('fig_vis_reach_' + String(i).padStart(2, '0') + '.webp')); };
    const frame = i => { if (i === shown || !frames[i] || !frames[i].naturalWidth) return; shown = i; ctx.globalCompositeOperation = 'copy'; ctx.drawImage(frames[i], 0, 0, W, H); };
    const Z = el.clientWidth && el.clientWidth < 900 ? 1.34 : 1;
    const sv = F.mk('svg', { viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', 'class': 'rpdv-dim' }, L[3]);
    F.txt('R', { x: 6, y: 34, 'font-size': 26, 'font-weight': 700, fill: C.navy }, sv);
    F.txt('his right hand', { x: 36, y: 33, 'font-size': 20 * Z, fill: C.muted }, sv);
    F.txt('L', { x: W - 6, y: 34, 'text-anchor': 'end', 'font-size': 26, 'font-weight': 700, fill: C.navy }, sv);
    F.txt('his left hand', { x: W - 34, y: 33, 'text-anchor': 'end', 'font-size': 20 * Z, fill: C.muted }, sv);
    const dims = [['penR', 'handR', '10 cm', -1], ['penL', 'handL', '6 cm', 1]].map(q => {
      const p = REACH[q[0]], h = REACH[q[1]], g = F.mk('g', {}, sv), y = 214;
      F.mk('path', { d: 'M' + p[0] + ',' + (y + 14) + 'V' + (p[1] - 92) + 'M' + h[0] + ',' + (y + 14) + 'V' + (h[1] - 52), fill: 'none', stroke: C.crim, 'stroke-width': 1.5, 'stroke-dasharray': '2 5' }, g);
      F.mk('path', { d: 'M' + p[0] + ',' + (y - 9) + 'V' + (y + 9) + 'M' + h[0] + ',' + (y - 9) + 'V' + (y + 9), fill: 'none', stroke: C.crim, 'stroke-width': 3 }, g);
      const l = F.mk('path', { d: 'M' + p[0] + ',' + y + 'H' + h[0], fill: 'none', stroke: C.crim, 'stroke-width': 3 }, g);
      F.txt(q[2], { x: (p[0] + h[0]) / 2, y: y - 46 * Z, 'text-anchor': 'middle', 'font-size': 38 * Z, fill: C.crimD, style: 'font-family:Georgia,"Times New Roman",serif;font-weight:700' }, g);
      F.txt('past the pen', { x: (p[0] + h[0]) / 2, y: y - 20, 'text-anchor': 'middle', 'font-size': 20 * Z, fill: C.ink }, g);
      return { g: g, l: l };
    });
    function reach() {                        /* one hand, then the other */
      F.stop(el);
      if (F.still() || !FRAMES) { rest(); return; }
      big.style.transition = 'none'; big.style.opacity = 0; cv.style.opacity = 1;
      dims.forEach(d => F.fade(d.g, 0, 0));
      frame(0);
      const key = [[0, 0], [450, 0], [1500, 11], [1840, 11], [1990, 12], [2260, 12], [2420, 11], [2900, 13], [3950, 23], [4290, 23], [4440, 24], [4710, 24], [4880, 23]];
      const end = key[key.length - 1][0];
      F.run(el, end, k => {
        const t = k * end;
        let i = 1;
        while (i < key.length - 1 && key[i][0] < t) i += 1;
        const a = key[i - 1], b = key[i], u = (t - a[0]) / Math.max(1, b[0] - a[0]);
        frame(Math.round(a[1] + (b[1] - a[1]) * Math.min(1, u)));
        if (t > 1750) F.fade(dims[0].g, 1);
        if (t > 4200) F.fade(dims[1].g, 1);
      }, () => { F.fade(big, 1, 300); F.after(el, 330, () => { cv.style.opacity = 0; }); });
    }
    function rest() { big.style.transition = 'none'; big.style.opacity = 1; cv.style.opacity = 0; dims.forEach(d => F.fade(d.g, 1, 0)); }
    L[3].addEventListener('click', () => { if (cur === 4) reach(); });

    /* ---- the brain, with the three findings beside it */
    const three = F.div('rpdv-three', L[4]);
    [['One object at a time', 'simultanagnosia', 'k'], ['One letter at a time', 'the line is lost', 'w'], ['The hand that misses', 'optic ataxia', 'r']].forEach(q => {
      const d = F.div('', three), p = F.div('rpdv-mini ' + q[2], d);
      if (q[2] === 'k') { F.pic(p, 'fig_vis_fog.webp', { w: 1, h: 1 }); F.pic(p, 'fig_vis_kettle.webp', { w: 1, h: 1 }, [0.235, 0.06, 0.53, 0.92]); }
      if (q[2] === 'w') { F.pic(p, 'fig_vis_stone.webp', { w: 1, h: 1 }); F.pic(p, 'fig_vis_letter2.webp', { w: 1, h: 1 }, [0.1, -0.2, 0.8, 1.4]); }
      if (q[2] === 'r') F.pic(p, 'fig_vis_reach.webp', { w: 1, h: 1 }, [-0.5, -1.121, 4.853, 2.505]);
      F.div('', d, '<b>' + q[0] + '</b><br>' + q[1], 'p');
    });
    const slot = F.div('rpdv-brain', L[4]);
    let brain = null;
    function think(go) {
      if (!brain) {
        const small = el.clientWidth < 900, b = JSON.parse(JSON.stringify(BRAIN));
        if (small) b.steps[0].labels[2] = { text: 'Hand strip: spared', at: 'motor_hand_r', side: 'right' };
        brain = F.div('', slot);
        brain.setAttribute('data-anim', 'brain3d');
        brain.setAttribute('data-opts', JSON.stringify(b));
      }
      (window.WIDGETS || []).forEach(f => { try { f(slot); } catch (e) { /* the 3D engine is not on this page */ } });
      const api = brain.__api;
      if (!api) return;
      if (go && !F.still()) { api.setStep(0); F.after(el, 700, () => api.setStep(1)); } else api.setStep(1);
    }

    /* ---- steps */
    const SHOW = [[0], [0], [1], [2], [3], [4]];
    function set(n, was) {
      const fwd = n > was && (was >= 0 || n > 0), still = F.still();   /* a chart window may open on any step: it plays */
      cur = n;
      [n, n + 1].forEach(k => { if (SHOW[k]) SHOW[k].forEach(q => { if (q < 4 || k === n) F.need(L[q]); }); });
      if (n >= 3) load();
      L.forEach((l, i) => { const on = SHOW[n].indexOf(i) >= 0; F.fade(l, on, was < 0 ? 0 : 520); l.style.pointerEvents = on ? 'auto' : 'none'; });
      title.textContent = HEAD[n][0]; note.textContent = HEAD[n][1];
      said.textContent = n === 3 ? '\u201cL \u2026 I \u2026 B \u2026 what was the first one?\u201d' : '';
      ui.cap.innerHTML = F.T(CAPS[n]);
      if (n < 5 && brain && brain.__api) brain.__api.setStep(1);

      if (n <= 1) {
        words = []; lit = 'x';
        F.fade(room, n === 0, fwd ? 1100 : 0);
        if (n === 0) { light(''); } else {
          light('kettle');
          if (fwd && !still) TOUR.slice(1).forEach((k, i) => F.after(el, 2300 + i * 1250, () => light(k)));
        }
      }
      if (n === 2) {
        found = false; at(0, 0);
        hand.style.transition = 'none'; hand.style.opacity = 0;
        if (!fwd || still) {
          door('wood', 0);
          if (still && fwd) F.after(el, 5000, () => { found = true; door('grip', 0); }); else { found = true; door('grip', 0); }
        } else {
          door('wood', 0);
          const T0 = 2600, P = [[-190, 470], [-190, 30], [-60, 70], [60, 6], [150, 96], [DOOR.to[0], DOOR.to[1]]], D = [900, 700, 800, 700, 900], G = [260, 160, 220, 160, 0];
          let t = T0;
          D.forEach((d, i) => {
            const a = P[i], b = P[i + 1];
            F.after(el, t, () => { hand.style.opacity = 1; F.run(el, d, k => { const e = F.io(k); at(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e); }); });
            t += d + G[i];
          });
          F.after(el, t, () => { found = true; door('grip', 420); F.fade(hand, 0, 420); });
        }
      }
      if (n === 3) {
        one = -1; letter(0);
        F.fade(ghost, fwd && !still ? 0 : 1, 0);
        if (fwd && !still) {
          letters.forEach((q, i) => { if (i) F.after(el, 700 + i * 760, () => letter(i)); });
          F.after(el, 700 + 6 * 760 + 1700, () => F.fade(ghost, 1, 1400));
        }
      }
      if (n === 4) {
        if (!fwd || still || !FRAMES) rest(); else {
          big.style.transition = 'none'; big.style.opacity = 0; cv.style.opacity = 1; dims.forEach(d => F.fade(d.g, 0, 0));
          let left = FRAMES;
          const go = () => { left -= 1; if (left === 0 && cur === 4) reach(); };
          frames.forEach(f => { if (f.complete) go(); else { f.onload = go; f.onerror = go; } });
        }
      }
      if (n === 5) think(fwd);
      if (again) again.style.display = n === 4 ? '' : 'none';
    }
    F.api(el, ui, {
      steps: Math.max(1, Math.min(5, Number(o.last) || 5)),      /* last: 4 ends at the reach, so that the place in the brain can be a vote */
      o: o, set: set, destroy: () => { if (brain && brain.__api) brain.__api.destroy(); },
      extra: () => { again = F.button(ui.ctl, 'Reach again', () => { load(); reach(); }); }
    });
  }
  F.css([
    '.rpdf .rpdv-said{margin-left:auto;white-space:nowrap}.rpdf-n .rpdv-said{font-size:1em;white-space:normal;margin-left:0}',
    '.rpdf .lay .rpdv-hot,.rpdf .lay .rpdv-dim{position:absolute;left:0;top:0;width:100%;height:100%}.rpdv-dim{pointer-events:none}',
    '.rpdv-find{position:absolute}.rpdf-n .rpdv-head{min-height:2.86em;align-content:flex-start}',
    '.rpdv-three{position:absolute;left:0;top:0;bottom:0;width:35%;display:flex;flex-direction:column;justify-content:space-between}',
    '.rpdv-three>div{display:grid;grid-template-columns:50% minmax(0,1fr);gap:0 5%;align-items:center;height:31.4%}.rpdf .rpdv-three p{margin:0;font-size:1em;line-height:1.32;color:' + F.C.muted + '}.rpdv-three p b{color:' + F.C.navy + '}',
    '.rpdf .rpdv-mini{position:relative;height:100%;overflow:hidden;background:#EDEAE2}.rpdf .rpdv-mini img{position:absolute;max-width:none}.rpdf .rpdv-mini img.full{width:100%;height:100%;object-fit:cover}.rpdf .rpdv-mini.r{background:none}',
    '.rpdf .rpdv-mini.k img:not(.full){object-fit:contain}',
    '.rpdv-brain{position:absolute;left:36%;right:0;top:0;bottom:0}'
  ]);
  F.register('rpd-vision', mount);
}());


/* ==================================================================== 4. rpd-board
   The first 48 hours as an order sheet. Twenty things you could order, fifteen causes, and ten orders that cannot
   wait. The room clicks; each pick strikes out what it rules out and adds its price.
   Tests and turnaround: dossier section 6.1; 2026 Medicare payments: the order catalog of the app, so that the board and
   the order page agree [@CMS2026]; the ten that cannot wait: dossier 6.1; no lithium or bismuth among his tablets: facts,
   home medication; 86 of 155 with a cause that may respond to treatment [@Satyadev2024]. Shown before the disease is
   named, so the words stay neutral. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C;
  const CAUSE = [
    ['na', 'Sodium, liver, kidney'], ['thy', 'Thyroid failure'], ['b12', 'B12 deficiency'],
    ['wern', 'Wernicke (thiamine)'], ['syph', 'Neurosyphilis'], ['hiv', 'HIV'], ['hsv', 'Herpes encephalitis'],
    ['ae', 'Autoimmune encephalitis'], ['lymph', 'Lymphoma, other tumor'], ['vasc', 'Vasculitis'],
    ['ncse', 'Seizures you cannot see'], ['str', 'Stroke, blood, water on the brain'], ['drug', 'His own tablets'],
    ['tox', 'Lithium, bismuth, metals'], ['prion', 'A protein that misfolds']
  ];
  /* in the order of a request form (blood, then fluid, pictures, bedside), so the place on the sheet gives nothing away */
  const TESTS = [
    { n: 'Metabolic panel, calcium, ammonia', s: 'and a blood count', t: '1 h', p: 32.90, k: 'ten', r: ['na'] },
    { n: 'TSH', t: '2 h', p: 16.80, k: 'ten', r: ['thy'] },
    { n: 'B12 and methylmalonic acid', t: 'same day, 1 to 3 d', p: 36.29, k: 'ten', r: ['b12'] },
    { n: 'Thiamine level, then treat at once', s: '200 mg IV three times a day', t: '2 to 5 d', p: 21.23, k: 'ten', r: ['wern'] },
    { n: 'HIV and syphilis', s: 'antibody tests', t: '1 d', p: 37.32, k: 'ten', r: ['hiv', 'syph'] },
    { n: 'ESR and CRP', t: '1 h', p: 7.88, k: 'wait', r: [] },
    { n: 'ANA and ENA', t: '1 to 3 d', p: 94.97, k: 'wait', r: [] },
    { n: 'Copper and ceruloplasmin', t: '2 to 7 d', p: 23.15, k: 'wait', r: [] },
    { n: 'Lithium, bismuth, heavy metals', t: '2 to 7 d', p: 99.55, k: 'wait', r: ['tox'] },
    { n: 'Thyroid antibodies', s: 'positive in 11% of everyone', t: '1 d', p: 30.46, k: 'no', r: [] },
    { n: 'Plasma p-tau217', s: 'tested in illnesses of years', t: '1 to 5 d', p: 128.92, k: 'no', r: [] },
    { n: 'Lumbar puncture, fluid and HSV', s: 'cells, protein, glucose', t: '30 min, 1 h', p: 213.62, k: 'ten', r: ['hsv', 'ae', 'lymph'] },
    { n: 'Neural antibodies, fluid and blood', s: 'send-out', t: '5 to 10 d', p: 745.84, k: 'ten', r: ['ae'] },
    { n: 'Fluid to the reference laboratory', s: 'frozen, shipped Mon to Thu', t: '5 business days', p: 684.90, k: 'ten', r: [] },
    { n: 'MRI brain without and with contrast', s: 'DWI, ADC, FLAIR, SWI', t: '1 to 2 h', p: 316.97, k: 'ten', r: ['lymph', 'vasc', 'str', 'hsv', 'ae'] },
    { n: 'CT chest, abdomen, pelvis', s: 'looking for a cancer', t: '1 d', p: 466.94, k: 'wait', r: ['lymph'] },
    { n: 'Amyloid PET', s: 'at best takes the old name away', t: '2 to 5 d', p: 4433.10, k: 'no', r: [] },
    { n: 'EEG', t: '2 h', p: 413.50, k: 'ten', r: ['ncse'] },
    { n: 'Stop donepezil and trazodone', s: 'no tube, no machine, no cost', t: 'now', p: 0, k: 'free', r: ['drug'] },
    { n: 'Open the outside images yourself', s: 'the disc in her handbag, no cost', t: '20 min', p: 0, k: 'free', r: [] }
  ];
  const CAPS = [
    'Twenty things you could order tonight, and fifteen causes; all but one can be treated if you find them. <b>Click ' +
    'the ten you would send in the first 48 hours.</b> Each pick strikes out what it rules out and adds its price.',
    'These ten cannot wait. They strike out twelve of the fifteen causes. At 2026 Medicare rates they come to ' +
    '<b>$TOTAL</b> [@CMS2026], less than one amyloid PET scan.',
    'Two more cost nothing at all. Stopping the two tablets treats one cause, and opening the outside images ' +
    'needs no tube, no machine and no money.',
    'Three do not help tonight. One healthy person in nine carries thyroid antibodies. An amyloid PET could only take the ' +
    'old name away, days from now. Plasma p-tau217 is accurate in people who change over years [@Ashton2024], and he ' +
    'changes from week to week. We come back to it.',
    'Two causes still stand. Metals, lithium and bismuth can wait: nothing he takes contains lithium or bismuth. Nothing ' +
    'strikes out the other. The test that answers it is frozen, shipped Monday to Thursday, and reported five business days after it ' +
    'arrives [@NPDPSCcsf2026]: the search runs while you wait.',
    'Why the hurry: of 155 people with a dementia this fast, 86 had a cause that may respond to treatment ' +
    '[@Satyadev2024]. Nobody knows tonight whether he is one of them.'
  ];
  const usd = v => '$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const TOTAL = usd(TESTS.filter(t => t.k === 'ten').reduce((a, t) => a + (t.p || 0), 0));
  const price = t => (t.p === null ? 'no price listed' : (t.p === 0 ? 'no cost' : usd(t.p)));

  function mount(el) {
    const o = F.opts(el), caps = CAPS.map(c => c.replace('$TOTAL', TOTAL));
    const ui = F.scaffold(el, { w: F.W, h: 560, head: false, svg: false, flow: true, caps: caps, aria: 'An order sheet of twenty tests beside a list of fifteen causes.' });
    ui.stage.style.aspectRatio = '';
    const b = F.div('rpdb', ui.stage), left = F.div('rpdb-l', b), right = F.div('rpdb-r', b);
    const top = F.div('rpdb-h', left), head = F.div('', top, '', 'b'), sum = F.div('', top, '', 'span');
    const grid = F.div('rpdb-g', left);
    let picked = {}, cur = 0;
    const rows = TESTS.map((t, i) => {
      const r = F.div('rpdb-row', grid, '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18"/><path class="v" d="M4.5,10.5 8.4,14.5 15.6,5.8"/><path class="x" d="M5.5,5.5 14.5,14.5 M14.5,5.5 5.5,14.5"/></svg><b></b><span></span>', 'button');
      r.type = 'button';
      r.querySelector('b').textContent = t.n;
      if (t.s) r.title = t.s;
      r.addEventListener('click', () => {
        if (cur > 0) return;
        if (picked[i]) delete picked[i]; else if (Object.keys(picked).length < 10) picked[i] = 1;
        paint();
      });
      return { r: r, t: t, s: r.querySelector('span') };
    });
    F.div('rpdb-h', right, '<b>What it could be</b>');
    const list = F.div('rpdb-c', right, undefined, 'ol');
    const causes = CAUSE.map(c => {
      const li = F.div('', list, '<span></span>', 'li');
      li.firstChild.textContent = c[1];
      if (c[0] === 'prion') F.div('', li, 'answer: five business days after it arrives', 'small');
      return { id: c[0], li: li };
    });

    function paint() {
      let n = 0, money = 0;
      const out = {};
      rows.forEach((q, i) => {
        const k = q.t.k, on = cur === 0 ? !!picked[i] : (k === 'ten' || (cur >= 2 && k === 'free'));
        const no = cur >= 3 && k === 'no', key = (cur === 2 && k === 'free') || (cur === 3 && no);
        q.r.className = 'rpdb-row' + (on ? ' on' : '') + (no ? ' no' : '') + (key ? ' key' + (/tau/.test(q.t.n) ? ' trap' : '') : '') +
          (cur > 0 && !key && (!on || cur === 2 || cur === 3) ? ' off' : '') + (cur > 0 && picked[i] ? ' mine' : '');
        q.r.setAttribute('aria-pressed', on ? 'true' : 'false');
        q.s.textContent = key ? q.t.s : q.t.t + ' \u00b7 ' + price(q.t);
        if (!on) return;
        n += 1; money += q.t.p || 0;
        q.t.r.forEach(c => { out[c] = 1; });
      });
      causes.forEach(c => {
        const last = cur >= 4 && c.id === 'prion';
        c.li.className = (out[c.id] ? 'gone' : '') + (last ? 'last' : '');
      });
      const got = rows.filter((q, i) => picked[i] && q.t.k === 'ten').length, any = Object.keys(picked).length;
      head.textContent = cur === 0 ? 'Pick ten' : 'The ten that cannot wait' + (any ? ': the room had ' + got : '');
      sum.textContent = cur === 0 ? n + ' of 10 chosen \u00b7 ' + usd(money) + ' so far' : usd(money) + ' \u00b7 2026 Medicare payments';
    }
    /* the rows share what the slide leaves them */
    const fit = () => {
      const box = el.closest('.slide .content');
      b.style.setProperty('--rh', '');
      if (!box || !el.clientWidth) return;
      const k = box.getBoundingClientRect().height / (box.clientHeight || 1) || 1;
      const over = (el.getBoundingClientRect().top - box.getBoundingClientRect().top) / k + el.offsetHeight - box.clientHeight;
      if (over > 0) b.style.setProperty('--rh', Math.max(41, 54 - Math.ceil(over / 10)) + 'px');
    };
    const old = ui.fit;
    ui.fit = () => { old(); fit(); };
    F.api(el, ui, {
      steps: 5, o: o, set: n => { cur = n; paint(); ui.cap.innerHTML = F.T(caps[n]); },
      extra: () => F.button(ui.ctl, 'Clear the picks', () => { picked = {}; paint(); })
    });
  }
  F.css([
    '.rpdb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,25.6%);gap:0 3.2%}',
    '.rpdb-h{display:flex;justify-content:space-between;align-items:baseline;gap:1em;border-bottom:3px solid ' + F.C.navy + ';padding:0 0 .28em;line-height:1.2}',
    '.rpdb-h b{font-size:1.09em;color:' + F.C.navy + '}.rpdb-h span{font-size:.93em;color:' + F.C.muted + ';font-variant-numeric:tabular-nums}',
    '.rpdb-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:repeat(10,auto);grid-auto-flow:column;gap:0 3.2%;border-bottom:3px solid ' + F.C.navy + '}',
    '.rpdb-row{display:grid;grid-template-columns:1.72em minmax(0,1fr);align-items:center;align-content:center;height:var(--rh,2.45em);border:0;border-top:1.5px solid ' + F.C.hair + ';background:none;color:' + F.C.ink + ';text-align:left;padding:0 .2em 0 0;font-size:1em;line-height:1.08;cursor:pointer;transition:opacity .42s ease}',
    '.rpdb-row:nth-child(10n+1){border-top-color:transparent}',
    '.rpdb-row svg{grid-row:1/3;width:1.02em;height:1.02em;fill:none;stroke-linecap:round;stroke-linejoin:round}.rpdb-row rect{stroke:' + F.C.slate + ';stroke-width:1.6}.rpdb-row path{stroke-width:2.4;opacity:0;transition:opacity .2s ease}',
    '.rpdb-row .v{stroke:#fff}.rpdb-row .x{stroke:' + F.C.muted + '}',
    '.rpdb-row b{font-size:.955em;color:' + F.C.navy + ';white-space:nowrap}.rpdb-row span{font-size:.91em;color:' + F.C.muted + ';white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.rpdb-row:hover rect{stroke:' + F.C.navy + ';stroke-width:2.4}',
    '.rpdb-row.on rect{fill:' + F.C.navy + ';stroke:' + F.C.navy + '}.rpdb-row.on .v{opacity:1}.rpdb-row.no .x{opacity:1}.rpdb-row.no rect{stroke:' + F.C.g2 + '}',
    '.rpdb-row.off{opacity:.42}.rpdb-row.key span{color:' + F.C.navy + ';font-weight:700}.rpdb-row.trap span{color:' + F.C.crimD + '}',
    '.rpdb-c{list-style:none;margin:0;padding:0;border-bottom:3px solid ' + F.C.navy + '}',
    '.rpdb-c li{height:calc(var(--rh,2.45em)*10/15);display:flex;flex-direction:column;justify-content:center;font-size:1em;line-height:1.05;white-space:nowrap;transition:color .3s ease;position:relative}',
    '.rpdb-c li span{font-size:.955em;align-self:flex-start;background:linear-gradient(' + F.C.g3 + ',' + F.C.g3 + ') 0 54%/0 1.6px no-repeat;transition:background-size .4s cubic-bezier(.22,1,.36,1)}',
    '.rpdb-c li.gone{color:' + F.C.g3 + '}.rpdb-c li.gone span{background-size:100% 1.6px}',
    '.rpdb-c small{display:none}.rpdb-c li.last{height:calc(var(--rh,2.45em)*10/15 + 1.15em);color:' + F.C.crimD + ';font-weight:700}.rpdb-c li.last small{display:block;font-size:.91em;font-weight:400;line-height:1.2}',
    '.rpdb:has(li.last) .rpdb-c li:not(.last){height:calc(var(--rh,2.45em)*10/15 - 1.15em/14)}',
    '.rpdf-n .rpdb{font-size:.89em}.rpdf-n .rpdb-c li.last{height:calc(var(--rh,2.45em)*10/15 + 2.3em)}.rpdf-n .rpdb-c small{white-space:normal}'
  ]);
  F.register('rpd-board', mount);
}());


/* ==================================================================== 5. rpd-patterns
   Five reasons for a bright cortex on diffusion, with the one feature that settles each: prion disease (ribbon plus
   caudate and putamen) [@Vitali2011] [@Bizzi2020]; seizures (cortex with the hippocampus and the pulvinar; pulvinar
   100% specific, 20% sensitive) [@Bosque2024] [@Szabo2005]; too little oxygen (diffuse cortex and deep grey)
   [@MasonSharma2023]; too little glucose (posterior limb of the internal capsule, splenium, cortex; many lesions
   reverse) [@Kang2010]; too much ammonia (insula and cingulate, symmetric) [@UKingIm2011]. LGI1 encephalitis restricts
   in nobody (0 of 50 and 0 of 57 in two cohorts) [@Kelly2024]. The pictures are one volunteer's real diffusion scan (CC0) with each published
   distribution computed into it, DWI up and ADC down together (work/rpd/fig2/dwi); the contours come from the same maps.
   The room matches first: click a name, then the picture it belongs to. In the later steps the pointer over a picture
   shows its second level. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C, W = 1456, H = 552;
  const LINES = {"cjd1":{"caudate":["M64.15,71.49L63.49,71.46L62.93,70.87L61.76,67.64L60.36,65.04L57.81,62L55.34,59.66L53.45,55.95L51.52,53.07L51.24,51.97L51.46,50.87L52.27,49.27L53.09,48.52L53.64,48.38L54.48,48.54L59.3,51.3L62.37,53.83L63.92,55.88L64.91,58.49L65.25,60.42L64.01,66.53L64.03,68.25L64.5,70.43L64.15,71.49Z","M84.28,71.88L83.69,71.66L83.46,71.12L83.04,67.19L81.88,62.74L81.93,60.9L82.54,58.75L84.01,55.81L86.78,52.99L91.51,50.12L93.02,50L93.9,50.7L94.8,52.61L95.03,53.98L94.81,54.99L92.1,60.29L87.72,65.92L86.85,67.45L85.62,70.62L84.92,71.51L84.28,71.88Z"],"putamen":["M46.71,85.12L44.51,84.91L43.97,84.65L43.46,83.93L42.13,79.23L41.93,74.45L42.21,72.82L43.68,67.88L44.34,64.15L46.64,59.24L47.42,58.42L48.38,58.1L49.46,58.74L50.85,60.95L53.42,66.37L53.63,67.9L52.76,72.16L51.73,75.12L50.41,77.81L48.62,83.22L47.86,84.47L46.71,85.12Z","M103.09,86L101.75,85.99L100.57,85.64L99.68,84.93L98.87,83.74L97.59,81.01L96.28,75.52L94.03,70.6L94.01,67.92L94.25,66.1L95.22,63.82L96.31,60.11L97.01,59.21L97.77,58.81L98.67,58.79L99.45,59.16L100.62,60.78L102.62,64.79L104.92,70.48L106.09,74.9L106.51,79.16L105.55,83.35L104.65,85.25L103.97,85.75L103.09,86Z"]},"cjd2":{"motor":["M43.33,98L42.85,98.1L42.36,97.87L41.97,97.1L41.94,95.28L42.57,91.6L42.42,90.6L42.06,90.14L41.15,89.79L40,89.71L33.66,90.05L30.4,89.37L28.71,88.29L25.28,84.93L22.97,82.03L22.03,79.79L21.97,77.33L23.07,73.23L23.59,68.97L24.06,67.87L24.85,67.05L25.7,66.69L26.81,66.55L30.68,66.76L35.15,67.85L36.69,68.73L36.97,69.6L36.85,70.22L36.49,70.68L35.91,70.92L33.24,70.88L29.95,70.36L28.75,70.57L28.29,71.3L27.66,73.86L25.91,75.71L25.16,76.96L24.82,78.12L24.85,79.02L26.91,84.49L27.97,85.83L28.84,86.55L32.11,87.71L34.06,88.11L35.47,88.08L37.67,87.48L39.12,87.48L42.7,88.31L44,89L44.54,90.08L44.66,92.38L44.33,93.73L43.11,95.7L43.54,97.62L43.33,98Z","M109.83,97.96L109.09,97.89L108.83,97.49L109.01,94.06L107.98,91.81L107.74,90.78L107.82,89.7L108.32,88.93L109.59,88.6L112.44,89.37L115.62,89.75L117.12,89.7L121.94,88.55L122.96,87.97L123.67,87.07L124.09,85.91L124.11,84.87L123.59,82.58L123.08,81.52L120.25,77.55L119.46,77.14L117.18,76.61L116.53,75.87L116.92,74.72L118.14,73.93L119.99,73.72L121.99,74.21L123.19,75.01L124.15,76.05L126.02,78.58L127.8,81.59L128,82.48L127.94,84.11L127.63,85.83L127.07,87.27L126.44,88.24L125.42,89.22L123.26,90.66L121.89,91.3L116.77,92.08L113.11,91.58L111.93,91.76L111.52,92.46L111.67,94.41L111.52,95.36L110.68,97.28L109.83,97.96Z","M49.83,84.03L48.04,84.22L45.51,83.52L42.85,83.32L35.96,81.6L34.78,81.78L32.63,82.77L31.49,82.68L30.27,81.53L29.57,79.89L29.61,78.57L30.32,76.12L31.15,74.94L32.39,74.49L37.23,76.57L38.31,77.48L38.43,79.52L38.92,80.48L40.36,81.45L41.63,81.74L45.75,81.14L48.71,79.71L52.36,77.37L52.88,77.18L53.39,77.27L53.72,77.72L53.78,78.78L53.03,81.23L51.83,82.83L49.83,84.03Z","M120.22,86.04L118.41,86.25L115.2,85.72L111.35,85.56L107.43,84.78L105.85,83.55L105.32,82.48L104.72,80.28L104.42,79.81L104,79.63L103.39,79.99L102.01,82.61L101.33,83.13L100.37,83.35L97.46,82.82L94.62,82.76L94.13,82.47L93.65,81.76L93.55,80.12L93.91,79.3L94.57,78.85L95.38,78.87L97.03,79.51L98.54,79.54L99.81,79.22L104.29,77.34L105.44,77.24L106.52,77.68L107.87,78.74L111.13,80.67L112.81,81.01L116.72,81.11L119.93,82.26L120.9,83.3L121.24,84.46L121.09,85.32L120.22,86.04Z","M60.71,116.68L60.21,116.37L59.97,115.53L60.04,114.58L60.37,113.77L61.55,112.56L64.34,110.94L65.08,109.91L64.73,109.06L62.68,107.52L61.92,106.26L61.81,104.04L62.45,101.85L63.28,100.67L64.3,100.1L66.4,99.76L69.15,99.78L70.06,99.47L70.75,98.6L71.17,95.59L70.72,94.28L69.79,93.62L68.77,93.42L64.46,93.34L62.39,92.6L60.97,91.23L60.72,89.7L61.33,88.73L62.66,88.07L65.63,87.42L67.93,87.45L68.67,87.86L68.59,88.82L67.76,89.58L65.69,90.23L65.4,90.51L65.49,90.83L66.81,91.21L69.59,90.97L72.25,91.56L74.01,92.59L74.77,94.19L74.8,96.25L74.39,98.19L72.4,101.4L70.44,102.63L66.87,103.07L66.04,103.41L65.79,103.75L66,104.26L68.67,105.53L70.63,107.17L71.66,108.94L71.68,110.68L71.28,111.48L70.41,112.21L67,113.59L63.72,114.33L62.47,115.07L60.71,116.68Z","M86.01,115.89L81.01,113.59L80.03,113.47L78.37,113.74L77.41,113.58L76.55,112.61L76.67,111.65L77.88,108.88L78.8,107.41L78.87,106.86L78.43,106.19L76.59,105.21L75.98,104.23L75.47,102.71L75.22,101.06L75.3,99.89L75.67,98.68L76.55,97.15L77.93,96.13L79.32,95.53L82.7,94.93L83.42,94.32L82.87,93.75L79.12,93.48L77.93,93.07L76.95,92.44L75.91,91.1L75.51,89.94L75.75,88.73L76.66,88.07L77.98,87.88L78.92,88.09L81.53,90.27L86.85,91.35L88.15,92.05L88.79,92.99L88.89,93.95L88.63,94.83L87.1,96.5L85.81,97.2L82.18,97.98L79.96,98.95L78.88,99.88L78.33,101.28L78.52,102.49L79.36,103.25L80.52,103.58L83.77,103.65L84.8,104.2L85.51,105.09L86.21,107.24L86.21,110.75L87.17,114.5L86.86,115.49L86.01,115.89Z"]},"sz1":{"pulvinar":["M92.29,108.46L90.02,108.63L88.7,108.3L83.31,104.49L82.05,102.96L80.64,99.98L80.44,99.18L80.71,98.48L82.84,97.04L84.35,96.72L85.22,96.99L86.94,98.07L88.13,98.46L90.38,98.62L92.99,98.02L94.31,97.97L95.8,98.39L97.06,99.15L97.89,100.31L98.64,102.78L98.75,104.26L98.41,105.4L97.88,106.08L96.91,106.71L93.85,108.05L92.29,108.46Z"]},"sz2":{"hippocampus":["M105.85,108.8L103.77,108.77L102.46,108.14L100.73,105.87L99.4,103.19L98.03,101.36L97.88,100.77L98.08,99.88L100.7,95.81L100.7,95.03L100.34,94.26L99.71,93.7L99.11,93.51L93.99,93.05L92.52,92.48L90.27,89.13L87.99,86.58L87.83,85.27L88.19,84.39L88.63,84L89.24,83.81L90.26,83.91L92.23,85.17L92.88,86.13L93.65,88.55L94.63,90.37L95.3,91.3L96.19,91.87L98.25,92L100.15,92.71L101.23,92.62L104.89,91.46L105.26,91.03L105.8,89.58L106.21,89.22L106.8,89.1L107.69,89.31L108.66,89.94L110.81,92.19L111.9,94.71L112.54,98.83L112.44,101.47L111.82,104.81L111.01,106.41L109.97,107.38L107.46,108.47L105.85,108.8Z"]},"hyp1":{"deep":["M64.16,71.53L63.43,71.55L62.62,70.78L61.24,67.76L60.04,65.76L57.05,61.94L55.12,59.88L53.38,56.42L51.47,53.54L51.11,52.35L51.25,51.03L52.16,49.16L53.22,48.23L54.43,48.25L59.62,51.38L63.02,54.38L64.59,56.81L65.46,59.15L65.64,60.78L64.42,66.96L64.58,70.39L64.48,71.07L64.16,71.53Z","M84.31,71.87L83.75,71.64L83.49,71.11L83.07,67.15L81.95,62.71L82.06,60.66L82.74,58.54L84.26,55.66L87.26,52.66L91.45,50.04L92.41,49.79L93.38,49.99L94.2,50.8L95.03,52.75L95.18,53.93L94.97,54.78L93.14,57.75L91.71,60.71L87.1,66.9L85.61,70.61L84.92,71.5L84.31,71.87Z","M45.19,94.26L44.33,93.86L43.63,92.97L42.57,90.83L42.12,89.24L41.92,85.61L42.07,82.43L41.71,78.8L41.82,74.42L42.11,72.71L43.54,67.76L44.28,63.69L46.32,59.32L47.29,58.3L48.37,57.97L48.93,58.1L49.59,58.6L51.01,60.79L53.45,66.35L53.68,67.94L52.96,71.56L50.57,77.98L48.05,87.85L46.1,93.49L45.6,94.11L45.19,94.26Z","M102.61,96.37L102.05,96.46L101.3,96.1L100.25,93.94L99.68,90.91L98.85,88.55L97.29,82.1L96.41,76.17L94.3,71.5L93.97,70.29L94.09,66.26L95.22,63.42L95.99,60.58L96.87,59.08L98.06,58.47L99.11,58.67L100.02,59.38L102.66,64.35L105.24,70.96L106.87,78.48L106.4,85.04L105.58,89.79L103.96,94.56L103.25,95.85L102.61,96.37Z"]},"hyp2":{},"glu1":{"capsule":["M49.09,95.27L47.42,95.17L46.2,94.4L45.18,92.61L44.97,90.8L45.22,88.58L46.23,85.23L48.33,80.93L49.84,79L49.35,76.01L50.53,72.32L51.49,71.3L52.82,70.98L58.4,70.98L60.5,71.32L61.2,71.8L64.24,75.16L64.5,76.37L63.96,78.16L63.19,79.39L61.24,81.04L60,82.6L59.22,83.82L58.25,86.05L56.81,87.81L55.64,89.84L52.12,93.52L50.22,94.82L49.09,95.27Z","M99.83,98.01L98.56,98.02L96.16,97.25L93.06,94.34L90.91,90.49L90,87.4L88.45,83.75L86.02,80.98L84.28,77.93L84.04,76.84L84.24,76.03L86.19,72.39L87.22,71.43L89.21,71.05L94.74,71.11L95.92,71.49L96.84,72.57L97.62,74.95L97.75,77.7L99.29,81.32L100.13,84.47L101.14,86.65L102.18,90.84L102.19,92.77L101.6,95.8L100.76,97.36L99.83,98.01Z"],"splenium":["M92.3,119.19L87.82,118.78L82.49,117.7L79.45,116.79L76.44,116.62L70.74,115.59L69.47,115.68L67.92,116.14L65.33,117.92L63.51,118.46L57.64,119.12L54.89,119.2L53.7,118.92L53.29,118.54L53.15,118.01L53.66,116.67L55.69,114.29L58.5,111.89L61.22,110.22L64.88,108.68L68.01,107.81L71.58,107.28L75.04,107.2L78.67,107.55L82.21,108.39L85.4,109.59L88.78,111.42L90.08,112.52L91.57,114.24L93.46,117.14L93.68,118.02L93.56,118.59L93.16,118.97L92.3,119.19Z"]},"glu2":{"radiata":["M97.92,110.79L97.08,110.67L96.38,110.22L94.85,108.16L93.57,104.63L93.03,101.6L94.21,94.4L93.85,88.4L94.29,82.8L93.99,79.62L94.21,76.44L94.83,74.22L95.81,72.4L96.82,71.42L98.01,71.05L99.25,71.34L100.11,72.09L101.05,73.55L101.85,75.55L103.54,83.06L104.02,88.81L103.84,96.8L102.71,103.71L101.58,106.98L100.57,108.77L99.22,110.22L97.92,110.79Z","M50.59,110.38L49.31,110.48L48.3,109.91L47.3,108.5L46.48,106.52L45.68,103.71L44.9,99.67L43.92,90.4L44.01,87.39L44.44,83.44L46.12,76.71L46.99,74.38L47.87,72.87L48.89,71.89L50.02,71.57L51.46,71.95L52.83,73.36L53.52,75.07L54.06,78.13L54.38,86.82L53.82,95.2L53.98,97.47L54.68,100.8L54.18,104.37L53.13,107.34L52.13,109.13L50.59,110.38Z"]},"amm1":{"insula":["M40.41,98.32L39.96,97.85L39.34,95.67L36.67,92.35L36.21,90.07L35.78,89.24L35.08,88.86L32.6,88.76L31.17,88.23L30.15,87.24L29.73,85.61L30.32,83.72L32.74,81.33L33.14,80.35L32.81,78.99L31.31,76.89L30.81,75.8L30.61,74.03L30.94,72.74L31.63,71.83L32.62,71.22L36.8,70.19L37.66,69.46L38.08,68.68L37.98,67.43L36.84,65.42L36.76,63.68L37.12,62.52L38.6,60.84L38.75,60.11L36.99,57.61L36.68,56.37L36.8,55.39L37.38,54.37L39.9,51.3L40.81,50.62L42.01,50.27L42.61,50.37L43.05,50.73L43.34,52.36L42.74,54.14L40.84,56.13L40.97,56.87L42.31,58.67L42.51,59.97L42.18,61.19L40.45,63.46L40.01,64.5L40.07,65.37L40.83,67.7L40.7,69.32L39.86,71.26L39.04,72.44L37.92,73.32L35.96,74.16L35.6,74.8L36.01,75.79L39.45,79.95L39.98,81.36L39.96,82.62L39.6,83.4L38.75,84.14L35.31,84.7L34.21,85.33L34.56,85.74L36.46,86.13L37.59,86.61L38.73,87.47L39.39,88.41L40.05,91.75L41.49,94.7L41.71,95.64L41.38,97.58L40.85,98.2L40.41,98.32Z","M107.33,99.88L106.93,99.93L106.55,99.64L106.11,98.5L105.97,96.41L106.18,94.4L106.89,93.09L109.25,90.65L110.34,88.53L111.72,86.73L111.98,85.99L111.61,85.38L109.85,84.35L109.19,82.67L109.43,80.83L110.93,78.8L111.02,78.2L108.42,75.77L107.65,74.54L107.25,73.39L107.24,70.61L108.36,67.39L108.4,66.54L107.89,65.91L106.01,64.99L104.87,64.13L104.2,63.2L103.77,62.03L103.71,60.27L105.12,57.98L104.87,57.3L102.58,54.82L102.07,53.76L102.1,51.46L102.5,50.71L103.22,50.37L104.16,50.83L105.34,53.26L108.17,55.63L109.45,57.54L109.67,58.45L109.54,59.36L109.01,60.01L107.64,61.02L107.34,61.85L108,62.6L111.24,64.16L112.58,65.6L112.89,66.82L112.75,67.77L110.68,70.47L110.51,71.78L111.18,72.61L113.96,73.44L114.91,74.5L115.46,75.94L115.65,77.23L115.26,80.63L115.52,81.1L117,82.4L117.57,83.73L117.48,84.9L117.01,86.01L113.52,91.32L111.94,93.34L108.55,96.35L107.33,99.88Z"],"cingulate":["M76.66,39.99L75.78,39.92L75.22,39.4L75.13,36.84L75.39,35.58L76.87,33.48L77.14,32.48L75.55,29.05L74.84,26.58L74.69,25.22L74.94,23.93L75.52,22.92L76.41,22.23L77.18,22.06L78.8,22.6L81.55,24.65L83.81,24.87L84.84,25.37L87.32,27.69L87.86,28.71L87.99,29.58L87.77,30.39L87.18,30.95L86.38,31.17L85.2,31L83.1,29.9L79.9,27.13L79.04,26.93L78.84,27.84L79.32,28.88L80.26,29.94L83.58,32.62L84.2,33.57L84.31,34.61L83.97,35.37L83.36,35.96L80.15,37.16L78.51,39.51L76.66,39.99Z","M70.2,40.01L68.8,40.3L67.21,40.29L66.18,40.07L65.69,39.52L65.86,38.82L67.21,37.01L67.86,33.78L67.73,33.28L67.15,33.41L65.53,34.53L64.16,35.16L61.17,35.74L59.73,35.66L58.91,35.28L58.42,34.62L58.43,33.81L58.91,33.32L61.37,33.15L63.14,32.53L66.45,29.45L68.14,28.32L69.89,28.02L71.75,28.44L72.69,29.11L73.2,29.82L73.49,30.82L73.5,32.38L72.97,33.97L71.16,35.8L70.78,39.25L70.2,40.01Z","M64.31,125.58L62.88,125.32L59.84,123.54L59.35,122.92L59.34,121.87L59.74,121.14L60.57,120.38L61.37,120L62.39,119.88L63.87,120.33L65.05,122.22L65.88,122.05L67.79,119.59L68.18,118.35L68.21,116.88L67.94,116.3L67.45,115.94L64.66,115.18L64.44,114.53L64.74,114.15L65.28,113.96L68.17,114.1L68.79,114.62L69.89,116.7L71.85,119.16L72.22,120.42L72.06,121.43L71.14,122.53L68.79,123.4L66.71,124.9L64.31,125.58Z","M83.56,128.34L82.92,128.08L82.06,126.93L81.37,126.42L77.9,125.49L77.36,124.88L77.19,123.98L77.37,120.44L77.93,118.93L78.7,118.1L81.12,116.51L82.88,115.99L84.83,116.16L87.22,116.97L88.17,117.61L88.43,118.38L88.26,118.87L87.54,119.23L84.76,118.61L82.85,118.58L81.37,119.17L80.61,119.95L80.51,120.42L80.71,120.79L83.5,121.08L84.24,121.56L84.69,122.3L85.05,124.01L84.96,125.92L84.31,127.73L83.56,128.34Z"]},"amm2":{"cingulate":["M70.31,120.36L68.82,120.18L67.54,119.49L67.29,118.84L67.53,117.37L67.19,117.01L65.76,116.48L65.04,115.96L63.87,114.34L63.61,113.23L64.03,112.23L65.22,111.03L70.07,108.28L70.69,107.68L71,106.76L70.8,105.41L69.59,103.81L69.25,102.74L69.55,101.35L70.91,99.08L71.22,97.43L71.22,95.75L70.45,92.31L70.77,90.1L70.53,89.64L69.82,89.27L67.71,89.43L67.21,88.65L67.26,85.33L67.59,83.47L67.69,80.84L66.33,71.98L66.66,68.87L67.22,67.87L67.65,67.7L68.39,67.83L70.09,69.03L70.59,68.8L70.89,67.95L71,66.44L70.75,65.46L68.62,63.19L68.25,61.97L68.97,58.36L69.44,54.07L69.25,53.53L68.68,53.38L65.72,55.12L64.09,55.87L63.18,56.04L62.29,55.89L61.61,55.39L61.17,54.03L61.41,53.19L62.16,52.37L64.63,50.43L66.84,48.24L68.67,47.27L70.39,47.03L71.73,47.28L73.15,48.25L74.42,49.81L74.65,51.6L74.27,54.44L72.43,61.19L73.59,64.18L73.83,66.8L72.57,82.39L72.73,83.45L73.68,86.1L73.93,86.52L74.25,86.62L74.84,85.85L75.5,82.91L76.85,78.73L76.7,77.48L75.09,74.31L74.7,72.01L75.08,67.6L74.9,62.8L75.56,59.55L75.57,57.71L75.96,56.95L76.94,55.97L77.17,55.22L76.94,54.44L75.62,52.57L75.14,51.47L75.06,50.07L75.66,47.64L74.73,45.44L74.59,44.42L74.84,43.45L75.53,42.53L76.54,41.98L77.55,41.92L80.82,42.98L81.8,43.6L82.54,44.44L82.72,45.17L82.24,45.71L81.23,45.78L79.59,45.52L79.03,45.67L78.64,46.44L78.81,47.79L79.36,49.24L80.01,50.19L85.11,55.09L85.78,56.42L86.09,57.68L85.97,59.8L85.23,61L83.98,61.39L80.16,61.56L78.88,62.28L78.09,63.39L78.36,69.06L78.95,69.65L80.34,69.82L81.19,70.21L81.95,71.82L82.09,74.39L81.89,78L81.15,83.15L82.1,86.88L82.51,89.98L82.24,91.26L81.72,91.83L81.06,91.83L79.53,90.67L78.47,90.4L77.78,90.8L77.42,92.02L78.07,96.07L78.04,98.68L78.87,101.64L78.35,103.74L78.4,104.61L81.73,108.07L84.47,109.33L85.39,110.01L85.65,111.11L84.94,112.8L85.7,113.63L85.87,114.25L85.28,115.08L84.23,115.61L79.82,116.8L75.08,117.3L73.31,119.11L71.45,120.05L70.31,120.36Z"]}};
  const CASES = [
    { id: 'cjd', name: 'A protein that misfolds', clue: 'ribbon plus caudate and putamen, weeks of illness, no fever' },
    { id: 'sz', name: 'Seizures you cannot see', clue: 'one side, with the hippocampus and the pulvinar' },
    { id: 'hyp', name: 'Too little oxygen', clue: 'everywhere at once, cortex and deep grey, after an arrest' },
    { id: 'glu', name: 'Too little glucose', clue: 'the back of the internal capsule, and it can reverse' },
    { id: 'amm', name: 'Too much ammonia', clue: 'insula and cingulate, the same on both sides, with a sick liver' }
  ];
  const SHOW = [2, 0, 4, 1, 3];              /* the order of the pictures on the light box */
  const CHIPS = [1, 3, 0, 4, 2];             /* the order of the names */
  const CAPS = [
    'Five scans, all with a bright cortex on diffusion. One of them is his. <b>Click a cause, then the picture it ' +
    'belongs to.</b> Where the signal sits is the whole answer.',
    'One feature separates each of them. The pulvinar and the hippocampus belong to seizures (the pulvinar is 100% ' +
    'specific and 20% sensitive) [@Bosque2024]; everything at once follows an arrest [@MasonSharma2023]; the back ' +
    'of the internal capsule goes with glucose, and it can reverse [@Kang2010]; insula and cingulate on both sides ' +
    'go with ammonia [@UKingIm2011].',
    'His scan, at two heights. Low: the ribbon runs through both occipital and insular cortices, left worse, with ' +
    'both caudate heads and the front of both putamina. High: the parietal ribbon, and the strip that moves the ' +
    'hand is untouched between them.',
    'Bright on diffusion is not enough. Restricted water is bright on diffusion <b>and dark on the map underneath ' +
    'it</b> (the ADC); bright on both is only slow T2 signal shining through. His map is dark where the ribbon is.',
    'Read this way, diffusion MRI finds 92.1% of people with this disease (95% CI 89.7 to 94.1) and calls 2.6% of the ' +
    'others positive by mistake [@Bizzi2020]. The mimic that can be treated, LGI1 encephalitis, restricted in none of ' +
    '107 patients [@Kelly2024].'
  ];

  /* one scan: two levels, their contours, R and L, a letter */
  function scan(parent, id, map, letter) {
    const d = F.div('rpdp-s', parent), g = [];
    [1, 2].forEach(k => {
      const l = F.div('rpdp-l', d);
      F.pic(l, 'fig_dwi_' + id + '_' + k + (map ? '_adc' : '') + '.webp', { w: 1, h: 1 });
      const s = F.mk('svg', { viewBox: '0 0 148 184', 'aria-hidden': 'true' }, l), set = LINES[id + k] || {};
      Object.keys(set).forEach(n => set[n].forEach(p => F.mk('path', { d: p, pathLength: 1, 'class': n === 'motor' ? 'spared' : '' }, s)));
      g.push(l);
    });
    if (letter) F.div('rpdp-a', d, letter, 'b');
    const mark = F.div('rpdp-m', d, '', 'b');
    F.div('rpdp-rl', d, '<span>R</span><span>L</span>');
    const o = { d: d, mark: mark, level: 0, set: k => { o.level = k; g.forEach((l, i) => { l.style.opacity = i === k ? 1 : 0; }); }, lines: on => d.classList.toggle('traced', !!on) };
    o.set(0);
    return o;
  }

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, {
      w: W, h: H, head: false, svg: false, pic: true, caps: CAPS, aria: 'Diffusion scans of the brain seen from below, side by side, each with a different area bright.'
    });
    let cur = 0, held = null, placed = {};

    /* the light box */
    const box = F.div('lay', ui.stage), strip = F.div('rpdp-strip', box);
    const panels = SHOW.map((ci, i) => {
      const s = scan(strip, CASES[ci].id, false, String.fromCharCode(97 + i)), b = F.div('rpdp-hit', s.d, '', 'button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Picture ' + String.fromCharCode(97 + i));
      const slot = F.div('rpdp-n', box, '<b></b><span></span>');
      slot.dataset.slot = i;
      slot.style.left = i * 20 + '%';
      slot.querySelector('span').textContent = CASES[ci].clue;
      const put = () => {
        if (cur > 0) return;
        if (held === null) delete placed[i]; else {
          Object.keys(placed).forEach(k => { if (placed[k] === held) delete placed[k]; });
          placed[i] = held; held = null;
        }
        paint();
      };
      b.addEventListener('click', put); slot.addEventListener('click', put);
      b.addEventListener('pointerenter', () => { if (cur === 1) s.set(1); });
      b.addEventListener('pointerleave', () => s.set(0));
      return { s: s, slot: slot, ci: ci, hit: b };
    });
    const pool = F.div('rpdp-pool', box, '<b>Which is which?</b>');
    const chips = CHIPS.map(ci => {
      const b = F.div('', pool, CASES[ci].name, 'button');
      b.type = 'button'; b.dataset.chip = ci;
      b.addEventListener('click', () => { if (cur > 0) return; held = held === ci ? null : ci; paint(); });
      return { b: b, ci: ci };
    });

    /* his own scan, large: two pictures and a column of words */
    const his = F.div('lay', ui.stage), left = F.div('rpdp-big', his), mid = F.div('rpdp-big two', his), midA = F.div('rpdp-big two', his);
    const A = scan(left, 'cjd', false, 'a'), B = scan(mid, 'cjd', false, 'b'), D = scan(midA, 'cjd', true, 'b');
    B.set(1);
    left.addEventListener('pointerenter', () => { if (cur === 3) { A.set(1); D.set(1); } });
    left.addEventListener('pointerleave', () => { A.set(0); D.set(0); });
    midA.addEventListener('pointerenter', () => { if (cur === 3) { A.set(1); D.set(1); } });
    midA.addEventListener('pointerleave', () => { A.set(0); D.set(0); });
    const words = [
      '<h5>His diffusion images, day 1</h5>' +
      '<p><b>a</b> Low: both caudate heads, the front of both putamina, insula and occipital cortex.</p>' +
      '<p><b>b</b> High: the parietal ribbon, left worse.</p>' +
      '<p class="sp"><i></i>The strip that moves the hand: untouched between them.</p>',
      '<h5>His ADC is low where the ribbon is bright: the finding is real.</h5>' +
      '<p><b>a</b> Diffusion (DWI): bright where the water cannot move.</p>' +
      '<p><b>b</b> The map underneath (ADC): dark in the same places.</p>' +
      '<p>Water that cannot move is the point: spongy, dying cortex holds it still.</p>' +
      '<p class="k">Bright on both means T2 shining through: no finding.</p>',
      '<h5>The rule</h5><ol><li>a ribbon that does not follow an artery</li><li>caudate and putamen</li><li>dark on ADC</li><li>the motor strip left alone</li><li>weeks of illness, no fever, no seizure</li></ol>'
    ].map(h => F.div('rpdp-w', his, h));

    function paint() {
      chips.forEach(c => {
        const used = Object.keys(placed).some(k => placed[k] === c.ci);
        c.b.setAttribute('aria-pressed', held === c.ci ? 'true' : 'false');
        c.b.classList.toggle('used', used);
      });
      panels.forEach((p, i) => {
        const b = p.slot.querySelector('b'), m = p.s.mark, got = placed[i];
        p.slot.className = 'rpdp-n' + (cur > 0 ? ' done' : (got !== undefined ? ' got' : '')) + (held !== null && cur === 0 ? ' open' : '');
        b.textContent = cur > 0 ? CASES[p.ci].name : (got === undefined ? '' : CASES[got].name);
        const ok = got !== undefined && CASES[got].id === CASES[p.ci].id;
        m.textContent = cur > 0 && got !== undefined ? (ok ? '\u2713' : '\u00d7') : '';
        m.className = 'rpdp-m' + (ok ? '' : ' no');
        p.hit.style.cursor = cur === 0 ? 'pointer' : 'default';
      });
    }
    function set(n) {
      cur = n;
      F.need(box);
      if (n >= 1) F.need(his);
      F.fade(box, n <= 1); F.fade(his, n >= 2);
      box.style.pointerEvents = n <= 1 ? 'auto' : 'none'; his.style.pointerEvents = n >= 2 ? 'auto' : 'none';
      panels.forEach((p, i) => { p.s.set(0); p.s.d.style.setProperty('--d', i * 90 + 'ms'); p.s.lines(n === 1); });
      F.fade(pool, n === 0); pool.style.pointerEvents = n === 0 ? 'auto' : 'none';
      F.fade(mid, n !== 3); F.fade(midA, n === 3); midA.style.pointerEvents = n === 3 ? 'auto' : 'none';
      A.set(0); D.set(0); B.set(1);
      A.lines(n >= 2); B.lines(n >= 2); D.lines(n === 3);
      words.forEach((w, i) => { F.fade(w, n === i + 2); w.classList.toggle('in', n === i + 2); });
      paint();
      ui.cap.innerHTML = F.T(CAPS[n]);
    }
    F.api(el, ui, { steps: 4, o: o, set: set });
  }
  F.css([
    '.rpdp-strip{position:absolute;left:0;top:0;width:100%;height:65.6%;display:flex;background:#000}',
    '.rpdp-s{position:relative;flex:1 1 0;height:100%;background:#000;overflow:hidden}.rpdp-strip .rpdp-s{height:100%}',
    '.rpdf .rpdp-l{position:absolute;left:0;top:0;width:100%;height:100%;transition:opacity .28s ease}.rpdf .rpdp-l img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain}',
    '.rpdp-l svg{position:absolute;left:0;top:0;width:100%;height:100%}.rpdp-l path{fill:none;stroke:#E0343C;stroke-width:.74;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:0}',
    '.rpdp-l path.spared{stroke:#fff;stroke-width:.6}.rpdp-strip .rpdp-l path{stroke-width:1.08}',
    '.traced .rpdp-l path{stroke-dashoffset:0;opacity:1;transition:stroke-dashoffset 1s cubic-bezier(.4,0,.3,1) calc(.25s + var(--d,0ms)),opacity .1s linear calc(.25s + var(--d,0ms))}',
    '@media (prefers-reduced-motion: reduce){.traced .rpdp-l path{transition:none}}',
    '.rpdp-a{position:absolute;left:.5em;top:.32em;color:#fff;font-size:1.09em;line-height:1}.rpdp-rl{position:absolute;left:.5em;right:.5em;bottom:.4em;display:flex;justify-content:space-between;color:#C9D1DA;font-size:.93em;line-height:1;pointer-events:none}',
    '.rpdp-m{position:absolute;right:.45em;top:.22em;color:#fff;font-size:1.36em;line-height:1}.rpdp-m.no{color:#F2B8BC}',
    '.rpdf .rpdp-hit{position:absolute;left:0;top:0;width:100%;height:100%;border:0;background:none;padding:0;cursor:pointer}.rpdf .rpdp-hit:hover{box-shadow:inset 0 -4px 0 ' + F.C.sky + '}.rpdf .rpdp-hit:focus-visible{outline-offset:-3px}',
    '.rpdp-n{position:absolute;top:66.4%;width:19.2%;height:1.86em;padding:.3em 0 0 .1em;border-bottom:1.5px dashed ' + F.C.g3 + ';font-size:1em;line-height:1.28;cursor:pointer}',
    '.rpdp-n b{color:' + F.C.navy + ';font-size:1em;white-space:nowrap}.rpdp-n span{position:absolute;left:.1em;right:-.2em;top:2em;font-size:.93em;line-height:1.3;color:' + F.C.ink + ';opacity:0}',
    '.rpdp-n.open{border-bottom-color:' + F.C.navy + '}.rpdp-n.got{border-bottom-style:solid;border-bottom-color:' + F.C.navy + '}.rpdp-n.done{border-bottom-color:transparent;cursor:default}.rpdp-n.done span{opacity:1;transition:opacity .42s ease .2s}',
    '.rpdp-pool{position:absolute;left:0;right:0;top:79.5%}.rpdp-pool>b{display:block;font:700 1.36em/1.15 Georgia,"Times New Roman",serif;color:' + F.C.navy + ';margin:0 0 .36em}',
    '.rpdf .rpdp-pool button{width:19.2%;margin-right:1%;border:1.5px solid ' + F.C.navy + ';background:none;color:' + F.C.navy + ';font-size:.955em;line-height:1.2;padding:.46em .5em;border-radius:2px;cursor:pointer;text-align:left;white-space:nowrap}.rpdf .rpdp-pool button:last-child{margin-right:0}',
    '.rpdf .rpdp-pool button:hover{background:' + F.C.band + '}.rpdf .rpdp-pool button[aria-pressed=true]{background:' + F.C.navy + ';color:#fff}.rpdf .rpdp-pool button.used{color:' + F.C.g3 + ';border-color:' + F.C.g2 + '}',
    '.rpdp-big{position:absolute;left:0;top:0;width:30.51%;height:100%;display:flex}.rpdp-big.two{left:30.51%}',
    '.rpdp-w{position:absolute;left:64%;right:0;top:0;opacity:0;line-height:1.36}.rpdf .rpdp-w h5{margin:0;font:700 1.45em/1.2 Georgia,"Times New Roman",serif;color:' + F.C.navy + ';border-top:3px solid ' + F.C.navy + ';padding:.42em 0 .5em}',
    '.rpdf .rpdp-w p{margin:0;font-size:1.12em;border-top:1.5px solid ' + F.C.hair + ';padding:.56em 0 .6em 1.5em;position:relative}.rpdp-w p>b{position:absolute;left:0;color:' + F.C.navy + '}',
    '.rpdf .rpdp-w p.sp{font-weight:700;color:' + F.C.navy + '}.rpdp-w p.sp i{position:absolute;left:0;top:1.02em;width:1.05em;border-top:2.5px solid ' + F.C.slate + '}',
    '.rpdf .rpdp-w p.k{border-top:0;border-left:3px solid ' + F.C.crim + ';padding:.1em 0 .1em .7em;margin-top:.5em;font-weight:700;color:' + F.C.navy + '}',
    '.rpdp-w ol{list-style:none;margin:0;padding:0;counter-reset:r}.rpdp-w li{counter-increment:r;position:relative;border-top:1.5px solid ' + F.C.hair + ';padding:.62em 0 .66em 2.5em;font-size:1.14em;line-height:1.25}.rpdp-w li::before{content:counter(r,decimal-leading-zero);position:absolute;left:0;top:.36em;font:700 1.34em/1.2 Georgia,"Times New Roman",serif;color:' + F.C.crim + '}',
    '.rpdf-n .rpdp-w{font-size:.86em}.rpdf-n .rpdp-w p{padding-top:.3em;padding-bottom:.32em}.rpdf-n .rpdp-w li{padding-top:.38em;padding-bottom:.4em}.rpdf-n .rpdp-n{font-size:.8em}.rpdf-n .rpdp-pool{font-size:.8em}'
  ]);
  F.register('rpd-patterns', mount);
}());


/* ==================================================================== 6. rpd-tests
   What each test is worth, and what a negative one still leaves. Published sensitivity and specificity with their
   intervals (dossier section 11, figure 9), then a ladder that turns them into this patient's probability.
   Rows: RT-QuIC 91.6 / 100 (274 cases, 77 controls) [@Watson2022] and 90.3 / 98.5 (567 autopsy-verified)
   [@Rhoads2020]; diffusion MRI 92.1 / 97.4 (770 patients, one reader) [@Bizzi2020] and 96 / 93 with readers
   agreeing [@Vitali2011]; 14-3-3 69.7 sensitivity [@Sun2022] with pooled specificity 92 [@Stoeck2012]; EEG
   periodic complexes 64.0 / 91.1 (150 cases, 56 controls) [@Steinhoff2004]; total tau 91.3 / 78.9
   [@AbuRumeileh2019]. Cohorts and cut-offs differ: the rows are not a head-to-head trial.
   The ladder multiplies odds by one likelihood ratio; the case's own engine weighs every finding together. */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C;
  const ROWS = [
    { n: 'RT-QuIC on spinal fluid', s: '274 cases, 77 controls', se: [91.6, 87.7, 94.6], sp: [100, 96.2, 100] },
    { n: 'RT-QuIC on spinal fluid', s: '567 proven at autopsy', se: [90.3], sp: [98.5], k: 'rtq2' },
    { n: 'Diffusion MRI, any one region', s: '770 patients, one reader', se: [92.1, 89.7, 94.1], sp: [97.4, 93.4, 99.3], k: 'mri' },
    { n: 'Diffusion MRI, readers agreeing', s: 'prion against other rapid dementia', se: [96], sp: [93] },
    { n: '14-3-3 in spinal fluid', s: 'sensitivity one series, specificity pooled', se: [69.7], sp: [92] },
    { n: 'EEG periodic complexes', s: '150 cases, 56 controls', se: [64.0, 56.1, 71.2], sp: [91.1, 80.7, 96.1], k: 'eeg' },
    { n: 'Total tau in spinal fluid', s: 'one cohort', se: [91.3], sp: [78.9] }
  ];
  const LADDER = [
    { k: 'mri', n: 'Diffusion MRI', se: 92.1, sp: 97.4 },
    { k: 'rtq2', n: 'RT-QuIC', se: 90.3, sp: 98.5 },
    { k: 'eeg', n: 'EEG', se: 64.0, sp: 91.1 }
  ];
  const CAPS = [
    'What a <b>positive</b> test is worth: specificity, the share of people without the disease it calls negative. ' +
    'A spinal fluid assay at 100% (95% CI 96.2 to 100) [@Watson2022] and a scan at 97.4% (93.4 to 99.3) ' +
    '[@Bizzi2020] both make a positive result hard to argue with.',
    'What a <b>negative</b> test is worth: sensitivity. Here they part company. Periodic complexes on the EEG are ' +
    'present in 64.0% (56.1 to 71.2) [@Steinhoff2004]: a clean EEG removes nothing. Cohorts and cut-offs differ, ' +
    'so read each row on its own, never across the page.',
    'Turn that into this patient. After the history and the examination the case engine put the diagnosis near ' +
    '<b>50-50</b>. <b>Click the ladder</b> where you think a positive scan leaves him, then show the answer.',
    'A positive scan takes 50% to <b>97%</b>. A normal one would have left <b>8%</b>. Now click RT-QuIC, the test of the ' +
    'spinal fluid. If the scan is positive and this test negative, about <b>78%</b> are left (if the two err ' +
    'independently). One negative test does not close a case like his [@Rhoads2020].',
    'So: no test here makes the diagnosis by itself, and the weakest one is the EEG. The criteria always ask for an ' +
    'illness that fits: a neuropsychiatric illness for a positive RT-QuIC, a rapid dementia with two of four ' +
    'clinical signs for a typical scan or EEG [@NPDPSC2018].'
  ];
  const H = 572, SER = 'font-family:Georgia,"Times New Roman",serif;font-weight:700';

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, {
      w: F.W, h: H, head: false, caps: CAPS, aria: 'A chart of sensitivity and specificity with confidence intervals, and a ladder of probability.'
    });
    const svg = ui.svg, Z = el.clientWidth && el.clientWidth < 900 ? 1.16 : 1;
    const X0 = 432, X1 = 960, TOP = 72, RH = 61, BOT = TOP + 7 * RH;
    const x = v => X0 + (v - 50) / 50 * (X1 - X0);
    const T = (s, px, y, z, at, g) => F.txt(s, Object.assign({ x: px, y: y, 'font-size': z * Z, fill: C.ink }, at || {}), g || svg);
    let pre = 50, pick = 'mri', cur = 0, guess = null;

    /* the studies: a forest plot with its numbers in columns */
    const ax = F.mk('g', {}, svg), gSp = F.mk('g', {}, svg), gSe = F.mk('g', {}, svg), nTb = F.mk('g', {}, svg), nSp = F.mk('g', {}, svg), nSe = F.mk('g', {}, svg);
    F.mk('line', { x1: 0, y1: TOP - 8, x2: F.W, y2: TOP - 8, stroke: C.navy, 'stroke-width': 3 }, ax);
    const under = F.mk('line', { x1: 0, y1: BOT - 8, x2: F.W, y2: BOT - 8, stroke: C.navy, 'stroke-width': 3 }, ax);
    const over = ax.firstChild;
    [50, 60, 70, 80, 90, 100].forEach(v => {
      F.mk('line', { x1: x(v), y1: TOP - 8, x2: x(v), y2: BOT - 8, stroke: C.hair, 'stroke-width': 1 }, ax);
      T(v + (v === 50 || v === 100 ? '%' : ''), x(v), BOT + 20, 20, { 'text-anchor': 'middle', fill: C.muted }, ax);
    });
    T('Test and study', 0, TOP - 24, 20, { 'font-weight': 700, fill: C.navy }, ax);
    const hSp = F.mk('g', {}, svg), hSe = F.mk('g', {}, svg);
    T('Specificity', 1012, TOP - 24, 20, { 'font-weight': 700, fill: C.navy }, nSp);
    T('Sensitivity', 1250, TOP - 24, 20, { 'font-weight': 700, fill: C.blue }, nSe);
    F.mk('circle', { cx: X0 + 8, cy: TOP - 31, r: 8, fill: C.navy }, hSp);
    T('specificity', X0 + 24, TOP - 24, 20, { fill: C.navy }, hSp);
    F.mk('circle', { cx: X0 + 168 * Z, cy: TOP - 31, r: 8, fill: C.blue }, hSe);
    T('sensitivity', X0 + 184 * Z, TOP - 24, 20, { fill: C.blue }, hSe);
    const f1 = v => (v === 100 ? '100' : (v % 1 ? v.toFixed(1) : v.toFixed(0)));
    const rows = ROWS.map((r, i) => {
      const y = TOP + i * RH + 23, g = F.mk('g', {}, ax);
      if (i) F.mk('line', { x1: 0, y1: y - 31, x2: X1, y2: y - 31, stroke: C.hair, 'stroke-width': 1.5 }, g);
      if (i) F.mk('line', { x1: X1, y1: y - 31, x2: F.W, y2: y - 31, stroke: C.hair, 'stroke-width': 1.5 }, nTb);
      const dots = [F.mk('g', {}, gSp), F.mk('g', {}, gSe)];
      T(r.n, 0, y - 3, 21, { 'font-weight': 700, fill: C.navy }, g);
      T(r.s, 0, y + 22 * Z, 20, { fill: C.muted }, g);
      [[r.sp, dots[0], C.navy, -12, nSp, 1012], [r.se, dots[1], C.blue, 12, nSe, 1250]].forEach(p => {
        const v = p[0], cy = y + p[3];
        if (v[1] !== undefined) {
          F.mk('line', { x1: x(v[1]), y1: cy, x2: x(v[2]), y2: cy, stroke: p[2], 'stroke-width': 3 }, p[1]);
          [v[1], v[2]].forEach(e => F.mk('line', { x1: x(e), y1: cy - 6, x2: x(e), y2: cy + 6, stroke: p[2], 'stroke-width': 2 }, p[1]));
        }
        F.mk('circle', { cx: x(v[0]), cy: cy, r: 8.5, fill: p[2], stroke: '#F5F2EB', 'stroke-width': 1.5 }, p[1]);
        T(f1(v[0]), p[5], y + 7, 23, { 'font-weight': 700, fill: p[2] }, p[4]);
        if (v[1] !== undefined) T(f1(v[1]) + ' to ' + f1(v[2]), p[5] + 68, y + 7, 20, { fill: C.muted }, p[4]);
      });
      return { g: g, k: r.k, dots: dots };
    });
    const each = F.mk('g', {}, svg);
    T('Each row is its own study:', 0, BOT + 20, 20, { fill: C.muted }, each);
    T('different patients, different cut-offs.', 0, BOT + 20 + 25 * Z, 20, { fill: C.muted }, each);

    /* the ladder */
    const lad = F.mk('g', {}, svg), LX = 1118, LY0 = 84, LY1 = 486, RX = LX + 128;
    const ly = p => LY1 - p / 100 * (LY1 - LY0);
    T('His chance of the disease', 1040, 30, 24, { 'font-weight': 700, fill: C.navy }, lad);
    const hit = F.mk('rect', { x: 1040, y: LY0 - 16, width: F.W - 1040, height: LY1 - LY0 + 32, fill: 'transparent', style: 'cursor:pointer' }, lad);
    F.mk('line', { x1: LX, y1: LY0, x2: LX, y2: LY1, stroke: C.navy, 'stroke-width': 3, 'pointer-events': 'none' }, lad);
    [0, 25, 50, 75, 100].forEach(p => {
      F.mk('line', { x1: LX - 9, y1: ly(p), x2: LX, y2: ly(p), stroke: C.navy, 'stroke-width': 1.5 }, lad);
      T(p + '%', LX - 16, ly(p) + 7, 20, { 'text-anchor': 'end', fill: C.muted, 'pointer-events': 'none' }, lad);
    });
    const gR = F.mk('g', { 'pointer-events': 'none' }, lad), gQ = F.mk('g', { 'pointer-events': 'none' }, lad);
    const leg = (col, big) => ({
      l: F.mk('line', { x1: LX, x2: RX, stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, gR),
      d: F.mk('circle', { cx: RX, r: 10, fill: col }, gR),
      t: F.txt('', { x: RX + 20, 'font-size': 44, fill: col, style: SER }, gR), s: T(big, RX + 20, 0, 20, { fill: C.ink }, gR)
    });
    const pos = leg(C.navy, 'after a positive'), neg = leg(C.crimD, 'after a negative');
    const pd = F.mk('circle', { cx: LX, r: 11, fill: C.slate, stroke: '#F5F2EB', 'stroke-width': 2.5, 'pointer-events': 'none' }, lad);
    const pt = T('', LX + 22, 0, 22, { fill: C.slate, 'font-weight': 700, 'pointer-events': 'none' }, lad);
    const gd = F.mk('circle', { cx: RX, r: 11, fill: '#fff', stroke: C.slate, 'stroke-width': 3.5 }, gQ);
    const gt = T('', RX + 20, 0, 22, { fill: C.slate, 'font-weight': 700 }, gQ);
    const post = (p, lr) => { const od = p / (100 - p) * lr; return 100 * od / (1 + od); };
    hit.addEventListener('click', ev => {
      const p = Math.round(Math.max(0, Math.min(100, (LY1 - F.point(ui, ev)[1]) / (LY1 - LY0) * 100)));
      if (cur === 2) { guess = p; draw(0); } else if (cur > 2) { pre = Math.max(1, Math.min(99, p)); draw(0); }
    });
    let now = { pre: 50, pp: 50, pn: 50 };
    function place(v) {
      now = v;
      const a = ly(v.pre), b = ly(v.pp), c = ly(v.pn);
      pd.setAttribute('cy', a); pt.setAttribute('y', a + 8);
      pos.l.setAttribute('y1', a); pos.l.setAttribute('y2', b); pos.d.setAttribute('cy', b); pos.t.setAttribute('y', b + 16); pos.s.setAttribute('y', b + 42);
      neg.l.setAttribute('y1', a); neg.l.setAttribute('y2', c); neg.d.setAttribute('cy', c);
      const cy = c - b < 112 ? b + 112 : c;
      neg.t.setAttribute('y', cy + 8); neg.s.setAttribute('y', cy - 34);
    }
    function draw(ms) {
      const t = LADDER.filter(q => q.k === pick)[0], pp = post(pre, (t.se / 100) / (1 - t.sp / 100)), pn = post(pre, (1 - t.se / 100) / (t.sp / 100));
      const to = cur >= 3 ? { pre: pre, pp: pp, pn: pn } : { pre: pre, pp: pre, pn: pre }, from = now;
      pt.textContent = cur >= 3 ? pre + '%' : 'before the scan: ' + pre + '%';
      pt.setAttribute('x', cur >= 3 ? LX + 20 : LX + 22);
      const pc = v => v > 99.5 ? '> 99%' : (v < 0.5 ? '< 1%' : v.toFixed(0) + '%'); pos.t.textContent = pc(pp); neg.t.textContent = pc(pn);
      if (ms) F.run(el, ms, k => { const e = F.io(k), m = q => from[q] + (to[q] - from[q]) * e; place({ pre: m('pre'), pp: m('pp'), pn: m('pn') }); }); else place(to);
      btns.forEach(b => b.b.setAttribute('aria-pressed', b.k === pick ? 'true' : 'false'));
      rows.forEach(r => { const on = cur < 2 || r.k === pick ? 1 : 0.36; F.fade(r.g, on); r.dots.forEach(d => F.fade(d, on)); });
      F.fade(gR, cur >= 3);
      F.fade(pt, cur >= 3 && (Math.abs(pre - 50) < 1 || pre >= 95) ? 0 : 1);
      F.fade(gQ, guess === null || cur < 2 ? 0 : (cur === 2 ? 1 : (pick === 'mri' && pre === 50 ? 0.55 : 0)));
      F.fade(gt, cur === 2);
      if (guess !== null) { gd.setAttribute('cy', ly(guess)); gt.setAttribute('y', ly(guess) + 8); gt.textContent = 'the room: ' + guess + '%'; }
    }
    /* which test stands on the ladder: a choice for the room, so it stays on the slide */
    const sel = F.div('rpdt-sel', ui.stage);
    const btns = LADDER.map(t => {
      const b = F.div('', sel, t.n, 'button');
      b.type = 'button'; b.dataset.test = t.k;
      b.addEventListener('click', () => { pick = t.k; if (t.k === 'rtq2') pre = 97; else if (pre === 97) pre = 50; if (cur < 3) el.__api.setStep(3); else draw(600); });
      return { b: b, k: t.k };
    });
    const keep = F.mk('g', {}, svg);
    F.mk('rect', { x: 0, y: BOT + 8, width: 3, height: 62, fill: C.crim }, keep);
    ['No number here is', 'the diagnosis by itself.'].forEach((q, i) => F.txt(q, { x: 18, y: BOT + 31 + i * 33, 'font-size': 28, fill: C.navy, style: SER }, keep));

    function set(n, was) {
      cur = n;
      const lq = n >= 2;
      F.fade(hSe, n >= 1); F.fade(gSe, n >= 1); F.fade(gSp, n === 1 ? 0.45 : 1); F.fade(nTb, !lq);
      F.fade(nSp, lq ? 0 : (n === 1 ? 0.45 : 1)); F.fade(nSe, n === 1);
      F.fade(lad, lq);
      [over, under].forEach(q => q.setAttribute('x2', lq ? X1 : F.W));
      sel.style.opacity = n >= 3 ? 1 : 0; sel.style.pointerEvents = n >= 3 ? '' : 'none';
      F.fade(keep, n >= 4); F.fade(each, n < 4);
      draw(n === 3 && was === 2 ? 800 : 0);
      ui.cap.innerHTML = F.T(CAPS[n]);
    }
    F.api(el, ui, { steps: 4, o: o, set: set, extra: () => F.button(ui.ctl, 'Show the answer', () => el.__api.setStep(3)) });
  }
  F.css(['.rpdt-sel{position:absolute;left:71%;right:-1%;bottom:0;display:flex;gap:.1em;transition:opacity .42s ease}',
    '.rpdt-sel button{flex:0 0 auto;border:0;border-bottom:3px solid transparent;background:none;color:' + F.C.muted + ';font-size:.93em;line-height:1.2;padding:.3em .42em;cursor:pointer}',
    '.rpdt-sel button[aria-pressed=true]{color:' + F.C.navy + ';font-weight:700;border-bottom-color:' + F.C.navy + '}']);
  F.register('rpd-tests', mount);
}());
/* ==================================================================== 7. rpd-fold
   One protein, two shapes. The backbone of the prion protein, drawn as a tube on a canvas and folded in front of the room.
   Normal: PDB 1QLX, human, residues 125 to 228 [@Zahn2000]; the loose tail 95 to 124 has no fixed shape and is ours.
   Flat: PDB 7LNA, one rung of an infectious hamster fibril, residues 95 to 227 [@Kraus2021]. Both CC0, prepared by prp/prep.py.
   Simplified: layers stand 9 angstrom apart (4.9 in the fibril), the way from one shape to the other is interpolated, the
   doubling is a count and not a measurement, the curves of the last step are schematic (his own result is in the chart). */
(function () {
  'use strict';
  const F = window.__RPDFIG, C = F.C, H = 560, N = 133, SUB = 4;
  const D = { "n":[-519,166,-196,-524,133,-175,-522,116,-154,-509,119,-135,-487,140,-121,-460,169,-112,-433,193,-111,-411,200,-116,-398,186,-127,-392,154,-140,-391,112,-153,-389,74,-163,-382,51,-168,-366,50,-166,-344,69,-157,-318,98,-142,-295,125,-123,-279,138,-102,-272,130,-82,-273,103,-65,-277,65,-55,-279,27,-51,-273,2,-55,-256,-3,-64,-229,11,-76,-197,36,-89,-170,54,-95,-155,53,-92,-149,37,-83,-145,17,-70,-138,6,-58,-155,37,-71,-148,70,-53,-111,61,-47,-80,75,-64,-44,63,-68,-17,85,-52,19,92,-63,41,62,-71,70,59,-45,100,37,-36,90,1,-28,104,1,8,127,-25,23,106,-35,53,129,-52,78,110,-83,90,140,-90,113,149,-120,92,169,-108,62,157,-140,45,121,-124,45,134,-90,36,151,-104,6,122,-128,-1,99,-98,-7,129,-80,-24,133,-106,-51,95,-105,-58,95,-66,-53,91,-59,-91,56,-74,-89,47,-55,-56,25,-23,-57,43,10,-66,16,34,-55,-14,33,-29,-51,38,-35,-63,69,-14,-91,95,-13,-90,134,-12,-94,155,20,-132,157,21,-142,154,59,-127,121,71,-89,126,72,-77,105,102,-42,91,106,-41,54,115,-75,41,104,-73,59,70,-40,40,64,-57,8,76,-84,14,49,-58,24,21,-39,-8,29,-70,-30,28,-82,-14,-5,-48,-16,-22,-43,-53,-12,-80,-60,-22,-75,-44,-56,-44,-66,-59,-64,-97,-48,-90,-88,-75,-74,-70,-105,-41,-89,-103,-55,-122,-91,-80,-122,-120,-48,-125,-141,-43,-160,-126,-18,-145,-101,-32,-154,-67,-14,-144,-35,-11,-163,-2,-15,-149,34,22,-142,41,25,-124,7,-6,-103,15,9,-94,49,42,-84,32,22,-62,7,2,-48,37,35,-36,52,48,-21,19,14,-4,12,12,10,48,48,24,46,40,42,13,6,54,27,20,69,59,41,89,35,13,99,11,-9,110,40,19,131,55,25,146,21,-12,155,15,-13,170,51,14,195,40,-11,208,13,-40,207,39,-19,233,57,-15,253,24],"r":[-117,-568,-80,-118,-530,-76,-148,-506,-80,-147,-468,-79,-180,-447,-83,-180,-409,-83,-214,-393,-88,-214,-357,-75,-246,-337,-78,-241,-300,-89,-207,-293,-72,-196,-257,-71,-159,-247,-67,-143,-212,-67,-105,-215,-74,-101,-179,-86,-66,-166,-80,-56,-199,-64,-18,-202,-57,-13,-169,-77,-5,-132,-71,-36,-109,-71,-36,-71,-67,-68,-50,-67,-64,-12,-62,-32,-18,-43,6,-10,-46,32,-38,-46,60,-14,-51,91,-12,-28,125,4,-28,140,-30,-20,129,-66,-18,134,-102,-30,97,-116,-29,69,-90,-27,34,-105,-30,45,-136,-49,33,-172,-47,56,-203,-47,32,-230,-36,29,-268,-42,-7,-276,-30,-22,-311,-35,-59,-320,-34,-83,-348,-43,-121,-345,-47,-130,-381,-55,-120,-417,-47,-83,-424,-42,-63,-457,-40,-25,-463,-38,-7,-495,-29,32,-495,-28,45,-460,-39,76,-442,-27,74,-404,-30,88,-371,-16,119,-388,0,155,-376,3,148,-341,-9,176,-315,-2,163,-279,-4,180,-259,24,173,-221,25,206,-201,26,205,-163,26,231,-135,32,211,-104,38,236,-74,37,220,-42,23,231,-6,29,203,20,32,212,57,40,195,91,37,164,75,21,127,88,23,99,63,21,62,67,31,31,44,29,-1,65,30,-35,47,29,-69,65,34,-53,99,45,-68,134,43,-105,123,41,-134,148,46,-114,180,51,-132,213,51,-114,247,55,-133,280,55,-117,315,59,-140,344,51,-135,382,55,-161,410,57,-151,446,60,-173,478,59,-153,511,61,-162,548,59,-139,570,60,-116,592,62,-93,614,63,-69,635,65,-49,604,73,-21,580,62,-28,543,61,-3,514,55,-11,477,54,18,452,50,10,414,52,30,383,43,17,347,39,-19,358,46,-46,331,45,-23,303,33,-30,266,33,2,244,31,15,208,32,-18,188,34,-7,151,35,28,157,20,61,138,26,96,152,27,132,144,37,142,181,43,127,216,41,135,253,49,112,282,51,121,320,55,92,345,59,105,379,71,104,417,66,130,444,66] };
  const V3 = a => { const o = []; for (let i = 0; i < N; i += 1) o.push([a[3 * i] / 10, a[3 * i + 1] / 10, a[3 * i + 2] / 10]); return o; };
  const NAT = V3(D.n), FLAT = V3(D.r);
  const HELIX = [[49, 59], [78, 99], [105, 132]], thick = i => HELIX.some(h => i >= h[0] && i <= h[1]);
  const NAVY = [15, 43, 76], CRIM = [184, 29, 36], WHITE = [255, 255, 255], SP = 9;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const css = (c, a) => 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a === undefined ? 1 : a) + ')';
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), io = F.io, seg = (t, a, b) => cl((t - a) / (b - a), 0, 1), lerp = (a, b, t) => a + (b - a) * t;
  const spin = (p, th, ti) => {
    const c = Math.cos(th), s = Math.sin(th), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c;
    return [x, p[1] * Math.cos(ti) - z * Math.sin(ti), p[1] * Math.sin(ti) + z * Math.cos(ti)];
  };
  /* view of the fibril: its axis runs to the right, toward the viewer and a little down */
  const TH = 0.86, TI = 0.2, AX = spin([0, 0, SP], TH, TI);
  /* the monomer on its way: k = 0 normal, k = 1 a rung; it is laid down from the far end of the chain to the tail */
  const chain = (k, at, yaw, roll, dock) => NAT.map((p, i) => {
    const e = io(cl(k * 1.75 - 0.75 * (1 - i / (N - 1)), 0, 1)), a = spin(p, yaw, roll), r = FLAT[i];
    return [lerp(a[0] + at[0], r[0], e), lerp(a[1] + at[1], r[1], e), lerp(a[2] + at[2], r[2] + dock * SP, e), e];
  });
  /* tube through 3D points already turned to the viewer: [x, y, depth, e]; px = pixels per angstrom */
  function tube(g, P, px, ox, oy, S, fog, paper, wide) {
    const Q = [];
    for (let i = 0; i < P.length - 1; i += 1) {
      const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      for (let j = 0; j < SUB; j += 1) {
        const t = j / SUB, t2 = t * t, t3 = t2 * t, q = [0, 0, 0, 0, 0];
        for (let m = 0; m < 3; m += 1) q[m] = 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3);
        q[3] = lerp(b[3], c[3], t); q[4] = lerp(lerp(thick(i) ? 1.28 : (i < 30 ? 0.62 : 0.86), 1, b[3]), lerp(thick(i + 1) ? 1.28 : (i < 29 ? 0.62 : 0.86), 1, c[3]), t);
        Q.push(q);
      }
    }
    Q.push(P[P.length - 1].concat([1]));
    const R = [], L = 3, n = Q.length;
    for (let i = 0; i < n - 1; i += L) { const z = Math.min(n - 1, i + L); R.push([i, z, (Q[i][2] + Q[z][2]) / 2]); }
    R.sort((a, b) => a[2] - b[2]);
    const X = q => (ox + q[0] * px) * S, Y = q => (oy - q[1] * px) * S;
    const line = (a, b, w, col, dx, dy) => { g.beginPath(); for (let i = a; i <= b; i += 1) { const x = X(Q[i]) + dx, y = Y(Q[i]) + dy; if (i === a) g.moveTo(x, y); else g.lineTo(x, y); } g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
    g.lineJoin = 'round';
    R.forEach(r => {
      const m = Q[Math.round((r[0] + r[1]) / 2)], w = (wide || 3.3) * px * m[4] * S, f = fog ? cl(0.5 - m[2] / fog, 0, 1) * 0.34 : 0;
      const base = mix(mix(NAVY, CRIM, m[3]), paper, f), dark = mix(base, [10, 14, 22], 0.38 * (1 - f)), a = Math.max(0, r[0] - 1), b = Math.min(n - 1, r[1] + 1);
      g.globalCompositeOperation = 'destination-out'; g.lineCap = 'butt'; line(r[0], r[1], w + Math.max(2.2, 1.1 * px) * S, '#000', 0, 0);
      g.globalCompositeOperation = 'source-over'; g.lineCap = 'round';
      line(a, b, w, css(dark), 0, 0); line(a, b, w * 0.74, css(base), -w * 0.05, -w * 0.06); line(a, b, w * 0.2, css(mix(base, WHITE, 0.5), 0.85), -w * 0.16, -w * 0.2);
    });
  }

  const CAPS = [
    'All of us carry the <b>normal shape</b>: three coils and a loose tail [@Zahn2000]. In the <b>misfolded shape</b> the same chain lies ' +
    'flat and sticks to its like [@Kraus2021]. Why the first one flips in the sporadic form, nobody knows.',
    'The end of the stack is a mold. A normal protein that meets it is laid flat, becomes the next layer, and is now the mold itself ' +
    '[@Kraus2021]. No virus, and in the sporadic form no changed gene: what is copied is a shape.',
    'Stacks break, and every piece has ends that go on growing. If each piece breaks again, the number doubles: ' +
    '<b>1, 2, 4, 8, 16, 32</b>. That is how a single one can become too many to clear.',
    '<b>RT-QuIC borrows the trick.</b> Into the well go a drop of his spinal fluid, normal protein made in the laboratory and a dye that ' +
    'lights up in stacks. Shaking breaks them. A seed makes the signal climb; without one it stays flat [@Chatzikonstantinou2021].'
  ];

  function mount(el) {
    const o = F.opts(el), ui = F.scaffold(el, { w: F.W, h: H, head: false, caps: CAPS, aria: 'The backbone of one protein in two shapes, how a flat one flattens the next, how stacks break and double, and the test that uses the same reaction.' });
    const svg = ui.svg, Z = el.clientWidth && el.clientWidth < 900 ? 1.25 : 1, cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%'; ui.stage.insertBefore(cv, svg);
    let S = 1, spr = {}, paper = [246, 243, 236], scene = () => {}, last = 0;
    const T = (s, x, y, z, at, p) => F.txt(s, Object.assign({ x: x, y: y, 'font-size': z * Z, fill: C.ink }, at || {}), p);
    const size = () => {
      const r = ui.stage.getBoundingClientRect(), w = Math.round(r.width * Math.min(2.5, window.devicePixelRatio || 1));
      if (!w) return false;
      if (cv.width !== w) {
        cv.width = w; cv.height = Math.round(w * H / F.W); S = w / F.W; spr = {};
        let b = el; while (b && b.nodeType === 1) { const m = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(getComputedStyle(b).backgroundColor); if (m && m[4] !== '0') { paper = [+m[1], +m[2], +m[3]]; break; } b = b.parentElement; }
      }
      return true;
    };
    /* one finished rung as a picture: colour e (0 navy, 1 crimson), its outline first so that the layer behind is cut */
    const rung = (px, e) => {
      const key = px.toFixed(3) + '/' + e; if (spr[key]) return spr[key];
      const w = Math.ceil(96 * px * S), h = Math.ceil(150 * px * S), mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, a = mk(), m = mk();
      const P = FLAT.map(p => spin(p, TH, TI).concat([e]));
      tube(a.getContext('2d'), P, px, 48 * px, 75 * px, S, 0, paper);
      const k = m.getContext('2d'); k.lineCap = 'round'; k.lineJoin = 'round'; k.lineWidth = (3.3 + 1.5) * px * S; k.beginPath();
      P.forEach((p, i) => { const x = (48 + p[0]) * px * S, y = (75 - p[1]) * px * S; if (i) k.lineTo(x, y); else k.moveTo(x, y); }); k.stroke();
      return (spr[key] = { a: a, m: m, w: w, h: h });
    };
    const put = (x, y, px, e, alpha) => {
      const s = rung(px, e), X = x * S - s.w / 2, Y = y * S - s.h / 2;
      g.globalAlpha = alpha; g.globalCompositeOperation = 'destination-out'; g.drawImage(s.m, X, Y); g.globalCompositeOperation = 'source-over'; g.drawImage(s.a, X, Y); g.globalAlpha = 1;
    };
    /* a stack: x, y = centre of its first (far) layer; grown = how many layers, the fraction fades in from navy */
    const stack = (x, y, px, grown) => {
      const n = Math.ceil(grown - 1e-6);
      for (let j = 0; j < n; j += 1) {
        const f = cl(grown - j, 0, 1), X = x + AX[0] * px * j, Y = y - AX[1] * px * j;
        if (f < 1){ put(X + (1 - f) * 10 * px, Y, px, 0, cl(f * 2, 0, 1) * (1 - f)); put(X + (1 - f) * 10 * px, Y, px, 1, f); } else put(X, Y, px, 1, 1);
      }
    };
    const clear = () => g.clearRect(0, 0, cv.width, cv.height);
    const at3 = (P, px, x, y, fog) => tube(g, P, px, x, y, S, fog, paper);

    /* ---- labels of the four states */
    const G = [0, 1, 2, 3].map(() => F.mk('g', {}, svg)), bold = { 'font-weight': 700, fill: C.navy }, mut = { fill: C.muted };
    T('Normal', 392, 474, 28, Object.assign({ 'text-anchor': 'middle' }, bold), G[0]); T('coiled up, soft, taken apart when it is old', 392, 474 + 32 * Z, 22, { 'text-anchor': 'middle', fill: C.muted }, G[0]);
    T('Misfolded', 1086, 474, 28, { 'text-anchor': 'middle', 'font-weight': 700, fill: C.crimD }, G[0]); T('flat, sticky, hard to break down', 1086, 474 + 32 * Z, 22, { 'text-anchor': 'middle', fill: C.muted }, G[0]);
    F.mk('path', { d: 'M664 236H796M782 226l16 10-16 10', fill: 'none', stroke: C.g3, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G[0]);
    T('the same chain', 730, 208, 22, Object.assign({ 'text-anchor': 'middle' }, bold), G[0]); T('of amino acids', 730, 272, 22, { 'text-anchor': 'middle', fill: C.muted }, G[0]);

    T('A stack of flat ones', 60, 226, 24, { 'font-weight': 700, fill: C.crimD }, G[1]); T('each layer is one protein', 60, 226 + 30 * Z, 21, mut, G[1]);
    const lab1 = F.mk('g', {}, G[1]); T('A normal one drifts in', 1080, 60, 24, bold, lab1); T('and is laid flat on the end', 1080, 60 + 30 * Z, 21, mut, lab1);
    const cnt = T('', 1080, 446, 24, bold, G[1]), cn2 = T('', 1080, 446 + 30 * Z, 21, mut, G[1]);

    const bx = 1064, by = 452, bw = 40, bg = 20, bars = [];
    T('Number of stacks', bx, 60, 24, bold, G[2]); T('after each round of breaks', bx, 60 + 28 * Z, 21, mut, G[2]);
    [1, 2, 4, 8, 16, 32].forEach((v, i) => { const x = bx + i * (bw + bg), h = v / 32 * 300, q = F.mk('g', {}, G[2]); F.mk('rect', { x: x, y: by - h, width: bw, height: h, fill: i === 5 ? C.crim : C.navy }, q); T(String(v), x + bw / 2, by - h - 10, 22, { 'text-anchor': 'middle', 'font-weight': 700, fill: i === 5 ? C.crimD : C.navy }, q); bars.push(q); });
    F.mk('path', { d: 'M' + (bx - 8) + ' ' + by + 'h' + (6 * (bw + bg) - 4), stroke: C.navy, 'stroke-width': 2.5 }, G[2]); T('schematic', bx, by + 30, 20, mut, G[2]);

    /* the well and the signal */
    const WX = 258, WY = 266, WR = 226, cx0 = 946, cx1 = 1410, cy0 = 88, cy1 = 420, HX = h => cx0 + h / 60 * (cx1 - cx0), SY = v => cy1 - v * (cy1 - cy0);
    const glow = F.mk('circle', { cx: WX, cy: WY, r: WR, fill: C.crim, opacity: 0 }, svg); svg.insertBefore(glow, svg.firstChild);
    F.mk('circle', { cx: WX, cy: WY, r: WR, fill: 'none', stroke: C.slate, 'stroke-width': 3 }, G[3]);
    T('One well of the plate', 530, 60, 24, bold, G[3]);
    [['his fluid brings the seed', C.crimD], ['normal protein, made in a lab', C.navy], ['shaking breaks the stacks', C.ink]].forEach((q, i) => { const y = 104 + i * 36 * Z; F.mk('circle', { cx: 536, cy: y - 7, r: 5.5, fill: q[1] }, G[3]); T(q[0], 554, y, 21, {}, G[3]); });
    T('Signal of the dye', cx0, 60, 22, bold, G[3]); F.mk('path', { d: 'M' + cx0 + ' ' + cy0 + 'V' + cy1 + 'H' + cx1, fill: 'none', stroke: C.navy, 'stroke-width': 2.5 }, G[3]);
    [0, 20, 40, 60].forEach(h => { F.mk('path', { d: 'M' + HX(h) + ' ' + cy1 + 'v8', stroke: C.navy, 'stroke-width': 1.5 }, G[3]); T(String(h), HX(h), cy1 + 32, 20, { 'text-anchor': 'middle', fill: C.muted }, G[3]); });
    T('hours of shaking, schematic', cx1, cy1 + 62, 20, { 'text-anchor': 'end', fill: C.muted }, G[3]);
    const curve = (lag, top, end) => { let d = ''; for (let h = 0; h <= (end === undefined ? 60 : end); h += 0.5) d += (h ? 'L' : 'M') + HX(h).toFixed(1) + ' ' + SY(0.03 + top / (1 + Math.exp(-(h - lag) / 1.9))).toFixed(1); return d; };
    const RUN = [[900, 0], [13, 0.86], [15, 0.82], [16.5, 0.88], [18.5, 0.8]], cu = RUN.map((q, i) => F.mk('path', { fill: 'none', stroke: i ? C.crim : C.g3, 'stroke-width': 3.5 }, G[3]));
    const l1 = T('with a seed, four wells', HX(27), SY(0.94), 21, { 'font-weight': 700, fill: C.crimD }, G[3]), l2 = T('without a seed', HX(27), SY(0.075), 21, mut, G[3]);

    /* ---- scenes: each draws itself for a time t in ms; the last frame is the picture that stays */
    const NX = 392, FX = 1086, MY = 226, P0 = 4;
    function shapes(t) {
      const a = io(seg(t, 0, 4200)), b = io(seg(t, 0, 3400));
      clear(); at3(NAT.map(p => spin(p, lerp(-5.4, 0.35, a), 0.12).concat([0])), 5.6, NX + 34, MY + 6, 70);
      at3(FLAT.map(p => spin(p, lerp(1.5, 0.42, b), 0.16).concat([1])), 3.5, FX, MY, 60);
    }
    const X1 = 452, Y1 = 254, SEQ = [[0, 3400], [3500, 5700], [5800, 7600], [7700, 9200]];
    function convert(t) {
      clear(); let done = 5; SEQ.forEach(q => { if (t >= q[1]) done += 1; }); stack(X1, Y1, P0, done);
      SEQ.forEach(q => {
        if (t <= q[0] || t >= q[1]) return;
        const k = seg(t, q[0], q[1]), a = io(seg(k, 0, 0.42)), z = seg(k, 0.36, 1), dock = done, far = 118;
        const c = chain(z, [lerp(26, 0, a), lerp(34, 4, a), dock * SP + lerp(far, 26, a)], lerp(2.4, 0.2, a), 0.1, dock).map(p => spin(p, TH, TI).concat([p[3]]));
        g.globalAlpha = seg(k, 0, 0.08); at3(c, P0, X1, Y1, 0); g.globalAlpha = 1;
      });
      if (t > SEQ[3][1]) {                                                   /* the next one is already on its way */
        const a = io(seg(t, SEQ[3][1], SEQ[3][1] + 1500)); g.globalAlpha = seg(a, 0, 0.2);
        at3(chain(0, [lerp(26, 10, a), lerp(34, 12, a), done * SP + lerp(118, 72, a)], lerp(2.4, 1.5, a), 0.1, done).map(p => spin(p, TH, TI).concat([0])), P0, X1, Y1, 0); g.globalAlpha = 1;
      }
      cnt.textContent = done + ' layers'; cn2.textContent = 'the newest one is the next mold';
    }
    const AW = 980, AH = 540, cell = (g1, i) => {                /* where stack i of generation g1 stands, and how large */
      let x = 0, y = 0, w = AW, h = AH; for (let b = g1 - 1, k = 0; b >= 0; b -= 1, k += 1) { const r = i >> b & 1; if (k % 2) { h /= 2; y += r * h; } else { w /= 2; x += r * w; } }
      return { x: x + w / 2, y: y + h / 2, px: 3.55 * Math.min(w / 460, h / 520, 1) };
    };
    const GEN = 1500, LEN = i => 7 + (i * 7 + (i >> 2) * 3) % 5;
    function double(t) {
      clear(); const g1 = Math.min(5, Math.floor(t / GEN)), u = g1 >= 5 ? 1 : (t - g1 * GEN) / GEN, n = 1 << g1, full = 10;
      const spread = io(seg(u, 0.05, 0.55)), grow = seg(u, 0.5, 1);
      const base = (c, k) => [c.x - AX[0] * c.px * (k - 1) / 2, c.y + AX[1] * c.px * (k - 1) / 2];
      if (g1 >= 5) { for (let i = 0; i < 32; i += 1) { const c = cell(5, i), b = base(c, full); stack(b[0], b[1], c.px, LEN(i)); } }
      else for (let i = 0; i < n; i += 1) {
        const c = cell(g1, i), b = base(c, full);
        for (let h = 0; h < 2; h += 1) {
          const d = cell(g1 + 1, 2 * i + h), e = base(d, full), px = lerp(c.px, d.px, spread), sx = b[0] + (h ? AX[0] * c.px * 5 : 0), sy = b[1] - (h ? AX[1] * c.px * 5 : 0);
          stack(lerp(sx, e[0], spread), lerp(sy, e[1], spread), Math.round(px * 40) / 40, 5 + ((g1 === 4 ? LEN(2 * i + h) : full) - 5) * grow);
        }
      }
      bars.forEach((q, i) => { q.style.opacity = i <= g1 + (u > 0.55 && g1 < 5 ? 1 : 0) ? 1 : 0; });
    }
    /* the well: stacks and loose proteins on fixed places; the loose ones are used up as the stacks multiply */
    const PL = []; { let r = 7; const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; }; for (let tries = 0; PL.length < 34 && tries < 4000; tries += 1) { const a = rnd() * 6.283, q = Math.sqrt(rnd()) * (WR - 40), p = [WX + Math.cos(a) * q, WY + Math.sin(a) * q, rnd() * 6]; if (PL.every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > 56)) PL.push(p); } PL.sort((a, b) => Math.hypot(a[0] - WX + 60, a[1] - WY + 40) - Math.hypot(b[0] - WX + 60, b[1] - WY + 40)); }
    let coils = {};
    const coil = (i, x, y) => { const k = S + '/' + i; if (!coils[k]) { const c = document.createElement('canvas'), m = 64; c.width = c.height = Math.ceil(m * S); tube(c.getContext('2d'), NAT.slice(28).map(p => spin(p, PL[i][2], PL[i][2] * 0.7).concat([0])).concat([]), 1.12, m / 2, m / 2, S, 0, paper, 3.9); coils[k] = c; } g.drawImage(coils[k], (x - 32) * S, (y - 32) * S); };
    function well(t) {
      clear(); const k = seg(t, 900, 6200), h = 60 * k, n = Math.round(1 + (PL.length - 1) * (1 / (1 + Math.exp(-(h - 14) / 2.4)) - 0.003)), sh = k > 0 && k < 1 ? Math.sin(t / 34) * 3.2 : 0;
      PL.forEach((p, i) => { if (i >= n) coil(i, p[0] + sh, p[1]); });
      PL.forEach((p, i) => { if (i < n) stack(p[0] + sh - 11, p[1], 0.36, 5); });
      glow.setAttribute('opacity', (0.02 + 0.2 * seg(n, 1, PL.length)).toFixed(3));
      cu.forEach((p, i) => p.setAttribute('d', curve(RUN[i][0], RUN[i][1], h)));
      l1.style.opacity = seg(k, 0.4, 0.5); l2.style.opacity = seg(k, 0.4, 0.5);
    }
    const SC = [[shapes, 4300], [convert, 10800], [double, 5 * GEN + 60], [well, 6300]];
    let cur = 0;
    const paint = () => { if (size()) { coils = Object.keys(coils).length && !(S + '/0' in coils) ? {} : coils; SC[cur][0](last); } };
    function set(n, was) {
      cur = n; G.forEach((q, i) => F.fade(q, i === n)); if (n !== 3) glow.setAttribute('opacity', 0);
      if (!size()) { F.after(el, 80, () => { size(); paint(); }); }
      const d = SC[n][1]; F.run(el, was === n ? 0 : d, k => { last = k * d; paint(); });
      ui.cap.innerHTML = F.T(CAPS[n]);
    }
    const ro = window.ResizeObserver ? new ResizeObserver(() => requestAnimationFrame(() => { if (el.isConnected && cv.width) { const w = cv.width; size(); if (cv.width !== w) paint(); } })) : null; if (ro) ro.observe(ui.stage);
    F.api(el, ui, { steps: 3, o: o, set: set, destroy: () => { if (ro) ro.disconnect(); spr = {}; coils = {}; } });
  }
  F.register('rpd-fold', mount);
}());
