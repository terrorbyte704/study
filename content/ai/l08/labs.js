// Lecture 8 (Expert Systems) interactive labs.
// Mounted into <div class="lab" data-lab="cf"></div> and <div class="lab" data-lab="chaining"></div>.

labs.cf = function (el, u) {
  var cf1, cf2, comb, cond1, cond2, concl;
  var scenarios = [
    ["fever", "sore throat", "flu"],
    ["high temperature", "chest pain", "pneumonia"],
    ["cough", "fatigue", "bronchitis"],
    ["headache", "stiff neck", "infection"],
    ["engine knocking", "low oil pressure", "bearing wear"],
    ["slow boot", "high disk usage", "failing drive"]
  ];

  function fresh() {
    var sc = scenarios[Math.floor(Math.random() * scenarios.length)];
    cond1 = sc[0]; cond2 = sc[1]; concl = sc[2];
    cf1 = u.round(u.rand(0.2, 0.9, 0.05), 2);
    cf2 = u.round(u.rand(0.2, 0.85, 0.05), 2);
    comb = u.round(cf1 + cf2 * (1 - cf1), 4);
    paint(false, "");
  }

  function stepsHtml() {
    var rem = u.round(1 - cf1, 4);
    var add = u.round(cf2 * rem, 4);
    var pct = u.round(comb * 100, 2);
    return '<ol class="steps">' +
      '<li><b>Given:</b> $CF_1 = ' + cf1 + '$, $CF_2 = ' + cf2 + '$ (both support <b>' + u.esc(concl) + '</b>).</li>' +
      '<li><b>Formula:</b> $CF_{\\text{combined}} = CF_1 + CF_2 \\times (1 - CF_1)$</li>' +
      '<li><b>Substitute:</b> $CF_{\\text{combined}} = ' + cf1 + ' + ' + cf2 + ' \\times (1 - ' + cf1 + ')$</li>' +
      '<li><b>Compute:</b> $' + cf1 + ' + ' + cf2 + ' \\times ' + rem + ' = ' + cf1 + ' + ' + add + ' = \\mathbf{' + comb + '}$ (<b>' + pct + '%</b> confident).</li>' +
      '</ol>';
  }

  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: MYCIN Certainty Factor Combination</div>' +
      '<div><b>Rule 1:</b> <code>IF ' + u.esc(cond1) + ' THEN ' + u.esc(concl) + ' [CF = ' + cf1 + ']</code><br>' +
      '<b>Rule 2:</b> <code>IF ' + u.esc(cond2) + ' THEN ' + u.esc(concl) + ' [CF = ' + cf2 + ']</code><br>' +
      'Both conditions hold. Compute the combined certainty factor (decimal in [0, 1]).</div>' +
      '<div class="lab-row">$CF_{\\text{combined}}$ = <input type="number" step="any" data-k="ans" placeholder="e.g. 0.85"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show steps</button>' +
      '<button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';
    u.tex(el);
    el.querySelector('[data-a="check"]').onclick = function () {
      var raw = el.querySelector('[data-k="ans"]').value.trim();
      var val = parseFloat(raw);
      var ok = raw !== "" && !isNaN(val) && Math.abs(val - comb) < 0.006;
      var fb = ok
        ? '<div class="ok-msg">✅ Correct! Combined CF = ' + comb + ' (' + u.round(comb * 100, 2) + '%).</div>'
        : '<div class="bad-msg">❌ Not quite. Remember: multiply $CF_2 \\times (1 - CF_1)$ first, then add $CF_1$ (never exceed 1).</div>';
      paint(false, fb);
      el.querySelector('[data-k="ans"]').value = raw;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  fresh();
};

labs.chaining = function (el, u) {
  var prob;

  function buildProblem() {
    var pool = [
      {
        facts: ["A", "B", "C"],
        goal: "Z",
        rules: [
          { id: "R1", pre: ["A"], out: "D" },
          { id: "R2", pre: ["C", "D"], out: "F" },
          { id: "R3", pre: ["F", "B"], out: "Z" }
        ]
      },
      {
        facts: ["H", "K"],
        goal: "C",
        rules: [
          { id: "R1", pre: ["A"], out: "E" },
          { id: "R2", pre: ["B"], out: "D" },
          { id: "R3", pre: ["H"], out: "A" },
          { id: "R4", pre: ["E", "G"], out: "C" },
          { id: "R5", pre: ["E", "K"], out: "B" },
          { id: "R6", pre: ["D", "E", "K"], out: "C" }
        ]
      },
      {
        facts: ["C"],
        goal: "E",
        rules: [
          { id: "R1", pre: ["B", "C"], out: "D" },
          { id: "R2", pre: ["A"], out: "B" },
          { id: "R3", pre: ["D"], out: "E" }
        ]
      },
      {
        facts: ["P", "Q"],
        goal: "T",
        rules: [
          { id: "R1", pre: ["S", "Q"], out: "T" },
          { id: "R2", pre: ["P"], out: "R" },
          { id: "R3", pre: ["R", "Q"], out: "S" },
          { id: "R4", pre: ["X", "P"], out: "T" }
        ]
      },
      {
        facts: ["M", "N"],
        goal: "W",
        rules: [
          { id: "R1", pre: ["N"], out: "P" },
          { id: "R2", pre: ["P", "M"], out: "Q" },
          { id: "R3", pre: ["Q", "V"], out: "W" },
          { id: "R4", pre: ["M", "Q"], out: "W" }
        ]
      },
      {
        facts: ["A", "D"],
        goal: "G",
        rules: [
          { id: "R1", pre: ["A"], out: "B" },
          { id: "R2", pre: ["B", "C"], out: "E" },
          { id: "R3", pre: ["E", "D"], out: "G" }
        ]
      }
    ];
    var pick = pool[Math.floor(Math.random() * pool.length)];
    // Run exact forward chaining (KB order, fire first unfired matching rule per cycle)
    var wm = pick.facts.slice();
    var fired = [];
    var cycles = [];
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < pick.rules.length; i++) {
        var r = pick.rules[i];
        if (fired.indexOf(r.id) !== -1) continue;
        var ok = r.pre.every(function (p) { return wm.indexOf(p) !== -1; });
        if (ok) {
          fired.push(r.id);
          if (wm.indexOf(r.out) === -1) wm.push(r.out);
          cycles.push({ rule: r.id, pre: r.pre.join(", "), out: r.out, wm: wm.slice() });
          changed = true;
          break;
        }
      }
    }
    var proved = wm.indexOf(pick.goal) !== -1;

    // Run backward chaining trace
    var bcLog = [];
    var visited = {};
    function prove(g) {
      if (pick.facts.indexOf(g) !== -1) {
        bcLog.push("<b>" + g + "</b> is already a known fact ✓");
        return true;
      }
      if (visited[g]) return false;
      visited[g] = true;
      var cands = pick.rules.filter(function (r) { return r.out === g; });
      if (cands.length === 0) {
        bcLog.push("<b>" + g + "</b> is not a fact and has no rule → fails ✗");
        return false;
      }
      for (var i = 0; i < cands.length; i++) {
        var r = cands[i];
        bcLog.push("Goal <b>" + g + "</b>: try <code>" + r.id + "</code> (needs " + r.pre.join(" AND ") + ")");
        var allOk = true;
        for (var j = 0; j < r.pre.length; j++) {
          if (!prove(r.pre[j])) { allOk = false; break; }
        }
        if (allOk) {
          bcLog.push("<code>" + r.id + "</code> succeeds → <b>" + g + "</b> proved ✓");
          return true;
        } else {
          bcLog.push("<code>" + r.id + "</code> fails ✗" + (i + 1 < cands.length ? " (backtrack to next rule)" : ""));
        }
      }
      return false;
    }
    prove(pick.goal);

    return {
      facts: pick.facts,
      goal: pick.goal,
      rules: pick.rules,
      fired: fired,
      cycles: cycles,
      finalWm: wm,
      proved: proved,
      bcLog: bcLog
    };
  }

  function fresh() {
    prob = buildProblem();
    paint(false, "");
  }

  function stepsHtml() {
    var fwdRows = prob.cycles.length
      ? prob.cycles.map(function (c, idx) {
          return '<tr><td>' + (idx + 1) + '</td><td><code>' + c.rule + '</code> (' + c.pre + ' → ' + c.out + ')</td><td>{' + c.wm.join(', ') + '}</td></tr>';
        }).join('')
      : '<tr><td>1</td><td>none</td><td>Stop immediately ({' + prob.facts.join(', ') + '})</td></tr>';
    return '<div><b>Forward chaining trace (KB order):</b></div>' +
      '<table class="data"><thead><tr><th>Cycle</th><th>Rule Fired</th><th>Working Memory</th></tr></thead><tbody>' + fwdRows + '</tbody></table>' +
      '<div><b>Backward chaining trace (Goal = ' + prob.goal + '):</b></div>' +
      '<ol class="steps">' + prob.bcLog.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      '<div><b>Verdict:</b> Goal <b>' + prob.goal + '</b> ' + (prob.proved ? 'CAN be inferred' : 'CANNOT be inferred') +
      '. Forward firing order: <code>' + (prob.fired.length ? prob.fired.join(', ') : 'none') + '</code>.</div>';
  }

  function paint(showSteps, msg) {
    var ruleLines = prob.rules.map(function (r) {
      return '<code>' + r.id + ': ' + r.pre.join(' AND ') + ' → ' + r.out + '</code>';
    }).join(' &nbsp;·&nbsp; ');
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Forward &amp; Backward Chaining Rule Trace</div>' +
      '<div><b>Initial Facts:</b> <code>{' + prob.facts.join(', ') + '}</code> &nbsp;|&nbsp; <b>Goal:</b> <code>' + prob.goal + '</code><br>' +
      '<b>Rules:</b> ' + ruleLines + '</div>' +
      '<div class="lab-row">Can goal <b>' + prob.goal + '</b> be inferred? ' +
      '<select data-k="can"><option value="">-- choose --</option><option value="yes">Yes</option><option value="no">No</option></select>' +
      ' &nbsp; Forward firing order (e.g. R1, R2 or none): <input type="text" data-k="ord" style="width:12em" placeholder="R1, R2"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show full trace</button>' +
      '<button class="btn small" data-a="new">New rule base</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';

    el.querySelector('[data-a="check"]').onclick = function () {
      var canVal = el.querySelector('[data-k="can"]').value;
      var ordVal = el.querySelector('[data-k="ord"]').value.trim();
      var okCan = (canVal === "yes" && prob.proved) || (canVal === "no" && !prob.proved);
      var normUser = ordVal.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
      var expected = prob.fired.length ? prob.fired.join(" ") : "NONE";
      var okOrd = normUser === expected || (prob.fired.length === 0 && (normUser === "" || normUser === "NONE"));
      var fb;
      if (okCan && okOrd) {
        fb = '<div class="ok-msg">✅ Exact match! Goal ' + prob.goal + ' is ' + (prob.proved ? 'inferred' : 'not inferred') + ' (order: ' + (prob.fired.length ? prob.fired.join(' → ') : 'none') + ').</div>';
      } else {
        fb = '<div class="bad-msg">' + (okCan ? '✅ Goal reachability' : '❌ Goal reachability') + ' · ' + (okOrd ? '✅ Firing order' : '❌ Firing order (scan R1..Rn each cycle)') + '</div>';
      }
      paint(false, fb);
      el.querySelector('[data-k="can"]').value = canVal;
      el.querySelector('[data-k="ord"]').value = ordVal;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  fresh();
};
