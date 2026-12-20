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
