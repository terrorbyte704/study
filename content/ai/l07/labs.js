// Lecture 7 labs. Each lab mounts into <div class="lab" data-lab="name">.
labs.propeval = function (el, u) {
  var SYMS = ["P", "Q", "R"];
  var OPS = { and: "\\land", or: "\\lor", imp: "\\Rightarrow", iff: "\\Leftrightarrow" };
  var sent, model, steps;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function leaf() { var s = { t: "sym", s: pick(SYMS) }; return Math.random() < 0.35 ? { t: "not", a: s } : s; }
  function node(d) {
    if (d === 0) return leaf();
    var n = { t: pick(["and", "or", "imp", "iff", "and", "or", "imp"]), a: node(d - 1), b: Math.random() < 0.5 ? leaf() : node(d - 1) };
    var core = function (z) { return z.t === "not" ? z.a : z; };
    while (core(n.a).t === "sym" && core(n.b).t === "sym" && core(n.a).s === core(n.b).s) n.b = leaf();
    if (Math.random() < 0.5) { var x = n.a; n.a = n.b; n.b = x; }
    return Math.random() < 0.15 ? { t: "not", a: n } : n;
  }
  function tex(n, top) {
    if (n.t === "sym") return n.s;
    if (n.t === "not") return "\\neg " + (n.a.t === "sym" || n.a.t === "not" ? tex(n.a) : "(" + tex(n.a, true) + ")");
    var s = tex(n.a) + " " + OPS[n.t] + " " + tex(n.b);
    return top ? s : "(" + s + ")";
  }
  function ev(n) {
    var v;
    if (n.t === "sym") return model[n.s];
    if (n.t === "not") { v = !ev(n.a); }
    else {
      var a = ev(n.a), b = ev(n.b);
      v = n.t === "and" ? a && b : n.t === "or" ? a || b : n.t === "imp" ? (!a || b) : a === b;
    }
    steps.push("$" + tex(n, true) + "$ = <b>" + (v ? "true" : "false") + "</b>" + why(n));
    return v;
  }
  function TF(x) { return x ? "T" : "F"; }
  function why(n) {
    if (n.t === "not") return " (¬ flips " + TF(evq(n.a)) + ")";
    var a = evq(n.a), b = evq(n.b);
    var rule = { and: "∧ is T only if both are T", or: "∨ is T if at least one is T", imp: "⇒ is F only for T ⇒ F", iff: "⇔ is T when both sides match" }[n.t];
    return " (" + TF(a) + " " + { and: "∧", or: "∨", imp: "⇒", iff: "⇔" }[n.t] + " " + TF(b) + ": " + rule + ")";
  }
  function evq(n) { var s = steps; steps = []; var v = ev(n); steps = s; return v; }
  var answer;
  function fresh() {
    do { sent = node(2); } while (sent.t === "sym");
    model = {}; SYMS.forEach(function (s) { model[s] = Math.random() < 0.5; });
    steps = []; answer = ev(sent);
    paint(false, "");
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: evaluate a sentence in a model</div>' +
      '<div>Sentence: $' + tex(sent, true) + '$</div>' +
      '<div class="lab-row">Model: ' + SYMS.map(function (s) { return "$" + s + " = " + (model[s] ? "true" : "false") + "$"; }).join(", ") + '</div>' +
      '<div class="lab-row">The sentence is: <button class="btn small" data-v="1">true</button><button class="btn small" data-v="0">false</button></div>' +
      '<div class="lab-row"><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? '<ol class="steps">' + steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ol><div class="verdict">Answer: ' + (answer ? "true" : "false") + '</div>' : "") + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll("[data-v]"), function (b) {
      b.onclick = function () {
        var g = b.getAttribute("data-v") === "1";
        paint(false, g === answer ? '<div class="ok-msg">✅ Correct: the sentence is ' + (answer ? "true" : "false") + '.</div>' : '<div class="bad-msg">❌ Not quite. Evaluate the innermost brackets first, then work outwards (Show steps).</div>');
      };
    });
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  fresh();
};

labs.entail = function (el, u) {
  var POOL = [
    { tex: "P \\Rightarrow Q", f: function (m) { return !m.P || m.Q; } },
    { tex: "P \\lor Q", f: function (m) { return m.P || m.Q; } },
    { tex: "P \\land Q", f: function (m) { return m.P && m.Q; } },
    { tex: "\\neg P", f: function (m) { return !m.P; } },
    { tex: "Q", f: function (m) { return m.Q; } },
    { tex: "P", f: function (m) { return m.P; } },
    { tex: "\\neg Q \\lor R", f: function (m) { return !m.Q || m.R; } },
    { tex: "Q \\Rightarrow R", f: function (m) { return !m.Q || m.R; } },
    { tex: "P \\lor R", f: function (m) { return m.P || m.R; } },
    { tex: "\\neg R", f: function (m) { return !m.R; } },
    { tex: "P \\Leftrightarrow R", f: function (m) { return m.P === m.R; } },
    { tex: "R", f: function (m) { return m.R; } },
    { tex: "P \\land R", f: function (m) { return m.P && m.R; } },
    { tex: "\\neg P \\lor R", f: function (m) { return !m.P || m.R; } },
    { tex: "Q \\lor R", f: function (m) { return m.Q || m.R; } }
  ];
  var kb, alpha, rows, entailed;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function models() { var r = []; [true, false].forEach(function (p) { [true, false].forEach(function (q) { [true, false].forEach(function (rr) { r.push({ P: p, Q: q, R: rr }); }); }); }); return r; }
  function fresh() {
    var want = Math.random() < 0.5, tries = 0;
    do {
      var a = pick(POOL), b = pick(POOL);
      kb = a === b ? [a] : [a, b];
      alpha = pick(POOL);
      rows = models().map(function (m) { return { m: m, kb: kb.every(function (s) { return s.f(m); }), al: alpha.f(m) }; });
      var sat = rows.some(function (r) { return r.kb; });
      entailed = rows.every(function (r) { return !r.kb || r.al; });
      tries++;
    } while ((!sat || entailed !== want || kb.indexOf(alpha) >= 0) && tries < 400);
    paint(false, "");
  }
  function T(x) { return x ? "T" : "F"; }
  function kbTex() { return kb.map(function (s) { return "(" + s.tex + ")"; }).join(" \\land "); }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: does KB entail α? (model checking)</div>' +
      '<div>KB $= ' + kbTex() + '$ &nbsp;&nbsp; α $= ' + alpha.tex + '$ &nbsp;&nbsp; (symbols P, Q, R: $2^3 = 8$ models)</div>' +
      '<div class="lab-row">KB ⊨ α ? <button class="btn small" data-v="1">Yes, entailed</button><button class="btn small" data-v="0">No, not entailed</button></div>' +
      '<div class="lab-row"><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll("[data-v]"), function (b) {
      b.onclick = function () {
        var g = b.getAttribute("data-v") === "1";
        paint(false, g === entailed ? '<div class="ok-msg">✅ Correct: KB ' + (entailed ? "entails" : "does not entail") + ' α.</div>' : '<div class="bad-msg">❌ Not quite. Look only at rows where KB is T: is α T in all of them? (Show steps)</div>');
      };
    });
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function steps() {
    var h = '<ol class="steps"><li>List all 8 models and compute KB (every conjunct must be T) and α.</li></ol>' +
      '<table class="data"><thead><tr><th>P</th><th>Q</th><th>R</th>' + kb.map(function (s) { return "<th>$" + s.tex + "$</th>"; }).join("") + '<th>KB</th><th>α</th><th></th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var mark = r.kb ? (r.al ? "✓" : "✗ counterexample") : "";
      h += "<tr><td>" + T(r.m.P) + "</td><td>" + T(r.m.Q) + "</td><td>" + T(r.m.R) + "</td>" + kb.map(function (s) { return "<td>" + T(s.f(r.m)) + "</td>"; }).join("") +
        "<td>" + (r.kb ? "<b>T</b>" : "F") + "</td><td>" + (r.kb ? "<b>" + T(r.al) + "</b>" : T(r.al)) + "</td><td>" + mark + "</td></tr>";
    });
    h += "</tbody></table>";
    var bad = rows.filter(function (r) { return r.kb && !r.al; });
    h += '<ol class="steps" start="2"><li>Keep only the rows where KB = T (' + rows.filter(function (r) { return r.kb; }).length + ' rows).</li>' +
      '<li>' + (bad.length ? 'α is F in ' + bad.length + ' of them, e.g. P = ' + T(bad[0].m.P) + ', Q = ' + T(bad[0].m.Q) + ', R = ' + T(bad[0].m.R) + '.' : 'α is T in every one of them.') + '</li></ol>' +
      '<div class="verdict">Answer: KB ' + (entailed ? "⊨" : "⊭") + ' α</div>';
    return h;
  }
  fresh();
};
