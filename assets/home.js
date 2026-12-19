/* Study Hub — home page */
(function () {
  const SH = window.SH, esc = SH.esc;
  const root = document.getElementById("subjects");
  const subjects = SH.manifest.subjects.slice().sort((a, b) => {
    const ma = SH.msUntil(a), mb = SH.msUntil(b);
    const ka = ma == null ? 1e15 : ma < 0 ? 1e16 - ma : ma;
    const kb = mb == null ? 1e15 : mb < 0 ? 1e16 - mb : mb;
    return ka - kb;
  });

  const LIVE_LIMIT = 36 * 3600000;
  let tickTimer = null;

  function tickCountdowns() {
    document.querySelectorAll("[data-exam-at]").forEach((el) => {
      const ms = +el.dataset.examAt - Date.now();
      if (ms <= 0) {
        el.classList.remove("live");
        el.innerHTML = `✓<small></small>`;
        const sub = el.parentElement && el.parentElement.querySelector(".when-sub");
        if (sub) sub.textContent = "Exam started · " + (el.dataset.examLabel || "");
      } else {
        el.innerHTML = `${SH.fmtCountdown(ms)}<small>left</small>`;
      }
    });
  }

  function render() {
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    if (!subjects.length) { root.innerHTML = '<div class="empty"><div class="big">📭</div>No subjects yet.</div>'; return; }
    let hasLive = false;
    root.innerHTML = subjects.map((s, i) => {
      const p = SH.progress(s), c = SH.cardsDue(s), days = SH.daysUntil(s.examDate);
      const examAt = SH.examAt(s), ms = examAt ? examAt.getTime() - Date.now() : null;
      const isPast = ms != null ? ms <= 0 : (days != null && days < 0);
      const isLive = ms != null && ms > 0 && ms < LIVE_LIMIT;
      if (isLive) hasLive = true;
      const built = s.lectures.filter((l) => l.built).length;
      const examLecs = s.lectures.filter((l) => l.inExam).length;
      const last = SH.store.get(s.id + ":last", null);
      const href = "subject.html?s=" + encodeURIComponent(s.id);
      const cont = last ? `${href}#/learn/${last.lec}/${last.sub}` : href + "#/";
      const timeStr = SH.fmtTime(s);
      const dateLabel = SH.fmtDate(s.examDate) + (timeStr ? " · " + timeStr : "");
      const cdHtml = isLive
        ? `<div class="countdown live" data-exam-at="${examAt.getTime()}" data-exam-label="${esc(dateLabel)}">${SH.fmtCountdown(ms)}<small>left</small></div>`
        : `<div class="countdown">${days == null ? "—" : isPast ? "✓" : days}<small>${days != null && !isPast ? (days === 1 ? "day" : "days") : ""}</small></div>`;
      const whenSub = isPast ? "Exam done" : isLive ? "⏱ Live countdown" : SH.whenText(s.examDate);
      return `<article class="subj-card ${isPast ? "past" : ""}" style="--sc:var(--${s.accent || "accent"});animation-delay:${i * 60}ms">
        <div class="code">${esc(s.code || "")}</div>
        <h2>${esc(s.name)}</h2>
        <div class="when">${cdHtml}
          <div class="muted when-sub">${esc(whenSub)} · ${esc(dateLabel)}</div></div>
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
    if (hasLive) tickTimer = setInterval(tickCountdowns, 1000);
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
