/* home.js : the consult list, the front door of the library. A dense table like the list on the ward, the page as it came in beside it,
   and a view for teachers behind one confirmation (only there does the page name a diagnosis).
   window.ConsultHome.mount(el, api) is called by app.js; api is described in docs/ENGINE.md. Data: cases/manifest.js (tools/manifest.mjs).
   Styles: home.css, loaded from here. Class prefix cl-. */
(function(){
"use strict";
const W = window, DOC = document, NARROW = "(max-width: 1020px)";
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const BOX = ["History", "Exam", "Localize", "Workup", "Plan"], WORD = ["not begun", "begun", "done"];
const LINK = window.CONSULT_LINKS || {};                                       /* each case at an address of its own (scans.js can set it) */
const URG = { STAT: 0, Urgent: 1, Routine: 2 }, STATE = { new: "New", open: "In progress", done: "Done" };
const css = (DOC.currentScript && DOC.currentScript.src || "engine/home.js").replace(/home\.js(\?.*)?$/, "home.css");
let sheet = DOC.querySelector('link[href$="home.css"]'); if (!sheet){ sheet = DOC.createElement("link"); sheet.rel = "stylesheet"; sheet.href = css; DOC.head.appendChild(sheet); }

/* what the reader chose; kept while the page is open, so that the list is as it was when they come back from a chart */
const S = { sel: null, sort: "urgency", dir: 1, loc: "", state: "", q: "" };

/* ---- the five boxes: printed squares, filled in with a pen. 0 open, 1 half, 2 full. The hand is the same every time for the same patient */
function pen(seed){ let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; return () => { h = (h * 1103515245 + 12345) >>> 0; return ((h >>> 8) % 1000) / 1000 - 0.5; }; }
function boxes(id, v){
  const P = 24, A = 14, f1 = n => n.toFixed(1), out = v.map((x, i) => {
    const r = pen(id + i), X = 2 + i * P, Y = 2, at = (u, w) => f1(X + u * A + r() * 1.1) + " " + f1(Y + w * A + r() * 1.1);
    const edge = x === 2 ? [[-0.02, 0.03], [0.34, -0.03], [0.7, 0.04], [1.03, -0.02], [0.98, 0.4], [1.04, 0.72], [0.98, 1.03], [0.6, 0.97], [0.3, 1.04], [-0.03, 0.98], [0.03, 0.6], [-0.03, 0.3]] : x === 1 ? [[-0.06, -0.06], [0.3, 0.33], [0.62, 0.6], [1.06, 1.06], [0.66, 0.98], [0.32, 1.04], [-0.02, 0.98], [0.04, 0.62], [-0.02, 0.3]] : null;
    return `<rect x="${X}" y="${Y}" width="${A}" height="${A}"/>` + (edge ? `<path class="pen" d="M${edge.map(e => at(e[0], e[1])).join("L")}Z"/>` : "");
  });
  return `<svg class="cl-boxes" viewBox="0 0 ${P * 5 - 6} 18" role="img" aria-label="${BOX.map((b, i) => b + " " + WORD[v[i]]).join(", ")}">${out.join("")}</svg>`;
}

const sexWord = s => /^m/i.test(s || "") ? "man" : /^f/i.test(s || "") ? "woman" : "person", years = a => String(a || "").replace(/\D+$/, "");
const face = (c, cls) => c.portrait ? `<img class="${cls}" src="cases/${esc(c.id)}/${esc(c.thumb || c.portrait)}" alt="" decoding="async" data-initials="${esc(initials(c))}">` : `<span class="${cls} none" aria-hidden="true">${esc(initials(c))}</span>`;
const initials = c => String(c.initials || c.name || "").replace(/[^A-Z]/g, "").replace(/^(.).*(.)$/, "$1$2");
const lower1 = s => /^[A-Z][a-z]/.test(s || "") ? s.charAt(0).toLowerCase() + s.slice(1) : s || "";

function mount(el, api){
  const all = api.consults, on = (t, ev, fn) => t.addEventListener(ev, fn, { signal: api.signal }), $ = s => el.querySelector(s), P = {};
  const enter = (id, how) => { if (!LINK[id]) return api.open(id, how); if (S.sel !== id) select(id); const a = $(".cl-act a.btn"); if (a) a.click(); };
  const load = () => all.forEach(c => { const p = P[c.id] = api.progress(c.id); p.key = p.done ? "done" : p.started ? "open" : "new"; p.boxes = (p.boxes || [0, 0, 0, 0, 0]).map(Number); }); load();
  const narrow = () => W.matchMedia(NARROW).matches, stat = all.filter(c => c.urgency === "STAT").length, num = l => all.filter(c => c.setting === l).length, locs = [...new Set(all.map(c => c.setting).filter(Boolean))].sort((a, b) => num(b) - num(a) || (a < b ? -1 : 1));
  if (!all.some(c => c.id === S.sel)) S.sel = null;

  /* ---- order and filter */
  const time = c => c.paged || "99:99", urg = c => URG[c.urgency] != null ? URG[c.urgency] : 3, cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0, sum = c => P[c.id].boxes.reduce((x, y) => x + y, 0);
  const KEY = { urgency: (a, b) => urg(a) - urg(b), paged: (a, b) => cmp(time(a), time(b)), bed: (a, b) => cmp(a.setting, b.setting) || cmp(a.bed, b.bed), name: (a, b) => cmp((a.name || "").split(" ").pop(), (b.name || "").split(" ").pop()), from: (a, b) => cmp(a.from, b.from), progress: (a, b) => ["open", "new", "done"].indexOf(P[a.id].key) - ["open", "new", "done"].indexOf(P[b.id].key) || sum(b) - sum(a) };
  const text = c => [c.name, c.age, c.bed, c.setting, c.from, c.urgency, c.ask, c.page, c.cc, c.job, c.title].join(" ").toLowerCase();
  const rows = () => { const t = S.q.toLowerCase().split(/\s+/).filter(Boolean); return all.filter(c => (!S.loc || c.setting === S.loc) && (!S.state || P[c.id].key === S.state) && t.every(w => text(c).includes(w))).sort((a, b) => S.dir * KEY[S.sort](a, b) || urg(a) - urg(b) || cmp(time(a), time(b))); };

  /* ---- the shell */
  const dark = () => api.isDark() ? "Light" : "Dark", n = (k, v) => all.filter(c => k === "loc" ? !v || c.setting === v : !v || P[c.id].key === v).length;
  const filter = (k, label, list) => `<div class="cl-f" role="group" aria-label="${label}"><span aria-hidden="true">${label}</span>${[["", "All"]].concat(list).map(([v, l]) => `<button type="button" data-f="${k}" data-v="${esc(v)}">${esc(l)} <small></small></button>`).join("")}</div>`;
  const TH = [["urgency", "Urgency"], ["paged", "Paged"], ["bed", "Bed"], ["name", "Patient"], ["", "Consult question"], ["from", "From"]];
  el.innerHTML = `<div class="cl${window.CONSULT_LINKS ? " linked" : ""}">
  <header class="cl-head"><div><h1>Neurology consult service</h1><p class="cl-count"><b>${all.length} consult${all.length === 1 ? "" : "s"}, ${stat} STAT</b></p></div>
    <p class="cl-note">Fictional patients, for education. Not for patient care.</p>
    <div class="cl-tools"><div class="mode2" role="group" aria-label="Mode"><button type="button" data-study="0" title="For a room: you lead, the slides ask">Present</button><button type="button" data-study="1" title="For one learner: the guide explains, you answer, then you compare">Self-study</button></div><button type="button" class="tbtn" data-act="teach">For teachers</button><button type="button" class="tbtn" data-act="dark">${dark()}</button></div></header>
  <main class="cl-view" id="cl-view"></main><div id="cl-ask"></div></div>`;
  const view = $("#cl-view");

  /* ---- the list */
  const row = c => `<tr role="row" data-id="${esc(c.id)}" class="${P[c.id].key}" tabindex="-1" aria-selected="false">
    <td class="u"><span class="u${urg(c)}">${esc(c.urgency || "")}</span></td><td class="t">${esc(c.paged || "")}</td><td class="b">${esc(c.bed || "")}</td>
    <td class="p"><div>${face(c, "cl-thumb")}<span><b>${esc(c.name || "")}</b><small>${esc([years(c.age), c.sex].filter(Boolean).join(" "))}</small></span></div></td>
    <td class="q">${esc(c.ask || c.cc || c.title || c.id)}</td><td class="f">${esc(c.from || "")}</td><td class="x">${boxes(c.id, P[c.id].boxes)}</td></tr>`;
  function showList(){
    view.className = "cl-view"; el.querySelector('[data-act="teach"]').setAttribute("aria-pressed", "false");
    view.innerHTML = `${api.message ? `<p class="cl-msg" role="status">${esc(api.message)}</p>` : ""}
    <div class="cl-bar"><input id="cl-q" type="search" placeholder="Search" aria-label="Search the list" value="${esc(S.q)}">${filter("loc", "Location", locs.map(l => [l, l]))}${window.CONSULT_LINKS ? "" : filter("state", "State", Object.entries(STATE))}<label class="cl-sort">Sort by <select id="cl-s">${[["urgency", "urgency"], ["paged", "time paged"], ["bed", "location"], ["name", "name"], ["from", "team"], ["progress", "state"]].map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label></div>
    <div class="cl-main"><div class="cl-list" id="cl-list"><table role="grid" aria-label="Consults"><thead><tr role="row">${TH.map(([k, l]) => `<th scope="col" class="h-${k || "q"}" data-k="${k}">${k ? `<button type="button" data-sort="${k}">${l}</button>` : l}</th>`).join("")}<th scope="col" class="h-x" data-k="progress"><button type="button" data-sort="progress" aria-label="Progress: ${BOX.join(", ").toLowerCase()}">${BOX.map(b => `<span>${b}</span>`).join("")}</button></th></tr></thead><tbody></tbody></table><p class="cl-none" hidden>${all.length ? `No consult matches. <button type="button" class="linkbtn" data-act="clear">Show all</button>` : "No cases in this copy yet (cases/manifest.js is empty or missing)."}</p></div>
    <aside class="cl-side" aria-label="The page as it came in"></aside></div>`;
    draw();
  }
  function draw(){
    const L = rows(), tb = $("tbody"); if (!L.some(c => c.id === S.sel)) S.sel = !L.length || narrow() ? null : L[0].id;
    tb.innerHTML = L.map(row).join(""); $(".cl-none").hidden = !!L.length; $("table").hidden = !L.length;
    el.querySelectorAll("[data-f]").forEach(b => { b.setAttribute("aria-pressed", String(S[b.dataset.f] === b.dataset.v)); b.querySelector("small").textContent = n(b.dataset.f, b.dataset.v); });
    el.querySelectorAll("th[data-k]").forEach(h => { const k = h.dataset.k; if (k) h.setAttribute("aria-sort", S.sort !== k ? "none" : S.dir > 0 ? "ascending" : "descending"); }); $("#cl-s").value = S.sort; select(S.sel);
  }
  /* ---- the page as it came in */
  const VIT = [["T", "Temp"], ["HR", "Heart rate"], ["BP", "Blood pressure"], ["RR", "Resp. rate"], ["SpO2", "SpO₂"], ["pain", "Pain"]];
  function page(c){
    const p = P[c.id], v = c.vitals || {}, vit = VIT.map(([k, l]) => [l, v[k]]).concat(v.more || []).filter(x => x[1]).slice(0, 9), left = p.steps && p.step;
    return `<article class="cl-page"><div class="cl-who">${face(c, "cl-face")}<div><h2>${esc(c.name || c.title)}</h2><p>${esc([years(c.age) ? years(c.age) + "-year-old " + sexWord(c.sex) : "", lower1(c.job)].filter(Boolean).join(", "))}</p><p class="cl-bed">${esc(c.bed || "")}</p></div></div>
    <section class="cl-pager"><p class="cl-from"><b>${esc(c.paged || "")}</b> ${esc(c.from || "")} <span class="u${urg(c)}">${esc(c.urgency || "")}</span></p><p class="cl-text">${esc(c.page || c.cc || "")}</p></section>
    ${vit.length ? `<section><h3>First vitals <small>${esc(v.t || "")}</small></h3><dl class="cl-vit">${vit.map(([l, x]) => `<div><dt>${esc(l)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl></section>` : ""}
    <div class="cl-foot"><div class="cl-act">${LINK[c.id] ? `<a class="btn" href="${esc(LINK[c.id])}" target="_blank" rel="noopener">Open this consult</a>` : `<button type="button" class="btn" data-open="${esc(c.id)}">Open chart</button>`}${c.steps && !LINK[c.id] ? `<button type="button" class="btn ghost" data-path="${esc(c.id)}">${left && !p.done ? "Continue the teaching path" : "Start the teaching path"}</button>` : ""}</div>
    <p class="cl-prog">${p.done ? "Done" : p.started ? `In progress${left ? `, step ${p.step} of ${p.steps}` : p.phases ? `, phase ${p.phase} of ${p.phases}` : ""}` : "New"}<span class="cl-key">↑ ↓ to choose, Enter to open</span><span class="cl-lab">${boxes(c.id, p.boxes)}<i aria-hidden="true">${BOX.map(b => `<span>${b}</span>`).join("")}</i></span></p></div></article>`;
  }
  function select(id, focus){
    S.sel = id; const c = all.find(x => x.id === id), side = $(".cl-side"); el.querySelectorAll(".cl-in").forEach(x => x.remove());
    el.querySelectorAll("tbody tr").forEach((r, i) => { const me = r.dataset.id === id; r.setAttribute("aria-selected", String(me)); r.tabIndex = me || (!id && !i) ? 0 : -1; });
    const r = id && el.querySelector(`tr[data-id="${W.CSS.escape(id)}"]`); side.innerHTML = c && !narrow() ? page(c) : "";
    if (c && r && narrow()){ const t = DOC.createElement("tr"); t.className = "cl-in"; t.innerHTML = `<td colspan="7">${page(c)}</td>`; r.after(t); }
    if (r && focus){ r.focus({ preventScroll: true }); const b = $("#cl-list"), h = $("thead").offsetHeight, y = r.offsetTop; if (!narrow()){ if (y - h < b.scrollTop) b.scrollTop = y - h; else if (y + r.offsetHeight > b.scrollTop + b.clientHeight) b.scrollTop = y + r.offsetHeight - b.clientHeight; } }
  }
  function move(d){ const L = [...el.querySelectorAll("tbody tr[data-id]")].map(r => r.dataset.id); if (!L.length) return; const i = L.indexOf(S.sel); select(L[Math.max(0, Math.min(L.length - 1, d === "first" ? 0 : d === "last" ? L.length - 1 : i < 0 ? 0 : i + d))], true); }

  /* ---- a question before something is shown or cleared */
  function ask(title, body, yes, no, fn){
    const back = DOC.activeElement; $("#cl-ask").innerHTML = `<div class="modal"><div class="box mid" role="dialog" aria-modal="true" aria-labelledby="cl-at"><h3 id="cl-at">${title}</h3><p>${body}</p><div class="row"><button type="button" class="btn ghost" data-yes>${yes}</button><button type="button" class="btn" data-no>${no}</button></div></div></div>`;
    const m = $("#cl-ask .modal"), close = go => { $("#cl-ask").innerHTML = ""; if (back && back.isConnected) back.focus({ preventScroll: true }); if (go) fn(); }; m.querySelector("[data-no]").focus();
    m.addEventListener("click", e => { e.stopPropagation(); if (e.target.closest("[data-yes]")) close(true); else if (e.target.closest("[data-no]") || e.target === m) close(false); });
    m.addEventListener("keydown", e => { if (e.key === "Escape"){ e.stopPropagation(); close(false); } if (e.key === "Tab"){ e.preventDefault(); const b = [...m.querySelectorAll("button")]; b[(b.indexOf(DOC.activeElement) + 1) % b.length].focus(); } });
  }
  /* ---- for teachers */
  function showTeach(){
    view.className = "cl-view cl-teach"; el.querySelector('[data-act="teach"]').setAttribute("aria-pressed", "true"); const L = all.slice().sort((a, b) => urg(a) - urg(b) || cmp(time(a), time(b)));
    view.innerHTML = `<div class="cl-th"><div><h2>For teachers</h2><p>Topic, lesson and objectives of every case. Keep this page off the projector.</p></div><div><button type="button" class="btn ghost small" data-act="reset-all" ${all.some(c => P[c.id].started) ? "" : "disabled"}>Reset all cases</button><button type="button" class="btn small" data-act="list">Back to the list</button></div></div>
    <table class="cl-tt"><thead><tr><th scope="col">Case</th><th scope="col">Topic and lesson</th><th scope="col">Objectives</th><th scope="col">Level</th><th scope="col">Minutes</th><th scope="col">Path</th></tr></thead><tbody>${L.map(c => { const p = P[c.id]; return `<tr><td><b>${esc(c.title || c.id)}</b><small>${esc([c.name, c.bed].filter(Boolean).join(", "))}</small></td><td><b>${esc(c.topic || "")}</b><p>${esc(c.lesson || "")}</p></td><td>${(c.objectives || []).length ? `<ol>${c.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ol>` : ""}</td><td>${esc(c.level || "")}</td><td class="n">${esc(c.minutes || "")}</td>
      <td class="a">${LINK[c.id] ? `<a href="${esc(LINK[c.id])}" target="_blank" rel="noopener">Open this consult</a>` : c.steps ? `<button type="button" class="linkbtn" data-steps="${esc(c.id)}">Step list</button>` : `<span class="muted">Not written yet</span>`}<small>${p.done ? "Done" : p.started ? `In progress${p.steps && p.step ? `, step ${p.step} of ${p.steps}` : ""}` : "Not opened"}</small>${p.started ? `<button type="button" class="linkbtn" data-reset="${esc(c.id)}">Reset</button>` : ""}</td></tr>`; }).join("")}</tbody></table>`;
    view.scrollTop = 0;
  }
  const reset = list => { list.forEach(c => api.reset(c.id)); load(); showTeach(); };
  const ACT = { clear(){ S.q = S.loc = S.state = ""; $("#cl-q").value = ""; draw(); }, list: showList, dark(){ api.setPref("theme", api.isDark() ? "light" : "dark"); $('[data-act="dark"]').textContent = dark(); },
    teach(){ if (view.classList.contains("cl-teach")) return showList(); ask("This page names the diagnoses", "It lists the topic, the lesson and the objectives of every case. If you want to work through the cases yourself, stay on the list.", "Show the teacher’s page", "Stay on the list", showTeach); },
    "reset-all"(){ ask("Reset all cases?", "This clears the answers, orders and progress of every case on this device.", "Reset all", "Cancel", () => reset(all)); } };
  const mode = () => el.querySelectorAll("[data-study]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.study === "1") === study))); let study = !!api.prefs.study && !api.prefs.presenter;

  on(el, "click", e => {
    const t = s => e.target.closest(s); let b;
    if ((b = t("[data-act]"))) return ACT[b.dataset.act](); if ((b = t("[data-study]"))){ study = b.dataset.study === "1"; api.setPref("study", study); if (study) api.setPref("presenter", false); return mode(); }
    if ((b = t("[data-open]"))) return enter(b.dataset.open, "chart"); if ((b = t("[data-path]"))) return enter(b.dataset.path, "path"); if ((b = t("[data-steps]"))) return enter(b.dataset.steps, "steps");
    if ((b = t("[data-reset]"))){ const c = all.find(x => x.id === b.dataset.reset); return ask("Reset this case?", `This clears the answers, orders and progress for ${esc(c.name || c.title)} on this device.`, "Reset", "Cancel", () => reset([c])); }
    if ((b = t("[data-f]"))){ S[b.dataset.f] = b.dataset.v; return draw(); } if ((b = t("[data-sort]"))){ const k = b.dataset.sort; S.dir = S.sort === k ? -S.dir : 1; S.sort = k; return draw(); }
    if ((b = t("tr[data-id]"))){ const id = b.dataset.id; return select(narrow() && S.sel === id ? null : id, !narrow()); }
  });
  on(el, "dblclick", e => { const r = e.target.closest("tr[data-id]"); if (r) enter(r.dataset.id, "chart"); });
  on(el, "input", e => { if (e.target.id === "cl-q"){ S.q = e.target.value; draw(); } }); on(el, "change", e => { if (e.target.id === "cl-s"){ S.sort = e.target.value; S.dir = 1; draw(); } });
  el.addEventListener("error", e => { const i = e.target; if (i && i.tagName === "IMG" && i.dataset.initials){ const d = DOC.createElement("span"); d.className = i.className + " none"; d.textContent = i.dataset.initials; i.replaceWith(d); } }, { capture: true, signal: api.signal });
  on(DOC, "keydown", e => {
    const t = e.target, field = t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName); if (e.metaKey || e.ctrlKey || e.altKey || $("#cl-ask .modal")) return;
    if (view.classList.contains("cl-teach")){ if (e.key === "Escape") showList(); return; }
    if (field && t.id === "cl-q"){ if (e.key === "Escape" && S.q){ e.preventDefault(); t.value = S.q = ""; draw(); } else if (e.key === "ArrowDown"){ e.preventDefault(); move(0); } else if (e.key === "Enter" && S.sel){ enter(S.sel, "chart"); } return; } if (field) return;
    const d = { ArrowDown: 1, ArrowUp: -1, Home: "first", End: "last" }[e.key]; if (d){ e.preventDefault(); return move(d); }
    if (e.key === "/"){ e.preventDefault(); return $("#cl-q").focus(); }
    if (e.key === "Enter" && S.sel && (t === DOC.body || (t.closest && t.closest("tr[data-id]")))){ e.preventDefault(); enter(S.sel, "chart"); }
  });
  let was = narrow(); on(W, "resize", () => { if (was !== narrow()){ was = narrow(); if (!view.classList.contains("cl-teach")) draw(); } });
  mode(); showList();
  /* the style sheet may still be on its way when the page opens on the list */
  if (!sheet.sheet){ el.style.visibility = "hidden"; const show = () => { el.style.visibility = ""; if (S.sel) select(S.sel); }; sheet.addEventListener("load", show, { once: true }); sheet.addEventListener("error", show, { once: true }); setTimeout(show, 1500); }
}
W.ConsultHome = { mount };
})();
