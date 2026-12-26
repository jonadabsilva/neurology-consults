/* Figures of the case nmdar, part b. Needs widgets.js (core). Built from work/nmdar/fig/src by build.sh: edit the sources. */
/* ==================================================================== 8. nmdar-recovery : the way back runs the other way round
   Six abilities, the day each was lost and the day it came back (fact sheet sections 4 and 10, flowsheet fs-rec). Two scales: days on the way in, weeks on the way out. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  /* x of a day: Day -15 to 3 on the left, Day 9 to 245 on the right */
  const A0 = 262, A1 = 520, B0 = 566, B1 = 1420, XL = d => A0 + (d + 15) / 18 * (A1 - A0), XR = d => B0 + (d - 9) / 236 * (B1 - B0), Y = i => 60 + i * 73, BH = 44;
  /* from = first day lost, soft = day it begins to return, to = day it is back */
  const ROWS = [
    { n: 'Thought and memory', from: -10, a: 'no sleep, “poison”', soft: 91, to: 245, back: 'Month 8: one course, and everything written down', step: 4, inside: true },
    { n: 'Speech', from: -6, a: 'stops, echoes', soft: 47, to: 91, back: 'Day 47: “Mama.” Fluent by month 3', step: 3 },
    { n: 'Mouth and hands', from: -7, a: 'chews', soft: 24, to: 47, back: 'Fading from Day 24, gone by Day 47', step: 2 },
    { n: 'Doing what you ask', from: -2, a: 'silent', soft: 33, to: 35, back: 'Day 35: squeezes Isaiah’s hand', step: 2 },
    { n: 'Breathing', from: -1, a: 'pauses', soft: 28, to: 33, back: 'Day 33: off the ventilator', step: 1 },
    { n: 'Pulse and pressure', from: -2, a: 'swings', soft: 20, to: 24, back: 'Day 24: steady', step: 1 }];
  N.define('nmdar-recovery', {
    wide: [1456, 556], steps: 5, aria: 'Six abilities as horizontal bars: when each was lost in two weeks and when each came back over eight months.',
    caps: ['Two weeks took six things from her, one after the other. On Day 35 some of them were back. **Which one comes back last?** Click a line.', '**First back: pulse, pressure and breathing,** in weeks 4 and 5. They had been the last to go.', 'Then the movements fade, and in **week 5** she does what she is asked for the first time.', '**Speech** in week 7: one word, then short sentences.', '**Last back: thought and memory.** They had been the first to go. In month 7 about 95 of 100 people of her age still remembered a word list better than she did (1.6 standard deviations below average).', 'More than three in four people recover well, roughly in the reverse order of the symptoms [@Dalmau2011]. Improvement goes on for a year and a half [@Titulaer2013a]. **Tell the family the order as well as the odds.**'].map(b),
    time: { r1: [100, 1100], r2: [100, 1100], r3: [100, 1100], r4: [100, 1500], tx: [0, 800] },
    state: n => ({ r1: +(n >= 1), r2: +(n >= 2), r3: +(n >= 3), r4: +(n >= 4), tx: +(n >= 5) }),
    build(f) {
      const g = f.root, q = f.q = { rows: [] }; f.user.pick = null; const yb = Y(5) + BH + 16;
      T(g, A0, 22, 'the way in, days', { c: C.muted }); T(g, B1, 22, 'the way back, weeks and months', { c: C.muted, a: 'end' }); N.line(g, A0, 34, A1, 34, { stroke: C.g3, 'stroke-width': 2 }); N.line(g, B0, 34, B1, 34, { stroke: C.navy, 'stroke-width': 3 });
      ROWS.forEach((r, i) => {
        const y = Y(i), z = { r, g: N.g(g) }; N.line(z.g, 0, y - 14, 1456, y - 14, { stroke: C.hair }); z.nm = T(z.g, 0, y + 29, r.n, { s: 23, b: 1, c: C.navy }); z.mk = S('rect', { x: -14, y: y - 2, width: 5, height: BH + 4, fill: C.navy }, z.g);
        const pale = mix(C.crimson, C.cream, .74), xl = XL(r.from); S('rect', { x: r1(xl), y, width: r1(A1 - xl), height: BH, fill: pale }, z.g); S('rect', { x: r1(xl), y, width: 5, height: BH, fill: C.crimson }, z.g); S('path', { d: 'M' + A1 + ' ' + y + 'l8 11l-8 11l8 11l-8 11Z', fill: pale }, z.g);
        const ew = K.textW(r.a, 20, false), inl = A1 - xl - 18 > ew; T(z.g, inl ? xl + 14 : xl - 10, y + 29, r.a, { a: inl ? null : 'end' });
        z.c = N.clipBox(f, B0 - 10, y - 6, 0, BH + 12); const w = N.g(z.g, { 'clip-path': z.c.url }), grad = N.grad(f, [[0, pale, 1], [1, pale, 0]], { x1: 0, y1: 0, x2: 1, y2: 0 }), xs = XR(r.soft), xe = XR(r.to); S('path', { d: 'M' + B0 + ' ' + y + 'l-8 11l8 11l-8 11l8 11Z', fill: pale }, w); S('rect', { x: B0, y, width: r1(xs - B0 + .6), height: BH, fill: pale }, w); S('rect', { x: r1(xs), y, width: r1(Math.max(3, xe - xs)), height: BH, fill: grad }, w);
        z.l = N.g(z.g); if (r.inside) { T(z.l, XR(100), y + 29, r.back, { s: 21, b: 1, c: C.navy }); } else { S('circle', { cx: r1(xe) + 0, cy: y + BH / 2, r: 8, fill: C.blue, stroke: C.cream, 'stroke-width': 2 }, z.l); T(z.l, xe + 20, y + 29, r.back, { s: 21, b: 1, c: C.navy }); } z.xe = xe;
        S('rect', { x: 0, y: y - 14, width: 1456, height: 73, fill: '#fff', 'fill-opacity': 0 }, z.g); f.tap(z.g, () => { f.user.pick = f.user.pick === i ? null : i; f.refresh('quick'); }); q.rows.push(z);
      });
      N.line(g, 0, Y(5) + 59, 1456, Y(5) + 59, { stroke: C.hair });
      /* the clocks */
      [[-15, 'Day −15'], [-6, 'Day −6'], [0, 'Day 0']].forEach(a => { N.line(g, XL(a[0]), yb, XL(a[0]), yb + 7, { stroke: C.g3 }); T(g, XL(a[0]), yb + 28, a[1], { a: 'middle', c: C.muted }); });
      [[28, 'week 4'], [91, 'week 13: home'], [168, 'month 6'], [240, 'month 8']].forEach(a => { N.line(g, XR(a[0]), yb, XR(a[0]), yb + 7, { stroke: C.g3 }); T(g, XR(a[0]), yb + 28, a[1], { a: 'middle', c: C.muted }); });
      q.tx = N.g(g); T(q.tx, B1, Y(3) + 30, 'treated from Day 1', { a: 'end', c: C.blue, b: 1 }); T(q.tx, B1, Y(4) + 30, 'operated on Day 6', { a: 'end', c: C.blue, b: 1 }); T(q.tx, B1, Y(5) + 30, 'rituximab Days 14 to 35', { a: 'end', c: C.blue, b: 1 });
    },
    draw(f, P) {
      const q = f.q; q.rows.forEach((z, i) => { const v = P['r' + z.r.step]; z.c.r.setAttribute('width', r1(v > .002 ? 10 + (z.xe - B0 + 6) * v : 0)); N.op(z.l, ramp(v, .72, 1)); N.op(z.mk, f.user.pick === i ? 1 : 0); }); N.op(q.tx, P.tx);
    },
    caption(f, n) { const p = f.user.pick; if (n === 0 && p != null) return b('Your vote: **' + ROWS[p].n.toLowerCase() + '**. Now week by week.'); if (n === 4 && p != null) return (p === 0 ? 'You were right. ' : 'You said ' + ROWS[p].n.toLowerCase() + '. ') + f.def.caps[4]; return f.def.caps[n]; }
  });
})();
/* ==================================================================== 9. nmdar-kinds : an antibody that does the harm, and one that only marks it
   Two nerve cells. Left: the target sits on the surface. Right: the target sits in the nucleus (Graus 2021: high-risk antibodies). */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, lerp = K.lerp, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), W = 690, DX = 766;
  const SOMA = 'M-196 34C-204 -30 -150 -78 -78 -92C-20 -104 52 -102 104 -86C168 -68 206 -22 196 38C188 92 128 118 62 124C22 128 14 150 16 196H-16C-14 150 -24 130 -66 124C-134 116 -190 92 -196 34Z';
  const HALF = 'M2.2 2C2.4 -5 5 -9 4.4 -15C3.6 -21 5.4 -25 8 -29C5.4 -33 4.4 -40 7 -47C10.6 -56 21.6 -55 22.6 -45C23.4 -37 19.4 -32 17.6 -29C20.6 -25 21.4 -17 18 -11C15.4 -7 12.8 -4 12.4 1C12 8 12 14 13.2 20C14 26 8 29 5 26C2.4 22 2.6 12 2.2 2Z';
  /* places on the upper membrane: x, y, direction outward in degrees */
  const SPOT = [[-150, -58, -28], [-104, -84, -16], [-40, -97, -4], [8, -100, 1], [70, -94, 9], [122, -78, 22]];
  N.define('nmdar-kinds', {
    wide: [1456, 566], steps: 4, aria: 'Two nerve cells side by side. In the left one the target of the antibody lies on the surface, in the right one inside the nucleus.',
    caps: ['Two patients, two antibodies in the spinal fluid, two inflamed brains. The targets lie in different places. **In whom does it help to take the antibody away?** Click a cell.', 'An antibody is large. It reaches what lies **on the surface**. It does not reach the inside of a living cell.', 'On the left the antibody itself switches the cell off, and the cell stays alive. On the right **T cells** kill it. The antibody only shows that they are there.', '**Take the antibody away.** On the left the function returns, even after months. On the right the cell is gone; what helps there is to be early, and to find the cancer.', 'So a name in the report is a direction: **surface, treat the antibody and expect recovery; inside, search for the cancer today** [@Graus2021].'].map(b),
    time: { ab: [100, 1200], harm: [100, 1200], cure: [100, 1300], nm: [0, 700] },
    state: n => ({ ab: +(n >= 1), harm: +(n >= 2), cure: +(n >= 3), nm: +(n >= 4) }),
    build(f) {
      const g = f.root, q = f.q = { c: [] }; f.user.pick = null;
      [0, 1].forEach(i => {
        const z = { g: N.g(g, { transform: 'translate(' + i * DX + ' 0)' }) }, a = N.g(z.g, { transform: 'translate(' + W / 2 + ' 276) scale(1.1)' }); z.bar = S('rect', { x: 0, y: 0, width: W, height: 4, fill: C.navy }, z.g); N.line(z.g, 0, 2, W, 2, { stroke: C.hair }); T(z.g, 0, 38, i ? 'Target inside the cell' : 'Target on the surface', { s: 25, b: 1, c: C.navy });
        z.body = N.g(a); S('path', { d: SOMA, fill: mix(C.g1, C.white, .45) }, z.body); N.shade(f, SOMA, z.body, C.slate, 26, .2); z.mem = K.membrane(z.body, SOMA, 8, C.slate, mix(C.g1, C.white, .35)); const nx = i ? 10 : 24; S('circle', { cx: nx, cy: 20, r: 56, fill: mix(C.g2, C.white, .4), stroke: C.slate, 'stroke-width': 2.4 }, z.body); if (!i) S('circle', { cx: nx + 14, cy: 28, r: 13, fill: mix(C.slate, C.white, .3) }, z.body);
        z.rec = []; z.ab = [];
        if (!i) SPOT.forEach((s, j) => { const h = N.g(a), e = N.g(h), col = mix(C.navy, C.white, .3), at = { d: HALF, fill: col, stroke: mix(col, C.ink, .42), 'stroke-width': 1.7 }; S('path', at, e); S('path', Object.assign({ transform: 'scale(-1 1)' }, at), e); const y = N.g(h); N.antibody(y, 16, -1, C.crimson, .9); z.rec.push({ h, s, y, j, t: [[-128, 24], [-94, 62], [-56, 6], [-58, 78], [118, 70], [140, 18]][j] }); });
        else { const R = K.rng(8); z.tg = N.g(a); for (let j = 0; j < 15; j++) { const r = Math.sqrt(R()) * 42, t = R() * 6.28; S('rect', { x: -6, y: -6, width: 12, height: 12, fill: mix(C.navy, C.white, .3), stroke: mix(C.navy, C.ink, .3), 'stroke-width': 1.6, transform: 'translate(' + r1(nx + Math.cos(t) * r) + ' ' + r1(20 + Math.sin(t) * r) + ') rotate(' + r1(R() * 90) + ')' }, z.tg); }
          SPOT.forEach(s => { const y = N.g(a); N.antibody(y, 16, -1, C.crimson, .9); z.ab.push({ y, s }); });
          z.t = [[-196, -46, 1], [196, -52, -1], [-168, 118, 1], [176, 106, -1]].map(p => { const e = N.g(a); S('circle', { r: 30, fill: mix(C.lav, C.white, .5), stroke: mix(C.lav, C.navy, .5), 'stroke-width': 2.4 }, e); S('circle', { r: 19, fill: mix(C.navy, C.white, .2) }, e); [-9, 0, 9].forEach(d => N.path(e, 'M' + p[2] * 29 + ' ' + d + 'h' + p[2] * 13, { stroke: mix(C.lav, C.navy, .5), 'stroke-width': 4 })); return { e, p }; });
          z.dead = N.g(a); N.path(z.dead, SOMA, { stroke: C.crimson, 'stroke-width': 9, 'stroke-dasharray': '26 30', 'stroke-linecap': 'butt' }); N.path(z.dead, 'M-60 60l26 18l-14 18M80 -40l22 14l-10 20M-120 -10l22 10l-6 22', { stroke: C.crimsonD, 'stroke-width': 3 }); }
        z.say = [0, 1, 2, 3].map(k => N.para(z.g, 0, 530, W, i ? ['', 'It cannot get in.', 'T cells (violet) destroy the cell.', 'The antibody is gone. The damage stays.'][k] : ['', 'It binds.', 'The receptors are pulled in. The cell is silent, and alive.', 'The receptors return.'][k], { s: 24, b: 1, c: C.navy })); z.nm = N.para(z.g, 0, 522, W, i ? '**Hu, Yo, Ma2 and others.** More than 70% have a cancer, often in the lung. The antibody is a marker.' : '**NMDA receptor, LGI1, CASPR2, GABA-B, AMPA receptor.** A tumor in some, a treatable cause in all.', { s: 22, lh: 29, bc: C.navy });
        S('rect', { x: 0, y: 0, width: W, height: 560, fill: '#fff', 'fill-opacity': 0 }, z.g); f.tap(z.g, () => { f.user.pick = f.user.pick === i ? null : i; f.refresh('quick'); }); q.c.push(z);
      });
    },
    draw(f, P) {
      const q = f.q, [L, D] = q.c, out = (s, d) => { const t = (s[2] - 90) * Math.PI / 180; return [s[0] + Math.cos(t) * d, s[1] + Math.sin(t) * d]; };
      L.rec.forEach(z => { const lost = z.j % 6 === 3 ? 0 : clamp(P.harm * 1.5 - z.j * .09, 0, 1) * (1 - clamp(P.cure * 1.4 - z.j * .07, 0, 1)), e = K.ease.io(lost); z.h.setAttribute('transform', 'translate(' + r1(lerp(z.s[0], z.t[0], e)) + ' ' + r1(lerp(z.s[1], z.t[1], e)) + ') rotate(' + r1(z.s[2] * (1 - e)) + ') scale(' + r1((1 - .3 * e) * 100) / 100 + ')'); const k = clamp(P.ab * 1.5 - z.j * .09, 0, 1); z.y.setAttribute('transform', 'translate(0 ' + r1(-56 - 46 * (1 - K.ease.io(k)) - 60 * P.cure) + ')'); N.op(z.y, k * (1 - ramp(P.cure, 0, .5))); });
      D.ab.forEach((z, j) => { const k = clamp(P.ab * 1.5 - j * .09, 0, 1), p = out(z.s, lerp(92, 16, K.ease.io(k)) + 70 * P.cure); z.y.setAttribute('transform', 'translate(' + r1(p[0]) + ' ' + r1(p[1]) + ') rotate(' + r1(z.s[2]) + ')'); N.op(z.y, k * (1 - ramp(P.cure, 0, .5))); });
      D.t.forEach((z, j) => { const k = K.ease.io(clamp(P.harm * 1.4 - j * .1, 0, 1)), x = z.p[0] - z.p[2] * (26 + 90 * (1 - k)); z.e.setAttribute('transform', 'translate(' + r1(x) + ' ' + z.p[1] + ')'); N.op(z.e, k * (1 - .45 * P.cure)); }); N.op(D.dead, ramp(P.harm, .5, 1)); N.op(D.body, 1 - .55 * ramp(P.harm, .5, 1)); N.op(D.tg, 1 - .55 * ramp(P.harm, .5, 1));
      const st = P.nm > .5 ? 9 : P.cure > .5 ? 3 : P.harm > .5 ? 2 : P.ab > .5 ? 1 : 0; q.c.forEach((z, i) => { z.say.forEach((e, k) => N.op(e, k === st ? 1 : 0)); N.op(z.nm, P.nm); N.op(z.bar, f.user.pick === i || P.nm > .5 ? 1 : 0); });
    },
    caption(f, n) { const p = f.user.pick; if (n === 0 && p != null) return b('Your vote: the **' + (p ? 'right' : 'left') + '** cell. Now watch.'); return f.def.caps[n]; }
  });
})();
