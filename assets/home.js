/* Study Hub — home page */
(function () {
  const SH = window.SH, esc = SH.esc;
  const root = document.getElementById("subjects");
  const subjects = SH.manifest.subjects.slice().sort((a, b) => {
    const da = SH.daysUntil(a.examDate), db = SH.daysUntil(b.examDate);
    const ka = da == null ? 9999 : da < 0 ? 10000 - da : da;
    const kb = db == null ? 9999 : db < 0 ? 10000 - db : db;
    return ka - kb;
  });

  function render() {
    if (!subjects.length) { root.innerHTML = '<div class="empty"><div class="big">📭</div>No subjects yet.</div>'; return; }
    root.innerHTML = subjects.map((s, i) => {
      const p = SH.progress(s), c = SH.cardsDue(s), days = SH.daysUntil(s.examDate);
      const built = s.lectures.filter((l) => l.built).length;
      const examLecs = s.lectures.filter((l) => l.inExam).length;
      const last = SH.store.get(s.id + ":last", null);
      const href = "subject.html?s=" + encodeURIComponent(s.id);
      const cont = last ? `${href}#/learn/${last.lec}/${last.sub}` : href + "#/";
      return `<article class="subj-card ${days != null && days < 0 ? "past" : ""}" style="--sc:var(--${s.accent || "accent"});animation-delay:${i * 60}ms">
        <div class="code">${esc(s.code || "")}</div>
        <h2>${esc(s.name)}</h2>
        <div class="when"><div class="countdown">${days == null ? "—" : days < 0 ? "✓" : days}<small>${days != null && days >= 0 ? (days === 1 ? "day" : "days") : ""}</small></div>
          <div class="muted">${esc(SH.whenText(s.examDate))} · ${esc(SH.fmtDate(s.examDate))}</div></div>
        <div class="muted" style="font-size:.88rem">${esc((s.exam && s.exam.format) || "Exam format not given yet")}</div>
        <div><div class="row" style="justify-content:space-between;font-size:.82rem" ><span class="muted">Lessons read</span><span>${p.n}/${p.total} · ${p.pct}%</span></div>
          <div class="bar" style="margin-top:.3rem"><i style="width:${p.pct}%"></i></div></div>
        <div class="row" style="font-size:.82rem">
          <span class="badge ${built ? "ok" : ""}">${built}/${examLecs} exam lectures ready</span>
          ${c.total ? `<span class="badge">${c.due} flashcards due</span>` : ""}
        </div>
        <div class="row" style="margin-top:.2rem">
          ${built ? `<a class="btn primary" href="${cont}">${last ? "▶ Continue" : "▶ Start"}</a><a class="btn" href="${href}#/">Overview</a>`
                  : `<span class="btn" disabled>⏳ Not built yet</span>`}
        </div>
      </article>`;
    }).join("");
  }
  render();

  document.getElementById("btnTheme").onclick = () => SH.theme.toggle();
  document.getElementById("btnExport").onclick = () => {
    const dump = {};
    SH.store.keys().forEach((k) => (dump[k] = SH.store.get(k)));
    const blob = new Blob([JSON.stringify({ studyhub: 1, saved: new Date().toISOString(), data: dump }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "studyhub-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
  };
  document.getElementById("fileImport").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (!j || !j.data) throw new Error("not a Study Hub file");
      if (!confirm("Replace this browser's progress with the file's progress?")) return;
      Object.entries(j.data).forEach(([k, v]) => SH.store.set(k, v));
      render(); alert("Progress imported.");
    } catch (err) { alert("Could not import: " + err.message); }
  };
  window.addEventListener("pageshow", render);
})();
