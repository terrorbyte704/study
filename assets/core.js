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

  SH.theme = {
    init() {
      const t = SH.store.get("theme", "dark");
      document.documentElement.classList.toggle("dark", t === "dark");
      document.documentElement.classList.toggle("light", t !== "dark");
    },
    toggle() {
      SH.store.set("theme", document.documentElement.classList.contains("dark") ? "light" : "dark");
      SH.theme.init();
    },
  };
  SH.theme.init();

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
})();
