/* Figures of the case nmdar, part a. Needs widgets.js (core). Built from work/nmdar/fig/src by build.sh: edit the sources. */
/* ==================================================================== 5. nmdar-night : from Day 0 to the collapse on Day 3, 02:40
   Longest pause, end-tidal CO2, oxygen at the finger and lorazepam on one clock (flowsheets fs-neuro and fs-breath). Hours are counted from midnight of Day 0. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const L = [
    { k: 'pause', t: 'Longest pause', u: 'in breathing, seconds', y0: 156, y1: 22, d: [6, 36], lim: 20, dir: 1, unit: ' s', v: [[14, 9], [20, 11], [25, 14], [28, 13], [32, 10], [36, 12], [40, 14], [54, 15], [62, 16], [70, 18], [74.52, 22], [74.67, 34]] },
    { k: 'co2', t: 'Carbon dioxide', u: 'end of a breath, mmHg', y0: 316, y1: 196, d: [40, 64], lim: 55, dir: 1, unit: '', v: [[14, 42], [20, 44], [25, 47], [28, 46], [32, 44], [36, 45], [40, 47], [54, 47], [62, 49], [70, 53], [74.52, 62]] },
    { k: 'ox', t: 'Oxygen', u: 'at the finger, %', y0: 446, y1: 356, d: [72, 98], lim: 90, dir: -1, unit: '%', v: [[14, 97], [20, 96], [25, 94], [32, 95], [41.5, 96], [54, 95], [62, 94], [70, 93], [74.52, 84], [74.67, 74]] }];
  const DOSE = [[17.5, 1], [23.5, 1], [29.5, 1], [36, 2], [42, 2], [48, 2], [54, 2], [60, 2], [66, 2], [72, 2]], X0 = 246, X1 = 1130;
  N.define('nmdar-night', {
    wide: [1456, 566], steps: 5, aria: 'Three measurements of her breathing and the doses of a sedative on one time line from Day 0 to the night of Day 3.',
    caps: ['**Day 2, 22:00.** The floor nurse calls: her pauses are getting longer. Every value is inside the limits that were agreed for a transfer to intensive care.', 'Now read the direction. Since yesterday afternoon the pauses are longer, carbon dioxide is higher, oxygen is lower. **Three lines, one way.**', '**Midnight.** Lorazepam 2 mg is due, and it is given as ordered. Oxygen runs at two liters since 22:00.', '**02:31.** The cannula has slipped. Her nurse does not like what she sees and asks for a blood gas: pH 7.21 (normal 7.35 to 7.45), carbon dioxide 71 mmHg (normal 35 to 45).', '**02:40.** The heart stops for 6.4 seconds and comes back at 34 a minute. Mask and bag, atropine at 02:44, the tube at 02:58.', '**What hid it:** from 22:00 she had oxygen through the nose. On oxygen the finger probe can look calm while carbon dioxide climbs [@Fu2004]. **And nobody had linked the call about her breathing to the sedative.**'].map(b),
    time: (f, from, to) => ({ now: [200, Math.min(2600, 700 + Math.abs(to.now - from.now) * 260), 'lin'], a: [0, 1000], z: [0, 1000], dir: [150, 700], dose: [350, 500], call: [0, 500], hid: [100, 700] }),
    state: n => ({ now: [70, 70, 72.2, 74.52, 74.68, 74.68][n], a: n >= 2 ? 61 : 12, z: n >= 2 ? 75.4 : 76, dir: +(n === 1), dose: +(n >= 2), call: +(n >= 4), hid: +(n >= 5) }),
    build(f) {
      const g = f.root, q = f.q = {}; const c = N.clipBox(f, X0 - 8, 0, X1 - X0 + 16, 566); q.url = c.url; q.L = L.map(l => {
        const z = { l, Y: v => l.y0 - (v - l.d[0]) / (l.d[1] - l.d[0]) * (l.y0 - l.y1) }; T(g, 0, (l.y0 + l.y1) / 2 - 4, l.t, { s: 24, b: 1, c: C.navy }); T(g, 0, (l.y0 + l.y1) / 2 + 22, l.u, { c: C.muted });
        z.g = N.g(g); const yl = z.Y(l.lim); if (l.k !== 'ox') { S('rect', { x: X0, y: l.y1 - 6, width: X1 - X0, height: r1(yl - l.y1 + 6), fill: mix(C.crimson, C.cream, .92) }, z.g); N.line(z.g, X0, yl, X1, yl, { stroke: C.crimson, 'stroke-dasharray': '7 5', 'stroke-width': 1.8 }); T(z.g, X0 + 8, yl - 9, 'call intensive care at ' + l.lim, { c: C.crimsonD }); } N.line(z.g, X0, l.y0 + 8, X1, l.y0 + 8, { stroke: C.hair });
        z.dir = N.path(z.g, '', { stroke: C.blue, 'stroke-width': 14, 'stroke-opacity': .24 }); z.ln = N.path(N.g(z.g, { 'clip-path': c.url }), '', { stroke: C.slate, 'stroke-width': 4 }); z.hot = N.path(N.g(z.g, { 'clip-path': c.url }), '', { stroke: C.crimson, 'stroke-width': 4.5 }); z.pt = l.v.map(() => S('circle', { r: 5.5, fill: C.slate, stroke: C.cream, 'stroke-width': 2 }, N.g(z.g, { 'clip-path': c.url })));
        z.big = S('text', { x: 1166, y: r1((l.y0 + l.y1) / 2 + 14), style: 'font:700 60px Georgia,serif;font-variant-numeric:tabular-nums' }, g); z.sub = T(g, 1322, (l.y0 + l.y1) / 2 - 12, '', { c: C.muted }); z.sub2 = T(g, 1322, (l.y0 + l.y1) / 2 + 14, '', {}); return z;
      });
      /* the sedative and the clock */
      T(g, 0, 492, 'Lorazepam', { s: 24, b: 1, c: C.navy }); q.D = DOSE.map((d, i) => { const e = N.g(N.g(g, { 'clip-path': c.url })); S('rect', { x: -6, y: 502 - 15 * d[1], width: 12, height: 15 * d[1], fill: i === DOSE.length - 1 ? C.crimson : C.g3 }, e); return e; }); N.line(g, X0, 502, X1, 502, { stroke: C.slate, 'stroke-width': 2 });
      q.dl = T(g, 0, 0, '2 mg', { b: 1, c: C.crimsonD, a: 'end' }); q.o2 = N.g(g); q.o2l = N.path(q.o2, '', { stroke: C.sky, 'stroke-width': 7, 'stroke-linecap': 'butt' }); q.o2t = T(q.o2, 0, 0, '2 liters by nose', { c: mix(C.blue, C.navy, .3), b: 1, a: 'end' });
      q.tk = []; [24, 48, 72].forEach((h, i) => q.tk.push({ h, wide: 1, e: T(N.g(g, { 'clip-path': c.url }), 0, 532, 'Day ' + (i + 1), { a: 'middle', c: C.muted }), l: N.line(N.g(g, { 'clip-path': c.url }), 0, 0, 0, 0, { stroke: C.g3 }) })); [[62, '14:00'], [66, '18:00'], [70, '22:00'], [72, 'midnight'], [74.52, '02:31']].forEach(h => q.tk.push({ h: h[0], wide: 0, e: T(N.g(g, { 'clip-path': c.url }), 0, 532, h[1], { a: 'middle', c: C.muted }), l: N.line(N.g(g, { 'clip-path': c.url }), 0, 0, 0, 0, { stroke: C.g3 }) }));
      q.nc = N.g(g); q.ncl = N.path(q.nc, '', { stroke: C.blue, 'stroke-width': 2, 'stroke-linecap': 'butt', 'stroke-dasharray': '3 5' }); q.nct = T(q.nc, 0, 14, '22:00, her nurse calls', { a: 'end', b: 1, c: C.blue });
      q.cur = N.path(g, '', { stroke: C.navy, 'stroke-width': 1.6, 'stroke-linecap': 'butt' }); q.ct = T(g, 1166, 496, '', { s: 26, b: 1, c: C.navy, num: 1 }); q.call = N.g(g); T(q.call, 1166, 524, 'pulse 34, pressure 78/40', { b: 1, c: C.crimsonD }); q.hid = N.g(g); q.hl = N.path(q.hid, '', { stroke: C.sky, 'stroke-width': 18, 'stroke-opacity': .4 });
    },
    draw(f, P) {
      const q = f.q, X = h => X0 + (h - P.a) / (P.z - P.a) * (X1 - X0), wide = ramp(P.z - P.a, 20, 40), now = P.now;
      q.L.forEach(z => {
        const l = z.l, V = l.v, at = h => { if (h <= V[0][0]) return V[0][1]; for (let i = 1; i < V.length; i++) if (h <= V[i][0]) return V[i - 1][1] + (V[i][1] - V[i - 1][1]) * (h - V[i - 1][0]) / (V[i][0] - V[i - 1][0]); return V[V.length - 1][1]; };
        const last = V.filter(p => p[0] <= now + 1e-6).pop() || V[0], pts = V.filter(p => p[0] < now).concat([[Math.min(now, V[V.length - 1][0]), at(now)]]), over = v => l.dir > 0 ? v > l.lim : v < l.lim; if (now < 74.5 && now > last[0]) pts.pop();
        let d = ''; pts.forEach(p => { d += (d ? 'L' : 'M') + r1(X(p[0])) + ' ' + r1(z.Y(p[1])); }); z.ln.setAttribute('d', d); let h = ''; for (let i = 1; i < pts.length; i++) if (over(pts[i][1])) { const p0 = pts[i - 1], p1 = pts[i], k = over(p0[1]) ? 0 : (l.lim - p0[1]) / (p1[1] - p0[1]); h += 'M' + r1(X(p0[0] + (p1[0] - p0[0]) * k)) + ' ' + r1(z.Y(p0[1] + (p1[1] - p0[1]) * k)) + 'L' + r1(X(p1[0])) + ' ' + r1(z.Y(p1[1])); } z.hot.setAttribute('d', h);
        z.pt.forEach((e, i) => { const p = V[i], on = p[0] <= now + 1e-6; e.setAttribute('cx', r1(X(p[0]))); e.setAttribute('cy', r1(z.Y(p[1]))); N.op(e, on ? 1 : 0); e.setAttribute('fill', over(p[1]) ? C.crimson : C.slate); e.setAttribute('r', p === last ? 8 : 5.5); });
        const y40 = l.k === 'ox' ? 96 : at(40); z.dir.setAttribute('d', 'M' + r1(X(41)) + ' ' + r1(z.Y(y40)) + 'L' + r1(X(70)) + ' ' + r1(z.Y(at(70)))); N.op(z.dir, P.dir); const bad = over(last[1]); z.big.textContent = last[1] + l.unit; z.big.style.fill = bad ? C.crimsonD : C.navy; const x = 1166 + K.textW(last[1] + l.unit, 60, true) + 14; [z.sub, z.sub2].forEach(e => e.setAttribute('x', r1(x)));
        z.sub.textContent = P.dir > .5 ? 'yesterday' : l.k === 'ox' ? (now >= 70 && now < 74 ? 'with 2 liters' : now > 74 ? 'room air' : '') : 'limit ' + l.lim; z.sub2.textContent = P.dir > .5 ? y40 + l.unit : l.k === 'co2' && now > 74 ? 'in blood 71' : ''; N.op(z.sub, 1); });
      q.D.forEach((e, i) => { const p = DOSE[i], lastD = i === DOSE.length - 1; e.setAttribute('transform', 'translate(' + r1(X(p[0])) + ' 0)'); N.op(e, lastD ? P.dose : 1); }); q.dl.setAttribute('x', r1(X(72) - 14)); q.dl.setAttribute('y', 494); N.op(q.dl, P.dose);
      const oe = clamp(now, 70, 74.3); q.o2l.setAttribute('d', 'M' + r1(X(70)) + ' 450H' + r1(X(oe) + .1)); N.op(q.o2, ramp(P.dose, 0, 1) * (1 - wide)); q.o2t.setAttribute('x', r1(X(70) - 12)); q.o2t.setAttribute('y', 452); 
      q.tk.forEach(z => { const x = X(z.h), o = z.wide ? wide : 1 - wide; z.e.setAttribute('x', r1(x)); z.e.setAttribute('y', 546); z.l.setAttribute('d', 'M' + r1(x) + ' 520v7'); N.op(z.e, x < X0 - 6 || x > X1 + 6 ? 0 : o); N.op(z.l, x < X0 - 6 || x > X1 + 6 ? 0 : o); });
      q.ncl.setAttribute('d', 'M' + r1(X(70)) + ' 4V502'); q.nct.setAttribute('x', r1(X(70) - 10)); const xn = X(now); q.cur.setAttribute('d', 'M' + r1(xn) + ' 14V502'); N.op(q.cur, .75); const hh = Math.floor(now) % 24, mm = Math.round((now - Math.floor(now)) * 60); q.ct.textContent = now > 74.6 ? 'Day 3, 02:40' : now > 74.5 ? 'Day 3, 02:31' : 'Day ' + (now >= 72 ? 3 : 2) + ', ' + String(hh).padStart(2, '0') + ':' + (now >= 72 && now < 72.25 ? '00' : String(mm).padStart(2, '0')); N.op(q.call, P.call);
      q.hl.setAttribute('d', 'M' + r1(X(70)) + ' 450H' + r1(X(74.3))); N.op(q.hid, P.hid);
    }
  });
})();
/* ==================================================================== 6. nmdar-hundred : blood or spinal fluid
   A hundred people with this illness, each with one tube of spinal fluid and one of blood. Gresa-Arribas 2014: 250 of 250 and 214 of 250; Bastiaansen 2022: 99% and 68% of 126.
   The slider is the vote: how many does a blood test miss? */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, clamp = K.clamp, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), CW = 41, CH = 46, GY = 62, G = { csf: 330, blood: 846 };
  const TUBE = 'M-10 -15V9C-10 21 10 21 10 9V-15', FILL = 'M-8.6 -5C-4 -7 4 -3 8.6 -5V8.6C8.6 19 -8.6 19 -8.6 8.6Z';
  /* the order in which tubes of the blood turn out empty: spread over the block, always the same */
  const R = K.rng(17), ORD = Array.from({ length: 100 }, (_, i) => [R(), i]).sort((a, z) => a[0] - z[0]).map(q => q[1]).filter(i => i !== 55).concat([55]);
  N.define('nmdar-hundred', {
    wide: [1456, 540], steps: 4, defaults: { controls: true }, aria: 'Two blocks of one hundred test tubes, spinal fluid on the left and blood on the right.',
    caps: ['One hundred people with this illness. Each gives a tube of spinal fluid and a tube of blood on the same day. **In how many does the blood test miss it?** Move the slider.', '**Spinal fluid finds all of them:** 250 of 250 in the largest comparison (98.5 to 100%) [@GresaArribas2014].', '**Blood finds 86 of 100** (81 to 89). One in seven would have been told that it is something else [@GresaArribas2014].', 'In a study of a whole country, blood found **68 of 100** and spinal fluid 99 [@Bastiaansen2022].', '**Hers:** spinal fluid positive at 1:32, blood weakly positive at 1:20. Blood alone would have left you with a maybe.'].map(b),
    time: { csf: [100, 1300, 'lin'], bl: [100, 1300, 'lin'], her: [0, 700], dim: [0, 700] },
    state: n => ({ csf: n >= 1 ? (n === 3 ? 99 : 100) : 0, bl: n >= 2 ? 1 : 0, miss: n < 2 ? 0 : n === 2 ? 14 : 32, her: +(n >= 4), dim: +(n >= 4) }),
    controls: () => [{ type: 'range', key: 'guess', label: 'Missed by the blood test', min: 0, max: 60, step: 1, fmt: v => Math.round(v) + ' of 100' }],
    build(f) {
      const g = f.root, q = f.q = { csf: [], blood: [] }; if (f.user.guess == null) f.user.guess = 0;
      ['csf', 'blood'].forEach(k => { T(g, G[k] - 12, 24, k === 'csf' ? 'Spinal fluid' : 'Blood', { s: 26, b: 1, c: C.navy }); for (let i = 0; i < 100; i++) { const e = N.g(g, { transform: 'translate(' + (G[k] + i % 10 * CW) + ' ' + (GY + Math.floor(i / 10) * CH) + ')' }), z = { e }; z.fill = S('path', { d: FILL, fill: C.g1 }, e); z.tube = S('path', { d: TUBE, fill: 'none', stroke: C.g3, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, e); z.lip = S('path', { d: 'M-12.5 -15.5H12.5', stroke: C.g3, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, e); q[k].push(z); } });
      /* numbers at both sides */
      q.n1 = S('text', { x: 0, y: 176, style: 'font:700 92px Georgia,serif;fill:' + C.navy }, g); q.n1b = T(g, 0, 216, 'of 100 found', { s: 24 }); q.n1c = N.g(g); q.n1t = T(q.n1c, 0, 252, '', { c: C.muted });
      q.n2 = S('text', { x: 1290, y: 176, style: 'font:700 92px Georgia,serif;fill:' + C.navy }, g); q.n2b = T(g, 1290, 216, 'of 100 found', { s: 24 }); q.n2t = T(g, 1290, 252, '', { c: C.muted }); q.m = S('text', { x: 1290, y: 378, style: 'font:700 92px Georgia,serif;fill:' + C.crimsonD }, g); q.mb = T(g, 1290, 418, 'missed', { s: 24, c: C.crimsonD }); q.gs = T(g, 1290, 454, '', { c: C.muted });
      q.her = N.g(g); const lab = (x, y, t, s, a) => { T(q.her, x, y, t, { s: 30, b: 1, c: C.crimsonD, a, num: 1 }); T(q.her, x, y + 30, s, { s: 22, a }); };
      const cx = G.csf + 5 * CW, bx = G.blood + 5 * CW, cy = GY + 5 * CH; [cx, bx].forEach(x => S('circle', { cx: x, cy: cy + 2, r: 30, fill: 'none', stroke: C.crimson, 'stroke-width': 4 }, q.her)); q.hl = lab; lab(0, 400, '1:32', 'positive'); lab(1290, 400, '1:20', 'weakly positive'); N.lead(q.her, 130, 392, cx - 32, cy + 6); N.lead(q.her, 1282, 392, bx + 32, cy + 6);
    },
    draw(f, P) {
      const q = f.q, gone = {}, m = Math.round(P.miss), gs = Math.round(f.user.guess || 0); ORD.slice(0, m).forEach(i => { gone[i] = 1; });
      const on = (z, k, col) => { const e = z.fill; e.setAttribute('fill', k > .02 ? col : C.g1); e.setAttribute('opacity', 1); z.tube.setAttribute('stroke', k > .02 ? C.slate : C.g3); z.lip.setAttribute('stroke', k > .02 ? C.slate : C.g3); };
      q.csf.forEach((z, i) => { on(z, clamp(P.csf - i, 0, 1), C.sky); if (P.csf > 98 && P.csf < 99.5 && i === 99) { z.fill.setAttribute('opacity', 0); z.tube.setAttribute('stroke', C.crimson); } N.op(z.e, 1 - .62 * P.dim * (i === 55 ? 0 : 1)); });
      q.blood.forEach((z, i) => { const k = clamp(P.bl * 100 - i, 0, 1), miss = gone[i] && k > .02, guess = P.bl < .01 && ORD.indexOf(i) < gs; on(z, k, C.sky); if (miss) { z.fill.setAttribute('opacity', 0); z.tube.setAttribute('stroke', C.crimson); z.lip.setAttribute('stroke', C.crimson); } if (guess) z.fill.setAttribute('opacity', 0); N.op(z.e, 1 - .62 * P.dim * (i === 55 ? 0 : 1)); });
      if (P.her > .5) q.blood[55].fill.setAttribute('fill', mix(C.sky, C.cream, .55));
      const c = Math.round(P.csf), n = 100 - m, sh = P.bl; q.n1.textContent = c; [q.n1, q.n1b].forEach(e => N.op(e, ramp(P.csf, 0, 10) * (1 - P.her))); q.n1t.textContent = P.miss > 20 ? '126 people, one country' : '250 people'; N.op(q.n1c, ramp(P.csf, 40, 99) * (1 - P.her));
      q.n2.textContent = n; q.m.textContent = sh > .5 ? m : gs; [q.n2, q.n2b, q.n2t].forEach(e => N.op(e, sh * (1 - P.her))); q.n2t.textContent = ''; q.mb.textContent = sh > .5 ? 'missed' : 'your guess'; const gc = sh > .5 ? C.crimsonD : C.muted; q.m.style.fill = gc; q.mb.style.fill = gc; [q.m, q.mb].forEach(e => N.op(e, (sh > .5 || gs ? 1 : 0) * (1 - P.her))); q.gs.textContent = gs && sh > .5 ? 'you said ' + gs : ''; N.op(q.gs, 1 - P.her); N.op(q.her, P.her);
    }
  });
})();
/* ==================================================================== 7. nmdar-tumor : from the ovary to the synapse
   Four stations on one line, uncovered from the end (what the antibody grips) back to the beginning (who taught the immune system).
   Head: AnatomyKit.midhead (template outlines). Synapse: AnatomyKit.synapse. Ovary, lymph node and cells are drawn here, not to scale. */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), CX = [0, 382, 764, 1146], CW = 310, sw = (e, o) => Object.assign({ 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, e, o);
  /* a nerve cell: body with branches */
  const neuron = (g, x, y, k, rot, col, odd) => { const e = N.g(g, { transform: 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + k + ')' }), line = mix(col, C.ink, .35), d = odd ? 'M-13 -4C-15 -14 -6 -19 3 -17C15 -17 22 -8 18 3C20 13 9 20 -2 16C-14 17 -18 6 -13 -4Z' : 'M-14 6C-13 -6 -6 -15 0 -20C6 -14 14 -6 15 6C8 13 -8 14 -14 6Z';
    ['M0 -18C2 -30 -4 -40 3 -52M0 -34C8 -40 12 -44 14 -52', 'M-12 5C-24 10 -30 20 -42 20M-28 13C-32 22 -30 30 -36 36', 'M13 5C24 10 34 10 44 18M30 11C34 20 42 26 42 34', 'M0 12C2 26 -4 38 2 54'].forEach(p => N.path(e, p, { stroke: line, 'stroke-width': 4.4 })); S('path', sw({ d, fill: col, stroke: line, 'stroke-width': 2 }), e); S('circle', { cx: odd ? -2 : 0, cy: 1, r: odd ? 7 : 5.4, fill: mix(col, C.white, .55), stroke: line, 'stroke-width': 1.4 }, e); if (odd) S('circle', { cx: 9, cy: -6, r: 4.6, fill: mix(col, C.white, .55), stroke: line, 'stroke-width': 1.4 }, e); return e; };
  const lymph = (g, x, y, r, col) => { const e = N.g(g); col = col || C.navy; S('circle', { cx: x, cy: y, r, fill: mix(col, C.white, .72), stroke: mix(col, C.white, .15), 'stroke-width': 1.8 }, e); S('circle', { cx: x, cy: y, r: r * .68, fill: mix(col, C.white, .12) }, e); return e; };
  const plasma = (g, x, y, k, rot) => { const e = N.g(g, { transform: 'translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(rot) + ') scale(' + k + ')' }); S('path', sw({ d: 'M-24 0C-24 -14 -10 -18 4 -17C20 -16 28 -8 27 2C26 14 12 18 -4 17C-18 16 -24 10 -24 0Z', fill: mix(C.lav, C.white, .45), stroke: mix(C.lav, C.navy, .5), 'stroke-width': 2 }), e); S('circle', { cx: -9, cy: 0, r: 10.4, fill: mix(C.navy, C.white, .2), stroke: mix(C.navy, C.ink, .2), 'stroke-width': 1.4 }, e); [0, 72, 144, 216, 288].forEach(a => S('circle', { cx: r1(-9 + 5.6 * Math.cos(a * Math.PI / 180)), cy: r1(5.6 * Math.sin(a * Math.PI / 180)), r: 2.1, fill: mix(C.lav, C.white, .5) }, e)); return e; };
  const ab = (g, x, y, k, rot) => { const e = N.g(g, { transform: 'translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(rot) + ')' }); N.antibody(e, 12 * k, 1, C.crimson, k); return e; };
  /* half of the receptor of the kit, for a piece that is carried away */
  const PIECE = 'M2.2 2C2.4 -5 5 -9 4.4 -15C3.6 -21 5.4 -25 8 -29C5.4 -33 4.4 -40 7 -47C10.6 -56 21.6 -55 22.6 -45C23.4 -37 19.4 -32 17.6 -29C20.6 -25 21.4 -17 18 -11C15.4 -7 12.8 -4 12.4 1C12 8 12 14 13.2 20C14 26 8 29 5 26C2.4 22 2.6 12 2.2 2Z';
  const rec = (g, x, y, k, rot) => { const e = N.g(g, { transform: 'translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + rot + ') scale(' + k + ')' }), col = mix(C.navy, C.white, .3), at = { d: PIECE, fill: col, stroke: mix(col, C.ink, .42), 'stroke-width': 1.7 }; S('path', at, e); S('path', Object.assign({ transform: 'scale(-1 1)' }, at), e); return e; };

  const ART = [
    /* 1 the ovary with the mass, cut open */
    (f, g) => {
      const O = 'M22 182C16 108 76 50 158 46C240 42 298 98 302 170C306 246 246 308 162 310C82 312 28 256 22 182Z'; S('path', sw({ d: O, fill: mix(C.g1, C.cream, .25), stroke: C.slate, 'stroke-width': 2.6 }), g); N.shade(f, O, g, C.slate, 22, .2);
      [[62, 116, 11], [90, 86, 8], [256, 102, 10], [280, 148, 8], [258, 262, 12], [66, 256, 9], [120, 292, 6]].forEach(c => { S('circle', { cx: c[0], cy: c[1], r: c[2], fill: mix(C.sky, C.white, .62), stroke: mix(C.sky, C.navy, .4), 'stroke-width': 1.7 }, g); });
      const cx = 166, cy = 186, cy2 = 'M66 188C64 130 108 88 164 86C224 84 266 128 268 184C270 242 226 288 166 288C108 288 68 246 66 188Z'; S('path', sw({ d: cy2, fill: mix(C.band, C.white, .35), stroke: C.slate, 'stroke-width': 7 }), g); N.path(g, cy2, { stroke: mix(C.g1, C.white, .4), 'stroke-width': 3 }); void cx; void cy;
      const inn = N.g(g, { 'clip-path': N.clip(f, 'M71 188C69 133 111 92 164 91C221 89 261 130 263 184C265 239 223 283 166 283C111 283 73 243 71 188Z') }), R = K.rng(5);
      for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 62; S('circle', { cx: r1(190 + Math.cos(a) * d * .9), cy: r1(232 + Math.sin(a) * d * .62), r: r1(9 + R() * 9), fill: mix(C.cream, C.white, .55), stroke: mix(C.hair, C.slate, .25), 'stroke-width': 1.4 }, inn); }
      ['M250 150C222 132 214 176 188 162C170 152 160 176 146 170', 'M254 160C230 150 220 190 196 178C178 170 172 192 152 186', 'M250 170C236 172 226 202 204 194', 'M246 138C224 116 206 150 184 140C170 134 166 146 152 144'].forEach(p => N.path(inn, p, { stroke: mix(C.navy, C.ink, .4), 'stroke-width': 2.1 }));
      S('path', sw({ d: 'M236 126C244 116 258 118 262 130C268 142 258 152 246 148C234 146 230 134 236 126Z', fill: C.white, stroke: C.slate, 'stroke-width': 2 }), inn);
      const patch = 'M62 150C76 112 122 104 142 122C158 138 146 158 146 180C146 206 128 226 100 226C70 224 56 188 62 150Z'; S('path', { d: patch, fill: mix(C.blue, C.white, .8) }, inn); N.path(inn, patch, { stroke: mix(C.blue, C.white, .35), 'stroke-width': 1.8 }); neuron(inn, 104, 142, .56, -10, mix(C.blue, C.white, .15)); neuron(inn, 122, 186, .56, 70, mix(C.blue, C.white, .15), true); neuron(inn, 84, 190, .5, 200, mix(C.blue, C.white, .15), true);
      [[92, 166, 5], [100, 174, 5], [109, 165, 5], [98, 158, 4.6], [134, 156, 5], [142, 164, 4.6], [104, 212, 5], [113, 206, 4.6]].forEach(c => lymph(inn, c[0], c[1], c[2] + 1));
    },
    /* 2 what happens in a lymph node */
    (f, g) => {
      const O = 'M34 150C22 82 84 36 168 40C250 42 300 92 296 168C294 236 250 306 178 310C140 312 118 292 124 262C130 236 112 222 84 226C54 228 40 196 34 150Z'; S('path', sw({ d: O, fill: mix(C.g1, C.white, .45), stroke: C.slate, 'stroke-width': 2.6 }), g); N.shade(f, O, g, C.slate, 20, .18);
      const P = 'M62 128C56 112 66 98 80 96C84 82 98 78 106 90C120 84 134 92 134 106C150 108 156 122 146 132C154 146 142 158 130 152C124 166 108 166 104 154C90 162 76 154 78 142C70 142 64 136 62 128Z'; S('path', sw({ d: P, fill: mix(C.g2, C.white, .25), stroke: C.slate, 'stroke-width': 2.2 }), g); S('circle', { cx: 102, cy: 122, r: 15, fill: mix(C.slate, C.white, .35), stroke: C.slate, 'stroke-width': 1.6 }, g); rec(g, 152, 128, .56, 82);
      const e = N.g(g); S('circle', { cx: 214, cy: 122, r: 30, fill: mix(C.sky, C.white, .55), stroke: mix(C.sky, C.navy, .45), 'stroke-width': 2.2 }, e); S('circle', { cx: 218, cy: 122, r: 19, fill: mix(C.navy, C.white, .28) }, e); ab(e, 184, 122, .72, 270);
      N.path(g, 'M214 162C212 176 208 184 200 192', { stroke: C.navy, 'stroke-width': 2.4 }); S('path', { d: 'M0 0L-5 -12L5 -12Z', fill: C.navy, transform: 'translate(195 199) rotate(42)' }, g); plasma(g, 170, 226, 1, -8); plasma(g, 236, 214, 1, 12); plasma(g, 204, 268, 1, 4); [[262, 182, 20], [270, 238, 100], [244, 266, 140], [160, 272, 210], [186, 296, 190]].forEach(q => ab(g, q[0], q[1], .62, q[2]));
    },
    /* 3 beside the brain */
    (f, g) => {
      const P = K.panel(null, g, 142, 177, 1.36), ad = { defs: f.defs, clip: d => N.clip(f, d), shade: (d, p, col, w, a) => N.shade(f, d, p, col, w, a), grad: (st, at) => N.grad(f, st, at) }; try { K.midhead(ad, P, {}); } catch (e) { console.warn('nmdar-tumor: ' + e.message); }
      const inn = K.midGet('sag', 'inner')[0], c = [18, 0], at = (x, off) => { const q = inn.reduce((a, z) => z[1] < 0 && Math.abs(z[0] - x) < Math.abs(a[0] - x) ? z : a, [999, 0]), d = Math.hypot(q[0] - c[0], q[1] - c[1]); return P.xy([c[0] + (q[0] - c[0]) * (1 - off / d), c[1] + (q[1] - c[1]) * (1 - off / d)]).concat([Math.atan2(q[1] - c[1], q[0] - c[0]) * 180 / Math.PI + 90]); };
      [-34, 8, 52].forEach(x => { const q = at(x, 11); plasma(g, q[0], q[1], .66, q[2]); }); [[-52, 11], [-13, 10], [30, 10], [70, 11]].forEach(x => { const q = at(x[0], x[1]); ab(g, q[0], q[1], .54, q[2] + 180); });
    },
    /* 4 the synapse */
    (f, g) => { const h = N.g(g, { transform: 'translate(-4 30)' }); try { const s = K.synapse(h, { type: 'nmdar', w: 298, h: 300, plot: false, labelSide: 'none', story: false, caption: false, run: false }); s.set({ day: 3.6, ab: 1, run: false }, false); } catch (e) { console.warn('nmdar-tumor: ' + e.message); } }];
  const TX = [
    ['1', 'The teacher', 'A cyst with fat, hair and **nerve cells that carry the same receptor.**'],
    ['2', 'The lesson', 'Immune cells carry pieces to a lymph node. B cells learn the shape.'],
    ['3', 'Beside the brain', 'Some settle there and make antibody **inside the fluid**: five bands, IgG index 0.88.'],
    ['4', 'The target', 'The **NMDA receptor.** Each antibody ties two together, and the cell pulls them in.']];
  N.define('nmdar-tumor', {
    wide: [1456, 540], steps: 4, aria: 'Four pictures in a row: an ovary with a cyst, a lymph node, the fluid around the brain, and a synapse.',
    caps: ['Start at the end. The antibody of Day 9 grips one protein, a receptor that nerve cells need for learning and memory. **Where was it made?**', '**Mostly inside.** The spinal fluid makes its own antibody, which is why the blood shows so little of it. **But who taught these cells?**', '**Pathology, Day 10:** a mature cystic teratoma, a benign growth that can hold any tissue of the body. This one held nerve cells.', 'The immune system learned the receptor on the wrong nerve cell. A defense against the cyst became an attack on her brain.', 'Nerve tissue alone is not enough: 20 of 39 harmless teratomas had it too. **Abnormal nerve cells** were found in 4 of 5 with this illness and in none of the 39 [@Day2014].'].map(b),
    time: { s0: [0, 700], s1: [0, 700], s2: [0, 700], s3: [0, 700], line: [350, 1100], ev: [0, 700] },
    state: n => ({ s3: 1, s2: +(n >= 1), s0: +(n >= 2), s1: +(n >= 3), line: +(n >= 3), ev: +(n >= 4) }),
    build(f) {
      const g = f.root, q = f.q = { st: [], ar: [] };
      ART.forEach((art, i) => { const z = { g: N.g(g, { transform: 'translate(' + CX[i] + ' 0)' }) }, a = N.g(z.g, { transform: 'translate(-22 -36) scale(1.12)' }); art(f, a); N.line(z.g, 0, 356, CW, 356, { stroke: C.navy, 'stroke-width': 3 }); S('text', { x: 0, y: 396, text: TX[i][0], style: 'font-family:Georgia,serif;font-weight:700;font-size:32px;fill:' + C.crimsonD }, z.g); T(z.g, 34, 394, TX[i][1], { s: 24, b: 1, c: C.navy }); N.para(z.g, 0, 430, CW, TX[i][2], { s: 21, lh: 28, bc: C.navy }); q.st.push(z);
        if (i < 3) { const x = CX[i] + CW + 12, e = N.g(g); z.ap = N.path(e, 'M' + x + ' 168H' + (x + 36), { stroke: C.navy, 'stroke-width': 2.6 }); S('path', { d: 'M' + (x + 48) + ' 168l-14 -7v14Z', fill: C.navy }, e); q.ar.push(e); } });
      q.no = [0, 1, 2].map(i => { const e = N.g(g, { transform: 'translate(' + CX[i] + ' 0)' }); N.line(e, 0, 356, CW, 356, { stroke: C.g2, 'stroke-width': 3 }); S('text', { x: CW / 2, y: 230, 'text-anchor': 'middle', text: '?', style: 'font-family:Georgia,serif;font-weight:700;font-size:190px;fill:' + C.g1 }, e); return e; });
      q.ring = N.g(g); S('ellipse', { cx: 92, cy: 150, rx: 62, ry: 82, fill: 'none', stroke: C.crimson, 'stroke-width': 3.4 }, q.ring);
    },
    draw(f, P) { const q = f.q; q.st.forEach((z, i) => N.op(z.g, P['s' + i])); q.no.forEach((e, i) => N.op(e, 1 - P['s' + i])); q.ar.forEach((e, i) => N.op(e, ramp(P.line, i * .28, i * .28 + .4))); N.op(q.ring, P.ev); }
  });
})();
/* ==================================================================== 7. nmdar-storm : one hour in intensive care, Day 4, 15:00 to 16:00
   Pressure (systolic and diastolic) and pulse. Up to minute 40 as recorded (order art-line, flowsheet fs-storm). Then the next twenty minutes twice:
   without a drug, and with 10 mg of labetalol (teaching estimate; the low point is the one described in the order tx-labetalol). */
(function () {
  'use strict';
  const N = window.NMDARFIG; if (!N) return; const K = window.AnatomyKit, C = K.C, S = K.S, mix = K.mix, r1 = K.r1, ramp = N.ramp, T = N.text;
  const b = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  /* minute, systolic, diastolic, pulse */
  const PAST = [[0, 138, 84, 104], [6.5, 140, 85, 104], [8.6, 186, 110, 142], [11, 182, 107, 138], [14, 144, 87, 108], [18, 126, 75, 90], [22, 98, 56, 54], [25, 96, 54, 52], [28, 102, 60, 62], [31, 124, 75, 90], [35, 137, 83, 102], [37.4, 140, 85, 106], [39.4, 180, 107, 126], [40, 182, 108, 128]];
  const FREE = [[40, 182, 108, 128], [41.6, 184, 109, 130], [44, 168, 99, 120], [47, 142, 86, 106], [51, 122, 73, 86], [55, 104, 61, 62], [57.5, 100, 58, 56], [60, 104, 61, 60]];
  const DRUG = [[40, 182, 108, 128], [41.4, 183, 108, 128], [44, 156, 90, 106], [47, 122, 68, 80], [51, 90, 49, 60], [55, 75, 40, 50], [57.5, 72, 38, 47], [60, 72, 38, 47]];
  const at = (P, t, k) => { let i = 1; while (i < P.length - 1 && t > P[i][0]) i++; const a = P[i - 1], c = P[i], u = K.clamp((t - a[0]) / (c[0] - a[0]), 0, 1), s = u * u * (3 - 2 * u); return a[k] + (c[k] - a[k]) * s; };
  const X0 = 66, X1 = 966, X = t => X0 + t / 60 * (X1 - X0), YP = v => 330 - (v - 30) / 170 * 266, YH = v => 508 - (v - 40) / 110 * 104;
  const wob = (t, s) => 1.5 * Math.sin(t * 5.3 + s) + 1.1 * Math.sin(t * 11.7 + 2 * s), line = (P, k, a, z, Y, s) => { let d = ''; for (let t = a; t <= z + 1e-6; t += .2) d += (d ? 'L' : 'M') + r1(X(t)) + ' ' + r1(Y(at(P, t, k) + wob(t, s) * (k === 3 ? .7 : 1))); return d; };
  const band = (P, a, z) => { let u = '', w = ''; for (let t = a; t <= z + 1e-6; t += .2) { u += (u ? 'L' : 'M') + r1(X(t)) + ' ' + r1(YP(at(P, t, 1) + wob(t, 1))); w = 'L' + r1(X(t)) + ' ' + r1(YP(at(P, t, 2) + wob(t, 3) * .7)) + w; } return u + w + 'Z'; };
  N.define('nmdar-storm', {
    wide: [980, 560], steps: 2, aria: 'One hour of blood pressure and pulse: two rises, each with a trigger, a fall between them, and two versions of the next twenty minutes.',
    caps: ['Forty minutes of Day 4, beat by beat. **182/108, pulse 128, and the bath is still going on.** What happens in the next twenty minutes?', '**The bath stops, her mother speaks to her, she gets a minute of oxygen.** After seven minutes 142/86. After seventeen 100/58, pulse 56. Nobody has given a drug.', '**The same twenty minutes with 10 mg of labetalol.** The drug and the fall come together: 72/38, pulse 47, and the drug works for hours. (Teaching estimate.)'].map(b),
    time: { free: [150, 2600, 'lin'], drug: [150, 2200, 'lin'], q: [0, 300], fl: [2300, 500], dl: [1900, 500] },
    state: n => ({ q: +(n === 0), free: +(n >= 1), fl: +(n >= 1), drug: +(n >= 2), dl: +(n >= 2), pale: +(n >= 2) }),
    build(f) {
      const g = f.root, q = f.q = {};
      S('rect', { x: X(40), y: 30, width: X1 - X(40), height: 482, fill: C.band }, g);
      [50, 100, 150, 200].forEach(v => { N.line(g, X0, YP(v), X1, YP(v), { stroke: C.hair }); T(g, X0 - 10, YP(v) + 7, String(v), { a: 'end', c: C.muted, num: 1 }); }); [60, 100, 140].forEach(v => { N.line(g, X0, YH(v), X1, YH(v), { stroke: C.hair }); T(g, X0 - 10, YH(v) + 7, String(v), { a: 'end', c: C.muted, num: 1 }); });
      T(g, X0, 20, 'Blood pressure, mmHg', { b: 1, c: C.navy }); T(g, X0, 378, 'Pulse, per minute', { b: 1, c: C.navy });
      [0, 10, 20, 30, 40, 50, 60].forEach(t => { N.line(g, X(t), 512, X(t), 519, { stroke: C.g3 }); T(g, X(t), 544, '15:' + String(t).padStart(2, '0').replace('60', '60'), { a: t === 60 ? 'end' : t ? 'middle' : null, c: C.muted, num: 1 }).textContent = t === 60 ? '16:00' : '15:' + String(t).padStart(2, '0'); });
      const past = N.g(g); S('path', { d: band(PAST, 0, 40), fill: mix(C.navy, C.cream, .72) }, past); N.path(past, line(PAST, 1, 0, 40, YP, 1), { stroke: C.navy, 'stroke-width': 3 }); N.path(past, line(PAST, 2, 0, 40, YP, 3), { stroke: C.navy, 'stroke-width': 1.6 }); N.path(past, line(PAST, 3, 0, 40, YH, 5), { stroke: C.blue, 'stroke-width': 3.4 });
      const c1 = N.clipBox(f, X(40), 0, 0, 560), c2 = N.clipBox(f, X(40), 0, 0, 560); q.c1 = c1.r; q.c2 = c2.r;
      q.free = N.g(g); const fr = N.g(q.free, { 'clip-path': c1.url }); S('path', { d: band(FREE, 40, 60), fill: mix(C.navy, C.cream, .72) }, fr); N.path(fr, line(FREE, 1, 40, 60, YP, 1), { stroke: C.navy, 'stroke-width': 3 }); N.path(fr, line(FREE, 2, 40, 60, YP, 3), { stroke: C.navy, 'stroke-width': 1.6 }); N.path(fr, line(FREE, 3, 40, 60, YH, 5), { stroke: C.blue, 'stroke-width': 3.4 });
      q.drug = N.g(g, { 'clip-path': c2.url }); S('path', { d: band(DRUG, 40, 60), fill: mix(C.crimson, C.cream, .72) }, q.drug); N.path(q.drug, line(DRUG, 1, 40, 60, YP, 1), { stroke: C.crimson, 'stroke-width': 3 }); N.path(q.drug, line(DRUG, 2, 40, 60, YP, 3), { stroke: C.crimson, 'stroke-width': 1.6 }); N.path(q.drug, line(DRUG, 3, 40, 60, YH, 5), { stroke: C.crimson, 'stroke-width': 3.4 });
      N.line(g, X(40), 30, X(40), 512, { stroke: C.navy, 'stroke-width': 2 }); T(g, X(40) + 10, 20, 'the next twenty minutes', { c: C.muted });
      /* what happened a minute before each change */
      const tag = (t, y, a, v, an) => { T(g, X(t), y, a, { a: an || 'middle', b: 1, c: C.navy, halo: 1 }); T(g, X(t), y + 24, v, { a: an || 'middle', num: 1, halo: 1 }); };
      tag(10, 50, 'Suction', '186/110, pulse 142'); tag(24, 312, 'Nobody touches her', '96/54, pulse 52'); tag(39.2, 50, 'Bath', '182/108, pulse 128', 'end');
      q.q = S('text', { x: r1((X(40) + X1) / 2), y: 236, 'text-anchor': 'middle', class: 'ak-ser', style: 'font-size:130px;fill:' + C.navy, text: '?' }, g);
      q.fl = N.g(g); T(q.fl, X1 - 6, 82, 'Bath stopped,', { a: 'end', b: 1, c: C.navy }); T(q.fl, X1 - 6, 106, 'a voice she knows', { a: 'end', b: 1, c: C.navy }); T(q.fl, X1 - 6, 130, '100/58, pulse 56', { a: 'end', num: 1 });
      q.dl = N.g(g); T(q.dl, X1 - 6, 354, 'With labetalol: 72/38, pulse 47', { a: 'end', b: 1, c: C.crimsonD, num: 1 });
    },
    draw(f, P) { const q = f.q, w = X1 - X(40); q.c1.setAttribute('width', r1(w * P.free)); q.c2.setAttribute('width', r1(w * P.drug)); N.op(q.q, P.q); N.op(q.fl, P.fl); N.op(q.dl, P.dl); N.op(q.free, 1 - .55 * P.pale); }
  });
})();
