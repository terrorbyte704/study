// Chapter 8 labs. Each lab mounts into <div class="lab" data-lab="name">.
// labs._ui is a shared helper (not mounted directly): Check / Show steps / New numbers around a problem.
labs._ui = function (el, u, spec) {
  function read() {
    var v = {};
    el.querySelectorAll("[data-k]").forEach(function (i) { v[i.getAttribute("data-k")] = i.value.trim(); });
    return v;
  }
  function paint(showSteps, msg, vals) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: ' + spec.title + '</div>' +
      '<div>' + spec.problem() + '</div>' +
      (typeof spec.fields === "function" ? spec.fields() : spec.fields).map(function (row) {
        return '<div class="lab-row">' + row.map(function (f) {
          return (f.label ? '<span>' + f.label + '</span> ' : '') + '<input type="' + (f.text ? "text" : "number") + '" step="any" data-k="' + f.k + '"' + (f.w ? ' style="width:' + f.w + '"' : "") + '>';
        }).join(" ") + '</div>';
      }).join("") +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? spec.steps() : "") + '</div>';
    if (vals) Object.keys(vals).forEach(function (k) { var i = el.querySelector('[data-k="' + k + '"]'); if (i) i.value = vals[k]; });
    el.querySelector('[data-a="check"]').onclick = function () {
      var v = read(), res = spec.check(v), all = res.every(function (r) { return r[1]; });
      paint(false, all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>', v);
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", read()); };
    el.querySelector('[data-a="new"]').onclick = function () { spec.fresh(); paint(false); };
    u.tex(el);
  }
  spec.fresh();
  paint(false);
};
labs._near = function (a, b, tol) {
  return a !== "" && !isNaN(parseFloat(a)) && Math.abs(parseFloat(a) - b) <= (tol || 0.011);
};
labs._list = function (s) { // "P1, p3 P5" -> sorted unique upper-case labels
  return String(s || "").toUpperCase().split(/[\s,;]+/).filter(Boolean).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
};

/* ---------- 8.4 Euclidean & Manhattan distance ---------- */
labs.dist = function (el, u) {
  var p, q;
  labs._ui(el, u, {
    title: "Euclidean and Manhattan distance",
    fresh: function () {
      var dim = Math.random() < 0.7 ? 2 : 3;
      do {
        p = []; q = [];
        for (var i = 0; i < dim; i++) { p.push(u.rand(0, 10)); q.push(u.rand(0, 10)); }
      } while (p.join() === q.join());
    },
    problem: function () { return 'Points $p = (' + p.join(", ") + ')$ and $q = (' + q.join(", ") + ')$.'; },
    fields: [[{ k: "e", label: "Euclidean (2 d.p.)" }, { k: "m", label: "Manhattan" }]],
    check: function (v) {
      var d = p.map(function (x, i) { return x - q[i]; });
      var e = Math.sqrt(d.reduce(function (s, x) { return s + x * x; }, 0)), m = d.reduce(function (s, x) { return s + Math.abs(x); }, 0);
      return [["Euclidean", labs._near(v.e, e)], ["Manhattan", labs._near(v.m, m)]];
    },
    steps: function () {
      var d = p.map(function (x, i) { return x - q[i]; });
      var sq = d.map(function (x) { return x * x; }), s = sq.reduce(function (a, b) { return a + b; }, 0);
      return '<ol class="steps"><li>Differences: ' + d.map(function (x, i) { return '$' + p[i] + ' - ' + q[i] + ' = ' + x + '$'; }).join(", ") + '</li>' +
        '<li>Euclidean: $\\sqrt{' + sq.join(" + ") + '} = \\sqrt{' + s + '} = ' + u.round(Math.sqrt(s), 2) + '$</li>' +
        '<li>Manhattan: $' + d.map(function (x) { return "|" + x + "|"; }).join(" + ") + ' = ' + d.reduce(function (a, x) { return a + Math.abs(x); }, 0) + '$</li>' +
        '<li>Squared Euclidean (what SSE adds): $' + s + '$</li></ol>';
    }
  });
};

/* ---------- 8.5 one k-means iteration ---------- */
labs.kmeans = function (el, u) {
  var pts, names = ["A", "B", "C", "D", "E", "F"], c0, asg, c1, sse;
  function sq(a, b) { return (a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]); }
  labs._ui(el, u, {
    title: "one k-means iteration (K = 2)",
    fresh: function () {
      var ok = false;
      while (!ok) {
        pts = [];
        while (pts.length < 6) {
          var p = [u.rand(0, 10), u.rand(0, 10)];
          if (!pts.some(function (x) { return x[0] === p[0] && x[1] === p[1]; })) pts.push(p);
        }
        var i = u.rand(0, 5), j = u.rand(0, 5);
        if (i === j || sq(pts[i], pts[j]) < 20) continue;
        c0 = [pts[i], pts[j]];
        ok = true;
        asg = pts.map(function (p) {
          var a = sq(p, c0[0]), b = sq(p, c0[1]);
          if (a === b) ok = false;
          return a < b ? 0 : 1;
        });
        if (asg.indexOf(0) < 0 || asg.indexOf(1) < 0) ok = false;
      }
      c1 = [0, 1].map(function (k) {
        var m = pts.filter(function (p, i) { return asg[i] === k; });
        return [m.reduce(function (s, p) { return s + p[0]; }, 0) / m.length, m.reduce(function (s, p) { return s + p[1]; }, 0) / m.length];
      });
      sse = pts.reduce(function (s, p, i) { return s + sq(p, c1[asg[i]]); }, 0);
    },
    problem: function () {
      return 'Points: ' + pts.map(function (p, i) { return '<b>' + names[i] + '</b>(' + p.join(",") + ')'; }).join(", ") +
        '. Initial centroids: $c_1 = (' + c0[0].join(",") + ')$, $c_2 = (' + c0[1].join(",") + ')$. Use Euclidean distance: assign every point, then update both centroids and compute the SSE with the <b>new</b> centroids.';
    },
    fields: [[{ k: "a", label: "Clusters for A–F (e.g. 1,1,2,2,1,2)", text: true, w: "11em" }],
      [{ k: "x1", label: "new $c_1$: x" }, { k: "y1", label: "y" }, { k: "x2", label: "new $c_2$: x" }, { k: "y2", label: "y" }],
      [{ k: "s", label: "SSE (2 d.p.)" }]],
    check: function (v) {
      var got = v.a.split(/[\s,;]+/).filter(Boolean).join(","), want = asg.map(function (k) { return k + 1; }).join(",");
      return [["Assignment", got === want], ["$c_1$", labs._near(v.x1, c1[0][0]) && labs._near(v.y1, c1[0][1])],
        ["$c_2$", labs._near(v.x2, c1[1][0]) && labs._near(v.y2, c1[1][1])], ["SSE", labs._near(v.s, sse, 0.02)]];
    },
    steps: function () {
      var rows = pts.map(function (p, i) {
        var a = sq(p, c0[0]), b = sq(p, c0[1]);
        return '<tr><td>' + names[i] + ' (' + p.join(",") + ')</td><td>' + u.round(Math.sqrt(a), 2) + ' (sq ' + a + ')</td><td>' + u.round(Math.sqrt(b), 2) + ' (sq ' + b + ')</td><td><b>' + (asg[i] + 1) + '</b></td></tr>';
      }).join("");
      var upd = [0, 1].map(function (k) {
        var m = pts.filter(function (p, i) { return asg[i] === k; }), nm = names.filter(function (n, i) { return asg[i] === k; });
        return '<li>Cluster ' + (k + 1) + ' = {' + nm.join(", ") + '}: $c_' + (k + 1) + ' = \\left(\\frac{' + m.map(function (p) { return p[0]; }).join("+") + '}{' + m.length + '}, \\frac{' + m.map(function (p) { return p[1]; }).join("+") + '}{' + m.length + '}\\right) = (' + u.round(c1[k][0], 2) + ', ' + u.round(c1[k][1], 2) + ')$</li>';
      }).join("");
      var terms = pts.map(function (p, i) { return u.round(sq(p, c1[asg[i]]), 2); });
      return '<ol class="steps"><li>Distance to each initial centroid (smallest wins):<table class="data"><thead><tr><th>Point</th><th>to $c_1$</th><th>to $c_2$</th><th>Cluster</th></tr></thead><tbody>' + rows + '</tbody></table></li>' +
        upd + '<li>SSE with new centroids (squared distance of each point to its own centroid): $' + terms.join(" + ") + ' = ' + u.round(sse, 2) + '$</li>' +
        '<li>Next iteration: re-assign with the new centroids; stop when no point changes cluster.</li></ol>';
    }
  });
};

/* ---------- 8.6 k-means++ selection probabilities ---------- */
labs.kmpp = function (el, u) {
  var xs, first, pick, d2, tot;
  labs._ui(el, u, {
    title: "k-means++ probability of the next centroid",
    fresh: function () {
      do {
        xs = [];
        while (xs.length < 5) { var x = u.rand(0, 20); if (xs.indexOf(x) < 0) xs.push(x); }
        xs.sort(function (a, b) { return a - b; });
        first = u.rand(0, 4); pick = u.rand(0, 4);
      } while (pick === first);
      d2 = xs.map(function (x) { return (x - xs[first]) * (x - xs[first]); });
      tot = d2.reduce(function (a, b) { return a + b; }, 0);
    },
    problem: function () {
      return '1-D points ' + xs.map(function (x, i) { return '<b>' + "ABCDE"[i] + '</b> = ' + x; }).join(", ") + '. The first centroid (chosen randomly) is <b>' + "ABCDE"[first] + '</b>. With $P(x) = D(x)^2 / \\sum D^2$, find the total $\\sum D^2$ and the probability that <b>' + "ABCDE"[pick] + '</b> is chosen next.';
    },
    fields: [[{ k: "t", label: "$\\sum D^2$" }, { k: "p", label: "P (3 d.p.)" }], [{ k: "m", label: "Most likely next point (letter)", text: true, w: "4em" }]],
    check: function (v) {
      var mx = Math.max.apply(null, d2), best = "ABCDE".split("").filter(function (c, i) { return d2[i] === mx; });
      return [["Total", labs._near(v.t, tot, 0.01)], ["Probability", labs._near(v.p, d2[pick] / tot, 0.0015)], ["Most likely", best.indexOf(v.m.toUpperCase()) >= 0]];
    },
    steps: function () {
      var mx = Math.max.apply(null, d2);
      return '<ol class="steps"><li>Distance to the only centroid ' + "ABCDE"[first] + ' (' + xs[first] + '): ' + xs.map(function (x, i) { return "ABCDE"[i] + ": " + Math.abs(x - xs[first]); }).join(", ") + '</li>' +
        '<li>Squared: ' + d2.join(", ") + ' → total $= ' + tot + '$</li>' +
        '<li>$P(' + "ABCDE"[pick] + ') = \\dfrac{' + d2[pick] + '}{' + tot + '} = ' + u.round(d2[pick] / tot, 3) + '$</li>' +
        '<li>Most likely: the <b>farthest</b> point, ' + "ABCDE".split("").filter(function (c, i) { return d2[i] === mx; }).join(" or ") + ' ($P = ' + u.round(mx / tot, 3) + '$). The first centroid itself has $P = 0$.</li></ol>';
    }
  });
};

/* ---------- 8.7 PAM total cost and swap ---------- */
labs.pam = function (el, u) {
  var pts, m, sw, newM, cost0, cost1, names = ["A", "B", "C", "D", "E", "F", "G"];
  function man(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
  function cost(meds) { return pts.reduce(function (s, p) { return s + Math.min(man(p, pts[meds[0]]), man(p, pts[meds[1]])); }, 0); }
  labs._ui(el, u, {
    title: "PAM total cost before and after a swap (Manhattan)",
    fresh: function () {
      pts = [];
      while (pts.length < 7) { var p = [u.rand(0, 10), u.rand(0, 10)]; if (!pts.some(function (x) { return x[0] === p[0] && x[1] === p[1]; })) pts.push(p); }
      var idx = u.shuffle([0, 1, 2, 3, 4, 5, 6]);
      m = [idx[0], idx[1]]; sw = idx[2];
      newM = [m[0], sw];
      cost0 = cost(m); cost1 = cost(newM);
    },
    problem: function () {
      return 'Points: ' + pts.map(function (p, i) { return '<b>' + names[i] + '</b>(' + p.join(",") + ')'; }).join(", ") +
        '. Current medoids: <b>' + names[m[0]] + '</b> and <b>' + names[m[1]] + '</b>. Candidate swap: replace <b>' + names[m[1]] + '</b> with <b>' + names[sw] + '</b>.';
    },
    fields: [[{ k: "c0", label: "Current total cost" }, { k: "c1", label: "Cost after swap" }], [{ k: "k", label: "Keep the swap? (yes/no)", text: true, w: "5em" }]],
    check: function (v) {
      var keep = cost1 < cost0 ? "yes" : "no";
      return [["Current cost", labs._near(v.c0, cost0, 0.01)], ["New cost", labs._near(v.c1, cost1, 0.01)], ["Decision", v.k.toLowerCase().charAt(0) === keep.charAt(0)]];
    },
    steps: function () {
      function table(meds) {
        return '<table class="data"><thead><tr><th>Point</th><th>to ' + names[meds[0]] + '</th><th>to ' + names[meds[1]] + '</th><th>nearest</th></tr></thead><tbody>' +
          pts.map(function (p, i) { var a = man(p, pts[meds[0]]), b = man(p, pts[meds[1]]); return '<tr><td>' + names[i] + '</td><td>' + a + '</td><td>' + b + '</td><td>' + Math.min(a, b) + '</td></tr>'; }).join("") + '</tbody></table>';
      }
      return '<ol class="steps"><li>Current medoids ' + names[m[0]] + ', ' + names[m[1]] + ':' + table(m) + 'Total cost = <b>' + cost0 + '</b></li>' +
        '<li>After swapping ' + names[m[1]] + ' → ' + names[sw] + ':' + table(newM) + 'Total cost = <b>' + cost1 + '</b></li>' +
        '<li>Change = $' + cost1 + ' - ' + cost0 + ' = ' + (cost1 - cost0) + '$ → ' + (cost1 < cost0 ? '<b>negative: keep the swap</b>' : '<b>not negative: reject the swap</b>') + '. PAM would try every medoid/non-medoid swap and perform the best one.</li></ol>';
    }
  });
};

/* ---------- 8.9 GAAC new centroid ---------- */
labs.gaac = function (el, u) {
  var na, nb, ca, cb, cx, cy;
  labs._ui(el, u, {
    title: "GAAC centroid of a merged cluster",
    fresh: function () {
      na = u.rand(1, 8); nb = u.rand(1, 8);
      ca = [u.rand(0, 10), u.rand(0, 10)]; cb = [u.rand(0, 10), u.rand(0, 10)];
      cx = (na * ca[0] + nb * cb[0]) / (na + nb); cy = (na * ca[1] + nb * cb[1]) / (na + nb);
    },
    problem: function () { return '$C_a$: $N_a = ' + na + '$, $c_a = (' + ca.join(", ") + ')$. $C_b$: $N_b = ' + nb + '$, $c_b = (' + cb.join(", ") + ')$. Find $c_{a \\cup b}$.'; },
    fields: [[{ k: "x", label: "x (2 d.p.)" }, { k: "y", label: "y (2 d.p.)" }]],
    check: function (v) { return [["x", labs._near(v.x, cx)], ["y", labs._near(v.y, cy)]]; },
    steps: function () {
      return '<ol class="steps"><li>Formula: $c_{a\\cup b} = \\dfrac{N_a c_a + N_b c_b}{N_a + N_b}$</li>' +
        '<li>x: $\\dfrac{' + na + '\\times' + ca[0] + ' + ' + nb + '\\times' + cb[0] + '}{' + (na + nb) + '} = \\dfrac{' + (na * ca[0] + nb * cb[0]) + '}{' + (na + nb) + '} = ' + u.round(cx, 2) + '$</li>' +
        '<li>y: $\\dfrac{' + na + '\\times' + ca[1] + ' + ' + nb + '\\times' + cb[1] + '}{' + (na + nb) + '} = \\dfrac{' + (na * ca[1] + nb * cb[1]) + '}{' + (na + nb) + '} = ' + u.round(cy, 2) + '$</li>' +
        '<li>' + (na === nb ? 'Equal sizes, so this is the midpoint.' : 'The result lies closer to the centroid of the <b>larger</b> cluster.') + '</li></ol>';
    }
  });
};

/* ---------- 8.9 single vs complete link on a 4x4 matrix ---------- */
labs.linkage = function (el, u) {
  var L = ["a", "b", "c", "d"], D, first, others;
  function d(i, j) { return D[Math.min(i, j)][Math.max(i, j)]; }
  function run(f) { // returns list of merges [{a,b,h}]
    var cl = [[0], [1], [2], [3]], out = [];
    while (cl.length > 1) {
      var best = null;
      for (var i = 0; i < cl.length; i++) for (var j = i + 1; j < cl.length; j++) {
        var vals = []; cl[i].forEach(function (x) { cl[j].forEach(function (y) { vals.push(d(x, y)); }); });
        var v = f(vals); if (!best || v < best.h) best = { i: i, j: j, h: v };
      }
      out.push({ a: cl[best.i].map(function (x) { return L[x]; }).join(""), b: cl[best.j].map(function (x) { return L[x]; }).join(""), h: best.h });
      var merged = cl[best.i].concat(cl[best.j]).sort();
      cl = cl.filter(function (c, k) { return k !== best.i && k !== best.j; }); cl.push(merged);
    }
    return out;
  }
  function mn(a) { return Math.min.apply(null, a); } function mx(a) { return Math.max.apply(null, a); }
  labs._ui(el, u, {
    title: "first AGNES merge with single and complete link",
    fresh: function () {
      var v = u.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 6);
      D = [[0, v[0], v[1], v[2]], [0, 0, v[3], v[4]], [0, 0, 0, v[5]], [0, 0, 0, 0]];
      var best = null;
      for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) if (!best || d(i, j) < best[2]) best = [i, j, d(i, j)];
      first = best; others = [0, 1, 2, 3].filter(function (k) { return k !== best[0] && k !== best[1]; });
    },
    problem: function () {
      var h = '<table class="data"><thead><tr><th></th>' + L.map(function (x) { return '<th>' + x + '</th>'; }).join("") + '</tr></thead><tbody>';
      for (var i = 0; i < 4; i++) { h += '<tr><td><b>' + L[i] + '</b></td>'; for (var j = 0; j < 4; j++) h += '<td>' + (j < i ? d(i, j) : j === i ? 0 : "") + '</td>'; h += '</tr>'; }
      var m = L[first[0]] + L[first[1]];
      return h + '</tbody></table>The first merge is the smallest entry, <b>{' + m + '}</b> (the same for both linkages). Update the distances from {' + m + '} to <b>' + L[others[0]] + '</b> and <b>' + L[others[1]] + '</b> under single and complete link, then give the height of the <b>second</b> merge for each.';
    },
    fields: function () {
      var m = "{" + L[first[0]] + L[first[1]] + "}", x = L[others[0]], y = L[others[1]];
      return [[{ k: "s1", label: "single: d(" + m + ", " + x + ")" }, { k: "s2", label: "d(" + m + ", " + y + ")" }],
        [{ k: "c1", label: "complete: d(" + m + ", " + x + ")" }, { k: "c2", label: "d(" + m + ", " + y + ")" }],
        [{ k: "h1", label: "height of the 2nd merge: single" }, { k: "h2", label: "complete" }]];
    },
    check: function (v) {
      var o = others;
      return [["2nd merge heights", labs._near(v.h1, run(mn)[1].h, 0.01) && labs._near(v.h2, run(mx)[1].h, 0.01)],
        ["Single", labs._near(v.s1, mn([d(first[0], o[0]), d(first[1], o[0])]), 0.01) && labs._near(v.s2, mn([d(first[0], o[1]), d(first[1], o[1])]), 0.01)],
        ["Complete", labs._near(v.c1, mx([d(first[0], o[0]), d(first[1], o[0])]), 0.01) && labs._near(v.c2, mx([d(first[0], o[1]), d(first[1], o[1])]), 0.01)]];
    },
    steps: function () {
      var a = first[0], b = first[1], o = others, m = L[a] + L[b];
      function line(f, name) {
        return o.map(function (k) { return '$d(' + m + ', ' + L[k] + ') = \\' + name + '(' + d(a, k) + ', ' + d(b, k) + ') = ' + f([d(a, k), d(b, k)]) + '$'; }).join("; ");
      }
      function seq(r) { return r.map(function (s) { return '{' + s.a + '} + {' + s.b + '} @ ' + s.h; }).join(" → "); }
      return '<ol class="steps"><li>Smallest entry: $d(' + L[a] + ',' + L[b] + ') = ' + first[2] + '$ → merge {' + m + '}</li>' +
        '<li>Single link (min): ' + line(mn, "min") + '</li><li>Complete link (max): ' + line(mx, "max") + '</li>' +
        '<li>The other distance stays: $d(' + L[o[0]] + ',' + L[o[1]] + ') = ' + d(o[0], o[1]) + '$</li>' +
        '<li>Full single-link sequence: ' + seq(run(mn)) + '</li><li>Full complete-link sequence: ' + seq(run(mx)) + '</li></ol>';
    }
  });
};

/* ---------- 8.11 DBSCAN core / border / noise (1-D) ---------- */
labs.dbscan = function (el, u) {
  var xs, eps, minPts, N, type;
  function lab(i) { return "P" + (i + 1); }
  function build() {
    var set = [], c1 = u.rand(3, 12), c2 = u.rand(18, 28);
    function add(x) { if (x >= 0 && x <= 35 && set.indexOf(x) < 0) set.push(x); }
    for (var i = 0; i < 4; i++) add(c1 + u.rand(-3, 3));
    for (i = 0; i < 3; i++) add(c2 + u.rand(-3, 3));
    for (i = 0; i < 2; i++) add(u.rand(0, 35));
    xs = set.sort(function (a, b) { return a - b; });
    eps = u.rand(2, 3); minPts = 3;
    N = xs.map(function (x) { return xs.map(function (y, j) { return Math.abs(x - y) <= eps ? j : -1; }).filter(function (j) { return j >= 0; }); });
    type = xs.map(function (x, i) { return N[i].length >= minPts ? "core" : null; });
    type = type.map(function (t, i) { return t || (N[i].some(function (j) { return type[j] === "core"; }) ? "border" : "noise"); });
  }
  function names(t) { return xs.map(function (x, i) { return type[i] === t ? lab(i) : null; }).filter(Boolean); }
  labs._ui(el, u, {
    title: "DBSCAN point types (1-D)",
    fresh: function () {
      for (var k = 0; k < 300; k++) { build(); if (names("core").length >= 2 && names("border").length >= 1 && names("noise").length >= 1) return; }
    },
    problem: function () {
      return 'Points on a line: ' + xs.map(function (x, i) { return '<b>' + lab(i) + '</b> = ' + x; }).join(", ") + '. $Eps = ' + eps + '$, $MinPts = ' + minPts + '$ (the point itself counts; distance $= |x - y|$, neighbour if $\\le Eps$). List each type (e.g. P1, P4) or write "none".';
    },
    fields: [[{ k: "c", label: "Core", text: true, w: "12em" }], [{ k: "b", label: "Border", text: true, w: "12em" }], [{ k: "n", label: "Noise", text: true, w: "12em" }]],
    check: function (v) {
      function same(s, t) { var g = /^\s*none\s*$/i.test(s) ? [] : labs._list(s), w = names(t).slice().sort(); return s !== "" && g.join() === w.join(); }
      return [["Core", same(v.c, "core")], ["Border", same(v.b, "border")], ["Noise", same(v.n, "noise")]];
    },
    steps: function () {
      return '<ol class="steps"><li>Eps-neighbourhood of each point (all points within ' + eps + ', itself included):<table class="data"><thead><tr><th>Point</th><th>$N_{Eps}$</th><th>Size</th><th>Type</th></tr></thead><tbody>' +
        xs.map(function (x, i) {
          var why = type[i] === "core" ? "core (size ≥ " + minPts + ")" : type[i] === "border" ? "border (near core " + N[i].filter(function (j) { return type[j] === "core"; }).map(lab).join(", ") + ")" : "noise (no core neighbour)";
          return '<tr><td>' + lab(i) + ' = ' + x + '</td><td>' + N[i].map(lab).join(", ") + '</td><td>' + N[i].length + '</td><td>' + why + '</td></tr>';
        }).join("") + '</tbody></table></li>' +
        '<li>Core: ' + (names("core").join(", ") || "none") + ' · Border: ' + (names("border").join(", ") || "none") + ' · Noise: ' + (names("noise").join(", ") || "none") + '</li>' +
        '<li>Remember: a border point must be within Eps of a <b>core</b> point; being near a non-core point is not enough.</li></ol>';
    }
  });
};

/* ---------- 8.14 empirical number of clusters ---------- */
labs.kest = function (el, u) {
  var n;
  labs._ui(el, u, {
    title: "empirical number of clusters $k \\approx \\sqrt{n/2}$",
    fresh: function () { n = Math.random() < 0.5 ? 2 * Math.pow(u.rand(3, 25), 2) : u.rand(20, 3000); },
    problem: function () { return 'A dataset has $n = ' + n + '$ points. Estimate the number of clusters and the expected number of points per cluster.'; },
    fields: [[{ k: "k", label: "k (2 d.p.)" }, { k: "s", label: "points per cluster (2 d.p.)" }]],
    check: function (v) { return [["k", labs._near(v.k, Math.sqrt(n / 2))], ["Cluster size", labs._near(v.s, Math.sqrt(2 * n))]]; },
    steps: function () {
      return '<ol class="steps"><li>$k \\approx \\sqrt{\\dfrac{' + n + '}{2}} = \\sqrt{' + u.round(n / 2, 2) + '} = ' + u.round(Math.sqrt(n / 2), 2) + '$ (round to ' + Math.round(Math.sqrt(n / 2)) + ' clusters)</li>' +
        '<li>Size $\\approx \\sqrt{2 \\times ' + n + '} = \\sqrt{' + 2 * n + '} = ' + u.round(Math.sqrt(2 * n), 2) + '$ points</li>' +
        '<li>Check: $k \\times$ size $\\approx ' + u.round(Math.sqrt(n / 2) * Math.sqrt(2 * n), 2) + ' = n$</li></ol>';
    }
  });
};
