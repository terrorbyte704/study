// Lecture 3 labs. Each lab mounts into <div class="lab" data-lab="name">.
labs.bfsorder = function (el, u) {
  var ROM = "Arad Zerind;Arad Sibiu;Arad Timisoara;Bucharest Urziceni;Bucharest Pitesti;Bucharest Giurgiu;Bucharest Fagaras;Craiova Drobeta;Craiova Rimnicu;Craiova Pitesti;Drobeta Mehadia;Eforie Hirsova;Fagaras Sibiu;Hirsova Urziceni;Iasi Vaslui;Iasi Neamt;Lugoj Timisoara;Lugoj Mehadia;Oradea Zerind;Oradea Sibiu;Pitesti Rimnicu;Rimnicu Sibiu;Urziceni Vaslui";
  var src = "random", mode = "tree", G, nodes, start, K, sol, pos;
  function addEdge(g, a, b) { (g[a] = g[a] || []); (g[b] = g[b] || []); if (g[a].indexOf(b) < 0) { g[a].push(b); g[b].push(a); } }
  function build() {
    G = {};
    if (src === "romania") {
      ROM.split(";").forEach(function (e) { var p = e.split(" "); addEdge(G, p[0], p[1]); });
      nodes = Object.keys(G).sort();
      start = ["Arad", "Sibiu", "Oradea", "Bucharest", "Craiova", "Lugoj"][Math.floor(Math.random() * 6)];
      K = 7; pos = null;
    } else {
      var n = u.rand(6, 8, 1); nodes = "ABCDEFGH".slice(0, n).split("");
      for (var i = 1; i < n; i++) addEdge(G, nodes[i], nodes[Math.floor(Math.random() * i)]);
      var extra = u.rand(2, 3, 1), guard = 0;
      while (extra > 0 && guard++ < 50) { var a = nodes[Math.floor(Math.random() * n)], b = nodes[Math.floor(Math.random() * n)]; if (a !== b && G[a].indexOf(b) < 0) { addEdge(G, a, b); extra--; } }
      start = "A"; K = mode === "tree" ? 6 : n;
      pos = {}; nodes.forEach(function (v, i) { var t = 2 * Math.PI * i / n - Math.PI / 2; pos[v] = [130 + 95 * Math.cos(t), 115 + 95 * Math.sin(t)]; });
    }
    nodes.forEach(function (v) { G[v].sort(); });
    if (src === "romania") K = 7;
    solve();
  }
  function solve() {
    var rows = [], order = [], q = [start], closed = {};
    while (q.length && order.length < K) {
      var v = q.shift(), added = [], skipped = [];
      order.push(v);
      if (mode === "graph") closed[v] = true;
      G[v].forEach(function (c) {
        if (mode === "graph" && (closed[c] || q.indexOf(c) >= 0)) skipped.push(c); else { q.push(c); added.push(c); }
      });
      rows.push({ v: v, added: added, skipped: skipped, q: q.slice(), closed: Object.keys(closed) });
    }
    sol = { order: order, rows: rows };
  }
  function svg() {
    if (!pos) return "";
    var s = '<svg viewBox="0 0 260 230" width="260" role="img" aria-label="practice graph"><g class="s-line" stroke-width="2">';
    nodes.forEach(function (a) { G[a].forEach(function (b) { if (a < b) s += '<line x1="' + pos[a][0] + '" y1="' + pos[a][1] + '" x2="' + pos[b][0] + '" y2="' + pos[b][1] + '"/>'; }); });
    s += "</g>";
    nodes.forEach(function (v) { s += '<circle cx="' + pos[v][0] + '" cy="' + pos[v][1] + '" r="15" class="' + (v === start ? "f-accent" : "f-card s-accent2") + '" stroke-width="2"/><text x="' + pos[v][0] + '" y="' + (pos[v][1] + 5) + '" font-size="14" text-anchor="middle">' + v + "</text>"; });
    return s + "</svg>";
  }
  function adj() {
    return '<div style="font-size:.92em">' + nodes.map(function (v) { return "<b>" + v + "</b>: " + G[v].join(", "); }).join(" · ") + "</div>";
  }
  function task() {
    if (mode === "tree") return "Tree search (no repeated-state check): list the <b>first " + K + " nodes expanded</b>, in order (repeats allowed).";
    return src === "romania" ? "Graph search (closed list; skip children already visited or in the frontier): list the <b>first " + K + " nodes expanded</b>." : "Graph search (closed list; skip children already visited or in the frontier): list the order in which <b>all</b> nodes are expanded.";
  }
  function paint(showSteps, msg, keep) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: BFS expansion order (tree search vs. graph search)</div>' +
      '<div class="lab-row">Graph <select data-k="src"><option value="random">random small graph</option><option value="romania">Romania map (slides)</option></select> Mode <select data-k="mode"><option value="tree">tree search</option><option value="graph">graph search</option></select></div>' +
      svg() + adj() +
      '<div>Start: <b>' + start + '</b>. FIFO frontier, children added in alphabetical order. ' + task() + '</div>' +
      '<div class="lab-row">Order <input type="text" data-k="ans" style="width:24em" placeholder="' + (src === "romania" ? "e.g. Arad Sibiu … (3 letters is enough)" : "e.g. A B C …") + '"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + "</div>";
    el.querySelector('[data-k="src"]').value = src;
    el.querySelector('[data-k="mode"]').value = mode;
    el.querySelector('[data-k="src"]').onchange = function () { src = this.value; build(); paint(false); };
    el.querySelector('[data-k="mode"]').onchange = function () { mode = this.value; if (src === "random") K = mode === "tree" ? 6 : nodes.length; solve(); paint(false); };
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = val(); paint(true, ""); el.querySelector('[data-k="ans"]').value = v; };
    el.querySelector('[data-a="new"]').onclick = function () { build(); paint(false); };
    if (keep !== undefined) el.querySelector('[data-k="ans"]').value = keep;
  }
  function val() { return el.querySelector('[data-k="ans"]').value; }
  function key(s) { return s.toLowerCase().slice(0, 3); }
  function check() {
    var v = val(), given = v.split(/[\s,;>→-]+/).filter(Boolean).map(key), want = sol.order.map(key);
    var ok = given.length === want.length && given.every(function (g, i) { return g === want[i]; });
    var first = -1; for (var i = 0; i < want.length; i++) if (given[i] !== want[i]) { first = i; break; }
    paint(false, ok ? '<div class="ok-msg">✅ Correct: ' + sol.order.join(" → ") + "</div>" :
      '<div class="bad-msg">❌ Not quite' + (first >= 0 ? ": expansion #" + (first + 1) + " is wrong" : "") + ". Keep a written FIFO queue and take the front each time.</div>", v);
  }
  function steps() {
    var h = '<table class="data"><thead><tr><th>#</th><th>Expand</th><th>Children added</th>' + (mode === "graph" ? "<th>Skipped</th>" : "") + "<th>Frontier after (front → back)</th>" + (mode === "graph" ? "<th>Closed list</th>" : "") + "</tr></thead><tbody>";
    sol.rows.forEach(function (r, i) {
      h += "<tr><td>" + (i + 1) + "</td><td><b>" + r.v + "</b></td><td>" + (r.added.join(", ") || "none") + "</td>" + (mode === "graph" ? "<td>" + (r.skipped.join(", ") || "none") + "</td>" : "") +
        "<td>[" + r.q.join(", ") + "]</td>" + (mode === "graph" ? "<td>{" + r.closed.join(", ") + "}</td>" : "") + "</tr>";
    });
    return h + "</tbody></table><div><b>Answer:</b> " + sol.order.join(" → ") + (mode === "tree" ? " (tree search: repeated states are expanded again)" : "") + "</div>";
  }
  build(); paint(false);
};

labs.vacuum = function (el, u) {
  var S = { 1: ["A", 1, 1], 2: ["B", 1, 1], 3: ["A", 1, 0], 4: ["B", 1, 0], 5: ["A", 0, 1], 6: ["B", 0, 1], 7: ["A", 0, 0], 8: ["B", 0, 0] };
  var st, act, res, n;
  function find(r, a, b) { for (var k = 1; k <= 8; k++) if (S[k][0] === r && S[k][1] === a && S[k][2] === b) return k; }
  function result(s, a) {
    var r = S[s][0], da = S[s][1], db = S[s][2];
    if (a === "Left") r = "A"; else if (a === "Right") r = "B"; else if (r === "A") da = 0; else db = 0;
    return find(r, da, db);
  }
  function desc(s) { return "robot in " + S[s][0] + ", square A " + (S[s][1] ? "dirty" : "clean") + ", square B " + (S[s][2] ? "dirty" : "clean"); }
  function fresh() { st = u.rand(1, 8, 1); act = ["Left", "Right", "Suck"][u.rand(0, 2, 1)]; res = result(st, act); n = u.rand(2, 9, 1); paint(false); }
  function why() {
    if (act === "Left" && S[st][0] === "A") return "Left in the leftmost square has <b>no effect</b>.";
    if (act === "Right" && S[st][0] === "B") return "Right in the rightmost square has <b>no effect</b>.";
    if (act === "Suck" && !S[st][S[st][0] === "A" ? 1 : 2]) return "Sucking in a clean square has <b>no effect</b>.";
    return act === "Suck" ? "Suck cleans the robot's current square." : "The robot moves to square " + (act === "Left" ? "A" : "B") + "; dirt is unchanged.";
  }
  function paint(showSteps, msg, keep) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: vacuum-world transition model &amp; state count</div>' +
      '<div>State <b>' + st + "</b> (" + desc(st) + "). Action: <b>" + act + "</b>. States are numbered as on slide 27.</div>" +
      '<div class="lab-row">RESULT(' + st + ", " + act + ') = state <input type="number" data-k="r" style="width:5em"> Goal state? <select data-k="g"><option value="">choose</option><option value="yes">yes</option><option value="no">no</option></select></div>' +
      '<div class="lab-row">Number of states in a vacuum world with n = <b>' + n + '</b> locations: <input type="number" data-k="c" style="width:8em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + "</div>";
    if (keep) ["r", "g", "c"].forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { var o = {}; ["r", "g", "c"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function check() {
    var v = vals(), goal = res >= 7 ? "yes" : "no";
    var r = [["Result", parseInt(v.r, 10) === res], ["Goal", v.g === goal], ["State count", parseInt(v.c, 10) === n * Math.pow(2, n)]];
    var all = r.every(function (x) { return x[1]; });
    paint(false, all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + "</div>", v);
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> state ' + st + " = " + desc(st) + "; action " + act + ".</li>" +
      "<li><b>Transition model:</b> " + why() + "</li>" +
      "<li><b>Result:</b> " + desc(res) + " = <b>state " + res + "</b>.</li>" +
      "<li><b>Goal test:</b> all squares clean? " + (res >= 7 ? "<b>Yes</b> (states 7 and 8 are the goals)." : "<b>No</b>, dirt remains.") + "</li>" +
      "<li><b>State count:</b> $n \\cdot 2^{n} = " + n + " \\cdot 2^{" + n + "} = " + n + " \\cdot " + Math.pow(2, n) + " = " + n * Math.pow(2, n) + "$</li></ol>";
  }
  fresh();
};

labs.puzzle8 = function (el, u) {
  var goal = [1, 2, 3, 4, 5, 6, 7, 8, 0], board, act, after;
  var D = { Up: -3, Down: 3, Left: -1, Right: 1 };
  function legal(b) {
    var i = b.indexOf(0), r = Math.floor(i / 3), c = i % 3, L = [];
    if (r > 0) L.push("Up"); if (r < 2) L.push("Down"); if (c > 0) L.push("Left"); if (c < 2) L.push("Right");
    return L;
  }
  function apply(b, a) { var i = b.indexOf(0), j = i + D[a], nb = b.slice(); nb[i] = nb[j]; nb[j] = 0; return nb; }
  function fresh() {
    board = goal.slice();
    var steps = u.rand(6, 14, 1);
    for (var k = 0; k < steps; k++) { var L = legal(board); board = apply(board, L[Math.floor(Math.random() * L.length)]); }
    var L2 = legal(board); act = L2[Math.floor(Math.random() * L2.length)]; after = apply(board, act);
    paint(false);
  }
  function grid(b) {
    var h = '<table class="data"><tbody>';
    for (var r = 0; r < 3; r++) { h += "<tr>"; for (var c = 0; c < 3; c++) { var v = b[r * 3 + c]; h += "<td>" + (v ? v : "_") + "</td>"; } h += "</tr>"; }
    return h + "</tbody></table>";
  }
  function where(b) { var i = b.indexOf(0); return ["top", "middle", "bottom"][Math.floor(i / 3)] + "-" + ["left", "centre", "right"][i % 3]; }
  function paint(showSteps, msg, keep) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: 8-puzzle actions &amp; transition model</div>' + grid(board) +
      '<div class="lab-row">Applicable blank moves: ' + ["Up", "Down", "Left", "Right"].map(function (a) { return '<label><input type="checkbox" data-m="' + a + '"> ' + a + "</label>"; }).join(" ") + "</div>" +
      '<div class="lab-row">RESULT(s, blank <b>' + act + '</b>) = <input type="text" data-k="b" style="width:10em" placeholder="e.g. 123 4_6 758"> (rows left to right, _ for the blank)</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + "</div>";
    if (keep) { el.querySelector('[data-k="b"]').value = keep.b; keep.m.forEach(function (a) { el.querySelector('[data-m="' + a + '"]').checked = true; }); }
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() {
    return { b: el.querySelector('[data-k="b"]').value, m: ["Up", "Down", "Left", "Right"].filter(function (a) { return el.querySelector('[data-m="' + a + '"]').checked; }) };
  }
  function check() {
    var v = vals(), L = legal(board);
    var okM = v.m.length === L.length && L.every(function (a) { return v.m.indexOf(a) >= 0; });
    var digits = v.b.replace(/[\s,()]/g, "").replace(/[_0]/g, "0");
    var okB = digits === after.join("");
    paint(false, okM && okB ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + (okM ? "✅" : "❌") + " Applicable moves · " + (okB ? "✅" : "❌") + " Resulting board</div>", v);
  }
  function steps() {
    var L = legal(board), i = board.indexOf(0), j = i + D[act];
    var dir = { Up: "down", Down: "up", Left: "right", Right: "left" }[act];
    return '<ol class="steps"><li><b>Blank position:</b> ' + where(board) + ".</li>" +
      "<li><b>Applicable moves:</b> " + L.join(", ") + " (" + L.length + ": " + (L.length === 2 ? "corner" : L.length === 3 ? "edge" : "centre") + "). Moves that would push the blank off the board are not allowed.</li>" +
      "<li><b>Transition:</b> blank " + act + " swaps the blank with tile <b>" + board[j] + "</b> (tile " + board[j] + " slides " + dir + ").</li>" +
      "<li><b>Result:</b></li></ol>" + grid(after) + "<div><b>Answer:</b> " + after.map(function (x) { return x || "_"; }).join("").replace(/(...)(...)(...)/, "$1 $2 $3") + "</div>";
  }
  fresh();
};
