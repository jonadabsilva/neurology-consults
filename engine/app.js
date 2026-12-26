/* app.js : the consult engine. Generic code only; everything about a patient comes from its case pack (docs/FORMAT.md, docs/ENGINE.md).
   Parts: 1 core (packs, citations, orders, probabilities; no DOM, also usable from Node) · 2 loader, routes, list · 3 one running case.
   Public: window.CASEPACK(pack), window.ConsultApp, window.CONSULT (the open case, for widgets). */
(function(){
"use strict";
const W = typeof window !== "undefined" ? window : globalThis;
const DOC = typeof document !== "undefined" && document.createElement ? document : null;

/* ================================================================ 1. core */
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const has = (a, x) => Array.isArray(a) && a.indexOf(x) >= 0;
const arr = x => x == null ? [] : Array.isArray(x) ? x : [x];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const tog = (a, x) => { const i = a.indexOf(x); if (i >= 0) a.splice(i, 1); else a.push(x); };
const byId = a => Object.fromEntries(arr(a).map(x => [x.id, x]));
const cap1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const stripTags = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "");

/* ---- case packs: calls with the same id are merged key by key */
const RAW = W.PACKS = W.PACKS || {};
const ONE_DEEPER = ["images", "studies", "refs", "charts", "clips", "tables"], APPEND = ["credits", "provenance"];
W.CASEPACK = function(p){
  if (!p || !p.id){ console.warn("CASEPACK: a pack without an id was ignored"); return; }
  const r = RAW[p.id] = RAW[p.id] || { id: p.id };
  Object.keys(p).forEach(k => {
    const v = p[k]; if (k === "id" || v === undefined) return;
    if (k === "orders"){
      const o = r.orders = Object.assign({}, r.orders);
      Object.keys(v).forEach(j => { o[j] = j === "items" ? Object.assign({}, o.items, v.items) : j === "extra" ? arr(o.extra).concat(v.extra) : v[j]; });
    }
    else if (has(ONE_DEEPER, k)) r[k] = Object.assign({}, r[k], v);
    else if (has(APPEND, k)) r[k] = arr(r[k]).concat(v);
    else r[k] = v;
  });
};

/* ---- citations: [@Key] or [@Key1 @Key2], numbered in order of first appearance (slides, path, the rest) */
const RE_CITE = /\s*\[((?:@[^\s\]@,;]+[\s,;]*)+)\]/g;
const citeKeys = k => k.split(/[\s,;]+/).filter(Boolean).map(x => x.replace(/^@/, ""));
function walkText(v, fn){
  if (typeof v === "string") fn(v);
  else if (Array.isArray(v)) v.forEach(x => walkText(x, fn));
  else if (v && typeof v === "object") Object.keys(v).forEach(k => walkText(v[k], fn));
}
function numList(ns){                                                          /* 3,4,5,9 -> 3–5,9 */
  const s = [...new Set(ns)].sort((a, b) => a - b), out = [];
  for (let i = 0; i < s.length; i++){ let j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++; out.push(j - i >= 2 ? s[i] + "–" + s[j] : s.slice(i, j + 1).join(",")); i = j; }
  return out.join(",");
}
function refHTML(r){
  if (r.html) return r.html;
  const names = arr(r.au), a = names.slice(0, 3).join(", ") + ((r.n || names.length) > 3 ? ", et al" : "") || r.org || "";
  const loc = [r.y, r.v ? ";" + r.v + (r.i ? "(" + r.i + ")" : "") + (r.p ? ":" + r.p : "") : ""].join("");
  const link = r.doi ? `<a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">doi:${esc(r.doi)}</a>` : r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.url.replace(/^https?:\/\/(www\.)?/, ""))}</a>` : "";
  const id = r.pmid ? `<a href="https://pubmed.ncbi.nlm.nih.gov/${esc(r.pmid)}/" target="_blank" rel="noopener">PMID ${esc(r.pmid)}</a>` : "";
  return [a ? esc(a).replace(/\.?$/, ".") : "", esc(String(r.title || "").replace(/\.$/, "")) + ".", r.j ? `<i>${esc(r.j)}</i>.` : "", loc ? esc(loc) + "." : "", [link, id].filter(Boolean).join(" · ") + (link || id ? "." : ""), r.accessed ? `Accessed ${esc(r.accessed)}.` : "", r.note ? esc(r.note) : ""].filter(Boolean).join(" ");
}

/* ---- the case: a pack merged with the order catalog, ready to run */
const KINDS = { lab: 1, img: 1, bedside: 1, proc: 1, consult: 1, tx: 1, nursing: 1 };
function buildOrders(raw, cat, warn){
  const O = raw.orders || {}, items = O.items || {}, sx = /^m/i.test((raw.patient || {}).sex || "") ? "M" : "F";
  const pick = v => v && typeof v === "object" && !Array.isArray(v) && ("F" in v || "M" in v) ? (v[sx] != null ? v[sx] : v.F != null ? v.F : v.M) : v;       /* { F, M }: by sex */
  const row = r => { const x = r.map(pick); while (x.length < 4) x.push(""); return x; };
  const base = {}, out = {};
  arr(cat.items).forEach(c => { base[c.id] = c; });
  arr(O.extra).forEach(c => { base[c.id] = Object.assign({}, base[c.id], c); });
  Object.keys(items).forEach(id => { if (!base[id]){ base[id] = { id, cat: "other", kind: "lab", name: cap1(id.replace(/-/g, " ")) }; warn(`order "${id}" is not in the catalog and has no entry in orders.extra`); } });
  Object.keys(base).forEach(id => {
    const c = base[id], o = Object.assign({}, items[id]), def = pick(c.def) || {}, own = o.result || c.result;
    const res = Object.assign({}, own || { rows: def.rows, text: def.text, html: def.html, isDefault: true });
    if (res.rows) res.rows = res.rows.map(row); if (res.text != null) res.text = pick(res.text);
    const ci = c.interp || {}, oi = o.interp || {};
    out[id] = Object.assign({}, c, o, {
      syn: [o.syn, c.syn].filter(Boolean).join(" ") || undefined, id, name: o.name || c.name || id, kind: KINDS[o.kind || c.kind] ? (o.kind || c.kind) : "lab", cat: o.cat || c.cat || "other", cpt: arr(o.cpt || c.cpt), tat: o.tat || c.tat || "",
      med: o.med !== undefined ? o.med : c.med, chg: o.chg !== undefined ? o.chg : c.chg, own: !!items[id] || !!c.result, result: res,
      interp: { read: oi.read != null ? oi.read : pick(ci.read), means: oi.means != null ? oi.means : pick(ci.means), here: oi.here != null ? oi.here : ci.here, pre: oi.pre || ci.pre, byPhase: oi.byPhase }
    });
    out[id].kw = [out[id].name, c.syn, o.syn, ((arr(cat.cats).find(x => x.id === out[id].cat)) || {}).name, out[id].cpt.join(" "), id].filter(Boolean).join(" ").toLowerCase();
  });
  return out;
}
function buildCase(raw, cat, base){
  cat = cat || { cats: [], items: [], drg: {} };
  const notes = [], warn = m => { if (!has(notes, m)) notes.push(m); };
  const C = Object.assign({}, raw, { warnings: notes, alias: cat.alias || {} });
  C.base = base == null ? `cases/${raw.id}/` : base; C.rev = raw.rev || 1; C.row = raw.row || {};
  C.patient = Object.assign({ name: "Patient", age: "", sex: "" }, raw.patient);
  const pr = /^(he|she|they)$/i.test(C.patient.pronoun || "") ? C.patient.pronoun.toLowerCase() : /^m/i.test(C.patient.sex) ? "he" : /^f/i.test(C.patient.sex) ? "she" : "they";
  C.pro = { he: { sub: "he", obj: "him", pos: "his" }, she: { sub: "she", obj: "her", pos: "her" }, they: { sub: "they", obj: "them", pos: "their" } }[pr];
  C.phases = (arr(raw.phases).length ? raw.phases : [{ label: "Case" }]).map((p, i) => Object.assign({ sub: "", location: "", encounter: "", attending: "", when: "" }, p, { n: i + 1 }));
  C.N = C.phases.length;
  C.consult = raw.consult || {}; C.vitals = arr(raw.vitals); C.dxCodes = arr(raw.dxCodes); C.flowsheets = arr(raw.flowsheets);
  C.history = arr(raw.history); C.HX = byId(C.history);
  C.exam = arr(raw.exam); C.EXALL = [].concat(...C.exam.map(g => arr(g.items))); C.EXM = byId(C.EXALL); C.tables = raw.tables || {};
  /* now: { 3: { when, hx: [{ q, a }], ex: [{ m, f, abn }] } }: what the patient says and shows when somebody asks and examines again in that phase */
  /* one block or a list of blocks per phase; a later block may wait for a path step (after) */
  C.NOW = {}; Object.keys(raw.now || {}).forEach(k => { const n = +k; C.NOW[n] = (Array.isArray(raw.now[k]) ? raw.now[k] : [raw.now[k]]).map((b, j) => { const p = `now${n}${j ? "b" + (j + 1) : ""}`, when = b.when || (C.phases[n - 1] || {}).when || "", B1 = { n, j, when, after: b.after, lead: b.lead || "", hx: arr(b.hx).map((h, i) => Object.assign({ id: `${p}q${i + 1}`, now: n, at: when }, h)), ex: arr(b.ex).map((x, i) => Object.assign({ id: `${p}x${i + 1}`, now: n, at: when }, x)) }; Object.assign(C.HX, byId(B1.hx)); Object.assign(C.EXM, byId(B1.ex)); return B1; }); });
  /* a test whose name is the answer is not proposed before the last phase */
  C.quietRe = arr(raw.spoilers).length ? new RegExp(arr(raw.spoilers).map(w => String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i") : null; C.stops = arr(raw.stops).map((s, i) => Object.assign({ id: "stop" + (i + 1) }, s));
  /* orders */
  const O = raw.orders || {};
  C.ORD = buildOrders(raw, cat, warn);
  const known = (list, where) => arr(list).filter(id => { if (C.ORD[id]) return true; warn(`${where}: unknown order "${id}"`); return false; });
  C.resulted = known(O.resulted, "orders.resulted"); C.aliasOwn = raw.alias || {}; C.prefs = known(O.prefs, "orders.prefs");
  C.sets = arr(O.sets).map(s => Object.assign({}, s, { items: known(s.items, "order set " + s.id) }));
  const used = new Set(Object.values(C.ORD).map(o => o.cat));
  C.cats = arr(cat.cats).filter(c => used.has(c.id)); used.forEach(id => { if (!C.cats.some(c => c.id === id)) C.cats.push({ id, name: cap1(id) }); });
  C.CAT = Object.fromEntries(C.cats.map(c => [c.id, c.name]));
  /* the rest of the chart */
  C.notes = arr(raw.notes); C.recorded = raw.recorded; C.mar = arr(raw.mar); C.timeline = arr(raw.timeline); C.dispo = raw.dispo || null; C.dx = raw.dx || null;
  C.images = raw.images || {}; C.studies = raw.studies || {}; C.charts = raw.charts || {}; C.clips = raw.clips || {};
  /* a test on spinal fluid that the author did not write out waits for the needle like the others */
  const LP = C.ORD.lp; if (LP && LP.own) Object.values(C.ORD).forEach(o => { if (o.cat === "csf" && o.kind === "lab" && !o.own){ if (!has(arr((raw.cost || {}).team), "lp")){ o.early = "There is no spinal fluid to test. Nobody has done a lumbar puncture."; o.dry = true; } if (o.rphase == null) o.rphase = LP.rphase; if (!o.when && !(o.result || {}).when) o.when = LP.when || (LP.result || {}).when; } });
  C.path = arr(raw.path).map(s => Object.assign({}, s, { act: s.act || {} })); C.quiz = arr(raw.quiz); C.glossary = arr(raw.glossary); C.faq = arr(raw.faq);
  C.credits = [...new Set(arr(raw.credits))]; C.provenance = arr(raw.provenance);
  Object.values(C.ORD).forEach(o => Object.values((o.result || {}).byPhase || {}).forEach(l => { if (Array.isArray(l)) l.forEach(e => { if (e.after){ const k = C.path.findIndex(s => s.id === e.after); e.k = k < 0 ? null : k; } }); }));
  C.path.forEach(s => { const a = s.act; known(a.ord, "path " + s.id); known(a.release, "path " + s.id); arr(a.hold).forEach(h => known(h.ids, "path " + s.id));
    arr(a.hx).forEach(x => { if (!C.HX[x]) warn(`path ${s.id}: unknown history item "${x}"`); }); arr(a.ex).forEach(x => { if (!C.EXM[x]) warn(`path ${s.id}: unknown exam item "${x}"`); }); });
  /* cost */
  const K = raw.cost || {}, D = K.drg != null && cat.drg ? cat.drg[K.drg] : null, id = K.ideal || {};
  if (K.drg != null && !D && !K.admit) warn(`cost.drg "${K.drg}" is not in CATALOG.drg`);
  C.cost = Object.assign({}, K, { team: known(arr(K.team).filter(x => x !== "admit"), "cost.team"), drgInfo: K.admit || D || null,
    ideal: { core: known(id.core, "cost.ideal.core"), reasonable: known(id.reasonable, "cost.ideal.reasonable"), deferred: known(id.deferred, "cost.ideal.deferred"), steps: arr(id.steps) }, pearls: arr(K.pearls) });
  /* reasoning engine */
  const B = raw.bayes;
  if (B && arr(B.hyps).length){
    const z = B.hyps.reduce((a, h) => a + h.prior, 0) || 1;
    C.bayes = { alpha: B.alpha || 1, context: B.context || "", truth: B.truth, framing: B.framing, mask: B.mask, cats: arr(B.cats), hyps: B.hyps.map(h => Object.assign({}, h, { prior: h.prior / z })), feats: B.feats || {} };
    C.bayes.cats.forEach(c => { c.short = c.short || c.name; });
  } else C.bayes = null;
  /* slides: pictures in the case folder, reference and credit slides at the end */
  const fix = h => String(h == null ? "" : h).replace(/\b(src|data-src|poster|href)=(["'])(img|media)\//g, (m, a, q, d) => `${a}=${q}${C.base}${d}/`);
  C.slides = arr(raw.slides).map(s => Object.assign({}, s, { html: fix(s.html) }));
  C.slides = C.slides.filter(s => !s.backup).concat(C.slides.filter(s => s.backup));
  C.MAIN = C.slides.filter(s => !s.backup).length;
  /* number the citations */
  const order = [], see = s => { s.replace(RE_CITE, (m, k) => { citeKeys(k).forEach(x => { if (!has(order, x)) order.push(x); }); return m; }); }, R = raw.refs || {};
  walkText(C.slides, see); walkText(C.path, see);
  ["history", "exam", "now", "stops", "notes", "dispo", "dx", "orders", "cost", "bayes", "quiz", "faq", "glossary", "mar", "timeline", "flowsheets", "consult", "studies", "images", "credits", "provenance"].forEach(k => walkText(raw[k], see));
  const num = {}; C.refs = [];
  order.forEach(k => { if (!R[k]){ warn(`citation [@${k}] has no entry in refs`); return; } C.refs.push({ key: k, html: refHTML(R[k]) }); num[k] = C.refs.length; });
  C.cite = s => String(s == null ? "" : s).replace(RE_CITE, (m, k) => { const n = citeKeys(k).map(x => num[x]).filter(Boolean); return n.length ? `<sup class="ref" data-n="${n.join(",")}">${numList(n)}</sup>` : `<sup class="ref missing" title="Reference not found: ${esc(k)}">?</sup>`; });
  /* H: field with HTML · T: plain text (escaped; <b> <i> <sub> <sup> <br> are allowed) · X: plain text without the citations */
  C.H = s => C.cite(s);
  C.T = s => C.cite(esc(s).replace(/&lt;(\/?)(b|i|sub|sup|br)\s*\/?&gt;/g, "<$1$2>"));
  C.X = s => stripTags(String(s == null ? "" : s).replace(RE_CITE, ""));
  C.url = p => !p ? "" : /^(data:|blob:|https?:|\/)/.test(p) ? p : C.base + p;
  C.img = k => { const m = C.images[k]; return m ? C.url(m.src) : ""; };
  return C;
}
/* ---- probabilities: naive Bayes with tempered, weighted likelihoods */
const like = (F, h) => F.lk && F.lk[h] != null ? F.lk[h] : F.d;
function posterior(B, feats){
  const lp = B.hyps.map(h => { let s = Math.log(h.prior); feats.forEach(f => { const F = B.feats[f]; if (F) s += B.alpha * (F.w || 1) * Math.log(Math.max(1e-6, like(F, h.id))); }); return s; });
  const m = Math.max(...lp), ex = lp.map(x => Math.exp(x - m)), z = ex.reduce((a, b) => a + b, 0);
  return ex.map(x => x / z);
}
/* ---- second layer: what one finding says, what would tell most next, what argues against the leader. The softening (alpha, w) belongs to the
   running total only; these numbers use the likelihoods as they are written, so they can be compared with the literature. st = saved state */
const entropy = p => p.reduce((s, x) => s - (x > 0 ? x * Math.log2(x) : 0), 0);
const ranked = (B, p) => B.hyps.map((h, i) => i).sort((a, b) => p[b] - p[a]);
/* expected drop in entropy, in bits, if somebody looked for finding f now: P(f) and its complement, averaged over the current list */
function gain(B, p, f){
  const L = B.hyps.map(h => like(B.feats[f], h.id)), yes = L.reduce((s, l, i) => s + l * p[i], 0), H = (w, z) => z > 0 ? entropy(p.map((x, i) => x * w(L[i]) / z)) : 0;
  return Math.max(0, entropy(p) - yes * H(l => l, yes) - (1 - yes) * H(l => 1 - l, 1 - yes));
}
/* the posterior after 0, 1, 2 … findings, in one pass */
function course(B, feats){
  const lp = B.hyps.map(h => Math.log(h.prior)), norm = () => { const m = Math.max(...lp), e = lp.map(x => Math.exp(x - m)), z = e.reduce((a, b) => a + b, 0); return e.map(x => x / z); }, out = [norm()];
  feats.forEach(f => { const F = B.feats[f], a = B.alpha * (F.w || 1); B.hyps.forEach((h, i) => { lp[i] += a * Math.log(Math.max(1e-6, like(F, h.id))); }); out.push(norm()); }); return out;
}
const counted = st => arr(st.evlog).map(e => e.f).filter(f => !has(st.evoff, f));
/* an operation is not a test; a biopsy, an endoscopy or a swallow study is */
const isTest = o => !has(["tx", "nursing"], o.kind) && !(o.cat === "proc" && !/^(bx-|fees|mbs|laryngo|bronch|egd|colono|autopsy)/.test(o.id));
/* questions, maneuvers and tests of this case that are not done and can still add a finding. no = would hurt or comes at the wrong time: never proposed */
function openItems(C, st){
  const B = C.bayes, seen = new Set(arr(st.evlog).map(e => e.f)), out = [], add = (kind, id, name, ev, o) => { const fs = [...new Set(arr(ev))].filter(f => B.feats[f] && !seen.has(f)); if (fs.length) out.push(Object.assign({ kind, id, name, feats: fs, med: 0, chg: 0, rank: 0 }, o)); };
  C.history.filter(h => (h.minPhase || 1) <= st.phase).forEach(h => { if (!has(st.hx, h.id)) add("hx", h.id, h.q, h.ev); }); C.EXALL.filter(x => (x.minPhase || 1) <= st.phase).forEach(x => { if (!has(st.ex, x.id)) add("ex", x.id, x.m, x.ev); });
  openNow(C, st).filter(b => b.cur).forEach(b => { b.hx.forEach(h => { if (!has(st.hx, h.id)) add("hx", h.id, h.q, h.ev); }); b.ex.forEach(x => { if (!has(st.ex, x.id)) add("ex", x.id, x.m, x.ev); }); });
  Object.values(C.ORD).forEach(o => { const v = { core: 0, reasonable: 1 }[o.value], cons = o.kind === "consult"; if (st.orders[o.id] || o.hidden || (st.phase < C.N && (o.quiet || C.quietRe && C.quietRe.test(o.name))) || !isTest(o) || (o.minPhase || 1) > st.phase || (cons && v == null)) return;
    add("or", o.id, o.name, o.ev, { med: o.med, chg: o.chg, tat: o.tat, family: o.family, no: has(["harm", "timing"], o.value), rank: (cons ? 4 : 0) + (v == null ? 2 : v) }); });
  return out;
}
/* one entry per finding. Of all the ways to get it (with at least 85% of the information): the bedside, then the test this case calls sensible, then the cheapest; a consult only when no test does it */
function nextSteps(C, st, n){
  const B = C.bayes, p = posterior(B, counted(st)), g = {}, by = {}, fam = {}, G = f => g[f] != null ? g[f] : (g[f] = gain(B, p, f)), price = x => x.med == null ? 1e6 : x.med;
  openItems(C, st).forEach(x => { x.feats.sort((a, b) => G(b) - G(a)); x.bits = G(x.feats[0]) + (x.feats[1] ? G(x.feats[1]) / 2 : 0); (by[x.feats[0]] = by[x.feats[0]] || []).push(x); });
  const pick = Object.values(by).map(l => { const ok = l.filter(x => !x.no), m = Math.max(...ok.map(x => x.bits)), x = ok.filter(y => y.bits >= 0.85 * m).sort((a, b) => a.rank - b.rank || price(a) - price(b) || b.bits - a.bits)[0]; return x && !(x.rank >= 2 && ok.length < l.length) ? x : null; });
  return { now: entropy(p), steps: pick.filter(x => x && x.bits >= 0.005).sort((a, b) => b.bits - a.bits).filter(x => !x.family || (!fam[x.family] && (fam[x.family] = 1))).slice(0, n || 5).map(x => ({ kind: x.kind, id: x.id, name: x.name, bits: x.bits, med: x.med, chg: x.chg, tat: x.tat, per100: x.kind === "or" && x.med ? x.bits / x.med * 100 : null })) };
}
/* anchor check: the same leader for eight findings while two others stay above 10%. Names the one step that could speak most against it, never a result */
function anchor(C, st){
  const B = C.bayes, act = counted(st), lead = k => ranked(B, posterior(B, act.slice(0, k)))[0], p = posterior(B, act), top = ranked(B, p)[0]; if (act.length < 8 || p.filter((x, i) => i !== top && x > 0.1).length < 2) return null;
  let n = 0; for (let k = act.length; k > 0 && lead(k) === top; k--) n++; if (n < 8) return null;
  const rest = 1 - p[top], against = f => { const a = like(B.feats[f], B.hyps[top].id), b = B.hyps.reduce((s, h, i) => i === top ? s : s + p[i] * like(B.feats[f], h.id), 0) / rest; return Math.min(a / b, (1 - a) / (1 - b)); };
  const best = openItems(C, st).filter(x => !x.no).map(x => Object.assign(x, { r: Math.min(...x.feats.map(against)) })).sort((a, b) => a.r - b.r || a.rank - b.rank || a.med - b.med)[0];
  return { n, lead: B.hyps[top], step: best && best.r < 0.8 ? { kind: best.kind, id: best.id, name: best.name } : null };
}
/* debrief: questions and maneuvers never tried whose finding speaks most for the final diagnosis (likelihood ratio against all the others, weighted by their priors) */
function missed(C, st, n){
  const B = C.bayes, t = B && B.hyps.find(h => h.id === B.truth); if (!t) return [];
  const lr = f => like(B.feats[f], t.id) / (B.hyps.reduce((s, h) => h === t ? s : s + h.prior * like(B.feats[f], h.id), 0) / (1 - t.prior)), used = {};
  const seen = new Set(arr(st.evlog).map(e => e.f)), row = (kind, id, name, ev) => arr(ev).filter(f => B.feats[f] && !seen.has(f)).map(f => ({ kind, id, name, f, lr: lr(f) }));
  return [].concat(...C.history.filter(h => !has(st.hx, h.id)).map(h => row("hx", h.id, h.q, h.ev)), ...C.EXALL.filter(x => !has(st.ex, x.id)).map(x => row("ex", x.id, x.m, x.ev))).sort((a, b) => b.lr - a.lr).filter(x => x.lr >= 2 && !used[x.f] && !used[x.id] && (used[x.f] = used[x.id] = 1)).slice(0, n || 6);
}
/* the three points of the case: the take-home slide, otherwise the objectives */
function takeHome(C){
  const s = C.slides.find(x => /class=["'][^"']*\btake\b/.test(x.html || "")), out = [];
  if (s) s.html.split(/class=["'][^"']*\bnb\b/).slice(1).forEach(b => { const h = /<h4[^>]*>([\s\S]*?)<\/h4>/.exec(b), p = /<p[^>]*>([\s\S]*?)<\/p>/.exec(b); if (h) out.push([h[1], p ? p[1] : ""]); });
  return out.length ? out : arr((C.row || {}).objectives).map(x => [x, ""]);
}
/* the five boxes on the consult list: history, exam, localize, workup, plan. 0 empty, 1 begun, 2 done */
function boxes(C, st){
  if (st.finished) return [2, 2, 2, 2, 2];
  const want = (k, all) => { const l = [...new Set([].concat(...C.path.map(s => arr(s.act[k]))))]; return l.length ? l : all.filter(x => arr(x.ev).length).map(x => x.id); };
  const part = (k, all) => { const w = want(k, all); return !arr(st[k]).length ? 0 : st.phase > 1 || w.filter(id => has(st[k], id)).length >= 0.7 * w.length ? 2 : 1; };
  const h = part("hx", C.history), x = part("ex", C.EXALL), own = Object.values(st.orders).filter(o => o.by !== "team"), dp = C.dispo ? C.dispo.phase || (C.path.find(s => s.tab === "dispo") || {}).phase || Math.max(1, C.N - 1) : C.N;
  return [h, x, !x ? 0 : st.phase > 1 ? 2 : x === 2 ? 1 : 0, !own.length ? 0 : st.phase >= dp && own.some(o => o.s === "final") ? 2 : 1, st.phase >= C.N && (st.dispo != null || !C.dispo) ? 2 : st.dispo != null || (st.phase >= dp && st.phase > 1) ? 1 : 0];
}
const plainText = s => stripTags(String(s == null ? "" : s).replace(RE_CITE, ""));
/* ---------- free text against questions, maneuvers and orders: words by their stem, a few hundred everyday and medical synonyms, rare words count more */
const SYN = `diplopia double doubled|vision sight visual blurry blurred blind eyesight|headache cephalgia migraine|fever temperature febrile chills hot|weak weakness strength power paresis paralysis plegia motor|numb numbness tingling pins needles paresthesia sensation sensory feeling touch pinprick|vertigo dizzy dizziness spinning|onset start started begin began beginning first when sudden suddenly tempo course timeline develop progression|medication medicine meds drug pill tablet prescription|allergy allergic reaction|smoke smoking tobacco cigarette nicotine vape|alcohol drink drinking wine beer|cannabis marijuana cocaine opioid recreational illicit street substance|family mother father parent sibling brother sister hereditary inherited relatives|walk walking gait balance steady unsteady stand standing|fall falls fell trip tripped|bladder urine urinate urinary incontinence pee voiding|bowel stool constipation|seizure convulsion fit shaking epilepsy epileptic|trauma injury hit accident head-injury|travel trip abroad|tick lyme bite|pregnant pregnancy birth delivery postpartum contraceptive contraception period menstrual obstetric|surgery operation operated procedure|sleep sleeping insomnia|memory forget forgetful remember recall|speech speak speaking talk talking language words slurred dysarthria aphasia|swallow swallowing choke choking dysphagia spit saliva drool drooling|breath breathing breathless dyspnea short-of-breath|chest heart cardiac palpitations|pain ache hurt hurting sore|neck stiff stiffness meningism|rash skin|weight appetite lose|mood depressed depression anxiety anxious stress|hallucination hallucinate voices psychosis paranoid delusion|hearing ear tinnitus deaf ringing|taste smell|tremor shake trembling|worse worsen worsening aggravate exacerbate trigger|better improve relieve relief|before previous prior past earlier history ever|work job occupation employment profession|live living home house alone|fluctuate fluctuation fatigue fatigable tire tired tiring evening|nausea vomit vomiting|infection infectious ill illness cold flu diarrhea|cancer tumor malignancy|diabetes sugar|pressure hypertension|vaccine vaccination immunization|sex sexual partner|reflex reflexes dtr jerk tendon|babinski plantar toe|pupil pupils pupillary light|fundus fundi fundoscopy optic disc papilledema ophthalmoscopy ophthalmoscope|extraocular eom versions ductions gaze pursuit saccade saccades|face facial smile|tongue palate gag uvula|coordination cerebellar finger-nose heel-shin ataxia dysmetria|tone rigidity spasticity|romberg|drift pronator|orientation oriented attention mental cognition cognitive moca mmse status|vital vitals|nihss stroke-scale|kernig brudzinski meningeal|fatigability upgaze sustained|auscultate auscultation murmur lungs|cbc blood-count hemogram|bmp electrolytes chem7 metabolic chemistry|lft liver|lp puncture|csf cerebrospinal|cta angiogram angiography|mra|mrv ctv venogram venography|mri mr|ct cat scan|eeg|emg ncs nerve-conduction electromyography|ekg ecg electrocardiogram|cxr chest-x-ray|echo echocardiogram tte|tpa alteplase tenecteplase thrombolysis lytic tnk|thrombectomy evt|steroid steroids methylprednisolone prednisone solumedrol|ivig immunoglobulin|plex plasmapheresis plasma-exchange|acyclovir|aspirin asa antiplatelet|heparin anticoagulant anticoagulation|keppra levetiracetam|ativan lorazepam benzodiazepine|neurosurgery neurosurgical|icu intensive critical|ophthalmology eye-doctor|cardiology cardiologist|psychiatry psychiatrist|physiotherapy physical-therapy pt`.split("|").map(l => l.split(" "));
/* phrases that mean one thing */
const PHRASE = [[/lumbar puncture|spinal tap/g, "lp"], [/(cerebro)?spinal fluid/g, "csf"], [/double vision/g, "diplopia"], [/pins and needles/g, "tingling"], [/optic (disc|disk|nerve head)s?/g, "fundus"], [/eye movements?/g, "eom"], [/cat scan/g, "ct"], [/chest x-?ray/g, "cxr"], [/plasma exchange/g, "plex"], [/nerve conduction( stud\w+)?/g, "ncs"], [/(blood|complete) counts?/g, "cbc"], [/short(ness)? of breath/g, "dyspnea"], [/pass(ed|ing)? out|black(ed|ing)? ?outs?|blank(ed)? out|(loss of|los(e|t|ing)) consciousness|unconscious\w*|faint(ed|ing)?\b|knocked out|collapsed?\b/g, "syncope"], [/(rectal|anal|anus|sphincter) tone/g, "analtone"], [/anal wink|perianal/g, "anus"], [/finger.{0,4}nose|heel.{0,6}shin/g, "coordination"], [/birth control/g, "contraceptive"], [/last (known )?(well|seen normal|normal)/g, "last normal"], [/look(ing)? up/g, "upgaze"], [/light touch/g, "touch"], [/\bpin ?pricks?\b|\bpin\b/g, "pinprick"], [/(joint )?position sense|joint positions?|proprioception/g, "proprioception"], [/\bhints( plus)?\b/g, "head impulse nystagmus skew"], [/vital signs?/g, "vitals"], [/look(s|ing)? (to the |to |far )?(left|right|sideways|down)/g, "gaze"], [/with and without|without and with|w ?wo\b/g, "wwo"], [/without (iv |gadolinium )?contrast|non-?contrast|w\/?o contrast/g, "plainscan"], [/with (iv |gadolinium )?contrast|contrast[- ]enhanced|post-?contrast/g, "enhanced"], [/lower (extremit\w+|limbs?)/g, "leg"], [/upper (extremit\w+|limbs?)/g, "arm"]];
const STOP = new Set("a an the and or of to in on at is are was were be been do does did has have had you your she he her his him they their it its any can could would should will me my i we us tell about how what which who why this that these those with without for from by as some there please check test get if ever then than also so not no yes more much many very go let think look examine show tell see patient any anything exam happen happened happens happening problem problems trouble troubles difficulty difficulties issue issues symptom symptoms response responses sign signs recent recently lately kind sort today currently moment".split(" "));
const stem = w => w.length < 4 || /\d/.test(w) ? w : w.replace(/(ies)$/, "y").replace(/(ing|edly|ed|ness|es|s|ly)$/, "").replace(/(.)\1$/, "$1").replace(/e$/, ""), CON = {}; SYN.forEach((l, i) => l.forEach(w => { CON[stem(w)] = CON[stem(w)] || "~" + i; }));
const words = s => PHRASE.reduce((t, [r, w]) => t.replace(r, " " + w + " "), plainText(s).toLowerCase().replace(/[’']/g, "")).split(/[^a-z0-9.+]+/).map(w => w.replace(/^[.]+|[.]+$/g, "")).filter(w => w && !STOP.has(w)).map(stem);
/* words that say only which side or which limb: they count little in a question, and nothing on their own */
const SIDEWORD = new Set("left right up down side both all four upper lower arm leg limb hand foot extremity each every".split(" ").map(stem));
function match(query, docs, soft){                                                    /* docs: [{ x, parts: [[text, weight], …], plus }]. The same word counts in full, a synonym 0.8 */
  const q = [...new Set(words(query))]; if (!q.length) return []; const set = t => { const w = new Set(words(t)), c = new Set([...w].map(x => CON[x]).filter(Boolean)); return { w, c }; }, D = docs.map(d => ({ d, w: d.parts.map(([t, k]) => [set(t), k]) })), fits = (s, t) => s.w.has(t) ? 1 : CON[t] && s.c.has(CON[t]) ? 0.8 : 0, df = {};
  q.forEach(t => { df[t] = D.filter(x => x.w.some(([s]) => fits(s, t))).length; }); const idf = t => Math.log(1 + D.length / (1 + df[t])) * (!soft ? 1 : soft === "ex" && SIDEWORD.has(t) ? .12 : df[t] ? 1 : .4), all = q.reduce((a, t) => a + idf(t), 0);
  return D.map(({ d, w }) => { let s = 0; q.forEach(t => { s += idf(t) * Math.max(0, ...w.map(([x, k]) => fits(x, t) * k)); }); const size = w[0][0].w.size || 1, hit = q.filter(t => fits(w[0][0], t)).length; const flat = t => words(t).join(" "), ph = q.length > 1 && d.parts.some(p => (" " + flat(p[0]) + " ").includes(" " + flat(query) + " ")) ? 0.15 : 0; return { x: d.x, s: s / all + 0.12 * hit / size + ph + (s ? d.plus || 0 : 0) }; }).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
}
/* where the case stands on its time line, counted in steps of the path. On the path: the steps walked so far. In free play: the first step of
   the phase, then further with "Time passes" (st.moment). So notes, vitals and drugs of a later hour wait in both ways of using the chart */
const onPath = st => st.gmax != null ? st.gstep >= 0 : st.step != null && st.step >= 0;
function posOf(C, st){
  if (!C.path.length) return -1; if (onPath(st)) return Math.max(st.gmax != null ? st.gmax : st.step, 0);
  const k = C.path.findIndex(s => (s.phase || 1) === st.phase), m = (st.moment || {})[st.phase]; return Math.max(k < 0 ? C.path.length - 1 : k, m == null ? -1 : m);
}
/* is a row of the chart there yet? First the phase, then after: a question, a maneuver, an order or a step of the path, or a list of them (any). until: a phase or a step that ends it */
function isDue(C, st, r, pos){
  if ((r.phase || r.minPhase || 1) > st.phase) return false; if (pos == null) pos = posOf(C, st);
  const at = a => C.HX[a] ? has(st.hx, a) : C.EXM[a] ? has(st.ex, a) : (k => k >= 0 ? pos < 0 || k <= pos || (C.path[k].phase || 1) < st.phase : C.ORD[a] ? !!(st.orders[a] && st.orders[a].s === "final") : true)(C.path.findIndex(s => s.id === a));
  if (arr(r.until).some(u => typeof u === "number" ? st.phase >= u : at(u))) return false;
  return !arr(r.after).length || arr(r.after).some(at);
}
/* "Day 2 · 14:30", "Week 6", "Month 3", "One year" in minutes since Day 0. A day without an hour is its end, or with early its beginning */
const minutes = (s, early) => {
  s = String(s || "").trim(); const x = /(?:(Week|Month|Year)s?\s*(\d+)|(One) year)/i.exec(s);
  if (x && !/Day\s*[−-]?\d/.test(s)) return Math.round((x[3] ? 365 : +x[2] * { w: 7, m: 30.4, y: 365 }[x[1][0].toLowerCase()])) * 1440;
  const m = /(?:Day\s*([−-]?\d+))?(?:^|[ ,·]*)(?:(\d\d):(\d\d))?/.exec(s); return m && (m[1] || m[2]) ? (m[1] ? +m[1].replace("−", "-") : 0) * 1440 + (m[2] ? +m[2] * 60 + +m[3] : early ? 0 : 1439) : null;
};
/* the moments of the present phase that still lie ahead in free play: steps of the path that some row of the chart waits for. The hour is the one of the
   block of now that opens there, or the last clock of the path up to that step */
function moments(C, st){
  if (onPath(st) || !C.path.length) return []; const pos = posOf(C, st), T = {}, first = C.path.findIndex(s => (s.phase || 1) === st.phase);
  const add = (r, when) => { if ((r.phase || r.minPhase || 1) > st.phase) return; arr(r.after).forEach(a => { const k = C.path.findIndex(s => s.id === a); if (k > pos && (C.path[k].phase || 1) === st.phase) T[k] = T[k] || when || ""; }); };
  Object.values(C.NOW).flat().forEach(b => { if (b.n === st.phase) add(b, b.when); }); [C.vitals, C.notes, C.timeline, C.mar, C.dxCodes, C.stops, arr(C.dispo)].forEach(L => L.forEach(r => add(r))); C.flowsheets.forEach(f => { add(f); Object.values(f.rowAfter || {}).forEach(a => add({ after: a, phase: f.phase })); });
  return Object.keys(T).map(Number).sort((a, b) => a - b).map(k => { let w = T[k]; for (let j = k; j >= first; j--){ const t = (C.path[j].act.clock || {}).t; if (t){ if (!w || (minutes(t) || 0) > (minutes(w) || 0)) w = t; break; } } return { k, when: plainText(w) }; });
}
/* the hour in free play: what the learner has waited for, otherwise the first open block of the phase or the hour the phase begins, whichever is earlier */
/* the hour of a result when the case gives none: the hour of the order plus the usual time of the test; a test that takes days says so */
function backAt(when, o){
  if (!when || has(["tx", "nursing"], o.kind)) return when || ""; const tat = String(o.tat || ""), m = /^(?:\d+[–-])?(\d+)\s*(min|h)\b/i.exec(tat), t = /(\d{1,2}):(\d{2})(?!.*\d:\d\d)/.exec(when), two = n => (n < 10 ? "0" : "") + n;
  if (m && t){ const v = +t[1] * 60 + +t[2] + m[1] * (/^h/i.test(m[2]) ? 60 : 1); return v < 1440 ? when.slice(0, t.index) + two(Math.floor(v / 60)) + ":" + two(v % 60) + when.slice(t.index + t[0].length) : when; }
  const d = /(\d+(?:[–-]\d+)?) (days|weeks|months)/i.exec(tat); return d ? `${when.split(" · ")[0]}, usually back after ${d[0]}` : when;
}
function hourOf(C, st){ const h = (st.hour || {})[st.phase]; if (h) return h; const p = (C.phases[st.phase - 1] || {}).when, b = openNow(C, st).find(x => x.cur), x = minutes(p), y = b && minutes(b.when); return y != null && (x == null || y < x) ? b.when : p; }
/* the hour under which a result stands. A treatment ordered late is given when it is ordered. A test or a consult that the case knows from an earlier hour keeps that hour, and old says so */
function stampOf(C, st, id){
  const o = C.ORD[id], s = Object.assign({ ph: st.phase }, st.orders[id]), w = resultOf(o, s).when || o.when || "", at = s.hour || (C.phases[(s.ph || st.phase) - 1] || {}).when || "";
  if (!w) return { when: backAt(at, o), old: "" }; const a = minutes(at), b = minutes(w); if (s.by === "you" && at && has(["tx", "nursing"], o.kind) && !wanted(C, id)) return { when: at, old: "" };
  if (s.by !== "you" || a == null || b == null || b > a - 60) return { when: w, old: "" };
  return has(["tx", "nursing"], o.kind) ? { when: at, old: "" } : { when: w, old: `${o.kind === "consult" ? "This answer" : "This result"} is from ${plainText(w)}. No later one is in this chart.` };
}
/* on both ways through the case an order of the learner comes back at its own hour. clock = the clock of the running path */
function tooSoon(C, st, id, clock){
  const s = st.orders[id]; if (!s || s.by !== "you" || (C.ORD[id].kind === "tx" && !wanted(C, id)) || (onPath(st) && (st.gmax != null ? st.gmax : st.step) >= C.path.length - 1)) return false;
  const a = minutes(onPath(st) ? clock : hourOf(C, st)), b = minutes(resultOf(C.ORD[id], { ph: st.phase, pos: posOf(C, st) }).when || C.ORD[id].when, true); return a != null && b != null && b > a + (onPath(st) ? 30 : 5);
}
/* the next moment worth stopping at: a later hour of the chart, or the hour at which an order of the learner comes back. What brings no later hour goes along with the one before */
function nextMoment(C, st){
  if (onPath(st)) return null; const pos = posOf(C, st), M = moments(C, st), now = Math.max(minutes(hourOf(C, st)) == null ? -1e9 : minutes(hourOf(C, st)), -1e9), after1 = (x, t) => { const v = minutes(x.when); return v != null && v > t; };
  const PL = Object.keys(st.orders).filter(id => C.ORD[id] && st.orders[id].s === "inproc" && (C.ORD[id].rphase || 0) <= st.phase && tooSoon(C, st, id)).map(id => plainText(resultOf(C.ORD[id], { ph: st.phase, pos }).when || C.ORD[id].when).split(/ (to|and|,) /)[0]).sort((x, y) => minutes(x) - minutes(y)), P = PL.filter(x => minutes(x) <= minutes(PL[0]) + 30).pop();
  let i = M.findIndex(x => after1(x, now));
  if (i < 0) return P ? { k: M.length ? M[M.length - 1].k : pos, when: plainText(P).split(/ (to|and|,) /)[0] } : M.length ? { k: M[M.length - 1].k, when: "" } : null;
  if (P && minutes(P) < minutes(M[i].when) - 5) return { k: i ? M[i - 1].k : pos, when: plainText(P).split(/ (to|and|,) /)[0] };
  const t = minutes(M[i].when); while (i + 1 < M.length && !after1(M[i + 1], t)) i++; return { k: M[i].k, when: M.filter(x => minutes(x.when) === t)[0].when };
}
/* the blocks of now that are open, newest first */
function openNow(C, st, pos){
  if (pos == null) pos = posOf(C, st); const out = [];
  Object.keys(C.NOW).map(Number).filter(n => n <= st.phase).sort((x, y) => x - y).forEach(n => C.NOW[n].forEach(b => { if (n < st.phase || isDue(C, st, { after: b.after }, pos)) out.push(Object.assign({ cur: false }, b)); }));
  out.reverse(); if (out[0] && out[0].n === st.phase) out[0].cur = true; return out;
}
/* a plain request for a whole part of the exam or the history: the main item of the case comes first */
const PREFER = {
  ex: [[/\b(strength|power|motor|weakness)\b/i, /muscle by muscle|\bMRC\b|^strength, as far/i], [/\breflex/i, /tendon reflex|reflexes? \((grid|card)\)|arm reflexes/i], [/^(?!.*\b(rectal|anal|anus|sphincter)\b).*\btone\b/i, /^tone|bulk (and|&) tone/i], [/\b(sensation|sensory|touch|pin ?prick)\b/i, /(touch|\bpin).*(hand|trunk|feet|limb|arm|leg|cotton)|^(light )?touch|^pin|sensation:/i], [/\b(face|facial)\b/i, /facial strength|teeth|^face\b/i], [/\b(babinski|plantar)/i, /plantar|\bsoles?\b/i], [/\bmental|conscious/i, /orient|conscious|awake|FOUR score|MoCA/i]],
  hx: [[/\b(medication|medicine|med|pill|tablet)s?\b/i, /^medic|\bmedicines? (do|does)|\bdo(es)? (you|he|she) take\b/i], [/\b(drugs?|cocaine|cannabis)\b/i, /cocaine|cannabis|(street|other) drugs|, drugs\?/i], [/\b(work|job|occupation|profession|living)\b/i, /\bwhat (do you do|is your (job|work)|was (his|your) work|does (she|he) do at work)|^home, work|^work,|social history/i], [/\b(start|began|begin|onset)/i, /\b(start|onset|last completely|first (thing|twinge))/i], [/\b(happened|had (this|that|it|anything)|like this).*\b(before|earlier|past)\b/i, /like (this|it|that)( before)?\b|\bever had (a |an )?(stroke|seizure|attack|spell|one|vertigo)|any other (sudden|similar)|\bsimilar\b/i]]
};
const OPENING = /^\W*(so,? )?(what('s| is| has)? ?(happened|brought|brings|going on|wrong|the (matter|problem|trouble|story))|tell me (what happened|about (it|yourself|today)|everything|the story|more)|why (are|is) (you|he|she) here|how can (i|we) help|chief complaint|history of (the )?present(ing)? illness|hpi)\b/i;
/* what to say when nothing fits */
const elsewhere = text => /vital|blood pressure|temperature|heart rate|pulse|oxygen|saturation|respiratory rate/i.test(text) ? " The vital signs are on the summary page and in the flowsheets." : "";
const HOWNOW = /^\W*(hi|hello|good (morning|evening|afternoon))?\W*(and )?how (are|do|does|did|is) (you|he|she|they|it|things)( all)?( feel(ing)?| doing| going)?( today| now| right now| this morning| tonight| since (yesterday|then|last time))*\W*$/i;
/* a question or a maneuver in the learner's own words. An answer that would probably miss the point is not given: L.close holds the nearest entries instead. Several maneuvers in one sentence: each gets its answer, L.miss names the rest */
function freeText(C, kind, text, st){
  text = text.replace(/\b(mr|mrs|ms|miss|dr|sir|ma.?am|madam)\b\.?\s*/gi, " ").replace(new RegExp("\\b(" + plainText((C.patient || {}).name || "-").split(/\s+/).map(w => w.replace(/[^\w]/g, "")).filter(w => w.length > 2).join("|") + ")\\b", "gi"), " ").replace(/^[\s,]+/, "");
  if (kind === "hx") {
    const b = openNow(C, st).find(x => x.cur && x.hx.length), how = HOWNOW.test(text);
    if (how || (OPENING.test(text) && !words(text.replace(OPENING, " ")).filter(w => !/^(now|start|you|bring|hospital|here)$/.test(w)).length)) { const h = b ? b.hx[0] : (how && C.history.find(x => /right now|getting worse|better or worse|compared with|how (are|is|do)\b/i.test(x.q))) || C.history[0]; if (h) return [h]; }
  }
  const whole = freeOne(C, kind, text, st), bits = text.split(/[,;:/]|\band\b|\bor\b|\bplus\b|\bthen\b/i).filter(t => words(t).some(w => !SIDEWORD.has(w))), sure = l => l.length && l.top >= .52;
  if (bits.length < 2 || (kind === "hx" && sure(whole))) { if (!whole.length || sure(whole)) return whole; const none = []; none.close = whole.slice(0, 3); return none; }
  const each = bits.map(t => freeOne(C, kind, t, st, .92)), out = [...new Set([].concat(...each.filter(sure).map(l => l.slice(0, kind === "hx" ? 1 : 2))))].slice(0, 8);
  if (!out.length) { if (sure(whole)) return whole; const none = []; if (whole.length) none.close = whole.slice(0, 3); return none; }
  out.miss = bits.filter((t, i) => !sure(each[i])).map(t => t.trim()); return out;
}
function freeOne(C, kind, text, st, near){
  const liked = words(text).filter(w => kind === "hx" || !SIDEWORD.has(w)).length > 2 ? [] : PREFER[kind].filter(([a]) => a.test(text)).map(([, b]) => b), row = (x, g, plus) => { const main = liked.some(b => b.test(plainText(kind === "hx" ? x.q : x.m))), r = { x, plus: plus + (main ? .3 : 0), parts: kind === "hx" ? [[x.q, 1], [x.syn || "", .85], [g || "", .45], [x.a || "", .5]] : [[x.m, 1], [x.syn || "", .85], [g || "", .55], [x.f || "", .35]] }; if (main) r.parts.push([text, .6]); return r; }, ok = x => (x.minPhase || 1) <= st.phase;
  const now = [].concat(...openNow(C, st).map(b => b[kind].map(x => row(x, "", b.cur ? .2 : .05)))), first = kind === "hx" ? C.history.filter(ok).map(h => row(h, h.g, 0)) : C.exam.flatMap(e => arr(e.items).filter(ok).map(x => row(x, e.group, 0)));
  const here = new Set([].concat(...openNow(C, st).filter(b => b.cur).map(b => b[kind].map(x => x.id)))); let m = match(text, now.concat(first), kind); if (!m.length) return [];
  if (m.some(r => here.has(r.x.id) && r.s >= 0.5 * m[0].s && r.s >= .34)) { const top = Math.max(...m.filter(r => here.has(r.x.id)).map(r => r.s)); m = m.filter(r => here.has(r.x.id) || (!r.x.now && r.s > top + 0.45)); }      /* this hour first; the first visit only when it fits much better */
  const plus = new Map(now.concat(first).map(d => [d.x, d.plus || 0])), out = m.filter(r => r.s >= 0.34 && r.s >= (near || (kind === "hx" ? 0.6 : 0.65)) * m[0].s).slice(0, kind === "hx" ? 3 : 4);
  const L = out.map(r => r.x); L.top = Math.max(0, ...out.map(r => r.s - Math.min(plus.get(r.x), .2))); return L;       /* top: how well the best entry fits, without the bonus for this hour */
}
/* drugs that can be stopped: what the author lists in stops, then every drug of the MAR of this phase */
const STOPPING = /^\s*(stop|hold|discontinue|d\/c|dc|cancel|withhold|take (her|him|them) off|no more)\s+(the\s+)?/i;
function stoppable(C, st){
  const L = C.stops.filter(s => isDue(C, st, s)), first = s => words(s)[0] || "", got = new Set(L.map(s => first(s.med)));
  C.mar.filter(m => isDue(C, st, m) && !/^\s*(added|new|home list|discharge|never given)\b/i.test(plainText(m.med)) && !/^\s*(not given|never)|\bto Day\b|\bonce\b/i.test(plainText(m.given))).forEach(m => { const w = first(m.med); if (w && !got.has(w)){ got.add(w); L.push({ id: "mar-" + w, med: plainText(m.med).split(/[,(]| \d/)[0].trim(), auto: true }); } }); return L;
}
const findStop = (C, text, st) => { const L = stoppable(C, st), m = match(text.replace(STOPPING, ""), L.map(s => ({ x: s, parts: [[s.med, 1], [s.syn || "", .9]] }))); return m.length && m[0].s >= .5 ? m.filter(r => r.s >= .9 * m[0].s).map(r => r.x) : []; };
/* a treatment or a procedure ordered before its time: nobody carries it out, and it can be ordered again later. What the team itself does later, or what is right, is only pending */
const wanted = (C, id) => has(C.cost.team, id) || has(["core", "reasonable"], C.ORD[id].value);
const NOTNOW = /\b(again|come back to it|order it|not (now|yet|given|started|done|placed|needed|today|tonight|before|on this floor|during|while|without)|too early|needs a reason|show first|first show|what (would|has to|should) it|which of the two|for which deficit|if you can say|is normal|nobody is)\b/i;
const refused = (C, st, id) => {
  const o = C.ORD[id], act = has(["tx", "proc", "nursing"], o.kind), lp = st.orders.lp; if (o.dry && !(lp && lp.s === "final" && resultOf(C.ORD.lp, lp).given !== false)) return true; if ((o.rphase || 0) <= st.phase) return false;
  if (o.early && (act ? NOTNOW : /\b(again|come back to it|order it)\b/i).test(o.early)) return true;      /* the reply itself says no: ask later */
  if (wanted(C, id)) return act && o.rphase - st.phase >= 2 && (o.kind !== "nursing" || !!o.early);        /* its reason comes much later */
  return o.early != null || has(["tx", "proc"], o.kind); };
/* the sentence that goes with an order that is not back yet */
const pendingText = o => o.early || (o.result || {}).pending || "";
const earlyText = (o, ph) => { const a = alertOf(o, ph); return o.early ? o.early + (a && o.early.length < 90 ? " " + a.text : "") : a ? "Not given. " + a.text : "Not started at this hour. Order it again when something new speaks for it."; };
/* what an order answers, warns and means can depend on the phase in which it was carried out: byPhase is laid over the general text. A list for one phase: the last entry whose step was reached then */
const over = (x, ph, pos) => { let b = x && x.byPhase && x.byPhase[ph]; if (Array.isArray(b)) b = b.filter(e => e.k == null || pos == null || e.k <= pos).slice(-1)[0] || b[0]; return b ? Object.assign({}, x, b) : x; };
const resultOf = (o, s) => over(o.result || {}, (s || {}).ph, (s || {}).pos) || {};
const alertOf = (o, ph) => { const a = over(o.alert, ph); return a && a.text ? a : null; };
/* everyday names: "keppra", "head ct", "speech therapy" */
function aliasIds(C, text){
  const A = Object.assign({}, C.alias, C.aliasOwn), t = String(text || "").toLowerCase().replace(/[^a-z0-9%. ]+/g, " ").replace(/\s+/g, " ").trim(), cut = t.replace(/^(please |stat |order |get |send |start |give |repeat |check |consult (to |with |for )?|call )+/, "").replace(/( stat| now| please| consult| level| today| daily| once| bid| tid| qid| iv| po| im| sc| (two|three|four|2|3|4) times (a|per) day| (twice|once) (a day|daily)| every day| every \d+ ?h(ours?)?| q ?\d+ ?h| \d+ (mg|g|mcg)( kg)?)+$/, "").replace(/^(an?|the) /, "");
  return arr(A[t] || A[cut] || A[t.replace(/s$/, "")] || A[cut.replace(/s$/, "")]).filter(id => C.ORD[id]);
}
/* the same test or the same consultant again in a later phase: repeat is an id, a sentence, or one id per phase */
/* the first order of a test in a later phase: the version of that phase, when the author named one in repeat */
function versionOf(C, st, id){
  const o = C.ORD[id], r = o && o.repeat && typeof o.repeat === "object" ? o.repeat[st.phase] : null, x = r && C.ORD[r]; if (!x || st.orders[id] || st.orders[r] || (x.minPhase || 1) > st.phase) return id;
  const a = minutes(hourOf(C, st)), b = minutes(resultOf(o, { ph: st.phase }).when || o.when); return a != null && b != null && b < a - 60 ? r : id;
}
function twinOf(C, st, id){
  const o = C.ORD[id], r = o.repeat && typeof o.repeat === "object" ? o.repeat[st.phase] : o.repeat, ok = x => x && (x.minPhase || 1) <= st.phase; if (r && C.ORD[r]) return ok(C.ORD[r]) ? r : null; if (typeof r === "string" || o.repeat === false) return null;
  const nm = o.name.toLowerCase().replace(/^consult (to|with) /, "").split(/[,(]/)[0].trim(), L = Object.values(C.ORD).filter(x => x.own && !x.hidden && x.id !== id && (x.minPhase || x.rphase || 1) > 1 && ok(x) && x.name.toLowerCase().includes(nm) && /repeat|again|day \d|second|follow/i.test(x.name)).sort((x, y) => (y.minPhase || y.rphase || 1) - (x.minPhase || x.rphase || 1));
  const n = L.find(x => !st.orders[x.id]) || L[0]; return n ? n.id : null;
}
/* "admit to the ICU" is not an order here but the decision of the case */
const BED = /\b(admit|admission|transfer|bed request|(icu|floor|ward|telemetry|step ?down|observation) bed)\b/i, bedAsk = (C, text) => BED.test(text || "") && !!C.dispo && !aliasIds(C, text).length;
/* a drug that harms and that the team never gave: what follows in the chart does not know of it */
const apart = (C, st, id) => { const o = C.ORD[id], s = st.orders[id] || {}, r = resultOf(o, s); return o.kind === "tx" && s.by === "you" && o.value === "harm" && r.given !== false && !wanted(C, id) && !/real course|goes on (as|without)|follows the (real|team)/i.test(String(r.effect || "") + String(r.text || "") + String(r.action || "")) ? "The team did not give it. The rest of the chart goes on without it." : ""; };
const CORE = { apart, hourOf, backAt, stampOf, tooSoon, wanted, pendingText, minutes, bedAsk, onPath, posOf, isDue, moments, nextMoment, openNow, refused, earlyText, resultOf, alertOf, over, aliasIds, twinOf, versionOf, words, match, freeText, elsewhere, STOPPING, stoppable, findStop, plainText, buildCase, posterior, like, refHTML, esc, stripTags, citeKeys, RE_CITE, entropy, ranked, course, gain, nextSteps, anchor, missed, takeHome, boxes };
if (!DOC){ W.ConsultApp = { core: CORE }; return; }

/* ================================================================ 2. loader, preferences, routes, consult list */
const $ = (s, el) => (el || DOC).querySelector(s);
const $$ = (s, el) => Array.from((el || DOC).querySelectorAll(s));
const media = q => !!(W.matchMedia && W.matchMedia(q).matches);
/* storage that never throws; falls back to memory (private windows, sandboxed frames) */
const MEM = {};
const store = {
  get(k){ let s = null; try { s = W.localStorage.getItem(k); } catch(e){ s = null; } if (s == null) s = MEM[k] || null; try { return s ? JSON.parse(s) : null; } catch(e){ return null; } },
  set(k, v){ const s = JSON.stringify(v); MEM[k] = s; try { W.localStorage.setItem(k, s); } catch(e){} }
};
const KEY = id => "consults." + id;
const HOST_THEME = DOC.documentElement.getAttribute("data-theme");
const prefs = Object.assign({ theme: null, scale: 1, presenter: false, study: false, name: "" }, store.get("consults.prefs"));
const isDark = () => { const t = prefs.theme || HOST_THEME; return t ? t === "dark" : media("(prefers-color-scheme: dark)"); };
function applyPrefs(){
  const r = DOC.documentElement; r.style.setProperty("--scale", prefs.scale);
  const t = prefs.theme || HOST_THEME; if (t) r.setAttribute("data-theme", t); else r.removeAttribute("data-theme");
}
function setPref(k, v){ prefs[k] = v; store.set("consults.prefs", prefs); applyPrefs(); }

const consults = () => arr(W.CONSULTS);
/* what the list may know about a case without loading it */
function progress(id){
  const s = store.get(KEY(id)); if (!s) return { started: false, unlocked: false, done: false, step: 0, steps: null, phase: 1, phases: null, boxes: [0, 0, 0, 0, 0], updated: null };
  const step = (s.gstep == null ? -1 : s.gstep) + 1, any = step > 0 || arr(s.hx).length > 0 || arr(s.ex).length > 0 || arr(s.seen).length > 0;
  return { started: any, unlocked: !!s.unlocked, done: !!s.finished, step, steps: s.steps || null, phase: s.phase || 1, phases: s.phases || null, boxes: any && s.boxes || [0, 0, 0, 0, 0], updated: s.at || null };
}

/* ---- case files: script tags in order, loaded once per page; widgets a case registers stay with that case */
const LOADED = {}, CASEW = {};
let QUEUE = Promise.resolve();
function script(src){ return new Promise(res => { const s = DOC.createElement("script"); s.src = src; s.async = false; s.onload = () => res(true); s.onerror = () => res(false); DOC.head.appendChild(s); }); }
function loadCase(entry){
  const id = entry.id;
  if (!LOADED[id]) LOADED[id] = QUEUE = QUEUE.then(async () => {
    const w = W.WIDGETS = W.WIDGETS || [], n = w.length, files = arr(entry.files).length ? entry.files : ["refs.js", "imaging.js", "case.js", "widgets.js", "teach.js"];
    const ok = await Promise.all(files.map(f => script(`cases/${id}/${f}`)));
    CASEW[id] = W.WIDGETS.splice(n);
    const missing = files.filter((f, i) => !ok[i]); if (missing.length) console.warn(`[${id}] files not found: ${missing.join(", ")}`);
    return !!(RAW[id] && (RAW[id].patient || RAW[id].slides));
  });
  return LOADED[id];
}

/* ---- routes: "#/" list · "#/<id>" case · "#/<id>/chart", "#/<id>/slides", "#/<id>/path" (start or go on), "#/<id>/steps" (step list), "#/<id>/<path step id>" */
let CUR = null, HOME = null, TOKEN = 0;
const host = () => $("#app");
const parse = h => { const m = /^#?\/?([^\/]*)\/?(.*)$/.exec(h || "") || []; let id = m[1] || ""; try { id = decodeURIComponent(id); } catch(e){} return { id, sub: m[2] || "" }; };
function go(id, sub){
  const h = "#/" + (id ? encodeURIComponent(id) + (sub ? "/" + sub : "") : "");
  try { if (W.location.hash !== h) W.location.hash = h; } catch(e){}
  route(h);
}
function closeAll(){
  if (CUR){ const c = CUR; CUR = null; c.destroy(); }
  if (HOME){ const h = HOME; HOME = null; h.ac.abort(); try { if (typeof h.off === "function") h.off(); } catch(e){ console.error(e); } }
}
async function route(h){
  const r = parse(h);
  if (CUR && r.id === CUR.id){ if (r.sub && r.sub !== CUR.sub) CUR.jump(r.sub); return; }
  if (HOME && !r.id) return;
  const mine = ++TOKEN, e = r.id ? consults().find(x => x.id === r.id) : null;
  closeAll();
  if (!r.id || !e) return showHome(r.id ? `There is no case called “${r.id}”.` : "");
  const box = DOC.createElement("div"); box.className = "caseroot"; host().replaceChildren(box);
  const wait = setTimeout(() => { if (mine === TOKEN && !CUR) box.innerHTML = `<div class="loading"><p>Opening the chart</p></div>`; }, 180);
  const ok = await loadCase(e); clearTimeout(wait);
  if (mine !== TOKEN) return;
  if (!ok) return showHome(`“${e.title || e.id}” could not be opened: its files are not in this copy.`);
  try {
    const C = buildCase(Object.assign({}, RAW[e.id], { row: Object.assign({}, e, RAW[e.id].row) }), W.CATALOG);
    if (C.warnings.length) console.warn(`[${e.id}] ${C.warnings.length} note${C.warnings.length > 1 ? "s" : ""} for the author:\n` + C.warnings.join("\n"));
    CUR = runCase(C, box); CUR.sub = r.sub; if (r.sub) CUR.jump(r.sub);
  } catch(err){ console.error(err); CUR = null; showHome(`“${e.title || e.id}” could not be opened (${err.message}).`); }
}

/* ---- the list: engine/home.js when present, otherwise a plain table */
function showHome(msg){
  const box = DOC.createElement("div"), ac = new AbortController(); box.className = "homeroot"; host().replaceChildren(box);
  DOC.title = "Neurology consults"; HOME = { ac, off: null };
  const api = { consults: consults(), open: go, progress, reset(id){ const s = store.get(KEY(id)); store.set(KEY(id), s && s.unlocked ? { unlocked: true } : null); }, prefs: Object.assign({}, prefs), setPref, isDark, message: msg || "", signal: ac.signal, esc };
  if (W.ConsultHome && W.ConsultHome.mount){ try { HOME.off = W.ConsultHome.mount(box, api); return; } catch(e){ console.error(e); } }
  plainHome(box, api);
}
function plainHome(box, api){
  const row = c => { const p = api.progress(c.id); return `<tr><td>${esc(c.bed || "")}</td><td><button type="button" class="linkbtn" data-open="${esc(c.id)}">${esc(c.title || c.id)}</button><small>${esc(c.cc || "")}</small></td><td>${esc(c.from || "")}</td><td>${esc(c.urgency || "")}</td><td class="num">${esc(c.paged || "")}</td><td>${p.done ? "Finished" : p.started ? (p.steps ? `Step ${p.step} of ${p.steps}` : "Started") : "New"}</td></tr>`; };
  box.innerHTML = `<header class="topbar"><div class="ctitle">Neurology consults</div><div class="tools"><button type="button" class="tbtn" data-theme-toggle>${isDark() ? "Light" : "Dark"}</button></div></header>
  <main class="home0"><h1>Consult list</h1><p>Fictional patients for teaching. Open one to take the history, examine, order tests and follow the case.</p>${api.message ? `<p class="homemsg" role="status">${esc(api.message)}</p>` : ""}
  ${api.consults.length ? `<table class="res clist"><thead><tr><th>Bed</th><th>Consult</th><th>From</th><th>Urgency</th><th>Paged</th><th>Progress</th></tr></thead><tbody>${api.consults.map(row).join("")}</tbody></table>` : `<p>No cases in this copy yet (cases/manifest.js is empty or missing).</p>`}</main>`;
  box.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) return api.open(b.dataset.open); const t = e.target.closest("[data-theme-toggle]"); if (t){ setPref("theme", isDark() ? "light" : "dark"); t.textContent = isDark() ? "Light" : "Dark"; } }, { signal: api.signal });
}
W.ConsultApp = { core: CORE, open: go, home: () => go(""), progress, prefs, setPref, current: () => CUR };
W.addEventListener("hashchange", () => route(W.location.hash));
function boot(){ applyPrefs(); let h = ""; try { h = W.location.hash; } catch(e){} route(h || "#/"); }
if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", boot); else setTimeout(boot, 0);

/* ================================================================ 3. one running case */
const money = v => v == null ? "not priced" : "$" + Math.round(v).toLocaleString("en-US");
const money2 = v => v == null ? "not priced" : "$" + (v < 100 ? v.toFixed(2) : Math.round(v).toLocaleString("en-US"));
const pct = p => p >= 0.995 ? ">99" : p < 0.005 ? "<1" : String(Math.round(p * 100));
const ratio = r => r >= 10 ? "×" + Math.round(r) : r >= 1 ? "×" + r.toFixed(1) : "×" + r.toFixed(2);
const mmss = min => { const s = Math.round(Math.abs(min) * 60); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const VALUE = {
  core: { l: "Core", long: "Core for this question", cls: "v-core" },
  reasonable: { l: "Reasonable", long: "Reasonable, practice varies", cls: "v-reas" },
  timing: { l: "Wrong time", long: "Right test, wrong time", cls: "v-time" },
  low: { l: "Low value", long: "Low value here", cls: "v-low" },
  harm: { l: "Harmful", long: "Harmful here", cls: "v-harm" },
  admit: { l: "Admission", long: "Inpatient admission", cls: "v-admit" }
};
/* words for an order's life, by kind */
const WORDS = {
  lab: { wait: "In process", done: "Result", pill: "Final", when: "Resulted" }, img: { wait: "In process", done: "Report", pill: "Final", when: "Read" },
  bedside: { wait: "Being done", done: "Result", pill: "Done", when: "Done" }, proc: { wait: "Being done", done: "Result", pill: "Done", when: "Done" },
  consult: { wait: "Paged", done: "Reply", pill: "Replied", when: "Replied" }, tx: { wait: "Being given", done: "Given", pill: "Given", when: "Given" }, nursing: { wait: "Being done", done: "Done", pill: "Done", when: "Done" }
};
const REDUCE = () => media("(prefers-reduced-motion: reduce)");

function runCase(C, root){
const { T, H, X, ORD, HX, EXM, N } = C, PATH = C.path, SL = C.slides, B = C.bayes;
const ac = new AbortController(), sig = ac.signal, timers = new Set();
const on = (t, ev, fn, o) => t.addEventListener(ev, fn, Object.assign({ signal: sig }, o));
const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (!sig.aborted) fn(); }, ms); timers.add(t); return t; };
const q = s => root.querySelector(s), qa = s => Array.from(root.querySelectorAll(s));
const phase = n => C.phases[clamp(n, 1, N) - 1];
const dispoPhase = C.dispo ? C.dispo.phase || (PATH.find(s => s.tab === "dispo") || {}).phase || Math.max(1, N - 1) : N;

/* ---------- state: one saved object per case; a new rev starts over */
function fresh(){
  const orders = {}; C.resulted.forEach((id, i) => { orders[id] = { s: "final", by: "team", t: i + 1, pri: "STAT", ph: 1 }; });
  return { rev: C.rev, mode: SL.length ? "teach" : "case", tab: "summary", phase: 1, hx: [], ex: [], orders, pend: [], misc: [], seen: [], interp: [], rep: [], ddx: [], dispo: null, slide: 0, notesOpen: false,
    visited: [], noteSel: null, timer: { acc: 0, start: null }, revealOK: false, oq: "", ocat: "", rsel: "all", evlog: [], evoff: [], evb: 0, rp: "engine", rpOpen: true, engHide: true, gstep: -1, gmax: -1, oseq: 100, unlocked: false, finished: false, guide: true, ans: {}, mcq: {}, alerts: [] };
}
let st = fresh();
{ const s = store.get(KEY(C.id)); if (s && s.rev === C.rev) st = Object.assign(st, s); else if (s) st.unlocked = !!s.unlocked; }
function save(){
  if (st.phase >= N) st.unlocked = true;
  if ((PATH.length && st.gstep >= PATH.length - 1) || (st.phase >= N && (has(st.visited, "debrief") || has(st.visited, "dx")))) st.finished = true;
  st.boxes = CORE.boxes(C, st); st.steps = PATH.length; st.phases = N; st.at = Date.now(); store.set(KEY(C.id), st);
}

/* ---------- the shell */
root.innerHTML = `
<header class="topbar">
  ${W.CONSULT_HOME ? `<a class="back" href="${esc(W.CONSULT_HOME)}" target="_blank" rel="noopener" title="The consult list"><span aria-hidden="true">‹</span> Consults</a>` : `<button type="button" class="back" data-act="home" title="Back to the consult list"><span aria-hidden="true">‹</span> Consults</button>`}
  <div class="ctitle">${esc(C.row.title || C.patient.name)}</div>
  ${SL.length ? `<div class="seg" role="group" aria-label="View"><button type="button" data-mode="teach">Slides</button><button type="button" data-mode="case">Chart</button></div>` : ""}
  <div class="tools">
    ${PATH.length ? `<div class="mode2" role="group" aria-label="Mode"><button type="button" data-study="0" title="For a room: you lead, the slides ask">Present</button><button type="button" data-study="1" title="For one learner: the guide explains, you answer, then you compare">Self-study</button></div>` : ""}
    <button type="button" class="tbtn timer" id="bTimer" data-act="timer" title="Start or pause the timer">00:00</button>
    <button type="button" class="tbtn" id="bPanel" data-act="panel" title="Show or hide the side panel (D)">Panel</button>
    <button type="button" class="tbtn" id="bPresenter" data-act="presenter" title="Speaker notes, guide and source key (P)">Speaker notes</button>
    ${C.glossary.length ? `<button type="button" class="tbtn" data-act="gloss" title="Glossary (G on a slide)">Glossary</button>` : ""}
    <button type="button" class="tbtn" id="bMenu" data-act="menu" aria-expanded="false" aria-controls="menu">Display</button>
    <button type="button" class="tbtn" data-act="help" title="Keyboard shortcuts">Help</button>
  </div>
  <div class="menu" id="menu" hidden></div>
</header>
<section class="caseview" id="caseView" hidden>
  <div class="ehr" id="ehr">
    <aside class="story" id="story" aria-label="Patient summary"></aside>
    <div class="ehr-center">
      <div class="encstrip" id="encstrip"></div>
      <nav class="acttabs" id="acttabs" aria-label="Chart sections"></nav>
      <main class="chartmain" id="chartmain" tabindex="-1"></main>
      <div class="gbar" id="gbar"></div>
    </div>
    <aside class="rpanel" id="rpanel" aria-label="Reasoning panel"><div class="rptabs" id="rptabs"></div><div class="rpbody" id="rpbody"></div></aside>
  </div>
</section>
<section class="teachview" id="teachView" hidden>
  <div class="stagewrap" id="stagewrap"><div class="stage" id="stage"></div><div class="overview" id="overview" hidden></div></div>
  <div class="notespanel" id="notesPanel" hidden></div>
  <div class="slidebar">
    <button type="button" class="tbtn" data-act="prev" title="Previous (←)">Back</button>
    <span class="cnt" id="slideCnt"></span>
    <button type="button" class="tbtn" data-act="next" title="Next (→)">Next</button>
    <button type="button" class="tbtn" data-act="overview" title="All slides (O)">Overview</button>
    <button type="button" class="tbtn" id="bNotes" data-act="notes" title="Notes (N)">Notes</button>
    <button type="button" class="tbtn resume" id="bResume" data-act="resume" title="Return to the current step (B)" hidden>Back to the path</button>
    <span class="owedline" role="status"></span><span class="pace" id="pace"></span><span class="ttl" id="slideTtl"></span>
  </div>
</section>
<div class="lightbox" id="lightbox" role="dialog" aria-label="Image" hidden>
  <div class="lb-bar"><span class="lb-n" id="lbN"></span><button type="button" data-act="lb-size" id="lbSize">Actual size</button><button type="button" data-act="lb-prev">Previous</button><button type="button" data-act="lb-next">Next</button><button type="button" data-act="lb-close">Close</button></div>
  <div class="lb-pic" id="lbPic"><img id="lbImg" alt=""></div><div class="cap" id="lbCap"></div>
</div>
<div class="layers" id="layers"></div>
<div class="toasts" id="toasts" aria-live="polite"></div>`;
DOC.title = C.row.title || C.patient.name;

/* ---------- widgets: figures mounted by the kits in engine/ and by the case */
const CTX = { id: C.id, pack: C, base: C.base, url: C.url, img: C.img, T, H, reduced: REDUCE, viewer: (ref, o) => openViewer(ref, o) };
function mount(el){
  if (!el || !el.querySelector("[data-anim],[data-chart]")) return;
  W.CONSULT = CTX; $$('[data-anim="course"]', el).forEach(x => mountCourse(x, x.dataset.size || (x.closest(".slide") ? "slide" : "page")));
  (CASEW[C.id] || []).concat(W.WIDGETS || []).forEach(f => { try { f(el); } catch(err){ console.error(err); } });
  $$("[data-anim]", el).forEach(x => { if (!x.__api && !x.dataset.missing){ x.dataset.missing = "1"; x.innerHTML = `<p class="anim-missing">This figure is not available in this copy.</p>`; console.info(`[${C.id}] no module mounted data-anim="${x.dataset.anim}"`); } });
}
function unmount(el){ if (el) $$("[data-anim],[data-chart]", el).forEach(x => { const a = x.__api; if (a && a.destroy){ try { a.destroy(); } catch(err){ console.error(err); } } x.__api = null; }); }
const setHTML = (el, html) => { unmount(el); el.innerHTML = html; mount(el); };
const animHTML = (a, cls) => a ? `<div class="${cls || "fig-anim"}" data-anim="${esc(a.anim || a.kind)}" data-opts="${esc(JSON.stringify(a.opts || {}))}"></div>` : "";

/* ---------- timer and pace */
let tick = null;
const elapsed = () => st.timer.acc + (st.timer.start ? Date.now() - st.timer.start : 0);
function renderTimer(){
  const s = Math.floor(elapsed() / 1000), el = q("#bTimer");
  el.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; el.classList.toggle("run", !!st.timer.start); renderPace();
}
function toggleTimer(){
  if (st.timer.start){ st.timer.acc += Date.now() - st.timer.start; st.timer.start = null; } else st.timer.start = Date.now();
  save(); renderTimer(); ensureTick();
}
function ensureTick(){ if (st.timer.start && !tick) tick = setInterval(renderTimer, 1000); if (!st.timer.start && tick){ clearInterval(tick); tick = null; } }
const planAt = i => { let t = 1; for (let k = 0; k <= i && k < PATH.length; k++) t += PATH[k].t || 0; return t; };   /* the title slide takes the first minute */
function paceText(){
  const i = st.gstep; if (!PATH.length) return ""; if (i < 0) return "Not started";
  const run = !!st.timer.start || st.timer.acc > 0, d = elapsed() / 60000 - planAt(i);
  return `Step ${i + 1} of ${PATH.length} ${study() ? "" : ` · plan ${mmss(planAt(i))}`}${run && !study() ? ` · ${d >= 0 ? "+" : "−"}${mmss(d)}` : ""}`;
}
function renderPace(){
  const late = !study() && st.gstep >= 0 && (!!st.timer.start || st.timer.acc > 0) && elapsed() / 60000 - planAt(st.gstep) > 2;
  ["#pace", "#paceCase"].forEach(s => { const el = q(s); if (el){ el.textContent = paceText(); el.classList.toggle("late", late); } });
}

/* ---------- toasts, reference popover, windows, lightbox */
function toast(html, fn){
  const box = q("#toasts"), t = DOC.createElement("button"); t.type = "button"; t.className = "toast" + (fn ? " link" : ""); t.innerHTML = html;
  t.addEventListener("click", () => { t.remove(); if (fn) fn(); }); box.appendChild(t); later(() => t.remove(), 6000);
  while (box.children.length > 3) box.firstElementChild.remove();
}
let pop = null;
function closePop(){ if (pop){ pop.remove(); pop = null; } }
function refPopover(el){
  closePop();
  const html = (el.dataset.n || "").split(",").map(Number).filter(Boolean).map(n => { const r = C.refs[n - 1]; return r ? `<p><b>${n}</b> ${r.html}</p>` : ""; }).join(""); if (!html) return;
  pop = DOC.createElement("div"); pop.className = "refpop"; pop.setAttribute("role", "note"); pop.innerHTML = html; root.appendChild(pop);
  const r = el.getBoundingClientRect(), w = Math.min(520, W.innerWidth - 24); pop.style.width = w + "px";
  pop.style.left = clamp(r.left - 20, 12, Math.max(12, W.innerWidth - w - 12)) + "px";
  const h = pop.offsetHeight; pop.style.top = (r.bottom + 8 + h > W.innerHeight - 8 ? Math.max(8, r.top - h - 8) : r.bottom + 8) + "px";
}
let focusBack = null;
/* buttons: [{ label, act, id, primary, quiet }]; the default is one Close button */
function modal(id, html, o){
  o = o || {}; closeModal(id);
  if (!q(".modal")) focusBack = DOC.activeElement;
  const m = DOC.createElement("div"); m.id = id; m.className = "modal " + (o.cls || "");
  const btns = o.buttons || [{ label: "Close", act: "close", primary: true }];
  m.innerHTML = `<div class="box ${o.size || "wide"}" role="dialog" aria-modal="true" aria-labelledby="${id}-t">${html.replace("<h3", `<h3 id="${id}-t"`)}<div class="row">${btns.map(b => `<button type="button" class="btn${b.primary ? "" : " ghost"}${b.quiet ? " quiet" : ""}" data-act="${b.act}"${b.id ? ` data-id="${esc(b.id)}"` : ""} data-win="${id}">${esc(b.label)}</button>`).join("")}</div></div>`;
  q("#layers").appendChild(m); mount(m);
  const f = $(".row .btn:not(.ghost)", m) || $("button", m); if (f) f.focus({ preventScroll: true });
  return m;
}
function closeModal(id){
  const m = id ? q("#" + id) : qa(".modal").pop(); if (!m) return false;
  $$("video", m).forEach(v => { try { v.pause(); } catch(e){} }); unmount(m); m.remove();
  if (!q(".modal") && focusBack && focusBack.isConnected){ focusBack.focus({ preventScroll: true }); focusBack = null; }
  return true;
}
let lb = { keys: [], i: 0 };
const preReveal = () => st.phase < N;
const imgMeta = k => { const m = C.images[k] || {}; return preReveal() && m.pre ? { cap: m.pre.cap, credit: m.pre.credit || "Credit and license: see the credits slide." } : m; };
function openLB(keys, i, chart){ lb = { keys, i: Math.max(0, i), chart: !!chart }; q("#lightbox").hidden = false; drawLB(); q('[data-act="lb-close"]').focus({ preventScroll: true }); }
function drawLB(){
  const k = lb.keys[lb.i], m = lb.chart ? imgMeta(k) : C.images[k] || {}, n = lb.keys.length;
  q("#lbImg").src = C.img(k); q("#lbImg").alt = X(m.cap); q("#lbCap").innerHTML = `${T(m.cap)}<small>${H(m.credit || "")}</small>`; lbSize(false);
  q("#lbN").textContent = n > 1 ? `${lb.i + 1} of ${n}` : ""; qa('[data-act="lb-prev"],[data-act="lb-next"]').forEach(b => { b.hidden = n < 2; });
}
function lbSize(big){ q("#lightbox").classList.toggle("big", big); q("#lbSize").textContent = big ? "Fit to screen" : "Actual size"; }
const lbStep = d => { lb.i = (lb.i + d + lb.keys.length) % lb.keys.length; drawLB(); };

/* ---------- tabs */
const minPhase = t => {
  const x = (C.tabs || {})[t]; if (x) return x;
  if (t === "dx" || t === "debrief") return N;
  if (t === "mar") return Math.min(N, ...C.mar.map(m => m.phase || 1));
  if (t === "timeline") return Math.min(2, N);
  return 1;
};
const TABS = [
  { id: "summary", label: "Summary" }, { id: "history", label: "History", if: C.history.length }, { id: "exam", label: "Exam", if: C.EXALL.length },
  { id: "orders", label: "Orders" }, { id: "results", label: "Results" }, { id: "imaging", label: "Imaging" }, { id: "notes", label: "Notes", if: C.notes.length },
  { id: "flow", label: "Flowsheets", if: C.vitals.length || C.flowsheets.length }, { id: "mar", label: "MAR", if: C.mar.length }, { id: "dispo", label: C.dispo && C.dispo.tab || "Disposition", if: C.dispo },
  { id: "timeline", label: "Timeline", if: C.timeline.length }, { id: "dx", label: "Diagnosis", if: C.dx }, { id: "cost", label: "Costs" }, { id: "debrief", label: "Debrief", if: N > 1 }, { id: "key", label: "Source key", presenter: true, if: C.provenance.length || C.credits.length }
].filter(t => t.if === undefined || !!t.if).map(t => Object.assign(t, { min: minPhase(t.id) }));
const tabOK = id => TABS.some(t => t.id === id);

function renderCase(){
  renderStory(); renderStrip(); renderTabs(); renderSection(); renderRP(); renderGBar();
  q("#ehr").classList.toggle("rp-closed", !st.rpOpen); q("#bPanel").setAttribute("aria-pressed", String(!!st.rpOpen));
}
/* a row of the chart is there from its phase on; with after it waits for a question, a maneuver or a step of the running path */
const due = r => CORE.isDue(C, st, r);
const visVitals = () => C.vitals.filter(due);
const minutes = CORE.minutes;
/* the last vitals that are not later than the clock of the path */
function lastVitals(){ const V = visVitals(), k = clockNow(), b = CORE.openNow(C, st).find(x => x.cur), now = k ? minutes(k.t) : CORE.onPath(st) ? null : minutes(CORE.hourOf(C, st)), T = now == null || now === false ? [] : V.filter(v => { const t = minutes(v.t); return t != null && t <= now; }); return (T.length ? T : V).slice(-1)[0]; }
const codes = () => C.dxCodes.filter(due);
const consultName = o => cap1(o.name.replace(/^consult(ation)?\s*(to|with|:|,)?\s*/i, "").replace(/,?\s*consult(ation)?$/i, ""));
const initials = () => String(C.patient.initials || C.patient.name).replace(/[^A-Z]/g, "").slice(0, 2);
function renderStory(){
  const p = C.patient, v = lastVitals(), ph = phase(st.phase);
  const cons = ["Neurology"].concat(Object.keys(st.orders).filter(id => ORD[id] && ORD[id].kind === "consult" && st.orders[id].s === "final").map(id => consultName(ORD[id])));
  const all = String(p.allergies || ""), none = !all || /^(nkda|none|no known)/i.test(all);
  const dl = rows => `<dl class="sb-dl">${rows.filter(r => r[1]).map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join("")}</dl>`;
  q("#story").innerHTML = `
    <div class="sb-id">${p.portrait ? `<button type="button" class="avatar" data-act="face" title="Portrait (illustration)"><img src="${esc(C.url(p.portrait))}" alt="Illustrated portrait of the patient"></button>` : `<div class="avatar none">${esc(initials())}</div>`}<div><div class="sb-name">${esc(p.name)}</div><div class="sb-sub">${esc([String(p.age).replace(/ y$/, " years"), { M: "man", F: "woman" }[p.sex] || ""].filter(Boolean).join(", "))}${p.job ? `<br>${esc(p.job)}` : ""}</div></div></div>
    <div class="sb-all ${none ? "" : "yes"}">${none ? "No known allergies" : `Allergies: <b>${esc(all)}</b>`}</div>
    ${dl([["MRN", esc(p.mrn)], ["Born", esc(p.dob)], ["Code", esc(p.code)], ["Hand", esc(p.hand)], ["Height", esc(p.height)], ["Weight", esc(p.weight)], ["BMI", esc(p.bmi)], ["PCP", esc(p.pcp)]])}
    <h4 class="sb-sec">Encounter</h4>
    ${dl([["Type", esc(ph.encounter)], ["Where", esc(ph.location)], ["Attending", esc(ph.attending)], ["Consults", esc(cons.slice(0, 4).join(", ")) + (cons.length > 4 ? ` <button type="button" class="linkbtn" data-rsel="cons">and ${cons.length - 4} more</button>` : "")], ["Reason", esc(p.cc || C.dxCodes.filter(d => !d.phase || d.phase === 1).map(d => d.n).join(", "))]])}
    ${v ? `<h4 class="sb-sec">Last vitals <small>${esc(String(v.t).replace(/ \(.*\)/, ""))}</small></h4><div class="sb-vit">${[["T", v.T], ["HR", v.HR], ["BP", v.BP], ["RR", v.RR], ["SpO₂", v.SpO2]].filter(x => x[1]).map(([k, x]) => `<span>${k} <b>${esc(x)}</b></span>`).join("")}</div>` : ""}
    <div id="costbox"></div>`;
  renderCostBox();
}
/* the clock of a time-critical case: the last act.clock on the path so far, otherwise the phase's own time */
function clockNow(){
  for (let i = Math.min(st.gstep, PATH.length - 1); i >= 0; i--) if (PATH[i].act.clock) return (PATH[st.gstep].phase || 1) >= st.phase ? PATH[i].act.clock : null;
  return null;
}
function clockHTML(){
  const c = clockNow(), h = !CORE.onPath(st) && (st.hour || {})[st.phase]; if (!c || h) return h || phase(st.phase).when ? `<span>${esc(h || phase(st.phase).when)}</span>` : "";
  return [["Case time", c.t]].concat(arr(c.k)).filter(x => x[1]).map(([k, v]) => `<span>${esc(k)} <b>${esc(v)}</b></span>`).join("");
}
function renderStrip(){
  q("#encstrip").innerHTML = `<div class="phases">${C.phases.map(p => `<button type="button" class="phase${p.n < st.phase ? " done" : ""}" data-phase="${p.n}" ${p.n === st.phase ? 'aria-current="step"' : ""} title="${esc(p.sub)}"><span class="n">${p.n}</span>${esc(p.label)}</button>`).join("")}</div>
    <div class="clock">${clockHTML()}</div>${(m => m ? `<button type="button" class="tbtn" data-act="now-later" title="Later in this phase${m.when ? ": " + esc(m.when) : ""}">Time passes</button>` : "")(CORE.nextMoment(C, st))}<button type="button" class="tbtn" data-act="next-phase" ${st.phase >= N ? "disabled" : ""}>Next phase</button>`;
}
/* the catalog calls every reported study "img"; the Imaging tab takes the pictures (these catalog groups) and anything that opens in the viewer */
const PICTURES = { ct: 1, mri: 1, spine: 1, vasc: 1, nuc: 1, img: 1 };
const isImaging = id => !!ORD[id] && ((ORD[id].kind === "img" && !!PICTURES[ORD[id].cat]) || !!(ORD[id].result || {}).viewer);
const newIds = () => Object.keys(st.orders).filter(id => ORD[id] && st.orders[id].s === "final" && !has(st.seen, id));
function renderTabs(){
  q("#acttabs").innerHTML = TABS.filter(t => (!t.presenter || prefs.presenter) && (t.id !== "debrief" || st.phase >= N)).map(t => {
    const lock = st.phase < t.min; let b = "";
    if (t.id === "results"){ const n = newIds().filter(id => !isImaging(id)).length; if (n) b = `<span class="new">${n}<i> new</i></span>`; }
    if (t.id === "imaging"){ const n = newIds().filter(isImaging).length; if (n) b = `<span class="new">${n}<i> new</i></span>`; }
    if (t.id === "orders" && st.pend.length) b = `<span class="new">${st.pend.length}<i> pended</i></span>`;
    if (t.id === "history") b = `<span class="cnt">${C.history.filter(h => has(st.hx, h.id)).length}/${C.history.filter(due).length}</span>`;
    if (t.id === "exam") b = `<span class="cnt">${C.EXALL.filter(x => has(st.ex, x.id)).length}/${C.EXALL.filter(due).length}</span>`;
    return `<button type="button" class="atab${lock ? " locked" : ""}" data-tab="${t.id}" ${st.tab === t.id ? 'aria-current="page"' : ""} ${lock ? `title="Opens in phase ${t.min}, ${esc(phase(t.min).label)}"` : ""}>${esc(t.label)}${lock ? "" : b}</button>`;
  }).join("");
  const box = q("#acttabs"), c = $("[aria-current]", box); if (c && c.offsetLeft + c.offsetWidth > box.clientWidth) box.scrollLeft = c.offsetLeft - 40;
}
/* on a phone the page scrolls, not the chart */
function toTop(){ q("#chartmain").scrollTop = 0; if (media("(max-width: 860px)")) W.scrollTo(0, 0); }
function goTab(tab){
  if (!tabOK(tab)) return; st.tab = tab; if (!has(st.visited, tab)) st.visited.push(tab);
  save(); renderTabs(); renderSection(); toTop();
}
function renderSection(){
  const m = q("#chartmain"); let t = TABS.find(x => x.id === st.tab) || TABS[0];
  if (t.presenter && !prefs.presenter){ st.tab = "summary"; t = TABS[0]; }
  if (st.phase < t.min) return setHTML(m, `<div class="sechead"><h2>${esc(t.label)}</h2></div><div class="lockmsg"><p>This opens in phase ${t.min}, ${esc(phase(t.min).label)}.</p><button type="button" class="btn ghost" data-setphase="${t.min}">Go to phase ${t.min}</button></div>`);
  const f = { summary: vSummary, history: vHistory, exam: vExam, orders: vOrders, results: vResults, imaging: vImaging, notes: vNotes, flow: vFlow, mar: vMar, dispo: vDispo, timeline: vTimeline, dx: vDx, cost: vCost, debrief: vDebrief, key: vKey }[t.id];
  setHTML(m, f());
  if (t.id === "results" || t.id === "imaging") markSeen(); renderGBar();
}
const head = (title, text, act) => `<div class="sechead"><div><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>${act ? `<div class="act">${act}</div>` : ""}</div>`;
const actBtn = (act, label) => `<button type="button" class="btn ghost small" data-act="${act}">${label}</button>`;

/* ---------- summary */
function vSummary(){
  const c = C.consult, tr = C.triage, ho = C.handoff, v = C.vitals[0], fresh0 = newIds(), notes = C.notes.filter(due);
  const steps = [["history", "Take the history"], ["exam", "Examine the patient"], ["orders", "Place orders and watch the cost"], ["results", "Review the results"], ["imaging", "Look at the images"], ["dispo", C.dispo && C.dispo.step || "Make the decision"], ["cost", "Review the cost"]].filter(s => tabOK(s[0]));
  const vit = v ? [["Temp", v.T], ["Heart rate", v.HR], ["Blood pressure", v.BP], ["Resp. rate", v.RR], ["SpO₂", v.SpO2], ["Pain", v.pain]].concat(arr(v.more)).filter(x => x[1]) : [];
  return head("Summary", [c.time, c.from ? "consult from " + c.from : "", c.urgency].filter(Boolean).map(esc).join(" · ")) + `
  <div class="sum"><div>
  <div class="sheet"><h3>Consult request</h3>
    ${tr && tr.cc ? `<p class="quote">${T(tr.cc)}</p>` : ""}<p>${T(c.reason)}</p><p class="consultq"><b>Question</b> ${T(c.question)}</p>
    ${ho ? `<h3>Handoff</h3><p class="muted small">${esc([ho.from, ho.time].filter(Boolean).join(" · "))}</p><p>${T(ho.note)}</p>` : ""}</div>
  <div class="sheet"><h3>Notes</h3>${notes.length ? `<ul class="rows">${notes.map(n => `<li><button type="button" class="linkbtn" data-note="${n.id}">${esc(n.title)}</button> <span class="muted small">${esc(n.time)}</span></li>`).join("")}</ul>` : `<p class="muted">No notes yet.</p>`}</div></div>
  <div>${vit.length || codes().length ? `<div class="sheet">` : ""}${vit.length ? `<h3>${tr ? "Triage vitals" : "Vitals"} <small>${esc(v.t)}</small></h3><dl class="kv">${vit.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>` : ""}
    ${codes().length ? `<h3>Encounter diagnoses</h3><ul class="rows">${codes().map(d => `<li>${esc(d.n)} <span class="code">${esc(d.code)}</span></li>`).join("")}</ul>` : ""}${vit.length || codes().length ? "</div>" : ""}
  <div class="sheet"><h3>New results <small>${fresh0.length || "none"}</small></h3>${fresh0.length ? `<ul class="rows">${fresh0.map(id => `<li><button type="button" class="linkbtn" data-view="${id}">${esc(ORD[id].name)}</button></li>`).join("")}</ul>` : `<p class="muted">Nothing new.</p>`}</div>
  </div></div>
  <div class="sheet todo"><h3>Your consult</h3><div class="steps">${steps.map(([id, l]) => `<button type="button" data-tab="${id}" class="${has(st.visited, id) ? "done" : ""}">${esc(l)}</button>`).join("")}</div></div>`;
}

/* ---------- history and exam */
const stepNow = () => (PATH[st.gstep] || {}).act || {};
const dayOne = () => st.phase > 1 ? `<p class="dayone">${esc(C.recorded || `As recorded when you first saw ${C.pro.obj}${C.phases[0].when ? ", " + C.phases[0].when : ""}. What changed later is in the notes and flowsheets.`)}</p>` : "";
const nowBlocks = kind => CORE.openNow(C, st).filter(b => b[kind].length);
const passHTML = () => { const b = CORE.nextMoment(C, st); return b ? `<p class="passes"><button type="button" class="btn ghost small" data-act="now-later">Time passes${b.when ? ": " + esc(b.when) : ""}</button></p>` : ""; };
let FREE = "";                                                                 /* what became of the last question in the learner's own words */
const freeForm = (kind, ph, label) => `<form class="freeq" data-free="${kind}" autocomplete="off"><input type="text" id="free-${kind}" placeholder="${ph}" aria-label="${ph}"><button type="submit" class="btn small">${label}</button></form><p class="freenote" role="status">${FREE}</p>`;
function askFree(kind, text){
  text = (text || "").trim(); if (!text) return; const L = CORE.freeText(C, kind, text, st), near = arr(L.close).map(x => `<button type="button" class="linkbtn" data-near="${kind}:${x.id}">${esc(kind === "hx" ? x.q : x.m)}</button>`).join(" · "); FREE = "";
  if (!L.length) FREE = `“${esc(text)}”: ` + (near ? `nothing in this case fits well. Did you mean: ${near}` : kind === "hx" ? `${C.pro.sub} ${C.pro.sub === "they" ? "have" : "has"} no answer to that. Try other words, or one of the questions below.` : `not recorded in this case.${CORE.elsewhere(text)} Try other words, or one of the maneuvers below.`);
  else if (arr(L.miss).length) FREE = `Not recorded in this case: ${esc(L.miss.join(", "))}.`;
  showAsked(kind, L.map(x => x.id)); if (L.length && FREE) toast(`Not recorded in this case: ${L.miss.join(", ")}.`);
}
function showAsked(kind, ids){
  reveal(kind, ids); save(); renderSection(); renderTabs(); if (!ids.length) return;
  const n = q("#i-" + W.CSS.escape(ids[0])); if (n) n.scrollIntoView({ block: "center" });
  ids.forEach(id => { const e = q("#i-" + W.CSS.escape(id)); if (e){ e.classList.add("hit"); later(() => e.classList.remove("hit"), 2600); } });
}
function vHistory(){
  const NB = nowBlocks("hx");
  return head("History", T(C.historyIntro || `Ask a question to hear what ${C.pro.sub} ${C.pro.sub === "they" ? "say" : "says"}. A + marks a question people often forget.`), actBtn("hx-all", "Show all") + actBtn("hx-none", "Hide answers")) + freeForm("hx", `Ask ${C.pro.obj} or the family in your own words`, "Ask") + passHTML() +
    NB.map(b => `<section class="qa-group nowg"><h3>${b.cur ? "Ask again now" : "Asked again"} <small>${esc(b.when)}</small></h3>${b.lead ? `<p class="muted small">${T(b.lead)}</p>` : ""}<div class="qa-grid">${b.hx.map(qaHTML).join("")}</div></section>`).join("") + dayOne() +
    [...new Set(C.history.filter(due).map(h => h.g))].map(g => `<section class="qa-group"><h3>${esc(g)}</h3><div class="qa-grid">${C.history.filter(h => h.g === g && due(h)).map(qaHTML).join("")}</div></section>`).join("");
}
function qaHTML(h){
  const open = has(st.hx, h.id), now = open && has(stepNow().hx, h.id);
  return `<button type="button" class="qa${open ? " open" : ""}${now ? " now" : ""}" data-hx="${h.id}" id="i-${h.id}" aria-expanded="${open}"><span class="q">${esc(h.q)}${h.extra ? '<span class="plus" title="Often forgotten">+</span>' : ""}</span>${open ? `<span class="a">${T(h.a)}</span>` : ""}</button>`;
}
const tableHTML = t => t ? `<table class="mini"><thead><tr>${arr(t.cols).map(c => `<th>${T(c)}</th>`).join("")}</tr></thead><tbody>${arr(t.rows).map(r => `<tr>${r.map((c, i) => i ? `<td>${T(c)}</td>` : `<th scope="row">${T(c)}</th>`).join("")}</tr>`).join("")}</tbody></table>` : "";
function exRow(it){
  const open = has(st.ex, it.id), now = open && has(stepNow().ex, it.id); let f = "";
  if (open){
    f = (it.f ? `<span class="t">${T(it.f)}</span>` : "") + (it.abn ? ` <span class="tag">Abnormal</span>` : "") + tableHTML(C.tables[it.table]) + (it.why ? `<details class="why" ${st.phase >= N ? "open" : ""}><summary>Why it matters</summary>${T(it.why)}</details>` : "");
    const media = arr(it.img).filter(k => C.images[k]).map(k => thumbHTML(k)).join("") +
      (it.video && C.clips[it.video] ? `<button type="button" class="vbtn" data-clip="${esc(it.video)}">${esc(C.clips[it.video].label || "Video")}</button>` : "") + (it.anim ? `<button type="button" class="vbtn" data-exanim="${it.id}">${esc(it.anim.label || "Animation")}</button>` : "");
    if (media) f += `<span class="media">${media}</span>`;
  } else f = `<span class="hid">Not examined yet</span>`;
  return `<div class="exrow${open ? " open" : ""}${it.abn ? " abn" : ""}${now ? " now" : ""}" data-ex="${it.id}" id="i-${it.id}"><button type="button" class="m" aria-expanded="${open}">${esc(it.m)}${it.extra ? '<span class="plus" title="Extra maneuver">+</span>' : ""}</button><div class="f">${f}</div></div>`;
}
const thumbHTML = (k, label) => `<button type="button" class="thumb" data-lb="${esc(k)}"><img src="${esc(C.img(k))}" alt="" loading="lazy"><span>${esc(label || X(imgMeta(k).cap).split(/[.:](?=\s|$)/)[0] || "Picture")}</span></button>`;
function vExam(){
  const NB = nowBlocks("ex");
  return head("Examination", T(C.examIntro || "Choose a maneuver to see the finding. A + marks an extra maneuver an expert would add."), actBtn("ex-all", "Show all") + actBtn("ex-none", "Hide findings")) + freeForm("ex", "Name a maneuver in your own words", "Examine") + passHTML() +
    NB.map(b => `<section class="exgroup nowg"><div class="gh"><h3>${b.cur ? "Examine again now" : "Examined again"} <small>${esc(b.when)}</small></h3><button type="button" class="linkbtn" data-exnow="${b.n}:${b.j}">Examine all</button></div>${b.lead ? `<p class="muted small nowlead">${T(b.lead)}</p>` : ""}${b.ex.map(exRow).join("")}</section>`).join("") + dayOne() +
    C.exam.map((g, i) => `<section class="exgroup"><div class="gh"><h3>${esc(g.group)}</h3><button type="button" class="linkbtn" data-exgroup="${i}">Examine all</button></div>${arr(g.items).filter(due).map(exRow).join("")}</section>`).join("");
}
function reveal(kind, ids, by){                                                    /* kind "hx" or "ex" */
  const M = kind === "hx" ? HX : EXM, add = arr(ids).filter(id => M[id] && !has(st[kind], id));
  add.forEach(id => { st[kind].push(id); const k = M[id].is; if (k && ORD[k] && !st.orders[k]){ st.orders[k] = { s: "final", by: by || "you", ph: st.phase, t: ++st.oseq, pri: "Routine" }; if (!has(st.seen, k)) st.seen.push(k); } }); evAdd([].concat(...add.map(id => arr(M[id].ev).map(f => [f, kind + ":" + id])))); return add.length;
}
const swap = (el, html) => { const d = DOC.createElement("div"); d.innerHTML = html; unmount(el); el.replaceWith(d.firstElementChild); };

/* ---------- notes, flowsheets, MAR, timeline */
function vNotes(){
  const shown = C.notes.filter(due); if (!shown.length) return head("Notes") + `<p class="muted">No notes yet.</p>`;
  const sel = shown.find(n => n.id === st.noteSel) || shown[0];                 /* veil: the team's own reasoning stays closed until the learner has written a plan, or the path shows the note */
  const veiled = sel.veil && !has(arr(st.unveil), sel.id) && !PATH.slice(0, st.gmax + 1).some(s => s.act.note === sel.id && !s.act.keepVeil);
  const own = st.alerts.filter(a => a.act === "go" && ORD[a.id] && st.orders[a.id] && !(has(K.team, a.id) && (ORD[a.id].rphase || 1) <= (st.orders[a.id].ph || 1))).map(a => ORD[a.id].name).concat(C.dispo && st.dispo && st.dispo !== C.dispo.actual ? arr(C.dispo.options).filter(o => o.id === st.dispo).map(o => o.label) : []);
  return head("Notes", "New notes appear as the case moves forward." + (st.phase > 1 && !own.length ? " They follow what the team did, which may differ from your orders." : "") + (own.length && st.phase > 1 ? ` <b>They follow what the team did. You went another way: ${own.slice(0, 4).map(esc).join("; ")}.</b>` : "")) + `<div class="notes-wrap"><nav class="notelist" aria-label="Notes">${shown.map(n => `<button type="button" data-note="${n.id}" ${n.id === sel.id ? 'aria-current="true"' : ""}><b>${esc(n.title)}</b><small>${esc(n.time)} · ${esc(n.author)}</small></button>`).join("")}</nav>
  <article class="doc"><h3>${esc(sel.title)}</h3><p class="by">${esc(sel.author)} · ${esc(sel.time)}</p>${veiled ? `<div class="eng-veil"><p>${typeof sel.veil === "string" ? T(sel.veil) : "This note holds the team’s reasoning and plan. Write down your own first, then open it."}</p><p><button type="button" class="btn small" data-unveil="${sel.id}">Open the note</button></p></div>` : H(sel.body)}</article></div>`;
}
function vFlow(){
  const t = C.triage, vs = visVitals(), extra = [...new Set([].concat(...vs.map(v => arr(v.more).map(m => m[0]))))], cols = [["T", "Temp"], ["HR", "HR"], ["BP", "BP"], ["RR", "RR"], ["SpO2", "SpO₂"], ["pain", "Pain"]].filter(c => vs.some(v => v[c[0]]));
  const more = (v, n) => { const m = arr(v.more).find(x => x[0] === n); return m ? esc(m[1]) : ""; };
  const sheets = C.flowsheets.filter(due).map(f => { const k = Object.keys(f.rowAfter || {}).map(Number).sort((x, y) => x - y).find(i => !due({ after: f.rowAfter[i] })); return k == null ? f : Object.assign({}, f, { rows: arr(f.rows).slice(0, k), chart: null }); });    /* rowAfter: { 5: "p-tube" } = row 5 and those below it wait for that step, and so does the chart */
  return head("Flowsheets", t ? [t.time ? t.time + " arrival" : "", t.arrival, t.esi].filter(Boolean).map(esc).join(" · ") : "") +
  (vs.length ? `<div class="sheet"><h3>Vital signs</h3><div class="xscroll"><table class="res flowt"><thead><tr><th>Time</th>${cols.map(c => `<th>${c[1]}</th>`).join("")}${extra.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${vs.map(v => `<tr><td>${esc(v.t)}</td>${cols.map(c => `<td class="v">${esc(v[c[0]])}</td>`).join("")}${extra.map(x => `<td class="v">${more(v, x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>` : "") +
  sheets.map(f => `<div class="sheet" id="fs-${esc(f.id)}"><h3>${esc(f.title)}</h3>${f.chart && W.ConsultCharts ? `<div class="flowchart">${W.ConsultCharts.line(f.chart, { title: f.title })}</div>` : ""}${arr(f.rows).length ? `<div class="xscroll"><table class="res flowt"><thead><tr>${arr(f.cols).map(c => `<th>${T(c)}</th>`).join("")}</tr></thead><tbody>${f.rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="v"' : ""}>${T(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}${f.note && (!f.noteAfter || due({ after: f.noteAfter })) ? `<p class="muted small">${T(f.note)}</p>` : ""}</div>`).join("") +
  (t && t.note ? `<div class="sheet"><h3>Triage note</h3>${t.cc ? `<p class="quote">${T(t.cc)}</p>` : ""}<p>${T(t.note)}</p></div>` : "");
}
const stopRow = s => { const d = arr(st.stops).find(x => x.id === s.id); return `<div class="stoprow${d && !d.no ? " off" : ""}"><b>${esc(s.med)}</b>${d ? `<span>${d.no ? "<b>Goes on.</b> " : ""}${T(d.text)}</span>` : `<button type="button" class="btn ghost small" data-stop="${esc(s.id)}">Stop</button>`}</div>`; };
function vMar(){
  const done = arr(st.stops), L = CORE.stoppable(C, st).filter(s => !s.auto || !C.stops.length || done.some(x => x.id === s.id)),    /* the rest of the MAR can still be stopped by name, in the order search */
    own = Object.keys(st.orders).filter(id => ORD[id] && ORD[id].kind === "tx" && st.orders[id].by === "you" && st.orders[id].s === "final" && !notDone(ORD[id]) && !CORE.wanted(C, id)), w1 = own.map(id => CORE.words(ORD[id].name)[0]);
  const said = m => !(/not given|never|held back/i.test(plainText(m.med) + " " + plainText(m.given)) && CORE.words(m.med).some(w => has(w1, w)));      /* "never given" is wrong once the learner gave it */
  return head("Medication administration record") + (L.length ? `<div class="sheet"><h3>Stop or hold a drug</h3><p class="muted small">Home medicines and drugs that are running. Stop what does harm or has done its work.</p><div class="stops">${L.map(stopRow).join("")}</div></div>` : "") + (own.length ? `<div class="sheet xscroll"><h3>Given on your order</h3><p class="muted small">Outside the plan of the team. The case goes on as the team treated ${esc(C.pro.obj)}.</p><table class="res mar"><tbody>${own.map(id => `<tr><td><b>${esc(ORD[id].name)}</b></td><td>${esc(whenOf(id))}</td><td>${T(CORE.resultOf(ORD[id], st.orders[id]).effect || CORE.resultOf(ORD[id], st.orders[id]).action || "")}</td></tr>`).join("")}</tbody></table></div>` : "") + `
  <div class="sheet xscroll"><table class="res mar"><thead><tr><th>Medication</th><th>Given</th><th>Notes</th></tr></thead><tbody>${C.mar.filter(due).filter(said).map(m => `<tr><td><b>${T(m.med)}</b></td><td>${T(m.given)}</td><td>${T(m.note)}</td></tr>`).join("")}</tbody></table></div>`;
}
function stopDrug(id, path){
  const s = CORE.stoppable(C, st).find(x => x.id === id) || (path && C.stops.find(x => x.id === id)); if (!s || arr(st.stops).some(x => x.id === id && !x.no)) return null;
  const s1 = CORE.over(s, st.phase), d = { id, med: s.med, phase: st.phase, good: s1.good, no: (s1.good === false || !!s.auto) && !path, text: s1.text || (s.auto ? "Noted. The team went on with it: the table below shows the doses." : "Stopped on your order. The notes show what the team did.") }; st.stops = arr(st.stops).filter(x => x.id !== id).concat(d);
  if (!d.no){ evAdd(arr(s.ev).map(f => [f, "stop:" + id])); if (s.is && ORD[s.is] && !st.orders[s.is]) st.orders[s.is] = { s: "final", by: path ? "path" : "you", ph: st.phase, t: ++st.oseq, pri: "Routine" }; } save(); return d;
}
function vTimeline(){
  return head("Timeline", "Later events appear as the case moves forward.") + `<div class="sheet"><dl class="tl">${C.timeline.filter(due).map(e => `<div><dt>${esc(e.t)}</dt><dd>${T(e.e)}</dd></div>`).join("")}</dl></div>`;
}

/* ---------- decision, diagnosis, source key */
function vDispo(){
  const d = C.dispo, k = st.dispo; if (d.after && k == null && st.phase === dispoPhase && !due({ after: d.after })) return head(esc(d.tab || "Disposition")) + `<p class="muted">Nobody has asked yet. The question comes later in this phase.</p>` + passHTML();
  return head(esc(d.tab || "Disposition"), "Decide first, then see what happened.") + `<div class="sheet"><p class="dq">${T(d.q)}</p><div class="opts">${arr(d.options).map(o => `<button type="button" class="optc${k === o.id ? " sel" : ""}${k && o.id === d.actual ? " right" : ""}" data-dispo="${esc(o.id)}" aria-pressed="${k === o.id}"><b>${esc(o.label)}</b><small>${T(o.detail)}</small>${k && o.id === d.actual ? '<span class="was">What was done</span>' : ""}</button>`).join("")}</div>
  ${k ? `${(x => x && x.then ? `<div class="revealbox mine"><b>If you do that.</b> ${H(x.then)}</div>` : "")(k !== d.actual && arr(d.options).find(o => o.id === k))}<div class="revealbox">${H(d.reveal)}</div>` : study() ? `<p class="muted small">Choose one to see what was done.</p>` : `<button type="button" class="btn ghost small" data-dispo="__reveal">Show without deciding</button>`}</div>`;
}
function vDx(){
  const d = C.dx;
  return head("Diagnosis") + `<div class="sheet dxcard"><h3>${T(d.title)}</h3><ul>${arr(d.bullets).map(b => `<li>${H(b)}</li>`).join("")}</ul><div class="btnrow">${tabOK("cost") ? `<button type="button" class="btn ghost" data-tab="cost">Review the cost</button>` : ""}${tabOK("debrief") ? `<button type="button" class="btn ghost" data-tab="debrief">Debrief</button>` : ""}${PATH.length ? `<button type="button" class="btn" data-act="g-next">Continue</button>` : ""}</div>${d.source ? `<p class="srcnote">${T(d.source)}</p>` : ""}</div>`;
}
function vKey(){
  const P = C.provenance.length ? C.provenance : [["Images, data and licenses", `<ol>${C.credits.map(c => `<li>${c}</li>`).join("")}</ol>`]];
  return head("Source key", "Only visible in presenter mode. Where everything in this chart comes from.") + P.map(([t, b]) => `<div class="sheet"><h3>${esc(t)}</h3>${H(b)}</div>`).join("");
}

/* ---------- orders: entry, alerts, signing, turnaround, holds */
const orderable = o => (o.minPhase || 1) <= st.phase && !o.hidden;
const pended = id => st.pend.some(p => p.id === id);
const valueOf = id => { if (id === "admit") return "admit"; const o = ORD[id] || {}, v = CORE.resultOf(o, st.orders[id]).value || o.value; return VALUE[v] ? v : "low"; };
/* a guided step can hold a result until a later step releases it */
function isHeld(id){
  const h = st.orders[id] && st.orders[id].hold; if (!h) return false;
  const k = PATH.findIndex(s => s.id === h); if (k < 0) return false;
  return !(st.gstep >= k || st.phase > (PATH[k].phase || 1));
}
const tooSoon = id => CORE.tooSoon(C, st, id, (clockNow() || {}).t);
const waits = id => (ORD[id].rphase || 0) > st.phase || isHeld(id) || tooSoon(id);
/* nobody carries this order out: a treatment without an indication, a procedure that was declined. It has a reply, but no effect and no cost */
const notDone = o => { const r = CORE.resultOf(o, st.orders[o.id]); return r.given === false || (has(["tx", "proc", "bedside"], o.kind) && ((o.kind === "tx" && !!r.isDefault) || /^not (given|done|started)\b/i.test(r.text || ""))); };
const isAbn = o => o.abn != null ? !!o.abn : arr(CORE.resultOf(o, st.orders[o.id]).rows).some(r => String(r[3] || "").trim());    /* pictures alone say nothing: that would give a scan away */
const whenOf = id => CORE.stampOf(C, st, id).when;
function search(text){
  const toks = text.toLowerCase().split(/\s+/).filter(Boolean), out = [];
  Object.values(ORD).forEach(o => {
    if (!orderable(o)) return; let s = 0; const nm = o.name.toLowerCase();
    for (const t of toks){ const i = o.kw.indexOf(t); if (i < 0) return; s += nm.startsWith(t) ? 6 : new RegExp("(^|[^a-z0-9])" + t.replace(/[^a-z0-9]/g, "\\$&")).test(nm) ? 4 : nm.includes(t) ? 2 : new RegExp("(^|[^a-z0-9])" + t.replace(/[^a-z0-9]/g, "\\$&")).test(o.kw) ? 2 : 1; }
    out.push([s + (has(C.prefs, o.id) ? 1.5 : 0) + (o.own ? 0.5 : 0), o]);
  });
  const al = CORE.aliasIds(C, text).map(id => ORD[id]).filter(orderable);
  return al.concat(out.sort((a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name)).map(x => x[1]).filter(o => !al.includes(o)));
}
function statusHTML(id){
  const s = st.orders[id], w = WORDS[ORD[id].kind];
  if (!s) return pended(id) ? `<span class="st">Pended</span>` : `<button type="button" class="btn ghost small" data-pend="${id}">Add</button>`;
  if (s.s === "inproc"){ const wait = waits(id); return `<span class="st wait">${wait ? "Pending" : w.wait}</span>${wait && prefs.presenter ? ` <button type="button" class="linkbtn small" data-resnow="${id}" title="Presenter: release this result now">release</button>` : ""}`; }
  const again = askable(id) ? ` <button type="button" class="linkbtn small" data-pend="${id}">ask again</button>` : st.phase > (s.ph || 1) && (ORD[id].repeat || has(["lab", "img", "bedside", "consult"], ORD[id].kind)) && !notDone(ORD[id]) ? ` <button type="button" class="linkbtn small" data-repeat="${id}">${ORD[id].kind === "consult" ? "call again" : "repeat"}</button>` : "";
  return `<button type="button" class="linkbtn" data-view="${id}">${notDone(ORD[id]) ? (ORD[id].kind === "tx" ? "Not given" : "Not done") : w.done}</button>${again}`;
}
const refreshStatus = ids => arr(ids).forEach(id => qa(`[data-os="${id}"]`).forEach(el => { el.innerHTML = statusHTML(id); }));
let WAITNOTE = "", SAID = [], NOTE = "";                                                                 /* quiet line under the pended orders */
function pendAdd(id, quiet, force){
  if (!st.orders[id]) id = CORE.versionOf(C, st, id); const o = ORD[id]; if (!o || (!orderable(o) && !(force && (o.minPhase || 1) <= st.phase)) || pended(id)) return false;
  if (st.orders[id]){ if (!askable(id)) return false; delete st.orders[id]; st.seen = st.seen.filter(x => x !== id); }
  st.pend.push({ id, pri: /min|^1 h|stat/i.test(o.tat) ? "STAT" : "Routine", reason: "" }); NOTE = "";
  save(); if (!quiet){ refreshStatus([id]); renderPend(); renderTabs(); } return true;
}
/* the same test again in a later phase: repeat is the id of the order with the new result, or a sentence */
/* what was not given or not done can be asked for again in a later phase */
const askable = id => { const s = st.orders[id]; return !!s && s.s === "final" && st.phase > (s.ph || 1) && notDone(ORD[id]) && !ORD[id].repeat; };
const laterTwin = id => CORE.twinOf(C, st, id);
function repeatOrder(id){
  const o = ORD[id], t = laterTwin(id), said = o.repeat && typeof o.repeat === "object" ? o.repeat[st.phase] : o.repeat;
  if (t && st.orders[t]) return viewResult(t); if (t){ pendAdd(t, false, true); NOTE = `“${esc(ORD[t].name)}” is on the list.`; }
  else NOTE = typeof said === "string" && !ORD[said] ? T(said) : o.kind === "consult" ? `${esc(consultName(o))}: no second visit is recorded in this phase. The notes hold what they said later.` : `${esc(o.name)}: a repeat has no separate report in this chart. Later values are in the flowsheets and notes.`;
  if (st.tab === "orders") renderPend(); else toast(NOTE.replace(/<[^>]+>/g, ""));
}
function pendDrop(id){ st.pend = st.pend.filter(p => p.id !== id); save(); refreshStatus([id]); renderPend(); renderTabs(); }
/* sign everything pended; an order with an alert asks first */
function signPend(){
  const no = st.pend.map(x => x.id).filter(id => CORE.refused(C, st, id)); st.pend = st.pend.filter(x => !has(no, x.id)); no.forEach(id => { (st.refused = arr(st.refused)).push({ id, phase: st.phase }); });
  const p = st.pend.find(x => CORE.alertOf(ORD[x.id], st.phase) && !x.ok); SAID = SAID.concat(no); if (p){ save(); return askAlert(p.id); }
  const all = SAID; SAID = []; const said = all.map(id => `<span class="early"><b>${esc(ORD[id].name)}.</b> ${T(CORE.earlyText(ORD[id], st.phase))}</span>`).join(""), ids = st.pend.map(x => x.id), t = totals(ids); if (!ids.length){ if (all.length){ NOTE = said; save(); refreshStatus(all); if (st.tab === "orders") refreshOrders(); renderTabs(); } return; }
  const waiting = ids.filter(id => (ORD[id].rphase || 0) > st.phase && CORE.pendingText(ORD[id])).map(id => `<span class="early"><b>${esc(ORD[id].name)}.</b> ${T(CORE.pendingText(ORD[id]))}</span>`).join(""); WAITNOTE = said + waiting; NOTE = said + waiting + `Signed ${ids.length} order${ids.length > 1 ? "s" : ""}: ${money(t.med)} Medicare, ${money(t.chg)} typical charge.`;
  signOrders(ids); if (st.tab === "orders") refreshOrders(); renderTabs();
}
function askAlert(id){
  const o = ORD[id], a = CORE.alertOf(o, st.phase), stop = a.level === "stop"; if (!st.alerts.some(x => x.id === id)){ st.alerts.push({ id, level: a.level, act: "" }); save(); }
  modal("alertBox", `<h3>${stop ? "Stop before you sign" : "Check before you sign"}</h3><p class="al-o">${esc(o.name)}</p><p class="al-t">${T(a.text)}</p>`, { cls: "alert " + (stop ? "stop" : "caution"), size: "mid",
    buttons: [{ label: "Go back", act: "close", quiet: true }, { label: stop ? "Continue anyway" : "Take it off the list", act: stop ? "al-go" : "al-drop", id }, { label: stop ? "Take it off the list" : "Confirm", act: stop ? "al-drop" : "al-go", id, primary: true }] });
}
function signOrders(ids, o){
  o = o || {}; const list = arr(ids).filter(id => ORD[id] && !st.orders[id]); if (!list.length) return 0;
  const meta = Object.fromEntries(st.pend.map(p => [p.id, p])), base = st.oseq; st.oseq += list.length;
  list.forEach((id, k) => { const m = meta[id] || {}; st.orders[id] = { s: "inproc", t: base + list.length - k, pri: m.pri || "Routine", by: "you" }; if (m.ok) st.orders[id].ok = m.ok; if (o.hold) st.orders[id].hold = o.hold; if (o.by) st.orders[id].by = o.by; });
  list.slice().forEach(id => arr(ORD[id].includes).forEach(p => { if (ORD[p] && !st.orders[p]){ st.orders[p] = { s: "inproc", t: ++st.oseq, pri: "STAT", by: o.by || "you", pkg: id }; list.push(p); } else if (ORD[p] && list.includes(p) && p !== id) st.orders[p].pkg = id; }));      /* the parts of a package come with it and are not billed again */
  st.pend = st.pend.filter(p => !has(list, p.id)); save(); renderCostBox();
  if (o.now) finalize(list, true); else later(() => finalize(list), 900 + Math.random() * 700);
  return list.length;
}
const settle = ids => ids.forEach(id => { const s = st.orders[id]; s.s = "final"; s.ph = st.phase; s.pos = CORE.posOf(C, st); s.hour = (clockNow() || {}).t || (CORE.onPath(st) ? "" : CORE.hourOf(C, st)) || ""; });
function finalize(ids, quiet){
  const mine = ids.filter(id => st.orders[id] && st.orders[id].s === "inproc"), done = mine.filter(id => !waits(id)); settle(done); save();
  if (st.mode !== "case") return;
  refreshStatus(ids); renderTabs(); if (done.some(id => ORD[id].kind === "consult")) renderStory();
  if (has(["results", "imaging", "summary"], st.tab) && done.length) renderSection();
  if (quiet) return;
  const n = done.length, w = mine.length - n, to = done.every(isImaging) ? "imaging" : "results";
  const text = (n ? `${n} back` : "") + (n && w ? ", " : "") + (w ? `${w} pending: ${w > 1 ? "they come" : "it comes"} back later in the case` : "") + ".";
  if (st.tab === "orders"){ NOTE = WAITNOTE + text + (n ? ` <button type="button" class="linkbtn" data-tab="${to}">Open the results</button>` : ""); renderPend(); }
  else if (n && !has(["results", "imaging"], st.tab)) toast(`${n} result${n > 1 ? "s" : ""} back. Open`, () => goTab(to));
}
function finalizeDue(quiet){
  const due = Object.keys(st.orders).filter(id => ORD[id] && st.orders[id].s === "inproc" && !waits(id)); if (!due.length) return;
  settle(due); save(); if (st.mode === "case" && !quiet) toast(`${due.length} pending result${due.length > 1 ? "s are" : " is"} now back. Open`, () => goTab(due.every(isImaging) ? "imaging" : "results"));
}
function releaseNow(id){ if (!st.orders[id]) return; delete st.orders[id].hold; settle([id]); save(); refreshStatus([id]); renderTabs(); viewResult(id); }
function placeMisc(text){
  text = (text || "").trim(); if (!text) return;
  st.misc.push({ id: "misc-" + (st.misc.length + 1), text, t: ++st.oseq }); st.oq = ""; NOTE = `“${esc(text)}” was placed as a miscellaneous order. <button type="button" class="linkbtn" data-rsel="misc">See what happened</button>`; save(); renderSection();
}
function setPhase(n, quiet){
  const from = st.phase; st.phase = clamp(n, 1, N);
  if (C.dispo && st.dispo == null && st.phase > dispoPhase) st.dispo = C.dispo.actual;
  if (st.phase > from){ const p = phase(st.phase).open || {}, nt = p.note || (C.notes.find(x => x.phase === st.phase) || {}).id; if (nt) st.noteSel = nt; }
  finalizeDue(quiet); save();
}

/* ---------- order entry */
function orderList(){
  const s = (st.oq || "").trim(), c = st.ocat || "";
  if (s) return { list: search(s), head: null, s };
  if (c.startsWith("set:")){ const x = C.sets.find(y => y.id === c.slice(4)); if (x) return { list: x.items.map(id => ORD[id]).filter(orderable), head: `Order set: ${esc(x.name)}`, set: x.id }; }
  if (c.startsWith("cat:") && C.CAT[c.slice(4)]) return { list: Object.values(ORD).filter(o => o.cat === c.slice(4) && orderable(o)), head: esc(C.CAT[c.slice(4)]), cat: c.slice(4) };
  return { list: C.prefs.map(id => ORD[id]).filter(orderable), head: "Preference list" };
}
const orderRow = (o, inCat) => `<div class="orow"><div><div class="nm">${esc(o.name)}</div><div class="ds">${[o.tat ? esc(o.tat) : "", costChip(o.id), o.cpt.length ? "CPT " + esc(o.cpt.slice(0, 3).join(", ")) : "", o.cat === inCat ? "" : esc(C.CAT[o.cat] || ""), o.desc ? T(o.desc) : ""].filter(Boolean).join(" · ")}</div></div><span class="os" data-os="${o.id}">${statusHTML(o.id)}</span></div>`;
function orderListHTML(){
  if (CORE.STOPPING.test(st.oq || "") && C.mar.length + C.stops.length){ const S = CORE.findStop(C, st.oq, st); if (S.length) return `<div class="oe-head"><h3>Stop or hold</h3></div><div class="stops">${S.map(stopRow).join("")}</div><p class="small muted">All running drugs are in the MAR.</p>`; }
  const L = orderList(), s = L.s, late = s && !L.list.length && Object.values(ORD).some(o => !orderable(o) && o.kw.includes(s.toLowerCase()));
  const bed = s && CORE.bedAsk(C, s) ? `<p class="bedask">Where ${C.pro.sub} ${C.pro.sub === "they" ? "go" : "goes"} is the decision of this case. ${st.phase >= dispoPhase ? `<button type="button" class="linkbtn" data-tab="dispo">Open it</button>` : `It comes in phase ${dispoPhase}.`}</p>` : "";
  return bed + `<div class="oe-head"><h3>${s ? `${L.list.length} match${L.list.length === 1 ? "" : "es"} for “${esc(s)}”` : L.head}</h3>${L.set ? `<button type="button" class="btn small" data-set="${esc(L.set)}">Pend the whole set</button>` : ""}</div>
  ${L.list.length ? `<div class="olist">${L.list.slice(0, 120).map(o => orderRow(o, L.cat)).join("")}</div>${L.list.length > 120 ? `<p class="muted small">Showing 120 of ${L.list.length}. Type more to narrow the list.</p>` : ""}` : `<p class="muted">${late ? "This test becomes available later in the case." : s ? "Nothing in the catalog matches." : "This list is empty."}</p>`}
  ${s ? `<p class="small muted">Not what you wanted? <button type="button" class="linkbtn" data-misc="${esc(s)}">Place “${esc(s)}” as a miscellaneous order</button></p>` : ""}`;
}
function activeHTML(){
  const a = Object.keys(st.orders).filter(id => ORD[id]).sort((x, y) => st.orders[y].t - st.orders[x].t); if (!a.length && !st.misc.length) return "";
  return `<div class="sheet"><h3>Active and completed orders <small>${a.length + st.misc.length}</small></h3><div class="xscroll"><table class="res ordt"><thead><tr><th>Order</th><th>Priority</th><th>Ordered by</th><th>Medicare · charge</th><th>Status</th></tr></thead><tbody>
  ${a.map(id => `<tr><td>${esc(ORD[id].name)}</td><td>${esc(st.orders[id].pri)}</td><td>${{ team: "Requesting team", path: "Neurology team" }[st.orders[id].by] || "You"}</td><td>${costChip(id)}</td><td data-os="${id}">${statusHTML(id)}</td></tr>`).join("")}
  ${st.misc.map(m => `<tr><td>${esc(m.text)}</td><td>Routine</td><td>You</td><td></td><td><button type="button" class="linkbtn" data-rsel="misc">Not done</button></td></tr>`).join("")}</tbody></table></div></div>`;
}
function navHTML(){
  const s = !!(st.oq || "").trim(), b = (id, l) => `<button type="button" data-ocat="${esc(id)}" ${st.ocat === id && !s ? 'aria-current="true"' : ""}>${esc(l)}</button>`;
  return `${b("", "Preference list")}${C.sets.length ? `<h4>Order sets</h4>${C.sets.filter(x => (x.minPhase || 1) <= st.phase).map(x => b("set:" + x.id, x.name)).join("")}` : ""}<h4>Browse</h4>${C.cats.map(c => b("cat:" + c.id, c.name)).join("")}`;
}
function vOrders(){
  return head("Orders", "Search, pend, sign. Prices are the 2026 national Medicare payment and the 2024 average charge.") + `
  <div class="oe"><nav class="oe-pref" id="oeNav" aria-label="Order lists">${navHTML()}</nav>
  <div class="oe-main"><form class="search" id="oeForm" autocomplete="off" role="search"><input id="oq" type="search" placeholder="Search all orders, consults and treatments" aria-label="Search orders" value="${esc(st.oq || "")}"></form><div id="oeList">${orderListHTML()}</div></div>
  <aside class="oe-pend" id="oePend" aria-label="Pended orders">${pendHTML()}</aside></div><div id="oeActive">${activeHTML()}</div>`;
}
function refreshOrders(){ if (st.tab !== "orders" || !q("#oeList")) return; q("#oeNav").innerHTML = navHTML(); q("#oeList").innerHTML = orderListHTML(); q("#oeActive").innerHTML = activeHTML(); renderPend(); }
function pendHTML(){
  const t = totals(st.pend.map(p => p.id)), dx = codes().map(d => `${esc(d.n)} (${esc(d.code)})`).join("; "), rs = (C.orders || {}).reason || codes().map(d => d.n).join(", ").toLowerCase();
  return `<h3>Pended <small>${st.pend.length || "none"}</small></h3>${st.pend.map(p => { const o = ORD[p.id]; return `<div class="prow"><div class="pn"><span>${esc(o.name)}</span><button type="button" class="linkbtn small" data-unpend="${p.id}">Remove</button></div>
    <div class="pf"><label>Priority <select data-ppri="${p.id}">${["STAT", "Urgent", "Routine", "Timed"].map(x => `<option ${p.pri === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>${o.kind === "img" ? `<label>Reason <input data-preason="${p.id}" value="${esc(p.reason || rs)}"></label>` : ""}</div>${CORE.alertOf(o, st.phase) ? `<p class="small muted">Asks for a check when you sign.</p>` : ""}</div>`; }).join("")}
  ${dx ? `<p class="muted small">For: ${dx}</p>` : ""}${st.pend.length ? `<p class="oe-tot"><b>${money(t.med)}</b> Medicare · ${money(t.chg)} charge</p>` : ""}
  <button type="button" class="btn sign" data-act="sign" ${st.pend.length ? "" : "disabled"}>${st.pend.length ? `Sign ${st.pend.length} order${st.pend.length > 1 ? "s" : ""}` : "Sign orders"}</button>${NOTE ? `<p class="oe-note" role="status">${NOTE}</p>` : ""}`;
}
function renderPend(){ const el = q("#oePend"); if (el) el.innerHTML = pendHTML(); }

/* ---------- results */
/* plain report text: headings in capitals or before a colon at the start of a line, "- " lists, blank line = paragraph */
function reportHTML(s){
  return String(s).split(/\n\s*\n/).map(b => {
    const L = b.split("\n").map(x => x.trim()).filter(Boolean); if (!L.length) return ""; let out = "", li = [];
    const flush = () => { if (li.length) out += `<ul>${li.map(x => `<li>${T(x)}</li>`).join("")}</ul>`; li = []; };
    L.forEach(x => { if (/^[-•] /.test(x)) li.push(x.slice(2)); else { flush(); const m = /^([A-Z][A-Z /&,()-]{2,40}|[A-Z][A-Za-z /&-]{2,40}):\s*(.*)$/.exec(x); out += m ? `<p><b>${T(cap1(m[1] === m[1].toUpperCase() ? m[1].toLowerCase() : m[1]))}.</b> ${T(m[2])}</p>` : `<p>${T(x)}</p>`; } });
    flush(); return out;
  }).join("");
}
const rowsHTML = rows => { const ref = rows.some(r => r[2]), fl = rows.some(r => String(r[3] || "").trim());
  return `<table class="res"><thead><tr><th>Component</th><th>Value</th>${ref ? "<th>Reference</th>" : ""}${fl ? "<th>Flag</th>" : ""}</tr></thead><tbody>${rows.map(r => { const f = String(r[3] || "").trim(); return `<tr class="${f ? "flagged" : ""}"><td>${T(r[0])}</td><td class="v">${T(r[1])}</td>${ref ? `<td class="ref">${T(r[2])}</td>` : ""}${fl ? `<td class="fl">${{ H: "High", L: "Low", A: "Abnormal" }[f] || esc(f)}</td>` : ""}</tr>`; }).join("")}</tbody></table>`; };
function bodyHTML(o){
  const s = st.orders[o.id] || {}, r = CORE.resultOf(o, s), study = r.viewer && C.studies[r.viewer] ? r.viewer : null;
  const text = r.html ? H(r.html) : r.text ? reportHTML(r.text) : "", folded = o.look && !has(st.rep, o.id);
  let out = st.orders[o.id] && !notDone(o) ? (x => x ? `<p class="oldres">${esc(x)}</p>` : "")(CORE.stampOf(C, st, o.id).old) : "";
  if (o.kind === "tx" && notDone(o)) out += `<dl class="given"><div><dt>Not given</dt><dd>${text ? text.replace(/^<p>\s*not given\.\s*/i, "<p>") : "No indication."}</dd></div></dl>`;
  else if (o.kind === "tx" || o.kind === "nursing"){
    const nurse = o.kind === "nursing", eff = r.effect ? T(r.effect) : text;
    out += `<dl class="given"><div><dt>${nurse ? "Done" : "Given"}</dt><dd>${r.action ? T(r.action) : esc(o.name)}${whenOf(o.id) ? `, ${esc(whenOf(o.id))}` : ""}</dd></div>`;
    if (s.ok === "stop") out += `<div class="against"><dt>Warning</dt><dd>${T((CORE.alertOf(o, s.ph) || o.alert || {}).text)}</dd></div>`;
    out += (eff || !(r.rows && r.rows.length) ? `<div><dt>${s.ok === "stop" ? "What happened" : nurse ? "Note" : "Effect"}</dt><dd>${eff || "No change."}</dd></div>` : "") + "</dl>" + (r.rows && r.rows.length ? rowsHTML(r.rows) : "") + (r.effect ? text : "") + (x => x ? `<p class="oldres">${x}</p>` : "")(notDone(o) ? "" : CORE.apart(C, st, o.id));
  } else if (o.kind === "consult"){
    out += `<div class="reply"><p class="by">${esc(consultName(o))}${r.by && !consultName(o).toLowerCase().includes(String(r.by).toLowerCase()) ? ", " + esc(r.by) : ""} · ${esc(whenOf(o.id))}</p>${text || "<p>No recommendations.</p>"}</div>` + (r.rows && r.rows.length ? rowsHTML(r.rows) : "");
  } else {
    if (s.ok === "stop") out += `<p class="against">Done after a warning: ${T((CORE.alertOf(o, s.ph) || o.alert || {}).text)}</p>`;
    if (!folded) out += (r.rows && r.rows.length ? rowsHTML(r.rows) : "") + (text ? `<div class="report">${text}</div>` : "") || `<p>Within normal limits.</p>`;
  }
  const media = (study ? `<button type="button" class="vbtn main" data-viewer="${o.id}">Open the images</button>` : "") + arr(r.images).map(k => typeof k === "string" ? k : k.key).filter(k => C.images[k]).map(k => thumbHTML(k)).join("");
  if (media) out = o.look ? `<div class="media">${media}</div>` + out : out + `<div class="media">${media}</div>`;
  if (r.trace) out = animHTML({ anim: "trace", opts: Object.assign({ type: r.trace.type }, r.trace.opts) }, "fig-trace") + out;
  if (r.figure) out += animHTML(r.figure);
  if (folded) out += `<p class="folded"><span>Read ${study || r.images ? "the images" : "it"} yourself first.</span> <button type="button" class="btn ghost small" data-report="${o.id}">Show the report</button></p>`;
  return out;
}
function interpHTML(o){
  const i = CORE.over(o.interp, (st.orders[o.id] || {}).ph, (st.orders[o.id] || {}).pos), pre = preReveal() && i.pre || {}, read = pre.read != null ? pre.read : i.read, means = pre.means != null ? pre.means : i.means, here = pre.here != null ? pre.here : i.here;
  const row = (l, x) => x ? `<div><dt>${l}</dt><dd>${x}</dd></div>` : "";
  return row("How to read it", T(read)) + row("What it means", T(means)) + row(`For ${C.pro.obj === "them" ? "this patient" : C.pro.obj}`, T(here)) + (o.kind === "tx" && !o.value ? "" : row("Value here", valuePill(o.id) + " " + costChip(o.id)));
}
const partsOf = id => arr(ORD[id].includes).filter(p => ORD[p] && !ORD[p].hidden && st.orders[p] && st.orders[p].pkg === id && st.orders[p].s === "final");
const underPkg = id => { const p = (st.orders[id] || {}).pkg; return !!p && !ORD[id].hidden && st.orders[p] && st.orders[p].s === "final"; };
function resultCard(o){
  const s = st.orders[o.id] || {}, open = has(st.interp, o.id), w = WORDS[o.kind], fresh1 = !has(st.seen, o.id), i = o.interp, any = i.read || i.means || i.here || o.value;
  return `<article class="rcard" id="r-${o.id}" data-rid="${o.id}" tabindex="-1"><header><h3>${esc(o.name)}</h3><span class="when">${fresh1 ? '<b class="new">New</b> · ' : ""}${isAbn(o) && !has(["consult", "tx", "nursing"], o.kind) ? '<b class="abn">Abnormal</b> · ' : ""}${s.ok === "stop" ? '<b class="abn">Against a warning</b> · ' : ""}${notDone(o) ? "Ordered" : w.when} ${esc(whenOf(o.id))}${s.by === "team" ? " · before the consult" : ""}</span>${notDone(o) ? "" : costChip(o.id)}</header>
  <div class="rbody">${bodyHTML(o)}${partsOf(o.id).map(p => `<div class="part"><h4>${esc(ORD[p].name)}</h4>${bodyHTML(ORD[p])}</div>`).join("")}</div>${any ? `<button type="button" class="interp-toggle" data-interp="${o.id}" aria-expanded="${open}">Interpretation</button><dl class="interp" ${open ? "" : "hidden"}>${interpHTML(o)}</dl>` : ""}</article>`;
}
const miscCard = m => `<article class="rcard"><header><h3>${esc(m.text)}</h3><span class="when">Not done</span></header><div class="rbody"><p>This test was not done in this case. What result would have changed the plan, and how does it compare with the tests that were done?</p></div></article>`;
const finals = f => Object.keys(st.orders).filter(id => ORD[id] && st.orders[id].s === "final" && (!f || f(ORD[id]))).sort((a, b) => st.orders[b].t - st.orders[a].t).map(id => ORD[id]);
const inGroup = (o, f) => f === "all" || (f === "new" ? !has(st.seen, o.id) : f === "abn" ? isAbn(o) : o.cat === f);
function vResults(){
  const all = finals(o => !underPkg(o.id)), wait = Object.keys(st.orders).filter(id => ORD[id] && st.orders[id].s === "inproc"), f = st.rsel;
  const G = [["all", "All results", all.length], ["new", "New", all.filter(o => !has(st.seen, o.id)).length], ["abn", "Abnormal", all.filter(isAbn).length], ["wait", "Pending", wait.length]].concat([...new Set(all.map(o => o.cat))].map(c => [c, C.CAT[c] || c, all.filter(o => o.cat === c).length])).concat(st.misc.length ? [["misc", "Not done", st.misc.length]] : []);
  let main;
  if (f === "wait") main = wait.length ? `<div class="olist">${wait.map(id => orderRow(ORD[id])).join("")}</div>` : `<p class="muted">Nothing is pending.</p>`;
  else if (f === "misc") main = st.misc.map(miscCard).join("");
  else main = all.filter(o => inGroup(o, f)).map(resultCard).join("") || `<p class="muted">${f === "new" ? "No new results." : "No results here yet."} <button type="button" class="linkbtn" data-tab="orders">Go to orders</button></p>`;
  return head("Results", "Read each result first, then open the interpretation.", all.length ? actBtn("interp-all", "Open all interpretations") + actBtn("interp-none", "Close them") : "") + `<div class="rr"><nav class="rr-tree" aria-label="Result groups">${G.map(([id, l, n]) => `<button type="button" data-rsel="${esc(id)}" ${f === id ? 'aria-current="true"' : ""}>${esc(l)}<span class="cnt">${n}</span></button>`).join("")}</nav><div class="rr-main">${main}</div></div>`;
}
function vImaging(){
  const ids = Object.keys(st.orders).filter(id => isImaging(id) && !underPkg(id)).sort((a, b) => st.orders[b].t - st.orders[a].t), fin = ids.filter(id => st.orders[id].s === "final");
  return head("Imaging", ids.length ? "Look at the pictures before you read the report." : "") + (ids.length ? `<div class="sheet xscroll"><table class="res ordt"><thead><tr><th>Study</th><th>Read</th><th></th></tr></thead><tbody>${ids.map(id => `<tr><td><b>${esc(ORD[id].name)}</b></td><td>${st.orders[id].s === "final" ? esc(whenOf(id)) : `<span data-os="${id}">${statusHTML(id)}</span>`}</td><td class="r">${st.orders[id].s === "final" ? `${(ORD[id].result || {}).viewer ? `<button type="button" class="linkbtn" data-viewer="${id}">Open the images</button>` : ""} <button type="button" class="linkbtn" data-jump="${id}">Report</button>` : ""}</td></tr>`).join("")}</tbody></table></div>${fin.map(id => resultCard(ORD[id])).join("")}` : `<p class="muted">No imaging yet. <button type="button" class="linkbtn" data-tab="orders">Go to orders</button></p>`);
}
/* a result on screen counts as read and its findings go to the reasoning engine; a folded report only once it is opened */
function readResults(ids, unfold){
  ids = ids.concat(...ids.map(id => ORD[id] ? partsOf(id) : [])); const add = ids.filter(id => !has(st.seen, id)); add.forEach(id => st.seen.push(id)); if (unfold) ids.forEach(id => { if (ORD[id].look && !has(st.rep, id)) st.rep.push(id); });
  evAdd([].concat(...ids.filter(id => !ORD[id].look || has(st.rep, id)).map(id => arr(ORD[id].ev).map(f => [f, "or:" + id])))); return add.length;
}
function markSeen(){
  if (st.mode !== "case") return;
  if (readResults(qa("#chartmain [data-rid]").map(e => e.dataset.rid).filter(id => ORD[id]))){ save(); later(renderTabs, 30); }
}
function redrawCard(id){ const el = q("#r-" + W.CSS.escape(id)); if (el){ swap(el, resultCard(ORD[id])); mount(q("#r-" + W.CSS.escape(id))); } }
function viewResult(id){ const tab = isImaging(id) ? "imaging" : "results"; if (tab === "results" && st.rsel !== "all" && st.rsel !== ORD[id].cat) st.rsel = "all"; goTab(tab); later(() => toCard(id), 50); }
function toCard(id){
  const el = q("#r-" + W.CSS.escape(id)); if (!el) return; el.scrollIntoView({ block: "start" }); el.focus({ preventScroll: true });
}

/* ---------- pictures: the viewer module (engine/viewer.js) */
const isFinal = id => !!st.orders[id] && st.orders[id].s === "final";
const studyOrders = k => Object.values(ORD).filter(o => (o.result || {}).viewer === k).map(o => o.id);
function seriesOK(study, k){ const s = arr((C.studies[study] || {}).series).find(x => x.k === k); if (!s) return false; return s.needs ? arr(s.needs).some(isFinal) : studyOrders(study).some(isFinal) || prefs.presenter; }
const viewerOpen = () => !!(W.ConsultViewer && W.ConsultViewer.isOpen && W.ConsultViewer.isOpen());
const closeViewer = () => { if (viewerOpen()) W.ConsultViewer.close(); };
/* ref: an order id, a study key, or { order | study, series, finding } */
function openViewer(ref, o){
  const a = Object.assign({}, typeof ref === "object" ? ref : {}, o), key = typeof ref === "object" ? ref.order || ref.study : ref, ord = ORD[key], study = a.study || (ord && CORE.resultOf(ord, st.orders[key]).viewer) || (C.studies[key] ? key : null);
  if (!study || !C.studies[study]) return toast("There are no images to open for this study.");
  const from = ord ? key : studyOrders(study).find(isFinal);
  if (!W.ConsultViewer || !W.ConsultViewer.open){ const im = from ? arr(ORD[from].result.images) : []; return im.length ? openLB(im.map(k => k.key || k), 0, true) : toast("The image viewer is not available in this copy."); }
  const known1 = a.findings != null ? !!a.findings : !from || !ORD[from].look || has(st.rep, from);
  W.ConsultViewer.open({ pack: C, study, order: from, when: from ? whenOf(from) : "", series: a.series, finding: a.finding, plane: a.plane, world: a.world, segment: a.segment || (from && ORD[from].segment), segments: [...new Set(studyOrders(study).filter(isFinal).map(id => ORD[id].segment).filter(Boolean))], allowed: (k, s) => seriesOK(s || study, k), showFindings: known1, onClose: () => { if (!sig.aborted) q("#chartmain").focus({ preventScroll: true }); } });
}
function openClip(id){
  const c = C.clips[id]; if (!c) return;
  modal("clipBox", `<h3>${esc(c.title || "Video")}</h3><video controls playsinline preload="metadata" data-clip-id="${esc(id)}" src="${esc(C.url(c.file))}"></video><p class="muted small">${H(c.credit || "")}</p>`);
}
/* a video that cannot be played here offers to open a local copy */
function videoFail(v){
  if (v.dataset.failed) return; v.dataset.failed = "1"; const c = Object.values(C.clips).find(x => x.file && String(v.getAttribute("src") || v.dataset.src || "").endsWith(x.file)) || {};
  const d = DOC.createElement("div"); d.className = "vid-missing"; d.innerHTML = `<p>${c.get ? H(c.get) : "This video is not in this copy."}</p><label class="btn ghost small">Choose a file<input type="file" accept="video/*" hidden></label>`;
  v.hidden = true; v.after(d);
  $("input", d).addEventListener("change", e => { const f = e.target.files && e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); BLOBS.push(u); d.remove(); v.hidden = false; delete v.dataset.failed; v.src = u; });
}
const BLOBS = [];

/* ---------- cost */
const K = C.cost, DRG = K.drgInfo, drgName = () => `Inpatient admission (MS-DRG ${esc(K.drg || (DRG || {}).code || "")}${!preReveal() && DRG && DRG.name ? ": " + esc(DRG.name) : ""})`;
const costOf = id => { if (id === "admit") return DRG ? { med: DRG.med, chg: DRG.chg } : null; const o = ORD[id]; return o && o.med != null ? { med: o.med, chg: o.chg } : null; };
/* the admission counts once an inpatient option is chosen, or from a phase on (cost.admission: "always" or a phase number) */
function admitted(){
  if (!DRG) return false; if (K.admission === "always") return true; if (typeof K.admission === "number") return st.phase >= K.admission;
  const o = C.dispo && arr(C.dispo.options).find(x => x.id === st.dispo); if (!o) return false;
  return arr(C.dispo.options).some(x => x.inpatient != null) ? !!o.inpatient : o.id === C.dispo.actual;
}
const session = () => Object.keys(st.orders).filter(id => costOf(id) && !st.orders[id].pkg && !(ORD[id] && notDone(ORD[id]))).concat(admitted() ? ["admit"] : []);
const teamItems = () => K.team.filter(costOf).concat(DRG && K.teamAdmitted !== false ? ["admit"] : []);
function totals(ids){ let med = 0, chg = 0, miss = 0; ids.forEach(id => { const c = costOf(id); if (!c) return; med += c.med; if (c.chg == null) miss++; else chg += c.chg; }); return { med, chg, miss, n: ids.length }; }
function stackBar(ids, max){
  const v = {}; Object.keys(VALUE).forEach(k => { v[k] = 0; }); ids.forEach(id => { const c = costOf(id); if (c) v[valueOf(id)] += c.med; });
  const tot = Object.values(v).reduce((a, b) => a + b, 0) || 1, w = max ? Math.max(1.5, 100 * tot / max) : 100;
  return `<div class="cbar" style="width:${w.toFixed(1)}%">${Object.keys(VALUE).filter(k => v[k] > 0).map(k => `<i class="${VALUE[k].cls}" style="width:${(100 * v[k] / tot).toFixed(2)}%" title="${VALUE[k].long}: ${money(v[k])}"></i>`).join("")}</div>`;
}
const legend = ids => { const u = new Set([].concat(...ids).filter(costOf).map(valueOf)); return `<div class="clegend">${Object.keys(VALUE).filter(k => u.has(k)).map(k => `<span><i class="${VALUE[k].cls}"></i>${VALUE[k].long}</span>`).join("")}</div>`; };
const costChip = id => { const c = costOf(id); return c ? `<span class="price" title="2026 national Medicare payment, 2024 average charge${ORD[id] && ORD[id].basis ? ". Priced as " + esc(ORD[id].basis) : ""}">${money2(c.med)}<small> · ${c.chg == null ? "charge n/a" : money(c.chg)}</small></span>` : `<span class="price none">not priced</span>`; };
const valuePill = id => { const v = VALUE[valueOf(id)]; return `<span class="vpill"><i class="${v.cls}"></i>${v.long}</span>`; };
function renderCostBox(){
  const el = q("#costbox"); if (!el) return; const ids = session(), t = totals(ids), im = ids.filter(id => ORD[id] && ORD[id].kind === "img").length;
  el.innerHTML = `<h4 class="sb-sec">Cost so far</h4><button type="button" class="cbox" data-tab="cost"><span class="crow">Medicare 2026 <b>${money(t.med)}</b></span><span class="crow">Typical charge <b>${money(t.chg)}${t.miss ? "*" : ""}</b></span>${ids.length ? stackBar(ids) : ""}<span class="cmeta">${t.n} item${t.n === 1 ? "" : "s"}${im ? `, ${im} imaging` : ""}${admitted() ? ", admission" : ""}</span></button>`;
}
function vCost(){
  const ids = session(), t = totals(ids), show = st.phase >= N || prefs.presenter, team = teamItems(), core = K.ideal.core, plus = core.concat(K.ideal.reasonable), T1 = totals(team), I1 = totals(core), I2 = totals(plus), mx = Math.max(t.med, show ? T1.med : 0, 1), L = K.labels || {};
  const cols = [["This session", t, ids, "What was ordered here so far, with the decision."]].concat(show && (team.length || core.length) ? [["What the team did", T1, team, T(L.teamLong || "Every order in the real course" + (DRG ? ", plus the admission." : "."))], ["Cost-aware pathway", I1, core, `Core items only. With the reasonable options: ${money(I2.med)} Medicare, ${money(I2.chg)} charge.`]] : []);
  const g = {}; ids.forEach(id => { const c = id === "admit" ? "Admission" : C.CAT[ORD[id].cat]; g[c] = (g[c] || 0) + costOf(id).med; });
  const inTeam = id => id === "admit" ? has(team, id) : has(K.team, id), path = id => has(core, id) ? "core" : has(K.ideal.reasonable, id) ? "optional" : has(K.ideal.deferred, id) ? "later" : "";
  const against = Object.keys(st.orders).filter(id => ORD[id] && (st.orders[id].ok === "stop" || (ORD[id].value === "harm" && st.orders[id].by === "you")));
  return head("Cost review", T(K.basis || "Every signed order adds its 2026 national Medicare payment and its 2024 average submitted charge. The bar splits the Medicare total by how useful each item was for this patient.")) + `
  <div class="ctiles">${cols.map(([l, x, list, sub]) => `<div class="ctile"><h3>${l}</h3><div class="v">${money(x.med)} <small>Medicare</small></div><div class="v2">${money(x.chg)}${x.miss ? "*" : ""} <small>typical charge</small></div>${stackBar(list, mx)}<p>${sub}</p></div>`).join("")}</div>${legend(show ? [ids, team, core] : [ids])}
  ${show ? "" : `<p class="lockmsg small">What the team spent and a cost-aware pathway appear in the last phase.</p>`}
  ${against.length ? `<div class="sheet"><h3>Orders that could have hurt ${C.pro.obj}</h3><ul class="rows">${against.map(id => `<li><button type="button" class="linkbtn" data-view="${id}">${esc(ORD[id].name)}</button> ${T((ORD[id].alert || {}).text)}</li>`).join("")}</ul></div>` : ""}
  <div class="sum"><div class="sheet"><h3>Where the money went <small>this session, Medicare</small></h3>${ids.length ? `<table class="res"><tbody>${Object.keys(g).sort((a, b) => g[b] - g[a]).map(k => `<tr><td>${esc(k)}</td><td class="v">${money(g[k])}</td><td class="ref">${t.med ? Math.round(100 * g[k] / t.med) : 0}%</td></tr>`).join("")}</tbody></table>` : `<p class="muted">Nothing ordered yet.</p>`}</div>
  ${show && K.ideal.steps.length ? `<div class="sheet"><h3>A cost-aware pathway <small>one reasonable version</small></h3><ol class="cpath">${K.ideal.steps.map(s => `<li>${H(s)}</li>`).join("")}</ol></div>` : ""}</div>
  ${ids.length ? `<div class="sheet"><h3>Every item <small>${ids.length}</small></h3><div class="xscroll"><table class="res ctab"><thead><tr><th>Order</th><th>Value here</th><th>Medicare</th><th>Charge</th>${show ? "<th>Team</th><th>Pathway</th>" : ""}</tr></thead><tbody>${ids.slice().sort((a, b) => costOf(b).med - costOf(a).med).map(id => { const c = costOf(id); return `<tr><td>${id === "admit" ? drgName() : esc(ORD[id].name)}</td><td>${valuePill(id)}</td><td class="v">${money2(c.med)}</td><td class="v">${c.chg == null ? "n/a" : money(c.chg)}</td>${show ? `<td>${inTeam(id) ? "yes" : ""}</td><td>${path(id)}</td>` : ""}</tr>`; }).join("")}</tbody></table></div></div>` : ""}
  ${show && K.pearls.length ? `<div class="sheet"><h3>Good practice, in short</h3><ul>${K.pearls.map(p => `<li>${H(p)}</li>`).join("")}</ul></div>` : ""}
  <p class="muted small">${H(K.caveat || `Medicare: CMS clinical laboratory and physician fee schedules 2026, without geographic adjustment${DRG ? `, and the FY2026 inpatient payment for the diagnosis group` : ""}. Charges: CMS national averages of submitted charges, 2024. Neither is what a patient pays. A consult counts as one initial hospital visit. *At least one item has no published charge.`)}</p>`;
}
/* the comparison on a slide: <div data-mount="cost"></div> */
function costSlide(){
  const ids = session(), t = totals(ids), team = teamItems(), core = K.ideal.core, plus = core.concat(K.ideal.reasonable), A = totals(team), I = totals(core), P2 = totals(plus), mx = Math.max(A.med, t.med, 1), L = K.labels || {};
  const bar = (l, x, list, note) => `<div class="cs-row"><div class="cs-l">${l}<small>${T(note)}</small></div><div class="cs-b">${list.length ? stackBar(list, mx) : ""}</div><div class="cs-v">${money(x.med)}<small>${money(x.chg)} charge</small></div></div>`;
  return `<div class="costslide">${bar("What the team did", A, team, L.team || "")}${bar("This session", t, ids, ids.length ? ids.length + " item" + (ids.length > 1 ? "s" : "") : "nothing ordered")}${bar("Cost-aware pathway", I, core, L.core || "core only")}${K.ideal.reasonable.length ? bar("With reasonable options", P2, plus, L.reasonable || "") : ""}${legend([team, ids, plus])}</div>`;
}
/* ---------- learning layer: evidence in detail, how the differential moved, what to look for next, self-study, debrief */
const kindOf = src => String(src).split(":")[0], KIND = { hx: ["History", "Ask"], ex: ["Exam", "Examine"], or: ["Tests", "Order"] };
const itemName = (k, id) => k === "hx" ? (HX[id] || {}).q : k === "ex" ? (EXM[id] || {}).m : (ORD[id] || {}).name;
/* a question, a maneuver or an order by name; a click goes there without doing it */
const itemLink = (k, id) => `<button type="button" class="linkbtn" data-goitem="${k}:${esc(id)}">${esc(itemName(k, id))}</button>`;
function goItem(ref){
  const [k, id] = ref.split(/:(.+)/); closeModal(); if (st.mode !== "case"){ st.mode = "case"; renderTop(); }
  if (k === "or" && !st.orders[id]){ st.oq = ORD[id].name; st.ocat = ""; st.tab = "orders"; save(); return renderCase(); } if (k === "or") return viewResult(id);
  st.tab = k === "hx" ? "history" : "exam"; save(); renderCase(); const el = q("#i-" + W.CSS.escape(id)); if (el){ el.scrollIntoView({ block: "center" }); ($(".m", el) || el).focus({ preventScroll: true }); }
}

const lrText = r => r >= 10 ? String(Math.round(r)) : r >= 1 ? r.toFixed(1) : r.toFixed(2);
/* one finding, opened: how often it is there in each of the five leading diagnoses, what it does between the first two, and where the numbers come from */
function evDetail(F, ord){
  const L = i => CORE.like(F, B.hyps[i].id), [a, b] = ord, r = L(a) / L(b), soft = Math.pow(r, B.alpha * (F.w || 1)), A = esc(shortName(B.hyps[a])), Z = esc(shortName(B.hyps[b]));
  return `<div class="ev-d"><p>How often this finding is there when the diagnosis is</p><ul class="lk">${ord.slice(0, 5).map(i => `<li><span>${esc(shortName(B.hyps[i]))}</span><b>${pct(L(i))}%</b><i><i style="width:${(100 * L(i)).toFixed(1)}%"></i></i></li>`).join("")}</ul>
  <p>${A} against ${Z}: likelihood ratio <b>${lrText(r)}</b>. ${r > 1.05 ? `It speaks for the first.` : r < 0.95 ? `It speaks for the second.` : "It does not separate the two."} In the running total it counts as ${lrText(soft)}.</p><p>${F.src ? "Source " + T(F.src) : "Teaching estimate, set by hand"}</p></div>`;
}
function evHTML(e, ord){
  const F = B.feats[e.f], off = has(st.evoff, e.f), open = ENG.open === e.f;
  return `<div class="ev${off ? " off" : ""}"><input type="checkbox" data-evoff="${esc(e.f)}" ${off ? "" : "checked"} aria-label="Count this finding" title="Count this finding"><div><button type="button" class="ev-t" data-evopen="${esc(e.f)}" aria-expanded="${open}">${T(F.t)}</button><p>${esc(srcLabel(e.src))}</p>${open ? evDetail(F, ord) : ""}</div></div>`;
}

/* ---- the course of the five leading diagnoses, finding by finding. A diagnosis keeps its line style for as long as it stays among the five */
function courseData(){
  const act = st.evlog.filter(e => B.feats[e.f] && !has(st.evoff, e.f)), P = CORE.course(B, act.map(e => e.f)), slot = {}; let top = [];
  P.forEach(p => { const now = CORE.ranked(B, p).slice(0, 5); top.forEach(i => { if (!has(now, i)) delete slot[i]; }); now.forEach(i => { if (slot[i] == null) slot[i] = [0, 1, 2, 3, 4].find(s => !Object.values(slot).includes(s)); }); top = now; });
  return { act, P, top, slot };
}
const COURSE = { panel: { w: 304, h: 232, fs: 11, lab: 112, lw: 2 }, page: { w: 860, h: 380, fs: 14, lab: 226, lw: 2.5 }, slide: { w: 1400, h: 516, fs: 22, lab: 380, lw: 3.5 } };
function mountCourse(el, size){
  if (!B || el.__api) return; const z = COURSE[size] || COURSE.page, D = courseData(), n = D.act.length, { w, h, fs, lab, lw } = z;
  if (!n){ el.innerHTML = `<p class="muted small">The chart starts with the first finding.</p>`; el.__api = { steps: 0, setStep(){}, destroy(){} }; return; }
  const f1 = v => v.toFixed(1), hi = [0.2, 0.3, 0.4, 0.6, 0.8, 1].find(m => m >= Math.max(...D.top.map(i => Math.max(...D.P.map(p => p[i])))) - 0.01) || 1, TK = hi <= 0.3 ? 0.1 : hi === 1 ? 0.25 : 0.2, x0 = fs * 3.1, x1 = w - lab, y0 = fs * 0.8, y1 = h - fs * 3.7, X = k => x0 + (x1 - x0) * k / n, Y = p => y0 + (y1 - y0) * (1 - Math.min(p, hi) / hi), end = D.P[n];
  /* direct labels at the end of each line, pushed apart when they would touch, and tied to their line */
  const LB = D.top.map(i => {                                                    /* the name in at most two lines; the number stays with its last word */
    const max = Math.floor((lab - fs * 1.6) / (fs * (i === D.top[0] ? 0.56 : 0.51))), words = shortName(B.hyps[i]).split(" "), cut = (t, n1) => t.length > n1 ? t.slice(0, n1 - 1).replace(/[\s,/]+$/, "") + "…" : t; let one = words.shift();
    while (words.length && (one + " " + words[0]).length + (words.length === 1 ? 5 : 0) <= max) one += " " + words.shift(); const L = one.length + 5 > max || words.length ? [cut(one, max), cut(words.join(" "), max - 5)] : [one];
    return { i, L, y: Y(end[i]), h: L.length * fs * 1.16 + fs * 0.35 }; }).sort((a, b) => a.y - b.y || end[b.i] - end[a.i]);
  LB.forEach((l, k) => { l.t = Math.max(l.y - l.h / 2, k ? LB[k - 1].t + LB[k - 1].h : -fs * 0.2); }); let floor = h - fs * 0.4; for (let k = LB.length - 1; k >= 0; k--){ LB[k].t = Math.min(LB[k].t, floor - LB[k].h); floor = LB[k].t; }
  const runs = []; D.act.forEach((e, k) => { const c = kindOf(e.src), r = runs[runs.length - 1]; if (r && r.c === c) r.z = k + 1; else runs.push({ c, a: k, z: k + 1 }); });
  const line = i => D.P.map((p, k) => (k ? "L" : "M") + f1(X(k)) + " " + f1(Y(p[i]))).join("");
  el.classList.add("course"); el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" font-size="${fs}" tabindex="0" role="img" aria-label="Probability of the five leading diagnoses after each of ${n} findings. ${esc(D.top.map(i => shortName(B.hyps[i]) + " " + pct(end[i]) + "%").join(", "))}. Arrow keys read it finding by finding.">
    ${[0, 1, 2, 3, 4].map(j => j * TK).filter(v => v <= hi + 0.001).map(v => `<path d="M${f1(x0)} ${f1(Y(v))}H${f1(x1)}" class="g"/><text x="${f1(x0 - fs * 0.6)}" y="${f1(Y(v) + fs * 0.35)}" text-anchor="end">${Math.round(v * 100)}%</text>`).join("")}
    ${runs.map(r => { const a = X(r.a) + 1, b = X(r.z) - 1, t = (KIND[r.c] || KIND.or)[0]; return `<path d="M${f1(a)} ${f1(y1 + fs * 0.9)}H${f1(Math.max(a + 0.5, b))}" class="run"/>` + (b - a > t.length * fs * 0.56 ? `<text x="${f1((a + b) / 2)}" y="${f1(y1 + fs * 2.1)}" text-anchor="middle">${t}</text>` : ""); }).join("")}
    <text x="${f1(x0)}" y="${f1(h - fs * 0.35)}">${n} finding${n > 1 ? "s" : ""}${size === "panel" ? " in order" : ", in the order they came up"}</text>
    ${[...D.top].reverse().map(i => `<path d="${line(i)}" class="s s${D.slot[i]}" stroke-width="${i === D.top[0] ? lw * 1.4 : lw}"/>`).join("")}
    ${LB.map(l => { const ly = l.t + l.h / 2; return `<path d="M${f1(x1 + lw * 2)} ${f1(l.y)}L${f1(x1 + fs * 1.2)} ${f1(ly)}" class="s s${D.slot[l.i]} tie"/><circle cx="${f1(x1)}" cy="${f1(l.y)}" r="${lw * 1.7}" class="d s${D.slot[l.i]}"/>` + l.L.map((t, k) => `<text x="${f1(x1 + fs * 1.5)}" y="${f1(ly + fs * 0.35 + (k - (l.L.length - 1) / 2) * fs * 1.16)}" class="n${l.i === D.top[0] ? " b" : ""}">${esc(t)}${k === l.L.length - 1 ? ` <tspan data-i="${l.i}" class="b">${pct(end[l.i])}%</tspan>` : ""}</text>`).join(""); }).join("")}
    <g class="cross" visibility="hidden"><path d="M0 ${f1(y0)}V${f1(y1 + fs * 0.9)}"/>${D.top.map(i => `<circle r="${lw * 1.5}" class="d s${D.slot[i]}"/>`).join("")}</g></svg><div class="read" aria-live="polite"></div>`;
  const svg = $("svg", el), cross = $(".cross", el), read = $(".read", el); let at = null;
  function set(k){
    at = k == null ? null : clamp(k, 0, n); cross.setAttribute("visibility", at == null ? "hidden" : "visible"); $$("tspan", svg).forEach(t => { t.textContent = pct(D.P[at == null ? n : at][+t.dataset.i]) + "%"; });
    if (at == null){ read.innerHTML = `<p class="muted small">Point at the chart to read it finding by finding.</p>`; return; }
    $("path", cross).setAttribute("transform", `translate(${f1(X(at))} 0)`); $$("circle", cross).forEach((c, j) => { c.setAttribute("cx", f1(X(at))); c.setAttribute("cy", f1(Y(D.P[at][D.top[j]]))); });
    const e = D.act[at - 1]; read.innerHTML = e ? `<p><b>${at} of ${n}.</b> ${T(B.feats[e.f].t)} <span class="muted">${esc(srcLabel(e.src))}</span></p>` : "<p><b>Start.</b> Before any finding</p>";
  }
  const near = e => { const r = svg.getBoundingClientRect(); return Math.round(((e.clientX - r.left) / r.width * w - x0) / (x1 - x0) * n); };
  svg.addEventListener("pointermove", e => set(near(e))); svg.addEventListener("pointerdown", e => set(near(e))); svg.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && DOC.activeElement !== svg) set(null); }); svg.addEventListener("blur", () => set(null));
  el.__move = d => set(at == null ? (d > 0 ? 0 : n) : at + d); el.__api = { steps: size === "page" ? n : 0, setStep: k => set(k || null), destroy(){ el.innerHTML = ""; } }; set(null);
}
const courseHTML = size => `<div data-anim="course" data-size="${size}"></div>`;

/* ---- what would tell most next (only on request; closes with the next finding), and the anchor check */
const bits = (b, d) => b.toFixed(d == null ? 2 : d) + " bits";
function nextHTML(){
  if (ENG.next !== st.evlog.length) return `<h4>Most informative next step</h4><p class="muted small">Decide for yourself first. Then see which question, maneuver or test would narrow the list most.</p>${actBtn("eng-next", "Rank what is left")}`;
  const R = CORE.nextSteps(C, st), mx = R.steps.length ? R.steps[0].bits : 1;
  return `<h4>Most informative next step</h4>${R.steps.length ? `<ol class="nxt">${R.steps.map(s => `<li><span class="w">${KIND[s.kind][1]}</span><div>${itemLink(s.kind, s.id)}<i><i style="width:${(100 * s.bits / mx).toFixed(0)}%"></i></i><p><b>${bits(s.bits)}</b> · ${s.kind === "or" ? `${s.med == null ? "not priced" : `${money2(s.med)} Medicare${s.chg == null ? "" : `, ${money(s.chg)} charge`}`}${s.per100 == null ? "" : ` · ${s.per100 >= 0.095 ? s.per100.toFixed(1) : s.per100.toFixed(2)} bits per $100`}${s.tat ? " · " + esc(s.tat) : ""}` : "no cost"}</p></div></li>`).join("")}</ol>` : `<p>Nothing left would change the list by much.</p>`}
    <p class="muted small">The expected drop in uncertainty, from ${bits(R.now, 1)} now, before anyone knows the result. Tests that would show the same thing share one line.</p>`;
}
function anchorHTML(){
  const a = CORE.anchor(C, st); if (!a) return "";
  return `<p class="anchor">The same diagnosis has led for ${a.n} findings, and at least two others are still above 10%.${a.step ? ` The step that could speak most against it: ${itemLink(a.step.kind, a.step.id)}` : ""}</p>`;
}

/* ---------- self-study: one learner reads what the presenter would say, answers, and only then compares */
const study = () => !!prefs.study && !prefs.presenter;
const mcqSlide = s => { const x = s && s.slide ? SL[slideAt(s.slide)] : null; return x && /class=["'][^"']*\bmcq\b/.test(x.html || "") ? x.id : null; };
const answered = s => { const m = mcqSlide(s); return m ? !!(st.mcq[m] || {}).shown : s.tab === "dispo" && C.dispo ? st.dispo != null : !!st.ans[s.id]; };
function studyHTML(s, notes){
  const m = mcqSlide(s), asks = !!(s.ask || m), ok = !asks || answered(s), sec = (t, b, c) => `<section class="sg ${c || ""}"><h4>${t}</h4>${b}</section>`;
  const field = `<form class="ansf"><textarea rows="2" id="ans" data-step="${esc(s.id)}" aria-label="Your answer" placeholder="A few words are enough">${esc(DRAFT[s.id] || "")}</textarea><button type="submit" class="btn small" ${(DRAFT[s.id] || "").trim() ? "" : "disabled"}>Compare</button></form>`;
  const v = st.mcq[m] || {}, L = i => "ABCDEFGHI"[i];
  const how = m ? (!ok ? `<p class="hint">Choose an option on the slide, or press its number.</p>` : v.pick == null ? "" : `<p class="mine">You chose ${L(v.pick)}${v.best == null ? "" : v.pick === v.best ? ", the best answer" : `. The best answer is ${L(v.best)}`}</p>`) : s.tab === "dispo" && C.dispo ? (ok ? "" : `<p class="hint">Choose in the chart.</p>`) : ok ? `<p class="mine"><span class="muted">You wrote:</span> ${esc(st.ans[s.id])} <button type="button" class="linkbtn small" data-act="ans-edit">Change</button></p>` : field;
  const more = (arr(s.consider).length ? `<ul>${s.consider.map(x => `<li>${H(x)}</li>`).join("")}</ul>` : "") + (s.done ? `<p><b>What was done.</b> ${H(s.done)}</p>` : "") + (arr(s.faq).length ? faqHTML(s.faq.map(f => ["", f[0], f[1]])) : "") + (notes ? `<details><summary>More on this slide</summary><p>${H(notes)}</p></details>` : "");
  return (s.say ? sec("What is happening", `<p>${H(s.say)}</p>`) : "") + (asks ? sec("Decide", (s.ask ? `<p>${H(s.ask)}</p>` : "") + how, "decide" + (ok ? "" : " owed")) : "") + (!more ? "" : sec("Think about", ok ? more : `<p class="muted">Opens when you have answered.</p>`, ok ? "" : "locked"));
}
const DRAFT = {}; let nudged = null;
function answer(id, text){ text = (text || "").trim(); if (!text) return; st.ans[id] = text; delete DRAFT[id]; save(); redrawGuide(); const h = q(".sg:last-of-type h4"); if (h) h.scrollIntoView({ block: "nearest" }); if (DOC.activeElement && DOC.activeElement !== DOC.body) DOC.activeElement.blur(); }
const redrawGuide = () => { if (st.mode === "teach") renderNotes(); else renderGuides(); };
/* what the learner still owes before a slide shows its answer (hard) or before the step is left behind (soft: the second press goes on) */
function owed(){
  if (!study()) return null;
  if (st.mode === "teach"){
    const S = q("#stage"), ol = $(".slide ol.mcq:not(.shown)", S), quiz = $(".wm-quiz:not(.shown) ol", S), find = $(".wm-find:not(.shown)", S), L = layout();
    if (ol && !$("li.sel", ol) && frag >= (ol.dataset.shownAt ? L.ws + +ol.dataset.shownAt - 1 : L.total)) return { el: ol, text: "Choose an answer first" };
    if (quiz && !$("li.sel", quiz)) return { el: quiz, text: "Choose an answer first" };
    if (find && !$(".mk *", find)) return { el: $(".wm-frame", find), text: "Point at the picture first" };
  }
  const s = PATH[st.gstep]; if (!s || !s.ask || answered(s) || nudged === s.id || (st.mode === "teach" && (!bound() || frag < layout().total))) return null;
  return { soft: s.id, text: "Answer first, or press → again to go on" };
}
function blocked(){
  const o = owed(); if (!o) return false; if (o.soft){ nudged = o.soft; if (st.mode === "teach" && !st.guide){ st.guide = true; renderNotes(); fit(); } if (st.mode === "case" && (st.rp !== "guide" || !st.rpOpen)){ st.rp = "guide"; st.rpOpen = true; renderCase(); } }
  const el = o.el || q(".sg.decide"); if (el){ el.classList.add("nudge"); if (o.soft) el.scrollIntoView({ block: "nearest" }); later(() => el.classList.remove("nudge"), 2400); }
  qa(".owedline").forEach(x => { x.textContent = o.text; }); return true;
}
const clearOwed = () => qa(".owedline").forEach(x => { x.textContent = ""; });

/* ---------- debrief, in the last phase */
function vDebrief(){
  const own = session(), team = teamItems(), core = K.ideal.core, opt = K.ideal.reasonable, S = totals(own), T1 = totals(team), I1 = totals(core), mx = Math.max(S.med, T1.med, I1.med, 1), L = K.labels || {};
  const by = id => id === "admit" ? "you" : (st.orders[id] || {}).by || "you", cnt = k => own.filter(id => id !== "admit" && by(id) === k).length, who = [[cnt("you"), "signed by you"], [cnt("path"), "placed by the path"], [cnt("team"), "done before the consult"]].filter(x => x[0]).map(x => x.join(" ")).join(", ");
  const tile = (t, x, list, sub) => `<div class="ctile"><h3>${t}</h3><div class="v">${money(x.med)} <small>Medicare</small></div><div class="v2">${money(x.chg)}${x.miss ? "*" : ""} <small>typical charge</small></div>${stackBar(list, mx)}<p>${sub}</p></div>`;
  const all = [...new Set(own.concat(team, core))].filter(costOf), whole = (l, id) => arr((ORD[id] || {}).includes).length > 0 && ORD[id].includes.every(p => has(l, p)), part = (l, id) => l.some(p => has(arr((ORD[p] || {}).includes), id)), mine = id => has(own, id) || whole(own, id) || part(own, id), theirs = id => has(team, id) || whole(team, id) || part(team, id), planned = id => has(core, id) ? "core" : has(opt, id) ? "optional" : has(K.ideal.deferred, id) ? "later" : "";
  const row = id => { const c = costOf(id); return `<tr><td>${id === "admit" ? drgName() : esc(ORD[id].name)}</td><td>${valuePill(id)}</td><td>${mine(id) ? { you: "you", path: "path", team: "before" }[by(id)] : ""}</td><td>${theirs(id) ? "yes" : ""}</td><td>${planned(id)}</td><td class="v">${money2(c.med)}</td><td class="v">${c.chg == null ? "n/a" : money(c.chg)}</td></tr>`; };
  const G = [["In this session only", all.filter(id => mine(id) && !theirs(id))], ["The team did it, this session did not", all.filter(id => !mine(id) && theirs(id))], ["In the cost-aware pathway, done by neither", all.filter(id => !mine(id) && !theirs(id))], ["Done in both", all.filter(id => mine(id) && theirs(id))]].filter(g => g[1].length).map(([t, l]) => [t, l.sort((a, b) => costOf(b).med - costOf(a).med)]);
  const tbl = (l) => `<div class="xscroll"><table class="res dbt"><thead><tr><th>Order</th><th>Value here</th><th>Session</th><th>Team</th><th>Pathway</th><th>Medicare</th><th>Charge</th></tr></thead><tbody>${l.map(row).join("")}</tbody></table></div>`;
  const truth = B && B.hyps.find(h => h.id === B.truth), M = truth ? CORE.missed(C, st) : [], TH = CORE.takeHome(C), ACTS = { go: "you continued", drop: "you took it off the list" };
  return head("Debrief", "This session next to what the team did and next to a cost-aware pathway.", PATH.length ? actBtn("g-list", "All steps") : "") + `
  <div class="ctiles">${tile("This session", S, own, who ? cap1(who) + "." : "Nothing was ordered.")}${tile("What the team did", T1, team, T(L.teamLong || "Every order in the real course."))}${tile("Cost-aware pathway", I1, core, `Core items only${opt.length ? `. With the reasonable options: ${money(totals(core.concat(opt)).med)} Medicare` : ""}.`)}</div>${legend([own, team, core])}${S.miss || T1.miss || I1.miss ? `<p class="muted small">*At least one item has no published charge.</p>` : ""}
  <div class="sheet"><h3>Orders side by side</h3>${G.length ? G.map(([t, l], i) => `<details class="dbg" ${t === "Done in both" || (i && l.length > 14) ? "" : "open"}><summary>${t} <small>${l.length}, ${money(totals(l).med)}</small></summary>${tbl(l)}</details>`).join("") : `<p class="muted">Nothing to compare.</p>`}</div>
  ${truth ? `<div class="sheet"><h3>Worth asking for, and left out</h3>${M.length ? `<p class="muted small">Questions and maneuvers left out, with the finding they would have given and how many times more often it is seen in ${esc(shortName(truth))} than in the other diagnoses of the list.</p><table class="res"><thead><tr><th>Question or maneuver</th><th>Finding</th><th>Likelihood ratio</th></tr></thead><tbody>${M.map(m => `<tr><td>${itemLink(m.kind, m.id)}</td><td>${T(B.feats[m.f].t)}</td><td class="v">${lrText(m.lr)}</td></tr>`).join("")}</tbody></table>` : `<p>Nothing decisive was left out at the bedside.</p>`}</div>` : ""}
  ${C.dispo && st.dispo1 ? `<div class="sheet"><h3>${esc(C.dispo.tab || "Disposition")}</h3><p>${(L1 => `You chose first: <b>${esc((L1.find(o => o.id === st.dispo1) || {}).label || "")}</b>. The team: <b>${esc((L1.find(o => o.id === C.dispo.actual) || {}).label || "")}</b>.`)(arr(C.dispo.options))}</p></div>` : ""}
  ${C.stops.length ? `<div class="sheet"><h3>What had to stop</h3><ul class="rows">${C.stops.filter(s => s.good).map(s => { const x = arr(st.stops).find(y => y.id === s.id && !y.no); return `<li><b>${esc(s.med)}</b>: ${x ? `you stopped it in phase ${x.phase}` : "not stopped in this session"}. ${T(s.text)}</li>`; }).join("") || "<li>None.</li>"}</ul></div>` : ""}
  <div class="sheet"><h3>Alerts <small>${st.alerts.length || "none"}</small></h3>${st.alerts.length ? `<ul class="rows">${st.alerts.filter(a => ORD[a.id]).map(a => `<li><b>${esc(ORD[a.id].name)}</b>, ${ACTS[a.act] || "you went back"}. ${T((ORD[a.id].alert || {}).text)}</li>`).join("")}</ul>` : `<p class="muted">No order in this session set off a warning.</p>`}</div>
  ${B && st.evlog.length ? `<div class="sheet"><h3>How the differential moved</h3>${courseHTML("page")}</div>` : ""}
  ${TH.length ? `<div class="sheet"><h3>To take home</h3><ol class="keep3">${TH.map(([a, b]) => `<li><b>${H(a)}</b>${b ? `<p>${H(b)}</p>` : ""}</li>`).join("")}</ol></div>` : ""}`;
}


/* ---------- reasoning engine: naive Bayes over the findings revealed so far */
const HI = B ? Object.fromEntries(B.hyps.map((h, i) => [h.id, i])) : {};
function evAdd(list){
  if (!B) return false; const seen1 = new Set(st.evlog.map(e => e.f)), add = [];
  list.forEach(([f, src]) => { if (B.feats[f] && !seen1.has(f)){ seen1.add(f); add.push({ f, src }); } }); if (!add.length) return false;
  st.evb++; add.forEach(e => st.evlog.push({ f: e.f, src: e.src, b: st.evb })); save();
  if (engineOn()) renderEngine(); renderGuides(); return true;
}
const catProbs = p => { const c = {}; B.cats.forEach(k => { c[k.id] = 0; }); B.hyps.forEach((h, i) => { c[h.cat] = (c[h.cat] || 0) + p[i]; }); return c; };
function engineState(){
  const act = st.evlog.filter(e => B.feats[e.f] && !has(st.evoff, e.f)), cur = posterior(B, act.map(e => e.f)), prev = posterior(B, act.filter(e => e.b < st.evb).map(e => e.f));
  return { act, cur, prev, cc: catProbs(cur), cp: catProbs(prev) };
}
const shortName = h => h.short || h.name.split(" (")[0];
function srcLabel(src){
  const [k, id] = String(src).split(":");
  if (k === "hx") return "History: " + (HX[id] ? HX[id].q : id); if (k === "ex") return "Exam: " + (EXM[id] ? EXM[id].m : id);
  return ORD[id] ? cap1({ img: "report", consult: "consult" }[ORD[id].kind] || "result") + ": " + ORD[id].name : id;
}
const ENG = { shown: null, anim: 0, open: null, next: -1 };                    /* open = finding shown in detail, next = number of findings when the ranking was asked for */
/* bayes.mask: "<path step id>": until that step the panel adds up the groups and names no disease, because the room is still to decide */
const nameless = () => { if (!B.mask || CORE.isDue(C, st, { after: B.mask })) return false; const k = PATH.findIndex(s => s.id === B.mask); return CORE.onPath(st) || (st.phase < ((PATH[k] || {}).phase || 1) && !arr(st.ddx).length); };
function renderEngine(){
  const body = q("#gdEng") || q("#rpbody"); if (!body || !B) return;
  if (nameless() && !st.engHide){
    const E = engineState(), g = B.cats.map(c => [c, E.cc[c.id] || 0, E.cp[c.id] || 0]).sort((a, b) => b[1] - a[1]).slice(0, 8);
    unmount(body); body.innerHTML = `<div class="eng"><div class="eng-top"><h3>Reasoning engine</h3><div><button type="button" class="linkbtn small" data-act="eng-hide">Hide</button><button type="button" class="linkbtn small" data-act="eng-model">How it works</button></div><p class="muted small">${E.act.length} findings counted, ${B.hyps.length} diagnoses</p></div><svg id="radar" viewBox="0 0 372 300" role="img" aria-label="Probability by category of disease"></svg>${(l => l.length ? `<div class="eng-last"><h4>Last update</h4><p>${l.slice(0, 3).map(e => T(B.feats[e.f].t)).join("; ")}${l.length > 3 ? `; and ${l.length - 3} more` : ""}</p></div>` : "")(st.evlog.filter(e => e.b === st.evb && B.feats[e.f]))}<h4>Groups of disease</h4><p class="muted small">The names come later. Write down yours first.</p><ol class="toplist">${g.map(([c, x, y], r) => `<li class="${r ? "" : "lead"}"><span class="tn">${esc(c.name)}</span><span class="tp">${pct(x)}%</span><span class="td ${x - y > 0.004 ? "up" : x - y < -0.004 ? "dn" : ""}">${Math.abs(x - y) >= 0.005 ? (x > y ? "+" : "−") + Math.abs(Math.round((x - y) * 100)) : ""}</span><span class="tbar"><i style="width:${Math.max(0.5, x * 100).toFixed(1)}%"></i></span></li>`).join("")}</ol><p class="muted small">A teaching model, not validated. Not for patient care.</p></div>`;
    return drawRadar(E.cc, E.cp);
  }
  const E = engineState(), n = E.act.length, ord = B.hyps.map((h, i) => i).sort((a, b) => E.cur[b] - E.cur[a]), last = st.evlog.filter(e => e.b === st.evb && B.feats[e.f]);
  const mv = B.hyps.map((h, i) => [i, E.cur[i] - E.prev[i]]).filter(x => Math.abs(x[1]) >= 0.005).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 3);
  unmount(body); body.innerHTML = `<div class="eng"><div class="eng-top"><h3>Reasoning engine</h3><div><button type="button" class="linkbtn small" data-act="eng-hide">${st.engHide ? "Show" : "Hide"}</button><button type="button" class="linkbtn small" data-act="eng-model">How it works</button></div><p class="muted small">${n ? `${n} finding${n > 1 ? "s" : ""} counted` : "Priors only, nothing asked yet"}, ${B.hyps.length} diagnoses</p></div>
  ${st.engHide ? `<div class="eng-veil"><p>Hidden, so that you commit first. Write your own list, then compare.</p><p><button type="button" class="btn small" data-act="eng-hide">Show the probabilities</button></p></div>` : `
    <svg id="radar" viewBox="0 0 372 300" role="img" aria-label="Probability by category of disease"></svg>
    ${last.length ? `<div class="eng-last"><h4>Last update</h4><p>${last.slice(0, 3).map(e => T(B.feats[e.f].t)).join("; ")}${last.length > 3 ? `; and ${last.length - 3} more` : ""}</p>${mv.length ? `<p class="movers">${mv.map(([i, d]) => `<span class="${d > 0 ? "up" : "dn"}">${esc(shortName(B.hyps[i]))} ${d > 0 ? "+" : "−"}${Math.abs(Math.round(d * 100)) || "<1"}</span>`).join("")}</p>` : `<p class="muted">No meaningful change.</p>`}</div>` : ""}
    <h4>Leading diagnoses</h4><ol class="toplist">${ord.slice(0, 8).map((i, r) => { const h = B.hyps[i], p = E.cur[i], d = p - E.prev[i]; return `<li class="${r ? "" : "lead"}"><span class="tn" title="${esc(h.name)}">${esc(h.name)}</span><span class="tp">${pct(p)}%</span><span class="td ${d > 0.004 ? "up" : d < -0.004 ? "dn" : ""}">${Math.abs(d) >= 0.005 ? (d > 0 ? "+" : "−") + Math.abs(Math.round(d * 100)) : ""}</span><span class="tbar"><i style="width:${Math.max(0.5, p * 100).toFixed(1)}%"></i></span></li>`; }).join("")}</ol>${anchorHTML()}
    <h4>How the differential moved${n ? ` <button type="button" class="linkbtn small" data-act="eng-course">Larger</button>` : ""}</h4>${courseHTML("panel")}
    <div id="engNext">${nextHTML()}</div>
    <details class="trail" ${st.trailOpen ? "open" : ""}><summary>Evidence so far (${st.evlog.length})</summary>${st.evlog.length ? `<p class="muted small">Open a finding to see its numbers. Untick it to see what changes without it.</p>` + [...st.evlog].reverse().filter(e => B.feats[e.f]).map(e => evHTML(e, ord)).join("") : `<p class="muted small">Findings appear here as you reveal them.</p>`}</details>`}
    <p class="muted small">A teaching model, not validated. Not for patient care.</p></div>`;
  if (!st.engHide){ mount(body); drawRadar(E.cc, E.cp); }
}
const engineOn = () => st.mode === "case" && st.rpOpen && (st.rp === "engine" || !!q("#gdEng"));
const bigCourse = () => modal("courseBox", `<h3>How the differential moved</h3><p class="muted">The five leading diagnoses after each finding. The arrow keys walk through the findings.</p>${courseHTML("page")}`);
const wrap2 = (t, x) => { if (t.length <= 14 || !t.includes(" ")) return esc(t); const w = t.split(" "); let a = w.shift(); while (w.length > 1 && (a + " " + w[0]).length <= t.length / 2 + 2) a += " " + w.shift(); return `${esc(a)}<tspan x="${x}" dy="11">${esc(w.join(" "))}</tspan>`; };
function drawRadar(cc, cp){
  const svg = q("#radar"); if (!svg) return; const cx = 186, cy = 150, R = 98, M = B.cats.length, ang = i => -Math.PI / 2 + i * 2 * Math.PI / M, f1 = v => v.toFixed(1);
  const pts = v => B.cats.map((c, i) => { const r = R * Math.sqrt(clamp(v[c.id] || 0, 0, 1)); return [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))]; }), poly = p => p.map(x => x.map(f1).join(",")).join(" ");
  svg.innerHTML = [0.05, 0.25, 0.5, 1].map(v => `<circle cx="${cx}" cy="${cy}" r="${f1(R * Math.sqrt(v))}" class="ring"/><text x="${cx + 3}" y="${f1(cy - R * Math.sqrt(v) + 11)}" class="rl">${Math.round(v * 100)}%</text>`).join("") +
    B.cats.map((c, i) => { const a = ang(i), co = Math.cos(a), si = Math.sin(a), lx = f1(cx + (R + 14) * co), ly = cy + (R + 14) * si, an = Math.abs(co) < 0.3 ? "middle" : co > 0 ? "start" : "end"; return `<line x1="${cx}" y1="${cy}" x2="${f1(cx + R * co)}" y2="${f1(cy + R * si)}" class="ax"/><text x="${lx}" y="${f1(ly + (si > 0.3 ? 8 : si < -0.3 ? -4 : 2))}" text-anchor="${an}" class="al">${wrap2(c.short, lx)}<tspan x="${lx}" dy="12" class="ap">${pct(cc[c.id] || 0)}%</tspan></text>`; }).join("") + `<polygon points="${poly(pts(cp))}" class="ghost"/><polygon class="cur"/>`;
  const cur = $(".cur", svg), from = ENG.shown || cp, t0 = performance.now(); cancelAnimationFrame(ENG.anim);
  const step = now => { const k = REDUCE() ? 1 : Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3), v = {}; B.cats.forEach(c => { v[c.id] = (from[c.id] || 0) + ((cc[c.id] || 0) - (from[c.id] || 0)) * e; }); if (!cur.isConnected) return; cur.setAttribute("points", poly(pts(v))); if (k < 1) ENG.anim = requestAnimationFrame(step); else ENG.shown = cc; };
  step(t0);
}
function engineModel(){
  modal("modelBox", `<h3>How the reasoning engine works</h3>
  <p>Each diagnosis starts with a prior: how often it would explain this consult before anything else is known. ${B.context ? "The priors describe " + T(B.context.charAt(0).toLowerCase() + B.context.slice(1)).replace(/\.?$/, ".") : ""}</p>
  <p>Every finding you reveal, normal ones included, multiplies each prior by the likelihood of that finding under that diagnosis. The products are scaled back to 100%.</p>
  <p class="formula">P(diagnosis | findings) ∝ prior × Π P(finding | diagnosis)<sup>${B.alpha}</sup></p>
  <p>Findings are not independent: the same sign seen at the bedside and again by a consultant is one fact. So each finding counts once, every likelihood is softened by the exponent ${B.alpha}, and a second finding from the same test counts less. The chart adds the diagnoses up by category and plots the square root, so that small probabilities stay visible. The dashed outline is the state before the last update. Open a finding in the evidence list to see how often it is there in each of the leading diagnoses, and the likelihood ratio between the first two.</p>
  <p>“Most informative next step” asks how far the uncertainty of the list (its entropy, in bits) is expected to fall if you looked for a finding now, whichever way the answer turns out. For a test with several findings the best one counts in full and the next one half.</p>
  <p>Where a finding has a source, the likelihood comes from published sensitivity and specificity. The others are teaching estimates set by hand. The model is not validated and is not for patient care.</p>
  <div class="scroll"><table class="res"><thead><tr><th>Diagnosis</th><th>Category</th><th>Prior</th></tr></thead><tbody>${B.hyps.map(h => `<tr><td>${T(h.name)}${h.src ? T(h.src) : ""}</td><td>${esc((B.cats.find(c => c.id === h.cat) || {}).name || "")}</td><td class="v">${(h.prior * 100).toFixed(h.prior < 0.0095 ? 1 : 0)}%</td></tr>`).join("")}</tbody></table></div>`);
}

/* ---------- side panel: engine, own list, guide */
const showGuide = () => PATH.length > 0 && (prefs.presenter || study());
let RPT = "";                                                                  /* what the panel shows; a new tab or step starts at the top */
function renderRP(){
  const T3 = [["engine", "Reasoning", !!B], ["ddx", "Your list", true], ["guide", "Guide", showGuide()]].filter(x => x[2]); if (!T3.some(x => x[0] === st.rp)) st.rp = T3[0][0];
  q("#rptabs").innerHTML = T3.map(([id, l]) => `<button type="button" class="atab" data-rp="${id}" ${st.rp === id ? 'aria-current="true"' : ""}>${l}</button>`).join("") + `<button type="button" class="linkbtn small rpx" data-act="panel" title="Hide the panel (D)">Hide</button>`;
  if (RPT !== st.rp + (st.rp === "guide" ? st.gstep : "")){ RPT = st.rp + (st.rp === "guide" ? st.gstep : ""); later(() => { const b = q("#rpbody"); if (b) b.scrollTop = 0; }, 0); }
  if (st.rp === "engine") renderEngine(); else if (st.rp === "ddx") renderDdx(); else renderGuide();
}
function renderDdx(){
  const S = [["lead", "Leading"], ["poss", "Possible"], ["unl", "Unlikely"], ["excl", "Excluded"]];
  q("#rpbody").innerHTML = `<div class="ddx"><h3>Your list</h3><p class="muted small">Write the diagnoses you consider and rank them. Then compare with the reasoning engine.</p><form class="ddxadd" id="ddxForm"><input id="ddxIn" placeholder="Add a diagnosis" aria-label="Add a diagnosis" autocomplete="off"><button class="btn small" type="submit">Add</button></form>
  <ul class="dlist">${st.ddx.map((d, i) => `<li class="${d.s}"><b>${esc(d.n)}</b><span class="dctl"><button type="button" class="linkbtn small" data-dmove="${i},-1">Up</button><button type="button" class="linkbtn small" data-dmove="${i},1">Down</button><button type="button" class="linkbtn small" data-ddel="${i}">Remove</button></span><span class="dstat">${S.map(([k, l]) => `<button type="button" data-dstat="${i},${k}" aria-pressed="${d.s === k}">${l}</button>`).join("")}</span></li>`).join("")}</ul>${st.ddx.length ? actBtn("ddx-clear", "Clear the list") : ""}</div>`;
}
function ddxAdd(n){ n = (n || "").trim(); if (!n || st.ddx.some(d => d.n.toLowerCase() === n.toLowerCase())) return; st.ddx.push({ n, s: "poss" }); save(); renderDdx(); const i = q("#ddxIn"); if (i) i.focus(); }

/* ---------- the path */
function renderGBar(){
  const el = q("#gbar"); if (!PATH.length){ el.hidden = true; return; } const i = st.gstep, cur = PATH[i], nx = PATH[i + 1], fold = foldedHere();
  el.innerHTML = `<button type="button" class="tbtn" data-act="g-prev" ${i <= 0 && !SL.length ? "disabled" : ""} title="Previous step (←)">Back</button><div class="gb-now">${cur ? `<b>${T(cur.title)}</b>` : `<b>The path has not started</b>`}<span class="gb-cnt" id="paceCase">${paceText()}</span><span class="owedline" role="status"></span></div>
    ${fold ? `<button type="button" class="btn gb-next" data-act="g-next" title="Open the report (→)"><small>Show the report</small>${esc(ORD[fold].name)}</button>` : nx ? `<button type="button" class="btn gb-next" data-act="g-next" title="Next step (→)"><small>Next${nx.slide ? ", slide" : ""}${nx.opt ? ", optional" : ""}</small>${esc(X(nx.title))}</button>` : `<span class="muted">End of the path</span>`}<button type="button" class="tbtn" data-act="g-list">All steps</button>`;
}
const slideAt = id => SL.findIndex(s => s.id === id), stepOf = id => PATH.findIndex(p => p.slide === id);
/* what a step does to the chart. Everything here can run twice without harm */
function doStep(i, quiet){
  const s = PATH[i], a = s.act, to = Math.max(s.phase || 1, a.phase || 1); if (to > st.phase) setPhase(to, quiet || s.slide || has(["results", "imaging", "orders"], s.tab));
  reveal("hx", a.hx, "path"); reveal("ex", a.ex, "path"); const held = [].concat(...arr(a.hold).map(h => arr(h.ids)));
  signOrders(arr(a.ord).filter(id => !has(held, id)), { now: true, by: "path" }); arr(a.hold).forEach(h => signOrders(h.ids, { now: true, hold: h.until, by: "path" })); st.gstep = i; st.gmax = Math.max(st.gmax, i); arr(a.stop).forEach(id => stopDrug(id, true)); finalizeDue(true);
  if (a.release){ const rel = a.release.filter(id => ORD[id]); signOrders(rel, { now: true, by: "path" }); rel.forEach(id => { delete st.orders[id].hold; }); finalize(rel, true);
    evAdd([].concat(...rel.filter(id => !ORD[id].look && st.orders[id].s === "final").map(id => arr(ORD[id].ev).map(f => [f, "or:" + id])))); }        /* what a step releases counts at that step, also when it shows a note */
  if (a.note) st.noteSel = a.note; if (a.dispo) st.dispo = a.dispo; if (a.oq != null){ st.oq = a.oq; st.ocat = ""; } if (a.ocat != null){ st.ocat = a.ocat; st.oq = ""; }
  if (a.rp === "engine") st.engHide = false;                                    /* hidden until a step or the learner asks for it */
  if (a.rp && !study()){ st.rp = a.rp; st.rpOpen = true; }                       /* self-study keeps the guide and shows the engine below it */ if (s.rsel || a.rsel) st.rsel = s.rsel || a.rsel;
  if (s.tab && tabOK(s.tab)) st.tab = s.tab; if (s.tab && !has(st.visited, st.tab)) st.visited.push(st.tab);
}
/* a jump ahead: the skipped steps are carried out quietly, so the chart looks as if the path had been followed */
function catchUp(i){
  const mode = st.mode; st.mode = "skip";
  for (let j = Math.max(st.gmax, st.gstep) + 1; j < i; j++){ doStep(j, true); const t = PATH[j].tab; if (t !== "imaging" && t !== "results") continue; const l = finals(o => t === "imaging" ? isImaging(o.id) : inGroup(o, st.rsel)).map(o => o.id), ab = aboutStep(PATH[j]); readResults(l); readResults(ab ? l.filter(id => has(ab, id)) : l, true); }
  st.mode = mode;
}
function runStep(i){
  const s = PATH[i]; if (!s) return; const a = s.act; closeViewer(); closePop(); if (i > Math.max(st.gmax, st.gstep) + 1) catchUp(i);
  if (study()) st.rp = "guide"; doStep(i); st.gmax = Math.max(st.gmax, i); if (!has(st.visited, st.tab)) st.visited.push(st.tab); save();
  const k = s.slide ? slideAt(s.slide) : -1;
  if (k >= 0){ st.slide = k; st.mode = "teach"; save(); renderTop(); renderTeach(); renderPW(); return; }
  if (s.slide && !s.tab) console.warn(`[${C.id}] path step ${s.id}: no slide "${s.slide}"`);
  st.mode = "case"; save(); renderTop(); renderCase(); toTop();
  const f = arr(a.hx).concat(arr(a.ex)).find(id => q("#i-" + W.CSS.escape(id))), el = f ? q("#i-" + W.CSS.escape(f)) : a.flow && q("#fs-" + W.CSS.escape(a.flow)); if (el) el.scrollIntoView({ block: f ? "center" : "start" });
  if (a.viewer) openViewer(a.viewer); renderGuides();
}
/* "read it yourself first": the arrow opens the folded report this step is about, then moves on. About: act.report, or the scan the step
   opens, or what it orders or releases, or (null, Imaging tab) whatever is on screen */
function aboutStep(s){
  const a = s.act, v = a.viewer && (typeof a.viewer === "string" ? a.viewer : a.viewer.order || a.viewer.study); if (a.report) return arr(a.report); if (v) return ORD[v] ? [v] : studyOrders(v);
  const l = arr(a.release).concat(arr(a.ord)); return s.tab === "imaging" && !l.some(id => ORD[id] && ORD[id].look) ? null : l;
}
function foldedHere(){
  const s = PATH[st.gstep]; if (st.mode !== "case" || !s) return null; const on1 = qa("#chartmain [data-report]").map(b => b.dataset.report), ab = on1.length ? aboutStep(s) : []; return (ab ? on1.find(id => has(ab, id)) : on1[0]) || null;
}
function openReport(id, show){ readResults([id], true); save(); redrawCard(id); renderGBar(); const el = show && q("#r-" + W.CSS.escape(id) + " .report, #r-" + W.CSS.escape(id) + " .res"); if (el) el.scrollIntoView({ block: "center" }); }
function nextStep(){ if (blocked()) return; const f = foldedHere(); if (f) return openReport(f, true); if (st.gstep < 0) cleanStart(); if (st.gstep >= PATH.length - 1) return; if (!st.timer.start && !st.timer.acc && !study()) toggleTimer(); vt(() => runStep(st.gstep + 1)); }
/* start the path at its first page, or go on where it was left */
function goPath(){
  if (st.gstep >= 0) return runStep(st.gstep); cleanStart(); if (!SL.length) return PATH.length ? runStep(0) : setMode("case"); st.slide = 0; st.mode = "teach"; save(); renderTop(); renderTeach(); }
/* the path shows the chart as the team knew it hour by hour: what somebody asked, ordered or saw in free play before is put aside */
function cleanStart(){
  if (st.gstep >= 0 || (st.phase < 2 && !st.hx.length && !st.ex.length && !Object.values(st.orders).some(o => o.by === "you"))) return;
  const f = fresh(), keep = { ddx: st.ddx, prefs: st.prefs, timer: st.timer, free: { hx: st.hx.length, ex: st.ex.length, orders: Object.values(st.orders).filter(o => o.by === "you").length, dispo: st.dispo1 || st.dispo } };
  Object.keys(st).forEach(k => { delete st[k]; }); Object.assign(st, f); Object.keys(keep).forEach(k => { if (keep[k] !== undefined) st[k] = keep[k]; }); save(); toast("The path starts with a clean chart. Your own list is kept.");
}
function prevStep(){
  if (st.gstep < 0) return; st.gstep--; const s = PATH[st.gstep], k = s ? slideAt(s.slide) : 0;
  if (!s || k >= 0){ if (!SL.length){ st.gstep = 0; return; } st.slide = Math.max(0, k); st.mode = "teach"; save(); vt(() => { renderTop(); renderTeach({ end: true }); }); renderPW(); return; }
  if (s.tab && tabOK(s.tab)) st.tab = s.tab; if (s.act.note) st.noteSel = s.act.note; if (s.rsel) st.rsel = s.rsel; st.mode = "case"; save(); vt(() => { renderTop(); renderCase(); }); renderGuides();
}
function stepList(){ modal("stepBox", `<h3>The path</h3><p class="muted">${T(C.pathIntro || "One sequence through chart and slides. → moves on, ← goes back. Leave it whenever you want to ask, examine or order something, then come back.")}</p><ol class="steplist">${PATH.map((s, i) => `<li ${i === st.gstep ? 'aria-current="step"' : ""} class="${i < st.gstep ? "done" : ""}"><button type="button" data-gostep="${i}"><span>${T(s.title)}</span><small>${s.slide ? "Slide" : "Chart"}, ${s.t || 0} min${s.opt ? ", optional" : ""}, by ${mmss(planAt(i))}</small></button></li>`).join("")}</ol>`); }
function openGlossary(){ modal("glossBox", `<h3>Glossary</h3><dl class="gloss">${C.glossary.filter(g => g[2] == null || (typeof g[2] === "number" ? g[2] <= st.phase : CORE.isDue(C, st, { after: g[2] }))).map(g => `<div><dt>${esc(g[0])}</dt><dd>${T(g[1])}</dd></div>`).join("")}</dl>`); }

/* ---------- guide: for the presenter, or for one person studying alone */
const faqAll = () => [].concat(...PATH.map((p, i) => i <= st.gstep || prefs.presenter ? arr(p.faq).map(f => [X(p.title), f[0], f[1]]) : [])).concat(C.faq.map(f => ["Any time", f[0], f[1]]));
const faqHTML = (list, open) => list.map(f => `<details ${open ? "open" : ""}><summary>${T(f[1])}${open ? ` <small>${esc(f[0])}</small>` : ""}</summary><p>${H(f[2])}</p></details>`).join("");
function faqFind(s){ s = (s || "").toLowerCase().trim(); const a = faqAll(); if (!s) return `<p class="muted small">${a.length} answers. Type to search.</p>`; const h = a.filter(f => (f[1] + " " + X(f[2])).toLowerCase().includes(s)); return h.length ? faqHTML(h, true) : `<p class="muted small">No match.</p>`; }
function sayBlocks(s){
  return (s.say ? `<div class="say"><h4>Say</h4><p>${H(s.say)}</p></div>` : "") + (s.ask ? `<div class="ask"><h4>Ask the room</h4><p>${H(s.ask)}</p></div>` : "") + (arr(s.consider).length ? `<h4>What they might say</h4><ul>${s.consider.map(x => `<li>${H(x)}</li>`).join("")}</ul>` : "") + (arr(s.faq).length ? `<h4>If they ask</h4>${faqHTML(s.faq.map(f => ["", f[0], f[1]]))}` : "") + (s.done ? `<h4>What was done</h4><p>${H(s.done)}</p>` : "");
}
function guideHTML(win){
  const i = Math.max(0, st.gstep), s = PATH[i], nx = PATH[st.gstep + 1], E = B ? engineState() : null, alone = study();
  const top = E ? B.hyps.map((h, k) => k).sort((a, b) => E.cur[b] - E.cur[a]).slice(0, 5) : [];
  return `<div class="gd"><div class="gd-nav"><button type="button" class="btn ghost small" data-act="g-prev" ${st.gstep < 0 ? "disabled" : ""}>Back</button><span>${paceText()}</span><button type="button" class="btn small" data-act="g-next" ${nx ? "" : "disabled"}>${st.gstep < 0 ? "Start" : "Next"}</button>${win || alone ? "" : actBtn("g-window", "Own window")}</div>
    <h3>${T(s.title)}</h3>${st.gstep < 0 && C.pathIntro ? `<p class="muted">${T(C.pathIntro)}</p>` : ""}${alone ? (st.gstep < 0 ? "" : studyHTML(s)) : sayBlocks(s)}${alone && B && s.act.rp === "engine" && st.gstep >= 0 && !win ? `<div id="gdEng" class="gd-eng"></div>` : ""}
    ${nx ? `<p class="gd-next">Next: <b>${T(nx.title)}</b></p>` : ""}${top.length && !alone ? `<h4>Engine now</h4><ul class="rows">${top.map(k => `<li>${esc(B.hyps[k].name)} <b>${pct(E.cur[k])}%</b></li>`).join("")}</ul>` : ""}
    <h4>Find an answer</h4><input class="gd-q" id="${win ? "pwq" : "gdq"}" type="search" placeholder="Search the questions" aria-label="Search the questions"><div id="${win ? "pwqa" : "gdqa"}">${faqFind("")}</div></div>`;
}
function renderGuide(){ const b = q("#rpbody"); if (!b) return; unmount(b); b.innerHTML = guideHTML(false); if (q("#gdEng")) renderEngine(); }
function renderGuides(){ if (st.mode === "case" && st.rp === "guide" && st.rpOpen && showGuide()) renderGuide(); renderPW(); }
/* the guide in its own window, for a second screen */
let PW = null;
const PW_CSS = `body{font:16px/1.45 Arial,Helvetica,sans-serif;margin:0;background:#F5F2EB;color:#1A1A1A}h3{font:700 1.45rem/1.2 Georgia,"Times New Roman",serif;color:#0F2B4C;margin:12px 0}h4{font-size:.86rem;color:#525C68;margin:16px 0 2px}
.gd{padding:0 18px 40px}.gd-nav{display:flex;gap:8px;align-items:center;position:sticky;top:0;background:#F5F2EB;padding:10px 0;border-bottom:3px solid #0F2B4C}.gd-nav span{flex:1;text-align:center;color:#525C68;font-size:.85rem}
.btn{border:1.5px solid #0F2B4C;background:#0F2B4C;color:#fff;border-radius:2px;padding:6px 14px;font:inherit;cursor:pointer}.btn.ghost{background:transparent;color:#0F2B4C}.btn[disabled]{opacity:.4}.say{border-left:3px solid #0F2B4C;padding-left:12px}.say p{font-size:1.1rem}.ask{border-left:3px solid #B81D24;padding-left:12px;margin-top:12px}.say h4,.ask h4{margin-top:0}
p{margin:4px 0 8px}ul{margin:4px 0;padding-left:20px}ul.rows{list-style:none;padding:0}ul.rows li{border-top:1px solid #C8C2B4;padding:4px 0;display:flex;justify-content:space-between}li{margin:4px 0}details{border-top:1px solid #C8C2B4;padding:6px 0}summary{cursor:pointer;font-weight:700}.gd-next,.muted{color:#525C68}.gd-q{width:100%;box-sizing:border-box;padding:7px 9px;border:1.5px solid #C8C2B4;font:inherit}.small{font-size:.85rem}sup.ref{font-size:.7em;color:#0072B2}`;
function openPW(){
  let w = null; try { w = W.open("", "consult_guide", "width=560,height=900"); } catch(e){ w = null; }
  if (!w) return toast("The browser blocked the window. Allow pop-ups for this page, or use the Guide tab.");
  try {
    const d = w.document; d.title = "Guide"; d.body.innerHTML = ""; const s = d.createElement("style"); s.textContent = PW_CSS; (d.head || d.documentElement).appendChild(s); const box = d.createElement("div"); box.id = "pw"; d.body.appendChild(box);
    const o = { signal: sig };
    d.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (!b) return; if (b.dataset.act === "g-next") nextStep(); else if (b.dataset.act === "g-prev") prevStep(); }, o);
    d.addEventListener("input", e => { if (e.target.id === "pwq") d.getElementById("pwqa").innerHTML = faqFind(e.target.value); }, o);
    d.addEventListener("keydown", e => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.key === "ArrowRight" || e.key === "PageDown"){ e.preventDefault(); st.mode === "teach" ? next() : nextStep(); } if (e.key === "ArrowLeft" || e.key === "PageUp"){ e.preventDefault(); st.mode === "teach" ? prev() : prevStep(); } }, o);
    PW = w; renderPW();
  } catch(e){ try { w.close(); } catch(_){} PW = null; toast("This page cannot control a second window here. Use the Guide tab, or a local copy."); }
}
function renderPW(){ if (!PW) return; try { if (PW.closed){ PW = null; return; } PW.document.getElementById("pw").innerHTML = guideHTML(true); } catch(e){ PW = null; } }

/* ---------- slides */
let frag = 0, vtBusy = false, guardTo = 0;
/* content-linked transition: elements with the same data-vt on two neighbouring slides morph into each other */
function vt(fn){
  if (!DOC.startViewTransition || REDUCE() || vtBusy || DOC.hidden) return fn();
  vtBusy = true; const end = () => { vtBusy = false; };
  try { const t = DOC.startViewTransition(() => { if (!sig.aborted) fn(); }); t.finished.then(end, end); if (t.ready) t.ready.catch(() => {}); if (t.updateCallbackDone) t.updateCallbackDone.catch(e => console.error(e)); } catch(e){ end(); fn(); }
}
const bound = () => { const s = PATH[st.gstep]; return !!(s && s.slide && SL[st.slide] && s.slide === SL[st.slide].id); };
/* a slide that gives away part of the answer stays masked until the path reaches it */
function masked(n){
  const s = SL[n]; if (!s || !s.spoil || st.revealOK || !PATH.length) return false; const k = stepOf(s.id); if (k >= 0) return k > st.gstep;
  return s.spoil === 2 ? st.phase < N : st.gstep < PATH.findIndex(p => (SL[slideAt(p.slide)] || {}).spoil);
}
const slideNo = i => SL[i].backup ? "Backup" : `${i + 1} / ${C.MAIN}`;
function slideHTML(i){
  const s = SL[i];
  return `<div class="slide ${s.cls || ""}" data-id="${esc(s.id)}"><div class="kick">${H(s.kicker || "")}</div><h1>${H(s.title)}</h1><div class="rule"></div><div class="content">${H(s.html)}</div><div class="foot"><span>${esc(C.footer || "Neurology consults")}</span><span>${slideNo(i)}</span></div></div>`;
}
/* reference and credit slides are made from the pack: as many pages as needed */
const pages = (list, max) => { const out = [[]]; let n = 0; list.forEach((x, i) => { const c = stripTags(x).length + 40; if (n + c > max && out[out.length - 1].length){ out.push([]); n = 0; } out[out.length - 1].push([i + 1, x]); n += c; }); return out; };
function autoSlides(){
  const add = (id, k, t, list, max) => { SL.filter(s => s.id === id).forEach(s => SL.splice(SL.indexOf(s), 1)); if (!list.length) return; const P = pages(list, max);
    P.forEach((p, i) => SL.push({ id: i ? id + "-" + (i + 1) : id, cls: "s-refs", backup: true, kicker: k, title: t + (P.length > 1 ? `, ${i + 1} of ${P.length}` : ""), html: `<ol class="refs" start="${p[0][0]}">${p.map(x => `<li value="${x[0]}">${x[1]}</li>`).join("")}</ol>`, notes: "" })); };
  if (!SL.length) return; add("refs", "References", "References", C.refs.map(r => r.html), 5200); add("credits", "Credits", "Images, data and licenses", C.credits.map(c => H(c)), 5200);
}
autoSlides(); st.slide = clamp(st.slide, 0, Math.max(0, SL.length - 1));
function renderTeach(o){
  o = o || {}; if (!SL.length) return; const i = st.slide = clamp(st.slide, 0, SL.length - 1), s = SL[i], stage = q("#stage");
  unmount(stage); stage.innerHTML = slideHTML(i);
  $$("img[data-img]", stage).forEach(im => { im.src = C.img(im.dataset.img); if (!im.alt) im.alt = X((C.images[im.dataset.img] || {}).cap); });
  $$('[data-mount="cost"]', stage).forEach(m => { m.innerHTML = costSlide(); });
  $$("video[data-src]", stage).forEach(v => { v.src = v.dataset.src; });
  $$("[data-vt]", stage).forEach(e => { e.style.viewTransitionName = "vt-" + e.dataset.vt; });
  $$(".presenter[contenteditable]", stage).forEach(p => { if (prefs.name) p.textContent = prefs.name; });
  mount(stage); frag = o.end ? layout().total : 0; const was = st.mcq[s.id], ol = $("ol.mcq", stage); if (ol && was && was.pick != null && $$("li", ol)[was.pick]) $$("li", ol)[was.pick].classList.add("sel"); applyFrags();
  q("#slideCnt").textContent = slideNo(i); q("#slideTtl").textContent = X(s.title); q("#bResume").hidden = bound() || st.gstep < 0; fitTitle(stage); renderNotes(); clearOwed(); renderPace(); fit();
}
/* Georgia is wider than its stand-ins: a title that takes one line more on this machine and pushes the slide into its footer is set smaller.
   Measured as the slide will look at its end, with the answers of a vote open */
function fitTitle(stage){
  const sl = $(".slide", stage), h = $("h1", sl), c = $(".content", sl), f = $(".foot", sl); if (!h || !c || !f || /s-cover|s-refs/.test(sl.className)) return;
  const lines = () => Math.round(h.offsetHeight / (parseFloat(getComputedStyle(h).fontSize) * 1.12)), over = () => c.offsetTop + c.scrollHeight > f.offsetTop - 5, n = lines(); if (n < 2) return;
  const Q = $$("ol.mcq:not(.shown)", sl); sl.classList.add("measure"); Q.forEach(e => e.classList.add("shown"));
  if (over()) { h.style.maxWidth = "none"; if (![46, 43, 40, 37, 35].some(z => { h.style.fontSize = z + "px"; return lines() < n || !over(); })) h.style.fontSize = h.style.maxWidth = ""; }
  Q.forEach(e => e.classList.remove("shown")); void sl.offsetHeight; sl.classList.remove("measure");
}
/* under the slide: the presenter's notes, or the guide of self-study in columns */
const notesOn = () => study() ? st.guide !== false : st.notesOpen;
function renderNotes(){
  const s = SL[st.slide], sp = bound() ? PATH[st.gstep] : null, alone = study(), np = q("#notesPanel"); np.hidden = !notesOn(); np.classList.toggle("study", alone);
  np.innerHTML = alone ? (sp ? `<div class="sgrow">${studyHTML(sp, s.notes)}</div>` : st.gstep >= 0 && s.notes ? `<p>${H(s.notes)}</p>` : `<p class="muted">${st.gstep < 0 ? T(C.pathIntro || "Press → to start.") : "This slide is not part of the current step."}</p>`)
    : `${sp && sp.say ? `<p><b>Say.</b> ${H(sp.say)}</p>` : ""}${sp && sp.ask ? `<p><b>Ask.</b> ${H(sp.ask)}</p>` : ""}${s.notes ? `<p><b>Notes.</b> ${H(s.notes)}</p>` : ""}` || `<p class="muted">No notes for this slide.</p>`;
  const b = q("#bNotes"); b.textContent = alone ? "Guide" : "Notes"; b.setAttribute("aria-pressed", String(!!notesOn()));
}
/* steps on a slide: widget steps first, then .frag elements in document order; data-at pins an element to a step */
const widgets = () => $$(".slide [data-anim]", q("#stage")).filter(e => e.__api);
function layout(){
  const S = q("#stage"), ws = Math.max(0, ...widgets().map(e => e.__api.steps || 0)), seq = $$(".slide .frag", S).filter(f => f.dataset.at == null); let total = ws + seq.length;
  $$(".slide [data-at]", S).forEach(f => { total = Math.max(total, +f.dataset.at); }); $$(".slide [data-lit]", S).forEach(f => { total = Math.max(total, +f.dataset.lit); }); $$(".slide [data-shown-at]", S).forEach(f => { total = Math.max(total, ws + +f.dataset.shownAt); });
  return { ws, seq, total };
}
function applyFrags(){
  const S = q("#stage"), L = layout();
  L.seq.forEach((f, k) => f.classList.toggle("on", frag >= L.ws + k + 1));
  $$(".slide .frag[data-at]", S).forEach(f => f.classList.toggle("on", frag >= +f.dataset.at));
  $$(".slide [data-cur]", S).forEach(f => f.classList.toggle("cur", has(f.dataset.cur.split(",").map(Number), frag)));
  $$(".slide [data-lit]", S).forEach(f => f.classList.toggle("lit", frag >= +f.dataset.lit));
  $$(".slide [data-shown-at]", S).forEach(f => f.classList.toggle("shown", frag >= L.ws + +f.dataset.shownAt));
  widgets().forEach(e => { try { e.__api.setStep(Math.min(frag, e.__api.steps || 0)); } catch(err){ console.error(err); } });
  const ol = $(".slide ol.mcq", S), m = SL[st.slide] && ol && st.mcq[SL[st.slide].id]; if (ol && ol.classList.contains("shown") && !(m && m.shown)) voted(ol);
}
/* what was chosen on a voting slide, and whether the answer has been seen */
function voted(ol){ const at = c => { const i = $$("li", ol).findIndex(x => x.classList.contains(c)); return i < 0 ? null : i; }, k = SL[st.slide].id; st.mcq[k] = { pick: at("sel"), best: at("ok"), shown: ol.classList.contains("shown") || (st.mcq[k] || {}).shown || false }; save(); if (st.mcq[k].shown && study()) renderNotes(); }
function next(){ if (blocked()) return; clearOwed(); if (frag < layout().total){ frag++; return applyFrags(); } if ((bound() && st.gstep < PATH.length - 1) || (st.gstep < 0 && st.slide === 0 && PATH.length)) return nextStep(); toSlide(st.slide + 1); }
function prev(){ if (frag > 0){ frag--; return applyFrags(); } if (bound()) return prevStep(); toSlide(st.slide - 1, true); }
function toSlide(n, end){
  n = clamp(n, 0, SL.length - 1); if (n === st.slide) return;
  if (masked(n)){ guardTo = n; return modal("guardBox", `<h3>That slide gives away part of the answer</h3><p>The path has not reached it yet. If you show it, the other slides are unmasked too.</p>`, { size: "mid", buttons: [{ label: "Show it", act: "guard-go" }, { label: "Stay here", act: "close", primary: true }] }); }
  st.slide = n; save(); vt(() => renderTeach({ end }));
}
/* a click on a choice marks it; a second click on it, or the arrow key, shows the answer */
function mcqClick(li){
  const ol = li.closest("ol.mcq"); if (!ol || ol.classList.contains("shown")) return; const was = li.classList.contains("sel");
  $$("li", ol).forEach(x => x.classList.toggle("sel", x === li)); clearOwed(); voted(ol); if (!was) return;
  if (ol.dataset.shownAt){ frag = Math.max(frag, layout().ws + +ol.dataset.shownAt); applyFrags(); } else { ol.classList.add("shown"); voted(ol); }
}
function fit(){ const w = q("#stagewrap"); if (!w || st.mode !== "teach" || !w.clientWidth || !w.clientHeight) return; q("#stage").style.transform = `translate(-50%,-50%) scale(${Math.min((w.clientWidth - 16) / 1600, (w.clientHeight - 16) / 900)})`; }
function overview(show){
  const ov = q("#overview"); ov.hidden = !show; if (!show) return;
  ov.innerHTML = SL.map((s, i) => { const k = stepOf(s.id), m = masked(i); return `<button type="button" data-slide="${i}" ${i === st.slide ? 'aria-current="true"' : ""} class="${m ? "masked" : ""}"><small>${s.backup ? "Backup" : i + 1}${k >= 0 ? `, step ${k + 1}` : ""}</small>${m ? "Not shown yet" : esc(X(s.title))}</button>`; }).join(""); const c = $("[aria-current]", ov); if (c) c.focus();
}

/* ---------- top bar, menu */
function renderTop(){
  root.classList.toggle("presenting", !!prefs.presenter); root.classList.toggle("studying", study()); qa(".seg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === st.mode)));
  qa("[data-study]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.study === (study() ? "1" : "0")))); q("#bTimer").hidden = q("#bPresenter").hidden = study();
  q("#bPresenter").setAttribute("aria-pressed", String(!!prefs.presenter)); q("#bPanel").hidden = st.mode !== "case"; q("#caseView").hidden = st.mode !== "case"; q("#teachView").hidden = st.mode !== "teach"; renderTimer();
}
function setMode(m){ if (m === st.mode || (m === "teach" && !SL.length)) return; st.mode = m; save(); vt(() => { renderTop(); if (m === "case") renderCase(); else renderTeach(); }); }
function menu(show){
  const m = q("#menu"); m.hidden = !show; q("#bMenu").setAttribute("aria-expanded", String(show)); if (!show) return;
  const th = prefs.theme || "auto", b = (act, l, on1) => `<button type="button" class="tbtn" data-act="${act}" ${on1 == null ? "" : `aria-pressed="${on1}"`}>${l}</button>`;
  m.innerHTML = `<div><span>Text size</span>${b("font-dn", "Smaller")}${b("font-up", "Larger")}</div><div><span>Colors</span>${b("th-light", "Light", th === "light")}${b("th-dark", "Dark", th === "dark")}${b("th-auto", "System", th === "auto")}</div>
    <div><span>Window</span>${b("full", "Full screen")}</div><div><span>Case</span>${b("reset", "Start over")}</div>`;
}
const setScale = d => { setPref("scale", clamp(+(prefs.scale + d).toFixed(2), 0.8, 1.6)); };
function setStudy(on1){ if (on1 === study()) return; setPref("study", on1); if (on1){ if (prefs.presenter) setPref("presenter", false); if (st.timer.start) toggleTimer(); st.rp = "guide"; st.rpOpen = st.guide = true; } save(); redraw(); }
function setPresenter(on1){ setPref("presenter", on1); if (on1) setPref("study", false); if (on1){ st.rp = "guide"; if (st.mode === "case") st.rpOpen = true; } save(); redraw(); }
function redraw(){ renderTop(); if (st.mode === "case") renderCase(); else { const f = frag; renderTeach(); frag = Math.min(f, layout().total); applyFrags(); } }
function fullScreen(){ const no = () => toast("Full screen is blocked in this frame. Use the browser’s own full-screen mode."); try { const p = DOC.fullscreenElement ? DOC.exitFullscreen() : DOC.documentElement.requestFullscreen(); if (p && p.catch) p.catch(no); } catch(e){ no(); } }
function resetCase(){ const u = st.unlocked; closeViewer(); st = fresh(); st.unlocked = u; NOTE = ""; ENG.shown = null; if (study()) st.rp = "guide"; nudged = null; ENG.next = -1; ENG.open = null; save(); ensureTick(); renderTop(); if (st.mode === "teach") renderTeach(); else renderCase(); }
const HELP = [["→  ←  Page down  Page up", "Next and previous step, through slides and chart (clickers work)"], ["T, C", "Slides, chart"], ["B", "On a slide: back to the current step of the path"], ["1 to 9", "On a voting slide or in the quiz: choose an answer; the same number again shows the result"], ["O, N, G", "On a slide: overview, notes or guide, glossary"], ["P", "Speaker notes, guide and source key"], ["D, E", "Chart: show or hide the side panel, hide the reasoning engine"], ["V", "Chart: open the images of the last study"], ["F, +, −", "Full screen, text size"], ["Esc", "Close an image, a window or the viewer"]];
const ACT = {
  home: () => go(""), timer: toggleTimer, panel: () => { st.rpOpen = !st.rpOpen; save(); renderCase(); }, presenter: () => setPresenter(!prefs.presenter), study: () => setStudy(!study()), "study-start": () => { setStudy(true); nextStep(); }, gloss: openGlossary,
  menu: () => menu(q("#menu").hidden), help: () => modal("helpBox", `<h3>Keyboard shortcuts</h3><dl class="keys">${HELP.map(h => `<div><dt>${h[0]}</dt><dd>${h[1]}</dd></div>`).join("")}</dl><p class="muted small">Click a superscript number to see its reference. On a voting slide, click a choice to mark it and click it again to show the answer.</p>`),
  "font-up": () => setScale(0.1), "font-dn": () => setScale(-0.1), "th-light": () => { setPref("theme", "light"); menu(true); }, "th-dark": () => { setPref("theme", "dark"); menu(true); }, "th-auto": () => { setPref("theme", null); menu(true); }, full: fullScreen,
  reset: () => { menu(false); modal("resetBox", `<h3>Start this case over?</h3><p>This clears the orders, answers, findings, the evidence list, your own list and the decision, on this device.</p>`, { size: "mid", buttons: [{ label: "Cancel", act: "close" }, { label: "Start over", act: "reset-go", primary: true }] }); }, "reset-go": () => { closeModal("resetBox"); resetCase(); },
  prev, next, overview: () => overview(q("#overview").hidden), resume: () => { overview(false); vt(() => runStep(Math.max(0, st.gstep))); }, "guard-go": () => { st.revealOK = true; closeModal("guardBox"); toSlide(guardTo); },
  notes: () => { if (study()) st.guide = !notesOn(); else st.notesOpen = !st.notesOpen; save(); renderNotes(); fit(); },
  "g-next": nextStep, "g-prev": prevStep, "g-list": stepList, "g-window": openPW, "next-phase": () => { if (st.phase >= N) return; setPhase(st.phase + 1); const o = phase(st.phase).open || {}; if (o.tab && tabOK(o.tab)) st.tab = o.tab; save(); renderCase(); },
  "eng-hide": () => { st.engHide = !st.engHide; save(); renderEngine(); }, "eng-model": engineModel, "eng-course": bigCourse, "eng-next": () => { ENG.next = st.evlog.length; const el = q("#engNext"); if (el) el.innerHTML = nextHTML(); }, "ans-edit": () => { const s = PATH[st.gstep]; DRAFT[s.id] = st.ans[s.id]; delete st.ans[s.id]; save(); redrawGuide(); const t = q("#ans"); if (t) t.focus(); },
  sign: signPend, "al-go": b => { alertAct(b.dataset.id, "go"); const p = st.pend.find(x => x.id === b.dataset.id); if (p) p.ok = ORD[p.id].alert.level; closeModal("alertBox"); signPend(); }, "al-drop": b => { alertAct(b.dataset.id, "drop"); closeModal("alertBox"); pendDrop(b.dataset.id); signPend(); },
  "now-later": () => { const m = CORE.nextMoment(C, st); if (!m) return; st.moment = st.moment || {}; st.moment[st.phase] = m.k; if (m.when){ st.hour = st.hour || {}; st.hour[st.phase] = m.when; } finalizeDue(true); save(); renderCase(); toast(m.when ? "It is now " + m.when + "." : "Some time has passed."); },
  "hx-all": () => { reveal("hx", C.history.filter(due).concat(...nowBlocks("hx").map(b => b.hx)).map(h => h.id)); save(); renderSection(); renderTabs(); }, "hx-none": () => { st.hx = []; save(); renderSection(); renderTabs(); }, "ex-all": () => { reveal("ex", C.EXALL.filter(due).concat(...nowBlocks("ex").map(b => b.ex)).map(e => e.id)); save(); renderSection(); renderTabs(); }, "ex-none": () => { st.ex = []; save(); renderSection(); renderTabs(); },
  "interp-all": () => { st.interp = finals().map(o => o.id); save(); renderSection(); }, "interp-none": () => { st.interp = []; save(); renderSection(); }, "ddx-clear": () => { st.ddx = []; save(); renderDdx(); },
  face: () => { if (C.patient.portrait){ lb = { keys: ["__face"], i: 0, chart: true }; q("#lightbox").hidden = false; q("#lbImg").src = C.url(C.patient.portrait); q("#lbImg").alt = "Portrait of the patient, illustration"; q("#lbCap").innerHTML = `${esc(C.patient.name)}<small>${esc(C.patient.portraitCredit || "Illustration. The patient is fictional.")}</small>`; lbSize(false); q("#lbN").textContent = ""; qa('[data-act="lb-prev"],[data-act="lb-next"]').forEach(b => { b.hidden = true; }); } },
  "lb-close": () => { q("#lightbox").hidden = true; }, "lb-prev": () => lbStep(-1), "lb-next": () => lbStep(1), "lb-size": () => lbSize(!q("#lightbox").classList.contains("big"))
};
ACT.close = b => closeModal(b && b.dataset.win);
function alertAct(id, act){ const a = st.alerts.find(x => x.id === id); if (a) a.act = act; }

/* ---------- events: one listener per type, removed together when the case closes */
on(DOC, "click", e => { const s = e.target.closest && e.target.closest("sup.ref"); if (s && root.contains(s)){ e.preventDefault(); e.stopPropagation(); return refPopover(s); } if (pop && !e.target.closest(".refpop")) closePop(); if (!q("#menu").hidden && !e.target.closest("#menu,#bMenu")) menu(false); }, { capture: true });
const CLICK = [
  ["[data-act]", (b, e) => { const f = ACT[b.dataset.act]; if (f) f(b, e); }], ["[data-mode]", b => setMode(b.dataset.mode)], ["[data-study]", b => setStudy(b.dataset.study === "1")], ["[data-goitem]", b => goItem(b.dataset.goitem)],
  ["[data-evopen]", b => { ENG.open = ENG.open === b.dataset.evopen ? null : b.dataset.evopen; const f = b.dataset.evopen, y = b.closest(".rpbody"), t = y && y.scrollTop; renderEngine(); if (y) y.scrollTop = t; const n = q(`[data-evopen="${W.CSS.escape(f)}"]`); if (n) n.focus({ preventScroll: true }); }],
  ["[data-phase]", b => { setPhase(+b.dataset.phase); renderCase(); }], ["[data-setphase]", b => { setPhase(Math.max(st.phase, +b.dataset.setphase)); renderCase(); }],
  ["[data-tab]", b => goTab(b.dataset.tab)], ["[data-rp]", b => { st.rp = b.dataset.rp; st.rpOpen = true; save(); renderRP(); }], ["[data-gostep]", b => { closeModal("stepBox"); overview(false); vt(() => runStep(+b.dataset.gostep)); }],
  ["[data-lb]", b => { const keys = [...new Set(qa("#chartmain [data-lb]").map(x => x.dataset.lb))]; openLB(keys, keys.indexOf(b.dataset.lb), true); }], ["[data-clip]", b => openClip(b.dataset.clip)],
  ["[data-exanim]", b => { const it = EXM[b.dataset.exanim]; modal("animBox", `<h3>${esc(it.anim.title || it.m)}</h3>${animHTML(it.anim, "in-window")}<p class="muted small">Animation drawn from the documented exam, not a recording. ${cap1(C.pro.pos)} right is on the left of the picture.</p>`, { size: "wide" }); }],
  ["[data-viewer]", b => openViewer(b.dataset.viewer)], ["[data-report]", b => openReport(b.dataset.report)],
  ["[data-near]", b => { const [k, id] = b.dataset.near.split(":"); FREE = ""; showAsked(k, [id]); }],
  ["[data-hx]", b => { const id = b.dataset.hx; if (has(st.hx, id)) tog(st.hx, id); else reveal("hx", [id]); save(); swap(b, qaHTML(HX[id])); const n = q("#i-" + W.CSS.escape(id)); if (n) n.focus({ preventScroll: true }); renderTabs(); }],
  ["[data-exnow]", b => { const [n, j] = b.dataset.exnow.split(":"); reveal("ex", C.NOW[n][j].ex.map(x => x.id)); save(); renderSection(); renderTabs(); }],
  ["[data-stop]", b => { stopDrug(b.dataset.stop); if (st.tab === "orders") refreshOrders(); else renderSection(); }], ["[data-repeat]", b => repeatOrder(b.dataset.repeat)],
  ["[data-exgroup]", b => { reveal("ex", arr(C.exam[+b.dataset.exgroup].items).filter(due).map(x => x.id)); save(); renderSection(); renderTabs(); }],
  ["[data-ex]", (b, e) => { const id = b.dataset.ex, open = has(st.ex, id); if (open && !e.target.closest(".m")) return; if (open) tog(st.ex, id); else reveal("ex", [id]); save(); swap(b, exRow(EXM[id])); const n = q("#i-" + W.CSS.escape(id) + " .m"); if (n) n.focus({ preventScroll: true }); renderTabs(); }],
  ["[data-pend]", b => pendAdd(b.dataset.pend)], ["[data-unpend]", b => pendDrop(b.dataset.unpend)], ["[data-set]", b => { const s = C.sets.find(x => x.id === b.dataset.set); let n = 0; s.items.forEach(id => { if (pendAdd(id, true)) n++; }); NOTE = n ? `${n} order${n > 1 ? "s" : ""} from “${esc(s.name)}” pended. Review, then sign.` : "Everything in this set is already ordered or pended."; refreshStatus(s.items); renderPend(); renderTabs(); }],
  ["[data-ocat]", b => { st.ocat = b.dataset.ocat; st.oq = ""; save(); q("#oq").value = ""; refreshOrders(); }], ["[data-misc]", b => placeMisc(b.dataset.misc)], ["[data-resnow]", b => releaseNow(b.dataset.resnow)], ["[data-view]", b => viewResult(b.dataset.view)], ["[data-jump]", b => toCard(b.dataset.jump)],
  ["[data-rsel]", b => { st.rsel = b.dataset.rsel; st.tab = "results"; save(); renderTabs(); renderSection(); }], ["[data-interp]", b => { const id = b.dataset.interp; tog(st.interp, id); save(); b.setAttribute("aria-expanded", String(has(st.interp, id))); b.nextElementSibling.hidden = !has(st.interp, id); }],
  ["[data-dispo]", b => { if (b.dataset.dispo !== "__reveal" && !st.dispo1) st.dispo1 = b.dataset.dispo; st.dispo = b.dataset.dispo === "__reveal" ? C.dispo.actual : b.dataset.dispo; { const o1 = arr(C.dispo.options).find(x => x.id === st.dispo); if (o1 && o1.ord && !CORE.onPath(st)) signOrders(o1.ord.filter(id => ORD[id]), { now: true }); } if (st.phase < dispoPhase) setPhase(dispoPhase); save(); renderCase(); }], ["[data-unveil]", b => { st.unveil = arr(st.unveil).concat(b.dataset.unveil); save(); renderCase(); }], ["[data-note]", b => { st.noteSel = b.dataset.note; save(); goTab("notes"); }],
  ["[data-dstat]", b => { const [i, k] = b.dataset.dstat.split(","); st.ddx[+i].s = k; save(); renderDdx(); }], ["[data-ddel]", b => { st.ddx.splice(+b.dataset.ddel, 1); save(); renderDdx(); }], ["[data-dmove]", b => { const [i, d] = b.dataset.dmove.split(",").map(Number), j = i + d; if (j >= 0 && j < st.ddx.length){ const x = st.ddx[i]; st.ddx[i] = st.ddx[j]; st.ddx[j] = x; save(); renderDdx(); } }],
  ["[data-slide]", b => { overview(false); toSlide(+b.dataset.slide); }], [".slide ol.mcq li", b => mcqClick(b)], [".slide img[data-img]", b => { const keys = $$(".slide img[data-img]", q("#stage")).map(x => x.dataset.img); openLB(keys, keys.indexOf(b.dataset.img)); }]
];
on(root, "click", e => {
  if (e.target.classList.contains("modal")) return closeModal(e.target.id); if (e.target.id === "lightbox" || e.target.id === "lbPic") return ACT["lb-close"](); if (e.target.id === "lbImg") return ACT["lb-size"]();
  let best = null, fn = null; for (const [sel, f] of CLICK){ const b = e.target.closest(sel); if (b && root.contains(b) && (!best || (best !== b && best.contains(b)))){ best = b; fn = f; } }
  if (fn) fn(best, e);
});
/* self-study: the quiz shows its answer only after a choice */
on(root, "click", e => { const b = study() && e.target.closest && e.target.closest('.wm-quiz:not(.shown) [data-q="1"]'); if (b && $("ol", b.closest(".wm-quiz")) && !$("li.sel", b.closest(".wm-quiz"))){ e.preventDefault(); e.stopPropagation(); blocked(); } }, { capture: true });
on(root, "change", e => { const t = e.target, d = t.dataset; if (d.evoff){ tog(st.evoff, d.evoff); save(); if (engineOn()) renderEngine(); renderPW(); } else if (d.ppri || d.preason){ const p = st.pend.find(x => x.id === (d.ppri || d.preason)); if (p){ p[d.ppri ? "pri" : "reason"] = t.value; save(); } } });
on(root, "toggle", e => { if (e.target.classList && e.target.classList.contains("trail")){ st.trailOpen = e.target.open; save(); } }, { capture: true });
on(root, "error", e => { const t = e.target; if (!t) return; if (t.tagName === "VIDEO") videoFail(t); if (t.tagName === "IMG" && t.closest(".avatar")) t.closest(".avatar").replaceWith(Object.assign(DOC.createElement("div"), { className: "avatar none", textContent: initials() })); }, { capture: true });
on(root, "submit", e => { e.preventDefault(); const a = e.target.classList.contains("ansf") && $("textarea", e.target); if (a) return answer(a.dataset.step, a.value); if (e.target.dataset.free) return askFree(e.target.dataset.free, $("input", e.target).value); if (e.target.id === "ddxForm") ddxAdd(q("#ddxIn").value); if (e.target.id === "oeForm"){ st.oq = q("#oq").value; st.ocat = ""; save(); refreshOrders(); } });
let typing = null;
on(root, "input", e => { const t = e.target; if (t.id === "ans"){ DRAFT[t.dataset.step] = t.value; $("button", t.form).disabled = !t.value.trim(); } if (t.id === "oq"){ clearTimeout(typing); typing = later(() => { st.oq = t.value; st.ocat = ""; save(); refreshOrders(); }, 140); } if (t.id === "gdq") q("#gdqa").innerHTML = faqFind(t.value); if (t.classList.contains("presenter")) setPref("name", t.textContent.trim()); });
on(DOC, "keydown", e => {
  const k = e.key, t = e.target, low = k.length === 1 ? k.toLowerCase() : k;
  if (viewerOpen()){ if (k === "PageDown" || k === "PageUp"){ e.preventDefault(); closeViewer(); return k === "PageDown" ? nextStep() : prevStep(); } if (W.ConsultViewer.key && W.ConsultViewer.key(e)) e.preventDefault(); return; }
  if (k === "Escape"){ if (pop) return closePop(); if (!q("#menu").hidden){ menu(false); return q("#bMenu").focus(); } if (!q("#lightbox").hidden) return ACT["lb-close"](); if (closeModal()) return; return overview(false); }
  if (t && t.id === "ans" && k === "Enter" && !e.shiftKey){ e.preventDefault(); return answer(t.dataset.step, t.value); }
  if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return; if (e.metaKey || e.ctrlKey || e.altKey) return;
  const cv = t && t.closest && t.closest(".course"); if (cv && cv.__move && (k === "ArrowRight" || k === "ArrowLeft")){ e.preventDefault(); return cv.__move(k === "ArrowRight" ? 1 : -1); }
  if (!q("#lightbox").hidden){ if (k === "PageDown" || k === "PageUp"){ e.preventDefault(); ACT["lb-close"](); return k === "PageDown" ? inst.next() : inst.prev(); } if (k === "ArrowRight") lbStep(1); if (k === "ArrowLeft") lbStep(-1); return; }
  const fwd = k === "ArrowRight" || k === "PageDown", back = k === "ArrowLeft" || k === "PageUp", m = qa(".modal").pop();
  if (m){                                                                       /* a figure in a window answers to the arrows; Tab stays inside */
    const w = $$("[data-anim]", m).find(x => x.__api && x.__api.steps); if (w && (fwd || back)){ e.preventDefault(); m.__n = clamp((m.__n || 0) + (fwd ? 1 : -1), 0, w.__api.steps); w.__api.setStep(m.__n); }
    if (k === "Tab"){ const f = $$("button,[href],input,select,summary,video", m).filter(x => !x.disabled && x.offsetParent), a = DOC.activeElement; if (f.length && (e.shiftKey ? a === f[0] : a === f[f.length - 1])){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } return;
  }
  const act = { c: () => setMode("case"), t: () => setMode("teach"), p: () => setPresenter(!prefs.presenter), f: fullScreen, "+": () => setScale(0.1), "=": () => setScale(0.1), "-": () => setScale(-0.1) }[low]; if (act) return act();
  if (st.mode === "case"){
    if (fwd){ e.preventDefault(); return nextStep(); } if (back){ e.preventDefault(); return prevStep(); }
    if (low === "d") return ACT.panel(); if (low === "e" && B){ st.engHide = !st.engHide; save(); if (st.rp === "engine") renderEngine(); return; } if (low === "g" && PATH.length){ if (!showGuide()) setPref("presenter", true); st.rp = "guide"; st.rpOpen = true; save(); renderTop(); return renderCase(); }
    if (low === "v"){ const o = finals(x => (x.result || {}).viewer)[0]; return o ? openViewer(o.id) : toast("No study with images has come back yet."); } return;
  }
  if (/^[1-9]$/.test(k)){ const li = $$(".slide ol.mcq:not(.shown) li, .slide .wm-quiz:not(.shown) ol li", q("#stage"))[k - 1]; if (li) li.click(); return; }
  if (fwd || (k === " " && !/^(BUTTON|SUMMARY|VIDEO|A)$/.test(t.tagName))){ e.preventDefault(); return next(); } if (back){ e.preventDefault(); return prev(); }
  if (k === "Enter" && t.closest && t.closest("ol.mcq li")) return mcqClick(t.closest("li"));
  if (k === "Home") toSlide(0); else if (k === "End") toSlide(SL.length - 1); else if (low === "o") ACT.overview(); else if (low === "g" && C.glossary.length) openGlossary(); else if (low === "n") ACT.notes(); else if (low === "b" && st.gstep >= 0) ACT.resume();
});
on(W, "resize", fit); on(DOC, "fullscreenchange", () => later(fit, 60)); on(W, "beforeunload", () => { try { if (PW && !PW.closed) PW.close(); } catch(e){} });

/* ---------- start */
Object.keys(st.orders).forEach(id => { if (!ORD[id]) delete st.orders[id]; }); st.pend = st.pend.filter(p => ORD[p.id]);
Object.keys(st.orders).forEach(id => { if (st.orders[id].s === "inproc" && !waits(id)) settle([id]); });
if (!SL.length) st.mode = "case"; if (!tabOK(st.tab)) st.tab = "summary"; if (study() && PATH.length){ st.rp = "guide"; st.rpOpen = true; } st.gstep = Math.min(st.gstep, PATH.length - 1);
renderTop(); ensureTick(); if (st.mode === "case") renderCase(); else renderTeach();
W.CONSULT = CTX;
const inst = {
  id: C.id, pack: C, sub: "", state: () => st, step: () => ({ step: st.gstep, frag, total: st.mode === "teach" ? layout().total : 0, mode: st.mode, slide: SL[st.slide] && SL[st.slide].id, tab: st.tab, phase: st.phase, read: st.rep.length }),
  jump(sub){ inst.sub = sub; while (closeModal()); overview(false); q("#lightbox").hidden = true; if (sub === "chart") return setMode("case"); if (sub === "slides") return setMode("teach"); if (sub === "path") return goPath(); if (sub === "steps") return PATH.length ? stepList() : undefined; const i = PATH.findIndex(s => s.id === sub); if (i >= 0) return runStep(i); const k = slideAt(sub); if (k >= 0){ st.revealOK = st.revealOK || !!SL[k].spoil; st.slide = k; st.mode = "teach"; save(); renderTop(); renderTeach(); } },
  next: () => st.mode === "teach" ? next() : nextStep(), prev: () => st.mode === "teach" ? prev() : prevStep(), runStep, setPhase: n => { setPhase(n); if (st.mode === "case") renderCase(); }, order: (ids, now) => signOrders(ids, { now }), posterior: () => B ? engineState() : null,
  destroy(){
    if (st.timer.start) toggleTimer(); save(); closeViewer(); closePop(); cancelAnimationFrame(ENG.anim); if (tick) clearInterval(tick); tick = null;
    ac.abort(); timers.forEach(clearTimeout); timers.clear(); unmount(root); if (W.ConsultViewer && W.ConsultViewer.release) try { W.ConsultViewer.release(C.id); } catch(e){ console.warn(e); } try { if (PW && !PW.closed) PW.close(); } catch(e){} PW = null; BLOBS.forEach(u => URL.revokeObjectURL(u)); root.remove(); if (W.CONSULT === CTX) W.CONSULT = null;
  }
};
return inst;
}
})();
