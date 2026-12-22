// Lecture 7 labs. Mounts into <div class="lab" data-lab="propLogicLab">.
labs.propLogicLab = function (el, u) {
  var imp = function (a, b) { return !a || b; };
  var iff = function (a, b) { return a === b; };
  var tf = function (v) { return v ? "True" : "False"; };
  var b1 = function (v) { return v ? "T" : "F"; };

  var bank = [
    {
      vars: ["P", "Q", "R"],
      tex: "\\neg P \\land (Q \\lor R)",
      fn: function (m) { return !m.P && (m.Q || m.R); },
      trace: function (m) {
        var nP = !m.P, qr = m.Q || m.R, res = nP && qr;
        return [
          "Substitute model: $\\neg " + tf(m.P) + " \\land (" + tf(m.Q) + " \\lor " + tf(m.R) + ")$",
          "Evaluate sub-expressions: $\\neg P = " + tf(nP) + "$, and $(Q \\lor R) = " + tf(qr) + "$",
          "Combine with $\\land$: $" + tf(nP) + " \\land " + tf(qr) + " = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\Rightarrow Q) \\land \\neg P",
      fn: function (m) { return imp(m.P, m.Q) && !m.P; },
      trace: function (m) {
        var pq = imp(m.P, m.Q), nP = !m.P, res = pq && nP;
        return [
          "Implication: $P \\Rightarrow Q = (" + tf(m.P) + " \\Rightarrow " + tf(m.Q) + ") = " + tf(pq) + "$",
          "Negation: $\\neg P = " + tf(nP) + "$",
          "Combine with $\\land$: $" + tf(pq) + " \\land " + tf(nP) + " = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\Rightarrow Q) \\Leftrightarrow (\\neg P \\lor Q)",
      fn: function (m) { return iff(imp(m.P, m.Q), !m.P || m.Q); },
      trace: function (m) {
        var lhs = imp(m.P, m.Q), rhs = !m.P || m.Q, res = iff(lhs, rhs);
        return [
          "Left side: $P \\Rightarrow Q = (" + tf(m.P) + " \\Rightarrow " + tf(m.Q) + ") = " + tf(lhs) + "$",
          "Right side: $\\neg P \\lor Q = (" + tf(!m.P) + " \\lor " + tf(m.Q) + ") = " + tf(rhs) + "$",
          "Biconditional: $" + tf(lhs) + " \\Leftrightarrow " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$ (implication elimination law)"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)",
      fn: function (m) { return iff(imp(m.P, m.Q), imp(!m.Q, !m.P)); },
      trace: function (m) {
        var lhs = imp(m.P, m.Q), rhs = imp(!m.Q, !m.P), res = iff(lhs, rhs);
        return [
          "Left side: $P \\Rightarrow Q = " + tf(lhs) + "$",
          "Right side: $\\neg Q \\Rightarrow \\neg P = (" + tf(!m.Q) + " \\Rightarrow " + tf(!m.P) + ") = " + tf(rhs) + "$",
          "Biconditional: $" + tf(lhs) + " \\Leftrightarrow " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$ (contraposition law)"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "\\neg(P \\land Q) \\Leftrightarrow (\\neg P \\lor \\neg Q)",
      fn: function (m) { return iff(!(m.P && m.Q), !m.P || !m.Q); },
      trace: function (m) {
        var lhs = !(m.P && m.Q), rhs = !m.P || !m.Q, res = iff(lhs, rhs);
        return [
          "Left side: $\\neg(P \\land Q) = \\neg(" + tf(m.P && m.Q) + ") = " + tf(lhs) + "$",
          "Right side: $\\neg P \\lor \\neg Q = (" + tf(!m.P) + " \\lor " + tf(!m.Q) + ") = " + tf(rhs) + "$",
          "Biconditional: $" + tf(lhs) + " \\Leftrightarrow " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$ (De Morgan's law)"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\Rightarrow Q) \\land (P \\land \\neg Q)",
      fn: function (m) { return imp(m.P, m.Q) && (m.P && !m.Q); },
      trace: function (m) {
        var lhs = imp(m.P, m.Q), rhs = m.P && !m.Q, res = lhs && rhs;
        return [
          "Left side: $P \\Rightarrow Q = " + tf(lhs) + "$ (false only when $P=T, Q=F$)",
          "Right side: $P \\land \\neg Q = " + tf(rhs) + "$ (true only when $P=T, Q=F$)",
          "Combine with $\\land$: $" + tf(lhs) + " \\land " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$ (never both true!)"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\lor Q) \\land (\\neg P \\land \\neg Q)",
      fn: function (m) { return (m.P || m.Q) && (!m.P && !m.Q); },
      trace: function (m) {
        var lhs = m.P || m.Q, rhs = !m.P && !m.Q, res = lhs && rhs;
        return [
          "Left side: $P \\lor Q = " + tf(lhs) + "$",
          "Right side: $\\neg P \\land \\neg Q = " + tf(rhs) + "$",
          "Combine with $\\land$: $" + tf(lhs) + " \\land " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$ (contradiction by De Morgan)"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\land Q) \\Rightarrow (P \\lor Q)",
      fn: function (m) { return imp(m.P && m.Q, m.P || m.Q); },
      trace: function (m) {
        var lhs = m.P && m.Q, rhs = m.P || m.Q, res = imp(lhs, rhs);
        return [
          "Antecedent: $P \\land Q = " + tf(lhs) + "$",
          "Consequent: $P \\lor Q = " + tf(rhs) + "$",
          "Implication: $" + tf(lhs) + " \\Rightarrow " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q", "R"],
      tex: "P \\Rightarrow (Q \\land \\neg R)",
      fn: function (m) { return imp(m.P, m.Q && !m.R); },
      trace: function (m) {
        var rhs = m.Q && !m.R, res = imp(m.P, rhs);
        return [
          "Right side: $Q \\land \\neg R = (" + tf(m.Q) + " \\land " + tf(!m.R) + ") = " + tf(rhs) + "$",
          "Implication: $P \\Rightarrow (Q \\land \\neg R) = (" + tf(m.P) + " \\Rightarrow " + tf(rhs) + ") = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\lor Q) \\land \\neg(P \\land Q)",
      fn: function (m) { return (m.P || m.Q) && !(m.P && m.Q); },
      trace: function (m) {
        var lhs = m.P || m.Q, rhs = !(m.P && m.Q), res = lhs && rhs;
        return [
          "Left side: $P \\lor Q = " + tf(lhs) + "$",
          "Right side: $\\neg(P \\land Q) = " + tf(rhs) + "$",
          "Combine with $\\land$: $" + tf(lhs) + " \\land " + tf(rhs) + " = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "\\neg P \\Leftrightarrow Q",
      fn: function (m) { return iff(!m.P, m.Q); },
      trace: function (m) {
        var nP = !m.P, res = iff(nP, m.Q);
        return [
          "Negation: $\\neg P = " + tf(nP) + "$",
          "Biconditional: $" + tf(nP) + " \\Leftrightarrow " + tf(m.Q) + " = \\mathbf{" + tf(res) + "}$"
        ];
      }
    },
    {
      vars: ["P", "Q"],
      tex: "(P \\land \\neg P) \\lor (Q \\land \\neg Q)",
      fn: function (m) { return (m.P && !m.P) || (m.Q && !m.Q); },
      trace: function (m) {
        return [
          "First term: $P \\land \\neg P = " + tf(m.P) + " \\land " + tf(!m.P) + " = \\text{False}$",
          "Second term: $Q \\land \\neg Q = " + tf(m.Q) + " \\land " + tf(!m.Q) + " = \\text{False}$",
          "Combine with $\\lor$: $\\text{False} \\lor \\text{False} = \\mathbf{False}$"
        ];
      }
    }
  ];

  var cur, model, rows, trueCount, cls, val;

  function allModels(vars) {
    var out = [], total = 1 << vars.length;
    for (var i = 0; i < total; i++) {
      var m = {};
      for (var j = 0; j < vars.length; j++) {
        m[vars[j]] = Boolean((i >> (vars.length - 1 - j)) & 1);
      }
      out.push(m);
    }
    return out;
  }

  function fresh() {
    var prev = cur;
    do { cur = bank[Math.floor(Math.random() * bank.length)]; } while (cur === prev && bank.length > 1);
    rows = allModels(cur.vars).map(function (m) { return { m: m, v: cur.fn(m) }; });
    trueCount = rows.filter(function (r) { return r.v; }).length;
    cls = trueCount === rows.length ? "valid" : (trueCount === 0 ? "unsat" : "sat");
    model = rows[Math.floor(Math.random() * rows.length)].m;
    val = cur.fn(model);
    paint(false, "");
    u.tex(el);
  }

  function clsLabel(c) {
    if (c === "valid") return "Valid (true in all models)";
    if (c === "sat") return "Satisfiable (not valid)";
    return "Unsatisfiable (false in all models)";
  }

  function paint(showSteps, msg, keep) {
    var assignStr = cur.vars.map(function (v) { return "$" + v + " = \\text{" + tf(model[v]) + "}$"; }).join(", ");
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: evaluate propositional formulas &amp; classify validity / satisfiability</div>' +
      '<div>Formula: $' + cur.tex + '$</div>' +
      '<div>Given model $m$: ' + assignStr + '</div>' +
      '<div class="lab-row">1) Value in model $m$: ' +
        '<select data-k="val"><option value="">-- choose --</option><option value="true">True</option><option value="false">False</option></select>' +
      '</div>' +
      '<div class="lab-row">2) Across all $2^{' + cur.vars.length + '} = ' + rows.length + '$ models, this sentence is: ' +
        '<select data-k="cls"><option value="">-- choose --</option><option value="valid">Valid (true in all models)</option><option value="sat">Satisfiable (not valid)</option><option value="unsat">Unsatisfiable (false in all models)</option></select>' +
      '</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    if (keep) {
      el.querySelector('[data-k="val"]').value = keep.val;
      el.querySelector('[data-k="cls"]').value = keep.cls;
    }
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () {
      var k = { val: el.querySelector('[data-k="val"]').value, cls: el.querySelector('[data-k="cls"]').value };
      paint(true, "", k);
      u.tex(el);
    };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  function steps() {
    var tSteps = cur.trace(model).map(function (s) { return "<li>" + s + "</li>"; }).join("");
    var head = cur.vars.map(function (v) { return "<th>$" + v + "$</th>"; }).join("") + "<th>$" + cur.tex + "$</th>";
    var body = rows.map(function (r) {
      var isCur = cur.vars.every(function (v) { return r.m[v] === model[v]; });
      var tds = cur.vars.map(function (v) { return "<td>" + b1(r.m[v]) + "</td>"; }).join("") +
        "<td><b>" + b1(r.v) + "</b>" + (isCur ? " ← model $m$" : "") + "</td>";
      return "<tr>" + tds + "</tr>";
    }).join("");
    return '<ol class="steps">' + tSteps +
      '<li><b>Classification over all ' + rows.length + ' models:</b> True in <b>' + trueCount + '/' + rows.length +
      '</b> models → <b>' + clsLabel(cls) + '</b>.</li></ol>' +
      '<table class="data"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';
  }

  function check() {
    var gv = el.querySelector('[data-k="val"]').value;
    var gc = el.querySelector('[data-k="cls"]').value;
    var okV = gv === String(val);
    var okC = gc === cls;
    var all = okV && okC;
    var msg = all
      ? '<div class="ok-msg">✅ Both correct! Value in $m$ = <b>' + tf(val) + '</b>, and sentence is <b>' + clsLabel(cls) + '</b>.</div>'
      : '<div class="bad-msg">' + (okV ? "✅ Evaluation" : "❌ Evaluation") + " · " + (okC ? "✅ Classification" : "❌ Classification") + " — click Show steps to check the truth table.</div>";
    paint(false, msg, { val: gv, cls: gc });
    u.tex(el);
  }

  fresh();
};

// ---- 7.2: step through the Wumpus World deduction by tapping rooms ----
labs.wumpusStepper = function (el, u) {
  function build(swap) {
    function k(x, y) { return swap ? y + "," + x : x + "," + y; }
    function c(x, y) { return "[" + k(x, y) + "]"; }
    return [
      { at: k(1, 1), per: "nothing (no Stench, no Breeze, no Glitter, no Bump, no Scream)",
        q: "Tap every <b>unvisited</b> room that is now proven safe (OK).", ans: [k(1, 2), k(2, 1)],
        why: "No Breeze ⇒ no pit next door, and no Stench ⇒ no Wumpus next door. The neighbours of [1,1] are " + c(1, 2) + " and " + c(2, 1) + " → both OK. [2,2] is <b>diagonal</b>, so nothing is known about it yet.",
        add: [[k(1, 2), "OK"], [k(2, 1), "OK"]] },
      { at: k(1, 2), per: "Breeze, no Stench",
        q: "Tap every room that <b>could</b> hold a pit (P?).", ans: [k(1, 3), k(2, 2)],
        why: "A Breeze means a pit in at least one neighbour of " + c(1, 2) + ": [1,1], " + c(1, 3) + " or [2,2]. [1,1] is visited and safe, so the suspects are " + c(1, 3) + " and [2,2]. The agent can't tell which, so it does not gamble: it backs up and goes to the proven-safe " + c(2, 1) + ".",
        add: [[k(1, 2), "B"], [k(1, 3), "P?"], [k(2, 2), "P?"]] },
      { at: k(2, 1), per: "Stench, no Breeze",
        q: "Where <b>must</b> the pit be? Tap one room.", ans: [k(1, 3)],
        why: "No Breeze at " + c(2, 1) + " ⇒ no pit in its neighbours [2,2] and " + c(3, 1) + ". That clears [2,2], so the only suspect left from the previous step, " + c(1, 3) + ", MUST hold the pit. The <b>absence</b> of a percept did the work!",
        add: [[k(2, 1), "S"], [k(1, 3), "P"]], del: [[k(1, 3), "P?"], [k(2, 2), "P?"]] },
      { at: k(2, 1), per: "Stench, no Breeze",
        q: "Where <b>must</b> the Wumpus be? Tap one room.", ans: [k(3, 1)],
        why: "Stench at " + c(2, 1) + " ⇒ the Wumpus is in a neighbour: [1,1], [2,2] or " + c(3, 1) + ". [1,1] is the start square (never the Wumpus). [2,2] is impossible, because then " + c(1, 2) + " would have had a Stench, and it didn't. So the Wumpus is in " + c(3, 1) + ".",
        add: [[k(3, 1), "W"]] },
      { at: k(2, 1), per: "Stench, no Breeze",
        q: "Which unvisited room is now proven OK? Tap one room.", ans: [k(2, 2)],
        why: "[2,2] has no pit (no Breeze at " + c(2, 1) + ") and no Wumpus (no Stench at " + c(1, 2) + ") → OK. The agent moves there next.",
        add: [[k(2, 2), "OK"]] },
      { at: k(2, 2), per: "nothing (no Breeze, no Stench)",
        q: "Tap every <b>newly</b> proven-safe room.", ans: [k(2, 3), k(3, 2)],
        why: "A percept-free room clears all its neighbours. Neighbours of [2,2]: " + c(1, 2) + " and " + c(2, 1) + " (already visited), plus " + c(2, 3) + " and " + c(3, 2) + " → both OK.",
        add: [[k(2, 3), "OK"], [k(3, 2), "OK"]] },
      { at: k(3, 2), per: "Breeze, Glitter, Stench",
        q: "Tap the room that contains the gold.", ans: [k(3, 2)],
        why: "Glitter is sensed <b>only inside the gold's own room</b> (unlike Breeze and Stench, it does not spread to neighbours). So the gold is right here in " + c(3, 2) + " → Grab it. The Stench here comes from the Wumpus in " + c(3, 1) + ".",
        add: [[k(3, 2), "G"]] }
    ];
  }
  var swap = false, steps, i, marks, visited, sel, msg, done;
  function reset(sw) {
    swap = sw; steps = build(swap); i = 0; sel = {}; msg = ""; done = false;
    marks = {}; visited = {};
    addMark("1,1", "OK");
    enter();
  }
  function addMark(key, m) { marks[key] = marks[key] || []; if (marks[key].indexOf(m) < 0) marks[key].push(m); }
  function delMark(key, m) { if (marks[key]) marks[key] = marks[key].filter(function (x) { return x !== m; }); }
  function enter() { visited[steps[i].at] = true; paint(); }
  function finishStep() {
    var s = steps[i];
    (s.del || []).forEach(function (d) { delMark(d[0], d[1]); });
    (s.add || []).forEach(function (a) { addMark(a[0], a[1]); });
    done = true;
  }
  function cellLabel(key) {
    var parts = [];
    if (steps[i].at === key) parts.push("🤖");
    (marks[key] || []).forEach(function (m) { parts.push(m); });
    if (!parts.length && visited[key]) parts.push("·");
    return parts.join(" ") || "&nbsp;";
  }
  function paint() {
    var s = steps[i];
    var rows = "";
    for (var y = 4; y >= 1; y--) {
      rows += "<tr><td class=\"muted\" style=\"padding:0 .3em\">" + y + "</td>";
      for (var x = 1; x <= 4; x++) {
        var key = x + "," + y;
        rows += '<td style="padding:2px"><button class="btn small' + (sel[key] ? " on" : "") + '" data-cell="' + key +
          '" style="width:4.2em;min-height:40px;justify-content:center;font-size:.78rem" aria-label="room ' + key + '">' + cellLabel(key) + "</button></td>";
      }
      rows += "</tr>";
    }
    rows += '<tr><td></td><td class="muted" style="text-align:center">1</td><td class="muted" style="text-align:center">2</td><td class="muted" style="text-align:center">3</td><td class="muted" style="text-align:center">4</td></tr>';
    el.innerHTML =
      '<div class="lab-title">🕹️ Simulate: deduce the cave yourself, one percept at a time</div>' +
      '<div class="lab-row"><button class="btn small' + (!swap ? " on" : "") + '" data-a="c1" style="min-height:34px">Slide cave (pp. 23–28)</button>' +
      '<button class="btn small' + (swap ? " on" : "") + '" data-a="c2" style="min-height:34px">Twin cave (mirrored)</button></div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:.3rem 0"><tbody>' + rows + "</tbody></table></div>" +
      '<div class="muted" style="font-size:.8rem">Room labels are [column, row]. 🤖 = agent · OK = proven safe · P? = possible pit · P = pit · W = Wumpus · B = Breeze · S = Stench · G = gold</div>' +
      "<div><b>Step " + (i + 1) + " / " + steps.length + "</b> — agent in [" + s.at + "] perceives: <b>" + s.per + "</b></div>" +
      "<div>" + s.q + " <span class=\"muted\">(tap rooms to select, tap again to unselect)</span></div>" +
      '<div class="lab-row">' +
      (done ? (i + 1 < steps.length ? '<button class="btn small primary" data-a="next" style="min-height:34px">Next step →</button>' : "")
            : '<button class="btn small primary" data-a="check" style="min-height:34px">Check</button><button class="btn small" data-a="show" style="min-height:34px">Show answer</button>') +
      '<button class="btn small" data-a="reset" style="min-height:34px">Reset</button></div>' +
      '<div class="lab-out">' + msg + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-cell]"), function (b) {
      b.onclick = function () { if (done) return; var kk = b.getAttribute("data-cell"); if (sel[kk]) delete sel[kk]; else sel[kk] = true; paint(); };
    });
    el.querySelector('[data-a="c1"]').onclick = function () { reset(false); };
    el.querySelector('[data-a="c2"]').onclick = function () { reset(true); };
    el.querySelector('[data-a="reset"]').onclick = function () { reset(swap); };
    var ck = el.querySelector('[data-a="check"]');
    if (ck) ck.onclick = function () {
      var picked = Object.keys(sel).sort().join("|"), want = s.ans.slice().sort().join("|");
      if (!Object.keys(sel).length) { msg = '<div class="bad-msg">Tap at least one room first.</div>'; paint(); return; }
      if (picked === want) { msg = '<div class="ok-msg">✅ Correct.</div><p>' + s.why + "</p>"; sel = {}; finishStep(); }
      else {
        var extra = Object.keys(sel).filter(function (kk) { return s.ans.indexOf(kk) < 0; });
        var miss = s.ans.filter(function (kk) { return !sel[kk]; });
        msg = '<div class="bad-msg">❌ Not yet. ' + (extra.length ? "Not provable: [" + extra.join("], [") + "]. " : "") +
          (miss.length ? "You missed " + miss.length + " room(s). " : "") + "Remember: clues spread only up/down/left/right, and use what was NOT sensed too.</div>";
      }
      paint();
    };
    var sh = el.querySelector('[data-a="show"]');
    if (sh) sh.onclick = function () { msg = "<div><b>Answer:</b> [" + s.ans.join("], [") + "]</div><p>" + s.why + "</p>"; sel = {}; finishStep(); paint(); };
    var nx = el.querySelector('[data-a="next"]');
    if (nx) nx.onclick = function () { i++; msg = ""; done = false; sel = {}; enter(); };
    if (done && i + 1 === steps.length) {
      el.querySelector(".lab-out").innerHTML += '<div class="ok-msg">🏆 Gold found with zero guessing — every move was logically proven safe.</div>';
    }
  }
  reset(false);
};

// ---- 7.3: decide entailment by marking the rows where KB is true ----
labs.entailLab = function (el, u) {
  var imp = function (a, b) { return !a || b; };
  var bank = [
    { v: ["A", "B", "C"], kb: [["A \\lor B", function (m) { return m.A || m.B; }], ["\\neg C \\lor A", function (m) { return !m.C || m.A; }]],
      a: ["A \\lor B \\lor C", function (m) { return m.A || m.B || m.C; }], src: "slide p. 36, S₁" },
    { v: ["A", "B", "C"], kb: [["A \\lor B", function (m) { return m.A || m.B; }], ["\\neg C \\lor A", function (m) { return !m.C || m.A; }]],
      a: ["A \\land C", function (m) { return m.A && m.C; }], src: "slide p. 36, S₂" },
    { v: ["A", "B", "C"], kb: [["A \\lor B", function (m) { return m.A || m.B; }], ["\\neg C \\lor A", function (m) { return !m.C || m.A; }]],
      a: ["A", function (m) { return m.A; }], src: "twin of slide p. 36" },
    { v: ["P", "Q"], kb: [["P \\Rightarrow Q", function (m) { return imp(m.P, m.Q); }]],
      a: ["\\neg P", function (m) { return !m.P; }], src: "slide p. 45" },
    { v: ["P", "Q"], kb: [["P \\Rightarrow Q", function (m) { return imp(m.P, m.Q); }], ["P", function (m) { return m.P; }]],
      a: ["Q", function (m) { return m.Q; }], src: "practice" },
    { v: ["P", "Q"], kb: [["P \\Rightarrow Q", function (m) { return imp(m.P, m.Q); }], ["Q", function (m) { return m.Q; }]],
      a: ["P", function (m) { return m.P; }], src: "practice" },
    { v: ["P", "Q"], kb: [["P \\Rightarrow Q", function (m) { return imp(m.P, m.Q); }], ["\\neg Q", function (m) { return !m.Q; }]],
      a: ["\\neg P", function (m) { return !m.P; }], src: "practice" },
    { v: ["P", "Q"], kb: [["P \\lor Q", function (m) { return m.P || m.Q; }], ["\\neg P", function (m) { return !m.P; }]],
      a: ["Q", function (m) { return m.Q; }], src: "practice" },
    { v: ["A", "B", "C"], kb: [["A \\land B", function (m) { return m.A && m.B; }]],
      a: ["A \\lor C", function (m) { return m.A || m.C; }], src: "practice" }
  ];
  /* data-noimp on the placeholder: only problems without ⇒ (7.3 comes before the ⇒ truth table in 7.4) */
  if (el.getAttribute("data-noimp")) bank = bank.filter(function (p) {
    return (p.a[0] + p.kb.map(function (k) { return k[0]; }).join(" ")).indexOf("Rightarrow") < 0;
  });
  var cur, rows, mark, verdict, checked, idx = -1;
  var b1 = function (x) { return x ? "T" : "F"; };
  function fresh() {
    var prev = idx;
    do { idx = Math.floor(Math.random() * bank.length); } while (idx === prev);
    cur = bank[idx];
    rows = [];
    var n = cur.v.length;
    for (var r = 0; r < (1 << n); r++) {
      var m = {};
      for (var j = 0; j < n; j++) m[cur.v[j]] = Boolean((r >> (n - 1 - j)) & 1);
      var kbv = cur.kb.map(function (s) { return s[1](m); });
      rows.push({ m: m, kbv: kbv, kb: kbv.every(Boolean), al: cur.a[1](m) });
    }
    mark = rows.map(function () { return false; });
    verdict = ""; checked = false;
    paint("");
  }
  function kbTex() { return "KB = \\{" + cur.kb.map(function (s) { return s[0]; }).join(",\\; ") + "\\}"; }
  function paint(msg) {
    var head = "<th>KB true here?</th>" + cur.v.map(function (x) { return "<th>$" + x + "$</th>"; }).join("");
    if (checked) head += cur.kb.map(function (s) { return "<th>$" + s[0] + "$</th>"; }).join("") + "<th>$KB$</th><th>$\\alpha$</th>";
    var body = rows.map(function (r, ri) {
      var ok = checked ? (mark[ri] === r.kb ? " ✅" : " ❌") : "";
      var t = '<td style="white-space:nowrap"><button class="btn small' + (mark[ri] ? " on" : "") + '" data-row="' + ri + '" style="min-height:34px;min-width:4.5em;justify-content:center">' + (mark[ri] ? "KB = T" : "—") + "</button>" + ok + "</td>";
      t += cur.v.map(function (x) { return "<td>" + b1(r.m[x]) + "</td>"; }).join("");
      if (checked) {
        t += r.kbv.map(function (x) { return "<td>" + b1(x) + "</td>"; }).join("") +
          "<td><b>" + b1(r.kb) + "</b></td><td><b>" + b1(r.al) + "</b>" + (r.kb && !r.al ? " ← counterexample" : "") + "</td>";
      }
      return "<tr>" + t + "</tr>";
    }).join("");
    el.innerHTML =
      '<div class="lab-title">🧪 Try it: decide $KB \\models \\alpha$ with a truth table</div>' +
      "<div>$" + kbTex() + "$ &nbsp; and &nbsp; $\\alpha = " + cur.a[0] + "$ <span class=\"muted\">(" + cur.src + ")</span></div>" +
      "<div><b>1)</b> Tap every row (model) where <b>all</b> KB sentences are true. <b>2)</b> Then judge entailment using only those rows.</div>" +
      '<div style="overflow-x:auto"><table class="data"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>" +
      '<div class="lab-row">2) Verdict: <button class="btn small' + (verdict === "yes" ? " on" : "") + '" data-v="yes" style="min-height:34px">$KB \\models \\alpha$</button>' +
      '<button class="btn small' + (verdict === "no" ? " on" : "") + '" data-v="no" style="min-height:34px">$KB \\not\\models \\alpha$</button></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check" style="min-height:34px">Check</button>' +
      '<button class="btn small" data-a="show" style="min-height:34px">Show answer</button>' +
      '<button class="btn small" data-a="new" style="min-height:34px">New problem</button></div>' +
      '<div class="lab-out">' + (msg || "") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-row]"), function (b) {
      b.onclick = function () { var ri = +b.getAttribute("data-row"); mark[ri] = !mark[ri]; checked = false; paint(""); };
    });
    Array.prototype.forEach.call(el.querySelectorAll("[data-v]"), function (b) {
      b.onclick = function () { var v = b.getAttribute("data-v"); verdict = verdict === v ? "" : v; checked = false; paint(""); };
    });
    el.querySelector('[data-a="check"]').onclick = function () { checked = true; paint(explain(true)); };
    el.querySelector('[data-a="show"]').onclick = function () {
      mark = rows.map(function (r) { return r.kb; }); verdict = entails() ? "yes" : "no"; checked = true; paint(explain(false));
    };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function entails() { return rows.every(function (r) { return !r.kb || r.al; }); }
  function explain(grade) {
    var kbRows = rows.filter(function (r) { return r.kb; }).length;
    var ce = rows.filter(function (r) { return r.kb && !r.al; });
    var rowsOk = rows.every(function (r, ri) { return mark[ri] === r.kb; });
    var e = entails();
    var vOk = verdict === (e ? "yes" : "no");
    var head = "";
    if (grade) {
      head = (rowsOk && vOk) ? '<div class="ok-msg">✅ Rows and verdict both correct.</div>'
        : '<div class="bad-msg">' + (rowsOk ? "✅ KB rows" : "❌ KB rows (a row counts only if EVERY KB sentence is T)") + " · " +
          (verdict ? (vOk ? "✅ Verdict" : "❌ Verdict") : "⚪ pick a verdict") + "</div>";
    }
    var why = e
      ? "$\\alpha$ is True in all " + kbRows + " rows where $KB$ is True, so $M(KB) \\subseteq M(\\alpha)$ → <b>$KB \\models \\alpha$</b>. Rows where $KB$ is False are ignored."
      : "In " + ce.length + " row(s) $KB$ is True but $\\alpha$ is False (marked ← counterexample), e.g. " +
        cur.v.map(function (x) { return x + " = " + b1(ce[0].m[x]); }).join(", ") + ". One counterexample is enough → <b>$KB \\not\\models \\alpha$</b>.";
    return head + "<p>" + why + "</p>";
  }
  fresh();
};
