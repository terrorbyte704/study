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

// Lecture 5 step-by-step Greedy / A* simulator (predict the next expansion). Shared engine is local to this IIFE.
(function () {

  // ===== Search stepper engine (shared code, local to this file) =====
  // Tap the frontier entry you predict is expanded next; the engine checks the strategy's rule and explains.
  var SN = { FREE: "You choose", BFS: "BFS", DFS: "DFS", DLS: "DLS", IDS: "IDS", UCS: "UCS", GREEDY: "Greedy", ASTAR: "A*" };
  var RULE = {
    FREE: "Any frontier node may be expanded next. A search <b>strategy</b> is exactly the rule that fixes this order.",
    BFS: "BFS uses a <b>FIFO queue</b>: the <b>oldest</b> frontier entry is expanded first (level by level).",
    DFS: "DFS uses a <b>LIFO stack</b>: the <b>newest</b> frontier entry is expanded first (dive deep, then backtrack).",
    DLS: "DLS = DFS (LIFO stack) with depth limit $L$: a node at depth $L$ is popped but gets <b>no children</b>.",
    IDS: "IDS runs DLS with $L = 0, 1, 2, \\dots$, restarting from the root each time, until the goal is popped.",
    UCS: "UCS uses a <b>priority queue on $g(n)$</b>: the lowest path cost so far is expanded first (ties alphabetical).",
    GREEDY: "Greedy best-first uses a <b>priority queue on $f(n) = h(n)$</b>: the node that looks closest to the goal first (ties alphabetical).",
    ASTAR: "A* uses a <b>priority queue on $f(n) = g(n) + h(n)$</b>: lowest estimated total cost first (ties alphabetical)."
  };
  function isLIFO(st) { return st === "DFS" || st === "DLS" || st === "IDS"; }
  function isPQ(st) { return st === "UCS" || st === "GREEDY" || st === "ASTAR"; }

  function buildAdj(P) {
    var adj = {};
    Object.keys(P.nodes).forEach(function (n) { adj[n] = []; });
    P.edges.forEach(function (e) {
      adj[e[0]].push({ to: e[1], w: e[2] });
      if (!P.directed) adj[e[1]].push({ to: e[0], w: e[2] });
    });
    Object.keys(adj).forEach(function (n) { adj[n].sort(function (a, b) { return a.to < b.to ? -1 : 1; }); });
    return adj;
  }
  function simNew(P, st, mode, L) {
    var S = { P: P, st: st, mode: mode, adj: buildAdj(P), fr: [], ord: 0, order: [], log: [], done: false, fail: false,
      goalE: null, peak: 1, L: st === "IDS" ? 0 : L, cut: false, explored: {}, iters: [], cur: [], root: null, mistakes: 0 };
    S.root = simMk(S, P.start, null, 0);
    S.fr.push(S.root);
    return S;
  }
  function simMk(S, s, par, w) {
    var e = { s: s, p: par, g: par ? par.g + w : 0, w: w, d: par ? par.d + 1 : 0, h: S.P.h ? S.P.h[s] : 0,
      ord: S.ord++, kids: [], skipped: [], exp: false };
    if (par) par.kids.push(e);
    return e;
  }
  function simVal(S, e) { return S.st === "UCS" ? e.g : S.st === "GREEDY" ? e.h : e.g + e.h; }
  function simBefore(S, a, b) { // true if a pops before b
    if (S.st === "BFS" || S.st === "FREE") return a.ord < b.ord;
    if (isLIFO(S.st)) return a.ord > b.ord;
    var va = simVal(S, a), vb = simVal(S, b);
    if (va !== vb) return va < vb;
    if (a.s !== b.s) return a.s < b.s;
    return a.ord < b.ord;
  }
  function simPick(S) {
    if (!S.fr.length) return -1;
    var b = 0;
    for (var i = 1; i < S.fr.length; i++) if (simBefore(S, S.fr[i], S.fr[b])) b = i;
    return b;
  }
  function simPopOrder(S) { return S.fr.slice().sort(function (a, b) { return simBefore(S, a, b) ? -1 : 1; }); }
  function simExpand(S, idx) {
    var e = S.fr.splice(idx, 1)[0];
    var r = { e: e, added: [], skipped: [], replaced: [], goal: false, cutoff: false, restart: null, fail: false, L: S.L };
    e.exp = true; S.order.push(e); S.cur.push(e);
    if (e.s === S.P.goal) {
      r.goal = true; S.done = true; S.goalE = e; S.iters.push({ L: S.L, v: S.cur });
      S.log.push({ r: r, fr: [] });
      return r;
    }
    if (S.mode === "graph") S.explored[e.s] = true;
    if ((S.st === "DLS" || S.st === "IDS") && e.d >= S.L) { r.cutoff = true; S.cut = true; }
    else {
      var fresh = [];
      S.adj[e.s].forEach(function (nb) {
        var g2 = e.g + nb.w;
        if (S.mode === "graph") {
          if (S.explored[nb.to]) { r.skipped.push({ s: nb.to, why: "already explored" }); e.skipped.push({ s: nb.to, why: "already explored" }); return; }
          var k = null;
          S.fr.forEach(function (x) { if (x.s === nb.to) k = x; });
          if (k) {
            if ((S.st === "UCS" || S.st === "ASTAR") && g2 < k.g) {
              var old = k.g, pk = k.p.kids;
              pk.splice(pk.indexOf(k), 1);
              k.p = e; k.g = g2; k.w = nb.w; k.d = e.d + 1; e.kids.push(k);
              r.replaced.push({ e: k, old: old });
            } else {
              var why = "already in the frontier" + (isPQ(S.st) ? " with g = " + k.g + " ≤ " + g2 : "");
              r.skipped.push({ s: nb.to, why: why }); e.skipped.push({ s: nb.to, why: why });
            }
            return;
          }
        }
        fresh.push(simMk(S, nb.to, e, nb.w));
      });
      if (isLIFO(S.st) && fresh.length) {
        var base = fresh[0].ord;
        fresh.forEach(function (x, i) { x.ord = base + fresh.length - 1 - i; });
      }
      S.fr = S.fr.concat(fresh);
      r.added = fresh;
    }
    if (S.fr.length > S.peak) S.peak = S.fr.length;
    if (!S.fr.length) {
      S.iters.push({ L: S.L, v: S.cur });
      if (S.st === "IDS" && S.cut) {
        r.restart = S.L + 1; S.L++; S.cut = false; S.explored = {}; S.cur = [];
        S.root = simMk(S, S.P.start, null, 0); S.fr = [S.root];
      } else { r.fail = true; S.done = true; S.fail = true; }
    }
    S.log.push({ r: r, fr: simPopOrder(S) });
    return r;
  }
  function simPath(e) { var p = []; while (e) { p.unshift(e.s); e = e.p; } return p; }
  function simRun(P, st, mode, L) {
    var S = simNew(P, st, mode, L), guard = 0;
    while (!S.done && guard++ < 500) simExpand(S, simPick(S));
    return S;
  }
  // ===== UI =====
  function stepper(el, u, cfg) {
    var uid = "stp" + Math.floor(Math.random() * 1e6);
    var P, st, mode, L, S, exam = false, showTrace = false, msg = "";
    var BTN = ' style="min-height:34px"';

    function load(i) {
      P = cfg.problems[i]; P.idx = i;
      if (!P.goal0) P.goal0 = P.goal;
      if (P.strategies.indexOf(st) < 0) st = P.strategies[0];
      if (!P.modes || P.modes.indexOf(mode) < 0) mode = (P.modes || ["tree"])[0];
      if (P.limits && P.limits.indexOf(L) < 0) L = P.limits[P.limits.length - 1];
      reset();
    }
    function reset() { S = simNew(P, st, mode, L); msg = ""; paint(); }
    function nm(s) { return (P.short && P.short[s]) || s; }
    function valTxt(e) {
      if (st === "UCS" || st === "FREE") return e.p ? "g = " + e.p.g + " + " + e.w + " = " + e.g : "g = 0";
      if (st === "GREEDY") return "h = " + e.h;
      if (st === "ASTAR") return (e.p ? "g = " + e.p.g + " + " + e.w + " = " + e.g : "g = 0") + ", f = " + e.g + " + " + e.h + " = " + (e.g + e.h);
      return "depth " + e.d;
    }
    function keyName() { return st === "UCS" ? "g" : st === "GREEDY" ? "h" : "f"; }
    function short(e) {
      if (isPQ(st)) return nm(e.s) + "(" + simVal(S, e) + ")";
      if (st === "FREE" && P.weighted) return nm(e.s) + "(" + e.g + ")";
      return nm(e.s);
    }
    function chipSub(e) {
      var via = e.p ? "← " + nm(e.p.s) : "start";
      if (exam) return via;
      if (st === "UCS" || st === "FREE") return via + (P.weighted ? " · g=" + e.g : "");
      if (st === "GREEDY") return via + " · h=" + e.h;
      if (st === "ASTAR") return via + " · g=" + e.g + ", h=" + e.h;
      return via + " · d=" + e.d;
    }
    function reason(e) {
      if (st === "BFS") return "oldest entry in the FIFO queue";
      if (isLIFO(st)) return "newest entry on the LIFO stack";
      if (st === "UCS") return "lowest g = " + e.g;
      if (st === "GREEDY") return "lowest h = " + e.h;
      if (st === "ASTAR") return "lowest f = " + e.g + " + " + e.h + " = " + (e.g + e.h);
      return "";
    }
    function onPath(e) { var a = []; var x = e.p; while (x) { a.push(x.s); x = x.p; } return a; }
    function okMsg(r, auto) {
      var e = r.e, out = [];
      out.push((auto ? "▶️ Done for you: " : "✅ ") + "<b>Expand " + nm(e.s) + "</b>" + (reason(e) ? " — " + reason(e) : "") + ".");
      if (r.goal) {
        out.push("🎯 <b>Goal test passes</b>: " + nm(e.s) + " is the goal and it was just <b>popped</b> → STOP.");
        return '<div class="ok-msg">' + out.join("<br>") + "</div>" + summary();
      }
      out.push("Goal test: " + nm(e.s) + " is not the goal.");
      var txt = [];
      if (r.cutoff) txt.push("✂️ Depth " + e.d + " = L → cutoff: no children are generated.");
      if (r.added.length) txt.push("Added: " + r.added.map(function (x) { return "<b>" + nm(x.s) + "</b>" + (st === "BFS" || isLIFO(st) ? "" : " (" + valTxt(x) + ")"); }).join(", ") +
        (isLIFO(st) && r.added.length > 1 ? " — pushed so that " + nm(r.added[0].s) + " ends up on top." : "."));
      else if (!r.cutoff) txt.push("No children added.");
      r.skipped.forEach(function (k) { txt.push("✂ Skipped " + nm(k.s) + " (" + k.why + ")."); });
      r.replaced.forEach(function (k) { txt.push("♻️ " + nm(k.e.s) + " updated: cheaper path via " + nm(e.s) + ", g " + k.old + " → " + k.e.g + "."); });
      if (S.mode === "tree" && !P.directed) r.added.forEach(function (x) {
        if (onPath(x).indexOf(x.s) >= 0) txt.push("🔁 " + nm(x.s) + " repeats a state already on this path — tree search does not check for repeated states.");
      });
      if (r.added.some(function (x) { return x.s === P.goal; }) || r.replaced.some(function (x) { return x.e.s === P.goal; }))
        txt.push("⚠️ The goal " + nm(P.goal) + " was only <b>generated</b> — the goal test happens when it is <b>popped</b>, so keep going.");
      if (r.restart !== null) txt.push("🔄 Frontier empty, but a cutoff happened → IDS <b>restarts from the root</b> with L = " + r.restart + ".");
      if (r.fail) txt.push("❌ Frontier empty: the goal was <b>not found</b>" + (st === "DLS" ? " — it is deeper than L = " + S.L + ", so DLS is not complete." : "."));
      return '<div class="ok-msg">' + out.join("<br>") + '</div><div>' + txt.join("<br>") + "</div>" + (r.fail ? summary() : "");
    }
    function whyWrong(p, c) {
      var t = "❌ Not " + nm(p.s) + (p.p ? " (via " + nm(p.p.s) + ")" : "") + ". ";
      if (st === "BFS") t += "BFS takes the <b>oldest</b> entry (FIFO): " + nm(c.s) + " has been waiting longer.";
      else if (isLIFO(st)) t += "The stack pops the <b>newest</b> entry (LIFO): " + nm(c.s) + " was pushed more recently.";
      else {
        var vp = simVal(S, p), vc = simVal(S, c), k = keyName();
        var ex = function (e) { return st === "ASTAR" ? e.g + " + " + e.h + " = " + (e.g + e.h) : String(simVal(S, e)); };
        if (vp > vc) t += nm(p.s) + " has " + k + " = " + ex(p) + ", but " + nm(c.s) + (c.p ? " (via " + nm(c.p.s) + ")" : "") + " has a smaller " + k + " = " + ex(c) + ".";
        else if (p.s !== c.s) t += "Tie at " + k + " = " + vc + ": ties are broken alphabetically → " + nm(c.s) + ".";
        else t += "Both are " + nm(c.s) + " with the same " + k + ": the older entry goes first.";
      }
      return '<div class="bad-msg">' + t + " Try again.</div>";
    }
    function summary() {
      var h = "";
      if (S.goalE) {
        var path = simPath(S.goalE);
        h += "<p><b>Path:</b> " + path.map(nm).join(" → ") + (P.weighted ? " · <b>Cost:</b> " + S.goalE.g : " · <b>Depth:</b> " + S.goalE.d) + "</p>";
      }
      if (st === "IDS") h += "<p><b>Iterations:</b> " + S.iters.map(function (it) { return "L = " + it.L + ": " + it.v.map(function (x) { return nm(x.s); }).join(", ") + " (" + it.v.length + ")"; }).join("<br>") +
        "<br><b>Total visits:</b> " + S.iters.map(function (it) { return it.v.length; }).join(" + ") + " = " + S.order.length + "</p>";
      else h += "<p><b>Expanded order:</b> " + S.order.map(short).join(", ") + " (" + S.order.length + " expansions)</p>";
      h += "<p><b>Peak frontier size:</b> " + S.peak + " entries · <b>Wrong guesses:</b> " + S.mistakes + "</p>";
      var rm = P.remark && (P.remark[st + "-" + mode] || P.remark[st]);
      if (rm) h += '<p>💡 ' + rm + "</p>";
      return h;
    }
    function svg() {
      var W = P.vb[0], H = P.vb[1], r = P.r, out = "";
      var expd = {}, inFr = {}, pathE = {};
      S.cur.forEach(function (e) { expd[e.s] = true; });
      S.fr.forEach(function (e) { inFr[e.s] = true; });
      if (S.goalE) { var x = S.goalE; while (x.p) { pathE[x.p.s + ">" + x.s] = pathE[x.s + ">" + x.p.s] = true; x = x.p; } }
      out += '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="min-width:' + (P.minW || 340) + "px;max-width:" + W + 'px;display:block;margin:6px auto" role="img" aria-label="' + u.esc(P.label) + ' search graph">';
      if (P.directed) out += '<defs><marker id="' + uid + 'a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" class="f-muted"/></marker></defs>';
      P.edges.forEach(function (ed) {
        var a = P.nodes[ed[0]], b = P.nodes[ed[1]], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
        var on = pathE[ed[0] + ">" + ed[1]];
        out += '<line x1="' + (a[0] + ux * r).toFixed(1) + '" y1="' + (a[1] + uy * r).toFixed(1) + '" x2="' + (b[0] - ux * (r + 2)).toFixed(1) + '" y2="' + (b[1] - uy * (r + 2)).toFixed(1) +
          '" class="' + (on ? "s-accent" : "s-line") + '" stroke-width="' + (on ? 4 : 1.6) + '"' + (P.directed ? ' marker-end="url(#' + uid + 'a)"' : "") + "/>";
        if (P.weighted) {
          var lp = P.wl && P.wl[ed[0] + ed[1]];
          var lx = lp ? lp[0] : (a[0] + b[0]) / 2 - uy * 10, ly = lp ? lp[1] : (a[1] + b[1]) / 2 + ux * 10 + 4;
          out += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="' + (P.fs || 11) + '" font-weight="700" class="f-warn">' + ed[2] + "</text>";
        }
      });
      Object.keys(P.nodes).forEach(function (n) {
        var c = P.nodes[n];
        out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '" class="f-card"/>';
        if (expd[n]) out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '" class="f-accent" opacity=".4"/>';
        out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '" class="' + (inFr[n] ? "s-warn" : n === P.start ? "s-accent2" : "s-line") + '" stroke-width="' + (inFr[n] ? 3 : 1.8) + '"/>';
        if (n === P.goal) out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (r + 4) + '" class="s-hot" stroke-width="2" stroke-dasharray="3 2"/>';
        if (P.lp) { var q = P.lp[n]; out += '<text x="' + q[0] + '" y="' + q[1] + '" font-size="' + (P.fs || 11) + '"' + (expd[n] ? ' font-weight="700"' : "") + ">" + u.esc(n) + "</text>"; }
        else out += '<text x="' + c[0] + '" y="' + (c[1] + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700">' + u.esc(n) + "</text>";
      });
      out += "</svg>";
      return out;
    }
    function stateCounts(e, m) { m[e.s] = (m[e.s] || 0) + 1; e.kids.forEach(function (k) { stateCounts(k, m); }); return m; }
    function tree(e, cnt) {
      var anc = onPath(e), rep = anc.indexOf(e.s) >= 0, dup = !rep && cnt[e.s] > 1;
      var inFr = S.fr.indexOf(e) >= 0;
      var tag = e.exp ? (e.s === P.goal ? " 🎯" : " ✔") : inFr ? " ◌" : "";
      var h = "<li><b>" + u.esc(nm(e.s)) + "</b>" + (P.weighted ? ' <span class="muted">g=' + e.g + "</span>" : "") + tag + (rep ? " 🔁" : dup ? " ⧉" : "");
      if (e.kids.length || e.skipped.length) {
        h += '<ul style="margin:0;padding-left:1.1em">' + e.kids.map(function (k) { return tree(k, cnt); }).join("") +
          e.skipped.map(function (k) { return '<li class="muted">✂ ' + u.esc(nm(k.s)) + " (" + k.why + ")</li>"; }).join("") + "</ul>";
      }
      return h + "</li>";
    }
    function countTree(e) { var n = 1; e.kids.forEach(function (k) { n += countTree(k); }); return n; }
    function traceTable() {
      var T = simRun(P, st, mode, L);
      var rows = T.log.map(function (lg, i) {
        var r = lg.r, note = [];
        if (r.goal) note.push("🎯 goal popped → stop");
        if (r.cutoff) note.push("cutoff (depth = L)");
        if (r.added.length) note.push("add " + r.added.map(function (x) { return isPQ(st) ? nm(x.s) + "(" + (st === "UCS" ? x.g : st === "GREEDY" ? x.h : x.g + x.h) + ")" : nm(x.s); }).join(", "));
        r.replaced.forEach(function (k) { note.push(nm(k.e.s) + " g " + k.old + "→" + k.e.g); });
        r.skipped.forEach(function (k) { note.push("skip " + nm(k.s)); });
        if (r.restart !== null) note.push("restart, L = " + r.restart);
        if (r.fail) note.push("goal not found");
        var pv = isPQ(st) ? "(" + (st === "UCS" ? r.e.g : st === "GREEDY" ? r.e.h : r.e.g + r.e.h) + ")" : "";
        return "<tr><td>" + (i + 1) + "</td>" + (st === "IDS" || st === "DLS" ? "<td>" + r.L + "</td>" : "") + "<td><b>" + u.esc(nm(r.e.s) + pv) + "</b></td><td>" + u.esc(note.join("; ")) +
          "</td><td>" + u.esc(lg.fr.map(function (x) { return isPQ(st) ? nm(x.s) + "(" + (st === "UCS" ? x.g : st === "GREEDY" ? x.h : x.g + x.h) + ")" : nm(x.s); }).join(", ") || "—") + "</td></tr>";
      }).join("");
      var res = T.goalE ? "Path " + simPath(T.goalE).map(nm).join(" → ") + (P.weighted ? ", cost " + T.goalE.g : "") : "Goal not found";
      return '<div style="overflow-x:auto"><table class="data"><thead><tr><th>#</th>' + (st === "IDS" || st === "DLS" ? "<th>L</th>" : "") +
        "<th>Popped</th><th>What happens</th><th>Frontier after (next to pop first)</th></tr></thead><tbody>" + rows + "</tbody></table></div><p><b>Result:</b> " + u.esc(res) + "</p>";
    }
    function paint() {
      var h = '<div class="lab-title">' + cfg.title + "</div>";
      h += "<div>" + cfg.intro + "</div>";
      if (cfg.problems.length > 1) h += '<div class="lab-row">Problem: ' + cfg.problems.map(function (q, i) {
        return '<button class="btn small' + (q === P ? " primary" : "") + '" data-p="' + i + '"' + BTN + ">" + q.label + "</button>"; }).join(" ") + "</div>";
      h += '<div class="lab-row">Strategy: ' + P.strategies.map(function (s) {
        return '<button class="btn small' + (s === st ? " primary" : "") + '" data-s="' + s + '"' + BTN + ">" + SN[s] + "</button>"; }).join(" ");
      if (P.modes && P.modes.length > 1) h += " &nbsp; Search: " + P.modes.map(function (m) {
        return '<button class="btn small' + (m === mode ? " primary" : "") + '" data-m="' + m + '"' + BTN + ">" + (m === "tree" ? "Tree search" : "Graph search (closed list)") + "</button>"; }).join(" ");
      h += "</div>";
      if (st === "DLS" && P.limits) h += '<div class="lab-row">Depth limit L: ' + P.limits.map(function (l) {
        return '<button class="btn small' + (l === L ? " primary" : "") + '" data-l="' + l + '"' + BTN + ">L = " + l + "</button>"; }).join(" ") + "</div>";
      h += '<p class="muted" style="margin:.4rem 0">' + RULE[st] + (P.note ? " " + P.note : "") + "</p>";
      h += '<div style="overflow-x:auto">' + svg() + "</div>";
      if ((st === "GREEDY" || st === "ASTAR") && P.h) h += '<div class="lab-row"><b>h(n)</b> ' + Object.keys(P.h).map(function (n) { return '<span class="tag">' + u.esc(nm(n)) + " " + P.h[n] + "</span>"; }).join(" ") + "</div>";
      var stat = "<b>Start</b> " + nm(P.start) + " · <b>Goal</b> " + nm(P.goal);
      if (st === "IDS" || st === "DLS") stat += " · <b>Current L</b> = " + S.L;
      stat += " · <b>Expanded" + (st === "IDS" ? " (this iteration)" : "") + ":</b> " + (S.cur.length ? S.cur.map(short).join(", ") : "—");
      if (st === "IDS" && S.iters.length) stat += "<br><b>Earlier iterations:</b> " + S.iters.filter(function (it) { return it.v !== S.cur; }).map(function (it) { return "L=" + it.L + ": " + it.v.map(function (x) { return nm(x.s); }).join(","); }).join(" | ");
      h += '<p style="margin:.4rem 0">' + stat + "</p>";
      if (P.goals && !S.order.length) h += '<div class="lab-row"><button class="btn small" data-a="goal"' + BTN + ">🎯 New goal</button></div>";
      if (!S.done) {
        var list = exam ? S.fr.slice().sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : a.ord - b.ord; }) : S.fr.slice().sort(function (a, b) { return a.ord - b.ord; });
        h += '<p style="margin:.5rem 0 .2rem"><b>Frontier</b> <span class="muted">(' + (exam ? "alphabetical — order &amp; values hidden" : "oldest → newest") + ")</span> — tap the entry expanded next:</p>";
        h += '<div class="lab-row">' + list.map(function (e) {
          return '<button class="btn small" data-i="' + S.fr.indexOf(e) + '"' + BTN + "><b>" + u.esc(nm(e.s)) + '</b> <small class="muted">' + u.esc(chipSub(e)) + "</small></button>"; }).join(" ") + "</div>";
      }
      h += '<div class="lab-row"><button class="btn small primary" data-a="auto"' + BTN + (S.done ? " disabled" : "") + ">▶ Do this step for me</button>" +
        '<button class="btn small" data-a="trace"' + BTN + ">" + (showTrace ? "Hide full trace" : "Show full trace") + "</button>" +
        '<button class="btn small" data-a="reset"' + BTN + ">↺ Reset</button>" +
        '<label><input type="checkbox" data-a="exam"' + (exam ? " checked" : "") + "> Exam mode (hide queue order &amp; values)</label></div>";
      h += '<div class="lab-out">' + (msg || '<span class="muted">Make your first prediction: which frontier entry is expanded first?</span>') + "</div>";
      if (cfg.tree) { var cnt = stateCounts(S.root, {}); h += '<details class="explain" open><summary>Search tree so far: ' + countTree(S.root) + " nodes for " + Object.keys(cnt).length + ' different states</summary><div><p class="muted" style="margin:.2rem 0">✔ expanded · ◌ in frontier · 🎯 goal · 🔁 loop (state already on its own path) · ⧉ same state elsewhere in the tree · ✂ not added</p><ul style="margin:0;padding-left:1em">' + tree(S.root, cnt) + "</ul></div></details>"; }
      if (showTrace) h += traceTable();
      el.innerHTML = h;
      el.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { load(+b.getAttribute("data-p")); }; });
      el.querySelectorAll("[data-s]").forEach(function (b) { b.onclick = function () { st = b.getAttribute("data-s"); reset(); }; });
      el.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); reset(); }; });
      el.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { L = +b.getAttribute("data-l"); reset(); }; });
      el.querySelectorAll("[data-i]").forEach(function (b) { b.onclick = function () { choose(+b.getAttribute("data-i")); }; });
      el.querySelector('[data-a="auto"]').onclick = function () { if (!S.done) { msg = okMsg(simExpand(S, simPick(S)), true); paint(); } };
      el.querySelector('[data-a="trace"]').onclick = function () { showTrace = !showTrace; paint(); };
      el.querySelector('[data-a="reset"]').onclick = reset;
      el.querySelector('[data-a="exam"]').onchange = function () { exam = this.checked; paint(); };
      var gb = el.querySelector('[data-a="goal"]');
      if (gb) gb.onclick = function () { var c = P.goals.filter(function (g) { return g !== P.goal; }); P.goal = c[Math.floor(Math.random() * c.length)]; reset(); };
      u.tex(el);
    }
    function choose(i) {
      if (S.done) return;
      var want = simPick(S);
      if (st === "FREE" || i === want) msg = okMsg(simExpand(S, i), false);
      else { S.mistakes++; msg = whyWrong(S.fr[i], S.fr[want]); }
      paint();
    }
    load(0);
  }
  // ===== end of engine =====

var ROM_NODES = { Oradea:[125,54], Zerind:[90,94], Arad:[64,132], Timisoara:[68,188], Lugoj:[128,206], Mehadia:[128,236], Drobeta:[186,246], Craiova:[274,246], Sibiu:[215,120], Fagaras:[312,120], "Rimnicu Vilcea":[248,172], Pitesti:[338,196], Bucharest:[432,220], Giurgiu:[408,254], Urziceni:[508,202], Hirsova:[588,202], Eforie:[622,244], Vaslui:[564,132], Iasi:[524,86], Neamt:[454,62] };
var ROM_EDGES = [["Oradea","Zerind",71],["Oradea","Sibiu",151],["Zerind","Arad",75],["Arad","Sibiu",140],["Arad","Timisoara",118],["Timisoara","Lugoj",111],["Lugoj","Mehadia",70],["Mehadia","Drobeta",75],["Drobeta","Craiova",120],["Sibiu","Fagaras",99],["Sibiu","Rimnicu Vilcea",80],["Rimnicu Vilcea","Craiova",146],["Rimnicu Vilcea","Pitesti",97],["Craiova","Pitesti",138],["Fagaras","Bucharest",211],["Pitesti","Bucharest",101],["Bucharest","Giurgiu",90],["Bucharest","Urziceni",85],["Urziceni","Hirsova",98],["Hirsova","Eforie",86],["Urziceni","Vaslui",142],["Vaslui","Iasi",92],["Iasi","Neamt",87]];
var ROM_WL = { OradeaZerind:[95,70], OradeaSibiu:[176,84], ZerindArad:[64,111], AradSibiu:[136,119], AradTimisoara:[45,164], TimisoaraLugoj:[92,210], LugojMehadia:[134,224], MehadiaDrobeta:[150,236], DrobetaCraiova:[224,241], SibiuFagaras:[260,114], "SibiuRimnicu Vilcea":[237,148], "Rimnicu VilceaCraiova":[245,216], "Rimnicu VilceaPitesti":[292,179], CraiovaPitesti:[312,228], FagarasBucharest:[378,166], PitestiBucharest:[380,222], BucharestGiurgiu:[424,248], BucharestUrziceni:[466,205], UrziceniHirsova:[544,196], HirsovaEforie:[610,220], UrziceniVaslui:[542,172], VasluiIasi:[550,106], IasiNeamt:[490,68] };
var ROM_LP = { Oradea:[134,50], Zerind:[98,92], Arad:[26,136], Timisoara:[16,204], Lugoj:[136,204], Mehadia:[74,240], Drobeta:[160,266], Craiova:[262,266], Sibiu:[200,108], Fagaras:[300,108], "Rimnicu Vilcea":[256,170], Pitesti:[346,192], Bucharest:[440,232], Giurgiu:[362,262], Urziceni:[492,220], Hirsova:[594,198], Eforie:[628,246], Vaslui:[572,136], Iasi:[532,88], Neamt:[462,58] };
var ROM_H = { Arad:366, Bucharest:0, Craiova:160, Drobeta:242, Eforie:161, Fagaras:176, Giurgiu:77, Hirsova:151, Iasi:226, Lugoj:244, Mehadia:241, Neamt:234, Oradea:380, Pitesti:100, "Rimnicu Vilcea":193, Sibiu:253, Timisoara:329, Urziceni:80, Vaslui:199, Zerind:374 };

  labs.informedStepper = function (el, u) {
    stepper(el, u, {
      title: "🔎 Simulate: Greedy best-first vs. A*, one expansion at a time",
      intro: "Tap the frontier entry you predict is expanded next. The chips show $g$ and $h$ — add them yourself for A* (or tick exam mode to hide all values). The search only stops when the goal is <b>popped</b>, not when it is generated.",
      problems: [
        { label: "Romania: Arad → Bucharest (pp. 29–34)", start: "Arad", goal: "Bucharest", directed: false, weighted: true, modes: ["tree"], strategies: ["ASTAR", "GREEDY"],
          r: 6, vb: [680, 275], minW: 560, fs: 10, nodes: ROM_NODES, edges: ROM_EDGES, wl: ROM_WL, lp: ROM_LP, h: ROM_H,
          note: "Tree search as on the slides: a city can appear more than once (e.g. Arad again under Sibiu).",
          remark: { ASTAR: "A* returns Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucharest = 140 + 80 + 97 + 101 = <b>418</b> (optimal). Bucharest(450) via Fagaras waited behind Pitesti(417).",
            GREEDY: "Greedy returns Arad → Sibiu → Fagaras → Bucharest = 140 + 99 + 211 = <b>450</b> in only 3 expansions — 32 longer than A*'s 418, so <b>not optimal</b>." } },
        { label: "Exam-style graph (Worked Example 3)", start: "S", goal: "G", directed: true, weighted: true, modes: ["tree"], strategies: ["ASTAR", "GREEDY"],
          r: 15, vb: [580, 240], minW: 380,
          nodes: { S: [60, 120], A: [190, 40], C: [380, 40], B: [190, 205], D: [300, 150], E: [380, 218], G: [520, 120] },
          edges: [["S", "A", 2], ["S", "B", 1], ["S", "G", 9], ["A", "C", 2], ["A", "D", 3], ["B", "D", 2], ["B", "E", 4], ["C", "G", 4], ["D", "G", 4]],
          wl: { SG: [250, 112] }, h: { S: 6, A: 0, B: 6, C: 4, D: 1, E: 10, G: 0 },
          note: "Directed edges, tree search (D can be reached twice: via A and via B).",
          remark: { ASTAR: "A* returns S → B → D → G with cost <b>7</b> (optimal; the heuristic is admissible).",
            GREEDY: "Greedy pops G(0) right after A and returns S → G with cost <b>9</b> — it ignores the 9 already paid on that edge." } }
      ]
    });
  };

})();

