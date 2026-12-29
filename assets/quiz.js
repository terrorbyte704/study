/* Study Hub — question cards (MCQ, True/False, fill-in-the-blank, fill-in-the-code, descriptive, calculation).
   SH.quiz.html(q, n, opts) -> card HTML · SH.quiz.bind(root, sid, onChange) wires all cards inside root. */
(function () {
  const SH = window.SH, esc = SH.esc;
  const TYPE = { mcq: "MCQ", tf: "TRUE / FALSE", blank: "FILL IN THE BLANK", code: "FILL IN THE CODE", essay: "DESCRIPTIVE", calc: "CALCULATION" };
  const LETTERS = "ABCDEFG";
  const reg = {};            // qid -> question (for cards currently rendered)

  function srcBadge(q) {
    const s = q.src || "gen";
    if (s.startsWith("past:")) return `<span class="qbadge past" title="From a past final">📜 Past final ${esc(s.slice(5).split(" ")[0])}</span>`;
    if (s.startsWith("twin:")) return `<span class="qbadge twin" title="New question modelled on a past final question">🔁 Exam twin</span>`;
    if (s.startsWith("old:")) return `<span class="qbadge old" title="Asked in a past final, but not in this term's slides">⚠️ Older syllabus</span>`;
    return `<span class="qbadge gen">✏️ Practice</span>`;
  }

  const st = { sid: null, ns: null, exam: false };
  const getA = () => SH.store.get(st.ns || st.sid + ":qa", {});
  const setA = (a) => SH.store.set(st.ns || st.sid + ":qa", a);
  const getF = () => SH.store.get(st.sid + ":flags", {});
  const setF = (f) => SH.store.set(st.sid + ":flags", f);

  function status(q, a) {
    if (st.exam) return a ? '<span class="qstatus">✏️ Answered</span>' : '<span class="qstatus">⚪ Unanswered</span>';
    if (!a) return '<span class="qstatus">⚪ Unanswered</span>';
    if (a.ok === true) return '<span class="qstatus ok">✅ Correct</span>';
    if (a.ok === false) return '<span class="qstatus bad">❌ Review below</span>';
    return `<span class="qstatus self">📝 Self-graded ${a.score != null ? a.score + "/" + q.rubric.length : ""}</span>`;
  }

  function examBody(q, a) {
    if (q.type === "mcq") return `<div class="qopts">${q.options.map((o, i) => `<button class="qopt ${a && a.sel === i ? "sel" : ""}" data-act="mcq" data-i="${i}"><span class="ql">${LETTERS[i]}</span><span class="qt">${o.t}</span></button>`).join("")}</div>`;
    if (q.type === "tf") return `<div class="qopts tf">${[true, false].map((v) => `<button class="qopt ${a && a.sel === v ? "sel" : ""}" data-act="tf" data-v="${v}"><span class="qt">${v ? "True" : "False"}</span></button>`).join("")}</div>`;
    if (q.type === "blank") return `<div class="qrow"><input class="qin" data-k="blank" data-live="1" placeholder="Type the term…" value="${a && a.val != null ? esc(a.val) : ""}"></div>`;
    if (q.type === "code") return cfCode(q.code || "", a && a.vals, null, true);
    if (q.type === "calc") return `<div class="qparts">${q.parts.map((p, i) => `<label class="qrow"><span class="qplabel">${p.label}</span><input class="qin num" data-k="p${i}" data-live="1" value="${a && a.vals && a.vals[i] != null ? esc(a.vals[i]) : ""}" inputmode="decimal"></label>`).join("")}</div>`;
    return `<div class="faint" style="padding:.3rem .95rem .8rem;font-size:.88rem">Write your answer on paper. After you submit, you'll self-grade it against the marking points.</div>`;
  }

  function body(q, a) {
    if (st.exam) return examBody(q, a);
    const answered = !!a;
    if (q.type === "mcq") {
      return `<div class="qopts">${q.options.map((o, i) => {
        const sel = a && a.sel === i;
        const cls = answered ? (o.ok ? "right" : sel ? "wrong" : "dim") : "";
        return `<button class="qopt ${cls} ${sel ? "sel" : ""}" data-act="mcq" data-i="${i}"><span class="ql">${LETTERS[i]}</span><span class="qt">${o.t}</span>
          ${answered && o.why ? `<span class="qwhy">${o.ok ? "✅ Why " + LETTERS[i] + " is correct: " : "❌ Why " + LETTERS[i] + " is wrong: "}${o.why}</span>` : ""}</button>`;
      }).join("")}</div>`;
    }
    if (q.type === "tf") {
      return `<div class="qopts tf">${[true, false].map((v) => {
        const sel = a && a.sel === v;
        const cls = answered ? (v === q.ans ? "right" : sel ? "wrong" : "dim") : "";
        return `<button class="qopt ${cls} ${sel ? "sel" : ""}" data-act="tf" data-v="${v}"><span class="qt">${v ? "True" : "False"}</span></button>`;
      }).join("")}</div>
      ${answered && q.ans === false && q.fix ? `<div class="qfix"><b>Corrected statement:</b> ${q.fix}</div>` : ""}`;
    }
    if (q.type === "blank") {
      return `<div class="qrow"><input class="qin" data-k="blank" placeholder="Type the term…" value="${a && a.val != null ? esc(a.val) : ""}">
        <button class="btn small primary" data-act="blank">Check</button><button class="btn small" data-act="reveal">Show exact term</button></div>
        ${answered ? `<div class="qfix"><b>Answer:</b> ${esc(q.ans[0])}${q.ans.length > 1 ? ` <span class="faint">(also accepted: ${q.ans.slice(1).map(esc).join(", ")})</span>` : ""}</div>` : ""}`;
    }
    if (q.type === "code") {
      const n = cfParse(q.code || "").blanks.length;
      const wrongs = a && a.res ? a.res.filter((r) => !r).length : 0;
      return `${cfCode(q.code || "", a && a.vals, a && a.res, false)}
      <div class="qrow"><button class="btn small primary" data-act="code">Check</button><button class="btn small" data-act="reveal">Show answers</button>
        ${a && a.res ? `<span class="${wrongs ? "bad-msg" : "ok-msg"}">${n - wrongs} / ${n} blanks right${a.caseHint ? " · check capital letters: Java is case-sensitive" : ""}</span>` : ""}</div>
      ${answered && (!a.ok || a.revealed) ? `<div class="qfix"><b>Correct code:</b>${cfSolution(q.code || "")}</div>` : ""}`;
    }
    if (q.type === "calc") {
      const vals = (a && a.vals) || {};
      return `<div class="qparts">${q.parts.map((p, i) => {
        const r = a && a.res ? a.res[i] : null;
        return `<label class="qrow"><span class="qplabel">${p.label}</span><input class="qin num" data-k="p${i}" value="${vals[i] != null ? esc(vals[i]) : ""}" inputmode="decimal">
          ${r == null ? "" : r ? '<span class="ok-msg">✓</span>' : `<span class="bad-msg">✗ → ${fmt(p.value)}</span>`}</label>`;
      }).join("")}</div>
      <div class="qrow"><button class="btn small primary" data-act="calc">Check</button><button class="btn small" data-act="reveal">Show solution</button></div>
      ${answered && q.steps ? `<details class="reveal" open><summary>Step-by-step solution</summary><div>${q.steps}</div></details>` : ""}`;
    }
    if (q.type === "essay") {
      const got = (a && a.got) || [];
      return `<div class="faint" style="font-size:.85rem;padding:.2rem .95rem">Answer on paper (or in your head), then reveal the marking points and tick the ones you covered.</div>
        ${answered ? `<div class="qrubric"><b>Marking points</b>${q.rubric.map((r, i) => `<label><input type="checkbox" data-act="rub" data-i="${i}" ${got[i] ? "checked" : ""}> ${r}</label>`).join("")}</div>
          ${q.model ? `<details class="reveal" open><summary>Model answer</summary><div>${q.model}</div></details>` : ""}`
        : `<div class="qrow"><button class="btn small primary" data-act="essay">Reveal marking points</button></div>`}`;
    }
    return "";
  }

  /* ---- fill in the code: q.code holds the snippet, each [[answer|alt]] is one blank ---- */
  function cfParse(code) {
    const segs = [], blanks = []; let last = 0; const re = /\[\[(.+?)\]\]/g; let m;
    while ((m = re.exec(code))) { segs.push(code.slice(last, m.index)); blanks.push(m[1].split("|").map((x) => x.trim()).filter(Boolean)); last = re.lastIndex; }
    segs.push(code.slice(last));
    return { segs, blanks };
  }
  const cfNorm = (s) => String(s).replace(/\s+/g, "").replace(/;$/, "");
  const cfOk = (alts, v) => { const x = cfNorm(v); return !!x && alts.some((t) => cfNorm(t) === x); };
  const cfCase = (alts, v) => { const x = cfNorm(v).toLowerCase(); return !!x && alts.some((t) => cfNorm(t).toLowerCase() === x); };
  /* code with input boxes; vals/res optional (res[i] true/false marks the box) */
  function cfCode(code, vals, res, live) {
    const { segs, blanks } = cfParse(code);
    let h = "";
    segs.forEach((t, i) => {
      h += esc(t);
      if (i < blanks.length) {
        const w = Math.max(4, Math.max(...blanks[i].map((x) => x.length)) + 1);
        const r = res ? res[i] : null;
        h += `<input class="cf-in ${r === true ? "ok" : r === false ? "bad" : ""}" data-k="c${i}" ${live ? 'data-live="1"' : ""} spellcheck="false" autocomplete="off" autocapitalize="off" style="width:${w + 1}ch" value="${vals && vals[i] != null ? esc(vals[i]) : ""}" aria-label="blank ${i + 1}">`;
      }
    });
    return `<pre class="q-code-block codefill"><code>${h}</code></pre>`;
  }
  /* the full answer, blanks highlighted */
  function cfSolution(code) {
    const { segs, blanks } = cfParse(code);
    return `<pre class="q-code-block codefill sol"><code>${segs.map((t, i) => esc(t) + (i < blanks.length ? `<mark class="cf-ans">${esc(blanks[i][0])}</mark>` : "")).join("")}</code></pre>`;
  }
  function cfRead(card, n) { return Array.from({ length: n }, (_, i) => { const el = card.querySelector(`[data-k="c${i}"]`); return el ? el.value : ""; }); }

  function fmt(x) { return Math.abs(x) >= 1000 || Number.isInteger(x) ? String(x) : String(+x.toFixed(4)); }

  function html(q, n, opts = {}) {
    reg[q.id] = q;
    const a = getA()[q.id], f = getF()[q.id];
    const cls = !a ? "" : a.ok === true ? "is-ok" : a.ok === false ? "is-bad" : "is-self";
    return `<article class="qcard ${cls} ${opts.compact ? "compact" : ""}" data-qid="${q.id}">
      <header class="qhead"><b>QUESTION ${n}</b><span class="qtype">${TYPE[q.type] || q.type}</span>${q.marks ? `<span class="faint">${esc(q.marks)} mark${q.marks == 1 ? "" : "s"}</span>` : ""}
        ${srcBadge(q)}<span class="spacer"></span>${status(q, a)}<button class="qbm ${SH.bm && SH.bm.has("q:" + q.id) ? "on" : ""}" data-act="bm" title="Bookmark this question" aria-label="Bookmark this question">${SH.BMI}</button><button class="qflag ${f ? "on" : ""}" data-act="flag" title="Flag for review">🚩</button></header>
      ${opts.showWhere ? `<div class="qwhere">${opts.showWhere}</div>` : ""}
      <div class="qstem">${q.q}</div>
      ${q.formula ? `<div class="qformula"><div class="qflabel">📐 Given formula (from slides)</div><div class="qfbody">${q.formula}</div></div>` : ""}
      ${body(q, a)}
      ${a && q.e && !st.exam ? `<footer class="qtake"><b>💡 Core takeaway (end of question ${n})</b><div>${q.e}</div></footer>` : ""}
      ${a && !st.exam && q.type !== "essay" && q.steps && q.type !== "calc" ? `<details class="reveal"><summary>Worked solution</summary><div>${q.steps}</div></details>` : ""}
    </article>`;
  }

  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9%.]+/g, "");
  function lev(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function blankOk(q, v) {
    const x = norm(v); if (!x) return false;
    return q.ans.some((t) => { const y = norm(t); return x === y || (y.length > 5 && lev(x, y) <= 1); });
  }
  function numOk(p, v) {
    const x = parseFloat(String(v).replace(/[,%\s]/g, ""));
    if (isNaN(x)) return false;
    const tol = p.tol != null ? p.tol : Math.max(0.011, Math.abs(p.value) * 0.005);
    return Math.abs(x - p.value) <= tol + 1e-9;
  }

  function bind(root, sid, onChange) {
    st.sid = sid;
    if (root._quizBound) return; root._quizBound = true;
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]"); if (!b) return;
      const card = b.closest(".qcard"); if (!card) return;
      const q = reg[card.dataset.qid]; if (!q) return;
      const A = getA(), act = b.dataset.act;
      if (act === "bm") { if (SH.bm) SH.bm.toggleQ(q); }
      else if (act === "flag") { const F = getF(); if (F[q.id]) delete F[q.id]; else F[q.id] = true; setF(F); }
      else if (act === "mcq") { const i = +b.dataset.i; if (A[q.id] && A[q.id].sel === i) delete A[q.id]; else A[q.id] = { sel: i, ok: !!q.options[i].ok, t: Date.now() }; setA(A); }
      else if (act === "tf") { const v = b.dataset.v === "true"; if (A[q.id] && A[q.id].sel === v) delete A[q.id]; else A[q.id] = { sel: v, ok: v === q.ans, t: Date.now() }; setA(A); }
      else if (act === "blank") { const v = card.querySelector('[data-k="blank"]').value; A[q.id] = { val: v, ok: blankOk(q, v), t: Date.now() }; setA(A); }
      else if (act === "code") {
        const B = cfParse(q.code || "").blanks, vals = cfRead(card, B.length);
        const res = B.map((alts, i) => cfOk(alts, vals[i]));
        const caseHint = B.some((alts, i) => !res[i] && cfCase(alts, vals[i]));
        A[q.id] = { vals, res, ok: res.every(Boolean), caseHint, t: Date.now() }; setA(A);
      }
      else if (act === "calc") {
        const vals = q.parts.map((_, i) => card.querySelector(`[data-k="p${i}"]`).value);
        const res = q.parts.map((p, i) => numOk(p, vals[i]));
        A[q.id] = { vals, res, ok: res.every(Boolean), t: Date.now() }; setA(A);
      }
      else if (act === "reveal") {
        const vals = q.type === "calc" ? q.parts.map((_, i) => card.querySelector(`[data-k="p${i}"]`).value)
          : q.type === "code" ? cfRead(card, cfParse(q.code || "").blanks.length) : null;
        const prev = A[q.id];
        A[q.id] = q.type === "calc" || q.type === "code" ? { vals, res: prev && prev.res, ok: false, revealed: true, t: Date.now() }
                                    : { val: card.querySelector('[data-k="blank"]').value, ok: false, revealed: true, t: Date.now() };
        if (prev && prev.ok) A[q.id].ok = true;
        setA(A);
      }
      else if (act === "essay") { A[q.id] = { ok: null, got: [], score: 0, t: Date.now() }; setA(A); }
      else if (act === "rub") {
        const a = A[q.id] || { ok: null, got: [] }; a.got = a.got || []; a.got[+b.dataset.i] = b.checked;
        a.score = a.got.filter(Boolean).length; A[q.id] = a; setA(A);
      }
      else return;
      redraw(card, q);
      onChange && onChange(q);
    });
    root.addEventListener("input", (e) => {
      if (!e.target.dataset.live) return;
      const card = e.target.closest(".qcard"); const q = card && reg[card.dataset.qid]; if (!q) return;
      const A = getA();
      if (q.type === "blank") { const v = e.target.value; A[q.id] = { val: v, ok: blankOk(q, v), t: Date.now() }; }
      else if (q.type === "code") {
        const B = cfParse(q.code || "").blanks, vals = cfRead(card, B.length), res = B.map((alts, i) => cfOk(alts, vals[i]));
        A[q.id] = { vals, res, ok: res.every(Boolean), t: Date.now() };
        if (vals.every((v) => !v.trim())) delete A[q.id];
      }
      else { const vals = q.parts.map((_, i) => card.querySelector(`[data-k="p${i}"]`).value); const res = q.parts.map((p, i) => numOk(p, vals[i])); A[q.id] = { vals, res, ok: res.every(Boolean), t: Date.now() }; }
      if (!e.target.value.trim() && q.type === "blank") delete A[q.id];
      setA(A); const sEl = card.querySelector(".qstatus"); if (sEl) sEl.outerHTML = status(q, A[q.id]);
      onChange && onChange(q);
    });
    root.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || !(e.target.classList.contains("qin") || e.target.classList.contains("cf-in"))) return;
      const card = e.target.closest(".qcard"); const btn = card && card.querySelector('[data-act="blank"],[data-act="calc"],[data-act="code"]');
      if (btn) { e.preventDefault(); btn.click(); }
    });
  }
  function redraw(card, q) {
    const n = (card.querySelector(".qhead b").textContent.match(/\d+/) || [1])[0];
    const where = card.querySelector(".qwhere");
    const tmp = document.createElement("div");
    tmp.innerHTML = html(q, n, { compact: card.classList.contains("compact"), showWhere: where ? where.innerHTML : "" });
    const nc = tmp.firstElementChild; card.replaceWith(nc);
    if (SH.xrefs) SH.xrefs(nc);
    if (window.renderMathInElement) try { window.renderMathInElement(nc, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); } catch (e) {}
    nc.querySelectorAll(".qopt.sel,.qfix,.qtake,.qrubric").forEach((el) => el.classList.add("pop"));
  }

  /* score a question for the simulator: returns {got, max} */
  function score(q) {
    const a = getA()[q.id], max = +q.marks || (q.type === "essay" ? q.rubric.length : q.type === "calc" ? q.parts.length : 1);
    if (!a) return { got: 0, max };
    if (q.type === "essay") return { got: q.rubric.length ? +(max * (a.score || 0) / q.rubric.length).toFixed(2) : 0, max };
    if (q.type === "calc") return { got: a.res ? +(max * a.res.filter(Boolean).length / q.parts.length).toFixed(2) : 0, max };
    if (q.type === "code") return { got: a.res && a.res.length ? +(max * a.res.filter(Boolean).length / a.res.length).toFixed(2) : 0, max };
    return { got: a.ok ? max : 0, max };
  }
  function clear(ids) { const A = getA(); ids.forEach((id) => delete A[id]); setA(A); }

  /* in-lesson quick practice: <pre class="codefill" data-title="…">code with [[answer|alt]] blanks</pre> (HTML-escaped code) */
  function mountFills(root) {
    root.querySelectorAll("pre.codefill:not(.q-code-block):not([data-built])").forEach((pre) => {
      const code = pre.textContent.replace(/^\n/, "").replace(/\s+$/, ""), B = cfParse(code).blanks;
      const box = document.createElement("div"); box.className = "cf-drill";
      const draw = (vals, res, reveal) => {
        const wrong = res ? res.filter((r) => !r).length : 0;
        box.innerHTML = `<div class="cf-title">⌨️ ${esc(pre.dataset.title || "Quick practice: fill in the code")}</div>${cfCode(code, vals, res, false)}
          <div class="qrow"><button class="btn small primary" data-cf="check">Check</button><button class="btn small" data-cf="show">Show answers</button><button class="btn small" data-cf="clear">Clear</button>
          ${res ? `<span class="${wrong ? "bad-msg" : "ok-msg"}">${B.length - wrong} / ${B.length} blanks right</span>` : ""}</div>
          ${reveal ? cfSolution(code) : ""}`;
      };
      draw(null, null, false);
      box.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cf]"); if (!b) return;
        const vals = cfRead(box, B.length);
        if (b.dataset.cf === "check") { const res = B.map((alts, i) => cfOk(alts, vals[i])); draw(vals, res, !res.every(Boolean)); }
        else if (b.dataset.cf === "show") draw(vals, null, true);
        else draw(null, null, false);
      });
      box.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList.contains("cf-in")) { e.preventDefault(); box.querySelector('[data-cf="check"]').click(); } });
      pre.setAttribute("data-built", "1"); pre.replaceWith(box);
    });
  }

  function useStore(ns, exam) { st.ns = ns; st.exam = !!exam; }
  SH.quiz = { html, bind, score, clear, useStore, mountFills, answers: getA, flags: getF, TYPE };
})();
