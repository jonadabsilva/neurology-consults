/* misc.js : small shared figures for slides and the chart. Options go into data-opts (JSON). Text options are plain text.
     seq           one picture at a time with tabs, arrow and zoom        {"items":[{"img","tab","label","sub"}], "sides":true}
     compare       two registered pictures with a divider                 {"a","b","la","lb"}
     find          "find it yourself" on a picture                        {"img","q","targets":[{"x","y","r","label"}]}
     quiz          the questions in pack.quiz                             {"n":10}
     chart         pack.charts[key] (SVG text or chart data), a flowsheet, or data given here     {"key"} | {"flow"} | {"data":{…}}
                   short form: <div class="chart" data-chart="key"></div>
     inlineviewer  a scrollable scan on the slide (engine/viewer.js)      {"study","series","plane","world","win","zoom","height","cap","steps":[{…}]}
   Chart data (also used by flowsheets): kind "line", "bars", "forest" or "stack"; see docs/ENGINE.md.
   Each mount sets el.__api = { steps, setStep(n), destroy() }. Class prefix wm-. */
(function(){
"use strict";
const LIST = window.WIDGETS = window.WIDGETS || [];
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const still = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CON = () => window.CONSULT || { pack: {}, img: k => k, T: esc, H: s => s };
const imgOf = k => CON().img(k) || (/[./]/.test(k || "") ? k : "");
const metaOf = k => ((CON().pack.images || {})[k] || {}).px || null;
const f1 = n => String(Math.round(n * 10) / 10);

const CSS = `
.wm{font-family:Arial,Helvetica,sans-serif;line-height:1.35;color:var(--nv-ink,#1A1A1A)}
.wm button{font:inherit;border:1.5px solid var(--nv-hair,#C8C2B4);background:#fff;color:var(--nv-navy,#0F2B4C);border-radius:2px;cursor:pointer}
.wm button:focus-visible,.wm input:focus-visible,.wm li:focus-visible{outline:2px solid var(--nv-blue,#0072B2);outline-offset:2px}
.wm button[aria-pressed=true]{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}
.wm-frame{position:relative;width:100%;background:#000;overflow:hidden}
.wm-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .45s ease;transform-origin:0 0}
.wm-frame img.on{opacity:1}.wm-frame img.zooming{transition:transform .9s cubic-bezier(.4,0,.2,1),opacity .45s ease}
.wm-frame svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wm-lab,.wm-side{position:absolute;color:#fff;font-weight:700;text-shadow:0 0 5px rgba(0,0,0,.95),0 0 2px rgba(0,0,0,.9);pointer-events:none}
.wm-lab{left:.7em;top:.55em;font-size:1.05em}.wm-lab.r{left:auto;right:.7em;text-align:right}.wm-lab small{display:block;font-weight:400;font-size:.8em;margin-top:.15em}
.wm-side{bottom:.5em;font-size:.86em}.wm-side.r{left:.7em}.wm-side.l{right:.7em}
.wm-miss{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#DCE2E8;padding:2em;text-align:center}
.wm-tabs{display:flex;gap:.25em;margin-top:.45em}.wm-tabs button{font-size:.76em;padding:.3em .4em;white-space:nowrap;flex:1 1 auto}
.wm-cmp .b{position:absolute;inset:0;overflow:hidden}.wm-cmp .b img{opacity:1}.wm-cmp img{opacity:1;transition:none}.wm-cmp .bar{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff}
.wm-cmp input{width:100%;margin:.5em 0 0;accent-color:var(--nv-navy,#0F2B4C)}
.wm-find .wm-frame{cursor:crosshair}.wm-find img{opacity:1}.wm-find .ans{opacity:0;transition:opacity .4s ease}.wm-find.shown .ans{opacity:1}
.wm-row{display:flex;align-items:center;gap:.8em;margin-top:.55em;min-height:2em}.wm-row p{margin:0;flex:1}.wm-row button{padding:.35em .8em;font-size:.86em}
.wm-iv{position:relative;background:#000}.wm p.wm-cap{margin:.5em 0 0;min-height:1.35em;color:var(--nv-muted,#525C68);font-size:.92em}
.wm-quiz .n{color:var(--nv-muted,#525C68);font-size:.86em;margin:0 0 .3em}.wm-quiz .q{font-weight:700;font-size:1.12em;line-height:1.3;margin:0 0 .6em;min-height:2.6em}
.wm-quiz ol{list-style:none;margin:0;padding:0;border-top:3px solid var(--nv-navy,#0F2B4C);border-bottom:3px solid var(--nv-navy,#0F2B4C)}
.wm-quiz li{display:grid;grid-template-columns:2em minmax(0,1fr) 1.4em;padding:.5em .2em;border-top:1.5px solid var(--nv-hair,#C8C2B4);cursor:pointer;margin:0}
.wm-quiz li:first-child{border-top:0}.wm-quiz li b{font-family:Georgia,"Times New Roman",serif;color:var(--nv-muted,#525C68)}.wm-quiz li.sel{background:var(--nv-band,#ECE8DD)}
.wm-quiz.shown li{color:var(--nv-g3,#8A99A8);cursor:default}.wm-quiz.shown li b{color:var(--nv-g2,#B9C3CE)}.wm-quiz.shown li.ok,.wm-quiz.shown li.ok b{color:var(--nv-navy,#0F2B4C);font-weight:700}.wm-quiz.shown li.ok::after{content:"✓"}
.wm-quiz .why{min-height:2.7em;margin:.6em 0;font-size:.95em}.wm-quiz .ctl{display:flex;align-items:center;gap:.6em}.wm-quiz .ctl button{padding:.4em .9em;font-size:.9em}.wm-quiz .ctl button.main{background:var(--nv-navy,#0F2B4C);border-color:var(--nv-navy,#0F2B4C);color:#fff}.wm-quiz .ctl span{color:var(--nv-muted,#525C68);font-size:.86em}
.cc{display:block;width:100%;height:auto;overflow:visible}.cc text{font-family:Arial,Helvetica,sans-serif;fill:var(--cc-ink,#1A1A1A)}.cc .m{fill:var(--cc-muted,#525C68)}.cc .b{font-weight:700}.cc .w{fill:#fff}
.cc .ax{stroke:var(--cc-hair,#C8C2B4);stroke-width:1.5;fill:none}.cc .grid{stroke:var(--cc-hair,#C8C2B4);stroke-width:1;opacity:.6}.cc .band{fill:var(--cc-band,#DCE2E8);opacity:.55}.cc .ci{stroke:var(--cc-ink,#1A1A1A);stroke-width:2;fill:none}.cc .cih{stroke:var(--cc-paper,#F5F2EB);stroke-width:6;fill:none}
.cc-x{transform-origin:0 0;animation:cc-x .6s cubic-bezier(.22,1,.36,1) both}.cc-d{stroke-dasharray:1 1;animation:cc-d .8s cubic-bezier(.4,0,.2,1) both}
@keyframes cc-x{from{transform:scaleX(0)}to{transform:none}}@keyframes cc-d{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.frag:not(.on) .cc-x,.frag:not(.on) .cc-d{animation:none}
@media (prefers-reduced-motion:reduce){.wm-frame img,.wm-frame img.zooming,.wm-find .ans{transition:none}.cc-x,.cc-d{animation:none}}`;
function css(){ if (document.getElementById("wm-css")) return; const s = document.createElement("style"); s.id = "wm-css"; s.textContent = CSS; document.head.appendChild(s); }
/* listeners of one widget, removed by destroy() */
function bag(el){ const off = []; return { on(t, ev, fn, o){ t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); }, destroy(){ off.forEach(f => f()); el.innerHTML = ""; } }; }
/* where the picture sits inside a frame of w x h (object-fit: contain), in the frame's own units */
const fitIn = (m, w, h) => { const s = Math.min(w / m.w, h / m.h); return { s, ox: (w - m.w * s) / 2, oy: (h - m.h * s) / 2 }; };
const sideLabels = on => on === false ? "" : `<span class="wm-side r">R</span><span class="wm-side l">L</span>`;

/* ---------- seq: one picture at a time; the arrow points at images[key].px.x, y; a closer crop of the same picture zooms in */
function mountSeq(el, o){
  const I = o.items || [], b = bag(el), ratio = o.ratio || 1; if (!I.length) return;
  el.innerHTML = `<div class="wm wm-seq"><div class="wm-frame" role="img" aria-label="${esc(o.aria || "Scan of the patient, one picture at a time")}" style="aspect-ratio:${ratio}"><img alt=""><img alt=""><svg viewBox="0 0 ${f1(100 * ratio)} 100"></svg><div class="wm-lab"></div>${sideLabels(o.sides)}</div>${I.length > 1 ? `<div class="wm-tabs">${I.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(s.tab || s.label || i + 1)}</button>`).join("")}</div>` : ""}</div>`;
  const fr = el.querySelector(".wm-frame"), im = fr.querySelectorAll("img"), svg = fr.querySelector("svg"), lab = fr.querySelector(".wm-lab"); let cur = -1, top = 0, timer = 0;
  I.forEach(s => { const p = new Image(); p.src = imgOf(s.img); });                                   /* preload */
  function arrow(s){
    const m = metaOf(s.img); svg.innerHTML = ""; if (!m || m.x == null || s.arrow === false) return;
    const F = fitIn(m, 100 * ratio, 100), d = s.dir || [-1, -1], L = Math.hypot(d[0], d[1]) || 1, ux = d[0] / L, uy = d[1] / L, x = F.ox + m.x * F.s, y = F.oy + m.y * F.s, near = s.gap || 4.4, far = near + (s.len || 13), hx = x + ux * near, hy = y + uy * near;
    const wing = a => { const c = Math.cos(a), q = Math.sin(a); return f1(hx + (ux * c - uy * q) * 3) + "," + f1(hy + (ux * q + uy * c) * 3); };
    svg.innerHTML = `<g stroke="#fff" stroke-width=".5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="${f1(x + ux * far)}" y1="${f1(y + uy * far)}" x2="${f1(hx)}" y2="${f1(hy)}"/><polyline points="${wing(0.45)} ${f1(hx)},${f1(hy)} ${wing(-0.45)}"/></g>`;
  }
  function show(i, instant){
    i = clamp(Math.round(i) || 0, 0, I.length - 1); if (i === cur) return; const s = I[i], src = imgOf(s.img), was = I[cur]; cur = i;
    el.querySelectorAll(".wm-tabs button").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.i === i)));
    lab.innerHTML = esc(s.label) + (s.sub ? `<small>${esc(s.sub)}</small>` : ""); clearTimeout(timer); const miss = fr.querySelector(".wm-miss"); if (miss) miss.remove();
    const a = im[top], n = im[1 - top], m0 = was && metaOf(was.img), m1 = metaOf(s.img);
    if (!src){ im.forEach(x => x.classList.remove("on")); svg.innerHTML = ""; fr.insertAdjacentHTML("beforeend", `<div class="wm-miss">This picture is not in this copy.</div>`); return; }
    const swap = () => { n.src = src; n.style.transform = ""; n.classList.remove("zooming"); n.classList.add("on"); a.classList.remove("on"); top = 1 - top; arrow(s); };
    if (m0 && m1 && m0.mm && m1.mm && m0.x != null && m1.x != null && was.label === s.label && m1.w * m1.mm < 0.7 * m0.w * m0.mm && !instant && !still()){
      const W = fr.clientWidth, Hh = fr.clientHeight, F0 = fitIn(m0, W, Hh), F1 = fitIn(m1, W, Hh), k = F1.s * m0.mm / (F0.s * m1.mm), tx = F1.ox + m1.x * F1.s - (F0.ox + m0.x * F0.s) * k, ty = F1.oy + m1.y * F1.s - (F0.oy + m0.y * F0.s) * k;
      svg.innerHTML = ""; a.classList.add("zooming"); a.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
      timer = setTimeout(() => { swap(); timer = setTimeout(() => { a.classList.remove("zooming"); a.style.transform = ""; }, 500); }, 920); return;
    }
    a.classList.remove("zooming"); a.style.transform = ""; swap();
  }
  b.on(el, "click", e => { const x = e.target.closest(".wm-tabs button"); if (x){ e.stopPropagation(); show(+x.dataset.i); } });
  el.__api = { steps: I.length - 1, setStep: n => show(n), destroy(){ clearTimeout(timer); b.destroy(); } }; show(0, true);
}

/* ---------- compare: picture b wipes over picture a (same size and position) */
function mountCompare(el, o){
  const b = bag(el), m = metaOf(o.a) || metaOf(o.b), ratio = o.ratio || (m ? m.w / m.h : 1);
  el.innerHTML = `<div class="wm wm-cmp"><div class="wm-frame" style="aspect-ratio:${ratio}"><img src="${esc(imgOf(o.a))}" alt="${esc(o.la || "First picture")}"><div class="b"><img src="${esc(imgOf(o.b))}" alt="${esc(o.lb || "Second picture")}"></div><div class="bar"></div><div class="wm-lab">${esc(o.la)}</div><div class="wm-lab r">${esc(o.lb)}</div>${sideLabels(o.sides)}</div><input type="range" min="0" max="100" value="100" aria-label="Move the divider between the two pictures"></div>`;
  const B = el.querySelector(".b"), bar = el.querySelector(".bar"), r = el.querySelector("input"), L = el.querySelectorAll(".wm-lab"); let v = 100, raf = 0;
  const put = x => { v = x; B.style.clipPath = `inset(0 0 0 ${x}%)`; bar.style.left = x + "%"; bar.style.opacity = x > 0 && x < 100 ? 1 : 0; r.value = x; L[0].style.opacity = x > 14 ? 1 : 0; L[1].style.opacity = x < 86 ? 1 : 0; };
  const to = x => { cancelAnimationFrame(raf); if (still()) return put(x); const a = v, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 700), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; put(a + (x - a) * e); if (k < 1 && el.isConnected) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  b.on(r, "input", () => { cancelAnimationFrame(raf); put(+r.value); }); put(100);
  el.__api = { steps: 2, setStep: n => to([100, 50, 0][clamp(n, 0, 2)]), destroy(){ cancelAnimationFrame(raf); b.destroy(); } };
}

/* ---------- find: the room points at the picture first, then the answer appears. x, y, r in picture pixels */
function mountFind(el, o){
  const b = bag(el), m = metaOf(o.img) || { w: 1000, h: 1000 }, w = o.w || m.w, h = o.h || m.h, TG = o.targets || (m.x != null ? [{ x: m.x, y: m.y, r: w * .06 }] : []), sw = w / 260; let mark = null, n = 0;
  el.innerHTML = `<div class="wm wm-find"><div class="wm-frame" style="aspect-ratio:${w / h}"><img src="${esc(imgOf(o.img))}" alt="${esc(o.aria || "Scan of the patient")}"><svg viewBox="0 0 ${w} ${h}" fill="none" stroke-width="${f1(sw)}"><g class="mk"></g><g class="ans">${TG.map(t => `<circle cx="${t.x}" cy="${t.y}" r="${t.r || w * .05}" stroke="#B81D24" stroke-width="${f1(sw * 1.6)}"/>`).join("")}${TG.map(t => t.label ? `<text x="${t.x + (t.r || w * .05) + sw * 5}" y="${t.y + sw * 4}" fill="#fff" stroke="#000" stroke-width="${f1(sw * 1.2)}" paint-order="stroke" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${f1(o.size || w / 34)}">${esc(t.label)}</text>` : "").join("")}</g></svg>${o.label ? `<div class="wm-lab">${esc(o.label)}</div>` : ""}${sideLabels(o.sides)}</div><div class="wm-row"><p aria-live="polite"></p><button type="button">Show it</button></div></div>`;
  const root = el.firstChild, fr = el.querySelector(".wm-frame"), g = el.querySelector(".mk"), p = el.querySelector("p"), bt = el.querySelector("button");
  function draw(){
    root.classList.toggle("shown", n > 0); bt.textContent = n ? "Hide it" : "Show it";
    g.innerHTML = mark ? `<circle cx="${f1(mark[0])}" cy="${f1(mark[1])}" r="${f1(w * .022)}" stroke="#fff"/><path d="M${f1(mark[0])} ${f1(mark[1] - w * .035)}v${f1(w * .024)}M${f1(mark[0])} ${f1(mark[1] + w * .011)}v${f1(w * .024)}M${f1(mark[0] - w * .035)} ${f1(mark[1])}h${f1(w * .024)}M${f1(mark[0] + w * .011)} ${f1(mark[1])}h${f1(w * .024)}" stroke="#fff"/>` : "";
    const hit = mark && TG.some(t => Math.hypot(mark[0] - t.x, mark[1] - t.y) <= (t.r || w * .05) * 1.35);
    p.textContent = !n ? (o.q || "Where is it? Click on the picture.") : (mark ? (hit ? "You found it. " : "Not there. ") : "") + (o.answer || "");
  }
  b.on(fr, "click", e => { e.stopPropagation(); if (n) return; const r = fr.getBoundingClientRect(); mark = [(e.clientX - r.left) / r.width * w, (e.clientY - r.top) / r.height * h]; draw(); });
  b.on(bt, "click", e => { e.stopPropagation(); n = n ? 0 : 1; draw(); });
  el.__api = { steps: 1, setStep(k){ n = clamp(k, 0, 1); draw(); }, destroy: b.destroy }; draw();
}

/* ---------- quiz: pack.quiz, two steps per question (question, answer) */
const WORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
function mountQuiz(el, o){
  const C = CON(), Q = (C.pack.quiz || []).slice(0, o.n || 99), b = bag(el), T = C.T || esc; let k = -1, shown = false, sel = -1, right = 0, done = {};
  function draw(){
    if (k < 0){ el.innerHTML = `<div class="wm wm-quiz"><p class="n">On this screen</p><p class="q">${WORD[Q.length] ? WORD[Q.length][0].toUpperCase() + WORD[Q.length].slice(1) : Q.length} questions, by show of fingers.</p><div class="ctl"><button type="button" class="main" data-q="1">Start here</button><span>One finger for A, two for B, three for C, four for D.</span></div></div>`; return; }
    const x = Q[k], n = Object.keys(done).length;
    el.innerHTML = `<div class="wm wm-quiz${shown ? " shown" : ""}"><p class="n">Question ${k + 1} of ${Q.length}${n ? ` · ${right} of ${n} right so far` : ""}</p><p class="q">${T(x.q)}</p><ol>${x.a.map((a, i) => `<li data-i="${i}" tabindex="${shown ? -1 : 0}" class="${i === x.c ? "ok" : ""}${i === sel ? " sel" : ""}"><b>${"ABCDEF"[i]}</b><span>${T(a)}</span></li>`).join("")}</ol><p class="why" aria-live="polite">${shown ? T(x.why) : ""}</p>
    <div class="ctl">${shown ? (k < Q.length - 1 ? `<button type="button" class="main" data-q="1">Next question</button>` : `<span>End of the quiz.</span>`) : `<button type="button" class="main" data-q="1">Show the answer</button>`}<button type="button" data-q="-1">Back</button></div></div>`;
  }
  const pos = () => k < 0 ? 0 : k * 2 + 1 + (shown ? 1 : 0);
  function set(n){ n = clamp(n, 0, Q.length * 2); if (n === pos()) return; const s0 = shown, k0 = k; if (!n){ k = -1; shown = false; } else { k = Math.floor((n - 1) / 2); shown = (n - 1) % 2 === 1; }
    if (shown && k === k0 && !s0 && sel >= 0 && done[k] == null){ done[k] = sel === Q[k].c; if (done[k]) right++; } if (k !== k0) sel = -1; draw(); }
  b.on(el, "click", e => { const x = e.target.closest("[data-q]"), li = e.target.closest("li[data-i]"); if (x){ e.stopPropagation(); return set(pos() + +x.dataset.q); } if (li && !shown){ e.stopPropagation(); if (sel === +li.dataset.i) return set(pos() + 1); sel = +li.dataset.i; draw(); const y = el.querySelector("li.sel"); if (y) y.focus({ preventScroll: true }); } });
  el.__api = { steps: Q.length * 2, setStep: set, destroy: b.destroy }; draw();
}

/* ---------- charts from data. d.kind: line, bars, forest, stack. Sizes are slide pixels (760 wide) */
const COL = ["#0F2B4C", "#0072B2", "#8A99A8", "#4BA1D4", "#AE7EB8", "#3B5B7C"], HL = "#B81D24";
const color = (c, i) => c === "crimson" ? HL : { navy: COL[0], blue: COL[1], grey: COL[2], sky: COL[3], lavender: COL[4], slate: COL[5] }[c] || c || COL[i % COL.length];
function ticks(a, z, n){ const s0 = (z - a) / (n || 4) || 1, p = Math.pow(10, Math.floor(Math.log10(s0))), s = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= s0 - 1e-9), out = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= z + 1e-9; v += s) out.push(+v.toFixed(10)); return out; }
const txt = (x, y, s, cls, at) => `<text x="${f1(x)}" y="${f1(y)}" class="${cls || ""}" ${at || ""}>${esc(s)}</text>`;
const wide = (s, fs, bold) => String(s == null ? "" : s).length * fs * (bold ? 0.585 : 0.53);
function wrap(s, max, fs){ const out = [""]; String(s == null ? "" : s).split(/\s+/).forEach(w => { const l = out[out.length - 1]; if (l && wide(l + " " + w, fs) > max) out.push(w); else out[out.length - 1] = l ? l + " " + w : w; }); return out; }
const svgOf = (W, H, fs, title, body) => `<svg class="cc" viewBox="0 0 ${W} ${Math.round(H)}" font-size="${fs}" role="img" aria-label="${esc(title || "Chart")}">${body}</svg>`;
const K = {
  line(d, o){
    const app = o.app !== false, W = d.w || 760, fs = d.fs || (app ? 14 : 20), S = d.series || [], num = (d.x || []).every(v => typeof v === "number"), all = [].concat(...S.map(s => s.y)).filter(v => v != null).concat(...(d.bands || []).map(b => [b.from, b.to].filter(v => v != null)));
    let y0 = d.yMin != null ? d.yMin : Math.min(...all), y1 = d.yMax != null ? d.yMax : Math.max(...all); if (y0 === y1){ y0 -= 1; y1 += 1; } const pad = (y1 - y0) * .06; if (d.yMin == null) y0 -= pad; if (d.yMax == null) y1 += pad;
    const ends = S.map(s => { const i = s.y.reduce((a, v, j) => v != null ? j : a, 0); return s.name + (s.y[i] != null && d.values !== false ? " " + s.y[i] : ""); }), mr = Math.max(...ends.map(e => wide(e, fs, 1))) + 18, TY = ticks(y0, y1, 4), ml = Math.max(...TY.map(t => wide(t, fs))) + 14, mt = fs + (d.ylab || d.unit ? fs * 1.5 : 4), H = d.h || (app ? 240 : 340), mb = fs * (d.xlab ? 3.2 : 2), pw = W - ml - mr, ph = H - mt - mb;
    const x0 = num ? Math.min(...d.x) : 0, x1 = num ? Math.max(...d.x) : Math.max(1, d.x.length - 1), X = i => ml + ((num ? d.x[i] : i) - x0) / (x1 - x0 || 1) * pw, XV = v => ml + ((num ? v : d.x.indexOf(v)) - x0) / (x1 - x0 || 1) * pw, Y = v => mt + (y1 - v) / (y1 - y0) * ph;
    let b = (d.bands || []).map(k => { const a = Y(k.to != null ? Math.min(k.to, y1) : y1), z = Y(k.from != null ? Math.max(k.from, y0) : y0); return `<rect x="${f1(ml)}" y="${f1(a)}" width="${f1(pw)}" height="${f1(z - a)}" class="band"/>` + (k.label ? txt(ml + 8, z - 7, k.label, "m") : ""); }).join("");
    b += TY.map(t => `<path d="M${f1(ml)} ${f1(Y(t))}h${f1(pw)}" class="grid"/>` + txt(ml - 8, Y(t) + fs * .35, t, "m", 'text-anchor="end"')).join("") + (d.ylab || d.unit ? txt(0, fs, [d.ylab, d.unit].filter(Boolean).join(", "), "m") : "");
    const every = Math.ceil(Math.max(...d.x.map(v => wide(v, fs))) * 1.25 * d.x.length / pw) || 1; b += d.x.map((v, i) => i % every ? "" : txt(X(i), mt + ph + fs * 1.45, v, "m", 'text-anchor="middle"')).join("") + `<path d="M${f1(ml)} ${f1(mt + ph)}h${f1(pw)}" class="ax"/>` + (d.xlab ? txt(ml + pw / 2, H - 4, d.xlab, "m", 'text-anchor="middle"') : "");
    b += (d.marks || []).map(k => { const x = XV(k.x), e = x > ml + pw * .6; return `<path d="M${f1(x)} ${f1(mt)}V${f1(mt + ph)}" class="ax" stroke-dasharray="4 4"/>` + txt(x + (e ? -6 : 6), mt + fs * .9, k.label, "", e ? 'text-anchor="end"' : ""); }).join("");
    b += S.map((s, i) => { const c = color(s.color, i); let p = "", pen = false; s.y.forEach((v, j) => { if (v == null){ pen = false; return; } p += (pen ? "L" : "M") + f1(X(j)) + " " + f1(Y(v)); pen = true; }); return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${app ? 2.5 : 3}" stroke-linejoin="round" ${s.dash ? 'stroke-dasharray="6 5"' : 'pathLength="1" class="cc-d"'}/>` + s.y.map((v, j) => v == null ? "" : `<circle cx="${f1(X(j))}" cy="${f1(Y(v))}" r="${app ? 3.2 : 4}" fill="${c}"/>`).join(""); }).join("");
    const L = S.map((s, i) => { const j = s.y.reduce((a, v, q) => v != null ? q : a, 0); return { i, x: X(j) + 10, y: Y(s.y[j]) + fs * .35 }; }).sort((p, q) => p.y - q.y); L.forEach((p, i) => { if (i && p.y < L[i - 1].y + fs * 1.15) p.y = L[i - 1].y + fs * 1.15; });
    b += L.map(p => txt(Math.max(p.x, ml + pw + 10), p.y, ends[p.i], "b", `style="fill:${color(S[p.i].color, p.i)}"`)).join("");
    return svgOf(W, H, fs, o.title || d.title, b);
  },
  bars(d, o){                                                                   /* rows: name, v, lo, hi, text, hl */
    const W = d.w || 760, fs = d.fs || 20, R = d.rows || [], mx = d.max || Math.max(...R.map(r => r.hi != null ? r.hi : r.v)) * 1.02 || 1, u = d.unit || "", lab = r => r.text || r.v + u, ml = d.left || Math.min(W * .42, Math.max(...R.map(r => wide(r.name, fs))) + 18), mr = Math.max(...R.map(r => wide(lab(r), fs, 1))) + 16, pw = W - ml - mr, rows = R.map(r => wrap(r.name, ml - 16, fs)); let y = 4, b = "";
    R.forEach((r, i) => { const h = Math.max(fs * 1.5, rows[i].length * fs * 1.2), c = r.hl ? HL : color(r.color || "navy", 0), w = r.v / mx * pw, e = r.hi != null ? r.hi / mx * pw : w, m = y + h / 2;
      b += rows[i].map((t, j) => txt(ml - 12, m + fs * .35 + (j - (rows[i].length - 1) / 2) * fs * 1.2, t, r.hl ? "b" : "", 'text-anchor="end"')).join("") + `<g transform="translate(${f1(ml)} ${f1(m - fs * .62)})"><rect class="cc-x" width="${f1(Math.max(1.5, w))}" height="${f1(fs * 1.24)}" fill="${c}"/></g>` + (r.lo != null && r.hi != null ? ["cih", "ci"].map(c1 => `<path class="${c1}" d="M${f1(ml + r.lo / mx * pw)} ${f1(m)}H${f1(ml + e)}M${f1(ml + r.lo / mx * pw)} ${f1(m - 6)}v12M${f1(ml + e)} ${f1(m - 6)}v12"/>`).join("") : "") + txt(ml + e + 10, m + fs * .35, lab(r), "b"); y += h + fs * .5; });
    b += `<path class="ax" d="M${f1(ml)} 0V${f1(y - fs * .3)}"/>` + (d.xlab ? txt(ml, y + fs, d.xlab, "m") : ""); return svgOf(W, y + (d.xlab ? fs * 1.5 : 0), fs, o.title || d.title, b);
  },
  forest(d, o){                                                                 /* rows: name, v, lo, hi, text, hl · log scale when d.log · d.ref = line of no effect */
    const W = d.w || 760, fs = d.fs || 20, R = d.rows || [], g = d.log ? Math.log : x => x, ref = d.ref != null ? d.ref : d.log ? 1 : 0, vals = [].concat(...R.map(r => [r.lo, r.hi, r.v])).filter(v => v != null).concat([ref]), lo = d.min != null ? d.min : Math.min(...vals), hi = d.max != null ? d.max : Math.max(...vals), a = g(lo), z = g(hi), pd = (z - a) * .05, lab = r => r.text || `${r.v} (${r.lo} to ${r.hi})`;
    const ml = d.left || Math.min(W * .4, Math.max(...R.map(r => wide(r.name, fs))) + 18), mr = Math.max(...R.map(r => wide(lab(r), fs, 1))) + 20, pw = W - ml - mr, X = v => ml + (g(clamp(v, Math.min(lo, hi), hi)) - a + pd) / (z - a + 2 * pd) * pw, rh = fs * 2.1, H0 = 6 + R.length * rh, TT = d.ticks || (d.log ? [.1, .2, .25, .5, 1, 2, 4, 5, 10, 20].filter(t => t >= lo * .98 && t <= hi * 1.02) : ticks(lo, hi, 4));
    let b = `<path class="ax" d="M${f1(X(ref))} 0V${f1(H0)}" stroke-dasharray="4 4"/><path class="ax" d="M${f1(ml)} ${f1(H0)}h${f1(pw)}"/>` + TT.map(t => `<path class="ax" d="M${f1(X(t))} ${f1(H0)}v6"/>` + txt(X(t), H0 + fs * 1.4, t, "m", 'text-anchor="middle"')).join("");
    R.forEach((r, i) => { const y = 6 + rh * (i + .5), c = r.hl ? HL : COL[0]; b += wrap(r.name, ml - 16, fs).map((t, j, q) => txt(ml - 12, y + fs * .35 + (j - (q.length - 1) / 2) * fs * 1.1, t, r.hl ? "b" : "", 'text-anchor="end"')).join("") + `<path d="M${f1(X(r.lo))} ${f1(y)}H${f1(X(r.hi))}" stroke="${c}" stroke-width="3" fill="none"/><rect x="${f1(X(r.v) - 6)}" y="${f1(y - 6)}" width="12" height="12" fill="${c}"/>` + txt(W, y + fs * .35, lab(r), "b", 'text-anchor="end"'); });
    const low = H0 + fs * 2.9, eL = Math.max(X(ref) - 14, d.favL ? wide("← " + d.favL, fs) : 0); if (d.favL) b += txt(eL, low, "← " + d.favL, "m", 'text-anchor="end"'); if (d.favR) b += txt(Math.max(X(ref) + 14, eL + 28), low, d.favR + " →", "m"); if (d.xlab) b += txt(ml + pw / 2, low + (d.favL || d.favR ? fs * 1.4 : 0), d.xlab, "m", 'text-anchor="middle"');
    return svgOf(W, H0 + fs * (1.8 + (d.favL || d.favR ? 1.5 : 0) + (d.xlab ? 1.4 : 0)), fs, o.title || d.title, b);
  },
  stack(d, o){                                                                  /* 100% bars, for example modified Rankin scores: cats, rows [{ name, v: […] }], cut = categories counted as good */
    const W = d.w || 760, fs = d.fs || 20, R = d.rows || [], C = d.cats || [], ml = d.left || Math.min(W * .32, Math.max(...R.map(r => wide(r.name, fs, 1))) + 18), pw = W - ml, bh = fs * 2.4, ramp = d.colors || (C.length > 5 ? ["#0F2B4C", "#0072B2", "#4BA1D4", "#B9C3CE", "#8A99A8", "#525C68", "#B81D24"] : COL); let y = fs * 1.8, b = "", prev = null;
    R.forEach((r, i) => { const tot = r.v.reduce((p, q) => p + q, 0) || 1; let x = ml, cut = 0; b += wrap(r.name, ml - 16, fs).map((t, j, q) => txt(ml - 12, y + bh / 2 + fs * .35 + (j - (q.length - 1) / 2) * fs * 1.1, t, "b", 'text-anchor="end"')).join("");
      r.v.forEach((v, j) => { const w = v / tot * pw, dark = !/^#(4BA1D4|B9C3CE|DCE2E8|8A99A8)$/i.test(ramp[j % ramp.length]); if (v) b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w - 1.5))}" height="${f1(bh)}" fill="${ramp[j % ramp.length]}"/>` + (w > wide(v, fs) + 6 ? txt(x + w / 2, y + bh / 2 + fs * .35, v, dark ? "w" : "", 'text-anchor="middle"') : "") + (i === 0 && w > 10 ? txt(x + w / 2, y - fs * .5, C[j], "m", 'text-anchor="middle"') : ""); x += w; if (j < (d.cut || 0)) cut = x; });
      if (d.cut && prev != null) b += `<path class="ci" d="M${f1(prev)} ${f1(y - fs * .9)}L${f1(cut)} ${f1(y)}"/>`; prev = d.cut ? cut : null; y += bh + fs * .9; });
    if (d.xlab) b += txt(ml, y + fs * .4, d.xlab, "m"); return svgOf(W, y + (d.xlab ? fs * .8 : -fs * .6), fs, o.title || d.title, b);
  }
};
const draw = (d, o) => { css(); if (typeof d === "string") return d; return (K[d && d.kind] || K.line)(d, o || {}); };
window.ConsultCharts = { draw, line: (d, o) => { css(); return K.line(d, o || {}); }, kinds: Object.keys(K) };
function mountChart(el, o){
  const P = CON().pack, d = o.data || (o.flow ? (((P.flowsheets || []).find(f => f.id === o.flow) || {}).chart) : (P.charts || {})[o.key]);
  try { el.innerHTML = d ? draw(d, Object.assign({ app: false }, o)) : `<p class="anim-missing">Chart not found: ${esc(o.key || o.flow || "")}</p>`; } catch(e){ console.error(e); el.innerHTML = `<p class="anim-missing">This chart could not be drawn.</p>`; }
  el.__api = { steps: 0, setStep(){}, destroy(){ el.innerHTML = ""; } };
}

/* ---------- inlineviewer: a real scan on the slide. Takes every option of ConsultViewer.mountInline, here or per step; a step is "these options, with these changes" */
function mountInline(el, o){
  const V = window.ConsultViewer, S = o.steps || [], tall = o.height || (el.closest(".slide") ? 560 : 420); let h = null, cur = -1, was = {};
  if (!V || !V.mountInline){ el.innerHTML = o.img ? `<div class="wm"><img src="${esc(imgOf(o.img))}" alt="" style="width:100%;display:block"></div>` : `<p class="anim-missing">The image viewer is not available in this copy.</p>`; el.__api = { steps: 0, setStep(){}, destroy(){ el.innerHTML = ""; } }; return; }
  const hasCap = !!o.cap || S.some(x => x.cap); el.innerHTML = `<div class="wm"><div class="wm-iv" style="height:${+tall || 560}px"></div>${hasCap ? '<p class="wm-cap" aria-live="polite"></p>' : ""}</div>`;
  const box = el.querySelector(".wm-iv"), cap = el.querySelector(".wm-cap"), off = () => { if (h && h.destroy) try { h.destroy(); } catch(e){ console.error(e); } h = null; box.innerHTML = ""; };
  function set(n){
    n = clamp(n, 0, S.length); if (n === cur) return; cur = n; const a = Object.assign({}, o, S[n - 1], { pack: CON().pack, height: "100%" }); delete a.steps; delete a.img; delete a.cap;
    if (cap) cap.textContent = (S[n - 1] || {}).cap || o.cap || "";
    if (h && h.set && Object.keys(was).every(k => a[k] !== undefined)) h.set(a); else { off(); h = V.mountInline(box, a) || null; } was = a;
  }
  el.__api = { steps: S.length, setStep: set, get viewer(){ return h; }, destroy(){ off(); el.innerHTML = ""; } }; set(0);
}

const KIND = { seq: mountSeq, compare: mountCompare, find: mountFind, quiz: mountQuiz, chart: mountChart, inlineviewer: mountInline };
LIST.push(function mountAll(root){
  css();
  root.querySelectorAll("[data-chart]").forEach(el => { if (!el.__api) mountChart(el, { key: el.dataset.chart }); });
  root.querySelectorAll("[data-anim]").forEach(el => { const f = KIND[el.dataset.anim]; if (!f || el.__api) return; let o = {}; try { o = JSON.parse(el.dataset.opts || "{}") || {}; } catch(e){ console.warn("data-opts is not valid JSON", el.dataset.opts); } f(el, o); });
});
})();
