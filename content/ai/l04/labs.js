// Lecture 4 interactive lab: Uninformed Search Graph Tracer (BFS / UCS / DFS)
labs.uninformedTrace = function (el, u) {
  var algo = "UCS";
  var edges = [];
  var sol = null;

  var coords = {
    S: [65, 105],
    A: [200, 38],
    B: [200, 172],
    C: [365, 38],
    D: [365, 172],
    G: [505, 105]
  };

  function buildGraph() {
    var wSA = u.rand(2, 5, 1);
    var wSB = u.rand(1, 3, 1);
    var wSG = u.rand(9, 14, 1);
    var wAC = u.rand(2, 5, 1);
    var wAD = u.rand(3, 6, 1);
    var wBD = u.rand(1, 3, 1);
    var wCD = u.rand(1, 3, 1);
    var wCG = u.rand(2, 5, 1);
    var wDG = u.rand(1, 4, 1);
    edges = [
      { from: "S", to: "A", w: wSA },
      { from: "S", to: "B", w: wSB },
      { from: "S", to: "G", w: wSG },
      { from: "A", to: "C", w: wAC },
      { from: "A", to: "D", w: wAD },
      { from: "B", to: "D", w: wBD },
      { from: "C", to: "D", w: wCD },
      { from: "C", to: "G", w: wCG },
      { from: "D", to: "G", w: wDG }
    ];
  }

  function adjMap() {
    var m = { S: [], A: [], B: [], C: [], D: [], G: [] };
    edges.forEach(function (e) {
      m[e.from].push({ to: e.to, w: e.w });
    });
    Object.keys(m).forEach(function (k) {
      m[k].sort(function (a, b) { return a.to.localeCompare(b.to); });
    });
    return m;
  }

  function solve(mode) {
    var adj = adjMap();
    var visited = {};
    var expanded = [];
    var trace = [];
    var finalPath = [];
    var finalCost = 0;

    if (mode === "BFS") {
      var q = [{ node: "S", path: ["S"], cost: 0 }];
      var inQ = { S: true };
      while (q.length) {
        var cur = q.shift();
        if (visited[cur.node]) continue;
        visited[cur.node] = true;
        expanded.push(cur.node);
        var added = [];
        if (cur.node === "G") {
          finalPath = cur.path;
          finalCost = cur.cost;
          trace.push({ pop: cur.node, added: "Goal!", frontier: q.map(function (x) { return x.node; }).join(", ") || "empty" });
          break;
        }
        adj[cur.node].forEach(function (nb) {
          if (!visited[nb.to] && !inQ[nb.to]) {
            inQ[nb.to] = true;
            q.push({ node: nb.to, path: cur.path.concat(nb.to), cost: cur.cost + nb.w });
            added.push(nb.to);
          }
        });
        trace.push({ pop: cur.node, added: added.join(", ") || "—", frontier: q.map(function (x) { return x.node; }).join(", ") || "empty" });
      }
    } else if (mode === "DFS") {
      var st = [{ node: "S", path: ["S"], cost: 0 }];
      while (st.length) {
        var curD = st.pop();
        if (visited[curD.node]) continue;
        visited[curD.node] = true;
        expanded.push(curD.node);
        var addedD = [];
        if (curD.node === "G") {
          finalPath = curD.path;
          finalCost = curD.cost;
          trace.push({ pop: curD.node, added: "Goal!", frontier: st.slice().reverse().map(function (x) { return x.node; }).join(", ") || "empty" });
          break;
        }
        var nbrs = adj[curD.node].slice().reverse();
        nbrs.forEach(function (nb) {
          if (!visited[nb.to]) {
            st.push({ node: nb.to, path: curD.path.concat(nb.to), cost: curD.cost + nb.w });
            addedD.unshift(nb.to);
          }
        });
        trace.push({ pop: curD.node, added: addedD.join(", ") || "—", frontier: st.slice().reverse().map(function (x) { return x.node; }).join(", ") || "empty" });
      }
    } else {
      var pq = [{ node: "S", path: ["S"], cost: 0 }];
      while (pq.length) {
        pq.sort(function (a, b) { return a.cost - b.cost || a.node.localeCompare(b.node); });
        var curU = pq.shift();
        if (visited[curU.node]) continue;
        visited[curU.node] = true;
        expanded.push(curU.node);
        var addedU = [];
        if (curU.node === "G") {
          finalPath = curU.path;
          finalCost = curU.cost;
          trace.push({ pop: curU.node + "(" + curU.cost + ")", added: "Goal!", frontier: pq.filter(function (x) { return !visited[x.node]; }).map(function (x) { return x.node + "(" + x.cost + ")"; }).join(", ") || "empty" });
          break;
        }
        adj[curU.node].forEach(function (nb) {
          if (!visited[nb.to]) {
            var nc = curU.cost + nb.w;
            pq.push({ node: nb.to, path: curU.path.concat(nb.to), cost: nc });
            addedU.push(nb.to + "(" + nc + ")");
          }
        });
        pq.sort(function (a, b) { return a.cost - b.cost || a.node.localeCompare(b.node); });
        trace.push({ pop: curU.node + "(" + curU.cost + ")", added: addedU.join(", ") || "—", frontier: pq.filter(function (x) { return !visited[x.node]; }).map(function (x) { return x.node + "(" + x.cost + ")"; }).join(", ") || "empty" });
      }
    }
    return { expanded: expanded, path: finalPath, cost: finalCost, trace: trace };
  }

  function renderSvg() {
    var out = '<svg viewBox="0 0 570 212" width="570" role="img" aria-label="Directed weighted graph from S to G">';
    out += '<defs><marker id="l4arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-muted"/></marker></defs>';
    edges.forEach(function (e) {
      var p1 = coords[e.from], p2 = coords[e.to];
      var dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      var len = Math.hypot(dx, dy);
      var ux = dx / len, uy = dy / len;
      var x1 = p1[0] + ux * 18, y1 = p1[1] + uy * 18;
      var x2 = p2[0] - ux * 20, y2 = p2[1] - uy * 20;
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      var ox = -uy * 11, oy = ux * 11;
      if (e.from === "S" && e.to === "G") { ox = 0; oy = -9; }
      if (e.from === "A" && e.to === "D") { ox = -12; oy = -8; }
      if (e.from === "C" && e.to === "D") { ox = 13; oy = 0; }
      out += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" class="s-line" stroke-width="1.8" marker-end="url(#l4arr)"/>';
      out += '<text x="' + (mx + ox).toFixed(1) + '" y="' + (my + oy + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" class="f-warn">' + e.w + '</text>';
    });
    Object.keys(coords).forEach(function (k) {
      var c = coords[k];
      var strokeCls = k === "S" ? "s-accent2" : (k === "G" ? "s-accent" : "s-line");
      var fillCls = k === "G" ? "f-accent" : "f-card";
      out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="17" class="f-card"/>';
      if (k === "G") out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="17" class="' + fillCls + '" opacity=".22"/>';
      out += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="17" class="' + strokeCls + '" stroke-width="2.2"/>';
      out += '<text x="' + c[0] + '" y="' + (c[1] + 5) + '" text-anchor="middle" font-size="13" font-weight="700">' + k + '</text>';
    });
    out += '</svg>';
    return out;
  }

  function normSeq(s) {
    return s.toUpperCase().replace(/[^A-Z]+/g, ",").replace(/^,|,$/g, "");
  }

  function stepsHtml() {
    var rows = sol.trace.map(function (r, idx) {
      return '<tr><td>' + (idx + 1) + '</td><td><b>' + u.esc(r.pop) + '</b></td><td>' + u.esc(r.added) + '</td><td><code>' + u.esc(r.frontier) + '</code></td></tr>';
    }).join("");
    return '<table class="data"><thead><tr><th>Step</th><th>Popped</th><th>Added</th><th>Frontier</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p><b>Expanded order:</b> <code>' + sol.expanded.join(", ") + '</code> · <b>Path:</b> <code>' + sol.path.join(" → ") + '</code> · <b>Cost:</b> <b>' + sol.cost + '</b></p>';
  }

  function fresh() {
    buildGraph();
    sol = solve(algo);
    paint(false, "");
  }

  function switchAlgo(next) {
    algo = next;
    sol = solve(algo);
    paint(false, "");
  }

  function paint(showSteps, msg) {
    var btns = ["BFS", "UCS", "DFS"].map(function (m) {
      return '<button class="btn small' + (m === algo ? " primary" : "") + '" data-m="' + m + '">' + m + '</button>';
    }).join(" ");
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: trace ' + algo + ' on a directed weighted graph (Start S → Goal G, alphabetical tie-break)</div>' +
      '<div class="lab-row">Strategy: ' + btns + '</div>' +
      '<div style="overflow-x:auto;margin:.4em 0">' + renderSvg() + '</div>' +
      '<div class="lab-row">Expanded order (e.g. S, A, B, G): <input type="text" data-k="exp" style="width:14em"></div>' +
      '<div class="lab-row">Solution path (e.g. S-&gt;B-&gt;D-&gt;G): <input type="text" data-k="path" style="width:12em"> Cost: <input type="number" step="1" data-k="cost" style="width:5.5em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';

    el.querySelectorAll("[data-m]").forEach(function (b) {
      b.onclick = function () { switchAlgo(b.getAttribute("data-m")); };
    });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  function check() {
    var g = function (k) { return el.querySelector('[data-k="' + k + '"]').value.trim(); };
    var expIn = normSeq(g("exp"));
    var pathIn = normSeq(g("path"));
    var costIn = g("cost");
    var okExp = expIn === sol.expanded.join(",");
    var okPath = pathIn === sol.path.join(",");
    var okCost = costIn !== "" && Math.abs(parseFloat(costIn) - sol.cost) < 0.01;
    var vals = { exp: g("exp"), path: g("path"), cost: costIn };
    var all = okExp && okPath && okCost;
    var msg = all
      ? '<div class="ok-msg">✅ All correct! (' + algo + ': ' + sol.path.join(" → ") + ', cost ' + sol.cost + ')</div>'
      : '<div class="bad-msg">' + (okExp ? "✅" : "❌") + ' Expanded order · ' + (okPath ? "✅" : "❌") + ' Path · ' + (okCost ? "✅" : "❌") + ' Cost</div>';
    paint(false, msg);
    Object.keys(vals).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }

  fresh();
};
