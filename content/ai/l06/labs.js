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
