/* Study Hub — subject page engine.
   Routes (hash): #/  overview · #/learn/<lec>/<sub>[/~section]  (layout: one sub-lesson per page, or whole lecture — remembered) · #/cards · #/cheat · #/review/<lec|all> · #/bookmarks · #/practice · #/sim */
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
  const srcLink = $("#srcDownloadLink");
  if (srcLink) {
    srcLink.href = `https://github.com/terrorbyte704/study/tree/main/sources/${encodeURIComponent(SID)}`;
    srcLink.textContent = `📥 Download ${S.name} slides & source materials`;
  }
  const LECS = S.lectures, BUILT = LECS.filter((l) => l.built);
  $("#lecBtnLabel").textContent = ` Lectures (${BUILT.length ? BUILT[0].n + "–" + BUILT[BUILT.length - 1].n : "0"})`;
  const K = (k) => SID + ":" + k;
  let done = SH.store.get(K("done"), {});
  let navDir = null;

  /* ---------------- bookmarks ---------------- */
  const stripTxt = (h) => { const d = document.createElement("div"); d.innerHTML = h || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
  const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section";
  function qLec(qid) {
    const l = BUILT.find((x) => { const D = SH.data[SID + "/" + x.id]; return D && (D.questions || []).some((q) => q.id === qid); });
    return l ? l.id : null;
  }
  let bmToastT = null;
  function bmToast(msg) {
    let el = document.getElementById("bmToast");
    if (!el) { el = document.createElement("div"); el.id = "bmToast"; el.className = "bm-toast no-print"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.innerHTML = msg; el.classList.add("show");
    clearTimeout(bmToastT); bmToastT = setTimeout(() => el.classList.remove("show"), 1800);
  }
  const BM = {
    all: () => SH.store.get(K("bm"), {}),
    has: (k) => !!BM.all()[k],
    toggle(k, info) {
      const b = BM.all(), on = !b[k];
      if (on) b[k] = Object.assign({ k, t: Date.now() }, info); else delete b[k];
      SH.store.set(K("bm"), b); updateBmCount();
      bmToast(on ? SH.BMI + ' Bookmarked · <a href="#/bookmarks">see all</a>' : "Bookmark removed");
      if (parse().mode === "bookmarks") setTimeout(route, 0);
      return on;
    },
    toggleQ(q) { BM.toggle("q:" + q.id, { type: "q", lec: qLec(q.id), sub: q.sub, qid: q.id, title: stripTxt(q.q).slice(0, 160) }); },
  };
  SH.bm = BM;
  function updateBmCount() { const el = $("#bmCount"); if (el) { const n = Object.keys(BM.all()).length; el.textContent = n ? " " + n : ""; } }
  updateBmCount();
  /* add a bookmark toggle to every h3 inside root; kind = "sec" (lesson) or "rsec" (review) */
  function addSectionBookmarks(root, kind, lec, sub) {
    $$("h3", root).forEach((h) => {
      if (h.querySelector(".bm-sec")) return;
      const title = h.textContent.replace(/\s+/g, " ").trim();
      const mk = (x) => (kind === "rsec" ? `rsec:${lec.id}/${x}` : `sec:${lec.id}/${sub}/${x}`);
      /* data-was="Old title|Older title": a renamed section keeps the bookmarks saved under its old title */
      const slugs = [slug(title)].concat((h.dataset.was || "").split("|").filter(Boolean).map(slug));
      const sl = slugs.find((x) => BM.has(mk(x))) || slugs[0];
      h.dataset.slug = slugs.join(" ");
      const k = mk(sl);
      const b = document.createElement("button");
      b.className = "bm-sec no-print" + (BM.has(k) ? " on" : "");
      b.title = "Bookmark this section"; b.setAttribute("aria-label", "Bookmark this section"); b.innerHTML = SH.BMI;
      b.onclick = (e) => {
        e.preventDefault(); e.stopPropagation();
        const on = BM.toggle(k, kind === "rsec" ? { type: "rsec", lec: lec.id, slug: sl, title } : { type: "sec", lec: lec.id, sub, slug: sl, title });
        b.classList.toggle("on", on);
      };
      h.appendChild(b);
    });
  }
  function jumpToSection(root, sl) {
    if (!sl) return;
    const h = $$("h3", root).find((x) => (x.dataset.slug || "").split(" ").includes(sl));
    if (!h) return;
    setTimeout(() => { h.scrollIntoView({ block: "start", behavior: "smooth" }); h.classList.add("flash"); setTimeout(() => h.classList.remove("flash"), 2200); }, 80);
  }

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
    if (SH.quiz && SH.quiz.mountFills) SH.quiz.mountFills(el);
    whenReady(() => window.hljs, () => $$("pre:not(.codefill) code", el).forEach((c) => {
      if (c.closest(".lab")) return colourLab(c);
      try { window.hljs.highlightElement(c); } catch (e) {}
    }));
  }
  /* Labs redraw their own HTML ("New numbers", "Check", "Step"), which throws the colours away: colour again after every redraw.
     Code that a lab marks up itself (current line, blanks) is left alone. */
  function colourLab(c) {
    if (!window.hljs || [...c.children].some((k) => k.tagName !== "B") || (!c.children.length && c._coloured === c.textContent)) return;
    c.removeAttribute("data-highlighted");
    try { window.hljs.highlightElement(c); } catch (e) {}
    c._coloured = c.textContent;
  }
  function keepColours(node) {
    const mo = new MutationObserver(() => { $$("pre:not(.codefill) code", node).forEach(colourLab); mo.takeRecords(); });
    mo.observe(node, { childList: true, subtree: true });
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
      try { fn(node, labUtil); typeset(node); keepColours(node); } catch (e) { node.innerHTML = `<div class="lab-error">Lab error: ${esc(e.message)}</div>`; console.error(e); }
    });
  }
  /* ---------------- links between sub-lessons ----------------
     Text like "in 5.4", "(see 6.3)", "lesson 11.1", "8.2 and 8.3" or "Lecture 10" becomes a link.
     A bare number is linked only when the words around it say it is a lesson, so "2.5 times faster" stays plain text. */
  const SUBS = {}, LECN = {};
  BUILT.forEach((l) => { LECN[l.n] = l; l.subs.forEach((x) => { SUBS[x.id] = { l, x }; }); });
  const X_ID = /(?<![\d.,$])(\d{1,2}\.\d{1,2})(?![\d%]|\.\d)|\b(Lecture)\s(\d{1,2})\b(?!\s*[–-]\s*\d|\.\d|\s*·)/g;
  const X_UNIT = /^\s*(?:CPI|times|×|x\b|%|[KMGTPE]?Hz|[KMGTPE]B|[mµun]?s\b|sec|min|hour|core|unit|point|mark|[KMGTPE]?i?FLOP|exa(?!mp)|peta|tera|giga|million|billion|to\s\d|→|=|\+|\*|\/|<|>)/i;
  function xrefs(el) {
    const cur = parse();
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
      if (!/\d/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      return n.parentElement.closest("a,button,select,textarea,code,pre,svg,h1,h2,h3,summary,.katex,.opt,.lab,.formula,.math-line,.crumb,.sub-head,.lesson-nav,.no-xref") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    } });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => {
      const t = n.nodeValue, out = []; let last = 0, prevEnd = -1, m;
      const prev = n.previousSibling ? (n.previousSibling.textContent || "").slice(-24) : (n.parentElement.previousSibling && /^(B|STRONG|I|EM)$/.test(n.parentElement.tagName) ? (n.parentElement.previousSibling.textContent || "").slice(-24) : "");
      const onlyIds = n.parentElement.classList.contains("src") && /^[\s\d.,·&–-]+$/.test(t);
      X_ID.lastIndex = 0;
      while ((m = X_ID.exec(t))) {
        const end = m.index + m[0].length;
        if ((t.slice(0, m.index).match(/\$/g) || []).length % 2) continue;
        let href, title;
        if (m[1]) {
          const h = SUBS[m[1]]; if (!h) continue;
          const b = (prev + t.slice(0, m.index)).slice(-40), a = t.slice(end, end + 14);
          const chained = prevEnd >= 0 && /^\s*(?:,|–|-|&|\/|and|or|, and)\s*$/.test(t.slice(prevEnd, m.index));
          const ok = onlyIds || chained
            || (!X_UNIT.test(a) && (/\b(?:(?:sub-?)?lessons?|parts?|sections?|see|revisit)\s+$/i.test(b)
              || /\bL\d{1,2} · $/.test(b) || /^ (?:shows|explains|covers|teaches|comes back|removes|continues)\b/.test(a)
              || /(?:^|[\s(])(?:in|from|of|(?:key|go|back|jump) to)\s+$/i.test(b)
              || (/\($/.test(b) && /^\s*(?:\)|[–,:;]|and\s)/.test(a))));
          if (!ok) continue;
          prevEnd = end;
          if (cur.mode === "learn" && cur.b === m[1]) continue;
          href = `#/learn/${h.l.id}/${m[1]}`; title = `${m[1]} ${stripTxt(h.x.title)}`;
        } else {
          const l = LECN[m[3]]; if (!l || (cur.mode === "learn" && cur.a === l.id)) continue;
          href = `#/learn/${l.id}/${l.subs[0].id}`; title = `Lecture ${l.n}: ${stripTxt(l.title)}`;
        }
        out.push(document.createTextNode(t.slice(last, m.index)));
        const k = document.createElement("a"); k.className = "xref"; k.href = href; k.title = title; k.textContent = m[0];
        out.push(k); last = end;
      }
      if (last) { out.push(document.createTextNode(t.slice(last))); n.replaceWith(...out); }
    });
  }
  SH.xrefs = xrefs;
  /* After following such a link, a small button brings the reader back to the exact place. */
  let xBack = null;
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("a.xref"); if (!k || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const r = parse(), at = r.mode === "learn" && r.b ? r.b : ({ cheat: "the full review", review: "the review", practice: "practice", bookmarks: "bookmarks" }[r.mode] || "where I was");
    xBack = { hash: location.hash, to: k.getAttribute("href"), y: window.scrollY, at };
  });
  function showBack() {
    let b = document.getElementById("xBack");
    if (!xBack || location.hash.indexOf(xBack.to) !== 0) { xBack = null; if (b) b.remove(); return; }
    if (!b) { b = document.createElement("button"); b.id = "xBack"; b.className = "btn small primary xback no-print"; document.body.appendChild(b); }
    b.textContent = `← Back to ${xBack.at}`;
    b.onclick = () => {
      const x = xBack; xBack = null; b.remove(); location.hash = x.hash;
      const t0 = Date.now(), put = () => { if (document.documentElement.scrollHeight >= x.y + window.innerHeight * 0.5) window.scrollTo({ top: x.y }); if (Date.now() - t0 < 900) setTimeout(put, 60); };
      setTimeout(put, 60);
    };
  }
  function enhance(el, data) {
    $$("table", el).forEach((t) => {
      if (!t.parentElement.classList.contains("table-wrap")) { const w = document.createElement("div"); w.className = "table-wrap"; t.replaceWith(w); w.appendChild(t); }
    });
    mountLabs(el, data);
    xrefs(el);
    typeset(el);
    highlight(el);
  }

  /* ---------------- drawers & header ---------------- */
  const MODES = [
    { id: "overview", icon: "🏠", label: "Overview", desc: "Exam info, lectures, high-yield topics", href: "#/" },
    { id: "learn", icon: "📖", label: "Lessons", desc: "0-to-100 lessons, lecture by lecture", href: () => learnHref() },
    { id: "cards", icon: "🔁", label: "Flashcards", desc: "Key facts with spaced repetition" , href: "#/cards" },
    { id: "cheat", icon: "📋", label: "Full Review", desc: "Whole course on one page: formulas, tables, must-know facts", href: "#/cheat" },
    { id: "review", icon: "⚡", label: "Chapter Review", desc: "Exam-day review of each lecture: traps, answer templates", href: () => reviewHref(), soon: !BUILT.some((l) => l.rv) },
    { id: "bookmarks", icon: SH.BMI, label: "Bookmarks", desc: "Sub-lessons, sections, questions & cards you saved", href: "#/bookmarks" },
    { id: "practice", icon: "🔥", label: "Practice Bank", desc: "Past finals, exam twins & practice — every format", href: "#/practice", soon: !BUILT.some((l) => l.qs) },
    { id: "sim", icon: "🎯", label: "Exam Simulator", desc: "Timed mock final, weighted by the blueprint", href: "#/sim", soon: !BUILT.some((l) => l.qs) },
  ];
  function reviewHref() {
    const last = SH.store.get(K("lastRv"), null);
    const l = BUILT.find((x) => x.id === last && x.rv) || BUILT.find((x) => x.rv);
    return l ? `#/review/${l.id}` : "#/review";
  }
  function learnHref() {
    const last = SH.store.get(K("last"), null);
    if (last && BUILT.find((l) => l.id === last.lec)) return `#/learn/${last.lec}/${last.sub}`;
    return BUILT.length ? `#/learn/${BUILT[0].id}/${BUILT[0].subs[0].id}` : "#/";
  }
  const modeMenu = $("#modeMenu"), lecDrawer = $("#lecDrawer");
  let pinned = SH.store.get("pinModes", false);
  let hideProg = SH.store.get("hideProg", false);
  const EYE_ON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const EYE_OFF = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
  function applyHideProg() {
    const pw = $("#progWrap"); if (pw) pw.classList.toggle("hidden", hideProg);
    const btn = $("#btnProgToggle");
    if (btn) {
      btn.innerHTML = hideProg ? EYE_OFF : EYE_ON;
      btn.title = hideProg ? "Show progress" : "Hide progress";
      btn.setAttribute("aria-label", btn.title);
      btn.classList.toggle("on", hideProg);
    }
    const cb = $("#hideProg"); if (cb) cb.checked = hideProg;
  }
  const btnProgToggle = $("#btnProgToggle");
  if (btnProgToggle) btnProgToggle.onclick = () => { hideProg = !hideProg; SH.store.set("hideProg", hideProg); applyHideProg(); };
  applyHideProg();

  /* Top-right live exam countdown (shown only when < 36h until this subject's exam; 1-click hide/unhide) */
  let hideCd = SH.store.get("hideCd", false);
  const topExamAt = SH.examAt ? SH.examAt(S) : null;
  const CD_LIMIT = 36 * 3600000;
  let topCdTimer = null;
  function isTopCdActive() {
    if (!topExamAt) return false;
    const ms = topExamAt.getTime() - Date.now();
    return ms > 0 && ms < CD_LIMIT;
  }
  function paintTopCd() {
    const btn = $("#btnTopCd");
    if (!btn) return;
    if (!isTopCdActive()) {
      btn.hidden = true;
      if (topCdTimer) { clearInterval(topCdTimer); topCdTimer = null; }
      return;
    }
    btn.hidden = false;
    btn.classList.toggle("is-hidden", hideCd);
    if (hideCd) {
      btn.innerHTML = `<span class="cd-ico">⏱</span>${EYE_OFF}`;
      btn.title = "Show exam countdown";
    } else {
      const ms = topExamAt.getTime() - Date.now();
      btn.innerHTML = `<span class="cd-ico">⏱</span><span class="cd-val">${SH.fmtCountdown(ms)}</span>${EYE_ON}`;
      btn.title = "Click to hide exam countdown";
    }
    btn.setAttribute("aria-label", btn.title);
    const cb = $("#hideCd"); if (cb) cb.checked = hideCd;
  }
  const btnTopCd = $("#btnTopCd");
  if (btnTopCd) {
    btnTopCd.onclick = () => { hideCd = !hideCd; SH.store.set("hideCd", hideCd); paintTopCd(); };
    paintTopCd();
    if (isTopCdActive()) topCdTimer = setInterval(paintTopCd, 1000);
  }

  function renderModeMenu(cur) {
    modeMenu.innerHTML = `<div class="mode-grid">${MODES.filter((m) => !(m.id === "review" && m.soon)).map((m) => {
      const href = typeof m.href === "function" ? m.href() : m.href;
      return `<a class="mode-item ${m.id === cur ? "cur" : ""} ${m.soon ? "soon" : ""}" href="${href}"><span style="font-size:1.35rem">${m.icon}</span><span><b>${m.label}</b><small>${m.desc}</small></span></a>`;
    }).join("")}</div>
    <div class="mode-foot"><label><input type="checkbox" id="pinModes" ${pinned ? "checked" : ""}> Keep toolbar pinned</label>
    <label><input type="checkbox" id="hideProg" ${hideProg ? "checked" : ""}> Hide top progress</label>
    ${isTopCdActive() ? `<label><input type="checkbox" id="hideCd" ${hideCd ? "checked" : ""}> Hide exam countdown</label>` : ""}
    <span class="spacer"></span><button class="btn small ghost" id="btnReset">↺ Reset this subject's progress</button></div>`;
    $("#pinModes").onchange = (e) => { pinned = e.target.checked; SH.store.set("pinModes", pinned); applyPin(); };
    $("#hideProg").onchange = (e) => { hideProg = e.target.checked; SH.store.set("hideProg", hideProg); applyHideProg(); };
    const hcb = $("#hideCd"); if (hcb) hcb.onchange = (e) => { hideCd = e.target.checked; SH.store.set("hideCd", hideCd); paintTopCd(); };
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
  SH.theme.bind();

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
          ${l.rv ? `<a class="ld-sub" href="#/review/${l.id}"><span class="ok"></span><span>⚡ Lecture ${l.n} chapter review</span></a>` : ""}
          ${l.qs ? `<a class="ld-sub" href="#/practice/${l.id}"><span class="ok"></span><span>🎯 Lecture ${l.n} Final Quiz (${l.qs} Qs)</span></a>` : ""}</div></div>`;
    }).join("") + `<div class="faint" style="font-size:.75rem;padding:.5rem .6rem 0"><span class="tdot A"></span> A = high-yield · <span class="tdot B"></span> B = core · <span class="tdot C"></span> C = know briefly</div>`;
    $$(".ld-lec[data-lec] .ld-head", lecDrawer).forEach((h) => (h.onclick = () => h.parentElement.classList.toggle("open")));
    $$(".ld-sub", lecDrawer).forEach((a) => a.addEventListener("click", (e) => {
      closeDrawers();
      /* same lecture already open on one page: scroll there even if the address is unchanged */
      const m = (a.getAttribute("href") || "").match(/^#\/learn\/([^/]+)\/([^/]+)$/), L = view._learn;
      if (m && L && L.whole && L.lec === m[1]) { e.preventDefault(); L.go(decodeURIComponent(m[2]), null, true); }
    }));
  }

  function updateProgress() {
    const p = SH.progress(S);
    $("#progText").textContent = `${p.pct}% (${p.n}/${p.total})`;
    $("#progBar").style.width = p.pct + "%";
  }

  /* ---------------- router ---------------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    return { mode: h[0] || "overview", a: h[1], b: h[2], c: h[3] };
  }
  async function route() {
    closeDrawers();
    const r = parse();
    /* whole-lecture page already showing this lecture: just scroll to the sub-lesson (labs keep their state) */
    const L = view._learn;
    if (r.mode === "learn" && L && L.whole && wholeMode && L.lec === r.a && r.b && r.b !== "all") { L.go(r.b, r.c, true); navDir = null; return; }
    view._learn = null; view._onScroll = null; view.classList.remove("learn-whole");
    if (window.SH.quiz && r.mode !== "sim") SH.quiz.useStore(SID + ":qa", false);
    if (simTimer && r.mode !== "sim") { clearInterval(simTimer); simTimer = null; }
    if (ovTimer && r.mode !== "overview") { clearInterval(ovTimer); ovTimer = null; }
    const m = MODES.find((x) => x.id === r.mode) || MODES[0];
    $("#modeLabel").textContent = m.label;
    renderModeMenu(m.id); applyPin(); updateProgress();
    const cls = navDir ? "view slide-" + navDir : "view";
    navDir = null;
    try {
      if (r.mode === "learn") await viewLearn(r.a, r.b, cls, r.c);
      else if (r.mode === "review" && m.soon) viewSoon(m, cls);
      else if (r.mode === "review") await viewReview(r.a, cls, r.b);
      else if (r.mode === "bookmarks") await viewBookmarks(cls);
      else if (r.mode === "cards") await viewCards(cls);
      else if (r.mode === "cheat") await viewCheat(cls);
      else if ((r.mode === "practice" || r.mode === "sim") && m.soon) viewSoon(m, cls);
      else if (r.mode === "practice") await viewPractice(r.a, r.b, cls);
      else if (r.mode === "sim") await viewSim(cls);
      else viewOverview(cls);
    } catch (e) {
      console.error(e);
      view.innerHTML = `<div class="empty"><div class="big">⚠️</div>${esc(e.message)}<br><a href="#/">Back to overview</a></div>`;
    }
  }
  window.addEventListener("hashchange", () => { showBack(); route(); });

  /* ---------------- overview ---------------- */
  let ovTimer = null;
  function viewOverview(cls) {
    if (ovTimer) { clearInterval(ovTimer); ovTimer = null; }
    const p = SH.progress(S), c = SH.cardsDue(S), days = SH.daysUntil(S.examDate), ex = S.exam || {};
    const examAt = SH.examAt(S), ms = examAt ? examAt.getTime() - Date.now() : null;
    const isPast = ms != null ? ms <= 0 : (days != null && days < 0);
    const isLive = ms != null && ms > 0 && ms < 36 * 3600000;
    const timeStr = SH.fmtTime(S);
    const hy = [];
    BUILT.forEach((l) => l.subs.forEach((x) => { if (x.tier === "A") hy.push({ l, x }); }));
    const bp = ex.blueprint || [];
    const bpTotal = bp.reduce((a, r) => a + (+r[1] || 0), 0);
    view.className = cls;
    view.innerHTML = `
      <div class="hero"><div><div class="crumb">${esc(S.code || "")}</div><h1>${esc(S.name)}</h1></div>
        <div class="row">${BUILT.length ? `<a class="btn primary" href="${learnHref()}">▶ ${SH.store.get(K("last")) ? "Continue" : "Start"} lessons</a>` : ""}
        ${BUILT.some((l) => l.qs) ? `<a class="btn" href="#/practice">🔥 Practice bank</a><a class="btn" href="#/sim">🎯 Final exam simulator</a>` : ""}
        ${c.total ? `<a class="btn" href="#/cards">🔁 ${c.due} flashcards due</a>` : ""}<a class="btn" href="#/cheat">📋 Full review</a>${BUILT.some((l) => l.rv) ? `<a class="btn" href="${reviewHref()}">⚡ Chapter reviews</a>` : ""}</div></div>
      <div class="exam-box">
        <div class="panel"><div class="muted" style="font-size:.82rem;margin-bottom:.35rem">FINAL EXAM</div>
          ${isLive ? `<div class="countdown live" id="ovCd">${SH.fmtCountdown(ms)}<small>left</small></div>`
            : `<div class="countdown">${days == null ? "—" : isPast ? "Done" : days}<small>${days != null && !isPast ? (days === 1 ? "day left" : "days left") : ""}</small></div>`}
          <div class="muted" style="margin-top:.3rem">${esc(SH.fmtDate(S.examDate))}${timeStr ? " · " + esc(timeStr) : ""}</div>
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
        <div class="kpi"><b>${BUILT.reduce((a, l) => a + (l.qs || 0), 0)}</b><span>Practice questions (past finals, twins, practice)</span></div>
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
${l.rv ? `<a class="btn small" href="#/review/${l.id}">⚡ Review</a>` : ""}${l.qs ? `<a class="btn small" href="#/practice/${l.id}">🎯 ${l.qs} Qs</a>` : ""}<span class="spacer"></span><span class="faint" style="font-size:.8rem">${dn}/${l.subs.length}</span></div></div>`;
      }).join("")}</div>
      ${hy.length ? `<h2>🔥 High-yield sub-lessons (tier A)</h2><div class="panel"><ol class="hy-list">${hy.map(({ l, x }) =>
        `<li><a href="#/learn/${l.id}/${x.id}">${esc(x.id)} ${esc(x.title)}</a> ${done[l.id + "/" + x.id] ? "✓" : ""}</li>`).join("")}</ol></div>` : ""}`;
    if (isLive) {
      ovTimer = setInterval(() => {
        const el = $("#ovCd"); if (!el) { clearInterval(ovTimer); ovTimer = null; return; }
        const left = examAt.getTime() - Date.now();
        if (left <= 0) { el.classList.remove("live"); el.innerHTML = "Done"; clearInterval(ovTimer); ovTimer = null; }
        else el.innerHTML = `${SH.fmtCountdown(left)}<small>left</small>`;
      }, 1000);
    }
  }

  /* ---------------- learn ---------------- */
  /* Two layouts, switched by one button and remembered: one sub-lesson per page, or the whole lecture on one
     scrolling page. In whole-lecture mode the hash still names the sub-lesson in view (#/learn/<lec>/<sub>), so
     every link, bookmark and "continue" lands on that sub-lesson's section. Each sub-lesson ends with its
     concept-check questions laid out left to right. */
  let wholeMode = SH.store.get("wholeLec", false);
  const topOffset = () => {
    const tb = $("#topbar"), nav = view.classList.contains("learn-whole") ? $(".sub-chips", view) : null;
    return (tb ? tb.offsetHeight : 0) + (nav ? nav.offsetHeight : 0);
  };
  function scrollToEl(el, smooth) {
    const y = el.getBoundingClientRect().top + window.scrollY - topOffset() - 10;
    window.scrollTo({ top: Math.max(0, y), behavior: smooth ? "smooth" : "auto" });
  }
  let scrollRaf = false;
  window.addEventListener("scroll", () => {
    if (!view._onScroll || scrollRaf) return;
    scrollRaf = true; requestAnimationFrame(() => { scrollRaf = false; if (view._onScroll) view._onScroll(); });
  }, { passive: true });

  async function viewLearn(lecId, subId, cls, secSlug) {
    const lec = BUILT.find((l) => l.id === lecId) || BUILT[0];
    if (!lec) { view.className = cls; view.innerHTML = '<div class="empty"><div class="big">⏳</div>No lectures built yet.</div>'; return; }
    view.className = cls;
    view.innerHTML = '<div class="empty">Loading…</div>';
    const D = await loadLecture(lec.id);
    const subs = D.sublessons, lecIdx = BUILT.indexOf(lec);
    let fromTop = false;
    if (subId === "all") { /* old "whole lecture" links: switch the layout on and start at the top */
      wholeMode = true; SH.store.set("wholeLec", true); fromTop = true;
      subId = subs[0].id; secSlug = null;
      history.replaceState(null, "", `#/learn/${lec.id}/${subId}`);
    }
    const whole = wholeMode;
    const sub = subs.find((s) => s.id === subId) || subs[0];
    SH.store.set(K("last"), { lec: lec.id, sub: sub.id });
    const i = subs.indexOf(sub);
    const prevLec = BUILT[lecIdx - 1], nextLec = BUILT[lecIdx + 1];
    const lecHasQs = (D.questions || []).length > 0;
    const afterHref = lecHasQs ? `#/practice/${lec.id}` : nextLec ? `#/learn/${nextLec.id}/${nextLec.subs[0].id}` : "#/";
    const afterLabel = lecHasQs ? `Mark complete & take the Lecture ${lec.n} final quiz →` : nextLec ? `Mark complete & start Lecture ${nextLec.n} →` : "Mark complete & finish →";
    const prev = i > 0 ? `#/learn/${lec.id}/${subs[i - 1].id}` : prevLec ? `#/learn/${prevLec.id}/${prevLec.subs[prevLec.subs.length - 1].id}` : null;
    const next = i < subs.length - 1 ? `#/learn/${lec.id}/${subs[i + 1].id}` : afterHref;
    const nextLabel = i === subs.length - 1 ? afterLabel : "Mark complete & next lesson →";
    const isDone = (s) => !!done[lec.id + "/" + s.id];

    const subHtml = (s) => { const bk = BM.has(`sub:${lec.id}/${s.id}`);
      return `<div class="sub-body" data-sub="${esc(s.id)}"><div class="row" style="gap:.5rem;margin-bottom:.2rem"><span class="tier ${s.tier}"><span class="tdot ${s.tier}"></span>Tier ${s.tier}</span>
        <span class="pages-ref">Slides ${esc(fmtPages(s.pages))}</span><span class="spacer"></span>
        <button class="btn small bm-sub no-print ${bk ? "on" : ""}" data-bmsub="${esc(s.id)}" title="Bookmark this sub-lesson">${SH.BMI} ${bk ? "Bookmarked" : "Bookmark"}</button></div>
      <h2 class="sub-title">${esc(s.id)} · ${esc(s.title)}</h2>${s.html}</div>`; };
    /* concept check: the sub-lesson's questions (past finals first), side by side */
    /* one horizontal strip of wide cards: scroll (or use the arrows) to move through the sub-lesson's questions */
    const QMAX = 10;
    const qBlock = (s) => {
      const all = (D.questions || []).filter((q) => q.sub === s.id).sort((a, b) => qRank(a) - qRank(b));
      if (!all.length) return "";
      /* fill-in-the-code questions always get a place (up to 5), the rest by rank */
      const code = all.filter((q) => q.type === "code").slice(0, 5);
      const rest = all.filter((q) => !code.includes(q)).slice(0, Math.max(0, QMAX - code.length));
      const pickIds = new Set([...code, ...rest]);
      const qs = all.filter((q) => pickIds.has(q)).concat(all.filter((q) => !pickIds.has(q)));
      const n = Math.min(Math.max(QMAX, code.length), pickIds.size);
      return `<div class="sub-qs no-print"><div class="sub-qs-head"><b>🧪 Concept check · ${esc(s.id)}</b>
          <span class="faint qs-pos">${n > 1 ? `${n} questions` : "1 question"}</span><span class="qs-done"></span>${qs.length > n ? `<span class="faint">(showing ${n} of ${qs.length})</span>` : ""}<span class="spacer"></span>
          ${n > 1 ? `<button class="btn small" data-qs="-1" title="Previous question">◀</button><button class="btn small" data-qs="1" title="Next question">▶</button>` : ""}
          ${qs.length > n ? `<a class="btn small" href="#/practice/${lec.id}/${s.id}">All ${qs.length} →</a>` : ""}</div>
        <div class="qstrip${n === 1 ? " one" : ""}">${qs.slice(0, n).map((q, k) => SH.quiz.html(q, k + 1, { compact: true })).join("")}</div></div>`;
    };
    const doneBtn = (s) => `<button class="btn ${isDone(s) ? "on" : ""}" data-done="${esc(s.id)}">${isDone(s) ? "✓ Completed (undo)" : "✓ Mark complete only"}</button>`;
    const endNav = (s, k) => {
      const nx = subs[k + 1];
      return `<div class="lesson-nav sub-end">${doneBtn(s)}
        ${nx ? `<button class="btn primary" data-donenext="${esc(s.id)}">✅ Mark complete & next: ${esc(nx.id)} ${esc(nx.title)} ↓</button>`
          : `<a class="btn primary" href="${afterHref}" data-donelink="${esc(s.id)}">✅ ${afterLabel}</a>`}</div>`;
    };

    view.innerHTML = `
      <div class="lesson-head"><div><div class="crumb">Lecture ${lec.n} · ${esc(D.sources.join(" + "))}</div>
        <h1 style="margin:.1em 0 0">${esc(D.title)}</h1></div><span class="spacer"></span>
        <button class="btn small ${whole ? "on" : ""}" id="btnWhole" title="${whole ? "Go back to one sub-lesson per page" : "Show every sub-lesson of this lecture on one page, starting where you are"}">${whole ? "📄 One sub-lesson per page" : "📜 Show whole lecture"}</button>
        <button class="btn small" id="btnExplain" title="Open or close every ➕ explanation on this page">➕ Expand all explanations</button>
        ${D.inExam === false ? '<span class="badge hot">Not in the final</span>' : ""}</div>
      <nav class="sub-chips">${whole ? `<button class="chip chip-btn" id="btnWhole2" title="Go back to one sub-lesson per page">📄 One per page</button>` : ""}${subs.map((s) => `<a class="chip ${s.id === sub.id ? "cur" : ""} ${isDone(s) ? "done" : ""}" data-chip="${esc(s.id)}" href="#/learn/${lec.id}/${s.id}"><span class="tdot ${s.tier}"></span>${esc(s.id)} ${esc(s.title)}</a>`).join("")}
        ${lec.rv ? `<a class="chip" href="#/review/${lec.id}">⚡ Lecture ${lec.n} review</a>` : ""}
        ${lecHasQs ? `<a class="chip" href="#/practice/${lec.id}">🎯 Lecture ${lec.n} Final Quiz (${D.questions.length} Qs)</a>` : ""}</nav>
      <article class="article" id="article">
        ${whole ? (D.summary ? `<div class="callout note"><div class="callout-title">📝 Lecture summary</div><p>${D.summary}</p></div>` : "")
            + subs.map((s, k) => `<section class="whole-sec ${k ? "whole-sub" : ""}" data-sec="${esc(s.id)}">${subHtml(s)}${qBlock(s)}${endNav(s, k)}</section>`).join("")
            + `<div class="lesson-nav lec-end">${prevLec ? `<a class="btn" href="#/learn/${prevLec.id}/${prevLec.subs[0].id}">← Lecture ${prevLec.n}</a>` : ""}
                ${lecHasQs ? `<a class="btn" href="#/practice/${lec.id}">🎯 Lecture ${lec.n} Final Quiz</a>` : ""}
                ${nextLec ? `<a class="btn primary" href="#/learn/${nextLec.id}/${nextLec.subs[0].id}">Lecture ${nextLec.n} · ${esc(nextLec.title)} →</a>` : ""}</div>`
          : `${subHtml(sub)}${qBlock(sub)}<div class="lesson-nav">
            ${prev ? `<a class="btn" href="${prev}" data-dir="prev">← Prev</a>` : ""}
            ${doneBtn(sub)}
            <a class="btn primary" href="${next}" id="btnNext" data-dir="next">✅ ${nextLabel}</a></div>`}
      </article>`;
    view.classList.toggle("learn-whole", whole);

    const art = $("#article");
    enhance(art, D);
    $$(".sub-qs", art).forEach((box) => {
      const strip = $(".qstrip", box), pos = $(".qs-pos", box), doneEl = $(".qs-done", box);
      /* answered count: separate from the scroll position so "Card 3 of 7" is never read as progress */
      const count = () => {
        const cs = $$(".qcard", strip), a = cs.filter((c) => { const st = $(".qstatus", c); return st && !/Unanswered/.test(st.textContent); }).length;
        doneEl.className = "qs-done" + (a === cs.length ? " all" : "");
        doneEl.textContent = a === cs.length ? `✅ All ${cs.length} answered` : `${a} / ${cs.length} answered`;
      };
      count();
      strip.addEventListener("click", () => setTimeout(count, 0));
      strip.addEventListener("keyup", (e) => { if (e.key === "Enter") setTimeout(count, 0); });
      const cards = $$(".qcard", strip);
      if (cards.length < 2) return;
      const step = () => (cards[1].offsetLeft - cards[0].offsetLeft) || strip.clientWidth;
      $$("[data-qs]", box).forEach((b) => (b.onclick = () => strip.scrollBy({ left: +b.dataset.qs * step(), behavior: "smooth" })));
    });
    $$(".sub-body", art).forEach((sb) => addSectionBookmarks(sb, "sec", lec, sb.dataset.sub));
    $$(".bm-sub", art).forEach((b) => (b.onclick = () => {
      const s = subs.find((x) => x.id === b.dataset.bmsub);
      const on = BM.toggle(`sub:${lec.id}/${s.id}`, { type: "sub", lec: lec.id, sub: s.id, title: s.title });
      b.classList.toggle("on", on); b.innerHTML = SH.BMI + (on ? " Bookmarked" : " Bookmark");
    }));
    $$("[data-dir]").forEach((a) => a.addEventListener("click", () => (navDir = a.dataset.dir)));
    const be = $("#btnExplain"), exps = $$("details.explain", art);
    exps.forEach((d) => d.addEventListener("toggle", () => { if (d.open) typeset(d); }));
    if (!exps.length) be.remove();
    else be.onclick = () => { const open = !exps.every((d) => d.open); exps.forEach((d) => { d.open = open; if (open) typeset(d); }); be.textContent = open ? "➖ Collapse all explanations" : "➕ Expand all explanations"; };

    /* completion: update buttons, chip ticks and the progress bar in place (no re-render, labs keep their state) */
    const setDone = (id, on) => {
      const k = lec.id + "/" + id; if (on) done[k] = true; else delete done[k];
      SH.store.set(K("done"), done); updateProgress();
      $$(`[data-done="${CSS.escape(id)}"]`, art).forEach((b) => { b.classList.toggle("on", on); b.textContent = on ? "✓ Completed (undo)" : "✓ Mark complete only"; });
      const c = $(`.chip[data-chip="${CSS.escape(id)}"]`, view); if (c) c.classList.toggle("done", on);
    };
    $$("[data-done]", art).forEach((b) => (b.onclick = () => setDone(b.dataset.done, !done[lec.id + "/" + b.dataset.done])));
    $$("[data-donelink]", art).forEach((a) => a.addEventListener("click", () => setDone(a.dataset.donelink, true)));
    if (!whole) {
      $("#btnNext").addEventListener("click", () => { done[lec.id + "/" + sub.id] = true; SH.store.set(K("done"), done); });
    }

    const nav = $(".sub-chips", view);
    const centerChip = (id, smooth) => {
      const c = $(`.chip[data-chip="${CSS.escape(id)}"]`, nav); if (!c) return;
      $$(".chip[data-chip]", nav).forEach((x) => x.classList.toggle("cur", x === c));
      nav.scrollTo({ left: c.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2, behavior: smooth ? "smooth" : "auto" });
    };
    centerChip(sub.id, false);

    if (!whole) {
      view._learn = { lec: lec.id, whole: false };
      $("#btnWhole").onclick = () => { wholeMode = true; SH.store.set("wholeLec", true); route(); };
      window.scrollTo({ top: 0 });
      if (secSlug) jumpToSection($(`.sub-body[data-sub="${CSS.escape(sub.id)}"]`, art) || art, secSlug.replace(/^~/, ""));
      return;
    }

    /* ---- whole-lecture mode ---- */
    const secs = $$(".whole-sec", art);
    const secOf = (id) => secs.find((x) => x.dataset.sec === id);
    let cur = sub.id;
    const setCur = (id) => {
      if (id === cur) return; cur = id;
      centerChip(id, true);
      SH.store.set(K("last"), { lec: lec.id, sub: id });
      history.replaceState(null, "", `#/learn/${lec.id}/${id}`);
    };
    const setHeadH = () => view.style.setProperty("--headH", ($("#topbar") ? $("#topbar").offsetHeight : 60) + "px");
    setHeadH();
    view._onScroll = () => {
      setHeadH();
      const off = topOffset() + 60; let id = secs[0].dataset.sec;
      for (const s of secs) { if (s.getBoundingClientRect().top - off <= 0) id = s.dataset.sec; else break; }
      setCur(id);
    };
    /* go to a sub-lesson (or one of its sections). Late layout shifts (fonts, maths, images) can move the target,
       so re-aim a couple of times unless the reader has started scrolling. */
    let moved = false;
    const stop = () => (moved = true);
    ["wheel", "touchstart", "keydown", "mousedown"].forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true }));
    const go = (id, slug, smooth) => {
      const s = secOf(id) || secs[0];
      moved = false;
      if (slug) { jumpToSection($(".sub-body", s), slug.replace(/^~/, "")); return; }
      const aim = () => { if (s === secs[0] && !id) window.scrollTo({ top: 0 }); else scrollToEl(s, false); };
      if (smooth) { scrollToEl(s, true); return; }
      aim(); [150, 500, 1200].forEach((t) => setTimeout(() => { if (!moved && view._learn && view._learn.go === go) aim(); }, t));
      cur = null; setCur(s.dataset.sec);
    };
    view._learn = { lec: lec.id, whole: true, go, cur: () => cur,
      step: (d) => { const k = subs.findIndex((x) => x.id === cur) + d; if (k >= 0 && k < subs.length) go(subs[k].id, null, true); } };
    $$(".chip[data-chip]", nav).forEach((c) => c.addEventListener("click", (e) => { e.preventDefault(); go(c.dataset.chip, null, true); }));
    $$("[data-donenext]", art).forEach((b) => (b.onclick = () => {
      setDone(b.dataset.donenext, true);
      const k = subs.findIndex((x) => x.id === b.dataset.donenext); if (subs[k + 1]) go(subs[k + 1].id, null, true);
    }));
    $("#btnWhole").onclick = $("#btnWhole2").onclick = () => { wholeMode = false; SH.store.set("wholeLec", false); history.replaceState(null, "", `#/learn/${lec.id}/${cur}`); route(); };
    if (fromTop || (i === 0 && !secSlug)) { window.scrollTo({ top: 0 }); cur = null; setCur(sub.id); }
    else go(sub.id, secSlug, false);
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
              <a class="btn ghost" href="#/learn/${cur.lec.id}/${cur.sub}">Open lesson ${esc(cur.sub || "")}</a>
              <button class="btn ghost ${BM.has("card:" + cur.key) ? "on" : ""}" id="fcBm" title="Bookmark this card">${SH.BMI}</button>`
            : `<button class="btn primary" id="fcShow">Show answer <kbd>Space</kbd></button>`}</div>`
          : `<div class="empty"><div class="big">🎉</div>Nothing due${filter !== "all" ? " in this lecture" : ""}. ${onlyDue ? 'Untick “Due only” to review everything.' : ""}</div>`}
      </div>`;
      $("#fcFilter").onchange = (e) => { filter = e.target.value; SH.store.set(K("cardFilter"), filter); build(); };
      $("#fcDue").onchange = (e) => { onlyDue = e.target.checked; SH.store.set(K("cardDue"), onlyDue); build(); };
      if ($("#fcShow")) $("#fcShow").onclick = () => { shown = true; paint(); };
      if ($("#fcAgain")) { $("#fcAgain").onclick = () => grade(false); $("#fcGood").onclick = () => grade(true); }
      if ($("#fcBm")) $("#fcBm").onclick = () => { BM.toggle("card:" + cur.key, { type: "card", lec: cur.lec.id, sub: cur.sub, cid: cur.id, title: stripTxt(cur.q).slice(0, 160) }); paint(); };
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

  /* ---------------- full review (route #/cheat, data: cheatsheet.html) ---------------- */
  async function viewCheat(cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading…</div>';
    await loadAll();
    /* course-level exam plan (content/<sid>/fullreview.html), if the course has one */
    let plan = "";
    if (S.fr) {
      const key = SID + "/_fullreview";
      if (!SH.data[key]) await new Promise((res) => { const sc = document.createElement("script"); sc.src = `subjects/${SID}/_fullreview.js?v=${S.fr}`; sc.onload = sc.onerror = res; document.head.appendChild(sc); });
      plan = SH.data[key] || "";
    }
    const W = (S.exam && S.exam.simWeights) || {}, CLO = (S.exam && S.exam.lecClo) || {};
    const hasW = Object.keys(W).length > 0;
    let order = hasW ? SH.store.get(K("frOrder"), "weight") : "lecture";
    const prio = (id) => { const w = W[id] || 0; return w >= 4 ? ["hot", "🔥 Top priority"] : w === 3 ? ["warm", "High priority"] : ["", "Lower priority"]; };
    const lecs = () => { const L = BUILT.filter((l) => SH.data[SID + "/" + l.id].cheatsheet); return order === "weight" ? L.slice().sort((a, b) => (W[b.id] || 0) - (W[a.id] || 0) || a.n - b.n) : L; };
    const render = () => {
      const L = lecs();
      view.innerHTML = `<div class="hero"><div><h1>📋 Full Review</h1><div class="muted">${plan ? "Exam plan first, then every formula, comparison table and must-know fact, lecture by lecture." : "Every formula, comparison table and must-know fact, lecture by lecture."}</div></div>
        <button class="btn no-print" onclick="window.print()">🖨 Print / save as PDF</button></div>
        ${plan ? `<section class="panel cheat-sec fr-plan" id="cheat-plan">${plan}</section>` : ""}
        <nav class="fr-nav no-print">${hasW ? `<span class="faint">Order:</span><button class="btn small ${order === "weight" ? "on" : ""}" data-ord="weight">By exam weight</button><button class="btn small ${order === "lecture" ? "on" : ""}" data-ord="lecture">By lecture</button><span class="fr-sep"></span>` : ""}
          ${plan ? `<a class="chip" href="#cheat-plan" data-jump="cheat-plan">🎯 Exam plan</a>` : ""}${L.map((l) => `<a class="chip" href="#cheat-${l.id}" data-jump="cheat-${l.id}">${hasW && prio(l.id)[0] === "hot" ? "🔥 " : ""}L${l.n}</a>`).join("")}</nav>
        ${L.map((l) => { const D = SH.data[SID + "/" + l.id], p = prio(l.id), clo = CLO[l.id] || [];
          return `<section class="panel cheat-sec" id="cheat-${l.id}"><h2>Lecture ${l.n} · ${esc(D.title)}</h2>
            ${hasW || clo.length ? `<div class="fr-tags">${hasW ? `<span class="badge ${p[0]}">${p[1]}</span>` : ""}${clo.map((c) => `<span class="badge">${esc(c)}</span>`).join("")}
              <a class="btn small no-print" href="#/learn/${l.id}/${l.subs[0].id}">📖 Lessons</a>${l.rv ? `<a class="btn small no-print" href="#/review/${l.id}">⚡ Chapter review</a>` : ""}${l.qs ? `<a class="btn small no-print" href="#/practice/${l.id}">🎯 Final quiz</a>` : ""}</div>` : ""}
            ${D.cheatsheet}</section>`; }).join("")}`;
      enhance(view, null);
      $$("[data-ord]", view).forEach((b) => (b.onclick = () => { order = b.dataset.ord; SH.store.set(K("frOrder"), order); render(); }));
      const tb = $("#topbar"); view.style.setProperty("--headH", (tb ? tb.offsetHeight : 60) + "px");
      $$("[data-jump]", view).forEach((a) => (a.onclick = (e) => {
        e.preventDefault(); const t = document.getElementById(a.dataset.jump), nv = $(".fr-nav", view); if (!t) return;
        window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - (tb ? tb.offsetHeight : 0) - (nv ? nv.offsetHeight : 0) - 10, behavior: "smooth" });
      }));
    };
    render();
  }

  /* ---------------- chapter review ---------------- */
  async function viewReview(lecId, cls, secSlug) {
    const RV = BUILT.filter((l) => l.rv);
    view.className = cls; view.innerHTML = '<div class="empty">Loading…</div>';
    const allMode = lecId === "all";
    const lec = allMode ? null : RV.find((l) => l.id === lecId) || RV.find((l) => l.id === SH.store.get(K("lastRv"))) || RV[0];
    if (lec) SH.store.set(K("lastRv"), lec.id);
    const list = allMode ? RV : [lec];
    await Promise.all(list.map((l) => loadLecture(l.id)));
    const chips = `<nav class="sub-chips">${RV.map((l) => `<a class="chip ${lec && l.id === lec.id ? "cur" : ""}" href="#/review/${l.id}">L${l.n} ${esc(l.title)}</a>`).join("")}
      <a class="chip ${allMode ? "cur" : ""}" href="#/review/all">📜 All chapters on one page</a></nav>`;
    const block = (l) => { const D = SH.data[SID + "/" + l.id];
      return `<section class="review-sec" data-lec="${l.id}"><div class="crumb">Lecture ${l.n} · chapter review</div><h2 class="sub-title">⚡ ${esc(D.title)}</h2>${D.review}
        <div class="row no-print" style="margin-top:1.2rem"><a class="btn small" href="#/learn/${l.id}/${l.subs[0].id}">📖 Full lessons</a>${l.qs ? `<a class="btn small" href="#/practice/${l.id}">🎯 ${l.qs} practice questions</a>` : ""}</div></section>`; };
    view.innerHTML = `<div class="lesson-head"><div><div class="crumb">${esc(S.code || "")} · Chapter review</div><h1 style="margin:.1em 0 0">${allMode ? "⚡ All chapter reviews" : `⚡ Lecture ${lec.n} review`}</h1></div><span class="spacer"></span>
        <button class="btn small no-print" onclick="window.print()">🖨 Print / save as PDF</button></div>
      ${chips}<article class="article review" id="article">${list.map(block).join("")}</article>`;
    enhance($("#article"), null);
    $$(".review-sec", $("#article")).forEach((sec) => addSectionBookmarks(sec, "rsec", BUILT.find((l) => l.id === sec.dataset.lec)));
    const chip = $(".chip.cur"); if (chip) chip.scrollIntoView({ block: "nearest", inline: "center" });
    window.scrollTo({ top: 0 });
    if (secSlug) jumpToSection($("#article"), secSlug.replace(/^~/, ""));
  }

  /* ---------------- bookmarks ---------------- */
  const BM_TYPES = { sub: "📖 Sub-lessons", sec: "§ Lesson sections", rsec: "⚡ Review sections", q: "❓ Questions", card: "🔑 Flashcards" };
  async function viewBookmarks(cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading…</div>';
    await loadAll();
    let filt = SH.store.get(K("bmFilter"), "all");
    const lecOf = (id) => BUILT.find((l) => l.id === id);
    function hrefOf(b) {
      if (b.type === "sub") return `#/learn/${b.lec}/${b.sub}`;
      if (b.type === "sec") return `#/learn/${b.lec}/${b.sub}/~${b.slug}`;
      if (b.type === "rsec") return `#/review/${b.lec}/~${b.slug}`;
      return `#/learn/${b.lec}/${b.sub}`;
    }
    function paint() {
      const all = Object.values(BM.all()).filter((b) => lecOf(b.lec));
      const counts = {}; all.forEach((b) => (counts[b.type] = (counts[b.type] || 0) + 1));
      const items = all.filter((b) => filt === "all" || b.type === filt)
        .sort((a, b) => (lecOf(a.lec).n - lecOf(b.lec).n) || String(a.sub || "").localeCompare(String(b.sub || ""), undefined, { numeric: true }) || a.t - b.t);
      let n = 0;
      const row = (b) => {
        const l = lecOf(b.lec), D = SH.data[SID + "/" + l.id];
        const rm = `<button class="btn small ghost" data-rm="${esc(b.k)}" title="Remove bookmark">✕</button>`;
        if (b.type === "q") {
          const q = (D.questions || []).find((x) => x.id === b.qid);
          if (!q) return `<div class="bm-item"><span class="faint">Question no longer exists</span><span class="spacer"></span>${rm}</div>`;
          return SH.quiz.html(q, ++n, { showWhere: whereOf({ l, D, q }) });
        }
        if (b.type === "card") {
          const c = (D.cards || []).find((x) => x.id === b.cid);
          if (!c) return `<div class="bm-item"><span class="faint">Card no longer exists</span><span class="spacer"></span>${rm}</div>`;
          return `<div class="bm-item"><div class="bm-main"><div class="bm-where">Lecture ${l.n} · ${esc(c.sub || "")} · 🔑 key fact</div><div class="bm-t">${c.q}</div>
            <details class="reveal"><summary>Show answer</summary><div>${c.a}</div></details></div>${rm}</div>`;
        }
        const s = D.sublessons.find((x) => x.id === b.sub);
        const where = b.type === "rsec" ? `Lecture ${l.n} · chapter review` : `Lecture ${l.n} · ${esc(b.sub)} ${s ? esc(s.title) : ""}`;
        const ttl = b.type === "sub" ? `${esc(b.sub)} · ${esc(b.title)}` : esc(b.title);
        return `<div class="bm-item"><div class="bm-main"><div class="bm-where">${BM_TYPES[b.type].split(" ")[0]} ${where}</div><a class="bm-t" href="${hrefOf(b)}">${ttl}</a></div>
          <a class="btn small" href="${hrefOf(b)}">Open →</a>${rm}</div>`;
      };
      const opt = (v, t) => `<option value="${v}" ${filt === v ? "selected" : ""}>${t}</option>`;
      view.innerHTML = `<div class="hero"><div><h1>${SH.BMI} Bookmarks</h1><div class="muted">${all.length} saved in ${esc(S.name)}. Use the bookmark buttons on sub-lessons, section headings, questions and flashcards.</div></div>
        ${all.length ? `<div class="row no-print"><select id="bmF" class="btn">${opt("all", "Everything")}${Object.entries(BM_TYPES).map(([k, v]) => opt(k, `${v} (${counts[k] || 0})`)).join("")}</select>
          <button class="btn small ghost" id="bmClear">Clear all</button></div>` : ""}</div>
        ${items.length ? `<div class="bm-list">${items.map((b) => row(b)).join("")}</div>`
          : `<div class="empty"><div class="big">${SH.BMI}</div>${all.length ? "Nothing of this type saved." : "No bookmarks yet. Tap the bookmark icon next to a sub-lesson, a section heading, a question or a flashcard to save it here."}</div>`}`;
      const f = $("#bmF"); if (f) f.onchange = (e) => { filt = e.target.value; SH.store.set(K("bmFilter"), filt); paint(); };
      const c = $("#bmClear"); if (c) c.onclick = () => { if (confirm("Remove all " + all.length + " bookmarks for " + S.name + "?")) { SH.store.del(K("bm")); updateBmCount(); paint(); } };
      $$("[data-rm]", view).forEach((b) => (b.onclick = () => { const B = BM.all(); delete B[b.dataset.rm]; SH.store.set(K("bm"), B); updateBmCount(); paint(); }));
      enhance(view, null);
    }
    paint();
  }

  /* ---------------- questions: practice bank & simulator ---------------- */
  const qRank = (q) => { const s = q.src || "gen"; return s.startsWith("past:") ? 0 : s.startsWith("twin:") ? 1 : s.startsWith("old:") ? 3 : 2; };
  const QTYPES = { mcq: "MCQ", tf: "True / False", blank: "Fill in the blank", code: "Fill in the code", essay: "Descriptive", calc: "Calculation" };
  function allQuestions() {
    const out = [];
    BUILT.forEach((l) => { const D = SH.data[SID + "/" + l.id]; (D.questions || []).forEach((q) => out.push({ q, l, D })); });
    return out;
  }
  const whereOf = ({ l, D, q }) => { const s = D.sublessons.find((x) => x.id === q.sub); return `Lecture ${l.n} · <a href="#/learn/${l.id}/${q.sub}">${esc(q.sub)} ${s ? esc(s.title) : ""}</a>`; };
  SH.quiz && SH.quiz.bind(view, SID, () => { if (parse().mode === "sim" && sim && sim.done) paintSimResults(); else updateQStats(); });
  function updateQStats() { const el = $("#qstats"); if (el && el._calc) el.innerHTML = el._calc(); }

  async function viewPractice(lecId, subId, cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading questions…</div>';
    await loadAll();
    const f = Object.assign({ lec: "all", type: "all", src: "all", status: "all" }, SH.store.get(K("pf"), {}));
    if (lecId) f.lec = lecId;
    const sub = subId || null;
    let shown = 20;
    const lec = BUILT.find((l) => l.id === f.lec);
    const nextLec = lec ? BUILT[BUILT.indexOf(lec) + 1] : null;
    const prevLec = lec ? BUILT[BUILT.indexOf(lec) - 1] : null;
    const nextHref = nextLec ? `#/learn/${nextLec.id}/${nextLec.subs[0].id}` : "#/sim";
    const nextLabel = nextLec ? `Next: Lecture ${nextLec.n} · ${esc(nextLec.title)} →` : "🎯 Final exam simulator →";
    function lecNav() {
      if (!lec) return "";
      const back = sub ? `<a class="btn" href="#/practice/${lec.id}">← All Lecture ${lec.n} questions</a>`
        : prevLec && prevLec.qs ? `<a class="btn" href="#/practice/${prevLec.id}">← Lecture ${prevLec.n} quiz</a>` : "";
      return `<div class="lesson-nav no-print">${back}
        <a class="btn" href="#/learn/${lec.id}/${lec.subs[0].id}">📖 Lecture ${lec.n} lessons</a>
        ${lec.rv ? `<a class="btn" href="#/review/${lec.id}">⚡ Lecture ${lec.n} review</a>` : ""}
        <span class="spacer"></span><a class="btn primary" href="${nextHref}">${nextLabel}</a></div>`;
    }
    function list() {
      const A = SH.quiz.answers(), F = SH.quiz.flags();
      return allQuestions().filter(({ q, l }) =>
        (f.lec === "all" || l.id === f.lec) && (!sub || q.sub === sub) && (f.type === "all" || q.type === f.type) &&
        (f.src === "all" || (q.src || "gen").startsWith(f.src)) &&
        (f.status === "all" || (f.status === "new" && !A[q.id]) || (f.status === "wrong" && A[q.id] && A[q.id].ok === false) || (f.status === "flag" && F[q.id]))
      ).sort((a, b) => (a.l.n - b.l.n) || a.q.sub.localeCompare(b.q.sub, undefined, { numeric: true }) || (qRank(a.q) - qRank(b.q)));
    }
    function paint() {
      const items = list();
      const opt = (k, v, t) => `<option value="${v}" ${f[k] === v ? "selected" : ""}>${t}</option>`;
      view.innerHTML = `<div class="hero"><div><div class="crumb">${lec ? "Lecture " + lec.n + " · " + esc(lec.title) : esc(S.name)}</div>
          <h1>${lec ? `🎯 Lecture ${lec.n} mastery exam${sub ? " · " + esc(sub) : ""}` : "🔥 Practice bank"}</h1></div>
          <div class="row"><span class="muted" id="qstats"></span>
          <button class="btn small" id="qReset">↺ Reset answers in this list</button>
          ${lec && !sub ? `<a class="btn small primary no-print" href="${nextHref}">${nextLec ? `Next lecture (${nextLec.n}) →` : "Exam simulator →"}</a>` : ""}</div></div>
        <div class="filters no-print">
          <select id="fLec">${opt("lec", "all", "All lectures")}${BUILT.filter((l) => l.qs).map((l) => opt("lec", l.id, `Lecture ${l.n}: ${esc(l.title)} (${l.qs})`)).join("")}</select>
          <select id="fType">${opt("type", "all", "All formats")}${Object.entries(QTYPES).map(([k, v]) => opt("type", k, v)).join("")}</select>
          <select id="fSrc">${opt("src", "all", "All sources")}${opt("src", "past", "📜 Past finals only")}${opt("src", "twin", "🔁 Exam twins only")}${opt("src", "gen", "✏️ Practice only")}${opt("src", "old", "⚠️ Older-syllabus only")}</select>
          <select id="fStatus">${opt("status", "all", "Any status")}${opt("status", "new", "Unanswered")}${opt("status", "wrong", "Got wrong")}${opt("status", "flag", "🚩 Flagged")}</select>
          ${sub ? `<a class="btn small" href="#/practice/${f.lec}">✕ Only ${esc(sub)} — show whole lecture</a>` : ""}
          <span class="faint" style="font-size:.85rem">${items.length} question${items.length === 1 ? "" : "s"} · click an option again to undo</span></div>
        ${items.length ? `<div class="qlist">${items.slice(0, shown).map((it, k) => SH.quiz.html(it.q, k + 1, { showWhere: whereOf(it) })).join("")}</div>
          ${items.length > shown ? `<div style="text-align:center;margin-top:1.2rem"><button class="btn" id="qMore">Show ${Math.min(20, items.length - shown)} more (${items.length - shown} left)</button></div>` : ""}`
          : '<div class="empty"><div class="big">🎉</div>No questions match these filters.</div>'}
        ${lecNav()}`;
      const stats = $("#qstats");
      stats._calc = () => { const A = SH.quiz.answers(); const done = items.filter((it) => A[it.q.id]); const ok = done.filter((it) => A[it.q.id].ok === true).length; return `${done.length}/${items.length} answered · ${ok} correct`; };
      updateQStats();
      const save = () => SH.store.set(K("pf"), { type: f.type, src: f.src, status: f.status });
      $("#fLec").onchange = (e) => { location.hash = e.target.value === "all" ? "#/practice" : "#/practice/" + e.target.value; };
      $("#fType").onchange = (e) => { f.type = e.target.value; save(); shown = 20; paint(); };
      $("#fSrc").onchange = (e) => { f.src = e.target.value; save(); shown = 20; paint(); };
      $("#fStatus").onchange = (e) => { f.status = e.target.value; save(); shown = 20; paint(); };
      $("#qReset").onclick = () => { if (confirm("Clear your answers for the " + items.length + " questions in this list?")) { SH.quiz.clear(items.map((it) => it.q.id)); paint(); } };
      const more = $("#qMore"); if (more) more.onclick = () => { shown += 20; paint(); };
      enhance(view, null);
    }
    paint();
  }

  /* exam simulator */
  let sim = null, simTimer = null;
  async function viewSim(cls) {
    view.className = cls; view.innerHTML = '<div class="empty">Loading…</div>';
    await loadAll();
    if (sim && !sim.done && sim.endAt > Date.now()) return paintSim();
    if (sim && sim.done) return paintSim();
    const pool = allQuestions().filter((it) => it.l.inExam !== false && !(it.q.src || "").startsWith("old:"));
    const have = (t) => pool.filter((it) => it.q.type === t).length;
    /* four separate groups: auto-marked objective, fill in the code, calculation, and self-marked descriptive */
    const saved = SH.store.get(K("simcfg"), {});
    const cfg = Object.assign({ obj: 15, code: have("code") ? 3 : 0, calc: have("calc") ? 2 : 0, essay: have("essay") ? 3 : 0, min: 75, prefer: true }, saved);
    if (saved.desc != null && saved.essay == null) { cfg.essay = Math.min(saved.desc, have("essay")); }
    const W = (S.exam && S.exam.simWeights) || {};
    view.innerHTML = `<div class="hero"><div><h1>🎯 Exam simulator</h1><div class="muted">A fresh mock final drawn from ${pool.length} questions, weighted by the blueprint marks per chapter. Answers stay hidden until you submit.</div></div></div>
      <div class="panel"><div class="sim-form">
        <label>Objective questions (MCQ / T-F / blank)<input type="number" id="sObj" min="0" max="60" value="${cfg.obj}"></label>
        ${have("code") ? `<label>Fill in the code (auto-marked)<input type="number" id="sCode" min="0" max="20" value="${cfg.code}"></label>` : ""}
        ${have("calc") ? `<label>Calculation questions (auto-marked)<input type="number" id="sCalc" min="0" max="20" value="${cfg.calc}"></label>` : ""}
        ${have("essay") ? `<label>Descriptive questions (you mark them)<input type="number" id="sEssay" min="0" max="20" value="${cfg.essay}"></label>` : ""}
        <label>Time limit (minutes)<input type="number" id="sMin" min="5" max="240" value="${cfg.min}"></label>
        <label>Question sources<select id="sPref"><option value="1" ${cfg.prefer ? "selected" : ""}>Prefer past finals & exam twins</option><option value="0" ${cfg.prefer ? "" : "selected"}>Mix everything evenly</option></select></label>
      </div>
      ${Object.keys(W).length ? `<div class="faint" style="font-size:.85rem">Chapter weights (blueprint marks): ${BUILT.filter((l) => W[l.id]).map((l) => `Lecture ${l.n} = ${W[l.id]}`).join(" · ")}</div>` : ""}
      <div style="margin-top:1rem"><button class="btn primary" id="sStart">▶ Start the exam</button></div></div>`;
    $("#sStart").onclick = () => {
      const num = (id) => ($(id) ? +$(id).value || 0 : 0);
      const c = { obj: num("#sObj"), code: num("#sCode"), calc: num("#sCalc"), essay: num("#sEssay"), min: +$("#sMin").value || 60, prefer: $("#sPref").value === "1" };
      SH.store.set(K("simcfg"), c);
      const pick = (types, n) => {
        const cand = pool.filter((it) => types.includes(it.q.type));
        const byLec = {}; cand.forEach((it) => (byLec[it.l.id] = byLec[it.l.id] || []).push(it));
        const lecs = Object.keys(byLec); if (!lecs.length || !n) return [];
        const w = lecs.map((id) => W[id] || 1), tot = w.reduce((a, b) => a + b, 0);
        let alloc = lecs.map((id, k) => ({ id, exact: (n * w[k]) / tot }));
        alloc.forEach((a) => (a.n = Math.min(Math.floor(a.exact), byLec[a.id].length)));
        let left = n - alloc.reduce((a, b) => a + b.n, 0);
        alloc.sort((a, b) => (b.exact - Math.floor(b.exact)) - (a.exact - Math.floor(a.exact)));
        for (let guard = 0; left > 0 && guard < 500; guard++) { const a = alloc[guard % alloc.length]; if (a.n < byLec[a.id].length) { a.n++; left--; } }
        const out = [];
        alloc.forEach((a) => {
          const arr = labUtil.shuffle(byLec[a.id]).sort((x, y) => c.prefer ? (qRank(x.q) > 1 ? 1 : 0) - (qRank(y.q) > 1 ? 1 : 0) : 0);
          out.push(...arr.slice(0, a.n));
        });
        return out.sort((x, y) => x.l.n - y.l.n);
      };
      const items = [...pick(["mcq", "tf", "blank"], c.obj), ...pick(["code"], c.code), ...pick(["calc"], c.calc), ...pick(["essay"], c.essay)];
      SH.store.del(SID + ":sim");
      sim = { items, endAt: Date.now() + c.min * 60000, min: c.min, done: false };
      paintSim();
    };
  }
  function fmtT(ms) { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; }
  function paintSim() {
    SH.quiz.useStore(SID + ":sim", !sim.done);
    view.innerHTML = `<div class="sim-bar no-print">${sim.done ? `<b>📊 Results</b>` : `<span class="sim-timer" id="sTime">${fmtT(sim.endAt - Date.now())}</span><span class="muted" id="sProg"></span>`}
        <span class="spacer"></span>${sim.done ? `<button class="btn" id="sNew">↺ New exam</button>` : `<button class="btn" id="sQuit">✕ Abandon</button><button class="btn primary" id="sSubmit">Submit exam</button>`}</div>
      <div id="sRes"></div>
      <div class="qlist">${(() => { const grp = (t) => (["mcq", "tf", "blank"].includes(t) ? 0 : t === "code" ? 1 : t === "calc" ? 2 : 3);
        const NAMES = ["Objective (MCQ / True-False / blank)", "Fill in the code", "Calculation", "Descriptive (you mark these against the rubric after submitting)"];
        let last = -1, part = 0;
        return sim.items.map((it, k) => { const g = grp(it.q.type); const head = g !== last ? `<h2 class="sim-part">Part ${"ABCD"[part++]} · ${NAMES[g]}</h2>` : ""; last = g;
          return head + SH.quiz.html(it.q, k + 1, { showWhere: sim.done ? whereOf(it) : `Lecture ${it.l.n}` }); }).join(""); })()}</div>`;
    enhance(view, null);
    const prog = () => { const A = SH.quiz.answers(); const el = $("#sProg"); if (el) el.textContent = `${sim.items.filter((it) => A[it.q.id]).length}/${sim.items.length} answered`; };
    if (!sim.done) {
      prog(); view.addEventListener("click", prog); view.addEventListener("input", prog);
      clearInterval(simTimer);
      simTimer = setInterval(() => { const el = $("#sTime"); const left = sim.endAt - Date.now(); if (el) { el.textContent = fmtT(left); el.classList.toggle("low", left < 5 * 60000); } if (left <= 0) submitSim(); }, 1000);
      $("#sSubmit").onclick = () => { const A = SH.quiz.answers(); const n = sim.items.filter((it) => !A[it.q.id] && it.q.type !== "essay").length; if (!n || confirm(n + " objective question(s) unanswered. Submit anyway?")) submitSim(); };
      $("#sQuit").onclick = () => { if (confirm("Abandon this exam?")) { sim = null; clearInterval(simTimer); route(); } };
    } else {
      $("#sNew").onclick = () => { sim = null; route(); };
      paintSimResults();
    }
  }
  function submitSim() {
    clearInterval(simTimer); simTimer = null;
    const A = SH.quiz.answers();
    sim.items.forEach((it) => { if (it.q.type === "essay" && !A[it.q.id]) A[it.q.id] = { ok: null, got: [], score: 0, t: Date.now() }; });
    SH.store.set(SID + ":sim", A);
    sim.done = true; window.scrollTo({ top: 0 }); paintSim();
  }
  function paintSimResults() {
    const el = $("#sRes"); if (!el || !sim) return;
    const by = {}; let got = 0, max = 0;
    sim.items.forEach((it) => { const s = SH.quiz.score(it.q); got += s.got; max += s.max; const b = (by[it.l.id] = by[it.l.id] || { l: it.l, got: 0, max: 0 }); b.got += s.got; b.max += s.max; });
    const pct = max ? Math.round((100 * got) / max) : 0;
    const essays = sim.items.filter((it) => it.q.type === "essay").length;
    const GROUPS = [["Objective (MCQ / T-F / blank)", ["mcq", "tf", "blank"]], ["Fill in the code", ["code"]], ["Calculation", ["calc"]], ["Descriptive (self-marked)", ["essay"]]];
    const groupRows = GROUPS.map(([name, ts]) => { const its = sim.items.filter((it) => ts.includes(it.q.type)); if (!its.length) return "";
      let g = 0, m = 0; its.forEach((it) => { const sc = SH.quiz.score(it.q); g += sc.got; m += sc.max; }); const p = m ? Math.round((100 * g) / m) : 0;
      return `<div class="res-row"><span>${name} · ${its.length} q</span><div class="bar"><i style="width:${p}%;${p < 60 ? "background:var(--hot)" : ""}"></i></div><span>${+g.toFixed(2)}/${m}</span></div>`; }).join("");
    el.innerHTML = `<div class="panel" style="margin-bottom:1.4rem"><div class="row" style="align-items:baseline;gap:1rem"><div class="countdown">${pct}%</div><div class="muted">${+got.toFixed(2)} / ${max} marks${essays ? ` · tick the marking points on the ${essays} descriptive answer${essays > 1 ? "s" : ""} below to update your score` : ""}</div></div>
      <div style="margin-top:.8rem"><div class="faint" style="font-size:.85rem;margin-bottom:.2rem">By question type</div>${groupRows}</div>
      <div style="margin-top:.8rem"><div class="faint" style="font-size:.85rem;margin-bottom:.2rem">By lecture</div>${Object.values(by).sort((a, b) => a.l.n - b.l.n).map((b) => { const p = b.max ? Math.round((100 * b.got) / b.max) : 0;
        return `<div class="res-row"><span>Lecture ${b.l.n}: ${esc(b.l.title)}</span><div class="bar"><i style="width:${p}%;${p < 60 ? "background:var(--hot)" : ""}"></i></div><span>${p}% ${p < 60 ? `<a href="#/practice/${b.l.id}" title="Practise this lecture">→</a>` : ""}</span></div>`; }).join("")}</div></div>`;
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
      (D.questions || []).forEach((q) => index.push({ title: "❓ " + strip(q.q).slice(0, 110), sub: `Question · Lecture ${l.n} · ${q.sub}`, text: strip((q.options || []).map((o) => o.t).join(" ") + " " + (q.e || "")), href: `#/practice/${l.id}/${q.sub}` }));
      (D.cards || []).forEach((c) => index.push({ title: "🔑 " + strip(c.q), sub: `Key fact · Lecture ${l.n}`, text: strip(c.a), href: `#/learn/${l.id}/${c.sub}` }));
      if (D.review) index.push({ title: `⚡ Lecture ${l.n} chapter review`, sub: `Review · ${D.title}`, text: strip(D.review), href: `#/review/${l.id}` });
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
    if (parse().mode === "learn" && view._learn && view._learn.whole) {
      if (e.key === "ArrowRight") view._learn.step(1);
      if (e.key === "ArrowLeft") view._learn.step(-1);
      return;
    }
    if (parse().mode === "learn") {
      if (e.key === "ArrowRight") { const a = $("#btnNext"); if (a) { navDir = "next"; location.hash = a.getAttribute("href").slice(1); } }
      if (e.key === "ArrowLeft") { const a = $('[data-dir="prev"]'); if (a) { navDir = "prev"; location.hash = a.getAttribute("href").slice(1); } }
    }
  });

  route();
})();
