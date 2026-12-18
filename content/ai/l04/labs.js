// Lecture 4 labs: tree-search traces (BFS / DFS / IDS / UCS) and complexity counts.
// Shared helpers live inside this file's function scope (the build wraps labs.js in a function).

function l4Letters(s) { return (s.toUpperCase().match(/[A-Z]/g) || []); }

// Random tree: root A, other labels shuffled so the BFS order isn't just alphabetical.
function l4Tree(u, opts) {
  opts = opts || {};
  var maxDepth = opts.maxDepth || 3, minN = opts.minN || 8, maxN = opts.maxN || 12;
  for (var tries = 0; tries < 200; tries++) {
    var nodes = [{ id: 0, depth: 0, kids: [], parent: -1 }];
    var queue = [0];
    while (queue.length) {
      var n = nodes[queue.shift()];
      if (n.depth >= maxDepth) continue;
      var k = opts.binary ? (n.depth === 0 ? 2 : [0, 2, 2][Math.floor(Math.random() * 3)]) : (n.depth === 0 ? u.rand(2, 3) : [0, 1, 2, 2, 3][Math.floor(Math.random() * 5)]);
      for (var i = 0; i < k && nodes.length < maxN; i++) {
        var c = { id: nodes.length, depth: n.depth + 1, kids: [], parent: n.id };
        nodes.push(c); n.kids.push(c.id); queue.push(c.id);
      }
    }
    if (nodes.length < minN) continue;
    if (!nodes.some(function (x) { return x.depth === maxDepth; })) continue;
    var labels = u.shuffle("BCDEFGHIJKLMNOP".slice(0, nodes.length - 1).split(""));
    nodes[0].label = "A";
    for (var j = 1; j < nodes.length; j++) nodes[j].label = labels[j - 1];
    return nodes;
  }
  return null;
}

function l4Svg(nodes, goal, costs) {
  var slot = 0, X = {};
  function place(id) {
    var n = nodes[id];
    if (!n.kids.length) { X[id] = slot++; return; }
    n.kids.forEach(place);
    X[id] = (X[n.kids[0]] + X[n.kids[n.kids.length - 1]]) / 2;
  }
  place(0);
  var W = Math.max(slot, 2) * 56 + 40, maxD = Math.max.apply(null, nodes.map(function (n) { return n.depth; }));
  var H = maxD * 70 + 60, px = function (id) { return 40 + X[id] * 56; }, py = function (id) { return 28 + nodes[id].depth * 70; };
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + Math.min(W, 640) + '">';
  nodes.forEach(function (n) {
    n.kids.forEach(function (k) {
      s += '<line x1="' + px(n.id) + '" y1="' + py(n.id) + '" x2="' + px(k) + '" y2="' + py(k) + '" class="s-line" stroke-width="2"/>';
      if (costs) s += '<text x="' + ((px(n.id) + px(k)) / 2 + 6) + '" y="' + ((py(n.id) + py(k)) / 2) + '" font-size="13" font-weight="700" class="f-warn">' + costs[k] + '</text>';
    });
  });
  nodes.forEach(function (n) {
    var g = n.id === goal;
    s += '<circle cx="' + px(n.id) + '" cy="' + py(n.id) + '" r="16" class="f-card ' + (g ? 's-hot' : 's-accent2') + '" stroke-width="' + (g ? 3 : 2) + '"/>' +
      '<text x="' + px(n.id) + '" y="' + (py(n.id) + 5) + '" font-size="14" font-weight="700" text-anchor="middle">' + n.label + '</text>';
  });
  return s + '</svg>';
}

function l4Run(nodes, goal, mode, limit) {
  // Returns {order, rows:[{pop, frontier}], found}
  var L = function (id) { return nodes[id].label; };
  var order = [], rows = [], fr = [0];
  while (fr.length) {
    var id = mode === "bfs" ? fr.shift() : fr.pop();
    order.push(L(id));
    if (id === goal) { rows.push({ pop: L(id), note: "goal → DONE", fr: fr.slice() }); return { order: order, rows: rows, found: true }; }
    var kids = nodes[id].kids;
    if (mode === "bfs") kids.forEach(function (k) { fr.push(k); });
    else if (limit === undefined || nodes[id].depth < limit) kids.slice().reverse().forEach(function (k) { fr.push(k); });
    rows.push({ pop: L(id), note: kids.length ? (limit !== undefined && nodes[id].depth >= limit ? "at limit: children cut off" : "adds " + kids.map(L).join(", ")) : "leaf", fr: fr.slice() });
  }
  return { order: order, rows: rows, found: false };
}

function l4Trav(el, u, mode) {
  var nodes, goal, sol, iters;
  var names = { bfs: "Breadth-first search (FIFO)", dfs: "Depth-first search (LIFO, leftmost child first)", ids: "Iterative deepening (L = 0, 1, 2, …)" };
  function fresh() {
    nodes = l4Tree(u, { binary: mode === "ids", maxN: mode === "ids" ? 11 : 12 });
    var cands = nodes.filter(function (n) { return n.depth >= 2; });
    goal = cands[Math.floor(Math.random() * cands.length)].id;
    if (mode === "ids") {
      iters = [];
      for (var L = 0; L <= nodes[goal].depth; L++) iters.push(l4Run(nodes, goal, "dfs", L));
      sol = [].concat.apply([], iters.map(function (r) { return r.order; }));
    } else { sol = l4Run(nodes, goal, mode).order; }
    paint("");
  }
  function frText(r) {
    var ls = r.fr.map(function (k) { return nodes[k].label; });
    if (mode === "bfs") return ls.join(", ") || "—";
    return ls.reverse().join(", ") || "—";
  }
  function steps() {
    var head = '<table class="data"><thead><tr><th>Pop</th><th>What happens</th><th>Frontier after (' + (mode === "bfs" ? "next out first" : "top of stack first") + ')</th></tr></thead><tbody>';
    if (mode !== "ids") {
      var r = l4Run(nodes, goal, mode);
      return head + r.rows.map(function (x) { return '<tr><td><b>' + x.pop + '</b></td><td>' + x.note + '</td><td>' + frText(x) + '</td></tr>'; }).join("") + '</tbody></table>' +
        '<div class="ok-msg">Order: ' + r.order.join(", ") + '</div>';
    }
    return iters.map(function (r, L) {
      return '<p><b>Iteration L = ' + L + ':</b> ' + r.order.join(", ") + (r.found ? ' → goal found, stop.' : ' → no goal, increase L.') + '</p>' + head +
        r.rows.map(function (x) { return '<tr><td><b>' + x.pop + '</b></td><td>' + x.note + '</td><td>' + frText(x) + '</td></tr>'; }).join("") + '</tbody></table>';
    }).join("") + '<div class="ok-msg">Total visits: ' + sol.length + '</div>';
  }
  function paint(msg, showSteps) {
    var val = el.querySelector('[data-k="ans"]') ? el.querySelector('[data-k="ans"]').value : "";
    el.innerHTML = '<div class="lab-title">🧮 Practice: ' + names[mode] + '</div>' +
      '<div>Start at <b>A</b>; goal is <b>' + nodes[goal].label + '</b> (red). Children are generated left to right; the goal test happens when a node is popped.</div>' +
      '<figure class="fig">' + l4Svg(nodes, goal) + '</figure>' +
      '<div class="lab-row">' + (mode === "ids" ? 'All visits, iteration after iteration (e.g. A | A, B, C | …)' : 'Visiting order (e.g. A, B, C …)') + ' <input type="text" data-k="ans" style="width:22em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New tree</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-k="ans"]').value = val;
    el.querySelector('[data-a="check"]').onclick = function () {
      var got = l4Letters(el.querySelector('[data-k="ans"]').value);
      var ok = got.join("") === sol.join("");
      var firstBad = -1;
      for (var i = 0; i < Math.max(got.length, sol.length); i++) if (got[i] !== sol[i]) { firstBad = i; break; }
      paint(ok ? '<div class="ok-msg">✅ Correct order!</div>' : '<div class="bad-msg">❌ Not quite: the first difference is at position ' + (firstBad + 1) + '. Use "Show steps".</div>');
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="new"]').onclick = function () { el.innerHTML = ""; fresh(); };
  }
  fresh();
}

labs.bfs = function (el, u) { l4Trav(el, u, "bfs"); };
labs.dfs = function (el, u) { l4Trav(el, u, "dfs"); };
labs.ids = function (el, u) { l4Trav(el, u, "ids"); };

labs.ucs = function (el, u) {
  var nodes, goal, cost, g, sol;
  function build() {
    for (var t = 0; t < 300; t++) {
      nodes = l4Tree(u, { binary: true, minN: 7, maxN: 11 });
      cost = {}; g = { 0: 0 };
      nodes.forEach(function (n) { n.kids.forEach(function (k) { cost[k] = u.rand(1, 9); g[k] = g[n.id] + cost[k]; }); });
      var vals = nodes.map(function (n) { return g[n.id]; });
      if (new Set(vals).size !== vals.length) continue; // avoid ties
      var cands = nodes.filter(function (n) { return n.depth >= 2; });
      goal = cands[Math.floor(Math.random() * cands.length)].id;
      sol = run();
      if (sol.order.length >= 4) return;
    }
  }
  function run() {
    var fr = [0], order = [], rows = [];
    while (fr.length) {
      fr.sort(function (a, b) { return g[a] - g[b]; });
      var id = fr.shift(), n = nodes[id];
      order.push(n.label);
      if (id === goal) { rows.push({ pop: n.label + " (" + g[id] + ")", note: "goal → DONE", fr: fr.slice() }); break; }
      n.kids.forEach(function (k) { fr.push(k); });
      rows.push({ pop: n.label + " (" + g[id] + ")", note: n.kids.length ? n.kids.map(function (k) { return nodes[k].label + ": " + g[id] + " + " + cost[k] + " = " + g[k]; }).join(" · ") : "leaf", fr: fr.slice() });
    }
    var path = [], p = goal;
    while (p !== -1) { path.unshift(nodes[p].label); p = nodes[p].parent; }
    return { order: order, rows: rows, path: path };
  }
  function paint(msg, showSteps) {
    var keep = {};
    ["ord", "c"].forEach(function (k) { var e = el.querySelector('[data-k="' + k + '"]'); keep[k] = e ? e.value : ""; });
    el.innerHTML = '<div class="lab-title">🧮 Practice: uniform-cost search</div>' +
      '<div>Start at <b>A</b>, goal <b>' + nodes[goal].label + '</b> (red). Orange numbers are step costs. Always expand the frontier node with the smallest $g(n)$.</div>' +
      '<figure class="fig">' + l4Svg(nodes, goal, cost) + '</figure>' +
      '<div class="lab-row">Expansion order <input type="text" data-k="ord" style="width:14em"> Path cost of the goal $g$ = <input type="number" data-k="c"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New tree</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? steps() : "") + '</div>';
    Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = function () {
      var okO = l4Letters(el.querySelector('[data-k="ord"]').value).join("") === sol.order.join("");
      var cv = el.querySelector('[data-k="c"]').value, okC = cv !== "" && Number(cv) === g[goal];
      paint(okO && okC ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">' + (okO ? "✅" : "❌") + ' Order · ' + (okC ? "✅" : "❌") + ' Cost</div>');
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="new"]').onclick = function () { el.innerHTML = ""; build(); paint(""); };
    u.tex(el);
  }
  function steps() {
    return '<table class="data"><thead><tr><th>Expand (g)</th><th>Children: g = parent g + step</th><th>Frontier after (node, g)</th></tr></thead><tbody>' +
      sol.rows.map(function (r) {
        return '<tr><td><b>' + r.pop + '</b></td><td>' + r.note + '</td><td>' + (r.fr.map(function (k) { return "(" + nodes[k].label + "," + g[k] + ")"; }).join(" ") || "—") + '</td></tr>';
      }).join("") + '</tbody></table><div class="ok-msg">Order: ' + sol.order.join(", ") + ' · path ' + sol.path.join(" → ") + ' · cost ' + g[goal] + '</div>';
  }
  build(); paint("");
};

labs.bfscount = function (el, u) {
  var b, d;
  function total() { var s = 0; for (var k = 0; k <= d; k++) s += Math.pow(b, k); return s; }
  function paint(msg, showSteps) {
    var v = el.querySelector('[data-k="t"]') ? el.querySelector('[data-k="t"]').value : "";
    el.innerHTML = '<div class="lab-title">🧮 Practice: how many nodes does BFS generate?</div>' +
      '<div>Branching factor $b = ' + b + '$, solution depth $d = ' + d + '$. Compute $1 + b + b^2 + \\dots + b^d$.</div>' +
      '<div class="lab-row">Total nodes <input type="number" data-k="t"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-k="t"]').value = v;
    el.querySelector('[data-a="check"]').onclick = function () {
      var x = el.querySelector('[data-k="t"]').value;
      paint(x !== "" && Number(x) === total() ? '<div class="ok-msg">✅ Correct: ' + total() + '</div>' : '<div class="bad-msg">❌ Not quite. Add one term per level, from $b^0 = 1$ up to $b^d$.</div>');
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function steps() {
    var terms = [], vals = [];
    for (var k = 0; k <= d; k++) { terms.push(b + "^{" + k + "}"); vals.push(Math.pow(b, k)); }
    return '<ol class="steps"><li><b>Formula:</b> $1 + b + \\dots + b^d$, one term per level</li>' +
      '<li><b>Substitute:</b> $' + terms.join(" + ") + '$</li>' +
      '<li><b>Compute:</b> $' + vals.join(" + ") + ' = ' + total() + '$</li>' +
      '<li><b>Order:</b> $O(b^d) = O(' + b + '^{' + d + '}) = O(' + Math.pow(b, d) + ')$: the last level is ' + Math.round(100 * Math.pow(b, d) / total()) + '% of all nodes.</li></ol>';
  }
  function fresh() { b = u.rand(2, 6); d = u.rand(2, b > 4 ? 4 : 5); el.innerHTML = ""; paint(""); }
  fresh();
};

labs.ucsbound = function (el, u) {
  var b, C, e;
  function ex() { return 1 + Math.floor(C / e); }
  function paint(msg, showSteps) {
    var keep = {};
    ["x", "v"].forEach(function (k) { var q = el.querySelector('[data-k="' + k + '"]'); keep[k] = q ? q.value : ""; });
    el.innerHTML = '<div class="lab-title">🧮 Practice: UCS complexity bound $O(b^{1+\\lfloor C^*/\\epsilon \\rfloor})$</div>' +
      '<div>$b = ' + b + '$, optimal cost $C^* = ' + C + '$, cheapest action $\\epsilon = ' + e + '$.</div>' +
      '<div class="lab-row">Exponent $1+\\lfloor C^*/\\epsilon \\rfloor$ = <input type="number" data-k="x"> Value of $b^{\\text{exponent}}$ = <input type="number" data-k="v"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? steps() : "") + '</div>';
    Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = function () {
      var gx = el.querySelector('[data-k="x"]').value, gv = el.querySelector('[data-k="v"]').value;
      var okx = gx !== "" && Number(gx) === ex(), okv = gv !== "" && Number(gv) === Math.pow(b, ex());
      paint(okx && okv ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">' + (okx ? "✅" : "❌") + ' Exponent · ' + (okv ? "✅" : "❌") + ' Value (remember to round $C^*/\\epsilon$ <b>down</b>)</div>');
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function steps() {
    return '<ol class="steps"><li><b>Ratio:</b> $C^*/\\epsilon = ' + C + '/' + e + ' = ' + u.round(C / e, 3) + '$</li>' +
      '<li><b>Floor:</b> $\\lfloor ' + u.round(C / e, 3) + ' \\rfloor = ' + Math.floor(C / e) + '$</li>' +
      '<li><b>Exponent:</b> $1 + ' + Math.floor(C / e) + ' = ' + ex() + '$</li>' +
      '<li><b>Bound:</b> $' + b + '^{' + ex() + '} = ' + Math.pow(b, ex()) + '$</li></ol>';
  }
  function fresh() {
    b = u.rand(2, 4); e = u.rand(1, 4);
    C = e * u.rand(1, b === 2 ? 7 : 4) + u.rand(0, e - 1);
    el.innerHTML = ""; paint("");
  }
  fresh();
};

labs.spacecmp = function (el, u) {
  var b, d, m;
  var keys = [["bfs", "BFS space $b^d$", function () { return Math.pow(b, d); }], ["dfst", "DFS time $b^m$", function () { return Math.pow(b, m); }],
    ["dfss", "DFS space $b \\times m$", function () { return b * m; }], ["ids", "IDS space $b \\times d$", function () { return b * d; }]];
  function paint(msg, showSteps) {
    var keep = {};
    keys.forEach(function (k) { var q = el.querySelector('[data-k="' + k[0] + '"]'); keep[k[0]] = q ? q.value : ""; });
    el.innerHTML = '<div class="lab-title">🧮 Practice: compare BFS, DFS and IDS costs</div>' +
      '<div>$b = ' + b + '$, solution depth $d = ' + d + '$, maximum depth $m = ' + m + '$.</div>' +
      keys.map(function (k) { return '<div class="lab-row">' + k[1] + ' = <input type="number" data-k="' + k[0] + '"></div>'; }).join("") +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? steps() : "") + '</div>';
    Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = function () {
      var res = keys.map(function (k) { var v = el.querySelector('[data-k="' + k[0] + '"]').value; return [k[1], v !== "" && Number(v) === k[2]()]; });
      paint(res.every(function (r) { return r[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>');
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function steps() {
    return '<ol class="steps">' + keys.map(function (k) { return '<li>' + k[1] + ' $= ' + k[2]() + '$</li>'; }).join("") +
      '<li><b>Verdict:</b> BFS stores ' + Math.pow(b, d) + ' nodes vs. ' + (b * m) + ' for DFS and ' + (b * d) + ' for IDS. DFS time uses $m$' + (m > d ? ' (here $m &gt; d$, so DFS may take ' + Math.pow(b, m - d) + '× longer than $b^d$)' : '') + '.</li></ol>';
  }
  function fresh() { b = u.rand(2, 6); d = u.rand(2, 4); m = d + u.rand(0, 3); el.innerHTML = ""; paint(""); }
  fresh();
};
