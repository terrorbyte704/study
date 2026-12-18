// Lecture 8 (Expert Systems) labs. Each lab mounts into <div class="lab" data-lab="name">.

// ---- Certainty factors: CF1 + CF2 x (1 - CF1), applied repeatedly ----
labs.cf = function (el, u) {
  var cfs, steps;
  function fresh() {
    var n = Math.random() < 0.6 ? 2 : 3;
    cfs = [];
    for (var i = 0; i < n; i++) cfs.push(u.rand(0.1, 0.9, 0.1));
    var run = cfs[0];
    steps = [];
    for (var k = 1; k < n; k++) {
      var prev = run, rest = u.round(1 - prev, 4), add = u.round(cfs[k] * rest, 4);
      run = u.round(prev + add, 4);
      steps.push({ prev: prev, cf: cfs[k], rest: rest, add: add, res: run });
    }
    paint(false);
  }
  function paint(show, msg, keep) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: combine certainty factors (MYCIN formula)</div>' +
      '<div>' + cfs.length + ' rules all conclude <b>flu</b> and all their conditions are true. Their CFs: ' +
      cfs.map(function (c, i) { return '<b>CF' + (i + 1) + ' = ' + c + '</b>'; }).join(', ') + '.</div>' +
      '<div class="lab-row">Combined CF = <input type="number" step="any" data-k="v"> (up to 4 d.p.)</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? stepHtml() : "") + '</div>';
    if (keep !== undefined) el.querySelector('[data-k="v"]').value = keep;
    el.querySelector('[data-a="check"]').onclick = function () {
      var v = el.querySelector('[data-k="v"]').value, ans = steps[steps.length - 1].res;
      var ok = v !== "" && Math.abs(parseFloat(v) - ans) < 0.0051;
      paint(false, ok ? '<div class="ok-msg">✅ Correct: ' + ans + '</div>' :
        '<div class="bad-msg">❌ Not quite. Compute (1 − CF1) first, multiply by CF2, then add CF1. With 3 rules, repeat with the running result.</div>', v);
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", el.querySelector('[data-k="v"]').value); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function stepHtml() {
    var h = '<ol class="steps"><li><b>Formula:</b> $CF_{combined} = CF_1 + CF_2 \\times (1 - CF_1)$, applied one rule at a time</li>';
    steps.forEach(function (s, i) {
      h += '<li><b>Combine with CF' + (i + 2) + ':</b> $' + s.prev + ' + ' + s.cf + ' \\times (1 - ' + s.prev + ') = ' + s.prev + ' + ' + s.cf + ' \\times ' + s.rest +
        ' = ' + s.prev + ' + ' + s.add + ' = ' + s.res + '$</li>';
    });
    h += '<li><b>Answer:</b> ' + steps[steps.length - 1].res + ' (' + u.round(steps[steps.length - 1].res * 100, 2) + '% confident). Higher than every single CF, and below 1.</li></ol>';
    return h;
  }
  fresh();
};

// ---- Forward / backward chaining on a random rule base (data-mode="forward" | "backward") ----
labs.chain = function (el, u) {
  var mode = el.getAttribute("data-mode") === "backward" ? "backward" : "forward";
  var rules, facts, goal, fwd, bwd;
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function gen() {
    var L = u.shuffle("ABCDEFGHJKMNPQ".split(""));
    var p = 0, take = function () { return L[p++]; };
    facts = [take(), take(), take()];
    if (Math.random() < 0.4) facts.push(take());
    var known = facts.slice(), rs = [];
    var chainLen = pick([3, 3, 4]);
    for (var i = 0; i < chainLen; i++) {
      var c = take(), np = pick([1, 2, 2, 3]);
      var pool = u.shuffle(known), prem = [];
      if (i > 0) prem.push(known[known.length - 1]);
      for (var j = 0; prem.length < np && j < pool.length; j++) if (prem.indexOf(pool[j]) < 0) prem.push(pool[j]);
      rs.push({ p: u.shuffle(prem), c: c });
      known.push(c);
    }
    goal = known[known.length - 1];
    var missing = take();
    // dead end: a rule for an existing derived symbol (or the goal) that needs an unknown symbol
    var target = pick(known.slice(facts.length));
    rs.push({ p: u.shuffle([missing, pick(facts)]), c: target });
    // irrelevant rule that can fire from facts but doesn't help the goal
    rs.push({ p: [pick(facts)], c: take() });
    if (Math.random() < 0.35) {
      // break the chain: one rule of the main chain now needs the missing symbol too
      var k = Math.floor(Math.random() * chainLen);
      rs[k].p.push(missing);
    }
    rules = u.shuffle(rs).map(function (r, i) { r.id = "R" + (i + 1); return r; });
  }
  function forward() {
    var wm = facts.slice(), cyc = [], fired = [];
    for (var n = 0; n < 30; n++) {
      var cs = rules.filter(function (r) { return wm.indexOf(r.c) < 0 && r.p.every(function (x) { return wm.indexOf(x) >= 0; }); });
      if (!cs.length) { cyc.push({ cs: [], f: null, wm: wm.slice() }); break; }
      var r = cs[0];
      wm.push(r.c); fired.push(r.id);
      cyc.push({ cs: cs.map(function (x) { return x.id; }), f: r, wm: wm.slice() });
    }
    return { cyc: cyc, fired: fired, ok: wm.indexOf(goal) >= 0, wm: wm };
  }
  function backward() {
    var known = facts.slice(), log = [], examined = {}, provedBy = {};
    function prove(g, depth, path) {
      var pad = depth;
      if (known.indexOf(g) >= 0) { log.push({ d: pad, t: g + " is " + (facts.indexOf(g) >= 0 ? "a fact" : "already proved") + " ✓" }); return (provedBy[g] || []).slice(); }
      if (path.indexOf(g) >= 0) { log.push({ d: pad, t: g + ": loop, fail ✗" }); return null; }
      var rs = rules.filter(function (r) { return r.c === g; });
      if (!rs.length) { log.push({ d: pad, t: g + ": no rule has it in its THEN part and it is not a fact → fails ✗" }); return null; }
      for (var i = 0; i < rs.length; i++) {
        var r = rs[i], used = [r.id], ok = true;
        examined[r.id] = 1;
        log.push({ d: pad, t: "Goal " + g + ": try " + r.id + " (" + r.p.join(" and ") + " → " + g + "), subgoals " + r.p.join(", ") });
        for (var j = 0; j < r.p.length; j++) {
          var sub = prove(r.p[j], depth + 1, path.concat([g]));
          if (sub === null) { ok = false; log.push({ d: pad, t: r.id + " fails (" + r.p[j] + " cannot be proved)" }); break; }
          used = used.concat(sub);
        }
        if (ok) { known.push(g); provedBy[g] = used.slice(); log.push({ d: pad, t: r.id + " fires → " + g + " proved ✓" }); return used; }
      }
      log.push({ d: pad, t: "every rule for " + g + " failed → " + g + " fails ✗" });
      return null;
    }
    var used = prove(goal, 0, []);
    var uniq = used ? used.filter(function (x, i) { return used.indexOf(x) === i; }) : [];
    return { log: log, ok: used !== null, used: uniq, never: rules.filter(function (r) { return !examined[r.id]; }).map(function (r) { return r.id; }) };
  }
  function fresh() {
    for (var t = 0; t < 40; t++) { gen(); fwd = forward(); bwd = backward(); if (fwd.cyc.length >= 3) break; }
    paint(false);
  }
  function ruleList() {
    return '<table class="data"><thead><tr><th>Rule</th><th>IF</th><th>THEN</th></tr></thead><tbody>' +
      rules.map(function (r) { return '<tr><td>' + r.id + '</td><td>' + r.p.join(" AND ") + '</td><td>' + r.c + '</td></tr>'; }).join("") + '</tbody></table>';
  }
  function parseIds(s) {
    s = s.trim().toUpperCase();
    if (s === "" || s === "NONE") return [];
    return s.split(/[\s,;→>-]+/).filter(Boolean).map(function (x) { return x.charAt(0) === "R" ? x : "R" + x; });
  }
  function paint(show, msg, keep) {
    var title = mode === "forward" ? "🧮 Practice: forward chaining (fire the lowest-numbered rule that can fire, one per cycle)" :
      "🧮 Practice: backward chaining (try rules for a goal in rule order, premises left to right)";
    var q = mode === "forward" ?
      '<div class="lab-row">Rules fired, in order (e.g. R2, R5, R1) <input type="text" data-k="seq" style="width:13em"></div>' :
      '<div class="lab-row">Rules used in the successful proof, any order (or "none") <input type="text" data-k="seq" style="width:11em"></div>';
    el.innerHTML = '<div class="lab-title">' + title + '</div>' +
      '<div>Facts: <b>{' + facts.join(", ") + '}</b> · Goal: <b>' + goal + '</b></div>' + ruleList() + q +
      '<div class="lab-row">Can ' + goal + ' be inferred? <select data-k="yn"><option value="">choose…</option><option value="yes">yes</option><option value="no">no</option></select></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New rule base</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? (mode === "forward" ? fSteps() : bSteps()) : "") + '</div>';
    if (keep) { el.querySelector('[data-k="seq"]').value = keep.seq; el.querySelector('[data-k="yn"]').value = keep.yn; }
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { return { seq: el.querySelector('[data-k="seq"]').value, yn: el.querySelector('[data-k="yn"]').value }; }
  function check() {
    var v = vals(), given = parseIds(v.seq), okSeq;
    if (mode === "forward") okSeq = JSON.stringify(given) === JSON.stringify(fwd.fired) && v.seq.trim() !== "";
    else okSeq = v.seq.trim() !== "" && JSON.stringify(given.slice().sort()) === JSON.stringify(bwd.used.slice().sort());
    var truth = mode === "forward" ? fwd.ok : bwd.ok;
    var okYn = v.yn === (truth ? "yes" : "no");
    var msg = okSeq && okYn ? '<div class="ok-msg">✅ All correct!</div>' :
      '<div class="bad-msg">' + (okSeq ? "✅ " : "❌ ") + (mode === "forward" ? "Firing order" : "Rules used") + ' · ' + (okYn ? "✅ " : "❌ ") + 'Inferred?</div>';
    paint(false, msg, v);
  }
  function fSteps() {
    var h = '<table class="data"><thead><tr><th>Cycle</th><th>Rules that can fire</th><th>Fires</th><th>Working memory after</th></tr></thead><tbody>';
    fwd.cyc.forEach(function (c, i) {
      h += '<tr><td>' + (i + 1) + '</td><td>' + (c.cs.length ? c.cs.join(", ") : "none") + '</td><td>' + (c.f ? c.f.id + " → " + c.f.c : "—") + '</td><td>' +
        (c.f ? "{" + c.wm.join(", ") + "}" : "Stop") + '</td></tr>';
    });
    h += '</tbody></table><div class="verdict">Fired: ' + (fwd.fired.join(", ") || "none") + '. ' + goal + (fwd.ok ? ' <b>is</b> in working memory: it can be inferred.' : ' never appears: it <b>cannot</b> be inferred.') + '</div>';
    return h;
  }
  function bSteps() {
    var h = '<ol class="steps">' + bwd.log.map(function (s) { return '<li>' + new Array(s.d + 1).join("↳ ") + s.t + '</li>'; }).join("") + '</ol>';
    h += '<div class="verdict">' + (bwd.ok ? goal + ' is <b>proved</b> using ' + bwd.used.join(", ") + ' (they fire in reverse order of the goal stack).' : goal + ' <b>cannot</b> be proved, so the answer is "none".') +
      (bwd.never.length ? ' Rules never examined: ' + bwd.never.join(", ") + ' (backward chaining is focused).' : '') + '</div>';
    return h;
  }
  fresh();
};

// ---- Conflict resolution: highest priority / most specific / most recent data ----
labs.conflict = function (el, u) {
  var wm, rs, ans;
  function fresh() {
    for (var t = 0; t < 100; t++) {
      var syms = u.shuffle(["fever", "cough", "rash", "headache", "sore throat", "fatigue", "chills"]).slice(0, 5);
      wm = syms.map(function (s, i) { return { s: s, t: i + 1 }; });
      var counts = u.shuffle([1, 2, 3]);
      rs = counts.map(function (n, i) {
        var conds = u.shuffle(wm).slice(0, n);
        return { id: "R" + (i + 1), conds: conds, n: n, newest: Math.max.apply(null, conds.map(function (c) { return c.t; })) };
      });
      var nw = rs.map(function (r) { return r.newest; }), mx = Math.max.apply(null, nw);
      if (nw.filter(function (x) { return x === mx; }).length !== 1) continue;
      var spec = rs.slice().sort(function (a, b) { return b.n - a.n; })[0].id;
      var rec = rs.filter(function (r) { return r.newest === mx; })[0].id;
      ans = { prio: "R1", spec: spec, rec: rec };
      if (spec !== "R1" || rec !== "R1" || t > 60) break;
    }
    paint(false);
  }
  function opts(k) { return '<select data-k="' + k + '"><option value="">…</option>' + rs.map(function (r) { return '<option>' + r.id + '</option>'; }).join("") + '</select>'; }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: which rule fires under each conflict-resolution strategy?</div>' +
      '<div>Working memory (time tag: larger = newer): ' + wm.map(function (w) { return '<b>' + w.s + '</b> (t' + w.t + ')'; }).join(", ") + '</div>' +
      '<div>All three rules match, forming the conflict set. Rule order = priority (R1 highest).</div>' +
      '<table class="data"><thead><tr><th>Rule</th><th>IF part</th></tr></thead><tbody>' +
      rs.map(function (r) { return '<tr><td>' + r.id + '</td><td>' + r.conds.map(function (c) { return c.s; }).join(" AND ") + '</td></tr>'; }).join("") + '</tbody></table>' +
      '<div class="lab-row">Highest priority ' + opts("prio") + ' Most specific ' + opts("spec") + ' Most recent data ' + opts("rec") + '</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New rules</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    if (keep) Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = function () {
      var v = {}; ["prio", "spec", "rec"].forEach(function (k) { v[k] = el.querySelector('[data-k="' + k + '"]').value; });
      var res = [["Highest priority", v.prio === ans.prio], ["Most specific", v.spec === ans.spec], ["Most recent", v.rec === ans.rec]];
      paint(false, res.every(function (r) { return r[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' :
        '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>', v);
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function steps() {
    return '<ol class="steps"><li><b>Highest priority:</b> rule order, so the first-listed rule <b>R1</b> wins.</li>' +
      '<li><b>Most specific:</b> count conditions: ' + rs.map(function (r) { return r.id + " = " + r.n; }).join(", ") + ' → <b>' + ans.spec + '</b> has the most.</li>' +
      '<li><b>Most recent data:</b> newest fact each rule uses: ' + rs.map(function (r) { return r.id + " = t" + r.newest; }).join(", ") + ' → <b>' + ans.rec + '</b> uses the newest.</li></ol>';
  }
  fresh();
};
