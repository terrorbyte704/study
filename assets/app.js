/* Study Hub — subject page engine.
   Routes (hash): #/  overview · #/learn/<lec>/<sub|all> · #/cards · #/cheat · #/practice · #/sim */
(function () {
  const SH = window.SH, esc = SH.esc;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const SID = new URLSearchParams(location.search).get("s");
  const S = SH.subject(SID);
  const view = $("#view");
  if (!S) { view.innerHTML = '<div class="empty"><div class="big">🤷</div>Unknown subject. <a href="./">Back to all subjects</a></div>'; return; }

  document.title = S.name + " · Study Hub";
  $("#subjTitle").innerHTML = `${esc(S.code || "")} <small>${esc(S.name)}</small>`;
  const LECS = S.lectures, BUILT = LECS.filter((l) => l.built);
  $("#lecBtnLabel").textContent = ` Lectures (${BUILT.length ? BUILT[0].n + "–" + BUILT[BUILT.length - 1].n : "0"})`;
  const K = (k) => SID + ":" + k;
  let done = SH.store.get(K("done"), {});
  let navDir = null;

  /* ---------------- data loading (script injection: works on Pages and file://) ---------------- */
  const pending = {};
  function loadLecture(id) {
    const key = SID + "/" + id;
    if (SH.data[key]) return Promise.resolve(SH.data[key]);
    if (pending[key]) return pending[key];
    const lec = LECS.find((l) => l.id === id);
    return (pending[key] = new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = `subjects/${SID}/${id}.js?v=${(lec && lec.v) || ""}`;
      sc.onload = () => (SH.data[key] ? res(SH.data[key]) : rej(new Error("No data in " + sc.src)));
      sc.onerror = () => { delete pending[key]; rej(new Error("Could not load " + sc.src)); };
      document.head.appendChild(sc);
    }));
  }
  const loadAll = () => Promise.all(BUILT.map((l) => loadLecture(l.id)));

  /* ---------------- post-render: math, code, labs, tables ---------------- */
  function whenReady(test, cb, tries = 80) {
    if (test()) return cb();
    if (tries <= 0) return;
    setTimeout(() => whenReady(test, cb, tries - 1), 100);
  }
  function typeset(el) {
    whenReady(() => window.renderMathInElement, () => {
      try {
        window.renderMathInElement(el, {
          delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
          throwOnError: false, ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
        });
      } catch (e) { console.warn(e); }
    });
  }
  function highlight(el) {
    whenReady(() => window.hljs, () => $$("pre code", el).forEach((c) => { try { window.hljs.highlightElement(c); } catch (e) {} }));
  }
  const labUtil = {
    tex: typeset,
    rand: (a, b, step = 1) => { const n = Math.floor((b - a) / step + 1); return +(a + step * Math.floor(Math.random() * n)).toFixed(6); },
    round: (x, d = 2) => { const f = 10 ** d; return Math.round((x + Number.EPSILON) * f) / f; },
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    esc,
  };
  function mountLabs(el, data) {
    $$(".lab[data-lab]", el).forEach((node) => {
      const name = node.getAttribute("data-lab");
      const fn = data && data.labs && data.labs[name];
      if (!fn) { node.innerHTML = `<div class="lab-error">Lab “${esc(name)}” is missing.</div>`; return; }
      try { fn(node, labUtil); typeset(node); } catch (e) { node.innerHTML = `<div class="lab-error">Lab error: ${esc(e.message)}</div>`; console.error(e); }
    });
  }
  function enhance(el, data) {
    $$("table", el).forEach((t) => {
      if (!t.parentElement.classList.contains("table-wrap")) { const w = document.createElement("div"); w.className = "table-wrap"; t.replaceWith(w); w.appendChild(t); }
    });
    mountLabs(el, data);
    typeset(el);
    highlight(el);
  }

  /* ---------------- drawers & header ---------------- */
  const MODES = [
    { id: "overview", icon: "🏠", label: "Overview", desc: "Exam info, lectures, high-yield topics", href: "#/" },
    { id: "learn", icon: "📖", label: "Lessons", desc: "0-to-100 lessons, lecture by lecture", href: () => learnHref() },
    { id: "cards", icon: "🔁", label: "Flashcards", desc: "Key facts with spaced repetition" , href: "#/cards" },
    { id: "cheat", icon: "📋", label: "Cheat Sheet", desc: "Formulas, tables, must-know facts", href: "#/cheat" },
    { id: "practice", icon: "🔥", label: "Practice Bank", desc: "Past exams + twins (coming)", href: "#/practice", soon: true },
    { id: "sim", icon: "🎯", label: "Exam Simulator", desc: "Timed, blueprint-matched (coming)", href: "#/sim", soon: true },
  ];
  function learnHref() {
    const last = SH.store.get(K("last"), null);
    if (last && BUILT.find((l) => l.id === last.lec)) return `#/learn/${last.lec}/${last.sub}`;
    return BUILT.length ? `#/learn/${BUILT[0].id}/${BUILT[0].subs[0].id}` : "#/";
  }
  const modeMenu = $("#modeMenu"), lecDrawer = $("#lecDrawer");
  let pinned = SH.store.get("pinModes", false);
  function renderModeMenu(cur) {
    modeMenu.innerHTML = `<div class="mode-grid">${MODES.map((m) => {
      const href = typeof m.href === "function" ? m.href() : m.href;
      return `<a class="mode-item ${m.id === cur ? "cur" : ""} ${m.soon ? "soon" : ""}" href="${href}"><span style="font-size:1.35rem">${m.icon}</span><span><b>${m.label}</b><small>${m.desc}</small></span></a>`;
    }).join("")}</div>
    <div class="mode-foot"><label><input type="checkbox" id="pinModes" ${pinned ? "checked" : ""}> Keep toolbar pinned</label>
    <span class="spacer"></span><button class="btn small ghost" id="btnReset">↺ Reset this subject's progress</button></div>`;
    $("#pinModes").onchange = (e) => { pinned = e.target.checked; SH.store.set("pinModes", pinned); applyPin(); };
    $("#btnReset").onclick = () => {
      if (!confirm("Reset lesson progress and flashcard history for " + S.name + "?")) return;
      ["done", "cards", "last"].forEach((k) => SH.store.del(K(k)));
      done = {}; updateProgress(); route();
    };
  }
  function applyPin() { modeMenu.classList.toggle("pinned", pinned); if (pinned) modeMenu.classList.add("open"); }
  function closeDrawers(except) {
    if (except !== "modes" && !pinned) modeMenu.classList.remove("open");
    if (except !== "lec" && lecDrawer.classList.contains("open")) {
      lecDrawer.classList.remove("open"); lecDrawer.classList.add("closing");
      setTimeout(() => lecDrawer.classList.remove("closing"), 170);
    }
    if (except !== "search") $("#searchResults").classList.remove("open");
  }
  $("#btnModes").onclick = (e) => { e.stopPropagation(); if (pinned) return; closeDrawers("modes"); modeMenu.classList.toggle("open"); };
  $("#btnLectures").onclick = (e) => {
    e.stopPropagation(); closeDrawers("lec");
    if (lecDrawer.classList.contains("open")) { closeDrawers(); return; }
    renderLecDrawer(); lecDrawer.classList.add("open");
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#modeMenu,#btnModes,#lecDrawer,#btnLectures,.searchbox")) closeDrawers();
  });
  $("#btnTheme").onclick = () => SH.theme.toggle();

  function renderLecDrawer() {
    const r = parse();
    lecDrawer.innerHTML = LECS.map((l) => {
      const subsDone = l.built ? l.subs.filter((x) => done[l.id + "/" + x.id]).length : 0;
      const isCur = r.mode === "learn" && r.a === l.id;
      if (!l.built) return `<div class="ld-lec off"><div class="ld-head"><span class="num">${l.n}</span><span>${esc(l.title)}</span><span class="meta">${l.inExam ? "not built yet" : "not in exam"}</span></div></div>`;
      return `<div class="ld-lec ${isCur ? "open" : ""}" data-lec="${l.id}">
        <div class="ld-head"><span class="num">${l.n}</span><span>${esc(l.title)}</span><span class="meta">${subsDone}/${l.subs.length}</span></div>
        <div class="ld-subs">${l.subs.map((x) => `<a class="ld-sub ${isCur && r.b === x.id ? "cur" : ""}" href="#/learn/${l.id}/${x.id}">
          <span class="ok">${done[l.id + "/" + x.id] ? "✓" : ""}</span><span class="tdot ${x.tier}" title="Tier ${x.tier}"></span><span>${esc(x.id)} ${esc(x.title)}</span></a>`).join("")}
          <a class="ld-sub" href="#/learn/${l.id}/all"><span class="ok"></span><span>📜 Whole lecture on one page</span></a></div></div>`;
    }).join("") + `<div class="faint" style="font-size:.75rem;padding:.5rem .6rem 0"><span class="tdot A"></span> A = high-yield · <span class="tdot B"></span> B = core · <span class="tdot C"></span> C = know briefly</div>`;
    $$(".ld-lec[data-lec] .ld-head", lecDrawer).forEach((h) => (h.onclick = () => h.parentElement.classList.toggle("open")));
    $$(".ld-sub", lecDrawer).forEach((a) => a.addEventListener("click", () => closeDrawers()));
  }

  function updateProgress() {
    const p = SH.progress(S);
    $("#progText").textContent = `${p.pct}% (${p.n}/${p.total})`;
    $("#progBar").style.width = p.pct + "%";
  }

  /* ---------------- router ---------------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    return { mode: h[0] || "overview", a: h[1], b: h[2] };
  }
  async function route() {
    closeDrawers();
    const r = parse();
    const m = MODES.find((x) => x.id === r.mode) || MODES[0];
    $("#modeLabel").textContent = m.label;
    renderModeMenu(m.id); applyPin(); updateProgress();
    const cls = navDir ? "view slide-" + navDir : "view";
    navDir = null;
    try {
      if (r.mode === "learn") await viewLearn(r.a, r.b, cls);
      else if (r.mode === "cards") await viewCards(cls);
      else if (r.mode === "cheat") await viewCheat(cls);
      else if (r.mode === "practice" || r.mode === "sim") viewSoon(m, cls);
      else viewOverview(cls);
    } catch (e) {
      console.error(e);
      view.innerHTML = `<div class="empty"><div class="big">⚠️</div>${esc(e.message)}<br><a href="#/">Back to overview</a></div>`;
    }
  }
  window.addEventListener("hashchange", route);

  /* ---------------- overview ---------------- */
  function viewOverview(cls) {
    const p = SH.progress(S), c = SH.cardsDue(S), days = SH.daysUntil(S.examDate), ex = S.exam || {};
    const hy = [];
    BUILT.forEach((l) => l.subs.forEach((x) => { if (x.tier === "A") hy.push({ l, x }); }));
    const bp = ex.blueprint || [];
    const bpTotal = bp.reduce((a, r) => a + (+r[1] || 0), 0);
    view.className = cls;
    view.innerHTML = `
      <div class="hero"><div><div class="crumb">${esc(S.code || "")}</div><h1>${esc(S.name)}</h1></div>
        <div class="row">${BUILT.length ? `<a class="btn primary" href="${learnHref()}">▶ ${SH.store.get(K("last")) ? "Continue" : "Start"} lessons</a>` : ""}
        ${c.total ? `<a class="btn" href="#/cards">🔁 ${c.due} flashcards due</a>` : ""}<a class="btn" href="#/cheat">📋 Cheat sheet</a></div></div>
      <div class="exam-box">
        <div class="panel"><div class="muted" style="font-size:.82rem;margin-bottom:.35rem">FINAL EXAM</div>
          <div class="countdown">${days == null ? "—" : days < 0 ? "Done" : days}<small>${days != null && days >= 0 ? (days === 1 ? "day left" : "days left") : ""}</small></div>
          <div class="muted" style="margin-top:.3rem">${esc(SH.fmtDate(S.examDate))}</div>
          <div style="margin-top:.7rem"><b>Format:</b> ${esc(ex.format || "Not given yet")}</div>
          ${ex.scope ? `<div><b>Scope:</b> ${esc(ex.scope)}</div>` : ""}
          ${(ex.notes || []).length ? `<ul style="margin:.6rem 0 0;padding-left:1.2rem">${ex.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        </div>
        ${bp.length ? `<div class="panel"><div class="muted" style="font-size:.82rem;margin-bottom:.35rem">BLUEPRINT (MARKS)</div>
          <table><tbody>${bp.map((r) => `<tr><td>${esc(r[0])}</td><td style="text-align:right;font-weight:700;white-space:nowrap">${esc(r[1])}${bpTotal ? `<span class="faint" style="font-weight:500"> · ${Math.round((100 * r[1]) / bpTotal)}%</span>` : ""}</td></tr>`).join("")}
          <tr><td><b>Total</b></td><td style="text-align:right"><b>${bpTotal}</b></td></tr></tbody></table></div>`
          : `<div class="panel"><div class="muted" style="font-size:.82rem;margin-bottom:.35rem">BLUEPRINT</div><div class="muted">No blueprint yet. Priority tiers come from slide emphasis until one is added.</div></div>`}
      </div>
      <div class="kpis">
        <div class="kpi"><b>${p.pct}%</b><span>Sub-lessons complete (${p.n}/${p.total})</span></div>
        <div class="kpi"><b>${BUILT.length}/${LECS.filter((l) => l.inExam).length}</b><span>Exam lectures ready</span></div>
        <div class="kpi"><b>${c.due}</b><span>Flashcards due (${c.total} total)</span></div>
        <div class="kpi"><b>${hy.length}</b><span>High-yield (tier A) sub-lessons</span></div>
      </div>
      <h2>Lectures</h2>
      <div class="lec-grid">${LECS.map((l) => {
        if (!l.built) return `<div class="lec-card off"><div class="lc-n">Lecture ${l.n}</div><div class="lc-t">${esc(l.title)}</div>
          <div class="lc-foot"><span class="badge ${l.inExam ? "" : "hot"}">${l.inExam ? "Not built yet" : "Not in the final"}</span></div></div>`;
        const t = { A: 0, B: 0, C: 0 }; l.subs.forEach((x) => t[x.tier]++);
        const dn = l.subs.filter((x) => done[l.id + "/" + x.id]).length, pc = Math.round((100 * dn) / l.subs.length);
        return `<div class="lec-card"><div class="lc-n">Lecture ${l.n}${l.inExam ? "" : ' · <span style="color:var(--hot)">not in final</span>'}</div>
          <div class="lc-t">${esc(l.title)}</div>
          <div class="row" style="font-size:.78rem;gap:.8rem"><span><span class="tdot A"></span> ${t.A} A</span><span><span class="tdot B"></span> ${t.B} B</span><span><span class="tdot C"></span> ${t.C} C</span><span class="faint">${l.subs.length} sub-lessons · ${(l.cards || []).length} cards</span></div>
          <div class="bar"><i style="width:${pc}%"></i></div>
          <div class="lc-foot"><a class="btn small primary" href="#/learn/${l.id}/${(l.subs.find((x) => !done[l.id + "/" + x.id]) || l.subs[0]).id}">${dn ? (dn === l.subs.length ? "Review" : "Continue") : "Start"}</a>
            <a class="btn small" href="#/learn/${l.id}/all">Whole lecture</a><span class="spacer"></span><span class="faint" style="font-size:.8rem">${dn}/${l.subs.length}</span></div></div>`;
      }).join("")}</div>
      ${hy.length ? `<h2>🔥 High-yield sub-lessons (tier A)</h2><div class="panel"><ol class="hy-list">${hy.map(({ l, x }) =>
        `<li><a href="#/learn/${l.id}/${x.id}">${esc(x.id)} ${esc(x.title)}</a> ${done[l.id + "/" + x.id] ? "✓" : ""}</li>`).join("")}</ol></div>` : ""}`;
  }

  /* ---------------- learn ---------------- */
  async function viewLearn(lecId, subId, cls) {
    const lec = BUILT.find((l) => l.id === lecId) || BUILT[0];
    if (!lec) { view.className = cls; view.innerHTML = '<div class="empty"><div class="big">⏳</div>No lectures built yet.</div>'; return; }
    view.className = cls;
    view.innerHTML = '<div class="empty">Loading…</div>';
    const D = await loadLecture(lec.id);
    const subs = D.sublessons, lecIdx = BUILT.indexOf(lec);
    const whole = subId === "all";
    const sub = whole ? null : subs.find((s) => s.id === subId) || subs[0];
    if (sub) SH.store.set(K("last"), { lec: lec.id, sub: sub.id });
    const i = sub ? subs.indexOf(sub) : -1;
    const prev = sub ? (i > 0 ? `#/learn/${lec.id}/${subs[i - 1].id}` : lecIdx > 0 ? `#/learn/${BUILT[lecIdx - 1].id}/${BUILT[lecIdx - 1].subs[BUILT[lecIdx - 1].subs.length - 1].id}` : null) : null;
    const nextLec = BUILT[lecIdx + 1];
    const next = sub ? (i < subs.length - 1 ? `#/learn/${lec.id}/${subs[i + 1].id}` : nextLec ? `#/learn/${nextLec.id}/${nextLec.subs[0].id}` : "#/") : null;
    const nextLabel = sub && i === subs.length - 1 ? (nextLec ? `Mark complete & start Lecture ${nextLec.n} →` : "Mark complete & finish →") : "Mark complete & next lesson →";
    const hideComp = SH.store.get("hideCompanion", false);
    const cards = D.cards || [];
    const myCards = sub ? cards.filter((c) => c.sub === sub.id) : [];
    const isDone = sub && done[lec.id + "/" + sub.id];

    const subHtml = (s) => `<div class="row" style="gap:.5rem;margin-bottom:.2rem"><span class="tier ${s.tier}"><span class="tdot ${s.tier}"></span>Tier ${s.tier}</span>
        <span class="pages-ref">Slides ${esc(fmtPages(s.pages))}</span></div>
      <h2 class="sub-title">${esc(s.id)} · ${esc(s.title)}</h2>${s.html}`;

    view.innerHTML = `
      <div class="lesson-head"><div><div class="crumb">Lecture ${lec.n} · ${esc(D.sources.join(" + "))}</div>
        <h1 style="margin:.1em 0 0">${esc(D.title)}</h1></div><span class="spacer"></span>
        ${!whole ? `<button class="btn small hide-sm" id="btnComp">${hideComp ? "◧ Show side panel" : "◨ Hide side panel"}</button>` : ""}
        ${D.inExam === false ? '<span class="badge hot">Not in the final</span>' : ""}</div>
      <nav class="sub-chips">${subs.map((s) => `<a class="chip ${sub && s.id === sub.id ? "cur" : ""} ${done[lec.id + "/" + s.id] ? "done" : ""}" href="#/learn/${lec.id}/${s.id}"><span class="tdot ${s.tier}"></span>${esc(s.id)} ${esc(s.title)}</a>`).join("")}
        <a class="chip ${whole ? "cur" : ""}" href="#/learn/${lec.id}/all">📜 Whole lecture</a></nav>
      <div class="learn-grid ${whole || hideComp ? "wide" : ""}">
        <article class="article" id="article">
          ${whole ? (D.summary ? `<div class="callout note"><div class="callout-title">📝 Lecture summary</div><p>${D.summary}</p></div>` : "") + subs.map((s, k) => `<section class="${k ? "whole-sub" : ""}">${subHtml(s)}</section>`).join("") : subHtml(sub)}
          ${sub ? `<div class="lesson-nav">
            ${prev ? `<a class="btn" href="${prev}" data-dir="prev">← Prev</a>` : ""}
            <button class="btn ${isDone ? "on" : ""}" id="btnDone">${isDone ? "✓ Completed (undo)" : "✓ Mark complete only"}</button>
            <a class="btn primary" href="${next}" id="btnNext" data-dir="next">✅ ${nextLabel}</a></div>` : ""}
        </article>
        ${!whole && !hideComp ? `<aside class="companion">
          ${myCards.length ? `<div class="panel"><h3>🔑 Key facts — test yourself</h3>${myCards.map((c) => `<div class="fact"><div class="fq">${c.q}</div><div class="fa">${c.a}</div></div>`).join("")}
            <div class="faint" style="font-size:.78rem">Click a fact to reveal the answer.</div></div>` : ""}
          <div class="panel" style="opacity:.92"><h3>🧪 Concept check</h3><div class="muted" style="font-size:.88rem">Practice questions will appear here once the question bank is generated (after past exams are added).</div></div>
          <div class="panel outline"><h3>🗂 Lecture ${lec.n} outline</h3>${subs.map((s) => `<a class="${s.id === sub.id ? "cur" : ""}" href="#/learn/${lec.id}/${s.id}"><span class="ok">${done[lec.id + "/" + s.id] ? "✓" : ""}</span><span class="tdot ${s.tier}"></span><span>${esc(s.id)} ${esc(s.title)}</span></a>`).join("")}</div>
        </aside>` : ""}
      </div>`;

    enhance($("#article"), D);
    const comp = $(".companion"); if (comp) typeset(comp);
    $$(".fact").forEach((f) => (f.onclick = () => f.classList.toggle("open")));
    $$("[data-dir]").forEach((a) => a.addEventListener("click", () => (navDir = a.dataset.dir)));
    const bc = $("#btnComp"); if (bc) bc.onclick = () => { SH.store.set("hideCompanion", !hideComp); route(); };
    if (sub) {
      $("#btnDone").onclick = () => { const k = lec.id + "/" + sub.id; if (done[k]) delete done[k]; else done[k] = true; SH.store.set(K("done"), done); route(); };
      $("#btnNext").addEventListener("click", () => { done[lec.id + "/" + sub.id] = true; SH.store.set(K("done"), done); });
    }
    const chip = $(".chip.cur"); if (chip) chip.scrollIntoView({ block: "nearest", inline: "center" });
    window.scrollTo({ top: 0 });
  }
  function fmtPages(p) {
    if (!p || !p.length) return "—";
    const out = []; let a = p[0], b = p[0];
    for (let k = 1; k <= p.length; k++) { if (p[k] === b + 1) b = p[k]; else { out.push(a === b ? a : a + "–" + b); a = b = p[k]; } }
    return out.join(", ");
  }

  /* ---------------- flashcards (Leitner boxes) ---------------- */
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  async function viewCards(cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading cards…</div>';
    await loadAll();
    const st = SH.store.get(K("cards"), {});
    const all = [];
    BUILT.forEach((l) => (SH.data[SID + "/" + l.id].cards || []).forEach((c) => all.push({ ...c, lec: l, key: l.id + ":" + c.id })));
    let filter = SH.store.get(K("cardFilter"), "all"), onlyDue = SH.store.get(K("cardDue"), true);
    let queue = [], cur = null, shown = false, reviewed = 0;
    function build() {
      const now = Date.now();
      queue = all.filter((c) => (filter === "all" || c.lec.id === filter) && (!onlyDue || !st[c.key] || st[c.key].due <= now));
      queue = labUtil.shuffle(queue).sort((a, b) => ((st[a.key] || { box: 0 }).box - (st[b.key] || { box: 0 }).box));
      next();
    }
    function next() { cur = queue.shift() || null; shown = false; paint(); }
    function grade(ok) {
      const s = st[cur.key] || { box: 0 };
      if (ok) { s.box = Math.min(s.box + 1, BOX_DAYS.length - 1); s.due = Date.now() + BOX_DAYS[s.box] * 864e5; }
      else { s.box = 1; s.due = Date.now() + 10 * 60e3; queue.splice(Math.min(3, queue.length), 0, cur); }
      st[cur.key] = s; SH.store.set(K("cards"), st); reviewed++; next();
    }
    function paint() {
      const dueTotal = all.filter((c) => !st[c.key] || st[c.key].due <= Date.now()).length;
      view.innerHTML = `<div class="fc-wrap">
        <div class="hero" style="align-items:center"><div><h1>🔁 Flashcards</h1><div class="muted">${all.length} key facts · ${dueTotal} due now · reviewed this session: ${reviewed}</div></div></div>
        <div class="row no-print" style="margin-bottom:1rem">
          <select id="fcFilter" class="btn"><option value="all">All lectures</option>${BUILT.map((l) => `<option value="${l.id}" ${filter === l.id ? "selected" : ""}>Lecture ${l.n}: ${esc(l.title)}</option>`).join("")}</select>
          <label class="btn"><input type="checkbox" id="fcDue" ${onlyDue ? "checked" : ""}> Due only</label>
          <span class="faint" style="font-size:.85rem">Again = see it again soon · Got it = next review in 1 → 3 → 7 → 14 → 30 days</span>
        </div>
        ${cur ? `<div class="flashcard" id="fc"><div class="fc-meta">Lecture ${cur.lec.n} · ${esc(cur.sub || "")} · box ${(st[cur.key] || { box: 0 }).box} · ${queue.length} left</div>
            <div class="fc-q">${cur.q}</div>${shown ? `<div class="fc-a">${cur.a}</div>` : ""}</div>
          <div class="fc-actions">${shown ? `<button class="btn" id="fcAgain">✗ Again <kbd>1</kbd></button><button class="btn primary" id="fcGood">✓ Got it <kbd>2</kbd></button>
              <a class="btn ghost" href="#/learn/${cur.lec.id}/${cur.sub}">Open lesson ${esc(cur.sub || "")}</a>`
            : `<button class="btn primary" id="fcShow">Show answer <kbd>Space</kbd></button>`}</div>`
          : `<div class="empty"><div class="big">🎉</div>Nothing due${filter !== "all" ? " in this lecture" : ""}. ${onlyDue ? 'Untick “Due only” to review everything.' : ""}</div>`}
      </div>`;
      $("#fcFilter").onchange = (e) => { filter = e.target.value; SH.store.set(K("cardFilter"), filter); build(); };
      $("#fcDue").onchange = (e) => { onlyDue = e.target.checked; SH.store.set(K("cardDue"), onlyDue); build(); };
      if ($("#fcShow")) $("#fcShow").onclick = () => { shown = true; paint(); };
      if ($("#fcAgain")) { $("#fcAgain").onclick = () => grade(false); $("#fcGood").onclick = () => grade(true); }
      typeset(view);
    }
    view._keys = (e) => {
      if (!cur) return;
      if (!shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); shown = true; paint(); }
      else if (shown && e.key === "1") grade(false);
      else if (shown && e.key === "2") grade(true);
    };
    build();
  }

  /* ---------------- cheat sheet ---------------- */
  async function viewCheat(cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading…</div>';
    await loadAll();
    view.innerHTML = `<div class="hero"><div><h1>📋 Cheat Sheet</h1><div class="muted">Every formula, comparison table and must-know fact, lecture by lecture.</div></div>
      <button class="btn no-print" onclick="window.print()">🖨 Print / save as PDF</button></div>
      ${BUILT.map((l) => { const D = SH.data[SID + "/" + l.id]; return D.cheatsheet ? `<section class="panel cheat-sec" id="cheat-${l.id}"><h2>Lecture ${l.n} · ${esc(D.title)}</h2>${D.cheatsheet}</section>` : ""; }).join("")}`;
    enhance(view, null);
  }

  function viewSoon(m, cls) {
    view.className = cls;
    view.innerHTML = `<div class="empty"><div class="big">${m.icon}</div><h2>${m.label}</h2>
      <p>Not generated yet. It will be built from your past exams, or from the lessons if you have none.</p><a class="btn" href="#/">Back to overview</a></div>`;
  }

  /* ---------------- search ---------------- */
  let index = null;
  const strip = (h) => { const d = document.createElement("div"); d.innerHTML = h; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
  async function buildIndex() {
    if (index) return index;
    await loadAll();
    index = [];
    BUILT.forEach((l) => {
      const D = SH.data[SID + "/" + l.id];
      D.sublessons.forEach((s) => index.push({ title: `${s.id} ${s.title}`, sub: `Lecture ${l.n} · ${D.title}`, text: strip(s.html), href: `#/learn/${l.id}/${s.id}` }));
      (D.cards || []).forEach((c) => index.push({ title: "🔑 " + strip(c.q), sub: `Key fact · Lecture ${l.n}`, text: strip(c.a), href: `#/learn/${l.id}/${c.sub}` }));
    });
    index.forEach((e) => { e.lt = e.title.toLowerCase(); e.lx = e.text.toLowerCase(); });
    return index;
  }
  const sIn = $("#search"), sOut = $("#searchResults");
  let sel = -1;
  sIn.addEventListener("focus", () => buildIndex());
  sIn.addEventListener("input", async () => {
    const q = sIn.value.trim().toLowerCase();
    if (q.length < 2) { sOut.classList.remove("open"); return; }
    await buildIndex();
    const terms = q.split(/\s+/);
    const hits = index.map((e) => {
      if (!terms.every((t) => e.lt.includes(t) || e.lx.includes(t))) return null;
      let score = 0; terms.forEach((t) => { if (e.lt.includes(t)) score += 5; if (e.lx.includes(t)) score += 1; });
      return { e, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 25);
    const mark = (s) => { let out = esc(s); terms.forEach((t) => { if (t.length > 1) out = out.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); }); return out; };
    const snip = (e) => { const k = e.lx.indexOf(terms[0]); if (k < 0) return e.text.slice(0, 110); const a = Math.max(0, k - 50); return (a ? "…" : "") + e.text.slice(a, k + 90) + "…"; };
    sel = -1;
    sOut.innerHTML = hits.length ? hits.map(({ e }) => `<a class="sr-item" href="${e.href}"><div class="sr-t">${mark(e.title)}</div><div class="sr-s">${esc(e.sub)} — ${mark(snip(e))}</div></a>`).join("")
      : '<div class="sr-item muted">No matches</div>';
    sOut.classList.add("open");
    $$(".sr-item", sOut).forEach((a) => a.addEventListener("click", () => { sOut.classList.remove("open"); sIn.blur(); }));
  });
  sIn.addEventListener("keydown", (e) => {
    const items = $$("a.sr-item", sOut);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach((x, k) => x.classList.toggle("active", k === sel)); }
    else if (e.key === "Enter" && items[Math.max(sel, 0)]) { location.hash = items[Math.max(sel, 0)].getAttribute("href"); sOut.classList.remove("open"); sIn.blur(); }
    else if (e.key === "Escape") { sOut.classList.remove("open"); sIn.blur(); }
  });

  /* ---------------- keyboard ---------------- */
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input,textarea,select")) return;
    if (e.key === "/") { e.preventDefault(); sIn.focus(); return; }
    if (e.key === "Escape") { closeDrawers(); return; }
    if (parse().mode === "cards" && view._keys) { view._keys(e); return; }
    if (parse().mode === "learn") {
      if (e.key === "ArrowRight") { const a = $("#btnNext"); if (a) { navDir = "next"; location.hash = a.getAttribute("href").slice(1); } }
      if (e.key === "ArrowLeft") { const a = $('[data-dir="prev"]'); if (a) { navDir = "prev"; location.hash = a.getAttribute("href").slice(1); } }
    }
  });

  route();
})();
