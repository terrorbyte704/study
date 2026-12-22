// Lecture 6 (Knowledge Representation: First-Order Logic) interactive lab.
// Mounts into <div class="lab" data-lab="folLab">.

labs.folLab = function (el, u) {
  var scen, N, k, ansAll, ansEx, ansNoEx, rule, ansConn;

  var domains = [
    { noun: "students in a class", pred: "Smart(x)", meaning: "scored above 80" },
    { noun: "appointments today", pred: "Booked(x)", meaning: "is already booked" },
    { noun: "birds in a sanctuary", pred: "CanFly(x)", meaning: "can fly" },
    { noun: "servers in a cluster", pred: "Online(x)", meaning: "is currently online" },
    { noun: "numbers in a set", pred: "Even(x)", meaning: "is even" }
  ];

  var rules = [
    { eng: "All students at IAU are smart.", q: "\\forall x\\; (\\text{At}(x, \\text{IAU}) \\; \\square \\; \\text{Smart}(x))", conn: "imp", why: "Universal statements ('All A are B') use implication (⇒) so non-IAU individuals are ignored rather than forced to be at IAU." },
    { eng: "Some students at IAU are smart.", q: "\\exists x\\; (\\text{At}(x, \\text{IAU}) \\; \\square \\; \\text{Smart}(x))", conn: "and", why: "Existential statements ('Some A is B') use conjunction (∧) so the witness must satisfy BOTH properties at once." },
    { eng: "Every mammal has hair.", q: "\\forall x\\; (\\text{Mammal}(x) \\; \\square \\; \\text{HasHair}(x))", conn: "imp", why: "'Every A is B' is a universal if-then rule, so its main connective is implication (⇒)." },
    { eng: "Some birds cannot fly.", q: "\\exists x\\; (\\text{Bird}(x) \\; \\square \\; \\neg\\text{CanFly}(x))", conn: "and", why: "'Some A is not B' asserts an individual that is BOTH a bird AND cannot fly, so it requires conjunction (∧)." },
    { eng: "All appointments today are booked.", q: "\\forall x\\; (\\text{Appointment}(x, \\text{today}) \\; \\square \\; \\text{Booked}(x))", conn: "imp", why: "'All A are B' translates with ∀ and implication (⇒)." },
    { eng: "Some prime number is even.", q: "\\exists x\\; (\\text{Prime}(x) \\; \\square \\; \\text{Even}(x))", conn: "and", why: "'Some A is B' translates with ∃ and conjunction (∧); using ⇒ would make any non-prime vacuously satisfy it." }
  ];

  function fresh() {
    scen = domains[Math.floor(Math.random() * domains.length)];
    N = [10, 12, 20, 25, 30][Math.floor(Math.random() * 5)];
    var mode = Math.random();
    if (mode < 0.25) k = N;            // all satisfy
    else if (mode < 0.5) k = 0;        // none satisfy
    else k = u.rand(1, N - 1, 1);      // some (not all) satisfy

    ansAll = (k === N) ? "true" : "false";
    ansEx = (k >= 1) ? "true" : "false";
    ansNoEx = (k === 0) ? "true" : "false";

    rule = rules[Math.floor(Math.random() * rules.length)];
    ansConn = rule.conn;
    paint(false, "");
  }

  function steps() {
    return '<ol class="steps">' +
      '<li><b>Domain count:</b> $N = ' + N + '$ total ' + scen.noun + '; $k = ' + k + '$ satisfy $' + scen.pred + '$ and $N - k = ' + (N - k) + '$ do not.</li>' +
      '<li><b>$\\forall x\\, ' + scen.pred + '$:</b> True iff <b>every</b> object ($k = N$) satisfies it. Here $' + k + (k === N ? ' = ' : ' \\neq ') + N + '$ → <b>' + (ansAll === "true" ? "True" : "False") + '</b>.</li>' +
      '<li><b>$\\exists x\\, ' + scen.pred + '$:</b> True iff <b>at least one</b> ($k \\ge 1$) satisfies it. Here $k = ' + k + '$ → <b>' + (ansEx === "true" ? "True" : "False") + '</b>.</li>' +
      '<li><b>$\\neg\\exists x\\, ' + scen.pred + '$ ("none"):</b> True iff <b>zero</b> ($k = 0$) satisfy it (exact negation of $\\exists x$). Here $k = ' + k + '$ → <b>' + (ansNoEx === "true" ? "True" : "False") + '</b>.</li>' +
      '<li><b>Main connective:</b> ' + rule.why + ' Answer: <b>' + (ansConn === "imp" ? "$\\Rightarrow$ (implication)" : "$\\land$ (conjunction)") + '</b>.</li>' +
      '</ol>';
  }

  function paint(showSteps, msg, saved) {
    var tfOpts = function (val) {
      return '<option value="">-- pick --</option>' +
        '<option value="true"' + (val === "true" ? ' selected' : '') + '>True</option>' +
        '<option value="false"' + (val === "false" ? ' selected' : '') + '>False</option>';
    };
    var connOpts = function (val) {
      return '<option value="">-- pick --</option>' +
        '<option value="imp"' + (val === "imp" ? ' selected' : '') + '>⇒ (Implication)</option>' +
        '<option value="and"' + (val === "and" ? ' selected' : '') + '>∧ (Conjunction)</option>';
    };
    var s = saved || {};
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Evaluate Quantifiers on a Mini-Domain &amp; Pick the Main Connective</div>' +
      '<div><b>Part A (Domain Evaluation):</b> Domain = <b>' + N + '</b> ' + scen.noun + '. Predicate $' + scen.pred + '$ means "$x$ ' + scen.meaning + '". Exactly <b>' + k + ' out of ' + N + '</b> satisfy $' + scen.pred + '$.</div>' +
      '<div class="lab-row">$\\forall x\\, ' + scen.pred + '$ <select data-k="all">' + tfOpts(s.all) + '</select>' +
      ' &nbsp; $\\exists x\\, ' + scen.pred + '$ <select data-k="ex">' + tfOpts(s.ex) + '</select>' +
      ' &nbsp; $\\neg\\exists x\\, ' + scen.pred + '$ <select data-k="noex">' + tfOpts(s.noex) + '</select></div>' +
      '<div style="margin-top:8px"><b>Part B (Connective Trap Check):</b> Translate <i>"' + rule.eng + '"</i> → $' + rule.q + '$</div>' +
      '<div class="lab-row">Choose the connective for $\\square$: <select data-k="conn">' + connOpts(s.conn) + '</select></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';

    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () {
      paint(true, "", readVals());
    };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }

  function readVals() {
    var g = function (key) { return el.querySelector('[data-k="' + key + '"]').value; };
    return { all: g("all"), ex: g("ex"), noex: g("noex"), conn: g("conn") };
  }

  function check() {
    var v = readVals();
    var res = [
      ["∀x", v.all === ansAll],
      ["∃x", v.ex === ansEx],
      ["¬∃x", v.noex === ansNoEx],
      ["Connective", v.conn === ansConn]
    ];
    var ok = res.every(function (r) { return r[1]; });
    var msg = ok
      ? '<div class="ok-msg">✅ All 4 answers correct!</div>'
      : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>';
    paint(false, msg, v);
  }

  fresh();
};

// ---- Added: nested-quantifier grid ----

// Nested quantifier order on a live "collects(x, y)" grid (sub-lesson 6.4).
labs.quantGrid = function (el, u) {
  var X = ["Ali", "Sara", "Omar"], Y = ["stamps", "coins", "pencils"];
  var S = [
    { f: "\\forall x\\, \\exists y\\; \\text{collects}(x, y)", e: "Everybody collects something" },
    { f: "\\exists y\\, \\forall x\\; \\text{collects}(x, y)", e: "Something is collected by everybody" },
    { f: "\\forall x\\, \\forall y\\; \\text{collects}(x, y)", e: "Everybody collects everything" },
    { f: "\\exists x\\, \\exists y\\; \\text{collects}(x, y)", e: "Somebody collects something" }
  ];
  var CH = [
    { t: "Make <b>(1)</b> TRUE but <b>(2)</b> FALSE.", ok: function (v) { return v[0] && !v[1]; }, why: "Each person has their <b>own</b> item (y is chosen after x), but no single item is shared by everyone. This is exactly why ∀x∃y ≢ ∃y∀x." },
    { t: "Make <b>(2)</b> TRUE.", ok: function (v) { return v[1]; }, why: "One column is fully ticked. Notice (1) became TRUE as well: if one item works for everybody, then everybody collects something. ∃y∀x is the <b>stronger</b> claim." },
    { t: "Make <b>(4)</b> TRUE but <b>(1)</b> FALSE.", ok: function (v) { return v[3] && !v[0]; }, why: "One tick makes ∃x∃y true; an empty row for some person makes ∀x∃y false." },
    { t: "Try to make <b>(2)</b> TRUE while <b>(1)</b> is FALSE.", ok: function () { return false; }, impossible: true, why: "Impossible: a fully ticked column puts a tick in <b>every</b> row, so every person collects something and (1) is automatically TRUE." },
    { t: "Make all four sentences TRUE.", ok: function (v) { return v[0] && v[1] && v[2] && v[3]; }, why: "(3) ∀x∀y needs <b>every</b> cell ticked; then all weaker claims follow." }
  ];
  var g, ci = 0, msg = "";
  function clear() { g = X.map(function () { return Y.map(function () { return false; }); }); }
  function rowHas(i) { return g[i].some(Boolean); }
  function colFull(j) { return X.every(function (_, i) { return g[i][j]; }); }
  function vals() {
    return [X.every(function (_, i) { return rowHas(i); }), Y.some(function (_, j) { return colFull(j); }),
      X.every(function (_, i) { return g[i].every(Boolean); }), X.some(function (_, i) { return rowHas(i); })];
  }
  function explain(k, v) {
    var i, j;
    if (k === 0) {
      if (v) return "each person has an item: " + X.map(function (x, i) { return x + " → " + Y[g[i].indexOf(true)]; }).join(", ") + ".";
      for (i = 0; i < 3; i++) if (!rowHas(i)) return X[i] + " collects nothing, so the ∀x fails at x = " + X[i] + ".";
    }
    if (k === 1) {
      if (v) { for (j = 0; j < 3; j++) if (colFull(j)) return "one single item works for everyone: " + Y[j] + "."; }
      return "no column is fully ticked: " + Y.map(function (y, j) { for (var i = 0; i < 3; i++) if (!g[i][j]) return y + " misses " + X[i]; }).join("; ") + ".";
    }
    if (k === 2) {
      if (v) return "all 9 cells are ticked.";
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) if (!g[i][j]) return X[i] + " does not collect " + Y[j] + " — one missing tick is enough to make it false.";
    }
    if (v) { for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) if (g[i][j]) return X[i] + " collects " + Y[j] + " (one witness is enough)."; }
    return "the grid is empty: nobody collects anything.";
  }
  function paint() {
    var v = vals(), c = CH[ci];
    var h = '<div class="lab-title">🔀 Try it: does quantifier order change the meaning?</div>' +
      "<div>Tick who collects what. The four sentences from slide p. 44 are re-evaluated instantly — then solve the challenge.</div>" +
      '<div style="overflow-x:auto"><table class="data"><thead><tr><th>collects(x, y)</th>' + Y.map(function (y) { return "<th>" + y + "</th>"; }).join("") + "</tr></thead><tbody>" +
      X.map(function (x, i) { return "<tr><th>" + x + "</th>" + Y.map(function (y, j) { return '<td><button class="btn small' + (g[i][j] ? " primary" : "") + '" data-c="' + i + "," + j + '" style="min-height:34px;min-width:44px" aria-label="' + x + " collects " + y + '">' + (g[i][j] ? "✔" : "·") + "</button></td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>" +
      '<div style="overflow-x:auto"><table class="compare"><thead><tr><th>#</th><th>Sentence</th><th>Value</th><th>Why</th></tr></thead><tbody>' +
      S.map(function (s, k) { return "<tr><td>(" + (k + 1) + ")</td><td>$" + s.f + "$<br><i>" + s.e + "</i></td><td>" + (v[k] ? '<span class="ok-msg">TRUE</span>' : '<span class="bad-msg">FALSE</span>') + "</td><td>" + u.esc(explain(k, v[k])) + "</td></tr>"; }).join("") +
      "</tbody></table></div>" +
      '<p style="margin:.5rem 0"><b>Challenge ' + (ci + 1) + " / " + CH.length + ":</b> " + c.t + "</p>" +
      '<div class="lab-row"><button class="btn small primary" data-a="check" style="min-height:34px">Check</button>' +
      (c.impossible ? '<button class="btn small" data-a="imp" style="min-height:34px">It\'s impossible</button>' : "") +
      '<button class="btn small" data-a="next" style="min-height:34px">Next challenge →</button><button class="btn small" data-a="clear" style="min-height:34px">Clear grid</button><button class="btn small" data-a="fill" style="min-height:34px">Tick all</button></div>' +
      '<div class="lab-out">' + (msg || '<span class="muted">Change the grid, then press Check.</span>') + "</div>";
    el.innerHTML = h;
    el.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { var p = b.getAttribute("data-c").split(","); g[+p[0]][+p[1]] = !g[+p[0]][+p[1]]; msg = ""; paint(); }; });
    el.querySelector('[data-a="check"]').onclick = function () {
      msg = c.ok(vals()) ? '<div class="ok-msg">✅ Solved.</div><div>' + c.why + "</div>"
        : '<div class="bad-msg">❌ Not yet — look at the Value column for sentences ' + (c.impossible ? "(1) and (2)" : "named in the challenge") + ".</div>" + (c.impossible ? "<div>Stuck? Maybe it can't be done…</div>" : "");
      paint();
    };
    var imp = el.querySelector('[data-a="imp"]');
    if (imp) imp.onclick = function () { msg = '<div class="ok-msg">✅ Right.</div><div>' + c.why + "</div>"; paint(); };
    el.querySelector('[data-a="next"]').onclick = function () { ci = (ci + 1) % CH.length; msg = ""; paint(); };
    el.querySelector('[data-a="clear"]').onclick = function () { clear(); msg = ""; paint(); };
    el.querySelector('[data-a="fill"]').onclick = function () { g = X.map(function () { return Y.map(function () { return true; }); }); msg = ""; paint(); };
    u.tex(el);
  }
  clear(); paint();
};

