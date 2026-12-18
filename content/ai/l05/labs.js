// Lecture 5 labs (informed search). Each lab mounts into <div class="lab" data-lab="name">.
(function () {
  // ---------- shared helpers (closure, no globals) ----------
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  // Layered directed graph S -> ... -> G (edges always go left to right).
  function makeGraph() {
    var sizes = pick([[2, 3], [3, 2], [3, 3], [2, 2, 2]]);
    var letters = "ABCDEF".split(""), k = 0;
    var layers = [["S"]];
    sizes.forEach(function (n) { var L = []; for (var i = 0; i < n; i++) L.push(letters[k++]); layers.push(L); });
    layers.push(["G"]);
    var edges = [], seen = {};
    function add(a, b) { if (seen[a + b]) return; seen[a + b] = 1; edges.push({ a: a, b: b, c: rint(1, 12) }); }
    for (var i = 0; i < layers.length - 1; i++) {
      var cur = layers[i], nxt = layers[i + 1];
      cur.forEach(function (n) { add(n, pick(nxt)); if (Math.random() < 0.55) add(n, pick(nxt)); });
      nxt.forEach(function (m) { if (!edges.some(function (e) { return e.b === m; })) add(pick(cur), m); });
    }
    if (Math.random() < 0.5) add(pick(layers[1]), pick(layers[3]));
    var adj = {};
    edges.forEach(function (e) { (adj[e.a] = adj[e.a] || []).push(e); });
    Object.keys(adj).forEach(function (n) { adj[n].sort(function (x, y) { return x.b < y.b ? -1 : 1; }); });
    // true cheapest cost to G (backwards over layers)
    var hs = { G: 0 }, order = [].concat.apply([], layers).reverse();
    order.forEach(function (n) {
      if (n === "G") return;
      var best = Infinity;
      (adj[n] || []).forEach(function (e) { if (hs[e.b] !== undefined) best = Math.min(best, e.c + hs[e.b]); });
      hs[n] = best;
    });
    return { layers: layers, edges: edges, adj: adj, hstar: hs };
  }

  function drawGraph(gr, h, extra) {
    var W = 680, Hh = 300, L = gr.layers.length, pos = {};
    gr.layers.forEach(function (layer, i) {
      layer.forEach(function (n, j) {
        pos[n] = { x: 45 + i * (W - 90) / (L - 1), y: 28 + (Hh - 75) * (j + 0.5) / layer.length };
      });
    });
    var s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" style="max-width:100%;height:auto;display:block">';
    gr.edges.forEach(function (e) {
      var p = pos[e.a], q = pos[e.b], t = q.y < p.y - 1 ? 0.3 : (q.y > p.y + 1 ? 0.7 : 0.5), mx = p.x + t * (q.x - p.x), my = p.y + t * (q.y - p.y);
      s += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + q.x + '" y2="' + q.y + '" class="s-line" stroke-width="1.8"/>';
      s += '<rect x="' + (mx - 11) + '" y="' + (my - 10) + '" width="22" height="18" rx="4" class="f-card"/>';
      s += '<text x="' + mx + '" y="' + (my + 4) + '" font-size="13" text-anchor="middle" font-weight="700">' + e.c + '</text>';
    });
    Object.keys(pos).forEach(function (n) {
      var p = pos[n], cls = n === "G" ? "s-hot f-card" : (n === "S" ? "s-accent f-card" : "s-accent2 f-card");
      s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="17" class="' + cls + '" stroke-width="2.5"/>';
      s += '<text x="' + p.x + '" y="' + (p.y + 5) + '" font-size="15" font-weight="700" text-anchor="middle">' + n + '</text>';
      s += '<text x="' + p.x + '" y="' + (p.y + 33) + '" font-size="12" text-anchor="middle" class="f-warn">h=' + h[n] + '</text>';
    });
    return s + '</svg>' + (extra || "");
  }

  // Best-first tree search (goal test on expansion, ties = oldest first). Returns null if a tie or a repeat makes it ambiguous.
  function bestFirst(gr, h, mode) {
    var seq = 0, fr = [{ n: "S", g: 0, path: ["S"], f: mode === "astar" ? h.S : h.S, s: seq++ }];
    var steps = [], expanded = {};
    for (var guard = 0; guard < 60 && fr.length; guard++) {
      var min = Math.min.apply(null, fr.map(function (x) { return x.f; }));
      var mins = fr.filter(function (x) { return x.f === min; });
      if (mins.length > 1) return null;
      var cur = mins[0];
      fr = fr.filter(function (x) { return x !== cur; });
      if (expanded[cur.n]) return null;
      expanded[cur.n] = 1;
      var added = [];
      if (cur.n !== "G") {
        (gr.adj[cur.n] || []).forEach(function (e) {
          var g = cur.g + e.c, f = mode === "astar" ? g + h[e.b] : h[e.b];
          var it = { n: e.b, g: g, path: cur.path.concat(e.b), f: f, s: seq++ };
          fr.push(it); added.push(it);
        });
      }
      steps.push({ cur: cur, added: added, frontier: fr.slice().sort(function (a, b) { return a.f - b.f || a.s - b.s; }) });
      if (cur.n === "G") return { steps: steps, order: steps.map(function (x) { return x.cur.n; }), path: cur.path, cost: cur.g };
    }
    return null;
  }

  // ---------- Lab 1: greedy / A* trace on a random graph ----------
  labs.search = function (el, u) {
    var mode = el.getAttribute("data-mode") || "greedy", gr, h, res;
    function fresh() {
      for (var tries = 0; tries < 400; tries++) {
        gr = makeGraph();
        if (!isFinite(gr.hstar.S)) continue;
        h = {};
        Object.keys(gr.hstar).forEach(function (n) { h[n] = n === "G" ? 0 : Math.max(1, Math.floor(gr.hstar[n] * (0.45 + Math.random() * 0.55))); });
        var a = bestFirst(gr, h, "greedy"), b = bestFirst(gr, h, "astar");
        if (!a || !b) continue;
        if (b.order.length < 5 && a.order.length < 5) continue;
        if (a.cost === b.cost && Math.random() < 0.7) continue; // prefer graphs where greedy is fooled
        res = { greedy: a, astar: b };
        break;
      }
      paint(false, "");
    }
    function fmt(x) {
      var via = x.path.length > 1 ? ' <span class="muted">(via ' + x.path.slice(0, -1).join("-") + ')</span>' : "";
      return mode === "astar" ? "<b>" + x.n + "</b>" + via + " " + x.g + "+" + h[x.n] + "=" + x.f : "<b>" + x.n + "</b>" + via + " h=" + x.f;
    }
    function steps() {
      var r = res[mode], rows = r.steps.map(function (st, i) {
        return "<tr><td>" + (i + 1) + "</td><td>" + fmt(st.cur) + "</td><td>" +
          (st.cur.n === "G" ? "goal → stop" : (st.added.length ? st.added.map(fmt).join("<br>") : "none")) + "</td><td>" +
          (st.cur.n === "G" ? "" : st.frontier.map(fmt).join(", ")) + "</td></tr>";
      }).join("");
      return '<table class="data"><thead><tr><th>#</th><th>Expand (lowest ' + (mode === "astar" ? "f = g + h" : "h") + ')</th><th>Children added</th><th>Frontier after the step (sorted)</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<ol class="steps"><li><b>Expansion order:</b> ' + r.order.join(", ") + "</li><li><b>Path:</b> " + r.path.join(" → ") + "</li><li><b>Path cost:</b> " + r.cost + "</li>" +
        "<li>Cheapest possible cost (A*): " + res.astar.cost + (mode === "greedy" && res.greedy.cost > res.astar.cost ? " → greedy was <b>not optimal</b> here." : "") + "</li></ol>";
    }
    function paint(show, msg, keep) {
      el.innerHTML = '<div class="lab-title">🧮 Practice: trace ' + (mode === "astar" ? "A* search ($f = g + h$)" : "greedy best-first search ($f = h$)") + " from S to G</div>" +
        '<div class="lab-row"><button class="btn small' + (mode === "greedy" ? " primary" : "") + '" data-m="greedy">Greedy</button><button class="btn small' + (mode === "astar" ? " primary" : "") + '" data-m="astar">A*</button> <span class="muted">Edges go left → right; numbers on edges are step costs. Ties never occur. Goal test on expansion.</span></div>' +
        drawGraph(gr, h) +
        '<div class="lab-row">Order of expanded nodes (e.g. S, A, C, G) <input type="text" data-k="ord" style="width:12em"> Cost of the path found <input type="number" data-k="cost" style="width:6em"></div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New graph</button></div>' +
        '<div class="lab-out">' + msg + (show ? steps() : "") + "</div>";
      if (keep) { el.querySelector('[data-k="ord"]').value = keep.ord; el.querySelector('[data-k="cost"]').value = keep.cost; }
      el.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); paint(false, ""); }; });
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function vals() { return { ord: el.querySelector('[data-k="ord"]').value, cost: el.querySelector('[data-k="cost"]').value }; }
    function check() {
      var v = vals(), r = res[mode];
      var ord = (v.ord.toUpperCase().match(/[A-Z]/g) || []).join(",");
      var okO = ord === r.order.join(","), okC = v.cost !== "" && parseFloat(v.cost) === r.cost;
      var msg = okO && okC ? '<div class="ok-msg">✅ Correct: ' + r.order.join(", ") + " with cost " + r.cost + ".</div>" :
        '<div class="bad-msg">' + (okO ? "✅" : "❌") + " Expansion order · " + (okC ? "✅" : "❌") + " Path cost. Tip: list the whole frontier after each step and take the smallest " + (mode === "astar" ? "$f = g + h$" : "$h$") + ".</div>";
      paint(false, msg, v);
    }
    fresh();
  };

  // ---------- Lab 2: is the heuristic admissible? ----------
  labs.admissible = function (el, u) {
    var gr, h, bad;
    function fresh() {
      do { gr = makeGraph(); } while (!isFinite(gr.hstar.S));
      h = {}; bad = [];
      var nodes = Object.keys(gr.hstar).filter(function (n) { return n !== "G"; });
      nodes.forEach(function (n) { h[n] = Math.max(0, gr.hstar[n] - rint(0, Math.max(1, Math.floor(gr.hstar[n] * 0.4)))); });
      h.G = 0;
      if (Math.random() < 0.6) {
        var k = rint(1, 2);
        for (var i = 0; i < k; i++) { var n = pick(nodes); h[n] = gr.hstar[n] + rint(1, 5); }
      }
      bad = nodes.filter(function (n) { return h[n] > gr.hstar[n]; }).sort();
      paint(false, "");
    }
    function bestPath(n) {
      var p = [n];
      while (n !== "G") {
        var e = gr.adj[n].filter(function (e) { return gr.hstar[e.b] !== undefined && e.c + gr.hstar[e.b] === gr.hstar[n]; })[0];
        n = e.b; p.push(n);
      }
      return p;
    }
    function steps() {
      var nodes = Object.keys(gr.hstar).sort(function (a, b) { return a === "S" ? -1 : b === "S" ? 1 : a === "G" ? 1 : b === "G" ? -1 : a < b ? -1 : 1; });
      var rows = nodes.map(function (n) {
        var p = n === "G" ? "(goal)" : bestPath(n).join("-");
        var ok = h[n] <= gr.hstar[n];
        return "<tr><td><b>" + n + "</b></td><td>" + h[n] + "</td><td>" + p + "</td><td>" + gr.hstar[n] + "</td><td>" + (ok ? "✔ " + h[n] + " ≤ " + gr.hstar[n] : "<b>✘ " + h[n] + " &gt; " + gr.hstar[n] + "</b>") + "</td></tr>";
      }).join("");
      return '<table class="data"><thead><tr><th>Node</th><th>$h(n)$</th><th>Cheapest path to G</th><th>$h^*(n)$</th><th>$h \\le h^*$?</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<div class="verdict">' + (bad.length ? "Not admissible: h overestimates at " + bad.join(", ") + "." : "Admissible: h never overestimates.") + "</div>";
    }
    function paint(show, msg, keep) {
      el.innerHTML = '<div class="lab-title">🧮 Practice: is this heuristic admissible? ($h(n) \\le h^*(n)$ for every node)</div>' +
        '<div class="muted">Edges go left → right; numbers on edges are step costs; goal = G.</div>' + drawGraph(gr, h) +
        '<div class="lab-row">Nodes where $h(n) &gt; h^*(n)$ (comma-separated, or "none") <input type="text" data-k="bad" style="width:10em"> $h^*(S)$ = <input type="number" data-k="hs" style="width:6em"></div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New graph</button></div>' +
        '<div class="lab-out">' + msg + (show ? steps() : "") + "</div>";
      if (keep) { el.querySelector('[data-k="bad"]').value = keep.bad; el.querySelector('[data-k="hs"]').value = keep.hs; }
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function vals() { return { bad: el.querySelector('[data-k="bad"]').value, hs: el.querySelector('[data-k="hs"]').value }; }
    function check() {
      var v = vals(), t = v.bad.trim().toUpperCase();
      var given = t === "NONE" ? [] : (t.match(/[A-Z]/g) || []).sort();
      var okB = t !== "" && given.join(",") === bad.join(",");
      var okH = v.hs !== "" && parseFloat(v.hs) === gr.hstar.S;
      var msg = okB && okH ? '<div class="ok-msg">✅ Correct. ' + (bad.length ? "Not admissible (overestimates at " + bad.join(", ") + ")." : "The heuristic is admissible.") + "</div>" :
        '<div class="bad-msg">' + (okB ? "✅" : "❌") + " Overestimating nodes · " + (okH ? "✅" : "❌") + " $h^*(S)$. Tip: work backwards from G; $h^*(n)$ = min over edges of (step cost + $h^*$ of the next node).</div>";
      paint(false, msg, v);
    }
    fresh();
  };
})();
