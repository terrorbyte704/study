// Lecture 5 (Informed Search) interactive labs.
// Each lab mounts into <div class="lab" data-lab="name">.

labs.greedyTraceLab = function (el, u) {
  var h, goal, trace, path, children;
  children = { S: ["A", "B"], A: ["C", "D"], B: ["E", "F"], C: [], D: [], E: [], F: [] };

  function fresh() {
    var leaves = ["C", "D", "E", "F"];
    goal = leaves[Math.floor(Math.random() * leaves.length)];
    var pool = u.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    h = { S: u.rand(6, 12, 1) };
    var idx = 0;
    ["A", "B", "C", "D", "E", "F"].forEach(function (n) {
      h[n] = n === goal ? 0 : pool[idx++];
    });
    // Ensure interesting backtracking sometimes: nothing ties because pool values are distinct
    var pq = [{ n: "S", h: h.S, p: ["S"] }];
    trace = [];
    path = [];
    while (pq.length) {
      pq.sort(function (x, y) { return x.h - y.h || (x.n < y.n ? -1 : 1); });
      var cur = pq.shift();
      var added = children[cur.n].map(function (c) { return { n: c, h: h[c], p: cur.p.concat([c]) }; });
      if (cur.n !== goal) {
        added.forEach(function (a) { pq.push(a); });
      }
      var snap = pq.slice().sort(function (x, y) { return x.h - y.h || (x.n < y.n ? -1 : 1); })
        .map(function (x) { return x.n + "(" + x.h + ")"; }).join(", ");
      trace.push({ pop: cur.n, hv: cur.h, added: added.map(function (a) { return a.n + "(" + a.h + ")"; }).join(", ") || "none", queue: cur.n === goal ? "Goal reached!" : snap });
      if (cur.n === goal) { path = cur.p; break; }
    }
    paint(false, "");
  }

  function svgTree() {
    var pos = { S: [240, 26], A: [120, 82], B: [360, 82], C: [60, 146], D: [180, 146], E: [300, 146], F: [420, 146] };
    var edges = [["S", "A"], ["S", "B"], ["A", "C"], ["A", "D"], ["B", "E"], ["B", "F"]];
    var out = '<svg viewBox="0 0 480 182" width="480" style="max-width:100%;display:block;margin:8px auto">';
    edges.forEach(function (e) {
      out += '<line x1="' + pos[e[0]][0] + '" y1="' + pos[e[0]][1] + '" x2="' + pos[e[1]][0] + '" y2="' + pos[e[1]][1] + '" class="s-line" stroke-width="1.8"/>';
    });
    Object.keys(pos).forEach(function (k) {
      var isG = k === goal;
      var clsFill = isG ? "f-hot" : (k === "S" ? "f-accent2" : "f-card");
      var clsStroke = isG ? "s-hot" : (k === "S" ? "s-accent2" : "s-accent");
      out += '<circle cx="' + pos[k][0] + '" cy="' + pos[k][1] + '" r="17" class="' + clsFill + '"' + (isG || k === "S" ? ' opacity=".3"' : '') + '/>';
      out += '<circle cx="' + pos[k][0] + '" cy="' + pos[k][1] + '" r="17" class="' + clsStroke + '" stroke-width="2"/>';
      out += '<text x="' + (pos[k][0] - 5) + '" y="' + (pos[k][1] + 5) + '" font-size="13" font-weight="700">' + k + '</text>';
      out += '<text x="' + (pos[k][0] + 21) + '" y="' + (pos[k][1] + 4) + '" font-size="11" class="' + (isG ? "f-hot" : "t-muted") + '">h=' + h[k] + (isG ? " ★" : "") + '</text>';
    });
    out += '</svg>';
    return out;
  }

  function steps() {
    var rows = trace.map(function (t, i) {
      return '<tr><td>' + (i + 1) + '</td><td><b>' + t.pop + '</b> (' + t.hv + ')</td><td>' + t.added + '</td><td>' + t.queue + '</td></tr>';
    }).join("");
    var expOrder = trace.map(function (t) { return t.pop; }).join(", ");
    return '<table class="data"><thead><tr><th>Step</th><th>Popped (min $h$)</th><th>Added</th><th>Priority queue</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p><b>Expansion order:</b> <code>' + expOrder + '</code> · <b>Solution path:</b> <code>' + path.join(" → ") + '</code></p>';
  }

  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Greedy best-first search tree trace ($f(n) = h(n)$)</div>' +
      '<div>Start at <b>S</b>, reach goal <b>' + goal + '</b> ($h=0$, marked ★). Enter the exact <b>order of expanded nodes</b>:</div>' +
      svgTree() +
      '<div class="lab-row">Expansion order (e.g. S, A, C) <input type="text" data-k="ord" style="width:16em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }

  function check() {
    var raw = el.querySelector('[data-k="ord"]').value.trim();
    var given = raw.toUpperCase().replace(/[^A-Z]/g, " ").trim().split(/\s+/).filter(Boolean);
    var expected = trace.map(function (t) { return t.pop; });
    var ok = given.length === expected.length && given.every(function (v, i) { return v === expected[i]; });
    paint(false, ok
      ? '<div class="ok-msg">✅ Correct! Expansion order is ' + expected.join(", ") + ' (path: ' + path.join(" → ") + ').</div>'
      : '<div class="bad-msg">❌ Not quite. Remember Greedy pops the smallest $h(n)$ from the <b>entire</b> priority queue at every step. Click "Show steps" to inspect the queue.</div>');
    el.querySelector('[data-k="ord"]').value = raw;
  }

  fresh();
};

labs.astarLab = function (el, u) {
  var w, h, hStar, fA, fB, nextAstar, nextGreedy, isAdm, badNode;

  function fresh() {
    var okGen = false;
    while (!okGen) {
      w = {
        SA: u.rand(2, 7, 1),
        SB: u.rand(2, 7, 1),
        AC: u.rand(2, 6, 1),
        CG: u.rand(2, 6, 1),
        BG: u.rand(4, 12, 1)
      };
      hStar = {
        G: 0,
        C: w.CG,
        A: w.AC + w.CG,
        B: w.BG
      };
      hStar.S = Math.min(w.SA + hStar.A, w.SB + hStar.B);

      h = {
        S: u.rand(Math.max(1, hStar.S - 3), hStar.S, 1),
        A: u.rand(1, hStar.A, 1),
        B: u.rand(1, hStar.B, 1),
        C: u.rand(1, hStar.C, 1),
        G: 0
      };
      isAdm = Math.random() < 0.5;
      badNode = null;
      if (!isAdm) {
        var cands = ["A", "B", "C"];
        badNode = cands[Math.floor(Math.random() * cands.length)];
        h[badNode] = hStar[badNode] + u.rand(1, 4, 1);
      }
      fA = w.SA + h.A;
      fB = w.SB + h.B;
      if (fA !== fB && h.A !== h.B) okGen = true;
    }
    nextAstar = fA < fB ? "A" : "B";
    nextGreedy = h.A < h.B ? "A" : "B";
    paint(false, "");
  }

  function steps() {
    var admLines = ["S", "A", "B", "C", "G"].map(function (n) {
      var ok = h[n] <= hStar[n];
      return n + ': $h(' + n + ') = ' + h[n] + (ok ? ' \\le ' : ' \\gt ') + 'h^*(' + n + ') = ' + hStar[n] + '$' + (ok ? ' ✓' : ' <b>(overestimates!)</b>');
    }).join("<br>");
    return '<ol class="steps">' +
      '<li><b>Formula:</b> $f(n) = g(n) + h(n)$ for A*, and $f(n) = h(n)$ for Greedy.</li>' +
      '<li><b>Compute $f(A)$ and $f(B)$ after expanding S:</b>' +
      '<div class="math-line">$$f(A) = g(A) + h(A) = ' + w.SA + ' + ' + h.A + ' = \\mathbf{' + fA + '}$$</div>' +
      '<div class="math-line">$$f(B) = g(B) + h(B) = ' + w.SB + ' + ' + h.B + ' = \\mathbf{' + fB + '}$$</div></li>' +
      '<li><b>Next expansion choice:</b> A* pops min $f$ → <b>' + nextAstar + '</b> ($' + Math.min(fA, fB) + ' \\lt ' + Math.max(fA, fB) + '$). Greedy pops min $h$ → <b>' + nextGreedy + '</b> ($' + Math.min(h.A, h.B) + ' \\lt ' + Math.max(h.A, h.B) + '$).</li>' +
      '<li><b>True shortest remaining costs $h^*(n)$ &amp; admissibility check ($0 \\le h(n) \\le h^*(n)$):</b><br>' + admLines + '<br>Verdict: <b>' + (isAdm ? "Admissible (yes)" : "Inadmissible (no) — " + badNode + " overestimates!") + '</b></li>' +
      '</ol>';
  }

  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: A* evaluation $f(n) = g(n) + h(n)$, Greedy vs. A* choice &amp; admissibility</div>' +
      '<div><b>Directed edges (costs):</b> $S\\to A: ' + w.SA + '$, &nbsp; $S\\to B: ' + w.SB + '$, &nbsp; $A\\to C: ' + w.AC + '$, &nbsp; $C\\to G: ' + w.CG + '$, &nbsp; $B\\to G: ' + w.BG + '$</div>' +
      '<table class="data"><thead><tr><th>Node</th><th>S</th><th>A</th><th>B</th><th>C</th><th>G (Goal)</th></tr></thead><tbody><tr><td>$h(n)$</td><td>' + h.S + '</td><td>' + h.A + '</td><td>' + h.B + '</td><td>' + h.C + '</td><td>0</td></tr></tbody></table>' +
      '<div class="lab-row">$f(A)$ <input type="number" step="1" data-k="fa" style="width:5em"> &nbsp; $f(B)$ <input type="number" step="1" data-k="fb" style="width:5em"></div>' +
      '<div class="lab-row">Next expanded by A* (A or B) <input type="text" data-k="na" style="width:4em"> &nbsp; Next by Greedy (A or B) <input type="text" data-k="ng" style="width:4em"> &nbsp; Admissible? (yes/no) <input type="text" data-k="adm" style="width:5em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }

  function check() {
    var g = function (k) { return el.querySelector('[data-k="' + k + '"]').value.trim(); };
    var okFa = g("fa") !== "" && parseInt(g("fa"), 10) === fA;
    var okFb = g("fb") !== "" && parseInt(g("fb"), 10) === fB;
    var okNa = g("na").toUpperCase() === nextAstar;
    var okNg = g("ng").toUpperCase() === nextGreedy;
    var admIn = g("adm").toLowerCase();
    var okAdm = (isAdm && (admIn === "yes" || admIn === "y" || admIn === "true")) ||
                (!isAdm && (admIn === "no" || admIn === "n" || admIn === "false"));
    var res = [["f(A)", okFa], ["f(B)", okFb], ["A* next", okNa], ["Greedy next", okNg], ["Admissible", okAdm]];
    var all = res.every(function (r) { return r[1]; });
    var vals = {}; ["fa", "fb", "na", "ng", "adm"].forEach(function (k) { vals[k] = g(k); });
    paint(false, all
      ? '<div class="ok-msg">✅ All 5 answers correct!</div>'
      : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>');
    Object.keys(vals).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }

  fresh();
};
