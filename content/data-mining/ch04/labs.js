// Chapter 4 labs. Each lab mounts into <div class="lab" data-lab="name">.
// Shared helpers (local to the labs.js wrapper, not global).
var H = (function () {
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function key(set) { return set.slice().sort().join(""); }
  function has(t, s) { for (var i = 0; i < s.length; i++) if (t.indexOf(s[i]) < 0) return false; return true; }
  function sup(db, s) { var n = 0; db.forEach(function (t) { if (has(t, s)) n++; }); return n; }
  function combos(arr, k) {
    var out = [];
    (function rec(start, cur) {
      if (cur.length === k) { out.push(cur.slice()); return; }
      for (var i = start; i < arr.length; i++) { cur.push(arr[i]); rec(i + 1, cur); cur.pop(); }
    })(0, []);
    return out;
  }
  function randDB(items, nT, lo, hi) {
    var db = [];
    for (var i = 0; i < nT; i++) {
      var len = lo + Math.floor(Math.random() * (hi - lo + 1));
      var t = items.slice().sort(function () { return Math.random() - 0.5; }).slice(0, len).sort();
      db.push(t);
    }
    return db;
  }
  // parse "AB, AC, BCE" (or "none") into sorted keys; case-insensitive
  function parseSets(str, lower) {
    var s = (str || "").trim();
    if (s === "" ) return null;
    if (/^none$/i.test(s) || s === "-" || s === "∅") return [];
    return s.replace(/[{}()]/g, " ").split(/[,;]+/).map(function (x) {
      x = x.replace(/\s+/g, ""); x = lower ? x.toLowerCase() : x.toUpperCase();
      return x.split("").sort().join("");
    }).filter(Boolean).sort();
  }
  function sameSets(a, b) {
    if (!a) return false;
    var A = a.slice().sort(), B = b.slice().sort();
    return JSON.stringify(A) === JSON.stringify(B);
  }
  function near(v, x, tol) { return v !== "" && v !== null && !isNaN(parseFloat(v)) && Math.abs(parseFloat(v) - x) <= tol; }
  function setTxt(k) { return "{" + k.split("").join(", ") + "}"; }
  function dbTable(db, ids, label) {
    return '<table class="data"><thead><tr><th>TID</th><th>' + (label || "Items") + '</th></tr></thead><tbody>' +
      db.map(function (t, i) { return '<tr><td>' + ids[i] + '</td><td>' + t.join(", ") + '</td></tr>'; }).join("") + '</tbody></table>';
  }
  // generic frame: cfg = {title, gen(), body(st), fields:[{k,label,w}], check(st, v) -> [[name, ok]], steps(st)}
  function frame(el, u, cfg) {
    var st, vals = {};
    function paint(msg, show) {
      el.innerHTML = '<div class="lab-title">' + cfg.title + '</div>' + cfg.body(st) +
        cfg.fields.map(function (f) {
          return '<div class="lab-row">' + f.label + ' <input type="' + (f.num ? "number" : "text") + '" step="any" data-k="' + f.k + '"' + (f.w ? ' style="width:' + f.w + '"' : "") + '></div>';
        }).join("") +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
        '<div class="lab-out">' + (msg || "") + (show ? cfg.steps(st) : "") + '</div>';
      cfg.fields.forEach(function (f) { if (vals[f.k] !== undefined) el.querySelector('[data-k="' + f.k + '"]').value = vals[f.k]; });
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { read(); paint("", true); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function read() { cfg.fields.forEach(function (f) { vals[f.k] = el.querySelector('[data-k="' + f.k + '"]').value.trim(); }); }
    function check() {
      read();
      var res = cfg.check(st, vals), all = res.every(function (r) { return r[1]; });
      paint(all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>', false);
    }
    function fresh() { vals = {}; st = cfg.gen(); paint("", false); }
    fresh();
  }
  // ---------- FP-tree helpers ----------
  function fpBuild(db, minsup) {
    var cnt = {};
    db.forEach(function (t) { t.forEach(function (i) { cnt[i] = (cnt[i] || 0) + 1; }); });
    var flist = Object.keys(cnt).filter(function (i) { return cnt[i] >= minsup; })
      .sort(function (a, b) { return cnt[b] - cnt[a] || (a < b ? -1 : 1); });
    var ordered = db.map(function (t) { return flist.filter(function (i) { return t.indexOf(i) >= 0; }); });
    var root = { item: null, c: 0, kids: [], par: null }, nodes = {};
    ordered.forEach(function (lst) {
      var n = root;
      lst.forEach(function (i) {
        var k = null;
        n.kids.forEach(function (x) { if (x.item === i) k = x; });
        if (!k) { k = { item: i, c: 0, kids: [], par: n }; n.kids.push(k); (nodes[i] = nodes[i] || []).push(k); }
        k.c++; n = k;
      });
    });
    return { cnt: cnt, flist: flist, ordered: ordered, root: root, nodes: nodes };
  }
  function fpSvg(root, hot) {
    var leaf = 0, sx = 56, dy = 46, items = [], maxD = 0;
    (function lay(n, d) {
      n.d = d; if (d > maxD) maxD = d;
      if (n.kids.length) { var xs = n.kids.map(function (k) { return lay(k, d + 1); }); n.x = (xs[0] + xs[xs.length - 1]) / 2; }
      else { n.x = leaf++ * sx; }
      items.push(n); return n.x;
    })(root, 0);
    var W = Math.max(1, leaf - 1) * sx + 60, Hh = maxD * dy + 40, s = "";
    items.forEach(function (n) { n.kids.forEach(function (k) { s += '<line x1="' + (n.x + 30) + '" y1="' + (n.d * dy + 32) + '" x2="' + (k.x + 30) + '" y2="' + (k.d * dy + 8) + '" class="s-muted" stroke-width="1.5"/>'; }); });
    items.forEach(function (n) {
      var lab = n.item === null ? "{}" : n.item + ":" + n.c, cls = n.item !== null && n.item === hot ? "s-hot" : "s-accent2";
      s += '<rect x="' + (n.x + 8) + '" y="' + (n.d * dy + 8) + '" width="44" height="24" rx="5" class="' + cls + ' f-card" stroke-width="' + (cls === "s-hot" ? 2.5 : 1.5) + '"/>' +
        '<text x="' + (n.x + 30) + '" y="' + (n.d * dy + 25) + '" font-size="13" text-anchor="middle" font-style="italic">' + lab + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + Math.min(W, 680) + '" role="img" aria-label="FP-tree">' + s + '</svg>';
  }
  return { pick: pick, key: key, has: has, sup: sup, combos: combos, randDB: randDB, parseSets: parseSets, sameSets: sameSets,
    near: near, setTxt: setTxt, dbTable: dbTable, frame: frame, fpBuild: fpBuild, fpSvg: fpSvg };
})();

// ---------- 4.3 / 4.12: support, confidence (and lift) of a rule from a transaction DB ----------
function ruleLab(withLift) {
  return function (el, u) {
    H.frame(el, u, {
      title: withLift ? "🧮 Practice: support, confidence and lift of a rule" : "🧮 Practice: support and confidence of a rule",
      gen: function () {
        var items = ["A", "B", "C", "D", "E"], db, X, Y, ok = false;
        while (!ok) {
          db = H.randDB(items, H.pick([5, 6, 8, 10]), 2, 4);
          var sh = items.slice().sort(function () { return Math.random() - 0.5; });
          X = sh.slice(0, Math.random() < 0.6 ? 1 : 2).sort(); Y = [sh[2]];
          var sx = H.sup(db, X), sxy = H.sup(db, X.concat(Y)), sy = H.sup(db, Y);
          ok = sx > 0 && sxy > 0 && sy < db.length && sxy < sx + 1;
        }
        var n = db.length, a = H.sup(db, X), b = H.sup(db, Y), ab = H.sup(db, X.concat(Y));
        return { db: db, X: X, Y: Y, n: n, a: a, b: b, ab: ab, s: ab / n, c: ab / a, lift: (ab / n) / ((a / n) * (b / n)) };
      },
      body: function (st) {
        return H.dbTable(st.db, st.db.map(function (t, i) { return (i + 1) * 10; })) +
          '<div>Rule: <b>' + H.setTxt(H.key(st.X)) + ' → ' + H.setTxt(H.key(st.Y)) + '</b>. Give percentages to 1 decimal' + (withLift ? ', lift to 2 decimals' : '') + '.</div>';
      },
      fields: [{ k: "s", label: "Support s (%)", num: 1 }, { k: "c", label: "Confidence c (%)", num: 1 }].concat(withLift ? [{ k: "l", label: "Lift", num: 1 }] : []),
      check: function (st, v) {
        var r = [["Support", H.near(v.s, st.s * 100, 0.06)], ["Confidence", H.near(v.c, st.c * 100, 0.06)]];
        if (withLift) r.push(["Lift", H.near(v.l, st.lift, 0.011)]);
        return r;
      },
      steps: function (st) {
        var X = st.X, XY = st.X.concat(st.Y);
        var rows = st.db.map(function (t, i) {
          return '<tr><td>' + (i + 1) * 10 + '</td><td>' + (H.has(t, X) ? "✓" : "") + '</td><td>' + (H.has(t, st.Y) ? "✓" : "") + '</td><td>' + (H.has(t, XY) ? "✓" : "") + '</td></tr>';
        }).join("");
        var xs = H.setTxt(H.key(X)), ys = H.setTxt(H.key(st.Y)), xys = H.setTxt(H.key(XY));
        return '<table class="data"><thead><tr><th>TID</th><th>contains X</th><th>contains Y</th><th>contains X ∪ Y</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          '<ol class="steps"><li><b>Counts:</b> sup(X) = ' + st.a + ', sup(Y) = ' + st.b + ', sup(X ∪ Y) = sup' + xys + ' = ' + st.ab + ', N = ' + st.n + '</li>' +
          '<li><b>Support</b> $s = \\dfrac{\\text{sup}(X\\cup Y)}{N} = \\dfrac{' + st.ab + '}{' + st.n + '} = ' + u.round(st.s * 100, 1) + '\\%$</li>' +
          '<li><b>Confidence</b> $c = \\dfrac{\\text{sup}(X\\cup Y)}{\\text{sup}(X)} = \\dfrac{' + st.ab + '}{' + st.a + '} = ' + u.round(st.c * 100, 1) + '\\%$</li>' +
          (withLift ? '<li><b>Lift</b> $= \\dfrac{s(X\\cup Y)}{s(X)\\,s(Y)} = \\dfrac{' + st.ab + '/' + st.n + '}{(' + st.a + '/' + st.n + ')(' + st.b + '/' + st.n + ')} = ' + u.round(st.lift, 2) + '$ → ' +
            (Math.abs(st.lift - 1) < 1e-9 ? 'independent' : st.lift > 1 ? 'positively correlated' : 'negatively correlated') + '</li>' : '') + '</ol>';
      }
    });
  };
}
labs.supconf = ruleLab(false);
labs.rulelift = ruleLab(true);

// ---------- 4.4: closed and maximal itemsets ----------
labs.closedmax = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: find the closed and maximal frequent itemsets",
    gen: function () {
      var items = ["A", "B", "C", "D"], st;
      for (var tries = 0; tries < 200; tries++) {
        var n = H.pick([5, 6]), ms = H.pick([2, 3]);
        var db = H.randDB(items, n, 2, 4), all = [];
        for (var k = 1; k <= 4; k++) H.combos(items, k).forEach(function (c) { all.push({ k: c.join(""), s: H.sup(db, c) }); });
        var F = all.filter(function (x) { return x.s >= ms; });
        F.forEach(function (x) {
          x.closed = !F.some(function (y) { return y.k.length > x.k.length && H.has(y.k.split(""), x.k.split("")) && y.s === x.s; });
          x.max = !F.some(function (y) { return y.k.length > x.k.length && H.has(y.k.split(""), x.k.split("")); });
        });
        var big = F.filter(function (x) { return x.k.length >= 2; }).length;
        st = { db: db, ms: ms, all: all, F: F };
        if (big >= 2 && F.some(function (x) { return x.closed && !x.max; })) break;
      }
      return st;
    },
    body: function (st) {
      return H.dbTable(st.db, st.db.map(function (t, i) { return i + 1; })) + '<div>minsup = <b>' + st.ms + '</b> (count). Write itemsets as letters, comma-separated, e.g. <code>D, BD, ACD</code>.</div>';
    },
    fields: [{ k: "c", label: "Closed frequent itemsets", w: "16em" }, { k: "m", label: "Maximal frequent itemsets", w: "16em" }],
    check: function (st, v) {
      var C = st.F.filter(function (x) { return x.closed; }).map(function (x) { return x.k; });
      var M = st.F.filter(function (x) { return x.max; }).map(function (x) { return x.k; });
      return [["Closed", H.sameSets(H.parseSets(v.c), C)], ["Maximal", H.sameSets(H.parseSets(v.m), M)]];
    },
    steps: function (st) {
      var rows = st.all.map(function (x) {
        var f = x.s >= st.ms, F = st.F.filter(function (y) { return y.k === x.k; })[0];
        return '<tr><td>' + H.setTxt(x.k) + '</td><td>' + x.s + '</td><td>' + (f ? "✓" : "✗") + '</td><td>' + (f ? (F.closed ? "<b>✓</b>" : "✗") : "–") + '</td><td>' + (f ? (F.max ? "<b>✓</b>" : "✗") : "–") + '</td></tr>';
      }).join("");
      return '<ol class="steps"><li>Count every itemset; drop those with support &lt; ' + st.ms + '.</li><li><b>Closed</b>: no frequent superset with the <b>same</b> support. <b>Maximal</b>: no frequent superset at all.</li></ol>' +
        '<table class="data"><thead><tr><th>Itemset</th><th>sup</th><th>Frequent</th><th>Closed</th><th>Maximal</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }
  });
};

// ---------- 4.6: full Apriori run ----------
labs.apriori = function (el, u) {
  function run(db, ms, items) {
    var levels = [], F = items.map(function (i) { return [i]; }), k = 1;
    var C1 = F.map(function (c) { return { k: c.join(""), s: H.sup(db, c) }; });
    F = C1.filter(function (x) { return x.s >= ms; }).map(function (x) { return x.k.split(""); });
    levels.push({ k: 1, C: C1, pruned: [], F: F.map(function (c) { return c.join(""); }) });
    while (F.length) {
      var keys = F.map(function (c) { return c.join(""); }), C = [], pruned = [];
      F.forEach(function (p) {
        F.forEach(function (q) {
          if (p.slice(0, -1).join("") === q.slice(0, -1).join("") && p[p.length - 1] < q[q.length - 1]) {
            var c = p.concat([q[q.length - 1]]);
            var bad = H.combos(c, c.length - 1).filter(function (s) { return keys.indexOf(s.join("")) < 0; });
            if (bad.length) pruned.push(c.join("") + " (" + bad[0].join("") + " ∉ F" + k + ")"); else C.push(c);
          }
        });
      });
      k++;
      if (!C.length && !pruned.length) break;
      var Cc = C.map(function (c) { return { k: c.join(""), s: H.sup(db, c) }; });
      F = Cc.filter(function (x) { return x.s >= ms; }).map(function (x) { return x.k.split(""); });
      levels.push({ k: k, C: Cc, pruned: pruned, F: F.map(function (c) { return c.join(""); }) });
    }
    return levels;
  }
  H.frame(el, u, {
    title: "🧮 Practice: run Apriori by hand",
    gen: function () {
      var items = ["A", "B", "C", "D", "E"], st;
      for (var t = 0; t < 300; t++) {
        var n = H.pick([4, 5, 6]), ms = n >= 6 ? H.pick([2, 3]) : 2;
        var db = H.randDB(items, n, 2, 4), L = run(db, ms, items);
        var f2 = L[1] ? L[1].F.length : 0, f3 = L[2] ? L[2].F.length : 0;
        st = { db: db, ms: ms, L: L };
        if (f2 >= 2 && f3 >= 1 && f3 <= 2 && L[0].F.length < 5) break;
      }
      return st;
    },
    body: function (st) {
      return H.dbTable(st.db, st.db.map(function (t, i) { return (i + 1) * 10; })) + '<div>minsup = <b>' + st.ms + '</b> (count). Enter each F<sub>k</sub> as letters, comma-separated (e.g. <code>AC, BE</code>), or <code>none</code>.</div>';
    },
    fields: [{ k: "f1", label: "F<sub>1</sub>", w: "14em" }, { k: "f2", label: "F<sub>2</sub>", w: "14em" }, { k: "f3", label: "F<sub>3</sub>", w: "14em" }],
    check: function (st, v) {
      return ["f1", "f2", "f3"].map(function (f, i) { var lev = st.L[i]; return ["F" + (i + 1), H.sameSets(H.parseSets(v[f]), lev ? lev.F : [])]; });
    },
    steps: function (st) {
      return '<ol class="steps">' + st.L.map(function (lev) {
        var c = lev.C.map(function (x) { return H.setTxt(x.k) + ": " + x.s + (x.s < st.ms ? " ✗" : ""); }).join(" · ");
        return '<li><b>Level ' + lev.k + ':</b> ' + (lev.k > 1 ? 'join F<sub>' + (lev.k - 1) + '</sub>' + (lev.pruned.length ? '; pruned before counting: ' + lev.pruned.join(", ") : '; nothing pruned') + '. ' : 'scan 1. ') +
          'C<sub>' + lev.k + '</sub> counts: ' + (c || "none") + ' → <b>F<sub>' + lev.k + '</sub> = ' + (lev.F.length ? lev.F.map(H.setTxt).join(", ") : "∅") + '</b></li>';
      }).join("") + '<li>No more candidates can be generated → stop.</li></ol>';
    }
  });
};

// ---------- 4.7: candidate generation (self-join + prune) ----------
labs.candgen = function (el, u) {
  function gen() {
    var letters = ["a", "b", "c", "d", "e", "f"], all = H.combos(letters, 3).map(function (c) { return c.join(""); });
    for (var t = 0; t < 500; t++) {
      var F = all.slice().sort(function () { return Math.random() - 0.5; }).slice(0, H.pick([5, 6, 7])).sort();
      var joins = [], C = [];
      F.forEach(function (p) {
        F.forEach(function (q) {
          if (p.slice(0, 2) === q.slice(0, 2) && p[2] < q[2]) {
            var c = p + q[2], subs = H.combos(c.split(""), 3).map(function (s) { return s.join(""); });
            var miss = subs.filter(function (s) { return F.indexOf(s) < 0; });
            joins.push({ p: p, q: q, c: c, subs: subs, miss: miss }); if (!miss.length) C.push(c);
          }
        });
      });
      if (joins.length >= 2 && joins.length <= 4 && C.length >= 1 && C.length < joins.length) return { F: F, joins: joins, C: C };
    }
    return { F: ["abc", "abd", "acd", "ace", "bcd"], joins: [], C: ["abcd"] };
  }
  H.frame(el, u, {
    title: "🧮 Practice: generate C<sub>4</sub> from F<sub>3</sub> (join, then prune)",
    gen: gen,
    body: function (st) { return '<div>F<sub>3</sub> = { <b>' + st.F.join(", ") + '</b> } (items in alphabetical order). Write itemsets as letters, comma-separated, or <code>none</code>.</div>'; },
    fields: [{ k: "j", label: "Candidates after the self-join", w: "14em" }, { k: "c", label: "C<sub>4</sub> after pruning", w: "14em" }],
    check: function (st, v) {
      return [["Self-join", H.sameSets(H.parseSets(v.j, true), st.joins.map(function (x) { return x.c; }))], ["C4", H.sameSets(H.parseSets(v.c, true), st.C)]];
    },
    steps: function (st) {
      return '<ol class="steps"><li><b>Self-join:</b> join p and q when their first 2 items are equal and p\'s last item &lt; q\'s last item.</li>' +
        st.joins.map(function (x) {
          return '<li>' + x.p + ' + ' + x.q + ' → <b>' + x.c + '</b>; 3-subsets: ' + x.subs.map(function (s) { return s + (x.miss.indexOf(s) < 0 ? " ✓" : " ✗"); }).join(", ") +
            ' → ' + (x.miss.length ? '<b>pruned</b> (' + x.miss[0] + ' ∉ F<sub>3</sub>)' : '<b>kept</b>') + '</li>';
        }).join("") + '<li><b>C<sub>4</sub> = {' + st.C.join(", ") + '}</b></li></ol>';
    }
  });
};

// ---------- FP-growth DB generator ----------
function fpGen() {
  var pool = ["a", "b", "c", "d", "e", "f", "g", "h"];
  for (var t = 0; t < 400; t++) {
    var db = H.randDB(pool, 5, 3, 5), fp = H.fpBuild(db, 3);
    var nodes = 0; Object.keys(fp.nodes).forEach(function (k) { nodes += fp.nodes[k].length; });
    var last = fp.flist[fp.flist.length - 1];
    if (fp.flist.length >= 4 && fp.flist.length <= 5 && nodes >= 7 && nodes <= 12 && fp.nodes[last].length >= 2) return { db: db, fp: fp, ms: 3 };
  }
  var d = [["a", "c", "d", "f", "m", "p"], ["a", "b", "c", "f", "m"], ["b", "f"], ["b", "c", "p"], ["a", "c", "f", "m", "p"]];
  return { db: d, fp: H.fpBuild(d, 3), ms: 3 };
}

// ---------- 4.8: f-list, ordered itemlists, FP-tree ----------
labs.fptree = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: f-list and ordered frequent itemlists",
    gen: fpGen,
    body: function (st) {
      return H.dbTable(st.db, [100, 200, 300, 400, 500]) + '<div>min_support = <b>3</b>. Break frequency ties <b>alphabetically</b>. Write lists as letters, e.g. <code>fcab</code>.</div>';
    },
    fields: [{ k: "f", label: "f-list (descending frequency)", w: "8em" }, { k: "t1", label: "Ordered list, TID 100", w: "7em" }, { k: "t2", label: "TID 200", w: "7em" },
      { k: "t3", label: "TID 300", w: "7em" }, { k: "t4", label: "TID 400", w: "7em" }, { k: "t5", label: "TID 500", w: "7em" }],
    check: function (st, v) {
      var norm = function (s) { return (s || "").toLowerCase().replace(/[^a-z]/g, ""); };
      var r = [["f-list", norm(v.f) === st.fp.flist.join("") && v.f !== ""]];
      st.fp.ordered.forEach(function (o, i) { r.push(["TID " + (i + 1) * 100, v["t" + (i + 1)] !== "" && norm(v["t" + (i + 1)]) === o.join("")]); });
      return r;
    },
    steps: function (st) {
      var cnt = st.fp.cnt, ks = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a] || (a < b ? -1 : 1); });
      return '<ol class="steps"><li><b>Scan 1, count items:</b> ' + ks.map(function (k) { return k + ":" + cnt[k] + (cnt[k] < 3 ? " ✗" : ""); }).join(", ") + '</li>' +
        '<li><b>f-list</b> (frequent items, descending count, ties alphabetical): <b>' + st.fp.flist.join("-") + '</b></li>' +
        '<li><b>Scan 2, ordered lists:</b> ' + st.fp.ordered.map(function (o, i) { return (i + 1) * 100 + ": " + (o.join(", ") || "(empty)"); }).join(" · ") + '</li>' +
        '<li><b>Insert each list</b> from the root, sharing prefixes and adding 1 to each node passed:</li></ol>' +
        '<figure class="fig">' + H.fpSvg(st.fp.root) + '<figcaption>The FP-tree for this database.</figcaption></figure>';
    }
  });
};

// ---------- 4.9: conditional pattern base + patterns of one item ----------
labs.fpmine = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: conditional pattern base and frequent patterns of an item",
    gen: function () {
      for (var tries = 0; tries < 60; tries++) {
      var st = fpGen(), fp = st.fp, it = fp.flist[fp.flist.length - 1];
      var base = [];
      fp.nodes[it].forEach(function (n) {
        var path = [], p = n.par; while (p && p.item !== null) { path.unshift(p.item); p = p.par; }
        if (path.length) base.push({ path: path.join(""), c: n.c });
      });
      var tot = {}; base.forEach(function (b) { b.path.split("").forEach(function (x) { tot[x] = (tot[x] || 0) + b.c; }); });
      var freq = fp.flist.filter(function (x) { return (tot[x] || 0) >= 3; });
      var pats = [];
      for (var k = 1; k <= fp.flist.length; k++) H.combos(fp.flist, k).forEach(function (c) {
        if (c.indexOf(it) >= 0 && H.sup(st.db, c) >= 3) pats.push({ k: c.join(""), s: H.sup(st.db, c) });
      });
      st.it = it; st.base = base; st.tot = tot; st.freq = freq; st.pats = pats;
      if (freq.length) break;
      }
      return st;
    },
    body: function (st) {
      return H.dbTable(st.db, [100, 200, 300, 400, 500]) + '<div>min_support = 3, f-list = <b>' + st.fp.flist.join("-") + '</b>. The FP-tree:</div><figure class="fig">' + H.fpSvg(st.fp.root, st.it) + '</figure>' +
        '<div>For item <b>' + st.it + '</b> (red): write the conditional pattern base as <code>path:count</code> pairs (e.g. <code>fca:2, cb:1</code>, paths in f-list order), and all frequent patterns containing ' + st.it + ' (e.g. <code>' + st.it + ', c' + st.it + '</code> or with counts <code>' + st.it + ':3, c' + st.it + ':3</code>).</div>';
    },
    fields: [{ k: "b", label: "Conditional pattern base", w: "16em" }, { k: "p", label: "Frequent patterns with " + "the item", w: "16em" }],
    check: function (st, v) {
      var want = {}; st.base.forEach(function (b) { want[b.path] = (want[b.path] || 0) + b.c; });
      var got = {}, okFmt = true;
      (v.b || "").toLowerCase().split(/[,;]+/).forEach(function (x) {
        x = x.replace(/\s+/g, ""); if (!x) return;
        var m = x.match(/^([a-z]+):(\d+)$/); if (!m) { okFmt = false; return; }
        got[m[1]] = (got[m[1]] || 0) + parseInt(m[2], 10);
      });
      var okB = okFmt && v.b !== "" && JSON.stringify(Object.keys(got).sort().map(function (k) { return k + got[k]; })) === JSON.stringify(Object.keys(want).sort().map(function (k) { return k + want[k]; }));
      // Accept either bare patterns ("f, bf, cf, bcf") or pattern:count ("f:3, bf:3, cf:3, bcf:3")
      var wantP = {}; st.pats.forEach(function (x) { wantP[x.k.split("").sort().join("")] = x.s; });
      var gotP = [], okP = (v.p || "").trim() !== "";
      (v.p || "").toLowerCase().replace(/[{}()]/g, " ").split(/[,;]+/).forEach(function (x) {
        x = x.replace(/\s+/g, ""); if (!x) return;
        var m = x.match(/^([a-z]+)(?::(\d+))?$/);
        if (!m) { okP = false; return; }
        var key = m[1].split("").sort().join("");
        if (m[2] !== undefined && wantP[key] !== parseInt(m[2], 10)) okP = false;
        gotP.push(key);
      });
      okP = okP && H.sameSets(gotP, Object.keys(wantP));
      return [["Pattern base", okB], ["Patterns", okP]];
    },
    steps: function (st) {
      return '<ol class="steps"><li><b>Follow ' + st.it + '\'s nodes:</b> ' + st.fp.nodes[st.it].map(function (n) {
        var path = [], p = n.par; while (p && p.item !== null) { path.unshift(p.item); p = p.par; }
        return st.it + ':' + n.c + ' has prefix path ' + (path.length ? '<b>' + path.join("") + ':' + n.c + '</b>' : '(empty, ignored)');
      }).join("; ") + '</li>' +
        '<li><b>Conditional pattern base:</b> ' + (st.base.map(function (b) { return b.path + ':' + b.c; }).join(", ") || "ϕ") + '</li>' +
        '<li><b>Item totals in the base:</b> ' + (Object.keys(st.tot).map(function (k) { return k + ' ' + st.tot[k] + (st.tot[k] < 3 ? ' ✗' : ''); }).join(", ") || "none") +
        ' → conditional FP-tree items: <b>' + (st.freq.join("") || "ϕ") + '</b></li>' +
        '<li><b>Patterns:</b> ' + st.it + ' itself, plus every combination of the conditional-tree items with ' + st.it + ' appended that is frequent: <b>' +
        st.pats.map(function (x) { return x.k + ':' + x.s; }).join(", ") + '</b></li></ol>';
    }
  });
};

// ---------- 4.12: lift and chi-square from a 2x2 contingency table ----------
labs.liftchi = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: lift and χ² from a contingency table",
    gen: function () {
      var bc, nbc, bnc, nn, N, lift;
      do {
        bc = u.rand(50, 500, 10); nbc = u.rand(20, 400, 10); bnc = u.rand(20, 400, 10); nn = u.rand(10, 300, 10);
        N = bc + nbc + bnc + nn; lift = (bc / N) / (((bc + bnc) / N) * ((bc + nbc) / N));
      } while (Math.abs(lift - 1) < 0.04);
      var rows = [bc + nbc, bnc + nn], cols = [bc + bnc, nbc + nn], obs = [[bc, nbc], [bnc, nn]], exp = [], chi = 0;
      for (var i = 0; i < 2; i++) { exp.push([]); for (var j = 0; j < 2; j++) { var e = rows[i] * cols[j] / N; exp[i].push(e); chi += Math.pow(obs[i][j] - e, 2) / e; } }
      return { obs: obs, rows: rows, cols: cols, N: N, exp: exp, chi: chi, lift: lift };
    },
    body: function (st) {
      var o = st.obs;
      return '<table class="data"><thead><tr><th></th><th>B</th><th>¬B</th><th>Σ row</th></tr></thead><tbody>' +
        '<tr><td>C</td><td>' + o[0][0] + '</td><td>' + o[0][1] + '</td><td>' + st.rows[0] + '</td></tr>' +
        '<tr><td>¬C</td><td>' + o[1][0] + '</td><td>' + o[1][1] + '</td><td>' + st.rows[1] + '</td></tr>' +
        '<tr><td>Σ col</td><td>' + st.cols[0] + '</td><td>' + st.cols[1] + '</td><td>' + st.N + '</td></tr></tbody></table><div>Give answers to 2 decimals. Correlation: type <code>positive</code> or <code>negative</code>.</div>';
    },
    fields: [{ k: "l", label: "lift(B, C)", num: 1 }, { k: "e", label: "Expected count of the (B, C) cell", num: 1 }, { k: "x", label: "χ²", num: 1 }, { k: "d", label: "B and C are … correlated", w: "7em" }],
    check: function (st, v) {
      var dir = st.lift > 1 ? "positive" : "negative";
      return [["Lift", H.near(v.l, st.lift, 0.011)], ["Expected", H.near(v.e, st.exp[0][0], 0.011)], ["χ²", H.near(v.x, st.chi, Math.max(0.02, st.chi * 0.002))],
        ["Direction", (v.d || "").toLowerCase().indexOf(dir) === 0]];
    },
    steps: function (st) {
      var o = st.obs, e = st.exp, R = function (x) { return u.round(x, 2); }, N = st.N;
      var terms = [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (p) { return Math.pow(o[p[0]][p[1]] - e[p[0]][p[1]], 2) / e[p[0]][p[1]]; });
      return '<ol class="steps"><li>$s(B\\cup C) = ' + o[0][0] + '/' + N + '$, $s(B) = ' + st.cols[0] + '/' + N + '$, $s(C) = ' + st.rows[0] + '/' + N + '$</li>' +
        '<li>$\\text{lift} = \\dfrac{' + o[0][0] + '/' + N + '}{(' + st.cols[0] + '/' + N + ')(' + st.rows[0] + '/' + N + ')} = \\dfrac{' + N + '\\times ' + o[0][0] + '}{' + st.cols[0] + '\\times ' + st.rows[0] + '} = ' + R(st.lift) + '$ → ' + (st.lift > 1 ? 'positive' : 'negative') + ' correlation</li>' +
        '<li>Expected = row × col ÷ N: (B,C) $= \\dfrac{' + st.rows[0] + '\\times ' + st.cols[0] + '}{' + N + '} = ' + R(e[0][0]) + '$; (¬B,C) = ' + R(e[0][1]) + '; (B,¬C) = ' + R(e[1][0]) + '; (¬B,¬C) = ' + R(e[1][1]) + '</li>' +
        '<li>$\\chi^2 = ' + [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (p) { return '\\frac{(' + o[p[0]][p[1]] + ' - ' + R(e[p[0]][p[1]]) + ')^2}{' + R(e[p[0]][p[1]]) + '}'; }).join(" + ") + '$</li>' +
        '<li>$= ' + terms.map(R).join(" + ") + ' = ' + R(st.chi) + '$. Observed (B,C) ' + (o[0][0] > e[0][0] ? '&gt;' : '&lt;') + ' expected → ' + (st.lift > 1 ? 'positive' : 'negative') + ' association' + (st.chi > 3.841 ? ' (χ² &gt; 3.841, significant at α = 0.05, 1 df)' : ' (χ² &lt; 3.841: not significant at α = 0.05)') + '.</li></ol>';
    }
  });
};

// ---------- 4.13: null-invariance (lift changes, Kulc does not) ----------
labs.nullinv = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: same data, different number of null transactions",
    gen: function () {
      var mc = u.rand(200, 5000, 100), nmc = u.rand(100, 3000, 100), mnc = u.rand(100, 3000, 100), n1 = u.rand(20000, 100000, 10000), n2 = u.rand(50, 500, 50);
      var sm = mc + mnc, sc = mc + nmc;
      var L = function (n) { var N = mc + nmc + mnc + n; return N * mc / (sm * sc); };
      return { mc: mc, nmc: nmc, mnc: mnc, n1: n1, n2: n2, sm: sm, sc: sc, l1: L(n1), l2: L(n2), k: 0.5 * (mc / sm + mc / sc) };
    },
    body: function (st) {
      return '<table class="data"><thead><tr><th>Data set</th><th>mc</th><th>¬mc</th><th>m¬c</th><th>¬m¬c (null)</th></tr></thead><tbody>' +
        '<tr><td>D<sub>a</sub></td><td>' + st.mc + '</td><td>' + st.nmc + '</td><td>' + st.mnc + '</td><td>' + st.n1 + '</td></tr>' +
        '<tr><td>D<sub>b</sub></td><td>' + st.mc + '</td><td>' + st.nmc + '</td><td>' + st.mnc + '</td><td>' + st.n2 + '</td></tr></tbody></table><div>2 decimals. (Slide 47 read-only formula: $\\text{Kulc} = \\tfrac{1}{2}(\\frac{mc}{s(m)} + \\frac{mc}{s(c)})$.)</div>';
    },
    fields: [{ k: "a", label: "lift(m, c) in D<sub>a</sub>", num: 1 }, { k: "b", label: "lift(m, c) in D<sub>b</sub>", num: 1 }, { k: "k", label: "Kulc(m, c) (both data sets)", num: 1 }],
    check: function (st, v) { return [["Lift Da", H.near(v.a, st.l1, 0.011)], ["Lift Db", H.near(v.b, st.l2, 0.011)], ["Kulc", H.near(v.k, st.k, 0.011)]]; },
    steps: function (st) {
      var R = function (x) { return u.round(x, 2); }, N1 = st.mc + st.nmc + st.mnc + st.n1, N2 = st.mc + st.nmc + st.mnc + st.n2;
      return '<ol class="steps"><li>s(m) count = mc + m¬c = ' + st.sm + '; s(c) count = mc + ¬mc = ' + st.sc + '; both = ' + st.mc + '</li>' +
        '<li>D<sub>a</sub>: N = ' + N1 + ', $\\text{lift} = \\dfrac{' + N1 + '\\times ' + st.mc + '}{' + st.sm + '\\times ' + st.sc + '} = ' + R(st.l1) + '$</li>' +
        '<li>D<sub>b</sub>: N = ' + N2 + ', $\\text{lift} = \\dfrac{' + N2 + '\\times ' + st.mc + '}{' + st.sm + '\\times ' + st.sc + '} = ' + R(st.l2) + '$</li>' +
        '<li>$Kulc = \\tfrac{1}{2}\\left(\\dfrac{' + st.mc + '}{' + st.sm + '} + \\dfrac{' + st.mc + '}{' + st.sc + '}\\right) = ' + R(st.k) + '$ in both: the null count never enters the formula (null-invariant). Lift changed only because N changed.</li></ol>';
    }
  });
};

// ---------- 4.14: Kulczynski and Imbalance Ratio ----------
labs.kulcir = function (el, u) {
  H.frame(el, u, {
    title: "🧮 Practice: Kulczynski and Imbalance Ratio",
    gen: function () {
      var a = u.rand(20, 200, 1), b = u.rand(10, 200, 1), ab = u.rand(5, Math.min(a, b), 1);
      return { a: a, b: b, ab: ab, k: 0.5 * (ab / a + ab / b), ir: Math.abs(a - b) / (a + b - ab) };
    },
    body: function (st) { return '<div>s(A) = <b>' + st.a + '</b>, s(B) = <b>' + st.b + '</b>, s(A ∪ B) = <b>' + st.ab + '</b> (counts). 2 decimals. (Slide 47 read-only formula: $\\text{Kulc} = \\tfrac{1}{2}(\\frac{s(A\\cup B)}{s(A)} + \\frac{s(A\\cup B)}{s(B)})$.)</div>'; },
    fields: [{ k: "k", label: "Kulc(A, B)", num: 1 }, { k: "i", label: "IR(A, B)", num: 1 }],
    check: function (st, v) { return [["Kulc", H.near(v.k, st.k, 0.011)], ["IR", H.near(v.i, st.ir, 0.011)]]; },
    steps: function (st) {
      var R = function (x) { return u.round(x, 2); };
      return '<ol class="steps"><li>P(B|A) $= ' + st.ab + '/' + st.a + ' = ' + R(st.ab / st.a) + '$; P(A|B) $= ' + st.ab + '/' + st.b + ' = ' + R(st.ab / st.b) + '$</li>' +
        '<li>$Kulc = \\tfrac{1}{2}(' + R(st.ab / st.a) + ' + ' + R(st.ab / st.b) + ') = ' + R(st.k) + '$</li>' +
        '<li>$IR = \\dfrac{|' + st.a + ' - ' + st.b + '|}{' + st.a + ' + ' + st.b + ' - ' + st.ab + '} = \\dfrac{' + Math.abs(st.a - st.b) + '}{' + (st.a + st.b - st.ab) + '} = ' + R(st.ir) + '$ → ' +
        (st.ir < 0.2 ? 'fairly balanced' : st.ir < 0.6 ? 'moderately imbalanced' : 'highly imbalanced (one direction dominates)') + '</li></ol>';
    }
  });
};
