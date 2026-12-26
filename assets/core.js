/* Study Hub — shared helpers (home + subject pages) */
(function () {
  const SH = (window.SH = window.SH || {});
  SH.data = window.SH_DATA = window.SH_DATA || {};
  const PFX = "studyhub:";

  SH.store = {
    get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(PFX + k); } catch (e) {} },
    keys() { try { return Object.keys(localStorage).filter((k) => k.startsWith(PFX)).map((k) => k.slice(PFX.length)); } catch (e) { return []; } },
  };

  /* themes: dark (default), light, simple (white, slide-like: one accent colour, flat, no emojis; code keeps its colours) */
  const THEMES = ["dark", "light", "simple", "simple-dark"];
  const PLAIN = (t) => t === "simple" || t === "simple-dark";
  const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3]/gu;
  const LABEL = { btnBm: "Bookmarks", btnLectures: "Lectures ▾" };
  function stripText(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) =>
      n.parentElement && n.parentElement.closest("pre, code, textarea, script, style, .keep-emoji") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => { if (EMOJI.test(n.nodeValue)) { EMOJI.lastIndex = 0; n.nodeValue = n.nodeValue.replace(EMOJI, "").replace(/^\s+(?=\S)/, (m) => (n.previousSibling ? " " : "")).replace(/ {2,}/g, " "); } EMOJI.lastIndex = 0; });
    const els = root.querySelectorAll ? root.querySelectorAll("button, a.btn, .qbm, .qflag, [placeholder]") : [];
    els.forEach((el) => {
      if (el.placeholder && EMOJI.test(el.placeholder)) { EMOJI.lastIndex = 0; el.placeholder = el.placeholder.replace(EMOJI, "").trim(); }
      EMOJI.lastIndex = 0;
      if ((el.tagName === "BUTTON" || el.tagName === "A") && !el.textContent.trim() && !el.querySelector("svg, img, input")) {
        const t = LABEL[el.id] || (el.classList.contains("qbm") ? "Save" : el.classList.contains("qflag") ? "Flag" : (el.getAttribute("title") || "").split(/[\s—-]/)[0]);
        if (t) el.insertBefore(document.createTextNode(t), el.firstChild);
      }
    });
  }
  let obs = null;
  function plainMode(on) {
    if (!on) { if (obs) { obs.disconnect(); obs = null; } return; }
    const go = () => { stripText(document.body); if (!obs) { obs = new MutationObserver((ms) => { obs.disconnect(); ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) stripText(n); else if (n.nodeType === 3 && n.parentElement) stripText(n.parentElement); })); obs.observe(document.body, { childList: true, subtree: true }); }); obs.observe(document.body, { childList: true, subtree: true }); } };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  }
  SH.theme = {
    get() { let t = SH.store.get("theme", "dark"); if (t === "paper") t = "simple"; return THEMES.includes(t) ? t : "dark"; },
    init() {
      const t = SH.theme.get(), h = document.documentElement;
      const dk = t === "dark" || t === "simple-dark";
      h.classList.toggle("dark", dk);
      h.classList.toggle("light", !dk);
      h.classList.toggle("simple", PLAIN(t));
      h.classList.remove("paper");
      const sel = document.getElementById("themeSel"); if (sel) sel.value = t;
      plainMode(PLAIN(t));
    },
    set(t) {
      const was = SH.theme.get();
      SH.store.set("theme", THEMES.includes(t) ? t : "dark");
      if (PLAIN(was) && !PLAIN(t)) { location.reload(); return; }   /* bring the emojis back */
      SH.theme.init();
    },
    toggle() { const t = SH.theme.get(); SH.theme.set(THEMES[(THEMES.indexOf(t) + 1) % THEMES.length]); },
    bind() { const sel = document.getElementById("themeSel"); if (!sel) return; sel.value = SH.theme.get(); sel.onchange = () => SH.theme.set(sel.value); },
  };
  SH.theme.init();

  SH.BMI = '<svg class="bmi" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 2h11.6c.66 0 1.2.54 1.2 1.2v17.6c0 .8-1.03 1.12-1.48.46l-4.96-7.3a.68.68 0 0 0-1.12 0l-4.96 7.3c-.45.66-1.48.34-1.48-.46V3.2C5 2.54 5.54 2 6.2 2z"/></svg>';
  SH.manifest = window.SH_MANIFEST || { subjects: [] };
  SH.subject = (id) => SH.manifest.subjects.find((s) => s.id === id);

  SH.progress = function (s) {
    const done = SH.store.get(s.id + ":done", {});
    let total = 0, n = 0;
    s.lectures.forEach((l) => {
      if (!l.built) return;
      l.subs.forEach((x) => { total++; if (done[l.id + "/" + x.id]) n++; });
    });
    return { n, total, pct: total ? Math.round((100 * n) / total) : 0 };
  };

  SH.cardsDue = function (s) {
    const st = SH.store.get(s.id + ":cards", {});
    const now = Date.now();
    let due = 0, total = 0;
    s.lectures.forEach((l) => {
      if (!l.built) return;
      (l.cards || []).forEach((id) => { total++; const c = st[l.id + ":" + id]; if (!c || c.due <= now) due++; });
    });
    return { due, total };
  };

  SH.daysUntil = function (d) {
    if (!d) return null;
    const t = new Date(d + "T00:00:00");
    const now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((t - now) / 86400000);
  };
  SH.examAt = function (s) {
    if (!s || !s.examDate) return null;
    const time = s.examTime || "09:00";
    const tz = s.examTz || "+03:00";
    return new Date(`${s.examDate}T${time}:00${tz}`);
  };
  SH.msUntil = (s) => { const d = SH.examAt(s); return d ? d.getTime() - Date.now() : null; };
  SH.fmtTime = function (s) {
    if (!s || !s.examTime) return "";
    const [hh, mm] = s.examTime.split(":").map(Number);
    const ap = hh >= 12 ? "PM" : "AM";
    const h12 = hh % 12 || 12;
    return `${h12}:${String(mm || 0).padStart(2, "0")} ${ap} KSA`;
  };
  SH.fmtCountdown = function (ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };
  SH.whenText = function (d) {
    const n = SH.daysUntil(d);
    if (n == null) return "Date not set";
    if (n < 0) return "Exam done";
    if (n === 0) return "Exam today";
    if (n === 1) return "Tomorrow";
    return n + " days left";
  };
  SH.fmtDate = (d) => d ? new Date(d + "T00:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) : "—";
  SH.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Live update checker for GitHub Pages (polls subjects/version.json without affecting localStorage progress) */
  (function initUpdateNotifier() {
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    const curV = SH.manifest && (SH.manifest.v || SH.manifest.built);
    if (!curV) return;
    let dismissedV = null, lastCheck = 0;

    function showToast(newV) {
      if (dismissedV === newV || document.getElementById("updateToast")) return;
      const el = document.createElement("div");
      el.id = "updateToast";
      el.className = "update-toast no-print";
      el.setAttribute("role", "status");
      el.innerHTML = `<span class="ut-msg"><b>✨ Study Hub updated</b><small>New content or fixes are ready. Your progress is safe.</small></span>` +
        `<button class="btn small primary" id="utRefresh">↻ Refresh</button>` +
        `<button class="btn small ghost" id="utDismiss" title="Dismiss" aria-label="Dismiss">✕</button>`;
      document.body.appendChild(el);
      el.querySelector("#utRefresh").onclick = () => {
        const u = new URL(location.href);
        u.searchParams.set("_u", newV);
        location.replace(u.toString());
      };
      el.querySelector("#utDismiss").onclick = () => { dismissedV = newV; el.remove(); };
    }

    async function check() {
      const now = Date.now();
      if (now - lastCheck < 15000) return;
      lastCheck = now;
      try {
        const res = await fetch("subjects/version.json?t=" + now, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const remoteV = data && (data.v || data.built);
        if (remoteV && remoteV !== curV) showToast(remoteV);
      } catch (e) {}
    }

    // Strip temporary cache-busting query param after reload so URLs stay clean
    try {
      const u = new URL(location.href);
      if (u.searchParams.has("_u")) { u.searchParams.delete("_u"); history.replaceState(null, "", u.pathname + u.search + u.hash); }
    } catch (e) {}

    setInterval(() => { if (!document.hidden) check(); }, 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
    window.addEventListener("DOMContentLoaded", () => setTimeout(check, 8000));
  })();
})();
