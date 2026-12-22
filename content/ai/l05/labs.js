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
    // house style: start cyan, goal green fill + "Goal", h=… in amber level with each node (left side)
    var pos = { S: [250, 30], A: [130, 98], B: [370, 98], C: [70, 168], D: [190, 168], E: [310, 168], F: [430, 168] };
    var edges = [["S", "A"], ["S", "B"], ["A", "C"], ["A", "D"], ["B", "E"], ["B", "F"]];
    var r = 17;
    var out = '<svg viewBox="0 0 480 226" width="480" style="max-width:100%;display:block;margin:8px auto" role="img" aria-label="Greedy practice tree S, A, B, C, D, E, F with heuristic values">';
    edges.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.sqrt(dx * dx + dy * dy);
      out += '<line x1="' + (a[0] + dx / ln * r).toFixed(1) + '" y1="' + (a[1] + dy / ln * r).toFixed(1) + '" x2="' + (b[0] - dx / ln * r).toFixed(1) + '" y2="' + (b[1] - dy / ln * r).toFixed(1) + '" class="s-line" stroke-width="1.7"/>';
    });
    Object.keys(pos).forEach(function (k) {
      var x = pos[k][0], y = pos[k][1], isG = k === goal, isS = k === "S";
      var C = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"';
      out += C + ' class="f-card"/>';
      if (isG) out += C + ' class="f-accent" opacity=".35"/>';
      else if (isS) out += C + ' class="f-accent2" opacity=".18"/>';
      out += C + ' class="' + (isG ? "s-accent" : isS ? "s-accent2" : "s-line") + '" stroke-width="' + (isG || isS ? 2.4 : 2) + '"/>';
      out += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="700">' + k + '</text>';
      out += '<text x="' + (x - r - 5) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11.5" font-weight="700" class="f-warn">h=' + h[k] + '</text>';
      if (isG) out += '<text x="' + x + '" y="' + (y + r + 14) + '" text-anchor="middle" font-size="11" font-weight="700" class="f-accent">Goal</text>';
    });
    out += '<text x="240" y="220" text-anchor="middle" font-size="10.5" class="t-muted"><tspan class="f-accent2" font-weight="700">cyan</tspan> = start · <tspan class="f-warn" font-weight="700">h=</tspan> heuristic · <tspan class="f-accent" font-weight="700">green</tspan> = goal</text>';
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
      '<div>Start at <b>S</b>, reach goal <b>' + goal + '</b> ($h=0$, green). Enter the exact <b>order of expanded nodes</b>:</div>' +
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
      // House style (same look as tools/graphsvg.py and labs.uninformedTrace in l04): every edge cost in a pill badge on the
      // middle of its own edge, "h=…" level with the node, start cyan, goal green fill + "Goal", expanded amber with
      // expansion-order badges, frontier (generated, not yet expanded) dashed amber, solution path green & thick.
      var r = P.r, body = [], bdg = [], xs = [], ys = [];
      var expd = {}, inFr = {}, pathE = {}, pathN = {}, ordr = {};
      S.cur.forEach(function (e, i) { expd[e.s] = true; (ordr[e.s] = ordr[e.s] || []).push(i + 1); });
      S.fr.forEach(function (e) { inFr[e.s] = true; });
      if (S.goalE) { var x = S.goalE; pathN[x.s] = true; while (x.p) { pathE[x.p.s + ">" + x.s] = pathE[x.s + ">" + x.p.s] = true; pathN[x.p.s] = true; x = x.p; } }
      var showH = !!(P.h && (st === "GREEDY" || st === "ASTAR"));
      function f1(v) { return (+v).toFixed(1); }
      function grow(cx, cy, w, hh) { xs.push(cx - w / 2, cx + w / 2); ys.push(cy - hh / 2, cy + hh / 2); }
      function pill(cx, cy, txt) {
        txt = String(txt); var bw = Math.max(20, 8 + 7 * txt.length);
        grow(cx, cy, bw, 18);
        return '<rect x="' + f1(cx - bw / 2) + '" y="' + f1(cy - 9) + '" width="' + bw + '" height="18" rx="9" class="f-card"/>' +
          '<rect x="' + f1(cx - bw / 2) + '" y="' + f1(cy - 9) + '" width="' + bw + '" height="18" rx="9" fill="none" class="s-warn" stroke-width="1.2"/>' +
          '<text x="' + f1(cx) + '" y="' + f1(cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" class="f-warn">' + u.esc(txt) + "</text>";
      }
      function txt(X, Y, side, s, cls, bold, below) { // text beside a node: l r t b tr tl br bl
        var w = 6.4 * s.length, tx, ty, an;
        if (typeof side === "object") { tx = X + side[0]; ty = Y + side[1]; an = side[2] || "middle"; grow(an === "start" ? tx + w / 2 : an === "end" ? tx - w / 2 : tx, ty - 3, w, 13); }
        else if (side === "l") { tx = X - r - 5; ty = Y + 4; an = "end"; grow(tx - w / 2, ty - 3, w, 13); }
        else if (side === "r") { tx = X + r + 5; ty = Y + 4; an = "start"; grow(tx + w / 2, ty - 3, w, 13); }
        else if (side === "t") { tx = X; ty = Y - r - 6; an = "middle"; grow(tx, ty - 3, w, 13); }
        else if (side === "b") { tx = X; ty = Y + r + 14 + below; an = "middle"; grow(tx, ty - 3, w, 13); }
        else {
          ty = side.charAt(0) === "t" ? Y - r + 1 : Y + r + 8;
          if (side.charAt(1) === "r") { tx = X + r * 0.7 + 2; an = "start"; grow(tx + w / 2, ty - 3, w, 13); }
          else { tx = X - r * 0.7 - 2; an = "end"; grow(tx - w / 2, ty - 3, w, 13); }
        }
        return '<text x="' + f1(tx) + '" y="' + f1(ty) + '" text-anchor="' + an + '" font-size="' + (bold ? 11.5 : 10.5) + '"' + (bold ? ' font-weight="700"' : "") + ' class="' + cls + '">' + u.esc(s) + "</text>";
      }
      var pad = P.directed ? 3 : 0;
      P.edges.forEach(function (ed) {
        var a = P.nodes[ed[0]], b = P.nodes[ed[1]], key = ed[0] + ed[1], on = pathE[ed[0] + ">" + ed[1]];
        var cls = on ? "s-accent" : "s-line", sw = on ? 3 : 1.7;
        var mk = P.directed ? ' marker-end="url(#' + uid + (on ? "g" : "m") + ')"' : "";
        var t = P.bt && P.bt[key] != null ? P.bt[key] : 0.5, bend = (P.bend && P.bend[key]) || 0, bx, by;
        var dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.sqrt(dx * dx + dy * dy);
        if (bend) {
          var cx = (a[0] + b[0]) / 2 - dy / ln * bend * 2, cy = (a[1] + b[1]) / 2 + dx / ln * bend * 2;
          var d1x = cx - a[0], d1y = cy - a[1], l1 = Math.sqrt(d1x * d1x + d1y * d1y), d2x = b[0] - cx, d2y = b[1] - cy, l2 = Math.sqrt(d2x * d2x + d2y * d2y);
          body.push('<path d="M' + f1(a[0] + d1x / l1 * r) + " " + f1(a[1] + d1y / l1 * r) + " Q" + f1(cx) + " " + f1(cy) + " " + f1(b[0] - d2x / l2 * (r + pad)) + " " + f1(b[1] - d2y / l2 * (r + pad)) +
            '" fill="none" class="' + cls + '" stroke-width="' + sw + '"' + mk + "/>");
          bx = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0]; by = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
        } else {
          var ux = dx / ln, uy = dy / ln;
          body.push('<line x1="' + f1(a[0] + ux * r) + '" y1="' + f1(a[1] + uy * r) + '" x2="' + f1(b[0] - ux * (r + pad)) + '" y2="' + f1(b[1] - uy * (r + pad)) +
            '" class="' + cls + '" stroke-width="' + sw + '"' + mk + "/>");
          bx = a[0] + dx * t; by = a[1] + dy * t;
        }
        if (P.weighted) bdg.push(pill(bx, by, ed[2])); else grow(bx, by, 4, 4);
      });
      var nodesSvg = [];
      Object.keys(P.nodes).forEach(function (n) {
        var c = P.nodes[n], X = c[0], Y = c[1], isG = n === P.goal, isS = n === P.start, below = 0;
        var stroke = isG ? "s-accent" : isS ? "s-accent2" : pathN[n] ? "s-accent" : expd[n] || inFr[n] ? "s-warn" : "s-line";
        var dash = inFr[n] && !expd[n] ? ' stroke-dasharray="4 3"' : "";
        var C = '<circle cx="' + X + '" cy="' + Y + '" r="' + r + '"';
        nodesSvg.push(C + ' class="f-card"/>');
        if (isG) nodesSvg.push(C + ' class="f-accent" opacity=".35"/>');
        else if (isS) nodesSvg.push(C + ' class="f-accent2" opacity=".18"/>');
        nodesSvg.push(C + ' class="' + stroke + '" stroke-width="' + (isG || isS || pathN[n] ? 2.4 : 2) + '"' + dash + "/>");
        var inner = (P.inner && P.inner[n]) || n;
        nodesSvg.push('<text x="' + X + '" y="' + f1(Y + 4.6) + '" text-anchor="middle" font-size="' + (r < 14 ? 12 : 13) + '" font-weight="700">' + u.esc(inner) + "</text>");
        grow(X, Y, 2 * r + 4, 2 * r + 4);
        if (P.inner) { var ls = (P.ls && P.ls[n]) || "b"; nodesSvg.push(txt(X, Y, ls, nm(n), "t-muted", false, 0)); if (ls === "b") below += 13; if (ls === "b2") below += 0; }
        if (showH) { var hs = (P.hs && P.hs[n]) || "l"; nodesSvg.push(txt(X, Y, hs, "h=" + P.h[n], "f-warn", true, below)); if (hs === "b") below += 14; }
        if (ordr[n]) {
          var ot = ordr[n].join(","), ow = Math.max(19, 7 + 6.5 * ot.length), op = (P.op && P.op[n]) || "tr";
          var ox = op === "t" ? X : op.charAt(1) === "l" ? X - r - 3 - (ow - 19) / 2 : X + r + 3 + (ow - 19) / 2, oy = op === "t" ? Y - r - 11 : op.charAt(0) === "b" ? Y + r : Y - r;
          nodesSvg.push('<rect x="' + f1(ox - ow / 2) + '" y="' + f1(oy - 9.5) + '" width="' + f1(ow) + '" height="19" rx="9.5" class="f-card"/>' +
            '<rect x="' + f1(ox - ow / 2) + '" y="' + f1(oy - 9.5) + '" width="' + f1(ow) + '" height="19" rx="9.5" fill="none" class="s-accent2" stroke-width="1.6"/>' +
            '<text x="' + f1(ox) + '" y="' + f1(oy + 4) + '" text-anchor="middle" font-size="10" font-weight="700" class="f-accent2">' + ot + "</text>");
          grow(ox, oy, ow + 1, 20);
        }
        if (isG) { var gy = Y + r + 14 + below; nodesSvg.push('<text x="' + X + '" y="' + gy + '" text-anchor="middle" font-size="11" font-weight="700" class="f-accent">Goal</text>'); grow(X, gy - 3, 30, 12); }
      });
      var x0 = Math.min.apply(null, xs) - 10, y0 = Math.min.apply(null, ys) - 10, x1 = Math.max.apply(null, xs) + 10, y1 = Math.max.apply(null, ys) + 10;
      var parts = ['<tspan class="f-accent2" font-weight="700">cyan</tspan> = start'];
      if (P.weighted) parts.push('<tspan class="f-warn" font-weight="700">badge</tspan> = edge cost');
      if (showH) parts.push('<tspan class="f-warn" font-weight="700">h=</tspan> heuristic');
      parts.push("dashed amber = in frontier", 'amber + <tspan class="f-accent2" font-weight="700">①②…</tspan> = expanded (order)', '<tspan class="f-accent" font-weight="700">green</tspan> = goal / solution path');
      var lines = [], curL = [], maxW = Math.max(x1 - x0, 300);
      parts.forEach(function (p) {
        var cand = curL.concat([p]), plain = cand.join(" · ").replace(/<[^>]+>/g, "");
        if (curL.length && 5.6 * plain.length + 12 > maxW) { lines.push(curL); curL = [p]; } else curL = cand;
      });
      if (curL.length) lines.push(curL);
      var leg = "";
      lines.forEach(function (l) {
        var need = 5.6 * l.join(" · ").replace(/<[^>]+>/g, "").length + 12;
        if (need > x1 - x0) { var ex = (need - (x1 - x0)) / 2; x0 -= ex; x1 += ex; }
      });
      lines.forEach(function (l) { y1 += 15; leg += '<text x="' + f1((x0 + x1) / 2) + '" y="' + f1(y1 - 3) + '" text-anchor="middle" font-size="10.5" class="t-muted">' + l.join(" · ") + "</text>"; });
      y1 += 3;
      var W = x1 - x0, H = y1 - y0;
      var out = '<svg viewBox="' + f1(x0) + " " + f1(y0) + " " + f1(W) + " " + f1(H) + '" width="100%" style="min-width:' + (P.minW || 340) + "px;max-width:" + Math.round(W) + 'px;display:block;margin:6px auto" role="img" aria-label="' + u.esc(P.label) + ' search graph">';
      if (P.directed) out += '<defs><marker id="' + uid + 'm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-muted"/></marker>' +
        '<marker id="' + uid + 'g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-accent"/></marker></defs>';
      return out + body.join("") + nodesSvg.join("") + bdg.join("") + leg + "</svg>";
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

var ROM_NODES = {Oradea: [121, 34], Zerind: [78, 108], Arad: [46, 179], Timisoara: [52, 331], Lugoj: [184, 388], Mehadia: [190, 461], Drobeta: [184, 535], Craiova: [347, 555], Sibiu: [262, 244], Fagaras: [445, 259], "Rimnicu Vilcea": [310, 331], Pitesti: [473, 408], Bucharest: [622, 483], Giurgiu: [523, 592], Urziceni: [726, 442], Hirsova: [872, 442], Eforie: [923, 546], Vaslui: [825, 268], Iasi: [758, 154], Neamt: [632, 97]};
var ROM_EDGES = [["Oradea","Zerind",71],["Oradea","Sibiu",151],["Zerind","Arad",75],["Arad","Sibiu",140],["Arad","Timisoara",118],["Timisoara","Lugoj",111],["Lugoj","Mehadia",70],["Mehadia","Drobeta",75],["Drobeta","Craiova",120],["Sibiu","Fagaras",99],["Sibiu","Rimnicu Vilcea",80],["Rimnicu Vilcea","Craiova",146],["Rimnicu Vilcea","Pitesti",97],["Craiova","Pitesti",138],["Fagaras","Bucharest",211],["Pitesti","Bucharest",101],["Bucharest","Giurgiu",90],["Bucharest","Urziceni",85],["Urziceni","Hirsova",98],["Hirsova","Eforie",86],["Urziceni","Vaslui",142],["Vaslui","Iasi",92],["Iasi","Neamt",87]];
var ROM_IN = { Oradea:"Or", Zerind:"Ze", Arad:"Ar", Timisoara:"Ti", Lugoj:"Lu", Mehadia:"Me", Drobeta:"Dr", Craiova:"Cr", Sibiu:"Si", Fagaras:"Fa", "Rimnicu Vilcea":"RV", Pitesti:"Pi", Bucharest:"Bu", Giurgiu:"Gi", Urziceni:"Ur", Hirsova:"Hi", Eforie:"Ef", Vaslui:"Va", Iasi:"Ia", Neamt:"Ne" };
var ROM_LS = {Oradea: [18.5, 11.7, "start"], Zerind: [-18.5, 11.7, "end"], Arad: [18.5, -3.7, "start"], Timisoara: [0.0, 31.0, "middle"], Lugoj: [-18.5, 11.7, "end"], Mehadia: [18.5, 11.7, "start"], Drobeta: [0.0, 31.0, "middle"], Craiova: [18.5, -3.7, "start"], Sibiu: [18.4, 22.4, "start"], Fagaras: [-18.5, 11.7, "end"], "Rimnicu Vilcea": [-18.4, 22.4, "end"], Pitesti: [0.0, 44.0, "middle"], Bucharest: [18.5, 11.7, "start"], Giurgiu: [0.0, 31.0, "middle"], Urziceni: [18.4, 22.4, "start"], Hirsova: [-9.9, 28.0, "end"], Eforie: [18.5, 11.7, "start"], Vaslui: [18.5, 11.7, "start"], Iasi: [-18.5, 11.7, "end"], Neamt: [0.0, 31.0, "middle"]};
var ROM_HS = {Oradea: [-20.0, 4.0, "end"], Zerind: [20.0, 4.0, "start"], Arad: [-18.5, 11.7, "end"], Timisoara: [-20.0, 4.0, "end"], Lugoj: [18.5, 11.7, "start"], Mehadia: [-20.0, 4.0, "end"], Drobeta: [-20.0, 4.0, "end"], Craiova: [-18.5, 11.7, "end"], Sibiu: [-18.5, 11.7, "end"], Fagaras: [18.5, 11.7, "start"], "Rimnicu Vilcea": [-20.0, 4.0, "end"], Pitesti: [-20.0, 4.0, "end"], Bucharest: [-20.0, 4.0, "end"], Giurgiu: [20.0, 4.0, "start"], Urziceni: [0.0, 31.0, "middle"], Hirsova: [18.5, 11.7, "start"], Eforie: [-20.0, 4.0, "end"], Vaslui: [-20.0, 4.0, "end"], Iasi: [18.5, 11.7, "start"], Neamt: [-20.0, 4.0, "end"]};
var ROM_OP = {Oradea: "tr", Zerind: "tl", Arad: "tl", Timisoara: "tr", Lugoj: "tr", Mehadia: "tr", Drobeta: "tr", Craiova: "br", Sibiu: "tr", Fagaras: "tr", "Rimnicu Vilcea": "tr", Pitesti: "tr", Bucharest: "t", Giurgiu: "tl", Urziceni: "tl", Hirsova: "tr", Eforie: "tr", Vaslui: "tr", Iasi: "tr", Neamt: "tr"};
var ROM_H = { Arad:366, Bucharest:0, Craiova:160, Drobeta:242, Eforie:161, Fagaras:176, Giurgiu:77, Hirsova:151, Iasi:226, Lugoj:244, Mehadia:241, Neamt:234, Oradea:380, Pitesti:100, "Rimnicu Vilcea":193, Sibiu:253, Timisoara:329, Urziceni:80, Vaslui:199, Zerind:374 };

  labs.informedStepper = function (el, u) {
    stepper(el, u, {
      title: "🔎 Simulate: Greedy best-first vs. A*, one expansion at a time",
      intro: "Tap the frontier entry you predict is expanded next. The chips show $g$ and $h$ — add them yourself for A* (or tick exam mode to hide all values). The search only stops when the goal is <b>popped</b>, not when it is generated.",
      problems: [
        { label: "Romania: Arad → Bucharest (pp. 29–34)", start: "Arad", goal: "Bucharest", directed: false, weighted: true, modes: ["tree"], strategies: ["ASTAR", "GREEDY"],
          r: 15, minW: 560, nodes: ROM_NODES, edges: ROM_EDGES, inner: ROM_IN, ls: ROM_LS, hs: ROM_HS, op: ROM_OP, h: ROM_H,
          note: "Tree search as on the slides: a city can appear more than once (e.g. Arad again under Sibiu).",
          remark: { ASTAR: "A* returns Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucharest = 140 + 80 + 97 + 101 = <b>418</b> (optimal). Bucharest(450) via Fagaras waited behind Pitesti(417).",
            GREEDY: "Greedy returns Arad → Sibiu → Fagaras → Bucharest = 140 + 99 + 211 = <b>450</b> in only 3 expansions — 32 longer than A*'s 418, so <b>not optimal</b>." } },
        { label: "Exam-style graph (Worked Example 3)", start: "S", goal: "G", directed: true, weighted: true, modes: ["tree"], strategies: ["ASTAR", "GREEDY"],
          r: 15, minW: 380,
          nodes: { S: [60, 120], A: [190, 40], C: [380, 40], B: [190, 215], D: [300, 170], E: [380, 235], G: [520, 120] }, bt: { SG: 0.62 },
          hs: { S: [-18.5, 11.7, "end"], A: [-20, 4, "end"], C: [0, 31, "middle"], B: [0, -21, "middle"], D: [-18.5, -3.7, "end"], E: [18.5, 11.7, "start"], G: [18.5, 11.7, "start"] },
          op: { S: "tl", A: "tr", C: "tr", B: "bl", D: "br", E: "tr", G: "tr" },
          edges: [["S", "A", 2], ["S", "B", 1], ["S", "G", 9], ["A", "C", 2], ["A", "D", 3], ["B", "D", 2], ["B", "E", 4], ["C", "G", 4], ["D", "G", 4]],
          h: { S: 6, A: 0, B: 6, C: 4, D: 1, E: 10, G: 0 },
          note: "Directed edges, tree search (D can be reached twice: via A and via B).",
          remark: { ASTAR: "A* returns S → B → D → G with cost <b>7</b> (optimal; the heuristic is admissible).",
            GREEDY: "Greedy pops G(0) right after A and returns S → G with cost <b>9</b> — it ignores the 9 already paid on that edge." } }
      ]
    });
  };

})();

